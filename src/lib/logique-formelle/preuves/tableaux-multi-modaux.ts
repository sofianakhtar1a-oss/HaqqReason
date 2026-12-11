/*
 * Les arbres modaux étiquetés MULTI-MODAUX : une relation d'accessibilité par agent, plus la relation sans nom pour □ ◇.
 *
 * Chaque relation a son nom (« clé » du modèle de Kripke) : « » pour □ ◇ ⥽, « K:a » pour K_a, « B:a » pour B_a. Une
 * ligne d'accessibilité se lit « w0 R_a w1 » (savoir de a), « w0 R_B(a) w1 » (croyance de a) ou « w0 R w1 ». Les règles
 * sont celles de `tableaux-modaux.ts`, relation par relation :
 *   K_a φ, w : pour chaque v avec w R_a v, φ, v      ¬K_a φ, w : un monde nouveau u, w R_a u, ¬φ, u
 *   B_a de même sur R_B(a) ; ◇ et □ sur la relation sans nom ; ⟨K_a⟩ = ¬K_a¬ (dual).
 *   E_G φ (« tout le monde dans G sait ») se lit la conjonction des K_a φ, a ∈ G (le groupe doit être donné).
 *   TEMPS DE PRIOR : G φ et F φ suivent R vers l'avant (comme □ et ◇) ; H φ et P φ suivent R à rebours (H φ en w se propage à
 *   tout v tel que v R w ; P φ en w crée un monde v avec v R w). Kt = aucune condition, Kt4 = R transitive (la transitivité
 *   sert aussi à la propagation de H : les lignes ajoutées par la règle 4 sont lues dans les deux sens). U et S : inconnu.
 *   Le savoir commun C_G et le savoir distribué D_G ne sont pas pris en charge : verdict « inconnu ».
 * Chaque relation obéit au système demandé (le même pour toutes, ou une table relation/agent → système) : règles de cadre
 * T, B, 4, 5, D appliquées aux seules lignes de cette relation.
 *
 * ANNONCES PUBLIQUES. Une formule avec annonce est d'abord traduite par les axiomes de réduction (`annonces.ts`), puis
 * jugée.
 *
 * CORRECTION ET TERMINAISON. Comme pour les arbres mono-modaux : les règles sont sûres, donc un arbre fermé prouve
 * l'insatisfiabilité ; une branche ouverte achevée donne un modèle (mondes bloqués redirigés vers leur bloqueur,
 * relations refermées sous les propriétés du cadre) qui est VÉRIFIÉ (`vraiEn`, `cadreConvient` pour chaque relation) avant
 * d'être rendu ; limites de mondes, de nœuds et de branches : au-delà, « inconnu ».
 */
import { type Formule } from "../syntaxe/ast";
import { ecrire } from "../syntaxe/ecrire";
import { atomes, comparerNoms } from "../syntaxe/outils";
import { cadreConvient, type ContreModele, type ModeleKripke, problemesModele, SYSTEMES_MODAUX, type SystemeModal, vraiEn } from "../semantique/kripke";
import { decomposition } from "./tableaux";
import { reduireAnnonces } from "./annonces";
import type { NoeudModal, OptionsArbreModal, ResultatArbreModal } from "./tableaux-modaux";

/* ---------- Les systèmes par relation ---------- */

/** Un système pour toutes les relations, ou une table : clé de relation (« K:a »), agent (« a »), « » (□) ou « * » (défaut) → système. */
export type SystemesAgents = SystemeModal | Record<string, SystemeModal>;

export function agentDe(rel: string): string {
  const i = rel.indexOf(":");
  return i < 0 ? rel : rel.slice(i + 1);
}

/** Le système de la relation `rel` (par défaut K). */
export function systemeDeRelation(systemes: SystemesAgents, rel: string): SystemeModal {
  if (typeof systemes === "string") return systemes;
  return systemes[rel] ?? (rel !== "" ? systemes[agentDe(rel)] : undefined) ?? systemes["*"] ?? "K";
}

