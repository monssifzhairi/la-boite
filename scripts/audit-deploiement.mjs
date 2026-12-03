#!/usr/bin/env node
/**
 * Audit automatisé du déploiement Vercel (Phase 1).
 *
 * Vérifie, sur le site réellement déployé :
 *  - la disponibilité et le statut HTTP de chaque route ;
 *  - la langue (lang="fr"), le titre, la description, les balises Open Graph ;
 *  - l'unicité du <h1>, la présence du lien d'évitement, des repères ARIA ;
 *  - la présence de robots.txt, sitemap.xml, manifest et icône ;
 *  - la présence des polices auto-hébergées ;
 *  - qu'aucune page ne contient de texte anglais d'interface.
 *
 * Usage : node scripts/audit-deploiement.mjs [baseUrl]
 * Aucune dépendance externe : fetch natif de Node 18+.
 */

const BASE = process.argv[2] ?? "https://la-boite-a-merveilles.vercel.app";

const ROUTES = [
  { path: "/", h1: "La Boîte à Merveilles", titre: "La Boîte à Merveilles — Ahmed Sefrioui" },
  { path: "/roman", h1: "Le Roman", titre: "Le Roman · La Boîte à Merveilles" },
  { path: "/chapitres", h1: "Les 12 Chapitres", titre: "Les 12 Chapitres · La Boîte à Merveilles" },
  { path: "/personnages", h1: "Les Personnages", titre: "Les Personnages · La Boîte à Merveilles" },
  { path: "/fes", h1: "Explorer Fès", titre: "Explorer Fès · La Boîte à Merveilles" },
  { path: "/analyse", h1: "Analyse Littéraire", titre: "Analyse Littéraire · La Boîte à Merveilles" },
  { path: "/academie", h1: "L'Académie", titre: "L'Académie · La Boîte à Merveilles" },
  { path: "/a-propos", h1: "À propos et sources", titre: "À propos et sources · La Boîte à Merveilles" },
];

const resultats = [];
let echecs = 0;

function verifier(categorie, libelle, ok, detail = "") {
  resultats.push({ categorie, libelle, ok, detail });
  if (!ok) echecs += 1;
}

async function recuperer(path) {
  const res = await fetch(`${BASE}${path}`, {
    redirect: "manual",
    headers: { "user-agent": "la-boite-audit/1.0" },
  });
  return { status: res.status, texte: await res.text(), entetes: res.headers };
}

function extraire(html, motif) {
  const m = html.match(motif);
  return m ? m[1] : null;
}

