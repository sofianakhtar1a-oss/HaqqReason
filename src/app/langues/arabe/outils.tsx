"use client";

import { Check, Volume2 } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { prechargerPour } from "@/lib/langues/arabe/sons/lecteur";
import type { SonJouable } from "@/lib/langues/arabe/sons/registre";
import { type FaconDeLire, parler, retenirVoixArabe, texteArabeDit, voixArabeActuelle, voixArabes, voixDisponible, voixPour } from "@/lib/langues/voix";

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

/**
 * Le bouton « écouter » d'un texte arabe (lu posément, ou lentement). Un mot seul se dit comme on le cite (à la
 * pause), une phrase en entier ; « complet » fait entendre chaque voyelle écrite, tanwīn compris. Avec la
 * translittération montrée à côté, la voix dit exactement ce qu'elle montre (« kitābun », « kitāb »).
 */
export function Ecouter({ texte, libelle, petit = false, lent = false, lecture, translit, son }: { texte: string; libelle?: string; petit?: boolean; lent?: boolean; lecture?: FaconDeLire; translit?: string; son?: SonJouable | null }) {
  const [joue, setJoue] = useState(false);
  // Vrai quand c'est la voix du téléphone qui a parlé (aucun enregistrement vérifié pour ce texte).
  const [synthese, setSynthese] = useState(false);
  // Le vrai son de ce texte se prépare dès que le bouton s'affiche : au toucher, il part sans attendre.
  useEffect(() => {
    if (!son) prechargerPour(texteArabeDit(texte, { lecture, translit }));
  }, [texte, lecture, translit, son]);
  return (
    <button
      type="button"
      className="ar-ecouter"
      data-petit={petit || undefined}
      data-joue={joue || undefined}
      data-synthese={synthese || undefined}
      title={synthese ? "Voix de synthèse du téléphone : ce texte n'a pas encore d'enregistrement vérifié" : undefined}
      aria-label={libelle ? `Écouter : ${libelle}` : `Écouter ${texte}`}
      onClick={() => {
        setJoue(true);
        void parler(texte, lent ? 0.6 : 0.8, "ar", { lecture, translit, son, surSource: (s) => setSynthese(s === "synthese") }).finally(() => setJoue(false));
      }}
    >
      <Volume2 className={petit ? "size-4" : "size-5"} aria-hidden="true" />
      {libelle && <span>{libelle}</span>}
      {synthese && <span className="sr-only"> (voix de synthèse du téléphone)</span>}
    </button>
  );
}

/** Les noms des voix arabes de l'appareil (pour se redessiner quand la liste arrive). */
function useNomsVoixArabes(): string {
  return useSyncExternalStore(
    sAbonner,
    () => voixArabes().map((v) => v.voiceURI).join("|"),
    () => "",
  );
}

/** Des mots pour juger une voix : la kasra et le tanwīn doivent sonner « i » et « in ». */
const ESSAIS_VOIX = [
  { ar: "وَلَدٍ", lu: "waladin" },
  { ar: "بِ", lu: "bi" },
  { ar: "كِتَابٌ", lu: "kitābun" },
  { ar: "فِي الْبَيْتِ", lu: "fī l-bayti" },
  // Le qāf, au fond de la gorge, n'est pas le kāf ; le rāʾ est roulé, jamais le « r » français.
  { ar: "قَلْبٌ", lu: "qalbun (q profond)" },
  { ar: "كَلْبٌ", lu: "kalbun (k)" },
  { ar: "رَبِيعٌ", lu: "rabīʿun (r roulé)" },
];

const nomVoix = (v: SpeechSynthesisVoice | null) => (v ? `${v.name.replace(/\s*\((?:Natural|Neural)\)/i, "").replace(/^Microsoft\s+|^Google\s+/i, "")} (${v.lang})` : "aucune");

/**
 * La voix arabe : l'appareil en a souvent plusieurs, qui ne lisent pas toutes la fuṣḥā aussi bien.
 * On choisit d'abord celle d'Arabie ou du Golfe ; l'élève peut en essayer une autre et la garder.
 */
export function ReglageVoix() {
  const cle = useNomsVoixArabes();
  const [, redessiner] = useState(0);
  const liste = cle ? voixArabes() : [];
  const actuelle = cle ? voixArabeActuelle() : null;
  if (!liste.length) return null;
  return (
    <details className="ar-reglage-voix">
      <summary>
        <Volume2 className="size-4" aria-hidden="true" />
        La voix arabe : <strong>{nomVoix(actuelle)}</strong>
      </summary>
      <p>
        Écoute ces mots : la kasra doit sonner « i » (bi), et le tanwīn « in », « un » (waladin, kitābun). Le qāf de qalbun doit
        sortir du fond de la gorge, bien différent du kāf de kalbun, et le rāʾ doit être roulé. Si une voix dit « waladen », confond
        qalb et kalb ou fait un « r » français, choisis-en une autre ci-dessous : l&apos;appareil s&apos;en souviendra.
      </p>
      <div className="ar-reglage-voix-essais">
        {ESSAIS_VOIX.map((e) => (
          <button key={e.ar} type="button" className="ar-ecouter" data-petit onClick={() => void parler(e.ar, 0.75, "ar", { lecture: "complet" })}>
            <span lang="ar" dir="rtl">
              {e.ar}
            </span>
            <small>{e.lu}</small>
          </button>
        ))}
      </div>
      {liste.length > 1 && (
        <ul className="ar-reglage-voix-liste" role="radiogroup" aria-label="Choisir la voix arabe">
          {liste.map((v) => (
            <li key={v.voiceURI}>
              <button
                type="button"
                role="radio"
                aria-checked={v.voiceURI === actuelle?.voiceURI}
                onClick={() => {
                  retenirVoixArabe(v.voiceURI);
                  redessiner((x) => x + 1);
                  void parler("وَلَدٍ", 0.75, "ar", { lecture: "complet" });
                }}
              >
                {v.voiceURI === actuelle?.voiceURI && <Check className="size-4" aria-hidden="true" />}
                {nomVoix(v)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </details>
  );
}

/** Le message quand l'appareil n'a pas de voix arabe : comment l'installer (sinon, le choix de la voix). */
export function SansVoixArabe() {
  const voix = useVoixArabe();
  if (voix) return <ReglageVoix />;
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
