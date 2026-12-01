import extras from '@/content/deck-extras.json'

export type Band = 'BOUNDED' | 'EXPOSED' | 'CRITICAL'

/** Exposure points per option, in option order (deck B6 scoring). */
const POINTS: number[][] = [
  [2, 1, 0, 0],
  [2, 1, 0],
  [0, 1, 2, 0],
  [0, 1, 2, 2],
  [0, 1, 2],
  [0, 1, 2],
  [0, 1, 2],
  [0, 1, 2],
  [0, 1, 2],
  [0, 0, 1, 2],
]

export const QUESTIONS = extras.assess.questions.map((q, i) => ({ ...q, points: POINTS[i] }))
export const BANDS = extras.assess.bands as { band: Band; min: number; max: number; text: string }[]
export const OUTCOMES = extras.assess.outcomes as { band: Band; title: string; body: string[]; next: string }[]
export const ASSESS_HERO = extras.assess.hero

export const bandFor = (score: number): Band => (BANDS.find((b) => score >= b.min && score <= b.max)?.band ?? 'CRITICAL')

export const NEXT_HREF: Record<Band, string> = {
  BOUNDED: '/advisory/executive-briefings',
  EXPOSED: '/contact?route=advisory#start-inquiry',
  CRITICAL: '/contact?route=advisory#start-inquiry',
}
