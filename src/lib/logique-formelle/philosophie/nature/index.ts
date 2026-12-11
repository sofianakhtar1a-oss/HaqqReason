import type { Chapitre } from "../../contenu/types";
import { creationDuMonde } from "./creation-du-monde";
import { introductionNature } from "./introduction-nature";
import { lieuRaziTheories } from "./lieu-razi-theories";

/** Les chapitres rédigés du domaine « Philosophie de la nature », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [introductionNature, lieuRaziTheories, creationDuMonde];
