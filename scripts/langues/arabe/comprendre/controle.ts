/*
 * Le contrôle de « Comprendre l'arabe » (partagé par valider.mts et construire.mts) :
 * les racines (racines/NN.json) et les textes expliqués (textes/<id>.json). Voir CONSIGNES.md.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { formeArabe, motsMalVocalises, soukounsQuiSeSuivent } from "../../../../src/lib/langues/arabe/ecriture";
import type { Exercice } from "../../../../src/lib/regles/types";
import { controlerExercice } from "../../entrainement/controle";

export const DOSSIER = "scripts/langues/arabe/comprendre";
const NIVEAUX = ["A1", "A2", "B1", "B2", "C1", "C2"];
const LETTRES = /^[ء-غف-ي]+$/u;
const MOT = /^[ء-غف-يً-ٰٟٱ ]+$/u;
const PHRASE = /^[ء-غف-يً-ٰٟٱ ،؟؛.!:«»]+$/u;
const nfc = (s: string) => s.normalize("NFC").trim();

export type MotRacine = { ar: string; fr: string; scheme: string; note: string };
export type Racine = { racine: string; sens: string; importance: 1 | 2 | 3; mots: MotRacine[] };

export const ROLES = [
  "verbe", "fa3il", "maf3oul", "mubtada", "khabar", "ism-kana", "khabar-kana", "ism-inna", "khabar-inna", "majrour", "moudaf-ilayh",
  "na3t", "hal", "tamyiz", "zarf", "harf", "damir", "ism-mawsoul", "ism-ishara", "mounada", "autre",
] as const;
export type MotTexte = { ar: string; fr: string; role: (typeof ROLES)[number]; racine: string; note?: string };
export type PhraseTexte = { ar: string; fr: string; mots: MotTexte[]; remarque: string };
export type Texte = { id: string; niveau: string; titre: string; titreFr: string; phrases: PhraseTexte[]; questions: Exercice[] };

const LONGUEURS: Record<string, [number, number]> = { A1: [3, 7], A2: [4, 10], B1: [6, 13], B2: [7, 15], C1: [8, 18], C2: [8, 20] };

/** Une racine faible, hamzée ou sourde : ses mots ne suivent pas lettre pour lettre leur schème. */
const faible = (r: string) => /[اويءأإؤئى]/.test(r) || (r.length === 3 && r[1] === r[2]);

/** Le squelette attendu d'un mot : son schème, les lettres de la racine à la place de ف ع ل (ل ل). */
export function squelette(scheme: string, racine: string): string {
  const r = [...racine];
  let l = 0;
  return [...formeArabe(scheme)]
    .map((c) => {
      if (c === "ف") return r[0];
      if (c === "ع") return r[1];
      if (c === "ل") return r.length === 4 ? r[2 + Math.min(1, l++)] : r[2];
      return c;
    })
    .join("");
}

export function controlerRacines(): { racines: Racine[]; problemes: string[]; avis: string[] } {
  const problemes: string[] = [];
  const avis: string[] = [];
  const racines: Racine[] = [];
  const vues = new Map<string, string>();
  const dossier = `${DOSSIER}/racines`;
  for (const f of existsSync(dossier) ? readdirSync(dossier).filter((x) => /^\d+\.json$/.test(x)).sort() : []) {
    let liste: Racine[];
    try {
      liste = JSON.parse(readFileSync(`${dossier}/${f}`, "utf8")) as Racine[];
    } catch (e) {
      problemes.push(`${f} : JSON illisible (${(e as Error).message})`);
      continue;
    }
    if (!Array.isArray(liste)) {
      problemes.push(`${f} : une liste est attendue`);
      continue;
    }
    for (const x of liste) {
      const ou = `${f} ${x?.racine ?? "?"}`;
      if (typeof x?.racine !== "string" || !LETTRES.test(x.racine) || x.racine.length < 3 || x.racine.length > 4) {
        problemes.push(`${ou} : la racine s'écrit en 3 ou 4 lettres collées, sans harakat`);
        continue;
      }
      if (vues.has(x.racine)) problemes.push(`${ou} : racine déjà donnée (${vues.get(x.racine)})`);
      vues.set(x.racine, f);
      if (!x.sens?.trim()) problemes.push(`${ou} : sens manquant`);
      if (![1, 2, 3].includes(x.importance)) problemes.push(`${ou} : importance 1, 2 ou 3`);
      if (!Array.isArray(x.mots) || x.mots.length < 5 || x.mots.length > 10) problemes.push(`${ou} : 5 à 10 mots`);
      const motsVus = new Set<string>();
      for (const m of x.mots ?? []) {
        const ici = `${ou} « ${m?.ar} »`;
        if (typeof m?.ar !== "string" || !MOT.test(nfc(m.ar))) {
          problemes.push(`${ici} : mot arabe manquant ou signes non permis`);
          continue;
        }
        const ar = nfc(m.ar);
        if (motsVus.has(ar)) problemes.push(`${ici} : mot donné deux fois`);
        motsVus.add(ar);
        const mal = motsMalVocalises(ar);
        if (mal.length) problemes.push(`${ici} : harakat incomplètes (${mal.join(", ")})`);
        if (!m.fr?.trim()) problemes.push(`${ici} : sens manquant`);
        if (!m.note?.trim()) problemes.push(`${ici} : note manquante`);
        if (typeof m.scheme !== "string" || !MOT.test(nfc(m.scheme))) {
          problemes.push(`${ici} : schème manquant`);
          continue;
        }
        const malS = motsMalVocalises(nfc(m.scheme));
        if (malS.length) problemes.push(`${ici} : schème mal vocalisé (${malS.join(", ")})`);
        if (!/[فعل]/.test(m.scheme)) problemes.push(`${ici} : le schème s'écrit avec ف ع ل`);
        const attendu = squelette(nfc(m.scheme), x.racine);
        if (attendu !== formeArabe(ar).replace(/\s+/g, "")) (faible(x.racine) ? avis : problemes).push(`${ici} : ne suit pas le schème ${m.scheme} (attendu ${attendu})`);
      }
      racines.push(x);
    }
  }
  return { racines, problemes, avis };
}

