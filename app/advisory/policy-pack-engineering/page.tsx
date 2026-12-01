import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/advisory--policy-pack-engineering.json'

export const metadata: Metadata = { title: 'Custom Policy Pack Engineering' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
