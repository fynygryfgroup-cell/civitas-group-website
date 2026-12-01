import type { Metadata } from 'next'
import LegalDocument from '@/components/LegalDocument'
import PageLayout from '@/components/PageLayout'

export const metadata: Metadata = { title: 'Terms of Service' }

export default function Page() {
  return (
    <PageLayout eyebrow="Legal" title="TERMS OF SERVICE.">
      <LegalDocument file="terms.md" />
    </PageLayout>
  )
}
