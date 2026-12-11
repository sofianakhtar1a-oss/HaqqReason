import type { Chapitre } from "../../contenu/types";
import { causaliteNaturelleOccasionnalisme } from "./causalite-naturelle-occasionnalisme";
import { creationDuMonde } from "./creation-du-monde";
import { dieuAttributsPouvoirVolonte } from "./dieu-attributs-pouvoir-volonte";
import { espaceClassique } from "./espace-classique";
import { espaceDansLesArts } from "./espace-dans-les-arts";
import { espaceProblematiqueAntiquite } from "./espace-problematique-antiquite";
import { espaceTempsModernes } from "./espace-temps-modernes";
import { esthetiqueArtTheories } from "./esthetique-art-theories";
import { finaliteOrdreTheodicee } from "./finalite-ordre-theodicee";
import { ijiKasbMotifResponsabilite } from "./iji-kasb-motif-responsabilite";
import { introductionNature } from "./introduction-nature";
import { jabrIkhtiyarHistoirePositions } from "./jabr-ikhtiyar-histoire-positions";
import { lexiqueContinuInfini } from "./lexique-continu-infini";
import { lieuRaziArguments } from "./lieu-razi-arguments";
import { lieuRaziTheories } from "./lieu-razi-theories";
import { philosophiesEspaceDifferance } from "./philosophies-espace-differance";
import { raziTheorieAction } from "./razi-theorie-action";
import { tempsPlatonicienRazi } from "./temps-platonicien-razi";
import { tempsPreuvesRazi } from "./temps-preuves-razi";
import { tempsSceptiquesEvidence } from "./temps-sceptiques-evidence";

/** Les chapitres rédigés du domaine « Philosophie de la nature », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [introductionNature, lieuRaziTheories, lieuRaziArguments, espaceProblematiqueAntiquite, espaceClassique, espaceTempsModernes, espaceDansLesArts, esthetiqueArtTheories, philosophiesEspaceDifferance, tempsSceptiquesEvidence, tempsPreuvesRazi, tempsPlatonicienRazi, creationDuMonde, dieuAttributsPouvoirVolonte, jabrIkhtiyarHistoirePositions, raziTheorieAction, ijiKasbMotifResponsabilite, causaliteNaturelleOccasionnalisme, finaliteOrdreTheodicee, lexiqueContinuInfini];
