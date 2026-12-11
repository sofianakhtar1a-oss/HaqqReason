/*
 * Les logiques temporelles : LTL sur des traces « lasso » u·vᵠ (avec une décision complète par tableau de type
 * Wolper / automate de Büchi généralisé), CTL sur des structures de Kripke (calcul des points fixes, avec les
 * itérations pour l'explication), et la logique de Prior (G, F, H, P, et U, S de Kamp) sur des cadres du temps.
 *
 * Attention aux deux lectures de F et G : en LTL, « F p » est vrai si p est vrai maintenant ou plus tard (relation
 * réflexive) ; chez Prior, « F p » parle de l'avenir strict (instants postérieurs), « G p » aussi.
 */
import type { Formule } from "../syntaxe/ast";
import { ecrire } from "../syntaxe/ecrire";
import { atomes, comparerNoms } from "../syntaxe/outils";

/* ====================================================================================================
 * A. LTL sur des traces lasso
 * ==================================================================================================== */

/** Une trace infinie ultimement périodique : prefixe · boucle^ω. À chaque instant, la liste des propositions vraies. */
export type Trace = { prefixe: string[][]; boucle: string[][] };

/** Un message d'erreur si la trace est mal formée (boucle vide), sinon null. */
export function verifierTrace(t: Trace): string | null {
  if (!Array.isArray(t.prefixe) || !Array.isArray(t.boucle)) return "Une trace est formée d'un préfixe et d'une boucle.";
  if (t.boucle.length === 0) return "La boucle d'une trace ne peut pas être vide : il faut un instant à répéter indéfiniment.";
  return null;
}

/** Le nombre de positions distinctes d'une trace (préfixe + boucle). */
export const nombrePositions = (t: Trace) => t.prefixe.length + t.boucle.length;

function suivant(t: Trace, i: number): number {
  return i + 1 < nombrePositions(t) ? i + 1 : t.prefixe.length;
}

/** Ramène un instant quelconque (entier ≥ 0) à sa position distincte. */
export function position(t: Trace, i: number): number {
  const n = t.prefixe.length;
  return i < n ? i : n + ((i - n) % t.boucle.length);
}

/** Les n premiers instants de la trace, dépliée (pour l'affichage). */
export function deplier(t: Trace, n: number): string[][] {
  const erreur = verifierTrace(t);
  if (erreur) throw new Error(erreur);
  const sortie: string[][] = [];
  for (let i = 0; i < n; i++) sortie.push([...(i < t.prefixe.length ? t.prefixe[i] : t.boucle[(i - t.prefixe.length) % t.boucle.length])].sort(comparerNoms));
  return sortie;
}

/** Écriture compacte : « {p} {p,q} ( {q} {} )^ω ». */
export function ecrireTrace(t: Trace): string {
  const inst = (s: string[]) => `{${[...s].sort(comparerNoms).join(",")}}`;
  const pre = t.prefixe.map(inst).join(" ");
  return `${pre}${pre ? " " : ""}( ${t.boucle.map(inst).join(" ")} )^ω`;
}

/** Pour chaque position distincte, la formule y est-elle vraie ? (point fixe sur le graphe de la trace) */
function valeursLTL(t: Trace, racine: Formule): boolean[] {
  const erreur = verifierTrace(t);
  if (erreur) throw new Error(erreur);
  const L = nombrePositions(t);
  const suiv = Array.from({ length: L }, (_, i) => suivant(t, i));
  const propositions = [...t.prefixe, ...t.boucle].map((s) => new Set(s));
  const memo = new Map<Formule, boolean[]>();
  const tous = (v: boolean) => new Array<boolean>(L).fill(v);
  function point(depart: boolean, pas: (i: number, cur: boolean[]) => boolean): boolean[] {
    const cur = tous(depart);
    for (let changement = true; changement; ) {
      changement = false;
      for (let i = L - 1; i >= 0; i--) {
        const v = pas(i, cur);
        if (v !== cur[i]) {
          cur[i] = v;
          changement = true;
        }
      }
    }
    return cur;
  }
  function ev(f: Formule): boolean[] {
    const m = memo.get(f);
    if (m) return m;
    let r: boolean[];
    switch (f.t) {
      case "atome":
      case "meta":
        r = propositions.map((s) => s.has(f.nom));
        break;
      case "vrai":
        r = tous(true);
        break;
      case "faux":
        r = tous(false);
        break;
      case "un": {
        const a = ev(f.f);
        if (f.op === "non") r = a.map((x) => !x);
        else if (f.op === "X") r = a.map((_, i) => a[suiv[i]]);
        else if (f.op === "F") r = point(false, (i, c) => a[i] || c[suiv[i]]);
        else if (f.op === "G") r = point(true, (i, c) => a[i] && c[suiv[i]]);
        else throw new Error(`L'opérateur ${f.op} n'appartient pas à la LTL.`);
        break;
      }
      case "bin": {
        const a = ev(f.g);
        const b = ev(f.d);
        switch (f.op) {
          case "et":
            r = a.map((x, i) => x && b[i]);
            break;
          case "ou":
            r = a.map((x, i) => x || b[i]);
            break;
          case "imp":
            r = a.map((x, i) => !x || b[i]);
            break;
          case "eq":
            r = a.map((x, i) => x === b[i]);
            break;
          case "xor":
            r = a.map((x, i) => x !== b[i]);
            break;
          case "nand":
            r = a.map((x, i) => !(x && b[i]));
            break;
          case "nor":
            r = a.map((x, i) => !(x || b[i]));
            break;
          case "U":
            r = point(false, (i, c) => b[i] || (a[i] && c[suiv[i]]));
            break;
          case "W":
            r = point(true, (i, c) => b[i] || (a[i] && c[suiv[i]]));
            break;
          case "R":
            r = point(true, (i, c) => b[i] && (a[i] || c[suiv[i]]));
            break;
          default:
            throw new Error(`Le connecteur ${f.op} n'appartient pas à la LTL.`);
        }
        break;
      }
      default:
        throw new Error("Cette formule n'appartient pas à la LTL.");
    }
    memo.set(f, r);
    return r;
  }
  return ev(racine);
}

