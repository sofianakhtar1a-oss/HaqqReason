/*
 * La logique de la pertinence (relevant logic) : partage de variables, paradoxes de l'implication matérielle,
 * implications du premier degré (FDE), matrice de Sugihara RM3, modèles ternaires de Routley–Meyer, système de
 * Hilbert de R.
 *
 * Références : A. R. Anderson et N. D. Belnap, « Entailment : The Logic of Relevance and Necessity », vol. I (1975) ;
 * J. M. Dunn et G. Restall, « Relevance Logic », Handbook of Philosophical Logic (2002) ; G. Priest, « An Introduction
 * to Non-Classical Logic » (2e éd., 2008), chap. 4 (FDE) et 10 (logiques de la pertinence) ; R. Routley et
 * R. K. Meyer, « The Semantics of Entailment » (1973).
 */
import { type Formule, memeFormule } from "../syntaxe/ast";
import { analyser } from "../syntaxe/analyseur";
import { ecrire } from "../syntaxe/ecrire";
import { atomes, metavariables, sousFormules } from "../syntaxe/outils";
import { statut } from "./classique";
import { consequenceMatrice, MATRICES, type Matrice, tautologieMatrice, type ValuationMatrice } from "./matrices";

/* ---------- Partage de variables ---------- */

const varsDe = (f: Formule) => [...atomes(f), ...metavariables(f)];

export type PartageVariables = {
  /** La formule est-elle une implication φ → ψ (au sommet) ? */
  applicable: boolean;
  /** φ et ψ ont-elles une variable en commun ? (Vrai aussi quand la propriété ne s'applique pas.) */
  ok: boolean;
  gauche: string[];
  droite: string[];
  communes: string[];
};

/** La propriété de partage de variables pour φ → ψ : les deux côtés ont-ils au moins une variable commune ? */
export function partageVariables(f: Formule): PartageVariables {
  if (f.t !== "bin" || f.op !== "imp") return { applicable: false, ok: true, gauche: varsDe(f), droite: [], communes: [] };
  const gauche = varsDe(f.g);
  const droite = varsDe(f.d);
  const communes = gauche.filter((x) => droite.includes(x));
  return { applicable: true, ok: communes.length > 0, gauche, droite, communes };
}

/** Le partage de variables pour toutes les implications de la formule (y compris imbriquées). */
export function partageVariablesPartout(f: Formule): { toutes: boolean; implications: { formule: string; ok: boolean }[] } {
  const implications = sousFormules(f)
    .filter((g) => g.t === "bin" && g.op === "imp")
    .map((g) => ({ formule: ecrire(g), ok: partageVariables(g).ok }));
  return { toutes: implications.every((i) => i.ok), implications };
}

/* ---------- La matrice de Sugihara RM3 ---------- */

const RANG_RM3: Record<string, number> = { "+": 2, "0": 1, "-": 0 };
const DEPUIS_RANG = ["-", "0", "+"];

/**
 * RM3, la matrice de Sugihara à trois valeurs (+, 0, −), valeurs désignées + et 0. ¬ échange + et −, laisse 0 ;
 * ∧ = min, ∨ = max ; a → b = ¬a ∨ b si a ≤ b, ¬a ∧ b sinon. Tout théorème de R y est valide (R ⊆ RM) :
 * une formule non valide dans RM3 n'est donc pas un théorème de R.
 */
export const MATRICE_RM3: Matrice = (() => {
  const r = (s: string) => {
    if (!(s in RANG_RM3)) throw new Error(`La valeur « ${s} » n'appartient pas à RM3.`);
    return RANG_RM3[s];
  };
  const non = (a: string) => DEPUIS_RANG[2 - r(a)];
  const et = (a: string, b: string) => DEPUIS_RANG[Math.min(r(a), r(b))];
  const ou = (a: string, b: string) => DEPUIS_RANG[Math.max(r(a), r(b))];
  const imp = (a: string, b: string) => (r(a) <= r(b) ? ou(non(a), b) : et(non(a), b));
  return { id: "RM3", nom: "Sugihara RM3", valeurs: ["+", "0", "-"], designees: ["+", "0"], non, et, ou, imp };
})();

