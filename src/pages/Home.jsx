import { useProgress } from '../context/ProgressContext'
import StitchIllustration from '../components/StitchIllustration'

const cards = [
  {
    to: '#/study',
    icon: '📖',
    title: 'Learning Module',
    text: 'Lessons, pictures, videos, and demonstrations.',
    cls: 'blue',
  },
  {
    to: '#/levels',
    icon: '🎮',
    title: 'Mini-Games',
    text: 'Interactive challenges and activities.',
    cls: 'green',
  },
  {
    to: '#/achievements',
    icon: '🏅',
    title: 'Achievements',
    text: 'Points, stars, badges, and rewards.',
    cls: 'yellow',
  },
  {
    to: '#/progress',
    icon: '📊',
    title: 'Progress Tracker',
    text: 'Completed levels and learning progress.',
    cls: 'purple',
  },
]

export default function Home() {
  const { studyDone, totalPoints, stars, badges, perfectBadges } = useProgress()

  return (
    <div className="home">
      <section className="hero-banner">
        <div className="hero-inner">
          <div className="hero-banner-top">
            <span className="hero-kicker">🪡 STITCH QUEST</span>
          </div>
          <h1>Become a Stitch Master!</h1>
          <p>Learn. Practice. Play. Master the five basic hand stitches through fun games.</p>
          <div className="hero-actions">
            <a className="btn light" href={studyDone ? '#/levels' : '#/study'}>
              {studyDone ? 'Play Mini-Games 🎮' : 'Start Learning 📖'}
            </a>
            <a className="btn outline" href="#/achievements">
              🏅 My Achievements
            </a>
          </div>
        </div>
      </section>

      {!studyDone && (
        <p className="notice">
          📖 Start with the <a href="#/study" className="inline-link">Learning Module</a> — the
          mini-games unlock once you've finished reading.
        </p>
      )}

      <section className="progress-summary">
        <div className="summary-card">
          <span className="summary-num">{totalPoints}</span>
          <span className="summary-label">Points</span>
        </div>
        <div className="summary-card">
          <span className="summary-num">{stars}/10</span>
          <span className="summary-label">Levels passed</span>
        </div>
        <div className="summary-card">
          <span className="summary-num">{badges.length}</span>
          <span className="summary-label">Badges</span>
        </div>
        <div className="summary-card">
          <span className="summary-num">{perfectBadges.length}</span>
          <span className="summary-label">Perfect scores</span>
        </div>
      </section>

      <section className="hub-grid">
        {cards.map((c) => (
          <a key={c.title} href={c.to} className={`hub-card ${c.cls}`}>
            <span className="hub-icon">{c.icon}</span>
            <strong>{c.title}</strong>
            <p>{c.text}</p>
          </a>
        ))}
      </section>

      <section className="home-section">
        <h2>The five stitches you'll master</h2>
        <p className="page-sub">Every mini-game is built around these five basic hand stitches.</p>
        <div className="stitch-strip">
          {['running', 'backstitch', 'basting', 'blanket', 'slip'].map((t) => (
            <StitchIllustration key={t} type={t} />
          ))}
        </div>
      </section>

      <section className="home-section">
        <h2>How it works</h2>
        <div className="steps-grid">
          <div className="step-card">
            <span className="step-card-num">1</span>
            <strong>Read</strong>
            <p>Study the tools and the five basic stitches in the Learning Module.</p>
          </div>
          <div className="step-card">
            <span className="step-card-num">2</span>
            <strong>Play</strong>
            <p>Level 1 unlocks once you finish reading — then each level unlocks the next.</p>
          </div>
          <div className="step-card">
            <span className="step-card-num">3</span>
            <strong>Pass</strong>
            <p>Score 80% or higher to unlock the next challenge. Retakes are always free!</p>
          </div>
          <div className="step-card">
            <span className="step-card-num">4</span>
            <strong>Master</strong>
            <p>Score 100% on a level for a bonus perfect-score badge. Collect all 10!</p>
          </div>
        </div>
      </section>
    </div>
  )
}
