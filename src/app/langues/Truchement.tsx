"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { ALargeSmall, BookMarked, BookOpenText, Headphones, House, Layers, Sparkles } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { BoutonTheme } from "@/components/BoutonTheme";
import { BoutonCompte } from "@/components/compte/BoutonCompte";
import { Logo } from "@/components/Logo";
import { useAccesComplet } from "@/lib/client/acces";
import { utiliser } from "@/lib/client/premium";
import { mouvementReduit } from "@/lib/langues/feux";
import { useResolu, useTextes } from "@/lib/modules/textes-client";
import { Accueil } from "./Accueil";
import { AccueilArabe } from "./arabe/AccueilArabe";
import { useLangue } from "./contexte";
import { retenirLangue } from "./Portes";
import { useDonnees } from "./donnees";
import { Dictionnaire } from "./Dictionnaire";
import { Ecouter } from "./Ecouter";
import { Lire } from "./Lire";
import { Regles } from "./regles/Regles";
import { type Lancement, Seance } from "./Seance";
import { Vocabulaire } from "./Vocabulaire";
import "../alambic/transcription/transcription.css";
import "./langues.css";
import "@fontsource-variable/literata/opsz.css";
import "@fontsource-variable/literata/opsz-italic.css";

/*
 * Le Truchement : apprendre une langue depuis le français (l'anglais, l'arabe).
 * Six onglets (sept pour l'arabe, avec l'alphabet), adressés par le fragment de l'URL
 * (#vocabulaire/famille, #ecouter/<id>…), pour que le bouton « retour » du téléphone et les favoris fonctionnent.
 * La langue vient du contexte (FournisseurLangue) : sans lui, c'est l'anglais, comme avant.
 */

type Onglet = "accueil" | "alphabet" | "vocabulaire" | "ecouter" | "lire" | "dictionnaire" | "regles";

const ICONES_ONGLETS: Record<Onglet, typeof House> = { accueil: House, alphabet: ALargeSmall, vocabulaire: Layers, ecouter: Headphones, lire: BookOpenText, dictionnaire: BookMarked, regles: Sparkles };
const TOUS: Onglet[] = ["accueil", "vocabulaire", "ecouter", "lire", "dictionnaire", "regles"];

/** Les onglets de l'arabe : l'alphabet vient juste après « Aujourd'hui ». Sept onglets : la barre du bas
 *  du téléphone prend les noms courts. */
const ONGLETS_ARABE: { id: Onglet; nom: string; court?: string }[] = [
  { id: "accueil", nom: "Aujourd'hui" },
  { id: "alphabet", nom: "Alphabet" },
  { id: "vocabulaire", nom: "Vocabulaire", court: "Mots" },
  { id: "ecouter", nom: "Écouter" },
  { id: "lire", nom: "Lire" },
  { id: "dictionnaire", nom: "Dictionnaire", court: "Dico" },
  { id: "regles", nom: "Règles" },
];

// L'alphabet (lettres, schémas de la bouche) ne se charge que dans la maison de l'arabe.
const Alphabet = dynamic(() => import("./arabe/Alphabet").then((m) => m.Alphabet), { ssr: false, loading: () => <div className="lg-chargement" aria-hidden="true" /> });

type Route = { onglet: Onglet; detail: string | null };

function lireRoute(onglets: { id: Onglet }[]): Route {
  const [o, ...reste] = decodeURIComponent(window.location.hash.slice(1)).split("/");
  const trouve = onglets.find((x) => x.id === o)?.id;
  return { onglet: trouve ?? onglets[0]?.id ?? "accueil", detail: trouve ? reste.join("/") || null : null };
}

const sAbonner = () => () => undefined;

/** Le point d'où part la transition (l'onglet touché), en coordonnées de l'écran. */
type Depuis = { x: number; y: number };
const depuisClic = (e: React.MouseEvent<HTMLElement>): Depuis => {
  const r = e.currentTarget.getBoundingClientRect();
  // Un clic au clavier n'a pas de coordonnées : on part du centre de l'onglet.
  return e.clientX || e.clientY ? { x: e.clientX, y: e.clientY } : { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

/**
 * Change d'onglet avec une transition : la nouvelle page s'ouvre en cercle depuis l'onglet touché,
 * l'ancienne recule et s'efface. Navigateurs sans View Transitions, ou mouvement réduit : changement direct.
 */
function transition(scene: HTMLElement | null, depuis: Depuis | undefined, appliquer: () => void) {
  const doc = document as Document & { startViewTransition?: (f: () => void) => { finished: Promise<void> } };
  if (!depuis || !scene || !doc.startViewTransition || mouvementReduit()) return appliquer();
  const r = scene.getBoundingClientRect();
  const racine = document.documentElement;
  racine.style.setProperty("--vt-x", `${Math.round(depuis.x - r.left)}px`);
  racine.style.setProperty("--vt-y", `${Math.round(depuis.y - r.top)}px`);
  racine.dataset.lgTransition = "";
  doc
    .startViewTransition(() => flushSync(appliquer))
    .finished.catch(() => undefined)
    .finally(() => delete racine.dataset.lgTransition);
}

/** Une lueur douce suit le pointeur (souris ou stylet seulement), teintée selon l'onglet. */
function Lueur() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || mouvementReduit()) return;
    let image = 0;
    let x = 0;
    let y = 0;
    const bouger = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (image) return;
      image = requestAnimationFrame(() => {
        image = 0;
        ref.current?.style.setProperty("transform", `translate3d(${x}px, ${y}px, 0)`);
      });
    };
    window.addEventListener("pointermove", bouger, { passive: true });
    return () => {
      window.removeEventListener("pointermove", bouger);
      cancelAnimationFrame(image);
    };
  }, []);
  return <div ref={ref} className="lg-lueur" aria-hidden="true" />;
}

