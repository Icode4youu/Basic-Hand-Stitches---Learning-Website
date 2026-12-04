import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { supabaseConfigured } from '../config'
import StitchIllustration from '../components/StitchIllustration'

export default function Landing() {
  const { user, signInWithGoogle, signInWithEmail, signUpWithEmail, signInAsGuest } = useAuth()
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (user) window.location.hash = '#/'
  }, [user])

  async function handleSubmit(e) {
    e.preventDefault()
    setBusy(true)
    setError(null)
    setNotice(null)
    const res =
      mode === 'login'
        ? await signInWithEmail(email.trim(), password)
        : await signUpWithEmail(name.trim(), email.trim(), password)
    setBusy(false)
    if (res.error) {
      setError(res.error)
    } else if (mode === 'register') {
      setNotice('Account created! If email confirmation is enabled, check your inbox — otherwise you are now signed in.')
    }
  }

  return (
    <div className="landing">
      <section className="lp-hero">
        <div className="lp-left">
          <span className="lp-pill">🪡 STITCH QUEST</span>
          <h1>
            Become a<br />
            <span className="lp-accent">Stitch Master!</span>
          </h1>
          <p className="lp-sub">
            Learn the five basic hand stitches, beat 10 timed challenge levels, and collect
            badges as you go.
          </p>
          <div className="lp-points">
            <span className="lp-point">📖 Learn</span>
            <span className="lp-point">🎮 Play</span>
            <span className="lp-point">🏅 Earn badges</span>
          </div>
          <div className="lp-stitches">
            <StitchIllustration type="running" />
            <StitchIllustration type="backstitch" />
            <StitchIllustration type="basting" />
            <StitchIllustration type="blanket" />
            <StitchIllustration type="slip" />
          </div>
        </div>

        <div className="lp-floats" aria-hidden="true">
          <span className="lp-float e1">🪡</span>
          <span className="lp-float e2">🧵</span>
          <span className="lp-float e3">✂️</span>
        </div>

        <div className="landing-card">
          <div className="auth-tabs">
            <button
              className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => { setMode('login'); setError(null); setNotice(null) }}
            >
              Sign in
            </button>
            <button
              className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
              onClick={() => { setMode('register'); setError(null); setNotice(null) }}
            >
              Register
            </button>
          </div>

          <button
            className="btn google-btn"
            onClick={async () => {
              setBusy(true)
              setError(null)
              const res = await signInWithGoogle()
              if (res.error) { setError(res.error); setBusy(false) }
            }}
            disabled={busy || !supabaseConfigured}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.3h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.3-2.1 3.7-5.2 3.7-8.8z"/>
              <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.3 1.2-3.3 0-6-2.2-7-5.3l-3.9 3C3 20.5 7.2 24 12 24z"/>
              <path fill="#FBBC05" d="M5 14.1c-.3-.8-.4-1.4-.4-2.1s.1-1.4.4-2.1l-3.9-3C.4 8.3 0 10.1 0 12s.4 3.7 1 5.1l4-3z"/>
              <path fill="#EA4335" d="M12 4.7c1.8 0 3.3.6 4.5 1.8l3.4-3.3C17.9 1.1 15.2 0 12 0 7.2 0 3 3.5 1 8l4 3.1c1-3.1 3.7-6.4 7-6.4z"/>
            </svg>
            Continue with Google
          </button>
          {!supabaseConfigured && (
            <p className="google-missing">
              ⚙️ Supabase is not configured yet — add your project URL and anon key in{' '}
              <code>src/config.js</code>.
            </p>
          )}

          <div className="login-divider">
            <span>{mode === 'login' ? 'or sign in with email' : 'or register with email'}</span>
          </div>

          <form className="login-guest" onSubmit={handleSubmit}>
            {mode === 'register' && (
              <input
                className="quiz-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                required
              />
            )}
            <input
              className="quiz-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              required
            />
            <input
              className="quiz-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (min. 6 characters)"
              minLength={6}
              required
            />
            {error && <p className="auth-error">{error}</p>}
            {notice && <p className="auth-notice">{notice}</p>}
            <button className="btn primary" type="submit" disabled={busy || !supabaseConfigured}>
              {busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <div className="login-divider">
            <span>or</span>
          </div>
          <button className="btn ghost" onClick={() => signInAsGuest('Guest')} disabled={busy}>
            Continue as guest
          </button>
        </div>
      </section>

      <section className="get-app">
        <div className="get-app-text">
          <span className="hero-kicker">📱 MOBILE APP</span>
          <h2>Access StitchQuest on your Smartphone</h2>
          <p>
            Scan the QR code to open the site instantly in your phone browser — or download the
            Android app for a seamless full-screen experience.
          </p>
          <div className="get-app-actions">
            <a className="btn light" href="/stitchquest.apk" download="StitchQuest.apk">
              📥 Download App (Android APK)
            </a>
            <a className="btn outline" href="/qr-code.png" target="_blank" rel="noreferrer">
              ⬛ Show QR Code
            </a>
          </div>
          <div className="get-app-badges">
            <span>✅ Android Chrome Ready</span>
            <span>✅ iOS Safari Ready</span>
            <span>⚡ No App Store Needed</span>
          </div>
        </div>
        <div className="qr-card">
          <p>Scan to open on mobile</p>
          <img src="/qr-code.png" alt="QR code for the StitchQuest website" />
          <code>basic-hand-stitches-learning-website.onrender.com</code>
        </div>
      </section>
    </div>
  )
}
