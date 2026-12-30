import type { Metadata } from "next";
import { Suspense } from "react";
import { PorteEspace } from "@/components/PorteEspace";
import { ChampRecherche } from "@/components/recherche/ChampRecherche";
import { PourCommencer } from "@/components/recherche/PourCommencer";
import { sujetsFrequents } from "@/lib/entrees-donnees";

export const metadata: Metadata = { title: "La bibliothèque" };

/** Le champ s'affiche tout de suite ; ses exemples le rejoignent. */
async function ChercherAvecExemples() {
  return <ChampRecherche exemples={await sujetsFrequents("preuves")} />;
}

export default function Explorer() {
  return (
    <PorteEspace
      espace="preuves"
      titre="La bibliothèque"
      intro="Trois portes, trois démarches. Entre par celle qui correspond à ta question, ou cherche directement un mot."
      avant={
        <Suspense fallback={<ChampRecherche />}>
          <ChercherAvecExemples />
        </Suspense>
      }
      apres={
        <Suspense fallback={null}>
          <PourCommencer espace="preuves" />
        </Suspense>
      }
    />
  );
}
