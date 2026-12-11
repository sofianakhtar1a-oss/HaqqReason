import type { Chapitre } from "../../contenu/types";
import { deontologieConsequentialisme } from "./deontologie-consequentialisme";
import { dieuFinaliteJustice } from "./dieu-finalite-justice";
import { dieuObligationMensonge } from "./dieu-obligation-mensonge";
import { husnQubhSens } from "./husn-qubh-sens";
import { ijiRaisonValeur } from "./iji-raison-valeur";
import { kalamCadre } from "./kalam-cadre";
import { metaethiqueValeurs } from "./metaethique-valeurs";
import { mutazilitesAspects } from "./mutazilites-aspects";
import { questionsMorale } from "./questions-morale";
import { raziAction } from "./razi-action";
import { raziConsequentialisme } from "./razi-consequentialisme";
import { raziContreRealisme } from "./razi-contre-realisme";
import { raziConventionPolitique } from "./razi-convention-politique";
import { raziPerfectionProphetie } from "./razi-perfection-prophetie";
import { raziPlaisirPessimisme } from "./razi-plaisir-pessimisme";
import { sagesseVertus } from "./sagesse-vertus";

/** Les chapitres rédigés du domaine « Morale et métaéthique », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [questionsMorale, sagesseVertus, deontologieConsequentialisme, metaethiqueValeurs, kalamCadre, husnQubhSens, ijiRaisonValeur, mutazilitesAspects, dieuObligationMensonge, dieuFinaliteJustice, raziAction, raziConsequentialisme, raziContreRealisme, raziConventionPolitique, raziPerfectionProphetie, raziPlaisirPessimisme];
