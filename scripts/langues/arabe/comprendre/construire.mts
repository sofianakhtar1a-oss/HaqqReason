/*
 * Range « Comprendre l'arabe » dans le site :
 *   src/lib/langues/arabe/comprendre/racines.json          (les racines et leurs mots, de la plus importante à la moins importante)
 *   src/lib/langues/arabe/comprendre/textes/<id>.json      (chaque texte expliqué mot à mot)
 *   src/lib/langues/arabe/comprendre/textes/catalogue.json (la liste des textes)
 *   src/lib/langues/arabe/comprendre/textes/index.ts       (le chargement de chaque texte, à la demande)
 * Refuse de ranger si le contrôle trouve un problème.
 *   npx tsx scripts/langues/arabe/comprendre/construire.mts
 */
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { controlerRacines, controlerTexte, textes } from "./controle";

const SITE = "src/lib/langues/arabe/comprendre";
mkdirSync(`${SITE}/textes`, { recursive: true });
const nfc = (s: string) => s.normalize("NFC").trim();

const r = controlerRacines();
if (r.problemes.length) {
  console.log(`REFUSÉ (racines) : ${r.problemes.length} problème(s), par exemple : ${r.problemes[0]}`);
  process.exit(1);
}
// Les plus importantes d'abord ; à importance égale, l'ordre des rédacteurs.
const racines = r.racines
  .map((x, k) => ({ x, k }))
  .sort((a, b) => a.x.importance - b.x.importance || a.k - b.k)
  .map(({ x }) => ({ r: x.racine, s: x.sens.trim(), i: x.importance, m: x.mots.map((m) => [nfc(m.ar), m.fr.trim(), nfc(m.scheme), m.note.trim()]) }));
writeFileSync(`${SITE}/racines.json`, `${JSON.stringify(racines)}\n`);
console.log(`OK : ${racines.length} racines, ${racines.reduce((n, x) => n + x.m.length, 0)} mots`);

const NIVEAUX = ["A1", "A2", "B1", "B2", "C1", "C2"];
const catalogue: { id: string; niveau: string; titre: string; titreFr: string; phrases: number }[] = [];
for (const f of readdirSync(`${SITE}/textes`)) if (/^tx-.*\.json$/.test(f)) rmSync(`${SITE}/textes/${f}`);
for (const chemin of textes()) {
  const { texte, problemes } = controlerTexte(chemin);
  if (problemes.length || !texte) {
    console.log(`REFUSÉ ${chemin} : ${problemes.length} problème(s), par exemple : ${problemes[0]}`);
    process.exit(1);
  }
  const sortie = {
    id: texte.id,
    niveau: texte.niveau,
    titre: nfc(texte.titre),
    titreFr: texte.titreFr.trim(),
    phrases: texte.phrases.map((p) => ({ ar: nfc(p.ar), fr: p.fr.trim(), remarque: p.remarque.trim(), mots: p.mots.map((m) => [nfc(m.ar), m.fr.trim(), m.role, m.racine, (m.note ?? "").trim()]) })),
    questions: texte.questions,
  };
  writeFileSync(`${SITE}/textes/${texte.id}.json`, `${JSON.stringify(sortie)}\n`);
  catalogue.push({ id: texte.id, niveau: texte.niveau, titre: sortie.titre, titreFr: sortie.titreFr, phrases: sortie.phrases.length });
}
catalogue.sort((a, b) => NIVEAUX.indexOf(a.niveau) - NIVEAUX.indexOf(b.niveau) || a.id.localeCompare(b.id));
writeFileSync(`${SITE}/textes/catalogue.json`, `${JSON.stringify(catalogue, null, 1)}\n`);
writeFileSync(
  `${SITE}/textes/index.ts`,
  `/* Généré par scripts/langues/arabe/comprendre/construire.mts : ne pas modifier à la main. */
import type { TexteExplique } from "../types";

/** Chaque texte se charge à la demande (le parcours reste léger). */
export const TEXTES: Record<string, () => Promise<TexteExplique>> = {
${catalogue.map((c) => `  "${c.id}": () => import("./${c.id}.json").then((m) => m.default as unknown as TexteExplique),`).join("\n")}
};
`,
);
console.log(`OK : ${catalogue.length} textes`);
