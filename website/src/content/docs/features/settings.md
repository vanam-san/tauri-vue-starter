---
title: Settings
description: Preferences, storage details and app information, saved on the device.
---

![Appearance settings with theme, accent colour and corner radius](../../../../../doc/screenshots/desktop/appearance.webp)

| Page | What's there |
|---|---|
| General | Start page, delete confirmation, reduced motion, and resetting settings or demo data |
| Appearance | [Theme, accent and corner radius](../layouts-and-themes/#themes) |
| Notifications | In-app options, categories and digest frequency |
| Language | Format for dates and numbers, first day of the week and 12 or 24-hour time |
| Database | Database file, size and any storage error |
| Storage | How much space the app's folders use |
| Updates | The installed version; the app doesn't check for updates |
| About | Version, system and build details, ready to copy into a bug report |
| Developer | Runtime details and the log viewer |

The language setting changes formats only. The interface text is English.

## Where settings are saved

- **In the app:** in SQLite. If the database can't be opened, the app uses the web view's local storage
  and shows the error on the Database page.
- **In a browser:** in local storage.
- **Appearance** is always in local storage, because it is read before the first paint.

**Reset demo data** clears the demo content but keeps your settings.

## Add a setting

1. Add the field to `AppSettings`, its default and its check in `src/config/settings.ts`.
2. Add a control to the matching page in `src/pages/settings/`.

Stored values are checked one by one when the app starts. A missing or invalid value falls back to its
default, so older installs keep working.
