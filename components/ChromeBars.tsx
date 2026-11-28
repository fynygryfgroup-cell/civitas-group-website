"use client"
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FRAME, HAIRLINE } from '@/lib/frame'
import { LEGAL, NAV, RTFCT_URL } from '@/lib/brand'

function isActive(pathname: string, href: string) {
  const p = pathname.replace(/\/+$/, '') || '/'
  return href === '/' ? p === '/' : p.startsWith(href)
}

export default function ChromeBars() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => setMenuOpen(false), [pathname])

  return (
    <>
      {/* TOP BAR: wordmark, primary nav, external RTFCT badge. */}
      <header className="cg-topbar">
        <Link href="/" aria-label="CIVITAS GROUP home" className="cg-topbar-mark">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/civitas-group-wordmark-white.svg" alt="CIVITAS GROUP" className="cg-wordmark" />
        </Link>

        <nav className="cg-topnav" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="cg-topnav-link"
              data-active={isActive(pathname, item.href) || undefined}
              aria-current={isActive(pathname, item.href) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
          <a href={RTFCT_URL} className="cg-rtfct-badge" target="_blank" rel="noopener">
            RTFCT.NET <span aria-hidden="true">→</span>
          </a>
        </nav>

        <button
          type="button"
          className="cg-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="cg-mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </header>

      {menuOpen && (
        <nav id="cg-mobile-menu" className="cg-mobile-menu" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="cg-mobile-link"
              data-active={isActive(pathname, item.href) || undefined}
              aria-current={isActive(pathname, item.href) ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a href={RTFCT_URL} className="cg-mobile-link cg-mobile-rtfct" target="_blank" rel="noopener">
            RTFCT.NET →
          </a>
        </nav>
      )}

      {/* BOTTOM BAR: sponsor wordmark and IP notice. */}
      <footer className="cg-bottombar">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/fynygryf-group-wordmark-embossed-white.png"
          alt="FYNYGRYF GROUP"
          className="cg-sponsor-mark"
        />
        <div className="cg-bottom-legal">
          <span className="cg-bottom-sponsor">{LEGAL.sponsorLine}</span>
          <span className="cg-bottom-copy">{LEGAL.copyright}</span>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: BARS_CSS }} />
    </>
  )
}

const BARS_CSS = `
.cg-topbar{position:fixed;top:0;left:0;right:0;height:${FRAME.top}px;z-index:120;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:0 24px;background:#090909;border-bottom:1px solid ${HAIRLINE};}
.cg-topbar-mark{display:inline-flex;align-items:center;}
.cg-wordmark{height:26px;width:auto;display:block;}
.cg-topnav{display:none;align-items:center;gap:4px;}
.cg-topnav-link{font-size:11px;font-weight:400;letter-spacing:0.16em;text-transform:uppercase;color:#FFFFFF;padding:10px 14px;border-bottom:1px solid transparent;transition:color 200ms ease-in-out,border-color 200ms ease-in-out;}
.cg-topnav-link:hover,.cg-topnav-link:focus-visible{color:#A5824A;outline:none;}
.cg-topnav-link[data-active]{color:#A5824A;border-bottom-color:#A5824A;}
.cg-rtfct-badge{margin-left:16px;font-size:11px;font-weight:400;letter-spacing:0.16em;color:#A5824A;border:1px solid #A5824A;padding:9px 14px;transition:background-color 200ms ease-in-out,color 200ms ease-in-out;}
.cg-rtfct-badge:hover,.cg-rtfct-badge:focus-visible{background:#A5824A;color:#090909;outline:none;}
.cg-menu-toggle{font-size:11px;font-weight:400;letter-spacing:0.16em;text-transform:uppercase;color:#FFFFFF;background:transparent;border:1px solid ${HAIRLINE};padding:9px 14px;cursor:pointer;}
.cg-menu-toggle[aria-expanded="true"]{border-color:#A5824A;color:#A5824A;}
.cg-mobile-menu{position:fixed;top:${FRAME.top + FRAME.subBar}px;left:0;right:0;z-index:118;display:flex;flex-direction:column;background:#090909;border-bottom:1px solid ${HAIRLINE};}
.cg-mobile-link{font-size:12px;font-weight:400;letter-spacing:0.16em;text-transform:uppercase;padding:16px 24px;border-top:1px solid ${HAIRLINE};color:#FFFFFF;}
.cg-mobile-link[data-active],.cg-mobile-rtfct{color:#A5824A;}
.cg-bottombar{position:fixed;bottom:0;left:0;right:0;height:${FRAME.bottomMobile}px;z-index:120;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:6px;padding:0 16px;background:#090909;border-top:1px solid ${HAIRLINE};}
.cg-sponsor-mark{height:14px;width:auto;max-width:70vw;display:block;}
.cg-bottom-legal{display:flex;flex-wrap:wrap;column-gap:12px;row-gap:0;font-size:8px;line-height:1.4;letter-spacing:0.12em;color:#BBB5AD;}
.cg-bottom-sponsor{font-weight:400;text-transform:uppercase;color:#A5824A;}
.cg-bottom-copy{font-weight:300;}
@media (min-width:${FRAME.desktopMin}px){
  .cg-topbar{padding:0 ${FRAME.right}px 0 ${FRAME.left}px;}
  .cg-wordmark{height:30px;}
  .cg-topnav{display:flex;}
  .cg-menu-toggle,.cg-mobile-menu{display:none;}
  .cg-bottombar{height:${FRAME.bottom}px;flex-direction:row;align-items:center;justify-content:space-between;padding:0 ${FRAME.right}px 0 ${FRAME.left}px;}
  .cg-sponsor-mark{height:44px;max-width:50vw;}
  .cg-bottom-legal{flex-direction:column;align-items:flex-end;gap:6px;font-size:11px;letter-spacing:0.14em;}
}
`
