/*
 * Le vérificateur de déduction naturelle (présentation de Fitch : une ligne par formule, des sous-preuves en
 * retrait). Il juge chaque ligne, règle par règle, et dit précisément ce qui ne va pas.
 *
 * Règles de base (classiques) : ∧I ∧E ∨I ∨E →I →E ↔I ↔E ¬I ¬E ⊥E RAA ¬¬E, réitération.
 * Règles dérivées (quand l'exercice les permet) : MT, SD, SH, ¬¬I, De Morgan, contraposition, définition de →,
 * dilemme, tiers exclu.
 * Premier ordre : ∀E ∀I ∃I ∃E =I =E.
 * Logique intuitionniste : les mêmes règles sans RAA, ¬¬E, tiers exclu ni les dérivées qui en dépendent.
 * Logique modale (langage `modale`) : les sous-preuves STRICTES (des « boîtes » sans hypothèse, ouvertes par une ligne
 * de règle `strict` dont la formule est ⊤) où l'on n'importe que par □E ; □I ; T, R□ (S4, S5) ; ◇I, ◇E (dualité).
 */
import { type Formule, memeFormule, memeTerme, type Terme } from "../syntaxe/ast";
import { analyser } from "../syntaxe/analyseur";
import { ecrire, ecrireTerme } from "../syntaxe/ecrire";
import type { LangageId } from "../syntaxe/langages";
import { constantes, constantesTerme, librePour, substituer, variablesLibres, variablesTerme } from "../syntaxe/outils";

export type RegleDN =
  | "hyp"
  | "reit"
  | "etI"
  | "etE"
  | "ouI"
  | "ouE"
  | "impI"
  | "impE"
  | "eqI"
  | "eqE"
  | "nonI"
  | "nonE"
  | "botE"
  | "raa"
  | "nonnonE"
  | "te"
  | "mt"
  | "sd"
  | "sh"
  | "nonnonI"
  | "dm"
  | "contrap"
  | "impdef"
  | "dilemme"
  | "toutE"
  | "toutI"
  | "existeI"
  | "existeE"
  | "egalI"
  | "egalE"
  | "strict"
  | "necI"
  | "necE"
  | "necT"
  | "necR"
  | "posI"
  | "posE";

export type DefRegle = {
  nom: string;
  /** Le nom long, pour l'aide. */
  titre: string;
  /** Ce qu'il faut citer : « l » une ligne, « s » une sous-preuve. */
  refs: ("l" | "s")[];
  famille: "base" | "classique" | "derivee" | "quantif" | "identite" | "modale";
  aide: string;
};

export const REGLES: Record<RegleDN, DefRegle> = {
  hyp: { nom: "Hyp", titre: "Prémisse ou hypothèse", refs: [], famille: "base", aide: "Au niveau 0 : une prémisse de l'argument. En retrait : une hypothèse qui ouvre une sous-preuve." },
  reit: { nom: "R", titre: "Réitération", refs: ["l"], famille: "base", aide: "Recopie une ligne encore accessible." },
  etI: { nom: "∧I", titre: "Introduction de ∧", refs: ["l", "l"], famille: "base", aide: "De φ et de ψ, on tire φ ∧ ψ." },
  etE: { nom: "∧E", titre: "Élimination de ∧", refs: ["l"], famille: "base", aide: "De φ ∧ ψ, on tire φ (ou ψ)." },
  ouI: { nom: "∨I", titre: "Introduction de ∨", refs: ["l"], famille: "base", aide: "De φ, on tire φ ∨ ψ (ou ψ ∨ φ), pour n'importe quelle formule ψ." },
  ouE: { nom: "∨E", titre: "Élimination de ∨ (raisonnement par cas)", refs: ["l", "s", "s"], famille: "base", aide: "De φ ∨ ψ, d'une sous-preuve qui va de φ à χ et d'une autre qui va de ψ à χ, on tire χ." },
  impI: { nom: "→I", titre: "Introduction de → (preuve conditionnelle)", refs: ["s"], famille: "base", aide: "D'une sous-preuve qui suppose φ et arrive à ψ, on tire φ → ψ." },
  impE: { nom: "→E", titre: "Élimination de → (modus ponens)", refs: ["l", "l"], famille: "base", aide: "De φ → ψ et de φ, on tire ψ." },
  eqI: { nom: "↔I", titre: "Introduction de ↔", refs: ["s", "s"], famille: "base", aide: "D'une sous-preuve de φ à ψ et d'une autre de ψ à φ, on tire φ ↔ ψ." },
  eqE: { nom: "↔E", titre: "Élimination de ↔", refs: ["l", "l"], famille: "base", aide: "De φ ↔ ψ et de φ, on tire ψ (et de ψ, on tire φ)." },
  nonI: { nom: "¬I", titre: "Introduction de ¬", refs: ["s"], famille: "base", aide: "D'une sous-preuve qui suppose φ et arrive à ⊥, on tire ¬φ." },
  nonE: { nom: "¬E", titre: "Élimination de ¬", refs: ["l", "l"], famille: "base", aide: "De φ et de ¬φ, on tire ⊥ (la contradiction)." },
  botE: { nom: "⊥E", titre: "Élimination de ⊥ (ex falso quodlibet)", refs: ["l"], famille: "base", aide: "De ⊥, on tire n'importe quelle formule." },
  raa: { nom: "RAA", titre: "Réduction à l'absurde", refs: ["s"], famille: "classique", aide: "D'une sous-preuve qui suppose ¬φ et arrive à ⊥, on tire φ. (Règle classique : refusée en logique intuitionniste.)" },
  nonnonE: { nom: "¬¬E", titre: "Élimination de la double négation", refs: ["l"], famille: "classique", aide: "De ¬¬φ, on tire φ. (Règle classique.)" },
  te: { nom: "TE", titre: "Tiers exclu", refs: [], famille: "classique", aide: "On peut écrire φ ∨ ¬φ à toute ligne. (Règle classique.)" },
  mt: { nom: "MT", titre: "Modus tollens", refs: ["l", "l"], famille: "derivee", aide: "De φ → ψ et de ¬ψ, on tire ¬φ." },
  sd: { nom: "SD", titre: "Syllogisme disjonctif", refs: ["l", "l"], famille: "derivee", aide: "De φ ∨ ψ et de ¬φ, on tire ψ (et de ¬ψ, on tire φ)." },
  sh: { nom: "SH", titre: "Syllogisme hypothétique", refs: ["l", "l"], famille: "derivee", aide: "De φ → ψ et de ψ → χ, on tire φ → χ." },
  nonnonI: { nom: "¬¬I", titre: "Introduction de la double négation", refs: ["l"], famille: "derivee", aide: "De φ, on tire ¬¬φ." },
  dm: { nom: "DM", titre: "Lois de De Morgan", refs: ["l"], famille: "derivee", aide: "¬(φ ∧ ψ) et ¬φ ∨ ¬ψ se remplacent l'un l'autre ; de même ¬(φ ∨ ψ) et ¬φ ∧ ¬ψ." },
  contrap: { nom: "CP", titre: "Contraposition", refs: ["l"], famille: "derivee", aide: "De φ → ψ, on tire ¬ψ → ¬φ (et réciproquement)." },
  impdef: { nom: "Déf→", titre: "Définition de l'implication", refs: ["l"], famille: "derivee", aide: "φ → ψ et ¬φ ∨ ψ se remplacent l'un l'autre." },
  dilemme: { nom: "Dil", titre: "Dilemme constructif", refs: ["l", "l", "l"], famille: "derivee", aide: "De φ ∨ ψ, de φ → χ et de ψ → χ, on tire χ." },
  toutE: { nom: "∀E", titre: "Élimination de ∀ (instanciation)", refs: ["l"], famille: "quantif", aide: "De ∀x φ(x), on tire φ(t) pour n'importe quel terme t (libre pour x)." },
  toutI: {
    nom: "∀I",
    titre: "Introduction de ∀ (généralisation)",
    refs: ["l"],
    famille: "quantif",
    aide: "De φ(a), on tire ∀x φ(x), à condition que a soit quelconque : a n'apparaît ni dans une prémisse ou une hypothèse encore ouverte, ni dans ∀x φ(x).",
  },
  existeI: { nom: "∃I", titre: "Introduction de ∃ (généralisation existentielle)", refs: ["l"], famille: "quantif", aide: "De φ(t), on tire ∃x φ(x) (x peut remplacer une partie seulement des occurrences de t)." },
  existeE: {
    nom: "∃E",
    titre: "Élimination de ∃",
    refs: ["l", "s"],
    famille: "quantif",
    aide: "De ∃x φ(x) et d'une sous-preuve qui suppose φ(a), avec a nouveau, et arrive à ψ, on tire ψ — si a n'apparaît ni dans ∃x φ(x), ni dans ψ, ni dans une prémisse ou une hypothèse ouverte.",
  },
  egalI: { nom: "=I", titre: "Introduction de =", refs: [], famille: "identite", aide: "On peut écrire t = t à toute ligne." },
  strict: {
    nom: "Boîte",
    titre: "Ouverture d'une sous-preuve stricte",
    refs: [],
    famille: "modale",
    aide: "Ouvre une boîte sans hypothèse (en retrait), pour prouver quelque chose de nécessaire. Sa première ligne est ⊤ ; on n'y importe ensuite une formule de l'extérieur que par □E. À fermer, puis à citer avec □I.",
  },
  necI: {
    nom: "□I",
    titre: "Introduction de □ (nécessitation)",
    refs: ["s"],
    famille: "modale",
    aide: "D'une boîte stricte qui finit par φ, on tire □φ. La boîte n'a aucune hypothèse propre : φ vaut donc en tout monde accessible.",
  },
  necE: {
    nom: "□E",
    titre: "Élimination de □ (réitération stricte)",
    refs: ["l"],
    famille: "modale",
    aide: "Dans une boîte stricte, de □φ citée d'une ligne située à l'extérieur de la boîte, on tire φ. C'est la seule façon d'importer dans une boîte.",
  },
  necT: {
    nom: "□T",
    titre: "Axiome T : □φ donne φ",
    refs: ["l"],
    famille: "modale",
    aide: "De □φ, on tire φ, au même niveau (le monde actuel est accessible). Règle des systèmes T, S4 et S5 (relation réflexive) ; refusée en K.",
  },
  necR: {
    nom: "R□",
    titre: "Réitération stricte à l'identique (axiomes 4 et 5)",
    refs: ["l"],
    famille: "modale",
    aide: "Dans une boîte stricte, recopie telle quelle une ligne extérieure : □φ en S4 et S5 (axiome 4), et aussi ◇φ, ¬□φ, ¬◇φ en S5 (axiome 5).",
  },
  posI: {
    nom: "◇I",
    titre: "Introduction de ◇ (dualité)",
    refs: ["l"],
    famille: "modale",
    aide: "De ¬□¬φ, on tire ◇φ ; de □¬φ, on tire ¬◇φ ; de ¬□φ, on tire ◇¬φ.",
  },
  posE: {
    nom: "◇E",
    titre: "Élimination de ◇ (dualité)",
    refs: ["l"],
    famille: "modale",
    aide: "De ◇φ, on tire ¬□¬φ ; de ¬◇φ, on tire □¬φ ; de ◇¬φ, on tire ¬□φ.",
  },
  egalE: { nom: "=E", titre: "Élimination de = (substitution des identiques)", refs: ["l", "l"], famille: "identite", aide: "De s = t et de φ(s), on tire φ(t) (en remplaçant une partie ou la totalité des occurrences)." },
};