/** φ ∘ ψ est ¬(φ → ¬ψ) en R : on remplace la fusion pour calculer dans une matrice. */
export function sansFusion(f: Formule): Formule {
  switch (f.t) {
    case "un":
      return { ...f, f: sansFusion(f.f) };
    case "bin": {
      const g = sansFusion(f.g);
      const d = sansFusion(f.d);
      if (f.op === "fusion") return { t: "un", op: "non", f: { t: "bin", op: "imp", g, d: { t: "un", op: "non", f: d } } };
      return { ...f, g, d };
    }
    default:
      return f;
  }
}

export type RefutationR = {
  /** Vrai : la formule n'est certainement pas un théorème de R. Faux : on ne peut pas conclure (ce n'est pas une preuve). */
  refutee: boolean;
  par?: "partage de variables" | "matrice RM3";
  contreExemple?: ValuationMatrice;
  explication: string;
};

/** Tente de montrer que φ n'est pas un théorème de R : par le partage de variables (Belnap), puis par RM3. Sans verdict positif possible. */
export function refuterTheoremeDeR(f: Formule): RefutationR {
  if (sousFormules(f).some((g) => g.t === "vrai" || g.t === "faux" || (g.t !== "atome" && g.t !== "meta" && g.t !== "un" && g.t !== "bin"))) {
    throw new Error("La logique R de ce module n'a ni constantes ⊤, ⊥ ni quantificateurs ni opérateurs modaux.");
  }
  const p = partageVariables(f);
  if (p.applicable && !p.ok) {
    return { refutee: true, par: "partage de variables", explication: "Les deux côtés de l'implication n'ont aucune variable en commun : or tout théorème de R de la forme A → B partage une variable (Belnap, 1960)." };
  }
  const r = tautologieMatrice(sansFusion(f), MATRICE_RM3);
  if (!r.valide) return { refutee: true, par: "matrice RM3", contreExemple: r.contreExemple, explication: "La formule prend une valeur non désignée dans la matrice de Sugihara RM3, où tous les théorèmes de R sont désignés." };
  return { refutee: false, explication: "Ni le partage de variables ni RM3 ne la réfutent : cela ne prouve pas que c'est un théorème de R." };
}

/* ---------- Paradoxes de l'implication matérielle ---------- */

export type Paradoxe = { id: string; nom: string; formule: string; commentaire: string };

/** Des formules classiquement valides que la logique de la pertinence rejette. */
export const PARADOXES: Paradoxe[] = [
  { id: "affirmation-consequent", nom: "Affirmation du conséquent", formule: "p → (q → p)", commentaire: "Une vérité est impliquée par n'importe quoi." },
  { id: "negation-antecedent", nom: "Négation de l'antécédent", formule: "¬p → (p → q)", commentaire: "Le faux implique n'importe quoi." },
  { id: "explosion", nom: "Explosion (ex contradictione quodlibet)", formule: "(p ∧ ¬p) → q", commentaire: "Une contradiction implique tout." },
  { id: "tiers-exclu-consequent", nom: "Tiers exclu en conséquent", formule: "p → (q ∨ ¬q)", commentaire: "Une tautologie est impliquée par n'importe quoi." },
  { id: "verite-consequent", nom: "Vérité triviale en conséquent", formule: "p → (q → q)", commentaire: "Idem avec q → q." },
  { id: "implication-niee", nom: "Implication niée", formule: "¬(p → q) → p", commentaire: "Si p ne suffit pas pour q, alors p." },
  { id: "explosion-implication", nom: "Implication d'une vérité niée", formule: "¬p → (p → ¬q)", commentaire: "Variante de la négation de l'antécédent." },
  { id: "linearite", nom: "Linéarité (p → q) ∨ (q → p)", formule: "(p → q) ∨ (q → p)", commentaire: "Valide dans RM (R-mingle), non dans R : voir Anderson–Belnap." },
];

