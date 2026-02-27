import { describe, it, expect, beforeEach } from 'vitest'
import { getStoredFavourites, setStoredFavourites, toggleFavourite } from './favourites'

describe('favourites', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('getStoredFavourites returns empty array when nothing stored', () => {
    expect(getStoredFavourites()).toEqual([])
  })

  it('setStoredFavourites and getStoredFavourites round-trip', () => {
    setStoredFavourites(['a', 'b'])
    expect(getStoredFavourites()).toEqual(['a', 'b'])
  })

  it('toggleFavourite adds id when not present', () => {
    const next = toggleFavourite([], 's1')
    expect(next).toEqual(['s1'])
  })

  it('toggleFavourite removes id when present', () => {
    const next = toggleFavourite(['s1', 's2'], 's1')
    expect(next).toEqual(['s2'])
  })

  it('toggleFavourite persists to localStorage', () => {
    toggleFavourite([], 's1')
    expect(getStoredFavourites()).toEqual(['s1'])
  })
})
