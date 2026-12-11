/*
 * La méthode des arbres (tableaux sémantiques), propositionnelle et du premier ordre.
 *
 * On cherche à rendre vraies ensemble des formules (pour prouver φ, on part de ¬φ ; pour un argument, des
 * prémisses et de la négation de la conclusion). Chaque formule se décompose :
 *   α (une branche) : φ ∧ ψ ; ¬(φ ∨ ψ) ; ¬(φ → ψ) ; ¬¬φ ; ¬(φ ↑ ψ) ; φ ↓ ψ
 *   β (deux branches) : φ ∨ ψ ; ¬(φ ∧ ψ) ; φ → ψ ; φ ↔ ψ ; ¬(φ ↔ ψ) ; φ ⊕ ψ ; ¬(φ ⊕ ψ) ; φ ↑ ψ ; ¬(φ ↓ ψ)
 *   γ (pour tout terme) : ∀x φ ; ¬∃x φ
 *   δ (pour un nom nouveau) : ∃x φ ; ¬∀x φ
 * Une branche se ferme quand elle contient une formule et sa négation (ou ⊥, ¬⊤, ¬(t = t), ou des identités qui
 * mènent à une contradiction). Si toutes les branches se ferment, l'ensemble de départ est insatisfiable.
 * Une branche ouverte et achevée donne un modèle (un contre-exemple).
 */
import { type Formule, memeFormule, memeTerme, type Terme } from "../syntaxe/ast";
import { ecrire, ecrireTerme } from "../syntaxe/ecrire";
import { atomes, constantes, substituer, termesClos } from "../syntaxe/outils";

export type TypeRegle = "alpha" | "beta" | "gamma" | "delta" | "litteral";

export type Decomposition =
  | { type: "alpha"; nom: string; branches: [Formule[]] }
  | { type: "beta"; nom: string; branches: [Formule[], Formule[]] }
  | { type: "gamma"; nom: string; variable: string; corps: Formule; nie: boolean }
  | { type: "delta"; nom: string; variable: string; corps: Formule; nie: boolean }
  | { type: "litteral"; nom: string };

const non = (f: Formule): Formule => ({ t: "un", op: "non", f });

/** Comment se décompose une formule (sans l'appliquer). */
export function decomposition(f: Formule): Decomposition {
  if (f.t === "bin") {
    const { g, d } = f;
    switch (f.op) {
      case "et":
        return { type: "alpha", nom: "∧", branches: [[g, d]] };
      case "ou":
        return { type: "beta", nom: "∨", branches: [[g], [d]] };
      case "imp":
        return { type: "beta", nom: "→", branches: [[non(g)], [d]] };
      case "eq":
        return { type: "beta", nom: "↔", branches: [[g, d], [non(g), non(d)]] };
      case "xor":
        return { type: "beta", nom: "⊕", branches: [[g, non(d)], [non(g), d]] };
      case "nand":
        return { type: "beta", nom: "↑", branches: [[non(g)], [non(d)]] };
      case "nor":
        return { type: "alpha", nom: "↓", branches: [[non(g), non(d)]] };
    }
  }
  if (f.t === "quant") {
    if (f.q === "tout") return { type: "gamma", nom: "∀", variable: f.v, corps: f.f, nie: false };
    if (f.q === "existe") return { type: "delta", nom: "∃", variable: f.v, corps: f.f, nie: false };
    // ∃!x φ : il existe un x tel que φ(x) et tout y tel que φ(y) est égal à x.
    const y = f.v === "y" ? "z" : "y";
    const unicite: Formule = {
      t: "quant",
      q: "existe",
      v: f.v,
      f: { t: "bin", op: "et", g: f.f, d: { t: "quant", q: "tout", v: y, f: { t: "bin", op: "imp", g: substituer(f.f, f.v, { t: "var", nom: y }).resultat, d: { t: "egal", g: { t: "var", nom: y }, d: { t: "var", nom: f.v } } } } },
    };
    return decomposition(unicite);
  }
  if (f.t === "un" && f.op === "non") {
    const n = f.f;
    if (n.t === "un" && n.op === "non") return { type: "alpha", nom: "¬¬", branches: [[n.f]] };
    if (n.t === "bin") {
      const { g, d } = n;
      switch (n.op) {
        case "et":
          return { type: "beta", nom: "¬∧", branches: [[non(g)], [non(d)]] };
        case "ou":
          return { type: "alpha", nom: "¬∨", branches: [[non(g), non(d)]] };
        case "imp":
          return { type: "alpha", nom: "¬→", branches: [[g, non(d)]] };
        case "eq":
          return { type: "beta", nom: "¬↔", branches: [[g, non(d)], [non(g), d]] };
        case "xor":
          return { type: "beta", nom: "¬⊕", branches: [[g, d], [non(g), non(d)]] };
        case "nand":
          return { type: "alpha", nom: "¬↑", branches: [[g, d]] };
        case "nor":
          return { type: "beta", nom: "¬↓", branches: [[g], [d]] };
      }
    }
    if (n.t === "quant") {
      if (n.q === "tout") return { type: "delta", nom: "¬∀", variable: n.v, corps: n.f, nie: true };
      if (n.q === "existe") return { type: "gamma", nom: "¬∃", variable: n.v, corps: n.f, nie: true };
      const d = decomposition(n);
      if (d.type === "delta") return { type: "gamma", nom: "¬∃!", variable: d.variable, corps: d.corps, nie: true };
    }
  }
  return { type: "litteral", nom: "" };
}

