# Tauri Vue UI Template

A cross-platform (Windows, macOS, Linux, Android) UI showcase and reusable application template
built with **Tauri 2, Rust, Vue 3, TypeScript, Vite, Tailwind CSS 4 and shadcn-vue**, using
**Bun** as the only JavaScript runtime, package manager and script runner.

> **Status:** Phases 0–6 are complete: the foundation, every showcase section, native
> integration (SQLite, file system, dialogs, clipboard, notifications, window controls, tray),
> desktop and Android packaging, the versioning, CI and release pipeline, and the quality pass
> (error handling, accessibility scan and fixes, regression tests). Windows and macOS packages
> are built only by the release workflow, which has not run yet.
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
- **Error handling:** unhandled errors are logged (native log file in the app) and shown as a
  toast. A page that fails to render shows an error card while navigation keeps working, stale
  files after an update trigger a single reload, and a startup failure shows a Reload screen.
- **Accessibility:** a "Skip to content" link, labelled controls, keyboard-reachable scroll
  areas, and colour tokens that meet WCAG AA (4.5:1) for every accent in light and dark mode.
  `bun run a11y:check` scans every route with axe-core inside the real app.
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
| Accessibility scan (Linux, headless) | — | `./scripts/docker.ps1 bun run a11y:check` (report in `test-results/a11y-report.json`) |
| Native dev window | `bun run tauri dev` | not available (no display in the container) |
| Native build | `bun run tauri build` | `./scripts/docker.ps1 bun run tauri build` (Linux bundles) |
| Show version | `bun run version:show` | `./scripts/docker.ps1 bun run version:show` |
| Bump version (see [Versioning](#versioning)) | `bun run version:patch` / `version:minor` / `version:major` | `./scripts/docker.ps1 bun run version:patch` |
| Check version sync | `bun run release:check` | `./scripts/docker.ps1 bun run release:check` |
| Collect bundles with release names | `bun run bundles:collect` | `./scripts/docker.ps1 bun run bundles:collect` |
| Checksums + release manifest | `bun run release:manifest` | `./scripts/docker.ps1 bun run release:manifest` |
| Build Android toolchain image | — | `./scripts/docker.ps1 -Android -Build` |
| Android release APK + AAB (arm64) | `bun run tauri android build --apk --aab --target aarch64` | `./scripts/docker.ps1 -Android bun run tauri android build --apk --aab --target aarch64` |
| Android debug APK (emulator, x86_64) | `bun run tauri android build --debug --apk --target x86_64` | `./scripts/docker.ps1 -Android bun run tauri android build --debug --apk --target x86_64` |
| Android dev on a device | `bun run tauri android dev` | not available (no device access from the container) |

How the Docker setup works:

- `node_modules`, the Cargo caches and `src-tauri/target` live in Docker volumes, so Linux
  binaries never mix with host files.
- Linux build output is therefore inside the `cargo-target` volume. To copy a bundle out, run for
  example `docker compose run --rm dev sh -c "cp -r src-tauri/target/debug/bundle /app/bundle-out"`.

## Android

The Android project lives in `src-tauri/gen/android`, generated by `bun run tauri android init`
and committed. It uses Gradle 9.9.2, AGP 9.5.2, compileSdk/targetSdk 37 (Android 17) and
minSdk 24. Debug builds use the `dev.uitemplate.tauri.debug` app ID, so they install next to
release builds.

- **Toolchain:** the opt-in `android` Compose service (`docker/android.Dockerfile`) adds Temurin
  JDK 25 (LTS), Android SDK 37, build-tools 37.0.0, NDK r30 and the Rust Android targets on top of the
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
  - Elsewhere, set `ANDROID_KEYSTORE_PATH`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and
    `ANDROID_KEY_PASSWORD`. The release workflow sets these from repository secrets (see
    [Releases](#releases)).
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

- Debug builds get `_debug` and unsigned Android builds `_unsigned`. With `--unsigned`,
  desktop bundles are marked `_unsigned` too (the release workflow passes it when no signing
  credentials were used).
- The Android ABI is read from the native libraries inside the archive.
- Every version must match `VERSION`.
- Every name must pass the release name gate (below).
- Existing files are never overwritten. Use `--dry-run` to preview.

**Name gate.** A released file must be named
`Tauri_Vue_UI_Template_<VERSION>_<arch>[_<locale>][_unsigned][_debug]<ext>`, with an
architecture that fits the format (for example `amd64` for deb, `x86_64` for rpm, `arm64-v8a`
for APK/AAB). `bun run release:manifest` and the release workflow refuse any other file, such as
`setup.exe`, `app-release.apk` or a file carrying another version.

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
  services/             storage adapter (SQLite/localStorage), typed Rust commands, plugin wrappers,
                        global error handling
  stores/               Pinia stores (appearance, settings, session, notifications, ui)
  styles/               Tailwind 4 entry, design tokens, accent palettes
src-tauri/
  src/commands/         app, db and system commands
  src/database/         connection, migrations runner, repository, demo seed
  migrations/           numbered .sql schema migrations
  capabilities/         default.json (all platforms), desktop.json (desktop only), mobile.json (Android/iOS)
  gen/android/          Android Gradle project (from `tauri android init`, committed)
scripts/                version.ts, release-check.ts, release-manifest.ts, collect-bundles.ts,
                        smoke-native.ts, a11y-check.ts (+ a11y-allowlist.json), docker.ps1;
                        lib/ holds the tested naming/version rules and the WebDriver harness
.github/workflows/      ci.yml (checks on every PR), release.yml (tag → draft release)
docker/                 toolchain image, Android toolchain + emulator image
doc/                    architecture diagram, technical log, stack inventory, releases
```

## Versioning

`VERSION` is the single source of truth (currently `1.0.0`). It is mirrored in `package.json`,
`src-tauri/tauri.conf.json`, `src-tauri/Cargo.toml` and the crate's entry in
`src-tauri/Cargo.lock`. Vite injects it into the frontend as `__APP_VERSION__`.
`tauri.conf.json` also sets the macOS bundle version, the Linux package versions and the Android
`versionName`/`versionCode`.

- `bun run version:patch|minor|major` bumps `VERSION`, updates every mirrored file and moves the
  `CHANGELOG.md` `[Unreleased]` notes under the new version with today's date. Add
  `--dry-run` to preview.
- `bun run version:changelog` moves the `[Unreleased]` notes under the current version without
  bumping. Use it for a version that was never released, such as the first `1.0.0`.
- Both refuse to run when the files disagree, when a `v<version>` tag already exists, when the
  changelog already has that version, or when `[Unreleased]` is empty.
- **Android versionCode** is derived by the Tauri CLI as `major·1000000 + minor·1000 + patch`
  (`1.0.0` → `1000000`), so every bump increases it. Minor and patch must stay below 1000;
  `bun scripts/version.ts android-code` prints it.
- `bun run release:check` verifies the files agree. With `--tag vX.Y.Z` it also checks the tag,
  and with `--release` it requires a changelog section for the version and a version newer than
  every earlier `v*` tag.

## Releases

Workflows live in `.github/workflows/`. They use Bun only, and every action is pinned to a
commit SHA.

- **CI (`ci.yml`):** on every pull request and push to `master`. It runs lint, typecheck, tests,
  build and `release:check`. On Linux, Windows and macOS it then runs clippy, `cargo test` and a
  debug Tauri compile; `cargo fmt --check` runs on Linux.
- **Release (`release.yml`):** to release, run `bun run version:<part>` (or
  `version:changelog` for the first release), merge the change, then push the tag:
  `git tag v1.0.0 && git push origin v1.0.0`. The workflow then:
  1. Validates the tag against `VERSION`, the changelog and earlier tags, and refuses if a
     release for the tag already exists.
  2. Builds Windows x64 (NSIS, MSI), macOS aarch64 and x64 (DMG), Linux amd64 (AppImage, deb,
     rpm, on Ubuntu 22.04) and Android arm64 (APK, AAB). The APK's own versionName and
     versionCode are checked with `aapt2`.
  3. Collects the files under versioned names, applies the name gate and requires every
     platform. One failed target fails the whole release.
  4. Writes `SHA256SUMS.txt` and `release-manifest.json` from the real files.
  5. Creates a **draft** GitHub release with the changelog notes. A maintainer reviews it and
     publishes it on GitHub.
- **Dry run:** start the Release workflow by hand (Actions → Release → Run workflow). It runs the
  same builds and checks and keeps the packages as workflow artifacts, but creates no release.

**Signing secrets** (repository → Settings → Secrets and variables → Actions). All are optional.
Without them the packages are built unsigned and named `…_unsigned`. Linux packages are never
signed.

| Platform | Secrets |
|---|---|
| Windows (Authenticode) | `WINDOWS_CERTIFICATE` (base64 .pfx), `WINDOWS_CERTIFICATE_PASSWORD` |
| macOS (signing + notarization) | `APPLE_CERTIFICATE` (base64 .p12), `APPLE_CERTIFICATE_PASSWORD`, `APPLE_SIGNING_IDENTITY`, `APPLE_ID`, `APPLE_PASSWORD` (app-specific), `APPLE_TEAM_ID` |
| Android | `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD` |

## Platform builds

| Platform | Status |
|---|---|
| Linux (AppImage, deb, rpm) | Release bundles built in Docker; headless smoke test passes (debug binary) |
| Android (APK, AAB) | arm64 release APK/AAB (unsigned) and x86_64 debug APK built in Docker; checked on the Android 17 emulator |
| Windows (NSIS, MSI) | Built by the release workflow on `windows-latest`; not run yet |
| macOS (DMG, .app) | Built by the release workflow on `macos-latest` (aarch64, and x64 cross-compiled); not run yet |

## Troubleshooting

- **The dev server doesn't reload in Docker:** polling is enabled automatically through
  `VITE_USE_POLLING`. Make sure you started it with `-Ports`.
- **`version:patch` refuses to run:** read the `FAIL` line. Usually `[Unreleased]` in
  `CHANGELOG.md` is empty, or the version files disagree (`bun run release:check` shows which).
- **Data looks reset or a save failed:** open Settings → Database. It shows whether SQLite or the
  localStorage fallback is in use, along with any storage error.
- **A picked folder shows "Folder unavailable":** the folder was moved or deleted, or access was
  revoked. Forget it and pick it again.
- **The tray icon is missing on Linux:** your desktop may have no StatusNotifier/AppIndicator
  host. The app still runs; use the window controls instead.
- **Which JDK:** the Android image and the release workflow use Temurin JDK 25, the current
  LTS. Gradle 9.9 also runs on JDK 27, but the Tauri CLI (2.13.1) warns that Java 27 is too new,
  and 27 is not an LTS release. To change it, update the `JDK_*` build args in
  `docker/android.Dockerfile` and `JAVA_VERSION` in `release.yml` together (a test checks they
  match).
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
- **"Something went wrong" toasts:** the full error and stack are in the log. In the app, open
  Settings → Developer → log viewer; in a browser, open the developer console.
- **"This section failed to load":** the page threw while rendering. The rest of the app keeps
  working; "Try again" remounts the page. Check the log for the cause.
- **The app reloaded by itself once:** a lazily loaded file was missing, usually stale files after
  an update. It reloads at most once per version; if the problem persists, the page shows an
  error instead.
- **`a11y:check` fails after a design change:** read the rule and element in the output (full
  details in `test-results/a11y-report.json`). For accent or theme colours, the unit test
  "colour tokens meet WCAG AA" shows which pair fails.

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
