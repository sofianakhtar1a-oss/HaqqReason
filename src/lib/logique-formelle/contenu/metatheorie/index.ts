import type { Chapitre } from "../types";
import { arithmetique } from "./arithmetique";
import { codage } from "./codage";
import { compacite } from "./compacite";
import { completude } from "./completude";
import { correction } from "./correction";
import { decidabilite } from "./decidabilite";
import { ensembles } from "./ensembles";
import { incompletude } from "./incompletude";
import { lowenheimSkolem } from "./lowenheim-skolem";
import { metalangage } from "./metalangage";
import { prouvabilite } from "./prouvabilite";
import { systemes } from "./systemes";

/** Les chapitres rédigés de la métathéorie, dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  metalangage,
  ensembles,
  systemes,
  correction,
  completude,
  compacite,
  lowenheimSkolem,
  decidabilite,
  arithmetique,
  codage,
  incompletude,
  prouvabilite,
];
