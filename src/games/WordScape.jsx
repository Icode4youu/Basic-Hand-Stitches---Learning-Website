import { useMemo, useState } from 'react'
import Timer from '../components/Timer'
import { sfx } from '../lib/sfx'

const TIME_LIMIT = 50

// Wordscapes-style game: for each clue, the student taps scrambled
// letter tiles to fill the answer boxes. Wrong answers can be fixed
// until solved (or revealed).

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function WordScape({ level, onFinish }) {
  const items = level.items // { clue, answer }
  const [index, setIndex] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [done, setDone] = useState(false) // solved or revealed
  const [hadWrong, setHadWrong] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [timedOut, setTimedOut] = useState(false)
  const [slots, setSlots] = useState([]) // {tileId, letter} | null per letter index
  const [usedTiles, setUsedTiles] = useState(new Set())

  const item = items[index]
  const answer = item.answer.toUpperCase()
  const letters = useMemo(() => answer.replace(/\s/g, '').split(''), [answer])
  const groups = useMemo(() => answer.split(' ').map((w) => w.length), [answer])
  const pool = useMemo(
    () => shuffle(letters.map((letter, i) => ({ id: i, letter, used: false }))),
    [letters]
  )

  const slotState = slots.length === letters.length ? slots : Array(letters.length).fill(null)
  const filled = slotState.every(Boolean)
  const isLast = index === items.length - 1
  const editable = !done && !revealed

  function boxPositions() {
    const pos = []
    let i = 0
    groups.forEach((len) => {
      const g = []
      for (let k = 0; k < len; k++) g.push(i++)
      pos.push(g)
    })
    return pos
  }

  function placeTile(tile) {
    if (!editable || usedTiles.has(tile.id)) return
    const next = [...slotState]
    const first = next.findIndex((s) => !s)
    if (first === -1) return
    next[first] = tile
    setSlots(next)
    setUsedTiles(new Set(usedTiles).add(tile.id))
  }

  function removeSlot(i) {
    if (!editable || !slotState[i] || slotState[i].locked) return
    const tileId = slotState[i].id
    const next = [...slotState]
    next[i] = null
    setUsedTiles((prev) => {
      const s = new Set(prev)
      s.delete(tileId)
      return s
    })
    setSlots(next)
  }

  function handleCheck() {
    if (!filled || !editable) return
    const guess = slotState.map((s) => s.letter).join('')
    if (guess === letters.join('')) {
      setDone(true)
      if (!hadWrong) setCorrectCount((c) => c + 1)
      sfx.pop()
      return
    }
    sfx.buzz()
    // Wrong: keep correct-position letters locked (green),
    // return misplaced letters to the pool.
    setHadWrong(true)
    const next = [...slotState]
    const freed = new Set(usedTiles)
    next.forEach((slot, i) => {
      if (!slot) return
      if (slot.letter === letters[i]) {
        next[i] = { ...slot, locked: true }
      } else {
        freed.delete(slot.id)
        next[i] = null
      }
    })
    setSlots(next)
    setUsedTiles(freed)
  }

  function handleReveal() {
    setRevealed(true)
    setDone(true)
  }

  function handleTimeout() {
    if (done) return
    sfx.buzz()
    setTimedOut(true)
    setDone(true)
  }

  function handleNext() {
    if (isLast) {
      onFinish(correctCount, items.length)
      return
    }
    setIndex(index + 1)
    setSlots([])
    setUsedTiles(new Set())
    setDone(false)
    setHadWrong(false)
    setRevealed(false)
    setTimedOut(false)
  }

  // When revealed (or timed out), display the answer letters.
  const displaySlots = revealed || timedOut
    ? letters.map((letter) => ({ letter }))
    : slotState

  return (
    <div className="wordscape">
      <div className="quiz-progress">
        <div className="quiz-progress-bar" style={{ width: `${(index / items.length) * 100}%` }} />
      </div>
      <p className="quiz-counter">
        Word {index + 1} of {items.length}
      </p>
      <Timer
        seconds={TIME_LIMIT}
        running={!done}
        resetKey={index}
        onExpire={handleTimeout}
      />
      <h3 className="quiz-prompt">{item.clue}</h3>

      <div className="ws-answer">
        {boxPositions().map((group, gi) => (
          <div key={gi} className="ws-word">
            {group.map((i) => (
              <button
                key={i}
                className={`ws-box ${displaySlots[i] ? 'filled' : ''} ${displaySlots[i]?.locked ? 'locked' : ''} ${done ? (revealed || timedOut ? 'revealed' : 'correct') : ''}`}
                onClick={() => removeSlot(i)}
                disabled={!editable}
              >
                {displaySlots[i]?.letter ?? ''}
              </button>
            ))}
          </div>
        ))}
      </div>

      {!revealed && !timedOut && (
        <div className="ws-pool">
          {pool.map((tile) => (
            <button
              key={tile.id}
              className={`ws-tile ${usedTiles.has(tile.id) ? 'used' : ''}`}
              onClick={() => placeTile(tile)}
              disabled={!editable || usedTiles.has(tile.id)}
            >
              {tile.letter}
            </button>
          ))}
        </div>
      )}

      {done ? (
        <div className={`feedback ${revealed || timedOut ? 'bad' : 'good'}`}>
          <strong>
            {timedOut
              ? `Time's up! The answer is "${item.answer.toUpperCase()}".`
              : revealed
                ? `The answer is "${item.answer.toUpperCase()}".`
                : hadWrong
                  ? 'Correct — but no point this time. Study the word!'
                  : 'Correct!'}
          </strong>
        </div>
      ) : hadWrong ? (
        <div className="feedback bad">
          <strong>Not quite — the green letters are correct. Fill in the rest and check again!</strong>
        </div>
      ) : null}

      <div className="quiz-actions">
        {!done ? (
          <>
            <button className="btn primary" disabled={!filled} onClick={handleCheck}>
              Check answer
            </button>
            <button className="btn ghost" onClick={handleReveal}>
              Show answer
            </button>
          </>
        ) : (
          <button className="btn primary" onClick={handleNext}>
            {isLast ? 'See results' : 'Next word'}
          </button>
        )}
      </div>
    </div>
  )
}