/** (trace, i) ⊨ φ : la formule est vraie à l'instant i de la trace (i quelconque, la boucle se répète). */
export function vraiLTL(trace: Trace, i: number, f: Formule): boolean {
  return valeursLTL(trace, f)[position(trace, i)];
}

/** Les positions distinctes (0 … préfixe + boucle − 1) où la formule est vraie. */
export function instantsOu(trace: Trace, f: Formule): number[] {
  const v = valeursLTL(trace, f);
  const sortie: number[] = [];
  v.forEach((x, i) => x && sortie.push(i));
  return sortie;
}

/* ---------- Décision : tableau de Wolper / automate de Büchi généralisé ---------- */

/** Une formule en forme normale négative, avec une clé canonique. */
type NF =
  | { k: "at" | "nat"; n: string; c: string }
  | { k: "v" | "f"; c: string }
  | { k: "et" | "ou" | "U" | "R"; a: NF; b: NF; c: string }
  | { k: "X"; a: NF; c: string };

const VR: NF = { k: "v", c: "⊤" };
const FA: NF = { k: "f", c: "⊥" };
const bi = (k: "et" | "ou" | "U" | "R", a: NF, b: NF): NF => ({ k, a, b, c: `(${a.c}${k === "et" ? "&" : k === "ou" ? "|" : k}${b.c})` });

function nnf(f: Formule, neg: boolean): NF {
  switch (f.t) {
    case "atome":
    case "meta":
      return neg ? { k: "nat", n: f.nom, c: `!${f.nom}` } : { k: "at", n: f.nom, c: f.nom };
    case "vrai":
      return neg ? FA : VR;
    case "faux":
      return neg ? VR : FA;
    case "un": {
      switch (f.op) {
        case "non":
          return nnf(f.f, !neg);
        case "X":
          return { k: "X", a: nnf(f.f, neg), c: `X${nnf(f.f, neg).c}` };
        case "F":
          return neg ? bi("R", FA, nnf(f.f, true)) : bi("U", VR, nnf(f.f, false));
        case "G":
          return neg ? bi("U", VR, nnf(f.f, true)) : bi("R", FA, nnf(f.f, false));
        default:
          throw new Error(`L'opérateur ${f.op} n'appartient pas à la LTL.`);
      }
    }
    case "bin": {
      const p = (g: Formule) => nnf(g, false);
      const n = (g: Formule) => nnf(g, true);
      switch (f.op) {
        case "et":
          return neg ? bi("ou", n(f.g), n(f.d)) : bi("et", p(f.g), p(f.d));
        case "ou":
          return neg ? bi("et", n(f.g), n(f.d)) : bi("ou", p(f.g), p(f.d));
        case "imp":
          return neg ? bi("et", p(f.g), n(f.d)) : bi("ou", n(f.g), p(f.d));
        case "nand":
          return neg ? bi("et", p(f.g), p(f.d)) : bi("ou", n(f.g), n(f.d));
        case "nor":
          return neg ? bi("ou", p(f.g), p(f.d)) : bi("et", n(f.g), n(f.d));
        case "eq":
        case "xor": {
          const egal = (f.op === "eq") !== neg;
          return egal ? bi("ou", bi("et", p(f.g), p(f.d)), bi("et", n(f.g), n(f.d))) : bi("ou", bi("et", p(f.g), n(f.d)), bi("et", n(f.g), p(f.d)));
        }
        case "U":
          return neg ? bi("R", n(f.g), n(f.d)) : bi("U", p(f.g), p(f.d));
        case "R":
          return neg ? bi("U", n(f.g), n(f.d)) : bi("R", p(f.g), p(f.d));
        case "W":
          // a W b ≡ b R (a ∨ b)
          return neg ? bi("U", n(f.d), bi("et", n(f.g), n(f.d))) : bi("R", p(f.d), bi("ou", p(f.g), p(f.d)));
        default:
          throw new Error(`Le connecteur ${f.op} n'appartient pas à la LTL.`);
      }
    }
    default:
      throw new Error("Cette formule n'appartient pas à la LTL.");
  }
}

function sousNF(f: NF, sortie = new Map<string, NF>()): Map<string, NF> {
  if (sortie.has(f.c)) return sortie;
  sortie.set(f.c, f);
  if ("a" in f) sousNF(f.a, sortie);
  if ("b" in f) sousNF(f.b, sortie);
  return sortie;
}

type Developpement = { lits: string[]; suivant: NF[]; pend: string[] };

