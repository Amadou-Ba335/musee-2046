import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useMusee } from '../context/MuseeContext'
import { champ } from '../lib/api'
import ImageInvention from '../components/ImageInvention'

export default function Salle() {
  const { slug } = useParams()
  const { t, i18n } = useTranslation()
  const { musee } = useMusee()
  const lng = i18n.language
  if (!musee) return null

  const salle = musee.salles.find((s) => s.slug === slug)
  if (!salle) {
    return (
      <p>
        {t('salle.introuvable')}{' '}
        <Link to="/" className="underline">
          {t('salle.retour')}
        </Link>
      </p>
    )
  }
  const inventions = musee.inventions.filter((i) => i.salle === slug).sort((a, b) => a.annee - b.annee)

  return (
    <>
      <Link to="/" className="mb-4 inline-block underline">
        {t('salle.retour')}
      </Link>
      <h1 className="mb-2 text-3xl font-extrabold">
        <span aria-hidden="true">{salle.icone} </span>
        {champ(salle, 'nom', lng)}
      </h1>
      <p className="mb-6 text-lg text-slate-700 dark:text-slate-300">{champ(salle, 'description', lng)}</p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {inventions.map((inv) => (
          <li key={inv.slug}>
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
              <ImageInvention invention={inv} className="aspect-video w-full" />
              <div className="flex flex-1 flex-col p-5">
                <p className="font-mono font-bold text-indigo-700 dark:text-indigo-300">{inv.annee}</p>
                <h2 className="text-lg font-bold">{champ(inv, 'titre', lng)}</h2>
                <Link
                  to={`/inventions/${inv.slug}`}
                  className="mt-auto pt-3 font-semibold text-indigo-700 underline dark:text-indigo-300"
                >
                  {t('salle.voir')}
                  <span className="sr-only"> : {champ(inv, 'titre', lng)}</span>
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  )
}
