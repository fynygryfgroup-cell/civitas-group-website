import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import PageLayout from '@/components/PageLayout'
import ScenarioPlayer from '@/components/ScenarioPlayer'
import { CtaRow } from '@/components/ui'
import { SCENARIOS } from '@/lib/scenarios'

export const dynamicParams = false
export function generateStaticParams() {
  return SCENARIOS.map((s) => ({ slug: s.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const s = SCENARIOS.find((x) => x.slug === slug)
  return { title: s?.title ?? 'Scenario', description: s?.share }
}

export default async function ScenarioPage({ params }: Props) {
  const { slug } = await params
  const s = SCENARIOS.find((x) => x.slug === slug)
  if (!s) notFound()
  return (
    <PageLayout eyebrow="Scenario" title={`${s.title.toUpperCase()}.`} subhead="One evening, two deployments.">
      <section>
        <ScenarioPlayer scenarios={[s]} />
      </section>
      <section>
        <blockquote className="cg-share-line">{s.share}</blockquote>
      </section>
      <section>
        <CtaRow ctas={[{ label: 'Schedule an Exposure Audit Discovery Call', href: '/contact?route=advisory#start-inquiry' }, { label: 'Take the Exposure Self-Assessment', href: '/assess' }]} />
        <p className="cg-body-md cg-backlink"><Link href="/scenarios">All scenarios</Link></p>
      </section>
    </PageLayout>
  )
}