export type VerificationParadoxe = {
  id: string;
  nom: string;
  formule: string;
  /** Vraie dans toutes les lignes de la table classique (→ matériel) ? */
  classiquementValide: boolean;
  /** L'implication principale partage-t-elle une variable ? */
  partage: boolean;
  refutation: RefutationR;
};

export function verifierParadoxe(source: string): VerificationParadoxe {
  const r = analyser(source, "pertinence");
  if (!r.ok) throw new Error(r.erreur.message);
  const f = r.valeur;
  return {
    id: source,
    nom: source,
    formule: ecrire(f),
    classiquementValide: statut(sansFusion(f)).statut === "tautologie",
    partage: partageVariables(f).ok,
    refutation: refuterTheoremeDeR(f),
  };
}

/** Vérifie chaque paradoxe : classiquement valide, mais refuté dans R (par partage de variables, par RM3, ou « non concluant »). */
export function verifierParadoxes(): VerificationParadoxe[] {
  return PARADOXES.map((p) => ({ ...verifierParadoxe(p.formule), id: p.id, nom: p.nom }));
}

/* ---------- Implications du premier degré (FDE) ---------- */

export type JugementPremierDegre = {
  /** A → B est-elle valide dans FDE ? (Décidé par la matrice à quatre valeurs.) */
  valide: boolean;
  /** Le même verdict par le critère de Anderson–Belnap (partage d'un littéral entre chaque disjoint de A et chaque conjoint de B). */
  critere: boolean;
  contreExemple?: ValuationMatrice;
  explication: string;
};

const sansFleche = (f: Formule): boolean => sousFormules(f).every((g) => g.t === "atome" || g.t === "meta" || (g.t === "un" && g.op === "non") || (g.t === "bin" && (g.op === "et" || g.op === "ou")));

function produit(L: string[][], R: string[][]): string[][] {
  const sortie: string[][] = [];
  for (const x of L) for (const y of R) sortie.push([...new Set([...x, ...y])].sort());
  return sortie;
}

/** La forme normale disjonctive (« dnf ») ou conjonctive (« cnf ») sans aucune simplification : une liste d'ensembles de littéraux. */
function formeNormale(f: Formule, mode: "dnf" | "cnf", nie = false): string[][] {
  switch (f.t) {
    case "atome":
    case "meta":
      return [[nie ? `¬${f.nom}` : f.nom]];
    case "un":
      return formeNormale(f.f, mode, !nie);
    case "bin": {
      const L = formeNormale(f.g, mode, nie);
      const R = formeNormale(f.d, mode, nie);
      const effectif = (f.op === "et") !== nie ? "et" : "ou";
      const concatener = (mode === "dnf" && effectif === "ou") || (mode === "cnf" && effectif === "et");
      return concatener ? [...L, ...R] : produit(L, R);
    }
    default:
      throw new Error("Formule hors du premier degré.");
  }
}

/** Le critère syntaxique : pour chaque disjoint C de la FND de A et chaque conjoint D de la FNC de B, C et D partagent un littéral. */
function critereAnderson(a: Formule, b: Formule): { ok: boolean; echec?: [string[], string[]] } {
  for (const c of formeNormale(a, "dnf")) for (const d of formeNormale(b, "cnf")) if (!c.some((l) => d.includes(l))) return { ok: false, echec: [c, d] };
  return { ok: true };
}

const texteLitteraux = (ls: string[]) => `{${ls.join(", ")}}`;

