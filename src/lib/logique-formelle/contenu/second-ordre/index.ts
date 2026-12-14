import type { Chapitre } from "../types";
import { debat } from "./debat";
import { expressivite } from "./expressivite";
import { langage } from "./langage";
import { metatheorie } from "./metatheorie";
import { motivation } from "./motivation";
import { ordres } from "./ordres";
import { semantique } from "./semantique";
import { types } from "./types";

/** Les chapitres rédigés du second ordre et de l'ordre supérieur, dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [motivation, langage, semantique, expressivite, metatheorie, ordres, types, debat];
