// Page-level actions shown in the 36px sub-bar, keyed by route.
export interface SubBarAction {
  href: string
  label: string
  primary?: boolean
}

export const SUBBAR: Record<string, { title: string; actions: SubBarAction[] }> = {
  '/': {
    title: 'Home',
    actions: [
      { href: '#commitments', label: 'Commitments' },
      { href: '#architecture', label: 'Architecture' },
      { href: '#governance', label: 'Governance' },
      { href: '/contact', label: 'Start an Inquiry', primary: true },
    ],
  },
  '/portfolio': {
    title: 'Portfolio',
    actions: [
      { href: '#enterprise-ai-governance', label: 'Enterprise AI' },
      { href: '#device-human-boundaries', label: 'Boundaries' },
      { href: '#personal-sovereignty', label: 'Sovereignty' },
      { href: '/contact', label: 'Start an Inquiry', primary: true },
    ],
  },
  '/advisory': {
    title: 'Advisory',
    actions: [
      { href: '#engagements', label: 'Engagements' },
      { href: '#scope', label: 'Scope' },
      { href: '/contact', label: 'Request an Engagement', primary: true },
    ],
  },
  '/governance': {
    title: 'Governance',
    actions: [
      { href: '#structure', label: 'Structure' },
      { href: '#records', label: 'Records' },
      { href: '#alignment', label: 'Alignment' },
      { href: '#covenants', label: 'Covenants' },
    ],
  },
  '/contact': {
    title: 'Contact',
    actions: [
      { href: '#inquiry', label: 'Inquiry' },
      { href: '#executive', label: 'Executive Contact' },
      { href: '#zero-payload', label: 'Zero-Payload Policy', primary: true },
    ],
  },
}

export function subBarFor(pathname: string) {
  const key = pathname.replace(/\/+$/, '') || '/'
  return SUBBAR[key] ?? { title: '', actions: [] }
}
