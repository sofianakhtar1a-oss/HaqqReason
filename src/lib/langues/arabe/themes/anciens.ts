/*
 * Les anciens thèmes de vocabulaire arabe (36 thèmes et la liste par fréquence), tels qu'ils étaient avant
 * le vocabulaire unifié. Le site ne les charge plus : scripts/langues/arabe/unifie/construire.mts s'en sert
 * comme source des mots déjà là (avec leurs identifiants, pour garder les progrès des élèves).
 */
import { FREQUENCE_AR } from "./frequence";
import { bandesFrequence } from "./outil";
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

export const ANCIENS_THEMES_AR: Theme[] = [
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

const ENTREES_DES_THEMES: Entree[] = ANCIENS_THEMES_AR.flatMap((t) => t.entrees);

/**
 * Les mots par fréquence, du plus courant au plus rare, cent par cent. Un mot déjà rangé dans un thème
 * y est repris tel quel (même identifiant : ses progrès comptent des deux côtés).
 */
export const ANCIENNES_BANDES_AR: Theme[] = bandesFrequence(FREQUENCE_AR, new Map(ENTREES_DES_THEMES.map((e) => [e.id, e])));

/** Tous les mots arabes, chacun une seule fois : ceux des thèmes, puis les mots nouveaux de la liste de fréquence. */
export const ANCIENNES_ENTREES_AR: Entree[] = (() => {
  const vus = new Set<string>();
  return [...ENTREES_DES_THEMES, ...ANCIENNES_BANDES_AR.flatMap((b) => b.entrees)].filter((e) => !vus.has(e.id) && !!vus.add(e.id));
})();
