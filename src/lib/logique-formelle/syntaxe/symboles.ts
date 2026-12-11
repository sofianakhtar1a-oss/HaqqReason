/*
 * Les symboles de l'espace « Logique » : pour chaque connecteur et chaque opérateur, son glyphe, son nom, sa
 * lecture en français, sa famille de couleur et les façons de le taper sur un clavier ordinaire.
 *
 * Une seule table pour tout l'espace : le cours, les exercices, le clavier, les arbres et les tables de vérité en
 * tirent la même couleur (variable CSS `--lf-<famille>`, définie pour le thème clair et pour le thème sombre).
 */
import type { OpBinaire, OpUnaire, Quantificateur } from "./ast";

/** Les familles de couleur. Les opérateurs duaux ont des couleurs appariées : les « boîtes » et les « diamants ». */
export type Famille =
  | "non"
  | "et"
  | "ou"
  | "imp"
  | "eq"
  | "xor"
  | "nand"
  | "nor"
  | "const"
  | "tout"
  | "existe"
  | "egal"
  | "boite"
  | "diamant"
  | "suivant"
  | "jusqua"
  | "contrefactuel"
  | "strict"
  | "fort"
  | "annonce"
  | "meta"
  | "atome"
  | "metavar"
  | "variable"
  | "constante"
  | "fonction"
  | "predicat"
  | "programme"
  | "agent"
  | "ponctuation";

export type DefSymbole = {
  glyphe: string;
  famille: Famille;
  nom: string;
  /** Comment on le lit à voix haute. */
  lecture: string;
  /** Les suites de touches qui le donnent sur un clavier ordinaire (converties pendant la frappe). */
  saisies: string[];
};

/** Les connecteurs binaires (et opérateurs binaires) : glyphe et famille. */
export const BINAIRES: Record<OpBinaire, DefSymbole> = {
  et: { glyphe: "∧", famille: "et", nom: "conjonction", lecture: "et", saisies: ["&", "&&", "/\\", "^"] },
  ou: { glyphe: "∨", famille: "ou", nom: "disjonction (inclusive)", lecture: "ou", saisies: ["|", "||", "\\/"] },
  imp: { glyphe: "→", famille: "imp", nom: "implication (conditionnel matériel)", lecture: "si… alors…", saisies: ["->", "=>", "⊃"] },
  eq: { glyphe: "↔", famille: "eq", nom: "biconditionnel", lecture: "si et seulement si", saisies: ["<->", "<=>"] },
  xor: { glyphe: "⊕", famille: "xor", nom: "disjonction exclusive", lecture: "ou bien… ou bien…", saisies: ["xor"] },
  nand: { glyphe: "↑", famille: "nand", nom: "barre de Sheffer (non-et)", lecture: "pas à la fois… et…", saisies: ["nand"] },
  nor: { glyphe: "↓", famille: "nor", nom: "flèche de Peirce (non-ou)", lecture: "ni… ni…", saisies: ["nor"] },
  U: { glyphe: "U", famille: "jusqua", nom: "jusqu'à ce que", lecture: "… jusqu'à ce que …", saisies: [] },
  R: { glyphe: "R", famille: "jusqua", nom: "relâche", lecture: "… relâche …", saisies: [] },
  W: { glyphe: "W", famille: "jusqua", nom: "jusqu'à (faible)", lecture: "… jusqu'à ce que … (peut-être jamais)", saisies: [] },
  S: { glyphe: "S", famille: "jusqua", nom: "depuis", lecture: "… depuis que …", saisies: [] },
  AU: { glyphe: "AU", famille: "jusqua", nom: "sur tout chemin, jusqu'à", lecture: "sur tout chemin, … jusqu'à ce que …", saisies: [] },
  EU: { glyphe: "EU", famille: "jusqua", nom: "sur un chemin, jusqu'à", lecture: "sur un chemin au moins, … jusqu'à ce que …", saisies: [] },
  cf: { glyphe: "□→", famille: "contrefactuel", nom: "contrefactuel « serait »", lecture: "si c'était le cas que…, ce serait le cas que…", saisies: ["[]->"] },
  cfp: { glyphe: "◇→", famille: "contrefactuel", nom: "contrefactuel « pourrait »", lecture: "si c'était le cas que…, ce pourrait être le cas que…", saisies: ["<>->"] },
  strict: { glyphe: "⥽", famille: "strict", nom: "implication stricte", lecture: "implique strictement", saisies: [] },
  fusion: { glyphe: "∘", famille: "fort", nom: "fusion", lecture: "fusion", saisies: ["fus"] },
  fet: { glyphe: "⊗", famille: "fort", nom: "conjonction forte", lecture: "et (fort)", saisies: [] },
  fou: { glyphe: "⊕", famille: "fort", nom: "disjonction forte", lecture: "ou (fort)", saisies: [] },
};

