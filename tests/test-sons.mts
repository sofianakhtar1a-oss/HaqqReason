/*
 * Les vrais sons de l'arabe : empreintes, studio de l'alphabet, mots du Coran dits par al-Ḥuṣarī,
 * sources et licences.
 *   npx tsx tests/test-sons.mts
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LETTRES, PAIRES, SIGNES } from "../src/lib/langues/arabe/alphabet";
import { GESTES_SIGNES } from "../src/lib/langues/arabe/articulation";
import { cleSonPont, type BanquePont, type SonsPont } from "../src/lib/langues/arabe/coran/pont";
import { BIEN_PRONONCER } from "../src/lib/langues/arabe/prononcer";
import { aEnregistrer, GROUPES_STUDIO, syllabeLettre } from "../src/lib/langues/arabe/sons/a-enregistrer";
import { CHEMINS, empreinteSon, extensionSon, texteCanonique, trancheDe, tranchesPubliques, type Registre } from "../src/lib/langues/arabe/sons/registre";
import { SOURCES_AUDIO } from "../src/lib/langues/arabe/sons/sources";
import { grille, SORTES_SYLLABES } from "../src/lib/langues/arabe/syllabes";
import { lireVerset } from "../src/lib/langues/arabe/tajwid/moteur";
import { texteArabeDit, type FaconDeLire } from "../src/lib/langues/voix";

const ok = (m: string) => console.log(`OK ${m}`);

/* ---------- Empreintes ---------- */
{
  const e = empreinteSon("كِتَابٌ");
  assert.match(e, /^[0-9a-f]{14}$/);
  assert.equal(empreinteSon("كِتَابٌ"), e, "stable");
  // Même texte, autre forme Unicode (voyelle avant ou après la chadda) : même empreinte.
  assert.equal(empreinteSon("رَبِّ"), empreinteSon("رَبِّ".normalize("NFD")));
  assert.equal(empreinteSon(" كِتَابٌ  "), e, "espaces ignorés aux bords");
  // Deux lectures différentes : deux sons différents.
  assert.notEqual(empreinteSon(texteArabeDit("كِتَابٌ", { lecture: "pause" })), empreinteSon(texteArabeDit("كِتَابٌ", { lecture: "complet" })));
  // Empreintes connues : elles nomment des fichiers déjà enregistrés, elles ne doivent jamais changer.
  assert.equal(empreinteSon("بِ"), "028f3fcce6d78b");
  assert.equal(new Set([..."0123456789abcdef"].map((c) => trancheDe(`${c}0000000000000`))).size, 16);
  assert.equal(texteCanonique("  بَ   بِ "), "بَ بِ");
  assert.equal(extensionSon("audio/webm;codecs=opus"), "webm");
  assert.equal(extensionSon("audio/wav"), "wav");
  assert.equal(extensionSon("audio/mp4"), "m4a");
  // Le chemin d'une prise : celui que le serveur accepte (même motif que garderPrise).
  const chemin = CHEMINS.fichier(e, Date.now().toString(36), "wav");
  assert.match(chemin, new RegExp(`^sons/${e.slice(0, 1)}/${e}-[0-9a-z]+\\.(webm|ogg|mp3|m4a|wav)$`));
  ok("empreintes : stables, indépendantes de la forme Unicode, une par façon de lire");
}

/* ---------- Le registre publié : seulement les sons validés ---------- */
{
  const r: Registre = {
    v: 1,
    sons: {
      "a0000000000001": { t: "بَ", c: "sons/a/x.wav", s: "valide", o: "enregistrement", m: "2026-12-04T18:00:00Z" },
      "a0000000000002": { t: "بِ", c: "sons/a/y.wav", s: "a-valider", o: "generation", m: "2026-12-04T18:00:00Z" },
      "b0000000000003": { t: "بُ", c: "sons/b/z.wav", s: "refuse", o: "generation", m: "2026-12-04T18:00:00Z" },
    },
  };
  const t = tranchesPubliques(r);
  assert.deepEqual([...t.keys()], ["a"]);
  assert.deepEqual(Object.keys(t.get("a")!), ["a0000000000001"]);
  ok("registre : un son à valider ou refusé ne part jamais chez l'élève");
}

