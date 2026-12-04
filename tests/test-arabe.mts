/*
 * La maison de l'arabe : contenus (vocabulaire vocalisé, leçons, dictées, histoires, alphabet),
 * vérification des réponses, conjugueur, rangement des progrès à part de l'anglais.
 *   npx tsx tests/test-arabe.mts
 */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { carteLettre, formes, LETTRES, PAIRES, PARCOURS_ALPHABET, SIGNES } from "../src/lib/langues/arabe/alphabet";
import { GESTES } from "../src/lib/langues/arabe/articulation";
import { apocopeSepare, conjuguer, ecrite, idVerbe, PERSONNES, tempsDe, VERBES } from "../src/lib/langues/arabe/conjugaison";
import { ecritureUsuelle, texteArabeDit, versLaVoix } from "../src/lib/langues/voix";
import { decoder, FAMILLES_SYMBOLES } from "../src/lib/langues/arabe/symboles";
import { BIEN_PRONONCER } from "../src/lib/langues/arabe/prononcer";
import { translitMot } from "../src/lib/langues/arabe/lecture";
import { alifsDeLiaison, formeArabe, motsMalVocalises, soukounsQuiSeSuivent, verifierArabe } from "../src/lib/langues/arabe/ecriture";
import { BANDES_AR, THEMES_AR, TOUTES_LES_ENTREES_AR } from "../src/lib/langues/arabe/themes/index";
import { ANCIENNES_ENTREES_AR } from "../src/lib/langues/arabe/themes/anciens";
import { NIVEAUX } from "../src/lib/langues/types";
import { idMot } from "../src/lib/langues/dictionnaire";
import { HISTOIRES_AR, histoiresDe, ficheHistoire, HISTOIRES } from "../src/lib/langues/histoires/catalogue";
import { langueDeId } from "../src/lib/langues/langue";
import { verifier } from "../src/lib/langues/verification";
import { chargerCours } from "../src/lib/regles/cours/index";
import { chargerEntrainement } from "../src/lib/regles/entrainement/index";
import { sectionDe, sectionsDe, SECTIONS_AR } from "../src/lib/regles/index";
import { lireRef, refExercice, seriePositionnement } from "../src/lib/regles/suivi";
import { normaliser, verdictEcrit } from "../src/lib/regles/verifier";

const ok = (nom: string) => console.log(`OK ${nom}`);

