/*
 * Les cadres d'argumentation abstraits de Dung : arguments et attaques, ensembles sans conflit, admissibles,
 * défense, extensions complètes, de base (grounded), préférées, stables, semi-stables, acceptation crédule et
 * sceptique, étiquetages (in, out, undec) de Caminada.
 *
 * Les calculs énumèrent les sous-ensembles d'arguments (codés par des masques de bits) : un cadre compte au plus
 * 20 arguments (au-delà, les fonctions lèvent une erreur claire plutôt que de ne pas terminer).
 *
 * Les ensembles rendus sont des tableaux d'arguments dans l'ordre de déclaration du cadre ; les listes
 * d'ensembles sont triées par taille puis par ordre de déclaration, pour un affichage stable.
 */

export type Cadre = { arguments: string[]; attaques: [string, string][] };
export type Semantique = "complete" | "base" | "preferee" | "stable" | "semi-stable";
export type Etiquette = "in" | "out" | "undec";
export type Etiquetage = Record<string, Etiquette>;

export const TAILLE_MAX = 20;

/** Un cadre lisible : arguments distincts, attaques entre arguments connus, taille raisonnable. Renvoie le message d'erreur, ou null. */
export function verifierCadre(c: Cadre): string | null {
  if (new Set(c.arguments).size !== c.arguments.length) return "Un argument est déclaré deux fois.";
  if (c.arguments.length > TAILLE_MAX) return `Un cadre ne peut compter plus de ${TAILLE_MAX} arguments ici.`;
  for (const [a, b] of c.attaques) {
    if (!c.arguments.includes(a)) return `L'attaque ${a} → ${b} part d'un argument inconnu (${a}).`;
    if (!c.arguments.includes(b)) return `L'attaque ${a} → ${b} vise un argument inconnu (${b}).`;
  }
  return null;
}

type Codage = { n: number; noms: string[]; att: number[]; cib: number[] };

function coder(c: Cadre): Codage {
  const err = verifierCadre(c);
  if (err) throw new Error(err);
  const n = c.arguments.length;
  const att = new Array<number>(n).fill(0);
  const cib = new Array<number>(n).fill(0);
  for (const [a, b] of c.attaques) {
    const i = c.arguments.indexOf(a);
    const j = c.arguments.indexOf(b);
    att[j] |= 1 << i;
    cib[i] |= 1 << j;
  }
  return { n, noms: c.arguments, att, cib };
}

const masqueDe = (k: Codage, e: string[]) => {
  let m = 0;
  for (const a of e) {
    const i = k.noms.indexOf(a);
    if (i < 0) throw new Error(`Argument inconnu : ${a}`);
    m |= 1 << i;
  }
  return m;
};
const ensembleDe = (k: Codage, m: number) => k.noms.filter((_, i) => (m >> i) & 1);
const taille = (m: number) => {
  let p = 0;
  for (let x = m; x; x &= x - 1) p++;
  return p;
};
const attaquesPar = (k: Codage, m: number) => {
  let r = 0;
  for (let i = 0; i < k.n; i++) if ((m >> i) & 1) r |= k.cib[i];
  return r;
};
const defendus = (k: Codage, m: number) => {
  const atq = attaquesPar(k, m);
  let r = 0;
  for (let i = 0; i < k.n; i++) if ((k.att[i] & ~atq) === 0) r |= 1 << i;
  return r;
};
const sansConflitM = (k: Codage, m: number) => (m & attaquesPar(k, m)) === 0;
const admissibleM = (k: Codage, m: number) => sansConflitM(k, m) && (m & ~defendus(k, m)) === 0;
const completeM = (k: Codage, m: number) => sansConflitM(k, m) && defendus(k, m) === m;
const ordre = (k: Codage, ms: number[]) => [...ms].sort((a, b) => taille(a) - taille(b) || compareLex(k, a, b)).map((m) => ensembleDe(k, m));
function compareLex(k: Codage, a: number, b: number): number {
  for (let i = 0; i < k.n; i++) {
    const x = (a >> i) & 1;
    const y = (b >> i) & 1;
    if (x !== y) return y - x;
  }
  return 0;
}

/** Les attaquants d'un argument. */
export function attaquants(c: Cadre, a: string): string[] {
  return c.attaques.filter(([, y]) => y === a).map(([x]) => x).filter((x, i, l) => l.indexOf(x) === i);
}

