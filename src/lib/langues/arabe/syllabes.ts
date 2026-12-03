/*
 * Les grilles de syllabes : chaque lettre avec les trois voyelles brèves (بَ بِ بُ), les trois longues
 * (بَا بِي بُو), les trois tanwīn (بًا بٍ بٌ) et sans voyelle (أَبْ, son seul). La hamza ouvre la grille,
 * sur son alif (أَ إِ أُ), comme dans les cahiers d'écriture ; l'alif seul ne porte pas de voyelle.
 * Sans dépendance hors du module : sert à l'interface, aux exercices et aux tests.
 */
import { LETTRES, type IdLettre } from "./alphabet";
import { translitterer } from "./lecture";

export type SorteSyllabe = "breves" | "longues" | "tanwin" | "seul";
export type Cellule = { ar: string; tr: string; voyelle: "a" | "i" | "u" | "" };
export type Ligne = { id: IdLettre; lettre: string; nom: string; cellules: Cellule[] };

export const SORTES_SYLLABES: { id: SorteSyllabe; nom: string; idee: string }[] = [
  { id: "breves", nom: "Voyelles brèves", idee: "Fatha, kasra, damma : « ba », « bi », « bu » (dit « bou »), un seul temps." },
  { id: "longues", nom: "Voyelles longues", idee: "La voyelle suivie de sa lettre (ا après a, ي après i, و après u) : deux temps, « bā », « bī », « bū »." },
  { id: "tanwin", nom: "Tanwīn", idee: "La voyelle doublée ajoute un « n » : « ban », « bin », « bun » (l'accusatif prend un alif : بًا)." },
  { id: "seul", nom: "Sans voyelle", idee: "La lettre avec soukoun, après une hamza : le son seul de la lettre, comme on l'apprend en tajwīd (أَبْ « ab »)." },
];

const FATHA = "َ";
const DAMMA = "ُ";
const KASRA = "ِ";
const SOUKOUN = "ْ";
const VOYELLES: Cellule["voyelle"][] = ["a", "i", "u"];

/** Les cellules d'une lettre pour une sorte de syllabes. */
function cellules(l: string, sorte: SorteSyllabe, hamza: boolean): string[] {
  if (hamza) {
    if (sorte === "breves") return ["أَ", "إِ", "أُ"];
    if (sorte === "longues") return ["آ", "إِي", "أُو"];
    return [];
  }
  if (sorte === "breves") return [l + FATHA, l + KASRA, l + DAMMA];
  if (sorte === "longues") return [`${l}${FATHA}ا`, `${l}${KASRA}ي`, `${l}${DAMMA}و`];
  // L'accusatif indéfini prend un alif d'appui ; le lām et l'alif s'enlacent (لًا).
  if (sorte === "tanwin") return [`${l}ًا`, `${l}ٍ`, `${l}ٌ`];
  return [`أَ${l}${SOUKOUN}`];
}

/** La grille d'une sorte de syllabes : une ligne par lettre (la hamza d'abord, sans l'alif). */
export function grille(sorte: SorteSyllabe): Ligne[] {
  const ordre = [LETTRES.find((l) => l.id === "hamza")!, ...LETTRES.filter((l) => l.id !== "alif" && l.id !== "hamza")];
  return ordre
    .map((l) => {
      const ars = cellules(l.lettre, sorte, l.id === "hamza").map((x) => x.normalize("NFC"));
      return {
        id: l.id,
        lettre: l.id === "hamza" ? "أ" : l.lettre,
        nom: l.nomLatin,
        cellules: ars.map((ar, k) => ({ ar, tr: translitterer(ar), voyelle: sorte === "seul" ? "a" : VOYELLES[k] })),
      };
    })
    .filter((x) => x.cellules.length > 0);
}

/** Toutes les syllabes que les exercices peuvent demander (pour juger les réponses). */
export const TOUTES_LES_SYLLABES = new Set(SORTES_SYLLABES.flatMap((s) => grille(s.id).flatMap((l) => l.cellules.map((c) => c.ar))));
