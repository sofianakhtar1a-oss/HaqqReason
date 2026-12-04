"use client";

import { Mic, Pause, Play, Square, Timer } from "lucide-react";
import { useEffect, useState } from "react";
import { RECITATEURS } from "@/lib/langues/arabe/coran/recitation";
import { useFluidite, useMiroir, type useRecitation } from "./coran-client";

/*
 * Les outils de lecture du Coran, communs aux paliers et au lecteur de pages : le récitateur, le
 * chronomètre de fluidité, le miroir, les chiffres et la fin de verset du muṣḥaf.
 */

/** Les chiffres arabes du muṣḥaf (١٢٣). */
export const chiffresArabes = (n: number) => String(n).replace(/\d/g, (c) => "٠١٢٣٤٥٦٧٨٩"[Number(c)]);
/** La fin d'un verset, comme dans le muṣḥaf : ﴿١٢﴾. */
export const finDeVerset = (v: number) => ` ﴿${chiffresArabes(v)}﴾`;

/* ---------- Les outils : récitateur, chronomètre, miroir ---------- */

export function BoutonRecitateur({ refs, libelle = "Écouter le récitateur", recitation }: { refs: { s: number; v: number }[]; libelle?: string; recitation: ReturnType<typeof useRecitation> }) {
  const enCours = recitation.joue !== null;
  return (
    <button type="button" className="bouton" onClick={() => (enCours ? recitation.arreter() : recitation.jouer(refs))} aria-pressed={enCours}>
      {enCours ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
      {enCours ? "Arrêter" : libelle}
    </button>
  );
}

export function ChoixRecitateur({ recitation }: { recitation: ReturnType<typeof useRecitation> }) {
  return (
    <label className="ar-recitateur">
      <span>Récitateur</span>
      <select value={recitation.recitateur} onChange={(e) => recitation.choisirRecitateur(e.target.value as (typeof RECITATEURS)[number]["id"])}>
        {RECITATEURS.map((r) => (
          <option key={r.id} value={r.id}>
            {r.nom}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Le chronomètre de fluidité : « je commence », « j'ai fini », et les mots lus par minute. */
export function Chrono({ mots, cle }: { mots: number; cle: string }) {
  const { records, noter } = useFluidite();
  const [debut, setDebut] = useState<number | null>(null);
  const [maintenant, setMaintenant] = useState(0);
  const [resultat, setResultat] = useState<{ parMinute: number; record: boolean; secondes: number } | null>(null);
  useEffect(() => {
    if (debut === null) return;
    const t = window.setInterval(() => setMaintenant(Date.now()), 500);
    return () => window.clearInterval(t);
  }, [debut]);
  const record = records[cle]?.meilleur;
  if (debut !== null)
    return (
      <div className="ar-chrono" role="group" aria-label="Chronomètre">
        <span className="ar-chrono-temps" aria-live="off">
          {Math.max(0, Math.floor((maintenant - debut) / 1000))} s
        </span>
        <button
          type="button"
          className="bouton bouton-principal"
          onClick={() => {
            const secondes = Math.max(1, (Date.now() - debut) / 1000);
            setResultat({ ...noter(cle, mots, secondes), secondes: Math.round(secondes) });
            setDebut(null);
          }}
        >
          <Square className="size-4" aria-hidden="true" />
          J&apos;ai fini
        </button>
      </div>
    );
  return (
    <div className="ar-chrono" role="group" aria-label="Chronomètre">
      <button
        type="button"
        className="bouton"
        onClick={() => {
          setResultat(null);
          setDebut(Date.now());
          setMaintenant(Date.now());
        }}
      >
        <Timer className="size-4" aria-hidden="true" />
        Me chronométrer
      </button>
      {resultat ? (
        <span className="ar-chrono-resultat" role="status">
          {resultat.parMinute} mots par minute ({resultat.secondes} s){resultat.record ? " : nouveau record !" : ""}
        </span>
      ) : record ? (
        <span className="ar-chrono-resultat">Record : {record} mots par minute</span>
      ) : null}
    </div>
  );
}

/** Le miroir : s'enregistrer en lisant, puis se réécouter (et comparer avec le récitateur). */
export function Miroir() {
  const m = useMiroir();
  return (
    <div className="ar-miroir" role="group" aria-label="Le miroir : s'enregistrer">
      {m.etat === "enregistre" ? (
        <button type="button" className="bouton bouton-principal" onClick={m.finir}>
          <Square className="size-4" aria-hidden="true" />
          Arrêter l&apos;enregistrement
        </button>
      ) : (
        <button type="button" className="bouton" onClick={() => void m.commencer()}>
          <Mic className="size-4" aria-hidden="true" />
          {m.etat === "fini" ? "Recommencer l'enregistrement" : "M'enregistrer"}
        </button>
      )}
      {m.etat === "enregistre" && (
        <span className="ar-miroir-rec" role="status">
          Enregistrement… lis à voix haute.
        </span>
      )}
      {m.url && (
        <>
          <audio className="ar-miroir-son" controls src={m.url}>
            <track kind="captions" />
          </audio>
          <button type="button" className="ar-lien" onClick={m.effacer}>
            Effacer
          </button>
        </>
      )}
      {m.etat === "refuse" && <span className="ar-miroir-note">Le micro est refusé : autorise-le dans les réglages du navigateur pour te réécouter.</span>}
      {m.etat === "indisponible" && <span className="ar-miroir-note">Ce navigateur ne sait pas enregistrer ici.</span>}
    </div>
  );
}
