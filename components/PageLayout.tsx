import type { ReactNode } from 'react'
import Link from 'next/link'

interface Cta { label: string; href: string }

interface PageLayoutProps {
  children: ReactNode
  eyebrow?: string
  title: string
  /** H3 subhead under the rule. */
  subhead?: string
  /** Intro paragraph. */
  lead?: string
  ctas?: Cta[]
  secondaryCta?: Cta
  sidebar?: ReactNode
}

const isExternal = (href: string) => /^https?:\/\//.test(href)

function CtaLink({ cta, className }: { cta: Cta; className: string }) {
  if (isExternal(cta.href)) {
    return <a href={cta.href} className={className} target="_blank" rel="noopener">{cta.label}</a>
  }
  return <Link href={cta.href} className={className}>{cta.label}</Link>
}

/** Corporate page layout: centred above the fold, left-aligned 900px column below it. */
export default function PageLayout({ children, eyebrow, title, subhead, lead, ctas, secondaryCta, sidebar }: PageLayoutProps) {
  return (
    <main className="cg-main">
      <section className="cg-hero">
        {eyebrow && <p className="cg-eyebrow">{eyebrow}</p>}
        <h1 className="cg-header-xl">{title}</h1>
        <span className="cg-rule" aria-hidden="true" />
        {subhead && <h3 className="cg-subhead">{subhead}</h3>}
        {lead && <p className="cg-body-lg">{lead}</p>}
        {(ctas || secondaryCta) && (
          <div className="cg-cta-row">
            {ctas?.map((c) => <CtaLink key={c.label} cta={c} className="cg-btn" />)}
            {secondaryCta && <CtaLink cta={secondaryCta} className="cg-btn-secondary" />}
          </div>
        )}
      </section>
      {sidebar ? (
        <div className="cg-section-two-col">
          <div>{children}</div>
          <aside>{sidebar}</aside>
        </div>
      ) : (
        <div className="cg-section">{children}</div>
      )}
    </main>
  )
}
