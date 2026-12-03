// Mode clair / sombre. On ajoute la classe "dark" sur <html> (Tailwind s'en sert).
import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)

function themeInitial() {
  try {
    const sauve = localStorage.getItem('sombre')
    if (sauve !== null) return sauve === '1'
  } catch {
    /* ignore */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
}

export function ThemeProvider({ children }) {
  const [sombre, setSombre] = useState(themeInitial)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', sombre)
    try {
      localStorage.setItem('sombre', sombre ? '1' : '0')
    } catch {
      /* ignore */
    }
  }, [sombre])

  return <ThemeContext.Provider value={{ sombre, setSombre }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
