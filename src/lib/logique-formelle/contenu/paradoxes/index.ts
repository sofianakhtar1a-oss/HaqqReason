import type { Chapitre } from "../types";
import { commentaires } from "./commentaires";
import { connaissance } from "./connaissance";
import { ensembles } from "./ensembles";
import { kripke } from "./kripke";
import { menteur } from "./menteur";
import { tarski } from "./tarski";
import { tradition } from "./tradition";

/** Les chapitres rédigés de la logique « Paradoxes et vérité », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  menteur,
  tradition,
  commentaires,
  tarski,
  kripke,
  ensembles,
  connaissance,
];
