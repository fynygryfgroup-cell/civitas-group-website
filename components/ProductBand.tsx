"use client"
import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { PRODUCT_CHIPS } from '@/lib/brand'
import { PRODUCT_FAMILY } from '@/lib/products'
import { StatusBadge } from './ui'
import { statusTone } from './DeckPage'

/** Deck Section F: the product family directory above the wordmark band. */
export default function ProductBand() {
  const [open, setOpen] = useState<string | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    const onDown = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(null)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
    }
  }, [open])

  return (
    <nav className="cg-family" aria-label="Product family" ref={ref}>
      <p className="cg-eyebrow">The Product Family</p>
      <ul className="cg-family-list">
        {PRODUCT_FAMILY.map((p) => {
          const style = { '--cg-chip': PRODUCT_CHIPS[p.chip].hex } as CSSProperties
          const id = `family-${p.chip}`
          if (p.site) {
            return (
              <li key={p.name} style={style}>
                <a className="cg-family-item" href={p.site} target="_blank" rel="noopener">
                  <span className="cg-chip" aria-hidden="true" />
                  {p.name} <span aria-hidden="true">↗</span>
                </a>
              </li>
            )
          }
          const isOpen = open === p.name
          return (
            <li key={p.name} style={style} className="cg-family-popup-host">
              <button type="button" className="cg-family-item" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? null : p.name)}>
                <span className="cg-chip" aria-hidden="true" />
                {p.name}
                <StatusBadge label={p.status} tone={statusTone(p.status)} />
              </button>
              <div id={id} role="region" aria-label={`${p.name} preview`} className="cg-family-card" hidden={!isOpen}>
                <p className="cg-family-name">{p.name}</p>
                <p className="cg-family-failure">{p.failure}</p>
                <p className="cg-body-sm">{p.body}</p>
                <div className="cg-family-card-foot">
                  <StatusBadge label={p.status} tone={statusTone(p.status)} />
                  <Link href={p.page} className="cg-link" onClick={() => setOpen(null)}>Product page</Link>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
