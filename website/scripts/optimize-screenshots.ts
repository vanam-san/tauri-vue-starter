/**
 * Converts test-results/screenshots/**.png to small WebP files in doc/screenshots/, which the
 * README and this site share. A test keeps every file under the same limit.
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import sharp from 'sharp'

const MAX_BYTES = 100 * 1024
const root = join(import.meta.dir, '..', '..')
const from = join(root, 'test-results', 'screenshots')
if (!existsSync(from)) throw new Error('No test-results/screenshots/; run `bun run screenshots` in the project root first')

let total = 0
const files = [...new Bun.Glob('**/*.png').scanSync(from)].map((f) => f.replaceAll('\\', '/')).sort()
for (const file of files) {
  // Phones have three pixels per point and are shown small, so half the width is plenty.
  const image = sharp(join(from, file)).resize({ width: file.startsWith('android/') ? 540 : 1440, withoutEnlargement: true })
  let output: Buffer | undefined
  for (const quality of [88, 80, 72]) {
    output = await image.clone().webp({ quality, effort: 6, smartSubsample: true }).toBuffer()
    if (output.length <= MAX_BYTES) break
  }
  if (!output || output.length > MAX_BYTES) throw new Error(`${file} is still over 100 KB; crop it or show less`)
  const target = join(root, 'doc', 'screenshots', file.replace(/\.png$/, '.webp'))
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, output)
  total += output.length
  console.log(`${(output.length / 1024).toFixed(0).padStart(4)} KB  ${file.replace(/\.png$/, '.webp')}`)
}
console.log(`${files.length} files, ${(total / 1024).toFixed(0)} KB in total`)
