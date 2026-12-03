import { Route, Routes } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Entete from './components/Entete'
import BanniereStatut from './components/BanniereStatut'
import PanneauTraversee from './components/PanneauTraversee'
import PauseFamille from './components/PauseFamille'
import Accueil from './pages/Accueil'
import Salle from './pages/Salle'
import Invention from './pages/Invention'
import PageQuiz from './pages/PageQuiz'
import { useTraversee } from './context/TraverseeContext'

export default function App() {
  const { t } = useTranslation()
  const { active, remous } = useTraversee()

  return (
    <div className={`flex min-h-screen flex-col ${remous ? 'remous' : ''} ${active ? 'pb-48 sm:pb-36' : ''}`}>
      {/* Lien d'évitement : visible au clavier (Tab), il permet de sauter le menu */}
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-amber-300 focus:p-2 focus:text-slate-900"
      >
        {t('app.evitement')}
      </a>
      <Entete />
      <BanniereStatut />
      <main id="contenu" tabIndex={-1} className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/salles/:slug" element={<Salle />} />
          <Route path="/inventions/:slug" element={<Invention />} />
          <Route path="/quiz" element={<PageQuiz />} />
          <Route path="*" element={<Accueil />} />
        </Routes>
      </main>
      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
        {t('app.pied')}
      </footer>
      <PanneauTraversee />
      <PauseFamille />
    </div>
  )
}
