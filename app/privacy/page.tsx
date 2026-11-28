import type { Metadata } from 'next'
import Link from 'next/link'
import PageLayout from '@/components/PageLayout'

export const metadata: Metadata = { title: 'Privacy Policy' }

export default function Page() {
  return (
    <PageLayout eyebrow="Legal" title="Privacy Policy">
      <p className="cg-body-md">
          The CIVITAS GROUP LLC Privacy Policy is being finalised for publication. Until it is posted here, send any question
          through the <Link href="/contact" className="cg-link">contact form</Link>.
        </p>
    </PageLayout>
  )
}
