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

### Changed

- Renamed the project from "Tauri Vue UI Lab" to "Tauri Vue UI Template": product name, crate
  and package names, app identifier `dev.uitemplate.tauri`, storage keys (`uitemplate:`) and the
  Docker image. Installer names now start with `Tauri-Vue-UI-Template_`.
- Agent planning documents other than `AGENTS.md` and `PROJECT_SHEET.md` are no longer tracked.
- Content Security Policy allows OpenStreetMap tile images.
- `downloadText`, `downloadBlob` and `downloadDataUrl` are now async. They return the saved
  path, or null if the user cancelled.
- The toolchain image adds Xvfb, D-Bus, WebKitWebDriver and tauri-driver 2.2.0.
- TanStack Table pinned to `~8.21`; Zod held on v3 for `@vee-validate/zod`.
