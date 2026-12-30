"use client";

import { Languages } from "lucide-react";
import { useState } from "react";
import { lireFichierTraductions, LOT_TRADUCTIONS, type BilanTraductions, type LigneTraduction } from "@/lib/traduction";
import { enregistrerTraductions, terminerTraductions } from "./traductions-actions";

type Phase = "attente" | "envoi" | "fini";
const VIDE: BilanTraductions = { enregistrees: 0, retirees: 0, inconnues: 0 };
const nb = (x: number) => x.toLocaleString("fr-FR");

/** Range la traduction française de chaque image, depuis un ou plusieurs fichiers préparés. L'envoi part dès le choix du fichier. */
export function ImporteurTraductions() {
  const [phase, setPhase] = useState<Phase>("attente");
  const [total, setTotal] = useState(0);
  const [fait, setFait] = useState(0);
  const [bilan, setBilan] = useState<BilanTraductions>(VIDE);
  const [message, setMessage] = useState("");

  async function envoyer(fichiers: FileList | null) {
    if (!fichiers || fichiers.length === 0) return;
    const lignes = new Map<string, LigneTraduction>();
    for (const f of Array.from(fichiers)) {
      const r = lireFichierTraductions(await f.text());
      if (!r.ok) {
        setMessage(`${f.name} : ${r.message}`);
        setPhase("attente");
        return;
      }
      for (const l of r.lignes) lignes.set(l.id, l);
    }
    const toutes = [...lignes.values()];
    let somme = VIDE;
    setMessage("");
    setBilan(VIDE);
    setFait(0);
    setTotal(toutes.length);
    setPhase("envoi");
    try {
      for (let k = 0; k < toutes.length; k += LOT_TRADUCTIONS) {
        const lot = toutes.slice(k, k + LOT_TRADUCTIONS);
        const r = await enregistrerTraductions({ lignes: lot });
        if (!r.ok) {
          setMessage(r.message);
          setPhase("attente");
          return;
        }
        somme = { enregistrees: somme.enregistrees + r.bilan.enregistrees, retirees: somme.retirees + r.bilan.retirees, inconnues: somme.inconnues + r.bilan.inconnues };
        setBilan(somme);
        setFait(k + lot.length);
      }
      await terminerTraductions({ enregistrees: somme.enregistrees });
      setPhase("fini");
    } catch {
      setMessage("La connexion s'est interrompue. Choisis de nouveau le fichier : ce qui est déjà enregistré sera simplement réécrit.");
      setPhase("attente");
    }
  }

  return (
    <section className="verre panneau space-y-5" aria-labelledby="titre-traductions">
      <div className="flex items-start gap-4">
        <Languages className="mt-1 size-7 shrink-0 text-or" strokeWidth={1.5} aria-hidden="true" />
        <div>
          <h2 id="titre-traductions" className="text-2xl font-bold">
            Traductions des images
          </h2>
          <p className="mt-1 text-encre-douce">
            Un fichier .json qui donne le texte français des images des articles. Le lecteur touche l&apos;image, et la traduction s&apos;ouvre dessous. Les images elles-mêmes ne changent pas.
          </p>
        </div>
      </div>
      <label className="block">
        <span className="etiquette">Fichier des traductions</span>
        <input id="fichier-traductions" type="file" multiple accept=".json,application/json" className="champ" disabled={phase === "envoi"} onChange={(e) => void envoyer(e.target.files)} />
      </label>
      {phase !== "attente" && (
        <div role="status" id="bilan-traductions">
          <p>
            {phase === "fini" ? "Terminé" : "Enregistrement en cours"} : {nb(fait)} sur {nb(total)}
          </p>
          <div className="barre-progression mt-3" role="progressbar" aria-valuenow={fait} aria-valuemin={0} aria-valuemax={total}>
            <span style={{ width: `${(fait / Math.max(1, total)) * 100}%` }} />
          </div>
          <p className="mt-3 text-encre-douce">
            Enregistrées : {nb(bilan.enregistrees)}.{bilan.retirees > 0 && ` Retirées : ${nb(bilan.retirees)}.`}
            {bilan.inconnues > 0 && ` Images introuvables sur le site : ${nb(bilan.inconnues)}.`}
          </p>
        </div>
      )}
      {message && <p className="message message-erreur">{message}</p>}
    </section>
  );
}
