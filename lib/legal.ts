import fs from 'node:fs'
import path from 'node:path'


export type LegalBlock =
  | { type: 'h2' | 'h3'; text: string; id: string }
  | { type: 'p' | 'meta'; text: string }
  | { type: 'ul' | 'toc'; items: string[] }
  | { type: 'table'; rows: string[][] }

export const anchor = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// Language-picker residue left at the end of exported templates.
const LANG = /^(EN|DE|ES|FR|IT|EL|NL|DA|FI|NO|SV|PT|HU|PL|PT-BR)$/
const loose = (s: string) => s.replace(/[^A-Za-z0-9]/g, '').toUpperCase()
const squash = (s: string) => s.replace(/\s+/g, ' ')
const BULLET = /^\s*(?:●|•|⚬|\*|-)\s+/
// A company name on its own line (an address block) is not a heading.
const isCapsHeading = (s: string) => s.length <= 140 && /[A-Z]{2}/.test(s) && !/[a-z]/.test(s) && !/,\s*(LLC|INC)\.?$/.test(s)

/** Parses a Brand Center legal master from `content/legal/<file>`. */
export function readLegalDoc(file: string): LegalBlock[] {
  const raw = fs.readFileSync(path.join(process.cwd(), 'content/legal', file), 'utf8')
  const lines = raw.split('\n').map((l) => l.replace(/\s+$/, ''))
  while (lines.length && (lines[lines.length - 1] === '' || LANG.test(lines[lines.length - 1]))) lines.pop()
  while (lines.length && lines[0].trim() === '') lines.shift()
  const title = lines.shift()?.trim() // rendered by the page

  const blocks: LegalBlock[] = []
  const last = () => blocks[blocks.length - 1]
  let toc: string[] | null = null

  for (const line of lines) {
    const text = line.trim()
    // Editorial notes and a repeated title are template scaffolding, not policy text.
    if (loose(text) === loose(title ?? '') || /^target route:/i.test(text)) continue
    if (!text) {
      // A blank line may sit between the TOC heading and its first entry.
      if (!toc || toc.length) toc = null
      continue
    }
    // The TOC ends where its first entry reappears as the first section heading.
    if (toc && (!toc.length || squash(text) !== squash(toc[0]))) {
      toc.push(text)
      continue
    }
    toc = null
    const md = /^(#{1,3})\s+(.*)$/.exec(text)
    if (md) {
      const t = md[2].trim()
      blocks.push({ type: md[1].length === 3 ? 'h3' : 'h2', text: t, id: anchor(t) })
    } else if (/^\**(last updated|version [\d.]+ \|)/i.test(text)) {
      blocks.push({ type: 'meta', text: text.replace(/\*\*/g, '') })
    } else if (text === 'TABLE OF CONTENTS') {
      blocks.push({ type: 'h2', text, id: anchor(text) })
      toc = []
      blocks.push({ type: 'toc', items: toc })
    } else if (line.includes('\t')) {
      const row = line.split('\t').map((c) => c.trim())
      const prev = last()
      if (prev?.type === 'table') prev.rows.push(row)
      else blocks.push({ type: 'table', rows: [row] })
    } else if (BULLET.test(line)) {
      const item = line.replace(BULLET, '').trim()
      const prev = last()
      if (prev?.type === 'ul') prev.items.push(item)
      else blocks.push({ type: 'ul', items: [item] })
    } else if (isCapsHeading(text)) {
      blocks.push({ type: 'h2', text, id: anchor(text) })
    } else {
      blocks.push({ type: 'p', text })
    }
  }
  return blocks
}
