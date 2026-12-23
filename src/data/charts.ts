import type { EChartsOption } from 'echarts'
import type { ChartTheme } from '@/composables/useChartTheme'
import { createRng, hashString } from '@/lib/random'

/** A user-adjustable control rendered by the chart page. */
export type ChartControl =
  | { id: string; label: string; type: 'switch'; default: boolean }
  | { id: string; label: string; type: 'select'; options: { value: string; label: string }[]; default: string }
  | { id: string; label: string; type: 'slider'; min: number; max: number; step: number; default: number; unit?: string }
  | { id: string; label: string; type: 'series'; default?: string[] }

export type ControlValues = Record<string, boolean | string | number | string[]>

export interface ChartContext {
  dataset: string
  values: ControlValues
  theme: ChartTheme
}

export interface ChartDemo {
  slug: string
  title: string
  description: string
  datasets: { id: string; label: string }[]
  controls: ChartControl[]
  /** Series names for the `series` filter control, per dataset. */
  seriesFor?: (dataset: string) => string[]
  build: (ctx: ChartContext) => EChartsOption
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const REGIONS = ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East', 'Africa']
const PRODUCTS = ['Starter', 'Pro', 'Team', 'Enterprise']
const CHANNELS = ['Organic', 'Paid search', 'Social', 'Referral', 'Email', 'Direct']

/** Seeded random walk with optional trend and seasonality. */
export function walk(seed: string, length: number, start: number, volatility: number, trend = 0): number[] {
  const rng = createRng(hashString(seed))
  const out: number[] = []
  let v = start
  for (let i = 0; i < length; i++) {
    v = Math.max(0, v + trend + (rng.next() - 0.5) * volatility + Math.sin(i / 2) * volatility * 0.15)
    out.push(Math.round(v))
  }
  return out
}

type V = ChartContext['values'][string] | undefined
const bool = (v: V) => v === true
const num = (v: V, fallback: number) => (typeof v === 'number' ? v : fallback)
const str = (v: V, fallback: string) => (typeof v === 'string' ? v : fallback)
const list = (v: V) => (Array.isArray(v) ? v : undefined)

const legend = (ctx: ChartContext, extra: Record<string, unknown> = {}) =>
  bool(ctx.values.legend) ? { top: 0, type: 'scroll' as const, ...extra } : undefined
const tooltipAxis = { trigger: 'axis' as const }
const grid = (ctx: ChartContext) => ({ left: 8, right: 16, bottom: 8, top: bool(ctx.values.legend) ? 40 : 16, containLabel: true })

const legendControl: ChartControl = { id: 'legend', label: 'Legend', type: 'switch', default: true }
const labelsControl: ChartControl = { id: 'labels', label: 'Data labels', type: 'switch', default: false }
const seriesControl: ChartControl = { id: 'series', label: 'Series', type: 'series' }
const rangeControl: ChartControl = { id: 'range', label: 'Months shown', type: 'slider', min: 3, max: 12, step: 1, default: 12 }

/** Monthly multi-series data used by the line, area and bar charts. */
function monthlySeries(dataset: string): Record<string, number[]> {
  switch (dataset) {
    case 'traffic':
      return Object.fromEntries(CHANNELS.slice(0, 4).map((c, i) => [c, walk(`traffic-${c}`, 12, 4000 + i * 1500, 1600, 120)]))
    case 'regions':
      return Object.fromEntries(REGIONS.slice(0, 4).map((r, i) => [r, walk(`region-${r}`, 12, 30 + i * 12, 14, 2)]))
    default:
      return Object.fromEntries(PRODUCTS.map((p, i) => [p, walk(`revenue-${p}`, 12, 18 + i * 14, 10, 1.6)]))
  }
}
const monthlyDatasets = [
  { id: 'revenue', label: 'Revenue by plan ($k)' },
  { id: 'traffic', label: 'Visits by channel' },
  { id: 'regions', label: 'Orders by region' },
]

function filteredMonthly(ctx: ChartContext) {
  const data = monthlySeries(ctx.dataset)
  const selected = list(ctx.values.series) ?? Object.keys(data)
  const months = num(ctx.values.range, 12)
  return {
    categories: MONTHS.slice(12 - months),
    series: Object.entries(data)
      .filter(([name]) => selected.includes(name))
      .map(([name, values]) => ({ name, values: values.slice(12 - months) })),
  }
}

function lineFamily(kind: 'line' | 'area'): ChartDemo['build'] {
  return (ctx) => {
    const { categories, series } = filteredMonthly(ctx)
    return {
      tooltip: tooltipAxis,
      legend: legend(ctx),
      grid: grid(ctx),
      xAxis: { type: 'category', boundaryGap: false, data: categories },
      yAxis: { type: 'value' },
      dataZoom: bool(ctx.values.zoom) ? [{ type: 'inside' }, { type: 'slider', height: 18, bottom: 0 }] : undefined,
      series: series.map((s) => ({
        name: s.name,
        type: 'line',
        data: s.values,
        smooth: bool(ctx.values.smooth),
        showSymbol: bool(ctx.values.markers),
        areaStyle: kind === 'area' ? { opacity: 0.18 } : undefined,
        emphasis: { focus: 'series' },
        label: { show: bool(ctx.values.labels), position: 'top' },
        markLine: kind === 'line' && bool(ctx.values.average) ? { data: [{ type: 'average', name: 'Avg' }], symbol: 'none' } : undefined,
      })),
    }
  }
}

const barChart: ChartDemo['build'] = (ctx) => {
  const { categories, series } = filteredMonthly(ctx)
  return {
    tooltip: { ...tooltipAxis, axisPointer: { type: 'shadow' } },
    grid: grid(ctx),
    xAxis: { type: 'category', data: categories },
    yAxis: { type: 'value' },
    series: series.slice(0, 1).map((s) => ({
      name: s.name,
      type: 'bar',
      data: s.values,
      barMaxWidth: 36,
      itemStyle: { borderRadius: [4, 4, 0, 0] },
      emphasis: { focus: 'series' },
      label: { show: bool(ctx.values.labels), position: 'top' },
    })),
  }
}

function shares(dataset: string): { name: string; value: number }[] {
  const rng = createRng(hashString(`share-${dataset}`))
  const names = dataset === 'devices' ? ['Desktop', 'Mobile', 'Tablet', 'TV', 'Other'] : dataset === 'regions' ? REGIONS : CHANNELS
  return names.map((name) => ({ name, value: rng.int(80, 900) }))
}
const shareDatasets = [
  { id: 'channels', label: 'Traffic sources' },
  { id: 'devices', label: 'Devices' },
  { id: 'regions', label: 'Revenue by region' },
]

const donutChart: ChartDemo['build'] = (ctx) => {
  const selected = list(ctx.values.series)
  const data = shares(ctx.dataset).filter((d) => !selected || selected.includes(d.name))
  const total = data.reduce((s, d) => s + d.value, 0)
  return {
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    legend: legend(ctx, { orient: 'horizontal', bottom: 0, top: undefined }),
    title: { text: total.toLocaleString(), subtext: 'Total', left: 'center', top: '40%', textStyle: { color: ctx.theme.text, fontSize: 22 }, subtextStyle: { color: ctx.theme.muted } },
    series: [
      {
        type: 'pie',
        radius: ['48%', '72%'],
        center: ['50%', '46%'],
        padAngle: 2,
        itemStyle: { borderRadius: 6, borderColor: ctx.theme.background, borderWidth: 2 },
        label: { show: bool(ctx.values.labels), color: ctx.theme.text, formatter: '{b}\n{d}%' },
        data,
      },
    ],
  }
}

const RADAR_AXES = ['Performance', 'Accessibility', 'Security', 'Usability', 'Reliability', 'Cost']

export const CHART_DEMOS: ChartDemo[] = [
  {
    slug: 'line',
    title: 'Line',
    description: 'Trends over time with smoothing, markers, average reference lines and zoom.',
    datasets: monthlyDatasets,
    seriesFor: (d) => Object.keys(monthlySeries(d)),
    controls: [legendControl, seriesControl, rangeControl, { id: 'smooth', label: 'Smooth', type: 'switch', default: true }, { id: 'markers', label: 'Markers', type: 'switch', default: false }, { id: 'average', label: 'Average line', type: 'switch', default: false }, { id: 'zoom', label: 'Zoom slider', type: 'switch', default: false }, labelsControl],
    build: lineFamily('line'),
  },
  {
    slug: 'area',
    title: 'Area',
    description: 'Filled trend lines that emphasise volume.',
    datasets: monthlyDatasets,
    seriesFor: (d) => Object.keys(monthlySeries(d)),
    controls: [legendControl, seriesControl, rangeControl, { id: 'smooth', label: 'Smooth', type: 'switch', default: true }, { id: 'markers', label: 'Markers', type: 'switch', default: false }],
    build: lineFamily('area'),
  },
  {
    slug: 'bar',
    title: 'Bar',
    description: 'Single-series comparison across categories.',
    datasets: monthlyDatasets,
    controls: [rangeControl, labelsControl],
    build: barChart,
  },
  {
    slug: 'donut',
    title: 'Donut',
    description: 'Proportions with a central total.',
    datasets: shareDatasets,
    seriesFor: (d) => shares(d).map((s) => s.name),
    controls: [legendControl, seriesControl, labelsControl],
    build: donutChart,
  },
  {
    slug: 'radar',
    title: 'Radar',
    description: 'Multi-dimensional comparison of products.',
    datasets: [
      { id: 'frameworks', label: 'Framework scores' },
      { id: 'teams', label: 'Team health' },
    ],
    seriesFor: (d) => (d === 'teams' ? ['Platform', 'Mobile', 'Growth'] : ['Tauri', 'Electron', 'Native']),
    controls: [legendControl, seriesControl, { id: 'shape', label: 'Shape', type: 'select', default: 'polygon', options: [{ value: 'polygon', label: 'Polygon' }, { value: 'circle', label: 'Circle' }] }, { id: 'fill', label: 'Fill areas', type: 'switch', default: true }],
    build: (ctx) => {
      const names = ctx.dataset === 'teams' ? ['Platform', 'Mobile', 'Growth'] : ['Tauri', 'Electron', 'Native']
      const selected = list(ctx.values.series) ?? names
      return {
        tooltip: { trigger: 'item' },
        legend: legend(ctx),
        radar: {
          indicator: RADAR_AXES.map((name) => ({ name, max: 100 })),
          shape: str(ctx.values.shape, 'polygon') as 'polygon' | 'circle',
          center: ['50%', '55%'],
          radius: '65%',
          axisName: { color: ctx.theme.muted },
          splitLine: { lineStyle: { color: ctx.theme.border } },
          splitArea: { show: false },
          axisLine: { lineStyle: { color: ctx.theme.border } },
        },
        series: [
          {
            type: 'radar',
            data: names
              .filter((n) => selected.includes(n))
              .map((name) => {
                const rng = createRng(hashString(`${ctx.dataset}-${name}`))
                return { name, value: RADAR_AXES.map(() => rng.int(45, 98)), areaStyle: bool(ctx.values.fill) ? { opacity: 0.18 } : undefined }
              }),
          },
        ],
      }
    },
  },
  {
    slug: 'heatmap',
    title: 'Heatmap',
    description: 'Intensity across two categorical dimensions.',
    datasets: [
      { id: 'activity', label: 'Activity by weekday and hour' },
      { id: 'errors', label: 'Errors by service and hour' },
    ],
    controls: [{ id: 'labels', label: 'Cell values', type: 'switch', default: false }, { id: 'hours', label: 'Hours shown', type: 'slider', min: 6, max: 24, step: 1, default: 24 }],
    build: (ctx) => {
      const rows = ctx.dataset === 'errors' ? ['API', 'Auth', 'Billing', 'Search', 'Storage', 'Web'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      const hours = Array.from({ length: num(ctx.values.hours, 24) }, (_, h) => `${String(h).padStart(2, '0')}:00`)
      const rng = createRng(hashString(`heat-${ctx.dataset}`))
      const data: [number, number, number][] = []
      rows.forEach((_, y) => hours.forEach((__, x) => data.push([x, y, Math.round(Math.max(0, Math.sin((x - 6) / 4) * 40 + rng.int(0, 50)))])))
      const max = Math.max(...data.map((d) => d[2]))
      return {
        tooltip: { position: 'top' },
        grid: { left: 8, right: 16, top: 8, bottom: 56, containLabel: true },
        xAxis: { type: 'category', data: hours, splitArea: { show: true } },
        yAxis: { type: 'category', data: rows, splitArea: { show: true } },
        visualMap: { min: 0, max, calculable: true, orient: 'horizontal', left: 'center', bottom: 0, inRange: { color: [ctx.theme.background, ctx.theme.palette[0] ?? ctx.theme.primary] }, textStyle: { color: ctx.theme.muted } },
        series: [{ type: 'heatmap', data, label: { show: bool(ctx.values.labels), fontSize: 9 }, emphasis: { itemStyle: { shadowBlur: 8 } } }],
      }
    },
  },
]

export function findChartDemo(slug: string): ChartDemo | undefined {
  return CHART_DEMOS.find((d) => d.slug === slug)
}
