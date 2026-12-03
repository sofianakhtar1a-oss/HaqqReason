/*
 * Le contrôle de la liste de fréquence arabe (partagé par valider.mts et construire.mts).
 *
 * Étape 1, la liste : scripts/langues/arabe/frequence/liste/NN.txt, une ligne par mot :
 *   rang | arabe | français | nature | reprise
 * (reprise : l'identifiant d'un mot déjà présent dans les thèmes, « ≠ » pour un homographe voulu,
 * ou rien pour un mot nouveau).
 *
 * Étape 2, les fiches des mots nouveaux : scripts/langues/arabe/frequence/entrees/NN.txt :
 *   rang | arabe | français | nature | niveau | translittération | formes | exemple arabe | exemple français
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { formeArabe, motsMalVocalises, soukounsQuiSeSuivent } from "../../../../src/lib/langues/arabe/ecriture";

export const DOSSIER = "scripts/langues/arabe/frequence";
export const NATURES = ["n", "v", "adj", "adv", "expr", "prep", "pron", "conj", "det"] as const;
export const NATURE_LONGUE: Record<string, string> = { n: "nom", v: "verbe", adj: "adjectif", adv: "adverbe", expr: "expression", prep: "préposition", pron: "pronom", conj: "conjonction", det: "déterminant" };
const NIVEAUX = ["A1", "A2", "B1", "B2", "C1", "C2"];

/** Le niveau attendu d'un rang (à un niveau près). */
export function niveauDuRang(rang: number): string {
  if (rang <= 700) return "A1";
  if (rang <= 1500) return "A2";
  if (rang <= 2500) return "B1";
  if (rang <= 3400) return "B2";
  if (rang <= 4100) return "C1";
  return "C2";
}

export type Existant = { id: string; ar: string; fr: string; nature: string; niveau: string };
export type LigneListe = { rang: number; ar: string; fr: string; nature: string; reprise: string; ou: string };
export type Fiche = { rang: number; ar: string; fr: string; nature: string; niveau: string; translit: string; formes: string; exAr: string; exFr: string; ou: string };

/** Les lettres arabes, les harakat, l'espace (le mot lui-même). */
const MOT_PERMIS = /^[ء-غف-يً-ٰٟٱ ]+$/u;
/** Les phrases d'exemple : lettres, harakat, espace, ponctuation arabe. */
const PHRASE_PERMISE = /^[ء-غف-يً-ٰٟٱ ،؟؛.!:«»]+$/u;
const nfc = (s: string) => s.normalize("NFC").trim();
const unPeu = (s: string) => (s.length > 80 ? `${s.slice(0, 80)}…` : s);

export function lireExistants(): Map<string, Existant> {
  const m = new Map<string, Existant>();
  const texte = readFileSync(`${DOSSIER}/existants.tsv`, "utf8").trim().split("\n").slice(1);
  for (const l of texte) {
    const [id, ar, fr, nature, niveau] = l.split("\t");
    m.set(id, { id, ar: nfc(ar), fr, nature, niveau });
  }
  return m;
}

const fichiers = (sous: string) =>
  existsSync(`${DOSSIER}/${sous}`)
    ? readdirSync(`${DOSSIER}/${sous}`)
        .filter((f) => /^\d+\.txt$/.test(f))
        .sort((a, b) => Number(a.split(".")[0]) - Number(b.split(".")[0]))
    : [];

