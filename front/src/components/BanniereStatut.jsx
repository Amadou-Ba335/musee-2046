// Bannière qui dit clairement d'où viennent les données et si on est connecté.
import { useTranslation } from 'react-i18next'
import { useMusee } from '../context/MuseeContext'
import { useReseau } from '../context/ReseauContext'
import { useTraversee } from '../context/TraverseeContext'

const STYLES = {
  ok: 'bg-emerald-50 text-emerald-900 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-100 dark:border-emerald-800',
  info: 'bg-sky-50 text-sky-900 border-sky-300 dark:bg-sky-950 dark:text-sky-100 dark:border-sky-800',
  alerte: 'bg-amber-50 text-amber-900 border-amber-300 dark:bg-amber-950 dark:text-amber-100 dark:border-amber-800',
}

export default function BanniereStatut() {
  const { t, i18n } = useTranslation()
  const { musee, chargement, reveil, recharger } = useMusee()
  const { enLigne, lent } = useReseau()
  const { reseauCoupe } = useTraversee()

  let style = 'info'
  let icone = '⏳'
  let message = t('statut.chargement')

  if (!chargement) {
    const date = musee.date
      ? new Date(musee.date).toLocaleString(i18n.language === 'en' ? 'en-GB' : 'fr-FR', {
          dateStyle: 'short',
          timeStyle: 'short',
        })
      : ''
    const sourceMsg =
      musee.source === 'serveur'
        ? t('statut.enLigne')
        : musee.source === 'cache'
          ? t('statut.cache', { date })
          : t('statut.integre')

    if (reseauCoupe) {
      style = 'info'
      icone = '🚇'
      message = t('statut.tunnel')
    } else if (!enLigne) {
      style = 'alerte'
      icone = '📴'
      message = musee.source === 'cache' ? sourceMsg : `${t('statut.horsLigne')} ${sourceMsg}`
    } else if (lent) {
      style = 'alerte'
      icone = '🐢'
      message = t('statut.lent')
    } else if (reveil && musee.source !== 'serveur') {
      style = 'info'
      icone = '⏳'
      message = t('statut.reveil')
    } else if (musee.source === 'serveur') {
      style = 'ok'
      icone = '🟢'
      message = sourceMsg
    } else {
      style = 'alerte'
      icone = '🟠'
      message = sourceMsg
    }
  }

  const peutReessayer = !chargement && !reveil && enLigne && !reseauCoupe && musee.source !== 'serveur'

  return (
    <div className={`border-b ${STYLES[style]}`}>
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2 text-sm">
        <span aria-hidden="true">{icone}</span>
        {/* role="status" : les lecteurs d'écran annoncent les changements */}
        <p role="status" className="flex-1">
          {message}
        </p>
        {peutReessayer && (
          <button
            type="button"
            onClick={recharger}
            className="rounded-md border border-current px-2 py-1 font-semibold"
          >
            {t('statut.reessayer')}
          </button>
        )}
      </div>
    </div>
  )
}
