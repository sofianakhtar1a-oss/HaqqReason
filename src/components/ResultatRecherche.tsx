import Link from "next/link";
import { ArrowRight, BookOpenText, FileText, FolderOpen, MessagesSquare, ScrollText } from "lucide-react";
import type { Passage } from "@/lib/occurrences-texte";
import type { Resultat } from "@/lib/recherche";
import { extraitSurligne } from "@/lib/recherche-texte";
import { insecables } from "@/lib/typographie";

const LIBELLES: Record<Resultat["type"], string> = {
  article: "Article",
  verset: "Verset dans un article",
  hadith: "Hadith dans un article",
  objection: "Objection dans un article",
  document: "Document",
  page: "Page d'un document",
  dossier: "Dossier",
};

/** Adresse d'un résultat. Un brouillon s'ouvre dans l'espace créateur (il n'existe pas encore pour les lecteurs). */
export function lienResultat(r: Resultat, q: string): string {
  const brouillon = r.statut === "brouillon";
  switch (r.type) {
    case "dossier":
      return brouillon ? `/createur/categorie/${r.id}` : `/explorer/categorie/${r.id}`;
    case "document":
      return `/explorer/document/${r.id}`;
    case "page":
      return `/explorer/document/${r.id}?page=${r.page ?? 1}&q=${encodeURIComponent(q)}`;
    default:
      return brouillon ? `/createur/article/${r.id}` : lienPassage(r.id, r.occurrences ? q : "");
  }
}

/** Ouvre l'article avec les mots cherchés surlignés, au passage choisi s'il est donné. */
export function lienPassage(id: string, q: string, passage?: Passage): string {
  if (!q.trim()) return `/explorer/article/${id}`;
  const p = new URLSearchParams({ mots: q.trim() });
  if (passage) p.set("p", passage.signature);
  return `/explorer/article/${id}?${p.toString()}`;
}

export function IconeResultat({ type, className = "size-5" }: { type: Resultat["type"]; className?: string }) {
  const Icone = type === "dossier" ? FolderOpen : type === "document" || type === "page" ? FileText : type === "verset" || type === "hadith" ? BookOpenText : type === "objection" ? MessagesSquare : ScrollText;
  return <Icone className={className} strokeWidth={1.5} aria-hidden="true" />;
}

export function Extrait({ texte, mots, longueur }: { texte: string; mots: string[]; longueur?: number }) {
  const segments = extraitSurligne(texte, mots, longueur);
  if (segments.length === 0) return null;
  return (
    <>
      {segments.map((s, i) => (s.surligne ? <mark key={i}>{s.texte}</mark> : <span key={i}>{s.texte}</span>))}
    </>
  );
}

/** « 23 fois », avec une barre proportionnelle au premier article de la liste. */
function Compte({ nombre, maximum }: { nombre: number; maximum: number }) {
  return (
    <span className="compte-occurrences">
      <strong>{nombre.toLocaleString("fr-FR")}</strong>
      <span>fois</span>
      <span className="compte-jauge" aria-hidden="true">
        <span style={{ width: `${Math.max(6, Math.round((nombre / Math.max(1, maximum)) * 100))}%` }} />
      </span>
    </span>
  );
}

/** Un article classé par nombre d'occurrences : son compte, ses premiers passages, chacun ouvrable. */
function CarteOccurrences({ r, q, createur, maximum }: { r: Resultat; q: string; createur: boolean; maximum: number }) {
  const total = r.occurrences ?? 0;
  const brouillon = r.statut === "brouillon";
  const lien = (passage?: Passage) => (brouillon ? `/createur/article/${r.id}` : lienPassage(r.id, q, passage));
  const montres = (r.passages ?? []).reduce((s, p) => s + p.segments.filter((x) => x.marque).length, 0);
  const reste = total - montres;
  return (
    <li className="resultat">
      <article className="carte-article carte-occurrences">
        <Compte nombre={total} maximum={maximum} />
        <div className="min-w-0">
          <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-lg font-bold">
            <Link href={lien()} className="underline-offset-4 hover:underline">
              {insecables(r.titre)}
            </Link>
            {createur && brouillon && <span className="badge badge-brouillon">Brouillon</span>}
          </h3>
          {r.chemin && <p className="mt-0.5 text-sm text-encre-douce">{r.chemin}</p>}
          {(r.parMot?.length ?? 0) > 1 && (
            <p className="mt-1 text-sm">
              {r.parMot!.map((m, i) => (
                <span key={`${m.libelle}-${i}`}>
                  {i > 0 && ", "}
                  {m.libelle} <strong className="tabular-nums">{m.nombre}</strong>
                </span>
              ))}
            </p>
          )}
          {(r.passages?.length ?? 0) > 0 && (
            <ul className="mt-3 space-y-1.5">
              {r.passages!.map((p, i) => (
                <li key={i}>
                  <Link href={lien(p)} className="passage">
                    {p.segments.map((s, j) => (s.marque ? <mark key={j}>{s.texte}</mark> : <span key={j}>{s.texte}</span>))}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link href={lien()} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent underline-offset-4 hover:underline">
            {reste > 0 ? `Ouvrir l'article et voir ${reste === 1 ? "l'autre passage" : `les ${reste.toLocaleString("fr-FR")} autres passages`}` : "Ouvrir l'article"}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </li>
  );
}

export function CarteResultat({ r, q, mots, createur, maximum = 1 }: { r: Resultat; q: string; mots: string[]; createur: boolean; maximum?: number }) {
  if (r.occurrences !== undefined) return <CarteOccurrences r={r} q={q} createur={createur} maximum={maximum} />;
  return (
    <li className="resultat">
      <Link href={lienResultat(r, q)} className="carte-article flex gap-4">
        <span className="mt-0.5 text-accent">
          <IconeResultat type={r.type} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-lg font-bold">{insecables(r.titre)}</span>
            {r.type === "page" && <span className="badge badge-publie">Page {r.page}</span>}
            {createur && r.statut === "brouillon" && <span className="badge badge-brouillon">Brouillon</span>}
            {r.approchant && <span className="badge badge-brouillon">Approchant</span>}
          </span>
          <span className="mt-0.5 block text-sm text-encre-douce">
            {LIBELLES[r.type]}
            {r.chemin ? ` dans ${r.chemin}` : ""}
          </span>
          {r.fenetre && (
            <span className="mt-2 block leading-relaxed text-encre-douce">
              <Extrait texte={r.fenetre} mots={mots} />
            </span>
          )}
        </span>
      </Link>
    </li>
  );
}
