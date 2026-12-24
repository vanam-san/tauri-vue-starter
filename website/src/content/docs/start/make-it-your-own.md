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

Delete its entries from `navigation.ts` and `pages.ts`, then its page and its docs page.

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

1. Change the names and addresses in `website/site.config.ts`.
2. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Optional: add your own [Umami analytics](../../guides/analytics/).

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
