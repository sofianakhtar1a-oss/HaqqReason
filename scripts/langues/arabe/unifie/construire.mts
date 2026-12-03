/*
 * Le vocabulaire arabe unifié : un seul ensemble de mots, en 42 thèmes, du A1 au C2.
 *   npx tsx scripts/langues/arabe/unifie/construire.mts
 *
 * Sources :
 *   - les mots déjà là (anciens thèmes et liste par fréquence : src/lib/langues/arabe/themes/anciens.ts),
 *     avec leur identifiant (les progrès des élèves y sont attachés) ;
 *   - leur nouveau thème (classes/NN.txt) et quelques corrections (CORRECTIONS, ci-dessous) ;
 *   - les mots nouveaux, écrits puis relus (nouveaux/NN.txt).
 * Sortie : src/lib/langues/arabe/themes/unifie/<thème>.ts et index.ts (à ne pas modifier à la main :
 * on corrige les sources, puis on relance).
 *
 * Dans chaque thème, les mots vont du A1 au C2 ; à niveau égal, les plus fréquents d'abord.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { alifsDeLiaison } from "../../../../src/lib/langues/arabe/ecriture";
import { ANCIENNES_BANDES_AR, ANCIENS_THEMES_AR } from "../../../../src/lib/langues/arabe/themes/anciens";
import { slugArabe } from "../../../../src/lib/langues/arabe/themes/outil";
import { NIVEAUX, type Entree, type Nature } from "../../../../src/lib/langues/types";
import { fichiers, lireClasses, lireExistants, lireHomographes, lireNouveaux, nfc } from "./controle";
import { THEMES_UNIFIES } from "./themes";

const SORTIE = "src/lib/langues/arabe/themes/unifie";
const CODES: Record<Nature, string> = { nom: "n", verbe: "v", adjectif: "adj", adverbe: "adv", expression: "expr", préposition: "prep", pronom: "pron", conjonction: "conj", déterminant: "det" };
const NATURES: Record<string, Nature> = Object.fromEntries(Object.entries(CODES).map(([k, v]) => [v, k as Nature]));

/** Corrections des mots déjà là, relevées pendant le classement (classes/remarques-NN.txt). null : retiré (doublon). */
const CORRECTIONS: Record<string, Partial<Pick<Entree, "fr" | "nature">> | null> = {
  "ar:pensee:damir": null, // ضَمِيرٌ figure déjà (ar:emotions:damir)
  "ar:emotions:damir": { fr: "conscience (morale)" },
  "ar:frequence:ala-nest-ce": { fr: "attention ! (particule d'éveil) ; n'est-ce pas ?", nature: "expression" },
  "ar:frequence:tawaffa": { fr: "rappeler à Lui (Dieu) ; au passif تُوُفِّيَ : décéder" },
  "ar:frequence:hadir": { nature: "adjectif" },
  "ar:nature:warda": { fr: "rose (fleur)" },
  "ar:pensee:tahaqqaqa": { fr: "vérifier, s'assurer (de)" },
  "ar:frequence:tahaqqaqa": { fr: "se réaliser, s'accomplir" },
  "ar:frequence:itiqad": { fr: "conviction, fait de croire" },
  "ar:frequence:muhadathat": { fr: "entretiens, conversations" },
  "ar:frequence:mubahathat": { fr: "négociations, pourparlers" },
  "ar:frequence:majhud": { fr: "effort fourni" },
  "ar:frequence:mukhtass": { fr: "spécialiste, compétent (en la matière)" },
  "ar:frequence:mukallaf": { fr: "chargé de ; responsable de ses actes (en droit musulman)" },
  "ar:frequence:muahhal": { fr: "qualifié, apte", nature: "adjectif" },
  "ar:frequence:habbadha": { nature: "expression" },
  "ar:frequence:hasha": { fr: "excepté ; à Dieu ne plaise (حَاشَا لِلّٰهِ)" },
  "ar:frequence:sakata": { fr: "se taire, cesser de parler" },
  "ar:frequence:samata": { fr: "garder le silence" },
  "ar:frequence:sarakha": { fr: "pousser un cri, hurler" },
  "ar:frequence:mazaja": { fr: "mêler, mélanger intimement" },
  "ar:frequence:dahisha": { fr: "être étonné, stupéfait" },
  "ar:frequence:dhahila": { fr: "être éperdu ; oublier sous le choc" },
  "ar:frequence:khammana": { fr: "conjecturer, estimer" },
  "ar:frequence:ajuz": { nature: "nom" },
  "ar:frequence:hirafi": { fr: "artisanal ; artisan" },
  "ar:frequence:dain": { fr: "qui appelle ; motif, raison" },
  "ar:frequence:hamil": { fr: "enceinte ; porteur", nature: "adjectif" },
  "ar:frequence:bas": { fr: "vaillance, rigueur ; violence" },
  "ar:frequence:mustadaf": { nature: "adjectif" },
  "ar:frequence:muhkam": { fr: "solide, bien établi ; (verset) explicite" },
  "ar:frequence:ihtasaba": { fr: "escompter la récompense divine" },
  "ar:frequence:irtadda": { fr: "revenir en arrière ; apostasier" },
};

