import seed from '@/content/migration.json'
import { schema } from './model'
import type { SanityClient, SanityDocumentStub } from '@sanity/client'

type Row = Record<string, unknown>
export type Upload = (path: string) => Promise<string>
function refs(id: string, weak = false) {
  return { _type: 'reference', _ref: id, ...(weak ? { _weak: true } : {}) }
}
const objects: Record<string, string> = {
  navigation: 'navItem',
  slides: 'slide',
  sections: 'section',
  timeline: 'milestone',
  photos: 'picture',
  socials: 'socialLink',
  gallery: 'picture',
  paragraphs: 'passage',
  pageInfo: 'pageInfo',
  involved: 'infoBlock',
  privacy: 'infoBlock',
  documents: 'documentLink',
}
const singles: Record<string, string> = {
  button: 'actionLink',
  secondary: 'actionLink',
  action: 'actionLink',
  contact: 'contact',
}
export async function buildDocuments(upload: Upload) {
  schema.parse(seed)
  const assets = new Map<string, string>()
  async function asset(path: string) {
    let id = assets.get(path)
    if (!id) {
      id = await upload(path)
      assets.set(path, id)
    }
    return refs(id)
  }
  async function encode(input: Row): Promise<Row> {
    const output: Row = {}
    for (const [key, value] of Object.entries(input)) {
      if (value === '' || value == null) continue
      if (key === 'slug') output.slug = { _type: 'slug', current: value }
      else if (key === 'event') output.event = refs('event-' + value, true)
      else if (Array.isArray(value)) {
        const list = []
        for (const [i, child] of value.entries()) {
          if (typeof child !== 'object') list.push(child)
          else {
            const type =
              key === 'items' ? (input.kind === 'focus' ? 'focusItem' : 'actionLink') : objects[key]
            list.push({ _key: 'item' + i, _type: type, ...(await encode(child)) })
          }
        }
        if (list.length) output[key] = list
      } else if (typeof value === 'object') {
        output[key] = { _type: singles[key] || 'picture', ...(await encode(value as Row)) }
      } else if (key === 'src') output.image = { _type: 'image', asset: await asset(String(value)) }
      else output[key] = value
    }
    return output
  }
  const docs: SanityDocumentStub[] = []
  async function doc(_type: string, _id: string, row: Row) {
    docs.push({ _type, _id, ...(await encode(row)) })
  }
  await doc('homepage', 'homepage', seed.home)
  await doc('about', 'about', seed.about)
  await doc('reflections', 'reflections', seed.reflections)
  await doc('settings', 'settings', seed.settings)
  for (const e of seed.events) await doc('seminar', 'event-' + e.slug, e)
  for (const t of seed.teachings) await doc('teaching', 'teaching-' + t.slug, t)
  for (const l of seed.locations) await doc('outreach', 'outreach-' + l.order, l)
  for (const t of seed.testimonials) await doc('testimonial', 'testimonial-' + t.order, t)
  // Preserve the original decks and official logo in the Media Library as well as at their existing URLs.
  for (const file of [
    '/logo.webp',
    '/wordmark.webp',
    '/photos/chapel.webp',
    ...[10, 13, 14, 15, 17, ...Array.from({ length: 14 }, (_, i) => i + 18)].map(
      (i) => '/originals/' + i + '.webp',
    ),
  ])
    await asset(file)
  return docs
}
export async function migrate(
  client: SanityClient,
  read: (path: string) => Promise<Blob | Buffer>,
  progress: (text: string) => void,
) {
  const existing = await client.fetch<number>(
    'count(*[_type in ["homepage","about","settings","reflections","teaching","seminar","outreach","testimonial"]])',
  )
  if (existing)
    throw new Error(
      'This dataset already has ministry content. The importer only runs on an empty site.',
    )
  const docs = await buildDocuments(async (path) => {
    progress('Uploading ' + path.split('/').pop())
    const result = await client.assets.upload('image', await read(path), {
      filename: path.split('/').pop(),
      contentType: 'image/webp',
    })
    return result._id
  })
  const tx = client.transaction()
  for (const doc of docs) tx.create(doc)
  progress('Saving ' + docs.length + ' ministry documents')
  await tx.commit({ visibility: 'sync' })
  return docs.length
}
