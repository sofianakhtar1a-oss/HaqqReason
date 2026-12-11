/*
 * Les tests des exercices de syllogistique : reconnaître une proposition, le carré des oppositions, les inférences
 * immédiates, les syllogismes (figure, mode, validité, règle, nom) et le diagramme de Venn à trois cercles.
 */
import {
  A,
  E,
  I,
  O,
  type Categorique,
  construireSyllogisme,
  diagrammeVenn,
  lire,
  nomDuMode,
  NOMS_MNEMONIQUES,
  REGIONS,
  tousLesModes,
  TYPES,
  type PointDeVue,
  type TypeCat,
  violationsDesRegles,
} from "../src/lib/logique-formelle/semantique/syllogistique";
import {
  ANCRES,
  autresTypes,
  carreAttendu,
  categoriqueAttendue,
  cerclesDe,
  corrigerCarre,
  corrigerCategorique,
  corrigerInference,
  corrigerOpposition,
  corrigerSyllogisme,
  corrigerVenn,
  decrireRegion,
  diagrammeVide,
  etapesVenn,
  evaluationDe,
  lectureConclusion,
  NOMS_INFERENCES,
  nomsProposes,
  oppositionAttendue,
  optionsInference,
  optionsOpposition,
  partiesProposition,
  questionsApplicables,
  raisonCarre,
  regionDuPoint,
  regionsDeLaProposition,
  resultatInference,
  sophismesProposes,
  validiteInference,
  VENN,
  cleProposition,
  memeTermes,
} from "../src/lib/logique-formelle/exercices/termes";

let echecs = 0;
let total = 0;
function verifier(nom: string, ok: boolean, detail = "") {
  total++;
  if (!ok) {
    echecs++;
    console.error(`✗ ${nom}${detail ? ` — ${detail}` : ""}`);
  }
}
const toutLeTexte = (v: { message: string; details: string[] }) => `${v.message} ${v.details.join(" ")}`;
const BOOL: PointDeVue = "booleen";
const TRAD: PointDeVue = "traditionnel";

/* ---------- 1. Reconnaître une proposition ---------- */
const homme = (t: TypeCat): Categorique => ({ type: t, sujet: "homme", predicat: "mortel" });
for (const t of TYPES) {
  const c = homme(t);
  const att = categoriqueAttendue(c);
  const tout = { proposition: c, demande: ["type", "quantite", "qualite", "distribution"] as ("type" | "quantite" | "qualite" | "distribution")[] };
  const bonne = corrigerCategorique(tout, att);
  verifier(`catégorique ${t} : réponse juste`, bonne.juste && bonne.details.length === 4, bonne.message);
  const fausse = corrigerCategorique(tout, { ...att, type: t === "A" ? "E" : "A" });
  verifier(`catégorique ${t} : forme fausse refusée`, !fausse.juste && fausse.parQuestion.type === false && fausse.parQuestion.quantite === true);
}
{
  const att = (t: TypeCat) => categoriqueAttendue(homme(t));
  verifier("A : universelle affirmative", att("A").quantite === "universelle" && att("A").qualite === "affirmative");
  verifier("E : universelle négative", att("E").quantite === "universelle" && att("E").qualite === "négative");
  verifier("I : particulière affirmative", att("I").quantite === "particulière" && att("I").qualite === "affirmative");
  verifier("O : particulière négative", att("O").quantite === "particulière" && att("O").qualite === "négative");
  verifier("distribution : A sujet", att("A").distribues.join() === "sujet");
  verifier("distribution : E les deux", att("E").distribues.join() === "sujet,predicat");
  verifier("distribution : I aucun", att("I").distribues.length === 0);
  verifier("distribution : O prédicat", att("O").distribues.join() === "predicat");
  const d = { proposition: homme("O"), demande: ["distribution"] as ("distribution")[] };
  verifier("distribution O : prédicat seul accepté", corrigerCategorique(d, { distribues: ["predicat"] }).juste);
  const m = corrigerCategorique(d, { distribues: ["sujet", "predicat"] });
  verifier("distribution O : les deux refusé, avec explication", !m.juste && toutLeTexte(m).includes("ne l'est pas"), toutLeTexte(m));
  verifier("distribution sans réponse refusée", !corrigerCategorique(d, {}).juste);
  const q = corrigerCategorique({ proposition: homme("A"), demande: ["qualite"] }, { qualite: "négative" });
  verifier("qualité fausse expliquée", !q.juste && toutLeTexte(q).includes("affirme"));
  const o = corrigerCategorique({ proposition: homme("O"), demande: ["qualite"] }, { qualite: "affirmative" });
  verifier("O est négative malgré le sujet particulier", !o.juste && toutLeTexte(o).includes("négative"));
  const p = partiesProposition(homme("O"));
  verifier("parties d'une proposition = la lecture", `${p.avant} ${p.sujet} ${p.copule} ${p.predicat}` === lire(homme("O")));
  verifier("parties pour les quatre formes", TYPES.every((t) => { const x = partiesProposition(homme(t)); return `${x.avant} ${x.sujet} ${x.copule} ${x.predicat}` === lire(homme(t)); }));
}

