"use client";

import { Check } from "lucide-react";

/* Les boutons communs aux exercices : des choix exclusifs, et « Vérifier ». */

export function Boutons({ choix, verrouille }: { choix: { t: string; f: () => void }[]; verrouille: boolean }) {
  return (
    <div className="lf-actions">
      {choix.map((c) => (
        <button key={c.t} type="button" className="lf-bouton" onClick={c.f} disabled={verrouille}>
          {c.t}
        </button>
      ))}
    </div>
  );
}

export function BoutonVerifier({ onClick, desactive }: { onClick: () => void; desactive?: boolean }) {
  return (
    <div className="lf-actions">
      <button type="button" className="lf-bouton est-principal" onClick={onClick} disabled={desactive}>
        <Check size={16} aria-hidden="true" />
        Vérifier
      </button>
    </div>
  );
}
