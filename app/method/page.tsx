import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import LayerDiagram from '@/components/LayerDiagram'
import { Block, CtaRow, Paras } from '@/components/ui'

export const metadata: Metadata = { title: 'Method' }

const SECTIONS = [
  { id: 'floor', title: 'The Legal Floor: Law as Executable, Versioned Rules', body: 'Most compliance programs treat law as a document. We treat it as data. The Regulation Registry decomposes primary-source statutes, the U.S. Code, Federal Register, EUR-Lex, state legislative records, into versioned, executable policy packs. When a statute changes, the pack changes, and your enforcement layer is checking the version of the law in force at the moment of each action. That last clause is the one that matters in a dispute: the record shows which rule version authorized or halted the action, at the time it was made.' },
  { id: 'ceiling', title: 'The Ethical Ceiling: Above the Floor, by Construction', body: 'Statutory compliance is a minimum, and minimums move. CIVITAS HEART evaluates proposed AI actions across seven weighted human-rights dimensions, Autonomy, Sovereignty, Proportionality, Transparency, Reversibility, Consent, and Precedent, and returns a verdict: allow, alert, hold, or block. The kernel is stateless, canon-locked, and fail-closed: if it cannot be reached, connected systems degrade to a caution state rather than issuing false clearances. And because the standard is published openly by our sister entity, your ceiling is auditable by others, not asserted by us.' },
  { id: 'exchange', title: 'Custodial-Liability Separation: Full Utility Without the Data Hoard', body: 'The most expensive sentence in enterprise AI is often the one nobody says aloud: proving compliance required us to centralize more sensitive data. Our architecture separates institutional workflows from sovereign personal records and mediates every exchange through verified compliance and ethical checks. Institutions gain full operational utility without assuming custodial liability for centralized stores of sensitive personal data. For a GC or CISO, this converts the governance conversation from a data-risk trade-off into an architecture choice.' },
  { id: 'fail-closed', title: 'When the Enforcer Is Down, the Gate Stays Shut', body: 'A governance layer that fails open is a liability with a dashboard. Ours fails closed: if a policy or ethical evaluation service becomes unreachable, connected systems degrade safely to a caution state rather than proceeding on the assumption of clearance. The evidentiary record reflects every degradation honestly, which is precisely what distinguishes an audit trail from a marketing artifact.' },
  { id: 'proof', title: 'Records That Survive Scrutiny by Construction', body: 'Every governed decision, screened transmission, gated tool call, human approval, ethical verdict, is sealed into a SHA-signed, tamper-resistant record maintained across a 1,095-day retention window, aligned with NIST AI RMF and ISO/IEC 42001 practices. We are explicit about the limits, because our buyers are: EXFCT provides the authentication foundation; it does not guarantee admissibility, and the legal argument remains with your counsel, case by case. Vendors who promise admissibility in marketing copy have not been through discovery.' },
]

const LAYER_IDS = ['floor', 'exchange', 'ceiling']
const pick = (id: string) => {
  const s = SECTIONS.find((x) => x.id === id)!
  return { title: s.title, body: s.body }
}

export default function MethodPage() {
  return (
    <PageLayout eyebrow="Method" title="THE METHOD." subhead="Floor, ceiling, and controlled exchange.">
      <section>
        <h2 className="cg-header-lg">Three Layers, One Architecture</h2>
        <p className="cg-body-md">Open each layer to see what it does.</p>
        <LayerDiagram
          layers={[
            { id: 'ceiling', name: 'Ceiling', tag: 'CIVITAS HEART', ...pick('ceiling') },
            { id: 'exchange', name: 'Exchange', tag: 'Custodial-liability separation', ...pick('exchange') },
            { id: 'floor', name: 'Floor', tag: 'Regulation Registry', ...pick('floor') },
          ]}
        />
      </section>
      {SECTIONS.filter((s) => !LAYER_IDS.includes(s.id)).map((s) => (
        <Block key={s.id} id={s.id} title={s.title}>
          <Paras items={[s.body]} />
        </Block>
      ))}
      <section>
        <CtaRow
          ctas={[
            { label: 'See the Scenarios Worked End to End', href: '/scenarios' },
            { label: 'Schedule an Exposure Audit Discovery Call', href: '/contact?route=advisory' },
          ]}
        />
      </section>
    </PageLayout>
  )
}
