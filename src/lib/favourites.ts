const STORAGE_KEY = 'react-conf-2015-favourites'

/** Get stored favourite session IDs. */
export function getStoredFavourites(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter((x): x is string => typeof x === 'string')
  } catch {
    return []
  }
}

/** Save favourite session IDs to localStorage. */
export function setStoredFavourites(ids: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  } catch {
    // Ignore storage errors (e.g. private mode)
  }
}

/** Toggle session id in stored favourites. Returns new list. */
export function toggleFavourite(current: string[], sessionId: string): string[] {
  const set = new Set(current)
  if (set.has(sessionId)) {
    set.delete(sessionId)
  } else {
    set.add(sessionId)
  }
  const next = Array.from(set)
  setStoredFavourites(next)
  return next
}
