<script setup lang="ts" generic="T extends string">
import { computed } from 'vue'
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '@/components/ui/native-select'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useNativeControls } from '@/composables/usePlatform'
import type { SelectOption } from '@/types/forms'

/**
 * Single-choice dropdown. On Android and other touch-first devices it renders a real
 * `<select>`, so the system picker opens and scrolls natively; elsewhere it uses the styled list.
 * `id`, `aria-label` and similar attributes go to the control itself.
 */
defineOptions({ inheritAttrs: false })
const props = defineProps<{
  options: readonly SelectOption<T>[]
  placeholder?: string
  size?: 'sm' | 'default'
  /** Classes for the control's width, e.g. `w-full`. */
  class?: string
  /** Classes for the option text, e.g. `capitalize`. */
  optionClass?: string
}>()
const model = defineModel<T | undefined>()
const native = useNativeControls()

/** Options in order, split into runs that share a group label. */
const groups = computed(() => {
  const out: { label?: string; options: SelectOption<T>[] }[] = []
  for (const option of props.options) {
    const last = out.at(-1)
    if (last && last.label === option.group) last.options.push(option)
    else out.push({ label: option.group, options: [option] })
  }
  return out
})
</script>

<template>
  <div v-if="native" :class="props.class" class="*:w-full">
    <NativeSelect
      v-bind="$attrs"
      :model-value="model ?? ''"
      :class="[size === 'sm' && 'h-8 py-1', optionClass]"
      @update:model-value="(v) => (model = v as T)"
    >
      <NativeSelectOption v-if="placeholder" value="" disabled hidden>{{ placeholder }}</NativeSelectOption>
      <template v-for="(group, i) in groups" :key="i">
        <NativeSelectOptGroup v-if="group.label" :label="group.label">
          <NativeSelectOption v-for="o in group.options" :key="o.value" :value="o.value" :disabled="o.disabled" :class="optionClass">{{ o.label }}</NativeSelectOption>
        </NativeSelectOptGroup>
        <template v-else>
          <NativeSelectOption v-for="o in group.options" :key="o.value" :value="o.value" :disabled="o.disabled" :class="optionClass">{{ o.label }}</NativeSelectOption>
        </template>
      </template>
    </NativeSelect>
  </div>

  <Select v-else v-model="model">
    <SelectTrigger v-bind="$attrs" :size="size" :class="[props.class, optionClass]"><SelectValue :placeholder="placeholder" /></SelectTrigger>
    <SelectContent>
      <SelectGroup v-for="(group, i) in groups" :key="i">
        <SelectLabel v-if="group.label">{{ group.label }}</SelectLabel>
        <SelectItem v-for="o in group.options" :key="o.value" :value="o.value" :disabled="o.disabled" :class="optionClass">{{ o.label }}</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</template>
