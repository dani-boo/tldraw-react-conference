import type { ConferenceData } from '../types/conference'
import conferenceJson from '../data/conference.json'

const data = conferenceJson as unknown as ConferenceData
let cached: ConferenceData | null = null

/** Return conference fixture. Cached after first access. */
export function getConference(): ConferenceData {
  if (cached) return cached
  cached = data
  return data
}
