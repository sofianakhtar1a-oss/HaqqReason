"use client";

import { ChevronDown, ChevronUp, Search, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { analyserRequete, debutCommun, finOrigine, normaliserAvecPositions, signature, termesDe, toutesLesZones } from "@/lib/occurrences-texte";

/*
 * Chercher dans l'article ouvert. Quand on arrive d'un résultat de recherche (?mots=…&p=…), les mots
 * sont déjà surlignés et la page s'ouvre au passage choisi ; les flèches mènent d'un passage à l'autre,
 * en dépliant au besoin les accordéons.
 *
 * Le surlignage passe par l'API « Custom Highlight » : la page n'est pas modifiée. Sur un navigateur
 * qui ne la connaît pas, le passage en cours est simplement sélectionné.
 */

export const EVENEMENT_CHERCHER = "haqqreason:chercher-dans-article";

const BLOCS = "p, li, h1, h2, h3, h4, h5, summary, figcaption, blockquote, td, th, dt, dd, text, div, section, aside, figure";
const IGNORES = "script, style, button, input, textarea, select, .barre-lecture, .sommaire-mobile, .sommaire-flottant, .chercher-article, .progression-lecture, .sr-only";

const STYLE = "::highlight(recherche){background-color:#ffe08a;color:#1c1400}::highlight(recherche-active){background-color:#ff9d2e;color:#1c1400}";

type Trouve = { portee: Range; signature: string };

/** Lit le texte affiché de l'article et y repère toutes les occurrences. */
function reperer(requete: string): Trouve[] {
  const article = document.querySelector<HTMLElement>("article.lecture");
  const termes = termesDe(analyserRequete(requete));
  if (!article || termes.length === 0) return [];

  const marcheur = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
  const noeuds: { noeud: Text; debut: number }[] = [];
  let texte = "";
  let bloc: Element | null = null;
  for (let n = marcheur.nextNode(); n; n = marcheur.nextNode()) {
    const noeud = n as Text;
    const parent = noeud.parentElement;
    if (!noeud.data || !parent || parent.closest(IGNORES)) continue;
    const b = parent.closest(BLOCS);
    if (b !== bloc) {
      texte += "\n";
      bloc = b;
    }
    noeuds.push({ noeud, debut: texte.length });
    texte += noeud.data;
  }

  const { norme, origine } = normaliserAvecPositions(texte);
  /** Nœud contenant la position donnée du texte. */
  const situer = (position: number, fin: boolean): { noeud: Text; decalage: number } | null => {
    let a = 0;
    let z = noeuds.length - 1;
    while (a < z) {
      const m = Math.ceil((a + z) / 2);
      if (noeuds[m].debut < position || (!fin && noeuds[m].debut === position)) a = m;
      else z = m - 1;
    }
    const x = noeuds[a];
    return x ? { noeud: x.noeud, decalage: Math.min(Math.max(0, position - x.debut), x.noeud.data.length) } : null;
  };

  const trouves: Trouve[] = [];
  for (const z of toutesLesZones(norme, termes)) {
    const a = situer(origine[z.debut], false);
    const b = situer(finOrigine(texte, origine, z.fin), true);
    if (!a || !b) continue;
    const portee = document.createRange();
    try {
      portee.setStart(a.noeud, a.decalage);
      portee.setEnd(b.noeud, b.decalage);
    } catch {
      continue;
    }
    trouves.push({ portee, signature: signature(norme, z.debut) });
  }
  return trouves;
}

function surligner(trouves: Trouve[], actif: number): void {
  if (typeof Highlight === "undefined" || !("highlights" in CSS)) return;
  if (trouves.length === 0) {
    CSS.highlights.delete("recherche");
    CSS.highlights.delete("recherche-active");
    return;
  }
  CSS.highlights.set("recherche", new Highlight(...trouves.map((t) => t.portee)));
  const active = new Highlight(trouves[actif].portee);
  active.priority = 1;
  CSS.highlights.set("recherche-active", active);
}

function montrer(t: Trouve): void {
  const parent = t.portee.startContainer.parentElement;
  for (let d = parent?.closest("details:not([open])"); d; d = d.parentElement?.closest("details:not([open])") ?? null) (d as HTMLDetailsElement).open = true;
  if (typeof Highlight === "undefined") {
    const s = window.getSelection();
    s?.removeAllRanges();
    s?.addRange(t.portee.cloneRange());
  }
  const cadre = t.portee.getBoundingClientRect();
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: window.scrollY + cadre.top - window.innerHeight * 0.38, behavior: calme ? "auto" : "smooth" });
}

