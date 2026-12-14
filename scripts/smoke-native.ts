/**
 * Headless native smoke test for the Linux build (Docker toolchain):
 *
 *   ./scripts/docker.ps1 bun run smoke:native            # builds a debug binary first
 *   ./scripts/docker.ps1 bun run smoke:native --no-build
 *
 * Launches the real app twice under Xvfb through tauri-driver (WebDriver) with
 * a fresh, temporary data directory, and checks that the UI mounts, migrations
 * ran, SQLite CRUD works over IPC, the tray responds, and data written in the
 * first launch is still there in the second. Screenshots go to test-results/.
 *
 * Not covered here: real tray clicks (no tray host), delivered notifications
 * (no notification daemon), Windows/macOS/Android.
 */
import { spawn, spawnSync, type ChildProcess } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const ROOT = resolve(import.meta.dir, '..')
const PORT = 4444
const DRIVER = `http://127.0.0.1:${PORT}`
const OUT = join(ROOT, 'test-results')

// Re-run under a virtual display and a D-Bus session bus when needed.
if (!process.env.DISPLAY) {
  const r = spawnSync('xvfb-run', ['-a', '-s', '-screen 0 1440x960x24', 'dbus-run-session', '--', 'bun', import.meta.path, ...process.argv.slice(2)], { stdio: 'inherit' })
  process.exit(r.status ?? 1)
}

type Json = Record<string, unknown>
const results: { name: string; ok: boolean; detail: string }[] = []

