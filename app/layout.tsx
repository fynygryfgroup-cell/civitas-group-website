import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import GlobalFrame from '@/components/GlobalFrame'
import './globals.css'

// Variable Montserrat, limited to the four canon weights.
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400'],
  style: ['normal'],
  variable: '--font-montserrat',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://civitasllc.com'),
  title: { default: 'CIVITAS GROUP', template: '%s · CIVITAS GROUP' },
  description: 'Enforcement over observability. Governance infrastructure for AI, devices and people.',
  icons: { icon: '/brand/civitas-integrated-icon.png' },
  openGraph: {
    title: 'CIVITAS GROUP',
    description: 'Enforcement over observability.',
    siteName: 'CIVITAS GROUP',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'CIVITAS GROUP' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${montserrat.className} ${montserrat.variable}`}>
        <GlobalFrame>{children}</GlobalFrame>
      </body>
    </html>
  )
}
