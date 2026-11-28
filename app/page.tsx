import Link from 'next/link'
import PageLayout from '@/components/PageLayout'
import { Block, Grid } from '@/components/ui'
import { RTFCT_URL } from '@/lib/brand'

const COMMITMENTS = [
  {
    code: '01',
    title: 'Enforcement Before Execution',
    body: 'Policy is evaluated before an AI action runs, not reconstructed after it. Every request receives an outcome (allow, alert, hold or block) before it reaches production.',
  },
  {
    code: '02',
    title: 'Zero-Payload Storage',
    body: 'Records hold signed Machine-Readable Artifacts (MRAs): hashes, outcomes and citations. The prompts, files and personal data that produced them are not stored.',
  },
  {
    code: '03',
    title: 'Human Accountability By Design',
    body: 'A hold routes to a named human reviewer. Automation never closes a decision that a person is accountable for.',
  },
]

const LAYERS = [
  { layer: 'Law', product: 'Regulation Registry', role: 'Machine-readable rulebase of statutes, regulations and guidance. Each check returns pass, flag or block against the cited clause.' },
  { layer: 'Evidence', product: 'RTFCT RECORD', role: 'Tamper-evident, SHA-signed record of AI interactions, retained for 1,095 days.' },
  { layer: 'Enforcement', product: 'RTFCT CLEARANCE', role: 'Inference-time policy enforcement in front of production AI systems.' },
  { layer: 'Agent Runtime', product: 'RTFCT TRIBUNAL', role: 'Governance for autonomous agents at runtime, before an agent acts.' },
  { layer: 'Ethics', product: 'CIVITAS HEART', role: 'Ethical evaluation across seven dimensions, with outcomes of allow, alert, hold or block.' },
  { layer: 'Boundaries', product: 'COMPASS & SANA', role: 'COMPASS sets device-level boundaries. SANA is non-technical education for business teams.' },
  { layer: 'Sovereignty', product: 'Health Sovereign & LifeBook In Action', role: 'Personal health and life records kept under the individual’s own control.' },
]

const GOVERNANCE = [
  { title: 'Delaware LLC', body: 'CIVITAS GROUP LLC is a Delaware limited liability company.' },
  { title: 'FYNYGRYF GROUP Ecosystem', body: 'A FYNYGRYF GROUP LLC company, operated alongside its sister entity Civitas Heart.' },
  { title: 'CATALYST', body: 'The CATALYST Council ratifies changes to the governing framework.' },
  { title: 'LP Special Ethical Veto Power', body: 'Limited partners hold a special ethical veto over decisions that breach the covenants.' },
]

export default function HomePage() {
  return (
    <PageLayout
      eyebrow="CIVITAS GROUP LLC"
      title="ENFORCEMENT OVER OBSERVABILITY."
      subhead="Governance infrastructure that acts before harm, not reports after it."
      lead="CIVITAS GROUP builds and funds systems that enforce policy at the moment of execution. AI requests are checked against cited law before they run, records are kept as signed evidence rather than raw data, and every consequential decision has a named human accountable for it."
      ctas={[{ label: 'Visit RTFCT.NET →', href: RTFCT_URL }]}
      secondaryCta={{ label: 'Start an Inquiry', href: '/contact' }}
    >
      <Block id="commitments" eyebrow="Architectural Commitments" title="Three Commitments">
        <Grid items={COMMITMENTS} cols={3} />
      </Block>

      <Block
        id="architecture"
        eyebrow="Portfolio Architecture"
        title="One Architecture. Layered Protection."
        lead="Each layer stands alone and composes with the others, from the law itself to the individual."
      >
        <dl className="cg-kv">
          {LAYERS.map((row) => (
            <div key={row.product}>
              <dt>{row.layer}</dt>
              <dd>{row.product}</dd>
              <dd>{row.role}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10">
          <Link href="/portfolio" className="cg-btn">View the Portfolio</Link>
        </div>
      </Block>

      <Block id="governance" eyebrow="Institutional Governance" title="Governed Like an Institution">
        <Grid items={GOVERNANCE} />
        <div className="mt-10">
          <Link href="/governance" className="cg-btn">Read the Governance Model</Link>
        </div>
      </Block>
    </PageLayout>
  )
}
