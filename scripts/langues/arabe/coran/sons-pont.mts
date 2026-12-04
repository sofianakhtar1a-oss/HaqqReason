/*
 * Les mots et les liaisons du « pont » dits par al-Ḥuṣarī (récitation d'enseignement), au lieu de la
 * voix du téléphone :
 *   npx tsx scripts/langues/arabe/coran/sons-pont.mts [chemin/vers/Husary_Muallim_128kbps.json]
 *
 * 1. Avec un chemin : le minutage mot à mot de quran-align (Collin Fair, CC BY 4.0, calculé sur les
 *    fichiers d'EveryAyah) est réduit et rangé dans scripts/langues/arabe/coran/donnees/.
 * 2. Pour chaque mot ou passage du pont, on cherche un endroit du Coran où le récitateur le dit
 *    « proprement » : rien du mot d'avant ne mord sur son début (pas d'alif de liaison avalé, pas
 *    d'assimilation), et sa fin n'est pas changée par le mot d'après (ou bien c'est la fin du verset,
 *    où il s'arrête). On garde le passage exact du fichier du verset (en millisecondes) et la lecture
 *    qu'on y entend, calculée par le moteur du tajwīd : la lecture affichée est celle qu'on entend.
 *    Sans endroit propre, pas de son : la voix du téléphone reste en secours.
 * Sortie : src/lib/langues/arabe/coran/sons-pont.json.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { cleSonPont, type BanquePont, type SonPont } from "../../../../src/lib/langues/arabe/coran/pont";
import { lireVerset, prononcer, type Verset } from "../../../../src/lib/langues/arabe/tajwid/moteur";

const RACINE = new URL("../../../../", import.meta.url);
const DONNEES = new URL("scripts/langues/arabe/coran/donnees/minutage-husary-muallim.json", RACINE);
const SOURCE =
  "Minutage mot à mot : quran-align, Collin Fair (https://github.com/cpfair/quran-align), données du 24 novembre 2016, " +
  "licence Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). " +
  "Calculé sur la récitation d'al-Ḥuṣarī « muʿallim » d'EveryAyah (Husary_Muallim_128kbps). Réduit ici aux seuls segments, sans autre changement.";

type Segment = [number, number, number, number];
type Minutage = { source: string; recitation: string; versets: Record<string, Segment[]> };

/* ---------- 1. Le minutage (réduit une fois depuis le fichier d'origine) ---------- */

const chemin = process.argv[2];
if (chemin) {
  const brut = JSON.parse(readFileSync(chemin, "utf8")) as { surah: number; ayah: number; segments: Segment[] }[];
  if (!Array.isArray(brut) || brut.length < 6000) throw new Error(`Minutage inattendu : ${Array.isArray(brut) ? brut.length : typeof brut} versets`);
  const versets: Record<string, Segment[]> = {};
  for (const x of brut) {
    if (!Number.isInteger(x.surah) || !Number.isInteger(x.ayah) || !Array.isArray(x.segments)) continue;
    versets[`${x.surah}:${x.ayah}`] = x.segments.filter((s) => Array.isArray(s) && s.length === 4 && s.every(Number.isFinite)).map((s) => s.map(Math.round) as Segment);
  }
  writeFileSync(DONNEES, JSON.stringify({ source: SOURCE, recitation: "Husary_Muallim_128kbps", versets } satisfies Minutage) + "\n");
  console.log(`minutage : ${Object.keys(versets).length} versets réduits`);
}
if (!existsSync(DONNEES)) throw new Error("Pas de minutage : donner le chemin du fichier Husary_Muallim_128kbps.json de quran-align.");
const minutage = JSON.parse(readFileSync(DONNEES, "utf8")) as Minutage;

/* ---------- 2. Le texte et la banque ---------- */

const versets = new Map<string, Verset>();
for (const l of readFileSync(new URL("scripts/langues/arabe/tajwid/coran.txt", RACINE), "utf8").split("\n")) {
  if (!l || l.startsWith("#")) continue;
  const [s, v, t] = l.split("|");
  versets.set(`${s}:${v}`, lireVerset(Number(s), Number(v), t));
}
const banque = JSON.parse(readFileSync(new URL("src/lib/langues/arabe/coran/pont.json", RACINE), "utf8")) as BanquePont;

// Le découpage en mots de quran-align est celui du texte ʿuthmānī de Tanzil (mots séparés par des espaces),
// comme le nôtre : on le vérifie verset par verset avant de s'en servir.
let ecarts = 0;
for (const [k, segs] of Object.entries(minutage.versets)) {
  const v = versets.get(k);
  if (!v || segs.some((s) => s[1] > v.textes.length)) ecarts++;
}
if (ecarts > 30) throw new Error(`${ecarts} versets ne se découpent pas comme le texte`);

