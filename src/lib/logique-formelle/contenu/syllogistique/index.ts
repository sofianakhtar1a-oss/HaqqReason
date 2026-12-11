import type { Chapitre } from "../types";
import { carre } from "./carre";
import { composes } from "./composes";
import { dialectique } from "./dialectique";
import { inferences } from "./inferences";
import { jeuDialectique } from "./jeu-dialectique";
import { lieux } from "./lieux";
import { modale } from "./modale";
import { moderne } from "./moderne";
import { modernes } from "./modernes";
import { organon } from "./organon";
import { propositions } from "./propositions";
import { reduction } from "./reduction";
import { regles } from "./regles";
import { stoiciens } from "./stoiciens";
import { syllogisme } from "./syllogisme";
import { venn } from "./venn";

/** Les chapitres rédigés de la logique « Syllogistique », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  propositions,
  carre,
  inferences,
  syllogisme,
  regles,
  venn,
  reduction,
  moderne,
  composes,
  stoiciens,
  modale,
  organon,
  dialectique,
  lieux,
  jeuDialectique,
  modernes,
];
