/*
 * Les types de la syllogistique (Aristote et la tradition) : les exercices et les blocs de cours.
 * Les champs communs (`id`, `niveau`, `notions`, `consigne`, `indice`, `explication`…) sont ajoutés à l'intégration.
 * Les propositions catégoriques s'écrivent { type: "A" | "E" | "I" | "O", sujet, predicat } avec des termes français.
 */
import type { Categorique, NomInference, PointDeVue, Syllogisme, TypeCat } from "../semantique/syllogistique";

export type { Categorique, NomInference, PointDeVue, Syllogisme, TypeCat };

/** Ce qu'on demande à propos d'une proposition : sa forme, sa quantité, sa qualité, ses termes distribués. */
export type DemandeCategorique = "type" | "quantite" | "qualite" | "distribution";

/** Ce qu'on demande à propos d'un syllogisme. */
export type DemandeSyllogisme = "figure" | "mode" | "validite" | "regle" | "nom";

export type ExercicesTermes =
  /** Reconnaître la forme (A, E, I, O), la quantité, la qualité, les termes distribués. */
  | { type: "categorique"; proposition: Categorique; demande: DemandeCategorique[] }
  /** La relation entre deux formes sur le carré (contradictoires, contraires, subcontraires, subalternes, indépendantes). */
  | { type: "opposition"; de: TypeCat; vers: TypeCat; pointDeVue: PointDeVue }
  /** Si cette proposition est vraie (ou fausse), que vaut chacune des trois autres : vraie, fausse ou indéterminée ? */
  | { type: "carre"; proposition: Categorique; vraie: boolean; pointDeVue: PointDeVue }
  /** Le résultat d'une inférence immédiate (parmi quatre propositions) et sa validité. */
  | { type: "inference"; nom: NomInference; proposition: Categorique; pointDeVue: PointDeVue }
  /** La figure, le mode, la validité ; si invalide, la règle violée ; si valide, le nom mnémotechnique. */
  | { type: "syllogisme"; syllogisme: Syllogisme; pointDeVue: PointDeVue; demande: DemandeSyllogisme[] }
  /** Dessiner les prémisses sur un diagramme de Venn à trois cercles, puis dire si la conclusion s'y lit. */
  | { type: "venn"; syllogisme: Syllogisme; pointDeVue: PointDeVue };

export type BlocsTermes =
  /** Un diagramme de Venn à trois cercles, dessiné pour un syllogisme : les prémisses tracées pas à pas, l'une puis l'autre. */
  | { b: "venn"; syllogisme: Syllogisme; pointDeVue?: PointDeVue; titre?: string; legende?: string }
  /** Le carré logique des oppositions : les quatre formes, les relations, ce que chacune entraîne. */
  | { b: "carre"; sujet?: string; predicat?: string; pointDeVue?: PointDeVue; titre?: string; legende?: string }
  /** Un syllogisme écrit en colonne, avec ses termes majeur, mineur et moyen signalés, sa figure et son mode. */
  | { b: "syllogisme"; syllogisme: Syllogisme; pointDeVue?: PointDeVue; titre?: string; legende?: string };