/**
 * A → B où A et B n'ont pas de → : valide dans FDE ssi toute valuation à quatre valeurs (V, B, N, F) qui désigne A
 * (V ou B) désigne B ; de façon équivalente (Anderson–Belnap) ssi chaque disjoint de la forme normale disjonctive de A
 * et chaque conjoint de la forme normale conjonctive de B ont un littéral commun (les formes sont prises sans simplifier
 * p ∧ ¬p ni p ∨ ¬p). Exemples : p ∧ q → p valide ; p ∧ ¬p → q et p → q ∨ ¬q non valides ; (p ∨ q) ∧ ¬p → q non valide
 * (le syllogisme disjonctif échoue).
 */
export function implicationPremierDegre(a: Formule, b: Formule): JugementPremierDegre {
  if (!sansFleche(a) || !sansFleche(b)) throw new Error("Ce n'est pas une implication du premier degré : A et B ne doivent contenir ni → ni ↔ ni constante.");
  const m = consequenceMatrice([a], b, MATRICES.FDE);
  const c = critereAnderson(a, b);
  const explication = m.valide
    ? "Toute valuation à quatre valeurs qui désigne A (V ou B) désigne B."
    : `Avec ${Object.entries(m.contreExemple ?? {})
        .map(([x, v]) => `${x} = ${v}`)
        .join(", ")}, A est désignée (${m.valeurs?.premisses[0]}) mais B ne l'est pas (${m.valeurs?.conclusion}) ; ${c.echec ? `le disjoint ${texteLitteraux(c.echec[0])} de A et le conjoint ${texteLitteraux(c.echec[1])} de B n'ont aucun littéral en commun.` : ""}`;
  return { valide: m.valide, critere: c.ok, contreExemple: m.contreExemple, explication };
}

/** Juge une formule A → B du premier degré (la formule entière). */
export function jugerPremierDegre(f: Formule): JugementPremierDegre {
  if (f.t !== "bin" || f.op !== "imp") throw new Error("Il faut une implication A → B.");
  return implicationPremierDegre(f.g, f.d);
}

/* ---------- Modèles ternaires de Routley–Meyer ---------- */

/**
 * Représentation d'un modèle de Routley–Meyer :
 *  - `mondes` : les noms des mondes (chaînes) ;
 *  - `normaux` : les mondes « logiques » ou de base (une formule est valide dans le modèle quand elle y est vraie) ;
 *  - `R` : la relation ternaire, une liste de triplets [a, b, c] (Rabc) ;
 *  - `etoile` : l'opération de Routley a ↦ a* (pour la négation) ;
 *  - `valuation` : pour chaque variable, la liste des mondes où elle est vraie.
 * Clauses : ¬A est vraie en a ssi A n'est pas vraie en a* ; ∧ et ∨ point par point ; A → B est vraie en a ssi pour tous
 * b, c avec Rabc, si A est vraie en b alors B est vraie en c ; A ∘ B est vraie en c ssi il y a a, b avec Rabc, A en a et
 * B en b. a ≤ b signifie : il y a un monde normal n avec Rnab.
 */
export type ModeleRM = {
  mondes: string[];
  normaux: string[];
  R: [string, string, string][];
  etoile: Record<string, string>;
  valuation: Record<string, string[]>;
};

const cleR = (a: string, b: string, c: string) => `${a}\u0001${b}\u0001${c}`;

function ensembleR(M: ModeleRM): Set<string> {
  return new Set(M.R.map(([a, b, c]) => cleR(a, b, c)));
}

function plusPetit(M: ModeleRM, R: Set<string>, a: string, b: string): boolean {
  return M.normaux.some((n) => R.has(cleR(n, a, b)));
}