type Mot = Entree & { theme: string; rang: number; ordre: number };

// Les mots déjà là : ceux des anciens thèmes (dans leur thème), puis ceux de la liste par fréquence.
const anciens = new Map<string, Mot>();
let ordre = 0;
const rangs = new Map(lireExistants().map((e) => [e.id, Number(e.rang) || Number.MAX_SAFE_INTEGER]));
for (const t of ANCIENS_THEMES_AR) for (const e of t.entrees) if (!anciens.has(e.id)) anciens.set(e.id, { ...e, theme: t.id, rang: rangs.get(e.id) ?? Number.MAX_SAFE_INTEGER, ordre: ordre++ });
for (const b of ANCIENNES_BANDES_AR) for (const e of b.entrees) if (!anciens.has(e.id)) anciens.set(e.id, { ...e, theme: "-", rang: rangs.get(e.id) ?? Number.MAX_SAFE_INTEGER, ordre: ordre++ });

const { theme: classes, problemes: pbClasses } = lireClasses();
if (pbClasses.length) throw new Error(pbClasses.join("\n"));
for (const [id, t] of classes) {
  const m = anciens.get(id);
  if (!m) throw new Error(`classes : identifiant inconnu ${id}`);
  m.theme = t;
}
for (const [id, c] of Object.entries(CORRECTIONS)) {
  if (!anciens.has(id)) throw new Error(`corrections : identifiant inconnu ${id}`);
  if (c === null) anciens.delete(id);
  else Object.assign(anciens.get(id)!, c);
}
const sansTheme = [...anciens.values()].filter((m) => !THEMES_UNIFIES.some((t) => t.id === m.theme));
if (sansTheme.length) throw new Error(`${sansTheme.length} mot(s) sans thème : ${sansTheme.slice(0, 5).map((m) => m.id).join(", ")}`);

// Les mots nouveaux (déjà contrôlés et relus) : un identifiant à eux, « ar:<thème>:<translittération> ».
const { mots: nouveaux, problemes } = lireNouveaux();
if (problemes.length) throw new Error(`Mots nouveaux : ${problemes.length} problème(s), lancer valider.mts nouveaux`);
const pris = new Set(anciens.keys());
const ecritures = new Set([...anciens.values()].map((m) => nfc(m.en)));
const tous: Mot[] = [...anciens.values()];
let doublons = 0;
const homographes = lireHomographes();
for (const n of nouveaux) {
  if (ecritures.has(nfc(n.ar)) && !homographes.has(`${nfc(n.ar)}|${n.nature}`)) {
    doublons++;
    continue;
  }
  ecritures.add(nfc(n.ar));
  const base = `ar:${n.theme}:${slugArabe(n.translit, n.ar)}`;
  let id = base;
  for (let k = 2; pris.has(id); k++) id = `${base}-${k}`;
  pris.add(id);
  tous.push({ id, en: n.ar, fr: n.fr, nature: NATURES[n.nature], niveau: n.niveau as Entree["niveau"], api: n.translit, exEn: n.exAr, exFr: n.exFr, ...(n.formes && n.formes !== "-" ? { formes: n.formes } : {}), theme: n.theme, rang: Number.MAX_SAFE_INTEGER, ordre: ordre++ });
}

