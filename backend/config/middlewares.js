// CORS : quels sites ont le droit de lire l'API.
// Variable CORS_ORIGINS, séparée par des virgules (ex. "https://musee-2046.vercel.app").
// Par défaut "*" : tout le monde (pratique en local et pour la démo).
module.exports = ({ env }) => {
  const origines = env('CORS_ORIGINS', '*')
  return [
    'strapi::logger',
    'strapi::errors',
    'strapi::security',
    {
      name: 'strapi::cors',
      config: {
        origin: origines === '*' ? '*' : origines.split(',').map((o) => o.trim()),
      },
    },
    'strapi::poweredBy',
    'strapi::query',
    'strapi::body',
    'strapi::session',
    'strapi::favicon',
    'strapi::public',
  ];
};
