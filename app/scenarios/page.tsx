import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import Link from 'next/link'
import ScenarioPlayer from '@/components/ScenarioPlayer'
import { SCENARIOS } from '@/lib/scenarios'
import { CtaRow } from '@/components/ui'

export const metadata: Metadata = { title: 'Scenarios' }

export default function ScenariosPage() {
  return (
    <PageLayout eyebrow="Proof & Scenarios" title="THREE NIGHTS." subhead="The same failure, with and without enforcement.">
      <section>
        <ScenarioPlayer scenarios={SCENARIOS} />
      </section>
      <section>
        <h2 className="cg-header-lg">Send the One That Matches Their Meeting</h2>
        <p className="cg-body-md">Every scenario here is a real failure pattern, not a hypothetical. Send the one that matches the meeting you are in.</p>
        <ul className="cg-scenario-links">
          {SCENARIOS.map((s) => (
            <li key={s.slug}>
              <Link href={`/scenarios/${s.slug}`} className="cg-link">{s.title}</Link>
              <p className="cg-body-sm">{s.share}</p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <CtaRow ctas={[{ label: 'Make This Your Organization’s Answer — Schedule an Exposure Audit', href: '/contact?route=advisory' }]} />
      </section>
    </PageLayout>
  )
}
