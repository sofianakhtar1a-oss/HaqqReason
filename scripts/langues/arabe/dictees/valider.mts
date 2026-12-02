/*
 * Contrôle des dictées arabes d'un niveau (ou de tous) :
 *   npx tsx scripts/langues/arabe/dictees/valider.mts [A1|A2|B1|B2|C1|C2]
 */
import { controlerNiveau, NIVEAUX, type NiveauDictee } from "./controle";

const demandes = (process.argv[2] ? [process.argv[2].toUpperCase()] : [...NIVEAUX]) as NiveauDictee[];
let total = 0;
for (const niveau of demandes) {
  if (!NIVEAUX.includes(niveau)) {
    console.log(`Niveau inconnu : ${niveau}`);
    process.exit(1);
  }
  const { problemes, avertissements } = controlerNiveau(niveau);
  for (const p of problemes) console.log(`✗ ${niveau} ${p}`);
  for (const a of avertissements.slice(0, 20)) console.log(`· ${niveau} ${a}`);
  total += problemes.length;
}
console.log(`${total} problème(s)`);
process.exit(total ? 1 : 0);
