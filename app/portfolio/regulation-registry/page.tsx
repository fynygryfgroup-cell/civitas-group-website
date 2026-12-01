import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/portfolio--regulation-registry.json'

export const metadata: Metadata = { title: 'The Regulation Registry' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
