/*
 * Contrôle des thèmes de vocabulaire arabe (src/lib/langues/arabe/themes/*.ts).
 *   npx tsx scripts/langues/arabe/vocabulaire/valider.mts [fichier…]
 * Vérifie : format, arabe vocalisé (mot, formes, exemple), translittération en lettres latines,
 * français sans arabe, doublons. Sortie non nulle s'il reste une erreur.
 */
import { readdirSync } from "node:fs";
import { basename, join } from "node:path";
import { pathToFileURL } from "node:url";
import { contientArabe } from "../../../../src/lib/langues/langue";
import { formeArabe, motsMalVocalises, soukounsQuiSeSuivent } from "../../../../src/lib/langues/arabe/ecriture";
import type { Theme } from "../../../../src/lib/langues/types";

const dossier = new URL("../../../../src/lib/langues/arabe/themes/", import.meta.url).pathname;
const demandes = process.argv.slice(2).map((f) => basename(f));
const fichiers = readdirSync(dossier)
  .filter((f) => f.endsWith(".ts") && !["outil.ts", "index.ts", "frequence.ts"].includes(f))
  .filter((f) => !demandes.length || demandes.includes(f));

let erreurs = 0;
let total = 0;
const parNiveau: Record<string, number> = {};
const vus = new Map<string, string>();
const signaler = (f: string, m: string) => {
  erreurs++;
  console.log(`ERREUR ${f} : ${m}`);
};

for (const f of fichiers) {
  let themes: Theme[] = [];
  try {
    const mod = (await import(pathToFileURL(join(dossier, f)).href)) as Record<string, unknown>;
    themes = Object.values(mod).filter((v): v is Theme => typeof v === "object" && v !== null && "entrees" in v);
  } catch (e) {
    signaler(f, e instanceof Error ? e.message : String(e));
    continue;
  }
  if (!themes.length) signaler(f, "aucun thème exporté");
  for (const t of themes) {
    if (t.entrees.length < 30) signaler(f, `thème « ${t.id} » : ${t.entrees.length} mots (30 au moins)`);
    for (const e of t.entrees) {
      total++;
      parNiveau[e.niveau] = (parNiveau[e.niveau] ?? 0) + 1;
      const ou = `${t.id} « ${e.en} » (${e.api})`;
      if (!contientArabe(e.en) || /[a-zA-Z]/.test(e.en)) signaler(f, `${ou} : le mot doit être en lettres arabes seulement`);
      if (!contientArabe(e.exEn) || /[a-zA-Z]/.test(e.exEn)) signaler(f, `${ou} : l'exemple doit être en arabe seulement`);
      if (contientArabe(e.fr) || contientArabe(e.exFr)) signaler(f, `${ou} : le français ne doit pas contenir d'arabe`);
      if (!e.api || contientArabe(e.api)) signaler(f, `${ou} : translittération manquante ou en arabe`);
      if (/^[a-zà-ÿ]/.test(e.exFr) === true && !/^[a-zà-ÿ]+ /.test(e.exFr)) {
        /* une phrase française peut commencer par une minuscule ; rien à signaler */
      }
      if (!/[.!?؟…»]$/.test(e.exEn.trim())) signaler(f, `${ou} : l'exemple arabe doit finir par une ponctuation (. ؟ !)`);
      const malMot = motsMalVocalises(e.en);
      if (malMot.length) signaler(f, `${ou} : harakat manquantes dans le mot (${malMot.join(", ")})`);
      const malEx = motsMalVocalises(e.exEn);
      if (malEx.length) signaler(f, `${ou} : harakat manquantes dans l'exemple (${malEx.join(", ")})`);
      const deux = soukounsQuiSeSuivent(e.exEn);
      if (deux.length) signaler(f, `${ou} : deux soukouns se suivent (${deux.join(" ; ")}) : le premier mot prend une voyelle devant l'alif de liaison (كَتَبَتِ الْبِنْتُ, مِنَ الْبَيْتِ, عَنِ الْأَمْرِ)`);
      if (e.formes) {
        if (!contientArabe(e.formes)) signaler(f, `${ou} : « formes » doit être en arabe (ou « - »)`);
        const malF = motsMalVocalises(e.formes);
        if (malF.length) signaler(f, `${ou} : harakat manquantes dans les formes (${malF.join(", ")})`);
      }
      const cle = formeArabe(e.en);
      if (vus.has(cle) && vus.get(cle) !== t.id) console.log(`Note ${f} : « ${e.en} » figure aussi dans le thème ${vus.get(cle)}`);
      vus.set(cle, t.id);
    }
  }
}

console.log(`\n${fichiers.length} fichier(s), ${total} mots ; par niveau : ${Object.entries(parNiveau).sort().map(([n, c]) => `${n} ${c}`).join(", ")}`);
console.log(erreurs ? `${erreurs} erreur(s).` : "Tout est bon.");
process.exit(erreurs ? 1 : 0);
