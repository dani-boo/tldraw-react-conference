import { Link } from 'react-router-dom'

export function CodeOfConductPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-neutral-900 mb-8">Code of Conduct</h1>

      <p className="text-neutral-700 leading-relaxed mb-8">
        All delegates, speakers and volunteers at React.js Conf are required to agree with the
        following code of conduct. Organizers will enforce this code throughout the event.
      </p>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-neutral-900 mb-4">The Quick Version</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          Facebook is dedicated to providing a harassment-free conference experience for everyone,
          regardless of gender, sexual orientation, disability, physical appearance, body size,
          race, or religion. We do not tolerate harassment of conference participants in any form.
          Sexual language and imagery is not appropriate for any conference venue, including talks.
        </p>
        <p className="text-neutral-700 leading-relaxed">
          Conference participants violating these rules may be sanctioned or expelled from the
          conference without a refund at the discretion of the conference organizers.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-neutral-900 mb-4">The Less Quick Version</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          Harassment includes offensive verbal comments related to gender, sexual orientation,
          disability, physical appearance, body size, race, religion, sexual images in public
          spaces, deliberate intimidation, stalking, following, harassing photography or recording,
          sustained disruption of talks or other events, inappropriate physical contact, and
          unwelcome sexual attention.
        </p>
        <p className="text-neutral-700 leading-relaxed mb-4">
          Participants asked to stop any harassing behavior are expected to comply immediately.
        </p>
        <p className="text-neutral-700 leading-relaxed mb-4">
          If a participant engages in harassing behavior, the conference organizers may take any
          action they deem appropriate, including warning the offender or expulsion from the
          conference with no refund.
        </p>
        <p className="text-neutral-700 leading-relaxed mb-4">
          If you are being harassed, notice that someone else is being harassed, or have any other
          concerns, please contact a member of conference staff immediately.
        </p>
        <p className="text-neutral-700 leading-relaxed mb-4">
          Conference staff will be happy to help participants contact venue security or local law
          enforcement, provide escorts, or otherwise assist those experiencing harassment to feel
          safe for the duration of the conference. We value your attendance.
        </p>
        <p className="text-neutral-700 leading-relaxed">
          We expect participants to follow these rules at all conference venues and
          conference-related social events.
        </p>
      </section>

      <p className="text-neutral-600 text-sm">
        This Code of Conduct is borrowed from{' '}
        <a
          href="http://jsconf.com/codeofconduct.html"
          target="_blank"
          rel="noopener noreferrer"
          className="text-purple-600 hover:text-purple-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded"
        >
          JSConf Code of Conduct
        </a>
        .
      </p>

      <p className="mt-8">
        <Link
          to="/"
          className="text-purple-600 hover:text-purple-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded"
        >
          &larr; Back to schedule
        </Link>
      </p>
    </div>
  )
}
