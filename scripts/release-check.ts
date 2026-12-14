/**
 * Release validation (`bun run release:check`).
 *
 * Always checks that VERSION is MAJOR.MINOR.PATCH, that package.json,
 * tauri.conf.json, Cargo.toml and Cargo.lock all carry it, and that it yields a
 * valid Android versionCode.
 *
 *   --tag vX.Y.Z  the tag must name VERSION (in CI: GITHUB_REF_NAME when GITHUB_REF_TYPE=tag)
 *   --release     also require a non-empty CHANGELOG section for VERSION and a version
 *                 newer than every other vX.Y.Z tag, so the Android versionCode increases
 *   --notes <file> write that CHANGELOG section to <file> (for the GitHub release body)
 */
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { gitTags, readAllVersions, readText, readVersionFile } from './lib/version-sources.ts'
import {
  androidVersionCode,
  changelogSection,
  checkNewerThanReleases,
  parseSemver,
  releaseTagVersions,
  versionFromTag,
} from './lib/versioning.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const args = process.argv.slice(2)
const option = (name: string) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined)
const release = args.includes('--release')
const tag = option('--tag') ?? (process.env.GITHUB_REF_TYPE === 'tag' ? process.env.GITHUB_REF_NAME : undefined)
const notesFile = option('--notes')

const problems: string[] = []
const ok = (message: string) => console.log(`ok   ${message}`)
const check = (problem: string | undefined, message: string) => (problem ? problems.push(problem) : ok(message))
const attempt = (fn: () => string): string | undefined => {
  try {
    ok(fn())
    return undefined
  } catch (e) {
    return (e as Error).message
  }
}

const expected = readVersionFile(root)
const semverProblem = attempt(() => (parseSemver(expected), `VERSION: ${expected}`))
if (semverProblem) problems.push(`VERSION: ${semverProblem}`)

for (const [path, found] of readAllVersions(root)) {
  check(found === expected ? undefined : `${path}: ${found ?? '(missing)'} does not match VERSION ${expected}`, `${path}: ${found}`)
}

if (!semverProblem) {
  const p = attempt(() => `Android versionCode: ${androidVersionCode(expected)} (versionName ${expected})`)
  if (p) problems.push(p)
}

if (tag !== undefined) {
  const p = attempt(() => {
    const tagVersion = versionFromTag(tag)
    if (tagVersion !== expected) throw new Error(`tag ${tag} does not match VERSION ${expected}`)
    return `tag ${tag} matches VERSION`
  })
  if (p) problems.push(p)
}

if (release && !semverProblem) {
  const section = changelogSection(readText(root, 'CHANGELOG.md'), expected)
  check(section ? undefined : `CHANGELOG.md has no non-empty "## [${expected}]" section`, `CHANGELOG.md has release notes for ${expected}`)
  if (section && notesFile) writeFileSync(notesFile, `${section}\n`)

  const tags = gitTags(root)
  if (tags === undefined) problems.push('git tags unavailable; cannot confirm this version is newer than earlier releases')
  else {
    const versions = releaseTagVersions(tags)
    check(checkNewerThanReleases(expected, versions), `newer than earlier releases (${versions.filter((v) => v !== expected).map((v) => `v${v}`).join(', ') || 'none'})`)
  }
}

if (problems.length) {
  for (const p of problems) console.error(`FAIL ${p}`)
  process.exit(1)
}
console.log(`Release check passed for ${expected}${tag ? ` (tag ${tag})` : ''}${release ? ' in release mode' : ''}.`)
