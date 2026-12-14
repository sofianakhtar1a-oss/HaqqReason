/*
 * La forme du contenu de l'espace « Logique » : des logiques, des chapitres, des cours en blocs, des exercices.
 * Le contenu est écrit en TypeScript (vérifié à la compilation) ; les tests vérifient en plus que chaque formule
 * se lit, que chaque clé d'exercice est juste (le moteur la recalcule) et que chaque notion du cours a ses
 * exercices.
 *
 * Dans les textes : $…$ est une formule (lue dans le langage du chapitre), **…** du gras, *…* de l'italique.
 */
import type { RegleDN, Ref } from "../preuves/deduction-naturelle";
import type { LangageId } from "../syntaxe/langages";
import type { StructureSaisie } from "../exercices/premier-ordre";
import type { ProprieteCadre, SystemeModal } from "../semantique/kripke";
import type { BlocsArguments, ExercicesArguments } from "./types-arguments";
import type { BlocsTermes, ExercicesTermes } from "./types-termes";
import type { BlocsModal } from "./types-modal";
import type { BlocsTemps, ExercicesTemps } from "./types-temps";
import type { BlocsValeurs, ExercicesValeurs } from "./types-valeurs";

export type { StructureSaisie };

/** Un modèle de Kripke écrit dans un chapitre : mondes, flèches par relation (« » pour □, « K:a » pour le savoir de a,
 * un nom de programme en logique dynamique), et les mondes où chaque variable est vraie. */
export type ModeleSaisi = { mondes: string[]; relations: Record<string, [string, string][]>; valuation: Record<string, string[]>; spheres?: Record<string, string[][]> };

/** Une ligne de preuve de Fitch : formule, profondeur, règle, références. */
export type LignePreuve = [string, number, RegleDN, ...Ref[]];

export type Bloc =
  | { b: "p"; t: string }
  | { b: "h"; t: string }
  | { b: "def"; titre?: string; t: string | string[] }
  | { b: "ex"; titre?: string; t: string | string[] }
  | { b: "piege"; titre?: string; t: string | string[] }
  | { b: "retenir"; titre?: string; t: string | string[] }
  | { b: "thm"; nom?: string; t: string | string[]; preuve?: string | string[] }
  | { b: "rem"; t: string | string[]; titre?: string }
  | { b: "histoire"; titre?: string; t: string | string[] }
  | { b: "liste"; items: string[]; num?: boolean }
  | { b: "formule"; f: string; l?: LangageId; legende?: string }
  /** Un argument : les prémisses l'une sous l'autre, un trait, puis la conclusion (∴). */
  | { b: "argument"; premisses: string[]; conclusion: string; l?: LangageId; legende?: string }
  /** Une table de vérité qu'on explore (une ligne à la fois). */
  | { b: "table"; f: string[]; l?: LangageId; colonnes?: "toutes" | "finales"; legende?: string }
  /** On change la valeur des variables et on voit la formule se calculer. */
  | { b: "evaluateur"; f: string; l?: LangageId }
  /** L'arbre de la formule. */
  | { b: "arbre"; f: string; l?: LangageId; legende?: string }
  /** Une preuve de déduction naturelle montrée (vérifiée par le moteur). */
  | { b: "preuve"; premisses: string[]; conclusion: string; lignes: LignePreuve[]; l?: LangageId; derivees?: boolean; modal?: "K" | "T" | "S4" | "S5"; legende?: string }
  /** Un arbre de réfutation construit par le moteur. */
  | { b: "tableau"; formules: string[]; l?: LangageId; legende?: string }
  /** Une preuve en calcul des séquents construite par le moteur. */
  | { b: "sequent"; s: string; legende?: string }
  /** Des cartes côte à côte (à la place d'un tableau). */
  | { b: "cartes"; items: { titre: string; t: string }[] }
  /** La fiche d'un connecteur : glyphe, noms, lectures, table, expressions françaises. */
  | { b: "connecteur"; op: string; nom: string; lectures: string[]; f: string; expressions?: string[]; note?: string }
  /** Une structure du premier ordre dessinée : domaine, constantes, extensions des prédicats, fonctions. */
  | { b: "structure"; structure: StructureSaisie; titre?: string; legende?: string }
  /** Une structure et des formules : on en choisit une, on voit sa valeur et pourquoi. */
  | { b: "evaluateur-po"; structure: StructureSaisie; formules: string[]; l?: LangageId; legende?: string }
  /** Les liaisons d'une formule : on touche un quantificateur, les variables qu'il lie s'éclairent. */
  | { b: "liaisons"; f: string; l?: LangageId; legende?: string }
  /** Un modèle de Kripke dessiné ; avec des formules, on voit en quels mondes chacune est vraie, et pourquoi. */
  | { b: "kripke"; modele: ModeleSaisi; formules?: string[]; l?: LangageId; titre?: string; legende?: string }
  /** Logiques à plusieurs valeurs, floue, intuitionniste ; LTL et CTL ; argumentation et ALC (voir types-*.ts). */
  | BlocsValeurs
  | BlocsTemps
  | BlocsArguments
  | BlocsTermes
  | BlocsModal;

export type Section = { id: string; titre: string; blocs: Bloc[] };

type Base = {
  id: string;
  /** 1 (très facile) à 5 (difficile). */
  niveau: 1 | 2 | 3 | 4 | 5;
  /** Les notions du chapitre que l'exercice fait travailler. */
  notions: string[];
  consigne?: string;
  indice?: string;
  /** Une explication montrée après la réponse (en plus de celle que le moteur produit). */
  explication?: string;
  l?: LangageId;
};

