---
title: UI Components
description: Buttons, form controls, display components and overlays with live examples.
---

A gallery of the components you can use in your own screens. They are shadcn-vue components, so the
source is in your project and you can change it.

## Buttons

Variants, sizes, icon buttons, loading and disabled states, and button groups. A playground lets you
change the properties and see the result.

![Button playground with a properties panel, and the button variants](../../../../../doc/screenshots/desktop/buttons.webp)

## Form Controls

- **Text:** text, password with a strength meter, number, search and textarea.
- **Choice:** select, multi-select, combobox, checkbox, radio group, switch and slider.
- **Dates and files:** date picker, date range picker and file upload.
- **Complete forms:** a validated form and a multi-step form.

![Text and password inputs in the form controls gallery](../../../../../doc/screenshots/desktop/form-controls.webp)

## Display

Cards, badges, avatars, progress bars, skeleton loaders, separators, alerts, empty states, tooltips,
popovers, accordions, collapsible panels, tabs and static tables.

## Overlays

Dialogs, alert dialogs, drawers, dropdown menus, context menus, a command menu, toasts and
confirmation dialogs.

![Edit profile dialog over the overlays page](../../../../../doc/screenshots/desktop/overlays.webp)

## Add a component

```bash
bunx --bun shadcn-vue@latest add <component>
```

This writes to `src/components/ui/`. Keep changes in a wrapper component where you can, so the
originals are easy to update. `slider/Slider.vue` and `table/Table.vue` have small, commented
accessibility changes to keep if you add them again.

## Ask for confirmation

`useConfirm()` opens the app's confirmation dialog and waits for the answer:

```ts
import { useConfirm } from '@/composables/useConfirm'

const confirm = useConfirm()

if (await confirm({ title: 'Delete note?', description: 'This cannot be undone.', confirmLabel: 'Delete' })) {
  // delete it
}
```
