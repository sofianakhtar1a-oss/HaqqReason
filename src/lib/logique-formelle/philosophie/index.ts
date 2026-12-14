/*
 * Le contenu publié de l'espace « Philosophie » : pour chaque domaine, ses chapitres rédigés (même forme que les
 * chapitres des logiques : cours en sections, puis banque d'exercices). Ce module sert au serveur : une page n'envoie
 * au navigateur que le chapitre affiché.
 */
import { CARTE_PHILO, PAR_ID_PHILO } from "./carte";
import type { LogiquePrevue } from "../contenu/carte";
import { resumeAvec, type ResumeLogique } from "../contenu/resume";
import type { Chapitre } from "../contenu/types";
import { CHAPITRES as LANGAGE } from "./langage";
import { CHAPITRES as ESPRIT } from "./esprit";
import { CHAPITRES as CONNAISSANCE } from "./connaissance";
import { CHAPITRES as SCIENCES } from "./sciences";
import { CHAPITRES as MORALE } from "./morale";
import { CHAPITRES as METAPHYSIQUE } from "./metaphysique";
import { CHAPITRES as IDENTITE } from "./identite";
import { CHAPITRES as NATURE } from "./nature";
import { CHAPITRES as ANALYTIQUE } from "./analytique";

const CONTENUS_PHILO: Record<string, Chapitre[]> = {
  langage: LANGAGE,
  esprit: ESPRIT,
  connaissance: CONNAISSANCE,
  sciences: SCIENCES,
  morale: MORALE,
  metaphysique: METAPHYSIQUE,
  identite: IDENTITE,
  nature: NATURE,
  analytique: ANALYTIQUE,
};

export const resumesPhilo = (): ResumeLogique[] => CARTE_PHILO.map((d) => resumeAvec(d, CONTENUS_PHILO));

export function domaine(id: string): ResumeLogique | null {
  const d = PAR_ID_PHILO.get(id);
  return d ? resumeAvec(d, CONTENUS_PHILO) : null;
}

export function chapitrePhilo(domaineId: string, chapitreId: string): Chapitre | null {
  return (CONTENUS_PHILO[domaineId] ?? []).find((c) => c.id === chapitreId) ?? null;
}

/** Tout le contenu rédigé de l'espace (pour les tests). */
export const toutLaPhilosophie = (): { logique: LogiquePrevue; chapitres: Chapitre[] }[] => CARTE_PHILO.map((d) => ({ logique: d, chapitres: CONTENUS_PHILO[d.id] ?? [] }));
