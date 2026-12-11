/*
 * L'analyseur : du texte tapé à l'arbre de la formule, pour chacune des logiques de l'espace.
 *
 * Conventions (les mêmes que dans le cours) :
 *   • priorités, de la plus forte à la plus faible : opérateurs à un argument (¬, □, ◇, ∀x, ∃x, G, K_a…),
 *     puis U R W S, puis ∧ (et ↑, ⊗, ∘), puis ∨ (et ⊕, ↓), puis → (et ⥽, □→, ◇→), puis ↔ ;
 *   • → s'associe à droite (p → q → r se lit p → (q → r)) ; ∧, ∨ et ⊕ à gauche ;
 *   • ↔, ↑, ↓ et les autres demandent des parenthèses quand on les enchaîne, et on ne mélange pas sans
 *     parenthèses deux connecteurs de même niveau (p ∧ q ↑ r est refusé) ;
 *   • un quantificateur porte sur la plus petite formule qui le suit : ∀x Fx → Gx se lit (∀x Fx) → Gx.
 *     Pour une portée plus large : ∀x(Fx → Gx), ou la notation des mathématiciens ∀x, Fx → Gx.
 */
import {
  type Formule,
  type OpBinaire,
  type OpUnaire,
  type Programme,
  type Quantificateur,
  type Sequent,
  type Terme,
} from "./ast";
import { ErreurSyntaxe, type Jeton, lexer } from "./lexeur";
import { estVariableIndividu, type Langage, type LangageId, LANGAGES, LETTRES_FONCTIONS } from "./langages";
import { BINAIRES, INDICE_LETTRE, INDICES, METAVARIABLES, MOTS, PROGRAMMES_GRECS, UNAIRES } from "./symboles";

export { ErreurSyntaxe };

export type ErreurAnalyse = { message: string; debut: number; fin: number };
export type Analyse<T> = { ok: true; valeur: T } | { ok: false; erreur: ErreurAnalyse };

type Assoc = "g" | "d" | "n";
type InfoBinaire = { op: OpBinaire; prec: number; assoc: Assoc };

const PRIORITES: Record<OpBinaire, [number, Assoc]> = {
  U: [60, "n"],
  R: [60, "n"],
  W: [60, "n"],
  S: [60, "n"],
  AU: [60, "n"],
  EU: [60, "n"],
  et: [50, "g"],
  fusion: [50, "g"],
  fet: [50, "g"],
  nand: [50, "n"],
  ou: [40, "g"],
  xor: [40, "g"],
  fou: [40, "g"],
  nor: [40, "n"],
  imp: [30, "d"],
  strict: [30, "n"],
  cf: [30, "n"],
  cfp: [30, "n"],
  eq: [20, "n"],
};
export const priorite = (op: OpBinaire) => PRIORITES[op][0];
export const associativite = (op: OpBinaire) => PRIORITES[op][1];

/** Une « unité » d'un mot : une lettre, son indice éventuel, ses primes. */
const UNITE = /^[A-Za-zÀ-ÖØ-öø-ÿŒœͰ-Ͽ](?:_\{[^}]*\}|_[A-Za-z0-9][0-9]*|[0-9₀-₉]+|[ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ])?'*/;

/** « p1 », « p_1 », « p_{12} » → « p₁ », « p₁₂ » ; les primes restent. */
export function normaliserNom(brut: string): string {
  let s = brut.replace(/_\{([^}]*)\}/g, "_$1");
  s = s.replace(/_([0-9]+)/g, (_m, d: string) => d.replace(/[0-9]/g, (c) => INDICES[Number(c)]));
  s = s.replace(/^([A-Za-zͰ-Ͽ])([0-9]+)/, (_m, l: string, d: string) => l + d.replace(/[0-9]/g, (c) => INDICES[Number(c)]));
  return s;
}

/** L'indice d'un opérateur indicé : « K_a » → « a », « Kₐ » → « a », « K_{a,b} » → « a,b », « K1 » → « 1 ». */
function indiceDe(reste: string): string {
  if (!reste) return "";
  if (reste.startsWith("_{")) return reste.slice(2, -1).replace(/\s+/g, "");
  if (reste.startsWith("_")) return reste.slice(1);
  if (INDICE_LETTRE[reste[0]]) return INDICE_LETTRE[reste[0]] + reste.slice(1);
  return reste.replace(/[₀-₉]/g, (c) => String(INDICES.indexOf(c)));
}

const PAR_SYMBOLE_UNAIRE: Record<string, OpUnaire> = { "¬": "non", "~": "non", "-": "non", "!": "non", "□": "nec", "◇": "pos" };
const PAR_SYMBOLE_BINAIRE: Record<string, OpBinaire> = {
  "∧": "et",
  "&": "et",
  "^": "et",
  "·": "et",
  "∨": "ou",
  "|": "ou",
  "→": "imp",
  "↔": "eq",
  "⊕": "xor",
  "↑": "nand",
  "↓": "nor",
  "⥽": "strict",
  "∘": "fusion",
  "⊗": "fet",
  "□→": "cf",
  "◇→": "cfp",
};
const MOTS_BINAIRES: Record<string, OpBinaire> = { et: "et", ou: "ou", v: "ou", implique: "imp", ssi: "eq", xor: "xor", nand: "nand", nor: "nor" };
const RELATIONS = new Set(["=", "≠", "<", ">", "≤", "≥", "∈", "∉", "⊆"]);

