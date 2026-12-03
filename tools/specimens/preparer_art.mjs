// Prépare les illustrations pour la projection.
//
// Trois opérations, faites en pixels (sharp, `linear`, ne donne pas le
// résultat attendu en sRGB : il travaille en espace linéaire) :
//   1. rogner le filet doré de la gravure ;
//   2. ramener le papier de la planche exactement sur celui de la page,
//      par un gain par canal (rapport des deux papiers mesurés) ;
//   3. fondre les bords vers le papier de la page, pour qu'il ne reste
//      aucune couture quand la planche est posée sur la page.
// Sortie : JPEG qualité 86, 1760 px de large (2x l'affichage maximal).
//
// Usage : NODE_PATH=/tmp/spec/node_modules node preparer_art.mjs

import sharp from "sharp";
import fs from "fs";
import path from "path";

const ICI = path.dirname(new URL(import.meta.url).pathname);
const SRC = path.join(ICI, "art");
const OUT = path.join(SRC, "plates");
fs.mkdirSync(OUT, { recursive: true });

// Papiers mesurés.
const PAGE = { r: 236, g: 226, b: 207 }; // papier de la page (specimen)
const PLANCHE = { r: 246, g: 238, b: 218 }; // papier de la gravure générée

const LARGEUR = 1760; // 2x l'affichage maximal (880 px)
const FONDU = 26; // px de fondu de bord

// nom de fichier source -> nom de sortie (= nom de la planche dans le deck)
const planches = [
  ["ouverture-boite.png", "ouverture"],
  ["chapitre-bracelets.png", "chapitre"],
  ["conclusion-lumiere.png", "conclusion"],
  // archétypes validés
  ["chapitre-lampe.png", "lampe"],
  ["visiteuses.png", "visiteuses"],
  // jeu des 25 diapositives
  ["s02-tresors.png", "s02-tresors"],
  ["s03-sefrioui.png", "s03-sefrioui"],
  ["s04-grain-de-vie.png", "s04-grain-de-vie"],
  ["s05-protectorat.png", "s05-protectorat"],
  ["s06-dar-chouafa.png", "s06-dar-chouafa"],
  ["s07-dar-chouafa-nuit.png", "s07-dar-chouafa-nuit"],
  ["s08-sanctuaire.png", "s08-sanctuaire"],
  ["s09-lampe.png", "s09-lampe"],
  ["s10-desapparition.png", "s10-desapparition"],
  // recadrages pour la composition en bandeau
  ["s11-coiffeur.png", "chapitre-5"],
  ["s12-kissaria.png", "chapitre-6"],
  ["s13-achoura.png", "chapitre-7"],
  ["s14-ruine.png", "chapitre-9"],
  ["s15-voyant.png", "chapitre-10"],
  ["s16-retour.png", "chapitre-12"],
  ["s17-chronologie.png", "chronologie"],
  ["s18-parents.png", "personnages"],
  ["s19-quartier.png", "quartier"],
  ["s20-themes.png", "themes"],
  ["s21-analyse.png", "analyse"],
  ["s22-quiz.png", "quiz"],
];

// Détecte le filet doré de la planche et renvoie la boîte à conserver.
async function sans_filet(chemin) {
  const { data, info } = await sharp(chemin)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: W, height: H, channels: C } = info;
  const lum = (x, y) => {
    const i = (y * W + x) * C;
    return (data[i] + data[i + 1] + data[i + 2]) / 3;
  };
  const parcours = Math.round(Math.min(W, H) * 0.1);
  const seuil = 205;
  const dernier = (depuis, sens, fn) => {
    let d = depuis;
    for (let i = 0; i < parcours; i++) if (fn(i)) d = depuis + sens * i;
    return d;
  };
  const y0 = Math.round(H / 2);
  const x0 = Math.round(W / 2);

  const gauche = dernier(0, 1, (i) => lum(i, y0) < seuil);
  const droite = dernier(W - 1, -1, (i) => lum(W - 1 - i, y0) < seuil);
  const haut = dernier(0, 1, (i) => lum(x0, i) < seuil);
  const bas = dernier(H - 1, -1, (i) => lum(x0, H - 1 - i) < seuil);

  const p = 3; // on laisse respirer le papier après le filet
  return {
    left: gauche + p,
    top: haut + p,
    width: W - gauche - p - (W - 1 - droite) - p,
    height: H - haut - p - (H - 1 - bas) - p,
  };
}

const lisse = (t) => t * t * (3 - 2 * t); // smoothstep

for (const [fichier, nom, options = {}] of planches) {
  const boite = await sans_filet(path.join(SRC, fichier));

  let base = sharp(path.join(SRC, fichier)).extract(boite);
  if (options.crop) {
    const [cx, cy, cw, ch] = options.crop;
    base = sharp(path.join(SRC, fichier))
      .extract(boite)
      .extract({
        left: Math.round(boite.width * cx),
        top: Math.round(boite.height * cy),
        width: Math.round(boite.width * cw),
        height: Math.round(boite.height * ch),
      });
  }
  // align "bas" : on garde une image haute et on letra le recadrage final
  const { data, info } = await base
    .resize({ width: LARGEUR, kernel: "lanczos3" })
    .flatten({ background: PLANCHE })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const W = info.width;
  const H = info.height;
  const C = info.channels;

  const gr = PAGE.r / PLANCHE.r;
  const gg = PAGE.g / PLANCHE.g;
  const gb = PAGE.b / PLANCHE.b;
  const cible = [PAGE.r, PAGE.g, PAGE.b];

  const out = Buffer.alloc(W * H * 3);

  for (let y = 0; y < H; y++) {
    const dy = Math.min(y, H - 1 - y);
    const fy = dy < FONDU ? lisse(dy / FONDU) : 1;
    for (let x = 0; x < W; x++) {
      const dx = Math.min(x, W - 1 - x);
      const f = fy * (dx < FONDU ? lisse(dx / FONDU) : 1);

      const i = (y * W + x) * C;
      const o = (y * W + x) * 3;
      const src = [data[i] * gr, data[i + 1] * gg, data[i + 2] * gb];
      for (let c = 0; c < 3; c++) {
        const v = src[c] * f + cible[c] * (1 - f);
        out[o + c] = v > 255 ? 255 : v;
      }
    }
  }

  const dest = path.join(OUT, `${nom}.jpg`);
  await sharp(out, { raw: { width: W, height: H, channels: 3 } })
    .jpeg({ quality: 86, chromaSubsampling: "4:4:4", mozjpeg: true })
    .toFile(dest);

  const st = fs.statSync(dest);
  console.log(`${nom}.jpg  ${W}x${H}  ${Math.round(st.size / 1024)} Ko`);
}
