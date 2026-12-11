import type { Chapitre, ModeleSaisi } from "../types";

/** Un modèle à sphères. Un monde dont on ne dit rien est centré : seul dans sa sphère la plus proche, rien d'autre n'est accessible. */
const mod = (mondes: string[], valuation: Record<string, string[]>, spheres: Record<string, string[][]>): ModeleSaisi => ({
  mondes,
  relations: { "": [] },
  valuation,
  spheres: Object.fromEntries(mondes.map((w) => [w, spheres[w] ?? [[w]]])),
});

/**
 * L'allumette. s : on la frotte ; h : elle est mouillée ; v : sa tête est protégée par un vernis étanche ; f : elle
 * s'enflamme. Au monde actuel w1, rien de cela n'est vrai.
 */
const allumette = mod(
  ["w1", "w2", "w3", "w4"],
  { s: ["w2", "w3", "w4"], h: ["w3", "w4"], v: ["w4"], f: ["w2", "w4"] },
  { w1: [["w1"], ["w2"], ["w3"], ["w4"]] },
);

/** Hoover. r : il est né russe ; c : il est communiste ; t : il est traître à son pays. */
const hoover = mod(["w1", "w2", "w3"], { r: ["w2"], c: ["w2", "w3"], t: ["w3"] }, { w1: [["w1"], ["w3"], ["w2"]] });

/** Boris et Olga. b : Boris va à la fête ; o : Olga y va. */
const fete = mod(["w1", "w2", "w3", "w4"], { b: ["w2", "w3"], o: ["w1", "w2"] }, { w1: [["w1"], ["w2"], ["w3"], ["w4"]] });

/** L'Espagne. a : elle se range du côté des Alliés ; n : du côté de l'Axe. */
const espagne = mod(["w1", "w2", "w3"], { a: ["w3"], n: ["w2"] }, { w1: [["w1"], ["w2"], ["w3"]] });

/** Importation. p, q, r : variables ; w2 est le monde p le plus proche de w1 ; w3 est le monde p ∧ q le plus proche de w1. */
const importation = mod(
  ["w1", "w2", "w3", "w4"],
  { p: ["w2", "w3"], q: ["w3", "w4"], r: ["w4"] },
  { w1: [["w1"], ["w2"], ["w3"], ["w4"]], w2: [["w2"], ["w4"]] },
);

/** Affaiblir l'antécédent. p : je gagne au loto ; q : je suis riche ; r : je me casse la jambe en sortant. */
const loto = mod(["w1", "w2", "w3"], { p: ["w2"], q: ["w2"], r: ["w3"] }, { w1: [["w1"], ["w3"], ["w2"]] });

