import type { Chapitre } from "../../contenu/types";
import { grandsCourants } from "./grands-courants";
import { introduction } from "./introduction";
import { justificationFondation } from "./justification-fondation";
import { raziCertitudeScepticisme } from "./razi-certitude-scepticisme";
import { savoirVraiCroyance } from "./savoir-vrai-croyance";
import { sourcesDuSavoir } from "./sources-du-savoir";

/** Les chapitres rédigés du domaine « Théorie de la connaissance », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [introduction, grandsCourants, savoirVraiCroyance, sourcesDuSavoir, justificationFondation, raziCertitudeScepticisme];
