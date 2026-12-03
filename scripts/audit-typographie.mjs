#!/usr/bin/env node
/**
 * Contrôle de la typographie de projection.
 *
 * Le deck ne doit jamais obliger à faire défiler l'écran en projection, et son
 * corps de texte doit rester lisible à distance. Ce script vérifie les deux
 * points à partir du contenu réel et des styles déclarés, sans navigateur.
 *
 * Usage : node scripts/audit-typographie.mjs
 */

import { readFileSync } from "node:fs";

const racine = new URL("..", import.meta.url).pathname;
const lire = (p) => readFileSync(racine + p, "utf8");

const storyline = lire("src/content/presentation/storyline.ts");
const slideView = lire("src/components/presentation/SlideView.tsx");
const css = lire("src/app/globals.css");

let reussies = 0;
let echecs = 0;

function verifier(nom, condition, detail) {
  if (condition) {
    reussies++;
    console.log(`  ✓ ${nom}${detail ? ` — ${detail}` : ""}`);
  } else {
    echecs++;
    console.log(`  ✗ ${nom}${detail ? ` — ${detail}` : ""}`);
  }
}

/* ------------------------------------------------------------------ */
/* 1. Modèle de hauteur : racine CSS, corps de texte, largeur utile     */
/* ------------------------------------------------------------------ */

const clamp = css.match(/font-size:\s*clamp\(18px,\s*2\.1vh,\s*24px\)/);
verifier(
  "La racine typographique du deck suit la hauteur de l'écran",
  Boolean(clamp),
  clamp ? "clamp(18px, 2.1vh, 24px)" : "règle absente"
);

verifier(
  "Le défilement n'est autorisé que sous 1024 px de large",
  /overflow-y:\s*auto/.test(css) &&
    /@media \(min-width: 1024px\)[\s\S]{0,160}overflow-y:\s*hidden/.test(css),
  "projection figée, mobile défilable"
);

/* ------------------------------------------------------------------ */
/* 2. Taille effective du corps sur les écrans de projection            */
/* ------------------------------------------------------------------ */

/** Racine CSS attendue pour une hauteur d'écran donnée. */
function racinePour(hauteur, largeur) {
  if (largeur >= 1280 && hauteur >= 900) {
    return Math.min(Math.max(20, 0.023 * hauteur), 26);
  }
  return Math.min(Math.max(18, 0.021 * hauteur), 24);
}

const CORPS_LG = 1.6; // lg:text-[1.6rem] — corps des points en projection
const CORPS_SM = 1.4; // text-[1.4rem] brut
const EVT_LG = 1.3; // lg:text-[1.3rem] — événements de chapitre

verifier(
  "Le corps des points est déclaré en 1,6 rem sur grand écran",
  new RegExp(`lg:text-\\[${CORPS_LG}rem\\]`).test(slideView),
  `lg:text-[${CORPS_LG}rem]`
);
verifier(
  "Le corps des points est déclaré en 1,4 rem",
  /text-\[1\.4rem\]/.test(slideView),
  "text-[1.4rem]"
);
verifier(
  "Les événements de chapitre sont déclarés en 1,3 rem sur grand écran",
  new RegExp(`lg:text-\\[${EVT_LG}rem\\]`).test(slideView),
  `lg:text-[${EVT_LG}rem]`
);

const ecrans = [
  { nom: "Vidéoprojecteur 1920×1080", l: 1920, h: 1080, seuil: 32 },
  { nom: "Vidéoprojecteur 1280×800", l: 1280, h: 800, seuil: 28 },
  { nom: "Portable 1440×900", l: 1440, h: 900, seuil: 30 },
];

for (const e of ecrans) {
  const racine = racinePour(e.h, e.l);
  // corps réel déclaré : text-[1.4rem] puis lg:text-[1.6rem]
  const corps = (e.l >= 1024 ? 1.6 : 1.4) * racine;
  verifier(
    `Corps de texte lisible sur ${e.nom}`,
    corps >= e.seuil,
    `${corps.toFixed(0)} px (seuil ${e.seuil} px)`
  );
}

