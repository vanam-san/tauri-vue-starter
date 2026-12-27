# Technical log

One entry per commit on `master`, oldest first, derived from `git log`. The history starts at
`84f07ab`; nothing earlier exists. Paths are marked `A` added, `M` modified, `R` renamed and `D`
deleted. Run `git show <commit>` for the full file list and details.

## 84f07ab59d3e3888464e171daeeb3521e8d2f7dc — chore: initial commit

- **Date:** 2026-12-14. 249 files, all `A`.
- **Changed paths:** `A` planning documents, toolchain (`compose.yaml`, `docker/`, `bunfig.toml`),
  frontend (`src/**`), backend (`src-tauri/**`), version scripts (`VERSION`, `scripts/`).
- **Description:** Phases 0 and 1: Docker toolchain with Bun and Rust, the Vue and Tauri scaffold,
  adaptive layouts, themes, command palette, routes for every section and the first unit tests.

## 6ea1ea5ac13e8820c25a26843bac8d1cea66d4dd — feat: add showcase sections and native integration

- **Date:** 2026-12-14. 348 files: 308 `A`, 35 `M`, 5 `D`.
- **Changed paths:** `A` `src/{pages,data,components,services,composables}/**`,
  `src-tauri/src/{database,commands,models}/**`, `src-tauri/migrations/0001_init.sql`,
  `src-tauri/capabilities/desktop.json`, `scripts/smoke-native.ts`, `doc/*`, `.github/**`, `LICENSE`
  and community files; `M` `package.json`, `src-tauri/{Cargo.toml,build.rs,src/lib.rs}`, `AGENTS.md`;
  `D` local planning documents, now git-ignored.
- **Description:** Phases 2 and 3: every showcase section with demo data, SQLite with migrations,
  the Native Playground, least-privilege capabilities and the headless smoke test. Publishes the
  project under MIT and renames it from "Tauri Vue UI Lab".

## 1e1e9e0c7f6201c784a36c40b5dece2a97e59586 — chore(deps): rename root workspace in bun.lock

- **Date:** 2026-12-14.
- **Changed paths:** `M` `bun.lock`.
- **Description:** Applies the project rename to the lockfile. No dependency versions change.

## ab2b2a946518d6db58a5361642425b022c4a75f6 — feat: add desktop packaging config and Android support

- **Date:** 2026-12-15. 61 files: 46 `A`, 15 `M`.
- **Changed paths:** `A` `docker/android.Dockerfile`, `src-tauri/gen/android/**`,
  `src-tauri/capabilities/mobile.json`, `src/composables/useBackDismiss.ts`,
  `scripts/collect-bundles.ts`, `scripts/lib/bundle-names.ts`, `src/__tests__/phase4.test.ts`;
  `M` `compose.yaml`, `scripts/docker.ps1`, `src-tauri/tauri.conf.json`, mobile layout files, docs.
- **Description:** Phase 4: Windows, macOS and Linux bundles, the Android toolchain, emulator and
  project, back-button handling, safe areas, and versioned file names for build outputs.

## 53be3603e9ad9d009e95469f38d7010c5f851557 — build(android): use Temurin JDK 25 LTS in the Android toolchain image

- **Date:** 2026-12-15.
- **Changed paths:** `M` `docker/android.Dockerfile`.
- **Description:** Replaces JDK 27 with the LTS release that the release workflow also uses.

## e4c83fb11b2e07de6619eb7865f478adc32676e3 — feat(release): add version bumps, release gates, CI and release workflows

- **Date:** 2026-12-15. 11 files.
- **Changed paths:** `A` `scripts/lib/{versioning,version-sources,release-manifest}.ts`,
  `scripts/release-manifest.ts`, `.github/workflows/{ci,release}.yml`, `src/__tests__/phase5.test.ts`;
  `M` `scripts/{version,release-check,collect-bundles}.ts`, `package.json`.
- **Description:** Phase 5: synchronised version bumps, a release name gate, checksums and manifest,
  CI on three systems, and a tag-driven workflow that creates a draft release.

## c088fc3ac95aee26b877bac5597c660cc8bd8d10 — docs: document versioning, CI and the release process

- **Date:** 2026-12-15. 7 files.
- **Changed paths:** `M` `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`,
  `doc/{architecture,releases,tech-stack,technical-log}.md`.
- **Description:** Documents Phase 5.

## c35d6347fac87e5c27bd4b96acba39aaed089fcf — feat(errors): add global error handling, page error boundary and startup fallback

