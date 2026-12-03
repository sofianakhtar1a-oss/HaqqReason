/*
 * Le tajwīd (lecture de Ḥafṣ) : le moteur sur des versets connus, la prononciation écrite, et le texte
 * entier du Coran sans un seul désaccord avec les signes du rasm ʿuthmānī.
 *   npx tsx tests/test-tajwid.mts
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyser, desaccord, lireVerset, prononcer, REGLES, type IdRegle, type Marque, type Verset } from "../src/lib/langues/arabe/tajwid/moteur";
import banque from "../src/lib/langues/arabe/tajwid/banque.json";
import { bonneReponse, expliquer, seance, type BanqueTajwid } from "../src/lib/langues/arabe/tajwid/exercices";
import { LECONS_TAJWID } from "../src/lib/langues/arabe/tajwid/lecons";
import { evaluerArabe } from "../src/lib/langues/arabe/juger";

const ok = (nom: string) => console.log(`OK ${nom}`);

const versets = new Map<string, Verset>();
for (const l of readFileSync(new URL("../scripts/langues/arabe/tajwid/coran.txt", import.meta.url), "utf8").split("\n")) {
  if (!l || l.startsWith("#")) continue;
  const [s, v, texte] = l.split("|");
  versets.set(`${s}:${v}`, lireVerset(Number(s), Number(v), texte));
}
const verset = (ref: string) => {
  const v = versets.get(ref);
  assert.ok(v, `verset ${ref} introuvable`);
  return v!;
};
/** Les règles trouvées sur un mot (par son indice dans le verset). */
const surMot = (v: Verset, mot: number) => analyser(v).filter((m) => m.mot === mot).map((m) => m.regle);
const contient = (v: Verset, mot: number, regle: IdRegle) => assert.ok(surMot(v, mot).includes(regle), `${v.sourate}:${v.verset} mot ${mot} « ${v.textes[mot]} » : ${regle} attendu, trouvé ${surMot(v, mot).join(", ")}`);
const absent = (v: Verset, mot: number, regle: IdRegle) => assert.ok(!surMot(v, mot).includes(regle), `${v.sourate}:${v.verset} mot ${mot} « ${v.textes[mot]} » : ${regle} en trop`);

/* ---------- Le texte ---------- */
{
  assert.equal(versets.size, 6236);
  let marques = 0;
  const vues = new Set<IdRegle>();
  for (const v of versets.values()) {
    for (const m of analyser(v)) {
      marques++;
      vues.add(m.regle);
      assert.equal(desaccord(v, m), null, `${v.sourate}:${v.verset} « ${v.textes[m.mot]} » ${m.regle} : ${desaccord(v, m)}`);
    }
  }
  for (const id of Object.keys(REGLES) as IdRegle[]) assert.ok(vues.has(id), `la règle ${id} n'apparaît nulle part`);
  ok(`6 236 versets, ${marques} règles repérées, toutes d'accord avec les signes du rasm ʿuthmānī ; les ${vues.size} règles apparaissent`);
}

/* ---------- La Fātiḥa ---------- */
{
  const f1 = verset("1:1");
  assert.equal(prononcer(f1, 0, 3), "bismi llāhi r-raḥmāni r-raḥīm");
  contient(f1, 1, "allah-leger");
  contient(f1, 2, "lam-shamsiyya");
  contient(f1, 3, "madd-arid");
  contient(f1, 1, "wasl-muet");
  const f2 = verset("1:2");
  assert.equal(prononcer(f2, 0, 3), "al-ḥamdu lillāhi rabbi l-ʿālamīn");
  contient(f2, 0, "wasl-debut");
  contient(f2, 0, "lam-qamariyya");
  contient(f2, 1, "allah-leger");
  contient(f2, 3, "madd-arid");
  const f6 = verset("1:6");
  assert.equal(prononcer(f6, 0, 2), "ihdina ṣ-ṣirāṭa l-mustaqīm");
  contient(f6, 0, "voyelle-ecourtee");
  const f7 = verset("1:7");
  assert.equal(prononcer(f7, 0, f7.mots.length - 1), "ṣirāṭa lladhīna anʿamta ʿalayhim ghayri l-maghḍūbi ʿalayhim wala ḍ-ḍāllīn");
  contient(f7, 2, "izhar-halqi");
  contient(f7, 8, "madd-lazim-muthaqqal");
  contient(f7, 4, "ra-leger");
  ok("la Fātiḥa : lām d'Allah, article, madd ʿāriḍ et lāzim, voyelle écourtée devant l'alif de liaison");
}

