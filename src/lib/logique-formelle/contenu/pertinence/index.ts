import type { Chapitre } from "../types";
import { paradoxes } from "./paradoxes";
import { partage } from "./partage";
import { ressources } from "./ressources";
import { semantique } from "./semantique";
import { syllogismeDisjonctif } from "./syllogisme-disjonctif";
import { systemeR } from "./systeme-r";

/** Les chapitres rédigés de la logique « Logiques de la pertinence », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  paradoxes,
  partage,
  systemeR,
  semantique,
  syllogismeDisjonctif,
  ressources,
];
