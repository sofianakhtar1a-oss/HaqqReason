"use client";

import { ArrowLeft, ArrowRight, BookOpenText, Check, Languages, Lightbulb, LoaderCircle, Search, Sprout, Star, Volume2, Waypoints } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import CATALOGUE_TEXTES from "@/lib/langues/arabe/comprendre/textes/catalogue.json";
import { TEXTES } from "@/lib/langues/arabe/comprendre/textes/index";
import { GROUPES, SCHEMES } from "@/lib/langues/arabe/comprendre/schemes";
import type { FicheTexte, MotAnalyse, Racine, Role, TexteExplique } from "@/lib/langues/arabe/comprendre/types";
import { sansHarakat } from "@/lib/langues/arabe/ecriture";
import { grappes, translitterer } from "@/lib/langues/arabe/lecture";
import { parler, voixDisponible } from "@/lib/langues/voix";
import { enregistrerSerie, useSuivi } from "@/lib/regles/suivi";
import { Ecouter } from "./outils";

/*
 * « Comprendre l'arabe » : comment la langue est construite. Les racines (trois lettres, un sens, des
 * dizaines de mots), les schèmes (les moules où on les coule) et des textes expliqués mot à mot (le
 * sens de chaque mot, sa fonction dans la phrase, sa racine, ce qu'il faut y remarquer).
 * Adresses : #regles/comprendre, …/racines, …/racine/كتب, …/schemes, …/textes, …/texte/<id>.
 */

type Ouvrir = (chemin: string | null) => void;
const FICHES = CATALOGUE_TEXTES as FicheTexte[];
const NIVEAUX = ["A1", "A2", "B1", "B2", "C1", "C2"];

/* ---------- Les données (chargées à la demande) ---------- */

let racinesEnCours: Promise<Racine[]> | null = null;
function useRacines(): Racine[] | null {
  const [racines, setRacines] = useState<Racine[] | null>(null);
  useEffect(() => {
    let vivant = true;
    // Des plus fécondes aux plus rares : l'importance d'abord, puis la taille de la famille.
    racinesEnCours ??= import("@/lib/langues/arabe/comprendre/racines.json").then((m) =>
      [...(m.default as unknown as Racine[])].sort((a, b) => a.i - b.i || b.m.length - a.m.length || a.r.localeCompare(b.r, "ar")),
    );
    racinesEnCours.then((r) => vivant && setRacines(r));
    return () => {
      vivant = false;
    };
  }, []);
  return racines;
}

/* ---------- Les couleurs : la racine dans le mot, ف ع ل dans le schème ---------- */

const HAMZAS = new Set([..."ءأإؤئآ"]);
const FAIBLES = new Set([..."اويى"]);
const memeLettre = (a: string, b: string) => a === b || (HAMZAS.has(a) && HAMZAS.has(b)) || (FAIBLES.has(a) && FAIBLES.has(b)) || (a === "ت" && b === "ة");

/** Les grappes d'un mot qui portent les lettres de la racine (dans l'ordre ; une chadda compte pour deux). */
function lettresDeRacine(mot: string, racine: string): Set<number> {
  const g = grappes(mot);
  const r = [...racine];
  const trouvees = new Set<number>();
  let k = 0;
  for (let i = 0; i < g.length && k < r.length; i++) {
    if (memeLettre(g[i].lettre, r[k])) {
      trouvees.add(i);
      k++;
      // Une lettre doublée (chadda) porte aussi la lettre suivante de la racine si elle est la même (مَدَّ).
      if (k < r.length && g[i].signes.includes("ّ") && r[k] === r[k - 1]) k++;
    }
  }
  return k === r.length ? trouvees : new Set();
}

