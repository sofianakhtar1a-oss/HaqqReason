/*
 * Les arbres modaux étiquetés (tableaux à mondes) pour la logique modale propositionnelle (□ ◇ ⥽).
 *
 * Chaque formule porte un monde : « p, w0 » se lit « p est vraie au monde w0 ». Des lignes d'accessibilité
 * « w0 R w1 » disent que w1 est accessible depuis w0. On part des formules données, vraies au monde w0, et on
 * cherche à construire un modèle où elles sont vraies ensemble ; si toutes les branches se ferment, il n'y en a
 * aucun. Pour prouver φ, on part donc de ¬φ.
 *
 * Les règles :
 *   propositionnelles : α (une branche), β (deux branches), comme dans `tableaux.ts` ;
 *   □φ, w     : pour chaque monde v accessible (w R v) déjà présent, on ajoute φ, v ;   (¬◇φ se lit □¬φ)
 *   ◇φ, w     : un monde nouveau u, la ligne w R u et φ, u ;                           (¬□φ se lit ◇¬φ)
 *   ⥽ : φ ⥽ ψ se lit □(φ → ψ).
 * Les règles de cadre, selon le système (SYSTEMES_MODAUX) :
 *   T : réflexivité (w R w) · B : symétrie (w R v donne v R w) · 4 : transitivité (w R v, v R u donnent w R u)
 *   5 : euclidianité (w R v, w R u donnent v R u) · D : sérialité (tout monde en voit un).
 * S4 = T + 4, S5 = T + 4 + B (équivalence), KD45 = D + 4 + 5, etc.
 *
 * TERMINAISON. Trois garde-fous, qui ne retirent jamais de règle sûre :
 *   1. un ◇ déjà satisfait (un monde accessible porte déjà sa formule) ne crée pas de monde ;
 *   2. un monde est BLOQUÉ quand l'un de ses ancêtres porte au moins toutes ses formules : on ne le développe plus,
 *      et le modèle reboucle sur l'ancêtre ;
 *   3. des limites de mondes, de nœuds et de branches : au-delà, le verdict est « inconnu ».
 *
 * CORRECTION. Une branche fermée vient de règles sûres : si toutes se ferment, l'ensemble de départ est
 * insatisfiable dans le système. Une branche ouverte et achevée donne un modèle qui est VÉRIFIÉ (`vraiEn`,
 * `cadreConvient`, `problemesModele`) avant d'être rendu ; s'il ne passe pas la vérification, le verdict est « inconnu ».
 *
 * Tout ce qui est rendu (l'arbre, le modèle) est fait de données simples sérialisables.
 */
import { type Formule } from "../syntaxe/ast";
import { ecrire } from "../syntaxe/ecrire";
import { atomes, comparerNoms } from "../syntaxe/outils";
import { cadreConvient, contreModeleVerifie, type ContreModele, type ModeleKripke, problemesModele, SYSTEMES_MODAUX, type SystemeModal, vraiEn } from "../semantique/kripke";
import { decomposition } from "./tableaux";

/* ---------- Les données rendues ---------- */

export type NoeudModal = {
  /** Le numéro du nœud (dans l'ordre de construction, à partir de 1). */
  id: number;
  type: "formule" | "acces";
  /** type « formule » : la formule et son monde. */
  formule?: Formule;
  monde?: string;
  /** type « acces » : la ligne « de R vers ». */
  de?: string;
  vers?: string;
  /** type « acces », arbres multi-modaux : la relation de la ligne (« K:a », « B:a », « » pour □) ; absent : la relation sans nom. */
  relation?: string;
  /** Le texte du nœud : « p, w0 » ou « w0 R w1 ». */
  texte: string;
  /** D'où il vient : « hypothèse », « ∧ (3) », « □ (2, 4) », « T : réflexivité »… */
  justification: string;
  /** Les numéros des nœuds dont celui-ci découle. */
  sources: number[];
  /** Les nœuds suivants : un seul (même branche) ou deux (la branche se divise). */
  enfants: NoeudModal[];
  /** Sur une feuille : « fermee » (contradiction), « ouverte » (branche achevée), « inachevee » (non développée). */
  etat?: "fermee" | "ouverte" | "inachevee";
  /** Sur une feuille fermée : les numéros des nœuds contradictoires (un seul pour ⊥ ou ¬⊤). */
  fermeture?: number[];
};

