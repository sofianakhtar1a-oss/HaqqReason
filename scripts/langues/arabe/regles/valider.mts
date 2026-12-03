/*
 * Contrôle des leçons arabes des Règles.
 *   npx tsx scripts/langues/arabe/regles/valider.mts <conjugaison|grammaire> <a|b|c> [plus]
 * « plus » : les leçons ajoutées (src/lib/regles/arabe/<section>-plus-<palier>.ts, une liste d'Ajout { apres, lecon }),
 * leurs explications (cours/ar-<section>-plus-<palier>.ts) et leurs exercices (entrainement/ar-<section>-plus-<niveau>.json).
 * Lit src/lib/regles/arabe/<section>-<palier>.ts, src/lib/regles/cours/ar-<section>-<palier>.ts et
 * src/lib/regles/entrainement/ar-<section>-<niveau>.json. Sortie non nulle s'il reste une erreur.
 */
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { contientArabe } from "../../../../src/lib/langues/langue";
import { estHaraka, motsMalVocalises, soukounsQuiSeSuivent } from "../../../../src/lib/langues/arabe/ecriture";
import type { Ajout, Cours, Exercice, Lecon } from "../../../../src/lib/regles/types";

const [section, palier, mode] = process.argv.slice(2);
const plus = mode === "plus";
const suffixe = plus ? "-plus" : "";
if (!["conjugaison", "grammaire"].includes(section) || !["a", "b", "c"].includes(palier)) {
  console.log("Usage : valider.mts <conjugaison|grammaire> <a|b|c>");
  process.exit(2);
}
const racine = new URL("../../../../", import.meta.url).pathname;
const niveaux = { a: ["A1", "A2"], b: ["B1", "B2"], c: ["C1", "C2"] }[palier as "a" | "b" | "c"];
const CODES = new Set("svrtapndjcokxm".split(""));
let erreurs = 0;
const err = (ou: string, m: string) => {
  erreurs++;
  console.log(`ERREUR ${ou} : ${m}`);
};

/** L'arabe d'un texte, sans les crochets de couleur ni les étoiles. */
const nu = (s: string) => s.replace(/\[[a-z]:([^\]]*)\]/g, "$1").replace(/\*/g, "");
function arabe(ou: string, texte: string | undefined, verifierVoyelles = true) {
  if (!texte || !contientArabe(texte)) return;
  const t = nu(texte);
  if (verifierVoyelles) {
    const mal = motsMalVocalises(t);
    if (mal.length) err(ou, `harakat manquantes : ${mal.join(", ")}`);
  }
  const deux = soukounsQuiSeSuivent(t);
  if (deux.length) err(ou, `deux soukouns se suivent : ${deux.join(" ; ")}`);
}
function couleurs(ou: string, p: string) {
  for (const m of p.matchAll(/\[([^:\]]*):([^\]]*)\]/g)) {
    if (!CODES.has(m[1])) err(ou, `couleur inconnue « ${m[1]} »`);
    if (m[2] && estHaraka([...m[2]][0])) err(ou, `un morceau coloré commence par une haraka : « ${m[2]} »`);
  }
  if ((p.match(/\[/g) ?? []).length !== (p.match(/\]/g) ?? []).length) err(ou, "crochets mal fermés");
}

function question(ou: string, x: Exercice) {
  if (!x.q || !x.i || !x.e) err(ou, "q, i et e sont obligatoires");
  arabe(`${ou} (q)`, x.q, false);
  if ("o" in x) {
    if (x.o.length < 3) err(ou, "3 options au moins");
    if (new Set(x.o).size !== x.o.length) err(ou, "options en double");
    x.o.forEach((o, i) => arabe(`${ou} option ${i + 1}`, o));
  } else if ("f" in x) {
    if (!x.r?.length) err(ou, "réponses corrigées manquantes");
    arabe(`${ou} (corrigé)`, x.r?.[0]);
  } else if ("m" in x) {
    if (!Array.isArray(x.m) || x.m.length < 2) err(ou, "au moins deux morceaux");
    arabe(`${ou} (morceaux)`, x.m.join(" "));
  } else if ("r" in x) {
    if (!x.r?.length) err(ou, "réponses manquantes");
    arabe(`${ou} (réponse)`, x.r?.[0]);
  } else if ("p" in x) {
    if (!x.p.includes("*")) err(ou, "aucun mot marqué d'une étoile");
    arabe(`${ou} (phrase)`, x.p);
  } else err(ou, "type de question inconnu");
}

const fichierLecons = `${racine}src/lib/regles/arabe/${section}${suffixe}-${palier}.ts`;
const nomExport = `AR_${section.toUpperCase()}${plus ? "_PLUS" : ""}_${palier.toUpperCase()}`;
if (!existsSync(fichierLecons)) err(section, `fichier manquant : ${fichierLecons}`);
const brut = existsSync(fichierLecons) ? ((await import(pathToFileURL(fichierLecons).href)) as Record<string, unknown>)[nomExport] : undefined;
const ajouts = plus ? ((brut ?? []) as Ajout[]) : [];
const lecons: Lecon[] = plus ? ajouts.map((a) => a.lecon) : ((brut ?? []) as Lecon[]);
if (existsSync(fichierLecons) && !lecons.length) err(section, `l'export ${nomExport} est vide ou absent`);

// Les leçons déjà là (les trois paliers de la section) : un ajout se place après l'une d'elles, sans reprendre son identifiant.
const existantes = new Map<string, Lecon>();
if (plus)
  for (const pal of ["a", "b", "c"]) {
    const f = `${racine}src/lib/regles/arabe/${section}-${pal}.ts`;
    const l = ((await import(pathToFileURL(f).href)) as Record<string, Lecon[]>)[`AR_${section.toUpperCase()}_${pal.toUpperCase()}`] ?? [];
    for (const x of l) existantes.set(x.id, x);
  }
