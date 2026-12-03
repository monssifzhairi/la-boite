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
    mode: "bandeau",
    legende: "Une porte entrouverte, une babouche oubliée.",
    papier: "droite",
    cadrage: "40% center",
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
  conclusion: {
    fichier: "conclusion",
    mode: "demi",
    legende: "La boîte rouverte : ce qu'un enfant y garde ne se referme pas.",
    papier: "gauche",
  },
};
