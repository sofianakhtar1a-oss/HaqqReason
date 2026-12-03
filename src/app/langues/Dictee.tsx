"use client";

import { ArrowLeft, ArrowRight, AudioLines, BookOpenText, Check, Ear, Lightbulb, List, LoaderCircle, Play, RotateCcw, Shuffle, Square, Turtle, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MarquePremium } from "@/components/premium/MarquePremium";
import { chargerDictee, chargerDictees, chargerSurprise, DICTEES_LONGUES_PAR_NIVEAU, DICTEES_PAR_NIVEAU, type DicteeNumerotee, DicteeReservee, type LangueDictee, serieDicteeNumero, type TitreDictee } from "@/lib/langues/dictees";
import { NOMBRE_PHRASES as PHRASES_SURPRISE } from "@/lib/langues/dictees/surprise";
import { motsDe } from "@/lib/langues/histoires/texte";
import { NIVEAUX, type Niveau } from "@/lib/langues/types";
import { parler, taire, voixDisponible } from "@/lib/langues/voix";
import { enregistrerSerie, useSuivi } from "@/lib/regles/suivi";
import { differences } from "@/lib/regles/verifier";
import { ClavierArabe, useClavierOuvert } from "./arabe/Clavier";
import { SansVoixArabe, useVoixArabe } from "./arabe/outils";
import { useCible, useLangue } from "./contexte";
import "./dictee.css";

/*
 * Les dictées : une phrase anglaise lue par la voix du navigateur, on l'écrit, puis la correction mot à mot
 * (juste, en trop, oublié) et la traduction. Deux sortes : les 20 dictées numérotées de chaque niveau (un
 * petit texte de 8 phrases, que l'on choisit librement), et la dictée surprise (six phrases tirées au
 * hasard des histoires du niveau).
 */

export const NOMBRE_PHRASES = PHRASES_SURPRISE;
export const serieDictee = (niveau: Niveau, langue: LangueDictee = "en") => (langue === "ar" ? `d:ar:${niveau}` : `d:${niveau}`);

/** La langue des dictées : celle de la maison (l'arabe a ses dictées, l'anglais les siennes). */
function useLangueDictee(): LangueDictee {
  return useLangue().code === "ar" ? "ar" : "en";
}

type PhraseDictee = { en: string; fr: string };

type Resultat = { ecrit: string; justes: number; total: number };

/** Le niveau choisi en dernier dans la liste des dictées (gardé sur l'appareil, pour chaque langue). */
const CLE_NIVEAU = "truchement:dictees:niveau";
const cleNiveau = (langue: LangueDictee) => (langue === "ar" ? `${CLE_NIVEAU}:ar` : CLE_NIVEAU);

/** Les vitesses de lecture de la dictée (la dernière choisie est gardée sur l'appareil). */
const VITESSES = [
  { id: "normale", nom: "Normale", taux: 0.9 },
  { id: "lente", nom: "Lente", taux: 0.68 },
  { id: "tres-lente", nom: "Très lente", taux: 0.5 },
] as const;
type Vitesse = (typeof VITESSES)[number]["id"];
const CLE_VITESSE = "truchement:dictees:vitesse";

function vitesseGardee(): Vitesse {
  try {
    const v = localStorage.getItem(CLE_VITESSE);
    if (VITESSES.some((x) => x.id === v)) return v as Vitesse;
  } catch {
    // stockage indisponible : la vitesse normale
  }
  return "normale";
}

/**
 * Les morceaux d'une phrase, comme les lit un professeur qui dicte : des groupes de deux à quatre
 * mots, coupés aux virgules ; un dernier mot tout seul rejoint le morceau d'avant.
 */
export function morceaux(phrase: string, taille = 4): string[] {
  const groupes: string[][] = [];
  let g: string[] = [];
  for (const m of phrase.trim().split(/\s+/).filter(Boolean)) {
    g.push(m);
    if (/[,،;؛:]$/.test(m) || g.length >= taille) {
      groupes.push(g);
      g = [];
    }
  }
  if (g.length) {
    if (g.length === 1 && groupes.length) groupes[groupes.length - 1].push(...g);
    else groupes.push(g);
  }
  return groupes.map((x) => x.join(" "));
}

type Lecture = { sorte: "morceaux" | "texte"; i: number; total: number };