/** La formule est-elle vraie au monde a ? */
export function veriteRM(f: Formule, M: ModeleRM, a: string): boolean {
  const R = ensembleR(M);
  const memo = new Map<Formule, Map<string, boolean>>();
  const ev = (g: Formule, w: string): boolean => {
    let m = memo.get(g);
    if (!m) memo.set(g, (m = new Map()));
    const connu = m.get(w);
    if (connu !== undefined) return connu;
    const r = calculer(g, w);
    m.set(w, r);
    return r;
  };
  const calculer = (g: Formule, w: string): boolean => {
    switch (g.t) {
      case "atome":
      case "meta":
        return (M.valuation[g.nom] ?? []).includes(w);
      case "vrai":
        return true;
      case "faux":
        return false;
      case "un":
        if (g.op !== "non") throw new Error(`L'opérateur ${g.op} n'appartient pas à la logique de la pertinence.`);
        return !ev(g.f, M.etoile[w]);
      case "bin": {
        const impl = (x: Formule, y: Formule, monde: string) => M.mondes.every((b) => M.mondes.every((c) => !R.has(cleR(monde, b, c)) || !ev(x, b) || ev(y, c)));
        switch (g.op) {
          case "et":
            return ev(g.g, w) && ev(g.d, w);
          case "ou":
            return ev(g.g, w) || ev(g.d, w);
          case "imp":
            return impl(g.g, g.d, w);
          case "eq":
            return impl(g.g, g.d, w) && impl(g.d, g.g, w);
          case "fusion":
            return M.mondes.some((x) => M.mondes.some((y) => R.has(cleR(x, y, w)) && ev(g.g, x) && ev(g.d, y)));
          default:
            throw new Error(`Le connecteur ${g.op} n'appartient pas à la logique de la pertinence.`);
        }
      }
      default:
        throw new Error("Cette formule n'appartient pas à la logique propositionnelle de la pertinence.");
    }
  };
  return ev(f, a);
}

/** φ est valide dans le modèle ssi elle est vraie en tous les mondes normaux. */
export function valideRM(f: Formule, M: ModeleRM): { valide: boolean; mondeEchec?: string } {
  for (const n of M.normaux) if (!veriteRM(f, M, n)) return { valide: false, mondeEchec: n };
  return { valide: true };
}

export type ConditionRM = { nom: string; ok: boolean; detail?: string };

/**
 * Les conditions de cadre vérifiées pour R : étoile involutive et antitone, ≤ réflexive et transitive, hérédité
 * de R et de la valuation, commutativité (Rabc ⇒ Rbac), contraposition (Rabc ⇒ Rac*b*), contraction
 * (Rabc ⇒ ∃x(Rabx ∧ Rxbc)), associativité (Rabc ∧ Rcde ⇒ ∃x(Rbdx ∧ Raxe)). Ce sont les conditions usuelles qui rendent
 * valides les axiomes de R listés ci-dessous (vérifié par les tests sur tous les cadres de deux mondes) ; la liste
 * n'est pas présentée comme la caractérisation complète de R.
 */
export function verifierModeleRM(M: ModeleRM): { ok: boolean; conditions: ConditionRM[] } {
  const R = ensembleR(M);
  const W = M.mondes;
  const r = (a: string, b: string, c: string) => R.has(cleR(a, b, c));
  const le = (a: string, b: string) => plusPetit(M, R, a, b);
  const triplets = M.R;
  const conditions: ConditionRM[] = [];
  const ajouter = (nom: string, ok: boolean, detail?: string) => conditions.push({ nom, ok, detail: ok ? undefined : detail });
  ajouter("les mondes normaux existent et sont des mondes", M.normaux.length > 0 && M.normaux.every((n) => W.includes(n)), "Aucun monde normal, ou un monde normal inconnu.");
  ajouter("les triplets de R portent sur des mondes", triplets.every((t) => t.every((x) => W.includes(x))));
  ajouter("l'étoile est définie sur tous les mondes", W.every((a) => W.includes(M.etoile[a])));
  if (!conditions.every((c) => c.ok)) return { ok: false, conditions };
  ajouter("a** = a", W.every((a) => M.etoile[M.etoile[a]] === a));
  ajouter("≤ est réflexive", W.every((a) => le(a, a)));
  ajouter("≤ est transitive", W.every((a) => W.every((b) => W.every((c) => !(le(a, b) && le(b, c)) || le(a, c)))));
  ajouter("a ≤ b ⇒ b* ≤ a*", W.every((a) => W.every((b) => !le(a, b) || le(M.etoile[b], M.etoile[a]))));
  ajouter(
    "hérédité de R",
    triplets.every(([a, b, c]) => W.every((x) => (!le(x, a) || r(x, b, c)) && (!le(x, b) || r(a, x, c)) && (!le(c, x) || r(a, b, x)))),
  );
  ajouter(
    "hérédité des variables",
    Object.values(M.valuation).every((vrais) => vrais.every((a) => W.every((b) => !le(a, b) || vrais.includes(b)))),
  );
  ajouter(
    "commutativité Rabc ⇒ Rbac",
    triplets.every(([a, b, c]) => r(b, a, c)),
  );
  ajouter(
    "contraposition Rabc ⇒ Rac*b*",
    triplets.every(([a, b, c]) => r(a, M.etoile[c], M.etoile[b])),
  );
  ajouter(
    "contraction Rabc ⇒ ∃x(Rabx ∧ Rxbc)",
    triplets.every(([a, b, c]) => W.some((x) => r(a, b, x) && r(x, b, c))),
  );
  ajouter(
    "associativité Rabc ∧ Rcde ⇒ ∃x(Rbdx ∧ Raxe)",
    triplets.every(([a, b, c]) => triplets.every(([c2, d, e]) => c2 !== c || W.some((x) => r(b, d, x) && r(a, x, e)))),
  );
  return { ok: conditions.every((c) => c.ok), conditions };
}

