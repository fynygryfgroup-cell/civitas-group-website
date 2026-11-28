import type { Metadata } from 'next'
import { Card, PageHero, Section, SectionHeader } from '@/components/ui'

export const metadata: Metadata = { title: 'Governance' }

const STRUCTURE = [
  { title: 'CIVITAS GROUP LLC', body: 'The operating company. It builds and sells the portfolio and funds Civitas Heart.' },
  { title: 'Civitas Heart', body: 'The sister entity. It is funded by CIVITAS GROUP and held separately from it.' },
]

const OVERSIGHT = [
  { title: 'CATALYST', body: 'The CATALYST Council ratifies changes to the governing framework.' },
  { title: 'LP Oversight & Veto', body: 'Limited partners oversee the company and hold a special ethical veto over decisions that breach the covenants.' },
  { title: 'Custodial-Liability Separation', body: 'Custody of customer evidence is kept apart from the operating company, so custodial liability does not pass between entities.' },
]

const RECORDS = [
  { title: 'SHA-Signed, 1,095-Day Records', body: 'Every record is SHA-signed and retained for 1,095 days.' },
  { title: 'Fail-Closed Posture', body: 'If enforcement cannot reach a decision, the action does not run. Silence is never treated as approval.' },
]

const ALIGNMENT = ['NIST AI RMF', 'ISO/IEC 42001', 'HIPAA']

const COVENANTS = [
  { title: 'Cooperative Covenants', body: 'The entities operate under shared covenants that bind each of them to the commitments on this site.' },
  { title: 'Succession Rule', body: 'A written succession rule decides who holds authority if an executive position falls vacant, so accountability never lapses.' },
]

function Grid({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <Card key={i.title}>
          <h4>{i.title}</h4>
          <p className="cg-body-muted mt-3">{i.body}</p>
        </Card>
      ))}
    </div>
  )
}

export default function GovernancePage() {
  return (
    <>
      <PageHero
        eyebrow="Governance"
        title="Structure Before Scale."
        subhead="Two sister entities, independent oversight and records that can be proven."
      />
      <Section id="structure">
        <SectionHeader eyebrow="Two-Entity Structure" title="Sister Entities" />
        <Grid items={STRUCTURE} />
        <div className="mt-12">
          <Grid items={OVERSIGHT} />
        </div>
      </Section>
      <Section id="records">
        <SectionHeader eyebrow="Evidence" title="Records & Posture" />
        <Grid items={RECORDS} />
      </Section>
      <Section id="alignment">
        <SectionHeader eyebrow="Framework Alignment" title="Aligned With" lede="The architecture is designed to align with these frameworks. Alignment is not a certification." />
        <div className="grid gap-px border border-hairline bg-hairline md:grid-cols-3">
          {ALIGNMENT.map((a) => (
            <div key={a} className="bg-void p-8">
              <h3>{a}</h3>
            </div>
          ))}
        </div>
      </Section>
      <Section id="covenants">
        <SectionHeader eyebrow="Continuity" title="Covenants & Succession" />
        <Grid items={COVENANTS} />
      </Section>
    </>
  )
}
