import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/portfolio--exfct.json'

export const metadata: Metadata = { title: 'Exfct' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