export function lireListe(): { lignes: LigneListe[]; problemes: string[]; avis: string[] } {
  const problemes: string[] = [];
  const avis: string[] = [];
  const lignes: LigneListe[] = [];
  const existants = lireExistants();
  // Les formes vocalisées déjà présentes, par nature.
  const parForme = new Map<string, Existant[]>();
  for (const e of existants.values()) {
    const k = `${e.ar}|${e.nature}`;
    parForme.set(k, [...(parForme.get(k) ?? []), e]);
  }
  const vus = new Map<string, number>();
  const reprises = new Map<string, number>();
  let attendu = 1;
  for (const f of fichiers("liste")) {
    readFileSync(`${DOSSIER}/liste/${f}`, "utf8")
      .split("\n")
      .forEach((brut, k) => {
        const l = brut.trim();
        if (!l || l.startsWith("#")) return;
        const ou = `liste/${f} ligne ${k + 1}`;
        const champs = l.split("|").map((x) => x.trim());
        if (champs.length < 4 || champs.length > 5) return void problemes.push(`${ou} : 4 ou 5 champs attendus (« ${unPeu(l)} »)`);
        const [r, arBrut, fr, nature, reprise = ""] = champs;
        const rang = Number(r);
        const ar = nfc(arBrut);
        if (!Number.isInteger(rang)) return void problemes.push(`${ou} : rang illisible « ${r} »`);
        if (rang !== attendu) problemes.push(`${ou} : rang ${rang}, attendu ${attendu}`);
        attendu = rang + 1;
        if (!MOT_PERMIS.test(ar)) problemes.push(`${ou} : « ${ar} » contient des signes non permis`);
        const mal = motsMalVocalises(ar);
        if (mal.length) problemes.push(`${ou} : harakat incomplètes sur ${mal.map((m) => `« ${m} »`).join(", ")}`);
        if (!fr) problemes.push(`${ou} : sens français manquant`);
        if (!(NATURES as readonly string[]).includes(nature)) problemes.push(`${ou} : nature « ${nature} » inconnue (${NATURES.join(", ")})`);
        const cle = `${ar}|${nature}`;
        if (vus.has(cle)) problemes.push(`${ou} : « ${ar} » (${nature}) déjà au rang ${vus.get(cle)}`);
        else vus.set(cle, rang);
        if (reprise && reprise !== "≠") {
          const e = existants.get(reprise);
          if (!e) problemes.push(`${ou} : reprise « ${reprise} » inconnue (voir existants.tsv)`);
          else {
            if (formeArabe(e.ar) !== formeArabe(ar)) problemes.push(`${ou} : la reprise « ${reprise} » est « ${e.ar} », pas « ${ar} »`);
            if (reprises.has(reprise)) problemes.push(`${ou} : reprise « ${reprise} » déjà utilisée au rang ${reprises.get(reprise)}`);
            reprises.set(reprise, rang);
          }
        } else if (!reprise) {
          const memes = parForme.get(`${ar}|${NATURE_LONGUE[nature] ?? nature}`);
          if (memes?.length) problemes.push(`${ou} : « ${ar} » existe déjà (${memes.map((e) => `${e.id} « ${e.fr} »`).join(" ; ")}) : écris son identifiant en reprise, ou « ≠ » si c'est un autre sens`);
        }
        lignes.push({ rang, ar, fr, nature, reprise, ou });
      });
  }
  return { lignes, problemes, avis };
}

