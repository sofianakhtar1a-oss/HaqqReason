/*
 * Le contenu publié : pour chaque logique, ses chapitres rédigés. Une logique apparaît ouverte dès qu'un de ses
 * chapitres est rédigé ; les chapitres de la carte qui ne le sont pas encore sont marqués « en préparation ».
 * Ce module sert au serveur : une page n'envoie au navigateur que le chapitre affiché.
 */
import { CARTE, type LogiquePrevue, PAR_ID } from "./carte";
import type { Chapitre } from "./types";
import { CHAPITRES as PROPOSITIONNELLE } from "./propositionnelle";
import { CHAPITRES as PREDICATS } from "./predicats";

const CONTENUS: Record<string, Chapitre[]> = {
  propositionnelle: PROPOSITIONNELLE,
  predicats: PREDICATS,
};

export type ResumeChapitre = { id: string; titre: string; resume: string; redige: boolean; exercices: string[] };
export type ResumeLogique = Omit<LogiquePrevue, "chapitres"> & { ouverte: boolean; chapitres: ResumeChapitre[] };

export function resumeLogique(l: LogiquePrevue): ResumeLogique {
  const redige = new Map((CONTENUS[l.id] ?? []).map((c) => [c.id, c]));
  const chapitres = l.chapitres.map((c) => {
    const r = redige.get(c.id);
    return { id: c.id, titre: r?.titre ?? c.titre, resume: r?.resume ?? c.resume, redige: Boolean(r), exercices: r ? r.exercices.map((e) => e.id) : [] };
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
