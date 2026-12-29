import type { Metadata } from "next";
import { PorteEspace } from "@/components/PorteEspace";
import { ChampRecherche } from "@/components/recherche/ChampRecherche";
import { PourCommencer } from "@/components/recherche/PourCommencer";
import { sujetsFrequents } from "@/lib/entrees-donnees";

export const metadata: Metadata = { title: "La bibliothèque" };

export default async function Explorer() {
  const exemples = await sujetsFrequents("preuves");
  return (
    <PorteEspace
      espace="preuves"
      titre="La bibliothèque"
      intro="Trois portes, trois démarches. Entre par celle qui correspond à ta question, ou cherche directement un mot."
      avant={<ChampRecherche exemples={exemples} />}
      apres={<PourCommencer espace="preuves" />}
    />
  );
}
