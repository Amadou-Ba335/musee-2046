// Mini-jeu : associer un mot français à sa traduction anglaise.
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PAIRES } from '../data/quiz'

const melanger = (liste) => [...liste].sort(() => Math.random() - 0.5)

export default function DefiBilingue() {
  const { t } = useTranslation()
  const [partie, setPartie] = useState(0)
  const paires = useMemo(() => melanger(PAIRES).slice(0, 5), [partie]) // eslint-disable-line react-hooks/exhaustive-deps
  const anglais = useMemo(() => melanger(paires), [paires])
  const [choixFr, setChoixFr] = useState(null)
  const [trouvees, setTrouvees] = useState([])
  const [message, setMessage] = useState('')

  function choisirEn(p) {
    if (!choixFr) return
    if (p.fr === choixFr.fr) {
      setTrouvees((tr) => [...tr, p.fr])
      setMessage(trouvees.length + 1 === paires.length ? t('defi.gagne') : t('defi.trouve'))
    } else {
      setMessage(t('defi.erreur'))
    }
    setChoixFr(null)
  }

  function rejouer() {
    setPartie((p) => p + 1)
    setTrouvees([])
    setChoixFr(null)
    setMessage('')
  }

  const base = 'w-full rounded-lg border-2 px-3 py-2 font-medium'
  const gagne = trouvees.length === paires.length

  return (
    <div>
      <h3 className="text-xl font-bold">🔤 {t('defi.titre')}</h3>
      <p className="mb-3">{t('defi.intro')}</p>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="mb-2 font-semibold">🇫🇷 {t('defi.francais')}</p>
          <ul className="space-y-2">
            {paires.map((p) => {
              const ok = trouvees.includes(p.fr)
              return (
                <li key={p.fr}>
                  <button
                    type="button"
                    lang="fr"
                    disabled={ok}
                    aria-pressed={choixFr?.fr === p.fr}
                    onClick={() => setChoixFr(p)}
                    className={`${base} ${
                      ok
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950'
                        : choixFr?.fr === p.fr
                          ? 'border-indigo-600 bg-indigo-100 dark:bg-indigo-900'
                          : 'border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {ok && '✅ '}
                    {p.fr}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
        <div>
          <p className="mb-2 font-semibold">🇬🇧 {t('defi.anglais')}</p>
          <ul className="space-y-2">
            {anglais.map((p) => {
              const ok = trouvees.includes(p.fr)
              return (
                <li key={p.fr}>
                  <button
                    type="button"
                    lang="en"
                    disabled={ok || !choixFr}
                    onClick={() => choisirEn(p)}
                    className={`${base} ${
                      ok ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950' : 'border-slate-300 dark:border-slate-600'
                    } disabled:opacity-70`}
                  >
                    {ok && '✅ '}
                    {p.en}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <p role="status" className="mt-3 min-h-6 font-semibold">
        {message}
      </p>
      {gagne && (
        <button type="button" onClick={rejouer} className="mt-2 rounded-lg bg-indigo-700 px-4 py-2 font-semibold text-white">
          {t('defi.rejouer')}
        </button>
      )}
    </div>
  )
}
