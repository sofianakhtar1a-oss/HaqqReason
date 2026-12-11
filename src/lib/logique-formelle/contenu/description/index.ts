import type { Chapitre } from "../types";
import { concepts } from "./concepts";
import { famille } from "./famille";
import { semantique } from "./semantique";
import { tableaux } from "./tableaux";
import { tbox } from "./tbox";

/** Les chapitres rédigés de la logique « Logiques de description », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  concepts,
  semantique,
  tbox,
  tableaux,
  famille,
];
