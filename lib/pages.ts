import { teachingPath } from './paths'
import type { Content, Teaching, Seminar } from './model'
export type PageInfo = {
  title: string
  description: string
  label: string
  seoTitle?: string
  seoDescription?: string
  teaching?: Teaching
  event?: Seminar
}
export function pages(data: Content) {
  const pages = new Map<string, PageInfo>()
  for (const p of data.settings.pageInfo) {
    const label = ['/about', '/mission', '/headquarters'].includes(p.path)
      ? 'About PIETAS'
      : p.path === '/reflections'
        ? 'Teaching Library'
        : 'PIETAS Teachings'
    const description =
      p.description ||
      (p.path === '/mission' ? data.about.mission : data.contact.church + ' · ' + data.contact.address)
    pages.set(p.path, { ...p, label, description })
  }
  for (const t of data.teachings) {
    const path = teachingPath(t)
    if (path !== '/reflections')
      pages.set(path, {
        title: t.title,
        description: t.summary,
        seoTitle: t.seoTitle,
        seoDescription: t.seoDescription,
        label: t.category + ' · ' + t.format,
        teaching: t,
      })
  }
  for (const e of data.events)
    pages.set('/events/' + e.slug, {
      title: e.title,
      description: e.summary,
      label: 'Events & Seminars',
      seoTitle: e.seoTitle,
      seoDescription: e.seoDescription,
      event: e,
    })
  return pages
}
