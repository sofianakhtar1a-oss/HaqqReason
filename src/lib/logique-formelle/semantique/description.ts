/*
 * La logique de description ALC : concepts, interprétations sur un modèle fini, satisfiabilité par la méthode des
 * tableaux (règles ⊓, ⊔, ∃, ∀ et clash), subsomption, TBox acyclique (définitions et dépliage), ABox (assertions
 * et cohérence), traduction vers la logique du premier ordre.
 *
 * Syntaxe textuelle des concepts (lue par `lireConcept`, écrite par `ecrireConcept`) :
 *   atome        Humain, Médecin, Personne_1       (lettres, chiffres, « _ » et « ' » ; commence par une lettre)
 *   ⊤  ⊥         ⊤ ou Top ; ⊥ ou Bottom
 *   négation     ¬C   (aussi ~C ou !C)
 *   conjonction  C ⊓ D   (aussi C & D)
 *   disjonction  C ⊔ D   (aussi C | D)
 *   existentiel  ∃r.C    (aussi exists r.C)
 *   universel    ∀r.C    (aussi forall r.C)
 * Priorités, de la plus forte à la plus faible : ¬ et les quantificateurs (qui prennent le concept le plus court
 * qui les suit : « ∃r.A ⊓ B » se lit « (∃r.A) ⊓ B »), puis ⊓, puis ⊔. ⊓ et ⊔ s'associent à gauche. Les parenthèses
 * regroupent. Exemple : « Humain ⊓ ∃aEnfant.Médecin ».
 *
 * Syntaxe des axiomes : « Mère ≡ Femme ⊓ ∃aEnfant.Personne » (définition ; aussi « = » ou « := »), « Chat ⊑ Animal »
 * (inclusion primitive ; aussi « <= »). Syntaxe des assertions : « Médecin(alice) », « aEnfant(alice, bob) »,
 * « (Humain ⊓ ∃aEnfant.Médecin)(alice) ».
 *
 * Toute procédure de décision est correcte et termine ; faute de budget elle répond « inconnu ». Les modèles rendus
 * (témoins ou contre-modèles) sont vérifiés par une évaluation indépendante du tableau avant d'être rendus.
 */

/* ---------- Concepts ---------- */

export type Concept =
  | { t: "atome"; nom: string }
  | { t: "top" }
  | { t: "bottom" }
  | { t: "non"; c: Concept }
  | { t: "et"; g: Concept; d: Concept }
  | { t: "ou"; g: Concept; d: Concept }
  | { t: "existe"; role: string; c: Concept }
  | { t: "tout"; role: string; c: Concept };

export const TOP: Concept = { t: "top" };
export const BOTTOM: Concept = { t: "bottom" };
export const atome = (nom: string): Concept => ({ t: "atome", nom });
export const non = (c: Concept): Concept => ({ t: "non", c });
export const et = (g: Concept, d: Concept): Concept => ({ t: "et", g, d });
export const ou = (g: Concept, d: Concept): Concept => ({ t: "ou", g, d });
export const existe = (role: string, c: Concept): Concept => ({ t: "existe", role, c });
export const tout = (role: string, c: Concept): Concept => ({ t: "tout", role, c });

export type Resultat<T> = { ok: true; valeur: T } | { ok: false; erreur: string };

export function memeConcept(a: Concept, b: Concept): boolean {
  if (a.t !== b.t) return false;
  switch (a.t) {
    case "atome":
      return a.nom === (b as typeof a).nom;
    case "top":
    case "bottom":
      return true;
    case "non":
      return memeConcept(a.c, (b as typeof a).c);
    case "et":
    case "ou":
      return memeConcept(a.g, (b as typeof a).g) && memeConcept(a.d, (b as typeof a).d);
    case "existe":
    case "tout":
      return a.role === (b as typeof a).role && memeConcept(a.c, (b as typeof a).c);
  }
}

/** Les noms de concepts atomiques d'un concept, dans l'ordre d'apparition. */
export function atomes(c: Concept): string[] {
  const l: string[] = [];
  const parcourir = (x: Concept) => {
    switch (x.t) {
      case "atome":
        if (!l.includes(x.nom)) l.push(x.nom);
        break;
      case "non":
      case "existe":
      case "tout":
        parcourir(x.c);
        break;
      case "et":
      case "ou":
        parcourir(x.g);
        parcourir(x.d);
        break;
    }
  };
  parcourir(c);
  return l;
}

