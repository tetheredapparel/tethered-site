import type { Metadata } from 'next'
import './globals.css'
import { config } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Tethered Apparel — Faith-Rooted Hoodies',
  description: config.brand.description,
  openGraph: {
    title: 'Tethered Apparel — Faith-Rooted Hoodies',
    description: config.brand.description,
    url: `https://${config.brand.domain}`,
    siteName: config.brand.name,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-nunito">{children}</body>
    </html>
  )
}
