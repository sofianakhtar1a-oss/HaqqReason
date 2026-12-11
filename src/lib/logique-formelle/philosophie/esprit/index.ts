import type { Chapitre } from "../../contenu/types";
import { ameDualisme } from "./ame-dualisme";
import { ameVolonteIslam } from "./ame-volonte-islam";
import { consciencePhenomenologie } from "./conscience-phenomenologie";
import { histoireSciencesCognitives } from "./histoire-sciences-cognitives";
import { intentionnaliteCroyance } from "./intentionnalite-croyance";
import { introduction } from "./introduction";
import { leibniz } from "./leibniz";
import { theoriesEsprit } from "./theories-esprit";

/** Les chapitres rédigés du domaine « Philosophie de l'esprit », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [introduction, ameDualisme, theoriesEsprit, intentionnaliteCroyance, consciencePhenomenologie, leibniz, histoireSciencesCognitives, ameVolonteIslam];
