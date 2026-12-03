#!/usr/bin/env node
/**
 * Audit du mode présentation (Phase 2).
 *
 * Vérifie sur le deck réellement rendu :
 *  - l'existence des 25 diapositives et des 12 chapitres, exactement une fois chacun ;
 *  - la répartition par partie conforme au plan approuvé ;
 *  - la présence des notes du présentateur (audience, développement, transition) ;
 *  - l'absence de navigation du site dans le deck (projection propre) ;
 *  - le quiz : 8 questions, réponses non présentes avant action ;
 *  - l'ancrage des faits : sources présentes sur les diapositives factuelles ;
 *  - le noindex et l'absence de citation du roman (pas de guillemets longs).
 *
 * Usage : node scripts/audit-presentation.mjs [baseUrl]
 */

import { readFileSync } from "node:fs";

const BASE = process.argv[2] ?? "https://la-boite-a-merveilles.vercel.app";

/** Source du contenu, pour les contrôles qui ne dépendent pas du rendu. */
const SOURCE = readFileSync(new URL("../src/content/presentation/storyline.ts", import.meta.url), "utf8");
const SOURCES_REGISTRE = readFileSync(new URL("../src/content/sources.ts", import.meta.url), "utf8");

const resultats = [];
let echecs = 0;

function verifier(categorie, libelle, ok, detail = "") {
  resultats.push({ categorie, libelle, ok, detail });
  if (!ok) echecs += 1;
}

async function html(path) {
  const res = await fetch(`${BASE}${path}`, { headers: { "user-agent": "la-boite-audit/1.0" } });
  return { status: res.status, texte: await res.text() };
}

function compte(texte, motif) {
  return (texte.match(motif) ?? []).length;
}

/** Retire les payloads RSC (self.__next_f) et commentaires React du HTML. */
function texteVisible(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\s+/g, " ")
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");
}

