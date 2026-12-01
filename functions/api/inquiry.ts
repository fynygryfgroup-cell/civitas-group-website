import { forwardToN8n, type RelayEnv } from '../../lib/relay'

// Same-origin relay for the /contact inquiry form (mirrors rtfct-website
// app/api/webhook-proxy). The browser never sees the n8n URL; CSP keeps
// connect-src 'self'. Allowlisted paths stop it being an open relay.
const ALLOWED_PATHS = new Set(['civitas-inquiry'])
const DEFAULT_PATH = 'civitas-inquiry'
const REQUIRED = ['org_name', 'contact_name', 'contact_email'] as const
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export const onRequest: PagesFunction<RelayEnv> = async ({ request, env }) => {
  if (request.method !== 'POST') {
    return Response.json({ ok: false, error: 'method_not_allowed' }, { status: 405, headers: { Allow: 'POST' } })
  }
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400 })
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return Response.json({ ok: false, error: 'invalid_body' }, { status: 400 })
  }

  const rawPath = typeof body.path === 'string' ? body.path : DEFAULT_PATH
  const path = rawPath.replace(/^\/+/, '')
  if (!ALLOWED_PATHS.has(path)) {
    return Response.json({ ok: false, error: 'unknown_path' }, { status: 400 })
  }

  // Mirrors the form's required fields so blank or scripted posts never reach the mailboxes.
  const missing = REQUIRED.filter((f) => !text(body[f]))
  if (missing.length) {
    return Response.json({ ok: false, error: 'missing_fields', fields: missing }, { status: 400 })
  }
  if (!EMAIL.test(text(body.contact_email))) {
    return Response.json({ ok: false, error: 'invalid_email' }, { status: 400 })
  }

  const { path: _ignored, ...payload } = body
  void _ignored
  const relay = await forwardToN8n(env, path, {
    timestamp: new Date().toISOString(),
    ...payload,
    source: 'civitasllc.com',
  })

  return Response.json({ ok: relay.ok, status: relay.status }, { status: relay.ok ? 200 : 502 })
}

