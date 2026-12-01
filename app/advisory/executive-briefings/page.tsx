import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/advisory--executive-briefings.json'

export const metadata: Metadata = { title: 'The Executive Briefing' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
