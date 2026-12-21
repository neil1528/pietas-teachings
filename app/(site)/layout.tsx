import { Shell } from '@/components/shell'
import { getContent, site } from '@/lib/content'
import '../globals.css'
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const data = await getContent()
  const { contact } = data
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'PIETAS Teachings',
    url: site.href,
    logo: new URL('/logo.webp', site).href,
    address: contact.address,
    sameAs: contact.socials.map((s) => s.url),
  }
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(org).replace(/</g, '\\u003c') }}
      />
      <Shell data={data}>{children}</Shell>
    </>
  )
}