/** Le nom lisible d'une relation : R, R_a, R_B(a). */
export function nomRelation(rel: string): string {
  if (rel === "") return "R";
  if (rel.startsWith("B:")) return `R_B(${rel.slice(2)})`;
  return `R_${agentDe(rel)}`;
}

/** Le modèle a-t-il, pour chaque relation qu'il porte, un cadre du système de cette relation ? */
export function cadresConviennent(modele: ModeleKripke, systemes: SystemesAgents): boolean {
  return Object.keys(modele.relations).every((rel) => cadreConvient(modele, systemeDeRelation(systemes, rel), rel));
}

/* ---------- Normalisation : le langage de l'arbre ---------- */

const non = (f: Formule): Formule => ({ t: "un", op: "non", f });
const nie = (f: Formule): Formule => (f.t === "un" && f.op === "non" ? f.f : non(f));
const clef = (f: Formule) => ecrire(f);

class HorsLangage extends Error {}

const relationDe = (op: "K" | "B", ag: string | undefined): string => {
  const a = (ag ?? "").trim();
  if (!a || a.includes(",")) throw new HorsLangage(`${op} demande un seul agent.`);
  return `${op}:${a}`;
};

/** E_G → conjonction des K_a ; ⥽ → □(→) ; refuse ce que l'arbre ne sait pas traiter. */
function normaliser(f: Formule): Formule {
  switch (f.t) {
    case "atome":
    case "vrai":
    case "faux":
      return f;
    case "un":
      switch (f.op) {
        case "non":
        case "nec":
        case "pos":
        case "G":
        case "F":
        case "H":
        case "P":
          return { ...f, f: normaliser(f.f) };
        case "K":
        case "B":
          relationDe(f.op, f.ag);
          return { ...f, ag: (f.ag ?? "").trim(), f: normaliser(f.f) };
        case "E": {
          const g = (f.ag ?? "").split(",").map((s) => s.trim()).filter(Boolean);
          if (g.length === 0) throw new HorsLangage("E demande un groupe d'agents : le moteur ne sait pas qui « tout le monde » désigne.");
          const corps = normaliser(f.f);
          return [...new Set(g)].map((a): Formule => ({ t: "un", op: "K", ag: a, f: corps })).reduce((x, y) => ({ t: "bin", op: "et", g: x, d: y }));
        }
        case "C":
          throw new HorsLangage("Le savoir commun C_G n'est pas pris en charge par les arbres multi-modaux.");
        case "D":
          throw new HorsLangage("Le savoir distribué D_G n'est pas pris en charge par les arbres multi-modaux.");
        default:
          throw new HorsLangage(`L'opérateur ${f.op} n'est pas un opérateur modal ou épistémique de ces arbres (□ ◇ K B E).`);
      }
    case "bin":
      if (f.op === "strict") return { t: "un", op: "nec", f: { t: "bin", op: "imp", g: normaliser(f.g), d: normaliser(f.d) } };
      if (["et", "ou", "imp", "eq", "xor", "nand", "nor"].includes(f.op)) return { ...f, g: normaliser(f.g), d: normaliser(f.d) };
      throw new HorsLangage(`Le connecteur ${f.op} n'est pas pris en charge par les arbres modaux.`);
    default:
      throw new HorsLangage("Cette formule sort de la logique modale ou épistémique propositionnelle.");
  }
}

/** Les relations qu'emploie une formule normalisée. */
function relationsDe(f: Formule, sortie: Set<string>): void {
  if (f.t === "un") {
    if (f.op === "nec" || f.op === "pos" || f.op === "G" || f.op === "F" || f.op === "H" || f.op === "P") sortie.add("");
    else if (f.op === "K" || f.op === "B") sortie.add(`${f.op}:${(f.ag ?? "").trim()}`);
    relationsDe(f.f, sortie);
  } else if (f.t === "bin") {
    relationsDe(f.g, sortie);
    relationsDe(f.d, sortie);
  }
}

