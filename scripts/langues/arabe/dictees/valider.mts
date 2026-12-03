/*
 * Contrôle des dictées arabes d'un niveau (ou de tous) ; --longues : la série longue.
 *   npx tsx scripts/langues/arabe/dictees/valider.mts [--longues] [A1|A2|B1|B2|C1|C2]
 */
import { existsSync } from "node:fs";
import { cheminSortie, controlerNiveau, NIVEAUX, type NiveauDictee } from "./controle";

const args = process.argv.slice(2);
const longues = args.includes("--longues");
const niveau = args.find((a) => !a.startsWith("--"));
const demandes = (niveau ? [niveau.toUpperCase()] : NIVEAUX.filter((n) => !longues || existsSync(cheminSortie(n, true)))) as NiveauDictee[];
let total = 0;
for (const n of demandes) {
  if (!NIVEAUX.includes(n)) {
    console.log(`Niveau inconnu : ${n}`);
    process.exit(1);
  }
  const { problemes, avertissements } = controlerNiveau(n, longues);
  for (const p of problemes) console.log(`✗ ${n} ${p}`);
  for (const a of avertissements.slice(0, 20)) console.log(`· ${n} ${a}`);
  total += problemes.length;
}
console.log(`${total} problème(s)`);
process.exit(total ? 1 : 0);
