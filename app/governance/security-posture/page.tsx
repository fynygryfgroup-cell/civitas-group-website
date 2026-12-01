import type { Metadata } from 'next'
import DeckPage, { type DeckPageData } from '@/components/DeckPage'
import data from '@/content/pages/governance--security-posture.json'

export const metadata: Metadata = { title: 'Security Posture' }

export default function Page() {
  return <DeckPage page={data as DeckPageData} />
}
