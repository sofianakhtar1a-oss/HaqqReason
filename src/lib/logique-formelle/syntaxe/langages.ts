/*
 * Chaque logique a son langage : ce qu'il autorise (quantificateurs, identité, opérateurs modaux…) et comment il lit
 * une lettre. « F » est un prédicat au premier ordre, « un jour » en logique temporelle, « interdit » en logique
 * déontique : l'analyseur demande toujours le langage.
 */
import type { OpBinaire, OpUnaire } from "./ast";

export type LangageId =
  | "prop"
  | "po"
  | "so"
  | "modale"
  | "modale-po"
  | "temporelle"
  | "ltl"
  | "ctl"
  | "epistemique"
  | "deontique"
  | "dynamique"
  | "conditionnelle"
  | "floue"
  | "pertinence"
  | "libre";

export type Langage = {
  id: LangageId;
  nom: string;
  /** Prédicats en majuscules, termes en minuscules, quantificateurs, identité. */
  premierOrdre: boolean;
  /** Quantification sur des variables de prédicats (majuscules). */
  secondOrdre: boolean;
  /** Une majuscule seule peut être une variable propositionnelle (P, Q, R, à la manière de certains manuels). */
  atomesMajuscules: boolean;
  unaires: OpUnaire[];
  binaires: OpBinaire[];
  /** Les lettres majuscules qui sont des opérateurs dans ce langage (et ne peuvent donc pas nommer autre chose). */
  lettres: Record<string, OpUnaire | OpBinaire>;
  /** Opérateurs modaux indicés par un agent (K, B) ou un groupe (E, C, D). */
  agents: boolean;
  programmes: boolean;
  annonces: boolean;
  /** Le prédicat d'existence E! de la logique libre. */
  existence: boolean;
};

const CLASSIQUES: OpBinaire[] = ["et", "ou", "imp", "eq", "xor", "nand", "nor"];

function langage(id: LangageId, nom: string, o: Partial<Langage>): Langage {
  return {
    id,
    nom,
    premierOrdre: false,
    secondOrdre: false,
    atomesMajuscules: false,
    unaires: ["non"],
    binaires: CLASSIQUES,
    lettres: {},
    agents: false,
    programmes: false,
    annonces: false,
    existence: false,
    ...o,
  };
}

export const LANGAGES: Record<LangageId, Langage> = {
  prop: langage("prop", "logique propositionnelle", { atomesMajuscules: true }),
  po: langage("po", "logique du premier ordre", { premierOrdre: true }),
  so: langage("so", "logique du second ordre", { premierOrdre: true, secondOrdre: true }),
  modale: langage("modale", "logique modale propositionnelle", { unaires: ["non", "nec", "pos"], binaires: [...CLASSIQUES, "strict"] }),
  "modale-po": langage("modale-po", "logique modale du premier ordre", { premierOrdre: true, unaires: ["non", "nec", "pos"], binaires: [...CLASSIQUES, "strict"] }),
  temporelle: langage("temporelle", "logique temporelle de Prior", {
    unaires: ["non", "G", "F", "H", "P"],
    binaires: [...CLASSIQUES, "U", "S"],
    lettres: { G: "G", F: "F", H: "H", P: "P", U: "U", S: "S" },
  }),
  ltl: langage("ltl", "logique temporelle linéaire (LTL)", {
    unaires: ["non", "X", "F", "G"],
    binaires: [...CLASSIQUES, "U", "R", "W"],
    lettres: { X: "X", F: "F", G: "G", U: "U", R: "R", W: "W" },
  }),
  ctl: langage("ctl", "logique temporelle arborescente (CTL)", {
    unaires: ["non", "AX", "EX", "AF", "EF", "AG", "EG"],
    binaires: [...CLASSIQUES, "AU", "EU"],
    lettres: {},
  }),
  epistemique: langage("epistemique", "logique épistémique", {
    unaires: ["non", "K", "B", "E", "C", "D"],
    lettres: { K: "K", B: "B", E: "E", C: "C", D: "D" },
    agents: true,
    annonces: true,
  }),
  deontique: langage("deontique", "logique déontique", {
    unaires: ["non", "O", "Pe", "I"],
    lettres: { O: "O", P: "Pe", F: "I" },
  }),
  dynamique: langage("dynamique", "logique dynamique propositionnelle", { programmes: true }),
  conditionnelle: langage("conditionnelle", "logique conditionnelle", { unaires: ["non", "nec", "pos"], binaires: [...CLASSIQUES, "cf", "cfp", "strict"] }),
  floue: langage("floue", "logique floue", { binaires: ["et", "ou", "imp", "eq", "fet", "fou"] }),
  pertinence: langage("pertinence", "logique de la pertinence", { binaires: [...CLASSIQUES, "fusion"] }),
  libre: langage("libre", "logique libre", { premierOrdre: true, existence: true }),
};

/** Les variables d'individus : u, v, w, x, y, z (avec indices ou primes). Les autres minuscules sont des constantes. */
export const estVariableIndividu = (nom: string) => /^[u-z]/.test(nom);
/** Les symboles de fonction : f, g, h (suivis d'une parenthèse). */
export const LETTRES_FONCTIONS = new Set(["f", "g", "h"]);
