"use client"
import ChromeBars from './ChromeBars'
import SovereignNav from './SovereignNav'
import AccessRail from './AccessRail'
import SubBar from './SubBar'
import BrandBar from './BrandBar'
import { FRAME } from '@/lib/frame'
import { BASE } from '@/lib/brand'

const CONTENT_TOP = FRAME.top + FRAME.subBar

// CORPORATE WEBSITE FRAME (brand-center src/data/frames.ts), reference fynygryfgroup-core-website.
export default function GlobalFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen" style={{ background: BASE }}>
      <ChromeBars />
      <SovereignNav />
      <AccessRail />
      <SubBar />
      <BrandBar />
      <div className="cg-frame-body min-h-screen" style={{ paddingTop: CONTENT_TOP }}>
        <div className="cg-content">{children}</div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: FRAME_CSS }} />
    </div>
  )
}

const FRAME_CSS = `
.cg-frame-body{padding-bottom:${FRAME.bottomMobile + FRAME.brandBarMobile}px;}
@media (min-width:${FRAME.desktopMin}px){
  .cg-content{margin-left:${FRAME.left}px;margin-right:${FRAME.right}px;}
  .cg-frame-body{padding-bottom:${FRAME.bottom + FRAME.brandBar}px;}
}
`
