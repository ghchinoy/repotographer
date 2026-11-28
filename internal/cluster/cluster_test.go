package cluster

import (
	"testing"

	"github.com/ghchinoy/repotographer/internal/model"
)

func TestComputeConnectivity(t *testing.T) {
	// Connected case
	if got := ComputeConnectivity(true, "", nil, nil); got != "connected" {
		t.Errorf("ComputeConnectivity(true, %q, nil, nil) = %q, want %q", "", got, "connected")
	}

	// Standalone with description
	if got := ComputeConnectivity(false, "A real project description", nil, nil); got != "standalone" {
		t.Errorf("ComputeConnectivity(false, desc, nil, nil) = %q, want %q", got, "standalone")
	}

	// Standalone with topics
	if got := ComputeConnectivity(false, "", []string{"go", "cli"}, nil); got != "standalone" {
		t.Errorf("ComputeConnectivity(false, %q, topics, nil) = %q, want %q", "", got, "standalone")
	}

	// Standalone with meaningful stack
	if got := ComputeConnectivity(false, "", nil, []string{"mcp", "ai"}); got != "standalone" {
		t.Errorf("ComputeConnectivity(false, %q, nil, stack) = %q, want %q", "", got, "standalone")
	}

	// Bare case
	if got := ComputeConnectivity(false, "", nil, []string{"go"}); got != "bare" {
		t.Errorf("ComputeConnectivity(false, %q, nil, [go]) = %q, want %q", "", got, "bare")
	}
}

func TestBuildDeterministicGraph(t *testing.T) {
	repos := []model.Repo{
		{
			Name:             "agent-mcp-server",
			Description:      "Model Context Protocol server for Go agents",
			PrimaryLanguage:  &model.Language{Name: "Go"},
			RepositoryTopics: []model.Topic{{Name: "mcp"}, {Name: "agent"}},
		},
		{
			Name:             "voice-tts-engine",
			Description:      "Fast speech synthesis in Rust",
			PrimaryLanguage:  &model.Language{Name: "Rust"},
			RepositoryTopics: []model.Topic{{Name: "audio"}, {Name: "tts"}},
		},
	}

	graph, tax := BuildDeterministicGraph("test-user", "user", repos, true)

	if graph.Stats.IncludedRepos != 2 {
		t.Fatalf("BuildDeterministicGraph(%q, %q, %d repos) IncludedRepos = %d, want 2", "test-user", "user", len(repos), graph.Stats.IncludedRepos)
	}
	if len(graph.Domains) == 0 {
		t.Fatalf("BuildDeterministicGraph(%q, %q, %d repos) len(Domains) = %d, want >= 1", "test-user", "user", len(repos), len(graph.Domains))
	}
	if len(graph.Tech) == 0 {
		t.Fatalf("BuildDeterministicGraph(%q, %q, %d repos) len(Tech) = %d, want >= 1", "test-user", "user", len(repos), len(graph.Tech))
	}
	if len(tax.Assignments) != 2 {
		t.Fatalf("BuildDeterministicGraph(%q, %q, %d repos) len(tax.Assignments) = %d, want 2", "test-user", "user", len(repos), len(tax.Assignments))
	}
}
