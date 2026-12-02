"use client";

import { Volume2 } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { parler, voixDisponible, voixPour } from "@/lib/langues/voix";

/* Petites pièces communes de la maison de l'arabe : écouter, colorer une lettre dans un mot. */

const sAbonner = (rappel: () => void) => {
  if (!voixDisponible()) return () => undefined;
  window.speechSynthesis.addEventListener?.("voiceschanged", rappel);
  return () => window.speechSynthesis.removeEventListener?.("voiceschanged", rappel);
};

/** Y a-t-il une voix arabe sur l'appareil ? (la liste des voix arrive parfois après le chargement) */
export function useVoixArabe(): boolean {
  return useSyncExternalStore(
    sAbonner,
    () => voixPour("ar"),
    () => true,
  );
}

/** Le bouton « écouter » d'un texte arabe (lu lentement). */
export function Ecouter({ texte, libelle, petit = false, lent = false }: { texte: string; libelle?: string; petit?: boolean; lent?: boolean }) {
  const [joue, setJoue] = useState(false);
  return (
    <button
      type="button"
      className="ar-ecouter"
      data-petit={petit || undefined}
      data-joue={joue || undefined}
      aria-label={libelle ? `Écouter : ${libelle}` : `Écouter ${texte}`}
      onClick={() => {
        setJoue(true);
        void parler(texte, lent ? 0.6 : 0.8, "ar").finally(() => setJoue(false));
      }}
    >
      <Volume2 className={petit ? "size-4" : "size-5"} aria-hidden="true" />
      {libelle && <span>{libelle}</span>}
    </button>
  );
}

/** Le message quand l'appareil n'a pas de voix arabe : comment l'installer. */
export function SansVoixArabe() {
  const voix = useVoixArabe();
  if (voix) return null;
  return (
    <details className="ar-sans-voix">
      <summary>Ton appareil n&apos;a pas encore de voix arabe : les boutons d&apos;écoute resteront muets. Comment l&apos;ajouter ?</summary>
      <ul>
        <li>
          <strong>Android</strong> : Paramètres › Accessibilité (ou Gestion globale) › Synthèse vocale › moteur Google › Installer les données vocales › Arabe.
        </li>
        <li>
          <strong>iPhone, iPad</strong> : Réglages › Accessibilité › Contenu énoncé › Voix › Arabe, puis télécharge une voix (Majed ou Laila).
        </li>
        <li>
          <strong>Windows</strong> : Paramètres › Heure et langue › Langue › Ajouter l&apos;arabe (avec la synthèse vocale) ; ou ouvre le site dans Edge, qui a des voix arabes en ligne.
        </li>
        <li>
          <strong>Mac</strong> : Réglages système › Accessibilité › Contenu énoncé › Voix du système › Gérer les voix › Arabe.
        </li>
      </ul>
      <p>Puis recharge la page.</p>
    </details>
  );
}

const HARAKA = /[\u064B-\u065F\u0670]/;
const HAMZAS = new Set([..."ءأإؤئآ"]);

/** Un mot arabe dont les occurrences d'une lettre (avec leurs harakat) sont colorées. */
export function MotColore({ mot, lettre }: { mot: string; lettre: string }) {
  const morceaux: { texte: string; marque: boolean }[] = [];
  const cible = (c: string) => (lettre === "ء" ? HAMZAS.has(c) : c === lettre || (lettre === "ا" && c === "ا"));
  for (const c of mot) {
    const dernier = morceaux[morceaux.length - 1];
    if (HARAKA.test(c) && dernier) {
      dernier.texte += c;
      continue;
    }
    const marque = cible(c);
    if (dernier && dernier.marque === marque) dernier.texte += c;
    else morceaux.push({ texte: c, marque });
  }
  return (
    <span className="ar-mot" lang="ar" dir="rtl">
      {morceaux.map((m, i) =>
        m.marque ? (
          <span key={i} className="ar-marque">
            {m.texte}
          </span>
        ) : (
          <span key={i}>{m.texte}</span>
        ),
      )}
    </span>
  );
}
