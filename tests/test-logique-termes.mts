/*
 * Les tests de la logique des termes : syllogistique, cadres d'argumentation de Dung, logique de description ALC.
 */
import * as S from "../src/lib/logique-formelle/semantique/syllogistique";
import * as G from "../src/lib/logique-formelle/semantique/argumentation";
import * as D from "../src/lib/logique-formelle/semantique/description";
import { analyser } from "../src/lib/logique-formelle/syntaxe/analyseur";
import { satisfait, type Structure } from "../src/lib/logique-formelle/semantique/premier-ordre";

let echecs = 0;
let total = 0;
export function verifier(nom: string, ok: boolean, detail = "") {
  total++;
  if (!ok) {
    echecs++;
    console.error(`✗ ${nom}${detail ? ` — ${detail}` : ""}`);
  }
}
const egal = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const verifierEgal = (nom: string, a: unknown, b: unknown) => verifier(nom, egal(a, b), `obtenu ${JSON.stringify(a)}, attendu ${JSON.stringify(b)}`);

/* =====================================================================
 *  1. Syllogistique
 * ===================================================================== */

/* ---------- Lecture, qualité, quantité, distribution ---------- */

verifierEgal("lecture A", S.lire(S.A("homme", "mortel")), "Tout homme est mortel");
verifierEgal("lecture E", S.lire(S.E("S", "P")), "Aucun S n'est P");
verifierEgal("lecture I", S.lire(S.I("S", "P")), "Quelque S est P");
verifierEgal("lecture O", S.lire(S.O("S", "P")), "Quelque S n'est pas P");
{
  const lecture = (t: string) => {
    const r = S.analyserCategorique(t);
    return r.ok ? r.valeur : null;
  };
  verifierEgal("analyse « Tous les hommes sont mortels »", lecture("Tous les hommes sont mortels"), { type: "A", sujet: "hommes", predicat: "mortels" });
  verifierEgal("analyse « Aucun chat n'est un chien »", lecture("Aucun chat n'est un chien"), { type: "E", sujet: "chat", predicat: "un chien" });
  verifierEgal("analyse « Certains oiseaux ne sont pas des volants »", lecture("Certains oiseaux ne sont pas des volants")?.type, "O");
  verifierEgal("analyse « Quelque S est P. »", lecture("Quelque S est P."), { type: "I", sujet: "S", predicat: "P" });
  verifier("analyse refuse une phrase quelconque", lecture("Il pleut") === null);
  verifierEgal("lire puis analyser est l'identité", [S.A("S", "P"), S.E("S", "P"), S.I("S", "P"), S.O("S", "P")].map((c) => lecture(S.lire(c))), [S.A("S", "P"), S.E("S", "P"), S.I("S", "P"), S.O("S", "P")]);
}
verifierEgal("qualités", (["A", "E", "I", "O"] as const).map((t) => S.qualite({ type: t, sujet: "S", predicat: "P" })), ["affirmative", "négative", "affirmative", "négative"]);
verifierEgal("quantités", (["A", "E", "I", "O"] as const).map((t) => S.quantite({ type: t, sujet: "S", predicat: "P" })), ["universelle", "universelle", "particulière", "particulière"]);
verifierEgal("distribution A", S.termesDistribues(S.A("S", "P")), { sujet: true, predicat: false });
verifierEgal("distribution E", S.termesDistribues(S.E("S", "P")), { sujet: true, predicat: true });
verifierEgal("distribution I", S.termesDistribues(S.I("S", "P")), { sujet: false, predicat: false });
verifierEgal("distribution O", S.termesDistribues(S.O("S", "P")), { sujet: false, predicat: true });
verifierEgal("complément et double complément", [S.complement("P"), S.complement("non-P")], ["non-P", "P"]);

/* ---------- Carré des oppositions ---------- */

{
  const rel = (a: S.TypeCat, b: S.TypeCat, p: S.PointDeVue) => S.relationEntre(a, b, p).relation;
  verifierEgal("A–O contradictoires (traditionnel)", rel("A", "O", "traditionnel"), "contradictoires");
  verifierEgal("E–I contradictoires (traditionnel)", rel("E", "I", "traditionnel"), "contradictoires");
  verifierEgal("A–O contradictoires (booléen)", rel("A", "O", "booleen"), "contradictoires");
  verifierEgal("E–I contradictoires (booléen)", rel("E", "I", "booleen"), "contradictoires");
  verifierEgal("A–E contraires (traditionnel)", rel("A", "E", "traditionnel"), "contraires");
  verifierEgal("I–O subcontraires (traditionnel)", rel("I", "O", "traditionnel"), "subcontraires");
  verifierEgal("A–I subalternes (traditionnel)", S.relationEntre("A", "I", "traditionnel").implique, "A");
  verifierEgal("E–O subalternes (traditionnel)", S.relationEntre("E", "O", "traditionnel").implique, "E");
  verifierEgal("A–E plus contraires (booléen)", rel("A", "E", "booleen"), "indépendantes");
  verifierEgal("I–O plus subcontraires (booléen)", rel("I", "O", "booleen"), "indépendantes");
  verifierEgal("A–I plus subalternes (booléen)", rel("A", "I", "booleen"), "indépendantes");
  verifierEgal("E–O plus subalternes (booléen)", rel("E", "O", "booleen"), "indépendantes");
  verifierEgal("le carré compte six relations", S.carreDesOppositions("traditionnel").length, 6);
  verifierEgal("une proposition est équivalente à elle-même", rel("A", "A", "booleen"), "équivalentes");
  verifierEgal("A vraie (traditionnel)", S.inferencesDuCarre("A", true, "traditionnel"), { A: "vrai", E: "faux", I: "vrai", O: "faux" });
  verifierEgal("A fausse (traditionnel)", S.inferencesDuCarre("A", false, "traditionnel"), { A: "faux", E: "indéterminé", I: "indéterminé", O: "vrai" });
  verifierEgal("I vraie (traditionnel)", S.inferencesDuCarre("I", true, "traditionnel"), { A: "indéterminé", E: "faux", I: "vrai", O: "indéterminé" });
  verifierEgal("I fausse (traditionnel)", S.inferencesDuCarre("I", false, "traditionnel"), { A: "faux", E: "vrai", I: "faux", O: "vrai" });
  verifierEgal("E vraie (traditionnel)", S.inferencesDuCarre("E", true, "traditionnel"), { A: "faux", E: "vrai", I: "faux", O: "vrai" });
  verifierEgal("O fausse (traditionnel)", S.inferencesDuCarre("O", false, "traditionnel"), { A: "vrai", E: "faux", I: "vrai", O: "faux" });
  verifierEgal("A vraie (booléen)", S.inferencesDuCarre("A", true, "booleen"), { A: "vrai", E: "indéterminé", I: "indéterminé", O: "faux" });
  verifierEgal("E fausse (booléen)", S.inferencesDuCarre("E", false, "booleen"), { A: "indéterminé", E: "faux", I: "vrai", O: "indéterminé" });
}

/* ---------- Inférences immédiates ---------- */

{
  const inf = (n: S.NomInference, t: S.TypeCat) => S.inferer(n, { type: t, sujet: "S", predicat: "P" });
  const vb = (n: S.NomInference) => (["A", "E", "I", "O"] as const).map((t) => [inf(n, t).valideBooleen, inf(n, t).valideTraditionnel]);
  verifierEgal("conversion simple A, E, I, O", vb("conversion simple"), [[false, false], [true, true], [true, true], [false, false]]);
  verifierEgal("conversion par accident A, E, I, O", vb("conversion par accident"), [[false, true], [false, true], [false, false], [false, false]]);
  verifierEgal("obversion toujours valide", vb("obversion"), [[true, true], [true, true], [true, true], [true, true]]);
  verifierEgal("contraposition complète A, E, I, O", vb("contraposition complète"), [[true, true], [false, false], [false, false], [true, true]]);
  verifierEgal("contraposition partielle A, E, I, O", vb("contraposition partielle"), [[true, true], [false, true], [false, false], [true, true]]);
  verifierEgal("conversion simple de E", inf("conversion simple", "E").vers, S.E("P", "S"));
  verifierEgal("conversion par accident de A", inf("conversion par accident", "A").vers, S.I("P", "S"));
  verifierEgal("conversion par accident de E", inf("conversion par accident", "E").vers, S.O("P", "S"));
  verifier("conversion par accident de I impossible", inf("conversion par accident", "I").vers === null);
  verifierEgal("présupposition de la conversion par accident de A", inf("conversion par accident", "A").presupposition, ["S"]);
  verifierEgal("présupposition de la conversion par accident de E", inf("conversion par accident", "E").presupposition, ["P"]);
  verifierEgal("obverse de A", inf("obversion", "A").vers, S.E("S", "non-P"));
  verifierEgal("obverse de E", inf("obversion", "E").vers, S.A("S", "non-P"));
  verifierEgal("obverse de I", inf("obversion", "I").vers, S.O("S", "non-P"));
  verifierEgal("obverse de O", inf("obversion", "O").vers, S.I("S", "non-P"));
  verifierEgal("obverse de l'obverse", S.obverser(S.obverser(S.A("S", "P"))), S.A("S", "P"));
  verifierEgal("contraposée complète de A", inf("contraposition complète", "A").vers, S.A("non-P", "non-S"));
  verifierEgal("contraposée complète de O", inf("contraposition complète", "O").vers, S.O("non-P", "non-S"));
  verifierEgal("contraposée partielle de A", inf("contraposition partielle", "A").vers, S.E("non-P", "S"));
  verifierEgal("contraposée partielle de E", inf("contraposition partielle", "E").vers, S.I("non-P", "S"));
  verifierEgal("contraposée partielle de O", inf("contraposition partielle", "O").vers, S.I("non-P", "S"));
  verifier("les remarques sont rédigées", inf("conversion simple", "A").remarque.startsWith("Invalide"));
}

/* ---------- Analyse des syllogismes : termes, figure, mode ---------- */

