"use client"
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState, type FormEvent } from 'react'
import { checkInquiry, problemMessage } from '@/lib/inquiry-check'
import { OFFERINGS, activeQuestions, tierIndex, usd, type Offering } from '@/lib/pricing'

type Status = 'idle' | 'sending' | 'sent' | 'error'

/** Walks a visitor from scope answers to the fixed MSA tier and fee. */
export default function PriceConfigurator() {
  const [offering, setOffering] = useState<Offering | null>(null)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [step, setStep] = useState(0)
  const [retainer, setRetainer] = useState<boolean | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [errorText, setErrorText] = useState('')

  const params = useSearchParams()
  useEffect(() => {
    reset(OFFERINGS.find((x) => x.id === params.get('offering')) ?? null)
  }, [params])

  function reset(o: Offering | null) {
    setOffering(o)
    setAnswers({})
    setStep(0)
    setRetainer(null)
    setStatus('idle')
  }

  if (!offering) {
    return (
      <div className="cg-assess">
        <p className="cg-step-count">Step 1 · Choose the engagement</p>
        <div className="cg-assess-options" role="group" aria-label="Engagement">
          {OFFERINGS.map((o) => (
            <button key={o.id} type="button" className="cg-assess-option" onClick={() => reset(o)}>
              {o.name} <span className="cg-price-from">from {usd(o.tiers[0].fee)}</span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  const questions = activeQuestions(offering, answers)
  const needsAddOn = !!offering.addOn && retainer === null
  const branching = offering.questions.some((q) => q.when)
  const total = (branching ? offering.questions : questions).length + (offering.addOn ? 1 : 0)

  function answer(i: number) {
    const q = questions[step]
    const next = { ...answers, [q.id]: i }
    // Drop answers to questions that no longer apply.
    const keep = activeQuestions(offering!, next).map((x) => x.id)
    setAnswers(Object.fromEntries(Object.entries(next).filter(([k]) => keep.includes(k))))
    setStep((s) => s + 1)
  }

  function back() {
    if (offering!.addOn && retainer !== null) setRetainer(null)
    else if (step > 0) setStep((s) => s - 1)
    else reset(null)
  }

  if (step < questions.length || needsAddOn) {
    const asking = step < questions.length
    const text = asking ? questions[step].text : offering.addOn!.question
    const options = asking ? questions[step].options.map((o) => o.label) : [`Yes: ${offering.addOn!.label}, ${usd(offering.addOn!.monthly)}/month`, 'No, delivery only']
    const n = asking ? step : questions.length
    return (
      <div className="cg-assess">
        <p className="cg-step-count">{offering.name} · Question {n + 1} of {branching ? 'up to ' : ''}{total}</p>
        <div className="cg-assess-bar" aria-hidden="true"><span style={{ width: `${(n / total) * 100}%` }} /></div>
        <h3 className="cg-header-md" id="price-q">{text}</h3>
        <div className="cg-assess-options" role="group" aria-labelledby="price-q">
          {options.map((label, i) => (
            <button
              key={label}
              type="button"
              className="cg-assess-option"
              aria-pressed={asking ? answers[questions[step].id] === i : undefined}
              onClick={() => (asking ? answer(i) : setRetainer(i === 0))}
            >
              {label}
            </button>
          ))}
        </div>
        <button type="button" className="cg-btn-secondary cg-assess-back" onClick={back}>Back</button>
      </div>
    )
  }

  const t = tierIndex(offering, answers)
  const tier = offering.tiers[t]
  const picks = questions.map((q) => ({ q: q.text, a: q.options[answers[q.id]].label, level: q.options[answers[q.id]].level }))
  const summary = [
    `Schedule ${offering.schedule}: ${offering.name}`,
    `Tier: ${tier.name}, ${usd(tier.fee)} fixed, ${tier.window}`,
    ...picks.map((p) => `${p.q} ${p.a}`),
    ...(offering.addOn ? [`${offering.addOn.label}: ${retainer ? `yes, ${usd(offering.addOn.monthly)}/month` : 'no'}`] : []),
  ]

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const payload = {
      path: 'civitas-inquiry',
      inquiry_route: 'advisory',
      service_track: 'Advisory Engagement',
      org_name: data.get('org_name'),
      contact_name: data.get('contact_name'),
      contact_email: data.get('contact_email'),
      timeline: data.get('timeline'),
      notes: [...summary, '', String(data.get('notes') ?? '')].join('\n').trim(),
      price_schedule: offering!.schedule,
      price_tier: tier.name,
      price_fee: tier.fee,
      price_retainer_monthly: retainer ? offering!.addOn!.monthly : 0,
    }
    const problem = checkInquiry(payload)
    if (problem) {
      setErrorText(problemMessage(problem))
      setStatus('error')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) setErrorText(problemMessage(await res.json().catch(() => null)))
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setErrorText(problemMessage(null))
      setStatus('error')
    }
  }

  return (
    <div className="cg-assess" aria-live="polite">
      <p className="cg-eyebrow">Schedule {offering.schedule} · {offering.name}</p>
      <h2 className="cg-header-lg">{tier.name}</h2>
      <p className="cg-price">{usd(tier.fee)}</p>
      <p className="cg-body-md">Fixed fee · {tier.window}{retainer && offering.addOn ? ` · plus ${usd(offering.addOn.monthly)}/month retainer` : ''}</p>
      <p className="cg-body-md">{tier.scope}</p>

      <p className="cg-eyebrow mt-12">How your answers set the tier</p>
      <ul className="cg-bands">
        {picks.map((p) => (
          <li key={p.q} data-current>
            <span className="cg-key">{p.q}</span>
            {p.a} → {offering.tiers[Math.min(p.level, offering.tiers.length - 1)].name}
          </li>
        ))}
      </ul>
      <p className="cg-body-md">The highest tier any answer reaches is the tier you are quoted. No hourly rates, no discounts, no credits against other offerings.</p>

      <p className="cg-eyebrow mt-12">Every tier for this engagement</p>
      <ul className="cg-bands">
        {offering.tiers.map((x, i) => (
          <li key={x.name} data-current={i === t || undefined}>
            <span className="cg-key">{x.name} · {usd(x.fee)} · {x.window}</span>
            {x.scope}
          </li>
        ))}
      </ul>

      <p className="cg-eyebrow mt-12">What you receive</p>
      <ul className="cg-bullets">{offering.deliverables.map((d) => <li key={d} className="cg-body-md">{d}</li>)}</ul>
      <p className="cg-body-md">{offering.payment}</p>
      {offering.note && <p className="cg-body-md">{offering.note}</p>}

      {status === 'sent' ? (
        <div className="cg-card cg-form" role="status">
          <h3 className="cg-grid-title">Request Received</h3>
          <p className="cg-body-sm mt-3">The executive office will reply within one business day with the Schedule for this tier.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="cg-form space-y-8 mt-12" id="request-schedule">
          <h3 className="cg-header-md">Request This Schedule</h3>
          <p className="cg-notice">Zero-Payload Policy: Do not submit raw PII, PHI, or confidential production data.</p>
          <div className="grid gap-6 md:grid-cols-2">
            <Field label="Organization" name="org_name" required />
            <Field label="Contact Name" name="contact_name" required />
            <Field label="Contact Email" name="contact_email" type="email" required />
            <label className="block">
              <span className="cg-field-label">Timeline</span>
              <select name="timeline" defaultValue="" className="cg-input">
                <option value="" disabled>Select</option>
                {['Within 30 days', '1–3 months', '3–6 months', 'Exploratory'].map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </label>
          </div>
          <label className="block">
            <span className="cg-field-label">Notes</span>
            <textarea name="notes" rows={4} className="cg-input" placeholder="Context only. No personal, health or production data." />
          </label>
          {status === 'error' && <p className="cg-card cg-body-sm" role="alert">{errorText}</p>}
          <button type="submit" className="cg-btn" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : `Request the ${usd(tier.fee)} Schedule`}</button>
        </form>
      )}

      <div className="cg-cta-row">
        <button type="button" className="cg-btn-secondary" onClick={() => { setStep(0); setRetainer(null); setStatus('idle') }}>Change Answers</button>
        <button type="button" className="cg-btn-secondary" onClick={() => reset(null)}>Price Another Engagement</button>
        <Link href={offering.href} className="cg-btn-secondary">About the {offering.name}</Link>
      </div>
    </div>
  )
}

function Field({ label, name, type = 'text', required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="cg-field-label">{label}{required && ' *'}</span>
      <input name={name} type={type} required={required} className="cg-input" />
    </label>
  )
}