class Analyseur {
  private i = 0;
  /** Dans un séquent, la virgule sépare les formules (elle ne sert pas de séparateur de portée). */
  sequent = false;

  constructor(
    private jetons: Jeton[],
    private L: Langage,
  ) {}

  /* ---------- Outils ---------- */

  private get j(): Jeton {
    return this.jetons[this.i];
  }
  /** Le jeton courant, relu (sans le rétrécissement de type d'une vérification précédente). */
  private courant(): Jeton {
    return this.jetons[this.i];
  }
  private suivant(n = 1): Jeton {
    return this.jetons[Math.min(this.i + n, this.jetons.length - 1)];
  }
  private avancer(): Jeton {
    const j = this.j;
    if (j.k !== "fin") this.i++;
    return j;
  }
  private estSym(v: string, j = this.j) {
    return j.k === "sym" && j.v === v;
  }
  private erreur(message: string, j = this.j): never {
    throw new ErreurSyntaxe(message, j.debut, j.fin);
  }
  private attendre(v: string, message: string) {
    if (!this.estSym(v)) this.erreur(message);
    this.avancer();
  }
  /** Détache la première unité du mot courant ; le reste du mot redevient un jeton. */
  private detacher(): string {
    const j = this.j;
    const m = UNITE.exec(j.v);
    const n = m ? m[0].length : 1;
    const tete = j.v.slice(0, n);
    const reste = j.v.slice(n);
    const nouveaux: Jeton[] = [{ k: "mot", v: tete, debut: j.debut, fin: j.debut + n }];
    if (reste) nouveaux.push({ k: "mot", v: reste, debut: j.debut + n, fin: j.fin });
    this.jetons.splice(this.i, 1, ...nouveaux);
    this.avancer();
    return tete;
  }
  /** Détache un nombre fixe de caractères en tête du mot courant. */
  private detacherN(n: number): string {
    const j = this.j;
    const tete = j.v.slice(0, n);
    const reste = j.v.slice(n);
    const nouveaux: Jeton[] = [{ k: "mot", v: tete, debut: j.debut, fin: j.debut + n }];
    if (reste) nouveaux.push({ k: "mot", v: reste, debut: j.debut + n, fin: j.fin });
    this.jetons.splice(this.i, 1, ...nouveaux);
    this.avancer();
    return tete;
  }

  private debutFormule(j = this.j): boolean {
    if (j.k === "mot") return true;
    if (j.k !== "sym") return false;
    return ["(", "[", "⟨", "<", "¬", "~", "-", "!", "□", "◇", "∀", "∃", "∃!", "⊤", "⊥"].includes(j.v);
  }

  /* ---------- Formules ---------- */

  /** Un terme qui occupe toute la source (« x = f(y) » n'est pas un terme). */
  termeComplet(): Terme {
    const t = this.terme();
    if (this.j.k !== "fin") this.erreur(`Ce n'est pas un terme seul : « ${this.j.v} » est en trop.`);
    return t;
  }

  formuleComplete(): Formule {
    const f = this.formule(0);
    if (this.j.k !== "fin") {
      if (this.estSym(")")) this.erreur("Parenthèse fermante en trop.");
      if (this.estSym("≡"))
        this.erreur("≡ n'est pas un connecteur : c'est la relation d'équivalence logique entre deux formules (métalangage). Pour le biconditionnel, écris ↔.");
      if (this.estSym("⊢") || this.estSym("⊨")) this.erreur(`${this.j.v} sépare des hypothèses d'une conclusion : ce n'est pas un connecteur.`);
      if (this.debutFormule()) this.erreur("Il manque un connecteur entre deux formules.");
      this.erreur(`Symbole inattendu : « ${this.j.v} ».`);
    }
    return f;
  }

