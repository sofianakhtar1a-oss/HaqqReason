/*
 * La vérification de tout le contenu publié de l'espace « Logique » (voir verifier-contenu.mts).
 *   npx tsx tests/test-logique-contenu.mts [logique]
 */
import { toutLeContenu } from "../src/lib/logique-formelle/contenu";
import { toutLaPhilosophie } from "../src/lib/logique-formelle/philosophie";
import { bilan, verifierChapitre } from "./verifier-contenu.mts";

const filtre = process.argv[2];
for (const { logique, chapitres } of [...toutLeContenu(), ...toutLaPhilosophie()]) {
  if (filtre && logique.id !== filtre) continue;
  const prevus = new Set(logique.chapitres.map((c) => c.id));
  const vus = new Set<string>();
  for (const c of chapitres) {
    if (vus.has(c.id)) {
      bilan.erreurs++;
      console.error(`✗ ${logique.id} : chapitre en double ${c.id}`);
    }
    vus.add(c.id);
    verifierChapitre(logique.id, logique.langage, c, prevus);
  }
  const ordre = chapitres.map((c) => logique.chapitres.findIndex((x) => x.id === c.id));
  if (ordre.some((x, i) => i > 0 && x < ordre[i - 1])) {
    bilan.erreurs++;
    console.error(`✗ ${logique.id} : les chapitres ne suivent pas l'ordre de la carte`);
  }
}
console.log(`${bilan.chapitres} chapitres, ${bilan.exercices} exercices vérifiés ; ${bilan.erreurs} erreur${bilan.erreurs > 1 ? "s" : ""}, ${bilan.avertissements} avertissement${bilan.avertissements > 1 ? "s" : ""}.`);
if (bilan.erreurs > 0) process.exit(1);
