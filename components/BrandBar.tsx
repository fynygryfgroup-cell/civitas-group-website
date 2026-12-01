"use client"
import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { usePathname } from 'next/navigation'
import { FRAME, HAIRLINE } from '@/lib/frame'
import { BASE, PRODUCT_CHIPS } from '@/lib/brand'
import { PRODUCT_FAMILY } from '@/lib/products'
import { StatusBadge } from './ui'
import { statusTone } from './DeckPage'

/** Sub-brand bar: the product family, fixed directly above the lower bar. Preview cards open upward. */
export default function BrandBar() {
  const [open, setOpen] = useState<string | null>(null)
  const [menu, setMenu] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(null)
    setMenu(false)
  }, [pathname])

  useEffect(() => {
    if (!open && !menu) return
    const close = () => {
      setOpen(null)
      setMenu(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    const onDown = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && close()
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
    }
  }, [open, menu])

  return (
    <nav className="cg-brandbar" aria-label="Product family" ref={ref} style={{ background: BASE }}>
      <button type="button" className="cg-brandbar-toggle" aria-expanded={menu} aria-controls="cg-brandbar-list" onClick={() => setMenu((v) => !v)}>
        The Product Family <span aria-hidden="true">{menu ? '\u25BE' : '\u25B4'}</span>
      </button>
      <ul id="cg-brandbar-list" className="cg-brandbar-list" data-open={menu || undefined}>
        {PRODUCT_FAMILY.map((p) => {
          const style = { '--cg-chip': PRODUCT_CHIPS[p.chip].hex } as CSSProperties
          const id = `family-${p.chip}`
          if (p.site) {
            return (
              <li key={p.name} style={style}>
                <a className="cg-family-item" href={p.site} target="_blank" rel="noopener">
                  <span className="cg-chip" aria-hidden="true" />
                  {p.name} <span aria-hidden="true">↗</span>
                </a>
              </li>
            )
          }
          const isOpen = open === p.name
          return (
            <li key={p.name} style={style} className="cg-family-popup-host">
              <button type="button" className="cg-family-item" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? null : p.name)}>
                <span className="cg-chip" aria-hidden="true" />
                {p.name}
              </button>
              <div id={id} role="region" aria-label={`${p.name} preview`} className="cg-family-card" hidden={!isOpen}>
                <p className="cg-family-name">{p.name}</p>
                <p className="cg-family-failure">{p.failure}</p>
                <p className="cg-body-sm">{p.body}</p>
                <div className="cg-family-card-foot">
                  <StatusBadge label={p.status} tone={statusTone(p.status)} />
                  <Link href={p.page} className="cg-link" onClick={() => setOpen(null)}>Product page</Link>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      <style dangerouslySetInnerHTML={{ __html: BRANDBAR_CSS }} />
    </nav>
  )
}

const BRANDBAR_CSS = `
.cg-brandbar{position:fixed;left:0;right:0;bottom:${FRAME.bottomMobile}px;height:${FRAME.brandBarMobile}px;z-index:118;display:flex;align-items:stretch;border-top:1px solid ${HAIRLINE};}
.cg-brandbar-toggle{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;border:0;font-size:9px;font-weight:400;letter-spacing:0.2em;text-transform:uppercase;color:#FFFFFF;}
.cg-brandbar-toggle:hover,.cg-brandbar-toggle:focus-visible,.cg-brandbar-toggle[aria-expanded="true"]{color:#D08A48;outline:none;}
.cg-brandbar-list{display:none;position:absolute;left:0;right:0;bottom:100%;max-height:calc(100vh - 220px);overflow-y:auto;margin:0;padding:0 1.25rem;list-style:none;background:${BASE};border-top:1px solid ${HAIRLINE};}
.cg-brandbar-list[data-open]{display:block;}
.cg-brandbar-list > li{position:relative;border-bottom:1px solid ${HAIRLINE};}
.cg-brandbar-list > li:last-child{border-bottom:0;}
.cg-brandbar .cg-family-item{width:100%;justify-content:flex-start;padding:0.9rem 0;}
.cg-brandbar .cg-family-card{position:static;transform:none;width:auto;margin-bottom:1rem;}
@media (min-width:${FRAME.desktopMin}px){
  .cg-brandbar{left:${FRAME.left}px;right:${FRAME.right}px;bottom:${FRAME.bottom}px;height:${FRAME.brandBar}px;border-left:1px solid ${HAIRLINE};border-right:1px solid ${HAIRLINE};}
  .cg-brandbar-toggle{display:none;}
  .cg-brandbar-list,.cg-brandbar-list[data-open]{display:flex;position:static;flex:1;align-items:stretch;justify-content:space-evenly;max-height:none;overflow:visible;padding:0 1rem;border:0;background:none;}
  .cg-brandbar-list > li{border:0;display:flex;}
  .cg-brandbar .cg-family-item{width:auto;padding:0 0.5rem;font-size:10px;letter-spacing:0.14em;white-space:nowrap;}
  .cg-brandbar .cg-family-card{position:absolute;bottom:calc(100% + 1px);left:50%;transform:translateX(-50%);margin:0;width:380px;max-height:calc(100vh - 300px);overflow-y:auto;}
  .cg-brandbar-list > li:first-child .cg-family-card{left:0;transform:none;}
  .cg-brandbar-list > li:last-child .cg-family-card{left:auto;right:0;transform:none;}
}
@media (min-width:${FRAME.desktopMin}px) and (max-width:1279px){
  .cg-brandbar .cg-family-item{font-size:9px;letter-spacing:0.08em;padding:0 0.25rem;gap:0.4rem;}
}
`
