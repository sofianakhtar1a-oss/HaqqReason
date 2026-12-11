import type { Chapitre, ModeleSaisi } from "../types";

/** w1 voit w2 (pomme seulement) et w3 (poire seulement) ; a : on prend une pomme, b : on prend une poire. */
const fruits: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { "": [["w1", "w2"], ["w1", "w3"], ["w2", "w2"], ["w3", "w3"]] },
  valuation: { a: ["w2"], b: ["w3"] },
};

/** w1 ne voit que w2, où on prend une pomme : P(a ∨ b) vraie, P b fausse. */
const pommeSeule: ModeleSaisi = {
  mondes: ["w1", "w2"],
  relations: { "": [["w1", "w2"], ["w2", "w2"]] },
  valuation: { a: ["w2"] },
};

/**
 * Chisholm, lecture « g → O t » : en w1 Jones ne va pas chez ses voisins (¬g), et l'idéal w2 est un monde où il ne
 * va pas non plus prévenir... on y va (g) sans prévenir (¬t).
 */
const chisholmB: ModeleSaisi = {
  mondes: ["w1", "w2"],
  relations: { "": [["w1", "w2"], ["w2", "w2"]] },
  valuation: { g: ["w2"], t: [] },
};

/** Le meurtre : w1 monde actuel où le meurtre m a lieu ; w2 idéal sans meurtre. */
const meurtre: ModeleSaisi = {
  mondes: ["w1", "w2"],
  relations: { "": [["w1", "w2"], ["w2", "w2"]] },
  valuation: { m: ["w1"], g: [] },
};

/** Un dilemme : w1 est un monde sans alternative idéale. */
const dilemme: ModeleSaisi = {
  mondes: ["w1"],
  relations: { "": [] },
  valuation: { a: [], b: [] },
};