/** Une référence : une ligne (numéro à partir de 1) ou une sous-preuve (de la ligne « de » à la ligne « a »). */
export type Ref = number | { de: number; a: number };

export type LigneDN = {
  /** La formule, tapée ou déjà analysée. */
  formule: string | Formule;
  /** 0 : la preuve principale ; 1, 2… : en retrait. */
  profondeur: number;
  regle: RegleDN;
  refs: Ref[];
};

export type Systeme = {
  langage: LangageId;
  /** Les règles dérivées sont-elles permises ? */
  derivees: boolean;
  /** Logique intuitionniste : pas de RAA, de ¬¬E, de tiers exclu, ni des dérivées classiques. */
  intuitionniste: boolean;
  /** Des règles interdites dans un exercice précis (« démontre le tiers exclu sans TE »). */
  interdites?: RegleDN[];
  /** Logique modale : le système dont on dispose (K par défaut) ; T ajoute □T, S4 ajoute R□ (□φ), S5 ajoute R□ pour ◇φ, ¬□φ, ¬◇φ. */
  modal?: "K" | "T" | "S4" | "S5";
};

export const SYSTEME_PROP: Systeme = { langage: "prop", derivees: false, intuitionniste: false };

export type VerdictLigne = { ok: boolean; message?: string; formule?: Formule };
export type VerdictPreuve = {
  lignes: VerdictLigne[];
  /** La preuve est juste et complète : toutes les lignes sont bonnes, la dernière est la conclusion, au niveau 0. */
  complete: boolean;
  /** Ce qui manque pour finir, s'il ne manque plus que cela. */
  message?: string;
};

type SousPreuve = { debut: number; fin: number; profondeur: number; stricte: boolean };

const nonDe = (f: Formule): Formule => ({ t: "un", op: "non", f });
const est = (f: Formule | undefined, g: Formule | undefined) => Boolean(f && g && memeFormule(f, g));
const txt = (f: Formule) => ecrire(f);

class Juge {
  formules: (Formule | null)[] = [];
  /** Pour chaque ligne, la pile des débuts de sous-preuves ouvertes qui la contiennent. */
  contextes: number[][] = [];
  sousPreuves: SousPreuve[] = [];
  verdicts: VerdictLigne[] = [];
  /** Indice de la dernière prémisse (les prémisses sont toutes au début). */
  finPremisses = -1;

  constructor(
    private lignes: LigneDN[],
    private premisses: Formule[],
    private sys: Systeme,
  ) {}

  juger(conclusion: Formule): VerdictPreuve {
    this.structure();
    for (let i = 0; i < this.lignes.length; i++) {
      if (this.verdicts[i]) continue;
      try {
        this.verdicts[i] = this.ligne(i);
      } catch (e) {
        this.verdicts[i] = { ok: false, message: e instanceof Error ? e.message : String(e) };
      }
      if (this.verdicts[i].ok) this.verdicts[i].formule = this.formules[i] ?? undefined;
    }
    const n = this.lignes.length;
    const toutesBonnes = this.verdicts.every((v) => v.ok);
    const derniere = n > 0 ? this.formules[n - 1] : null;
    let message: string | undefined;
    if (n === 0) message = "La preuve est vide.";
    else if (this.lignes[n - 1].profondeur !== 0) message = "La dernière ligne est encore dans une sous-preuve : il faut la fermer (et revenir au niveau 0).";
    else if (!est(derniere ?? undefined, conclusion)) message = `La dernière ligne doit être la conclusion, ${txt(conclusion)}.`;
    else if (!toutesBonnes) message = "Certaines lignes ne sont pas justifiées.";
    return { lignes: this.verdicts, complete: !message && toutesBonnes, message };
  }

