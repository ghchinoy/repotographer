package semantic

import (
	"context"
	"fmt"
	"math"
	"sort"
	"strings"

	"github.com/ghchinoy/repotographer/internal/model"
	"github.com/ghchinoy/repotographer/internal/taxonomy"
	"google.golang.org/genai"
)

// Options configures semantic embedding enrichment and 2D PCA layout projection.
type Options struct {
	Enabled      bool
	Model        string
	SimThreshold float64
	TopK         int
	LLM          taxonomy.LLMOptions
}

const (
	defaultEmbedModel   = "gemini-embedding-001"
	defaultSimThreshold = 0.72
	defaultTopK         = 3
	embedBatchSize      = 50
)

// EnrichGraph embeds repository nodes via Gemini/Vertex AI, appends top-k cosine
// similarity edges (Kind: "related_to"), and projects normalized 2D PCA coordinates
// onto each embedded node's X and Y fields.
func EnrichGraph(ctx context.Context, graph *model.Graph, opts Options) (int, error) {
	if !opts.Enabled || graph == nil {
		return 0, nil
	}

	cfg, err := taxonomy.ResolveLLMConfig(opts.LLM)
	if err != nil {
		return 0, err
	}
	if !cfg.Enabled || cfg.Backend == taxonomy.BackendNone {
		return 0, fmt.Errorf("no LLM credentials configured for embeddings")
	}

	client, err := newGenAIClient(ctx, cfg)
	if err != nil {
		return 0, err
	}

	embedModel := strings.TrimSpace(opts.Model)
	if embedModel == "" {
		embedModel = defaultEmbedModel
	}
	minSim := opts.SimThreshold
	if minSim <= 0 {
		minSim = defaultSimThreshold
	}
	topK := opts.TopK
	if topK <= 0 {
		topK = defaultTopK
	}

	var repoIndices []int
	var texts []string
	for i, n := range graph.Nodes {
		if n.Type != "repo" {
			continue
		}
		repoIndices = append(repoIndices, i)
		texts = append(texts, buildNodeDocument(n))
	}
	if len(repoIndices) < 2 {
		return 0, nil
	}

	vectors, err := embedBatch(ctx, client, embedModel, texts)
	if err != nil {
		return 0, err
	}

	return ApplyEmbeddings(graph, repoIndices, vectors, minSim, topK), nil
}

func newGenAIClient(ctx context.Context, cfg taxonomy.ResolvedLLMConfig) (*genai.Client, error) {
	switch cfg.Backend {
	case taxonomy.BackendVertex:
		location := cfg.Location
		if location == "" || location == "global" {
			// Vertex AI embedding models (e.g. gemini-embedding-001) are served on regional endpoints, not global.
			location = "us-central1"
		}
		return genai.NewClient(ctx, &genai.ClientConfig{
			Project:  cfg.Project,
			Location: location,
			Backend:  genai.BackendVertexAI,
		})
	case taxonomy.BackendGemini:
		return genai.NewClient(ctx, &genai.ClientConfig{
			APIKey:  cfg.APIKey,
			Backend: genai.BackendGeminiAPI,
		})
	default:
		return nil, fmt.Errorf("unsupported LLM backend: %s", cfg.Backend)
	}
}

func buildNodeDocument(n model.Node) string {
	parts := []string{n.Label}
	if n.Desc != "" {
		parts = append(parts, n.Desc)
	}
	if n.Language != "" {
		parts = append(parts, "language: "+n.Language)
	}
	if len(n.Topics) > 0 {
		parts = append(parts, "topics: "+strings.Join(n.Topics, ", "))
	}
	if len(n.Stack) > 0 {
		parts = append(parts, "stack: "+strings.Join(n.Stack, ", "))
	}
	return strings.Join(parts, " | ")
}

func embedBatch(ctx context.Context, client *genai.Client, modelName string, texts []string) ([][]float64, error) {
	vectors := make([][]float64, len(texts))
	for start := 0; start < len(texts); start += embedBatchSize {
		end := start + embedBatchSize
		if end > len(texts) {
			end = len(texts)
		}
		contents := make([]*genai.Content, 0, end-start)
		for _, text := range texts[start:end] {
			contents = append(contents, genai.NewContentFromText(text, genai.RoleUser))
		}
		resp, err := client.Models.EmbedContent(ctx, modelName, contents, &genai.EmbedContentConfig{
			TaskType: "SEMANTIC_SIMILARITY",
		})
		if err != nil {
			return nil, fmt.Errorf("embedding batch [%d:%d] with %s: %w", start, end, modelName, err)
		}
		if len(resp.Embeddings) != end-start {
			return nil, fmt.Errorf("embedding batch [%d:%d] returned %d vectors, want %d", start, end, len(resp.Embeddings), end-start)
		}
		for i, emb := range resp.Embeddings {
			vec := make([]float64, len(emb.Values))
			for j, v := range emb.Values {
				vec[j] = float64(v)
			}
			vectors[start+i] = vec
		}
	}
	return vectors, nil
}

