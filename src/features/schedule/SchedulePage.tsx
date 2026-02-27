import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { getConference } from '../../lib/data'
import {
  groupSessionsByTimeAndDay,
  sortTimeSlots,
  filterSessionsBySearch,
} from '../../lib/scheduleUtils'
import { getStoredFavourites, toggleFavourite } from '../../lib/favourites'
import type { Session } from '../../types/conference'

function SessionCell({
  session,
  speakerNames,
  isFav,
  onToggleFav,
}: {
  session: Session
  speakerNames: string[]
  isFav: boolean
  onToggleFav: () => void
}) {
  return (
    <div className="flex items-start gap-2">
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-neutral-900 text-sm leading-snug mb-0.5">
          <Link
            to={`/sessions/${session.id}`}
            className="text-neutral-900 hover:text-purple-600 focus:text-purple-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-1 rounded"
          >
            {session.title}
          </Link>
        </h3>
        {speakerNames.length > 0 && (
          <p className="text-xs text-neutral-600">{speakerNames.join(', ')}</p>
        )}
        {session.videoId && (
          <a
            href={`https://www.youtube.com/watch?v=${session.videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-purple-600 hover:text-purple-700 mt-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded"
          >
            Watch on YouTube
            <span aria-hidden className="inline-block w-3 h-3">
              <svg fill="currentColor" viewBox="0 0 20 20" aria-hidden>
                <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
              </svg>
            </span>
          </a>
        )}
      </div>
      <button
        type="button"
        onClick={onToggleFav}
        aria-pressed={isFav}
        aria-label={isFav ? 'Remove from favourites' : 'Add to favourites'}
        className="p-1 rounded hover:bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 flex-shrink-0"
      >
        <span
          className={`block w-4 h-4 ${
            isFav ? 'text-amber-400' : 'text-neutral-300'
          }`}
          aria-hidden
        >
          <svg fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </span>
      </button>
    </div>
  )
}

export function SchedulePage() {
  const data = getConference()
  const [search, setSearch] = useState('')
  const [favourites, setFavourites] = useState<string[]>(() => getStoredFavourites())

  const speakerNameById = useMemo(() => {
    const map = new Map<string, string>()
    for (const s of data.speakers) map.set(s.id, s.name)
    return (id: string) => map.get(id) ?? id
  }, [data.speakers])

  const filteredSessions = useMemo(
    () => filterSessionsBySearch(data.sessions, speakerNameById, search),
    [data.sessions, speakerNameById, search]
  )

  const grouped = useMemo(
    () => groupSessionsByTimeAndDay(filteredSessions),
    [filteredSessions]
  )
  const timeSlots = sortTimeSlots(Array.from(grouped.keys()))

  const handleToggleFav = (sessionId: string) => {
    setFavourites((prev) => toggleFavourite(prev, sessionId))
  }

  return (
    <>
      <section className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-2">Schedule</h1>
          <p className="text-lg text-indigo-100">January 28 &amp; 29 — Facebook HQ, CA</p>
          <p className="mt-4">
            <Link
              to="/speakers"
              className="text-indigo-100 hover:text-white underline focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
            >
              View speakers
            </Link>
          </p>
        </div>
      </section>

      <div className="sticky top-0 z-10 bg-white border-b border-neutral-200 shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6">
          <label htmlFor="schedule-search" className="sr-only">
            Search sessions or speakers
          </label>
          <div className="relative max-w-md">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" aria-hidden>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              id="schedule-search"
              type="search"
              placeholder="Search sessions or speakers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-neutral-900"
              autoComplete="off"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6">
        {/* Mobile: stacked by time slot so columns don't fight for space */}
        <div className="md:hidden space-y-3" role="list" aria-label="Conference schedule">
          {timeSlots.map((time) => {
            const dayMap = grouped.get(time) ?? {}
            const wed = dayMap['2015-01-28']
            const thu = dayMap['2015-01-29']
            const hasContent = wed || thu
            if (!hasContent) return null
            return (
              <section
                key={time}
                className="bg-white rounded-xl border border-neutral-200 overflow-hidden shadow-sm"
                role="listitem"
              >
                <div className="px-4 py-2.5 bg-neutral-50 font-semibold text-neutral-700 text-sm border-b border-neutral-200">
                  {time}
                </div>
                <div className="divide-y divide-neutral-100">
                  <div className="px-4 py-3">
                    <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-1.5">Wednesday</p>
                    {wed ? (
                      wed.isBreak ? (
                        <span className="text-sm text-neutral-500 italic">{wed.title}</span>
                      ) : (
                        <SessionCell
                          session={wed}
                          speakerNames={wed.speakerIds.map(speakerNameById)}
                          isFav={favourites.includes(wed.id)}
                          onToggleFav={() => handleToggleFav(wed.id)}
                        />
                      )
                    ) : (
                      <span className="text-sm text-neutral-400">—</span>
                    )}
                  </div>
                  <div className="px-4 py-3">
                    <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-1.5">Thursday</p>
                    {thu ? (
                      thu.isBreak ? (
                        <span className="text-sm text-neutral-500 italic">{thu.title}</span>
                      ) : (
                        <SessionCell
                          session={thu}
                          speakerNames={thu.speakerIds.map(speakerNameById)}
                          isFav={favourites.includes(thu.id)}
                          onToggleFav={() => handleToggleFav(thu.id)}
                        />
                      )
                    ) : (
                      <span className="text-sm text-neutral-400">—</span>
                    )}
                  </div>
                </div>
              </section>
            )
          })}
        </div>

        {/* Desktop: 3-column table */}
        <div className="hidden md:block bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm">
          <div className="grid grid-cols-[minmax(0,140px)_1fr_1fr] border-b border-neutral-200 bg-neutral-50">
            <div className="px-4 py-4 font-semibold text-neutral-900 text-sm">Time</div>
            <div className="px-4 py-4 font-semibold text-neutral-900 border-l border-neutral-200">Wednesday</div>
            <div className="px-4 py-4 font-semibold text-neutral-900 border-l border-neutral-200">Thursday</div>
          </div>
          <div role="table" aria-label="Conference schedule">
            {timeSlots.map((time) => {
              const dayMap = grouped.get(time) ?? {}
              const wed = dayMap['2015-01-28']
              const thu = dayMap['2015-01-29']
              const hasContent = wed || thu
              if (!hasContent) return null
              return (
                <div
                  key={time}
                  className={`grid grid-cols-[minmax(0,140px)_1fr_1fr] border-b border-neutral-200 last:border-b-0 ${
                    !wed?.isBreak && !thu?.isBreak ? 'hover:bg-purple-50/30' : 'bg-neutral-50'
                  }`}
                  role="row"
                >
                  <div className="px-4 py-3 text-sm font-medium text-neutral-600 border-r border-neutral-200 flex items-start pt-4" role="cell">
                    {time}
                  </div>
                  <div className="px-4 py-3 border-r border-neutral-200" role="cell">
                    {wed ? (
                      wed.isBreak ? (
                        <span className="text-sm text-neutral-500 italic">{wed.title}</span>
                      ) : (
                        <SessionCell
                          session={wed}
                          speakerNames={wed.speakerIds.map(speakerNameById)}
                          isFav={favourites.includes(wed.id)}
                          onToggleFav={() => handleToggleFav(wed.id)}
                        />
                      )
                    ) : null}
                  </div>
                  <div className="px-4 py-3" role="cell">
                    {thu ? (
                      thu.isBreak ? (
                        <span className="text-sm text-neutral-500 italic">{thu.title}</span>
                      ) : (
                        <SessionCell
                          session={thu}
                          speakerNames={thu.speakerIds.map(speakerNameById)}
                          isFav={favourites.includes(thu.id)}
                          onToggleFav={() => handleToggleFav(thu.id)}
                        />
                      )
                    ) : null}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {filteredSessions.length === 0 && (
          <p className="mt-6 text-neutral-600 text-center" role="status">
            No sessions match your search.
          </p>
        )}

        <VideosSection
          sessions={data.sessions}
          speakerNameById={speakerNameById}
          favourites={favourites}
          onToggleFav={handleToggleFav}
        />
      </div>
    </>
  )
}

function VideosSection({
  sessions,
  speakerNameById,
  favourites,
  onToggleFav,
}: {
  sessions: Session[]
  speakerNameById: (id: string) => string
  favourites: string[]
  onToggleFav: (id: string) => void
}) {
  const day1 = sessions.filter((s) => s.date === '2015-01-28')
  const day2 = sessions.filter((s) => s.date === '2015-01-29')

  return (
    <div className="mt-12 pb-12">
      <h2 className="text-3xl font-bold text-neutral-900 mb-2">Day 1</h2>
      <p className="text-neutral-600 mb-8">Wednesday, January 28</p>
      <div className="space-y-12" role="list">
        {day1.map((session) => (
          <VideoRow
            key={session.id}
            session={session}
            speakerNameById={speakerNameById}
            isFav={favourites.includes(session.id)}
            onToggleFav={() => onToggleFav(session.id)}
          />
        ))}

        <h2 className="text-3xl font-bold text-neutral-900 mb-2 mt-16">Day 2</h2>
        <p className="text-neutral-600 mb-8">Thursday, January 29</p>
        {day2.map((session) => (
          <VideoRow
            key={session.id}
            session={session}
            speakerNameById={speakerNameById}
            isFav={favourites.includes(session.id)}
            onToggleFav={() => onToggleFav(session.id)}
          />
        ))}
      </div>
    </div>
  )
}

function VideoRow({
  session,
  speakerNameById,
  isFav,
  onToggleFav,
}: {
  session: Session
  speakerNameById: (id: string) => string
  isFav: boolean
  onToggleFav: () => void
}) {
  const names = session.speakerIds.map(speakerNameById)
  const byLine = names.length > 0 ? `by ${names.join(' and ')}` : ''

  return (
    <article className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm p-6 sm:p-8" role="listitem">
      <div className="flex flex-wrap items-center gap-4 mb-4">
        {session.speakerIds.slice(0, 3).map((id) => (
          <img
            key={id}
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(speakerNameById(id))}&size=48`}
            alt=""
            width={48}
            height={48}
            className="w-12 h-12 rounded-full object-cover bg-neutral-200"
            loading="lazy"
          />
        ))}
        <div>
          <h3 className="text-xl font-semibold text-neutral-900">{session.title}</h3>
          {byLine && <p className="text-sm text-neutral-600">{byLine}</p>}
          <p className="text-xs text-neutral-500">{session.day}, {session.time}</p>
        </div>
        <button
          type="button"
          onClick={onToggleFav}
          aria-pressed={isFav}
          aria-label={isFav ? 'Remove from favourites' : 'Add to favourites'}
          className="ml-auto p-2 rounded hover:bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
        >
          <span className={`block w-5 h-5 ${isFav ? 'text-amber-400' : 'text-neutral-300'}`} aria-hidden>
            <svg fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </span>
        </button>
      </div>
      {session.videoId && (
        <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
          <iframe
            src={`https://www.youtube.com/embed/${session.videoId}`}
            title={session.title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>
      )}
      <p className="text-neutral-700 leading-relaxed">{session.description}</p>
      {session.videoId && (
        <a
          href={`https://www.youtube.com/watch?v=${session.videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm text-purple-600 hover:text-purple-700 mt-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded"
        >
          Watch on YouTube
          <span aria-hidden className="inline-block w-4 h-4">
            <svg fill="currentColor" viewBox="0 0 20 20">
              <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
              <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
            </svg>
          </span>
        </a>
      )}
    </article>
  )
}