export type ResultatArbreModal = {
  systeme: SystemeModal;
  racine: NoeudModal | null;
  /** « ferme » : toutes les branches se ferment ; « ouvert » : une branche ouverte achevée (modèle vérifié) ; « inconnu ». */
  statut: "ferme" | "ouvert" | "inconnu";
  /** statut « ouvert » : un modèle (du système) et le monde où toutes les formules de départ sont vraies. */
  modele?: ContreModele;
  /** statut « inconnu » : pourquoi. */
  raison?: string;
  nombreBranches: number;
  nombreMondes: number;
  nombreNoeuds: number;
};

export type OptionsArbreModal = { maxMondes?: number; maxNoeuds?: number; maxBranches?: number };

export type VerdictArbreModal = {
  verdict: "valide" | "non-valide" | "inconnu";
  /** non-valide : un contre-modèle VÉRIFIÉ (φ fausse au monde donné, cadre du système). */
  contreModele?: ContreModele;
  raison?: string;
  arbre: ResultatArbreModal;
};

/* ---------- Classification des formules ---------- */

const non = (f: Formule): Formule => ({ t: "un", op: "non", f });
/** La négation sans double négation : ¬¬φ donne φ. */
const nie = (f: Formule): Formule => (f.t === "un" && f.op === "non" ? f.f : non(f));
const clef = (f: Formule) => ecrire(f);

type Classe =
  | { k: "lit" }
  | { k: "ferme" }
  | { k: "alpha"; nom: string; res: Formule[] }
  | { k: "beta"; nom: string; res: [Formule[], Formule[]] }
  | { k: "boite"; nom: string; corps: Formule }
  | { k: "diamant"; nom: string; corps: Formule };

function classer(f: Formule): Classe {
  if (f.t === "faux") return { k: "ferme" };
  if (f.t === "un" && f.op === "non" && f.f.t === "vrai") return { k: "ferme" };
  if (f.t === "bin" && f.op === "strict") return { k: "alpha", nom: "⥽", res: [{ t: "un", op: "nec", f: { t: "bin", op: "imp", g: f.g, d: f.d } }] };
  if (f.t === "un" && f.op === "non" && f.f.t === "bin" && f.f.op === "strict") return { k: "alpha", nom: "¬⥽", res: [non({ t: "un", op: "nec", f: { t: "bin", op: "imp", g: f.f.g, d: f.f.d } })] };
  if (f.t === "un" && f.op === "nec") return { k: "boite", nom: "□", corps: f.f };
  if (f.t === "un" && f.op === "pos") return { k: "diamant", nom: "◇", corps: f.f };
  if (f.t === "un" && f.op === "non" && f.f.t === "un" && f.f.op === "nec") return { k: "diamant", nom: "¬□", corps: nie(f.f.f) };
  if (f.t === "un" && f.op === "non" && f.f.t === "un" && f.f.op === "pos") return { k: "boite", nom: "¬◇", corps: nie(f.f.f) };
  const d = decomposition(f);
  if (d.type === "alpha") return { k: "alpha", nom: d.nom, res: d.branches[0] };
  if (d.type === "beta") return { k: "beta", nom: d.nom, res: d.branches };
  return { k: "lit" };
}

/** Le langage de ces arbres : atomes, ⊤, ⊥, ¬, connecteurs binaires, □, ◇, ⥽. */
function langageSupporte(f: Formule): string | null {
  switch (f.t) {
    case "atome":
    case "vrai":
    case "faux":
      return null;
    case "un":
      if (f.op === "non" || f.op === "nec" || f.op === "pos") return langageSupporte(f.f);
      return `L'opérateur ${f.op} n'est pas un opérateur de la logique modale simple (□ ◇ ⥽).`;
    case "bin":
      if (["et", "ou", "imp", "eq", "xor", "nand", "nor", "strict"].includes(f.op)) return langageSupporte(f.g) ?? langageSupporte(f.d);
      return `Le connecteur ${f.op} n'est pas pris en charge par les arbres modaux.`;
    default:
      return "Cette formule sort de la logique modale propositionnelle (□ ◇ ⥽).";
  }
}