- **Date:** 2026-12-15.
- **Changed paths:** `A` `src/services/errors.ts`, `src/lib/startupError.ts`,
  `src/components/shared/{ErrorBoundary,LoadErrorState}.vue`; `M` `src/main.ts`, `src/App.vue`.
- **Description:** Logs unhandled errors and shows a toast, keeps navigation working when a page
  fails, reloads once on stale files and shows a Reload screen when startup fails.

## b41e7f9e9233017f7e21d22eaeda12683f6f1b7a — feat(a11y): add skip link, axe-core scan and fix accessibility findings

- **Date:** 2026-12-15.
- **Changed paths:** `A` `src/components/layout/SkipLink.vue`, `scripts/a11y-check.ts`,
  `scripts/a11y-allowlist.json`, `scripts/lib/tauri-webdriver.ts`; `M` `scripts/smoke-native.ts`,
  `package.json`, `bun.lock`, `tsconfig.node.json`, layouts, styles, components and pages.
- **Description:** Scans every route in the real Linux app and fixes the findings: contrast,
  accessible names, focusable scroll areas and list structure.

## e344d9443cb81e063edfc4a33ad326f84c8097d3 — test: cover error handling, accessibility fixes and colour contrast

- **Date:** 2026-12-15.
- **Changed paths:** `A` `src/__tests__/phase6.test.ts`.
- **Description:** Regression tests for the two commits above.

## b6107d94fa9dab2338cc2998315ef62a0ab3133f — docs: document error handling and accessibility checks

- **Date:** 2026-12-15.
- **Changed paths:** `M` `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`,
  `doc/{architecture,tech-stack,technical-log}.md`.
- **Description:** Documents Phase 6.

## 9de624bbeb9caae001589cb6f3941f793b0805bc — docs: shorten README, add screenshots and a development guide

- **Date:** 2026-12-15. PR #5.
- **Changed paths:** `A` `doc/development.md`, `docs/screenshots/*.png` (6 files); `M` `README.md`,
  `CONTRIBUTING.md`, `CHANGELOG.md`, `doc/{releases,technical-log}.md`.
- **Description:** Reduces the README to an overview and quick start; the details move to the
  development guide.

## 44dd16741e8fab3ad9869f70204234612d197b30 — fix(ci): stop pipe errors failing the Android release job

- **Date:** 2026-12-15.
- **Changed paths:** `M` `.github/workflows/release.yml`, `src/__tests__/phase5.test.ts`,
  `CHANGELOG.md`, `doc/{development,technical-log}.md`.
- **Description:** Under `pipefail`, `yes |` and `| head` failed steps whose real command had
  succeeded. Both are rewritten, and a test rejects the pattern.

## b63401cea4358f991090b05e134e7770e6a24960 — docs(readme): separate desktop and Android screenshots

- **Date:** 2026-12-15. PR #7.
- **Changed paths:** `R` `docs/screenshots/android.png` → `android-dashboard.png`; `A`
  `docs/screenshots/{android-drawer,android-components}.png`; `M` `README.md`, `CHANGELOG.md`,
  `doc/{development,technical-log}.md`.
- **Description:** Splits the README gallery into desktop and Android.

## 47e96b5c6c99bc98c8727f44370b53c5408ba1bc — fix(dashboard): keep the Traffic sources legend inside its card

- **Date:** 2026-12-15. PR #8.
- **Changed paths:** `M` `src/components/dashboard/TrafficDonut.vue`,
  `docs/screenshots/{dashboard-light,dashboard-dark}.png`, `CHANGELOG.md`, `doc/technical-log.md`.
- **Description:** The donut and its legend stack when the card is narrower than 384 px.

## 132d83f30e92bea5ec5f4062213cfa2054e5d12a — ci: build Android on runners with Gradle caching and a debug APK artifact

- **Date:** 2026-12-15. PR #9.
- **Changed paths:** `A` `.github/workflows/android-build.yml`; `M`
  `.github/workflows/{ci,release}.yml`, `src/__tests__/phase5.test.ts`, `CHANGELOG.md`,
  `doc/{development,architecture,tech-stack,technical-log}.md`.
- **Description:** CI and releases share one Android workflow with cached downloads and retries for
  rate limits. CI uploads an installable debug APK.

## 6a461dc1e886cd65136e262a679107b5042de0f9 — docs: refresh generated docs after the Android CI merge

- **Date:** 2026-12-15. PR #10.
- **Changed paths:** `M` `doc/{technical-log,architecture}.md`.
- **Description:** Adds commit IDs and CI results. No code changes.

## f23f933908867974243c4dc42f54f24481b2fd7b — chore(release): prepare v1.0.0 and make changelog tests release-safe

