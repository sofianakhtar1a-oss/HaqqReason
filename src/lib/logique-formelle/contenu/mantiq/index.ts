import type { Chapitre } from "../types";
import { aks } from "./aks";
import { autres } from "./autres";
import { cinqArts } from "./cinq-arts";
import { definition } from "./definition";
import { histoire } from "./histoire";
import { modales } from "./modales";
import { propositions } from "./propositions";
import { qiyas } from "./qiyas";
import { tanaqud } from "./tanaqud";
import { tasawwur } from "./tasawwur";
import { universaux } from "./universaux";

/** Les chapitres rédigés de la logique « La logique arabe classique (manṭiq) », dans l'ordre de la carte. */
export const CHAPITRES: Chapitre[] = [
  histoire,
  tasawwur,
  universaux,
  definition,
  propositions,
  tanaqud,
  aks,
  modales,
  qiyas,
  autres,
  cinqArts,
];
