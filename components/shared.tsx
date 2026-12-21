import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight, BookOpen, FileText, Play, MessageCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Content, Teaching, Seminar } from '@/lib/content'
import { dates, teachingPath } from '@/lib/paths'
export function More({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="more">
      {children} <ArrowRight size={18} />
    </Link>
  )
}
export function Photo({
  src,
  alt,
  credit = '',
  big = false,
}: {
  src: string
  alt: string
  credit?: string
  big?: boolean
}) {
  return (
    <figure className="photo">
      <Image
        fill
        src={src}
        alt={alt}
        sizes={big ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 33vw'}
        className="object-cover"
      />
      {credit && <figcaption>{credit}</figcaption>}
    </figure>
  )
}
export function Gallery({ photos }: { photos: Seminar['gallery'] }) {
  return photos.length ? (
    <div className="gallery grid gap-5 sm:grid-cols-2 lg:grid-cols-3 my-10">
      {photos.map(({ src, alt, credit }, i) => (
        <a key={i} href={src}>
          <Photo src={src} alt={alt} credit={credit} />
        </a>
      ))}
    </div>
  ) : null
}
export function Resources({ items }: { items: Teaching[] }) {
  if (!items.length) return <p>No materials are available here yet.</p>
  return (
    <div className="resources">
      {items.map((item) => {
        const Icon = { Article: BookOpen, PDF: FileText, Video: Play, Reflection: MessageCircle }[
          item.format
        ]
        return (
          <Link className="resource" href={teachingPath(item)} key={item.slug}>
            <span className="resource-icon">
              <Icon size={25} strokeWidth={1.5} />
            </span>
            <div>
              <div className="eyebrow">
                {item.category} · {item.format}
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </div>
            <ArrowUpRight className="self-center" />
          </Link>
        )
      })}
    </div>
  )
}
export function EventCover({ event }: { event: Seminar }) {
  const cover = (
    <Photo
      src={event.gallery[0]?.src || '/photos/chapel.webp'}
      alt={event.gallery[0]?.alt || 'Sunlight across pews in an empty chapel'}
      credit={event.gallery.length ? event.gallery[0].credit : 'AI illustration'}
      big
    />
  )
  return event.video ? (
    <a className="video" href={event.video}>
      <strong className="sr-only">Watch video for {event.title}</strong>
      {cover}
      <span>
        <Play size={26} fill="currentColor" />
      </span>
    </a>
  ) : (
    cover
  )
}
export function EventFeature({
  event,
  compact = false,
  heading = 'Events & Seminars',
  button = 'Event details',
  description,
}: {
  event: Seminar
  compact?: boolean
  heading?: string
  button?: string
  description?: string
}) {
  return (
    <article className={'event-feature ' + (compact ? 'compact' : '')}>
      {!compact && <EventCover event={event} />}
      <div>
        {!compact && <div className="label">{heading}</div>}
        <h3>{event.title}</h3>
        {(!compact || event.start || event.place) && (
          <div className="mt-5 font-medium text-sm">
            {[dates(event), event.place].filter(Boolean).join(' · ')}
          </div>
        )}
        <p>{description || event.summary}</p>
        <More href={'/events/' + event.slug}>{button}</More>
      </div>
    </article>
  )
}
export function Testimony({
  item,
  short = false,
}: {
  item: Content['testimonials'][number]
  short?: boolean
}) {
  return (
    <figure className="quote">
      <blockquote>
        “{short && item.excerpt && item.quote.includes(item.excerpt) ? item.excerpt : item.quote}”
      </blockquote>
      <figcaption>
        {item.name}
        {item.role && <span>{item.role}</span>}
      </figcaption>
    </figure>
  )
}
export function Address({ contact: c }: { contact: Content['contact'] }) {
  return (
    <address className="not-italic">
      <strong>{c.church}</strong>
      <br />
      {c.address}
      <br />
      <a
        className="more"
        href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.address)}
      >
        View on map <ArrowUpRight size={16} />
      </a>
      {c.email && (
        <a className="block underline" href={'mailto:' + c.email}>
          {c.email}
        </a>
      )}
      {c.phone && (
        <a className="block underline" href={'tel:' + c.phone}>
          {c.phone}
        </a>
      )}
      {c.socials.map((s) => (
        <a className="block underline" key={s.url} href={s.url}>
          {s.label}
        </a>
      ))}
    </address>
  )
}