/** Les arguments attaqués par au moins un membre de l'ensemble. */
export function attaquesParEnsemble(c: Cadre, e: string[]): string[] {
  const k = coder(c);
  return ensembleDe(k, attaquesPar(k, masqueDe(k, e)));
}

/** E est sans conflit : aucun membre de E n'en attaque un autre (ni lui-même). */
export function sansConflit(c: Cadre, e: string[]): boolean {
  const k = coder(c);
  return sansConflitM(k, masqueDe(k, e));
}

/** Le premier conflit d'un ensemble (une attaque entre deux de ses membres), ou null. */
export function premierConflit(c: Cadre, e: string[]): [string, string] | null {
  return c.attaques.find(([x, y]) => e.includes(x) && e.includes(y)) ?? null;
}

/** E défend a : chaque attaquant de a est lui-même attaqué par un membre de E. */
export function defend(c: Cadre, e: string[], a: string): boolean {
  const k = coder(c);
  const i = k.noms.indexOf(a);
  if (i < 0) throw new Error(`Argument inconnu : ${a}`);
  return (k.att[i] & ~attaquesPar(k, masqueDe(k, e))) === 0;
}

/** Pour chaque attaquant de a, un défenseur dans E (ou null s'il n'y en a pas) : c'est l'explication de la défense. */
export function expliquerDefense(c: Cadre, e: string[], a: string): { attaquant: string; defenseur: string | null }[] {
  return attaquants(c, a).map((b) => ({ attaquant: b, defenseur: e.find((d) => c.attaques.some(([x, y]) => x === d && y === b)) ?? null }));
}

/** La fonction caractéristique F(E) : les arguments que E défend. */
export function fonctionCaracteristique(c: Cadre, e: string[]): string[] {
  const k = coder(c);
  return ensembleDe(k, defendus(k, masqueDe(k, e)));
}

/** E est admissible : sans conflit, et il défend chacun de ses membres. */
export function admissible(c: Cadre, e: string[]): boolean {
  const k = coder(c);
  return admissibleM(k, masqueDe(k, e));
}

/** E est complet : admissible et contenant tout ce qu'il défend (E = F(E) et sans conflit). */
export function complet(c: Cadre, e: string[]): boolean {
  const k = coder(c);
  return completeM(k, masqueDe(k, e));
}

/** Dit pourquoi un ensemble n'est pas admissible (ou complet si `exigerComplet`), en une phrase pour l'élève ; null s'il l'est. */
export function expliquerEchec(c: Cadre, e: string[], exigerComplet = false): string | null {
  const conflit = premierConflit(c, e);
  if (conflit) return `L'ensemble n'est pas sans conflit : ${conflit[0]} attaque ${conflit[1]}.`;
  for (const a of e) {
    for (const { attaquant, defenseur } of expliquerDefense(c, e, a)) {
      if (defenseur === null) return `L'ensemble ne défend pas ${a} : personne dans l'ensemble n'attaque ${attaquant}, qui attaque ${a}.`;
    }
  }
  if (exigerComplet) {
    const manquants = fonctionCaracteristique(c, e).filter((a) => !e.includes(a));
    if (manquants.length > 0) return `L'ensemble est admissible mais pas complet : il défend ${manquants.join(", ")}, qui devrai${manquants.length > 1 ? "ent" : "t"} en faire partie.`;
  }
  return null;
}

/* ---------- Les extensions ---------- */

function tousLesMasques(k: Codage): number[] {
  const l: number[] = [];
  for (let m = 0; m < 1 << k.n; m++) l.push(m);
  return l;
}

export function extensionsAdmissibles(c: Cadre): string[][] {
  const k = coder(c);
  return ordre(k, tousLesMasques(k).filter((m) => admissibleM(k, m)));
}

export function extensionsCompletes(c: Cadre): string[][] {
  const k = coder(c);
  return ordre(k, tousLesMasques(k).filter((m) => completeM(k, m)));
}

export type ExtensionDeBase = {
  extension: string[];
  /** E₀ = ∅, E₁ = F(E₀), … jusqu'au point fixe : la dernière itération est l'extension de base. */
  iterations: string[][];
  /** Une phrase par itération qui ajoute des arguments. */
  etapes: string[];
};

