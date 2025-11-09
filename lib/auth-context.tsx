"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface User {
  id: string
  email: string
  username: string
  avatar?: string
}

interface AuthContextType {
  isAuthenticated: boolean
  user: User | null
  login: (email: string, password: string) => void
  register: (email: string, username: string, password: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<User | null>(null)

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("voidbreaker_user")
    if (stored) {
      setUser(JSON.parse(stored))
      setIsAuthenticated(true)
    }
  }, [])

  const login = (email: string, password: string) => {
    // Fake auth - any non-empty credentials work
    if (email && password) {
      const newUser: User = {
        id: Date.now().toString(),
        email,
        username: email.split("@")[0],
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      }
      setUser(newUser)
      setIsAuthenticated(true)
      localStorage.setItem("voidbreaker_user", JSON.stringify(newUser))
    }
  }

  const register = (email: string, username: string, password: string) => {
    if (email && username && password) {
      const newUser: User = {
        id: Date.now().toString(),
        email,
        username,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
      }
      setUser(newUser)
      setIsAuthenticated(true)
      localStorage.setItem("voidbreaker_user", JSON.stringify(newUser))
    }
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem("voidbreaker_user")
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, register, logout }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
