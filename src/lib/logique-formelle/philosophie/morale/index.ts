import type { Chapitre } from "../../contenu/types";
import { deontologieConsequentialisme } from "./deontologie-consequentialisme";
import { husnQubhSens } from "./husn-qubh-sens";
import { ijiRaisonValeur } from "./iji-raison-valeur";
import { kalamCadre } from "./kalam-cadre";
import { questionsMorale } from "./questions-morale";
import { sagesseVertus } from "./sagesse-vertus";

/** Les chapitres rédigés du domaine « Morale et métaéthique », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [questionsMorale, sagesseVertus, deontologieConsequentialisme, kalamCadre, husnQubhSens, ijiRaisonValeur];
