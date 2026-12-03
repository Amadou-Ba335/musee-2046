// Surveille l'état du réseau : en ligne / hors ligne / connexion lente.
import { createContext, useContext, useEffect, useState } from 'react'

const ReseauContext = createContext(null)

function connexionLente() {
  const c = navigator.connection
  if (!c) return false
  return c.saveData || ['slow-2g', '2g'].includes(c.effectiveType)
}

export function ReseauProvider({ children }) {
  const [enLigne, setEnLigne] = useState(navigator.onLine)
  const [lent, setLent] = useState(connexionLente())

  useEffect(() => {
    const maj = () => {
      setEnLigne(navigator.onLine)
      setLent(connexionLente())
    }
    window.addEventListener('online', maj)
    window.addEventListener('offline', maj)
    navigator.connection?.addEventListener?.('change', maj)
    return () => {
      window.removeEventListener('online', maj)
      window.removeEventListener('offline', maj)
      navigator.connection?.removeEventListener?.('change', maj)
    }
  }, [])

  return <ReseauContext.Provider value={{ enLigne, lent }}>{children}</ReseauContext.Provider>
}

export const useReseau = () => useContext(ReseauContext)