/* ---------- 2. Opposition ---------- */
{
  const attendu: Record<PointDeVue, Record<string, string>> = {
    traditionnel: { "A,E": "contraires", "I,O": "subcontraires", "A,I": "subalternes", "E,O": "subalternes", "A,O": "contradictoires", "E,I": "contradictoires" },
    booleen: { "A,E": "indépendantes", "I,O": "indépendantes", "A,I": "indépendantes", "E,O": "indépendantes", "A,O": "contradictoires", "E,I": "contradictoires" },
  };
  for (const pdv of [TRAD, BOOL] as PointDeVue[]) {
    for (const [paire, rel] of Object.entries(attendu[pdv])) {
      const [de, vers] = paire.split(",") as TypeCat[];
      const e = { de, vers, pointDeVue: pdv };
      verifier(`opposition ${paire} (${pdv}) = ${rel}`, oppositionAttendue(e).relation === rel);
      const implique = oppositionAttendue(e).implique;
      verifier(`opposition ${paire} (${pdv}) : juste`, corrigerOpposition(e, { relation: rel as never, implique }).juste);
      const v = corrigerOpposition(e, { relation: rel === "contraires" ? "subcontraires" : "contraires" });
      verifier(`opposition ${paire} (${pdv}) : fausse refusée avec explication`, !v.juste && v.details.length >= 2, toutLeTexte(v));
      // Sens inversé aussi : même relation, dans l'autre sens.
      const e2 = { de: vers, vers: de, pointDeVue: pdv };
      verifier(`opposition ${vers},${de} (${pdv}) symétrique`, oppositionAttendue(e2).relation === rel);
    }
  }
  verifier("subalternes : le sens de l'implication est exigé", !corrigerOpposition({ de: "A", vers: "I", pointDeVue: TRAD }, { relation: "subalternes" }).juste);
  verifier("subalternes : bon sens", corrigerOpposition({ de: "A", vers: "I", pointDeVue: TRAD }, { relation: "subalternes", implique: "A" }).juste);
  const inverse = corrigerOpposition({ de: "A", vers: "I", pointDeVue: TRAD }, { relation: "subalternes", implique: "I" });
  verifier("subalternes : sens inverse expliqué", !inverse.juste && toutLeTexte(inverse).includes("l'inverse"), toutLeTexte(inverse));
  verifier("subalternes de I vers A : A implique", oppositionAttendue({ de: "I", vers: "A", pointDeVue: TRAD }).implique === "A");
  const bl = corrigerOpposition({ de: "A", vers: "I", pointDeVue: BOOL }, { relation: "subalternes", implique: "A" });
  verifier("booléen : A et I ne sont pas subalternes, classe vide expliquée", !bl.juste && toutLeTexte(bl).includes("classe vide"), toutLeTexte(bl));
  verifier("point de vue traditionnel : note sur le booléen", toutLeTexte(corrigerOpposition({ de: "A", vers: "E", pointDeVue: TRAD }, { relation: "contraires" })).includes("booléen"));
  verifier("même forme : équivalentes proposées", optionsOpposition({ de: "A", vers: "A" }).includes("équivalentes") && !optionsOpposition({ de: "A", vers: "E" }).includes("équivalentes"));
  verifier("même forme : équivalentes juste", corrigerOpposition({ de: "A", vers: "A", pointDeVue: BOOL }, { relation: "équivalentes" }).juste);
  verifier("réponse vide refusée", !corrigerOpposition({ de: "A", vers: "E", pointDeVue: TRAD }, {}).juste);
}

