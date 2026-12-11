import type { Chapitre } from "../types";
import { arbres } from "./arbres";
import { arguments_ } from "./arguments";
import { correspondance } from "./correspondance";
import { deduction } from "./deduction";
import { histoire } from "./histoire";
import { kripke } from "./kripke";
import { langage } from "./langage";
import { metatheorie } from "./metatheorie";
import { modalites } from "./modalites";
import { premierOrdre } from "./premier-ordre";
import { systemeK } from "./systeme-k";
import { systemes } from "./systemes";

/** Les chapitres rédigés de la logique « Logique modale », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  modalites,
  histoire,
  langage,
  kripke,
  systemeK,
  correspondance,
  systemes,
  arbres,
  deduction,
  metatheorie,
  premierOrdre,
  arguments_,
];