/* ---------- Le studio : tout ce que l'alphabet fait entendre ---------- */
{
  const liste = aEnregistrer();
  const cles = new Set(liste.map((x) => x.cle));
  assert.equal(cles.size, liste.length, "pas de doublon");
  for (const x of liste) {
    assert.equal(x.cle, empreinteSon(x.dit));
    assert.ok(GROUPES_STUDIO.includes(x.groupe));
    assert.ok(x.aide.length > 2, x.texte);
  }
  // La syllabe de la bouche en coupe : la même que celle de l'application (une seule définition).
  const b = LETTRES.find((l) => l.id === "ba")!;
  assert.deepEqual(["a", "i", "u"].map((v) => syllabeLettre(b, v as "a")), ["بَ", "بِ", "بُ"]);
  assert.equal(syllabeLettre(LETTRES.find((l) => l.id === "alif")!, "a"), "أَلِفْ");
  assert.deepEqual(["a", "i", "u"].map((v) => syllabeLettre(LETTRES.find((l) => l.id === "hamza")!, v as "a")), ["أَ", "إِ", "أُ"]);
  assert.equal(syllabeLettre(b, null), "بَ");
  // Chaque appel de l'application retombe sur un son du studio, ou sur une suite de sons du studio.
  const dit = (t: string, o?: { lecture?: FaconDeLire; translit?: string }) => empreinteSon(texteArabeDit(t, o));
  const manque: string[] = [];
  const doit = (t: string, o?: { lecture?: FaconDeLire; translit?: string }) => {
    if (cles.has(dit(t, o))) return;
    // Une suite de syllabes se dit syllabe par syllabe (parler, lecture « complet »).
    const parts = t.trim().split(/\s+/);
    if (o?.lecture === "complet" && parts.length > 1 && parts.every((p) => cles.has(dit(p, { lecture: "complet" })))) return;
    manque.push(t);
  };
  for (const l of LETTRES) {
    doit(l.nom, { lecture: "pause" }); // fiche de la lettre
    doit(l.nom); // carte, tableau, quiz (sans façon de lire : un mot seul se dit à la pause)
    for (const v of ["a", "i", "u"] as const) doit(syllabeLettre(l, v), { lecture: "complet" });
    for (const x of l.exemples) doit(x.ar, { translit: x.translit });
    const p = BIEN_PRONONCER[l.id];
    if (p?.sonSeul) doit(p.sonSeul, { lecture: "complet" });
    if (p?.voyelles) for (const [, s] of [["a", "َ"], ["i", "ِ"], ["u", "ُ"]] as const) doit(l.id === "hamza" ? syllabeLettre(l, "a") : `${l.lettre}${s}`, { lecture: "complet" });
  }
  for (const s of SIGNES) {
    doit(s.dit ?? s.montre, s.dit ? undefined : { lecture: "complet" });
    if (GESTES_SIGNES[s.id as keyof typeof GESTES_SIGNES]) doit(s.montre, { lecture: "complet" }); // la bouche en coupe du signe
    for (const x of s.exemples) doit(x.ar, { translit: x.translit });
  }
  for (const p of PAIRES) for (const m of p.mots) doit(m.ar, { translit: m.translit });
  for (const so of SORTES_SYLLABES)
    for (const li of grille(so.id)) {
      doit(li.cellules.map((c) => c.ar).join(" "), { lecture: "complet" });
      for (const c of li.cellules) doit(c.ar, { lecture: "complet" });
    }
  assert.deepEqual(manque, [], `sons de l'alphabet sans place au studio : ${manque.slice(0, 8).join(" · ")}`);
  ok(`studio : ${liste.length} sons à enregistrer, et chaque son de l'alphabet y a sa place (les lignes de syllabes se disent syllabe par syllabe)`);
}

