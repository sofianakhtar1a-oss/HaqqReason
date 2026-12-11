import type { Chapitre } from "../../contenu/types";
import { creationDuMonde } from "./creation-du-monde";
import { introductionNature } from "./introduction-nature";
import { lieuRaziArguments } from "./lieu-razi-arguments";
import { lieuRaziTheories } from "./lieu-razi-theories";
import { tempsPlatonicienRazi } from "./temps-platonicien-razi";
import { tempsPreuvesRazi } from "./temps-preuves-razi";
import { tempsSceptiquesEvidence } from "./temps-sceptiques-evidence";

/** Les chapitres rédigés du domaine « Philosophie de la nature », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [introductionNature, lieuRaziTheories, lieuRaziArguments, tempsSceptiquesEvidence, tempsPreuvesRazi, tempsPlatonicienRazi, creationDuMonde];
