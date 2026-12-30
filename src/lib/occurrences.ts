import "server-only";
import { sansLiens } from "./liens";
import {
  analyserRequete,
  compter,
  construireVocabulaire,
  corriger,
  famille,
  normaliserVite,
  passages,
  suggerer,
  termesDe,
  type EntreeVocabulaire,
  type Passage,
  type Requete,
  type Vocabulaire,
} from "./occurrences-texte";
import type { Criteres, Resultat } from "./recherche";
import { dbAdmin, dbPublic } from "./supabase";

/*
 * Recherche par occurrences, côté serveur.
 *
 * Les textes des articles restent en mémoire entre deux recherches : à chaque fois, on ne relit dans
 * la base que la liste des articles visibles (identifiant et date), puis les seuls textes nouveaux ou
 * modifiés. Compter un mot dans toute la bibliothèque prend alors quelques millisecondes.
 *
 * Un lecteur passe par la clé publique : la base ne lui donne que le contenu publié. Le créateur a sa
 * propre mémoire, à part, avec ses brouillons. Rien ne passe de l'une à l'autre.
 */

type Legere = { id: string; updated_at: string; statut: "publie" | "brouillon"; bloc_id: string; categorie_id: string };

type Fiche = Legere & {
  titre: string;
  titreNorme: string;
  /** Résumé et contenu, dans l'ordre de lecture. */
  texte: string;
  norme: string;
  versets: string;
  hadiths: string;
  objections: string;
};

type Categorie = { id: string; titre: string; parent_id: string | null; bloc_id: string };
type Bloc = { id: string; titre: string; slug: string; accent: string; espace: string };

type Memoire = {
  fiches: Map<string, Fiche>;
  liste: { legeres: Legere[]; categories: Map<string, Categorie>; blocs: Map<string, Bloc>; lueLe: number } | null;
  enCours: Promise<void> | null;
  vocabulaire: { version: string; mots: Vocabulaire } | null;
};

const nouvelle = (): Memoire => ({ fiches: new Map(), liste: null, enCours: null, vocabulaire: null });
/* La page de recherche et les routes /api/recherche sont des paquets de code séparés : sans cet objet commun, chacun relirait tous les textes. */
const commun = globalThis as unknown as { __memoiresOccurrences?: { public: Memoire; createur: Memoire } };
const memoires = (commun.__memoiresOccurrences ??= { public: nouvelle(), createur: nouvelle() });
/** Durée pendant laquelle la liste des articles n'est pas relue (une frappe au clavier ne relit pas la base). */
const FRAICHEUR_MS = { public: 20_000, createur: 3_000 };

const PAQUET = 1000;
const LOT_TEXTES = 40;
/** Paquets de textes lus en même temps. */
const LECTURES = 16;

async function lireTout<T>(lire: (debut: number, fin: number) => PromiseLike<{ data: unknown; error: { message: string } | null }>): Promise<T[]> {
  const lignes: T[] = [];
  for (let debut = 0; ; debut += PAQUET) {
    const { data, error } = await lire(debut, debut + PAQUET - 1);
    if (error) throw new Error(error.message);
    const paquet = (data ?? []) as T[];
    lignes.push(...paquet);
    if (paquet.length < PAQUET) return lignes;
  }
}

