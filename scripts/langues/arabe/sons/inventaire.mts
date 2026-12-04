/*
 * Tout ce que l'application peut faire dire à la voix arabe, avec la façon de lire de chaque appel,
 * rangé par priorité pour la validation à l'oreille : le parcours de lecture d'abord, puis le
 * vocabulaire A1, A2, et le reste. Sert au test de vocalisation (test-arabe) et à la liste des sons
 * à générer, par ce script lancé seul (le fichier produit, ~6 Mo, ne se garde pas dans le dépôt) :
 *   npx tsx scripts/langues/arabe/sons/inventaire.mts [sortie.json]
 * et la liste rangée que lit le serveur du studio (src/lib/langues/arabe/sons/a-generer.json) :
 *   npx tsx scripts/langues/arabe/sons/inventaire.mts --depot
 *
 * L'alphabet (le studio, voix humaine) et les mots du Coran (al-Ḥuṣarī) ont leur propre source :
 * ils sont marqués et jamais confiés à une voix générée.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { LETTRES, PAIRES, SIGNES } from "../../../../src/lib/langues/arabe/alphabet";
import { conjuguer, ecrite, personnesDe, tempsDe, VERBES } from "../../../../src/lib/langues/arabe/conjugaison";
import { MOTS } from "../../../../src/lib/langues/arabe/jeux-lettres";
import { ETAPES_LECTURE } from "../../../../src/lib/langues/arabe/lecture";
import { BIEN_PRONONCER } from "../../../../src/lib/langues/arabe/prononcer";
import { aEnregistrer } from "../../../../src/lib/langues/arabe/sons/a-enregistrer";
import { empreinteSon } from "../../../../src/lib/langues/arabe/sons/registre";
import { FAMILLES_SYMBOLES } from "../../../../src/lib/langues/arabe/symboles";
import { grille, SORTES_SYLLABES } from "../../../../src/lib/langues/arabe/syllabes";
import { TOUTES_LES_ENTREES_AR } from "../../../../src/lib/langues/arabe/themes/index";
import { chargerCours } from "../../../../src/lib/regles/cours/index";
import { SECTIONS_AR } from "../../../../src/lib/regles/index";
import { texteArabeDit } from "../../../../src/lib/langues/voix";

const RACINE = new URL("../../../../", import.meta.url);
const lire = (chemin: string) => readFileSync(new URL(chemin, RACINE), "utf8");

export type Options = Parameters<typeof texteArabeDit>[1];

/** Un appel de la voix : où, quel texte, quelle façon de lire, et sa priorité (1 = à valider en premier). */
export type Appel = { ou: string; t: string; o?: Options; p: number };

/** Les rangs de priorité (l'ordre de la validation à l'oreille). */
export const PRIORITES: Record<number, string> = {
  0: "Alphabet (studio) et Coran (récitateur) : jamais générés",
  1: "Parcours de lecture",
  2: "Vocabulaire A1",
  3: "Vocabulaire A2",
  4: "Jeux de lettres, symboles, familles de mots",
  5: "Vocabulaire B1 à C2",
  6: "Phrases A1 et A2, cours, conjugueur",
  7: "Les autres phrases : exemples B1 à C2, dictées, textes, histoires",
};

const RANG_NIVEAU: Record<string, number> = { A1: 2, A2: 3 };
const RANG_PHRASE: Record<string, number> = { A1: 6, A2: 6 };

