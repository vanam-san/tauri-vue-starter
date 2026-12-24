# Releases

Published versions, newest first. Sources: Git tags and the repository's
[GitHub releases](https://github.com/vanam-san/tauri-vue-starter/releases). The
[changelog](../CHANGELOG.md) lists every change, and the [development guide](development.md#releases)
explains how a release is made.

| Version | Date | Summary |
|---|---|---|
| [1.2.0](https://github.com/vanam-san/tauri-vue-starter/releases/tag/v1.2.0) | 2026-12-24 | Smaller starter with 8 sections and 6 chart types, tablet layouts, system pickers on Android |
| [1.1.0](https://github.com/vanam-san/tauri-vue-starter/releases/tag/v1.1.0) | 2026-12-15 | Signed Android APK that installs, short release notes, automatic version bumps |
| [1.0.0](https://github.com/vanam-san/tauri-vue-starter/releases/tag/v1.0.0) | 2026-12-15 | First release: every section, native features, desktop and Android packages |

## Packages

| Version | Windows x64 | Linux x64 | macOS | Android arm64 |
|---|---|---|---|---|
| 1.2.0 | Unsigned | Unsigned | None | Signed |
| 1.1.0 | Unsigned | Unsigned | None | Signed |
| 1.0.0 | Unsigned | Unsigned | Intel only, unsigned | Unsigned, can't be installed |

Every release also has `SHA256SUMS.txt` and `release-manifest.json`.

## Known gaps

- **macOS:** GitHub's Mac runners were often unavailable, so 1.0.0 has no Apple Silicon build. macOS
  is paused in releases since 1.1.0.
- **Published by hand:** 1.0.0 and 1.1.0 were published from the finished builds of a release run whose
  macOS jobs never started. Their files passed the same name and checksum checks.