async function actualiser(createur: boolean): Promise<void> {
  const memoire = createur ? memoires.createur : memoires.public;
  const base = createur ? dbAdmin() : dbPublic();
  const [legeres, categories, blocs] = await Promise.all([
    lireTout<Legere>((a, b) => {
      const r = base.from("articles").select("id, updated_at, statut, bloc_id, categorie_id");
      return (createur ? r.is("supprime_le", null) : r).order("id").range(a, b);
    }),
    lireTout<Categorie>((a, b) => {
      const r = base.from("categories").select("id, titre, parent_id, bloc_id");
      return (createur ? r.is("supprime_le", null) : r).order("id").range(a, b);
    }),
    lireTout<Bloc>((a, b) => base.from("blocs").select("id, titre, slug, accent, espace").order("ordre").range(a, b)),
  ]);

  const parId = new Map(categories.map((c) => [c.id, c]));
  // Un article rangé sous une catégorie mise à la corbeille n'apparaît pas, même pour le créateur.
  const visibles = legeres.filter((l) => {
    let c = parId.get(l.categorie_id);
    for (let i = 0; c && i < 100; i++) {
      if (!c.parent_id) return true;
      c = parId.get(c.parent_id);
    }
    return false;
  });

  const garde = new Set(visibles.map((l) => l.id));
  for (const id of memoire.fiches.keys()) if (!garde.has(id)) memoire.fiches.delete(id);
  const manquantes = visibles.filter((l) => memoire.fiches.get(l.id)?.updated_at !== l.updated_at);
  const lots: Legere[][] = [];
  for (let i = 0; i < manquantes.length; i += LOT_TEXTES) lots.push(manquantes.slice(i, i + LOT_TEXTES));
  for (let i = 0; i < lots.length; i += LECTURES) {
    await Promise.all(
      lots.slice(i, i + LECTURES).map(async (lot) => {
        const { data, error } = await base
          .from("articles")
          .select("id, titre, resume, contenu_texte, texte_versets, texte_hadiths, texte_objections")
          .in("id", lot.map((l) => l.id));
        if (error) throw new Error(error.message);
        const legere = new Map(lot.map((l) => [l.id, l]));
        for (const a of (data ?? []) as { id: string; titre: string; resume: string; contenu_texte: string; texte_versets: string; texte_hadiths: string; texte_objections: string }[]) {
          const l = legere.get(a.id);
          if (!l) continue;
          // Un lien [[Titre]] se lit, se compte et s'affiche par son texte, comme dans l'article.
          const texte = sansLiens([a.resume.trim(), a.contenu_texte].filter(Boolean).join("\n"));
          memoire.fiches.set(a.id, {
            ...l,
            titre: a.titre,
            titreNorme: normaliserVite(a.titre),
            texte,
            norme: normaliserVite(texte),
            versets: sansLiens(a.texte_versets),
            hadiths: sansLiens(a.texte_hadiths),
            objections: sansLiens(a.texte_objections),
          });
        }
      }),
    );
  }
  // Statut et classement peuvent changer sans que le texte change.
  for (const l of visibles) {
    const f = memoire.fiches.get(l.id);
    if (f) Object.assign(f, l);
  }
  memoire.liste = { legeres: visibles, categories: parId, blocs: new Map(blocs.map((b) => [b.id, b])), lueLe: Date.now() };
}

async function charger(createur: boolean): Promise<Memoire & { liste: NonNullable<Memoire["liste"]> }> {
  const memoire = createur ? memoires.createur : memoires.public;
  const fraicheur = createur ? FRAICHEUR_MS.createur : FRAICHEUR_MS.public;
  if (!memoire.liste || Date.now() - memoire.liste.lueLe > fraicheur) {
    // Deux recherches simultanées partagent la même lecture.
    memoire.enCours ??= actualiser(createur).finally(() => {
      memoire.enCours = null;
    });
    await memoire.enCours;
  }
  return memoire as Memoire & { liste: NonNullable<Memoire["liste"]> };
}

function vocabulaireDe(memoire: Memoire): Vocabulaire {
  let recent = "";
  for (const f of memoire.fiches.values()) if (f.updated_at > recent) recent = f.updated_at;
  const version = `${memoire.fiches.size}:${recent}`;
  if (memoire.vocabulaire?.version !== version) {
    const textes = [...memoire.fiches.values()].map((f) => `${f.titre}\n${f.texte}`);
    memoire.vocabulaire = { version, mots: construireVocabulaire(textes) };
  }
  return memoire.vocabulaire.mots;
}

function cheminDe(f: Legere, liste: NonNullable<Memoire["liste"]>): string {
  const titres: string[] = [];
  let c = liste.categories.get(f.categorie_id);
  for (let i = 0; c && i < 100; i++) {
    titres.unshift(c.titre);
    c = c.parent_id ? liste.categories.get(c.parent_id) : undefined;
  }
  return [liste.blocs.get(f.bloc_id)?.titre, ...titres].filter(Boolean).join(" › ");
}

function racineDe(f: Legere, liste: NonNullable<Memoire["liste"]>): Categorie | undefined {
  let c = liste.categories.get(f.categorie_id);
  for (let i = 0; c?.parent_id && i < 100; i++) c = liste.categories.get(c.parent_id);
  return c;
}

export type Repartition = { id: string; titre: string; accent: string; occurrences: number; articles: number; categories: { id: string; titre: string; occurrences: number; articles: number }[] };