/* ---------- Une branche ---------- */

type Item =
  | { id: number; kind: "f"; f: Formule; w: string; cle: string; classe: Classe; fait: boolean; noeud: NoeudModal }
  | { id: number; kind: "r"; a: string; b: string; noeud: NoeudModal };

type Branche = {
  feuille: NoeudModal;
  items: Item[];
  /** « formule|monde » → numéro. */
  cles: Map<string, number>;
  /** « a|b » → numéro de la ligne. */
  arcs: Map<string, number>;
  mondes: string[];
  parent: Map<string, string>;
  /** Les couples (□-formule, monde) déjà appliqués. */
  appliques: Set<string>;
  ferme: boolean;
};

function cloner(b: Branche): Branche {
  return {
    feuille: b.feuille,
    items: b.items.map((x) => ({ ...x })),
    cles: new Map(b.cles),
    arcs: new Map(b.arcs),
    mondes: [...b.mondes],
    parent: new Map(b.parent),
    appliques: new Set(b.appliques),
    ferme: b.ferme,
  };
}

type Propriete = "reflexif" | "symetrique" | "transitif" | "seriel" | "euclidien";

function proprietesDe(systeme: SystemeModal): Propriete[] {
  const sortie = new Set<Propriete>();
  for (const p of SYSTEMES_MODAUX[systeme].proprietes) {
    if (p === "equivalence") {
      sortie.add("reflexif");
      sortie.add("symetrique");
      sortie.add("transitif");
    } else if (p === "reflexif" || p === "symetrique" || p === "transitif" || p === "seriel" || p === "euclidien") sortie.add(p);
  }
  return [...sortie];
}

const nomsSources = (s: number[]) => (s.length ? ` (${s.join(", ")})` : "");

class Constructeur {
  compteur = 0;
  noeuds = 0;
  branches = 1;
  limite: string | null = null;
  readonly props: Propriete[];
  readonly maxMondes: number;
  readonly maxNoeuds: number;
  readonly maxBranches: number;

  constructor(
    private systeme: SystemeModal,
    options: OptionsArbreModal,
  ) {
    this.props = proprietesDe(systeme);
    this.maxMondes = options.maxMondes ?? 16;
    this.maxNoeuds = options.maxNoeuds ?? 1500;
    this.maxBranches = options.maxBranches ?? 120;
  }

  private noeud(partiel: Omit<NoeudModal, "id" | "enfants">): NoeudModal {
    this.noeuds++;
    return { id: ++this.compteur, enfants: [], ...partiel };
  }

  /** Accroche un nœud au bout de la branche ; renvoie false si la branche se ferme (ou si la formule était déjà là). */
  private accrocher(b: Branche, n: NoeudModal, racine: { r: NoeudModal | null }) {
    if (racine.r === null) racine.r = n;
    else b.feuille.enfants.push(n);
    b.feuille = n;
  }

  /**
   * Ajoute « f, w » à la branche. Renvoie « deja » si elle y était, « ferme » si la branche se ferme, « ajoute » sinon.
   */
  ajouterFormule(b: Branche, f: Formule, w: string, justification: string, sources: number[], racine: { r: NoeudModal | null }): "deja" | "ferme" | "ajoute" {
    const cle = `${clef(f)}|${w}`;
    if (b.cles.has(cle)) return "deja";
    const n = this.noeud({ type: "formule", formule: f, monde: w, texte: `${clef(f)}, ${w}`, justification, sources });
    this.accrocher(b, n, racine);
    const classe = classer(f);
    b.items.push({ id: n.id, kind: "f", f, w, cle: clef(f), classe, fait: false, noeud: n });
    b.cles.set(cle, n.id);
    // Fermeture : ⊥, ¬⊤, ou la formule et sa négation au même monde.
    if (classe.k === "ferme") {
      n.etat = "fermee";
      n.fermeture = [n.id];
      b.ferme = true;
      return "ferme";
    }
    const complement = f.t === "un" && f.op === "non" ? f.f : non(f);
    const autre = b.cles.get(`${clef(complement)}|${w}`);
    if (autre !== undefined) {
      n.etat = "fermee";
      n.fermeture = [autre, n.id];
      b.ferme = true;
      return "ferme";
    }
    return "ajoute";
  }

