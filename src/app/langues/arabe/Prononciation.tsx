"use client";

import { Eye, Gauge, Tags, Volume2 } from "lucide-react";
import { useMemo, useState } from "react";
import { type IdLettre, type IdSifa, type Lettre, MAKHARIJ, SIFAT } from "@/lib/langues/arabe/alphabet";
import { type Geste, GESTES, RELACHE } from "@/lib/langues/arabe/articulation";
import { syllabeLettre } from "@/lib/langues/arabe/sons/a-enregistrer";
import { Bouche, useSonEtGeste, VueDessus } from "./Bouche";
import { SansVoixArabe } from "./outils";

/*
 * « Comment la prononcer » : la bouche en coupe qui fait le geste, les étapes en clair, l'endroit
 * d'où sort la lettre (makhraj) et ses caractéristiques (ṣifāt), chacune expliquée d'un toucher.
 */

const VOYELLES: { cle: keyof typeof RELACHE; nom: string; signe: string }[] = [
  { cle: "a", nom: "avec fatha", signe: "َ" },
  { cle: "i", nom: "avec kasra", signe: "ِ" },
  { cle: "u", nom: "avec damma", signe: "ُ" },
];

/**
 * Ce que dit la voix pour une lettre : la lettre et sa voyelle (بَ، بِ، بُ). L'alif ne se prononce pas
 * seul (il allonge la voyelle d'avant) : on dit son nom, et rien d'autre (jamais « آ », qui ajoute une hamza).
 */
export function syllabe(l: Pick<Lettre, "id" | "lettre">, voyelle: keyof typeof RELACHE | null): string {
  // Une seule définition, partagée avec le studio d'enregistrement (même texte, même son enregistré).
  return syllabeLettre(l, voyelle);
}

export function description(l: Lettre, geste: Geste): string {
  const m = MAKHARIJ.find((x) => x.id === l.makhraj);
  const voix = geste.pose.glotte === "vibre" ? "la gorge vibre" : geste.pose.glotte === "fermee" ? "la gorge se ferme net" : "la gorge ne vibre pas";
  return `Coupe de la bouche, vue de profil, pour la lettre ${l.nomLatin} : ${m?.ou ?? ""} ${voix}.`;
}

export function Prononciation({ lettre }: { lettre: Lettre }) {
  const geste = GESTES[lettre.id as IdLettre];
  // La voix et le geste partent ensemble : la bouche se place, puis se relâche quand la voix sonne.
  const { jouer, son, prononcer } = useSonEtGeste();
  const [lent, setLent] = useState(false);
  const [noms, setNoms] = useState(false);
  const [relache, setRelache] = useState<keyof typeof RELACHE>("a");
  const [sifa, setSifa] = useState<IdSifa | null>(null);
  const makhraj = MAKHARIJ.find((m) => m.id === lettre.makhraj);
  const voyelle = geste.mode === "voyelle" || geste.mode === "glisse";
  const titre = useMemo(() => description(lettre, geste), [lettre, geste]);

  return (
    <div className="ar-prononciation">
      <div className="ar-planche">
        <Bouche geste={geste} relache={voyelle ? null : relache} jouer={jouer} son={son} lent={lent} noms={noms} titre={titre} />
        {geste.dessus && (
          <div className="ar-dessus">
            <VueDessus type={geste.dessus} />
            <p>{geste.dessus === "cotes" ? "Vue de dessus : la pointe touche la gencive, l'air passe par les deux côtés." : "Vue de dessus : un bord de la langue s'appuie le long des molaires du haut."}</p>
          </div>
        )}
      </div>

      <div className="ar-commandes" role="group" aria-label="Commandes de l'animation">
        <button type="button" className="bouton bouton-principal" onClick={() => prononcer(syllabe(lettre, voyelle ? null : relache), lent)}>
          <Volume2 className="size-5" aria-hidden="true" />
          Écouter et voir
        </button>
        <button type="button" className="ar-bascule" aria-pressed={lent} onClick={() => setLent((v) => !v)}>
          <Gauge className="size-4" aria-hidden="true" />
          Lentement
        </button>
        <button type="button" className="ar-bascule" aria-pressed={noms} onClick={() => setNoms((v) => !v)}>
          <Tags className="size-4" aria-hidden="true" />
          Noms des parties
        </button>
      </div>
      <SansVoixArabe />
      {!voyelle && (
        <div className="ar-voyelles" role="radiogroup" aria-label="La voyelle qui suit">
          {VOYELLES.map((v) => (
            <button
              key={v.cle}
              type="button"
              role="radio"
              aria-checked={relache === v.cle}
              className="ar-voyelle"
              onClick={() => {
                setRelache(v.cle);
                prononcer(syllabe(lettre, v.cle), lent);
              }}
            >
              <span lang="ar" className="ar-glyphe-petit">
                {lettre.lettre}
                {v.signe}
              </span>
              <span>{v.nom}</span>
            </button>
          ))}
        </div>
      )}

      <ol className="ar-etapes">
        {lettre.geste.map((e, i) => (
          <li key={i}>{e}</li>
        ))}
      </ol>

      {makhraj && (
        <div className="ar-makhraj">
          <Eye className="size-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">
              {makhraj.nom}{" "}
              <span lang="ar" dir="rtl">
                ({makhraj.nomAr})
              </span>
            </p>
            <p className="text-sm text-encre-douce">{makhraj.ou}</p>
          </div>
        </div>
      )}

      <div className="ar-sifat">
        <p className="ar-sifat-titre">Ses caractéristiques (ṣifāt)</p>
        <ul>
          {lettre.sifat.map((id) => (
            <li key={id}>
              <button type="button" className="ar-sifa" aria-pressed={sifa === id} onClick={() => setSifa((x) => (x === id ? null : id))}>
                {SIFAT[id].nom}
                <span lang="ar" dir="rtl">
                  {SIFAT[id].nomAr}
                </span>
              </button>
            </li>
          ))}
        </ul>
        {sifa && (
          <p className="ar-sifa-sens" role="status">
            {SIFAT[sifa].sens}
          </p>
        )}
      </div>
    </div>
  );
}
