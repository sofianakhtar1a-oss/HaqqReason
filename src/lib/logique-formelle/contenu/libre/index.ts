import type { Chapitre } from "../types";
import { descriptions } from "./descriptions";
import { existence } from "./existence";
import { existencePredicat } from "./existence-predicat";
import { presupposes } from "./presupposes";
import { semantiques } from "./semantiques";

/** Les chapitres rédigés de la logique « Logique libre », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  presupposes,
  existence,
  semantiques,
  descriptions,
  existencePredicat,
];
