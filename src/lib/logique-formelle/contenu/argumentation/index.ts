import type { Chapitre } from "../types";
import { auDelaDeDung } from "./au-dela-de-dung";
import { calculer } from "./calculer";
import { conflits } from "./conflits";
import { construire } from "./construire";
import { debattre } from "./debattre";
import { deductive } from "./deductive";
import { dialogue } from "./dialogue";
import { dung } from "./dung";
import { evaluer } from "./evaluer";
import { extensions } from "./extensions";
import { justifier } from "./justifier";
import { refuter } from "./refuter";
import { rhetorique } from "./rhetorique";
import { schemas } from "./schemas";
import { sophismes } from "./sophismes";
import { structure } from "./structure";

/** Les chapitres rédigés de la logique « Argumentation formelle », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  structure,
  construire,
  schemas,
  evaluer,
  sophismes,
  refuter,
  justifier,
  debattre,
  rhetorique,
  dung,
  extensions,
  auDelaDeDung,
  deductive,
  calculer,
  conflits,
  dialogue,
];
