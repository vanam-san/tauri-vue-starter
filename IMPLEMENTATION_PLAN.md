# Implementation plan

Work sequentially; maintain a buildable workspace. Record evidence and blockers after each phase.

| Phase | Work | Exit gate |
|---|---|---|
| 0 | Inspect workspace, toolchains, platform prerequisites; pin Bun; identify existing files | Baseline recorded; no destructive changes |
| 1 | Vue/Tauri scaffold, Tailwind, shadcn-vue, router, Pinia, themes, adaptive layouts | Frontend build and available native dev launch |
| 2 | All 15 showcase sections in PROJECT_SHEET.md, deterministic data and reusable components | Interactive routes, mobile layout checks, tests |
| 3 | SQLite migrations, CRUD, native commands, permissions, platform adapters | Persistence and native smoke tests |
| 4 | Windows/macOS/Linux packaging and Android initialization, navigation and touch UX | Available builds verified; missing runners documented |
| 5 | VERSION scripts, release validation, CI matrix, signing and artifact collection | Version sync and manifest tests; workflows configured |
| 6 | Accessibility, error handling, regression tests, documentation | Acceptance checklist reviewed with evidence |

## Working procedure

For each phase inspect existing code, implement a coherent slice, run relevant checks, fix failures and update PROJECT_STATUS.md. Do not erase user changes. Keep secrets outside source control. Use Bun exclusively for JavaScript commands. Escalate unresolved compatibility or signing issues rather than bypassing them.

## Suggested repository layout

```text
src/{assets,components,layouts,pages,composables,stores,services,types,utils,router,styles}/
src-tauri/{src,capabilities,icons,migrations}/
scripts/{version.ts,release-check.ts}
.github/workflows/{ci.yml,release.yml}
VERSION
.bun-version
bun.lock
package.json
README.md
CONTRIBUTING.md
CHANGELOG.md
PROJECT_STATUS.md
```
