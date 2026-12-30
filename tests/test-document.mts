// Vérifie le nettoyage des documents (protection contre l'injection) et le contrôle qualité.
// Lancer : npm run test:document
import { controlerDocument, nettoyerDocument, rencontresDuDocument, texteDuDocument } from "../src/lib/document-schema.ts";
import { ordreDeLecture } from "../src/lib/schemas/lecture";
import { morceauxAvecLiens, poserLiens, sansLiens } from "../src/lib/liens";
import { morceauxAvecRenvois, nouvelleCle, numeroterSources, poserNumeros, renvoisEnExposant } from "../src/lib/renvois.ts";

let echecs = 0;
const ok = (nom: string, cond: boolean, extra = "") => {
  console.log(`${cond ? "OK   " : "ECHEC"} ${nom} ${cond ? "" : extra}`);
  if (!cond) echecs++;
};
const json = (x: unknown) => JSON.stringify(x);

const piege = {
  type: "doc",
  content: [
    { type: "script", content: [{ type: "text", text: "alert(1)" }] },
    { type: "paragraph", attrs: { textAlign: "center", onclick: "alert(1)", style: "x" }, content: [
      { type: "text", text: "lien piégé", marks: [{ type: "link", attrs: { href: "javascript:alert(1)" } }] },
      { type: "text", text: "lien data", marks: [{ type: "link", attrs: { href: "data:text/html,<script>alert(1)</script>" } }] },
      { type: "text", text: "lien correct", marks: [{ type: "link", attrs: { href: "https://example.org/page", onmouseover: "x" } }] },
      { type: "text", text: "fluo", marks: [{ type: "surligne", attrs: { couleur: "red;background:url(x)" } }] },
      { type: "text", text: "inconnu", marks: [{ type: "iframe" }] },
      { type: "text", text: "<img src=x onerror=alert(1)>" },
    ] },
    { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "Titre" }] },
    { type: "hadith", attrs: { degre: "inventé", recueil: "Bukhari" } },
    { type: "source", attrs: { auteur: "A", ouvrage: "B", lien: "javascript:alert(1)" } },
    { type: "encadre", attrs: { type: "<script>" }, content: [{ type: "paragraph" }] },
  ],
};
const propre = nettoyerDocument(piege);
const s = json(propre);

ok("type inconnu (script) retiré", !s.includes("script\"") && !s.includes("alert(1)\"}]},{"));
ok("attributs inconnus (onclick, style) retirés", !s.includes("onclick") && !s.includes("style"));
ok("lien javascript: retiré", !s.includes("javascript:"));
ok("lien data: retiré", !s.includes("data:text"));
ok("lien https conservé, attribut inconnu retiré", s.includes("https://example.org/page") && !s.includes("onmouseover"));
ok("couleur de surligneur invalide remplacée", s.includes('"couleur":"jaune"') && !s.includes("url(x)"));
ok("marque inconnue retirée", !s.includes("iframe"));
ok("le texte reste du texte (jamais interprété)", s.includes("<img src=x onerror=alert(1)>"));
ok("niveau de titre 1 ramené à 2 (le titre de l'article est le seul niveau 1)", s.includes('"level":2'));
ok("degré de hadith inventé remplacé par « non précisé »", s.includes('"degre":""'));
ok("type d'encadré invalide remplacé", s.includes('"type":"point-cle"'));

// Document très profond (tentative de saturation)
let profond: Record<string, unknown> = { type: "paragraph" };
for (let i = 0; i < 500; i++) profond = { type: "blockquote", content: [profond] };
const tronque = json(nettoyerDocument({ type: "doc", content: [profond] }));
ok("profondeur limitée", (tronque.match(/blockquote/g) ?? []).length <= 40);

// Texte brut
const doc = {
  type: "doc",
  content: [
    { type: "paragraph", content: [{ type: "text", text: "Bonjour" }, { type: "note", attrs: { texte: "une note" } }] },
    { type: "verset", attrs: { reference: "2:255" }, content: [
      { type: "versetArabe", content: [{ type: "text", text: "نص" }] },
      { type: "versetTraduction", content: [{ type: "text", text: "Traduction" }] },
    ] },
  ],
};
const t = texteDuDocument(doc);
ok("texte brut : paragraphe, note, référence, arabe et traduction", ["Bonjour", "une note", "Coran, 2:255", "نص", "Traduction"].every((x) => t.includes(x)), t);

// Contrôle qualité
const alertes = controlerDocument({
  type: "doc",
  content: [
    { type: "verset", attrs: { reference: "" }, content: [{ type: "versetArabe" }, { type: "versetTraduction" }] },
    { type: "hadith", attrs: { degre: "" }, content: [{ type: "hadithArabe" }, { type: "hadithTraduction", content: [{ type: "text", text: "x" }] }] },
  ],
}).map((a) => a.cle);
ok("contrôle qualité : verset sans traduction ni référence, hadith sans degré ni recueil, aucune source",
  ["verset-traduction", "verset-reference", "hadith-degre", "hadith-recueil", "sans-source"].every((c) => alertes.includes(c)) && !alertes.includes("hadith-traduction"),
  alertes.join(","));


