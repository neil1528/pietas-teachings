import { getContent } from '@/lib/content'
import { meta } from '@/lib/metadata'
import { Landing } from '@/components/landing'
export const revalidate = 60
export async function generateMetadata() {
  const { home, settings } = await getContent()
  return meta(
    home.seoTitle || home.slides[0].first,
    home.seoDescription || home.slides[0].intro,
    '/',
    settings.previewImage,
  )
}
export default async function Home() {
  return <Landing data={await getContent()} />
}
