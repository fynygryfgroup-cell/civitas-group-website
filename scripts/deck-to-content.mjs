// Parses the private copy deck (content/private/copy-deck.md, gitignored) into content/pages/*.json and content/deck-extras.json.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'

const deck = readFileSync(new URL('../content/private/copy-deck.md', import.meta.url), 'utf8').replace(/&amp;/g, '&')
const lines = deck.split('\n')
const SKIP_SECTION = /^(CROSS-|PATTERN|SCORING|COPY — THE SHARE|LIBRARY PAGE)/
const clean = (s) => s.replace(/\s*\(Claim guardrails:[^)]*\)/g, '').replace(/\\`\\`\\`\s*/g, '').replace(/\s+$/g, '').replace(/^\s+/, '')

function chunk(start) {
  const out = []
  for (let i = start + 1; i < lines.length && !/^## /.test(lines[i]); i++) out.push(lines[i])
  return out
}

function parsePage(body) {
  const page = { title: '', subhead: '', status: '', failure: '', lead: [], sections: [], sidebar: [], faq: [], ctas: [] }
  let label = null
  let sec = null
  let started = false
  let skip = false
  for (const raw of body) {
    const line = clean(raw)
    if (!line || line === '---') continue
    const m = line.match(/^\[(.+)\]$/)
    if (m) {
      started = true
      label = m[1].split(' — ')[0].split(',')[0].trim()
      skip = SKIP_SECTION.test(m[1])
      sec = null
      continue
    }
    if (!started || skip) continue
    if (label === 'HERO') {
      if (line.startsWith('H1:')) page.title = line.slice(3).trim()
      else if (line.startsWith('H3:')) page.subhead = line.slice(3).trim()
      else if (line.startsWith('Status:')) page.status = line.slice(7).trim()
      else if (/^Failure mode it answers:/.test(line)) page.failure = line.replace(/^Failure mode it answers:\s*/, '')
      else if (line !== 'Body:') page.lead.push(line.replace(/^Body:\s*/, ''))
      continue
    }
    if (/^Failure mode it answers:/.test(line)) { page.failure = line.replace(/^Failure mode it answers:\s*/, ''); continue }
    if (/^Status:/.test(line) && !sec) { page.status = line.slice(7).trim(); continue }
    if (label === 'SIDEBAR') { if (line.startsWith('⚬')) page.sidebar.push(line.slice(1).trim()); continue }
    if ((label === 'CTA' || label === 'FINAL CTA') && line.startsWith('⚬')) { page.ctas.push(line.slice(1).trim().replace(/^CTA:\s*/, '')); continue }
    if (label === 'FAQ' && line.startsWith('⚬')) {
      const t = line.slice(1).trim(); const k = t.indexOf('? ')
      page.faq.push(k > 0 ? { q: t.slice(0, k + 1), a: t.slice(k + 2) } : { q: t, a: '' })
      continue
    }
    if (!sec || line.startsWith('H2:')) {
      sec = { label, title: '', subhead: '', paras: [], bullets: [] }
      page.sections.push(sec)
    }
    if (line.startsWith('H2:')) sec.title = line.slice(3).trim()
    else if (line.startsWith('H3:')) sec.subhead = line.slice(3).trim()
    else if (line.startsWith('⚬')) sec.bullets.push(line.slice(1).trim())
    else if (line === 'Body:') continue
    else sec.paras.push(line.replace(/^Body:\s*/, ''))
  }
  page.sections = page.sections.filter((s) => s.title || s.paras.length || s.bullets.length)
  return page
}

mkdirSync(new URL('../content/pages/', import.meta.url), { recursive: true })
const routes = []
lines.forEach((l, i) => {
  const m = l.match(/^## B(\d+[AB]?\.\d+): (\/[A-Z0-9/-]+)/)
  if (!m) return
  const route = m[2].toLowerCase()
  if (route.startsWith('/scenarios')) return
  const page = { id: `B${m[1]}`, route, ...parsePage(chunk(i)) }
  writeFileSync(new URL(`../content/pages/${route.slice(1).replace(/\//g, '--')}.json`, import.meta.url), JSON.stringify(page, null, 2) + '\n')
  routes.push(`${page.id} ${route} sections=${page.sections.length} sidebar=${page.sidebar.length} faq=${page.faq.length} ctas=${page.ctas.length} title=${page.title.slice(0, 40)}`)
})

// Extras: flagship band (B1.1), footer popups (F-3), scenario share lines (B5.1), self-assessment (B6).
const at = (re) => lines.findIndex((l) => re.test(l))
const flag = parsePage(['[HERO]', ...chunk(at(/^## B1\.1:/)).slice(chunk(at(/^## B1\.1:/)).findIndex((l) => /^H2: THE FLAGSHIP/.test(l)))])
const popups = []
chunk(at(/^## SECTION F:/)).forEach((l, i, arr) => {
  const m = l.match(/^POPUP — (.+) \(Status: (.+)\)$/)
  if (m) popups.push({ name: m[1], status: m[2], body: clean(arr[i + 1]) })
})
const share = {}
chunk(at(/^## B5\.1:/)).forEach((l) => { const m = clean(l).match(/^⚬ ([A-Z ]+): (.+Same system, same evening, different world\.)$/); if (m) share[m[1]] = m[2] })
const b6 = chunk(at(/^## PAGE COPY V2 — BATCH 6/))
const assess = { hero: parsePage(b6.slice(0, b6.findIndex((l) => /^\[THE TEN/.test(l)))), questions: [], bands: [], outcomes: [], scoring: '' }
let cur = null
for (const raw of b6) {
  const l = clean(raw)
  const q = l.match(/^Q(\d+) — ([^.]+)\. (.+\?) (.+)$/)
  if (q) assess.questions.push({ n: +q[1], key: q[2], text: q[3], options: q[4].split(' / ').map((o) => o.trim()) })
  if (/^Exposure points:/.test(l)) assess.scoring = l
  const b = l.match(/^⚬ (BOUNDED|EXPOSED|CRITICAL) \((\d+)–(\d+)\): (.+)$/)
  if (b) assess.bands.push({ band: b[1], min: +b[2], max: +b[3], text: b[4] })
  const o = l.match(/^\[OUTCOME PAGE — (\w+) ROUTE\]$/)
  if (o) { cur = { band: o[1], title: '', body: [], next: '' }; assess.outcomes.push(cur); continue }
  if (/^\[/.test(l)) cur = null
  if (cur && l) {
    if (l.startsWith('H1:')) cur.title = l.slice(3).trim()
    else if (l.startsWith('⚬ NEXT STEP:')) cur.next = l.replace('⚬ NEXT STEP:', '').trim()
    else if (l !== 'Body:' && l !== '---') cur.body.push(l.replace(/^Body:\s*/, ''))
  }
}
writeFileSync(new URL('../content/deck-extras.json', import.meta.url), JSON.stringify({ flagship: flag, popups, share, assess }, null, 2) + '\n')
console.log(routes.join('\n'))
console.log('popups', popups.map((p) => p.name).join(', '), '| share', Object.keys(share).join(', '), '| questions', assess.questions.length, assess.questions.map((q) => q.options.length).join(''), '| bands', assess.bands.length, '| outcomes', assess.outcomes.map((o) => o.title.slice(0, 20) + ':' + o.next).join(' ; '), '| flagship', flag.sections.length, flag.ctas)
console.log('scoring', assess.scoring)
