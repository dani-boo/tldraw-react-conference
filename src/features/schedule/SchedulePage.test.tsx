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

  it('renders schedule table with Time and day columns', () => {
    renderSchedule()
    expect(screen.getByRole('table', { name: /conference schedule/i })).toBeInTheDocument()
    expect(screen.getByText('Wednesday')).toBeInTheDocument()
    expect(screen.getByText('Thursday')).toBeInTheDocument()
  })

  it('renders at least one session link', () => {
    renderSchedule()
    const links = screen.getAllByRole('link', { name: /keynote/i })
    expect(links.length).toBeGreaterThan(0)
  })
})