  formule(min: number, parent?: OpBinaire): Formule {
    let g = this.prefixe();
    let precedent: OpBinaire | undefined;
    for (;;) {
      const info = this.binaire();
      if (!info || info.prec < min) break;
      // Deux connecteurs différents au même niveau, sans parenthèses : ambigu.
      const voisin = precedent ?? (info.prec === min ? parent : undefined);
      if (voisin && voisin !== info.op && priorite(voisin) === info.prec)
        this.erreur(`Ajoute des parenthèses : on n'enchaîne pas ${BINAIRES[voisin].glyphe} et ${BINAIRES[info.op].glyphe} sans dire lequel porte sur l'autre.`);
      if (info.assoc === "n" && (precedent === info.op || (info.prec === min && parent === info.op)))
        this.erreur(`Ajoute des parenthèses : ${BINAIRES[info.op].glyphe} enchaîné deux fois est ambigu (par exemple (p ${BINAIRES[info.op].glyphe} q) ${BINAIRES[info.op].glyphe} r ou p ${BINAIRES[info.op].glyphe} (q ${BINAIRES[info.op].glyphe} r)).`);
      this.consommerBinaire();
      if (!this.debutFormule()) this.erreur(`Il manque une formule après ${BINAIRES[info.op].glyphe}.`);
      const d = info.assoc === "d" ? this.formule(info.prec, info.op) : this.formule(info.prec + 1, info.op);
      g = { t: "bin", op: info.op, g, d };
      precedent = info.op;
    }
    return g;
  }

  /** Le connecteur binaire qui commence au jeton courant, sans le consommer. */
  private binaire(): InfoBinaire | null {
    const j = this.j;
    let op: OpBinaire | undefined;
    if (j.k === "sym") {
      if (j.v === "□" && this.estSym("→", this.suivant()) && this.suivant().debut === j.fin) op = "cf";
      else if (j.v === "◇" && this.estSym("→", this.suivant()) && this.suivant().debut === j.fin) op = "cfp";
      else op = PAR_SYMBOLE_BINAIRE[j.v];
      if (op === "xor" && this.L.binaires.includes("fou") && !this.L.binaires.includes("xor")) op = "fou";
      if (j.v === "≡") return null;
    } else if (j.k === "mot") {
      const bas = j.v.toLowerCase();
      if (MOTS_BINAIRES[bas] && j.v === bas) op = MOTS_BINAIRES[bas];
      else {
        const lettre = j.v[0];
        const parLettre = this.L.lettres[lettre];
        if (parLettre && (Object.hasOwn(PRIORITES, parLettre) as boolean)) op = parLettre as OpBinaire;
      }
    }
    if (!op) return null;
    if (!this.L.binaires.includes(op)) {
      if (op === "fou" || op === "xor") return null;
      this.erreur(`Le connecteur ${BINAIRES[op].glyphe} (${BINAIRES[op].nom}) n'existe pas dans le langage de la ${this.L.nom}.`);
    }
    const [prec, assoc] = PRIORITES[op];
    return { op, prec, assoc };
  }

  private consommerBinaire() {
    const j = this.j;
    if (j.k === "sym" && (j.v === "□" || j.v === "◇") && this.estSym("→", this.suivant())) {
      this.avancer();
      this.avancer();
      return;
    }
    if (j.k === "mot") {
      const bas = j.v.toLowerCase();
      if (MOTS_BINAIRES[bas] && j.v === bas) {
        this.avancer();
        return;
      }
      this.detacherN(1);
      return;
    }
    this.avancer();
  }

  /** Une formule sans connecteur binaire en tête : atome, négation, modalité, quantification, parenthèses. */
  prefixe(): Formule {
    const j = this.j;
    if (j.k === "fin") this.erreur("La formule est incomplète : il manque une formule ici.");
    if (j.k === "sym") return this.prefixeSymbole(j);
    return this.prefixeMot(j);
  }

  private prefixeSymbole(j: Jeton): Formule {
    switch (j.v) {
      case "(":
        return this.parentheses();
      case "[":
        if (this.L.programmes || this.L.annonces) return this.boiteCrochets(true);
        return this.parentheses("[", "]");
      case "⟨":
        return this.boiteCrochets(false);
      case "<":
        if (this.L.programmes || this.L.annonces) return this.boiteCrochets(false);
        break;
      case "⊤":
        this.avancer();
        return { t: "vrai" };
      case "⊥":
        this.avancer();
        return { t: "faux" };
      case "∀":
      case "∃":
      case "∃!":
        return this.quantification();
      case "□":
      case "◇": {
        const op = PAR_SYMBOLE_UNAIRE[j.v];
        if (!this.L.unaires.includes(op)) this.erreur(`L'opérateur ${j.v} n'existe pas dans le langage de la ${this.L.nom}.`);
        this.avancer();
        return { t: "un", op, f: this.operande(j.v) };
      }
      case "¬":
      case "~":
      case "-":
      case "!": {
        this.avancer();
        return { t: "un", op: "non", f: this.operande("¬") };
      }
      case ")":
        this.erreur("Parenthèse fermante inattendue : il manque une formule avant.");
        break;
      case "≡":
        this.erreur("≡ n'est pas un connecteur : c'est la relation d'équivalence logique entre deux formules (métalangage). Pour le biconditionnel, écris ↔.");
        break;
      case "⊢":
      case "⊨":
        this.erreur(`${j.v} n'est pas un connecteur : il sépare les hypothèses de la conclusion.`);
        break;
    }
    if (PAR_SYMBOLE_BINAIRE[j.v]) this.erreur(`Il manque une formule avant ${PAR_SYMBOLE_BINAIRE[j.v] ? BINAIRES[PAR_SYMBOLE_BINAIRE[j.v]].glyphe : j.v}.`);
    if (/^[0-9]/.test(j.v) || RELATIONS.has(j.v)) return this.atomeTerme();
    return this.erreur(`Symbole inattendu : « ${j.v} ».`);
  }

