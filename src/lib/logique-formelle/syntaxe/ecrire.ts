/*
 * Écrire une formule : en texte, ou en morceaux colorés (chaque morceau sait à quel nœud de l'arbre il appartient,
 * pour qu'on puisse toucher un connecteur et voir sa portée).
 *
 * Par défaut, le moins de parenthèses possible, mais jamais au prix de la clarté : une chaîne de → garde ses
 * parenthèses (p → (q → r)), et une formule quantifiée à gauche d'un connecteur aussi ((∀x Fx) → Ga).
 * La formule écrite se relit toujours en le même arbre.
 */
import type { Chemin, Formule, OpBinaire, Programme, Sequent, Terme } from "./ast";
import { associativite, priorite } from "./analyseur";
import { BINAIRES, type Famille, LETTRES_INDICE, QUANTIFICATEURS, UNAIRES } from "./symboles";

export type Morceau = {
  texte: string;
  famille: Famille;
  /** Le nœud de l'arbre auquel appartient ce morceau. */
  chemin: Chemin;
  role: "op" | "atome" | "paren" | "terme" | "espace" | "indice" | "quant" | "sep";
};

export type OptionsEcriture = {
  /** « toutes » : chaque sous-formule binaire entre parenthèses (pour les exercices sur les arbres). */
  parentheses?: "minimales" | "toutes";
  /** « parentheses » : F(a) et R(a, b) plutôt que Fa et Rab. */
  predicats?: "colles" | "parentheses";
  /** Langage déontique : les opérateurs s'affichent O, P, F. */
};

const UNITE_SEULE = /^[A-Za-z][0-9₀-₉]*'*$/;
const FINE = " ";

class Ecrivain {
  out: Morceau[] = [];
  constructor(private o: OptionsEcriture) {}

  private pousser(texte: string, famille: Famille, chemin: Chemin, role: Morceau["role"]) {
    this.out.push({ texte, famille, chemin, role });
  }

  formule(f: Formule, chemin: Chemin) {
    switch (f.t) {
      case "atome":
        this.pousser(f.nom, "atome", chemin, "atome");
        return;
      case "meta":
        this.pousser(f.nom, "metavar", chemin, "atome");
        if (f.args && f.args.length) this.arguments(f.args, chemin);
        return;
      case "vrai":
        this.pousser("⊤", "const", chemin, "atome");
        return;
      case "faux":
        this.pousser("⊥", "const", chemin, "atome");
        return;
      case "pred":
        this.predicat(f.nom, f.args, chemin);
        return;
      case "egal":
        this.terme(f.g, chemin);
        this.pousser(" = ", "egal", chemin, "op");
        this.terme(f.d, chemin);
        return;
      case "un":
        this.unaire(f, chemin);
        return;
      case "bin":
        this.binaire(f, chemin);
        return;
      case "quant": {
        const s = QUANTIFICATEURS[f.q];
        this.pousser(s.glyphe, s.famille, chemin, "quant");
        this.pousser(f.v, /^[A-Z]/.test(f.v) ? "predicat" : "variable", chemin, "quant");
        const corps = f.f;
        // ∀x(x = x) et ∃y(x < y) plutôt que ∀x x = x.
        if (corps.t === "bin" || atomeInfixe(corps)) this.parenthese(corps, [...chemin, 0]);
        else {
          if (commenceParLettre(corps)) this.pousser(" ", "ponctuation", chemin, "espace");
          this.formule(corps, [...chemin, 0]);
        }
        return;
      }
      case "prog":
        this.pousser(f.boite ? "[" : "⟨", "programme", chemin, "op");
        this.programme(f.p, chemin, 0);
        this.pousser(f.boite ? "]" : "⟩", "programme", chemin, "op");
        this.corpsUnaire(f.f, [...chemin, 0]);
        return;
      case "annonce":
        this.pousser(f.boite ? "[!" : "⟨!", "annonce", chemin, "op");
        this.formule(f.a, [...chemin, 0]);
        this.pousser(f.boite ? "]" : "⟩", "annonce", chemin, "op");
        this.corpsUnaire(f.f, [...chemin, 1]);
        return;
    }
  }

