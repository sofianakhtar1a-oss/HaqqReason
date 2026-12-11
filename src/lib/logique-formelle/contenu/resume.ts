/*
 * Le résumé d'une logique (ou d'un domaine de l'espace « Philosophie ») : son entrée de carte, avec pour chaque
 * chapitre ce qu'il faut pour l'afficher dans une liste (titre, résumé, rédigé ou non, identifiants des exercices).
 * Une logique est ouverte dès qu'un de ses chapitres est rédigé.
 */
import type { LogiquePrevue } from "./carte";
import type { Chapitre } from "./types";
import type { LangageId } from "../syntaxe/langages";

export type ResumeChapitre = { id: string; titre: string; resume: string; redige: boolean; exercices: string[]; l?: LangageId };
export type ResumeLogique = Omit<LogiquePrevue, "chapitres"> & { ouverte: boolean; chapitres: ResumeChapitre[] };

export function resumeAvec(l: LogiquePrevue, contenus: Record<string, Chapitre[]>): ResumeLogique {
  const redige = new Map((contenus[l.id] ?? []).map((c) => [c.id, c]));
  const chapitres = l.chapitres.map((c) => {
    const r = redige.get(c.id);
    return { id: c.id, titre: r?.titre ?? c.titre, resume: r?.resume ?? c.resume, redige: Boolean(r), exercices: r ? r.exercices.map((e) => e.id) : [], ...(r?.l ? { l: r.l } : {}) };
  });
  const { chapitres: _plan, ...reste } = l;
  void _plan;
  return { ...reste, ouverte: chapitres.some((c) => c.redige), chapitres };
}
