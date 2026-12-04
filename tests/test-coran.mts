/*
 * « Du mot à la page » : le muṣḥaf (pages, juzʾ, ḥizb, prosternations), le texte par juzʾ (copié tel
 * quel, avec ses signes d'arrêt à part), la banque des paliers, le juge du serveur.
 *   npx tsx tests/test-coran.mts
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { evaluerArabe } from "../src/lib/langues/arabe/juger";
import { DEBUTS_JUZ, DEBUTS_PAGES, DEBUTS_QUARTS, juzDe, juzDePage, NOMBRE_PAGES, NOMBRE_VERSETS, NOMS_ARABES_SOURATES, numeroVerset, ouvreUnQuart, pageDe, premierePageDuJuz, quartDe, refVerset, SAJDAS, versetsDePage, VERSETS_SOURATE } from "../src/lib/langues/arabe/coran/mushaf";
import { type BanquePont, estEtapePont, PALIERS, SIGNES_ARRET } from "../src/lib/langues/arabe/coran/pont";
import { basmalaAvant, RECITATEURS, urlVerset } from "../src/lib/langues/arabe/coran/recitation";
import { lireVerset, prononcer } from "../src/lib/langues/arabe/tajwid/moteur";

const ok = (nom: string) => console.log(`OK ${nom}`);

/* ---------- Le muṣḥaf ---------- */

assert.equal(DEBUTS_PAGES.length, NOMBRE_PAGES + 2);
assert.equal(DEBUTS_JUZ.length, 32);
assert.equal(DEBUTS_QUARTS.length, 242);
assert.equal(SAJDAS.length, 15);
assert.equal(VERSETS_SOURATE.reduce((t, n) => t + n, 0), NOMBRE_VERSETS);
assert.equal(NOMS_ARABES_SOURATES.length, 114);
// Chaque verset est sur une page, une seule, dans l'ordre.
let suivant = 1;
for (let p = 1; p <= NOMBRE_PAGES; p++) {
  const refs = versetsDePage(p);
  assert.ok(refs.length > 0, `page ${p} vide`);
  for (const r of refs) {
    assert.equal(numeroVerset(r.s, r.v), suivant, `page ${p}`);
    assert.equal(pageDe(r.s, r.v), p);
    suivant++;
  }
}
assert.equal(suivant - 1, NOMBRE_VERSETS);
for (let n = 1; n <= NOMBRE_VERSETS; n += 97) assert.equal(numeroVerset(refVerset(n).s, refVerset(n).v), n);
// Ce que tout lecteur du muṣḥaf de Médine connaît.
assert.deepEqual(versetsDePage(1).map((r) => `${r.s}:${r.v}`), ["1:1", "1:2", "1:3", "1:4", "1:5", "1:6", "1:7"]);
assert.deepEqual(versetsDePage(2).map((r) => `${r.s}:${r.v}`), ["2:1", "2:2", "2:3", "2:4", "2:5"]);
assert.deepEqual(versetsDePage(604).map((r) => r.s), [112, 112, 112, 112, 113, 113, 113, 113, 113, 114, 114, 114, 114, 114, 114]);
assert.deepEqual(Array.from({ length: 30 }, (_, j) => premierePageDuJuz(j + 1)), [1, 22, 42, 62, 82, 102, 121, 142, 162, 182, 201, 222, 242, 262, 282, 302, 322, 342, 362, 382, 402, 422, 442, 462, 482, 502, 522, 542, 562, 582]);
assert.equal(pageDe(2, 255), 42);
assert.equal(pageDe(2, 282), 48);
assert.equal(pageDe(18, 1), 293);
assert.equal(pageDe(36, 1), 440);
assert.equal(pageDe(67, 1), 562);
assert.equal(juzDe(78, 1), 30);
assert.equal(quartDe(2, 26), 2);
assert.ok(ouvreUnQuart(2, 26) && !ouvreUnQuart(1, 1));
assert.deepEqual(juzDePage(22), [2]);
assert.ok(basmalaAvant(2, 1) && !basmalaAvant(1, 1) && !basmalaAvant(9, 1) && !basmalaAvant(2, 2));
assert.equal(urlVerset("husary-muallim", 2, 255), "https://everyayah.com/data/Husary_Muallim_128kbps/002255.mp3");
assert.equal(new Set(RECITATEURS.map((r) => r.dossier)).size, RECITATEURS.length);
ok("le muṣḥaf : 604 pages qui couvrent les 6 236 versets dans l'ordre, les 30 juzʾ, 240 quarts, 15 prosternations");