/** Les noms de rôles d'un concept, dans l'ordre d'apparition. */
export function roles(c: Concept): string[] {
  const l: string[] = [];
  const parcourir = (x: Concept) => {
    switch (x.t) {
      case "non":
        parcourir(x.c);
        break;
      case "existe":
      case "tout":
        if (!l.includes(x.role)) l.push(x.role);
        parcourir(x.c);
        break;
      case "et":
      case "ou":
        parcourir(x.g);
        parcourir(x.d);
        break;
    }
  };
  parcourir(c);
  return l;
}

/** La profondeur d'imbrication des quantificateurs. */
export function profondeurDeRoles(c: Concept): number {
  switch (c.t) {
    case "non":
      return profondeurDeRoles(c.c);
    case "et":
    case "ou":
      return Math.max(profondeurDeRoles(c.g), profondeurDeRoles(c.d));
    case "existe":
    case "tout":
      return 1 + profondeurDeRoles(c.c);
    default:
      return 0;
  }
}

/** La forme normale négative : les négations ne portent que sur des atomes ; ¬⊤ = ⊥, ¬⊥ = ⊤. */
export function nnf(c: Concept, neg = false): Concept {
  switch (c.t) {
    case "atome":
      return neg ? non(c) : c;
    case "top":
      return neg ? BOTTOM : TOP;
    case "bottom":
      return neg ? TOP : BOTTOM;
    case "non":
      return nnf(c.c, !neg);
    case "et":
      return neg ? ou(nnf(c.g, true), nnf(c.d, true)) : et(nnf(c.g), nnf(c.d));
    case "ou":
      return neg ? et(nnf(c.g, true), nnf(c.d, true)) : ou(nnf(c.g), nnf(c.d));
    case "existe":
      return neg ? tout(c.role, nnf(c.c, true)) : existe(c.role, nnf(c.c));
    case "tout":
      return neg ? existe(c.role, nnf(c.c, true)) : tout(c.role, nnf(c.c));
  }
}

/* ---------- Lecture et écriture ---------- */

type Jeton = { v: string; k: "id" | "sym" | "fin"; pos: number };

const ID = /[\p{L}][\p{L}\p{N}_']*/uy;

function jetons(src: string): Resultat<Jeton[]> {
  const l: Jeton[] = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if ("().¬~!⊓&⊔|∃∀⊤⊥".includes(ch)) {
      l.push({ v: ch, k: "sym", pos: i });
      i++;
      continue;
    }
    ID.lastIndex = i;
    const m = ID.exec(src);
    if (m) {
      l.push({ v: m[0], k: "id", pos: i });
      i += m[0].length;
      continue;
    }
    return { ok: false, erreur: `Le caractère « ${ch} » (position ${i + 1}) n'a pas de sens dans un concept.` };
  }
  l.push({ v: "", k: "fin", pos: src.length });
  return { ok: true, valeur: l };
}

class Lecteur {
  i = 0;
  constructor(private j: Jeton[]) {}
  get cur() {
    return this.j[this.i];
  }
  sym(s: string) {
    return this.cur.k === "sym" && this.cur.v === s;
  }
  mot(s: string) {
    return this.cur.k === "id" && this.cur.v === s;
  }
  fin() {
    return this.cur.k === "fin";
  }
  erreur(msg: string): never {
    throw new Error(`${msg} (position ${this.cur.pos + 1}).`);
  }
  disjonction(): Concept {
    let g = this.conjonction();
    while (this.sym("⊔") || this.sym("|")) {
      this.i++;
      g = ou(g, this.conjonction());
    }
    return g;
  }
  conjonction(): Concept {
    let g = this.unaire();
    while (this.sym("⊓") || this.sym("&")) {
      this.i++;
      g = et(g, this.unaire());
    }
    return g;
  }
  role(): string {
    if (this.cur.k !== "id") this.erreur("Un nom de rôle est attendu après le quantificateur");
    const r = this.cur.v;
    this.i++;
    if (!this.sym(".")) this.erreur(`Un point est attendu après le rôle « ${r} » (par exemple « ∃${r}.C »)`);
    this.i++;
    return r;
  }
  unaire(): Concept {
    const t = this.cur;
    if (t.k === "sym") {
      if (t.v === "¬" || t.v === "~" || t.v === "!") {
        this.i++;
        return non(this.unaire());
      }
      if (t.v === "∃") {
        this.i++;
        const r = this.role();
        return existe(r, this.unaire());
      }
      if (t.v === "∀") {
        this.i++;
        const r = this.role();
        return tout(r, this.unaire());
      }
      if (t.v === "⊤") {
        this.i++;
        return TOP;
      }
      if (t.v === "⊥") {
        this.i++;
        return BOTTOM;
      }
      if (t.v === "(") {
        this.i++;
        const c = this.disjonction();
        if (!this.sym(")")) this.erreur("Une parenthèse fermante est attendue");
        this.i++;
        return c;
      }
      this.erreur(`Le symbole « ${t.v} » n'est pas à sa place`);
    }
    if (t.k === "id") {
      if (t.v === "exists" || t.v === "forall") {
        this.i++;
        const r = this.role();
        return t.v === "exists" ? existe(r, this.unaire()) : tout(r, this.unaire());
      }
      this.i++;
      if (t.v === "Top") return TOP;
      if (t.v === "Bottom") return BOTTOM;
      return atome(t.v);
    }
    return this.erreur("Un concept est attendu");
  }
}

