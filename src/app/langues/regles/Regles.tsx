"use client";

import { ArrowLeft, Award, Clock, Compass, NotebookPen, Play, Sparkles, Sprout, Star, Trophy } from "lucide-react";
import { sectionDe, NOMS_NIVEAUX, sectionsDe } from "@/lib/regles";
import { type Resultat, useProgression } from "@/lib/regles/progression";
import { lireRef, seriePositionnement, serieExamen, useSuivi } from "@/lib/regles/suivi";
import { useLangue } from "../contexte";
import { Carnet } from "./Carnet";
import { Comprendre } from "../arabe/Comprendre";
import { PageConjugueur } from "./Conjugueur";
import { diplome, Examens } from "./Examens";
import { NIVEAUX, type Section } from "@/lib/regles/types";
import { LeconVue } from "./Lecon";
import { Machine } from "./Machine";
import { Phrase } from "./Phrase";
import { Positionnement } from "./Positionnement";
import "./regles.css";

/*
 * Les Règles de l'anglais : deux mondes, la Conjugaison (la Machine à voyager dans le temps)
 * et la Grammaire (la Cité des mots), du niveau A1 au niveau C2. Les explications sont en français,
 * tout ce qu'on apprend est en anglais.
 * Adresses : #regles, #regles/conjugaison, #regles/conjugaison/<leçon>, #regles/machine, #regles/conjugueur (l'arabe),
 * #regles/carnet (le carnet d'erreurs), #regles/examens, #regles/positionnement (le test de niveau).
 */

type Props = { detail: string | null; onOuvrir: (chemin: string | null) => void; onRemplacer: (chemin: string) => void };

export function Regles({ detail, onOuvrir, onRemplacer }: Props) {
  const [sId, lId] = (detail ?? "").split("/");
  if (sId === "machine") return <PageMachine onRetour={() => onOuvrir(null)} />;
  if (sId === "conjugueur") return <PageConjugueur onRetour={() => onOuvrir(null)} />;
  // Comprendre l'arabe : les racines, les schèmes, les textes expliqués (#regles/comprendre/…).
  if (sId === "comprendre")
    return <Comprendre chemin={(detail ?? "").split("/").slice(1)} onOuvrir={(c) => onOuvrir(c ? `comprendre/${c}` : "comprendre")} onRetour={() => onOuvrir(null)} />;
  if (sId === "carnet") return <Carnet onRetour={() => onOuvrir(null)} onLecon={(chemin) => onRemplacer(chemin)} />;
  if (sId === "examens") return <Examens onRetour={() => onOuvrir(null)} onLecon={(chemin) => onRemplacer(chemin)} />;
  if (sId === "positionnement")
    return (
      <Positionnement
        onRetour={() => onOuvrir(null)}
        onOuvrir={(chemin) => onRemplacer(chemin)}
        onHistoires={() => {
          window.location.hash = "lire";
        }}
      />
    );
  const section = sectionDe(sId);
  if (section) {
    const lecon = lId ? section.lecons.find((l) => l.id === lId) : undefined;
    if (lecon) return <LeconVue key={lecon.id} section={section} lecon={lecon} onRetour={() => onRemplacer(section.id)} onOuvrir={(id) => onRemplacer(`${section.id}/${id}`)} />;
    return <Carte section={section} onRetour={() => onOuvrir(null)} onLecon={(id) => onOuvrir(`${section.id}/${id}`)} />;
  }
  return <Portes onOuvrir={onOuvrir} />;
}

/* ---------- La progression d'une section ---------- */