const sy = (mode: string, figure: S.Figure) => S.construireSyllogisme(mode, figure);
{
  const an = (s: S.Syllogisme) => {
    const r = S.analyserSyllogisme(s);
    return r.ok ? r.valeur : null;
  };
  const barbara = S.construireSyllogisme("AAA", 1, { S: "Grec", P: "mortel", M: "homme" });
  verifierEgal("termes de Barbara", an(barbara), { majeur: "mortel", mineur: "Grec", moyen: "homme", figure: 1, mode: "AAA" });
  verifierEgal("figures des quatre schémas", ([1, 2, 3, 4] as const).map((f) => an(sy("AAA", f))?.figure), [1, 2, 3, 4]);
  verifierEgal("mode d'un syllogisme", an(sy("EIO", 2))?.mode, "EIO");
  verifierEgal("lecture d'un syllogisme", S.ecrireSyllogisme(barbara), "Tout homme est mortel. Tout Grec est homme. Donc tout Grec est mortel.");
  const quatre = S.analyserSyllogisme({ majeure: S.A("M", "P"), mineure: S.A("S", "N"), conclusion: S.A("S", "P") });
  verifier("quatre termes refusés", !quatre.ok && quatre.erreur.includes("quatre termes"));
  const mauvaise = S.analyserSyllogisme({ majeure: S.A("S", "M"), mineure: S.A("P", "M"), conclusion: S.A("S", "P") });
  verifier("majeure sans le terme majeur refusée", !mauvaise.ok && mauvaise.erreur.includes("majeure"));
  const sans = S.analyserSyllogisme({ majeure: S.A("M", "P"), mineure: S.A("S", "P"), conclusion: S.A("S", "P") });
  verifier("pas de moyen terme refusé", !sans.ok);
  verifier("construire ↔ analyser sur les 256 combinaisons", S.tousLesModes().every((e) => { const a = an(e.syllogisme); return !!a && a.mode === e.mode && a.figure === e.figure; }));
}

/* ---------- 256 combinaisons, 15 et 24 modes valides ---------- */

{
  const t = S.tousLesModes();
  verifierEgal("256 combinaisons", t.length, 256);
  verifierEgal("256 combinaisons distinctes", new Set(t.map((e) => `${e.mode}${e.figure}`)).size, 256);
  verifierEgal("exactement 15 modes valides (booléen)", t.filter((e) => e.valideBooleen).length, 15);
  verifierEgal("exactement 24 modes valides (traditionnel)", t.filter((e) => e.valideTraditionnel).length, 24);
  verifier("les 15 sont parmi les 24", t.every((e) => !e.valideBooleen || e.valideTraditionnel));
  verifierEgal("les 9 affaiblis", t.filter((e) => e.valideTraditionnel && !e.valideBooleen).map((e) => e.nom).sort(), ["Barbari", "Bramantip", "Calemos", "Camestros", "Celaront", "Cesaro", "Darapti", "Felapton", "Fesapo"]);
  verifier("tous les modes valides ont un nom", t.filter((e) => e.valideTraditionnel).every((e) => e.nom !== null));
  verifier("les modes nommés sont exactement les valides", t.filter((e) => e.nom !== null).every((e) => e.valideTraditionnel));
  verifierEgal("15 valides par figure (4, 4, 4, 3)", [1, 2, 3, 4].map((f) => t.filter((e) => e.figure === f && e.valideBooleen).length), [4, 4, 4, 3]);
  verifierEgal("24 valides par figure (6, 6, 6, 6)", [1, 2, 3, 4].map((f) => t.filter((e) => e.figure === f && e.valideTraditionnel).length), [6, 6, 6, 6]);
  const enum2 = (pdv: S.PointDeVue) => t.every((e) => S.consequenceCategorique([e.syllogisme.majeure, e.syllogisme.mineure], e.syllogisme.conclusion, pdv, ["S", "P", "M"]).valide === (pdv === "booleen" ? e.valideBooleen : e.valideTraditionnel));
  verifier("énumération des modèles = lecture des diagrammes (booléen)", enum2("booleen"));
  verifier("énumération des modèles = lecture des diagrammes (traditionnel)", enum2("traditionnel"));
  const regles = (pdv: S.PointDeVue) => t.every((e) => S.valideParRegles(e.syllogisme, pdv) === (pdv === "booleen" ? e.valideBooleen : e.valideTraditionnel));
  verifier("les règles s'accordent avec Venn sur les 256 (booléen)", regles("booleen"));
  verifier("les règles s'accordent avec Venn sur les 256 (traditionnel)", regles("traditionnel"));
  verifier("tout mode invalide a une violation non dérivée (booléen)", t.filter((e) => !e.valideBooleen).every((e) => S.violationsDesRegles(e.syllogisme, "booleen").some((v) => !v.derivee)));
  verifier("tout mode invalide a une violation non dérivée (traditionnel)", t.filter((e) => !e.valideTraditionnel).every((e) => S.violationsDesRegles(e.syllogisme, "traditionnel").some((v) => !v.derivee)));
  verifier("une conclusion universelle exige deux prémisses universelles", t.filter((e) => e.valideBooleen && e.syllogisme.conclusion.type !== "I" && e.syllogisme.conclusion.type !== "O").every((e) => S.estUniverselle(e.syllogisme.majeure) && S.estUniverselle(e.syllogisme.mineure) || e.syllogisme.conclusion.type === "I" || e.syllogisme.conclusion.type === "O"));
  verifier("jamais deux prémisses particulières valides", t.filter((e) => e.valideTraditionnel).every((e) => S.estUniverselle(e.syllogisme.majeure) || S.estUniverselle(e.syllogisme.mineure)));
  verifier("jamais deux prémisses négatives valides", t.filter((e) => e.valideTraditionnel).every((e) => S.estAffirmative(e.syllogisme.majeure) || S.estAffirmative(e.syllogisme.mineure)));
  verifierEgal("présupposition de Barbari", t.find((e) => e.nom === "Barbari")?.presupposition, ["S"]);
  verifierEgal("présupposition de Celaront", t.find((e) => e.nom === "Celaront")?.presupposition, ["S"]);
  verifierEgal("présupposition de Cesaro", t.find((e) => e.nom === "Cesaro")?.presupposition, ["S"]);
  verifierEgal("présupposition de Camestros", t.find((e) => e.nom === "Camestros")?.presupposition, ["S"]);
  verifierEgal("présupposition de Calemos", t.find((e) => e.nom === "Calemos")?.presupposition, ["S"]);
  verifierEgal("présupposition de Darapti", t.find((e) => e.nom === "Darapti")?.presupposition, ["M"]);
  verifierEgal("présupposition de Felapton", t.find((e) => e.nom === "Felapton")?.presupposition, ["M"]);
  verifierEgal("présupposition de Fesapo", t.find((e) => e.nom === "Fesapo")?.presupposition, ["M"]);
  verifierEgal("présupposition de Bramantip", t.find((e) => e.nom === "Bramantip")?.presupposition, ["P"]);
}

/* ---------- Noms mnémotechniques ---------- */

{
  verifierEgal("24 noms", S.NOMS_MNEMONIQUES.length, 24);
  verifierEgal("noms de la figure 1", S.NOMS_MNEMONIQUES.filter((n) => n.figure === 1).map((n) => n.nom), ["Barbara", "Celarent", "Darii", "Ferio", "Barbari", "Celaront"]);
  verifierEgal("nom de AAA en figure 1", S.nomDuMode("AAA", 1), "Barbara");
  verifierEgal("nom de EIO en figure 3", S.nomDuMode("EIO", 3), "Ferison");
  verifierEgal("nom de AEE en figure 4", S.nomDuMode("AEE", 4), "Camenes");
  verifierEgal("AAA en figure 2 n'a pas de nom", S.nomDuMode("AAA", 2), null);
  verifierEgal("mode de Baroco", S.modeDuNom("baroco")?.mode, "AOO");
  verifierEgal("figure de Bocardo", S.modeDuNom("Bocardo")?.figure, 3);
  verifierEgal("lettres de Camestres", S.lireNom("Camestres")?.lettres.map((l) => `${l.lettre}${l.proposition}`), ["m0", "s1", "s2"]);
  verifierEgal("lettres de Cesare", S.lireNom("Cesare")?.lettres.map((l) => `${l.lettre}${l.proposition}`), ["s0"]);
  verifierEgal("lettres de Baroco", S.lireNom("Baroco")?.lettres.map((l) => `${l.lettre}${l.proposition}`), ["c1"]);
  verifierEgal("lettres de Bocardo", S.lireNom("Bocardo")?.lettres.map((l) => `${l.lettre}${l.proposition}`), ["c0"]);
  verifierEgal("lettres de Darapti", S.lireNom("Darapti")?.lettres.map((l) => `${l.lettre}${l.proposition}`), ["p1"]);
  verifierEgal("lettres de Bramantip", S.lireNom("Bramantip")?.lettres.map((l) => `${l.lettre}${l.proposition}`), ["m0", "p2"]);
  verifierEgal("initiale et mode visé de Festino", [S.lireNom("Festino")?.initiale, S.lireNom("Festino")?.modeVise], ["F", "Ferio"]);
  verifierEgal("Barbara n'a aucune lettre", S.lireNom("Barbara")?.lettres, []);
  verifier("nom inconnu", S.lireNom("Barbaro") === null);
  for (const n of S.NOMS_MNEMONIQUES) {
    const r = S.reduireALaPremiereFigure(n.nom);
    verifier(`réduction de ${n.nom} à la première figure`, r.ok && !!r.reduit, r.etapes.join(" | "));
  }
  verifierEgal("Cesare se réduit à Celarent", S.reduireALaPremiereFigure("Cesare").cible, "Celarent");
  verifierEgal("Camestres se réduit à Celarent", S.reduireALaPremiereFigure("Camestres").cible, "Celarent");
  verifierEgal("Festino se réduit à Ferio", S.reduireALaPremiereFigure("Festino").cible, "Ferio");
  verifierEgal("Baroco se réduit à Barbara", S.reduireALaPremiereFigure("Baroco").cible, "Barbara");
  verifierEgal("Bocardo se réduit à Barbara", S.reduireALaPremiereFigure("Bocardo").cible, "Barbara");
  verifierEgal("Datisi se réduit à Darii", S.reduireALaPremiereFigure("Datisi").cible, "Darii");
  verifierEgal("Felapton se réduit à Ferio", S.reduireALaPremiereFigure("Felapton").cible, "Ferio");
  verifierEgal("Cesaro se réduit à Celaront", S.reduireALaPremiereFigure("Cesaro").cible, "Celaront");
  verifierEgal("Camenes se réduit à Celarent", S.reduireALaPremiereFigure("Camenes").cible, "Celarent");
  verifierEgal("Bramantip se réduit à Barbara", S.reduireALaPremiereFigure("Bramantip").cible, "Barbara");
  verifier("la réduction des modes valides donne un mode valide (booléen)", S.NOMS_MNEMONIQUES.filter((n) => !n.affaibli).every((n) => { const r = S.reduireALaPremiereFigure(n.nom); return !!r.reduit && S.valideParVenn(r.reduit, "booleen"); }));
  verifier("la réduction des modes affaiblis donne un mode valide (traditionnel)", S.NOMS_MNEMONIQUES.every((n) => { const r = S.reduireALaPremiereFigure(n.nom); return !!r.reduit && S.valideParVenn(r.reduit, "traditionnel"); }));
  verifier("Barbara est déjà de la première figure", S.reduireALaPremiereFigure("Barbara").ok);
  verifier("vers mnémoniques", S.VERS_MNEMONIQUES.length === 4);
}