  private operande(apres: string): Formule {
    if (!this.debutFormule()) this.erreur(`Il manque une formule après ${apres}.`);
    return this.prefixe();
  }

  private parentheses(ouvre = "(", ferme = ")"): Formule {
    const depart = this.i;
    const jOuvre = this.j;
    // Notation ancienne des quantificateurs : (∀x), (∃x), (x).
    if (ouvre === "(" && this.L.premierOrdre) {
      const q = this.quantificateurEntreParentheses();
      if (q) return q;
    }
    this.avancer();
    let premiere: unknown = null;
    try {
      if (this.estSym(ferme)) this.erreur("Parenthèses vides : il manque une formule.");
      const f = this.formule(0);
      if (!this.estSym(ferme)) {
        if (this.j.k === "fin") this.erreur(`Parenthèse ouvrante jamais fermée (il manque « ${ferme} »).`, jOuvre);
        if (this.debutFormule()) this.erreur("Il manque un connecteur entre deux formules.");
        this.erreur(`Il manque « ${ferme} » ici.`);
      }
      this.avancer();
      return f;
    } catch (e) {
      premiere = e;
    }
    // Au premier ordre, « (x + y) = z » commence par un terme entre parenthèses.
    if (this.L.premierOrdre) {
      const apres = this.i;
      this.i = depart;
      try {
        return this.atomeTerme();
      } catch (e2) {
        const e1 = premiere as ErreurSyntaxe;
        const e2s = e2 as ErreurSyntaxe;
        if (e2s instanceof ErreurSyntaxe && e1 instanceof ErreurSyntaxe && e2s.debut > e1.debut) throw e2s;
        this.i = apres;
        throw premiere;
      }
    }
    throw premiere;
  }

  /** (∀x), (∃x), (∃!x) et (x) suivis d'une formule. */
  private quantificateurEntreParentheses(): Formule | null {
    const a = this.suivant();
    const b = this.suivant(2);
    const c = this.suivant(3);
    let q: Quantificateur | null = null;
    let variable: Jeton | null = null;
    if (a.k === "sym" && (a.v === "∀" || a.v === "∃" || a.v === "∃!") && b.k === "mot" && UNITE.exec(b.v)?.[0] === b.v && c.k === "sym" && c.v === ")") {
      q = a.v === "∀" ? "tout" : a.v === "∃" ? "existe" : "unique";
      variable = b;
    } else if (a.k === "mot" && UNITE.exec(a.v)?.[0] === a.v && estVariableIndividu(a.v) && b.k === "sym" && b.v === ")" && this.debutFormule(c)) {
      q = "tout";
      variable = a;
    }
    if (!q || !variable) return null;
    const nom = normaliserNom(variable.v);
    this.i += q === "tout" && variable === a ? 3 : 4;
    return { t: "quant", q, v: nom, f: this.operande(`(${q === "tout" ? "∀" : "∃"}${nom})`) };
  }

  private quantification(): Formule {
    const jq = this.avancer();
    const q: Quantificateur = jq.v === "∀" ? "tout" : jq.v === "∃" ? "existe" : "unique";
    if (!this.L.premierOrdre) this.erreur(`Les quantificateurs n'existent pas dans le langage de la ${this.L.nom}.`, jq);
    if (this.j.k !== "mot") this.erreur(`Il manque la variable après ${jq.v} (par exemple ${jq.v}x).`);
    const brut = this.detacher();
    const v = normaliserNom(brut);
    const majuscule = /^[A-Z]/.test(v);
    if (majuscule) {
      if (!this.L.secondOrdre)
        this.erreur(`${jq.v}${v} quantifie sur une propriété : c'est du second ordre. Au premier ordre, on ne quantifie que sur les individus (x, y, z…).`, this.jetons[this.i - 1]);
    } else if (!estVariableIndividu(v)) {
      this.erreur(`« ${v} » est une constante (a, b, c… nomment des individus précis) : on ne la quantifie pas. Les variables sont u, v, w, x, y, z.`, this.jetons[this.i - 1]);
    }
    // Quantification bornée des mathématiciens : ∀x ∈ E, φ ; ∃x > 0, φ.
    const apresVariable = this.courant();
    if (apresVariable.k === "sym" && ["∈", "<", ">", "≤", "≥", "⊆"].includes(apresVariable.v)) {
      const rel = this.avancer().v;
      const borne = this.terme();
      if (!this.estSym(",") && !this.estSym(".") && !this.estSym(":")) this.erreur(`Après la borne, mets une virgule : ${jq.v}${v} ${rel} …, formule.`);
      this.avancer();
      const restriction: Formule = { t: "pred", nom: rel, args: [{ t: "var", nom: v }, borne] };
      const corps = this.formule(0);
      return { t: "quant", q, v, f: q === "tout" ? { t: "bin", op: "imp", g: restriction, d: corps } : { t: "bin", op: "et", g: restriction, d: corps } };
    }
    // ∀x, φ ou ∀x. φ ou ∀x : φ — la portée va jusqu'au bout.
    if ((this.estSym(",") && !this.sequent) || this.estSym(".") || this.estSym(":")) {
      this.avancer();
      return { t: "quant", q, v, f: this.formule(0) };
    }
    return { t: "quant", q, v, f: this.operande(`${jq.v}${v}`) };
  }

