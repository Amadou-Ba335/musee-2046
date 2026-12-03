// Quiz bilingue « Inventions du futur ». Les questions sont dans src/data/quiz.js
// et le meilleur score est gardé dans le localStorage : aucune connexion nécessaire.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { QUESTIONS } from '../data/quiz'

function lireMeilleur() {
  try {
    return Number(localStorage.getItem('quiz-meilleur') || 0)
  } catch {
    return 0
  }
}

export default function Quiz({ compact = false }) {
  const { t, i18n } = useTranslation()
  const langue = i18n.language === 'en' ? 'en' : 'fr'
  const [index, setIndex] = useState(0)
  const [reponse, setReponse] = useState(null) // index du choix cliqué
  const [score, setScore] = useState(0)
  const [meilleur, setMeilleur] = useState(lireMeilleur)
  const fini = index >= QUESTIONS.length
  const total = QUESTIONS.length

  function choisir(i) {
    if (reponse !== null) return
    setReponse(i)
    if (i === QUESTIONS[index].bonne) setScore((s) => s + 1)
  }

  function suivante() {
    const n = index + 1
    if (n >= total && score > meilleur) {
      setMeilleur(score)
      try {
        localStorage.setItem('quiz-meilleur', String(score))
      } catch {
        /* ignore */
      }
    }
    setReponse(null)
    setIndex(n)
  }

  function rejouer() {
    setIndex(0)
    setScore(0)
    setReponse(null)
  }

  if (fini) {
    return (
      <div className="rounded-xl bg-indigo-50 p-6 text-center dark:bg-slate-800" role="status">
        <p className="text-sm font-semibold uppercase">{t('quiz.resultat')}</p>
        <p className="my-2 text-3xl font-bold">{t('quiz.score', { score, total })}</p>
        <p className="mb-4 text-sm">{t('quiz.meilleur', { score: Math.max(meilleur, score), total })}</p>
        <button type="button" onClick={rejouer} className="rounded-lg bg-indigo-700 px-4 py-2 font-semibold text-white">
          {t('quiz.rejouer')}
        </button>
      </div>
    )
  }

  const q = QUESTIONS[index]
  const bonneReponse = q.choix[langue][q.bonne]

  return (
    <div>
      <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
        {t('quiz.question', { n: index + 1, total })}
      </p>
      <h3 className="mb-4 text-xl font-bold">{q[langue]}</h3>
      <ul className="grid gap-2 sm:grid-cols-2">
        {q.choix[langue].map((c, i) => {
          let style = 'border-slate-300 hover:border-indigo-500 dark:border-slate-600'
          if (reponse !== null && i === q.bonne) style = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950'
          else if (reponse === i) style = 'border-red-600 bg-red-50 dark:bg-red-950'
          return (
            <li key={c}>
              <button
                type="button"
                onClick={() => choisir(i)}
                disabled={reponse !== null}
                className={`w-full rounded-lg border-2 px-4 py-3 text-left font-medium ${style}`}
              >
                {reponse !== null && i === q.bonne && <span aria-hidden="true">✅ </span>}
                {reponse === i && i !== q.bonne && <span aria-hidden="true">❌ </span>}
                {c}
              </button>
            </li>
          )
        })}
      </ul>
      {reponse !== null && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <p role="status" className="flex-1 font-semibold">
            {reponse === q.bonne ? `🎉 ${t('quiz.bravo')}` : t('quiz.rate', { r: bonneReponse })}
          </p>
          {!compact && (
            <Link to={`/inventions/${q.invention}`} className="underline">
              {t('quiz.voirFiche')}
            </Link>
          )}
          <button type="button" onClick={suivante} className="rounded-lg bg-indigo-700 px-4 py-2 font-semibold text-white" autoFocus>
            {t('quiz.suivante')} →
          </button>
        </div>
      )}
    </div>
  )
}
