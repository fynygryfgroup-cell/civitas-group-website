import ChromeBars from './ChromeBars'
import SubBar from './SubBar'
import SovereignNav from './SovereignNav'
import AccessRail from './AccessRail'
import { FRAME } from '@/lib/frame'

const CONTENT_TOP = FRAME.top + FRAME.subBar

export default function GlobalFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-void">
      <ChromeBars />
      <SubBar />
      <SovereignNav />
      <AccessRail />
      <main id="content" className="cg-frame-body" style={{ paddingTop: CONTENT_TOP }}>
        <div className="cg-content">{children}</div>
      </main>
      <style dangerouslySetInnerHTML={{ __html: FRAME_CSS }} />
    </div>
  )
}

const FRAME_CSS = `
.cg-frame-body{padding-bottom:${FRAME.bottomMobile}px;}
html{scroll-padding-top:${CONTENT_TOP + 16}px;scroll-behavior:smooth;}
@media (min-width:${FRAME.desktopMin}px){
  .cg-frame-body{padding-bottom:${FRAME.bottom}px;}
  .cg-content{margin-left:${FRAME.left}px;margin-right:${FRAME.right}px;}
}
`
