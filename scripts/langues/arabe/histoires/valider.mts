/*
 * Contrôle d'une histoire arabe (ou d'un seul de ses lots, ou de toutes) :
 *   npx tsx scripts/langues/arabe/histoires/valider.mts [<id> [pages-NN.json]]
 */
import { existsSync, readdirSync } from "node:fs";
import { controlerHistoire, DOSSIER } from "./controle";

const [id, lot] = process.argv.slice(2);
const ids = id ? [id] : existsSync(`${DOSSIER}/sortie`) ? readdirSync(`${DOSSIER}/sortie`) : [];
let total = 0;
for (const x of ids) {
  const { problemes, pages, mots } = controlerHistoire(x, lot);
  for (const p of problemes.slice(0, 60)) console.log(`✗ ${p}`);
  if (problemes.length > 60) console.log(`… et ${problemes.length - 60} autre(s)`);
  console.log(`${x} : ${pages} page(s), ${mots} mots`);
  total += problemes.length;
}
console.log(`${total} problème(s)`);
process.exit(total ? 1 : 0);
