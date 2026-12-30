/**
 * La traduction française d'une image : un texte simple, avec quelques signes pour garder la forme de la page.
 *
 * Première ligne, entre crochets : les langues lues sur l'image (« [anglais] », « [arabe, latin] »).
 * Puis des blocs séparés par une ligne vide :
 *   « # titre », « > citation », « - liste », « 1. liste », « | cellule | cellule | », « ^ note de bas de page », « --- ».
 * Dans une ligne :
 *   ==surligné==   __souligné__   [[encadré]]   **gras**   *italique*   {précision du traducteur}
 *   La couleur du trait se dit au début : ==vert|surligné==, __rouge|souligné__, [[bleu|encadré]].
 *
 * Aucun HTML : le texte est lu ici, puis affiché avec des éléments React. Un signe jamais refermé reste un simple caractère.
 */

export const COULEURS_MARQUE = ["jaune", "vert", "bleu", "rose", "orange", "violet", "rouge", "turquoise", "gris", "encre"] as const;
export type CouleurMarque = (typeof COULEURS_MARQUE)[number];

export type Morceau =
  | { t: "texte"; v: string }
  | { t: "fluo" | "trait" | "cadre"; c: CouleurMarque; rang: number; e: Morceau[] }
  | { t: "gras" | "italique" | "precision"; e: Morceau[] };

export type BlocTraduit =
  | { t: "paragraphe" | "titre" | "citation" | "note"; lignes: Morceau[][] }
  | { t: "puces" | "numeros"; lignes: Morceau[][]; debut: number }
  | { t: "tableau"; rangees: Morceau[][][] }
  | { t: "separation" };

export type TexteTraduit = { langues: string[]; blocs: BlocTraduit[]; marques: number };

/** Au-delà, ce n'est plus la traduction d'une image. */
export const TRADUCTION_AU_PLUS = 40_000;

const SIGNES: { ouvre: string; ferme: string; t: "fluo" | "trait" | "cadre" | "gras" | "italique" | "precision" }[] = [
  { ouvre: "==", ferme: "==", t: "fluo" },
  { ouvre: "__", ferme: "__", t: "trait" },
  { ouvre: "[[", ferme: "]]", t: "cadre" },
  { ouvre: "**", ferme: "**", t: "gras" },
  { ouvre: "*", ferme: "*", t: "italique" },
  { ouvre: "{", ferme: "}", t: "precision" },
];
const RE_COULEUR = new RegExp(`^(${COULEURS_MARQUE.join("|")})\\|`);
const DEFAUT: Record<"fluo" | "trait" | "cadre", CouleurMarque> = { fluo: "jaune", trait: "encre", cadre: "encre" };

/** « sacré.* » : l'astérisque d'un appel de note, collé à la fin d'un mot, n'ouvre pas un passage en italique. */
const APPEL_DE_NOTE = /[\p{L}\p{N}.,;:!?»)\]]/u;
const ouvreItalique = (texte: string, i: number): boolean => i + 1 < texte.length && !/\s/.test(texte[i + 1]) && !(i > 0 && APPEL_DE_NOTE.test(texte[i - 1]));

/** Où se referme un signe ouvert ; -1 s'il ne se referme pas dans la ligne. */
function fermeture(texte: string, depuis: number, signe: (typeof SIGNES)[number]): number {
  if (signe.t === "gras") {
    let fin = texte.indexOf("**", depuis);
    // « ***gras et italique*** » : le premier astérisque de la fin appartient à l'italique, à l'intérieur.
    if (fin >= 0) while (texte[fin + 2] === "*") fin++;
    return fin;
  }
  if (signe.t !== "italique") return texte.indexOf(signe.ferme, depuis);
  // « * » : ne pas confondre avec le « ** » d'un passage en gras placé à l'intérieur.
  for (let i = depuis; i < texte.length; i++) {
    if (texte[i] !== "*") continue;
    if (texte[i + 1] === "*") i++;
    else return i;
  }
  return -1;
}

function lireLigne(texte: string, compte: { n: number }): Morceau[] {
  const sortie: Morceau[] = [];
  let simple = "";
  const vider = () => {
    if (simple) sortie.push({ t: "texte", v: simple });
    simple = "";
  };
  for (let i = 0; i < texte.length; ) {
    const signe = SIGNES.find((s) => texte.startsWith(s.ouvre, i) && (s.t !== "italique" || ouvreItalique(texte, i)));
    const fin = signe ? fermeture(texte, i + signe.ouvre.length, signe) : -1;
    if (!signe || fin <= i + signe.ouvre.length) {
      simple += texte[i++];
      continue;
    }
    vider();
    let dedans = texte.slice(i + signe.ouvre.length, fin);
    if (signe.t === "fluo" || signe.t === "trait" || signe.t === "cadre") {
      const c = RE_COULEUR.exec(dedans);
      if (c) dedans = dedans.slice(c[0].length);
      const rang = compte.n++;
      sortie.push({ t: signe.t, c: (c?.[1] as CouleurMarque | undefined) ?? DEFAUT[signe.t], rang, e: lireLigne(dedans, compte) });
    } else sortie.push({ t: signe.t, e: lireLigne(dedans, compte) });
    i = fin + signe.ferme.length;
  }
  vider();
  return sortie;
}

