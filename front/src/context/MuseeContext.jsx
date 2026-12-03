// Charge les salles et inventions une fois, et les partage avec toutes les pages.
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { chargerLocal, chargerServeur } from '../lib/api'
import { useReseau } from './ReseauContext'
import { useTraversee } from './TraverseeContext'

const MuseeContext = createContext(null)

export function MuseeProvider({ children }) {
  const { enLigne, lent } = useReseau()
  const { reseauCoupe } = useTraversee()
  const [musee, setMusee] = useState(null)
  const [reveil, setReveil] = useState(false) // true = on attend la réponse du serveur

  // Pas de réseau réel, connexion lente ou tunnel simulé : on lit directement le cache.
  const horsLigne = !enLigne || lent || reseauCoupe

  const recharger = useCallback(async (estAnnule = () => false) => {
    // 1. On affiche tout de suite la version locale (aucune attente).
    const local = await chargerLocal()
    if (estAnnule()) return
    setMusee((actuel) => (actuel?.source === 'serveur' && !horsLigne ? actuel : local))
    if (horsLigne) return
    // 2. Puis on demande la version à jour au serveur, sans bloquer l'affichage.
    setReveil(true)
    const frais = await chargerServeur()
    if (estAnnule()) return
    setReveil(false)
    if (frais) setMusee(frais)
  }, [horsLigne])

  // On recharge au démarrage et à chaque changement d'état du réseau
  // (ex. : retour de la connexion → on récupère les données à jour).
  useEffect(() => {
    let annule = false
    recharger(() => annule)
    return () => {
      annule = true
    }
  }, [recharger])

  return (
    <MuseeContext.Provider value={{ musee, chargement: musee === null, reveil, horsLigne, recharger: () => recharger() }}>
      {children}
    </MuseeContext.Provider>
  )
}

export const useMusee = () => useContext(MuseeContext)