for (const a of ajouts) {
  const avant = existantes.get(a.apres) ?? lecons.find((x) => x.id === a.apres);
  if (!a.apres || !avant) err(`${a.lecon?.id}`, `« apres » doit nommer une leçon existante (« ${a.apres} »)`);
  else if (avant.niveau !== a.lecon.niveau) err(`${a.lecon?.id}`, `« apres » (${a.apres}) est de niveau ${avant.niveau}, la leçon de niveau ${a.lecon.niveau}`);
  if (existantes.has(a.lecon?.id)) err(`${a.lecon?.id}`, "cet identifiant existe déjà dans le parcours");
}

const ids = new Set<string>();
for (const l of lecons) {
  const ou = `${l.id}`;
  if (!l.id?.startsWith("ar-")) err(ou, "l'identifiant doit commencer par « ar- »");
  if (ids.has(l.id)) err(ou, "identifiant en double");
  ids.add(l.id);
  if (!niveaux.includes(l.niveau)) err(ou, `niveau ${l.niveau} hors du palier ${niveaux.join("-")}`);
  if (!l.titre || !l.notion || !l.heros) err(ou, "titre, notion et héros sont obligatoires");
  if (!l.declic?.scene || !l.declic?.image || !l.declic?.sens) err(ou, "déclic incomplet");
  const etapes = l.demo?.etapes ?? [];
  if (etapes.length < 4 || etapes.length > 6) err(ou, `démonstration : ${etapes.length} étapes (4 à 6)`);
  etapes.forEach((e, i) => {
    if (!contientArabe(e.p)) err(`${ou} étape ${i + 1}`, "la phrase doit être en arabe");
    couleurs(`${ou} étape ${i + 1}`, e.p);
    arabe(`${ou} étape ${i + 1}`, e.p);
    if (!e.n) err(`${ou} étape ${i + 1}`, "note manquante");
  });
  if (l.defi.length < 6 || l.defi.length > 8) err(ou, `défi : ${l.defi.length} questions (6 à 8)`);
  l.defi.forEach((q, i) => question(`${ou} défi ${i + 1}`, q));
  if (!l.secret?.titre || !l.secret?.texte) err(ou, "secret incomplet");
  arabe(`${ou} secret`, l.secret?.formule);
}

const fichierCours = `${racine}src/lib/regles/cours/ar-${section}${suffixe}-${palier}.ts`;
const cours: Record<string, Cours> = existsSync(fichierCours) ? (((await import(pathToFileURL(fichierCours).href)) as { COURS: Record<string, Cours> }).COURS ?? {}) : {};
if (!existsSync(fichierCours)) err(section, `fichier manquant : ${fichierCours}`);
for (const l of lecons) {
  const c = cours[l.id];
  const ou = `${l.id} (cours)`;
  if (!c) {
    err(ou, "explication manquante");
    continue;
  }
  if (!c.regle || !c.francais || !c.retenir) err(ou, "règle, français et retenir sont obligatoires");
  if ((c.usages ?? []).length < 2) err(ou, "au moins deux usages");
  if ((c.pieges ?? []).length < 1) err(ou, "au moins un piège");
  c.forme?.forEach((f, i) => {
    couleurs(`${ou} forme ${i + 1}`, f.exemple);
    arabe(`${ou} forme ${i + 1}`, f.exemple);
  });
  c.usages?.forEach((u, i) => {
    couleurs(`${ou} usage ${i + 1}`, u.en);
    arabe(`${ou} usage ${i + 1}`, u.en);
  });
  c.pieges?.forEach((p, i) => {
    couleurs(`${ou} piège ${i + 1}`, p.juste);
    arabe(`${ou} piège ${i + 1} (juste)`, p.juste);
  });
}
for (const id of Object.keys(cours)) if (!ids.has(id)) err(`${id} (cours)`, "aucune leçon ne porte cet identifiant");

for (const niveau of niveaux) {
  const f = `${racine}src/lib/regles/entrainement/ar-${section}${suffixe}-${niveau.toLowerCase()}.json`;
  if (!existsSync(f)) {
    err(section, `fichier manquant : ${f}`);
    continue;
  }
  let lot: Record<string, Exercice[]> = {};
  try {
    lot = JSON.parse(readFileSync(f, "utf8"));
  } catch (e) {
    err(f, `JSON illisible : ${e instanceof Error ? e.message : e}`);
    continue;
  }
  for (const l of lecons.filter((x) => x.niveau === niveau)) {
    const ex = lot[l.id] ?? [];
    if (ex.length < 15) err(`${l.id} (entraînement)`, `${ex.length} exercices (15 au moins)`);
    ex.forEach((x, i) => {
      if (![1, 2, 3].includes(x.d ?? 0)) err(`${l.id} exercice ${i + 1}`, "difficulté d (1, 2 ou 3) manquante");
      question(`${l.id} exercice ${i + 1}`, x);
    });
  }
  for (const id of Object.keys(lot)) if (!ids.has(id)) err(`${id} (entraînement ${niveau})`, "aucune leçon ne porte cet identifiant");
}

console.log(`\n${section} ${palier}${plus ? " (ajouts)" : ""} : ${lecons.length} leçons, ${Object.keys(cours).length} explications.`);
console.log(erreurs ? `${erreurs} erreur(s).` : "Tout est bon.");
process.exit(erreurs ? 1 : 0);
