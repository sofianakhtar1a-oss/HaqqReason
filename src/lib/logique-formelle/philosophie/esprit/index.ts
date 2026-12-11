import type { Chapitre } from "../../contenu/types";
import { ameDualisme } from "./ame-dualisme";
import { ameVolonteIslam } from "./ame-volonte-islam";
import { cognitionApprentissage } from "./cognition-apprentissage";
import { cognitivismeCalcul } from "./cognitivisme-calcul";
import { consciencePhenomenologie } from "./conscience-phenomenologie";
import { histoireSciencesCognitives } from "./histoire-sciences-cognitives";
import { inconscientSoiPersonne } from "./inconscient-soi-personne";
import { intentionnaliteCroyance } from "./intentionnalite-croyance";
import { introduction } from "./introduction";
import { leibniz } from "./leibniz";
import { neurosciencesCognitives } from "./neurosciences-cognitives";
import { theoriesEsprit } from "./theories-esprit";

/** Les chapitres rédigés du domaine « Philosophie de l'esprit », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [introduction, ameDualisme, theoriesEsprit, intentionnaliteCroyance, consciencePhenomenologie, inconscientSoiPersonne, leibniz, cognitivismeCalcul, neurosciencesCognitives, histoireSciencesCognitives, cognitionApprentissage, ameVolonteIslam];
