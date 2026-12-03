/*
 * Le contrôle du vocabulaire arabe unifié (partagé par valider.mts et construire.mts).
 *
 *   classes/NN.txt    id | thème                       (les mots déjà là, rangés dans un thème)
 *   nouveaux/NN.txt   n | thème | arabe | français | nature | niveau | translittération | formes | exemple arabe | exemple français
 *                     (n : le numéro du sens candidat, ou « + » pour un mot ajouté hors liste)
 *   relecture/NN.txt  les corrections des relecteurs (même format que nouveaux, la ligne corrigée
 *                     entière, ou « - n » pour retirer un mot)
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { formeArabe, motsMalVocalises, soukounsQuiSeSuivent } from "../../../../src/lib/langues/arabe/ecriture";
import { translitMot } from "../../../../src/lib/langues/arabe/lecture";
import { IDS_THEMES } from "./themes";

export const DOSSIER = "scripts/langues/arabe/unifie";
export const NATURES = ["n", "v", "adj", "adv", "expr", "prep", "pron", "conj", "det"] as const;
export const NIVEAUX = ["A1", "A2", "B1", "B2", "C1", "C2"];

/** Les lettres arabes, les harakat, l'espace (le mot lui-même). */
const MOT_PERMIS = /^[ء-غف-يً-ٰٟٱ ]+$/u;
/** Les phrases d'exemple : lettres, harakat, espace, ponctuation arabe. */
const PHRASE_PERMISE = /^[ء-غف-يً-ٰٟٱ ،؟؛.!:«»]+$/u;
export const nfc = (s: string) => s.normalize("NFC").trim();
const unPeu = (s: string) => (s.length > 90 ? `${s.slice(0, 90)}…` : s);

export type Existant = { id: string; ar: string; fr: string; nature: string; niveau: string; theme: string; rang: string; nu: string };
export type Nouveau = { n: string; theme: string; ar: string; fr: string; nature: string; niveau: string; translit: string; formes: string; exAr: string; exFr: string; ou: string; fichier: string };

/**
 * Les vrais homographes admis comme mots nouveaux (homographes.txt, « mot arabe vocalisé | nature ») :
 * même écriture qu'un mot du site mais autre mot (le verbe حَسَبَ « calculer », la préposition حَسَبَ
 * « selon »), plus homographes/NN.txt, une liste par lot. Clé : écriture NFC + « | » + code de nature du mot nouveau.
 */
export function lireHomographes(): Set<string> {
  const listes = [`${DOSSIER}/homographes.txt`, ...fichiers("homographes").map((f) => `${DOSSIER}/homographes/${f}`)].filter((f) => existsSync(f));
  return new Set(
    listes
      .flatMap((f) => readFileSync(f, "utf8").split("\n"))
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith("#"))
      .map((l) => {
        const [ar, nature] = l.split("|").map((x) => x.trim());
        return `${nfc(ar)}|${nature}`;
      }),
  );
}

export function lireExistants(): Existant[] {
  return readFileSync(`${DOSSIER}/existants.tsv`, "utf8")
    .trim()
    .split("\n")
    .slice(1)
    .map((l) => {
      const [id, ar, fr, nature, niveau, theme, rang, nu] = l.split("\t");
      return { id, ar: nfc(ar), fr, nature, niveau, theme, rang, nu };
    });
}

export const fichiers = (sous: string) =>
  existsSync(`${DOSSIER}/${sous}`)
    ? readdirSync(`${DOSSIER}/${sous}`)
        .filter((f) => /^\d+\.txt$/.test(f))
        .sort((a, b) => Number(a.split(".")[0]) - Number(b.split(".")[0]))
    : [];

/** Les mots déjà là, rangés dans un thème par les rédacteurs. */
export function lireClasses(): { theme: Map<string, string>; problemes: string[] } {
  const theme = new Map<string, string>();
  const problemes: string[] = [];
  const connus = new Set(lireExistants().map((e) => e.id));
  for (const f of fichiers("classes"))
    readFileSync(`${DOSSIER}/classes/${f}`, "utf8")
      .split("\n")
      .forEach((brut, k) => {
        const l = brut.trim();
        if (!l || l.startsWith("#")) return;
        const [id, t] = l.split("|").map((x) => x.trim());
        const ou = `classes/${f} ligne ${k + 1}`;
        if (!connus.has(id)) return void problemes.push(`${ou} : identifiant inconnu « ${id} »`);
        if (!IDS_THEMES.has(t)) return void problemes.push(`${ou} : thème inconnu « ${t} »`);
        if (theme.has(id)) return void problemes.push(`${ou} : « ${id} » déjà rangé`);
        theme.set(id, t);
      });
  return { theme, problemes };
}

/** La translittération attendue (forme de pause ; le verbe entier). */
export const translitAttendue = (ar: string, nature: string) =>
  // Une expression de plusieurs mots se lit mot à mot, chacun à la pause (« waṣfa ṭibbiyya », « jarād al-baḥr »).
  ar
    .split(/\s+/)
    .filter(Boolean)
    .map((m) => translitMot(m, { pause: nature !== "v" }))
    .join(" ");
