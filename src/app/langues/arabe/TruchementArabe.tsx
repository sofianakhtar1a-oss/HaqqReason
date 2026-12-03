"use client";

import { BANDES_AR, THEMES_AR } from "@/lib/langues/arabe/themes/index";
import { LANGUES } from "@/lib/langues/langue";
import { FournisseurLangue, type Langue } from "../contexte";
import { amiri, naskh } from "../polices-arabes";
import { Truchement } from "../Truchement";

/** La maison de l'arabe : le même Truchement, avec la langue, les thèmes et les polices de l'arabe. */
const ARABE: Langue = { ...LANGUES.ar, themes: THEMES_AR, bandes: BANDES_AR, classes: `${naskh.variable} ${amiri.variable}` };

export function TruchementArabe() {
  return (
    <FournisseurLangue langue={ARABE}>
      <Truchement />
    </FournisseurLangue>
  );
}
