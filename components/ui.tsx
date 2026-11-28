import type { ReactNode } from 'react'

export type BadgeTone = 'launch' | 'planned'

export function StatusBadge({ label, tone = 'launch' }: { label: string; tone?: BadgeTone }) {
  return <span className="cg-badge" data-tone={tone}>{label}</span>
}

/** One page section inside the 900px column; consecutive sections get a centred hairline. */
export function Block({ id, eyebrow, title, lead, children }: { id?: string; eyebrow?: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <section id={id}>
      {eyebrow && <p className="cg-eyebrow">{eyebrow}</p>}
      <h2 className="cg-header-lg">{title}</h2>
      {lead && <p className="cg-body-md">{lead}</p>}
      {children}
    </section>
  )
}

export function Grid({ items, cols = 2 }: { items: { code?: string; title: string; body?: string; badge?: ReactNode }[]; cols?: 2 | 3 }) {
  return (
    <ul className="cg-grid" data-cols={cols}>
      {items.map((i) => (
        <li key={i.title} className="cg-grid-item">
          {i.code && <span className="cg-entity-code">{i.code}</span>}
          {i.badge}
          <h3 className="cg-grid-title">{i.title}</h3>
          {i.body && <p className="cg-body-sm">{i.body}</p>}
        </li>
      ))}
    </ul>
  )
}
