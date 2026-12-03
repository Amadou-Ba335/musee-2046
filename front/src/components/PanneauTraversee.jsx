// Panneau fixé en bas de l'écran pendant la Traversée.
import { useTranslation } from 'react-i18next'
import { EVENEMENTS, useTraversee } from '../context/TraverseeContext'

const bouton =
  'rounded-lg px-3 py-2 font-semibold border border-slate-300 hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800'

export default function PanneauTraversee() {
  const { t } = useTranslation()
  const tr = useTraversee()
  if (!tr.active) return null

  const ev = tr.evenement
  const derniere = tr.etape === EVENEMENTS.length - 1

  return (
    <section
      aria-label={t('traversee.titre')}
      className="fixed inset-x-0 bottom-0 z-40 border-t-4 border-indigo-500 bg-white shadow-2xl dark:bg-slate-900"
    >
      <div className="mx-auto max-w-5xl px-4 py-3">
        {/* La frise des étapes */}
        <ol className="mb-2 flex gap-1" aria-hidden="true">
          {EVENEMENTS.map((e, i) => (
            <li
              key={e.id}
              className={`h-2 flex-1 rounded-full ${
                i < tr.etape ? 'bg-indigo-400' : i === tr.etape ? 'bg-indigo-600 dark:bg-indigo-300' : 'bg-slate-200 dark:bg-slate-700'
              }`}
            />
          ))}
        </ol>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-3xl" aria-hidden="true">
            {ev.icone}
          </span>
          {/* aria-live : chaque nouvel événement est lu à voix haute par les lecteurs d'écran */}
          <div className="min-w-0 flex-1" aria-live="polite" aria-atomic="true">
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">
              {t('traversee.titre')} · {t('traversee.etape', { n: tr.etape + 1, total: EVENEMENTS.length })}
            </p>
            <p className="font-bold">{t(`traversee.evenements.${ev.id}.titre`)}</p>
            <p className="text-sm">{t(`traversee.evenements.${ev.id}.message`)}</p>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {tr.restant !== null
              ? tr.enPause
                ? t('traversee.enPause')
                : t('traversee.prochain', { s: tr.restant })
              : ev.id === 'pause'
                ? t('traversee.attente')
                : ''}
          </p>
          <div className="flex flex-wrap gap-2">
            {ev.id === 'pause' && (
              <button type="button" className={bouton} onClick={() => tr.setPauseFamilleOuverte(true)}>
                👨‍👩‍👧 {t('pause.titre')}
              </button>
            )}
            {tr.restant !== null && (
              <button type="button" className={bouton} onClick={() => tr.setEnPause(!tr.enPause)}>
                {tr.enPause ? t('traversee.reprendre') : t('traversee.pause')}
              </button>
            )}
            {!derniere && (
              <button type="button" className={bouton} onClick={tr.suivant}>
                {t('traversee.suivant')} →
              </button>
            )}
            <button
              type="button"
              className="rounded-lg bg-indigo-700 px-3 py-2 font-semibold text-white hover:bg-indigo-800"
              onClick={tr.debarquer}
            >
              {derniere ? t('traversee.terminer') : t('traversee.debarquer')}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
