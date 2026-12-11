/*
 * Les types des exercices et des blocs de cours sur les logiques temporelles (LTL sur des traces « lasso »,
 * CTL sur des structures de transitions). Les champs communs (id, niveau, notions…) sont ajoutés à l'intégration.
 * Les formules d'un exercice `trace`, `instants` ou `valide-ltl` sont lues dans le langage `ltl`, celles d'un exercice
 * `ctl` dans le langage `ctl`.
 */
import type { StructureKripke, Trace } from "../semantique/temporelle";

/** Une trace infinie ultimement périodique : `prefixe` puis `boucle` répétée sans fin. À chaque instant, les propositions vraies. */
export type TraceSaisie = Trace;

/** Une structure de transitions pour la CTL : la relation doit être totale (chaque état a un successeur). */
export type StructureCTL = StructureKripke;

export type ExercicesTemps =
  /** La formule LTL est-elle vraie à cet instant de la trace (0 par défaut) ? (clé calculée) */
  | { type: "trace"; trace: TraceSaisie; formule: string; instant?: number }
  /** Toucher les instants (positions distinctes de la trace : préfixe, puis boucle) où la formule LTL est vraie. */
  | { type: "instants"; trace: TraceSaisie; formule: string }
  /** Valide (ou conséquence de `premisses`) en LTL ? Sinon, l'élève construit une trace qui la réfute. */
  | { type: "valide-ltl"; formule: string; premisses?: string[] }
  /** Toucher les états de la structure où la formule CTL est vraie (explication par les points fixes). */
  | { type: "ctl"; structure: StructureCTL; formule: string };

export type BlocsTemps =
  /** Une trace dessinée ; avec des formules LTL, on voit à quels instants chacune est vraie, et pourquoi. */
  | { b: "trace"; trace: TraceSaisie; formules?: string[]; titre?: string; legende?: string }
  /** Une structure dessinée ; avec des formules CTL, on voit en quels états chacune est vraie, et les étapes du calcul de point fixe. */
  | { b: "ctl"; structure: StructureCTL; formules?: string[]; titre?: string; legende?: string }
  /** Une trace dépliée sur `n` instants (par défaut préfixe + trois tours de boucle) pour montrer qu'elle est infinie. */
  | { b: "deplier"; trace: TraceSaisie; n?: number; titre?: string; legende?: string };
