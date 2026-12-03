/*
 * Le contrôle des histoires arabes (partagé par valider.mts et construire.mts) : le format, les
 * gloses de chaque mot, les harakat, les soukouns qui se suivent, les pages et les questions.
 * Un mot est ce qui est entre deux espaces (avec ses particules) ; sa clé : le mot sans harakat
 * ni ponctuation autour (formeArabe).
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { formeArabe, motsMalVocalises, soukounsQuiSeSuivent } from "../../../../src/lib/langues/arabe/ecriture";
import { estMot, type Glose, motsDe, NATURES_GLOSE } from "../../../../src/lib/langues/histoires/texte";
import type { Exercice } from "../../../../src/lib/regles/types";
import { controlerExercice } from "../../entrainement/controle";

export const DOSSIER = "scripts/langues/arabe/histoires";
const NIVEAUX = ["A1", "A2", "B1", "B2", "C1", "C2"];

export type GloseSource = [string, string?, string?, string?];
export type PhraseSource = { ar: string; fr: string; g?: Record<string, GloseSource> };
export type PageSource = { titre?: string; titreFr?: string; p: PhraseSource[][] };
export type LotSource = { debut: number; lexique?: Record<string, GloseSource>; pages: PageSource[] };
export type Meta = { id: string; titre: string; titreFr: string; auteur: string; niveau: string; genre: string; resume: string; questions: Exercice[]; longue?: boolean };

export const MOTS_OUTILS = JSON.parse(readFileSync(`${DOSSIER}/mots-outils.json`, "utf8")) as Record<string, GloseSource>;

/** Pages attendues et mots par page (un peu de marge autour des consignes). */
export const GABARITS: Record<string, { pages: number; min: number; max: number }> = {
  A1: { pages: 8, min: 40, max: 105 },
  A2: { pages: 9, min: 58, max: 138 },
  B1: { pages: 10, min: 76, max: 176 },
  B2: { pages: 10, min: 90, max: 204 },
  C1: { pages: 10, min: 104, max: 231 },
  C2: { pages: 10, min: 117, max: 253 },
};

/** Les histoires longues (« longue »: true dans meta.json) : plus de pages, même longueur de page. */
export const GABARITS_LONGS: Record<string, { pages: number; min: number; max: number }> = {
  A1: { pages: 12, min: 40, max: 105 },
  A2: { pages: 14, min: 58, max: 138 },
  B1: { pages: 16, min: 76, max: 176 },
  B2: { pages: 16, min: 90, max: 204 },
  C1: { pages: 18, min: 104, max: 231 },
  C2: { pages: 18, min: 117, max: 253 },
};

/** La clé d'un mot arabe : sans harakat, sans tatwîl, sans ponctuation autour. */
export const cleArabe = (mot: string) => formeArabe(mot).replace(/\s+/g, "");

const estGlose = (g: unknown): g is GloseSource =>
  Array.isArray(g) && g.length >= 1 && g.length <= 4 && g.every((x) => typeof x === "string") && (g[0] as string).trim().length > 0;

/** La glose d'un mot : celle de la phrase (n-ième occurrence), puis du lexique du lot, puis des mots-outils. */
export function gloseDe(cle: string, rang: number, phrase: PhraseSource, lexique: Record<string, GloseSource> = {}): { glose: GloseSource; ou: "phrase" | "lexique" | "outil" } | null {
  const g = phrase.g ?? {};
  if (rang > 1 && g[`${cle}#${rang}`]) return { glose: g[`${cle}#${rang}`], ou: "phrase" };
  if (g[cle]) return { glose: g[cle], ou: "phrase" };
  if (lexique[cle]) return { glose: lexique[cle], ou: "lexique" };
  if (MOTS_OUTILS[cle]) return { glose: MOTS_OUTILS[cle], ou: "outil" };
  return null;
}

/** La glose complète, prête pour la liseuse. */
export const gloseFinale = (g: GloseSource, cle: string): Glose => {
  const sortie: Glose = [g[0].trim(), (g[1] ?? "").trim().normalize("NFC") || cle, (g[2] ?? "").trim()];
  if (g[3]?.trim()) sortie.push(g[3].trim());
  return sortie;
};

