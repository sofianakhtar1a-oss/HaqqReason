import type { Chapitre } from "../types";
import { candidats } from "./candidats";
import { debats } from "./debats";
import { logique } from "./logique";
import { principes } from "./principes";
import { rendreVrai } from "./rendre-vrai";
import { semantiqueExacte } from "./semantique-exacte";
import { tradition } from "./tradition";
import { veritesDifficiles } from "./verites-difficiles";

/** Les chapitres rédigés de la logique « Vérifacteurs : ce qui rend vrai », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [rendreVrai, principes, candidats, veritesDifficiles, semantiqueExacte, logique, debats, tradition];
