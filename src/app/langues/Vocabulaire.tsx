"use client";

import { Activity, ArrowLeft, Blocks, BookmarkCheck, BookmarkPlus, BookOpen, Brain, Briefcase, Building2, Car, Clapperboard, Clock, CloudSun, Coffee, Cpu, Dumbbell, Factory, Feather, Gauge, Gem, Globe, GraduationCap, Hammer, Hash, Heart, HeartPulse, House, Landmark, Laptop, Layers, Leaf, Lightbulb, Link2, type LucideIcon, MapPin, Moon, Music, Newspaper, Palette, PawPrint, PersonStanding, Plane, Play, Plug, Puzzle, Quote, Scale, Shapes, ShieldCheck, Shirt, ShoppingBag, Shuffle, Smile, Sparkles, Sprout, Star, Sun, Tent, Trees, TrendingUp, Trophy, UserRound, Users, UtensilsCrossed, Volume2, Vote, Wallet, Zap } from "lucide-react";
import { useMemo, useState } from "react";
import { elementDEntree, nouveauMot } from "@/lib/langues/dictionnaire";
import { estDue, type Maitrise, maitrise } from "@/lib/langues/srs";
import { THEMES } from "@/lib/langues/themes/index";
import { useResolu, useTextes } from "@/lib/modules/textes-client";
import { type Carte, type Entree, NIVEAUX, type Nature, type Niveau, type Theme } from "@/lib/langues/types";
import { parler, voixDisponible } from "@/lib/langues/voix";
import { Classement } from "./Classement";
import { useCible, useLangue } from "./contexte";
import { ajouterMot, useDonnees } from "./donnees";
import type { Lancement } from "./Seance";
import { FAUX_AMIS } from "@/lib/langues/faux-amis";
import { FauxAmis } from "./FauxAmis";
import "./histoires/histoires.css";

export const ICONES_THEMES: Record<string, LucideIcon> = {
  Users, Plane, Briefcase, Sun, UtensilsCrossed, HeartPulse, House, Smile, CloudSun, GraduationCap, Building2, Trees,
  BookOpen, Moon, Star, Globe, Music, Car, ShoppingBag, Dumbbell, Landmark, Laptop, Leaf, Heart,
  Clapperboard, Coffee, Cpu, Factory, Hammer, Lightbulb, MapPin, Newspaper, Plug, ShieldCheck, Sparkles, Sprout, Tent, Trophy, UserRound, Vote, Wallet, Zap,
  PersonStanding, Shirt, PawPrint, Scale, TrendingUp, Brain, Clock, Puzzle, Quote, Link2, Activity, Palette, Feather,
  Blocks, Shapes, Gauge, Gem, Hash,
};

/** Les thèmes publiés par le créateur (ou ceux d'origine). */
export function useThemes(): Theme[] {
  const r = useResolu("langues");
  const langue = useLangue();
  // Une autre langue que l'anglais apporte ses propres thèmes (l'arabe) ; sinon, ceux du créateur ou d'origine.
  if (langue.themes) return langue.themes;
  return r?.themes ?? THEMES;
}

/** Les mots par fréquence (l'arabe), cent par cent ; aucun pour l'anglais. */
export function useBandes(): Theme[] {
  return useLangue().bandes ?? [];
}

/** Tous les mots de la langue, chacun une seule fois : ceux des thèmes, puis ceux des tranches de fréquence. */
export function useToutesLesEntrees(): Entree[] {
  const themes = useThemes();
  const bandes = useBandes();
  return useMemo(() => {
    const vus = new Set<string>();
    return [...themes, ...bandes].flatMap((t) => t.entrees).filter((e) => !vus.has(e.id) && !!vus.add(e.id));
  }, [themes, bandes]);
}

export type Progres = { total: number; nouveau: number; enCours: number; appris: number; maitrise: number; dus: number };

export function progresDe(ids: string[], cartes: Map<string, Carte>, maintenant = Date.now()): Progres {
  const p: Progres = { total: ids.length, nouveau: 0, enCours: 0, appris: 0, maitrise: 0, dus: 0 };
  for (const id of ids) {
    const c = cartes.get(id);
    const m = maitrise(c);
    if (m === "nouveau") p.nouveau++;
    else if (m === "en-cours") p.enCours++;
    else if (m === "appris") p.appris++;
    else p.maitrise++;
    if (estDue(c, maintenant)) p.dus++;
  }
  return p;
}

