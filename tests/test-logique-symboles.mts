/*
 * Vérifie les entrées de la page « Les symboles » : la logique et le chapitre existent, les textes sont lisibles
 * (formules entre `$…$`), aucun champ n'est vide.
 *   npx tsx tests/test-logique-symboles.mts
 */
import { PAR_ID } from "../src/lib/logique-formelle/contenu/carte";
import { SYMBOLES } from "../src/lib/logique-formelle/symboles";
import { bilan, verifierTexte } from "./verifier-contenu.mts";

let erreurs = 0;
const faute = (m: string) => {
  erreurs++;
  console.error(`✗ ${m}`);
};
SYMBOLES.forEach((s, i) => {
  const ou = `symbole ${i + 1} (${s.s}, ${s.logique})`;
  const l = PAR_ID.get(s.logique);
  if (!l) return faute(`${ou} : logique inconnue`);
  if (!l.chapitres.some((c) => c.id === s.chapitre)) faute(`${ou} : chapitre inconnu « ${s.chapitre} »`);
  if (!s.s.trim() || !s.nom.trim() || !s.sens.trim()) faute(`${ou} : champ vide`);
  const langage = s.l ?? l.langage;
  verifierTexte(ou, s.sens, langage);
  for (const c of s.confusions ?? []) {
    if (!c.avec.trim() || !c.difference.trim()) faute(`${ou} : confusion incomplète`);
    verifierTexte(`${ou}, confusion avec ${c.avec}`, c.difference, langage);
  }
});
const total = erreurs + bilan.erreurs;
console.log(`${SYMBOLES.length} symboles vérifiés ; ${total} erreur(s), ${bilan.avertissements} avertissement(s).`);
if (total > 0) process.exit(1);