/* ---------- Le nūn sākin, le tanwīn et le mīm sākin ---------- */
{
  const v5 = verset("2:5");
  assert.equal(prononcer(v5, 0, v5.mots.length - 1), "ulāʾika ʿalā hudam mir rabbihim waʾulāʾika humu l-mufliḥūn");
  contient(v5, 2, "idgham-ghunna");
  contient(v5, 3, "idgham-sans-ghunna");
  contient(v5, 0, "lettre-muette");
  contient(v5, 0, "madd-muttasil");
  const v8 = verset("2:8");
  assert.equal(prononcer(v8, 0, v8.mots.length - 1), "wamina n-nāsi may yaqūlu āmannā billāhi wabil-yawmi l-ākhiri wamā hum bimuʾminīn");
  contient(v8, 2, "idgham-ghunna");
  contient(v8, 4, "madd-badal");
  contient(v8, 9, "ikhfa-shafawi");
  const v10 = verset("2:10");
  contient(v10, 1, "idgham-shafawi"); // قُلُوبِهِم مَّرَضٌ
  const iqlab = verset("2:27");
  const k = iqlab.textes.indexOf("مِنۢ");
  contient(iqlab, k, "iqlab");
  assert.equal(prononcer(iqlab, k, k + 1, "coupe"), "mim baʿdi");
  assert.equal(prononcer(iqlab, k, k + 1), "mim baʿd");
  const dunya = [...versets.values()].find((v) => v.textes.some((t) => t.includes("ٱلدُّنْيَا")))!;
  contient(dunya, dunya.textes.findIndex((t) => t.includes("ٱلدُّنْيَا")), "izhar-mutlaq");
  const v61 = verset("2:61");
  const kh = v61.textes.indexOf("خَيْرٌ");
  contient(v61, kh, "tanwin-liaison");
  assert.equal(prononcer(v61, kh, kh + 1), "khayruni hbiṭū");
  ok("nūn sākin, tanwīn et mīm sākin : iẓhār, idghām avec et sans ghunna, iqlāb, ikhfāʾ, iẓhār muṭlaq, tanwīn devant l'alif de liaison");
}

/* ---------- Al-Ikhlāṣ : qalqala, lām d'Allah lourd, idghām sans ghunna ---------- */
{
  const i1 = verset("112:1");
  assert.equal(prononcer(i1, 0, 3), "qul huwa llāhu aḥad");
  contient(i1, 2, "allah-lourd");
  contient(i1, 3, "qalqala-kubra");
  const i4 = verset("112:4");
  contient(i4, 1, "idgham-sans-ghunna"); // يَكُن لَّهُۥ
  const i3 = verset("112:3");
  contient(i3, 1, "qalqala-sughra"); // لَمْ يَلِدْ
  contient(i3, 3, "qalqala-kubra"); // يُولَدْ
  ok("al-Ikhlāṣ : qalqala ṣughrā et kubrā, lām d'Allah lourd après une damma");
}

/* ---------- Les allongements particuliers ---------- */
{
  contient(verset("106:1"), 1, "madd-lin");
  const farq = verset("6:143");
  contient(farq, farq.textes.indexOf("ءَآلذَّكَرَيْنِ"), "madd-lazim-muthaqqal");
  const ana = verset("10:51");
  contient(ana, ana.textes.indexOf("ءَآلْـَٰٔنَ"), "madd-lazim-mukhaffaf");
  const muq = verset("2:1");
  assert.deepEqual(surMot(muq, 0), ["madd-lazim-harfi", "madd-lazim-harfi"]);
  assert.equal(prononcer(muq, 0, 0), "alif-lām-mīm");
  const kaf = verset("19:1");
  assert.deepEqual(surMot(kaf, 0), ["madd-lazim-harfi", "madd-harfi-tabii", "madd-harfi-tabii", "madd-lin-lazim", "madd-lazim-harfi"]);
  const sila = verset("2:26");
  contient(sila, sila.textes.indexOf("بِهِۦٓ"), "madd-sila-kubra");
  absent(sila, sila.textes.indexOf("يَسْتَحْىِۦٓ"), "madd-sila-kubra");
  contient(sila, sila.textes.indexOf("يَسْتَحْىِۦٓ"), "madd-munfasil");
  const iwad = verset("4:1");
  contient(iwad, iwad.mots.length - 1, "madd-iwad");
  absent(iwad, iwad.mots.length - 1, "madd-arid");
  ok("madd līn, madd al-farq, lāzim muthaqqal et mukhaffaf, lettres isolées, ṣila kubrā, ʿiwaḍ");
}

/* ---------- Les mots à part ---------- */
{
  const sakta = verset("36:52");
  const k = sakta.textes.indexOf("مَّرْقَدِنَا");
  contient(sakta, k, "sakta");
  assert.equal(prononcer(sakta, k - 1, k + 1, "coupe"), "mim marqadinā – hādhā");
  contient(verset("75:27"), 1, "sakta");
  absent(verset("75:27"), 1, "idgham-sans-ghunna");
  contient(verset("83:14"), 1, "sakta");
  const imala = verset("11:41");
  assert.ok(prononcer(imala, 0, imala.mots.length - 1).includes("majrēhā"));
  const mithl = verset("2:61");
  assert.ok(prononcer(mithl, 0, mithl.mots.length - 1).includes("ʿaṣaw wakānū"));
  const qad = verset("2:256");
  assert.ok(prononcer(qad, 0, qad.mots.length - 1).includes("qat tabayyana"));
  ok("sakta de Ḥafṣ, imāla de majrēhā, idghām des lettres identiques et sœurs");
}

