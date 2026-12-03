// Fenêtre « Pause en famille » : propose le quiz ou le défi bilingue (100 % hors ligne).
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTraversee } from '../context/TraverseeContext'
import Quiz from './Quiz'
import DefiBilingue from './DefiBilingue'

export default function PauseFamille() {
  const { t } = useTranslation()
  const { pauseFamilleOuverte, fermerPauseFamille } = useTraversee()
  const [activite, setActivite] = useState(null) // null | 'quiz' | 'defi'
  const dialogue = useRef(null)

  // <dialog> natif : gère le focus et la touche Échap pour nous.
  useEffect(() => {
    const d = dialogue.current
    if (!d) return
    if (pauseFamilleOuverte && !d.open) {
      setActivite(null)
      d.showModal()
    }
    if (!pauseFamilleOuverte && d.open) d.close()
  }, [pauseFamilleOuverte])

  const carte =
    'w-full rounded-xl border-2 border-indigo-200 p-4 text-left hover:border-indigo-500 dark:border-slate-700 dark:hover:border-indigo-400'

  return (
    <dialog
      ref={dialogue}
      onClose={fermerPauseFamille}
      aria-labelledby="titre-pause"
      className="m-auto w-[min(42rem,calc(100%-2rem))] rounded-2xl bg-white p-0 text-slate-900 backdrop:bg-black/60 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="max-h-[85vh] overflow-y-auto p-6">
        <h2 id="titre-pause" className="mb-1 text-2xl font-bold">
          👨‍👩‍👧 {t('pause.titre')}
        </h2>
        <p className="mb-4">{t('pause.intro')}</p>

        {activite === null && (
          <div className="grid gap-3 sm:grid-cols-2">
            <button type="button" className={carte} onClick={() => setActivite('quiz')}>
              <span className="block text-lg font-bold">❓ {t('pause.quiz')}</span>
              <span className="text-sm">{t('pause.quizAide')}</span>
            </button>
            <button type="button" className={carte} onClick={() => setActivite('defi')}>
              <span className="block text-lg font-bold">🔤 {t('pause.defi')}</span>
              <span className="text-sm">{t('pause.defiAide')}</span>
            </button>
          </div>
        )}
        {activite === 'quiz' && <Quiz compact />}
        {activite === 'defi' && <DefiBilingue />}

        <button
          type="button"
          onClick={() => dialogue.current?.close()}
          className="mt-6 w-full rounded-lg bg-indigo-700 px-4 py-3 font-semibold text-white hover:bg-indigo-800"
        >
          {t('pause.fermer')}
        </button>
      </div>
    </dialog>
  )
}
