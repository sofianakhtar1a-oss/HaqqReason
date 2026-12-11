import type { Chapitre } from "../../contenu/types";
import { actesImplicature } from "./actes-implicature";
import { definitionUsage } from "./definition-usage";
import { langageEtSigne } from "./langage-et-signe";
import { lingAnalogieEmprunts } from "./ling-analogie-emprunts";
import { lingDialectesFamilles } from "./ling-dialectes-familles";
import { lingGrammaireLogiqueNorme } from "./ling-grammaire-logique-norme";
import { lingHistoire } from "./ling-histoire";
import { lingLangueSociete } from "./ling-langue-societe";
import { lingMotSens } from "./ling-mot-sens";
import { lingSonsEcriture } from "./ling-sons-ecriture";
import { metaphoreExempleDeconstruction } from "./metaphore-exemple-deconstruction";
import { penseeLangageTraduction } from "./pensee-langage-traduction";
import { sensReferenceVerite } from "./sens-reference-verite";
import { validitePredication } from "./validite-predication";
import { vocabulaireSemantique } from "./vocabulaire-semantique";

/** Les chapitres rédigés du domaine « Philosophie du langage », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [langageEtSigne, definitionUsage, vocabulaireSemantique, sensReferenceVerite, validitePredication, actesImplicature, penseeLangageTraduction, metaphoreExempleDeconstruction, lingHistoire, lingMotSens, lingLangueSociete, lingSonsEcriture, lingAnalogieEmprunts, lingDialectesFamilles, lingGrammaireLogiqueNorme];
