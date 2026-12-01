import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import { Block, Bullets, CtaRow, Paras, StatusBadge } from '@/components/ui'
import { ImageBand, type Proof } from '@/components/Imagery'

export const metadata: Metadata = { title: 'Advisory' }

interface Line {
  id: string
  title: string
  tagline: string
  available: boolean
  rows: [string, string][]
  receive?: string[]
  terms: string[]
  cta: string
  image?: { src: string; alt: string; proof: Proof }
}

// Overview ids that differ from their child route slugs.
const SLUG: Record<string, string> = { 'policy-packs': 'policy-pack-engineering', 'runtime-gating': 'runtime-gating-workshops' }

const LINES: Line[] = [
  {
    id: 'exposure-audit',
    title: '01 — AI Regulatory Surface & Exposure Audit',
    tagline: 'The entry point. Two to four weeks. An answer, not a thesis.',
    available: true,
    rows: [
      ['Who buys it', 'General Counsel, Chief Compliance Officer, Chief Risk Officer, VP of Engineering, in healthcare, financial services, insurance, and public-sector organizations.'],
      ['The trigger', 'An autonomous agent deployment is moving toward production. A board audit is scheduled. A compliance deadline has attached. Someone asked, in a meeting, “who is liable if the agent does something it should not,” and no one had a structural answer.'],
      ['What we do', 'We inventory your existing and planned AI models, autonomous agents, data flows, and jurisdictions; classify your exact statutory role (builder, deployer, fine-tuner); and map precisely where your current observability and policy tooling leaves you exposed, statute by statute, citation by citation.'],
    ],
    receive: [
      'STATUTORY EXPOSURE MATRIX & GAP REPORT: Statute-by-statute breakdown with exact citations, effective dates, and severity tiers, mapped to your specific AI workflows, not to a generic framework.',
      'AGENT RUNTIME RISK MAP: Where your agents hold unchecked write access to APIs, databases, and memory, and what a failure at each point would cost.',
      'PRIORITIZED REMEDIATION & POLICY PACK BLUEPRINT: The recommended configuration across RECORD, CLEARANCE, and TRIBUNAL, with STANDARD, HYBRID, or BYOP policy packs and CIVITAS HEART thresholds.',
      'HOW THE ENGAGEMENT RUNS: Fixed fee, full value, no discounts and no credits against other offerings. The audit and the platform each stand on their own merits. Under our Zero-Payload boundary we never ingest your raw customer or patient data, only architecture diagrams, tool inventories, model manifests, and policy documents. Engaging us creates no new data liability. It closes with a live readout in which your own statutory profile is configured in our demonstration environment and a non-compliant agent action is halted pre-execution and sealed as an evidentiary record.',
    ],
    terms: ['Fee: $15,000 Standard | $35,000 Enterprise, fixed', 'Timeline: 2–4 weeks'],
    cta: 'Book the Discovery Call (30 Minutes, Qualifying Only)',
  },
  {
    id: 'policy-packs',
    title: '02 — Custom Policy Pack Engineering & BYOP Architecture',
    tagline: 'Your rules, made executable.',
    available: false,
    rows: [
      ['Who buys it', 'Enterprise legal and compliance teams whose internal risk policies, clinical protocols, or sector rules exceed what off-the-shelf statutory packs cover.'],
      ['What we do', 'We translate your internal legal guidelines, underwriting rules, or governance charters into deterministic, machine-executable rule sets (HYBRID or BYOP), alongside CIVITAS HEART seven-dimension ethical thresholds.'],
      ['What you receive', 'Custom executable policy packs deployed into CLEARANCE and TRIBUNAL; an escalation and human-in-the-loop approval matrix defining which actions allow, alert, hold, or block; and an evidentiary dossier schema configured to your 1,095-day audit and litigation-readiness requirements.'],
    ],
    terms: ['Fee: $25,000 | $50,000 | $75,000 fixed-scope implementation, plus optional $3,500/month Policy Maintenance Retainer'],
    cta: 'Request a Scoping Conversation',
  },
  {
    id: 'runtime-gating',
    title: '03 — Autonomous Agent Runtime Gating & Integration Workshops',
    tagline: 'TRIBUNAL, embedded where your agents actually run.',
    available: false,
    rows: [
      ['Who buys it', 'CTOs, Heads of AI Engineering, and platform security teams deploying multi-agent or tool-using workflows into production.'],
      ['What we do', 'Hands-on architectural workshops embedding TRIBUNAL SDK hooks inside your agent runtime environment, outside the model’s context window, and structuring Custodial-Liability Separation so your agents can interact with sensitive records without centralizing personal data liability.'],
      ['What you receive', 'A reference runtime architecture and SDK integration blueprint; sandbox and staging deployment of CLEARANCE and TRIBUNAL; and a fail-closed incident escalation runbook.'],
    ],
    terms: ['Fee: $20,000 single agent | $45,000 multi-agent standalone sprint; included as onboarding for qualifying platform licensees'],
    cta: 'Request the Workshop Outline',
    image: { src: '/imagery/advisory-runtime-gate.webp', alt: 'Copper blueprint drawing of action streams passing through a checkpoint gate, some halted at it', proof: { value: 'Fail-Closed', label: 'Agent runtime gating' } },
  },
  {
    id: 'executive-briefings',
    title: '04 — Executive AI Governance & Public-Sector Readiness Briefings',
    tagline: 'Half a day. Your board speaks the language of runtime risk.',
    available: true,
    rows: [
      ['Who buys it', 'Corporate boards and audit committees, C-suites, hospital system executives, municipal and state agencies, and regulatory bodies.'],
      ['The trigger', 'A board member asked whether the organization’s AI exposure is governed, and the honest internal answer was “the policy is being drafted.”'],
      ['What we do', 'Executive education and board-level advisory on governing AI beyond trusting the model, covering NIST AI RMF and ISO/IEC 42001 alignment, human-oversight governance charters, and public-sector procurement and evaluation standards. Each briefing pairs a tailored core presentation with a live environment walkthrough and a facilitated 45-minute Governance Tabletop Exercise: leadership walks through a real failure scenario, an autonomous agent attempting an unauthorized database mutation or PHI disclosure, and decides where the approval gates and escalation thresholds belong. That exercise, not the slides, is what boards remember.'],
      ['What you receive', 'Half-day or full-day session; within 48 hours, a customized executive governance summary, a starter Institutional AI Governance Charter Template, and a recommended next-step path.'],
    ],
    terms: ['Fee: $7,500 half-day | $15,000 full-day, fixed', 'Formats: Half-Day Executive Intensive | Full-Day Leadership & Technical Alignment'],
    cta: 'Request a Sponsor Alignment Call',
    image: { src: '/imagery/advisory-tabletop.webp', alt: 'An empty boardroom at dusk with a layered architectural model lit on the table', proof: { value: '45 Min', label: 'Governance tabletop exercise' } },
  },
  {
    id: 'sana-programs',
    title: '05 — SANA Organizational Boundary Programs',
    tagline: 'The human layer, taught like it matters.',
    available: false,
    rows: [
      ['Who buys it', 'Hospital networks, nursing homes, hospice and behavioral health systems, eldercare operators, and school districts.'],
      ['What we do', 'Cohort-based, trauma-informed boundary and burnout-prevention training, including facilitator certification and an institutional Boundary Practice Playbook.'],
    ],
    terms: ['Status: Pilot partnerships scoping now; cohort delivery from Q1 2027', 'Fee: $2,500 discovery workshop | $10,000 single facility | $25,000 multi-facility, fixed'],
    cta: 'Open a Pilot Scoping Conversation',
  },
]

