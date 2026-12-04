"use client";

import { ArrowLeft, ArrowRight, Ear, ExternalLink, GraduationCap, Grid3x3, Languages, Mic2, PenLine, Puzzle, Sparkles, Video, Volume2 } from "lucide-react";
import { useMemo, useState } from "react";
import {
  carteLettre,
  formes,
  type IdLettre,
  type Lettre,
  lettreDe,
  LETTRES,
  MAKHARIJ,
  nomCite,
  PAIRES,
  PARCOURS_ALPHABET,
  REGIONS,
  SIGNES,
  signeDe,
} from "@/lib/langues/arabe/alphabet";
import { GESTES, GESTES_SIGNES } from "@/lib/langues/arabe/articulation";
import { maitrise } from "@/lib/langues/srs";
import { useDonnees } from "../donnees";
import { Bouche, useSonEtGeste } from "./Bouche";
import { Ecouter, MotColore, SansVoixArabe } from "./outils";
import { ETAPES_LECTURE, etapeLecture } from "@/lib/langues/arabe/lecture";
import { EtapeLectureVue, LisToutSeul, ParcoursLecture } from "./Lecture";
import { LecteurPage, LecteurSourate } from "./LecteurCoran";
import { PageEchelle, PalierVue } from "./Pont";
import { palierDe } from "@/lib/langues/arabe/coran/pont";
import { description, Prononciation, syllabe } from "./Prononciation";
import { BienPrononcer } from "./BienPrononcer";
import { QuizAlphabet } from "./QuizAlphabet";
import { Syllabes } from "./Syllabes";
import { Symboles } from "./Symboles";
import { SonsCredits } from "./SonsCredits";
import { LECONS_VIDEO } from "@/lib/langues/arabe/sons/lecons-video";
import { EcrireLettres } from "./Ecrire";
import { JeuxLettres } from "./JeuxLettres";
import { LeconTajwidVue, ParcoursTajwid } from "./Tajwid";
import { leconTajwid, LECONS_TAJWID } from "@/lib/langues/arabe/tajwid/lecons";
import "./arabe.css";

/*
 * L'alphabet arabe : le parcours en huit étapes, le dictionnaire des lettres (une fiche par lettre :
 * formes, son, bouche en coupe, caractéristiques, mots), les signes (harakat), la bouche en coupe
 * pour tous les sons, les paires qui trompent l'oreille et le quiz.
 * Adresses : #alphabet, #alphabet/lettre/<id>, #alphabet/signe/<id>, #alphabet/etape/<n>,
 * #alphabet/quiz, #alphabet/paires, #alphabet/bouche, #alphabet/syllabes, #alphabet/ecrire[/<lettre>], #alphabet/jeux, #alphabet/lire[/<étape>|/seul],
 * #alphabet/tajwid[/<leçon>].
 */

type Ouvrir = (id: string | null) => void;

function Retour({ onOuvrir, vers = null, texte = "L'alphabet" }: { onOuvrir: Ouvrir; vers?: string | null; texte?: string }) {
  return (
    <button type="button" className="lg-retour-lien" onClick={() => onOuvrir(vers)}>
      <ArrowLeft className="size-4" aria-hidden="true" />
      {texte}
    </button>
  );
}

/** L'état d'une lettre dans la mémoire : nouvelle, en cours, apprise, maîtrisée. */
function useEtatsLettres() {
  const { cartes } = useDonnees();
  return useMemo(() => new Map(LETTRES.map((l) => [l.id, maitrise(cartes.get(carteLettre(l.id)))])), [cartes]);
}

