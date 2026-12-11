/*
 * Les énoncés du métalangage écrits dans le texte du cours : « Γ ⊨ φ », « φ ≡ ψ », « {p, q} ⊨ r », « Γ ∪ {¬φ} ».
 * Ce ne sont pas des formules (≡, ⊨, ⊢ et les ensembles de formules appartiennent au métalangage) : on les découpe
 * en symboles du métalangage et en formules, et chaque formule est analysée dans le langage du chapitre.
 */
import { analyser, analyserTerme } from "./analyseur";
import type { Formule } from "./ast";
import { ecrireTerme } from "./ecrire";
import { type LangageId, LANGAGES } from "./langages";
import { AUTRES, BINAIRES, type Famille, QUANTIFICATEURS, UNAIRES } from "./symboles";

export type MorceauMeta = { t: "formule"; f: Formule } | { t: "meta"; texte: string } | { t: "symbole"; texte: string; famille: Famille } | { t: "terme"; texte: string };

/** Les glyphes des connecteurs et opérateurs, qu'on peut citer seuls : « le connecteur $∧$ », « {$¬$, $∧$} ». */
const GLYPHES: Map<string, Famille> = new Map(
  [...Object.values(BINAIRES), ...Object.values(UNAIRES), ...Object.values(QUANTIFICATEURS), ...Object.values(AUTRES)]
    .filter((d) => d.glyphe.trim())
    .map((d) => [d.glyphe.trim(), d.famille] as [string, Famille]),
);

/** Le glyphe seul d'un connecteur ou d'un opérateur, avec sa famille de couleur (null sinon). */
export function symboleSeul(source: string): { texte: string; famille: Famille } | null {
  const s = source.trim();
  // Un quantificateur et sa variable : ∀x, ∃y, ∃!z (« le quantificateur $∀x$ »).
  const q = /^(∀|∃!?)\s*([u-zA-Z][0-9₀-₉']*)$/.exec(s);
  if (q) return { texte: `${q[1]}${q[2]}`, famille: q[1] === "∀" ? "tout" : "existe" };
  const famille = GLYPHES.get(s);
  return famille ? { texte: s, famille } : null;
}

/** Les symboles du métalangage, du plus long au plus court. */
const SYMBOLES = [":=", "≝", "≡", "≢", "⊨", "⊭", "⊢", "⊬", "∴", "⊩", "⊆", "⊂", "∈", "∉", "∪", "∩", "∅", "…", ",", ";", "{", "}", "Γ", "Δ", "Σ", "Θ", "Λ"];
const OUVRANTES = new Set(["(", "[", "⟨", "<"]);
const FERMANTES = new Set([")", "]", "⟩", ">"]);

/** Découpe au niveau zéro des parenthèses (les virgules de R(x, y) restent dans la formule). */
function decouper(source: string): { texte: string; meta: boolean }[] {
  const sortie: { texte: string; meta: boolean }[] = [];
  let courant = "";
  let profondeur = 0;
  const pousser = () => {
    if (courant.trim()) sortie.push({ texte: courant.trim(), meta: false });
    courant = "";
  };
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (OUVRANTES.has(c) && !(c === "<" && /[-=>]/.test(source[i + 1] ?? ""))) profondeur++;
    else if (FERMANTES.has(c) && !(c === ">" && /[-=<]/.test(source[i - 1] ?? "")) && profondeur > 0) profondeur--;
    if (profondeur === 0) {
      // Γ, Γ', Γ₀, Δ₁' : les ensembles de formules, avec indices et primes.
      const ensemble = /^[ΓΔΣΘΛ](?:_?[0-9₀-₉]+)?'*/.exec(source.slice(i));
      if (ensemble) {
        pousser();
        sortie.push({ texte: ensemble[0], meta: true });
        i += ensemble[0].length - 1;
        continue;
      }
      const s = SYMBOLES.find((x) => source.startsWith(x, i));
      if (s) {
        pousser();
        sortie.push({ texte: s, meta: true });
        i += s.length - 1;
        continue;
      }
    }
    courant += c;
  }
  pousser();
  return sortie;
}

/**
 * Une formule, ou un énoncé du métalangage fait de formules et de symboles du métalangage.
 * `null` si un morceau n'est pas une formule bien formée.
 */
export function analyserMeta(source: string, langage: LangageId): MorceauMeta[] | null {
  const direct = analyser(source, langage);
  if (direct.ok) return [{ t: "formule", f: direct.valeur }];
  const seul = symboleSeul(source);
  if (seul) return [{ t: "symbole", ...seul }];
  // Au premier ordre, un terme seul : « la constante $socrate$ », « le terme $f(x)$ ».
  if (LANGAGES[langage].premierOrdre) {
    const t = analyserTerme(source.trim(), langage);
    if (t.ok) return [{ t: "terme", texte: ecrireTerme(t.valeur) }];
  }
  const morceaux = decouper(source);
  if (!morceaux.some((m) => m.meta)) return null;
  const sortie: MorceauMeta[] = [];
  for (const m of morceaux) {
    if (m.meta) {
      sortie.push({ t: "meta", texte: m.texte });
      continue;
    }
    const r = analyser(m.texte, langage);
    if (r.ok) {
      sortie.push({ t: "formule", f: r.valeur });
      continue;
    }
    const s = symboleSeul(m.texte);
    if (s) {
      sortie.push({ t: "symbole", ...s });
      continue;
    }
    const t = LANGAGES[langage].premierOrdre ? analyserTerme(m.texte, langage) : null;
    if (!t?.ok) return null;
    sortie.push({ t: "terme", texte: ecrireTerme(t.valeur) });
  }
  return sortie;
}