/** L'extension de base (grounded) : le plus petit point fixe de F, calculé en partant de l'ensemble vide. */
export function extensionDeBase(c: Cadre): ExtensionDeBase {
  const k = coder(c);
  let m = 0;
  const iterations: string[][] = [[]];
  const etapes: string[] = [];
  for (;;) {
    const suivant = defendus(k, m);
    const nouveaux = suivant & ~m;
    if (suivant === m) break;
    const rang = iterations.length;
    iterations.push(ensembleDe(k, suivant));
    const phrases = ensembleDe(k, nouveaux).map((a) => {
      const atts = attaquants(c, a);
      if (atts.length === 0) return `${a} (personne ne l'attaque)`;
      return `${a} (${atts.map((b) => `${b} est attaqué par ${ensembleDe(k, m).find((d) => c.attaques.some(([x, y]) => x === d && y === b))}`).join(", ")})`;
    });
    etapes.push(`Étape ${rang} : on ajoute ${phrases.join(" ; ")}.`);
    m = suivant;
  }
  if (etapes.length === 0) etapes.push("Aucun argument n'est sans attaquant (ou tous les arguments sont attaqués sans défense) : l'extension de base est vide.");
  else etapes.push(`Étape ${iterations.length} : plus rien à ajouter, c'est le point fixe.`);
  return { extension: ensembleDe(k, m), iterations, etapes };
}

export function extensionsPreferees(c: Cadre): string[][] {
  const k = coder(c);
  const adm = tousLesMasques(k).filter((m) => admissibleM(k, m)).sort((a, b) => taille(b) - taille(a));
  const maximaux: number[] = [];
  for (const m of adm) if (!maximaux.some((x) => (m & ~x) === 0)) maximaux.push(m);
  return ordre(k, maximaux);
}

export function extensionsStables(c: Cadre): string[][] {
  const k = coder(c);
  const tout = (1 << k.n) - 1;
  return ordre(k, tousLesMasques(k).filter((m) => sansConflitM(k, m) && (m | attaquesPar(k, m)) === tout));
}

/** Semi-stables : admissibles dont l'étendue E ∪ E⁺ est maximale pour l'inclusion. */
export function extensionsSemiStables(c: Cadre): string[][] {
  const k = coder(c);
  const adm = tousLesMasques(k).filter((m) => admissibleM(k, m));
  const etendue = (m: number) => m | attaquesPar(k, m);
  const etendues = [...new Set(adm.map(etendue))];
  const maximales = new Set(etendues.filter((r) => !etendues.some((s) => s !== r && (r & ~s) === 0)));
  return ordre(k, adm.filter((m) => maximales.has(etendue(m))));
}

export function extensions(c: Cadre, s: Semantique): string[][] {
  switch (s) {
    case "complete":
      return extensionsCompletes(c);
    case "base":
      return [extensionDeBase(c).extension];
    case "preferee":
      return extensionsPreferees(c);
    case "stable":
      return extensionsStables(c);
    case "semi-stable":
      return extensionsSemiStables(c);
  }
}

/** Acceptation crédule : a appartient à au moins une extension. */
export function accepteCredule(c: Cadre, a: string, s: Semantique): boolean {
  return extensions(c, s).some((e) => e.includes(a));
}

/**
 * Acceptation sceptique : a appartient à toutes les extensions. S'il n'y a aucune extension (cela n'arrive que pour
 * la sémantique stable), la condition est vacuement vraie : tout argument est sceptiquement accepté.
 */
export function accepteSceptique(c: Cadre, a: string, s: Semantique): boolean {
  return extensions(c, s).every((e) => e.includes(a));
}

/** Pour chaque sémantique, les arguments crédulement et sceptiquement acceptés. */
export function bilanAcceptation(c: Cadre): Record<Semantique, { credules: string[]; sceptiques: string[]; extensions: string[][] }> {
  const res = {} as Record<Semantique, { credules: string[]; sceptiques: string[]; extensions: string[][] }>;
  for (const s of ["complete", "base", "preferee", "stable", "semi-stable"] as Semantique[]) {
    const ex = extensions(c, s);
    res[s] = { credules: c.arguments.filter((a) => ex.some((e) => e.includes(a))), sceptiques: c.arguments.filter((a) => ex.every((e) => e.includes(a))), extensions: ex };
  }
  return res;
}

