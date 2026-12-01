import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/industries--public-sector.json'

export const metadata: Metadata = { title: 'Public Sector & Agencies' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
