# CIVITAS GROUP LLC — corporate site

Next.js (App Router) + TypeScript + Tailwind CSS, exported as static HTML to Cloudflare Pages.
The only server code is the Pages Function `functions/api/inquiry.ts`, which relays the contact form to n8n.

## Commands

```bash
npm install
npm run dev          # http://localhost:3000 (no /api/inquiry under next dev)
npm run build        # static export to out/
npm run preview      # build + wrangler pages dev out (serves the Pages Function)
npm run typecheck
npm run audit:terms  # banned-term audit over the whole repo
npm run audit:ui     # font-weight / radius / shadow / typeface audit (source + built CSS)
```

## Inquiry relay

`POST /api/inquiry` accepts JSON with `path: "civitas-inquiry"` (the only allowlisted path).
The path is stripped, `timestamp` (ISO) and `source: "civitasgroup.com"` are added, and the payload is forwarded to:

1. `N8N_INQUIRY_WEBHOOK_URL` (full URL), else
2. `N8N_WEBHOOK_URL` + `/civitas-inquiry`, else
3. `NEXT_PUBLIC_N8N_WEBHOOK_URL` + `/civitas-inquiry`, else
4. `https://helix.fynygryfgroup.com/webhook/civitas-inquiry`.

Set these as Pages environment variables.

## Deploy

```bash
npm run build
npx wrangler pages deploy out --project-name civitas-group-website --branch <branch>
```

Pages project `civitas-group-website` lives on the CIVITAS GROUP LLC Cloudflare account; production branch `main`.

## Frame and brand

- `lib/frame.ts` is copied verbatim from `rtfct-website` (96 / 36 / 54 / 120 / 64, 7 rail slots, 1024px desktop).
- Palette from `brand-center` `CIVITAS_PALETTE` on Void Black `#090909`, Civic Bronze `#A5824A` accent.
- Montserrat only, weights 100 / 200 / 300 / 400. Tailwind preflight is replaced by an own reset in `app/globals.css`.
- Wordmarks in `public/brand/` come from the Brand Center R2 bucket.