/**
 * La voix de la dictée : une phrase (à la vitesse choisie, ou plus lentement), la phrase par
 * morceaux avec le temps d'écrire entre deux, ou tout le texte d'un trait. Une nouvelle lecture
 * interrompt la précédente.
 */
function useLecteur() {
  const [vitesse, setVitesse] = useState<Vitesse>(vitesseGardee);
  const [lecture, setLecture] = useState<Lecture | null>(null);
  const jeton = useRef(0);
  const taux = VITESSES.find((v) => v.id === vitesse)?.taux ?? 0.9;
  useEffect(() => {
    const j = jeton;
    return () => {
      j.current++;
      taire();
    };
  }, []);
  const choisirVitesse = (v: Vitesse) => {
    setVitesse(v);
    try {
      localStorage.setItem(CLE_VITESSE, v);
    } catch {
      // stockage indisponible : le choix vaut pour cette visite
    }
  };
  const arreter = () => {
    jeton.current++;
    setLecture(null);
    taire();
  };
  const lire = (texte: string, plusLent = false) => {
    jeton.current++;
    setLecture(null);
    void parler(texte, plusLent ? Math.max(0.4, taux - 0.22) : taux);
  };
  const enchainer = async (sorte: Lecture["sorte"], bouts: string[]) => {
    const moi = ++jeton.current;
    for (let i = 0; i < bouts.length; i++) {
      if (jeton.current !== moi) return;
      setLecture({ sorte, i, total: bouts.length });
      await parler(bouts[i], taux);
      if (jeton.current !== moi) return;
      // Par morceaux : le temps d'écrire le morceau (plus long si la voix est lente) ; le texte entier : un souffle.
      const pause = sorte === "morceaux" ? (900 + 380 * bouts[i].split(/\s+/).length) / taux : 650;
      if (i < bouts.length - 1) await new Promise((r) => setTimeout(r, pause));
    }
    if (jeton.current === moi) setLecture(null);
  };
  return { vitesse, choisirVitesse, lecture, lire, arreter, parMorceaux: (phrase: string) => void enchainer("morceaux", morceaux(phrase)), toutLeTexte: (phrases: string[]) => void enchainer("texte", phrases) };
}
type Lecteur = ReturnType<typeof useLecteur>;

/** Les boutons de la voix : la vitesse, les morceaux, tout le texte, et ce qui se lit en ce moment. */
function OutilsEcoute({ lecteur, phrase, texte, voix }: { lecteur: Lecteur; phrase: string; texte: string[]; voix: boolean }) {
  const { vitesse, choisirVitesse, lecture, arreter, parMorceaux, toutLeTexte } = lecteur;
  return (
    <div className="dc-outils-ecoute">
      <fieldset className="dc-vitesses">
        <legend>Vitesse de la voix</legend>
        {VITESSES.map((v) => (
          <label key={v.id}>
            <input type="radio" name="dc-vitesse" value={v.id} checked={vitesse === v.id} onChange={() => choisirVitesse(v.id)} />
            <span>{v.nom}</span>
          </label>
        ))}
      </fieldset>
      <div className="dc-lectures">
        <button type="button" className="bouton bouton-petit" onClick={() => parMorceaux(phrase)} disabled={!voix}>
          <AudioLines className="size-4" aria-hidden="true" />
          Par morceaux
        </button>
        {texte.length > 1 && (
          <button type="button" className="bouton bouton-petit" onClick={() => toutLeTexte(texte)} disabled={!voix}>
            <BookOpenText className="size-4" aria-hidden="true" />
            Tout le texte
          </button>
        )}
      </div>
      {lecture && (
        <p className="dc-lecture" role="status">
          <span className="dc-lecture-onde" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="flex-1">{lecture.sorte === "morceaux" ? `Morceau ${lecture.i + 1} sur ${lecture.total}` : `Tout le texte : phrase ${lecture.i + 1} sur ${lecture.total}`}</span>
          <button type="button" className="bouton bouton-petit" onClick={arreter}>
            <Square className="size-3.5" fill="currentColor" aria-hidden="true" />
            Arrêter
          </button>
        </p>
      )}
    </div>
  );
}

