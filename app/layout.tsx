import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Richard Diehl Martinez',
  description:
    'Member of Technical Staff at Samaya AI, host of Pretrained FM, and founder of Pico.',
  authors: [{ name: 'Richard Diehl Martinez' }],
  openGraph: {
    title: 'Richard Diehl Martinez',
    description:
      'Language models, financial agents, Pretrained FM, and Pico.',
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
      <body>{children}</body>
    </html>
  )
}
