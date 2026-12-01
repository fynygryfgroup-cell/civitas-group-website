import type { Metadata } from 'next'
import ContactRouter from '@/components/ContactRouter'
import PageLayout from '@/components/PageLayout'
import { Block, Paras } from '@/components/ui'
import { LEGAL, EXFCT_URL, SITE } from '@/lib/brand'

export const metadata: Metadata = { title: 'Contact & Briefings' }

export default function ContactPage() {
  return (
    <PageLayout
      eyebrow="Contact"
      title="CONTACT & BRIEFINGS."
      subhead="Engage CIVITAS GROUP LLC for enterprise deployments, agency reviews, or strategic advisory."
      inquiryBand={false}
    >
      <Block id="inquiry" title="Choose Your Route">
        <ContactRouter />
      </Block>

      <Block id="first-call" title="The First Call Is Qualifying, Not Selling">
        <Paras items={['The 30-minute discovery call exists to answer one question on both sides: whether an Exposure Audit or an Executive Briefing is the right instrument for your situation. If it is not, we will say so, and you will leave with a clearer read on your exposure than you arrived with. If it is, the engagement that follows is fixed-fee and bounded, and its deliverables are yours outright. If the audit points toward a platform deployment, that purchase is made on its own merits, at full price, because we do not discount our work to buy our own revenue.']} />
      </Block>

      <Block id="executive" title="Executive Contact">
        <div className="cg-card mx-auto mt-10 max-w-xl">
          <p className="cg-card-title">{LEGAL.company}</p>
          <h3 className="cg-grid-title">Anthony Leavitt</h3>
          <p className="cg-body-sm mt-2">Executive Manager, FYNYGRYF GROUP LLC (Parent Holding Entity)</p>
          <p className="cg-body-sm">Houston, Texas</p>
          <p className="cg-body-sm mt-6">
            Website: <a href={SITE.url} className="cg-link">civitasllc.com</a> | Flagship Platform:{' '}
            <a href={EXFCT_URL} className="cg-link" target="_blank" rel="noopener">exfct.com</a>
          </p>
        </div>
      </Block>
    </PageLayout>
  )
}