const RE_LANGUES = /^\[([\p{L}\p{M}' ,-]{2,120})\]$/u;

export function lireTexteTraduit(texte: string): TexteTraduit {
  const lignes = texte.replace(/\r/g, "").trim().split("\n");
  const entete = RE_LANGUES.exec(lignes[0]?.trim() ?? "");
  const langues = entete ? entete[1].split(",").map((l) => l.trim()).filter(Boolean) : [];
  const corps = (entete ? lignes.slice(1) : lignes).join("\n").trim();
  const compte = { n: 0 };
  const blocs: BlocTraduit[] = [];
  const lire = (l: string) => lireLigne(l, compte);
  for (const brut of corps.split(/\n[ \t]*\n+/)) {
    const bloc = brut.split("\n").map((l) => l.trim()).filter(Boolean);
    if (bloc.length === 0) continue;
    const toutes = (re: RegExp) => bloc.every((l) => re.test(l));
    if (bloc.length === 1 && /^-{3,}$/.test(bloc[0])) blocs.push({ t: "separation" });
    else if (toutes(/^\|.*\|$/)) blocs.push({ t: "tableau", rangees: bloc.map((l) => l.slice(1, -1).split(/(?<!(?:==|__|\[\[)(?:jaune|vert|bleu|rose|orange|violet|rouge|turquoise|gris|encre))\|/).map((c) => lire(c.trim()))) });
    else if (toutes(/^- /)) blocs.push({ t: "puces", debut: 1, lignes: bloc.map((l) => lire(l.slice(2))) });
    else if (toutes(/^\d{1,4}\. /)) blocs.push({ t: "numeros", debut: Number.parseInt(bloc[0], 10), lignes: bloc.map((l) => lire(l.replace(/^\d{1,4}\. /, ""))) });
    else if (toutes(/^> ?/)) blocs.push({ t: "citation", lignes: bloc.map((l) => lire(l.replace(/^> ?/, ""))) });
    else if (/^# /.test(bloc[0])) {
      blocs.push({ t: "titre", lignes: bloc.map((l) => lire(l.replace(/^# /, ""))) });
    } else if (/^\^ ?/.test(bloc[0])) {
      // Une note par ligne qui commence par « ^ » ; une ligne sans signe continue la note d'avant.
      blocs.push({ t: "note", lignes: bloc.map((l) => lire(l.replace(/^\^ ?/, ""))) });
    } else blocs.push({ t: "paragraphe", lignes: bloc.map(lire) });
  }
  return { langues, blocs, marques: compte.n };
}

/** « l'anglais », « le latin » : l'article qui convient au nom d'une langue. */
const H_ASPIRE = /^(?:hongrois|hollandais|haoussa|hittite)/;
const deLangue = (l: string): string => (/^[aeiouyàâéèêëîïôöûüh]/i.test(l) && !H_ASPIRE.test(l) ? `de l'${l}` : `du ${l}`);

/** « Traduit de l'anglais », « Traduit de l'hébreu, du grec et du latin ». */
export function origineTraduction(langues: string[]): string {
  if (langues.length === 0) return "Traduction en français";
  const noms = langues.map(deLangue);
  return `Traduit ${noms.length === 1 ? noms[0] : `${noms.slice(0, -1).join(", ")} et ${noms[noms.length - 1]}`}`;
}

const brutDe = (e: Morceau[]): string => e.map((m) => (m.t === "texte" ? m.v : m.t === "precision" ? `[${brutDe(m.e)}]` : brutDe(m.e))).join("");

/** Le texte seul, sans les signes : pour copier la traduction, ou y chercher un mot. */
export function traductionEnClair(texte: string): string {
  return lireTexteTraduit(texte)
    .blocs.map((b) => {
      if (b.t === "separation") return "";
      if (b.t === "tableau") return b.rangees.map((r) => r.map(brutDe).join(" | ")).join("\n");
      if (b.t === "puces") return b.lignes.map((l) => `- ${brutDe(l)}`).join("\n");
      if (b.t === "numeros") return b.lignes.map((l, i) => `${b.debut + i}. ${brutDe(l)}`).join("\n");
      return b.lignes.map(brutDe).join("\n");
    })
    .filter(Boolean)
    .join("\n\n");
}

// ----------------------------------------------------------------------
// Fichier de traductions, préparé hors du site et importé par le créateur
// ----------------------------------------------------------------------

export const FORMAT_TRADUCTIONS = "haqqreason-traductions";
export type LigneTraduction = { id: string; texte: string };
export type BilanTraductions = { enregistrees: number; retirees: number; inconnues: number };

/** Traductions envoyées ensemble : assez peu pour la limite du serveur (4 Mo) et pour la base. */
export const LOT_TRADUCTIONS = 100;

/** Lit le fichier choisi ; rend un message clair s'il ne convient pas. */
export function lireFichierTraductions(texte: string): { ok: true; lignes: LigneTraduction[] } | { ok: false; message: string } {
  let brut: unknown;
  try {
    brut = JSON.parse(texte.replace(/^\ufeff/, ""));
  } catch {
    return { ok: false, message: "Ce fichier est abîmé : il ne se lit pas." };
  }
  const f = brut as { format?: unknown; version?: unknown; traductions?: unknown } | null;
  if (!f || f.format !== FORMAT_TRADUCTIONS || f.version !== 1 || !f.traductions || typeof f.traductions !== "object") {
    return { ok: false, message: "Ce fichier ne contient pas de traductions préparées pour HaqqReason." };
  }
  const lignes = Object.entries(f.traductions as Record<string, unknown>)
    .filter((x): x is [string, string] => typeof x[1] === "string" && x[1].length <= TRADUCTION_AU_PLUS)
    .map(([id, t]) => ({ id: id.toLowerCase(), texte: t.trim() }));
  return lignes.length > 0 ? { ok: true, lignes } : { ok: false, message: "Ce fichier ne contient aucune traduction." };
}