  /** [α]φ, ⟨α⟩φ, [!φ]ψ, ⟨!φ⟩ψ. */
  private boiteCrochets(boite: boolean): Formule {
    const ouvre = this.avancer();
    const ferme = ouvre.v === "[" ? "]" : ouvre.v === "⟨" ? "⟩" : ">";
    if (this.estSym("!")) {
      if (!this.L.annonces) this.erreur("Les annonces publiques [!φ] n'existent que dans la logique épistémique dynamique.", ouvre);
      this.avancer();
      const a = this.formule(0);
      this.attendre(ferme, `Il manque « ${ferme} » à la fin de l'annonce.`);
      return { t: "annonce", boite, a, f: this.operande(boite ? "[!…]" : "⟨!…⟩") };
    }
    if (!this.L.programmes) this.erreur("Les modalités de programme [α] n'existent que dans la logique dynamique.", ouvre);
    const p = this.programme(ferme);
    this.attendre(ferme, `Il manque « ${ferme} » à la fin du programme.`);
    return { t: "prog", boite, p, f: this.operande(boite ? "[…]" : "⟨…⟩") };
  }

  /* ---------- Mots : atomes, opérateurs lettres, prédicats ---------- */

  private prefixeMot(j: Jeton): Formule {
    const w = j.v;
    const bas = w.toLowerCase();
    // Les mots français.
    if (w === bas && Object.hasOwn(MOTS, bas)) {
      const s = MOTS[bas];
      if (s === "¬") {
        this.avancer();
        return { t: "un", op: "non", f: this.operande("non") };
      }
      if (s === "⊤" || s === "⊥") {
        this.avancer();
        return s === "⊤" ? { t: "vrai" } : { t: "faux" };
      }
      if (s === "∀" || s === "∃") {
        this.jetons[this.i] = { ...j, k: "sym", v: s };
        return this.quantification();
      }
      this.erreur(`Il manque une formule avant « ${w} ».`);
    }
    const premiere = w[0];
    // CTL : AX, EX, AF, EF, AG, EG, A[φ U ψ], E[φ U ψ].
    if (this.L.id === "ctl" && (premiere === "A" || premiere === "E")) return this.ctl();
    // Les opérateurs lettres du langage (G, F, H, P, X, O…, K_a, C_G…).
    const parLettre = this.L.lettres[premiere];
    if (parLettre && !Object.hasOwn(PRIORITES, parLettre)) return this.operateurLettre(parLettre as OpUnaire);
    if (parLettre) this.erreur(`Il manque une formule avant ${premiere}.`);
    // Les métavariables φ, ψ, χ…
    if (METAVARIABLES.includes(premiere)) {
      const nom = normaliserNom(this.detacher());
      // φ(x), φ(t) : un schéma de formule où une variable est mise en évidence (premier ordre).
      if (this.L.premierOrdre && this.estSym("(") && this.j.debut === this.jetons[this.i - 1].fin) return { t: "meta", nom, args: this.argumentsEntreParentheses() };
      return { t: "meta", nom };
    }
    if (PROGRAMMES_GRECS.includes(premiere) || /[Ͱ-Ͽ]/.test(premiere))
      this.erreur(`« ${premiere} » n'est pas une formule ici. Les métavariables sont φ, ψ, χ, θ…`);
    if (this.L.premierOrdre) return this.atomePremierOrdre();
    return this.atomePropositionnel();
  }

  private atomePropositionnel(): Formule {
    const j = this.j;
    const unite = UNITE.exec(j.v)?.[0] ?? j.v[0];
    if (/^[0-9]/.test(j.v)) this.erreur("Un nombre n'est pas une formule. Les variables propositionnelles sont des lettres : p, q, r…");
    if (unite.length < j.v.length && /^[a-z]/.test(j.v) && /^[a-z]+$/.test(j.v.slice(0, 2)))
      this.erreur(`« ${j.v} » : une variable propositionnelle est une seule lettre (p, q, r…), avec un indice si besoin (p₁). Pour combiner deux variables, mets un connecteur entre elles.`);
    if (/^[A-Z]/.test(unite) && !this.L.atomesMajuscules)
      this.erreur(`« ${unite} » : dans le langage de la ${this.L.nom}, les variables propositionnelles s'écrivent en minuscules (p, q, r…).`);
    const brut = this.detacher();
    return { t: "atome", nom: normaliserNom(brut) };
  }

