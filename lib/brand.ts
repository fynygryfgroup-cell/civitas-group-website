// BUILT HORIZON umbrella palette (locked 2026-11-29, civitas-umbrella-palette-final).
// One tone: Bedrock chrome and page, Concourse text, Grid Copper accent.
export const CIVITAS = {
  bedrock: '#2A241D',
  concourse: '#F2EFE6',
  gridCopper: '#B87333',
  spanSteel: '#52594F',
  horizonBlue: '#2E3D57',
  concourseBright: '#F9F7F0',
  steelLight: '#8E9186',
  bedrockLift: '#3B342A',
  copperBright: '#D08A48',
  copperDeep: '#8F5A26',
  horizonLight: '#65788F',
  alertState: '#B44A3C',
  groundworkGreen: '#4E7F57',
} as const

export const BASE = CIVITAS.bedrock
export const FIELD = CIVITAS.bedrock
export const TEXT = CIVITAS.concourse
export const ACCENT = CIVITAS.gridCopper

export const SITE = {
  name: 'CIVITAS GROUP',
  legalName: 'CIVITAS GROUP LLC',
  url: 'https://civitasllc.com',
} as const

export const ASSETS = {
  sigil: '/brand/civitas-group-sigil.png',
  wordmark: '/brand/civitas-group-wordmark-white.svg',
} as const

export const RTFCT_URL = 'https://rtfct.net'

export const LEGAL = {
  company: 'CIVITAS GROUP LLC',
  entityLine: 'CIVITAS GROUP LLC — A Delaware Limited Liability Company and Operating Subsidiary of FYNYGRYF GROUP LLC.',
  copyright: '© 2026 CIVITAS GROUP LLC. All Rights Reserved.',
} as const

/** Bottom-bar IP notice, right-aligned, last line level with the bottom of the wordmark. */
export const IP_LINES = ['Operating Subsidiary of FYNYGRYF GROUP LLC', '© 2026 CIVITAS GROUP LLC.', 'All Rights Reserved.'] as const

export const NAV = [
  { href: '/the-shift', label: 'The Shift' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/industries', label: 'Industries' },
  { href: '/advisory', label: 'Advisory' },
  { href: '/method', label: 'Method' },
  { href: '/scenarios', label: 'Scenarios' },
  { href: '/governance', label: 'Governance' },
  { href: '/ecosystem', label: 'Ecosystem' },
  { href: '/leadership', label: 'Leadership' },
  { href: '/contact', label: 'Contact' },
] as const

export interface MenuSection {
  heading: string
  links: { label: string; href: string }[]
}

/** Global mega-menu under MENU: one column per section, at most 5 links each. */
export const MENU_SECTIONS: MenuSection[] = [
  { heading: 'The Problem', links: [{ label: 'Home', href: '/' }, { label: 'The Shift', href: '/the-shift' }, { label: 'Method', href: '/method' }, { label: 'Scenarios', href: '/scenarios' }] },
  { heading: 'The Practice', links: [{ label: 'Portfolio', href: '/portfolio' }, { label: 'Industries', href: '/industries' }, { label: 'Advisory', href: '/advisory' }] },
  { heading: 'The Institution', links: [{ label: 'Governance', href: '/governance' }, { label: 'Ecosystem', href: '/ecosystem' }, { label: 'Leadership', href: '/leadership' }, { label: 'Contact', href: '/contact' }] },
  { heading: 'Platform', links: [{ label: 'RTFCT.NET →', href: RTFCT_URL }] },
]

export const LEGAL_SECTIONS: MenuSection[] = [
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Security & Governance Posture', href: '/security' },
    ],
  },
]

/** Always visible bottom-right on every page. */
export const LEGAL_LINKS = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Security', href: '/security' },
] as const

// Direct contact is published on the legal pages only (deck decision 2026-11-29).
export const LEGAL_CONTACT = {
  email: 'legal@civitasllc.com',
  phone: '(954) 685-2960',
  tel: '+19546852960',
} as const

// Product identity chips, from each brand's locked core (deck Section A, 2026-11-29).
export const PRODUCT_CHIPS = {
  rtfct: { name: 'RTFCT Gold', hex: '#C9A227' },
  registry: { name: 'Statute Slate', hex: '#3E4E5A' },
  heart: { name: 'Heart Merlot', hex: '#5A2432' },
  compass: { name: 'Muted Compass Blue', hex: '#52697A' },
  sana: { name: 'Quiet Sage', hex: '#7C8F7C' },
  'health-sovereign': { name: 'Sovereign Violet', hex: '#3B2A56' },
  lifebook: { name: 'Storyline Bronze', hex: '#B08457' },
} as const

export type ChipId = keyof typeof PRODUCT_CHIPS
