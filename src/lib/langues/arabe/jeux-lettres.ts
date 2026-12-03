/*
 * « Jeux de lettres » : la logique pure des cinq exercices des livres pour débutants (ordre
 * alphabétique, grille de l'alphabet, lettres détachées → mot lié, écrire lié, dictée de lettres et
 * de syllabes). Tout est tiré d'un générateur à graine (`hasardDe`) : aucun Math.random ici, l'interface
 * fournit la graine depuis un gestionnaire. Sans dépendance hors des modules de l'alphabet, des
 * syllabes et de la lecture : sert à l'interface et aux contrôles.
 */
import { LETTRES, PAIRES, type Lettre } from "./alphabet";
import { grappes, translitterer, type Grappe } from "./lecture";
import { grille } from "./syllabes";

/* ---------- Le hasard à graine ---------- */

export type Hasard = () => number;

export function hasardDe(graine: number): Hasard {
  let n = graine % 2147483647 || 1;
  return () => {
    n = (n * 48271) % 2147483647;
    return n / 2147483647;
  };
}

/** Une copie mélangée (Fisher-Yates). */
export function melanger<T>(h: Hasard, t: readonly T[]): T[] {
  const r = [...t];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(h() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

const tirer = <T>(h: Hasard, t: readonly T[], n: number): T[] => melanger(h, t).slice(0, n);

/* ---------- L'alphabet : les 28 lettres, dans l'ordre ---------- */

/** Les 28 lettres de l'alphabet, de l'alif au yāʾ (sans la hamza). */
export const ALPHABET: Lettre[] = LETTRES.filter((l) => l.id !== "hamza");
export const rangDe = (id: string) => ALPHABET.findIndex((l) => l.id === id);
const parId = (id: string) => ALPHABET.find((l) => l.id === id)!;
const parGlyphe = (g: string) => ALPHABET.find((l) => l.lettre === g);

/** Les lettres qui se ressemblent à l'œil (même corps, points différents). */
const FAMILLES = ["بتثني", "جحخ", "دذ", "رز", "سش", "صض", "طظ", "عغ", "فق", "كل", "در", "مه"].map((f) => [...f].map((g) => parGlyphe(g)!.id));
const familleDe = (id: string) => FAMILLES.find((f) => (f as string[]).includes(id)) ?? [];

/* ---------- 1. L'ordre alphabétique ---------- */

export type SerieOrdre = { lettres: Lettre[]; ordre: string[] };

/** Sept lettres (par défaut) mélangées ; `ordre` donne les identifiants dans l'ordre de l'alphabet. */
export function tirerOrdre(h: Hasard, n = 7): SerieOrdre {
  const choisies = tirer(h, ALPHABET, n).sort((a, b) => rangDe(a.id) - rangDe(b.id));
  const ordre = choisies.map((l) => l.id);
  let lettres = melanger(h, choisies);
  // Jamais déjà dans l'ordre : sinon il n'y a rien à faire.
  for (let essai = 0; essai < 20 && lettres.every((l, i) => l.id === ordre[i]); essai++) lettres = melanger(h, choisies);
  if (lettres.every((l, i) => l.id === ordre[i])) lettres = [...lettres.slice(1), lettres[0]];
  return { lettres, ordre };
}

/** Cette lettre est-elle bien la suivante, quand `placees` lettres sont déjà posées ? */
export const estLaSuivante = (serie: SerieOrdre, placees: number, id: string) => serie.ordre[placees] === id;

/* ---------- 2. La grille de l'alphabet ---------- */

export type CaseGrille = { id: string; lettre: string; rang: number; vide: boolean; options: string[] };

/** Trois leurres pour une lettre : une voisine de forme, une voisine de rang, puis le reste au hasard. */
export function leurresDe(h: Hasard, id: string, n = 3): string[] {
  const rang = rangDe(id);
  const forme = melanger(h, familleDe(id).filter((x) => x !== id));
  const voisines = melanger(
    h,
    [rang - 2, rang - 1, rang + 1, rang + 2].filter((r) => r >= 0 && r < ALPHABET.length).map((r) => ALPHABET[r].id),
  );
  const reste = melanger(h, ALPHABET.map((l) => l.id));
  const ordre = [...forme.slice(0, 1), ...voisines.slice(0, 1), ...forme.slice(1), ...voisines.slice(1), ...reste];
  return ordre.filter((x, i) => x !== id && ordre.indexOf(x) === i).slice(0, n);
}

/** Les 28 cases de l'alphabet, dont `vides` sont à remplir ; chacune de celles-ci a 4 propositions. */
export function tirerGrille(h: Hasard, vides = 6): CaseGrille[] {
  const manquantes = new Set(tirer(h, ALPHABET, vides).map((l) => l.id));
  return ALPHABET.map((l, rang) => ({
    id: l.id,
    lettre: l.lettre,
    rang,
    vide: manquantes.has(l.id),
    options: manquantes.has(l.id) ? melanger(h, [l.id, ...leurresDe(h, l.id)]) : [],
  }));
}

/* ---------- Les mots : courts, fréquents, vocalisés ---------- */

export type Mot = { ar: string; fr: string };

/**
 * Des mots courts (3 à 5 lettres) du vocabulaire de base (A1-A2), sans hamza ni lettres rares
 * (ث ذ ص ض ط ظ غ), sans tāʾ marbūṭa : on n'y trouve que des lettres des cahiers de débutant.
 */
export const MOTS: Mot[] = [
  { ar: "حِسَابٌ", fr: "calcul" },
  { ar: "كِتَابٌ", fr: "livre" },
  { ar: "بَابٌ", fr: "porte" },
  { ar: "بَيْتٌ", fr: "maison" },
  { ar: "وَلَدٌ", fr: "garçon" },
  { ar: "بِنْتٌ", fr: "fille" },
  { ar: "قَلَمٌ", fr: "stylo" },
  { ar: "شَمْسٌ", fr: "soleil" },
  { ar: "قَمَرٌ", fr: "lune" },
  { ar: "نَهْرٌ", fr: "fleuve" },
  { ar: "جَبَلٌ", fr: "montagne" },
  { ar: "بَحْرٌ", fr: "mer" },
  { ar: "سَمَكٌ", fr: "poisson" },
  { ar: "جَمَلٌ", fr: "chameau" },
  { ar: "كَلْبٌ", fr: "chien" },
  { ar: "عَيْنٌ", fr: "œil" },
  { ar: "نَارٌ", fr: "feu" },
  { ar: "دَرْسٌ", fr: "leçon" },
  { ar: "شَجَرٌ", fr: "arbres" },
  { ar: "حَلِيبٌ", fr: "lait" },
  { ar: "خُبْزٌ", fr: "pain" },
  { ar: "تَمْرٌ", fr: "dattes" },
  { ar: "عِنَبٌ", fr: "raisin" },
  { ar: "بَقَرٌ", fr: "vaches" },
  { ar: "فَرَسٌ", fr: "cheval" },
  { ar: "دَجَاجٌ", fr: "poulet" },
  { ar: "سَلَامٌ", fr: "paix" },
  { ar: "رَجُلٌ", fr: "homme" },
  { ar: "كَبِيرٌ", fr: "grand" },
  { ar: "جَمِيلٌ", fr: "beau" },
  { ar: "قَرِيبٌ", fr: "proche" },
  { ar: "بَعِيدٌ", fr: "loin" },
  { ar: "جَدِيدٌ", fr: "nouveau" },
  { ar: "قَدِيمٌ", fr: "ancien" },
  { ar: "قَلِيلٌ", fr: "peu" },
  { ar: "سَرِيرٌ", fr: "lit" },
  { ar: "بَرْدٌ", fr: "froid" },
  { ar: "يَوْمٌ", fr: "jour" },
  { ar: "لَيْلٌ", fr: "nuit" },
  { ar: "سَفَرٌ", fr: "voyage" },
  { ar: "عَمَلٌ", fr: "travail" },
  { ar: "وَقْتٌ", fr: "temps" },
  { ar: "مَالٌ", fr: "argent" },
  { ar: "بَلَدٌ", fr: "pays" },
  { ar: "مَكْتَبٌ", fr: "bureau" },
  { ar: "سُوقٌ", fr: "marché" },
  { ar: "جَارٌ", fr: "voisin" },
  { ar: "عَسَلٌ", fr: "miel" },
  { ar: "زَيْتٌ", fr: "huile" },
  { ar: "مِلْحٌ", fr: "sel" },
  { ar: "لَحْمٌ", fr: "viande" },
  { ar: "رِجْلٌ", fr: "pied" },
  { ar: "وَجْهٌ", fr: "visage" },
];

/** Les lettres des mots : celles des cahiers de débutant (les 28 moins les rares). */
export const LETTRES_COURANTES = new Set([..."ابتجحخدرزسشعفقكلمنهوي"]);

/** Le mot sans ses signes : ses lettres seules, dans l'ordre. */
export const squelette = (ar: string) => grappes(ar).map((g) => g.lettre).join("");

/** Les lettres d'un mot, détachées (formes isolées), dans l'ordre. */
export const lettresDuMot = (ar: string) => grappes(ar).map((g) => g.lettre);

const TATWIL = "ـ";
const lieeApres = (glyphe: string) => parGlyphe(glyphe)?.lieeApres ?? false;
const ecrire = (g: Grappe[]) => g.map((x) => x.lettre + x.signes).join("");

/**
 * Les `k` premières lettres du mot, liées comme dans le mot entier : si la dernière se lie à la suivante,
 * un trait de liaison (tatwīl ـ) lui garde sa forme du début ou du milieu et montre que le mot continue
 * (le joint invisible, U+200D, n'est pas suivi par tous les navigateurs). Complet, le mot s'écrit tel quel.
 */
export function prefixeLie(ar: string, k: number): string {
  const g = grappes(ar);
  if (k >= g.length) return ecrire(g);
  if (k <= 0) return "";
  return ecrire(g.slice(0, k)) + (lieeApres(g[k - 1].lettre) ? TATWIL : "");
}

/* ---------- 3. Lettres détachées → mot lié ---------- */

export type QuestionMotLie = { mot: Mot; detachees: string[]; options: string[]; juste: number };

/** Des variantes du mot qui ressemblent à s'y méprendre : une lettre voisine de forme, ou deux lettres échangées. */
export function pieges(h: Hasard, ar: string): string[] {
  const g = grappes(ar);
  const fait = squelette(ar);
  const substitutions: string[] = [];
  g.forEach((x, i) => {
    // Seulement une consonne qui porte sa voyelle (pas un alif ni une lettre de prolongation).
    if (!x.signes) return;
    const id = parGlyphe(x.lettre)?.id;
    if (!id) return;
    for (const autre of familleDe(id)) {
      const a = parId(autre).lettre;
      if (a === x.lettre || !LETTRES_COURANTES.has(a)) continue;
      substitutions.push(ecrire(g.map((y, j) => (j === i ? { ...y, lettre: a } : y))));
    }
  });
  const echanges: string[] = [];
  for (let i = 0; i < g.length - 1; i++) {
    if (!g[i].signes || !g[i + 1].signes || g[i].lettre === g[i + 1].lettre) continue;
    const c = [...g];
    [c[i], c[i + 1]] = [c[i + 1], c[i]];
    echanges.push(ecrire(c));
  }
  const s = melanger(h, substitutions);
  const e = melanger(h, echanges);
  // Un échange et une substitution quand c'est possible ; sinon deux du même genre.
  const ordre = [...e.slice(0, 1), ...s.slice(0, 1), ...s.slice(1), ...e.slice(1)];
  const vus = new Set([fait]);
  const sortie: string[] = [];
  for (const v of ordre) {
    const sq = squelette(v);
    if (vus.has(sq)) continue;
    vus.add(sq);
    sortie.push(v);
  }
  return sortie.slice(0, 2);
}

/** Les mots (distincts) d'une série, de 3 à 5 lettres. */
function motsDeLaSerie(h: Hasard, n: number, filtre: (m: Mot) => boolean = () => true): Mot[] {
  return tirer(h, MOTS.filter(filtre), n);
}

export function tirerMotsLies(h: Hasard, n = 5): QuestionMotLie[] {
  return motsDeLaSerie(h, n).map((mot) => {
    const options = melanger(h, [mot.ar, ...pieges(h, mot.ar)]);
    return { mot, detachees: lettresDuMot(mot.ar), options, juste: options.indexOf(mot.ar) };
  });
}

/* ---------- 4. Écrire lié ---------- */

export type Tuile = { id: number; lettre: string };
export type QuestionEcrire = { mot: Mot; tuiles: Tuile[] };

/** Les lettres d'un mot, isolées et dans le désordre (jamais dans l'ordre du mot si une autre disposition existe). */
export function tirerMotsAEcrire(h: Hasard, n = 5): QuestionEcrire[] {
  return motsDeLaSerie(h, n).map((mot) => {
    const base: Tuile[] = lettresDuMot(mot.ar).map((lettre, id) => ({ id, lettre }));
    const dansLOrdre = (t: Tuile[]) => t.every((x, i) => x.lettre === base[i].lettre);
    let tuiles = melanger(h, base);
    for (let essai = 0; essai < 20 && dansLOrdre(tuiles); essai++) tuiles = melanger(h, base);
    return { mot, tuiles };
  });
}

/** Cette lettre est-elle la `k`-ième du mot (k à partir de 0) ? */
export const estLaLettre = (ar: string, k: number, lettre: string) => lettresDuMot(ar)[k] === lettre;

/* ---------- 5. Dictée de lettres et de syllabes ---------- */

export type OptionDictee = { ar: string; tr: string };
export type QuestionDictee = { ar: string; tr: string; options: OptionDictee[] };

type CelluleDictee = OptionDictee & { id: string; k: number; sorte: "breves" | "longues" };

function cellulesDictee(): CelluleDictee[] {
  return (["breves", "longues"] as const).flatMap((sorte) =>
    grille(sorte)
      .filter((l) => l.id !== "hamza")
      .flatMap((l) => l.cellules.map((c, k) => ({ id: l.id as string, k, sorte, ar: c.ar, tr: c.tr || translitterer(c.ar) }))),
  );
}

/** Une lettre avec sa voyelle (بَ بِ بُ) ou une syllabe longue (بَا بِي بُو) à entendre, parmi quatre. */
export function tirerDictee(h: Hasard, n = 8): QuestionDictee[] {
  const toutes = cellulesDictee();
  const voisine = (id: string) => PAIRES.filter((p) => p.lettres.includes(id as never)).flatMap((p) => p.lettres.filter((x) => x !== id));
  const sortie: QuestionDictee[] = [];
  for (const c of tirer(h, toutes, n)) {
    const memeLettre = melanger(h, toutes.filter((x) => x.id === c.id && x.sorte === c.sorte && x.ar !== c.ar));
    const confondue = toutes.filter((x) => (voisine(c.id) as string[]).includes(x.id) && x.sorte === c.sorte && x.k === c.k);
    const autres = melanger(h, toutes.filter((x) => x.sorte === c.sorte && x.k === c.k && x.id !== c.id));
    const ordre = [...confondue.slice(0, 1), ...memeLettre.slice(0, 1), ...autres, ...memeLettre.slice(1)];
    const leurres = ordre.filter((x, i) => x.ar !== c.ar && ordre.findIndex((y) => y.ar === x.ar) === i).slice(0, 3);
    const options = melanger(
      h,
      [c, ...leurres].map(({ ar, tr }) => ({ ar, tr })),
    );
    sortie.push({ ar: c.ar, tr: c.tr, options });
  }
  return sortie;
}