export const paradoxes: Chapitre = {
  id: "paradoxes",
  titre: "Les paradoxes déontiques",
  resume: "Ross (1941), le bon Samaritain (Prior, 1958), Chisholm (1963) et les obligations contraires au devoir, le meurtre doux (Forrester), la permission de libre choix (Kamp, 1973), les conflits d'obligations ; les réponses : dyadique, temporelle, stit.",
  notions: [
    { id: "ross", nom: "Le paradoxe de Ross (1941)" },
    { id: "dip-kalam", nom: "« Devoir implique pouvoir » chez les muʿtazilites et les ashʿarites" },
    { id: "weil-conflit", nom: "Le conflit ordinaire de deux secours (Weil)" },
    { id: "samaritain", nom: "Le bon Samaritain (Prior, 1958)" },
    { id: "chisholm", nom: "Chisholm (1963) et les obligations contraires au devoir" },
    { id: "forrester", nom: "Le meurtre doux (Forrester, 1984)" },
    { id: "librechoix", nom: "La permission de libre choix (Kamp, 1973)" },
    { id: "conflits", nom: "Les conflits d'obligations et les dilemmes moraux" },
    { id: "source", nom: "Les principes de SDL qui engendrent les paradoxes" },
    { id: "dyadique", nom: "La réponse dyadique" },
    { id: "temporel", nom: "La réponse temporelle" },
    { id: "stit", nom: "La réponse par l'agentivité (stit)" },
  ],
  sections: [
    {
      id: "nature",
      titre: "Qu'est-ce qu'un paradoxe déontique ?",
      blocs: [
        {
          b: "p",
          t: "Un **paradoxe déontique** est une formule ou une inférence **valide en SDL** (ou une famille d'énoncés **inconsistante** en SDL) dont la traduction en français paraît **fausse** ou absurde. Il y a trois diagnostics possibles : la traduction est mauvaise ; SDL est trop forte ; ou SDL est trop faible. Les paradoxes se rangent ainsi dans trois familles. Dans la première, SDL démontre **trop d'obligations** (Ross, le Samaritain). Dans la deuxième, SDL rend **inconsistants** des énoncés qui semblent cohérents (Chisholm, Forrester). Dans la troisième, SDL traite mal la permission (libre choix) et les conflits d'obligations.",
        },
        {
          b: "p",
          t: "Le même petit nombre de principes est à l'origine de presque tous : la **monotonie** (si $φ$ entraîne $ψ$, $O φ$ entraîne $O ψ$), l'**agglomération** ($O φ ∧ O ψ → O(φ ∧ ψ)$), le **détachement** (de $φ$ et $φ → O ψ$, on tire $O ψ$) et l'axiome **D**. On les rencontre un à un ; la dernière section dresse le bilan. Tous les raisonnements de ce chapitre se vérifient dans les exercices.",
        },
      ],
    },
    {
      id: "ross",
      titre: "Le paradoxe de Ross (1941)",
      blocs: [
        {
          b: "histoire",
          titre: "Alf Ross, « Imperatives and Logic » (1941)",
          t: "Le juriste danois Alf Ross (1899-1979), à ne pas confondre avec le philosophe W. D. Ross, publie « Imperatives and Logic » (*Theoria*, 7, 1941, p. 53-71) : il remarque qu'à l'ordre « Postez la lettre ! » semble correspondre l'ordre « Postez la lettre ou brûlez-la ! », que personne n'accepterait comme conséquence. Il y voyait une raison de douter qu'il existe une logique des impératifs (voir le dilemme de Jørgensen, chapitre « Obligation, permission, interdiction »). Le même argument vaut pour les obligations de SDL.",
        },
        {
          b: "def",
          titre: "paradoxe de Ross",
          t: "En SDL, $O p → O(p ∨ q)$ est valide, pour toute formule $q$. Si l'on doit poster la lettre ($p$), on doit « poster la lettre ou la brûler » ($p ∨ q$) : il faut qu'on soit dans le cas où la lettre est postée ou brûlée. La conclusion semble absurde (elle donnerait à croire que brûler la lettre est une manière de s'acquitter de son devoir).",
        },
        {
          b: "thm",
          nom: "Ross dans SDL",
          t: "$O p → O(p ∨ q)$ est un théorème de K, donc de SDL.",
          preuve: "$p → (p ∨ q)$ est une tautologie. Par nécessitation, $O(p → (p ∨ q))$ ; par (K), $O p → O(p ∨ q)$.",
        },
        {
          b: "p",
          t: "Le paradoxe a une version sur le **permis**, qui est moins gênante : $P p → P(p ∨ q)$. « Tu peux prendre une pomme » entraîne que tu peux « prendre une pomme ou un couteau de cuisine » ? À première vue oui : si tu prends une pomme, tu as pris une pomme ou autre chose. Le malaise vient de la lecture « libre choix » (section suivante). Il y a aussi un corollaire pour l'interdit : $F(p ∨ q) → F p$ (si brûler *ou* poster est interdit, poster l'est aussi), qui est parfaitement raisonnable.",
        },
        {
          b: "h",
          t: "Que faire ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Il n'y a pas de paradoxe, seulement un effet pragmatique", t: "$O(p ∨ q)$ est vraie mais trompeuse : on n'énonce pas une disjonction quand on sait qu'on peut en dire plus (maxime de quantité). La conclusion est logiquement juste, mais l'assertion serait déplacée. Cette réponse laisse intact SDL ; elle n'explique pas ce que pense celui qui accepterait de brûler la lettre." },
            { titre: "Restreindre la monotonie", t: "On renonce à la règle « si $φ$ entraîne $ψ$, alors $O φ$ entraîne $O ψ$ ». Il faut alors dire quelles conséquences d'une obligation sont obligatoires : les **systèmes non monotones** (non normaux) de la logique déontique le font avec des propriétés de **pertinence** ou de **contenu**, au prix de la perte de K." },
            { titre: "Séparer actes et états de choses", t: "Von Wright (1968) fait porter l'obligation sur des **actes** : « faire $p$ ou faire $q$ » est un acte, qui est accompli de l'une ou l'autre façon ; mais ce qui est obligatoire est d'accomplir telle action, non de réaliser l'un quelconque de ses effets. Le paradoxe s'estompe." },
            { titre: "Passer à l'obligation conditionnelle", t: "La logique dyadique garde la monotonie à droite ($O(ψ | φ)$ entraîne $O(ψ ∨ χ | φ)$). Le paradoxe de Ross **reste** donc le même pour les obligations conditionnelles : ce n'est pas la voie qui l'efface." },
          ],
        },
        {
          b: "ex",
          titre: "Un raisonnement inoffensif et un raisonnement paradoxal",
          t: [
            "Inoffensif : « Il est obligatoire de poster la lettre ; ne pas poster, c'est omettre ; donc il est interdit de ne pas poster la lettre. » On a $O p$, donc $F ¬p$.",
            "Paradoxal : « Il est obligatoire de poster la lettre ; donc il est obligatoire de la poster ou de la brûler. » On a $O p$, donc $O(p ∨ q)$. La seconde inférence **affaiblit** la conclusion, alors que la première la reformule. On n'a pas de problème avec la seconde si on se rappelle que $O(p ∨ q)$ n'autorise pas à choisir $q$ : cela ne dit rien de $P q$.",
          ],
        },
      ],
    },
    {
      id: "samaritain",
      titre: "Le bon Samaritain (Prior, 1958)",
      blocs: [
        {
          b: "histoire",
          titre: "Prior, « Escapism » (1958)",
          t: "Arthur Prior (1914-1969) propose l'exemple dans « Escapism : The Logical Basis of Ethics », dans A. I. Melden (dir.), *Essays in Moral Philosophy* (1958). Il reprend le Samaritain de la parabole (Luc, 10, 25-37) : un homme, tombé aux mains de brigands, est secouru par un voyageur.",
        },
        {
          b: "def",
          titre: "paradoxe du bon Samaritain",
          t: [
            "Soit $r$ : « Jones est volé » ; $h$ : « le Samaritain aide Jones ». Il est obligatoire que le Samaritain aide Jones **qui a été volé**. Avec une lecture naturelle : $O(r ∧ h)$ (« il faut que Jones ait été volé et que le Samaritain l'aide »).",
            "Mais en SDL, $O(r ∧ h) → O r$ est valide (agglomération) : il serait donc **obligatoire que Jones soit volé**. Absurde : on est censé secourir un blessé, non souhaiter qu'il le soit.",
          ],
        },
        {
          b: "p",
          t: "Voyons la formalisation. Écrire $O(r ∧ h)$ est une erreur de traduction : l'obligation porte seulement sur $h$, **sachant** que $r$. On est tenté de prendre $r → O h$ (« si Jones est volé, il faut l'aider ») ; cette formule évite la conclusion absurde, mais elle a ses propres défauts : elle est vraie dès que $r$ est faux ($¬r ⊢ r → O h$ : le signe $⊢$ se lit « permet de démontrer »), si bien que « si Jones n'est pas volé, il faut l'aider » est vraie aussi. Et si Jones est volé, on obtient $O h$ par détachement, qui est correct. Une lecture avec $O(r → h)$ échoue pour une autre raison : $O¬r → O(r → h)$ (voir le chapitre suivant).",
        },
        {
          b: "piege",
          titre: "Le paradoxe est dans la traduction autant que dans la logique",
          t: "On fait du Samaritain un paradoxe en écrivant $O(r ∧ h)$. Si l'on sait que le brigandage fait partie des **présuppositions** de la phrase, on devrait écrire une obligation **conditionnelle** de $h$ sachant $r$. La réponse dyadique est ici la bonne : $O(h | r)$ ne permet pas de déduire $O r$ (chapitre « Les obligations conditionnelles »).",
        },
        {
          b: "kripke",
          modele: { mondes: ["w1", "w2"], relations: { "": [["w1", "w2"], ["w2", "w2"]] }, valuation: { r: ["w1", "w2"], h: ["w2"] } },
          formules: ["r", "h", "O(r ∧ h)", "O r", "O h"],
          titre: "Le Samaritain en SDL",
          legende: "Dans les alternatives idéales, Jones a été volé et le Samaritain l'aide. $O(r ∧ h)$ est vraie, donc $O r$ aussi : SDL conclut qu'il est obligatoire que Jones soit volé. Dans ce modèle, Jones est volé en w1 aussi, mais la formule dit davantage : le vol doit avoir lieu.",
        },
      ],
    },
    {
      id: "chisholm",
      titre: "Chisholm (1963) : les obligations contraires au devoir",
      blocs: [
        {
          b: "histoire",
          titre: "Chisholm, « Contrary-to-Duty Imperatives and Deontic Logic » (1963)",
          t: "Roderick Chisholm (1916-1999) publie un article de quatre pages (*Analysis*, 24, 1963, p. 33-36) qui est devenu le problème central de la logique déontique. Il montre que SDL ne peut pas représenter une situation familière : celle où une obligation est **déjà violée** et où il s'en ajoute une nouvelle, qui dépend de la violation.",
        },
        {
          b: "def",
          titre: "les quatre phrases de Chisholm",
          t: [
            "Jones doit aller aider ses voisins. S'il va les aider, il doit les prévenir qu'il vient. Mais s'il n'y va pas, il ne doit pas les prévenir. Et, de fait, il n'y va pas. Soit $g$ : « Jones va aider ses voisins » ; $t$ : « Jones prévient ses voisins ».",
            "(1) Il faut que Jones aille aider ses voisins. (2) Il faut que, s'il va les aider, il les prévienne. (3) Si Jones ne va pas les aider, il ne doit pas les prévenir. (4) Jones ne va pas les aider.",
          ],
        },
        {
          b: "p",
          t: "Intuitivement ces quatre phrases sont **cohérentes** : elles peuvent être toutes vraies ensemble. Elles sont aussi **indépendantes** : aucune ne découle des autres. Enfin (3) est une obligation **contraire au devoir** : elle dit ce qu'il faut faire *une fois* (1) violée. Or aucune traduction en SDL ne respecte ces trois propriétés. Voici les quatre formalisations possibles, les deux phrases (2) et (3) pouvant chacune s'écrire avec $O$ sur le conditionnel ou avec $O$ sur le seul conséquent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(2a) $O(g → t)$ et (3a) $¬g → O ¬t$", t: "Avec (1) et (4) : de (1) et (2a), $O t$ ; de (3a) et (4), $O ¬t$. Donc $O t ∧ O ¬t$, qui contredit D. L'ensemble est **inconsistant** en SDL (consistant en K, avec un monde sans idéal)." },
            { titre: "(2b) $g → O t$ et (3a) $¬g → O ¬t$", t: "Consistant, mais (2b) est vraie dès que (4) l'est ($g$ fausse) : elle est **conséquence de (4)**, donc non indépendante. De plus, on ne peut plus tirer $O t$ à partir de (1) et (2b)." },
            { titre: "(2a) $O(g → t)$ et (3b) $O(¬g → ¬t)$", t: "Consistant, mais (3b) est **conséquence de (1)** : de $O g$ on tire $O(g ∨ ¬t)$, qui est (3b). Et (3b) n'est pas conditionnelle à (4) : le « ne pas prévenir » n'est plus lié à la violation. On ne peut pas non plus détacher $O ¬t$ de (3b) et de (4)." },
            { titre: "(2b) et (3b)", t: "Consistant, mais (2b) découle de (4), et (3b) de (1). Toutes les formules ne sont pas indépendantes." },
          ],
        },
        {
          b: "thm",
          nom: "Chisholm en SDL",
          t: "L'ensemble ${O g, O(g → t), ¬g → O ¬t, ¬g}$ est inconsistant dans KD (donc dans SDL). Les trois autres traductions sont consistantes mais ont une phrase qui découle d'une autre.",
          preuve: "De $O g$ et $O(g → t)$ on tire $O t$ par (K). De $¬g → O ¬t$ et $¬g$ on tire $O ¬t$ par modus ponens. Par agglomération, $O(t ∧ ¬t)$, c'est-à-dire $O ⊥$, ce qui contredit D. Dans K, il n'y a pas de contradiction : un monde sans idéal rend vraies $O t$ et $O ¬t$.",
        },
        {
          b: "p",
          t: "Ce que Chisholm met à nu, c'est un conflit entre trois principes : le **détachement factuel** (de $¬g → O ¬t$ et $¬g$, on tire $O ¬t$), le **détachement déontique** (de $O g$ et $O(g → t)$, on tire $O t$) et D. SDL les contient tous. Il faut en abandonner un ou changer la forme des obligations conditionnelles.",
        },
        {
          b: "kripke",
          modele: chisholmB,
          formules: ["O g", "g → O t", "¬g → O ¬t", "¬g", "O(g → t)"],
          titre: "(1), (2b), (3a), (4) : cohérent mais (2b) est vide",
          legende: "Dans l'idéal w2, Jones va aider ses voisins sans les prévenir. $O g$ est vraie ; $¬g$ est vraie en w1 ; $¬g → O ¬t$ est vraie (idéalement $t$ est fausse) ; $g → O t$ est vraie parce que son antécédent est faux. Mais $O(g → t)$ est **fausse** : dans l'idéal, Jones va chez les voisins sans prévenir. La traduction (2b) est cohérente, mais elle ne dit pas ce que (2) voulait dire.",
        },
      ],
    },
    {
      id: "forrester",
      titre: "Le meurtre doux (Forrester, 1984)",
      blocs: [
        {
          b: "p",
          t: "James Forrester (« Gentle Murder, or the Adverbial Samaritan », *Journal of Philosophy*, 81, 1984, p. 193-196) donne une variante du paradoxe de Chisholm dans laquelle le fait violé est un **interdit**. Son exemple est très net.",
        },
        {
          b: "argument",
          premisses: ["O ¬m", "m → O g", "O(g → m)", "m"],
          conclusion: "⊥",
          legende: "$m$ : Smith tue Jones ; $g$ : Smith tue Jones doucement. Il est interdit de tuer ; s'il tue, il doit le faire doucement ; tuer doucement, c'est tuer ($g → m$, tenu pour obligatoire parce que logique) ; et il tue. Les quatre prémisses sont inconsistantes en KD.",
        },
        {
          b: "p",
          t: "Le raisonnement : de $m$ et $m → O g$, on tire $O g$. De $O(g → m)$ et $O g$, on tire $O m$. Avec $O ¬m$, on a $O m ∧ O ¬m$, donc $O ⊥$ : D est violé. Dans la vie courante, les trois phrases (« il ne doit pas tuer », « s'il tue, il doit le faire doucement », « il tue ») sont cohérentes : c'est la même structure que Chisholm. Les variantes se valent : le problème est celui des **obligations conditionnelles à la violation d'un devoir**.",
        },
        {
          b: "kripke",
          modele: meurtre,
          formules: ["m", "O ¬m", "m → O g", "O g"],
          titre: "Un monde où la norme est violée",
          legende: "En w1, le meurtre a lieu ; l'alternative idéale est w2, sans meurtre. $O ¬m$ et $m$ sont vraies en w1 (violation). $m → O g$ est vraie en w1 seulement si $O g$ l'est : or $g$ est fausse en w2, donc $O g$ est fausse et $m → O g$ aussi. Pour la rendre vraie, il faudrait que $g$ soit vraie dans l'idéal, ce qui exige $m$ aussi ($g$ entraîne $m$) : le conflit avec $O ¬m$.",
        },
      ],
    },
    {
      id: "librechoix",
      titre: "La permission de libre choix (Kamp, 1973)",
      blocs: [
        {
          b: "p",
          t: "« Tu peux prendre une pomme **ou** une poire. » On entend : tu peux prendre une pomme, et tu peux prendre une poire. C'est la **permission de libre choix** (*free choice permission*), étudiée par Hans Kamp (« Free Choice Permission », *Proceedings of the Aristotelian Society*, 74, 1973-1974, p. 57-74). SDL, elle, ne le permet pas.",
        },
        {
          b: "formule",
          f: "P(a ∨ b)",
          legende: "« Tu peux prendre une pomme ou une poire. »",
        },
        {
          b: "p",
          t: "En SDL, $P(a ∨ b)$ équivaut à $P a ∨ P b$ : permis de prendre l'un des deux, c'est qu'au moins l'un est permis. On peut avoir $P(a ∨ b)$ sans $P b$ (si on ne peut prendre qu'une pomme). La lecture de libre choix, $P(a ∨ b) → P a ∧ P b$, n'est donc **pas valide**.",
        },
        {
          b: "kripke",
          modele: pommeSeule,
          formules: ["P(a ∨ b)", "P a", "P b"],
          titre: "Permis de prendre une pomme ou une poire, mais pas la poire",
          legende: "Une seule alternative idéale, où l'on prend une pomme. $P(a ∨ b)$ est vraie, $P a$ vraie, $P b$ fausse : la lecture de libre choix échoue.",
        },
        {
          b: "p",
          t: "Peut-on ajouter la lecture de libre choix à SDL comme un axiome ? **Non**, car on obtient l'effondrement de la permission.",
        },
        {
          b: "thm",
          nom: "Effondrement de la permission",
          t: "Si l'on ajoute à SDL le schéma de libre choix $P(φ ∨ ψ) → P φ ∧ P ψ$, alors $P φ → P ψ$ devient un théorème, pour toutes formules $φ$ et $ψ$ : dès que quelque chose est permis, tout l'est.",
          preuve: "On a $P φ → P(φ ∨ ψ)$ (monotonie dualisée : $φ → φ ∨ ψ$). Le schéma de libre choix donne $P(φ ∨ ψ) → P ψ$. Donc $P φ → P ψ$. Comme $P ⊤$ est un théorème, $P ψ$ l'est pour toute $ψ$ : plus rien n'est interdit, ce qui est absurde.",
        },
        {
          b: "p",
          t: "C'est le paradoxe de la permission de libre choix. Trois voies : (i) Kamp : la permission de libre choix n'est pas une **assertion** mais un **acte de langage**, qui **accorde** (« tu peux… ») ; elle change les permissions en vigueur au lieu de les décrire ; (ii) David Lewis (« A Problem about Permission », 1979) la modélise par une **dynamique** : énoncer une permission fait grandir l'ensemble de ce qui est permis, comme un score qui évolue pendant une conversation ; (iii) les linguistes expliquent le libre choix par un **calcul pragmatique** ou par la **sémantique des alternatives**, sans changer la logique. Aucune de ces solutions n'ajoute l'axiome au système, qui s'effondrerait.",
        },
        {
          b: "piege",
          titre: "Le libre choix n'a pas d'équivalent pour l'obligation",
          t: "Pour $O$, la disjonction se comporte autrement : « Il faut que tu prennes une pomme ou une poire » n'oblige ni à la pomme ni à la poire. $O(a ∨ b)$ ne donne ni $O a$ ni $O b$, et c'est bien ainsi (tu choisis). La dissymétrie est la même que celle du chapitre précédent : $P$ distribue sur la disjonction, $O$ non.",
        },
      ],
    },
    {
      id: "conflits",
      titre: "Les conflits d'obligations",
      blocs: [
        {
          b: "p",
          t: "Deux obligations peuvent entrer en **conflit** : on ne peut faire les deux à la fois. L'exemple classique est le **dilemme de l'étudiant** de Sartre (*L'existentialisme est un humanisme*, 1946) : il doit rester près de sa mère, mais veut rejoindre la France libre. Autre exemple : une promesse et un devoir de secours qui se contredisent. Ce sont des **dilemmes moraux** (Lemmon, « Moral Dilemmas », 1962 ; Ruth Barcan Marcus, « Moral Dilemmas and Consistency », 1980).",
        },
        {
          b: "def",
          titre: "conflit d'obligations",
          t: "Il y a **conflit d'obligations** quand on a $O a$ et $O b$, alors que $a$ et $b$ ne peuvent être réalisés ensemble. En logique : $O a ∧ O b ∧ F(a ∧ b)$. Cas limite : $O a ∧ O ¬a$.",
        },
        {
          b: "p",
          t: "En SDL, un tel conflit est **inconsistant** : par agglomération $O a ∧ O b$ donne $O(a ∧ b)$, avec $F(a ∧ b)$ soit $O ¬(a ∧ b)$ on obtient $O ⊥$, qui contredit D. SDL déclare donc qu'il n'y a pas de dilemme moral. Faut-il l'accepter ? Les philosophes se partagent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Nier les dilemmes", t: "Un conflit apparent n'est qu'un conflit de devoirs *prima facie* (W. D. Ross, *The Right and the Good*, 1930) : l'un l'emporte, et l'autre n'est plus un devoir **tout bien considéré**. SDL parle des devoirs « tout bien considéré »." },
            { titre: "Abandonner D", t: "Revenir au système K : on peut avoir $O a ∧ O ¬a$. Mais alors $O ⊥$ est consistant et, avec l'agglomération, **toute** formule est obligatoire dans un monde sans idéal ($O φ$ pour tout $φ$)." },
            { titre: "Abandonner l'agglomération", t: "Garder D et la possibilité de $O a ∧ O b$ avec $a ∧ b$ impossible, en renonçant à $O a ∧ O b → O(a ∧ b)$. Il faut une logique **non normale** (sémantique des voisinages) : on perd K. Cette voie est défendue par Marcus, Williams et d'autres ; John Horty (« Reasoning with Moral Conflicts », *Noûs*, 37, 2003) l'étudie avec des **raisons** et des défauts." },
            { titre: "« Devoir implique pouvoir »", t: "Avec le principe attribué à Kant, O p → ◇p (seul ce qui est possible peut être obligatoire), on exclut les conflits par principe. Mais le principe est lui-même contesté : on peut avoir failli, par sa faute, à un devoir devenu impossible." },
          ],
        },
        {
          b: "kripke",
          modele: dilemme,
          formules: ["O a", "O b", "O(a ∧ b)", "O ¬a", "P a"],
          titre: "Un dilemme dans K",
          legende: "Un monde sans alternative idéale : toute formule $O φ$ y est vraie, $P φ$ y est fausse. Ce modèle satisfait $O a ∧ O ¬a$, mais il n'est pas sériel : on est hors de SDL. C'est la lecture « dilemme » de K, où l'obligation est universelle à vide.",
        },
        {
          b: "rem",
          titre: "« Devoir implique pouvoir » en théologie islamique",
          t: [
            "Le principe se retrouve en *kalām* à propos du **taklīf mā lā yuṭāq** (l'imposition d'un acte hors de portée). Les muʿtazilites le défendent : par justice, Dieu ne charge pas d'un acte qu'on ne peut accomplir. Les ashʿarites tiennent que la raison **admet la possibilité** d'une telle imposition, car Dieu n'est soumis à aucune norme ; mais ils affirment que la Loi ne l'impose pas. Ils s'appuient sur le Coran, par exemple :",
            "« لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا وُسْعَهَا » — « Allah n'impose à aucune âme que selon sa capacité » (Coran, 2:286, première proposition).",
            "Pour SDL, la question est celle de l'axiome *O p → ◇p* : les ashʿarites distinguent ce qui est **possible en droit** (la raison ne l'exclut pas) de ce que la **Loi établit** (elle n'impose que le possible).",
          ],
        },
        {
          b: "ex",
          titre: "Deux malheureux, un seul secours",
          t: [
            "Éric Weil donne l'exemple de deux malheureux $a$ et $b$ que l'on ne peut secourir ensemble. Chaque secours est un devoir : $O s_a$ et $O s_b$. Mais $s_a ∧ s_b$ est impossible : $O(s_a ∧ s_b)$, obtenu par agglomération, viole « devoir implique pouvoir ».",
            "Deux issues. Ou l'on garde l'agglomération et l'on conclut que l'un des deux devoirs n'existe pas tout bien considéré (l'autre l'emporte, par proximité, urgence ou intensité du besoin) ; ou l'on garde les deux devoirs et l'on renonce à l'agglomération. Ce que l'on peut affirmer sans difficulté, c'est $O(s_a ∨ s_b)$ : il faut secourir l'un **ou** l'autre.",
          ],
        },
      ],
    },
    {
      id: "reponses",
      titre: "Les réponses",
      blocs: [
        {
          b: "p",
          t: "Pour les paradoxes de Chisholm et de Forrester, qui sont les plus tenaces, trois familles de réponses ont été proposées. Elles ne s'excluent pas.",
        },
        {
          b: "h",
          t: "La réponse dyadique",
        },
        {
          b: "p",
          t: "On prend pour primitive une **obligation conditionnelle** $O(ψ | φ)$ : « sachant $φ$, il faut $ψ$ », non réductible à $φ → O ψ$ ni à $O(φ → ψ)$. Les phrases de Chisholm deviennent $O(g | ⊤)$, $O(t | g)$, $O(¬t | ¬g)$ et $¬g$ : **cohérentes et indépendantes**. Le chapitre « Les obligations conditionnelles » en donne la sémantique (des mondes ordonnés par une préférence). On y verra que cette réponse règle Chisholm et le Samaritain, mais **pas Ross**.",
        },
        {
          b: "h",
          t: "La réponse temporelle",
        },
        {
          b: "p",
          t: "Dans la phrase (1), l'obligation d'aller aider est une obligation **à un moment** (t₀) ; (3) est une obligation **à un moment ultérieur** (t₁, une fois que Jones a décidé de ne pas aller). Une obligation peut disparaître quand le monde change : « $O g$ à l'instant t₀ » et « $O ¬t$ à l'instant t₁ » ne se contredisent plus, car t₀ et t₁ sont différents. Richmond Thomason (« Deontic Logic as Founded on Tense Logic », dans Hilpinen (dir.), *New Studies in Deontic Logic*, 1981) en donne une version : ce qui est obligatoire en un instant dépend des **suites d'événements encore ouvertes** à cet instant. Après la violation, le futur « idéal » est autre. L'avantage est de garder les principes de SDL à chaque instant ; l'inconvénient, de ne pas dire *comment* la violation passée change l'obligation présente, ni pourquoi (3) dépend de (1).",
        },
        {
          b: "h",
          t: "La réponse par l'agentivité : stit",
        },
        {
          b: "p",
          t: "Brian Chellas, puis Nuel Belnap et John Horty (« The Deliberative *stit* : A Study of Action, Omission, Ability, and Obligation », *Journal of Philosophical Logic*, 24, 1995 ; Horty, *Agency and Deontic Logic*, 2001) fondent la logique déontique sur la logique de l'**action**. Un opérateur « l'agent α voit à ce que $p$ » (en anglais *α sees to it that p*, abrégé *stit*), dans un temps **ramifié** (le futur est un arbre de possibilités), exprime ce que l'agent *fait*, par ses choix. L'obligation porte ensuite sur ce que l'agent fait : devoir-faire, non devoir-être. Cela écarte d'emblée le Samaritain, car aider n'est pas voler : le Samaritain n'est tenu que de ce qu'il fait. L'obligation se juge à un moment, parmi les choix encore ouverts, d'où une réponse du type temporel pour Chisholm.",
        },
        {
          b: "rem",
          titre: "Aucun remède ne guérit tout",
          t: "Chaque réponse a son domaine : la dyadique pour Chisholm et le Samaritain, la temporelle pour Chisholm, le stit pour bien des cas au prix d'une machinerie lourde. Aucune ne règle Ross ni le libre choix, dont les remèdes sont ailleurs. Aucune logique déontique ne réunit tout : la discipline reste ouverte, d'où l'intérêt de connaître le **diagnostic** (section suivante).",
        },
      ],
    },
    {
      id: "bilan",
      titre: "Le diagnostic : quels principes en cause ?",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Monotonie (si $φ → ψ$ est valide, alors $O φ → O ψ$)", t: "Cause de Ross ($O p → O(p ∨ q)$) et du Samaritain ($O(r ∧ h) → O r$). Reste vraie dans tous les systèmes normaux." },
            { titre: "Agglomération ($O φ ∧ O ψ → O(φ ∧ ψ)$)", t: "Cause de l'inconsistance des conflits d'obligations. Combinée avec D, elle exclut les dilemmes." },
            { titre: "Détachement factuel et déontique", t: "Cause de Chisholm et Forrester : $¬g → O ¬t$ et $¬g$ donnent $O ¬t$ ; $O g$ et $O(g → t)$ donnent $O t$ ; les deux ensemble violent D." },
            { titre: "Distribution de $P$ sur $∨$", t: "Cause du blocage du libre choix : $P(a ∨ b)$ ne donne pas $P a ∧ P b$, et l'ajouter fait tout effondrer." },
            { titre: "D", t: "Cause de l'inconsistance dans Chisholm et dans les conflits : $O ⊥$ n'est pas satisfiable dans un cadre sériel." },
          ],
        },
        {
          b: "retenir",
          t: [
            "**Ross** : $O p → O(p ∨ q)$ est valide (monotonie). La réponse dyadique ne la supprime pas.",
            "**Samaritain** : $O(r ∧ h) → O r$ est valide ; le paradoxe vient de la traduction, et l'obligation conditionnelle $O(h | r)$ l'évite.",
            "**Chisholm** : ($O g$, $O(g → t)$, $¬g → O ¬t$, $¬g$) est inconsistant dans KD ; les autres traductions sont consistantes mais non indépendantes. Même structure chez Forrester. Réponses : dyadique, temporelle, stit.",
            "**Libre choix** : $P(a ∨ b) → P a ∧ P b$ n'est pas valide, et l'ajouter ferait s'effondrer la permission ($P φ → P ψ$).",
            "**Conflits** : $O a ∧ O b ∧ F(a ∧ b)$ est inconsistant en KD ; on garde D et on nie les dilemmes, ou l'on abandonne D, ou l'agglomération.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "p01",
      niveau: 1,
      notions: ["ross"],
      type: "valide-modal",
      formule: "O p → O(p ∨ q)",
      systeme: "KD",
      consigne: "Le paradoxe de Ross : cette formule est-elle valide ?",
    },
    {
      id: "p02",
      niveau: 1,
      notions: ["ross", "source"],
      type: "qcm",
      question: "Quel principe de SDL rend valide $O p → O(p ∨ q)$ ?",
      options: [
        { t: "La monotonie : si $φ → ψ$ est valide, alors $O φ → O ψ$.", juste: true, pourquoi: "$p → (p ∨ q)$ est une tautologie ; la nécessitation et (K) donnent la formule." },
        { t: "L'axiome D.", pourquoi: "D lie obligatoire et permis ; il n'est pas utilisé ici (la formule est valide dans K)." },
        { t: "La dualité de $P$ et $O$.", pourquoi: "Le permis n'apparaît pas dans la formule." },
        { t: "La transitivité de la relation.", pourquoi: "SDL n'a pas de transitivité ; la formule vaut sans elle." },
      ],
    },
    {
      id: "p03",
      niveau: 1,
      notions: ["ross"],
      type: "vraifaux",
      affirmation: "Alf Ross a utilisé l'exemple « poster la lettre ou la brûler » pour douter qu'il existe une logique des impératifs.",
      juste: true,
      pourquoi: "Dans « Imperatives and Logic » (1941), la conclusion « postez la lettre ou brûlez-la » est inacceptable, ce qui semble montrer qu'on ne peut raisonner de la même façon sur des ordres que sur des propositions. L'exemple a donné son nom au paradoxe en logique déontique.",
    },
    {
      id: "p04",
      niveau: 1,
      notions: ["samaritain"],
      type: "valide-modal",
      formule: "O(r ∧ h) → O r",
      systeme: "KD",
      consigne: "Le Samaritain : si Jones doit être volé et aidé, doit-il être volé ? Cette formule est-elle valide ?",
    },
    {
      id: "p05",
      niveau: 1,
      notions: ["samaritain"],
      type: "qcm",
      question: "Qui propose le paradoxe du bon Samaritain, et en quelle année ?",
      options: [
        { t: "Prior, en 1958.", juste: true, pourquoi: "Arthur Prior, dans « Escapism » (1958), dans les *Essays in Moral Philosophy* de Melden." },
        { t: "Chisholm, en 1963.", pourquoi: "Chisholm est l'auteur des obligations contraires au devoir, cinq ans plus tard." },
        { t: "Ross, en 1941.", pourquoi: "Ross a proposé « poster ou brûler la lettre », rien sur le Samaritain." },
        { t: "Kamp, en 1973.", pourquoi: "Kamp travaille sur la permission de libre choix." },
      ],
    },
    {
      id: "p06",
      niveau: 1,
      notions: ["librechoix"],
      type: "qcm",
      question: "Que veut dire « permission de libre choix » dans « tu peux prendre une pomme ou une poire » ?",
      options: [
        { t: "Tu peux prendre une pomme, et tu peux prendre une poire.", juste: true, pourquoi: "Chaque terme de la disjonction est permis : la phrase offre un choix, c'est la lecture naturelle." },
        { t: "Tu dois prendre une pomme ou une poire.", pourquoi: "Ce serait une obligation, non une permission." },
        { t: "Tu peux prendre au moins une des deux, on ne sait pas laquelle.", pourquoi: "C'est ce que dit $P a ∨ P b$ en SDL, la lecture faible, non celle du libre choix." },
        { t: "Tu ne peux prendre ni l'une ni l'autre.", pourquoi: "C'est le contraire de ce qui est dit." },
      ],
    },
    {
      id: "p07",
      niveau: 2,
      notions: ["librechoix"],
      type: "valide-modal",
      formule: "P(a ∨ b) → P a ∧ P b",
      systeme: "KD",
      consigne: "La lecture de libre choix est-elle valide en SDL ? Sinon, construis un modèle sériel où l'on peut prendre une pomme ou une poire sans pouvoir prendre la poire.",
    },
    {
      id: "p08",
      niveau: 2,
      notions: ["librechoix", "ross"],
      type: "valide-modal",
      formule: "P a → P(a ∨ b)",
      systeme: "KD",
      consigne: "Si tu peux prendre une pomme, peux-tu prendre « une pomme ou une poire » ?",
    },
    {
      id: "p09",
      niveau: 2,
      notions: ["librechoix"],
      type: "monde",
      modele: fruits,
      formule: "P(a ∨ b) ∧ P a ∧ P b",
      monde: "w1",
      consigne: "Dans ce modèle (une alternative idéale avec une pomme, une autre avec une poire), la lecture de libre choix est-elle vraie en w1 ?",
    },
    {
      id: "p10",
      niveau: 2,
      notions: ["librechoix"],
      type: "monde",
      modele: pommeSeule,
      formule: "P(a ∨ b) ∧ ¬P b",
      monde: "w1",
      consigne: "Dans ce modèle, on peut prendre une pomme ou une poire sans pouvoir prendre la poire. La formule $P(a ∨ b) ∧ ¬P b$ est-elle vraie en w1 ?",
    },
    {
      id: "p11",
      niveau: 2,
      notions: ["chisholm"],
      type: "vraifaux",
      affirmation: "Les quatre phrases de Chisholm sont intuitivement cohérentes et indépendantes, mais aucune traduction en SDL n'a ces deux propriétés.",
      juste: true,
      pourquoi: "Chaque traduction est soit inconsistante en KD (2a + 3a), soit consistante avec une phrase redondante (la 2b suit de la phrase 4, la 3b de la phrase 1). Voilà le problème de Chisholm.",
    },
    {
      id: "p12",
      niveau: 2,
      notions: ["chisholm"],
      type: "valide-modal",
      formule: "⊥",
      systeme: "KD",
      premisses: ["O g", "O(g → t)", "¬g → O ¬t", "¬g"],
      consigne: "Chisholm, première traduction : ces quatre formules sont-elles inconsistantes en KD ? (Formule : $⊥$ comme conséquence des prémisses.)",
    },
    {
      id: "p13",
      niveau: 2,
      notions: ["chisholm", "conflits"],
      type: "valide-modal",
      formule: "⊥",
      systeme: "K",
      premisses: ["O g", "O(g → t)", "¬g → O ¬t", "¬g"],
      consigne: "Et dans K ? Si ce n'est pas une contradiction, construis un modèle des quatre formules.",
    },
    {
      id: "dp1",
      niveau: 2,
      notions: ["dip-kalam"],
      type: "qcm",
      question: "Quelle est la position des ashʿarites sur l'imposition de l'impossible (taklīf mā lā yuṭāq) ?",
      options: [
        { t: "La raison en admet la possibilité, mais la Loi ne l'impose pas (Coran 2:286).", juste: true, pourquoi: "Ils séparent le possible en droit de ce que la Loi établit." },
        { t: "Elle est impossible en toute hypothèse, parce que Dieu doit être juste.", pourquoi: "C'est l'argument des muʿtazilites." },
        { t: "Elle est obligatoire.", pourquoi: "Aucune école ne la tient pour obligatoire." },
        { t: "Le problème ne se pose pas en théologie.", pourquoi: "Il y est débattu." },
      ],
    },
    {
      id: "p14",
      niveau: 3,
      notions: ["chisholm"],
      type: "construire-kripke",
      vraies: ["O g", "g → O t", "¬g → O ¬t", "¬g"],
      fausses: [],
      systeme: "KD",
      consigne: "Chisholm, deuxième traduction : construis un modèle sériel où les quatre formules sont vraies en un même monde.",
    },
    {
      id: "p15",
      niveau: 3,
      notions: ["chisholm", "source"],
      type: "valide-modal",
      formule: "O(¬g → ¬t)",
      systeme: "KD",
      premisses: ["O g"],
      consigne: "La phrase (3b), $O(¬g → ¬t)$, découle-t-elle de (1), $O g$ ? Si oui, elle n'est pas indépendante.",
    },
    {
      id: "p16",
      niveau: 3,
      notions: ["chisholm", "source"],
      type: "valide-modal",
      formule: "g → O t",
      systeme: "KD",
      premisses: ["¬g"],
      consigne: "La phrase (2b), $g → O t$, découle-t-elle de (4), $¬g$ ? Si oui, elle n'est pas indépendante.",
    },
    {
      id: "p17",
      niveau: 3,
      notions: ["forrester"],
      type: "valide-modal",
      formule: "⊥",
      systeme: "KD",
      premisses: ["O ¬m", "m → O g", "O(g → m)", "m"],
      consigne: "Forrester : Smith ne doit pas tuer, doit tuer doucement s'il tue, tuer doucement c'est tuer, et il tue. Ces quatre formules sont-elles inconsistantes en KD ?",
    },
    {
      id: "p18",
      niveau: 3,
      notions: ["forrester", "chisholm"],
      type: "qcm",
      question: "Quel lien y a-t-il entre le meurtre doux de Forrester et le problème de Chisholm ?",
      options: [
        { t: "Même structure : une obligation conditionnelle à la violation d'une autre ; et même contradiction dans KD.", juste: true, pourquoi: "Dans les deux cas, le détachement donne une seconde obligation incompatible avec la première, et D la rend inconsistante." },
        { t: "Aucun : Forrester concerne la permission.", pourquoi: "Rien dans l'exemple ne concerne $P$ ; ce sont des obligations et des interdits." },
        { t: "Forrester prouve que D est faux.", pourquoi: "Il donne un problème, pas une preuve que D est faux : on peut aussi toucher à la formalisation." },
        { t: "Forrester démontre l'effondrement de la permission.", pourquoi: "C'est le libre choix, ce n'est pas Forrester." },
      ],
    },
    {
      id: "p20",
      niveau: 3,
      notions: ["conflits"],
      type: "construire-kripke",
      vraies: ["O p", "O ¬p"],
      fausses: [],
      systeme: "K",
      consigne: "Dans K, construis un modèle où $p$ est à la fois obligatoire et interdite. À quoi ressemble le monde ?",
    },
    {
      id: "p22",
      niveau: 3,
      notions: ["conflits"],
      type: "monde",
      modele: dilemme,
      formule: "O a ∧ O ¬a",
      monde: "w1",
      consigne: "Dans ce monde sans alternative idéale, a-t-on un dilemme $O a ∧ O ¬a$ ? Ce modèle est-il un modèle de SDL ?",
    },
    {
      id: "dp2",
      niveau: 3,
      notions: ["dip-kalam"],
      type: "vraifaux",
      affirmation: "Les muʿtazilites défendent « devoir implique pouvoir » au nom de la justice divine.",
      juste: true,
      pourquoi: "Pour eux, Dieu ne charge pas d'un acte qu'on ne peut accomplir.",
    },
    {
      id: "dp3",
      niveau: 3,
      notions: ["weil-conflit"],
      type: "qcm",
      question: "Deux malheureux $a$ et $b$ ne peuvent être secourus ensemble. Quelle formule reste sans difficulté ?",
      options: [
        { t: "$O(s_a ∨ s_b)$ : il faut secourir l'un ou l'autre.", juste: true, pourquoi: "Elle est réalisable ; $O(s_a ∧ s_b)$ ne l'est pas." },
        { t: "$O(s_a ∧ s_b)$.", pourquoi: "Cette conjonction est impossible : elle viole « devoir implique pouvoir »." },
        { t: "$F s_a$.", pourquoi: "Rien n'interdit de secourir $a$." },
        { t: "$¬O s_a ∧ ¬O s_b$.", pourquoi: "Chaque secours reste un devoir." },
      ],
    },
    {
      id: "p23",
      niveau: 4,
      notions: ["samaritain", "dyadique"],
      type: "qcm",
      question: "Pourquoi une obligation conditionnelle $O(h | r)$ échappe-t-elle au paradoxe du Samaritain ?",
      options: [
        { t: "Elle ne permet pas de déduire $O r$ : l'antécédent $r$ n'est pas rendu obligatoire.", juste: true, pourquoi: "Dans la logique dyadique, $O(h | r)$ dit qu'une fois $r$ supposé, $h$ est obligatoire ; elle ne dit rien de l'obligation de $r$ lui-même." },
        { t: "Parce qu'elle contient D.", pourquoi: "D n'a rien à voir avec ce paradoxe." },
        { t: "Parce qu'elle abandonne la monotonie sur le conséquent.", pourquoi: "La monotonie sur le conséquent reste valide ; c'est pour cette raison que Ross subsiste." },
        { t: "Parce qu'elle remplace $O$ par $P$.", pourquoi: "On ne change pas d'opérateur : on change la forme de l'obligation." },
      ],
    },
    {
      id: "p24",
      niveau: 4,
      notions: ["dyadique", "ross"],
      type: "vraifaux",
      affirmation: "La logique dyadique supprime le paradoxe de Ross.",
      juste: false,
      pourquoi: "La monotonie sur le conséquent subsiste : $O(p | φ)$ entraîne $O(p ∨ q | φ)$. Ross reste un paradoxe de la logique dyadique.",
    },
    {
      id: "p25",
      niveau: 4,
      notions: ["temporel"],
      type: "qcm",
      question: "Comment la réponse temporelle traite-t-elle l'inconsistance de Chisholm ?",
      options: [
        { t: "Les obligations (1) et (3) valent à des moments différents ; « $O g$ à l'instant t₀ » et « $O ¬t$ à l'instant t₁ » ne se contredisent pas.", juste: true, pourquoi: "Chacune est cohérente à son instant ; la violation entre les deux change ce qu'il reste à faire." },
        { t: "Elle supprime l'axiome D.", pourquoi: "On garde D à chaque instant." },
        { t: "Elle remplace la phrase (4) par une obligation.", pourquoi: "(4) est un fait et reste un fait." },
        { t: "Elle interdit tout détachement.", pourquoi: "Elle conserve les détachements, mais relativisés au temps." },
      ],
    },
    {
      id: "p26",
      niveau: 4,
      notions: ["stit", "temporel"],
      type: "vraifaux",
      affirmation: "Dans l'approche stit, l'obligation porte sur ce que l'agent fait à un moment, parmi les choix encore ouverts, et non sur de simples états de choses.",
      juste: true,
      pourquoi: "C'est le principe de la logique déontique de l'action (Horty et Belnap, 1995 ; Horty, 2001) : on passe du devoir-être au devoir-faire, dans un temps ramifié.",
    },
    {
      id: "p27",
      niveau: 4,
      notions: ["stit", "samaritain"],
      type: "qcm",
      question: "Pourquoi le paradoxe du Samaritain est-il moins menaçant pour une logique du devoir-faire ?",
      options: [
        { t: "L'obligation porte sur l'action de l'agent (aider), non sur l'état « Jones est volé », qui n'est pas son œuvre.", juste: true, pourquoi: "Dans une logique de l'agentivité, on n'oblige pas à ce qui n'est pas fait par l'agent." },
        { t: "Parce qu'elle supprime la négation.", pourquoi: "La négation est conservée." },
        { t: "Parce qu'elle interdit la conjonction.", pourquoi: "L'agglomération reste possible, mais sur des actions." },
        { t: "Parce qu'elle rend le vol obligatoire.", pourquoi: "Ce serait la conclusion absurde elle-même." },
      ],
    },
    {
      id: "p28",
      niveau: 4,
      notions: ["librechoix"],
      type: "vraifaux",
      affirmation: "Si l'on ajoutait $P(φ ∨ ψ) → P φ ∧ P ψ$ à SDL, on pourrait démontrer $P φ → P ψ$ pour toutes formules.",
      juste: true,
      pourquoi: "De $P φ$ on tire $P(φ ∨ ψ)$ (monotonie), puis par le libre choix $P ψ$. Dès que quelque chose est permis, tout l'est : la permission s'effondre.",
    },
    {
      id: "p29",
      niveau: 4,
      notions: ["conflits", "source"],
      type: "qcm",
      question: "Quelle option permet de garder D et d'admettre qu'on puisse être obligé de $p$ et de $q$ alors que $p ∧ q$ est impossible ?",
      options: [
        { t: "Abandonner l'agglomération $O p ∧ O q → O(p ∧ q)$.", juste: true, pourquoi: "Sans elle, $O p ∧ O q$ n'entraîne plus $O(p ∧ q)$, donc pas $O ⊥$ : D reste vrai. Il faut une logique non normale." },
        { t: "Garder K et D tels quels.", pourquoi: "Alors le conflit est inconsistant en KD." },
        { t: "Abandonner D seulement.", pourquoi: "On admet alors $O ⊥$ : D n'est plus conservé." },
        { t: "Ajouter T.", pourquoi: "T n'a pas de rapport avec les conflits et rend les obligations toujours remplies." },
      ],
    },
    {
      id: "p30",
      niveau: 4,
      notions: ["source", "chisholm"],
      type: "qcm",
      question: "Dans le raisonnement qui rend Chisholm inconsistant en KD, quels sont les deux détachements utilisés ?",
      options: [
        { t: "Un détachement factuel ($¬g → O ¬t$ et $¬g$ donnent $O ¬t$) et un détachement déontique ($O g$ et $O(g → t)$ donnent $O t$).", juste: true, pourquoi: "Les deux obligations $O ¬t$ et $O t$ sont incompatibles avec D." },
        { t: "Deux détachements factuels.", pourquoi: "Un seul des deux est factuel (celui qui utilise le fait $¬g$)." },
        { t: "Deux détachements déontiques.", pourquoi: "Un seul des deux est déontique." },
        { t: "Aucun détachement : l'inconsistance est immédiate.", pourquoi: "Il faut les deux détachements pour obtenir $O t$ et $O ¬t$." },
      ],
    },
    {
      id: "dp4",
      niveau: 4,
      notions: ["weil-conflit"],
      type: "vraifaux",
      affirmation: "On peut garder les deux devoirs $O s_a$ et $O s_b$ en renonçant à l'agglomération.",
      juste: true,
      pourquoi: "C'est l'une des deux issues : l'autre garde l'agglomération et nie qu'un des devoirs subsiste tout bien considéré.",
    },
    {
      id: "p31",
      niveau: 5,
      notions: ["chisholm", "source"],
      type: "valide-modal",
      formule: "⊥",
      systeme: "KD",
      premisses: ["O g", "O(g → t)", "O(¬g → ¬t)"],
      consigne: "(1), (2a) et (3b) : cet ensemble est-il inconsistant en KD ? Sinon, construis un modèle sériel (dont les alternatives idéales vérifient $g ∧ t$).",
    },
    {
      id: "p32",
      niveau: 5,
      notions: ["forrester", "conflits"],
      type: "construire-kripke",
      vraies: ["m", "O ¬m", "m → O g"],
      fausses: [],
      systeme: "KD",
      consigne: "Forrester sans la prémisse « tuer doucement, c'est tuer » : construis un modèle sériel où Smith tue, ne doit pas tuer, et doit tuer doucement s'il tue. Ces trois formules sont consistantes : l'inconsistance vient de la prémisse qui lie $g$ à $m$.",
    },
    {
      id: "p33",
      niveau: 5,
      notions: ["librechoix", "source"],
      type: "construire-kripke",
      vraies: ["P(a ∨ b)", "P a", "¬P b"],
      fausses: [],
      systeme: "KD",
      consigne: "Construis un modèle sériel où $P(a ∨ b)$ est vraie, $P a$ vraie et $P b$ fausse : la permission d'une disjonction n'est pas un libre choix.",
    },
  ],
};