/** Toutes les façons de satisfaire l'ensemble à l'instant courant : propositions imposées, obligations pour l'instant suivant. */
function developper(noeud: NF[]): Developpement[] {
  const sorties = new Map<string, Developpement>();
  function rec(todo: NF[], vus: Set<string>, pos: Set<string>, neg: Set<string>, suiv: Map<string, NF>, pend: Set<string>): void {
    while (todo.length > 0) {
      const f = todo[todo.length - 1];
      todo = todo.slice(0, -1);
      if (vus.has(f.c)) continue;
      switch (f.k) {
        case "v":
          vus = new Set(vus).add(f.c);
          continue;
        case "f":
          return;
        case "at":
          if (neg.has(f.n)) return;
          vus = new Set(vus).add(f.c);
          pos = new Set(pos).add(f.n);
          continue;
        case "nat":
          if (pos.has(f.n)) return;
          vus = new Set(vus).add(f.c);
          neg = new Set(neg).add(f.n);
          continue;
        case "X":
          vus = new Set(vus).add(f.c);
          suiv = new Map(suiv).set(f.a.c, f.a);
          continue;
        case "et":
          vus = new Set(vus).add(f.c);
          todo = [...todo, f.b, f.a];
          continue;
        case "ou": {
          vus = new Set(vus).add(f.c);
          if (vus.has(f.a.c) || vus.has(f.b.c)) continue;
          rec([...todo, f.a], vus, pos, neg, suiv, pend);
          todo = [...todo, f.b];
          continue;
        }
        case "U": {
          vus = new Set(vus).add(f.c);
          if (vus.has(f.b.c)) {
            // L'échéance est déjà tenue à cet instant : la satisfaire tout de suite est le moins contraignant.
            continue;
          }
          rec([...todo, f.b], vus, pos, neg, suiv, pend);
          todo = [...todo, f.a];
          suiv = new Map(suiv).set(f.c, f);
          pend = new Set(pend).add(f.c);
          continue;
        }
        case "R": {
          vus = new Set(vus).add(f.c);
          rec([...todo, f.b, f.a], vus, pos, neg, suiv, pend);
          todo = [...todo, f.b];
          suiv = new Map(suiv).set(f.c, f);
          continue;
        }
      }
    }
    const lits = [...pos].sort(comparerNoms);
    const sv = [...suiv.values()].sort((x, y) => (x.c < y.c ? -1 : 1));
    const pd = [...pend].sort();
    const cle = `${lits.join(",")}|${sv.map((x) => x.c).join(";")}|${pd.join(";")}`;
    if (!sorties.has(cle)) sorties.set(cle, { lits, suivant: sv, pend: pd });
  }
  rec([...noeud], new Set(), new Set(), new Set(), new Map(), new Set());
  return [...sorties.values()];
}

type Arete = { de: number; vers: number; lits: string[]; pend: string[] };

export type OptionsLTL = {
  /** Nombre maximal de nœuds du tableau (au-delà : la réponse est « inconnu »). */
  maxNoeuds?: number;
};