/** Normalise le texte HTML : entités, apostrophes typographiques, espaces. */
function normaliser(texte) {
  return (texte ?? "")
    .replace(/&#x27;|&#39;|&apos;|&rsquo;|\u2019/g, "'")
    .replace(/&eacute;/g, "é")
    .replace(/&agrave;/g, "à")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

async function main() {
  console.log(`Audit du déploiement : ${BASE}\n`);

  // --- 1. Page inexistante : doit renvoyer 404 ---
  const inconnue = await recuperer("/page-inexistante-audit");
  verifier("HTTP", "Page inexistante → statut 404", inconnue.status === 404, `statut ${inconnue.status}`);
  verifier(
    "404",
    "Page 404 en français",
    inconnue.texte.includes("Page introuvable") && inconnue.texte.includes('lang="fr"'),
    ""
  );

  // --- 2. Ressources techniques ---
  for (const chemin of ["/robots.txt", "/sitemap.xml", "/manifest.webmanifest", "/icon.svg"]) {
    const r = await recuperer(chemin);
    verifier("Ressources", `${chemin} accessible`, r.status === 200, `statut ${r.status}`);
  }

  const robots = await recuperer("/robots.txt");
  verifier("SEO", "robots.txt autorise l'indexation et déclare le sitemap",
    robots.texte.includes("Allow: /") && robots.texte.includes("Sitemap:"));

  const sitemap = await recuperer("/sitemap.xml");
  const nbUrls = (sitemap.texte.match(/<loc>/g) ?? []).length;
  verifier("SEO", "sitemap.xml contient les 8 URL", nbUrls === 8, `${nbUrls} URL`);

  // --- 3. Pages ---
  for (const route of ROUTES) {
    const page = await recuperer(route.path);
    verifier("HTTP", `${route.path} → statut 200`, page.status === 200, `statut ${page.status}`);
    if (page.status !== 200) continue;

    const html = page.texte;
    const h1s = html.match(/<h1[\s>]/g) ?? [];
    verifier("Structure", `${route.path} : un seul <h1>`, h1s.length === 1, `${h1s.length} trouvé(s)`);
    verifier(
      "Structure",
      `${route.path} : contenu du <h1>`,
      normaliser(extraire(html, /<h1[^>]*>([\s\S]*?)<\/h1>/)).includes(normaliser(route.h1)),
      route.h1
    );
    verifier("SEO", `${route.path} : <title> attendu`,
      normaliser(extraire(html, /<title>([\s\S]*?)<\/title>/)) === normaliser(route.titre));
    verifier("SEO", `${route.path} : description présente`,
      Boolean(extraire(html, /<meta name="description" content="([^"]+)"/)));
    verifier("SEO", `${route.path} : Open Graph (titre + description)`,
      html.includes('property="og:title"') && html.includes('property="og:description"'));
    verifier("Langue", `${route.path} : lang="fr"`, html.includes('<html lang="fr"'));
    verifier("Accessibilité", `${route.path} : lien d'évitement`,
      html.includes('href="#contenu"') && html.includes('id="contenu"'));
    verifier("Accessibilité", `${route.path} : repères sémantiques`,
      html.includes("<header") && html.includes("<main") && html.includes("<footer"));
    verifier("Accessibilité", `${route.path} : navigation étiquetée`,
      html.includes('aria-label="Navigation principale"'));
  }

  // --- 4. Polices auto-hébergées ---
  const accueil = await recuperer("/");
  const polices = [...new Set(accueil.texte.match(/\/_next\/static\/media\/[^"']+\.woff2/g) ?? [])];
  verifier("Performance", "Polices auto-hébergées présentes", polices.length >= 4, `${polices.length} fichiers`);
  const preloads = (accueil.texte.match(/rel="preload"[^>]+\.woff2/g) ?? []).length;
  verifier("Performance", "Polices critiques préchargées", preloads >= 4, `${preloads} préchargements`);
  verifier(
    "Performance",
    "Pas de chargement de police externe (Google Fonts)",
    !accueil.texte.includes("fonts.googleapis.com") && !accueil.texte.includes("fonts.gstatic.com")
  );

  // --- 5. Cohérence de la langue : aucun texte d'interface anglais connu ---
  const anglaisConnus = ["Loading...", "Page not found", "Something went wrong", "Read more", "Skip to content"];
  const textesVisibles = accueil.texte.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
  const fuites = anglaisConnus.filter((t) => textesVisibles.includes(t));
  verifier("Langue", "Aucun texte d'interface anglais détecté", fuites.length === 0, fuites.join(", "));

  // --- 6. Compteur de sources ---
  const apropos = await recuperer("/a-propos");
  const sources = new Set(apropos.texte.match(/>S\d+</g) ?? []);
  verifier("Contenu", "Registre des sources : 18 références", sources.size === 18, `${sources.size} trouvées`);
  const liensExternes = apropos.texte.match(/target="_blank"/g) ?? [];
  verifier("Contenu", "Liens de sources ouvrables (target=_blank)", liensExternes.length === 18, `${liensExternes.length}`);
  verifier(
    "Sécurité",
    "Liens externes protégés (rel=noopener)",
    (apropos.texte.match(/rel="noopener noreferrer"/g) ?? []).length === 18
  );
  // Le registre s'enrichit au fil des phases (D9, D10 en Phase 2) : on vérifie
  // que la liste est continue et complète, pas qu'elle s'arrête à un numéro fixe.
  const incertitudes = new Set((apropos.texte.match(/>D\d+</g) ?? []).map((t) => t.slice(1, -1)));
  const numeros = [...incertitudes].map((d) => Number(d.slice(1))).sort((a, b) => a - b);
  const continu = numeros.length > 0 && numeros.every((n, i) => n === i + 1);
  verifier(
    "Contenu",
    "Incertitudes documentées, liste continue à partir de D1",
    continu,
    `D1–D${numeros.length} (${numeros.length} entrées)`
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
  console.log("Audit réussi.");
}

main().catch((err) => {
  console.error("Erreur d'audit :", err.message);
  process.exit(1);
});
