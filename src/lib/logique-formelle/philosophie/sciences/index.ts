import type { Chapitre } from "../../contenu/types";
import { droitInterdisciplinarite } from "./droit-interdisciplinarite";
import { epistemologieCourants } from "./epistemologie-courants";
import { epistemologiePhilosophie } from "./epistemologie-philosophie";
import { espaceGeographie } from "./espace-geographie";
import { experienceReductionnisme } from "./experience-reductionnisme";
import { explicationHolismeValeurs } from "./explication-holisme-valeurs";
import { faillibilisme } from "./faillibilisme";
import { histoireMethodesTerreLinguistique } from "./histoire-methodes-terre-linguistique";
import { inductionProbabilite } from "./induction-probabilite";
import { institutionsSciencesSociales } from "./institutions-sciences-sociales";
import { modelesIngenierieObjectivite } from "./modeles-ingenierie-objectivite";
import { paradigmesChoix } from "./paradigmes-choix";
import { philosophieFormation } from "./philosophie-formation";
import { progresDialectique } from "./progres-dialectique";
import { refutabiliteDemarcation } from "./refutabilite-demarcation";
import { savoirPouvoir } from "./savoir-pouvoir";
import { sciencePhilosophieQuerelle } from "./science-philosophie-querelle";
import { scientificiteSciencesSociales } from "./scientificite-sciences-sociales";

/** Les chapitres rédigés du domaine « Philosophie des sciences », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [epistemologieCourants, faillibilisme, inductionProbabilite, refutabiliteDemarcation, paradigmesChoix, progresDialectique, experienceReductionnisme, sciencePhilosophieQuerelle, philosophieFormation, epistemologiePhilosophie, modelesIngenierieObjectivite, scientificiteSciencesSociales, explicationHolismeValeurs, savoirPouvoir, institutionsSciencesSociales, droitInterdisciplinarite, espaceGeographie, histoireMethodesTerreLinguistique];