/* ---------- Évaluation, règles violées et sophismes ---------- */

{
  const ev = (mode: string, fig: S.Figure, pdv: S.PointDeVue = "booleen") => {
    const r = S.evaluerSyllogisme(sy(mode, fig), pdv);
    if (!r.ok) throw new Error(r.erreur);
    return r.valeur;
  };
  verifier("Barbara valide", ev("AAA", 1).valide && ev("AAA", 1).nom === "Barbara");
  verifier("Barbara : Venn et règles concordent", ev("AAA", 1).parVenn && ev("AAA", 1).parRegles);
  verifierEgal("moyen non distribué (AAA, figure 2)", ev("AAA", 2).principale?.sophisme, "moyen non distribué");
  verifierEgal("moyen non distribué (AII, figure 2)", ev("AII", 2).principale?.sophisme, "moyen non distribué");
  verifierEgal("illicite majeur (AEE, figure 1)", ev("AEE", 1).principale?.sophisme, "illicite majeur");
  verifierEgal("illicite mineur (AAA, figure 4)", ev("AAA", 4).principale?.sophisme, "illicite mineur");
  verifierEgal("illicite mineur (AAA, figure 3)", ev("AAA", 3).principale?.sophisme, "illicite mineur");
  verifierEgal("prémisses exclusives (EEE, figure 1)", ev("EEE", 1).principale?.sophisme, "prémisses exclusives");
  verifierEgal("prémisses exclusives (OEO, figure 2)", ev("EOE", 2).principale?.sophisme, "prémisses exclusives");
  verifierEgal("conclusion affirmative tirée d'une négative (EAA, figure 1)", ev("EAA", 1).principale?.sophisme, "conclusion affirmative tirée d'une prémisse négative");
  verifierEgal("sophisme existentiel (AAI, figure 1) en booléen", ev("AAI", 1).principale?.sophisme, "sophisme existentiel");
  verifier("AAI figure 1 : valide en traditionnel", ev("AAI", 1, "traditionnel").valide);
  verifierEgal("AAI figure 1 : présupposition « S »", ev("AAI", 1, "traditionnel").presupposition, ["S"]);
  verifier("sophisme existentiel absent des règles traditionnelles", !S.violationsDesRegles(sy("AAI", 1), "traditionnel").some((v) => v.sophisme === "sophisme existentiel"));
  verifier("conclusion négative sans prémisse négative signalée", S.violationsDesRegles(sy("AAE", 4), "booleen").some((v) => v.sophisme === "conclusion négative tirée de prémisses affirmatives"));
  verifier("violations dérivée signalée pour II → A", S.violationsDesRegles(sy("IIA", 1), "booleen").some((v) => v.derivee));
  verifier("un mode invalide a un contre-modèle", (ev("AAA", 2).contreModele ?? []).length > 0);
  {
    // Le contre-modèle rend vraies les prémisses et fausse la conclusion.
    const s = sy("AAA", 2);
    const m = ev("AAA", 2).contreModele ?? [];
    const ok = (c: S.Categorique) => {
      const dans = (r: string, t: string) => {
        const i = r.indexOf(t);
        return i >= 0 && r[i - 1] !== "¬";
      };
      const reg = (c.type === "A" || c.type === "O" ? m.filter((r) => dans(r, c.sujet) && !dans(r, c.predicat)) : m.filter((r) => dans(r, c.sujet) && dans(r, c.predicat)));
      return c.type === "A" || c.type === "E" ? reg.length === 0 : reg.length > 0;
    };
    verifier("le contre-modèle de AAA-2 est correct", ok(s.majeure) && ok(s.mineure) && !ok(s.conclusion), m.join(" "));
  }
  verifier("les explications sont rédigées", ev("AAA", 2).explication.startsWith("Invalide") && ev("AAA", 1).explication.startsWith("Valide"));
  verifier("explication d'un mode affaibli", ev("AAI", 1, "traditionnel").explication.includes("sophisme existentiel"));
  verifier("syllogisme mal formé refusé", !S.evaluerSyllogisme({ majeure: S.A("M", "P"), mineure: S.A("S", "N"), conclusion: S.A("S", "P") }).ok);
  verifier("Socrate est mortel (réel)", (() => {
    const r = S.evaluerSyllogisme(S.construireSyllogisme("AAA", 1, { S: "Socrate", P: "mortel", M: "homme" }));
    return r.ok && r.valeur.valide;
  })());
  verifier("sophisme réel : tous les chats sont mortels…", (() => {
    const r = S.evaluerSyllogisme({ majeure: S.A("chat", "mortel"), mineure: S.A("Socrate", "mortel"), conclusion: S.A("Socrate", "chat") });
    return r.ok && !r.valeur.valide && r.valeur.principale?.sophisme === "moyen non distribué";
  })());
  verifier("consequenceCategorique : prémisses impossibles", S.consequenceCategorique([S.A("S", "P"), S.O("S", "P")], S.A("P", "S"), "booleen").premissesImpossibles === true);
}

/* ---------- Diagrammes de Venn ---------- */

{
  const barbara = sy("AAA", 1);
  const d = S.diagrammeVenn(barbara);
  verifierEgal("8 régions nommées de façon stable", S.REGIONS, ["SPM", "SP¬M", "S¬PM", "S¬P¬M", "¬SPM", "¬SP¬M", "¬S¬PM", "¬S¬P¬M"]);
  verifierEgal("Barbara : régions vides", S.REGIONS.filter((r) => d.regions[r] === "vide"), ["SP¬M", "S¬PM", "S¬P¬M", "¬S¬PM"]);
  verifier("Barbara : aucune région habitée", S.REGIONS.every((r) => d.regions[r] !== "habitee"));
  verifier("Barbara : la conclusion est lue sur le diagramme", S.lireSurDiagramme(d, barbara.conclusion) === "vraie");
  verifier("Barbara : la conclusion inverse ne s'y lit pas", S.lireSurDiagramme(d, S.A("P", "S")) === "indéterminée");
  const darii = S.diagrammeVenn(sy("AII", 1));
  verifierEgal("Darii : croix dans SPM", S.REGIONS.filter((r) => darii.regions[r] === "habitee"), ["SPM"]);
  verifierEgal("Darii : régions vides", S.REGIONS.filter((r) => darii.regions[r] === "vide"), ["S¬PM", "¬S¬PM"]);
  const deux = S.diagrammeVenn({ majeure: S.I("M", "P"), mineure: S.I("S", "M"), conclusion: S.I("S", "P") });
  verifierEgal("deux particulières : deux croix sur des lignes", deux.disjonctions, [["SPM", "¬SPM"], ["SPM", "S¬PM"]]);
  verifier("deux particulières : aucune région décidée", S.REGIONS.every((r) => deux.regions[r] === "inconnue"));
  verifier("deux particulières : la conclusion ne se lit pas", S.lireSurDiagramme(deux, S.I("S", "P")) === "indéterminée");
  verifierEgal("Barbari : pas de croix en booléen", S.REGIONS.filter((r) => S.diagrammeVenn(sy("AAI", 1)).regions[r] === "habitee").length, 0);
  verifier("Barbari : conclusion non lue (booléen)", !S.valideParVenn(sy("AAI", 1), "booleen"));
  verifier("Barbari : conclusion lue (traditionnel)", S.valideParVenn(sy("AAI", 1), "traditionnel"));
  verifier("le diagramme explique ses étapes", d.etapes.length === 2 && d.etapes[0].includes("hachure"));
  verifier("le diagramme traditionnel ajoute les croix d'existence", S.diagrammeVenn(sy("AAI", 1), "traditionnel").etapes.length === 5);
  const incoh = S.diagrammeVenn({ majeure: S.A("M", "P"), mineure: S.I("S", "M"), conclusion: S.A("S", "P") });
  verifier("les prémisses de Barbara + particulière sont cohérentes", !incoh.incoherent);
  verifier("diagramme avec un autre vocabulaire", S.diagrammeVenn(S.construireSyllogisme("EIO", 1, { S: "chat", P: "chien", M: "animal" })).termes.M === "animal");

  const juste = { regions: { "SP¬M": "vide", "S¬PM": "vide", "S¬P¬M": "vide", "¬S¬PM": "vide" } } as S.SaisieDiagramme;
  verifier("diagramme juste accepté", S.verifierDiagramme(juste, barbara).correct);
  const tropHachure = S.verifierDiagramme({ regions: { ...juste.regions, SPM: "vide" } }, barbara);
  verifierEgal("région hachurée à tort : laquelle", tropHachure.erreurs.map((e) => e.region), ["SPM"]);
  verifier("région hachurée à tort : message", tropHachure.erreurs[0].message.includes("hachurée à tort"));
  const oubli = S.verifierDiagramme({ regions: { "SP¬M": "vide", "S¬PM": "vide", "S¬P¬M": "vide" } }, barbara);
  verifierEgal("hachure oubliée : laquelle", oubli.erreurs.map((e) => e.region), ["¬S¬PM"]);
  verifier("hachure oubliée : message", oubli.erreurs[0].message.includes("aurait dû être hachurée"));
  const croix = S.verifierDiagramme({ regions: { ...juste.regions, "¬SPM": "habitee" } }, barbara);
  verifierEgal("croix à tort : laquelle", croix.erreurs.map((e) => e.region), ["¬SPM"]);
  const dariiOk = S.verifierDiagramme({ regions: { "S¬PM": "vide", "¬S¬PM": "vide", SPM: "habitee" } }, sy("AII", 1));
  verifier("Darii juste accepté", dariiOk.correct);
  const dariiSansCroix = S.verifierDiagramme({ regions: { "S¬PM": "vide", "¬S¬PM": "vide" } }, sy("AII", 1));
  verifierEgal("croix oubliée en SPM", dariiSansCroix.erreurs.map((e) => e.region), ["SPM"]);
  const dariiVide = S.verifierDiagramme({ regions: { "S¬PM": "vide", "¬S¬PM": "vide", SPM: "vide" } }, sy("AII", 1));
  verifier("région hachurée alors qu'elle porte une croix", dariiVide.erreurs.length === 1 && dariiVide.erreurs[0].attendu === "habitee");
  const ligneOk = S.verifierDiagramme({ regions: {}, croixSurLigne: [["SPM", "S¬PM"], ["SPM", "¬SPM"]] }, { majeure: S.I("M", "P"), mineure: S.I("S", "M"), conclusion: S.I("S", "P") });
  verifier("croix sur une ligne correctes", ligneOk.correct);
  const ligneManque = S.verifierDiagramme({ regions: {}, croixSurLigne: [["SPM", "S¬PM"]] }, { majeure: S.I("M", "P"), mineure: S.I("S", "M"), conclusion: S.I("S", "P") });
  verifier("croix sur une ligne manquante", !ligneManque.correct && ligneManque.erreurs[0].message.includes("Il manque une croix sur la ligne"));
}

