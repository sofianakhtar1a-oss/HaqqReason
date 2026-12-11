import type { Chapitre } from "../../contenu/types";
import { actesImplicature } from "./actes-implicature";
import { definitionUsage } from "./definition-usage";
import { langageEtSigne } from "./langage-et-signe";
import { lingHistoire } from "./ling-histoire";
import { sensReferenceVerite } from "./sens-reference-verite";
import { validitePredication } from "./validite-predication";
import { vocabulaireSemantique } from "./vocabulaire-semantique";

/** Les chapitres rédigés du domaine « Philosophie du langage », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [langageEtSigne, definitionUsage, vocabulaireSemantique, sensReferenceVerite, validitePredication, actesImplicature, lingHistoire];
