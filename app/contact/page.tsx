import type { Metadata } from 'next'
import Link from 'next/link'
import InquiryForm from '@/components/InquiryForm'
import PageLayout from '@/components/PageLayout'
import { Block } from '@/components/ui'
import { LEGAL, RTFCT_URL } from '@/lib/brand'

export const metadata: Metadata = { title: 'Contact' }

function ContactCards() {
  return (
    <div className="cg-stack">
      <div id="executive" className="cg-card">
        <p className="cg-card-title">Executive Contact</p>
        <h3 className="cg-grid-title">Anthony Leavitt</h3>
        <p className="cg-body-sm mt-2">Executive Manager</p>
        <p className="cg-body-sm">FYNYGRYF GROUP LLC</p>
        <p className="cg-body-sm">Houston, Texas</p>
        <a href={RTFCT_URL} className="cg-link cg-label mt-6 inline-block" target="_blank" rel="noopener">rtfct.net →</a>
      </div>
      <nav aria-label="Legal" className="cg-card">
        <p className="cg-card-title">{LEGAL.company}</p>
        <ul className="space-y-3">
          <li><Link href="/governance" className="cg-body-sm hover:text-[#A5824A]">Governance</Link></li>
          <li><Link href="/privacy" className="cg-body-sm hover:text-[#A5824A]">Privacy Policy</Link></li>
          <li><Link href="/terms" className="cg-body-sm hover:text-[#A5824A]">Terms of Service</Link></li>
        </ul>
      </nav>
    </div>
  )
}

export default function ContactPage() {
  return (
    <PageLayout
      eyebrow="Contact"
      title="Start an Inquiry"
      subhead="Tell us what you need to govern. The executive office replies directly."
    >
      <Block id="inquiry" eyebrow="Form A" title="Inquiry">
        <InquiryForm />
        <ContactCards />
      </Block>
    </PageLayout>
  )
}