export const inferences: Chapitre = {
  id: "inferences",
  titre: "Ce qui ne vaut plus",
  resume: "Renforcement de l'antécédent (allumettes), transitivité, contraposition : ce qui échoue avec les contrefactuels ; ce qui reste valide (modus ponens, identité, conjonction) ; les séquences de Sobel ; la logique de l'affaiblissement.",
  notions: [
    { id: "valides", nom: "Les principes valides : identité, modus ponens, modus tollens" },
    { id: "conjonction", nom: "Conjonction et affaiblissement du conséquent" },
    { id: "remplacement", nom: "Remplacement d'antécédents et antécédents disjonctifs" },
    { id: "renforcement", nom: "L'échec du renforcement de l'antécédent" },
    { id: "transitivite", nom: "L'échec de la transitivité" },
    { id: "contraposition", nom: "L'échec de la contraposition" },
    { id: "sda", nom: "Simplification des antécédents disjonctifs" },
    { id: "sobel", nom: "Les séquences de Sobel" },
    { id: "affaiblissement", nom: "Affaiblir ou renforcer : les quatre directions" },
    { id: "restreints", nom: "Les principes de monotonie contrôlée (CM, Cut, RM)" },
    { id: "import-export", nom: "Importation et exportation" },
  ],
  sections: [
    {
      id: "plan",
      titre: "Ce qu'on perd, ce qu'on garde",
      blocs: [
        {
          b: "p",
          t: "Une logique est d'abord un ensemble d'inférences autorisées. Celle de $→$ en offre beaucoup, que l'on tient pour acquises : on peut renforcer l'antécédent, enchaîner deux implications, contraposer. Le chapitre précédent a fourni la sémantique ; celui-ci passe en revue les inférences, dans l'ordre : les valides d'abord, les invalides ensuite, puis le sens de leur invalidité. « Valide » désigne ici la validité dans tous les modèles à sphères **fortement centrés** (le système VC, voir le chapitre « Les systèmes conditionnels »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Valides", t: "Identité $φ □→ φ$ ; modus ponens ; modus tollens ; conjonction des conséquents ; affaiblissement du conséquent ; remplacement d'antécédents qui se contiennent mutuellement (CSO) ; antécédent disjonctif (CA) ; coupure (Cut) ; monotonie prudente (CM) et monotonie rationnelle (RM)." },
            { titre: "Invalides", t: "Renforcement de l'antécédent ; affaiblissement de l'antécédent ; transitivité (syllogisme hypothétique) ; contraposition ; simplification des antécédents disjonctifs (SDA) ; exportation et importation ; tiers exclu conditionnel (invalide chez Lewis, valide chez Stalnaker)." },
          ],
        },
      ],
    },
    {
      id: "valides",
      titre: "Les inférences qui restent valides",
      blocs: [
        {
          b: "p",
          t: "On écrit « de *A*, *B* on tire *C* » pour dire : dans tout modèle fortement centré et en tout monde, si *A* et *B* sont vrais alors *C* l'est. Voici le cœur des principes valides, avec leur raison dans les sphères.",
        },
        {
          b: "liste",
          items: [
            "**Identité** : $φ □→ φ$. Les mondes-$φ$ les plus proches rendent $φ$ vrai.",
            "**Modus ponens** : de $φ □→ ψ$ et $φ$, on tire $ψ$. Par le centrage : si $φ$ est vrai, le monde actuel est le seul de sa sphère, il est donc un monde-$φ$ le plus proche, et $ψ$ y est vrai. Plus généralement, $φ □→ ψ$ entraîne $φ → ψ$.",
            "**Modus tollens** : de $φ □→ ψ$ et $¬ψ$, on tire $¬φ$. Si $φ$ était vrai, le modus ponens donnerait $ψ$.",
            "**Centrage converse** : de $φ ∧ ψ$ on tire $φ □→ ψ$.",
            "**Conjonction des conséquents** : de $φ □→ ψ$ et $φ □→ χ$, on tire $φ □→ ψ ∧ χ$. Les deux conséquents valent dans les mêmes mondes les plus proches.",
            "**Affaiblissement du conséquent** : de $φ □→ ψ ∧ χ$ on tire $φ □→ ψ$ ; plus généralement, si $ψ$ entraîne logiquement $χ$, de $φ □→ ψ$ on tire $φ □→ χ$.",
            "**Remplacement d'antécédents (CSO)** : de $φ □→ ψ$ et $ψ □→ φ$, on tire $(φ □→ χ) ↔ (ψ □→ χ)$. Deux antécédents qui s'entraînent mutuellement sont à égale distance.",
            "**Antécédent disjonctif (CA)** : de $φ □→ χ$ et $ψ □→ χ$ on tire $(φ ∨ ψ) □→ χ$. Les mondes les plus proches de $φ ∨ ψ$ sont des mondes-$φ$ ou des mondes-$ψ$, à la distance où l'une des hypothèses est la plus proche.",
            "**Disjonction de contrefactuels** : de $(φ ∨ ψ) □→ χ$ on tire $(φ □→ χ) ∨ (ψ □→ χ)$ (mais pas la conjonction : voir « SDA » plus bas).",
          ],
        },
        {
          b: "thm",
          nom: "Les trois monotonies partielles",
          t: [
            "(**Coupure**, *Cut*) De $φ ∧ ψ □→ χ$ et $φ □→ ψ$, on tire $φ □→ χ$.",
            "(**Monotonie prudente**, *Cautious Monotony*, CM) De $φ □→ ψ$ et $φ □→ χ$, on tire $φ ∧ ψ □→ χ$.",
            "(**Monotonie rationnelle**, RM, axiome CV de Lewis) De $φ □→ ψ$ et $φ ◇→ χ$, on tire $φ ∧ χ □→ ψ$.",
          ],
          preuve: "Dans un modèle fini, soit $C$ la première couche qui contient un monde-$φ$. Pour Cut et CM : $φ □→ ψ$ dit que tous les mondes-$φ$ de $C$ sont des mondes-$ψ$ ; les mondes-$φ ∧ ψ$ de $C$ sont donc exactement ses mondes-$φ$, et $C$ est aussi la première couche contenant un monde-$φ ∧ ψ$ (il y en a, puisqu'il y a un monde-$φ$ dans $C$). Dans $C$, les mondes-$φ ∧ ψ$ et les mondes-$φ$ coïncident : $χ$ vaut dans l'un si et seulement s'il vaut dans l'autre. Pour RM : $φ ◇→ χ$ dit qu'un monde-$φ$ de $C$ rend $χ$ vrai ; la première couche contenant un monde-$φ ∧ χ$ est donc $C$, et ses mondes-$φ ∧ χ$ sont des mondes-$φ$ de $C$, où $ψ$ est vrai.",
        },
        {
          b: "rem",
          t: "Ces trois principes sont le passage de la monotonie *complète* (invalide) à une monotonie **conditionnelle** : on a le droit de renforcer l'antécédent par un fait que le contrefactuel lui-même annonce (CM), ou par un fait dont le contrefactuel laisse la possibilité ouverte (RM). Ils reviennent sous le nom de **propriétés cumulatives** et **rationnelles** dans les logiques non monotones (chapitre « Les systèmes conditionnels »).",
        },
      ],
    },
    {
      id: "renforcement",
      titre: "Le renforcement de l'antécédent",
      blocs: [
        {
          b: "def",
          titre: "renforcement de l'antécédent",
          t: "Le **renforcement de l'antécédent** (*strengthening the antecedent*, ou *monotonie à gauche*) est l'inférence de $φ □→ ψ$ à $φ ∧ χ □→ ψ$. Il est valide pour $→$ ($φ → ψ$ entraîne $φ ∧ χ → ψ$) et pour l'implication stricte. Il est **invalide** pour $□→$.",
        },
        {
          b: "ex",
          titre: "L'allumette et l'eau",
          t: "« Si l'on frottait cette allumette, elle s'enflammerait. » Vrai : on prend le monde le plus proche où on la frotte, une allumette sèche. « Si on la frottait **et qu'elle était mouillée**, elle ne s'enflammerait pas. » Vrai aussi : le monde le plus proche où elle est frottée et mouillée n'est pas celui d'avant. En revanche, de la première on ne peut pas tirer « si on la frottait et qu'elle était mouillée, elle s'enflammerait ».",
        },
        {
          b: "kripke",
          modele: allumette,
          formules: ["s □→ f", "s ∧ h □→ f", "s ∧ h □→ ¬f"],
          titre: "Renforcer l'antécédent change de monde le plus proche",
          legende: "s : on frotte ; h : elle est mouillée ; f : elle s'enflamme. En w1, le monde le plus proche où s est vrai est w2 (sèche, elle brûle) ; celui où s ∧ h est vrai est w3 (mouillée, elle ne brûle pas). Le renforcement fait passer de la sphère {w1, w2} à la sphère {w1, w2, w3}.",
        },
        {
          b: "p",
          t: "L'invalidité tient à la **variabilité** des sphères. Ajouter $χ$ à l'antécédent peut forcer à aller plus loin. Pour le conditionnel strict de Lewis, c'est cela qui distingue $□→$ de $⥽$, dont la « portée » est fixe. L'intuition est solide : elle correspond à la façon dont raisonnent les juristes et les ingénieurs (la cause « normale » ne reste pas suffisante quand on ajoute une circonstance exceptionnelle).",
        },
        {
          b: "piege",
          t: "Ne conclus pas trop vite du renforcement vrai en logique ordinaire. Pour $→$, il est correct : si $φ → ψ$ est vrai, $φ ∧ χ → ψ$ l'est. Pour $□→$, **seule** la forme restreinte reste valide : par CM, si on sait aussi que $φ □→ χ$, alors $φ ∧ χ □→ ψ$ ; par RM, si $φ ◇→ χ$, alors $φ ∧ χ □→ ψ$. Dans le modèle ci-dessus, $s ◇→ h$ est faux : au monde le plus proche où l'on frotte, l'allumette n'est pas mouillée. La condition de RM manque donc.",
        },
        {
          b: "p",
          t: "Voici la variante **affaiblissante**. De $φ □→ ψ$ on ne peut pas non plus tirer $φ ∨ χ □→ ψ$ : ajouter une alternative à l'antécédent peut aussi forcer à aller plus loin, ou ailleurs. « Si je gagnais au loto, je serais riche » est vrai ; « si je gagnais au loto ou que je me cassais la jambe en sortant, je serais riche » est faux, parce que le plus facile des deux est la jambe cassée.",
        },
        {
          b: "kripke",
          modele: loto,
          formules: ["p □→ q", "p ∨ r □→ q"],
          titre: "Affaiblir l'antécédent",
          legende: "p : je gagne au loto ; q : je suis riche ; r : je me casse la jambe. Le monde p ∨ r le plus proche est w3 (jambe cassée, pas riche) : le conditionnel affaibli est faux alors que p □→ q est vrai.",
        },
      ],
    },
    {
      id: "transitivite",
      titre: "Transitivité et contraposition",
      blocs: [
        {
          b: "def",
          titre: "transitivité",
          t: "La **transitivité** (ou *syllogisme hypothétique*) est l'inférence de $φ □→ ψ$ et $ψ □→ χ$ à $φ □→ χ$. Elle est valide pour $→$ et $⥽$, **invalide** pour $□→$.",
        },
        {
          b: "ex",
          titre: "Hoover (Stalnaker)",
          t: "Stalnaker (1968) propose l'exemple suivant. « Si J. Edgar Hoover était né russe, il aurait été communiste. » « Si Hoover avait été communiste, il aurait été un traître. » Mais « si Hoover était né russe, il aurait été un traître » est faux : un Hoover russe et communiste n'aurait trahi personne. Les deux prémisses sont vraies, la conclusion fausse.",
        },
        {
          b: "kripke",
          modele: hoover,
          formules: ["r □→ c", "c □→ t", "r □→ t"],
          titre: "Un contre-modèle à la transitivité",
          legende: "r : né russe ; c : communiste ; t : traître. Le monde où Hoover est communiste le plus proche (w3) est un monde où il est traître, mais ce monde n'est pas russe : le plus proche où il est russe, w2, est communiste et loyal. Les deux sphères ne sont pas les mêmes.",
        },
        {
          b: "def",
          titre: "contraposition",
          t: "La **contraposition** est l'inférence de $φ □→ ψ$ à $¬ψ □→ ¬φ$. Elle est valide pour $→$ et $⥽$, **invalide** pour $□→$ : la contraposée matérielle $¬ψ → ¬φ$ reste valide (c'est le modus tollens), pas le contrefactuel.",
        },
        {
          b: "ex",
          titre: "Boris et Olga (Lewis)",
          t: "Olga est à la fête et Boris n'y est pas. « Si Boris était allé à la fête, Olga y serait allée aussi » : vrai (Boris et Olga y vont souvent ensemble). « Si Olga n'y était pas allée, Boris n'y serait pas allé non plus » : faux. Si Olga avait manqué la fête, Boris y serait allé quand même, par exemple pour la consoler ou pour la surveiller.",
        },
        {
          b: "kripke",
          modele: fete,
          formules: ["b □→ o", "¬o □→ ¬b", "b → o"],
          titre: "Un contre-modèle à la contraposition",
          legende: "b : Boris y va ; o : Olga y va. Le monde le plus proche où b est vrai, w2, est un monde où o est vrai. Le plus proche où o est faux, w3, est un monde où b est vrai : b □→ o est vrai et ¬o □→ ¬b est faux. La contraposée **matérielle** reste, elle, valide : ¬o → ¬b est vrai ici (o est vrai en w1).",
        },
        {
          b: "rem",
          titre: "Une même raison",
          t: "Dans les trois contre-modèles (allumette, Hoover, Boris et Olga), deux antécédents différents sélectionnent des couches différentes : $s$ et $s ∧ h$, puis $r$ et $c$, puis $b$ et $¬o$. Chaque inférence invalide suppose en cachette que la couche pertinente est la même pour les deux antécédents, ce que la variabilité des sphères interdit.",
        },
      ],
    },
    {
      id: "sda",
      titre: "Les antécédents disjonctifs",
      blocs: [
        {
          b: "def",
          titre: "simplification des antécédents disjonctifs (SDA)",
          t: "La **simplification des antécédents disjonctifs** est l'inférence de $(φ ∨ ψ) □→ χ$ à $(φ □→ χ) ∧ (ψ □→ χ)$. Elle est **invalide** dans les sémantiques de Stalnaker et de Lewis, alors qu'elle paraît naturelle.",
        },
        {
          b: "ex",
          titre: "L'Espagne (McKay et van Inwagen)",
          t: "« Si l'Espagne s'était rangée du côté des Alliés ou de l'Axe, elle se serait rangée du côté de l'Axe. » La phrase est vraie si l'Espagne de Franco était plus proche de l'Axe. Mais on n'en tire pas « si l'Espagne s'était rangée du côté des Alliés, elle se serait rangée du côté de l'Axe », qui est absurde. Ici SDA donnerait un contresens (exemple de McKay et van Inwagen, 1977).",
        },
        {
          b: "kripke",
          modele: espagne,
          formules: ["a ∨ n □→ n", "a □→ n", "n □→ n"],
          titre: "Un contre-modèle à SDA",
          legende: "a : Alliés ; n : Axe. Le monde le plus proche de a ∨ n est w2 (n). La première prémisse est vraie ; la simplification pour a est fausse (le monde a le plus proche, w3, n'est pas un monde n).",
        },
        {
          b: "p",
          t: "Pourtant, dans la langue, « si tu veux du thé ou du café, il y en a dans la cuisine » se comprend bien « si tu veux du thé, il y en a, et si tu veux du café, il y en a aussi ». Certains auteurs y voient une **inférence pragmatique** (une implicature, qu'on ne traite pas comme une inférence logique) ; d'autres, un effet de la sémantique de « ou » dans un antécédent, qui introduirait des alternatives (**Alonso-Ovalle**, 2009). **Fine** (1975), **Nute** (1975) et **McKay et van Inwagen** (1977) comptent parmi les premiers à discuter la question. La leçon pour nous : SDA n'est **pas** valide en logique conditionnelle standard ; seule sa version faible l'est (voir plus haut la disjonction de contrefactuels).",
        },
      ],
    },
    {
      id: "sobel",
      titre: "Les séquences de Sobel",
      blocs: [
        {
          b: "histoire",
          titre: "Sobel (1970), Lewis (1973)",
          t: "Dans « Utilitarianisms: Simple and General » (*Inquiry*, 1970), **J. Howard Sobel** observe qu'on peut accepter sans incohérence une suite de contrefactuels dont les antécédents sont de plus en plus forts et dont les conséquents s'alternent. Lewis (*Counterfactuals*, 1973) en tire un argument central **contre l'implication stricte** : une séquence de ce genre serait inconsistante si $□→$ était strict, elle est consistante si $□→$ est strict variable.",
        },
        {
          b: "ex",
          titre: "Une séquence pour l'allumette",
          t: "(1) « Si on frottait l'allumette, elle s'enflammerait. » (2) « Mais si on la frottait et qu'elle était mouillée, elle ne s'enflammerait pas. » (3) « Mais si on la frottait, qu'elle était mouillée et que sa tête était protégée par un vernis étanche, elle s'enflammerait. » Les trois phrases forment une séquence naturelle. Chaque pas **renforce** l'antécédent, et chaque pas **renverse** le conséquent.",
        },
        {
          b: "kripke",
          modele: allumette,
          formules: ["s □→ f", "s ∧ h □→ ¬f", "s ∧ h ∧ v □→ f"],
          titre: "La séquence de Sobel est consistante",
          legende: "Le même modèle que plus haut, avec la sphère de plus : w4 (frottée, mouillée, vernie, elle brûle). Les trois contrefactuels sont vrais en w1.",
        },
        {
          b: "thm",
          nom: "La séquence de Sobel est consistante chez Lewis, inconsistante en logique stricte",
          t: "Les trois formules $s □→ f$, $s ∧ h □→ ¬f$, $s ∧ h ∧ v □→ f$ sont vraies ensemble en $w1$ dans le modèle ci-dessus. Mais si $□→$ était $⥽$ (implication stricte, domaine fixe de mondes accessibles), les trois formules entraîneraient qu'aucun monde accessible ne rend vrai $s ∧ h$ : l'antécédent de la deuxième serait impossible, et la séquence ne dirait rien de sensé.",
          preuve: "Soit $R$ l'ensemble des mondes accessibles, fixe. (1) donne $f$ dans tout monde-$s$ de $R$ ; (2) donne $¬f$ dans tout monde-$s ∧ h$ de $R$. Ces deux conditions imposent qu'aucun monde de $R$ ne rende vrai $s ∧ h$, car il y aurait à la fois $f$ et $¬f$. (3) aussi : aucun monde-$s ∧ h ∧ v$. La séquence ne peut donc être consistante que si les antécédents sont impossibles dans $R$ : le conditionnel strict la rend vide.",
        },
        {
          b: "histoire",
          titre: "La séquence inversée (von Fintel, 2001 ; Gillies, 2007)",
          t: "Si l'on intervertit l'ordre — « si on la frottait mouillée, elle ne brûlerait pas ; **mais** si on la frottait, elle brûlerait » —, la suite devient étrange, alors que les mêmes contrefactuels sont vrais dans le même modèle. **Kai von Fintel** (2001) en conclut qu'il faut un conditionnel *strict* dont le domaine de mondes évolue avec la conversation : énoncer un antécédent éloigné fait entrer dans le domaine des mondes lointains, qu'on ne retire plus. La seconde phrase est alors évaluée dans un domaine plus large et devient fausse. **Gillies** (2007) défend une analyse du même type. Le débat avec la sémantique de Lewis reste ouvert.",
        },
        {
          b: "retenir",
          t: [
            "Valides : identité, modus ponens, modus tollens, conjonction et affaiblissement du conséquent, CSO, CA, Cut, CM, RM.",
            "Invalides : renforcement et affaiblissement de l'antécédent, transitivité, contraposition, SDA, exportation et importation.",
            "Une séquence de Sobel (antécédents renforcés, conséquents alternés) est consistante pour $□→$ ; elle ne le serait pas pour $⥽$ : c'est l'argument de Lewis contre la lecture stricte.",
          ],
        },
      ],
    },
    {
      id: "affaiblissement",
      titre: "La logique de l'affaiblissement",
      blocs: [
        {
          b: "p",
          t: "En calcul des séquents, la **règle d'affaiblissement** (*weakening*) dit que si un séquent $Γ ⊢ ψ$ est démontrable, alors $Γ, φ ⊢ ψ$ l'est aussi : on peut ajouter des prémisses inutiles. Elle exprime la **monotonie** de la conséquence : plus de prémisses ne peut pas faire perdre une conclusion. Les logiques classique, intuitionniste et modale la satisfont. Les logiques **non monotones** ou **sous-structurales** (logique linéaire, de la pertinence) la restreignent ou la suppriment.",
        },
        {
          b: "p",
          t: "Le conditionnel contrefactuel est le cas type : lire $φ □→ ψ$ comme « de $φ$, on tire $ψ$ » donne une conséquence qui **n'a pas** l'affaiblissement à gauche. Ajouter $χ$ aux prémisses peut faire perdre la conclusion (renforcement invalide). Il reste cependant des affaiblissements licites, dont voici l'inventaire par direction.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Renforcer l'antécédent", t: "De $φ □→ ψ$ à $φ ∧ χ □→ ψ$ : **invalide** en général ; valide quand $φ □→ χ$ (CM) ou $φ ◇→ χ$ (RM)." },
            { titre: "Affaiblir l'antécédent", t: "De $φ □→ ψ$ à $φ ∨ χ □→ ψ$ : **invalide** (le loto et la jambe cassée). Valide seulement si $χ □→ ψ$ aussi (CA)." },
            { titre: "Affaiblir le conséquent", t: "De $φ □→ ψ$ à $φ □→ ψ ∨ χ$ : **valide**. Plus généralement, tout ce qui est conséquence logique de $ψ$ se déduit." },
            { titre: "Renforcer le conséquent", t: "De $φ □→ ψ$ à $φ □→ ψ ∧ χ$ : **invalide** sans autre prémisse ; valide si $φ □→ χ$ (conjonction des conséquents)." },
          ],
        },
        {
          b: "p",
          t: "On peut ranger l'asymétrie ainsi : le conséquent est **monotone** (on peut l'affaiblir), l'antécédent ne l'est **dans aucun des deux sens**. Une conséquence qui a la monotonie à droite mais pas à gauche est le propre d'une relation de **conséquence préférentielle** (Kraus, Lehmann, Magidor, 1990 ; voir le chapitre suivant).",
        },
        {
          b: "piege",
          t: "« Valide » s'entend du **schéma**, pas d'un cas heureux. Un renforcement peut conserver la vérité dans un modèle sans être valide : seul un contre-modèle (un seul suffit) établit l'invalidité. À l'inverse, pour établir une validité, un seul modèle ne suffit jamais : il faut une preuve valable pour tout modèle (par les sphères) ou une déduction dans un système.",
        },
        {
          b: "p",
          t: "**Importation et exportation.** Dans la logique propositionnelle, $φ ∧ ψ → χ$ et $φ → (ψ → χ)$ sont équivalents (exportation). Pour $□→$, les deux sens échouent. L'**exportation**, de $φ ∧ ψ □→ χ$ à $φ □→ (ψ □→ χ)$, est invalidée par le modèle imbriqué du chapitre « Les mondes les plus proches ». L'**importation**, de $φ □→ (ψ □→ χ)$ à $φ ∧ ψ □→ χ$, l'est par le modèle ci-dessous. Ce qui reste valide est une forme matérielle à l'intérieur : de $φ ∧ ψ □→ χ$ on tire $φ □→ (ψ → χ)$.",
        },
        {
          b: "kripke",
          modele: importation,
          formules: ["p □→ (q □→ r)", "p ∧ q □→ r"],
          titre: "Un contre-modèle à l'importation",
          legende: "En w1, le monde p le plus proche est w2. Les sphères de w2 mettent d'abord w2 (où q est faux), puis w4 (q et r vrais) : q □→ r est vrai en w2, donc p □→ (q □→ r) est vrai en w1. Mais le monde p ∧ q le plus proche de w1 est w3, où r est faux : p ∧ q □→ r est faux.",
        },
        {
          b: "rem",
          titre: "Gibbard (1981) et McGee (1985)",
          t: "Pour les indicatifs, l'importation-exportation est en revanche très attrayante, et **Allan Gibbard** (1981) en tire un théorème frappant : un conditionnel qui vérifie l'importation-exportation, qui est valide dès que l'antécédent entraîne le conséquent et qui entraîne l'implication matérielle, **est** l'implication matérielle. Quant à **Vann McGee** (1985), il propose des cas où le modus ponens semble échouer pour des indicatifs dont le conséquent est lui-même un conditionnel ; ces cas ne touchent pas les contrefactuels de ce chapitre, qui valident le modus ponens par le centrage.",
        },
      ],
    },
  ],
  exercices: [
    {
      id: "i1",
      niveau: 1,
      notions: ["valides"],
      type: "qcm",
      question: "Laquelle de ces inférences reste valide pour $□→$ ?",
      options: [
        { t: "De $φ □→ ψ$ et $φ$, on tire $ψ$ (modus ponens).", juste: true, pourquoi: "Juste : par le centrage, si $φ$ est vrai, le monde actuel est le plus proche monde-$φ$ ; $ψ$ y est vrai." },
        { t: "De $φ □→ ψ$, on tire $φ ∧ χ □→ ψ$.", pourquoi: "Faux : c'est le renforcement de l'antécédent (l'allumette mouillée)." },
        { t: "De $φ □→ ψ$ et $ψ □→ χ$, on tire $φ □→ χ$.", pourquoi: "Faux : c'est la transitivité (Hoover)." },
        { t: "De $φ □→ ψ$, on tire $¬ψ □→ ¬φ$.", pourquoi: "Faux : c'est la contraposition (Boris et Olga)." },
      ],
    },
    {
      id: "i2",
      niveau: 1,
      notions: ["valides"],
      type: "vraifaux",
      affirmation: "Le modus tollens reste valide pour les contrefactuels : de $φ □→ ψ$ et $¬ψ$, on tire $¬φ$.",
      juste: true,
      pourquoi: "Si $φ$ était vrai, le modus ponens donnerait $ψ$, contredisant $¬ψ$. Ce qui échoue, c'est la contraposée **contrefactuelle** $¬ψ □→ ¬φ$, pas le modus tollens.",
    },
    {
      id: "i3",
      niveau: 1,
      notions: ["renforcement"],
      type: "monde",
      modele: allumette,
      formule: "s □→ f",
      monde: "w1",
      consigne: "« Si on frottait l'allumette, elle s'enflammerait » est-il vrai au monde actuel ?",
    },
    {
      id: "i4",
      niveau: 1,
      notions: ["renforcement"],
      type: "monde",
      modele: allumette,
      formule: "s ∧ h □→ f",
      monde: "w1",
      consigne: "On renforce l'antécédent : « si on la frottait et qu'elle était mouillée, elle s'enflammerait » est-il vrai ?",
    },
    {
      id: "i5",
      niveau: 2,
      notions: ["renforcement", "valides"],
      type: "qcm",
      question: "Que montre le modèle de l'allumette (s, h, f) en w1 ?",
      options: [
        { t: "Que $s □→ f$ est vrai et $s ∧ h □→ f$ faux : le renforcement de l'antécédent est invalide.", juste: true, pourquoi: "Juste : c'est un contre-modèle exact." },
        { t: "Que $s □→ f$ est faux.", pourquoi: "Faux : le monde le plus proche où l'on frotte (w2) est un monde où elle brûle." },
        { t: "Que le modus ponens est invalide.", pourquoi: "Faux : $s$ est faux en w1, le modus ponens n'est pas en jeu." },
        { t: "Que $s ∧ h □→ ¬f$ est faux.", pourquoi: "Faux : le plus proche monde $s ∧ h$ est w3, où elle ne brûle pas." },
      ],
    },
    {
      id: "i6",
      niveau: 2,
      notions: ["conjonction"],
      type: "vraifaux",
      affirmation: "De $φ □→ ψ$ et $φ □→ χ$, on tire $φ □→ ψ ∧ χ$.",
      juste: true,
      pourquoi: "Les deux conséquents valent dans les mêmes mondes les plus proches (ceux de la première couche contenant un monde-$φ$) : leur conjonction aussi. C'est la conjonction des conséquents, valide dans VC.",
    },
    {
      id: "i7",
      niveau: 2,
      notions: ["conjonction"],
      type: "qcm",
      question: "Laquelle de ces inférences est **invalide** ?",
      options: [
        { t: "De $φ □→ ψ$ à $φ □→ ψ ∨ χ$.", pourquoi: "Valide : affaiblir le conséquent par une disjonction reste vrai dans tout monde où $ψ$ l'est." },
        { t: "De $φ □→ ψ$ à $φ □→ ψ ∧ χ$, sans autre prémisse.", juste: true, pourquoi: "Invalide : rien ne dit que $χ$ vaut dans les mondes les plus proches. Il faut $φ □→ χ$ en plus." },
        { t: "De $φ □→ ψ ∧ χ$ à $φ □→ ψ$.", pourquoi: "Valide : si $ψ ∧ χ$ vaut dans les mondes les plus proches, $ψ$ y vaut." },
        { t: "De $φ □→ ψ$ à $φ → ψ$.", pourquoi: "Valide : conséquence du modus ponens." },
      ],
    },
    {
      id: "i8",
      niveau: 2,
      notions: ["transitivite"],
      type: "monde",
      modele: hoover,
      formule: "r □→ t",
      monde: "w1",
      consigne: "Hoover : « s'il était né russe, il aurait été un traître » est-il vrai ?",
    },
    {
      id: "i9",
      niveau: 2,
      notions: ["transitivite"],
      type: "mondes",
      modele: hoover,
      formule: "c □→ t",
      consigne: "Touche les mondes où « s'il avait été communiste, il aurait été un traître » est vrai.",
    },
    {
      id: "i10",
      niveau: 2,
      notions: ["contraposition"],
      type: "monde",
      modele: fete,
      formule: "b □→ o",
      monde: "w1",
      consigne: "« Si Boris était allé à la fête, Olga y serait allée » : vrai au monde actuel ?",
    },
    {
      id: "i11",
      niveau: 2,
      notions: ["contraposition"],
      type: "monde",
      modele: fete,
      formule: "¬o □→ ¬b",
      monde: "w1",
      consigne: "La contraposée « si Olga n'était pas allée à la fête, Boris n'y serait pas allé » est-elle vraie au monde actuel ?",
    },
    {
      id: "i12",
      niveau: 3,
      notions: ["contraposition", "valides"],
      type: "qcm",
      question: "Dans le modèle de la fête (w1 : Olga y va, Boris non), quelle est la valeur de la contraposée **matérielle** $¬o → ¬b$ en w1 ?",
      options: [
        { t: "Vraie : $¬o$ y est faux.", juste: true, pourquoi: "Juste : o est vrai en w1, donc ¬o est faux et l'implication matérielle est vraie. Cette contraposée matérielle est équivalente à $b → o$, vraie elle aussi en w1." },
        { t: "Fausse, comme la contraposée contrefactuelle.", pourquoi: "Faux : les deux ne se comportent pas pareil, c'est le sens de l'exemple." },
        { t: "Indéterminée.", pourquoi: "Faux : $→$ est vérifonctionnel." },
        { t: "Non définie, car il y a un $□→$ dans le modèle.", pourquoi: "Faux : le modèle évalue aussi $→$." },
      ],
    },
    {
      id: "i13",
      niveau: 3,
      notions: ["sda"],
      type: "monde",
      modele: espagne,
      formule: "a ∨ n □→ n",
      monde: "w1",
      consigne: "L'Espagne : « si elle s'était rangée du côté des Alliés ou de l'Axe, elle serait du côté de l'Axe » est-il vrai ?",
    },
    {
      id: "i14",
      niveau: 3,
      notions: ["sda"],
      type: "monde",
      modele: espagne,
      formule: "a □→ n",
      monde: "w1",
      consigne: "On simplifie l'antécédent : « si elle s'était rangée du côté des Alliés, elle serait du côté de l'Axe » est-il vrai ?",
    },
    {
      id: "i15",
      niveau: 3,
      notions: ["sda", "remplacement"],
      type: "vraifaux",
      affirmation: "La simplification des antécédents disjonctifs est valide pour $□→$, comme l'antécédent disjonctif CA.",
      juste: false,
      pourquoi: "CA va de $φ □→ χ$ et $ψ □→ χ$ à $(φ ∨ ψ) □→ χ$ : valide. SDA va dans l'autre sens, de $(φ ∨ ψ) □→ χ$ à la conjonction des deux : invalide (modèle de l'Espagne). Seule la disjonction $(φ □→ χ) ∨ (ψ □→ χ)$ est valide.",
    },
    {
      id: "i16",
      niveau: 3,
      notions: ["affaiblissement", "renforcement"],
      type: "monde",
      modele: loto,
      formule: "p ∨ r □→ q",
      monde: "w1",
      consigne: "« Si je gagnais au loto ou que je me cassais la jambe, je serais riche » : vrai ?",
    },
    {
      id: "i17",
      niveau: 3,
      notions: ["affaiblissement"],
      type: "qcm",
      question: "Parmi les quatre directions, laquelle est valide sans condition supplémentaire ?",
      options: [
        { t: "Affaiblir le conséquent : de $φ □→ ψ$ à $φ □→ ψ ∨ χ$.", juste: true, pourquoi: "Juste : le conséquent est monotone." },
        { t: "Renforcer l'antécédent.", pourquoi: "Faux : invalide en général." },
        { t: "Affaiblir l'antécédent.", pourquoi: "Faux : invalide (loto et jambe cassée)." },
        { t: "Renforcer le conséquent.", pourquoi: "Faux : il faut en plus $φ □→ χ$." },
      ],
    },
    {
      id: "i18",
      niveau: 3,
      notions: ["sobel"],
      type: "qcm",
      question: "Qu'est-ce qu'une séquence de Sobel ?",
      options: [
        { t: "Une suite de contrefactuels aux antécédents de plus en plus forts et aux conséquents qui s'inversent, qu'on peut accepter ensemble.", juste: true, pourquoi: "Juste : par exemple frottée → brûle ; frottée et mouillée → ne brûle pas ; frottée, mouillée et vernie → brûle." },
        { t: "Une suite d'implications matérielles qui se contredisent.", pourquoi: "Faux : les contrefactuels de la séquence sont compatibles." },
        { t: "Une preuve par récurrence sur les mondes.", pourquoi: "Faux : rien à voir." },
        { t: "Un contre-exemple à la validité du modus ponens.", pourquoi: "Faux : la séquence réfute le renforcement, non le modus ponens." },
      ],
    },
    {
      id: "i19",
      niveau: 3,
      notions: ["sobel"],
      type: "mondes",
      modele: allumette,
      formule: "s ∧ h ∧ v □→ f",
      consigne: "Troisième pas de la séquence : touche les mondes où elle est vraie.",
    },
    {
      id: "i20",
      niveau: 3,
      notions: ["sobel"],
      type: "monde",
      modele: allumette,
      formule: "s ∧ h □→ ¬f",
      monde: "w1",
      consigne: "Deuxième pas de la séquence : « frottée et mouillée, elle ne brûle pas » est-il vrai en w1 ?",
    },
    {
      id: "i21",
      niveau: 4,
      notions: ["sobel", "renforcement"],
      type: "vraifaux",
      affirmation: "Si $□→$ était l'implication stricte $⥽$ (domaine fixe de mondes accessibles), une séquence de Sobel aux antécédents possibles serait inconsistante.",
      juste: true,
      pourquoi: "Avec un domaine fixe, $f$ vaudrait dans les mondes accessibles où $s$ est vrai, donc aussi dans ceux où $s ∧ h$ est vrai ; $¬f$ y vaudrait aussi : aucun monde accessible ne pourrait rendre $s ∧ h$ vrai. C'est l'argument de Lewis contre la lecture stricte.",
    },
    {
      id: "i22",
      niveau: 4,
      notions: ["restreints"],
      type: "qcm",
      question: "La monotonie prudente (CM) dit que de $φ □→ ψ$ et $φ □→ χ$ on tire :",
      options: [
        { t: "$φ ∧ ψ □→ χ$.", juste: true, pourquoi: "Juste : on peut renforcer l'antécédent par un fait que le contrefactuel annonce lui-même." },
        { t: "$φ ∧ χ □→ ¬ψ$.", pourquoi: "Faux : rien de tel." },
        { t: "$ψ □→ φ$.", pourquoi: "Faux : c'est la réciproque, invalide." },
        { t: "$¬φ □→ ¬ψ$.", pourquoi: "Faux : ce serait une contraposition ou une négation de l'antécédent." },
      ],
    },
    {
      id: "i23",
      niveau: 4,
      notions: ["restreints", "renforcement"],
      type: "qcm",
      question: "Pourquoi la monotonie rationnelle (RM) ne s'applique-t-elle pas à $s □→ f$ et au renforcement par $h$ dans le modèle de l'allumette ?",
      options: [
        { t: "Parce que $s ◇→ h$ est faux : au monde le plus proche où l'on frotte, l'allumette n'est pas mouillée.", juste: true, pourquoi: "Juste : RM demande $φ ◇→ χ$ ; ici $s □→ ¬h$ est vrai, donc $s ◇→ h$ est faux." },
        { t: "Parce que $s □→ f$ est faux.", pourquoi: "Faux : il est vrai." },
        { t: "Parce que RM est invalide.", pourquoi: "Faux : RM est valide dans VC." },
        { t: "Parce que le modèle n'est pas centré.", pourquoi: "Faux : le modèle est centré." },
      ],
    },
    {
      id: "i24",
      niveau: 4,
      notions: ["restreints"],
      type: "monde",
      modele: allumette,
      formule: "s ◇→ h",
      monde: "w1",
      consigne: "Condition de RM : « si on la frottait, elle pourrait être mouillée » est-il vrai en w1 ?",
    },
    {
      id: "i25",
      niveau: 4,
      notions: ["remplacement", "restreints"],
      type: "vraifaux",
      affirmation: "De $(φ ∨ ψ) □→ χ$, on tire $(φ □→ χ) ∨ (ψ □→ χ)$, mais pas $(φ □→ χ) ∧ (ψ □→ χ)$.",
      juste: true,
      pourquoi: "Les mondes les plus proches de $φ ∨ ψ$ sont des mondes-$φ$, des mondes-$ψ$, ou les deux : l'un des deux antécédents atteint cette distance et en hérite $χ$. Pas les deux : le modèle de l'Espagne le montre.",
    },
    {
      id: "i26",
      niveau: 4,
      notions: ["import-export"],
      type: "qcm",
      question: "Que sait-on de $φ ∧ ψ □→ χ$ et $φ □→ (ψ □→ χ)$ ?",
      options: [
        { t: "Ils ne sont pas équivalents : l'exportation et l'importation sont invalides ; mais $φ ∧ ψ □→ χ$ entraîne $φ □→ (ψ → χ)$.", juste: true, pourquoi: "Juste : ce qui reste est la forme où l'intérieur est matériel." },
        { t: "Ils sont équivalents comme $φ ∧ ψ → χ$ et $φ → (ψ → χ)$.", pourquoi: "Faux : l'équivalence est celle de l'implication matérielle ; elle ne passe pas à $□→$." },
        { t: "Le premier entraîne le second et réciproquement, mais seulement en logique de Stalnaker.", pourquoi: "Faux : ni Stalnaker ni Lewis ne valident l'équivalence." },
        { t: "Ils sont toujours faux ensemble.", pourquoi: "Faux : ils peuvent être vrais ensemble." },
      ],
    },
    {
      id: "i27",
      niveau: 4,
      notions: ["import-export"],
      type: "monde",
      modele: importation,
      formule: "p ∧ q □→ r",
      monde: "w1",
      consigne: "Importation : dans ce modèle, p □→ (q □→ r) est vrai en w1 (le monde p le plus proche est w2, où q □→ r est vrai). La conclusion p ∧ q □→ r est-elle vraie en w1 ?",
    },
    {
      id: "i28",
      niveau: 5,
      notions: ["affaiblissement", "restreints"],
      type: "vraifaux",
      affirmation: "Le conditionnel contrefactuel, vu comme une relation de conséquence « de $φ$ on tire $ψ$ », n'a pas la règle d'affaiblissement à gauche (monotonie), mais a l'affaiblissement à droite.",
      juste: true,
      pourquoi: "À gauche : ajouter une prémisse $χ$ à $φ$ peut faire perdre $ψ$ (renforcement invalide). À droite : si $ψ$ entraîne logiquement $χ$, de $φ □→ ψ$ on tire $φ □→ χ$. C'est le profil des relations préférentielles de Kraus, Lehmann et Magidor.",
    },
    {
      id: "i29",
      niveau: 5,
      notions: ["transitivite", "restreints"],
      type: "qcm",
      question: "Quelle forme restreinte de la transitivité reste valide (elle est équivalente à Cut) ?",
      options: [
        { t: "De $φ □→ ψ$ et $φ ∧ ψ □→ χ$, on tire $φ □→ χ$.", juste: true, pourquoi: "Juste : la seconde prémisse se place déjà au monde $φ$ le plus proche, qui est un monde-$ψ$." },
        { t: "De $φ □→ ψ$ et $ψ □→ χ$, on tire $φ □→ χ$.", pourquoi: "Faux : c'est la transitivité sans condition (Hoover)." },
        { t: "De $φ □→ ψ$ et $χ □→ ψ$, on tire $φ □→ χ$.", pourquoi: "Faux : rien ne relie $φ$ et $χ$." },
        { t: "De $φ □→ χ$, on tire $φ ∧ ψ □→ χ$.", pourquoi: "Faux : c'est le renforcement." },
      ],
    },
    {
      id: "i30",
      niveau: 5,
      notions: ["contraposition", "valides"],
      type: "nombre",
      question: "Dans le modèle de la fête (quatre mondes), en combien de mondes la contraposée $¬o □→ ¬b$ est-elle vraie ? Évalue-la monde par monde (les mondes autres que w1 sont centrés).",
      reponse: 2,
      pourquoi: "En w1 elle est fausse (plus proche monde ¬o : w3, où b est vrai). En w2 (b, o) : ¬o est faux, aucun monde ¬o dans sa sphère : vrai à vide. En w3 (b, ¬o) : ¬o vrai, le monde actuel est le plus proche, ¬b faux : faux. En w4 (¬b, ¬o) : ¬o vrai, ¬b vrai : vrai. Vrai en w2 et w4 : 2.",
    },
  ],
};