/** Les sémantiques auxquelles appartient un ensemble d'arguments. */
export function semantiquesDe(c: Cadre, e: string[]): Semantique[] {
  const cle = (x: string[]) => c.arguments.filter((a) => x.includes(a)).join("\u0000");
  const k = cle(e);
  return (["complete", "base", "preferee", "stable", "semi-stable"] as Semantique[]).filter((s) => extensions(c, s).some((x) => cle(x) === k));
}

/* ---------- Étiquetages ---------- */

/** L'étiquetage d'une extension : in = E, out = les arguments attaqués par E, undec = le reste. */
export function etiquetageDepuisExtension(c: Cadre, e: string[]): Etiquetage {
  const k = coder(c);
  const m = masqueDe(k, e);
  const sortants = attaquesPar(k, m);
  const L: Etiquetage = {};
  k.noms.forEach((a, i) => {
    L[a] = (m >> i) & 1 ? "in" : (sortants >> i) & 1 ? "out" : "undec";
  });
  return L;
}

export const extensionDepuisEtiquetage = (c: Cadre, L: Etiquetage): string[] => c.arguments.filter((a) => L[a] === "in");

/**
 * Un étiquetage est complet (Caminada) si : un argument est in exactement quand tous ses attaquants sont out ; il est
 * out exactement quand un attaquant est in ; sinon il est undec. Le message nomme chaque argument mal étiqueté.
 */
export function verifierEtiquetageComplet(c: Cadre, L: Etiquetage): { ok: boolean; erreurs: string[] } {
  const erreurs: string[] = [];
  for (const a of c.arguments) {
    const e = L[a];
    if (e !== "in" && e !== "out" && e !== "undec") {
      erreurs.push(`${a} n'a pas d'étiquette valide.`);
      continue;
    }
    const atts = attaquants(c, a);
    const tousOut = atts.every((b) => L[b] === "out");
    const unIn = atts.some((b) => L[b] === "in");
    const attendu: Etiquette = tousOut ? "in" : unIn ? "out" : "undec";
    if (e === attendu) continue;
    if (e === "in") erreurs.push(`${a} ne peut pas être in : ${unIn ? `${atts.find((b) => L[b] === "in")} l'attaque et est in` : `un de ses attaquants n'est pas out`}.`);
    else if (e === "out") erreurs.push(`${a} ne peut pas être out : aucun de ses attaquants n'est in.`);
    else erreurs.push(attendu === "in" ? `${a} doit être in : tous ses attaquants sont out.` : `${a} doit être out : ${atts.find((b) => L[b] === "in")} l'attaque et est in.`);
  }
  return { ok: erreurs.length === 0, erreurs };
}

/** Les étiquetages complets, obtenus depuis les extensions complètes (la correspondance est une bijection). */
export function etiquetagesComplets(c: Cadre): Etiquetage[] {
  return extensionsCompletes(c).map((e) => etiquetageDepuisExtension(c, e));
}

/** Les étiquetages complets par énumération des 3^n étiquetages (pour vérifier la correspondance ; n ≤ 10). */
export function etiquetagesCompletsParEnumeration(c: Cadre): Etiquetage[] {
  const n = c.arguments.length;
  if (n > 10) throw new Error("L'énumération des étiquetages est limitée à 10 arguments.");
  const noms: Etiquette[] = ["in", "out", "undec"];
  const res: Etiquetage[] = [];
  for (let code = 0; code < 3 ** n; code++) {
    const L: Etiquetage = {};
    let x = code;
    for (const a of c.arguments) {
      L[a] = noms[x % 3];
      x = Math.floor(x / 3);
    }
    if (verifierEtiquetageComplet(c, L).ok) res.push(L);
  }
  return res;
}

/** Le type d'un étiquetage complet : base (in minimal), préféré (in maximal), stable (sans undec), semi-stable (undec minimal). */
export function typeEtiquetage(c: Cadre, L: Etiquetage): Semantique[] {
  if (!verifierEtiquetageComplet(c, L).ok) return [];
  return semantiquesDe(c, extensionDepuisEtiquetage(c, L));
}

export function ecrireEtiquetage(c: Cadre, L: Etiquetage): string {
  return c.arguments.map((a) => `${a} : ${L[a]}`).join(", ");
}
