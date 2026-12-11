import type { Chapitre } from "../../contenu/types";
import { changementPersistance } from "./changement-persistance";
import { identitesCollectives } from "./identites-collectives";
import { kalamFalsafa } from "./kalam-falsafa";
import { logiqueIdentite } from "./logique-identite";
import { necessiteReference } from "./necessite-reference";
import { notionsHistoire } from "./notions-histoire";
import { parfitSurvie } from "./parfit-survie";
import { personneCriteres } from "./personne-criteres";
import { relativeFloueCriteres } from "./relative-floue-criteres";
import { resurrection } from "./resurrection";
import { soiRecitReconnaissance } from "./soi-recit-reconnaissance";
import { theologieUnicite } from "./theologie-unicite";
import { typesOeuvresTextes } from "./types-oeuvres-textes";

/** Les chapitres rédigés du domaine « Philosophie de l'identité », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [notionsHistoire, logiqueIdentite, necessiteReference, relativeFloueCriteres, changementPersistance, kalamFalsafa, personneCriteres, parfitSurvie, soiRecitReconnaissance, resurrection, identitesCollectives, typesOeuvresTextes, theologieUnicite];
