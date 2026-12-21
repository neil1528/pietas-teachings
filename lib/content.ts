import 'server-only'
import { cache } from 'react'
import seed from '@/content/migration.json'
import { normalize, projectId, dataset, apiVersion, query } from './sanity'
export type { Content, Teaching, Seminar } from './model'
export const getContent = cache(async () => {
  if (!projectId || process.env.SANITY_BOOTSTRAP === '1') return normalize(seed)
  if (!/^[a-z0-9-]+$/.test(projectId) || !/^[-a-z0-9_]+$/.test(dataset))
    throw new Error('Check Sanity configuration')
  const api = new URL(
    'https://' + projectId + '.api.sanity.io/v' + apiVersion + '/data/query/' + dataset,
  )
  api.searchParams.set('query', query)
  api.searchParams.set('perspective', 'published')
  const token = process.env.SANITY_API_READ_TOKEN
  const response = await fetch(api, {
    headers: token ? { Authorization: 'Bearer ' + token } : {},
    next: { revalidate: 60, tags: ['ministry'] },
    signal: AbortSignal.timeout(10000),
  })
  if (!response.ok) throw new Error('Sanity read failed: ' + response.status)
  return normalize((await response.json()).result)
})
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
export const site = new URL(
  process.env.SITE_URL || (productionHost ? 'https://' + productionHost : 'https://pietasteachings.com'),
)
