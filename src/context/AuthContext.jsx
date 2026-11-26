/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'
import { registerInvalidSessionHandler } from '../services/httpClient'
import { userService } from '../services/userServer'
import { getToken, persistToken } from './authStorage'

const AuthContext = createContext(null)

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let canceled = false

    registerInvalidSessionHandler(() => {
      persistToken(null)
      setUser(null)
    })

    async function hydrate() {
      if (!getToken()) return
      try {
        const found = await userService.findCurrentUser()
        if (!canceled) setUser(found)
      } catch {
        // A API pode estar temporariamente indisponível; o token continua salvo.
      }
    }

    hydrate().finally(() => !canceled && setLoading(false))

    return () => {
      canceled = true
    }
  }, [])

  async function login(email, password) {
    const session = await userService.verifyCredentials(email, password)
    if (!session) return null
    persistToken(session.accessToken)
    setUser(session.user)
    return session.user
  }

  function logout() {
    setUser(null)
    persistToken(null)
  }

  async function register(data) {
    await userService.create(data)
    return login(data.email, data.senha)
  }

  const value = {
    user,
    authenticated: !!user,
    loading,
    login,
    logout,
    register,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.')
  }

  return context
}

export { AuthProvider, useAuth}
