/**
 * Quiz de classe — 8 questions à révélation manuelle.
 * Chaque question porte un corrigé bref et son ancrage (source ou réserve).
 */

import type { SourceId } from "./types";

export interface QuestionQuiz {
  id: string;
  question: string;
  propositions: string[];
  /** Index de la bonne réponse dans `propositions`. */
  bonneReponse: number;
  /** Corrigé bref, une phrase. */
  corrige: string;
  sources: SourceId[];
  /** Réserve éventuelle affichée sous le corrigé. */
  reserve?: string;
}

export const QUESTIONS_QUIZ: QuestionQuiz[] = [
  {
    id: "q1",
    question: "Qui raconte l'histoire ?",
    propositions: [
      "Ahmed Sefrioui, adulte",
      "Sidi Mohammed, un enfant de six ans",
      "Lalla Zoubida, sa mère",
      "Un narrateur extérieur",
    ],
    bonneReponse: 1,
    corrige:
      "Le narrateur est Sidi Mohammed, six ans ; l'auteur, Ahmed Sefrioui, est un adulte qui écrit à la première personne.",
    sources: ["S2", "S6"],
  },
  {
    id: "q2",
    question: "En quelle année le roman est-il publié ?",
    propositions: ["1932", "1949", "1954", "1965"],
    bonneReponse: 2,
    corrige: "Le roman paraît aux Éditions du Seuil en 1954, après avoir été écrit en 1952.",
    sources: ["S2", "S17"],
  },
  {
    id: "q3",
    question: "Qui habite au rez-de-chaussée de Dar Chouafa ?",
    propositions: [
      "Fatma Bziouya",
      "Lalla Kenza, la voyante",
      "Driss El Aouad",
      "Le fqih",
    ],
    bonneReponse: 1,
    corrige: "Lalla Kenza, la voyante, occupe le rez-de-chaussée ; son activité donne son nom à la maison.",
    sources: ["S2", "S4"],
  },
  {
    id: "q4",
    question: "Quel est le métier du père ?",
    propositions: ["Coiffeur", "Tisserand", "Épicier", "Jardinier"],
    bonneReponse: 1,
    corrige: "Maâlem Abdeslam est tisserand ; son capital est perdu au chapitre IX.",
    sources: ["S2", "S6"],
  },
  {
    id: "q5",
    question: "Quel événement est l'élément perturbateur du récit ?",
    propositions: [
      "La mort du coiffeur",
      "La disparition de Zineb",
      "La ruine du père et son départ",
      "La visite chez Sidi El Arafi",
    ],
    bonneReponse: 2,
    corrige:
      "La perte du capital du père et son départ bouleversent l'équilibre familial.",
    sources: ["S2", "S6"],
  },
  {
    id: "q6",
    question: "Où se déroule l'essentiel du roman ?",
    propositions: [
      "À Marrakech",
      "Dans la médina de Fès",
      "À Rabat",
      "Dans un village du Rif",
    ],
    bonneReponse: 1,
    corrige: "L'action se déroule dans la médina de Fès, ville natale de l'auteur.",
    sources: ["S2", "S6"],
  },
  {
    id: "q7",
    question: "Que contient la boîte du narrateur ?",
    propositions: [
      "Des pièces d'or",
      "Des objets ordinaires qu'il considère comme des merveilles",
      "Des documents de son père",
      "Des bijoux de sa mère",
    ],
    bonneReponse: 1,
    corrige:
      "Boules de verre, anneaux de cuivre, boutons : des riens qui prennent de la valeur par le regard de l'enfant.",
    sources: ["S6", "S10"],
    reserve: "Liste détaillée donnée par les analyses : à confirmer sur l'édition imprimée.",
  },
  {
    id: "q8",
    question: "Comment le roman se termine-t-il ?",
    propositions: [
      "La famille quitte définitivement Fès",
      "Le père revient et l'enfant rouvre sa boîte",
      "L'enfant entre à l'école moderne",
      "La maison est vendue",
    ],
    bonneReponse: 1,
    corrige:
      "Le père revient ; l'enfant lui raconte ce qu'il a manqué, puis reprend sa boîte.",
    sources: ["S2", "S4"],
  },
];
