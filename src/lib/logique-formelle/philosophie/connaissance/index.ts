import type { Chapitre } from "../../contenu/types";
import { grandsCourants } from "./grands-courants";
import { introduction } from "./introduction";
import { savoirVraiCroyance } from "./savoir-vrai-croyance";

/** Les chapitres rédigés du domaine « Théorie de la connaissance », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [introduction, grandsCourants, savoirVraiCroyance];
