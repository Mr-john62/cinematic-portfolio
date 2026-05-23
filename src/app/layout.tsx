import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ALLANI SAI ROHITH | DIGITAL MARKETING SPECIALIST',

  description:
    'Portfolio of Allani Sai Rohith — Performance Marketer, Meta Ads Specialist, Lead Generation Expert, and Digital Marketing Strategist.',

  keywords: [
    'Digital Marketing',
    'Meta Ads',
    'Performance Marketing',
    'Lead Generation',
    'SEO',
    'Branding',
    'WhatsApp Automation',
    'Marketing Portfolio',
    'Allani Sai Rohith',
  ],

  authors: [
    {
      name: 'Allani Sai Rohith',
    },
  ],

  creator: 'Allani Sai Rohith',

  openGraph: {
    title: 'ALLANI SAI ROHITH | DIGITAL MARKETING SPECIALIST',

    description:
      'Performance Marketer specializing in Meta Ads, Lead Generation, Branding, and AI Automation.',

    url: 'https://your-domain.vercel.app',

    siteName: 'ALLANI SAI ROHITH PORTFOLIO',

    locale: 'en_US',

    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>

      <body>
        {children}
      </body>

    </html>
  )
}