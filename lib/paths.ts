import type { Teaching, Seminar } from './content'
export function teachingPath(item: Teaching) {
  return item.format === 'Reflection' && item.slug === 'questions'
    ? '/reflections'
    : '/teachings/' + item.slug
}
export function dates(event: Seminar) {
  const format = (date: string) =>
    new Date(date + 'T12:00:00Z').toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    })
  return event.start
    ? format(event.start) + (event.end && event.end !== event.start ? ' – ' + format(event.end) : '')
    : 'Date unconfirmed'
}
export const past = (event: Seminar) =>
  Boolean(event.start && (event.end || event.start) < new Date().toISOString().slice(0, 10))
