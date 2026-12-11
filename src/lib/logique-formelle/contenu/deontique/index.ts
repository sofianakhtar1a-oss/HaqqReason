import type { Chapitre } from "../types";
import { ahkam } from "./ahkam";
import { conditionnelles } from "./conditionnelles";
import { normes } from "./normes";
import { paradoxes } from "./paradoxes";
import { sdl } from "./sdl";

/** Les chapitres rédigés de la logique « Logique déontique », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  normes,
  sdl,
  paradoxes,
  conditionnelles,
  ahkam,
];