export function Alphabet({ detail, onOuvrir }: { detail: string | null; onOuvrir: Ouvrir }) {
  const [genre, id, reste] = (detail ?? "").split("/");
  if (genre === "lettre" && lettreDe(id)) return <FicheLettre lettre={lettreDe(id)!} onOuvrir={onOuvrir} />;
  if (genre === "signe" && signeDe(id)) return <FicheSigne id={id} onOuvrir={onOuvrir} />;
  if (genre === "etape" && PARCOURS_ALPHABET.some((e) => e.id === id)) return <Etape n={id} onOuvrir={onOuvrir} />;
  if (genre === "quiz") return <PageQuiz onOuvrir={onOuvrir} />;
  if (genre === "paires") return <PagePaires onOuvrir={onOuvrir} />;
  if (genre === "bouche") return <Explorateur onOuvrir={onOuvrir} />;
  // Les symboles de la translittération (« symboles ») : ṭ, ḥ, ʿ, ā… et un décodeur.
  if (genre === "symboles") return <Symboles onOuvrir={onOuvrir} />;
  // Les vrais sons (« sons ») : ce qui parle, d'où ça vient, sous quelle licence.
  if (genre === "sons") return <SonsCredits onOuvrir={onOuvrir} />;
  // Le tajwīd : le parcours (« tajwid ») et chacune de ses leçons (« tajwid/nun »).
  if (genre === "tajwid" && id && leconTajwid(id)) return <LeconTajwidVue key={id} id={id} onOuvrir={onOuvrir} />;
  if (genre === "tajwid") return <ParcoursTajwid onOuvrir={onOuvrir} />;
  // Toutes les syllabes : chaque lettre avec chaque voyelle, le tanwīn et le son seul (« syllabes »).
  if (genre === "syllabes") return <Syllabes onOuvrir={onOuvrir} />;
  // Écrire les lettres : tracer chaque lettre sous ses quatre formes (« ecrire », « ecrire/qaf »).
  if (genre === "ecrire") return <EcrireLettres key={id ?? "toutes"} id={id ?? undefined} onOuvrir={onOuvrir} />;
  // Jeux de lettres : cinq exercices de débutant (« jeux »).
  if (genre === "jeux") return <JeuxLettres onOuvrir={onOuvrir} />;
  // Apprendre à lire : le parcours (« lire ») et chacune de ses étapes (« lire/fatha »).
  // « Lis tout seul » : de vrais mots de 2, 3, 4, 5 lettres et plus, lus sans aide (« lire/seul »).
  if (genre === "lire" && id === "seul") return <LisToutSeul onOuvrir={onOuvrir} />;
  // « Du mot à la page » : un palier (« lire/pont/liaisons »), une sourate (« lire/sourate/108 »), une page (« lire/page/2 »).
  if (genre === "lire" && id === "pont" && !reste) return <PageEchelle onOuvrir={onOuvrir} />;
  if (genre === "lire" && id === "pont" && reste && palierDe(reste)) return <PalierVue key={reste} id={reste} onOuvrir={onOuvrir} />;
  if (genre === "lire" && id === "sourate" && Number(reste) >= 1 && Number(reste) <= 114) return <LecteurSourate key={reste} s={Number(reste)} onOuvrir={onOuvrir} />;
  if (genre === "lire" && id === "page" && Number(reste) >= 1 && Number(reste) <= 604) return <LecteurPage key={reste} page={Number(reste)} onOuvrir={onOuvrir} />;
  if (genre === "lire" && id && etapeLecture(id)) return <EtapeLectureVue key={id} id={id} onOuvrir={onOuvrir} />;
  if (genre === "lire") return <ParcoursLecture onOuvrir={onOuvrir} />;
  return <AccueilAlphabet onOuvrir={onOuvrir} />;
}

/* ---------- L'accueil de l'alphabet ---------- */

