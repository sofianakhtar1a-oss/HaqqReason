"use client";

import { ArrowLeft, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { formeArabe } from "@/lib/langues/arabe/ecriture";
import { apocopeSepare, citation, conjuguer, ecrite, FAMILLES, type Famille, FORMES, genreDe, idVerbe, NOMS_TEMPS, personnesDe, type Temps, tempsDe, VERBES } from "@/lib/langues/arabe/conjugaison";
import { contientArabe } from "@/lib/langues/langue";
import { normaliser } from "@/lib/langues/verification";
import { Ecouter, SansVoixArabe } from "../arabe/outils";

/*
 * Le conjugueur de l'arabe : un verbe (sain, dérivé, quadrilitère, hamzé ou faible), un temps, et toutes les personnes,
 * entièrement vocalisées. Le préfixe en violet, le radical en bleu, la terminaison en or : on voit
 * ce qui change d'une personne à l'autre. Le subjonctif et l'apocopé se montrent avec leur particule.
 */

/** Un texte français semé d'arabe : chaque passage arabe est isolé, pour que la phrase garde l'ordre du français (قَالَ → قُلْتُ). */
function Mixte({ texte }: { texte: string }) {
  return texte.split(/([\u0600-\u06FF](?:[\u0600-\u06FF\s]*[\u0600-\u06FF])?)/).map((m, i) =>
    i % 2 ? (
      <span key={i} lang="ar" dir="rtl">
        {m}
      </span>
    ) : (
      m
    ),
  );
}

const ORDRE_FAMILLES: Famille[] = ["sain", "derive", "quadri", "hamze", "assimile", "creux", "defectueux", "sourd", "doublement", "derive-faible"];

export function PageConjugueur({ onRetour }: { onRetour: () => void }) {
  const [id, setId] = useState(idVerbe(VERBES[0]));
  const [temps, setTemps] = useState<Temps>("accompli");
  const [recherche, setRecherche] = useState("");
  const verbe = VERBES.find((x) => idVerbe(x) === id) ?? VERBES[0];
  const disponibles = tempsDe(verbe);
  const tempsMontre = disponibles.includes(temps) ? temps : "accompli";
  const cite = citation(verbe);

  const trouves = useMemo(() => {
    const q = recherche.trim();
    if (!q) return VERBES;
    const arabe = contientArabe(q);
    const cle = arabe ? formeArabe(q) : normaliser(q);
    return VERBES.filter((x) => {
      if (!arabe) return normaliser(x.sens).includes(cle);
      const c = citation(x);
      return formeArabe(c.accompli).includes(cle) || formeArabe(c.inaccompli).includes(cle) || x.racine.join("").includes(cle);
    });
  }, [recherche]);

  return (
    <section className="rg ar-conj" data-section="ar-conjugaison" aria-labelledby="titre-conjugueur">
      <button type="button" className="rg-retour" onClick={onRetour}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        Les règles
      </button>
      <div className="lg-section-tete">
        <div>
          <h2 id="titre-conjugueur" className="lg-titre">
            Le conjugueur
          </h2>
          <p className="lg-chapo">
            {VERBES.length} verbes, sains, dérivés, quadrilitères, hamzés et faibles, à toutes les personnes et à tous les temps, passif compris, entièrement vocalisés. Le préfixe est en violet, le radical en bleu, la terminaison en or : regarde ce qui change d&apos;une personne à l&apos;autre.
          </p>
        </div>
      </div>
      <SansVoixArabe />

      <div className="ar-conj-grille">
        <div className="ar-conj-verbes">
          <label className="ar-conj-recherche">
            <Search className="size-4" aria-hidden="true" />
            <input type="search" value={recherche} onChange={(e) => setRecherche(e.target.value)} placeholder="Un verbe, en arabe ou en français" aria-label="Chercher un verbe" dir="auto" />
          </label>
          {ORDRE_FAMILLES.map((f) => {
            const liste = trouves.filter((x) => x.famille === f);
            if (!liste.length) return null;
            return (
              <div key={f} className="ar-conj-famille">
                <p className="ar-conj-famille-nom">{FAMILLES[f].nom}</p>
                <p className="ar-conj-famille-idee">
                  <Mixte texte={FAMILLES[f].idee} />
                </p>
                <ul className="ar-conj-puces">
                  {liste.map((x) => {
                    const c = citation(x);
                    return (
                      <li key={idVerbe(x)}>
                        <button type="button" className="ar-conj-puce" aria-pressed={idVerbe(x) === id} onClick={() => setId(idVerbe(x))}>
                          <span lang="ar" dir="rtl">
                            {c.accompli}
                          </span>
                          <span className="ar-conj-puce-sens">{x.sens}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
          {!trouves.length && <p className="lg-vide">Aucun verbe ne correspond.</p>}
        </div>

        <div className="ar-conj-table">
          <header className="ar-conj-tete">
            <p className="ar-conj-citation" lang="ar" dir="rtl">
              {cite.accompli} <span>{cite.inaccompli}</span>
            </p>
            <p className="ar-conj-sens">{verbe.sens}</p>
            <p className="ar-conj-infos">
              Racine <span lang="ar">{verbe.racine.join(" ")}</span> · {FAMILLES[verbe.famille].singulier}
              {verbe.forme > 1 && (
                <>
                  {" "}
                  · forme {["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][verbe.forme]} (<span lang="ar">{FORMES[verbe.forme].moule}</span>)
                </>
              )}
            </p>
            {verbe.forme > 1 && (
              <p className="ar-conj-idee">
                <Mixte texte={FORMES[verbe.forme].idee} />
              </p>
            )}
            {verbe.note && (
              <p className="ar-conj-idee">
                <Mixte texte={verbe.note} />
              </p>
            )}
          </header>

          <div className="ar-conj-temps" role="tablist" aria-label="Le temps">
            {disponibles.map((t) => (
              <button key={t} type="button" role="tab" aria-selected={t === tempsMontre} className="ar-conj-onglet" onClick={() => setTemps(t)}>
                <span>{NOMS_TEMPS[t].nom}</span>
                <span lang="ar">{NOMS_TEMPS[t].ar}</span>
              </button>
            ))}
          </div>
          <p className="ar-conj-aide">
            <Mixte texte={NOMS_TEMPS[tempsMontre].aide} />
          </p>

          <ul className="ar-conj-lignes" role="tabpanel">
            {personnesDe(tempsMontre).map((p, k) => {
              const f = conjuguer(verbe, tempsMontre, p.id);
              const texte = `${f.particule ? `${f.particule} ` : ""}${ecrite(f)}`;
              return (
                <li key={p.id} className="ar-conj-ligne" data-duel={k >= 10 || undefined}>
                  <span className="ar-conj-pronom" lang="ar" dir="rtl">
                    {p.ar}
                  </span>
                  <span className="ar-conj-forme" lang="ar" dir="rtl">
                    {f.particule && <span className="ar-conj-particule">{f.particule} </span>}
                    <span data-code="a">{f.prefixe}</span>
                    <span data-code="r">{f.radical}</span>
                    <span data-code="t">{f.terminaison}</span>
                  </span>
                  <span className="ar-conj-fr">{p.fr}</span>
                  <Ecouter texte={texte} libelle={undefined} petit lecture="complet" />
                </li>
              );
            })}
          </ul>
          {genreDe(verbe) === "sourd" && tempsMontre === "apocope" && (
            <p className="ar-conj-note">
              L&apos;apocopé du verbe sourd a deux formes : <span lang="ar">لَمْ {ecrite(conjuguer(verbe, "apocope", "3ms"))}</span>, la plus courante (montrée ici), et <span lang="ar">لَمْ {apocopeSepare(verbe)}</span>, les deux lettres séparées.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
