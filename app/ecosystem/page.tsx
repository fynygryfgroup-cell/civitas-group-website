import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import { Block, Bullets, CtaRow, Paras } from '@/components/ui'
import { EXFCT_URL } from '@/lib/brand'

export const metadata: Metadata = { title: 'Ecosystem' }

export default function EcosystemPage() {
  return (
    <PageLayout
      eyebrow="Ecosystem"
      title="THE FYNYGRYF ECOSYSTEM."
      subhead="One commercial engine. One mission entity. One independent ethical anchor."
    >
      <Block id="position" title="Where CIVITAS GROUP Sits">
        <Paras items={['CIVITAS GROUP LLC is the commercial and advisory engine of its product family: we license EXFCT, the Regulation Registry, the commercial CIVITAS HEART module, and COMPASS, and we deliver the advisory and training programs described on this site.']} />
        <Bullets
          items={[
            'CIVITAS HEART — SISTER MISSION ENTITY: Open-source ethical AI research, publication of the CIVITAS HEART standard, and public education. The standard stays inspectable; CIVITAS GROUP commercializes enterprise implementation and runtime tooling.',
            'CATALYST LP — INDEPENDENT ETHICAL OVERSIGHT: Permanent advisory board representation and binding Special Ethical Veto Power across the ecosystem. Core ethical standards cannot be quietly diluted by commercial pressure.',
            'FYNYGRYF GROUP LLC — PARENT HOLDING ENTITY: Centralized intellectual property custody, shared legal and technology infrastructure, and binding cooperative governance covenants: non-discretionary profit waterfalls, pre-funded compensation reserves, and mandatory leadership succession rules.',
          ]}
        />
      </Block>
      <Block id="connections" title="How the Pieces Connect">
        <Bullets
          items={[
            'THE LEGAL FLOOR: The Regulation Registry keeps statute-derived policy packs current as laws drift; EXFCT proves what happened and stops violations in-path and at runtime.',
            'THE ETHICAL CEILING: CIVITAS HEART evaluates AI-to-human interactions against human-rights dimensions above bare-minimum compliance.',
            'CONTROLLED EXCHANGE: Institutional workflows and sovereign personal records remain architecturally separated, mediating interaction through verified compliance and ethical checks, so institutions gain full operational utility without assuming custodial liability for centralized stores of sensitive personal data.',
          ]}
        />
      </Block>
      <Block id="family" title="Product Family">
        <Bullets
          items={[
            'EXFCT (RECORD / CLEARANCE / TRIBUNAL): Compliance screening, runtime gating, evidentiary proof. Visit exfct.com.',
            'REGULATION REGISTRY: Live, citation-linked statutory rulebook.',
            'CIVITAS HEART: Ethics-as-a-Service, above the legal floor.',
            'COMPASS: Device-level boundary enforcement. Stewardship, not spyware.',
            'SANA: Trauma-informed boundary and burnout-prevention education.',
            'HEALTH SOVEREIGN: Patient-owned encrypted health records.',
            'LIFEBOOK IN ACTION: Family and small-business continuity guides.',
          ]}
        />
        <CtaRow ctas={[{ label: 'Visit EXFCT.COM', href: EXFCT_URL }, { label: 'View the Portfolio', href: '/portfolio' }]} />
      </Block>
    </PageLayout>
  )
}