/** Barre de progression en trois teintes : maîtrisé, appris, en cours. */
export function BarreProgres({ p, fine }: { p: Progres; fine?: boolean }) {
  const pc = (n: number) => `${(n / Math.max(1, p.total)) * 100}%`;
  return (
    <span className="lg-progres" data-fine={fine || undefined} role="img" aria-label={`${p.maitrise} maîtrisés, ${p.appris} appris, ${p.enCours} en cours sur ${p.total}`}>
      <i data-m="maitrise" style={{ width: pc(p.maitrise) }} />
      <i data-m="appris" style={{ width: pc(p.appris) }} />
      <i data-m="en-cours" style={{ width: pc(p.enCours) }} />
    </span>
  );
}

const NOMS_MAITRISE: Record<Maitrise, string> = { nouveau: "Nouveau", "en-cours": "En cours", appris: "Appris", maitrise: "Maîtrisé" };

export function Pastille({ m }: { m: Maitrise }) {
  const n = { nouveau: 0, "en-cours": 1, appris: 2, maitrise: 3 }[m];
  return (
    <span className="lg-pastille" data-m={m} title={NOMS_MAITRISE[m]} aria-label={NOMS_MAITRISE[m]}>
      {[0, 1, 2].map((k) => (
        <i key={k} data-plein={k < n || undefined} />
      ))}
    </span>
  );
}

type Props = { themeId: string | null; onOuvrir: (id: string | null) => void; lancer: (l: Lancement) => void };

export function Vocabulaire({ themeId, onOuvrir, lancer }: Props) {
  const themes = useThemes();
  const bandes = useBandes();
  if (themeId === "faux-amis") return <FauxAmis onRetour={() => onOuvrir(null)} />;
  const theme = themeId ? (themes.find((t) => t.id === themeId) ?? bandes.find((t) => t.id === themeId)) : undefined;
  if (theme) return <DetailTheme theme={theme} onRetour={() => onOuvrir(null)} lancer={lancer} />;
  return <Themes onOuvrir={onOuvrir} lancer={lancer} />;
}

