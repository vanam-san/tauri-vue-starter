import { BarChart, HeatmapChart, LineChart, PieChart, RadarChart } from 'echarts/charts'
import {
  DataZoomComponent,
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  RadarComponent,
  TitleComponent,
  TooltipComponent,
  VisualMapComponent,
} from 'echarts/components'
import { use } from 'echarts/core'
import { CanvasRenderer, SVGRenderer } from 'echarts/renderers'

/** Register only the chart types and components the showcase uses (tree-shaking). */
use([
  BarChart, HeatmapChart, LineChart, PieChart, RadarChart,
  DataZoomComponent, GridComponent, LegendComponent, MarkLineComponent, RadarComponent, TitleComponent,
  TooltipComponent, VisualMapComponent,
  CanvasRenderer, SVGRenderer,
])

export const PALETTES = {
  theme: { label: 'Theme', colors: [] as string[] },
  vivid: { label: 'Vivid', colors: ['#6366f1', '#06b6d4', '#22c55e', '#f59e0b', '#ef4444', '#a855f7', '#ec4899'] },
  ocean: { label: 'Ocean', colors: ['#0c4a6e', '#0369a1', '#0ea5e9', '#38bdf8', '#7dd3fc', '#14b8a6', '#5eead4'] },
  sunset: { label: 'Sunset', colors: ['#7c2d12', '#c2410c', '#f97316', '#fb923c', '#facc15', '#e11d48', '#be185d'] },
  pastel: { label: 'Pastel', colors: ['#a5b4fc', '#99f6e4', '#bbf7d0', '#fde68a', '#fecaca', '#ddd6fe', '#fbcfe8'] },
  mono: { label: 'Monochrome', colors: [] as string[] },
} as const
export type PaletteId = keyof typeof PALETTES
