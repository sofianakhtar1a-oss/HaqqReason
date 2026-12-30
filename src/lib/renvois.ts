/*
 * Renvois aux sources : les petits numéros posés dans le texte, qui mènent à la liste « Sources ».
 *
 * Une source porte une clé (« ibn-kathir ») et un renvoi porte la clé de sa source, jamais son numéro. Les numéros
 * se calculent à l'affichage, dans l'ordre de lecture : la première source appelée est la 1, la suivante la 2…
 * Ajouter, déplacer ou retirer une source ne fausse donc jamais les autres.
 *
 * Dans un texte nu (case d'un tableau, élément d'un schéma), le renvoi s'écrit [^ibn-kathir].
 *
 * Ce module ne dépend de rien : il est partagé entre l'éditeur, le serveur et le lecteur.
 */

export const RE_CLE_SOURCE = /^[a-z0-9][a-z0-9-]{0,39}$/;
const RE_RENVOI = /\[\^([a-z0-9][a-z0-9-]{0,39})\]/g;
const RE_POSE = /\[\^(\d{1,4})-(\d{1,4})\]/g;

/** Clé d'une source, ou « undefined » (et non une chaîne vide) : un article enregistré avant les renvois garde sa forme exacte. */
export const cleDeSource = (v: unknown): string | undefined => (typeof v === "string" && RE_CLE_SOURCE.test(v) ? v : undefined);

/** Les clés appelées dans un texte nu, dans l'ordre. */
export const renvoisDuTexte = (t: string): string[] => (t.includes("[^") ? [...t.matchAll(RE_RENVOI)].map((m) => m[1]) : []);

/** Le texte sans ses renvois : recherche, temps de lecture, étiquettes d'accessibilité. */
export const sansRenvois = (t: string): string => (t.includes("[^") ? t.replace(RE_RENVOI, "") : t);

export type Rencontre<N> = { genre: "source"; noeud: N; cle: string; finale: boolean } | { genre: "renvoi"; cle: string };
export type Numeros<N> = { parNoeud: Map<N, number>; parCle: Map<string, number> };

/**
 * Numérote les sources à partir de ce que l'on rencontre en lisant l'article, dans l'ordre.
 * Une source placée au milieu du texte compte là où elle est ; une source de la liste finale, là où on l'appelle pour
 * la première fois. Celles que rien n'appelle ferment la marche.
 */
export function numeroterSources<N>(rencontres: readonly Rencontre<N>[]): Numeros<N> {
  const parNoeud = new Map<N, number>();
  const premiere = new Map<string, N>();
  for (const r of rencontres) if (r.genre === "source" && r.cle && !premiere.has(r.cle)) premiere.set(r.cle, r.noeud);
  const compter = (n: N) => {
    if (!parNoeud.has(n)) parNoeud.set(n, parNoeud.size + 1);
  };
  for (const r of rencontres) {
    if (r.genre === "source") {
      if (!r.finale) compter(r.noeud);
    } else if (premiere.has(r.cle)) compter(premiere.get(r.cle)!);
  }
  for (const r of rencontres) if (r.genre === "source") compter(r.noeud);
  return { parNoeud, parCle: new Map([...premiere].map(([cle, n]) => [cle, parNoeud.get(n)!])) };
}

/** Une clé lisible et libre pour une source (« Ibn Kathīr » devient « ibn-kathir », puis « ibn-kathir-2 »). */
export function nouvelleCle(auteur: string, prises: ReadonlySet<string>): string {
  const base =
    auteur
      .normalize("NFD")
      .replace(/[\u0300-\u036fʿʾʻ'’]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 28)
      .replace(/^-+|-+$/g, "") || "source";
  if (!prises.has(base)) return base;
  let n = 2;
  while (prises.has(`${base}-${n}`)) n++;
  return `${base}-${n}`;
}

// ----------------------------------------------------------------------
// Renvois dans un texte nu
// ----------------------------------------------------------------------

/** Remplace chaque clé par son numéro et son rang (« la troisième fois que la source 7 est appelée » : [^7-3]). */
export function poserNumeros(t: string, parCle: ReadonlyMap<string, number>, rang: (numero: number) => number): string {
  if (!t.includes("[^")) return t;
  return t.replace(RE_RENVOI, (_, cle: string) => {
    const numero = parCle.get(cle);
    return numero ? `[^${numero}-${rang(numero)}]` : "";
  });
}

/** Découpe un texte dont les renvois sont posés : du texte, et des numéros. */
export function morceauxAvecRenvois(t: string): (string | { numero: number; rang: number })[] {
  if (!t.includes("[^")) return [t];
  const sortie: (string | { numero: number; rang: number })[] = [];
  let position = 0;
  for (const m of t.matchAll(RE_POSE)) {
    if (m.index > position) sortie.push(t.slice(position, m.index));
    sortie.push({ numero: Number(m[1]), rang: Number(m[2]) });
    position = m.index + m[0].length;
  }
  if (position < t.length) sortie.push(t.slice(position));
  return sortie;
}

/** Pour un dessin, où rien ne se touche : les numéros en petits chiffres (« texte³ »). Une clé sans numéro disparaît. */
export function renvoisEnExposant(t: string): string {
  if (!t.includes("[^")) return t;
  const chiffres = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  return t
    .replace(/(\[\^\d{1,4}-\d{1,4}\])(?=\[\^)/g, "$1\u202f")
    .replace(RE_POSE, (_, n: string) => [...n].map((c) => chiffres[Number(c)]).join(""))
    .replace(RE_RENVOI, "");
}
