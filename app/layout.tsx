import type { Metadata } from 'next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Conteiner.lv',
  description: 'Moderna kravu un transporta birža Eiropā',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="lv">
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