/** L'instance d'une formule γ ou δ pour un terme. */
export function instancier(d: Extract<Decomposition, { type: "gamma" | "delta" }>, t: Terme): Formule {
  const corps = substituer(d.corps, d.variable, t).resultat;
  return d.nie ? non(corps) : corps;
}

/* ---------- L'arbre ---------- */

export type NoeudTableau = {
  id: number;
  f: Formule;
  /** La formule dont celle-ci vient (id), et la règle appliquée. */
  source?: number;
  regle?: string;
  /** Les nœuds suivants : un seul (même branche) ou deux (la branche se divise). */
  enfants: NoeudTableau[];
  /** Ce nœud est une feuille fermée : la paire de nœuds contradictoires. */
  fermeture?: [number, number] | [number];
};

export class Tableau {
  racine: NoeudTableau | null = null;
  private compteur = 0;
  /** Les formules déjà développées (α, β, δ), par branche : id du nœud → ensemble des feuilles concernées. */
  developpes = new Set<number>();
  /** Les instances déjà faites d'une formule γ : id → termes (en texte). */
  instances = new Map<number, Set<string>>();

  constructor(depart: Formule[]) {
    let precedent: NoeudTableau | null = null;
    for (const f of depart) {
      const n: NoeudTableau = { id: this.compteur++, f, enfants: [] };
      if (!precedent) this.racine = n;
      else precedent.enfants.push(n);
      precedent = n;
    }
  }

  /** Tous les nœuds. */
  noeuds(): NoeudTableau[] {
    const sortie: NoeudTableau[] = [];
    const parcourir = (n: NoeudTableau) => {
      sortie.push(n);
      n.enfants.forEach(parcourir);
    };
    if (this.racine) parcourir(this.racine);
    return sortie;
  }

  noeud(id: number): NoeudTableau | undefined {
    return this.noeuds().find((n) => n.id === id);
  }

  /** Le chemin de la racine à un nœud. */
  chemin(id: number): NoeudTableau[] {
    const trouver = (n: NoeudTableau, acc: NoeudTableau[]): NoeudTableau[] | null => {
      const ici = [...acc, n];
      if (n.id === id) return ici;
      for (const e of n.enfants) {
        const r = trouver(e, ici);
        if (r) return r;
      }
      return null;
    };
    return this.racine ? (trouver(this.racine, []) ?? []) : [];
  }

  /** Les feuilles (fins de branches). */
  feuilles(): NoeudTableau[] {
    return this.noeuds().filter((n) => n.enfants.length === 0);
  }

  /** Les feuilles ouvertes sous un nœud. */
  feuillesSous(id: number): NoeudTableau[] {
    const n = this.noeud(id);
    if (!n) return [];
    const sortie: NoeudTableau[] = [];
    const parcourir = (m: NoeudTableau) => {
      if (m.enfants.length === 0) {
        if (!m.fermeture) sortie.push(m);
      } else m.enfants.forEach(parcourir);
    };
    parcourir(n);
    return sortie;
  }

