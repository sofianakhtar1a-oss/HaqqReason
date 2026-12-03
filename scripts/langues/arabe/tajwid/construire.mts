/*
 * La banque d'exemples du tajwīd : pour chaque règle, des passages du Coran où elle s'applique, choisis
 * pour couvrir chaque lettre qui la déclenche, des sourates connues d'abord (Juz ʿAmma, al-Fātiḥa).
 *   npx tsx scripts/langues/arabe/tajwid/construire.mts
 * Sortie : src/lib/langues/arabe/tajwid/banque.json (chargée à la demande par la page du tajwīd, et par le
 * serveur pour juger les réponses). Chaque exemple garde toutes les règles de son passage, calculées
 * dans le verset entier (le passage se colore comme dans le muṣḥaf), et sa prononciation.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { analyser, desaccord, lireVerset, prononcer, REGLES, type IdRegle, type Marque, type Verset } from "../../../../src/lib/langues/arabe/tajwid/moteur";

const PAR_REGLE = 48;
const IDS = Object.keys(REGLES) as IdRegle[];

const versets: Verset[] = [];
for (const l of readFileSync(new URL("./coran.txt", import.meta.url), "utf8").split("\n")) {
  if (!l || l.startsWith("#")) continue;
  const [s, v, texte] = l.split("|");
  versets.push(lireVerset(Number(s), Number(v), texte));
}

/** Les sourates connues d'abord : la Fātiḥa, puis le Juz ʿAmma de la fin vers le début, puis le reste. */
const priorite = (v: Verset) => (v.sourate === 1 ? 0 : v.sourate >= 78 ? 115 - v.sourate : 200 + v.sourate);

type Candidat = { v: Verset; m: Marque; de: number; a: number; texte: string; cle: string; poids: number };
const candidats = new Map<IdRegle, Candidat[]>(IDS.map((id) => [id, []]));
const marquesDe = new Map<Verset, Marque[]>();
for (const v of versets) {
  const ms = analyser(v);
  marquesDe.set(v, ms);
  for (const m of ms) {
    if (desaccord(v, m)) throw new Error(`${v.sourate}:${v.verset} : désaccord`);
    const de = m.avant ? m.mot - 1 : m.mot;
    const a = m.suite ? Math.min(m.mot + 1, v.mots.length - 1) : m.mot;
    const texte = v.textes.slice(de, a + 1).join(" ");
    // La lettre qui décide (pour couvrir chaque lettre) ; à défaut, la lettre marquée.
    const cle = m.lettre ?? m.note ?? v.mots[m.mot][m.de].l;
    candidats.get(m.regle)!.push({ v, m, de, a, texte, cle, poids: priorite(v) * 100 + texte.length });
  }
}

/** Un tirage varié : chaque lettre qui décide à son tour, les passages courts et connus d'abord, sans répéter un texte. */
function choisir(liste: Candidat[]): Candidat[] {
  const parCle = new Map<string, Candidat[]>();
  for (const c of [...liste].sort((x, y) => x.poids - y.poids)) parCle.set(c.cle, [...(parCle.get(c.cle) ?? []), c]);
  const files = [...parCle.values()].sort((x, y) => x[0].poids - y[0].poids);
  const pris: Candidat[] = [];
  const textes = new Set<string>();
  for (let tour = 0; pris.length < PAR_REGLE && files.some((f) => f.length > tour); tour++)
    for (const f of files) {
      const c = f[tour];
      if (!c || textes.has(c.texte) || pris.length >= PAR_REGLE) continue;
      textes.add(c.texte);
      pris.push(c);
    }
  return pris;
}

type Exemple = {
  /** La règle, la sourate, le verset, le passage (mots séparés par des espaces). */
  r: IdRegle;
  s: number;
  v: number;
  t: string;
  /** Le mot marqué dans le passage, et ses lettres (grappes). */
  m: number;
  d: number;
  a: number;
  /** Le passage finit le verset (on s'y arrête). */
  f: 0 | 1;
  /** La lettre qui décide, la précision (voyelle de l'alif de liaison, nom de la lettre isolée). */
  l?: string;
  n?: string;
  /** La prononciation du passage. */
  p: string;
  /** Toutes les règles du passage : [mot, de, a, règle (indice dans « regles »)]. */
  k: [number, number, number, number][];
};

const exemples: Exemple[] = [];
for (const id of IDS) {
  const choisis = choisir(candidats.get(id)!);
  if (!choisis.length) throw new Error(`aucun exemple pour ${id}`);
  for (const c of choisis) {
    const fin = c.a === c.v.mots.length - 1;
    const k = marquesDe
      .get(c.v)!
      .filter((x) => x.mot >= c.de && x.mot <= c.a)
      .map((x) => [x.mot - c.de, x.de, x.a, IDS.indexOf(x.regle)] as [number, number, number, number]);
    exemples.push({
      r: id,
      s: c.v.sourate,
      v: c.v.verset,
      t: c.texte,
      m: c.m.mot - c.de,
      d: c.m.de,
      a: c.m.a,
      f: fin ? 1 : 0,
      ...(c.m.lettre ? { l: c.m.lettre } : {}),
      ...(c.m.note ? { n: c.m.note } : {}),
      p: prononcer(c.v, c.de, c.a, fin ? "arret" : "coupe"),
      k,
    });
  }
}

// Le Juz ʿAmma entier (sourates 78 à 114) et al-Fātiḥa : pour réciter des versets entiers.
const recitation = versets.filter((v) => v.sourate === 1 || v.sourate >= 78).map((v) => [v.sourate, v.verset, v.textes.join(" ")] as [number, number, string]);

writeFileSync(
  new URL("../../../../src/lib/langues/arabe/tajwid/banque.json", import.meta.url),
  JSON.stringify({ source: "Tanzil Quran Text (Uthmani), CC BY 3.0 — tanzil.net", regles: IDS, exemples, recitation }),
);
const parRegle = IDS.map((id) => `${id} ${exemples.filter((e) => e.r === id).length}`);
console.log(`${exemples.length} exemples, ${recitation.length} versets à réciter`);
console.log(parRegle.join(", "));