function bilanDe(section: Section, lecons: Record<string, Resultat>) {
  const faites = section.lecons.filter((l) => (lecons[l.id]?.etoiles ?? 0) > 0);
  const etoiles = section.lecons.reduce((s, l) => s + (lecons[l.id]?.etoiles ?? 0), 0);
  const xp = section.lecons.reduce((s, l) => s + (lecons[l.id]?.xp ?? 0), 0);
  const prochaine = section.lecons.find((l) => !lecons[l.id]?.etoiles);
  const niveauxFinis = NIVEAUX.filter((n) => section.lecons.filter((l) => l.niveau === n).every((l) => (lecons[l.id]?.etoiles ?? 0) > 0));
  // Le grade : le dernier niveau terminé sans trou depuis A1.
  let grade: string | null = null;
  for (const n of NIVEAUX) {
    if (!niveauxFinis.includes(n)) break;
    grade = section.grades[n];
  }
  return { faites: faites.length, total: section.lecons.length, etoiles, xp, prochaine, grade, niveauxFinis };
}

/* ---------- Les deux portes ---------- */

function Portes({ onOuvrir }: { onOuvrir: (chemin: string) => void }) {
  const { lecons } = useProgression();
  const langue = useLangue();
  const arabe = langue.code === "ar";
  const SECTIONS = sectionsDe(langue.code);
  // Les points de la langue du moment (les leçons de l'arabe commencent par « ar- »).
  const xpTotal = Object.entries(lecons).reduce((s, [id, r]) => s + (id.startsWith("ar-") === arabe ? r.xp : 0), 0);
  return (
    <section aria-labelledby="titre-regles" className="rg">
      <div className="lg-section-tete">
        <div>
          <h2 id="titre-regles" className="lg-titre">
            {arabe ? "Les règles de l'arabe" : "Les règles de l'anglais"}
          </h2>
          {arabe ? (
            <p className="lg-chapo">Deux mondes pour maîtriser l&apos;arabe littéraire, du tout premier pas (A1) jusqu&apos;à l&apos;excellence (C2) : le verbe et ses racines, la phrase et ses voyelles finales. Les explications sont en français, chaque exemple est entièrement vocalisé, et chaque erreur est un indice qui te fait avancer.</p>
          ) : (
            <p className="lg-chapo">Deux mondes pour maîtriser l&apos;anglais, du tout premier pas (A1) jusqu&apos;à l&apos;excellence (C2). Les explications sont en français, tout le reste est en anglais. Ici, les mots sont des personnages, les règles des aventures, et chaque erreur un indice qui te fait avancer.</p>
          )}
        </div>
        {xpTotal > 0 && (
          <p className="rg-total" aria-label={`${xpTotal} points d'expérience au total`}>
            <Sparkles className="size-4" aria-hidden="true" />
            {xpTotal} XP
          </p>
        )}
      </div>

      <div className="rg-portes">
        {SECTIONS.map((s) => {
          const b = bilanDe(s, lecons);
          return (
            <article key={s.id} className="rg-porte" data-section={s.id}>
              <div className="rg-porte-visuel" aria-hidden="true">
                {s.id === "conjugaison" ? <RubanTemps /> : s.id === "grammaire" ? <SilhouetteCite /> : s.id === "ar-conjugaison" ? <RubanRacine /> : <RuelleMedina />}
              </div>
              <p className="rg-porte-section">{s.nom}</p>
              <h3 className="rg-porte-univers">{s.univers}</h3>
              <p className="rg-porte-accroche">{s.accroche}</p>
              <div className="rg-porte-progres">
                <span className="rg-barre" style={{ "--p": `${(b.faites / b.total) * 100}%` } as React.CSSProperties} aria-hidden="true" />
                <span>
                  {b.faites} / {b.total} leçons
                </span>
                <span className="rg-porte-etoiles">
                  <Star className="size-3.5" aria-hidden="true" />
                  {b.etoiles}
                </span>
              </div>
              <p className="rg-porte-grade">
                <Trophy className="size-4" aria-hidden="true" />
                {b.grade ? `Grade : ${b.grade}` : `Premier grade à gagner : ${s.grades.A1}`}
              </p>
              <div className="rg-actions">
                {b.prochaine && (
                  <button type="button" className="bouton bouton-principal" onClick={() => onOuvrir(`${s.id}/${b.prochaine!.id}`)}>
                    <Play className="size-4" fill="currentColor" aria-hidden="true" />
                    {b.faites ? "Continuer" : "Commencer"} : {b.prochaine.titre}
                  </button>
                )}
                <button type="button" className="bouton" onClick={() => onOuvrir(s.id)}>
                  Voir les {b.total} leçons
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <Outils onOuvrir={onOuvrir} />

      {arabe && (
        <button type="button" className="rg-bandeau-machine rg-bandeau-comprendre" onClick={() => onOuvrir("comprendre")}>
          <Sprout className="size-6 shrink-0" aria-hidden="true" />
          <span>
            <strong>Comprendre l&apos;arabe</strong>
            <span>Les racines et leurs familles de mots, les schèmes qui fabriquent les mots, et des textes expliqués mot à mot, du A1 au C2.</span>
          </span>
        </button>
      )}

      {arabe ? (
        <button type="button" className="rg-bandeau-machine" onClick={() => onOuvrir("conjugueur")}>
          <Clock className="size-6 shrink-0" aria-hidden="true" />
          <span>
            <strong>Le conjugueur</strong>
            <span>Choisis un verbe arabe, sain, faible, hamzé ou quadrilitère, et vois-le à toutes les personnes : l&apos;accompli, l&apos;inaccompli, le subjonctif, l&apos;apocopé, l&apos;impératif et le passif, entièrement vocalisés, la racine en couleur.</span>
          </span>
        </button>
      ) : (
        <button type="button" className="rg-bandeau-machine" onClick={() => onOuvrir("machine")}>
          <Clock className="size-6 shrink-0" aria-hidden="true" />
          <span>
            <strong>La Machine à voyager dans le temps</strong>
            <span>Embarque un verbe anglais parmi plus de 570 et regarde-le traverser les 12 temps, le conditionnel et le passif, à l&apos;affirmative, à la négative et en question.</span>
          </span>
        </button>
      )}
    </section>
  );
}

/* ---------- Les outils : le carnet d'erreurs, les examens, le test de niveau ---------- */

function Outils({ onOuvrir }: { onOuvrir: (chemin: string) => void }) {
  const { erreurs, series } = useSuivi();
  const { code } = useLangue();
  const SECTIONS = sectionsDe(code);
  const ids = new Set<string>(SECTIONS.map((s) => s.id));
  // Les erreurs de la langue du moment seulement.
  const nbErreurs = Object.keys(erreurs).filter((ref) => ids.has(lireRef(ref)?.section ?? "")).length;
  const diplomes = SECTIONS.reduce((n, s) => n + (["A1", "A2", "B1", "B2", "C1", "C2"] as const).filter((niv) => diplome(series[serieExamen(s.id, niv)])).length, 0);
  const position = series[seriePositionnement(code)];
  return (
    <div className="rg-outils">
      <button type="button" className="rg-outil" data-outil="positionnement" onClick={() => onOuvrir("positionnement")}>
        <Compass className="size-6" aria-hidden="true" />
        <span className="rg-outil-nom">Test de niveau</span>
        <span className="rg-outil-texte">{position?.niveau ? `Ton niveau estimé : ${position.niveau}. Refais le test quand tu veux.` : "Quelques minutes pour savoir par où commencer."}</span>
      </button>
      <button type="button" className="rg-outil" data-outil="carnet" onClick={() => onOuvrir("carnet")}>
        <NotebookPen className="size-6" aria-hidden="true" />
        <span className="rg-outil-nom">
          Mon carnet d&apos;erreurs
          {nbErreurs > 0 && <span className="rg-outil-badge">{nbErreurs}</span>}
        </span>
        <span className="rg-outil-texte">{nbErreurs ? "Tes erreurs reviennent jusqu'à ce que tu les réussisses deux fois." : "Les exercices ratés s'écriront ici, pour y revenir."}</span>
      </button>
      <button type="button" className="rg-outil" data-outil="examens" onClick={() => onOuvrir("examens")}>
        <Award className="size-6" aria-hidden="true" />
        <span className="rg-outil-nom">
          Les examens
          {diplomes > 0 && <span className="rg-outil-badge">{diplomes}</span>}
        </span>
        <span className="rg-outil-texte">{diplomes ? `${diplomes} diplôme${diplomes > 1 ? "s" : ""} sur 12. Trente questions par niveau, sans indice.` : "Trente questions par niveau, sans indice : décroche tes diplômes."}</span>
      </button>
    </div>
  );
}

/** Conjugaison : un verbe qui glisse d'hier à demain. */
function RubanTemps() {
  return (
    <div className="rg-ruban">
      <span className="rg-ruban-ligne" />
      <span className="rg-ruban-curseur" />
      <span className="rg-ruban-forme" lang="en" style={{ "--i": 0 } as React.CSSProperties}>
        <small>yesterday</small>
        <Phrase p="I [r:walk][t:ed]" />
      </span>
      <span className="rg-ruban-forme" lang="en" data-ici style={{ "--i": 1 } as React.CSSProperties}>
        <small>now</small>
        <Phrase p="I [a:am] [r:walk][t:ing]" />
      </span>
      <span className="rg-ruban-forme" lang="en" style={{ "--i": 2 } as React.CSSProperties}>
        <small>tomorrow</small>
        <Phrase p="I [a:will] [r:walk]" />
      </span>
    </div>
  );
}

/** Grammaire : une rue où chaque mot est un immeuble de sa couleur. */
function SilhouetteCite() {
  const mots: [string, string, number][] = [
    ["d", "The", 38],
    ["j", "black", 56],
    ["n", "cats", 72],
    ["v", "sleep", 88],
    ["k", "on", 30],
    ["d", "the", 42],
    ["n", "roof", 64],
  ];
  return (
    <div className="rg-cite" lang="en">
      {mots.map(([c, m, h], i) => (
        <span key={i} className="rg-immeuble" data-code={c} style={{ "--h": `${h}%`, "--i": i } as React.CSSProperties}>
          <span>{m}</span>
        </span>
      ))}
    </div>
  );
}

/** Conjugaison arabe : une racine qui passe d'hier à demain (كَتَبَ، يَكْتُبُ، سَيَكْتُبُ). */
function RubanRacine() {
  return (
    <div className="rg-ruban" dir="rtl">
      <span className="rg-ruban-ligne" />
      <span className="rg-ruban-curseur" />
      <span className="rg-ruban-forme" lang="ar" style={{ "--i": 0 } as React.CSSProperties}>
        <small>hier</small>
        <Phrase p="[r:كَتَبْ][t:تُ]" />
      </span>
      <span className="rg-ruban-forme" lang="ar" data-ici style={{ "--i": 1 } as React.CSSProperties}>
        <small>maintenant</small>
        <Phrase p="[a:أَ][r:كْتُبُ]" />
      </span>
      <span className="rg-ruban-forme" lang="ar" style={{ "--i": 2 } as React.CSSProperties}>
        <small>demain</small>
        <Phrase p="[a:سَأَ][r:كْتُبُ]" />
      </span>
    </div>
  );
}

/** Grammaire arabe : une ruelle où chaque mot est une maison de sa couleur, de droite à gauche. */
function RuelleMedina() {
  const mots: [string, string, number][] = [
    ["v", "يَقْرَأُ", 70],
    ["s", "الْوَلَدُ", 88],
    ["j", "الصَّغِيرُ", 56],
    ["n", "كِتَابًا", 64],
    ["k", "فِي", 32],
    ["n", "الْبَيْتِ", 48],
  ];
  return (
    <div className="rg-cite" lang="ar" dir="rtl">
      {mots.map(([c, m, h], i) => (
        <span key={i} className="rg-immeuble" data-code={c} style={{ "--h": `${h}%`, "--i": i } as React.CSSProperties}>
          <span>{m}</span>
        </span>
      ))}
    </div>
  );
}

/* ---------- La carte des niveaux ---------- */

function Carte({ section, onRetour, onLecon }: { section: Section; onRetour: () => void; onLecon: (id: string) => void }) {
  const { lecons } = useProgression();
  const b = bilanDe(section, lecons);
  return (
    <section className="rg rg-carte" data-section={section.id} aria-labelledby="titre-carte">
      <button type="button" className="rg-retour" onClick={onRetour}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        Les règles
      </button>
      <div className="lg-section-tete">
        <div>
          <p className="rg-porte-section">
            {section.heros} {section.nom}
          </p>
          <h2 id="titre-carte" className="lg-titre">
            {section.univers}
          </h2>
          <p className="lg-chapo">{section.accroche}</p>
        </div>
        <div className="rg-carte-bilan">
          <span>
            <Star className="size-4" aria-hidden="true" />
            {b.etoiles} / {b.total * 3}
          </span>
          <span>
            <Sparkles className="size-4" aria-hidden="true" />
            {b.xp} XP
          </span>
          <span>
            <Trophy className="size-4" aria-hidden="true" />
            {b.grade ?? "Pas encore de grade"}
          </span>
        </div>
      </div>

      {section.id === "conjugaison" && (
        <a className="rg-lien-machine" href="#regles/machine">
          <Clock className="size-4" aria-hidden="true" />
          Ouvrir la Machine à voyager dans le temps
        </a>
      )}
      {section.id === "ar-conjugaison" && (
        <a className="rg-lien-machine" href="#regles/conjugueur">
          <Clock className="size-4" aria-hidden="true" />
          Ouvrir le conjugueur
        </a>
      )}

      {NIVEAUX.map((n) => {
        const ls = section.lecons.filter((l) => l.niveau === n);
        if (!ls.length) return null;
        const fini = b.niveauxFinis.includes(n);
        return (
          <div key={n} className="rg-niveau" data-fini={fini || undefined}>
            <div className="rg-niveau-tete">
              <span className="rg-niveau-code">{n}</span>
              <div>
                <h3 className="rg-niveau-nom">{NOMS_NIVEAUX[n]}</h3>
                <p className="rg-niveau-grade">
                  <Trophy className="size-3.5" aria-hidden="true" />
                  {fini ? `Grade gagné : ${section.grades[n]}` : `Grade à gagner : ${section.grades[n]}`}
                </p>
              </div>
            </div>
            <ol className="rg-chemin">
              {ls.map((l) => {
                const r = lecons[l.id];
                const prochaine = b.prochaine?.id === l.id;
                return (
                  <li key={l.id} data-faite={r?.etoiles ? true : undefined} data-prochaine={prochaine || undefined}>
                    <button type="button" className="rg-station" onClick={() => onLecon(l.id)}>
                      <span className="rg-station-heros" aria-hidden="true">
                        {l.heros}
                      </span>
                      <span className="rg-station-texte">
                        <span className="rg-station-titre">{l.titre}</span>
                        <span className="rg-station-notion">{l.notion}</span>
                      </span>
                      <span className="rg-station-etoiles" aria-label={r?.etoiles ? `${r.etoiles} étoile${r.etoiles > 1 ? "s" : ""}` : prochaine ? "Prochaine leçon" : "Pas encore faite"}>
                        {prochaine && !r ? (
                          <span className="rg-station-ici">À toi !</span>
                        ) : (
                          [0, 1, 2].map((i) => <Star key={i} className="size-3.5" data-pleine={i < (r?.etoiles ?? 0) || undefined} aria-hidden="true" />)
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        );
      })}
    </section>
  );
}

/* ---------- La Machine en grand ---------- */

function PageMachine({ onRetour }: { onRetour: () => void }) {
  return (
    <section className="rg" aria-labelledby="titre-machine">
      <button type="button" className="rg-retour" onClick={onRetour}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        Les règles
      </button>
      <div className="lg-section-tete">
        <div>
          <h2 id="titre-machine" className="lg-titre">
            La Machine à voyager dans le temps
          </h2>
          <p className="lg-chapo">Choisis un verbe anglais, puis une case de la grille : une époque (passé, présent, futur) croisée avec une façon de voir l&apos;action. Les six passagers l&apos;habillent sous tes yeux : la base du verbe en bleu, la terminaison en or, le moteur (auxiliaire) en violet, la forme irrégulière en rose.</p>
        </div>
      </div>
      <Machine />
    </section>
  );
}
