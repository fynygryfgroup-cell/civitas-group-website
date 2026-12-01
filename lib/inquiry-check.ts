// Shared by the inquiry forms and the /api/inquiry relay so both apply the same rules.

export const REQUIRED_FIELDS = { org_name: 'Organization', contact_name: 'Contact Name', contact_email: 'Contact Email' } as const
type Required = keyof typeof REQUIRED_FIELDS

export type InquiryProblem = { error: 'missing_fields'; fields: Required[] } | { error: 'invalid_email' }

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

/** Linear-time address check: one @, no whitespace, no empty or doubled dots, a dotted domain. */
export function isEmail(value: string) {
  if (value.length > 254 || /\s/.test(value)) return false
  const parts = value.split('@')
  if (parts.length !== 2) return false
  const [local, domain] = parts
  const labelsOk = (s: string) => s.split('.').every((l) => l.length > 0)
  return local.length > 0 && local.length <= 64 && labelsOk(local) && domain.includes('.') && labelsOk(domain)
}

export function checkInquiry(body: Record<string, unknown>): InquiryProblem | null {
  const fields = (Object.keys(REQUIRED_FIELDS) as Required[]).filter((f) => !text(body[f]))
  if (fields.length) return { error: 'missing_fields', fields }
  if (!isEmail(text(body.contact_email))) return { error: 'invalid_email' }
  return null
}

export function problemMessage(p: Partial<InquiryProblem> | null | undefined) {
  if (p?.error === 'invalid_email') return 'Please enter a valid contact email, for example name@organization.com.'
  if (p?.error === 'missing_fields' && Array.isArray(p.fields) && p.fields.length) {
    return `Please fill in: ${p.fields.map((f) => REQUIRED_FIELDS[f as Required] ?? f).join(', ')}.`
  }
  return 'The inquiry could not be sent. Please try again shortly.'
}
