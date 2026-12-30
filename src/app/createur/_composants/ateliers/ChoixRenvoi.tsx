"use client";

import type { Editor } from "@tiptap/core";
import { Plus } from "lucide-react";
import { useState } from "react";
import { lienSur } from "@/lib/document-schema";
import { accepteRenvoi, ajouterSource, poserRenvoi, sourcesDeLEditeur } from "../editeur/numeros-sources";
import { Modale } from "./Modale";

const VIDE = { auteur: "", ouvrage: "", edition: "", page: "", lien: "" };
const HORS_TEXTE = "Place d'abord le curseur dans une phrase : le numéro se pose dans le texte.";

/**
 * « Renvoi à une source » : choisir la source que prouve la phrase, ou en écrire une nouvelle.
 * Le petit numéro se place à l'endroit du curseur ; la numérotation suit toute seule.
 */
export function ChoixRenvoi({ editor, position, onFermer }: { editor: Editor; position: number; onFermer: () => void }) {
  const [sources] = useState(() => sourcesDeLEditeur(editor.state.doc));
  const [creation, setCreation] = useState(sources.length === 0);
  const [nouvelle, setNouvelle] = useState(VIDE);
  const [erreur, setErreur] = useState("");

  const poser = (pos: number, ici = position) => {
    if (poserRenvoi(editor, ici, pos)) onFermer();
    else setErreur(HORS_TEXTE);
  };

  const creer = (e: React.FormEvent) => {
    e.preventDefault();
    const lien = nouvelle.lien.trim();
    if (lien && !lienSur(lien)) return setErreur("Adresse invalide : elle doit commencer par https://");
    if (!accepteRenvoi(editor.state.doc, position)) return setErreur(HORS_TEXTE);
    const pos = ajouterSource(editor, { ...nouvelle, lien: lien ? (lienSur(lien) ?? "") : "" });
    poser(pos, pos <= position ? position + 1 : position);
  };

  const champ = (cle: keyof typeof VIDE, libelle: string, obligatoire = false) => (
    <div>
      <label htmlFor={`renvoi-${cle}`} className="etiquette text-sm">
        {libelle}
      </label>
      <input id={`renvoi-${cle}`} className="champ !min-h-10 !py-2" value={nouvelle[cle]} required={obligatoire} onChange={(e) => setNouvelle({ ...nouvelle, [cle]: e.target.value })} />
    </div>
  );

  return (
    <Modale titre="Renvoi à une source" onFermer={onFermer} large={false}>
      <div className="space-y-5">
        <p className="aide text-sm">Un petit numéro se place là où est ton curseur. Le lecteur le touche pour voir la source, et la retrouve sous le même numéro en bas de l&apos;article.</p>
        {creation ? (
          <form className="space-y-3" onSubmit={creer}>
            <p className="font-semibold">Nouvelle source</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {champ("auteur", "Auteur", true)}
              {champ("ouvrage", "Ouvrage", true)}
              {champ("edition", "Édition, année")}
              {champ("page", "Page")}
            </div>
            {champ("lien", "Lien (facultatif)")}
            {erreur && <p className="message message-erreur text-sm">{erreur}</p>}
            <div className="flex flex-wrap gap-2">
              <button type="submit" className="bouton bouton-principal">
                Ajouter la source et poser le numéro
              </button>
              {sources.length > 0 && (
                <button type="button" className="bouton bouton-discret" onClick={() => setCreation(false)}>
                  Retour
                </button>
              )}
            </div>
          </form>
        ) : (
          <>
            <ul className="max-h-[22rem] space-y-1.5 overflow-y-auto" aria-label="Sources de l'article">
              {sources.map((s) => (
                <li key={s.pos}>
                  <button type="button" className="choix-source" onClick={() => poser(s.pos)}>
                    <span className="choix-renvoi-numero" aria-hidden="true">
                      {s.numero}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{[s.attrs.auteur, s.attrs.ouvrage].filter(Boolean).join(", ")}</span>
                      <span className="block text-sm text-encre-douce">
                        {[s.attrs.edition, s.attrs.page ? `p. ${s.attrs.page}` : ""].filter(Boolean).join(", ")}
                        {s.appels === 0 ? " Pas encore appelée dans le texte." : ""}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            {erreur && <p className="message message-erreur text-sm">{erreur}</p>}
            <button type="button" className="bouton bouton-discret" onClick={() => setCreation(true)}>
              <Plus className="size-4" aria-hidden="true" />
              Nouvelle source
            </button>
          </>
        )}
      </div>
    </Modale>
  );
}
