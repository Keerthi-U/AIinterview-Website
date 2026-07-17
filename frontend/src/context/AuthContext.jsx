import { createContext, useContext, useEffect, useState } from 'react'
import { authApi } from '../api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // On mount: restore session from localStorage if a token exists.
  useEffect(() => {
    const token = localStorage.getItem('intervia_token')
    const saved = localStorage.getItem('intervia_user')
    if (saved) {
      try { setUser(JSON.parse(saved)) } catch { /* ignore */ }
    }
    if (token) {
      authApi
        .me()
        .then((res) => {
          setUser(res.data.user)
          localStorage.setItem('intervia_user', JSON.stringify(res.data.user))
        })
        .catch(() => {
          localStorage.removeItem('intervia_token')
          localStorage.removeItem('intervia_user')
          setUser(null)
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    const res = await authApi.login(email, password)
    localStorage.setItem('intervia_token', res.data.token)
    localStorage.setItem('intervia_user', JSON.stringify(res.data.user))
    setUser(res.data.user)
    return res.data.user
  }

  const register = async (name, email, password) => {
    const res = await authApi.register(name, email, password)
    localStorage.setItem('intervia_token', res.data.token)
    localStorage.setItem('intervia_user', JSON.stringify(res.data.user))
    setUser(res.data.user)
    return res.data.user
  }

  const logout = () => {
    localStorage.removeItem('intervia_token')
    localStorage.removeItem('intervia_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
