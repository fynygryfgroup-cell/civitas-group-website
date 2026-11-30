"use client"
import { useEffect, useState } from 'react'
import InquiryForm, { ROUTES, type RouteId } from './InquiryForm'

const DOORS: Record<RouteId, string> = {
  enterprise: 'Inquire regarding RECORD, CLEARANCE, and TRIBUNAL design-partner onboarding, enterprise licensing, or white-label partner arrangements. Expected response: one business day, with a qualification call and demonstration access.',
  'public-sector': 'Request executive briefings, demonstration environment access, or technical security documentation under confidentiality terms. Expected response: one business day, with documentation routed under NDA.',
  advisory: 'Schedule an Exposure Audit discovery call (30 minutes), an Executive Governance Briefing, implementation workshops, or co-sponsorship discussions. Expected response: one business day, with two proposed call times.',
}

export default function ContactRouter() {
  const [route, setRoute] = useState<RouteId>('advisory')

  useEffect(() => {
    const r = new URLSearchParams(window.location.search).get('route')
    if (r && ROUTES.some((x) => x.id === r)) setRoute(r as RouteId)
  }, [])

  function choose(r: RouteId) {
    setRoute(r)
    document.getElementById('inquiry-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <div className="cg-doors">
        {ROUTES.map((r) => (
          <div key={r.id} className="cg-door" data-active={route === r.id ? '' : undefined}>
            <p className="cg-card-title">{r.label}</p>
            <p className="cg-body-sm">{DOORS[r.id]}</p>
            <button type="button" className={route === r.id ? 'cg-btn' : 'cg-btn-secondary'} onClick={() => choose(r.id)} aria-pressed={route === r.id}>
              {route === r.id ? 'Selected' : 'Choose This Route'}
            </button>
          </div>
        ))}
      </div>
      <div id="inquiry-form">
        <InquiryForm route={route} onRouteChange={setRoute} />
      </div>
    </>
  )
}