// ---------- Sources et renvois ----------
const src = (cle: string, auteur: string) => ({ type: "source", attrs: { cle, auteur, ouvrage: "Livre", edition: "", page: "", lien: null } });
const phrase = (...renvois: string[]) => ({ type: "paragraph", content: [{ type: "text", text: "Une phrase" }, ...renvois.map((source) => ({ type: "renvoi", attrs: { source } })), { type: "text", text: "." }] });
const avecRenvois = {
  type: "doc",
  content: [
    phrase("beta"),
    { type: "schema", attrs: { donnees: { genre: "matrice", titre: "Tableau", positions: ["P"], criteres: ["C[^alpha]"], cellules: [[{ valeur: "oui", note: "vu[^gamma]" }]] } } },
    phrase("alpha", "beta"),
    src("alpha", "Alpha"),
    src("beta", "Beta"),
    src("gamma", "Gamma"),
    src("", "Delta"),
    { type: "paragraph" },
  ],
};
const nets = nettoyerDocument(avecRenvois);
const numeros = numeroterSources(rencontresDuDocument(nets));
ok("les sources se numérotent dans l'ordre où le texte les appelle, tableaux compris", json([...numeros.parCle]) === json([["alpha", 2], ["beta", 1], ["gamma", 3]]), json([...numeros.parCle]));
ok("une source que rien n'appelle vient en dernier", [...numeros.parNoeud].at(-1)?.[0].attrs?.auteur === "Delta" && numeros.parNoeud.size === 4);
ok("un renvoi n'ajoute rien au texte de recherche", !texteDuDocument(nets).includes("[^") && texteDuDocument(nets).startsWith("Une phrase."), texteDuDocument(nets));
ok("contrôle qualité : la source sans renvoi est signalée, et elle seule", controlerDocument(nets).filter((a) => a.cle === "source-renvoi").length === 1 && !controlerDocument(nets).some((a) => a.cle === "renvoi-perdu"));
ok("contrôle qualité : un renvoi sans source est signalé", controlerDocument({ type: "doc", content: [phrase("perdue"), src("alpha", "Alpha")] }).some((a) => a.cle === "renvoi-perdu"));
ok("une source d'avant les renvois garde sa forme exacte", !json(nettoyerDocument({ type: "doc", content: [{ type: "source", attrs: { auteur: "A", ouvrage: "B" } }] })).includes("cle"));
ok("clé de source inventée refusée", !json(nettoyerDocument({ type: "doc", content: [src("<b>", "A")] })).includes("<b>"));
const dejaVus = new Map<number, number>();
const pose = poserNumeros("vu[^gamma], et lu[^absente].", numeros.parCle, (n) => (dejaVus.set(n, (dejaVus.get(n) ?? 0) + 1), dejaVus.get(n)!));
ok("texte nu : la clé devient un numéro, la clé inconnue disparaît", pose === "vu[^3-1], et lu.", pose);
ok("texte nu : découpé en texte et en numéros", json(morceauxAvecRenvois(pose)) === json(["vu", { numero: 3, rang: 1 }, ", et lu."]));
ok("dessin : le numéro devient un petit chiffre", renvoisEnExposant("vu[^12-1][^3-2] ici[^cle]") === "vu¹²\u202f³ ici", renvoisEnExposant("vu[^12-1][^3-2] ici[^cle]"));
const ID = "0f8fad5b-d9cb-469f-a165-70867728950e";
const lies = poserLiens("Voir [[Sébéos : un témoin]], puis [[Le Coran|ce dossier]] et [[Pas encore écrit]].", { "Sébéos : un témoin": { id: ID, titre: "Sébéos : un témoin" }, "Le Coran": { id: ID, titre: "Le Coran" } });
ok("texte nu : un lien porte l'article trouvé, un titre sans article ne garde que son texte", lies === `Voir [[@${ID}|Sébéos : un témoin]], puis [[@${ID}|ce dossier]] et Pas encore écrit.`, lies);
ok("texte nu : découpé en texte et en liens", json(morceauxAvecLiens(lies)) === json(["Voir ", { id: ID, texte: "Sébéos : un témoin" }, ", puis ", { id: ID, texte: "ce dossier" }, " et Pas encore écrit."]));
ok("dessin : un lien, posé ou non, se réduit à son texte", sansLiens(lies) === "Voir Sébéos : un témoin, puis ce dossier et Pas encore écrit." && sansLiens("[[Le Coran|ce dossier]]") === "ce dossier", sansLiens(lies));
const noeud = (id: string, forme: string) => ({ id, texte: id, x: 0, y: 0, forme, teinte: "or", role: "", article: "", lien: "", commentaire: "", replie: false });
const fleche = (de: string, vers: string, texte: string) => ({ id: `${de}${vers}`, de, vers, texte, nature: "", trait: "plein", fleche: true });
const lus = ordreDeLecture({ noeuds: [noeud("a", "losange"), noeud("b", "losange"), noeud("fin", "rectangle")], liens: [fleche("a", "fin", "non"), fleche("a", "b", "oui"), fleche("b", "fin", "oui")] } as unknown as Parameters<typeof ordreDeLecture>[0]);
ok("schéma lu : une conclusion se lit au bout de chaque question, avec sa réponse", json(lus.departs[0][0].branches.map((x) => x.map((e) => [e.noeud.id, e.lien]))) === json([[["fin", "non"]], [["b", "oui"]]]) && json(lus.departs[0][0].branches[1][0].branches.map((x) => [x[0].noeud.id, x[0].lien, x[0].renvoi])) === json([["fin", "oui", false]]), json(lus.departs));
ok("clé lisible et libre pour une nouvelle source", nouvelleCle("Ibn Kathīr", new Set(["ibn-kathir"])) === "ibn-kathir-2" && nouvelleCle("ʿUmar", new Set()) === "umar");

console.log(echecs === 0 ? "\nTous les tests du format des documents passent." : `\n${echecs} test(s) en échec.`);
process.exit(echecs === 0 ? 0 : 1);