  /* ---------- Structure : formules, sous-preuves, contextes ---------- */

  private structure() {
    const pile: number[] = [];
    const fermer = (fin: number) => {
      const debut = pile.pop()!;
      this.sousPreuves.push({ debut, fin, profondeur: pile.length + 1, stricte: this.estStricte(debut) });
    };
    let premissesFinies = false;
    this.lignes.forEach((l, i) => {
      // La formule.
      if (typeof l.formule === "string") {
        const r = analyser(l.formule, this.sys.langage);
        if (r.ok) this.formules.push(r.valeur);
        else {
          this.formules.push(null);
          this.verdicts[i] = { ok: false, message: r.erreur.message };
        }
      } else this.formules.push(l.formule);
      // La structure.
      if ((l.regle === "hyp" || l.regle === "strict") && l.profondeur > 0) {
        premissesFinies = true;
        while (pile.length >= l.profondeur) fermer(i - 1);
        if (pile.length !== l.profondeur - 1)
          this.verdicts[i] ??= {
            ok: false,
            message: l.regle === "hyp" ? "Une hypothèse ouvre une seule sous-preuve à la fois : elle doit être un cran plus à droite que la ligne d'où elle part." : "Une boîte stricte s'ouvre un seul cran plus à droite que la ligne d'où elle part.",
          };
        while (pile.length < l.profondeur - 1) pile.push(i);
        pile.push(i);
      } else {
        if (l.regle === "hyp") {
          if (premissesFinies) this.verdicts[i] ??= { ok: false, message: "Les prémisses se placent toutes au début de la preuve. Plus loin, une supposition est une hypothèse en retrait." };
        } else premissesFinies = true;
        while (pile.length > l.profondeur) fermer(i - 1);
        if (pile.length < l.profondeur) {
          this.verdicts[i] ??= { ok: false, message: "Une ligne ne passe en retrait que si elle ouvre une hypothèse (ou une boîte stricte, en logique modale)." };
          while (pile.length < l.profondeur) pile.push(i);
        }
      }
      this.contextes.push([...pile]);
      if (l.regle === "hyp" && l.profondeur === 0 && !premissesFinies) this.finPremisses = i;
    });
    while (pile.length) fermer(this.lignes.length - 1);
  }

  /* ---------- Accès aux lignes citées ---------- */

  /** La sous-preuve ouverte à la ligne d est-elle une boîte stricte ? */
  private estStricte(d: number): boolean {
    const l = this.lignes[d];
    return Boolean(l) && l.regle === "strict" && l.profondeur > 0;
  }

  /** La première boîte stricte parmi les sous-preuves données (leurs débuts), s'il y en a une. */
  private barriere(debuts: number[]): number | undefined {
    return debuts.find((d) => this.estStricte(d));
  }

  private formuleDe(i: number, j: number): Formule {
    const n = j - 1;
    if (!Number.isInteger(j) || n < 0 || n >= this.lignes.length) throw new Error(`La ligne ${j} n'existe pas.`);
    if (n >= i) throw new Error(`On ne peut citer qu'une ligne qui précède : la ligne ${j} vient après.`);
    const ctxJ = this.contextes[n];
    const ctxI = this.contextes[i];
    const accessible = ctxJ.every((d, k) => ctxI[k] === d) && ctxJ.length <= ctxI.length;
    if (!accessible) {
      const sp = this.sousPreuves.find((s) => s.debut <= n && n <= s.fin && !(s.debut <= i && i <= s.fin));
      throw new Error(
        sp
          ? `La ligne ${j} n'est plus accessible : elle est dans la sous-preuve des lignes ${sp.debut + 1} à ${sp.fin + 1}, déjà fermée. Ce qu'on prouve sous une hypothèse ne vaut que sous cette hypothèse.`
          : `La ligne ${j} n'est pas accessible d'ici.`,
      );
    }
    const b = this.barriere(ctxI.slice(ctxJ.length));
    if (b !== undefined)
      throw new Error(
        `La ligne ${j} est à l'extérieur de la boîte stricte qui commence à la ligne ${b + 1} : on ne peut pas la citer d'ici (ni la réitérer). Dans une boîte stricte, on importe une formule □φ de l'extérieur par □E (on obtient φ).`,
      );
    const f = this.formules[n];
    if (!f) throw new Error(`La ligne ${j} est mal écrite : corrige-la d'abord.`);
    return f;
  }

  /**
   * Une ligne extérieure à la boîte stricte la plus profonde qui contient la ligne i : pour □E et R□ (on franchit une
   * seule boîte, et aucune autre barrière entre les deux). Renvoie la formule de la ligne j.
   */
  private formuleImportee(i: number, j: number, regle: string): Formule {
    const n = j - 1;
    if (!Number.isInteger(j) || n < 0 || n >= this.lignes.length) throw new Error(`La ligne ${j} n'existe pas.`);
    if (n >= i) throw new Error(`On ne peut citer qu'une ligne qui précède : la ligne ${j} vient après.`);
    const ctxI = this.contextes[i];
    const ctxJ = this.contextes[n];
    let k = ctxI.length - 1;
    while (k >= 0 && !this.estStricte(ctxI[k])) k--;
    if (k < 0) throw new Error(`${regle} s'emploie à l'intérieur d'une boîte stricte, pour importer une ligne de l'extérieur. Ouvre d'abord une boîte avec « Ouvrir une sous-preuve stricte ».`);
    const dehors = ctxJ.length <= k && ctxJ.every((d, m) => ctxI[m] === d);
    if (!dehors) {
      if (ctxJ.length > k && ctxJ.slice(0, k + 1).every((d, m) => ctxI[m] === d))
        throw new Error(`La ligne ${j} est déjà dans la boîte stricte (qui commence à la ligne ${ctxI[k] + 1}) : ${regle} importe une ligne de l'extérieur de la boîte. Pour une ligne de la boîte, utilise une règle ordinaire.`);
      const sp = this.sousPreuves.find((s) => s.debut <= n && n <= s.fin && !(s.debut <= i && i <= s.fin));
      throw new Error(
        sp
          ? `La ligne ${j} n'est plus accessible : elle est dans la sous-preuve des lignes ${sp.debut + 1} à ${sp.fin + 1}, déjà fermée.`
          : `La ligne ${j} n'est pas accessible d'ici.`,
      );
    }
    const b = this.barriere(ctxI.slice(ctxJ.length, k));
    if (b !== undefined) throw new Error(`La ligne ${j} est séparée de cette ligne par deux boîtes strictes : ${regle} ne franchit qu'une boîte à la fois. Réimporte d'abord la formule dans la boîte intermédiaire.`);
    const f = this.formules[n];
    if (!f) throw new Error(`La ligne ${j} est mal écrite : corrige-la d'abord.`);
    return f;
  }

