import Link from 'next/link'
import { PageHero } from '@/components/ui'

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="Page Not Found">
      <Link href="/" className="cg-btn-ghost mt-10">Return Home</Link>
    </PageHero>
  )
}
