import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

// Demo credentials for each role. In a real app this would be a backend call.
export const DEMO_USERS = {
  admin: {
    email: 'admin@gmail.com',
    password: 'don123',
    name: 'Amlesh Kumar',
    role: 'admin',
    title: 'Centre Administrator',
  },
  teacher: {
    email: 'teacher@gmail.com',
    password: 'teach123',
    name: 'Rahul kumar',
    role: 'teacher',
    title: 'Physics Faculty',
  },
  student: {
    email: 'student@gmail.com',
    password: 'student123',
    name: 'Abhishek Kumar',
    role: 'student',
    title: 'Batch: NEET 2027 - A2',
  },
}

const STORAGE_KEY = 'ab_coaching_session'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) setUser(JSON.parse(raw))
    } catch (e) {
      // ignore corrupted storage
    }
    setReady(true)
  }, [])

  function login(role, email, password) {
    const record = DEMO_USERS[role]
    if (!record) return { ok: false, error: 'Unknown role.' }
    if (email.trim().toLowerCase() !== record.email || password !== record.password) {
      return { ok: false, error: 'Incorrect email or password.' }
    }
    const session = { ...record }
    setUser(session)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    return { ok: true }
  }

  function logout() {
    setUser(null)
    window.localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <AuthContext.Provider value={{ user, ready, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
