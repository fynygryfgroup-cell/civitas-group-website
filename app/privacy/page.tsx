import type { Metadata } from 'next'
import LegalDocument from '@/components/LegalDocument'
import PageLayout from '@/components/PageLayout'

export const metadata: Metadata = { title: 'Privacy Policy' }

export default function Page() {
  return (
    <PageLayout eyebrow="Legal" title="PRIVACY POLICY.">
      <LegalDocument file="privacy.md" />
    </PageLayout>
  )
}
