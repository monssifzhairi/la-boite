/**
 * Registre des sources littéraires vérifiées.
 * Chaque fait publié sur le site doit pouvoir être rattaché à ces références.
 * Voir docs/PHASE-0-REPORT.md (§3.8) pour la méthodologie complète.
 *
 * Dernière vérification des liens : 3 décembre 2026.
 * « Accessibilité » indique dans quel contexte le lien s'ouvre réellement :
 *  - « Libre »  : consultation directe, sans compte ni vérification ;
 *  - « Compte » : nécessite un compte (Scribd, Studocu) ;
 *  - « Vérification » : protection anti-robot à franchir (CrowdSec) ;
 *  - « Session Google » : contenu hébergé sur Google Sites, qui impose
 *    une session Google pour certains visiteurs.
 */

export type TypeSource =
  | "Encyclopédie"
  | "Guide d'étude"
  | "Analyse"
  | "Presse"
  | "Bibliographie"
  | "Critique";

export type AccessibiliteSource =
  | "Libre"
  | "Compte"
  | "Vérification"
  | "Session Google";

export interface SourceRef {
  code: string;
  titre: string;
  type: TypeSource;
  url: string;
  note?: string;
  acces: AccessibiliteSource;
  verifieLe: string;
}

export const SOURCES: SourceRef[] = [
  {
    code: "S1",
    titre: "Wikipédia (français) — « La Boîte à merveilles »",
    type: "Encyclopédie",
    url: "https://fr.wikipedia.org/wiki/La_Bo%C3%AEte_%C3%A0_merveilles",
    note: "Faits bibliographiques, personnages, résumé.",
    acces: "Libre",
    verifieLe: "03/12/2026",
  },
  {
    code: "S2",
    titre: "Wikipedia (anglais) — « La Boîte à merveilles »",
    type: "Encyclopédie",
    url: "https://en.wikipedia.org/wiki/La_Bo%C3%AEte_%C3%A0_merveilles",
    note: "Personnages, réception, usage scolaire (1ʳᵉ année du baccalauréat).",
    acces: "Libre",
    verifieLe: "03/12/2026",
  },
  {
    code: "S3",
    titre: "Programme français — Résumé de La Boîte à Merveilles, chapitres par chapitres",
    type: "Guide d'étude",
    url: "https://sites.google.com/site/programmedefrancais/resume-de-la-boite-a-merveilles-chapitres-par-chapitres",
    note: "Événements de chaque chapitre (I–XII). Contenu hébergé sur Google Sites.",
    acces: "Session Google",
    verifieLe: "03/12/2026",
  },
  {
    code: "S4",
    titre: "MasterCours — Résumé : La Boîte à Merveilles, chapitres 1 à 12",
    type: "Guide d'étude",
    url: "https://mastercours.ma/resume-la-boite-a-merveilles-chapitre-1-2-3-4-5-6-7-8-9-10-11-et-12/",
    note: "Événements de chaque chapitre (I–XII).",
    acces: "Libre",
    verifieLe: "03/12/2026",
  },
  {
    code: "S5",
    titre: "Scribd — Résumé des chapitres de La Boîte à Merveilles (repères de pages, édition Seuil)",
    type: "Guide d'étude",
    url: "https://fr.scribd.com/document/558674928/B-A-M-RESUME-DES-CHAPITRES",
    note: "Événements par chapitre avec numéros de pages de l'édition Seuil.",
    acces: "Compte",
    verifieLe: "03/12/2026",
  },
  {
    code: "S6",
    titre: "Prof Samad — Fiche de lecture : La Boîte à merveilles (1ʳᵉ Bac)",
    type: "Analyse",
    url: "https://profsamad.com/boite/",
    note: "Structure, temps romanesque, espaces réel et virtuel, liste des objets de la boîte.",
    acces: "Libre",
    verifieLe: "03/12/2026",
  },
  {
    code: "S7",
    titre: "Dreamjob — Analyse de La Boîte à Merveilles (PDF)",
    type: "Analyse",
    url: "https://www.dreamjob.ma/wp-content/uploads/2023/07/Analyse-de-la-boite-a-merveilles.pdf",
    note: "Incipit, solitude, temps, description.",
    acces: "Libre",
    verifieLe: "03/12/2026",
  },
  {
    code: "S8",
    titre: "Français Lycée Marrakech 2 — Fiche de lecture : La Boîte à Merveilles",
    type: "Guide d'étude",
    url: "https://sites.google.com/site/francaislyceemarrakech2/accueil/ficheboite/illustrations",
    note: "Saisons, solitude, champs lexicaux, temps verbaux. Contenu hébergé sur Google Sites.",
    acces: "Session Google",
    verifieLe: "03/12/2026",
  },
  {
    code: "S9",
    titre: "Kezakoo — Fiche de lecture : La Boîte à Merveilles (PDF)",
    type: "Guide d'étude",
    url: "https://www.kezakoo.com/wp-content/uploads/2026/02/serie-La-boite-a-Merveilles.pdf",
    note: "Fiche technique (12 chapitres, trois saisons, personnages).",
    acces: "Libre",
    verifieLe: "03/12/2026",
  },
  {
    code: "S10",
    titre: "Riwaya — La Boîte à Merveilles : analyse et critique complète",
    type: "Critique",
    url: "https://www.riwaya.store/fr/blog/la-boite-a-merveilles-critique",
    note: "Solitude, boîte comme métaphore de la mémoire, structure épisodique.",
    acces: "Libre",
    verifieLe: "03/12/2026",
  },
  {
    code: "S11",
    titre: "Le Monde (archives, 19 mars 2004) — « Ahmed Sefrioui » (nécrologie)",
    type: "Presse",
    url: "https://www.lemonde.fr/archives/article/2004/03/19/ahmed-sefrioui_4285868_1819218.html",
    note: "Biographie : prix du Maroc (1948), parcours, mort le 25 février 2004.",
    acces: "Libre",
    verifieLe: "03/12/2026",
  },
  {
    code: "S12",
    titre: "Le Figaro (Evene) — Biographie d'Ahmed Sefrioui",
    type: "Presse",
    url: "https://evene.lefigaro.fr/celebre/biographie/ahmed-sefrioui-324.php",
    note: "Parcours : journalisme, musées, Grand prix littéraire du Maroc (1949), film de 1994.",
    acces: "Libre",
    verifieLe: "03/12/2026",
  },
  {
    code: "S13",
    titre: "Liqae Magazine — « Ahmed Sefrioui : le pionnier du roman marocain »",
    type: "Critique",
    url: "https://magazine.liqae.ma/fr/magazine/article/ahmed-sefrioui/",
    note: "Biographie complète, réception critique, débat sur l'ethnographie.",
    acces: "Libre",
    verifieLe: "03/12/2026",
  },
  {
    code: "S14",
    titre: "Prof. El Arfani — L'incipit et l'excipit de La Boîte à Merveilles",
    type: "Analyse",
    url: "https://secondaire.e-monsite.com/pages/1ere-annee-bac/la-boite-a-merveilles/page-9.html",
    note: "Ouverture et clôture du récit, mémoire de l'enfant, nostalgie.",
    acces: "Libre",
    verifieLe: "03/12/2026",
  },
  {
    code: "S15",
    titre: "Bac SMB — Résumé de La Boîte à Merveilles",
    type: "Guide d'étude",
    url: "https://bacsmb.canalblog.com/archives/2012/01/02/23144250.html",
    note: "Résumé complet des 12 chapitres (préparation au baccalauréat).",
    acces: "Vérification",
    verifieLe: "03/12/2026",
  },
  {
    code: "S16",
    titre: "Studocu — La Boîte à Merveilles : résumés (livret, Université Ibn Zohr)",
    type: "Guide d'étude",
    url: "https://www.studocu.com/row/document/universite-ibn-zohr/litterature-francophone/la-boite-a-merveilles-resumes/112852340",
    note: "Fiche de lecture, lieux, personnages, schéma narratif.",
    acces: "Compte",
    verifieLe: "03/12/2026",
  },
  {
    code: "S17",
    titre: "Eyrolles — La Boîte à merveilles, édition numérique (ISBN 9791036908736)",
    type: "Bibliographie",
    url: "https://www.eyrolles.com/Litterature/Livre/la-boite-a-merveilles-9791036908736/",
    note: "Référence bibliographique de l'édition originale (Seuil, 1954, 185 pp.) et de la réédition numérique.",
    acces: "Libre",
    verifieLe: "03/12/2026",
  },
  {
    code: "S18",
    titre: "Goodreads — Éditions de La Boîte à Merveilles (Seuil, ISBN 9782020011570)",
    type: "Bibliographie",
    url: "https://www.goodreads.com/work/editions/8319022-la-bo-te-merveilles",
    note: "Historique des éditions et pagination selon les tirages.",
    acces: "Libre",
    verifieLe: "03/12/2026",
  },
];

