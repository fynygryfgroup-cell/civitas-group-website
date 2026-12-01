import type { Metadata } from 'next'
import LegalContact from '@/components/LegalContact'
import PageLayout from '@/components/PageLayout'
import { Block, Bullets, CtaRow, Paras } from '@/components/ui'

export const metadata: Metadata = { title: 'Security & Governance Posture' }

// Long-form posture document pending; this page carries the published /governance safeguards.
export default function SecurityPage() {
  return (
    <PageLayout eyebrow="Legal" title="SECURITY & GOVERNANCE POSTURE." subhead="The safeguards behind every CIVITAS GROUP engagement.">
      <Block id="safeguards" title="Safeguards">
        <Bullets
          items={[
            'ZERO-PAYLOAD STORAGE: We never ingest your raw customer or patient data, only architecture diagrams, tool inventories, model manifests, and policy documents. Engaging us creates no new data liability.',
            'CUSTODIAL-LIABILITY SEPARATION: Institutional workflows and sovereign personal records are architecturally separated; exchanges are mediated through verified compliance and ethical checks. Enterprise and public-sector clients achieve full operational utility without assuming custodial liability for centralized stores of sensitive personal data.',
            'CRYPTOGRAPHIC INTEGRITY: Evidentiary records are SHA-signed, tamper-resistant, and maintained across a 1,095-day retention window.',
            'FAIL-CLOSED POSTURE: If an ethical or policy evaluation service becomes unreachable, connected systems degrade safely to a caution state rather than issuing false clearances.',
            'STANDARDS ALIGNMENT: Designed to align with the NIST AI Risk Management Framework (Govern, Map, Measure, Manage), ISO/IEC 42001 AI management-system practices, and HIPAA-aligned architectural controls for health workflows.',
          ]}
        />
      </Block>
      <Block id="limits" title="Evidentiary Posture & Limits">
        <Paras items={['EXFCT evidence is engineered to support self-authenticating production of regularly conducted activity records. EXFCT provides the authentication foundation; it does not guarantee admissibility. Legal arguments, including hearsay analysis, remain with the customer’s counsel and are case-specific.']} />
      </Block>
      <Block id="documentation" title="Agency Review">
        <Paras items={['Technical security documentation is available for agency and enterprise review under confidentiality terms.']} />
        <CtaRow ctas={[{ label: 'Request Technical Security Documentation', href: '/contact?route=public-sector' }]} />
      </Block>
      <LegalContact />
    </PageLayout>
  )
}
