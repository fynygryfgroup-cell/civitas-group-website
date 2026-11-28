import PageLayout from '@/components/PageLayout'

export default function NotFound() {
  return (
    <PageLayout eyebrow="404" title="Page Not Found" ctas={[{ label: 'Return Home', href: '/' }]}>
      {null}
    </PageLayout>
  )
}
