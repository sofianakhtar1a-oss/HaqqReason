import type { Chapitre } from "../../contenu/types";
import { husnQubhSens } from "./husn-qubh-sens";
import { questionsMorale } from "./questions-morale";

/** Les chapitres rédigés du domaine « Morale et métaéthique », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [questionsMorale, husnQubhSens];