export function lireFiches(liste: LigneListe[]): { fiches: Map<number, Fiche>; problemes: string[]; avis: string[]; manquants: number[] } {
  const problemes: string[] = [];
  const avis: string[] = [];
  const fiches = new Map<number, Fiche>();
  const parRang = new Map(liste.map((l) => [l.rang, l]));
  for (const f of fichiers("entrees")) {
    readFileSync(`${DOSSIER}/entrees/${f}`, "utf8")
      .split("\n")
      .forEach((brut, k) => {
        const l = brut.trim();
        if (!l || l.startsWith("#")) return;
        const ou = `entrees/${f} ligne ${k + 1}`;
        const champs = l.split("|").map((x) => x.trim());
        if (champs.length !== 9) return void problemes.push(`${ou} : 9 champs attendus, ${champs.length} trouvés (« ${unPeu(l)} »)`);
        const [r, arBrut, fr, nature, niveau, translit, formes, exArBrut, exFr] = champs;
        const rang = Number(r);
        const ar = nfc(arBrut);
        const exAr = nfc(exArBrut);
        const ligne = parRang.get(rang);
        if (!ligne) return void problemes.push(`${ou} : le rang ${r} n'est pas dans la liste`);
        if (ligne.reprise && ligne.reprise !== "≠") return void problemes.push(`${ou} : le rang ${rang} reprend ${ligne.reprise} : pas de fiche à écrire`);
        if (fiches.has(rang)) return void problemes.push(`${ou} : le rang ${rang} a déjà sa fiche (${fiches.get(rang)!.ou})`);
        if (formeArabe(ar) !== formeArabe(ligne.ar)) problemes.push(`${ou} : « ${ar} » n'est pas le mot du rang ${rang} (« ${ligne.ar} »)`);
        if (!MOT_PERMIS.test(ar)) problemes.push(`${ou} : « ${ar} » contient des signes non permis`);
        const mal = motsMalVocalises(ar);
        if (mal.length) problemes.push(`${ou} : harakat incomplètes sur ${mal.map((m) => `« ${m} »`).join(", ")}`);
        if (!fr) problemes.push(`${ou} : sens français manquant`);
        if (!(NATURES as readonly string[]).includes(nature)) problemes.push(`${ou} : nature « ${nature} » inconnue`);
        if (!NIVEAUX.includes(niveau)) problemes.push(`${ou} : niveau « ${niveau} » inconnu`);
        else {
          const ecart = Math.abs(NIVEAUX.indexOf(niveau) - NIVEAUX.indexOf(niveauDuRang(rang)));
          if (ecart > 1) avis.push(`${ou} : niveau ${niveau} pour le rang ${rang} (plutôt ${niveauDuRang(rang)})`);
        }
        if (!translit || /[|]/.test(translit)) problemes.push(`${ou} : translittération manquante`);
        if (!formes) problemes.push(`${ou} : formes manquantes (« - » s'il n'y a rien)`);
        else if (formes !== "-") {
          const malF = motsMalVocalises(nfc(formes).replace(/[·،,]/g, " "));
          if (malF.length) problemes.push(`${ou} : formes mal vocalisées (${malF.join(", ")})`);
        }
        if (!PHRASE_PERMISE.test(exAr)) {
          const intrus = [...new Set([...exAr].filter((c) => !PHRASE_PERMISE.test(c)))];
          problemes.push(`${ou} : signes non permis dans l'exemple (${intrus.map((c) => `« ${c} » U+${c.codePointAt(0)!.toString(16).toUpperCase()}`).join(", ")})`);
        }
        if (!/[.؟!]$/.test(exAr)) problemes.push(`${ou} : l'exemple arabe finit par . ؟ ou !`);
        const malEx = motsMalVocalises(exAr.replace(/[.؟!،؛:«»]/g, " "));
        if (malEx.length) problemes.push(`${ou} : harakat incomplètes dans l'exemple sur ${malEx.map((m) => `« ${m} »`).join(", ")}`);
        const souk = soukounsQuiSeSuivent(exAr);
        if (souk.length) problemes.push(`${ou} : deux soukouns se suivent dans l'exemple (${souk.join(" ; ")})`);
        const motsEx = exAr.split(/\s+/).length;
        if (motsEx < 3 || motsEx > 14) avis.push(`${ou} : exemple de ${motsEx} mots (3 à 14)`);
        if (!/[.!?»…]$/.test(exFr)) problemes.push(`${ou} : l'exemple français finit par une ponctuation`);
        fiches.set(rang, { rang, ar, fr, nature, niveau, translit, formes, exAr, exFr, ou });
      });
  }
  const manquants = liste.filter((l) => (!l.reprise || l.reprise === "≠") && !fiches.has(l.rang)).map((l) => l.rang);
  return { fiches, problemes, avis, manquants };
}
