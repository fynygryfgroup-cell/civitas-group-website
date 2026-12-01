"use client"
import { FRAME, HAIRLINE } from '@/lib/frame'
import { ACCENT, BASE, LEGAL_SECTIONS, MENU_SECTIONS } from '@/lib/brand'
import NavDropdown from './NavDropdown'

/** 36px sub-bar: exactly two triggers, MENU (left) and LEGAL (right). */
export default function SubBar() {
  return (
    <div className="cg-subbar-wrap">
      <nav className="cg-subbar" aria-label="Site">
        <div className="cg-subbar-left">
          <NavDropdown label="Menu" sections={MENU_SECTIONS} align="left" accordion />
        </div>
        <div className="cg-subbar-right">
          <NavDropdown label="Legal" sections={LEGAL_SECTIONS} align="right" />
        </div>
      </nav>
      <style dangerouslySetInnerHTML={{ __html: SUBBAR_CSS }} />
    </div>
  )
}

const SUBBAR_CSS = `
.cg-subbar{position:fixed;top:${FRAME.top}px;left:0;right:0;height:${FRAME.subBar}px;z-index:115;display:flex;align-items:stretch;justify-content:space-between;border-bottom:1px solid ${HAIRLINE};background:${BASE};}
.cg-subbar-left,.cg-subbar-right{display:flex;align-items:stretch;}
.cg-view-button{display:flex;align-items:center;border:0;border-left:1px solid ${HAIRLINE};font-size:9px;font-weight:400;text-transform:uppercase;letter-spacing:0.12em;color:#FFFFFF;padding:0 16px;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.cg-view-button:hover,.cg-view-button:focus-visible{color:${ACCENT};outline:none;}
.cg-view-button[data-active]{color:${BASE};background:${ACCENT};}
.cg-subbar-left .cg-view-button{border-left:0;border-right:1px solid ${HAIRLINE};}
@media (min-width:${FRAME.desktopMin}px){.cg-subbar{left:${FRAME.left}px;right:${FRAME.right}px;}}
@media (max-width:${FRAME.desktopMin - 1}px){.cg-view-button{padding:0 10px;font-size:8px;}}
@media (max-width:479px){
  .cg-subbar-left,.cg-subbar-right{flex:1;}
  .cg-view-button{flex:1;justify-content:center;padding:0 4px;}
}
`