  ajouterArc(b: Branche, a: string, c: string, justification: string, sources: number[], racine: { r: NoeudModal | null }) {
    const n = this.noeud({ type: "acces", de: a, vers: c, texte: `${a} R ${c}`, justification, sources });
    this.accrocher(b, n, racine);
    b.items.push({ id: n.id, kind: "r", a, b: c, noeud: n });
    b.arcs.set(`${a}|${c}`, n.id);
  }

  /** Les formules d'un monde (sans le monde), pour le blocage. */
  private etiquette(b: Branche, w: string): Set<string> {
    const s = new Set<string>();
    for (const it of b.items) if (it.kind === "f" && it.w === w) s.add(it.cle);
    return s;
  }

  private ancetres(b: Branche, w: string): string[] {
    const liste: string[] = [];
    let p = b.parent.get(w);
    while (p !== undefined) {
      liste.push(p);
      p = b.parent.get(p);
    }
    return liste.reverse(); // du plus ancien au plus proche
  }

  /** L'ancêtre le plus ancien qui porte au moins toutes les formules de w (le bloqueur), s'il y en a un. */
  bloqueur(b: Branche, w: string): string | null {
    const e = this.etiquette(b, w);
    for (const a of this.ancetres(b, w)) {
      const ea = this.etiquette(b, a);
      let inclus = true;
      for (const x of e) if (!ea.has(x)) inclus = false;
      if (inclus) return a;
    }
    return null;
  }

  private possede(b: Branche, f: Formule, w: string) {
    return b.cles.has(`${clef(f)}|${w}`);
  }

  /**
   * Une étape : applique une règle. Renvoie « ferme » si la branche s'est fermée, « fini » si aucune règle ne
   * s'applique, « limite » si une limite est atteinte, « etape » sinon ; « scission » si une règle β a divisé la branche
   * (la nouvelle branche est alors dans `nouvelle`).
   */
  etape(b: Branche, racine: { r: NoeudModal | null }): { r: "ferme" | "fini" | "limite" | "etape" } | { r: "scission"; nouvelle: Branche } {
    if (b.ferme) return { r: "ferme" };
    if (this.noeuds > this.maxNoeuds) {
      this.limite = `L'arbre dépasse ${this.maxNoeuds} nœuds.`;
      return { r: "limite" };
    }
    const issue = (x: "deja" | "ferme" | "ajoute") => (x === "ferme" ? ({ r: "ferme" } as const) : null);

    // 1. Règles α.
    for (const it of b.items) {
      if (it.kind !== "f" || it.fait || it.classe.k !== "alpha") continue;
      it.fait = true;
      for (const g of it.classe.res) {
        const x = issue(this.ajouterFormule(b, g, it.w, `${it.classe.nom}${nomsSources([it.id])}`, [it.id], racine));
        if (x) return x;
      }
      return { r: "etape" };
    }
    // 2. Règles de cadre qui n'ajoutent que des lignes d'accessibilité.
    const cadre = this.regleCadre(b, racine);
    if (cadre) return { r: "etape" };
    // 3. Règle □ : pour chaque monde accessible.
    for (const it of b.items) {
      if (it.kind !== "f" || it.classe.k !== "boite") continue;
      for (const [cle, idArc] of b.arcs) {
        const [a, v] = cle.split("|");
        if (a !== it.w) continue;
        const marque = `${it.id}|${v}`;
        if (b.appliques.has(marque)) continue;
        b.appliques.add(marque);
        if (this.possede(b, it.classe.corps, v)) continue;
        const x = issue(this.ajouterFormule(b, it.classe.corps, v, `${it.classe.nom}${nomsSources([it.id, idArc])}`, [it.id, idArc], racine));
        return x ?? { r: "etape" };
      }
    }
    // 4. Règles β : on divise la branche (sauf si l'un des côtés est déjà satisfait).
    for (const it of b.items) {
      if (it.kind !== "f" || it.fait || it.classe.k !== "beta") continue;
      it.fait = true;
      const [g0, g1] = it.classe.res;
      const reste = (gs: Formule[]) => gs.filter((g) => !this.possede(b, g, it.w));
      const r0 = reste(g0);
      const r1 = reste(g1);
      if (r0.length === 0 || r1.length === 0) return { r: "etape" }; // un côté est déjà vrai : rien à diviser
      if (this.branches + 1 > this.maxBranches) {
        this.limite = `L'arbre dépasse ${this.maxBranches} branches.`;
        return { r: "limite" };
      }
      this.branches++;
      const autre = cloner(b);
      // Le côté gauche sur la branche courante, le côté droit sur la copie (même feuille de départ).
      const nom = it.classe.nom;
      for (const g of r0) {
        const x = issue(this.ajouterFormule(b, g, it.w, `${nom}${nomsSources([it.id])}`, [it.id], racine));
        if (x) break;
      }
      for (const g of r1) {
        const x = issue(this.ajouterFormule(autre, g, it.w, `${nom}${nomsSources([it.id])}`, [it.id], racine));
        if (x) break;
      }
      return { r: "scission", nouvelle: autre };
    }
    // 5. Règles qui créent un monde : ◇, puis sérialité.
    return this.generer(b, racine);
  }

