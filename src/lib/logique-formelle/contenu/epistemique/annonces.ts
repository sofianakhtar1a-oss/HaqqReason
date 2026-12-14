import type { Chapitre, ModeleSaisi } from "../types";

const classes = (cl: string[][]): [string, string][] => cl.flatMap((c) => c.flatMap((x) => c.map((y) => [x, y] as [string, string])));

/** Deux mondes : $a$ ne les distingue pas ; $p$ vraie en w1. */
const moore2: ModeleSaisi = { mondes: ["w1", "w2"], relations: { "K:a": classes([["w1", "w2"]]) }, valuation: { p: ["w1"] } };

/** Après l'annonce de $p ∧ ¬K_a p$ dans moore2 : il ne reste que w1. */
const moore2Apres: ModeleSaisi = { mondes: ["w1"], relations: { "K:a": [["w1", "w1"]] }, valuation: { p: ["w1"] } };

/** Deux agents, deux propositions : quatre mondes, chacun ne voit pas sa propre case. */
const deuxVariables: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: { "K:a": classes([["w1", "w2"], ["w3", "w4"]]), "K:b": classes([["w1", "w3"], ["w2", "w4"]]) },
  valuation: { p: ["w1", "w2"], q: ["w1", "w3"] },
};

/** Les enfants boueux, trois enfants : monde « w101 » = a et c sales, b propre. p, q, r : a, b, c est sale. */
const cube = ["000", "001", "010", "011", "100", "101", "110", "111"];
const nom = (b: string) => `w${b}`;
function enfants(gardes: string[]): ModeleSaisi {
  const g = cube.filter((b) => gardes.includes(b));
  const rel = (i: number) => {
    const cl: Record<string, string[]> = {};
    for (const b of g) (cl[b.slice(0, i) + "_" + b.slice(i + 1)] ??= []).push(nom(b));
    return classes(Object.values(cl));
  };
  const pris = (i: number) => g.filter((b) => b[i] === "1").map(nom);
  return { mondes: g.map(nom), relations: { "K:a": rel(0), "K:b": rel(1), "K:c": rel(2) }, valuation: { p: pris(0), q: pris(1), r: pris(2) } };
}
/**
 * Une annonce privée (modèle d'action de Baltag, Moss et Solecki), le modèle produit : w1 = (monde p, Aïcha lit la
 * lettre) ; w2 = (monde p, rien ne se passe) ; w3 = (monde non-p, rien ne se passe). La relation de Basile est une croyance.
 */
const lettre: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: {
    "K:a": classes([["w1"], ["w2", "w3"]]),
    "B:b": [["w1", "w2"], ["w1", "w3"], ["w2", "w2"], ["w2", "w3"], ["w3", "w2"], ["w3", "w3"]],
  },
  valuation: { p: ["w1", "w2"] },
};

/** Deux enfants, a et b, après la phrase du père : « w10 » = a sale, b propre ; w00 a disparu. p, q : a, b est sale. */
const D1: ModeleSaisi = {
  mondes: ["w01", "w10", "w11"],
  relations: { "K:a": classes([["w01", "w11"], ["w10"]]), "K:b": classes([["w10", "w11"], ["w01"]]) },
  valuation: { p: ["w10", "w11"], q: ["w01", "w11"] },
};
/** Le premier « non » général des deux enfants : aucun ne sait s'il est sale. */
const NUL2 = "¬(K_a p ∨ K_a ¬p) ∧ ¬(K_b q ∨ K_b ¬q)";

const E0 = enfants(cube);
const E1 = enfants(cube.filter((b) => b !== "000"));
const E2 = enfants(["011", "101", "110", "111"]);
const E3 = enfants(["111"]);

/** Cheryl : p, q, r, s = mai, juin, juillet, août ; t, u, v, x, y, z = 14, 15, 16, 17, 18, 19. $a$ = Albert (connaît le mois), $b$ = Bernard (connaît le jour). */
const dates: [string, number][] = [["mai", 15], ["mai", 16], ["mai", 19], ["juin", 17], ["juin", 18], ["juil", 14], ["juil", 16], ["aout", 14], ["aout", 15], ["aout", 17]];
const LM: Record<string, string> = { mai: "p", juin: "q", juil: "r", aout: "s" };
const LJ: Record<number, string> = { 14: "t", 15: "u", 16: "v", 17: "x", 18: "y", 19: "z" };
function cheryl(garde: (d: [string, number]) => boolean): ModeleSaisi {
  const g = dates.filter(garde);
  const n = (d: [string, number]) => `${d[0]}${d[1]}`;
  const parM: Record<string, string[]> = {};
  const parJ: Record<number, string[]> = {};
  const val: Record<string, string[]> = {};
  for (const d of g) {
    (parM[d[0]] ??= []).push(n(d));
    (parJ[d[1]] ??= []).push(n(d));
    (val[LM[d[0]]] ??= []).push(n(d));
    (val[LJ[d[1]]] ??= []).push(n(d));
  }
  return { mondes: g.map(n), relations: { "K:a": classes(Object.values(parM)), "K:b": classes(Object.values(parJ)) }, valuation: val };
}
const C0 = cheryl(() => true);
const C1 = cheryl((d) => d[0] === "juil" || d[0] === "aout");
const C2 = cheryl((d) => (d[0] === "juil" && d[1] === 16) || (d[0] === "aout" && d[1] !== 14));

const SAIT_A = "(K_a t ∨ K_a u ∨ K_a v ∨ K_a x ∨ K_a y ∨ K_a z)";
const SAIT_B = "(K_b p ∨ K_b q ∨ K_b r ∨ K_b s)";
const AL1 = `(¬${SAIT_A} ∧ K_a ¬${SAIT_B})`;
const BE = SAIT_B;
const NUL = "(¬K_a p ∧ ¬K_a ¬p) ∧ (¬K_b q ∧ ¬K_b ¬q) ∧ (¬K_c r ∧ ¬K_c ¬r)";