  private sousPreuve(i: number, r: Ref, genre: "hyp" | "stricte" = "hyp"): { hyp: Formule; fin: Formule; sp: SousPreuve } {
    if (typeof r === "number") throw new Error(`Cette règle cite une sous-preuve entière (par exemple ${r}–${r + 2}), pas une seule ligne.`);
    const debut = r.de - 1;
    const fin = r.a - 1;
    const sp = this.sousPreuves.find((s) => s.debut === debut && s.fin === fin);
    if (!sp) {
      const commence = this.sousPreuves.find((s) => s.debut === debut);
      if (commence) throw new Error(`La sous-preuve qui commence à la ligne ${r.de} va jusqu'à la ligne ${commence.fin + 1}, pas ${r.a}.`);
      throw new Error(`Les lignes ${r.de}–${r.a} ne forment pas une sous-preuve (elle doit commencer par une hypothèse et se fermer juste après sa dernière ligne).`);
    }
    if (fin >= i) throw new Error(`La sous-preuve ${r.de}–${r.a} doit être fermée avant d'être citée.`);
    // Elle doit avoir été ouverte dans un contexte encore ouvert ici.
    const parent = this.contextes[debut].slice(0, -1);
    const ctxI = this.contextes[i];
    if (!(parent.length <= ctxI.length && parent.every((d, k) => ctxI[k] === d)))
      throw new Error(`La sous-preuve ${r.de}–${r.a} est enfermée dans une autre sous-preuve déjà fermée : elle n'est plus accessible.`);
    const b = this.barriere(ctxI.slice(parent.length));
    if (b !== undefined) throw new Error(`La sous-preuve ${r.de}–${r.a} est à l'extérieur de la boîte stricte qui commence à la ligne ${b + 1} : elle n'est pas citable d'ici.`);
    if (genre === "hyp" && sp.stricte) throw new Error(`Les lignes ${r.de}–${r.a} forment une boîte stricte, sans hypothèse : elle se cite avec □I, pas avec cette règle.`);
    if (genre === "stricte" && !sp.stricte) throw new Error(`□I demande une boîte stricte (sans hypothèse), ouverte par « Ouvrir une sous-preuve stricte » ; les lignes ${r.de}–${r.a} forment une sous-preuve ordinaire, ouverte par une hypothèse.`);
    const hyp = this.formules[debut];
    const f = this.formules[fin];
    if (!hyp || !f) throw new Error(`La sous-preuve ${r.de}–${r.a} contient une ligne mal écrite.`);
    return { hyp, fin: f, sp };
  }

  /** Les prémisses et hypothèses encore ouvertes à la ligne i (sans compter la ligne i elle-même). */
  private suppositionsOuvertes(i: number): Formule[] {
    const sortie: Formule[] = [];
    for (let k = 0; k <= this.finPremisses; k++) if (this.formules[k]) sortie.push(this.formules[k]!);
    for (const d of this.contextes[i]) if (d !== i && this.formules[d]) sortie.push(this.formules[d]!);
    return sortie;
  }

  /* ---------- Une ligne ---------- */

