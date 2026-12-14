/**
 * Version management entry point (`bun run version:*`).
 *
 * Phase 1 implements `show` only. Bumping and synchronising package.json,
 * tauri.conf.json, Cargo.toml and Android versionCode is Phase 5 work; until
 * then the bump commands fail loudly instead of pretending to succeed.
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const command = process.argv[2] ?? 'show'
const version = readFileSync(`${root}VERSION`, 'utf8').trim()

if (command === 'show') {
  console.log(version)
} else if (['patch', 'minor', 'major'].includes(command)) {
  console.error(`version:${command} is not implemented yet (scheduled for Phase 5). Current version: ${version}`)
  process.exit(2)
} else {
  console.error(`Unknown command "${command}". Use: show | patch | minor | major`)
  process.exit(1)
}
