import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import { Block, CtaRow, Paras } from '@/components/ui'

export const metadata: Metadata = { title: 'Leadership' }

export default function LeadershipPage() {
  return (
    <PageLayout
      eyebrow="Leadership"
      title="LEADERSHIP."
      subhead="The person accountable at the top of the engagement."
      lead="CIVITAS GROUP engagements are led by Anthony Leavitt, Executive Manager, FYNYGRYF GROUP LLC, the parent holding entity of the CIVITAS GROUP product family. Every Exposure Audit, Executive Briefing, and governance engagement is architected and delivered at the principal level, not handed down to a rotating bench of juniors. When a board asks a hard question mid-engagement, the person who answers is the person who designed the architecture."
    >
      <Block id="why" title="Why That Matters for a Six-Figure Decision">
        <Paras items={['The consistent complaint about large consultancies is not competence; it is bait-and-switch: the partner who sold the engagement is not the team that executes it. CIVITAS GROUP is structured so that cannot happen: delivery is principal-led by design, and the ecosystem’s mandatory leadership succession rule and pre-funded compensation reserves mean the firm’s continuity does not depend on any single calendar. You are buying judgment with institutional backing, not a brand name with a staffing plan.']} />
      </Block>
      <Block id="position" title="The Position, Stated Plainly">
        <Paras items={['Anthony Leavitt leads the commercial and governance architecture of the CIVITAS GROUP product family: the enforcement-before-execution thesis, the Zero-Payload boundary posture, and the floor-ceiling methodology described across this site. The RTFCT platform, the Regulation Registry, and the CIVITAS HEART commercial module are the products of that architecture, and they are the same systems proposed at the end of every engagement.']} />
        <CtaRow ctas={[{ label: 'Request an Executive Briefing with Anthony Leavitt', href: '/contact?route=advisory' }]} />
      </Block>
    </PageLayout>
  )
}
