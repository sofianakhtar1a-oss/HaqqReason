/*
 * Range la liste de fréquence dans le site : src/lib/langues/arabe/themes/frequence.ts
 * (une ligne par mot, du plus courant au plus rare : « =identifiant » pour un mot déjà présent dans un
 * thème, sa fiche complète pour un mot nouveau). L'ordre : la classe de fréquence (classes/*.txt), puis
 * le rang de la liste ; les rangs supprimés à la relecture (corrections.json) sont écartés. Le niveau d'un
 * mot nouveau suit sa classe. Refuse de ranger si la liste ou les fiches ne passent pas le contrôle.
 *   npx tsx scripts/langues/arabe/frequence/construire.mts
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { DOSSIER, lireExistants, lireFiches, lireListe } from "./controle";

const liste = lireListe();
const fiches = lireFiches(liste.lignes);
const problemes = [...liste.problemes, ...fiches.problemes, ...(fiches.manquants.length ? [`${fiches.manquants.length} fiche(s) manquante(s)`] : [])];
if (problemes.length) {
  console.log(`REFUSÉ : ${problemes.length} problème(s), par exemple : ${problemes[0]}`);
  process.exit(1);
}
const corrections = JSON.parse(readFileSync(`${DOSSIER}/corrections.json`, "utf8")) as { supprimer: number[] };
const supprimes = new Set(corrections.supprimer);
const classes = new Map<number, number>();
for (const f of readdirSync(`${DOSSIER}/classes`).filter((x) => /^\d+\.txt$/.test(x)))
  for (const l of readFileSync(`${DOSSIER}/classes/${f}`, "utf8").split("\n")) {
    const m = /^\s*(\d+)\s*\|\s*([1-7])\s*$/.exec(l);
    if (m) classes.set(Number(m[1]), Number(m[2]));
  }
const sansClasse = liste.lignes.filter((l) => !classes.has(l.rang)).map((l) => l.rang);
if (sansClasse.length) {
  console.log(`REFUSÉ : ${sansClasse.length} rang(s) sans classe, par exemple ${sansClasse.slice(0, 5).join(", ")}`);
  process.exit(1);
}
const existants = lireExistants();
const NIVEAU_DE_CLASSE = ["", "A1", "A1", "A2", "B1", "B2", "C1", "C2"];

const ordre = liste.lignes.filter((l) => !supprimes.has(l.rang)).sort((a, b) => classes.get(a.rang)! - classes.get(b.rang)! || a.rang - b.rang);
const vus = new Set<string>();
const lignes: string[] = [];
let repris = 0;
for (const l of ordre) {
  if (l.reprise && l.reprise !== "≠") {
    if (!existants.has(l.reprise) || vus.has(l.reprise)) continue;
    vus.add(l.reprise);
    lignes.push(`=${l.reprise}`);
    repris++;
    continue;
  }
  const f = fiches.fiches.get(l.rang)!;
  const niveau = NIVEAU_DE_CLASSE[classes.get(l.rang)!];
  for (const champ of [f.fr, f.translit, f.formes, f.exFr]) if (champ.includes("`") || champ.includes("${")) throw new Error(`Rang ${l.rang} : signe interdit`);
  lignes.push([f.ar, f.fr, f.nature, niveau, f.translit, f.formes, f.exAr, f.exFr].join(" | "));
}
const entete = `/*
 * Les mots arabes par fréquence, du plus courant au plus rare (${lignes.length} mots, dont ${repris} déjà dans un thème).
 * Généré par scripts/langues/arabe/frequence/construire.mts : ne pas modifier à la main.
 * « =identifiant » : le mot d'un thème, repris tel quel ; sinon, sa fiche (même format que les thèmes).
 */
export const FREQUENCE_AR = \`
${lignes.join("\n")}
\`;
`;
writeFileSync("src/lib/langues/arabe/themes/frequence.ts", entete);
console.log(`OK : ${lignes.length} mots (${repris} repris, ${lignes.length - repris} nouveaux), ${supprimes.size} rangs écartés`);
if (!existsSync("src/lib/langues/arabe/themes/frequence.ts")) process.exit(1);
