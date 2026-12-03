// Charge les salles et inventions une fois, et les partage avec toutes les pages.
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { chargerMusee } from '../lib/api'
import { useReseau } from './ReseauContext'
import { useTraversee } from './TraverseeContext'

const MuseeContext = createContext(null)

export function MuseeProvider({ children }) {
  const { enLigne, lent } = useReseau()
  const { reseauCoupe } = useTraversee()
  const [musee, setMusee] = useState(null)

  // Pas de réseau réel, connexion lente ou tunnel simulé : on lit directement le cache.
  const horsLigne = !enLigne || lent || reseauCoupe

  const recharger = useCallback(async () => {
    const resultat = await chargerMusee(horsLigne)
    setMusee(resultat)
  }, [horsLigne])

  // On recharge au démarrage et à chaque changement d'état du réseau
  // (ex. : retour de la connexion → on récupère les données à jour).
  useEffect(() => {
    recharger()
  }, [recharger])

  return (
    <MuseeContext.Provider value={{ musee, chargement: musee === null, horsLigne, recharger }}>
      {children}
    </MuseeContext.Provider>
  )
}

export const useMusee = () => useContext(MuseeContext)
