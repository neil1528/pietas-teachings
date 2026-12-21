import { site } from '@/lib/content'
export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/studio', '/preview'] },
    sitemap: new URL('/sitemap.xml', site).href,
  }
}
