/*
  ===========================================================
  LE PROGRAMME DE CAP COMMUN
  ===========================================================
  C'est le SEUL fichier à modifier pour changer le programme.
  Les pages programme.html et index.html se remplissent toutes seules.

  Chaque thème ressemble à ceci :
    {
      id: "etat",                  ← un mot court, sans espace ni accent (sert au lien du sommaire)
      titre: "Le titre du thème",
      mesures: [ ...la liste des mesures... ]
    },

  Chaque mesure ressemble à ceci :
    { titre: "Le titre de la mesure" },
    { titre: "Le titre", detail: "Une phrase d'explication (facultatif)." },
    { titre: "Le titre", phare: true },   ← phare: true = affichée sur la page d'accueil

  Règles à respecter (sinon le programme ne s'affiche plus) :
    - le texte est toujours entre guillemets droits "comme ceci" ;
    - pour mettre des guillemets dans un texte, utilisez « » ;
    - une virgule après chaque } : elle est obligatoire entre deux éléments
      (une virgule en trop après le dernier ne gêne pas).
  Si le programme disparaît de la page après une modification, c'est presque toujours
  une virgule ou un guillemet oublié : la page affiche alors un message d'aide.

  Les numéros (1.1, 1.2…) sont calculés automatiquement dans l'ordre du fichier.
*/

const PROGRAMME = [
  {
    id: "etat",
    titre: "État, administration et dette",
    mesures: [
      { titre: "Réduire la bureaucratie et les effectifs de la fonction publique" },
      {
        titre: "Déployer des IA françaises dans l'administration",
        detail: "Pour augmenter la productivité des services publics, avec des recherches pour réduire leur consommation d'eau.",
      },
      {
        titre: "Ouvrir les métiers pénibles et en tension de la fonction publique aux étrangers en situation régulière",
        detail: "Les fonctions d'autorité restent réservées aux Français.",
      },
      { titre: "Réduire progressivement l'emprunt pour rembourser la dette" },
    ],
  },
  {
    id: "fiscalite",
    titre: "Fiscalité en deux temps",
    mesures: [
      {
        titre: "Court terme : une hausse temporaire des prélèvements",
        detail: "Plus forte pour les ménages aisés.",
      },
      { titre: "Long terme : une baisse ciblée des impôts des ménages modestes" },
      { titre: "Supprimer la surtaxe des grands groupes et la CVAE" },
      { titre: "Exonérer de charges chaque emploi d'ouvrier industriel créé", phare: true },
      {
        titre: "Trier les aides aux entreprises",
        detail: "Elles seront conditionnées à l'emploi et à l'investissement en France. Objectif : 5 à 10 milliards d'euros d'économies par an.",
      },
    ],
  },
  {
    id: "energie",
    titre: "Énergie et industrie",
    mesures: [
      { titre: "Poursuivre le programme de nouvelles centrales nucléaires" },
      { titre: "Une électricité décarbonée pour attirer les centres de données et l'IA" },
      { titre: "Aider les logements à remplacer le gaz par l'électrique" },
      { titre: "Défiscaliser les voitures électriques" },
    ],
  },
  {
    id: "travail",
    titre: "Travail, social et retraites",
    mesures: [
      { titre: "Indexer le SMIC sur l'inflation", detail: "Et le réexaminer chaque année." },
      { titre: "Alléger le Code du travail" },
      {
        titre: "Une immigration de travail contrôlée",
        detail: "Pour compenser le vieillissement de la population.",
      },
      { titre: "Baisser par paliers les allocations après 3 mois sans emploi" },
      {
        titre: "Porter la pension minimale à 85 % du SMIC net pour les carrières complètes",
        detail: "Financée par les retraités aisés : leur CSG est alignée sur celle des actifs, et l'abattement de 10 % est remplacé par un forfait.",
        phare: true,
      },
    ],
  },
  {
    id: "education",
    titre: "Éducation",
    mesures: [
      { titre: "Moins d'élèves par classe dès la sixième", phare: true },
      {
        titre: "Les cours le matin, des activités encadrées l'après-midi",
        detail: "Activités intellectuelles ou sportives.",
      },
      { titre: "Sensibiliser les élèves aux dangers de la guerre" },
      { titre: "Une réforme financée par la baisse du budget social" },
    ],
  },
  {
    id: "securite",
    titre: "Sécurité",
    mesures: [
      { titre: "Rendre les caméras-piétons obligatoires pour les policiers" },
      { titre: "Mettre des caméras de surveillance à la disposition des communes" },
    ],
  },
  {
    id: "climat",
    titre: "Climat et transports",
    mesures: [
      { titre: "Taxer fortement les vols intérieurs entre régions" },
      {
        titre: "Baisser le prix des billets de train",
        detail: "Pour que le train coûte moins cher que l'avion.",
        phare: true,
      },
    ],
  },
  {
    id: "international",
    titre: "International et défense",
    mesures: [
      {
        titre: "Renforcer l'aide à l'Ukraine",
        detail: "L'Ukraine se bat aussi pour la sécurité de l'Europe.",
      },
    ],
  },
];
