import type { ReactNode } from 'react'
import Link from 'next/link'

export type BadgeTone = 'live' | 'launching' | 'development' | 'scheduled'

export function StatusBadge({ label, tone }: { label: string; tone: BadgeTone }) {
  return <span className="cg-badge" data-tone={tone}>{label}</span>
}

export interface Cta { label: string; href: string; secondary?: boolean }

const isExternal = (href: string) => /^https?:\/\//.test(href)

export function CtaRow({ ctas }: { ctas: Cta[] }) {
  return (
    <div className="cg-cta-row">
      {ctas.map((c, i) => {
        const cls = c.secondary || i > 0 ? 'cg-btn-secondary' : 'cg-btn'
        return isExternal(c.href) ? (
          <a key={c.label} href={c.href} className={cls} target="_blank" rel="noopener">{c.label}</a>
        ) : (
          <Link key={c.label} href={c.href} className={cls}>{c.label}</Link>
        )
      })}
    </div>
  )
}

/** "KEY: text" bullets render the key as a copper label above the text. */
const KEY = /^([A-Z0-9][A-Z0-9 &—–\-'’,.()/]+):\s+([\s\S]*)$/

export function Bullet({ text }: { text: string }) {
  const m = text.match(KEY)
  if (!m) return <li>{text}</li>
  return (
    <li>
      <span className="cg-key">{m[1]}</span>
      {m[2]}
    </li>
  )
}

export function Bullets({ items }: { items: string[] }) {
  return <ul className="cg-bullets">{items.map((b) => <Bullet key={b} text={b} />)}</ul>
}

export function Paras({ items }: { items: string[] }) {
  return <div className="cg-paras">{items.map((p) => <p key={p} className="cg-body-md">{p}</p>)}</div>
}

/** One page section inside the centred column; consecutive sections get a copper divider. */
export function Block({ id, eyebrow, title, tagline, children }: { id?: string; eyebrow?: string; title: string; tagline?: string; children?: ReactNode }) {
  return (
    <section id={id}>
      {eyebrow && <p className="cg-eyebrow">{eyebrow}</p>}
      <h2 className="cg-header-lg">{title}</h2>
      {tagline && <h4 className="cg-tagline">{tagline}</h4>}
      {children}
    </section>
  )
}

export function Grid({ items, cols = 2 }: { items: { code?: string; title: string; body?: string }[]; cols?: 1 | 2 | 3 }) {
  return (
    <ul className="cg-grid" data-cols={cols}>
      {items.map((i) => (
        <li key={i.title} className="cg-grid-item">
          {i.code && <span className="cg-entity-code">{i.code}</span>}
          <h3 className="cg-grid-title">{i.title}</h3>
          {i.body && <p className="cg-body-sm">{i.body}</p>}
        </li>
      ))}
    </ul>
  )
}