  private ligne(i: number): VerdictLigne {
    const l = this.lignes[i];
    const phi = this.formules[i];
    if (!phi) return { ok: false, message: "Formule mal écrite." };
    const def = REGLES[l.regle];
    if (!def) return { ok: false, message: "Règle inconnue." };
    if (this.sys.interdites?.includes(l.regle)) return { ok: false, message: `${def.nom} est interdite dans cet exercice : le but est justement de s'en passer.` };
    if (def.famille === "classique" && this.sys.intuitionniste)
      return { ok: false, message: `${def.nom} est une règle classique : en logique intuitionniste, on ne l'a pas. Cherche une preuve directe.` };
    if (def.famille === "derivee" && !this.sys.derivees) return { ok: false, message: `${def.nom} est une règle dérivée : dans cet exercice, n'utilise que les règles de base.` };
    if (def.famille === "derivee" && this.sys.intuitionniste && ["dm", "contrap", "impdef"].includes(l.regle) && !this.deriveeIntuitionniste(i, l, phi))
      return { ok: false, message: `Cette forme de ${def.nom} n'est valable qu'en logique classique.` };
    if ((def.famille === "quantif" || def.famille === "identite") && !["po", "so", "libre", "modale-po"].includes(this.sys.langage))
      return { ok: false, message: `${def.nom} est une règle du premier ordre.` };
    if (def.famille === "modale" && !["modale", "modale-po"].includes(this.sys.langage)) return { ok: false, message: `${def.nom} est une règle de la logique modale (□ ◇).` };
    if (l.refs.length !== def.refs.length) {
      const attendu = def.refs.map((r) => (r === "l" ? "une ligne" : "une sous-preuve")).join(", ");
      return { ok: false, message: def.refs.length === 0 ? `${def.nom} ne cite aucune ligne.` : `${def.nom} cite ${attendu}.` };
    }
    switch (l.regle) {
      case "hyp":
        return this.hypothese(i, l, phi);
      case "reit": {
        const a = this.formuleDe(i, l.refs[0] as number);
        return est(a, phi) ? { ok: true } : { ok: false, message: `La réitération recopie la ligne ${l.refs[0]} telle quelle : ${txt(a)}.` };
      }
      case "etI": {
        const a = this.formuleDe(i, l.refs[0] as number);
        const b = this.formuleDe(i, l.refs[1] as number);
        if (phi.t !== "bin" || phi.op !== "et") return { ok: false, message: `∧I produit une conjonction φ ∧ ψ ; ${txt(phi)} n'en est pas une.` };
        if ((est(phi.g, a) && est(phi.d, b)) || (est(phi.g, b) && est(phi.d, a))) return { ok: true };
        return { ok: false, message: `Avec les lignes ${l.refs[0]} et ${l.refs[1]}, ∧I donne ${txt({ t: "bin", op: "et", g: a, d: b })} (ou ${txt({ t: "bin", op: "et", g: b, d: a })}).` };
      }
      case "etE": {
        const a = this.formuleDe(i, l.refs[0] as number);
        if (a.t !== "bin" || a.op !== "et") return { ok: false, message: `∧E s'applique à une conjonction ; la ligne ${l.refs[0]} (${txt(a)}) n'en est pas une.` };
        return est(a.g, phi) || est(a.d, phi) ? { ok: true } : { ok: false, message: `De ${txt(a)}, ∧E donne ${txt(a.g)} ou ${txt(a.d)}.` };
      }
      case "ouI": {
        const a = this.formuleDe(i, l.refs[0] as number);
        if (phi.t !== "bin" || phi.op !== "ou") return { ok: false, message: `∨I produit une disjonction ; ${txt(phi)} n'en est pas une.` };
        return est(phi.g, a) || est(phi.d, a) ? { ok: true } : { ok: false, message: `∨I ajoute un terme à la ligne ${l.refs[0]} : l'un des deux côtés de ${txt(phi)} doit être ${txt(a)}.` };
      }
      case "ouE": {
        const a = this.formuleDe(i, l.refs[0] as number);
        if (a.t !== "bin" || a.op !== "ou") return { ok: false, message: `∨E part d'une disjonction ; la ligne ${l.refs[0]} (${txt(a)}) n'en est pas une.` };
        const s1 = this.sousPreuve(i, l.refs[1]);
        const s2 = this.sousPreuve(i, l.refs[2]);
        const casOk = (est(s1.hyp, a.g) && est(s2.hyp, a.d)) || (est(s1.hyp, a.d) && est(s2.hyp, a.g));
        if (!casOk) return { ok: false, message: `Pour ∨E, une sous-preuve doit supposer ${txt(a.g)} et l'autre ${txt(a.d)} (les deux cas de la ligne ${l.refs[0]}).` };
        if (!est(s1.fin, phi) || !est(s2.fin, phi)) return { ok: false, message: `Les deux sous-preuves doivent finir par la même formule, celle de cette ligne : ${txt(phi)}.` };
        return { ok: true };
      }
      case "impI": {
        const s = this.sousPreuve(i, l.refs[0]);
        const attendu: Formule = { t: "bin", op: "imp", g: s.hyp, d: s.fin };
        return est(phi, attendu) ? { ok: true } : { ok: false, message: `La sous-preuve suppose ${txt(s.hyp)} et arrive à ${txt(s.fin)} : →I donne ${txt(attendu)}.` };
      }
      case "impE": {
        const a = this.formuleDe(i, l.refs[0] as number);
        const b = this.formuleDe(i, l.refs[1] as number);
        for (const [imp, ant, n] of [
          [a, b, l.refs[0]],
          [b, a, l.refs[1]],
        ] as [Formule, Formule, Ref][]) {
          if (imp.t === "bin" && imp.op === "imp" && est(imp.g, ant)) {
            return est(imp.d, phi) ? { ok: true } : { ok: false, message: `De ${txt(imp)} et ${txt(ant)}, →E donne ${txt(imp.d)}.` };
          }
          void n;
        }
        const imp = a.t === "bin" && a.op === "imp" ? a : b.t === "bin" && b.op === "imp" ? b : null;
        if (!imp) return { ok: false, message: "→E demande une implication φ → ψ parmi les lignes citées." };
        const autre = imp === a ? b : a;
        if (est(imp.d, autre))
          return { ok: false, message: `Affirmation du conséquent : de ${txt(imp)} et de ${txt(autre)} (le conséquent), on ne peut rien tirer. →E demande l'antécédent, ${txt(imp.g)}.` };
        return { ok: false, message: `→E demande l'antécédent de ${txt(imp)}, c'est-à-dire ${txt(imp.g)} ; l'autre ligne citée est ${txt(autre)}.` };
      }
      case "eqI": {
        const s1 = this.sousPreuve(i, l.refs[0]);
        const s2 = this.sousPreuve(i, l.refs[1]);
        if (phi.t !== "bin" || phi.op !== "eq") return { ok: false, message: `↔I produit un biconditionnel ; ${txt(phi)} n'en est pas un.` };
        const sens = (x: typeof s1, g: Formule, d: Formule) => est(x.hyp, g) && est(x.fin, d);
        if ((sens(s1, phi.g, phi.d) && sens(s2, phi.d, phi.g)) || (sens(s2, phi.g, phi.d) && sens(s1, phi.d, phi.g))) return { ok: true };
        return { ok: false, message: `↔I demande une sous-preuve de ${txt(phi.g)} à ${txt(phi.d)} et une autre de ${txt(phi.d)} à ${txt(phi.g)}.` };
      }
      case "eqE": {
        const a = this.formuleDe(i, l.refs[0] as number);
        const b = this.formuleDe(i, l.refs[1] as number);
        for (const [bi, x] of [
          [a, b],
          [b, a],
        ] as [Formule, Formule][]) {
          if (bi.t === "bin" && bi.op === "eq") {
            if (est(bi.g, x) && est(bi.d, phi)) return { ok: true };
            if (est(bi.d, x) && est(bi.g, phi)) return { ok: true };
            if (est(bi.g, x) || est(bi.d, x)) return { ok: false, message: `De ${txt(bi)} et de ${txt(x)}, ↔E donne ${txt(est(bi.g, x) ? bi.d : bi.g)}.` };
          }
        }
        return { ok: false, message: "↔E demande un biconditionnel φ ↔ ψ et l'un de ses deux côtés." };
      }
      case "nonI": {
        const s = this.sousPreuve(i, l.refs[0]);
        if (s.fin.t !== "faux") return { ok: false, message: `¬I demande une sous-preuve qui arrive à ⊥ (une contradiction) ; celle-ci finit par ${txt(s.fin)}.` };
        return est(phi, nonDe(s.hyp)) ? { ok: true } : { ok: false, message: `La sous-preuve suppose ${txt(s.hyp)} et aboutit à ⊥ : ¬I donne ${txt(nonDe(s.hyp))}.` };
      }
      case "nonE": {
        const a = this.formuleDe(i, l.refs[0] as number);
        const b = this.formuleDe(i, l.refs[1] as number);
        if (phi.t !== "faux") return { ok: false, message: "¬E produit ⊥ (la contradiction), rien d'autre." };
        if (est(b, nonDe(a)) || est(a, nonDe(b))) return { ok: true };
        return { ok: false, message: `¬E demande une formule et sa négation exacte ; ${txt(a)} et ${txt(b)} ne le sont pas.` };
      }
      case "botE": {
        const a = this.formuleDe(i, l.refs[0] as number);
        return a.t === "faux" ? { ok: true } : { ok: false, message: `⊥E part de ⊥ ; la ligne ${l.refs[0]} est ${txt(a)}.` };
      }
      case "raa": {
        const s = this.sousPreuve(i, l.refs[0]);
        if (s.fin.t !== "faux") return { ok: false, message: `RAA demande une sous-preuve qui arrive à ⊥ ; celle-ci finit par ${txt(s.fin)}.` };
        if (est(s.hyp, nonDe(phi))) return { ok: true };
        if (est(phi, nonDe(s.hyp))) return { ok: false, message: `Quand on suppose ${txt(s.hyp)} et qu'on aboutit à ⊥, la règle à citer est ¬I.` };
        return { ok: false, message: `RAA : la sous-preuve doit supposer la négation de ${txt(phi)}, c'est-à-dire ${txt(nonDe(phi))}.` };
      }
      case "nonnonE": {
        const a = this.formuleDe(i, l.refs[0] as number);
        if (a.t === "un" && a.op === "non" && a.f.t === "un" && a.f.op === "non") return est(a.f.f, phi) ? { ok: true } : { ok: false, message: `De ${txt(a)}, ¬¬E donne ${txt(a.f.f)}.` };
        return { ok: false, message: `¬¬E part d'une double négation ¬¬φ ; la ligne ${l.refs[0]} est ${txt(a)}.` };
      }
      case "te":
        return phi.t === "bin" && phi.op === "ou" && est(phi.d, nonDe(phi.g)) ? { ok: true } : { ok: false, message: "Le tiers exclu s'écrit φ ∨ ¬φ." };
      case "mt": {
        const a = this.formuleDe(i, l.refs[0] as number);
        const b = this.formuleDe(i, l.refs[1] as number);
        for (const [imp, neg] of [
          [a, b],
          [b, a],
        ] as [Formule, Formule][]) {
          if (imp.t === "bin" && imp.op === "imp" && est(neg, nonDe(imp.d)))
            return est(phi, nonDe(imp.g)) ? { ok: true } : { ok: false, message: `De ${txt(imp)} et ${txt(neg)}, MT donne ${txt(nonDe(imp.g))}.` };
        }
        return { ok: false, message: "MT demande une implication φ → ψ et la négation de son conséquent, ¬ψ." };
      }
      case "sd": {
        const a = this.formuleDe(i, l.refs[0] as number);
        const b = this.formuleDe(i, l.refs[1] as number);
        for (const [dis, neg] of [
          [a, b],
          [b, a],
        ] as [Formule, Formule][]) {
          if (dis.t === "bin" && dis.op === "ou") {
            if (est(neg, nonDe(dis.g))) return est(phi, dis.d) ? { ok: true } : { ok: false, message: `De ${txt(dis)} et ${txt(neg)}, SD donne ${txt(dis.d)}.` };
            if (est(neg, nonDe(dis.d))) return est(phi, dis.g) ? { ok: true } : { ok: false, message: `De ${txt(dis)} et ${txt(neg)}, SD donne ${txt(dis.g)}.` };
          }
        }
        return { ok: false, message: "SD demande une disjonction φ ∨ ψ et la négation de l'un de ses termes." };
      }
      case "sh": {
        const a = this.formuleDe(i, l.refs[0] as number);
        const b = this.formuleDe(i, l.refs[1] as number);
        for (const [x, y] of [
          [a, b],
          [b, a],
        ] as [Formule, Formule][]) {
          if (x.t === "bin" && x.op === "imp" && y.t === "bin" && y.op === "imp" && est(x.d, y.g)) {
            const attendu: Formule = { t: "bin", op: "imp", g: x.g, d: y.d };
            return est(phi, attendu) ? { ok: true } : { ok: false, message: `SH donne ${txt(attendu)}.` };
          }
        }
        return { ok: false, message: "SH demande deux implications φ → ψ et ψ → χ qui se suivent." };
      }
      case "nonnonI": {
        const a = this.formuleDe(i, l.refs[0] as number);
        return est(phi, nonDe(nonDe(a))) ? { ok: true } : { ok: false, message: `De ${txt(a)}, ¬¬I donne ${txt(nonDe(nonDe(a)))}.` };
      }
      case "dm": {
        const a = this.formuleDe(i, l.refs[0] as number);
        return deMorgan(a, phi) ? { ok: true } : { ok: false, message: `${txt(phi)} n'est pas une forme de De Morgan de ${txt(a)}.` };
      }
      case "contrap": {
        const a = this.formuleDe(i, l.refs[0] as number);
        if (a.t === "bin" && a.op === "imp") {
          const c: Formule = { t: "bin", op: "imp", g: nonDe(a.d), d: nonDe(a.g) };
          if (est(phi, c)) return { ok: true };
          if (phi.t === "bin" && phi.op === "imp" && est(a.g, nonDe(phi.d)) && est(a.d, nonDe(phi.g))) return { ok: true };
          return { ok: false, message: `La contraposée de ${txt(a)} est ${txt(c)}.` };
        }
        return { ok: false, message: "La contraposition s'applique à une implication." };
      }
      case "impdef": {
        const a = this.formuleDe(i, l.refs[0] as number);
        const def = (x: Formule, y: Formule) => x.t === "bin" && x.op === "imp" && y.t === "bin" && y.op === "ou" && est(y.g, nonDe(x.g)) && est(y.d, x.d);
        return def(a, phi) || def(phi, a) ? { ok: true } : { ok: false, message: "Déf→ échange φ → ψ et ¬φ ∨ ψ." };
      }
      case "dilemme": {
        const fs = l.refs.map((r) => this.formuleDe(i, r as number));
        const dis = fs.find((x) => x.t === "bin" && x.op === "ou") as Extract<Formule, { t: "bin" }> | undefined;
        if (!dis) return { ok: false, message: "Le dilemme demande une disjonction φ ∨ ψ." };
        const autres = fs.filter((x) => x !== dis);
        const a1 = autres.some((x) => est(x, { t: "bin", op: "imp", g: dis.g, d: phi }));
        const a2 = autres.some((x) => est(x, { t: "bin", op: "imp", g: dis.d, d: phi }));
        return a1 && a2 ? { ok: true } : { ok: false, message: `Le dilemme demande ${txt(dis)}, ${txt({ t: "bin", op: "imp", g: dis.g, d: phi })} et ${txt({ t: "bin", op: "imp", g: dis.d, d: phi })}.` };
      }
      case "toutE":
        return this.toutE(i, l, phi);
      case "toutI":
        return this.toutI(i, l, phi);
      case "existeI":
        return this.existeI(i, l, phi);
      case "existeE":
        return this.existeE(i, l, phi);
      case "egalI":
        return phi.t === "egal" && memeTerme(phi.g, phi.d) ? { ok: true } : { ok: false, message: "=I donne seulement t = t (le même terme des deux côtés)." };
      case "egalE":
        return this.egalE(i, l, phi);
      case "strict":
        return this.strict(i, l, phi);
      case "necI":
        return this.necI(i, l, phi);
      case "necE":
        return this.necE(i, l, phi);
      case "necT":
        return this.necT(i, l, phi);
      case "necR":
        return this.necR(i, l, phi);
      case "posI":
      case "posE":
        return this.dualite(i, l, phi);
    }
  }