  private operateurLettre(op: OpUnaire): Formule {
    const j = this.j;
    if (!this.L.unaires.includes(op)) this.erreur(`L'opérateur ${j.v[0]} n'existe pas dans le langage de la ${this.L.nom}.`);
    if (this.L.agents && ["K", "B", "E", "C", "D"].includes(op)) {
      // L'indice : K_a, Kₐ, K1, Ka (lettre collée), C_{a,b}, C_G.
      const m = /^[A-Z](_\{[^}]*\}|_[A-Za-z0-9][0-9]*|[0-9₀-₉]+|[ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ])?/.exec(j.v);
      const tete = m ? m[0] : j.v[0];
      this.detacherN(tete.length);
      const ag = indiceDe(tete.slice(1));
      return { t: "un", op, f: this.operande(UNAIRES[op].glyphe), ...(ag ? { ag } : {}) };
    }
    this.detacherN(1);
    return { t: "un", op, f: this.operande(UNAIRES[op].glyphe) };
  }

  private ctl(): Formule {
    const j = this.j;
    const q = j.v[0] as "A" | "E";
    const deux = j.v.slice(0, 2);
    if (["AX", "EX", "AF", "EF", "AG", "EG"].includes(deux)) {
      this.detacherN(2);
      return { t: "un", op: deux as OpUnaire, f: this.operande(deux) };
    }
    if (j.v.length === 1 && (this.estSym("[", this.suivant()) || this.estSym("(", this.suivant()))) {
      this.avancer();
      const ouvre = this.avancer().v;
      const ferme = ouvre === "[" ? "]" : ")";
      const g = this.formule(61);
      if (!(this.j.k === "mot" && this.j.v.startsWith("U"))) this.erreur(`Dans ${q}[φ U ψ], il manque « U ».`);
      this.detacherN(1);
      const d = this.formule(61);
      this.attendre(ferme, `Il manque « ${ferme} » pour fermer ${q}[… U …].`);
      return { t: "bin", op: q === "A" ? "AU" : "EU", g, d };
    }
    if (j.v.length === 1 || /^[A-Z]/.test(j.v.slice(1)))
      this.erreur(`En CTL, ${q} doit être suivi d'un opérateur de temps : ${q}X, ${q}F, ${q}G ou ${q}[φ U ψ].`);
    return this.atomePropositionnel();
  }

  /* ---------- Premier ordre ---------- */

  private atomePremierOrdre(): Formule {
    const j = this.j;
    const w = j.v;
    if (/^[A-ZÀ-ÖØ-ÞŒ]/.test(w)) {
      // E! a : le prédicat d'existence de la logique libre.
      if (this.L.existence && w === "E" && this.estSym("!", this.suivant())) {
        this.avancer();
        this.avancer();
        return { t: "pred", nom: "E!", args: [this.termeSimple()] };
      }
      // Un nom de plusieurs lettres suivi d'une parenthèse : Homme(x), Aime(a, b).
      const long = /^[A-ZÀ-ÖØ-ÞŒ][a-zß-öø-ÿœ]+[A-Za-zÀ-ÖØ-öø-ÿŒœ]*$/.exec(w);
      if (long && this.estSym("(", this.suivant()) && this.suivant().debut === j.fin) {
        this.avancer();
        return { t: "pred", nom: w, args: this.argumentsEntreParentheses() };
      }
      const brut = this.detacher();
      const nom = normaliserNom(brut);
      // R(a, b) ou Rab.
      if (this.estSym("(") && this.j.debut === this.jetons[this.i - 1].fin) return { t: "pred", nom, args: this.argumentsEntreParentheses() };
      const args: Terme[] = [];
      while (this.j.k === "mot" && /^[a-zß-öø-ÿœ]/.test(this.j.v) && this.j.debut === this.jetons[this.i - 1].fin && !(this.j.v.length > 1 && this.motReserve(this.j.v))) {
        const u = this.detacher();
        args.push(termeDeNom(normaliserNom(u)));
      }
      return { t: "pred", nom, args };
    }
    if (this.motReserve(w)) this.erreur(`Il manque une formule avant « ${w} ».`);
    return this.atomeTerme();
  }

  private motReserve(w: string) {
    return w === w.toLowerCase() && (Object.hasOwn(MOTS, w) || Object.hasOwn(MOTS_BINAIRES, w));
  }

  /** Une formule atomique qui commence par un terme : a = b, x < y, f(x) = a, (x + y) = z. */
  private atomeTerme(): Formule {
    const g = this.terme();
    const r = this.j;
    if (!(r.k === "sym" && RELATIONS.has(r.v))) {
      if (g.t === "var" || g.t === "cst") {
        const nom = g.nom;
        this.erreur(
          `« ${nom} » est un terme (il nomme un individu), pas une formule. Il lui faut un prédicat (F${nom}, R${nom}b…) ou une relation (${nom} = b).`,
          this.jetons[this.i - 1],
        );
      }
      this.erreur("Un terme seul n'est pas une formule : il manque un prédicat ou une relation (=, <, ∈…).");
    }
    this.avancer();
    const d = this.terme();
    if (r.v === "=") return { t: "egal", g, d };
    if (r.v === "≠") return { t: "un", op: "non", f: { t: "egal", g, d } };
    if (r.v === "∉") return { t: "un", op: "non", f: { t: "pred", nom: "∈", args: [g, d] } };
    return { t: "pred", nom: r.v, args: [g, d] };
  }

  private argumentsEntreParentheses(): Terme[] {
    const ouvre = this.avancer();
    const args: Terme[] = [];
    if (this.estSym(")")) this.erreur("Parenthèses vides : il manque au moins un terme.");
    for (;;) {
      args.push(this.terme());
      if (this.estSym(",")) {
        this.avancer();
        continue;
      }
      if (this.estSym(")")) {
        this.avancer();
        return args;
      }
      if (this.j.k === "fin") this.erreur("Parenthèse jamais fermée après les arguments.", ouvre);
      this.erreur("Entre deux arguments, mets une virgule.");
    }
  }

  /* ---------- Termes ---------- */

  terme(): Terme {
    let g = this.produit();
    while (this.estSym("+")) {
      this.avancer();
      g = { t: "fn", nom: "+", args: [g, this.produit()] };
    }
    return g;
  }

  private produit(): Terme {
    let g = this.termePrimaire();
    while (this.estSym("×") || this.estSym("·") || this.estSym("*")) {
      this.avancer();
      g = { t: "fn", nom: "×", args: [g, this.termePrimaire()] };
    }
    return g;
  }

  private termePrimaire(): Terme {
    const j = this.j;
    if (this.estSym("(")) {
      this.avancer();
      const t = this.terme();
      this.attendre(")", "Il manque « ) » après le terme.");
      return t;
    }
    if (j.k === "mot" && /^[0-9]/.test(j.v)) {
      this.avancer();
      return { t: "cst", nom: j.v };
    }
    if (j.k !== "mot" || !/^[a-zß-öø-ÿœ]/.test(j.v)) {
      if (j.k === "fin") this.erreur("Il manque un terme ici.");
      if (j.k === "mot" && /^[A-ZÀ-ÖØ-ÞŒ]/.test(j.v)) this.erreur(`« ${j.v} » commence par une majuscule : c'est un prédicat, pas un terme. Les termes s'écrivent en minuscules.`);
      this.erreur(`Il manque un terme ici (une variable x, y… ou une constante a, b…).`);
    }
    // f(x), g(a, b), pere(a) : un symbole de fonction suivi d'une parenthèse.
    const unite = UNITE.exec(j.v)?.[0] ?? j.v;
    const colle = (fin: number) => this.estSym("(", this.suivant()) && this.suivant().debut === fin;
    // Toute lettre minuscule qui n'est pas une variable, collée à une parenthèse, est un symbole de fonction : s(0), k(x).
    if (unite === j.v && (LETTRES_FONCTIONS.has(j.v[0]) || (/^[a-t]/.test(j.v) && !estVariableIndividu(j.v))) && colle(j.fin)) {
      this.avancer();
      return { t: "fn", nom: normaliserNom(j.v), args: this.argumentsEntreParentheses() };
    }
    if (/^[a-zß-öø-ÿœ]{2,}$/.test(j.v) && colle(j.fin)) {
      this.avancer();
      return { t: "fn", nom: j.v, args: this.argumentsEntreParentheses() };
    }
    // Un nom de plusieurs lettres (socrate) est une constante.
    if (/^[a-zß-öø-ÿœ]{2,}[a-zß-öø-ÿœ0-9]*$/.test(j.v) && !this.motReserve(j.v)) {
      this.avancer();
      return { t: "cst", nom: j.v };
    }
    const u = this.detacher();
    return termeDeNom(normaliserNom(u));
  }

  /** Un terme d'une seule unité (après E!). */
  private termeSimple(): Terme {
    if (this.j.k === "mot" && /^[a-zß-öø-ÿœ]/.test(this.j.v)) return this.termePrimaire();
    return this.erreur("Il manque un terme après E!.");
  }

  /* ---------- Programmes ---------- */

  private programme(ferme: string): Programme {
    let g = this.programmeSuite(ferme);
    while (this.estSym("∪") || this.estSym("+")) {
      this.avancer();
      g = { t: "choix", g, d: this.programmeSuite(ferme) };
    }
    return g;
  }

  private programmeSuite(ferme: string): Programme {
    let g = this.programmeEtoile(ferme);
    while (this.estSym(";")) {
      this.avancer();
      g = { t: "seq", g, d: this.programmeEtoile(ferme) };
    }
    return g;
  }

  private programmeEtoile(ferme: string): Programme {
    let p = this.programmePrimaire(ferme);
    while (this.estSym("*")) {
      this.avancer();
      p = { t: "etoile", p };
    }
    return p;
  }

  private programmePrimaire(ferme: string): Programme {
    const j = this.j;
    if (this.estSym("(")) {
      const depart = this.i;
      try {
        this.avancer();
        const p = this.programme(")");
        this.attendre(")", "Il manque « ) » dans le programme.");
        if (this.estSym("?")) throw new ErreurSyntaxe("test", 0, 0);
        return p;
      } catch {
        this.i = depart;
        const f = this.prefixe();
        this.attendre("?", "Un test s'écrit φ? : il manque le point d'interrogation.");
        return { t: "test", f };
      }
    }
    if (j.k === "mot") {
      const premiere = j.v[0];
      const unite = UNITE.exec(j.v)?.[0] ?? premiere;
      // Un mot suivi de « ? » est un test : p?, q?
      const apres = this.jetons[this.i + 1];
      if (unite === j.v && apres && apres.k === "sym" && apres.v === "?") {
        const f = this.prefixe();
        this.attendre("?", "Il manque « ? » au test.");
        return { t: "test", f };
      }
      if (/^[a-zα-δ]/.test(premiere)) {
        const nom = normaliserNom(this.detacher());
        return { t: "pa", nom };
      }
    }
    if (this.debutFormule()) {
      const f = this.prefixe();
      this.attendre("?", "Dans un programme, une formule doit être suivie de « ? » (un test).");
      return { t: "test", f };
    }
    return this.erreur(`Il manque un programme avant « ${ferme} ».`);
  }

  /* ---------- Séquents ---------- */

  listeFormules(arrets: string[]): Formule[] {
    const liste: Formule[] = [];
    if (this.j.k === "sym" && arrets.includes(this.j.v)) return liste;
    if (this.j.k === "fin") return liste;
    for (;;) {
      liste.push(this.formule(0));
      if (this.estSym(",")) {
        this.avancer();
        continue;
      }
      return liste;
    }
  }

  sequentComplet(): Sequent {
    this.sequent = true;
    const signes = ["⊢", "⊨", "⊬", "⊭", "∴"];
    const hypotheses = this.listeFormules(signes);
    const signeJ = this.courant();
    if (!(signeJ.k === "sym" && signes.includes(signeJ.v))) {
      if (signeJ.k === "fin") this.erreur("Il manque ⊢ (ou ⊨) entre les hypothèses et la conclusion.");
      this.erreur(`Symbole inattendu : « ${this.j.v} ».`);
    }
    const signe = this.avancer().v as Sequent["signe"];
    const conclusions = this.listeFormules([]);
    const reste = this.courant();
    if (reste.k !== "fin") this.erreur(`Symbole inattendu : « ${reste.v} ».`);
    return { hypotheses, signe, conclusions };
  }
}

