import type { Metadata } from 'next'
import PageLayout from '@/components/PageLayout'
import PortfolioExplorer, { type ExplorerProduct } from '@/components/PortfolioExplorer'
import { statusTone, type DeckPageData } from '@/components/DeckPage'
import { CtaRow } from '@/components/ui'
import { EXFCT_URL, REGISTRY_URL } from '@/lib/brand'
import exfct from '@/content/pages/portfolio--exfct.json'
import registry from '@/content/pages/portfolio--regulation-registry.json'
import heart from '@/content/pages/portfolio--civitas-heart.json'
import compass from '@/content/pages/portfolio--compass.json'
import sana from '@/content/pages/portfolio--sana.json'
import healthSovereign from '@/content/pages/portfolio--health-sovereign.json'
import lifebook from '@/content/pages/portfolio--lifebook-in-action.json'

export const metadata: Metadata = { title: 'Portfolio' }

const twoSentences = (s: string) => s.split(/(?<=\.)\s+/).slice(0, 2).join(' ')

function product(page: DeckPageData, p: Omit<ExplorerProduct, 'failure' | 'what' | 'status' | 'tone' | 'page'> & { failure?: string }): ExplorerProduct {
  const status = page.status.split(/\s[—(]/)[0].trim() || 'IN DEVELOPMENT'
  return {
    ...p,
    failure: p.failure ?? page.failure,
    what: twoSentences(page.sections[0].paras[0] ?? page.lead[0] ?? ''),
    status,
    tone: statusTone(status),
    page: page.route,
  }
}

const PRODUCTS: ExplorerProduct[] = [
  product(exfct, { name: 'EXFCT Platform', chip: 'exfct', site: EXFCT_URL, who: ['General Counsel', 'Compliance', 'Engineering', 'Executive'], need: ['Prove what happened', 'Stop it in-path', 'Gate the runtime'], failure: 'Every control the market sold for AI governance had the same architecture: watch first, explain later.' }),
  product(registry, { name: 'Regulation Registry', chip: 'registry', site: REGISTRY_URL, who: ['General Counsel', 'Compliance', 'Engineering'], need: ['Stop it in-path', 'Prove what happened'] }),
  product(heart, { name: 'CIVITAS HEART', chip: 'heart', site: 'https://civitasheart.com', who: ['General Counsel', 'Compliance', 'Executive'], need: ['Above compliance'] }),
  product(compass, { name: 'COMPASS', chip: 'compass', who: ['Engineering', 'Individual & Family'], need: ['Protect devices'] }),
  product(sana, { name: 'SANA', chip: 'sana', who: ['Care & Education', 'Executive'], need: ['Care for the humans'] }),
  product(healthSovereign, { name: 'Health Sovereign', chip: 'health-sovereign', who: ['Individual & Family', 'Care & Education'], need: ['Own your records'] }),
  product(lifebook, { name: 'LifeBook In Action', chip: 'lifebook', who: ['Individual & Family'], need: ['Own your records'] }),
]

export default function PortfolioPage() {
  return (
    <PageLayout
      eyebrow="Portfolio"
      title="THE PRODUCT FAMILY."
      subhead="Each product is the answer to a specific failure mode. Filter to your role and see yours."
      ctas={[{ label: 'Explore EXFCT ↗', href: EXFCT_URL }]}
    >
      <section>
        <PortfolioExplorer products={PRODUCTS} />
      </section>
      <section>
        <CtaRow ctas={[{ label: 'Request an Executive Briefing', href: '/contact?route=advisory' }, { label: 'Enterprise & EXFCT Licensing', href: '/contact?route=enterprise' }]} />
      </section>
    </PageLayout>
  )
}
