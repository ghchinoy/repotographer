package semantic

import (
	"math"
	"testing"

	"github.com/ghchinoy/repotographer/internal/model"
)

func TestCosineSimilarity(t *testing.T) {
	if got := CosineSimilarity([]float64{1, 0}, []float64{1, 0}); math.Abs(got-1.0) > 1e-9 {
		t.Errorf("CosineSimilarity(identical) = %v, want 1.0", got)
	}
	if got := CosineSimilarity([]float64{1, 0}, []float64{0, 1}); math.Abs(got) > 1e-9 {
		t.Errorf("CosineSimilarity(orthogonal) = %v, want 0.0", got)
	}
}

func TestApplyEmbeddings_EdgesAndPCA(t *testing.T) {
	g := &model.Graph{
		Nodes: []model.Node{
			{ID: "repo_a", Label: "a", Type: "repo"},
			{ID: "repo_b", Label: "b", Type: "repo"},
			{ID: "repo_c", Label: "c", Type: "repo"},
		},
	}
	vectors := [][]float64{
		{1.0, 0.9, 0.0, 0.0},
		{0.95, 1.0, 0.0, 0.0},
		{0.0, 0.0, 1.0, 0.9},
	}

	added := ApplyEmbeddings(g, []int{0, 1, 2}, vectors, 0.9, 2)
	if added != 1 {
		t.Fatalf("ApplyEmbeddings() added %d edges, want 1", added)
	}
	if g.Edges[0].Kind != "related_to" {
		t.Errorf("edge Kind = %q, want %q", g.Edges[0].Kind, "related_to")
	}
	for _, n := range g.Nodes {
		if n.X == nil || n.Y == nil {
			t.Fatalf("node %s missing projected (X, Y) coordinates", n.ID)
		}
		if *n.X < -1.0001 || *n.X > 1.0001 || *n.Y < -1.0001 || *n.Y > 1.0001 {
			t.Errorf("node %s coords (%v, %v) out of [-1, 1]", n.ID, *n.X, *n.Y)
		}
	}
}
