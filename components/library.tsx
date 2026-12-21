'use client'
import { useState } from 'react'
import { Search } from 'lucide-react'
import type { Teaching } from '@/lib/content'
import { Resources } from './shared'
export default function Library({ items }: { items: Teaching[] }) {
  const [query, search] = useState('')
  const [format, filter] = useState('')
  const [category, setCategory] = useState('')
  const results = items.filter(
    (i) =>
      (!format || format === i.format) &&
      (!category || category === i.category) &&
      [i.title, i.category, i.summary, i.body]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )
  return (
    <>
      <div className="filters">
        <label>
          <span className="sr-only">Search teachings</span>
          <Search size={20} />
          <input
            type="search"
            value={query}
            placeholder="Search teachings"
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {[...new Set(items.map((i) => i.category))].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select aria-label="Format" value={format} onChange={(e) => filter(e.target.value)}>
          <option value="">All formats</option>
          {['Article', 'PDF', 'Video', 'Reflection'].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="py-4 flex justify-between items-center min-h-20">
        <span role="status">
          {results.length} {results.length === 1 ? 'resource' : 'resources'}
        </span>
        {(format || category || query) && (
          <button
            className="underline py-2"
            onClick={() => {
              search('')
              filter('')
              setCategory('')
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      {results.length ? (
        <Resources items={results} />
      ) : (
        <p>
          {items.length
            ? 'No teachings match these filters. Try another format or search term.'
            : 'The library has no published resources yet.'}
        </p>
      )}
    </>
  )
}