/* ---------- Le texte par juzʾ ---------- */

const source = new Map<string, string>();
for (const l of readFileSync("scripts/langues/arabe/tajwid/coran.txt", "utf8").split("\n")) {
  if (!l || l.startsWith("#")) continue;
  const [s, v, t] = l.split("|");
  source.set(`${s}:${v}`, t.normalize("NFC"));
}
let vus = 0;
const signes: Record<string, number> = {};
for (let j = 1; j <= 30; j++) {
  const f = JSON.parse(readFileSync(`public/coran/v1/juz-${String(j).padStart(2, "0")}.json`, "utf8")) as { source: string; juz: number; versets: [number, number, string, [number, string][]?][] };
  assert.equal(f.juz, j);
  assert.match(f.source, /Tanzil Quran Text/);
  assert.match(f.source, /CHANGING IT IS NOT ALLOWED/);
  for (const [s, v, t, w] of f.versets) {
    assert.equal(juzDe(s, v), j, `${s}:${v} dans le juzʾ ${j}`);
    assert.equal(t, source.get(`${s}:${v}`), `${s}:${v} : le texte est copié tel quel`);
    const mots = t.split(" ").length;
    for (const [i, x] of w ?? []) {
      assert.ok(i >= 0 && i < mots, `${s}:${v} : signe après le mot ${i}`);
      signes[x] = (signes[x] ?? 0) + 1;
    }
    vus++;
  }
}
assert.equal(vus, NOMBRE_VERSETS);
assert.deepEqual(signes, { "ۛ": 12, "ۖ": 1682, "ۗ": 603, "ۚ": 1972, "ۙ": 68, "ۘ": 22, "ۜ": 5 });
// Les signes bien placés : لَا رَيْبَ ۛ فِيهِ ۛ (2:2).
const juz1 = JSON.parse(readFileSync("public/coran/v1/juz-01.json", "utf8")) as { versets: [number, number, string, [number, string][]?][] };
assert.deepEqual(juz1.versets.find((x) => x[0] === 2 && x[1] === 2)?.[3], [[3, "ۛ"], [4, "ۛ"]]);
ok(`le texte par juzʾ : ${vus} versets copiés tels quels, la notice de Tanzil, 4 364 signes d'arrêt à leur place`);

/* ---------- La banque des paliers ---------- */

