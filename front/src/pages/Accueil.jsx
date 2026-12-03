import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useMusee } from '../context/MuseeContext'
import { useTraversee } from '../context/TraverseeContext'
import { champ } from '../lib/api'

export default function Accueil() {
  const { t, i18n } = useTranslation()
  const { musee } = useMusee()
  const { active, embarquer } = useTraversee()
  const lng = i18n.language
  if (!musee) return null

  const inventionsTriees = [...musee.inventions].sort((a, b) => a.annee - b.annee)

  return (
    <>
      <section className="mb-10 rounded-3xl bg-gradient-to-br from-indigo-700 to-violet-800 p-8 text-white shadow-lg">
        <p className="mb-2 font-semibold text-indigo-200">{t('app.sousTitre')}</p>
        <h1 className="mb-4 text-3xl font-extrabold sm:text-4xl">{t('app.titre')}</h1>
        <p className="mb-6 max-w-2xl text-lg">{t('accueil.intro')}</p>
        {!active && (
          <div>
            <button
              type="button"
              onClick={embarquer}
              className="rounded-xl bg-amber-300 px-6 py-3 text-lg font-bold text-slate-900 shadow hover:bg-amber-200"
            >
              🚆 {t('accueil.embarquer')}
            </button>
            <p className="mt-2 text-sm text-indigo-100">{t('accueil.embarquerAide')}</p>
          </div>
        )}
      </section>

      <section aria-labelledby="titre-salles" className="mb-10">
        <h2 id="titre-salles" className="mb-4 text-2xl font-bold">
          {t('accueil.nosSalles')}
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {musee.salles.map((s) => {
            const nb = musee.inventions.filter((i) => i.salle === s.slug).length
            return (
              <li key={s.slug}>
                <Link
                  to={`/salles/${s.slug}`}
                  className="block h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
                >
                  <span className="text-4xl" aria-hidden="true">
                    {s.icone}
                  </span>
                  <h3 className="mt-2 text-xl font-bold">{champ(s, 'nom', lng)}</h3>
                  <p className="mt-1 text-slate-700 dark:text-slate-300">{champ(s, 'description', lng)}</p>
                  <p className="mt-2 text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                    {t('accueil.inventions', { count: nb })}
                  </p>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-labelledby="titre-frise">
        <h2 id="titre-frise" className="mb-4 text-2xl font-bold">
          {t('accueil.frise')}
        </h2>
        <ol className="relative border-l-4 border-indigo-300 pl-6 dark:border-indigo-700">
          {inventionsTriees.map((inv) => (
            <li key={inv.slug} className="mb-4">
              <Link to={`/inventions/${inv.slug}`} className="group flex items-baseline gap-3">
                <span className="w-14 shrink-0 font-mono font-bold text-indigo-700 dark:text-indigo-300">{inv.annee}</span>
                <span aria-hidden="true">{inv.emoji}</span>
                <span className="group-hover:underline">{champ(inv, 'titre', lng)}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