function check(name: string, ok: boolean, detail = ''): void {
  results.push({ name, ok, detail })
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`)
}

async function wd(method: string, path: string, body?: Json): Promise<Json> {
  const res = await fetch(`${DRIVER}${path}`, { method, headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined })
  const json = (await res.json()) as { value: Json }
  if (!res.ok) throw new Error(`${method} ${path}: ${JSON.stringify(json.value)}`)
  return json.value
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function waitFor<T>(what: string, fn: () => Promise<T | null | undefined | false>, timeoutMs = 30_000): Promise<T> {
  const end = Date.now() + timeoutMs
  let last: unknown
  while (Date.now() < end) {
    try {
      const v = await fn()
      if (v) return v
    } catch (e) {
      last = e
    }
    await sleep(250)
  }
  throw new Error(`timed out waiting for ${what}${last ? `: ${String(last)}` : ''}`)
}

class Session {
  constructor(readonly id: string) {}

  static async start(application: string): Promise<Session> {
    const v = await wd('POST', '/session', { capabilities: { alwaysMatch: { browserName: 'wry', 'tauri:options': { application } } } })
    return new Session(v.sessionId as string)
  }

  sync<T>(script: string, ...args: unknown[]): Promise<T> {
    return wd('POST', `/session/${this.id}/execute/sync`, { script, args }) as unknown as Promise<T>
  }

  /** Call a Tauri command from inside the webview. */
  async invoke<T>(cmd: string, args: Json = {}): Promise<T> {
    const r = (await wd('POST', `/session/${this.id}/execute/async`, {
      script: `const done = arguments[arguments.length - 1];
        window.__TAURI_INTERNALS__.invoke(arguments[0], arguments[1]).then((ok) => done({ ok }), (err) => done({ err: String(err) }))`,
      args: [cmd, args],
    })) as { ok?: T; err?: string }
    if (r.err !== undefined) throw new Error(`${cmd}: ${r.err}`)
    return r.ok as T
  }

  async screenshot(name: string): Promise<void> {
    const png = (await wd('GET', `/session/${this.id}/screenshot`)) as unknown as string
    mkdirSync(OUT, { recursive: true })
    writeFileSync(join(OUT, name), Buffer.from(png, 'base64'))
  }

  async end(): Promise<void> {
    await wd('DELETE', `/session/${this.id}`).catch(() => {})
  }
}

async function waitForApp(s: Session): Promise<void> {
  await waitFor('the app to mount', () => s.sync<boolean>(`return !!document.querySelector('#app main, #app nav') && !document.body.innerText.includes('Loading…')`))
}

async function step(name: string, fn: () => Promise<string | void>): Promise<void> {
  try {
    check(name, true, (await fn()) ?? '')
  } catch (e) {
    check(name, false, e instanceof Error ? e.message : String(e))
  }
}

function cargoBinName(): string {
  const toml = readFileSync(join(ROOT, 'src-tauri', 'Cargo.toml'), 'utf8')
  const name = /^\[package\][\s\S]*?^name\s*=\s*"([^"]+)"/m.exec(toml)?.[1]
  if (!name) throw new Error('package name not found in Cargo.toml')
  return name
}

async function main(): Promise<number> {
  if (!process.argv.includes('--no-build')) {
    console.log('Building the debug binary (tauri build --debug --no-bundle)…')
    const b = spawnSync('bun', ['run', 'tauri', 'build', '--debug', '--no-bundle'], { cwd: ROOT, stdio: 'inherit' })
    if (b.status !== 0) return b.status ?? 1
  }
  const app = join(ROOT, 'src-tauri', 'target', 'debug', cargoBinName())
  const version = readFileSync(join(ROOT, 'VERSION'), 'utf8').trim()

  // A fresh profile, so the first launch really creates the database.
  const home = mkdtempSync(join(tmpdir(), 'uitemplate-smoke-'))
  const env = {
    ...process.env,
    HOME: home,
    XDG_DATA_HOME: join(home, 'data'),
    XDG_CONFIG_HOME: join(home, 'config'),
    XDG_CACHE_HOME: join(home, 'cache'),
    // Software rendering inside the container.
    WEBKIT_DISABLE_COMPOSITING_MODE: '1',
    LIBGL_ALWAYS_SOFTWARE: '1',
  }
  const driver: ChildProcess = spawn('tauri-driver', ['--port', String(PORT)], { env, stdio: ['ignore', 'inherit', 'inherit'] })

  try {
    await waitFor('tauri-driver', async () => (await fetch(`${DRIVER}/status`)).ok, 15_000)
    const title = `Smoke note ${Date.now()}`
    const demoKey = 'uitemplate:demo:smoke'
    let noteId = 0

    // ------------------------------------------------------------ launch 1
    console.log('\nLaunch 1 (fresh profile)')
    let s = await Session.start(app)
    try {
      await step('UI mounts after storage hydration', async () => {
        await waitForApp(s)
        return await s.sync<string>('return document.title')
      })
      await step('app_info reports VERSION', async () => {
        const info = await s.invoke<{ version: string; os: string }>('app_info')
        if (info.version !== version) throw new Error(`got ${info.version}, VERSION is ${version}`)
        return `${info.version} on ${info.os}`
      })
      await step('migrations applied on first launch', async () => {
        const info = await s.invoke<{ schemaVersion: number; latestVersion: number; tables: { name: string; rows: number }[]; journalMode: string }>('db_info')
        if (info.schemaVersion !== info.latestVersion) throw new Error(`schema ${info.schemaVersion} of ${info.latestVersion}`)
        const notes = info.tables.find((t) => t.name === 'notes')?.rows ?? 0
        if (notes < 1) throw new Error('demo notes missing')
        return `schema v${info.schemaVersion}, ${notes} demo notes, journal ${info.journalMode}`
      })
      await step('Settings → Database renders the schema version', async () => {
        await s.sync(`document.querySelector('a[href="/settings/database"]')?.click() ?? history.pushState({}, '', '/settings/database'); window.dispatchEvent(new PopStateEvent('popstate'))`)
        const text = await waitFor('schema version cell', () => s.sync<string | null>(`return document.querySelector('[data-testid="schema-version"]')?.textContent ?? null`))
        return text.trim()
      })
      await step('SQLite CRUD over IPC', async () => {
        const note = await s.invoke<{ id: number; title: string }>('note_create', { input: { title, body: 'written by the smoke test', pinned: true } })
        const updated = await s.invoke<{ body: string }>('note_update', { id: note.id, input: { title, body: 'updated', pinned: true } })
        if (updated.body !== 'updated') throw new Error('update not applied')
        const tmp = await s.invoke<{ id: number }>('note_create', { input: { title: 'temporary', body: '', pinned: false } })
        await s.invoke('note_delete', { id: tmp.id })
        const found = await s.invoke<{ id: number }[]>('notes_list', { query: 'temporary' })
        if (found.length) throw new Error('deleted note still listed')
        noteId = note.id
        return `note #${note.id} created, updated; temp note deleted`
      })
      await step('invalid input is rejected', async () => {
        try {
          await s.invoke('note_create', { input: { title: '   ', body: '', pinned: false } })
        } catch (e) {
          return String(e).includes('invalid input') ? 'empty title refused' : `unexpected error: ${String(e)}`
        }
        throw new Error('empty title was accepted')
      })
      await step('key/value storage write', async () => {
        await s.invoke('kv_set', { ns: 'demo', key: demoKey, value: '{"v":1,"data":"persisted"}' })
      })
      await step('system tray created and menu actions work', async () => {
        if (!(await s.invoke<boolean>('tray_available'))) throw new Error('tray not created')
        await s.invoke('tray_menu_action', { id: 'hide' })
        const hidden = !(await s.invoke<boolean>('plugin:window|is_visible', { label: 'main' }))
        await s.invoke('tray_menu_action', { id: 'show' })
        const shown = await s.invoke<boolean>('plugin:window|is_visible', { label: 'main' })
        if (!hidden || !shown) throw new Error(`hide→${hidden ? 'hidden' : 'visible'}, show→${shown ? 'visible' : 'hidden'}`)
        return 'hide and show toggled window visibility'
      })
      await step('notification permission query', async () => `granted=${String(await s.invoke<boolean | null>('plugin:notification|is_permission_granted'))}`)
      await step('log file written', async () => {
        const tail = await s.invoke<{ path: string | null; lines: string[] }>('read_recent_logs', { lines: 200 })
        if (!tail.lines.some((l) => l.includes('database ready'))) throw new Error(`no "database ready" line in ${tail.path ?? 'no log file'}`)
        return tail.path ?? ''
      })
      await s.screenshot('smoke-native-launch1.png')
    } finally {
      await s.end()
    }

    await sleep(1000)

    // ------------------------------------------------------------ launch 2
    console.log('\nLaunch 2 (same profile)')
    s = await Session.start(app)
    try {
      await waitForApp(s)
      await step('note survives restart', async () => {
        const notes = await s.invoke<{ id: number; title: string; body: string }[]>('notes_list', { query: title })
        const n = notes.find((x) => x.id === noteId)
        if (!n || n.body !== 'updated') throw new Error('note missing or stale')
        return `note #${n.id} “${n.title}”`
      })
      await step('key/value data survives restart', async () => {
        const rows = await s.invoke<{ key: string; value: string }[]>('kv_load', { ns: 'demo' })
        if (!rows.some((r) => r.key === demoKey && r.value.includes('persisted'))) throw new Error('key missing')
      })
      await step('demo records seeded only once', async () => {
        const activity = await s.invoke<{ message: string }[]>('activity_list', { limit: 500 })
        const seeded = activity.filter((a) => a.message === 'Database created with demo records').length
        if (seeded !== 1) throw new Error(`seeded ${seeded} times`)
      })
      await step('UI storage adapter hydrated from SQLite', async () => {
        const rows = await s.invoke<{ key: string }[]>('kv_load', { ns: 'settings' })
        if (!rows.some((r) => r.key === 'uitemplate:meta:sqlite-import-v1')) throw new Error('import marker missing: adapter never wrote to SQLite')
        return `${rows.length} settings row(s)`
      })
      await s.screenshot('smoke-native-launch2.png')
    } finally {
      await s.end()
    }
  } finally {
    driver.kill()
    rmSync(home, { recursive: true, force: true })
  }

  const failed = results.filter((r) => !r.ok)
  console.log(`\n${results.length - failed.length}/${results.length} checks passed. Screenshots: test-results/smoke-native-launch{1,2}.png`)
  return failed.length ? 1 : 0
}

main().then(
  (code) => process.exit(code),
  (e) => {
    console.error(e)
    process.exit(1)
  },
)
