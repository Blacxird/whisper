import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Startup Connect India — Discover & Connect with Indian Startups',
    template: '%s | Startup Connect India',
  },
  description: "India's premier platform for startup discovery, founder networking, and regional ecosystem collaboration. Connect with 10,000+ startups across India.",
  keywords: ['startups india', 'startup directory', 'founder network', 'indian startups', 'startup ecosystem', 'investor network'],
  authors: [{ name: 'Startup Connect India' }],
  creator: 'Startup Connect India',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://startupconnectindia.com',
    siteName: 'Startup Connect India',
    title: 'Startup Connect India — Discover & Connect with Indian Startups',
    description: "India's premier platform for startup discovery and founder networking.",
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Startup Connect India',
    description: "India's premier startup discovery platform",
  },
  robots: { index: true, follow: true },
  metadataBase: new URL('https://startupconnectindia.com'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