  /** Une règle de cadre qui ajoute une ligne d'accessibilité, si une est applicable. */
  private regleCadre(b: Branche, racine: { r: NoeudModal | null }): boolean {
    const arcs = [...b.arcs.entries()].map(([k, id]) => ({ id, a: k.split("|")[0], c: k.split("|")[1] }));
    const a = (x: string, y: string) => b.arcs.has(`${x}|${y}`);
    if (this.props.includes("reflexif"))
      for (const w of b.mondes)
        if (!a(w, w)) {
          this.ajouterArc(b, w, w, "T : réflexivité", [], racine);
          return true;
        }
    if (this.props.includes("symetrique"))
      for (const r of arcs)
        if (!a(r.c, r.a)) {
          this.ajouterArc(b, r.c, r.a, `B : symétrie${nomsSources([r.id])}`, [r.id], racine);
          return true;
        }
    if (this.props.includes("transitif"))
      for (const r of arcs)
        for (const s of arcs)
          if (r.c === s.a && !a(r.a, s.c)) {
            this.ajouterArc(b, r.a, s.c, `4 : transitivité${nomsSources([r.id, s.id])}`, [r.id, s.id], racine);
            return true;
          }
    if (this.props.includes("euclidien"))
      for (const r of arcs)
        for (const s of arcs)
          if (r.a === s.a && !a(r.c, s.c)) {
            this.ajouterArc(b, r.c, s.c, `5 : euclidianité${nomsSources([r.id, s.id])}`, [r.id, s.id], racine);
            return true;
          }
    return false;
  }

  private generer(b: Branche, racine: { r: NoeudModal | null }): { r: "ferme" | "fini" | "limite" | "etape" } {
    // ◇ : un monde nouveau, sauf si un monde accessible porte déjà la formule, ou si le monde est bloqué.
    for (const it of b.items) {
      if (it.kind !== "f" || it.fait || it.classe.k !== "diamant") continue;
      const corps = it.classe.corps;
      const satisfait = [...b.arcs.keys()].some((k) => {
        const [x, v] = k.split("|");
        return x === it.w && this.possede(b, corps, v);
      });
      if (satisfait) {
        it.fait = true;
        continue;
      }
      if (this.bloqueur(b, it.w) !== null) continue;
      if (b.mondes.length >= this.maxMondes) {
        this.limite = `L'arbre dépasse ${this.maxMondes} mondes.`;
        return { r: "limite" };
      }
      it.fait = true;
      const u = `w${b.mondes.length}`;
      b.mondes.push(u);
      b.parent.set(u, it.w);
      this.ajouterArc(b, it.w, u, `${it.classe.nom}${nomsSources([it.id])}`, [it.id], racine);
      const x = this.ajouterFormule(b, corps, u, `${it.classe.nom}${nomsSources([it.id])}`, [it.id], racine);
      return x === "ferme" ? { r: "ferme" } : { r: "etape" };
    }
    // Sérialité : tout monde non bloqué en voit au moins un.
    if (this.props.includes("seriel")) {
      for (const w of b.mondes) {
        if ([...b.arcs.keys()].some((k) => k.split("|")[0] === w)) continue;
        if (this.bloqueur(b, w) !== null) continue;
        if (b.mondes.length >= this.maxMondes) {
          this.limite = `L'arbre dépasse ${this.maxMondes} mondes.`;
          return { r: "limite" };
        }
        const u = `w${b.mondes.length}`;
        b.mondes.push(u);
        b.parent.set(u, w);
        this.ajouterArc(b, w, u, "D : sérialité", [], racine);
        return { r: "etape" };
      }
    }
    return { r: "fini" };
  }

