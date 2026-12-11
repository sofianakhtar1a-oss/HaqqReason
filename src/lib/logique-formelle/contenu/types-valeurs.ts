/*
 * Les types des exercices et des blocs de cours des logiques à plusieurs valeurs, floue et intuitionniste (sans les
 * champs communs `id`, `niveau`, `notions`… : ils sont ajoutés à l'intégration).
 *
 * Une matrice se désigne par son identifiant dans `MATRICES` (« classique », « L3 », « K3 », « B3 », « LP », « FDE »,
 * « G3 », « RM3 ») ou par « Ln », « Gn », « Pn » pour Łukasiewicz, Gödel et Post à n valeurs (n de 2 à 12).
 */
import type { TNorme } from "../semantique/floue";
import type { LangageId } from "../syntaxe/langages";

/** Un modèle de Kripke intuitionniste écrit dans un chapitre : l'ordre est donné par ses flèches (la clôture
 * réflexive-transitive est faite par le moteur) et chaque atome par les mondes où il est vrai (monotone). */
export type ModeleIntSaisi = { mondes: string[]; ordre: [string, string][]; valuation: Record<string, string[]> };

export type OperateurMatrice = "et" | "ou" | "imp" | "eq";

export type ExercicesValeurs =
  /** Compléter la table de vérité de formules dans une matrice (une case se règle en la touchant). */
  | { type: "table-n"; matrice: string; formules: string[]; colonnes?: "toutes" | "finales" }
  /** Quelle valeur prend la formule sous cette valuation ? */
  | { type: "valeur-n"; matrice: string; formule: string; valuation: Record<string, string> }
  /** Tautologie de la matrice (toujours désignée) ? Sinon, une valuation qui la rend non désignée. */
  | { type: "tautologie-n"; matrice: string; formule: string }
  /** Conséquence (préservation des valeurs désignées) ? Sinon, un contre-exemple. */
  | { type: "consequence-n"; matrice: string; premisses: string[]; conclusion: string }
  /** La valeur d'une formule floue (nombre ou fraction ; tolérance 0,005). */
  | { type: "floue"; tnorme: TNorme; formule: string; valuation: Record<string, number> }
  /** La formule est-elle forcée en ce monde d'un modèle de Kripke intuitionniste ? */
  | { type: "force"; modele: ModeleIntSaisi; formule: string; monde: string }
  /** Prouvable en logique intuitionniste ? Sinon, un contre-modèle de Kripke à construire (`tailleMax` mondes, 5 par défaut). */
  | { type: "prouvable-int"; formule: string; tailleMax?: number };

export type BlocsValeurs =
  /** Une table de vérité dans une matrice, qu'on explore une ligne à la fois. */
  | { b: "table-n"; matrice: string; f: string[]; l?: LangageId; colonnes?: "toutes" | "finales"; legende?: string }
  /** La table d'un connecteur d'une matrice, en grille (par défaut ∧, ∨, → et ↔ au choix). */
  | { b: "matrice"; matrice: string; operateurs?: OperateurMatrice[]; legende?: string }
  /** Des curseurs pour les variables ; la valeur de la formule pour chaque t-norme, en direct. */
  | { b: "floue"; formule: string; variables?: Record<string, number>; l?: LangageId; legende?: string }
  /** Un modèle de Kripke intuitionniste dessiné, avec des formules : où chacune est forcée, et pourquoi. */
  | { b: "kripke-int"; modele: ModeleIntSaisi; formules: string[]; l?: LangageId; titre?: string; legende?: string };

type CommunExercice = { id: string; niveau: 1 | 2 | 3 | 4 | 5; notions: string[]; consigne?: string; indice?: string; explication?: string; l?: LangageId };

/** Un exercice de la famille, avec ses champs communs. */
export type ExerciceValeurs = CommunExercice & ExercicesValeurs;
/** Un bloc de la famille. */
export type BlocValeurs = BlocsValeurs;
