"use client"

/**
 * Simple password-based admin auth backed by sessionStorage.
 * The password is intentionally kept in the client bundle for this
 * demo/localStorage-backed setup. In production, replace with a
 * real server-side auth mechanism.
 */

import { useCallback, useEffect, useState } from "react"

const ADMIN_PASSWORD = "admin2026"
const SESSION_KEY = "svo_admin_authed"

export function useAdminAuth() {
  const [authed, setAuthed] = useState(false)
  const [checked, setChecked] = useState(false) // prevents flicker

  useEffect(() => {
    try {
      const stored = localStorage.getItem(SESSION_KEY)
      if (stored === "1") setAuthed(true)
    } catch {
      // localStorage unavailable (e.g. private mode with strict settings)
    }
    setChecked(true)
  }, [])

  const login = useCallback((password: string): boolean => {
    if (password === ADMIN_PASSWORD) {
      try {
        localStorage.setItem(SESSION_KEY, "1")
      } catch {
        // ignore
      }
      setAuthed(true)
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(SESSION_KEY)
    } catch {
      // ignore
    }
    setAuthed(false)
  }, [])

  return { authed, checked, login, logout }
}