  private unaire(f: Extract<Formule, { t: "un" }>, chemin: Chemin) {
    // ¬(a = b) s'écrit a ≠ b ; ¬(x ∈ y) s'écrit x ∉ y.
    if (f.op === "non" && f.f.t === "egal") {
      this.terme(f.f.g, chemin);
      this.pousser(" ≠ ", "egal", chemin, "op");
      this.terme(f.f.d, chemin);
      return;
    }
    if (f.op === "non" && f.f.t === "pred" && f.f.nom === "∈" && f.f.args.length === 2) {
      this.terme(f.f.args[0], chemin);
      this.pousser(" ∉ ", "predicat", chemin, "op");
      this.terme(f.f.args[1], chemin);
      return;
    }
    const s = UNAIRES[f.op];
    this.pousser(s.glyphe, s.famille, chemin, "op");
    if (f.ag) this.pousser(f.ag, "agent", chemin, "indice");
    const lettre = /^[A-Z]/.test(s.glyphe);
    if (lettre && (commenceParLettre(f.f) || f.ag)) this.pousser(FINE, "ponctuation", chemin, "espace");
    this.corpsUnaire(f.f, [...chemin, 0]);
  }

  private corpsUnaire(f: Formule, chemin: Chemin) {
    // ¬(x < y) plutôt que ¬x < y, qu'on lirait mal.
    if (f.t === "bin" || atomeInfixe(f)) this.parenthese(f, chemin);
    else this.formule(f, chemin);
  }

  private binaire(f: Extract<Formule, { t: "bin" }>, chemin: Chemin) {
    const s = BINAIRES[f.op];
    if (f.op === "AU" || f.op === "EU") {
      this.pousser(f.op[0] + "[", "jusqua", chemin, "op");
      this.formule(f.g, [...chemin, 0]);
      this.pousser(" U ", "jusqua", chemin, "op");
      this.formule(f.d, [...chemin, 1]);
      this.pousser("]", "jusqua", chemin, "op");
      return;
    }
    this.enfant(f.g, f.op, "g", [...chemin, 0]);
    this.pousser(` ${s.glyphe} `, s.famille, chemin, "op");
    this.enfant(f.d, f.op, "d", [...chemin, 1]);
  }

  private enfant(e: Formule, parent: OpBinaire, cote: "g" | "d", chemin: Chemin) {
    if (this.faut(e, parent, cote)) this.parenthese(e, chemin);
    else this.formule(e, chemin);
  }

  private faut(e: Formule, parent: OpBinaire, cote: "g" | "d"): boolean {
    if (e.t === "quant") return cote === "g";
    if (e.t !== "bin") return false;
    if (e.op === "AU" || e.op === "EU") return false;
    if (this.o.parentheses === "toutes") return true;
    // Par clarté, les deux côtés d'un ↔ gardent leurs parenthèses : (p → q) ↔ (¬q → ¬p).
    if (parent === "eq") return true;
    const pe = priorite(e.op);
    const pp = priorite(parent);
    if (pe > pp) return false;
    if (pe < pp) return true;
    return !(e.op === parent && associativite(parent) === "g" && cote === "g");
  }

  private parenthese(f: Formule, chemin: Chemin) {
    this.pousser("(", "ponctuation", chemin, "paren");
    this.formule(f, chemin);
    this.pousser(")", "ponctuation", chemin, "paren");
  }

  /* ---------- Prédicats et termes ---------- */

  private predicat(nom: string, args: Terme[], chemin: Chemin) {
    const infixe = args.length === 2 && ["<", ">", "≤", "≥", "∈", "⊆"].includes(nom);
    if (infixe) {
      this.terme(args[0], chemin);
      this.pousser(` ${nom} `, "predicat", chemin, "op");
      this.terme(args[1], chemin);
      return;
    }
    if (nom === "E!") {
      this.pousser("E!", "predicat", chemin, "op");
      this.terme(args[0], chemin);
      return;
    }
    this.pousser(nom, "predicat", chemin, "op");
    if (args.length === 0) return;
    const colles = this.o.predicats !== "parentheses" && UNITE_SEULE.test(nom) && args.every((a) => a.t !== "fn" && UNITE_SEULE.test(a.nom));
    if (colles) for (const a of args) this.terme(a, chemin);
    else this.arguments(args, chemin);
  }

