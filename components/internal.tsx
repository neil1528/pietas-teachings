import type { Content } from '@/lib/model'
import type { PageInfo } from '@/lib/pages'
import { History, Mandate, Blocks } from '@/components/about'
import {
  Testimonials,
  EventList,
  EventDetails,
  TeachingArticle,
  Reflections,
} from '@/components/reading'
import Library from '@/components/library'
import OutreachMap from '@/components/map'
import { Address, More } from '@/components/shared'
import { Inquiry } from '@/components/forms'

type ViewProps = { data: Content; page: PageInfo; path: string; enabled: boolean; origin: string }
function Body({ data, page, path, enabled, origin }: ViewProps) {
  if (page.teaching) return <TeachingArticle item={page.teaching} />
  if (page.event) return <EventDetails origin={origin} event={page.event} items={data.testimonials} />
  switch (path) {
    case '/about':
      return <History data={data} />
    case '/mission':
      return <Mandate data={data} />
    case '/teachings':
      return <Library items={data.teachings} />
    case '/reflections':
      return <Reflections questions={data.questions} />
    case '/outreach':
      return <OutreachMap locations={data.locations} />
    case '/events':
      return <EventList items={data.events} />
    case '/testimonials':
      return <Testimonials data={data} />
    case '/contact':
      return (
        <div className="split contact">
          <div>
            <h2>Headquarters</h2>
            <Address contact={data.contact} />
          </div>
          <Inquiry enabled={enabled} />
        </div>
      )
    case '/headquarters':
      return (
        <div className="reading">
          <Address contact={data.contact} />
          <More href="/contact">Contact the ministry</More>
        </div>
      )
    case '/get-involved':
      return <Blocks entries={data.settings.involved} />
    case '/privacy':
      return <Blocks entries={data.settings.privacy} />
    default:
      return null
  }
}
export function Internal({ page, path, data, enabled, origin }: ViewProps) {
  return (
    <>
      <div className="forest banner">
        <div className="wrap">
          <div className="label">{page.label}</div>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
        </div>
      </div>
      <div className="wrap section inside">
        <Body origin={origin} enabled={enabled} data={data} path={path} page={page} />
      </div>
    </>
  )
}
