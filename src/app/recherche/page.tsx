import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { EnTete } from "@/components/EnTete";
import { donneesFiltres, lireCriteres, rechercher, type Criteres } from "@/lib/recherche";
import { sessionCreateurVisible } from "@/lib/session";
import { RechercheAvancee } from "./RechercheAvancee";
import { RechercheEnCours } from "./RechercheEnCours";

export const metadata: Metadata = { title: "Recherche" };

/*
 * La page part tout de suite, avec la question posée ; les résultats arrivent dès qu'ils sont comptés.
 * La toute première recherche lit les textes de toute la bibliothèque : sans cela, l'écran restait vide plusieurs secondes.
 */
export default async function PageRecherche({ searchParams }: PageProps<"/recherche">) {
  const sp = await searchParams;
  const parametres = new URLSearchParams();
  for (const [cle, valeur] of Object.entries(sp)) if (typeof valeur === "string") parametres.set(cle, valeur);
  const criteres = lireCriteres(parametres);

  return (
    <>
      <EnTete />
      <main className="mx-auto w-full max-w-7xl flex-1 px-5 pb-16 pt-4 sm:px-8">
        <h1 className="text-4xl font-extrabold md:text-5xl">Recherche</h1>
        <p className="mt-2 text-encre-douce">
          Un livre, un auteur, une page en image ?{" "}
          <Link href="/explorer/sources" className="font-semibold text-encre underline underline-offset-4">
            Sources académiques de A à Z
          </Link>
        </p>
        <Suspense fallback={<RechercheEnCours q={criteres.q} />}>
          <Resultats criteres={criteres} />
        </Suspense>
      </main>
    </>
  );
}

async function Resultats({ criteres }: { criteres: Criteres }) {
  const createur = (await sessionCreateurVisible()) !== null;
  const [premiers, filtres] = await Promise.all([rechercher(criteres), donneesFiltres(createur)]);
  return <RechercheAvancee criteres={criteres} premiers={premiers} filtres={filtres} />;
}
