import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import { Block, Bullets, CtaRow, Paras } from '@/components/ui'

export const metadata: Metadata = { title: 'Governance & Trust' }

export default function GovernancePage() {
  return (
    <PageLayout
      eyebrow="Governance & Trust"
      title="GOVERNANCE, SECURITY & SAFEGUARDS."
      subhead="Structural accountability engineered into code and corporate charter."
    >
      <Block id="structure" title="The Two-Entity Sister Structure">
        <Paras items={['CIVITAS GROUP LLC operates as the commercial engine whose advisory and licensing revenues fund Civitas Heart, our sister mission entity dedicated to open-source ethical AI research, public standards publication, and community education. By publishing the CIVITAS HEART standard openly while commercializing enterprise implementation and runtime tooling, our ethical benchmark remains freely inspectable by regulators, researchers, and the public. We ask you to hold us to a standard we cannot edit.']} />
      </Block>
      <Block id="oversight" title="Independent Ethical Oversight & Anti-Capture Locks">
        <Paras items={['Commercial pressure cannot quietly dilute our standards. CATALYST LP, an independent ethical oversight entity, holds permanent voting representation on our advisory board and wields a binding Special Ethical Veto Power across the entire FYNYGRYF ecosystem. Modifications to core ethical standards are protected by multi-signature controls and super-majority anti-capture locks. The governance we sell you is enforced on us first.']} />
      </Block>
      <Block id="security" title="Security & Custodial-Liability Separation">
        <Bullets
          items={[
            'CUSTODIAL-LIABILITY SEPARATION: Institutional workflows and sovereign personal records are architecturally separated; exchanges are mediated through verified compliance and ethical checks. Enterprise and public-sector clients achieve full operational utility without assuming custodial liability for centralized stores of sensitive personal data.',
            'CRYPTOGRAPHIC INTEGRITY: Evidentiary records are SHA-signed, tamper-resistant, and maintained across a 1,095-day retention window.',
            'FAIL-CLOSED POSTURE: If an ethical or policy evaluation service becomes unreachable, connected systems degrade safely to a caution state rather than issuing false clearances.',
            'STANDARDS ALIGNMENT: Designed to align with the NIST AI Risk Management Framework (Govern, Map, Measure, Manage), ISO/IEC 42001 AI management-system practices, and HIPAA-aligned architectural controls for health workflows.',
          ]}
        />
      </Block>
      <Block id="limits" title="Evidentiary Posture & Limits">
        <Paras items={['EXFCT evidence is engineered to support self-authenticating production of regularly conducted activity records. EXFCT provides the authentication foundation; it does not guarantee admissibility. Legal arguments, including hearsay analysis, remain with the customer’s counsel and are case-specific. We state this plainly because our buyers are lawyers, and lawyers trust vendors who know where their guarantees end.']} />
      </Block>
      <Block id="continuity" title="Cooperative Governance & Continuity">
        <Paras items={['Operating under binding cooperative covenants within a Delaware LLC structure, CIVITAS GROUP enforces non-discretionary profit waterfalls supporting community development and ecosystem reserves, pre-funded compensation reserves for talent stability, and a mandatory leadership succession rule across every senior role. An advisory firm that governs itself for continuity is structurally credible when it advises you on yours.']} />
        <CtaRow ctas={[{ label: 'Security & Governance Posture', href: '/security' }, { label: 'Request Technical Security Documentation', href: '/contact?route=public-sector' }]} />
      </Block>
    </PageLayout>
  )
}
