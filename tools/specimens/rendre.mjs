/**
 * Rend les spécimens SVG en PNG, pour la revue visuelle.
 * Usage : node rendre.mjs
 *
 * Dépend de `sharp` (résolution SVG par libvips). Installé hors du projet :
 *   cd /tmp && npm install sharp
 * puis : NODE_PATH=/tmp/node_modules node rendre.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";

const ici = new URL(".", import.meta.url).pathname;
const dest = ici.replace(/\/$/, "");

const noms = ["ouverture", "chapitre", "conclusion"];

for (const nom of noms) {
  const svg = `${dest}/specimen-${nom}.svg`;
  const png = `${dest}/specimen-${nom}.png`;
  execSync(
    `node -e "const s=require('sharp');s('${svg}').resize(1500).png().toFile('${png}').then(i=>console.log('${nom}',i.width+'x'+i.height))"`,
    { stdio: "inherit", env: process.env }
  );
}
