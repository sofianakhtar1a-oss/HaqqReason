/*
 * La sémantique de Kripke pour toute la famille modale : modales aléthiques (□ ◇ ⥽), temporelles de Prior
 * (G F H P), épistémiques et doxastiques (K B E C D, annonces publiques), déontiques (O Pe I), dynamiques (PDL),
 * et contrefactuels de Lewis (□→ ◇→, modèles à sphères).
 *
 * CONVENTIONS DES MODÈLES
 * - `relations` associe à chaque « indice » une liste de couples (monde, monde accessible).
 *   · "" (chaîne vide) : la relation de □ ◇ ⥽ ; de O Pe I (déontique) ; de G F (temporel). H et P lisent la
 *     CONVERSE de cette même relation.
 *   · "K:a" : la relation de savoir de l'agent a (K_a). "B:a" : la relation de croyance de l'agent a (B_a).
 *     Si "K:a" (resp. "B:a") manque, le nom nu "a" est lu à la place ; s'il manque aussi, la relation est vide.
 *     E_G, C_G, D_G lisent les relations "K:a" des agents du groupe (« a,b »).
 *   · un nom de programme atomique (« a », « b »…) : la relation de ce programme en logique dynamique.
 *   Une relation absente est la relation vide.
 * - `valuation` associe à chaque variable propositionnelle la liste des mondes où elle est vraie (absente : fausse partout).
 * - `spheres` (facultatif, contrefactuels) : pour chaque monde w, un système de sphères de Lewis centré en w,
 *   représenté comme une liste de COUCHES du plus proche au plus lointain : spheres[w] = [couche0, couche1, …].
 *   La i-ième sphère est l'union des couches 0 à i (les sphères sont donc emboîtées). Un monde absent de toutes
 *   les couches est hors de toutes les sphères (inaccessible). Un modèle « centré » met [w] seul dans la couche 0.
 *   A □→ B est vrai en w si aucune sphère ne contient de monde-A (vrai à vide), ou si, dans la plus petite sphère
 *   qui en contient, tous les mondes-A sont des mondes-B (seule la dernière couche compte, les précédentes
 *   n'ayant pas de monde-A). A ◇→ B est ¬(A □→ ¬B).
 *
 * Les résultats (contre-modèles, témoins) sont des données simples sérialisables.
 */
import { type Formule, imp, et, type OpBinaire, type Programme } from "../syntaxe/ast";
import { atomes, comparerNoms } from "../syntaxe/outils";
import { TABLES_BINAIRES } from "./classique";

/* ============================================================
 * Modèles
 * ============================================================ */

export type ModeleKripke = {
  mondes: string[];
  relations: Record<string, [string, string][]>;
  valuation: Record<string, string[]>;
  /** Modèle à sphères de Lewis : voir l'en-tête du fichier. */
  spheres?: Record<string, string[][]>;
};

/** Un nœud que cette sémantique ne sait pas lire (quantificateur, prédicat, opérateur LTL ou CTL…). */
export class NoeudNonPris extends Error {}
/** Un modèle mal formé (monde inconnu, relation vers un monde absent…). */
export class ModeleInvalide extends Error {}

/** Les problèmes d'un modèle, en phrases (liste vide : le modèle est bien formé). */
export function problemesModele(M: ModeleKripke): string[] {
  const p: string[] = [];
  const vus = new Set<string>();
  for (const w of M.mondes) {
    if (vus.has(w)) p.push(`Le monde ${w} est nommé deux fois.`);
    vus.add(w);
  }
  for (const [cle, paires] of Object.entries(M.relations)) {
    for (const [a, b] of paires) {
      if (!vus.has(a)) p.push(`La relation « ${cle} » part d'un monde inconnu : ${a}.`);
      if (!vus.has(b)) p.push(`La relation « ${cle} » arrive à un monde inconnu : ${b}.`);
    }
  }
  for (const [nom, ms] of Object.entries(M.valuation)) {
    for (const w of ms) if (!vus.has(w)) p.push(`La variable ${nom} est déclarée vraie en un monde inconnu : ${w}.`);
  }
  for (const [w, couches] of Object.entries(M.spheres ?? {})) {
    if (!vus.has(w)) p.push(`Des sphères sont données pour un monde inconnu : ${w}.`);
    for (const c of couches) for (const v of c) if (!vus.has(v)) p.push(`Une sphère de ${w} contient un monde inconnu : ${v}.`);
  }
  return p;
}

/** Les sphères de chaque monde sont-elles centrées (le monde seul dans la couche la plus proche) ? */
export function spheresCentrees(M: ModeleKripke): boolean {
  if (!M.spheres) return false;
  return M.mondes.every((w) => {
    const c = M.spheres?.[w]?.[0];
    return !!c && c.length === 1 && c[0] === w;
  });
}

/** Le sous-modèle formé des mondes donnés (relations, valuation et sphères restreintes). */
export function restreindreModele(M: ModeleKripke, gardes: Iterable<string>): ModeleKripke {
  const g = new Set(gardes);
  const mondes = M.mondes.filter((w) => g.has(w));
  const relations: Record<string, [string, string][]> = {};
  for (const [cle, paires] of Object.entries(M.relations)) relations[cle] = paires.filter(([a, b]) => g.has(a) && g.has(b)).map(([a, b]) => [a, b]);
  const valuation: Record<string, string[]> = {};
  for (const [nom, ms] of Object.entries(M.valuation)) valuation[nom] = ms.filter((w) => g.has(w));
  const sortie: ModeleKripke = { mondes, relations, valuation };
  if (M.spheres) {
    sortie.spheres = {};
    for (const [w, couches] of Object.entries(M.spheres)) if (g.has(w)) sortie.spheres[w] = couches.map((c) => c.filter((v) => g.has(v)));
  }
  return sortie;
}

/** Le modèle après l'annonce publique de φ : on ne garde que les mondes où φ est vraie. */
export function apresAnnonce(M: ModeleKripke, phi: Formule): ModeleKripke {
  return restreindreModele(M, mondesOu(M, phi));
}

/* ============================================================
 * Évaluation
 * ============================================================ */

type Index = Map<string, Map<string, string[]>>;

type Contexte = {
  M: ModeleKripke;
  mondes: Set<string>;
  succ: Index;
  pred: Index;
  val: Map<string, Set<string>>;
};

