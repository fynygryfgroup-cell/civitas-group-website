import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/portfolio--sana.json'

export const metadata: Metadata = { title: 'Sana' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