/* ---------- Les mots et les liaisons du Coran, dits par al-Ḥuṣarī ---------- */
{
  const banque = JSON.parse(readFileSync("src/lib/langues/arabe/coran/pont.json", "utf8")) as BanquePont;
  const sons = JSON.parse(readFileSync("src/lib/langues/arabe/coran/sons-pont.json", "utf8")) as SonsPont;
  assert.match(sons.source, /Attribution 4\.0/);
  assert.match(sons.source, /Collin Fair/);
  assert.equal(sons.recitation, "Husary_Muallim_128kbps");
  const cles = new Map<string, number>();
  let total = 0;
  for (const palier of ["mots", "eclairs", "trains", "liaisons", "formules"] as const)
    for (const el of banque.paliers[palier]) {
      total++;
      cles.set(cleSonPont(palier, el), (cles.get(cleSonPont(palier, el)) ?? 0) + 1);
    }
  const textes = new Map<string, number>();
  for (const l of readFileSync("scripts/langues/arabe/tajwid/coran.txt", "utf8").split("\n")) {
    if (!l || l.startsWith("#")) continue;
    const [s, v, t] = l.split("|");
    textes.set(`${s}:${v}`, lireVerset(Number(s), Number(v), t).textes.length);
  }
  const entrees = Object.entries(sons.sons);
  for (const [k, [s, v, debut, fin, lu]] of entrees) {
    assert.ok(cles.has(k), `élément inconnu : ${k}`);
    assert.ok(textes.has(`${s}:${v}`), k);
    assert.ok(debut >= 0 && fin > debut && fin - debut >= 250 && fin - debut <= 20_600, `${k} : ${debut}-${fin}`);
    assert.ok(lu && !/[؀-ۿ]/.test(lu), `${k} : lecture « ${lu} »`);
  }
  // Une liaison se joue dans son propre verset (le passage en dépend) ; un mot peut venir d'ailleurs.
  for (const [k, [s, v]] of entrees) if (k.startsWith("liaisons|") || k.startsWith("formules|")) assert.ok(k.includes(`|${s}:${v}|`), k);
  // Le minutage est compté sur les mots du texte : chaque verset s'y découpe comme le nôtre.
  const minutage = JSON.parse(readFileSync("scripts/langues/arabe/coran/donnees/minutage-husary-muallim.json", "utf8")) as { source: string; versets: Record<string, number[][]> };
  assert.match(minutage.source, /Attribution 4\.0/);
  let pile = 0;
  for (const [k, segs] of Object.entries(minutage.versets)) if (Math.max(...segs.map((x) => x[1])) === textes.get(k)) pile++;
  assert.ok(pile >= 6220, `${pile} versets alignés`);
  assert.ok(entrees.length / total >= 0.75, `${entrees.length} / ${total}`);
  ok(`Coran : ${entrees.length} mots et passages du pont sur ${total} dits par al-Ḥuṣarī (les autres n'ont pas de passage propre : voix de secours), ${pile} versets alignés sur 6 236`);
}

/* ---------- Ce qui reste pour une voix générée : jamais l'alphabet ni le Coran ---------- */
{
  const { aGenerer, inventaireVoix, PRIORITES } = await import("../scripts/langues/arabe/sons/inventaire.mts");
  const appels = await inventaireVoix();
  const liste = await aGenerer();
  const studio = new Set(aEnregistrer().map((x) => x.cle));
  assert.ok(liste.every(([cle]) => !studio.has(cle)), "l'alphabet reste au studio");
  assert.equal(new Set(liste.map(([cle]) => cle)).size, liste.length, "chaque texte dit une seule fois");
  for (const [cle, dit, p] of liste) {
    assert.equal(cle, empreinteSon(dit));
    assert.ok(p >= 1 && p <= 7, `priorité ${p}`);
  }
  // Les mots du Coran et l'alphabet sont marqués « jamais générés » (priorité 0).
  const jamais = ["nom de lettre", "exemple de lettre", "lettre et voyelle", "signe", "exemple de signe", "paire", "ligne de syllabes", "syllabe", "son seul", "mot du Coran", "passage du Coran"];
  for (const x of appels) if (jamais.includes(x.ou)) assert.equal(x.p, 0, x.ou);
  assert.ok(appels.some((x) => x.ou === "mot du Coran") && appels.some((x) => x.ou === "syllabe"));
  // Les rangs sont dans l'ordre de la validation : le parcours de lecture d'abord.
  assert.equal(liste[0][2], 1);
  for (const p of [1, 2, 3, 4, 5, 6, 7]) assert.ok(liste.some((x) => x[2] === p), PRIORITES[p]);
  ok(`à générer : ${liste.length} textes dits (sans l'alphabet ni le Coran), rangés du parcours de lecture aux histoires`);
}

