import type { Chapitre } from "../../contenu/types";
import { cercleVienne } from "./cercle-vienne";
import { definitionsHistoire } from "./definitions-histoire";
import { fondateurs } from "./fondateurs";
import { tractatusAtomisme } from "./tractatus-atomisme";

/** Les chapitres rédigés du domaine « Philosophie analytique », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [definitionsHistoire, fondateurs, tractatusAtomisme, cercleVienne];