/** Les opérateurs à un argument. */
export const UNAIRES: Record<OpUnaire, DefSymbole> = {
  non: { glyphe: "¬", famille: "non", nom: "négation", lecture: "non", saisies: ["~", "!", "-"] },
  nec: { glyphe: "□", famille: "boite", nom: "nécessité", lecture: "il est nécessaire que", saisies: ["[]"] },
  pos: { glyphe: "◇", famille: "diamant", nom: "possibilité", lecture: "il est possible que", saisies: ["<>"] },
  G: { glyphe: "G", famille: "boite", nom: "toujours (à l'avenir)", lecture: "il sera toujours le cas que", saisies: [] },
  F: { glyphe: "F", famille: "diamant", nom: "un jour (à l'avenir)", lecture: "il sera un jour le cas que", saisies: [] },
  H: { glyphe: "H", famille: "boite", nom: "toujours (dans le passé)", lecture: "il a toujours été le cas que", saisies: [] },
  P: { glyphe: "P", famille: "diamant", nom: "un jour (dans le passé)", lecture: "il a été un jour le cas que", saisies: [] },
  X: { glyphe: "X", famille: "suivant", nom: "à l'instant suivant", lecture: "à l'instant suivant", saisies: [] },
  AX: { glyphe: "AX", famille: "suivant", nom: "sur tout chemin, à l'instant suivant", lecture: "quoi qu'il arrive, à l'instant suivant", saisies: [] },
  EX: { glyphe: "EX", famille: "suivant", nom: "sur un chemin, à l'instant suivant", lecture: "il se peut qu'à l'instant suivant", saisies: [] },
  AF: { glyphe: "AF", famille: "diamant", nom: "inévitablement", lecture: "quoi qu'il arrive, un jour", saisies: [] },
  EF: { glyphe: "EF", famille: "diamant", nom: "possiblement un jour", lecture: "il se peut qu'un jour", saisies: [] },
  AG: { glyphe: "AG", famille: "boite", nom: "invariablement", lecture: "quoi qu'il arrive, toujours", saisies: [] },
  EG: { glyphe: "EG", famille: "boite", nom: "possiblement toujours", lecture: "il se peut que toujours", saisies: [] },
  K: { glyphe: "K", famille: "boite", nom: "savoir", lecture: "sait que", saisies: [] },
  B: { glyphe: "B", famille: "boite", nom: "croire", lecture: "croit que", saisies: [] },
  E: { glyphe: "E", famille: "boite", nom: "tous savent", lecture: "chacun du groupe sait que", saisies: [] },
  C: { glyphe: "C", famille: "boite", nom: "connaissance commune", lecture: "il est de connaissance commune que", saisies: [] },
  D: { glyphe: "D", famille: "boite", nom: "connaissance distribuée", lecture: "le groupe sait collectivement que", saisies: [] },
  O: { glyphe: "O", famille: "boite", nom: "obligation", lecture: "il est obligatoire que", saisies: [] },
  Pe: { glyphe: "P", famille: "diamant", nom: "permission", lecture: "il est permis que", saisies: [] },
  I: { glyphe: "F", famille: "boite", nom: "interdiction", lecture: "il est interdit que", saisies: [] },
};

export const QUANTIFICATEURS: Record<Quantificateur, DefSymbole> = {
  tout: { glyphe: "∀", famille: "tout", nom: "quantificateur universel", lecture: "pour tout", saisies: ["\\A", "\\forall", "forall", "pourtout"] },
  existe: { glyphe: "∃", famille: "existe", nom: "quantificateur existentiel", lecture: "il existe", saisies: ["\\E", "\\exists", "exists", "existe"] },
  unique: { glyphe: "∃!", famille: "existe", nom: "quantificateur d'unicité", lecture: "il existe un et un seul", saisies: ["\\E!"] },
};

