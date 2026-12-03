/*
 * Le contrôle des dictées arabes (scripts/langues/arabe/dictees/sortie/<niveau>.json) : format,
 * 20 dictées de 8 phrases, longueurs du niveau, signes permis, harakat complètes, soukouns qui se
 * suivent, piège qui cite un mot de la dictée, doublons.
 */
import { existsSync, readFileSync } from "node:fs";
import { formeArabe, motsMalVocalises, soukounsQuiSeSuivent } from "../../../../src/lib/langues/arabe/ecriture";

export const DOSSIER = "scripts/langues/arabe/dictees";
export const NIVEAUX = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export type NiveauDictee = (typeof NIVEAUX)[number];
export const PAR_NIVEAU = 20;
export const PHRASES = 8;
/** Les dictées longues : 10 par niveau, de 15 phrases qui se suivent (un vrai texte suivi). */
export const PAR_NIVEAU_LONGUES = 10;
export const PHRASES_LONGUES = 15;
/** Où se trouve le fichier d'un niveau (série courte ou longue). */
export const cheminSortie = (niveau: string, longues = false) => `${DOSSIER}/sortie/${longues ? "longues/" : ""}${niveau}.json`;

export type PhraseSource = { ar: string; fr: string };
export type DicteeSource = { n: number; titre: string; piege: string; phrases: PhraseSource[] };
export type FichierDictees = { niveau: string; dictees: DicteeSource[] };

/** Mots par phrase et par dictée, selon le niveau. */
export const LONGUEURS: Record<NiveauDictee, { phrase: [number, number]; dictee: [number, number] }> = {
  A1: { phrase: [3, 7], dictee: [30, 50] },
  A2: { phrase: [4, 9], dictee: [40, 65] },
  B1: { phrase: [5, 11], dictee: [55, 80] },
  B2: { phrase: [6, 12], dictee: [60, 90] },
  C1: { phrase: [6, 13], dictee: [65, 95] },
  C2: { phrase: [7, 14], dictee: [70, 100] },
};

/** Mots par dictée longue (15 phrases), selon le niveau ; les phrases gardent les longueurs ci-dessus. */
export const LONGUEURS_LONGUES: Record<NiveauDictee, [number, number]> = {
  A1: [56, 94],
  A2: [75, 122],
  B1: [103, 150],
  B2: [112, 169],
  C1: [122, 178],
  C2: [131, 188],
};

/** Les lettres arabes, les harakat, l'espace, la virgule arabe ; un seul signe final. */
const PERMIS = /^[ء-غف-يً-ٰٟٱ ،]+[.؟!]$/u;
const motsDe = (s: string) => s.split(/\s+/).filter(Boolean);