export async function inventaireVoix(): Promise<Appel[]> {
  const textes: Appel[] = [];
  const dire = (ou: string, t: string | undefined, o: Options | undefined, p: number) => {
    if (t && /[ء-ي]/.test(t)) textes.push({ ou, t, o, p });
  };
  const VOYELLES = ["َ", "ِ", "ُ"];
  for (const e of TOUTES_LES_ENTREES_AR) {
    const n = (e as { niveau?: string }).niveau ?? "";
    dire("vocabulaire", e.en, { translit: e.api }, RANG_NIVEAU[n] ?? 5);
    dire("Lis tout seul", e.en, { lecture: "complet" }, RANG_NIVEAU[n] ?? 5);
    dire("exemple du vocabulaire", e.exEn, undefined, RANG_PHRASE[n] ?? 7);
  }
  for (const l of LETTRES) {
    dire("nom de lettre", l.nom, { lecture: "pause" }, 0);
    for (const x of l.exemples) dire("exemple de lettre", x.ar, { translit: x.translit }, 0);
    // La lettre et sa voyelle (بَ بِ بُ), comme le disent la bouche, « Prononcer juste » et « Écrire ».
    if (l.id !== "alif" && l.id !== "hamza") for (const v of VOYELLES) dire("lettre et voyelle", l.lettre + v, { lecture: "complet" }, 0);
  }
  for (const s of SIGNES) {
    dire("signe", s.dit ?? s.montre, s.dit ? undefined : { lecture: "complet" }, 0);
    for (const x of s.exemples) dire("exemple de signe", x.ar, { translit: x.translit }, 0);
  }
  for (const p of PAIRES) for (const m of p.mots) dire("paire", m.ar, { translit: m.translit }, 0);
  for (const so of SORTES_SYLLABES)
    for (const li of grille(so.id)) {
      dire("ligne de syllabes", li.cellules.map((c) => c.ar).join(" "), { lecture: "complet" }, 0);
      for (const c of li.cellules) dire("syllabe", c.ar, { lecture: "complet" }, 0);
    }
  for (const p of Object.values(BIEN_PRONONCER)) dire("son seul", p.sonSeul, { lecture: "complet" }, 0);
  let graine = 11;
  const h = () => ((graine = (graine * 48271) % 2147483647) / 2147483647);
  for (const e of ETAPES_LECTURE) {
    for (const b of e.blocs) for (const x of b.exemples ?? []) dire("exemple de lecture", x, { lecture: x.includes(" ") ? "phrase" : "complet" }, 1);
    for (const x of e.items(TOUTES_LES_ENTREES_AR, h)) dire("à lire", x, { lecture: "complet" }, 1);
  }
  for (const m of MOTS) dire("jeu de lettres", m.ar, { lecture: "complet" }, 4);
  for (const f of FAMILLES_SYMBOLES) for (const s of f.symboles) if (s.ex) dire("symbole", s.ex.ar, { translit: s.ex.tr }, 4);
  for (const v of VERBES)
    for (const t of tempsDe(v))
      for (const p of personnesDe(t)) {
        const f = conjuguer(v, t, p.id);
        dire("conjugueur", `${f.particule ? `${f.particule} ` : ""}${ecrite(f)}`, { lecture: "complet" }, 6);
      }
  for (const s of SECTIONS_AR)
    for (const l of s.lecons) {
      // Comme l'écoute du cours : sans les codes de couleur ([r:كَتَبْ][t:تُ] → كَتَبْتُ).
      const c = await chargerCours(s.id, l);
      const sansCouleurs = (p: string) => p.replace(/\[[a-z]:([^\]]*)\]/g, "$1");
      for (const f of c?.forme ?? []) dire("cours", sansCouleurs(f.exemple), undefined, 6);
      for (const u of c?.usages ?? []) dire("cours", sansCouleurs(u.en), undefined, 6);
      for (const p of c?.pieges ?? []) dire("cours", sansCouleurs(p.juste), undefined, 6);
    }
  const dossier = "src/lib/langues/arabe/comprendre/";
  for (const f of readdirSync(new URL(`${dossier}textes`, RACINE)).filter((x) => x.startsWith("tx-"))) {
    const d = JSON.parse(lire(`${dossier}textes/${f}`)) as { phrases?: { ar: string }[] };
    for (const p of d.phrases ?? []) dire("comprendre", p.ar, undefined, 7);
    dire("comprendre, tout le texte", (d.phrases ?? []).map((p) => p.ar).join(" "), undefined, 7);
  }
  for (const r of JSON.parse(lire(`${dossier}racines.json`)) as { m: [string][] }[]) for (const [ar] of r.m) dire("famille de mots", ar, { lecture: "complet" }, 4);
  for (const niveau of ["A1", "A2", "B1", "B2", "C1", "C2"])
    for (const x of JSON.parse(lire(`donnees/langues/arabe/dictees/${niveau}.json`)) as { phrases: [string, string][] }[]) for (const [ar] of x.phrases) dire("dictée", ar, undefined, RANG_PHRASE[niveau] ?? 7);
  for (const f of readdirSync(new URL("donnees/langues/arabe/histoires", RACINE)))
    JSON.parse(lire(`donnees/langues/arabe/histoires/${f}`), (_, v) => {
      // Les phrases, les mots touchés et leur forme de base ; pas les sens en français qui citent une lettre.
      if (typeof v === "string" && /[ء-ي]/.test(v) && !/[A-Za-zÀ-ÿ]/.test(v)) dire("histoire", v, undefined, 7);
      return v;
    });
  const pont = JSON.parse(lire("src/lib/langues/arabe/coran/pont.json")) as { paliers: Record<string, { t: string; f?: string; p: string }[]> };
  for (const id of ["mots", "eclairs", "trains"]) for (const e of pont.paliers[id]) dire("mot du Coran", e.t, { translit: e.f }, 0);
  for (const id of ["liaisons", "formules"]) for (const e of pont.paliers[id]) dire("passage du Coran", e.t, { translit: e.p }, 0);
  return textes;
}