/* ---------- La liste que lit le serveur du studio est à jour ---------- */
{
  const { aGenerer, listeDepot, CHEMIN_DEPOT } = await import("../scripts/langues/arabe/sons/inventaire.mts");
  const depot = JSON.parse(readFileSync(CHEMIN_DEPOT, "utf8"));
  assert.deepEqual(depot, listeDepot(await aGenerer()), "a-generer.json n'est plus à jour : npx tsx scripts/langues/arabe/sons/inventaire.mts --depot");
  ok("liste du studio à jour (a-generer.json)");
}

/* ---------- La voix générée : demandes, essais, prix ---------- */
{
  const { corpsDemande, prixEstime, TEXTES_ESSAI, VOIX_GENEREES, voixGeneree } = await import("../src/lib/langues/arabe/sons/voix-generees");
  const ids = VOIX_GENEREES.map((v) => v.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const v of VOIX_GENEREES) {
    assert.match(v.modele, /^[a-z-]+\/[a-z0-9.-]+$/, v.id);
    assert.ok(v.format === "mp3" || v.format === "wav");
    const c = corpsDemande(v, "قَلْبٌ");
    assert.equal(c.text, "قَلْبٌ");
    assert.equal(c.outputFormat, v.format);
    if (v.voix) assert.equal(c.voice, v.voix);
  }
  // Une voix choisie par son identifiant remplace la voix par défaut (et la langue ne la choisit plus).
  const mai = voixGeneree("mai-voice-2")!;
  assert.equal(corpsDemande(mai, "بَ").language, "ar");
  assert.deepEqual([corpsDemande(mai, "بَ", "ar-SA-Voix").voice, corpsDemande(mai, "بَ", "ar-SA-Voix").language], ["ar-SA-Voix", undefined]);
  assert.equal(prixEstime(voixGeneree("elevenlabs-v2")!, 1000), 0.08);
  assert.equal(prixEstime(voixGeneree("gemini-tts")!, 1000), null);
  assert.equal(TEXTES_ESSAI.length, 8);
  for (const t of TEXTES_ESSAI) assert.ok(/[\u064B-\u0652]/.test(t), t);
  ok(`voix générée : ${VOIX_GENEREES.length} voix, demandes conformes, huit textes d'essai`);
}

/* ---------- Un professeur pour chaque lettre ---------- */
{
  const { LECONS_VIDEO } = await import("../src/lib/langues/arabe/sons/lecons-video");
  for (const l of LETTRES) {
    const x = LECONS_VIDEO[l.id];
    assert.ok(x, l.id);
    assert.match(x.url, /^https:\/\/learning\.aljazeera\.net\/fr\//, l.id);
    assert.ok(x.n >= 1 && x.n <= 28, l.id);
  }
  assert.equal(new Set(Object.values(LECONS_VIDEO).map((x) => x.n)).size, 28, "28 leçons, l'alif et la hamza partagent la première");
  ok(`leçons vidéo : les ${LETTRES.length} lettres ont leur professeur`);
}

/* ---------- Les sources et leurs licences ---------- */
{
  const ids = new Set<string>();
  for (const s of SOURCES_AUDIO) {
    assert.ok(!ids.has(s.id));
    ids.add(s.id);
    for (const champ of [s.nom, s.sert, s.auteur, s.licence, s.lien, s.usage]) assert.ok(champ && champ.length > 3, s.id);
    if (/Creative Commons/.test(s.licence)) assert.match(s.lienLicence ?? "", /^https:\/\/creativecommons\.org\/licenses\//, s.id);
  }
  assert.ok(ids.has("quran-align") && ids.has("everyayah") && ids.has("studio") && ids.has("synthese"));
  ok(`sources : ${SOURCES_AUDIO.length}, chacune avec son auteur, sa licence et son lien`);
}

console.log("\nTout est bon.");
