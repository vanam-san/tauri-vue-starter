import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { NAV_SECTIONS } from '@/config/navigation'

const read = (path: string) => readFileSync(path, 'utf8')

describe('documentation site', () => {
  const sidebar = read('website/astro.config.ts')

  it.each(NAV_SECTIONS.map((s) => [s.id, s] as const))('documents the %s section and its subpages', (id, section) => {
    const path = `website/src/content/docs/features/${id}.md`
    expect(existsSync(path), `${path} is missing: document the section there`).toBe(true)
    expect(sidebar, `add 'features/${id}' to the sidebar in website/astro.config.ts`).toContain(`'features/${id}'`)
    const page = read(path)
    for (const child of section.children ?? []) expect(page, `${path} does not mention "${child.title}"`).toContain(child.title)
  })

  it('keeps screenshots small, in WebP and in use', () => {
    const files = readdirSync('doc/screenshots', { recursive: true, withFileTypes: true }).filter((f) => f.isFile())
    const pages = readdirSync('website/src/content/docs', { recursive: true, encoding: 'utf8' }).filter((f) => /\.mdx?$/.test(f) && !f.startsWith('reference'))
    const text = read('README.md') + pages.map((p) => read(`website/src/content/docs/${p}`)).join('\n')
    expect(files.length).toBeGreaterThan(0)
    for (const file of files) {
      const path = `${file.parentPath}/${file.name}`.replaceAll('\\', '/')
      expect(path).toMatch(/\.webp$/)
      expect(statSync(path).size, `${path}: run screenshots:optimize`).toBeLessThanOrEqual(100 * 1024)
      expect(text, `${path} is not used`).toContain(path)
    }
  })

  it('uses the Bun version from .bun-version everywhere', () => {
    const bun = read('.bun-version').trim()
    for (const path of ['package.json', 'website/package.json']) expect(JSON.parse(read(path)).packageManager, path).toBe(`bun@${bun}`)
    for (const path of ['compose.yaml', 'docker/toolchain.Dockerfile']) {
      const images = [...read(path).matchAll(/oven\/bun:(\S+)/g)].map((m) => m[1])
      expect(images.length, path).toBeGreaterThan(0)
      expect(new Set(images), path).toEqual(new Set([bun]))
    }
  })

  it('publishes the dev servers on this computer only and limits the folders they serve', () => {
    const ports = [...read('compose.yaml').matchAll(/^\s+- "([\d.:]+)"$/gm)].map((m) => m[1])
    expect(ports).toEqual(['127.0.0.1:1420:1420', '127.0.0.1:4322:4321'])
    expect(read('vite.config.ts')).toContain(`fs: { allow: ['index.html', 'src', 'public', 'node_modules'] }`)
    expect(sidebar).toContain(`fs: { allow: ['.', '../doc/screenshots', '../public'] }`)
  })

  it('publishes with Bun, pinned actions and Pages access only in the deploy job', () => {
    const workflow = read('.github/workflows/pages.yml')
    expect(workflow).not.toMatch(/\b(npm|npx|pnpm|yarn)\b|setup-node/)
    expect(workflow).not.toMatch(/bun install(?! --frozen-lockfile)/)
    const uses = [...workflow.matchAll(/uses:\s*(\S+)/g)].map((m) => m[1]!)
    expect(uses.length).toBeGreaterThan(0)
    for (const u of uses) expect(u).toMatch(/^[\w.-]+\/[\w.-]+@[0-9a-f]{40}$/)
    expect(workflow.slice(0, workflow.indexOf('\n  deploy:'))).not.toContain('pages: write')
  })
})
