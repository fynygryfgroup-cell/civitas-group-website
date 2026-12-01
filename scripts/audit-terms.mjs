// Repository-wide banned-term audit. Patterns are assembled from parts so this
// file does not match itself.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = process.argv[2] ?? process.cwd()
const SKIP = new Set(['node_modules', '.next', 'out', '.git', '.wrangler', 'package-lock.json', 'private'])
const j = (...p) => p.join('')

const RULES = [
  [j('sha', 'rd'), 'i'],
  [j('UD', 'BP'), 'i'],
  [j('Universal Digital ', 'Boundary Protocol'), 'i'],
  [j('FYN-', 'MRA'), 'i'],
  [j('FYN-', 'Citation'), 'i'],
  [j('TRIAD', '-OS'), 'i'],
  [j('CRPRT', '-OS'), 'i'],
  [j('PRSNL', '-OS'), 'i'],
  [j('CNNCT', '-OS'), 'i'],
  [j('NOV', 'TN'), 'i'],
  [j('\\bCLE', 'AR\\b'), ''],
  [j('\\bCAU', 'TION\\b'), ''],
  [j('\\bVE', 'TO\\b'), ''],
  [j('ita', 'lic'), 'i'],
  [j('font', '-style'), 'i'],
  [j('fontSt', 'yle'), ''],
  [j('Steven ', 'Antu'), 'i'],
].map(([src, flags]) => ({ src, re: new RegExp(src, flags) }))

const TEXT = /\.(tsx?|mjs|js|json|css|md|toml|html|txt|svg|xml)$|^_headers$|^\.gitignore$/

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue
    const p = join(dir, name)
    if (statSync(p).isDirectory()) yield* walk(p)
    else if (TEXT.test(name)) yield p
  }
}

let hits = 0
let files = 0
for (const file of walk(ROOT)) {
  files++
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    for (const { src, re } of RULES) {
      if (re.test(line)) {
        hits++
        console.log(`${relative(ROOT, file)}:${i + 1}  /${src}/  ${line.trim().slice(0, 140)}`)
      }
    }
  })
}
console.log(`\naudit:terms  ${files} files scanned, ${hits} hit(s)`)
process.exit(hits ? 1 : 0)