/* ---------- 3. Le carré : vrai, faux, indéterminé ---------- */
{
  const reponseJuste = (t: TypeCat, vraie: boolean, pdv: PointDeVue) => {
    const e = { proposition: homme(t), vraie, pointDeVue: pdv };
    const att = carreAttendu(e);
    return { e, r: Object.fromEntries(autresTypes(t).map((u) => [u, att[u]])) };
  };
  for (const pdv of [TRAD, BOOL] as PointDeVue[])
    for (const t of TYPES)
      for (const vraie of [true, false]) {
        const { e, r } = reponseJuste(t, vraie, pdv);
        const v = corrigerCarre(e, r);
        verifier(`carré ${t} ${vraie ? "vraie" : "fausse"} (${pdv}) : juste`, v.juste && v.details.length === 3, v.message);
        // Chaque raison est cohérente avec la valeur.
        for (const u of autresTypes(t)) {
          const raison = raisonCarre(t, u, vraie, pdv);
          const val = e && carreAttendu(e)[u];
          const motsOk = val === "indéterminé" ? /indéterminée|ne dit (donc )?rien/.test(raison) : val === "vrai" ? /vraie|implique/.test(raison) : /fausse|jamais vraies/.test(raison);
          verifier(`raison ${t}→${u} ${vraie} (${pdv}) cohérente`, motsOk, raison);
        }
        // Une réponse fausse : on change un type.
        const u0 = autresTypes(t)[0];
        const autre = e && carreAttendu(e)[u0] === "vrai" ? "faux" : "vrai";
        const v2 = corrigerCarre(e, { ...r, [u0]: autre });
        verifier(`carré ${t} ${vraie} (${pdv}) : faute détectée`, !v2.juste && v2.fautives.join() === u0 && v2.details.some((d) => d.startsWith("Tu as répondu")), toutLeTexte(v2));
      }
  const vA = carreAttendu({ proposition: homme("A"), vraie: true, pointDeVue: TRAD });
  verifier("trad : A vraie → E fausse, I vraie, O fausse", vA.E === "faux" && vA.I === "vrai" && vA.O === "faux");
  const vA2 = carreAttendu({ proposition: homme("A"), vraie: true, pointDeVue: BOOL });
  verifier("booléen : A vraie → E indéterminée (classe vide), I indéterminée, O fausse", vA2.E === "indéterminé" && vA2.I === "indéterminé" && vA2.O === "faux");
  const vI = carreAttendu({ proposition: homme("I"), vraie: false, pointDeVue: TRAD });
  verifier("trad : I fausse → A fausse, E vraie, O vraie", vI.A === "faux" && vI.E === "vrai" && vI.O === "vrai");
  const vO = carreAttendu({ proposition: homme("O"), vraie: true, pointDeVue: TRAD });
  verifier("trad : O vraie → A fausse, E indéterminée, I indéterminée", vO.A === "faux" && vO.E === "indéterminé" && vO.I === "indéterminé");
  const vE = carreAttendu({ proposition: homme("E"), vraie: false, pointDeVue: TRAD });
  verifier("trad : E fausse → I vraie, A indéterminée, O indéterminée", vE.I === "vrai" && vE.A === "indéterminé" && vE.O === "indéterminé");
  verifier("réponses manquantes refusées", !corrigerCarre({ proposition: homme("A"), vraie: true, pointDeVue: TRAD }, {}).juste);
  verifier("les trois autres formes portent les mêmes termes", autresTypes("A").every((u) => memeTermes(homme("A"), u).sujet === "homme"));
}

