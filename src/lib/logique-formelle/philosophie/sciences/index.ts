import type { Chapitre } from "../../contenu/types";
import { epistemologieCourants } from "./epistemologie-courants";
import { explicationHolismeValeurs } from "./explication-holisme-valeurs";
import { faillibilisme } from "./faillibilisme";
import { inductionProbabilite } from "./induction-probabilite";
import { paradigmesChoix } from "./paradigmes-choix";
import { progresDialectique } from "./progres-dialectique";
import { refutabiliteDemarcation } from "./refutabilite-demarcation";
import { scientificiteSciencesSociales } from "./scientificite-sciences-sociales";

/** Les chapitres rédigés du domaine « Philosophie des sciences », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [epistemologieCourants, faillibilisme, inductionProbabilite, refutabiliteDemarcation, paradigmesChoix, progresDialectique, scientificiteSciencesSociales, explicationHolismeValeurs];