export function ChercherDansArticle() {
  const [ouvert, setOuvert] = useState(false);
  const [q, setQ] = useState("");
  const [etat, setEtat] = useState({ nombre: 0, actif: 0 });
  const trouves = useRef<Trouve[]>([]);
  const champ = useRef<HTMLInputElement>(null);

  const chercher = useCallback((requete: string, passage?: string | null) => {
    trouves.current = requete.trim().length >= 2 ? reperer(requete) : [];
    let actif = 0;
    if (passage) {
      let mieux = 7;
      trouves.current.forEach((t, i) => {
        const commun = debutCommun(t.signature, passage);
        if (commun > mieux) {
          mieux = commun;
          actif = i;
        }
      });
    }
    surligner(trouves.current, actif);
    setEtat({ nombre: trouves.current.length, actif });
    if (trouves.current[actif]) montrer(trouves.current[actif]);
  }, []);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const mots = (p.get("mots") ?? "").slice(0, 200);
    // Après l'affichage : la mise en page doit être en place pour aller au bon endroit.
    const minuteur = setTimeout(() => {
      if (!mots.trim()) return;
      setQ(mots);
      setOuvert(true);
      chercher(mots, p.get("p"));
    }, 250);
    const ouvrir = () => {
      setOuvert(true);
      requestAnimationFrame(() => champ.current?.focus());
    };
    window.addEventListener(EVENEMENT_CHERCHER, ouvrir);
    return () => {
      clearTimeout(minuteur);
      window.removeEventListener(EVENEMENT_CHERCHER, ouvrir);
      surligner([], 0);
    };
  }, [chercher]);

  function aller(pas: number) {
    const n = trouves.current.length;
    if (n === 0) return;
    const actif = (etat.actif + pas + n) % n;
    surligner(trouves.current, actif);
    setEtat({ nombre: n, actif });
    montrer(trouves.current[actif]);
  }

  function fermer() {
    setOuvert(false);
    trouves.current = [];
    surligner([], 0);
    setEtat({ nombre: 0, actif: 0 });
  }

  return (
    <>
      <style>{STYLE}</style>
      {ouvert && (
        <div className="chercher-article sans-impression" role="search" aria-label="Chercher dans l'article">
          <Search className="size-5 shrink-0 text-or" aria-hidden="true" />
          <input
            ref={champ}
            type="search"
            value={q}
            maxLength={200}
            aria-label="Mot à chercher dans l'article"
            placeholder="Mot à chercher"
            onChange={(e) => {
              setQ(e.target.value);
              chercher(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                aller(e.shiftKey ? -1 : 1);
              } else if (e.key === "Escape") fermer();
            }}
          />
          <span className="chercher-article-compte" aria-live="polite">
            {q.trim().length < 2 ? "" : etat.nombre === 0 ? "Aucun" : `${etat.actif + 1} sur ${etat.nombre}`}
          </span>
          <button type="button" className="bouton-icone" aria-label="Passage précédent" disabled={etat.nombre === 0} onClick={() => aller(-1)}>
            <ChevronUp className="size-5" aria-hidden="true" />
          </button>
          <button type="button" className="bouton-icone" aria-label="Passage suivant" disabled={etat.nombre === 0} onClick={() => aller(1)}>
            <ChevronDown className="size-5" aria-hidden="true" />
          </button>
          <button type="button" className="bouton-icone" aria-label="Fermer la recherche" onClick={fermer}>
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}

/** Bouton de la barre d'actions de l'article. */
export function BoutonChercherDansArticle() {
  return (
    <button type="button" className="bouton bouton-discret" onClick={() => window.dispatchEvent(new Event(EVENEMENT_CHERCHER))}>
      <Search className="size-4" aria-hidden="true" />
      Chercher dans l&apos;article
    </button>
  );
}