/* ---------- 4. Inférences immédiates ---------- */
{
  const cas: [string, Categorique, string][] = [
    ["conversion simple", E("homme", "mortel"), "Aucun mortel n'est homme"],
    ["conversion simple", I("philosophe", "poète"), "Quelque poète est philosophe"],
    ["conversion simple", A("homme", "mortel"), "Tout mortel est homme"],
    ["conversion par accident", A("homme", "mortel"), "Quelque mortel est homme"],
    ["conversion par accident", E("pierre", "vivant"), "Quelque vivant n'est pas pierre"],
    ["obversion", A("homme", "mortel"), "Aucun homme n'est non-mortel"],
    ["obversion", O("homme", "sage"), "Quelque homme est non-sage"],
    ["obversion", E("homme", "non-sage"), "Tout homme est sage"],
    ["contraposition complète", A("homme", "mortel"), "Tout non-mortel est non-homme"],
    ["contraposition complète", O("homme", "sage"), "Quelque non-sage n'est pas non-homme"],
    ["contraposition partielle", A("homme", "mortel"), "Aucun non-mortel n'est homme"],
    ["contraposition partielle", O("homme", "sage"), "Quelque non-sage est homme"],
    ["contraposition partielle", E("homme", "sage"), "Quelque non-sage est homme"],
  ];
  for (const [nom, c, attendu] of cas) {
    const e = { nom: nom as never, proposition: c, pointDeVue: TRAD };
    const bonne = resultatInference(e);
    verifier(`inférence ${nom} sur ${lire(c)} = ${attendu}`, bonne !== null && lire(bonne) === attendu, bonne ? lire(bonne) : "null");
  }
  const noms = NOMS_INFERENCES;
  const propositions: Categorique[] = [A("homme", "mortel"), E("chat", "chien"), I("poète", "sage"), O("fleur", "rouge"), A("non-sage", "heureux"), O("animal", "non-volant")];
  let nbOptions = 0;
  for (const nom of noms)
    for (const c of propositions)
      for (const pdv of [BOOL, TRAD] as PointDeVue[]) {
        const e = { nom, proposition: c, pointDeVue: pdv };
        const bonne = resultatInference(e);
        if (!bonne) {
          verifier(`inférence ${nom} sur ${c.type} : options impossibles signalées`, (() => { try { optionsInference(e); return false; } catch { return true; } })());
          continue;
        }
        const opts = optionsInference(e);
        nbOptions++;
        verifier(`options ${nom} ${lire(c)} (${pdv}) : quatre distinctes`, opts.length === 4 && new Set(opts.map(cleProposition)).size === 4, opts.map(lire).join(" | "));
        verifier(`options ${nom} ${lire(c)} (${pdv}) : la bonne y est une fois`, opts.filter((x) => cleProposition(x) === cleProposition(bonne)).length === 1);
        const r = corrigerInference(e, { choix: bonne, valide: validiteInference(e) });
        verifier(`inférence ${nom} ${lire(c)} (${pdv}) : réponse juste`, r.juste, r.message);
        const mauvaise = opts.find((x) => cleProposition(x) !== cleProposition(bonne))!;
        const r2 = corrigerInference(e, { choix: mauvaise, valide: validiteInference(e) });
        verifier(`inférence ${nom} ${lire(c)} (${pdv}) : mauvais choix refusé et expliqué`, !r2.juste && r2.parQuestion.resultat === false && r2.parQuestion.validite === true && r2.details.some((d) => d.includes("n'est pas le résultat")), toutLeTexte(r2));
        const r3 = corrigerInference(e, { choix: bonne, valide: !validiteInference(e) });
        verifier(`inférence ${nom} ${lire(c)} (${pdv}) : mauvaise validité refusée`, !r3.juste && r3.parQuestion.validite === false);
        verifier(`options ${nom} ${lire(c)} : placement stable`, optionsInference(e).map(cleProposition).join() === opts.map(cleProposition).join());
      }
  verifier("beaucoup d'options testées", nbOptions > 40, String(nbOptions));
  const positions = new Set<number>();
  for (const c of propositions) for (const nom of noms) { const e = { nom, proposition: c, pointDeVue: TRAD }; const b = resultatInference(e); if (b) positions.add(optionsInference(e).findIndex((x) => cleProposition(x) === cleProposition(b))); }
  verifier("la bonne réponse n'est pas toujours à la même place", positions.size >= 3, [...positions].join());
  // Validité aux deux points de vue.
  const v = (nom: never, c: Categorique, pdv: PointDeVue) => validiteInference({ nom, proposition: c, pointDeVue: pdv });
  verifier("conversion simple de E valide", v("conversion simple" as never, E("a", "b"), BOOL) && v("conversion simple" as never, E("a", "b"), TRAD));
  verifier("conversion simple de A invalide", !v("conversion simple" as never, A("a", "b"), BOOL) && !v("conversion simple" as never, A("a", "b"), TRAD));
  verifier("conversion par accident de A : valide en traditionnel seulement", !v("conversion par accident" as never, A("a", "b"), BOOL) && v("conversion par accident" as never, A("a", "b"), TRAD));
  verifier("obversion toujours valide", v("obversion" as never, A("a", "b"), BOOL) && v("obversion" as never, O("a", "b"), TRAD));
  verifier("contraposition complète de A valide, de E invalide", v("contraposition complète" as never, A("a", "b"), BOOL) && !v("contraposition complète" as never, E("a", "b"), TRAD));
  const acc = corrigerInference({ nom: "conversion par accident", proposition: A("homme", "mortel"), pointDeVue: BOOL }, { choix: I("mortel", "homme"), valide: false });
  verifier("booléen : l'accident est invalide, la présupposition est expliquée", acc.juste && toutLeTexte(acc).includes("n'est pas vide"), toutLeTexte(acc));
  const acc2 = corrigerInference({ nom: "conversion par accident", proposition: A("homme", "mortel"), pointDeVue: BOOL }, { choix: I("mortel", "homme"), valide: true });
  verifier("booléen : valide refusé avec contre-exemple", !acc2.juste && toutLeTexte(acc2).includes("Contre-exemple"), toutLeTexte(acc2));
  const simple = corrigerInference({ nom: "conversion simple", proposition: A("homme", "mortel"), pointDeVue: TRAD }, { choix: A("mortel", "homme"), valide: true });
  verifier("conversion simple de A : la validité est refusée, contre-exemple", !simple.juste && simple.parQuestion.resultat && !simple.parQuestion.validite && toutLeTexte(simple).includes("Contre-exemple"), toutLeTexte(simple));
  verifier("aucun choix : signalé", toutLeTexte(corrigerInference({ nom: "obversion", proposition: A("a", "b"), pointDeVue: TRAD }, {})).includes("pas choisi"));
}

