import { useTranslation } from 'react-i18next'
import Quiz from '../components/Quiz'
import DefiBilingue from '../components/DefiBilingue'

export default function PageQuiz() {
  const { t } = useTranslation()
  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <h1 className="mb-2 text-3xl font-extrabold">❓ {t('quiz.titre')}</h1>
        <p className="mb-6">{t('quiz.intro')}</p>
        <Quiz />
      </section>
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <DefiBilingue />
      </section>
    </div>
  )
}
