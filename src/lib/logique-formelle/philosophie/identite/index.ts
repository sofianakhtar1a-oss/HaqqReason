import type { Chapitre } from "../../contenu/types";
import { changementPersistance } from "./changement-persistance";
import { kalamFalsafa } from "./kalam-falsafa";
import { logiqueIdentite } from "./logique-identite";
import { necessiteReference } from "./necessite-reference";
import { notionsHistoire } from "./notions-histoire";
import { relativeFloueCriteres } from "./relative-floue-criteres";

/** Les chapitres rédigés du domaine « Philosophie de l'identité », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [notionsHistoire, logiqueIdentite, necessiteReference, relativeFloueCriteres, changementPersistance, kalamFalsafa];