function Themes({ onOuvrir, lancer }: Pick<Props, "onOuvrir" | "lancer">) {
  const { cartes } = useDonnees();
  const langue = useLangue();
  const themes = useThemes();
  const t = useTextes("langues");
  const [choisis, setChoisis] = useState<Set<string>>(() => new Set());
  const [niveaux, setNiveaux] = useState<Set<Niveau>>(() => new Set());
  const [affichage, setAffichage] = useState<Affichage>("tous");

  const toutes = useToutesLesEntrees();
  const bandes = useBandes();
  const correspond = (e: Entree) => {
    if (niveaux.size && !niveaux.has(e.niveau)) return false;
    if (affichage === "tous") return true;
    const nouveau = maitrise(cartes.get(e.id)) === "nouveau";
    return affichage === "nouveaux" ? nouveau : !nouveau;
  };
  const visibles = choisis.size ? themes.filter((x) => choisis.has(x.id)) : themes;
  const selection = visibles.flatMap((x) => x.entrees.filter(correspond));
  const filtre = choisis.size > 0 || niveaux.size > 0 || affichage !== "tous";
  const p = progresDe(
    selection.map((e) => e.id),
    cartes,
  );
  const elements = selection.map(elementDEntree);
  const reserve = visibles.flatMap((x) => x.entrees).map(elementDEntree);
  const titre = filtre ? "Ma sélection" : "Tous les thèmes";
  const vide = selection.length === 0;
  const parNiveau = (n: Niveau) => visibles.reduce((k, x) => k + x.entrees.filter((e) => e.niveau === n).length, 0);
  const effacer = () => {
    setChoisis(new Set());
    setNiveaux(new Set());
    setAffichage("tous");
  };

  return (
    <section aria-labelledby="titre-vocabulaire">
      <div className="lg-section-tete">
        <div>
          <h2 id="titre-vocabulaire" className="lg-titre">
            {t("vocabulaire.titre")}
          </h2>
          <p className="lg-chapo">
            {t("vocabulaire.chapo", { mots: toutes.length.toLocaleString("fr-FR"), themes: themes.length })}
          </p>
        </div>
      </div>

      {bandes.length > 0 && <ParFrequence bandes={bandes} onOuvrir={onOuvrir} />}

      {langue.code === "en" && (
      <button type="button" className="fa-bandeau" onClick={() => onOuvrir("faux-amis")}>
        <span className="fa-bandeau-paire" aria-hidden="true">
          <span lang="en">actually</span>≠<span>actuellement</span>
        </span>
        <span>
          <strong>Les faux amis</strong>
          <small>Les {FAUX_AMIS.length} pièges des francophones, leur vrai sens et un quiz pour ne plus jamais s&apos;y tromper.</small>
        </span>
      </button>
      )}

      <div className="lg-composer" role="region" aria-labelledby="titre-composer">
        <div className="lg-composer-tete">
          <h3 id="titre-composer" className="lg-composer-titre">
            Composer ma séance
          </h3>
          <p className="lg-composer-compte" aria-live="polite">
            <strong>{selection.length}</strong> {selection.length > 1 ? "mots retenus" : "mot retenu"}
            {p.dus > 0 && <span className="lg-badge">{p.dus} à revoir</span>}
          </p>
        </div>

        <div className="lg-composer-ligne">
          <span className="lg-composer-libelle" id="lib-mots">
            Mots
          </span>
          <div className="lg-filtres" role="group" aria-labelledby="lib-mots">
            {AFFICHAGES.map(([valeur, libelle]) => (
              <button key={valeur} type="button" className="lg-filtre" aria-pressed={affichage === valeur} onClick={() => setAffichage(valeur)}>
                {libelle}
              </button>
            ))}
          </div>
        </div>

        <div className="lg-composer-ligne">
          <span className="lg-composer-libelle" id="lib-niveaux">
            Niveaux
          </span>
          <div className="lg-filtres" role="group" aria-labelledby="lib-niveaux">
            <button type="button" className="lg-filtre" aria-pressed={niveaux.size === 0} onClick={() => setNiveaux(new Set())}>
              Tous
            </button>
            {NIVEAUX.map((n) => (
              <button key={n} type="button" className="lg-filtre" aria-pressed={niveaux.has(n)} onClick={() => setNiveaux((x) => bascule(x, n))}>
                {n}
                <small>{parNiveau(n)}</small>
              </button>
            ))}
          </div>
        </div>

        <details className="lg-composer-ligne lg-composer-themes">
          <summary className="lg-composer-libelle">
            Thèmes
            <span className="lg-composer-resume">{choisis.size ? `${choisis.size} choisi${choisis.size > 1 ? "s" : ""}` : "tous"}</span>
          </summary>
          <div className="lg-filtres" role="group" aria-label="Thèmes">
            <button type="button" className="lg-filtre" aria-pressed={choisis.size === 0} onClick={() => setChoisis(new Set())}>
              Tous les thèmes
            </button>
            {themes.map((x) => {
              const Icone = ICONES_THEMES[x.icone] ?? Layers;
              return (
                <button key={x.id} type="button" className="lg-filtre" aria-pressed={choisis.has(x.id)} onClick={() => setChoisis((c) => bascule(c, x.id))}>
                  <Icone className="size-3.5" aria-hidden="true" />
                  {x.nom}
                </button>
              );
            })}
          </div>
        </details>

        <div className="lg-composer-pied">
          {filtre ? (
            <button type="button" className="lg-retour-lien" onClick={effacer}>
              Effacer les filtres
            </button>
          ) : (
            <span />
          )}
          <div className="lg-section-actions">
            <button type="button" className="bouton" disabled={vide} onClick={() => lancer({ titre, elements, reserve, mode: "cartes" })}>
              <Layers className="size-4" aria-hidden="true" />
              Cartes mémoire
            </button>
            <button type="button" className="bouton bouton-principal" disabled={vide} onClick={() => lancer({ titre, elements, reserve, mode: "guidee" })}>
              <Play className="size-4" fill="currentColor" aria-hidden="true" />
              {p.dus ? `Réviser ${p.dus} mot${p.dus > 1 ? "s" : ""}` : filtre ? "Lancer ma séance" : "Séance du jour"}
            </button>
          </div>
        </div>
        {vide && <p className="lg-legende">Aucun mot ne correspond à ces filtres.</p>}
      </div>

      <Classement />

      <ul className="lg-themes">
        {visibles.map((t) => {
          const pt = progresDe(
            t.entrees.map((e) => e.id),
            cartes,
          );
          const retenus = filtre ? t.entrees.filter(correspond).length : null;
          const Icone = ICONES_THEMES[t.icone] ?? Layers;
          const vus = pt.total - pt.nouveau;
          return (
            <li key={t.id}>
              <button type="button" className="lg-theme" data-eteint={retenus === 0 || undefined} onClick={() => onOuvrir(t.id)}>
                <span className="lg-theme-icone" aria-hidden="true">
                  <Icone className="size-6" strokeWidth={1.5} />
                </span>
                <span className="lg-theme-nom">{t.nom}</span>
                <span className="lg-theme-desc">{t.description}</span>
                <span className="lg-theme-pied">
                  <BarreProgres p={pt} fine />
                  <span className="lg-theme-chiffres">
                    {retenus !== null ? `${retenus} / ${pt.total} mots retenus` : vus ? `${pt.appris + pt.maitrise}/${pt.total} appris` : `${pt.total} mots`}
                    {pt.dus > 0 && <span className="lg-badge">{pt.dus} à revoir</span>}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Le niveau le plus représenté d'une liste de mots (« A1 », « B2 »…). */
function niveauDominant(entrees: Entree[]): Niveau {
  const n = new Map<Niveau, number>();
  for (const e of entrees) n.set(e.niveau, (n.get(e.niveau) ?? 0) + 1);
  return [...n.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "A1";
}

/**
 * Les mots par fréquence : du plus courant au plus rare, cent par cent. La première tranche pas encore
 * apprise (moins de 80 % de mots appris) est proposée en premier ; chaque tranche s'ouvre comme un thème.
 */
function ParFrequence({ bandes, onOuvrir }: { bandes: Theme[]; onOuvrir: (id: string) => void }) {
  const { cartes } = useDonnees();
  const progres = bandes.map((b) =>
    progresDe(
      b.entrees.map((e) => e.id),
      cartes,
    ),
  );
  const total = progres.reduce((n, p) => n + p.total, 0);
  const appris = progres.reduce((n, p) => n + p.appris + p.maitrise, 0);
  const ici = Math.max(
    0,
    progres.findIndex((p) => p.appris + p.maitrise < p.total * 0.8),
  );
  const global: Progres = progres.reduce((a, p) => ({ total: a.total + p.total, nouveau: a.nouveau + p.nouveau, enCours: a.enCours + p.enCours, appris: a.appris + p.appris, maitrise: a.maitrise + p.maitrise, dus: a.dus + p.dus }), { total: 0, nouveau: 0, enCours: 0, appris: 0, maitrise: 0, dus: 0 });
  const tuile = (k: number) => {
    const b = bandes[k];
    const p = progres[k];
    const debut = bandes.slice(0, k).reduce((n, x) => n + x.entrees.length, 0) + 1;
    return (
      <li key={b.id}>
        <button type="button" className="lg-freq-tuile" data-ici={k === ici || undefined} onClick={() => onOuvrir(b.id)} aria-label={`${b.nom}, niveau ${niveauDominant(b.entrees)}, ${p.appris + p.maitrise} appris sur ${p.total}`}>
          <span className="lg-freq-rangs">
            {debut}–{debut + b.entrees.length - 1}
          </span>
          <span className="lg-freq-niveau">{niveauDominant(b.entrees)}</span>
          <BarreProgres p={p} fine />
          {p.dus > 0 && <span className="lg-badge">{p.dus}</span>}
        </button>
      </li>
    );
  };
  const proches = [ici, ici + 1, ici + 2].filter((k) => k < bandes.length);
  return (
    <section className="lg-freq" aria-labelledby="titre-frequence">
      <div className="lg-freq-tete">
        <Gauge className="size-6" aria-hidden="true" />
        <div>
          <h3 id="titre-frequence" className="lg-freq-titre">
            Les {total.toLocaleString("fr-FR")} mots par fréquence
          </h3>
          <p className="lg-freq-texte">Du plus courant au plus rare, cent par cent. Les 1&nbsp;000 premiers suffisent pour l&apos;essentiel d&apos;un texte simple&nbsp;; avec les 4&nbsp;000 premiers, tu lis la presse.</p>
        </div>
      </div>
      <div className="lg-freq-bilan">
        <BarreProgres p={global} />
        <span>
          <strong>{appris.toLocaleString("fr-FR")}</strong> appris sur {total.toLocaleString("fr-FR")}
        </span>
      </div>
      <button type="button" className="bouton bouton-principal lg-freq-continuer" onClick={() => onOuvrir(bandes[ici].id)}>
        <Play className="size-4" fill="currentColor" aria-hidden="true" />
        {appris ? "Continuer" : "Commencer"} : {bandes[ici].nom.toLowerCase()}
      </button>
      <ul className="lg-freq-tuiles" aria-label="Les tranches suivantes">
        {proches.map(tuile)}
      </ul>
      <details className="lg-freq-toutes">
        <summary>Toutes les tranches ({bandes.length}), du A1 au C2</summary>
        <ul className="lg-freq-tuiles">{bandes.map((_, k) => tuile(k))}</ul>
      </details>
    </section>
  );
}

/** Ajoute ou retire une valeur d'une sélection à cases multiples. */
function bascule<T>(s: Set<T>, v: T): Set<T> {
  const r = new Set(s);
  if (r.has(v)) r.delete(v);
  else r.add(v);
  return r;
}

/** Quels mots afficher : les nouveaux, ceux en cours de révision (répétition espacée), ou les deux. */
type Affichage = "tous" | "nouveaux" | "revision";
const AFFICHAGES: [Affichage, string][] = [
  ["tous", "Les deux"],
  ["nouveaux", "Nouveaux mots"],
  ["revision", "En révision"],
];

const NATURES_AFFICHEES: Nature[] = ["nom", "verbe", "adjectif", "adverbe", "expression", "préposition", "pronom", "conjonction", "déterminant"];

/** Ajoute ou retire une nature de la sélection (plusieurs natures peuvent être cochées). */
function basculerNature(s: Set<Nature>, n: Nature): Set<Nature> {
  const r = new Set(s);
  if (r.has(n)) r.delete(n);
  else r.add(n);
  return r;
}

/** Ajoute ou retire un niveau de la sélection (plusieurs niveaux peuvent être cochés à la fois). */
function basculer(s: Set<Niveau>, n: Niveau): Set<Niveau> {
  const r = new Set(s);
  if (r.has(n)) r.delete(n);
  else r.add(n);
  return r;
}

function DetailTheme({ theme, onRetour, lancer }: { theme: Theme; onRetour: () => void; lancer: (l: Lancement) => void }) {
  const langue = useLangue();
  const cible = useCible();
  const { cartes, mots } = useDonnees();
  const [niveaux, setNiveaux] = useState<Set<Niveau>>(() => new Set());
  const [affichage, setAffichage] = useState<Affichage>("tous");
  const [natures, setNatures] = useState<Set<Nature>>(() => new Set());
  const naturesDuTheme = useMemo(() => NATURES_AFFICHEES.filter((n) => theme.entrees.some((e) => e.nature === n)), [theme]);
  const filtre = niveaux.size > 0 || natures.size > 0 || affichage !== "tous";
  const entrees = useMemo(
    () =>
      theme.entrees.filter((e) => {
        if (niveaux.size && !niveaux.has(e.niveau)) return false;
        if (natures.size && !natures.has(e.nature)) return false;
        const m = maitrise(cartes.get(e.id));
        if (affichage === "nouveaux") return m === "nouveau";
        if (affichage === "revision") return m !== "nouveau";
        return true;
      }),
    [theme, niveaux, natures, affichage, cartes],
  );
  const p = progresDe(
    entrees.map((e) => e.id),
    cartes,
  );
  const Icone = ICONES_THEMES[theme.icone] ?? Layers;
  const elements = entrees.map(elementDEntree);
  const reserve = theme.entrees.map(elementDEntree);
  const titre = niveaux.size ? `${theme.nom} (${NIVEAUX.filter((n) => niveaux.has(n)).join(", ")})` : theme.nom;
  const vide = entrees.length === 0;
  const dansDico = new Set(mots.map((m) => m.en.toLowerCase()));

  return (
    <section aria-labelledby="titre-theme">
      <button type="button" className="lg-retour-lien" onClick={onRetour}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        Tous les thèmes
      </button>
      <div className="lg-theme-entete">
        <span className="lg-theme-icone lg-theme-icone-grande" aria-hidden="true">
          <Icone className="size-8" strokeWidth={1.4} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 id="titre-theme" className="lg-titre">
            {theme.nom}
          </h2>
          <p className="lg-chapo">{theme.description}</p>
          <div className="mt-4 max-w-md">
            <BarreProgres p={p} />
            <p className="lg-legende">
              <span data-m="maitrise">{p.maitrise} maîtrisés</span>
              <span data-m="appris">{p.appris} appris</span>
              <span data-m="en-cours">{p.enCours} en cours</span>
              <span>{p.nouveau} nouveaux</span>
            </p>
          </div>
        </div>
      </div>

      <div className="lg-lancements">
        <button type="button" className="lg-lancement" data-principal="" disabled={vide} onClick={() => lancer({ titre, elements, reserve, mode: "guidee" })}>
          <Play className="size-5" fill="currentColor" aria-hidden="true" />
          <span>
            <strong>Séance guidée</strong>
            <small>{p.dus ? `${p.dus} à revoir, puis de nouveaux mots` : p.nouveau ? "Découvrir 5 nouveaux mots, puis les exercer" : "Tout est à jour"}</small>
          </span>
        </button>
        <button type="button" className="lg-lancement" disabled={vide} onClick={() => lancer({ titre, elements, reserve, mode: "cartes" })}>
          <Layers className="size-5" aria-hidden="true" />
          <span>
            <strong>Cartes mémoire</strong>
            <small>Recto {langue.nom.toLowerCase()}, verso français, à toi de juger</small>
          </span>
        </button>
        <button type="button" className="lg-lancement" disabled={vide} onClick={() => lancer({ titre, elements, reserve, mode: "guidee", libre: true })}>
          <Shuffle className="size-5" aria-hidden="true" />
          <span>
            <strong>Entraînement libre</strong>
            <small>Des exercices sur tout le thème, même à jour</small>
          </span>
        </button>
      </div>

      <div className="lg-filtres" role="group" aria-label="Niveaux CECRL">
        <button type="button" className="lg-filtre" aria-pressed={niveaux.size === 0} onClick={() => setNiveaux(new Set())}>
          Tous niveaux
        </button>
        {NIVEAUX.map((n) => (
          <button key={n} type="button" className="lg-filtre" aria-pressed={niveaux.has(n)} onClick={() => setNiveaux((s) => basculer(s, n))}>
            {n}
            <small>{theme.entrees.filter((e) => e.niveau === n).length}</small>
          </button>
        ))}
      </div>
      <div className="lg-filtres" role="group" aria-label="Type de mots">
        {AFFICHAGES.map(([valeur, libelle]) => (
          <button key={valeur} type="button" className="lg-filtre" aria-pressed={affichage === valeur} onClick={() => setAffichage(valeur)}>
            {libelle}
          </button>
        ))}
      </div>
      <div className="lg-filtres" role="group" aria-label="Nature du mot">
        {naturesDuTheme.map((n) => (
          <button key={n} type="button" className="lg-filtre" aria-pressed={natures.has(n)} onClick={() => setNatures((s) => basculerNature(s, n))}>
            {n}
            <small>{theme.entrees.filter((e) => e.nature === n).length}</small>
          </button>
        ))}
      </div>
      {filtre && (
        <button
          type="button"
          className="lg-retour-lien"
          onClick={() => {
            setNiveaux(new Set());
            setNatures(new Set());
            setAffichage("tous");
          }}
        >
          Effacer les filtres
        </button>
      )}

      <ul className="lg-liste-mots">
        {entrees.map((e) => {
          const m = maitrise(cartes.get(e.id));
          const ajoute = dansDico.has(e.en.toLowerCase());
          return (
            <li key={e.id} className="lg-ligne-mot">
              <Pastille m={m} />
              <div className="min-w-0 flex-1">
                <p className="lg-ligne-en" {...cible(e.en)}>
                  {e.en}
                  <span className="lg-ligne-api">{e.api}</span>
                </p>
                <p className="lg-ligne-fr">{e.fr}</p>
                <p className="lg-ligne-ex" {...cible(e.exEn)}>
                  {e.exEn}
                </p>
              </div>
              <span className="lg-niveau">{e.niveau}</span>
              {voixDisponible() && (
                <button type="button" className="bouton-icone" aria-label={`Écouter « ${e.en} »`} onClick={() => void parler(e.en, undefined, undefined, { translit: e.api })}>
                  <Volume2 className="size-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                className="bouton-icone"
                aria-label={ajoute ? "Déjà dans ton dictionnaire" : `Ajouter « ${e.en} » à ton dictionnaire`}
                title={ajoute ? "Déjà dans ton dictionnaire" : "Ajouter à mon dictionnaire"}
                data-actif={ajoute || undefined}
                disabled={ajoute}
                onClick={() => ajouterMot(nouveauMot({ en: e.en, fr: e.fr, nature: e.nature, phrase: e.exEn, phraseFr: e.exFr }, { type: "theme", titre: theme.nom, ref: theme.id }))}
              >
                {ajoute ? <BookmarkCheck className="size-4" aria-hidden="true" /> : <BookmarkPlus className="size-4" aria-hidden="true" />}
              </button>
            </li>
          );
        })}
      </ul>
      {vide && <p className="lg-legende">Aucun mot ne correspond à ces filtres.</p>}
    </section>
  );
}