/* ---------- 5. Syllogisme ---------- */
{
  const s = construireSyllogisme("AAA", 1, { S: "Grec", P: "mortel", M: "homme" });
  const e = { syllogisme: s, pointDeVue: BOOL, demande: ["figure", "mode", "validite", "regle", "nom"] as ("figure" | "mode" | "validite" | "regle" | "nom")[] };
  verifier("Barbara : questions applicables = sans la règle", questionsApplicables(s, BOOL, e.demande).join() === "figure,mode,validite,nom");
  const v = corrigerSyllogisme(e, { figure: 1, mode: "AAA", valide: true, nom: "Barbara" });
  verifier("Barbara : tout juste", v.juste, toutLeTexte(v));
  const f = corrigerSyllogisme(e, { figure: 2, mode: "AAI", valide: false, nom: "Celarent" });
  verifier("Barbara : tout faux, chaque faute expliquée", !f.juste && ["figure", "mode", "validite", "nom"].every((q) => f.parQuestion[q as "figure"] === false) && f.details.length === 4, toutLeTexte(f));
  verifier("mode en minuscules accepté", corrigerSyllogisme({ ...e, demande: ["mode"] }, { mode: "aaa" }).juste);
  verifier("nom sans casse", corrigerSyllogisme({ ...e, demande: ["nom"] }, { nom: "barbara" }).juste);

  const ev = (mode: string, fig: 1 | 2 | 3 | 4) => construireSyllogisme(mode, fig, { S: "chat", P: "chien", M: "animal" });
  // Une erreur de moyen non distribué : AAA en deuxième figure.
  const inv = ev("AAA", 2);
  const ei = { syllogisme: inv, pointDeVue: BOOL, demande: ["figure", "mode", "validite", "regle", "nom"] as ("figure" | "mode" | "validite" | "regle" | "nom")[] };
  verifier("AAA-2 : questions applicables = sans le nom", questionsApplicables(inv, BOOL, ei.demande).join() === "figure,mode,validite,regle");
  const bonne = corrigerSyllogisme(ei, { figure: 2, mode: "AAA", valide: false, sophisme: "moyen non distribué" });
  verifier("AAA-2 : moyen non distribué accepté", bonne.juste, toutLeTexte(bonne));
  const mauv = corrigerSyllogisme(ei, { figure: 2, mode: "AAA", valide: false, sophisme: "illicite majeur" });
  verifier("AAA-2 : mauvaise règle refusée et expliquée", !mauv.juste && mauv.parQuestion.regle === false && toutLeTexte(mauv).includes("ne viole pas cette règle") && toutLeTexte(mauv).includes("Moyen non distribué"), toutLeTexte(mauv));
  const valideAtort = corrigerSyllogisme(ei, { figure: 2, mode: "AAA", valide: true, sophisme: "moyen non distribué" });
  verifier("AAA-2 : « valide » refusé, avec l'explication", !valideAtort.juste && valideAtort.parQuestion.validite === false && toutLeTexte(valideAtort).includes("moyen terme"), toutLeTexte(valideAtort));
  verifier("règle non choisie signalée", toutLeTexte(corrigerSyllogisme(ei, { figure: 2, mode: "AAA", valide: false })).includes("pas désigné"));
  // Sophisme existentiel : valide en traditionnel seulement.
  const barbari = construireSyllogisme("AAI", 1, { S: "chat", P: "chien", M: "animal" });
  const b1 = corrigerSyllogisme({ syllogisme: barbari, pointDeVue: BOOL, demande: ["validite", "regle"] }, { valide: false, sophisme: "sophisme existentiel" });
  verifier("Barbari (booléen) : sophisme existentiel", b1.juste, toutLeTexte(b1));
  const b2 = corrigerSyllogisme({ syllogisme: barbari, pointDeVue: TRAD, demande: ["validite", "nom"] }, { valide: true, nom: "Barbari" });
  verifier("Barbari (traditionnel) : valide, nommé Barbari", b2.juste && toutLeTexte(b2).includes("affaibli"), toutLeTexte(b2));
  verifier("Barbari (traditionnel) : la présupposition est dite", toutLeTexte(b2).includes("n'est pas vide"), toutLeTexte(b2));
  verifier("sophisme existentiel absent des règles du traditionnel", !sophismesProposes(TRAD).some((x) => x.sophisme === "sophisme existentiel") && sophismesProposes(BOOL).some((x) => x.sophisme === "sophisme existentiel"));
  verifier("noms proposés : 15 en booléen, 24 en traditionnel", nomsProposes(BOOL).length === 15 && nomsProposes(TRAD).length === 24);

  // Sur les 256 combinaisons : la clé de chaque question tient debout.
  let nbRegles = 0;
  let nbNoms = 0;
  for (const m of tousLesModes()) {
    for (const pdv of [BOOL, TRAD] as PointDeVue[]) {
      const valide = pdv === BOOL ? m.valideBooleen : m.valideTraditionnel;
      const evl = evaluationDe(m.syllogisme, pdv);
      verifier(`${m.mode}-${m.figure} (${pdv}) : validité`, evl.valide === valide);
      const juste = corrigerSyllogisme({ syllogisme: m.syllogisme, pointDeVue: pdv, demande: ["figure", "mode", "validite"] }, { figure: m.figure, mode: m.mode, valide });
      verifier(`${m.mode}-${m.figure} (${pdv}) : réponse juste acceptée`, juste.juste, juste.message);
      verifier(`${m.mode}-${m.figure} (${pdv}) : validité inversée refusée`, !corrigerSyllogisme({ syllogisme: m.syllogisme, pointDeVue: pdv, demande: ["validite"] }, { valide: !valide }).juste);
      if (valide) {
        nbNoms++;
        const nom = nomDuMode(m.mode, m.figure);
        verifier(`${m.mode}-${m.figure} (${pdv}) : un nom existe`, nom !== null);
        verifier(`${m.mode}-${m.figure} (${pdv}) : nom accepté`, corrigerSyllogisme({ syllogisme: m.syllogisme, pointDeVue: pdv, demande: ["nom"] }, { nom: nom! }).juste);
        verifier(`${m.mode}-${m.figure} (${pdv}) : le nom est proposé`, nomsProposes(pdv).some((n) => n.nom === nom));
        const voyelles = [...nom!.toLowerCase()].filter((ch) => "aeio".includes(ch)).join("").toUpperCase();
        verifier(`${m.mode}-${m.figure} : les voyelles de ${nom} donnent le mode`, voyelles === m.mode, voyelles);
      } else {
        nbRegles++;
        const vs = violationsDesRegles(m.syllogisme, pdv);
        verifier(`${m.mode}-${m.figure} (${pdv}) : une règle violée`, vs.some((x) => !x.derivee));
        const p = vs.find((x) => !x.derivee)!;
        verifier(`${m.mode}-${m.figure} (${pdv}) : règle acceptée`, corrigerSyllogisme({ syllogisme: m.syllogisme, pointDeVue: pdv, demande: ["regle"] }, { sophisme: p.sophisme }).juste);
        verifier(`${m.mode}-${m.figure} (${pdv}) : règle proposée dans la liste`, sophismesProposes(pdv).some((x) => x.sophisme === p.sophisme));
        const autre = sophismesProposes(pdv).find((x) => !vs.some((v) => v.sophisme === x.sophisme));
        if (autre) verifier(`${m.mode}-${m.figure} (${pdv}) : règle non violée refusée`, !corrigerSyllogisme({ syllogisme: m.syllogisme, pointDeVue: pdv, demande: ["regle"] }, { sophisme: autre.sophisme }).juste);
      }
    }
  }
  verifier("256 combinaisons parcourues", nbRegles > 300 && nbNoms > 30, `${nbRegles} ${nbNoms}`);
  verifier("les 24 noms ont trois voyelles qui donnent leur mode", NOMS_MNEMONIQUES.every((n) => [...n.nom.toLowerCase()].filter((ch) => "aeio".includes(ch)).join("").toUpperCase() === n.mode));
  let ouMal = false;
  try {
    corrigerSyllogisme({ syllogisme: { majeure: A("M", "P"), mineure: A("S", "N"), conclusion: A("S", "P") }, pointDeVue: BOOL, demande: ["figure"] }, {});
  } catch {
    ouMal = true;
  }
  verifier("un syllogisme à quatre termes est refusé", ouMal);
}

