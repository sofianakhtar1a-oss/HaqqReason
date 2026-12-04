/*
 * Ce que le studio fait enregistrer : tout ce que l'alphabet fait entendre, exactement comme l'application
 * le dit (même texte, même façon de lire), pour que chaque enregistrement retombe sur sa bonne empreinte.
 * Les lignes de syllabes (« بَ بِ بُ ») ne s'enregistrent pas : elles se disent syllabe par syllabe.
 */
import { texteArabeDit, type FaconDeLire } from "../../voix";
import { LETTRES, PAIRES, SIGNES, type IdLettre, type Lettre } from "../alphabet";
import { BIEN_PRONONCER } from "../prononcer";
import { grille, SORTES_SYLLABES } from "../syllabes";
import { empreinteSon } from "./registre";

export type AEnregistrer = {
  /** Empreinte du texte dit. */
  cle: string;
  /** Ce que la voix aurait reçu (et ce qu'il faut dire). */
  dit: string;
  /** Ce que l'application affiche. */
  texte: string;
  /** Comment le dire, en clair (« ba », « le nom de la lettre »…). */
  aide: string;
  groupe: GroupeStudio;
  /** La façon de lire que l'application demande pour ce texte (pour le faire entendre à l'identique). */
  options?: { lecture?: FaconDeLire; translit?: string };
  /** La lettre travaillée, quand il y en a une (pour ouvrir la leçon du professeur). */
  lettre?: IdLettre;
};

export const GROUPES_STUDIO = ["Lettres et voyelles", "Noms des lettres", "Signes", "Syllabes", "Prononcer juste", "Mots d'exemple"] as const;
export type GroupeStudio = (typeof GROUPES_STUDIO)[number];

const FATHA = "َ";
const KASRA = "ِ";
const DAMMA = "ُ";

/** La lettre et sa voyelle, comme la dit la bouche en coupe (بَ، بِ، بُ ; le nom pour l'alif, أَ إِ أُ pour la hamza). */
export function syllabeLettre(l: Pick<Lettre, "id" | "lettre">, voyelle: "a" | "i" | "u" | null): string {
  if (l.id === "alif") return "أَلِفْ";
  if (l.id === "hamza") return voyelle === "i" ? "إِ" : voyelle === "u" ? "أُ" : "أَ";
  return `${l.lettre}${voyelle === "i" ? KASRA : voyelle === "u" ? DAMMA : FATHA}`;
}

const VOYELLES = [
  ["a", FATHA, "a"],
  ["i", KASRA, "i"],
  ["u", DAMMA, "u"],
] as const;

/** Tout ce qu'il faut enregistrer pour l'alphabet, sans doublon (une même empreinte n'apparaît qu'une fois). */
export function aEnregistrer(): AEnregistrer[] {
  const liste: AEnregistrer[] = [];
  const vus = new Set<string>();
  const ajouter = (texte: string, options: { lecture?: FaconDeLire; translit?: string } | undefined, aide: string, groupe: GroupeStudio, lettre?: IdLettre) => {
    if (!texte || !/[ء-ي]/.test(texte)) return;
    const dit = texteArabeDit(texte, options);
    const cle = empreinteSon(dit);
    if (vus.has(cle)) return;
    vus.add(cle);
    liste.push({ cle, dit, texte, aide, groupe, options, lettre });
  };
  for (const l of LETTRES) {
    for (const [v, , son] of VOYELLES) {
      const s = syllabeLettre(l, v);
      ajouter(s, { lecture: "complet" }, l.id === "alif" ? "« alif », le nom de la lettre" : `${l.nomLatin} avec « ${son} »`, "Lettres et voyelles", l.id);
    }
  }
  for (const l of LETTRES) ajouter(l.nom, { lecture: "pause" }, `${l.nomLatin} : le nom de la lettre, à la pause`, "Noms des lettres", l.id);
  for (const s of SIGNES) {
    ajouter(s.dit ?? s.montre, s.dit ? undefined : { lecture: "complet" }, `Le signe « ${s.nom} »`, "Signes");
    // Une suite de syllabes (« بَا بُو بِي ») se dit syllabe par syllabe : chacune s'enregistre seule.
    for (const p of s.montre.split(/\s+/)) if (p !== s.montre) ajouter(p, { lecture: "complet" }, `Le signe « ${s.nom} » : ${p}`, "Signes");
  }
  for (const so of SORTES_SYLLABES)
    for (const li of grille(so.id)) for (const c of li.cellules) ajouter(c.ar, { lecture: "complet" }, `« ${c.tr} » (${so.nom.toLowerCase()})`, "Syllabes", li.id);
  for (const l of LETTRES) {
    const p = BIEN_PRONONCER[l.id];
    if (!p) continue;
    if (p.sonSeul) ajouter(p.sonSeul, { lecture: "complet" }, `${l.nomLatin} : le son seul${p.sonSeulDit ? `, ${p.sonSeulDit}` : ""}`, "Prononcer juste", l.id);
    if (p.voyelles)
      for (const [v, signe] of VOYELLES) ajouter(l.id === "hamza" ? syllabeLettre(l, v) : `${l.lettre}${signe}`, { lecture: "complet" }, `${l.nomLatin} : ${p.voyelles[v]}`, "Prononcer juste", l.id);
  }
  for (const l of LETTRES) for (const x of l.exemples) ajouter(x.ar, { translit: x.translit }, `« ${x.translit} »`, "Mots d'exemple", l.id);
  for (const s of SIGNES) for (const x of s.exemples) ajouter(x.ar, { translit: x.translit }, `« ${x.translit} »`, "Mots d'exemple");
  for (const p of PAIRES) for (const m of p.mots) ajouter(m.ar, { translit: m.translit }, `« ${m.translit} »`, "Mots d'exemple");
  return liste;
}