export interface ChapterTrace {
  chapitre: string;
  evenements: string;
  sources: string[];
  confiance: "Haute";
}

export const CHAPTER_TRACE: ChapterTrace[] = [
  {
    chapitre: "I",
    evenements:
      "Dar Chouafa et ses locataires ; solitude de l'enfant ; la boîte ; le bain maure ; dispute entre Lalla Zoubida et Rahma.",
    sources: ["S2", "S4", "S5", "S1"],
    confiance: "Haute",
  },
  {
    chapitre: "II",
    evenements:
      "Mère souffrante ; visite de Lalla Aïcha ; sanctuaire Sidi Boughaleb ; l'enfant griffé par un chat ; cabochon offert par Rahma.",
    sources: ["S2", "S4", "S5"],
    confiance: "Haute",
  },
  {
    chapitre: "III",
    evenements:
      "Lampe à pétrole ; disparition de Zineb retrouvée à la maison des Idrissides ; repas pour les mendiants.",
    sources: ["S2", "S4", "S5"],
    confiance: "Haute",
  },
  {
    chapitre: "IV",
    evenements:
      "Visite à Lalla Aïcha ; malheurs du mari et de l'associé Abdelkader ; récits d'Abdellah l'épicier.",
    sources: ["S2", "S4", "S5"],
    confiance: "Haute",
  },
  {
    chapitre: "V",
    evenements:
      "Préparatifs d'Achoura annoncés ; malheurs de Lalla Aïcha ; mort du coiffeur Sidi Mohammed Ben Tahar.",
    sources: ["S2", "S4", "S5"],
    confiance: "Haute",
  },
  {
    chapitre: "VI",
    evenements:
      "Préparatifs au msid ; gilet acheté à la Kissaria ; histoire de Lalla Khadija et de l'oncle Othman.",
    sources: ["S2", "S4", "S5"],
    confiance: "Haute",
  },
  {
    chapitre: "VII",
    evenements:
      "Veille d'Achoura (tambours, trompette) ; visite chez le coiffeur ; jour d'Achoura.",
    sources: ["S2", "S4", "S5"],
    confiance: "Haute",
  },
  {
    chapitre: "VIII",
    evenements:
      "Souk des bijoutiers ; bagarre avec le dellal ; bracelets refusés ; maladie ; remariage annoncé.",
    sources: ["S2", "S4", "S5"],
    confiance: "Haute",
  },
  {
    chapitre: "IX",
    evenements:
      "Perte du capital ; vente des bracelets ; départ du père ; visite chez Sidi El Arafi.",
    sources: ["S2", "S4", "S5"],
    confiance: "Haute",
  },
  {
    chapitre: "X",
    evenements:
      "Visite chez Sidi El Arafi ; son panier ; messager du père (argent et provisions).",
    sources: ["S2", "S4"],
    confiance: "Haute",
  },
  {
    chapitre: "XI",
    evenements:
      "Salama l'entremetteuse ; mariage de Moulay Larbi ; tensions du couple ; Zhor confirme le divorce.",
    sources: ["S2", "S4"],
    confiance: "Haute",
  },
  {
    chapitre: "XII",
    evenements:
      "Retour du père ; récit des événements ; séparation de Moulay Larbi ; l'enfant rouvre sa boîte.",
    sources: ["S2", "S4", "S5"],
    confiance: "Haute",
  },
];

