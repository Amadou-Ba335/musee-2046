// Chargement des données du musée, avec 3 niveaux de secours :
//   1. le serveur Strapi (données à jour)
//   2. le cache IndexedDB (dernière version reçue du serveur)
//   3. les données intégrées à l'application (src/data/musee.json)
// Ainsi le musée s'affiche toujours, même sans réseau.
import { get, set } from 'idb-keyval'
import donneesIntegrees from '../data/musee.json'

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:1337'
const CLE_CACHE = 'musee-cache'

// fetch() avec un délai maximum : sur une connexion très lente, on n'attend pas indéfiniment.
async function fetchAvecDelai(url, ms = 4000) {
  const controleur = new AbortController()
  const minuteur = setTimeout(() => controleur.abort(), ms)
  try {
    const reponse = await fetch(url, { signal: controleur.signal })
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`)
    return await reponse.json()
  } finally {
    clearTimeout(minuteur)
  }
}

// Strapi 5 renvoie { data: [...] }. On le transforme dans le même format que musee.json.
function normaliser(sallesBrutes, inventionsBrutes) {
  const salles = sallesBrutes.map((s) => ({
    slug: s.slug,
    nom: s.nom,
    nom_en: s.nom_en,
    icone: s.icone,
    ordre: s.ordre,
    description: s.description,
    description_en: s.description_en,
  }))
  const inventions = inventionsBrutes.map((i) => ({
    slug: i.slug,
    titre: i.titre,
    titre_en: i.titre_en,
    annee: i.annee,
    emoji: i.emoji,
    description: i.description,
    description_en: i.description_en,
    salle: i.salle?.slug ?? null,
    image: i.image?.url ? (i.image.url.startsWith('http') ? i.image.url : API_URL + i.image.url) : null,
  }))
  return { salles, inventions }
}

async function depuisServeur() {
  const [salles, inventions] = await Promise.all([
    fetchAvecDelai(`${API_URL}/api/salles?sort=ordre:asc&pagination[pageSize]=100`),
    fetchAvecDelai(`${API_URL}/api/inventions?populate=*&sort=annee:asc&pagination[pageSize]=100`),
  ])
  return normaliser(salles.data, inventions.data)
}

async function lireCache() {
  try {
    return await get(CLE_CACHE)
  } catch {
    return null
  }
}

/**
 * Charge le musée.
 * @param {boolean} horsLigne  true = on ne tente même pas le réseau (hors ligne, tunnel, connexion lente)
 * @returns {{ salles, inventions, source: 'serveur'|'cache'|'integre', date: number|null }}
 */
export async function chargerMusee(horsLigne) {
  if (!horsLigne) {
    try {
      const donnees = await depuisServeur()
      const date = Date.now()
      try {
        await set(CLE_CACHE, { ...donnees, date })
      } catch {
        /* IndexedDB indisponible (navigation privée…) : on continue quand même */
      }
      return { ...donnees, source: 'serveur', date }
    } catch (erreur) {
      console.info('[musée] serveur injoignable, on passe au cache :', erreur.message)
    }
  }
  const cache = await lireCache()
  if (cache) return { ...cache, source: 'cache' }
  return { ...donneesIntegrees, source: 'integre', date: null }
}

// Petit utilitaire : choisit le champ dans la bonne langue (titre ou titre_en…).
export function champ(objet, nom, langue) {
  if (!objet) return ''
  return (langue === 'en' && objet[`${nom}_en`]) || objet[nom]
}
