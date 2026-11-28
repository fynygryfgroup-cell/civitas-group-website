import type { Metadata } from 'next'
import Link from 'next/link'
import InquiryForm from '@/components/InquiryForm'
import { Card, PageHero, Section, SectionHeader } from '@/components/ui'
import { LEGAL, RTFCT_URL } from '@/lib/brand'

export const metadata: Metadata = { title: 'Contact' }

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Start an Inquiry" subhead="Tell us what you need to govern. The executive office replies directly." />
      <Section id="inquiry">
        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          <div>
            <SectionHeader eyebrow="Form A" title="Inquiry" />
            <InquiryForm />
          </div>
          <aside id="executive">
            <Card>
              <p className="cg-eyebrow mb-4">Executive Contact</p>
              <h3>Anthony Leavitt</h3>
              <p className="cg-body-muted mt-2">Executive Manager</p>
              <p className="cg-body-muted">FYNYGRYF GROUP LLC</p>
              <p className="cg-body-muted">Houston, Texas</p>
              <a href={RTFCT_URL} className="cg-label mt-6 inline-block text-bronze" target="_blank" rel="noopener">rtfct.net →</a>
            </Card>
          </aside>
        </div>
      </Section>
      <Section>
        <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <span className="cg-label text-travertine">{LEGAL.company}</span>
          <Link href="/governance" className="cg-label hover:text-bronze">Governance</Link>
          <Link href="/privacy" className="cg-label hover:text-bronze">Privacy Policy</Link>
          <Link href="/terms" className="cg-label hover:text-bronze">Terms of Service</Link>
        </nav>
      </Section>
    </>
  )
}
