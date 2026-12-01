import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/portfolio--health-sovereign.json'

export const metadata: Metadata = { title: 'Health Sovereign' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
