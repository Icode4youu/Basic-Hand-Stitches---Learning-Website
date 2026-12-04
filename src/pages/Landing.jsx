import { useState, useEffect, useRef, useCallback } from 'react'
import { useAuth } from '../context/AuthContext'
import { supabaseConfigured } from '../config'
import { levels } from '../data/levels'
import StitchIllustration from '../components/StitchIllustration'
import GameDemo from '../components/GameDemo'

const LEVEL_EMOJI = ['🔤', '🧩', '🪡', '🔍', '✍️', '⚖️', '🕵️', '🧵', '❓', '👑']

const FEATURES = [
  {
    icon: '📖',
    title: 'Learn the basics first',
    text: 'A friendly study guide covers the sewing tools and all five basic hand stitches — with clear pictures and easy explanations.',
  },
  {
    icon: '🎮',
    title: 'Play 10 challenge levels',
    text: 'Word Quest, Pattern Match, Stitch Detective, Error Hunter and more — each level unlocks the next as you pass.',
  },
  {
    icon: '⏱️',
    title: 'Beat the timer',
    text: 'Every question is a 50-second race. Time\'s up? No worries — the answer is shown so you learn as you play.',
  },
  {
    icon: '🏅',
    title: 'Collect badges & points',
    text: 'Earn 10 points per correct answer, a badge for every level passed, and a bonus badge for perfect scores.',
  },
]

const STITCH_INFO = [
  { type: 'running', name: 'Running Stitch', text: 'Small, even stitches — the simplest stitch of all.' },
  { type: 'backstitch', name: 'Backstitch', text: 'Strong overlapping stitches for durable seams.' },
  { type: 'basting', name: 'Basting Stitch', text: 'Long loose stitches that hold fabric temporarily.' },
  { type: 'blanket', name: 'Blanket Stitch', text: 'Loops along the edge — great for finishing and decor.' },
  { type: 'slip', name: 'Slip Stitch', text: 'Nearly invisible stitches hidden inside a fold.' },
]

const STEPS = [
  { n: 1, t: 'Create an account', d: 'Sign in with Google, email, or continue as a guest — it takes seconds.' },
  { n: 2, t: 'Study the guide', d: 'Read about tools and the five stitches. It unlocks Level 1 when finished.' },
  { n: 3, t: 'Beat the levels', d: 'Score 80% or more to unlock the next challenge. Retakes are always free!' },
  { n: 4, t: 'Become a master', d: 'Collect all 10 badges and perfect-score bonuses to earn the Stitch Master title.' },
]

// Adds .visible to .reveal elements when they enter the viewport.
function useScrollReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

