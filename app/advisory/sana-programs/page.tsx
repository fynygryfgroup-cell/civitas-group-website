import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/advisory--sana-programs.json'

export const metadata: Metadata = { title: 'Sana Boundary Programs' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
