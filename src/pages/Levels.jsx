import { levels, PASS_PERCENT } from '../data/levels'
import { useProgress } from '../context/ProgressContext'
import Icon from '../components/Icon'

export default function Levels() {
  const { studyDone, isLevelUnlocked, levelResults, totalPoints } = useProgress()

  return (
    <div className="page">
      <a href="#/" className="back-link">← Dashboard</a>
      <h1>Challenge Levels</h1>
      <p className="page-sub">
        Pass each level ({PASS_PERCENT}% or higher) to unlock the next. Score 100% for a bonus badge!
        Total points: <strong>{totalPoints}</strong>
      </p>
      {!studyDone && (
        <p className="notice">
          📖 Read the <a href="#/study">Study Guide</a> first — Level 1 unlocks once you've finished it.
        </p>
      )}
      <div className="level-list">
        {levels.map((lvl) => {
          const unlocked = isLevelUnlocked(lvl.id)
          const result = levelResults[lvl.id]
          return (
            <div key={lvl.id} className={`level-card ${unlocked ? 'unlocked' : 'locked'} ${result?.passed ? 'passed' : ''}`}>
              <div className="level-icon">
                <Icon
                  name={result?.perfect ? 'spark' : result?.passed ? 'star' : unlocked ? 'play' : 'lock'}
                  size={22}
                />
              </div>
              <div className="level-info">
                <h3>
                  Level {lvl.id}: {lvl.title}
                </h3>
                <p>{lvl.description}</p>
                <p className="level-meta">
                  Badge: {lvl.badge} · {lvl.pointsPerCorrect} pts per correct answer
                  {result && ` · Best: ${result.percent}%`}
                </p>
              </div>
              <div className="level-action">
                {unlocked ? (
                  <a className="btn primary" href={`#/level/${lvl.id}`}>
                    {result?.passed ? 'Play again' : 'Play'}
                  </a>
                ) : (
                  <span className="locked-label">Locked</span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
