// Rend les SVG du miroir en PNG (1500 px de large).
import { execSync } from "node:child_process";
import { readdirSync } from "node:fs";
const ici = new URL(".", import.meta.url).pathname.replace(/\/$/, "");
const fichiers = readdirSync(`${ici}/miroir`).filter((f) => f.endsWith(".svg")).sort();
for (const f of fichiers) {
  const png = f.replace(/\.svg$/, ".png");
  execSync(
    `node -e "require('sharp')('${ici}/miroir/${f}').resize(1500).png().toFile('${ici}/miroir/${png}').then(()=>{})"`,
    { stdio: ["ignore","ignore","ignore"], env: process.env }
  );
  process.stdout.write(".");
}
console.log(`\n${fichiers.length} PNG rendus`);
