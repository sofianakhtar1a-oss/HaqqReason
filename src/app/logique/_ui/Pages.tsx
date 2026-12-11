"use client";

import { ArrowLeft, ArrowRight, BookOpenCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef } from "react";
import type { ResumeChapitre, ResumeLogique } from "@/lib/logique-formelle/contenu";
import { FAMILLES } from "@/lib/logique-formelle/contenu/carte";
import { FAMILLES_PHILO } from "@/lib/logique-formelle/philosophie/carte";
import type { Chapitre } from "@/lib/logique-formelle/contenu/types";
import { cleChapitre, cleExercice, lu, marquerLu, reussi, reussisLogique, useLogique } from "@/lib/logique-formelle/progression";
import { utiliser } from "@/lib/client/premium";
import { useTextes } from "@/lib/modules/textes-client";
import { Blocs } from "./Blocs";
import { CarteExercice } from "./Exercice";
import { Formule } from "./Formule";
import { TexteSur } from "./Texte";

/** Les deux espaces du module : la logique formelle et la philosophie (même forme : carte, domaines, chapitres). */
export type EspaceId = "formelle" | "philosophie";

/* ---------- L'accueil de l'espace ---------- */

export function AccueilLogique({ logiques, philosophie = [] }: { logiques: ResumeLogique[]; philosophie?: ResumeLogique[] }) {
  const t = useTextes("logique");
  const etat = useLogique();
  const total = logiques.reduce((s, l) => s + l.chapitres.reduce((k, c) => k + c.exercices.length, 0), 0);
  const faits = logiques.reduce((s, l) => s + reussisLogique(etat, l.id), 0);
  const ouvertes = logiques.filter((l) => l.ouverte).length;
  const domainesOuverts = philosophie.filter((d) => d.ouverte).length;
  const totalPhilo = philosophie.reduce((s, d) => s + d.chapitres.reduce((k, c) => k + c.exercices.length, 0), 0);
  const faitsPhilo = philosophie.reduce((s, d) => s + reussisLogique(etat, d.id), 0);
  return (
    <>
      <h1 className="lf-titre">{t("accueil.titre")}</h1>
      <p className="lf-chapo">{t("accueil.chapo")}</p>
      <div className="lf-entree">
        <Link href="/logique/formelle" className="lf-tuile lf-tuile-entree">
          <span className="lf-entree-formule" aria-hidden="true">
            <Formule f="(p → q) ∧ ¬q → ¬p" />
          </span>
          <span className="lf-tuile-titre" style={{ fontSize: "1.6rem" }}>
            {t("formelle.titre")}
          </span>
          <span className="lf-tuile-texte">{t("formelle.chapo")}</span>
          <span className="lf-tuile-pied">
            <span>
              {ouvertes} logique{ouvertes > 1 ? "s" : ""} ouverte{ouvertes > 1 ? "s" : ""} sur {logiques.length}
              {total > 0 && <>, {faits} exercice{faits > 1 ? "s" : ""} réussi{faits > 1 ? "s" : ""} sur {total}</>}
            </span>
            <ArrowRight size={18} aria-hidden="true" style={{ marginLeft: "auto" }} />
          </span>
        </Link>
        {domainesOuverts > 0 && (
          <Link href="/logique/philosophie" className="lf-tuile lf-tuile-entree">
            <span className="lf-entree-formule" aria-hidden="true" lang="grc">
              φιλοσοφία
            </span>
            <span className="lf-tuile-titre" style={{ fontSize: "1.6rem" }}>
              {t("philosophie.titre")}
            </span>
            <span className="lf-tuile-texte">{t("philosophie.chapo")}</span>
            <span className="lf-tuile-pied">
              <span>
                {domainesOuverts} domaine{domainesOuverts > 1 ? "s" : ""} ouvert{domainesOuverts > 1 ? "s" : ""} sur {philosophie.length}
                {totalPhilo > 0 && <>, {faitsPhilo} exercice{faitsPhilo > 1 ? "s" : ""} réussi{faitsPhilo > 1 ? "s" : ""} sur {totalPhilo}</>}
              </span>
              <ArrowRight size={18} aria-hidden="true" style={{ marginLeft: "auto" }} />
            </span>
          </Link>
        )}
      </div>
      <p className="lf-texte lf-p" style={{ marginTop: "1.2rem" }}>
        Un symbole t&apos;échappe ? La page <Link href="/logique/symboles">« {t("symboles.titre")} »</Link> les réunit tous, chacun avec sa lecture, son sens, ses autres écritures et ce qui le distingue des symboles qui lui ressemblent.
      </p>
      <section className="lf-bilan" aria-label="Ta progression">
        <div>
          <span className="lf-bilan-nombre">{etat.profil.points}</span>
          <span className="lf-bilan-texte">points</span>
        </div>
        <div>
          <span className="lf-bilan-nombre">{etat.profil.jours}</span>
          <span className="lf-bilan-texte">jour{etat.profil.jours > 1 ? "s" : ""} de suite</span>
        </div>
        <div>
          <span className="lf-bilan-nombre">
            {etat.profil.jourObjectif === jourActuel() ? Math.min(etat.profil.faits, etat.profil.objectif) : 0}/{etat.profil.objectif}
          </span>
          <span className="lf-bilan-texte">exercices réussis aujourd&apos;hui</span>
        </div>
        <div>
          <span className="lf-bilan-nombre">{etat.erreurs.length}</span>
          <span className="lf-bilan-texte">exercice{etat.erreurs.length > 1 ? "s" : ""} à refaire</span>
        </div>
      </section>
    </>
  );
}

