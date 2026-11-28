import type { Metadata } from 'next'
import Link from 'next/link'
import PageLayout from '@/components/PageLayout'

export const metadata: Metadata = { title: 'Terms of Service' }

export default function Page() {
  return (
    <PageLayout eyebrow="Legal" title="Terms of Service">
      <p className="cg-body-md">
          The CIVITAS GROUP LLC Terms of Service is being finalised for publication. Until it is posted here, send any question
          through the <Link href="/contact" className="cg-link">contact form</Link>.
        </p>
    </PageLayout>
  )
}