/**
 * Cherche un modèle de Routley–Meyer de 1 ou 2 mondes qui vérifie les conditions de `verifierModeleRM` et où la
 * formule n'est pas valide. Le résultat est un contre-modèle vérifié (jamais une preuve de non-théorème de R :
 * voir `refuterTheoremeDeR` pour cela). Au-delà de 2 mondes l'espace est trop grand : taille bornée à 2.
 */
export function chercherContreModeleRM(f: Formule, tailleMax = 2): ModeleRM | null {
  const vars = varsDe(f);
  const taille = Math.min(Math.max(tailleMax, 1), 2);
  for (let n = 1; n <= taille; n++) {
    const mondes = Array.from({ length: n }, (_, i) => String(i));
    const triplesPossibles: [string, string, string][] = [];
    for (const a of mondes) for (const b of mondes) for (const c of mondes) triplesPossibles.push([a, b, c]);
    const etoiles = n === 1 ? [{ "0": "0" }] : [{ "0": "0", "1": "1" }, { "0": "1", "1": "0" }];
    const normauxPossibles = mondes.length === 1 ? [["0"]] : [["0"], ["1"], ["0", "1"]];
    for (const normaux of normauxPossibles) {
      for (const etoile of etoiles) {
        for (let masque = 0; masque < 1 << triplesPossibles.length; masque++) {
          const R = triplesPossibles.filter((_, i) => (masque >> i) & 1);
          const cadre: ModeleRM = { mondes, normaux, R, etoile, valuation: {} };
          if (!verifierModeleRM(cadre).ok) continue;
          for (let code = 0; code < Math.pow(1 << n, vars.length); code++) {
            const valuation: Record<string, string[]> = {};
            let reste = code;
            for (const x of vars) {
              const s = reste % (1 << n);
              reste = Math.floor(reste / (1 << n));
              valuation[x] = mondes.filter((_, i) => (s >> i) & 1);
            }
            const M: ModeleRM = { ...cadre, valuation };
            if (!verifierModeleRM(M).ok) continue;
            if (!valideRM(f, M).valide) return M;
          }
        }
      }
    }
  }
  return null;
}

/* ---------- Le système de Hilbert de R ---------- */

export type AxiomeR = { nom: string; schema: string; groupe: "implication" | "conjonction" | "disjonction" | "negation" | "fusion"; commentaire: string };

