/**
 * Modèle de données du mode Présentation.
 * 25 diapositives, 15 minutes, une diapositive par chapitre.
 *
 * Règle éditoriale : tout énoncé factuel porte au moins une source du registre
 * `src/content/sources.ts`. Les interprétations sont marquées comme telles.
 */

/** Identifiant de source du registre (S1…S18). */
export type SourceId = `S${number}`;

/** Nature d'un énoncé : fait attesté ou lecture critique. */
export type Nature = "fait" | "analyse";

export interface PointSlide {
  texte: string;
  /** true pour un point d'interprétation (affiché avec un marqueur discret). */
  interpretation?: boolean;
}

export interface Ancrage {
  nature: Nature;
  /** Sources mobilisées (vide pour une pure interprétation). */
  sources: SourceId[];
  /** Mention libre quand un point reste incertain (D1–D10). */
  reserve?: string;
}

export interface NotePresentateur {
  /** Ce que l'audience voit, en une phrase (resynchronisation). */
  audience: string;
  /** Développement oral, 2 à 4 phrases. */
  developpement: string;
  /** Phrase de transition vers la diapositive suivante. */
  transition: string;
  /** Vigilance : nuance, fait incertain, ou question à poser à la classe. */
  vigilance?: string;
  /** Repère de minutage indicatif, ex. « 45 s ». */
  duree?: string;
}

interface SlideBase {
  id: string;
  numero: number;
  partie: string;
  /** Titre projeté (3 à 8 mots). */
  titre: string;
  /** Chapeau d'une phrase (180 caractères maximum). */
  chapeau?: string;
  note: NotePresentateur;
}

/** Diapositive de contenu courant. */
export interface SlideContenu extends SlideBase {
  type: "contenu";
  points: PointSlide[];
  ancrage: Ancrage;
}

/** Diapositive de chapitre : une par chapitre, I à XII. */
export interface SlideChapitre extends SlideBase {
  type: "chapitre";
  chapitre: number;
  /** Sous-titre éditorial — jamais un titre de l'auteur (cf. D6). */
  sousTitre: string;
  /** Événements essentiels, ordonnés. */
  evenements: string[];
  /** Personnages présents dans le chapitre. */
  personnages: string[];
  /** Ce qu'il faut retenir sur le plan de l'analyse. */
  portee: string;
  ancrage: Ancrage;
}

/** Diapositive d'ouverture ou de clôture (mise en scène typographique). */
export interface SlideSeuil extends SlideBase {
  type: "seuil";
  variante: "ouverture" | "conclusion";
  lignes: string[];
}

/** Diapositive de quiz : lancement, les questions vivent dans quiz-classe. */
export interface SlideQuiz extends SlideBase {
  type: "quiz";
}

export type Slide = SlideContenu | SlideChapitre | SlideSeuil | SlideQuiz;

export interface Partie {
  numero: number;
  titre: string;
  /** Durée cible affichée dans les notes du présentateur. */
  dureeCible: string;
}

export interface Deck {
  titre: string;
  sousTitre: string;
  parties: Partie[];
  slides: Slide[];
}
