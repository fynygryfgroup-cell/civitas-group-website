// CIVITAS palette, mirrored from brand-center src/data/brands.ts (CIVITAS_PALETTE)
// and the R2 colour sheet RAD03-08-Civitas/color-systems/. Base is the CIVITAS cover
// colour (Ancient Stone); accent is Civic Bronze.
export const CIVITAS = {
  romanTerracottaGrey: '#6B5D54',
  travertine: '#9B8B7D',
  civicBronze: '#A5824A',
  marbleGrey: '#8B9095',
  deepStone: '#4A413C',
  stoneLight: '#AB9B8D',
  terraDeep: '#7A6D64',
  marbleLight: '#BBB5AD',
  bronzeLight: '#B5925A',
  stoneMid: '#5A4D44',
  marbleCool: '#9BA0A5',
  stoneShadow: '#3A312C',
  ancientStone: '#2A211C',
} as const

export const BASE = CIVITAS.ancientStone
export const ACCENT = CIVITAS.civicBronze

export const SITE = {
  name: 'CIVITAS GROUP',
  legalName: 'CIVITAS GROUP LLC',
  url: 'https://civitasgroup.com',
} as const

export const ASSETS = {
  sigil: '/brand/civitas-group-sigil.png',
  wordmark: '/brand/civitas-group-wordmark-white.svg',
} as const

export const RTFCT_URL = 'https://rtfct.net'

export const LEGAL = {
  company: 'CIVITAS GROUP LLC',
  sponsorLine: 'A FYNYGRYF GROUP LLC COMPANY',
  copyright: '© 2026 FYNYGRYF GROUP LLC. All Rights Reserved.',
} as const

/** Bottom-bar IP notice, right-aligned, last line level with the bottom of the wordmark. */
export const IP_LINES = [LEGAL.sponsorLine, '© 2026 FYNYGRYF GROUP LLC.', 'All Rights Reserved.'] as const

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/advisory', label: 'Advisory' },
  { href: '/governance', label: 'Governance' },
  { href: '/contact', label: 'Contact' },
] as const

export interface MenuSection {
  heading: string
  links: { label: string; href: string }[]
}

/** Global mega-menu under MENU: one column per section, at most 5 links each. */
export const MENU_SECTIONS: MenuSection[] = [
  { heading: 'CIVITAS GROUP', links: [...NAV] },
  { heading: 'Platforms', links: [{ label: 'RTFCT.NET →', href: RTFCT_URL }] },
]

export const LEGAL_SECTIONS: MenuSection[] = [
  {
    heading: 'Legal',
    links: [
      { label: 'Governance', href: '/governance' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
  },
]

/** Always visible bottom-right on every page. */
export const LEGAL_LINKS = [
  { label: 'Terms', href: '/terms' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Governance', href: '/governance' },
] as const
