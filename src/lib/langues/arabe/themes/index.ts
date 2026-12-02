/* Les thèmes de vocabulaire arabe du Truchement (arabe → français), dans l'ordre d'affichage. */
import type { Entree, Theme } from "../../types";
import { ACHATS } from "./achats";
import { ADJECTIFS } from "./adjectifs";
import { ANIMAUX } from "./animaux";
import { CORAN } from "./coran";
import { CORPS } from "./corps";
import { COULEURS } from "./couleurs";
import { ECOLE } from "./ecole";
import { ECONOMIE } from "./economie";
import { EMOTIONS } from "./emotions";
import { ESSENTIELS } from "./essentiels";
import { EXPRESSIONS } from "./expressions";
import { FAMILLE } from "./famille";
import { FETES } from "./fetes";
import { GEOGRAPHIE } from "./geographie";
import { HISTOIRE } from "./histoire";
import { LANGUE } from "./langue";
import { LIAISON } from "./liaison";
import { LOISIRS } from "./loisirs";
import { MAISON } from "./maison";
import { MANGER_BOIRE } from "./manger-boire";
import { MEDIAS } from "./medias";
import { NATURE } from "./nature";
import { NOMBRES } from "./nombres";
import { PENSEE } from "./pensee";
import { PRESENTATION } from "./presentation";
import { RELIGION } from "./religion";
import { SANTE } from "./sante";
import { SCIENCES } from "./sciences";
import { SOCIETE } from "./societe";
import { TEMPS } from "./temps";
import { TRAVAIL } from "./travail";
import { VERBES } from "./verbes";
import { VERBES_PLUS } from "./verbes-plus";
import { VETEMENTS } from "./vetements";
import { VILLE } from "./ville";
import { VOYAGE } from "./voyage";

export const THEMES_AR: Theme[] = [
  ESSENTIELS,
  PRESENTATION,
  FAMILLE,
  NOMBRES,
  TEMPS,
  COULEURS,
  RELIGION,
  EXPRESSIONS,
  MAISON,
  MANGER_BOIRE,
  VETEMENTS,
  CORPS,
  SANTE,
  ACHATS,
  VILLE,
  VOYAGE,
  ECOLE,
  TRAVAIL,
  LOISIRS,
  NATURE,
  ANIMAUX,
  VERBES,
  VERBES_PLUS,
  ADJECTIFS,
  LIAISON,
  EMOTIONS,
  FETES,
  CORAN,
  LANGUE,
  HISTOIRE,
  GEOGRAPHIE,
  MEDIAS,
  SOCIETE,
  ECONOMIE,
  SCIENCES,
  PENSEE,
];

export const TOUTES_LES_ENTREES_AR: Entree[] = THEMES_AR.flatMap((t) => t.entrees);