const banque = JSON.parse(readFileSync("src/lib/langues/arabe/coran/pont.json", "utf8")) as BanquePont;
assert.equal(PALIERS.length, 13);
assert.equal(new Set(PALIERS.map((p) => p.id)).size, 13);
for (const p of PALIERS) {
  if (p.sorte === "sourate" || p.sorte === "page") continue;
  const liste = banque.paliers[p.id as keyof BanquePont["paliers"]];
  assert.ok(liste.length >= p.parSeance, `${p.id} : assez d'éléments`);
  assert.ok(estEtapePont(`pont-${p.id}`), `${p.id} : reconnu par le juge`);
  for (const el of liste) {
    const verset = source.get(`${el.s}:${el.v}`);
    assert.ok(verset, `${p.id} : ${el.s}:${el.v}`);
    const mots = verset!.split(" ");
    // Le texte vient bien du verset : le verset entier, ou ses mots d..a, ou un mot qu'on y trouve.
    if (el.d !== undefined && el.a !== undefined && !el.q && p.id !== "lettres") assert.equal(el.t, mots.slice(el.d, el.a + 1).join(" "), `${p.id} : ${el.t}`);
    else assert.ok(el.t === verset || mots.includes(el.t), `${p.id} : ${el.t}`);
    assert.ok(el.p && !/undefined|NaN/.test(el.p), `${p.id} : la lecture de ${el.t}`);
    if (el.q) assert.ok(el.q.length >= 2 && new Set(el.q).size === el.q.length && el.x, `${p.id} : le QCM de ${el.s}:${el.v}`);
  }
}
assert.equal(banque.paliers.eclairs.length, 40);
assert.equal(banque.paliers.lettres.length, 14);
// 29 sourates s'ouvrent sur des lettres détachées (ash-Shūrā deux fois : حمٓ puis عٓسٓقٓ, 42:1-2).
assert.equal(banque.paliers.lettres.filter((x) => !(x.s === 42 && x.v === 2)).reduce((t, x) => t + (x.n ?? 0), 0), 29);
assert.equal(new Set(banque.paliers.lettres.flatMap((x) => [...x.t.replace(/[^ء-ي]/g, "")])).size, 14, "quatorze lettres");
assert.ok(banque.paliers.pieges.every((x) => x.d !== undefined && x.q?.length === 3));
assert.equal(new Set(banque.paliers.arrets.map((x) => x.c)).size, SIGNES_ARRET.length);
assert.deepEqual(banque.stats.plusLongVerset, { s: 2, v: 282, mots: 128 });
assert.equal(banque.stats.mots, 77400);
assert.deepEqual(banque.sourates[0], [108, 3, 10], "al-Kawthar, la plus courte");
assert.equal(banque.sourates.length, 38);
// Les lectures qu'il faut : les liaisons, les lettres détachées, l'arrêt.
const lecture = (id: keyof BanquePont["paliers"], t: string) => banque.paliers[id].find((x) => x.t === t)?.p;
assert.equal(lecture("liaisons", "إِنَّ ٱللَّهَ"), "inna llāh");
assert.equal(lecture("lettres", "كٓهيعٓصٓ"), "kāf-hā-yā-ʿayn-ṣād");
assert.equal(lecture("courts", "وَٱلْعَصْرِ"), "wal-ʿaṣr");
assert.equal(banque.paliers.eclairs.find((x) => x.t === "إِنَّ")?.f, "inna");
// S'arrêter sur un mot efface l'assimilation avec le suivant : مِّن « min » (pas « mir » devant رَّبِّهِمْ).
assert.equal(banque.paliers.eclairs.find((x) => x.t === "مِّن")?.p, "min");
assert.equal(lecture("liaisons", "قُل لِّمَن"), "qul liman");
ok(`la banque : ${Object.values(banque.paliers).reduce((t, l) => t + l.length, 0)} éléments sur 11 paliers, chacun tiré du texte avec sa lecture ; 38 sourates`);

/* ---------- Le moteur : une lettre muette avant une voyelle longue ---------- */

const v8923 = lireVerset(89, 23, source.get("89:23")!);
assert.match(prononcer(v8923, 0, 0, "coupe"), /^wajīʾa$/);
ok("le moteur : وَجِا۟ىٓءَ se lit « wajīʾa » (l'alif muet n'empêche pas le « ī »)");

/* ---------- Le juge du serveur ---------- */

const juge = (mot: string, extra: { reponse?: string; resultat?: "juste" | "faux" }) => evaluerArabe({ mot, exercice: "lecture", ...extra });
assert.equal(juge("ar:lecture:pont-mots:0", { resultat: "juste" })?.resultat, "juste");
assert.equal(juge("ar:lecture:pont-mots:99999", { resultat: "juste" }), null);
assert.equal(juge("ar:lecture:pont-inconnu:0", { resultat: "juste" }), null);
const piege = banque.paliers.pieges[0];
assert.equal(juge("ar:lecture:pont-pieges:0", { reponse: piege.q![0] })?.resultat, "juste");
assert.equal(juge("ar:lecture:pont-pieges:0", { reponse: piege.q![1] })?.resultat, "faux");
assert.equal(juge("ar:lecture:pont-pieges:0", { resultat: "juste" }), null, "un QCM se juge sur la réponse, pas sur une note");
assert.equal(juge("ar:lecture:page:604", { resultat: "juste" })?.resultat, "juste");
assert.equal(juge("ar:lecture:page:605", { resultat: "juste" }), null);
assert.equal(juge("ar:lecture:sourate:114", { resultat: "faux" })?.resultat, "faux");
assert.equal(juge("ar:lecture:sourate:115", { resultat: "juste" }), null);
ok("le juge : les éléments des paliers, les QCM jugés sur la réponse, les pages et les sourates");

console.log("\nTout est bon.");
