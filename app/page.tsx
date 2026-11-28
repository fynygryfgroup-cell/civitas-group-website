import Link from 'next/link'
import { Card, Section, SectionHeader } from '@/components/ui'
import { RTFCT_URL } from '@/lib/brand'

const COMMITMENTS = [
  {
    title: 'Enforcement Before Execution',
    body: 'Policy is evaluated before an AI action runs, not reconstructed after it. Every request receives an outcome (allow, alert, hold or block) before it reaches production.',
  },
  {
    title: 'Zero-Payload Storage',
    body: 'Records hold signed Machine-Readable Artifacts (MRAs): hashes, outcomes and citations. The prompts, files and personal data that produced them are not stored.',
  },
  {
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
    <>
      <section className="cg-section">
        <div className="mx-auto max-w-6xl">
          <p className="cg-eyebrow mb-6">CIVITAS GROUP LLC</p>
          <h1 className="max-w-4xl">ENFORCEMENT OVER OBSERVABILITY.</h1>
          <div className="cg-rule mt-8" />
          <h3 className="mt-8 max-w-3xl text-marble-light">
            Governance infrastructure that acts before harm, not reports after it.
          </h3>
          <p className="cg-body-muted mt-6 max-w-2xl">
            CIVITAS GROUP builds and funds systems that enforce policy at the moment of execution. AI requests are
            checked against cited law before they run, records are kept as signed evidence rather than raw data, and
            every consequential decision has a named human accountable for it.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={RTFCT_URL} className="cg-btn" target="_blank" rel="noopener">
              Visit RTFCT.NET <span aria-hidden="true">→</span>
            </a>
            <Link href="/contact" className="cg-btn-ghost">
              Start an Inquiry
            </Link>
          </div>
        </div>
      </section>

      <Section id="commitments">
        <SectionHeader eyebrow="Architectural Commitments" title="Three Commitments" />
        <div className="grid gap-px border border-hairline bg-hairline md:grid-cols-3">
          {COMMITMENTS.map((c, i) => (
            <div key={c.title} className="bg-void p-8">
              <p className="cg-eyebrow mb-4">{String(i + 1).padStart(2, '0')}</p>
              <h3>{c.title}</h3>
              <p className="cg-body-muted mt-4">{c.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="architecture">
        <SectionHeader
          eyebrow="Portfolio Architecture"
          title="One Architecture. Layered Protection."
          lede="Each layer stands alone and composes with the others, from the law itself to the individual."
        />
        <div className="border border-hairline">
          <div className="cg-label hidden grid-cols-[160px_280px_1fr] border-b border-hairline px-6 py-4 text-travertine md:grid">
            <span>Layer</span>
            <span>Product</span>
            <span>Role</span>
          </div>
          {LAYERS.map((row) => (
            <div
              key={row.product}
              className="grid gap-2 border-b border-hairline px-6 py-5 last:border-b-0 md:grid-cols-[160px_280px_1fr] md:gap-0"
            >
              <span className="cg-label text-bronze">{row.layer}</span>
              <h4 className="text-white">{row.product}</h4>
              <p className="cg-body-muted">{row.role}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Link href="/portfolio" className="cg-btn-ghost">
            View the Portfolio <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Section>

      <Section id="governance">
        <SectionHeader eyebrow="Institutional Governance" title="Governed Like an Institution" />
        <div className="grid gap-6 md:grid-cols-2">
          {GOVERNANCE.map((g) => (
            <Card key={g.title}>
              <h4>{g.title}</h4>
              <p className="cg-body-muted mt-3">{g.body}</p>
            </Card>
          ))}
        </div>
        <div className="mt-8">
          <Link href="/governance" className="cg-btn-ghost">
            Read the Governance Model <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Section>
    </>
  )
}
