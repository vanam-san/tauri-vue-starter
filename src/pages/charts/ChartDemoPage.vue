<script setup lang="ts">
import { ArrowLeftIcon, ArrowRightIcon, DownloadIcon } from '@lucide/vue'
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { toast } from 'vue-sonner'
import ChartControls from '@/components/charts/ChartControls.vue'
import EChart from '@/components/charts/EChart.vue'
import OptionSelect from '@/components/forms/OptionSelect.vue'
import DemoBadge from '@/components/shared/DemoBadge.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Label } from '@/components/ui/label'
import { useChartTheme } from '@/composables/useChartTheme'
import { CHART_DEMOS, findChartDemo, type ControlValues } from '@/data/charts'
import { PALETTES, type PaletteId } from '@/lib/echarts'

const props = defineProps<{ slug: string }>()

const demo = computed(() => findChartDemo(props.slug)!)
const index = computed(() => CHART_DEMOS.findIndex((d) => d.slug === props.slug))
const prev = computed(() => CHART_DEMOS[index.value - 1])
const next = computed(() => CHART_DEMOS[index.value + 1])

const dataset = ref('')
const palette = ref<PaletteId>('theme')
const values = ref<ControlValues>({})
const datasetOptions = computed(() => demo.value.datasets.map((d) => ({ value: d.id, label: d.label })))
const paletteOptions = Object.entries(PALETTES).map(([value, p]) => ({ value, label: p.label }))
const chart = ref<InstanceType<typeof EChart>>()
const theme = useChartTheme(() => palette.value)

function defaults() {
  const d = demo.value
  dataset.value = d.datasets[0]?.id ?? ''
  values.value = Object.fromEntries(
    d.controls.filter((c) => c.type !== 'series').map((c) => [c.id, (c as { default: boolean | string | number }).default]),
  )
}

watch(() => props.slug, defaults, { immediate: true })
// Series selections do not carry over between datasets with different series.
watch(dataset, () => {
  const seriesIds = demo.value.controls.filter((c) => c.type === 'series').map((c) => c.id)
  if (seriesIds.length) values.value = Object.fromEntries(Object.entries(values.value).filter(([k]) => !seriesIds.includes(k)))
})

const series = computed(() => demo.value.seriesFor?.(dataset.value) ?? [])
const option = computed(() => demo.value.build({ dataset: dataset.value, values: values.value, theme: theme.value }))
const fileName = computed(() => `${demo.value.slug}-${dataset.value}`)

function exportAs(kind: 'png' | 'svg') {
  if (kind === 'png') chart.value?.exportPng(fileName.value)
  else chart.value?.exportSvg(fileName.value)
  toast.success(`Exported ${fileName.value}.${kind}`)
}
</script>

<template>
  <div class="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
    <PageHeader :title="`${demo.title} chart`" :description="demo.description">
      <template #actions>
        <DemoBadge />
        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <Button variant="outline" size="sm"><DownloadIcon class="size-4" /> Export</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem @select="exportAs('png')">PNG image (2×)</DropdownMenuItem>
            <DropdownMenuItem @select="exportAs('svg')">SVG vector</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </template>
    </PageHeader>

    <div class="grid gap-6 @xl/main:grid-cols-[3fr_2fr] @4xl/main:grid-cols-[1fr_17rem]">
      <Card class="min-w-0">
        <CardHeader class="flex flex-row flex-wrap items-center justify-between gap-3 pb-2">
          <CardTitle class="text-base">{{ demo.datasets.find((d) => d.id === dataset)?.label }}</CardTitle>
        </CardHeader>
        <CardContent>
          <EChart ref="chart" :option="option" :theme="theme" height="clamp(280px, 55vh, 480px)" :label="`${demo.title} chart of ${dataset}`" />
        </CardContent>
      </Card>

      <Card class="min-w-0">
        <CardHeader class="pb-2"><CardTitle class="text-base">Controls</CardTitle></CardHeader>
        <CardContent class="space-y-5">
          <div class="space-y-1.5">
            <Label class="font-normal">Dataset</Label>
            <OptionSelect v-model="dataset" :options="datasetOptions" class="w-full" aria-label="Dataset" />
          </div>
          <div class="space-y-1.5">
            <Label class="font-normal">Colors</Label>
            <OptionSelect v-model="palette" :options="paletteOptions" class="w-full" aria-label="Color palette" />
            <div class="flex gap-1 pt-1" aria-hidden="true">
              <span v-for="c in theme.palette.slice(0, 7)" :key="c" class="h-2 flex-1 rounded-full" :style="{ background: c }" />
            </div>
          </div>
          <ChartControls v-model="values" :controls="demo.controls" :series="series" />
          <Button variant="ghost" size="sm" class="w-full" @click="defaults">Reset controls</Button>
        </CardContent>
      </Card>
    </div>

    <nav class="flex justify-between gap-3" aria-label="Chart pages">
      <Button v-if="prev" variant="outline" as-child>
        <RouterLink :to="`/charts/${prev.slug}`"><ArrowLeftIcon class="size-4" /> {{ prev.title }}</RouterLink>
      </Button>
      <span v-else />
      <Button v-if="next" variant="outline" as-child>
        <RouterLink :to="`/charts/${next.slug}`">{{ next.title }} <ArrowRightIcon class="size-4" /></RouterLink>
      </Button>
    </nav>
  </div>
</template>
