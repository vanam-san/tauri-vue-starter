# Acceptance checklist

All boxes begin unchecked. Mark complete only with evidence (command output, test result or manual verification).

## Toolchain
- [ ] Exact Bun version pinned and minimum documented.
- [ ] Clean `bun install --frozen-lockfile` succeeds.
- [ ] Only bun.lock for JavaScript; no alternative runtime required by project scripts.
- [ ] `bun run lint`, `bun run typecheck`, `bun run test`, `bun run build` pass.
- [ ] Cargo formatting, Clippy and tests pass on supported runner.

## Showcase
- [ ] Dashboard
- [ ] Charts and Visualizations
- [ ] UI Components Showcase
- [ ] Data Tables
- [ ] Forms Playground
- [ ] Calendar
- [ ] Kanban Board
- [ ] Chat Interface
- [ ] File Manager
- [ ] Media Gallery
- [ ] Editors
- [ ] Maps
- [ ] Authentication Showcase
- [ ] Settings
- [ ] Native Tauri Playground

## UX and native
- [ ] Desktop and Android navigation, back behavior, themes and preferences verified.
- [ ] Keyboard access, focus, labels, loading/error/empty states and mobile overflow checked.
- [ ] SQLite migrations, parameterized CRUD, restart persistence and reset verified.
- [ ] File access is scoped; permission denial handled; desktop-only features gated.
- [ ] Demo authentication and simulated integrations clearly labeled.

## Release
- [ ] Version bump and mismatch tests pass; Android versionCode increases.
- [ ] Windows MSI/EXE, macOS DMG/APP, Linux AppImage/DEB/RPM, Android APK/AAB verified individually or explicitly marked untested.
- [ ] Signing status accurately recorded; secrets not committed.
- [ ] Actual artifacts have correct versions/architectures, SHA256 and manifest.
- [ ] README, CONTRIBUTING, CHANGELOG and status report complete.
