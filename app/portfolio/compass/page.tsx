import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/portfolio--compass.json'

export const metadata: Metadata = { title: 'Compass' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
