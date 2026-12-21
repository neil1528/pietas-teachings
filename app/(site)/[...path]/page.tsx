import { notFound } from 'next/navigation'
import { getContent, site } from '@/lib/content'
import { pages } from '@/lib/pages'
import { meta } from '@/lib/metadata'
import { mailSettings } from '@/lib/mail'
import { Internal } from '@/components/internal'
export const revalidate = 60
type Props = { params: Promise<{ path: string[] }> }
export async function generateStaticParams() {
  return [...pages(await getContent()).keys()].map((key) => ({ path: key.slice(1).split('/') }))
}
async function resolve({ params }: Props) {
  const path = '/' + (await params).path.join('/')
  const data = await getContent()
  const page = pages(data).get(path)
  if (!page) notFound()
  return { page, data, path }
}
export async function generateMetadata(props: Props) {
  const { page, path, data } = await resolve(props)
  return meta(
    page.seoTitle || page.title + (page.teaching?.format === 'Video' ? ' · Video' : ''),
    page.seoDescription || page.description,
    path,
    data.settings.previewImage,
  )
}
export default async function Page(props: Props) {
  return <Internal {...await resolve(props)} origin={site.href} enabled={Boolean(mailSettings())} />
}
