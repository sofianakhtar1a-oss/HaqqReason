/*
 * Contrôle de la liste de fréquence arabe.
 *   npx tsx scripts/langues/arabe/frequence/valider.mts liste
 *   npx tsx scripts/langues/arabe/frequence/valider.mts fiches [<rang de début> <rang de fin>]
 * « fiches » contrôle aussi la liste, puis les fiches des mots nouveaux (entre deux rangs si on les donne :
 * seuls les manques de cet intervalle sont alors signalés).
 */
import { lireFiches, lireListe } from "./controle";

const [etape = "liste", debut, fin] = process.argv.slice(2);
const liste = lireListe();
let total = liste.problemes.length;
for (const p of liste.problemes.slice(0, 80)) console.log(`✗ ${p}`);
if (liste.problemes.length > 80) console.log(`… et ${liste.problemes.length - 80} autre(s) dans la liste`);
const nouveaux = liste.lignes.filter((l) => !l.reprise || l.reprise === "≠").length;
console.log(`Liste : ${liste.lignes.length} mots, dont ${liste.lignes.length - nouveaux} déjà dans les thèmes et ${nouveaux} nouveaux`);

if (etape === "fiches") {
  const a = debut ? Number(debut) : 1;
  const b = fin ? Number(fin) : Number.POSITIVE_INFINITY;
  const r = lireFiches(liste.lignes);
  const dedans = (ou: string, rang?: number) => rang === undefined || (rang >= a && rang <= b);
  const problemes = r.problemes.filter((p) => {
    const m = /rang (\d+)/.exec(p);
    return !debut || !m || dedans(p, Number(m[1]));
  });
  for (const p of problemes.slice(0, 80)) console.log(`✗ ${p}`);
  if (problemes.length > 80) console.log(`… et ${problemes.length - 80} autre(s)`);
  for (const x of r.avis.slice(0, 30)) console.log(`· ${x}`);
  const manquants = r.manquants.filter((n) => n >= a && n <= b);
  if (manquants.length) console.log(`✗ ${manquants.length} fiche(s) manquante(s), par exemple rangs ${manquants.slice(0, 15).join(", ")}`);
  console.log(`Fiches : ${r.fiches.size} écrites`);
  total += problemes.length + (manquants.length ? 1 : 0);
}
console.log(`${total} problème(s)`);
process.exit(total ? 1 : 0);
