'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { getThemeVars, ACCENT_OPTIONS } from '@/lib/theme'
import '@/styles/redesign.css'

interface RedesignContextType {
  isDark: boolean
  setIsDark: (value: boolean) => void
  accent: string
  setAccent: (value: string) => void
  themeVars: Record<string, string>
}

const RedesignContext = createContext<RedesignContextType | undefined>(
  undefined,
)

export function RedesignProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(false)
  const [accent, setAccent] = useState<string>('#2B43FF')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Load from localStorage
    const saved = localStorage.getItem('redesign-theme')
    if (saved) {
      try {
        const { dark, accent: savedAccent } = JSON.parse(saved)
        setIsDark(dark ?? false)
        setAccent(
          (ACCENT_OPTIONS as readonly string[]).includes(savedAccent)
            ? savedAccent
            : '#2B43FF',
        )
      } catch {
        // Ignore parse errors
      }
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('dark', isDark)
    localStorage.setItem('redesign-theme', JSON.stringify({ dark: isDark, accent }))
  }, [isDark, accent])

  const themeVars = getThemeVars(isDark, accent)

  if (!mounted) {
    return <>{children}</>
  }

  return (
    <RedesignContext.Provider
      value={{ isDark, setIsDark, accent, setAccent, themeVars }}
    >
      <div style={themeVars as React.CSSProperties}>{children}</div>
    </RedesignContext.Provider>
  )
}

export function useRedesignTheme() {
  const context = useContext(RedesignContext)
  if (!context) {
    throw new Error('useRedesignTheme must be used within RedesignProvider')
  }
  return context
}