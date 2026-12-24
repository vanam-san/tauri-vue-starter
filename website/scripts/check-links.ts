/** Fails when a page in dist/ links to a page, file or heading of this site that does not exist. */
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { SITE } from '../site.config.ts'

const dist = join(import.meta.dir, '..', 'dist')
const base = SITE.base.replace(/\/$/, '')
const pages = [...new Bun.Glob('**/*.html').scanSync(dist)].map((p) => p.replaceAll('\\', '/'))
if (!pages.length) throw new Error('dist/ has no pages; run the build first')

const decode = (s: string) => s.replaceAll('&#38;', '&').replaceAll('&amp;', '&')
const html = new Map(pages.map((p) => [p, readFileSync(join(dist, p), 'utf8')]))
const ids = new Map([...html].map(([p, text]) => [p, new Set([...text.matchAll(/\sid="([^"]+)"/g)].map((m) => decode(m[1]!)))]))

const problems = new Set<string>()
let checked = 0
for (const [page, text] of html) {
  const pageUrl = new URL(`${base}/${page.replace(/index\.html$/, '')}`, SITE.origin)
  // Attributes only: code samples have their quotes and brackets escaped.
  // The canonical address is skipped: Starlight gives 404.html one that is never served.
  for (const [tag, raw] of text.matchAll(/<(?:a|link|img|script)\b[^>]*?\s(?:href|src)="([^"]*)"/g)) {
    if (tag.includes('rel="canonical"')) continue
    const url = new URL(decode(raw!), pageUrl)
    if (url.origin !== SITE.origin) continue
    checked++
    const report = (why: string) => problems.add(`${page}: ${raw} (${why})`)
    if (url.pathname !== base && !url.pathname.startsWith(`${base}/`)) {
      report(`outside ${base}/`)
      continue
    }
    const path = decodeURIComponent(url.pathname.slice(base.length + 1))
    const file = path === '' || path.endsWith('/') ? `${path}index.html` : path
    if (!existsSync(join(dist, file)) || (!file.includes('.') && !path.endsWith('/'))) report('not found')
    else if (url.hash && ids.has(file) && !ids.get(file)!.has(decodeURIComponent(url.hash.slice(1)))) report('no such heading')
  }
}

if (problems.size) {
  console.error([...problems].join('\n'))
  console.error(`${problems.size} broken internal links`)
  process.exit(1)
}
console.log(`Checked ${checked} internal links on ${pages.length} pages`)
