import { test } from 'node:test'
import assert from 'node:assert/strict'
import { POST } from '../app/api/inquiry/route'
const valid = {
  name: 'Form Test',
  email: 'example@example.com',
  message: 'Testing a message.',
  website: '',
}
const host = 'example.com'
function submit(body = valid, origin = 'https://example.com') {
  return POST(
    new Request('https://example.com/api/inquiry', {
      method: 'POST',
      headers: { host, origin, 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
  )
}
test('Validation, spam limits and provider acceptance', async (t) => {
  delete process.env.RESEND_API_KEY
  const provider = t.mock.method(globalThis, 'fetch', async () =>
    Response.json({ error: 'reject' }, { status: 400 }),
  )
  assert.equal((await submit()).status, 503)
  process.env.RESEND_API_KEY = 'test'
  process.env.INQUIRY_FROM = 'from@example.com'
  process.env.INQUIRY_TO = 'to@example.com'
  assert.equal((await submit(valid, 'https://other.example.com')).status, 403)
  assert.equal((await submit({ ...valid, website: 'trap' })).status, 400)
  assert.equal((await submit({ ...valid, email: 'invalid' })).status, 400)
  assert.equal((await submit({ ...valid, message: 'hi' })).status, 400)
  assert.equal(provider.mock.callCount(), 0)
  assert.equal((await submit()).status, 502)
  provider.mock.mockImplementation(async () => Response.json({ id: 'provider-accepted' }))
  assert.deepEqual(await (await submit()).json(), { accepted: true })
  assert.equal((await submit()).status, 429)
  assert.equal(provider.mock.callCount(), 2)
})
