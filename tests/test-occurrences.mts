/** Vérifie la recherche par occurrences (npx tsx tests/test-occurrences.mts). */
import { analyserRequete, compter, construireVocabulaire, corriger, debutCommun, famille, normaliserAvecPositions, normaliserVite, passages, signature, suggerer, termesDe, toutesLesZones, trouver, finOrigine } from "../src/lib/occurrences-texte";
import { normaliser } from "../src/lib/recherche-texte";

let ok = 0;
let ko = 0;
function verifier(nom: string, condition: boolean, detail?: unknown) {
  if (condition) ok++;
  else {
    ko++;
    console.error(`✗ ${nom}`, detail ?? "");
  }
}
const n = (requete: string, texte: string) => termesDe(analyserRequete(requete)).reduce((s, t) => s + compter(normaliserVite(texte), t), 0);

// Normalisation : la même que celle de la recherche existante, plus les signes de translittération.
for (const t of ["Trinité, ÉGLISE œcuménique", "ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ", "أُولَٰئِكَ هُمُ ٱلْمُؤْمِنُونَ", "La Bible, l'été à Nicée"]) verifier(`normalisation « ${t} »`, normaliserVite(t) === normaliser(t), [normaliserVite(t), normaliser(t)]);
verifier("translittération", normaliserVite("ʿAlī, Tawḥīd, Qurʾān") === "ali, tawhid, quran");
for (const t of ["Trinité ٱلرَّحْمَـٰنِ œuvre ʿAlī ﷺ fin", "e\u0301te\u0301 𝔸 fin", "ΛΟΓΟΣ ἐν ἀρχῇ"]) {
  const { norme, origine } = normaliserAvecPositions(t);
  verifier(`positions « ${t} »`, norme === normaliserVite(t) && origine.length === norme.length && origine.every((x, i) => i === 0 || x >= origine[i - 1]), [norme, normaliserVite(t)]);
}

// Le mot, son pluriel, son féminin ; jamais un autre mot.
verifier("majuscules et accents", n("trinite", "La Trinité, la trinité et les TRINITÉS") === 3);
verifier("famille non comptée", n("trinité", "doctrine trinitaire, trinitarisme") === 0);
verifier("élision", n("islam", "l'islam, L’ISLAM, d'islam et islamique") === 3);
verifier("pluriel cherché", n("évangiles", "un évangile, des évangiles, l'évangéliste") === 2);
verifier("Jésus garde son s", n("jésus", "Jésus, Jesus, jésuite") === 2);
verifier("foi n'est pas fois", n("foi", "la foi, deux fois, ma foi") === 2);
verifier("Marie n'est pas mariée", n("marie", "Marie, mère de Jésus ; une femme mariée ; son mari") === 1);
verifier("féminin", n("musulman", "un musulman, une musulmane, des musulmans, des musulmanes") === 4);
verifier("féminin cherché", n("chrétienne", "chrétien, chrétienne, chrétiens, chrétiennes, christianisme") === 4);
verifier("dieu et dieux", n("dieu", "Dieu, des dieux, adieu") === 2);
verifier("mot collé", n("paul", "Paul, Pauline, saint Paul, épaule") === 2);
verifier("arabe sans voyelles", n("الرحمن", "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ") === 1);
verifier("arabe avec préfixe", n("كتاب", "ذَٰلِكَ ٱلْكِتَٰبُ وَبِٱلْكِتَابِ") >= 1);

