# Tauri Vue UI Template

A starter for building one app that runs on **Windows, macOS, Linux and Android**. It comes with
layouts, themes, UI components, a local SQLite database and a release pipeline, so you can start
with your own screens. The code supports macOS, but releases currently have no macOS download.

Built with Tauri 2, Rust, Vue 3, TypeScript, Tailwind CSS 4 and shadcn-vue. **Bun** is the only
JavaScript tool you need; Node.js and npm are not used.

**[Read the documentation](https://vanam-san.github.io/tauri-vue-starter/)**

<p align="center">
  <img src="doc/screenshots/desktop/dashboard-light.webp" alt="Dashboard in light mode with metric cards, a revenue chart and traffic sources" width="49%">
  <img src="doc/screenshots/desktop/dashboard-dark.webp" alt="The same dashboard in dark mode" width="49%">
</p>

## Quick start

### 1. Get the code

```bash
git clone https://github.com/vanam-san/tauri-vue-starter.git
cd tauri-vue-starter
```

### 2. Run it

Choose one option.

**Option A: on your computer.** Pick this to open the app in its own window. Install
[Bun](https://bun.sh) 1.4.5 or newer, Rust 1.92 or newer, and the
[Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your system. Then run:

```bash
bun install
bun run tauri dev    # opens the app window
```

To see it in a browser instead, run `bun run dev` and open <http://localhost:1420>.

**Option B: in Docker.** Pick this to avoid installing anything except Docker. You see the app in a
browser, where native features such as file dialogs are not available.

```bash
docker compose build dev
docker compose run --rm dev bun install
docker compose run --rm --service-ports dev bun run dev
```

Then open <http://localhost:1420>.

### 3. Build an installer

```bash
bun run tauri build
```

This builds for the system you are on. For Android, see the
[development guide](doc/development.md#android).

## What's included

| Section | What it shows |
|---|---|
| Dashboard | Metric cards, charts, recent activity and a date filter |
| Charts | Line, area, bar, donut, radar and heatmap, with PNG and SVG export |
| UI Components | Buttons, form controls, display components and overlays |
| Data Tables | Sorting, filtering, paging, editing and CSV export |
| Forms | Validation, conditional fields and dynamic rows |
| Authentication | Sign-in, registration and profile screens (demo only, not secure) |
| Native Playground | Files, clipboard, notifications, SQLite, logs, window and tray |
| Settings | Theme, language format, storage and app information |

- **Fits every screen.** Phones get bottom navigation, tablets get two columns, and desktops get a
  full sidebar.
- **Feels native on Android.** Dropdowns and date fields open the system pickers.
- **Works offline.** Data stays in a local SQLite database.
- **Themes.** Light, dark and system modes with 8 accent colours.

## Screenshots

<p align="center">
  <img src="doc/screenshots/desktop/charts.webp" alt="Line chart page with a controls panel" width="49%">
  <img src="doc/screenshots/desktop/tables.webp" alt="Customer table with search, a status filter and paging" width="49%">
  <img src="doc/screenshots/desktop/buttons.webp" alt="Button playground with a properties panel" width="49%">
  <img src="doc/screenshots/desktop/native.webp" alt="Native Playground with app details, clipboard and SQLite notes" width="49%">
  <br>
  <em>Charts, data tables, components and native features on desktop</em>
</p>

<p align="center">
  <img src="doc/screenshots/tablet/dashboard.webp" alt="Dashboard in two columns on a tablet, with the sidebar collapsed to icons" width="50%">
  <br>
  <em>Two columns on a tablet</em>
</p>

<p align="center">
  <img src="doc/screenshots/android/dashboard.webp" alt="Dashboard in the Android app with bottom navigation" width="30%">
  <img src="doc/screenshots/android/drawer.webp" alt="Navigation drawer in the Android app, listing every section" width="30%">
  <img src="doc/screenshots/android/picker.webp" alt="Android's system picker, opened from a dropdown in the app" width="30%">
  <br>
  <em>Android: dashboard, navigation drawer and the system picker</em>
</p>

## Make it your own

1. **Rename the app.** In `src-tauri/tauri.conf.json`, change `productName`, the window `title` and
   `identifier` (`dev.uitemplate.tauri` is a placeholder). If you build for Android, regenerate its
   project afterwards; the [development guide](doc/development.md#android) explains how.
2. **Add a section.** Create a page in `src/pages/`, list it in `src/config/navigation.ts`, and
   connect the two in `src/router/pages.ts`. The menus, routes and search update themselves. Then
   describe it in `website/src/content/docs/features/`; a test checks that every section has a page.
3. **Remove a section.** Delete its entries from those two files, then its page, docs page and
   screenshots. [Make it your own](website/src/content/docs/start/make-it-your-own.md#remove-a-section)
   has all the steps.

| Folder | What's in it |
|---|---|
| `src/pages/` | The screens |
| `src/components/` | Reusable parts; `ui/` holds the shadcn-vue components |
| `src/config/` | Navigation, theme and settings options |
| `src-tauri/` | The Rust side: commands, database and permissions |
| `scripts/` | Version, release and test scripts |
| `website/` | The documentation site |
| `doc/` | Technical documents and screenshots |

## Check your changes

```bash
bun run lint
bun run typecheck
bun run test
bun run build
```

If you changed Rust code, also run:

```bash
cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
cargo test --manifest-path src-tauri/Cargo.toml
```

With Docker, put `docker compose run --rm dev` in front of each command.

## Learn more

- [Documentation site](https://vanam-san.github.io/tauri-vue-starter/): features, guides and reference
- [Development guide](doc/development.md): all commands, Android, signing and releases
- [Troubleshooting](doc/troubleshooting.md): fixes for common problems
- [Architecture](doc/architecture.md) and [technology stack](doc/tech-stack.md)
- [Changelog](CHANGELOG.md) and [releases](doc/releases.md)
- [Contributing](CONTRIBUTING.md), [getting help](SUPPORT.md) and [security](SECURITY.md)

The larger example sections (Calendar, Kanban, Chat, File Manager, Media, Editors and Maps) were
removed to keep the starter small. You can still find them in
[v1.1.0](https://github.com/vanam-san/tauri-vue-starter/tree/v1.1.0).

## License

[MIT](LICENSE)
