import type { Chapitre } from "../types";
import { arbres } from "./arbres";
import { arguments_ } from "./arguments";
import { axiomatique } from "./axiomatique";
import { connecteurs } from "./connecteurs";
import { consequence } from "./consequence";
import { deductionNaturelle } from "./deduction-naturelle";
import { fonctions } from "./fonctions";
import { formalisation } from "./formalisation";
import { formesNormales } from "./formes-normales";
import { langage } from "./langage";
import { raisonner } from "./raisonner";
import { resolution } from "./resolution";
import { sequents } from "./sequents";
import { tables } from "./tables";
import { tautologies } from "./tautologies";

/** Les chapitres rédigés de la logique propositionnelle, dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  raisonner,
  langage,
  connecteurs,
  tables,
  tautologies,
  consequence,
  arguments_,
  formalisation,
  fonctions,
  formesNormales,
  arbres,
  deductionNaturelle,
  axiomatique,
  sequents,
  resolution,
];
