import type { Chapitre } from "../types";
import { atomes } from "./atomes";
import { axiomes } from "./axiomes";
import { fusion } from "./fusion";
import { partie } from "./partie";
import { questions } from "./questions";

/** Les chapitres rédigés de la logique « Méréologie », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  partie,
  axiomes,
  fusion,
  atomes,
  questions,
];
