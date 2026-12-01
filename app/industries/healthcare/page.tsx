import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/industries--healthcare.json'

export const metadata: Metadata = { title: 'Healthcare & Health Data' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
