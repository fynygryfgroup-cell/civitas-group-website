"use client"
import { useState } from 'react'

type Mode = 'ungoverned' | 'governed'

export interface Scenario {
  id: string
  time: string
  title: string
  setup?: string
  ungoverned: string[]
  governed: string[]
  ungovernedLabel?: string
  governedLabel?: string
}

export default function ScenarioPlayer({ scenarios }: { scenarios: Scenario[] }) {
  const [active, setActive] = useState(0)
  const [mode, setMode] = useState<Mode>('ungoverned')
  const [step, setStep] = useState(0)
  const s = scenarios[active]
  const steps = s[mode]
  const last = steps.length - 1

  function pick(i: number) {
    setActive(i)
    setMode('ungoverned')
    setStep(0)
  }
  function toggle(m: Mode) {
    setMode(m)
    setStep(0)
  }

  return (
    <div className="cg-scenarios">
      <div className="cg-tabs" role="tablist" aria-label="Scenarios">
        {scenarios.map((x, i) => (
          <button key={x.id} type="button" role="tab" id={`tab-${x.id}`} aria-selected={i === active} aria-controls="scenario-stage" onClick={() => pick(i)} className="cg-tab">
            {x.time} — {x.title}
          </button>
        ))}
      </div>

      <h2 className="cg-scenario-title">{s.time} — {s.title}</h2>
      {s.setup && <p className="cg-body-md mt-6">{s.setup}</p>}

      <div className="cg-switch" role="group" aria-label="Stack">
        {(['ungoverned', 'governed'] as Mode[]).map((m) => (
          <button key={m} type="button" data-mode={m} aria-pressed={mode === m} onClick={() => toggle(m)}>
            {m === 'ungoverned' ? s.ungovernedLabel ?? 'Ungoverned Stack' : s.governedLabel ?? 'Governed Stack'}
          </button>
        ))}
      </div>

      <div id="scenario-stage" role="tabpanel" aria-labelledby={`tab-${s.id}`} aria-live="polite" className="cg-stage" data-mode={mode}>
        <p className="cg-step-count">Step {step + 1} of {steps.length}</p>
        <p className="cg-body-lg mt-5">{steps[step]}</p>
        <div className="cg-dots" aria-hidden="true">
          {steps.map((_, i) => <span key={i} data-on={i <= step ? '' : undefined} />)}
        </div>
      </div>

      <div className="cg-step-nav">
        <button type="button" className="cg-btn-secondary" onClick={() => setStep(step - 1)} disabled={step === 0}>← Previous</button>
        {step < last ? (
          <button type="button" className="cg-btn" onClick={() => setStep(step + 1)}>Next →</button>
        ) : mode === 'ungoverned' ? (
          <button type="button" className="cg-btn" onClick={() => toggle('governed')}>Replay With Enforcement →</button>
        ) : active < scenarios.length - 1 ? (
          <button type="button" className="cg-btn" onClick={() => pick(active + 1)}>Next Scenario →</button>
        ) : (
          <button type="button" className="cg-btn" onClick={() => pick(0)}>Start Over</button>
        )}
      </div>
    </div>
  )
}
