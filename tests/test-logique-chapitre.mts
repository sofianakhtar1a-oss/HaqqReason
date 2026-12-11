/*
 * Vérifie un seul fichier de chapitre (avant de l'inscrire dans l'index de sa logique, ou de son domaine pour
 * l'espace « Philosophie »).
 *   npx tsx tests/test-logique-chapitre.mts <logique> src/lib/logique-formelle/contenu/<logique>/<chapitre>.ts
 */
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { PAR_ID } from "../src/lib/logique-formelle/contenu/carte";
import { PAR_ID_PHILO } from "../src/lib/logique-formelle/philosophie/carte";
import type { Chapitre } from "../src/lib/logique-formelle/contenu/types";
import { bilan, verifierChapitre } from "./verifier-contenu.mts";

const [logiqueId, fichier] = process.argv.slice(2);
const logique = PAR_ID.get(logiqueId) ?? PAR_ID_PHILO.get(logiqueId);
if (!logique || !fichier) {
  console.error("Usage : npx tsx tests/test-logique-chapitre.mts <logique> <fichier.ts>");
  process.exit(2);
}
const exporte = (await import(pathToFileURL(resolve(fichier)).href)) as Record<string, unknown>;
const chapitres = Object.values(exporte).filter((x): x is Chapitre => Boolean(x && typeof x === "object" && "sections" in (x as object) && "exercices" in (x as object)));
if (chapitres.length === 0) {
  console.error("Aucun chapitre exporté dans ce fichier.");
  process.exit(2);
}
const prevus = new Set(logique.chapitres.map((c) => c.id));
for (const c of chapitres) verifierChapitre(logique.id, logique.langage, c, prevus);
console.log(`${bilan.chapitres} chapitre(s), ${bilan.exercices} exercices vérifiés ; ${bilan.erreurs} erreur(s), ${bilan.avertissements} avertissement(s).`);
if (bilan.erreurs > 0) process.exit(1);