/* ---------- Le rāʾ ---------- */
{
  const fin = (ref: string): Marque[] => {
    const v = verset(ref);
    return analyser(v).filter((m) => m.mot === v.mots.length - 1 && (m.regle === "ra-lourd" || m.regle === "ra-leger"));
  };
  // ٱلْقَدْرِ, شَهْرٍ à l'arrêt : lourds (fatha avant la lettre sākina) ; قَدِيرٌ : léger (yāʾ sākin avant) ; كَبِيرًا (ʿiwaḍ, la fatha reste) : lourd.
  assert.equal(fin("97:1").at(-1)?.regle, "ra-lourd");
  assert.equal(fin("97:3").at(-1)?.regle, "ra-lourd");
  assert.equal(fin("2:20").at(-1)?.regle, "ra-leger");
  assert.equal(fin("4:2").at(-1)?.regle, "ra-lourd");
  const irji = [...versets.values()].find((v) => v.textes[0] === "ٱرْجِعُوٓا۟")!;
  contient(irji, 0, "ra-lourd");
  ok("le rāʾ : lourd ou léger selon sa voyelle, celle d'avant, et à l'arrêt");
}

/* ---------- Les leçons, la banque d'exemples et les points ---------- */
{
  const b = banque as unknown as BanqueTajwid;
  assert.equal(LECONS_TAJWID.length, 23);
  assert.ok(b.exemples.length > 1500);
  for (const id of Object.keys(REGLES) as IdRegle[]) {
    assert.ok(b.exemples.some((e) => e.r === id), `aucun exemple pour ${id}`);
    assert.ok(LECONS_TAJWID.some((l) => l.regles.includes(id) || l.blocs.some((x) => x.sorte === "exemples" && x.regle === id)), `aucune leçon pour ${id}`);
  }
  for (const e of b.exemples) assert.ok(expliquer(e).length > 20, `explication vide : ${e.r}`);
  const ids = new Set<string>();
  for (const l of LECONS_TAJWID) {
    assert.ok(!ids.has(l.id), l.id);
    ids.add(l.id);
    for (const q of l.questions) assert.ok(q.bonne >= 0 && q.bonne < q.options.length && new Set(q.options).size === q.options.length, `${l.id} : ${q.q}`);
    for (const r of l.regles) assert.ok(r in REGLES, `${l.id} : ${r}`);
    const qs = seance(l, b, () => 0.42);
    assert.ok(qs.length >= Math.min(10, l.questions.length) && qs.length <= 10, `${l.id} : ${qs.length} questions`);
    for (const q of qs) if ("bonne" in q) assert.ok(q.options.includes(q.bonne), `${l.id} : la bonne réponse manque aux choix`);
  }
  // Le serveur juge comme le navigateur.
  const n = b.exemples.findIndex((e) => e.r === "iqlab");
  assert.deepEqual(evaluerArabe({ mot: `ar:tajwid:regle:${n}`, exercice: "tajwid", reponse: REGLES.iqlab.nom }), { mot: `ar:tajwid:regle:${n}`, resultat: "juste", base: 10 });
  assert.equal(evaluerArabe({ mot: `ar:tajwid:regle:${n}`, exercice: "tajwid", reponse: REGLES.ikhfa.nom })?.resultat, "faux");
  assert.equal(evaluerArabe({ mot: `ar:tajwid:temps:${n}`, exercice: "tajwid", reponse: bonneReponse("temps", b.exemples[n]) })?.resultat, "juste");
  assert.equal(evaluerArabe({ mot: "ar:tajwid:regle:999999", exercice: "tajwid", reponse: "x" }), null);
  assert.equal(evaluerArabe({ mot: "ar:tajwid:q:nun:0", exercice: "tajwid", reponse: "15" })?.resultat, "juste");
  assert.equal(evaluerArabe({ mot: "ar:tajwid:lis:3", exercice: "tajwid", resultat: "juste" })?.base, 4);
  assert.equal(evaluerArabe({ mot: "ar:lecture:fatha:كَتَبَ", exercice: "lecture", reponse: "kataba" })?.resultat, "juste");
  assert.equal(evaluerArabe({ mot: "ar:lecture:fatha:كَتَبَ", exercice: "lecture", reponse: "kitaba" })?.resultat, "faux");
  assert.equal(evaluerArabe({ mot: "ar:lecture:inconnue:كَتَبَ", exercice: "lecture", reponse: "kataba" }), null);
  assert.equal(evaluerArabe({ mot: "ar:lecture:fatha:<script>", exercice: "lecture", reponse: "x" }), null);
  ok(`${LECONS_TAJWID.length} leçons, ${b.exemples.length} exemples expliqués, des séances de dix questions ; le serveur juge les réponses avec ses données`);
}