- **Date:** 2026-12-15. PR #10; tagged `v1.0.0`.
- **Changed paths:** `M` `CHANGELOG.md`, `src/__tests__/phase5.test.ts`, `doc/technical-log.md`.
- **Description:** Moves the changelog notes under 1.0.0. Tests that relied on unreleased notes now
  use a fixture.

## ae109b1dd623fc49f00e422624cc8c817e6dbfb5 — feat(release): tag releases with their PR and pick the bump from commit types

- **Date:** 2026-12-15. 17 files: 1 `A`, 16 `M`.
- **Changed paths:** `A` `.github/workflows/release-tag.yml`; `M` `.github/workflows/{release,ci}.yml`,
  `.github/PULL_REQUEST_TEMPLATE.md`, `scripts/{version,release-check}.ts`,
  `scripts/lib/{versioning,version-sources}.ts`, `package.json`, `src/__tests__/phase5.test.ts`,
  `AGENTS.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `doc/*`.
- **Description:** `version:auto` picks the bump from Conventional Commits, `release:check` refuses
  one that is too small, and merging a release PR tags it and starts the release.

## c498792579e01c4d8777c9942fa481c19dd7ebd2 — docs(releases): record the v1.0.0 release

- **Date:** 2026-12-15.
- **Changed paths:** `M` `doc/{releases,technical-log}.md`.
- **Description:** Records v1.0.0 and its missing Apple Silicon build.

## 9d0f442e42d3958668a428fc52de73db4391dbab — fix(release): require a signed Android APK for a release

- **Date:** 2026-12-15. PR #12.
- **Changed paths:** `M` `.github/workflows/{android-build,release}.yml`,
  `src/__tests__/phase5.test.ts`, `doc/{development,architecture,technical-log}.md`.
- **Description:** Android can't install the unsigned v1.0.0 APK. Releases now fail without the
  signing secrets and check the signature.

## e28edc1c9070532c3c2f0df6ce2c37775b7f0d20 — docs(changelog): note the signed Android release fix

- **Date:** 2026-12-15.
- **Changed paths:** `M` `CHANGELOG.md`, `doc/technical-log.md`.
- **Description:** Adds the fix above to the changelog.

## a6ea202bf840035423b21c90cec637ee1a59004c — feat(release): build short release notes with downloads and a diff link

- **Date:** 2026-12-15. PR #13. 11 files: 2 `A`, 9 `M`.
- **Changed paths:** `A` `scripts/release-notes.ts`, `scripts/lib/release-notes.ts`; `M`
  `.github/workflows/release.yml`, `package.json`, `src/__tests__/phase5.test.ts`, `CHANGELOG.md`,
  `CONTRIBUTING.md`, `AGENTS.md`, `doc/{development,architecture,technical-log}.md`.
- **Description:** Release notes now hold the version's changes, a download table with signing
  status and a link to the diff.

## 01c556dde656e6de5bfedbe784613b68c8719571 — chore(release): v1.1.0

- **Date:** 2026-12-15. PR #14; tagged `v1.1.0`.
- **Changed paths:** `M` `VERSION`, `package.json`, `src-tauri/{tauri.conf.json,Cargo.toml,Cargo.lock}`,
  `CHANGELOG.md`, `doc/{technical-log,releases}.md`.
- **Description:** Minor bump from 1.0.0.

## 3fed3e770fa01a6feab46fde0a7d2c5766cea282 — ci: pause macOS builds until GitHub runners are available

- **Date:** 2026-12-15. PR #15.
- **Changed paths:** `M` `.github/workflows/{ci,release}.yml`, `src/__tests__/phase5.test.ts`,
  `CHANGELOG.md`, `README.md`, `doc/{development,architecture,releases,technical-log}.md`.
- **Description:** Comments out the macOS jobs, which often never got a runner.

## b218d11122d8af431cbe2cbd2f9042aa4c0e7e76 — feat: slim the template down to a starter with tablet and Android layouts

- **Date:** 2026-12-23. PR #16. 81 files, 22 of them `D`.
- **Changed paths:** `D` `src/pages/{calendar,kanban,chat,files,media,editors,maps}/**` with their
  data, components and screenshots; `A` `src/components/forms/OptionSelect.vue`,
  `src/__tests__/controls.test.ts`, `docs/screenshots/{tables,dashboard-tablet,android-picker}.png`;
  `M` layouts, navigation, remaining pages, `package.json`, `bun.lock`, `src-tauri/tauri.conf.json`,
  `.github/workflows/{ci,release}.yml`, tests and documentation.
- **Description:** Reduces 15 sections to 8 and 19 charts to 6. Adds two-column tablet layouts and
  the system pickers on Android, and fixes scrolling in lists and section links. macOS returns to CI.

## d919565fa626cd37977d8040a6fdd40222624008 — chore(release): v1.2.0

- **Date:** 2026-12-23. PR #16.
- **Changed paths:** `M` `VERSION`, `package.json`, `src-tauri/{tauri.conf.json,Cargo.toml,Cargo.lock}`,
  `CHANGELOG.md`, `doc/{technical-log,development}.md`.
- **Description:** Minor bump from 1.1.0.

## 7ec5fdb984db8af5828b2b74233a8623c21b2d12 — ci(release): pause macOS release builds

- **Date:** 2026-12-24. PR #16; tagged `v1.2.0`.
- **Changed paths:** `M` `.github/workflows/release.yml`, `src/__tests__/phase5.test.ts`,
  `CHANGELOG.md`, `README.md`, `doc/{architecture,development,technical-log}.md`.
- **Description:** Removes macOS from releases only; CI still checks it.

## 8491fb712d953ff2c1cd29539e49b7fb277a8a32 — docs: add documentation site and merge docs into doc

- **Date:** 2026-12-24. PR #17. 80 files: 52 `A`, 20 `M`, 8 `D`.
- **Changed paths:**
  - `A` `website/**`, `.github/workflows/pages.yml`, `src/__tests__/docs.test.ts`,
    `scripts/screenshots.ts`, `doc/troubleshooting.md`, `doc/screenshots/**/*.webp`
  - `D` `docs/screenshots/*.png`, replaced by the WebP files
  - `M` `.github/workflows/ci.yml`, `compose.yaml`, `docker/toolchain.Dockerfile`, `.gitignore`, `eslint.config.js`, `vite.config.ts`,
    `package.json`, `src/styles/main.css`, `src/__tests__/phase5.test.ts`, `scripts/a11y-check.ts`,
    `scripts/lib/tauri-webdriver.ts`
  - `M` `README.md`, `AGENTS.md`, `CONTRIBUTING.md`, `.github/PULL_REQUEST_TEMPLATE.md`,
    `doc/{architecture,development,releases,tech-stack,technical-log}.md`
- **Description:** Adds an Astro Starlight documentation site, published to GitHub Pages with
  optional Umami analytics. Its Reference pages come from `doc/` and the changelog, CI checks its
  links, and a test requires a page for every app section. Merges `docs/` into `doc/`, shortens the
  documents there and adds small screenshots that `bun run screenshots` can retake.

## 3c48be6bfb71a7bfba59233908483487a8137eb7 — fix(native): keep cards within the screen on phones

- **Date:** 2026-12-24. PR #17.
- **Changed paths:** `M` `src/pages/native/NativePage.vue`, `scripts/a11y-check.ts`, `CHANGELOG.md`,
  `CONTRIBUTING.md`, `website/src/content/docs/features/native.md`,
  `doc/{architecture,technical-log}.md`; `A` `doc/screenshots/android/native.webp`.
- **Description:** The log file path on one unbreakable line stretched the card grid to 533 px on
  phones. The grid now has a single column that can shrink. The accessibility scan also fails when a
  page scrolls sideways.

## Snapshot: desktop-only folder picker, local-only dev servers, docs site fixes and no Umami

The commit ID is assigned after this snapshot; add it on the next refresh.

- **Changed paths:**
  - `M` `src/services/native.ts`, `src/components/native/FileDialogsCard.vue`, `compose.yaml`,
    `vite.config.ts`, `src/__tests__/{docs,phase3}.test.ts`
  - `D` `website/{umami,umami.test}.ts`, `website/.env.example`,
    `website/src/content/docs/guides/analytics.md`
  - `M` `.github/workflows/{ci,pages}.yml`, `.github/PULL_REQUEST_TEMPLATE.md`,
    `website/astro.config.ts`, `website/package.json`, `website/scripts/sync-docs.ts`,
    `website/src/content/docs/{index.mdx,features/native.md,start/make-it-your-own.md}`,
    `website/src/content/docs/guides/update-the-docs.md`
  - `M` `AGENTS.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `README.md`,
    `doc/{architecture,development,tech-stack,technical-log}.md`
- **Description:** Hides the folder picker on Android, where the dialog plugin has none. Compose
  publishes the dev server ports on this computer only, and both dev servers limit the folders they
  serve, because the repository can hold git-ignored signing keys. The site sync fails on links to
  missing repository files. A test checks that the pinned Bun versions match. The guides now cover
  removing a section, setting up a fork's site and rolling the site back. Umami analytics is removed
  from the site, with its guide, its settings and the site's only test file, which covered it.
