/**
 * Recherche par occurrences : combien de fois les mots cherchés apparaissent dans un texte, et où.
 *
 * Module sans dépendance, partagé par le serveur (classement des articles), la page de recherche
 * (passages) et la lecture (surlignage). Une seule règle partout : ce qui est compté est aussi
 * ce qui est surligné.
 *
 * Est compté : le mot lui-même, sans tenir compte des majuscules, des accents ni des voyelles arabes,
 * avec son pluriel et son féminin. Un mot de la même famille (« trinitaire » pour « Trinité ») n'est
 * pas compté : il est proposé à part, avec son propre nombre.
 */

// ----------------------------------------------------------------------
// Normalisation
// ----------------------------------------------------------------------

/** Accents, points sous les lettres, voyelles arabes et hébraïques, tatweel, ʿayn et hamza des translittérations, espaces invisibles. */
const SANS_VALEUR = /[\u0300-\u036f\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7\u0610-\u061a\u0640\u064b-\u065f\u0670\u06d6-\u06ed\u02bc-\u02bf\u00ad\u200b-\u200f\u2060\ufeff]/g;

export function normaliserVite(texte: string): string {
  return texte
    .normalize("NFD")
    .replace(SANS_VALEUR, "")
    .toLowerCase()
    .replace(/[ٱىةœæς]/g, (c) => (c === "ٱ" ? "ا" : c === "ى" ? "ي" : c === "ة" ? "ه" : c === "œ" ? "oe" : c === "æ" ? "ae" : "σ"));
}

export type TexteIndexe = { norme: string; origine: number[] };

const formesCaracteres = new Map<string, string>();

/** Texte normalisé, avec la position d'origine de chacun de ses caractères. */
export function normaliserAvecPositions(texte: string): TexteIndexe {
  const lettres: string[] = [];
  const origine: number[] = [];
  for (let i = 0; i < texte.length; i++) {
    const code = texte.charCodeAt(i);
    if (code < 128) {
      lettres.push(code >= 65 && code <= 90 ? String.fromCharCode(code + 32) : texte[i]);
      origine.push(i);
      continue;
    }
    const paire = code >= 0xd800 && code <= 0xdbff && i + 1 < texte.length;
    const c = paire ? texte.slice(i, i + 2) : texte[i];
    let n = formesCaracteres.get(c);
    if (n === undefined) {
      n = normaliserVite(c);
      formesCaracteres.set(c, n);
    }
    for (let k = 0; k < n.length; k++) {
      lettres.push(n[k]);
      origine.push(i);
    }
    if (paire) i++;
  }
  return { norme: lettres.join(""), origine };
}

/** Le caractère (déjà normalisé) fait-il partie d'un mot ? */
function estLettre(c: number): boolean {
  if (c < 128) return (c >= 97 && c <= 122) || (c >= 48 && c <= 57);
  return (
    (c >= 0xdf && c <= 0x24f && c !== 0xf7) || // lettres latines sans décomposition (ß, ø, ł…)
    (c >= 0x370 && c <= 0x3ff) || // grec
    (c >= 0x400 && c <= 0x4ff) || // cyrillique
    (c >= 0x5d0 && c <= 0x5ea) || // hébreu
    (c >= 0x620 && c <= 0x64a) || // arabe
    (c >= 0x660 && c <= 0x669) ||
    (c >= 0x671 && c <= 0x6d3)
  );
}

export function decouperMots(norme: string): string[] {
  const mots: string[] = [];
  let debut = -1;
  for (let i = 0; i <= norme.length; i++) {
    const dedans = i < norme.length && estLettre(norme.charCodeAt(i));
    if (dedans && debut < 0) debut = i;
    else if (!dedans && debut >= 0) {
      mots.push(norme.slice(debut, i));
      debut = -1;
    }
  }
  return mots;
}

// ----------------------------------------------------------------------
// Lecture de la requête
// ----------------------------------------------------------------------

/** Un mot, ou une suite de mots (« péché originel »), avec sa règle de correspondance. */
export type Terme = { libelle: string; mots: string[]; exact: boolean };

export type Requete = {
  /** Il faut un terme de chaque groupe (les termes d'un groupe sont reliés par « OU »). */
  groupes: Terme[][];
  exclus: Terme[];
};

