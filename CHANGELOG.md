# Changelog

All notable changes are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- MIT `LICENSE`, `CODE_OF_CONDUCT.md` (Contributor Covenant 2.1), `CONTRIBUTING.md`,
  `SECURITY.md` (GitHub private vulnerability reporting) and `SUPPORT.md`.
- GitHub issue forms (bug report, feature request), a pull request template and `CODEOWNERS`.
- A published `AGENTS.md` combining the project rules for AI coding agents and contributors.
- `.gitattributes` normalising line endings to LF (CRLF for Windows scripts) and marking binary,
  lockfile and generated paths.
- Docker-based Linux toolchain (Bun 1.4.5, Rust 1.100.1, Tauri Linux prerequisites).
- Vue 3 + TypeScript + Vite project with Bun-only scripts, `bun.lock` and a pinned Bun version.
- Tauri 2 backend with Bun build hooks, a least-privilege capability and an `app_info` command.
- Tailwind CSS 4 design tokens and shadcn-vue components.
- Theme system with light, dark and system modes, accent colours and a corner radius setting,
  all persisted.
- Desktop layout: collapsible grouped sidebar, breadcrumbs, command palette, notification center,
  theme switcher and profile menu.
- Mobile layout: top bar, navigation drawer and bottom navigation.
- Routes for all 15 showcase sections; Settings → Appearance, About and Updates.
- Unit tests for appearance, navigation, routing, breadcrumbs and time formatting.
- Dashboard with stat cards, revenue/users/orders trends, traffic sources, performance, recent
  transactions and activity, filtered by preset or custom date ranges.
- 19 chart demos (ECharts) with dataset, palette and per-chart controls, plus PNG/SVG export.
- UI Components showcase (buttons, form controls, display, overlays) with live property controls.
- Data table (TanStack Table v8): search, status filter, sorting, pagination, row selection and
  bulk actions, column visibility and resizing, inline editing, row actions, CSV export, and a
  mobile card view.
- Forms Playground: registration (async and cross-field validation), checkout (conditional
  fields) and team invite (dynamic field array), using VeeValidate + Zod.
- Calendar (month, week, day and agenda; create, edit, drag and resize; category filter), Kanban
  (drag and drop plus a keyboard "Move to" menu), Chat (local only, with a simulated reply), File
  Manager demo mode, Media Gallery with lightbox, Editors (Tiptap, sanitised Markdown preview,
  CodeMirror) and Maps (Leaflet + OpenStreetMap).
- Demonstration-only authentication: login, register, forgot/reset password, profile and a demo
  session reflected in the profile menu.
- Settings → General (start page, delete confirmations, motion, reset demo data), Notifications and
  Language (formatting locale, week start, time format).
- Seeded demo data persisted in versioned localStorage keys, with a global reset.
- Promise-based confirmation dialog that honours the delete-confirmation setting.
- Unit tests for demo generators, CSV escaping, form schemas, board/calendar/file helpers, Markdown
  sanitising, date ranges and demo reset.

- Local SQLite database (rusqlite, bundled): numbered migrations tracked by `PRAGMA user_version`,
  demo records, notes CRUD, activity history, compaction and demo reset. All queries are
  parameterized.
- Settings and all demo state persist in SQLite in the app. On first launch, data saved by
  earlier versions in localStorage is imported once. The browser preview keeps using
  localStorage.
- Native Playground covering:
  - app, OS and platform details and network status
  - open/save/folder dialogs and sandboxed file read/write
  - clipboard and system notifications (with permission handling)
  - window controls (minimise, maximise, close, resize, move, center)
  - system tray (Show/Hide/Quit) and a global shortcut
  - log writing and viewing
- File Manager "This device" tab: browse folders you pick, with sorting, filtering and
  text/image preview. Picked folders are remembered across restarts.
- Exports (CSV, chart PNG/SVG, media, files) use the native save dialog in the app.
- Settings → Database, Storage and Developer pages.
- Least-privilege capabilities:
  - every app command needs an explicit grant
  - file access without a dialog is limited to `$APPDATA/sandbox`
  - window, tray and shortcut permissions are granted on desktop only
- Rust unit tests (migrations, CRUD, injection safety, persistence across reopen) and frontend
  tests for the storage adapter, platform gating and capability rules.
