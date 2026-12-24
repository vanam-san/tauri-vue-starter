/**
 * Takes the desktop and tablet screenshots for the README and the documentation site from the
 * real Linux debug build (Docker toolchain):
 *
 *   docker compose run --rm dev bun run screenshots              # builds a debug binary first
 *   docker compose run --rm dev bun run screenshots --no-build
 *   docker compose run --rm website bun run screenshots:optimize # → doc/screenshots/**.webp
 *
 * The PNGs go to test-results/screenshots/. Android screenshots come from an emulator or a phone;
 * put them in test-results/screenshots/android/ before optimising.
 */
import { buildDebugBinary, ensureDisplay, navigate, Session, setViewport, sleep, waitFor, waitForApp, withTauriDriver } from './lib/tauri-webdriver'

ensureDisplay(import.meta.path)

interface Shot {
  name: string
  route: string
  dark?: boolean
  size?: [width: number, height: number]
  /** Runs in the page after it has rendered, for example to open a dialog. */
  open?: string
}

const DESKTOP: [number, number] = [1440, 900]
const clickButton = (text: string) => `[...document.querySelectorAll('main button')].find((b) => b.textContent.trim() === '${text}').click()`

const SHOTS: Shot[] = [
  { name: 'desktop/dashboard-light', route: '/' },
  { name: 'desktop/charts', route: '/charts/line' },
  { name: 'desktop/heatmap', route: '/charts/heatmap' },
  { name: 'desktop/buttons', route: '/components/buttons' },
  { name: 'desktop/form-controls', route: '/components/form-controls' },
  { name: 'desktop/overlays', route: '/components/overlays', open: clickButton('Edit profile') },
  { name: 'desktop/tables', route: '/tables' },
  { name: 'desktop/forms', route: '/forms' },
  { name: 'desktop/sign-in', route: '/auth/login' },
  { name: 'desktop/native', route: '/native' },
  { name: 'desktop/appearance', route: '/settings/appearance' },
  { name: 'desktop/command-palette', route: '/', open: `window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }))` },
  { name: 'tablet/dashboard', route: '/', size: [820, 1180] },
  { name: 'desktop/dashboard-dark', route: '/', dark: true },
]

/** Reload the app with a saved theme, so charts and first paint use it too. */
async function setTheme(s: Session, mode: 'light' | 'dark'): Promise<void> {
  await navigate(s, '/')
  await s.sync(
    `const key = 'uitemplate:appearance'
     localStorage.setItem(key, JSON.stringify({ ...JSON.parse(localStorage.getItem(key) ?? '{}'), mode: arguments[0] }))
     window.__reloading = true
     location.reload()`,
    mode,
  )
  await waitFor('the app to reload', () => s.sync<boolean>('return !window.__reloading'))
  await waitForApp(s)
  // Headless WebKit does not advance transitions, which would freeze them half way.
  await s.sync(
    `const style = document.createElement('style')
     style.textContent = '*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}'
     document.head.append(style)`,
  )
}

async function main(): Promise<number> {
  const app = buildDebugBinary()
  if (typeof app === 'number') return app
  await withTauriDriver(async () => {
    const s = await Session.start(app)
    try {
      await waitForApp(s)
      let theme: 'light' | 'dark' | undefined
      for (const shot of SHOTS) {
        const wanted = shot.dark ? 'dark' : 'light'
        if (theme !== wanted) await setTheme(s, (theme = wanted))
        await setViewport(s, ...(shot.size ?? DESKTOP))
        await navigate(s, shot.route)
        await waitFor(`${shot.route} to render`, () => s.sync<boolean>(`return !!document.getElementById('main-content')?.innerText.trim()`))
        // Lazy pages and charts draw asynchronously.
        await sleep(1800)
        if (shot.open) {
          await s.sync(shot.open)
          await waitFor('the overlay to open', () => s.sync<boolean>(`return !!document.querySelector('[role="dialog"]')`))
          await sleep(500)
        }
        await s.screenshot(`screenshots/${shot.name}.png`)
        console.log(`ok    ${shot.name}`)
        if (shot.open) {
          await s.sync(`document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`)
          await waitFor('the overlay to close', () => s.sync<boolean>(`return !document.querySelector('[role="dialog"]')`))
        }
      }
    } finally {
      await s.end()
    }
  })
  console.log(`\n${SHOTS.length} screenshots in test-results/screenshots/. Next: docker compose run --rm website bun run screenshots:optimize`)
  return 0
}

process.exit(await main())
