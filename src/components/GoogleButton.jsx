import { useEffect, useRef, useState } from 'react'
import { GOOGLE_CLIENT_ID } from '../config'
import { useAuth } from '../context/AuthContext'

const SCRIPT_SRC = 'https://accounts.google.com/gsi/client'

function loadScript() {
  return new Promise((resolve, reject) => {
    if (window.google?.accounts?.id) return resolve()
    const existing = document.querySelector(`script[src="${SCRIPT_SRC}"]`)
    if (existing) {
      existing.addEventListener('load', resolve)
      existing.addEventListener('error', reject)
      return
    }
    const s = document.createElement('script')
    s.src = SCRIPT_SRC
    s.async = true
    s.defer = true
    s.onload = resolve
    s.onerror = reject
    document.head.appendChild(s)
  })
}

const configured = GOOGLE_CLIENT_ID && !GOOGLE_CLIENT_ID.startsWith('YOUR_')

export default function GoogleButton() {
  const { signInWithCredential } = useAuth()
  const btnRef = useRef(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!configured) return
    let cancelled = false
    loadScript()
      .then(() => {
        if (cancelled || !btnRef.current) return
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (resp) => signInWithCredential(resp.credential),
        })
        window.google.accounts.id.renderButton(btnRef.current, {
          theme: 'outline',
          size: 'large',
          width: 280,
          text: 'continue_with',
        })
      })
      .catch(() => setError('Could not load Google sign-in. Check your internet connection.'))
    return () => {
      cancelled = true
    }
  }, [signInWithCredential])

  if (!configured) {
    return (
      <div className="google-missing">
        <p>
          ⚙️ Google sign-in is not configured yet — the teacher needs to add a Google Client ID in{' '}
          <code>src/config.js</code>.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div ref={btnRef} className="google-btn-slot" />
      {error && <p className="muted">{error}</p>}
    </div>
  )
}
