import { createContext, useContext, useEffect, useState } from 'react'
import { getStoredAuth, setStoredAuth, clearStoredAuth } from '../lib/authStorage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const { token: storedToken, user: storedUser } = getStoredAuth()
    if (storedToken && storedUser) {
      setToken(storedToken)
      setUser(storedUser)
    }
    setLoading(false)
  }, [])

  const login = ({ user: userData, token: jwt }) => {
    setUser(userData)
    setToken(jwt)
    setStoredAuth({ user: userData, token: jwt })
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    clearStoredAuth()
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(token),
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

