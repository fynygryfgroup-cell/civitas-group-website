import type { Metadata } from 'next'
import { Card, PageHero, Section, SectionHeader, StatusBadge, type BadgeTone } from '@/components/ui'

export const metadata: Metadata = { title: 'Portfolio' }

const LAUNCH = 'Launching Nov 30 – Dec 4, 2026'
const Q1 = 'Q1 2027'

interface Product {
  name: string
  badge: string
  tone: BadgeTone
  body: string
  points: string[]
}

const BANDS: { id: string; band: string; title: string; products: Product[] }[] = [
  {
    id: 'enterprise-ai-governance',
    band: 'Band 01',
    title: 'Enterprise AI Governance',
    products: [
      {
        name: 'RTFCT',
        badge: LAUNCH,
        tone: 'launch',
        body: 'Structural compliance for production AI, sold in three products and five tiers from Emergent to Sovereign.',
        points: [
          'RECORD: tamper-evident evidence of every AI interaction.',
          'CLEARANCE: inference-time policy enforcement.',
          'TRIBUNAL: agent-runtime governance, from the Firm tier at $3,500–$5,000/mo and above.',
          'Tiers: Emergent, Practice, Firm, Enterprise, Sovereign.',
        ],
      },
      {
        name: 'Regulation Registry',
        badge: LAUNCH,
        tone: 'launch',
        body: 'A machine-readable rulebase of law and guidance. Each check returns pass, flag or block against the cited clause.',
        points: ['STANDARD: the maintained registry rulebase.', 'HYBRID: the registry plus organisation-specific rules.', 'BYOP: bring your own policy.'],
      },
      {
        name: 'CIVITAS HEART',
        badge: LAUNCH,
        tone: 'launch',
        body: 'Ethical evaluation of AI behaviour across seven dimensions.',
        points: ['Outcomes: allow, alert, hold, block.', 'A hold routes to a named human reviewer.'],
      },
    ],
  },
  {
    id: 'device-human-boundaries',
    band: 'Band 02',
    title: 'Device & Human Boundaries',
    products: [
      {
        name: 'COMPASS',
        badge: LAUNCH,
        tone: 'launch',
        body: 'A device-level boundary product: it sets what a device may do and keeps it there.',
        points: [],
      },
      {
        name: 'SANA',
        badge: Q1,
        tone: 'planned',
        body: 'Non-technical education for business teams on working inside AI boundaries.',
        points: [],
      },
    ],
  },
  {
    id: 'personal-sovereignty',
    band: 'Band 03',
    title: 'Personal Sovereignty',
    products: [
      { name: 'Health Sovereign', badge: Q1, tone: 'planned', body: 'Medical record ownership and portability.', points: [] },
      { name: 'LifeBook In Action', badge: Q1, tone: 'planned', body: 'A personal life record kept under its owner’s control.', points: [] },
    ],
  },
]

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Three Bands. One Architecture."
        subhead="From enterprise AI enforcement to the boundaries of a single device and the records of a single life."
      />
      {BANDS.map((band) => (
        <Section key={band.id} id={band.id}>
          <SectionHeader eyebrow={band.band} title={band.title} />
          <div className="grid gap-6 lg:grid-cols-3">
            {band.products.map((p) => (
              <Card key={p.name} className="flex flex-col">
                <StatusBadge label={p.badge} tone={p.tone} />
                <h3 className="mt-6">{p.name}</h3>
                <p className="cg-body-muted mt-3">{p.body}</p>
                {p.points.length > 0 && (
                  <ul className="mt-6 space-y-3 border-t border-hairline pt-6">
                    {p.points.map((pt) => (
                      <li key={pt} className="cg-body-muted flex gap-3">
                        <span className="mt-[0.7em] h-px w-3 shrink-0 bg-bronze" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            ))}
          </div>
        </Section>
      ))}
    </>
  )
}