  private arguments(args: Terme[], chemin: Chemin) {
    this.pousser("(", "ponctuation", chemin, "paren");
    args.forEach((a, i) => {
      if (i > 0) this.pousser(", ", "ponctuation", chemin, "sep");
      this.terme(a, chemin);
    });
    this.pousser(")", "ponctuation", chemin, "paren");
  }

  terme(t: Terme, chemin: Chemin, parent?: string) {
    if (t.t === "var") {
      this.pousser(t.nom, "variable", chemin, "terme");
      return;
    }
    if (t.t === "cst") {
      this.pousser(t.nom, "constante", chemin, "terme");
      return;
    }
    if ((t.nom === "+" || t.nom === "×") && t.args.length === 2) {
      // + et × s'associent à gauche, × lie plus fort que + : x + (y + z) et x × (y × z) gardent leurs parenthèses.
      const entoure = (parent === "×" && t.nom === "+") || parent === "×d" || (parent === "+d" && t.nom === "+");
      if (entoure) this.pousser("(", "ponctuation", chemin, "paren");
      this.terme(t.args[0], chemin, t.nom);
      this.pousser(` ${t.nom} `, "fonction", chemin, "terme");
      this.terme(t.args[1], chemin, t.nom === "+" ? "+d" : "×d");
      if (entoure) this.pousser(")", "ponctuation", chemin, "paren");
      return;
    }
    this.pousser(t.nom, "fonction", chemin, "terme");
    this.arguments(t.args, chemin);
  }

  /* ---------- Programmes ---------- */

  programme(p: Programme, chemin: Chemin, niveau: number) {
    switch (p.t) {
      case "pa":
        this.pousser(p.nom, "programme", chemin, "terme");
        return;
      case "test":
        if (p.f.t === "bin") this.parenthese(p.f, chemin);
        else this.formule(p.f, chemin);
        this.pousser("?", "programme", chemin, "op");
        return;
      case "etoile":
        if (p.p.t === "seq" || p.p.t === "choix") {
          this.pousser("(", "ponctuation", chemin, "paren");
          this.programme(p.p, chemin, 0);
          this.pousser(")", "ponctuation", chemin, "paren");
        } else this.programme(p.p, chemin, 3);
        this.pousser("*", "programme", chemin, "op");
        return;
      case "seq": {
        const entoure = niveau > 2;
        if (entoure) this.pousser("(", "ponctuation", chemin, "paren");
        this.programme(p.g, chemin, 2);
        this.pousser(" ; ", "programme", chemin, "op");
        this.programme(p.d, chemin, 2);
        if (entoure) this.pousser(")", "ponctuation", chemin, "paren");
        return;
      }
      case "choix": {
        const entoure = niveau > 1;
        if (entoure) this.pousser("(", "ponctuation", chemin, "paren");
        this.programme(p.g, chemin, 1);
        this.pousser(" ∪ ", "programme", chemin, "op");
        this.programme(p.d, chemin, 1);
        if (entoure) this.pousser(")", "ponctuation", chemin, "paren");
        return;
      }
    }
  }
}

function commenceParLettre(f: Formule): boolean {
  switch (f.t) {
    case "atome":
    case "meta":
    case "pred":
      return true;
    case "egal":
      return true;
    case "un":
      return f.op !== "non" && f.op !== "nec" && f.op !== "pos";
    default:
      return false;
  }
}

/** Une formule atomique écrite en infixe : t = u, x < y, x ∈ y. */
function atomeInfixe(f: Formule): boolean {
  // a ≠ b et x ∉ y s'écrivent aussi en infixe.
  if (f.t === "un" && f.op === "non" && (f.f.t === "egal" || (f.f.t === "pred" && f.f.nom === "∈" && f.f.args.length === 2))) return true;
  return f.t === "egal" || (f.t === "pred" && f.args.length === 2 && ["<", ">", "≤", "≥", "∈", "⊆"].includes(f.nom));
}

/** Les morceaux colorés d'une formule. */
export function morceaux(f: Formule, o: OptionsEcriture = {}): Morceau[] {
  const e = new Ecrivain(o);
  e.formule(f, []);
  return e.out;
}

