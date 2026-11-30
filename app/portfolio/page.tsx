import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import ProductCard, { type Product } from '@/components/ProductCard'
import { Block, CtaRow } from '@/components/ui'
import { RTFCT_URL } from '@/lib/brand'

export const metadata: Metadata = { title: 'Portfolio' }

// Status ladder: LIVE / LAUNCHING / IN DEVELOPMENT / SCHEDULED. Edit statuses here only.
const BANDS: { id: string; title: string; products: Product[] }[] = [
  {
    id: 'enterprise',
    title: 'Enterprise AI Governance & Compliance',
    products: [
      {
        name: 'RTFCT — Governance-as-a-Service (RTFCT.NET)',
        chip: 'rtfct',
        status: [
          { label: 'Live: RECORD, CLEARANCE, TRIBUNAL Phase 1', tone: 'live' },
          { label: 'TRIBUNAL Phases 2–3 In Development', tone: 'development' },
        ],
        failure: 'You cannot prove what your AI was checked against before it acted, and you cannot stop the action it should not take.',
        body: ['RTFCT is our flagship compliance and evidentiary platform, structured across three progressive tiers of oversight:'],
        bullets: [
          'RECORD (EVIDENTIARY FLOOR): Preserves SHA-signed, tamper-evident audit trails and compiles court-ready evidentiary dossiers across a 1,095-day retention window. Buyer: General Counsel, Chief Compliance Officer, outside counsel, audit committees.',
          'CLEARANCE (IN-PATH SCREENING): Evaluates AI inputs and outputs in real time against Regulation Registry policy packs, halting non-compliant transmissions, such as unauthorized protected health data exposure, before they leave your environment. Buyer: Chief Compliance Officer, CISO.',
          'TRIBUNAL (RUNTIME AGENT GATING): An SDK and runtime guard embedded directly inside autonomous agent execution environments. Operating outside the model’s context window, TRIBUNAL inspects and gates tool calls, database mutations, API requests, and memory modifications prior to execution, with configurable pre-execution human-approval gates. Buyer: CTO, Head of AI Engineering, platform security.',
          'COMMERCIAL PACKAGING: Available across subscription tiers with enterprise and white-label partner arrangements. Current tiers, configurations, and pricing are published at rtfct.net.',
        ],
      },
      {
        name: 'Regulation Registry (CIVITAS Registry)',
        chip: 'registry',
        status: [{ label: 'Launching', tone: 'launching' }],
        failure: 'Your compliance position silently rots between legislative sessions, and nobody notices until an auditor does.',
        body: ['A live, citation-linked rulebook translating shifting AI, privacy, and healthcare statutes, drawn directly from primary sources including the U.S. Code, Federal Register, EUR-Lex, and state legislative records, into versioned, executable policy packs (including EU AI Act, HIPAA, GLBA, and GDPR Article 22). Includes regulatory surface mapping, real-time legislative drift tracking, and support for STANDARD, HYBRID, and BYOP (Bring-Your-Own-Policy) configurations. Your enforcement layer checks rules at the moment of action, against the version of the law in force at that moment.'],
      },
      {
        name: 'CIVITAS HEART (Ethics-as-a-Service)',
        chip: 'heart',
        status: [
          { label: 'Open-Source Standard Published', tone: 'live' },
          { label: 'Commercial Module Launching', tone: 'launching' },
        ],
        failure: 'Everything your AI does is technically legal, and your customers, patients, and regulators still find it indefensible.',
        body: ['Legal compliance is the floor, not the ceiling. Developed in the open by our sister mission entity Civitas Heart and delivered commercially by CIVITAS GROUP as an embedded governance module, CIVITAS HEART evaluates proposed AI actions across seven weighted human-rights dimensions: Autonomy, Sovereignty, Proportionality, Transparency, Reversibility, Consent, and Precedent, returning clear verdicts (allow, alert, hold, or block). Stateless, canon-locked, and fail-closed, the kernel degrades safely to a caution state if unreachable. Because the standard is published openly, your ethics posture is verifiable by third parties rather than asserted by a vendor.'],
      },
    ],
  },
  {
    id: 'boundaries',
    title: 'Device & Human Boundaries',
    products: [
      {
        name: 'COMPASS — Device Boundary Protection',
        chip: 'compass',
        status: [{ label: 'In Development', tone: 'development' }],
        failure: 'Every protection product on the market assumes surveillance is the price of safety.',
        body: ['Built on the premise of Stewardship, Not Spyware, COMPASS enforces network, content, and data boundary rules directly on the user’s own hardware through native operating-system controls across Apple, Android, and desktop environments. Rather than streaming browsing histories or behavioral telemetry to external tracking clouds, COMPASS keeps protection local for families, schools, eldercare settings, and organizational device fleets.'],
      },
      {
        name: 'SANA — Health Boundaries Education Initiative',
        chip: 'sana',
        status: [{ label: 'Scheduled (Q1 2027)', tone: 'scheduled' }],
        failure: 'The care workforce that AI is supposed to assist is burning out faster than the technology can help them.',
        body: ['SANA is a non-technical, B2B education and training initiative, permanently distinct from our software product family, dedicated to human boundary practice. SANA delivers structured, trauma-informed boundary and burnout-prevention curricula to high-strain care and education teams across hospital networks, nursing homes, hospice and behavioral health organizations, eldercare providers, and schools.'],
      },
    ],
  },
  {
    id: 'sovereignty',
    title: 'Personal Sovereignty & Continuity',
    products: [
      {
        name: 'Health Sovereign',
        chip: 'health-sovereign',
        status: [{ label: 'Scheduled (Q1 2027)', tone: 'scheduled' }],
        failure: 'The person with the most at stake in a medical record is the only party who cannot control it.',
        body: ['A HIPAA-aligned, patient-owned encrypted personal health vault where authorized clinicians and institutions may read approved records or append signed notes, but can never alter or erase the patient’s core record. Translates complex clinical notes into plain language, flags medication and care conflicts, tracks longitudinal health trends, and generates structured insurance-appeal packets.'],
      },
      {
        name: 'LifeBook In Action',
        chip: 'lifebook',
        status: [{ label: 'Scheduled (Q1 2027)', tone: 'scheduled' }],
        failure: 'When crisis hits a family or small business, the people left standing cannot find the accounts, documents, or routines.',
        body: ['Designed as a map, not a vault, LifeBook In Action provides families and small businesses with a structured continuity guide, identifying where critical accounts, legal documents, access instructions, and operational routines reside during medical emergencies, sudden incapacity, or loss.'],
      },
    ],
  },
]

export default function PortfolioPage() {
  return (
    <PageLayout
      eyebrow="Portfolio"
      title="PRODUCTS & INITIATIVES."
      subhead="Each product is the answer to a specific failure mode."
      ctas={[{ label: 'Visit RTFCT.NET', href: RTFCT_URL }]}
    >
      {BANDS.map((b) => (
        <Block key={b.id} id={b.id} title={b.title}>
          <div className="cg-products">{b.products.map((p) => <ProductCard key={p.name} p={p} />)}</div>
        </Block>
      ))}
      <section>
        <CtaRow ctas={[{ label: 'Request an Executive Briefing', href: '/contact?route=advisory' }, { label: 'Enterprise & RTFCT Licensing', href: '/contact?route=enterprise' }]} />
      </section>
    </PageLayout>
  )
}
