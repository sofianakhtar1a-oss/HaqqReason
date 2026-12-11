/*
 * La logique libre (free logic) : une sémantique à double domaine.
 *
 * Une structure a un domaine intérieur (les objets qui existent) et un domaine extérieur (des objets dont on peut
 * parler sans qu'ils existent). Les constantes peuvent dénoter dans l'un ou l'autre ; les variables et les
 * quantificateurs ne parcourent que le domaine intérieur ; E!t est vrai ssi t dénote dans le domaine intérieur.
 * Le domaine intérieur peut être vide (comme chez Lambert) : ∀xFx → ∃xFx n'est donc pas valide.
 *
 * Trois variantes, qui ne diffèrent que sur les formules atomiques dont un terme dénote hors du domaine intérieur :
 *  - POSITIVE : le prédicat a une extension sur les deux domaines ; Fa peut être vraie d'un objet qui n'existe pas ;
 *    a = a est vraie même si a n'existe pas.
 *  - NÉGATIVE : toute formule atomique (prédicat ou identité) dont un terme dénote hors du domaine intérieur est
 *    fausse ; a = a est donc fausse pour un terme vide.
 *  - NEUTRE (ce qui est implémenté ici) : à trois valeurs, Kleene fort. Une prédication dont un terme dénote hors du
 *    domaine intérieur n'est ni vraie ni fausse (« indéterminée ») ; les identités et E! restent déterminées (a = a
 *    est vraie). Une formule est valide quand elle est vraie dans toute structure (la valeur 1 est préservée). Ce n'est
 *    pas la version supervaluationniste de van Fraassen : ici Fa → Fa n'est pas valide quand a peut être vide.
 *
 * Références : K. Lambert, « Free Logic : Selected Essays » (2003) ; E. Nolt, « Free Logic », Stanford Encyclopedia of
 * Philosophy ; Bencivenga, « Free Logics », Handbook of Philosophical Logic (2002). Les termes sont des variables et des
 * constantes (pas de symboles de fonction).
 *
 * La conséquence est décidée par recherche d'un contre-modèle (vérifié par `satisfaitLibre`), puis par traduction vers
 * la logique classique du premier ordre (relativisation des quantificateurs par un prédicat d'existence E°) confiée au
 * prouveur existant ; sans réponse, le verdict est « inconnu ».
 */
import { type Formule, type Terme } from "../syntaxe/ast";
import { atomes, signature, variablesLibres } from "../syntaxe/outils";
import { consequencePO, nUplets, type Structure } from "./premier-ordre";

export type VarianteLibre = "positive" | "negative" | "neutre";

export type StructureLibre = {
  interieur: string[];
  exterieur: string[];
  /** Constante → élément (de l'un ou l'autre domaine). */
  constantes: Record<string, string>;
  /** Prédicat → n-uplets (joints par « , ») qui le vérifient ; « » pour une lettre propositionnelle vraie. */
  predicats: Record<string, Set<string>>;
};

export type Assignation = Record<string, string>;
export type ValeurLibre = "vrai" | "faux" | "indetermine";

export class HorsStructureLibre extends Error {}

/** Problèmes de cohérence d'une structure (liste vide : bien formée). */
export function verifierStructureLibre(M: StructureLibre): string[] {
  const problemes: string[] = [];
  const tous = [...M.interieur, ...M.exterieur];
  if (new Set(tous).size !== tous.length) problemes.push("Les domaines intérieur et extérieur doivent être disjoints et sans doublon.");
  for (const [c, d] of Object.entries(M.constantes)) if (!tous.includes(d)) problemes.push(`La constante ${c} dénote ${d}, qui n'est dans aucun domaine.`);
  for (const [p, ext] of Object.entries(M.predicats)) for (const t of ext) if (t !== "" && t.split(",").some((x) => !tous.includes(x))) problemes.push(`L'extension de ${p} contient (${t}), hors des domaines.`);
  return problemes;
}

/* ---------- Évaluation (trois valeurs : 2 vrai, 1 indéterminé, 0 faux) ---------- */

function denotation(t: Terme, M: StructureLibre, g: Assignation): string {
  if (t.t === "var") {
    if (!Object.hasOwn(g, t.nom)) throw new HorsStructureLibre(`La variable ${t.nom} est libre : l'assignation ne lui donne pas de valeur.`);
    return g[t.nom];
  }
  if (t.t === "cst") {
    if (!Object.hasOwn(M.constantes, t.nom)) throw new HorsStructureLibre(`La structure ne dit pas ce que dénote la constante ${t.nom}.`);
    return M.constantes[t.nom];
  }
  throw new HorsStructureLibre("Les symboles de fonction ne sont pas gérés par la logique libre de ce module.");
}

