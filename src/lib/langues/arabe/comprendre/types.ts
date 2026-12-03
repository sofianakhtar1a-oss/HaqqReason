import type { Exercice } from "../../../regles/types";

/*
 * « Comprendre l'arabe » : les racines et leurs mots, les schèmes, les textes expliqués mot à mot.
 * Les données sont fabriquées par scripts/langues/arabe/comprendre/ (consignes, contrôle, construction).
 */

/** Une racine : ses lettres, son sens, son importance (1 à 3), et ses mots [arabe, français, schème, ce que le schème apporte]. */
export type Racine = { r: string; s: string; i: 1 | 2 | 3; m: [ar: string, fr: string, scheme: string, note: string][] };

export type Role =
  | "verbe" | "fa3il" | "maf3oul" | "mubtada" | "khabar" | "ism-kana" | "khabar-kana" | "ism-inna" | "khabar-inna" | "majrour" | "moudaf-ilayh"
  | "na3t" | "hal" | "tamyiz" | "zarf" | "harf" | "damir" | "ism-mawsoul" | "ism-ishara" | "mounada" | "autre";

/** Un mot analysé : [tel qu'écrit, sens ici, fonction, racine (ou ""), ce qu'il faut y voir]. */
export type MotAnalyse = [ar: string, fr: string, role: Role, racine: string, note: string];
export type PhraseExpliquee = { ar: string; fr: string; remarque: string; mots: MotAnalyse[] };
export type TexteExplique = { id: string; niveau: string; titre: string; titreFr: string; phrases: PhraseExpliquee[]; questions: Exercice[] };
export type FicheTexte = { id: string; niveau: string; titre: string; titreFr: string; phrases: number };
