import type { Chapitre } from "../types";
import { constructivisme } from "./constructivisme";
import { curryHoward } from "./curry-howard";
import { deduction } from "./deduction";
import { kripke } from "./kripke";
import { premierOrdre } from "./premier-ordre";
import { traductions } from "./traductions";

/** Les chapitres rédigés de la logique « Logique intuitionniste », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  constructivisme,
  deduction,
  kripke,
  traductions,
  premierOrdre,
  curryHoward,
];