const bool3 = (b: boolean) => (b ? 2 : 0);

function evaluer3(f: Formule, M: StructureLibre, variante: VarianteLibre, g: Assignation): number {
  const interieur = (d: string) => M.interieur.includes(d);
  const atomique = (nom: string, args: string[]): number => {
    const ext = M.predicats[nom];
    if (!ext) throw new HorsStructureLibre(`La structure n'interprète pas le prédicat ${nom}.`);
    const tousExistent = args.every(interieur);
    if (variante === "positive") return bool3(ext.has(args.join(",")));
    if (!tousExistent) return variante === "negative" ? 0 : 1;
    return bool3(ext.has(args.join(",")));
  };
  switch (f.t) {
    case "vrai":
      return 2;
    case "faux":
      return 0;
    case "atome":
      return atomique(f.nom, []);
    case "pred": {
      const args = f.args.map((a) => denotation(a, M, g));
      if (f.nom === "E!") {
        if (args.length !== 1) throw new HorsStructureLibre("E! se applique à un seul terme.");
        return bool3(interieur(args[0]));
      }
      return atomique(f.nom, args);
    }
    case "egal": {
      const a = denotation(f.g, M, g);
      const b = denotation(f.d, M, g);
      if (variante === "negative") return bool3(a === b && interieur(a) && interieur(b));
      return bool3(a === b);
    }
    case "un":
      if (f.op !== "non") throw new HorsStructureLibre("Opérateur modal dans une structure de logique libre.");
      return 2 - evaluer3(f.f, M, variante, g);
    case "bin": {
      const a = evaluer3(f.g, M, variante, g);
      const b = evaluer3(f.d, M, variante, g);
      const imp = (x: number, y: number) => Math.max(2 - x, y);
      const eq = Math.min(imp(a, b), imp(b, a));
      switch (f.op) {
        case "et":
          return Math.min(a, b);
        case "ou":
          return Math.max(a, b);
        case "imp":
          return imp(a, b);
        case "eq":
          return eq;
        case "xor":
          return 2 - eq;
        case "nand":
          return 2 - Math.min(a, b);
        case "nor":
          return 2 - Math.max(a, b);
        default:
          throw new HorsStructureLibre("Connecteur non classique.");
      }
    }
    case "quant": {
      if (/^[A-Z]/.test(f.v)) throw new HorsStructureLibre("Pas de quantification du second ordre en logique libre.");
      const valeurs = M.interieur.map((d) => evaluer3(f.f, M, variante, { ...g, [f.v]: d }));
      if (f.q === "tout") return valeurs.reduce((m, x) => Math.min(m, x), 2);
      if (f.q === "existe") return valeurs.reduce((m, x) => Math.max(m, x), 0);
      const vrais = valeurs.filter((x) => x === 2).length;
      const trous = valeurs.filter((x) => x === 1).length;
      if (vrais === 1 && trous === 0) return 2;
      if (vrais >= 2 || (vrais === 0 && trous === 0)) return 0;
      return 1;
    }
    default:
      throw new HorsStructureLibre("Cette formule n'appartient pas à la logique libre.");
  }
}

/** La valeur de φ dans M : « vrai », « faux » ou « indetermine » (seulement dans la variante neutre). */
export function valeurLibre(f: Formule, M: StructureLibre, variante: VarianteLibre, g: Assignation = {}): ValeurLibre {
  const v = evaluer3(f, M, variante, g);
  return v === 2 ? "vrai" : v === 0 ? "faux" : "indetermine";
}

/** M, g ⊨ φ dans la variante donnée (φ est vraie ; une valeur indéterminée n'est pas « vraie »). */
export function satisfaitLibre(f: Formule, M: StructureLibre, variante: VarianteLibre, g: Assignation = {}): boolean {
  return evaluer3(f, M, variante, g) === 2;
}

/** Les éléments du domaine intérieur qui vérifient φ(x). */
export function extensionLibre(f: Formule, x: string, M: StructureLibre, variante: VarianteLibre, g: Assignation = {}): string[] {
  return M.interieur.filter((d) => satisfaitLibre(f, M, variante, { ...g, [x]: d }));
}

