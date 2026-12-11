import type { Chapitre } from "../types";
import { axiomes } from "./axiomes";
import { hoare } from "./hoare";
import { pdl } from "./pdl";
import { programmes } from "./programmes";

/** Les chapitres rédigés de la logique « Logique dynamique », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  programmes,
  pdl,
  axiomes,
  hoare,
];
