import { Routes, Route } from 'react-router-dom'
import Landing from './screens/Landing.jsx'
import ConfigureChapter from './screens/ConfigureChapter.jsx'
import QuizList from './screens/QuizList.jsx'
import Published from './screens/Published.jsx'
import LiveOverview from './screens/LiveOverview.jsx'
import QuizResults from './screens/QuizResults.jsx'
import BuildAdventure from './screens/BuildAdventure.jsx'
import GamePreview from './screens/GamePreview.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/add-game" element={<Landing showAddModal />} />
      <Route path="/configure" element={<ConfigureChapter />} />
      <Route path="/quiz-list" element={<QuizList />} />
      <Route path="/published" element={<Published />} />
      <Route path="/live" element={<LiveOverview />} />
      <Route path="/quiz-results" element={<QuizResults />} />
      <Route path="/build" element={<BuildAdventure />} />
      <Route path="/preview" element={<GamePreview />} />
      {/* Placeholder nav destinations */}
      <Route path="/worlds" element={<Landing />} />
      <Route path="/templates" element={<Landing />} />
      <Route path="/students" element={<Landing />} />
      <Route path="/assets" element={<Landing />} />
      <Route path="/settings" element={<Landing />} />
    </Routes>
  )
}