/** Une structure en texte : « intérieur {1} ; extérieur {e1} ; a = e1 ; F = {1} ». */
export function decrireStructureLibre(M: StructureLibre): string {
  const parts = [`intérieur {${M.interieur.join(", ")}}`, `extérieur {${M.exterieur.join(", ")}}`];
  for (const [c, v] of Object.entries(M.constantes)) parts.push(`${c} = ${v}`);
  for (const [p, ext] of Object.entries(M.predicats)) {
    const elems = [...ext].sort();
    if (elems.length === 1 && elems[0] === "") parts.push(`${p} vrai`);
    else parts.push(`${p} = {${elems.map((e) => (e.includes(",") ? `(${e})` : e)).join(", ")}}`);
  }
  return parts.join(" ; ");
}

/* ---------- Recherche de structures ---------- */

export type OptionsLibre = {
  /** Taille maximale du domaine intérieur (défaut 3) ; il peut être vide. */
  interieurMax?: number;
  /** Taille maximale du domaine extérieur (défaut 1). */
  exterieurMax?: number;
  /** Nombre maximal de structures essayées pour une paire de tailles (défaut 60000) ; au-delà, tirage pseudo-aléatoire à graine fixe. */
  budget?: number;
};

type Sig = { constantes: string[]; predicats: [string, number][] };

function signatureLibre(fs: Formule[]): Sig {
  const s = signature(...fs);
  const predicats = new Map<string, number>();
  for (const [p, ar] of s.predicats) if (p !== "E!") predicats.set(p, ar);
  for (const a of atomes(...fs)) predicats.set(a, 0);
  return { constantes: [...s.constantes].filter((c) => !/^[0-9]+$/.test(c)).sort(), predicats: [...predicats.entries()].sort(([a], [b]) => a.localeCompare(b)) };
}

function* structuresLibres(sig: Sig, nIn: number, nOut: number, variante: VarianteLibre, budget: number): Generator<StructureLibre> {
  const interieur = Array.from({ length: nIn }, (_, i) => String(i + 1));
  const exterieur = Array.from({ length: nOut }, (_, i) => `e${i + 1}`);
  const D = [...interieur, ...exterieur];
  if (D.length === 0 && sig.constantes.length > 0) return;
  const tuples = sig.predicats.map(([, ar]) => nUplets(variante === "positive" ? D : interieur, ar).map((u) => u.join(",")));
  const bits = tuples.reduce((s, t) => s + t.length, 0);
  const total = Math.pow(D.length, sig.constantes.length) * Math.pow(2, bits);
  const construire = (cst: number[], bit: (i: number) => boolean): StructureLibre => {
    const predicats: Record<string, Set<string>> = {};
    let b = 0;
    sig.predicats.forEach(([p], k) => {
      const ext = new Set<string>();
      for (const u of tuples[k]) if (bit(b++)) ext.add(u);
      predicats[p] = ext;
    });
    const constantes: Record<string, string> = {};
    sig.constantes.forEach((c, i) => {
      constantes[c] = D[cst[i]];
    });
    return { interieur, exterieur, constantes, predicats };
  };
  if (total <= budget) {
    const nc = sig.constantes.length;
    const nbCst = Math.pow(D.length, nc);
    for (let ic = 0; ic < nbCst; ic++) {
      const cst: number[] = [];
      let reste = ic;
      for (let i = 0; i < nc; i++) {
        cst.push(reste % D.length);
        reste = Math.floor(reste / D.length);
      }
      for (let masque = 0; masque < Math.pow(2, bits); masque++) yield construire(cst, (i) => Math.floor(masque / Math.pow(2, i)) % 2 === 1);
    }
    return;
  }
  let graine = 987654 + 31 * nIn + nOut;
  const hasard = () => {
    graine = (graine * 1103515245 + 12345) % 2147483648;
    return graine / 2147483648;
  };
  for (let k = 0; k < budget; k++) {
    const tirage = Array.from({ length: bits }, () => hasard() < 0.5);
    yield construire(
      sig.constantes.map(() => Math.floor(hasard() * D.length)),
      (i) => tirage[i],
    );
  }
}

function verifierFermees(fs: Formule[]): void {
  for (const f of fs) if (variablesLibres(f).size > 0) throw new Error("Les formules doivent être closes (sans variable libre) pour la logique libre.");
}

