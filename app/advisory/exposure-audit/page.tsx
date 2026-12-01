import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/advisory--exposure-audit.json'

export const metadata: Metadata = { title: 'The Exposure Audit' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
