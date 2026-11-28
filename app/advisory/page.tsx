import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero, Section, SectionHeader, StatusBadge } from '@/components/ui'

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
    <>
      <PageHero
        eyebrow="Advisory"
        title="Fixed-Fee Engagements"
        subhead="Five engagements, each priced before it begins. No hourly billing."
      />

      <Section id="engagements">
        <SectionHeader eyebrow="Executive Service Table" title="Engagements" />
        <ul className="border border-hairline md:hidden">
          {ENGAGEMENTS.map((e) => (
            <li key={e.code} className="space-y-3 border-b border-hairline p-5 last:border-b-0">
              <div className="flex items-center justify-between gap-4">
                <span className="cg-label text-bronze">{e.code}</span>
                <StatusBadge label={e.badge ?? 'Available'} tone={e.badge ? 'planned' : 'launch'} />
              </div>
              <p>{e.fees.join(' / ')}</p>
              <p className="cg-body-muted">{e.terms}</p>
            </li>
          ))}
        </ul>
        <div className="hidden overflow-x-auto border border-hairline md:block">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="cg-label border-b border-hairline text-travertine">
                <th className="px-6 py-4">Engagement</th>
                <th className="px-6 py-4">Fixed Fee</th>
                <th className="px-6 py-4">Structure</th>
                <th className="px-6 py-4">Availability</th>
              </tr>
            </thead>
            <tbody>
              {ENGAGEMENTS.map((e) => (
                <tr key={e.code} className="border-b border-hairline last:border-b-0">
                  <td className="px-6 py-5"><span className="cg-label text-bronze">{e.code}</span></td>
                  <td className="px-6 py-5">{e.fees.join(' / ')}</td>
                  <td className="cg-body-muted px-6 py-5">{e.terms}</td>
                  <td className="px-6 py-5">
                    <StatusBadge label={e.badge ?? 'Available'} tone={e.badge ? 'planned' : 'launch'} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="scope">
        <SectionHeader eyebrow="Scope" title="Engagement Scope" lede="Open an engagement to see its fee structure." />
        <div className="border border-hairline">
          {ENGAGEMENTS.map((e) => (
            <details key={e.code} className="group border-b border-hairline last:border-b-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5">
                <span className="flex items-center gap-6">
                  <span className="cg-label text-bronze">{e.code}</span>
                  <h4>{e.fees.join(' / ')}</h4>
                </span>
                <span className="cg-label text-marble group-open:text-bronze" aria-hidden="true">
                  <span className="group-open:hidden">Expand +</span>
                  <span className="hidden group-open:inline">Close −</span>
                </span>
              </summary>
              <div className="border-t border-hairline px-6 py-6">
                <dl className="grid gap-4 md:grid-cols-3">
                  {e.fees.map((f, i) => (
                    <div key={f} className="border border-hairline p-4">
                      <dt className="cg-label text-travertine">{f.startsWith('+') ? 'Retainer' : `Level ${i + 1}`}</dt>
                      <dd className="mt-2">{f.replace(/^\+ /, '')}</dd>
                    </div>
                  ))}
                </dl>
                <p className="cg-body-muted mt-6">{e.terms} Deliverables and timeline are fixed in the engagement letter before work starts.</p>
                <Link href="/contact" className="cg-btn-ghost mt-6">Request {e.code} <span aria-hidden="true">→</span></Link>
              </div>
            </details>
          ))}
        </div>
      </Section>
    </>
  )
}