function explorer(fs: Formule[], variante: VarianteLibre, o: OptionsLibre, test: (M: StructureLibre) => boolean): StructureLibre | null {
  verifierFermees(fs);
  const sig = signatureLibre(fs);
  const iMax = o.interieurMax ?? 3;
  const eMax = o.exterieurMax ?? 1;
  const budget = o.budget ?? 60000;
  for (let s = 0; s <= iMax + eMax; s++) {
    for (let nIn = 0; nIn <= Math.min(s, iMax); nIn++) {
      const nOut = s - nIn;
      if (nOut > eMax) continue;
      for (const M of structuresLibres(sig, nIn, nOut, variante, budget)) {
        try {
          if (test(M)) return M;
        } catch (e) {
          if (!(e instanceof HorsStructureLibre)) throw e;
        }
      }
    }
  }
  return null;
}

/** Une petite structure qui rend vraies toutes ces formules closes, ou null (aucune dans les limites de la recherche). */
export function chercherModeleLibre(fs: Formule[], variante: VarianteLibre, options: OptionsLibre = {}): StructureLibre | null {
  return explorer(fs, variante, options, (M) => fs.every((f) => satisfaitLibre(f, M, variante)));
}

/** Une petite structure où les prémisses sont vraies et la conclusion n'est pas vraie (fausse, ou indéterminée en neutre). */
export function contreModeleLibre(premisses: Formule[], conclusion: Formule, variante: VarianteLibre, options: OptionsLibre = {}): StructureLibre | null {
  return explorer([...premisses, conclusion], variante, options, (M) => premisses.every((p) => satisfaitLibre(p, M, variante)) && !satisfaitLibre(conclusion, M, variante));
}

/* ---------- Traduction vers la logique classique ---------- */

const E0 = "E°";
const existe = (t: Terme): Formule => ({ t: "pred", nom: E0, args: [t] });
const NON = (f: Formule): Formule => ({ t: "un", op: "non", f });
const ET = (g: Formule, d: Formule): Formule => ({ t: "bin", op: "et", g, d });
const OU = (g: Formule, d: Formule): Formule => ({ t: "bin", op: "ou", g, d });
const IMP = (g: Formule, d: Formule): Formule => ({ t: "bin", op: "imp", g, d });

class NonTraduisible extends Error {}

function constantesDe(ts: Terme[]): Terme[] {
  const vus = new Set<string>();
  return ts.filter((t) => {
    if (t.t === "fn") throw new NonTraduisible("symbole de fonction");
    if (t.t !== "cst" || vus.has(t.nom)) return false;
    vus.add(t.nom);
    return true;
  });
}
const conj = (fs: Formule[], base: Formule): Formule => fs.reduce((acc, x) => ET(acc, x), base);

/**
 * Traduit φ en une formule classique du premier ordre avec un prédicat d'existence E° : les quantificateurs sont
 * relativisés (∀x(E°x → …), ∃x(E°x ∧ …)). `vrai = true` : la traduction dit « φ est vraie » ; `vrai = false` (variante
 * neutre) : « φ est fausse ». Pour les variantes positive et négative, une seule polarité suffit (la négation classique).
 */
