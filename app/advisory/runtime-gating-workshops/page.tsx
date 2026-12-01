import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/advisory--runtime-gating-workshops.json'

export const metadata: Metadata = { title: 'Runtime Gating Workshops' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