  /* ---------- Le modèle d'une branche ouverte ---------- */

  modele(b: Branche, atomesDepart: string[]): ModeleKripke {
    // Chaque monde bloqué est remplacé par son bloqueur ; les mondes non bloqués sont gardés.
    const rep = new Map<string, string>();
    for (const w of b.mondes) rep.set(w, this.bloqueur(b, w) ?? w);
    const arcs = new Set<string>();
    for (const k of b.arcs.keys()) {
      const [x, y] = k.split("|");
      if (rep.get(x) !== x) continue; // les lignes qui partent d'un monde bloqué sont remplacées par celles de son bloqueur
      arcs.add(`${x}|${rep.get(y) ?? y}`);
    }
    // On referme la relation sous les propriétés du cadre (la redirection peut en défaire).
    let change = true;
    const ajoute = (x: string, y: string) => {
      if (!arcs.has(`${x}|${y}`)) {
        arcs.add(`${x}|${y}`);
        change = true;
      }
    };
    const vivants = b.mondes.filter((w) => rep.get(w) === w);
    while (change) {
      change = false;
      const liste = [...arcs].map((k) => k.split("|") as [string, string]);
      if (this.props.includes("reflexif")) for (const w of vivants) ajoute(w, w);
      if (this.props.includes("symetrique")) for (const [x, y] of liste) ajoute(y, x);
      if (this.props.includes("transitif")) for (const [x, y] of liste) for (const [y2, z] of liste) if (y === y2) ajoute(x, z);
      if (this.props.includes("euclidien")) for (const [x, y] of liste) for (const [x2, z] of liste) if (x === x2) ajoute(y, z);
    }
    // Les mondes atteignables depuis w0.
    const vus = new Set<string>(["w0"]);
    const pile = ["w0"];
    while (pile.length) {
      const w = pile.pop()!;
      for (const k of arcs) {
        const [x, y] = k.split("|");
        if (x === w && !vus.has(y)) {
          vus.add(y);
          pile.push(y);
        }
      }
    }
    const mondes = vivants.filter((w) => vus.has(w));
    const relation: [string, string][] = [...arcs]
      .map((k) => k.split("|") as [string, string])
      .filter(([x, y]) => vus.has(x) && vus.has(y))
      .sort((p, q) => comparerNoms(p[0], q[0]) || comparerNoms(p[1], q[1]));
    const valuation: Record<string, string[]> = {};
    for (const p of [...new Set(atomesDepart)].sort(comparerNoms)) valuation[p] = [];
    for (const it of b.items) {
      if (it.kind === "f" && it.f.t === "atome" && mondes.includes(it.w)) {
        const l = valuation[it.f.nom] ?? (valuation[it.f.nom] = []);
        if (!l.includes(it.w)) l.push(it.w);
      }
    }
    for (const p of Object.keys(valuation)) valuation[p].sort(comparerNoms);
    return { mondes: mondes.sort(comparerNoms), relations: { "": relation }, valuation };
  }
}

/* ---------- L'arbre ---------- */

/**
 * Construit l'arbre modal de ces formules, supposées vraies ensemble au monde w0, dans le système.
 * Le développement s'arrête à la première branche ouverte achevée (le modèle est alors lu et vérifié).
 */
