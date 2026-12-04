import { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react'
import { levels, PASS_PERCENT } from '../data/levels'
import { supabase } from '../lib/supabase'
import { useAuth } from './AuthContext'

const initialState = {
  studyDone: false,
  levelResults: {}, // { levelId: { correct, total, percent, passed, perfect } }
}

function loadState(key) {
  try {
    const raw = localStorage.getItem(key)
    if (raw) return { ...initialState, ...JSON.parse(raw) }
  } catch {
    // corrupted storage – start fresh
  }
  return initialState
}

const ProgressContext = createContext(null)

// storageKey is per-user, so each signed-in account keeps its own progress.
// Signed-in (non-guest) users also sync their progress to the Supabase
// `progress` table so it follows them across devices.
export function ProgressProvider({ storageKey = 'bhs-progress-guest', children }) {
  const { user } = useAuth()
  const cloudUserId = user && !user.guest && supabase ? user.id : null
  const cloudLoaded = useRef(false)
  const [state, setState] = useState(() => loadState(storageKey))

  // Load cloud progress for signed-in users; fall back to local copy if no row.
  useEffect(() => {
    if (!cloudUserId) return
    let cancelled = false
    supabase
      .from('progress')
      .select('data')
      .eq('user_id', cloudUserId)
      .maybeSingle()
      .then(({ data, error }) => {
        if (cancelled) return
        if (error) {
          console.warn('Cloud progress load failed:', error.message)
        } else if (data?.data) {
          setState({ ...initialState, ...data.data })
        }
        cloudLoaded.current = true
      })
    return () => {
      cancelled = true
    }
  }, [cloudUserId])

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(state))
    if (!cloudUserId || !cloudLoaded.current) return
    const t = setTimeout(() => {
      supabase
        .from('progress')
        .upsert({ user_id: cloudUserId, data: state, updated_at: new Date().toISOString() })
        .then(({ error }) => {
          if (error) console.warn('Cloud progress save failed:', error.message)
        })
    }, 800)
    return () => clearTimeout(t)
  }, [storageKey, state, cloudUserId])

  const recordLevelResult = useCallback((levelId, correct, total) => {
    const percent = total === 0 ? 0 : Math.round((correct / total) * 100)
    const result = {
      correct,
      total,
      percent,
      passed: percent >= PASS_PERCENT,
      perfect: percent === 100,
    }
    setState((s) => {
      const prev = s.levelResults[levelId]
      // Keep the best attempt (points can't go down on a retake)
      if (prev && prev.percent > percent) return s
      return { ...s, levelResults: { ...s.levelResults, [levelId]: result } }
    })
    return result
  }, [])

  const resetProgress = useCallback(() => {
    setState(initialState)
    localStorage.removeItem(storageKey)
  }, [storageKey])

  const completeStudy = useCallback(() => {
    setState((s) => ({ ...s, studyDone: true }))
  }, [])

  const isLevelUnlocked = useCallback(
    (levelId) => {
      if (!state.studyDone) return false
      if (Number(levelId) === 1) return true
      const prev = state.levelResults[Number(levelId) - 1]
      return !!prev?.passed
    },
    [state.studyDone, state.levelResults]
  )

  const totalPoints = levels.reduce((sum, lvl) => {
    const r = state.levelResults[lvl.id]
    return sum + (r ? r.correct * lvl.pointsPerCorrect : 0)
  }, 0)

  const stars = Object.values(state.levelResults).filter((r) => r.passed).length
  const badges = levels.filter((l) => state.levelResults[l.id]?.passed).map((l) => l.badge)
  const perfectBadges = levels.filter((l) => state.levelResults[l.id]?.perfect).map((l) => l.badge)

  return (
    <ProgressContext.Provider
      value={{
        ...state,
        completeStudy,
        recordLevelResult,
        resetProgress,
        isLevelUnlocked,
        totalPoints,
        stars,
        badges,
        perfectBadges,
      }}
    >
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  return useContext(ProgressContext)
}
