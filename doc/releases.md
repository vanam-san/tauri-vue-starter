# Releases

Sources: `git tag --list` (no tags) and the repository's GitHub releases (none).

No releases are recorded. The repository has no Git tags and no GitHub releases have been
published.

| Version | Release date | Summary |
|---|---|---|
| — | — | No releases yet. `VERSION` is `1.0.0` (unreleased). |

Releases are produced by `.github/workflows/release.yml` when a `vX.Y.Z` tag is pushed. The
workflow creates a draft GitHub release with versioned packages, `SHA256SUMS.txt` and
`release-manifest.json`. A maintainer then publishes it. See the
[development guide](development.md#releases).
