---
title: Layouts and themes
description: How the app adapts to phones, tablets and desktops, and how its themes work.
---

One Vue frontend serves every platform.

## Layouts

| Width | Layout |
|---|---|
| Below 768 px, and always on Android | Top bar, bottom navigation and a drawer |
| 768 to 1023 px | Sidebar collapsed to icons |
| 1024 px and up | Full sidebar |

Page grids change to two columns based on the space the page really has, not the window width, so
they stay readable with the sidebar open or closed.

![Dashboard in two columns on a tablet, with the sidebar collapsed to icons](../../../../../doc/screenshots/tablet/dashboard.webp)

## On Android

- Dropdowns and single dates open the system pickers.
- The back button closes an open drawer, dialog or menu first, then goes back through the app's
  history.

<div class="phones">

![Dashboard in the Android app with bottom navigation](../../../../../doc/screenshots/android/dashboard.webp)

![Navigation drawer in the Android app, listing every section](../../../../../doc/screenshots/android/drawer.webp)

![Android's system picker, opened from a dropdown in the app](../../../../../doc/screenshots/android/picker.webp)

</div>

## Themes

![Appearance settings with theme, accent colour and corner radius](../../../../../doc/screenshots/desktop/appearance.webp)

Change these under **Settings → Appearance**:

- **Mode:** light, dark or system.
- **Accent:** indigo, blue, violet, rose, orange, green, teal or zinc.
- **Corner radius:** from square to 1 rem.

The theme is applied before the first paint, so the app doesn't flash the wrong colours on launch.

To add an accent, add it to `src/config/appearance.ts` and give it colours in
`src/styles/accents.css`. The other design tokens are in `src/styles/main.css`.

## Keyboard

| Keys | Action |
|---|---|
| <kbd>Ctrl</kbd> + <kbd>K</kbd> | Open the command palette to jump to any page |
| <kbd>Ctrl</kbd> + <kbd>B</kbd> | Show or hide the sidebar on desktop |

![Command palette listing the pages of the app](../../../../../doc/screenshots/desktop/command-palette.webp)

On macOS, use <kbd>Cmd</kbd> instead of <kbd>Ctrl</kbd>.

## Files

| File | What it does |
|---|---|
| `src/layouts/` | `DesktopLayout.vue` and `MobileLayout.vue` |
| `src/composables/usePlatform.ts` | Decides which layout and which controls to use |
| `src/components/forms/OptionSelect.vue` | A dropdown that becomes a system picker on touch devices |
