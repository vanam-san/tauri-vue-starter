# Project: Tauri Vue UI Lab — Universal Cross-Platform Application Template

## 1. Your Role

Act as a senior software architect, Rust engineer, Vue 3 specialist, UI/UX designer, and cross-platform desktop/mobile application developer.

Your task is to CREATE a complete, production-quality, reusable application template from scratch.

Do not just provide instructions, architecture diagrams, code snippets, or recommendations.

Actually create the project files, implement the application, install and configure dependencies, build functional pages, implement reusable components, and configure release automation.

The result must be a comprehensive demonstration application and reusable starter template inspired by the structure and philosophy of:

[https://github.com/seferino-fernandez/tauriv2-vue-desktop-starter](https://github.com/seferino-fernandez/tauriv2-vue-desktop-starter)

However, build our own project, UI, architecture, components, and implementation.

Do not simply clone or rename that repository.

## 2. Project Goals

Build a universal application template supporting:

- Windows desktop
- macOS desktop
- Linux desktop
- Android mobile

Use a single shared codebase wherever practical.

The application must demonstrate a large collection of UI components, visualizations, layouts, interactions, native functionality, and real working examples.

It should serve two purposes:

1. A comprehensive UI showcase and component playground.
2. A reusable foundation for building future commercial applications.

The application should look like a polished commercial developer tool, not a basic starter project.

## 3. Technology Stack

### Core

- Tauri 2
- Rust
- Vue 3
- TypeScript
- Vite
- Bun (runtime, package manager and script runner)

### UI

- shadcn-vue
- Tailwind CSS 4
- Lucide Vue icons
- Vue Sonner
- Motion for Vue

### State and routing

- Pinia
- Vue Router

### Charts and visualizations

- Apache ECharts
- Unovis where appropriate

### Forms

- VeeValidate
- Zod

### Tables

- TanStack Table

### Editors

- Tiptap
- Markdown editor

### Database

- SQLite
- Tauri SQL plugin or an appropriate Rust SQLite implementation

### Additional libraries

- VueDraggable
- FullCalendar
- Leaflet
- date-fns
- VueUse

Use compatible, maintained versions of dependencies. Avoid unnecessary dependencies.

## Bun Toolchain Requirements (Mandatory)

Bun is the only JavaScript runtime for development tooling, package manager and script runner. Do not install or invoke Node.js, npm, pnpm, yarn, npx or their setup actions. The deployed Tauri frontend executes in the system WebView; native builds still require Rust/Cargo and platform SDKs.

### Package management

```bash
bun install
bun add package-name
bun add -d package-name
bun remove package-name
bun update
```

Commit `bun.lock`. Do not generate `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock` or competing JavaScript lockfiles. Commit Cargo.lock separately for reproducible Rust builds. Pin an exact verified Bun version in `.bun-version`, package.json `packageManager`, and CI; document the minimum supported version. Use `bun install --frozen-lockfile` in CI. Use `bunx --bun` for compatible one-off CLIs and `bun run --bun` when necessary to force Bun for Node-shebang tools. Verify all selected tooling under Bun; replace incompatible tools or report a blocker rather than falling back to Node.

### package.json scripts

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vue-tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "typecheck": "vue-tsc -b",
    "test": "vitest run",
    "tauri": "tauri",
    "version:show": "bun scripts/version.ts show",
    "version:patch": "bun scripts/version.ts patch",
    "version:minor": "bun scripts/version.ts minor",
    "version:major": "bun scripts/version.ts major",
    "release:check": "bun scripts/release-check.ts"
  }
}
```

Ensure these scripts execute using Bun, including subprocesses. Configure Tauri `beforeDevCommand` and `beforeBuildCommand` as `bun run dev` and `bun run build`; align devUrl and frontendDist with Vite. Use a fixed development port and configure Android device access to the dev server.

### Development commands

```bash
bun install
bun run dev
bun run build
bun run preview
bun run lint
bun run typecheck
bun run test
bun run tauri dev
bun run tauri build
```

### Android commands

```bash
bun run tauri android init
bun run tauri android dev
bun run tauri android build --apk
bun run tauri android build --aab
```

### Version commands

```bash
bun run version:show
bun run version:patch
bun run version:minor
bun run version:major
bun run release:check
```

Synchronize the central VERSION with package.json, Tauri, Cargo and Android versionName/versionCode. Preserve monotonic Android versionCode, including across major releases. Update Cargo.lock as needed. Validate generated platform metadata rather than assuming configuration changes propagate.

### GitHub Actions

Use official `oven-sh/setup-bun` with a pinned Bun version. Use Bun for installation, frontend builds, type checks, lint, tests, version management and release validation. Use platform-specific native runners and Rust/Cargo for native compilation. GitHub-hosted action internals are not project JavaScript tooling; do not add Node setup steps or Node-based project commands.

### Strict rules

1. Bun is the only project JavaScript runtime, package manager and script runner.
2. Never invoke alternative JavaScript package managers.
3. Commit only one JavaScript lockfile: bun.lock.
4. Pin Bun in CI and document the minimum version.
5. Ensure all scripts work with bun run and verify runtime compatibility.
6. Do not replace Rust, Cargo, Android SDK/NDK or Gradle with Bun.

## 4. Design Direction

Create a premium, polished, modern desktop application.

Visual references:

- shadcn/ui documentation
- Linear
- Vercel dashboard
- Raycast
- Modern SaaS admin dashboards
- VS Code settings and developer tools

### Main desktop layout

Implement:

- Collapsible left sidebar.
- Top navigation bar.
- Breadcrumb navigation.
- Main content area.
- Searchable command palette.
- Theme switcher.
- User/profile menu.
- Notification center.
- Responsive layouts.

Sidebar should have grouped navigation with expandable categories.

### Mobile layout

For Android:

- Bottom navigation where appropriate.
- Mobile navigation drawer.
- Touch-friendly controls.
- Responsive cards and grids.
- Mobile-friendly forms.
- Native back-button integration.
- No overflowing desktop tables or sidebars.

Do not simply shrink the desktop interface. Design a suitable mobile experience.

### Theme system

Implement:

- Light mode.
- Dark mode.
- System theme.
- Accent color selection.
- CSS design tokens.
- Configurable border radius.
- Consistent spacing and typography.

Persist user preferences.

## 5. Application Navigation and Pages

Build the following complete sections.

### A. Dashboard

Create a visually rich dashboard featuring:

- Revenue statistics.
- User statistics.
- Activity statistics.
- Performance cards.
- Line charts.
- Bar charts.
- Area charts.
- Donut charts.
- Recent transactions.
- Recent activities.
- Progress indicators.
- Date range filters.
- Quick actions.

Use realistic generated demo data.

### B. Charts and Visualizations

Build individual demonstration pages for:

- Line chart.
- Area chart.
- Stacked area chart.
- Bar chart.
- Grouped bar chart.
- Stacked bar chart.
- Horizontal bar chart.
- Pie chart.
- Donut chart.
- Radar chart.
- Scatter chart.
- Bubble chart.
- Heatmap.
- Treemap.
- Funnel chart.
- Gauge chart.
- Candlestick chart.
- Calendar heatmap.
- Geographic visualization where supported.

Each page should demonstrate:

- Different datasets.
- Custom colors.
- Tooltips.
- Legends.
- Responsive resizing.
- Interactive filters.
- Export functionality where appropriate.

### C. UI Components Showcase

Build a comprehensive component library with working examples.

#### Buttons

- Default.
- Primary.
- Secondary.
- Destructive.
- Outline.
- Ghost.
- Link.
- Icon.
- Loading.
- Disabled.
- Different sizes.

#### Forms

- Text input.
- Password input.
- Number input.
- Search input.
- Textarea.
- Select.
- Multi-select.
- Combobox.
- Date picker.
- Date range picker.
- Checkbox.
- Radio group.
- Switch.
- Slider.
- File upload.
- Form validation.
- Multi-step forms.

#### Display components

- Cards.
- Badges.
- Avatars.
- Progress bars.
- Skeleton loaders.
- Separators.
- Alerts.
- Empty states.
- Tooltips.
- Popovers.
- Accordions.
- Collapsible panels.
- Tabs.
- Tables.

#### Overlay components

- Dialogs.
- Alert dialogs.
- Drawers.
- Dropdown menus.
- Context menus.
- Command palette.
- Toast notifications.
- Confirmation dialogs.

Every component should have a dedicated demonstration with multiple variants.

Provide interactive examples and visible controls to change component properties where practical.

### D. Data Tables

Implement:

- Basic table.
- Sortable table.
- Filterable table.
- Searchable table.
- Paginated table.
- Selectable rows.
- Column visibility.
- Column resizing.
- Row actions.
- Bulk actions.
- Editable cells.
- Export to CSV.

Use realistic sample datasets.

### E. Forms Playground

Implement:

- Login form.
- Registration form.
- Profile form.
- Settings form.
- Contact form.
- Multi-step form.
- Complex validation form.
- Dynamic field arrays.

Show validation errors, success states, loading states, and disabled states.

### F. Calendar

Implement:

- Monthly view.
- Weekly view.
- Daily view.
- Event creation.
- Event editing.
- Event deletion.
- Event filtering.

### G. Kanban Board

Implement:

- Multiple columns.
- Drag and drop.
- Task creation.
- Task editing.
- Task deletion.
- Priority labels.
- Due dates.
- Assignees.
- Persistence.

### H. Chat Interface

Create a functional local demonstration featuring:

- Conversation list.
- Chat messages.
- Message composer.
- Search.
- Attachments UI.
- Empty state.
- Responsive layout.

No external messaging service is required.

### I. File Manager

Demonstrate:

- Folder navigation.
- File listing.
- File details.
- File previews where supported.
- Upload and download.
- Search.
- Sorting.
- Context menus.

Include both demo mode and actual native file-system integration.

### J. Media Gallery

Implement:

- Image gallery.
- Grid and list layouts.
- Image preview dialog.
- Image lightbox.
- Video preview.
- Filtering.
- Search.

### K. Editors

Implement:

- Rich text editor.
- Markdown editor.
- Code editor or syntax-highlighted editor.
- Live preview.
- Copy functionality.

### L. Maps

Implement an interactive map demonstration using an appropriate mapping library.

Use sample locations and markers. Do not require a paid API key for the basic demo.

### M. Authentication Showcase

Implement demo-only:

- Login.
- Registration.
- Forgot password.
- Password reset.
- Profile page.
- Session state.

Clearly identify these as demonstration authentication, not production identity management.

### N. Settings

Create complete settings pages:

- General.
- Appearance.
- Notifications.
- Language.
- Database.
- Storage.
- Application information.
- About.
- Developer settings.

### O. Native Tauri Playground

This is a major part of the template.

Demonstrate actual Tauri functionality through working examples:

- Application information.
- Operating system detection.
- File open dialog.
- File save dialog.
- Directory picker.
- File read/write.
- Clipboard.
- System notifications.
- Window minimize.
- Window maximize.
- Window close.
- Window resizing.
- Window positioning.
- System tray on supported desktop platforms.
- Global keyboard shortcuts.
- SQLite database operations.
- Logging.
- Application version.
- Platform detection.
- Network connectivity where supported.

Use Rust commands for native operations where appropriate.

Implement proper permission capabilities and restrict access to only what the application needs.

Clearly distinguish desktop-only and mobile-supported features.

Never make desktop-only controls crash on Android.

## 6. Architecture

Use a maintainable modular architecture.

Suggested structure:

tauri-vue-ui-lab/ src/ assets/ components/ ui/ charts/ tables/ forms/ layout/ shared/ layouts/ DesktopLayout.vue MobileLayout.vue pages/ dashboard/ charts/ components/ forms/ tables/ calendar/ kanban/ chat/ files/ media/ editors/ maps/ authentication/ native/ settings/ composables/ stores/ services/ types/ utils/ router/ styles/

src-tauri/ src/ commands/ database/ services/ models/ lib.rs main.rs capabilities/ icons/ migrations/

scripts/ .github/ workflows/

package.json bun.lock vite.config.ts tsconfig.json README.md CHANGELOG.md LICENSE

Keep components reusable and pages modular.

Avoid putting all application logic inside App.vue.

Use TypeScript strictly.

Use Rust for native functionality and backend operations.

Keep frontend and backend responsibilities clearly separated.

## 7. Database and Persistence

Implement a local SQLite database.

Include:

- Database initialization.
- Schema migrations.
- Example CRUD operations.
- Demo records.
- Settings persistence.
- Task persistence.
- Notes persistence.
- Activity history.

The application must work offline for its core functionality.

Do not require a remote backend.

Use safe database operations and parameterized queries.

## 8. Platform Support

The project must target:

### Windows

Generate:

- MSI installer.
- NSIS EXE installer.

### macOS

Generate:

- DMG.
- APP bundle where appropriate.

Support both Apple Silicon and Intel builds where the CI environment permits.

### Linux

Generate:

- AppImage.
- DEB.
- RPM.

### Android

Generate:

- APK.
- AAB.

Support Android arm64 as a primary target.

Configure Android icons, application identifiers, permissions, and signing.

Provide a debug APK for development and a signed release APK for distribution.

Keep signing secrets outside source control.

## 9. CRITICAL: VERSIONED RELEASE INSTALLERS

This requirement is mandatory.

Every distributed installer and package must include the application version in its filename.

Never publish generic filenames such as:

- setup.exe
- installer.exe
- application.apk
- release.dmg
- app.AppImage

Use a single source of truth for the application version.

Maintain version information in a root VERSION file or an equivalent centralized version configuration.

Synchronize it with:

- package.json
- src-tauri/tauri.conf.json
- Cargo.toml
- Android versionCode and versionName
- macOS bundle version
- Linux package version

Example initial version:

1.0.0

Example versioned release artifacts:

Windows:

- Tauri-Vue-UI-Lab_1.0.0_x64-setup.exe
- Tauri-Vue-UI-Lab_1.0.0_x64.msi

macOS:

- Tauri-Vue-UI-Lab_1.0.0_aarch64.dmg
- Tauri-Vue-UI-Lab_1.0.0_x64.dmg

Linux:

- Tauri-Vue-UI-Lab_1.0.0_amd64.AppImage
- Tauri-Vue-UI-Lab_1.0.0_amd64.deb
- Tauri-Vue-UI-Lab_1.0.0_x86_64.rpm

Android:

- Tauri-Vue-UI-Lab_1.0.0_arm64-v8a.apk
- Tauri-Vue-UI-Lab_1.0.0_universal.apk
- Tauri-Vue-UI-Lab_1.0.0.aab

The filenames are examples. Ensure they accurately reflect the actual architecture and package contents.

### Version management

Implement a version management script.

Commands should include:

- bun run version:show
- bun run version:patch
- bun run version:minor
- bun run version:major

The scripts must:

1. Read the current version.
2. Increment the correct semantic version component.
3. Synchronize all version files.
4. Update Android versionCode appropriately.
5. Update the changelog when practical.
6. Ensure future installers use the updated version.
7. Never silently overwrite an existing release.

Use semantic versioning.

Examples:

1.0.0 -> 1.0.1 (patch) 1.0.0 -> 1.1.0 (minor) 1.0.0 -> 2.0.0 (major)

Android versionCode must always increase with each Android release.

## 10. GitHub Actions Release Automation

Create CI workflows.

### Continuous integration

On pull requests and pushes:

- Install dependencies.
- Run TypeScript checks.
- Run ESLint.
- Run tests.
- Build Vue frontend.
- Check Rust formatting.
- Run Clippy.
- Build Tauri where the runner supports it.

### Release workflow

When a version tag is pushed:

Example:

v1.0.0

Automatically:

1. Validate the tag against the project version.
2. Build Windows installers.
3. Build macOS packages.
4. Build Linux packages.
5. Build Android APK and AAB.
6. Rename outputs using the versioned naming convention.
7. Generate SHA256 checksums.
8. Generate a release manifest.
9. Upload all artifacts.
10. Create a GitHub Release.
11. Attach every generated installer.
12. Include the changelog.

Use a versioned Git tag.

Do not upload an artifact under a misleading platform or architecture name.

If a target fails, report the failure rather than publishing a fake or empty artifact.

Use GitHub Actions secrets for signing credentials.

### Release manifest

Include a JSON manifest similar to:

{ "application": "Tauri Vue UI Lab", "version": "1.0.0", "releaseDate": "ISO-8601", "artifacts": [ { "platform": "windows", "architecture": "x64", "format": "exe", "filename": "Tauri-Vue-UI-Lab_1.0.0_x64-setup.exe", "sha256": "..." } ] }

Populate this manifest from actual generated artifacts.

Do not invent checksums.

## 11. Developer Experience

Implement and document every command in the mandatory Bun toolchain section. Use the same commands in README, CI, Tauri hooks and contributor documentation. Verify clean installation and script execution without alternative JavaScript runtimes.

## 12. Demo Data and Interactivity

The showcase must not be a collection of static screenshots.

Every page should have meaningful interactions.

Examples:

- Chart filters should change chart data.
- Buttons should perform their advertised actions.
- Forms should validate.
- Tables should sort and filter.
- Kanban tasks should move.
- Settings should persist.
- Dialogs should open and close.
- File operations should work.
- SQLite CRUD should work.
- Theme selection should change the UI.

Use deterministic sample data.

Provide a Reset Demo Data function.

Clearly label simulated integrations and demo-only features.

## 13. Quality Requirements

- No broken navigation.
- No placeholder pages.
- No dead buttons.
- No TypeScript errors.
- No Rust compilation errors.
- No unnecessary console errors.
- No horizontal overflow on mobile.
- No missing icons.
- No hardcoded API secrets.
- No platform-specific crashes.
- Proper loading and error states.
- Accessible controls.
- Keyboard navigation.
- Responsive design.
- Consistent design system.

All UI components should be reusable.

## 14. Documentation

Write a comprehensive README.md containing:

- Project overview.
- Screenshots section.
- Technology stack.
- Features.
- Folder structure.
- Installation instructions.
- Development instructions.
- Windows build instructions.
- macOS build instructions.
- Linux build instructions.
- Android setup instructions.
- Android APK generation.
- Version management.
- Release instructions.
- Signing configuration.
- Troubleshooting.

Include a CONTRIBUTING.md and CHANGELOG.md.

## 15. Implementation Workflow

Work in phases.

### Phase 1: Foundation

- Create project.
- Configure Tauri 2.
- Configure Vue 3 and TypeScript.
- Configure Tailwind CSS and shadcn-vue.
- Create navigation and responsive layouts.
- Configure themes.

### Phase 2: Showcase UI

- Dashboard.
- Component gallery.
- Charts.
- Tables.
- Forms.
- Calendar.
- Kanban.
- Editors.
- Media.
- Maps.

### Phase 3: Native Integration

- Rust commands.
- SQLite.
- File system.
- Dialogs.
- Clipboard.
- Notifications.
- Window controls.
- Platform detection.

### Phase 4: Cross-platform Support

- Windows.
- macOS.
- Linux.
- Android.

### Phase 5: Versioning and Release

- Central version management.
- Versioned artifact names.
- GitHub Actions.
- Checksums.
- GitHub Releases.

### Phase 6: Quality Assurance

- Run lint.
- Run typecheck.
- Run tests.
- Build frontend.
- Build Rust backend.
- Verify Android configuration.
- Verify platform build workflows.

Do not stop after Phase 1 or just create a skeleton.

Implement the complete application progressively.

## 16. Important Development Rules

1. Actually create and modify files in the workspace.
2. Do not just print code in chat.
3. Do not replace functionality with TODO comments.
4. Do not claim a platform build succeeded unless it actually succeeded.
5. Do not fabricate installer artifacts.
6. Do not use fake checksums.
7. Do not skip Android compatibility.
8. Do not use separate frontend projects for desktop and Android.
9. Do not sacrifice maintainability for visual effects.
10. Use stable, compatible dependencies.
11. Keep all release filenames versioned.
12. Keep the application buildable throughout development.
13. Fix errors before moving to the next phase.
14. When a platform cannot be built in the current environment, configure its CI workflow and clearly document what remains to be tested.

## 17. Final Deliverables

The completed workspace must contain:

- Fully functional Vue + Tauri application.
- Reusable component library.
- Interactive dashboard.
- Chart showcase.
- Forms and table showcases.
- Native Tauri playground.
- SQLite integration.
- Desktop layouts.
- Android layouts.
- Windows/macOS/Linux/Android build configuration.
- Version management scripts.
- Versioned release artifact naming.
- GitHub Actions CI.
- GitHub Actions release pipeline.
- Documentation.
- Tests.

Begin by inspecting the existing workspace.

If it is empty, initialize the project.

If it contains an existing project, inspect it before changing anything.

Then implement the application in the phases above.

Your priority is a beautiful, comprehensive, functional, reusable template—not merely a proof of concept.

At the end, report:

- Implemented features.
- Project structure.
- Commands to run locally.
- Commands to create versioned releases.
- Builds successfully tested.
- Builds configured but not tested.
- Remaining limitations.


## 18. Version visibility and execution contract

- Show the actual application version in the sidebar footer, About page and Settings → Updates.
- About must display available build metadata, OS and architecture. Do not fabricate unavailable compiler information.
- Release page must show actual downloadable artifacts and platform/version labels; handle offline and unavailable release data.
- Read PROJECT_SHEET.md, IMPLEMENTATION_PLAN.md, ACCEPTANCE_CHECKLIST.md, RELEASE_SPEC.md and AGENTS.md before implementation. Keep progress in PROJECT_STATUS.md.
- Do not publish releases or push tags without explicit authorization. Configure automation and validate locally where possible.
- For unsupported environments, record exact commands, errors and untested targets. Do not mark unexecuted checks as passing.
