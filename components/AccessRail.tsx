"use client"
import { BASE } from '@/lib/brand'

/** Right rail: mirrors the left rail (styles live in SovereignNav). */
export default function AccessRail() {
  return <aside className="cg-rightrail cg-desktop-frame" aria-hidden="true" style={{ background: BASE }} />
}