function Colore({ mot, marques, classe = "cp-racine" }: { mot: string; marques: Set<number>; classe?: string }) {
  const g = grappes(mot);
  const morceaux: { texte: string; marque: boolean }[] = [];
  g.forEach((x, i) => {
    const marque = marques.has(i);
    const dernier = morceaux[morceaux.length - 1];
    if (dernier && dernier.marque === marque) dernier.texte += x.lettre + x.signes;
    else morceaux.push({ texte: x.lettre + x.signes, marque });
  });
  return (
    <span lang="ar" dir="rtl" className="cp-mot">
      {morceaux.map((m, i) =>
        m.marque ? (
          <span key={i} className={classe}>
            {m.texte}
          </span>
        ) : (
          <span key={i}>{m.texte}</span>
        ),
      )}
    </span>
  );
}

/** Le mot, les lettres de sa racine en couleur. */
export const MotRacine = ({ mot, racine }: { mot: string; racine: string }) => <Colore mot={mot} marques={lettresDeRacine(mot, racine)} />;
/** Le schème, ف ع ل en couleur. */
export const SchemeColore = ({ s }: { s: string }) => <Colore mot={s} marques={new Set(grappes(s).flatMap((x, i) => ("فعل".includes(x.lettre) ? [i] : [])))} classe="cp-fal" />;

/** Un bout d'arabe isolé dans une phrase française (pour que l'ordre des lettres reste juste). */
const Ar = ({ children, classe }: { children: string; classe?: string }) => (
  <span lang="ar" dir="rtl" className={classe ? `cp-mot ${classe}` : "cp-mot"}>
    {children}
  </span>
);

/** Une racine « saine » : ni hamza, ni lettre faible, ni lettre doublée. Ses mots montrent le moule tel quel. */
const racineSaine = (r: string) => [...r].every((l) => !HAMZAS.has(l) && !FAIBLES.has(l)) && r[1] !== r[2];

const sansAccents = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function Retour({ onClick, texte }: { onClick: () => void; texte: string }) {
  return (
    <button type="button" className="hs-retour" onClick={onClick}>
      <ArrowLeft className="size-4" aria-hidden="true" />
      <span>{texte}</span>
    </button>
  );
}

function Chargement() {
  return (
    <p className="dc-charge" role="status">
      <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
      Chargement…
    </p>
  );
}

/* ---------- L'aiguillage ---------- */

export function Comprendre({ chemin, onOuvrir, onRetour }: { chemin: string[]; onOuvrir: Ouvrir; onRetour: () => void }) {
  const [page, x] = chemin;
  if (page === "racines") return <PageRacines onOuvrir={onOuvrir} />;
  if (page === "racine" && x) return <PageRacine key={x} racine={x} onOuvrir={onOuvrir} />;
  if (page === "schemes") return <PageSchemes onOuvrir={onOuvrir} />;
  if (page === "textes") return <PageTextes onOuvrir={onOuvrir} />;
  if (page === "texte" && x && TEXTES[x]) return <PageTexte key={x} id={x} onOuvrir={onOuvrir} />;
  return <Accueil onOuvrir={onOuvrir} onRetour={onRetour} />;
}

function Accueil({ onOuvrir, onRetour }: { onOuvrir: Ouvrir; onRetour: () => void }) {
  return (
    <section className="cp" aria-labelledby="titre-comprendre">
      <Retour onClick={onRetour} texte="Les règles" />
      <h2 id="titre-comprendre" className="lg-titre">
        Comprendre l&apos;arabe
      </h2>
      <p className="lg-chapo">
        L&apos;arabe se construit comme un jeu de construction : une <strong>racine</strong> de trois lettres porte un sens (<Ar classe="cp-racine">ك ت ب</Ar>, « écrire »), et des <strong>schèmes</strong> la coulent en mots : <MotRacine mot="كَاتِبٌ" racine="كتب" /> « écrivain », <MotRacine mot="مَكْتُوبٌ" racine="كتب" /> « écrit », <MotRacine mot="مَكْتَبٌ" racine="كتب" /> « bureau », <MotRacine mot="مَكْتَبَةٌ" racine="كتب" /> « bibliothèque ». Comprendre ce jeu, c&apos;est deviner le sens de mots qu&apos;on n&apos;a jamais vus.
      </p>
      <div className="cp-portes">
        <button type="button" className="cp-porte" data-c="emeraude" onClick={() => onOuvrir("racines")}>
          <Sprout className="size-7" aria-hidden="true" />
          <strong>Les racines</strong>
          <span>Plus de 350 racines et près de 3 000 mots de leurs familles, la racine en couleur dans chaque mot.</span>
        </button>
        <button type="button" className="cp-porte" data-c="or" onClick={() => onOuvrir("schemes")}>
          <Waypoints className="size-7" aria-hidden="true" />
          <strong>Les schèmes</strong>
          <span>Les moules des mots : celui qui fait, ce qui est fait, le lieu, l&apos;instrument, l&apos;action, les dix formes du verbe.</span>
        </button>
        <button type="button" className="cp-porte" data-c="amethyste" onClick={() => onOuvrir("textes")}>
          <BookOpenText className="size-7" aria-hidden="true" />
          <strong>Les textes expliqués</strong>
          <span>{FICHES.length} textes du A1 au C2 : touche un mot pour voir son sens, sa fonction dans la phrase et sa racine.</span>
        </button>
      </div>
    </section>
  );
}

