import type { Metadata } from 'next'
import LegalContact from '@/components/LegalContact'
import PageLayout from '@/components/PageLayout'
import { Block, Bullets, Paras } from '@/components/ui'

export const metadata: Metadata = { title: 'Terms of Service' }

// Full terms text pending from CIVITAS GROUP counsel.
export default function Page() {
  return (
    <PageLayout eyebrow="Legal" title="TERMS OF SERVICE." subhead="Advisory engagements and platform subscriptions are governed separately.">
      <Block id="scope" title="Which Terms Apply">
        <Bullets
          items={[
            'ADVISORY ENGAGEMENTS: Exposure Audits, Policy Pack Engineering, Runtime Gating workshops, Executive Briefings, and SANA programs are governed by the Statement of Work (SOW) for each engagement.',
            'PLATFORM SUBSCRIPTIONS: RTFCT RECORD, CLEARANCE, and TRIBUNAL subscriptions are governed by the Master Subscription Agreement published at rtfct.net.',
          ]}
        />
      </Block>
      <Block id="full-terms" title="Full Terms">
        <Paras items={['The complete CIVITAS GROUP LLC Terms of Service are being finalized for publication on this page.']} />
      </Block>
      <LegalContact />
    </PageLayout>
  )
}