const MOTS_VIDES = new Set(
  (
    "a ai ainsi alors apres as au aucun aucune aussi autre autres aux avait avant avec avoir c ca car ce ceci cela celle celui ces cet cette ceux chaque ci comme comment d dans de des dire dit doit donc dont du elle elles en encore entre es est et etaient etait ete etre eu eux fait faire faut ici il ils j je jusqu l la le les leur leurs lorsqu lui m ma mais me meme memes mes moi mon n ne ni non nos notre nous on ont or ou par parce pas peut peuvent plus pour pourquoi puis puisqu qu quand que quel quelle quelles quels qui quoi quoique s sa sans se selon sera ses si soi soient son sont sous sur t ta te tes toi ton tous tout toute toutes tres tu un une vers vos votre vous y"
  ).split(" "),
);
/** Lettres élidées devant une apostrophe : « l'islam », « qu'il », « jusqu'à ». */
const ELISIONS = new Set(["c", "d", "j", "l", "m", "n", "s", "t", "qu", "jusqu", "lorsqu", "puisqu", "quoiqu"]);

const RE_MORCEAU = /(-?)(?:"([^"]+)"|«\s*([^»]+?)\s*»|“([^”]+)”|([^\s"«»“”]+))/gu;

export function analyserRequete(requete: string): Requete {
  const groupes: Terme[][] = [];
  const exclus: Terme[] = [];
  const vides: Terme[] = [];
  let ou = false;

  const ajouter = (t: Terme, exclu: boolean) => {
    if (exclu) exclus.push(t);
    else if (ou && groupes.length > 0) groupes[groupes.length - 1].push(t);
    else groupes.push([t]);
    ou = false;
  };

  for (const m of requete.slice(0, 200).matchAll(RE_MORCEAU)) {
    const phrase = m[2] ?? m[3] ?? m[4];
    const exclu = m[1] === "-";
    if (phrase !== undefined) {
      const mots = decouperMots(normaliserVite(phrase));
      if (mots.length > 0) ajouter({ libelle: phrase.trim(), mots, exact: true }, exclu);
      continue;
    }
    const brut = m[5];
    const mots = decouperMots(normaliserVite(brut));
    if (mots.length === 0) continue;
    // « Jésus OU Muhammad » : l'un ou l'autre (et « où » en début de question est ignoré).
    if (mots.length === 1 && (mots[0] === "ou" || mots[0] === "or") && !exclu) {
      ou = groupes.length > 0;
      continue;
    }
    const nets = mots.length > 1 ? mots.filter((x) => !ELISIONS.has(x)) : mots;
    const pleins = nets.filter((x) => !MOTS_VIDES.has(x));
    if (pleins.length === 0) {
      vides.push({ libelle: brut, mots: nets.length ? nets : mots, exact: true });
      continue;
    }
    // « 4:171 », « Jean-Baptiste » : les morceaux se suivent, on les cherche ensemble.
    if (pleins.length > 1) ajouter({ libelle: libelleDe(brut), mots: pleins, exact: false }, exclu);
    else ajouter({ libelle: libelleDe(brut), mots: pleins, exact: false }, exclu);
  }
  // Rien que des petits mots (« que », « moi ») : on les cherche tels quels plutôt que de ne rien chercher.
  if (groupes.length === 0 && vides.length > 0) groupes.push(...vides.slice(0, 3).map((t) => [t]));
  return { groupes: groupes.slice(0, 8), exclus: exclus.slice(0, 8) };
}