/** Cherche une trace lasso qui satisfait φ à l'instant 0 : le tableau, puis une composante fortement connexe acceptante. */
export function chercherModeleLTL(f: Formule, o: OptionsLTL = {}): { statut: "modele"; trace: Trace } | { statut: "aucun" } | { statut: "inconnu" } {
  const budget = o.maxNoeuds ?? 4000;
  const racine = nnf(f, false);
  const eventualites = [...sousNF(racine).values()].filter((x) => x.k === "U").map((x) => x.c);
  const cle = (ns: NF[]) => ns.map((x) => x.c).join(";");
  const noeuds: NF[][] = [[racine]];
  const index = new Map<string, number>([[cle([racine]), 0]]);
  const aretes: Arete[] = [];
  const sortantes: number[][] = [[]];
  for (let i = 0; i < noeuds.length; i++) {
    for (const d of developper(noeuds[i])) {
      const k = cle(d.suivant);
      let j = index.get(k);
      if (j === undefined) {
        if (noeuds.length >= budget) return { statut: "inconnu" };
        j = noeuds.length;
        index.set(k, j);
        noeuds.push(d.suivant);
        sortantes.push([]);
      }
      sortantes[i].push(aretes.length);
      aretes.push({ de: i, vers: j, lits: d.lits, pend: d.pend });
    }
  }
  const N = noeuds.length;
  // Plus courts chemins depuis le nœud initial.
  const dist = new Array<number>(N).fill(-1);
  const parent = new Array<number>(N).fill(-1);
  dist[0] = 0;
  for (const file = [0]; file.length > 0; ) {
    const u = file.shift() as number;
    for (const e of sortantes[u]) {
      const v = aretes[e].vers;
      if (dist[v] < 0) {
        dist[v] = dist[u] + 1;
        parent[v] = e;
        file.push(v);
      }
    }
  }
  // Composantes fortement connexes (Tarjan itératif).
  const comp = new Array<number>(N).fill(-1);
  {
    const ordre = new Array<number>(N).fill(-1);
    const bas = new Array<number>(N).fill(0);
    const surPile = new Array<boolean>(N).fill(false);
    const pile: number[] = [];
    let compteur = 0;
    let nbComp = 0;
    for (let s = 0; s < N; s++) {
      if (ordre[s] >= 0) continue;
      const appels: { u: number; k: number }[] = [{ u: s, k: 0 }];
      ordre[s] = bas[s] = compteur++;
      pile.push(s);
      surPile[s] = true;
      while (appels.length > 0) {
        const cadre = appels[appels.length - 1];
        const u = cadre.u;
        if (cadre.k < sortantes[u].length) {
          const v = aretes[sortantes[u][cadre.k++]].vers;
          if (ordre[v] < 0) {
            ordre[v] = bas[v] = compteur++;
            pile.push(v);
            surPile[v] = true;
            appels.push({ u: v, k: 0 });
          } else if (surPile[v]) bas[u] = Math.min(bas[u], ordre[v]);
        } else {
          appels.pop();
          if (appels.length > 0) {
            const pere = appels[appels.length - 1].u;
            bas[pere] = Math.min(bas[pere], bas[u]);
          }
          if (bas[u] === ordre[u]) {
            for (;;) {
              const w = pile.pop() as number;
              surPile[w] = false;
              comp[w] = nbComp;
              if (w === u) break;
            }
            nbComp++;
          }
        }
      }
    }
  }
  const parComp = new Map<number, number[]>();
  for (let u = 0; u < N; u++) {
    if (dist[u] < 0) continue;
    const l = parComp.get(comp[u]) ?? [];
    l.push(u);
    parComp.set(comp[u], l);
  }
  let meilleure: { entree: number; internes: Arete[]; membres: number[] } | null = null;
  for (const [c, membres] of parComp) {
    const internes = membres.flatMap((u) => sortantes[u].map((e) => aretes[e]).filter((e) => comp[e.vers] === c));
    if (internes.length === 0) continue;
    if (!eventualites.every((u) => internes.some((e) => !e.pend.includes(u)))) continue;
    const entree = membres.reduce((a, b) => (dist[b] < dist[a] ? b : a));
    if (!meilleure || dist[entree] < dist[meilleure.entree]) meilleure = { entree, internes, membres };
  }
  if (!meilleure) return { statut: "aucun" };
  const { entree, internes } = meilleure;
  // Préfixe : le chemin depuis le nœud initial jusqu'à l'entrée.
  const prefixe: string[][] = [];
  for (let u = entree; u !== 0; u = aretes[parent[u]].de) prefixe.unshift(aretes[parent[u]].lits);
  // Boucle : une promenade fermée dans la composante qui passe par une arête « bonne » pour chaque éventualité.
  const voulues: Arete[] = [];
  for (const u of eventualites) {
    const e = internes.find((x) => !x.pend.includes(u)) as Arete;
    if (!voulues.includes(e)) voulues.push(e);
  }
  if (voulues.length === 0) voulues.push(internes[0]);
  const cheminDans = (a: number, b: number): Arete[] => {
    if (a === b) return [];
    const via = new Map<number, Arete>();
    const vus = new Set<number>([a]);
    for (const file = [a]; file.length > 0; ) {
      const u = file.shift() as number;
      for (const e of internes.filter((x) => x.de === u)) {
        if (vus.has(e.vers)) continue;
        vus.add(e.vers);
        via.set(e.vers, e);
        file.push(e.vers);
      }
    }
    const chemin: Arete[] = [];
    for (let u = b; u !== a; ) {
      const e = via.get(u) as Arete;
      chemin.unshift(e);
      u = e.de;
    }
    return chemin;
  };
  const promenade: Arete[] = [];
  let courant = entree;
  for (const e of voulues) {
    promenade.push(...cheminDans(courant, e.de), e);
    courant = e.vers;
  }
  promenade.push(...cheminDans(courant, entree));
  const trace = compacter({ prefixe, boucle: promenade.map((e) => e.lits) });
  if (!vraiLTL(trace, 0, f)) throw new Error("Erreur interne : le modèle LTL construit ne vérifie pas la formule.");
  return { statut: "modele", trace };
}

/** Raccourcit une trace sans changer son sens : boucle réduite à sa période, préfixe absorbé dans la boucle. */
export function compacter(t: Trace): Trace {
  const cle = (s: string[]) => [...s].sort(comparerNoms).join(",");
  let prefixe = t.prefixe.map((s) => [...s].sort(comparerNoms));
  let boucle = t.boucle.map((s) => [...s].sort(comparerNoms));
  for (let p = 1; p < boucle.length; p++) {
    if (boucle.length % p === 0 && boucle.every((s, i) => cle(s) === cle(boucle[i % p]))) {
      boucle = boucle.slice(0, p);
      break;
    }
  }
  while (prefixe.length > 0 && cle(prefixe[prefixe.length - 1]) === cle(boucle[boucle.length - 1])) {
    const dernier = prefixe[prefixe.length - 1];
    prefixe = prefixe.slice(0, -1);
    boucle = [dernier, ...boucle.slice(0, -1)];
  }
  return { prefixe, boucle };
}

export type ResultatSatisfiabilite = { satisfiable: boolean | null; modele?: Trace; message: string };
export type ResultatValidite = { valide: boolean | null; contreExemple?: Trace; message: string };
export type ResultatEquivalence = { equivalentes: boolean | null; contreExemple?: Trace; message: string };

const conj = (fs: Formule[]): Formule => fs.reduceRight<Formule>((acc, g) => ({ t: "bin", op: "et", g, d: acc }), { t: "vrai" });
const neg = (f: Formule): Formule => ({ t: "un", op: "non", f });

/** φ est-elle satisfiable (vraie à l'instant 0 d'une trace) ? Si oui, une trace lasso vérifiée. */
export function satisfiableLTL(f: Formule, o: OptionsLTL = {}): ResultatSatisfiabilite {
  const r = chercherModeleLTL(f, o);
  if (r.statut === "modele") return { satisfiable: true, modele: r.trace, message: `Satisfiable : elle est vraie au début de la trace ${ecrireTrace(r.trace)}.` };
  if (r.statut === "aucun") return { satisfiable: false, message: "Insatisfiable : le tableau n'a aucune branche ouverte qui tienne toutes ses échéances (F, U)." };
  return { satisfiable: null, message: "Le tableau est trop gros : je ne peux pas trancher." };
}