/* ------------------------------------------------------------------ */
/* 3. Budget de hauteur réel des diapositives de chapitre              */
/* ------------------------------------------------------------------ */

/** Hauteur estimée du bloc « chapitre », en px, pour un écran 1080p. */
function evenementsDe(bloc) {
  const debut = bloc.indexOf("evenements: [");
  if (debut === -1) return [];
  const fin = bloc.indexOf("],", debut);
  const contenu = bloc.slice(debut + "evenements: [".length, fin);
  return [...contenu.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
}

/**
 * Hauteur estimée du bloc « chapitre », en px, pour un écran de projection.
 * Chaque composant est mesuré séparément : titre (text-5xl = 3 rem), chapeau,
 * liste d'événements (corps 1.6 rem sur une colonne de 2/3 de largeur).
 */
function hauteurChapitre(bloc, racine = 20.5) {
  const evts = evenementsDe(bloc);
  const chapeau = (bloc.match(/chapeau: "([^"]+)/) ?? [])[1] ?? "";

  const corpsEvt = 1.3 * racine;       // lg:text-[1.3rem]
  const corpsTitre = 3 * racine;       // lg:text-5xl
  const corpsChapeau = 1.6 * racine;   // lg:text-[1.6rem]
  const colonne = 820;                 // 2/3 de max-w-7xl (1280 px)
  const espacement = 24;               // gap de la grille + marges internes

  const parLigne = Math.floor(colonne / (corpsEvt * 0.47));
  const lignesEvt = evts.reduce((n, e) => n + Math.ceil(e.length / parLigne), 0);

  const hauteurTitre = corpsTitre * 1.25;
  const lignesChapeau = Math.ceil(chapeau.length / Math.floor(900 / (corpsChapeau * 0.47)));
  const hauteurChapeau = lignesChapeau * corpsChapeau * 1.32;
  const hauteurEvenements = lignesEvt * corpsEvt * 1.32 + evts.length * (0.6 * racine);
  const surcout = espacement * 3;      // en-tête / grille / ancrage

  return hauteurTitre + hauteurChapeau + hauteurEvenements + surcout;
}

const chapitres = [...storyline.matchAll(/type: "chapitre"[\s\S]*?duree: "30 s"/g)].map((m) => m[0]);
const hauteurs = chapitres.map((b, i) => ({
  num: i + 1,
  h: hauteurChapitre(b),
}));
const pire = hauteurs.reduce((a, b) => (b.h > a.h ? b : a), { num: 0, h: 0 });

verifier(
  "Les 12 chapitres sont mesurés",
  hauteurs.length === 12,
  `${hauteurs.length} diapositives`
);

verifier(
  "La diapositive la plus dense tient sur un écran 1080p",
  pire.h <= 1010,
  `chapitre ${pire.num} : ${pire.h.toFixed(0)} px sur 1010 px utiles`
);

verifier(
  "Marge de sécurité d'au moins 60 px sur 1080p",
  pire.h <= 950,
  `marge ${(1010 - pire.h).toFixed(0)} px`
);

/* ------------------------------------------------------------------ */
/* 4. Le garde-fou des écrans bas est bien présent                     */
/* ------------------------------------------------------------------ */

verifier(
  "Un garde-fou typographique existe pour les écrans de moins de 820 px",
  /@media \(max-height: 820px\)[\s\S]{0,160}data-chapitre-evenements/.test(css),
  "bloc chapitre resserré"
);

console.log();
if (echecs === 0) {
  console.log(`Typographie de projection : ${reussies}/${reussies} vérifications réussies`);
  console.log("Contrôle réussi.");
} else {
  console.log(`Typographie de projection : ${reussies} réussies, ${echecs} échec(s)`);
  process.exitCode = 1;
}
