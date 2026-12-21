import type { Content } from '@/lib/content'
import { Address, Photo, More } from './shared'
export function History({ data }: { data: Content }) {
  return (
    <>
      <div className="split">
        <div>
          <div className="label">Our mission</div>
          <h2>{data.about.values.join('. ')}.</h2>
          <p>{data.about.mission}</p>
          <More href="/mission">Explore our mission</More>
        </div>
        <Photo
          src={data.about.image.src}
          alt={data.about.image.alt}
          credit={data.about.image.credit}
          big
        />
      </div>
      <div className="section reading">
        <h2>{data.about.timelineTitle}</h2>
        <ol className="timeline">
          {data.about.timeline.map(({ date, title, description: body }) => (
            <li key={date}>
              <div className="eyebrow">{date}</div>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {data.about.photos.map((p, i) => (
          <Photo key={i} {...p} />
        ))}
      </div>
      <article className="reading section">
        <div className="label">The original account</div>
        <h2>{data.about.historyTitle}</h2>
        {data.about.history.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </article>
      <div className="reading lined pt-10">
        <h2>Headquarters</h2>
        <Address contact={data.contact} />
      </div>
    </>
  )
}
export function Mandate({ data }: { data: Content }) {
  return (
    <div className="split">
      <Photo
        src={data.about.image.src}
        alt={data.about.image.alt}
        credit={data.about.image.credit}
        big
      />
      <div className="reading">
        <h2>{data.about.values.join('. ')}.</h2>
        {data.about.missionBody.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <More href="/teachings/meaning">The meaning of PIETAS</More>
        <br />
        <More href="/about">Our history</More>
      </div>
    </div>
  )
}
export function Blocks({ entries }: { entries: Content['settings']['involved'] }) {
  return (
    <div className="reading">
      {entries.map((b, i) => (
        <section className="mb-10" key={i}>
          <h2>{b.title}</h2>
          <p>{b.description}</p>
          {b.button && <More href={b.button.path}>{b.button.label}</More>}
        </section>
      ))}
    </div>
  )
}
