import type { Chapitre } from "../types";
import { cadres } from "./cadres";
import { ctl } from "./ctl";
import { langue } from "./langue";
import { ltl } from "./ltl";
import { prior } from "./prior";
import { temps } from "./temps";
import { verification } from "./verification";

/** Les chapitres rédigés de la logique « Logiques temporelles », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  temps,
  prior,
  cadres,
  ltl,
  ctl,
  verification,
  langue,
];
