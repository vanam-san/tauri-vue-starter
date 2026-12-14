/**
 * Release validation (`bun run release:check`).
 *
 * Phase 1 checks that VERSION, package.json, tauri.conf.json and Cargo.toml
 * agree. Tag, changelog and Android versionCode checks arrive in Phase 5.
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const read = (path: string) => readFileSync(`${root}${path}`, 'utf8')

const expected = read('VERSION').trim()
const cargoMatch = read('src-tauri/Cargo.toml').match(/^version\s*=\s*"([^"]+)"/m)
const found: Record<string, string | undefined> = {
  'package.json': JSON.parse(read('package.json')).version,
  'src-tauri/tauri.conf.json': JSON.parse(read('src-tauri/tauri.conf.json')).version,
  'src-tauri/Cargo.toml': cargoMatch?.[1],
}

const mismatches = Object.entries(found).filter(([, v]) => v !== expected)
for (const [file, v] of Object.entries(found)) {
  console.log(`${v === expected ? 'ok  ' : 'FAIL'} ${file}: ${v ?? '(missing)'}`)
}
if (mismatches.length) {
  console.error(`Version mismatch: VERSION is ${expected}`)
  process.exit(1)
}
console.log(`All version sources match ${expected}. (Tag/changelog/Android checks: Phase 5)`)
