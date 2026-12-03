// Le mode « Traversée sous la Manche ».
// Un minuteur fait avancer une liste d'événements. Chaque événement change l'interface :
//   tunnel   → mode sombre + réseau coupé (simulation)
//   remous   → l'écran tremble légèrement
//   controle → interface en anglais
//   pause    → ouverture des activités hors ligne (quiz, défi bilingue)
//   retourFr → retour au français, au mode clair et au réseau
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from './ThemeContext'

// duree = secondes avant l'événement suivant (null = on attend l'action de la famille)
export const EVENEMENTS = [
  { id: 'embarquement', icone: '🚆', duree: 10 },
  { id: 'tunnel', icone: '🌑', duree: 15 },
  { id: 'remous', icone: '🌊', duree: 10 },
  { id: 'controle', icone: '🇬🇧', duree: 15 },
  { id: 'pause', icone: '👨‍👩‍👧', duree: null },
  { id: 'retourFr', icone: '🇫🇷', duree: 12 },
  { id: 'arrivee', icone: '🏁', duree: null },
]

const TraverseeContext = createContext(null)

export function TraverseeProvider({ children }) {
  const { i18n } = useTranslation()
  const { setSombre } = useTheme()

  const [active, setActive] = useState(false)
  const [etape, setEtape] = useState(0)
  const [restant, setRestant] = useState(null) // secondes avant l'événement suivant
  const [enPause, setEnPause] = useState(false)
  const [remous, setRemous] = useState(false)
  const [reseauCoupe, setReseauCoupe] = useState(false)
  const [pauseFamilleOuverte, setPauseFamilleOuverte] = useState(false)
  const sombreAvant = useRef(false)
  const etapeRef = useRef(0) // copie de "etape" lisible sans attendre un nouveau rendu

  const evenement = active ? EVENEMENTS[etape] : null

  // Effets appliqués quand on ARRIVE sur un événement.
  const appliquer = useCallback(
    (index) => {
      const ev = EVENEMENTS[index]
      setRestant(ev.duree)
      switch (ev.id) {
        case 'tunnel':
          setSombre(true)
          setReseauCoupe(true)
          break
        case 'remous':
          setRemous(true)
          setTimeout(() => setRemous(false), 2500)
          break
        case 'controle':
          i18n.changeLanguage('en')
          break
        case 'pause':
          setPauseFamilleOuverte(true)
          break
        case 'retourFr':
          i18n.changeLanguage('fr')
          setSombre(sombreAvant.current)
          setReseauCoupe(false)
          break
        default:
          break
      }
    },
    [i18n, setSombre],
  )

  const embarquer = useCallback(() => {
    sombreAvant.current = document.documentElement.classList.contains('dark')
    setActive(true)
    setEnPause(false)
    etapeRef.current = 0
    setEtape(0)
    appliquer(0)
  }, [appliquer])

  const suivant = useCallback(() => {
    const n = etapeRef.current + 1
    if (n >= EVENEMENTS.length) return
    etapeRef.current = n
    setEtape(n)
    appliquer(n)
  }, [appliquer])

  const debarquer = useCallback(() => {
    setActive(false)
    setRemous(false)
    setReseauCoupe(false)
    setPauseFamilleOuverte(false)
    setRestant(null)
    setSombre(sombreAvant.current)
    i18n.changeLanguage('fr')
  }, [i18n, setSombre])

  const fermerPauseFamille = useCallback(() => {
    setPauseFamilleOuverte(false)
    if (active && EVENEMENTS[etape].id === 'pause') suivant()
  }, [active, etape, suivant])

  // Le minuteur : une seconde de moins à chaque tic.
  useEffect(() => {
    if (!active || enPause || restant === null) return
    if (restant <= 0) {
      suivant()
      return
    }
    const t = setTimeout(() => setRestant((r) => r - 1), 1000)
    return () => clearTimeout(t)
  }, [active, enPause, restant, suivant])

  const valeur = {
    active,
    etape,
    evenement,
    restant,
    enPause,
    setEnPause,
    remous,
    reseauCoupe,
    pauseFamilleOuverte,
    setPauseFamilleOuverte,
    fermerPauseFamille,
    embarquer,
    suivant,
    debarquer,
  }
  return <TraverseeContext.Provider value={valeur}>{children}</TraverseeContext.Provider>
}

export const useTraversee = () => useContext(TraverseeContext)
