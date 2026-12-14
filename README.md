# Tauri Vue UI Template

A cross-platform (Windows, macOS, Linux, Android) UI showcase and reusable application template
built with **Tauri 2, Rust, Vue 3, TypeScript, Vite, Tailwind CSS 4 and shadcn-vue**, using
**Bun** as the only JavaScript runtime, package manager and script runner.

> **Status:** Phases 0–3 are complete: the foundation, every showcase section, and native
> integration (SQLite, file system, dialogs, clipboard, notifications, window controls, tray).
> Mobile and desktop packaging (Phase 4) and the release pipeline (Phase 5) are still to come.
> See [doc/](doc/) for architecture, technology stack and change history.

## What works today

- Adaptive layouts:
  - **Desktop:** collapsible sidebar (Ctrl+B) with grouped, expandable navigation, a top bar with
    breadcrumbs, a command palette (Ctrl/Cmd+K), a notification center, a theme switcher and a
    profile menu.
  - **Mobile / narrow windows:** a top app bar, a navigation drawer and a bottom navigation bar,
    with touch-sized targets and safe-area insets.
- **Theme system:** light, dark and system modes, 8 accent colours and an adjustable corner
  radius. Everything is built on CSS design tokens, persisted locally and applied before first
  paint.
- **Showcase sections** (seeded demo data, saved on this device, resettable from Settings):
  - Dashboard with date-range filtering, plus 19 ECharts demos with live controls and PNG/SVG export.
  - UI Components (buttons, form controls, display, overlays), Data Tables (TanStack) and a Forms
    Playground (VeeValidate + Zod).
  - Calendar (FullCalendar), Kanban (drag and drop), Chat, File Manager (demo file system plus
    real folders you pick), Media Gallery, Editors (Tiptap, Markdown, CodeMirror) and Maps
    (Leaflet + OpenStreetMap).
  - Authentication flows: demonstration only, nothing is verified or stored.
- **Persistence:**
  - **In the app:** settings and demo data live in a local SQLite database. Migrations run at
    startup, every query is parameterized, and it works offline.
  - **In the browser preview:** the same data uses localStorage.
  - **Exports:** in the app, exports open the native save dialog.
- **Native Playground:** each card is labelled "Desktop + Android" or "Desktop only".
  - **Desktop + Android:** app and platform info, file open/save/folder dialogs, sandboxed file
    read/write, clipboard, system notifications (with permission handling), SQLite notes CRUD
    with activity history, logging, and network status.
  - **Desktop only:** window controls and a system tray with a global shortcut. These are
    hidden on Android.
- **Settings:**
  - General: start page, delete confirmations, motion, reset demo data.
  - Appearance and Notifications.
  - Language: formatting locale, week start, 12/24 h.
  - Database: schema version, table counts, compact, reset.
  - Storage: app folder sizes.
  - Developer: environment, IPC ping, log viewer.
  - About and Updates: the real version and build information from the Rust `app_info` command.
- **Version:** shown in the sidebar footer, About and Updates.
- **Tooling:** unit tests (Vitest), ESLint, strict TypeScript, and a Linux toolchain in Docker.

Screenshots are not included yet.

## Requirements

**Option A — Docker (no host toolchain needed):** Docker Desktop with the Linux engine. This
builds and checks the frontend and the Linux desktop app.

