/**
 * Writes the Reference pages from the repository's own documents, so they have one source:
 * ../doc/*.md and ../CHANGELOG.md. The output is git-ignored; never edit it.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { SITE } from '../site.config.ts'

const root = join(import.meta.dir, '..', '..')
const out = join(import.meta.dir, '..', 'src', 'content', 'docs', 'reference')

const PAGES = [
  { source: 'doc/development.md', slug: 'development', description: 'Commands, Android, versioning and releases.' },
  { source: 'doc/troubleshooting.md', slug: 'troubleshooting', description: 'Fixes for common problems in the app, development and Android builds.' },
  { source: 'doc/architecture.md', slug: 'architecture', description: 'The main components and how they work together.' },
  { source: 'doc/tech-stack.md', slug: 'tech-stack', description: 'Tools and dependencies with their versions.' },
  { source: 'doc/releases.md', slug: 'releases', description: 'Every release and what it shipped.' },
  { source: 'CHANGELOG.md', slug: 'changelog', description: 'Notable changes in each version.' },
]

/** Published pages link to each other; every other repository file links to GitHub. */
function rewriteLink(target: string, source: string): string {
  if (/^([a-z][a-z\d+.-]*:|#)/i.test(target)) return target
  const url = new URL(target, `file:///${source}`)
  const path = decodeURIComponent(url.pathname.slice(1))
  if (!existsSync(join(root, path))) throw new Error(`${source}: links to ${target}, which does not exist`)
  const page = PAGES.find((p) => p.source === path)
  return page ? `../${page.slug}/${url.hash}` : `${SITE.repo}/blob/${SITE.branch}${url.pathname}${url.hash}`
}

const escapeHtml = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

function convert(markdown: string, source: string): { title: string; body: string } {
  const heading = /^# (.+)\n/.exec(markdown)
  if (!heading) throw new Error(`${source}: expected a "# Title" on the first line`)
  // Odd entries are fenced code blocks; links are only rewritten outside them.
  const body = markdown
    .slice(heading[0].length)
    .split(/(^```[\s\S]*?^```$)/m)
    .map((part, i) => {
      if (i % 2 === 0) return part.replace(/\]\(([^)\s]+)\)/g, (_, target: string) => `](${rewriteLink(target, source)})`)
      const diagram = /^```mermaid\n([\s\S]*)```$/.exec(part)
      return diagram ? `<pre class="mermaid">\n${escapeHtml(diagram[1]!)}</pre>` : part
    })
    .join('')
  return { title: heading[1]!, body }
}

rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
for (const { source, slug, description } of PAGES) {
  const { title, body } = convert(readFileSync(join(root, source), 'utf8').replaceAll('\r\n', '\n'), source)
  const frontmatter = [
    '---',
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(description)}`,
    `editUrl: ${SITE.repo}/edit/${SITE.branch}/${source}`,
    '---',
  ].join('\n')
  writeFileSync(join(out, `${slug}.md`), `${frontmatter}\n${body}`)
}

cpSync(join(root, 'public', 'favicon.svg'), join(import.meta.dir, '..', 'public', 'favicon.svg'))
console.log(`Synced ${PAGES.length} reference pages from doc/ and CHANGELOG.md`)
