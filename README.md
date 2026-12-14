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
| Collect bundles with release names | `bun run bundles:collect` | `./scripts/docker.ps1 bun run bundles:collect` |
| Build Android toolchain image | — | `./scripts/docker.ps1 -Android -Build` |
| Android release APK + AAB (arm64) | `bun run tauri android build --apk --aab --target aarch64` | `./scripts/docker.ps1 -Android bun run tauri android build --apk --aab --target aarch64` |
| Android debug APK (emulator, x86_64) | `bun run tauri android build --debug --apk --target x86_64` | `./scripts/docker.ps1 -Android bun run tauri android build --debug --apk --target x86_64` |
| Android dev on a device | `bun run tauri android dev` | not available (no device access from the container) |

How the Docker setup works:

- `node_modules`, the Cargo caches and `src-tauri/target` live in Docker volumes, so Linux
  binaries never mix with host files.
- Linux build output is therefore inside the `cargo-target` volume. To copy a bundle out, run for
  example `docker compose run --rm dev sh -c "cp -r src-tauri/target/debug/bundle /app/bundle-out"`.

Coming in later phases:

- **Phase 5:** the version bump commands (`version:patch|minor|major`). Until then they exit
  with an error rather than doing nothing. Checksums, the release manifest and the CI
  workflows also arrive in Phase 5.

## Android

The Android project lives in `src-tauri/gen/android`, generated by `bun run tauri android init`
and committed. It uses Gradle 9.9.2, AGP 9.5.2, compileSdk/targetSdk 37 (Android 17) and
minSdk 24. Debug builds use the `dev.uitemplate.tauri.debug` app ID, so they install next to
release builds.

- **Toolchain:** the opt-in `android` Compose service (`docker/android.Dockerfile`) adds Temurin
  JDK 27, Android SDK 37, build-tools 37.0.0, NDK r30 and the Rust Android targets on top of the
  dev image. It adds about 5 GB.
  - The `android-emulator` service adds a headless Android 17 x86_64 emulator, about 9 GB more.
    It needs `/dev/kvm`, which Docker Desktop with WSL 2 provides.
  - On a native host, install the same JDK/SDK/NDK and set `JAVA_HOME`, `ANDROID_HOME` and
    `NDK_HOME`.
- **Signing:** release builds are unsigned unless signing values are provided. Do not commit
  the keystore or its properties; both are git-ignored. Provide the values in either of these
  ways:
  - Create `src-tauri/gen/android/keystore.properties` with `storeFile`, `storePassword`,
    `keyAlias` and `keyPassword`.
  - In CI, set `ANDROID_KEYSTORE_PATH`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and
    `ANDROID_KEY_PASSWORD`.
- **Back button:** it closes an open drawer, dialog or menu first, then goes back in the app's
  history, and leaves the app from the first page (`src/composables/useBackDismiss.ts`).
- **Regenerating the project:** if you re-run `tauri android init`, add back the two project
  edits: the signing block in `app/build.gradle.kts` (marked "project addition") and
  `android:windowSoftInputMode="adjustResize"` in `AndroidManifest.xml`. The Phase 4 tests fail
  if either is missing.

## Release file names

Tauri names bundles after the product name, which contains spaces
(`Tauri Vue UI Template_1.0.0_amd64.deb`). `bun run bundles:collect` copies the real outputs of
the last builds to `dist-artifacts/` under names with underscores:

| Build output | Collected as |
|---|---|
| deb / AppImage / rpm | `Tauri_Vue_UI_Template_1.0.0_amd64.deb`, `…_amd64.AppImage`, `…_x86_64.rpm` |
| Windows NSIS / MSI | `Tauri_Vue_UI_Template_1.0.0_x64-setup.exe`, `…_x64_en-US.msi` |
| macOS DMG | `Tauri_Vue_UI_Template_1.0.0_aarch64.dmg` / `…_x64.dmg` |
| Android APK / AAB | `Tauri_Vue_UI_Template_1.0.0_arm64-v8a.apk`, `…_arm64-v8a.aab` |

The collector follows these rules:

- Debug builds get `_debug` and unsigned Android builds `_unsigned`.
- The Android ABI is read from the native libraries inside the archive.
- Every version must match `VERSION`.
- Existing files are never overwritten. Use `--dry-run` to preview.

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
  capabilities/         default.json (all platforms), desktop.json (desktop only), mobile.json (Android/iOS)
  gen/android/          Android Gradle project (from `tauri android init`, committed)
scripts/                version.ts, release-check.ts, smoke-native.ts, collect-bundles.ts, docker.ps1
docker/                 toolchain image, Android toolchain + emulator image
doc/                    architecture diagram, technical log, stack inventory, releases
```

## Versioning

`VERSION` is the single source of truth (currently `1.0.0`). It is mirrored in `package.json`,
`src-tauri/tauri.conf.json` and `src-tauri/Cargo.toml`; `bun run release:check` verifies they
match. Vite injects it into the frontend as `__APP_VERSION__`.

## Platform builds

| Platform | Status |
|---|---|
| Linux (AppImage, deb, rpm) | Release bundles built in Docker; headless smoke test passes (debug binary) |
| Android (APK, AAB) | arm64 release APK/AAB (unsigned) and x86_64 debug APK built in Docker; checked on the Android 17 emulator |
| Windows (NSIS, MSI) | Configured; not built yet (needs a Windows host or the Phase 5 CI runner) |
| macOS (DMG, .app) | Configured; not built yet (needs a macOS host or the Phase 5 CI runner) |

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
- **"Detected Java 27, but Gradle 9.9.2 … can only run on Java up to 26":** the Tauri CLI
  (2.13.1) prints this, but its check is out of date. Gradle has supported Java 27 since 9.8.0,
  and the Android builds pass on JDK 27. If a future build does fail with a Java error, switch
  the image to JDK 25 LTS (`JDK_*` build args).
- **Gradle wrapper fails with "Connect timed out":** Java uses only the first address it
  resolves, and on some networks one GitHub CDN address is unreachable. Download
  `gradle-<version>-bin.zip` with curl, check it against the published `.sha256`, and place it
  in the wrapper's folder under `/root/.gradle/wrapper/dists/…/<hash>/` in the `gradle-cache`
  volume. The wrapper then skips the download.
- **A debug APK won't install over an older one (signatures differ):** the debug keystore lives
  in the `android-home` volume. If you deleted the volume, uninstall the old app with
  `adb uninstall dev.uitemplate.tauri.debug` first.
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
