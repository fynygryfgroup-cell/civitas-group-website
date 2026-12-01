import type { Metadata } from 'next'
import Assessment from '@/components/Assessment'
import PageLayout from '@/components/PageLayout'
import { ASSESS_HERO } from '@/lib/assessment'

export const metadata: Metadata = { title: 'Exposure Self-Assessment' }

export default function AssessPage() {
  return (
    <PageLayout eyebrow="Advisory" title={ASSESS_HERO.title} subhead={ASSESS_HERO.subhead} lead={ASSESS_HERO.lead} inquiryBand={false}>
      <section>
        <Assessment />
      </section>
    </PageLayout>
  )
}
