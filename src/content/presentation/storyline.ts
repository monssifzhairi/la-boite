/**
 * Storyline du mode Présentation — 25 diapositives, 12 à 15 minutes.
 *
 * Répartition approuvée :
 *   1. Ouverture ......................... 2 diapositives (45 s)
 *   2. Ahmed Sefrioui et le roman ........ 2 diapositives (1 min)
 *   3. Contexte historique et culturel ... 2 diapositives (1 min)
 *   4. Les 12 chapitres .................. 12 diapositives (6 min)
 *   5. Chronologie ....................... 1 diapositive (45 s)
 *   6. Personnages et relations .......... 2 diapositives (1 min)
 *   7. Thèmes et analyse littéraire ...... 2 diapositives (1 min 30 s)
 *   8. Quiz de la classe ................. 1 diapositive (2 min)
 *   9. Conclusion ........................ 1 diapositive (45 s)
 *
 * Un fait n'entre ici que s'il est attesté par au moins deux sources
 * indépendantes concordantes (voir docs/PHASE-2-CONTENT-TRACE.md).
 * Aucune citation du roman n'est reproduite.
 */

import type { Deck, Partie, Slide } from "./types";

export const PARTIES: Partie[] = [
  { numero: 1, titre: "Ouverture", dureeCible: "45 s" },
  { numero: 2, titre: "L'auteur et le roman", dureeCible: "1 min" },
  { numero: 3, titre: "Contexte", dureeCible: "1 min" },
  { numero: 4, titre: "Les douze chapitres", dureeCible: "6 min" },
  { numero: 5, titre: "La chronologie", dureeCible: "45 s" },
  { numero: 6, titre: "Personnages et relations", dureeCible: "1 min" },
  { numero: 7, titre: "Thèmes et analyse", dureeCible: "1 min 30" },
  { numero: 8, titre: "Quiz de la classe", dureeCible: "2 min" },
  { numero: 9, titre: "Conclusion", dureeCible: "45 s" },
];

