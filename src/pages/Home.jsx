import { useProgress } from '../context/ProgressContext'
import { useAuth } from '../context/AuthContext'
import { levels } from '../data/levels'
import StitchIllustration from '../components/StitchIllustration'

const cards = [
  { to: '#/study', icon: '📖', title: 'Learning Module', text: 'Lessons & demos', cls: 'blue' },
  { to: '#/levels', icon: '🎮', title: 'Mini-Games', text: '10 challenge levels', cls: 'green' },
  { to: '#/achievements', icon: '🏅', title: 'Achievements', text: 'Badges & rewards', cls: 'yellow' },
  { to: '#/progress', icon: '📊', title: 'Progress', text: 'Your journey', cls: 'purple' },
]

const LEVEL_EMOJI = ['🔤', '🧩', '🪡', '🔍', '✍️', '⚖️', '🕵️', '🧵', '❓', '👑']

function rankFor(stars) {
  if (stars >= 10) return '🏆 Stitch Master'
  if (stars >= 7) return '🧵 Expert Sewer'
  if (stars >= 4) return '✂️ Skilled Stitcher'
  if (stars >= 1) return '📌 Apprentice'
  return '🌱 Novice Sewer'
}

export default function Home() {
  const { studyDone, levelResults, totalPoints, stars, badges, perfectBadges, isLevelUnlocked } =
    useProgress()
  const { user } = useAuth()
  const next = levels.find((l) => !levelResults[l.id]?.passed)

  return (
    <div className="home">
      <section className="hero-banner hero-slim">
        <div className="hero-inner">
          <span className="hero-kicker">🪡 STITCH QUEST</span>
          <h1>{user ? `Welcome back, ${user.name.split(' ')[0]}!` : 'Become a Stitch Master!'}</h1>
          <p>{studyDone ? `Rank: ${rankFor(stars)} — keep stitching!` : 'Learn. Practice. Play. Master the five basic hand stitches.'}</p>
          <div className="hero-actions">
            <a className="btn light" href={studyDone ? '#/levels' : '#/study'}>
              {studyDone ? 'Play Mini-Games 🎮' : 'Start Learning 📖'}
            </a>
            <a className="btn outline" href="#/achievements">🏅 Achievements</a>
          </div>
        </div>
        <div className="hero-stats">
          <div className="hero-stat"><span>{totalPoints}</span><small>Points</small></div>
          <div className="hero-stat"><span>{stars}/10</span><small>Levels</small></div>
          <div className="hero-stat"><span>{badges.length}</span><small>Badges</small></div>
          <div className="hero-stat"><span>{perfectBadges.length}</span><small>Perfect</small></div>
        </div>
      </section>

      {!studyDone && (
        <p className="notice">
          📖 Start with the <a href="#/study" className="inline-link">Learning Module</a> — the
          mini-games unlock once you've finished reading.
        </p>
      )}

      <div className="home-grid">
        <div className="home-main">
          <section className="hub-grid compact">
            {cards.map((c) => (
              <a key={c.title} href={c.to} className={`hub-card ${c.cls}`}>
                <span className="hub-icon">{c.icon}</span>
                <div>
                  <strong>{c.title}</strong>
                  <p>{c.text}</p>
                </div>
              </a>
            ))}
          </section>

          <section className="home-section tight">
            <h2>The five stitches you'll master</h2>
            <div className="stitch-strip compact">
              {['running', 'backstitch', 'basting', 'blanket', 'slip'].map((t) => (
                <StitchIllustration key={t} type={t} />
              ))}
            </div>
          </section>
        </div>

        <aside className="home-side">
          <div className="side-card next-card">
            <small className="side-label">Up next</small>
            {studyDone && next ? (
              <>
                <strong>{LEVEL_EMOJI[next.id - 1]} Level {next.id}: {next.title}</strong>
                <p>{next.description}</p>
                <a className="btn primary small" href={`#/level/${next.id}`}>Play now</a>
              </>
            ) : studyDone && !next ? (
              <>
                <strong>🏆 All levels mastered!</strong>
                <p>View your achievements</p>
                <a className="btn primary small" href="#/achievements">Achievements</a>
              </>
            ) : (
              <>
                <strong>📖 Learning Module</strong>
                <p>Finish reading to unlock Level 1.</p>
                <a className="btn primary small" href="#/study">Study now</a>
              </>
            )}
          </div>

          <div className="side-card">
            <small className="side-label">Level map</small>
            <div className="level-map">
              {levels.map((l) => {
                const passed = levelResults[l.id]?.passed
                const unlocked = isLevelUnlocked(l.id)
                const cls = passed ? 'done' : unlocked ? 'open' : 'locked'
                return (
                  <a
                    key={l.id}
                    href={unlocked ? `#/level/${l.id}` : '#/levels'}
                    className={`map-dot ${cls}`}
                    title={`Level ${l.id}: ${l.title}${passed ? ' ✓' : unlocked ? '' : ' 🔒'}`}
                  >
                    {passed ? '✓' : unlocked ? l.id : '🔒'}
                  </a>
                )
              })}
            </div>
          </div>

          <div className="side-card">
            <small className="side-label">How it works</small>
            <ol className="mini-steps">
              <li><b>Read</b> — study tools & stitches</li>
              <li><b>Play</b> — levels unlock in order</li>
              <li><b>Pass</b> — score 80%+ to advance</li>
              <li><b>Master</b> — 100% earns bonus badge</li>
            </ol>
          </div>

          <div className="side-card">
            <small className="side-label">Badges earned</small>
            {badges.length ? (
              <div className="badge-row">
                {badges.map((b) => (
                  <span key={b} className="badge-chip" title={b}>{b}</span>
                ))}
              </div>
            ) : (
              <p className="side-empty">No badges yet — pass a level to earn your first! 🏅</p>
            )}
          </div>

          <div className="side-card app-card">
            <small className="side-label">📱 Get the app</small>
            <p>Open StitchQuest on your phone — scan the QR or install the Android app.</p>
            <div className="app-card-row">
              <img src="/qr-code.png" alt="QR code" className="qr-mini" />
              <a className="btn primary small" href="/stitchquest.apk" download="StitchQuest.apk">
                📥 Download APK
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
