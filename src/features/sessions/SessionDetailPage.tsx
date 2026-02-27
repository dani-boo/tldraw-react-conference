import { useParams, Link } from 'react-router-dom'
import { getConference } from '../../lib/data'
import { getStoredFavourites, toggleFavourite } from '../../lib/favourites'
import { useState } from 'react'

export function SessionDetailPage() {
  const { id } = useParams<{ id: string }>()
  const data = getConference()
  const [favourites, setFavourites] = useState<string[]>(() => getStoredFavourites())

  const session = id ? data.sessions.find((s) => s.id === id) : null
  const speakerNameById = (sid: string) => data.speakers.find((s) => s.id === sid)?.name ?? sid

  if (!session) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-neutral-900 mb-2">Session not found</h1>
        <Link to="/" className="text-purple-600 hover:text-purple-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded">
          Back to schedule
        </Link>
      </div>
    )
  }

  const isFav = favourites.includes(session.id)
  const names = session.speakerIds.map(speakerNameById)

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <p className="mb-4">
        <Link
          to="/"
          className="text-purple-600 hover:text-purple-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded"
        >
          &larr; Back to schedule
        </Link>
      </p>
      <article>
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">{session.title}</h1>
          <p className="text-neutral-600">
            {session.day}, {session.time}
          </p>
          {names.length > 0 && (
            <p className="mt-2">
              {names.map((name, i) => (
                <span key={i}>
                  <Link
                    to={`/speakers/${session.speakerIds[i]}`}
                    className="text-purple-600 hover:text-purple-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded"
                  >
                    {name}
                  </Link>
                  {i < names.length - 1 ? ', ' : ''}
                </span>
              ))}
            </p>
          )}
          <button
            type="button"
            onClick={() => setFavourites((prev) => toggleFavourite(prev, session.id))}
            aria-pressed={isFav}
            aria-label={isFav ? 'Remove from favourites' : 'Add to favourites'}
            className="mt-4 inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-neutral-300 hover:bg-neutral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            <span className={isFav ? 'text-amber-400' : 'text-neutral-400'}>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </span>
            {isFav ? 'Saved' : 'Save'}
          </button>
        </header>
        <p className="text-neutral-700 leading-relaxed mb-6">{session.description}</p>
        {session.videoId && (
          <div className="aspect-video rounded-xl overflow-hidden bg-neutral-900 mb-6">
            <iframe
              src={`https://www.youtube.com/embed/${session.videoId}`}
              title={session.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
        {session.videoId && (
          <a
            href={`https://www.youtube.com/watch?v=${session.videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded"
          >
            Watch on YouTube
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
              <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
            </svg>
          </a>
        )}
      </article>
    </div>
  )
}
