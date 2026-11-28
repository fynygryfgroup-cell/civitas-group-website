// Font and chrome audit over source and, when present, the built CSS in out/.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = process.cwd()
const SRC_DIRS = ['app', 'components', 'lib']
const SKIP = new Set(['node_modules', '.next', '.git'])

function* walk(dir, ext) {
  if (!existsSync(dir)) return
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue
    const p = join(dir, name)
    if (statSync(p).isDirectory()) yield* walk(p, ext)
    else if (ext.test(name)) yield p
  }
}

const problems = []
const flag = (file, msg) => problems.push(`${relative(ROOT, file)}  ${msg}`)

const SRC_RULES = [
  [/\bfont-(medium|semibold|bold|extrabold|black)\b/, 'Tailwind weight class above 400'],
  [/font-weight\s*:\s*(5|6|7|8|9)00|font-weight\s*:\s*bold/i, 'CSS weight above 400'],
  [/fontWeight\s*:\s*['"]?(5|6|7|8|9)00/, 'inline weight above 400'],
  [/\brounded(-[a-z0-9]+)?\b/, 'border radius'],
  [/\bshadow(-[a-z0-9]+)?\b|box-shadow\s*:\s*(?!none)/, 'shadow'],
  [/Times New Roman|Hanken|Courier/i, 'banned typeface'],
]

for (const dir of SRC_DIRS) {
  for (const file of walk(join(ROOT, dir), /\.(tsx?|css)$/)) {
    readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
      for (const [re, msg] of SRC_RULES) if (re.test(line)) flag(`${file}:${i + 1}`, `${msg}: ${line.trim().slice(0, 120)}`)
    })
  }
}

const layout = readFileSync(join(ROOT, 'app/layout.tsx'), 'utf8')
const weights = [...(layout.match(/weight:\s*\[([^\]]*)\]/)?.[1] ?? '').matchAll(/'(\d+)'/g)].map((m) => Number(m[1]))
if (!weights.length || weights.some((w) => w > 400)) flag('app/layout.tsx', `next/font weights ${weights.join(',')}`)

let builtCss = 0
for (const file of walk(join(ROOT, 'out'), /\.css$/)) {
  builtCss++
  const css = readFileSync(file, 'utf8')
  for (const m of css.matchAll(/font-weight:\s*([^;}]+)/g)) {
    const v = m[1].trim()
    const n = Number(v.split(/\s+/).pop())
    if (v === 'bold' || v === 'bolder' || (Number.isFinite(n) && n > 400)) flag(file, `built font-weight: ${v}`)
  }
  for (const m of css.matchAll(/font-family:\s*([^;}]+)/g)) {
    if (!/montserrat|inherit/i.test(m[1])) flag(file, `built font-family: ${m[1].trim().slice(0, 80)}`)
  }
}

problems.forEach((p) => console.log(p))
console.log(`\naudit:ui  next/font weights [${weights.join(', ')}], ${builtCss} built CSS file(s), ${problems.length} problem(s)`)
process.exit(problems.length ? 1 : 0)