export const SLIDES: Slide[] = [
  /* ------------------------------------------------------------------ */
  /* 1. OUVERTURE                                                        */
  /* ------------------------------------------------------------------ */
  {
    id: "ouverture-titre",
    numero: 1,
    partie: "Ouverture",
    type: "seuil",
    variante: "ouverture",
    titre: "La Boîte à Merveilles",
    lignes: ["Ahmed Sefrioui", "1954", "Un enfant, une ville, une boîte"],
    note: {
      audience: "Le titre, l'auteur, l'année et une phrase d'accroche.",
      developpement:
        "Accueillir la classe et annoncer le sujet en une phrase : aujourd'hui, nous entrons dans un roman marocain de 1954, raconté par un enfant de six ans. Laisser un silence d'une seconde après l'annonce du titre : il pose le cadre.",
      transition: "Avant de parler du livre, commençons par l'objet qui lui donne son nom.",
      vigilance:
        "Ne pas commenter le roman avant la diapositive 2 : l'accroche doit rester une promesse, pas un résumé.",
      duree: "15 s",
    },
  },
  {
    id: "ouverture-objet",
    numero: 2,
    partie: "Ouverture",
    type: "contenu",
    titre: "Une boîte, des riens, un trésor",
    chapeau:
      "Le narrateur garde dans une boîte des objets sans valeur marchande. Pour lui, ce sont des merveilles.",
    points: [
      { texte: "Boules de verre, anneaux de cuivre, cadenas sans clef, boutons." },
      { texte: "Des objets ordinaires, ramassés au fil des jours." },
      { texte: "La boîte console l'enfant de sa solitude." },
      {
        texte: "Elle transforme le réel en monde imaginé : c'est déjà tout le roman.",
        interpretation: true,
      },
    ],
    ancrage: {
      nature: "fait",
      sources: ["S6", "S10"],
      reserve:
        "Liste des objets donnée par les analyses (S6) : seule l'édition imprimée permettrait de la citer exhaustivement.",
    },
    note: {
      audience: "Une liste d'objets ordinaires et la fonction de la boîte.",
      developpement:
        "Faire remarquer que rien, dans cette liste, ne coûte cher. La valeur vient du regard de l'enfant, pas des objets. C'est le point de départ de toute l'analyse : la boîte est moins un jouet qu'un refuge.",
      transition: "Reste une énigme : pourquoi un enfant de six ans a-t-il besoin d'un refuge ?",
      vigilance:
        "Présenter la liste comme celle qu'en donnent les analyses, non comme une citation du texte.",
      duree: "30 s",
    },
  },

  /* ------------------------------------------------------------------ */
  /* 2. L'AUTEUR ET LE ROMAN                                             */
  /* ------------------------------------------------------------------ */
  {
    id: "auteur",
    numero: 3,
    partie: "L'auteur et le roman",
    type: "contenu",
    titre: "Ahmed Sefrioui, enfant de Fès",
    chapeau: "Né à Fès en 1915, mort à Rabat en 2004, il a fait de sa ville natale un personnage.",
    points: [
      { texte: "Naissance à Fès en 1915, dans une famille berbère." },
      { texte: "Journaliste, puis conservateur de musée et haut fonctionnaire." },
      { texte: "Grand Prix littéraire du Maroc en 1949 pour Le Chapelet d'ambre." },
      { texte: "Écrivain de langue française, témoin du Maroc de son temps." },
    ],
    ancrage: { nature: "fait", sources: ["S11", "S12", "S13"] },
    note: {
      audience: "Quatre repères biographiques vérifiés.",
      developpement:
        "Insister sur un point : Sefrioui n'écrit pas de loin. Il connaît la médina, ses métiers, ses croyances. Cette proximité explique la précision des scènes du roman, du bain maure au souk des bijoutiers.",
      transition: "Voyons maintenant ce que raconte précisément son roman le plus célèbre.",
      vigilance:
        "Ne pas dire « premier roman marocain » sans nuance : le point est traité à la diapositive 4.",
      duree: "30 s",
    },
  },
  {
    id: "roman",
    numero: 4,
    partie: "L'auteur et le roman",
    type: "contenu",
    titre: "Un roman, un regard d'enfant",
    chapeau:
      "Écrit en 1952 et publié aux Éditions du Seuil en 1954, le roman compte douze chapitres.",
    points: [
      { texte: "Roman autobiographique, raconté à la première personne." },
      { texte: "Narrateur : Sidi Mohammed, six ans, qui n'est pas l'auteur." },
      { texte: "Une voix d'adulte se superpose parfois au souvenir." },
      { texte: "Douze chapitres, sans titres dans le texte." },
      { texte: "Longtemps présenté comme le premier roman marocain de langue française.", interpretation: true },
    ],
    ancrage: {
      nature: "fait",
      sources: ["S2", "S6", "S17"],
      reserve:
        "L'antériorité est aujourd'hui discutée : Mosaïques ternies d'Abdelkader Chatt paraît en 1932 (D4).",
    },
    note: {
      audience: "Les caractéristiques objectives de l'œuvre.",
      developpement:
        "Souligner la distinction essentielle pour l'examen : l'auteur est un adulte qui écrit ; le narrateur est un enfant qui vit. Le roman joue sans cesse entre les deux regards. Préciser aussi que les chapitres ne portent pas de titres : ceux que l'on trouve dans les fiches sont des titres d'éditeurs.",
      transition: "Pour comprendre ce regard, il faut connaître la maison et la ville qui l'entourent.",
      vigilance:
        "La mention « premier roman » doit être nuancée oralement, comme sur la diapositive : c'est le point D4.",
      duree: "30 s",
    },
  },

  /* ------------------------------------------------------------------ */
  /* 3. CONTEXTE                                                         */
  /* ------------------------------------------------------------------ */
  {
    id: "contexte-historique",
    numero: 5,
    partie: "Contexte",
    type: "contenu",
    titre: "Le Maroc du Protectorat",
    chapeau:
      "Le roman paraît en 1954, sous le Protectorat français (1912-1956), mais il ne raconte pas la politique.",
    points: [
      { texte: "Protectorat français au Maroc : 1912 à 1956." },
      { texte: "La vie quotidienne reste structurée par la famille et le voisinage." },
      { texte: "Les grands événements politiques restent en arrière-plan." },
      { texte: "Le roman choisit la chronique familiale, non le récit historique." },
    ],
    ancrage: {
      nature: "fait",
      sources: ["S6", "S10"],
      reserve: "Contexte général : aucune source ne date précisément le récit.",
    },
    note: {
      audience: "Un cadre historique sobre, réduit à l'essentiel.",
      developpement:
        "Expliquer en une phrase ce qu'est le Protectorat, sans entrer dans le détail. Puis renverser la perspective : le roman ne parle presque pas de politique. Ce silence est un choix littéraire, pas un oubli.",
      transition: "Ce que le roman montre, en revanche, c'est une ville et une maison.",
      vigilance:
        "Ne pas dater l'action du roman sans réserve : la chronologie interne ne coïncide pas avec une date historique unique.",
      duree: "30 s",
    },
  },
  {
    id: "contexte-fes",
    numero: 6,
    partie: "Contexte",
    type: "contenu",
    titre: "Dar Chouafa, une maison à étages",
    chapeau:
      "Presque toute l'action se déroule dans une maison de la médina de Fès, où cohabitent plusieurs familles.",
    points: [
      { texte: "Rez-de-chaussée : Lalla Kenza, la voyante." },
      { texte: "Premier étage : Driss El Aouad, Rahma et leur fille Zineb." },
      { texte: "Deuxième étage : les parents de Sidi Mohammed et Fatma Bziouya." },
      { texte: "La cour, l'escalier et le seuil sont des lieux de vie commune." },
      { texte: "Dehors : le msid, le bain maure, les souks, les sanctuaires.", interpretation: true },
    ],
    ancrage: {
      nature: "fait",
      sources: ["S2", "S4"],
      reserve:
        "L'organisation des étages est décrite par S2 ; le rôle narratif des espaces relève de l'interprétation.",
    },
    note: {
      audience: "Le plan de la maison et ses habitants.",
      developpement:
        "Faire visualiser la maison : une voyante en bas, une famille au premier, la famille du narrateur au deuxième. Tout le monde entend tout. Cette promiscuité explique les disputes, les rumeurs et la solidarité du roman.",
      transition: "Dans cette maison, chaque locataire devient un personnage du récit de Sidi Mohammed.",
      vigilance:
        "La maison est aussi appelée « Dar Chouafa » du nom de la voyante : ne pas confondre le lieu et la personne.",
      duree: "30 s",
    },
  },

  /* ------------------------------------------------------------------ */
  /* 4. LES DOUZE CHAPITRES                                              */
  /* ------------------------------------------------------------------ */
  {
    id: "chapitre-1",
    numero: 7,
    partie: "Les douze chapitres",
    type: "chapitre",
    titre: "Chapitre I — Une maison, un enfant seul",
    chapitre: 1,
    sousTitre: "Dar Chouafa et la naissance d'un refuge",
    chapeau: "Le livre s'ouvre sur la solitude d'un enfant et sur les habitants d'une maison.",
    evenements: [
      "Sidi Mohammed, six ans, vit au deuxième étage de Dar Chouafa avec ses parents.",
      "Il se sent seul et passe du temps avec les objets de sa boîte.",
      "Après le bain maure, Lalla Zoubida et Rahma se disputent.",
      "Le msid et le fqih font leur apparition dans son quotidien.",
    ],
    personnages: ["Sidi Mohammed", "Lalla Zoubida", "Maâlem Abdeslam", "Rahma", "Lalla Kenza"],
    portee:
      "Le chapitre installe le point de vue : tout sera vu par un enfant qui comprend mal ce qu'il observe.",
    ancrage: { nature: "fait", sources: ["S2", "S4"] },
    note: {
      audience: "Le décor, la solitude, la boîte et la première dispute.",
      developpement:
        "Raconter la scène d'ouverture comme une entrée dans la maison. Ne pas révéler la ruine du père : elle n'arrive qu'au chapitre IX et le suspens fait partie du récit.",
      transition: "Très vite, la maladie de la mère va sortir l'enfant de cette maison.",
      vigilance: "Ne pas attribuer de titre au chapitre : « Une maison, un enfant seul » est un titre de notre présentation.",
      duree: "30 s",
    },
  },
  {
    id: "chapitre-2",
    numero: 8,
    partie: "Les douze chapitres",
    type: "chapitre",
    titre: "Chapitre II — Sortir, prier, être griffé",
    chapitre: 2,
    sousTitre: "Sidi Boughaleb et le chat",
    chapeau: "Une visite au sanctuaire tourne à l'incident.",
    evenements: [
      "La mère est souffrante ; Lalla Aïcha vient lui rendre visite.",
      "Elle l'emmène au sanctuaire de Sidi Ali Boughaleb.",
      "Un chat griffe l'enfant et trouble le recueillement.",
      "Rahma offre à l'enfant un cabochon de verre, qui rejoint sa boîte.",
    ],
    personnages: ["Sidi Mohammed", "Lalla Zoubida", "Lalla Aïcha", "Rahma"],
    portee:
      "La foi populaire et la guérison par le sanctuaire structurent la vie du quartier.",
    ancrage: { nature: "fait", sources: ["S2", "S4"] },
    note: {
      audience: "Une visite pieuse, un chat, un cadeau.",
      developpement:
        "Faire remarquer le contraste : on vient chercher l'apaisement, et c'est une griffure qui marque l'enfant. Le cabochon offert par Rahma montre aussi que les liens de voisinage se réparent par de petits gestes.",
      transition: "Un objet nouveau entre dans la boîte ; un autre objet va bouleverser la maison.",
      vigilance: "Ne pas confondre ce sanctuaire avec celui qui sera évoqué plus tard.",
      duree: "30 s",
    },
  },
  {
    id: "chapitre-3",
    numero: 9,
    partie: "Les douze chapitres",
    type: "chapitre",
    titre: "Chapitre III — La lampe et l'enfant perdue",
    chapitre: 3,
    sousTitre: "La peur, puis le repas des pauvres",
    chapeau: "La disparition de Zineb fait basculer la maisonnée, avant un dénouement heureux.",
    evenements: [
      "Le père achète une lampe à pétrole, comme celle de la voisine.",
      "Zineb disparaît : la rumeur se répand dans le quartier.",
      "L'enfant est retrouvée dans la maison des Idrissides.",
      "Rahma organise un repas pour les mendiants en remerciement.",
    ],
    personnages: ["Rahma", "Zineb", "Fatma Bziouya", "Lalla Zoubida", "Sidi Mohammed"],
    portee:
      "La solidarité du voisinage se manifeste dans l'épreuve, au-delà des disputes.",
    ancrage: { nature: "fait", sources: ["S2", "S4"] },
    note: {
      audience: "Une disparition, une retrouvaille, une action de grâces.",
      developpement:
        "Montrer le mécanisme du quartier : une peur individuelle devient une affaire collective, puis un geste de générosité. C'est une des scènes qui font du roman une chronique de vie communautaire.",
      transition: "L'attention quitte un moment Dar Chouafa : nous partons chez Lalla Aïcha.",
      vigilance:
        "La cause exacte de la disparition n'est pas développée par les sources : ne pas l'inventer.",
      duree: "30 s",
    },
  },
  {
    id: "chapitre-4",
    numero: 10,
    partie: "Les douze chapitres",
    type: "chapitre",
    titre: "Chapitre IV — Les malheurs des autres",
    chapitre: 4,
    sousTitre: "Lalla Aïcha, Moulay Larbi et l'associé",
    chapeau: "Chez Lalla Aïcha, la conversation révèle une trahison qui pèsera sur la suite.",
    evenements: [
      "Lalla Zoubida et son fils rendent visite à Lalla Aïcha.",
      "Moulay Larbi a été trompé par son associé Abdelkader.",
      "Le récit de ce malheur circule parmi les femmes du quartier.",
      "Les histoires d'Abdellah l'épicier enchantent l'enfant.",
    ],
    personnages: ["Lalla Aïcha", "Moulay Larbi", "Lalla Zoubida", "Sidi Mohammed", "Abdellah"],
    portee:
      "La parole des femmes est le principal vecteur d'information du roman.",
    ancrage: { nature: "fait", sources: ["S2", "S4"] },
    note: {
      audience: "Une visite, une trahison, des histoires racontées.",
      developpement:
        "Insister sur le rôle de la parole : ici, tout se sait parce que tout se raconte. C'est aussi une caractéristique du style du roman, fondé sur l'oralité du quartier.",
      transition: "Ce malheur des autres va s'installer dans la maison, jusqu'à toucher un homme respecté.",
      vigilance:
        "Ne pas confondre Abdelkader (l'associé) et Moulay Larbi (le mari de Lalla Aïcha).",
      duree: "30 s",
    },
  },
  {
    id: "chapitre-5",
    numero: 11,
    partie: "Les douze chapitres",
    type: "chapitre",
    titre: "Chapitre V — La mort du coiffeur",
    chapitre: 5,
    sousTitre: "Une scène qui hante l'enfant",
    chapeau: "La mort d'un homme du quartier marque durablement l'imagination de l'enfant.",
    evenements: [
      "Les malheurs de Lalla Aïcha continuent d'occuper les conversations.",
      "Le coiffeur Sidi Mohammed Ben Tahar meurt.",
      "L'enfant assiste à la scène et en garde des cauchemars.",
      "Une chaînette offerte par sa mère est volée par le chat de Zineb.",
    ],
    personnages: ["Sidi Mohammed", "Lalla Zoubida", "Zineb", "Lalla Aïcha"],
    portee:
      "Le roman ne cache rien à l'enfant : la mort entre dans son imaginaire et nourrit ses terreurs.",
    ancrage: {
      nature: "fait",
      sources: ["S2", "S4"],
      reserve:
        "L'épisode de la chaînette est rattaché au chapitre V par S4 et au chapitre VI par d'autres fiches (D2) : le fait est certain, sa place exacte reste discutée.",
    },
    note: {
      audience: "La mort d'un homme du quartier et la terreur de l'enfant.",
      developpement:
        "Montrer que le récit ne craint pas les scènes dures. La mort du coiffeur n'est pas un détail : elle explique les cauchemars et la peur qui accompagneront l'enfant. Mentionner la chaînette comme un exemple de deuil enfantin.",
      transition: "Avant la fête, la maison se met à préparer un grand jour.",
      vigilance:
        "Signaler la réserve D2 sans la transformer en certitude : le fait est attesté, son emplacement précis ne l'est pas.",
      duree: "30 s",
    },
  },
  {
    id: "chapitre-6",
    numero: 12,
    partie: "Les douze chapitres",
    type: "chapitre",
    titre: "Chapitre VI — Les préparatifs d'Achoura",
    chapitre: 6,
    sousTitre: "Le msid, la Kissaria et le gilet neuf",
    chapeau: "La fête se prépare, et l'enfant découvre l'excitation des grands jours.",
    evenements: [
      "Le fqih organise les préparatifs d'Achoura avec ses élèves.",
      "L'enfant est chargé d'une responsabilité dans le msid.",
      "Sa mère lui achète un gilet neuf à la Kissaria.",
      "Rahma raconte l'histoire de Lalla Khadija et de l'oncle Othman.",
    ],
    personnages: ["Sidi Mohammed", "Le fqih", "Lalla Zoubida", "Rahma", "Lalla Khadija"],
    portee:
      "Achoura est un moment collectif : il soude la communauté et récompense l'enfant.",
    ancrage: { nature: "fait", sources: ["S2", "S4"] },
    note: {
      audience: "Une fête qui se prépare, un gilet, une histoire racontée.",
      developpement:
        "Expliquer brièvement Achoura pour la classe : une fête religieuse et populaire, marquée par les tambours et les chants. L'enfant y trouve une place, ce qui tranche avec sa solitude habituelle.",
      transition: "Les préparatifs terminés, la fête peut commencer.",
      vigilance:
        "L'histoire de Lalla Khadija est rapportée par un personnage : ne pas la présenter comme un fait du récit principal.",
      duree: "30 s",
    },
  },
  {
    id: "chapitre-7",
    numero: 13,
    partie: "Les douze chapitres",
    type: "chapitre",
    titre: "Chapitre VII — Le jour d'Achoura",
    chapitre: 7,
    sousTitre: "Tambours, trompette et habits neufs",
    chapeau: "Le grand jour arrive : la fête envahit la maison, le msid et les rues.",
    evenements: [
      "Les festivités commencent dès la veille, avec tambours et trompette.",
      "Le père offre des jouets à son fils et l'emmène chez le coiffeur.",
      "L'enfant revêt ses vêtements neufs pour la fête.",
      "Les chants et les réjouissances gagnent tout le quartier.",
    ],
    personnages: ["Sidi Mohammed", "Maâlem Abdeslam", "Le fqih", "Lalla Zoubida"],
    portee:
      "L'apogée du bonheur collectif : le récit place la fête juste avant l'épreuve.",
    ancrage: { nature: "fait", sources: ["S2", "S4"] },
    note: {
      audience: "Le point culminant des réjouissances.",
      developpement:
        "Faire sentir le contraste de construction : la joie d'Achoura occupe tout un chapitre, puis le récit bascule. Annoncer ce basculement prépare la classe à la difficulté qui vient.",
      transition: "Les jours suivants, la vie reprend — et se dérègle.",
      vigilance: "Le coiffeur qui coupe les cheveux ici n'est pas celui qui meurt au chapitre V : le préciser oralement.",
      duree: "30 s",
    },
  },
  {
    id: "chapitre-8",
    numero: 14,
    partie: "Les douze chapitres",
    type: "chapitre",
    titre: "Chapitre VIII — Les bracelets et la bagarre",
    chapitre: 8,
    sousTitre: "Le souk des bijoutiers",
    chapeau:
      "Une sortie familiale au souk tourne au conflit : l'argent, la honte et la superstition se mêlent.",
    evenements: [
      "Le père emmène sa famille au souk des bijoutiers.",
      "Une bagarre éclate avec un dellal : le père a le visage ensanglanté.",
      "Lalla Zoubida refuse les bracelets, qu'elle croit maléfiques.",
      "L'enfant tombe malade ; un remariage est annoncé.",
    ],
    personnages: ["Maâlem Abdeslam", "Lalla Zoubida", "Sidi Mohammed", "Fatma Bziouya", "Lalla Aïcha"],
    portee:
      "La superstition et la rumeur aggravent une situation déjà fragile.",
    ancrage: {
      nature: "fait",
      sources: ["S2", "S4"],
      reserve: "D1 : le chapitre de l'incident est le VIII selon S2, S4 et S5 concordants.",
    },
    note: {
      audience: "Un achat qui tourne mal et une peur superstitieuse.",
      developpement:
        "Raconter la scène comme un nœud : c'est ici que le destin de la famille se brise. Insister sur la croyance de la mère : les bracelets, selon elle, porteront malheur. Ce geste de refus coûte cher.",
      transition: "Le mal est fait, et la maison va en payer le prix.",
      vigilance: "Ne pas décrire le dellal autrement que comme un intermédiaire du souk : c'est son rôle attesté.",
      duree: "30 s",
    },
  },
  {
    id: "chapitre-9",
    numero: 15,
    partie: "Les douze chapitres",
    type: "chapitre",
    titre: "Chapitre IX — La ruine et le départ",
    chapitre: 9,
    sousTitre: "Le capital perdu",
    chapeau: "L'épreuve centrale du roman : le père perd son capital et doit quitter Fès.",
    evenements: [
      "Le père a perdu tout son capital.",
      "Les bracelets sont vendus.",
      "Il part travailler aux environs de Fès.",
      "Sa mère et son fils consultent le voyant Sidi El Arafi.",
    ],
    personnages: ["Maâlem Abdeslam", "Lalla Zoubida", "Sidi Mohammed", "Sidi El Arafi"],
    portee:
      "Élément perturbateur du récit : l'absence du père réorganise toute la vie familiale.",
    ancrage: { nature: "fait", sources: ["S2", "S4"] },
    note: {
      audience: "La perte, la vente, le départ.",
      developpement:
        "Marquer une pause : nous sommes au cœur du roman. La ruine n'est pas racontée comme un drame spectaculaire, mais comme une série de conséquences matérielles : on vend, on part, on consulte.",
      transition: "Seule, la mère cherche des réponses auprès de ceux qui prédisent l'avenir.",
      vigilance:
        "Ne pas préciser la nature exacte de l'activité du père pendant son absence : les sources ne s'accordent pas sur ce point.",
      duree: "30 s",
    },
  },
  {
    id: "chapitre-10",
    numero: 16,
    partie: "Les douze chapitres",
    type: "chapitre",
    titre: "Chapitre X — Chez le voyant aveugle",
    chapitre: 10,
    sousTitre: "Le panier de Sidi El Arafi",
    chapeau: "La consultation chez le voyant rapproche deux objets : un panier et une boîte.",
    evenements: [
      "La mère se rend avec son fils chez Sidi El Arafi.",
      "L'enfant observe le panier du voyant, qui lui rappelle sa boîte.",
      "Un messager du père apporte de l'argent et des provisions.",
      "La maison retrouve un peu de joie.",
    ],
    personnages: ["Sidi El Arafi", "Lalla Zoubida", "Sidi Mohammed"],
    portee:
      "Le panier du voyant fait écho à la boîte de l'enfant : deux façons de donner du sens au monde.",
    ancrage: {
      nature: "fait",
      sources: ["S2", "S4"],
      reserve: "Le rapprochement entre le panier et la boîte relève de l'interprétation.",
    },
    note: {
      audience: "Une consultation, un panier, une nouvelle rassurante.",
      developpement:
        "Souligner la symétrie : le voyant garde ses objets dans un panier, l'enfant dans une boîte. Deux mondes se répondent. Puis le messager apporte la preuve que le père n'a pas disparu.",
      transition: "Pendant ce temps, chez Lalla Aïcha, une autre histoire se noue.",
      vigilance: "Présenter le rapprochement panier/boîte comme une lecture, pas comme un fait du texte.",
      duree: "30 s",
    },
  },
  {
    id: "chapitre-11",
    numero: 17,
    partie: "Les douze chapitres",
    type: "chapitre",
    titre: "Chapitre XI — L'entremetteuse",
    chapitre: 11,
    sousTitre: "Salama, le mariage et le divorce",
    chapeau: "La rumeur du mariage de Moulay Larbi circule, puis se dénoue.",
    evenements: [
      "Salama, l'entremetteuse, rend visite chez Lalla Aïcha.",
      "Elle évoque le mariage de Moulay Larbi.",
      "Les tensions du couple occupent les conversations.",
      "Zhor confirme la séparation.",
    ],
    personnages: ["Salama", "Lalla Aïcha", "Moulay Larbi", "Zhor", "Lalla Zoubida"],
    portee:
      "Le mariage et l'entremise sont des rouages de la vie sociale, dont les femmes sont les actrices.",
    ancrage: {
      nature: "fait",
      sources: ["S2", "S4"],
      reserve: "D10 : les sources divergent sur qui annonce la nouvelle du divorce.",
    },
    note: {
      audience: "Une entremetteuse, un mariage, une séparation.",
      developpement:
        "Expliquer le rôle de l'entremetteuse, personnage social important au Maroc traditionnel. Faire remarquer que cette intrigue secondaire fait écho au mariage et à la famille, thèmes centraux du roman.",
      transition: "Il reste une question : le père va-t-il revenir ?",
      vigilance:
        "Ne pas attribuer nominativement l'annonce du divorce sans réserve (D10) : dire « la nouvelle circule ».",
      duree: "30 s",
    },
  },
  {
    id: "chapitre-12",
    numero: 18,
    partie: "Les douze chapitres",
    type: "chapitre",
    titre: "Chapitre XII — La boîte rouverte",
    chapitre: 12,
    sousTitre: "Le retour du père",
    chapeau: "Le roman se referme sur un retour et sur un geste : l'enfant rouvre sa boîte.",
    evenements: [
      "Maâlem Abdeslam revient à Dar Chouafa.",
      "L'enfant raconte à son père tout ce qui s'est passé pendant son absence.",
      "On apprend la séparation de Moulay Larbi.",
      "Sidi Mohammed reprend sa boîte et retrouve son monde imaginaire.",
    ],
    personnages: ["Maâlem Abdeslam", "Sidi Mohammed", "Lalla Zoubida", "Driss El Aouad"],
    portee:
      "Le récit se referme comme il s'est ouvert : sur la boîte, signe que l'enfant n'a pas changé de refuge.",
    ancrage: { nature: "fait", sources: ["S2", "S4"] },
    note: {
      audience: "Le retour, le récit fait au père, la boîte rouverte.",
      developpement:
        "Terminer le parcours des chapitres sur ce geste. Tout le roman est contenu entre une boîte qu'on ouvre sans cesse et un bonheur qu'on n'a jamais vraiment : la fin ne résout pas la solitude, elle la consacre.",
      transition: "Reprenons maintenant les événements dans l'ordre, pour y voir clair.",
      vigilance:
        "Ne pas dire que la famille retrouve la prospérité : les sources ne le précisent pas.",
      duree: "30 s",
    },
  },

  /* ------------------------------------------------------------------ */
  /* 5. CHRONOLOGIE                                                      */
  /* ------------------------------------------------------------------ */
  {
    id: "chronologie",
    numero: 19,
    partie: "La chronologie",
    type: "contenu",
    titre: "Neuf mois, trois saisons",
    chapeau:
      "Le récit suit l'ordre du temps vécu : de l'hiver de la solitude au retour du père.",
    points: [
      { texte: "Situation initiale : la solitude et la vie de Dar Chouafa." },
      { texte: "Élément perturbateur : la ruine du père et son départ." },
      { texte: "Péripéties : la maladie, la découverte de la boîte partie prenante de la vie de l'enfant, les nouvelles du père et les intrigues du quartier.", interpretation: true },
      { texte: "Dénouement : le retour du père et la boîte rouverte." },
      { texte: "Durée : environ neuf mois, sur trois saisons (hiver, printemps, été).", interpretation: true },
    ],
    ancrage: {
      nature: "analyse",
      sources: ["S2", "S6"],
      reserve:
        "D5 : le découpage saisonnier est un cadre proposé par les analyses, non une indication de l'auteur.",
    },
    note: {
      audience: "Le schéma narratif en cinq temps.",
      developpement:
        "Utiliser le schéma narratif comme outil d'examen : situation initiale, élément perturbateur, péripéties, dénouement, situation finale. Faire repérer aux élèves que la chronologie du roman est linéaire, sans retours en arrière.",
      transition: "Ce temps est porté par des personnages, qu'il faut maintenant présenter.",
      vigilance:
        "Présenter le découpage en trois saisons comme une hypothèse de lecture : c'est le point D5.",
      duree: "45 s",
    },
  },

  /* ------------------------------------------------------------------ */
  /* 6. PERSONNAGES                                                      */
  /* ------------------------------------------------------------------ */
  {
    id: "personnages-principaux",
    numero: 20,
    partie: "Personnages et relations",
    type: "contenu",
    titre: "Un enfant, deux parents",
    chapeau: "Trois personnages portent l'essentiel du récit.",
    points: [
      { texte: "Sidi Mohammed : six ans, narrateur, solitaire et rêveur." },
      { texte: "Lalla Zoubida : la mère, inquiète, superstitieuse, femme de parole." },
      { texte: "Maâlem Abdeslam : le père, tisserand, artisan respecté, puis ruiné." },
      { texte: "L'enfant grandit au contact de l'épreuve familiale.", interpretation: true },
    ],
    ancrage: { nature: "fait", sources: ["S2", "S6"] },
    note: {
      audience: "Les trois rôles centraux.",
      developpement:
        "Insister sur le métier du père : tisserand, artisan. Ce détail ancre la famille dans la vie économique de la médina. La mère, elle, agit par la parole et la croyance.",
      transition: "Autour de cette famille gravite tout un quartier.",
      vigilance:
        "Éviter de réduire Lalla Zoubida à la superstition : c'est une femme qui décide et qui parle.",
      duree: "30 s",
    },
  },
  {
    id: "personnages-secondaires",
    numero: 21,
    partie: "Personnages et relations",
    type: "contenu",
    titre: "Le quartier, un second cercle",
    chapeau: "Voisins, amie et maître d'école forment le réseau du roman.",
    points: [
      { texte: "Lalla Kenza : la voyante du rez-de-chaussée." },
      { texte: "Driss El Aouad, Rahma et Zineb : la famille du premier étage." },
      { texte: "Fatma Bziouya et Allal : les voisins du deuxième étage." },
      { texte: "Lalla Aïcha : l'amie et ancienne voisine de la mère." },
      { texte: "Le fqih : le maître du msid, sévère et craint." },
    ],
    ancrage: { nature: "fait", sources: ["S2", "S4"] },
    note: {
      audience: "Les personnages de la maison et du voisinage.",
      developpement:
        "Faire remarquer qu'il n'y a pas de « méchants » dans ce roman : les tensions naissent de la promiscuité et des rumeurs. Chaque personnage a une fonction dans la vie commune.",
      transition: "Ce réseau donne au roman ses thèmes principaux.",
      vigilance:
        "Ne pas confondre Lalla Aïcha (amie) et Lalla Khadija (personnage d'une histoire racontée).",
      duree: "30 s",
    },
  },

  /* ------------------------------------------------------------------ */
  /* 7. THÈMES ET ANALYSE                                                */
  /* ------------------------------------------------------------------ */
  {
    id: "themes",
    numero: 22,
    partie: "Thèmes et analyse",
    type: "contenu",
    titre: "Quatre thèmes pour lire le roman",
    chapeau: "Les thèmes se répondent : la solitude est le moteur de tout le récit.",
    points: [
      { texte: "La solitude : le narrateur se sent seul, même entouré." },
      { texte: "L'imaginaire contre le réel : la boîte comme passage entre les deux.", interpretation: true },
      { texte: "La famille et le voisinage : solidarité et tensions." },
      { texte: "La foi populaire : sanctuaires, voyance, superstitions." },
      { texte: "Le passage à l'âge adulte : regarder le monde sans le comprendre.", interpretation: true },
    ],
    ancrage: {
      nature: "analyse",
      sources: ["S6", "S10"],
      reserve: "Thèmes proposés par les analyses littéraires, non nommés par l'auteur.",
    },
    note: {
      audience: "Quatre ou cinq thèmes reliés entre eux.",
      developpement:
        "Montrer que ces thèmes ne sont pas une liste : la solitude explique la boîte, la boîte explique l'imaginaire, l'imaginaire protège de la dureté du monde. C'est un fil unique.",
      transition: "Ce fil passe par quelques objets et quelques voix.",
      vigilance: "Présenter les thèmes comme des propositions de lecture, pas comme des étiquettes définitives.",
      duree: "45 s",
    },
  },
  {
    id: "analyse",
    numero: 23,
    partie: "Thèmes et analyse",
    type: "contenu",
    titre: "La voix, le temps, les objets",
    chapeau: "Trois entrées d'analyse : qui raconte, quand, et par quels symboles.",
    points: [
      { texte: "Focalisation interne : tout passe par le regard de l'enfant." },
      { texte: "Récit rétrospectif : un adulte se souvient de son enfance.", interpretation: true },
      { texte: "La boîte : mémoire, refuge, monde imaginaire.", interpretation: true },
      { texte: "La lampe à pétrole : le progrès qui entre dans la maison.", interpretation: true },
      { texte: "Les bracelets : la superstition qui scelle le malheur.", interpretation: true },
      { texte: "Style : phrases simples, oralité, mots arabes expliqués." },
    ],
    ancrage: {
      nature: "analyse",
      sources: ["S2", "S6", "S10"],
      reserve: "Analyse personnelle fondée sur les sources ; aucune citation n'est reproduite.",
    },
    note: {
      audience: "Focalisation, récit rétrospectif, symboles et style.",
      developpement:
        "Conclure l'analyse sur l'idée de point de vue : le roman ne dit jamais tout, parce que l'enfant ne comprend pas tout. Le lecteur, lui, comprend plus que le narrateur — c'est ce décalage qui rend le livre touchant.",
      transition: "Pour finir, vérifions ensemble ce que la classe a retenu.",
      vigilance:
        "Rester explicite sur ce qui est fait (focalisation, temps verbal) et ce qui est interprétation (valeur symbolique des objets).",
      duree: "45 s",
    },
  },

  /* ------------------------------------------------------------------ */
  /* 8. QUIZ                                                             */
  /* ------------------------------------------------------------------ */
  {
    id: "quiz",
    numero: 24,
    partie: "Quiz de la classe",
    type: "quiz",
    titre: "Huit questions pour la classe",
    chapeau:
      "Une question à la fois. La réponse n'apparaît qu'après validation, pour laisser le temps de réfléchir.",
    note: {
      audience: "Le lancement du quiz de révision.",
      developpement:
        "Annoncer les règles : on lit la question, la classe répond à voix haute ou en levant la main, puis on révèle la réponse. Huit questions, environ quinze secondes chacune. Ne pas transformer l'exercice en compétition : l'objectif est de réactiver les acquis.",
      transition: "Après ce détour, revenons au livre et à ce qu'il nous laisse.",
      vigilance:
        "Ne jamais révéler la réponse avant le clic : c'est la règle du quiz, et elle doit être tenue devant la classe.",
      duree: "2 min",
    },
  },

  /* ------------------------------------------------------------------ */
  /* 9. CONCLUSION                                                       */
  /* ------------------------------------------------------------------ */
  {
    id: "conclusion",
    numero: 25,
    partie: "Conclusion",
    type: "seuil",
    variante: "conclusion",
    titre: "Une boîte qu'on ne referme jamais",
    lignes: [
      "Un enfant de six ans, une ville, neuf mois.",
      "La boîte ne remplace pas le monde : elle apprend à le supporter.",
      "La Boîte à Merveilles, roman d'Ahmed Sefrioui, 1954.",
    ],
    note: {
      audience: "Trois lignes de clôture.",
      developpement:
        "Terminer sur l'idée que la littérature peut tenir dans un objet très modeste. Rappeler que le roman est au programme : les élèves le retrouveront à l'examen régional. Laisser la dernière phrase dans le silence, sans commentaire.",
      transition: "Merci. Les questions sont bienvenues.",
      vigilance:
        "Ne pas réciter une citation pour finir : la dernière phrase doit être la nôtre, pas celle de l'auteur.",
      duree: "45 s",
    },
  },
];

export const DECK: Deck = {
  titre: "La Boîte à Merveilles",
  sousTitre: "Ahmed Sefrioui · 1954 · Présentation de classe",
  parties: PARTIES,
  slides: SLIDES,
};