/* ---------- Les racines ---------- */

function PageRacines({ onOuvrir }: { onOuvrir: Ouvrir }) {
  const racines = useRacines();
  const [q, setQ] = useState("");
  const [n, setN] = useState(60);
  const trouvees = useMemo(() => {
    if (!racines) return [];
    const t = q.trim();
    if (!t) return racines;
    const lettres = sansHarakat(t).replace(/[\s،,.-]/g, "");
    const fr = sansAccents(t);
    return racines.filter((r) => (lettres && /[ء-ي]/.test(lettres) ? r.r.includes(lettres) || r.m.some(([ar]) => sansHarakat(ar).includes(lettres)) : sansAccents(r.s).includes(fr) || r.m.some(([, f]) => sansAccents(f).includes(fr))));
  }, [racines, q]);
  return (
    <section className="cp" aria-labelledby="titre-racines">
      <Retour onClick={() => onOuvrir(null)} texte="Comprendre l'arabe" />
      <h2 id="titre-racines" className="lg-titre">
        Les racines
      </h2>
      <p className="lg-chapo">Des plus fécondes aux plus rares. Cherche une racine, un mot arabe, ou un sens en français.</p>
      <label className="cp-recherche">
        <Search className="size-4" aria-hidden="true" />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="كتب, écrire, livre…" aria-label="Chercher une racine" />
      </label>
      {!racines ? (
        <Chargement />
      ) : (
        <>
          <p className="cp-compte" aria-live="polite">
            {trouvees.length} racine{trouvees.length > 1 ? "s" : ""}
          </p>
          <ul className="cp-racines">
            {trouvees.slice(0, n).map((r) => (
              <li key={r.r}>
                <button type="button" className="cp-racine-tuile" onClick={() => onOuvrir(`racine/${r.r}`)}>
                  <span className="cp-lettres" lang="ar" dir="rtl">
                    {[...r.r].join(" ")}
                  </span>
                  <span className="cp-sens">{r.s}</span>
                  <span className="cp-nombre">
                    {r.m.length} mots
                    {r.i === 1 && <Star className="size-3.5" aria-label="racine très féconde" />}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {trouvees.length > n && (
            <button type="button" className="bouton cp-plus" onClick={() => setN((x) => x + 90)}>
              Voir plus de racines
            </button>
          )}
        </>
      )}
    </section>
  );
}

function PageRacine({ racine, onOuvrir }: { racine: string; onOuvrir: Ouvrir }) {
  const racines = useRacines();
  if (!racines) return <Chargement />;
  const k = racines.findIndex((r) => r.r === racine);
  const r = racines[k];
  if (!r) return <PageRacines onOuvrir={onOuvrir} />;
  const avant = racines[k - 1];
  const apres = racines[k + 1];
  return (
    <article className="cp" aria-labelledby="titre-racine">
      <Retour onClick={() => onOuvrir("racines")} texte="Les racines" />
      <header className="cp-racine-tete">
        <p className="cp-racine-lettres" lang="ar" dir="rtl" aria-hidden="true">
          {[...r.r].map((l, i) => (
            <span key={i}>{l}</span>
          ))}
        </p>
        <h2 id="titre-racine" className="lg-titre">
          {r.s}
        </h2>
        <p className="cp-racine-sous">
          La racine <span lang="ar" dir="rtl">{[...r.r].join(" ")}</span> : ses lettres reviennent, en couleur, dans chacun de ces mots.
        </p>
      </header>
      <ul className="cp-famille">
        {r.m.map(([ar, fr, scheme, note]) => (
          <li key={ar} className="cp-membre">
            <span className="cp-membre-mot">
              <MotRacine mot={ar} racine={r.r} />
            </span>
            <span className="cp-membre-lu">{translitterer(ar)}</span>
            <span className="cp-membre-fr">{fr}</span>
            <span className="cp-membre-scheme">
              <SchemeColore s={scheme} /> <span>{note}</span>
            </span>
            <span className="cp-membre-ecouter">
              <Ecouter texte={ar} petit lecture="complet" />
            </span>
          </li>
        ))}
      </ul>
      <nav className="ar-lec-voisines" aria-label="Racines voisines">
        {avant && (
          <button type="button" className="bouton" onClick={() => onOuvrir(`racine/${avant.r}`)}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span lang="ar" dir="rtl">{[...avant.r].join(" ")}</span> · {avant.s}
          </button>
        )}
        {apres && (
          <button type="button" className="bouton" onClick={() => onOuvrir(`racine/${apres.r}`)}>
            <span lang="ar" dir="rtl">{[...apres.r].join(" ")}</span> · {apres.s}
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        )}
      </nav>
    </article>
  );
}

/* ---------- Les schèmes ---------- */

function PageSchemes({ onOuvrir }: { onOuvrir: Ouvrir }) {
  const racines = useRacines();
  // Les exemples de chaque schème, pris dans les racines : les racines saines d'abord (le moule s'y voit
  // tel quel), puis les autres ; les plus fécondes d'abord dans chaque cas.
  const exemples = useMemo(() => {
    const m = new Map<string, { ar: string; fr: string; r: string }[]>();
    const ordre = [...(racines ?? [])].sort((a, b) => Number(racineSaine(b.r)) - Number(racineSaine(a.r)));
    for (const r of ordre)
      for (const [ar, fr, scheme] of r.m) {
        const l = m.get(scheme) ?? [];
        if (l.length < 6) l.push({ ar, fr, r: r.r });
        m.set(scheme, l);
      }
    return m;
  }, [racines]);
  return (
    <section className="cp" aria-labelledby="titre-schemes">
      <Retour onClick={() => onOuvrir(null)} texte="Comprendre l'arabe" />
      <h2 id="titre-schemes" className="lg-titre">
        Les schèmes
      </h2>
      <p className="lg-chapo">
        Un schème est un moule : <Ar classe="cp-fal">ف</Ar>, <Ar classe="cp-fal">ع</Ar> et <Ar classe="cp-fal">ل</Ar> y tiennent la place des trois lettres de la racine. Coule <Ar classe="cp-racine">ك ت ب</Ar> dans <SchemeColore s="فَاعِلٌ" /> et tu obtiens <MotRacine mot="كَاتِبٌ" racine="كتب" />, « celui qui écrit ». Connaître les moules, c&apos;est deviner le sens.
      </p>
      {!racines && <Chargement />}
      {GROUPES.map((g) => (
        <section key={g.id} className="cp-groupe" aria-labelledby={`groupe-${g.id}`}>
          <h3 id={`groupe-${g.id}`} className="lg-sous-titre">
            {g.nom}
          </h3>
          <p className="cp-groupe-idee">{g.idee}</p>
          <ul className="cp-schemes">
            {SCHEMES.filter((s) => s.groupe === g.id).map((s) => {
              const ex = [s.s, ...(s.autres ?? [])].flatMap((x) => exemples.get(x) ?? []).slice(0, 6);
              return (
                <li key={s.s} className="cp-scheme">
                  <p className="cp-scheme-moule">
                    <SchemeColore s={s.s} />
                    {s.autres && (
                      <span className="cp-scheme-autres">
                        {s.autres.map((a) => (
                          <SchemeColore key={a} s={a} />
                        ))}
                      </span>
                    )}
                  </p>
                  <p className="cp-scheme-nom">{s.nom}</p>
                  <p className="cp-scheme-sens">{s.sens}</p>
                  {ex.length > 0 && (
                    <ul className="cp-scheme-exemples">
                      {ex.map((e) => (
                        <li key={e.ar}>
                          <button type="button" onClick={() => onOuvrir(`racine/${e.r}`)} title={`La racine ${[...e.r].join(" ")}`}>
                            <MotRacine mot={e.ar} racine={e.r} />
                            <small>{e.fr}</small>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </section>
  );
}

/* ---------- Les textes expliqués ---------- */

const ROLES: Record<Role, { nom: string; ar: string; c: string }> = {
  verbe: { nom: "Verbe", ar: "فِعْلٌ", c: "corail" },
  fa3il: { nom: "Sujet du verbe", ar: "فَاعِلٌ", c: "azur" },
  maf3oul: { nom: "Complément d'objet", ar: "مَفْعُولٌ بِهِ", c: "or" },
  mubtada: { nom: "Sujet de la phrase nominale", ar: "مُبْتَدَأٌ", c: "azur" },
  khabar: { nom: "Prédicat", ar: "خَبَرٌ", c: "emeraude" },
  "ism-kana": { nom: "Sujet de كَانَ", ar: "اِسْمُ كَانَ", c: "azur" },
  "khabar-kana": { nom: "Prédicat de كَانَ", ar: "خَبَرُ كَانَ", c: "emeraude" },
  "ism-inna": { nom: "Sujet de إِنَّ", ar: "اِسْمُ إِنَّ", c: "azur" },
  "khabar-inna": { nom: "Prédicat de إِنَّ", ar: "خَبَرُ إِنَّ", c: "emeraude" },
  majrour: { nom: "Nom après une préposition", ar: "اِسْمٌ مَجْرُورٌ", c: "amethyste" },
  "moudaf-ilayh": { nom: "Complément du nom", ar: "مُضَافٌ إِلَيْهِ", c: "amethyste" },
  na3t: { nom: "Adjectif", ar: "نَعْتٌ", c: "rose" },
  hal: { nom: "Complément d'état", ar: "حَالٌ", c: "or" },
  tamyiz: { nom: "Spécification", ar: "تَمْيِيزٌ", c: "or" },
  zarf: { nom: "Complément de temps ou de lieu", ar: "ظَرْفٌ", c: "or" },
  harf: { nom: "Particule, préposition, conjonction", ar: "حَرْفٌ", c: "gris" },
  damir: { nom: "Pronom", ar: "ضَمِيرٌ", c: "gris" },
  "ism-mawsoul": { nom: "Pronom relatif", ar: "اِسْمٌ مَوْصُولٌ", c: "gris" },
  "ism-ishara": { nom: "Démonstratif", ar: "اِسْمُ إِشَارَةٍ", c: "gris" },
  mounada: { nom: "Apostrophé", ar: "مُنَادًى", c: "azur" },
  autre: { nom: "Autre", ar: "", c: "gris" },
};
const LEGENDE: { c: string; nom: string }[] = [
  { c: "corail", nom: "verbe" },
  { c: "azur", nom: "sujet" },
  { c: "emeraude", nom: "prédicat" },
  { c: "or", nom: "complément" },
  { c: "amethyste", nom: "nom après préposition, complément du nom" },
  { c: "rose", nom: "adjectif" },
  { c: "gris", nom: "petits mots" },
];
const serieTexte = (id: string) => `t:ar:${id}`;

function PageTextes({ onOuvrir }: { onOuvrir: Ouvrir }) {
  const { series } = useSuivi();
  return (
    <section className="cp" aria-labelledby="titre-textes">
      <Retour onClick={() => onOuvrir(null)} texte="Comprendre l'arabe" />
      <h2 id="titre-textes" className="lg-titre">
        Les textes expliqués
      </h2>
      <p className="lg-chapo">Chaque mot est expliqué : son sens dans la phrase, sa fonction (sujet, verbe, complément…), sa racine, et ce qu&apos;il faut y remarquer. Des questions vérifient que tu as compris.</p>
      {NIVEAUX.map((niv) => {
        const liste = FICHES.filter((f) => f.niveau === niv);
        if (!liste.length) return null;
        return (
          <section key={niv} className="cp-niveau" aria-label={`Niveau ${niv}`}>
            <h3 className="cp-niveau-titre" data-niveau={niv}>
              {niv}
            </h3>
            <ul className="cp-textes">
              {liste.map((f) => {
                const r = series[serieTexte(f.id)];
                return (
                  <li key={f.id}>
                    <button type="button" className="cp-texte-carte" data-niveau={niv} onClick={() => onOuvrir(`texte/${f.id}`)}>
                      <span className="cp-texte-titre" lang="ar" dir="rtl">
                        {f.titre}
                      </span>
                      <span className="cp-texte-fr">{f.titreFr}</span>
                      <span className="cp-texte-pied">
                        {f.phrases} phrases
                        {r && (
                          <span className="cp-texte-score">
                            <Check className="size-3.5" aria-hidden="true" /> {r.meilleur}/{r.total}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </section>
  );
}

function PageTexte({ id, onOuvrir }: { id: string; onOuvrir: Ouvrir }) {
  const [texte, setTexte] = useState<TexteExplique | null>(null);
  const [mot, setMot] = useState<{ p: number; k: number } | null>(null);
  const [traductions, setTraductions] = useState(false);
  useEffect(() => {
    let vivant = true;
    TEXTES[id]().then((t) => vivant && setTexte(t));
    return () => {
      vivant = false;
    };
  }, [id]);
  const fiche = FICHES.find((f) => f.id === id);
  if (!texte || !fiche) return <Chargement />;
  const choisi: MotAnalyse | null = mot ? texte.phrases[mot.p].mots[mot.k] : null;
  return (
    <article className="cp cp-texte" aria-labelledby="titre-texte">
      <Retour onClick={() => onOuvrir("textes")} texte="Les textes expliqués" />
      <header className="cp-texte-tete">
        <span className="cp-niveau-titre" data-niveau={texte.niveau}>
          {texte.niveau}
        </span>
        <h2 id="titre-texte" className="lg-titre" lang="ar" dir="rtl">
          {texte.titre}
        </h2>
        <p className="cp-texte-fr">{texte.titreFr}</p>
      </header>
      <div className="cp-legende" aria-label="Les couleurs des fonctions">
        {LEGENDE.map((l) => (
          <span key={l.c} data-c={l.c}>
            {l.nom}
          </span>
        ))}
      </div>
      <div className="cp-outils">
        <button type="button" className="ar-bascule" aria-pressed={traductions} onClick={() => setTraductions((x) => !x)}>
          <Languages className="size-4" aria-hidden="true" />
          Les traductions
        </button>
        {voixDisponible() && (
          <button type="button" className="ar-bascule" onClick={() => void parler(texte.phrases.map((p) => p.ar).join(" "), 0.75, "ar")}>
            <Volume2 className="size-4" aria-hidden="true" />
            Tout le texte
          </button>
        )}
      </div>
      <ol className="cp-phrases">
        {texte.phrases.map((ph, p) => (
          <li key={p} className="cp-phrase">
            <p className="cp-phrase-ar" lang="ar" dir="rtl">
              {ph.mots.map(([ar, , role], k) => (
                <span key={k}>
                  <button type="button" className="cp-mot-bouton" data-c={ROLES[role]?.c ?? "gris"} aria-pressed={mot?.p === p && mot.k === k} onClick={() => setMot(mot?.p === p && mot.k === k ? null : { p, k })}>
                    {ar}
                  </button>{" "}
                </span>
              ))}
              <span className="cp-phrase-ecouter">
                <Ecouter texte={ph.ar} petit />
              </span>
            </p>
            {mot?.p === p && choisi && (
              <div className="cp-analyse" role="status" data-c={ROLES[choisi[2]]?.c ?? "gris"}>
                <p className="cp-analyse-mot" lang="ar" dir="rtl">
                  {choisi[3] ? <MotRacine mot={choisi[0]} racine={choisi[3]} /> : choisi[0]}
                </p>
                <p className="cp-analyse-lu">{translitterer(choisi[0])}</p>
                <p className="cp-analyse-fr">« {choisi[1]} »</p>
                <p className="cp-analyse-role">
                  {ROLES[choisi[2]]?.nom}
                  {ROLES[choisi[2]]?.ar && (
                    <>
                      {" "}
                      <span lang="ar" dir="rtl">
                        ({ROLES[choisi[2]].ar})
                      </span>
                    </>
                  )}
                </p>
                {choisi[3] && (
                  <p className="cp-analyse-racine">
                    Racine :{" "}
                    <button type="button" className="ar-lien" lang="ar" onClick={() => onOuvrir(`racine/${choisi[3]}`)}>
                      {[...choisi[3]].join(" ")}
                    </button>
                  </p>
                )}
                {choisi[4] && <p className="cp-analyse-note">{choisi[4]}</p>}
              </div>
            )}
            {traductions && <p className="cp-phrase-fr">{ph.fr}</p>}
            <p className="cp-remarque">
              <Lightbulb className="size-4 shrink-0" aria-hidden="true" />
              {ph.remarque}
            </p>
          </li>
        ))}
      </ol>
      <Questions texte={texte} />
    </article>
  );
}

/** Les questions de compréhension, à la fin du texte (la bonne réponse est la première de la liste, l'ordre est mélangé). */
function Questions({ texte }: { texte: TexteExplique }) {
  const qs = texte.questions.filter((q): q is typeof q & { o: string[] } => "o" in q);
  const ordres = useMemo(() => qs.map((q) => q.o.map((_, i) => i).sort((a, b) => ((a * 7 + q.q.length) % 5) - ((b * 7 + q.q.length) % 5))), [qs]);
  const [reponses, setReponses] = useState<(number | null)[]>(() => qs.map(() => null));
  const [fini, setFini] = useState(false);
  const justes = reponses.filter((r) => r === 0).length;
  const toutes = reponses.every((r) => r !== null);
  return (
    <section className="cp-questions" aria-labelledby="titre-questions">
      <h3 id="titre-questions" className="lg-sous-titre">
        As-tu compris ?
      </h3>
      <ol>
        {qs.map((q, k) => (
          <li key={k} className="cp-question">
            <p className="cp-question-q" {...(/[ء-ي]/.test(q.q) ? { lang: "ar", dir: "auto" as const } : {})}>
              {q.q}
            </p>
            <div className="cp-question-options">
              {ordres[k].map((i) => (
                <button
                  key={i}
                  type="button"
                  className="ar-lec-option"
                  disabled={reponses[k] !== null}
                  data-etat={reponses[k] === null ? undefined : i === 0 ? "juste" : reponses[k] === i ? "faux" : undefined}
                  {...(/[ء-ي]/.test(q.o[i]) ? { lang: "ar", dir: "rtl" as const } : {})}
                  onClick={() => setReponses((r) => r.map((x, j) => (j === k ? i : x)))}
                >
                  {q.o[i]}
                </button>
              ))}
            </div>
            {reponses[k] !== null && <p className="cp-question-e">{q.e}</p>}
          </li>
        ))}
      </ol>
      {toutes && !fini && (
        <button
          type="button"
          className="bouton bouton-principal"
          onClick={() => {
            enregistrerSerie(serieTexte(texte.id), { juste: justes, total: qs.length });
            setFini(true);
          }}
        >
          <Check className="size-4" aria-hidden="true" />
          Enregistrer mon résultat : {justes}/{qs.length}
        </button>
      )}
      {fini && (
        <p className="cp-bravo" role="status">
          {justes === qs.length ? "Tout juste : ce texte n'a plus de secret pour toi." : `${justes} sur ${qs.length} : relis les phrases et les remarques, puis réessaie quand tu veux.`}
        </p>
      )}
    </section>
  );
}
