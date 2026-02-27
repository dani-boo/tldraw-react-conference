import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { SchedulePage } from './SchedulePage'

function renderSchedule() {
  return render(
    <BrowserRouter>
      <SchedulePage />
    </BrowserRouter>
  )
}

describe('SchedulePage', () => {
  it('renders schedule heading and search', () => {
    renderSchedule()
    expect(screen.getByRole('heading', { name: /schedule/i })).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/search sessions or speakers/i)).toBeInTheDocument()
  })

  it('renders schedule with Time and day columns', () => {
    renderSchedule()
    // Desktop: table; mobile: list. Both have Wednesday/Thursday labels.
    const wed = screen.getAllByText('Wednesday')
    const thu = screen.getAllByText('Thursday')
    expect(wed.length).toBeGreaterThan(0)
    expect(thu.length).toBeGreaterThan(0)
  })

  it('renders at least one session link', () => {
    renderSchedule()
    const links = screen.getAllByRole('link', { name: /keynote/i })
    expect(links.length).toBeGreaterThan(0)
  })
})