export type BilanOccurrences = {
  /** Mots réellement cherchés, avec leur nombre dans tous les articles trouvés. */
  mots: { libelle: string; nombre: number }[];
  total: number;
  articles: number;
  /** Aucun article ne contient tous les mots : ceux qui en contiennent le plus sont montrés. */
  partiel: boolean;
  /** Faute de frappe corrigée. */
  correction: { avant: string; apres: string } | null;
  /** Articles dont le titre parle exactement de ce qui est cherché. */
  direct: { id: string; titre: string; statut: string }[];
  famille: EntreeVocabulaire[];
  repartition: Repartition[];
};

export type ResultatOccurrences = Resultat & { occurrences: number; parMot: { libelle: string; nombre: number }[]; passages: Passage[] };

type Compte = { fiche: Fiche; nombres: number[]; total: number; groupes: number };

function dansLeTemps(f: Fiche, c: Criteres): boolean {
  const jour = f.updated_at.slice(0, 10);
  return (!c.depuis || jour >= c.depuis) && (!c.jusqua || jour <= c.jusqua);
}

/** Articles classés par nombre d'occurrences ; null si la requête ne contient aucun mot. */
export async function rechercherOccurrences(
  c: Criteres,
  createur: boolean,
): Promise<{ bilan: BilanOccurrences; articles: Compte[]; preparer: (lot: Compte[]) => ResultatOccurrences[] } | null> {
  let requete = analyserRequete(c.q);
  if (requete.groupes.length === 0) return null;
  const memoire = await charger(createur);
  const { liste } = memoire;

  let autorises: Set<string> | null = null;
  if (c.etiquettes.length > 0) {
    const base = createur ? dbAdmin() : dbPublic();
    const { data, error } = await base.from("articles_etiquettes").select("article_id, etiquettes!inner(cle)").in("etiquettes.cle", c.etiquettes).limit(5000);
    if (error) throw new Error(error.message);
    autorises = new Set(((data ?? []) as unknown as { article_id: string }[]).map((l) => l.article_id));
  }

  const sousTypes = c.types.filter((t) => t === "verset" || t === "hadith" || t === "objection");
  const seulementDedans = sousTypes.length > 0 && !c.types.includes("article");
  const textesDe = (f: Fiche): { titre: string; norme: string; texte: string } => {
    if (!seulementDedans) return { titre: f.titreNorme, norme: f.norme, texte: f.texte };
    const texte = [sousTypes.includes("verset") ? f.versets : "", sousTypes.includes("hadith") ? f.hadiths : "", sousTypes.includes("objection") ? f.objections : ""].filter(Boolean).join("\n");
    return { titre: "", norme: normaliserVite(texte), texte };
  };

  const candidats = [...memoire.fiches.values()].filter(
    (f) => (c.statut === "tous" || f.statut === c.statut || !createur) && (!autorises || autorises.has(f.id)) && dansLeTemps(f, c),
  );

  const evaluer = (r: Requete): Compte[] => {
    const termes = termesDe(r);
    const comptes: Compte[] = [];
    for (const fiche of candidats) {
      const { titre, norme } = textesDe(fiche);
      if (r.exclus.some((t) => compter(titre, t) + compter(norme, t) > 0)) continue;
      const nombres = termes.map((t) => compter(titre, t) + compter(norme, t));
      const total = nombres.reduce((s, x) => s + x, 0);
      if (total === 0) continue;
      let i = 0;
      const groupes = r.groupes.filter((g) => g.map(() => nombres[i++]).some((x) => x > 0)).length;
      comptes.push({ fiche, nombres, total, groupes });
    }
    return comptes;
  };

  let comptes = evaluer(requete);
  let correction: BilanOccurrences["correction"] = null;
  // Un mot introuvable est peut-être mal tapé : on essaie le mot existant le plus proche.
  if (comptes.length === 0) {
    const vocabulaire = vocabulaireDe(memoire);
    let corrigee = c.q;
    for (const t of termesDe(requete)) {
      if (t.mots.length !== 1) continue;
      const proche = corriger(vocabulaire, t.mots[0]);
      if (proche) corrigee = corrigee.replace(t.libelle, proche.mot);
    }
    if (corrigee !== c.q) {
      const autre = analyserRequete(corrigee);
      const trouves = evaluer(autre);
      if (trouves.length > 0) {
        correction = { avant: c.q, apres: corrigee };
        requete = autre;
        comptes = trouves;
      }
    }
  }

  const termes = termesDe(requete);
  const complets = comptes.filter((x) => x.groupes === requete.groupes.length);
  const partiel = complets.length === 0 && comptes.length > 0;
  const retenus = partiel ? comptes : complets;

  // Où sont ces occurrences ? Calculé avant le choix du lieu, pour proposer les autres blocs.
  const repartition = new Map<string, Repartition>();
  for (const x of retenus) {
    const bloc = liste.blocs.get(x.fiche.bloc_id);
    if (!bloc) continue;
    const r = repartition.get(bloc.id) ?? { id: bloc.id, titre: bloc.titre, accent: bloc.accent, occurrences: 0, articles: 0, categories: [] };
    repartition.set(bloc.id, r);
    r.occurrences += x.total;
    r.articles++;
    const racine = racineDe(x.fiche, liste);
    if (racine) {
      const k = r.categories.find((y) => y.id === racine.id);
      if (k) {
        k.occurrences += x.total;
        k.articles++;
      } else r.categories.push({ id: racine.id, titre: racine.titre, occurrences: x.total, articles: 1 });
    }
  }
  for (const r of repartition.values()) r.categories.sort((a, b) => b.occurrences - a.occurrences);

  const filtreLieu = c.blocs.length + c.categories.length > 0;
  const ici = filtreLieu ? retenus.filter((x) => c.blocs.includes(x.fiche.bloc_id) || c.categories.includes(x.fiche.categorie_id)) : retenus;
  ici.sort((a, b) => b.groupes - a.groupes || b.total - a.total || a.fiche.titre.localeCompare(b.fiche.titre, "fr"));

  const direct = seulementDedans
    ? []
    : ici
        .filter((x) => requete.groupes.every((g) => g.some((t) => compter(x.fiche.titreNorme, t) > 0)))
        .sort((a, b) => a.fiche.titre.length - b.fiche.titre.length)
        .slice(0, 3)
        .map((x) => ({ id: x.fiche.id, titre: x.fiche.titre, statut: x.fiche.statut }));

  const bilan: BilanOccurrences = {
    mots: termes.map((t, i) => ({ libelle: t.libelle, nombre: ici.reduce((s, x) => s + x.nombres[i], 0) })),
    total: ici.reduce((s, x) => s + x.total, 0),
    articles: ici.length,
    partiel,
    correction,
    direct,
    famille: termes.length === 1 ? famille(vocabulaireDe(memoire), termes[0]) : [],
    repartition: [...repartition.values()].sort((a, b) => b.occurrences - a.occurrences),
  };

  const preparer = (lot: Compte[]): ResultatOccurrences[] =>
    lot.map((x) => ({
      type: "article",
      id: x.fiche.id,
      page: null,
      titre: x.fiche.titre,
      fenetre: "",
      bloc_id: x.fiche.bloc_id,
      categorie_id: x.fiche.categorie_id,
      chemin: cheminDe(x.fiche, liste),
      statut: x.fiche.statut,
      date: x.fiche.updated_at,
      approchant: false,
      occurrences: x.total,
      parMot: termes.map((t, i) => ({ libelle: t.libelle, nombre: x.nombres[i] })).filter((m) => m.nombre > 0),
      passages: passages(textesDe(x.fiche).texte, termes),
    }));

  return { bilan, articles: ici, preparer };
}