/** Lit un concept : voir la syntaxe en tête de fichier. */
export function lireConcept(source: string): Resultat<Concept> {
  const j = jetons(source);
  if (!j.ok) return j;
  try {
    const l = new Lecteur(j.valeur);
    const c = l.disjonction();
    if (!l.fin()) l.erreur(`Le texte « ${j.valeur[l.i].v} » ne peut pas suivre un concept complet`);
    return { ok: true, valeur: c };
  } catch (e) {
    return { ok: false, erreur: (e as Error).message };
  }
}

/** Comme `lireConcept`, mais lève une erreur (pour les textes écrits à la main). */
export function concept(source: string): Concept {
  const r = lireConcept(source);
  if (!r.ok) throw new Error(`Concept « ${source} » : ${r.erreur}`);
  return r.valeur;
}

/** L'écriture d'un concept, avec le moins de parenthèses possible ; `lireConcept(ecrireConcept(c))` redonne c. */
export function ecrireConcept(c: Concept): string {
  // Le fils gauche d'un ⊔ peut être un ⊔ (associatif à gauche) ; le fils droit doit être entre parenthèses s'il est un ⊔.
  const ecrire = (x: Concept, contexte: "haut" | "ouG" | "ouD" | "etG" | "etD" | "unaire"): string => {
    switch (x.t) {
      case "atome":
        return x.nom;
      case "top":
        return "⊤";
      case "bottom":
        return "⊥";
      case "non":
        return `¬${ecrire(x.c, "unaire")}`;
      case "existe":
        return `∃${x.role}.${ecrire(x.c, "unaire")}`;
      case "tout":
        return `∀${x.role}.${ecrire(x.c, "unaire")}`;
      case "et": {
        const s = `${ecrire(x.g, "etG")} ⊓ ${ecrire(x.d, "etD")}`;
        return contexte === "etD" || contexte === "unaire" ? `(${s})` : s;
      }
      case "ou": {
        const s = `${ecrire(x.g, "ouG")} ⊔ ${ecrire(x.d, "ouD")}`;
        return contexte === "haut" || contexte === "ouG" ? s : `(${s})`;
      }
    }
  };
  return ecrire(c, "haut");
}

/* ---------- Interprétations sur un modèle fini ---------- */

export type Modele = {
  domaine: string[];
  /** Pour chaque concept atomique : les éléments du domaine qui l'ont. */
  concepts: Record<string, string[]>;
  /** Pour chaque rôle : les couples (a, b) de la relation. */
  roles: Record<string, [string, string][]>;
};

/** Un modèle bien formé : domaine non vide et sans doublon, extensions et rôles sur le domaine. Renvoie une erreur ou null. */
export function verifierModele(m: Modele): string | null {
  if (m.domaine.length === 0) return "Le domaine d'une interprétation doit être non vide.";
  if (new Set(m.domaine).size !== m.domaine.length) return "Le domaine contient un élément en double.";
  for (const [a, l] of Object.entries(m.concepts)) for (const x of l) if (!m.domaine.includes(x)) return `L'élément ${x} du concept ${a} n'est pas dans le domaine.`;
  for (const [r, l] of Object.entries(m.roles)) for (const [x, y] of l) if (!m.domaine.includes(x) || !m.domaine.includes(y)) return `Le couple (${x}, ${y}) du rôle ${r} sort du domaine.`;
  return null;
}

