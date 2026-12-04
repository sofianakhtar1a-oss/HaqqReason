import type { Metadata } from "next";
import { FilAriane } from "@/components/FilAriane";
import { basePublique, lireRegistre } from "@/lib/langues/arabe/sons/serveur";
import { exigerCreateur } from "@/lib/session";
import { EnTeteCreateur } from "../_composants/EnTeteCreateur";
import { Studio, type Comptes, type SonStudio } from "./Studio";

export const metadata: Metadata = { title: "Les vrais sons de l'arabe", robots: { index: false } };

/*
 * Le studio des vrais sons : enregistrer l'alphabet au micro (chaque prise réécoutée avant d'être
 * gardée), valider ou refuser les sons en attente, suivre le compte des sons validés.
 * Un son validé remplace aussitôt la voix du téléphone dans toute la partie arabe.
 */
export default async function SonsArabe() {
  await exigerCreateur();
  const registre = await lireRegistre();
  // Seuls les sons enregistrés partent avec la page (l'alphabet) ; les sons générés, bien plus
  // nombreux, se lisent par pages dans la file de validation.
  const sons: Record<string, SonStudio> = {};
  const comptes: Comptes = { valide: 0, "a-valider": 0, refuse: 0 };
  for (const [cle, x] of Object.entries(registre.sons)) {
    comptes[x.s]++;
    if (x.o !== "generation") sons[cle] = { t: x.t, c: x.c, s: x.s, o: x.o, n: x.n, m: x.m, q: x.q };
  }
  return (
    <>
      <EnTeteCreateur />
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 pb-16 pt-4 sm:px-8">
        <FilAriane etapes={[{ href: "/createur", libelle: "Espace créateur" }, { href: "/createur/sons-arabe", libelle: "Les vrais sons de l'arabe" }]} />
        <h1 className="mt-6 text-4xl font-extrabold md:text-5xl">Les vrais sons de l&apos;arabe</h1>
        <p className="mt-4 max-w-3xl text-lg text-encre-douce">
          La voix du téléphone se trompe parfois. Chaque son enregistré ici, réécouté puis gardé, la remplace aussitôt pour tous les élèves.
          Enregistre dans une pièce calme, le téléphone à une main de la bouche, et dis chaque son comme à un élève : net, à vitesse posée.
        </p>
        <Studio sonsInitiaux={sons} base={basePublique()} comptesInitiaux={comptes} />
      </main>
    </>
  );
}