/** Les axiomes de R (présentation usuelle d'Anderson–Belnap), en schémas écrits dans le langage « pertinence » (φ, ψ, χ : métavariables). */
export const AXIOMES_R: AxiomeR[] = [
  { nom: "identité", schema: "φ → φ", groupe: "implication", commentaire: "A → A" },
  { nom: "suffixation", schema: "(φ → ψ) → ((ψ → χ) → (φ → χ))", groupe: "implication", commentaire: "Transitivité sous forme d'axiome." },
  { nom: "assertion", schema: "φ → ((φ → ψ) → ψ)", groupe: "implication", commentaire: "Le modus ponens internalisé ; avec la suffixation, donne la permutation." },
  { nom: "contraction", schema: "(φ → (φ → ψ)) → (φ → ψ)", groupe: "implication", commentaire: "Une prémisse peut servir deux fois." },
  { nom: "élimination de ∧ à gauche", schema: "(φ ∧ ψ) → φ", groupe: "conjonction", commentaire: "" },
  { nom: "élimination de ∧ à droite", schema: "(φ ∧ ψ) → ψ", groupe: "conjonction", commentaire: "" },
  { nom: "introduction de ∧", schema: "((φ → ψ) ∧ (φ → χ)) → (φ → (ψ ∧ χ))", groupe: "conjonction", commentaire: "" },
  { nom: "introduction de ∨ à gauche", schema: "φ → (φ ∨ ψ)", groupe: "disjonction", commentaire: "" },
  { nom: "introduction de ∨ à droite", schema: "ψ → (φ ∨ ψ)", groupe: "disjonction", commentaire: "" },
  { nom: "élimination de ∨", schema: "((φ → χ) ∧ (ψ → χ)) → ((φ ∨ ψ) → χ)", groupe: "disjonction", commentaire: "" },
  { nom: "distribution", schema: "(φ ∧ (ψ ∨ χ)) → ((φ ∧ ψ) ∨ χ)", groupe: "disjonction", commentaire: "" },
  { nom: "contraposition", schema: "(φ → ¬ψ) → (ψ → ¬φ)", groupe: "negation", commentaire: "" },
  { nom: "double négation", schema: "¬¬φ → φ", groupe: "negation", commentaire: "" },
];

/** Les deux axiomes de la fusion (conjonction intensionnelle), ajoutés quand ∘ est dans le langage. */
export const AXIOMES_R_FUSION: AxiomeR[] = [
  { nom: "résiduation (→)", schema: "(φ → (ψ → χ)) → ((φ ∘ ψ) → χ)", groupe: "fusion", commentaire: "" },
  { nom: "résiduation (←)", schema: "((φ ∘ ψ) → χ) → (φ → (ψ → χ))", groupe: "fusion", commentaire: "" },
];

/** Les règles de R : modus ponens et adjonction (pas de nécessitation : R n'a pas de □ primitif). */
export const REGLES_R = [
  { nom: "modus ponens", forme: "φ, φ → ψ ⊢ ψ" },
  { nom: "adjonction", forme: "φ, ψ ⊢ φ ∧ ψ" },
];

/** Les axiomes de R comme formules analysées (métavariables φ, ψ, χ). */
export function formulesAxiomesR(avecFusion = false): { nom: string; formule: Formule }[] {
  return [...AXIOMES_R, ...(avecFusion ? AXIOMES_R_FUSION : [])].map((a) => {
    const r = analyser(a.schema, "pertinence");
    if (!r.ok) throw new Error(`Axiome mal écrit : ${a.schema}`);
    return { nom: a.nom, formule: r.valeur };
  });
}

/** Le schéma s se réduit-il à la formule f en remplaçant chaque métavariable par une formule (la même partout) ? */
function apparier(schema: Formule, f: Formule, liaison: Map<string, Formule>): boolean {
  if (schema.t === "meta") {
    const deja = liaison.get(schema.nom);
    if (deja) return memeFormule(deja, f);
    liaison.set(schema.nom, f);
    return true;
  }
  if (schema.t !== f.t) return false;
  if (schema.t === "un" && f.t === "un") return schema.op === f.op && apparier(schema.f, f.f, liaison);
  if (schema.t === "bin" && f.t === "bin") return schema.op === f.op && apparier(schema.g, f.g, liaison) && apparier(schema.d, f.d, liaison);
  return memeFormule(schema, f);
}

