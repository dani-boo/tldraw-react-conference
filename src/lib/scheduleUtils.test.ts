import { describe, it, expect } from 'vitest'
import {
  groupSessionsByTimeAndDay,
  sortTimeSlots,
  sessionMatchesSearch,
  filterSessionsBySearch,
} from './scheduleUtils'
import type { Session } from '../types/conference'

const sessions: Session[] = [
  {
    id: '1',
    title: 'React Native',
    time: '10:00-10:30am',
    day: 'Wednesday',
    date: '2015-01-28',
    speakerIds: ['chris'],
    description: 'Intro to React Native',
    videoId: 'abc',
    isBreak: false,
  },
  {
    id: '2',
    title: 'Flux Panel',
    time: '3:30-4:00pm',
    day: 'Thursday',
    date: '2015-01-29',
    speakerIds: ['bill'],
    description: 'Panel on Flux',
    videoId: null,
    isBreak: false,
  },
  {
    id: '3',
    title: 'Keynote',
    time: '10:00-10:30am',
    day: 'Thursday',
    date: '2015-01-29',
    speakerIds: ['chris'],
    description: 'Opening',
    videoId: null,
    isBreak: false,
  },
]

describe('groupSessionsByTimeAndDay', () => {
  it('groups sessions by time then by date', () => {
    const grouped = groupSessionsByTimeAndDay(sessions)
    expect(grouped.size).toBe(2)
    expect(grouped.get('10:00-10:30am')).toEqual({
      '2015-01-28': sessions[0],
      '2015-01-29': sessions[2],
    })
    expect(grouped.get('3:30-4:00pm')).toEqual({
      '2015-01-29': sessions[1],
    })
  })
})

describe('sortTimeSlots', () => {
  it('returns slots in display order', () => {
    const slots = ['3:30-4:00pm', '10:00-10:30am', '5:30-6:00pm']
    const sorted = sortTimeSlots(slots)
    expect(sorted[0]).toBe('10:00-10:30am')
    expect(sorted[1]).toBe('3:30-4:00pm')
    expect(sorted[2]).toBe('5:30-6:00pm')
  })
})

describe('sessionMatchesSearch', () => {
  it('matches session title', () => {
    expect(sessionMatchesSearch(sessions[0], ['Chris'], 'react')).toBe(true)
    expect(sessionMatchesSearch(sessions[0], ['Chris'], 'native')).toBe(true)
  })
  it('matches speaker name', () => {
    expect(sessionMatchesSearch(sessions[0], ['Christopher Chedeau'], 'Christopher')).toBe(true)
  })
  it('returns true for empty query', () => {
    expect(sessionMatchesSearch(sessions[0], ['Chris'], '')).toBe(true)
    expect(sessionMatchesSearch(sessions[0], ['Chris'], '   ')).toBe(true)
  })
  it('returns false when no match', () => {
    expect(sessionMatchesSearch(sessions[0], ['Chris'], 'flux')).toBe(false)
  })
})

describe('filterSessionsBySearch', () => {
  const speakerNameById = (id: string) => (id === 'chris' ? 'Christopher Chedeau' : 'Bill Fisher')

  it('returns all sessions when query is empty', () => {
    const result = filterSessionsBySearch(sessions, speakerNameById, '')
    expect(result).toHaveLength(3)
  })
  it('filters by title', () => {
    const result = filterSessionsBySearch(sessions, speakerNameById, 'Flux')
    expect(result).toHaveLength(1)
    expect(result[0].title).toBe('Flux Panel')
  })
  it('filters by speaker name', () => {
    const result = filterSessionsBySearch(sessions, speakerNameById, 'Christopher')
    expect(result).toHaveLength(2)
  })
})
