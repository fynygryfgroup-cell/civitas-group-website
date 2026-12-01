"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FRAME, HAIRLINE } from '@/lib/frame'
import { ACCENT, BASE, MENU_SECTIONS, PRIMARY_NAV } from '@/lib/brand'
import NavDropdown from './NavDropdown'

const norm = (p: string) => p.replace(/\/+$/, '') || '/'

/** Navigation bar under the top bar: right-justified dropdowns on desktop, one MENU accordion below it. */
export default function SubBar() {
  const pathname = norm(usePathname())
  return (
    <div className="cg-subbar-wrap">
      <nav className="cg-subbar" aria-label="Primary">
        <div className="cg-subbar-desktop">
          {PRIMARY_NAV.map((s, i) =>
            s.links.length === 1 && s.links[0].href ? (
              <Link key={s.heading} href={s.links[0].href} className="cg-view-button" data-active={pathname === s.links[0].href || undefined}>{s.heading}</Link>
            ) : (
              <NavDropdown key={s.heading} label={s.heading} sections={[s]} align={i >= PRIMARY_NAV.length - 2 ? 'right' : 'left'} />
            ),
          )}
          <Link href="/contact" className="cg-view-button" data-active={pathname === '/contact' || undefined}>Contact</Link>
        </div>
        <div className="cg-subbar-mobile">
          <NavDropdown label="Menu" sections={MENU_SECTIONS} align="right" accordion />
        </div>
      </nav>
      <style dangerouslySetInnerHTML={{ __html: SUBBAR_CSS }} />
    </div>
  )
}

const SUBBAR_CSS = `
.cg-subbar{position:fixed;top:${FRAME.top}px;left:0;right:0;height:${FRAME.subBar}px;z-index:115;display:flex;align-items:stretch;justify-content:flex-end;border-bottom:1px solid ${HAIRLINE};background:${BASE};}
.cg-subbar-desktop,.cg-subbar-mobile{display:flex;align-items:stretch;}
.cg-subbar-desktop{display:none;}
.cg-view-button{display:flex;align-items:center;border:0;border-left:1px solid ${HAIRLINE};font-size:10px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;padding:0 18px;white-space:nowrap;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.cg-view-button:hover,.cg-view-button:focus-visible,.cg-view-button[aria-expanded="true"]{color:#D08A48;outline:none;}
.cg-view-button[data-active]{color:#FFFFFF;background:${ACCENT};}
@media (min-width:${FRAME.desktopMin}px){
  .cg-subbar{left:${FRAME.left}px;right:${FRAME.right}px;}
  .cg-subbar-desktop{display:flex;}
  .cg-subbar-mobile{display:none;}
}
@media (max-width:479px){
  .cg-subbar-mobile{flex:1;}
  .cg-subbar-mobile .cg-view-button{flex:1;justify-content:center;border-left:0;}
}
`
