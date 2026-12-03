'use strict';

const donnees = require('../data/musee.json');

// Rend les salles et inventions lisibles sans connexion (rôle "Public").
async function ouvrirLecturePublique(strapi) {
  const rolePublic = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });
  if (!rolePublic) return;

  const actions = [
    'api::salle.salle.find',
    'api::salle.salle.findOne',
    'api::invention.invention.find',
    'api::invention.invention.findOne',
  ];
  for (const action of actions) {
    const existe = await strapi
      .query('plugin::users-permissions.permission')
      .findOne({ where: { action, role: rolePublic.id } });
    if (!existe) {
      await strapi
        .query('plugin::users-permissions.permission')
        .create({ data: { action, role: rolePublic.id } });
    }
  }
}

// Remplit la base avec les données d'exemple (data/musee.json) si elle est vide.
async function remplirSiVide(strapi) {
  const nbSalles = await strapi.documents('api::salle.salle').count({});
  if (nbSalles > 0) return;

  strapi.log.info('[musée] Base vide : import des salles et inventions d\'exemple…');
  const idsSalles = {};
  for (const salle of donnees.salles) {
    const cree = await strapi.documents('api::salle.salle').create({
      data: salle,
      status: 'published',
    });
    idsSalles[salle.slug] = cree.documentId;
  }
  for (const invention of donnees.inventions) {
    await strapi.documents('api::invention.invention').create({
      data: { ...invention, salle: idsSalles[invention.salle] },
      status: 'published',
    });
  }
  strapi.log.info(`[musée] ${donnees.salles.length} salles et ${donnees.inventions.length} inventions importées.`);
}

module.exports = {
  register() {},

  async bootstrap({ strapi }) {
    await ouvrirLecturePublique(strapi);
    await remplirSiVide(strapi);
  },
};
