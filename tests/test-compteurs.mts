/** Vérifie le compte affiché sur les dossiers (npx tsx tests/test-compteurs.mts). */
import { avecDescendantes, contenuDuBloc, cumulerContenus, type Compteur } from "../src/lib/compteurs";

let ok = 0;
let ko = 0;
function verifier(nom: string, condition: boolean, detail?: unknown) {
  if (condition) ok++;
  else {
    ko++;
    console.error(`✗ ${nom}`, detail ?? "");
  }
}

const arbre = [
  { id: "coran", parent_id: null },
  { id: "histoire", parent_id: "coran" },
  { id: "manuscrits", parent_id: "coran" },
  { id: "sanaa", parent_id: "manuscrits" },
  { id: "sunna", parent_id: null },
];
const directs = new Map<string, Compteur>([
  ["coran", { sous_categories: 2, articles: 1 }],
  ["histoire", { sous_categories: 0, articles: 5 }],
  ["manuscrits", { sous_categories: 1, articles: 3 }],
  ["sanaa", { sous_categories: 0, articles: 2 }],
  ["sunna", { sous_categories: 0, articles: 4 }],
]);

verifier("descendantes", avecDescendantes(["coran"], arbre).sort().join() === "coran,histoire,manuscrits,sanaa");
verifier("sans doublon", avecDescendantes(["coran", "manuscrits"], arbre).length === 4);
const total = cumulerContenus(["coran", "manuscrits", "sunna", "inconnue"], arbre, directs);
verifier("toute la branche", total.get("coran")?.articles === 11, total.get("coran"));
verifier("sous-catégories directes seulement", total.get("coran")?.sous_categories === 2);
verifier("niveau intermédiaire", total.get("manuscrits")?.articles === 5);
verifier("sans sous-dossier", total.get("sunna")?.articles === 4);
verifier("catégorie sans compte", !total.has("inconnue"));
const boucle = [
  { id: "a", parent_id: "b" },
  { id: "b", parent_id: "a" },
];
verifier("une boucle ne bloque pas", avecDescendantes(["a"], boucle).length === 2);
verifier("porte vide", contenuDuBloc(0, 0) === "Bientôt disponible");
verifier("porte sans article", contenuDuBloc(2, 0) === "2 catégories");
verifier("singulier", contenuDuBloc(1, 1) === "1 catégorie, 1 article");
verifier("pluriel", contenuDuBloc(9, 97) === "9 catégories, 97 articles");

console.log(`${ok} vérifications réussies, ${ko} en échec`);
process.exit(ko ? 1 : 0);
