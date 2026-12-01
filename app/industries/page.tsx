import type { Metadata } from 'next'
import Link from 'next/link'
import PageLayout from '@/components/PageLayout'
import Tabs from '@/components/Tabs'
import { ctaFor } from '@/components/DeckPage'
import { CtaRow, Paras } from '@/components/ui'
import healthcare from '@/content/pages/industries--healthcare.json'
import financial from '@/content/pages/industries--financial-services.json'
import publicSector from '@/content/pages/industries--public-sector.json'
import educationCare from '@/content/pages/industries--education-care.json'

export const metadata: Metadata = { title: 'Industries' }

const VERTICALS = [healthcare, financial, publicSector, educationCare]
const label = (t: string) => t.replace(/\.$/, '')

export default function IndustriesPage() {
  return (
    <PageLayout
      eyebrow="Industries"
      title="YOUR SECTOR ALREADY DECIDED."
      subhead="The statutes exist. The deadlines exist. The only open question is whether your controls match."
    >
      <section>
        <Tabs
          label="Industry verticals"
          tabs={VERTICALS.map((v) => ({
            id: v.route,
            label: label(v.title),
            body: (
              <>
                <h3 className="cg-subhead">{v.subhead}</h3>
                <h4 className="cg-tagline">{v.sections[0].title}</h4>
                <Paras items={v.sections[0].paras.slice(0, 1)} />
                <CtaRow ctas={[ctaFor(v.ctas[0], v.route)]} />
                <p className="cg-body-md cg-backlink"><Link href={v.route}>Read the full {label(v.title)} page</Link></p>
              </>
            ),
          }))}
        />
      </section>
      <section>
        <CtaRow ctas={[{ label: 'Take the Exposure Self-Assessment', href: '/assess' }]} />
      </section>
    </PageLayout>
  )
}
