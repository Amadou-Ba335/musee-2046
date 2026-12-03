import { Link, NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'

const lienNav = ({ isActive }) =>
  `rounded-lg px-3 py-2 font-medium hover:bg-indigo-100 dark:hover:bg-slate-800 ${
    isActive ? 'bg-indigo-100 text-indigo-900 dark:bg-slate-800 dark:text-white' : ''
  }`

export default function Entete() {
  const { t, i18n } = useTranslation()
  const { sombre, setSombre } = useTheme()
  const autreLangue = i18n.language === 'en' ? 'fr' : 'en'

  return (
    <header className="border-b border-slate-200 bg-white/90 dark:border-slate-800 dark:bg-slate-900/90">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-indigo-900 dark:text-indigo-200">
          <span aria-hidden="true">🏛️</span>
          <span>{t('app.titre')}</span>
        </Link>
        <nav aria-label="Menu principal" className="flex flex-wrap items-center gap-1">
          <NavLink to="/" end className={lienNav}>
            {t('app.accueil')}
          </NavLink>
          <NavLink to="/quiz" className={lienNav}>
            {t('app.quiz')}
          </NavLink>
          <button
            type="button"
            onClick={() => i18n.changeLanguage(autreLangue)}
            className="rounded-lg border border-slate-300 px-3 py-2 font-semibold hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800"
            aria-label={t('app.changerLangue')}
            lang={autreLangue}
          >
            {autreLangue.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setSombre(!sombre)}
            className="rounded-lg border border-slate-300 px-3 py-2 hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800"
            aria-label={sombre ? t('app.modeClair') : t('app.modeSombre')}
            aria-pressed={sombre}
          >
            <span aria-hidden="true">{sombre ? '☀️' : '🌙'}</span>
          </button>
        </nav>
      </div>
    </header>
  )
}