/** L'extension d'un concept dans un modèle (les éléments qui l'ont, dans l'ordre du domaine). */
export function extensionConcept(c: Concept, m: Modele): string[] {
  const d = m.domaine;
  switch (c.t) {
    case "atome":
      return d.filter((x) => (m.concepts[c.nom] ?? []).includes(x));
    case "top":
      return [...d];
    case "bottom":
      return [];
    case "non": {
      const e = extensionConcept(c.c, m);
      return d.filter((x) => !e.includes(x));
    }
    case "et": {
      const e = extensionConcept(c.d, m);
      return extensionConcept(c.g, m).filter((x) => e.includes(x));
    }
    case "ou": {
      const a = extensionConcept(c.g, m);
      const b = extensionConcept(c.d, m);
      return d.filter((x) => a.includes(x) || b.includes(x));
    }
    case "existe": {
      const e = extensionConcept(c.c, m);
      const r = m.roles[c.role] ?? [];
      return d.filter((x) => r.some(([a, b]) => a === x && e.includes(b)));
    }
    case "tout": {
      const e = extensionConcept(c.c, m);
      const r = m.roles[c.role] ?? [];
      return d.filter((x) => r.every(([a, b]) => a !== x || e.includes(b)));
    }
  }
}

export const satisfaitConcept = (c: Concept, m: Modele, x: string): boolean => extensionConcept(c, m).includes(x);

/** Décrit un modèle en une ligne par concept et par rôle (pour l'affichage). */
export function decrireModele(m: Modele): string {
  const l = [`Δ = {${m.domaine.join(", ")}}`];
  for (const a of Object.keys(m.concepts).sort()) l.push(`${a} = {${m.concepts[a].join(", ")}}`);
  for (const r of Object.keys(m.roles).sort()) l.push(`${r} = {${m.roles[r].map(([a, b]) => `(${a}, ${b})`).join(", ")}}`);
  return l.join(" ; ");
}

/* ---------- TBox acyclique ---------- */

export type Definition = {
  nom: string;
  /** « equiv » : A ≡ C (définition complète). « inclus » : A ⊑ C (définition partielle : A est un C, mais pas seulement). */
  genre: "equiv" | "inclus";
  concept: Concept;
};
export type TBox = Definition[];

function nomsDefinis(c: Concept, defs: Map<string, Definition>): string[] {
  return atomes(c).filter((a) => defs.has(a));
}

/** Une TBox acyclique simple : chaque nom est défini une fois, sans cycle. Renvoie l'ordre de dépliage (des plus simples aux plus dépendants). */
export function verifierTBox(t: TBox): Resultat<string[]> {
  const defs = new Map<string, Definition>();
  for (const d of t) {
    if (defs.has(d.nom)) return { ok: false, erreur: `Le nom « ${d.nom} » est défini deux fois : une TBox acyclique simple définit chaque nom une seule fois.` };
    defs.set(d.nom, d);
  }
  const etat = new Map<string, "en cours" | "fait">();
  const ordre: string[] = [];
  const visiter = (nom: string, chemin: string[]): string | null => {
    if (etat.get(nom) === "fait") return null;
    if (etat.get(nom) === "en cours") return `Définition cyclique : ${[...chemin.slice(chemin.indexOf(nom)), nom].join(" → ")}.`;
    etat.set(nom, "en cours");
    for (const d of nomsDefinis(defs.get(nom)!.concept, defs)) {
      const e = visiter(d, [...chemin, nom]);
      if (e) return e;
    }
    etat.set(nom, "fait");
    ordre.push(nom);
    return null;
  };
  for (const d of t) {
    const e = visiter(d.nom, []);
    if (e) return { ok: false, erreur: e };
  }
  return { ok: true, valeur: ordre };
}

const etoile = (nom: string) => `${nom}*`;

/** Déplie un concept : chaque nom défini est remplacé par sa définition (A ⊑ C devient A* ⊓ C, avec A* un atome frais). */
export function deplier(c: Concept, t: TBox): Concept {
  const v = verifierTBox(t);
  if (!v.ok) throw new Error(v.erreur);
  const defs = new Map(t.map((d) => [d.nom, d]));
  const memo = new Map<string, Concept>();
  const remplacer = (x: Concept): Concept => {
    switch (x.t) {
      case "atome": {
        const d = defs.get(x.nom);
        if (!d) return x;
        const dejaFait = memo.get(x.nom);
        if (dejaFait) return dejaFait;
        const corps = remplacer(d.concept);
        const r = d.genre === "equiv" ? corps : et(atome(etoile(d.nom)), corps);
        memo.set(x.nom, r);
        return r;
      }
      case "top":
      case "bottom":
        return x;
      case "non":
        return non(remplacer(x.c));
      case "et":
        return et(remplacer(x.g), remplacer(x.d));
      case "ou":
        return ou(remplacer(x.g), remplacer(x.d));
      case "existe":
        return existe(x.role, remplacer(x.c));
      case "tout":
        return tout(x.role, remplacer(x.c));
    }
  };
  return remplacer(c);
}

