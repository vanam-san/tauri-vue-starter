---
title: Make it your own
description: Rename the app, add or remove sections, and set up your own docs site.
---

## Rename the app

In `src-tauri/tauri.conf.json`, change:

- `productName`
- the window `title`
- `identifier`: `dev.uitemplate.tauri` is a placeholder, so use your own before you distribute the app

If you build for Android, regenerate its project afterwards. Two edits have to be added back by
hand; [Android](../../reference/development/#android) lists them.

## Add a section

1. Create a page in `src/pages/`.
2. Add an entry to `src/config/navigation.ts`.
3. Connect the two in `src/router/pages.ts`.
4. Add `website/src/content/docs/features/<section id>.md` and list it in the sidebar in
   `website/astro.config.ts`. A test fails while the page is missing.

The sidebar, mobile menus, routes, breadcrumbs and command palette are all built from
`navigation.ts`, so they update by themselves.

## Remove a section

1. Delete its entries from `src/config/navigation.ts` and `src/router/pages.ts`, then its page in
   `src/pages/`.
2. Delete its docs page in `website/src/content/docs/features/`, its sidebar entry in
   `website/astro.config.ts` and its card in `website/src/content/docs/index.mdx`.
3. Delete its images in `doc/screenshots/`, and remove them from `scripts/screenshots.ts` and the
   README.
4. Search `src/` and `scripts/` for its path, such as `/tables`, and the file name of its page. Remove
   the links you find and update the tests that expect the section, including the number of sections
   in `src/__tests__/navigation.test.ts`. Update the section list in `PROJECT_SHEET.md` and
   `doc/architecture.md` too.

Then run the app's and the site's [checks](../../guides/update-the-docs/#check). They catch failing tests,
unused images and broken links on the site, but not a button in the app that still opens the removed
section.

## Add a Rust command

1. Write the command in `src-tauri/src/commands/` and register it in `src-tauri/src/lib.rs`.
2. List it in the app manifest in `src-tauri/build.rs`.
3. Grant its `allow-*` permission in `src-tauri/capabilities/`. Without this step the call is
   refused.
4. Add a typed wrapper in `src/services/`.

## Change the database

Add a numbered `.sql` file to `src-tauri/migrations/` and register it in
`src-tauri/src/database/migrations.rs`. Don't edit a migration that has shipped: it has already run
on your users' devices.

## Set up your own docs site

This site lives in `website/`. After you fork or copy the template:

1. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**. Do this first, or the
   first deployment fails.
2. In a fork, open the **Actions** tab and enable workflows.
3. Change the names and addresses in `website/site.config.ts` and the title in
   `website/src/content/docs/index.mdx`. Then search the repository for `tauri-vue-starter` and change
   the addresses that remain, such as those in the README, the quick start and `doc/`. The
   site also publishes `doc/releases.md` and `CHANGELOG.md`, which still describe this project's releases.
4. Merge that to `master`, which publishes the site. If nothing was published, run the **Docs site**
   workflow from the Actions tab.

The workflows expect the default branch to be `master`. If yours has another name, change it in
`.github/workflows/` and in `site.config.ts`.

## Where things are

| Folder | What's in it |
|---|---|
| `src/pages/` | The screens |
| `src/components/` | Reusable parts; `ui/` holds the shadcn-vue components |
| `src/config/` | Navigation, theme and settings options |
| `src-tauri/` | The Rust side: commands, database and permissions |
| `scripts/` | Version, release and test scripts |
| `website/` | This documentation site |
| `doc/` | Technical documents, shown here under Reference |
