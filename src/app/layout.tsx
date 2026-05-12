import type { Metadata } from 'next'
import { DM_Sans } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Quiet Body Healing — Hormonal & Nervous System Healing for Women',
  description:
    'A healing sanctuary for women navigating PCOS, endometriosis, thyroid imbalance, emotional trauma, and nervous system dysregulation. Where science meets softness.',
  openGraph: {
    title: 'Quiet Body Healing',
    description: 'Where science meets softness. Healing for women.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
