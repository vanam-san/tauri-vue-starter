import { describe, expect, it } from 'vitest'
import { NAV_SECTIONS } from '@/config/navigation'
import { DEFAULT_SETTINGS, sanitizeSettings } from '@/config/settings'
import { demoCustomers } from '@/data/customers'
import { dailyMetrics, inRange, presetRange, previousRange } from '@/data/dashboard'
import { checkoutSchema, inviteSchema, isUsernameAvailable, loginSchema, registrationSchema } from '@/data/formSchemas'
import { CHART_DEMOS } from '@/data/charts'
import { DEMO_STORAGE_PREFIX, demoStorageKey, registerDemoReset, resetAllDemoData } from '@/lib/demoData'
import { csvField, toCsv } from '@/lib/export'
import { createRng } from '@/lib/random'
import { SECTION_PAGES } from '@/router/pages'

describe('demo data generators', () => {
  it('are deterministic for a given seed', () => {
    const a = createRng(42)
    const b = createRng(42)
    expect(Array.from({ length: 5 }, () => a.next())).toEqual(Array.from({ length: 5 }, () => b.next()))
    expect(demoCustomers()).toEqual(demoCustomers())
  })

  it('produce a dataset for every chart demo', () => {
    expect(CHART_DEMOS).toHaveLength(6)
    for (const demo of CHART_DEMOS) expect(demo.datasets.length).toBeGreaterThan(0)
  })
})

describe('CSV export', () => {
  it('escapes quotes, commas and newlines per RFC 4180', () => {
    expect(csvField('plain')).toBe('plain')
    expect(csvField('a,b')).toBe('"a,b"')
    expect(csvField('say "hi"')).toBe('"say ""hi"""')
    expect(csvField('line\nbreak')).toBe('"line\nbreak"')
    expect(csvField(null)).toBe('')
  })

  it('neutralises spreadsheet formula injection', () => {
    expect(csvField('=SUM(A1)')).toBe("'=SUM(A1)")
    expect(csvField('+1')).toBe("'+1")
    expect(csvField('@cmd')).toBe("'@cmd")
  })

  it('builds a header row and CRLF-separated rows', () => {
    const csv = toCsv([{ a: 1, b: 'x,y' }], [
      { header: 'A', value: (r) => r.a },
      { header: 'B', value: (r) => r.b },
    ])
    expect(csv).toBe('A,B\r\n1,"x,y"')
  })
})

describe('form schemas', () => {
  it('validates registration including matching passwords', () => {
    const ok = { username: 'ada_l', email: 'ada@example.com', password: 'Secret123', confirmPassword: 'Secret123', terms: true }
    expect(registrationSchema.safeParse(ok).success).toBe(true)
    const mismatch = registrationSchema.safeParse({ ...ok, confirmPassword: 'Other123' })
    expect(mismatch.success).toBe(false)
    expect(mismatch.error?.issues[0]?.path).toEqual(['confirmPassword'])
    expect(registrationSchema.safeParse({ ...ok, username: 'Ada!' }).success).toBe(false)
    expect(registrationSchema.safeParse({ ...ok, terms: false }).success).toBe(false)
  })

  it('requires an address unless pickup is chosen', () => {
    const base = { fullName: 'Ada', country: 'Germany', postalCode: '10115', gift: false }
    expect(checkoutSchema.safeParse({ ...base, delivery: 'standard' }).success).toBe(false)
    expect(checkoutSchema.safeParse({ ...base, delivery: 'standard', address: 'Main St 1' }).success).toBe(true)
    expect(checkoutSchema.safeParse({ ...base, delivery: 'pickup' }).success).toBe(false)
    expect(checkoutSchema.safeParse({ ...base, delivery: 'pickup', pickupStore: 'Airport' }).success).toBe(true)
  })

  it('rejects duplicate and empty invite lists', () => {
    const m = { email: 'a@example.com', role: 'viewer' as const }
    expect(inviteSchema.safeParse({ team: 'Core', members: [m] }).success).toBe(true)
    expect(inviteSchema.safeParse({ team: 'Core', members: [m, { ...m, email: 'A@example.com' }] }).success).toBe(false)
    expect(inviteSchema.safeParse({ team: 'Core', members: [] }).success).toBe(false)
  })

  it('validates demo login input and the simulated username check', async () => {
    expect(loginSchema.safeParse({ email: 'x@example.com', password: '12345678' }).success).toBe(true)
    expect(loginSchema.safeParse({ email: 'nope', password: '1' }).success).toBe(false)
    expect(await isUsernameAvailable('admin', 0)).toBe(false)
    expect(await isUsernameAvailable('someone_new', 0)).toBe(true)
  })
})

describe('dashboard date ranges', () => {
  const today = new Date(2026, 5, 30)
  const rows = dailyMetrics(today)

  it('filters inclusive ranges and computes the previous period', () => {
    const range = presetRange(7, today)
    expect(inRange(rows, range)).toHaveLength(7)
    const prev = previousRange(range)
    expect(inRange(rows, prev)).toHaveLength(7)
    expect(prev.end.getTime()).toBeLessThan(range.start.getTime())
  })
})

describe('reset demo data', () => {
  it('clears only demo keys and runs registered resetters', () => {
    const store = new Map<string, string>()
    const storage = {
      get length() { return store.size },
      key: (i: number) => [...store.keys()][i] ?? null,
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
      removeItem: (k: string) => void store.delete(k),
      clear: () => store.clear(),
    } as Storage
    storage.setItem(demoStorageKey('kanban'), '{}')
    storage.setItem(demoStorageKey('calendar'), '{}')
    storage.setItem('uitemplate:settings', '{}')
    let called = false
    registerDemoReset('test', () => (called = true))
    expect(resetAllDemoData(storage)).toBe(2)
    expect([...store.keys()]).toEqual(['uitemplate:settings'])
    expect(called).toBe(true)
    expect(DEMO_STORAGE_PREFIX).toBe('uitemplate:demo:')
  })

  it('keeps user settings valid and separate from demo data', () => {
    expect(sanitizeSettings({ locale: 'xx', weekStartsOn: 5 })).toEqual(DEFAULT_SETTINGS)
  })
})

describe('section pages', () => {
  it('registers a real page for every section', () => {
    const pending = NAV_SECTIONS.filter((s) => !SECTION_PAGES[s.id]).map((s) => s.id)
    expect(pending).toEqual([])
    for (const s of NAV_SECTIONS) expect(s.phase).toBeLessThanOrEqual(3)
  })
})
