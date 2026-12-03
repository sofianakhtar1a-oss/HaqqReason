/*
 * Écrit la liste des mots arabes déjà présents dans les thèmes (pour la liste de fréquence) :
 *   scripts/langues/arabe/frequence/existants.tsv   (id, arabe, français, nature, niveau)
 *   npx tsx scripts/langues/arabe/frequence/exporter.mts
 */
import { writeFileSync } from "node:fs";
import { ANCIENS_THEMES_AR as THEMES_AR } from "../../../../src/lib/langues/arabe/themes/anciens";

const lignes = ["id\tarabe\tfrançais\tnature\tniveau"];
for (const t of THEMES_AR) for (const e of t.entrees) lignes.push([e.id, e.en, e.fr, e.nature, e.niveau].join("\t"));
writeFileSync("scripts/langues/arabe/frequence/existants.tsv", `${lignes.join("\n")}\n`);
console.log(`${lignes.length - 1} mots exportés`);
