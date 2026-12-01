// Fixed fees and tier rules from the CIVITAS GROUP Consulting MSA, Schedules C-1 to C-5.

export interface Tier {
  name: string
  fee: number
  window: string
  scope: string
}

export interface Question {
  id: string
  text: string
  options: { label: string; level: number }[]
  /** Only asked when this returns true for the answers so far. */
  when?: (a: Record<string, number>) => boolean
}

export interface Offering {
  id: string
  schedule: string
  name: string
  href: string
  tiers: Tier[]
  questions: Question[]
  deliverables: string[]
  payment: string
  addOn?: { question: string; label: string; monthly: number }
  note?: string
}

export const OFFERINGS: Offering[] = [
  {
    id: 'exposure-audit',
    schedule: 'C-1',
    name: 'Exposure Audit',
    href: '/advisory/exposure-audit',
    tiers: [
      { name: 'Standard', fee: 15000, window: '2 weeks', scope: 'One primary AI system or use case, up to 2 regulatory jurisdictions.' },
      { name: 'Enterprise', fee: 35000, window: '4 weeks', scope: 'Multi-agent workflows, multi-departmental integrations and cross-jurisdictional statutory mapping.' },
    ],
    questions: [
      { id: 'systems', text: 'How many AI systems or use cases are in scope?', options: [{ label: 'One primary system or use case', level: 0 }, { label: 'Several systems, or agents working together', level: 1 }] },
      { id: 'jurisdictions', text: 'How many regulatory jurisdictions govern them?', options: [{ label: 'One or two', level: 0 }, { label: 'Three or more', level: 1 }] },
      { id: 'departments', text: 'How far across the organization do they reach?', options: [{ label: 'One department', level: 0 }, { label: 'Several departments or integrations', level: 1 }] },
    ],
    deliverables: ['Statutory Exposure Matrix & Gap Report', 'Runtime & Boundary Vulnerability Map', 'Remediation & Policy Pack Blueprint', 'Executive Readout & Live Demonstration'],
    payment: 'Paid in full when the Schedule is signed, before kickoff. Non-refundable.',
  },
  {
    id: 'policy-pack-engineering',
    schedule: 'C-2',
    name: 'Policy Pack Engineering',
    href: '/advisory/policy-pack-engineering',
    tiers: [
      { name: 'Single-Domain Pack', fee: 25000, window: 'Fixed scope', scope: 'Up to 25 machine-readable policy rules.' },
      { name: 'Multi-Domain Hybrid Pack', fee: 50000, window: 'Fixed scope', scope: 'Up to 75 machine-readable policy rules.' },
      { name: 'Enterprise Cross-Jurisdictional BYOP Suite', fee: 75000, window: 'Fixed scope', scope: 'Comprehensive multi-jurisdictional policy engineering.' },
    ],
    questions: [
      { id: 'rules', text: 'How many rules do you need made executable?', options: [{ label: 'Up to 25', level: 0 }, { label: '26 to 75', level: 1 }, { label: 'More than 75', level: 2 }] },
      { id: 'domains', text: 'What do the rules cover?', options: [{ label: 'One policy area or regulation', level: 0 }, { label: 'Several areas, your rules alongside statutory baselines', level: 1 }, { label: 'Your own charter as the governing standard across jurisdictions', level: 2 }] },
    ],
    addOn: { question: 'Do you want the rules kept current after delivery?', label: 'Monthly Policy Drift & Maintenance Retainer', monthly: 3500 },
    deliverables: ['Policy Decomposition & Rule Specification', 'Executable Policy Packs', 'Human-in-the-Loop Escalation & Verdict Matrix', 'Validation Test Harness & Evidentiary Dossier Schema'],
    payment: 'Fixed fee due before rule engineering starts. The retainer, if chosen, is billed monthly in advance.',
  },
  {
    id: 'runtime-gating-workshops',
    schedule: 'C-3',
    name: 'Runtime Gating',
    href: '/advisory/runtime-gating-workshops',
    tiers: [
      { name: 'Single Agent Runtime Environment', fee: 20000, window: '2-week sprint', scope: 'One agent runtime environment.' },
      { name: 'Multi-Agent Orchestration Architecture', fee: 45000, window: '4-week sprint', scope: 'Several agents orchestrated together.' },
    ],
    questions: [
      { id: 'agents', text: 'What will the gates sit in front of?', options: [{ label: 'A single agent runtime', level: 0 }, { label: 'Several agents orchestrated together', level: 1 }] },
    ],
    deliverables: ['Runtime Hook & SDK Integration Blueprint', 'Custodial-Liability Separation Design', 'Staging & Sandbox Validation', 'Fail-Closed Degradation & Incident Escalation Runbook'],
    payment: 'Paid in full before the sprint is scheduled. Accepted when the sandbox validation tests pass.',
    note: 'Work happens in your sandbox or staging environment only, with your developers and mock API endpoints.',
  },
  {
    id: 'executive-briefings',
    schedule: 'C-4',
    name: 'Executive Briefing',
    href: '/advisory/executive-briefings',
    tiers: [
      { name: 'Half-Day Board / C-Suite Governance Intensive', fee: 7500, window: '4-hour session', scope: 'The executive spine for a board or C-suite.' },
      { name: 'Full-Day Leadership, Legal & Technical Briefing', fee: 15000, window: '7-hour session', scope: 'Adds the full tabletop and strategy session for legal and technical leads.' },
    ],
    questions: [
      { id: 'format', text: 'Who needs to be in the room, and for how long?', options: [{ label: 'Board or C-suite, half a day', level: 0 }, { label: 'Leadership, legal and technical teams, a full day', level: 1 }] },
    ],
    deliverables: ['Tailored Executive Briefing Deck', 'Live Environment Walkthrough', '45-Minute Governance Tabletop Exercise', 'Executive Summary & Starter AI Governance Charter'],
    payment: 'Paid in full when the Schedule is signed, to lock the date. Reschedule free up to 10 business days before.',
  },
  {
    id: 'sana-programs',
    schedule: 'C-5',
    name: 'SANA Programs',
    href: '/advisory/sana-programs',
    tiers: [
      { name: 'Leadership / Facilitator Discovery Workshop', fee: 2500, window: 'Single workshop', scope: 'A first session with leadership and future facilitators.' },
      { name: 'Single-Facility Cohort Training Program', fee: 10000, window: 'Cohort schedule', scope: 'One facility, up to 30 participants.' },
      { name: 'Multi-Facility Rollout & Train-the-Trainer Certification', fee: 25000, window: 'Cohort schedule', scope: 'Large-scale deployment across facilities, with facilitator certification.' },
    ],
    questions: [
      { id: 'start', text: 'Where do you want to start?', options: [{ label: 'A leadership discovery workshop', level: 0 }, { label: 'A full cohort program', level: 1 }] },
      { id: 'facilities', text: 'How many facilities will take part?', when: (a) => a.start === 1, options: [{ label: 'One facility', level: 1 }, { label: 'Several facilities or a district', level: 2 }] },
      { id: 'participants', text: 'How many participants?', when: (a) => a.start === 1 && a.facilities === 0, options: [{ label: 'Up to 30', level: 1 }, { label: 'More than 30', level: 2 }] },
    ],
    deliverables: ['Institutional Needs & High-Strain Role Assessment', 'Facilitated Cohort Training Sessions', 'Boundary Practice Playbook & Facilitator Guide', '30-Day Post-Cohort Integration Review'],
    payment: 'Fixed fee due when the Schedule is signed, before launch. Materials and workbook licences included.',
    note: 'Cohort delivery from Q1 2027. SANA is an educational program, not clinical care, and needs no software purchase.',
  },
]

export const usd = (n: number) => `$${n.toLocaleString('en-US')}`

/** Questions still applicable given the answers so far. */
export const activeQuestions = (o: Offering, a: Record<string, number>) => o.questions.filter((q) => !q.when || q.when(a))

/** The tier is the highest level any answer reaches. */
export function tierIndex(o: Offering, a: Record<string, number>) {
  return Math.min(o.tiers.length - 1, Math.max(0, ...activeQuestions(o, a).map((q) => (a[q.id] === undefined ? 0 : q.options[a[q.id]].level))))
}