export default function Landing() {
  const { user, signInWithGoogle, signInWithEmail, signUpWithEmail, signInAsGuest } = useAuth()
  const [authOpen, setAuthOpen] = useState(false)
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)
  const [busy, setBusy] = useState(false)
  const cardRef = useRef(null)

  const openAuth = useCallback(() => setAuthOpen(true), [])
  const closeAuth = useCallback(() => setAuthOpen(false), [])

  useScrollReveal([authOpen])

  useEffect(() => {
    if (user) window.location.hash = '#/'
  }, [user])

  // Header "Sign in" button can ask us to open the modal.
  useEffect(() => {
    const onOpen = () => openAuth()
    window.addEventListener('stitch-open-auth', onOpen)
    return () => window.removeEventListener('stitch-open-auth', onOpen)
  }, [openAuth])

  // Escape key closes the modal.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeAuth()
    if (authOpen) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [authOpen, closeAuth])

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

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTimeout(openAuth, 500)
  }

  return (
    <div className="landing">
      {/* ---------- HERO ---------- */}
      <section className="lp-hero">
        <div className="lp-floats" aria-hidden="true">
          <span className="lp-float e1">🪡</span>
          <span className="lp-float e2">🧵</span>
          <span className="lp-float e3">✂️</span>
        </div>
        <div className="lp-hero-inner">
          <div className="lp-left">
            <span className="lp-pill">🪡 STITCH QUEST</span>
            <h1>
              Become a<br />
              <span className="lp-accent">Stitch Master!</span>
            </h1>
            <p className="lp-sub">
              A fun, gamified way to learn the five basic hand stitches — read, play, pass the
              challenges, and earn your badges.
            </p>
            <div className="lp-points">
              <span className="lp-point">📖 Study guide</span>
              <span className="lp-point">🎮 10 mini-games</span>
              <span className="lp-point">🏅 Badges & points</span>
            </div>
            <div className="lp-cta-row">
              <button className="btn lp-cta-primary" onClick={openAuth}>
                Start your journey <span className="cta-arrow">→</span>
              </button>
            </div>
            <p className="lp-cta-note">Free to join — takes 10 seconds to start playing.</p>
            <div className="lp-stitches">
              {['running', 'backstitch', 'basting', 'blanket', 'slip'].map((t) => (
                <StitchIllustration key={t} type={t} />
              ))}
            </div>
          </div>

          <div className="lp-demo-slot">
            <div className="lp-float-card fc1">🏅 Stitch Explorer</div>
            <div className="lp-float-card fc2">✨ +10 pts</div>
            <GameDemo />
          </div>
        </div>
      </section>

      {/* ---------- FEATURES ---------- */}
      <section className="lp-section reveal">
        <div className="lp-inner">
          <span className="lp-sec-kicker">Why you'll love it</span>
          <h2 className="lp-sec-title">Learning that feels like a game</h2>
          <p className="lp-sec-sub">
            No boring lectures — just quick reads, timed mini-games, and rewards that keep you
            coming back.
          </p>
          <div className="lp-feature-grid">
            {FEATURES.map((f) => (
              <div key={f.title} className="lp-feature">
                <span className="lp-feature-icon">{f.icon}</span>
                <strong>{f.title}</strong>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- LEVELS ---------- */}
      <section className="lp-section alt reveal">
        <div className="lp-inner">
          <span className="lp-sec-kicker">The challenge</span>
          <h2 className="lp-sec-title">10 levels, one master</h2>
          <p className="lp-sec-sub">
            Each level is a different kind of game. Pass one to unlock the next — can you beat
            the Final Boss?
          </p>
          <div className="lp-level-grid">
            {levels.map((l) => (
              <div key={l.id} className="lp-level">
                <div className="lp-level-head">
                  <span className="lp-level-emoji">{LEVEL_EMOJI[l.id - 1]}</span>
                  <small>Level {l.id}</small>
                </div>
                <strong>{l.title}</strong>
                <span className="lp-level-badge">🏅 {l.badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- STITCHES ---------- */}
      <section className="lp-section reveal">
        <div className="lp-inner">
          <span className="lp-sec-kicker">What you'll master</span>
          <h2 className="lp-sec-title">The five basic hand stitches</h2>
          <p className="lp-sec-sub">
            Every sewist starts here. Learn what each stitch looks like, when to use it, and how
            to spot the difference.
          </p>
          <div className="lp-stitch-grid">
            {STITCH_INFO.map((s) => (
              <div key={s.type} className="lp-stitch-card">
                <StitchIllustration type={s.type} label={false} />
                <strong>{s.name}</strong>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- HOW IT WORKS ---------- */}
      <section className="lp-section alt reveal">
        <div className="lp-inner">
          <span className="lp-sec-kicker">Getting started</span>
          <h2 className="lp-sec-title">How it works</h2>
          <div className="lp-steps">
            {STEPS.map((s) => (
              <div key={s.n} className="lp-step">
                <span className="lp-step-num">{s.n}</span>
                <div>
                  <strong>{s.t}</strong>
                  <p>{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- GET THE APP ---------- */}
      <section className="get-app reveal">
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

      {/* ---------- FAQ ---------- */}
      <section className="lp-section reveal">
        <div className="lp-inner lp-inner-narrow">
          <span className="lp-sec-kicker">Questions</span>
          <h2 className="lp-sec-title">Frequently asked</h2>
          <div className="lp-faq">
            <details>
              <summary>Is StitchQuest free?</summary>
              <p>Yes — everything is free. Sign in with Google, an email, or just continue as a guest and start playing right away.</p>
            </details>
            <details>
              <summary>Do I need an account to play?</summary>
              <p>No — guest mode works too. But an account saves your progress in the cloud so you can continue on any device.</p>
            </details>
            <details>
              <summary>Can I play on my phone?</summary>
              <p>Absolutely — the site is fully responsive and works great on phones. You can also download the Android app or scan the QR code above.</p>
            </details>
            <details>
              <summary>What happens if the timer runs out?</summary>
              <p>The question counts as wrong and the correct answer is shown — you learn either way. Retakes are always free.</p>
            </details>
            <details>
              <summary>How do I earn badges?</summary>
              <p>Pass a level with 80% or higher to earn its badge. Score a perfect 100% for a special bonus badge — collect all 10!</p>
            </details>
          </div>
        </div>
      </section>

      {/* ---------- FINAL CTA ---------- */}
      <section className="lp-cta">
        <h2>Ready to become a Stitch Master?</h2>
        <p>Join now — it's free, and Level 1 is only a study guide away.</p>
        <button className="btn light" onClick={scrollTop}>
          🚀 Start your journey
        </button>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="lp-footer">
        <div className="lp-inner lp-footer-inner">
          <span className="lp-footer-brand">🪡 StitchQuest</span>
          <nav className="lp-footer-nav">
            <a href="#top" onClick={scrollTop}>Home</a>
            <a href="/stitchquest.apk" download="StitchQuest.apk">Download App</a>
            <a href="/qr-code.png" target="_blank" rel="noreferrer">QR Code</a>
          </nav>
          <span className="lp-footer-note">
            Basic Hand Stitches — Gamified Learning Module
          </span>
        </div>
      </footer>

      {/* ---------- AUTH MODAL ---------- */}
      {authOpen && (
        <div
          className="auth-overlay"
          onClick={(e) => {
            if (!cardRef.current?.contains(e.target)) closeAuth()
          }}
        >
          <div className="landing-card" ref={cardRef}>
            <button className="auth-close" onClick={closeAuth} aria-label="Close">
              ×
            </button>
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
              <div className="pass-wrap">
                <input
                  className="quiz-input"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password (min. 6 characters)"
                  minLength={6}
                  required
                />
                <button
                  type="button"
                  className="pass-eye"
                  onClick={() => setShowPass((s) => !s)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  {showPass ? '🙈' : '👁'}
                </button>
              </div>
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
        </div>
      )}
    </div>
  )
}