  /* ---------- Logique modale ---------- */

  private niveauModal(): number {
    return { K: 0, T: 1, S4: 2, S5: 3 }[this.sys.modal ?? "K"];
  }

  private strict(i: number, l: LigneDN, phi: Formule): VerdictLigne {
    if (l.profondeur === 0) return { ok: false, message: "Une boîte stricte s'ouvre en retrait : elle doit être un cran plus à droite que la ligne d'où elle part." };
    if (phi.t !== "vrai") return { ok: false, message: "La première ligne d'une boîte stricte est le marqueur ⊤ : une boîte stricte n'a pas d'hypothèse. Écris ⊤, puis importe ce qu'il te faut par □E." };
    return { ok: true };
  }

  private necI(i: number, l: LigneDN, phi: Formule): VerdictLigne {
    const s = this.sousPreuve(i, l.refs[0], "stricte");
    const attendu: Formule = { t: "un", op: "nec", f: s.fin };
    if (est(phi, attendu)) return { ok: true };
    if (est(phi, s.fin)) return { ok: false, message: `La boîte stricte finit par ${txt(s.fin)} : □I donne ${txt(attendu)} (avec le □), pas ${txt(s.fin)} tout court.` };
    if (phi.t !== "un" || phi.op !== "nec") return { ok: false, message: `□I produit une formule □φ ; ${txt(phi)} n'en est pas une.` };
    return { ok: false, message: `La boîte stricte finit par ${txt(s.fin)} : □I donne ${txt(attendu)}.` };
  }

  private necE(i: number, l: LigneDN, phi: Formule): VerdictLigne {
    const a = this.formuleImportee(i, l.refs[0] as number, "□E");
    if (a.t !== "un" || a.op !== "nec") {
      if (est(a, phi)) return { ok: false, message: `□E part d'une formule □φ ; la ligne ${l.refs[0]} (${txt(a)}) n'est pas une nécessité. Importer ${txt(a)} telle quelle demande R□ (système S4 ou S5, et pour □φ seulement).` };
      return { ok: false, message: `□E part d'une formule □φ ; la ligne ${l.refs[0]} (${txt(a)}) n'en est pas une.` };
    }
    if (est(a.f, phi)) return { ok: true };
    if (est(a, phi)) return { ok: false, message: `□E retire le □ : de ${txt(a)}, on tire ${txt(a.f)}. Garder ${txt(a)} dans la boîte demande R□ (système S4 ou S5).` };
    return { ok: false, message: `De ${txt(a)}, □E donne ${txt(a.f)}.` };
  }

  private necT(i: number, l: LigneDN, phi: Formule): VerdictLigne {
    if (this.niveauModal() < 1) return { ok: false, message: "□T (de □φ, tirer φ) n'est pas valide en K : elle suppose une relation réflexive. Elle est permise dans les systèmes T, S4 et S5 ; ici, ouvre une boîte et utilise □E." };
    const a = this.formuleDe(i, l.refs[0] as number);
    if (a.t !== "un" || a.op !== "nec") return { ok: false, message: `□T part d'une formule □φ ; la ligne ${l.refs[0]} (${txt(a)}) n'en est pas une.` };
    return est(a.f, phi) ? { ok: true } : { ok: false, message: `De ${txt(a)}, □T donne ${txt(a.f)}.` };
  }

