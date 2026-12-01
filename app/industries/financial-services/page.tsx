import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/industries--financial-services.json'

export const metadata: Metadata = { title: 'Financial Services & Insurance' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
