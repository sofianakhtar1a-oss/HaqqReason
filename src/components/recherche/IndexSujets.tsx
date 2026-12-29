"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ArticleIndex, SujetIndex } from "@/lib/entrees-donnees";
import { normaliserVite } from "@/lib/occurrences-texte";

type Props = { sujets: SujetIndex[]; articles: ArticleIndex[] };
type Vue = "sujets" | "articles";
type Ligne = { cle: string; nom: string; href: string; detail: string; accent?: string };

const LETTRES = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

/** Article français ou arabe en tête, ignoré pour le classement : « La Trinité » se range à T, « al-Bukhari » à B. */
const ENTETE = /^(?:(?:le|la|les|un|une|des|du|de la|al|ar|an|as|ash|at|ad|adh|az)[\s-]+|l['’]|d['’])/u;

function lettreDe(nom: string): string {
  const n = normaliserVite(nom).replace(ENTETE, "").replace(/^[^\p{L}\p{N}]+/u, "");
  const l = (n[0] ?? "").toUpperCase();
  return /[A-Z]/.test(l) ? l : "#";
}
const rang = (nom: string) => normaliserVite(nom).replace(ENTETE, "");

export function IndexSujets({ sujets, articles }: Props) {
  const [vue, setVue] = useState<Vue>(sujets.length > 0 ? "sujets" : "articles");
  const [filtre, setFiltre] = useState("");

  const groupes = useMemo(() => {
    const lignes: Ligne[] =
      vue === "sujets"
        ? sujets.map((s) => ({ cle: s.cle, nom: s.nom, href: `/recherche?etiquettes=${encodeURIComponent(s.cle)}`, detail: s.articles === 1 ? "1 article" : `${s.articles} articles` }))
        : articles.map((a) => ({ cle: a.id, nom: a.titre, href: `/explorer/article/${a.id}`, detail: a.categorie, accent: a.accent }));
    const f = normaliserVite(filtre).trim();
    const gardees = f ? lignes.filter((l) => normaliserVite(`${l.nom} ${l.detail}`).includes(f)) : lignes;
    gardees.sort((a, b) => rang(a.nom).localeCompare(rang(b.nom), "fr"));
    const m = new Map<string, Ligne[]>();
    for (const l of gardees) {
      const k = lettreDe(l.nom);
      m.set(k, [...(m.get(k) ?? []), l]);
    }
    return m;
  }, [vue, filtre, sujets, articles]);

  const lettres = [...LETTRES, ...(groupes.has("#") ? ["#"] : [])];
  const total = [...groupes.values()].reduce((s, l) => s + l.length, 0);

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-2" role="group" aria-label="Classer par">
          <button type="button" className={`bouton ${vue === "sujets" ? "bouton-principal" : "bouton-discret"}`} aria-pressed={vue === "sujets"} onClick={() => setVue("sujets")}>
            Sujets ({sujets.length})
          </button>
          <button type="button" className={`bouton ${vue === "articles" ? "bouton-principal" : "bouton-discret"}`} aria-pressed={vue === "articles"} onClick={() => setVue("articles")}>
            Articles ({articles.length})
          </button>
        </div>
        <label className="min-w-0 flex-1 basis-60">
          <span className="sr-only">Filtrer l&apos;index</span>
          <input type="search" className="champ" placeholder="Filtrer : Nicée, Bukhari, miracle" value={filtre} onChange={(e) => setFiltre(e.target.value)} maxLength={80} />
        </label>
      </div>

      <nav className="alphabet mt-6" aria-label="Aller à une lettre">
        {lettres.map((l) =>
          groupes.has(l) ? (
            <a key={l} href={`#lettre-${l === "#" ? "autres" : l}`}>
              {l}
            </a>
          ) : (
            <span key={l} aria-hidden="true">
              {l}
            </span>
          ),
        )}
      </nav>
      <p className="mt-4 text-encre-douce" role="status">
        {total === 0 ? "Rien ne correspond à ce filtre." : `${total} ${vue === "sujets" ? "sujet" : "article"}${total > 1 ? "s" : ""}`}
      </p>

      <div className="index-colonnes mt-2">
        {lettres
          .filter((l) => groupes.has(l))
          .map((l) => (
            <section key={l} id={`lettre-${l === "#" ? "autres" : l}`} className="index-lettre" aria-label={l === "#" ? "Autres" : `Lettre ${l}`}>
              <h2 className="font-extrabold">{l}</h2>
              <ul className="mt-2">
                {groupes.get(l)!.map((x) => (
                  <li key={x.cle} data-accent={x.accent}>
                    <Link href={x.href}>{x.nom}</Link>
                    <span className="shrink-0 text-right text-sm text-encre-douce">{x.detail}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
      </div>
    </div>
  );
}
