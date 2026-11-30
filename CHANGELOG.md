# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and [Common Changelog](https://common-changelog.org/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.3.0] - 2026-11-30

### Added
- **Recency Filtering & Pin Allowlist:** Added `--since <YYYY-MM-DD|RFC3339>`, `--max-age <duration>` (e.g., `3y`, `18m`, `90d`), and `--pin <repo1,repo2>` flags to `repotographer map` and `repotographer suggest`, plus matching `since`, `max_age`, and `pin` parameters on MCP tools `map_github_account` and `suggest_taxonomy` (`[repotographer-coz]`).
- **Topographic Atlas WebP Renderer:** Added native `webp` output format (`--format ...webp` and MCP `render_graph`), capturing frameless high-DPI Topographic Atlas snapshots via headless Chrome/Chromium (`?capture=1`) and `cwebp`/`ffmpeg` with graceful skip when unavailable (`[repotographer-10b]`).
- **Semantic Embeddings & Internal Dependencies:** Added batched GraphQL manifest inspection (`go.mod`, `package.json`, `pyproject.toml`, `Cargo.toml`) for internal `depends_on` edges and Gemini semantic embeddings (`gemini-embedding-001`) with `related_to` edges and 2D PCA `(x,y)` coordinates.
- **README Hero Preview:** Added a 3-year Topographic Atlas WebP preview of `ghchinoy` repositories to `README.md` and refreshed `examples/sample-map/` and the live interactive demo (`[repotographer-10b]`).

### Changed
- **Hermetic WebGL2 Visualizer:** Replaced the CDN-loaded Cytoscape.js HTML template with a self-contained Lit Web Component supporting both Semantic 2D Topographic Atlas (Gaussian KDE domain contours) and WebGL2 Sigma.js v3 Network modes.
- **Clustering Accuracy:** Switched technology hub keyword matching to whole-word boundary checks to prevent false substring matches.

## [0.2.3] - 2026-11-28

### Security
- Hardened Go toolchain floor to `go 1.26.10` and upgraded Go module dependencies (`google.golang.org/genai`, `github.com/modelcontextprotocol/go-sdk`, `golang.org/x/net`, `golang.org/x/crypto`, `google.golang.org/grpc`) to resolve 10 reachable CVEs.
- Hardened `docs-site` Node.js security floor (`>=22.23.4`) in `package.json` and `.github/workflows/deploy-docs.yml`, and upgraded `astro` (`^7.4.13`) and `sharp` (`^0.35.6`) to resolve `GHSA-mh32-jxcr-mh9f` and `GHSA-r3h5-4585-7x3w`.
- Added strict GitHub owner validation (`ValidateOwner`) and absolute path resolution in `RenderPNG` to prevent CLI flag injection in `gh` and `dot` invocations.

### Changed
- Propagated Cobra command context (`cmd.Context()`) to taxonomy generation instead of detached `context.Background()`, checked previously ignored JSON/file write errors in MCP tool handlers, and migrated `docs-site/astro.config.mjs` to Starlight 0.42 syntax.

## [0.2.2] - 2026-09-26

### Fixed
- Fixed overview layout distortion caused by hidden standalone nodes and canvas hitbox desync in the HTML visualizer (`#6`).

## [0.2.1] - 2026-08-22

_Initial tagged release with multi-platform GoReleaser binaries._

### Added
- Go CLI (`map`, `suggest`, `render`, `version`) and MCP stdio server (`map_github_account`, `suggest_taxonomy`, `render_graph`, `mcp config`) (`#1`).
- Agent Plugin manifest (`plugins/repotographer/`), Astro Starlight documentation site with live demo, and automated GoReleaser GitHub Actions workflow.
- Graceful deterministic heuristic fallback when Gemini or Vertex AI credentials are absent, with automatic ambient GCP project detection (`GOOGLE_CLOUD_PROJECT`, `PROJECT_ID`, `GCP_PROJECT`).

### Fixed
- Resolved `DOMContentLoaded` race condition in the interactive HTML visualizer (`#5`).

[Unreleased]: https://github.com/ghchinoy/repotographer/compare/v0.3.0...HEAD
[0.3.0]: https://github.com/ghchinoy/repotographer/compare/v0.2.3...v0.3.0
[0.2.3]: https://github.com/ghchinoy/repotographer/compare/v0.2.2...v0.2.3
[0.2.2]: https://github.com/ghchinoy/repotographer/compare/v0.2.1...v0.2.2
[0.2.1]: https://github.com/ghchinoy/repotographer/releases/tag/v0.2.1