function termeDeNom(nom: string): Terme {
  return estVariableIndividu(nom) ? { t: "var", nom } : { t: "cst", nom };
}

/* ---------- Entrées ---------- */

function enveloppe<T>(source: string, langage: LangageId, lire: (a: Analyseur) => T): Analyse<T> {
  try {
    const a = new Analyseur(lexer(source), LANGAGES[langage]);
    return { ok: true, valeur: lire(a) };
  } catch (e) {
    if (e instanceof ErreurSyntaxe) return { ok: false, erreur: { message: e.message, debut: e.debut, fin: e.fin } };
    throw e;
  }
}

/** Analyse une formule ; l'erreur éventuelle dit quoi et où. */
export function analyser(source: string, langage: LangageId = "prop"): Analyse<Formule> {
  if (!source.trim()) return { ok: false, erreur: { message: "Écris une formule.", debut: 0, fin: 1 } };
  return enveloppe(source, langage, (a) => a.formuleComplete());
}

/** Analyse un séquent ou un argument : « p, p → q ⊢ q », « ⊨ p ∨ ¬p ». */
export function analyserSequent(source: string, langage: LangageId = "prop"): Analyse<Sequent> {
  return enveloppe(source, langage, (a) => a.sequentComplet());
}

/** Analyse un terme seul. */
export function analyserTerme(source: string, langage: LangageId = "po"): Analyse<Terme> {
  return enveloppe(source, langage, (a) => a.termeComplet());
}

const CACHE = new Map<string, Formule>();
/** Pour le contenu écrit à la main (cours, exercices) : une formule fausse est une faute de l'auteur. */
export function f(source: string, langage: LangageId = "prop"): Formule {
  const cle = `${langage}\u0000${source}`;
  const deja = CACHE.get(cle);
  if (deja) return deja;
  const r = analyser(source, langage);
  if (!r.ok) throw new Error(`Formule mal écrite « ${source} » (${langage}) : ${r.erreur.message}`);
  CACHE.set(cle, r.valeur);
  return r.valeur;
}
