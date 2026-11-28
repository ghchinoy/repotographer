package github

import (
	"bytes"
	"encoding/json"
	"fmt"
	"os/exec"
	"regexp"
	"sort"
	"strings"

	"github.com/ghchinoy/repotographer/internal/model"
)

// RepoManifests holds raw manifest file contents fetched from a repository's default branch.
type RepoManifests struct {
	GoMod         string
	PackageJSON   string
	PyprojectToml string
	CargoToml     string
}

const manifestBatchSize = 25

// FetchManifests retrieves go.mod, package.json, pyproject.toml, and Cargo.toml
// for the given repositories using batched `gh api graphql` calls.
func FetchManifests(owner string, repoNames []string) (map[string]RepoManifests, error) {
	if err := ValidateOwner(owner); err != nil {
		return nil, err
	}
	result := make(map[string]RepoManifests, len(repoNames))
	if len(repoNames) == 0 {
		return result, nil
	}

	for start := 0; start < len(repoNames); start += manifestBatchSize {
		end := start + manifestBatchSize
		if end > len(repoNames) {
			end = len(repoNames)
		}
		batch := repoNames[start:end]
		batchRes, err := fetchManifestBatch(owner, batch)
		if err != nil {
			return result, err
		}
		for k, v := range batchRes {
			result[k] = v
		}
	}

	return result, nil
}

func fetchManifestBatch(owner string, repoNames []string) (map[string]RepoManifests, error) {
	var qb strings.Builder
	qb.WriteString("query {")
	aliasToRepo := make(map[string]string, len(repoNames))
	for i, name := range repoNames {
		alias := fmt.Sprintf("r%d", i)
		aliasToRepo[alias] = name
		fmt.Fprintf(&qb, `
  %s: repository(owner: %q, name: %q) {
    goMod: object(expression: "HEAD:go.mod") { ... on Blob { text } }
    pkgJson: object(expression: "HEAD:package.json") { ... on Blob { text } }
    pyproject: object(expression: "HEAD:pyproject.toml") { ... on Blob { text } }
    cargo: object(expression: "HEAD:Cargo.toml") { ... on Blob { text } }
  }`, alias, owner, name)
	}
	qb.WriteString("\n}")

	cmd := exec.Command("gh", "api", "graphql", "-f", "query="+qb.String())
	var stdout, stderr bytes.Buffer
	cmd.Stdout = &stdout
	cmd.Stderr = &stderr
	if err := cmd.Run(); err != nil {
		return nil, fmt.Errorf("fetching manifests batch via gh graphql: %s", strings.TrimSpace(stderr.String()))
	}

	type blob struct {
		Text string `json:"text"`
	}
	type repoEntry struct {
		GoMod     *blob `json:"goMod"`
		PkgJson   *blob `json:"pkgJson"`
		Pyproject *blob `json:"pyproject"`
		Cargo     *blob `json:"cargo"`
	}
	var resp struct {
		Data map[string]*repoEntry `json:"data"`
	}
	if err := json.Unmarshal(stdout.Bytes(), &resp); err != nil {
		return nil, fmt.Errorf("parsing manifest GraphQL response: %w", err)
	}

	out := make(map[string]RepoManifests, len(repoNames))
	for alias, entry := range resp.Data {
		if entry == nil {
			continue
		}
		repoName := aliasToRepo[alias]
		var m RepoManifests
		if entry.GoMod != nil {
			m.GoMod = entry.GoMod.Text
		}
		if entry.PkgJson != nil {
			m.PackageJSON = entry.PkgJson.Text
		}
		if entry.Pyproject != nil {
			m.PyprojectToml = entry.Pyproject.Text
		}
		if entry.Cargo != nil {
			m.CargoToml = entry.Cargo.Text
		}
		if m.GoMod != "" || m.PackageJSON != "" || m.PyprojectToml != "" || m.CargoToml != "" {
			out[repoName] = m
		}
	}
	return out, nil
}

// ExtractInternalDeps scans fetched manifests for dependencies referencing other
// repositories owned by the same GitHub account and returns directed depends_on edges.
// knownRepoIDs maps lowercase repository name -> graph node ID (e.g., "litflow" -> "repo_litflow").
func ExtractInternalDeps(owner string, manifests map[string]RepoManifests, knownRepoIDs map[string]string) []model.Edge {
	ownerLower := strings.ToLower(owner)
	ghModRe := regexp.MustCompile(`(?i)github\.com/` + regexp.QuoteMeta(ownerLower) + `/([a-z0-9._-]+)`)
	npmScopeRe := regexp.MustCompile(`(?i)"@` + regexp.QuoteMeta(ownerLower) + `/([a-z0-9._-]+)"`)
	localReplaceRe := regexp.MustCompile(`(?i)=>\s*(?:\.\./)+([a-z0-9._-]+)`)

	seen := make(map[string]bool)
	var edges []model.Edge

	// Deterministic iteration order
	repoNames := make([]string, 0, len(manifests))
	for name := range manifests {
		repoNames = append(repoNames, name)
	}
	sort.Strings(repoNames)

	for _, repoName := range repoNames {
		srcID, ok := knownRepoIDs[strings.ToLower(repoName)]
		if !ok {
			continue
		}
		m := manifests[repoName]
		combined := strings.Join([]string{m.GoMod, m.PackageJSON, m.PyprojectToml, m.CargoToml}, "\n")

		var candidates []string
		for _, match := range ghModRe.FindAllStringSubmatch(combined, -1) {
			candidates = append(candidates, match[1])
		}
		for _, match := range npmScopeRe.FindAllStringSubmatch(m.PackageJSON, -1) {
			candidates = append(candidates, match[1])
		}
		for _, match := range localReplaceRe.FindAllStringSubmatch(m.GoMod, -1) {
			candidates = append(candidates, match[1])
		}

		for _, targetName := range candidates {
			targetLower := strings.ToLower(strings.TrimSuffix(targetName, ".git"))
			tgtID, exists := knownRepoIDs[targetLower]
			if !exists || tgtID == srcID {
				continue
			}
			edgeID := fmt.Sprintf("%s->%s", srcID, tgtID)
			if seen[edgeID] {
				continue
			}
			seen[edgeID] = true
			edges = append(edges, model.Edge{
				ID:     edgeID,
				Source: srcID,
				Target: tgtID,
				Label:  "depends on",
				Kind:   "depends_on",
				Weight: 1.0,
			})
		}
	}

	sort.Slice(edges, func(i, j int) bool {
		return edges[i].ID < edges[j].ID
	})
	return edges
}
