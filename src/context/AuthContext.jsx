import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

const STORAGE_KEY = 'student-dashboard:auth'

function readStoredAuth() {
  if (typeof window === 'undefined') return null
  try {
    const fromLocal = localStorage.getItem(STORAGE_KEY)
    if (fromLocal) return JSON.parse(fromLocal)
    const fromSession = sessionStorage.getItem(STORAGE_KEY)
    if (fromSession) return JSON.parse(fromSession)
  } catch {
    // ignore malformed storage
  }
  return null
}

/**
 * Dummy authentication provider — no backend involved.
 * Any well-formed email + a password of 4+ characters is accepted.
 * "Remember me" persists the session in localStorage; otherwise it
 * lives only for the current tab (sessionStorage).
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStoredAuth())
  const [initializing, setInitializing] = useState(false)

  useEffect(() => {
    setInitializing(false)
  }, [])

  const login = async ({ email, password, remember }) => {
    // Simulate a small network delay for realism.
    await new Promise((resolve) => setTimeout(resolve, 600))

    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    if (!isValidEmail) throw new Error('Please enter a valid email address.')
    if (!password || password.length < 4) throw new Error('Password must be at least 4 characters.')

    const name = email
      .split('@')[0]
      .split(/[._]/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ')

    const sessionUser = { email, name: name || 'Student' }

    if (remember) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessionUser))
      sessionStorage.removeItem(STORAGE_KEY)
    } else {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(sessionUser))
      localStorage.removeItem(STORAGE_KEY)
    }

    setUser(sessionUser)
    return sessionUser
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY)
    sessionStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, initializing, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