**Option B — native host:** Bun ≥ 1.4.5 (pinned: `.bun-version`), Rust 1.100.1 (minimum 1.92),
and the [Tauri 2 prerequisites](https://v2.tauri.app/start/prerequisites/) for your OS: WebView2
and MSVC Build Tools on Windows, Xcode on macOS, WebKitGTK 4.1 on Linux. You need this option to
open a native window on Windows/macOS or to build Windows/macOS installers.

Node.js, npm, pnpm and yarn are not used. `bunfig.toml` sets `run.bun = true`, so package binaries
run under Bun even when their shebang asks for Node.

## Commands

| Task | Native host | Docker (PowerShell) |
|---|---|---|
| Build toolchain image | — | `./scripts/docker.ps1 -Build` |
| Install dependencies | `bun install` | `./scripts/docker.ps1 bun install` |
| Dev server (http://localhost:1420) | `bun run dev` | `./scripts/docker.ps1 -Ports bun run dev` |
| Production frontend build | `bun run build` | `./scripts/docker.ps1 bun run build` |
| Preview build | `bun run preview` | — |
| Lint | `bun run lint` | `./scripts/docker.ps1 bun run lint` |
| Type check | `bun run typecheck` | `./scripts/docker.ps1 bun run typecheck` |
| Unit tests | `bun run test` | `./scripts/docker.ps1 bun run test` |
| Rust format, lint, tests | `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings`, `cargo test` (in `src-tauri/`) | `./scripts/docker.ps1 sh -c "cd src-tauri && cargo test"` |
| Native smoke test (Linux, headless) | — | `./scripts/docker.ps1 bun run smoke:native` (writes screenshots to `test-results/`) |
| Native dev window | `bun run tauri dev` | not available (no display in the container) |
| Native build | `bun run tauri build` | `./scripts/docker.ps1 bun run tauri build` (Linux bundles) |
| Show version | `bun run version:show` | `./scripts/docker.ps1 bun run version:show` |
| Check version sync | `bun run release:check` | `./scripts/docker.ps1 bun run release:check` |

How the Docker setup works:

- `node_modules`, the Cargo caches and `src-tauri/target` live in Docker volumes, so Linux
  binaries never mix with host files.
- Linux build output is therefore inside the `cargo-target` volume. To copy a bundle out, run for
  example `docker compose run --rm dev sh -c "cp -r src-tauri/target/debug/bundle /app/bundle-out"`.

Coming in later phases:

- **Phase 4:** the Android commands (`bun run tauri android init|dev|build`).
- **Phase 5:** the version bump commands (`version:patch|minor|major`). Until then they exit
  with an error rather than doing nothing.

## Folder structure

```text
src/
  components/ui/        shadcn-vue primitives (vendored via the shadcn-vue CLI)
  components/layout/    sidebar, top bar, breadcrumbs, command palette, mobile chrome
  components/shared/    app-level reusable pieces
  config/               navigation (single source of truth), appearance, demo identity
  components/native/    Native Playground cards
  composables/          persistence, platform detection, app info, native actions, breadcrumbs
  layouts/              DesktopLayout, MobileLayout
  pages/                section pages and settings
  router/               routes generated from the navigation config
  services/             storage adapter (SQLite/localStorage), typed Rust commands, plugin wrappers
  stores/               Pinia stores (appearance, settings, session, notifications, ui)
  styles/               Tailwind 4 entry, design tokens, accent palettes
src-tauri/
  src/commands/         app, db and system commands
  src/database/         connection, migrations runner, repository, demo seed
  migrations/           numbered .sql schema migrations
  capabilities/         default.json (all platforms), desktop.json (desktop only)
scripts/                version.ts, release-check.ts, smoke-native.ts, docker.ps1
docker/                 toolchain image
doc/                    architecture diagram, technical log, stack inventory, releases
```

## Versioning

`VERSION` is the single source of truth (currently `1.0.0`). It is mirrored in `package.json`,
`src-tauri/tauri.conf.json` and `src-tauri/Cargo.toml`; `bun run release:check` verifies they
match. Vite injects it into the frontend as `__APP_VERSION__`.

## Platform builds

| Platform | Status |
|---|---|
| Linux (deb) | Phase 1 debug bundle built in Docker (see `doc/technical-log.md`) |
| Windows, macOS | Requires a native host or CI (Phase 4/5) |
| Android | Phase 4 |

## Troubleshooting

- **The dev server doesn't reload in Docker:** polling is enabled automatically through
  `VITE_USE_POLLING`. Make sure you started it with `-Ports`.
- **`version:patch` fails:** this is expected until Phase 5.
- **Data looks reset or a save failed:** open Settings → Database. It shows whether SQLite or the
  localStorage fallback is in use, along with any storage error.
- **A picked folder shows "Folder unavailable":** the folder was moved or deleted, or access was
  revoked. Forget it and pick it again.
- **The tray icon is missing on Linux:** your desktop may have no StatusNotifier/AppIndicator
  host. The app still runs; use the window controls instead.
- **TypeScript 7 appears after `bun update`:** keep `typescript` on `~6.0`. vue-tsc and
  typescript-eslint do not support the TS 7 native compiler.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the setup, the checks to
run and the commit conventions. [AGENTS.md](AGENTS.md) summarises the project rules for AI coding
agents and humans alike, and [PROJECT_SHEET.md](PROJECT_SHEET.md) defines the showcase scope.

- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md): report vulnerabilities privately, never in a public issue
- [Getting help](SUPPORT.md)

## License

Released under the [MIT License](LICENSE).

The app identifier `dev.uitemplate.tauri` is a template placeholder. Change it (in
`src-tauri/tauri.conf.json`) before you distribute an app built from this template.
