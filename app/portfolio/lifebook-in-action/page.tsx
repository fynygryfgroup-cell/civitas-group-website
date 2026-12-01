import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/portfolio--lifebook-in-action.json'

export const metadata: Metadata = { title: 'Lifebook In Action' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
