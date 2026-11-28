// Server-side n8n relay shared with functions/api/inquiry.ts. Mirrors
// rtfct-website lib/provisioning.ts (forwardToN8n + resolveWebhookBase), but
// reads a Pages Function env object instead of process.env.

export interface RelayEnv {
  /** Full URL of the inquiry webhook. Wins over the base + path pair below. */
  N8N_INQUIRY_WEBHOOK_URL?: string
  N8N_WEBHOOK_URL?: string
  NEXT_PUBLIC_N8N_WEBHOOK_URL?: string
}

const DEFAULT_WEBHOOK_BASE = 'https://helix.fynygryfgroup.com/webhook'

/** Resolve the n8n webhook base URL, trailing slash stripped. */
export function resolveWebhookBase(env: RelayEnv): string {
  const raw = env.N8N_WEBHOOK_URL || env.NEXT_PUBLIC_N8N_WEBHOOK_URL || DEFAULT_WEBHOOK_BASE
  return raw.replace(/\/+$/, '')
}

export function resolveWebhookUrl(env: RelayEnv, path: string): string {
  if (env.N8N_INQUIRY_WEBHOOK_URL) return env.N8N_INQUIRY_WEBHOOK_URL
  return `${resolveWebhookBase(env)}/${path.replace(/^\/+/, '')}`
}

/** Forward a payload to n8n. Network failures resolve to ok:false, status 0. */
export async function forwardToN8n(
  env: RelayEnv,
  path: string,
  payload: Record<string, unknown>,
): Promise<{ ok: boolean; status: number }> {
  try {
    const res = await fetch(resolveWebhookUrl(env, path), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    return { ok: res.ok, status: res.status }
  } catch {
    return { ok: false, status: 0 }
  }
}
