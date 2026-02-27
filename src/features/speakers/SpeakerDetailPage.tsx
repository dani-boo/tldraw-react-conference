import { useParams, Link } from 'react-router-dom'
import { getConference } from '../../lib/data'

export function SpeakerDetailPage() {
  const { id } = useParams<{ id: string }>()
  const data = getConference()
  const speaker = id ? data.speakers.find((s) => s.id === id) : null
  const sessions = speaker
    ? data.sessions.filter((s) => s.speakerIds.includes(speaker.id))
    : []

  if (!speaker) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-neutral-900 mb-2">Speaker not found</h1>
        <Link to="/speakers" className="text-purple-600 hover:text-purple-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded">
          Back to speakers
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <p className="mb-4">
        <Link
          to="/speakers"
          className="text-purple-600 hover:text-purple-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded"
        >
          &larr; Back to speakers
        </Link>
      </p>
      <article className="flex flex-col sm:flex-row gap-6">
        <img
          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(speaker.name)}&size=128`}
          alt=""
          width={128}
          height={128}
          className="w-32 h-32 rounded-full object-cover bg-neutral-200 flex-shrink-0"
        />
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">{speaker.name}</h1>
          {speaker.bio && <p className="text-neutral-700 leading-relaxed mb-6">{speaker.bio}</p>}
          <h2 className="text-lg font-semibold text-neutral-900 mb-3">Sessions</h2>
          <ul className="space-y-2 list-none p-0 m-0">
            {sessions.map((s) => (
              <li key={s.id}>
                <Link
                  to={`/sessions/${s.id}`}
                  className="text-purple-600 hover:text-purple-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded"
                >
                  {s.title}
                </Link>
                <span className="text-neutral-500 text-sm ml-2">{s.day}, {s.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  )
}
