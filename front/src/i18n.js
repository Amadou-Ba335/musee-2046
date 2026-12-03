// Configuration de la traduction FR / EN avec react-i18next.
// Les textes de l'interface sont dans src/locales/fr.json et en.json.
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import fr from './locales/fr.json'
import en from './locales/en.json'

function langueSauvegardee() {
  try {
    return localStorage.getItem('langue') || 'fr'
  } catch {
    return 'fr'
  }
}

i18n.use(initReactI18next).init({
  resources: { fr: { translation: fr }, en: { translation: en } },
  lng: langueSauvegardee(),
  fallbackLng: 'fr',
  interpolation: { escapeValue: false }, // React protège déjà contre le XSS
})

// À chaque changement de langue : on la mémorise et on met à jour <html lang="…">
// (important pour les lecteurs d'écran).
i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng
  try {
    localStorage.setItem('langue', lng)
  } catch {
    /* stockage indisponible : pas grave */
  }
})
document.documentElement.lang = i18n.language

export default i18n