export function Dictee({ niveau, numero, longue = false, onFermer, onOuvrirNumero }: { niveau: Niveau; numero?: number; longue?: boolean; onFermer: () => void; onOuvrirNumero?: (n: number) => void }) {
  const [phrases, setPhrases] = useState<PhraseDictee[] | null>(null);
  const [fiche, setFiche] = useState<DicteeNumerotee | null>(null);
  const [voirPiege, setVoirPiege] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [n, setN] = useState(0);
  const [valeur, setValeur] = useState("");
  const [resultats, setResultats] = useState<Resultat[]>([]);
  const [corrige, setCorrige] = useState(false);
  const [tour, setTour] = useState(0);
  const [termine, setTermine] = useState(false);
  const champ = useRef<HTMLTextAreaElement>(null);
  const langue = useLangueDictee();
  const arabe = langue === "ar";
  const voixArabe = useVoixArabe();
  const [clavier] = useClavierOuvert();
  const voix = arabe ? voixDisponible() && voixArabe : voixDisponible();
  const lecteur = useLecteur();
  // La fermeture, gardée à part : la changer ne doit pas relancer le chargement (ni recompter une dictée).
  const fermer = useRef(onFermer);
  useEffect(() => {
    fermer.current = onFermer;
  }, [onFermer]);

  useEffect(() => {
    let vivant = true;
    // Réservée à Premium (ou essais utilisés) : la fenêtre Premium est ouverte, on revient à la liste.
    const refus = (e: unknown, message: string) => {
      if (!vivant) return;
      if (e instanceof DicteeReservee) fermer.current();
      else setErreur(e instanceof Error && e.message ? e.message : message);
    };
    if (numero) {
      // Une dictée numérotée : toujours le même texte, choisi dans la liste du niveau.
      chargerDictee(niveau, numero, langue, longue).then(
        (d) => {
          if (!vivant) return;
          setFiche(d);
          setPhrases(d.phrases.map(([en, fr]) => ({ en, fr })));
        },
        (e) => refus(e, "La dictée n'a pas pu se charger. Vérifie ta connexion."),
      );
    } else
      chargerSurprise(niveau, langue).then(
        (p) => vivant && (p.length ? setPhrases(p) : setErreur("Aucune phrase n'est disponible pour ce niveau.")),
        (e) => refus(e, "Les phrases n'ont pas pu se charger. Vérifie ta connexion."),
      );
    return () => {
      vivant = false;
      taire();
    };
  }, [niveau, numero, tour, langue, longue]);

  const phrase = phrases?.[n];
  const ecouter = (lent = false) => phrase && lecteur.lire(phrase.en, lent);
  const fini = termine;

  const verifier = () => {
    if (!phrase || !valeur.trim()) return;
    const d = differences(valeur, phrase.en);
    const total = motsDe(phrase.en).length;
    const justes = d.filter((m) => m.etat === "pareil").length;
    setResultats((r) => [...r, { ecrit: valeur, justes, total }]);
    setCorrige(true);
    if (n === (phrases?.length ?? 0) - 1) {
      const tous = [...resultats, { ecrit: valeur, justes, total }];
      enregistrerSerie(numero ? serieDicteeNumero(niveau, numero, langue, longue) : serieDictee(niveau, langue), { juste: tous.reduce((s, x) => s + x.justes, 0), total: tous.reduce((s, x) => s + x.total, 0) });
    }
  };

  const suivante = () => {
    if (phrases && n >= phrases.length - 1) {
      setTermine(true);
      return;
    }
    setN((x) => x + 1);
    setValeur("");
    setCorrige(false);
    // Le geste qui passe à la phrase suivante lance aussi la voix (les navigateurs l'exigent).
    const p = phrases?.[n + 1];
    if (p) lecteur.lire(p.en);
    setTimeout(() => champ.current?.focus(), 50);
  };

  return (
    <section className="dc" aria-labelledby="titre-dictee">
      <button type="button" className="hs-retour dc-retour" onClick={onFermer} aria-label={numero ? "Toutes les dictées" : "Écouter"}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        <span>{numero ? "Toutes les dictées" : "Écouter"}</span>
      </button>
      <div className="dc-tete" data-niveau={niveau}>
        <Ear className="size-7" aria-hidden="true" />
        <div>
          <p className="dc-niveau">{numero ? `Dictée ${longue ? "longue " : ""}n° ${numero}${fiche ? ` · ${fiche.titre}` : ""} · niveau ${niveau}` : `Dictée surprise · niveau ${niveau}`}</p>
          <h2 id="titre-dictee" className="dc-titre">
            {fini ? "Ta dictée est finie" : phrases ? `Phrase ${n + 1} sur ${phrases.length}` : "La dictée se prépare"}
          </h2>
        </div>
      </div>
      {fiche && !fini && (
        <div className="dc-piege">
          <button type="button" className="dc-piege-bouton" aria-expanded={voirPiege} onClick={() => setVoirPiege((v) => !v)}>
            <Lightbulb className="size-4" aria-hidden="true" />
            {voirPiege ? "Cacher le piège" : "Le piège de cette dictée"}
          </button>
          {voirPiege && <p className="dc-piege-texte">{fiche.piege}</p>}
        </div>
      )}

      {!voix && (arabe && voixDisponible() ? <SansVoixArabe /> : <p className="lg-erreur">Ton navigateur ne sait pas lire à voix haute : essaie avec Chrome, Edge ou Safari.</p>)}
      {erreur ? (
        <p className="lg-erreur" role="alert">
          {erreur}
        </p>
      ) : !phrases || !phrase ? (
        <p className="dc-charge" role="status">
          <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
          Les phrases se choisissent…
        </p>
      ) : fini ? (
        <Bilan
          phrases={phrases}
          resultats={resultats}
          numero={numero}
          piege={fiche?.piege}
          onSuivante={numero && numero < (longue ? DICTEES_LONGUES_PAR_NIVEAU : DICTEES_PAR_NIVEAU) && onOuvrirNumero ? () => onOuvrirNumero(numero + 1) : undefined}
          longue={longue}
          lecteur={lecteur}
          voix={voix}
          onRecommencer={() => {
            setPhrases(null);
            setResultats([]);
            setN(0);
            setValeur("");
            setCorrige(false);
            setTermine(false);
            setTour((t) => t + 1);
          }}
          onFermer={onFermer}
        />
      ) : (
        <div className="dc-carte" data-niveau={niveau}>
          <div className="dc-ecoute">
            <button type="button" className="dc-jouer" onClick={() => ecouter()} disabled={!voix}>
              <Volume2 className="size-7" aria-hidden="true" />
              <span>Écouter</span>
            </button>
            <button type="button" className="bouton" onClick={() => ecouter(true)} disabled={!voix}>
              <Turtle className="size-4" aria-hidden="true" />
              Plus lentement
            </button>
          </div>
          <OutilsEcoute lecteur={lecteur} phrase={phrase.en} texte={phrases.map((p) => p.en)} voix={voix} />
          <form
            className="dc-formulaire"
            onSubmit={(e) => {
              e.preventDefault();
              if (corrige) suivante();
              else verifier();
            }}
          >
            <label htmlFor="dc-champ" className="dc-consigne">
              {arabe ? "Écris ce que tu entends, en lettres arabes. Les harakat sont facultatives et la ponctuation ne compte pas : seules les lettres sont corrigées." : "Écris ce que tu entends, avec la ponctuation si tu veux (elle ne compte pas)."}
            </label>
            <textarea
              id="dc-champ"
              ref={champ}
              rows={2}
              {...(arabe ? { lang: "ar", dir: "rtl" as const, inputMode: clavier ? ("none" as const) : undefined } : { lang: "en" })}
              value={valeur}
              onChange={(e) => setValeur(e.target.value)}
              disabled={corrige}
              autoCapitalize="off"
              autoCorrect="off"
              autoComplete="off"
              spellCheck={false}
              placeholder={arabe ? "جُمْلَتُكَ…" : "Your sentence…"}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  if (corrige) suivante();
                  else verifier();
                }
              }}
            />
            {arabe && !corrige && <ClavierArabe champ={champ} valeur={valeur} onValeur={setValeur} />}
            {corrige && <Correction ecrit={valeur} phrase={phrase} resultat={resultats[resultats.length - 1]} onEcouter={() => ecouter()} />}
            <div className="rg-actions">
              {corrige ? (
                <button type="submit" className="bouton bouton-principal">
                  {n === phrases.length - 1 ? "Voir mon résultat" : "Phrase suivante"}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              ) : (
                <button type="submit" className="bouton bouton-principal" disabled={!valeur.trim()}>
                  <Check className="size-4" aria-hidden="true" />
                  Corriger
                </button>
              )}
            </div>
          </form>
          <ol className="dc-points" aria-label={`Phrase ${n + 1} sur ${phrases.length}`}>
            {phrases.map((_, k) => (
              <li key={k} data-etat={k < resultats.length ? (resultats[k].justes === resultats[k].total ? "juste" : "faite") : k === n ? "ici" : undefined} />
            ))}
          </ol>
        </div>
      )}
      {phrases && !fini && n === 0 && !corrige && !valeur && voix && <p className="dc-astuce">Touche « Écouter » autant de fois que tu veux : la dictée ne compte que ce que tu écris. « Tout le texte » le lit d&apos;un trait, comme un professeur avant de dicter ; « Par morceaux » laisse le temps d&apos;écrire.</p>}
    </section>
  );
}

