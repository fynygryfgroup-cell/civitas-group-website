import type { Metadata } from 'next'
import Link from 'next/link'
import PageLayout from '@/components/PageLayout'
import { Block, StatusBadge } from '@/components/ui'

export const metadata: Metadata = { title: 'Advisory' }

const ENGAGEMENTS = [
  { code: 'C-1', fees: ['$15,000', '$35,000'], terms: 'Fixed fee, two scope levels.' },
  { code: 'C-2', fees: ['$25,000 – $75,000', '+ $3,500/mo retainer'], terms: 'Fixed fee by scope, with an ongoing retainer.' },
  { code: 'C-3', fees: ['$20,000', '$45,000'], terms: 'Fixed fee, two scope levels.' },
  { code: 'C-4', fees: ['$7,500', '$15,000'], terms: 'Fixed fee, two scope levels.' },
  { code: 'C-5', fees: ['$2,500', '$10,000', '$25,000'], terms: 'Fixed fee, three scope levels.', badge: 'Q1 2027' },
]

export default function AdvisoryPage() {
  return (
    <PageLayout
      eyebrow="Advisory"
      title="Fixed-Fee Engagements"
      subhead="Five engagements, each priced before it begins. No hourly billing."
      ctas={[{ label: 'Request an Engagement', href: '/contact' }]}
    >
      <Block id="engagements" eyebrow="Executive Service Table" title="Engagements">
        <ul className="cg-kv md:hidden">
          {ENGAGEMENTS.map((e) => (
            <li key={e.code} className="space-y-2">
              <div className="flex items-center justify-between gap-4">
                <span className="cg-entity-code">{e.code}</span>
                <StatusBadge label={e.badge ?? 'Available'} tone={e.badge ? 'planned' : 'launch'} />
              </div>
              <p>{e.fees.join(' / ')}</p>
              <p className="cg-body-sm">{e.terms}</p>
            </li>
          ))}
        </ul>
        <table className="cg-table hidden md:table">
          <thead>
            <tr>
              <th>Engagement</th>
              <th>Fixed Fee</th>
              <th>Structure</th>
              <th>Availability</th>
            </tr>
          </thead>
          <tbody>
            {ENGAGEMENTS.map((e) => (
              <tr key={e.code}>
                <td>{e.code}</td>
                <td>{e.fees.join(' / ')}</td>
                <td>{e.terms}</td>
                <td><StatusBadge label={e.badge ?? 'Available'} tone={e.badge ? 'planned' : 'launch'} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Block>

      <Block id="scope" eyebrow="Scope" title="Engagement Scope" lead="Open an engagement to see its fee structure.">
        <div className="cg-details">
          {ENGAGEMENTS.map((e) => (
            <details key={e.code} className="group">
              <summary>
                <span className="flex items-center gap-6">
                  <span className="cg-entity-code">{e.code}</span>
                  <h4 className="text-white">{e.fees.join(' / ')}</h4>
                </span>
                <span className="cg-details-toggle" aria-hidden="true">
                  <span className="group-open:hidden">Expand +</span>
                  <span className="hidden group-open:inline">Close −</span>
                </span>
              </summary>
              <div className="cg-details-body">
                <ul className="cg-grid" data-cols={e.fees.length >= 3 ? 3 : 2}>
                  {e.fees.map((f, i) => (
                    <li key={f} className="cg-grid-item">
                      <span className="cg-field-label">{f.startsWith('+') ? 'Retainer' : `Level ${i + 1}`}</span>
                      <span className="text-white">{f.replace(/^\+ /, '')}</span>
                    </li>
                  ))}
                </ul>
                <p className="cg-body-sm mt-6">{e.terms} Deliverables and timeline are fixed in the engagement letter before work starts.</p>
                <Link href="/contact" className="cg-btn mt-6">Request {e.code}</Link>
              </div>
            </details>
          ))}
        </div>
      </Block>
    </PageLayout>
  )
}
