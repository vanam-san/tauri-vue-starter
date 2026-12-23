<script setup lang="ts">
import { parseDate, type DateValue } from '@internationalized/date'
import { CalendarIcon } from '@lucide/vue'
import { computed, ref } from 'vue'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { useNativeControls } from '@/composables/usePlatform'
import { fromDateValue, toCalendarDate } from '@/lib/dates'
import { formatDate } from '@/lib/format'

const props = withDefaults(defineProps<{ placeholder?: string; disabled?: boolean; id?: string; invalid?: boolean }>(), {
  placeholder: 'Pick a date',
})
const model = defineModel<Date | undefined>()
const native = useNativeControls()
const open = ref(false)
const value = computed(() => (model.value ? toCalendarDate(model.value) : undefined))

function select(v: DateValue | undefined) {
  model.value = v ? fromDateValue(v) : undefined
  open.value = false
}
/** Android opens its system date dialog for `<input type="date">`; the value is `YYYY-MM-DD`. */
function selectNative(event: Event) {
  const iso = (event.target as HTMLInputElement).value
  model.value = iso ? fromDateValue(parseDate(iso)) : undefined
}
</script>

<template>
  <Input
    v-if="native"
    :id="props.id"
    type="date"
    :model-value="model ? toCalendarDate(model).toString() : ''"
    :disabled="disabled"
    :aria-invalid="invalid || undefined"
    @change="selectNative"
  />
  <Popover v-else v-model:open="open">
    <PopoverTrigger as-child>
      <Button
        :id="props.id"
        variant="outline"
        :disabled="disabled"
        :aria-invalid="invalid || undefined"
        class="w-full justify-start font-normal"
        :class="!model && 'text-muted-foreground'"
      >
        <CalendarIcon class="size-4" />
        {{ model ? formatDate(model) : placeholder }}
      </Button>
    </PopoverTrigger>
    <PopoverContent class="w-auto p-0" align="start">
      <Calendar :model-value="value" initial-focus layout="month-and-year" @update:model-value="select" />
    </PopoverContent>
  </Popover>
</template>
