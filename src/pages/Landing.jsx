import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import GoogleButton from '../components/GoogleButton'
import StitchIllustration from '../components/StitchIllustration'

export default function Landing() {
  const { user, signInAsGuest } = useAuth()
  const [name, setName] = useState('')

  useEffect(() => {
    if (user) window.location.hash = '#/'
  }, [user])

  return (
    <div className="landing">
      <section className="hero-banner">
        <div className="hero-inner">
          <div className="hero-banner-top">
            <span className="hero-kicker">🪡 STITCH QUEST</span>
          </div>
          <h1>Become a Stitch Master!</h1>
          <p>
            Learn the five basic hand stitches, play 10 levels of fun challenges, and collect
            badges as you master each stitch.
          </p>
        </div>
      </section>

      <section className="landing-body">
        <div className="landing-card">
          <h2>Sign in to start playing</h2>
          <p className="page-sub">
            Your points, badges, and level progress are saved to your account.
          </p>

          <div className="login-google">
            <GoogleButton />
          </div>

          <div className="login-divider">
            <span>or register with your name</span>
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
              Continue
            </button>
          </form>
          <p className="muted login-note">
            Guest progress is saved on this device only.
          </p>
        </div>

        <div className="landing-features">
          <div className="landing-stitches">
            <StitchIllustration type="running" label={false} />
            <StitchIllustration type="backstitch" label={false} />
          </div>
          <ul className="feature-list">
            <li>📖 <strong>Learn</strong> — study guide on tools and the 5 basic stitches</li>
            <li>🎮 <strong>Play</strong> — 10 gamified challenge levels that unlock as you pass</li>
            <li>🏅 <strong>Earn</strong> — points, stars, and badges for every level mastered</li>
            <li>📊 <strong>Track</strong> — watch your progress grow from beginner to Stitch Master</li>
          </ul>
        </div>
      </section>
    </div>
  )
}