  private ajouterSous(feuille: NoeudTableau, branches: Formule[][], source: number, regle: string) {
    const chaine = (fs: Formule[]): NoeudTableau | null => {
      let tete: NoeudTableau | null = null;
      let queue: NoeudTableau | null = null;
      for (const f of fs) {
        const n: NoeudTableau = { id: this.compteur++, f, enfants: [], source, regle };
        if (!tete) tete = n;
        else queue!.enfants.push(n);
        queue = n;
      }
      return tete;
    };
    for (const b of branches) {
      const t = chaine(b);
      if (t) feuille.enfants.push(t);
    }
  }

  /**
   * Développe une formule α ou β sur toutes les branches ouvertes qui passent par elle. Renvoie un message
   * d'erreur si ce n'est pas possible.
   */
  developper(id: number): string | null {
    const n = this.noeud(id);
    if (!n) return "Formule introuvable.";
    const d = decomposition(n.f);
    if (d.type === "litteral") return `${ecrire(n.f)} ne se décompose pas : c'est une formule atomique ou la négation d'une formule atomique.`;
    if (d.type === "gamma" || d.type === "delta") return "Pour un quantificateur, choisis le terme à utiliser.";
    if (this.developpes.has(id)) return "Cette formule est déjà développée.";
    const feuilles = this.feuillesSous(id);
    if (feuilles.length === 0) return "Toutes les branches qui passent par cette formule sont déjà fermées.";
    for (const fe of feuilles) this.ajouterSous(fe, d.branches, id, d.nom);
    this.developpes.add(id);
    return null;
  }

  /** Instancie une formule γ (n'importe quel terme) ou δ (un nom nouveau sur chaque branche). */
  instancier(id: number, t: Terme): string | null {
    const n = this.noeud(id);
    if (!n) return "Formule introuvable.";
    const d = decomposition(n.f);
    if (d.type !== "gamma" && d.type !== "delta") return "Cette formule n'est pas quantifiée.";
    const feuilles = this.feuillesSous(id);
    if (feuilles.length === 0) return "Toutes les branches qui passent par cette formule sont déjà fermées.";
    if (d.type === "delta") {
      if (this.developpes.has(id)) return "Cette formule existentielle a déjà son témoin.";
      if (t.t !== "cst") return "Pour ∃ (ou ¬∀), on prend une constante nouvelle, pas une variable ni un terme composé.";
      for (const fe of feuilles) {
        const deja = this.chemin(fe.id).some((m) => constantes(m.f).has(t.nom));
        if (deja) return `${t.nom} est déjà utilisée sur une branche : pour ${d.nom}, il faut un nom nouveau (on ne sait pas que c'est le même individu).`;
      }
      for (const fe of feuilles) this.ajouterSous(fe, [[instancier(d, t)]], id, d.nom);
      this.developpes.add(id);
      return null;
    }
    const cle = ecrireTerme(t);
    const deja = this.instances.get(id) ?? new Set<string>();
    if (deja.has(cle)) return `${ecrire(n.f)} est déjà instanciée avec ${cle}.`;
    deja.add(cle);
    this.instances.set(id, deja);
    for (const fe of feuilles) this.ajouterSous(fe, [[instancier(d, t)]], id, d.nom);
    return null;
  }

  /** Tente de fermer une branche avec deux nœuds contradictoires (ou un seul : ⊥, ¬⊤, ¬(t = t)). */
  fermer(feuille: number, a: number, b?: number): string | null {
    const f = this.noeud(feuille);
    if (!f || f.enfants.length > 0) return "On ferme une branche à sa feuille.";
    const chemin = this.chemin(feuille);
    const na = chemin.find((n) => n.id === a);
    const nb = b === undefined ? undefined : chemin.find((n) => n.id === b);
    if (!na || (b !== undefined && !nb)) return "Les deux formules doivent être sur la branche que tu fermes.";
    if (!nb) {
      if (contradictoireSeule(na.f)) {
        f.fermeture = [a];
        return null;
      }
      return `${ecrire(na.f)} n'est pas contradictoire à elle seule.`;
    }
    if (contradictoires(na.f, nb.f)) {
      f.fermeture = [a, b!];
      return null;
    }
    return `${ecrire(na.f)} et ${ecrire(nb.f)} ne se contredisent pas : il faut une formule et sa négation exacte.`;
  }