function jourActuel() {
  try {
    return new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

/* ---------- La carte des logiques ---------- */

export function CarteLogiques({ logiques, espace = "formelle" }: { logiques: ResumeLogique[]; espace?: EspaceId }) {
  const t = useTextes("logique");
  const etat = useLogique();
  const familles: { id: string; titre: string; texte: string }[] = espace === "philosophie" ? FAMILLES_PHILO : FAMILLES;
  return (
    <>
      <nav className="lf-fil" aria-label="Fil d'Ariane">
        <Link href="/logique">Logique</Link>
        <span aria-hidden="true">/</span>
        <span>{t(`${espace}.titre`)}</span>
      </nav>
      <h1 className="lf-titre">{t(`${espace}.titre`)}</h1>
      <p className="lf-chapo">{t(`${espace}.chapo`)}</p>
      {espace === "formelle" && (
        <p className="lf-texte lf-p">
          Un symbole t&apos;échappe ? Ils sont tous réunis sur la page <Link href="/logique/symboles">« {t("symboles.titre")} »</Link>, avec leur lecture, leur sens et ce qui les distingue de leurs voisins.
        </p>
      )}
      {familles.map((fam) => {
        const liste = logiques.filter((l) => l.famille === fam.id);
        if (liste.length === 0) return null;
        return (
          <section key={fam.id} className="lf-famille" aria-labelledby={`fam-${fam.id}`}>
            <h2 className="lf-famille-titre" id={`fam-${fam.id}`}>
              {fam.titre}
            </h2>
            <p className="lf-famille-texte">{fam.texte}</p>
            <div className="lf-grille" style={{ marginTop: "1rem" }}>
              {liste.map((l) => {
                const total = l.chapitres.reduce((s, c) => s + c.exercices.length, 0);
                const faits = reussisLogique(etat, l.id);
                const corps = (
                  <>
                    <span className={`lf-tuile-glyphe ${l.glyphe === "منطق" ? "font-arabe" : ""}`} aria-hidden="true" lang={l.glyphe === "منطق" ? "ar" : undefined}>
                      {l.glyphe}
                    </span>
                    <span className="lf-tuile-titre">{l.titre}</span>
                    <span className="lf-tuile-texte">{l.accroche}</span>
                    <span className="lf-tuile-pied">
                      {l.ouverte ? (
                        <>
                          <span className="lf-jauge" aria-hidden="true">
                            <span style={{ width: `${total ? Math.round((100 * faits) / total) : 0}%` }} />
                          </span>
                          <span>
                            {faits}/{total}
                          </span>
                        </>
                      ) : (
                        <span className="lf-signe">En préparation</span>
                      )}
                    </span>
                  </>
                );
                return l.ouverte ? (
                  <Link key={l.id} href={`/logique/${espace}/${l.id}`} className="lf-tuile">
                    {corps}
                  </Link>
                ) : (
                  <div key={l.id} className="lf-tuile est-en-preparation">
                    {corps}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </>
  );
}

/* ---------- Une logique : ses chapitres ---------- */

export function PageLogique({ l, espace = "formelle" }: { l: ResumeLogique; espace?: EspaceId }) {
  const t = useTextes("logique");
  const etat = useLogique();
  return (
    <>
      <nav className="lf-fil" aria-label="Fil d'Ariane">
        <Link href="/logique">Logique</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/logique/${espace}`}>{t(`${espace}.titre`)}</Link>
        <span aria-hidden="true">/</span>
        <span>{l.titre}</span>
      </nav>
      <h1 className="lf-titre">{l.titre}</h1>
      <p className="lf-chapo">{l.accroche}</p>
      <ol className="lf-chapitres" style={{ marginTop: "2rem" }}>
        {l.chapitres.map((c, i) => (
          <li key={c.id}>
            <LienChapitre l={l} c={c} n={i + 1} base={`/logique/${espace}`} lu={lu(etat, cleChapitre(l.id, c.id))} reussis={c.exercices.filter((e) => reussi(etat, cleExercice(l.id, c.id, e))).length} />
          </li>
        ))}
      </ol>
    </>
  );
}

function LienChapitre({ l, c, n, base, lu: estLu, reussis }: { l: ResumeLogique; c: ResumeChapitre; n: number; base: string; lu: boolean; reussis: number }) {
  const fini = estLu && c.exercices.length > 0 && reussis === c.exercices.length;
  const contenu = (
    <>
      <span className="lf-chapitre-num">{n}</span>
      <span>
        <span className="lf-chapitre-titre">{c.titre}</span>
        <br />
        <span className="lf-chapitre-resume">
          <TexteSur t={c.resume} l={c.l ?? l.langage} />
        </span>
      </span>
      <span className="lf-chapitre-etat">{c.redige ? `${reussis} / ${c.exercices.length} réussi${c.exercices.length > 1 ? "s" : ""}` : "En préparation"}</span>
    </>
  );
  return c.redige ? (
    <Link href={`${base}/${l.id}/${c.id}`} className={`lf-chapitre-lien ${fini ? "est-fini" : ""}`}>
      {contenu}
    </Link>
  ) : (
    <div className="lf-chapitre-lien est-en-preparation">
      {contenu}
    </div>
  );
}

/* ---------- Un chapitre : le cours, puis les exercices ---------- */

export function PageChapitre({ l, c, precedent, suivant, espace = "formelle" }: { l: ResumeLogique; c: Chapitre; precedent: ResumeChapitre | null; suivant: ResumeChapitre | null; espace?: EspaceId }) {
  const t = useTextes("logique");
  const etat = useLogique();
  const fin = useRef<HTMLDivElement>(null);
  const cle = cleChapitre(l.id, c.id);
  // Lire un chapitre : une utilisation de « logique.cours » (gratuite par défaut).
  useEffect(() => {
    void utiliser("logique.cours", cle);
  }, [cle]);
  // Arrivé à la fin du cours : le chapitre est lu.
  useEffect(() => {
    const el = fin.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const o = new IntersectionObserver((entrees) => {
      if (entrees.some((e) => e.isIntersecting)) {
        marquerLu(cle);
        o.disconnect();
      }
    });
    o.observe(el);
    return () => o.disconnect();
  }, [cle]);
  const premierNonFait = useMemo(() => c.exercices.findIndex((e) => !reussi(etat, cleExercice(l.id, c.id, e.id))), [c, l.id, etat]);
  const nomsNotions = useMemo(() => new Map(c.notions.map((n) => [n.id, n.nom])), [c]);
  const numero = l.chapitres.findIndex((x) => x.id === c.id) + 1;
  return (
    <>
      <nav className="lf-fil" aria-label="Fil d'Ariane">
        <Link href="/logique">Logique</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/logique/${espace}`}>{t(`${espace}.titre`)}</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/logique/${espace}/${l.id}`}>{l.titre}</Link>
      </nav>
      <p className="lf-legende" style={{ margin: 0 }}>
        Chapitre {numero}
      </p>
      <h1 className="lf-titre">{c.titre}</h1>
      <p className="lf-chapo">
        <TexteSur t={c.resume} l={c.l ?? l.langage} />
      </p>
      <div className="lf-chapitre" style={{ marginTop: "1.5rem" }}>
        <nav className="lf-sommaire" aria-label="Sommaire du chapitre">
          <p className="lf-sommaire-titre">Dans ce chapitre</p>
          <ol>
            {c.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.titre}</a>
              </li>
            ))}
            <li>
              <a href="#exercices">Exercices ({c.exercices.length})</a>
            </li>
          </ol>
        </nav>
        <div style={{ minWidth: 0 }}>
          {c.sections.map((s) => (
            <section key={s.id} aria-labelledby={s.id}>
              <h2 className="lf-h2" id={s.id}>
                {s.titre}
              </h2>
              <Blocs blocs={s.blocs} l={c.l ?? l.langage} />
            </section>
          ))}
          <div ref={fin} aria-hidden="true" />
          <section className="lf-exercices" aria-labelledby="exercices">
            <h2 className="lf-h2" id="exercices">
              <BookOpenCheck size={24} aria-hidden="true" style={{ display: "inline", verticalAlign: "-3px", marginRight: 8, color: "var(--accent)" }} />
              S&apos;exercer
            </h2>
            <p className="lf-texte lf-p">
              {c.exercices.length} exercices, du plus facile au plus difficile. Chacun est corrigé aussitôt, avec l&apos;explication de la bonne réponse et de ce qui cloche dans la tienne.
            </p>
            {c.exercices.map((e, i) => (
              <CarteExercice
                key={e.id}
                e={e}
                cle={cleExercice(l.id, c.id, e.id)}
                numero={i + 1}
                l={e.l ?? c.l ?? l.langage}
                ouvertAuDepart={i === premierNonFait}
                notions={e.notions.map((n) => nomsNotions.get(n)).filter(Boolean).join(" ; ")}
              />
            ))}
          </section>
          <nav className="lf-suite" aria-label="Chapitres voisins">
            {precedent ? (
              <Link className="lf-bouton" href={`/logique/${espace}/${l.id}/${precedent.id}`}>
                <ArrowLeft size={16} aria-hidden="true" />
                {precedent.titre}
              </Link>
            ) : (
              <span />
            )}
            {suivant &&
              (suivant.redige ? (
                <Link className="lf-bouton est-principal" href={`/logique/${espace}/${l.id}/${suivant.id}`}>
                  {suivant.titre}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ) : (
                <span className="lf-signe">Chapitre suivant en préparation : {suivant.titre}</span>
              ))}
          </nav>
        </div>
      </div>
    </>
  );
}
