import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/portfolio--civitas-heart.json'

export const metadata: Metadata = { title: 'Civitas Heart' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
