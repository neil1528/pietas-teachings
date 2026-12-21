'use client'
import { useCallback, useEffect, useState, useRef } from 'react'
import { useClient, useCurrentUser } from 'sanity'
import { createPortal } from 'react-dom'
import { apiVersion, normalize, query } from '@/lib/sanity'
import { pages } from '@/lib/pages'
import type { Content } from '@/lib/model'
import { Shell } from '@/components/shell'
import { Landing } from '@/components/landing'
import { Internal } from '@/components/internal'
import { migrate } from '@/lib/migrate'
import Image from 'next/image'
import './tools.css'

export function Preview() {
  const client = useClient({ apiVersion })
  const [data, setData] = useState<Content>()
  const [message, report] = useState('Loading drafts…')
  const [path, select] = useState('/')
  const [mobile, resize] = useState(false)
  const [root, attach] = useState<HTMLElement | null>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  useEffect(() => {
    function ready(event: MessageEvent) {
      if (
        event.origin === window.location.origin &&
        event.source === frame.current?.contentWindow &&
        event.data === 'pietas-preview-ready'
      )
        attach(frame.current?.contentDocument?.getElementById('preview-root') || null)
    }
    window.addEventListener('message', ready)
    return () => window.removeEventListener('message', ready)
  }, [])
  const refresh = useCallback(async () => {
    report('Loading drafts…')
    try {
      const snapshot = await client.withConfig({ perspective: 'drafts', useCdn: false }).fetch(query)
      setData(normalize(snapshot))
      report('Includes your saved drafts. Links stay in preview.')
    } catch (e) {
      report(e instanceof Error ? e.message : 'Unable to load preview.')
    }
  }, [client])
  useEffect(() => {
    void Promise.resolve().then(refresh)
  }, [refresh])
  const routes = data ? pages(data) : new Map()
  const info = routes.get(path)
  return (
    <div className="ministry-tool">
      <div className="tool-bar">
        <select aria-label="Page to preview" value={path} onChange={(e) => select(e.target.value)}>
          <option value="/">Homepage</option>
          {[...routes].map(([url, p]) => (
            <option key={url} value={url}>
              {p.title}
            </option>
          ))}
        </select>
        <button onClick={() => void refresh()}>Refresh drafts</button>
        <button onClick={() => resize(!mobile)}>{mobile ? 'Desktop view' : 'Phone view'}</button>
        <span role="status">{message}</span>
      </div>
      <iframe
        src="/preview"
        title="Draft website"
        style={{ maxWidth: mobile ? 390 : '100%' }}
        ref={frame}
      />
      {root &&
        data &&
        createPortal(
          <div
            key={path}
            onClickCapture={(e) => {
              const anchor = (e.target as HTMLElement).closest('a')
              if (!anchor) return
              e.preventDefault()
              e.stopPropagation()
              const target = new URL(anchor.href, window.location.origin)
              if (
                target.origin === window.location.origin &&
                (target.pathname === '/' || routes.has(target.pathname))
              ) {
                select(target.pathname)
                root.ownerDocument.defaultView?.scrollTo(0, 0)
              }
            }}
          >
            <Shell data={data}>
              {info ? (
                <Internal
                  data={data}
                  page={info}
                  path={path}
                  origin={window.location.origin}
                  enabled={false}
                />
              ) : (
                <Landing data={data} />
              )}
            </Shell>
          </div>,
          root,
        )}
    </div>
  )
}

type Asset = { _id: string; originalFilename?: string; url: string; _type: string }
export function Media() {
  const client = useClient({ apiVersion })
  const [files, set] = useState<Asset[]>([])
  const [search, change] = useState('')
  const [busy, working] = useState(false)
  const [message, report] = useState('')
  const load = useCallback(async () => {
    const rows = await client.fetch<Asset[]>(
      '*[_type in ["sanity.imageAsset","sanity.fileAsset"]]|order(_createdAt desc){_id,_type,originalFilename,url}',
    )
    set(rows)
  }, [client])
  useEffect(() => {
    void Promise.resolve()
      .then(load)
      .catch(() => report('Unable to load the library.'))
  }, [load])
  return (
    <div className="ministry-tool">
      <div className="tool-bar">
        <label>
          Find a file <input type="search" value={search} onChange={(e) => change(e.target.value)} />
        </label>
        <label>
          Upload approved photos or PDFs{' '}
          <input
            type="file"
            multiple
            disabled={busy}
            accept="image/jpeg,image/png,image/webp,application/pdf"
            onChange={async (e) => {
              const selected = Array.from(e.target.files || [])
              e.target.value = ''
              working(true)
              try {
                for (const file of selected) {
                  if (!['application/pdf', 'image/png', 'image/jpeg', 'image/webp'].includes(file.type))
                    throw new Error('Unsupported file type.')
                  report('Uploading ' + file.name)
                  await client.assets.upload(file.type === 'application/pdf' ? 'file' : 'image', file, {
                    filename: file.name,
                  })
                }
                await load()
                report('Upload complete.')
              } catch {
                report('Could not upload. Check the file and your permissions.')
              } finally {
                working(false)
              }
            }}
          />
        </label>
        <span role="status">{message}</span>
      </div>
      <div className="media-list">
        {files
          .filter((f) => f.originalFilename?.toLowerCase().includes(search.toLowerCase()) || !search)
          .map((f) => (
            <div key={f._id}>
              {f._type === 'sanity.imageAsset' && (
                <Image src={f.url} unoptimized alt="" width={200} height={130} />
              )}
              <a target="_blank" rel="noopener noreferrer" href={f.url}>
                {f.originalFilename || 'View file'}
              </a>
              <button
                onClick={async () => {
                  await navigator.clipboard.writeText(f.url)
                  report('Link copied.')
                }}
              >
                Copy link
              </button>
            </div>
          ))}
      </div>
    </div>
  )
}
export function Import() {
  const client = useClient({ apiVersion })
  const user = useCurrentUser()
  const [status, report] = useState('')
  const [busy, setBusy] = useState(false)
  if (!user?.roles.some((r) => r.name === 'administrator')) return <p>Administrator access required.</p>
  return (
    <div className="ministry-tool">
      <div className="tool-bar">
        <p>
          One-time import for a new, empty dataset. Publishes the reviewed snapshot, including named
          testimonials and original slides. Confirm rights before importing.
        </p>
        <button
          disabled={busy}
          onClick={async () => {
            if (!window.confirm('Publish the reviewed PIETAS materials to this empty dataset?')) return
            setBusy(true)
            try {
              const count = await migrate(
                client.withConfig({ perspective: 'raw', useCdn: false }),
                async (path) => {
                  const res = await fetch(path)
                  if (!res.ok) throw new Error('Cannot load ' + path)
                  return res.blob()
                },
                report,
              )
              report(count + ' records imported. Open Preview to review your site.')
            } catch (e) {
              report(e instanceof Error ? e.message : 'Import failed.')
            } finally {
              setBusy(false)
            }
          }}
        >
          Import ministry content
        </button>
        <span role="status">{status}</span>
      </div>
    </div>
  )
}
