---
title: Data Tables
description: Sorting, filtering, paging, editing and CSV export with TanStack Table.
---

A customer list that shows the features most tables need, with demo data.

![Customer table with search, a status filter and paging](../../../../../doc/screenshots/desktop/tables.webp)

## What it does

- **Find rows:** search by name, email, company or ID, filter by status and sort by column.
- **Arrange columns:** show, hide and resize them.
- **Edit in place:** double-click a name or select a seat count. Invalid values are refused with a
  message.
- **Work with one row:** rename, duplicate, export or delete it.
- **Work with many rows:** select them, then change their status, export or delete them.
- **Export to CSV:** all filtered rows or only the selected ones.

On narrow screens the table becomes a list of cards, so nothing scrolls sideways.

<div class="phones">

![Customers shown as cards in the Android app](../../../../../doc/screenshots/android/tables.webp)

</div>

## CSV export

`toCsv()` in `src/lib/export.ts` escapes fields as the CSV standard requires. It also prefixes values
that look like formulas, so a spreadsheet doesn't run them.

## Files

| File | What it does |
|---|---|
| `src/pages/tables/TablesPage.vue` | The table, its columns and actions |
| `src/data/customers.ts` | Demo customers |
| `src/lib/export.ts` | CSV and file export |