function Correction({ ecrit, phrase, resultat, onEcouter }: { ecrit: string; phrase: PhraseDictee; resultat?: Resultat; onEcouter: () => void }) {
  const cible = useCible();
  const d = differences(ecrit, phrase.en);
  const parfait = resultat && resultat.justes === resultat.total && !d.some((m) => m.etat === "trop");
  return (
    <div className="dc-correction" aria-live="polite">
      <p className="dc-correction-score" data-parfait={parfait || undefined}>
        {parfait ? "Parfait, pas une faute !" : `${resultat?.justes ?? 0} mot${(resultat?.justes ?? 0) > 1 ? "s" : ""} juste${(resultat?.justes ?? 0) > 1 ? "s" : ""} sur ${resultat?.total ?? 0}`}
      </p>
      {!parfait && (
        <p className="dc-diff" {...cible(phrase.en)} aria-label="Ta phrase corrigée mot à mot">
          {d.map((m, k) => (
            <span key={k} data-etat={m.etat}>
              {m.mot}
            </span>
          ))}
        </p>
      )}
      <p className="dc-juste" {...cible(phrase.en)}>
        {phrase.en}
        <button type="button" className="dc-reecouter" aria-label="Réécouter la phrase" onClick={onEcouter}>
          <Play className="size-3.5" fill="currentColor" aria-hidden="true" />
        </button>
      </p>
      <p className="dc-traduction">{phrase.fr}</p>
      {!parfait && (
        <p className="dc-legende">
          <span data-etat="pareil">juste</span> <span data-etat="manque">oublié ou mal écrit</span> <span data-etat="trop">en trop</span>
        </p>
      )}
    </div>
  );
}

