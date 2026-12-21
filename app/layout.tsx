import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { site } from '@/lib/content'
const display = localFont({
  src: [
    { path: './fonts/playfair-display-latin-wght-normal.woff2', weight: '400 900' },
    { path: './fonts/playfair-display-latin-wght-italic.woff2', weight: '400 900', style: 'italic' },
  ],
  variable: '--display',
})
const body = localFont({
  src: './fonts/inter-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--body',
})
export const metadata: Metadata = {
  metadataBase: site,
  title: { default: 'PIETAS Teachings', template: '%s | PIETAS Teachings' },
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={display.variable + ' ' + body.variable}>
      <body>{children}</body>
    </html>
  )
}
