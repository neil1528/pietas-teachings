import Link from 'next/link'
import { projectId } from '@/lib/sanity'
import { ArrowUpRight, Play } from 'lucide-react'
import type { Content, Teaching, Seminar } from '@/lib/model'
import { dates, past } from '@/lib/paths'
import { Gallery, More, EventCover, EventFeature, Testimony } from './shared'
import { Print } from './forms'

export function Originals({ ids }: { ids: number[] }) {
  return (
    <div className="no-print originals">
      {ids.map((id, i) => (
        <a className="more" key={id} href={'/originals/' + id + '.webp'}>
          Original slide {ids.length > 1 ? i + 1 : ''}
          <ArrowUpRight size={16} />
        </a>
      ))}
    </div>
  )
}
export function Reflections({ questions }: { questions: string[] }) {
  return (
    <div className="reading">
      {questions.length ? (
        <ol className="questions">
          {questions.map((q, i) => (
            <li key={i}>{q}</li>
          ))}
        </ol>
      ) : (
        <p>No questions are available at the moment.</p>
      )}
      <Print />
      <Originals ids={[10]} />
      <More href="/teachings">Teaching Library</More>
    </div>
  )
}
export function TeachingArticle({ item }: { item: Teaching }) {
  const lines = item.paragraphs.map(
    (p) => (p.style === 'heading' ? '# ' : p.style === 'step' ? '- ' : '') + p.text,
  )
  return (
    <article className="reading">
      {lines.map((line, i) => {
        if (line.startsWith('# ')) return <h2 key={i}>{line.slice(2)}</h2>
        if (!line.startsWith('- ')) return <p key={i}>{line}</p>
        if (lines[i - 1]?.startsWith('- ')) return null
        let end = i + 1
        while (lines[end]?.startsWith('- ')) end++
        return (
          <ol key={i}>
            {lines.slice(i, end).map((s, k) => (
              <li key={k}>{s.slice(2)}</li>
            ))}
          </ol>
        )
      })}
      {!lines.length && !item.url && <p>This resource is currently unavailable.</p>}
      {item.url && (
        <a href={item.url} className="btn">
          {item.format === 'Video'
            ? 'Watch video'
            : item.format === 'PDF'
              ? 'Open PDF'
              : 'Open resource'}
          <ArrowUpRight size={18} />
        </a>
      )}
      {item.format === 'Reflection' && <Print />}
      <Gallery photos={item.gallery} />
      <Originals ids={item.originals} />
      <More href="/teachings">All teachings</More>
    </article>
  )
}
export function EventList({ items }: { items: Seminar[] }) {
  const ordered = items.toSorted((a, b) => a.start.localeCompare(b.start))
  const groups: [string, Seminar[]][] = [
    ['Upcoming events', ordered.filter((e) => e.start && !past(e))],
    ['Date unconfirmed', ordered.filter((e) => !e.start)],
    ['Past events', ordered.filter(past).reverse()],
  ]
  return (
    <div className="events">
      {groups.map(([label, list]) =>
        label === 'Date unconfirmed' && !list.length ? null : (
          <section key={label}>
            <h2>{label}</h2>
            {list.length ? (
              list.map((e) => <EventFeature event={e} key={e.slug} compact />)
            ) : (
              <p>There are no {label.toLowerCase()} listed.</p>
            )}
          </section>
        ),
      )}
    </div>
  )
}
export function EventDetails({
  event,
  items,
  origin,
}: {
  origin: string
  event: Seminar
  items: Content['testimonials']
}) {
  const structured = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    description: event.summary,
    startDate: event.start,
    endDate: event.end || undefined,
    location: { '@type': 'Place', name: event.place },
    url: new URL('/events/' + event.slug, origin).href,
  }
  return (
    <div className="reading">
      {event.start && event.place && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, '\\u003c') }}
        />
      )}
      {event.video && <EventCover event={event} />}
      <h2>{dates(event)}</h2>
      {event.place && <p>{event.place}</p>}
      <div className="actions mt-8">
        {event.video && (
          <a href={event.video} className="btn">
            <Play size={17} /> Watch seminar video
          </a>
        )}
        {!past(event) && event.registration && (
          <a className="btn gold" href={event.registration}>
            Register <ArrowUpRight size={18} />
          </a>
        )}
      </div>
      {event.documents.map((d) => (
        <p key={d.url}>
          <a className="more" href={d.url}>
            {d.label} <ArrowUpRight size={16} />
          </a>
        </p>
      ))}
      <Gallery photos={event.gallery} />
      {items.some((t) => t.event === event.slug) && (
        <p>
          <More href={'/testimonials#' + event.slug}>Read seminar testimonials</More>
        </p>
      )}
      <More href="/events">All events and seminars</More>
    </div>
  )
}
export function Testimonials({ data }: { data: Content }) {
  if (!data.testimonials.length) return <p>There are no published testimonials yet.</p>
  return (
    <>
      {[...new Set(data.testimonials.map((t) => t.event))].map((slug) => {
        const event = data.events.find((e) => e.slug === slug)
        return (
          <section id={slug || undefined} key={slug}>
            {event && (
              <>
                <h2>
                  <Link href={'/events/' + event.slug}>{event.title}</Link>
                </h2>
                <p>{dates(event)}</p>
              </>
            )}
            <div className="testimonials">
              {data.testimonials
                .filter((t) => t.event === slug)
                .map((item, i) => (
                  <Testimony key={i} item={item} />
                ))}
            </div>
            {!projectId && slug === 'palawan-2025' && <Originals ids={[28, 29, 30, 31]} />}
          </section>
        )
      })}
    </>
  )
}