// Expressions, références, exclusions, OU, questions en langage courant.
verifier("phrase exacte", n('"péché originel"', "Le péché originel. Les péchés originels. péché, originel") === 2, n('"péché originel"', "Le péché originel. Les péchés originels. péché, originel"));
verifier("référence", n("4:171", "Coran, 4:171 et 4 : 171, pas 14:171 ni 4:1711") === 2, n("4:171", "Coran, 4:171 et 4 : 171, pas 14:171 ni 4:1711"));
const q1 = analyserRequete("La Bible a-t-elle été falsifiée ?");
verifier("question courante", q1.groupes.length === 2 && q1.groupes[0][0].libelle === "Bible" && q1.groupes[1][0].libelle === "falsifiée", JSON.stringify(q1));
verifier("OU", analyserRequete("Jésus OU Issa").groupes.length === 1 && analyserRequete("Jésus OU Issa").groupes[0].length === 2);
verifier("Où en tête", analyserRequete("Où est né Jésus").groupes.map((g) => g[0].libelle).join() === "Jésus", JSON.stringify(analyserRequete("Où est né Jésus")));
verifier("exclusion", analyserRequete("évangile -paul").exclus.length === 1);
verifier("tiret intérieur", analyserRequete("Jean-Baptiste").groupes[0][0].mots.join() === "jean,baptiste");
verifier("rien que des petits mots", analyserRequete("que moi").groupes.length === 2);
verifier("vide", analyserRequete("  ?! ").groupes.length === 0);

// Passages : exacts, dans leur paragraphe, avec les accents d'origine.
const texte = "Un premier paragraphe sans rien.\nLe concile de Nicée (325) affirme que le Fils est de même substance. La Trinité n'y est pas encore complète, car la Trinité suppose aussi l'Esprit.\nAilleurs, la Trinité revient.";
const t = termesDe(analyserRequete("trinite"));
const p = passages(texte, t, 3);
verifier("deux passages", p.length === 2, p.length);
verifier("marques exactes", p.flatMap((x) => x.segments.filter((s) => s.marque).map((s) => s.texte)).join("|") === "Trinité|Trinité|Trinité", p);
verifier("reste dans le paragraphe", !p.some((x) => x.segments.map((s) => s.texte).join("").includes("\n")));
const ar = "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ";
verifier("passage arabe entier", passages(ar, termesDe(analyserRequete("الرحمن")))[0]?.segments.find((s) => s.marque)?.texte === "ٱلرَّحْمَـٰنِ", passages(ar, termesDe(analyserRequete("الرحمن"))));
{
  const { norme, origine } = normaliserAvecPositions(ar);
  const z = trouver(norme, t.length ? termesDe(analyserRequete("الرحيم"))[0] : t[0])[0];
  verifier("fin d'origine", ar.slice(origine[z[0]], finOrigine(ar, origine, z[1])) === "ٱلرَّحِيمِ");
}
verifier("signature", signature(normaliserVite("la Trinité, n'y est"), 3, 10) === "trinitenye" && debutCommun("trinitenye", "trinitexx") === 7);
verifier("sans chevauchement", toutesLesZones(normaliserVite("péché originel"), termesDe(analyserRequete('"péché originel" péché'))).length === 1);

// Vocabulaire.
const v = construireVocabulaire(["La Trinité. la trinité trinitaire trinitaires", "Trinité et Bible, bibles", "Muhammad"]);
verifier("nombre par mot", v.get("trinite")?.nombre === 3 && v.get("trinite")?.articles === 2);
verifier("suggestions", suggerer(v, "tri").map((x) => normaliserVite(x.mot)).join() === "trinite,trinitaire", suggerer(v, "tri"));
verifier("famille", famille(v, t[0]).map((x) => x.mot).join() === "trinitaire", famille(v, t[0]));
verifier("correction", corriger(v, "trinitée")?.mot.toLowerCase() === "trinité" && corriger(v, "muhamad")?.mot === "Muhammad" && corriger(v, "xyzxyz") === null);

// Vitesse : 500 articles de 12 000 caractères.
const gros = Array.from({ length: 500 }, (_, i) => normaliserVite(texte.repeat(60) + i));
const debut = performance.now();
let total = 0;
for (const g of gros) total += compter(g, t[0]);
const duree = performance.now() - debut;
verifier("vitesse", total === 500 * 180 && duree < 1500, { total, duree });

console.log(`${ok} vérifications réussies, ${ko} échec(s). Comptage de ${Math.round(gros.join("").length / 1e6)} Mo en ${Math.round(duree)} ms.`);
if (ko > 0) process.exit(1);
