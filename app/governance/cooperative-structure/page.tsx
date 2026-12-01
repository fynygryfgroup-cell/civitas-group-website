import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/governance--cooperative-structure.json'

export const metadata: Metadata = { title: 'Cooperative Structure' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
