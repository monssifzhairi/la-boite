// Comparaison côte à côte : versions vectorielles (avant) et planches
// gravées + typographie (après). Une image par spécimen, plus une planche
// de contact des trois.
//
// Usage : NODE_PATH=/tmp/spec/node_modules node comparer.mjs

import sharp from "sharp";
import path from "path";
import fs from "fs";

const ICI = path.dirname(new URL(import.meta.url).pathname);
const AVANT = path.join(ICI, "avant");
const OUT = path.join(ICI, "comparaison");
fs.mkdirSync(OUT, { recursive: true });

const FOND = { r: 23, g: 18, b: 14 }; // encre du deck
const OR = { r: 201, g: 162, b: 39 };
const IVOIRE = { r: 247, g: 241, b: 227 };

const noms = [
  ["ouverture", "OUVERTURE — version vectorielle / planche gravée"],
  ["chapitre", "CHAPITRE VIII — version vectorielle / planche gravée"],
  ["conclusion", "CONCLUSION — version vectorielle / planche gravée"],
];

const L = 1400; // largeur d'une vignette
const H = Math.round((L * 844) / 1500);
const GAP = 26;
const MARGE = 44;
const BANDE = 62;

function etiquette(texte) {
  const larg = texte.length * 11.5 + 44;
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${larg}" height="34">
      <rect width="${larg}" height="34" fill="#c9a227" opacity="0.16"/>
      <text x="22" y="23" font-family="Jost, sans-serif" font-size="15"
        letter-spacing="2.4" fill="#f7f1e3">${texte}</text>
    </svg>`
  );
}

for (const [nom, titre] of noms) {
  const avant = await sharp(path.join(AVANT, `avant-${nom}.png`))
    .resize({ width: L })
    .toBuffer();
  const apres = await sharp(path.join(ICI, `specimen-${nom}.png`))
    .resize({ width: L })
    .toBuffer();

  const W = MARGE * 2 + L * 2 + GAP;
  const Ht = MARGE + BANDE + H + MARGE;

  const tete = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${BANDE}">
      <text x="${MARGE}" y="38" font-family="Jost, sans-serif" font-size="20"
        letter-spacing="3.5" fill="#c9a227">${titre.split("—")[0].trim()}</text>
      <text x="${W - MARGE}" y="38" text-anchor="end" font-family="Jost, sans-serif"
        font-size="15" letter-spacing="2" fill="#f7f1e3" opacity="0.55">AVANT / APRÈS</text>
      <line x1="${MARGE}" y1="${BANDE - 8}" x2="${W - MARGE}" y2="${BANDE - 8}"
        stroke="#c9a227" stroke-width="1" opacity="0.35"/>
    </svg>`
  );

  const compose = [];
  compose.push({ input: tete, left: 0, top: MARGE });
  compose.push({
    input: etiquette("VECTORIEL — VERSION PRÉCÉDENTE"),
    left: MARGE,
    top: MARGE + BANDE,
  });
  compose.push({
    input: etiquette("PLANCHE GRAVÉE — NOUVELLE DIRECTION"),
    left: MARGE + L + GAP,
    top: MARGE + BANDE,
  });
  compose.push({ input: avant, left: MARGE, top: MARGE + BANDE + 40 });
  compose.push({ input: apres, left: MARGE + L + GAP, top: MARGE + BANDE + 40 });

  // cadre doré autour de chaque vignette
  compose.push({
    input: Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${H}">
        <rect x="0.5" y="0.5" width="${L - 1}" height="${H - 1}" fill="none"
          stroke="#c9a227" stroke-width="1" opacity="0.45"/></svg>`
    ),
    left: MARGE,
    top: MARGE + BANDE + 40,
  });
  compose.push({
    input: Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${H}">
        <rect x="0.5" y="0.5" width="${L - 1}" height="${H - 1}" fill="none"
          stroke="#c9a227" stroke-width="1.6" opacity="0.85"/></svg>`
    ),
    left: MARGE + L + GAP,
    top: MARGE + BANDE + 40,
  });

  await sharp({
    create: { width: W, height: Ht, channels: 3, background: FOND },
  })
    .composite(compose)
    .png()
    .toFile(path.join(OUT, `comparaison-${nom}.png`));

  console.log(`comparaison-${nom}.png  ${W}x${Ht}`);
}

// --- planche de contact des trois spécimens
const VIGN = 720;
const VH = Math.round((VIGN * 844) / 1500);
const CW = MARGE * 2 + VIGN * 3 + GAP * 2;
const CH = MARGE * 2 + BANDE + VH;
const contact = [];
contact.push({
  input: Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${CW}" height="${BANDE}">
      <text x="${MARGE}" y="38" font-family="Jost, sans-serif" font-size="20"
        letter-spacing="3.5" fill="#c9a227">TROIS SPÉCIMENS — PLANCHES GRAVÉES</text>
      <line x1="${MARGE}" y1="${BANDE - 8}" x2="${CW - MARGE}" y2="${BANDE - 8}"
        stroke="#c9a227" stroke-width="1" opacity="0.35"/>
    </svg>`
  ),
  left: 0,
  top: MARGE,
});
for (const [i, nom] of ["ouverture", "chapitre", "conclusion"].entries()) {
  const img = await sharp(path.join(ICI, `specimen-${nom}.png`))
    .resize({ width: VIGN })
    .toBuffer();
  const left = MARGE + i * (VIGN + GAP);
  contact.push({ input: img, left, top: MARGE + BANDE });
}
await sharp({ create: { width: CW, height: CH, channels: 3, background: FOND } })
  .composite(contact)
  .png()
  .toFile(path.join(OUT, "contact-trois-specimens.png"));
console.log(`contact-trois-specimens.png  ${CW}x${CH}`);