/* ---------- Vocabulaire ---------- */
{
  assert.equal(THEMES_AR.length, 42);
  assert.ok(TOUTES_LES_ENTREES_AR.length >= 16900, `${TOUTES_LES_ENTREES_AR.length} mots`);
  // Une seule section : plus de liste à part, et chaque mot déjà là garde son identifiant (ses progrès).
  assert.equal(BANDES_AR.length, 0);
  const presents = new Set(TOUTES_LES_ENTREES_AR.map((e) => e.id));
  // Seules les fiches en double (le même mot dans plusieurs anciens thèmes) ont été réunies : le mot reste.
  const ecritures = new Set(TOUTES_LES_ENTREES_AR.map((e) => e.en.normalize("NFC")));
  const perdus = ANCIENNES_ENTREES_AR.filter((e) => !presents.has(e.id));
  assert.ok(perdus.length < 300, `${perdus.length} fiches réunies`);
  for (const e of perdus) assert.ok(ecritures.has(e.en.normalize("NFC")), `mot perdu : ${e.en} (${e.id})`);
  // Dans chaque thème, du A1 au C2.
  for (const t of THEMES_AR) {
    const rangs = t.entrees.map((e) => NIVEAUX.indexOf(e.niveau));
    assert.ok(rangs.every((r, i) => i === 0 || r >= rangs[i - 1]), `${t.id} : niveaux dans le désordre`);
  }
  // Un même mot (même écriture, même premier sens) ne figure qu'une fois, hors des thèmes « langue » et « coran ».
  const premierSens = (fr: string) => fr.split(/[,;(]/)[0].trim().toLowerCase();
  const vus = new Map<string, string>();
  for (const t of THEMES_AR.filter((x) => x.id !== "langue" && x.id !== "coran"))
    for (const e of t.entrees) {
      const cle = `${e.en.normalize("NFC")}|${premierSens(e.fr)}`;
      assert.ok(!vus.has(cle), `mot en double : ${e.en} « ${e.fr} » (${e.id} et ${vus.get(cle)})`);
      vus.set(cle, e.id);
    }
  const ids = new Set<string>();
  for (const e of TOUTES_LES_ENTREES_AR) {
    assert.ok(e.id.startsWith("ar:"), e.id);
    assert.ok(!ids.has(e.id), `identifiant en double : ${e.id}`);
    ids.add(e.id);
    assert.equal(langueDeId(e.id), "ar");
    assert.deepEqual(motsMalVocalises(e.en.replace(/[.؟!،:«»]/g, " ")), [], `harakat : ${e.en}`);
    if (e.exEn) assert.deepEqual(soukounsQuiSeSuivent(e.exEn), [], `soukouns : ${e.exEn}`);
  }
  ok(`vocabulaire : ${TOUTES_LES_ENTREES_AR.length} mots vocalisés en ${THEMES_AR.length} thèmes, rangés à part (« ar: »)`);
}

/* ---------- Vérification des réponses ---------- */
{
  assert.equal(verifierArabe("كَتَبْتُ", "كتبت"), "juste");
  assert.equal(verifierArabe("مَدْرَسَةٌ", "مدرسه"), "presque");
  assert.equal(verifierArabe("سَأَلَ", "سال"), "presque");
  assert.equal(verifierArabe("كَتَبْتُ", "كتبنا"), "faux");
  assert.equal(verifierArabe("عَلَى", "علي"), "presque");
  // Un clavier persan tape ی et ک : ils valent ي et ك.
  assert.equal(verifierArabe("كَبِيرٌ", "کبیر"), "juste");
  assert.equal(verifier("كتبت", "كَتَبْتُ"), "juste");
  assert.equal(verdictEcrit("كتبنا", ["كَتَبْنَا", "كتبنا"]), "juste");
  assert.equal(verdictEcrit("هولاء", ["هٰؤُلَاءِ"]), "presque");
  assert.equal(verdictEcrit("هم", ["هُنَّ"]), "faux");
  assert.equal(normaliser("الْبَابُ كَبِيرٌ."), "الباب كبير");
  // L'anglais ne change pas.
  assert.equal(verdictEcrit("don't", ["do not"]), "juste");
  ok("vérification : les lettres comptent, pas les harakat ; hamza, ة et ى donnent « presque »");
}

/* ---------- Leçons ---------- */
{
  assert.deepEqual(
    sectionsDe("ar").map((s) => s.id),
    ["ar-conjugaison", "ar-grammaire"],
  );
  assert.deepEqual(
    sectionsDe("en").map((s) => s.id),
    ["conjugaison", "grammaire"],
  );
  const vus = new Set<string>();
  for (const s of SECTIONS_AR) {
    assert.equal(sectionDe(s.id), s);
    // 30 leçons de départ par section, plus les leçons ajoutées ; le parcours reste dans l'ordre A1 → C2.
    assert.ok(s.lecons.length >= 50, `${s.id} : ${s.lecons.length} leçons`);
    const rangs = s.lecons.map((l) => ["A1", "A2", "B1", "B2", "C1", "C2"].indexOf(l.niveau));
    assert.ok(rangs.every((r, i) => i === 0 || r >= rangs[i - 1]), `${s.id} : parcours hors de l'ordre des niveaux`);
    for (const l of s.lecons) {
      assert.ok(l.id.startsWith("ar-"), l.id);
      assert.ok(!vus.has(l.id), `leçon en double : ${l.id}`);
      vus.add(l.id);
      assert.ok(l.defi.length >= 6, `${l.id} : défi`);
      const cours = await chargerCours(s.id, l);
      assert.ok(cours, `${l.id} : pas de cours`);
      const ex = await chargerEntrainement(s.id, l);
      assert.ok(ex.length >= 15, `${l.id} : ${ex.length} exercices`);
    }
  }
  const ref = refExercice("ar-conjugaison", "ar-accompli", "d", 0);
  assert.deepEqual(lireRef(ref), { section: "ar-conjugaison", lecon: "ar-accompli", source: "d", rang: 0 });
  assert.notEqual(seriePositionnement("ar"), seriePositionnement("en"));
  ok(`leçons : ${vus.size} leçons arabes, chacune avec son cours et son entraînement ; progrès à part`);
}

/* ---------- Conjugueur ---------- */
{
  const v = (id: string) => VERBES.find((x) => idVerbe(x) === id)!;
  const f = (id: string, t: Parameters<typeof conjuguer>[1], p: Parameters<typeof conjuguer>[2]) => ecrite(conjuguer(v(id), t, p));
  const attendus: [string, Parameters<typeof conjuguer>[1], Parameters<typeof conjuguer>[2], string][] = [
    ["كتب-1", "accompli", "1s", "كَتَبْتُ"],
    ["كتب-1", "accompli", "3mp", "كَتَبُوا"],
    ["كتب-1", "inaccompli", "3mp", "يَكْتُبُونَ"],
    ["كتب-1", "inaccompli", "2fs", "تَكْتُبِينَ"],
    ["كتب-1", "subjonctif", "3mp", "يَكْتُبُوا"],
    ["كتب-1", "apocope", "3ms", "يَكْتُبْ"],
    ["كتب-1", "imperatif", "2ms", "اُكْتُبْ"],
    ["كتب-1", "passif-accompli", "3ms", "كُتِبَ"],
    ["كتب-1", "passif-inaccompli", "3ms", "يُكْتَبُ"],
    ["جلس-1", "imperatif", "2fs", "اِجْلِسِي"],
    ["قول-1", "accompli", "1s", "قُلْتُ"],
    ["قول-1", "inaccompli", "3fp", "يَقُلْنَ"],
    ["قول-1", "apocope", "3ms", "يَقُلْ"],
    ["قول-1", "imperatif", "2ms", "قُلْ"],
    ["بيع-1", "accompli", "1s", "بِعْتُ"],
    ["نوم-1", "accompli", "1s", "نِمْتُ"],
    ["نوم-1", "inaccompli", "3ms", "يَنَامُ"],
    ["دعو-1", "accompli", "3mp", "دَعَوْا"],
    ["دعو-1", "inaccompli", "2fs", "تَدْعِينَ"],
    ["دعو-1", "apocope", "3ms", "يَدْعُ"],
    ["رمي-1", "accompli", "3ms", "رَمَى"],
    ["رمي-1", "inaccompli", "3mp", "يَرْمُونَ"],
    ["رمي-1", "imperatif", "2ms", "اِرْمِ"],
    ["نسي-1", "accompli", "3mp", "نَسُوا"],
    ["نسي-1", "inaccompli", "3mp", "يَنْسَوْنَ"],
    ["نسي-1", "inaccompli", "2fs", "تَنْسَيْنَ"],
    ["مدد-1", "accompli", "1s", "مَدَدْتُ"],
    ["مدد-1", "inaccompli", "3fp", "يَمْدُدْنَ"],
    ["مدد-1", "imperatif", "2ms", "مُدَّ"],
    ["وصل-1", "inaccompli", "3ms", "يَصِلُ"],
    ["وصل-1", "imperatif", "2ms", "صِلْ"],
    ["علم-2", "inaccompli", "1s", "أُعَلِّمُ"],
    ["رسل-4", "imperatif", "2ms", "أَرْسِلْ"],
    ["علم-5", "inaccompli", "3ms", "يَتَعَلَّمُ"],
    ["سعد-3", "inaccompli", "3ms", "يُسَاعِدُ"],
    ["جمع-8", "accompli", "3ms", "اِجْتَمَعَ"],
    ["خدم-10", "inaccompli", "3ms", "يَسْتَخْدِمُ"],
    // Deux lettres pareilles s'écrivent une fois, avec une chadda.
    ["كون-1", "accompli", "1p", "كُنَّا"],
    ["كون-1", "inaccompli", "3fp", "يَكُنَّ"],
    ["ظنن-1", "accompli", "1p", "ظَنَنَّا"],
    // Le passif des verbes faibles.
    ["قول-1", "passif-accompli", "3ms", "قِيلَ"],
    ["قول-1", "passif-accompli", "1s", "قِلْتُ"],
    ["قول-1", "passif-inaccompli", "3ms", "يُقَالُ"],
    ["دعو-1", "passif-accompli", "3ms", "دُعِيَ"],
    ["دعو-1", "passif-accompli", "3mp", "دُعُوا"],
    ["دعو-1", "passif-inaccompli", "3ms", "يُدْعَى"],
    ["مدد-1", "passif-accompli", "3ms", "مُدَّ"],
    ["مدد-1", "passif-inaccompli", "3ms", "يُمَدُّ"],
    ["وجد-1", "passif-accompli", "3ms", "وُجِدَ"],
    ["وجد-1", "passif-inaccompli", "3ms", "يُوجَدُ"],
    // Les quadrilitères.
    ["ترجم-1", "accompli", "1s", "تَرْجَمْتُ"],
    ["ترجم-1", "inaccompli", "3ms", "يُتَرْجِمُ"],
    ["ترجم-1", "imperatif", "2ms", "تَرْجِمْ"],
    ["ترجم-1", "passif-accompli", "3ms", "تُرْجِمَ"],
    ["طمأن-1", "inaccompli", "3ms", "يُطَمْئِنُ"],
    // Les hamzés : le support de la hamza.
    ["أكل-1", "inaccompli", "3ms", "يَأْكُلُ"],
    ["أكل-1", "inaccompli", "1s", "آكُلُ"],
    ["أكل-1", "imperatif", "2ms", "كُلْ"],
    ["أخذ-1", "imperatif", "2mp", "خُذُوا"],
    ["أمر-1", "imperatif", "2ms", "مُرْ"],
    ["أكل-1", "passif-inaccompli", "3ms", "يُؤْكَلُ"],
    ["أذن-1", "imperatif", "2ms", "اِئْذَنْ"],
    ["أذن-1", "accompli", "1p", "أَذِنَّا"],
    ["سأل-1", "inaccompli", "3ms", "يَسْأَلُ"],
    ["سأل-1", "imperatif", "2ms", "اِسْأَلْ"],
    ["سأل-1", "passif-accompli", "3ms", "سُئِلَ"],
    ["قرأ-1", "accompli", "3md", "قَرَآ"],
    ["قرأ-1", "accompli", "3mp", "قَرَؤُوا"],
    ["قرأ-1", "inaccompli", "2fs", "تَقْرَئِينَ"],
    ["قرأ-1", "inaccompli", "3md", "يَقْرَآنِ"],
    ["قرأ-1", "imperatif", "2ms", "اِقْرَأْ"],
    ["قرأ-1", "passif-accompli", "3ms", "قُرِئَ"],
    ["أمن-4", "accompli", "3ms", "آمَنَ"],
    ["أمن-4", "accompli", "1p", "آمَنَّا"],
    ["أمن-4", "inaccompli", "3ms", "يُؤْمِنُ"],
    ["أمن-4", "inaccompli", "1s", "أُومِنُ"],
    ["أدي-2", "inaccompli", "3ms", "يُؤَدِّي"],
    ["أدي-2", "imperatif", "2ms", "أَدِّ"],
    ["سأل-6", "accompli", "3ms", "تَسَاءَلَ"],
    // Les doublement faibles.
    ["رأي-1", "accompli", "1s", "رَأَيْتُ"],
    ["رأي-1", "inaccompli", "3ms", "يَرَى"],
    ["رأي-1", "inaccompli", "3mp", "يَرَوْنَ"],
    ["رأي-1", "apocope", "3ms", "يَرَ"],
    ["رأي-1", "imperatif", "2ms", "رَ"],
    ["رأي-1", "passif-accompli", "3ms", "رُئِيَ"],
    ["رأي-1", "passif-inaccompli", "3ms", "يُرَى"],
    ["أتي-1", "inaccompli", "3ms", "يَأْتِي"],
    ["أتي-1", "inaccompli", "1s", "آتِي"],
    ["أتي-1", "imperatif", "2ms", "اِئْتِ"],
    ["جيء-1", "accompli", "3ms", "جَاءَ"],
    ["جيء-1", "accompli", "1s", "جِئْتُ"],
    ["جيء-1", "inaccompli", "3ms", "يَجِيءُ"],
    ["جيء-1", "apocope", "3ms", "يَجِئْ"],
    ["شيء-1", "inaccompli", "3ms", "يَشَاءُ"],
    ["شيء-1", "accompli", "1s", "شِئْتُ"],
    ["وقي-1", "inaccompli", "3ms", "يَقِي"],
    ["وقي-1", "imperatif", "2ms", "قِ"],
    ["وقي-1", "imperatif", "2mp", "قُوا"],
    ["روي-1", "inaccompli", "3mp", "يَرْوُونَ"],
    // Les formes dérivées des verbes faibles.
    ["قوم-4", "accompli", "1s", "أَقَمْتُ"],
    ["قوم-4", "inaccompli", "3ms", "يُقِيمُ"],
    ["قوم-4", "apocope", "3ms", "يُقِمْ"],
    ["قوم-4", "imperatif", "2ms", "أَقِمْ"],
    ["قوم-4", "passif-accompli", "3ms", "أُقِيمَ"],
    ["قوم-4", "passif-inaccompli", "3ms", "يُقَامُ"],
    ["خير-8", "accompli", "3ms", "اِخْتَارَ"],
    ["خير-8", "accompli", "1s", "اِخْتَرْتُ"],
    ["خير-8", "passif-accompli", "3ms", "اُخْتِيرَ"],
    ["زيد-8", "inaccompli", "3ms", "يَزْدَادُ"],
    ["طوع-10", "inaccompli", "3ms", "يَسْتَطِيعُ"],
    ["طوع-10", "apocope", "3ms", "يَسْتَطِعْ"],
    ["سمو-2", "inaccompli", "3ms", "يُسَمِّي"],
    ["سمو-2", "passif-accompli", "3ms", "سُمِّيَ"],
    ["ندو-3", "passif-accompli", "3ms", "نُودِيَ"],
    ["عطو-4", "accompli", "1s", "أَعْطَيْتُ"],
    ["عطو-4", "inaccompli", "3mp", "يُعْطُونَ"],
    ["عطو-4", "imperatif", "2ms", "أَعْطِ"],
    ["عطو-4", "passif-inaccompli", "3ms", "يُعْطَى"],
    ["مني-5", "inaccompli", "3ms", "يَتَمَنَّى"],
    ["مني-5", "imperatif", "2ms", "تَمَنَّ"],
    ["نهي-8", "inaccompli", "3ms", "يَنْتَهِي"],
    ["شري-8", "passif-inaccompli", "3ms", "يُشْتَرَى"],
    ["حبب-4", "accompli", "3ms", "أَحَبَّ"],
    ["حبب-4", "accompli", "1s", "أَحْبَبْتُ"],
    ["حبب-4", "inaccompli", "3ms", "يُحِبُّ"],
    ["حبب-4", "inaccompli", "3fp", "يُحْبِبْنَ"],
    ["حبب-4", "imperatif", "2ms", "أَحِبَّ"],
    ["مرر-10", "accompli", "1s", "اِسْتَمْرَرْتُ"],
    ["مرر-10", "inaccompli", "3ms", "يَسْتَمِرُّ"],
    ["همم-8", "accompli", "3ms", "اِهْتَمَّ"],
    ["وصل-8", "accompli", "3ms", "اِتَّصَلَ"],
    ["وصل-8", "inaccompli", "3ms", "يَتَّصِلُ"],
    ["أخذ-8", "accompli", "3ms", "اِتَّخَذَ"],
    ["وصل-4", "inaccompli", "3ms", "يُوصِلُ"],
    ["وقي-8", "accompli", "1s", "اِتَّقَيْتُ"],
    ["وقي-8", "inaccompli", "3ms", "يَتَّقِي"],
    ["وقي-8", "apocope", "3ms", "يَتَّقِ"],
    ["وقي-8", "imperatif", "2ms", "اِتَّقِ"],
    ["وقي-8", "imperatif", "2mp", "اِتَّقُوا"],
    ["حيي-1", "accompli", "1s", "حَيِيتُ"],
    ["حيي-1", "inaccompli", "3ms", "يَحْيَا"],
    ["حيي-1", "apocope", "3ms", "يَحْيَ"],
    ["ضلل-1", "accompli", "1s", "ضَلَلْتُ"],
    ["ضلل-1", "inaccompli", "3ms", "يَضِلُّ"],
    ["ضلل-1", "apocope", "3ms", "يَضِلَّ"],
    ["موت-1", "accompli", "1s", "مُتُّ"],
    ["موت-1", "inaccompli", "3ms", "يَمُوتُ"],
    ["هدي-1", "accompli", "1s", "هَدَيْتُ"],
    ["هدي-1", "inaccompli", "3mp", "يَهْدُونَ"],
    ["هدي-1", "apocope", "3ms", "يَهْدِ"],
    ["هدي-1", "imperatif", "2ms", "اِهْدِ"],
    ["ولي-5", "accompli", "3mp", "تَوَلَّوْا"],
    ["ولي-5", "inaccompli", "3mp", "يَتَوَلَّوْنَ"],
    ["ولي-5", "apocope", "2mp", "تَتَوَلَّوْا"],
    ["نزل-4", "passif-accompli", "3ms", "أُنْزِلَ"],
    ["نزل-4", "inaccompli", "3ms", "يُنْزِلُ"],
    ["خرج-4", "passif-accompli", "3ms", "أُخْرِجَ"],
    ["شرك-4", "passif-accompli", "3ms", "أُشْرِكَ"],
    ["حمر-9", "accompli", "3ms", "اِحْمَرَّ"],
    ["حمر-9", "accompli", "1s", "اِحْمَرَرْتُ"],
    ["حمر-9", "inaccompli", "3ms", "يَحْمَرُّ"],
    ["سود-9", "accompli", "3ms", "اِسْوَدَّ"],
    ["بيض-9", "accompli", "3ms", "اِبْيَضَّ"],
    ["بيض-9", "inaccompli", "3ms", "يَبْيَضُّ"],
  ];
  for (const [id, t, p, attendu] of attendus) assert.equal(f(id, t, p), attendu.normalize("NFC"), `${id} ${t} ${p}`);
  assert.equal(new Set(VERBES.map(idVerbe)).size, VERBES.length, "deux verbes ont le même identifiant");
  assert.equal(apocopeSepare(v("حبب-4")), "يُحْبِبْ".normalize("NFC"));
  assert.equal(apocopeSepare(v("مدد-1")), "يَمْدُدْ".normalize("NFC"));
  // Chaque forme de chaque verbe est entièrement vocalisée.
  let n = 0;
  for (const x of VERBES)
    for (const t of tempsDe(x))
      for (const p of PERSONNES) {
        if (t === "imperatif" && !["2ms", "2fs", "2mp", "2fp", "2d"].includes(p.id)) continue;
        const m = conjuguer(x, t, p.id);
        assert.deepEqual(motsMalVocalises(ecrite(m)), [], `${idVerbe(x)} ${t} ${p.id} : ${ecrite(m)}`);
        n++;
      }
  ok(`conjugueur : ${VERBES.length} verbes, ${n} formes vocalisées, les formes faibles justes`);
}

/* ---------- Ce que lit la voix : l'arabe littéraire écrit, lettre pour lettre ---------- */
{
  const cas: [string, "complet" | "pause" | "phrase", string][] = [
    // Le tanwīn s'entend : « waladin », pas « waladen » ni « walad ».
    ["وَلَدٍ", "complet", "وَلَدِنْ"],
    ["كِتَابٌ", "complet", "كِتَابُنْ"],
    ["كِتَابًا", "complet", "كِتَابَنْ"],
    ["هُدًى", "complet", "هُدَنْ"],
    ["مَدْرَسَةً", "complet", "مَدْرَسَةَنْ"],
    // Le mot cité seul, comme le donne sa translittération : sans voyelle de cas, la tāʾ marbūṭa sans « h »,
    // le tanwīn « an » gardé (شُكْرًا « shukran »), la fatha d'un verbe gardée, pas celle d'un mot à article.
    ["وَلَدٌ", "pause", "وَلَدْ"],
    ["كِتَابًا", "pause", "كِتَابَنْ"],
    ["شُكْرًا", "pause", "شُكْرَنْ"],
    ["عَادَةً", "pause", "عَادَةَنْ"],
    ["مَدْرَسَةٌ", "pause", "مَدْرَسَة"],
    ["قَافٌ", "pause", "قَافْ"],
    ["كَتَبَ", "pause", "كَتَبَ"],
    ["أَيْنَ", "pause", "أَيْنَ"],
    ["الْآنَ", "pause", "الْآنْ"],
    ["الْيَوْمَ", "pause", "الْيَوْمْ"],
    ["وَالْآنَ", "pause", "وَالْآنْ"],
    ["الْتَفَتَ", "pause", "اِلْتَفَتَ"],
    ["عَرَبِيٌّ", "pause", "عَرَبِي"],
    ["عَرَبِيًّا", "pause", "عَرَبِيَّنْ"],
    // La phrase : en entier, le dernier mot à la pause (« an » devient « ā » devant le point) ; une expression
    // sans point finit comme un mot cité.
    ["ذَهَبَ الْوَلَدُ إِلَى الْمَدْرَسَةِ.", "phrase", "ذَهَبَ الْوَلَدُ إِلَى الْمَدْرَسَة."],
    ["هٰذَا كِتَابٌ جَمِيلٌ.", "phrase", "هَاذَا كِتَابُنْ جَمِيلْ."],
    ["رَأَيْتُ كِتَابًا.", "phrase", "رَأَيْتُ كِتَابَا."],
    ["أَنَا فِي الْبَيْتِ الْآنَ.", "phrase", "أَنَا فِي الْبَيْتِ الْآنْ."],
    ["هَلْ هِيَ مَدْرَسَةٌ؟", "phrase", "هَلْ هِيَ مَدْرَسَة؟"],
    ["شُكْرًا جَزِيلًا", "phrase", "شُكْرَنْ جَزِيلَنْ"],
    // Une lettre seule se dit avec sa voyelle, sans « h » ajouté : قَ « qa », رِ « ri » ; sans voyelle ou
    // doublée, après une hamza : بْ « ab », بَّ « abba ».
    ["قَ", "complet", "قَ"],
    ["قِ", "pause", "قِ"],
    ["رُ", "phrase", "رُ"],
    ["بْ", "complet", "أَبْ"],
    ["بَّ", "complet", "أَبَّ"],
    ["بَ تَ ثَ", "complet", "بَ تَ ثَ"],
  ];
  for (const [texte, facon, attendu] of cas) assert.equal(versLaVoix(texte, facon).normalize("NFC"), attendu.normalize("NFC"), `${facon} : ${texte}`);
  ok("voix : le tanwīn et la kasra se disent en toutes lettres ; le mot cité seul se dit comme sa translittération ; une lettre seule se dit avec sa voyelle, sans « h »");

  // Quand la translittération est montrée, la voix dit exactement ce qu'elle montre.
  const guides: [string, string, string][] = [
    ["كِتَابٌ", "kitābun", "كِتَابُنْ"],
    ["كِتَابٌ", "kitāb", "كِتَابْ"],
    ["زَمَنٌ", "zaman", "زَمَنْ"],
    ["زَمَنٌ", "zamanun", "زَمَنُنْ"],
    ["شُكْرًا", "shukran", "شُكْرَنْ"],
    ["هُدًى", "hudā", "هُدَى"],
    ["خِلْسَةً", "khilsa", "خِلْسَة"],
    ["غَالٍ", "ghālī", "غَالِي"],
    ["مُغَنٍّ", "mughannī", "مُغَنِّي"],
    ["مُنْتَهٍ", "muntah", "مُنْتَهْ"],
    ["كَتَبَ", "kataba", "كَتَبَ"],
    ["أَجْمَعُونَ", "ajmaʿūn", "أَجْمَعُونْ"],
    ["الْآنَ", "al-ān", "الْآنْ"],
    ["ثَمَّةَ", "thamma", "ثَمَّة"],
    ["هٰذِهِ", "hādhihi", "هَاذِهِ"],
    ["مَدْرَسَةٌ", "madrasa", "مَدْرَسَة"],
    ["شُكْرًا جَزِيلًا", "shukran jazīlan", "شُكْرَنْ جَزِيلَنْ"],
  ];
  for (const [texte, tr, attendu] of guides) assert.equal(texteArabeDit(texte, { translit: tr }).normalize("NFC"), attendu.normalize("NFC"), `${texte} « ${tr} »`);
  // Et tout le vocabulaire : chaque mot seul sonne comme sa translittération (aux graphies près que les voix
  // connaissent : أُولٰئِكَ, مِائَةٌ, l'alif de liaison après بِ).
  const entendu = (dit: string) => dit.split(/\s+/).map((m) => translitMot(m.replace(/[^\u0621-\u0652\u0670]/g, ""))).join(" ");
  const simple = (s: string) => s.toLowerCase().normalize("NFC").replace(/[«»"!?.,:;()’'ʾ-]/g, "").replace(/ah\b/g, "a").replace(/\s+/g, " ").trim();
  const connus = /^(?:بِا|أُولُ|أُولٰ|مِائَ|بِالْمِائَ|تَاللّٰ|بِالِا|الِا|دِلْتَا|سَافَانَا|مَانْتَرَا|نُمُوٌّ)/;
  const ecarts = TOUTES_LES_ENTREES_AR.filter((e) => e.en.split(/\s+/).length === 1 && !connus.test(e.en) && simple(entendu(texteArabeDit(e.en, { translit: e.api }))) !== simple(e.api ?? ""));
  assert.deepEqual(ecarts.map((e) => `${e.en} « ${e.api} »`), [], "mots seuls dont la voix ne suit pas la translittération");
  ok("voix guidée : un mot montré avec sa translittération se dit comme elle (kitābun, kitāb, ghālī, al-ān) ; tout le vocabulaire");

  // Les symboles de la translittération : chaque caractère des translittérations de l'application est
  // expliqué par le guide (le décodeur n'en laisse aucun d'inconnu), et chaque exemple du guide se dit
  // comme il s'écrit.
  {
    const ecrites: string[] = [];
    for (const e of TOUTES_LES_ENTREES_AR) if (e.api) ecrites.push(e.api);
    for (const l of LETTRES) {
      ecrites.push(l.translit, l.nomLatin, ...(l.nomComplet ? [l.nomComplet.latin] : []), ...l.exemples.map((x) => x.translit));
    }
    for (const sg of SIGNES) ecrites.push(...sg.exemples.map((x) => x.translit));
    for (const pa of PAIRES) ecrites.push(...pa.mots.map((x) => x.translit));
    const banqueTajwid = JSON.parse(readFileSync("src/lib/langues/arabe/tajwid/banque.json", "utf8")) as { exemples: { p: string }[] };
    ecrites.push(...banqueTajwid.exemples.map((x) => x.p));
    const inconnus = new Map<string, string>();
    for (const t of ecrites) for (const j of decoder(t)) if (j.sorte === "inconnu" && !inconnus.has(j.t)) inconnus.set(j.t, t);
    assert.deepEqual([...inconnus].map(([c, t]) => `${c} dans « ${t} »`), [], "des symboles que le guide n'explique pas");
    // La notation à la française de « Prononcer juste » : ou, ch, dj, expliqués dans leur famille.
    const francais = FAMILLES_SYMBOLES.find((f) => f.id === "francais")!.symboles.map((x) => x.s);
    assert.deepEqual(francais, ["ou", "ch", "dj"]);
    for (const p of Object.values(BIEN_PRONONCER))
      for (const v of Object.values(p.voyelles ?? {})) {
        const indice = v.match(/« ([^»]+) »/)?.[1] ?? "";
        assert.match(indice, /^(?:[ʾʿ]|th|dh|kh|gh|ch|dj|[bdfhklmnqrstwyzḥṣḍṭẓ])(?:a|i|ou)$/u, `indice de « Prononcer juste » : ${indice}`);
      }
    // Chaque exemple du guide sonne comme sa translittération.
    const entendu = (dit: string) => dit.split(/\s+/).map((m) => translitMot(m.replace(/[^\u0621-\u0652\u0670]/g, ""))).join(" ");
    const simple = (s: string) => s.toLowerCase().normalize("NFC").replace(/[«»"!?.,:;()’'ʾ-]/g, "").replace(/ah\b/g, "a").replace(/\s+/g, " ").trim();
    for (const f of FAMILLES_SYMBOLES)
      for (const sy of f.symboles)
        if (sy.ex && f.id !== "francais") {
          const dit = texteArabeDit(sy.ex.ar, { translit: sy.ex.tr });
          const attendu = sy.ex.tr === "kitābun" ? "kitābun" : sy.ex.tr;
          if (["fī l-bayt", "al-ḥamdu lillāh", "sāḥat al-madrasa", "Allāh", "ash-shams", "al-qamar"].includes(sy.ex.tr)) continue;
          assert.equal(simple(entendu(dit)), simple(attendu), `exemple du guide : ${sy.ex.ar} « ${sy.ex.tr} »`);
        }
    // Le décodeur : les digrammes, la chadda, l'article, les autres notations.
    const vu = (t: string) => decoder(t).filter((j) => j.sorte !== "espace").map((j) => j.t);
    assert.deepEqual(vu("ash-shams"), ["a", "sh", "-", "sh", "a", "m", "s"]);
    assert.deepEqual(vu("al-Muddaththir"), ["a", "l", "-", "M", "u", "dd", "a", "thth", "i", "r"]);
    assert.deepEqual(vu("hud-hud"), ["h", "u", "d", "-", "h", "u", "d"]);
    assert.deepEqual(vu("yawm sayyid"), ["y", "aw", "m", "s", "a", "yy", "i", "d"]);
    assert.deepEqual(vu("Al-Fâtiha mar7aba 3'ayn"), ["A", "l", "-", "F", "â", "t", "i", "h", "a", "m", "a", "r", "7", "a", "b", "a", "3'", "ay", "n"]);
    assert.match(decoder("fī l-bayt").find((j) => j.t === "-")!.note, /sans son alif/);
    assert.match(decoder("ash-shams").find((j) => j.t === "-")!.note, /solaire/);
    assert.match(decoder("is-hāl").find((j) => j.t === "-")!.note, /« s » puis « h »/);
    ok(`symboles : ${ecrites.length} translittérations, chaque caractère expliqué par le guide ; le décodeur et les exemples`);
  }

  // L'écriture que les voix savent lire : le petit alif écrit en toutes lettres, le nom d'Allah dans sa
  // graphie courante, les signes du muṣḥaf ramenés à ce qui se prononce, l'alif de liaison muet au milieu.
  const usuels: [string, string][] = [
    ["هٰذَا", "هَاذَا"],
    ["الرَّحْمٰنُ", "الرَّحْمَانُ"],
    ["ذٰلِكَ", "ذَالِكَ"],
    ["لٰكِنْ", "لَاكِنْ"],
    ["عَلَىٰ", "عَلَى"],
    ["اللّٰهُ", "اللَّهُ"],
    ["لِلّٰهِ", "لِلَّهِ"],
    ["بِاللّٰهِ", "بِاللَّهِ"],
    ["اللّٰهُمَّ", "اللَّهُمَّ"],
    ["اللَّهَبُ", "اللَّهَبُ"],
    ["ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ", "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ"],
    ["ٱهْدِنَا ٱلصِّرَٰطَ", "اِهْدِنَا الصِّرَاطَ"],
    ["ٱدْخُلُوا", "اُدْخُلُوا"],
    ["وَأَقِيمُوا۟ ٱلصَّلَوٰةَ", "وَأَقِيمُوا الصَّلَاةَ"],
    ["مِنۢ بَعْدِ", "مِمْ بَعْدِ"],
    ["سَمِيعٌۢ بَصِيرٌ", "سَمِيعُمْ بَصِيرٌ"],
    ["بِهِۦ", "بِهِي"],
    ["ٱلْـَٰٔنَ", "الْأَانَ"],
    ["أَنَا۠", "أَنَا"],
    ["مَا اِسْمُكَ؟ اِسْمِي سَعِيدٌ.", "مَا اسْمُكَ؟ اِسْمِي سَعِيدٌ."],
    ["الْشَّمْسُ", "الشَّمْسُ"],
    ["الْتَفَتَ", "اِلْتَفَتَ"],
    ["اسْتَمَعَ", "اِسْتَمَعَ"],
    ["اكْتُبْ", "اُكْتُبْ"],
    ["الْقَمَرُ", "الْقَمَرُ"],
    ["التَّاجِرُ", "التَّاجِرُ"],
    ["ثُمَّ الْتَفَتَ", "ثُمَّ الْتَفَتَ"],
    ["قُلْ هُوَ اللَّهُ أَحَدٌ", "قُلْ هُوَ اللَّهُ أَحَدٌ"],
    ["(كُلْ، خُذْ، مُرْ)", "(كُلْ، خُذْ، مُرْ)"],
    ["أَلْ", "أَلْ"],
    ["بِاِرْتِيَاحٍ", "بِارْتِيَاحٍ"],
    ["فَاُنْظُرْ إِلَيْهَا", "فَانْظُرْ إِلَيْهَا"],
    ["وَاحِدٌ", "وَاحِدٌ"],
    ["اسْمُكَ جَمِيلٌ", "اِسْمُكَ جَمِيلٌ"],
    ["ابْنُ الْجِيرَانِ", "اِبْنُ الْجِيرَانِ"],
    ["امْرُؤٌ", "اِمْرُؤٌ"],
  ];
  for (const [texte, attendu] of usuels) assert.equal(ecritureUsuelle(texte).normalize("NFC"), attendu.normalize("NFC"), texte);
  // Le nūn du tanwīn enchaîne sur l'alif de liaison avec une kasra ; la pause coupe l'enchaînement.
  for (const [texte, attendu] of [
    ["طَبَقَةٌ اجْتِمَاعِيَّةٌ", "طَبَقَةُنِ اجْتِمَاعِيَّةُنْ"],
    ["رَأَيْتُ رَجُلًا اسْمُهُ زَيْدٌ.", "رَأَيْتُ رَجُلَنِ اسْمُهُ زَيْدُنْ."],
    ["كِتَابٌ. الْبَيْتُ", "كِتَابُنْ. الْبَيْتُ"],
  ]) assert.equal(versLaVoix(texte, "complet").normalize("NFC"), attendu.normalize("NFC"), texte);
  // L'écriture de l'alif de liaison, comme la voix le dit : nu au milieu de la phrase et après un proclitique ;
  // en tête, le verbe en لْتَـ prend sa kasra pour ne pas passer pour l'article.
  for (const [texte, attendu] of [
    ["مَا اِسْمُكَ؟ اِسْمِي سَعِيدٌ.", "مَا اسْمُكَ؟ اِسْمِي سَعِيدٌ."],
    ["تَلَقَّيْتُ اِتِّصَالًا مِنْ صَدِيقِي.", "تَلَقَّيْتُ اتِّصَالًا مِنْ صَدِيقِي."],
    ["تَنَفَّسْتُ بِاِرْتِيَاحٍ.", "تَنَفَّسْتُ بِارْتِيَاحٍ."],
    ["الْتَقَطَ الْمُصَوِّرُ صُورَةً.", "اِلْتَقَطَ الْمُصَوِّرُ صُورَةً."],
    ["ثُمَّ الْتَفَتَ إِلَيْهِ.", "ثُمَّ الْتَفَتَ إِلَيْهِ."],
    ["هِيَ، اِبْنَتِي", "هِيَ، اِبْنَتِي"],
    ["الشَّمْسُ كَبِيرَةٌ وَاللَّيْلُ طَوِيلٌ.", "الشَّمْسُ كَبِيرَةٌ وَاللَّيْلُ طَوِيلٌ."],
    ["Le mot اِسْمٌ veut dire « nom ».", "Le mot اِسْمٌ veut dire « nom »."],
  ]) assert.equal(alifsDeLiaison(texte).normalize("NFC"), attendu.normalize("NFC"), texte);
  // La chadda avant la voyelle, dans l'ordre où l'on tape l'arabe.
  assert.equal(versLaVoix("رَبِّ", "complet"), "ر\u064Eب\u0651\u0650");
  ok("voix : le petit alif, le nom d'Allah, les signes du muṣḥaf, l'alif de liaison et l'article ramenés à ce qui se prononce ; la chadda avant la voyelle ; le tanwīn enchaîne sur l'alif de liaison ; l'alif de liaison écrit comme il se dit");
}

/* ---------- Dictées et histoires ---------- */
{
  for (const niveau of ["A1", "A2", "B1", "B2", "C1", "C2"]) {
    const l = JSON.parse(readFileSync(`donnees/langues/arabe/dictees/${niveau}.json`, "utf8")) as { phrases: [string, string][] }[];
    assert.equal(l.length, 20, niveau);
    for (const d of l) for (const [ar] of d.phrases) assert.deepEqual(motsMalVocalises(ar.replace(/[.؟!،]/g, " ")), [], ar);
  }
  ok("dictées : 120 dictées arabes vocalisées, 20 par niveau");
  for (const niveau of ["A1", "A2", "B1", "B2", "C1", "C2"]) {
    const l = JSON.parse(readFileSync(`donnees/langues/arabe/dictees/longues/${niveau}.json`, "utf8")) as { phrases: [string, string][] }[];
    assert.equal(l.length, 10, `longues ${niveau}`);
    for (const d of l) {
      assert.equal(d.phrases.length, 15);
      for (const [ar] of d.phrases) assert.deepEqual(motsMalVocalises(ar.replace(/[.؟!،]/g, " ")), [], ar);
    }
  }
  ok("dictées longues : 60 textes arabes de 15 phrases, 10 par niveau");
  assert.ok(HISTOIRES_AR.length >= 22, `${HISTOIRES_AR.length} histoires`);
  assert.ok(HISTOIRES_AR.filter((h) => h.longue).length >= 12, "histoires longues");
  assert.equal(histoiresDe("ar"), HISTOIRES_AR);
  assert.equal(histoiresDe("en"), HISTOIRES);
  for (const h of HISTOIRES_AR) {
    assert.ok(h.id.startsWith("ar-"));
    assert.equal(ficheHistoire(h.id), h);
    const chemin = `donnees/langues/arabe/histoires/${h.id}.json`;
    assert.ok(existsSync(chemin), chemin);
    const texte = JSON.parse(readFileSync(chemin, "utf8")) as { gloses: unknown[]; pages: { p: [string, string, (number | null)[]][][] }[] };
    for (const page of texte.pages)
      for (const para of page.p)
        for (const [ar, , g] of para) {
          assert.equal(g.length, ar.split(/\s+/).filter(Boolean).length, `gloses : ${ar}`);
          for (const k of g) assert.ok(k === null || (k >= 0 && k < texte.gloses.length));
        }
  }
  ok(`histoires : ${HISTOIRES_AR.length} histoires arabes, chaque mot glosé`);
}

/* ---------- Alphabet ---------- */
{
  assert.equal(LETTRES.length, 29);
  for (const l of LETTRES) {
    assert.ok(GESTES[l.id], `geste : ${l.id}`);
    assert.equal(l.exemples.length, 3);
    const f = formes(l);
    assert.ok(f.isolee && f.debut && f.milieu && f.fin);
    assert.ok(carteLettre(l.id).startsWith("ar:"));
  }
  const dansParcours = new Set(PARCOURS_ALPHABET.flatMap((e) => e.lettres));
  assert.equal(dansParcours.size, 29, "le parcours couvre toutes les lettres");
  assert.ok(SIGNES.length >= 12 && PAIRES.length >= 10);
  ok("alphabet : 29 lettres, chacune avec son geste, ses formes et ses mots ; le parcours les couvre toutes");
  // Prononcer juste : chaque lettre a son poids, son son seul (أَقْ), ses voyelles, ses erreurs et une astuce.
  const { BIEN_PRONONCER } = await import("../src/lib/langues/arabe/prononcer");
  for (const l of LETTRES) {
    const p = BIEN_PRONONCER[l.id];
    assert.ok(p && p.erreurs.length >= 2 && p.astuce.length > 20, `prononcer : ${l.id}`);
    if (l.id !== "alif") assert.ok(p.voyelles, `voyelles : ${l.id}`);
    if (l.id !== "alif" && l.id !== "hamza") assert.equal(p.sonSeul, `أَ${l.lettre}ْ`.normalize("NFC"), `son seul : ${l.id}`);
    const lourde = l.sifat.includes("istila");
    if (p.poids !== "variable") assert.equal(p.poids, lourde ? "lourde" : "legere", `poids : ${l.id}`);
  }
  ok("prononcer juste : 29 lettres, leur son seul, leurs voyelles, les erreurs à éviter et une astuce");
  // Toutes les syllabes : 28 lignes (la hamza d'abord), lues juste, et jugées par le serveur.
  const { grille, TOUTES_LES_SYLLABES } = await import("../src/lib/langues/arabe/syllabes");
  const { evaluerArabe: juge } = await import("../src/lib/langues/arabe/juger");
  const { translitterer: lu } = await import("../src/lib/langues/arabe/lecture");
  assert.equal(grille("breves").length, 28);
  assert.deepEqual(grille("breves").find((l) => l.id === "qaf")!.cellules.map((c) => c.tr), ["qa", "qi", "qu"]);
  assert.deepEqual(grille("longues").find((l) => l.id === "ya")!.cellules.map((c) => c.tr), ["yā", "yī", "yū"]);
  assert.deepEqual(grille("tanwin").find((l) => l.id === "ra")!.cellules.map((c) => c.tr), ["ran", "rin", "run"]);
  assert.deepEqual(grille("seul").find((l) => l.id === "ra")!.cellules.map((c) => c.ar), ["أَرْ".normalize("NFC")]);
  for (const x of TOUTES_LES_SYLLABES) assert.ok(lu(x).length > 0, x);
  assert.equal(juge({ mot: "ar:lecture:syllabes:قَ".normalize("NFC"), exercice: "lecture", reponse: "قَ".normalize("NFC") })?.resultat, "juste");
  assert.equal(juge({ mot: "ar:lecture:syllabes:قَ".normalize("NFC"), exercice: "lecture", reponse: "كَ".normalize("NFC") })?.resultat, "faux");
  assert.equal(juge({ mot: "ar:lecture:syllabes:كِتَابٌ".normalize("NFC"), exercice: "lecture", reponse: "x" }), null);
  ok(`syllabes : ${TOUTES_LES_SYLLABES.size} syllabes en quatre grilles, jugées par le serveur`);
}

/* ---------- Dictionnaire personnel ---------- */
{
  assert.ok(idMot("الْكِتَابُ").startsWith("ar:perso:"));
  assert.equal(idMot("الْكِتَابُ"), idMot("الكتاب"));
  assert.equal(idMot("Book"), "perso:book");
  assert.equal(formeArabe("«الْبَيْتِ»،"), "البيت");
  ok("dictionnaire : les mots arabes se rangent dans le dictionnaire de l'arabe");
}

/* ---------- Apprendre à lire ---------- */
{
  const { ETAPES_LECTURE, estEtapeSeul, etapeSeul, expliquerMot, motsParLongueur, NIVEAUX_SEUL, nombreDeLettres, syllabesPhrase, translitterer } = await import("../src/lib/langues/arabe/lecture");
  const { evaluerArabe } = await import("../src/lib/langues/arabe/juger");
  const ids = ETAPES_LECTURE.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length, "des étapes uniques");
  assert.ok(ETAPES_LECTURE.length >= 29);
  for (const id of ["lettres-soeurs", "courte-longue", "article-regles", "fins-de-mots", "mots-longs"]) assert.ok(ids.includes(id), `étape ${id}`);
  // L'article collé à une particule : l'alif se tait, le lām s'efface devant une solaire.
  const lectures: [string, string][] = [
    ["وَالشَّمْسُ", "wash-shamsu"],
    ["وَالْقَمَرُ", "wal-qamaru"],
    ["بِالْقَلَمِ", "bil-qalami"],
    ["لِلْبَيْتِ", "lil-bayti"],
    ["لِلنَّاسِ", "lin-nāsi"],
    ["وَبِالْقَلَمِ", "wabil-qalami"],
    ["الشَّمْسُ", "ash-shamsu"],
    ["فِي الْبَيْتِ", "fī l-bayti"],
    ["وَالِدٌ", "wālidun"],
    ["كَالْسِيُومٌ", "kālsiyūmun"],
  ];
  for (const [ar, lu] of lectures) assert.equal(translitterer(ar), lu, ar);
  // Chaque étape a des éléments à lire, que le serveur sait juger, et que les syllabes reconstituent.
  const LISIBLE = /^[\u0621-\u063A\u0641-\u0652\u0670\u0671 .،؟!]{1,120}$/;
  let graine = 5;
  const h = () => ((graine = (graine * 48271) % 2147483647) / 2147483647);
  for (const e of ETAPES_LECTURE) {
    const items = e.items(TOUTES_LES_ENTREES_AR, h);
    assert.ok(items.length >= 8, `${e.id} : des éléments à lire`);
    for (const x of items) {
      assert.ok(LISIBLE.test(x.normalize("NFC")), `${e.id} : ${x} lisible par le serveur`);
      const recolle = syllabesPhrase(x).map((m) => m.syllabes.map((s) => s.ar).join("")).join(" ").normalize("NFC");
      assert.equal(recolle, x.normalize("NFC").replace(/[.،؟!]/g, "").replace(/\s+/g, " ").trim(), `${e.id} : syllabes de ${x}`);
    }
    for (const b of e.blocs) for (const x of b.exemples ?? []) assert.ok(translitterer(x).length > 0, `${e.id} : ${x}`);
  }
  // « Lis tout seul » : dix vrais mots du bon nombre de lettres, chacun expliqué.
  for (const n of NIVEAUX_SEUL) {
    const mots = motsParLongueur(TOUTES_LES_ENTREES_AR, n, h, 10);
    assert.equal(mots.length, 10, `niveau ${n}`);
    for (const m of mots) {
      const l = nombreDeLettres(m.en);
      assert.ok(n >= 5 ? l >= 5 : l === n, `${m.en} : ${l} lettres (niveau ${n})`);
      assert.ok(expliquerMot(m.en).length >= 1);
      const jugee = evaluerArabe({ mot: `ar:lecture:${etapeSeul(n)}:${m.en.normalize("NFC")}`, exercice: "lecture", resultat: "juste" });
      assert.equal(jugee?.resultat, "juste", `${m.en} jugé par le serveur`);
    }
  }
  assert.ok(estEtapeSeul("seul-2") && estEtapeSeul("seul-5") && !estEtapeSeul("seul-9") && !estEtapeSeul("seul"));
  assert.equal(evaluerArabe({ mot: "ar:lecture:seul-9:قَلَمٌ", exercice: "lecture", resultat: "juste" }), null);
  assert.equal(evaluerArabe({ mot: "ar:lecture:article-regles:وَالشَّمْسُ", exercice: "lecture", reponse: "wash-shamsu" })?.resultat, "juste");
  assert.equal(evaluerArabe({ mot: "ar:lecture:article-regles:وَالشَّمْسُ", exercice: "lecture", reponse: "wal-shamsu" })?.resultat, "faux");
  const { autresFins } = await import("../src/lib/langues/arabe/lecture");
  assert.deepEqual(autresFins("كِتَابٌ"), ["كِتَابٍ", "كِتَابًا"].map((x) => x.normalize("NFC")));
  assert.deepEqual(autresFins("الْكِتَابُ"), ["الْكِتَابِ", "الْكِتَابَ"].map((x) => x.normalize("NFC")));
  assert.deepEqual(autresFins("مَدْرَسَةٌ"), ["مَدْرَسَةٍ", "مَدْرَسَةً"].map((x) => x.normalize("NFC")));
  assert.deepEqual(autresFins("كِتَابًا"), ["كِتَابٌ", "كِتَابٍ"].map((x) => x.normalize("NFC")));
  assert.deepEqual(autresFins("حُبٌّ"), ["حُبٍّ", "حُبًّا"].map((x) => x.normalize("NFC")));
  assert.deepEqual(autresFins("عَلَى"), []);
  // L'alif d'appui et la hamza finale.
  assert.ok(autresFins("سَمَاءٌ").includes("سَمَاءً".normalize("NFC")));
  assert.ok(autresFins("جُزْءٌ").includes("جُزْءًا".normalize("NFC")));
  assert.ok(autresFins("شَيْءٌ").includes("شَيْئًا".normalize("NFC")));
  assert.ok(autresFins("مَبْدَأٌ").includes("مَبْدَأً".normalize("NFC")));
  assert.ok(autresFins("شَاطِئٌ").includes("شَاطِئًا".normalize("NFC")));
  assert.ok(expliquerMot("هُدًى").some((x) => x.includes("ne se prononce pas")), "le ى après un tanwīn se tait");
  const soleil = expliquerMot("الشَّمْسُ");
  assert.ok(soleil.some((x) => x.includes("solaire")) && !soleil.some((x) => x.includes("chadda")), "l'article solaire explique sa chadda");
  assert.ok(expliquerMot("بَيْتٌ").every((x) => !x.includes("soukoun")), "la diphtongue explique son soukoun");
  // Les étapes ajoutées sont à leur place dans le parcours.
  const apres = (id: string, avant: string) => assert.equal(ids.indexOf(id), ids.indexOf(avant) + 1, `${id} juste après ${avant}`);
  apres("passif", "chadda");
  apres("article-lettres", "article-regles");
  apres("hamza-supports", "hamza");
  apres("noms-allah", "lam-alif");
  apres("mushaf", "sans-voyelles");
  apres("fatiha", "mushaf");
  // La lecture de nouveaux cas : l'alif de liaison ٱ, le petit alif après une fatha, le lām doublé, les petits signes du muṣḥaf.
  const lecturesMushaf: [string, string][] = [
    ["بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", "bismi l-lāhi r-raḥmāni r-raḥīmi"],
    ["ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ", "al-ḥamdu lillāhi rabbi l-ʿālamīna"],
    ["مَٰلِكِ يَوْمِ ٱلدِّينِ", "māliki yawmi d-dīni"],
    ["ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ", "ihdinā ṣ-ṣirāṭa l-mustaqīma"],
    ["صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ", "ṣirāṭa l-ladhīna anʿamta ʿalayhim ghayri l-maghḍūbi ʿalayhim walā ḍ-ḍāllīna"],
    ["وَإِنَّهُۥ عَلَىٰ ذَٰلِكَ لَشَهِيدٌ", "waʾinnahū ʿalā dhālika lashahīdun"],
    ["لِتُؤْمِنُوا۟ بِٱللَّهِ", "lituʾminū bil-lāhi"],
    ["وَٱلسَّمَآءِ ذَاتِ ٱلْبُرُوجِ", "was-samāʾi dhāti l-burūji"],
    ["ٱلَّذِى خَلَقَ", "al-ladhī khalaqa"],
    ["الَّذِينَ", "al-ladhīna"],
    ["مُؤْمِنٌ", "muʾminun"],
    ["بِئْرٌ", "biʾrun"],
    ["كُتِبَ", "kutiba"],
    ["قِيلَ", "qīla"],
    ["يُكْتَبُ", "yuktabu"],
  ];
  for (const [ar, lu] of lecturesMushaf) assert.equal(translitterer(ar), lu, ar);
  // À la pause, la tāʾ marbūṭa se dit « -ah », même avec le tanwīn « an » ; les autres tanwīn « an » font « ā ».
  assert.equal(translitterer("مَدْرَسَةٌ", true), "madrasah");
  assert.equal(translitterer("شَجَرَةً", true), "shajarah");
  assert.equal(translitterer("كِتَابًا", true), "kitābā");
  // La Fātiḥa est copiée telle quelle du texte du Coran, un verset par ligne.
  const coran = readFileSync(new URL("../scripts/langues/arabe/tajwid/coran.txt", import.meta.url), "utf8")
    .split("\n")
    .filter((l) => l && !l.startsWith("#"))
    .map((l) => l.split("|") as [string, string, string]);
  const fatiha = coran.filter((l) => l[0] === "1").map((l) => l[2]);
  assert.equal(fatiha.length, 7);
  const { FATIHA } = await import("../src/lib/langues/arabe/lecture");
  assert.deepEqual(FATIHA, fatiha, "la Fātiḥa, verset par verset, comme dans coran.txt");
  const texteCoran = coran.map((l) => l[2]).join("\n").normalize("NFC");
  const fiche = (id: string) => ETAPES_LECTURE.find((e) => e.id === id)!;
  // Chaque extrait coranique des étapes « muṣḥaf » et « Fātiḥa » est un morceau exact du texte du Coran.
  for (const id of ["mushaf", "fatiha"]) {
    for (const b of fiche(id).blocs) for (const x of b.exemples ?? []) assert.ok(texteCoran.includes(x.normalize("NFC")), `${id} : ${x} est dans le Coran`);
    for (const x of fiche(id).items(TOUTES_LES_ENTREES_AR, h)) assert.ok(texteCoran.includes(x.normalize("NFC")), `${id} : ${x} (entraînement) est dans le Coran`);
  }
  assert.deepEqual(fiche("fatiha").blocs.filter((b) => b.exemples).map((b) => b.exemples![0]), FATIHA, "un verset par bloc, dans l'ordre");
  ok(`lecture : ${ETAPES_LECTURE.length} étapes, l'article après une particule, « Lis tout seul » de 2 à 5 lettres et plus`);
}

/* ---------- Tout ce que la voix reçoit est vocalisé en entier ---------- */
{
  // La voix du téléphone lit mal l'arabe sans voyelles : une consonne nue, elle la devine (souvent mal) ;
  // une lettre seule, elle en dit le nom (« bāʾ » pour ب). Chaque texte que l'application peut lui envoyer,
  // passé par le même chemin que parler(), doit lui arriver entièrement vocalisé, en écriture usuelle.
  const { readdirSync } = await import("node:fs");
  const { grille, SORTES_SYLLABES } = await import("../src/lib/langues/arabe/syllabes");
  const { ETAPES_LECTURE } = await import("../src/lib/langues/arabe/lecture");
  const { MOTS } = await import("../src/lib/langues/arabe/jeux-lettres");
  const { personnesDe } = await import("../src/lib/langues/arabe/conjugaison");
  type Options = Parameters<typeof texteArabeDit>[1];
  const textes: { ou: string; t: string; o?: Options }[] = [];
  const dire = (ou: string, t: string | undefined, o?: Options) => {
    if (t && /[ء-ي]/.test(t)) textes.push({ ou, t, o });
  };
  const VOYELLES = ["َ", "ِ", "ُ"];
  for (const e of TOUTES_LES_ENTREES_AR) {
    dire("vocabulaire", e.en, { translit: e.api });
    dire("Lis tout seul", e.en, { lecture: "complet" });
    dire("exemple du vocabulaire", e.exEn);
  }
  for (const l of LETTRES) {
    dire("nom de lettre", l.nom, { lecture: "pause" });
    for (const x of l.exemples) dire("exemple de lettre", x.ar, { translit: x.translit });
    // La lettre et sa voyelle (بَ بِ بُ), comme le disent la bouche, « Prononcer juste » et « Écrire ».
    if (l.id !== "alif" && l.id !== "hamza") for (const v of VOYELLES) dire("lettre et voyelle", l.lettre + v, { lecture: "complet" });
  }
  for (const s of SIGNES) {
    dire("signe", s.dit ?? s.montre, s.dit ? undefined : { lecture: "complet" });
    for (const x of s.exemples) dire("exemple de signe", x.ar, { translit: x.translit });
  }
  for (const p of PAIRES) for (const m of p.mots) dire("paire", m.ar, { translit: m.translit });
  for (const so of SORTES_SYLLABES)
    for (const li of grille(so.id)) {
      dire("ligne de syllabes", li.cellules.map((c) => c.ar).join(" "), { lecture: "complet" });
      for (const c of li.cellules) dire("syllabe", c.ar, { lecture: "complet" });
    }
  for (const p of Object.values(BIEN_PRONONCER)) dire("son seul", p.sonSeul, { lecture: "complet" });
  let graine = 11;
  const h = () => ((graine = (graine * 48271) % 2147483647) / 2147483647);
  for (const e of ETAPES_LECTURE) {
    for (const b of e.blocs) for (const x of b.exemples ?? []) dire("exemple de lecture", x, { lecture: x.includes(" ") ? "phrase" : "complet" });
    for (const x of e.items(TOUTES_LES_ENTREES_AR, h)) dire("à lire", x, { lecture: "complet" });
  }
  for (const m of MOTS) dire("jeu de lettres", m.ar, { lecture: "complet" });
  for (const f of FAMILLES_SYMBOLES) for (const s of f.symboles) if (s.ex) dire("symbole", s.ex.ar, { translit: s.ex.tr });
  for (const v of VERBES)
    for (const t of tempsDe(v))
      for (const p of personnesDe(t)) {
        const f = conjuguer(v, t, p.id);
        dire("conjugueur", `${f.particule ? `${f.particule} ` : ""}${ecrite(f)}`, { lecture: "complet" });
      }
  for (const s of SECTIONS_AR)
    for (const l of s.lecons) {
      // Comme l'écoute du cours : sans les codes de couleur ([r:كَتَبْ][t:تُ] → كَتَبْتُ).
      const c = await chargerCours(s.id, l);
      const sansCouleurs = (p: string) => p.replace(/\[[a-z]:([^\]]*)\]/g, "$1");
      for (const f of c?.forme ?? []) dire("cours", sansCouleurs(f.exemple));
      for (const u of c?.usages ?? []) dire("cours", sansCouleurs(u.en));
      for (const p of c?.pieges ?? []) dire("cours", sansCouleurs(p.juste));
    }
  const dossier = "src/lib/langues/arabe/comprendre/";
  for (const f of readdirSync(`${dossier}textes`).filter((x) => x.startsWith("tx-"))) {
    const d = JSON.parse(readFileSync(`${dossier}textes/${f}`, "utf8")) as { phrases?: { ar: string }[] };
    for (const p of d.phrases ?? []) dire("comprendre", p.ar);
    dire("comprendre, tout le texte", (d.phrases ?? []).map((p) => p.ar).join(" "));
  }
  for (const r of JSON.parse(readFileSync(`${dossier}racines.json`, "utf8")) as { m: [string][] }[]) for (const [ar] of r.m) dire("famille de mots", ar, { lecture: "complet" });
  for (const niveau of ["A1", "A2", "B1", "B2", "C1", "C2"])
    for (const x of JSON.parse(readFileSync(`donnees/langues/arabe/dictees/${niveau}.json`, "utf8")) as { phrases: [string, string][] }[]) for (const [ar] of x.phrases) dire("dictée", ar);
  for (const f of readdirSync("donnees/langues/arabe/histoires"))
    JSON.parse(readFileSync(`donnees/langues/arabe/histoires/${f}`, "utf8"), (_, v) => {
      // Les phrases, les mots touchés et leur forme de base ; pas les sens en français qui citent une lettre.
      if (typeof v === "string" && /[ء-ي]/.test(v) && !/[A-Za-zÀ-ÿ]/.test(v)) dire("histoire", v);
      return v;
    });
  const pont = JSON.parse(readFileSync("src/lib/langues/arabe/coran/pont.json", "utf8")) as { paliers: Record<string, { t: string; f?: string; p: string }[]> };
  for (const id of ["mots", "eclairs", "trains"]) for (const e of pont.paliers[id]) dire("mot du Coran", e.t, { translit: e.f });
  for (const id of ["liaisons", "formules"]) for (const e of pont.paliers[id]) dire("passage du Coran", e.t, { translit: e.p });

  // Ce que la voix reçoit : des lettres de l'arabe usuel, et chacune avec son signe, sauf celles qui
  // n'en prennent pas (l'alif, la ة et la ى finales, le و après ḍamma, le ي après kasra, le lām solaire).
  const VOYELLE = /[ً-ِ]/;
  const SIGNE = /[ً-ْ]/;
  function malDit(dit: string): string[] {
    const p: string[] = [];
    if (/[ـٰٱۖ-ࣰۭ-ࣳ]/.test(dit)) p.push("écriture du muṣḥaf");
    if (/[ٲ-ەۮ-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/.test(dit)) p.push("lettre hors de l'arabe usuel");
    if (/[A-Za-zÀ-ÿ]/.test(dit)) p.push("lettres latines lues par la voix arabe");
    for (const brut of dit.split(/\s+/)) {
      const mot = brut.replace(/[^ء-ْ]/g, "");
      if (!mot) continue;
      const g: { l: string; m: string }[] = [];
      for (const c of mot) {
        if (c <= "ي") g.push({ l: c, m: "" });
        else if (g.length) g[g.length - 1].m += c;
      }
      if (g.length === 1 && !VOYELLE.test(g[0].m)) p.push(`lettre seule sans voyelle : ${mot}`);
      g.forEach((x, i) => {
        if (SIGNE.test(x.m)) return;
        const avant = g[i - 1];
        const apres = g[i + 1];
        const fin = i === g.length - 1;
        if ("اآ".includes(x.l)) return;
        if (x.l === "ى") {
          if (!fin || (avant && !/[ًَ]/.test(avant.m))) p.push(`ى pour un yāʾ : ${mot}`);
          return;
        }
        if (x.l === "ة" && fin) return;
        if (x.l === "و" && avant?.m.includes("ُ")) return;
        if (x.l === "ي" && avant?.m.includes("ِ")) return;
        if (x.l === "ل" && apres?.m.includes("ّ") && avant && "ال".includes(avant.l)) return;
        p.push(`consonne sans signe : ${mot}`);
      });
    }
    return p;
  }
  const fautes: string[] = [];
  for (const x of textes) for (const f of malDit(texteArabeDit(x.t, x.o).normalize("NFC"))) fautes.push(`${x.ou} | ${x.t.slice(0, 50)} | ${f}`);
  assert.equal(fautes.length, 0, `${fautes.length} texte(s) mal vocalisé(s) pour la voix :\n${fautes.slice(0, 15).join("\n")}`);
  // Les signes qui ne se disent pas seuls passent par un mot ; une lettre seule garde sa voyelle.
  for (const s of SIGNES) assert.equal(malDit(texteArabeDit(s.dit ?? s.montre, s.dit ? undefined : { lecture: "complet" })).length, 0, s.id);
  assert.equal(versLaVoix("عِندَ", "complet"), "عِنْدَ");
  assert.equal(versLaVoix("بْ", "complet"), "أَبْ");
  assert.equal(texteArabeDit("الشَّمْسُ (ash-shams)"), texteArabeDit("الشَّمْسُ"));
  assert.equal(texteArabeDit("قَالَ (الْوَلَدُ)", { lecture: "complet" }), "قَالَ (الْوَلَدُ)");
  assert.equal(versLaVoix("فِى ٱلْأَرْضِ", "phrase"), "فِي الْأَرْضْ");
  ok(`voix : ${textes.length} textes, tous entièrement vocalisés avant d'être lus (consonnes, lettres seules, ى et écriture du muṣḥaf)`);
}

console.log("\nTout est bon.");
