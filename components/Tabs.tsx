"use client"
import { useId, useState, type ReactNode } from 'react'

/** Accessible tab switcher (arrow keys move between tabs). */
export default function Tabs({ tabs, label, small = false }: { tabs: { id: string; label: string; body: ReactNode }[]; label: string; small?: boolean }) {
  const [active, setActive] = useState(0)
  const base = useId()
  const move = (d: number) => setActive((a) => (a + d + tabs.length) % tabs.length)
  return (
    <div className="cg-tabset" data-small={small || undefined}>
      <div role="tablist" aria-label={label} className="cg-tabs" onKeyDown={(e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1) }}>
        {tabs.map((t, i) => (
          <button key={t.id} type="button" role="tab" id={`${base}-t-${i}`} aria-selected={i === active} aria-controls={`${base}-p-${i}`} tabIndex={i === active ? 0 : -1} className="cg-tab" onClick={() => setActive(i)}>
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.id} role="tabpanel" id={`${base}-p-${i}`} aria-labelledby={`${base}-t-${i}`} hidden={i !== active} className="cg-tabpanel">
          {t.body}
        </div>
      ))}
    </div>
  )
}
