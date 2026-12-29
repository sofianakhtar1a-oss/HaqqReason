"use client";

import Link from "next/link";
import { LibraryBig } from "lucide-react";
import { useState } from "react";
import { decouperEnLots, lireFonds, type BilanFonds, type Fonds } from "@/lib/fonds";
import { fusionnerArticlesFonds, importerArticlesFonds, importerCategoriesFonds, terminerFonds } from "./fonds-actions";

type Phase = "attente" | "pret" | "import" | "fini";
const VIDE: BilanFonds = { crees: 0, modifies: 0, inchanges: 0, laisses: [], erreurs: [] };

const additionner = (a: BilanFonds, b: BilanFonds): BilanFonds => ({
  crees: a.crees + b.crees,
  modifies: a.modifies + b.modifies,
  inchanges: a.inchanges + b.inchanges,
  laisses: [...a.laisses, ...b.laisses],
  erreurs: [...a.erreurs, ...b.erreurs],
});
const n = (x: number, mot: string) => `${x} ${mot}${x > 1 ? "s" : ""}`;

/** Import d'un fonds préparé : catégories et articles déjà mis en page, sans doublon et sans rien écraser. */
export function ImporteurFonds() {
  const [phase, setPhase] = useState<Phase>("attente");
  const [fonds, setFonds] = useState<Fonds | null>(null);
  const [message, setMessage] = useState("");
  const [publier, setPublier] = useState(true);
  const [fait, setFait] = useState(0);
  const [bilan, setBilan] = useState<BilanFonds>(VIDE);
  const [categories, setCategories] = useState<BilanFonds>(VIDE);
  const [reunis, setReunis] = useState<BilanFonds>(VIDE);
  const [adresses, setAdresses] = useState<Record<string, string>>({});

  async function lire(fichier: File | undefined) {
    if (!fichier) return;
    const r = lireFonds(await fichier.text());
    if (!r.ok) {
      setMessage(r.message);
      setPhase("attente");
      return;
    }
    setFonds(r.fonds);
    setMessage("");
    setBilan(VIDE);
    setCategories(VIDE);
    setReunis(VIDE);
    setAdresses({});
    setPhase("pret");
  }

  async function importer() {
    if (!fonds) return;
    setPhase("import");
    setFait(0);
    setMessage("");
    let total = VIDE;
    try {
      const c = await importerCategoriesFonds({ source: fonds.source, categories: fonds.categories });
      if (!c.ok) {
        setMessage(c.message);
        setPhase("pret");
        return;
      }
      setCategories(c.bilan);
      for (const lot of decouperEnLots(fonds.articles)) {
        const r = await importerArticlesFonds({ source: fonds.source, articles: lot, publier });
        if (!r.ok) {
          setMessage(r.message);
          setPhase("pret");
          return;
        }
        total = additionner(total, r.bilan);
        setBilan(total);
        setFait((x) => x + lot.length);
      }
      if (fonds.fusions.length > 0) {
        const f = await fusionnerArticlesFonds({ source: fonds.source, fusions: fonds.fusions });
        if (!f.ok) {
          setMessage(f.message);
          setPhase("pret");
          return;
        }
        setReunis(f.bilan);
      }
      const fin = await terminerFonds({ source: fonds.source, crees: total.crees, modifies: total.modifies, cles: fonds.articles.map((a) => a.cle) });
      if (fin.ok) setAdresses(fin.adresses);
      setPhase("fini");
    } catch {
      setMessage("La connexion s'est interrompue. Relance : ce qui est déjà importé ne sera pas refait.");
      setPhase("pret");
    }
  }

  const nombre = fonds?.articles.length ?? 0;
  const laisses = [...categories.laisses, ...bilan.laisses, ...reunis.laisses];
  const erreurs = [...categories.erreurs, ...bilan.erreurs, ...reunis.erreurs];
  return (
    <section className="verre panneau space-y-5" aria-labelledby="titre-fonds">
      <div className="flex items-start gap-4">
        <LibraryBig className="mt-1 size-7 shrink-0 text-or" strokeWidth={1.5} aria-hidden="true" />
        <div>
          <h2 id="titre-fonds" className="text-2xl font-bold">
            Fonds préparé
          </h2>
          <p className="mt-1 text-encre-douce">
            Un fichier .json de catégories et d&apos;articles déjà mis en page. Tes propres articles ne sont jamais modifiés, et relancer le même fichier ne crée pas de doublon.
          </p>
        </div>
      </div>
      <label className="block">
        <span className="etiquette">Fichier du fonds</span>
        <input id="fichier-fonds" type="file" accept=".json,application/json" className="champ" disabled={phase === "import"} onChange={(e) => void lire(e.target.files?.[0])} />
      </label>
      {fonds && phase !== "attente" && (
        <>
          <p>
            <strong>{fonds.titre}</strong> : {n(nombre, "article")}, {n(fonds.categories.length, "catégorie")}.
          </p>
          <label className="flex items-start gap-3">
            <input id="publier-fonds" type="checkbox" className="mt-1 size-4" checked={publier} disabled={phase === "import"} onChange={(e) => setPublier(e.target.checked)} />
            <span>
              Publier tout de suite
              <span className="block text-sm text-encre-douce">Décoché : les nouveaux articles restent en brouillon.</span>
            </span>
          </label>
          <button type="button" id="importer-fonds" className="bouton bouton-principal" disabled={phase === "import" || (nombre === 0 && fonds.categories.length === 0)} onClick={() => void importer()}>
            {phase === "import" ? "Import en cours…" : `Importer ${n(nombre, "article")}`}
          </button>
        </>
      )}
      {(phase === "import" || phase === "fini") && (
        <div role="status">
          <p>
            {phase === "fini" ? "Import terminé" : "Import en cours"} : {fait} sur {nombre}
          </p>
          <div className="barre-progression mt-3" role="progressbar" aria-valuenow={fait} aria-valuemin={0} aria-valuemax={nombre}>
            <span style={{ width: `${(fait / Math.max(1, nombre)) * 100}%` }} />
          </div>
        </div>
      )}
      {message && <p className="message message-erreur">{message}</p>}
      {phase === "fini" && (
        <p className="message message-succes" id="bilan-fonds">
          Articles : {bilan.crees} créés, {bilan.modifies} mis à jour, {bilan.inchanges} inchangés. Catégories : {categories.crees} créées, {categories.modifies} mises à jour.
          {reunis.modifies > 0 && ` Réunis dans un autre article : ${reunis.modifies} (gardés en brouillon).`}
        </p>
      )}
      {laisses.length > 0 && (
        <div>
          <p className="font-semibold">Laissés tels quels</p>
          <ul className="mt-1 list-disc space-y-1 pl-6 text-encre-douce">
            {laisses.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </div>
      )}
      {erreurs.length > 0 && (
        <ul className="message message-erreur list-disc space-y-1 pl-8" id="erreurs-fonds">
          {erreurs.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
      )}
      {phase === "fini" && fonds && Object.keys(adresses).length > 0 && (
        <details>
          <summary className="cursor-pointer font-semibold">Ouvrir les articles importés</summary>
          <ul className="mt-2 space-y-1" id="adresses-fonds">
            {fonds.articles
              .filter((a) => adresses[a.cle])
              .map((a) => (
                <li key={a.cle} data-cle={a.cle}>
                  <Link href={`/explorer/article/${adresses[a.cle]}`} className="underline underline-offset-4">
                    {a.titre}
                  </Link>
                </li>
              ))}
          </ul>
        </details>
      )}
    </section>
  );
}
