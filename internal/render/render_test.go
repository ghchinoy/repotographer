package render

import (
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/ghchinoy/repotographer/internal/model"
)

func TestRenderHTMLAndDOT(t *testing.T) {
	tmpDir := t.TempDir()

	graph := &model.Graph{
		Account:     "octocat",
		AccountType: "user",
		Stats:       model.Stats{IncludedRepos: 1, DomainCount: 1, TechCount: 1, ConnectedCount: 1},
		Domains: []model.Domain{
			{ID: "domain_tools", Label: "Developer Tooling", Blurb: "CLI tools and utilities"},
		},
		Tech: []model.Tech{
			{ID: "tech_go", Label: "Go", Kind: "language", Stack: []string{"go"}},
		},
		Nodes: []model.Node{
			{ID: "repo_tool", Label: "tool", Parent: "domain_tools", Type: "repo", Connectivity: "connected"},
			{ID: "tech_go", Label: "Go", Type: "tech"},
		},
		Edges: []model.Edge{
			{ID: "repo_tool->tech_go", Source: "repo_tool", Target: "tech_go", Label: "implements"},
		},
	}

	htmlPath := filepath.Join(tmpDir, "graph.html")
	if err := RenderHTML(graph, htmlPath); err != nil {
		t.Fatalf("RenderHTML failed: %v", err)
	}

	htmlContent, err := os.ReadFile(htmlPath)
	if err != nil {
		t.Fatalf("failed to read rendered HTML: %v", err)
	}
	if !strings.Contains(string(htmlContent), "octocat") {
		t.Errorf("RenderHTML(%q) output missing account name %q", htmlPath, "octocat")
	}
	if !strings.Contains(string(htmlContent), "repotographer-graph") {
		t.Errorf("RenderHTML(%q) output missing repotographer-graph web component", htmlPath)
	}
	if !strings.Contains(string(htmlContent), "Topographic Atlas") {
		t.Errorf("RenderHTML(%q) output missing Topographic Atlas mode", htmlPath)
	}
	if !strings.Contains(string(htmlContent), "inspector") {
		t.Errorf("RenderHTML(%q) output missing inspector drawer", htmlPath)
	}
	if strings.Contains(string(htmlContent), "esm.sh") {
		t.Errorf("RenderHTML(%q) output should be hermetic with no esm.sh CDN dependency", htmlPath)
	}

	dotPath := filepath.Join(tmpDir, "graph.dot")
	if err := RenderDOT(graph, dotPath); err != nil {
		t.Fatalf("RenderDOT(%q) failed: %v", dotPath, err)
	}

	dotContent, err := os.ReadFile(dotPath)
	if err != nil {
		t.Fatalf("os.ReadFile(%q) failed: %v", dotPath, err)
	}
	if !strings.Contains(string(dotContent), "digraph ConceptGraph") {
		t.Errorf("RenderDOT(%q) output missing %q", dotPath, "digraph ConceptGraph")
	}
	if !strings.Contains(string(dotContent), "cluster_domain_tools") {
		t.Errorf("RenderDOT(%q) output missing domain cluster %q", dotPath, "cluster_domain_tools")
	}
}

func TestRenderPNG_RejectsEmptyPath(t *testing.T) {
	if _, err := RenderPNG("", "out.png"); err == nil {
		t.Errorf("RenderPNG(%q, %q) succeeded, want error", "", "out.png")
	}
	if _, err := RenderPNG("in.dot", ""); err == nil {
		t.Errorf("RenderPNG(%q, %q) succeeded, want error", "in.dot", "")
	}
}

func TestRenderWebP_RejectsEmptyPath(t *testing.T) {
	if _, err := RenderWebP("", "out.webp"); err == nil {
		t.Errorf("RenderWebP(%q, %q) succeeded, want error", "", "out.webp")
	}
	if _, err := RenderWebP("in.html", ""); err == nil {
		t.Errorf("RenderWebP(%q, %q) succeeded, want error", "in.html", "")
	}
}
