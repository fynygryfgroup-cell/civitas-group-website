import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/industries--education-care.json'

export const metadata: Metadata = { title: 'Education & Care Organizations' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
