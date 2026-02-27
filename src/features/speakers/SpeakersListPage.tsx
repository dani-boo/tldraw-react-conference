import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { getConference } from '../../lib/data'

export function SpeakersListPage() {
  const data = getConference()
  const [search, setSearch] = useState('')
  const filtered = useMemo(() => {
    if (!search.trim()) return data.speakers
    const q = search.toLowerCase().trim()
    return data.speakers.filter((s) => s.name.toLowerCase().includes(q))
  }, [data.speakers, search])

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-neutral-900 mb-6">Speakers</h1>
      <label htmlFor="speaker-search" className="sr-only">Search speakers</label>
      <input
        id="speaker-search"
        type="search"
        placeholder="Search speakers..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-md px-4 py-2.5 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-neutral-900 mb-8"
        autoComplete="off"
      />
      <ul className="space-y-4 list-none p-0 m-0">
        {filtered.map((speaker) => (
          <li key={speaker.id}>
            <Link
              to={`/speakers/${speaker.id}`}
              className="flex items-center gap-4 p-4 rounded-xl border border-neutral-200 hover:bg-purple-50/30 hover:border-purple-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              <img
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(speaker.name)}&size=64`}
                alt=""
                width={64}
                height={64}
                className="w-16 h-16 rounded-full object-cover bg-neutral-200"
                loading="lazy"
              />
              <span className="font-medium text-neutral-900">{speaker.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      {filtered.length === 0 && (
        <p className="text-neutral-600" role="status">No speakers match your search.</p>
      )}
    </div>
  )
}
