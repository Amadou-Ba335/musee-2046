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
async function fetchAvecDelai(url, ms) {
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

async function depuisServeur(ms) {
  const [salles, inventions] = await Promise.all([
    fetchAvecDelai(`${API_URL}/api/salles?sort=ordre:asc&pagination[pageSize]=100`, ms),
    fetchAvecDelai(`${API_URL}/api/inventions?populate=*&sort=annee:asc&pagination[pageSize]=100`, ms),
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
 * Version locale du musée, disponible tout de suite et sans réseau :
 * le cache IndexedDB s'il existe, sinon les données intégrées.
 */
export async function chargerLocal() {
  const cache = await lireCache()
  if (cache) return { ...cache, source: 'cache' }
  return { ...donneesIntegrees, source: 'integre', date: null }
}

/**
 * Version à jour depuis Strapi, puis rangée dans le cache.
 * Le délai est long (60 s) car un serveur gratuit (Render) peut mettre
 * environ une minute à se réveiller. Pendant ce temps, la version locale est déjà affichée.
 * Renvoie null si le serveur ne répond pas.
 */
export async function chargerServeur(ms = 60000) {
  try {
    const donnees = await depuisServeur(ms)
    const date = Date.now()
    try {
      await set(CLE_CACHE, { ...donnees, date })
    } catch {
      /* IndexedDB indisponible (navigation privée…) : on continue quand même */
    }
    return { ...donnees, source: 'serveur', date }
  } catch (erreur) {
    console.info('[musée] serveur injoignable :', erreur.message)
    return null
  }
}

// Petit utilitaire : choisit le champ dans la bonne langue (titre ou titre_en…).
export function champ(objet, nom, langue) {
  if (!objet) return ''
  return (langue === 'en' && objet[`${nom}_en`]) || objet[nom]
}
