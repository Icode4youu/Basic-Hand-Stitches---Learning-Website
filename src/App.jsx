import { useEffect, useState } from 'react'
import { ProgressProvider, useProgress } from './context/ProgressContext'
import Home from './pages/Home'
import StudyGuide from './pages/StudyGuide'
import Levels from './pages/Levels'
import LevelPlay from './pages/LevelPlay'
import Achievements from './pages/Achievements'
import ProgressTracker from './pages/ProgressTracker'
import ErrorBoundary from './components/ErrorBoundary'

// Tiny hash router so the app works when opened from any static host.
function parseHash() {
  const hash = window.location.hash.replace(/^#\/?/, '')
  return hash.split('/').filter(Boolean)
}

function useHashRoute() {
  const [parts, setParts] = useState(parseHash)
  useEffect(() => {
    const onChange = () => setParts(parseHash())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return parts
}

function Header() {
  const { totalPoints, stars } = useProgress()
  return (
    <header className="site-header">
      <a className="brand" href="#/">
        <span className="brand-icon">🪡</span>
        <span>StitchQuest</span>
      </a>
      <nav>
        <a href="#/">Home</a>
        <a href="#/study">Learning Module</a>
        <a href="#/levels">Mini-Games</a>
        <a href="#/achievements">Achievements</a>
      </nav>
      <div className="header-stats">
        <span className="stat" title="Points">⭐ {totalPoints} pts</span>
        <span className="stat" title="Levels passed">🏅 {stars}/10</span>
      </div>
    </header>
  )
}

function Routed() {
  const parts = useHashRoute()

  let content
  if (!parts[0]) content = <Home />
  else if (parts[0] === 'study') content = <StudyGuide />
  else if (parts[0] === 'levels') content = <Levels />
  else if (parts[0] === 'level') content = <LevelPlay key={parts[1]} id={parts[1]} />
  else if (parts[0] === 'achievements') content = <Achievements />
  else if (parts[0] === 'progress') content = <ProgressTracker />
  else content = <Home />

  return (
    <div className="app">
      <Header />
      <main>
        <ErrorBoundary>{content}</ErrorBoundary>
      </main>
      <footer className="site-footer">
        <p>Basic Hand Stitches — Gamified Learning Module</p>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <ProgressProvider>
      <Routed />
    </ProgressProvider>
  )
}