function contexte(M: ModeleKripke): Contexte {
  return { M, mondes: new Set(M.mondes), succ: new Map(), pred: new Map(), val: new Map() };
}

function paires(M: ModeleKripke, cle: string): [string, string][] {
  return Object.hasOwn(M.relations, cle) ? M.relations[cle] : [];
}

function voisins(c: Contexte, cle: string, sens: "succ" | "pred", w: string): string[] {
  let tab = c[sens].get(cle);
  if (!tab) {
    tab = new Map();
    for (const [a, b] of paires(c.M, cle)) {
      const [d, e] = sens === "succ" ? [a, b] : [b, a];
      const l = tab.get(d);
      if (l) {
        if (!l.includes(e)) l.push(e);
      } else tab.set(d, [e]);
    }
    c[sens].set(cle, tab);
  }
  return tab.get(w) ?? [];
}

/** La clé de la relation d'un agent : « K:a » (ou « a » à défaut) pour le savoir, « B:a » (ou « a ») pour la croyance. */
export function cleAgent(M: ModeleKripke, genre: "K" | "B", agent: string): string {
  const c = `${genre}:${agent}`;
  if (Object.hasOwn(M.relations, c)) return c;
  if (Object.hasOwn(M.relations, agent)) return agent;
  return c;
}

