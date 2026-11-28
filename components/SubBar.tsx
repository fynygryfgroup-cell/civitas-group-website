"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FRAME, HAIRLINE } from '@/lib/frame'
import { subBarFor } from '@/lib/subbar'

export default function SubBar() {
  const pathname = usePathname()
  const { title, actions } = subBarFor(pathname)

  return (
    <nav className="cg-subbar" aria-label="Page actions">
      <span className="cg-subbar-title">{title}</span>
      <div className="cg-subbar-actions">
        {actions.map((a) =>
          a.href.startsWith('#') ? (
            <a key={a.href} href={a.href} className="cg-subbar-action" data-primary={a.primary || undefined}>
              {a.label}
            </a>
          ) : (
            <Link key={a.href} href={a.href} className="cg-subbar-action" data-primary={a.primary || undefined}>
              {a.label}
            </Link>
          ),
        )}
      </div>
      <style dangerouslySetInnerHTML={{ __html: SUBBAR_CSS }} />
    </nav>
  )
}

const SUBBAR_CSS = `
.cg-subbar{position:fixed;top:${FRAME.top}px;left:0;right:0;height:${FRAME.subBar}px;z-index:115;display:flex;align-items:stretch;justify-content:space-between;background:#090909;border-bottom:1px solid ${HAIRLINE};}
.cg-subbar-title{display:flex;align-items:center;padding:0 16px;font-size:10px;font-weight:400;letter-spacing:0.18em;text-transform:uppercase;color:#9B8B7D;border-right:1px solid ${HAIRLINE};}
.cg-subbar-actions{display:flex;align-items:stretch;}
.cg-subbar-action{display:none;align-items:center;padding:0 16px;font-size:10px;font-weight:400;letter-spacing:0.14em;text-transform:uppercase;color:#FFFFFF;border-left:1px solid ${HAIRLINE};transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.cg-subbar-action[data-primary]{display:flex;color:#A5824A;}
.cg-subbar-action:hover,.cg-subbar-action:focus-visible{color:#A5824A;outline:none;}
.cg-subbar-action[data-primary]:hover,.cg-subbar-action[data-primary]:focus-visible{background:#A5824A;color:#090909;}
@media (min-width:${FRAME.desktopMin}px){
  .cg-subbar{left:${FRAME.left}px;right:${FRAME.right}px;}
  .cg-subbar-action{display:flex;}
}
`
