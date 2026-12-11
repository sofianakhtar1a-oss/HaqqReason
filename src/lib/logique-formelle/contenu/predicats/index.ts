import type { Chapitre } from "../types";
import { arbres } from "./arbres";
import { deduction } from "./deduction";
import { fonctions } from "./fonctions";
import { formalisation } from "./formalisation";
import { identite } from "./identite";
import { langage } from "./langage";
import { libresLiees } from "./libres-liees";
import { lois } from "./lois";
import { pourquoi } from "./pourquoi";
import { quantificateurs } from "./quantificateurs";
import { raisonnements } from "./raisonnements";
import { relations } from "./relations";
import { resolution } from "./resolution";
import { semantique } from "./semantique";
import { theories } from "./theories";

/** Les chapitres rédigés de la logique des prédicats, dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  pourquoi,
  langage,
  libresLiees,
  quantificateurs,
  formalisation,
  identite,
  fonctions,
  relations,
  semantique,
  lois,
  arbres,
  deduction,
  resolution,
  raisonnements,
  theories,
];
