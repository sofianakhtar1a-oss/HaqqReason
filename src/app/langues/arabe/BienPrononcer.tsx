"use client";

import { AlertTriangle, Lightbulb, Volume2 } from "lucide-react";
import type { Lettre } from "@/lib/langues/arabe/alphabet";
import { BIEN_PRONONCER, POIDS } from "@/lib/langues/arabe/prononcer";
import { parler } from "@/lib/langues/voix";
import { syllabe } from "./Prononciation";
import { TexteMixte } from "./Tajwid";

/*
 * « Prononcer juste » : sous la bouche en coupe de chaque lettre, son poids (légère, lourde), son son
 * seul (la lettre sans voyelle après une hamza, أَقْ, comme l'enseignent les maîtres du tajwīd), la
 * lettre avec chaque voyelle, les erreurs que font les francophones et une astuce pour trouver le son.
 */

const VOYELLES = [
  { cle: "a", signe: "َ", nom: "Avec fatha" },
  { cle: "i", signe: "ِ", nom: "Avec kasra" },
  { cle: "u", signe: "ُ", nom: "Avec damma" },
] as const;

const ecouter = (texte: string) => void parler(texte, 0.75, "ar", { lecture: "complet" });

export function BienPrononcer({ lettre }: { lettre: Lettre }) {
  const p = BIEN_PRONONCER[lettre.id];
  if (!p) return null;
  const forme = (v: (typeof VOYELLES)[number]) => (lettre.id === "hamza" ? syllabe(lettre, v.cle) : `${lettre.lettre}${v.signe}`);
  return (
    <div className="ar-juste" data-poids={p.poids}>
      <h4 className="ar-juste-titre">Prononcer juste</h4>
      <p className="ar-juste-poids">
        <strong>{POIDS[p.poids].nom}</strong> : {POIDS[p.poids].sens}
      </p>

      {p.sonSeul && (
        <div className="ar-juste-seul">
          <button type="button" className="ar-juste-bouton" onClick={() => ecouter(p.sonSeul!)} aria-label={`Écouter le son seul : ${p.sonSeulDit ?? ""}`}>
            <Volume2 className="size-4" aria-hidden="true" />
            <span lang="ar" dir="rtl">
              {p.sonSeul}
            </span>
          </button>
          <p>
            <strong>Le son seul</strong> : {p.sonSeulDit} Pour entendre une lettre telle qu&apos;elle est, les maîtres du tajwīd la font dire sans voyelle, après une hamza : c&apos;est là qu&apos;on sent d&apos;où elle sort.
          </p>
        </div>
      )}

      {p.voyelles && (
        <ul className="ar-juste-voyelles" aria-label="La lettre avec chaque voyelle">
          {VOYELLES.map((v) => (
            <li key={v.cle}>
              <button type="button" className="ar-juste-bouton" onClick={() => ecouter(forme(v))} aria-label={`Écouter : ${p.voyelles![v.cle]}`}>
                <Volume2 className="size-4" aria-hidden="true" />
                <span lang="ar" dir="rtl" className="ar-juste-syllabe">
                  {forme(v)}
                </span>
              </button>
              <span>
                <strong>{v.nom}</strong> : {p.voyelles![v.cle]}
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className="ar-juste-erreurs">
        <p className="ar-juste-sous-titre">
          <AlertTriangle className="size-4" aria-hidden="true" />
          Les erreurs à éviter
        </p>
        <ul>
          {p.erreurs.map((e) => (
            <li key={e}>
              <TexteMixte texte={e} />
            </li>
          ))}
        </ul>
      </div>

      <p className="ar-juste-astuce">
        <Lightbulb className="size-5 shrink-0" aria-hidden="true" />
        <span>
          <strong>L&apos;astuce</strong> : <TexteMixte texte={p.astuce} />
        </span>
      </p>
    </div>
  );
}
