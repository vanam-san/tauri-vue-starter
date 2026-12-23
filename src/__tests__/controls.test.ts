import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import DatePicker from '@/components/forms/DatePicker.vue'
import OptionSelect from '@/components/forms/OptionSelect.vue'
import { TOUCH_QUERY } from '@/composables/usePlatform'

const OPTIONS = [
  { value: 'a', label: 'Alpha', group: 'First' },
  { value: 'b', label: 'Beta', group: 'First', disabled: true },
  { value: 'c', label: 'Gamma', group: 'Second' },
]

/** Pretend the device's main input is touch (`true`) or a mouse (`false`). */
function setTouch(touch: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query === TOUCH_QUERY && touch,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
}

afterEach(() => vi.unstubAllGlobals())

describe('OptionSelect', () => {
  it('uses a real <select> on touch devices, so the system picker opens', async () => {
    setTouch(true)
    const w = mount(OptionSelect, { props: { options: OPTIONS, placeholder: 'Pick one', modelValue: undefined }, attrs: { id: 'x', 'aria-label': 'Letter' } })
    await nextTick()
    const select = w.get('select')
    expect(select.attributes()).toMatchObject({ id: 'x', 'aria-label': 'Letter' })
    expect((select.element as HTMLSelectElement).value).toBe('')
    expect(w.findAll('optgroup').map((g) => g.attributes('label'))).toEqual(['First', 'Second'])
    expect(w.get('option[value="b"]').attributes('disabled')).toBeDefined()
    await select.setValue('c')
    expect(w.emitted('update:modelValue')).toEqual([['c']])
  })

  it('keeps the styled list on devices with a mouse', async () => {
    setTouch(false)
    const w = mount(OptionSelect, { props: { options: OPTIONS, modelValue: 'a' }, attrs: { id: 'x' } })
    await nextTick()
    expect(w.find('[data-slot="native-select"]').exists()).toBe(false)
    expect(w.get('[data-slot="select-trigger"]').attributes('id')).toBe('x')
  })
})

describe('DatePicker', () => {
  it('uses the system date dialog on touch devices and keeps the local day', async () => {
    setTouch(true)
    const w = mount(DatePicker, { props: { id: 'd', modelValue: new Date(2026, 0, 5) } })
    await nextTick()
    const input = w.get('input[type="date"]')
    expect((input.element as HTMLInputElement).value).toBe('2026-01-05')
    await input.setValue('2026-03-09')
    await input.trigger('change')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([new Date(2026, 2, 9)])
  })
})
