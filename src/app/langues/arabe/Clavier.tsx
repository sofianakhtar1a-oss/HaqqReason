"use client";

import { Delete, Keyboard, Space } from "lucide-react";
import { type RefObject, useSyncExternalStore } from "react";

/*
 * Le clavier arabe à l'écran, pour écrire sans clavier arabe installé : les lettres dans l'ordre de
 * l'alphabet, les formes de la hamza et les lettres finales, les harakat, l'espace, l'effacement.
 * Ouvert, il remplace le clavier du téléphone (le champ ne l'appelle plus) ; fermé, on tape au
 * clavier habituel. Le choix est gardé sur l'appareil.
 */

const CLE = "truchement:clavier-arabe";
const abonnes = new Set<() => void>();
const lireOuvert = () => {
  try {
    return localStorage.getItem(CLE) !== "0";
  } catch {
    return true;
  }
};
const abonner = (f: () => void) => {
  abonnes.add(f);
  return () => abonnes.delete(f);
};

/** Le clavier à l'écran est-il ouvert ? (ouvert par défaut : la plupart des élèves n'ont pas de clavier arabe) */
export function useClavierOuvert(): [boolean, (v: boolean) => void] {
  const ouvert = useSyncExternalStore(abonner, lireOuvert, () => false);
  const changer = (v: boolean) => {
    try {
      localStorage.setItem(CLE, v ? "1" : "0");
    } catch {
      // stockage indisponible : le choix vaut pour la page
    }
    abonnes.forEach((f) => f());
  };
  return [ouvert, changer];
}

const RANGEES: string[][] = [
  ["ا", "ب", "ت", "ث", "ج", "ح", "خ"],
  ["د", "ذ", "ر", "ز", "س", "ش", "ص"],
  ["ض", "ط", "ظ", "ع", "غ", "ف", "ق"],
  ["ك", "ل", "م", "ن", "ه", "و", "ي"],
  ["ء", "أ", "إ", "آ", "ؤ", "ئ", "ة", "ى"],
];
/** Les harakat, montrées sur un rond pointillé. */
const SIGNES: { c: string; nom: string }[] = [
  { c: "َ", nom: "fatha" },
  { c: "ِ", nom: "kasra" },
  { c: "ُ", nom: "damma" },
  { c: "ْ", nom: "soukoun" },
  { c: "ّ", nom: "chadda" },
  { c: "ً", nom: "tanwin an" },
  { c: "ٍ", nom: "tanwin in" },
  { c: "ٌ", nom: "tanwin oun" },
];

type Champ = HTMLInputElement | HTMLTextAreaElement;

/** Écrit dans le champ, à la place du curseur, et garde le curseur juste après. */
function ecrire(champ: Champ | null, valeur: string, onValeur: (v: string) => void, texte: string | null) {
  const debut = champ?.selectionStart ?? valeur.length;
  const fin = champ?.selectionEnd ?? valeur.length;
  let nouvelle: string;
  let curseur: number;
  if (texte === null) {
    // Effacer : la sélection, sinon le caractère avant le curseur.
    if (debut !== fin) {
      nouvelle = valeur.slice(0, debut) + valeur.slice(fin);
      curseur = debut;
    } else if (debut > 0) {
      const avant = [...valeur.slice(0, debut)];
      avant.pop();
      nouvelle = avant.join("") + valeur.slice(fin);
      curseur = avant.join("").length;
    } else return;
  } else {
    nouvelle = valeur.slice(0, debut) + texte + valeur.slice(fin);
    curseur = debut + texte.length;
  }
  onValeur(nouvelle);
  requestAnimationFrame(() => {
    if (!champ) return;
    champ.setSelectionRange(curseur, curseur);
  });
}

export function ClavierArabe({ champ, valeur, onValeur, desactive = false }: { champ: RefObject<Champ | null>; valeur: string; onValeur: (v: string) => void; desactive?: boolean }) {
  const [ouvert, setOuvert] = useClavierOuvert();
  // Une touche n'enlève pas le curseur du champ (et n'appelle pas le clavier du téléphone).
  const garder = (e: React.PointerEvent | React.MouseEvent) => e.preventDefault();
  const touche = (texte: string | null) => ecrire(champ.current, valeur, onValeur, texte);
  return (
    <div className="ar-clavier" data-ouvert={ouvert || undefined}>
      <button type="button" className="ar-clavier-bascule" aria-expanded={ouvert} onClick={() => setOuvert(!ouvert)}>
        <Keyboard className="size-4" aria-hidden="true" />
        {ouvert ? "Fermer le clavier arabe" : "Clavier arabe à l'écran"}
      </button>
      {ouvert && (
        <div className="ar-clavier-touches" role="group" aria-label="Clavier arabe" onPointerDown={garder} onMouseDown={garder}>
          {RANGEES.map((r, i) => (
            <div key={i} className="ar-clavier-rangee" dir="rtl">
              {r.map((c) => (
                <button key={c} type="button" lang="ar" disabled={desactive} onClick={() => touche(c)}>
                  {c}
                </button>
              ))}
            </div>
          ))}
          <div className="ar-clavier-rangee ar-clavier-signes" dir="rtl">
            {SIGNES.map((s) => (
              <button key={s.c} type="button" lang="ar" aria-label={s.nom} title={s.nom} disabled={desactive} onClick={() => touche(s.c)}>
                {`◌${s.c}`}
              </button>
            ))}
          </div>
          <div className="ar-clavier-rangee ar-clavier-bas">
            <button type="button" lang="ar" disabled={desactive} onClick={() => touche("،")} aria-label="Virgule">
              ،
            </button>
            <button type="button" className="ar-clavier-espace" disabled={desactive} onClick={() => touche(" ")} aria-label="Espace">
              <Space className="size-5" aria-hidden="true" />
            </button>
            <button type="button" lang="ar" disabled={desactive} onClick={() => touche("؟")} aria-label="Point d'interrogation">
              ؟
            </button>
            <button type="button" className="ar-clavier-effacer" disabled={desactive} onClick={() => touche(null)} aria-label="Effacer">
              <Delete className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
