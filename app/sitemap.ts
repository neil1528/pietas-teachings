import { getContent, site } from '@/lib/content'
import { pages } from '@/lib/pages'
export const revalidate = 60
export default async function sitemap() {
  return ['/', ...pages(await getContent()).keys()].map((path) => ({ url: new URL(path, site).href }))
}
