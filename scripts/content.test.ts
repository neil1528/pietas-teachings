import { test } from 'node:test'
import assert from 'node:assert/strict'
import { evaluate, parse } from 'groq-js'
import { existsSync } from 'node:fs'
import { teachingPath } from '../lib/paths'
import { buildDocuments } from '../lib/migrate'
import { normalize, query } from '../lib/sanity'
import { pages } from '../lib/pages'
import seed from '../content/migration.json'

async function collection() {
  const assets: { _id: string; _type: string; url: string }[] = []
  const files = new Map<string, string>()
  const docs = await buildDocuments(async (path) => {
    assert(existsSync('public' + path), 'Missing media file: public' + path)
    assert(!files.has(path), 'Asset uploaded twice: ' + path)
    files.set(path, 'https://cdn.sanity.io/images/demo/production/asset-' + assets.length + '.webp')
    const id = 'asset-' + assets.length
    assets.push({
      _id: id,
      _type: 'sanity.imageAsset',
      url: files.get(path)!,
    })
    return id
  })
  const database = [...docs, ...assets]
  return {
    docs,
    files,
    read: async () => {
      const result = await evaluate(parse(query), { dataset: database })
      return normalize(await result.get())
    },
    unpublish: (id: string) => {
      const index = database.findIndex((v) => v._id === id)
      assert(index >= 0, 'Missing test document: ' + id)
      database.splice(index, 1)
    },
    publish: (doc: (typeof docs)[number]) => database.push(doc),
  }
}
test('Migration preserves every document, image, published URL and relationship', async () => {
  const { read, docs, files } = await collection()
  const collections = [seed.teachings, seed.events, seed.locations, seed.testimonials]
  assert.equal(docs.length, 4 + collections.reduce((n, rows) => n + rows.length, 0))
  assert.equal(
    new Set(docs.map((doc) => doc._id)).size,
    docs.length,
    'Duplicate page address or list order',
  )
  const migrated = await read()
  // Substitute the mock CDN URLs before comparing the complete readback with the source.
  const expected = normalize(
    JSON.parse(JSON.stringify(seed, (key, value) => (key === 'src' ? files.get(value) : value))),
  )
  assert.deepEqual(migrated, expected)
  assert.deepEqual([...pages(migrated).keys()], [...pages(normalize(seed)).keys()])
})
test('Local destinations, resource files and event dates are consistent', () => {
  const data = normalize(seed)
  const paths = new Set(['/', ...pages(data).keys()])
  const links = [
    data.settings.action,
    data.home.secondary,
    ...data.home.slides.map((s) => s.button),
    ...data.settings.navigation.flatMap((n) => [n, ...n.items]),
    ...data.home.sections.flatMap((s) => [s.button, ...s.items]),
    ...[...data.settings.involved, ...data.settings.privacy].map((p) => p.button),
  ]
  for (const link of links) {
    if (!link?.path.startsWith('/')) continue
    const path = new URL(link.path, 'https://example.org').pathname
    assert(paths.has(path), 'Missing page at ' + path)
  }
  for (const event of data.events) {
    assert(!event.end || (event.start && event.start <= event.end), 'Check dates for ' + event.title)
  }
  for (const item of data.teachings) {
    assert(paths.has(teachingPath(item)), item.title)
    if (['PDF', 'Video'].includes(item.format))
      assert(item.url, 'Missing resource URL for ' + item.title)
    for (const id of item.originals) assert(existsSync('public/originals/' + id + '.webp'), item.title)
  }
})
test('Homepage image, ordering, visibility, testimonial and contact edits', async () => {
  const { read, docs, publish } = await collection()
  const home = docs.find((d) => d._id === 'homepage')!
  const settings = docs.find((d) => d._id === 'settings')!
  const testimonial = docs.find((d) => d._type === 'testimonial') ?? {
    _id: 'example',
    _type: 'testimonial',
    name: 'Test only',
    quote: 'Test only',
  }
  if (!docs.includes(testimonial)) publish(testimonial)
  const before = await read()
  const slides = home.slides as { photo: unknown }[]
  slides[0].photo = docs.find((d) => d._id === 'about')!.image
  const sections = (home.sections ?? []) as { enabled: boolean }[]
  if (!sections.length)
    Object.assign(home, { sections: [{ kind: 'cta', title: 'Local fixture', enabled: false }] })
  sections.reverse()
  if (sections.length) sections[0].enabled = false
  testimonial.quote = 'Edited testimonial in isolated test.'
  Object.assign(settings.contact as object, { address: 'Address edited in test' })
  const after = await read()
  assert.equal(after.home.slides[0].photo.src, before.about.image.src)
  assert.equal(after.home.sections[0].enabled, false)
  if (sections.length) assert.equal(after.home.sections[0].kind, before.home.sections.at(-1)?.kind)
  assert.equal(after.testimonials[0].quote, testimonial.quote)
  assert.equal(after.contact.address, 'Address edited in test')
})
test('New teaching, event, publishing and removal update library and routes', async () => {
  const { publish, unpublish, read } = await collection()
  const fields = {
    title: 'Test entry',
    summary: 'Isolated fixture',
    slug: { _type: 'slug', current: 'test-entry' },
  }
  publish({
    ...fields,
    _id: 'test-teaching',
    _type: 'teaching',
    category: 'Test',
    format: 'Video',
    url: 'https://example.com/watch',
  })
  publish({ ...fields, _id: 'test-event', _type: 'seminar', start: '2032-01-01' })
  const data = await read()
  assert(pages(data).has('/teachings/test-entry'))
  assert(pages(data).has('/events/test-entry'))
  unpublish('test-teaching')
  unpublish('test-event')
  const current = await read()
  assert(!pages(current).has('/teachings/test-entry'))
  assert(!pages(current).has('/events/test-entry'))
  const related = current.locations.find((l) => l.event)
  if (related) {
    unpublish('event-' + related.event)
    assert.equal((await read()).locations.find((l) => l.name === related.name)?.event, '')
  }
})
test('Unsafe navigation is rejected', () => {
  const invalid = structuredClone(seed)
  invalid.settings.action.path = 'javascript:alert(1)'
  assert.throws(() => normalize(invalid))
})