/** φ est-elle vraie sur toutes les traces ? Sinon, une trace lasso (vérifiée) où elle est fausse. */
export function valideLTL(f: Formule, o: OptionsLTL = {}): ResultatValidite {
  const r = chercherModeleLTL(neg(f), o);
  if (r.statut === "modele") {
    if (vraiLTL(r.trace, 0, f)) throw new Error("Erreur interne : le contre-exemple LTL ne réfute pas la formule.");
    return { valide: false, contreExemple: r.trace, message: `Non valide : elle est fausse au début de la trace ${ecrireTrace(r.trace)}.` };
  }
  if (r.statut === "aucun") return { valide: true, message: "Valide : sa négation est insatisfiable." };
  return { valide: null, message: "Le tableau est trop gros : je ne peux pas trancher." };
}

/** a et b ont-elles la même valeur à l'instant 0 de toute trace ? Sinon, une trace vérifiée où elles diffèrent. */
export function equivalentesLTL(a: Formule, b: Formule, o: OptionsLTL = {}): ResultatEquivalence {
  const r = chercherModeleLTL(neg({ t: "bin", op: "eq", g: a, d: b }), o);
  if (r.statut === "modele") {
    if (vraiLTL(r.trace, 0, a) === vraiLTL(r.trace, 0, b)) throw new Error("Erreur interne : le contre-exemple LTL ne sépare pas les formules.");
    return { equivalentes: false, contreExemple: r.trace, message: `Non équivalentes : sur la trace ${ecrireTrace(r.trace)}, ${ecrire(a)} est ${vraiLTL(r.trace, 0, a) ? "vraie" : "fausse"} et ${ecrire(b)} est ${vraiLTL(r.trace, 0, b) ? "vraie" : "fausse"}.` };
  }
  if (r.statut === "aucun") return { equivalentes: true, message: "Équivalentes : leur équivalence est valide." };
  return { equivalentes: null, message: "Le tableau est trop gros : je ne peux pas trancher." };
}

/** Γ ⊨ φ (sur toutes les traces, à l'instant 0) ? Sinon, une trace vérifiée qui satisfait Γ et pas φ. */
export function consequenceLTL(premisses: Formule[], conclusion: Formule, o: OptionsLTL = {}): ResultatValidite {
  const r = chercherModeleLTL(conj([...premisses, neg(conclusion)]), o);
  if (r.statut === "modele") {
    if (!premisses.every((p) => vraiLTL(r.trace, 0, p)) || vraiLTL(r.trace, 0, conclusion)) throw new Error("Erreur interne : le contre-exemple LTL est faux.");
    return { valide: false, contreExemple: r.trace, message: `Conséquence fausse : la trace ${ecrireTrace(r.trace)} rend vraies les prémisses et fausse la conclusion.` };
  }
  if (r.statut === "aucun") return { valide: true, message: "Conséquence valide : les prémisses avec la négation de la conclusion sont insatisfiables." };
  return { valide: null, message: "Le tableau est trop gros : je ne peux pas trancher." };
}

/* ====================================================================================================
 * B. CTL sur une structure de Kripke
 * ==================================================================================================== */

export type StructureKripke = {
  etats: string[];
  transitions: [string, string][];
  /** Pour chaque état, les propositions vraies. */
  etiquettes: Record<string, string[]>;
  initiaux?: string[];
};

export class StructureNonTotale extends Error {
  constructor(public etatsBloques: string[]) {
    super(`La relation de transition doit être totale : ${etatsBloques.join(", ")} n'a aucun successeur. Ajoute une boucle sur cet état si le système s'y arrête.`);
  }
}

/** Les problèmes d'une structure (états inconnus, état sans successeur…), en phrases. */
export function verifierStructure(S: StructureKripke): { ok: boolean; problemes: string[]; sansSuccesseur: string[] } {
  const problemes: string[] = [];
  const etats = new Set(S.etats);
  if (etats.size !== S.etats.length) problemes.push("Un état est nommé deux fois.");
  for (const [a, b] of S.transitions) {
    if (!etats.has(a)) problemes.push(`La transition ${a} → ${b} part d'un état inconnu (${a}).`);
    if (!etats.has(b)) problemes.push(`La transition ${a} → ${b} arrive dans un état inconnu (${b}).`);
  }
  for (const e of Object.keys(S.etiquettes)) if (!etats.has(e)) problemes.push(`Des étiquettes sont données à un état inconnu (${e}).`);
  for (const e of S.initiaux ?? []) if (!etats.has(e)) problemes.push(`L'état initial ${e} est inconnu.`);
  const avecSucc = new Set(S.transitions.map(([a]) => a));
  const sansSuccesseur = S.etats.filter((e) => !avecSucc.has(e));
  if (sansSuccesseur.length > 0) problemes.push(`La relation n'est pas totale : ${sansSuccesseur.join(", ")} n'a aucun successeur.`);
  return { ok: problemes.length === 0, problemes, sansSuccesseur };
}

/** Une étape du calcul d'un point fixe : les itérations successives, de l'ensemble de départ jusqu'à la stabilisation. */
export type CalculPointFixe = {
  /** La sous-formule CTL dont on calcule l'extension. */
  formule: string;
  /** Comment elle se ramène aux trois points fixes de base (EX, E[· U ·], EG). */
  methode: string;
  sorte: "plus petit point fixe" | "plus grand point fixe";
  iterations: string[][];
  /** L'extension de la formule (après la dualité éventuelle). */
  resultat: string[];
};

