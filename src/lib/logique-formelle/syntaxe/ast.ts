/*
 * L'arbre d'une formule, pour toutes les logiques de l'espace « Logique » : propositionnelle, premier ordre,
 * second ordre, modales, temporelles, épistémiques, déontique, dynamique, conditionnelle, floue, pertinence…
 * Un seul type d'arbre : chaque logique n'autorise qu'une partie des nœuds (voir langages.ts), et chaque
 * sémantique ne lit que ceux de sa logique.
 */

/** Un terme du premier ordre : une variable, une constante, ou un symbole de fonction appliqué. */
export type Terme =
  | { t: "var"; nom: string }
  | { t: "cst"; nom: string }
  /** f(x), g(a, b) ; aussi les fonctions infixes : nom « + », « × ». */
  | { t: "fn"; nom: string; args: Terme[] };

/** Un programme de la logique dynamique. */
export type Programme =
  | { t: "pa"; nom: string }
  | { t: "seq"; g: Programme; d: Programme }
  | { t: "choix"; g: Programme; d: Programme }
  | { t: "etoile"; p: Programme }
  | { t: "test"; f: Formule };

/** Les opérateurs à un argument. */
export type OpUnaire =
  | "non"
  /** □ et ◇ (modales aléthiques, et la boîte d'une logique modale quelconque). */
  | "nec"
  | "pos"
  /** Temps de Prior : G (toujours à l'avenir), F (un jour à l'avenir), H (toujours dans le passé), P (un jour dans le passé). */
  | "G"
  | "F"
  | "H"
  | "P"
  /** LTL : X (à l'instant suivant). */
  | "X"
  /** CTL : un quantificateur de chemins suivi d'un opérateur temporel. */
  | "AX"
  | "EX"
  | "AF"
  | "EF"
  | "AG"
  | "EG"
  /** Épistémique : K (savoir) et B (croire) d'un agent ; E (tous savent), C (connaissance commune), D (distribuée) d'un groupe. */
  | "K"
  | "B"
  | "E"
  | "C"
  | "D"
  /** Déontique : O (obligatoire), Pe (permis), I (interdit). */
  | "O"
  | "Pe"
  | "I";

/** Les opérateurs à deux arguments. */
export type OpBinaire =
  | "et"
  | "ou"
  | "imp"
  | "eq"
  | "xor"
  /** ↑ (barre de Sheffer, « non-et ») et ↓ (flèche de Peirce, « non-ou »). */
  | "nand"
  | "nor"
  /** Temporels binaires : U (jusqu'à ce que), R (relâche), W (jusqu'à faible), S (depuis). */
  | "U"
  | "R"
  | "W"
  | "S"
  /** CTL : A[φ U ψ] et E[φ U ψ]. */
  | "AU"
  | "EU"
  /** Conditionnels contrefactuels : □→ (« si… ce serait ») et ◇→ (« si… ce pourrait être »). */
  | "cf"
  | "cfp"
  /** Implication stricte de C. I. Lewis : φ ⥽ ψ, c'est □(φ → ψ). */
  | "strict"
  /** Pertinence : la fusion ∘. */
  | "fusion"
  /** Logiques floues : conjonction forte ⊗ et disjonction forte ⊕. */
  | "fet"
  | "fou";

export type Quantificateur = "tout" | "existe" | "unique";

export type Formule =
  /** Une variable propositionnelle : p, q, p₁, ou P dans les langages qui l'autorisent. */
  | { t: "atome"; nom: string }
  /** Une métavariable de schéma : φ, ψ, χ… (pour les axiomes et les règles) ; φ(x) au premier ordre. */
  | { t: "meta"; nom: string; args?: Terme[] }
  | { t: "vrai" }
  | { t: "faux" }
  /** Un prédicat appliqué : Fa, R(x, y), x < y, ou une variable de prédicat du second ordre X(a). */
  | { t: "pred"; nom: string; args: Terme[] }
  | { t: "egal"; g: Terme; d: Terme }
  /** `ag` : l'agent (K, B) ou le groupe (E, C, D), quand il y en a un. */
  | { t: "un"; op: OpUnaire; f: Formule; ag?: string }
  | { t: "bin"; op: OpBinaire; g: Formule; d: Formule }
  /** `v` en minuscule : variable d'individu ; en majuscule : variable de prédicat (second ordre). */
  | { t: "quant"; q: Quantificateur; v: string; f: Formule }
  /** [α]φ (boîte) et ⟨α⟩φ (diamant) de la logique dynamique. */
  | { t: "prog"; boite: boolean; p: Programme; f: Formule }
  /** [!φ]ψ et ⟨!φ⟩ψ : l'annonce publique. */
  | { t: "annonce"; boite: boolean; a: Formule; f: Formule };

/** Un séquent ou un argument : des hypothèses, un signe (⊢, ⊨, ⊬, ⊭), une ou plusieurs conclusions. */
export type Sequent = {
  hypotheses: Formule[];
  signe: "⊢" | "⊨" | "⊬" | "⊭" | "∴";
  conclusions: Formule[];
};

