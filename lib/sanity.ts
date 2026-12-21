import { schema } from './model'
export const apiVersion = '2026-01-01'
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
// Query projections resolve only published records or the current Studio user's drafts.
// The two clients explicitly set the perspective. Never send a write credential here.
const picture = '{"src": image.asset->url, alt, credit}'
const gallery = 'gallery[]' + picture
export const query = `{
 "home": *[_id=="homepage"][0]{
   seoTitle,seoDescription,secondary,slides[]{...,"photo":photo${picture}},
   sections[]{...,"photo":photo${picture}}
 },
 "about": *[_id=="about"][0]{...,"image":image${picture},"photos":photos[]${picture}},
 "settings": *[_id=="settings"][0]{...,"previewImage":previewImage${picture}},
 "reflections": *[_id=="reflections"][0]{questions},
 "teachings": *[_type=="teaching"] | order(coalesce(order,9999),_createdAt desc){
   ...,"slug":slug.current,"url":coalesce(select(format=='PDF'=>pdf.asset->url),url,""),"gallery":${gallery}
 },
 "events": *[_type=="seminar"] | order(coalesce(order,9999),_createdAt desc){
   ...,"slug":slug.current,"gallery":${gallery},"documents":documents[]{label,"url":coalesce(pdf.asset->url,url)}
 },
 "locations": *[_type=="outreach"] | order(coalesce(order,9999),_createdAt desc){
   ...,"event":coalesce(event->slug.current,""),"gallery":${gallery}
 },
 "testimonials": *[_type=="testimonial"] | order(coalesce(order,9999),_createdAt desc){
   ...,"event":coalesce(event->slug.current,"")
 }
}`
// GROQ returns null for missing projections. Apply the same field defaults as Studio.
export function normalize(input: unknown) {
  const data = JSON.parse(JSON.stringify(input), (_, value) => (value === null ? undefined : value))
  const parsed = schema.safeParse(data)
  if (!parsed.success) {
    const issue = parsed.error.issues[0]
    throw new Error('Please check ' + issue.path.join(' → ') + '. ' + issue.message)
  }
  return parsed.data
}