/** Les constantes et les signes du métalangage. */
export const AUTRES: Record<string, DefSymbole> = {
  vrai: { glyphe: "⊤", famille: "const", nom: "le vrai (verum)", lecture: "le vrai", saisies: ["\\top", "top"] },
  faux: { glyphe: "⊥", famille: "const", nom: "le faux (falsum, absurdité)", lecture: "le faux", saisies: ["_|_", "\\bot", "bot"] },
  egal: { glyphe: "=", famille: "egal", nom: "identité", lecture: "est identique à", saisies: [] },
  different: { glyphe: "≠", famille: "egal", nom: "non-identité", lecture: "est distinct de", saisies: ["!=", "/="] },
  deduit: { glyphe: "⊢", famille: "meta", nom: "déductibilité", lecture: "permet de déduire", saisies: ["|-"] },
  consequence: { glyphe: "⊨", famille: "meta", nom: "conséquence sémantique", lecture: "a pour conséquence", saisies: ["|="] },
  nonDeduit: { glyphe: "⊬", famille: "meta", nom: "non-déductibilité", lecture: "ne permet pas de déduire", saisies: ["|/-"] },
  nonConsequence: { glyphe: "⊭", famille: "meta", nom: "non-conséquence", lecture: "n'a pas pour conséquence", saisies: ["|/="] },
  equivalence: { glyphe: "≡", famille: "meta", nom: "équivalence logique (métalangage)", lecture: "est logiquement équivalente à", saisies: ["==="] },
  donc: { glyphe: "∴", famille: "meta", nom: "donc", lecture: "donc", saisies: [] },
};

/** Les mots français acceptés à la place des symboles (« p et q », « non p », « p implique q »). */
export const MOTS: Record<string, string> = {
  non: "¬",
  et: "∧",
  ou: "∨",
  implique: "→",
  ssi: "↔",
  xor: "⊕",
  nand: "↑",
  nor: "↓",
  vrai: "⊤",
  faux: "⊥",
  top: "⊤",
  bot: "⊥",
  forall: "∀",
  pourtout: "∀",
  exists: "∃",
  existe: "∃",
};

/**
 * Les suites de touches converties pendant la frappe, de la plus longue à la plus courte (la plus longue l'emporte).
 * Le clavier à l'écran tape directement les glyphes ; ces raccourcis servent au clavier physique.
 */
export const RACCOURCIS: [string, string][] = [
  ["\\forall", "∀"],
  ["\\exists", "∃"],
  ["<>->", "◇→"],
  ["[]->", "□→"],
  ["\\top", "⊤"],
  ["\\bot", "⊥"],
  ["\\E!", "∃!"],
  ["<->", "↔"],
  ["<=>", "↔"],
  ["|/-", "⊬"],
  ["|/=", "⊭"],
  ["_|_", "⊥"],
  ["===", "≡"],
  ["\\A", "∀"],
  ["\\E", "∃"],
  ["->", "→"],
  ["=>", "→"],
  ["<-", "←"],
  ["[]", "□"],
  ["<>", "◇"],
  ["/\\", "∧"],
  ["\\/", "∨"],
  ["&&", "∧"],
  ["||", "∨"],
  ["|-", "⊢"],
  ["|=", "⊨"],
  ["!=", "≠"],
  ["/=", "≠"],
  ["<=", "≤"],
  [">=", "≥"],
  ["~", "¬"],
  ["&", "∧"],
];

/** Chiffres en indice, pour p₁, x₂, K₁… */
export const INDICES = "₀₁₂₃₄₅₆₇₈₉";
export const enIndice = (s: string) => s.replace(/[0-9]/g, (c) => INDICES[Number(c)]);
export const depuisIndice = (s: string) => s.replace(/[₀-₉]/g, (c) => String(INDICES.indexOf(c)));

/** Lettres en indice disponibles en Unicode (pour Kₐ, Bₑ…). */
export const LETTRES_INDICE: Record<string, string> = { a: "ₐ", e: "ₑ", h: "ₕ", i: "ᵢ", j: "ⱼ", k: "ₖ", l: "ₗ", m: "ₘ", n: "ₙ", o: "ₒ", p: "ₚ", r: "ᵣ", s: "ₛ", t: "ₜ", u: "ᵤ", v: "ᵥ", x: "ₓ" };
export const INDICE_LETTRE: Record<string, string> = Object.fromEntries(Object.entries(LETTRES_INDICE).map(([a, b]) => [b, a]));

/** Les métavariables (lettres grecques minuscules) et les ensembles de formules (majuscules). */
export const METAVARIABLES = "φψχθξζηλμνπρστυω";
export const ENSEMBLES = "ΓΔΣΘΛΠΦΨ";
/** Les lettres grecques réservées aux programmes de la logique dynamique. */
export const PROGRAMMES_GRECS = "αβγδ";
