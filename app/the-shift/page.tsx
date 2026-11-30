import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import { Block, Bullets, CtaRow, Paras } from '@/components/ui'

export const metadata: Metadata = { title: 'The Runtime Shift' }

export default function ShiftPage() {
  return (
    <PageLayout
      eyebrow="The Runtime Shift"
      title="THE RUNTIME SHIFT."
      subhead="Your AI stopped answering questions. It started taking actions."
      lead="For a decade, enterprise AI risk meant: the model said something wrong. That risk was contained, human-readable, and easy to govern, because a person was in the loop. The loop is now closed without you."
    >
      <Block id="phases" title="From Chat to Orchestration">
        <Bullets
          items={[
            'PHASE 1 — STANDALONE ASSISTANCE: A prompt, a response, a human reading both. Risk lived in the text.',
            'PHASE 2 — TOOL-USING AGENTS: Models now call tools, query databases, invoke APIs, draft files, and loop through steps until a task completes. Risk moved from the text to the actions.',
            'PHASE 3 — MULTI-AGENT ORCHESTRATION: Enterprises deploy teams of specialized agents passing work between roles, maintaining persistent memory, and running in the background with less human prompting. Risk became continuous, compounding, and invisible at the moment of occurrence.',
            'PHASE 4 — THE ACCOUNTABILITY GAP: Capability outran governance. The controls most organizations bought, monitoring, logging, policy documents, were all built to observe Phase 1 systems. They answer “what happened?” None of them answer “why was this allowed to happen?”',
          ]}
        />
      </Block>

      <Block id="observability" title="Observability Is a Camera, Not a Guard">
        <Paras items={['A camera in a bank vault is not a lock. Dashboards, tracing tools, and model evaluations have a legitimate role: they describe. But in every board deck in the market, description is being sold as control. The test is simple and uncomfortable:']} />
        <Bullets
          items={[
            'When your autonomous agent attempts an unauthorized database mutation at 2 a.m., what in your stack physically prevents the write?',
            'When a support agent is about to transmit protected health data out of your environment, what halts the transmission before it leaves?',
            'When a hiring agent makes a solely automated decision about a person, where is the human approval that statute requires before execution?',
          ]}
        />
        <div className="mt-10"><Paras items={['If the honest answer is “we would see it afterward,” you do not have controls. You have footage.']} /></div>
      </Block>

      <Block id="guardrails" title="A Policy in a Prompt Is a Suggestion">
        <Paras items={['Instructions inside a model’s context window are advisory to the model and invisible to your auditors. They can be overridden by injected instructions, eroded by fine-tuning, and they leave no evidence trail that satisfies a regulator or a court. Binding boundaries must live outside the model, in the runtime layer, where the tool call, the database mutation, and the API request can be inspected and gated before execution, and where every decision is sealed into an evidentiary record.']} />
      </Block>

      <Block id="questions" title="The Three Questions You Will Be Asked">
        <Paras items={['When the incident, audit, or discovery arrives, three questions arrive with it, and each has a document trail or it has nothing:']} />
        <Bullets
          items={[
            'PROOF: Show what was checked before the action executed, and by which rule, under which version of which statute.',
            'OVERSIGHT: Show where the human approval gate sat, and that it was proportionate to the risk.',
            'INTEGRITY: Show that these records cannot have been altered after the fact.',
          ]}
        />
        <div className="mt-10"><Paras items={['Organizations that can answer all three in an afternoon survive. Organizations that need a quarter to reconstruct one usually negotiate instead.']} /></div>
      </Block>

      <Block id="answer" title="The Enforcement Answer">
        <Paras items={['CIVITAS GROUP’s practice is built on the control layer the market skipped: CLEARANCE screens AI inputs and outputs in-path against statute-derived policy packs; TRIBUNAL gates agent tool calls, database mutations, API requests, and memory modifications before execution with configurable human-approval gates; RECORD seals the whole into a 1,095-day, tamper-resistant evidentiary record. We advise on where those boundaries belong in your architecture, and we license the systems that enforce them.']} />
        <CtaRow
          ctas={[
            { label: 'See the Method', href: '/method' },
            { label: 'Schedule an Exposure Audit Discovery Call', href: '/contact?route=advisory' },
          ]}
        />
      </Block>
    </PageLayout>
  )
}
