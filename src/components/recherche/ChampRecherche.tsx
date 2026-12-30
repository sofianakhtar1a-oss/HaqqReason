"use client";

import { ArrowRight, FileText, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { memoriserRecherche } from "@/lib/client/recherches-locales";
import type { Suggestions } from "@/lib/occurrences";
import { insecables } from "@/lib/typographie";

/*
 * Le grand champ de recherche, à l'entrée du module et de chaque bloc.
 * Pendant la frappe, il propose les mots qui existent vraiment dans les articles, avec leur nombre,
 * et les titres qui en parlent. Sans JavaScript, c'est un formulaire ordinaire vers /recherche.
 */

type Props = {
  /** Limite la recherche à un bloc. */
  bloc?: { id: string; titre: string };
  exemples?: string[];
};

type Ligne = { cle: string; href: string; mot?: string };

const adresse = (q: string, bloc?: { id: string }) => {
  const p = new URLSearchParams({ q });
  if (bloc) p.set("blocs", bloc.id);
  return `/recherche?${p.toString()}`;
};

/** Remplace le dernier mot commencé par le mot proposé. */
const completer = (saisie: string, mot: string) => saisie.replace(/[^\s"«»]*$/u, "") + mot;

export function ChampRecherche({ bloc, exemples = [] }: Props) {
  const router = useRouter();
  const id = useId();
  const cadre = useRef<HTMLDivElement>(null);
  const numero = useRef(0);
  const [q, setQ] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestions>({ mots: [], articles: [] });
  const [ouvert, setOuvert] = useState(false);
  const [actif, setActif] = useState(-1);

  useEffect(() => {
    const texte = q.trim();
    const n = ++numero.current;
    const minuteur = setTimeout(
      async () => {
        if (texte.length < 2) {
          setSuggestions({ mots: [], articles: [] });
          return;
        }
        try {
          const p = new URLSearchParams({ q: texte });
          if (bloc) p.set("bloc", bloc.id);
          const reponse = await fetch(`/api/recherche/mots?${p.toString()}`);
          if (!reponse.ok) return;
          const recues = (await reponse.json()) as Suggestions;
          if (n !== numero.current) return;
          setSuggestions(recues);
          setActif(-1);
        } catch {
          // Pas de réseau : le champ marche quand même.
        }
      },
      texte.length < 2 ? 0 : 160,
    );
    return () => clearTimeout(minuteur);
  }, [q, bloc]);

  useEffect(() => {
    if (!ouvert) return;
    const dehors = (e: PointerEvent) => {
      if (!cadre.current?.contains(e.target as Node)) setOuvert(false);
    };
    document.addEventListener("pointerdown", dehors);
    return () => document.removeEventListener("pointerdown", dehors);
  }, [ouvert]);

  const lignes: Ligne[] = [
    ...suggestions.mots.map((m) => ({ cle: `m-${m.mot}`, mot: m.mot, href: adresse(completer(q, m.mot), bloc) })),
    ...suggestions.articles.map((a) => ({ cle: `a-${a.id}`, href: `/explorer/article/${a.id}` })),
  ];
  const deplie = ouvert && lignes.length > 0 && q.trim().length >= 2;

  function chercher(texte: string) {
    const propre = texte.trim();
    if (!propre) return;
    memoriserRecherche(propre);
    setOuvert(false);
    router.push(adresse(propre, bloc));
  }

  function aller(l: Ligne) {
    if (l.mot) chercher(completer(q, l.mot));
    else {
      setOuvert(false);
      router.push(l.href);
    }
  }

  return (
    <div ref={cadre} className="champ-accueil">
      <form
        role="search"
        action="/recherche"
        method="get"
        onSubmit={(e) => {
          e.preventDefault();
          if (deplie && actif >= 0) aller(lignes[actif]);
          else chercher(q);
        }}
      >
        {bloc && <input type="hidden" name="blocs" value={bloc.id} />}
        <label htmlFor={`${id}-champ`}>{bloc ? `Chercher dans « ${bloc.titre} »` : "Que cherches-tu ?"}</label>
        <div className="champ-accueil-ligne">
          <Search className="size-6 shrink-0 text-or" aria-hidden="true" />
          <input
            id={`${id}-champ`}
            name="q"
            type="search"
            value={q}
            maxLength={200}
            autoComplete="off"
            enterKeyHint="search"
            placeholder="Un mot, un nom…"
            role="combobox"
            aria-expanded={deplie}
            aria-controls={`${id}-liste`}
            aria-autocomplete="list"
            aria-activedescendant={deplie && actif >= 0 ? `${id}-${actif}` : undefined}
            onChange={(e) => {
              setQ(e.target.value);
              setOuvert(true);
            }}
            onFocus={() => setOuvert(true)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOuvert(false);
              if (!deplie) return;
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActif((a) => (a + 1) % lignes.length);
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActif((a) => (a <= 0 ? lignes.length - 1 : a - 1));
              }
            }}
          />
          <button type="submit" className="bouton bouton-principal" aria-label="Chercher">
            <span className="hidden sm:inline">Chercher</span>
            <ArrowRight className="size-5 sm:hidden" aria-hidden="true" />
          </button>
        </div>
      </form>
      {deplie && (
        <ul id={`${id}-liste`} role="listbox" aria-label="Suggestions" className="champ-accueil-liste">
          {suggestions.mots.map((m, i) => (
            <li key={m.mot} id={`${id}-${i}`} role="option" aria-selected={actif === i} data-actif={actif === i} onPointerEnter={() => setActif(i)} onClick={() => aller(lignes[i])}>
              <Search className="size-4 shrink-0 text-encre-douce" aria-hidden="true" />
              <span className="min-w-0 flex-1 font-semibold">{completer(q, m.mot)}</span>
              <span className="text-sm tabular-nums text-encre-douce">
                {m.nombre.toLocaleString("fr-FR")} fois, {m.articles === 1 ? "1 article" : `${m.articles.toLocaleString("fr-FR")} articles`}
              </span>
            </li>
          ))}
          {suggestions.articles.map((a, k) => {
            const i = suggestions.mots.length + k;
            return (
              <li key={a.id} id={`${id}-${i}`} role="option" aria-selected={actif === i} data-actif={actif === i} onPointerEnter={() => setActif(i)} onClick={() => aller(lignes[i])}>
                <FileText className="size-4 shrink-0 text-or" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{insecables(a.titre)}</span>
                  <span className="block truncate text-sm text-encre-douce">{a.chemin}</span>
                </span>
              </li>
            );
          })}
        </ul>
      )}
      {exemples.length > 0 && (
        <p className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-sm text-encre-douce">Par exemple :</span>
          {exemples.map((x) => (
            <a key={x} href={adresse(x, bloc)} className="etiquette-puce !text-sm hover:border-accent">
              {x}
            </a>
          ))}
        </p>
      )}
    </div>
  );
}
