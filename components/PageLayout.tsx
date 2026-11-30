import type { ReactNode } from 'react'
import Link from 'next/link'
import InquiryForm from './InquiryForm'

interface Cta { label: string; href: string }

interface PageLayoutProps {
  children: ReactNode
  eyebrow?: string
  title: string
  /** H3 subhead under the rule. */
  subhead?: string
  /** Intro paragraphs. */
  lead?: string | string[]
  ctas?: Cta[]
  secondaryCta?: Cta
  sidebar?: ReactNode
  /** Inquiry form closing every public page; Contact renders its own. */
  inquiryBand?: boolean
}

const isExternal = (href: string) => /^https?:\/\//.test(href)

function CtaLink({ cta, className }: { cta: Cta; className: string }) {
  if (isExternal(cta.href)) {
    return <a href={cta.href} className={className} target="_blank" rel="noopener">{cta.label}</a>
  }
  return <Link href={cta.href} className={className}>{cta.label}</Link>
}

/** Corporate page layout: centred above the fold, left-aligned 900px column below it. */
export default function PageLayout({ children, eyebrow, title, subhead, lead, ctas, secondaryCta, sidebar, inquiryBand = true }: PageLayoutProps) {
  return (
    <main className="cg-main">
      <section className="cg-hero">
        {eyebrow && <p className="cg-eyebrow">{eyebrow}</p>}
        <h1 className="cg-header-xl">{title}</h1>
        <span className="cg-rule" aria-hidden="true" />
        {subhead && <h3 className="cg-subhead">{subhead}</h3>}
        {lead && (Array.isArray(lead) ? lead : [lead]).map((p) => <p key={p} className="cg-body-lg">{p}</p>)}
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
      {inquiryBand && (
        <div className="cg-section cg-inquiry-band">
          <section id="start-inquiry">
            <p className="cg-eyebrow">The Small Step</p>
            <h2 className="cg-header-lg">Start an Inquiry</h2>
            <p className="cg-body-md">Expected response: one business day.</p>
            <InquiryForm />
          </section>
        </div>
      )}
    </main>
  )
}