/** Où commence et où finit chaque mot dans le fichier du verset (seulement les mots découpés seuls). */
function bornes(k: string, de: number, a: number): [number, number] | null {
  const segs = minutage.versets[k];
  if (!segs) return null;
  const premier = segs.find((s) => s[0] === de);
  const dernier = segs.find((s) => s[1] === a + 1);
  if (!premier || !dernier || dernier[3] <= premier[2]) return null;
  // Tous les mots du passage doivent être couverts, sans trou.
  let fin = de;
  for (const s of segs.filter((x) => x[0] >= de && x[1] <= a + 1).sort((x, y) => x[0] - y[0])) {
    if (s[0] !== fin) return null;
    fin = s[1];
  }
  return fin === a + 1 ? [premier[2], dernier[3]] : null;
}

const ALIF_WASLA = "ٱ";
/**
 * Le mot `i` se dit-il seul, sans que le mot suivant change sa fin ? Devant un alif de liaison, la
 * première consonne du mot suivant s'accroche à la dernière syllabe (« rabbi‿r-ḥamhumā ») : la coupe
 * en garderait un morceau, on n'y coupe donc pas.
 */
const finLibre = (v: Verset, i: number) =>
  i === v.mots.length - 1 || (!v.textes[i + 1].startsWith(ALIF_WASLA) && prononcer(v, i, i, "suite") === prononcer(v, i, i, "coupe"));
/** Le début du mot `i` est-il intact (début du verset, ou rien du mot d'avant ne s'y attache) ? */
const debutLibre = (v: Verset, i: number) => i === 0 || (!v.textes[i].startsWith(ALIF_WASLA) && finLibre(v, i - 1));

function sonDe(v: Verset, de: number, a: number): SonPont | null {
  // Un verset que quran-align ne découpe pas exactement comme notre texte n'est pas utilisé.
  const segs = minutage.versets[`${v.sourate}:${v.verset}`];
  if (!segs || Math.max(...segs.map((x) => x[1])) !== v.textes.length) return null;
  if (!debutLibre(v, de) || !finLibre(v, a)) return null;
  const b = bornes(`${v.sourate}:${v.verset}`, de, a);
  if (!b) return null;
  const finVerset = a === v.mots.length - 1;
  const duree = b[1] - b[0];
  if (duree < 250 || duree > 20000) return null;
  // Un peu d'air autour du passage, sans entamer les mots voisins (les bornes sont à ~70 ms près).
  const debut = Math.max(0, b[0] - (de === 0 ? 120 : 30));
  const fin = b[1] + (finVerset ? 300 : 30);
  // La lecture qu'on entend : à la pause en fin de verset, sinon d'une traite, avec la dernière voyelle.
  const lu = prononcer(v, de, a, finVerset ? "arret" : "coupe");
  return [v.sourate, v.verset, debut, fin, lu];
}

/* ---------- 3. Chaque élément du pont ---------- */

// Les endroits où chaque mot s'écrit exactement ainsi.
const endroits = new Map<string, [Verset, number][]>();
for (const v of versets.values())
  v.textes.forEach((t, i) => {
    const liste = endroits.get(t) ?? [];
    liste.push([v, i]);
    endroits.set(t, liste);
  });

const sons: Record<string, SonPont> = {};
const compte: Record<string, [number, number]> = {};
for (const palier of ["mots", "eclairs", "trains"] as const) {
  for (const el of banque.paliers[palier]) {
    const tous = endroits.get(el.t.normalize("NFC")) ?? [];
    // D'abord le verset de l'élément ; puis un verset d'un seul mot ; puis une fin de verset ; puis le reste.
    const rang = ([v, i]: [Verset, number]) => (v.sourate === el.s && v.verset === el.v ? 0 : v.mots.length === 1 ? 1 : i === v.mots.length - 1 ? 2 : 3);
    const choisi = [...tous].sort((x, y) => rang(x) - rang(y)).map(([v, i]) => sonDe(v, i, i)).find(Boolean);
    compte[palier] ??= [0, 0];
    compte[palier][1]++;
    if (choisi) {
      sons[cleSonPont(palier, el)] = choisi;
      compte[palier][0]++;
    }
  }
}
for (const palier of ["liaisons", "formules"] as const) {
  for (const el of banque.paliers[palier]) {
    compte[palier] ??= [0, 0];
    compte[palier][1]++;
    const v = versets.get(`${el.s}:${el.v}`);
    if (!v || el.d === undefined || el.a === undefined) continue;
    const son = sonDe(v, el.d, el.a);
    if (son) {
      sons[cleSonPont(palier, el)] = son;
      compte[palier][0]++;
    }
  }
}

writeFileSync(
  new URL("src/lib/langues/arabe/coran/sons-pont.json", RACINE),
  JSON.stringify({ source: minutage.source, recitation: minutage.recitation, sons }) + "\n",
);
for (const [p, [a, b]] of Object.entries(compte)) console.log(`${p} : ${a} / ${b} avec la voix d'al-Ḥuṣarī`);
