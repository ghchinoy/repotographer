package render

import (
	"bytes"
	"fmt"
	"net/url"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
)

// findHeadlessBrowser locates a local Chrome or Chromium binary for headless
// screenshot capture. Returns empty string if none is found.
func findHeadlessBrowser() string {
	candidates := []string{
		"google-chrome",
		"google-chrome-stable",
		"chromium",
		"chromium-browser",
	}
	for _, name := range candidates {
		if path, err := exec.LookPath(name); err == nil {
			return path
		}
	}
	if runtime.GOOS == "darwin" {
		macPaths := []string{
			"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
			"/Applications/Chromium.app/Contents/MacOS/Chromium",
		}
		for _, p := range macPaths {
			if info, err := os.Stat(p); err == nil && !info.IsDir() {
				return p
			}
		}
	}
	return ""
}

// findWebPEncoder locates cwebp (preferred) or ffmpeg for PNG-to-WebP encoding.
func findWebPEncoder() (name string, path string) {
	if p, err := exec.LookPath("cwebp"); err == nil {
		return "cwebp", p
	}
	if p, err := exec.LookPath("ffmpeg"); err == nil {
		return "ffmpeg", p
	}
	return "", ""
}

// RenderWebP captures a high-DPI Topographic Atlas screenshot of htmlPath using
// headless Chrome/Chromium (?capture=1 frameless mode) and encodes it to
// webpPath via cwebp (or ffmpeg). If no headless browser or WebP encoder is
// available, it returns (false, nil) without failing.
func RenderWebP(htmlPath string, webpPath string) (bool, error) {
	if strings.TrimSpace(htmlPath) == "" || strings.TrimSpace(webpPath) == "" {
		return false, fmt.Errorf("html and webp paths must be non-empty")
	}

	absHTMLPath, err := filepath.Abs(htmlPath)
	if err != nil {
		return false, fmt.Errorf("resolving html path %q: %w", htmlPath, err)
	}
	absWebPPath, err := filepath.Abs(webpPath)
	if err != nil {
		return false, fmt.Errorf("resolving webp path %q: %w", webpPath, err)
	}

	browser := findHeadlessBrowser()
	if browser == "" {
		return false, nil
	}
	encoderName, encoderPath := findWebPEncoder()
	if encoderPath == "" {
		return false, nil
	}

	if err := os.MkdirAll(filepath.Dir(absWebPPath), 0755); err != nil {
		return false, fmt.Errorf("creating output directory for %q: %w", absWebPPath, err)
	}

	tmpFile, err := os.CreateTemp("", "repotographer-atlas-*.png")
	if err != nil {
		return false, fmt.Errorf("creating temporary screenshot file: %w", err)
	}
	tmpPNGPath := tmpFile.Name()
	_ = tmpFile.Close()
	defer os.Remove(tmpPNGPath)

	fileURL := (&url.URL{
		Scheme:   "file",
		Path:     filepath.ToSlash(absHTMLPath),
		RawQuery: "capture=1",
	}).String()

	chromeCmd := exec.Command(
		browser,
		"--headless=new",
		"--hide-scrollbars",
		"--window-size=1600,1000",
		"--force-device-scale-factor=2",
		"--virtual-time-budget=3000",
		"--screenshot="+tmpPNGPath,
		fileURL,
	)
	var chromeStderr bytes.Buffer
	chromeCmd.Stderr = &chromeStderr
	if err := chromeCmd.Run(); err != nil {
		errMsg := strings.TrimSpace(chromeStderr.String())
		if errMsg == "" {
			errMsg = err.Error()
		}
		return false, fmt.Errorf("headless browser screenshot failed: %s", errMsg)
	}

	var encCmd *exec.Cmd
	if encoderName == "cwebp" {
		encCmd = exec.Command(encoderPath, "-quiet", "-q", "90", "-m", "6", tmpPNGPath, "-o", absWebPPath)
	} else {
		encCmd = exec.Command(encoderPath, "-y", "-loglevel", "error", "-i", tmpPNGPath, "-c:v", "libwebp", "-quality", "90", absWebPPath)
	}
	var encStderr bytes.Buffer
	encCmd.Stderr = &encStderr
	if err := encCmd.Run(); err != nil {
		errMsg := strings.TrimSpace(encStderr.String())
		if errMsg == "" {
			errMsg = err.Error()
		}
		return false, fmt.Errorf("%s encoding failed: %s", encoderName, errMsg)
	}

	return true, nil
}
