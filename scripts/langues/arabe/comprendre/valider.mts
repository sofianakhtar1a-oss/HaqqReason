/*
 * Contrôle de « Comprendre l'arabe » :
 *   npx tsx scripts/langues/arabe/comprendre/valider.mts racines
 *   npx tsx scripts/langues/arabe/comprendre/valider.mts textes [<id>]
 */
import { controlerRacines, controlerTexte, DOSSIER, textes } from "./controle";

const [quoi, id] = process.argv.slice(2);
let total = 0;
if (quoi === "racines") {
  const r = controlerRacines();
  for (const p of r.problemes.slice(0, 80)) console.log(`✗ ${p}`);
  if (r.problemes.length > 80) console.log(`… et ${r.problemes.length - 80} autre(s)`);
  for (const a of r.avis.slice(0, 25)) console.log(`· ${a}`);
  console.log(`${r.racines.length} racines, ${r.racines.reduce((n, x) => n + (x.mots?.length ?? 0), 0)} mots`);
  total = r.problemes.length;
} else if (quoi === "textes") {
  const liste = id ? [`${DOSSIER}/textes/${id}.json`] : textes();
  for (const f of liste) {
    const r = controlerTexte(f);
    for (const p of r.problemes.slice(0, 40)) console.log(`✗ ${p}`);
    total += r.problemes.length;
  }
  console.log(`${liste.length} texte(s)`);
} else {
  console.log("Usage : valider.mts racines | textes [<id>]");
  process.exit(2);
}
console.log(`${total} problème(s)`);
process.exit(total ? 1 : 0);
