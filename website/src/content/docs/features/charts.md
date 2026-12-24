---
title: Charts
description: Six chart types with live controls and image export.
---

Six interactive examples built with Apache ECharts, using generated data.

![Line chart page with a controls panel](../../../../../doc/screenshots/desktop/charts.webp)

| Chart | Route |
|---|---|
| Line | `/charts/line` |
| Area | `/charts/area` |
| Bar | `/charts/bar` |
| Donut | `/charts/donut` |
| Radar | `/charts/radar` |
| Heatmap | `/charts/heatmap` |

![Heatmap of activity by weekday and hour](../../../../../doc/screenshots/desktop/heatmap.webp)

## What you can do

- Switch between datasets and colour palettes.
- Change the chart's own options in the controls panel, and hide or show series.
- Export the chart as a PNG at double resolution or as an SVG. The app opens the system's save
  dialog; a browser downloads the file.

Colours follow the app's theme, including dark mode.

## Add a chart

1. Add its definition to `src/data/charts.ts`: datasets, controls and a function that returns the
   ECharts options.
2. Add its name to the `charts` section in `src/config/navigation.ts`, and to the table above.
3. If it uses a new ECharts chart type or component, register that in `src/lib/echarts.ts`. Only
   registered parts are bundled.

The small charts on the dashboard use Unovis through the shadcn-vue chart component instead.
