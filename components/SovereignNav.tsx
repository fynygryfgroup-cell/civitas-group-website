"use client"
import { FRAME, HAIRLINE } from '@/lib/frame'
import { BASE } from '@/lib/brand'

/** Left rail: 54px, desktop only, empty structural column with a hairline on its inner edge. */
export default function SovereignNav() {
  return (
    <>
      <aside className="cg-leftrail cg-desktop-frame" aria-hidden="true" style={{ background: BASE }} />
      <style dangerouslySetInnerHTML={{ __html: NAV_CSS }} />
    </>
  )
}

const NAV_CSS = `
.cg-desktop-frame{display:none;}
@media (min-width:${FRAME.desktopMin}px){
  .cg-desktop-frame{display:block;}
  .cg-leftrail{position:fixed;top:${FRAME.top}px;bottom:${FRAME.bottom + FRAME.brandBar}px;left:0;width:${FRAME.left}px;z-index:110;border-right:1px solid ${HAIRLINE};}
  .cg-rightrail{position:fixed;top:${FRAME.top}px;bottom:${FRAME.bottom + FRAME.brandBar}px;right:0;width:${FRAME.right}px;z-index:110;border-left:1px solid ${HAIRLINE};}
}
`
