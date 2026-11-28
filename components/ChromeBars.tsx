"use client"
import Link from 'next/link'
import { FRAME, HAIRLINE } from '@/lib/frame'
import { ACCENT, ASSETS, BASE, IP_LINES, LEGAL_LINKS, SITE } from '@/lib/brand'

export default function ChromeBars() {
  return (
    <>
      {/* TOP BAR: sigil upper-left, 0.75in round, on a radial halo. */}
      <header className="cg-topbar" style={{ background: BASE }}>
        <Link href="/" aria-label={`${SITE.name} home`} className="cg-sigil-link">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ASSETS.sigil} alt="" width={144} height={144} className="cg-sigil" />
        </Link>
      </header>

      {/* BOTTOM BAR: company wordmark lower-left; legal links and IP notice bottom-right. */}
      <footer className="cg-bottombar" style={{ background: BASE }}>
        <div className="cg-bottombar-row">
          <Link href="/" aria-label={`${SITE.name} home`} className="cg-bottombar-mark">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ASSETS.wordmark} alt={SITE.name} width={1050} height={96} className="cg-wordmark-img" />
          </Link>
          <div className="cg-site-footer">
            <nav aria-label="Legal" className="cg-site-footer-links">
              {LEGAL_LINKS.map((l) => (
                <Link key={l.href} href={l.href}>{l.label}</Link>
              ))}
            </nav>
            <p className="cg-site-footer-ip">
              {IP_LINES.map((line) => <span key={line}>{line}</span>)}
            </p>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: BARS_CSS }} />
    </>
  )
}

const BARS_CSS = `
.cg-topbar{position:fixed;top:0;left:0;right:0;height:${FRAME.top}px;z-index:120;display:flex;align-items:center;padding:0 16px 0 12px;border-bottom:1px solid ${HAIRLINE};}
.cg-bottombar{position:fixed;bottom:0;left:0;right:0;height:${FRAME.bottom}px;z-index:120;display:flex;align-items:flex-end;padding:0 20px 0 0.1in;border-top:1px solid ${HAIRLINE};}
.cg-sigil-link,.cg-bottombar-mark{display:inline-flex;align-items:center;flex:none;}
.cg-sigil-link{justify-content:center;width:94px;height:94px;margin-left:-11px;border-radius:50%;background:radial-gradient(circle closest-side,rgba(255,255,255,0.55) 0%,rgba(255,255,255,0.5) 74%,rgba(229,229,229,0.32) 81%,${ACCENT}2E 90%,transparent 100%);}
.cg-sigil{display:block;height:0.75in;width:0.75in;border-radius:50%;}
.cg-bottombar-mark{line-height:0;padding-bottom:10px;}
.cg-wordmark-img{display:block;width:auto;height:0.85in;object-fit:contain;object-position:left bottom;max-width:min(calc(100vw - 0.1in - 400px),1200px);}
.cg-bottombar-row{display:flex;align-items:flex-end;gap:20px;width:100%;height:100%;}
.cg-site-footer{align-self:stretch;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end;gap:6px;min-width:0;margin-left:auto;padding:18px 0 10px;text-align:right;}
.cg-site-footer-links{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:0 18px;}
.cg-site-footer-links a{font-size:10px;font-weight:400;letter-spacing:0.14em;text-transform:uppercase;color:#FFFFFF;transition:color 200ms ease-in-out;}
.cg-site-footer-links a:hover,.cg-site-footer-links a:focus-visible{color:${ACCENT};outline:none;}
.cg-site-footer-ip{display:flex;flex-direction:column;font-size:10px;font-weight:300;letter-spacing:0.06em;color:#E5E5E5;line-height:1.4;}
.cg-site-footer-ip span:first-child{color:${ACCENT};font-weight:400;letter-spacing:0.14em;}
@media (max-width:${FRAME.desktopMin - 1}px){
  .cg-bottombar{height:${FRAME.bottomMobile}px;padding:0 10px 0 0.1in;}
  .cg-bottombar-row{gap:10px;}
  .cg-bottombar-mark{padding-bottom:8px;}
  .cg-sigil{height:56px;width:56px;}
  .cg-sigil-link{width:74px;height:74px;margin-left:-9px;}
  .cg-wordmark-img{height:32px;max-width:calc(100vw - 0.1in - 200px);}
  .cg-site-footer{flex:none;gap:1px;padding:6px 0 4px;}
  .cg-site-footer-links{flex-wrap:nowrap;gap:0 10px;}
  .cg-site-footer-links a,.cg-site-footer-ip{font-size:7px;}
}
`
