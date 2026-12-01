"use client"
import Link from 'next/link'
import { useState } from 'react'
import { BANDS, NEXT_HREF, OUTCOMES, QUESTIONS, bandFor } from '@/lib/assessment'

/** Ten-question stepper. Answers stay in the browser; nothing is sent or stored. */
export default function Assessment() {
  const [answers, setAnswers] = useState<(number | null)[]>(() => QUESTIONS.map(() => null))
  const [step, setStep] = useState(0)
  const done = step >= QUESTIONS.length
  const score = answers.reduce<number>((t, a, i) => t + (a === null ? 0 : QUESTIONS[i].points[a]), 0)
  const band = bandFor(score)
  const outcome = OUTCOMES.find((o) => o.band === band)

  function choose(i: number) {
    setAnswers((a) => a.map((v, k) => (k === step ? i : v)))
    setStep((s) => s + 1)
  }

  if (done && outcome) {
    return (
      <div className="cg-assess" aria-live="polite">
        <p className="cg-eyebrow">Your score: {score} of 20 · {band}</p>
        <h2 className="cg-header-lg">{outcome.title}</h2>
        {outcome.body.map((p) => <p key={p} className="cg-body-md">{p}</p>)}
        <ul className="cg-bands">
          {BANDS.map((b) => (
            <li key={b.band} data-current={b.band === band || undefined}>
              <span className="cg-key">{b.band} ({b.min}–{b.max})</span>
              {b.text}
            </li>
          ))}
        </ul>
        <div className="cg-cta-row">
          <Link href={NEXT_HREF[band]} className="cg-btn">{outcome.next}</Link>
          <button type="button" className="cg-btn-secondary" onClick={() => { setAnswers(QUESTIONS.map(() => null)); setStep(0) }}>Start Again</button>
        </div>
      </div>
    )
  }

  const q = QUESTIONS[step]
  return (
    <div className="cg-assess">
      <p className="cg-step-count">Question {step + 1} of {QUESTIONS.length} · {q.key}</p>
      <div className="cg-assess-bar" aria-hidden="true"><span style={{ width: `${(step / QUESTIONS.length) * 100}%` }} /></div>
      <h3 className="cg-header-md" id={`q-${q.n}`}>{q.text}</h3>
      <div className="cg-assess-options" role="group" aria-labelledby={`q-${q.n}`}>
        {q.options.map((o, i) => (
          <button key={o} type="button" className="cg-assess-option" aria-pressed={answers[step] === i} onClick={() => choose(i)}>{o}</button>
        ))}
      </div>
      {step > 0 && <button type="button" className="cg-btn-secondary cg-assess-back" onClick={() => setStep((s) => s - 1)}>Back</button>}
    </div>
  )
}
