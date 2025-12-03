import type { Metadata } from 'next'
import { SpeedInsights } from '@vercel/speed-insights/next'

export const metadata: Metadata = {
  title: 'CONTEINER.LV - Kravu un Transporta Birža',
  description: 'Moderna kravu un transporta birža Eiropā. Ātra kravas un transporta meklēšana ar karti, filtriem un drosu verifikāciju.',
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