/** Un chemin dans l'arbre : la suite des enfants suivis depuis la racine (0 = premier argument, 1 = second). */
export type Chemin = number[];

/* ---------- Constructeurs ---------- */

export const atome = (nom: string): Formule => ({ t: "atome", nom });
export const non = (f: Formule): Formule => ({ t: "un", op: "non", f });
export const bin = (op: OpBinaire, g: Formule, d: Formule): Formule => ({ t: "bin", op, g, d });
export const et = (g: Formule, d: Formule) => bin("et", g, d);
export const ou = (g: Formule, d: Formule) => bin("ou", g, d);
export const imp = (g: Formule, d: Formule) => bin("imp", g, d);
export const eq = (g: Formule, d: Formule) => bin("eq", g, d);
export const VRAI: Formule = { t: "vrai" };
export const FAUX: Formule = { t: "faux" };

/** Les enfants immédiats d'un nœud (les formules seulement, pas les termes ni les programmes). */
export function enfants(f: Formule): Formule[] {
  switch (f.t) {
    case "un":
      return [f.f];
    case "bin":
      return [f.g, f.d];
    case "quant":
      return [f.f];
    case "prog":
      return [f.f];
    case "annonce":
      return [f.a, f.f];
    default:
      return [];
  }
}

/** Le sous-arbre au bout d'un chemin. */
export function auChemin(f: Formule, chemin: Chemin): Formule | null {
  let ici: Formule | undefined = f;
  for (const i of chemin) {
    ici = ici ? enfants(ici)[i] : undefined;
    if (!ici) return null;
  }
  return ici ?? null;
}

/** Remplace le sous-arbre au bout d'un chemin. */
export function remplacerAuChemin(f: Formule, chemin: Chemin, par: Formule): Formule {
  if (chemin.length === 0) return par;
  const [i, ...reste] = chemin;
  switch (f.t) {
    case "un":
      return { ...f, f: remplacerAuChemin(f.f, reste, par) };
    case "bin":
      return i === 0 ? { ...f, g: remplacerAuChemin(f.g, reste, par) } : { ...f, d: remplacerAuChemin(f.d, reste, par) };
    case "quant":
      return { ...f, f: remplacerAuChemin(f.f, reste, par) };
    case "prog":
      return { ...f, f: remplacerAuChemin(f.f, reste, par) };
    case "annonce":
      return i === 0 ? { ...f, a: remplacerAuChemin(f.a, reste, par) } : { ...f, f: remplacerAuChemin(f.f, reste, par) };
    default:
      return f;
  }
}

/* ---------- Égalité ---------- */

export function memeTerme(a: Terme, b: Terme): boolean {
  if (a.t !== b.t) return false;
  if (a.t === "fn" && b.t === "fn") return a.nom === b.nom && a.args.length === b.args.length && a.args.every((x, i) => memeTerme(x, b.args[i]));
  return a.nom === (b as { nom: string }).nom;
}

export function memeProgramme(a: Programme, b: Programme): boolean {
  if (a.t !== b.t) return false;
  switch (a.t) {
    case "pa":
      return a.nom === (b as typeof a).nom;
    case "seq":
    case "choix":
      return memeProgramme(a.g, (b as typeof a).g) && memeProgramme(a.d, (b as typeof a).d);
    case "etoile":
      return memeProgramme(a.p, (b as typeof a).p);
    case "test":
      return memeFormule(a.f, (b as typeof a).f);
  }
}

/** Égalité syntaxique stricte (même arbre, mêmes noms de variables liées). */
export function memeFormule(a: Formule, b: Formule): boolean {
  if (a.t !== b.t) return false;
  switch (a.t) {
    case "atome":
      return a.nom === (b as typeof a).nom;
    case "meta": {
      const o = b as typeof a;
      const ga = a.args ?? [];
      const go = o.args ?? [];
      return a.nom === o.nom && ga.length === go.length && ga.every((x, i) => memeTerme(x, go[i]));
    }
    case "vrai":
    case "faux":
      return true;
    case "pred": {
      const o = b as typeof a;
      return a.nom === o.nom && a.args.length === o.args.length && a.args.every((x, i) => memeTerme(x, o.args[i]));
    }
    case "egal": {
      const o = b as typeof a;
      return memeTerme(a.g, o.g) && memeTerme(a.d, o.d);
    }
    case "un": {
      const o = b as typeof a;
      return a.op === o.op && (a.ag ?? "") === (o.ag ?? "") && memeFormule(a.f, o.f);
    }
    case "bin": {
      const o = b as typeof a;
      return a.op === o.op && memeFormule(a.g, o.g) && memeFormule(a.d, o.d);
    }
    case "quant": {
      const o = b as typeof a;
      return a.q === o.q && a.v === o.v && memeFormule(a.f, o.f);
    }
    case "prog": {
      const o = b as typeof a;
      return a.boite === o.boite && memeProgramme(a.p, o.p) && memeFormule(a.f, o.f);
    }
    case "annonce": {
      const o = b as typeof a;
      return a.boite === o.boite && memeFormule(a.a, o.a) && memeFormule(a.f, o.f);
    }
  }
}
