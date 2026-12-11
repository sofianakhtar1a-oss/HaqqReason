import type { Chapitre } from "../types";
import { conditionnels } from "./conditionnels";
import { inferences } from "./inferences";
import { semantique } from "./semantique";
import { systemes } from "./systemes";

/** Les chapitres rédigés de la logique « Logique conditionnelle », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  conditionnels,
  semantique,
  inferences,
  systemes,
];
