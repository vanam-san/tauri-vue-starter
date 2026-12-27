---
title: Update the docs
description: What to change when a feature changes, and how to preview and publish this site.
---

A pull request that adds or changes a feature updates these docs too.

## What to edit

| You changed | Edit |
|---|---|
| A section of the app | Its page in `website/src/content/docs/features/` |
| A new section or subpage | Add or extend its page, and list new pages in the sidebar in `website/astro.config.ts` |
| Setup or first steps | `website/src/content/docs/start/`, and the README |
| Commands, releases, architecture or dependencies | The matching file in `doc/` |
| Anything users notice | `[Unreleased]` in `CHANGELOG.md` |
| How a screen looks | Retake its [screenshot](#screenshots) |

**Reference** pages are generated from `doc/` and `CHANGELOG.md` on every build. Edit those files,
not the generated copies.

`src/__tests__/docs.test.ts` fails when a section or subpage in `src/config/navigation.ts` isn't
documented. It can't tell whether the text is still right, so read the page you changed.

## Preview

With Docker:

```bash
docker compose run --rm website bun install
docker compose run --rm --service-ports website bun run dev
```

Then open <http://localhost:4322/tauri-vue-starter/>.

With Bun on your computer, run `bun install` and `bun run dev` in `website/`, and open
<http://localhost:4321/tauri-vue-starter/>. Restart after editing `doc/` or `CHANGELOG.md`, because
they are copied at start.

## Check

Run these in `website/`:

```bash
bun run typecheck
bun run build
```

The build fails when a page links to a page, image or heading that doesn't exist, or when a file in
`doc/` or the changelog links to a missing repository file. CI runs both on every pull request.

Link to other pages with relative addresses that end in a slash, such as `../charts/`, so they keep
working when the site moves to another address.

## Screenshots

The images in `doc/screenshots/` are shared by this site and the README. Desktop and tablet ones come
from the real Linux app:

```bash
docker compose run --rm dev bun run screenshots
docker compose run --rm website bun run screenshots:optimize
```

The second command turns them into small WebP files. A test fails if a file isn't WebP, is over 100 KB
or isn't used anywhere. To add a screen, add it to the list in `scripts/screenshots.ts`.

Android screenshots are taken by hand on an emulator or phone. Save them as PNG in
`test-results/screenshots/android/` before you run the second command.

## Publish

Merging to `master` publishes the site when `website/`, `doc/` or the changelog changed
(`.github/workflows/pages.yml`). To publish by hand, run the **Docs site** workflow from the Actions
tab.

To undo a bad change, revert its commit on `master`. That publishes the site again.