type Classe =
  | { k: "lit" }
  | { k: "ferme" }
  | { k: "alpha"; nom: string; res: Formule[] }
  | { k: "beta"; nom: string; res: [Formule[], Formule[]] }
  | { k: "boite"; nom: string; rel: string; inv: boolean; corps: Formule }
  | { k: "diamant"; nom: string; rel: string; inv: boolean; corps: Formule };

/** L'opérateur de nécessité d'une formule : sa relation et son nom, ou null. */
function boiteDe(f: Formule): { rel: string; nom: string; inv: boolean } | null {
  if (f.t !== "un") return null;
  if (f.op === "nec") return { rel: "", nom: "□", inv: false };
  if (f.op === "G") return { rel: "", nom: "G", inv: false };
  if (f.op === "H") return { rel: "", nom: "H", inv: true };
  if (f.op === "K" || f.op === "B") return { rel: relationDe(f.op, f.ag), nom: `${f.op}_${(f.ag ?? "").trim()}`, inv: false };
  return null;
}
function diamantDe(f: Formule): { rel: string; nom: string; inv: boolean } | null {
  if (f.t === "un" && f.op === "pos") return { rel: "", nom: "◇", inv: false };
  if (f.t === "un" && f.op === "F") return { rel: "", nom: "F", inv: false };
  if (f.t === "un" && f.op === "P") return { rel: "", nom: "P", inv: true };
  return null;
}

function classer(f: Formule): Classe {
  if (f.t === "faux") return { k: "ferme" };
  if (f.t === "un" && f.op === "non" && f.f.t === "vrai") return { k: "ferme" };
  const b = boiteDe(f);
  if (b && f.t === "un") return { k: "boite", ...b, corps: f.f };
  const d = diamantDe(f);
  if (d && f.t === "un") return { k: "diamant", ...d, corps: f.f };
  if (f.t === "un" && f.op === "non") {
    const bi = boiteDe(f.f);
    if (bi && f.f.t === "un") return { k: "diamant", rel: bi.rel, inv: bi.inv, nom: `¬${bi.nom}`, corps: nie(f.f.f) };
    const di = diamantDe(f.f);
    if (di && f.f.t === "un") return { k: "boite", rel: di.rel, inv: di.inv, nom: `¬${di.nom}`, corps: nie(f.f.f) };
  }
  const dec = decomposition(f);
  if (dec.type === "alpha") return { k: "alpha", nom: dec.nom, res: dec.branches[0] };
  if (dec.type === "beta") return { k: "beta", nom: dec.nom, res: dec.branches };
  return { k: "lit" };
}

/* ---------- Une branche ---------- */

type Arc = { id: number; rel: string; a: string; b: string };
type Item =
  | { id: number; kind: "f"; f: Formule; w: string; cle: string; classe: Classe; fait: boolean; noeud: NoeudModal }
  | { id: number; kind: "r"; a: string; b: string; rel: string; noeud: NoeudModal };