export type Exercice = Base &
  (
    | { type: "table"; formules: string[]; colonnes?: "toutes" | "finales" }
    | { type: "evaluer"; formule: string; valuation: Record<string, boolean> }
    | { type: "statut"; formule: string }
    /** `variante` : seulement en logique libre (positive par défaut). */
    | { type: "validite"; premisses: string[]; conclusion: string; variante?: "positive" | "negative" | "neutre" }
    | { type: "equivalence"; a: string; b: string; variante?: "positive" | "negative" | "neutre" }
    | { type: "formaliser"; phrase: string; dictionnaire: Record<string, string>; attendue: string }
    | { type: "reecrire"; formule: string; connecteurs: string[]; forme?: "fnc" | "fnd" | "fnn" }
    | { type: "principal"; formule: string }
    | { type: "deduction"; premisses: string[]; conclusion: string; derivees?: boolean; intuitionniste?: boolean; interdites?: RegleDN[]; modal?: "K" | "T" | "S4" | "S5"; solution: LignePreuve[] }
    | { type: "refutation"; formules: string[] }
    | { type: "sequent"; s: string }
    | { type: "resolution"; formules: string[] }
    | { type: "hilbert"; systeme: string; but: string; solution: { formule: string; justif: string }[] }
    | { type: "complet"; connecteurs: string[] }
    | { type: "polonaise"; formule: string; sens: "vers" | "depuis" }
    | { type: "qcm"; question: string; options: { t: string; juste?: boolean; pourquoi: string }[]; plusieurs?: boolean }
    | { type: "vraifaux"; affirmation: string; juste: boolean; pourquoi: string }
    | { type: "nombre"; question: string; reponse: number; pourquoi: string }
    /** Premier ordre : la formule est-elle vraie dans cette structure ? (clé calculée) */
    | { type: "modele"; structure: StructureSaisie; formule: string; assignation?: Record<string, string> }
    /** Construire une structure où les formules `vraies` sont vraies et les `fausses` fausses (un contre-modèle, un modèle). */
    | { type: "contremodele"; vraies: string[]; fausses: string[]; tailleMax?: number }
    /** Toucher les occurrences libres des variables. */
    | { type: "libres"; formule: string }
    /** Écrire φ[t/x], le résultat de la substitution de t à x. */
    | { type: "substitution"; formule: string; variable: string; terme: string }
    /** Unifier deux termes ou deux formules atomiques (ou dire qu'elles ne s'unifient pas). */
    | { type: "unifier"; a: string; b: string }
    /** Mettre sous forme prénexe, ou sous forme de Skolem. */
    | { type: "prenexe"; formule: string }
    | { type: "skolem"; formule: string }
    /** Mondes possibles : la formule est-elle vraie en ce monde ? */
    | { type: "monde"; modele: ModeleSaisi; formule: string; monde: string }
    /** En quels mondes la formule est-elle vraie ? */
    | { type: "mondes"; modele: ModeleSaisi; formule: string }
    /** Valide dans ce système ? Sinon, un contre-modèle à construire (avec `premisses` : conséquence locale). */
    | { type: "valide-modal"; formule: string; systeme: SystemeModal; premisses?: string[] }
    /** Construire un modèle (dans la classe du système, s'il est donné) et un monde où `vraies` sont vraies et `fausses` fausses. */
    | { type: "construire-kripke"; vraies: string[]; fausses: string[]; systeme?: SystemeModal; tailleMax?: number }
    /** Quelles propriétés a la relation de ce cadre ? */
    | { type: "cadre"; modele: ModeleSaisi; cle?: string; proprietes?: ProprieteCadre[] }
    | ExercicesValeurs
    | ExercicesTemps
    | ExercicesArguments
    | ExercicesTermes
  );

export type TypeExercice = Exercice["type"];

export type Chapitre = {
  id: string;
  titre: string;
  /**
   * Le langage des formules du texte et des exercices de ce chapitre, s'il diffère de celui de la logique (LTL ou CTL
   * dans la logique temporelle, logique modale du premier ordre…). Un bloc ou un exercice peut encore porter le sien.
   */
  l?: LangageId;
  /** Une phrase : de quoi parle le chapitre. */
  resume: string;
  /** Les notions du chapitre (la liste de couverture : chacune a au moins un exercice). */
  notions: { id: string; nom: string }[];
  sections: Section[];
  exercices: Exercice[];
};

export type FamilleLogique = "classiques" | "tradition" | "modales" | "non-classiques" | "fondements" | FamillePhilosophie;

/** Les familles de l'espace « Philosophie » (voir philosophie/carte.ts) : ses domaines se rangent comme des logiques. */
export type FamillePhilosophie = "langage-esprit" | "connaissance" | "morale" | "etre" | "courants";

export type Logique = {
  id: string;
  titre: string;
  /** Une phrase sous le titre. */
  accroche: string;
  /** Le symbole qui la représente sur sa carte. */
  glyphe: string;
  famille: FamilleLogique;
  langage: LangageId;
  /** Les chapitres (les entêtes ; le contenu se charge à part). */
  chapitres: { id: string; titre: string; resume: string; exercices: number }[];
  /** Publiée (visible) ou en préparation. */
  publiee: boolean;
};