/*
 * Les sens ajoutés (sens-ajoutes.txt et sens/NN.txt, « mot arabe vocalisé | sens », ou « mot | sens | thème » pour choisir
 * la fiche) : un sens français du parcours d'anglais que porte déjà un mot arabe du site (هُدْنَةٌ « trêve »
 * est aussi « armistice »). On l'ajoute à une seule fiche du mot, la première dans l'ordre d'affichage hors
 * « langue » et « coran », plutôt que d'en créer une seconde ; les homographes restent ainsi distincts.
 */
{
  const fichiersSens = [`${import.meta.dirname}/sens-ajoutes.txt`, ...fichiers("sens").map((f) => `${import.meta.dirname}/sens/${f}`)].filter((f) => existsSync(f));
  const rangTheme = new Map(THEMES_UNIFIES.map((t, i) => [t.id, i]));
  const technique = (m: Mot) => (m.theme === "langue" || m.theme === "coran" ? 1 : 0);
  const parMot = new Map<string, Mot[]>();
  for (const m of tous) parMot.set(nfc(m.en), [...(parMot.get(nfc(m.en)) ?? []), m]);
  for (const liste of parMot.values())
    liste.sort((a, b) => technique(a) - technique(b) || rangTheme.get(a.theme)! - rangTheme.get(b.theme)! || NIVEAUX.indexOf(a.niveau) - NIVEAUX.indexOf(b.niveau) || a.rang - b.rang || a.ordre - b.ordre);
  const normal = (x: string) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const inconnus: string[] = [];
  let ajoutes = 0;
  for (const brut of fichiersSens.flatMap((f) => readFileSync(f, "utf8").split("\n"))) {
    const l = brut.trim();
    if (!l || l.startsWith("#")) continue;
    const [ar, ajout, theme] = l.split("|").map((x) => x.trim());
    const cibles = (parMot.get(nfc(ar)) ?? []).filter((m) => !theme || m.theme === theme);
    if (!cibles.length || !ajout) {
      inconnus.push(`${ar}${theme ? ` (${theme})` : ""}`);
      continue;
    }
    if (cibles.some((m) => m.fr.split(/[;,]/).some((x) => normal(x) === normal(ajout)))) continue;
    cibles[0].fr = `${cibles[0].fr} ; ${ajout}`;
    ajoutes++;
  }
  if (inconnus.length) throw new Error(`Sens ajoutés : mot(s) introuvable(s) : ${inconnus.join(", ")}`);
  console.log(`Sens ajoutés à des mots existants : ${ajoutes}`);
}

/*
 * Un même mot rangé dans plusieurs anciens thèmes (فِي dans « essentiels » et « liaison », طَبِيبٌ dans
 * quatre thèmes…) ne figure plus qu'une fois : dans le premier thème de l'ordre d'affichage, avec les sens
 * des autres fiches s'ils manquaient. Même mot : même écriture et au moins un sens français en commun.
 * Les homographes (حَدِيثٌ « hadith » / « récent », كَسْرٌ « fraction » / « fracture ») restent, comme
 * les sens techniques des thèmes « langue » et « coran » (اِسْمٌ « nom » en grammaire).
 */
