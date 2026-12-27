---
title: Native Playground
description: Working examples of files, clipboard, notifications, SQLite, logs, window and tray.
---

Each card calls a real Tauri API and says where it runs. Desktop-only features are turned off on
Android instead of failing, and in a browser the page explains what needs the app.

![Native Playground with app details, clipboard, notifications and SQLite notes](../../../../../doc/screenshots/desktop/native.webp)

| Card | What it does | Where |
|---|---|---|
| App & platform | Version, operating system, architecture and network state | Desktop and Android |
| Files & dialogs | Open and save dialogs, a folder picker (desktop only), and files in the app's own folder | Desktop and Android |
| Clipboard & notifications | Copy, paste and system notifications, including the permission request | Desktop and Android |
| SQLite CRUD | Create, edit, pin, search and delete notes | Desktop and Android |
| Logging | Write to the log file and read its newest lines | Desktop and Android |
| Window controls | Minimise, maximise, close, resize and move the window | Desktop |
| Tray & global shortcut | A tray menu and a shortcut that works system-wide | Desktop |

On Android, the same page shows what works there:

<div class="phones">

![Native Playground in the Android app](../../../../../doc/screenshots/android/native.webp)

</div>

## Database

SQLite runs in Rust. The frontend never sends SQL; it calls typed commands, and every value is bound
as a parameter. The database file is `uitemplate.db` in the app's data folder, and data stays on the
device.

## Permissions

The app gets only the permissions it uses:

- `src-tauri/capabilities/default.json` applies to every platform.
- `desktop.json` adds window, tray and shortcut access.
- `mobile.json` lets the back button leave the app.

Without a dialog, the app can reach only its own `sandbox` folder. Files and folders you pick in a
dialog are added, and stay available after a restart.

## Call a native feature

Wrap the call in `useNativeAction`. It shows a message when something fails and keeps the error so
you can show it on the page. The cards in `src/components/native/` are examples to copy, and
`src/services/native.ts` holds the wrappers.
