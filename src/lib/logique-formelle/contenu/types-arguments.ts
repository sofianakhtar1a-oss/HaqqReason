/*
 * Les types des exercices et des blocs de cours de l'argumentation abstraite (Dung) et de la logique de description
 * ALC. Sans les champs communs (`id`, `niveau`, `notions`…) : ils sont ajoutés par `Exercice` et `Bloc`.
 */
import type { Cadre, Semantique } from "../semantique/argumentation";
import type { Modele } from "../semantique/description";

export type { Cadre, Modele, Semantique };

export type ExercicesArguments =
  /** Toucher les arguments d'une extension de la sémantique (l'unique pour « base » ; n'importe laquelle sinon) ; ou dire qu'il n'y en a aucune. */
  | { type: "dung"; cadre: Cadre; semantique: Semantique }
  /** Cet ensemble est-il sans conflit, admissible, complet, préféré, stable ? (choix multiples) */
  | { type: "ensemble"; cadre: Cadre; ensemble: string[] }
  /** Étiqueter chaque argument in, out ou undec : l'étiquetage de base (ou un étiquetage complet si `semantique` est absent). */
  | { type: "etiquetage"; cadre: Cadre; semantique?: "base" }
  /** L'argument est-il accepté, crédulement ou sceptiquement, dans cette sémantique ? */
  | { type: "acceptation"; cadre: Cadre; argument: string; semantique: Semantique; mode: "credule" | "sceptique" }
  /** Ce concept ALC est-il satisfiable (avec une TBox acyclique éventuelle) ? Si oui, on peut construire un modèle. */
  | { type: "alc-sat"; concept: string; tbox?: string[] }
  /** C ⊑ D ? */
  | { type: "alc-subsomption"; c: string; d: string; tbox?: string[] }
  /** Toucher les individus du modèle qui sont dans l'extension du concept. */
  | { type: "alc-extension"; modele: Modele; concept: string };

export type BlocsArguments =
  /** Un cadre d'argumentation dessiné (graphe d'attaques) ; on choisit une sémantique, ses extensions se colorent, avec l'étiquetage in / out / undec. */
  | { b: "dung"; cadre: Cadre; semantiques?: Semantique[]; titre?: string; legende?: string }
  /** Un modèle d'ALC dessiné (individus, concepts atomiques, rôles) ; avec des concepts, on voit l'extension de chacun. */
  | { b: "alc"; modele: Modele; concepts?: string[]; titre?: string; legende?: string };