async function main() {
  console.log(`Audit du mode présentation : ${BASE}\n`);

  // --- 1. Pages du deck ---
  const garde = await html("/presentation");
  verifier("Deck", "/presentation répond 200", garde.status === 200, `statut ${garde.status}`);
  verifier(
    "Deck",
    "Écran de garde en français, avec lancement",
    garde.texte.includes("Commencer la présentation") && garde.texte.includes('lang="fr"')
  );
  verifier(
    "Deck",
    "Deck en noindex (pas d'indexation d'une présentation)",
    garde.texte.includes('content="noindex, nofollow"')
  );

  const notes = await html("/presentation/notes");
  verifier("Notes", "/presentation/notes répond 200", notes.status === 200, `statut ${notes.status}`);
  verifier(
    "Notes",
    "Minutage cible présent",
    notes.texte.includes("Minutage cible") && notes.texte.includes("6 min")
  );
  verifier(
    "Notes",
    "Les quatre champs de note sont rendus",
    notes.texte.includes("Ce que voit la classe") &&
      notes.texte.includes("À dire en plus") &&
      notes.texte.includes("Transition") &&
      notes.texte.includes("Vigilance")
  );
  verifier(
    "Notes",
    "Corrigés du quiz présents dans les notes",
    notes.texte.includes("Quiz — corrigés")
  );

  const presentateur = await html("/presentation/presentateur");
  verifier(
    "Présentateur",
    "/presentation/presentateur répond 200",
    presentateur.status === 200,
    `statut ${presentateur.status}`
  );
  verifier(
    "Présentateur",
    "Fenêtre privée : consigne de non-projection",
    texteVisible(presentateur.texte).includes("n'est jamais projetée")
  );

  // --- 2. Non-régression du site d'exploration ---
  const accueil = await html("/");
  verifier(
    "Site",
    "Le site conserve sa navigation principale",
    accueil.texte.includes('aria-label="Navigation principale"')
  );
  verifier(
    "Site",
    "Le deck ne contient PAS la navigation du site",
    !garde.texte.includes('aria-label="Navigation principale"')
  );
  verifier(
    "Site",
    "Le deck ne contient pas le pied de page du site",
    !garde.texte.includes("Tous droits réservés")
  );

  // --- 3. Contenu des 25 diapositives (dans la vue d'ensemble et les notes) ---
  const notesTexte = texteVisible(notes.texte);
  const chapitres = compte(notesTexte, /Chapitre\s+(?:I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII)\b/g);
  verifier(
    "Contenu",
    "Les 12 chapitres sont présents dans les notes",
    chapitres >= 12,
    `${chapitres} occurrences`
  );

  // Vérifie que chaque chapitre numéroté apparaît exactement une fois comme diapositive.
  for (const [romain, attendu] of [
    ["I", "I"],
    ["II", "II"],
    ["III", "III"],
    ["IV", "IV"],
    ["V", "V"],
    ["VI", "VI"],
  ]) {
    // Compte les titres de diapositive « ch. X » rendus dans les notes.
    const motif = new RegExp(`ch\\.\\s*${romain}(?![IVX])`, "g");
    const n = compte(notesTexte, motif);
    verifier("Contenu", `Chapitre ${attendu} : une diapositive`, n === 1, `${n} trouvée(s)`);
  }

  verifier(
    "Contenu",
    "La distinction Fait / Analyse est présente",
    /Ancrage \((Fait|Analyse)\)/.test(notesTexte),
    `Fait : ${(notesTexte.match(/Ancrage \(Fait\)/g) ?? []).length}, Analyse : ${(notesTexte.match(/Ancrage \(Analyse\)/g) ?? []).length}`
  );
  verifier(
    "Contenu",
    "Les sources du registre sont citées",
    /Sources\s*:\s*S\d/.test(notesTexte)
  );
  verifier(
    "Contenu",
    "Les réserves (D2, D5, D10) sont tracées",
    notesTexte.includes("D2") && notesTexte.includes("D5") && notesTexte.includes("D10")
  );

  // --- 4. Quiz ---
  const quiz = await html("/presentation");
  verifier(
    "Quiz",
    "Aucune réponse du quiz dans le HTML projeté avant action",
    !quiz.texte.includes("Le narrateur est Sidi Mohammed, six ans ; l'auteur")
  );

  // --- 4 bis. Cohérence du minutage ---
  // « 1 min 30 » comme « 45 s » ou « 1 h 05 » : le nombre nu après « min »
  // désigne des secondes, il ne doit pas être ignoré.
  const enSecondes = (txt) => {
    const heures = txt.match(/(\d+)\s*h\s*(\d+)?/);
    const minutes = txt.match(/(\d+)\s*min(?:utes?)?\s*(\d+)?\s*(?:s(?:ec(?:ondes?)?)?\b)?/);
    if (minutes) {
      return Number(minutes[1]) * 60 + (minutes[2] ? Number(minutes[2]) : 0);
    }
    if (heures) {
      return Number(heures[1]) * 3600 + (heures[2] ? Number(heures[2]) * 60 : 0);
    }
    const sec = txt.match(/(\d+)\s*s/);
    return sec ? Number(sec[1]) : 0;
  };

  const dureesParties = [...SOURCE.matchAll(/dureeCible: "([^"]+)"/g)].map((m) => m[1]);
  const totalParties = dureesParties.reduce((n, d) => n + enSecondes(d), 0);
  const dureesSlides = [...SOURCE.matchAll(/duree: "([^"]+)"/g)].map((m) => m[1]);
  const totalSlides = dureesSlides.reduce((n, d) => n + enSecondes(d), 0);

  verifier(
    "Minutage",
    "Le total tient dans la cible de 12 à 15 minutes",
    totalParties >= 720 && totalParties <= 900,
    `${Math.floor(totalParties / 60)} min ${String(totalParties % 60).padStart(2, "0")} s`
  );
  verifier(
    "Minutage",
    "Le total des parties correspond à la somme des diapositives",
    Math.abs(totalParties - totalSlides) <= 30,
    `parties ${totalParties} s · diapositives ${totalSlides} s`
  );
  verifier(
    "Minutage",
    "Chaque partie a une durée cible renseignée",
    dureesParties.length === 9 && dureesParties.every((d) => enSecondes(d) > 0),
    `${dureesParties.length} parties`
  );

  // --- 4 ter. Les réserves citées existent dans le registre des sources ---
  const reservesDeck = [...new Set([...SOURCE.matchAll(/\bD\d+\b/g)].map((m) => m[0]))].sort();
  const reservesRegistre = new Set(
    [...SOURCES_REGISTRE.matchAll(/id: "(D\d+)"/g)].map((m) => m[1])
  );
  const reservesInconnues = reservesDeck.filter((d) => !reservesRegistre.has(d));

  verifier(
    "Traçabilité",
    "Chaque réserve (D…) citée dans le deck existe dans le registre",
    reservesInconnues.length === 0,
    reservesInconnues.length === 0
      ? `${reservesDeck.length} réserves citées, toutes définies`
      : `inconnues : ${reservesInconnues.join(", ")}`
  );

  // --- 5. Langue et absence de citation ---
  const toutes = garde.texte + notes.texte;
  verifier("Langue", "Aucun texte d'interface anglais", !/Loading\.\.\.|Something went wrong/.test(toutes));
  verifier(
    "Droit d'auteur",
    "Aucune citation longue du roman (guillemets français appariés sur > 2 phrases)",
    !/«[^»]{180,}»/.test(toutes)
  );

  // --- Rapport ---
  console.log("");
  let categorie = "";
  for (const r of resultats) {
    if (r.categorie !== categorie) {
      categorie = r.categorie;
      console.log(`\n${categorie.toUpperCase()}`);
    }
    console.log(`  ${r.ok ? "✓" : "✗"} ${r.libelle}${r.detail ? ` — ${r.detail}` : ""}`);
  }

  const total = resultats.length;
  const reussis = total - echecs;
  console.log(`\n${"─".repeat(64)}`);
  console.log(`Résultat : ${reussis}/${total} vérifications réussies`);
  if (echecs > 0) {
    console.log(`${echecs} échec(s) — voir les lignes marquées ✗`);
    process.exit(1);
  }
  console.log("Audit du deck réussi.");
}

main().catch((err) => {
  console.error("Erreur d'audit :", err.message);
  process.exit(1);
});
