/*
 * Les langues du Truchement : l'anglais (le premier) et l'arabe.
 * Sans dépendance : sert au serveur comme au navigateur.
 *
 * Le progrès de chaque langue est rangé dans les mêmes magasins de l'appareil (et du compte), mais
 * ce qui appartient à l'arabe porte le préfixe « ar: » (cartes, mots du dictionnaire, jours du journal).
 * Ce qui n'en porte pas appartient à l'anglais : rien ne change pour ce qui existait déjà.
 */

export type CodeLangue = "en" | "ar";

export type ConfigLangue = {
  code: CodeLangue;
  /** « Anglais », « Arabe ». */
  nom: string;
  /** « l'anglais », « l'arabe ». */
  article: string;
  /** Le nom de la langue dans la langue elle-même. */
  nomOriginal: string;
  adresse: string;
  dir: "ltr" | "rtl";
  /** Début du code de langue des voix du navigateur (« en », « ar »). */
  voix: string;
  /** Préfixe des identifiants rangés sur l'appareil. */
  prefixe: string;
};

export const LANGUES: Record<CodeLangue, ConfigLangue> = {
  en: { code: "en", nom: "Anglais", article: "l'anglais", nomOriginal: "English", adresse: "/langues/anglais", dir: "ltr", voix: "en", prefixe: "" },
  ar: { code: "ar", nom: "Arabe", article: "l'arabe", nomOriginal: "العَرَبِيَّة", adresse: "/langues/arabe", dir: "rtl", voix: "ar", prefixe: "ar:" },
};

/** La langue d'un identifiant rangé (carte, mot, jour du journal). */
export const langueDeId = (id: string): CodeLangue => (id.startsWith("ar:") ? "ar" : "en");

/** Lettres arabes (y compris les formes de présentation). */
export const LETTRES_ARABES = /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/;
export const contientArabe = (s: string) => LETTRES_ARABES.test(s);
