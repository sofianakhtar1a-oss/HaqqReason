"use client";

import { ArrowRight, AudioLines, BookMarked, BookOpen, Ear, GraduationCap, Mic, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { carteLettre, lettreDe, LETTRES, PARCOURS_ALPHABET } from "@/lib/langues/arabe/alphabet";
import { elementDe, elementDEntree } from "@/lib/langues/dictionnaire";
import { cleJour, estDue, maitrise } from "@/lib/langues/srs";
import type { Entree } from "@/lib/langues/types";
import { useTextes } from "@/lib/modules/textes-client";
import { Journee } from "../Accueil";
import { useDonnees } from "../donnees";
import type { Lancement } from "../Seance";
import { BarreProgres, ICONES_THEMES, progresDe, useBandes, useThemes, useToutesLesEntrees } from "../Vocabulaire";
import { Ecouter } from "./outils";
import "./arabe.css";

/*
 * « Aujourd'hui » dans la maison de l'arabe : le mot du jour (vocalisé, lu à voix haute), la journée
 * (objectif, série, séance), l'alphabet (les lettres apprises, l'étape à reprendre), de quoi progresser
 * (apprendre à lire, lire tout seul, le tajwīd, règles, dictées, lectures), les thèmes en cours et le
 * dictionnaire.
 */

type Props = { lancer: (l: Lancement) => void; aller: (hash: string) => void };

/** Le même mot pour tout le monde, chaque jour (décalé de celui de l'anglais). */
function motDuJour(maintenant: number, entrees: Entree[]) {
  let h = 7;
  for (const c of `ar${cleJour(maintenant)}`) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  // Le mot du jour reste simple : un nom, un verbe ou un adjectif courant (A1 à B1).
  const simples = entrees.filter((e) => e.niveau === "A1" || e.niveau === "A2" || e.niveau === "B1");
  const liste = simples.length ? simples : entrees;
  return liste.length ? liste[h % liste.length] : null;
}

const APPRISE = new Set(["appris", "maitrise"]);

export function AccueilArabe({ lancer, aller }: Props) {
  const { cartes, mots } = useDonnees();
  const [maintenant] = useState(() => Date.now());
  const t = useTextes("langues");
  const themes = useThemes();
  const bandes = useBandes();
  // Tous les mots, chacun une fois : ceux des thèmes et ceux de la liste par fréquence.
  const toutes = useToutesLesEntrees();
  const mot = motDuJour(maintenant, toutes);
  const elements = useMemo(() => [...toutes.map(elementDEntree), ...mots.filter((m) => !m.passage).map(elementDe)], [mots, toutes]);
  const dus = elements.filter((e) => estDue(cartes.get(e.id), maintenant)).length;
  const enCours = [...themes, ...bandes]
    .map((x) => ({ t: x, p: progresDe(x.entrees.map((e) => e.id), cartes, maintenant) }))
    .sort((a, b) => b.p.dus - a.p.dus || b.p.total - b.p.nouveau - (a.p.total - a.p.nouveau))
    .slice(0, 4);

  return (
    <div className="lg-accueil ar-accueil">
      {mot && (
        <section className="lg-mot-du-jour ar-mdj" aria-labelledby="titre-mot-jour">
          <p id="titre-mot-jour" className="lg-etiquette">
            {t("accueil.motDuJour")}
          </p>
          <p className="ar-mdj-mot" lang="ar" dir="rtl">
            {mot.en}
          </p>
          <p className="lg-mdj-api">
            <span>{mot.api}</span>
            <span>{mot.nature}</span>
            <Ecouter texte={mot.en} libelle={mot.api} translit={mot.api} petit />
          </p>
          <p className="lg-mdj-fr">{mot.fr}</p>
          {mot.formes && (
            <p className="ar-mdj-formes">
              Pluriel ou formes : <span lang="ar" dir="rtl">{mot.formes}</span>
            </p>
          )}
          <figure className="lg-mdj-exemple">
            <blockquote lang="ar" dir="rtl">
              {mot.exEn}
            </blockquote>
            <figcaption>{mot.exFr}</figcaption>
          </figure>
        </section>
      )}

      <Journee lancer={lancer} elements={elements} dus={dus} maintenant={maintenant} />

      <AlphabetDuJour aller={aller} />

      <section className="lg-progresser" aria-labelledby="titre-progresser">
        <h2 id="titre-progresser" className="lg-sous-titre">
          Pour progresser
        </h2>
        <div className="lg-progresser-grille">
          <button type="button" className="lg-progresser-carte" onClick={() => aller("alphabet/lire")}>
            <GraduationCap className="size-6 text-accent" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="lg-progresser-etiquette">Apprendre à lire</span>
              <span className="lg-element-titre">Syllabe après syllabe</span>
              <span className="lg-element-infos">Voyelles, soukoun, chadda, lettres lunaires et solaires : chaque étape s&apos;écoute, puis s&apos;entraîne.</span>
            </span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
          <button type="button" className="lg-progresser-carte" onClick={() => aller("alphabet/lire/seul")}>
            <Mic className="size-6 text-accent" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="lg-progresser-etiquette">Lis tout seul</span>
              <span className="lg-element-titre">Des mots de 2 à 5 lettres et plus</span>
              <span className="lg-element-infos">De vrais mots, du plus court au plus long : lis-les à voix haute, puis touche un bouton pour entendre comment ils se lisent.</span>
            </span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
          <button type="button" className="lg-progresser-carte" onClick={() => aller("alphabet/tajwid")}>
            <AudioLines className="size-6 text-accent" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="lg-progresser-etiquette">Le tajwīd</span>
              <span className="lg-element-titre">Réciter le Coran selon Ḥafṣ</span>
              <span className="lg-element-infos">Toutes les règles, en couleurs, avec les temps d&apos;allongement et des exercices tirés du Coran.</span>
            </span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
          <button type="button" className="lg-progresser-carte" onClick={() => aller("regles")}>
            <Sparkles className="size-6 text-accent" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="lg-progresser-etiquette">Les règles</span>
              <span className="lg-element-titre">Conjugaison et grammaire</span>
              <span className="lg-element-infos">Le verbe, le nom, la phrase : des leçons de A1 à C2, avec des exercices.</span>
            </span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
          <button type="button" className="lg-progresser-carte" onClick={() => aller("ecouter/dictee/A1")}>
            <Ear className="size-6 text-accent" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="lg-progresser-etiquette">La dictée</span>
              <span className="lg-element-titre">Écrire ce que tu entends</span>
              <span className="lg-element-infos">Hamza, tāʾ marbūṭa, lettres solaires : chaque mot corrigé, puis la traduction.</span>
            </span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
          <button type="button" className="lg-progresser-carte" onClick={() => aller("lire")}>
            <BookOpen className="size-6 text-accent" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="lg-progresser-etiquette">Lire</span>
              <span className="lg-element-titre">Des histoires vocalisées</span>
              <span className="lg-element-infos">Touche un mot pour son sens ; chaque phrase se lit à voix haute et se traduit.</span>
            </span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className="lg-accueil-themes" aria-labelledby="titre-themes-accueil">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="titre-themes-accueil" className="lg-sous-titre">
            {t("accueil.themes")}
          </h2>
          <button type="button" className="lg-lien" onClick={() => aller("vocabulaire")}>
            Les {themes.length} thèmes
          </button>
        </div>
        <ul className="lg-mini-themes">
          {enCours.map(({ t: theme, p }) => {
            const Icone = ICONES_THEMES[theme.icone];
            return (
              <li key={theme.id}>
                <button type="button" className="lg-mini-theme" onClick={() => aller(`vocabulaire/${theme.id}`)}>
                  {Icone && <Icone className="size-5 text-accent" strokeWidth={1.5} aria-hidden="true" />}
                  <span className="min-w-0 flex-1">
                    <span className="lg-mini-theme-nom">{theme.nom}</span>
                    <BarreProgres p={p} fine />
                  </span>
                  {p.dus > 0 && <span className="lg-badge">{p.dus}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="lg-accueil-dico" aria-labelledby="titre-dico-accueil">
        <BookMarked className="size-6 text-accent" strokeWidth={1.4} aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <h2 id="titre-dico-accueil" className="font-display text-lg font-bold">
            {t("accueil.dico")}
          </h2>
          <p className="text-sm text-encre-douce">
            {mots.length ? `${mots.length} mot${mots.length > 1 ? "s" : ""} rangé${mots.length > 1 ? "s" : ""} depuis tes lectures et les thèmes.` : "Les mots que tu ranges en lisant ou depuis les thèmes t'attendront ici, avec leurs voyelles."}
          </p>
        </div>
        <button type="button" className="bouton" onClick={() => aller("dictionnaire")}>
          Ouvrir
        </button>
      </section>
    </div>
  );
}

/** L'alphabet du jour : la frise des lettres (apprises en couleur) et l'étape à reprendre. */
function AlphabetDuJour({ aller }: { aller: (hash: string) => void }) {
  const { cartes } = useDonnees();
  const etats = useMemo(() => new Map(LETTRES.map((l) => [l.id, maitrise(cartes.get(carteLettre(l.id)))])), [cartes]);
  const apprises = LETTRES.filter((l) => APPRISE.has(etats.get(l.id) ?? "nouveau")).length;
  const suivante = PARCOURS_ALPHABET.find((e) => e.lettres.some((l) => !APPRISE.has(etats.get(l) ?? "nouveau")));
  return (
    <section className="ar-alphabet-jour" aria-labelledby="titre-alphabet-jour">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="titre-alphabet-jour" className="lg-sous-titre">
          L&apos;alphabet
        </h2>
        <button type="button" className="lg-lien" onClick={() => aller("alphabet")}>
          {apprises} / {LETTRES.length} lettres
        </button>
      </div>
      <p className="ar-frise" lang="ar" dir="rtl" aria-label={`${apprises} lettres apprises sur ${LETTRES.length}`}>
        {LETTRES.map((l) => (
          <span key={l.id} data-etat={etats.get(l.id)} aria-hidden="true">
            {l.lettre}
          </span>
        ))}
      </p>
      {suivante ? (
        <button type="button" className="bouton bouton-principal w-full" onClick={() => aller(`alphabet/etape/${suivante.id}`)}>
          <GraduationCap className="size-4" aria-hidden="true" />
          {apprises ? "Continuer" : "Commencer"} : étape {suivante.id}, {suivante.titre.toLowerCase()}
          <span lang="ar" dir="rtl" className="ar-frise-etape">
            {suivante.lettres.map((id) => lettreDe(id)!.lettre).join(" ")}
          </span>
        </button>
      ) : (
        <button type="button" className="bouton w-full" onClick={() => aller("alphabet/quiz")}>
          <Sparkles className="size-4" aria-hidden="true" />
          Tout l&apos;alphabet est appris : un quiz pour l&apos;entretenir
        </button>
      )}
    </section>
  );
}