function Bilan({ phrases, resultats, numero, piege, longue, lecteur, voix, onSuivante, onRecommencer, onFermer }: { phrases: PhraseDictee[]; resultats: Resultat[]; numero?: number; piege?: string; longue?: boolean; lecteur: Lecteur; voix: boolean; onSuivante?: () => void; onRecommencer: () => void; onFermer: () => void }) {
  const cible = useCible();
  const arabe = useLangueDictee() === "ar";
  const justes = resultats.reduce((s, r) => s + r.justes, 0);
  const total = resultats.reduce((s, r) => s + r.total, 0);
  const pct = Math.round((justes / Math.max(1, total)) * 100);
  return (
    <div className="dc-bilan">
      <p className="dc-bilan-score">
        <strong>{pct} %</strong> des mots justes
      </p>
      <p className="dc-bilan-texte">
        {pct >= 95
          ? arabe
            ? "Une oreille d'or : à ce niveau, l'arabe s'écrit sous ta main comme il se dit."
            : "Une oreille d'or : l'anglais parlé n'a plus de secret pour toi à ce niveau."
          : pct >= 75
            ? arabe
              ? "Très bien : relis les mots mal écrits, ce sont souvent une hamza, une tâ marbûta ou une lettre solaire."
              : "Très bien : relis les mots oubliés, ce sont souvent les petits mots qu'on n'entend pas."
            : "Chaque dictée affine ton oreille. Réécoute les phrases ci-dessous en lisant le texte."}
      </p>
      {piege && (
        <p className="dc-piege-texte dc-piege-bilan">
          <Lightbulb className="mr-1 inline size-4" aria-hidden="true" />
          {piege}
        </p>
      )}
      {voix && (
        <div className="dc-lectures">
          <button type="button" className="bouton bouton-petit" onClick={() => lecteur.toutLeTexte(phrases.map((p) => p.en))}>
            <BookOpenText className="size-4" aria-hidden="true" />
            Réécouter tout le texte
          </button>
          {lecteur.lecture && (
            <button type="button" className="bouton bouton-petit" onClick={lecteur.arreter}>
              <Square className="size-3.5" fill="currentColor" aria-hidden="true" />
              Arrêter
            </button>
          )}
        </div>
      )}
      <ol className="dc-bilan-liste">
        {phrases.map((p, k) => (
          <li key={k} data-parfait={resultats[k]?.justes === resultats[k]?.total || undefined} data-lue={(lecteur.lecture?.sorte === "texte" && lecteur.lecture.i === k) || undefined}>
            <span {...cible(p.en)}>
              {p.en}
              {voix && (
                <button type="button" className="dc-reecouter" aria-label={`Réécouter la phrase ${k + 1}`} onClick={() => lecteur.lire(p.en)}>
                  <Play className="size-3.5" fill="currentColor" aria-hidden="true" />
                </button>
              )}
            </span>
            <small>
              {resultats[k]?.justes ?? 0}/{resultats[k]?.total ?? 0} · {p.fr}
            </small>
          </li>
        ))}
      </ol>
      <div className="rg-actions">
        {numero ? (
          <>
            {onSuivante && (
              <button type="button" className="bouton bouton-principal" onClick={onSuivante}>
                Dictée {longue ? "longue " : ""}n° {numero + 1}
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            )}
            <button type="button" className={onSuivante ? "bouton" : "bouton bouton-principal"} onClick={onRecommencer}>
              <RotateCcw className="size-4" aria-hidden="true" />
              Refaire cette dictée
            </button>
            <button type="button" className="bouton" onClick={onFermer}>
              <List className="size-4" aria-hidden="true" />
              Choisir une autre dictée
            </button>
          </>
        ) : (
          <>
            <button type="button" className="bouton bouton-principal" onClick={onRecommencer}>
              <RotateCcw className="size-4" aria-hidden="true" />
              Nouvelle dictée
            </button>
            <button type="button" className="bouton" onClick={onFermer}>
              Changer de niveau
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/** Le niveau proposé en premier : le dernier choisi, sinon celui du test, sinon A1. */
function niveauDeDepart(niveauTest?: string, langue: LangueDictee = "en"): Niveau {
  try {
    const garde = localStorage.getItem(cleNiveau(langue));
    if (garde && (NIVEAUX as string[]).includes(garde)) return garde as Niveau;
  } catch {
    // stockage indisponible : on continue sans
  }
  return niveauTest && (NIVEAUX as string[]).includes(niveauTest) ? (niveauTest as Niveau) : "A1";
}

const pourcent = (r?: { meilleur: number; total: number }) => (r ? Math.round((r.meilleur / Math.max(1, r.total)) * 100) : null);

/**
 * Le choix d'une dictée, en tête de l'onglet Écouter : un niveau, puis n'importe laquelle de ses
 * 20 dictées (aucune n'attend que les précédentes soient faites), ou la dictée surprise.
 */
export function ChoixDictee({ onOuvrir, niveauTest }: { onOuvrir: (niveau: Niveau, numero?: number, longue?: boolean) => void; niveauTest?: string }) {
  const { series } = useSuivi();
  const langue = useLangueDictee();
  const [niveau, setNiveau] = useState<Niveau>(() => niveauDeDepart(niveauTest, langue));
  const [liste, setListe] = useState<TitreDictee[] | null>(null);
  const [longues, setLongues] = useState<{ niveau: Niveau; liste: TitreDictee[] } | null>(null);
  const [vue, setVue] = useState<Niveau | null>(null);

  useEffect(() => {
    let vivant = true;
    chargerDictees(niveau, langue).then(
      (l) => {
        if (!vivant) return;
        setListe(l);
        setVue(niveau);
      },
      () => {
        if (!vivant) return;
        setListe([]);
        setVue(niveau);
      },
    );
    // Les dictées longues du niveau (s'il y en a) : chargées à part, elles s'ajoutent sous les autres.
    chargerDictees(niveau, langue, true).then(
      (l) => vivant && setLongues({ niveau, liste: l }),
      () => vivant && setLongues({ niveau, liste: [] }),
    );
    return () => {
      vivant = false;
    };
  }, [niveau, langue]);

  const choisirNiveau = (niv: Niveau) => {
    setNiveau(niv);
    try {
      localStorage.setItem(cleNiveau(langue), niv);
    } catch {
      // stockage indisponible : le choix vaut pour cette visite
    }
  };
  const faites = (niv: Niveau) => Array.from({ length: DICTEES_PAR_NIVEAU }, (_, k) => series[serieDicteeNumero(niv, k + 1, langue)]).filter(Boolean).length;
  const surprise = pourcent(series[serieDictee(niveau, langue)]);
  const pret = liste && vue === niveau;

  return (
    <section className="dc-choix" aria-labelledby="titre-dictees">
      <h3 id="titre-dictees" className="dc-choix-titre">
        <Ear className="size-5" aria-hidden="true" />
        Les dictées
      </h3>
      <p className="dc-choix-texte">Écoute, écris, puis vois chaque mot juste, oublié ou en trop, et la traduction. {DICTEES_PAR_NIVEAU} dictées par niveau, de la plus simple à la plus exigeante : choisis celle que tu veux, dans l&apos;ordre que tu veux.</p>
      <ul className="dc-niveaux" aria-label="Niveau des dictées">
        {NIVEAUX.map((niv) => {
          const f = faites(niv);
          return (
            <li key={niv}>
              <button type="button" data-niveau={niv} aria-pressed={niv === niveau} onClick={() => choisirNiveau(niv)}>
                <strong>{niv}</strong>
                <span>{f ? `${f} sur ${DICTEES_PAR_NIVEAU} faites` : `${DICTEES_PAR_NIVEAU} dictées`}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="dc-liste-tete">
        <h4 className="dc-liste-titre">
          Niveau {niveau} <MarquePremium fonction="truchement.dictees" />
        </h4>
        <button type="button" className="bouton dc-surprise" data-niveau={niveau} onClick={() => onOuvrir(niveau)}>
          <Shuffle className="size-4" aria-hidden="true" />
          Dictée surprise{surprise !== null ? ` · record ${surprise} %` : ""}
          <MarquePremium fonction="truchement.dictee-surprise" />
        </button>
      </div>
      {!pret ? (
        <p className="dc-charge" role="status">
          <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
          Les dictées se chargent…
        </p>
      ) : !liste.length ? (
        <p className="dc-choix-texte">Les dictées numérotées de ce niveau arrivent bientôt : en attendant, essaie la dictée surprise.</p>
      ) : (
        <ol className="dc-liste" aria-label={`Les ${liste.length} dictées du niveau ${niveau}`}>
          {liste.map((d) => {
            const r = series[serieDicteeNumero(niveau, d.n, langue)];
            const pct = pourcent(r);
            return (
              <li key={d.n}>
                <button
                  type="button"
                  className="dc-dictee"
                  data-niveau={niveau}
                  data-etat={pct === null ? undefined : pct >= 95 ? "parfaite" : "faite"}
                  onClick={() => onOuvrir(niveau, d.n)}
                  aria-label={`Dictée ${d.n} : ${d.titre}${pct === null ? ", pas encore faite" : `, record ${pct} %`}`}
                >
                  <span className="dc-dictee-n" aria-hidden="true">
                    {d.n}
                  </span>
                  <span className="dc-dictee-titre">{d.titre}</span>
                  <span className="dc-dictee-etat">{pct === null ? "À faire" : `${pct} %`}</span>
                </button>
              </li>
            );
          })}
        </ol>
      )}
      {longues?.niveau === niveau && longues.liste.length > 0 && (
        <>
          <div className="dc-liste-tete dc-longues-tete">
            <h4 className="dc-liste-titre">Les dictées longues · {niveau}</h4>
            <p className="dc-choix-texte">Un vrai texte de 15 phrases qui se suivent&nbsp;: écoute-le d&apos;abord en entier, puis écris-le phrase par phrase, plus lentement ou par morceaux si tu veux.</p>
          </div>
          <ol className="dc-liste dc-liste-longues" aria-label={`Les ${longues.liste.length} dictées longues du niveau ${niveau}`}>
            {longues.liste.map((d) => {
              const pct = pourcent(series[serieDicteeNumero(niveau, d.n, langue, true)]);
              return (
                <li key={d.n}>
                  <button
                    type="button"
                    className="dc-dictee dc-dictee-longue"
                    data-niveau={niveau}
                    data-etat={pct === null ? undefined : pct >= 95 ? "parfaite" : "faite"}
                    onClick={() => onOuvrir(niveau, d.n, true)}
                    aria-label={`Dictée longue ${d.n} : ${d.titre}${pct === null ? ", pas encore faite" : `, record ${pct} %`}`}
                  >
                    <span className="dc-dictee-n" aria-hidden="true">
                      {d.n}
                    </span>
                    <span className="dc-dictee-titre">{d.titre}</span>
                    <span className="dc-dictee-etat">{pct === null ? "15 phrases" : `${pct} %`}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </>
      )}
    </section>
  );
}