type Branche = {
  feuille: NoeudModal;
  items: Item[];
  cles: Map<string, number>;
  /** « rel|a|b » → l'arc. */
  arcs: Map<string, Arc>;
  mondes: string[];
  parent: Map<string, string>;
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
const cleArc = (rel: string, a: string, b: string) => `${rel}|${a}|${b}`;

type Racine = { r: NoeudModal | null };

class Constructeur {
  compteur = 0;
  noeuds = 0;
  branches = 1;
  limite: string | null = null;
  readonly props = new Map<string, Propriete[]>();
  readonly maxMondes: number;
  readonly maxNoeuds: number;
  readonly maxBranches: number;

  constructor(
    readonly rels: string[],
    systemes: SystemesAgents,
    options: OptionsArbreModal,
  ) {
    for (const r of rels) this.props.set(r, proprietesDe(systemeDeRelation(systemes, r)));
    this.maxMondes = options.maxMondes ?? 24;
    this.maxNoeuds = options.maxNoeuds ?? 3000;
    this.maxBranches = options.maxBranches ?? 200;
  }

  private noeud(partiel: Omit<NoeudModal, "id" | "enfants">): NoeudModal {
    this.noeuds++;
    return { id: ++this.compteur, enfants: [], ...partiel };
  }

  private accrocher(b: Branche, n: NoeudModal, racine: Racine) {
    if (racine.r === null) racine.r = n;
    else b.feuille.enfants.push(n);
    b.feuille = n;
  }

  ajouterFormule(b: Branche, f: Formule, w: string, justification: string, sources: number[], racine: Racine): "deja" | "ferme" | "ajoute" {
    const cle = `${clef(f)}|${w}`;
    if (b.cles.has(cle)) return "deja";
    const n = this.noeud({ type: "formule", formule: f, monde: w, texte: `${clef(f)}, ${w}`, justification, sources });
    this.accrocher(b, n, racine);
    const classe = classer(f);
    b.items.push({ id: n.id, kind: "f", f, w, cle: clef(f), classe, fait: false, noeud: n });
    b.cles.set(cle, n.id);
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

  ajouterArc(b: Branche, rel: string, a: string, c: string, justification: string, sources: number[], racine: Racine) {
    const n = this.noeud({ type: "acces", de: a, vers: c, relation: rel, texte: `${a} ${nomRelation(rel)} ${c}`, justification, sources });
    this.accrocher(b, n, racine);
    b.items.push({ id: n.id, kind: "r", a, b: c, rel, noeud: n });
    b.arcs.set(cleArc(rel, a, c), { id: n.id, rel, a, b: c });
  }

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
    return liste.reverse();
  }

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

  etape(b: Branche, racine: Racine): { r: "ferme" | "fini" | "limite" | "etape" } | { r: "scission"; nouvelle: Branche } {
    if (b.ferme) return { r: "ferme" };
    if (this.noeuds > this.maxNoeuds) {
      this.limite = `L'arbre dépasse ${this.maxNoeuds} nœuds.`;
      return { r: "limite" };
    }
    const issue = (x: "deja" | "ferme" | "ajoute") => (x === "ferme" ? ({ r: "ferme" } as const) : null);

    for (const it of b.items) {
      if (it.kind !== "f" || it.fait || it.classe.k !== "alpha") continue;
      it.fait = true;
      for (const g of it.classe.res) {
        const x = issue(this.ajouterFormule(b, g, it.w, `${it.classe.nom}${nomsSources([it.id])}`, [it.id], racine));
        if (x) return x;
      }
      return { r: "etape" };
    }
    if (this.regleCadre(b, racine)) return { r: "etape" };
    for (const it of b.items) {
      if (it.kind !== "f" || it.classe.k !== "boite") continue;
      for (const arc of [...b.arcs.values()]) {
        const ici = it.classe.inv ? arc.b : arc.a;
        const la = it.classe.inv ? arc.a : arc.b;
        if (arc.rel !== it.classe.rel || ici !== it.w) continue;
        const marque = `${it.id}|${la}`;
        if (b.appliques.has(marque)) continue;
        b.appliques.add(marque);
        if (this.possede(b, it.classe.corps, la)) continue;
        const x = issue(this.ajouterFormule(b, it.classe.corps, la, `${it.classe.nom}${nomsSources([it.id, arc.id])}`, [it.id, arc.id], racine));
        return x ?? { r: "etape" };
      }
    }
    for (const it of b.items) {
      if (it.kind !== "f" || it.fait || it.classe.k !== "beta") continue;
      it.fait = true;
      const [g0, g1] = it.classe.res;
      const reste = (gs: Formule[]) => gs.filter((g) => !this.possede(b, g, it.w));
      const r0 = reste(g0);
      const r1 = reste(g1);
      if (r0.length === 0 || r1.length === 0) return { r: "etape" };
      if (this.branches + 1 > this.maxBranches) {
        this.limite = `L'arbre dépasse ${this.maxBranches} branches.`;
        return { r: "limite" };
      }
      this.branches++;
      const autre = cloner(b);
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
    return this.generer(b, racine);
  }

  private regleCadre(b: Branche, racine: Racine): boolean {
    for (const rel of this.rels) {
      const props = this.props.get(rel) ?? [];
      if (props.length === 0) continue;
      const arcs = [...b.arcs.values()].filter((x) => x.rel === rel);
      const a = (x: string, y: string) => b.arcs.has(cleArc(rel, x, y));
      if (props.includes("reflexif"))
        for (const w of b.mondes)
          if (!a(w, w)) {
            this.ajouterArc(b, rel, w, w, "T : réflexivité", [], racine);
            return true;
          }
      if (props.includes("symetrique"))
        for (const r of arcs)
          if (!a(r.b, r.a)) {
            this.ajouterArc(b, rel, r.b, r.a, `B : symétrie${nomsSources([r.id])}`, [r.id], racine);
            return true;
          }
      if (props.includes("transitif"))
        for (const r of arcs)
          for (const s of arcs)
            if (r.b === s.a && !a(r.a, s.b)) {
              this.ajouterArc(b, rel, r.a, s.b, `4 : transitivité${nomsSources([r.id, s.id])}`, [r.id, s.id], racine);
              return true;
            }
      if (props.includes("euclidien"))
        for (const r of arcs)
          for (const s of arcs)
            if (r.a === s.a && !a(r.b, s.b)) {
              this.ajouterArc(b, rel, r.b, s.b, `5 : euclidianité${nomsSources([r.id, s.id])}`, [r.id, s.id], racine);
              return true;
            }
    }
    return false;
  }

  private generer(b: Branche, racine: Racine): { r: "ferme" | "fini" | "limite" | "etape" } {
    for (const it of b.items) {
      if (it.kind !== "f" || it.fait || it.classe.k !== "diamant") continue;
      const { corps, rel, inv } = it.classe;
      const satisfait = [...b.arcs.values()].some((x) => x.rel === rel && (inv ? x.b : x.a) === it.w && this.possede(b, corps, inv ? x.a : x.b));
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
      if (inv) this.ajouterArc(b, rel, u, it.w, `${it.classe.nom}${nomsSources([it.id])}`, [it.id], racine);
      else this.ajouterArc(b, rel, it.w, u, `${it.classe.nom}${nomsSources([it.id])}`, [it.id], racine);
      const x = this.ajouterFormule(b, corps, u, `${it.classe.nom}${nomsSources([it.id])}`, [it.id], racine);
      return x === "ferme" ? { r: "ferme" } : { r: "etape" };
    }
    for (const rel of this.rels) {
      if (!(this.props.get(rel) ?? []).includes("seriel")) continue;
      for (const w of b.mondes) {
        if ([...b.arcs.values()].some((x) => x.rel === rel && x.a === w)) continue;
        if (this.bloqueur(b, w) !== null) continue;
        if (b.mondes.length >= this.maxMondes) {
          this.limite = `L'arbre dépasse ${this.maxMondes} mondes.`;
          return { r: "limite" };
        }
        const u = `w${b.mondes.length}`;
        b.mondes.push(u);
        b.parent.set(u, w);
        this.ajouterArc(b, rel, w, u, "D : sérialité", [], racine);
        return { r: "etape" };
      }
    }
    return { r: "fini" };
  }

  /* ---------- Le modèle d'une branche ouverte ---------- */

  /**
   * `redirige` : chaque monde bloqué est remplacé par son bloqueur (le bouclage classique). Sinon, les mondes bloqués sont
   * gardés tels quels et, dans chaque relation sérielle, un monde sans successeur se voit lui-même (utile quand la
   * redirection casse l'euclidianité).
   */
  modele(b: Branche, atomesDepart: string[], redirige = true, deuxBouts = false): ModeleKripke {
    const rep = new Map<string, string>();
    for (const w of b.mondes) rep.set(w, redirige ? (this.bloqueur(b, w) ?? w) : w);
    const vivants = b.mondes.filter((w) => rep.get(w) === w);
    const relsArcs = new Map<string, Set<string>>();
    for (const rel of this.rels) relsArcs.set(rel, new Set());
    for (const x of b.arcs.values()) {
      if (!deuxBouts && rep.get(x.a) !== x.a) continue;
      relsArcs.get(x.rel)!.add(`${rep.get(x.a) ?? x.a}|${rep.get(x.b) ?? x.b}`);
    }
    for (const rel of this.rels) {
      const arcs = relsArcs.get(rel)!;
      const props = this.props.get(rel) ?? [];
      if (!redirige && props.includes("seriel"))
        for (const w of vivants) if (![...arcs].some((k) => k.startsWith(`${w}|`))) arcs.add(`${w}|${w}`);
      let change = true;
      const ajoute = (x: string, y: string) => {
        if (!arcs.has(`${x}|${y}`)) {
          arcs.add(`${x}|${y}`);
          change = true;
        }
      };
      while (change) {
        change = false;
        const liste = [...arcs].map((k) => k.split("|") as [string, string]);
        if (props.includes("reflexif")) for (const w of vivants) ajoute(w, w);
        if (props.includes("symetrique")) for (const [x, y] of liste) ajoute(y, x);
        if (props.includes("transitif")) for (const [x, y] of liste) for (const [y2, z] of liste) if (y === y2) ajoute(x, z);
        if (props.includes("euclidien")) for (const [x, y] of liste) for (const [x2, z] of liste) if (x === x2) ajoute(y, z);
      }
    }
    const vus = new Set<string>(["w0"]);
    const pile = ["w0"];
    while (pile.length) {
      const w = pile.pop()!;
      for (const arcs of relsArcs.values())
        for (const k of arcs) {
          const [x, y] = k.split("|");
          // Les deux sens : un monde créé par P ou ¬H est un prédécesseur de celui qui l'a fait naître.
          for (const [u, v] of [[x, y], [y, x]]) {
            if (u === w && !vus.has(v)) {
              vus.add(v);
              pile.push(v);
            }
          }
        }
    }
    const mondes = vivants.filter((w) => vus.has(w));
    const relations: Record<string, [string, string][]> = {};
    for (const rel of this.rels)
      relations[rel] = [...relsArcs.get(rel)!]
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
    return { mondes: mondes.sort(comparerNoms), relations, valuation };
  }
}

/* ---------- L'arbre ---------- */

export type ResultatArbreMultiModal = ResultatArbreModal & {
  /** Les relations de l'arbre (« », « K:a », « B:a »…). */
  relations: string[];
  systemes: Record<string, SystemeModal>;
  /** Les formules réellement développées (annonces réduites, E_G développé, ⥽ lu □). */
  traduites?: Formule[];
};

export type VerdictMultiModal = {
  verdict: "valide" | "non-valide" | "inconnu";
  contreModele?: ContreModele;
  raison?: string;
  arbre: ResultatArbreMultiModal;
  /** La formule sans annonce, quand il y en avait. */
  traduite?: Formule;
};

/** Construit l'arbre multi-modal de ces formules, supposées vraies ensemble en w0. S'arrête à la première branche ouverte achevée. */
export function arbreMultiModal(formules: Formule[], systemes: SystemesAgents, options: OptionsArbreModal = {}): ResultatArbreMultiModal {
  const defaut: SystemeModal = typeof systemes === "string" ? systemes : (systemes["*"] ?? "K");
  const vide = (raison: string, rels: string[] = []): ResultatArbreMultiModal => ({
    systeme: defaut,
    racine: null,
    statut: "inconnu",
    raison,
    nombreBranches: 0,
    nombreMondes: 0,
    nombreNoeuds: 0,
    relations: rels,
    systemes: Object.fromEntries(rels.map((r) => [r, systemeDeRelation(systemes, r)])),
  });
  if (formules.length === 0) return vide("Il faut au moins une formule pour construire un arbre.");
  let normales: Formule[];
  try {
    normales = formules.map((f) => {
      const t = reduireAnnonces(f);
      if (t.formule === null) throw new HorsLangage(t.raison);
      return normaliser(t.formule);
    });
  } catch (e) {
    if (e instanceof HorsLangage) return vide(e.message);
    throw e;
  }
  const ensemble = new Set<string>();
  for (const f of normales) relationsDe(f, ensemble);
  const rels = [...ensemble].sort();
  const c = new Constructeur(rels, systemes, options);
  const racine: Racine = { r: null };
  const depart: Branche = { feuille: null as unknown as NoeudModal, items: [], cles: new Map(), arcs: new Map(), mondes: ["w0"], parent: new Map(), appliques: new Set(), ferme: false };
  for (const f of normales) if (c.ajouterFormule(depart, f, "w0", "hypothèse", [], racine) === "ferme") break;
  const pendantes: Branche[] = [depart];
  let ouverte: Branche | null = null;
  let mondesMax = 1;
  while (pendantes.length && !ouverte && !c.limite) {
    const b = pendantes.pop()!;
    for (;;) {
      mondesMax = Math.max(mondesMax, b.mondes.length);
      const e = c.etape(b, racine);
      if (e.r === "ferme") break;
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
        if (b.ferme) break;
      }
    }
  }
  const tableSystemes = Object.fromEntries(rels.map((r) => [r, systemeDeRelation(systemes, r)]));
  const sortie: ResultatArbreMultiModal = { systeme: defaut, racine: racine.r, statut: "inconnu", nombreBranches: c.branches, nombreMondes: mondesMax, nombreNoeuds: c.noeuds, relations: rels, systemes: tableSystemes, traduites: normales };
  for (const b of pendantes) if (!b.ferme && b !== ouverte && b.feuille.etat === undefined) b.feuille.etat = "inachevee";
  if (c.limite) return { ...sortie, raison: `${c.limite} Le verdict reste inconnu.` };
  if (!ouverte) return { ...sortie, statut: "ferme" };
  ouverte.feuille.etat = "ouverte";
  const lire = (redirige: boolean, deuxBouts = false) => {
    const m = c.modele(ouverte!, normales.flatMap((f) => [...atomes(f)]), redirige, deuxBouts);
    const ok =
      problemesModele(m).length === 0 &&
      cadresConviennent(m, systemes) &&
      normales.every((f) => {
        try {
          return vraiEn(m, "w0", f);
        } catch {
          return false;
        }
      });
    return ok ? m : null;
  };
  const modele = lire(true) ?? lire(false) ?? lire(true, true);
  if (!modele) return { ...sortie, raison: "Le modèle lu sur la branche ouverte n'a pas passé la vérification : verdict refusé par prudence." };
  return { ...sortie, statut: "ouvert", modele: { modele, monde: "w0" } };
}

/**
 * φ (à plusieurs agents, éventuellement avec annonces publiques) est-elle valide quand chaque relation suit son système ?
 * Arbre de ¬φ : fermé, valide ; branche ouverte achevée, contre-modèle VÉRIFIÉ (φ fausse en w0 par `vraiEn` sur φ elle-même,
 * cadre de chaque relation par `cadreConvient`) ; sinon « inconnu ».
 */
export function validiteMultiModale(phi: Formule, systemes: SystemesAgents, options: OptionsArbreModal = {}): VerdictMultiModal {
  const t = reduireAnnonces(phi);
  const traduite = t.formule ?? undefined;
  const arbre = arbreMultiModal([nie(phi)], systemes, options);
  const base = traduite && traduite !== phi ? { traduite } : {};
  if (arbre.statut === "ferme") return { verdict: "valide", arbre, ...base };
  if (arbre.statut === "ouvert" && arbre.modele) {
    const cm = arbre.modele;
    let faux = false;
    try {
      faux = !vraiEn(cm.modele, cm.monde, phi);
    } catch {
      faux = false;
    }
    if (faux && problemesModele(cm.modele).length === 0 && cadresConviennent(cm.modele, systemes)) return { verdict: "non-valide", contreModele: cm, arbre, ...base };
    return { verdict: "inconnu", raison: "Le contre-modèle n'a pas passé la vérification : verdict refusé par prudence.", arbre, ...base };
  }
  return { verdict: "inconnu", raison: arbre.raison, arbre, ...base };
}
