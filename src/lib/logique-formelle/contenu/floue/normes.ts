import type { Chapitre } from "../types";

export const normes: Chapitre = {
  id: "normes",
  titre: "Normes triangulaires et implications",
  resume: "Les t-normes et t-conormes (Menger 1942, Schweizer et Sklar), les trois t-normes continues de base (Łukasiewicz, Gödel, produit), le théorème de Mostert-Shields, les résidus et les négations.",
  notions: [
    { id: "histoire", nom: "Menger 1942, Schweizer et Sklar : d'où viennent les t-normes" },
    { id: "tnorme", nom: "Définition d'une t-norme : axiomes et conséquences" },
    { id: "trois", nom: "Les trois t-normes de base : Łukasiewicz, Gödel (minimum), produit" },
    { id: "conorme", nom: "t-conormes et dualité" },
    { id: "classes", nom: "Idempotence, continuité, archimédien, strict et nilpotent" },
    { id: "mostert", nom: "Théorème de Mostert-Shields (somme ordinale)" },
    { id: "residu", nom: "Résidu d'une t-norme et adjonction" },
    { id: "implications", nom: "Les implications résiduées de Łukasiewicz, Gödel et Goguen" },
    { id: "negations", nom: "Négations : résiduelle, standard, involutive" },
    { id: "equivalence", nom: "Biconditionnel (birésidu)" },
    { id: "autres", nom: "Autres implications : Kleene-Dienes, Reichenbach, Mamdani" },
    {
      "id": "signes-normes",
      "nom": "⊗, ⊕ et × : t-norme générique, somme probabiliste, ailleurs"
    },
  ],
  sections: [
    {
      id: "origine",
      titre: "Pourquoi des t-normes ?",
      blocs: [
        {
          b: "p",
          t: "Les opérations de Zadeh (min, max, 1 − x) ne sont que des choix parmi d'autres. Si l'on veut calculer le degré de « Paul est grand **et** riche » à partir de ceux de « grand » et de « riche », on cherche une fonction de deux degrés vers un degré. Que doit-elle vérifier au minimum ? La réponse mathématique, ancienne et indépendante de la logique floue, est la **norme triangulaire**.",
        },
        {
          b: "histoire",
          titre: "Menger, Schweizer et Sklar",
          t: [
            "**Karl Menger** (« Statistical metrics », *Proceedings of the National Academy of Sciences*, 1942) cherche à généraliser la notion de distance : entre deux points, il met non un nombre, mais une loi de probabilité. L'inégalité triangulaire de la distance classique devient une inégalité où une fonction T combine les probabilités ; d'où le nom de **norme triangulaire**.",
            "**Berthold Schweizer** et **Abe Sklar** (« Associative functions and statistical triangle inequalities », 1961 ; *Probabilistic Metric Spaces*, 1983) fixent la définition axiomatique et classent les fonctions associatives. La logique floue s'en empare au début des années 1980 (Alsina, Trillas et Valverde, 1980-1983, qui y voient les conjonctions et disjonctions possibles pour les ensembles flous), puis avec Hájek (1998). La monographie de référence est celle de Klement, Mesiar et Pap, *Triangular Norms* (2000).",
          ],
        },
      ],
    },
    {
      id: "definition",
      titre: "t-normes et t-conormes",
      blocs: [
        {
          b: "def",
          titre: "t-norme",
          t: [
            "Une **t-norme** est une application ⊗ de [0, 1] × [0, 1] dans [0, 1] telle que, pour tous a, b, c :",
            "(1) **commutativité** : $a ⊗ b$ est égal à $b ⊗ a$ ; (2) **associativité** : $(a ⊗ b) ⊗ c$ est égal à $a ⊗ (b ⊗ c)$ ; (3) **monotonie** : si a ≤ b alors a ⊗ c ≤ b ⊗ c ; (4) **élément neutre 1** : a ⊗ 1 est égal à $a$.",
          ],
        },
        {
          b: "p",
          t: "Ces quatre axiomes sont ceux d'une conjonction raisonnable : l'ordre des deux phrases ne compte pas, on peut regrouper trois phrases comme on veut, augmenter un degré n'en diminue pas la conjonction, et conjoindre une phrase vraie à une phrase quelconque ne change pas son degré. On en déduit deux faits.",
        },
        {
          b: "thm",
          nom: "Bornes d'une t-norme",
          t: "Pour toute t-norme ⊗ : a ⊗ 0 est égal à 0 ; a ⊗ b ≤ min(a, b) ; et $a ⊗ b$ est supérieur ou égal à la t-norme **drastique**, qui vaut $a$ si b = 1, $b$ si a = 1 et 0 sinon. Le minimum est la plus grande t-norme, la drastique la plus petite.",
          preuve: "Par monotonie et neutralité de 1 : a ⊗ b ≤ a ⊗ 1 = a, et symétriquement a ⊗ b ≤ b. Donc a ⊗ 0 ≤ 0, c'est-à-dire a ⊗ 0 = 0. Pour la minoration : si b = 1 ou si a = 1, le neutre impose a ⊗ b = a ou b, valeur de la drastique ; dans tous les autres cas, la drastique vaut 0, qui minore toute valeur.",
        },
        {
          b: "def",
          titre: "t-conorme",
          t: "Une **t-conorme** est une application ⊕ de [0, 1] × [0, 1] dans [0, 1], commutative, associative, monotone, d'**élément neutre 0** : a ⊕ 0 est égal à $a$. Elle représente la disjonction. Pour une négation involutive n (en pratique 1 − x), la t-conorme **duale** d'une t-norme ⊗ est définie par a ⊕ b = n(n(a) ⊗ n(b)) (loi de De Morgan).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Łukasiewicz", t: "T : max(0, a + b − 1). Conorme duale : min(1, a + b). Elle compte les « manques » à 1 et les additionne : le degré de la conjonction de n phrases est 1 moins la somme de leurs défauts (ou 0 si elle dépasse 1)." },
            { titre: "Gödel (minimum)", t: "T : min(a, b). Conorme duale : max(a, b). La seule t-norme idempotente : a ⊗ a = a. Elle ne dépend que de l'ordre des degrés." },
            { titre: "Produit", t: "T : a × b. Conorme duale : a + b − a × b (« somme probabiliste »). Traite les degrés comme des probabilités indépendantes." },
            { titre: "Drastique", t: "T vaut a si b = 1, b si a = 1, 0 sinon. La plus petite t-norme ; non continue." },
          ],
        },
        {
          b: "floue",
          formule: "p ⊗ q",
          variables: { p: 0.7, q: 0.4 },
          legende: "Les trois conjonctions fortes pour 0,7 et 0,4 : 0,1 (Łukasiewicz), 0,4 (Gödel), 0,28 (produit). Elles sont ordonnées : Łukasiewicz ≤ produit ≤ minimum.",
        },
        {
          b: "floue",
          formule: "p ⊕ q",
          variables: { p: 0.7, q: 0.4 },
          legende: "Les trois disjonctions fortes correspondantes : 1 (Łukasiewicz, car 0,7 + 0,4 dépasse 1), 0,7 (Gödel), 0,82 (produit : 0,7 + 0,4 − 0,28). Dans l'ordre inverse : max ≤ somme probabiliste ≤ somme bornée.",
        },
        {
          b: "rem",
          titre: "La notation du site : ∧ et ⊗, ∨ et ⊕",
          t: "Dans le langage de ce chapitre, la **conjonction faible** $∧$ vaut toujours le minimum et la **disjonction faible** $∨$ le maximum, quelle que soit la t-norme ; la **conjonction forte** $⊗$ est la t-norme choisie, la **disjonction forte** $⊕$ sa t-conorme duale par la négation standard 1 − x. Pour Łukasiewicz, $p ⊕ q$ est aussi $¬(¬p ⊗ ¬q)$ ; pour Gödel ou le produit, ce n'est pas le cas (la négation de Gödel n'est pas involutive), et c'est la convention duale par 1 − x qui est retenue ici, comme dans les exercices de ce chapitre.",
        },
        {
          b: "piege",
          titre: "Ne pas confondre ∧ et ⊗",
          t: "Dans la logique de Gödel, $p ∧ q$ et $p ⊗ q$ coïncident ; dans celle de Łukasiewicz, $p ⊗ q$ est en général **strictement plus petit** que $p ∧ q$ (0,1 contre 0,4 pour 0,7 et 0,4). Les deux connecteurs expriment deux manières de dire « et », l'une sans coût (la conjonction ne dépasse pas la plus faible des composantes), l'autre où les défauts s'accumulent.",
        },
        {
          "b": "rem",
          "titre": "⊗ et ⊕ : trois fois le même signe ailleurs dans le site",
          "t": "Le **⊗** d'une t-norme est un symbole générique : « une » fonction de deux degrés, dont le produit a × b et le minimum sont deux exemples ; ce n'est pas le signe de multiplication ×. Le même ⊗ désigne, en logique linéaire, la conjonction multiplicative (qui consomme ses deux arguments) et, parfois, la fusion en logique de la pertinence (notée aussi ∘). Quant à ⊕, il désigne ici la t-conorme (la disjonction forte) ; c'est aussi le ou exclusif de la logique propositionnelle (vrai quand un seul des deux est vrai : 1 ⊕ 1 = 0, alors qu'une t-conorme rend 1) et la somme méréologique de certains auteurs. Aucune confusion de calcul n'est possible si l'on se rappelle le contexte : ici, ⊗ et ⊕ sont les opérations de [0, 1] qui prolongent « et » et « ou »."
        },
      ],
    },
    {
      id: "classes",
      titre: "Classes de t-normes, et le théorème de Mostert-Shields",
      blocs: [
        {
          b: "thm",
          nom: "Le minimum est la seule t-norme idempotente",
          t: "Si a ⊗ a = a pour tout a de [0, 1], alors ⊗ est le minimum.",
          preuve: "Soit a ≤ b. Par monotonie, a = a ⊗ 1 ≥ a ⊗ b ≥ a ⊗ a = a. Donc a ⊗ b = a = min(a, b).",
        },
        {
          b: "def",
          titre: "continuité, archimédien, strict, nilpotent",
          t: [
            "Une t-norme **continue** l'est comme fonction de deux variables. Une t-norme est **archimédienne** si, pour tous a et b de ]0, 1[, une puissance a ⊗ … ⊗ a finit par passer sous b ; pour une t-norme continue, cela revient à a ⊗ a < a pour tout a de ]0, 1[ (aucun idempotent intérieur : en se multipliant, un degré intermédiaire décroît vers 0). Elle est **stricte** si elle est continue et strictement croissante sur ]0, 1]², **nilpotente** si elle est continue et que tout a de ]0, 1[ a une puissance nulle (a ⊗ … ⊗ a = 0 à partir d'un rang).",
            "La t-norme de Łukasiewicz est nilpotente (0,5 ⊗ 0,5 = 0), le produit est strict (0,5 × 0,5 = 0,25 > 0), le minimum n'est pas archimédien.",
          ],
        },
        {
          b: "thm",
          nom: "Représentation des t-normes continues archimédiennes (Ling 1965)",
          t: "Une t-norme continue archimédienne est ou bien **isomorphe au produit** (c'est une t-norme stricte), ou bien **isomorphe à celle de Łukasiewicz** (nilpotente) : il existe une bijection croissante φ de [0, 1] sur lui-même telle que $a ⊗ b$ est égal à φ^{-1}(φ(a) × φ(b)) ou à φ^{-1}(max(0, φ(a) + φ(b) − 1)). Autrement dit, elle s'écrit au moyen d'un **générateur additif**.",
        },
        {
          b: "thm",
          nom: "Théorème de Mostert-Shields (1957), énoncé",
          t: "Toute t-norme **continue** est une **somme ordinale** de copies de la t-norme de Łukasiewicz et du produit : l'ensemble de ses éléments idempotents est un fermé de [0, 1], contenant 0 et 1, et sur chaque intervalle ouvert qui le complète, la t-norme se comporte (après changement d'échelle linéaire de l'intervalle) comme celle de Łukasiewicz ou comme le produit ; en dehors de ces intervalles, c'est le minimum.",
        },
        {
          b: "rem",
          titre: "Pourquoi ce théorème compte",
          t: "Il dit que **toute t-norme continue** se ramène aux trois exemples de base : le minimum, le produit, Łukasiewicz (et leurs assemblages). Il justifie qu'on étudie en priorité les logiques de ces trois t-normes. C'est aussi sur cette structure en sommes ordinales que s'appuie la preuve que la logique **BL** de Hájek, la logique de *toutes* les t-normes continues, est complète pour la sémantique standard (Cignoli, Esteva, Godo et Torrens, 2000 : voir le chapitre suivant). Il est dû à **Paul Mostert** et **Allen Shields** (« On the structure of semigroups on a compact manifold with boundary », *Annals of Mathematics*, 1957), dans un tout autre contexte ; son application aux t-normes est de **Ling** (1965).",
        },
        {
          b: "ex",
          titre: "Une somme ordinale",
          t: "Posons ⊗ comme suit : sur [0, 1/2]², c'est la t-norme de Łukasiewicz mise à l'échelle (a ⊗ b = max(0, a + b − 1/2)) ; sur [1/2, 1]², c'est le produit mis à l'échelle ; ailleurs, c'est le minimum. Alors 1/2 est idempotent (1/2 ⊗ 1/2 = 1/2) : c'est un exemple de t-norme continue qui n'est ni archimédienne, ni l'une des trois de base.",
        },
      ],
    },
    {
      id: "residu",
      titre: "Résidus et implications",
      blocs: [
        {
          b: "def",
          titre: "résidu (implication résiduée)",
          t: "Pour une t-norme ⊗, le **résidu** (ou **implication résiduée**) est a → b = sup {c ∈ [0, 1] | a ⊗ c ≤ b} : le plus grand degré c tel que « a et c » ne dépasse pas b. L'idée vient de l'implication de la logique intuitionniste (Heyting) et, plus lointainement, de la division : $a → b$ joue le rôle de b / a.",
        },
        {
          b: "thm",
          nom: "Adjonction",
          t: "Si ⊗ est **continue à gauche** (en particulier continue), alors, pour tous a, b, c : a ⊗ c ≤ b si et seulement si c ≤ a → b. La continuité à gauche est même **nécessaire** pour que le résidu existe comme maximum.",
          preuve: "Le sup est atteint par continuité à gauche, d'où a ⊗ (a → b) ≤ b. Si c ≤ a → b, alors a ⊗ c ≤ a ⊗ (a → b) ≤ b par monotonie. Réciproquement, si a ⊗ c ≤ b, alors c appartient à l'ensemble dont a → b est le supremum, donc c ≤ a → b.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Łukasiewicz", t: "a → b = min(1, 1 − a + b). Vaut 1 si a ≤ b ; sinon 1 moins l'écart a − b. L'implication « perd » exactement ce qu'on perd en passant de a à b." },
            { titre: "Gödel", t: "a → b = 1 si a ≤ b, sinon b. L'implication est parfaite si le conséquent est au moins aussi vrai que l'antécédent, sinon elle vaut la vérité du conséquent." },
            { titre: "Produit (Goguen)", t: "a → b = 1 si a ≤ b, sinon b / a. Le quotient, plafonné à 1. Goguen l'a proposée dès 1969." },
          ],
        },
        {
          b: "floue",
          formule: "p → q",
          variables: { p: 0.7, q: 0.4 },
          legende: "Pour 0,7 et 0,4 : 0,7 en Łukasiewicz (1 − 0,7 + 0,4), 0,4 en Gödel, environ 0,571 pour le produit (0,4 / 0,7). Remarque : l'implication ne dépend que de l'ordre quand a ≤ b (alors elle vaut 1).",
        },
        {
          b: "thm",
          nom: "Propriétés du résidu (t-norme continue)",
          t: [
            "$a → b$ vaut 1 si et seulement si a ≤ b. 1 → b vaut $b$. a → 1 vaut 1.",
            "**Divisibilité** : $a ⊗ (a → b)$ est égal à min(a, b).",
            "**Curryfication** : $(a ⊗ b) → c$ est égal à $a → (b → c)$.",
            "**Prélinéarité** : le maximum de $a → b$ et de $b → a$ vaut 1 (les deux degrés ne peuvent être tous deux < 1, car l'un des deux est alors 1 puisque a ≤ b ou b ≤ a).",
          ],
          preuve: "Divisibilité : si a ≤ b, a ⊗ 1 = a = min(a, b). Si a > b, la fonction c ↦ a ⊗ c est continue de 0 (en c = 0) à a (en c = 1), donc, par le théorème des valeurs intermédiaires, prend la valeur b ; ainsi a → b ≥ c₀ avec a ⊗ c₀ = b, donc a ⊗ (a → b) ≥ b ; l'autre inégalité vient de l'adjonction. Curryfication : (a ⊗ b) ⊗ c ≤ d si et seulement si a ⊗ (b ⊗ c) ≤ d, ce que l'adjonction traduit.",
        },
        {
          b: "ex",
          titre: "Curryfication et calcul",
          t: "Avec a = 0,8, b = 0,7, c = 0,4 pour Łukasiewicz : a ⊗ b = max(0, 0,8 + 0,7 − 1) = 0,5 ; (a ⊗ b) → c = min(1, 1 − 0,5 + 0,4) = 0,9. De l'autre côté : b → c = min(1, 1 − 0,7 + 0,4) = 0,7 ; a → 0,7 = min(1, 1 − 0,8 + 0,7) = 0,9. Les deux calculs concordent.",
        },
        {
          b: "rem",
          titre: "Le modus ponens gradué",
          t: "L'adjonction donne aussitôt : a ⊗ (a → b) ≤ b. De a (degré x) et de a → b (degré y), on conclut b avec le degré **au moins** $x ⊗ y$. Dans la logique de Łukasiewicz, ce degré est x + y − 1 : on perd, à chaque étape, ce qui manque à la prémisse ou à l'implication. C'est cette règle qui régit le sorite en degrés du premier chapitre, et le raisonnement approximatif du dernier.",
        },
      ],
    },
    {
      id: "negations",
      titre: "Négations et biconditionnel",
      blocs: [
        {
          b: "def",
          titre: "négation",
          t: "Une **négation** est une application n : [0, 1] → [0, 1] décroissante, avec n(0) = 1 et n(1) = 0. Elle est **involutive** si n(n(a)) = a, **stricte** si elle est strictement décroissante et continue. La négation **résiduelle** d'une t-norme est ¬a = a → 0.",
        },
        {
          b: "liste",
          items: [
            "**Łukasiewicz** : $¬a$ vaut 1 − a. C'est la **négation standard**, involutive, qui fait de la logique de Łukasiewicz la seule des trois où la double négation $¬¬p → p$ est valide.",
            "**Gödel et produit** : $¬a$ vaut 1 si a = 0, 0 sinon. C'est la **négation de Gödel** (ou de Heyting), non involutive : $¬¬a$ vaut 1 dès que a > 0, de sorte que ¬¬0,3 = 1 ≠ 0,3. Elle rappelle la négation de l'intuitionnisme.",
            "**Familles paramétrées** : la négation de Sugeno n_λ(a) = (1 − a) / (1 + λa) (λ > −1), celle de Yager (1 − a^w)^{1/w} ; toutes deux involutives, et la négation standard est le cas λ = 0 (ou w = 1).",
          ],
        },
        {
          b: "thm",
          nom: "Représentation des négations involutives (Trillas, 1979)",
          t: "Toute négation involutive continue n est conjuguée à la négation standard : il existe une bijection croissante φ de [0, 1] sur lui-même telle que n(a) = φ^{-1}(1 − φ(a)). Elle a un unique point fixe (un degré s tel que n(s) = s).",
        },
        {
          b: "def",
          titre: "biconditionnel (birésidu)",
          t: "Le **biconditionnel** est a ↔ b = min(a → b, b → a) : le plus petit des deux sens. Il vaut 1 si et seulement si a = b. En Łukasiewicz, il vaut 1 − |a − b| (la proximité des degrés) ; en Gödel, 1 si a = b et min(a, b) sinon ; pour le produit, 1 si a = b et le quotient du plus petit par le plus grand sinon.",
        },
        {
          b: "ex",
          titre: "Biconditionnel pour 0,7 et 0,4",
          t: "Łukasiewicz : 1 − 0,3 = 0,7. Gödel : le plus petit des deux, 0,4. Produit : 0,4 / 0,7, soit environ 0,571. Ces valeurs sont aussi celles de $p → q$ pour a > b, car l'autre sens vaut alors 1.",
        },
      ],
    },
    {
      id: "autres",
      titre: "D'autres implications",
      blocs: [
        {
          b: "p",
          t: "Les résidus ne sont pas les seules façons de prolonger l'implication aux degrés. On rencontre, dans la littérature et surtout en contrôle flou, trois autres familles. Leurs défauts expliquent le privilège donné aux résidus en logique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "S-implications", t: "a → b = n(a) ⊕ b, par analogie avec ¬a ∨ b. Kleene-Dienes : max(1 − a, b). Reichenbach : 1 − a + a × b. Łukasiewicz est à la fois S-implication et résidu." },
            { titre: "Implication de Zadeh (QL)", t: "max(1 − a, min(a, b)). Traduit ¬a ∨ (a ∧ b) de la logique quantique ; ne vaut pas 1 pour a = b dans ]0, 1[ (par exemple a = b = 0,5 donne 0,5)." },
            { titre: "Mamdani et Larsen", t: "min(a, b) et a × b. Ce ne sont **pas des implications** (min(a, a) = a, qui n'est pas 1 pour a = 0,5) : ce sont des conjonctions que le contrôle flou emploie pour « les règles ». Voir le dernier chapitre." },
          ],
        },
        {
          b: "piege",
          titre: "Pourquoi les résidus ?",
          t: "Seuls les résidus vérifient l'adjonction, donc seuls ils donnent un **modus ponens** gradué sans perte inattendue, la curryfication, et le fait que $a → b$ vaut 1 exactement quand a ≤ b. Kleene-Dienes ne donne jamais 1 pour a = b = 0,5 (max(0,5 ; 0,5) = 0,5), ce qui ruine la loi d'identité $p → p$ ; Mamdani et Larsen ne la vérifient pas non plus.",
        },
        {
          b: "retenir",
          titre: "À retenir",
          t: [
            "Une t-norme : commutative, associative, monotone, neutre 1. Elle est majorée par le minimum, qui est la seule t-norme idempotente.",
            "Les trois de base : Łukasiewicz (max(0, a + b − 1)), Gödel (min), produit (a × b). Toute t-norme continue en est un assemblage (Mostert-Shields).",
            "La t-conorme duale est a ⊕ b = 1 − (1 − a) ⊗ (1 − b) (négation standard).",
            "Résidu : a → b = sup{c | a ⊗ c ≤ b}. Il existe si la t-norme est continue à gauche, et l'adjonction a ⊗ c ≤ b ssi c ≤ a → b est son caractère.",
            "Implications : Łukasiewicz min(1, 1 − a + b) ; Gödel 1 si a ≤ b sinon b ; produit 1 si a ≤ b sinon b / a.",
            "Négations : 1 − a (Łukasiewicz, involutive) ; « 1 si a = 0, 0 sinon » (Gödel et produit). Biconditionnel : min des deux sens.",
            "Le cas fini de la logique de Łukasiewicz est traité au chapitre « La logique de Łukasiewicz » de la logique multivaluée.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "n1", niveau: 1, notions: ["histoire"], type: "qcm",
      question: "Dans quel contexte Menger introduit-il les normes triangulaires en 1942 ?",
      options: [
        { t: "Les espaces métriques statistiques (distance remplacée par une loi de probabilité)", juste: true, pourquoi: "L'inégalité triangulaire généralisée s'y exprime par une fonction T." },
        { t: "La logique floue", pourquoi: "Elle n'existait pas en 1942 (Zadeh : 1965)." },
        { t: "La théorie des jeux", pourquoi: "Pas de rapport." },
        { t: "La logique modale", pourquoi: "Pas de rapport." },
      ],
    },
    {
      id: "n1b", niveau: 1, notions: ["histoire"], type: "vraifaux",
      affirmation: "Le mot « triangulaire » dans « norme triangulaire » vient de l'inégalité triangulaire des distances, généralisée par Menger.",
      juste: true,
      pourquoi: "Menger remplace la distance par une loi de probabilité, et l'inégalité triangulaire par une inégalité où figure la fonction T.",
    },
    {
      id: "n2", niveau: 1, notions: ["tnorme"], type: "vraifaux",
      affirmation: "Une t-norme a pour élément neutre 1 : a ⊗ 1 = a.",
      juste: true,
      pourquoi: "C'est l'un des quatre axiomes (avec commutativité, associativité et monotonie).",
    },
    {
      id: "n3", niveau: 1, notions: ["tnorme"], type: "qcm",
      question: "Laquelle de ces propriétés n'est PAS un axiome d'une t-norme ?",
      options: [
        { t: "Commutativité", pourquoi: "C'est un axiome." },
        { t: "Idempotence : a ⊗ a = a", juste: true, pourquoi: "Seul le minimum la vérifie : ce n'est pas un axiome, mais une propriété qui le caractérise." },
        { t: "Associativité", pourquoi: "C'est un axiome." },
        { t: "Monotonie", pourquoi: "C'est un axiome." },
      ],
    },
    {
      id: "n4", niveau: 2, notions: ["trois"], type: "floue",
      tnorme: "lukasiewicz", formule: "p ⊗ q", valuation: { p: 0.7, q: 0.4 },
      consigne: "Conjonction forte de Łukasiewicz pour 0,7 et 0,4.",
    },
    {
      id: "n5", niveau: 2, notions: ["trois"], type: "floue",
      tnorme: "produit", formule: "p ⊗ q", valuation: { p: 0.7, q: 0.4 },
      consigne: "Conjonction forte pour la t-norme produit, avec 0,7 et 0,4.",
    },
    {
      id: "n6", niveau: 2, notions: ["trois"], type: "floue",
      tnorme: "godel", formule: "p ⊗ q", valuation: { p: 0.7, q: 0.4 },
      consigne: "Conjonction forte pour la t-norme de Gödel, avec 0,7 et 0,4.",
    },
    {
      id: "n7", niveau: 2, notions: ["trois", "tnorme"], type: "nombre",
      question: "Quel est 0,6 ⊗ 0,7 pour la t-norme de Łukasiewicz ?",
      reponse: 0.3,
      pourquoi: "max(0, 0,6 + 0,7 − 1) = 0,3.",
    },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "signes-normes"
      ],
      "type": "vraifaux",
      "affirmation": "Dans le chapitre, le ⊗ d'une t-norme désigne toujours la multiplication ordinaire de deux nombres.",
      "juste": false,
      "pourquoi": "⊗ est générique : c'est une t-norme quelconque (minimum, Łukasiewicz, produit…). Seule la t-norme produit vaut a × b."
    },
    {
      id: "n8", niveau: 3, notions: ["tnorme", "trois"], type: "qcm",
      question: "Pour a = 0,7 et b = 0,4, quel est l'ordre correct des trois t-normes ?",
      options: [
        { t: "Łukasiewicz (0,1) ≤ produit (0,28) ≤ minimum (0,4)", juste: true, pourquoi: "En général, T_Ł ≤ T_Π ≤ T_G." },
        { t: "Minimum ≤ produit ≤ Łukasiewicz", pourquoi: "Le minimum est la plus grande t-norme." },
        { t: "Produit ≤ Łukasiewicz ≤ minimum", pourquoi: "Le produit est plus grand que Łukasiewicz : a × b ≥ max(0, a + b − 1)." },
        { t: "Elles sont égales sur [0, 1]²", pourquoi: "Elles diffèrent partout à l'intérieur du carré." },
      ],
    },
    {
      id: "n9", niveau: 2, notions: ["conorme"], type: "floue",
      tnorme: "produit", formule: "p ⊕ q", valuation: { p: 0.7, q: 0.4 },
      consigne: "Disjonction forte pour le produit : a + b − a × b.",
    },
    {
      id: "n10", niveau: 2, notions: ["conorme"], type: "floue",
      tnorme: "lukasiewicz", formule: "p ⊕ q", valuation: { p: 0.3, q: 0.4 },
      consigne: "Disjonction forte de Łukasiewicz : min(1, a + b).",
    },
    {
      id: "n11", niveau: 3, notions: ["conorme", "trois"], type: "nombre",
      question: "Quel est 0,5 ⊕ 0,5 pour la t-conorme duale du produit ?",
      reponse: 0.75,
      pourquoi: "a + b − a × b = 0,5 + 0,5 − 0,25 = 0,75. On retrouve 1 − (1 − 0,5)² : la dualité par 1 − x.",
    },
    {
      id: "n12", niveau: 3, notions: ["classes"], type: "vraifaux",
      affirmation: "Le minimum est la seule t-norme idempotente.",
      juste: true,
      pourquoi: "Si a ≤ b, a = a ⊗ 1 ≥ a ⊗ b ≥ a ⊗ a = a, donc a ⊗ b = a = min(a, b).",
    },
    {
      id: "n13", niveau: 3, notions: ["classes"], type: "qcm",
      question: "Pour a = 0,5, laquelle de ces t-normes donne 0 pour a ⊗ a ?",
      options: [
        { t: "Łukasiewicz (nilpotente)", juste: true, pourquoi: "max(0, 0,5 + 0,5 − 1) = 0." },
        { t: "Gödel", pourquoi: "min(0,5 ; 0,5) = 0,5." },
        { t: "Produit", pourquoi: "0,5 × 0,5 = 0,25." },
        { t: "Aucune", pourquoi: "Łukasiewicz convient." },
      ],
    },
    {
      id: "n14", niveau: 3, notions: ["classes", "mostert"], type: "qcm",
      question: "Que dit le théorème de Mostert-Shields (énoncé informel) ?",
      options: [
        { t: "Toute t-norme continue est une somme ordinale de copies de Łukasiewicz et du produit (avec le minimum entre les intervalles)", juste: true, pourquoi: "C'est l'énoncé de structure, à partir de l'ensemble fermé des idempotents." },
        { t: "Toute t-norme est continue", pourquoi: "La t-norme drastique ne l'est pas." },
        { t: "Toute t-norme est égale au minimum", pourquoi: "Faux : le produit, par exemple." },
        { t: "Les t-normes forment un groupe", pourquoi: "Ce sont des semi-groupes ordonnés, sans inverses." },
      ],
    },
    {
      "id": "sg2",
      "niveau": 3,
      "notions": [
        "signes-normes"
      ],
      "type": "qcm",
      "question": "Que vaut 1 ⊕ 1 pour la t-conorme de Łukasiewicz, et pour le ou exclusif de la logique propositionnelle ?",
      "options": [
        {
          "t": "1 pour la t-conorme (min(1, 1 + 1)), 0 pour le ou exclusif",
          "juste": true,
          "pourquoi": "Une t-conorme prolonge « ou » inclusif : deux vrais donnent vrai. Le ou exclusif est faux quand les deux sont vrais."
        },
        {
          "t": "0 dans les deux cas",
          "pourquoi": "La t-conorme vaut min(1, 2) = 1."
        },
        {
          "t": "1 dans les deux cas",
          "pourquoi": "Le ou exclusif de 1 et de 1 est faux."
        },
        {
          "t": "2 pour la t-conorme",
          "pourquoi": "Une t-conorme rend un degré de [0, 1] ; la somme est plafonnée à 1."
        }
      ]
    },
    {
      "id": "sg3",
      "niveau": 3,
      "notions": [
        "signes-normes"
      ],
      "type": "floue",
      "tnorme": "produit",
      "formule": "p ⊕ q",
      "valuation": {
        "p": 0.5,
        "q": 0.5
      },
      "consigne": "Pour la t-norme produit, la t-conorme duale est a + b − a × b. Que vaut p ⊕ q pour p = q = 0,5 ?"
    },
    {
      id: "n15", niveau: 4, notions: ["mostert", "classes"], type: "vraifaux",
      affirmation: "Toute t-norme continue archimédienne est isomorphe, soit à la t-norme de Łukasiewicz (nilpotente), soit au produit (stricte).",
      juste: true,
      pourquoi: "C'est le théorème de représentation de Ling (1965), cas archimédien du théorème de Mostert-Shields.",
    },
    {
      id: "n16", niveau: 2, notions: ["residu", "implications"], type: "floue",
      tnorme: "lukasiewicz", formule: "p → q", valuation: { p: 0.7, q: 0.4 },
      consigne: "Implication de Łukasiewicz pour 0,7 → 0,4.",
    },
    {
      id: "n17", niveau: 2, notions: ["implications"], type: "floue",
      tnorme: "godel", formule: "p → q", valuation: { p: 0.7, q: 0.4 },
      consigne: "Implication de Gödel pour 0,7 → 0,4.",
    },
    {
      id: "n18", niveau: 3, notions: ["implications"], type: "floue",
      tnorme: "produit", formule: "p → q", valuation: { p: 0.8, q: 0.6 },
      consigne: "Implication du produit (Goguen) pour 0,8 → 0,6.",
    },
    {
      id: "n19", niveau: 3, notions: ["implications", "residu"], type: "floue",
      tnorme: "lukasiewicz", formule: "p → q", valuation: { p: 0.4, q: 0.7 },
      consigne: "Implication de Łukasiewicz pour 0,4 → 0,7 (antécédent plus petit que le conséquent).",
    },
    {
      id: "n20", niveau: 3, notions: ["residu"], type: "qcm",
      question: "Que dit l'adjonction pour une t-norme continue ?",
      options: [
        { t: "a ⊗ c ≤ b si et seulement si c ≤ a → b", juste: true, pourquoi: "C'est la caractérisation du résidu comme plus grand c tel que a ⊗ c ≤ b." },
        { t: "a ⊗ c ≤ b si et seulement si a ≤ b → c", pourquoi: "Contre-exemple en Łukasiewicz avec a = 0,9, b = 0,5, c = 0,1 : a ⊗ c = 0 ≤ b, mais b → c = 0,6 < a. (La version avec c → b est vraie, par commutativité.)" },
        { t: "a → b = 1 − a + b dans tous les cas", pourquoi: "C'est la formule pour Łukasiewicz seulement." },
        { t: "a ⊗ (a → b) = a", pourquoi: "On a a ⊗ (a → b) = min(a, b), non a." },
      ],
    },
    {
      id: "n21", niveau: 3, notions: ["residu"], type: "floue",
      tnorme: "lukasiewicz", formule: "(p ⊗ q) → r", valuation: { p: 0.8, q: 0.7, r: 0.4 },
      consigne: "Calcule (0,8 ⊗ 0,7) → 0,4 dans la logique de Łukasiewicz.",
    },
    {
      id: "n22", niveau: 3, notions: ["residu"], type: "floue",
      tnorme: "lukasiewicz", formule: "p → (q → r)", valuation: { p: 0.8, q: 0.7, r: 0.4 },
      consigne: "Calcule 0,8 → (0,7 → 0,4) : tu dois retrouver la valeur de l'exercice précédent (curryfication).",
    },
    {
      id: "n23", niveau: 4, notions: ["residu"], type: "floue",
      tnorme: "produit", formule: "p ⊗ (p → q)", valuation: { p: 0.8, q: 0.6 },
      consigne: "Pour le produit, calcule 0,8 ⊗ (0,8 → 0,6) : tu dois trouver min(0,8 ; 0,6).",
    },
    {
      id: "n24", niveau: 4, notions: ["residu", "implications"], type: "vraifaux",
      affirmation: "Dans les trois logiques de base, a → b vaut 1 exactement quand a ≤ b.",
      juste: true,
      pourquoi: "Pour Łukasiewicz : min(1, 1 − a + b) = 1 ssi a ≤ b. Pour Gödel et le produit : par définition (1 si a ≤ b, sinon b ou b / a, tous deux < 1).",
    },
    {
      id: "n25", niveau: 2, notions: ["negations"], type: "floue",
      tnorme: "lukasiewicz", formule: "¬p", valuation: { p: 0.3 },
      consigne: "Négation de Łukasiewicz de 0,3.",
    },
    {
      id: "n26", niveau: 3, notions: ["negations"], type: "floue",
      tnorme: "godel", formule: "¬¬p", valuation: { p: 0.3 },
      consigne: "Double négation de Gödel de 0,3 : ¬ vaut 1 si a = 0 et 0 sinon.",
    },
    {
      id: "n27", niveau: 3, notions: ["negations"], type: "qcm",
      question: "Dans laquelle de ces logiques a-t-on ¬¬a = a pour tout a ?",
      options: [
        { t: "Łukasiewicz", juste: true, pourquoi: "1 − (1 − a) = a : sa négation est involutive." },
        { t: "Gödel", pourquoi: "¬¬a = 1 dès que a > 0." },
        { t: "Produit", pourquoi: "Même négation que Gödel." },
        { t: "Aucune", pourquoi: "Łukasiewicz convient." },
      ],
    },
    {
      id: "n28", niveau: 3, notions: ["equivalence"], type: "floue",
      tnorme: "lukasiewicz", formule: "p ↔ q", valuation: { p: 0.7, q: 0.4 },
      consigne: "Biconditionnel de Łukasiewicz : 1 − |a − b|.",
    },
    {
      id: "n29", niveau: 3, notions: ["equivalence"], type: "floue",
      tnorme: "produit", formule: "p ↔ q", valuation: { p: 0.7, q: 0.4 },
      consigne: "Biconditionnel du produit pour 0,7 et 0,4.",
    },
    {
      id: "n30", niveau: 4, notions: ["equivalence"], type: "vraifaux",
      affirmation: "Le biconditionnel vaut 1 si et seulement si les deux degrés sont égaux.",
      juste: true,
      pourquoi: "min(a → b, b → a) = 1 ssi a ≤ b et b ≤ a.",
    },
    {
      id: "n31", niveau: 3, notions: ["autres"], type: "nombre",
      question: "Quelle est la valeur de l'implication de Kleene-Dienes max(1 − a, b) pour a = 0,7 et b = 0,4 ?",
      reponse: 0.4,
      pourquoi: "max(1 − 0,7 ; 0,4) = max(0,3 ; 0,4) = 0,4.",
    },
    {
      id: "n32", niveau: 3, notions: ["autres"], type: "nombre",
      question: "Quelle est la valeur de l'implication de Reichenbach 1 − a + a × b pour a = 0,5 et b = 0,4 ?",
      reponse: 0.7,
      pourquoi: "1 − 0,5 + 0,2 = 0,7.",
    },
    {
      id: "n33", niveau: 4, notions: ["autres", "implications"], type: "qcm",
      question: "Pourquoi l'implication de Kleene-Dienes ne convient-elle pas pour une logique avec loi d'identité ?",
      options: [
        { t: "Parce que max(1 − a, a) n'est égal à 1 que pour a = 0 ou 1 : p → p ne vaut 1 qu'aux valeurs extrêmes", juste: true, pourquoi: "Pour a = 0,5, p → p vaut 0,5." },
        { t: "Parce qu'elle n'est pas définie pour a = 0", pourquoi: "Elle l'est." },
        { t: "Parce qu'elle dépasse 1", pourquoi: "Elle reste dans [0, 1]." },
        { t: "Parce qu'elle est toujours égale à 0", pourquoi: "Non." },
      ],
    },
  ],
};