/** « l'islam ? » s'affiche « islam ». */
function libelleDe(brut: string): string {
  const sans = brut.replace(/^(?:[cdjlmnst]|qu|jusqu|lorsqu|puisqu|quoiqu)['’]/iu, "");
  return sans.replace(/^[^\p{L}\p{N}ʿʾ]+|[^\p{L}\p{N}]+$/gu, "") || brut;
}

export function termesDe(r: Requete): Terme[] {
  return r.groupes.flat();
}

// ----------------------------------------------------------------------
// Règle de correspondance d'un mot
// ----------------------------------------------------------------------

type Regle = { base: string; finales: readonly string[] | null; contient: boolean };

const AUCUNE = [""] as const;
const PLURIEL = ["", "s", "x"] as const;
const ACCORDS = ["", "e", "s", "es", "x", "ne", "nes", "le", "les"] as const;
/** Mots au singulier qui finissent par s ou x (ils ne perdent pas leur dernière lettre), et mots dont le « pluriel » est un autre mot. */
const INVARIABLES = new Set(
  "jesus fils temps corps pays sens proces paix croix voix prix choix concours discours recours toujours paris marcus celsus arius tacitus damas moins plus dans sans mais jamais apres tres nicolas thomas judas barabbas ananias caius titus lucas anas ibas ilyas abbas abas iblis idris qays firaws faux deux dix six ours univers secours parcours acces succes exces progres congres deces mois trois bois francais anglais repos propos heros os bas gras gros foi".split(" "),
);

const reglesConnues = new Map<string, Regle>();

function regleDe(mot: string, exact: boolean): Regle {
  const cle = `${exact ? "=" : "~"}${mot}`;
  const connue = reglesConnues.get(cle);
  if (connue) return connue;
  let regle: Regle;
  const arabe = /[\u0620-\u06d3]/.test(mot);
  if (arabe) regle = { base: mot, finales: null, contient: !exact && mot.length >= 3 };
  else if (exact || /^\d+$/.test(mot) || mot.length <= 2 || INVARIABLES.has(mot)) regle = { base: mot, finales: AUCUNE, contient: false };
  else {
    let base = mot;
    if (base.length >= 5 && /[sx]$/.test(base)) base = base.slice(0, -1);
    if (/(?:enne|onne)$/.test(base) && base.length >= 7) base = base.slice(0, -2);
    else if (base.endsWith("e") && base.length >= 8) base = base.slice(0, -1);
    regle = { base, finales: base.endsWith("e") || base.length <= 4 ? PLURIEL : ACCORDS, contient: false };
  }
  if (reglesConnues.size > 2000) reglesConnues.clear();
  reglesConnues.set(cle, regle);
  return regle;
}

/** Fin du mot si la règle s'applique au mot commençant en « debut », sinon -1. */
function finDuMot(norme: string, debut: number, regle: Regle): number {
  if (!norme.startsWith(regle.base, debut)) return -1;
  let fin = debut + regle.base.length;
  const suite = fin;
  while (fin < norme.length && estLettre(norme.charCodeAt(fin))) fin++;
  if (regle.finales === null) return regle.contient || fin === suite ? fin : -1;
  return regle.finales.includes(norme.slice(suite, fin)) ? fin : -1;
}

/** Toutes les occurrences d'un terme : débuts et fins, dans le texte normalisé. */
export function trouver(norme: string, terme: Terme, max = Number.POSITIVE_INFINITY): [number, number][] {
  const zones: [number, number][] = [];
  const suite = terme.mots.length > 1;
  const premiere = regleDe(terme.mots[0], terme.exact || suite);
  let position = norme.indexOf(premiere.base);
  while (position >= 0 && zones.length < max) {
    let debut = position;
    let prochain = position + 1;
    const avant = position > 0 && estLettre(norme.charCodeAt(position - 1));
    if (premiere.contient && avant) while (debut > 0 && estLettre(norme.charCodeAt(debut - 1))) debut--;
    if (!avant || premiere.contient) {
      let fin = finDuMot(norme, position, premiere);
      for (let i = 1; fin >= 0 && i < terme.mots.length; i++) {
        // Entre deux mots d'une expression : espaces, tirets, deux-points ou apostrophe, sans changer de ligne.
        let depart = fin;
        while (depart < norme.length && depart - fin < 4 && !estLettre(norme.charCodeAt(depart)) && norme[depart] !== "\n") depart++;
        fin = depart === fin ? -1 : finDuMot(norme, depart, regleDe(terme.mots[i], terme.exact || i < terme.mots.length - 1));
      }
      if (fin >= 0) {
        zones.push([debut, fin]);
        prochain = fin;
      }
    }
    position = norme.indexOf(premiere.base, prochain);
  }
  return zones;
}

export function compter(norme: string, terme: Terme): number {
  return trouver(norme, terme).length;
}

export type Zone = { debut: number; fin: number; terme: number };

/** Occurrences de tous les termes, dans l'ordre du texte, sans chevauchement. */
export function toutesLesZones(norme: string, termes: Terme[]): Zone[] {
  const zones = termes.flatMap((t, terme) => trouver(norme, t).map(([debut, fin]) => ({ debut, fin, terme })));
  zones.sort((a, b) => a.debut - b.debut || b.fin - a.fin);
  const nettes: Zone[] = [];
  let bord = -1;
  for (const z of zones) {
    if (z.debut < bord) continue;
    nettes.push(z);
    bord = z.fin;
  }
  return nettes;
}

/** Signature d'un endroit du texte : ses 28 lettres suivantes. Sert à retrouver, dans la page, le passage choisi dans les résultats. */
export function signature(norme: string, debut: number, longueur = 28): string {
  let s = "";
  for (let i = debut; i < norme.length && s.length < longueur; i++) if (estLettre(norme.charCodeAt(i))) s += norme[i];
  return s;
}

/** Longueur du début commun à deux signatures. */
export function debutCommun(a: string, b: string): number {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}

// ----------------------------------------------------------------------
// Passages affichés dans les résultats
// ----------------------------------------------------------------------

export type SegmentPassage = { texte: string; marque: boolean };
export type Passage = { segments: SegmentPassage[]; signature: string };

/** Les premiers passages où les mots apparaissent (deux occurrences proches partagent le même passage). */
export function passages(texte: string, termes: Terme[], max = 3, avant = 70, apres = 130): Passage[] {
  if (!texte) return [];
  const { norme, origine } = normaliserAvecPositions(texte);
  const zones = toutesLesZones(norme, termes);
  const resultat: Passage[] = [];
  let i = 0;
  while (i < zones.length && resultat.length < max) {
    const premiere = zones[i];
    const pos = origine[premiere.debut];
    // Le passage reste dans son paragraphe.
    const ligneDebut = texte.lastIndexOf("\n", pos - 1) + 1;
    const ligneFin = texte.indexOf("\n", pos);
    let a = Math.max(ligneDebut, pos - avant);
    let b = Math.min(ligneFin < 0 ? texte.length : ligneFin, pos + apres);
    if (a > ligneDebut) {
      const espace = texte.indexOf(" ", a);
      if (espace >= 0 && espace < pos) a = espace + 1;
    }
    if (b < (ligneFin < 0 ? texte.length : ligneFin)) {
      const espace = texte.lastIndexOf(" ", b);
      if (espace > origine[premiere.fin - 1]) b = espace;
    }
    const segments: SegmentPassage[] = [];
    if (a > ligneDebut) segments.push({ texte: "… ", marque: false });
    let curseur = a;
    while (i < zones.length && origine[zones[i].debut] < b) {
      const za = origine[zones[i].debut];
      const zb = Math.min(b, finOrigine(texte, origine, zones[i].fin));
      if (za > curseur) segments.push({ texte: texte.slice(curseur, za), marque: false });
      segments.push({ texte: texte.slice(za, zb), marque: true });
      curseur = zb;
      i++;
    }
    if (curseur < b) segments.push({ texte: texte.slice(curseur, b), marque: false });
    if (b < (ligneFin < 0 ? texte.length : ligneFin)) segments.push({ texte: " …", marque: false });
    resultat.push({ segments, signature: signature(norme, premiere.debut) });
  }
  return resultat;
}

/** Fin d'une zone dans le texte d'origine (les signes sans valeur collés au dernier caractère suivent). */
export function finOrigine(texte: string, origine: number[], fin: number): number {
  let b = origine[fin - 1] + 1;
  const suivant = fin < origine.length ? origine[fin] : texte.length;
  while (b < suivant && normaliserVite(texte[b]) === "") b++;
  return b;
}

// ----------------------------------------------------------------------
// Vocabulaire : suggestions, famille d'un mot, correction d'une faute de frappe
// ----------------------------------------------------------------------

export type EntreeVocabulaire = { mot: string; nombre: number; articles: number };
/** Mot normalisé → son écriture la plus courante et ses nombres. */
export type Vocabulaire = Map<string, EntreeVocabulaire>;

export function construireVocabulaire(textes: Iterable<string>): Vocabulaire {
  const formes = new Map<string, Map<string, number>>();
  const articles = new Map<string, number>();
  const connus = new Map<string, string>();
  for (const texte of textes) {
    const vus = new Set<string>();
    for (const m of texte.matchAll(/[\p{L}\p{M}ʿʾ]{3,}/gu)) {
      const brut = m[0].normalize("NFC");
      let n = connus.get(brut);
      if (n === undefined) {
        n = normaliserVite(brut);
        connus.set(brut, n);
      }
      if (n.length < 3 || MOTS_VIDES.has(n)) continue;
      const f = formes.get(n) ?? new Map<string, number>();
      if (f.size === 0) formes.set(n, f);
      f.set(brut, (f.get(brut) ?? 0) + 1);
      vus.add(n);
    }
    for (const n of vus) articles.set(n, (articles.get(n) ?? 0) + 1);
  }
  const vocabulaire: Vocabulaire = new Map();
  for (const [n, f] of formes) {
    let mot = "";
    let mieux = -1;
    let nombre = 0;
    for (const [forme, x] of f) {
      nombre += x;
      // À égalité, l'écriture sans majuscule (celle du milieu des phrases) est préférée.
      if (x > mieux || (x === mieux && forme < mot === false && forme === forme.toLowerCase())) {
        mieux = x;
        mot = forme;
      }
    }
    vocabulaire.set(n, { mot, nombre, articles: articles.get(n) ?? 0 });
  }
  return vocabulaire;
}

/** Mots du vocabulaire commençant par ce qui est tapé, les plus fréquents d'abord. */
export function suggerer(vocabulaire: Vocabulaire, debut: string, max = 6): EntreeVocabulaire[] {
  const n = normaliserVite(debut).trim();
  if (n.length < 2) return [];
  const trouves: [string, EntreeVocabulaire][] = [];
  for (const [cle, e] of vocabulaire) if (cle.startsWith(n)) trouves.push([cle, e]);
  trouves.sort((a, b) => b[1].nombre - a[1].nombre || a[0].length - b[0].length);
  // Un singulier et son pluriel ne prennent qu'une ligne.
  const sortie: EntreeVocabulaire[] = [];
  const bases = new Set<string>();
  for (const [cle, e] of trouves) {
    const base = regleDe(cle, false).base;
    if (bases.has(base)) continue;
    bases.add(base);
    sortie.push(e);
    if (sortie.length >= max) break;
  }
  return sortie;
}

/** Mots de la même famille, non comptés dans le résultat (« trinitaire » pour « Trinité »). */
export function famille(vocabulaire: Vocabulaire, terme: Terme, max = 5): EntreeVocabulaire[] {
  if (terme.mots.length !== 1) return [];
  const mot = terme.mots[0];
  const { base } = regleDe(mot, false);
  const racine = base.replace(/[aeiouy]+$/, "");
  if (racine.length < 5 && !(racine.length === 4 && base.length === 5)) return [];
  const trouves: EntreeVocabulaire[] = [];
  const vues = new Set<string>();
  const candidats = [...vocabulaire].filter(([cle]) => cle.startsWith(racine) && cle.length <= racine.length + 9);
  candidats.sort((a, b) => b[1].nombre - a[1].nombre);
  for (const [cle, e] of candidats) {
    if (trouver(cle, terme, 1).length > 0) continue;
    const b = regleDe(cle, false).base;
    if (vues.has(b)) continue;
    vues.add(b);
    trouves.push(e);
    if (trouves.length >= max) break;
  }
  return trouves;
}

/** Distance entre deux mots (lettres changées, ajoutées, retirées ou inversées), bornée. */
export function distance(a: string, b: string, borne = 3): number {
  if (Math.abs(a.length - b.length) > borne) return borne + 1;
  let avantDerniere: number[] = [];
  let precedente = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const ligne = [i];
    let mini = i;
    for (let j = 1; j <= b.length; j++) {
      const cout = a[i - 1] === b[j - 1] ? 0 : 1;
      let d = Math.min(precedente[j] + 1, ligne[j - 1] + 1, precedente[j - 1] + cout);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d = Math.min(d, avantDerniere[j - 2] + 1);
      ligne.push(d);
      if (d < mini) mini = d;
    }
    if (mini > borne) return borne + 1;
    avantDerniere = precedente;
    precedente = ligne;
  }
  return precedente[b.length];
}

/** Le mot existant le plus proche d'un mot introuvable, ou null si rien n'y ressemble assez. */
export function corriger(vocabulaire: Vocabulaire, mot: string): EntreeVocabulaire | null {
  const n = normaliserVite(mot);
  if (n.length < 4) return null;
  const borne = n.length >= 8 ? 2 : 1;
  let mieux: EntreeVocabulaire | null = null;
  let d0 = borne + 1;
  for (const [cle, e] of vocabulaire) {
    if (Math.abs(cle.length - n.length) > borne) continue;
    const d = distance(n, cle, borne);
    if (d < d0 || (d === d0 && d <= borne && mieux && e.nombre > mieux.nombre)) {
      d0 = d;
      mieux = e;
    }
  }
  return d0 <= borne ? mieux : null;
}