export const lots = (id: string) =>
  existsSync(`${DOSSIER}/sortie/${id}`)
    ? readdirSync(`${DOSSIER}/sortie/${id}`)
        .filter((f) => /^pages-\d+\.json$/.test(f))
        .sort()
    : [];

const unPeu = (s: string) => (s.length > 90 ? `${s.slice(0, 90)}…` : s);
const PERMIS = /^[ء-غف-يً-ٰٟٱ ،؟؛.!:«»]+$/u;

/** Contrôle une histoire entière, ou un seul de ses lots (« pages-02.json ») pendant qu'on y travaille. */
export function controlerHistoire(id: string, fichierSeul?: string): { problemes: string[]; pages: number; mots: number } {
  const p: string[] = [];
  const dossier = `${DOSSIER}/sortie/${id}`;
  let meta: Meta | null = null;
  if (!id.startsWith("ar-")) p.push(`${id} : l'identifiant doit commencer par « ar- »`);
  try {
    meta = JSON.parse(readFileSync(`${dossier}/meta.json`, "utf8")) as Meta;
  } catch (e) {
    if (!fichierSeul || fichierSeul === "pages-01.json") p.push(`${id} : meta.json absent ou illisible (${(e as Error).message})`);
  }
  if (meta) {
    for (const k of ["id", "titre", "titreFr", "auteur", "niveau", "genre", "resume"] as const) if (typeof meta[k] !== "string" || !String(meta[k]).trim()) p.push(`${id} : meta « ${k} » manquant`);
    if (meta.id !== id) p.push(`${id} : meta « id » vaut « ${meta.id} »`);
    if (!NIVEAUX.includes(meta.niveau)) p.push(`${id} : niveau inconnu « ${meta.niveau} »`);
    if (typeof meta.titre === "string") {
      const mal = motsMalVocalises(meta.titre.replace(/[.؟!،:«»]/g, " "));
      if (mal.length) p.push(`${id} : titre arabe mal vocalisé (${mal.join(", ")})`);
    }
    if (meta.longue !== undefined && typeof meta.longue !== "boolean") p.push(`${id} : « longue » vaut true ou n'existe pas`);
    if (!Array.isArray(meta.questions) || meta.questions.length < 6 || meta.questions.length > 12) p.push(`${id} : il faut 6 à 12 questions de compréhension`);
    else
      meta.questions.forEach((q, k) => {
        if (!("o" in q)) p.push(`${id} : la question ${k + 1} doit être un choix (« o »)`);
        p.push(...controlerExercice(q, `${id} question ${k + 1}`));
      });
  }
  const fichiers = lots(id).filter((f) => !fichierSeul || f === fichierSeul);
  if (!fichiers.length) p.push(`${id} : aucun lot ${fichierSeul ?? "pages-NN.json"}`);
  let attendu = 1;
  let mots = 0;
  let pages = 0;
  const gabarit = meta ? (meta.longue === true ? GABARITS_LONGS : GABARITS)[meta.niveau] : undefined;
  for (const f of fichiers) {
    let lot: LotSource;
    try {
      lot = JSON.parse(readFileSync(`${dossier}/${f}`, "utf8")) as LotSource;
    } catch (e) {
      p.push(`${id}/${f} : JSON illisible (${(e as Error).message})`);
      continue;
    }
    if (fichierSeul) attendu = lot.debut;
    else if (lot.debut !== attendu) p.push(`${id}/${f} : « debut » vaut ${lot.debut}, attendu ${attendu}`);
    if (!Array.isArray(lot.pages) || !lot.pages.length) {
      p.push(`${id}/${f} : aucune page`);
      continue;
    }
    for (const [cle, g] of Object.entries(lot.lexique ?? {})) {
      if (!estGlose(g)) p.push(`${id}/${f} : glose du lexique « ${cle} » mal formée`);
      if (cle !== cleArabe(cle)) p.push(`${id}/${f} : clé du lexique « ${cle} » : écris « ${cleArabe(cle)} » (sans harakat)`);
    }
    lot.pages.forEach((page, k) => {
      const ou = `${id} p.${lot.debut + k}`;
      let motsPage = 0;
      if (!Array.isArray(page.p) || !page.p.length) return void p.push(`${ou} : page vide`);
      if (page.titre !== undefined) {
        if (typeof page.titre !== "string" || !page.titre.trim()) p.push(`${ou} : titre vide`);
        else {
          const mal = motsMalVocalises(page.titre.replace(/[.؟!،:«»]/g, " "));
          if (mal.length) p.push(`${ou} : titre mal vocalisé (${mal.join(", ")})`);
          if (!page.titreFr?.trim()) p.push(`${ou} : « titreFr » manquant`);
        }
      }
      page.p.forEach((para, j) => {
        if (!Array.isArray(para) || !para.length) return void p.push(`${ou} § ${j + 1} : paragraphe vide`);
        para.forEach((ph) => {
          if (typeof ph?.ar !== "string" || !ph.ar.trim() || /\n/.test(ph.ar)) return void p.push(`${ou} : phrase arabe vide ou sur plusieurs lignes`);
          const ar = ph.ar.normalize("NFC");
          if (typeof ph.fr !== "string" || !ph.fr.trim()) p.push(`${ou} : traduction manquante pour « ${unPeu(ar)} »`);
          if (!PERMIS.test(ar)) {
            const intrus = [...new Set([...ar].filter((c) => !PERMIS.test(c)))];
            p.push(`${ou} : signes non permis (${intrus.map((c) => `« ${c} » U+${c.codePointAt(0)!.toString(16).toUpperCase()}`).join(", ")}) dans « ${unPeu(ar)} »`);
          }
          const mal = motsMalVocalises(ar.replace(/[.؟!،؛:«»]/g, " "));
          if (mal.length) p.push(`${ou} : harakat incomplètes sur ${mal.map((m) => `« ${m} »`).join(", ")} dans « ${unPeu(ar)} »`);
          const soukouns = soukounsQuiSeSuivent(ar);
          if (soukouns.length) p.push(`${ou} : deux soukouns se suivent (${soukouns.join(" ; ")}) : mets la voyelle de liaison`);
          const g = ph.g ?? {};
          if (typeof g !== "object" || Array.isArray(g)) p.push(`${ou} : « g » doit être un objet`);
          const toks = motsDe(ar);
          const compte = new Map<string, number>();
          for (const t of toks) if (estMot(t)) compte.set(cleArabe(t), (compte.get(cleArabe(t)) ?? 0) + 1);
          for (const [cle, gl] of Object.entries(g)) {
            const [base, rang] = cle.split("#");
            if (!compte.has(base) || (rang && Number(rang) > (compte.get(base) ?? 0))) p.push(`${ou} : la glose « ${cle} » ne correspond à aucun mot de « ${unPeu(ar)} » (clé sans harakat attendue)`);
            if (!estGlose(gl)) p.push(`${ou} : glose « ${cle} » mal formée`);
            else if (gl[2] && !NATURES_GLOSE[gl[2]]) p.push(`${ou} : nature « ${gl[2]} » inconnue (glose « ${cle} »)`);
          }
          const vus = new Map<string, number>();
          for (const t of toks) {
            if (!estMot(t)) continue;
            motsPage++;
            const cle = cleArabe(t);
            const rang = (vus.get(cle) ?? 0) + 1;
            vus.set(cle, rang);
            if (!gloseDe(cle, rang, ph, lot.lexique)) p.push(`${ou} : le mot « ${t} » (clé « ${cle} ») n'a pas de glose dans « ${unPeu(ar)} »`);
          }
        });
      });
      if (gabarit && (motsPage < gabarit.min || motsPage > gabarit.max)) p.push(`${ou} : ${motsPage} mots (de ${gabarit.min} à ${gabarit.max} en ${meta!.niveau})`);
      mots += motsPage;
      pages++;
    });
    attendu = lot.debut + lot.pages.length;
  }
  if (!fichierSeul && gabarit && pages !== gabarit.pages) p.push(`${id} : ${pages} pages au lieu de ${gabarit.pages}`);
  return { problemes: p, pages, mots };
}
