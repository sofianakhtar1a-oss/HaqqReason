import type { Chapitre } from "../types";

export const logique: Chapitre = {
  id: "logique",
  titre: "Vérifacteurs et logique",
  resume:
    "Van Fraassen et l'implication tautologique, FDE vue par les vérifacteurs, le contenu analytique d'Angell et de Fine, la conséquence pertinente, l'argument de la fronde contre les faits, le sujet d'une phrase.",
  notions: [
    { id: "vf", nom: "Van Fraassen (1969) : faits, vérification et falsification" },
    { id: "tauto", nom: "L'implication tautologique caractérisée par les faits" },
    { id: "fde-etats", nom: "FDE comme conséquence inexacte (théorème)" },
    { id: "valeurs-etats", nom: "Les quatre valeurs comme couples de vérification et de falsification inexactes" },
    { id: "principes", nom: "Les principes des vérifacteurs vus du côté de la logique" },
    { id: "restall", nom: "Restall (1996) : le principe d'implication et l'effondrement classique" },
    { id: "pertinence", nom: "Conséquence pertinente et partage des littéraux" },
    { id: "ac", nom: "Parry, Angell et le système AC d'analytic containment" },
    { id: "contenu", nom: "Le contenu angellien de Fine : modèles clos, disjonction inclusive, clôture convexe" },
    { id: "contenir", nom: "« A contient B » : définition et exemples" },
    { id: "fronde", nom: "L'argument de la fronde (Church, Gödel, Davidson)" },
    { id: "reponses", nom: "Les réponses à la fronde" },
    { id: "sujet", nom: "Le sujet d'une phrase (Lewis, Yablo, Fine)" },
    { id: "questions", nom: "Vérifacteurs et sémantique des questions" },
    { id: "imperatifs", nom: "Vérifacteurs et sémantique des impératifs" },
  ],
  sections: [
    {
      id: "van-fraassen",
      titre: "Van Fraassen et l'implication tautologique",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « La sémantique exacte des vérifacteurs » a construit la sémantique exacte. Celui-ci dit ce qu'elle apporte à la **logique** : elle donne une réponse à une vieille question de la logique de la pertinence (qu'est-ce qu'une implication « pertinente » ?) et elle sert de cadre à des débats voisins (le sujet d'une phrase, l'analytique, l'existence des faits). On commence par son ancêtre.",
        },
        {
          b: "histoire",
          titre: "Bas van Fraassen, 1969",
          t: [
            "Dans « Facts and Tautological Entailments » (*The Journal of Philosophy*, 66, 1969), Bas van Fraassen cherche une **sémantique de la logique de la pertinence du premier degré**, que Anderson et Belnap avaient présentée en 1962 (« Tautological Entailments », *Philosophical Studies*) comme la logique des « implications tautologiques ». Sa réponse est ontologique : une phrase n'est pas seulement vraie ou fausse, elle est **vérifiée** ou **falsifiée** par des **faits**, et deux relations distinctes, vérifier et falsifier, se calculent par récurrence sur la phrase.",
            "Dans cette sémantique, un fait peut vérifier une conjonction quand il vérifie les deux conjoints, vérifier une disjonction quand il vérifie l'un des disjoints, et falsifier une négation quand il vérifie la phrase niée. La conséquence se définit par la transmission de la vérification d'une phrase à l'autre. Van Fraassen montre que l'implication tautologique d'Anderson et Belnap est caractérisée ainsi (dans la reconstruction qu'en donne ce chapitre). La sémantique exacte de Fine reprend cette idée en distinguant la vérification *exacte* (qui sert à tout) de la vérification *inexacte* (qui contient de quoi servir) : celle de van Fraassen est du second type, ce que la section suivante démontre à sa manière.",
          ],
        },
        {
          b: "rem",
          titre: "une reconstruction, non un résumé",
          t: "Les définitions de l'article de 1969 sont formulées dans son propre appareil (algèbre de faits, relations de vérification et de falsification de sa structure de modèle). Ce chapitre ne les recopie pas : il en donne la **version moderne** que fournissent les états de Fine, dont l'article est le modèle historique. Le contenu logique, lui, est celui de van Fraassen : la conséquence qui transmet la vérification (et, dualement, la falsification) est l'implication tautologique.",
        },
      ],
    },
    {
      id: "fde",
      titre: "FDE vue par les vérifacteurs",
      blocs: [
        {
          b: "p",
          t: "La logique FDE (la conséquence de premier degré, avec les quatre valeurs de Belnap et Dunn) est présentée, avec son critère des littéraux partagés (un **littéral** est une lettre de phrase ou sa négation : $p$, $¬p$), dans le chapitre « Les quatre valeurs de Belnap et Dunn » de la logique « Logiques paraconsistantes ». Ce qu'on ajoute ici est une **lecture ontologique** : les quatre valeurs sont les quatre façons dont un **état** peut se rapporter à une phrase.",
        },
        {
          b: "def",
          titre: "les quatre valeurs comme couples d'états",
          t: "Dans un modèle de la sémantique exacte, fixons un état $s$. Il associe à chaque phrase $φ$ un couple de booléens : (« $s$ vérifie inexactement $φ$ », « $s$ falsifie inexactement $φ$ »). Les quatre couples sont les quatre valeurs : V = (oui, non), F = (non, oui), B = (oui, oui), N = (non, non). Un état peut donc **vérifier et falsifier** une même phrase (c'est B : un état impossible, comme *ac* dans le chapitre précédent, vérifie inexactement $p$ et la falsifie inexactement), ou ne rien en faire (c'est N : l'état ne contient ni de quoi la rendre vraie, ni de quoi la rendre fausse).",
        },
        {
          b: "thm",
          nom: "FDE est la conséquence inexacte",
          t: "Pour des formules $φ$ et $ψ$ construites avec ¬, ∧, ∨ : $φ ⊨ ψ$ est valide dans FDE si et seulement si $φ$ entraîne inexactement $ψ$, c'est-à-dire si, dans tout modèle, tout état qui vérifie inexactement $φ$ vérifie inexactement $ψ$ (même énoncé pour plusieurs prémisses : un état qui vérifie inexactement toutes les prémisses vérifie inexactement la conclusion).",
          preuve: [
            "Soit un modèle et un état $s$. Définissons la valuation à quatre valeurs *v_s* : *v_s(p)* est le couple (« $s$ vérifie inexactement $p$ », « $s$ falsifie inexactement $p$ »). Par récurrence, d'après les clauses inexactes du chapitre précédent, le couple de $φ$ sous *v_s* est (« $s$ vérifie inexactement $φ$ », « $s$ falsifie inexactement $φ$ ») : la négation échange les coordonnées, la conjonction est dite vraie quand les deux conjoints le sont et dite fausse quand l'un l'est, la disjonction est dite vraie quand l'un l'est et dite fausse quand les deux le sont. Ce sont exactement les tables de FDE.",
            "Si $φ ⊨ ψ$ dans FDE et si $s$ vérifie inexactement $φ$, alors *v_s* désigne $φ$, donc désigne $ψ$ : $s$ vérifie inexactement $ψ$. Donc $φ$ entraîne inexactement $ψ$.",
            "Réciproquement, supposons $φ ⊨ ψ$ invalide dans FDE : une valuation *v* à quatre valeurs désigne $φ$ et non $ψ$. Construisons un modèle à **un seul état** $s$ avec, pour chaque atome, *s ∈ V(p)* si et seulement si *v(p)* est dit vrai, et *s ∈ F(p)* si et seulement si *v(p)* est dit faux. Comme dans la preuve de la hiérarchie des conséquences (chapitre précédent), le couple de chaque formule dans ce modèle est celui que lui donne *v*. L'état $s$ vérifie inexactement $φ$ et pas $ψ$ : $φ$ n'entraîne pas inexactement $ψ$.",
          ],
        },
        {
          b: "p",
          t: "Ce théorème fait comprendre pourquoi FDE n'a ni explosion ni tiers exclu : il y a des états impossibles qui vérifient $p ∧ ¬p$ sans rien contenir qui vérifie $q$, et des états qui ne contiennent aucun vérifacteur de $q ∨ ¬q$. Il donne aussi la **raison ontologique** du critère des littéraux : un vérifacteur de $φ$ (une conjonction de littéraux, en forme disjonctive) ne peut contenir un vérifacteur d'une disjonction de littéraux que par un littéral commun.",
        },
        {
          b: "thm",
          nom: "la conséquence pertinente de premier degré partage une variable",
          t: "Si $φ ⊨ ψ$ est valide dans FDE, alors $φ$ et $ψ$ ont au moins une variable en commun. FDE ne démontre donc ni $p ∧ ¬p ⊨ q ∨ ¬q$, ni $p ⊨ q ∨ ¬q$.",
          preuve: "Résultat connu de FDE ; la preuve (valuation qui donne B aux variables de $φ$ et N à celles de $ψ$) et le critère exact des littéraux partagés sont dans les chapitres « Les quatre valeurs de Belnap et Dunn » (logique paraconsistante) et « Le partage des variables » (logique de la pertinence).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Valides dans FDE", t: "$p ∧ q ⊨ p$ ; $p ⊨ p ∨ q$ ; $¬(p ∧ q) ⊨ ¬p ∨ ¬q$ ; $p ∧ (q ∨ r) ⊨ (p ∧ q) ∨ (p ∧ r)$ ; $p, q ⊨ p ∧ q$ ; $p ∧ ¬p ⊨ p$." },
            { titre: "Invalides dans FDE", t: "$p ∧ ¬p ⊨ q$ ; $p ⊨ q ∨ ¬q$ ; $p ∨ q, ¬p ⊨ q$ ; $p ⊨ p ∧ (q ∨ ¬q)$ ; $p ∧ ¬p ⊨ q ∨ ¬q$." },
          ],
        },
        {
          b: "p",
          t: "Voici la table de FDE pour une inférence où la lecture ontologique se voit : $p ∧ ¬p ⊨ q ∨ ¬q$ échoue avec $p$ = B et $q$ = N. La valeur B de $p$ signifie « un état la vérifie et la falsifie » (un état impossible comme *ac*), la valeur N de $q$ « l'état ne dit rien de $q$ ».",
        },
        {
          b: "table-n",
          matrice: "FDE",
          f: ["p ∧ ¬p", "q ∨ ¬q"],
          legende: "Sur la ligne p = B, q = N : la prémisse a la valeur B (désignée) et la conclusion la valeur N (non désignée).",
        },
      ],
    },
    {
      id: "principes",
      titre: "Conséquence pertinente et principe d'implication",
      blocs: [
        {
          b: "p",
          t: "Les principes qui gouvernent les vérifacteurs (maximalisme, nécessitation, implication, conjonction, disjonction) sont présentés dans le chapitre « Les principes des vérifacteurs ». On n'en retient que trois, pour étudier ce qu'ils exigent **de la logique**. On note $s ⊩ φ$ la relation « $s$ rend vraie $φ$ » (sans préciser de quelle sorte de vérification il s'agit), et on appelle « vérité » ce qui est le cas.",
        },
        {
          b: "liste",
          items: [
            "**Implication** : si $s ⊩ φ$ et si $φ$ entraîne $ψ$, alors $s ⊩ ψ$.",
            "**Disjonction** : si $s ⊩ φ ∨ ψ$, alors $s ⊩ φ$ ou $s ⊩ ψ$.",
            "**Factivité** : si $s ⊩ φ$, alors $φ$ est vraie.",
          ],
          num: true,
        },
        {
          b: "histoire",
          titre: "Greg Restall, 1996",
          t: "Greg Restall, « Truthmakers, Entailment and Necessity » (*Australasian Journal of Philosophy*, 74, 1996), établit un résultat d'effondrement exposé dans « Les principes des vérifacteurs » ; une réponse naturelle, du côté de la logique, est de prendre un entraînement **pertinent**, comme l'implication tautologique.",
        },
        {
          b: "thm",
          nom: "l'effondrement (Restall)",
          t: "Si « entraîne » est la conséquence classique, les trois principes entraînent que tout vérifacteur d'une vérité est un vérifacteur de **toute** vérité.",
          preuve: [
            "Rappel de la preuve (détaillée dans « Les principes des vérifacteurs ») : de $s ⊩ φ$ on tire $s ⊩ ψ ∨ ¬ψ$ par implication classique, puis $s ⊩ ψ$ ou $s ⊩ ¬ψ$ par disjonction ; la factivité écarte $s ⊩ ¬ψ$ quand $ψ$ est vraie.",
          ],
        },
        {
          b: "p",
          t: "La théorie fine de ce qui rend vrai est alors ruinée (c'est le « Grand Fait » de la fronde, voir plus loin). Que faire ? On peut rejeter la disjonction (voir « Débats et critiques »), rejeter l'implication, ou **changer de conséquence**. La dernière voie est la plus naturelle du côté de la logique.",
        },
        {
          b: "thm",
          nom: "les principes sont cohérents avec la conséquence pertinente",
          t: "Attention à l'ambiguïté de ⊩ : dans le chapitre précédent, ⊩ est la vérification exacte ; ici, il est tantôt générique (les principes), tantôt inexact. Si $s ⊩ φ$ veut dire « l'état $s$ vérifie inexactement $φ$ », et si « entraîne » est la conséquence de FDE, alors l'implication et la disjonction valent dans tout modèle, ainsi que la conjonction ($s ⊩ φ ∧ ψ$ si et seulement si $s ⊩ φ$ et $s ⊩ ψ$) ; et si les états qui rendent vrai sont les parties de l'état actuel, la factivité vaut aussi.",
          preuve: "L'implication est le théorème précédent : FDE est la conséquence qui transmet la vérification inexacte. La disjonction et la conjonction sont les clauses inexactes (chapitre précédent). Pour la factivité : si $s$ est une partie de l'état actuel $w$ et vérifie inexactement $φ$, alors $w$, qui contient $s$, vérifie inexactement $φ$ : on dit que $φ$ est vraie quand l'état actuel la vérifie inexactement. L'argument de l'effondrement s'arrête, car $φ ⊨ ψ ∨ ¬ψ$ n'est pas valide dans FDE.",
        },
        {
          b: "piege",
          titre: "ne pas conclure trop vite",
          t: "Le résultat de Restall ne démontre pas que *toute* théorie des vérifacteurs doit être pertinente. Il montre qu'une théorie qui garde **ensemble** l'implication classique, la disjonction et la factivité s'effondre. On peut sortir de l'impasse en abandonnant l'un des trois principes, en affaiblissant la conséquence (pertinence), ou en distinguant vérification exacte et inexacte, comme le fait Fine : la conséquence exacte ne transmet pas la vérification *inexacte* de la même manière (chapitre « La sémantique exacte des vérifacteurs »).",
        },
        {
          b: "retenir",
          t: [
            "FDE = conséquence inexacte : elle transmet la vérification inexacte d'un état d'une phrase à l'autre ; les quatre valeurs sont les couples (vérifié inexactement, falsifié inexactement).",
            "Une conséquence de FDE a toujours une variable commune entre prémisse et conclusion ; $p ∧ ¬p ⊨ q ∨ ¬q$ et $p ⊨ q ∨ ¬q$ échouent.",
            "Restall : implication classique + disjonction + factivité ⇒ tout vérifacteur d'une vérité rend vraie toute vérité ; avec la conséquence de FDE, plus d'effondrement.",
          ],
        },
      ],
    },
    {
      id: "analytique",
      titre: "Le contenu analytique : Parry, Angell, Fine",
      blocs: [
        {
          b: "p",
          t: "FDE, qui est la conséquence inexacte, valide l'absorption : $p ∨ (p ∧ q)$ et $p$ s'entraînent mutuellement. Or le contenu de $p ∨ (p ∧ q)$ semble déborder celui de $p$ : elle parle aussi de $q$. Comment une logique peut-elle respecter cette différence ?",
        },
        {
          b: "histoire",
          titre: "implication analytique, Parry puis Angell",
          t: [
            "William Parry (1933) propose une **implication analytique** : $φ$ implique analytiquement $ψ$ quand $φ$ entraîne $ψ$ classiquement **et** que $ψ$ n'a pas de variable qui ne soit pas dans $φ$. Elle écarte $p ⊨ p ∨ q$ (la variable $q$ est nouvelle) : on n'obtient pas dans la conclusion de matière absente de la prémisse.",
            "Richard Angell (à partir des années 1970, notamment 1989) élabore une logique de la **conséquence analytique** (*analytic containment*), appelée AC, qui retient de la logique de FDE les équivalences de commutativité, d'associativité, de distribution et de De Morgan, mais **rejette l'absorption** et l'addition.",
            "Kit Fine (« Angellic Content », *Journal of Philosophical Logic*, 2016) en donne une sémantique par vérifacteurs et falsifacteurs, après les sémantiques de Correia (« Semantics for Analytic Containment », *Studia Logica*, 2004).",
          ],
        },
        {
          b: "def",
          titre: "contenu angellien (Fine)",
          t: [
            "On travaille dans des **modèles clos** (les ensembles de vérifacteurs et de falsifacteurs de chaque atome sont non vides et clos par fusion), avec la sémantique **inclusive** du chapitre précédent. Le **contenu angellien** de $φ$ est le couple formé de la **clôture convexe** de *V(φ)* et de celle de *F(φ)*.",
            "Deux formules sont **analytiquement équivalentes** (équivalentes dans AC) quand elles ont le même contenu angellien dans tout modèle clos. $φ$ **contient analytiquement** $ψ$ quand $φ$ est analytiquement équivalente à $φ ∧ ψ$.",
          ],
        },
        {
          b: "thm",
          nom: "Fine (2016) : correction et complétude",
          t: "Le système AC d'Angell démontre l'équivalence de deux formules exactement quand elles ont le même contenu angellien dans tous les modèles clos.",
          preuve: "Résultat de l'article de Fine (2016), non démontré ici : sa preuve de complétude dépasse ce cours. La correction pour les lois principales se vérifie à la main : on le fait pour la distribution dans le théorème suivant.",
        },
        {
          b: "thm",
          nom: "la distribution est analytique ; l'absorption ne l'est pas",
          t: "Dans tout modèle clos avec la sémantique inclusive, $φ ∧ (ψ ∨ χ)$ et $(φ ∧ ψ) ∨ (φ ∧ χ)$ ont le même contenu angellien. En revanche, $p$ et $p ∨ (p ∧ q)$ n'ont pas le même contenu angellien.",
          preuve: [
            "Écrivons $A$, $B$, $C$ pour *V(φ)*, *V(ψ)*, *V(χ)* et $A'$, $B'$, $C'$ pour les falsifacteurs ; ⊔ désigne la fusion d'ensembles. Vérifacteurs : *V(φ ∧ (ψ ∨ χ)) = A ⊔ (B ∪ C ∪ (B ⊔ C)) = (A ⊔ B) ∪ (A ⊔ C) ∪ (A ⊔ B ⊔ C)*. Pour l'autre côté : *V((φ ∧ ψ) ∨ (φ ∧ χ)) = (A ⊔ B) ∪ (A ⊔ C) ∪ ((A ⊔ B) ⊔ (A ⊔ C))*, et *A ⊔ A = A* (clôture) donne le dernier terme *A ⊔ B ⊔ C* : les deux ensembles sont égaux.",
            "Falsifacteurs : le premier côté donne *A' ∪ (B' ⊔ C') ∪ (A' ⊔ B' ⊔ C')*, le second *A' ∪ (A' ⊔ B') ∪ (A' ⊔ C') ∪ (B' ⊔ C') ∪ (A' ⊔ B' ⊔ C')*. L'inclusion du premier dans le second est claire. Les éléments en plus, de la forme *a ⊔ b* ou *a ⊔ c* avec *a ∈ A'*, sont **entre** un élément de $A'$ (en dessous) et un élément de *A' ⊔ B' ⊔ C'* (au-dessus : *a ⊔ b ⊔ c* pour un *c ∈ C'*, ensemble non vide). Les clôtures convexes sont donc égales.",
            "Pour l'absorption : dans un modèle clos où *V(p)* = {*a*} et *V(q)* = {*b*}, *V(p ∨ (p ∧ q))* contient *ab* (fusion de *a* et de *b*) que *V(p)* n'a pas ; et *ab* n'est pas entre deux éléments de {*a*} : la clôture convexe de {*a*} est {*a*}. Les contenus diffèrent.",
          ],
        },
        {
          b: "ex",
          titre: "« contient » en action",
          t: [
            "$p ∧ q$ contient $p$ : $(p ∧ q) ∧ p$ a le même contenu que $p ∧ q$.",
            "$p$ contient $p ∧ p$ et réciproquement ; $p ∧ (p ∨ q)$ contient $p$ ; $p ∨ (p ∧ q)$ contient $p$.",
            "$p$ ne contient pas $p ∨ q$ : la disjonction apporte $q$, matière nouvelle (c'est la différence avec FDE, où $p ⊨ p ∨ q$ est valide). $p$ ne contient pas non plus $p ∧ (p ∨ q)$ : l'état *ab* apparaît parmi les vérifacteurs du second et pas du premier.",
            "$p ∧ ¬p$ contient $p$, mais $p ∧ ¬p$ ne contient pas $q$.",
          ],
        },
        {
          b: "thm",
          nom: "contenir est plus exigeant que FDE",
          t: "Si $φ$ contient analytiquement $ψ$, alors $φ ⊨ ψ$ est valide dans FDE. La réciproque est fausse : $p ⊨ p ∧ (p ∨ ¬p)$ est valide dans FDE (et les variables sont les mêmes), et pourtant $p$ ne contient pas $p ∧ (p ∨ ¬p)$.",
          preuve: [
            "Si $φ$ a le même contenu angellien que $φ ∧ ψ$, alors *V(φ)* est inclus dans la clôture convexe de *V(φ ∧ ψ)*. Tout vérifacteur de $φ ∧ ψ$ est une fusion *t ⊔ u* avec *u ∈ V(ψ)*, donc contient un vérifacteur de $ψ$ ; un état situé entre deux tels états contient aussi le plus bas d'entre eux, donc un vérifacteur de $ψ$. Ainsi tout vérifacteur de $φ$ contient un vérifacteur de $ψ$ : $φ$ entraîne inexactement $ψ$, c'est-à-dire $φ ⊨ ψ$ dans FDE.",
            "Contre-exemple : soit $χ$ la formule $p ∧ (p ∨ ¬p)$. Dans un modèle clos avec *V(p)* = {*a*} et *F(p)* = {*c*}, *V(p ∨ ¬p)* contient *a* et *c*, donc *V(χ)* contient *a ⊔ c = ac*. Alors *V(p ∧ χ)* contient *a ⊔ ac = ac*, qui n'est pas dans la clôture convexe de *V(p)* = {*a*}. Donc $p$ n'a pas le même contenu que $p ∧ χ$ : $p$ ne contient pas $χ$. Pourtant $p ⊨ χ$ dans FDE (chaque disjoint de $p$ partage un littéral avec chaque conjoint de $p ∧ (p ∨ ¬p)$, en forme normale conjonctive).",
          ],
        },
        {
          b: "rem",
          titre: "où AC se place",
          t: "On a donc quatre niveaux de finesse du contenu, du plus grossier au plus fin. La **classique** : le contenu est l'ensemble des mondes. **FDE** : le contenu est ce que voit la vérification inexacte ; l'absorption y est valide. **AC** : le contenu angellien (clôture convexe des vérifacteurs et des falsifacteurs) ; l'absorption y est refusée, la distribution acceptée. La **conséquence exacte** : le couple exact lui-même, le plus fin, où la distribution de ∧ sur ∨ échoue même pour les falsifacteurs. Le choix se justifie par ce qu'on veut distinguer : AC convient quand on veut respecter « est à propos de » et « contient » tout en gardant la distribution.",
        },
      ],
    },
    {
      id: "fronde",
      titre: "L'argument de la fronde contre les faits",
      blocs: [
        {
          b: "p",
          t: "Les vérifacteurs sont souvent des **faits**. L'argument de la **fronde** (*slingshot*, ainsi nommé parce qu'il abat un géant avec peu) prétend montrer qu'il n'y a pas de faits distincts : si les phrases vraies désignent des faits, alors toutes les phrases vraies désignent le même fait, le « Grand Fait ». Il est dû à Alonzo Church (compte rendu de Carnap, *Journal of Symbolic Logic*, 1943), repris par Kurt Gödel (« Russell's Mathematical Logic », 1944) et par Donald Davidson (« True to the Facts », *The Journal of Philosophy*, 1969).",
        },
        {
          b: "def",
          titre: "les deux hypothèses",
          t: [
            "**(A) Équivalence logique.** Deux phrases logiquement équivalentes désignent la même chose.",
            "**(B) Substitution.** Dans une phrase, remplacer un terme singulier (en particulier une description définie) par un terme qui a la même référence ne change pas ce que la phrase désigne.",
          ],
        },
        {
          b: "p",
          t: "Soient $φ$ et $ψ$ deux phrases **vraies** et *a* un objet quelconque. On note *ιx(x = a ∧ φ)* « l'unique $x$ identique à *a* tel que $φ$ » (une description définie).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "$φ$ est logiquement équivalente à la phrase *ιx(x = a ∧ φ) = ιx(x = a)*. Par (A), elles désignent la même chose.",
            "De même $ψ$ est logiquement équivalente à *ιx(x = a ∧ ψ) = ιx(x = a)*. Par (A), elles désignent la même chose.",
            "Comme $φ$ et $ψ$ sont vraies, les deux descriptions *ιx(x = a ∧ φ)* et *ιx(x = a ∧ ψ)* ont pour référence *a* : elles **ont la même référence**.",
            "Les deux phrases *ιx(x = a ∧ φ) = ιx(x = a)* et *ιx(x = a ∧ ψ) = ιx(x = a)* ne diffèrent que par ces deux descriptions : par (B), elles désignent la même chose.",
            "Par transitivité, $φ$ et $ψ$ désignent la même chose. Comme $φ$ et $ψ$ étaient deux vérités quelconques, toutes les phrases vraies désignent la même chose : un seul fait.",
          ],
        },
        {
          b: "p",
          t: "La conclusion est de portée générale : on le répète pour les phrases fausses. Si les faits sont ce que désignent les phrases vraies, il n'y a donc qu'un fait, ce qui ôte tout intérêt à la théorie de la correspondance (c'est la conclusion de Davidson).",
        },
        {
          b: "h",
          t: "Les réponses",
        },
        {
          b: "cartes",
          items: [
            { titre: "Rejeter (B), avec Russell", t: "Gödel y voit un argument en faveur de la théorie russellienne des descriptions : les descriptions ne sont pas des termes singuliers, ce sont des symboles incomplets, dont la portée compte. Une phrase où figure une description ne se laisse alors pas traiter par substitution simple de coréférents : (B) n'est pas valable pour elles." },
            { titre: "Rejeter (A), avec Barwise et Perry", t: "Jon Barwise et John Perry (« Semantic Innocence and Uncompromising Situations », *Midwest Studies in Philosophy*, 1981) soutiennent que les phrases désignent des **situations** partielles, et que deux phrases logiquement équivalentes peuvent désigner des situations différentes : (A) tombe." },
            { titre: "Dire que la preuve prouve peu, avec Neale", t: "Stephen Neale (« The Philosophical Significance of Gödel's Slingshot », *Mind*, 1995, puis *Facing Facts*, 2001) analyse en détail les versions de l'argument et fait voir que tout le débat porte sur ses prémisses, comme (A) et (B), qui ne s'imposent pas à qui conçoit les faits autrement." },
            { titre: "La réponse des vérifacteurs", t: "La relation « rendre vrai » n'est pas la **désignation**, et n'est pas close par équivalence logique : la sémantique exacte la traite de façon **hyperintensionnelle**. Les phrases $φ$ et « *ιx(x = a ∧ φ) = ιx(x = a)* » peuvent avoir des vérifacteurs différents : la seconde parle de *a*, ce que ne fait pas nécessairement la première. Le pas (1) de la fronde, qui est une simple équivalence logique, ne suffit pas à identifier leurs vérifacteurs." },
          ],
        },
        {
          b: "piege",
          titre: "la fronde menace-t-elle le vérifacteur ?",
          t: "L'argument vise l'idée que **les faits sont les désignés des phrases vraies** : un fait pour chaque vérité, identifié par la phrase. Il ne vise pas directement les vérifacteurs. Il les menace pourtant dans la mesure où l'on admet que ce qui rend vrai est **clos par équivalence logique** : on retrouve alors (A). C'est une raison, indépendante de Restall, de ne pas fermer le rendre-vrai sous la conséquence classique.",
        },
        {
          b: "retenir",
          t: [
            "La fronde : (A) équivalence logique et (B) substitution de coréférents donnent « toutes les vérités désignent le même fait ».",
            "Réponses : rejeter (B) (Russell, Gödel), rejeter (A) (Barwise et Perry), ou changer de relation : rendre vrai n'est pas désigner.",
          ],
        },
      ],
    },
    {
      id: "sujet",
      titre: "Le sujet d'une phrase et l'à-propos",
      blocs: [
        {
          b: "p",
          t: "De quoi parle une phrase ? La question de l'**à-propos** (*aboutness*) n'est pas celle de sa vérité, mais celle de la matière dont elle traite. Pour David Lewis (« Statements Partly about Observation », *Philosophical Papers*, 1988), le **sujet** d'une phrase est une **partition** de l'espace des mondes en classes (les mondes qui s'accordent sur le sujet) ; une phrase est entièrement à propos d'un sujet quand sa vérité ne dépend que de la classe où se trouve le monde. Dans cette approche, deux phrases vraies dans les mêmes mondes ont forcément le même sujet.",
        },
        {
          b: "p",
          t: "Stephen Yablo (*Aboutness*, Princeton University Press, 2014) soutient que c'est trop grossier, et que le sujet d'une phrase doit se lire dans ses **vérifacteurs et ses falsifacteurs** : une phrase est à propos de ce qui entre dans ce qui la rend vraie ou fausse. Kit Fine développe cette idée, dans le même esprit, dans la seconde partie de « A Theory of Truthmaker Content » (2017).",
        },
        {
          b: "def",
          titre: "sujet d'une phrase (version des états)",
          t: "Le **sujet** de $φ$ est l'ensemble des états qui sont **parties d'un vérifacteur exact ou d'un falsifacteur exact** de $φ$, c'est-à-dire des états qui la vérifient lâchement ou la falsifient lâchement (voir le chapitre précédent). Une phrase est **à propos** d'un état quand cet état est dans son sujet.",
        },
        {
          b: "ex",
          titre: "des sujets dans le modèle W du chapitre précédent",
          t: [
            "*V(p) = {a}* et *F(p) = {c}* : le sujet de $p$ est {*a*, *c*}, 2 états. Celui de $¬p$ est le même : nier une phrase ne change pas ce dont elle parle.",
            "*V(p ∨ (p ∧ q)) = {a, ab}* et *F = {c, cd}* : le sujet est {*a*, *b*, *ab*, *c*, *d*, *cd*}, 6 états. Il contient *b* et *d*, qui sont pertinents pour $q$ : la phrase parle aussi de $q$ ; la lecture de Lewis ne le voit pas, puisque $p$ et $p ∨ (p ∧ q)$ sont vraies dans les mêmes mondes.",
            "*V(p ∧ q) = {ab}* et *F = {c, d}* : le sujet est {*a*, *b*, *ab*, *c*, *d*}, 5 états.",
          ],
        },
        {
          b: "p",
          t: "On y lit aussi une notion de **partie de contenu** : Yablo dit que $ψ$ est une partie de $φ$ quand $φ$ implique $ψ$ et que $ψ$ ne parle de rien dont $φ$ ne parle pas. Elle est voisine de la relation « contient analytiquement » (section « Le contenu analytique : Parry, Angell, Fine »). L'à-propos, l'analytique et la sémantique exacte sont donc trois facettes d'une même idée.",
        },
        {
          b: "rem",
          titre: "à ne pas confondre",
          t: "Le **sujet** d'une phrase n'est pas son **référent** (ce que désignent ses termes), ni son **thème** au sens grammatical (ce dont on parle dans la conversation). Il s'agit de ce qui entre, comme part, dans ce qui la rend vraie ou fausse.",
        },
      ],
    },
    {
      id: "questions",
      titre: "Questions et impératifs (aperçu prudent)",
      blocs: [
        {
          b: "p",
          t: "Cette section esquisse deux extensions. Elles sont plus récentes et moins établies que le reste du chapitre : on indique des pistes, non des résultats consolidés.",
        },
        {
          b: "h",
          t: "Les questions",
        },
        {
          b: "p",
          t: "Dans la tradition de Hamblin et de Karttunen, le sens d'une question est l'ensemble de ses **réponses possibles**. En sémantique exacte, une réponse à « $φ$ ? » est un état qui vérifie exactement $φ$ ou qui la falsifie exactement : une réponse « oui » ou une réponse « non » qui ne dit **que** ce qu'il faut. Une question est alors naturellement reliée au sujet : le sujet d'une phrase est ce que les réponses à la question correspondante mettent en jeu. Plusieurs travaux (dont ceux de Yablo et de Fine) exploitent ce rapprochement ; il n'y a pas de théorie standard.",
        },
        {
          b: "h",
          t: "Les impératifs",
        },
        {
          b: "p",
          t: "Pour un impératif « Fais $φ$ ! », la sémantique exacte offre une distinction **bilatérale** naturelle : les **états d'obéissance** sont les vérifacteurs de $φ$, les **états de désobéissance** en sont les falsifacteurs. Kit Fine (« Compliance and Command I et II », *The Review of Symbolic Logic*, 2018) développe cette idée ; Anglberger, Faroldi et Korbmacher en tirent une sémantique de la permission et de l'obligation (2016). L'enjeu est de distinguer finement ce qui satisfait un ordre et ce qui le viole, et de rouvrir à cette lumière des paradoxes comme celui de Ross (voir le chapitre « Les paradoxes déontiques » de la logique « Logique déontique »), sans que cette réouverture soit tranchée.",
        },
        {
          b: "piege",
          titre: "des pistes, non des théorèmes",
          t: "Aucune de ces deux extensions n'est un résultat comparable aux théorèmes de van Fraassen, de Restall ou de Fine sur le contenu angellien. Retiens l'idée directrice (**les réponses et les obéissances sont des états**) sans lui prêter la rigueur des sections précédentes.",
        },
        {
          b: "retenir",
          t: [
            "Sujet d'une phrase : les états qui sont parties de ses vérifacteurs et de ses falsifacteurs ; Lewis (partitions de mondes) est plus grossier.",
            "Yablo : sa partie de contenu est voisine de « contient analytiquement ».",
            "Questions : leurs réponses exactes sont des vérifacteurs et des falsifacteurs ; impératifs : obéir = vérifier, désobéir = falsifier.",
          ],
        },
      ],
    },
  ],
  exercices: [
    { id: "y01", niveau: 1, notions: ["vf"], type: "qcm", question: "Qui a proposé en 1969, dans « Facts and Tautological Entailments », une sémantique où des faits vérifient et falsifient les phrases ?", options: [
      { t: "Bas van Fraassen", juste: true, pourquoi: "L'article est de lui, dans The Journal of Philosophy, 1969." },
      { t: "Greg Restall", pourquoi: "Restall date de 1996 et traite du principe d'implication." },
      { t: "Richard Angell", pourquoi: "Angell est le logicien de l'analytic containment." },
      { t: "Stephen Yablo", pourquoi: "Yablo est l'auteur d'Aboutness (2014)." },
    ] },
    { id: "y02", niveau: 1, notions: ["tauto", "vf"], type: "vraifaux", affirmation: "L'implication tautologique d'Anderson et Belnap est la conséquence de premier degré, celle de FDE.", juste: true, pourquoi: "Les implications tautologiques sont exactement celles que valide FDE (critère des littéraux partagés)." },
    { id: "y03", niveau: 1, notions: ["valeurs-etats"], type: "qcm", question: "Dans la lecture par les états, que signifie la valeur B d'une phrase pour un état s ?", options: [
      { t: "s la vérifie inexactement et la falsifie inexactement", juste: true, pourquoi: "B est le couple (oui, oui)." },
      { t: "s ne la vérifie ni ne la falsifie", pourquoi: "C'est N." },
      { t: "s la falsifie seulement", pourquoi: "C'est F." },
      { t: "s la vérifie exactement et rien d'autre", pourquoi: "B ne parle pas d'exactitude, et la vérification seule est V." },
    ] },
    { id: "y04", niveau: 1, notions: ["fde-etats"], type: "consequence-n", matrice: "FDE", premisses: ["p ∧ q"], conclusion: "p", consigne: "L'élimination de la conjonction est-elle valide dans FDE (donc inexactement) ?" },
    { id: "y05", niveau: 2, notions: ["fde-etats", "pertinence"], type: "consequence-n", matrice: "FDE", premisses: ["p ∧ ¬p"], conclusion: "q", consigne: "L'explosion est-elle valide dans FDE ?" },
    { id: "y06", niveau: 2, notions: ["valeurs-etats"], type: "valeur-n", matrice: "FDE", formule: "p ∧ ¬p", valuation: { p: "B" }, explication: "Un état qui vérifie et falsifie p vérifie p ∧ ¬p et la falsifie : valeur B." },
    { id: "y07", niveau: 2, notions: ["valeurs-etats"], type: "valeur-n", matrice: "FDE", formule: "q ∨ ¬q", valuation: { q: "N" }, explication: "Un état qui ne vérifie ni ne falsifie q ne vérifie ni ne falsifie q ∨ ¬q : valeur N." },
    { id: "y08", niveau: 2, notions: ["tauto", "fde-etats"], type: "consequence-n", matrice: "FDE", premisses: ["¬(p ∧ q)"], conclusion: "¬p ∨ ¬q", consigne: "Cette loi de De Morgan est-elle une implication tautologique ?" },
    { id: "y09", niveau: 2, notions: ["pertinence"], type: "consequence-n", matrice: "FDE", premisses: ["p"], conclusion: "q ∨ ¬q", consigne: "Une phrase quelconque entraîne-t-elle un tiers exclu dans FDE ?" },
    { id: "y10", niveau: 2, notions: ["principes"], type: "vraifaux", affirmation: "Le principe de factivité dit que si s rend vraie φ, alors φ est vraie.", juste: true, pourquoi: "Un vérifacteur ne peut rendre vrai que ce qui est le cas." },
    { id: "y11", niveau: 3, notions: ["restall"], type: "qcm", question: "Quel est le résultat de Restall (1996) ?", options: [
      { t: "Implication classique, disjonction et factivité font que tout vérifacteur d'une vérité rend vraie toute vérité.", juste: true, pourquoi: "On passe de φ à ψ ∨ ¬ψ, puis la disjonction et la factivité donnent ψ." },
      { t: "Les vérifacteurs n'existent pas.", pourquoi: "Le résultat ne dit pas qu'ils n'existent pas : il montre qu'un jeu de principes s'effondre avec la conséquence classique." },
      { t: "FDE est complète pour la logique classique.", pourquoi: "FDE est strictement plus faible que la logique classique." },
      { t: "L'absorption est valide pour la conséquence exacte.", pourquoi: "Elle échoue pour la conséquence exacte." },
    ] },
    { id: "y12", niveau: 3, notions: ["restall", "principes"], type: "vraifaux", affirmation: "Dans l'argument de Restall, l'étape clé utilise le fait que φ entraîne ψ ∨ ¬ψ, ce qui est invalide dans FDE.", juste: true, pourquoi: "p ⊨ q ∨ ¬q échoue dans FDE (p vaut B, q vaut N) : l'effondrement ne se produit pas avec cette conséquence." },
    { id: "y13", niveau: 3, notions: ["pertinence", "fde-etats"], type: "consequence-n", matrice: "FDE", premisses: ["p ∨ q", "¬p"], conclusion: "q", consigne: "Le syllogisme disjonctif est-il valide dans FDE ?" },
    { id: "y14", niveau: 3, notions: ["fde-etats"], type: "consequence-n", matrice: "FDE", premisses: ["p ∧ (q ∨ r)"], conclusion: "(p ∧ q) ∨ (p ∧ r)", consigne: "La distribution est-elle valide dans FDE ?" },
    { id: "y15", niveau: 3, notions: ["pertinence"], type: "vraifaux", affirmation: "Dans la sémantique inexacte, un état impossible qui vérifie p et falsifie p vérifie nécessairement q.", juste: false, pourquoi: "Rien n'oblige cet état à contenir un vérifacteur de q : c'est pourquoi l'explosion échoue." },
    { id: "y16", niveau: 3, notions: ["ac"], type: "qcm", question: "Quelle loi de FDE le système AC d'Angell rejette-t-il ?", options: [
      { t: "L'absorption", juste: true, pourquoi: "p et p ∨ (p ∧ q) n'ont pas le même contenu angellien." },
      { t: "La distribution de ∧ sur ∨", pourquoi: "AC la garde, comme le montre le théorème du chapitre." },
      { t: "Les lois de De Morgan", pourquoi: "AC les garde." },
      { t: "La double négation", pourquoi: "AC la garde." },
    ] },
    { id: "y17", niveau: 3, notions: ["contenu"], type: "vraifaux", affirmation: "Le contenu angellien de φ est le couple des clôtures convexes de ses vérifacteurs et de ses falsifacteurs, dans des modèles clos.", juste: true, pourquoi: "C'est la définition retenue (Fine, 2016)." },
    { id: "y18", niveau: 3, notions: ["contenir"], type: "vraifaux", affirmation: "p contient analytiquement p ∨ q.", juste: false, pourquoi: "La disjonction apporte q, matière absente de p : p n'est pas analytiquement équivalente à p ∧ (p ∨ q)." },
    { id: "y19", niveau: 3, notions: ["fronde"], type: "qcm", question: "Que conclut l'argument de la fronde ?", options: [
      { t: "Si les phrases vraies désignent des faits, elles désignent toutes le même fait.", juste: true, pourquoi: "C'est le « Grand Fait » : toutes les vérités auraient même désigné." },
      { t: "Il n'y a aucune phrase vraie.", pourquoi: "La conclusion est sur la désignation, pas sur la vérité." },
      { t: "Les faits sont des ensembles de mondes.", pourquoi: "Ce n'est pas ce que dit l'argument." },
      { t: "Toute phrase est vraie.", pourquoi: "L'argument identifie ce que désignent les vérités, il ne les rend pas toutes vraies." },
    ] },
    { id: "y20", niveau: 4, notions: ["fronde"], type: "vraifaux", affirmation: "L'argument de la fronde utilise comme prémisses l'équivalence logique (deux phrases équivalentes désignent la même chose) et la substitution de termes coréférents.", juste: true, pourquoi: "Ce sont les hypothèses (A) et (B) du cours." },
    { id: "y21", niveau: 4, notions: ["reponses"], type: "qcm", question: "Laquelle de ces réponses à la fronde rejette l'hypothèse sur l'équivalence logique ?", options: [
      { t: "Barwise et Perry : les phrases désignent des situations partielles", juste: true, pourquoi: "Deux phrases équivalentes peuvent désigner des situations différentes." },
      { t: "Russell et Gödel : les descriptions ne sont pas des termes singuliers", pourquoi: "C'est le rejet de la substitution (B)." },
      { t: "Aucune ne le fait", pourquoi: "Barwise et Perry le font." },
      { t: "Davidson : il faut accepter la fronde", pourquoi: "Davidson en tire la conclusion qu'une théorie de la correspondance aux faits est vide." },
    ] },
    { id: "y22", niveau: 4, notions: ["reponses", "fronde"], type: "vraifaux", affirmation: "La fronde menace directement toute théorie où rendre vrai n'est pas clos par équivalence logique.", juste: false, pourquoi: "Elle a besoin de la clôture par équivalence logique (A). Une relation de rendre vrai hyperintensionnelle, comme celle de la sémantique exacte, y échappe." },
    { id: "y23", niveau: 4, notions: ["sujet"], type: "nombre", consigne: "Modèle W : états = parties non vides de {a, b, c, d} ; V(p) = {a}, F(p) = {c} ; V(q) = {b}, F(q) = {d}. Le sujet de φ est l'ensemble des états qui sont parties d'un vérifacteur ou d'un falsifacteur exact de φ.", question: "Combien d'états le sujet de p ∨ (p ∧ q) contient-il, sachant que V = {a, ab} et F = {c, cd} ?", reponse: 6, pourquoi: "Parties de a : a ; de ab : a, b, ab ; de c : c ; de cd : c, d, cd. Ensemble : {a, b, ab, c, d, cd}." },
    { id: "y24", niveau: 4, notions: ["sujet"], type: "nombre", consigne: "Même modèle W (V(p) = {a}, F(p) = {c}).", question: "Combien d'états le sujet de p contient-il ?", reponse: 2, pourquoi: "Les seules parties de a et de c sont a et c : le sujet de p est {a, c}." },
    { id: "y25", niveau: 4, notions: ["sujet", "ac"], type: "vraifaux", affirmation: "Selon Lewis, p et p ∨ (p ∧ q) ont le même sujet, puisqu'elles sont vraies dans les mêmes mondes ; la version par états les distingue.", juste: true, pourquoi: "Le sujet de Lewis est une partition de mondes ; les vérifacteurs distinguent les deux phrases (6 états contre 2 dans le modèle W)." },
    { id: "y26", niveau: 4, notions: ["contenir", "contenu"], type: "vraifaux", affirmation: "p ∧ q contient analytiquement p.", juste: true, pourquoi: "(p ∧ q) ∧ p a le même contenu angellien que p ∧ q (idempotence et associativité)." },
    { id: "y27", niveau: 5, notions: ["contenir", "fde-etats"], type: "vraifaux", affirmation: "Si φ contient analytiquement ψ, alors φ entraîne ψ dans FDE, mais la réciproque est fausse (p ⊨ p ∧ (p ∨ ¬p)).", juste: true, pourquoi: "Contenir exige de plus que la conséquence ne fasse pas apparaître de matière nouvelle : p ∧ (p ∨ ¬p) en apporte (l'état ac)." },
    { id: "y28", niveau: 5, notions: ["fde-etats", "tauto"], type: "consequence-n", matrice: "FDE", premisses: ["p"], conclusion: "p ∧ (q ∨ ¬q)", consigne: "Cette inférence est-elle valide dans FDE ?" },
    { id: "y29", niveau: 5, notions: ["fde-etats", "valeurs-etats"], type: "nombre", question: "Combien y a-t-il de valuations à quatre valeurs de FDE pour trois variables propositionnelles ?", reponse: 64, pourquoi: "Chaque variable reçoit l'une des quatre valeurs (V, F, B, N) : 4³ = 64 valuations, chacune correspondant à un état d'un modèle à un seul état." },
    { id: "y30", niveau: 5, notions: ["questions"], type: "vraifaux", affirmation: "En sémantique exacte, une réponse à la question « φ ? » est un état qui vérifie exactement φ ou qui la falsifie exactement.", juste: true, pourquoi: "C'est la lecture bilatérale esquissée : le oui et le non ont des états exacts." },
    { id: "y31", niveau: 5, notions: ["questions", "sujet"], type: "qcm", question: "Comment la sémantique exacte relie-t-elle sujet et question ?", options: [
      { t: "Le sujet est ce que mettent en jeu les réponses exactes, états qui vérifient ou falsifient la phrase.", juste: true, pourquoi: "C'est le rapprochement esquissé, qui n'est pas une théorie standard." },
      { t: "Le sujet est le référent des termes de la phrase.", pourquoi: "Le sujet n'est ni le référent ni le thème grammatical." },
      { t: "La question n'a aucun rapport avec les vérifacteurs.", pourquoi: "Il y en a un, esquissé par Yablo et Fine." },
      { t: "Une question n'a qu'un vérifacteur.", pourquoi: "Elle a autant de réponses exactes que d'états qui vérifient ou falsifient." },
    ] },
    { id: "y32", niveau: 5, notions: ["imperatifs"], type: "vraifaux", affirmation: "Pour un impératif « Fais φ ! », les états d'obéissance sont les vérifacteurs de φ et les états de désobéissance en sont les falsifacteurs.", juste: true, pourquoi: "C'est l'idée bilatérale de Fine (Compliance and Command, 2018)." },
    { id: "y33", niveau: 5, notions: ["imperatifs"], type: "qcm", question: "Quel est l'intérêt d'une sémantique exacte des impératifs ?", options: [
      { t: "Elle distingue les états qui satisfont l'ordre et ceux qui le violent, deux ensembles indépendants.", juste: true, pourquoi: "C'est la lecture bilatérale : vérifacteurs de φ pour l'obéissance, falsifacteurs pour la désobéissance." },
      { t: "Elle démontre que tout impératif est vrai.", pourquoi: "Un impératif n'est ni vrai ni faux : il est satisfait ou violé." },
      { t: "Elle remplace les mondes par les nombres.", pourquoi: "Rien de tel." },
      { t: "Elle prouve que la permission est équivalente à l'obligation.", pourquoi: "Elle ne prouve rien de tel." },
    ] },
  ],
};
