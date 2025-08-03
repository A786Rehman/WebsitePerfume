"use client"

import { useState, useEffect, useCallback } from "react"
import type { User } from "@/types/ecommerce"

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  signup: (email: string, password: string, name?: string) => Promise<boolean>
  logout: () => void
}

export function useAuth(): AuthContextType {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Simulate loading user from local storage or session
    const storedUser = localStorage.getItem("currentUser")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))
    if (email === "test@example.com" && password === "password") {
      const dummyUser: User = { id: "123", email: "test@example.com", name: "Test User" }
      setUser(dummyUser)
      localStorage.setItem("currentUser", JSON.stringify(dummyUser))
      return true
    }
    return false
  }, [])

  const signup = useCallback(async (email: string, password: string, name?: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))
    // In a real app, you'd create a new user in your backend
    const newUser: User = { id: `user-${Date.now()}`, email, name }
    setUser(newUser)
    localStorage.setItem("currentUser", JSON.stringify(newUser))
    return true
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem("currentUser")
  }, [])

  return {
    user,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
  }
}