type Contexte = { S: StructureKripke; succ: Map<string, string[]>; memo: Map<string, Set<string>>; journal?: CalculPointFixe[] };

const triEtats = (S: StructureKripke, ens: Iterable<string>) => {
  const x = new Set(ens);
  return S.etats.filter((e) => x.has(e));
};

function preExiste(c: Contexte, Z: Set<string>): Set<string> {
  return new Set(c.S.etats.filter((e) => (c.succ.get(e) ?? []).some((s) => Z.has(s))));
}

function pointFixe(c: Contexte, depart: Set<string>, pas: (Z: Set<string>) => Set<string>): { resultat: Set<string>; iterations: string[][] } {
  let Z = depart;
  const iterations = [triEtats(c.S, Z)];
  for (;;) {
    const Z2 = pas(Z);
    if (Z2.size === Z.size && [...Z2].every((e) => Z.has(e))) break;
    Z = Z2;
    iterations.push(triEtats(c.S, Z));
  }
  return { resultat: Z, iterations };
}

const complement = (c: Contexte, A: Set<string>) => new Set(c.S.etats.filter((e) => !A.has(e)));

function evalCTL(c: Contexte, f: Formule): Set<string> {
  const cle = ecrire(f);
  const m = c.memo.get(cle);
  if (m) return m;
  const S = c.S;
  const tous = new Set(S.etats);
  let r: Set<string>;
  /** E[a U b] : plus petit point fixe de Z = ⟦b⟧ ∪ (⟦a⟧ ∩ pré∃(Z)). */
  const EU = (A: Set<string>, B: Set<string>) =>
    pointFixe(c, new Set(), (Z) => new Set([...B, ...[...A].filter((e) => preExiste(c, Z).has(e))]));
  /** EG a : plus grand point fixe de Z = ⟦a⟧ ∩ pré∃(Z). */
  const EG = (A: Set<string>) => pointFixe(c, new Set(tous), (Z) => new Set([...A].filter((e) => preExiste(c, Z).has(e))));
  const noter = (methode: string, sorte: CalculPointFixe["sorte"], iterations: string[][], resultat: Set<string>) =>
    c.journal?.push({ formule: cle, methode, sorte, iterations, resultat: triEtats(S, resultat) });
  switch (f.t) {
    case "atome":
    case "meta":
      r = new Set(S.etats.filter((e) => (S.etiquettes[e] ?? []).includes(f.nom)));
      break;
    case "vrai":
      r = tous;
      break;
    case "faux":
      r = new Set();
      break;
    case "un": {
      const A = f.op === "non" || f.op === "AX" || f.op === "EX" || f.op === "AF" || f.op === "EF" || f.op === "AG" || f.op === "EG" ? evalCTL(c, f.f) : null;
      if (!A) throw new Error(`L'opérateur ${f.op} n'appartient pas à la CTL.`);
      switch (f.op) {
        case "non":
          r = complement(c, A);
          break;
        case "EX":
          r = preExiste(c, A);
          break;
        case "AX":
          r = complement(c, preExiste(c, complement(c, A)));
          break;
        case "EF": {
          const it = EU(tous, A);
          noter("EF φ = E[⊤ U φ]", "plus petit point fixe", it.iterations, it.resultat);
          r = it.resultat;
          break;
        }
        case "EG": {
          const it = EG(A);
          noter("EG φ", "plus grand point fixe", it.iterations, it.resultat);
          r = it.resultat;
          break;
        }
        case "AG": {
          const it = EU(tous, complement(c, A));
          r = complement(c, it.resultat);
          noter("AG φ = ¬EF ¬φ (les itérations sont celles de EF ¬φ)", "plus petit point fixe", it.iterations, r);
          break;
        }
        default: {
          // AF φ = ¬EG ¬φ
          const it = EG(complement(c, A));
          r = complement(c, it.resultat);
          noter("AF φ = ¬EG ¬φ (les itérations sont celles de EG ¬φ)", "plus grand point fixe", it.iterations, r);
        }
      }
      break;
    }
    case "bin": {
      if (f.op === "AU" || f.op === "EU") {
        const A = evalCTL(c, f.g);
        const B = evalCTL(c, f.d);
        if (f.op === "EU") {
          const it = EU(A, B);
          noter("E[φ U ψ]", "plus petit point fixe", it.iterations, it.resultat);
          r = it.resultat;
        } else {
          // A[φ U ψ] = ¬E[¬ψ U (¬φ ∧ ¬ψ)] ∧ ¬EG ¬ψ
          const nA = complement(c, A);
          const nB = complement(c, B);
          const it1 = EU(nB, new Set([...nA].filter((e) => nB.has(e))));
          const it2 = EG(nB);
          noter("A[φ U ψ] = ¬E[¬ψ U (¬φ ∧ ¬ψ)] ∧ ¬EG ¬ψ (première partie : E[¬ψ U (¬φ ∧ ¬ψ)])", "plus petit point fixe", it1.iterations, complement(c, it1.resultat));
          noter("A[φ U ψ] = ¬E[¬ψ U (¬φ ∧ ¬ψ)] ∧ ¬EG ¬ψ (seconde partie : EG ¬ψ)", "plus grand point fixe", it2.iterations, complement(c, it2.resultat));
          r = new Set(S.etats.filter((e) => !it1.resultat.has(e) && !it2.resultat.has(e)));
        }
        break;
      }
      const A = evalCTL(c, f.g);
      const B = evalCTL(c, f.d);
      const t = (g: (a: boolean, b: boolean) => boolean) => new Set(S.etats.filter((e) => g(A.has(e), B.has(e))));
      switch (f.op) {
        case "et":
          r = t((a, b) => a && b);
          break;
        case "ou":
          r = t((a, b) => a || b);
          break;
        case "imp":
          r = t((a, b) => !a || b);
          break;
        case "eq":
          r = t((a, b) => a === b);
          break;
        case "xor":
          r = t((a, b) => a !== b);
          break;
        case "nand":
          r = t((a, b) => !(a && b));
          break;
        case "nor":
          r = t((a, b) => !(a || b));
          break;
        default:
          throw new Error(`Le connecteur ${f.op} n'appartient pas à la CTL.`);
      }
      break;
    }
    default:
      throw new Error("Cette formule n'appartient pas à la CTL.");
  }
  c.memo.set(cle, r);
  return r;
}