function traduire(f: Formule, variante: VarianteLibre, vrai: boolean): Formule {
  const bivalente = variante !== "neutre";
  const choisir = (t: Formule, fa: Formule) => (bivalente ? (vrai ? t : NON(t)) : vrai ? t : fa);
  switch (f.t) {
    case "vrai":
      return vrai ? f : { t: "faux" };
    case "faux":
      return vrai ? f : { t: "vrai" };
    case "atome":
      return vrai ? f : NON(f);
    case "pred": {
      if (f.nom === "E!") return choisir(existe(f.args[0]), NON(existe(f.args[0])));
      const cs = constantesDe(f.args);
      if (variante === "positive") return choisir(f, NON(f));
      const ex = cs.map(existe);
      return choisir(conj(ex, f), conj(ex, NON(f)));
    }
    case "egal": {
      if (variante === "neutre" || variante === "positive") return choisir(f, NON(f));
      const ex = constantesDe([f.g, f.d]).map(existe);
      return choisir(conj(ex, f), NON(conj(ex, f)));
    }
    case "un":
      if (f.op !== "non") throw new NonTraduisible("opérateur modal");
      return traduire(f.f, variante, !vrai);
    case "bin": {
      const T = (g: Formule) => traduire(g, variante, true);
      const Fa = (g: Formule) => traduire(g, variante, false);
      switch (f.op) {
        case "et":
          return vrai ? ET(T(f.g), T(f.d)) : OU(Fa(f.g), Fa(f.d));
        case "ou":
          return vrai ? OU(T(f.g), T(f.d)) : ET(Fa(f.g), Fa(f.d));
        case "imp":
          return vrai ? OU(Fa(f.g), T(f.d)) : ET(T(f.g), Fa(f.d));
        case "eq":
          return traduire({ t: "bin", op: "et", g: { t: "bin", op: "imp", g: f.g, d: f.d }, d: { t: "bin", op: "imp", g: f.d, d: f.g } }, variante, vrai);
        case "xor":
          return traduire(NON({ t: "bin", op: "eq", g: f.g, d: f.d }), variante, vrai);
        case "nand":
          return traduire(NON({ t: "bin", op: "et", g: f.g, d: f.d }), variante, vrai);
        case "nor":
          return traduire(NON({ t: "bin", op: "ou", g: f.g, d: f.d }), variante, vrai);
        default:
          throw new NonTraduisible("connecteur non classique");
      }
    }
    case "quant": {
      if (f.q === "unique" || /^[A-Z]/.test(f.v)) throw new NonTraduisible("quantificateur ∃! ou du second ordre");
      const x: Terme = { t: "var", nom: f.v };
      const dedans = traduire(f.f, variante, vrai);
      const universel = (f.q === "tout") === vrai;
      return universel ? { t: "quant", q: "tout", v: f.v, f: IMP(existe(x), dedans) } : { t: "quant", q: "existe", v: f.v, f: ET(existe(x), dedans) };
    }
    default:
      throw new NonTraduisible("formule hors de la logique libre");
  }
}

function versStructureLibre(M: Structure): StructureLibre {
  const interieur = M.domaine.filter((d) => M.predicats[E0]?.has(d));
  const exterieur = M.domaine.filter((d) => !M.predicats[E0]?.has(d));
  const predicats: Record<string, Set<string>> = {};
  for (const [p, ext] of Object.entries(M.predicats)) if (p !== E0) predicats[p] = ext;
  return { interieur, exterieur, constantes: { ...M.constantes }, predicats };
}

export type JugementLibre = {
  verdict: "oui" | "non" | "inconnu";
  methode?: "recherche de contre-modèle" | "traduction classique";
  /** Un contre-modèle, toujours vérifié par `satisfaitLibre` dans la variante demandée. */
  contreModele?: StructureLibre;
};

/** Γ ⊨ φ en logique libre (variante donnée) : « oui » (traduction classique prouvée), « non » (avec contre-modèle vérifié) ou « inconnu ». */
export function consequenceLibre(premisses: Formule[], conclusion: Formule, variante: VarianteLibre, options: OptionsLibre = {}): JugementLibre {
  const M = contreModeleLibre(premisses, conclusion, variante, options);
  if (M) return { verdict: "non", methode: "recherche de contre-modèle", contreModele: M };
  let t: Formule[];
  let c: Formule;
  try {
    t = premisses.map((p) => traduire(p, variante, true));
    c = traduire(conclusion, variante, true);
  } catch (e) {
    if (e instanceof NonTraduisible) return { verdict: "inconnu" };
    throw e;
  }
  const j = consequencePO(t, c);
  if (j.verdict === "oui") return { verdict: "oui", methode: "traduction classique" };
  if (j.verdict === "non" && j.contreModele) {
    const L = versStructureLibre(j.contreModele);
    if (verifierStructureLibre(L).length === 0) {
      try {
        if (premisses.every((p) => satisfaitLibre(p, L, variante)) && !satisfaitLibre(conclusion, L, variante)) return { verdict: "non", methode: "traduction classique", contreModele: L };
      } catch {
        /* structure incomplète : on abandonne ce contre-modèle */
      }
    }
  }
  return { verdict: "inconnu" };
}

/** φ est-elle valide (vraie dans toute structure, domaine intérieur éventuellement vide) ? */
export const valideLibre = (f: Formule, variante: VarianteLibre, options: OptionsLibre = {}): JugementLibre => consequenceLibre([], f, variante, options);

/** φ ↔ ψ est-elle valide ? */
export function equivalentesLibre(a: Formule, b: Formule, variante: VarianteLibre, options: OptionsLibre = {}): JugementLibre {
  return valideLibre({ t: "bin", op: "eq", g: a, d: b }, variante, options);
}