const sens = (fr: string) =>
  fr
    .replace(/\([^)]*\)/g, "")
    .split(/[,;]/)
    .map((x) =>
      x
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .replace(/^\s*(le|la|les|l'|un|une|se|s')\s*/, "")
        .replace(/\s+(a|de|avec|sur)$/, "")
        .replace(/s$/, "")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .filter(Boolean);
const ordreTheme = new Map(THEMES_UNIFIES.map((t, i) => [t.id, i]));
const gardes = new Map<string, Mot[]>();
let fusionnes = 0;
for (const m of [...tous].sort((a, b) => ordreTheme.get(a.theme)! - ordreTheme.get(b.theme)! || NIVEAUX.indexOf(a.niveau) - NIVEAUX.indexOf(b.niveau) || a.rang - b.rang || a.ordre - b.ordre)) {
  if (m.theme === "langue" || m.theme === "coran") continue;
  const memes = gardes.get(nfc(m.en)) ?? [];
  const mien = sens(m.fr);
  const premier = memes.find((g) => sens(g.fr).some((x) => mien.includes(x)));
  if (premier) {
    const deja = sens(premier.fr);
    const manquants = m.fr
      .split(/[,;]/)
      .map((x) => x.trim())
      .filter((x) => x && !deja.includes(sens(x)[0] ?? ""));
    if (manquants.length) premier.fr = `${premier.fr} ; ${manquants.join(", ")}`;
    tous.splice(tous.indexOf(m), 1);
    fusionnes++;
  } else gardes.set(nfc(m.en), [...memes, m]);
}

/*
 * Les corrections de la relecture du sens (corrections/NN.txt), appliquées en dernier sur la fiche finale,
 * ancienne ou nouvelle : « id | champ | valeur », champ parmi ar, fr, nature, niveau, api, formes, exAr,
 * exFr ; « id | retirer | raison » pour une fiche fausse qu'on ne peut pas réparer. Une ligne « # … »
 * explique la correction qui la suit.
 */
{
  const parId = new Map(tous.map((m) => [m.id, m]));
  const inconnus: string[] = [];
  for (const f of fichiers("corrections"))
    for (const brut of readFileSync(`${import.meta.dirname}/corrections/${f}`, "utf8").split("\n")) {
      const l = brut.trim();
      if (!l || l.startsWith("#")) continue;
      const [id, quoi, valeur = ""] = l.split("|").map((x) => x.trim());
      const m = parId.get(id);
      if (!m) {
        inconnus.push(`${f} : ${id}`);
        continue;
      }
      if (quoi === "ar") m.en = valeur.normalize("NFC");
      else if (quoi === "fr") m.fr = valeur;
      else if (quoi === "nature") {
        if (!NATURES[valeur]) throw new Error(`corrections/${f} : nature inconnue « ${valeur} » (${id})`);
        m.nature = NATURES[valeur];
      } else if (quoi === "niveau") {
        if (!NIVEAUX.includes(valeur as Entree["niveau"])) throw new Error(`corrections/${f} : niveau inconnu « ${valeur} » (${id})`);
        m.niveau = valeur as Entree["niveau"];
      } else if (quoi === "api") m.api = valeur;
      else if (quoi === "formes") {
        if (!valeur || valeur === "-") delete m.formes;
        else m.formes = valeur.normalize("NFC");
      } else if (quoi === "exAr") m.exEn = valeur.normalize("NFC");
      else if (quoi === "exFr") m.exFr = valeur;
      else if (quoi === "retirer") {
        tous.splice(tous.indexOf(m), 1);
        parId.delete(id);
      } else throw new Error(`corrections/${f} : champ inconnu « ${quoi} » (${id})`);
    }
  if (inconnus.length) throw new Error(`Corrections : fiche(s) introuvable(s) : ${inconnus.join(", ")}`);
}

/*
 * L'alif de liaison écrit comme il se dit et comme le lit la voix (voir alifsDeLiaison) : nu au milieu de
 * la phrase et après un proclitique (طَبَقَةٌ اجْتِمَاعِيَّةٌ, بِارْتِيَاحٍ) ; en tête de phrase, le verbe en لْتَـ
 * prend sa kasra (اِلْتَقَطَ). Chaque forme se cite seule.
 */
let liaisons = 0;
for (const m of tous) {
  const avant = [m.en, m.formes, m.exEn].join("|");
  m.en = alifsDeLiaison(m.en);
  if (m.formes) m.formes = m.formes.split(" · ").map(alifsDeLiaison).join(" · ");
  m.exEn = alifsDeLiaison(m.exEn);
  if ([m.en, m.formes, m.exEn].join("|") !== avant) liaisons++;
}
console.log(`Alif de liaison écrit comme il se dit : ${liaisons} fiche(s)`);

// Une ligne par mot ; aucun champ ne doit contenir le séparateur.
const champ = (s: string | undefined, quoi: string, id: string) => {
  const x = (s ?? "").replace(/\s+/g, " ").trim();
  if (x.includes("|") || x.includes("`") || x.includes("${")) throw new Error(`${id} : ${quoi} contient un caractère interdit : ${x}`);
  return x;
};
// La nisba à la pause s'écrit « -ī » partout (ʿarabī, yawmī), comme dans la plupart des fiches ; quelques
// lots écrivaient « -iyy ».
const pause = (api: string) => api.replace(/iyy(?!\p{L})/gu, "ī");
const ligne = (m: Mot) =>
  [m.id, champ(m.en, "arabe", m.id), champ(m.fr, "français", m.id), CODES[m.nature], m.niveau, champ(pause(m.api), "translittération", m.id), champ(m.formes ?? "-", "formes", m.id) || "-", champ(m.exEn, "exemple", m.id), champ(m.exFr, "exemple français", m.id)].join(" | ");

mkdirSync(SORTIE, { recursive: true });
const nomVar = (id: string) => `THEME_${id.toUpperCase().replace(/-/g, "_")}`;
const bilan: string[] = [];
for (const t of THEMES_UNIFIES) {
  const mots = tous
    .filter((m) => m.theme === t.id)
    .sort((a, b) => NIVEAUX.indexOf(a.niveau) - NIVEAUX.indexOf(b.niveau) || a.rang - b.rang || a.ordre - b.ordre);
  bilan.push(`${t.id} ${mots.length}`);
  writeFileSync(
    `${SORTIE}/${t.id}.ts`,
    `/* Le Polyglotte, vocabulaire arabe : « ${t.nom} » (${mots.length} mots). Généré par scripts/langues/arabe/unifie/construire.mts : ne pas modifier à la main. */
import { themeArUnifie } from "../outil";

export const ${nomVar(t.id)} = themeArUnifie(
  ${JSON.stringify(t.id)},
  ${JSON.stringify(t.nom)},
  ${JSON.stringify(t.description)},
  ${JSON.stringify(t.icone)},
  \`
${mots.map(ligne).join("\n")}
\`,
);
`,
  );
}
writeFileSync(
  `${SORTIE}/index.ts`,
  `/* Le vocabulaire arabe unifié : ${tous.length} mots en ${THEMES_UNIFIES.length} thèmes, dans l'ordre d'affichage. Généré par scripts/langues/arabe/unifie/construire.mts. */
import type { Theme } from "../../../types";
${THEMES_UNIFIES.map((t) => `import { ${nomVar(t.id)} } from "./${t.id}";`).join("\n")}

export const THEMES_UNIFIES_AR: Theme[] = [
${THEMES_UNIFIES.map((t) => `  ${nomVar(t.id)},`).join("\n")}
];
`,
);
console.log(`${tous.length} mots (${doublons} mot(s) nouveau(x) déjà là écarté(s), ${fusionnes} mot(s) en double dans les anciens thèmes réunis) en ${THEMES_UNIFIES.length} thèmes :`);
console.log(bilan.join(", "));