function contexte(S: StructureKripke, journal?: CalculPointFixe[]): Contexte {
  const v = verifierStructure(S);
  if (v.sansSuccesseur.length > 0) throw new StructureNonTotale(v.sansSuccesseur);
  if (!v.ok) throw new Error(v.problemes.join(" "));
  const succ = new Map<string, string[]>();
  for (const [a, b] of S.transitions) succ.set(a, [...(succ.get(a) ?? []), b]);
  return { S, succ, memo: new Map(), journal };
}

/** Les états où la formule CTL est vraie, dans l'ordre de `S.etats`. */
export function etatsOuCTL(S: StructureKripke, f: Formule): string[] {
  const c = contexte(S);
  return triEtats(S, evalCTL(c, f));
}

/** Les calculs de points fixes, sous-formule par sous-formule (des plus petites aux plus grandes), pour l'explication. */
export function traceCTL(S: StructureKripke, f: Formule): { calculs: CalculPointFixe[]; etats: string[] } {
  const journal: CalculPointFixe[] = [];
  const c = contexte(S, journal);
  const r = evalCTL(c, f);
  return { calculs: journal, etats: triEtats(S, r) };
}

/** La formule est-elle vraie dans tous les états initiaux (ou, sans états initiaux déclarés, dans tous les états) ? */
export function satisfaitCTL(S: StructureKripke, f: Formule): { satisfait: boolean; contreEtats: string[] } {
  const ens = new Set(etatsOuCTL(S, f));
  const cibles = S.initiaux ?? S.etats;
  const contreEtats = cibles.filter((e) => !ens.has(e));
  return { satisfait: contreEtats.length === 0, contreEtats };
}

/* ====================================================================================================
 * C. Logique temporelle de Prior (Kt) sur des cadres du temps
 * ==================================================================================================== */

/** Un cadre du temps : des instants et la relation « avant » ([s, t] : s est antérieur à t). */
export type CadreTemps = { points: string[]; avant: [string, string][] };
export type ModeleTemporel = { cadre: CadreTemps; valuation: Record<string, string[]> };

/** Une ligne du temps finie 0 < 1 < … < n−1 (ordre strict). */
export function ligneFinie(n: number): CadreTemps {
  return intervalleEntiers(0, n - 1);
}

/** L'intervalle d'entiers a … b avec l'ordre strict usuel. */
export function intervalleEntiers(a: number, b: number): CadreTemps {
  const points: string[] = [];
  for (let i = a; i <= b; i++) points.push(String(i));
  const avant: [string, string][] = [];
  for (let i = a; i <= b; i++) for (let j = i + 1; j <= b; j++) avant.push([String(i), String(j)]);
  return { points, avant };
}

/** Un cadre à partir d'une relation donnée par ses paires, sur les points 0 … n−1 (pour les petites expériences). */
export function cadreDepuisRelation(n: number, paires: [number, number][]): CadreTemps {
  return { points: Array.from({ length: n }, (_, i) => String(i)), avant: paires.map(([a, b]) => [String(a), String(b)]) };
}

function relations(cadre: CadreTemps) {
  const apres = new Map<string, Set<string>>();
  const avantQue = new Map<string, Set<string>>();
  for (const p of cadre.points) {
    apres.set(p, new Set());
    avantQue.set(p, new Set());
  }
  for (const [a, b] of cadre.avant) {
    apres.get(a)?.add(b);
    avantQue.get(b)?.add(a);
  }
  return { apres, avantQue };
}

/**
 * (M, t) ⊨ φ en logique de Prior : G (toujours à l'avenir strict), F (un jour à l'avenir), H, P (même chose vers le passé),
 * φ U ψ (Kamp : un instant futur u où ψ, et φ à tous les instants strictement entre t et u), φ S ψ (symétrique).
 */