  private necR(i: number, l: LigneDN, phi: Formule): VerdictLigne {
    if (this.niveauModal() < 2) return { ok: false, message: "R□ (réitérer □φ tel quel dans une boîte stricte) est l'axiome 4 : elle suppose une relation transitive. Elle est permise en S4 et en S5, pas dans ce système." };
    const a = this.formuleImportee(i, l.refs[0] as number, "R□");
    const boite = a.t === "un" && a.op === "nec";
    const s5 = (a.t === "un" && a.op === "pos") || (a.t === "un" && a.op === "non" && a.f.t === "un" && (a.f.op === "nec" || a.f.op === "pos"));
    if (!boite && !s5) return { ok: false, message: `R□ réitère une formule □φ (et, en S5, ◇φ, ¬□φ ou ¬◇φ) ; la ligne ${l.refs[0]} est ${txt(a)}.` };
    if (!boite && this.niveauModal() < 3) return { ok: false, message: `Réitérer ${txt(a)} dans une boîte stricte suppose l'axiome 5 (relation euclidienne) : c'est permis en S5 seulement. En S4, on ne réitère que □φ.` };
    return est(a, phi) ? { ok: true } : { ok: false, message: `R□ recopie la ligne ${l.refs[0]} telle quelle : ${txt(a)}.` };
  }

  private dualite(i: number, l: LigneDN, phi: Formule): VerdictLigne {
    const a = this.formuleDe(i, l.refs[0] as number);
    const nec = (f: Formule): Formule => ({ t: "un", op: "nec", f });
    const pos = (f: Formule): Formule => ({ t: "un", op: "pos", f });
    // Les couples (de, vers) de la dualité, dans le sens de chaque règle.
    const couples: [Formule, Formule][] = [];
    if (l.regle === "posE") {
      if (a.t === "un" && a.op === "pos") couples.push([a, nonDe(nec(nonDe(a.f)))]);
      if (a.t === "un" && a.op === "pos" && a.f.t === "un" && a.f.op === "non") couples.push([a, nonDe(nec(a.f.f))]);
      if (a.t === "un" && a.op === "non" && a.f.t === "un" && a.f.op === "pos") couples.push([a, nec(nonDe(a.f.f))]);
    } else {
      if (a.t === "un" && a.op === "non" && a.f.t === "un" && a.f.op === "nec" && a.f.f.t === "un" && a.f.f.op === "non") couples.push([a, pos(a.f.f.f)]);
      if (a.t === "un" && a.op === "nec" && a.f.t === "un" && a.f.op === "non") couples.push([a, nonDe(pos(a.f.f))]);
      if (a.t === "un" && a.op === "non" && a.f.t === "un" && a.f.op === "nec") couples.push([a, pos(nonDe(a.f.f))]);
    }
    if (couples.length === 0)
      return {
        ok: false,
        message:
          l.regle === "posE"
            ? `◇E part de ◇φ, de ¬◇φ ou de ◇¬φ ; la ligne ${l.refs[0]} est ${txt(a)}.`
            : `◇I part de ¬□¬φ, de □¬φ ou de ¬□φ ; la ligne ${l.refs[0]} est ${txt(a)}.`,
      };
    if (couples.some(([, v]) => est(v, phi))) return { ok: true };
    return { ok: false, message: `De ${txt(a)}, ${REGLES[l.regle].nom} donne ${couples.map(([, v]) => txt(v)).join(" ou ")}.` };
  }

  private hypothese(i: number, l: LigneDN, phi: Formule): VerdictLigne {
    if (l.profondeur > 0) return { ok: true };
    if (this.premisses.some((p) => est(p, phi))) return { ok: true };
    return { ok: false, message: `${txt(phi)} n'est pas une prémisse de l'argument. Pour supposer quelque chose, ouvre une hypothèse en retrait.` };
  }

  private deriveeIntuitionniste(i: number, l: LigneDN, phi: Formule): boolean {
    const a = this.formuleDe(i, l.refs[0] as number);
    if (l.regle === "dm") {
      // Intuitionnistes : ¬(φ ∨ ψ) ⟷ ¬φ ∧ ¬ψ, et ¬φ ∨ ¬ψ → ¬(φ ∧ ψ). Pas ¬(φ ∧ ψ) → ¬φ ∨ ¬ψ.
      return !(a.t === "un" && a.f.t === "bin" && a.f.op === "et" && phi.t === "bin" && phi.op === "ou");
    }
    if (l.regle === "contrap") return a.t === "bin" && a.op === "imp" && est(phi, { t: "bin", op: "imp", g: nonDe(a.d), d: nonDe(a.g) });
    if (l.regle === "impdef") return a.t === "bin" && a.op === "ou";
    return true;
  }

  /* ---------- Quantificateurs ---------- */

  private toutE(i: number, l: LigneDN, phi: Formule): VerdictLigne {
    const a = this.formuleDe(i, l.refs[0] as number);
    if (a.t !== "quant" || a.q !== "tout") return { ok: false, message: `∀E part d'une formule universelle ∀x φ ; la ligne ${l.refs[0]} est ${txt(a)}.` };
    const t = instance(a.f, a.v, phi);
    if (t === undefined) return { ok: false, message: `${txt(phi)} n'est pas une instance de ${txt(a)} : remplace partout x par un même terme, sans rien changer d'autre.` };
    if (t && !librePour(a.f, a.v, t)) return { ok: false, message: `Le terme ${ecrireTerme(t)} serait capturé par un quantificateur de ${txt(a.f)}.` };
    return { ok: true };
  }

  private toutI(i: number, l: LigneDN, phi: Formule): VerdictLigne {
    const a = this.formuleDe(i, l.refs[0] as number);
    if (phi.t !== "quant" || phi.q !== "tout") return { ok: false, message: `∀I produit une formule universelle ∀x φ ; ${txt(phi)} n'en est pas une.` };
    const t = instance(phi.f, phi.v, a);
    if (t === undefined) return { ok: false, message: `La ligne ${l.refs[0]} (${txt(a)}) doit être ${txt(phi.f)} où ${phi.v} est remplacé partout par un même nom.` };
    if (t === null) return { ok: true };
    if (t.t === "fn") return { ok: false, message: "On généralise sur un nom quelconque (une constante ou une variable), pas sur un terme composé." };
    const nom = t.nom;
    if (t.t === "cst" && constantes(phi).has(nom)) return { ok: false, message: `${nom} apparaît encore dans ${txt(phi)} : il faut remplacer toutes ses occurrences par ${phi.v}.` };
    if (t.t === "var" && variablesLibres(phi).has(nom)) return { ok: false, message: `${nom} reste libre dans ${txt(phi)}.` };
    const ouvertes = this.suppositionsOuvertes(i);
    const fautive = ouvertes.find((h) => (t.t === "cst" ? constantes(h).has(nom) : variablesLibres(h).has(nom)));
    if (fautive)
      return {
        ok: false,
        message: `${nom} apparaît dans ${txt(fautive)}, une prémisse ou une hypothèse encore ouverte : ${nom} n'est pas quelconque. Ce qui est vrai de cet individu-là ne l'est pas forcément de tous.`,
      };
    return { ok: true };
  }

  private existeI(i: number, l: LigneDN, phi: Formule): VerdictLigne {
    const a = this.formuleDe(i, l.refs[0] as number);
    if (phi.t !== "quant" || phi.q !== "existe") return { ok: false, message: `∃I produit une formule existentielle ∃x φ ; ${txt(phi)} n'en est pas une.` };
    const t = instance(phi.f, phi.v, a);
    if (t === undefined) return { ok: false, message: `La ligne ${l.refs[0]} (${txt(a)}) doit être ${txt(phi.f)} où ${phi.v} est remplacé par un terme.` };
    if (t && !librePour(phi.f, phi.v, t)) return { ok: false, message: `Le terme ${ecrireTerme(t)} serait capturé.` };
    return { ok: true };
  }

