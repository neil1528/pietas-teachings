import Link from 'next/link'
import { ArrowRight, UsersRound, BookOpen, Globe2 } from 'lucide-react'
import type { Content, Section } from '@/lib/model'
import { More, Photo, Resources, EventFeature, Testimony } from './shared'
import Hero from './hero'
import OutreachMap from './map'

function HomeSection({ s, data }: { s: Section; data: Content }) {
  const { about, locations, teachings, events, testimonials, questions } = data
  const action = s.button && <More href={s.button.path}>{s.button.label}</More>
  const title = (
    <div className="section-title">
      <h2>{s.title}</h2>
      {action}
    </div>
  )
  const copy = s.description && <p>{s.description}</p>
  switch (s.kind) {
    case 'mission':
      return (
        <section className="wrap section split mission">
          <div className="frame">
            <Photo {...(s.photo || about.image)} big />
          </div>
          <div>
            <div className="label">{s.label}</div>
            <h2>
              {s.title}
              <br />
              <em>{s.accent}</em>
            </h2>
            <p>{s.description || about.mission}</p>
            {action}
          </div>
        </section>
      )
    case 'focus':
      return (
        <section className="focus section">
          <div className="wrap">
            <h2>{s.title}</h2>
            {copy}
            <div className="grid md:grid-cols-3">
              {s.items.map(({ title, description, path }, i) => {
                const Icon = [UsersRound, BookOpen, Globe2][i] || BookOpen
                return (
                  <Link key={i} href={path}>
                    <Icon size={34} strokeWidth={1.4} />
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <ArrowRight size={22} />
                  </Link>
                )
              })}
            </div>
            {action}
          </div>
        </section>
      )
    case 'story':
      return (
        <section className="wrap section split story">
          <div>
            <div className="label">{s.label}</div>
            <h2>
              {s.title} <em>{s.accent}</em>
            </h2>
            {copy}
            {action}
          </div>
          {s.photo && <Photo {...s.photo} big />}
        </section>
      )
    case 'teachings': {
      const featured = teachings.filter((t) => t.featured)
      return (
        <section className="wrap section lined">
          {title}
          {copy}
          <Resources items={featured.length ? featured : teachings.slice(0, 3)} />
        </section>
      )
    }
    case 'event': {
      const event = events.find((e) => e.featured) ?? events[0]
      return event ? (
        <section className="forest">
          <div className="wrap section">
            <h2 className="sr-only">{s.title}</h2>
            <EventFeature
              event={event}
              heading={s.title}
              description={s.description}
              button={s.detailLabel || undefined}
            />
            {action}
          </div>
        </section>
      ) : null
    }
    case 'outreach':
      return (
        <section className="wrap section">
          {title}
          {copy}
          <OutreachMap locations={locations} />
        </section>
      )
    case 'testimony': {
      const testimony = testimonials.find((t) => t.featured) ?? testimonials[0]
      const related = events.find((e) => e.slug === testimony?.event)
      return testimony ? (
        <section className="testimony section">
          <div className="wrap">
            <h2 className="label">
              {s.title}
              {related && ' · ' + related.title}
            </h2>
            {copy}
            <Testimony item={testimony} short />
            {action}
          </div>
        </section>
      ) : null
    }
    case 'reflection':
      return questions.length ? (
        <section className="wrap section split">
          {s.photo && <Photo {...s.photo} big />}
          <div>
            <div className="label">{s.title}</div>
            <h2>
              <em>{s.description || questions[1] || questions[0]}</em>
            </h2>
            {action}
          </div>
        </section>
      ) : null
    case 'cta':
      return (
        <section className="cta section">
          <div className="wrap section-title">
            <div>
              <h2>{s.title}</h2>
              {copy}
            </div>
            {s.button && (
              <Link className="btn gold" href={s.button.path}>
                {s.button.label}
                <ArrowRight size={18} />
              </Link>
            )}
          </div>
        </section>
      )
  }
}
export function Landing({ data }: { data: Content }) {
  return (
    <>
      <Hero home={data.home} values={data.about.values} />
      {data.home.sections.map((s, i) => s.enabled && <HomeSection key={i} s={s} data={data} />)}
    </>
  )
}