export interface Incertitude {
  id: string;
  detail: string;
  divergence: string;
  traitement: string;
}

export const INCERTITUDES: Incertitude[] = [
  {
    id: "D1",
    detail: "Chapitre de l'incident des bracelets",
    divergence:
      "Chapitre VIII d'après S2, S4 et S5 (concordants) ; quelques fiches le situent au chapitre VII.",
    traitement:
      "Retenir le chapitre VIII (majorité des sources) ; vérification contre l'édition Seuil en Phase 3.",
  },
  {
    id: "D2",
    detail: "Chaînette volée par le chat de Zineb",
    divergence: "Chapitre V (S4) contre chapitre VI (sources de type S3).",
    traitement:
      "Ne pas dater précisément cet épisode tant qu'il n'est pas vérifié sur l'édition.",
  },
  {
    id: "D3",
    detail: "Contenu exact de la boîte",
    divergence:
      "S6 cite « boules de verre, anneaux de cuivre, cadenas sans clef, clous à tête dorée, encriers vides, boutons » ; d'autres fiches donnent une liste plus courte (billes de verre, fleurs séchées).",
    traitement:
      "Présenter la liste de S6 comme « objets cités par les analyses » ; vérification en Phase 3.",
  },
  {
    id: "D4",
    detail: "« Premier roman marocain en français »",
    divergence:
      "Longtemps affirmé ; Mosaïques ternies d'Abdelkader Chatt (1932) a été réhabilité (S2, S17).",
    traitement:
      "Formuler : « longtemps considéré comme le premier roman marocain d'expression française ».",
  },
  {
    id: "D5",
    detail: "Répartition des saisons (hiver 3, printemps 4, été 5)",
    divergence:
      "Cadre proposé par les guides (S6, S8), non par l'auteur ; S2 mentionne simplement trois saisons.",
    traitement:
      "Présenter comme un cadre d'interprétation, jamais comme un fait d'auteur.",
  },
  {
    id: "D6",
    detail: "Titres de chapitres",
    divergence: "Absents des sources consultées ; les intitulés des guides sont éditoriaux.",
    traitement: "Numérotation romaine (I–XII) + sous-titre éditorial clairement marqué.",
  },
  {
    id: "D7",
    detail: "Pagination",
    divergence:
      "185 pp. pour l'édition originale (S17) ; 184 pp. (S2) ; 249–256 pp. pour les rééditions (S1, S18).",
    traitement: "Citer l'édition pour toute référence à une page.",
  },
  {
    id: "D8",
    detail: "Citation de l'incipit",
    divergence:
      "Attestée en S7 et S14 (« moi, je ne dors pas. Je songe à ma solitude et j'en sens tout le poids »).",
    traitement:
      "Vérifier sur l'édition imprimée avant toute publication ; aucune autre citation sans vérification.",
  },
  {
    id: "D9",
    detail: "Déménagement du msid vers un sanctuaire (chapitre VIII)",
    divergence:
      "Signalé par S4 seul ; S2, qui détaille le chapitre, n'en fait pas mention.",
    traitement:
      "Non repris dans le mode présentation : une seule source, donc écarté par la règle des deux sources concordantes.",
  },
  {
    id: "D10",
    detail: "Qui annonce à Lalla Zoubida la nouvelle du divorce de Lalla Aïcha",
    divergence:
      "S2 et S4 ne désignent pas le même personnage ; S2 situe l'annonce dans un moment collectif.",
    traitement:
      "Ne pas attribuer l'annonce nominativement : formuler « la nouvelle circule » et signaler la divergence en note.",
  },
];

export const EDITION_REFERENCE = {
  titre: "La Boîte à Merveilles",
  auteur: "Ahmed Sefrioui",
  editeur: "Éditions du Seuil, Paris",
  annee: "1954",
  editionOriginale: "In-12° (192 × 145 mm), 185 pages",
  isbnReedition: "9782020011570",
  ecrit: "Écrit en 1952, publié en 1954",
};

export const BILAN_LIENS = {
  verifiesLe: "3 décembre 2026",
  total: SOURCES.length,
  libres: SOURCES.filter((s) => s.acces === "Libre").length,
  restreints: SOURCES.filter((s) => s.acces !== "Libre").length,
} as const;
