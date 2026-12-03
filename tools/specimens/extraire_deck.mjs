// Extrait le deck (storyline.ts) en JSON pour le miroir de rendu.
// Les types et le contenu ne sont pas dupliqués : ce script lit la source.
// Usage : NODE_PATH=/tmp/spec/node_modules node extraire_deck.mjs

import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const ICI = path.dirname(new URL(import.meta.url).pathname);
const SRC = path.join(ICI, "../../src/content/presentation/storyline.ts");
const PLATES = path.join(ICI, "../../src/content/presentation/plates.ts");

const source = readFileSync(SRC, "utf8");

// Le fichier est un module TS : on isole le tableau SLIDES et on l'évalue
// dans un contexte contrôlé (objet littéral, sans dépendance).
const debut = source.indexOf("export const SLIDES: Slide[] = [");
const fin = source.lastIndexOf("];");
const corps = source.slice(debut + "export const SLIDES: Slide[] = ".length, fin + 1);

// eslint-disable-next-line no-new-func
const slides = new Function(`return ${corps.replace(/:\s*Slide\[\]/, "")}`)();

// Le registre des planches : on lit les clés et les champs utiles.
const platesSrc = readFileSync(PLATES, "utf8");
const plates = {};
for (const m of platesSrc.matchAll(
  /"?'?([\w-]+)"?'?:\s*\{\s*fichier:\s*"([^"]+)",\s*mode:\s*"([^"]+)",\s*legende:\s*"((?:[^"\\]|\\.)*)",\s*papier:\s*"([^"]+)"(?:,\s*cadrage:\s*"([^"]+)")?/g
)) {
  plates[m[1]] = {
    fichier: m[2],
    mode: m[3],
    legende: m[4].replace(/\\"/g, '"'),
    papier: m[5],
    cadrage: m[6] ?? "center",
  };
}

writeFileSync(
  path.join(ICI, "deck.json"),
  JSON.stringify({ slides, plates }, null, 1),
  "utf8"
);
console.log(`${slides.length} diapositives, ${Object.keys(plates).length} planches`);
