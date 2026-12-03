// Questions du quiz « Inventions du futur ». Stockées dans l'application :
// le quiz marche donc sans aucune connexion.
// "bonne" = position de la bonne réponse dans la liste (0 = première).
export const QUESTIONS = [
  {
    fr: 'En quelle année le premier smartphone tactile grand public est-il présenté ?',
    en: 'In which year was the first mainstream touchscreen smartphone unveiled?',
    choix: { fr: ['1997', '2007', '2017', '2027'], en: ['1997', '2007', '2017', '2027'] },
    bonne: 1,
    invention: 'smartphone-tactile',
  },
  {
    fr: 'Que permettent de faire les « ciseaux génétiques » CRISPR-Cas9 ?',
    en: 'What do CRISPR-Cas9 "genetic scissors" do?',
    choix: {
      fr: ['Couper les cheveux', "Modifier l'ADN", 'Réparer les ordinateurs', 'Découper des planètes'],
      en: ['Cut hair', 'Edit DNA', 'Fix computers', 'Slice planets'],
    },
    bonne: 1,
    invention: 'crispr',
  },
  {
    fr: "Qu'est-ce qu'un vaccin à ARN messager donne au corps ?",
    en: 'What does an mRNA vaccine give the body?',
    choix: {
      fr: ['Un virus vivant', 'Une « recette » pour se défendre', 'Des vitamines', 'Un antibiotique'],
      en: ['A live virus', 'A "recipe" to defend itself', 'Vitamins', 'An antibiotic'],
    },
    bonne: 1,
    invention: 'vaccins-arnm',
  },
  {
    fr: "Qu'a de spécial la fusée réutilisable de 2015 ?",
    en: 'What is special about the 2015 reusable rocket?',
    choix: {
      fr: ['Elle vole sans carburant', 'Son premier étage revient se poser', 'Elle va sur Mars en 1 jour', 'Elle est en bois'],
      en: ['It flies without fuel', 'Its first stage lands back', 'It reaches Mars in 1 day', 'It is made of wood'],
    },
    bonne: 1,
    invention: 'fusee-reutilisable',
  },
  {
    fr: "Quel savant avait prédit les ondes gravitationnelles 100 ans avant leur détection ?",
    en: 'Which scientist predicted gravitational waves 100 years before they were detected?',
    choix: { fr: ['Marie Curie', 'Isaac Newton', 'Albert Einstein', 'Ada Lovelace'], en: ['Marie Curie', 'Isaac Newton', 'Albert Einstein', 'Ada Lovelace'] },
    bonne: 2,
    invention: 'ondes-gravitationnelles',
  },
  {
    fr: "Comment a-t-on obtenu la première image d'un trou noir en 2019 ?",
    en: 'How was the first image of a black hole obtained in 2019?',
    choix: {
      fr: ['Avec un smartphone', 'En reliant des radiotélescopes du monde entier', 'En envoyant un astronaute', 'Par hasard'],
      en: ['With a smartphone', 'By linking radio telescopes worldwide', 'By sending an astronaut', 'By accident'],
    },
    bonne: 1,
    invention: 'image-trou-noir',
  },
  {
    fr: "Que devine l'IA AlphaFold ?",
    en: 'What does the AlphaFold AI predict?',
    choix: {
      fr: ['La météo', 'Le score des matchs', 'La forme 3D des protéines', 'Les numéros du loto'],
      en: ['The weather', 'Match scores', 'The 3D shape of proteins', 'Lottery numbers'],
    },
    bonne: 2,
    invention: 'alphafold',
  },
  {
    fr: "Dans notre salle d'anticipation, quelle invention imagine-t-on pour 2041 ?",
    en: 'In our Future Hall, which invention is imagined for 2041?',
    choix: {
      fr: ['La voiture volante', 'La première centrale à fusion', 'La téléportation', 'Le robot cuisinier'],
      en: ['The flying car', 'The first fusion power plant', 'Teleportation', 'The robot chef'],
    },
    bonne: 1,
    invention: 'fusion-commerciale',
  },
]

// Paires du défi bilingue (vocabulaire du musée et du voyage).
export const PAIRES = [
  { fr: 'pont', en: 'bridge' },
  { fr: 'découverte', en: 'discovery' },
  { fr: 'voyage', en: 'journey' },
  { fr: 'famille', en: 'family' },
  { fr: 'fusée', en: 'rocket' },
  { fr: 'musée', en: 'museum' },
  { fr: 'mer', en: 'sea' },
  { fr: 'étoile', en: 'star' },
]
