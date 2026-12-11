import type { Chapitre } from "../../contenu/types";
import { etreExistence } from "./etre-existence";
import { identiteParties } from "./identite-parties";
import { introductionHistoire } from "./introduction-histoire";
import { necessaireDieu } from "./necessaire-dieu";
import { substanceAccident } from "./substance-accident";

/** Les chapitres rédigés du domaine « Métaphysique », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [introductionHistoire, etreExistence, substanceAccident, identiteParties, necessaireDieu];
