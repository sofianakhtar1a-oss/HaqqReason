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
  // Un opérateur épistémique et son agent ou son groupe : K_a, B_b, E_G, C_G, D_G (« l'opérateur $K_a$ »).
  const agent = /^([KBECD])_([A-Za-z0-9]+)$/.exec(s);
  if (agent && GLYPHES.has(agent[1])) return { texte: s, famille: GLYPHES.get(agent[1])! };
  const famille = GLYPHES.get(s);
  return famille ? { texte: s, famille } : null;
}

/** Les symboles du métalangage, du plus long au plus court. */
const SYMBOLES = [":=", "≝", "≡", "≢", "⊨", "⊭", "⊢", "⊬", "∴", "⊩", "⊆", "⊂", "∈", "∉", "∪", "∩", "∖", "∅", "…", ",", ";", "{", "}", "↦", "⌜", "⌝", "ℕ", "ℤ", "ℚ", "ℝ", "σ", "τ", "Γ", "Δ", "Σ", "Θ", "Λ"];
/** Les symboles de fonction et de relation des théories (arithmétique, ordres), qu'on peut citer seuls : « {$+$, $×$} ». */
const GLYPHES_TERMES = new Set(["+", "×", "·", "−", "<", "≤", ">", "≥", "=", "≠", "∼"]);
/** Les relations (et la soustraction) d'une chaîne de termes : « a < b < c », « e = m(e, e') = e' », « t ∼ s », « k − 1 ». */
const RELATIONS = ["≤", "≥", "≠", "=", "<", ">", "∼", "≺", "≼", "≻", "−"];
/** Les indices et exposants littéraux (xₙ, cⁿ, aᵢ) et la barre des numéraux (n̄) : on les ôte pour lire le terme. */
const DECORATIONS = /[ₙₘᵢⱼₖₚ⁰¹²³⁴⁵⁶⁷⁸⁹ⁿⁱᵏ⁺⁻\u0304\u0305]/g;

/** Un terme décoré d'indices littéraux, d'exposants ou d'une barre (« $aₙ$ », « $cⁿ$ », « $n̄$ ») ; null sinon. */
function termeDecore(source: string, langage: LangageId): MorceauMeta | null {
  const s = source.trim();
  if (!LANGAGES[langage].premierOrdre || !DECORATIONS.test(s)) return null;
  DECORATIONS.lastIndex = 0;
  const nu = s.replace(DECORATIONS, "");
  if (!nu || !/^[a-z0-9]/.test(nu)) return null;
  const t = analyserTerme(nu, langage);
  return t.ok ? { t: "terme", texte: s } : null;
}

const REPLI: Partial<Record<LangageId, (source: string) => LangageId | null>> = {
  modale: () => "modale-po",
  po: (source) => (/[□◇]/.test(source) ? "modale" : null),
  // LTL, CTL et Prior se citent l'un l'autre dans les chapitres de la logique temporelle.
  ltl: () => "ctl",
  ctl: () => "ltl",
  temporelle: () => "ltl",
};

/** Une chaîne de termes reliés par des relations (que le langage n'écrit pas comme une seule formule) ; null sinon. */
function chaineDeTermes(source: string, langage: LangageId): MorceauMeta[] | null {
  if (!LANGAGES[langage].premierOrdre) return null;
  const morceaux: MorceauMeta[] = [];
  let courant = "";
  let profondeur = 0;
  const terme = () => {
    const t = analyserTerme(courant.trim(), langage);
    if (!t.ok) {
      const d = termeDecore(courant, langage);
      if (!d) return false;
      morceaux.push(d);
      courant = "";
      return true;
    }
    morceaux.push({ t: "terme", texte: ecrireTerme(t.valeur) });
    courant = "";
    return true;
  };
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (c === "(") profondeur++;
    else if (c === ")") profondeur--;
    const r = profondeur === 0 ? RELATIONS.find((x) => source.startsWith(x, i)) : undefined;
    if (r && !(r === "<" && /[-=>]/.test(source[i + 1] ?? "")) && !(r === ">" && /[-=<]/.test(source[i - 1] ?? ""))) {
      if (!terme()) return null;
      morceaux.push({ t: "meta", texte: r });
      continue;
    }
    courant += c;
  }
  if (!terme()) return null;
  return morceaux.length >= 3 ? morceaux : null;
}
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
      const ensemble = /^[ΓΔΣΘΛ](?:_?[0-9₀-₉ₙₘᵢⱼₖ]+)?'*/.exec(source.slice(i));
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
  // Le langage voisin, pour une formule d'un chapitre qui en cite une d'un langage plus riche : une formule modale
  // quantifiée dans la logique modale, une formule de la logique de la prouvabilité (□, ◇) en métathéorie.
  const voisin = REPLI[langage]?.(source);
  if (voisin) {
    const r = analyser(source, voisin);
    if (r.ok) return [{ t: "formule", f: r.valeur }];
  }
  const seul = symboleSeul(source);
  if (seul) return [{ t: "symbole", ...seul }];
  if (GLYPHES_TERMES.has(source.trim())) return [{ t: "meta", texte: source.trim() }];
  const decore = termeDecore(source, langage);
  if (decore) return [decore];
  // Au premier ordre, un terme seul : « la constante $socrate$ », « le terme $f(x)$ ».
  if (LANGAGES[langage].premierOrdre) {
    const t = analyserTerme(source.trim(), langage);
    if (t.ok) return [{ t: "terme", texte: ecrireTerme(t.valeur) }];
  }
  const morceaux = decouper(source);
  if (!morceaux.some((m) => m.meta)) return chaineDeTermes(source, langage);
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
    if (GLYPHES_TERMES.has(m.texte)) {
      sortie.push({ t: "meta", texte: m.texte });
      continue;
    }
    const decoreM = termeDecore(m.texte, langage);
    if (decoreM) {
      sortie.push(decoreM);
      continue;
    }
    const t = LANGAGES[langage].premierOrdre ? analyserTerme(m.texte, langage) : null;
    if (!t?.ok) {
      const chaine = chaineDeTermes(m.texte, langage);
      if (!chaine) return null;
      sortie.push(...chaine);
      continue;
    }
    sortie.push({ t: "terme", texte: ecrireTerme(t.valeur) });
  }
  return sortie;
}
