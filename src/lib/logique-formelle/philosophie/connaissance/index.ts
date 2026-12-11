import type { Chapitre } from "../../contenu/types";
import { acceptabiliteRationnelle } from "./acceptabilite-rationnelle";
import { dialectiqueRationalite } from "./dialectique-rationalite";
import { epistemologiePhilosophie } from "./epistemologie-philosophie";
import { finitudeFaillibilisme } from "./finitude-faillibilisme";
import { grandsCourants } from "./grands-courants";
import { introduction } from "./introduction";
import { justificationFondation } from "./justification-fondation";
import { pretentionValidite } from "./pretention-validite";
import { prophetieTemoignage } from "./prophetie-temoignage";
import { raziCertitudeScepticisme } from "./razi-certitude-scepticisme";
import { savoirVraiCroyance } from "./savoir-vrai-croyance";
import { scepticisme } from "./scepticisme";
import { sourcesDuSavoir } from "./sources-du-savoir";

/** Les chapitres rédigés du domaine « Théorie de la connaissance », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [introduction, grandsCourants, savoirVraiCroyance, sourcesDuSavoir, justificationFondation, finitudeFaillibilisme, scepticisme, pretentionValidite, acceptabiliteRationnelle, dialectiqueRationalite, epistemologiePhilosophie, raziCertitudeScepticisme, prophetieTemoignage];