export type JustificationR = { type: "axiome"; nom: string } | { type: "mp"; de: [number, number] } | { type: "adj"; de: [number, number] } | { type: "hypothese" };
export type LignePreuveR = { formule: string; justification: JustificationR };

/** Vérifie une preuve de Hilbert dans R (lignes numérotées à partir de 1 ; `de` désigne des numéros de lignes antérieures). */
export function verifierPreuveR(lignes: LignePreuveR[], avecFusion = false): { ok: boolean; erreurs: { ligne: number; message: string }[] } {
  const axiomes = formulesAxiomesR(avecFusion);
  const analysees: (Formule | null)[] = [];
  const erreurs: { ligne: number; message: string }[] = [];
  lignes.forEach((l, i) => {
    const num = i + 1;
    const r = analyser(l.formule, "pertinence");
    if (!r.ok) {
      analysees.push(null);
      erreurs.push({ ligne: num, message: `La formule « ${l.formule} » est mal écrite : ${r.erreur.message}` });
      return;
    }
    const g = r.valeur;
    analysees.push(g);
    const j = l.justification;
    if (j.type === "hypothese") return;
    if (j.type === "axiome") {
      const a = axiomes.find((x) => x.nom === j.nom);
      if (!a) erreurs.push({ ligne: num, message: `L'axiome « ${j.nom} » n'existe pas.` });
      else if (!apparier(a.formule, g, new Map())) erreurs.push({ ligne: num, message: `Cette ligne n'est pas une instance de l'axiome « ${j.nom} » (${ecrire(a.formule)}).` });
      return;
    }
    const [x, y] = j.de;
    const A = x >= 1 && x < num ? analysees[x - 1] : null;
    const B = y >= 1 && y < num ? analysees[y - 1] : null;
    if (!A || !B) {
      erreurs.push({ ligne: num, message: "La justification cite une ligne qui n'existe pas (ou qui n'est pas antérieure)." });
      return;
    }
    if (j.type === "mp") {
      if (!(B.t === "bin" && B.op === "imp" && memeFormule(B.g, A) && memeFormule(B.d, g))) erreurs.push({ ligne: num, message: `Le modus ponens demande la ligne ${x} (A) et la ligne ${y} (A → B) pour conclure B.` });
    } else if (!(g.t === "bin" && g.op === "et" && memeFormule(g.g, A) && memeFormule(g.d, B))) erreurs.push({ ligne: num, message: `L'adjonction demande les lignes ${x} et ${y} pour conclure leur conjonction dans cet ordre.` });
  });
  return { ok: erreurs.length === 0, erreurs };
}

/** Un exercice : démontrer (p ∧ q) → (p ∨ q) dans R. */
export const EXERCICE_PREUVE_R = {
  enonce: "Démontrer (p ∧ q) → (p ∨ q) dans le système de Hilbert de R.",
  but: "(p ∧ q) → (p ∨ q)",
  solution: [
    { formule: "(p ∧ q) → p", justification: { type: "axiome", nom: "élimination de ∧ à gauche" } },
    { formule: "p → (p ∨ q)", justification: { type: "axiome", nom: "introduction de ∨ à gauche" } },
    { formule: "((p ∧ q) → p) → ((p → (p ∨ q)) → ((p ∧ q) → (p ∨ q)))", justification: { type: "axiome", nom: "suffixation" } },
    { formule: "(p → (p ∨ q)) → ((p ∧ q) → (p ∨ q))", justification: { type: "mp", de: [1, 3] } },
    { formule: "(p ∧ q) → (p ∨ q)", justification: { type: "mp", de: [2, 4] } },
  ] as LignePreuveR[],
};