export function Truchement() {
  const monte = useSyncExternalStore(
    sAbonner,
    () => true,
    () => false,
  );
  const resolu = useResolu("langues");
  const t = useTextes("langues");
  const langue = useLangue();
  const arabe = langue.code === "ar";
  // Les onglets dans l'ordre et sous les noms choisis par le créateur ; au moins un reste toujours.
  // L'arabe a les siens (avec l'alphabet), sous les mêmes noms que l'anglais quand ils existent.
  const ONGLETS = useMemo(() => {
    if (arabe) {
      const noms = new Map((resolu?.listes.onglets ?? []).map((o) => [o.id, o.valeurs.nom]));
      return ONGLETS_ARABE.map((o) => ({ id: o.id, nom: noms.get(o.id) ?? o.nom, court: o.court, Icone: ICONES_ONGLETS[o.id] }));
    }
    const liste = (resolu?.listes.onglets ?? TOUS.map((id) => ({ id, valeurs: {} as Record<string, string> }))).filter((o): o is { id: Onglet; valeurs: Record<string, string> } => TOUS.includes(o.id as Onglet));
    const sortie = liste.map((o) => ({ id: o.id, nom: o.valeurs.nom ?? o.id, court: undefined as string | undefined, Icone: ICONES_ONGLETS[o.id] }));
    return sortie.length ? sortie : [{ id: "accueil" as Onglet, nom: "Aujourd'hui", court: undefined, Icone: House }];
  }, [resolu, arabe]);
  useEffect(() => retenirLangue(langue.code), [langue.code]);
  const premier = ONGLETS[0].id;
  const [route, setRoute] = useState<Route>({ onglet: premier, detail: null });
  const [seance, setSeance] = useState<Lancement | null>(null);
  const accesComplet = useAccesComplet();
  const { erreur } = useDonnees();

  useEffect(() => {
    const lire = () => setRoute(lireRoute(ONGLETS));
    lire();
    window.addEventListener("hashchange", lire);
    return () => window.removeEventListener("hashchange", lire);
  }, [ONGLETS]);

  /** Change d'écran ; un écran de détail s'empile dans l'historique (le « retour » du téléphone le ferme). */
  const empile = useRef(false);
  const scene = useRef<HTMLElement>(null);
  const aller = useCallback((hash: string) => {
    const vide = hash === premier || hash === "";
    const url = vide ? window.location.pathname : `#${hash}`;
    if (hash.includes("/")) {
      history.pushState(null, "", url);
      empile.current = true;
    } else {
      history.replaceState(null, "", url);
      empile.current = false;
    }
    setRoute(lireRoute(ONGLETS));
    window.scrollTo({ top: 0 });
  }, [ONGLETS, premier]);
  /** Un onglet touché : la même navigation, avec la transition créative. */
  const versOnglet = useCallback(
    (id: Onglet, e: React.MouseEvent<HTMLElement>) => {
      const depuis = depuisClic(e);
      if (route.onglet === id && !route.detail) return;
      transition(scene.current, depuis, () => aller(id));
    },
    [aller, route.onglet, route.detail],
  );

  const detail = useCallback(
    (onglet: Onglet) => (id: string | null) => {
      if (id) aller(`${onglet}/${id}`);
      else if (empile.current) {
        empile.current = false;
        history.back();
      } else aller(onglet);
    },
    [aller],
  );
  const ouvrirTheme = useCallback((id: string | null) => detail("vocabulaire")(id), [detail]);
  /*
   * L'offre Premium : ouvrir une vidéo ou un son en immersion, un PDF à lire, ou une leçon des règles
   * demande d'abord au serveur (qui compte les parties limitées). Les dictées et les histoires sont
   * vérifiées par le serveur lui-même, au moment où il envoie leur texte.
   */
  const ouvrirMedia = useCallback(
    (id: string | null) => {
      if (id && !id.startsWith("dictee/")) void utiliser("truchement.immersion", id).then((ok) => ok && detail("ecouter")(id));
      else detail("ecouter")(id);
    },
    [detail],
  );
  const ouvrirDocument = useCallback(
    (id: string | null) => {
      if (id && !id.startsWith("histoire/")) void utiliser("truchement.lire", id).then((ok) => ok && detail("lire")(id));
      else detail("lire")(id);
    },
    [detail],
  );
  const ouvrirRegles = useCallback(
    (id: string | null) => {
      // Une leçon (section/leçon) ; la carte d'une section, les examens et le test de niveau ont leur propre règle.
      if (id && id.includes("/")) void utiliser("truchement.regles").then((ok) => ok && detail("regles")(id));
      else detail("regles")(id);
    },
    [detail],
  );
  const lancerSeance = useCallback((l: Lancement) => void utiliser("truchement.vocabulaire").then((ok) => ok && setSeance(l)), []);
  const lancerRevision = useCallback((l: Lancement) => void utiliser("truchement.dictionnaire").then((ok) => ok && setSeance(l)), []);
  /** Dans les Règles, passer d'une leçon à la carte ou à la leçon suivante remplace l'écran au lieu de l'empiler. */
  const remplacerRegles = useCallback(
    (chemin: string) => {
      history.replaceState(null, "", `#regles/${chemin}`);
      setRoute(lireRoute(ONGLETS));
      window.scrollTo({ top: 0 });
    },
    [ONGLETS],
  );

  const immersif = (route.onglet === "ecouter" || route.onglet === "lire") && Boolean(route.detail);

  return (
    <div className={`lg lg-espace ${langue.classes ?? ""}`} data-accent="azur" data-langue={langue.code} data-immersif={immersif || undefined} data-onglet={route.onglet}>
      <Lueur />
      <header className="lg-tete sans-impression">
        <Logo />
        <span className="lg-tete-titre" aria-hidden="true">
          {t("tete.titre")}
        </span>
        <Link href="/langues" className="lg-langues" title={`Tu apprends ${langue.article} depuis le français. Changer de langue`}>
          {arabe ? "Arabe › français" : t("tete.langues")}
        </Link>
        <span className="flex-1" />
        <nav className="lg-onglets" aria-label="Le Polyglotte">
          {ONGLETS.map(({ id, nom, Icone }) => (
            <button key={id} type="button" className="lg-onglet" aria-current={route.onglet === id ? "page" : undefined} onClick={(e) => versOnglet(id, e)}>
              <Icone className="size-4" aria-hidden="true" />
              {nom}
            </button>
          ))}
        </nav>
        <BoutonTheme />
        <BoutonCompte />
        {accesComplet && (
          <Link href="/utilisateur" className="calame-sortie" data-portail="Les espaces" data-portail-sur="Mode utilisateur" data-portail-accent="or">
            Quitter
          </Link>
        )}
      </header>

      <main ref={scene} className="lg-scene">
        <h1 className="sr-only">{arabe ? "Le Polyglotte, apprendre l'arabe" : t("meta.titre")}</h1>
        {erreur && (
          <p className="lg-erreur" role="alert">
            {erreur}
          </p>
        )}
        {!monte ? (
          <div className="lg-chargement" aria-hidden="true" />
        ) : (
          <>
            {route.onglet === "accueil" && (arabe ? <AccueilArabe lancer={lancerSeance} aller={aller} /> : <Accueil lancer={lancerSeance} aller={aller} />)}
            {route.onglet === "alphabet" && arabe && <Alphabet detail={route.detail} onOuvrir={detail("alphabet")} />}
            {route.onglet === "vocabulaire" && <Vocabulaire themeId={route.detail} onOuvrir={ouvrirTheme} lancer={lancerSeance} />}
            {route.onglet === "ecouter" && <Ecouter ouvert={route.detail} onOuvrir={ouvrirMedia} />}
            {route.onglet === "lire" && <Lire ouvert={route.detail} onOuvrir={ouvrirDocument} />}
            {route.onglet === "dictionnaire" && <Dictionnaire lancer={lancerRevision} />}
            {route.onglet === "regles" && <Regles detail={route.detail} onOuvrir={ouvrirRegles} onRemplacer={remplacerRegles} />}
          </>
        )}
      </main>

      <nav className="lg-barre-bas sans-impression" aria-label="Le Polyglotte" style={{ gridTemplateColumns: `repeat(${ONGLETS.length}, 1fr)` }}>
        {ONGLETS.map(({ id, nom, court, Icone }) => (
          <button key={id} type="button" aria-current={route.onglet === id ? "page" : undefined} aria-label={court ? nom : undefined} onClick={(e) => versOnglet(id, e)}>
            <Icone className="size-5" strokeWidth={route.onglet === id ? 2.2 : 1.7} aria-hidden="true" />
            <span>{court ?? nom}</span>
          </button>
        ))}
      </nav>

      {seance && monte && <Seance key={`${seance.titre}-${seance.mode}`} lancement={seance} onFermer={() => setSeance(null)} />}
    </div>
  );
}
