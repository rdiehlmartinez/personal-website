import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Richard Diehl Martinez',
  description: 'Computer Science Ph.D. student at the University of Cambridge researching language models and machine learning.',
  keywords: ['Richard Diehl Martinez', 'Machine Learning', 'NLP', 'Cambridge', 'Stanford', 'AI Research'],
  authors: [{ name: 'Richard Diehl Martinez' }],
  openGraph: {
    title: 'Richard Diehl Martinez',
    description: 'Computer Science Ph.D. student at the University of Cambridge',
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
      <body className={inter.className}>{children}</body>
    </html>
  )
}

