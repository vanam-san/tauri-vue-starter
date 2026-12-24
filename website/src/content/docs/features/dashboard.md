---
title: Dashboard
description: Metric cards, charts, recent activity and a date filter, all driven by one range.
---

The start page shows how to build a screen where one date filter drives everything on it. The data
is generated demo data.

![Dashboard in light mode with metric cards, a revenue chart and traffic sources](../../../../../doc/screenshots/desktop/dashboard-light.webp)

## What it shows

- **Metric cards:** revenue, orders, active users and conversion, each compared with the previous
  period of the same length.
- **Charts:** revenue, users and orders over time, and traffic sources as a donut.
- **Date filter:** 7 days, 30 days, 90 days, 12 months or your own range.
- **Recent transactions and activity.**
- **Quick actions:** create an invoice, invite a member, export the data as CSV and refresh.

![The same dashboard in dark mode](../../../../../doc/screenshots/desktop/dashboard-dark.webp)

## Use your own data

`src/data/dashboard.ts` holds the generators and the date range helpers. Replace the generators with
calls to your own source and keep the types they return; the page itself can stay as it is.

## Files

| File | What it does |
|---|---|
| `src/pages/dashboard/DashboardPage.vue` | The page |
| `src/components/dashboard/` | The date filter, trend chart and donut |
| `src/components/shared/StatCard.vue` | A metric card you can reuse anywhere |
| `src/data/dashboard.ts` | Demo data and range helpers |
