"use client"
import Link from 'next/link'
import { useState, type CSSProperties } from 'react'
import { PRODUCT_CHIPS, type ChipId } from '@/lib/brand'
import Tabs from './Tabs'
import { StatusBadge, type BadgeTone } from './ui'

export const WHO = ['General Counsel', 'Compliance', 'Engineering', 'Executive', 'Care & Education', 'Individual & Family'] as const
export const NEED = ['Prove what happened', 'Stop it in-path', 'Gate the runtime', 'Above compliance', 'Protect devices', 'Care for the humans', 'Own your records'] as const

export interface ExplorerProduct {
  name: string
  chip: ChipId
  who: (typeof WHO)[number][]
  need: (typeof NEED)[number][]
  failure: string
  what: string
  status: string
  tone: BadgeTone
  page: string
  site?: string
}

function Chips<T extends string>({ label, items, value, onChange }: { label: string; items: readonly T[]; value: T | null; onChange: (v: T | null) => void }) {
  return (
    <div className="cg-filter" role="group" aria-label={label}>
      <span className="cg-filter-label">{label}</span>
      {items.map((i) => (
        <button key={i} type="button" className="cg-filter-chip" aria-pressed={value === i} onClick={() => onChange(value === i ? null : i)}>{i}</button>
      ))}
    </div>
  )
}

/** Deck E-3: filter by role and need; each card has WHY / WHAT / STATUS / GO DEEPER tabs. */
export default function PortfolioExplorer({ products }: { products: ExplorerProduct[] }) {
  const [who, setWho] = useState<(typeof WHO)[number] | null>(null)
  const [need, setNeed] = useState<(typeof NEED)[number] | null>(null)
  const shown = products.filter((p) => (!who || p.who.includes(who)) && (!need || p.need.includes(need)))
  return (
    <div className="cg-explorer">
      <Chips label="Who you are" items={WHO} value={who} onChange={setWho} />
      <Chips label="Need" items={NEED} value={need} onChange={setNeed} />
      <p className="cg-body-sm cg-explorer-count" aria-live="polite">
        Showing {shown.length} of {products.length}
        {(who || need) && <> · <button type="button" className="cg-link cg-explorer-reset" onClick={() => { setWho(null); setNeed(null) }}>Clear filters</button></>}
      </p>
      <div className="cg-products">
        {shown.map((p) => (
          <article key={p.name} className="cg-product" style={{ '--cg-chip': PRODUCT_CHIPS[p.chip].hex } as CSSProperties}>
            <span className="cg-chip" aria-hidden="true" />
            <h4 className="cg-product-name">{p.name}</h4>
            <Tabs
              small
              label={`${p.name} details`}
              tabs={[
                { id: 'why', label: 'Why', body: <p className="cg-body-md">{p.failure}</p> },
                { id: 'what', label: 'What', body: <p className="cg-body-md">{p.what}</p> },
                { id: 'status', label: 'Status', body: <StatusBadge label={p.status} tone={p.tone} /> },
                {
                  id: 'deeper',
                  label: 'Go Deeper',
                  body: (
                    <div className="cg-cta-row">
                      {p.site && <a href={p.site} className="cg-btn" target="_blank" rel="noopener">Visit the Site ↗</a>}
                      <Link href={p.page} className={p.site ? 'cg-btn-secondary' : 'cg-btn'}>Product Page</Link>
                    </div>
                  ),
                },
              ]}
            />
          </article>
        ))}
      </div>
    </div>
  )
}
