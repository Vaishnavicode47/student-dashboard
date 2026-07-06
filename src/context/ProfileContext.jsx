import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'

const ProfileContext = createContext(null)

const AVATAR_KEY = 'student-dashboard:avatar'

/**
 * Holds the student's uploaded profile picture (data URL) in memory + localStorage
 * so it stays in sync between the navbar, sidebar and the profile page without
 * a backend. No avatar is set by default — the UI falls back to a placeholder.
 */
export function ProfileProvider({ children }) {
  const { user } = useAuth()
  const [avatar, setAvatarState] = useState(() => {
    if (typeof window === 'undefined') return null
    return localStorage.getItem(AVATAR_KEY) || null
  })

  useEffect(() => {
    if (!user) {
      // Clear the locally uploaded avatar when the student logs out.
      setAvatarState(null)
      localStorage.removeItem(AVATAR_KEY)
    }
  }, [user])

  const setAvatar = (dataUrl) => {
    setAvatarState(dataUrl)
    if (dataUrl) localStorage.setItem(AVATAR_KEY, dataUrl)
    else localStorage.removeItem(AVATAR_KEY)
  }

  return (
    <ProfileContext.Provider value={{ avatar, setAvatar, name: user?.name ?? 'Student', email: user?.email ?? '' }}>
      {children}
    </ProfileContext.Provider>
  )
}

export function useProfile() {
  const ctx = useContext(ProfileContext)
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider')
  return ctx
}
