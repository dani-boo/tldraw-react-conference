import { getConference } from '../../lib/data'

export function VenuePage() {
  const data = getConference()
  const { mainCopy, places } = data.venue

  return (
    <>
      <section className="relative h-64 sm:h-80 bg-neutral-200" aria-label="Conference location map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.639087073386!2d-122.15063368469205!3d37.48449797981205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fbc96de8dc419%3A0x64979e438bf4e3a5!2sFacebook%20HQ!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Facebook HQ location"
          className="absolute inset-0 w-full h-full"
        />
      </section>

      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6">
        <h1 className="text-4xl sm:text-5xl font-bold text-neutral-900 mb-6">Venue</h1>
        <div className="max-w-3xl mb-12">
          <p className="text-neutral-700 whitespace-pre-line leading-relaxed">
            {mainCopy}
          </p>
          <p className="mt-4 text-neutral-700">
            <a
              href="https://www.marriott.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-600 hover:text-purple-700 font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded"
            >
              Click here to book
            </a>
            {' '}
            <span className="text-red-600 font-medium">(sold out)</span>. We will be running shuttle buses between the hotel and the conference.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {places.map((place) => (
            <article
              key={place.id}
              className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-sm"
            >
              <img
                src={place.imageUrl}
                alt=""
                width={800}
                height={450}
                className="w-full aspect-video object-cover bg-neutral-200"
                loading="lazy"
              />
              <div className="p-6">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">{place.name}</h2>
                <p className="text-neutral-700 mb-3 flex items-start gap-2">
                  <span className="text-purple-500 flex-shrink-0 mt-0.5" aria-hidden>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span>{place.address}</span>
                </p>
                <a
                  href={place.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded"
                >
                  View on map
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                    <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                  </svg>
                </a>
                {place.soldOut && (
                  <p className="mt-3 text-sm">
                    <span className="text-neutral-400 line-through">Book</span>
                    <span className="ml-2 text-red-600 font-medium">(sold out)</span>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}