/** L'indice d'un agent en texte simple : Kₐ quand l'Unicode le permet, sinon K_b ou K_{a,b}. */
export function indiceTexte(ag: string): string {
  if ([...ag].every((c) => LETTRES_INDICE[c] || /[0-9]/.test(c))) return [...ag].map((c) => LETTRES_INDICE[c] ?? "₀₁₂₃₄₅₆₇₈₉"[Number(c)]).join("");
  return ag.length === 1 ? `_${ag}` : `_{${ag}}`;
}

/** La formule en texte. */
export function ecrire(f: Formule, o: OptionsEcriture = {}): string {
  return morceaux(f, o)
    .map((m) => (m.role === "indice" ? indiceTexte(m.texte) : m.texte === FINE ? " " : m.texte))
    .join("");
}

export function ecrireTerme(t: Terme): string {
  const e = new Ecrivain({});
  e.terme(t, []);
  return e.out.map((m) => m.texte).join("");
}

export function ecrireProgramme(p: Programme): string {
  const e = new Ecrivain({});
  e.programme(p, [], 0);
  return e.out.map((m) => m.texte).join("");
}

export function ecrireSequent(s: Sequent, o: OptionsEcriture = {}): string {
  const g = s.hypotheses.map((h) => ecrire(h, o)).join(", ");
  const d = s.conclusions.map((c) => ecrire(c, o)).join(", ");
  return `${g}${g ? " " : ""}${s.signe}${d ? " " : ""}${d}`;
}

/* ---------- Notation polonaise (Łukasiewicz) ---------- */

const POLONAISE: Partial<Record<OpBinaire, string>> = { et: "K", ou: "A", imp: "C", eq: "E", nand: "D", nor: "X", xor: "J" };

/** La notation polonaise : N (non), K (et), A (ou), C (si), E (ssi), D (Sheffer), L (□), M (◇), Π (∀), Σ (∃). */
export function enPolonaise(f: Formule): string {
  switch (f.t) {
    case "atome":
    case "meta":
      return f.nom;
    case "vrai":
      return "⊤";
    case "faux":
      return "⊥";
    case "un":
      if (f.op === "non") return "N" + enPolonaise(f.f);
      if (f.op === "nec") return "L" + enPolonaise(f.f);
      if (f.op === "pos") return "M" + enPolonaise(f.f);
      return UNAIRES[f.op].glyphe + enPolonaise(f.f);
    case "bin": {
      const l = POLONAISE[f.op];
      if (!l) throw new Error(`Pas de lettre polonaise pour ${f.op}.`);
      return l + enPolonaise(f.g) + enPolonaise(f.d);
    }
    case "quant":
      return (f.q === "tout" ? "Π" : "Σ") + f.v + enPolonaise(f.f);
    case "pred":
      return f.nom + f.args.map((a) => ecrireTerme(a)).join("");
    case "egal":
      return "I" + ecrireTerme(f.g) + ecrireTerme(f.d);
    default:
      throw new Error("Cette formule n'a pas d'écriture polonaise.");
  }
}

/** Lit une formule propositionnelle en notation polonaise (lettres minuscules pour les variables). */
export function depuisPolonaise(s: string): Formule {
  let i = 0;
  const texte = s.replace(/\s+/g, "");
  const lire = (): Formule => {
    const c = texte[i++];
    if (c === undefined) throw new Error("La formule polonaise est incomplète : il manque des arguments.");
    if (/[a-z]/.test(c)) {
      let nom = c;
      while (/[0-9₀-₉']/.test(texte[i] ?? "")) nom += texte[i++];
      return { t: "atome", nom };
    }
    if (c === "N") return { t: "un", op: "non", f: lire() };
    if (c === "L") return { t: "un", op: "nec", f: lire() };
    if (c === "M") return { t: "un", op: "pos", f: lire() };
    const op = (Object.entries(POLONAISE) as [OpBinaire, string][]).find(([, l]) => l === c)?.[0];
    if (!op) throw new Error(`« ${c} » n'est pas une lettre de la notation polonaise.`);
    const g = lire();
    return { t: "bin", op, g, d: lire() };
  };
  const r = lire();
  if (i < texte.length) throw new Error("Il reste des symboles après la fin de la formule polonaise.");
  return r;
}