export function controlerTexte(chemin: string): { texte?: Texte; problemes: string[] } {
  const p: string[] = [];
  let t: Texte;
  try {
    t = JSON.parse(readFileSync(chemin, "utf8")) as Texte;
  } catch (e) {
    return { problemes: [`${chemin} : JSON illisible (${(e as Error).message})`] };
  }
  const nom = chemin.split("/").pop()!.replace(/\.json$/, "");
  const ou0 = t?.id ?? nom;
  if (t.id !== nom) p.push(`${ou0} : l'id doit être le nom du fichier (${nom})`);
  if (!/^tx-(a1|a2|b1|b2|c1|c2)-[a-z0-9-]+$/.test(t.id ?? "")) p.push(`${ou0} : id « tx-<niveau>-<titre> » attendu`);
  if (!NIVEAUX.includes(t.niveau)) p.push(`${ou0} : niveau inconnu`);
  else if (!t.id?.startsWith(`tx-${t.niveau.toLowerCase()}-`)) p.push(`${ou0} : l'id ne porte pas le niveau ${t.niveau}`);
  if (typeof t.titre !== "string" || !t.titre.trim() || motsMalVocalises(nfc(t.titre).replace(/[،؟.!:]/g, " ")).length) p.push(`${ou0} : titre arabe absent ou mal vocalisé`);
  if (!t.titreFr?.trim()) p.push(`${ou0} : titreFr manquant`);
  if (!Array.isArray(t.phrases) || t.phrases.length < 6 || t.phrases.length > 10) p.push(`${ou0} : 6 à 10 phrases`);
  const L = LONGUEURS[t.niveau] ?? [3, 20];
  (t.phrases ?? []).forEach((ph, k) => {
    const ou = `${ou0} phrase ${k + 1}`;
    if (typeof ph?.ar !== "string" || !ph.ar.trim()) return void p.push(`${ou} : phrase vide`);
    const ar = nfc(ph.ar);
    if (!PHRASE.test(ar)) p.push(`${ou} : signes non permis dans « ${ar} »`);
    if (!/[.؟!»]$/.test(ar)) p.push(`${ou} : la phrase finit par . ؟ ou !`);
    const mal = motsMalVocalises(ar.replace(/[.؟!،؛:«»]/g, " "));
    if (mal.length) p.push(`${ou} : harakat incomplètes (${mal.join(", ")})`);
    const s = soukounsQuiSeSuivent(ar);
    if (s.length) p.push(`${ou} : deux soukouns se suivent (${s.join(" ; ")})`);
    if (!ph.fr?.trim()) p.push(`${ou} : traduction manquante`);
    if (!ph.remarque?.trim()) p.push(`${ou} : remarque manquante`);
    const attendus = ar
      .replace(/[.؟!،؛:«»]/g, " ")
      .split(/\s+/)
      .filter(Boolean);
    if (attendus.length < L[0] || attendus.length > L[1]) p.push(`${ou} : ${attendus.length} mots (de ${L[0]} à ${L[1]} en ${t.niveau})`);
    const donnes = (ph.mots ?? []).map((m) => nfc(m?.ar ?? ""));
    if (donnes.join(" ") !== attendus.join(" ")) p.push(`${ou} : les mots analysés (${donnes.join(" ")}) ne sont pas ceux de la phrase (${attendus.join(" ")})`);
    for (const m of ph.mots ?? []) {
      if (!m?.fr?.trim()) p.push(`${ou} « ${m?.ar} » : sens manquant`);
      if (!(ROLES as readonly string[]).includes(m?.role)) p.push(`${ou} « ${m?.ar} » : rôle « ${m?.role} » inconnu`);
      if (typeof m?.racine !== "string" || (m.racine && (!LETTRES.test(m.racine) || m.racine.length < 3 || m.racine.length > 4))) p.push(`${ou} « ${m?.ar} » : racine en 3 ou 4 lettres collées, ou ""`);
    }
  });
  if (!Array.isArray(t.questions) || t.questions.length < 4 || t.questions.length > 6) p.push(`${ou0} : 4 à 6 questions`);
  else
    t.questions.forEach((q, k) => {
      if (!("o" in q) || (q as { o: string[] }).o.length !== 3) p.push(`${ou0} question ${k + 1} : un choix à 3 options`);
      p.push(...controlerExercice(q, `${ou0} question ${k + 1}`));
      for (const champ of [q.q, ...((q as { o?: string[] }).o ?? [])]) {
        const mal = motsMalVocalises(nfc(champ ?? "").replace(/[^ء-غف-يً-ٰٟٱ ]/gu, " "));
        if (mal.length) p.push(`${ou0} question ${k + 1} : arabe mal vocalisé (${mal.join(", ")})`);
      }
    });
  return { texte: t, problemes: p };
}

export function textes(): string[] {
  const d = `${DOSSIER}/textes`;
  return existsSync(d)
    ? readdirSync(d)
        .filter((f) => /^tx-.*\.json$/.test(f))
        .sort()
        .map((f) => `${d}/${f}`)
    : [];
}
