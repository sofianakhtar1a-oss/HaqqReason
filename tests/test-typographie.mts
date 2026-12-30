/** Vérifie les espaces insécables des titres et l'empreinte d'un texte (npx tsx tests/test-typographie.mts). */
import { empreinteTexte } from "../src/lib/editeur/empreinte";
import { insecables } from "../src/lib/typographie";

let ok = 0;
let ko = 0;
function verifier(nom: string, condition: boolean, detail?: unknown) {
  if (condition) ok++;
  else {
    ko++;
    console.error(`✗ ${nom}`, detail ?? "");
  }
}

const nb = "\u00a0";
verifier("deux-points et point d'interrogation", insecables("Jean 1:1 : un dieu ?") === `Jean 1:1${nb}: un dieu${nb}?`);
verifier("guillemets", insecables("Le « Fils de l'homme » !") === `Le «${nb}Fils de l'homme${nb}»${nb}!`);
verifier("point-virgule", insecables("un ; deux") === `un${nb}; deux`);
verifier("une référence n'est pas coupée", insecables("Genèse 17:20") === "Genèse 17:20");
verifier("déjà insécable : rien ne change", insecables(`Qui${nb}?`) === `Qui${nb}?`);
verifier("texte vide", insecables("") === "");

const p = (texte?: string) => ({ type: "paragraph", ...(texte ? { content: [{ type: "text", text: texte }] } : {}) });
const source = { type: "source", attrs: { cle: "a" } };
const doc = (...content: unknown[]) => ({ type: "doc", content });
verifier("la ligne vide ajoutée à la fin ne compte pas", empreinteTexte(doc(p("Bonjour"), source, p())) === empreinteTexte(doc(p("Bonjour"), source)));
verifier("plusieurs lignes vides non plus", empreinteTexte(doc(source, p(), { type: "paragraph", content: [] })) === empreinteTexte(doc(source)));
verifier("une ligne vide au milieu compte", empreinteTexte(doc(p("a"), p(), p("b"))) !== empreinteTexte(doc(p("a"), p("b"))));
verifier("un mot changé compte", empreinteTexte(doc(p("a"))) !== empreinteTexte(doc(p("b"))));
verifier("un dernier paragraphe écrit compte", empreinteTexte(doc(source, p("fin"))) !== empreinteTexte(doc(source)));
verifier("document vide", empreinteTexte(doc()) === "[]" && empreinteTexte(null) === "[]");

console.log(`${ok} vérifications réussies, ${ko} échec(s).`);
if (ko > 0) process.exit(1);
