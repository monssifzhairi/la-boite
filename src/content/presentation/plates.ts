/**
 * Registre des planches gravées.
 *
 * Chaque diapositive reçoit une illustration et une composition choisie
 * selon son contenu — jamais selon un gabarit. Trois archétypes validés :
 *
 *  - `pleine`  : la gravure est la page ; le texte est composé dans le vide
 *                que l'image laisse à gauche. Pour les moments forts.
 *  - `bandeau` : la gravure traverse la page sous le titre ; le texte court
 *                dessous. Pour les lieux, les scènes à expliquer.
 *  - `demi`    : la gravure et le texte se font vis-à-vis, en deux masses.
 *                Pour les objets, les portraits de groupe, les bilans.
 *
 * Une planche absente du registre laisse simplement l'ancienne mise en page :
 * la contrainte se dégrade, elle ne casse pas.
 */

export type PlateMode = "pleine" | "bandeau" | "demi";

export interface PlateSpec {
  /** Nom du fichier dans `public/plates` (sans extension). */
  fichier: string;
  /** Composition retenue pour cette diapositive. */
  mode: PlateMode;
  /** Légende de planche, en italique sous l'image. */
  legende: string;
  /**
   * Côté où se trouve le papier vide de la gravure, donc le côté du texte :
   * `gauche` quand le sujet est à droite, `droite` quand il est à gauche.
   */
  papier: "gauche" | "droite";
  /**
   * Point d'ancrage vertical de l'image dans son cadre (`object-position`).
   * Sert à garder le sujet dans le champ quand le cadre est plus large
   * que la gravure.
   */
  cadrage?: string;
}

/**
 * Une illustration par diapositive, dans l'ordre du deck.
 * Les entrées manquantes seront ajoutées au fil des planches produites.
 */
export const PLATES: Record<string, PlateSpec> = {
  /* ---- Ouverture ---------------------------------------------------- */
  "ouverture-titre": {
    fichier: "ouverture",
    mode: "pleine",
    legende: "La boîte du narrateur, au deuxième étage de Dar Chouafa.",
    papier: "gauche",
  },
  "ouverture-objet": {
    fichier: "s02-tresors",
    mode: "demi",
    legende: "Les riens d'une boîte : billes, anneau de cuivre, boutons, verre bleu.",
    papier: "gauche",
    cadrage: "30% center",
  },

  /* ---- L'auteur et le roman ----------------------------------------- */
  auteur: {
    fichier: "s03-sefrioui",
    mode: "demi",
    legende: "Une table de travail à Fès, 1954.",
    papier: "gauche",
  },
  roman: {
    fichier: "s04-grain-de-vie",
    mode: "demi",
    legende: "Le livre ouvert : un monde tient dans une page.",
    papier: "gauche",
    cadrage: "70% center",
  },

  /* ---- Contexte ----------------------------------------------------- */
  "contexte-historique": {
    fichier: "s05-protectorat",
    mode: "bandeau",
    legende: "Une porte de la médina, et le monde qui commence à changer.",
    papier: "gauche",
    cadrage: "80% center",
  },
  "contexte-fes": {
    fichier: "s06-dar-chouafa",
    mode: "demi",
    legende: "Dar Chouafa : trois étages autour d'un puits de lumière.",
    papier: "gauche",
    cadrage: "70% center",
  },

  /* ---- Les douze chapitres ------------------------------------------ */
  "chapitre-1": {
    fichier: "s07-dar-chouafa-nuit",
    mode: "pleine",
    legende: "Dar Chouafa, le soir : la maison entière tient dans une fenêtre.",
    papier: "gauche",
  },
  "chapitre-2": {
    fichier: "s08-sanctuaire",
    mode: "demi",
    legende: "Le sanctuaire, l'olivier, et la trace d'une griffure.",
    papier: "gauche",
    cadrage: "60% center",
  },
  "chapitre-3": {
    fichier: "s09-lampe",
    mode: "demi",
    legende: "La lampe à pétrole, comme celle de la voisine.",
    papier: "gauche",
  },
  "chapitre-4": {
    fichier: "s10-desapparition",
    mode: "demi",
    legende: "Une porte entrouverte, une babouche oubliée.",
    papier: "droite",
    cadrage: "35% center",
  },
  "chapitre-8": {
    fichier: "lampe",
    mode: "bandeau",
    legende: "Le msid, la lampe et le corridor où l'enfant s'égare.",
    papier: "gauche",
    cadrage: "0% 100%",
  },
  "chapitre-11": {
    fichier: "visiteuses",
    mode: "demi",
    legende: "À Dar Chouafa, le thé des visiteuses.",
    papier: "gauche",
  },
  "chapitre-5": {
    fichier: "chapitre-5",
    mode: "demi",
    legende: "Le coiffeur, sa chaise vide et son miroir.",
    papier: "gauche",
    cadrage: "82% center",
  },
  "chapitre-6": {
    fichier: "chapitre-6",
    mode: "pleine",
    legende: "À la Kissaria : les gilets neufs de la fête.",
    papier: "gauche",
    cadrage: "85% center",
  },
  "chapitre-7": {
    fichier: "chapitre-7",
    mode: "bandeau",
    legende: "Achoura : les tambours entrent dans la rue.",
    papier: "gauche",
  },
  "chapitre-9": {
    fichier: "chapitre-9",
    mode: "pleine",
    legende: "La natte roulée au-dessus de l'atelier de tissage.",
    papier: "gauche",
    cadrage: "78% center",
  },
  "chapitre-10": {
    fichier: "chapitre-10",
    mode: "demi",
    legende: "Chez le voyant : le panier aux objets.",
    papier: "gauche",
    cadrage: "72% center",
  },
  "chapitre-12": {
    fichier: "chapitre-12",
    mode: "pleine",
    legende: "Le père revenu, la boîte rouverte.",
    papier: "gauche",
  },
  chronologie: {
    fichier: "chronologie",
    mode: "bandeau",
    legende: "Une année de Fez, du froid des premières pages à la chaleur du départ.",
    papier: "gauche",
  },
  "personnages-principaux": {
    fichier: "personnages",
    mode: "demi",
    legende: "Une femme de parole, un enfant qui regarde.",
    papier: "droite",
  },
  "personnages-secondaires": {
    fichier: "quartier",
    mode: "bandeau",
    legende: "Dar Chouafa : le puits de lumière et le chant des voisinages.",
    papier: "gauche",
  },
  themes: {
    fichier: "themes",
    mode: "demi",
    legende: "L'imaginaire : la boîte comme passage entre deux mondes.",
    papier: "gauche",
  },
  analyse: {
    fichier: "analyse",
    mode: "demi",
    legende: "Trois objets, trois entrées : le livre, la lampe, les bracelets.",
    papier: "gauche",
    cadrage: "88% center",
  },
  quiz: {
    fichier: "quiz",
    mode: "demi",
    legende: "La salle du msid, la tablette et les calames.",
    papier: "gauche",
    cadrage: "18% center",
  },
  conclusion: {
    fichier: "conclusion",
    mode: "pleine",
    legende: "La boîte rouverte : ce qu'un enfant y garde ne se referme pas.",
    papier: "droite",
  },
};

/** Toutes les diapositives ont une planche : ce total doit valoir 25. */
export const PLATES_ATTENDUES = 25;