  private existeE(i: number, l: LigneDN, phi: Formule): VerdictLigne {
    const a = this.formuleDe(i, l.refs[0] as number);
    if (a.t !== "quant" || a.q !== "existe") return { ok: false, message: `∃E part d'une formule existentielle ∃x φ ; la ligne ${l.refs[0]} est ${txt(a)}.` };
    const s = this.sousPreuve(i, l.refs[1]);
    const t = instance(a.f, a.v, s.hyp);
    if (t === undefined || t === null) return { ok: false, message: `La sous-preuve doit supposer ${txt(a.f)} où ${a.v} est remplacé par un nom nouveau.` };
    if (t.t !== "cst" && t.t !== "var") return { ok: false, message: "Dans la sous-preuve, le témoin est un nom (une constante nouvelle), pas un terme composé." };
    const nom = t.nom;
    const dans = (f: Formule) => (t.t === "cst" ? constantes(f).has(nom) : variablesLibres(f).has(nom));
    if (!est(s.fin, phi)) return { ok: false, message: `La sous-preuve finit par ${txt(s.fin)} : ∃E recopie cette formule.` };
    if (dans(a)) return { ok: false, message: `${nom} apparaît dans ${txt(a)} : le témoin doit être un nom nouveau.` };
    if (dans(phi)) return { ok: false, message: `${nom} apparaît dans la conclusion ${txt(phi)} : on ne sait rien de cet individu en particulier, la conclusion ne peut pas en parler.` };
    const ouvertes = this.suppositionsOuvertes(i);
    const fautive = ouvertes.find((h) => dans(h));
    if (fautive) return { ok: false, message: `${nom} apparaît déjà dans ${txt(fautive)} : choisis un nom qui n'a encore servi nulle part.` };
    return { ok: true };
  }

  private egalE(i: number, l: LigneDN, phi: Formule): VerdictLigne {
    const a = this.formuleDe(i, l.refs[0] as number);
    const b = this.formuleDe(i, l.refs[1] as number);
    for (const [eg, f] of [
      [a, b],
      [b, a],
    ] as [Formule, Formule][]) {
      if (eg.t === "egal" && (remplacementPartiel(f, phi, eg.g, eg.d) || remplacementPartiel(f, phi, eg.d, eg.g))) return { ok: true };
    }
    const eg = a.t === "egal" ? a : b.t === "egal" ? b : null;
    if (!eg) return { ok: false, message: "=E demande une identité s = t parmi les lignes citées." };
    return { ok: false, message: `${txt(phi)} ne s'obtient pas en remplaçant ${ecrireTerme(eg.g)} par ${ecrireTerme(eg.d)} (ou l'inverse) dans l'autre ligne.` };
  }
}

/* ---------- Instances et remplacements ---------- */

/**
 * Si g est φ[t/x] pour un terme t, renvoie t ; null si x n'est pas libre dans φ (et g = φ) ; undefined sinon.
 */
export function instance(phi: Formule, x: string, g: Formule): Terme | null | undefined {
  let trouve: Terme | null = null;
  const terme = (u: Terme, v: Terme, liees: Set<string>): boolean => {
    if (u.t === "var" && u.nom === x && !liees.has(x)) {
      if (trouve) return memeTerme(trouve, v);
      trouve = v;
      return true;
    }
    if (u.t !== v.t) return false;
    if (u.t === "fn") {
      const w = v as typeof u;
      return u.nom === w.nom && u.args.length === w.args.length && u.args.every((a, k) => terme(a, w.args[k], liees));
    }
    return u.nom === (v as { nom: string }).nom;
  };
  const formule = (p: Formule, q: Formule, liees: Set<string>): boolean => {
    if (p.t !== q.t) return false;
    switch (p.t) {
      case "pred": {
        const o = q as typeof p;
        return p.nom === o.nom && p.args.length === o.args.length && p.args.every((a, k) => terme(a, o.args[k], liees));
      }
      case "egal": {
        const o = q as typeof p;
        return terme(p.g, o.g, liees) && terme(p.d, o.d, liees);
      }
      case "un": {
        const o = q as typeof p;
        return p.op === o.op && (p.ag ?? "") === (o.ag ?? "") && formule(p.f, o.f, liees);
      }
      case "bin": {
        const o = q as typeof p;
        return p.op === o.op && formule(p.g, o.g, liees) && formule(p.d, o.d, liees);
      }
      case "quant": {
        const o = q as typeof p;
        if (p.q !== o.q || p.v !== o.v) return false;
        return formule(p.f, o.f, new Set([...liees, p.v]));
      }
      default:
        return memeFormule(p, q);
    }
  };
  if (!formule(phi, g, new Set())) return undefined;
  if (trouve) {
    // La substitution complète doit redonner exactement g (pas de capture cachée).
    const { resultat } = substituer(phi, x, trouve);
    if (!memeFormule(resultat, g)) return undefined;
  }
  return trouve;
}

/** b s'obtient-il de a en remplaçant certaines occurrences du terme s par le terme t ? */
export function remplacementPartiel(a: Formule, b: Formule, s: Terme, t: Terme): boolean {
  const terme = (u: Terme, v: Terme): boolean => {
    if (memeTerme(u, v)) return true;
    if (memeTerme(u, s) && memeTerme(v, t)) return true;
    if (u.t === "fn" && v.t === "fn") return u.nom === v.nom && u.args.length === v.args.length && u.args.every((x, k) => terme(x, v.args[k]));
    return false;
  };
  const formule = (p: Formule, q: Formule): boolean => {
    if (p.t !== q.t) return false;
    switch (p.t) {
      case "pred": {
        const o = q as typeof p;
        return p.nom === o.nom && p.args.length === o.args.length && p.args.every((x, k) => terme(x, o.args[k]));
      }
      case "egal": {
        const o = q as typeof p;
        return terme(p.g, o.g) && terme(p.d, o.d);
      }
      case "un": {
        const o = q as typeof p;
        return p.op === o.op && formule(p.f, o.f);
      }
      case "bin": {
        const o = q as typeof p;
        return p.op === o.op && formule(p.g, o.g) && formule(p.d, o.d);
      }
      case "quant": {
        const o = q as typeof p;
        // Les variables liées ne se remplacent pas.
        if (p.q !== o.q || p.v !== o.v) return false;
        if (variablesTerme(s).has(p.v) || variablesTerme(t).has(p.v)) return memeFormule(p, q);
        return formule(p.f, o.f);
      }
      default:
        return memeFormule(p, q);
    }
  };
  return formule(a, b);
}

function deMorgan(a: Formule, b: Formule): boolean {
  const un = (x: Formule, y: Formule) => {
    if (x.t === "un" && x.op === "non" && x.f.t === "bin" && (x.f.op === "et" || x.f.op === "ou")) {
      const autre = x.f.op === "et" ? "ou" : "et";
      return y.t === "bin" && y.op === autre && est(y.g, nonDe(x.f.g)) && est(y.d, nonDe(x.f.d));
    }
    return false;
  };
  return un(a, b) || un(b, a);
}

/** Juge une preuve entière. */
export function jugerPreuve(lignes: LigneDN[], premisses: Formule[], conclusion: Formule, sys: Systeme = SYSTEME_PROP): VerdictPreuve {
  return new Juge(lignes, premisses, sys).juger(conclusion);
}

/** Les constantes d'un terme (outil réexporté pour les composants). */
export { constantesTerme };
