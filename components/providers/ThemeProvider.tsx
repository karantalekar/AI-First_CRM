'use client'

import { ReactNode, useEffect } from 'react'
import { useAppSelector } from '@/store/hooks'

function applyTheme(theme: 'light' | 'dark' | 'system') {
  const root = document.documentElement
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const shouldUseDark = theme === 'dark' || (theme === 'system' && prefersDark)

  root.classList.toggle('dark', shouldUseDark)
  root.classList.toggle('light', theme === 'light')
  root.style.colorScheme = shouldUseDark ? 'dark' : 'light'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { theme } = useAppSelector((state) => state.ui)

  useEffect(() => {
    applyTheme(theme)

    if (theme !== 'system') {
      return
    }

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = () => applyTheme('system')

    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [theme])

  return <>{children}</>
}