export function controlerNiveau(niveau: NiveauDictee, longues = false): { problemes: string[]; avertissements: string[]; fichier?: FichierDictees } {
  const problemes: string[] = [];
  const avertissements: string[] = [];
  const chemin = cheminSortie(niveau, longues);
  const NOMBRE = longues ? PAR_NIVEAU_LONGUES : PAR_NIVEAU;
  const N_PHRASES = longues ? PHRASES_LONGUES : PHRASES;
  if (!existsSync(chemin)) return { problemes: [`${chemin} n'existe pas`], avertissements };
  let fichier: FichierDictees;
  try {
    fichier = JSON.parse(readFileSync(chemin, "utf8")) as FichierDictees;
  } catch (e) {
    return { problemes: [`${chemin} : JSON illisible (${(e as Error).message})`], avertissements };
  }
  if (fichier.niveau !== niveau) problemes.push(`niveau : « ${fichier.niveau} » au lieu de « ${niveau} »`);
  if (!Array.isArray(fichier.dictees)) return { problemes: [...problemes, "« dictees » doit être une liste"], avertissements };
  if (fichier.dictees.length !== NOMBRE) problemes.push(`${fichier.dictees.length} dictées au lieu de ${NOMBRE}`);
  const L = longues ? { phrase: LONGUEURS[niveau].phrase, dictee: LONGUEURS_LONGUES[niveau] } : LONGUEURS[niveau];
  const vues = new Map<string, string>();
  // Une dictée longue ne reprend aucune phrase de la série courte du même niveau.
  if (longues && existsSync(cheminSortie(niveau)))
    try {
      for (const d of (JSON.parse(readFileSync(cheminSortie(niveau), "utf8")) as FichierDictees).dictees ?? []) for (const ph of d.phrases ?? []) vues.set(formeArabe(ph.ar ?? ""), `dictée courte ${d.n}`);
    } catch {
      /* la série courte illisible est signalée par son propre contrôle */
    }
  fichier.dictees.forEach((d, k) => {
    const ou = `dictée ${d?.n ?? k + 1}`;
    if (d.n !== k + 1) problemes.push(`${ou} : numéro ${d.n} au lieu de ${k + 1}`);
    if (typeof d.titre !== "string" || !d.titre.trim() || d.titre.trim().split(/\s+/).length > 5 || /[.!?]$/.test(d.titre.trim())) problemes.push(`${ou} : titre de 1 à 5 mots, sans point final (« ${d.titre} »)`);
    if (typeof d.piege !== "string" || !d.piege.trim()) problemes.push(`${ou} : piège manquant`);
    else {
      if (d.piege.length > 180) problemes.push(`${ou} : piège trop long (${d.piege.length} caractères, 180 au plus)`);
      const cites = [...d.piege.matchAll(/«\s*([^»]+?)\s*»/g)].map((m) => m[1]).filter((c) => /[ء-ي]/.test(c));
      const texte = new Set(d.phrases?.flatMap((p) => motsDe(formeArabe(p.ar ?? ""))) ?? []);
      if (!cites.length) problemes.push(`${ou} : le piège doit citer entre « » un mot arabe de la dictée`);
      else if (!cites.some((c) => motsDe(formeArabe(c)).every((m) => texte.has(m)))) problemes.push(`${ou} : aucun mot cité dans le piège (${cites.join(", ")}) ne figure dans la dictée`);
    }
    if (!Array.isArray(d.phrases) || d.phrases.length !== N_PHRASES) {
      problemes.push(`${ou} : ${d.phrases?.length ?? 0} phrases au lieu de ${N_PHRASES}`);
      return;
    }
    let total = 0;
    d.phrases.forEach((p, i) => {
      const ici = `${ou}, phrase ${i + 1}`;
      if (typeof p.ar !== "string" || typeof p.fr !== "string" || !p.ar.trim() || !p.fr.trim()) {
        problemes.push(`${ici} : « ar » et « fr » sont obligatoires`);
        return;
      }
      const ar = p.ar.normalize("NFC").trim();
      if (!PERMIS.test(ar)) {
        const intrus = [...new Set([...ar.slice(0, -1)].filter((c) => !/[ء-غف-يً-ٰٟٱ ،]/u.test(c)))];
        problemes.push(`${ici} : signes non permis ${intrus.length ? `(${intrus.map((c) => `« ${c} » U+${c.codePointAt(0)!.toString(16).toUpperCase()}`).join(", ")})` : "(il faut finir par . ؟ ou !)"} dans « ${ar} »`);
      }
      if (/\s{2,}|^\s|\s$/.test(p.ar)) problemes.push(`${ici} : espaces en trop`);
      const n = motsDe(ar).length;
      total += n;
      if (n < L.phrase[0] || n > L.phrase[1]) problemes.push(`${ici} : ${n} mots (de ${L.phrase[0]} à ${L.phrase[1]} en ${niveau}) dans « ${ar} »`);
      const mal = motsMalVocalises(ar.replace(/[.؟!،]/g, " "));
      if (mal.length) problemes.push(`${ici} : harakat incomplètes sur ${mal.map((m) => `« ${m} »`).join(", ")}`);
      const soukouns = soukounsQuiSeSuivent(ar);
      if (soukouns.length) problemes.push(`${ici} : deux soukouns se suivent (${soukouns.join(" ; ")}) : mets la voyelle de liaison`);
      if (!/[.!?»…]$/.test(p.fr.trim())) avertissements.push(`${ici} : la traduction ne finit pas par une ponctuation`);
      const cle = formeArabe(ar);
      if (vues.has(cle)) problemes.push(`${ici} : phrase déjà dictée (${vues.get(cle)})`);
      else vues.set(cle, ici);
    });
    if (total < L.dictee[0] || total > L.dictee[1]) problemes.push(`${ou} : ${total} mots en tout (de ${L.dictee[0]} à ${L.dictee[1]} en ${niveau})`);
  });
  return { problemes, avertissements, fichier };
}
