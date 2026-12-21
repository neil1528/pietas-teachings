'use client'
import { useEffect, useRef, useState } from 'react'
import type { Content } from '@/lib/content'
import { Gallery, More } from './shared'
import { MapPin } from 'lucide-react'
// Offset close controls while keeping a line to the projected coordinates.
function markers(locations: Content['locations'], width: number) {
  const height = width * 0.435
  const points = locations.map((l) => {
    const x = ((l.longitude + 180) * width) / 360,
      y = ((90 - l.latitude) * width) / 360
    return { x, y, left: x, top: y }
  })
  for (let pass = 0; pass < 10; pass++) {
    points.forEach((a, i) => {
      for (const b of points.slice(i + 1)) {
        const x = a.left - b.left || 0.01,
          y = a.top - b.top
        const d = Math.hypot(x, y)
        if (d >= 42) continue
        const offset = (42 - d) / 2 / d
        a.left += x * offset
        a.top += y * offset
        b.left -= x * offset
        b.top -= y * offset
      }
      a.left = Math.min(width - 18, Math.max(18, a.left))
      a.top = Math.min(height - 18, Math.max(18, a.top))
    })
  }
  return points
}
export default function OutreachMap({ locations }: { locations: Content['locations'] }) {
  const [name, choose] = useState('')
  const world = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(650)
  useEffect(() => {
    if (!world.current) return
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width || 650))
    observer.observe(world.current)
    return () => observer.disconnect()
  }, [locations.length])
  const pins = markers(locations, width)
  const current = locations.find((l) => l.name === name) ?? locations[0]
  if (!current) return <p>No outreach profiles have been published yet.</p>
  return (
    <div className="atlas">
      <div ref={world} className="world" role="group" aria-label="Outreach map">
        <svg
          aria-hidden="true"
          viewBox={'0 0 ' + width + ' ' + width * 0.435}
          className="absolute inset-0 w-full"
        >
          {pins.map(
            ({ x, y, left, top }, i) =>
              Math.hypot(x - left, y - top) > 5 && (
                <g key={i} stroke="#193d2f">
                  <line x1={x} y1={y} x2={left} y2={top} />
                  <circle cx={x} cy={y} r={2.3} fill="#193d2f" />
                </g>
              ),
          )}
        </svg>
        {locations.map((l, i) => (
          <button
            type="button"
            key={l.name}
            title={l.name}
            aria-label={i + 1 + ' ' + l.name}
            aria-pressed={l === current}
            onClick={() => choose(l.name)}
            style={{
              left: (pins[i].left * 100) / width + '%',
              top: (pins[i].top * 100) / (width * 0.435) + '%',
            }}
          >
            <span>{i + 1}</span>
          </button>
        ))}
      </div>
      <div>
        <div className="countries" role="group" aria-label="Countries and regions">
          {locations.map((l, i) => (
            <button
              type="button"
              key={l.name}
              aria-pressed={l === current}
              onClick={() => choose(l.name)}
            >
              <b>{i + 1}.</b> {l.name}
            </button>
          ))}
        </div>
        <div className="profile" aria-live="polite">
          <h3>
            <MapPin size={22} />
            {current.name}
          </h3>
          <p>{current.summary}</p>
          {current.event && <More href={'/events/' + current.event}>View event</More>}
          <Gallery photos={current.gallery} />
        </div>
      </div>
    </div>
  )
}
