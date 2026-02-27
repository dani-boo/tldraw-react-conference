# Planning: 2015 React Conf Day App (Attendee-first)

Goal: ship a polished, runnable conference day web app in ~2 hours (can run longer, but keep scope tight).
Principles: clarity > cleverness, accessibility + performance by default, minimal architecture, great TS, tests that prove core behaviour.

## Assumptions
- “Existing data from the website” can be captured as a local JSON fixture (fastest + reliable for a tech test).
- Core attendee needs: find sessions fast, understand what’s on now/next, filter/search, see speakers, star favourites.

## Scope (MVP)
- Schedule view: grouped by time, optional track filter
- Session detail page
- Speaker list + speaker detail
- Search + filters (track, day/time)
- Favourites (localStorage)
- Good a11y + Lighthouse-friendly baseline
- Tests: core utils + a couple integration tests

## Visual Direction (Figma)

A lightweight Figma prototype is included in `/figma`.

Purpose:
- guide layout, spacing, and hierarchy
- improve usability and visual clarity

Constraints:
- visual reference only
- no heavy design-system implementation
- prioritise fast Tailwind implementation over pixel perfection

## Nice-to-haves (only if time)
- “Happening now / next up” highlight
- Persisted filters in URL query params
- Offline-ish caching (if data fetched)
- Basic empty/error states polish
- E2E smoke test (Playwright) if easy

---

## Plan with rough time estimates

### 0) Repo + tooling setup (10–15 min)
- Create app with Vite + React + TypeScript (strict)
- Add:
  - Vitest + Testing Library + jsdom
  - ESLint + Prettier
  - React Router (or Next.js if chosen upfront)
- Add basic folder structure:
  - `src/features/*` (schedule, sessions, speakers, favourites)
  - `src/lib/*` (storage, date/time helpers, data parsing)
  - `src/ui/*` (reusable components)
- Add CI-ish scripts: `dev`, `build`, `test`, `lint`

### 1) Data: extract + normalise (15–25 min)
- Pull existing site data into `data/raw/*` (HTML/JSON) and create `data/seed.ts` or a one-off script.
- Produce `src/data/conference.json` with stable types:
  - `Session { id, title, start, end, track?, speakerIds[], description?, location? }`
  - `Speaker { id, name, bio?, avatarUrl?, links? }`
- Write parsing/normalisation helpers + unit tests for:
  - sorting, grouping by time
  - track extraction defaults
  - speaker/session relationships

### 2) App skeleton + routing (10–15 min)
- Routes:
  - `/` -> schedule
  - `/sessions/:id`
  - `/speakers`
  - `/speakers/:id`
  - `/favourites` (optional if time, or integrate into schedule)
- Layout:
  - header with nav + search
  - main content
  - skip link

### 3) Schedule MVP (25–35 min)
- Group sessions by time slot (or start time)
- Track filter + search input
- Session cards/rows with:
  - time, title, speakers, track label
  - favourite toggle
  - link to detail
- A11y:
  - semantic lists, headings
  - focus-visible states
  - buttons for toggles, proper labels

### 4) Detail pages (20–30 min)
- Session detail:
  - title, time, speakers (links), description
  - favourite toggle
- Speaker list:
  - searchable list
- Speaker detail:
  - bio, sessions they appear in

### 5) Favourites (10–15 min)
- `useFavourites()` hook backed by localStorage
- Keep it deterministic + easy to test
- Tests for storage helpers + hook behaviour (basic)

### 6) Tests + polish pass (20–30 min)
- Unit tests:
  - grouping/sorting/filtering utils
  - favourites storage
- Integration tests (Testing Library):
  - schedule renders from fixture
  - filter/search changes results
  - favourite persists
- Polish:
  - empty states (“No sessions match…”)
  - 404 route
  - basic loading/error states (even if data local)

### 7) Lighthouse + performance pass (10–20 min)
- Ensure:
  - proper titles/meta
  - responsive layout
  - avoid layout shift
  - accessible colour contrast
  - no blocking font loads
- Run Lighthouse once and fix obvious issues.

### 8) README + wrap-up (10–15 min)
- Setup instructions
- Product decisions + trade-offs
- What I would do next with more time
- Note on data source approach (fixture for stability)

---

## Risk log (things that can blow the timebox)
- Over-building design system components
- Over-polishing UI before core flows work
- Trying to fetch/scrape data dynamically in-app
- Too much routing/state management ceremony

## Definition of done (for submission)
- `pnpm install && pnpm dev` works
- schedule browsing + session detail + speakers work
- favourites work
- tests run and pass
- Lighthouse is “happy enough” for a tech test (no obvious a11y/perf issues)
- code is readable and explainable in an interview

## Shipped after MVP
- Code of Conduct page at `/code-of-conduct` (content adapted from JSConf; link in footer).
- Footer (Code of Conduct link, copyright) moved into Layout so it appears on all pages.