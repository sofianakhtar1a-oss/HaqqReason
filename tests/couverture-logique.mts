/*
 * La liste de couverture du module « Logique formelle » : pour chaque logique de la carte et chaque chapitre, les
 * notions et les exercices qui les travaillent (par niveau). Écrit docs/LOGIQUE-COUVERTURE.md et échoue si une
 * notion a moins de deux exercices, si un chapitre de la carte publiée manque, ou si un exercice ne vise aucune
 * notion déclarée.
 *
 *   npx tsx tests/couverture-logique.mts
 */
import { writeFileSync } from "node:fs";
import { toutLeContenu } from "../src/lib/logique-formelle/contenu/index";

const lignes: string[] = [
  "# La couverture du module « Logique formelle »",
  "",
  "Engendré par `npx tsx tests/couverture-logique.mts` à partir du contenu publié : pour chaque notion, le nombre",
  "d'exercices qui la travaillent, et leurs niveaux (1 facile → 5 difficile). Une notion doit en avoir au moins deux.",
  "",
];
let trous = 0;
let totalExercices = 0;
let totalNotions = 0;
const publiees: string[] = [];
const enPreparation: string[] = [];

for (const { logique, chapitres } of toutLeContenu()) {
  if (!chapitres.length) {
    enPreparation.push(logique.nom);
    continue;
  }
  publiees.push(logique.nom);
  const ecrits = new Map(chapitres.map((c) => [c.id, c]));
  const exercices = chapitres.reduce((n, c) => n + c.exercices.length, 0);
  lignes.push(`## ${logique.nom}`, "", `${chapitres.length} chapitres sur ${logique.chapitres.length}, ${exercices} exercices.`, "");
  for (const prevu of logique.chapitres) {
    const c = ecrits.get(prevu.id);
    if (!c) {
      lignes.push(`### ${prevu.titre} — MANQUE`, "");
      trous++;
      continue;
    }
    lignes.push(`### ${c.titre}`, "");
    const declarees = new Set(c.notions.map((n) => n.id));
    for (const e of c.exercices) {
      for (const n of e.notions) {
        if (!declarees.has(n)) {
          lignes.push(`- **Exercice ${e.id} : notion inconnue « ${n} »**`);
          trous++;
        }
      }
    }
    for (const n of c.notions) {
      const es = c.exercices.filter((e) => e.notions.includes(n.id));
      const niveaux = [...new Set(es.map((e) => e.niveau))].sort().join(", ");
      const manque = es.length < 2 ? " — **TROU**" : "";
      if (manque) trous++;
      lignes.push(`- ${n.nom.replace(/\$/g, "")} : ${es.length} exercice${es.length > 1 ? "s" : ""} (niveaux ${niveaux || "aucun"})${manque}`);
      totalNotions++;
    }
    totalExercices += c.exercices.length;
    lignes.push("");
  }
}

lignes.splice(
  5,
  0,
  `**Bilan** : ${publiees.length} logique${publiees.length > 1 ? "s" : ""} publiée${publiees.length > 1 ? "s" : ""}, ${totalNotions} notions, ${totalExercices} exercices, ${trous} trou${trous > 1 ? "s" : ""}.`,
  "",
  enPreparation.length ? `En préparation : ${enPreparation.join(", ")}.` : "Toutes les logiques de la carte sont publiées.",
  "",
);
writeFileSync(new URL("../docs/LOGIQUE-COUVERTURE.md", import.meta.url), lignes.join("\n"));
console.log(`${publiees.length} logique(s) publiée(s), ${totalNotions} notions, ${totalExercices} exercices ; ${trous} trou(s).`);
if (trous) process.exit(1);
