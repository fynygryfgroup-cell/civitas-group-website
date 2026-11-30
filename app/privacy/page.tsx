import type { Metadata } from 'next'
import LegalContact from '@/components/LegalContact'
import PageLayout from '@/components/PageLayout'
import { Block, Paras } from '@/components/ui'

export const metadata: Metadata = { title: 'Privacy Policy' }

// Full policy text pending from CIVITAS GROUP counsel.
export default function Page() {
  return (
    <PageLayout eyebrow="Legal" title="PRIVACY POLICY." subhead="Zero-Payload Storage, stated plainly.">
      <Block id="zero-payload" title="Zero-Payload Storage">
        <Paras
          items={[
            'We never ingest your raw customer or patient data. Our engagements work from architecture diagrams, tool inventories, model manifests, and policy documents, so engaging us creates no new data liability.',
            'Do not submit raw PII, PHI, or confidential production data through this site’s inquiry form.',
          ]}
        />
      </Block>
      <Block id="full-policy" title="Full Policy">
        <Paras items={['The complete CIVITAS GROUP LLC Privacy Policy is being finalized for publication on this page.']} />
      </Block>
      <LegalContact />
    </PageLayout>
  )
}
