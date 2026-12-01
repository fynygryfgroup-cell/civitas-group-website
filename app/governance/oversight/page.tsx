import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/governance--oversight.json'

export const metadata: Metadata = { title: 'Oversight & Anti-Capture' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
