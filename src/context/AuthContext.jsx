import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const USER_KEY = 'bhs-user-v1'

const AuthContext = createContext(null)

function decodeJwt(credential) {
  const payload = credential.split('.')[1]
  const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
  return JSON.parse(decodeURIComponent(escape(json)))
}

function loadUser() {
  try {
    const raw = localStorage.getItem(USER_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // corrupted – start fresh
  }
  return null
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser)

  useEffect(() => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user))
    else localStorage.removeItem(USER_KEY)
  }, [user])

  // Called by the Google button with the credential JWT.
  const signInWithCredential = useCallback((credential) => {
    const p = decodeJwt(credential)
    setUser({
      id: p.sub,
      name: p.name,
      email: p.email,
      picture: p.picture,
    })
  }, [])

  // Simple profile sign-in (guest / no Google configured).
  const signInAsGuest = useCallback((name) => {
    setUser({
      id: `guest-${Date.now()}`,
      name: name || 'Guest',
      email: null,
      picture: null,
      guest: true,
    })
  }, [])

  const signOut = useCallback(() => {
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, signInWithCredential, signInAsGuest, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