export default function AdvisoryPage() {
  return (
    <PageLayout
      eyebrow="Advisory"
      title="STRATEGIC ADVISORY & TRAINING."
      subhead="We do not sell AI transformation. We install enforcement."
      lead="Every CIVITAS GROUP engagement is built on the same architecture we license. That is the difference that matters when you are comparing proposals: we are not strategists who will hand you a deck about deterministic governance, we are the firm that builds and operates it. Our engagements either diagnose your regulatory and runtime exposure and convert it into a verifiable enforcement deployment, or they operationalize governance IP you cannot buy off the shelf."
    >
      <ImageBand
        src="/imagery/advisory-boardroom.webp"
        alt="A navy boardroom table at night with a leather portfolio, a brass seal, a fountain pen and blank paper"
        proof={{ value: '2–4 Weeks', label: 'Exposure Audit, fixed fee' }}
        side="right"
      />
      {LINES.map((l, i) => (
        <Block key={l.id} id={l.id} title={l.title} tagline={l.tagline}>
          {l.image && <ImageBand {...l.image} side={i % 2 ? 'right' : 'left'} />}
          <div className="cg-badges">
            {l.available ? <StatusBadge label="Available Now" tone="live" /> : <StatusBadge label="Scheduling as Capacity Expands" tone="scheduled" />}
          </div>
          <dl className="cg-kv">
            {l.rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          {l.receive && (
            <>
              <p className="cg-eyebrow mt-12">What you receive</p>
              <Bullets items={l.receive} />
            </>
          )}
          <ul className="cg-bullets mt-10">
            {l.terms.map((t) => <li key={t} className="cg-strong">{t}</li>)}
          </ul>
          <CtaRow ctas={[{ label: l.cta, href: '/contact?route=advisory' }, { label: 'Price This Engagement', href: `/advisory/pricing?offering=${SLUG[l.id] ?? l.id}` }]} />
        </Block>
      ))}
      <Block id="availability" title="Availability">
        <Paras items={['Service Lines 01 and 04 are our immediately available engagements and can be scheduled this month. Lines 02, 03, and 05 are scheduled as delivery capacity expands; pilot scoping is open now.']} />
      </Block>
    </PageLayout>
  )
}
