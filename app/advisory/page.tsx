import type { Metadata } from 'next'
import Link from 'next/link'
import PageLayout from '@/components/PageLayout'
import { Block, StatusBadge } from '@/components/ui'

export const metadata: Metadata = { title: 'Advisory' }

interface Schedule {
  code: string
  service: string
  price: string
  duration: string
  guardrails: string
  badge?: string
}

// SOW schedule, as supplied by Anthony (2026-11-28).
const SCHEDULES: Schedule[] = [
  {
    code: 'C-1',
    service: 'AI Regulatory Surface & Exposure Audit (Standard / Enterprise)',
    price: '$15,000 (Standard) / $35,000 (Enterprise)',
    duration: '2 Weeks / 4 Weeks (Fixed Fee)',
    guardrails: 'Zero-Payload Storage boundary; no raw PII/PHI ingestion; output-only statutory exposure matrix & runtime vulnerability map.',
  },
  {
    code: 'C-2',
    service: 'Custom Policy Pack Engineering & BYOP Architecture',
    price: '$25,000 – $75,000 + Monthly Maintenance Retainer',
    duration: '3–6 Weeks (Fixed Scope)',
    guardrails: 'Client retains ownership of internal policy inputs; CIVITAS retains all MRA/rule-engine schemas as trade secrets (MSA §9.9).',
  },
  {
    code: 'C-3',
    service: 'Autonomous Agent Runtime Gating (TRIBUNAL Onboarding Sprint)',
    price: '$20,000 – $45,000 (or bundled at Enterprise/Sovereign)',
    duration: '2–4 Weeks (Fixed Fee)',
    guardrails: 'Managed deployment boundary (MSA §9.19); custodial-liability separation; no reverse-engineering of runtime hooks.',
  },
  {
    code: 'C-4',
    service: 'Executive AI Governance & Public-Sector Readiness Briefing',
    price: '$7,500 (Half-Day) / $15,000 (Full-Day Intensive)',
    duration: '1–2 Weeks Prep + Delivery',
    guardrails: 'Includes Governance Tabletop Exercise & starter NIST AI RMF / ISO 42001 charter template; non-decomposable fixed fee.',
  },
  {
    code: 'C-5',
    service: 'SANA Organizational Boundary & Burnout-Prevention Curriculum',
    price: '$2,500 – $25,000+ per cohort / facility (aligned to Addendum II Lane 2)',
    duration: 'Cohort-Based (Q1 2027 Launch)',
    guardrails: 'Explicitly scoped as non-technical, non-clinical human boundary education; no software or medical advice warranties.',
    badge: 'Q1 2027',
  },
]

export default function AdvisoryPage() {
  return (
    <PageLayout
      eyebrow="Advisory"
      title="Fixed-Fee Engagements"
      subhead="Five scheduled engagements, each scoped and priced before work begins."
      ctas={[{ label: 'Request an Engagement', href: '/contact' }]}
    >
      <Block id="engagements" eyebrow="SOW Schedule" title="Executive Service Table">
        <ul className="cg-kv md:hidden">
          {SCHEDULES.map((s) => (
            <li key={s.code}>
              <span className="cg-entity-code">Schedule {s.code}</span>
              {s.badge && <StatusBadge label={s.badge} tone="planned" />}
              <p className="text-white">{s.service}</p>
              <p className="cg-body-sm">{s.price}</p>
              <p className="cg-body-sm">{s.duration}</p>
            </li>
          ))}
        </ul>
        <table className="cg-table hidden md:table">
          <thead>
            <tr>
              <th>Schedule</th>
              <th>Service Line</th>
              <th>Price Point</th>
              <th>Duration / Cadence</th>
            </tr>
          </thead>
          <tbody>
            {SCHEDULES.map((s) => (
              <tr key={s.code}>
                <td>{s.code}</td>
                <td>{s.service}</td>
                <td>{s.price}</td>
                <td>{s.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Block>

      <Block
        id="scope"
        eyebrow="Scope"
        title="Key Contractual Guardrails"
        lead="Open a schedule to see the guardrails written into its statement of work."
      >
        <div className="cg-details">
          {SCHEDULES.map((s) => (
            <details key={s.code} className="group">
              <summary>
                <span className="cg-entity-code">Schedule {s.code}</span>
                <h4 className="text-white">{s.service}</h4>
                <span className="cg-details-toggle" aria-hidden="true">
                  <span className="group-open:hidden">Expand +</span>
                  <span className="hidden group-open:inline">Close −</span>
                </span>
              </summary>
              <div className="cg-details-body">
                <p className="cg-body-md">{s.guardrails}</p>
                <Link href="/contact" className="cg-btn">Request {s.code}</Link>
              </div>
            </details>
          ))}
        </div>
      </Block>
    </PageLayout>
  )
}
