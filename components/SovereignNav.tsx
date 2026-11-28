"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FRAME, HAIRLINE } from '@/lib/frame'
import { NAV } from '@/lib/brand'

/** Left rail: seven equal slots; the first five index the site sections. */
export default function SovereignNav() {
  const pathname = (usePathname().replace(/\/+$/, '') || '/')
  const slots = Array.from({ length: FRAME.railSlots }, (_, i) => NAV[i] ?? null)

  return (
    <aside className="cg-rail cg-rail-left" aria-label="Section index">
      {slots.map((item, i) =>
        item ? (
          <Link
            key={item.href}
            href={item.href}
            className="cg-rail-slot cg-rail-link"
            title={item.label}
            aria-label={item.label}
            data-active={(item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)) || undefined}
          >
            {String(i + 1).padStart(2, '0')}
          </Link>
        ) : (
          <span key={`empty-${i}`} className="cg-rail-slot" aria-hidden="true" />
        ),
      )}
      <style dangerouslySetInnerHTML={{ __html: RAIL_CSS }} />
    </aside>
  )
}

export const RAIL_CSS = `
.cg-rail{display:none;}
@media (min-width:${FRAME.desktopMin}px){
  .cg-rail{position:fixed;top:${FRAME.top}px;bottom:${FRAME.bottom}px;z-index:110;display:flex;flex-direction:column;background:#090909;}
  .cg-rail-left{left:0;width:${FRAME.left}px;border-right:1px solid ${HAIRLINE};}
  .cg-rail-right{right:0;width:${FRAME.right}px;border-left:1px solid ${HAIRLINE};}
  .cg-rail-slot{flex:1 1 0;display:flex;align-items:center;justify-content:center;border-bottom:1px solid ${HAIRLINE};}
  .cg-rail-slot:nth-child(${FRAME.railSlots}){border-bottom:0;}
  .cg-rail-link{font-size:10px;font-weight:400;letter-spacing:0.12em;color:#8B9095;transition:color 200ms ease-in-out;}
  .cg-rail-link:hover,.cg-rail-link:focus-visible{color:#A5824A;outline:none;}
  .cg-rail-link[data-active]{color:#A5824A;background:rgba(165,130,74,0.08);}
}
`
