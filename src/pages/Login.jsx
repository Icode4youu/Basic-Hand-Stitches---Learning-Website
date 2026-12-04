import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import GoogleButton from '../components/GoogleButton'

export default function Login() {
  const { user, signInAsGuest } = useAuth()
  const [name, setName] = useState('')

  useEffect(() => {
    if (user) window.location.hash = '#/'
  }, [user])

  if (user) return null

  return (
    <div className="page login-page">
      <div className="login-card">
        <span className="login-logo">🪡</span>
        <h1>Welcome to StitchQuest</h1>
        <p className="page-sub">
          Sign in to save your progress, points, and badges to your account.
        </p>

        <div className="login-google">
          <GoogleButton />
        </div>

        <div className="login-divider">
          <span>or</span>
        </div>

        <form
          className="login-guest"
          onSubmit={(e) => {
            e.preventDefault()
            signInAsGuest(name.trim())
          }}
        >
          <input
            className="quiz-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
          <button className="btn primary" type="submit" disabled={!name.trim()}>
            Continue as guest
          </button>
        </form>
        <p className="muted login-note">
          Guest progress is saved on this device only. Sign in with Google to keep your progress
          tied to your account.
        </p>
      </div>
    </div>
  )
}
