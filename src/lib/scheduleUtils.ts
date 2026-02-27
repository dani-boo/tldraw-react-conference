import type { Session } from '../types/conference'

/** Time slot key for grouping (e.g. "10:00-10:30am"). */
export type TimeSlot = string

/** Group sessions by time slot, then by date. Returns a map of time -> { date -> session }. */
export function groupSessionsByTimeAndDay(sessions: Session[]): Map<TimeSlot, Record<string, Session>> {
  const byTime = new Map<TimeSlot, Record<string, Session>>()
  for (const s of sessions) {
    const slot = s.time
    if (!byTime.has(slot)) byTime.set(slot, {})
    const dayMap = byTime.get(slot)!
    dayMap[s.date] = s
  }
  return byTime
}

/** Ordered time slots for the schedule (morning to evening). */
const TIME_ORDER = [
  '10:00-10:30am',
  '10:30-11:00am',
  '11:00-11:30am',
  '11:30-12:00pm',
  '12:00-12:30pm',
  '12:30-2:00pm',
  '2:00-2:30pm',
  '2:30-3:00pm',
  '3:00-3:30pm',
  '3:30-4:00pm',
  '4:00-4:30pm',
  '4:30-5:00pm',
  '5:00-5:30pm',
  '5:30-6:00pm',
]

/** Return time slots in display order. Slots not in TIME_ORDER go at the end. */
export function sortTimeSlots(slots: TimeSlot[]): TimeSlot[] {
  const ordered: TimeSlot[] = []
  const seen = new Set(slots)
  for (const t of TIME_ORDER) {
    if (seen.has(t)) ordered.push(t)
  }
  for (const t of slots) {
    if (!TIME_ORDER.includes(t)) ordered.push(t)
  }
  return ordered
}

/** Match session or speaker names against a query (case insensitive). */
export function sessionMatchesSearch(session: Session, speakerNames: string[], query: string): boolean {
  if (!query.trim()) return true
  const q = query.toLowerCase().trim()
  if (session.title.toLowerCase().includes(q)) return true
  for (const name of speakerNames) {
    if (name.toLowerCase().includes(q)) return true
  }
  return false
}

/** Filter sessions by search query. */
export function filterSessionsBySearch(
  sessions: Session[],
  speakerNameById: (id: string) => string,
  query: string
): Session[] {
  if (!query.trim()) return sessions
  return sessions.filter((s) => {
    const names = s.speakerIds.map(speakerNameById)
    return sessionMatchesSearch(s, names, query)
  })
}
