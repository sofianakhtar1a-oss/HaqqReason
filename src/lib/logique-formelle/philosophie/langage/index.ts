import type { Chapitre } from "../../contenu/types";
import { definitionUsage } from "./definition-usage";
import { langageEtSigne } from "./langage-et-signe";
import { lingHistoire } from "./ling-histoire";
import { sensReferenceVerite } from "./sens-reference-verite";

/** Les chapitres rédigés du domaine « Philosophie du langage », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [langageEtSigne, definitionUsage, sensReferenceVerite, lingHistoire];
