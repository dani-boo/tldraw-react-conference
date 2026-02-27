# React.js Conf 2015 – Conference Day App

A schedule-first web app for the 2015 React conference. Attendees can browse the schedule, watch session videos, view speakers, and save favourites. No checkout or auth.

![React Conference 2015 tech test app screenshot](public/react-conf-tech-test-screenshot.png)

## Setup

- **Node**: Use Node 22 (see `.nvmrc`). Run `nvm use` if you use nvm.
- **Package manager**: pnpm 9 or later.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173).

**Commands**

| Command      | Description                |
|-------------|----------------------------|
| `pnpm dev`  | Start dev server           |
| `pnpm build`| Production build           |
| `pnpm preview` | Preview production build |
| `pnpm test` | Run tests (watch)          |
| `pnpm test:run` | Run tests once          |
| `pnpm lint` | Run ESLint                 |

## Decisions and trade-offs

- **Data**: Conference data lives in `src/data/conference.json` (and a copy in `data/` for reference). It was derived from the original site and the Figma prototype (video IDs, descriptions). Static JSON keeps the app simple and fast; no API or scraping at runtime.
- **Routing**: React Router v6 with a single layout (nav + main + footer). Routes: `/` (schedule), `/sessions/:id`, `/speakers`, `/speakers/:id`, `/venue`, `/code-of-conduct`.
- **State**: No global store. Schedule search and favourites live in component state. Favourites are persisted in `localStorage` via `src/lib/favourites.ts`.
- **Styling**: Tailwind only. Focus states use `focus-visible` and a purple ring. Skip link and semantic headings are in place for accessibility.
- **Tests**: Vitest + Testing Library. Unit tests cover schedule grouping/sorting/filtering and favourites; one integration test checks that the schedule page renders and shows the table and a session link. Vitest runs from `vitest.config.ts` so the main Vite config stays build-only and avoids Vitest/Vite type clashes.

## Next steps

- Add break/lunch rows to the schedule table so time slots align with the original design (e.g. 11:00–11:30 Break).
- Persist search or filters in the URL (e.g. `?q=react`) so links can be shared.
- Add a “Favourites” view or filter to show only starred sessions.
- Add lazy loading for below-the-fold video iframes (e.g. `loading="lazy"` is already on some; could defer iframe `src` until in view).
- Run Lighthouse and fix any remaining a11y or performance issues to hold 90+.
- Optional: E2E smoke test with Playwright for critical flows.

## Structure

- `src/features/` – layout, schedule, sessions, speakers, venue, code-of-conduct (feature folders).
- `src/lib/` – data loader, schedule utils, favourites (pure helpers).
- `src/types/` – shared TypeScript types for conference data.
- `src/data/` – static conference fixture (sessions, speakers, venue).
- `src/test/` – Vitest setup (e.g. jest-dom, cleanup).