export type Suggestions = {
  mots: EntreeVocabulaire[];
  articles: { id: string; titre: string; chemin: string }[];
};

/** Ce que l'on propose pendant la frappe : des mots présents dans les articles (avec leur nombre) et des titres. */
export async function suggestionsRecherche(saisie: string, createur: boolean, blocId: string | null = null): Promise<Suggestions> {
  const norme = normaliserVite(saisie).trim();
  if (norme.length < 2) return { mots: [], articles: [] };
  const memoire = await charger(createur);
  const morceaux = norme.split(/[^\p{L}\p{N}]+/u).filter((x) => x.length >= 2);
  const dernier = morceaux.at(-1) ?? "";
  const requete = analyserRequete(saisie);
  const utiles = termesDe(requete).flatMap((t) => t.mots);
  const cherches = utiles.length > 0 ? utiles : morceaux;
  const titres = [...memoire.fiches.values()]
    .filter((f) => (!blocId || f.bloc_id === blocId) && cherches.length > 0 && cherches.every((m) => new RegExp(`(^|[^\\p{L}\\p{N}])${m}`, "u").test(f.titreNorme)))
    .sort((a, b) => a.titre.length - b.titre.length)
    .slice(0, 5)
    .map((f) => ({ id: f.id, titre: f.titre, chemin: cheminDe(f, memoire.liste) }));
  return { mots: suggerer(vocabulaireDe(memoire), dernier), articles: titres };
}