function groupe(ag: string | undefined, op: string): string[] {
  const g = (ag ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (g.length === 0) throw new NoeudNonPris(`L'opérateur ${op} demande un agent ou un groupe d'agents.`);
  return g;
}

function valeurAtome(c: Contexte, nom: string): Set<string> {
  let s = c.val.get(nom);
  if (!s) {
    s = new Set(Object.hasOwn(c.M.valuation, nom) ? c.M.valuation[nom] : []);
    c.val.set(nom, s);
  }
  return s;
}

type Rel = Map<string, Set<string>>;

function relationProgramme(c: Contexte, p: Programme): Rel {
  const R: Rel = new Map();
  const ajouter = (a: string, b: string) => {
    const s = R.get(a);
    if (s) s.add(b);
    else R.set(a, new Set([b]));
  };
  switch (p.t) {
    case "pa":
      for (const [a, b] of paires(c.M, p.nom)) ajouter(a, b);
      return R;
    case "choix": {
      for (const r of [relationProgramme(c, p.g), relationProgramme(c, p.d)]) for (const [a, bs] of r) for (const b of bs) ajouter(a, b);
      return R;
    }
    case "seq": {
      const g = relationProgramme(c, p.g);
      const d = relationProgramme(c, p.d);
      for (const [a, bs] of g) for (const b of bs) for (const e of d.get(b) ?? []) ajouter(a, e);
      return R;
    }
    case "test":
      for (const w of c.M.mondes) if (evaluer(c, w, p.f)) ajouter(w, w);
      return R;
    case "etoile": {
      const r = relationProgramme(c, p.p);
      for (const w of c.M.mondes) {
        const vus = new Set([w]);
        const pile = [w];
        while (pile.length) {
          const x = pile.pop() as string;
          for (const y of r.get(x) ?? []) if (!vus.has(y)) {
            vus.add(y);
            pile.push(y);
          }
        }
        for (const y of vus) ajouter(w, y);
      }
      return R;
    }
  }
}

/** Les mondes atteints depuis w par au moins un pas de l'union des relations données. */
function atteints(c: Contexte, w: string, cles: string[]): string[] {
  const vus = new Set<string>();
  const pile = [w];
  while (pile.length) {
    const x = pile.pop() as string;
    for (const cle of cles) for (const y of voisins(c, cle, "succ", x)) if (!vus.has(y)) {
      vus.add(y);
      pile.push(y);
    }
  }
  return [...vus];
}

function evaluer(c: Contexte, w: string, f: Formule): boolean {
  const tous = (vs: string[], g: Formule) => vs.every((v) => evaluer(c, v, g));
  const un = (vs: string[], g: Formule) => vs.some((v) => evaluer(c, v, g));
  switch (f.t) {
    case "atome":
      return valeurAtome(c, f.nom).has(w);
    case "vrai":
      return true;
    case "faux":
      return false;
    case "un": {
      const sous = f.f;
      switch (f.op) {
        case "non":
          return !evaluer(c, w, sous);
        case "nec":
        case "O":
        case "G":
          return tous(voisins(c, "", "succ", w), sous);
        case "pos":
        case "Pe":
        case "F":
          return un(voisins(c, "", "succ", w), sous);
        case "I":
          return voisins(c, "", "succ", w).every((v) => !evaluer(c, v, sous));
        case "H":
          return tous(voisins(c, "", "pred", w), sous);
        case "P":
          return un(voisins(c, "", "pred", w), sous);
        case "K":
        case "B": {
          const [a] = groupe(f.ag, f.op);
          return tous(voisins(c, cleAgent(c.M, f.op, a), "succ", w), sous);
        }
        case "E":
          return groupe(f.ag, f.op).every((a) => tous(voisins(c, cleAgent(c.M, "K", a), "succ", w), sous));
        case "C":
          return tous(atteints(c, w, groupe(f.ag, f.op).map((a) => cleAgent(c.M, "K", a))), sous);
        case "D": {
          const cles = groupe(f.ag, f.op).map((a) => cleAgent(c.M, "K", a));
          const communs = voisins(c, cles[0], "succ", w).filter((v) => cles.every((k) => voisins(c, k, "succ", w).includes(v)));
          return tous(communs, sous);
        }
        default:
          throw new NoeudNonPris(`L'opérateur ${f.op} (temps linéaire ou arborescent) n'a pas de sens dans un modèle de Kripke simple : il demande des chemins ou des traces.`);
      }
    }
    case "bin": {
      if (f.op === "strict") return voisins(c, "", "succ", w).every((v) => !evaluer(c, v, f.g) || evaluer(c, v, f.d));
      if (f.op === "cf" || f.op === "cfp") return contrefactuel(c, w, f.op === "cf", f.g, f.d);
      const t = TABLES_BINAIRES[f.op as OpBinaire];
      if (!t) throw new NoeudNonPris(`Le connecteur ${f.op} n'est pas pris en charge par la sémantique de Kripke.`);
      return t(evaluer(c, w, f.g), evaluer(c, w, f.d));
    }
    case "prog": {
      const R = relationProgramme(c, f.p);
      const suivants = [...(R.get(w) ?? [])];
      return f.boite ? tous(suivants, f.f) : un(suivants, f.f);
    }
    case "annonce": {
      if (!evaluer(c, w, f.a)) return f.boite;
      const M2 = apresAnnonce(c.M, f.a);
      return evaluer(contexte(M2), w, f.f);
    }
    case "meta":
      throw new NoeudNonPris(`La métavariable ${f.nom} n'a pas de valeur dans un modèle : remplace-la par une formule.`);
    case "pred":
    case "egal":
      throw new NoeudNonPris("Les prédicats et l'égalité relèvent du premier ordre : un modèle de Kripke propositionnel ne les interprète pas.");
    case "quant":
      throw new NoeudNonPris("Les quantificateurs ne sont pas pris en charge : cette sémantique de Kripke est propositionnelle.");
  }
}

function contrefactuel(c: Contexte, w: string, necessaire: boolean, A: Formule, B: Formule): boolean {
  const couches = c.M.spheres && Object.hasOwn(c.M.spheres, w) ? c.M.spheres[w] : undefined;
  if (!couches) throw new ModeleInvalide(`Le modèle ne donne pas de sphères au monde ${w} : impossible de lire un conditionnel contrefactuel.`);
  for (const couche of couches) {
    const mondesA = couche.filter((v) => evaluer(c, v, A));
    if (mondesA.length === 0) continue;
    return necessaire ? mondesA.every((v) => evaluer(c, v, B)) : mondesA.some((v) => evaluer(c, v, B));
  }
  // Aucun monde-A dans aucune sphère : A □→ B est vrai à vide, A ◇→ B est faux.
  return necessaire;
}

/** φ est-elle vraie au monde donné du modèle ? */
export function vraiEn(M: ModeleKripke, monde: string, phi: Formule): boolean {
  if (!M.mondes.includes(monde)) throw new ModeleInvalide(`Le monde ${monde} n'existe pas dans ce modèle.`);
  return evaluer(contexte(M), monde, phi);
}

/** L'ensemble des mondes où φ est vraie, dans l'ordre naturel des noms. */
export function mondesOu(M: ModeleKripke, phi: Formule): string[] {
  const c = contexte(M);
  return M.mondes.filter((w) => evaluer(c, w, phi)).sort(comparerNoms);
}

/** φ est-elle vraie dans tous les mondes du modèle ? */
export function vraiPartout(M: ModeleKripke, phi: Formule): boolean {
  return mondesOu(M, phi).length === M.mondes.length;
}

/* ============================================================
 * Propriétés de cadres
 * ============================================================ */

export type ProprieteCadre =
  | "reflexif"
  | "symetrique"
  | "transitif"
  | "seriel"
  | "euclidien"
  | "partiellement-fonctionnel"
  | "dense"
  | "convergent"
  | "equivalence";

export const NOMS_PROPRIETES: Record<ProprieteCadre, string> = {
  reflexif: "réflexive",
  symetrique: "symétrique",
  transitif: "transitive",
  seriel: "sérielle",
  euclidien: "euclidienne",
  "partiellement-fonctionnel": "partiellement fonctionnelle",
  dense: "dense",
  convergent: "convergente (confluente)",
  equivalence: "une relation d'équivalence",
};

export type ResultatPropriete = {
  propriete: ProprieteCadre;
  tient: boolean;
  /** Les mondes qui violent la propriété (vide si elle tient). */
  temoin: string[];
  /** Une phrase pour l'élève. */
  explication: string;
};

/** Vérifie une propriété de la relation d'indice `cle` (par défaut la relation ""), avec un témoin si elle échoue. */
export function verifierPropriete(M: ModeleKripke, propriete: ProprieteCadre, cle = ""): ResultatPropriete {
  const succ = new Map<string, Set<string>>();
  for (const w of M.mondes) succ.set(w, new Set());
  for (const [a, b] of paires(M, cle)) succ.get(a)?.add(b);
  const R = (a: string, b: string) => succ.get(a)?.has(b) ?? false;
  const S = (w: string) => [...(succ.get(w) ?? [])];
  const nom = cle === "" ? "La relation" : `La relation « ${cle} »`;
  const ok = (): ResultatPropriete => ({ propriete, tient: true, temoin: [], explication: `${nom} est ${NOMS_PROPRIETES[propriete]}.` });
  const ko = (temoin: string[], pourquoi: string): ResultatPropriete => ({ propriete, tient: false, temoin, explication: `${nom} n'est pas ${NOMS_PROPRIETES[propriete]} : ${pourquoi}` });
  switch (propriete) {
    case "reflexif": {
      const w = M.mondes.find((x) => !R(x, x));
      return w === undefined ? ok() : ko([w], `le monde ${w} ne se voit pas lui-même.`);
    }
    case "symetrique": {
      for (const w of M.mondes) for (const v of S(w)) if (!R(v, w)) return ko([w, v], `${w} voit ${v}, mais ${v} ne voit pas ${w}.`);
      return ok();
    }
    case "transitif": {
      for (const w of M.mondes) for (const v of S(w)) for (const u of S(v)) if (!R(w, u)) return ko([w, v, u], `${w} voit ${v} et ${v} voit ${u}, mais ${w} ne voit pas ${u}.`);
      return ok();
    }
    case "seriel": {
      const w = M.mondes.find((x) => S(x).length === 0);
      return w === undefined ? ok() : ko([w], `le monde ${w} ne voit aucun monde (c'est une impasse).`);
    }
    case "euclidien": {
      for (const w of M.mondes) for (const v of S(w)) for (const u of S(w)) if (!R(v, u)) return ko([w, v, u], `${w} voit ${v} et ${u}, mais ${v} ne voit pas ${u}.`);
      return ok();
    }
    case "partiellement-fonctionnel": {
      for (const w of M.mondes) {
        const s = S(w);
        if (s.length > 1) return ko([w, s[0], s[1]], `${w} voit deux mondes différents, ${s[0]} et ${s[1]}.`);
      }
      return ok();
    }
    case "dense": {
      for (const w of M.mondes) for (const v of S(w)) if (!S(w).some((u) => R(u, v))) return ko([w, v], `${w} voit ${v}, mais aucun monde ne s'intercale entre ${w} et ${v}.`);
      return ok();
    }
    case "convergent": {
      for (const w of M.mondes) for (const v of S(w)) for (const u of S(w)) if (!M.mondes.some((z) => R(v, z) && R(u, z))) return ko([w, v, u], `${w} voit ${v} et ${u}, mais ${v} et ${u} n'ont aucun successeur commun.`);
      return ok();
    }
    case "equivalence": {
      for (const p of ["reflexif", "symetrique", "transitif"] as const) {
        const r = verifierPropriete(M, p, cle);
        if (!r.tient) return { propriete, tient: false, temoin: r.temoin, explication: `${nom} n'est pas une relation d'équivalence : ${r.explication.replace(/^La relation( « [^»]* »)? n'est pas /, "elle n'est pas ")}` };
      }
      return ok();
    }
  }
}

export const PROPRIETES_CADRE: ProprieteCadre[] = ["reflexif", "symetrique", "transitif", "seriel", "euclidien", "partiellement-fonctionnel", "dense", "convergent", "equivalence"];

/** Toutes les propriétés, chacune avec son témoin quand elle échoue. */
export function proprietesDuCadre(M: ModeleKripke, cle = ""): ResultatPropriete[] {
  return PROPRIETES_CADRE.map((p) => verifierPropriete(M, p, cle));
}

/* ============================================================
 * Systèmes
 * ============================================================ */

export type SystemeModal = "K" | "D" | "T" | "B" | "K4" | "K5" | "KD" | "KD45" | "S4" | "S5" | "Kt" | "Kt4";

export const SYSTEMES_MODAUX: Record<SystemeModal, { nom: string; axiomes: string[]; proprietes: ProprieteCadre[]; description: string }> = {
  K: { nom: "K", axiomes: ["K"], proprietes: [], description: "Le système minimal : aucune condition sur la relation d'accessibilité." },
  D: { nom: "D", axiomes: ["K", "D"], proprietes: ["seriel"], description: "Relation sérielle : tout monde en voit au moins un (D : □p → ◇p)." },
  KD: { nom: "KD", axiomes: ["K", "D"], proprietes: ["seriel"], description: "Le système déontique standard (identique à D) : relation sérielle." },
  T: { nom: "T", axiomes: ["K", "T"], proprietes: ["reflexif"], description: "Relation réflexive (T : □p → p)." },
  B: { nom: "B", axiomes: ["K", "T", "B"], proprietes: ["reflexif", "symetrique"], description: "Relation réflexive et symétrique (B : p → □◇p)." },
  K4: { nom: "K4", axiomes: ["K", "4"], proprietes: ["transitif"], description: "Relation transitive (4 : □p → □□p)." },
  K5: { nom: "K5", axiomes: ["K", "5"], proprietes: ["euclidien"], description: "Relation euclidienne (5 : ◇p → □◇p)." },
  KD45: { nom: "KD45", axiomes: ["K", "D", "4", "5"], proprietes: ["seriel", "transitif", "euclidien"], description: "Le système de la croyance : sérielle, transitive et euclidienne." },
  S4: { nom: "S4", axiomes: ["K", "T", "4"], proprietes: ["reflexif", "transitif"], description: "Relation réflexive et transitive (un préordre)." },
  S5: { nom: "S5", axiomes: ["K", "T", "5"], proprietes: ["equivalence"], description: "Relation d'équivalence : le système du savoir." },
  Kt: { nom: "Kt", axiomes: ["K", "Kt"], proprietes: [], description: "Logique temporelle minimale de Prior (G F H P) : aucune condition sur la relation d'antériorité ; H et P lisent sa converse." },
  Kt4: { nom: "Kt4", axiomes: ["K", "Kt", "4"], proprietes: ["transitif"], description: "Logique temporelle de Prior sur un temps transitif : la relation d'antériorité est transitive (G p → G G p, H p → H H p)." },
};

export const SYSTEMES_ORDONNES: SystemeModal[] = ["K", "D", "T", "B", "K4", "K5", "KD", "KD45", "S4", "S5"];

/** Le modèle a-t-il, pour la relation `cle`, un cadre de la classe du système ? */
export function cadreConvient(M: ModeleKripke, systeme: SystemeModal, cle = ""): boolean {
  return SYSTEMES_MODAUX[systeme].proprietes.every((p) => verifierPropriete(M, p, cle).tient);
}

/** Le même contrôle, avec les propriétés qui manquent et leurs témoins (pour expliquer à l'élève). */
export function diagnosticCadre(M: ModeleKripke, systeme: SystemeModal, cle = ""): { convient: boolean; violations: ResultatPropriete[] } {
  const violations = SYSTEMES_MODAUX[systeme].proprietes.map((p) => verifierPropriete(M, p, cle)).filter((r) => !r.tient);
  return { convient: violations.length === 0, violations };
}

/* ============================================================
 * Décision : logique modale propositionnelle mono-modale
 * ============================================================ */

export type ContreModele = { modele: ModeleKripke; monde: string };

export type Verdict = {
  verdict: "valide" | "non-valide" | "inconnu";
  contreModele?: ContreModele;
  /** Pourquoi le verdict est « inconnu » (ou comment il a été obtenu). */
  raison?: string;
};

/* --- Le cœur : atomes, ⊤, ⊥, ¬, connecteurs binaires, et □ --- */

type Coeur =
  | { k: "a"; nom: string }
  | { k: "v" }
  | { k: "f" }
  | { k: "non"; f: Coeur }
  | { k: "bin"; op: OpBinaire; g: Coeur; d: Coeur }
  | { k: "box"; f: Coeur };

function versCoeur(f: Formule): Coeur {
  switch (f.t) {
    case "atome":
      return { k: "a", nom: f.nom };
    case "vrai":
      return { k: "v" };
    case "faux":
      return { k: "f" };
    case "un": {
      const s = versCoeur(f.f);
      switch (f.op) {
        case "non":
          return { k: "non", f: s };
        case "nec":
        case "O":
          return { k: "box", f: s };
        case "pos":
        case "Pe":
          return { k: "non", f: { k: "box", f: { k: "non", f: s } } };
        case "I":
          return { k: "box", f: { k: "non", f: s } };
        default:
          throw new NoeudNonPris(`L'opérateur ${f.op} n'est pas de la logique modale mono-modale (□, ◇, O, P, F).`);
      }
    }
    case "bin": {
      const g = versCoeur(f.g);
      const d = versCoeur(f.d);
      if (f.op === "strict") return { k: "box", f: { k: "bin", op: "imp", g, d } };
      if (!TABLES_BINAIRES[f.op as OpBinaire]) throw new NoeudNonPris(`Le connecteur ${f.op} n'est pas pris en charge par la décision modale.`);
      return { k: "bin", op: f.op, g, d };
    }
    default:
      throw new NoeudNonPris("Cette formule sort de la logique modale propositionnelle mono-modale (métavariable, quantificateur, agent, programme ou annonce).");
  }
}

function cleCoeur(c: Coeur): string {
  switch (c.k) {
    case "a":
      return `a:${c.nom}`;
    case "v":
      return "T";
    case "f":
      return "F";
    case "non":
      return `~(${cleCoeur(c.f)})`;
    case "box":
      return `[](${cleCoeur(c.f)})`;
    case "bin":
      return `(${cleCoeur(c.g)}${c.op}${cleCoeur(c.d)})`;
  }
}

type Compile = {
  atomes: string[];
  n: number;
  m: number;
  /** Pour chaque boîte □χ (indice i, bit n+i dans un type) : la fonction qui évalue χ sur un type. */
  args: ((x: number) => boolean)[];
  cible: (x: number) => boolean;
};

/** Un « type » est un entier : les n premiers bits donnent les atomes, les m suivants la vérité de chaque boîte. */
function compiler(c: Coeur): Compile {
  const noms = new Set<string>();
  const boites = new Map<string, Coeur>();
  const parcourir = (x: Coeur) => {
    switch (x.k) {
      case "a":
        noms.add(x.nom);
        break;
      case "non":
        parcourir(x.f);
        break;
      case "bin":
        parcourir(x.g);
        parcourir(x.d);
        break;
      case "box":
        parcourir(x.f);
        if (!boites.has(cleCoeur(x))) boites.set(cleCoeur(x), x);
        break;
      default:
    }
  };
  parcourir(c);
  const liste = [...noms].sort(comparerNoms);
  const cles = [...boites.keys()];
  const n = liste.length;
  const m = cles.length;
  const fn = (x: Coeur): ((t: number) => boolean) => {
    switch (x.k) {
      case "a": {
        const i = liste.indexOf(x.nom);
        return (t) => ((t >> i) & 1) === 1;
      }
      case "v":
        return () => true;
      case "f":
        return () => false;
      case "non": {
        const g = fn(x.f);
        return (t) => !g(t);
      }
      case "bin": {
        const g = fn(x.g);
        const d = fn(x.d);
        const table = TABLES_BINAIRES[x.op] as (a: boolean, b: boolean) => boolean;
        return (t) => table(g(t), d(t));
      }
      case "box": {
        const j = n + cles.indexOf(cleCoeur(x));
        return (t) => ((t >> j) & 1) === 1;
      }
    }
  };
  const args = cles.map((k) => fn((boites.get(k) as Extract<Coeur, { k: "box" }>).f));
  return { atomes: liste, n, m, args, cible: fn(c) };
}

type Sat = { sat: true; contreModele: ContreModele } | { sat: false } | { inconnu: string };

const LIMITE_BITS = 12;
const LIMITE_OPERATIONS = 4_000_000;

function modeleDepuis(cp: Compile, mondes: { atomes: number }[], paires: [number, number][]): ModeleKripke {
  const noms = mondes.map((_, i) => `w${i + 1}`);
  const valuation: Record<string, string[]> = {};
  cp.atomes.forEach((a, i) => {
    valuation[a] = mondes.flatMap((m, j) => (((m.atomes >> i) & 1) === 1 ? [noms[j]] : []));
  });
  return { mondes: noms, relations: { "": paires.map(([a, b]) => [noms[a], noms[b]] as [string, string]) }, valuation };
}

/** Familles K, D, T, B, K4, S4 : élimination de types sur la clôture des sous-formules (filtration). */
function satFamilleK(cp: Compile, systeme: SystemeModal): Sat {
  const { n, m } = cp;
  const full = (1 << m) - 1;
  const locale = systeme === "T" || systeme === "B" || systeme === "S4";
  const quatre = systeme === "K4" || systeme === "S4";
  const sym = systeme === "B";
  const serie = systeme === "D" || systeme === "KD";
  const types: number[] = [];
  const P: number[] = [];
  const Q: number[] = [];
  for (let x = 0; x < 1 << (n + m); x++) {
    const p = x >> n;
    let q = 0;
    for (let i = 0; i < m; i++) if (cp.args[i](x)) q |= 1 << i;
    if (locale && (p & ~q & full) !== 0) continue;
    types.push(x);
    P.push(p);
    Q.push(q);
  }
  const Qr = quatre ? Q.map((q, i) => q & P[i]) : Q;
  const T = types.length;
  const R = (a: number, b: number) => (P[a] & ~Qr[b] & full) === 0 && (!sym || (P[b] & ~Q[a] & full) === 0);
  const vivant = new Uint8Array(T).fill(1);
  let ops = 0;
  let change = true;
  while (change) {
    change = false;
    for (let a = 0; a < T; a++) {
      if (!vivant[a]) continue;
      const besoin = ~P[a] & full;
      let trouve = 0;
      let vu = false;
      for (let b = 0; b < T; b++) {
        if (!vivant[b] || !R(a, b)) continue;
        vu = true;
        trouve |= ~Q[b] & besoin;
        if (trouve === besoin && (vu || !serie)) break;
      }
      ops += T;
      if (ops > LIMITE_OPERATIONS * 10) return { inconnu: "Budget de calcul épuisé." };
      if (trouve !== besoin || (serie && !vu)) {
        vivant[a] = 0;
        change = true;
      }
    }
  }
  const racine = types.findIndex((x, i) => vivant[i] && cp.cible(x));
  if (racine < 0) return { sat: false };
  // Le modèle : les types vivants atteignables depuis la racine.
  const ordre = [racine];
  const index = new Map<number, number>([[racine, 0]]);
  const aretes: [number, number][] = [];
  for (let i = 0; i < ordre.length; i++) {
    for (let b = 0; b < T; b++) {
      if (!vivant[b] || !R(ordre[i], b)) continue;
      if (!index.has(b)) {
        index.set(b, ordre.length);
        ordre.push(b);
      }
      aretes.push([i, index.get(b) as number]);
    }
  }
  const modele = modeleDepuis(cp, ordre.map((t) => ({ atomes: types[t] & ((1 << n) - 1) })), aretes);
  return { sat: true, contreModele: { modele, monde: "w1" } };
}

type Amas = { av: number }[];

/** Familles S5, KD45, K5 : modèles en « amas » (grappe de mondes qui se voient tous), construits par énumération. */
function satAmas(cp: Compile, systeme: "S5" | "KD45" | "K5"): Sat {
  const { n, m } = cp;
  const NA = 1 << n;
  const NB = 1 << m;
  const nombre = systeme === "K5" ? NA * NB * NB : NA * NB;
  if (nombre > LIMITE_OPERATIONS) return { inconnu: "Budget de calcul épuisé." };
  const tousAV = Array.from({ length: NA }, (_, i) => i);
  /** Les valuations d'atomes qui respectent les boîtes vraies de Bv (leurs arguments y sont vrais). */
  const admis = (Bv: number, parmi: number[]) => parmi.filter((av) => {
    const x = av | (Bv << n);
    for (let i = 0; i < m; i++) if (((Bv >> i) & 1) === 1 && !cp.args[i](x)) return false;
    return true;
  });
  /** Pour chaque boîte fausse de Bv, un monde de `parmi` où son argument est faux (ou null si l'un manque). */
  const temoins = (Bv: number, parmi: number[]): number[] | null => {
    const sortie: number[] = [];
    for (let i = 0; i < m; i++) {
      if (((Bv >> i) & 1) === 1) continue;
      const t = parmi.find((av) => !cp.args[i](av | (Bv << n)));
      if (t === undefined) return null;
      sortie.push(t);
    }
    return sortie;
  };
  const unique = (xs: number[]) => [...new Set(xs)];
  const toutes = (k: number): [number, number][] => Array.from({ length: k * k }, (_, i) => [Math.floor(i / k), i % k] as [number, number]);
  const nonVide = (xs: number[], parmi: number[]) => (xs.length ? xs : [parmi[0]]);

  if (systeme === "S5") {
    for (let Bv = 0; Bv < NB; Bv++) {
      const C = admis(Bv, tousAV);
      const tm = temoins(Bv, C);
      if (!tm) continue;
      const racine = C.find((av) => cp.cible(av | (Bv << n)));
      if (racine === undefined) continue;
      const monde = unique([racine, ...tm]);
      return { sat: true, contreModele: { modele: modeleDepuis(cp, monde.map((av) => ({ atomes: av })), toutes(monde.length)), monde: "w1" } };
    }
    return { sat: false };
  }
  if (systeme === "KD45") {
    for (let Bv = 0; Bv < NB; Bv++) {
      const C = admis(Bv, tousAV);
      if (C.length === 0) continue;
      const tm = temoins(Bv, C);
      if (!tm) continue;
      const racine = tousAV.find((av) => cp.cible(av | (Bv << n)));
      if (racine === undefined) continue;
      const amas: Amas = nonVide(unique(tm), C).map((av) => ({ av }));
      const mondes = [{ av: racine }, ...amas];
      const aretes: [number, number][] = [];
      for (let i = 1; i < mondes.length; i++) for (let j = 1; j < mondes.length; j++) aretes.push([i, j]);
      for (let j = 1; j < mondes.length; j++) aretes.push([0, j]);
      return { sat: true, contreModele: { modele: modeleDepuis(cp, mondes.map((x) => ({ atomes: x.av })), aretes), monde: "w1" } };
    }
    return { sat: false };
  }
  // K5 : soit la racine est une impasse (toutes les boîtes vraies), soit elle voit W1 ⊆ W2, W2 étant un amas.
  const toutesVraies = NB - 1;
  const racineImpasse = tousAV.find((av) => cp.cible(av | (toutesVraies << n)));
  if (racineImpasse !== undefined) return { sat: true, contreModele: { modele: modeleDepuis(cp, [{ atomes: racineImpasse }], []), monde: "w1" } };
  for (let B2 = 0; B2 < NB; B2++) {
    const C2 = admis(B2, tousAV);
    const tm2 = temoins(B2, C2);
    if (!tm2) continue;
    for (let B1 = 0; B1 < NB; B1++) {
      // W1 : les mondes de l'amas où les arguments des boîtes vraies de la racine sont vrais.
      const W1 = C2.filter((av) => {
        for (let i = 0; i < m; i++) if (((B1 >> i) & 1) === 1 && !cp.args[i](av | (B2 << n))) return false;
        return true;
      });
      if (W1.length === 0) continue;
      const tm1: number[] = [];
      let bon = true;
      for (let i = 0; i < m && bon; i++) {
        if (((B1 >> i) & 1) === 1) continue;
        const t = W1.find((av) => !cp.args[i](av | (B2 << n)));
        if (t === undefined) bon = false;
        else tm1.push(t);
      }
      if (!bon) continue;
      const racine = tousAV.find((av) => cp.cible(av | (B1 << n)));
      if (racine === undefined) continue;
      const w1 = nonVide(unique(tm1), W1);
      const amas = unique([...w1, ...tm2]);
      const mondes = [racine, ...amas];
      const aretes: [number, number][] = [];
      for (let i = 1; i < mondes.length; i++) for (let j = 1; j < mondes.length; j++) aretes.push([i, j]);
      for (const av of w1) aretes.push([0, 1 + amas.indexOf(av)]);
      return { sat: true, contreModele: { modele: modeleDepuis(cp, mondes.map((av) => ({ atomes: av })), aretes), monde: "w1" } };
    }
  }
  return { sat: false };
}

function satisfiable(c: Coeur, systeme: SystemeModal): Sat {
  const cp = compiler(c);
  if (cp.n + cp.m > LIMITE_BITS) return { inconnu: `La formule compte trop de variables et de sous-formules modales (${cp.n + cp.m} > ${LIMITE_BITS}) pour la méthode complète.` };
  if (systeme === "S5" || systeme === "KD45" || systeme === "K5") return satAmas(cp, systeme);
  return satFamilleK(cp, systeme);
}

/** Un contre-modèle est vérifié avant d'être rendu : bien formé, cadre de la classe du système, φ fausse au monde donné. */
export function contreModeleVerifie(phi: Formule, systeme: SystemeModal, cm: ContreModele): boolean {
  try {
    return problemesModele(cm.modele).length === 0 && cadreConvient(cm.modele, systeme) && !vraiEn(cm.modele, cm.monde, phi);
  } catch {
    return false;
  }
}

/**
 * φ est-elle valide dans le système (vraie en tout monde de tout modèle dont le cadre est de la classe du système) ?
 *
 * Méthode : d'abord une recherche directe de petit contre-modèle ; puis la décision complète, qui cherche un
 * modèle de ¬φ par élimination de types sur la clôture des sous-formules (filtration : tout modèle satisfaisant ¬φ
 * se projette sur un modèle fini dont les mondes sont les « types », chacun étiquetant atomes et boîtes) ;
 * pour S5, KD45 et K5 on construit directement les modèles en amas (un amas universel, plus une racine pour KD45 et K5),
 * seuls modèles à considérer. La procédure est correcte et complète et termine (nombre fini de types) ;
 * au-delà de 12 variables et boîtes elle renvoie « inconnu ». Tout contre-modèle rendu est vérifié par `vraiEn`.
 * Les opérateurs O, Pe, I sont lus comme □, ◇, □¬.
 */
export function valideModal(phi: Formule, systeme: SystemeModal): Verdict {
  let coeur: Coeur;
  try {
    coeur = versCoeur(phi);
  } catch (e) {
    return { verdict: "inconnu", raison: e instanceof Error ? e.message : String(e) };
  }
  const rapide = rechercherContreModele(phi, { tailleMax: 2, budget: 3000, systemes: { "": systeme }, aleatoire: false });
  if (rapide.contreModele && contreModeleVerifie(phi, systeme, rapide.contreModele)) return { verdict: "non-valide", contreModele: rapide.contreModele };
  const r = satisfiable({ k: "non", f: coeur }, systeme);
  if ("inconnu" in r) return { verdict: "inconnu", raison: r.inconnu };
  if (!r.sat) return { verdict: "valide" };
  if (!contreModeleVerifie(phi, systeme, r.contreModele)) return { verdict: "inconnu", raison: "Le contre-modèle construit n'a pas passé la vérification : verdict refusé par prudence." };
  return { verdict: "non-valide", contreModele: r.contreModele };
}

/** Conséquence locale : dans tout modèle du système et en tout monde, si les prémisses sont vraies, la conclusion l'est. */
export function consequenceModale(premisses: Formule[], conclusion: Formule, systeme: SystemeModal): Verdict {
  if (premisses.length === 0) return valideModal(conclusion, systeme);
  const conj = premisses.reduce((a, b) => et(a, b));
  return valideModal(imp(conj, conclusion), systeme);
}

/** Équivalence modale : a ↔ b valide dans le système. */
export function equivalentesModal(a: Formule, b: Formule, systeme: SystemeModal): Verdict {
  return valideModal({ t: "bin", op: "eq", g: a, d: b }, systeme);
}

/* ============================================================
 * Recherche bornée de contre-modèles (modal, multi-agent, PDL)
 * ============================================================ */

export type OptionsRecherche = {
  /** Nombre maximal de mondes (par défaut 3). */
  tailleMax?: number;
  /** Nombre maximal de modèles examinés (par défaut 50 000). */
  budget?: number;
  /** Le système (la classe de cadres) imposé à chaque relation, par clé ("" , "K:a", "B:a"…). */
  systemes?: Record<string, SystemeModal>;
  /** Compléter par un tirage au hasard (graine fixe) quand l'énumération complète dépasse le budget. Par défaut oui. */
  aleatoire?: boolean;
  graine?: number;
};

export type ResultatRecherche = {
  verdict: "non-valide" | "inconnu";
  contreModele?: ContreModele;
  modelesExamines: number;
  /** Vrai si tous les modèles de taille ≤ tailleMax ont été examinés (alors « inconnu » signifie : aucun contre-modèle de cette taille). */
  exhaustif: boolean;
  raison?: string;
};

/** Les variables propositionnelles et les clés de relations qu'emploie une formule. */
export function indicesDe(phi: Formule): { atomes: string[]; cles: string[]; contrefactuels: boolean } {
  const cles = new Set<string>();
  let cf = false;
  const prog = (p: Programme) => {
    switch (p.t) {
      case "pa":
        cles.add(p.nom);
        break;
      case "seq":
      case "choix":
        prog(p.g);
        prog(p.d);
        break;
      case "etoile":
        prog(p.p);
        break;
      case "test":
        visiter(p.f);
    }
  };
  const visiter = (f: Formule): void => {
    switch (f.t) {
      case "un":
        if (f.op === "K" || f.op === "B") cles.add(`${f.op}:${(f.ag ?? "").trim()}`);
        else if (f.op === "E" || f.op === "C" || f.op === "D") (f.ag ?? "").split(",").map((s) => s.trim()).filter(Boolean).forEach((a) => cles.add(`K:${a}`));
        else if (f.op !== "non") cles.add("");
        visiter(f.f);
        break;
      case "bin":
        if (f.op === "strict") cles.add("");
        if (f.op === "cf" || f.op === "cfp") cf = true;
        visiter(f.g);
        visiter(f.d);
        break;
      case "prog":
        prog(f.p);
        visiter(f.f);
        break;
      case "annonce":
        visiter(f.a);
        visiter(f.f);
        break;
      case "quant":
        visiter(f.f);
        break;
      default:
    }
  };
  visiter(phi);
  return { atomes: atomes(phi), cles: [...cles].sort(), contrefactuels: cf };
}

function graineAleatoire(a: number) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Cherche un modèle (de 1 à tailleMax mondes) où φ est fausse en un monde, dont chaque relation est de la classe
 * demandée. Énumère tous les modèles tant que le budget le permet, puis tire au hasard. Ne conclut jamais « valide ».
 * Tout contre-modèle rendu est vérifié par `vraiEn`.
 */
export function rechercherContreModele(phi: Formule, options: OptionsRecherche = {}): ResultatRecherche {
  const tailleMax = options.tailleMax ?? 3;
  const budget = options.budget ?? 50_000;
  const { atomes: as, cles, contrefactuels } = indicesDe(phi);
  if (contrefactuels) return { verdict: "inconnu", modelesExamines: 0, exhaustif: false, raison: "Les contrefactuels demandent des modèles à sphères : construis-les à la main." };
  const alea = graineAleatoire(options.graine ?? 12345);
  let examines = 0;
  let exhaustif = true;
  let trouve: ContreModele | undefined;
  const essayer = (M: ModeleKripke): boolean => {
    examines++;
    const c = contexte(M);
    for (const w of M.mondes) {
      let vrai: boolean;
      try {
        vrai = evaluer(c, w, phi);
      } catch {
        return false;
      }
      if (!vrai) {
        trouve = { modele: M, monde: w };
        return true;
      }
    }
    return false;
  };
  for (let k = 1; k <= tailleMax && !trouve; k++) {
    const noms = Array.from({ length: k }, (_, i) => `w${i + 1}`);
    const construire = (vmasks: number[], rmasks: number[]): ModeleKripke => {
      const valuation: Record<string, string[]> = {};
      as.forEach((a, i) => {
        valuation[a] = noms.filter((_, j) => ((vmasks[0] >> (i * k + j)) & 1) === 1);
      });
      const relations: Record<string, [string, string][]> = {};
      cles.forEach((cle, i) => {
        const l: [string, string][] = [];
        for (let a = 0; a < k; a++) for (let b = 0; b < k; b++) if (((rmasks[i] >> (a * k + b)) & 1) === 1) l.push([noms[a], noms[b]]);
        relations[cle] = l;
      });
      return { mondes: noms, relations, valuation };
    };
    const convient = (cle: string, mask: number): boolean => {
      const sys = options.systemes?.[cle];
      if (!sys) return true;
      const l: [string, string][] = [];
      for (let a = 0; a < k; a++) for (let b = 0; b < k; b++) if (((mask >> (a * k + b)) & 1) === 1) l.push([noms[a], noms[b]]);
      return cadreConvient({ mondes: noms, relations: { "": l }, valuation: {} }, sys, "");
    };
    const bitsV = as.length * k;
    const bitsR = k * k;
    const petit = k <= 3 && bitsV <= 24;
    let permis: number[][] = [];
    if (petit) permis = cles.map((cle) => Array.from({ length: 1 << bitsR }, (_, i) => i).filter((mk) => convient(cle, mk)));
    const total = petit ? permis.reduce((p, l) => p * l.length, 2 ** bitsV) : Infinity;
    if (total <= budget - examines) {
      const compteurs = cles.map(() => 0);
      for (let v = 0; v < 2 ** bitsV && !trouve; v++) {
        compteurs.fill(0);
        for (;;) {
          if (essayer(construire([v], compteurs.map((c, i) => permis[i][c])))) break;
          let i = 0;
          while (i < compteurs.length && ++compteurs[i] === permis[i].length) compteurs[i++] = 0;
          if (i === compteurs.length) break;
        }
      }
    } else {
      exhaustif = false;
      if (options.aleatoire === false) break;
      const essais = Math.max(0, Math.floor((budget - examines) / Math.max(1, tailleMax - k + 1)));
      for (let e = 0; e < essais && !trouve; e++) {
        const v = Math.floor(alea() * 2 ** Math.min(bitsV, 30));
        const rm: number[] = [];
        let bon = true;
        for (const cle of cles) {
          let mk = 0;
          let ok = false;
          for (let t = 0; t < 200 && !ok; t++) {
            mk = petit ? permis[cles.indexOf(cle)][Math.floor(alea() * permis[cles.indexOf(cle)].length)] : Math.floor(alea() * 2 ** Math.min(bitsR, 30));
            ok = petit || convient(cle, mk);
          }
          if (!ok) bon = false;
          rm.push(mk);
        }
        if (bon) essayer(construire([v], rm));
      }
    }
  }
  if (trouve) return { verdict: "non-valide", contreModele: trouve, modelesExamines: examines, exhaustif };
  return { verdict: "inconnu", modelesExamines: examines, exhaustif, raison: `Aucun contre-modèle de ${tailleMax} mondes au plus n'a été trouvé (${examines} modèles examinés${exhaustif ? ", tous" : ""}).` };
}

/* ============================================================
 * Affichage
 * ============================================================ */

/** Une description courte, en français, d'un modèle. */
export function decrireModele(M: ModeleKripke): string {
  const lignes: string[] = [];
  lignes.push(`Modèle à ${M.mondes.length} monde${M.mondes.length > 1 ? "s" : ""} : ${M.mondes.join(", ")}.`);
  const cles = Object.keys(M.relations).sort();
  for (const cle of cles) {
    const nom = cle === "" ? "Accessibilité" : cle.startsWith("K:") ? `Savoir de ${cle.slice(2)}` : cle.startsWith("B:") ? `Croyance de ${cle.slice(2)}` : `Relation « ${cle} »`;
    const l = M.relations[cle];
    lignes.push(`${nom} : ${l.length ? l.map(([a, b]) => `${a}→${b}`).join(", ") : "aucune flèche"}.`);
  }
  if (cles.length === 0) lignes.push("Aucune relation d'accessibilité.");
  const noms = Object.keys(M.valuation).sort(comparerNoms);
  if (noms.length) lignes.push(`Valuation : ${noms.map((a) => `${a} vraie en ${M.valuation[a].length ? M.valuation[a].join(", ") : "aucun monde"}`).join(" ; ")}.`);
  if (M.spheres) {
    for (const w of Object.keys(M.spheres)) lignes.push(`Sphères de ${w} (du plus proche au plus lointain) : ${M.spheres[w].map((c) => `{${c.join(", ")}}`).join(" ⊂ ")}.`);
  }
  return lignes.join(" ");
}

/** Les phrases qui expliquent à l'élève pourquoi le cadre n'est pas de la classe du système (vide s'il l'est). */
export function expliquerCadre(M: ModeleKripke, systeme: SystemeModal, cle = ""): string[] {
  return diagnosticCadre(M, systeme, cle).violations.map((v) => v.explication);
}
