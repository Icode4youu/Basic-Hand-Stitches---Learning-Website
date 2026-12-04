import { useEffect, useState } from 'react'
import { ProgressProvider, useProgress } from './context/ProgressContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import Home from './pages/Home'
import StudyGuide from './pages/StudyGuide'
import Levels from './pages/Levels'
import LevelPlay from './pages/LevelPlay'
import Achievements from './pages/Achievements'
import ProgressTracker from './pages/ProgressTracker'
import Landing from './pages/Landing'
import ErrorBoundary from './components/ErrorBoundary'
import { isMuted, setMuted as setSfxMuted } from './lib/sfx'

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
  const { user, signOut } = useAuth()
  const [confirming, setConfirming] = useState(false)
  const [muted, setMuted] = useState(isMuted)

  function handleSignOut() {
    if (!confirming) {
      setConfirming(true)
      setTimeout(() => setConfirming(false), 3000)
      return
    }
    signOut()
  }
  return (
    <header className="site-header">
      <a className="brand" href="#/">
        <span className="brand-icon">🪡</span>
        <span>StitchQuest</span>
      </a>
      {user && (
        <nav>
          <a href="#/">Home</a>
          <a href="#/study">Learning Module</a>
          <a href="#/levels">Mini-Games</a>
          <a href="#/achievements">Achievements</a>
        </nav>
      )}
      <div className="header-stats">
        <button
          className="stat sfx-btn"
          onClick={() => {
            const m = !muted
            setSfxMuted(m)
            setMuted(m)
          }}
          title={muted ? 'Unmute sounds' : 'Mute sounds'}
        >
          {muted ? '🔇' : '🔊'}
        </button>
        {user && (
          <>
            <span className="stat" title="Points">⭐ {totalPoints} pts</span>
            <span className="stat" title="Levels passed">🏅 {stars}/10</span>
          </>
        )}
        {user ? (
          <span className="user-chip" title={user.email || 'Guest'}>
            {user.picture ? (
              <img src={user.picture} alt="" className="user-avatar" referrerPolicy="no-referrer" />
            ) : (
              <span className="user-avatar guest">{user.name?.[0]?.toUpperCase() ?? 'G'}</span>
            )}
            <span className="user-name">{user.name?.split(' ')[0]}</span>
            <button
              className={`signout-btn ${confirming ? 'confirming' : ''}`}
              onClick={handleSignOut}
              title={confirming ? 'Click again to sign out' : 'Sign out'}
            >
              {confirming ? 'Sure?' : '⏻'}
            </button>
          </span>
        ) : (
          <button
            className="stat signin-link"
            onClick={() => window.dispatchEvent(new Event('stitch-open-auth'))}
          >
            Sign in
          </button>
        )}
      </div>
    </header>
  )
}

const BOTTOM_TABS = [
  { to: '#/', icon: '🏠', label: 'Home', match: (p) => !p[0] },
  { to: '#/study', icon: '📖', label: 'Study', match: (p) => p[0] === 'study' },
  { to: '#/levels', icon: '🎮', label: 'Games', match: (p) => p[0] === 'levels' || p[0] === 'level' },
  { to: '#/achievements', icon: '🏅', label: 'Badges', match: (p) => p[0] === 'achievements' || p[0] === 'progress' },
]

function BottomNav() {
  const parts = useHashRoute()
  return (
    <nav className="bottom-nav">
      {BOTTOM_TABS.map((t) => (
        <a key={t.label} href={t.to} className={t.match(parts) ? 'active' : ''}>
          <span className="bn-icon">{t.icon}</span>
          <span className="bn-label">{t.label}</span>
        </a>
      ))}
    </nav>
  )
}

function Routed() {
  const parts = useHashRoute()
  const { user } = useAuth()

  let content
  if (!user) content = <Landing />
  else if (!parts[0]) content = <Home />
  else if (parts[0] === 'study') content = <StudyGuide />
  else if (parts[0] === 'levels') content = <Levels />
  else if (parts[0] === 'level') content = <LevelPlay key={parts[1]} id={parts[1]} />
  else if (parts[0] === 'achievements') content = <Achievements />
  else if (parts[0] === 'progress') content = <ProgressTracker />
  else content = <Home />

  return (
    <div className="app">
      <Header />
      <main className={user ? '' : 'bare'}>
        <ErrorBoundary>{content}</ErrorBoundary>
      </main>
      {user && <BottomNav />}
      <footer className="site-footer">
        <p>Basic Hand Stitches — Gamified Learning Module</p>
      </footer>
    </div>
  )
}

// Progress is stored per signed-in user; remount the provider when the user changes.
function Shell() {
  const { user } = useAuth()
  const storageKey = user ? `bhs-progress-${user.email || user.id}` : 'bhs-progress-guest'
  return (
    <ProgressProvider key={storageKey} storageKey={storageKey}>
      <Routed />
    </ProgressProvider>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Shell />
    </AuthProvider>
  )
}
