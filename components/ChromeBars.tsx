"use client"
import Link from 'next/link'
import { FRAME, HAIRLINE } from '@/lib/frame'
import { ACCENT, ASSETS, BASE, IP_LINES, SITE } from '@/lib/brand'

export default function ChromeBars() {
  return (
    <>
      {/* TOP BAR: sigil upper-left on a radial halo; navigation lives in the bar below. */}
      <header className="cg-topbar" style={{ background: BASE }}>
        <Link href="/" aria-label={`${SITE.name} home`} className="cg-sigil-link">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ASSETS.sigil} alt="" width={144} height={144} className="cg-sigil" />
        </Link>
      </header>

      {/* LOWER BAR: 1in, company wordmark lower-left (0.75in max), IP notice bottom-right. */}
      <footer className="cg-bottombar" style={{ background: BASE }}>
        <div className="cg-bottombar-row">
          <Link href="/" aria-label={`${SITE.name} home`} className="cg-bottombar-mark">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ASSETS.wordmark} alt={SITE.name} width={1050} height={96} className="cg-wordmark-img" />
          </Link>
          <p className="cg-site-footer-ip">
            {IP_LINES.map((line) => <span key={line}>{line}</span>)}
          </p>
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
.cg-sigil-link{justify-content:center;width:68px;height:68px;margin-left:-6px;border-radius:50%;background:radial-gradient(circle closest-side,rgba(255,255,255,0.55) 0%,rgba(255,255,255,0.5) 74%,rgba(229,229,229,0.32) 81%,${ACCENT}2E 90%,transparent 100%);}
.cg-sigil{display:block;height:54px;width:54px;border-radius:50%;}
.cg-bottombar-mark{line-height:0;padding-bottom:12px;min-width:0;}
.cg-wordmark-img{display:block;width:auto;height:0.75in;object-fit:contain;object-position:left bottom;max-width:min(calc(100vw - 0.1in - 340px),820px);}
.cg-bottombar-row{display:flex;align-items:flex-end;gap:20px;width:100%;height:100%;}
.cg-site-footer-ip{display:flex;flex-direction:column;flex:none;margin-left:auto;padding-bottom:12px;font-size:10px;font-weight:300;letter-spacing:0.06em;color:#E5E5E5;line-height:1.5;text-align:right;}
.cg-site-footer-ip span:first-child{color:${ACCENT};font-weight:400;letter-spacing:0.14em;}
@media (max-width:${FRAME.desktopMin - 1}px){
  .cg-bottombar{height:${FRAME.bottomMobile}px;padding:0 10px 0 0.1in;}
  .cg-bottombar-row{gap:10px;}
  .cg-bottombar-mark{flex:1 1 auto;padding-bottom:10px;}
  .cg-wordmark-img{height:28px;max-width:min(320px, calc(100vw - 0.1in - 170px));}
  .cg-site-footer-ip{font-size:8px;padding-bottom:8px;}
}
`
