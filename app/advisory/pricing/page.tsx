import type { Metadata } from 'next'
import { Suspense } from 'react'
import PageLayout from '@/components/PageLayout'
import PriceConfigurator from '@/components/PriceConfigurator'

export const metadata: Metadata = { title: 'Price Your Engagement' }

export default function Page() {
  return (
    <PageLayout
      eyebrow="Advisory"
      title="PRICE YOUR ENGAGEMENT."
      subhead="Fixed fees, set by scope. Walk the same rules we use."
      lead="Consulting fees are usually a number that arrives after three calls. Ours are fixed tiers in our consulting schedules, and the tier is set by your scope. Answer a few questions and you will see the tier, the fee and exactly which answer put you there."
      inquiryBand={false}
    >
      <section>
        <Suspense>
          <PriceConfigurator />
        </Suspense>
      </section>
    </PageLayout>
  )
}
