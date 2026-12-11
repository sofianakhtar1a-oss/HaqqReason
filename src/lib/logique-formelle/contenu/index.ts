/*
 * Le contenu publié : pour chaque logique, ses chapitres rédigés. Une logique apparaît ouverte dès qu'un de ses
 * chapitres est rédigé ; les chapitres de la carte qui ne le sont pas encore sont marqués « en préparation ».
 * Ce module sert au serveur : une page n'envoie au navigateur que le chapitre affiché.
 */
import { CARTE, type LogiquePrevue, PAR_ID } from "./carte";
import type { Chapitre } from "./types";
import type { LangageId } from "../syntaxe/langages";
import { CHAPITRES as PROPOSITIONNELLE } from "./propositionnelle";
import { CHAPITRES as PREDICATS } from "./predicats";
import { CHAPITRES as METATHEORIE } from "./metatheorie";
import { CHAPITRES as SECOND_ORDRE } from "./second-ordre";
import { CHAPITRES as SYLLOGISTIQUE } from "./syllogistique";
import { CHAPITRES as MANTIQ } from "./mantiq";
import { CHAPITRES as MODALE } from "./modale";
import { CHAPITRES as TEMPORELLE } from "./temporelle";
import { CHAPITRES as EPISTEMIQUE } from "./epistemique";
import { CHAPITRES as DEONTIQUE } from "./deontique";
import { CHAPITRES as DYNAMIQUE } from "./dynamique";
import { CHAPITRES as CONDITIONNELLE } from "./conditionnelle";
import { CHAPITRES as DESCRIPTION } from "./description";
import { CHAPITRES as INTUITIONNISTE } from "./intuitionniste";
import { CHAPITRES as MULTIVALUEES } from "./multivaluees";
import { CHAPITRES as FLOUE } from "./floue";
import { CHAPITRES as PARACONSISTANTE } from "./paraconsistante";
import { CHAPITRES as PERTINENCE } from "./pertinence";
import { CHAPITRES as LIBRE } from "./libre";
import { CHAPITRES as PARADOXES } from "./paradoxes";
import { CHAPITRES as MEREOLOGIE } from "./mereologie";
import { CHAPITRES as ARGUMENTATION } from "./argumentation";

const CONTENUS: Record<string, Chapitre[]> = {
  propositionnelle: PROPOSITIONNELLE,
  predicats: PREDICATS,
  metatheorie: METATHEORIE,
  "second-ordre": SECOND_ORDRE,
  syllogistique: SYLLOGISTIQUE,
  mantiq: MANTIQ,
  modale: MODALE,
  temporelle: TEMPORELLE,
  epistemique: EPISTEMIQUE,
  deontique: DEONTIQUE,
  dynamique: DYNAMIQUE,
  conditionnelle: CONDITIONNELLE,
  description: DESCRIPTION,
  intuitionniste: INTUITIONNISTE,
  multivaluees: MULTIVALUEES,
  floue: FLOUE,
  paraconsistante: PARACONSISTANTE,
  pertinence: PERTINENCE,
  libre: LIBRE,
  paradoxes: PARADOXES,
  mereologie: MEREOLOGIE,
  argumentation: ARGUMENTATION,
};

export type ResumeChapitre = { id: string; titre: string; resume: string; redige: boolean; exercices: string[]; l?: LangageId };
export type ResumeLogique = Omit<LogiquePrevue, "chapitres"> & { ouverte: boolean; chapitres: ResumeChapitre[] };

export function resumeLogique(l: LogiquePrevue): ResumeLogique {
  const redige = new Map((CONTENUS[l.id] ?? []).map((c) => [c.id, c]));
  const chapitres = l.chapitres.map((c) => {
    const r = redige.get(c.id);
    return { id: c.id, titre: r?.titre ?? c.titre, resume: r?.resume ?? c.resume, redige: Boolean(r), exercices: r ? r.exercices.map((e) => e.id) : [], ...(r?.l ? { l: r.l } : {}) };
  });
  const { chapitres: _plan, ...reste } = l;
  void _plan;
  return { ...reste, ouverte: chapitres.some((c) => c.redige), chapitres };
}

export const resumes = (): ResumeLogique[] => CARTE.map(resumeLogique);

export function logique(id: string): ResumeLogique | null {
  const l = PAR_ID.get(id);
  return l ? resumeLogique(l) : null;
}

export function chapitre(logiqueId: string, chapitreId: string): Chapitre | null {
  return (CONTENUS[logiqueId] ?? []).find((c) => c.id === chapitreId) ?? null;
}

/** Tout le contenu rédigé (pour les tests). */
export const toutLeContenu = (): { logique: LogiquePrevue; chapitres: Chapitre[] }[] => CARTE.map((l) => ({ logique: l, chapitres: CONTENUS[l.id] ?? [] }));