const simple = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    // L'adjectif en -iyy se note aussi -ī à la pause (« jildī »).
    .replace(/iyy(?=\s|$)/g, "i")
    .replace(/[ʾʿ'’‘`\-\s]/g, "");

/** Contrôle une ligne de mot nouveau (nouveaux/ ou relecture/). */
export function controlerLigne(l: string, ou: string, fichier: string): { mot?: Nouveau; problemes: string[]; avis: string[] } {
  const problemes: string[] = [];
  const avis: string[] = [];
  const champs = l.split("|").map((x) => x.trim());
  if (champs.length !== 10) return { problemes: [`${ou} : 10 champs attendus, ${champs.length} trouvés (« ${unPeu(l)} »)`], avis };
  const [n, theme, arBrut, fr, nature, niveau, translit, formes, exArBrut, exFr] = champs;
  const ar = nfc(arBrut);
  const exAr = nfc(exArBrut);
  if (n !== "+" && !/^\d+$/.test(n)) problemes.push(`${ou} : numéro « ${n} » (un nombre, ou « + »)`);
  if (!IDS_THEMES.has(theme)) problemes.push(`${ou} : thème « ${theme} » inconnu`);
  if (!MOT_PERMIS.test(ar)) problemes.push(`${ou} : « ${ar} » contient des signes non permis`);
  const mal = motsMalVocalises(ar);
  if (mal.length) problemes.push(`${ou} : harakat incomplètes sur ${mal.map((m) => `« ${m} »`).join(", ")}`);
  if (!fr || /[ء-ي]/.test(fr)) problemes.push(`${ou} : sens français manquant ou mêlé d'arabe`);
  if (!(NATURES as readonly string[]).includes(nature)) problemes.push(`${ou} : nature « ${nature} » inconnue`);
  if (!NIVEAUX.includes(niveau)) problemes.push(`${ou} : niveau « ${niveau} » inconnu`);
  if (!translit || /[ء-ي|]/.test(translit)) problemes.push(`${ou} : translittération manquante ou en arabe`);
  else if (simple(translit) !== simple(translitAttendue(ar, nature))) avis.push(`${ou} : translittération « ${translit} », la lecture du mot donne « ${translitAttendue(ar, nature)} »`);
  if (!formes) problemes.push(`${ou} : formes manquantes (« - » s'il n'y a rien)`);
  else if (formes !== "-") {
    const malF = motsMalVocalises(nfc(formes).replace(/[·،,]/g, " "));
    if (malF.length) problemes.push(`${ou} : formes mal vocalisées (${malF.join(", ")})`);
    if (/[a-zA-Z]/.test(formes)) problemes.push(`${ou} : formes en lettres latines`);
  }
  if (!PHRASE_PERMISE.test(exAr)) {
    const intrus = [...new Set([...exAr].filter((c) => !PHRASE_PERMISE.test(c)))];
    problemes.push(`${ou} : signes non permis dans l'exemple (${intrus.map((c) => `« ${c} » U+${c.codePointAt(0)!.toString(16).toUpperCase()}`).join(", ")})`);
  }
  if (!/[.؟!]$/.test(exAr)) problemes.push(`${ou} : l'exemple arabe finit par . ؟ ou !`);
  const malEx = motsMalVocalises(exAr.replace(/[.؟!،؛:«»]/g, " "));
  if (malEx.length) problemes.push(`${ou} : harakat incomplètes dans l'exemple sur ${malEx.map((m) => `« ${m} »`).join(", ")}`);
  const souk = soukounsQuiSeSuivent(exAr);
  if (souk.length) problemes.push(`${ou} : deux soukouns se suivent dans l'exemple (${souk.join(" ; ")})`);
  const motsEx = exAr.split(/\s+/).length;
  if (motsEx < 3 || motsEx > 14) avis.push(`${ou} : exemple de ${motsEx} mots (3 à 14)`);
  if (!exFr || /[ء-ي]/.test(exFr)) problemes.push(`${ou} : exemple français manquant ou mêlé d'arabe`);
  else if (!/[.!?»…]$/.test(exFr)) problemes.push(`${ou} : l'exemple français finit par une ponctuation`);
  const racine = formeArabe(ar).replace(/^ال/, "");
  if (racine.length >= 3 && !formeArabe(exAr).includes(racine.slice(0, 2))) avis.push(`${ou} : l'exemple ne semble pas employer « ${ar} »`);
  return { mot: problemes.length ? undefined : { n, theme, ar, fr, nature, niveau, translit, formes, exAr, exFr, ou, fichier }, problemes, avis };
}

/** Tous les mots nouveaux, relecture appliquée (une ligne relue remplace la ligne de même numéro du même fichier). */
export function lireNouveaux(seulement?: string): { mots: Nouveau[]; problemes: string[]; avis: string[] } {
  const problemes: string[] = [];
  const avis: string[] = [];
  const mots: Nouveau[] = [];
  const relus = new Map<string, Map<string, string | null>>();
  for (const f of fichiers("relecture")) {
    const m = new Map<string, string | null>();
    readFileSync(`${DOSSIER}/relecture/${f}`, "utf8")
      .split("\n")
      .forEach((brut) => {
        const l = brut.trim();
        if (!l || l.startsWith("#")) return;
        const retrait = l.match(/^-\s*(\d+|\+\S*)$/);
        if (retrait) return void m.set(retrait[1], null);
        m.set(l.split("|")[0].trim(), l);
      });
    relus.set(f, m);
  }
  for (const f of fichiers("nouveaux")) {
    if (seulement && f !== seulement) continue;
    const relu = relus.get(f);
    readFileSync(`${DOSSIER}/nouveaux/${f}`, "utf8")
      .split("\n")
      .forEach((brut, k) => {
        let l = brut.trim();
        if (!l || l.startsWith("#")) return;
        const n = l.split("|")[0].trim();
        if (relu?.has(n) && n !== "+") {
          const r = relu.get(n);
          if (r === null) return;
          l = r!;
        }
        const res = controlerLigne(l, `nouveaux/${f} ligne ${k + 1}`, f);
        problemes.push(...res.problemes);
        avis.push(...res.avis);
        if (res.mot) mots.push(res.mot);
      });
  }
  return { mots, problemes, avis };
}
