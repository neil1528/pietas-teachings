import { readFile } from 'node:fs/promises'
import { createClient } from '@sanity/client'
import { migrate } from '../lib/migrate'
import { projectId, dataset, apiVersion, query, normalize } from '../lib/sanity'

async function main() {
  const token = process.env.SANITY_MIGRATION_TOKEN
  if (!token || !projectId || !process.argv.includes('--confirm-empty'))
    throw new Error('Set the migration token and project ID and explicitly confirm the empty dataset.')
  const client = createClient({
    projectId,
    dataset,
    apiVersion,
    token,
    useCdn: false,
    perspective: 'raw',
  })
  await migrate(client, (path) => readFile('public' + path), console.log)
  const live = normalize(await client.withConfig({ perspective: 'published' }).fetch(query))
  console.log('Verified published teachings:', live.teachings.length)
}
main().catch((e) => {
  console.error(e.message)
  process.exitCode = 1
})
