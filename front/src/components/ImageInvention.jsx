// Affiche l'image d'une invention.
// 1. l'image envoyée dans Strapi (si elle existe)
// 2. sinon l'illustration intégrée : public/images/inventions/<slug>.svg
//    (gardée par le service worker → visible hors connexion)
// 3. sinon (image introuvable) l'emoji de l'invention.
import { useState } from 'react'

export default function ImageInvention({ invention, className = '' }) {
  const sources = [invention.image, `/images/inventions/${invention.slug}.svg`].filter(Boolean)
  const [essai, setEssai] = useState(0)

  if (essai >= sources.length) {
    return (
      <div className={`flex items-center justify-center bg-indigo-100 text-6xl dark:bg-slate-700 ${className}`} aria-hidden="true">
        {invention.emoji}
      </div>
    )
  }
  return (
    <img
      src={sources[essai]}
      alt="" // décorative : le titre de l'invention est juste à côté
      loading="lazy"
      onError={() => setEssai((e) => e + 1)}
      className={`object-cover ${className}`}
    />
  )
}
