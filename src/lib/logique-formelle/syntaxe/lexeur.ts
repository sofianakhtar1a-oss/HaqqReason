/*
 * Le lexeur : découpe le texte tapé en jetons. Il accepte les symboles (¬ ∧ ∨ → …), les raccourcis du clavier
 * ordinaire (-> <-> [] <> |- …) et les variantes des manuels (⊃ pour →, ∼ pour ¬, ⇒, ⇔). Les mots (lettres,
 * indices, primes) restent entiers : c'est l'analyseur qui sait, selon le langage, comment les lire.
 */
import { RACCOURCIS } from "./symboles";

export type Jeton = {
  k: "mot" | "sym" | "fin";
  v: string;
  debut: number;
  fin: number;
};

/** Les variantes typographiques ramenées à un seul symbole (un caractère pour un caractère : les positions restent justes). */
const VARIANTES: Record<string, string> = {
  "⇒": "→",
  "⊃": "→",
  "⟶": "→",
  "⇔": "↔",
  "⟷": "↔",
  "⟺": "↔",
  "∼": "¬",
  "˜": "¬",
  "−": "-",
  "–": "-",
  "⋀": "∧",
  "⋁": "∨",
  "◻": "□",
  "☐": "□",
  "⬜": "□",
  "◊": "◇",
  "⋄": "◇",
  "⊻": "⊕",
  "⟙": "⊤",
  "⟘": "⊥",
  "〈": "⟨",
  "〉": "⟩",
  "∗": "*",
  "⋅": "·",
  "′": "'",
  "’": "'",
  "⊧": "⊨",
};

/** Les symboles d'un caractère. */
const SIMPLES = new Set([
  "(", ")", "[", "]", "⟨", "⟩", "{", "}", ",", ";", ".", ":", "?", "*", "+", "×", "·", "=", "≠", "<", ">", "≤", "≥",
  "∈", "∉", "⊆", "!", "∪", "¬", "∧", "∨", "→", "↔", "⊕", "↑", "↓", "⊤", "⊥", "□", "◇", "∀", "∃", "⊢", "⊨", "⊬", "⊭",
  "≡", "∴", "⥽", "∘", "⊗", "^", "~", "-", "|", "&", "←",
]);

const LETTRE = /[A-Za-zÀ-ÖØ-öø-ÿŒœͰ-Ͽ]/;
const SUITE_MOT = /[A-Za-z0-9À-ÖØ-öø-ÿŒœͰ-Ͽ₀-₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ']/;

export class ErreurSyntaxe extends Error {
  debut: number;
  fin: number;
  constructor(message: string, debut: number, fin: number) {
    super(message);
    this.debut = debut;
    this.fin = Math.max(fin, debut + 1);
  }
}

/** Remplace les variantes typographiques, caractère par caractère. */
export function normaliser(source: string): string {
  let s = "";
  for (const c of source.normalize("NFC")) s += VARIANTES[c] ?? c;
  return s;
}

export function lexer(sourceBrute: string): Jeton[] {
  const source = normaliser(sourceBrute);
  const jetons: Jeton[] = [];
  let i = 0;
  while (i < source.length) {
    const c = source[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    // Les raccourcis de plusieurs caractères : le plus long l'emporte.
    const raccourci = RACCOURCIS.find(([r]) => r.length > 1 && source.startsWith(r, i));
    if (raccourci) {
      jetons.push({ k: "sym", v: raccourci[1], debut: i, fin: i + raccourci[0].length });
      i += raccourci[0].length;
      continue;
    }
    // ∃! (unicité) reste d'un seul tenant.
    if (c === "∃" && source[i + 1] === "!") {
      jetons.push({ k: "sym", v: "∃!", debut: i, fin: i + 2 });
      i += 2;
      continue;
    }
    if (LETTRE.test(c)) {
      let j = i + 1;
      while (j < source.length && SUITE_MOT.test(source[j])) j++;
      // Un indice écrit « _1 », « _a » ou « _{a,b} ».
      if (source[j] === "_") {
        if (source[j + 1] === "{") {
          const ferme = source.indexOf("}", j + 2);
          if (ferme < 0) throw new ErreurSyntaxe("Accolade de l'indice jamais fermée.", j, j + 2);
          j = ferme + 1;
        } else if (j + 1 < source.length && /[A-Za-z0-9]/.test(source[j + 1])) {
          j += 2;
          while (j < source.length && /[0-9]/.test(source[j])) j++;
        }
      }
      jetons.push({ k: "mot", v: source.slice(i, j), debut: i, fin: j });
      i = j;
      continue;
    }
    if (/[0-9]/.test(c)) {
      let j = i + 1;
      while (j < source.length && /[0-9]/.test(source[j])) j++;
      jetons.push({ k: "mot", v: source.slice(i, j), debut: i, fin: j });
      i = j;
      continue;
    }
    if (SIMPLES.has(c)) {
      jetons.push({ k: "sym", v: c, debut: i, fin: i + 1 });
      i++;
      continue;
    }
    throw new ErreurSyntaxe(`Le caractère « ${c} » n'est pas un symbole logique reconnu.`, i, i + 1);
  }
  jetons.push({ k: "fin", v: "", debut: source.length, fin: source.length });
  return jetons;
}
