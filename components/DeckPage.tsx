import PageLayout from './PageLayout'
import { Block, Bullets, CtaRow, Paras, StatusBadge, type BadgeTone, type Cta } from './ui'

export interface DeckSection { label: string; title: string; subhead: string; paras: string[]; bullets: string[] }
export interface DeckPageData {
  id: string
  route: string
  title: string
  subhead: string
  status: string
  failure: string
  lead: string[]
  sections: DeckSection[]
  sidebar: string[]
  faq: { q: string; a: string }[]
  ctas: string[]
}

const PILLAR: Record<string, { label: string; href: string }> = {
  portfolio: { label: 'Portfolio', href: '/portfolio' },
  industries: { label: 'Industries', href: '/industries' },
  advisory: { label: 'Advisory', href: '/advisory' },
  governance: { label: 'Governance & Trust', href: '/governance' },
}

export function statusTone(status: string): BadgeTone {
  const s = status.toUpperCase()
  if (s.startsWith('LIVE')) return 'live'
  if (s.startsWith('LAUNCHING')) return 'launching'
  if (s.startsWith('SCHEDULED')) return 'scheduled'
  return 'development'
}

/** Maps a deck CTA line to its destination. External product sites only where the site is live. */
export function ctaFor(text: string, route = ''): Cta {
  const label = text.replace(/\s*\((?:exfct|regregistry|civitasheart)\.com\)\s*/i, ' ').replace(/\s*↗\s*/, '').trim()
  const t = text.toUpperCase()
  if (t.includes('EXFCT.COM')) return { label: `${label} ↗`, href: 'https://exfct.com' }
  if (t.includes('REGREGISTRY.COM')) return { label: `${label} ↗`, href: 'https://regregistry.com' }
  if (t.includes('CIVITASHEART.COM')) return { label: `${label} ↗`, href: 'https://civitasheart.com' }
  if (t.includes('EXECUTIVE BRIEFING') && !t.includes('CALL')) return { label, href: '/advisory/executive-briefings' }
  if (t.includes('LEARN THE PREMISE')) return { label, href: '/portfolio/exfct' }
  if (/PUBLIC.SECTOR|AGENCY/.test(t) || route.includes('public-sector')) return { label, href: '/contact?route=public-sector#start-inquiry' }
  if (/LICENS|DESIGN-PARTNER|INTEGRATION|ENTERPRISE/.test(t)) return { label, href: '/contact?route=enterprise#start-inquiry' }
  return { label, href: '/contact?route=advisory#start-inquiry' }
}

function Sidebar({ items }: { items: string[] }) {
  return (
    <dl className="cg-facts">
      {items.map((i) => {
        const k = i.indexOf(': ')
        return (
          <div key={i}>
            <dt>{k > 0 ? i.slice(0, k) : ''}</dt>
            <dd>{k > 0 ? i.slice(k + 2) : i}</dd>
          </div>
        )
      })}
    </dl>
  )
}

export default function DeckPage({ page }: { page: DeckPageData }) {
  const pillar = PILLAR[page.route.split('/')[1]]
  const ctas = page.ctas.map((c) => ctaFor(c, page.route))
  const priced = page.route.startsWith('/advisory/') ? [{ label: 'Price This Engagement', href: `/advisory/pricing?offering=${page.route.split('/')[2]}`, secondary: true }] : []
  return (
    <PageLayout
      eyebrow={pillar?.label}
      title={page.title}
      subhead={page.subhead}
      lead={page.lead}
      sidebar={page.sidebar.length ? <div className="cg-sticky"><Sidebar items={page.sidebar} /><CtaRow ctas={[...ctas.slice(0, 1), ...priced]} /></div> : undefined}
    >
      {(page.status || page.failure) && (
        <section>
          {page.status && <div className="cg-badges"><StatusBadge label={page.status} tone={statusTone(page.status)} /></div>}
          {page.failure && <p className="cg-failure"><span className="cg-key">Failure mode it answers</span>{page.failure}</p>}
        </section>
      )}
      {page.sections.map((s, i) => (
        <Block key={`${s.label}-${i}`} title={s.title || s.label} tagline={s.subhead || undefined}>
          {s.paras.length > 0 && <Paras items={s.paras} />}
          {s.bullets.length > 0 && <Bullets items={s.bullets} />}
          {s.label === 'FAQ' && (
            <div className="cg-details">
              {page.faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p className="cg-body-md">{f.a}</p>
                </details>
              ))}
            </div>
          )}
        </Block>
      ))}
      {page.faq.length > 0 && !page.sections.some((s) => s.label === 'FAQ') && (
        <Block title="Straight Answers">
          <div className="cg-details">
            {page.faq.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p className="cg-body-md">{f.a}</p></details>
            ))}
          </div>
        </Block>
      )}
      {(ctas.length > 0 || pillar) && (
        <section>
          {ctas.length > 0 && <CtaRow ctas={[...ctas, ...priced]} />}
          {pillar && <p className="cg-body-md cg-backlink"><a href={pillar.href}>Back to {pillar.label}</a></p>}
        </section>
      )}
    </PageLayout>
  )
}