/* ---------- Traduction vers le premier ordre et cohérence ---------- */

{
  verifierEgal("traduction de A", S.traduirePO(S.A("S", "P")), "∀x(Sx → Px)");
  verifierEgal("traduction de E", S.traduirePO(S.E("S", "P")), "∀x(Sx → ¬Px)");
  verifierEgal("traduction de I", S.traduirePO(S.I("S", "P")), "∃x(Sx ∧ Px)");
  verifierEgal("traduction de O", S.traduirePO(S.O("S", "P")), "∃x(Sx ∧ ¬Px)");
  verifierEgal("traduction avec complément", S.traduirePO(S.A("S", "non-P")), "∀x(Sx → ¬Px)");
  verifierEgal("traduction avec un terme long", S.traduirePO(S.A("homme", "mortel")), "∀x(homme(x) → mortel(x))");
  verifierEgal("traduction de Barbara", S.traduireSyllogismePO(sy("AAA", 1)), { premisses: ["∀x(Mx → Px)", "∀x(Sx → Mx)"], presuppositions: [], conclusion: "∀x(Sx → Px)" });
  verifierEgal("présuppositions traditionnelles", S.traduireSyllogismePO(sy("AAA", 1), "traditionnel").presuppositions, ["∃xSx", "∃xPx", "∃xMx"]);
  verifier("la traduction se lit avec l'analyseur du moteur", S.traduireSyllogismePO(sy("EIO", 2)).premisses.every((p) => analyser(p, "po").ok));
  let incoherents = 0;
  let inconnus = 0;
  let verifies = 0;
  for (const n of S.NOMS_MNEMONIQUES) {
    for (const pdv of ["booleen", "traditionnel"] as const) {
      const r = S.coherenceAvecPO(sy(n.mode, n.figure), pdv);
      if (r.coherent === null) inconnus++;
      else if (!r.coherent) incoherents++;
      else verifies++;
    }
  }
  verifierEgal("les 24 modes nommés : cohérents avec le premier ordre (48 jugements)", [incoherents, inconnus + verifies], [0, 48]);
  verifier("au moins 40 des 48 jugements tranchés par le moteur du premier ordre", verifies >= 40, `${verifies}`);
  let invalides = 0;
  let bonsInvalides = 0;
  for (const e of S.tousLesModes().filter((x) => !x.valideTraditionnel && x.figure !== 3).slice(0, 14)) {
    invalides++;
    const r = S.coherenceAvecPO(e.syllogisme, "traditionnel");
    if (r.coherent !== false && r.verdictPO === "non") bonsInvalides++;
    if (r.coherent === false) bonsInvalides = -1000;
  }
  verifier("14 modes invalides : jamais en désaccord avec le premier ordre", invalides === 14 && bonsInvalides >= 0);
}

/* =====================================================================
 *  2. Cadres d'argumentation de Dung
 * ===================================================================== */

const cadre = (args: string, atts: string): G.Cadre => ({ arguments: args.split(" ").filter(Boolean), attaques: atts.split(" ").filter(Boolean).map((x) => x.split(">") as [string, string]) });
const ens = (l: string[][]) => l.map((e) => e.join(","));

{
  const chaine = cadre("a b c", "a>b b>c");
  verifierEgal("chaîne : complètes", ens(G.extensionsCompletes(chaine)), ["a,c"]);
  verifierEgal("chaîne : base", G.extensionDeBase(chaine).extension, ["a", "c"]);
  verifierEgal("chaîne : itérations", G.extensionDeBase(chaine).iterations, [[], ["a"], ["a", "c"]]);
  verifierEgal("chaîne : préférées", ens(G.extensionsPreferees(chaine)), ["a,c"]);
  verifierEgal("chaîne : stables", ens(G.extensionsStables(chaine)), ["a,c"]);
  verifierEgal("chaîne : semi-stables", ens(G.extensionsSemiStables(chaine)), ["a,c"]);
  verifier("chaîne : explication de l'itération", G.extensionDeBase(chaine).etapes[0].includes("personne ne l'attaque") && G.extensionDeBase(chaine).etapes[1].includes("b est attaqué par a"));
  verifier("chaîne : {c} n'est pas admissible", !G.admissible(chaine, ["c"]));
  verifier("chaîne : {a, c} est admissible", G.admissible(chaine, ["a", "c"]));
  verifier("chaîne : {a, b} a un conflit", !G.sansConflit(chaine, ["a", "b"]));
  verifier("chaîne : {a, c} défend c", G.defend(chaine, ["a"], "c"));
  verifier("chaîne : ∅ ne défend pas c", !G.defend(chaine, [], "c"));
  verifierEgal("chaîne : F(∅)", G.fonctionCaracteristique(chaine, []), ["a"]);
  verifierEgal("chaîne : F({a})", G.fonctionCaracteristique(chaine, ["a"]), ["a", "c"]);
  verifierEgal("chaîne : admissibles", ens(G.extensionsAdmissibles(chaine)), ["", "a", "a,c"]);
  verifierEgal("chaîne : défense expliquée", G.expliquerDefense(chaine, ["a"], "c"), [{ attaquant: "b", defenseur: "a" }]);
  verifier("chaîne : échec expliqué", (G.expliquerEchec(chaine, ["c"]) ?? "").includes("ne défend pas c"));
  verifier("chaîne : conflit expliqué", (G.expliquerEchec(chaine, ["a", "b"]) ?? "").includes("a attaque b"));
  verifier("chaîne : admissible non complet expliqué", (G.expliquerEchec(chaine, ["a"], true) ?? "").includes("pas complet"));
  verifier("chaîne : rien à reprocher à {a, c}", G.expliquerEchec(chaine, ["a", "c"], true) === null);
}
{
  // Réintégration : c attaque b, qui attaque a ; c est non attaqué, donc a est défendu et réintégré.
  const reint = cadre("a b c", "b>a c>b");
  verifierEgal("réintégration : base", G.extensionDeBase(reint).extension, ["a", "c"]);
  verifier("réintégration : a acceptée sceptiquement (complète)", G.accepteSceptique(reint, "a", "complete"));
  verifier("réintégration : b rejetée crédulement", !G.accepteCredule(reint, "b", "preferee"));
  verifierEgal("réintégration : étiquetage", G.etiquetageDepuisExtension(reint, ["a", "c"]), { a: "in", b: "out", c: "in" });
  verifierEgal("réintégration : étapes", G.extensionDeBase(reint).iterations.length, 3);
}
{
  const impair = cadre("a b c", "a>b b>c c>a");
  verifierEgal("cycle impair : complètes", G.extensionsCompletes(impair), [[]]);
  verifierEgal("cycle impair : base", G.extensionDeBase(impair).extension, []);
  verifierEgal("cycle impair : préférées", G.extensionsPreferees(impair), [[]]);
  verifierEgal("cycle impair : stables", G.extensionsStables(impair), []);
  verifierEgal("cycle impair : semi-stables", G.extensionsSemiStables(impair), [[]]);
  verifier("cycle impair : sceptique stable vacuement vrai", G.accepteSceptique(impair, "a", "stable"));
  verifier("cycle impair : crédule stable faux", !G.accepteCredule(impair, "a", "stable"));
  verifierEgal("cycle impair : l'étiquetage complet est tout undec", G.etiquetagesComplets(impair), [{ a: "undec", b: "undec", c: "undec" }]);
  verifierEgal("cycle impair : l'extension de base explique le vide", G.extensionDeBase(impair).etapes.length, 1);
}
{
  const pair = cadre("a b", "a>b b>a");
  verifierEgal("cycle pair : complètes", ens(G.extensionsCompletes(pair)), ["", "a", "b"]);
  verifierEgal("cycle pair : base", G.extensionDeBase(pair).extension, []);
  verifierEgal("cycle pair : préférées", ens(G.extensionsPreferees(pair)), ["a", "b"]);
  verifierEgal("cycle pair : stables", ens(G.extensionsStables(pair)), ["a", "b"]);
  verifierEgal("cycle pair : semi-stables", ens(G.extensionsSemiStables(pair)), ["a", "b"]);
  verifier("cycle pair : a crédule préférée", G.accepteCredule(pair, "a", "preferee"));
  verifier("cycle pair : a pas sceptique préférée", !G.accepteSceptique(pair, "a", "preferee"));
  verifier("cycle pair : a pas sceptique de base", !G.accepteSceptique(pair, "a", "base"));
  verifierEgal("cycle pair : trois étiquetages complets", G.etiquetagesComplets(pair).length, 3);
  verifierEgal("cycle pair : étiquetage de {a}", G.etiquetageDepuisExtension(pair, ["a"]), { a: "in", b: "out" });
  verifier("cycle pair : {a, b} a un conflit", !G.sansConflit(pair, ["a", "b"]));
  verifierEgal("cycle pair : type de l'étiquetage de {a}", G.typeEtiquetage(pair, { a: "in", b: "out" }), ["complete", "preferee", "stable", "semi-stable"]);
  verifierEgal("cycle pair : type de l'étiquetage vide", G.typeEtiquetage(pair, { a: "undec", b: "undec" }), ["complete", "base"]);
}
{
  const auto = cadre("a", "a>a");
  verifierEgal("auto-attaque : complètes", G.extensionsCompletes(auto), [[]]);
  verifierEgal("auto-attaque : base", G.extensionDeBase(auto).extension, []);
  verifierEgal("auto-attaque : stables", G.extensionsStables(auto), []);
  verifierEgal("auto-attaque : semi-stables", G.extensionsSemiStables(auto), [[]]);
  verifierEgal("auto-attaque : admissibles", G.extensionsAdmissibles(auto), [[]]);
  verifier("auto-attaque : {a} n'est pas sans conflit", !G.sansConflit(auto, ["a"]));
  verifierEgal("auto-attaque : a est undec", G.etiquetagesComplets(auto), [{ a: "undec" }]);
  const sans = cadre("a b", "");
  verifierEgal("sans attaque : tout est accepté", G.extensionDeBase(sans).extension, ["a", "b"]);
  verifierEgal("sans attaque : une seule extension complète", ens(G.extensionsCompletes(sans)), ["a,b"]);
  const vide: G.Cadre = { arguments: [], attaques: [] };
  verifierEgal("cadre vide : complètes", G.extensionsCompletes(vide), [[]]);
  verifierEgal("cadre vide : stables", G.extensionsStables(vide), [[]]);
}
{
  // Nixon : deux arguments qui s'attaquent, plus un argument défendu par l'un d'eux.
  const nixon = cadre("q p r", "q>p p>q p>r");
  verifierEgal("diamant : préférées", ens(G.extensionsPreferees(nixon)), ["p", "q,r"]);
  const bilan = G.bilanAcceptation(nixon);
  verifierEgal("diamant : crédules préférés", bilan.preferee.credules, ["q", "p", "r"]);
  verifierEgal("diamant : sceptiques préférés", bilan.preferee.sceptiques, []);
  // Préférée mais pas semi-stable : un cadre où une extension préférée a une étendue plus petite.
  const sep = cadre("a b c d e", "a>b b>a b>c c>d d>e e>c");
  verifier("semi-stables ⊆ préférées ⊆ admissibles (cadre composé)", G.extensionsSemiStables(sep).every((e) => G.extensionsPreferees(sep).some((p) => egal(p, e))));
  const un = cadre("a b c", "a>b b>c c>c");
  verifierEgal("attaque vers un auto-attaquant : base", G.extensionDeBase(un).extension, ["a"]);
  verifierEgal("attaque vers un auto-attaquant : pas de stable (c n'est pas attaqué)", ens(G.extensionsStables(un)), []);
  verifierEgal("attaque vers un auto-attaquant : semi-stable", ens(G.extensionsSemiStables(un)), ["a"]);
}
{
  verifier("cadre mal formé : argument inconnu", G.verifierCadre({ arguments: ["a"], attaques: [["a", "z"]] }) !== null);
  verifier("cadre mal formé : doublon", G.verifierCadre({ arguments: ["a", "a"], attaques: [] }) !== null);
  verifier("cadre trop grand refusé", G.verifierCadre({ arguments: Array.from({ length: 21 }, (_, i) => `x${i}`), attaques: [] }) !== null);
  verifier("cadre mal formé lève une erreur", (() => {
    try {
      G.extensionsCompletes({ arguments: ["a"], attaques: [["a", "z"]] });
      return false;
    } catch {
      return true;
    }
  })());
  verifierEgal("attaquants de b", G.attaquants(cadre("a b c", "a>b c>b a>b"), "b"), ["a", "c"]);
  verifierEgal("arguments attaqués par {a, c}", G.attaquesParEnsemble(cadre("a b c d", "a>b c>d"), ["a", "c"]), ["b", "d"]);
  const e = G.verifierEtiquetageComplet(cadre("a b", "a>b"), { a: "undec", b: "in" });
  verifier("étiquetage faux : messages", !e.ok && e.erreurs.length === 2 && e.erreurs[0].includes("a doit être in"), e.erreurs.join(" | "));
  verifier("étiquetage invalide refusé", !G.verifierEtiquetageComplet(cadre("a", ""), { a: "?" as G.Etiquette }).ok);
  verifier("étiquetage complet accepté", G.verifierEtiquetageComplet(cadre("a b", "a>b"), { a: "in", b: "out" }).ok);
  verifierEgal("écriture d'un étiquetage", G.ecrireEtiquetage(cadre("a b", "a>b"), { a: "in", b: "out" }), "a : in, b : out");
}

