import type { Chapitre } from "../types";
import { applications } from "./applications";
import { ensembles } from "./ensembles";
import { logiques } from "./logiques";
import { normes } from "./normes";
import { vague } from "./vague";

/** Les chapitres rédigés de la logique « Logique floue », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  vague,
  ensembles,
  normes,
  logiques,
  applications,
];
