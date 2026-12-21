import { test } from 'node:test'
import assert from 'node:assert/strict'
import { evaluate, parse } from 'groq-js'
import { existsSync } from 'node:fs'
import { buildDocuments } from '../lib/migrate'
import { normalize, query } from '../lib/sanity'
import { pages } from '../lib/pages'
import seed from '../content/migration.json'

async function collection() {
  const assets: { _id: string; _type: string; url: string }[] = []
  const docs = await buildDocuments(async (path) => {
    assert(existsSync('public' + path), path)
    const id = 'asset-' + assets.length
    assets.push({
      _id: id,
      _type: 'sanity.imageAsset',
      url: 'https://cdn.sanity.io/images/demo/production/' + id + '.webp',
    })
    return id
  })
  const database = [...docs, ...assets]
  return {
    docs,
    assets,
    read: async () => {
      const result = await evaluate(parse(query), { dataset: database })
      return normalize(await result.get())
    },
    unpublish: (id: string) =>
      database.splice(
        database.findIndex((v) => v._id === id),
        1,
      ),
    publish: (doc: (typeof docs)[number]) => database.push(doc),
  }
}
test('Original migration and GROQ projections retain all published resources', async () => {
  const { read, docs, assets } = await collection()
  assert.equal(docs.length, 29)
  assert.equal(assets.length, 28)
  const migrated = await read()
  const original = normalize(seed)
  assert.deepEqual(migrated.teachings, original.teachings)
  assert.deepEqual(migrated.events, original.events)
  assert.deepEqual(migrated.locations, original.locations)
  assert.deepEqual(migrated.testimonials, original.testimonials)
  assert.deepEqual(migrated.questions, original.questions)
  assert.deepEqual(migrated.about.history, original.about.history)
  assert.equal(pages(migrated).size, 22)
})
test('Homepage image, ordering, visibility, testimonial and contact edits', async () => {
  const { read, docs } = await collection()
  const home = docs.find((d) => d._id === 'homepage')!
  const settings = docs.find((d) => d._id === 'settings')!
  const testimonial = docs.find((d) => d._type === 'testimonial')!
  const before = await read()
  const slides = home.slides as { photo: unknown }[]
  slides[0].photo = slides[1].photo
  const sections = home.sections as { enabled: boolean }[]
  sections.reverse()
  sections[0].enabled = false
  testimonial.quote = 'Edited testimonial in isolated test.'
  Object.assign(settings.contact as object, { address: 'Address edited in test' })
  const after = await read()
  assert.equal(after.home.slides[0].photo.src, before.home.slides[1].photo.src)
  assert.equal(after.home.sections[0].enabled, false)
  assert.equal(after.home.sections[0].kind, 'cta')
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
  unpublish('event-palawan-2025')
  assert.equal((await read()).locations[0].event, '')
})
test('Unsafe navigation is rejected', () => {
  const invalid = structuredClone(seed)
  invalid.settings.action.path = 'javascript:alert(1)'
  assert.throws(() => normalize(invalid))
})
