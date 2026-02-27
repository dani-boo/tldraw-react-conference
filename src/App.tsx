import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './features/layout/Layout'
import { SchedulePage } from './features/schedule/SchedulePage'
import { SessionDetailPage } from './features/sessions/SessionDetailPage'
import { SpeakersListPage } from './features/speakers/SpeakersListPage'
import { SpeakerDetailPage } from './features/speakers/SpeakerDetailPage'
import { VenuePage } from './features/venue/VenuePage'
import { CodeOfConductPage } from './features/code-of-conduct/CodeOfConductPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<SchedulePage />} />
          <Route path="sessions/:id" element={<SessionDetailPage />} />
          <Route path="speakers" element={<SpeakersListPage />} />
          <Route path="speakers/:id" element={<SpeakerDetailPage />} />
          <Route path="venue" element={<VenuePage />} />
          <Route path="code-of-conduct" element={<CodeOfConductPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
