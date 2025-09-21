import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kaiulani Kimbrell - Performance & Public Speaking Coaching',
  description: 'Professional vocal performance, acting, and public speaking coaching with actress, songwriter, and performer Kaiulani Kimbrell. Unlock your authentic performance potential.',
  keywords: 'performance coaching, acting coaching, vocal coaching, public speaking, Kaiulani Kimbrell, Montgomery County Maryland, Los Angeles actress',
  authors: [{ name: 'Kaiulani Kimbrell' }],
  openGraph: {
    title: 'Kaiulani Kimbrell - Performance & Public Speaking Coaching',
    description: 'Professional vocal performance, acting, and public speaking coaching with actress, songwriter, and performer Kaiulani Kimbrell.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-cream text-charcoal">
        {children}
      </body>
    </html>
  )
}
