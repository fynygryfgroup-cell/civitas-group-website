import type { ReactNode } from 'react'

export function Section({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`cg-section ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  )
}

export function SectionHeader({ eyebrow, title, lede }: { eyebrow?: string; title: string; lede?: ReactNode }) {
  return (
    <header className="mb-12 max-w-3xl">
      {eyebrow && <p className="cg-eyebrow mb-4">{eyebrow}</p>}
      <h2>{title}</h2>
      <div className="cg-rule mt-6" />
      {lede && <p className="cg-body-muted mt-6">{lede}</p>}
    </header>
  )
}

export function PageHero({ eyebrow, title, subhead, children }: { eyebrow: string; title: string; subhead?: string; children?: ReactNode }) {
  return (
    <section className="cg-section">
      <div className="mx-auto max-w-6xl">
        <p className="cg-eyebrow mb-6">{eyebrow}</p>
        <h1 className="max-w-4xl">{title}</h1>
        <div className="cg-rule mt-8" />
        {subhead && <h3 className="mt-8 max-w-3xl text-marble-light">{subhead}</h3>}
        {children}
      </div>
    </section>
  )
}

export type BadgeTone = 'launch' | 'planned' | 'active'

export function StatusBadge({ label, tone = 'launch' }: { label: string; tone?: BadgeTone }) {
  const tones: Record<BadgeTone, string> = {
    launch: 'border-bronze text-bronze',
    planned: 'border-marble text-marble-light',
    active: 'border-bronze bg-bronze text-void',
  }
  return <span className={`cg-label inline-block border px-3 py-1 ${tones[tone]}`}>{label}</span>
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`border border-hairline p-6 lg:p-8 ${className}`}>{children}</div>
}