  /** La branche est-elle contradictoire (au vu de toutes ses formules, identités comprises) ? */
  brancheContradictoire(feuille: number): [number, number] | [number] | null {
    const chemin = this.chemin(feuille);
    for (const x of chemin) if (contradictoireSeule(x.f)) return [x.id];
    for (let i = 0; i < chemin.length; i++) for (let j = i + 1; j < chemin.length; j++) if (contradictoires(chemin[i].f, chemin[j].f)) return [chemin[i].id, chemin[j].id];
    const eg = contradictionIdentite(chemin.map((n) => n.f));
    if (eg) return [chemin[eg[0]].id, chemin[eg[1]].id];
    return null;
  }

  /** Toutes les branches sont-elles fermées ? */
  ferme(): boolean {
    return this.feuilles().every((f) => f.fermeture);
  }
}

export function contradictoireSeule(f: Formule): boolean {
  if (f.t === "faux") return true;
  if (f.t === "un" && f.op === "non" && f.f.t === "vrai") return true;
  if (f.t === "un" && f.op === "non" && f.f.t === "egal" && memeTerme(f.f.g, f.f.d)) return true;
  return false;
}

export function contradictoires(a: Formule, b: Formule): boolean {
  return (b.t === "un" && b.op === "non" && memeFormule(b.f, a)) || (a.t === "un" && a.op === "non" && memeFormule(a.f, b));
}

/* ---------- Identité : clôture par congruence ---------- */

/** Les identités d'une branche rendent-elles une paire de formules contradictoire ? Renvoie leurs positions. */
export function contradictionIdentite(fs: Formule[]): [number, number] | null {
  const egalites = fs.map((f, i) => [f, i] as const).filter(([f]) => f.t === "egal");
  if (egalites.length === 0) return null;
  const classes = new Congruence();
  for (const [f] of egalites) if (f.t === "egal") classes.unir(f.g, f.d);
  // ¬(s = t) avec s ≈ t.
  for (let i = 0; i < fs.length; i++) {
    const f = fs[i];
    if (f.t === "un" && f.op === "non" && f.f.t === "egal" && classes.meme(f.f.g, f.f.d)) return [i, egalites[0][1]];
  }
  // P(s…) et ¬P(t…) avec s ≈ t.
  for (let i = 0; i < fs.length; i++) {
    const p = fs[i];
    if (p.t !== "pred") continue;
    for (let j = 0; j < fs.length; j++) {
      const n = fs[j];
      if (n.t === "un" && n.op === "non" && n.f.t === "pred" && n.f.nom === p.nom && n.f.args.length === p.args.length) {
        const q = n.f;
        if (p.args.every((a, k) => classes.meme(a, q.args[k]))) return [i, j];
      }
    }
  }
  return null;
}

/** Les classes de termes égaux (union-find avec congruence des fonctions). */
export class Congruence {
  private parent = new Map<string, string>();
  private termes = new Map<string, Terme>();
  /** Un terme neuf a été enregistré depuis la dernière propagation (f(a) vu pour la première fois après a = b). */
  private neuf = false;

  private cle(t: Terme): string {
    const k = ecrireTerme(t);
    if (!this.termes.has(k)) {
      this.termes.set(k, t);
      this.parent.set(k, k);
      if (t.t === "fn") {
        t.args.forEach((a) => this.cle(a));
        this.neuf = true;
      }
    }
    return k;
  }

  private racine(k: string): string {
    let r = k;
    while (this.parent.get(r) !== r) r = this.parent.get(r)!;
    this.parent.set(k, r);
    return r;
  }

  unir(a: Terme, b: Terme) {
    const ra = this.racine(this.cle(a));
    const rb = this.racine(this.cle(b));
    if (ra !== rb) this.parent.set(ra, rb);
    this.propager();
  }

  /** f(s…) ≈ f(t…) quand s ≈ t, jusqu'à stabilité. */
  private propager() {
    this.neuf = false;
    let change = true;
    while (change) {
      change = false;
      const fns = [...this.termes.values()].filter((t): t is Extract<Terme, { t: "fn" }> => t.t === "fn");
      for (let i = 0; i < fns.length; i++)
        for (let j = i + 1; j < fns.length; j++) {
          const a = fns[i];
          const b = fns[j];
          if (a.nom === b.nom && a.args.length === b.args.length && a.args.every((x, k) => this.meme(x, b.args[k]))) {
            const ra = this.racine(this.cle(a));
            const rb = this.racine(this.cle(b));
            if (ra !== rb) {
              this.parent.set(ra, rb);
              change = true;
            }
          }
        }
    }
  }

