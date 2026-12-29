import type { Metadata } from "next";
import { EnTete } from "@/components/EnTete";
import { FilAriane } from "@/components/FilAriane";
import { IndexSujets } from "@/components/recherche/IndexSujets";
import { indexModule } from "@/lib/entrees-donnees";

export const metadata: Metadata = { title: "Tous les sujets de A à Z" };

export default async function PageSujets() {
  const { sujets, articles } = await indexModule("preuves");
  return (
    <>
      <EnTete />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-16 pt-4 sm:px-8">
        <FilAriane
          etapes={[
            { href: "/explorer", libelle: "La bibliothèque" },
            { href: "/explorer/sujets", libelle: "Tous les sujets" },
          ]}
        />
        <h1 className="mt-6 text-4xl font-extrabold md:text-5xl">Tous les sujets de A à Z</h1>
        <p className="mt-3 max-w-[60ch] text-lg text-encre-douce">Tape quelques lettres pour filtrer, ou descends jusqu&apos;à la lettre voulue.</p>
        <IndexSujets sujets={sujets} articles={articles} />
      </main>
    </>
  );
}