export const annonces: Chapitre = {
  id: "annonces",
  titre: "Les annonces publiques",
  resume: "Ce qui change quand on annonce une vérité à tout le monde : la restriction du modèle, les axiomes de réduction, les annonces qui se réfutent, les enfants boueux, l'anniversaire de Cheryl.",
  notions: [
    { id: "restriction", nom: "L'annonce comme restriction du modèle" },
    { id: "clauses", nom: "Les opérateurs [!φ] et ⟨!φ⟩ : clauses de vérité" },
    { id: "reduction", nom: "Les axiomes de réduction de Plaza" },
    { id: "succes", nom: "Formules qui réussissent et formules qui échouent" },
    { id: "moore", nom: "Les annonces de Moore qui se réfutent" },
    { id: "sequence", nom: "Annonces en séquence" },
    { id: "enfants", nom: "Les enfants boueux" },
    { id: "cheryl", nom: "L'anniversaire de Cheryl" },
    { id: "commun-annonce", nom: "Annonce et savoir commun" },
    { id: "del", nom: "Au-delà : la logique épistémique dynamique" },
    { id: "crochets-annonce", nom: "[!φ] et ⟨!φ⟩ : boîte et diamant d'annonce, à distinguer de □ et ◇" },
  ],
  sections: [
    {
      id: "idee",
      titre: "Apprendre, c'est écarter des mondes",
      blocs: [
        {
          b: "histoire",
          titre: "de Plaza à Baltag, Moss et Solecki",
          t: [
            "La logique de l'annonce publique est introduite par Jan Plaza en 1989 (« Logics of public communications », *Proceedings of the 4th International Symposium on Methodologies for Intelligent Systems* ; republié dans *Synthese* en 2007), et indépendamment par Gerbrandy et Groeneveld (« Reasoning about information change », 1997). Ses axiomes de réduction en font un enrichissement *sans coût d'expressivité* de la logique épistémique.",
            "En 1998, Alexandru Baltag, Lawrence Moss et Sławomir Solecki généralisent l'annonce publique aux événements quelconques (annonces privées, semi-privées, tromperie) par les **modèles d'action** : c'est la **logique épistémique dynamique** (DEL). Le manuel de référence est celui de van Ditmarsch, van der Hoek et Kooi, *Dynamic Epistemic Logic* (2007).",
          ],
        },
        {
          b: "p",
          t: "Jusqu'ici, les modèles épistémiques sont figés : ils décrivent ce que les agents savent à un instant. Mais le savoir change quand on apprend. L'idée de Plaza est que, lorsqu'une information vraie est annoncée **à tous, publiquement**, chacun apprend $φ$, apprend que les autres l'apprennent, et ainsi de suite : tous les mondes où $φ$ est fausse sont écartés par tous, sans exception.",
        },
        {
          b: "ex",
          titre: "« Qui est-ce ? »",
          t: "Dans le jeu « Qui est-ce ? », chacun cherche le personnage secret de l'autre parmi une grille de visages. Tu demandes : « Ton personnage porte-t-il des lunettes ? » On te répond « non », et tu rabats toutes les cartes des personnages à lunettes. Tu n'as rien ajouté sur ton plateau : tu as **retiré** des possibilités. Une annonce publique fait la même chose, pour tous les agents à la fois, et chacun voit les autres rabattre les mêmes cartes.",
        },
        {
          b: "def",
          titre: "mise à jour par annonce publique",
          t: "Soit un modèle M et une formule $φ$. Le modèle *M|φ* (lis : « M restreint à $φ$ », ou « M après l'annonce de $φ$ ») est la **restriction** de M aux mondes où $φ$ est vraie : on garde ces mondes, on restreint chaque relation *R_a* et la valuation à ces mondes, on jette le reste.",
        },
        {
          b: "p",
          t: "On n'inscrit rien de nouveau dans le modèle, on le raccourcit. Les faits ne changent pas : si $p$ était vraie en $w$, elle l'est encore. Seul change ce que les agents peuvent encore envisager.",
        },
        {
          b: "p",
          t: "Pour parler de ce qui est vrai **après** une annonce, on écrit $[!φ]ψ$ (« après l'annonce de $φ$, $ψ$ est vraie ») et $⟨!φ⟩ψ$ (« $φ$ peut être annoncée, et après, $ψ$ »). Le point d'exclamation signale l'annonce. Ces crochets sont la boîte et le diamant de la logique dynamique (chapitre « La logique dynamique propositionnelle »), où le programme est ici l'annonce ; on ne les lit pas comme $□$ et $◇$, qui parlent d'accessibilité. La définition précise suit le modèle."
        },
        {
          b: "kripke",
          modele: moore2,
          formules: ["p", "K_a p", "[!p]K_a p", "⟨!p⟩K_a p"],
          titre: "Annoncer p",
          legende: "$a$ ne distingue pas w1 (où $p$ est vraie) de w2. Avant l'annonce, il ne sait pas $p$. Annoncer $p$ écarte w2 : en w1, $[!p]K_a p$ est vraie. En w2, $p$ est fausse : on ne peut pas annoncer $p$ de façon véridique, et $[!p]K_a p$ y est vraie à vide, tandis que $⟨!p⟩K_a p$ y est fausse.",
        },
        {
          b: "h",
          t: "La syntaxe et la sémantique",
        },
        {
          b: "def",
          titre: "les opérateurs d'annonce",
          t: [
            "Dans le langage épistémique, on ajoute : si $φ$ et $ψ$ sont des formules, $[!φ]ψ$ et $⟨!φ⟩ψ$ en sont aussi. (La littérature écrit *[φ]ψ* ou *[φ!]ψ* ; ce cours écrit $[!φ]ψ$.) $[!φ]ψ$ se lit « après l'annonce (véridique) de $φ$, $ψ$ est vraie ».",
            "$w ⊨ [!φ]ψ$ quand, **si** $w ⊨ φ$, alors $ψ$ est vraie en $w$ dans *M|φ*.",
            "$w ⊨ ⟨!φ⟩ψ$ quand $w ⊨ φ$ **et** $ψ$ est vraie en $w$ dans *M|φ*.",
          ],
        },
        {
          b: "p",
          t: "L'annonce n'est possible que si $φ$ est vraie : on ne peut annoncer que du vrai (**véridique**). Quand $φ$ est fausse en $w$, l'annonce n'a pas lieu, et la boîte $[!φ]ψ$ est vraie à vide, comme une boîte sans successeur. Les deux opérateurs sont duaux : $⟨!φ⟩ψ ↔ ¬[!φ]¬ψ$, et $⟨!φ⟩ψ ↔ (φ ∧ [!φ]ψ)$ (une annonce est une action déterministe : un seul modèle suit).",
        },
        {
          b: "piege",
          titre: "boîte et diamant ne sont pas interchangeables",
          t: "$[!φ]ψ$ est vraie dès que $φ$ est fausse ; $⟨!φ⟩ψ$ exige que $φ$ soit vraie. Pour dire « on peut annoncer $φ$, et ensuite $ψ$ est vraie », il faut le diamant (ou $φ ∧ [!φ]ψ$). Écrire $[!φ]ψ$ seul ne garantit pas que l'annonce est possible.",
        },
        {
          b: "kripke",
          modele: deuxVariables,
          formules: ["K_a p", "[!(p ∨ q)]K_a p", "[!(p ∧ q)]K_a p", "[!(p ∧ q)]K_b q", "⟨!q⟩K_b q"],
          titre: "Quatre mondes, deux agents",
          legende: "$a$ ne distingue pas w1 de w2 ni w3 de w4 : il connaît donc $p$ (vraie en w1 et w2) mais pas $q$. $b$ ne distingue pas w1 de w3 ni w2 de w4 : il connaît $q$ (vraie en w1 et w3) mais pas $p$. Teste en w1 : après l'annonce de $p ∧ q$, il ne reste que w1 et chacun sait tout.",
        },
        {
          b: "h",
          t: "Les axiomes de réduction",
        },
        {
          b: "p",
          t: "On peut calculer ce qui est vrai après une annonce sans jamais dessiner le modèle réduit : il suffit de pousser l'annonce vers l'intérieur de la formule, jusqu'à ce qu'elle disparaisse.",
        },
        {
          b: "thm",
          nom: "axiomes de réduction de Plaza",
          t: [
            "Les équivalences suivantes sont valides (pour toute variable $p$ et toutes formules $φ$, $ψ$, $χ$) :",
            "(R1) $[!φ]p ↔ (φ → p)$ ;",
            "(R2) $[!φ]¬ψ ↔ (φ → ¬[!φ]ψ)$ ;",
            "(R3) $[!φ](ψ ∧ χ) ↔ ([!φ]ψ ∧ [!φ]χ)$ ;",
            "(R4) $[!φ]K_a ψ ↔ (φ → K_a [!φ]ψ)$ ;",
            "(R5) $[!φ][!ψ]χ ↔ [!(φ ∧ [!φ]ψ)]χ$.",
          ],
          preuve: [
            "(R1) Les faits ne changent pas : si $φ$ est vraie, $p$ est vraie après l'annonce si et seulement si elle l'était avant. (R2) Si $φ$ est vraie, $¬ψ$ est vraie après l'annonce quand $ψ$ ne l'est pas : c'est la négation de $[!φ]ψ$ (on suppose $φ$ vraie, sinon les deux côtés sont vrais à vide). (R3) La conjonction se calcule monde par monde.",
            "(R4) Supposons $φ$ vraie en $w$. $K_a ψ$ est vraie en $w$ dans *M|φ* quand $ψ$ est vraie, dans *M|φ*, en tout $v$ tel que *w R_a v* **et** $v$ survit, c'est-à-dire $v ⊨ φ$ : c'est dire que $[!φ]ψ$ est vraie en tout *R_a*-successeur de $w$ dans M (les successeurs où $φ$ est fausse la rendent vraie à vide). (R5) Annoncer $φ$ puis $ψ$ revient à annoncer la formule qui dit « $φ$ est vraie, et $ψ$ le sera après l'annonce de $φ$ ».",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "(R1) Les faits ne bougent pas", t: "« Après l'annonce de $φ$, $p$ est vraie » revient à « si $φ$ est vraie, $p$ l'est » : une annonce n'a jamais changé un fait." },
            { titre: "(R2) La négation", t: "« Après $φ$, $ψ$ est fausse » revient à « si $φ$ est vraie, il est faux qu'après $φ$, $ψ$ soit vraie » : on fait passer l'annonce sous la négation, en gardant la condition que $φ$ puisse être annoncée." },
            { titre: "(R3) La conjonction", t: "« Après $φ$, $ψ$ et $χ$ » revient à « après $φ$, $ψ$ ; et après $φ$, $χ$ »." },
            { titre: "(R4) Le savoir", t: "« Après $φ$, $a$ sait $ψ$ » revient à « si $φ$ est vraie, $a$ sait déjà que, après l'annonce de $φ$, $ψ$ sera vraie » : l'agent anticipe l'annonce dans chacun des mondes qu'il envisage." },
            { titre: "(R5) Deux annonces de suite", t: "« Après $φ$ puis $ψ$, $χ$ » revient à « après une seule annonce, celle de $φ ∧ [!φ]ψ$, $χ$ » : $φ$ est vraie, et $ψ$ le sera une fois $φ$ annoncée." },
          ],
        },
        {
          b: "piege",
          titre: "ne pas étendre (R1) à n'importe quelle formule",
          t: "(R1) donne $[!φ]p ↔ (φ → p)$ pour une **variable** $p$, parce qu'une annonce ne change pas les faits. On ne peut pas l'écrire pour une formule quelconque, car une annonce change le savoir. Dans le modèle à deux mondes, en $w1$, $a$ ignore $p$ : $p → ¬K_a p$ y est vraie. Mais après l'annonce de $p$, $a$ sait $p$ : $[!p]¬K_a p$ y est fausse. C'est pourquoi il faut un axiome par connecteur et par opérateur, et pourquoi (R4) fait passer l'annonce **sous** $K_a$ au lieu de la faire disparaître.",
        },
        {
          b: "p",
          t: "Chaque axiome remplace un opérateur d'annonce par des opérateurs plus petits, jusqu'à ne plus laisser d'annonce. C'est ce qui donne la complétude : tout théorème de la logique des annonces se ramène à un théorème de la logique épistémique de base. Mais attention : la traduction peut faire grossir la formule de façon exponentielle (Lutz, 2006), et les annonces permettent de dire les choses beaucoup plus brièvement.",
        },
        {
          b: "ex",
          titre: "un calcul de réduction",
          t: [
            "Montrons que $[!p]K_a p$ est valide : on a réussi à faire savoir $p$ à $a$ en l'annonçant.",
            "(R4) : $[!p]K_a p ↔ (p → K_a [!p]p)$. (R1) : $[!p]p ↔ (p → p)$, qui est valide ; donc $K_a [!p]p$ est valide, par nécessitation. Il reste $p → ⊤$ : valide.",
          ],
        },
        {
          b: "ex",
          titre: "réduire, puis vérifier sur un modèle",
          t: [
            "Que dit $[!(p ∨ q)]K_a p$ dans le modèle à quatre mondes ? Réduisons d'abord, pas à pas.",
            "(1) (R4) fait passer l'annonce sous $K_a$ : $[!(p ∨ q)]K_a p ↔ ((p ∨ q) → K_a [!(p ∨ q)]p)$.",
            "(2) (R1) l'élimine devant la variable : $[!(p ∨ q)]p ↔ ((p ∨ q) → p)$.",
            "(3) On remplace : la formule équivaut à $(p ∨ q) → K_a((p ∨ q) → p)$, où il ne reste aucune annonce.",
            "(4) On lit : comme $(p ∨ q) → p$ équivaut à $q → p$, la formule dit que, si l'annonce est possible, $a$ savait **déjà** que $q$ entraîne $p$.",
            "(5) On vérifie : en $w3$, $a$ hésite entre $w3$ et $w4$ ; en $w3$, $q$ est vraie et $p$ fausse, donc $a$ ne savait pas que $q$ entraîne $p$, et la formule est fausse en $w3$. Le calcul direct donne le même verdict : l'annonce écarte $w4$, il ne reste à $a$ que $w3$, où $p$ est fausse.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Une annonce $φ$ restreint le modèle aux mondes où $φ$ est vraie ; $[!φ]ψ$ est vraie à vide si $φ$ est fausse.",
            "$⟨!φ⟩ψ$ équivaut à $φ ∧ [!φ]ψ$ ; l'annonce est déterministe.",
            "Les cinq axiomes de réduction éliminent les annonces : la logique des annonces est aussi expressive que la logique épistémique.",
          ],
        },
      ],
    },
    {
      id: "echec",
      titre: "Annonces qui réussissent et annonces qui se réfutent",
      blocs: [
        {
          b: "p",
          t: "On s'attend à ce qu'une fois l'annonce de $φ$ faite, $φ$ soit vraie : tout le monde vient d'apprendre que $φ$. C'est vrai pour $p$, mais pas pour toute formule.",
        },
        {
          b: "def",
          titre: "formule qui réussit, qui échoue",
          t: "$φ$ **réussit** quand $[!φ]φ$ est valide (annoncée, elle reste vraie). Elle **échoue** (ou est **auto-réfutante**) quand $⟨!φ⟩φ$ peut être fausse : annoncée véridiquement, elle devient fausse.",
        },
        {
          b: "thm",
          nom: "les formules préservées réussissent",
          t: "Une formule qui reste vraie quand on écarte des mondes (on dit qu'elle est **préservée** par restriction) réussit. C'est le cas des formules **positives**, construites à partir de $p$, $¬p$, $⊤$, $⊥$ par $∧$, $∨$ et $K_a$ (et $C_G$ et $E_G$). En particulier $p$, $K_a p$ et $K_a p ∨ K_b q$ réussissent.",
          preuve: "Par récurrence sur $φ$ positive : si $v$ survit à la restriction, les valeurs de $p$ et de $¬p$ ne changent pas ; $∧$ et $∨$ se calculent sur place ; pour $K_a χ$, les successeurs de $v$ après restriction forment un sous-ensemble de ceux d'avant, et $χ$ reste vraie en chacun par hypothèse de récurrence : donc $K_a χ$ reste vraie. Une formule préservée vraie en $w$ est vraie en $w$ dans *M|φ* : $[!φ]φ$.",
        },
        {
          b: "p",
          t: "Le contraire est la **formule de Moore**. Cette formule, $p ∧ ¬K_a p$, dit : « $p$ est vraie et $a$ ne le sait pas ». Elle peut être vraie : elle l'est en w1 dans le modèle à deux mondes. Mais **annoncée**, elle devient fausse : $a$ apprend $p$, donc sait $p$, donc la seconde moitié est fausse.",
        },
        {
          b: "kripke",
          modele: moore2,
          formules: ["p ∧ ¬K_a p", "⟨!(p ∧ ¬K_a p)⟩K_a p", "⟨!(p ∧ ¬K_a p)⟩(p ∧ ¬K_a p)", "[!(p ∧ ¬K_a p)]¬(p ∧ ¬K_a p)"],
          titre: "Moore, avant l'annonce",
          legende: "En w1, $p ∧ ¬K_a p$ est vraie. Après son annonce, $a$ sait $p$ ($⟨!(p ∧ ¬K_a p)⟩K_a p$ vraie en w1), donc la formule annoncée est fausse ($⟨!(p ∧ ¬K_a p)⟩(p ∧ ¬K_a p)$ fausse) : elle s'est réfutée.",
        },
        {
          b: "kripke",
          modele: moore2Apres,
          formules: ["p", "K_a p", "p ∧ ¬K_a p"],
          titre: "Moore, après l'annonce",
          legende: "Il ne reste que w1 : $a$ n'a plus de monde où $p$ est fausse à envisager. $K_a p$ est vraie, et la formule de Moore, fausse.",
        },
        {
          b: "thm",
          nom: "Moore par les axiomes de réduction",
          t: "$[!(p ∧ ¬K_a p)]¬(p ∧ ¬K_a p)$ est valide : après l'annonce, la formule annoncée est toujours fausse (là où elle a pu être annoncée).",
          preuve: [
            "Posons $μ ≝ p ∧ ¬K_a p$. Par (R3), (R1), (R2) : $[!μ]μ ↔ (μ → p) ∧ (μ → ¬[!μ]K_a p)$. La première conjonction est valide. Par (R4), $[!μ]K_a p ↔ (μ → K_a [!μ]p)$, et $[!μ]p ↔ (μ → p)$ est valide, donc $K_a [!μ]p$ est valide, donc $[!μ]K_a p$ est valide.",
            "Il reste $μ → ¬⊤$, c'est-à-dire $¬μ$ : donc $[!μ]μ ↔ ¬μ$. D'où $[!μ]¬μ ↔ (μ → ¬[!μ]μ)$, c'est-à-dire $μ → μ$ : valide.",
          ],
        },
        {
          b: "rem",
          t: "La formule de Moore est le point de départ du chapitre « Paradoxes du savoir » : elle y est étudiée avec le savoir et la croyance, et on y verra que l'impossibilité de la savoir est l'un des paradoxes de Fitch et de l'examen surprise.",
        },
        {
          b: "p",
          t: "Il existe aussi des formules qui réussissent sans être préservées. $¬K_a p$ en est une, dans les modèles S5 : après son annonce, $a$ ne sait toujours pas $p$, parce que tous les mondes d'une classe d'indiscernabilité de $a$ ont la même valeur de $K_a p$, donc survivent ensemble. Mais une autre annonce peut la rendre fausse : $[!p]¬K_a p$ n'est pas valide.",
        },
        {
          b: "h",
          t: "Annoncer en séquence",
        },
        {
          b: "p",
          t: "Annoncer $φ$ puis $ψ$ n'est pas annoncer $φ ∧ ψ$. Le second $ψ$ est évalué dans le modèle déjà réduit, et il peut y avoir une autre valeur. L'axiome (R5) dit ce qu'est la séquence : l'annonce unique de $φ ∧ [!φ]ψ$.",
        },
        {
          b: "ex",
          titre: "p puis ¬K_a p",
          t: "Dans le modèle à deux mondes, on peut annoncer $p ∧ ¬K_a p$ en une fois (vraie en w1). On ne peut pas annoncer $p$ **puis** $¬K_a p$ : après $p$, $a$ sait $p$, et $¬K_a p$ est fausse partout. La séquence $⟨!p⟩⟨!¬K_a p⟩⊤$ est fausse en w1, alors que $⟨!(p ∧ ¬K_a p)⟩⊤$ y est vraie.",
        },
        {
          b: "piege",
          titre: "l'ordre compte",
          t: "$[!φ][!ψ]χ$ et $[!ψ][!φ]χ$ ne sont pas équivalentes en général. Chaque annonce change le modèle dans lequel la suivante est évaluée.",
        },
      ],
    },
    {
      id: "enfants",
      titre: "Les enfants boueux",
      blocs: [
        {
          b: "histoire",
          titre: "un casse-tête qui voyage",
          t: "Sous des formes variées (maris trompés, sages aux chapeaux, dames dans un train), il circule depuis les années 1950 (Littlewood, 1953 ; Gamow et Stern, 1958). Sous le nom de « enfants boueux » (*muddy children*), il est popularisé en logique épistémique par Halpern et Moses et par Fagin, Halpern, Moses et Vardi (1995).",
        },
        {
          b: "p",
          t: "Le cœur du casse-tête tient en deux questions. Comment une phrase que chacun sait déjà vraie peut-elle apprendre quelque chose ? Et comment des « je ne sais pas » peuvent-ils faire savoir ? Commence par deux enfants.",
        },
        {
          b: "ex",
          titre: "deux enfants, pas à pas",
          t: [
            "Aïcha ($a$) et Basile ($b$) ont tous deux le front sale ; chacun voit le front de l'autre, pas le sien. Leur père dit : « Au moins l'un de vous est sale », puis demande : « Savez-vous si vous êtes sales ? » Chacun répond à voix haute, en même temps que l'autre.",
            "Premier tour. Aïcha raisonne : « Basile est sale. Si moi j'étais propre, Basile verrait un front propre ; comme au moins l'un de nous est sale, il saurait que c'est lui. » Mais rien ne lui permet d'exclure qu'elle soit sale aussi : elle répond « non ». Basile, dans la même position, répond « non ».",
            "Deuxième tour. Aïcha a entendu le « non » de Basile. Si elle était propre, Basile aurait su dès le premier tour qu'il était sale. Il ne l'a pas su : donc elle est sale. Elle répond « oui », et Basile aussi, par le même raisonnement.",
            "Deux choses ont servi : la phrase du père et le « non » de Basile, publics l'un et l'autre. Sans la phrase du père, le raisonnement d'Aïcha s'arrête net : si elle était propre, Basile verrait un front propre… et n'en conclurait rien, faute de savoir que quelqu'un est sale.",
          ],
        },
        {
          b: "kripke",
          modele: D1,
          formules: ["K_a p ∨ K_a ¬p", "K_b q ∨ K_b ¬q", `⟨!(${NUL2})⟩(K_a p ∧ K_b q)`],
          titre: "Deux enfants, après la phrase du père",
          legende: "$p$ : « Aïcha est sale » ; $q$ : « Basile est sale ». Il reste w10 (Aïcha seule sale), w01 (Basile seul) et w11 (les deux) ; w00 a disparu. En w11, aucun des deux ne sait s'il est sale. Le premier « non » général écarte w10 et w01, où l'un aurait su : la dernière formule, vraie en w11 seulement, dit qu'après ce « non », chacun sait qu'il est sale.",
        },
        {
          b: "p",
          t: "**L'énoncé.** Trois enfants jouent dehors ; certains se sont sali le front. Chaque enfant voit le front des deux autres, mais pas le sien. Leur père dit : « Au moins l'un de vous est sale. » Puis il répète, plusieurs fois, la même question à tous : « Quelqu'un sait-il s'il est sale ? ». Chaque enfant répond, publiquement, « oui » ou « non » ; tous sont intelligents et honnêtes. Que se passe-t-il ?",
        },
        {
          b: "p",
          t: "**Le modèle.** Les variables $p$, $q$, $r$ disent que $a$, $b$, $c$ sont sales. Un monde est un triplet : « w101 » est le monde où $a$ et $c$ sont sales. L'enfant $a$ ne distingue que les mondes qui ne diffèrent que par $a$ (il ne voit pas son propre front) : on a huit mondes et trois relations d'équivalence, les arêtes d'un cube.",
        },
        {
          b: "kripke",
          modele: E0,
          formules: ["p ∨ q ∨ r", "K_a p ∨ K_a ¬p", "E_{a,b,c}(p ∨ q ∨ r)", "C_{a,b,c}(p ∨ q ∨ r)"],
          titre: "Avant que le père parle",
          legende: "Huit mondes. En w011 ($b$ et $c$ sales), $a$ voit deux fronts sales : chacun sait donc qu'« au moins un est sale ». Pourtant ce n'est pas un savoir commun (dernière formule : fausse partout) : en w000, personne ne voit de boue.",
        },
        {
          b: "p",
          t: "**Première annonce.** Le père dit $p ∨ q ∨ r$ : le monde w000 disparaît et l'on obtient le modèle *M₁*. Si deux enfants au moins sont sales, chacun voyait déjà un front sale : l'annonce ne lui apprend rien sur l'état du monde. Elle apprend pourtant quelque chose au groupe : le fait « au moins un est sale », qui était connu de chacun, devient un savoir **commun**.",
        },
        {
          b: "kripke",
          modele: E1,
          formules: ["K_a p ∨ K_a ¬p", "K_b q ∨ K_b ¬q", "K_c r ∨ K_c ¬r", "C_{a,b,c}(p ∨ q ∨ r)"],
          titre: "Après « au moins un est sale »",
          legende: "Sept mondes. Un enfant ne connaît son état que dans le monde où il est seul sale (w100 pour $a$) : il voit deux fronts propres et sait qu'il est sale. Partout ailleurs, personne ne sait. Le savoir commun de $p ∨ q ∨ r$ est maintenant vrai partout.",
        },
        {
          b: "p",
          t: "**Premier tour.** Si un seul enfant était sale, il verrait deux fronts propres et saurait qu'il est sale : il répondrait « oui ». Quand tous répondent « non », c'est une annonce publique : « personne ne sait son état », c'est-à-dire $(¬K_a p ∧ ¬K_a ¬p) ∧ (¬K_b q ∧ ¬K_b ¬q) ∧ (¬K_c r ∧ ¬K_c ¬r)$. Elle écarte w100, w010 et w001, les mondes où un enfant solitaire aurait su.",
        },
        {
          b: "kripke",
          modele: E2,
          formules: ["K_a p ∨ K_a ¬p", "K_b q ∨ K_b ¬q", "K_c r ∨ K_c ¬r"],
          titre: "Après un premier « non » général",
          legende: "Quatre mondes : w011, w101, w110, w111. En w110, $a$ voit $b$ sale, $c$ propre : il hésite entre w110 et w010, ce dernier écarté ; il sait donc qu'il est sale. $b$ aussi. $c$ ne sait rien (propre en w110, sale en w111). Deux sales : ils répondent « oui » au deuxième tour.",
        },
        {
          b: "kripke",
          modele: E3,
          formules: ["K_a p", "K_b q", "K_c r"],
          titre: "Après un deuxième « non » général",
          legende: "Si les trois sont sales, le deuxième « non » écarte w011, w101 et w110. Il ne reste que w111 : chacun sait qu'il est sale et répond « oui » au troisième tour.",
        },
        {
          b: "thm",
          nom: "théorème des enfants boueux",
          t: "Avec $n$ enfants dont exactement k ≥ 1 sont sales, supposons que le père annonce qu'au moins un l'est, puis pose à chaque tour la même question à tous, les réponses étant publiques. Alors les $k$ enfants sales répondent « oui » au tour $k$ (et ne le font pas plus tôt), et tous les autres enfants répondent « oui » au tour k + 1.",
          preuve: [
            "Montrons par récurrence sur $j$ que, après l'annonce du père et j - 1 « non » généraux (donc avant le $j$-ième tour), les mondes qui restent sont exactement ceux qui ont **au moins $j$ enfants sales**. Pour j = 1, c'est l'annonce du père.",
            "Au tour $j$, considérons un monde de ceux qui restent. S'il a exactement $j$ sales, un enfant sale y voit j - 1 sales ; il hésite entre ce monde et celui où il serait propre, qui n'a que j - 1 sales et a été écarté : il sait qu'il est sale et répond « oui ». Un enfant propre, lui, voit $j$ sales et hésite entre ce monde et celui où il serait sale (j + 1 sales), tous deux conservés : il répond « non ». S'il a plus de $j$ sales, chacun hésite entre deux mondes qui ont au moins $j$ sales (le sien et le sien avec son front inversé) : tout le monde répond « non ». Le « non » général écarte donc exactement les mondes à $j$ sales, d'où l'hypothèse au rang j + 1.",
            "Avec $k$ sales, le monde réel a exactement $k$ sales : au tour $k$, les sales répondent « oui » et les propres « non ». Un enfant propre, qui voit $k$ sales, entend alors $k$ « oui » publics ; il sait que ceux qui ont répondu sont sales et qu'il n'est pas du nombre : il répond « oui » au tour k + 1.",
          ],
        },
        {
          b: "piege",
          titre: "des réponses publiques et simultanées",
          t: "Le raisonnement suppose que tous les enfants répondent en même temps, et à voix haute. Si un enfant répondait en privé, son « non » n'apprendrait rien aux autres ; si les enfants répondaient l'un après l'autre, chaque réponse serait une annonce séparée, qui informerait déjà les suivants, et le compte des tours changerait. Il suppose aussi que tous sont honnêtes et raisonnent sans faute, et que cela même est un savoir commun.",
        },
        {
          b: "p",
          t: "**Ce qu'apporte le père.** Si k ≥ 2, chaque enfant voit au moins un front sale : le fait « au moins un est sale » est connu de tous avant l'annonce. Alors pourquoi la faire ? Parce que, avec $k$ sales, ce fait est un savoir mutuel de niveau k - 1 (de proche en proche, on atteint le monde sans boue en $k$ pas), mais pas de niveau $k$. Les « non » ne pourraient rien faire avancer sans point de départ commun : l'annonce du père, publique, rend le fait **commun** ($[!(p ∨ q ∨ r)]C_{a,b,c}(p ∨ q ∨ r)$ est valide : voir la section « Annonce et savoir commun »).",
        },
        {
          b: "rem",
          t: "La récurrence de la preuve dit que, après j - 1 « non », « au moins $j$ enfants sont sales » est un savoir commun : chaque « non » général fait monter ce seuil d'une unité. Un enfant sale qui voit exactement j - 1 sales sait alors qu'il est le $j$-ième. C'est l'exemple type de ce que les annonces ajoutent au savoir commun du chapitre « Connaissance commune et distribuée ».",
        },
        {
          b: "retenir",
          titre: "À retenir sur les enfants boueux",
          t: [
            "Avec $k$ enfants sales, les sales savent au tour $k$, les propres au tour k + 1.",
            "La phrase du père n'apprend rien à chacun dès que deux enfants au moins sont sales ; elle rend le fait **commun**, et c'est ce qui permet aux « non » d'informer.",
            "Chaque « non » général est une annonce publique : il écarte les mondes où quelqu'un aurait su.",
            "Tout repose sur la publicité des paroles et sur le savoir commun des règles du jeu.",
          ],
        },
      ],
    },
    {
      id: "cheryl",
      titre: "L'anniversaire de Cheryl",
      blocs: [
        {
          b: "histoire",
          titre: "un problème d'olympiade devenu viral",
          t: "En avril 2015, un problème de l'Olympiade de mathématiques de Singapour et d'Asie (SASMO), posté sur les réseaux sociaux par un présentateur de télévision, fait le tour d'Internet : « Cheryl's birthday ». C'est un cousin d'un problème plus ancien de Freudenthal, « Somme et produit » (1969). Les deux se résolvent par une suite d'annonces publiques.",
        },
        {
          b: "p",
          t: "**L'énoncé.** Albert et Bernard veulent connaître la date d'anniversaire de Cheryl. Elle propose dix dates : 15, 16 et 19 mai ; 17 et 18 juin ; 14 et 16 juillet ; 14, 15 et 17 août. Elle confie le **mois** à Albert et le **jour** à Bernard. Albert dit : « Je ne sais pas quand est l'anniversaire de Cheryl, mais je sais que Bernard ne le sait pas non plus. » Bernard répond : « Je ne le savais pas, mais maintenant je le sais. » Albert conclut : « Alors moi aussi, maintenant, je le sais. » Quelle est la date ?",
        },
        {
          b: "kripke",
          modele: C0,
          formules: [SAIT_B, `K_a ¬${SAIT_B}`, AL1],
          titre: "Les dix dates",
          legende: "Chaque monde est une date. $a$ (Albert) ne distingue que les dates d'un même mois ; $b$ (Bernard) que celles d'un même jour. $p$, $q$, $r$, $s$ = mai, juin, juillet, août ; $t$, $u$, $v$, $x$, $y$, $z$ = les jours 14, 15, 16, 17, 18, 19. « Bernard sait la date » se dit $K_b p ∨ K_b q ∨ K_b r ∨ K_b s$ (s'il connaît le mois). La dernière formule est la phrase d'Albert.",
        },
        {
          b: "p",
          t: "**Première phrase d'Albert.** Elle dit deux choses : il ne sait pas la date (son mois contient plusieurs jours), et il sait que Bernard ne la sait pas. Bernard saurait si le jour est 18 ou 19, car ces jours n'apparaissent qu'une fois (18 juin, 19 mai). Albert sait que Bernard ne sait pas : son mois ne contient ni le 18 ni le 19. Mai et juin sont donc écartés. Il reste juillet et août : cinq dates.",
        },
        {
          b: "kripke",
          modele: C1,
          formules: [BE, "K_a ¬" + BE],
          titre: "Après la phrase d'Albert",
          legende: "Il reste juillet et août. Le jour 14 est encore ambigu (14 juillet, 14 août) ; les jours 15, 16 et 17 ne sont plus ambigus : Bernard saurait la date s'il avait ces jours.",
        },
        {
          b: "p",
          t: "**Phrase de Bernard.** Il dit : « Je ne le savais pas, mais maintenant je le sais. » La première moitié est déjà acquise, puisque la phrase d'Albert l'affirmait ; l'information nouvelle est la seconde : il sait maintenant. Cela n'est possible que si son jour est 15, 16 ou 17 (le 14 reste ambigu). Restent le 16 juillet, le 15 août et le 17 août.",
        },
        {
          b: "kripke",
          modele: C2,
          formules: [SAIT_A, "K_a v", "K_a u"],
          titre: "Après la phrase de Bernard",
          legende: "Trois dates. Albert, qui connaît le mois, sait la date si et seulement s'il est en juillet : un seul jour. Si c'était août, il hésiterait entre le 15 et le 17.",
        },
        {
          b: "p",
          t: "**Phrase d'Albert.** Il dit qu'il sait : son mois ne contient donc qu'une date, c'est juillet. La réponse est le **16 juillet**. Le moteur confirme ce calcul : la formule ci-dessous, qui enchaîne les trois annonces, n'est vraie qu'au 16 juillet.",
        },
        {
          b: "kripke",
          modele: C0,
          formules: [`⟨!${AL1}⟩⟨!${BE}⟩${SAIT_A}`],
          titre: "La solution en une formule",
          legende: "« On peut annoncer la phrase d'Albert, puis celle de Bernard, après quoi Albert sait la date. » Cette formule est vraie en un seul monde : juil16.",
        },
        {
          b: "rem",
          t: "L'énoncé suppose, comme dans tout problème d'annonces, que chaque phrase est vraie, véridique, entendue de tous, et que chacun sait ce que chacun sait de la règle du jeu. Ces hypothèses sont **le savoir commun de la situation initiale**. Ce sont elles qui permettent de remplacer « Albert dit… » par une annonce publique.",
        },
      ],
    },
    {
      id: "commun",
      titre: "Annonce et savoir commun",
      blocs: [
        {
          b: "p",
          t: "Pourquoi une annonce publique est-elle si puissante ? Parce que ce qu'elle apprend devient un savoir commun, du moins dans les cas simples.",
        },
        {
          b: "thm",
          nom: "annonce d'une formule préservée",
          t: "Si $φ$ est préservée par restriction (par exemple positive, ou propositionnelle), alors $[!φ]C_G φ$ est valide pour tout groupe $G$.",
          preuve: "Soit $w ⊨ φ$. Dans *M|φ*, chaque monde $v$ vérifiait $φ$ dans M (il a survécu), donc, $φ$ étant préservée, la vérifie encore dans *M|φ*. Donc $φ$ est vraie en **tous** les mondes de *M|φ*, en particulier en tout monde atteint depuis $w$ par un chemin du groupe : $C_G φ$.",
        },
        {
          b: "p",
          t: "Cela explique les enfants boueux : annoncer « au moins un est sale » rend ce fait commun. À l'inverse, la formule de Moore n'est pas préservée, et $[!(p ∧ ¬K_a p)]C_{a,b}(p ∧ ¬K_a p)$ n'est pas valide (elle est même fausse dès qu'elle est possible : la formule est fausse après l'annonce).",
        },
        {
          b: "piege",
          titre: "annonce et savoir commun relativisé",
          t: "On aimerait un axiome de réduction pour $C_G$ de la forme $[!φ]C_G ψ ↔ (φ → C_G(φ → [!φ]ψ))$. Il est faux : après l'annonce, seuls comptent les chemins qui ne traversent que des mondes $φ$, alors que *C_G(φ → …)* examine tous les chemins. Baltag, Moss et Solecki (1998) restaurent la réduction avec un opérateur de **savoir commun relativisé** *C_G(φ, ψ)* (« $ψ$ le long des chemins qui restent dans $φ$ »). Conséquence : la logique des annonces avec $C_G$ est strictement plus expressive que la logique épistémique avec $C_G$ ; les annonces n'y sont plus éliminables sans cet opérateur.",
        },
      ],
    },
    {
      id: "del",
      titre: "Au-delà de l'annonce publique",
      blocs: [
        {
          b: "p",
          t: "L'annonce publique suppose que tout le monde apprend la même chose en même temps, en sachant que les autres l'apprennent. Dans la vie, on murmure, on lit une lettre en cachette, on écoute à une porte. La logique épistémique dynamique de Baltag, Moss et Solecki (1998) traite tous ces événements d'un même coup.",
        },
        {
          b: "def",
          titre: "modèle d'action et produit",
          t: [
            "Un **modèle d'action** $E$ est lui-même un petit modèle de Kripke : ses éléments sont des **événements** $e$, chacun avec une **précondition** pre(e) (une formule qui doit être vraie pour que l'événement ait lieu) ; sa relation pour l'agent $a$ relie les événements que $a$ ne distingue pas.",
            "La **mise à jour** *M ⊗ E* a pour mondes les couples *(w, e)* tels que *w ⊨ pre(e)* ; *(w, e) R_a (v, f)* quand *w R_a v* **et** *e R_a f*. La valuation est celle de $w$.",
          ],
        },
        {
          b: "p",
          t: "L'annonce publique de $φ$ est un modèle d'action à **un seul événement**, de précondition $φ$, que chaque agent voit : le produit garde les mondes $w$ où $φ$ est vraie et rien d'autre. Une **annonce privée** à $a$ (que $b$ ignore) a deux événements : « $a$ apprend $φ$ », et « rien ne se passe », que $b$ prend pour le seul possible. Après elle, $a$ sait $φ$, et $b$ croit toujours qu'il ne s'est rien passé : cela introduit des *croyances fausses*, qui sortent du cadre S5 (voir le chapitre « La croyance »).",
        },
        {
          b: "ex",
          titre: "une lettre lue en cachette, pas à pas",
          t: [
            "Au départ, deux mondes : dans l'un, $p$ est vraie (« la réunion est annulée »), dans l'autre non ; ni Aïcha ($a$) ni Basile ($b$) ne sait $p$. Aïcha lit en cachette une lettre qui annonce $p$ ; Basile ne se doute de rien.",
            "(1) Le modèle d'action a deux événements : $e$, « Aïcha lit la lettre », de précondition $p$, et $f$, « rien ne se passe », de précondition $⊤$. Aïcha distingue $e$ de $f$ ; Basile, qui ne se doute de rien, prend toujours $f$ pour le seul événement possible.",
            "(2) Les mondes du produit sont les couples dont la précondition est remplie : (monde $p$, $e$), (monde $p$, $f$), (monde non-$p$, $f$). Le couple (monde non-$p$, $e$) n'existe pas : on ne lit pas une lettre qui dit le faux. Appelons-les $w1$, $w2$, $w3$.",
            "(3) Une flèche d'Aïcha relie deux couples si elle confondait leurs mondes de départ **et** confond leurs événements : $w1$ ne voit que lui-même, $w2$ et $w3$ se voient. Une flèche de Basile va de chaque couple vers les couples dont l'événement est $f$ : de partout vers $w2$ et $w3$.",
            "(4) En $w1$, Aïcha sait $p$. Basile ne considère que $w2$ et $w3$, où Aïcha ignore $p$ : il croit, à tort, qu'elle l'ignore. Sa relation ne voit plus le monde réel $w1$ : ce n'est plus un savoir, mais une croyance, de type KD45.",
          ],
        },
        {
          b: "kripke",
          modele: lettre,
          formules: ["K_a p", "B_b ¬K_a p", "K_a p ∧ B_b ¬K_a p", "B_b ¬p ∨ B_b p"],
          titre: "Après la lettre lue en cachette",
          legende: "$w1$ : Aïcha a lu la lettre ; $w2$ et $w3$ : rien ne s'est passé, avec ou sans $p$. La relation de Basile est celle d'une croyance. En $w1$, Aïcha sait $p$ et Basile croit qu'elle ne le sait pas ; Basile, lui, n'a toujours aucune opinion sur $p$.",
        },
        {
          b: "rem",
          t: "Cette théorie est complète et possède, elle aussi, des axiomes de réduction. Elle permet de traiter les jeux de cartes (les « cartes russes »), les protocoles de communication, la tromperie et la révision des croyances. Elle dépasse le cadre de ce cours, qui se limite à l'annonce publique ; pour la suite, voir van Ditmarsch, van der Hoek et Kooi (2007) et van Benthem, *Logical Dynamics of Information and Interaction* (2011).",
        },
      ],
    },
  ],
  exercices: [
    {
      id: "a01",
      niveau: 1,
      notions: ["restriction"],
      type: "qcm",
      question: "Que fait l'annonce publique de $φ$ au modèle ?",
      options: [
        { t: "Elle supprime les mondes où $φ$ est fausse.", juste: true, pourquoi: "C'est la restriction du modèle : on ne garde que les mondes où $φ$ est vraie, avec les relations et la valuation restreintes." },
        { t: "Elle ajoute un monde où $φ$ est vraie.", pourquoi: "On ne crée jamais de monde : l'information fait disparaître des possibilités." },
        { t: "Elle rend $φ$ vraie dans tous les mondes.", pourquoi: "Les faits ne changent pas ; on ne change pas la valuation." },
        { t: "Elle supprime les relations de tous les agents.", pourquoi: "On restreint les relations, on ne les supprime pas." },
      ],
    },
    {
      id: "a02",
      niveau: 1,
      notions: ["clauses"],
      type: "monde",
      modele: moore2,
      formule: "[!p]K_a p",
      monde: "w1",
      consigne: "Dans le modèle à deux mondes ($a$ ne distingue pas w1 de w2, $p$ vraie en w1), est-il vrai qu'après l'annonce de $p$, $a$ sait $p$ ?",
    },
    {
      id: "a03",
      niveau: 1,
      notions: ["clauses"],
      type: "monde",
      modele: moore2,
      formule: "[!p]K_a p",
      monde: "w2",
      consigne: "Même modèle : $[!p]K_a p$ est-elle vraie en w2, où $p$ est fausse ?",
      explication: "Annoncer $p$ en w2 est impossible (on n'annonce que du vrai) : la boîte est vraie à vide.",
    },
    {
      id: "a04",
      niveau: 1,
      notions: ["clauses"],
      type: "monde",
      modele: moore2,
      formule: "⟨!p⟩K_a p",
      monde: "w2",
      consigne: "Et $⟨!p⟩K_a p$ en w2 ?",
      explication: "Le diamant exige que l'annonce soit possible : $p$ est fausse en w2, donc la formule est fausse.",
    },
    {
      id: "c2-a01",
      niveau: 1,
      notions: [
        "crochets-annonce"
      ],
      type: "qcm",
      question: "Que se lit $[!p]K_a p$ ?",
      options: [
        {
          t: "« Après l'annonce (véridique) de $p$, $a$ sait que $p$. »",
          juste: true,
          pourquoi: "*[!p]* est la boîte d'annonce : $K_a p$ doit être vraie dans le modèle réduit aux mondes où $p$ est vraie."
        },
        {
          t: "« Il est nécessaire que $a$ sache que $p$. »",
          pourquoi: "Ce serait *□K_a p* ; la boîte d'annonce ne parle pas de nécessité mais d'un changement de modèle."
        },
        {
          t: "« $a$ sait que $p$ a été annoncée. »",
          pourquoi: "Ce serait $K_a$ suivi d'un énoncé sur l'annonce, non une formule d'annonce."
        },
        {
          t: "« $p$ est vraie dans tous les mondes que $a$ peut atteindre depuis le monde courant. »",
          pourquoi: "C'est la clause de $K_a p$ sans annonce."
        }
      ]
    },
    {
      id: "vf-un-sale",
      niveau: 1,
      notions: ["enfants"],
      type: "vraifaux",
      affirmation: "Dans le problème des enfants boueux, si un seul enfant est sale, il sait qu'il est sale dès que le père a parlé.",
      juste: true,
      pourquoi: "Il voit tous les autres fronts propres ; puisqu'au moins un enfant est sale, c'est lui. Il répond « oui » au premier tour, comme le dit le théorème avec k = 1.",
    },
    {
      id: "a06",
      niveau: 2,
      notions: ["moore", "succes"],
      type: "monde",
      modele: moore2,
      formule: "p ∧ ¬K_a p",
      monde: "w1",
      consigne: "La formule de Moore $p ∧ ¬K_a p$ est-elle vraie en w1 ?",
    },
    {
      id: "a07",
      niveau: 2,
      notions: ["moore"],
      type: "monde",
      modele: moore2,
      formule: "⟨!(p ∧ ¬K_a p)⟩(p ∧ ¬K_a p)",
      monde: "w1",
      consigne: "Peut-on annoncer la formule de Moore et la voir rester vraie ?",
      explication: "Après l'annonce, il ne reste que w1 : $a$ sait $p$. La formule de Moore est fausse.",
    },
    {
      id: "a08",
      niveau: 2,
      notions: ["moore", "succes"],
      type: "valide-modal",
      formule: "[!(p ∧ ¬K_a p)](p ∧ ¬K_a p)",
      systeme: "S5",
      consigne: "Annoncer la formule de Moore la rend-elle toujours vraie ? Si non, construis un contre-modèle.",
    },
    {
      id: "a09",
      niveau: 2,
      notions: ["reduction"],
      type: "qcm",
      question: "Quel est l'axiome de réduction de $[!φ]p$, pour une variable $p$ ?",
      options: [
        { t: "$[!φ]p ↔ (φ → p)$", juste: true, pourquoi: "Les faits ne changent pas ; après l'annonce, $p$ est vraie si elle l'était et si l'annonce est possible." },
        { t: "$[!φ]p ↔ (φ ∧ p)$", pourquoi: "Ce serait la clause du diamant ; la boîte est vraie à vide quand $φ$ est fausse." },
        { t: "$[!φ]p ↔ p$", pourquoi: "Cela ignore la condition de véridicité." },
        { t: "$[!φ]p ↔ K_a p$", pourquoi: "Aucun rapport : la valeur d'une variable ne dépend pas du savoir." },
      ],
    },
    {
      id: "a10",
      niveau: 2,
      notions: ["reduction"],
      type: "qcm",
      question: "Quel est l'axiome de réduction de $[!φ]K_a ψ$ ?",
      options: [
        { t: "$[!φ]K_a ψ ↔ (φ → K_a [!φ]ψ)$", juste: true, pourquoi: "Après l'annonce, $a$ ne considère plus que les mondes qui survivent : dans chacun $[!φ]ψ$ doit être vraie." },
        { t: "$[!φ]K_a ψ ↔ K_a ψ$", pourquoi: "Cela ignore l'effet de l'annonce sur le savoir." },
        { t: "$[!φ]K_a ψ ↔ [!φ]ψ$", pourquoi: "Il manque le $K_a$ : c'est un autre énoncé." },
        { t: "$[!φ]K_a ψ ↔ K_a [!φ]¬ψ$", pourquoi: "Mauvaise négation ; elle donne un sens contraire." },
      ],
    },
    {
      id: "q-r1-piege",
      niveau: 2,
      notions: ["reduction"],
      type: "qcm",
      question: "Pourquoi ne peut-on pas remplacer $[!φ]ψ$ par $φ → ψ$ pour n'importe quelle formule $ψ$ ?",
      options: [
        { t: "Parce qu'une annonce peut changer le savoir : là où $a$ ignorait $p$, $[!p]¬K_a p$ est fausse alors que $p → ¬K_a p$ est vraie.", juste: true, pourquoi: "(R1) ne vaut que pour les variables, que l'annonce ne touche pas ; une formule qui parle du savoir peut changer de valeur quand on écarte des mondes." },
        { t: "Parce qu'une annonce peut changer les faits.", pourquoi: "C'est l'inverse : les faits ne changent jamais, et c'est ce qui justifie (R1) pour les variables." },
        { t: "Parce que $[!φ]ψ$ est fausse quand $φ$ est fausse.", pourquoi: "Elle est alors vraie à vide, tout comme $φ → ψ$ : ce n'est pas là que les deux formules diffèrent." },
        { t: "On le peut : c'est exactement l'axiome (R1).", pourquoi: "(R1) porte sur une variable $p$ seulement ; pour une formule comme $¬K_a p$, l'équivalence est fausse." },
      ],
    },
    {
      id: "mo-deux-enfants",
      niveau: 2,
      notions: ["enfants", "restriction"],
      type: "mondes",
      modele: D1,
      formule: "K_a p ∨ K_a ¬p",
      consigne: "Deux enfants, après la phrase du père ($p$ : « Aïcha est sale », $q$ : « Basile est sale ») : touche les mondes où Aïcha sait si elle est sale.",
      explication: "En w10, Aïcha voit Basile propre ; le monde où elle serait propre elle aussi (w00) a été écarté par la phrase du père : elle sait qu'elle est sale. En w01 et en w11, elle hésite entre deux mondes qui ne diffèrent que par son propre front.",
    },
    {
      id: "a11",
      niveau: 2,
      notions: ["clauses", "reduction"],
      type: "valide-modal",
      formule: "⟨!p⟩K_a q ↔ (p ∧ [!p]K_a q)",
      systeme: "S5",
      consigne: "Le diamant d'annonce est-il la boîte d'annonce plus la condition que l'annonce soit possible ? Si la formule n'est pas valide, construis un contre-modèle.",
      explication: "L'annonce est déterministe : elle est possible quand $p$ est vraie, et alors le diamant et la boîte disent la même chose.",
    },
    {
      id: "a12",
      niveau: 2,
      notions: ["restriction"],
      type: "mondes",
      modele: deuxVariables,
      formule: "[!(p ∨ q)]K_a p",
      consigne: "Dans le modèle à quatre mondes, touche les mondes où $[!(p ∨ q)]K_a p$ est vraie.",
      explication: "Annoncer $p ∨ q$ écarte w4. En w1 et w2, $a$ ne distingue pas w1 de w2, où $p$ est vraie : il sait $p$. En w3, $a$ hésite entre w3 et w4 (écarté) : il ne reste que w3, où $p$ est fausse : $K_a p$ est fausse. En w4 l'annonce est impossible : vraie à vide.",
    },
    {
      id: "a13",
      niveau: 2,
      notions: ["restriction", "clauses"],
      type: "monde",
      modele: deuxVariables,
      formule: "[!(p ∧ q)]K_b q",
      monde: "w1",
      consigne: "Après l'annonce de $p ∧ q$, $b$ sait-il $q$ en w1 ?",
    },
    {
      id: "c2-a02",
      niveau: 2,
      notions: [
        "crochets-annonce"
      ],
      type: "vraifaux",
      affirmation: "Les crochets *[!φ]* de l'annonce se lisent comme la boîte $□$ de la logique modale : « dans tous les mondes accessibles ».",
      juste: false,
      pourquoi: "*[!φ]ψ* ne parcourt aucune accessibilité : il évalue $ψ$ dans un **nouveau modèle**, celui où l'on a gardé seulement les mondes où $φ$ est vraie. C'est la boîte de la logique dynamique, pas celle de Kripke."
    },
    {
      id: "a14",
      niveau: 3,
      notions: ["enfants"],
      type: "monde",
      modele: E0,
      formule: "E_{a,b,c}(p ∨ q ∨ r)",
      monde: "w011",
      consigne: "Avant que le père parle, tout le monde sait-il, en w011 ($b$ et $c$ sont sales), qu'au moins un enfant est sale ?",
    },
    {
      id: "a15",
      niveau: 3,
      notions: ["enfants", "commun-annonce"],
      type: "monde",
      modele: E0,
      formule: "E_{a,b,c} E_{a,b,c}(p ∨ q ∨ r)",
      monde: "w011",
      consigne: "En w011, tout le monde sait-il que tout le monde sait qu'au moins un est sale ?",
      explication: "Depuis w011, $b$ ne distingue pas w011 de w001 ; et en w001, $c$ ne distingue pas w001 de w000, où personne n'est sale. Deux pas mènent donc à un monde où « au moins un est sale » est fausse : le niveau 2 est faux, bien que le niveau 1 soit vrai.",
    },
    {
      id: "a16",
      niveau: 3,
      notions: ["enfants"],
      type: "mondes",
      modele: E1,
      formule: "K_a p ∨ K_a ¬p",
      consigne: "Après l'annonce du père, touche les mondes où l'enfant $a$ connaît son état.",
      explication: "Seul w100 convient : $a$ y voit deux fronts propres et sait qu'il est sale, car le monde où il serait propre (w000) a été écarté. Partout ailleurs, $a$ hésite entre deux mondes encore présents.",
    },
    {
      id: "a17",
      niveau: 3,
      notions: ["enfants"],
      type: "mondes",
      modele: E2,
      formule: "K_a p",
      consigne: "Après un premier « non » général, en quels mondes l'enfant $a$ sait-il qu'il est sale ?",
      explication: "En w110 et en w101 : $a$ y est sale et exactement un autre enfant l'est ; le monde où $a$ serait propre (un seul sale) est écarté. En w111, il hésite encore avec w011.",
    },
    {
      id: "a18",
      niveau: 3,
      notions: ["enfants"],
      type: "nombre",
      question: "Dans le problème des enfants boueux, 5 enfants sont sales sur 8. À quel tour de questions les enfants sales répondent-ils « oui » pour la première fois ?",
      reponse: 5,
      pourquoi: "Avec $k$ enfants sales, les sales répondent « oui » au tour $k$ (et les propres au tour k + 1) : ici le tour 5.",
    },
    {
      id: "a19",
      niveau: 3,
      notions: ["enfants", "sequence"],
      type: "mondes",
      modele: E0,
      formule: "⟨!(p ∨ q ∨ r)⟩⟨!" + NUL + "⟩(K_a p ∨ K_a ¬p)",
      consigne: "Les trois annonces « au moins un est sale » puis « personne ne sait » ont lieu ; en quels mondes de départ peut-on alors affirmer que $a$ connaît son état ?",
      explication: "Il s'agit des mondes où l'annonce du père, puis le premier « non », sont possibles, et où $a$ sait ensuite : w101 et w110 (deux sales dont $a$).",
    },
    {
      id: "a20",
      niveau: 3,
      notions: ["enfants", "commun-annonce"],
      type: "mondes",
      modele: E0,
      formule: "[!(p ∨ q ∨ r)]C_{a,b,c}(p ∨ q ∨ r)",
      consigne: "Touche les mondes où, après l'annonce du père, « au moins un est sale » est un savoir commun.",
      explication: "La formule est valide : $p ∨ q ∨ r$ est positive, donc préservée par restriction. En w000, l'annonce est impossible et la boîte est vraie à vide.",
    },
    {
      id: "a21",
      niveau: 3,
      notions: ["succes"],
      type: "valide-modal",
      formule: "[!¬K_a p]¬K_a p",
      systeme: "S5",
      consigne: "En S5, annoncer « $a$ ne sait pas $p$ » laisse-t-il $a$ dans l'ignorance de $p$ ? Si la formule n'est pas valide, construis un contre-modèle.",
      explication: "En S5, tous les mondes d'une même classe d'indiscernabilité de $a$ ont la même valeur de $K_a p$ : l'annonce garde ou écarte la classe tout entière, et $a$ ne cesse pas d'envisager un monde où $p$ est fausse. La formule réussit sans être positive.",
    },
    {
      id: "a22",
      niveau: 3,
      notions: ["succes"],
      type: "qcm",
      question: "Laquelle de ces formules réussit toujours (annoncée véridiquement, elle reste vraie) ?",
      options: [
        { t: "$K_a p$", juste: true, pourquoi: "Positive : $K_a p$ ne peut que se conserver quand on écarte des mondes." },
        { t: "$p ∧ ¬K_a p$", pourquoi: "C'est la formule de Moore : annoncée, elle devient fausse." },
        { t: "$p ∧ ¬K_b p$", pourquoi: "Même phénomène avec $b$ : $b$ apprend $p$ et la deuxième moitié devient fausse." },
        { t: "$¬K_a p ∧ ¬K_b p ∧ p$", pourquoi: "Annoncée, elle apprend $p$ à tous : la formule devient fausse." },
      ],
    },
    {
      id: "a23",
      niveau: 3,
      notions: ["moore", "succes"],
      type: "valide-modal",
      formule: "[!p]¬K_a p",
      systeme: "S5",
      consigne: "Après l'annonce de $p$, $a$ ne sait-il jamais $p$ ? Si la formule n'est pas valide, construis un contre-modèle.",
    },
    {
      id: "a37",
      niveau: 3,
      notions: ["clauses", "commun-annonce"],
      type: "valide-modal",
      formule: "[!p](K_a p ∧ K_b p ∧ K_a K_b p)",
      systeme: "S5",
      consigne: "Après l'annonce publique de $p$, chacun sait-il $p$ et sait-il que l'autre la sait ? Si la formule n'est pas valide, construis un contre-modèle.",
    },
    {
      id: "a38",
      niveau: 3,
      notions: ["reduction"],
      type: "valide-modal",
      formule: "[!p]K_a q ↔ (p → K_a [!p]q)",
      systeme: "S5",
      consigne: "Cette équivalence est l'axiome de réduction (R4) pour une variable annoncée $p$. Est-elle valide ? Si non, construis un contre-modèle.",
    },
    {
      id: "v-r1-faux",
      niveau: 3,
      notions: ["reduction", "succes"],
      type: "valide-modal",
      formule: "[!p]¬K_a p ↔ (p → ¬K_a p)",
      systeme: "S5",
      consigne: "Cette équivalence étendrait (R1) à une formule qui parle du savoir. Est-elle valide ? Si non, construis un contre-modèle.",
      explication: "Dans un monde où $p$ est vraie et où $a$ l'ignore, le membre de droite est vrai ; mais l'annonce de $p$ apprend $p$ à $a$, et le membre de gauche est faux.",
    },
    {
      id: "m-deux-enfants-non",
      niveau: 3,
      notions: ["enfants", "sequence"],
      type: "monde",
      modele: D1,
      formule: `⟨!(${NUL2})⟩(K_a p ∧ K_b q)`,
      monde: "w11",
      consigne: "En w11 (les deux enfants sont sales), après le premier « non » général, chacun sait-il qu'il est sale ?",
      explication: "Le « non » général n'est vrai qu'en w11 : en w10, Aïcha aurait su ; en w01, Basile. Il ne reste que w11, où chacun sait qu'il est sale.",
    },
    {
      id: "a40",
      niveau: 3,
      notions: ["clauses", "moore"],
      type: "formaliser",
      phrase: "On peut annoncer publiquement qu'il pleut ; après cette annonce, Aïcha sait que Karim sait qu'il pleut.",
      dictionnaire: { a: "Aïcha", b: "Karim", p: "il pleut" },
      attendue: "⟨!p⟩K_a K_b p",
    },
    {
      id: "a24",
      niveau: 4,
      notions: ["sequence"],
      type: "valide-modal",
      formule: "⟨!p⟩⟨!¬K_a p⟩⊤",
      systeme: "S5",
      consigne: "Peut-on toujours annoncer $p$ puis $¬K_a p$ ? Si non, construis un contre-modèle.",
    },
    {
      id: "a25",
      niveau: 4,
      notions: ["sequence"],
      type: "monde",
      modele: moore2,
      formule: "⟨!(p ∧ ¬K_a p)⟩⊤",
      monde: "w1",
      consigne: "Peut-on annoncer d'un seul coup « $p$ et $a$ ne le sait pas » en w1 ?",
    },
    {
      id: "a26",
      niveau: 4,
      notions: ["sequence"],
      type: "valide-modal",
      formule: "⟨!p⟩⟨!¬K_a p⟩⊤ ↔ ⟨!¬K_a p⟩⟨!p⟩⊤",
      systeme: "S5",
      consigne: "L'ordre des annonces compte-t-il ? Annoncer $p$ puis $¬K_a p$ équivaut-il à annoncer $¬K_a p$ puis $p$ ? Si non, construis un contre-modèle.",
    },
    {
      id: "a27",
      niveau: 4,
      notions: ["reduction", "sequence"],
      type: "qcm",
      question: "Que dit l'axiome (R5) $[!φ][!ψ]χ ↔ [!(φ ∧ [!φ]ψ)]χ$ ?",
      options: [
        { t: "Annoncer $φ$ puis $ψ$ revient à annoncer d'un coup « $φ$, et $ψ$ sera vraie après $φ$ ».", juste: true, pourquoi: "$ψ$ doit être évaluée dans le modèle déjà réduit par $φ$ : d'où le $[!φ]ψ$." },
        { t: "Annoncer $φ$ puis $ψ$ revient à annoncer $φ ∧ ψ$.", pourquoi: "Faux : la formule de Moore le montre ($⟨!p⟩⟨!¬K_a p⟩⊤$ fausse, $⟨!(p ∧ ¬K_a p)⟩⊤$ vraie)." },
        { t: "L'ordre des annonces est indifférent.", pourquoi: "Faux : chaque annonce change le modèle dans lequel la suivante est évaluée." },
        { t: "Annoncer deux fois la même chose ne change rien.", pourquoi: "Pas toujours : annoncer une formule non préservée peut changer la seconde fois." },
      ],
    },
    {
      id: "a28",
      niveau: 4,
      notions: ["cheryl"],
      type: "mondes",
      modele: C0,
      formule: SAIT_B,
      consigne: "Dans le modèle des dix dates, touche les dates où Bernard (qui connaît le jour) sait déjà la date, avant toute annonce.",
      explication: "Bernard ne sait la date que si son jour n'apparaît qu'une fois : le 18 (18 juin) et le 19 (19 mai).",
    },
    {
      id: "a29",
      niveau: 4,
      notions: ["cheryl"],
      type: "mondes",
      modele: C0,
      formule: AL1,
      consigne: "Touche les dates où la première phrase d'Albert est vraie (il ne sait pas la date, et il sait que Bernard ne la sait pas).",
      explication: "Les mois de mai et de juin contiennent un jour unique (19, 18) : Albert ne pourrait pas affirmer que Bernard ne sait pas. Restent juillet et août.",
    },
    {
      id: "a30",
      niveau: 4,
      notions: ["cheryl"],
      type: "mondes",
      modele: C1,
      formule: BE,
      consigne: "Après la phrase d'Albert (il ne reste que juillet et août), touche les dates où Bernard sait maintenant la date.",
      explication: "Le 14 est ambigu (14 juillet, 14 août). Les jours 15, 16 et 17 ne figurent plus qu'une fois.",
    },
    {
      id: "a31",
      niveau: 4,
      notions: ["cheryl"],
      type: "qcm",
      question: "Quelle est la réponse au problème de Cheryl ?",
      options: [
        { t: "Le 16 juillet.", juste: true, pourquoi: "C'est la seule date où Albert, après les deux premières phrases, connaît le mois : juillet n'a plus qu'une date." },
        { t: "Le 15 août.", pourquoi: "Albert hésiterait entre le 15 et le 17 août." },
        { t: "Le 17 août.", pourquoi: "Même hésitation en août." },
        { t: "Le 14 juillet.", pourquoi: "Le 14 est ambigu : Bernard n'aurait pas pu dire qu'il sait." },
      ],
    },
    {
      id: "a32",
      niveau: 4,
      notions: ["cheryl", "sequence"],
      type: "mondes",
      modele: C0,
      formule: `⟨!${AL1}⟩⟨!${BE}⟩${SAIT_A}`,
      consigne: "Touche les dates où l'on peut annoncer la phrase d'Albert, puis celle de Bernard, après quoi Albert sait la date.",
    },
    {
      id: "q-conseillers",
      niveau: 4,
      notions: ["enfants", "sequence"],
      type: "qcm",
      question: "Trois conseillers portent chacun sur le front une marque blanche ou noire ; chacun voit celles des autres, pas la sienne. Le souverain annonce : « Il y a au moins une marque blanche. » Le premier conseiller dit : « Je ne sais pas la couleur de la mienne. » Puis le deuxième dit la même chose. Le troisième déclare alors que la sienne est blanche, quelles que soient les marques qu'il voit. Pourquoi a-t-il raison ?",
      options: [
        { t: "Si sa marque était noire, le deuxième aurait raisonné : « si la mienne était noire aussi, le premier aurait vu deux noires et su que la sienne est blanche ; il ne l'a pas su, donc la mienne est blanche. » Le deuxième aurait donc su ; il n'a pas su.", juste: true, pourquoi: "Chaque « je ne sais pas » est une annonce publique qui écarte des mondes ; les réponses étant successives, le deuxième profite déjà de celle du premier. Son ignorance n'est possible que si la marque du troisième est blanche." },
        { t: "Parce qu'il voit deux marques blanches.", pourquoi: "Ce qu'il voit ne compte pas : le raisonnement vaut quelles que soient les deux autres marques. Tout vient des deux « je ne sais pas »." },
        { t: "Parce que le souverain a dit que sa marque était blanche.", pourquoi: "Le souverain a seulement dit qu'il y avait au moins une marque blanche, sans dire où." },
        { t: "Parce que les deux premiers conseillers ont menti.", pourquoi: "L'énigme suppose que tous sont honnêtes, et que cela est un savoir commun ; c'est justement ce qui rend leurs « je ne sais pas » instructifs." },
      ],
    },
    {
      id: "a39",
      niveau: 4,
      notions: ["reduction", "sequence"],
      type: "valide-modal",
      formule: "[!p][!¬K_a p]q ↔ [!(p ∧ [!p]¬K_a p)]q",
      systeme: "S5",
      consigne: "C'est l'axiome (R5) appliqué à $p$ puis à $¬K_a p$. Est-il valide ? Si non, construis un contre-modèle.",
    },
    {
      id: "a41",
      niveau: 4,
      notions: ["moore", "succes"],
      type: "formaliser",
      phrase: "Il pleut et Aïcha l'ignore ; si l'on annonce publiquement cela même, Aïcha saura ensuite qu'il pleut.",
      dictionnaire: { a: "Aïcha", p: "il pleut" },
      attendue: "(p ∧ ¬K_a p) ∧ [!(p ∧ ¬K_a p)]K_a p",
    },
    {
      id: "m-lettre",
      niveau: 3,
      notions: ["del"],
      type: "monde",
      modele: lettre,
      formule: "K_a p ∧ B_b ¬K_a p",
      monde: "w1",
      consigne: "Après la lettre lue en cachette, en $w1$, Aïcha sait-elle $p$, et Basile croit-il qu'elle l'ignore ?",
      explication: "Aïcha ne voit que $w1$, où $p$ est vraie. Basile ne considère que $w2$ et $w3$, où Aïcha confond un monde avec $p$ et un monde sans : il y croit qu'elle ignore $p$, à tort.",
    },
    {
      id: "cad-lettre",
      niveau: 4,
      notions: ["del"],
      type: "cadre",
      modele: lettre,
      cle: "B:b",
      consigne: "Quelles propriétés a la relation de Basile dans le modèle produit ? Pourquoi n'est-ce plus un savoir ?",
      explication: "Elle est sérielle, transitive et euclidienne, mais pas réflexive : $w1$, le monde réel, ne se voit pas. C'est une relation de croyance (KD45), qui peut se tromper sur le monde réel.",
    },
    {
      id: "a33",
      niveau: 5,
      notions: ["commun-annonce"],
      type: "qcm",
      question: "Pour quelle raison l'annonce de $p ∧ ¬K_a p$ ne rend-elle pas cette formule commune ?",
      options: [
        { t: "Elle n'est pas préservée par restriction : après l'annonce, elle est fausse, donc elle n'est même pas vraie, encore moins commune.", juste: true, pourquoi: "Le théorème suppose que la formule est préservée ; ici l'annonce détruit sa propre vérité." },
        { t: "Parce que $a$ n'écoute pas.", pourquoi: "L'annonce est publique ; tout le monde entend." },
        { t: "Parce que le savoir commun ne s'applique qu'à une variable.", pourquoi: "Il s'applique à toute formule." },
        { t: "Parce qu'on ne peut pas annoncer de formule avec $K$.", pourquoi: "On le peut ; c'est ce que font les enfants boueux." },
      ],
    },
    {
      id: "a34",
      niveau: 5,
      notions: ["enfants", "commun-annonce"],
      type: "qcm",
      question: "Pourquoi l'annonce du père (« au moins un est sale ») apporte-t-elle quelque chose quand deux enfants sont sales, alors que chacun voit déjà un front sale ?",
      options: [
        { t: "Elle rend le fait commun : avant, chacun le savait, mais pas que les autres le savaient.", juste: true, pourquoi: "Avec $k$ sales, le fait est un savoir mutuel de niveau k - 1, pas de niveau $k$ ; l'annonce le rend commun." },
        { t: "Elle apprend à chacun qu'il est sale.", pourquoi: "Non : elle ne dit rien de l'état individuel." },
        { t: "Elle fait disparaître la boue.", pourquoi: "Les faits ne changent pas." },
        { t: "Elle n'apporte rien, c'est une formalité.", pourquoi: "Sans elle, les « non » ne font rien avancer : aucun enfant ne saurait jamais." },
      ],
    },
    {
      id: "a35",
      niveau: 5,
      notions: ["del"],
      type: "qcm",
      question: "Dans la logique épistémique dynamique de Baltag, Moss et Solecki, à quoi correspond l'annonce publique de $φ$ ?",
      options: [
        { t: "À un modèle d'action à un seul événement, de précondition $φ$, que chaque agent voit.", juste: true, pourquoi: "Le produit garde les mondes qui vérifient la précondition et ne touche pas aux relations." },
        { t: "À un modèle d'action à deux événements, dont un est caché à un agent.", pourquoi: "C'est une annonce privée ou semi-privée." },
        { t: "À une modification de la valuation.", pourquoi: "La valuation n'est pas changée ; on retire des mondes." },
        { t: "À l'ajout d'un monde où $φ$ est vraie.", pourquoi: "On ne crée jamais de monde par annonce." },
      ],
    },
    {
      id: "a36",
      niveau: 5,
      notions: ["del", "reduction"],
      type: "vraifaux",
      affirmation: "Dans la logique des annonces avec savoir commun $C_G$, on peut éliminer les annonces par un axiome de réduction sans ajouter d'opérateur.",
      juste: false,
      pourquoi: "Il faut un opérateur de savoir commun relativisé *C_G(φ, ψ)* (Baltag, Moss, Solecki, 1998). Sans lui, la logique des annonces avec $C_G$ est strictement plus expressive que la logique épistémique avec $C_G$.",
    },
  ],
};
