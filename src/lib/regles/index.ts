import { CONJUGAISON_A } from "./conjugaison-a";
import { CONJUGAISON_B } from "./conjugaison-b";
import { CONJUGAISON_C } from "./conjugaison-c";
import { CONJUGAISON_PLUS } from "./conjugaison-plus";
import { GRAMMAIRE_A } from "./grammaire-a";
import { GRAMMAIRE_B } from "./grammaire-b";
import { GRAMMAIRE_C } from "./grammaire-c";
import { GRAMMAIRE_PLUS } from "./grammaire-plus";
import { AR_CONJUGAISON_A } from "./arabe/conjugaison-a";
import { AR_CONJUGAISON_B } from "./arabe/conjugaison-b";
import { AR_CONJUGAISON_C } from "./arabe/conjugaison-c";
import { AR_GRAMMAIRE_A } from "./arabe/grammaire-a";
import { AR_GRAMMAIRE_B } from "./arabe/grammaire-b";
import { AR_GRAMMAIRE_C } from "./arabe/grammaire-c";
import { AR_CONJUGAISON_PLUS_A } from "./arabe/conjugaison-plus-a";
import { AR_CONJUGAISON_PLUS_B } from "./arabe/conjugaison-plus-b";
import { AR_CONJUGAISON_PLUS_C } from "./arabe/conjugaison-plus-c";
import { AR_GRAMMAIRE_PLUS_A } from "./arabe/grammaire-plus-a";
import { AR_GRAMMAIRE_PLUS_B } from "./arabe/grammaire-plus-b";
import { AR_GRAMMAIRE_PLUS_C } from "./arabe/grammaire-plus-c";
import type { Ajout, Lecon, Niveau, Section } from "./types";

/**
 * Le parcours complet : les leçons d'origine, et les leçons ajoutées chacune à sa place logique
 * (juste après la leçon qu'elle prolonge). Si une place est introuvable, la leçon va à la fin
 * de son niveau : le parcours reste dans l'ordre A1 → C2 (tests/test-regles.mts le vérifie).
 */
export function inserer(base: Lecon[], ajouts: Ajout[]): Lecon[] {
  const parcours = [...base];
  for (const { apres, lecon } of ajouts) {
    if (parcours.some((l) => l.id === lecon.id)) continue;
    let i = parcours.findIndex((l) => l.id === apres);
    if (i < 0) for (let j = 0; j < parcours.length; j++) if (parcours[j].niveau === lecon.niveau) i = j;
    parcours.splice(i + 1, 0, lecon);
  }
  return parcours;
}

export const SECTIONS: Section[] = [
  {
    id: "conjugaison",
    nom: "Conjugaison",
    univers: "La Machine à voyager dans le temps",
    accroche: "En anglais, le verbe voyage grâce à des moteurs : do, be, have, will. Prends les commandes : trois époques, quatre façons de voir l'action, et chaque passager règle la machine.",
    heros: "⏳",
    grades: { A1: "Passenger", A2: "Cadet", B1: "Pilot", B2: "Captain", C1: "Commander", C2: "Master of Time" },
    lecons: inserer([...CONJUGAISON_A, ...CONJUGAISON_B, ...CONJUGAISON_C], CONJUGAISON_PLUS),
  },
  {
    id: "grammaire",
    nom: "Grammaire",
    univers: "La Cité des mots",
    accroche: "Dans la Cité anglaise, chaque mot a sa place, ses amis et ses pièges pour les francophones. Deviens détective : chaque règle est une enquête, chaque erreur un indice.",
    heros: "🏙️",
    grades: { A1: "Newcomer", A2: "Rookie Detective", B1: "Detective", B2: "Inspector", C1: "Chief Inspector", C2: "Guardian of the City" },
    lecons: inserer([...GRAMMAIRE_A, ...GRAMMAIRE_B, ...GRAMMAIRE_C], GRAMMAIRE_PLUS),
  },
];

/**
 * Les règles de l'arabe : le verbe (الصَّرْف) et la phrase (النَّحْو), du niveau A1 au niveau C2.
 * Explications en français, exemples entièrement vocalisés.
 */
export const SECTIONS_AR: Section[] = [
  {
    id: "ar-conjugaison",
    nom: "Conjugaison",
    univers: "L'Atelier des racines",
    accroche: "En arabe, trois lettres portent un sens (ك ت ب : écrire) et le verbe les habille : une terminaison pour le passé, un préfixe pour le présent, un moule pour chaque nuance. Entre dans l'atelier et fabrique les verbes de tes propres mains.",
    heros: "🌴",
    grades: { A1: "Apprenti", A2: "Compagnon", B1: "Artisan", B2: "Maître artisan", C1: "Orfèvre des racines", C2: "Gardien de l'atelier" },
    lecons: inserer([...AR_CONJUGAISON_A, ...AR_CONJUGAISON_B, ...AR_CONJUGAISON_C], [...AR_CONJUGAISON_PLUS_A, ...AR_CONJUGAISON_PLUS_B, ...AR_CONJUGAISON_PLUS_C]),
  },
  {
    id: "ar-grammaire",
    nom: "Grammaire",
    univers: "La Médina des mots",
    accroche: "Dans la médina, chaque mot porte un habit qui dit son rôle : la damma du sujet, la fatha du complément, la kasra après une préposition. Parcours ses ruelles : chaque règle est une porte, chaque voyelle finale un indice.",
    heros: "🕌",
    grades: { A1: "Visiteur", A2: "Voyageur", B1: "Habitant", B2: "Lettré", C1: "Savant", C2: "Gardien de la médina" },
    lecons: inserer([...AR_GRAMMAIRE_A, ...AR_GRAMMAIRE_B, ...AR_GRAMMAIRE_C], [...AR_GRAMMAIRE_PLUS_A, ...AR_GRAMMAIRE_PLUS_B, ...AR_GRAMMAIRE_PLUS_C]),
  },
];

/** Les sections d'une langue. */
export const sectionsDe = (langue: string): Section[] => (langue === "ar" ? SECTIONS_AR : SECTIONS);

export const NOMS_NIVEAUX: Record<Niveau, string> = {
  A1: "Premiers pas",
  A2: "Les bases solides",
  B1: "En autonomie",
  B2: "Avec aisance",
  C1: "La maîtrise",
  C2: "L'excellence",
};

export const sectionDe = (id: string) => SECTIONS.find((s) => s.id === id) ?? SECTIONS_AR.find((s) => s.id === id);
