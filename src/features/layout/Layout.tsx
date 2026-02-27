import { Link, Outlet, useLocation } from 'react-router-dom'

export function Layout() {
  const location = useLocation()
  const isSchedule = location.pathname === '/' || location.pathname.startsWith('/sessions') || location.pathname.startsWith('/speakers')

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-neutral-900 focus:outline-2 focus:outline-purple-500 focus:rounded"
      >
        Skip to main content
      </a>
      <header className="bg-neutral-900 text-white">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4" aria-label="Main">
          <Link
            to="/"
            className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2 text-left font-medium hover:text-white focus:text-white"
          >
            <span className="text-lg">React.js Conf</span>
            <span className="text-sm text-neutral-400">January 28 & 29, Facebook HQ, CA</span>
          </Link>
          <ul className="flex gap-6 list-none m-0 p-0">
            <li>
              <Link
                to="/"
                className={`text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900 rounded ${
                  isSchedule ? 'text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Schedule &amp; Videos
              </Link>
            </li>
            <li>
              <Link
                to="/venue"
                className={`text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900 rounded ${
                  location.pathname === '/venue' ? 'text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Venue
              </Link>
            </li>
          </ul>
        </nav>
      </header>
      <main id="main" className="flex-1" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="bg-neutral-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-sm">
          <Link
            to="/code-of-conduct"
            className="text-neutral-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
          >
            Code of Conduct
          </Link>
          <p className="text-neutral-500 mt-2">© 2015 Facebook Inc.</p>
        </div>
      </footer>
    </div>
  )
}