- `bun run smoke:native`: a headless Linux smoke test that launches the real app twice under
  Xvfb via tauri-driver.
- Bundle settings for every desktop platform:
  - Linux: AppImage, deb (section `devel`), rpm (release 1).
  - Windows: per-user NSIS installer, en-US MSI, WebView2 download bootstrapper, SHA-256
    digest.
  - macOS: minimum 11.0, hardened runtime.
- Android support:
  - The Gradle project in `src-tauri/gen/android`, generated by `tauri android init`: Gradle
    9.9.2, AGP 9.5.2, compileSdk/targetSdk 37, minSdk 24, `.debug` app-ID suffix.
  - Optional release signing from a git-ignored `keystore.properties` or the
    `ANDROID_KEYSTORE_*` / `ANDROID_KEY_*` environment variables; without them release builds
    are unsigned.
- An Android toolchain image (`docker/android.Dockerfile`: Temurin JDK 25 LTS, SDK 37, build-tools
  37.0.0, NDK r30, Rust Android targets) and a headless Android 17 emulator image, both opt-in
  through the Compose `android` profile. `scripts/docker.ps1 -Android` runs commands in it.
- Android back button: it closes an open drawer, dialog or menu first, then goes back, and
  leaves the app at the start of the history (`useBackDismiss`, `mobile.json` capability).
- `bun run bundles:collect`: copies real build outputs to `dist-artifacts/` with versioned names
  without spaces, such as `Tauri_Vue_UI_Template_1.0.0_amd64.deb`. The ABI is read from inside
  Android archives, debug and unsigned builds are marked, and existing files are never
  overwritten.
- Version management:
  - `bun run version:patch|minor|major` bumps `VERSION` and updates `package.json`,
    `tauri.conf.json`, `Cargo.toml` and `Cargo.lock`. It also moves the `[Unreleased]` notes
    under the new version.
  - `bun run version:changelog` releases the notes under the current version without bumping.
  - Both refuse to run when the files disagree, when the version already has a tag or changelog
    section, or when there are no unreleased notes. `--dry-run` previews the changes.
- `bun run release:check` now also checks `Cargo.lock` and the Android versionCode. With
  `--tag` it checks the git tag; with `--release` it requires release notes and a version newer
  than every earlier release tag.
- Release name gate: every published file must be named
  `Tauri_Vue_UI_Template_<version>_<arch>…` with an architecture that fits its format. Generic or
  mis-versioned files are refused.
- `bun run release:manifest` writes `SHA256SUMS.txt` and `release-manifest.json` from the real
  files. `bun run bundles:collect --unsigned` marks desktop bundles built without signing
  credentials.
- GitHub Actions:
  - CI on every pull request: Bun checks, then Rust checks and a Tauri compile on Linux, Windows
    and macOS.
  - A release workflow triggered by a `vX.Y.Z` tag. It builds Windows, macOS (Apple Silicon and
    Intel), Linux and Android arm64; checks the APK's internal version; and creates a draft
    GitHub release with checksums and the manifest. Signing is optional and comes from
    repository secrets.

### Fixed

- `scripts/docker.ps1` no longer fails under Windows PowerShell 5.1 when Docker writes progress
  to stderr.
- On Android and other edge-to-edge screens, the drawer's close button and last item no longer
  sit under the status bar or gesture bar. The soft keyboard now resizes the page instead of
  covering inputs.

### Changed

- Renamed the project from "Tauri Vue UI Lab" to "Tauri Vue UI Template": product name, crate
  and package names, app identifier `dev.uitemplate.tauri`, storage keys (`uitemplate:`) and the
  Docker image. Collected release files are named `Tauri_Vue_UI_Template_<version>_<arch>…`.
- Agent planning documents other than `AGENTS.md` and `PROJECT_SHEET.md` are no longer tracked.
- Content Security Policy allows OpenStreetMap tile images.
- `downloadText`, `downloadBlob` and `downloadDataUrl` are now async. They return the saved
  path, or null if the user cancelled.
- The toolchain image adds Xvfb, D-Bus, WebKitWebDriver and tauri-driver 2.2.0.
- TanStack Table pinned to `~8.21`; Zod held on v3 for `@vee-validate/zod`.