// ApplyEmbeddings computes top-k semantic similarity edges and 2D PCA coordinates
// from precomputed embedding vectors, mutating graph in place and returning the
// number of semantic edges added.
func ApplyEmbeddings(graph *model.Graph, repoIndices []int, vectors [][]float64, minSim float64, topK int) int {
	if len(repoIndices) != len(vectors) || len(repoIndices) < 2 {
		return 0
	}

	// Build set of existing undirected pairs to avoid duplicating depends_on edges
	existingPairs := make(map[string]bool, len(graph.Edges))
	for _, e := range graph.Edges {
		existingPairs[canonicalPair(e.Source, e.Target)] = true
	}

	// 1. Project 2D semantic coordinates via 2-component PCA
	coords := ProjectPCA2D(vectors)
	for i, nodeIdx := range repoIndices {
		x := math.Round(coords[i][0]*10000) / 10000
		y := math.Round(coords[i][1]*10000) / 10000
		graph.Nodes[nodeIdx].X = &x
		graph.Nodes[nodeIdx].Y = &y
	}

	// 2. Compute top-k cosine similarity edges per repo
	type neighbor struct {
		targetID string
		sim      float64
	}
	added := 0
	for i, srcIdx := range repoIndices {
		srcID := graph.Nodes[srcIdx].ID
		var nbrs []neighbor
		for j, tgtIdx := range repoIndices {
			if i == j {
				continue
			}
			sim := CosineSimilarity(vectors[i], vectors[j])
			if sim >= minSim {
				nbrs = append(nbrs, neighbor{targetID: graph.Nodes[tgtIdx].ID, sim: sim})
			}
		}
		sort.Slice(nbrs, func(a, b int) bool {
			if nbrs[a].sim != nbrs[b].sim {
				return nbrs[a].sim > nbrs[b].sim
			}
			return nbrs[a].targetID < nbrs[b].targetID
		})
		limit := topK
		if len(nbrs) < limit {
			limit = len(nbrs)
		}
		for _, nbr := range nbrs[:limit] {
			pair := canonicalPair(srcID, nbr.targetID)
			if existingPairs[pair] {
				continue
			}
			existingPairs[pair] = true
			weight := math.Round(nbr.sim*1000) / 1000
			graph.Edges = append(graph.Edges, model.Edge{
				ID:     fmt.Sprintf("%s~%s", srcID, nbr.targetID),
				Source: srcID,
				Target: nbr.targetID,
				Label:  "related to",
				Kind:   "related_to",
				Weight: weight,
			})
			added++
		}
	}

	graph.Stats.SemanticEdgeCount += added
	graph.Stats.EdgeCount = len(graph.Edges)
	return added
}

func canonicalPair(a, b string) string {
	if a < b {
		return a + "|" + b
	}
	return b + "|" + a
}

// CosineSimilarity returns the cosine similarity between two equal-length vectors.
func CosineSimilarity(a, b []float64) float64 {
	if len(a) == 0 || len(a) != len(b) {
		return 0
	}
	var dot, normA, normB float64
	for i := range a {
		dot += a[i] * b[i]
		normA += a[i] * a[i]
		normB += b[i] * b[i]
	}
	if normA == 0 || normB == 0 {
		return 0
	}
	return dot / (math.Sqrt(normA) * math.Sqrt(normB))
}

// ProjectPCA2D projects high-dimensional vectors into deterministic 2D coordinates
// normalized to [-1, 1] using mean-centering and 2-component power iteration.
func ProjectPCA2D(vectors [][]float64) [][2]float64 {
	n := len(vectors)
	coords := make([][2]float64, n)
	if n == 0 || len(vectors[0]) == 0 {
		return coords
	}
	d := len(vectors[0])

	// Mean-center
	mean := make([]float64, d)
	for _, v := range vectors {
		for j := 0; j < d && j < len(v); j++ {
			mean[j] += v[j]
		}
	}
	for j := range mean {
		mean[j] /= float64(n)
	}

	centered := make([][]float64, n)
	for i, v := range vectors {
		row := make([]float64, d)
		for j := 0; j < d && j < len(v); j++ {
			row[j] = v[j] - mean[j]
		}
		centered[i] = row
	}

	// First principal component
	pc1 := powerIteration(centered, d, nil)
	// Deflate along pc1 for second principal component
	deflated := make([][]float64, n)
	for i, row := range centered {
		proj := dotProduct(row, pc1)
		dRow := make([]float64, d)
		for j := 0; j < d; j++ {
			dRow[j] = row[j] - proj*pc1[j]
		}
		deflated[i] = dRow
	}
	pc2 := powerIteration(deflated, d, pc1)

	var maxAbsX, maxAbsY float64
	for i, row := range centered {
		x := dotProduct(row, pc1)
		y := dotProduct(row, pc2)
		coords[i] = [2]float64{x, y}
		if math.Abs(x) > maxAbsX {
			maxAbsX = math.Abs(x)
		}
		if math.Abs(y) > maxAbsY {
			maxAbsY = math.Abs(y)
		}
	}

	for i := range coords {
		if maxAbsX > 1e-12 {
			coords[i][0] /= maxAbsX
		}
		if maxAbsY > 1e-12 {
			coords[i][1] /= maxAbsY
		}
	}
	return coords
}

func powerIteration(rows [][]float64, d int, orthogonalTo []float64) []float64 {
	vec := make([]float64, d)
	for j := 0; j < d; j++ {
		// Deterministic non-uniform seed
		vec[j] = 1.0 + float64(j%7)*0.13
	}
	normalize(vec)

	for iter := 0; iter < 40; iter++ {
		next := make([]float64, d)
		for _, row := range rows {
			p := dotProduct(row, vec)
			for j := 0; j < d; j++ {
				next[j] += p * row[j]
			}
		}
		if orthogonalTo != nil {
			p := dotProduct(next, orthogonalTo)
			for j := 0; j < d; j++ {
				next[j] -= p * orthogonalTo[j]
			}
		}
		if !normalize(next) {
			break
		}
		vec = next
	}
	return vec
}

func dotProduct(a, b []float64) float64 {
	var sum float64
	for i := range a {
		sum += a[i] * b[i]
	}
	return sum
}

func normalize(v []float64) bool {
	var norm float64
	for _, x := range v {
		norm += x * x
	}
	if norm < 1e-18 {
		return false
	}
	inv := 1.0 / math.Sqrt(norm)
	for i := range v {
		v[i] *= inv
	}
	return true
}
