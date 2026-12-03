import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useMusee } from '../context/MuseeContext'
import { champ } from '../lib/api'

export default function Invention() {
  const { slug } = useParams()
  const { t, i18n } = useTranslation()
  const { musee } = useMusee()
  const lng = i18n.language
  if (!musee) return null

  const inv = musee.inventions.find((i) => i.slug === slug)
  if (!inv) {
    return (
      <p>
        {t('invention.introuvable')}{' '}
        <Link to="/" className="underline">
          {t('salle.retour')}
        </Link>
      </p>
    )
  }
  const salle = musee.salles.find((s) => s.slug === inv.salle)
  const fiction = inv.annee > 2026

  return (
    <article className="mx-auto max-w-2xl">
      {salle && (
        <Link to={`/salles/${salle.slug}`} className="mb-4 inline-block underline">
          {t('invention.retourSalle')}
        </Link>
      )}
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        {inv.image ? (
          <img src={inv.image} alt="" className="mb-4 max-h-72 w-full rounded-xl object-cover" />
        ) : (
          <p className="text-6xl" aria-hidden="true">
            {inv.emoji}
          </p>
        )}
        <h1 className="mt-4 text-3xl font-extrabold">{champ(inv, 'titre', lng)}</h1>
        {fiction && (
          <p className="mt-2 inline-block rounded-full bg-violet-100 px-3 py-1 text-sm font-semibold text-violet-900 dark:bg-violet-900 dark:text-violet-100">
            🔮 {t('invention.fiction')}
          </p>
        )}
        <dl className="mt-4 grid grid-cols-2 gap-4">
          <div>
            <dt className="text-sm text-slate-600 dark:text-slate-400">{t('invention.annee')}</dt>
            <dd className="font-mono text-xl font-bold">{inv.annee}</dd>
          </div>
          {salle && (
            <div>
              <dt className="text-sm text-slate-600 dark:text-slate-400">{t('invention.salle')}</dt>
              <dd className="font-semibold">{champ(salle, 'nom', lng)}</dd>
            </div>
          )}
        </dl>
        <p className="mt-6 text-lg leading-relaxed">{champ(inv, 'description', lng)}</p>
      </div>
    </article>
  )
}
