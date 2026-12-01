"use client"
import { useState, type FormEvent } from 'react'
import { checkInquiry, problemMessage } from '@/lib/inquiry-check'

const SECTORS = ['Healthcare', 'Financial Services', 'Legal', 'Government & Public Sector', 'Technology', 'Other']
const TRACKS = ['EXFCT (RECORD / CLEARANCE / TRIBUNAL)', 'Regulation Registry', 'CIVITAS HEART', 'Advisory Engagement', 'Partnership']
const TRIGGERS = ['EU AI Act', 'Colorado AI Act', 'HIPAA', 'GDPR', 'NIST AI RMF', 'ISO/IEC 42001', 'State privacy laws']
const TIMELINES = ['Within 30 days', '1–3 months', '3–6 months', 'Exploratory']

type Status = 'idle' | 'sending' | 'sent' | 'error'

export const ROUTES = [
  { id: 'enterprise', label: 'Enterprise & EXFCT Licensing' },
  { id: 'public-sector', label: 'Public-Sector & Regulatory Reviews' },
  { id: 'advisory', label: 'Advisory, Training & Partnerships' },
] as const

export type RouteId = (typeof ROUTES)[number]['id']

export default function InquiryForm({ route, onRouteChange }: { route?: RouteId; onRouteChange?: (r: RouteId) => void }) {
  const [status, setStatus] = useState<Status>('idle')
  const [errorText, setErrorText] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const payload = {
      path: 'civitas-inquiry',
      inquiry_route: data.get('inquiry_route'),
      org_name: data.get('org_name'),
      contact_name: data.get('contact_name'),
      contact_email: data.get('contact_email'),
      sector: data.get('sector'),
      service_track: data.get('service_track'),
      regulatory_triggers: data.getAll('regulatory_triggers'),
      timeline: data.get('timeline'),
      notes: data.get('notes'),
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

  if (status === 'sent') {
    return (
      <div className="cg-card cg-form" role="status">
        <h3 className="cg-grid-title">Inquiry Received</h3>
        <p className="cg-body-sm mt-3">Thank you. The executive office will reply to the address you provided.</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="cg-form space-y-8">
      <p id="zero-payload" className="cg-notice">Zero-Payload Policy: Do not submit raw PII, PHI, or confidential production data.</p>

      <label className="block">
        <span className="cg-field-label">Inquiry Route</span>
        <select
          name="inquiry_route"
          className="cg-input"
          value={route ?? 'advisory'}
          onChange={(e) => onRouteChange?.(e.target.value as RouteId)}
        >
          {ROUTES.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
        </select>
      </label>

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Organization" name="org_name" required />
        <Field label="Contact Name" name="contact_name" required />
        <Field label="Contact Email" name="contact_email" type="email" required />
        <Select label="Sector" name="sector" options={SECTORS} />
        <Select label="Service Track" name="service_track" options={TRACKS} />
        <Select label="Timeline" name="timeline" options={TIMELINES} />
      </div>

      <fieldset>
        <legend className="cg-field-label mb-4">Regulatory Triggers</legend>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TRIGGERS.map((t) => (
            <label key={t} className="cg-check">
              <input type="checkbox" name="regulatory_triggers" value={t} />
              <span>{t}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="cg-field-label">Notes</span>
        <textarea name="notes" rows={5} className="cg-input" placeholder="Context only. No personal, health or production data." />
      </label>

      {status === 'error' && (
        <p className="cg-card cg-body-sm" role="alert">
          {errorText}
        </p>
      )}

      <button type="submit" className="cg-btn" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Submit Inquiry'}
      </button>
    </form>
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

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block">
      <span className="cg-field-label">{label}</span>
      <select name={name} required defaultValue="" className="cg-input">
        <option value="" disabled>Select</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  )
}
