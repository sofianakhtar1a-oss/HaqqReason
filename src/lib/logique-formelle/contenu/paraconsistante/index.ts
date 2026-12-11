import type { Chapitre } from "../types";
import { approches } from "./approches";
import { dialetheisme } from "./dialetheisme";
import { explosion } from "./explosion";
import { fde } from "./fde";
import { lp } from "./lp";

/** Les chapitres rédigés de la logique « Logiques paraconsistantes », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  explosion,
  lp,
  fde,
  approches,
  dialetheisme,
];
