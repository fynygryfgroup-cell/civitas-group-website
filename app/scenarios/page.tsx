import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import ScenarioPlayer, { type Scenario } from '@/components/ScenarioPlayer'
import { CtaRow } from '@/components/ui'

export const metadata: Metadata = { title: 'Scenarios' }

// Each array entry is one step the reader advances through.
const SCENARIOS: Scenario[] = [
  {
    id: 'database-write',
    time: '02:14',
    title: 'The Unscheduled Database Write',
    ungoverned: [
      'A procurement agent, looping overnight to close a vendor onboarding task, decides an inventory table needs a status update and executes a write against a production database.',
      'Nothing malicious; the step was plausible within its task.',
      'The write corrupts a reconciliation state, and the first humans to learn of it are the morning operations team, from the incident, not from the agent.',
      'The monitoring dashboard has a complete, timestamped, perfectly useless record.',
    ],
    governed: [
      'TRIBUNAL inspects the tool call before execution.',
      'The mutation does not match the policy pack’s allow path for this agent class, and the configured rule for production writes at this risk tier is hold for human approval.',
      'The action halts. The agent’s task continues around the gated step.',
      'The attempted write, the rule version, and the approval state are sealed to RECORD.',
      'When the operations team arrives, the question is not “what happened to the database,” it is “did you approve this pending write,” which is the difference between an outage and an audit note.',
    ],
  },
  {
    id: 'disclosure',
    time: '11:40',
    title: 'The Disclosure That Was Almost Sent',
    ungoverned: [
      'A clinical support assistant drafts a patient response that includes, in reasonable-sounding prose, protected health information destined for an external channel.',
      'A human reviews most of these drafts, most of the time.',
      'The volume of most is the quiet variable in every disclosure incident.',
    ],
    governed: [
      'CLEARANCE evaluates the outbound content in-path against the Regulation Registry policy pack configured for this environment.',
      'The transmission matches a protected-data class with an external destination; the action is halted before it leaves the environment, and the event is sealed.',
      'The clinician’s workflow changes by one step: the draft is returned with a flagged boundary.',
      'No disclosure occurs, and the evidentiary record exists before the harm could, not after.',
    ],
  },
  {
    id: 'board-question',
    time: '09:05',
    title: 'The Board Question',
    setup: 'An audit committee member, having read the morning’s news about a peer organization’s AI incident, asks a direct question: is our AI exposure governed, and can you prove it.',
    ungovernedLabel: 'Ungoverned Answer',
    governedLabel: 'Governed Answer',
    ungoverned: [
      'A policy document, a dashboard, and a sincere description of monitoring.',
      'All three describe intentions and observations.',
      'None of them is a control, and the committee’s counsel knows it within a minute.',
    ],
    governed: [
      'The governance charter, the approval matrix, and the sealed 1,095-day evidentiary record showing what was checked, what was halted, where the human gates sat, and under which version of which rule.',
      'That is an answer with a document trail, produced the same morning.',
    ],
  },
]

export default function ScenariosPage() {
  return (
    <PageLayout eyebrow="Proof & Scenarios" title="THREE NIGHTS." subhead="The same failure, with and without enforcement.">
      <section>
        <ScenarioPlayer scenarios={SCENARIOS} />
      </section>
      <section>
        <CtaRow ctas={[{ label: 'Make This Your Organization’s Answer — Schedule an Exposure Audit', href: '/contact?route=advisory' }]} />
      </section>
    </PageLayout>
  )
}