/** Lit « A ≡ C » ou « A ⊑ C » (aussi « = », « := », « <= »). */
export function lireDefinition(source: string): Resultat<Definition> {
  const m = /^\s*([\p{L}][\p{L}\p{N}_']*)\s*(≡|:=|=|⊑|<=)\s*([\s\S]+)$/u.exec(source);
  if (!m) return { ok: false, erreur: `« ${source} » n'est pas un axiome : on attend « Nom ≡ Concept » ou « Nom ⊑ Concept ».` };
  const c = lireConcept(m[3]);
  if (!c.ok) return c;
  return { ok: true, valeur: { nom: m[1], genre: m[2] === "⊑" || m[2] === "<=" ? "inclus" : "equiv", concept: c.valeur } };
}

export function ecrireDefinition(d: Definition): string {
  return `${d.nom} ${d.genre === "equiv" ? "≡" : "⊑"} ${ecrireConcept(d.concept)}`;
}

/** Un modèle satisfait-il la TBox ? Renvoie la première définition violée, ou null. */
export function definitionViolee(m: Modele, t: TBox): Definition | null {
  for (const d of t) {
    const a = extensionConcept(atome(d.nom), m);
    const c = extensionConcept(d.concept, m);
    const ok = d.genre === "equiv" ? a.length === c.length && a.every((x) => c.includes(x)) : a.every((x) => c.includes(x));
    if (!ok) return d;
  }
  return null;
}

/* ---------- ABox ---------- */

export type Assertion = { t: "concept"; individu: string; concept: Concept } | { t: "role"; role: string; de: string; vers: string };
export type ABox = Assertion[];

export const assertionConcept = (individu: string, c: Concept): Assertion => ({ t: "concept", individu, concept: c });
export const assertionRole = (role: string, de: string, vers: string): Assertion => ({ t: "role", role, de, vers });

/** Lit « Médecin(alice) », « aEnfant(alice, bob) » ou « (Humain ⊓ ∃aEnfant.Médecin)(alice) ». */
export function lireAssertion(source: string): Resultat<Assertion> {
  const s = source.trim();
  const r = /^([\p{L}][\p{L}\p{N}_']*)\s*\(\s*([\p{L}][\p{L}\p{N}_']*)\s*,\s*([\p{L}][\p{L}\p{N}_']*)\s*\)$/u.exec(s);
  if (r) return { ok: true, valeur: assertionRole(r[1], r[2], r[3]) };
  const m = /^([\s\S]*)\(\s*([\p{L}][\p{L}\p{N}_']*)\s*\)$/u.exec(s);
  if (!m || m[1].trim() === "") return { ok: false, erreur: `« ${source} » n'est pas une assertion : on attend « C(a) » ou « r(a, b) ».` };
  const c = lireConcept(m[1]);
  if (!c.ok) return c;
  return { ok: true, valeur: assertionConcept(m[2], c.valeur) };
}

export function ecrireAssertion(a: Assertion): string {
  if (a.t === "role") return `${a.role}(${a.de}, ${a.vers})`;
  const s = ecrireConcept(a.concept);
  return a.concept.t === "atome" || a.concept.t === "top" || a.concept.t === "bottom" ? `${s}(${a.individu})` : `(${s})(${a.individu})`;
}

/** Le premier axiome de l'ABox qu'un modèle ne satisfait pas (les individus sont les éléments de même nom), ou null. */
export function assertionViolee(m: Modele, abox: ABox): Assertion | null {
  for (const a of abox) {
    if (a.t === "concept") {
      if (!satisfaitConcept(a.concept, m, a.individu)) return a;
    } else if (!(m.roles[a.role] ?? []).some(([x, y]) => x === a.de && y === a.vers)) return a;
  }
  return null;
}

/* ---------- Le tableau ---------- */

type Etiquettes = Map<string, Concept>;
type Etat = { noeuds: Map<string, Etiquettes>; aretes: [string, string, string][]; compteur: number };
type Contexte = { pas: number; budget: number; trace: string[]; clashs: Set<string> };

class BudgetEpuise extends Error {}

const cle = (c: Concept) => ecrireConcept(c);

function copier(e: Etat): Etat {
  return { noeuds: new Map([...e.noeuds].map(([k, v]) => [k, new Map(v)])), aretes: e.aretes.map((a) => [...a] as [string, string, string]), compteur: e.compteur };
}

function noter(ctx: Contexte, s: string) {
  if (ctx.trace.length < 400) ctx.trace.push(s);
}

function compter(ctx: Contexte) {
  if (++ctx.pas > ctx.budget) throw new BudgetEpuise();
}

function ajouter(e: Etat, n: string, c: Concept): boolean {
  if (c.t === "top") return false;
  const l = e.noeuds.get(n)!;
  const k = cle(c);
  if (l.has(k)) return false;
  l.set(k, c);
  return true;
}

function successeurs(e: Etat, n: string, r: string): string[] {
  return e.aretes.filter(([rr, a]) => rr === r && a === n).map(([, , b]) => b);
}

/** Les ⊓ et les ∀ jusqu'à saturation ; renvoie faux en cas de clash. */
function fermer(e: Etat, ctx: Contexte): boolean {
  let change = true;
  while (change) {
    change = false;
    for (const [n, l] of [...e.noeuds]) {
      for (const [, c] of [...l]) {
        compter(ctx);
        if (c.t === "et") {
          if (ajouter(e, n, c.g) || ajouter(e, n, c.d)) {
            change = true;
            noter(ctx, `Règle ⊓ en ${n} : ${ecrireConcept(c)} donne ${ecrireConcept(c.g)} et ${ecrireConcept(c.d)}.`);
          }
        } else if (c.t === "tout") {
          for (const y of successeurs(e, n, c.role)) {
            if (ajouter(e, y, c.c)) {
              change = true;
              noter(ctx, `Règle ∀ : ${n} a ${ecrireConcept(c)} et ${c.role}(${n}, ${y}), donc ${ecrireConcept(c.c)} en ${y}.`);
            }
          }
        }
      }
    }
  }
  for (const [n, l] of e.noeuds) {
    if (l.has("⊥")) {
      const msg = `Clash en ${n} : ⊥.`;
      ctx.clashs.add(msg);
      noter(ctx, msg);
      return false;
    }
    for (const [, c] of l) {
      if (c.t === "non" && c.c.t === "atome" && l.has(c.c.nom)) {
        const msg = `Clash en ${n} : ${c.c.nom} et ¬${c.c.nom}.`;
        ctx.clashs.add(msg);
        noter(ctx, msg);
        return false;
      }
    }
  }
  return true;
}

/** Développe l'état jusqu'à un tableau complet sans clash, ou renvoie null. */
function developper(e: Etat, ctx: Contexte): Etat | null {
  for (;;) {
    if (!fermer(e, ctx)) return null;
    // Règle ⊔ : on branche.
    for (const [n, l] of e.noeuds) {
      for (const [, c] of l) {
        if (c.t === "ou" && !l.has(cle(c.g)) && !l.has(cle(c.d)) && c.g.t !== "top" && c.d.t !== "top") {
          noter(ctx, `Règle ⊔ en ${n} : ${ecrireConcept(c)} ; on essaie ${ecrireConcept(c.g)}, puis ${ecrireConcept(c.d)}.`);
          for (const choix of [c.g, c.d]) {
            compter(ctx);
            const f = copier(e);
            ajouter(f, n, choix);
            const r = developper(f, ctx);
            if (r) return r;
            noter(ctx, `Retour en arrière : la branche ${ecrireConcept(choix)} en ${n} échoue.`);
          }
          return null;
        }
      }
    }
    // Règle ∃ : on crée les successeurs manquants.
    let cree = false;
    for (const [n, l] of [...e.noeuds]) {
      for (const [, c] of [...l]) {
        if (c.t !== "existe") continue;
        compter(ctx);
        const satisfait = successeurs(e, n, c.role).some((y) => c.c.t === "top" || e.noeuds.get(y)!.has(cle(c.c)));
        if (satisfait) continue;
        let id = `x${e.compteur++}`;
        while (e.noeuds.has(id)) id = `x${e.compteur++}`;
        e.noeuds.set(id, new Map());
        e.aretes.push([c.role, n, id]);
        ajouter(e, id, c.c);
        cree = true;
        noter(ctx, `Règle ∃ en ${n} : ${ecrireConcept(c)} ; on crée ${id} avec ${c.role}(${n}, ${id}) et ${ecrireConcept(c.c)}.`);
      }
    }
    if (!cree) return e;
  }
}

function modeleDe(e: Etat, t: TBox): Modele {
  const domaine = [...e.noeuds.keys()];
  const concepts: Record<string, string[]> = {};
  for (const [n, l] of e.noeuds) {
    for (const [, c] of l) if (c.t === "atome") (concepts[c.nom] ??= []).push(n);
  }
  const roles: Record<string, [string, string][]> = {};
  for (const [r, a, b] of e.aretes) (roles[r] ??= []).push([a, b]);
  const m: Modele = { domaine, concepts, roles };
  // On redonne leur sens aux noms définis : A ≡ C vaut C ; A ⊑ C vaut A* ∩ C ; les atomes frais A* disparaissent.
  const ordre = verifierTBox(t);
  if (ordre.ok) {
    const defs = new Map(t.map((d) => [d.nom, d]));
    for (const nom of ordre.valeur) {
      const d = defs.get(nom)!;
      const corps = extensionConcept(d.concept, m);
      const base = d.genre === "equiv" ? corps : corps.filter((x) => (m.concepts[etoile(nom)] ?? []).includes(x));
      m.concepts[nom] = base;
    }
    for (const nom of Object.keys(m.concepts)) if (nom.endsWith("*")) delete m.concepts[nom];
  }
  for (const nom of Object.keys(m.concepts)) if (m.concepts[nom].length === 0) delete m.concepts[nom];
  return m;
}

export type VerdictDL = "oui" | "non" | "inconnu";

export type ResultatTableau = {
  verdict: VerdictDL;
  /** Un modèle témoin, vérifié, quand le verdict est « oui ». */
  modele?: Modele;
  /** L'élément du modèle qui est un témoin (pour la satisfiabilité d'un concept). */
  racine?: string;
  /** Le journal des règles appliquées, en français. */
  trace: string[];
  /** Les clashs rencontrés (toutes les branches échouent quand le verdict est « non »). */
  clashs: string[];
};

function lancer(etat: Etat, tbox: TBox, budget: number, verif: (m: Modele) => boolean, racine?: string): ResultatTableau {
  const ctx: Contexte = { pas: 0, budget, trace: [], clashs: new Set() };
  let fin: Etat | null;
  try {
    fin = developper(etat, ctx);
  } catch (err) {
    if (err instanceof BudgetEpuise) return { verdict: "inconnu", trace: ctx.trace, clashs: [...ctx.clashs] };
    throw err;
  }
  if (!fin) return { verdict: "non", trace: ctx.trace, clashs: [...ctx.clashs] };
  const m = modeleDe(fin, tbox);
  if (verifierModele(m) !== null || definitionViolee(m, tbox) !== null || !verif(m)) {
    // Ne devrait jamais arriver : on préfère ne pas conclure plutôt que de donner un faux témoin.
    return { verdict: "inconnu", trace: ctx.trace, clashs: [...ctx.clashs] };
  }
  const res: ResultatTableau = { verdict: "oui", modele: m, trace: ctx.trace, clashs: [] };
  if (racine !== undefined) res.racine = racine;
  return res;
}

function verifierOuLever(t: TBox) {
  const v = verifierTBox(t);
  if (!v.ok) throw new Error(v.erreur);
}

/** C est-il satisfiable (par rapport à une TBox acyclique éventuelle) ? Méthode des tableaux d'ALC. */
export function satisfiable(c: Concept, tbox: TBox = [], budget = 50000): ResultatTableau {
  verifierOuLever(tbox);
  const forme = nnf(deplier(c, tbox));
  const etat: Etat = { noeuds: new Map([["x0", new Map()]]), aretes: [], compteur: 1 };
  ajouter(etat, "x0", forme);
  return lancer(etat, tbox, budget, (m) => satisfaitConcept(c, m, "x0"), "x0");
}

export type ResultatSubsomption = { verdict: VerdictDL; /** Si C ⊑ D est faux : un modèle où un élément est un C sans être un D. */ contreModele?: Modele; temoin?: string; trace: string[]; clashs: string[] };

/** C ⊑ D ? Par l'insatisfiabilité de C ⊓ ¬D. */
export function subsume(c: Concept, d: Concept, tbox: TBox = [], budget = 50000): ResultatSubsomption {
  const r = satisfiable(et(c, non(d)), tbox, budget);
  const res: ResultatSubsomption = { verdict: r.verdict === "oui" ? "non" : r.verdict === "non" ? "oui" : "inconnu", trace: r.trace, clashs: r.clashs };
  if (r.verdict === "oui" && r.modele) {
    res.contreModele = r.modele;
    res.temoin = r.racine;
  }
  return res;
}

export const equivalents = (c: Concept, d: Concept, tbox: TBox = []): VerdictDL => {
  const a = subsume(c, d, tbox).verdict;
  const b = subsume(d, c, tbox).verdict;
  return a === "non" || b === "non" ? "non" : a === "oui" && b === "oui" ? "oui" : "inconnu";
};

/** C et D sont-ils disjoints (C ⊓ D insatisfiable) ? */
export const disjoints = (c: Concept, d: Concept, tbox: TBox = []): VerdictDL => {
  const r = satisfiable(et(c, d), tbox).verdict;
  return r === "oui" ? "non" : r === "non" ? "oui" : "inconnu";
};

/** L'ABox (avec la TBox) est-elle cohérente ? Tableau avec les individus nommés ; le modèle rendu les nomme par leur nom. */
export function coherenceABox(abox: ABox, tbox: TBox = [], budget = 50000): ResultatTableau {
  verifierOuLever(tbox);
  const etat: Etat = { noeuds: new Map(), aretes: [], compteur: 1 };
  const individu = (a: string) => {
    if (!etat.noeuds.has(a)) etat.noeuds.set(a, new Map());
  };
  for (const a of abox) {
    if (a.t === "concept") individu(a.individu);
    else {
      individu(a.de);
      individu(a.vers);
    }
  }
  if (etat.noeuds.size === 0) etat.noeuds.set("x0", new Map());
  for (const a of abox) {
    if (a.t === "concept") ajouter(etat, a.individu, nnf(deplier(a.concept, tbox)));
    else if (!etat.aretes.some(([r, x, y]) => r === a.role && x === a.de && y === a.vers)) etat.aretes.push([a.role, a.de, a.vers]);
  }
  return lancer(etat, tbox, budget, (m) => assertionViolee(m, abox) === null);
}

/** L'individu a est-il une instance de C, étant donné l'ABox ? Oui si ABox ∪ {¬C(a)} est incohérente. */
export function estInstance(abox: ABox, a: string, c: Concept, tbox: TBox = [], budget = 50000): VerdictDL {
  const r = coherenceABox([...abox, assertionConcept(a, non(c))], tbox, budget).verdict;
  return r === "oui" ? "non" : r === "non" ? "oui" : "inconnu";
}

/* ---------- Traduction vers le premier ordre ---------- */

const VARIABLES = ["x", "y", "z", "u", "v", "w"];
const variable = (profondeur: number) => (profondeur < VARIABLES.length ? VARIABLES[profondeur] : `x${profondeur}`);

/** La traduction standard en logique du premier ordre : A ↦ A(x), ∃r.C ↦ ∃y(r(x, y) ∧ …), ∀r.C ↦ ∀y(r(x, y) → …). `terme` : variable ou individu. */
export function versPremierOrdre(c: Concept, terme = "x"): string {
  const base = VARIABLES.indexOf(terme);
  const tr = (x: Concept, t: string, p: number): { s: string; bin: boolean } => {
    switch (x.t) {
      case "atome":
        return { s: `${x.nom}(${t})`, bin: false };
      case "top":
        return { s: "⊤", bin: false };
      case "bottom":
        return { s: "⊥", bin: false };
      case "non": {
        const i = tr(x.c, t, p);
        return { s: `¬${i.bin ? `(${i.s})` : i.s}`, bin: false };
      }
      case "et":
      case "ou": {
        const g = tr(x.g, t, p);
        const d = tr(x.d, t, p);
        const op = x.t === "et" ? "∧" : "∨";
        return { s: `${g.bin ? `(${g.s})` : g.s} ${op} ${d.bin ? `(${d.s})` : d.s}`, bin: true };
      }
      case "existe":
      case "tout": {
        const v = variable(p + 1);
        const i = tr(x.c, v, p + 1);
        const corps = i.bin ? `(${i.s})` : i.s;
        return x.t === "existe" ? { s: `∃${v}(${x.role}(${t}, ${v}) ∧ ${corps})`, bin: false } : { s: `∀${v}(${x.role}(${t}, ${v}) → ${corps})`, bin: false };
      }
    }
  };
  return tr(c, terme, base < 0 ? 0 : base).s;
}

/** Une définition en logique du premier ordre : ∀x(A(x) ↔ …) ou ∀x(A(x) → …). */
export function definitionVersPremierOrdre(d: Definition): string {
  const corps = versPremierOrdre(d.concept);
  return `∀x(${d.nom}(x) ${d.genre === "equiv" ? "↔" : "→"} ${needsParens(corps) ? `(${corps})` : corps})`;
}

/** Vrai si la formule a un connecteur binaire au niveau de tête (qu'il faut donc parenthéser). */
function needsParens(s: string): boolean {
  let profondeur = 0;
  for (const ch of s) {
    if (ch === "(") profondeur++;
    else if (ch === ")") profondeur--;
    else if (profondeur === 0 && (ch === "∧" || ch === "∨")) return true;
  }
  return false;
}

export function assertionVersPremierOrdre(a: Assertion): string {
  return a.t === "role" ? `${a.role}(${a.de}, ${a.vers})` : versPremierOrdre(a.concept, a.individu);
}
