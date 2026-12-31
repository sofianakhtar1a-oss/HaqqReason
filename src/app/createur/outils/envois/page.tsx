import type { Metadata } from "next";
import { Send, ShieldOff } from "lucide-react";
import { FilAriane } from "@/components/FilAriane";
import { lirePorte } from "@/lib/envois/porte";
import { exigerCreateur } from "@/lib/session";
import { dbAdmin } from "@/lib/supabase";
import { EnTeteCreateur } from "../../_composants/EnTeteCreateur";
import { changerPorte } from "./actions";

export const metadata: Metadata = { title: "Envois directs", robots: { index: false } };

const PERMIS = ["Lire, ajouter et corriger des articles et des catégories", "Ajouter des images, des documents et des traductions", "Publier, remettre en brouillon, mettre à la corbeille"];
const INTERDITS = ["Supprimer définitivement quoi que ce soit", "Toucher à tes mots de passe, à la sécurité ou aux paramètres", "Voir les comptes des lecteurs ou l'offre Premium"];

const date = (iso: string) => new Date(iso).toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Paris" });

export default async function PageEnvois() {
  await exigerCreateur();
  const [porte, { data: journal }] = await Promise.all([
    lirePorte(),
    dbAdmin().from("audit_log").select("id, details, created_at").eq("action", "envoi_direct").order("created_at", { ascending: false }).limit(20),
  ]);
  const envois = (journal ?? []) as { id: number; details: { resume?: string } | null; created_at: string }[];

  return (
    <>
      <EnTeteCreateur />
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 pb-16 pt-4 sm:px-8">
        <FilAriane
          etapes={[
            { href: "/createur", libelle: "Espace créateur" },
            { href: "/createur/outils", libelle: "Outils" },
            { href: "/createur/outils/envois", libelle: "Envois directs" },
          ]}
        />
        <h1 className="mt-6 text-4xl font-extrabold md:text-5xl">Envois directs</h1>
        <p className="mt-3 max-w-[64ch] text-lg text-encre-douce">
          Claude peut ajouter et corriger du contenu sans que tu ouvres le mode créateur. Ses envois passent par ton dépôt GitHub, chiffrés : toi seul
          et Claude pouvez y écrire.
        </p>

        <section className="verre panneau mt-10" aria-labelledby="titre-porte">
          <div className="flex flex-wrap items-center gap-3">
            {porte.ouverte ? <Send className="size-7 text-succes" aria-hidden="true" /> : <ShieldOff className="size-7 text-or" aria-hidden="true" />}
            <h2 id="titre-porte" className="text-2xl font-bold">
              Envois {porte.ouverte ? "autorisés" : "coupés"}
            </h2>
          </div>
          {porte.depuis && <p className="mt-2 text-encre-douce">Depuis le {date(porte.depuis)}.</p>}
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-bold">Claude peut</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-encre-douce">
                {PERMIS.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold">Claude ne peut pas</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-encre-douce">
                {INTERDITS.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
          <form action={changerPorte} className="mt-6">
            <input type="hidden" name="ouverte" value={porte.ouverte ? "non" : "oui"} />
            <button type="submit" className={porte.ouverte ? "bouton bouton-discret" : "bouton bouton-principal"}>
              {porte.ouverte ? "Couper les envois" : "Autoriser les envois"}
            </button>
          </form>
        </section>

        <section className="mt-10" aria-labelledby="titre-derniers">
          <h2 id="titre-derniers" className="text-2xl font-bold">
            Derniers envois
          </h2>
          {envois.length === 0 ? (
            <p className="mt-3 text-encre-douce">Aucun envoi pour l&apos;instant.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {envois.map((e) => (
                <li key={e.id} className="verre rounded-2xl p-4">
                  <span className="block font-semibold">{e.details?.resume || "Envoi sans description"}</span>
                  <span className="mt-1 block text-sm text-encre-douce">{date(e.created_at)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </>
  );
}
