import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import { Block, Grid } from '@/components/ui'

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

export default function GovernancePage() {
  return (
    <PageLayout
      eyebrow="Governance"
      title="Structure Before Scale."
      subhead="Two sister entities, independent oversight and records that can be proven."
    >
      <Block id="structure" eyebrow="Two-Entity Structure" title="Sister Entities">
        <Grid items={STRUCTURE} />
        <div className="mt-px">
          <Grid items={OVERSIGHT} cols={3} />
        </div>
      </Block>
      <Block id="records" eyebrow="Evidence" title="Records & Posture">
        <Grid items={RECORDS} />
      </Block>
      <Block
        id="alignment"
        eyebrow="Framework Alignment"
        title="Aligned With"
        lead="The architecture is designed to align with these frameworks. Alignment is not a certification."
      >
        <Grid items={ALIGNMENT.map((a) => ({ title: a }))} cols={3} />
      </Block>
      <Block id="covenants" eyebrow="Continuity" title="Covenants & Succession">
        <Grid items={COVENANTS} />
      </Block>
    </PageLayout>
  )
}
