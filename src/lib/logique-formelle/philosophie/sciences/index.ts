import type { Chapitre } from "../../contenu/types";
import { epistemologieCourants } from "./epistemologie-courants";
import { faillibilisme } from "./faillibilisme";
import { inductionProbabilite } from "./induction-probabilite";
import { paradigmesChoix } from "./paradigmes-choix";
import { refutabiliteDemarcation } from "./refutabilite-demarcation";

/** Les chapitres rédigés du domaine « Philosophie des sciences », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [epistemologieCourants, faillibilisme, inductionProbabilite, refutabiliteDemarcation, paradigmesChoix];
