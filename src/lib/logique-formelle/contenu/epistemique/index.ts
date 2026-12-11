import type { Chapitre } from "../types";
import { agents } from "./agents";
import { annonces } from "./annonces";
import { commune } from "./commune";
import { croyance } from "./croyance";
import { paradoxes } from "./paradoxes";
import { principes } from "./principes";
import { savoir } from "./savoir";

/** Les chapitres rédigés de la logique « Logique épistémique », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  savoir,
  principes,
  agents,
  commune,
  annonces,
  croyance,
  paradoxes,
];
