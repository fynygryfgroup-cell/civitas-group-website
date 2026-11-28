"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'
import { HAIRLINE } from '@/lib/frame'
import { ACCENT, BASE, type MenuSection } from '@/lib/brand'

interface NavDropdownProps {
  label: string
  sections: MenuSection[]
  align: 'left' | 'right'
}

const isExternal = (href: string) => /^https?:\/\//.test(href)
const norm = (p: string) => p.replace(/\/+$/, '') || '/'

/** Sub-bar drop-down. Each section is one column, so the panel grows into a mega-menu. */
export default function NavDropdown({ label, sections, align }: NavDropdownProps) {
  const pathname = norm(usePathname())
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const hrefs = sections.flatMap((s) => s.links.map((l) => l.href)).filter((h) => !isExternal(h) && h !== '/')
  const active = hrefs.some((h) => pathname === h || pathname.startsWith(`${h}/`))

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className="cg-dropdown" data-align={align}>
      <button
        type="button"
        className="cg-view-button"
        aria-expanded={open}
        aria-controls={panelId}
        data-active={active || undefined}
        onClick={() => setOpen((v) => !v)}
      >
        {label} <span aria-hidden="true" className="cg-dropdown-caret">{open ? '\u25B4' : '\u25BE'}</span>
      </button>
      {open && (
        <div id={panelId} className="cg-dropdown-panel">
          {sections.map((s) => (
            <div key={s.heading} className="cg-dropdown-section">
              {sections.length > 1 && <p className="cg-dropdown-heading">{s.heading}</p>}
              <ul>
                {s.links.map((l) => (
                  <li key={l.href}>
                    {isExternal(l.href) ? (
                      <a href={l.href} target="_blank" rel="noopener">{l.label}</a>
                    ) : (
                      <Link
                        href={l.href}
                        aria-current={pathname === l.href ? 'page' : undefined}
                        onClick={() => setOpen(false)}
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      <style dangerouslySetInnerHTML={{ __html: DROPDOWN_CSS }} />
    </div>
  )
}

const DROPDOWN_CSS = `
.cg-dropdown{position:relative;display:flex;align-items:stretch;}
.cg-dropdown-caret{margin-left:8px;font-size:8px;}
.cg-dropdown-panel{position:absolute;top:100%;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(220px,auto);gap:0 24px;padding:6px 0;background:${BASE};border:1px solid ${HAIRLINE};z-index:130;}
.cg-dropdown[data-align="left"] .cg-dropdown-panel{left:0;text-align:left;}
.cg-dropdown[data-align="right"] .cg-dropdown-panel{right:0;min-width:260px;text-align:right;}
.cg-dropdown-heading{padding:10px 16px 4px;font-size:9px;font-weight:400;letter-spacing:0.2em;text-transform:uppercase;color:${ACCENT};}
.cg-dropdown-panel a{display:block;padding:10px 16px;font-size:10px;font-weight:400;letter-spacing:0.12em;text-transform:uppercase;color:#FFFFFF;transition:color 200ms ease-in-out;}
.cg-dropdown-panel a:hover,.cg-dropdown-panel a:focus-visible,.cg-dropdown-panel a[aria-current]{color:${ACCENT};outline:none;}
@media (max-width:479px){.cg-dropdown{flex:1;}.cg-dropdown-panel{grid-auto-flow:row;min-width:calc(100vw - 2px);}.cg-dropdown[data-align="left"] .cg-dropdown-panel{left:0;}.cg-dropdown[data-align="right"] .cg-dropdown-panel{right:0;}}
`