function AccueilAlphabet({ onOuvrir }: { onOuvrir: Ouvrir }) {
  const etats = useEtatsLettres();
  const apprises = [...etats.values()].filter((m) => m === "appris" || m === "maitrise").length;
  // L'étape à reprendre : la première dont une lettre n'est pas encore apprise.
  const suivante = PARCOURS_ALPHABET.find((e) => e.lettres.some((l) => !["appris", "maitrise"].includes(etats.get(l) ?? "nouveau"))) ?? PARCOURS_ALPHABET[0];

  return (
    <section className="ar-alphabet" aria-labelledby="titre-alphabet">
      <header className="lg-section-tete">
        <div>
          <h2 id="titre-alphabet" className="lg-titre">
            L&apos;alphabet
          </h2>
          <p className="lg-chapo">
            Vingt-huit lettres, plus la hamza, qui s&apos;écrivent de droite à gauche, et autant de sons à placer au bon endroit de la bouche. Pour chacune : son dessin, son nom, son son, et la bouche en coupe qui montre le geste.
          </p>
        </div>
        <div className="ar-compteur" role="img" aria-label={`${apprises} lettres apprises sur ${LETTRES.length}`}>
          <span className="ar-compteur-nombre">{apprises}</span>
          <span className="ar-compteur-sur">/ {LETTRES.length} lettres apprises</span>
        </div>
      </header>

      <SansVoixArabe />

      <button type="button" className="ar-lec-banniere" onClick={() => onOuvrir("lire")}>
        <span className="ar-lec-banniere-mot" lang="ar" dir="rtl" aria-hidden="true">
          <span data-v="a">كَ</span>
          <span data-v="i">تِ</span>
          <span data-v="u">بُ</span>
        </span>
        <span>
          <strong>Apprendre à lire</strong>
          <span>
            {ETAPES_LECTURE.length} étapes, de la première syllabe à la lecture sans voyelles : les harakat, le soukoun, la chadda, le tanwīn, l&apos;article, la hamza…
          </span>
        </span>
        <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
      </button>

      <button type="button" className="ar-lec-banniere tj-banniere" onClick={() => onOuvrir("tajwid")}>
        <span className="ar-lec-banniere-mot tj-banniere-mot" lang="ar" dir="rtl" aria-hidden="true">
          <span data-tj="muet">ٱل</span>
          <span>ضَّ</span>
          <span data-tj="madd6">آ</span>
          <span>لِّ</span>
          <span data-tj="madd246">ي</span>
          <span>نَ</span>
        </span>
        <span>
          <strong>Le tajwīd</strong>
          <span>
            {LECONS_TAJWID.length} leçons pour réciter le Coran dans la lecture de Ḥafṣ : nūn et mīm sākin, ghunna, allongements en temps, qalqala, rāʾ, arrêt… sur des versets en couleur, avec des exercices corrigés.
          </span>
        </span>
        <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
      </button>

      <button type="button" className="ar-lec-banniere ar-pont-banniere" onClick={() => onOuvrir("lire/pont")}>
        <span className="ar-lec-banniere-mot ar-pont-banniere-mot" lang="ar" dir="rtl" aria-hidden="true">
          ﴿١﴾
        </span>
        <span>
          <strong>Du mot à la page du Coran</strong>
          <span>Treize paliers : les mots du muṣḥaf, les liaisons, les versets, les signes d&apos;arrêt, les pièges, les sourates, jusqu&apos;aux 604 pages, avec un récitateur.</span>
        </span>
        <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
      </button>

      <div className="ar-raccourcis">
        <button type="button" className="ar-raccourci ar-raccourci-principal" onClick={() => onOuvrir(`etape/${suivante.id}`)}>
          <GraduationCap className="size-6" aria-hidden="true" />
          <span>
            <strong>{apprises ? "Continuer le parcours" : "Commencer le parcours"}</strong>
            <span>
              Étape {suivante.id} : {suivante.titre}
            </span>
          </span>
        </button>
        <button type="button" className="ar-raccourci" onClick={() => onOuvrir("bouche")}>
          <Mic2 className="size-6" aria-hidden="true" />
          <span>
            <strong>La bouche en coupe</strong>
            <span>Tous les sons, d&apos;où ils sortent</span>
          </span>
        </button>
        <button type="button" className="ar-raccourci" onClick={() => onOuvrir("syllabes")}>
          <Grid3x3 className="size-6" aria-hidden="true" />
          <span>
            <strong>Toutes les syllabes</strong>
            <span>
              <span lang="ar">بَ بِ بُ</span>, <span lang="ar">بَا</span>, <span lang="ar">بٌ</span>, <span lang="ar">أَبْ</span>
            </span>
          </span>
        </button>
        <button type="button" className="ar-raccourci" onClick={() => onOuvrir("ecrire")}>
          <PenLine className="size-6" aria-hidden="true" />
          <span>
            <strong>Écrire les lettres</strong>
            <span>Tracer chaque forme du doigt</span>
          </span>
        </button>
        <button type="button" className="ar-raccourci" onClick={() => onOuvrir("jeux")}>
          <Puzzle className="size-6" aria-hidden="true" />
          <span>
            <strong>Jeux de lettres</strong>
            <span>Ordre, grille, mots liés, dictée</span>
          </span>
        </button>
        <button type="button" className="ar-raccourci" onClick={() => onOuvrir("quiz")}>
          <Sparkles className="size-6" aria-hidden="true" />
          <span>
            <strong>Quiz des lettres</strong>
            <span>Noms, formes, lecture, écoute</span>
          </span>
        </button>
        <button type="button" className="ar-raccourci" onClick={() => onOuvrir("symboles")}>
          <Languages className="size-6" aria-hidden="true" />
          <span>
            <strong>Les symboles</strong>
            <span>ṭ, ḥ, ʿ, ā… ce que veut dire chaque signe de la translittération</span>
          </span>
        </button>
        <button type="button" className="ar-raccourci" onClick={() => onOuvrir("sons")}>
          <Volume2 className="size-6" aria-hidden="true" />
          <span>
            <strong>Les vrais sons</strong>
            <span>Enregistrements vérifiés, récitateurs, d&apos;où viennent les sons</span>
          </span>
        </button>
        <button type="button" className="ar-raccourci" onClick={() => onOuvrir("paires")}>
          <Ear className="size-6" aria-hidden="true" />
          <span>
            <strong>Les paires qui trompent</strong>
            <span>
              <span lang="ar">ح / ه</span>, <span lang="ar">ق / ك</span>, <span lang="ar">ع / ء</span>…
            </span>
          </span>
        </button>
      </div>

      <h3 className="lg-sous-titre">Le parcours, en huit étapes</h3>
      <ol className="ar-etapes-grille">
        {PARCOURS_ALPHABET.map((e) => {
          const faites = e.lettres.filter((l) => ["appris", "maitrise"].includes(etats.get(l) ?? "nouveau")).length;
          return (
            <li key={e.id}>
              <button type="button" className="ar-etape" data-finie={faites === e.lettres.length || undefined} onClick={() => onOuvrir(`etape/${e.id}`)}>
                <span className="ar-etape-num">{e.id}</span>
                <span className="ar-etape-lettres" lang="ar" dir="rtl">
                  {e.lettres.map((l) => lettreDe(l)!.lettre).join(" ")}
                </span>
                <span className="ar-etape-titre">{e.titre}</span>
                <span className="ar-etape-avance">
                  {faites} / {e.lettres.length} apprises
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <h3 className="lg-sous-titre">Le dictionnaire des lettres</h3>
      <p className="ar-aide">Dans l&apos;ordre de l&apos;alphabet, de droite à gauche. Touche une lettre pour tout savoir d&apos;elle.</p>
      <ul className="ar-lettres" dir="rtl">
        {LETTRES.map((l) => (
          <li key={l.id}>
            <button type="button" className="ar-tuile" data-etat={etats.get(l.id)} onClick={() => onOuvrir(`lettre/${l.id}`)} aria-label={`${l.nomLatin}, ${l.translit}`}>
              <span className="ar-tuile-glyphe" lang="ar">
                {l.lettre}
              </span>
              <span className="ar-tuile-nom" dir="ltr">
                {l.nomLatin}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <h3 className="lg-sous-titre">Les signes</h3>
      <p className="ar-aide">Les voyelles brèves (harakat) et les autres signes posés sur les lettres.</p>
      <ul className="ar-signes">
        {SIGNES.map((s) => (
          <li key={s.id}>
            <button type="button" className="ar-tuile ar-tuile-signe" onClick={() => onOuvrir(`signe/${s.id}`)}>
              <span className="ar-tuile-glyphe" lang="ar" dir="rtl">
                {s.montre}
              </span>
              <span className="ar-tuile-nom">{s.nomLatin}</span>
              <span className="ar-tuile-son">{s.son}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- La fiche d'une lettre ---------- */

const NOMS_FORMES = { isolee: "Seule", debut: "Au début", milieu: "Au milieu", fin: "À la fin" } as const;

function FicheLettre({ lettre, onOuvrir }: { lettre: Lettre; onOuvrir: Ouvrir }) {
  const f = formes(lettre);
  const rang = LETTRES.findIndex((l) => l.id === lettre.id);
  const avant = LETTRES[rang - 1];
  const apres = LETTRES[rang + 1];
  const paires = PAIRES.filter((p) => p.lettres.includes(lettre.id));

  return (
    <article className="ar-fiche" aria-labelledby="titre-lettre">
      <Retour onOuvrir={onOuvrir} />

      <header className="ar-fiche-tete">
        <p className="ar-fiche-glyphe" lang="ar" aria-hidden="true">
          {lettre.lettre}
        </p>
        <div>
          <h2 id="titre-lettre" className="lg-titre">
            {lettre.nomLatin}{" "}
            <span lang="ar" dir="rtl" className="ar-fiche-nom">
              {nomCite(lettre)}
            </span>
          </h2>
          <p className="ar-fiche-son">
            Son : <strong>{lettre.translit}</strong> · <span className="ar-api">/{lettre.api}/</span>
          </p>
          <p className="ar-fiche-comme">{lettre.commeEn}</p>
          {lettre.nomComplet && (
            <p className="ar-fiche-comme">
              Nom complet :{" "}
              <span lang="ar" dir="rtl">
                {lettre.nomComplet.ar}
              </span>{" "}
              ({lettre.nomComplet.latin}). On dit couramment « {lettre.nomLatin} », sans la hamza finale, comme le Coran lit ses lettres isolées (طه : « ṭā-hā »).
            </p>
          )}
          {/* La lettre seule, rien d'autre : son nom, dit comme en arabe littéraire (qāf, alif, hamza). */}
          <div className="ar-ecoutes">
            <Ecouter texte={lettre.nom} libelle={`Écouter la lettre : ${lettre.nomLatin}`} lecture="pause" />
          </div>
          {/* Un professeur qui la prononce et l'explique, en français (Al Jazeera Learning ; rien n'est copié). */}
          <a className="ar-lecon-video" href={LECONS_VIDEO[lettre.id].url} target="_blank" rel="noopener noreferrer">
            <Video className="size-5" aria-hidden="true" />
            <span>
              <strong>Un professeur la prononce</strong>
              <span>Leçon vidéo n° {LECONS_VIDEO[lettre.id].n}, Al Jazeera Learning (en français)</span>
            </span>
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      <section aria-label="Les formes de la lettre">
        <h3 className="lg-sous-titre">Ses formes</h3>
        <ul className="ar-formes" dir="rtl">
          {(Object.keys(NOMS_FORMES) as (keyof typeof NOMS_FORMES)[]).map((k) => (
            <li key={k}>
              <span className="ar-forme" lang="ar">
                {f[k]}
              </span>
              <span className="ar-forme-nom" dir="ltr">
                {NOMS_FORMES[k]}
              </span>
            </li>
          ))}
        </ul>
        <ul className="ar-badges">
          {!lettre.lieeApres && lettre.id !== "hamza" && <li>Ne se lie jamais à la lettre suivante</li>}
          {lettre.id !== "alif" && lettre.id !== "hamza" && <li>{lettre.solaire ? "Lettre solaire : le lām de الـ s'efface devant elle (الشَّمْسُ)" : "Lettre lunaire : le lām de الْـ se prononce devant elle (الْقَمَرُ)"}</li>}
        </ul>
      </section>

      <section aria-labelledby="titre-prononcer">
        <h3 id="titre-prononcer" className="lg-sous-titre">
          Comment la prononcer
        </h3>
        <Prononciation lettre={lettre} />
        <BienPrononcer lettre={lettre} />
        <div className="ar-conseil">
          <p className="font-semibold">Pour un francophone</p>
          <p>{lettre.conseil}</p>
        </div>
      </section>

      <section aria-labelledby="titre-mots">
        <h3 id="titre-mots" className="lg-sous-titre">
          Dans des mots
        </h3>
        <ul className="ar-exemples">
          {lettre.exemples.map((e, i) => (
            <li key={e.ar} className="ar-exemple">
              <span className="ar-exemple-place">{["au début", "au milieu", "à la fin"][i]}</span>
              <MotColore mot={e.ar} lettre={lettre.id === "hamza" ? "ء" : lettre.lettre} />
              <span className="ar-exemple-sens">
                <em>{e.translit}</em>, {e.fr}
              </span>
              <Ecouter texte={e.ar} libelle={e.translit} translit={e.translit} petit />
            </li>
          ))}
        </ul>
      </section>

      {(lettre.confusions?.length || paires.length > 0) && (
        <section aria-labelledby="titre-confusions">
          <h3 id="titre-confusions" className="lg-sous-titre">
            Ne la confonds pas avec
          </h3>
          {lettre.confusions && (
            <ul className="ar-confusions">
              {lettre.confusions.map((id) => (
                <li key={id}>
                  <button type="button" className="ar-tuile ar-tuile-petite" onClick={() => onOuvrir(`lettre/${id}`)}>
                    <span className="ar-tuile-glyphe" lang="ar">
                      {lettreDe(id)!.lettre}
                    </span>
                    <span className="ar-tuile-nom">{lettreDe(id)!.nomLatin}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {paires.map((p) => (
            <div key={`${p.mots[0].ar}-${p.mots[1].ar}`} className="ar-paire">
              {p.mots.map((m) => (
                <span key={m.ar} className="ar-paire-mot">
                  <span lang="ar" dir="rtl" className="ar-glyphe-moyen">
                    {m.ar}
                  </span>
                  <span>
                    {m.translit}, {m.fr}
                  </span>
                  <Ecouter texte={m.ar} libelle={m.translit} translit={m.translit} petit />
                </span>
              ))}
              <p className="ar-paire-astuce">{p.astuce}</p>
            </div>
          ))}
        </section>
      )}

      <nav className="ar-fiche-nav" aria-label="Lettres voisines">
        {avant ? (
          <button type="button" className="ar-voisine" onClick={() => onOuvrir(`lettre/${avant.id}`)}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span lang="ar">{avant.lettre}</span> {avant.nomLatin}
          </button>
        ) : (
          <span />
        )}
        {apres && (
          <button type="button" className="ar-voisine" onClick={() => onOuvrir(`lettre/${apres.id}`)}>
            {apres.nomLatin} <span lang="ar">{apres.lettre}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        )}
      </nav>
    </article>
  );
}

/* ---------- La fiche d'un signe ---------- */

function FicheSigne({ id, onOuvrir }: { id: string; onOuvrir: Ouvrir }) {
  const s = signeDe(id)!;
  const geste = GESTES_SIGNES[s.id];
  const { jouer, son, prononcer } = useSonEtGeste();
  return (
    <article className="ar-fiche" aria-labelledby="titre-signe">
      <Retour onOuvrir={onOuvrir} />
      <header className="ar-fiche-tete">
        <p className="ar-fiche-glyphe" lang="ar" dir="rtl" aria-hidden="true">
          {s.montre}
        </p>
        <div>
          <h2 id="titre-signe" className="lg-titre">
            {s.nomLatin}{" "}
            <span lang="ar" dir="rtl" className="ar-fiche-nom">
              {s.nom}
            </span>
          </h2>
          <p className="ar-fiche-son">
            Son : <strong>{s.son}</strong>
          </p>
          <div className="ar-ecoutes">
            <Ecouter texte={s.dit ?? s.montre} libelle="Écouter" lecture={s.dit ? undefined : "complet"} />
          </div>
        </div>
      </header>
      <p className="ar-texte">{s.explication}</p>
      {geste && (
        <div className="ar-prononciation">
          <div className="ar-planche">
            <Bouche geste={geste} relache={null} jouer={jouer} son={son} titre={`La bouche pour la voyelle ${s.nomLatin}`} />
          </div>
          <div className="ar-commandes">
            <button type="button" className="bouton bouton-principal" onClick={() => prononcer(s.montre)}>
              <Volume2 className="size-5" aria-hidden="true" />
              Écouter et voir
            </button>
          </div>
        </div>
      )}
      <h3 className="lg-sous-titre">Dans des mots</h3>
      <ul className="ar-exemples">
        {s.exemples.map((e) => (
          <li key={e.ar} className="ar-exemple">
            <span className="ar-mot" lang="ar" dir="rtl">
              {e.ar}
            </span>
            <span className="ar-exemple-sens">
              <em>{e.translit}</em>, {e.fr}
            </span>
            <Ecouter texte={e.ar} libelle={e.translit} translit={e.translit} petit />
          </li>
        ))}
      </ul>
    </article>
  );
}

/* ---------- Une étape du parcours ---------- */

function Etape({ n, onOuvrir }: { n: string; onOuvrir: Ouvrir }) {
  const etape = PARCOURS_ALPHABET.find((e) => e.id === n)!;
  const [quiz, setQuiz] = useState(false);
  const suivante = PARCOURS_ALPHABET.find((e) => Number(e.id) === Number(n) + 1);
  return (
    <section className="ar-etape-page" aria-labelledby="titre-etape">
      <Retour onOuvrir={onOuvrir} />
      <p className="lg-etiquette">Étape {etape.id} sur {PARCOURS_ALPHABET.length}</p>
      <h2 id="titre-etape" className="lg-titre">
        {etape.titre}
      </h2>
      <p className="lg-chapo">{etape.idee}</p>
      <SansVoixArabe />

      {!quiz ? (
        <>
          <ul className="ar-cartes-lettres">
            {etape.lettres.map((id) => {
              const l = lettreDe(id)!;
              return (
                <li key={id} className="ar-carte-lettre">
                  <span className="ar-carte-glyphe" lang="ar">
                    {l.lettre}
                  </span>
                  <span className="ar-carte-nom">
                    {l.nomLatin} <span lang="ar">{l.nom}</span>
                  </span>
                  <span className="ar-carte-son">{l.commeEn}</span>
                  <span className="ar-formes-mini" lang="ar" dir="rtl">
                    {Object.values(formes(l)).join("  ")}
                  </span>
                  <span className="ar-carte-actions">
                    <Ecouter texte={l.nom} libelle="Écouter" petit />
                    <button type="button" className="ar-lien" onClick={() => onOuvrir(`lettre/${id}`)}>
                      Sa fiche et sa bouche
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>
          {etape.signes && (
            <>
              <h3 className="lg-sous-titre">{etape.signes.length > 1 ? "Et des signes" : "Et un signe"}</h3>
              <ul className="ar-signes">
                {etape.signes.map((sid) => {
                  const s = signeDe(sid)!;
                  return (
                    <li key={sid}>
                      <button type="button" className="ar-tuile ar-tuile-signe" onClick={() => onOuvrir(`signe/${sid}`)}>
                        <span className="ar-tuile-glyphe" lang="ar" dir="rtl">
                          {s.montre}
                        </span>
                        <span className="ar-tuile-nom">{s.nomLatin}</span>
                        <span className="ar-tuile-son">{s.son}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
          <button type="button" className="bouton bouton-principal ar-gros-bouton" onClick={() => setQuiz(true)}>
            Je m&apos;entraîne sur ces lettres
          </button>
        </>
      ) : (
        <>
          <QuizAlphabet lettres={etape.lettres} longueur={Math.max(8, etape.lettres.length * 3)} />
          <div className="ar-commandes">
            <button type="button" className="ar-bascule" onClick={() => setQuiz(false)}>
              Revoir les lettres
            </button>
            {suivante && (
              <button type="button" className="bouton bouton-principal" onClick={() => onOuvrir(`etape/${suivante.id}`)}>
                Étape suivante : {suivante.titre}
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </>
      )}
    </section>
  );
}

/* ---------- Le quiz de toutes les lettres ---------- */

function PageQuiz({ onOuvrir }: { onOuvrir: Ouvrir }) {
  const etats = useEtatsLettres();
  const [toutes, setToutes] = useState(false);
  // Par défaut, les lettres déjà vues (et au moins les huit premières) ; sinon tout l'alphabet.
  const vues = LETTRES.filter((l) => etats.get(l.id) !== "nouveau").map((l) => l.id);
  const lettres: IdLettre[] = toutes || vues.length < 8 ? LETTRES.map((l) => l.id) : vues;
  return (
    <section aria-labelledby="titre-quiz">
      <Retour onOuvrir={onOuvrir} />
      <h2 id="titre-quiz" className="lg-titre">
        Quiz des lettres
      </h2>
      <p className="lg-chapo">Noms, formes au début, au milieu et à la fin des mots, lecture des syllabes, écoute.</p>
      <label className="ar-case">
        <input type="checkbox" checked={toutes || vues.length < 8} disabled={vues.length < 8} onChange={(e) => setToutes(e.target.checked)} />
        Tout l&apos;alphabet {vues.length >= 8 ? `(sinon : les ${vues.length} lettres déjà vues)` : ""}
      </label>
      <QuizAlphabet key={String(toutes)} lettres={lettres} longueur={15} />
    </section>
  );
}

/* ---------- Les paires qui trompent ---------- */

function PagePaires({ onOuvrir }: { onOuvrir: Ouvrir }) {
  const [quiz, setQuiz] = useState(false);
  return (
    <section aria-labelledby="titre-paires">
      <Retour onOuvrir={onOuvrir} />
      <h2 id="titre-paires" className="lg-titre">
        Les paires qui trompent
      </h2>
      <p className="lg-chapo">Des mots qui ne diffèrent que par une lettre que l&apos;oreille française n&apos;entend pas encore. Écoute-les côte à côte, puis teste ton oreille.</p>
      <SansVoixArabe />
      {quiz ? (
        <>
          <QuizAlphabet lettres={[]} paires longueur={10} />
          <button type="button" className="ar-bascule" onClick={() => setQuiz(false)}>
            Revoir les paires
          </button>
        </>
      ) : (
        <>
          <button type="button" className="bouton bouton-principal ar-gros-bouton" onClick={() => setQuiz(true)}>
            <Ear className="size-5" aria-hidden="true" />
            Teste ton oreille
          </button>
          {PAIRES.map((p) => (
            <div key={`${p.mots[0].ar}-${p.mots[1].ar}`} className="ar-paire">
              <p className="ar-paire-lettres" lang="ar" dir="rtl">
                {lettreDe(p.lettres[0])!.lettre} / {lettreDe(p.lettres[1])!.lettre}
              </p>
              {p.mots.map((m) => (
                <span key={m.ar} className="ar-paire-mot">
                  <span lang="ar" dir="rtl" className="ar-glyphe-moyen">
                    {m.ar}
                  </span>
                  <span>
                    {m.translit}, {m.fr}
                  </span>
                  <Ecouter texte={m.ar} libelle={m.translit} translit={m.translit} petit />
                </span>
              ))}
              <p className="ar-paire-astuce">{p.astuce}</p>
            </div>
          ))}
        </>
      )}
    </section>
  );
}

/* ---------- La bouche en coupe : tous les sons ---------- */

function Explorateur({ onOuvrir }: { onOuvrir: Ouvrir }) {
  const [choisie, setChoisie] = useState<IdLettre>("ba");
  const { jouer, son, prononcer } = useSonEtGeste();
  const [lent, setLent] = useState(false);
  const [noms, setNoms] = useState(true);
  const lettre = lettreDe(choisie)!;
  const geste = GESTES[choisie];
  const makhraj = MAKHARIJ.find((m) => m.id === lettre.makhraj)!;
  return (
    <section className="ar-explorateur" aria-labelledby="titre-bouche">
      <Retour onOuvrir={onOuvrir} />
      <h2 id="titre-bouche" className="lg-titre">
        La bouche en coupe
      </h2>
      <p className="lg-chapo">Les dix-sept endroits d&apos;où sortent les lettres (makhārij), de la gorge aux lèvres. Choisis une lettre : la bouche fait son geste.</p>

      <div className="ar-explorateur-grille">
        <div>
          <div className="ar-planche ar-planche-grande">
            <Bouche geste={geste} relache={geste.mode === "voyelle" || geste.mode === "glisse" ? null : "a"} jouer={jouer} son={son} lent={lent} noms={noms} titre={description(lettre, geste)} />
          </div>
          <div className="ar-commandes">
            <button type="button" className="bouton bouton-principal" onClick={() => prononcer(syllabe(lettre, "a"), lent)}>
              <Volume2 className="size-5" aria-hidden="true" />
              Écouter et voir
            </button>
            <button type="button" className="ar-bascule" aria-pressed={lent} onClick={() => setLent((v) => !v)}>
              Lentement
            </button>
            <button type="button" className="ar-bascule" aria-pressed={noms} onClick={() => setNoms((v) => !v)}>
              Noms des parties
            </button>
            <Ecouter texte={lettre.nom} libelle={lettre.nomLatin} />
          </div>
          <p className="ar-explorateur-legende">
            <span lang="ar" className="ar-glyphe-moyen">
              {lettre.lettre}
            </span>{" "}
            <strong>{lettre.nomLatin}</strong> — {makhraj.nom} <span lang="ar">({makhraj.nomAr})</span>. {makhraj.ou}{" "}
            <button type="button" className="ar-lien" onClick={() => onOuvrir(`lettre/${lettre.id}`)}>
              Sa fiche complète
            </button>
          </p>
        </div>

        <div className="ar-regions">
          {REGIONS.filter((r) => r.id !== "nez").map((r) => (
            <div key={r.id} className="ar-region">
              <p className="ar-region-titre">
                {r.nom} <span lang="ar">{r.nomAr}</span>
              </p>
              {MAKHARIJ.filter((m) => m.region === r.id).map((m) => {
                const lettres = LETTRES.filter((l) => l.makhraj === m.id);
                if (!lettres.length) return null;
                return (
                  <div key={m.id} className="ar-makhraj-ligne">
                    <span className="ar-makhraj-nom">{m.nom}</span>
                    <span className="ar-makhraj-lettres">
                      {lettres.map((l) => (
                        <button
                          key={l.id}
                          type="button"
                          className="ar-lettre-bouton"
                          aria-pressed={choisie === l.id}
                          aria-label={l.nomLatin}
                          onClick={() => {
                            setChoisie(l.id);
                            prononcer(syllabe(l, "a"), lent);
                          }}
                        >
                          <span lang="ar">{l.lettre}</span>
                        </button>
                      ))}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
          <div className="ar-region">
            <p className="ar-region-titre">
              Le nez <span lang="ar">الْخَيْشُومُ</span>
            </p>
            <div className="ar-makhraj-ligne">
              <span className="ar-makhraj-nom">La résonance (ghunna) du mīm et du nūn</span>
              <span className="ar-makhraj-lettres">
                {(["mim", "nun"] as IdLettre[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    className="ar-lettre-bouton"
                    aria-pressed={choisie === id}
                    aria-label={lettreDe(id)!.nomLatin}
                    onClick={() => {
                      setChoisie(id);
                      prononcer(syllabe(lettreDe(id)!, "a"), lent);
                    }}
                  >
                    <span lang="ar">{lettreDe(id)!.lettre}</span>
                  </button>
                ))}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
