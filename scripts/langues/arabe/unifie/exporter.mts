/*
 * Le vocabulaire arabe unifié : ce que les rédacteurs ont sous les yeux.
 *   npx tsx scripts/langues/arabe/unifie/exporter.mts
 * Écrit dans scripts/langues/arabe/unifie/ :
 *   existants.tsv   tous les mots arabes déjà là (thèmes et liste de fréquence), un par ligne ;
 *   a-classer/NN.tsv  les mots à ranger dans un thème (ceux de la liste de fréquence, et ceux des
 *                     thèmes dont une partie part dans un thème nouveau) ;
 *   candidats/NN.tsv  les sens du parcours anglais qu'aucun mot arabe ne couvre encore, par niveau,
 *                     regroupés par thème anglais (le rédacteur en tire les mots arabes nouveaux).
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { formeArabe } from "../../../../src/lib/langues/arabe/ecriture";
import { ANCIENNES_BANDES_AR as BANDES_AR, ANCIENNES_ENTREES_AR as TOUTES_LES_ENTREES_AR, ANCIENS_THEMES_AR as THEMES_AR } from "../../../../src/lib/langues/arabe/themes/anciens";
import { THEMES } from "../../../../src/lib/langues/themes/index";
import type { Entree } from "../../../../src/lib/langues/types";

const DOSSIER = "scripts/langues/arabe/unifie";
const NATURE_COURTE: Record<string, string> = { nom: "n", verbe: "v", adjectif: "adj", adverbe: "adv", expression: "expr", préposition: "prep", pronom: "pron", conjonction: "conj", déterminant: "det" };

/** Un sens français réduit à l'essentiel, pour comparer (« Le livre (objet) » → « livre »). */
export function sensReduit(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/[«»"“”!?.…]/g, " ")
    .replace(/^\s*(le|la|les|l'|l’|un|une|des|du|de la|de l'|se|s'|s’|etre|être)\s+/u, "")
    .replace(/^(l'|l’|s'|s’)/u, "")
    .replace(/\s+/g, " ")
    .trim();
}
const sensDe = (fr: string) => fr.split(/[,;\/]/).map(sensReduit).filter((x) => x.length > 1);

const themeDe = new Map<string, string>();
for (const t of THEMES_AR) for (const e of t.entrees) if (!themeDe.has(e.id)) themeDe.set(e.id, t.id);
const rang = new Map<string, number>();
BANDES_AR.flatMap((b) => b.entrees).forEach((e, i) => rang.set(e.id, i + 1));

const ligne = (...c: (string | number)[]) => c.map((x) => String(x).replace(/[\t\n]/g, " ")).join("\t");

// 1. Tous les mots arabes déjà là.
const existants = TOUTES_LES_ENTREES_AR.map((e) =>
  ligne(e.id, e.en, e.fr, NATURE_COURTE[e.nature] ?? e.nature, e.niveau, themeDe.get(e.id) ?? "-", rang.get(e.id) ?? "-", formeArabe(e.en)),
);
writeFileSync(`${DOSSIER}/existants.tsv`, `${ligne("id", "arabe", "français", "nature", "niveau", "thème", "rang de fréquence", "sans harakat")}\n${existants.join("\n")}\n`);

// 2. Les mots à ranger : ceux de la liste de fréquence sans thème, et ceux des thèmes qui se partagent.
const A_REVOIR = new Set(["loisirs", "pensee", "travail", "emotions", "nature"]);
const aClasser: Entree[] = TOUTES_LES_ENTREES_AR.filter((e) => !themeDe.has(e.id) || A_REVOIR.has(themeDe.get(e.id)!));
rmSync(`${DOSSIER}/a-classer`, { recursive: true, force: true });
mkdirSync(`${DOSSIER}/a-classer`, { recursive: true });
const PAR_FICHIER_C = Math.ceil(aClasser.length / 3);
for (let i = 0, n = 1; i < aClasser.length; i += PAR_FICHIER_C, n++)
  writeFileSync(
    `${DOSSIER}/a-classer/${String(n).padStart(2, "0")}.tsv`,
    `${ligne("id", "arabe", "français", "nature", "niveau", "thème actuel")}\n${aClasser
      .slice(i, i + PAR_FICHIER_C)
      .map((e) => ligne(e.id, e.en, e.fr, NATURE_COURTE[e.nature] ?? e.nature, e.niveau, themeDe.get(e.id) ?? "-"))
      .join("\n")}\n`,
  );

// 3. Les sens du parcours anglais que l'arabe ne couvre pas encore.
const couverts = new Set(TOUTES_LES_ENTREES_AR.flatMap((e) => sensDe(e.fr)));
const ORDRE = ["A1", "A2", "B1", "B2", "C1", "C2"];
const vusSens = new Set<string>();
const candidats: { fr: string; nature: string; niveau: string; theme: string; en: string }[] = [];
const ecartes: Record<string, number> = {};
for (const t of THEMES)
  for (const e of t.entrees) {
    const s = sensDe(e.fr);
    const cle = s.join(",");
    if (!s.length || s.some((x) => couverts.has(x)) || vusSens.has(cle)) {
      ecartes[e.niveau] = (ecartes[e.niveau] ?? 0) + 1;
      continue;
    }
    vusSens.add(cle);
    candidats.push({ fr: e.fr, nature: NATURE_COURTE[e.nature] ?? e.nature, niveau: e.niveau, theme: t.id, en: e.en });
  }
const parNiveau: Record<string, number> = {};
for (const c of candidats) parNiveau[c.niveau] = (parNiveau[c.niveau] ?? 0) + 1;
console.log(`existants : ${existants.length} ; à classer : ${aClasser.length}`);
console.log(`candidats : ${candidats.length} (${ORDRE.map((n) => `${n} ${parNiveau[n] ?? 0}`).join(", ")}) ; déjà couverts : ${ORDRE.map((n) => `${n} ${ecartes[n] ?? 0}`).join(", ")}`);
writeFileSync(`${DOSSIER}/candidats-tous.tsv`, `${ligne("n", "français", "nature", "niveau", "thème anglais", "anglais")}\n${candidats.map((c, i) => ligne(i + 1, c.fr, c.nature, c.niveau, c.theme, c.en)).join("\n")}\n`);