/** Un son à générer : empreinte, texte dit, priorité, où on l'entend. */
export type AGenerer = [cle: string, dit: string, priorite: number, ou: string];

/**
 * Les sons qu'une voix générée pourrait faire (puis qu'une oreille validera) : chaque texte dit une
 * seule fois, à sa meilleure priorité, sans l'alphabet du studio ni les mots du Coran.
 */
export async function aGenerer(): Promise<AGenerer[]> {
  const studio = new Set(aEnregistrer().map((x) => x.cle));
  const choisis = new Map<string, AGenerer>();
  for (const x of await inventaireVoix()) {
    if (x.p === 0) continue;
    const dit = texteArabeDit(x.t, x.o).normalize("NFC");
    const cle = empreinteSon(dit);
    if (studio.has(cle)) continue;
    const avant = choisis.get(cle);
    if (!avant || x.p < avant[2]) choisis.set(cle, [cle, dit, x.p, x.ou]);
  }
  return [...choisis.values()].sort((a, b) => a[2] - b[2] || a[0].localeCompare(b[0]));
}

/** La liste rangée pour le serveur (le studio génère dans cet ordre) : textes dits, par priorité. */
export type ListeDepot = { v: 1; p: Record<string, string[]> };
export function listeDepot(liste: AGenerer[]): ListeDepot {
  const p: Record<string, string[]> = {};
  for (const [, dit, rang] of liste) (p[String(rang)] ??= []).push(dit);
  return { v: 1, p };
}
export const CHEMIN_DEPOT = new URL("src/lib/langues/arabe/sons/a-generer.json", RACINE);

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1] && process.argv[2] === "--depot") {
  // La liste que lit le serveur du studio (régénérée quand le contenu change ; test-sons le vérifie).
  writeFileSync(CHEMIN_DEPOT, JSON.stringify(listeDepot(await aGenerer())) + "\n");
  console.log(`liste du studio écrite : ${fileURLToPath(CHEMIN_DEPOT)}`);
} else if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const liste = await aGenerer();
  const sortie = process.argv[2] ?? join(tmpdir(), "a-generer.json");
  writeFileSync(sortie, JSON.stringify({ priorites: PRIORITES, sons: liste }) + "\n");
  console.log(`liste écrite : ${sortie}`);
  const parRang = new Map<number, [number, number]>();
  for (const [, dit, p] of liste) {
    const x = parRang.get(p) ?? [0, 0];
    parRang.set(p, [x[0] + 1, x[1] + [...dit].length]);
  }
  for (const [p, [n, c]] of [...parRang].sort((a, b) => a[0] - b[0])) console.log(`${p}. ${PRIORITES[p]} : ${n} sons, ${c.toLocaleString("fr-FR")} caractères`);
  console.log(`total : ${liste.length} sons, ${liste.reduce((s, x) => s + [...x[1]].length, 0).toLocaleString("fr-FR")} caractères`);
}