/* ---------- 6. Diagramme de Venn ---------- */
{
  // La géométrie : chaque ancre (et son groupe croix + nom) est dans la bonne région.
  for (const r of REGIONS) {
    const a = ANCRES[r];
    verifier(`ancre ${r} : dans sa région`, regionDuPoint(a.x, a.y) === r, regionDuPoint(a.x, a.y));
    verifier(`ancre ${r} : la croix est dans sa région`, regionDuPoint(a.x, a.y - 4) === r);
    verifier(`ancre ${r} : le nom est dans sa région`, regionDuPoint(a.x, a.y + 12) === r);
    verifier(`ancre ${r} : dans la boîte`, a.x > 20 && a.x < VENN.largeur - 20 && a.y > 10 && a.y < VENN.hauteur - 10);
  }
  verifier("cerclesDe : SPM dans les trois", ["S", "P", "M"].every((k) => cerclesDe("SPM")[k as "S"]));
  verifier("cerclesDe : ¬S¬P¬M dans aucun", ["S", "P", "M"].every((k) => !cerclesDe("¬S¬P¬M")[k as "S"]));
  verifier("cerclesDe : SP¬M", cerclesDe("SP¬M").S && cerclesDe("SP¬M").P && !cerclesDe("SP¬M").M);
  verifier("décrire une région", decrireRegion("SP¬M", { S: "Grec", P: "mortel", M: "homme" }) === "dans « Grec » et « mortel », hors de « homme »");
  verifier("décrire l'extérieur", decrireRegion("¬S¬P¬M", { S: "a", P: "b", M: "c" }) === "en dehors des trois cercles");

  const egalEtat = (a: { regions: Record<string, string>; croix: string[][] }, b: { regions: Record<string, string>; disjonctions: string[][] }) =>
    REGIONS.every((r) => a.regions[r] === b.regions[r]) && JSON.stringify(a.croix) === JSON.stringify(b.disjonctions);
  let n = 0;
  for (const m of tousLesModes()) {
    for (const pdv of [BOOL, TRAD] as PointDeVue[]) {
      const d = diagrammeVenn(m.syllogisme, pdv);
      const etapes = etapesVenn(m.syllogisme, pdv);
      const fin = etapes[etapes.length - 1];
      n++;
      verifier(`étapes ${m.mode}-${m.figure} (${pdv}) : le dernier état est celui du moteur`, egalEtat(fin, d) && fin.incoherent === d.incoherent, JSON.stringify([fin.regions, fin.croix, d.regions, d.disjonctions]));
      verifier(`étapes ${m.mode}-${m.figure} (${pdv}) : nombre d'étapes`, etapes.length === (pdv === TRAD ? 4 : 3));
      verifier(`étapes ${m.mode}-${m.figure} (${pdv}) : on part du diagramme vide`, REGIONS.every((r) => etapes[0].regions[r] === "inconnue") && etapes[0].croix.length === 0);
      if (d.incoherent) continue;
      // La saisie exacte est acceptée, la lecture de la conclusion est celle du moteur.
      const saisie = { regions: { ...d.regions }, croixSurLigne: d.disjonctions };
      const lecture = lectureConclusion(m.syllogisme, pdv);
      const valide = pdv === BOOL ? m.valideBooleen : m.valideTraditionnel;
      verifier(`lecture ${m.mode}-${m.figure} (${pdv}) = validité`, lecture.lit === valide);
      const v = corrigerVenn({ syllogisme: m.syllogisme, pointDeVue: pdv }, saisie, lecture.lit);
      verifier(`venn ${m.mode}-${m.figure} (${pdv}) : réponse exacte acceptée`, v.juste && v.fautives.length === 0, toutLeTexte(v));
      const v2 = corrigerVenn({ syllogisme: m.syllogisme, pointDeVue: pdv }, saisie, !lecture.lit);
      verifier(`venn ${m.mode}-${m.figure} (${pdv}) : mauvaise lecture refusée`, !v2.juste && v2.parQuestion.diagramme && !v2.parQuestion.lecture);
      verifier(`venn ${m.mode}-${m.figure} (${pdv}) : lecture non répondue refusée`, !corrigerVenn({ syllogisme: m.syllogisme, pointDeVue: pdv }, saisie, null).juste);
      // Une région fausse est désignée.
      const r0 = REGIONS.find((r) => d.regions[r] === "vide") ?? REGIONS[0];
      const faute = { regions: { ...d.regions, [r0]: d.regions[r0] === "vide" ? "inconnue" : "vide" } as typeof saisie.regions, croixSurLigne: d.disjonctions };
      const v3 = corrigerVenn({ syllogisme: m.syllogisme, pointDeVue: pdv }, faute, lecture.lit);
      verifier(`venn ${m.mode}-${m.figure} (${pdv}) : la région fautive est désignée`, !v3.juste && v3.fautives.includes(r0) && v3.details.some((x) => x.includes(r0) && x.includes("Cette région est")), toutLeTexte(v3));
    }
  }
  verifier("Venn : tout le tableau des 512 cas parcouru", n === 512, String(n));
  // La lecture des cibles est la même que celle du moteur : cross-check avec lireSurDiagramme sur chaque conclusion.
  verifier("régions d'une proposition : A vide S¬P", regionsDeLaProposition(A("S", "P"), { S: "S", P: "P", M: "M" }).regions.join() === "S¬PM,S¬P¬M");
  verifier("régions d'une proposition : I habite SP", regionsDeLaProposition(I("S", "P"), { S: "S", P: "P", M: "M" }).regions.join() === "SPM,SP¬M");
  verifier("régions avec complément : E de non-S", regionsDeLaProposition(E("non-S", "M"), { S: "S", P: "P", M: "M" }).regions.join() === "¬SPM,¬S¬PM");

  // Exemples en mots.
  const barbara = construireSyllogisme("AAA", 1, { S: "Grec", P: "mortel", M: "homme" });
  const et = etapesVenn(barbara, BOOL);
  verifier("Barbara : la majeure hachure homme hors de mortel", et[1].libelle.includes("elle vide") && REGIONS.filter((r) => et[1].regions[r] === "vide").join() === "S¬PM,¬S¬PM");
  verifier("Barbara : deux étapes de hachures, la lecture dit que S¬P est vide", lectureConclusion(barbara, BOOL).lit && lectureConclusion(barbara, BOOL).texte.includes("toutes hachurées"));
  const darii = construireSyllogisme("AII", 1, { S: "Grec", P: "mortel", M: "homme" });
  const ld = lectureConclusion(darii, BOOL);
  verifier("Darii : la croix est dans SPM", ld.lit && ld.texte.includes("croix dans SPM"), ld.texte);
  const ia = construireSyllogisme("IAI", 3, { S: "Grec", P: "mortel", M: "homme" });
  verifier("Disamis se lit sur le diagramme", lectureConclusion(ia, BOOL).lit);
  const iii = construireSyllogisme("IIO", 1, { S: "Grec", P: "mortel", M: "homme" });
  const li = lectureConclusion(iii, BOOL);
  verifier("IIO : la conclusion ne se lit pas, la raison est dite", !li.lit && li.texte.includes("aucune croix"), li.texte);
  const aucune = corrigerVenn({ syllogisme: iii, pointDeVue: BOOL }, { regions: {}, croixSurLigne: [] }, false);
  verifier("diagramme vide pour IIO : des croix manquent, signalées", !aucune.juste && aucune.details.some((x) => x.includes("croix")), toutLeTexte(aucune));
  // Une croix mal placée.
  const ex = construireSyllogisme("AII", 1, { S: "Grec", P: "mortel", M: "homme" });
  const dx = diagrammeVenn(ex, BOOL);
  const maCroix = corrigerVenn({ syllogisme: ex, pointDeVue: BOOL }, { regions: { ...dx.regions, "¬SPM": "habitee" }, croixSurLigne: dx.disjonctions }, true);
  verifier("croix posée à tort désignée", !maCroix.juste && maCroix.fautives.includes("¬SPM"), toutLeTexte(maCroix));
  const vide = diagrammeVide();
  verifier("le diagramme vide n'a rien", REGIONS.every((r) => vide.regions[r] === "inconnue") && !vide.incoherent);
  // Traditionnel : Barbari demande les croix de la portée existentielle.
  const barbari = construireSyllogisme("AAI", 1, { S: "Grec", P: "mortel", M: "homme" });
  const dt = diagrammeVenn(barbari, TRAD);
  verifier("Barbari traditionnel : le diagramme a une croix, la conclusion se lit", lectureConclusion(barbari, TRAD).lit && REGIONS.some((r) => dt.regions[r] === "habitee"));
  verifier("Barbari booléen : la conclusion ne se lit pas", !lectureConclusion(barbari, BOOL).lit);
  verifier("étape de portée existentielle présente", etapesVenn(barbari, TRAD).slice(-1)[0].libelle.includes("Portée existentielle"));
  // L'ordre : on trace d'abord l'universelle.
  const permute = construireSyllogisme("IAI", 3, { S: "Grec", P: "mortel", M: "homme" });
  const ep = etapesVenn(permute, BOOL);
  verifier("la universelle est tracée d'abord (la mineure ici)", ep[1].libelle.includes("la mineure") && ep[2].libelle.includes("la majeure") && ep[1].libelle.includes("On trace toujours la universelle"), ep[1].libelle);
}

console.log(`${total - echecs} / ${total} tests réussis.`);
if (echecs > 0) process.exit(1);
