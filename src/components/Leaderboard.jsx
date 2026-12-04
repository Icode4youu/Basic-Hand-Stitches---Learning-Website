import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

const MEDALS = ['🥇', '🥈', '🥉']

export default function Leaderboard() {
  const { user } = useAuth()
  const [rows, setRows] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!supabase || !user || user.guest) {
      setRows([])
      return
    }
    let cancelled = false
    supabase
      .from('leaderboard')
      .select('user_id, name, points')
      .order('points', { ascending: false })
      .limit(10)
      .then(({ data, error }) => {
        if (cancelled) return
        if (error) {
          console.warn('Leaderboard load failed:', error.message)
          setError(error.message)
          setRows([])
        } else {
          setRows(data || [])
        }
      })
    return () => {
      cancelled = true
    }
  }, [user])

  return (
    <div className="lb-list">
      {rows === null && <p className="lb-empty">Loading rankings…</p>}
      {rows?.length === 0 && (
        <p className="lb-empty">
          {error
            ? 'Leaderboard is not set up yet — run the leaderboard SQL.'
            : user?.guest
              ? 'Sign in to see the class leaderboard! 🏆'
              : 'No scores yet — be the first on the board! 🏆'}
        </p>
      )}
      {rows?.map((r, i) => (
        <div key={r.user_id} className={`lb-row ${r.user_id === user?.id ? 'you' : ''}`}>
          <span className="lb-rank">{MEDALS[i] || `#${i + 1}`}</span>
          <span className="lb-avatar">{(r.name || '?')[0].toUpperCase()}</span>
          <span className="lb-name">
            {r.name || 'Sewist'}
            {r.user_id === user?.id && <em> (you)</em>}
          </span>
          <span className="lb-pts">{r.points} pts</span>
        </div>
      ))}
    </div>
  )
}
