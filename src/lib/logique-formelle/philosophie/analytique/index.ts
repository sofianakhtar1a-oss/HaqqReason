import type { Chapitre } from "../../contenu/types";
import { analytiqueContinentale } from "./analytique-continentale";
import { branches } from "./branches";
import { cercleVienne } from "./cercle-vienne";
import { definitionsHistoire } from "./definitions-histoire";
import { fondateurs } from "./fondateurs";
import { langageOrdinaire } from "./langage-ordinaire";
import { methodes } from "./methodes";
import { penseeIslamique } from "./pensee-islamique";
import { quine } from "./quine";
import { tractatusAtomisme } from "./tractatus-atomisme";

/** Les chapitres rédigés du domaine « Philosophie analytique », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  definitionsHistoire,
  fondateurs,
  tractatusAtomisme,
  cercleVienne,
  quine,
  langageOrdinaire,
  branches,
  methodes,
  analytiqueContinentale,
  penseeIslamique,
];