/* Vérification croisée sur des cadres aléatoires : implémentation naïve contre le module. */
{
  let graine = 20260101;
  const alea = () => {
    graine = (graine + 0x6d2b79f5) | 0;
    let t = Math.imul(graine ^ (graine >>> 15), 1 | graine);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const noms = ["a", "b", "c", "d", "e", "f"];
  const sousEns = (args: string[]) => Array.from({ length: 1 << args.length }, (_, m) => args.filter((_, i) => (m >> i) & 1));
  const cle = (e: string[]) => [...e].sort().join(",");
  const trier = (l: string[][]) => l.map(cle).sort();
  const stats = { cadres: 0 };
  for (let k = 0; k < 14; k++) {
    const n = 2 + Math.floor(alea() * 5);
    const args = noms.slice(0, n);
    const atts: [string, string][] = [];
    for (const x of args) for (const y of args) if (alea() < 0.3) atts.push([x, y]);
    const c: G.Cadre = { arguments: args, attaques: atts };
    stats.cadres++;
    // Implémentation naïve
    const atteint = (e: string[]) => args.filter((y) => atts.some(([x, z]) => e.includes(x) && z === y));
    const libre = (e: string[]) => atteint(e).every((y) => !e.includes(y));
    const defendu = (e: string[]) => args.filter((a) => atts.filter(([, z]) => z === a).every(([x]) => atteint(e).includes(x)));
    const adm = sousEns(args).filter((e) => libre(e) && e.every((a) => defendu(e).includes(a)));
    const comp = adm.filter((e) => defendu(e).every((a) => e.includes(a)));
    const inclus = (a: string[], b: string[]) => a.every((x) => b.includes(x));
    const pref = adm.filter((e) => !adm.some((f) => f.length > e.length && inclus(e, f)));
    const stab = sousEns(args).filter((e) => libre(e) && args.every((a) => e.includes(a) || atteint(e).includes(a)));
    const etendue = (e: string[]) => args.filter((a) => e.includes(a) || atteint(e).includes(a));
    const semi = adm.filter((e) => !adm.some((f) => etendue(f).length > etendue(e).length && inclus(etendue(e), etendue(f))));
    const base = comp.reduce((m, e) => (e.length < m.length ? e : m), comp[0]);
    verifierEgal(`aléatoire ${k} : complètes`, trier(G.extensionsCompletes(c)), trier(comp));
    verifierEgal(`aléatoire ${k} : préférées`, trier(G.extensionsPreferees(c)), trier(pref));
    verifierEgal(`aléatoire ${k} : stables`, trier(G.extensionsStables(c)), trier(stab));
    verifierEgal(`aléatoire ${k} : semi-stables`, trier(G.extensionsSemiStables(c)), trier(semi));
    verifierEgal(`aléatoire ${k} : base`, cle(G.extensionDeBase(c).extension), cle(base));
    // Propriétés générales (théorie de Dung et Caminada)
    const grounded = G.extensionDeBase(c).extension;
    const props = comp.every((e) => inclus(grounded, e)) && pref.every((e) => comp.some((f) => cle(f) === cle(e))) && stab.every((e) => semi.some((f) => cle(f) === cle(e))) && semi.every((e) => pref.some((f) => cle(f) === cle(e))) && (stab.length === 0 || trier(semi) .join("|") === trier(stab).join("|")) && adm.every((e) => pref.some((p) => inclus(e, p)));
    verifier(`aléatoire ${k} : propriétés (base ⊆ complètes, stables ⊆ semi-stables ⊆ préférées…)`, props);
    // Étiquetages : bijection avec les extensions complètes
    const viaExt = G.etiquetagesComplets(c).map((L) => G.ecrireEtiquetage(c, L)).sort();
    const enum3 = G.etiquetagesCompletsParEnumeration(c).map((L) => G.ecrireEtiquetage(c, L)).sort();
    verifierEgal(`aléatoire ${k} : étiquetages complets = extensions complètes`, viaExt, enum3);
    verifier(`aléatoire ${k} : aller-retour extension ↔ étiquetage`, comp.every((e) => cle(G.extensionDepuisEtiquetage(c, G.etiquetageDepuisExtension(c, e))) === cle(e)));
  }
}

/* =====================================================================
 *  3. Logique de description ALC
 * ===================================================================== */

const C = D.concept;
const sat = (s: string, t: D.TBox = []) => D.satisfiable(C(s), t);
const sub = (a: string, b: string, t: D.TBox = []) => D.subsume(C(a), C(b), t);

/* ---------- Lecture et écriture ---------- */

{
  verifierEgal("lecture d'un atome", C("Humain"), D.atome("Humain"));
  verifierEgal("lecture de l'exemple", C("Humain ⊓ ∃aEnfant.Médecin"), D.et(D.atome("Humain"), D.existe("aEnfant", D.atome("Médecin"))));
  verifierEgal("lecture de ⊤ et ⊥", [C("⊤"), C("⊥"), C("Top"), C("Bottom")], [D.TOP, D.BOTTOM, D.TOP, D.BOTTOM]);
  verifierEgal("précédence : ⊓ plus fort que ⊔", C("A ⊔ B ⊓ C"), D.ou(D.atome("A"), D.et(D.atome("B"), D.atome("C"))));
  verifierEgal("précédence : le quantificateur prend le plus court", C("∃r.A ⊓ B"), D.et(D.existe("r", D.atome("A")), D.atome("B")));
  verifierEgal("précédence : la négation est unaire", C("¬A ⊓ B"), D.et(D.non(D.atome("A")), D.atome("B")));
  verifierEgal("parenthèses", C("∃r.(A ⊓ B)"), D.existe("r", D.et(D.atome("A"), D.atome("B"))));
  verifierEgal("associativité à gauche", C("A ⊓ B ⊓ C"), D.et(D.et(D.atome("A"), D.atome("B")), D.atome("C")));
  verifierEgal("syntaxe ASCII", C("exists r.(A & !B) | forall s.C"), C("∃r.(A ⊓ ¬B) ⊔ ∀s.C"));
  verifierEgal("quantificateurs imbriqués", C("∀r.∃s.¬A"), D.tout("r", D.existe("s", D.non(D.atome("A")))));
  verifierEgal("noms accentués et indices", C("Médecin_2'"), D.atome("Médecin_2'"));
  const exemples = ["Humain ⊓ ∃aEnfant.Médecin", "A ⊓ (B ⊓ C)", "(A ⊓ B) ⊓ C", "A ⊔ (B ⊔ C)", "¬(A ⊓ B)", "¬¬A", "∃r.(A ⊔ B) ⊓ ∀s.¬C", "(A ⊔ B) ⊓ C", "∃r.∃s.∀t.⊥", "⊤ ⊔ ¬⊤", "¬∃r.A", "A ⊓ B ⊔ C ⊓ D"];
  verifier("lire ∘ écrire = identité", exemples.every((s) => { const c = C(s); const r = D.lireConcept(D.ecrireConcept(c)); return r.ok && D.memeConcept(r.valeur, c); }));
  verifierEgal("écriture sans parenthèses inutiles", D.ecrireConcept(C("(A ⊓ B) ⊓ C")), "A ⊓ B ⊓ C");
  verifierEgal("écriture avec parenthèses nécessaires", D.ecrireConcept(C("A ⊓ (B ⊔ C)")), "A ⊓ (B ⊔ C)");
  verifierEgal("écriture d'un quantificateur", D.ecrireConcept(D.existe("r", D.et(D.atome("A"), D.atome("B")))), "∃r.(A ⊓ B)");
  const mal = (s: string) => { const r = D.lireConcept(s); return r.ok ? "" : r.erreur; };
  verifier("erreur : parenthèse manquante", mal("(A ⊓ B").includes("parenthèse"));
  verifier("erreur : concept attendu", mal("A ⊓").includes("concept est attendu"));
  verifier("erreur : point attendu", mal("∃r A").includes("point"));
  verifier("erreur : caractère étranger", mal("A # B").includes("n'a pas de sens"));
  verifier("erreur : texte en trop", mal("A B").includes("ne peut pas suivre"));
  verifier("concept() lève une erreur", (() => { try { C("∃."); return false; } catch { return true; } })());
  verifierEgal("atomes et rôles", [D.atomes(C("A ⊓ ∃r.(B ⊔ ¬A) ⊓ ∀s.C")), D.roles(C("A ⊓ ∃r.(B ⊔ ¬A) ⊓ ∀s.C"))], [["A", "B", "C"], ["r", "s"]]);
  verifierEgal("profondeur de rôles", D.profondeurDeRoles(C("∃r.∀s.∃t.A ⊓ B")), 3);
  verifierEgal("nnf de ¬∃r.A", D.ecrireConcept(D.nnf(C("¬∃r.A"))), "∀r.¬A");
  verifierEgal("nnf de ¬(A ⊓ ∀r.B)", D.ecrireConcept(D.nnf(C("¬(A ⊓ ∀r.B)"))), "¬A ⊔ ∃r.¬B");
  verifierEgal("nnf de ¬⊤", D.nnf(C("¬⊤")), D.BOTTOM);
}

/* ---------- Interprétation sur un modèle fini ---------- */

{
  const m: D.Modele = {
    domaine: ["a", "b", "c", "d"],
    concepts: { Humain: ["a", "b", "c"], Médecin: ["b", "c"], Chat: ["d"] },
    roles: { aEnfant: [["a", "b"], ["b", "c"], ["a", "c"]] },
  };
  const ext = (s: string) => D.extensionConcept(C(s), m);
  verifier("modèle bien formé", D.verifierModele(m) === null);
  verifier("modèle mal formé : domaine vide", D.verifierModele({ domaine: [], concepts: {}, roles: {} }) !== null);
  verifier("modèle mal formé : élément hors domaine", D.verifierModele({ domaine: ["a"], concepts: { A: ["z"] }, roles: {} }) !== null);
  verifierEgal("extension d'un atome", ext("Humain"), ["a", "b", "c"]);
  verifierEgal("extension de ⊤", ext("⊤"), ["a", "b", "c", "d"]);
  verifierEgal("extension de ⊥", ext("⊥"), []);
  verifierEgal("extension de ¬Humain", ext("¬Humain"), ["d"]);
  verifierEgal("extension de Humain ⊓ Médecin", ext("Humain ⊓ Médecin"), ["b", "c"]);
  verifierEgal("extension de Chat ⊔ Médecin", ext("Chat ⊔ Médecin"), ["b", "c", "d"]);
  verifierEgal("extension de ∃aEnfant.Médecin", ext("∃aEnfant.Médecin"), ["a", "b"]);
  verifierEgal("extension de Humain ⊓ ∃aEnfant.Médecin", ext("Humain ⊓ ∃aEnfant.Médecin"), ["a", "b"]);
  verifierEgal("extension de ∀aEnfant.Médecin (vrai à vide)", ext("∀aEnfant.Médecin"), ["a", "b", "c", "d"]);
  verifierEgal("extension de ∀aEnfant.Chat", ext("∀aEnfant.Chat"), ["c", "d"]);
  verifierEgal("extension d'un atome inconnu", ext("Inconnu"), []);
  verifierEgal("extension d'un rôle inconnu", ext("∃inconnu.⊤"), []);
  verifier("satisfaitConcept", D.satisfaitConcept(C("∃aEnfant.Humain"), m, "a") && !D.satisfaitConcept(C("∃aEnfant.Humain"), m, "c"));
  verifier("description d'un modèle", D.decrireModele(m).startsWith("Δ = {a, b, c, d}"));
}

/* ---------- Satisfiabilité par tableaux ---------- */

{
  const temoin = (s: string, t: D.TBox = []) => {
    const r = sat(s, t);
    return r.verdict === "oui" && !!r.modele && !!r.racine && D.satisfaitConcept(C(s), r.modele, r.racine) && D.verifierModele(r.modele) === null;
  };
  const satisfiables = ["A", "A ⊓ B", "A ⊔ B", "⊤", "¬A", "∃r.A", "∀r.A", "∃r.A ⊓ ∃r.¬A", "∃r.A ⊓ ∃r.B", "∃r.(A ⊓ B)", "∃r.A ⊓ ∀r.B", "A ⊓ ∀r.¬A", "∃r.∃r.∃r.A", "(A ⊔ B) ⊓ ¬A", "∃r.A ⊓ ∃s.¬A ⊓ ∀r.B", "Humain ⊓ ∃aEnfant.Médecin", "¬∃r.A ⊓ ∃r.⊤", "∀r.⊥", "∃r.(A ⊓ ∃s.(B ⊓ ¬A))", "(A ⊓ ∃r.B) ⊔ (¬A ⊓ ∀r.¬B)"];
  for (const s of satisfiables) verifier(`satisfiable avec témoin vérifié : ${s}`, temoin(s), JSON.stringify(sat(s)));
  const insat = ["⊥", "A ⊓ ¬A", "∃r.⊥", "∃r.(A ⊓ ¬A)", "∃r.A ⊓ ∀r.¬A", "∃r.A ⊓ ∀r.(¬A ⊔ ⊥)", "(A ⊔ B) ⊓ ¬A ⊓ ¬B", "∃r.∃r.A ⊓ ∀r.∀r.¬A", "¬⊤", "∃r.(A ⊓ B) ⊓ ∀r.¬B", "∃r.A ⊓ ∃r.B ⊓ ∀r.(¬A ⊓ ¬B)", "A ⊓ ∀r.B ⊓ ¬A ⊔ ⊥", "∃r.∃s.∃t.A ⊓ ∀r.∀s.∀t.¬A", "¬(A ⊔ ¬A)"];
  for (const s of insat) verifier(`insatisfiable : ${s}`, sat(s).verdict === "non" && sat(s).modele === undefined, sat(s).verdict);
  verifier("les clashs sont rapportés", sat("A ⊓ ¬A").clashs.some((x) => x.includes("A et ¬A")));
  verifier("la trace décrit les règles", sat("A ⊓ ∃r.(B ⊔ C)").trace.some((x) => x.includes("Règle ⊓")) && sat("A ⊓ ∃r.(B ⊔ C)").trace.some((x) => x.includes("Règle ∃")) && sat("(A ⊔ B) ⊓ ¬A").trace.some((x) => x.includes("Règle ⊔")));
  verifier("la règle ∀ apparaît dans la trace", sat("∃r.A ⊓ ∀r.¬A").trace.some((x) => x.includes("Règle ∀")));
  verifier("retour en arrière tracé", sat("(A ⊔ B) ⊓ ¬A").trace.some((x) => x.includes("Retour en arrière")));
  verifierEgal("un témoin d'∃r.A a deux éléments", sat("∃r.A").modele?.domaine.length, 2);
  verifier("budget épuisé : inconnu, sans faux verdict", D.satisfiable(C("(A ⊔ B) ⊓ (C ⊔ E) ⊓ (F ⊔ G) ⊓ ∃r.(H ⊔ I)"), [], 3).verdict === "inconnu");
  verifier("terminaison sur un concept profond", sat("∃r.∃r.∃r.∃r.∃r.∃r.∃r.∃r.A ⊓ ∀r.∀r.∀r.∀r.∀r.∀r.∀r.∀r.¬A").verdict === "non");
  verifier("terminaison sur beaucoup de ⊔", sat("(A ⊔ B) ⊓ (A ⊔ C) ⊓ (B ⊔ C) ⊓ ¬A ⊓ ¬B").verdict === "non");
  verifier("⊔ avec ⊤ est trivialement satisfait", sat("⊤ ⊔ (A ⊓ ¬A)").verdict === "oui");
}
{
  // Validation croisée : le tableau contre une recherche exhaustive de petits modèles.
  let graine = 777;
  const alea = (n: number) => {
    graine = (graine * 1103515245 + 12345) & 0x7fffffff;
    return (graine >>> 10) % n;
  };
  const gen = (p: number): D.Concept => {
    const k = p <= 0 ? alea(3) : alea(10);
    switch (k) {
      case 0:
        return D.atome(alea(2) ? "A" : "B");
      case 1:
        return D.non(D.atome(alea(2) ? "A" : "B"));
      case 2:
        return alea(5) === 0 ? D.TOP : D.atome("A");
      case 3:
      case 4:
      case 5:
        return D.et(gen(p - 1), gen(p - 1));
      case 6:
        return D.ou(gen(p - 1), gen(p - 1));
      case 7:
        return D.existe("r", gen(p - 1));
      default:
        return D.tout("r", gen(p - 1));
    }
  };
  const petitsModeles: D.Modele[] = [];
  for (let n = 1; n <= 3; n++) {
    const dom = Array.from({ length: n }, (_, i) => `e${i}`);
    const paires = dom.flatMap((x) => dom.map((y) => [x, y] as [string, string]));
    for (let ma = 0; ma < 1 << n; ma++) for (let mb = 0; mb < 1 << n; mb++) for (let mr = 0; mr < 1 << (n * n); mr++) {
      petitsModeles.push({ domaine: dom, concepts: { A: dom.filter((_, i) => (ma >> i) & 1), B: dom.filter((_, i) => (mb >> i) & 1) }, roles: { r: paires.filter((_, i) => (mr >> i) & 1) } });
    }
  }
  let oui = 0;
  let non = 0;
  for (let k = 0; k < 60; k++) {
    const c = gen(3);
    const r = D.satisfiable(c);
    const s = D.ecrireConcept(c);
    if (r.verdict === "oui") {
      oui++;
      verifier(`aléatoire ${k} : « ${s} » satisfiable, témoin correct`, !!r.modele && D.satisfaitConcept(c, r.modele, r.racine ?? "") && D.verifierModele(r.modele) === null);
    } else if (r.verdict === "non") {
      non++;
      verifier(`aléatoire ${k} : « ${s} » insatisfiable, aucun petit modèle`, !petitsModeles.some((m) => D.extensionConcept(c, m).length > 0));
    } else verifier(`aléatoire ${k} : verdict tranché`, false, s);
  }
  verifier("l'échantillon contient des cas des deux sortes", oui > 3 && non > 3, `${oui} satisfiables, ${non} insatisfiables`);
  // Équivalence avec la négation : C ou ¬C est satisfiable, toujours.
  verifier("C ⊔ ¬C est toujours satisfiable", ["A", "∃r.A", "∀r.(A ⊓ ¬A)"].every((s) => D.satisfiable(D.ou(C(s), D.non(C(s)))).verdict === "oui"));
}

/* ---------- Subsomption ---------- */

{
  const oui = (a: string, b: string, t: D.TBox = []) => sub(a, b, t).verdict === "oui";
  const non = (a: string, b: string, t: D.TBox = []) => {
    const r = sub(a, b, t);
    return r.verdict === "non" && !!r.contreModele && !!r.temoin && D.satisfaitConcept(C(a), r.contreModele, r.temoin) && !D.satisfaitConcept(C(b), r.contreModele, r.temoin);
  };
  verifier("A ⊓ B ⊑ A", oui("A ⊓ B", "A"));
  verifier("A ⊑ A ⊔ B", oui("A", "A ⊔ B"));
  verifier("A ⋢ A ⊓ B (contre-modèle vérifié)", non("A", "A ⊓ B"));
  verifier("A ⊔ B ⋢ A (contre-modèle vérifié)", non("A ⊔ B", "A"));
  verifier("tout ⊑ ⊤", oui("∃r.A ⊓ ¬B", "⊤"));
  verifier("⊥ ⊑ tout", oui("⊥", "∃r.A ⊓ ∀s.B"));
  verifier("⊤ ⋢ A", non("⊤", "A"));
  verifier("∃r.(A ⊓ B) ⊑ ∃r.A", oui("∃r.(A ⊓ B)", "∃r.A"));
  verifier("∃r.A ⋢ ∃r.(A ⊓ B)", non("∃r.A", "∃r.(A ⊓ B)"));
  verifier("∃r.A ⊓ ∃r.B ⋢ ∃r.(A ⊓ B)", non("∃r.A ⊓ ∃r.B", "∃r.(A ⊓ B)"));
  verifier("∀r.A ⊓ ∀r.B ⊑ ∀r.(A ⊓ B)", oui("∀r.A ⊓ ∀r.B", "∀r.(A ⊓ B)"));
  verifier("∀r.(A ⊓ B) ⊑ ∀r.A ⊓ ∀r.B", oui("∀r.(A ⊓ B)", "∀r.A ⊓ ∀r.B"));
  verifier("∀r.A ⊔ ∀r.B ⊑ ∀r.(A ⊔ B)", oui("∀r.A ⊔ ∀r.B", "∀r.(A ⊔ B)"));
  verifier("∀r.(A ⊔ B) ⋢ ∀r.A ⊔ ∀r.B", non("∀r.(A ⊔ B)", "∀r.A ⊔ ∀r.B"));
  verifier("∃r.A ⊔ ∃r.B ⊑ ∃r.(A ⊔ B)", oui("∃r.A ⊔ ∃r.B", "∃r.(A ⊔ B)"));
  verifier("∃r.(A ⊔ B) ⊑ ∃r.A ⊔ ∃r.B", oui("∃r.(A ⊔ B)", "∃r.A ⊔ ∃r.B"));
  verifier("¬∃r.A ⊑ ∀r.¬A", oui("¬∃r.A", "∀r.¬A"));
  verifier("∀r.¬A ⊑ ¬∃r.A", oui("∀r.¬A", "¬∃r.A"));
  verifier("¬∀r.A ⊑ ∃r.¬A", oui("¬∀r.A", "∃r.¬A"));
  verifier("De Morgan : ¬(A ⊓ B) ⊑ ¬A ⊔ ¬B", oui("¬(A ⊓ B)", "¬A ⊔ ¬B"));
  verifier("De Morgan : ¬A ⊓ ¬B ⊑ ¬(A ⊔ B)", oui("¬A ⊓ ¬B", "¬(A ⊔ B)"));
  verifier("∀r.A ⋢ ∃r.A (le contre-modèle n'a pas de successeur)", non("∀r.A", "∃r.A"));
  verifier("∃r.A ⋢ ∀r.A", non("∃r.A", "∀r.A"));
  verifier("distributivité : A ⊓ (B ⊔ C) ⊑ (A ⊓ B) ⊔ (A ⊓ C)", oui("A ⊓ (B ⊔ C)", "(A ⊓ B) ⊔ (A ⊓ C)"));
  verifier("∃r.∃r.A ⋢ ∃r.A", non("∃r.∃r.A", "∃r.A"));
  verifier("subsomption transitive (exemple)", oui("∃r.(A ⊓ B ⊓ C)", "∃r.A") && oui("∃r.A", "∃r.(A ⊔ B)") && oui("∃r.(A ⊓ B ⊓ C)", "∃r.(A ⊔ B)"));
  verifier("équivalence ∀r.A ⊓ ∀r.B ≡ ∀r.(A ⊓ B)", D.equivalents(C("∀r.A ⊓ ∀r.B"), C("∀r.(A ⊓ B)")) === "oui");
  verifier("non-équivalence de ∃r.A ⊓ ∃r.B et ∃r.(A ⊓ B)", D.equivalents(C("∃r.A ⊓ ∃r.B"), C("∃r.(A ⊓ B)")) === "non");
  verifier("disjoints : A et ¬A", D.disjoints(C("A"), C("¬A")) === "oui");
  verifier("non disjoints : A et B", D.disjoints(C("A"), C("B")) === "non");
  verifier("subsumption : inconnu faute de budget", D.subsume(C("A ⊓ B ⊓ C ⊓ E"), C("A ⊓ B"), [], 1).verdict === "inconnu");
  verifier("la subsomption se justifie par des clashs", sub("A ⊓ B", "A").clashs.length > 0);
}

/* ---------- TBox acyclique ---------- */

{
  const def = (s: string) => {
    const r = D.lireDefinition(s);
    if (!r.ok) throw new Error(r.erreur);
    return r.valeur;
  };
  const tbox: D.TBox = [def("Mère ≡ Femme ⊓ ∃aEnfant.Personne"), def("Femme ≡ Personne ⊓ ¬Homme"), def("Médecin ⊑ Personne"), def("Parent ≡ Mère ⊔ Père"), def("Père ≡ Homme ⊓ ∃aEnfant.Personne")];
  verifier("TBox acyclique acceptée", D.verifierTBox(tbox).ok);
  const ordre = D.verifierTBox(tbox);
  verifier("ordre de dépliage : Femme avant Mère", ordre.ok && ordre.valeur.indexOf("Femme") < ordre.valeur.indexOf("Mère"));
  verifier("ordre de dépliage : Mère avant Parent", ordre.ok && ordre.valeur.indexOf("Mère") < ordre.valeur.indexOf("Parent"));
  const cyc = D.verifierTBox([def("A ≡ ∃r.B"), def("B ≡ A ⊓ C")]);
  verifier("TBox cyclique refusée", !cyc.ok && cyc.erreur.includes("cyclique"), JSON.stringify(cyc));
  const auto = D.verifierTBox([def("A ≡ ∃r.A")]);
  verifier("auto-définition refusée", !auto.ok && auto.erreur.includes("A → A"));
  const dbl = D.verifierTBox([def("A ≡ B"), def("A ⊑ C")]);
  verifier("double définition refusée", !dbl.ok && dbl.erreur.includes("deux fois"));
  verifierEgal("dépliage de Mère", D.ecrireConcept(D.deplier(C("Mère"), tbox)), "Personne ⊓ ¬Homme ⊓ ∃aEnfant.Personne");
  verifierEgal("dépliage d'une inclusion primitive", D.ecrireConcept(D.deplier(C("Médecin"), tbox)), "Médecin* ⊓ Personne");
  verifierEgal("dépliage dans un quantificateur", D.ecrireConcept(D.deplier(C("∃aEnfant.Femme"), tbox)), "∃aEnfant.(Personne ⊓ ¬Homme)");
  verifier("lecture de A := C", def("A := B ⊓ C").genre === "equiv" && def("A <= B").genre === "inclus");
  verifier("lecture d'un axiome invalide", !D.lireDefinition("A B").ok && !D.lireDefinition("A ≡ (B").ok);
  verifierEgal("écriture d'une définition", D.ecrireDefinition(def("Mère ≡ Femme ⊓ ∃aEnfant.Personne")), "Mère ≡ Femme ⊓ ∃aEnfant.Personne");
  verifier("Mère ⊑ Femme", sub("Mère", "Femme", tbox).verdict === "oui");
  verifier("Mère ⊑ Personne", sub("Mère", "Personne", tbox).verdict === "oui");
  verifier("Mère ⊑ Parent", sub("Mère", "Parent", tbox).verdict === "oui");
  verifier("Parent ⋢ Mère", sub("Parent", "Mère", tbox).verdict === "non");
  verifier("Mère et Père sont disjoints", D.disjoints(C("Mère"), C("Père"), tbox) === "oui");
  verifier("Médecin ⊑ Personne (primitif)", sub("Médecin", "Personne", tbox).verdict === "oui");
  verifier("Personne ⋢ Médecin", sub("Personne", "Médecin", tbox).verdict === "non");
  verifier("Mère ⊓ Médecin satisfiable", sat("Mère ⊓ Médecin", tbox).verdict === "oui");
  const r = sat("Mère ⊓ Médecin", tbox);
  verifier("modèle avec TBox : noms définis interprétés", !!r.modele && !!r.racine && D.satisfaitConcept(C("Mère ⊓ Médecin"), r.modele, r.racine) && D.definitionViolee(r.modele, tbox) === null && !("Médecin*" in r.modele.concepts), JSON.stringify(r));
  verifier("Mère ⊓ Père insatisfiable", sat("Mère ⊓ Père", tbox).verdict === "non");
  verifier("Mère ⊓ ¬Femme insatisfiable", sat("Mère ⊓ ¬Femme", tbox).verdict === "non");
  verifier("une TBox cyclique fait lever une erreur", (() => { try { D.satisfiable(C("A"), [def("A ≡ ∃r.A")]); return false; } catch { return true; } })());
  verifier("ABox et TBox : incohérence", D.coherenceABox([D.assertionConcept("alice", C("Mère")), D.assertionConcept("alice", C("Homme"))], tbox).verdict === "non");
  verifier("TBox : définition primitive satisfaite par le modèle", (() => {
    const q = D.satisfiable(C("Médecin"), tbox);
    return q.verdict === "oui" && !!q.modele && D.definitionViolee(q.modele, tbox) === null;
  })());
  verifierEgal("première-ordre d'une définition", D.definitionVersPremierOrdre(def("Mère ≡ Femme ⊓ ∃aEnfant.Personne")), "∀x(Mère(x) ↔ (Femme(x) ∧ ∃y(aEnfant(x, y) ∧ Personne(y))))");
  verifierEgal("première-ordre d'une inclusion", D.definitionVersPremierOrdre(def("Chat ⊑ Animal")), "∀x(Chat(x) → Animal(x))");
}

/* ---------- ABox ---------- */

{
  const ab = (...l: string[]): D.ABox => l.map((s) => {
    const r = D.lireAssertion(s);
    if (!r.ok) throw new Error(r.erreur);
    return r.valeur;
  });
  verifierEgal("assertion de concept", D.lireAssertion("Médecin(alice)"), { ok: true, valeur: { t: "concept", individu: "alice", concept: D.atome("Médecin") } });
  verifierEgal("assertion de rôle", D.lireAssertion("aEnfant(alice, bob)"), { ok: true, valeur: { t: "role", role: "aEnfant", de: "alice", vers: "bob" } });
  verifierEgal("assertion d'un concept complexe", D.lireAssertion("(Humain ⊓ ∃aEnfant.Médecin)(alice)").ok, true);
  verifier("assertion invalide", !D.lireAssertion("alice").ok && !D.lireAssertion("(A ⊓)(a)").ok);
  verifierEgal("écriture d'une assertion", ab("(Humain ⊓ ∃aEnfant.Médecin)(alice)", "aEnfant(alice, bob)", "Médecin(bob)").map(D.ecrireAssertion), ["(Humain ⊓ ∃aEnfant.Médecin)(alice)", "aEnfant(alice, bob)", "Médecin(bob)"]);
  const coh = (...l: string[]) => D.coherenceABox(ab(...l));
  const c1 = coh("Médecin(bob)", "aEnfant(alice, bob)", "∀aEnfant.¬Médecin(alice)");
  verifier("ABox incohérente par ∀", c1.verdict === "non");
  const c2 = coh("Médecin(bob)", "aEnfant(alice, bob)", "(∃aEnfant.Médecin)(alice)");
  verifier("ABox cohérente avec modèle vérifié", c2.verdict === "oui" && !!c2.modele && D.assertionViolee(c2.modele, ab("Médecin(bob)", "aEnfant(alice, bob)", "(∃aEnfant.Médecin)(alice)")) === null);
  verifierEgal("le domaine nomme les individus", c2.modele?.domaine, ["bob", "alice"]);
  verifier("ABox : A(a) et ¬A(a)", coh("A(a)", "¬A(a)").verdict === "non");
  verifier("ABox : A(a) et ¬A(b)", coh("A(a)", "¬A(b)").verdict === "oui");
  verifier("ABox vide cohérente", D.coherenceABox([]).verdict === "oui");
  verifier("ABox : ∃r.A(a) crée un successeur", (() => {
    const r = coh("(∃r.A)(a)");
    return r.verdict === "oui" && (r.modele?.domaine.length ?? 0) === 2;
  })());
  verifier("ABox : ∀r.A(a), r(a, b), ¬A(b) incohérente", coh("(∀r.A)(a)", "r(a, b)", "¬A(b)").verdict === "non");
  verifier("ABox : un cycle de rôles est possible", coh("r(a, b)", "r(b, a)", "(∀r.∀r.A)(a)", "¬A(a)").verdict === "non");
  verifier("ABox : cycle cohérent", coh("r(a, b)", "r(b, a)", "(∀r.∀r.A)(a)", "A(a)").verdict === "oui");
  verifier("ABox : disjonction", coh("(A ⊔ B)(a)", "¬A(a)").verdict === "oui" && coh("(A ⊔ B)(a)", "¬A(a)", "¬B(a)").verdict === "non");
  const aboxFamille = ab("aEnfant(alice, bob)", "Médecin(bob)");
  verifier("instance : alice est un parent de médecin", D.estInstance(aboxFamille, "alice", C("∃aEnfant.Médecin")) === "oui");
  verifier("instance : alice n'est pas forcément médecin", D.estInstance(aboxFamille, "alice", C("Médecin")) === "non");
  verifier("instance : bob est médecin", D.estInstance(aboxFamille, "bob", C("Médecin ⊔ A")) === "oui");
  verifier("instance : ∀aEnfant.Médecin(alice)", D.estInstance(aboxFamille, "alice", C("∀aEnfant.Médecin")) === "non");
  verifier("instance : avec ∀ et un seul enfant", D.estInstance(ab("aEnfant(alice, bob)", "Médecin(bob)", "(∀aEnfant.Médecin)(alice)"), "alice", C("∀aEnfant.Médecin")) === "oui");
  verifier("ABox : inconnu faute de budget", D.coherenceABox(ab("(A ⊔ B)(a)", "(C ⊔ E)(a)", "(F ⊔ G)(a)"), [], 2).verdict === "inconnu");
  verifier("assertionViolee repère l'assertion fautive", D.assertionViolee({ domaine: ["a"], concepts: {}, roles: {} }, ab("A(a)"))?.t === "concept");
}

/* ---------- Traduction vers le premier ordre ---------- */

{
  verifierEgal("FO d'un atome", D.versPremierOrdre(C("Humain")), "Humain(x)");
  verifierEgal("FO de l'exemple", D.versPremierOrdre(C("Humain ⊓ ∃aEnfant.Médecin")), "Humain(x) ∧ ∃y(aEnfant(x, y) ∧ Médecin(y))");
  verifierEgal("FO de ∀r.A", D.versPremierOrdre(C("∀r.A")), "∀y(r(x, y) → A(y))");
  verifierEgal("FO de ¬A", D.versPremierOrdre(C("¬A")), "¬A(x)");
  verifierEgal("FO de ⊤ et ⊥", [D.versPremierOrdre(C("⊤")), D.versPremierOrdre(C("⊥"))], ["⊤", "⊥"]);
  verifierEgal("FO imbriqué : variables fraîches", D.versPremierOrdre(C("∃r.∀s.A")), "∃y(r(x, y) ∧ ∀z(s(y, z) → A(z)))");
  verifierEgal("FO d'une disjonction sous un quantificateur", D.versPremierOrdre(C("∃r.(A ⊔ B)")), "∃y(r(x, y) ∧ (A(y) ∨ B(y)))");
  verifierEgal("FO d'une négation de conjonction", D.versPremierOrdre(C("¬(A ⊓ B)")), "¬(A(x) ∧ B(x))");
  verifierEgal("FO d'une assertion de concept", D.assertionVersPremierOrdre({ t: "concept", individu: "a", concept: C("A ⊓ ∃r.B") }), "A(a) ∧ ∃y(r(a, y) ∧ B(y))");
  verifierEgal("FO d'une assertion de rôle", D.assertionVersPremierOrdre({ t: "role", role: "r", de: "a", vers: "b" }), "r(a, b)");
  // La traduction a la même sémantique que l'interprétation : on l'évalue avec le moteur du premier ordre.
  let graine = 4242;
  const alea = (n: number) => {
    graine = (graine * 1103515245 + 12345) & 0x7fffffff;
    return (graine >>> 10) % n;
  };
  const gen = (p: number): D.Concept => {
    const k = p <= 0 ? alea(3) : alea(7);
    switch (k) {
      case 0:
        return D.atome("A");
      case 1:
        return D.non(D.atome("B"));
      case 2:
        return alea(4) === 0 ? D.BOTTOM : D.atome("B");
      case 3:
        return D.et(gen(p - 1), gen(p - 1));
      case 4:
        return D.ou(gen(p - 1), gen(p - 1));
      case 5:
        return D.existe("R", gen(p - 1));
      default:
        return D.tout("R", gen(p - 1));
    }
  };
  let accords = 0;
  let essais = 0;
  let toutOk = true;
  for (let k = 0; k < 12; k++) {
    const c = gen(3);
    const f = analyser(D.versPremierOrdre(c), "po");
    if (!f.ok) {
      toutOk = false;
      continue;
    }
    for (let j = 0; j < 4; j++) {
      const dom = ["1", "2", "3"].slice(0, 1 + alea(3));
      const paires = dom.flatMap((x) => dom.map((y) => [x, y] as [string, string]));
      const m: D.Modele = { domaine: dom, concepts: { A: dom.filter(() => alea(2) === 1), B: dom.filter(() => alea(2) === 1) }, roles: { R: paires.filter(() => alea(3) === 0) } };
      const M: Structure = { domaine: dom, constantes: {}, fonctions: {}, predicats: { A: new Set(m.concepts.A), B: new Set(m.concepts.B), R: new Set(m.roles.R.map(([x, y]) => `${x},${y}`)) } };
      const ext = D.extensionConcept(c, m);
      for (const e of dom) {
        essais++;
        try {
          if (satisfait(f.valeur, M, { x: e }) === ext.includes(e)) accords++;
        } catch {
          toutOk = false;
        }
      }
    }
  }
  verifier("la traduction FO s'analyse avec le moteur du premier ordre", toutOk);
  verifier("la traduction FO s'évalue comme l'interprétation ALC", essais > 20 && accords === essais, `${accords}/${essais}`);
}

console.log(`${total - echecs} / ${total} tests réussis.`);
if (echecs > 0) process.exit(1);
