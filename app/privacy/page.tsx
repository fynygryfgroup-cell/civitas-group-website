import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero, Section } from '@/components/ui'

export const metadata: Metadata = { title: 'Privacy Policy' }

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <Section>
        <p className="cg-body-muted max-w-2xl">
          The CIVITAS GROUP LLC Privacy Policy is being finalised for publication. Until it is posted here, send any question
          through the <Link href="/contact" className="text-bronze">contact form</Link>.
        </p>
      </Section>
    </>
  )
}
