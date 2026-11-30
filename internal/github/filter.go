package github

import (
	"fmt"
	"strconv"
	"strings"
	"time"

	"github.com/ghchinoy/repotographer/internal/model"
)

// ParseCutoff computes a UTC recency cutoff timestamp from either --since
// (YYYY-MM-DD or RFC3339) or --max-age (e.g. "3y", "18m", "90d", "4w", or a
// Go duration). If both are empty, it returns the zero time.
func ParseCutoff(sinceStr, maxAgeStr string, now time.Time) (time.Time, error) {
	sinceStr = strings.TrimSpace(sinceStr)
	maxAgeStr = strings.TrimSpace(maxAgeStr)

	if sinceStr != "" && maxAgeStr != "" {
		return time.Time{}, fmt.Errorf("--since and --max-age are mutually exclusive")
	}
	if sinceStr == "" && maxAgeStr == "" {
		return time.Time{}, nil
	}

	if sinceStr != "" {
		if t, err := time.Parse(time.RFC3339, sinceStr); err == nil {
			return t.UTC(), nil
		}
		if t, err := time.Parse("2006-01-02", sinceStr); err == nil {
			return t.UTC(), nil
		}
		return time.Time{}, fmt.Errorf("invalid --since value %q: expected YYYY-MM-DD or RFC3339", sinceStr)
	}

	// Parse --max-age: support <N>y, <N>m, <N>w, <N>d, or Go time.Duration.
	lower := strings.ToLower(maxAgeStr)
	if len(lower) >= 2 {
		unit := lower[len(lower)-1]
		numPart := lower[:len(lower)-1]
		if n, err := strconv.Atoi(numPart); err == nil {
			if n <= 0 {
				return time.Time{}, fmt.Errorf("invalid --max-age value %q: duration must be positive", maxAgeStr)
			}
			switch unit {
			case 'y':
				return now.UTC().AddDate(-n, 0, 0), nil
			case 'm':
				return now.UTC().AddDate(0, -n, 0), nil
			case 'w':
				return now.UTC().AddDate(0, 0, -n*7), nil
			case 'd':
				return now.UTC().AddDate(0, 0, -n), nil
			}
		}
	}

	d, err := time.ParseDuration(maxAgeStr)
	if err != nil || d <= 0 {
		return time.Time{}, fmt.Errorf("invalid --max-age value %q: expected format like 3y, 18m, 90d, or a positive duration", maxAgeStr)
	}
	return now.UTC().Add(-d), nil
}

// ParsePinList splits a comma-separated list of repository names into trimmed,
// non-empty entries.
func ParsePinList(raw string) []string {
	var pins []string
	for _, part := range strings.Split(raw, ",") {
		trimmed := strings.TrimSpace(part)
		if trimmed != "" {
			pins = append(pins, trimmed)
		}
	}
	return pins
}

// FilterRepos retains repositories updated at or after cutoff (using PushedAt
// with CreatedAt fallback), plus any repositories listed in pinned regardless
// of age. When cutoff is zero, all repositories are returned unchanged.
func FilterRepos(repos []model.Repo, cutoff time.Time, pinned []string) []model.Repo {
	if cutoff.IsZero() {
		return repos
	}

	pinSet := make(map[string]bool, len(pinned))
	for _, p := range pinned {
		pinSet[strings.ToLower(strings.TrimSpace(p))] = true
	}

	var filtered []model.Repo
	for _, repo := range repos {
		if pinSet[strings.ToLower(repo.Name)] || (repo.NameWithOwner != "" && pinSet[strings.ToLower(repo.NameWithOwner)]) {
			filtered = append(filtered, repo)
			continue
		}

		ts := repo.PushedAt
		if ts == nil {
			ts = repo.CreatedAt
		}
		if ts != nil && !ts.Before(cutoff) {
			filtered = append(filtered, repo)
		}
	}
	return filtered
}