export function vraiTemporel(M: ModeleTemporel, t: string, f: Formule): boolean {
  const { apres, avantQue } = relations(M.cadre);
  const val = new Map(Object.entries(M.valuation).map(([k, v]) => [k, new Set(v)]));
  const ev = (x: string, g: Formule): boolean => {
    switch (g.t) {
      case "atome":
      case "meta":
        return val.get(g.nom)?.has(x) ?? false;
      case "vrai":
        return true;
      case "faux":
        return false;
      case "un": {
        switch (g.op) {
          case "non":
            return !ev(x, g.f);
          case "G":
            return [...(apres.get(x) ?? [])].every((u) => ev(u, g.f));
          case "F":
            return [...(apres.get(x) ?? [])].some((u) => ev(u, g.f));
          case "H":
            return [...(avantQue.get(x) ?? [])].every((u) => ev(u, g.f));
          case "P":
            return [...(avantQue.get(x) ?? [])].some((u) => ev(u, g.f));
          default:
            throw new Error(`L'opérateur ${g.op} n'appartient pas à la logique de Prior.`);
        }
      }
      case "bin": {
        switch (g.op) {
          case "et":
            return ev(x, g.g) && ev(x, g.d);
          case "ou":
            return ev(x, g.g) || ev(x, g.d);
          case "imp":
            return !ev(x, g.g) || ev(x, g.d);
          case "eq":
            return ev(x, g.g) === ev(x, g.d);
          case "xor":
            return ev(x, g.g) !== ev(x, g.d);
          case "nand":
            return !(ev(x, g.g) && ev(x, g.d));
          case "nor":
            return !(ev(x, g.g) || ev(x, g.d));
          case "U":
            return [...(apres.get(x) ?? [])].some((u) => ev(u, g.d) && [...(apres.get(x) ?? [])].every((v) => !(apres.get(v)?.has(u) ?? false) || ev(v, g.g)));
          case "S":
            return [...(avantQue.get(x) ?? [])].some((u) => ev(u, g.d) && [...(avantQue.get(x) ?? [])].every((v) => !(avantQue.get(v)?.has(u) ?? false) || ev(v, g.g)));
          default:
            throw new Error(`Le connecteur ${g.op} n'appartient pas à la logique de Prior.`);
        }
      }
      default:
        throw new Error("Cette formule n'appartient pas à la logique de Prior.");
    }
  };
  return ev(t, f);
}

/** Les instants du modèle où la formule est vraie. */
export function instantsOuTemporel(M: ModeleTemporel, f: Formule): string[] {
  return M.cadre.points.filter((p) => vraiTemporel(M, p, f));
}

/** La formule est-elle vraie en tout instant, sous toute valuation, sur ce cadre (petit : 2^(atomes × instants) modèles) ? */
export function valideSurCadre(cadre: CadreTemps, f: Formule, maxModeles = 1 << 20): { valide: boolean | null; contreModele?: ModeleTemporel & { instant: string } } {
  const at = atomes(f);
  const n = cadre.points.length;
  const bits = at.length * n;
  if (bits > 30 || 2 ** bits > maxModeles) return { valide: null };
  for (let code = 0; code < 2 ** bits; code++) {
    const valuation: Record<string, string[]> = {};
    at.forEach((a, i) => {
      valuation[a] = cadre.points.filter((_, j) => ((code >> (i * n + j)) & 1) === 1);
    });
    const M = { cadre, valuation };
    for (const p of cadre.points) if (!vraiTemporel(M, p, f)) return { valide: false, contreModele: { ...M, instant: p } };
  }
  return { valide: true };
}

export type ProprietesCadre = {
  reflexif: boolean;
  irreflexif: boolean;
  transitif: boolean;
  symetrique: boolean;
  /** Tout instant a un futur. */
  serial: boolean;
  /** Tout instant a un passé. */
  serialPasse: boolean;
  /** Entre deux instants comparables, il y en a un autre. */
  dense: boolean;
  /** Deux instants distincts sont toujours comparables. */
  lineaire: boolean;
  /** Pas de ramification vers l'avenir : deux futurs d'un même instant sont comparables ou égaux. */
  lineaireAvenir: boolean;
  /** Pas de ramification vers le passé. */
  lineairePasse: boolean;
};

/** Les propriétés du cadre qui correspondent aux formules valides de la logique de Prior. */
export function proprietesCadre(cadre: CadreTemps): ProprietesCadre {
  const { apres, avantQue } = relations(cadre);
  const P = cadre.points;
  const R = (a: string, b: string) => apres.get(a)?.has(b) ?? false;
  const comparables = (b: string, c: string) => b === c || R(b, c) || R(c, b);
  return {
    reflexif: P.every((a) => R(a, a)),
    irreflexif: P.every((a) => !R(a, a)),
    transitif: P.every((a) => P.every((b) => !R(a, b) || P.every((c) => !R(b, c) || R(a, c)))),
    symetrique: P.every((a) => P.every((b) => !R(a, b) || R(b, a))),
    serial: P.every((a) => (apres.get(a)?.size ?? 0) > 0),
    serialPasse: P.every((a) => (avantQue.get(a)?.size ?? 0) > 0),
    dense: P.every((a) => P.every((b) => !R(a, b) || P.some((c) => R(a, c) && R(c, b)))),
    lineaire: P.every((a) => P.every((b) => comparables(a, b))),
    lineaireAvenir: P.every((a) => [...(apres.get(a) ?? [])].every((b) => [...(apres.get(a) ?? [])].every((c) => comparables(b, c)))),
    lineairePasse: P.every((a) => [...(avantQue.get(a) ?? [])].every((b) => [...(avantQue.get(a) ?? [])].every((c) => comparables(b, c)))),
  };
}

/** Les axiomes de Kt (valides sur tout cadre, grâce au passé défini comme converse de l'avenir). */
export const AXIOMES_KT: { nom: string; formule: string }[] = [
  { nom: "p → GPp", formule: "p → G P p" },
  { nom: "p → HFp", formule: "p → H F p" },
  { nom: "G(p → q) → (Gp → Gq)", formule: "G(p → q) → (G p → G q)" },
  { nom: "H(p → q) → (Hp → Hq)", formule: "H(p → q) → (H p → H q)" },
];
