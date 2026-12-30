/** Vérifie la lecture des traductions d'images (npx tsx tests/test-traduction.mts). */
import { lireFichierTraductions, lireTexteTraduit, origineTraduction, traductionEnClair, type Morceau } from "../src/lib/traduction";

let ok = 0;
let ko = 0;
function verifier(nom: string, condition: boolean, detail?: unknown) {
  if (condition) ok++;
  else {
    ko++;
    console.error(`✗ ${nom}`, detail === undefined ? "" : JSON.stringify(detail));
  }
}
const lignes = (t: string): Morceau[][] => {
  const b = lireTexteTraduit(t).blocs[0];
  return b && "lignes" in b ? b.lignes : [];
};

verifier("langues", lireTexteTraduit("[anglais, hébreu]\n\nTexte").langues.join("+") === "anglais+hébreu");
verifier("sans langue : tout est du texte", lireTexteTraduit("Texte\nsuite").blocs.length === 1 && lireTexteTraduit("Texte").langues.length === 0);
verifier("un crochet dans le texte n'est pas une langue", lireTexteTraduit("[1] Voir la page 12.").langues.length === 0);
verifier("origine", origineTraduction(["anglais"]) === "Traduit de l'anglais");
verifier("origine de trois langues", origineTraduction(["hébreu", "grec", "latin"]) === "Traduit de l'hébreu, du grec et du latin", origineTraduction(["hébreu", "grec", "latin"]));
verifier("h aspiré", origineTraduction(["hongrois"]) === "Traduit du hongrois");
verifier("sans langue connue", origineTraduction([]) === "Traduction en français");

const fluo = lignes("Avant ==surligné== après")[0];
verifier("surligné jaune par défaut", fluo.length === 3 && fluo[1].t === "fluo" && fluo[1].c === "jaune", fluo);
const vert = lignes("==vert|mot==")[0][0];
verifier("surligné vert", vert.t === "fluo" && vert.c === "vert" && traductionEnClair("==vert|mot==") === "mot", vert);
const imbrique = lignes("==Un __rouge|deux__ *trois*==")[0][0];
verifier("souligné dans un surligné", imbrique.t === "fluo" && imbrique.e.some((x) => x.t === "trait" && x.c === "rouge") && imbrique.e.some((x) => x.t === "italique"), imbrique);
const rangs = lireTexteTraduit("==a== puis ==b==\n\n__c__");
verifier("le feutre suit l'ordre de lecture", rangs.marques === 3);
verifier("gras dans un italique", traductionEnClair("*un **deux** trois*") === "un deux trois");
const double = lignes("***Fatḥ al-Mubdī*** suite")[0];
verifier("gras et italique ensemble", double[0].t === "gras" && double[0].e[0].t === "italique" && traductionEnClair("***Fatḥ al-Mubdī*** suite") === "Fatḥ al-Mubdī suite", double);
verifier("deux appels de note ne font pas un italique", traductionEnClair("le plus sacré.* Il fut réparé.* Puis *vrai* mot") === "le plus sacré.* Il fut réparé.* Puis vrai mot", traductionEnClair("le plus sacré.* Il fut réparé.* Puis *vrai* mot"));
verifier("appel de note dans un surligné", traductionEnClair("==les Arabes ».*== ==orange|Ces mots==") === "les Arabes ».* Ces mots", traductionEnClair("==les Arabes ».*== ==orange|Ces mots=="));
verifier("italique après une apostrophe", lignes("l'*oikoumenē* habitée")[0].some((x) => x.t === "italique"));
verifier("signe jamais refermé", traductionEnClair("2 * 3 = 6 et a == b") === "2 * 3 = 6 et a == b", traductionEnClair("2 * 3 = 6 et a == b"));
verifier("crochets simples gardés", traductionEnClair("Il dit [à Pierre] : va") === "Il dit [à Pierre] : va");
verifier("encadré", lignes("[[bleu|mot]]")[0][0].t === "cadre");
verifier("précision du traducteur", traductionEnClair("*tawātur* {transmission massive}") === "tawātur [transmission massive]");

const types = lireTexteTraduit("[latin]\n\n# Titre\n\nTexte\n\n> citation\n\n- un\n- deux\n\n3. trois\n4. quatre\n\n---\n\n| a | b |\n| c | d |\n\n^ 1. note\n^ 2. autre").blocs.map((b) => b.t);
verifier("blocs", types.join(" ") === "titre paragraphe citation puces numeros separation tableau note", types);
const tableau = lireTexteTraduit("| ==vert|a== | b |").blocs[0];
verifier("couleur dans un tableau", tableau.t === "tableau" && tableau.rangees[0].length === 2, tableau);
const souligne = lireTexteTraduit("| a | __rouge|b__ | [[bleu|c]] |").blocs[0];
verifier("souligné et cadre de couleur dans un tableau", souligne.t === "tableau" && souligne.rangees[0].length === 3, souligne);
const numeros = lireTexteTraduit("12. douze\n13. treize").blocs[0];
verifier("la liste garde son premier numéro", numeros.t === "numeros" && numeros.debut === 12);
verifier("texte vide", lireTexteTraduit("").blocs.length === 0 && traductionEnClair("[grec]") === "");

verifier("fichier abîmé", !lireFichierTraductions("{").ok);
verifier("autre fichier", !lireFichierTraductions('{"format":"haqqreason-fonds"}').ok);
const f = lireFichierTraductions('{"format":"haqqreason-traductions","version":1,"traductions":{"AB":" texte ","x":3}}');
verifier("fichier lu", f.ok && f.lignes.length === 1 && f.lignes[0].id === "ab" && f.lignes[0].texte === "texte", f);

console.log(`Traductions : ${ok} vérifications réussies, ${ko} en échec`);
if (ko > 0) process.exit(1);
