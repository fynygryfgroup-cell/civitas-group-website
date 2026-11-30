import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import { Block, Bullets, CtaRow, Paras } from '@/components/ui'

export const metadata: Metadata = { title: 'Industries' }

export default function IndustriesPage() {
  return (
    <PageLayout
      eyebrow="Industries"
      title="YOUR SECTOR ALREADY DECIDED."
      subhead="The statutes exist. The deadlines exist. The only open question is whether your controls match."
    >
      <Block id="healthcare" title="Healthcare & Health Data">
        <Paras items={['If AI touches protected health information in your organization, a support agent, a scheduling assistant, a clinical documentation tool, you already carry HIPAA-aligned obligations for what those systems may disclose, retain, and decide. The exposure is specific and well understood at CIVITAS GROUP:']} />
        <Bullets
          items={[
            'A CLEARANCE-class violation: an AI agent transmits protected health information out of your environment without authorization. Your organization owns the disclosure whether or not a human saw it happen.',
            'A TRIBUNAL-class violation: an autonomous agent mutates a clinical or billing record without a human approval gate proportionate to the risk.',
            'The evidentiary question: when a patient, auditor, or regulator asks how an AI system handled their information, a description of your monitoring posture is not an answer. The sealed record is.',
          ]}
        />
        <CtaRow ctas={[{ label: 'Schedule an Exposure Audit (Healthcare Profile)', href: '/contact?route=advisory' }]} />
      </Block>

      <Block id="financial" title="Financial Services & Insurance">
        <Paras items={['Underwriting models, claims automation, and advisory agents increasingly make or shape decisions about individuals. The statutory frame is already moving: GLBA privacy obligations, GDPR Article 22 restrictions on solely automated decisions, state transparency statutes, and emerging state AI insurance statutes. The uncomfortable pattern we find in audits: the underwriting model was compliant at the gateway, and the agent wrapped around it was not. A compliant request at the gateway can trigger a non-compliant action at runtime. That is precisely the gap CLEARANCE and TRIBUNAL close, and precisely the gap we map in the first week of an Exposure Audit.']} />
        <CtaRow ctas={[{ label: 'Schedule an Exposure Audit (Financial Services Profile)', href: '/contact?route=advisory' }]} />
      </Block>

      <Block id="public-sector" title="Public Sector & Agencies">
        <Paras items={['Public institutions face a distinct problem: AI procurement happens under the longest scrutiny horizon in the market. A municipal or state deployment will be examined by auditors, journalists, and successors for a decade. Two things survive that scrutiny: standards alignment and evidentiary integrity. We advise agencies on NIST AI RMF and ISO/IEC 42001-aligned governance charters, and our platform architecture aligns with the obligations most agency AI policies already assume: human oversight proportionate to risk, pre-execution approval for high-risk actions, and records that cannot be quietly altered after the fact.']} />
        <CtaRow
          ctas={[
            { label: 'Request an Agency Briefing', href: '/contact?route=public-sector' },
            { label: 'Request Technical Security Documentation (Under Confidentiality Terms)', href: '/contact?route=public-sector' },
          ]}
        />
      </Block>

      <Block id="education-care" title="Education & Care Organizations">
        <Paras items={['Schools, eldercare operators, and care networks carry a dual exposure: institutional AI compliance on the one hand, and a workforce under acute boundary and burnout strain on the other. CIVITAS GROUP serves both sides: governance architecture for AI systems touching student and resident data, and SANA’s trauma-informed boundary curricula for the humans holding the line. Scoping conversations for SANA institutional programs are open now, with cohort delivery beginning Q1 2027.']} />
        <CtaRow ctas={[{ label: 'Scope an Institutional Program', href: '/contact?route=advisory' }]} />
      </Block>
    </PageLayout>
  )
}
