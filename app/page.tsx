import PageLayout from '@/components/PageLayout'
import { Block, Bullets, CtaRow, Grid, Paras } from '@/components/ui'
import { EXFCT_URL } from '@/lib/brand'
import { ImageBand, MediaRow } from '@/components/Imagery'

const COMMITMENTS = [
  {
    code: '01',
    title: 'Enforcement Before Execution',
    body: 'Monitoring tools document mistakes after harm occurs; policy filters block actions without leaving defensible proof. Our systems evaluate proposed AI actions in real time, halt non-compliant activity prior to transmission or execution, and preserve an immutable causal record of the decision.',
  },
  {
    code: '02',
    title: 'Zero-Payload Storage',
    body: 'Engaging a governance vendor should not mean piping your customers’ personal data into another vendor’s cloud. Our systems verify rules and seal cryptographic attestations of every decision without retaining underlying personal payloads. Your compliance posture improves without creating a new data liability.',
  },
  {
    code: '03',
    title: 'Human Accountability By Design',
    body: 'AI systems operate as bounded participants inside defined architectural and ethical limits, never as unchecked autonomous actors. Key decisions, human oversight, and legal accountability remain anchored with people, and the evidentiary record proves it.',
  },
]

export default function HomePage() {
  return (
    <PageLayout
      eyebrow="CIVITAS GROUP LLC"
      title="ENFORCEMENT OVER OBSERVABILITY."
      subhead="AI Governance, Regulatory Compliance, and Ethical Boundary Architecture."
      lead={[
        'Your AI agents now write to databases, call APIs, move money, and touch patient records. Every governance tool you have been shown watches what they did after the fact. That is no longer protection. That is a recording of the incident.',
        'CIVITAS GROUP LLC is an AI strategic advisory and governance technology company. We build deterministic enforcement infrastructure and advise organizations on how to verify AI actions against shifting law and human-rights standards before execution, sealing tamper-resistant, litigation-ready proof without hoarding sensitive personal data.',
      ]}
      ctas={[{ label: 'Request an Executive Briefing', href: '/contact?route=advisory' }]}
      secondaryCta={{ label: 'Explore the EXFCT Platform', href: EXFCT_URL }}
    >
      <ImageBand
        src="/imagery/home-hero-gate.webp"
        alt="An ancient stone gateway with a copper lattice gate, standing against a navy dusk sky"
        proof={{ value: 'Zero', label: 'Personal payloads retained' }}
      />

      <Block id="flagship" eyebrow="The Flagship" title="EXFCT" tagline="The platform behind the practice.">
        <Paras items={['CIVITAS GROUP builds and advises. EXFCT is what we build: the compliance and evidentiary platform our engagements are built around, running in production today in CIVITAS GROUP’s own environment. RECORD seals tamper-resistant evidentiary dossiers. CLEARANCE halts non-compliant transmissions in-path. TRIBUNAL gates autonomous agent actions before execution.']} />
        <CtaRow ctas={[{ label: 'Explore EXFCT ↗', href: EXFCT_URL }, { label: 'Learn the Premise', href: '/portfolio/exfct' }]} />
      </Block>

      <Block id="wound" title="If Your AI Makes a Mistake at 2 A.M., Who Stopped It?">
        <MediaRow src="/imagery/home-halt-line.webp" alt="Copper line drawing of a single action path stopped against a barrier in the small hours">
          <Paras items={['The uncomfortable answer for most organizations is: the log file. A monitoring dashboard tells your General Counsel what the agent did, including the transaction it should never have executed, the record it should never have read, the disclosure it should never have made. Evidence of failure is not prevention of failure.']} />
        </MediaRow>
        <Bullets
          items={[
            'If your organization runs AI agents with write access to production systems, you are already carrying runtime risk that no policy document addresses.',
            'If you operate in healthcare, finance, insurance, or the public sector, your statutory record-keeping duties already apply to those agents today.',
            'If your current answer is “we are monitoring closely,” your board should ask: monitoring is not a control. What halts the action?',
          ]}
        />
      </Block>

      <Block id="commitments" title="Architectural Commitments">
        <Grid items={COMMITMENTS} cols={3} />
      </Block>

      <Block id="architecture" title="One Architecture. Layered Protection.">
        <ImageBand
          src="/imagery/home-layers.webp"
          alt="Copper blueprint drawing of three stacked planes joined by vertical conduits"
          proof={{ value: '3 Layers', label: 'Legal floor · Enforcement · Ethical ceiling' }}
          side="right"
        />
        <Paras items={['CIVITAS GROUP delivers an integrated suite of governance products and human-centered programs built on a shared boundary-evaluation architecture:']} />
        <Bullets
          items={[
            'THE LEGAL FLOOR — REGULATION REGISTRY: Primary-source statutes decomposed into versioned, executable policy packs with live legislative drift tracking.',
            'REAL-TIME ENFORCEMENT & PROOF — EXFCT: Screens AI activity in-path (CLEARANCE), gates autonomous agent runtime actions before execution (TRIBUNAL), and seals litigation-ready audit dossiers (RECORD).',
            'THE ETHICAL CEILING — CIVITAS HEART: Evaluates AI-to-human interactions across seven human-rights dimensions (allow, alert, hold, block) above bare-minimum compliance.',
            'HUMAN & DEVICE BOUNDARIES — COMPASS & SANA: Native device-level boundaries without third-party tracking clouds, and trauma-informed boundary curricula for care and education teams.',
            'PERSONAL SOVEREIGNTY & CONTINUITY — HEALTH SOVEREIGN & LIFEBOOK IN ACTION: Patient-owned encrypted medical records and practical emergency continuity guides.',
          ]}
        />
        <CtaRow ctas={[{ label: 'View the Portfolio', href: '/portfolio' }]} />
      </Block>

      <Block id="stakes" title="What the Wrong Answer Costs">
        <Paras items={['Organizations do not lose AI governance arguments because their values were wrong. They lose them because, when the incident or the audit or the subpoena arrives, they cannot produce a defensible record of what was checked, what was halted, and who was accountable. That record cannot be created retroactively. It is sealed at the moment of decision, or it does not exist.']} />
      </Block>

      <Block id="first-step" title="The First Step Is a Briefing, Not a Contract">
        <Paras items={['A CIVITAS GROUP Executive Briefing is a fixed-fee, half-day or full-day session for boards and executive teams, built around your sector and your statutory profile, including a live walkthrough in which your own risk scenario is configured and halted pre-execution in our demonstration environment. You leave with a governance charter template and a clear read on your exposure, whether or not you ever engage us again.']} />
        <CtaRow
          ctas={[
            { label: 'Request an Executive Briefing', href: '/contact?route=advisory' },
            { label: 'Schedule an Exposure Audit Discovery Call', href: '/contact?route=advisory' },
          ]}
        />
      </Block>

      <Block id="institution" title="Institutional Governance & Independence">
        <ImageBand
          src="/imagery/home-bridge.webp"
          alt="A long ancient stone bridge with copper inlay lines crossing a river at dusk"
          proof={{ value: 'Veto', label: 'CATALYST LP binding ethical veto' }}
        />
        <Paras items={['CIVITAS GROUP LLC is a Delaware limited liability company and thematic category leader within the FYNYGRYF GROUP LLC ecosystem. Our ethical standards are published openly by our sister mission entity, Civitas Heart, and protected against our own commercial pressure by CATALYST LP, an independent oversight entity holding permanent advisory board representation and binding Special Ethical Veto Power. The governance we sell to you is the governance we submit to ourselves.']} />
        <CtaRow ctas={[{ label: 'Governance & Trust', href: '/governance' }]} />
      </Block>
    </PageLayout>
  )
}
