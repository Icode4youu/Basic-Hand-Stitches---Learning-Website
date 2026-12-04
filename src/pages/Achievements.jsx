import { useProgress } from '../context/ProgressContext'
import { levels } from '../data/levels'

export default function Achievements() {
  const { totalPoints, stars, badges, perfectBadges, levelResults } = useProgress()

  return (
    <div className="page">
      <a href="#/" className="back-link">← Dashboard</a>
      <h1>Achievements</h1>
      <p className="page-sub">Points, stars, badges, and rewards you've earned.</p>

      <section className="progress-summary">
        <div className="summary-card">
          <span className="summary-num">{totalPoints}</span>
          <span className="summary-label">Total points</span>
        </div>
        <div className="summary-card">
          <span className="summary-num">⭐ {stars}</span>
          <span className="summary-label">Stars earned</span>
        </div>
        <div className="summary-card">
          <span className="summary-num">{badges.length}/10</span>
          <span className="summary-label">Badges</span>
        </div>
        <div className="summary-card">
          <span className="summary-num">💯 {perfectBadges.length}</span>
          <span className="summary-label">Perfect scores</span>
        </div>
      </section>

      <section className="home-section">
        <h2>Badges</h2>
        <div className="badge-grid">
          {levels.map((lvl) => {
            const earned = badges.includes(lvl.badge)
            const perfect = perfectBadges.includes(lvl.badge)
            return (
              <div key={lvl.id} className={`badge-card ${earned ? 'earned' : ''} ${perfect ? 'perfect' : ''}`}>
                <span className="badge-card-icon">{perfect ? '💯' : earned ? '🏅' : '🔒'}</span>
                <strong>{lvl.badge}</strong>
                <span className="badge-card-sub">
                  Level {lvl.id}: {lvl.title}
                </span>
                <span className="badge-card-status">
                  {perfect ? 'Perfect score!' : earned ? `Passed (${levelResults[lvl.id]?.percent}%)` : 'Not yet earned'}
                </span>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
