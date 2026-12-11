import type { Chapitre } from "../../contenu/types";
import { finitudeFaillibilisme } from "./finitude-faillibilisme";
import { grandsCourants } from "./grands-courants";
import { introduction } from "./introduction";
import { justificationFondation } from "./justification-fondation";
import { pretentionValidite } from "./pretention-validite";
import { raziCertitudeScepticisme } from "./razi-certitude-scepticisme";
import { savoirVraiCroyance } from "./savoir-vrai-croyance";
import { scepticisme } from "./scepticisme";
import { sourcesDuSavoir } from "./sources-du-savoir";

/** Les chapitres rédigés du domaine « Théorie de la connaissance », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [introduction, grandsCourants, savoirVraiCroyance, sourcesDuSavoir, justificationFondation, finitudeFaillibilisme, scepticisme, pretentionValidite, raziCertitudeScepticisme];
