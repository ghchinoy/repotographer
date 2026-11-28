package github

import (
	"testing"
)

func TestExtractInternalDeps(t *testing.T) {
	known := map[string]string{
		"website-ghc-wtf": "repo_website_ghc_wtf",
		"litflow":         "repo_litflow",
		"read-aloud":      "repo_read_aloud",
		"beads-run":       "repo_beads_run",
		"lustrous-lit":    "repo_lustrous_lit",
	}

	manifests := map[string]RepoManifests{
		"website-ghc-wtf": {
			PackageJSON: `{"dependencies": {"@ghchinoy/litflow": "^0.5.2"}}`,
			GoMod:       "module fieldnotes\nrequire github.com/ghchinoy/read-aloud v0.0.0\nreplace github.com/ghchinoy/read-aloud => ../../read-aloud\n",
		},
		"beads-run": {
			PackageJSON: `{"dependencies": {"@ghchinoy/lustrous-lit": "0.2.0"}}`,
			GoMod:       "module github.com/ghchinoy/beads-run\n",
		},
	}

	edges := ExtractInternalDeps("ghchinoy", manifests, known)
	if len(edges) != 3 {
		t.Fatalf("ExtractInternalDeps() returned %d edges, want 3: %+v", len(edges), edges)
	}

	wantIDs := map[string]bool{
		"repo_website_ghc_wtf->repo_litflow":    false,
		"repo_website_ghc_wtf->repo_read_aloud": false,
		"repo_beads_run->repo_lustrous_lit":     false,
	}
	for _, e := range edges {
		if e.Kind != "depends_on" {
			t.Errorf("edge %s Kind = %q, want %q", e.ID, e.Kind, "depends_on")
		}
		if _, ok := wantIDs[e.ID]; !ok {
			t.Errorf("unexpected edge %q", e.ID)
		}
		wantIDs[e.ID] = true
	}
	for id, found := range wantIDs {
		if !found {
			t.Errorf("missing expected edge %q", id)
		}
	}
}
