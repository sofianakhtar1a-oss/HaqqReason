"use client";

import { ArrowLeft, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import { prechargerSons } from "@/lib/langues/arabe/sons/lecteur";
import { SOURCES_AUDIO } from "@/lib/langues/arabe/sons/sources";
import { Ecouter } from "./outils";

type Ouvrir = (id: string | null) => void;

/*
 * « Les vrais sons » : ce qui parle dans la partie arabe, d'où ça vient, et sous quelle licence.
 * Un son vérifié (enregistré puis validé, ou dit par un récitateur) passe toujours avant la voix
 * du téléphone ; le bouton « écouter » au contour pointillé signale la voix de secours.
 */
export function SonsCredits({ onOuvrir }: { onOuvrir: Ouvrir }) {
  const [valides, setValides] = useState<number | null>(null);
  useEffect(() => {
    let vivant = true;
    void prechargerSons().then((e) => {
      if (vivant) setValides(e?.n ?? 0);
    });
    return () => {
      vivant = false;
    };
  }, []);
  return (
    <section className="ar-sons" aria-labelledby="ar-sons-titre">
      <button type="button" className="hs-retour" onClick={() => onOuvrir(null)}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        <span>L&apos;alphabet</span>
      </button>
      <header className="lg-section-tete">
        <div>
          <h2 id="ar-sons-titre" className="lg-titre">
            Les vrais sons
          </h2>
        </div>
      </header>
      <p className="ar-texte">
        La voix d&apos;un téléphone lit l&apos;arabe sans le savoir : elle peut se tromper sur une lettre ou un mot. Ici, un son vérifié passe toujours avant elle :
        un enregistrement réécouté et validé, ou un récitateur qui dit exactement le mot affiché.
      </p>
      <ul className="ar-sons-reperes">
        <li>
          <Ecouter texte="بَ" libelle="Un bouton plein" petit /> joue un vrai son quand il existe.
        </li>
        <li>
          <span className="ar-sons-pointille" aria-hidden="true" /> Un contour pointillé, après l&apos;écoute : c&apos;était la voix de secours de ton appareil.
        </li>
      </ul>
      <p className="ar-texte">
        {valides === null ? "…" : valides === 0 ? "Les premiers enregistrements de l'alphabet arrivent bientôt." : `${valides.toLocaleString("fr-FR")} son${valides > 1 ? "s" : ""} enregistré${valides > 1 ? "s" : ""} et validé${valides > 1 ? "s" : ""} à ce jour, sans compter les mots du Coran dits par al-Ḥuṣarī.`}
      </p>
      <h3 className="lg-sous-titre">D&apos;où viennent les sons</h3>
      <ul className="ar-sons-sources">
        {SOURCES_AUDIO.map((s) => (
          <li key={s.id} className="ar-sons-source">
            <h4>{s.nom}</h4>
            <p>{s.sert}</p>
            <dl>
              <dt>Qui</dt>
              <dd>{s.auteur}</dd>
              <dt>Licence</dt>
              <dd>
                {s.lienLicence ? (
                  <a href={s.lienLicence} target="_blank" rel="noopener noreferrer">
                    {s.licence}
                  </a>
                ) : (
                  s.licence
                )}
              </dd>
              <dt>Usage</dt>
              <dd>{s.usage}</dd>
            </dl>
            {s.lien.startsWith("http") && (
              <a className="ar-lien" href={s.lien} target="_blank" rel="noopener noreferrer">
                {s.lien.replace(/^https?:\/\//, "")}
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
