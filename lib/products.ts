import extras from '@/content/deck-extras.json'
import registry from '@/content/pages/portfolio--regulation-registry.json'
import { EXFCT_URL, type ChipId } from './brand'

export interface FamilyProduct {
  name: string
  chip: ChipId
  page: string
  /** Live product website; products without one open a preview card instead. */
  site?: string
  status: string
  failure?: string
  body?: string
}

const popup = (name: string) => {
  const p = extras.popups.find((x) => x.name === name)
  if (!p) return {}
  const k = p.body.indexOf('. ')
  return { status: p.status, failure: p.body.slice(0, k + 1), body: p.body.slice(k + 2) }
}

const firstSentences = (s: string, n: number) => s.split(/(?<=\.)\s+/).slice(0, n).join(' ')

/** Deck F-1: launch order. regregistry.com is not serving yet, so the Registry opens a card. */
export const PRODUCT_FAMILY: FamilyProduct[] = [
  { name: 'EXFCT Platform', chip: 'exfct', page: '/portfolio/exfct', site: EXFCT_URL, status: 'LIVE' },
  {
    name: 'Regulation Registry',
    chip: 'registry',
    page: '/portfolio/regulation-registry',
    status: 'LIVE',
    failure: registry.failure,
    body: firstSentences(registry.sections[0].paras[0], 2),
  },
  { name: 'CIVITAS HEART', chip: 'heart', page: '/portfolio/civitas-heart', site: 'https://civitasheart.com', status: 'LIVE' },
  { name: 'COMPASS', chip: 'compass', page: '/portfolio/compass', status: 'IN DEVELOPMENT', ...popup('COMPASS') },
  { name: 'SANA', chip: 'sana', page: '/portfolio/sana', status: 'SCHEDULED', ...popup('SANA') },
  { name: 'Health Sovereign', chip: 'health-sovereign', page: '/portfolio/health-sovereign', status: 'SCHEDULED', ...popup('HEALTH SOVEREIGN') },
  { name: 'LifeBook In Action', chip: 'lifebook', page: '/portfolio/lifebook-in-action', status: 'SCHEDULED', ...popup('LIFEBOOK IN ACTION') },
]
