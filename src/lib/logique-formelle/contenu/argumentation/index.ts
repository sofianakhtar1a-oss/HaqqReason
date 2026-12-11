import type { Chapitre } from "../types";
import { deductive } from "./deductive";
import { dialogue } from "./dialogue";
import { dung } from "./dung";
import { extensions } from "./extensions";
import { structure } from "./structure";

/** Les chapitres rédigés de la logique « Argumentation formelle », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  structure,
  dung,
  extensions,
  deductive,
  dialogue,
];
