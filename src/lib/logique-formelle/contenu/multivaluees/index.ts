import type { Chapitre } from "../types";
import { consequence } from "./consequence";
import { godelPost } from "./godel-post";
import { kleene } from "./kleene";
import { lukasiewicz } from "./lukasiewicz";
import { motivations } from "./motivations";

/** Les chapitres rédigés de la logique « Logiques multivaluées », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  motivations,
  lukasiewicz,
  kleene,
  godelPost,
  consequence,
];