export function arbreModal(formules: Formule[], systeme: SystemeModal, options: OptionsArbreModal = {}): ResultatArbreModal {
  const vide = (raison: string): ResultatArbreModal => ({ systeme, racine: null, statut: "inconnu", raison, nombreBranches: 0, nombreMondes: 0, nombreNoeuds: 0 });
  if (formules.length === 0) return vide("Il faut au moins une formule pour construire un arbre.");
  for (const f of formules) {
    const p = langageSupporte(f);
    if (p) return vide(p);
  }
  const c = new Constructeur(systeme, options);
  const racine: { r: NoeudModal | null } = { r: null };
  const depart: Branche = { feuille: null as unknown as NoeudModal, items: [], cles: new Map(), arcs: new Map(), mondes: ["w0"], parent: new Map(), appliques: new Set(), ferme: false };
  for (const f of formules) {
    if (c.ajouterFormule(depart, f, "w0", "hypothèse", [], racine) === "ferme") break;
  }
  const pendantes: Branche[] = [depart];
  const fermees: Branche[] = [];
  let ouverte: Branche | null = null;
  let mondesMax = 1;
  while (pendantes.length && !ouverte && !c.limite) {
    const b = pendantes.pop()!;
    // On développe cette branche jusqu'au bout (ou jusqu'à une scission : la nouvelle branche est empilée).
    for (;;) {
      mondesMax = Math.max(mondesMax, b.mondes.length);
      const e = c.etape(b, racine);
      if (e.r === "ferme") {
        fermees.push(b);
        break;
      }
      if (e.r === "fini") {
        ouverte = b;
        break;
      }
      if (e.r === "limite") {
        pendantes.push(b);
        break;
      }
      if (e.r === "scission") {
        if (!e.nouvelle.ferme) pendantes.push(e.nouvelle);
        else fermees.push(e.nouvelle);
        if (b.ferme) {
          fermees.push(b);
          break;
        }
      }
    }
  }
  const sortie: ResultatArbreModal = { systeme, racine: racine.r, statut: "inconnu", nombreBranches: c.branches, nombreMondes: mondesMax, nombreNoeuds: c.noeuds };
  // Les feuilles non terminées sont marquées.
  for (const b of pendantes) if (!b.ferme && b !== ouverte && b.feuille.etat === undefined) b.feuille.etat = "inachevee";
  if (c.limite) return { ...sortie, raison: `${c.limite} Le verdict reste inconnu.` };
  if (!ouverte) return { ...sortie, statut: "ferme" };
  ouverte.feuille.etat = "ouverte";
  const modele = c.modele(ouverte, formules.flatMap((f) => [...atomes(f)]));
  const cm: ContreModele = { modele, monde: "w0" };
  const bon =
    problemesModele(modele).length === 0 &&
    cadreConvient(modele, systeme) &&
    formules.every((f) => {
      try {
        return vraiEn(modele, "w0", f);
      } catch {
        return false;
      }
    });
  if (!bon) return { ...sortie, raison: "Le modèle lu sur la branche ouverte n'a pas passé la vérification : verdict refusé par prudence." };
  return { ...sortie, statut: "ouvert", modele: cm };
}

/**
 * φ est-elle valide dans le système ? On construit l'arbre de ¬φ : fermé, φ est valide ; branche ouverte achevée, on lit
 * un contre-modèle (vérifié : cadre du système, φ fausse au monde donné) ; sinon « inconnu ».
 */
export function validiteParArbre(phi: Formule, systeme: SystemeModal, options: OptionsArbreModal = {}): VerdictArbreModal {
  const arbre = arbreModal([non(phi)], systeme, options);
  if (arbre.statut === "ferme") return { verdict: "valide", arbre };
  if (arbre.statut === "ouvert" && arbre.modele) {
    if (contreModeleVerifie(phi, systeme, arbre.modele)) return { verdict: "non-valide", contreModele: arbre.modele, arbre };
    return { verdict: "inconnu", raison: "Le contre-modèle n'a pas passé la vérification : verdict refusé par prudence.", arbre };
  }
  return { verdict: "inconnu", raison: arbre.raison, arbre };
}

/** Les nœuds de l'arbre, dans l'ordre de construction. */
export function noeudsDeLArbre(a: ResultatArbreModal): NoeudModal[] {
  const sortie: NoeudModal[] = [];
  const visiter = (n: NoeudModal) => {
    sortie.push(n);
    n.enfants.forEach(visiter);
  };
  if (a.racine) visiter(a.racine);
  return sortie.sort((x, y) => x.id - y.id);
}

/** Les feuilles de l'arbre. */
export function feuillesDeLArbre(a: ResultatArbreModal): NoeudModal[] {
  return noeudsDeLArbre(a).filter((n) => n.enfants.length === 0);
}