  meme(a: Terme, b: Terme): boolean {
    if (memeTerme(a, b)) return true;
    const ka = this.cle(a);
    const kb = this.cle(b);
    // Des termes composés découverts maintenant doivent hériter des identités déjà connues.
    if (this.neuf) this.propager();
    return this.racine(ka) === this.racine(kb);
  }
}

/* ---------- Le prouveur automatique ---------- */

export type ResultatTableau = {
  /** « ferme » : insatisfiable ; « ouvert » : une branche achevée et ouverte ; « indetermine » : limite atteinte. */
  verdict: "ferme" | "ouvert" | "indetermine";
  tableau: Tableau;
  /** Les littéraux d'une branche ouverte (pour lire un modèle). */
  branche?: Formule[];
};

const NOMS_CONSTANTES = ["a", "b", "c", "d", "e", "k", "m", "n"];

/** Développe automatiquement un tableau : α d'abord, puis δ, puis β, puis γ (équitablement), jusqu'à la limite. */
export function tableauAutomatique(depart: Formule[], limite = 4000): ResultatTableau {
  const t = new Tableau(depart);
  const utilisees = new Set<string>();
  depart.forEach((f) => constantes(f).forEach((c) => utilisees.add(c)));
  const nouvelleConstante = (): Terme => {
    for (const nom of NOMS_CONSTANTES) if (!utilisees.has(nom)) {
      utilisees.add(nom);
      return { t: "cst", nom };
    }
    for (let i = 1; ; i++) {
      const nom = `c${"₀₁₂₃₄₅₆₇₈₉"[i % 10]}${i >= 10 ? i : ""}`;
      if (!utilisees.has(nom)) {
        utilisees.add(nom);
        return { t: "cst", nom };
      }
    }
  };
  let pas = 0;
  for (;;) {
    // Fermer ce qui peut l'être.
    for (const fe of t.feuilles()) {
      if (fe.fermeture) continue;
      const c = t.brancheContradictoire(fe.id);
      if (c) fe.fermeture = c;
    }
    if (t.ferme()) return { verdict: "ferme", tableau: t };
    if (pas++ > limite || t.noeuds().length > limite) return { verdict: "indetermine", tableau: t };
    // Choisir la prochaine formule à développer sur une branche ouverte.
    const ouvertes = t.feuilles().filter((f) => !f.fermeture);
    let fait = false;
    for (const type of ["alpha", "delta", "beta"] as const) {
      for (const fe of ouvertes) {
        for (const n of t.chemin(fe.id)) {
          if (t.developpes.has(n.id)) continue;
          const d = decomposition(n.f);
          if (d.type !== type) continue;
          if (type === "delta") t.instancier(n.id, nouvelleConstante());
          else t.developper(n.id);
          fait = true;
          break;
        }
        if (fait) break;
      }
      if (fait) break;
    }
    if (fait) continue;
    // γ : instancier avec un terme pas encore utilisé pour cette formule sur cette branche.
    for (const fe of ouvertes) {
      const chemin = t.chemin(fe.id);
      const termes: Terme[] = [];
      for (const n of chemin) for (const u of termesClos(n.f)) if (!termes.some((v) => memeTerme(u, v))) termes.push(u);
      for (const n of chemin) {
        const d = decomposition(n.f);
        if (d.type !== "gamma") continue;
        const deja = t.instances.get(n.id) ?? new Set<string>();
        const candidat = termes.find((u) => !deja.has(ecrireTerme(u)));
        if (candidat) {
          t.instancier(n.id, candidat);
          fait = true;
          break;
        }
        if (termes.length === 0) {
          t.instancier(n.id, nouvelleConstante());
          fait = true;
          break;
        }
      }
      if (fait) break;
    }
    if (fait) continue;
    // Plus rien à faire : une branche ouverte et achevée.
    const fe = ouvertes[0];
    const branche = t.chemin(fe.id).map((n) => n.f);
    return { verdict: "ouvert", tableau: t, branche };
  }
}

/** Le modèle propositionnel qu'on lit sur une branche ouverte : les variables affirmées sont vraies, les autres fausses. */
export function valuationDeBranche(branche: Formule[], vars: string[] = atomes(...branche)): Record<string, boolean> {
  const v: Record<string, boolean> = {};
  for (const x of vars) v[x] = branche.some((f) => f.t === "atome" && f.nom === x);
  return v;
}
