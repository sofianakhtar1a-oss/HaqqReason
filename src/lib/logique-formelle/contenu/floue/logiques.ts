import type { Chapitre } from "../types";

export const logiques: Chapitre = {
  id: "logiques",
  titre: "Les logiques floues",
  resume: "La logique floue au sens étroit : BL de Hájek (1998), Łukasiewicz Ł∞, Gödel G∞, produit Π, MTL, tautologies, conséquence et complétude standard.",
  notions: [
    { id: "etroit", nom: "Logique floue au sens étroit et au sens large (Zadeh)" },
    { id: "semantique", nom: "Valuations, degré d'une formule, tautologie (degré 1)" },
    { id: "lukasiewicz", nom: "La logique de Łukasiewicz Ł∞" },
    { id: "godel", nom: "La logique de Gödel G∞ (Dummett LC)" },
    { id: "produit", nom: "La logique du produit Π" },
    { id: "comparaison", nom: "Ce qui sépare les trois logiques : lois valides dans l'une et pas dans l'autre" },
    { id: "bl", nom: "La logique de base BL de Hájek : axiomes et règle" },
    { id: "completude", nom: "Complétude standard de BL et des extensions" },
    { id: "mtl", nom: "MTL de Esteva et Godo" },
    { id: "consequence", nom: "Conséquence (préservation du degré 1) et théorème de la déduction local" },
    { id: "compacite", nom: "Complétude standard finie forte et limites de la complétude forte (non-compacité de Ł∞)" },
    { id: "decision", nom: "Décidabilité et complexité des tautologies" },
    { id: "classique", nom: "La logique classique comme cas limite" },
    {
      "id": "signes-consequence",
      "nom": "⊢ contre ⊨ et l'exposant φⁿ dans la logique floue"
    },
  ],
  sections: [
    {
      id: "etroit",
      titre: "Une logique, au sens étroit",
      blocs: [
        {
          b: "p",
          t: "Les chapitres précédents ont donné des degrés (les ensembles flous) et des fonctions pour les combiner (les t-normes et leurs résidus). Il reste à en faire une **logique** : un langage, une sémantique, une notion de conséquence, un calcul. C'est ce que fait la logique floue **au sens étroit**.",
        },
        {
          b: "histoire",
          titre: "Deux sens du mot « logique floue »",
          t: [
            "Zadeh distingue (« Fuzzy logic », *IEEE Computer*, 1988) la logique floue **au sens large**, quasi-synonyme de théorie des ensembles flous et de leurs applications (le contrôle flou du dernier chapitre en relève), de la logique floue **au sens étroit**, un système logique destiné à formaliser le raisonnement approximatif, et qui est une extension des logiques multivaluées.",
            "Ce programme mathématique est celui de **Petr Hájek**, *Metamathematics of Fuzzy Logic* (Kluwer, 1998). Il remarque que les connecteurs d'une logique floue sont déterminés par une t-norme continue (voir le chapitre précédent) et en tire une logique de base, **BL**, dont toutes les logiques usuelles sont des extensions. Pavelka (1979) avait déjà donné une logique graduée de la preuve (avec des constantes de vérité) ; Gottwald (*A Treatise on Many-Valued Logics*, 2001) fait la synthèse avec les logiques multivaluées de Łukasiewicz, Gödel et Post.",
          ],
        },
        {
          b: "rem",
          titre: "Les logiques à n valeurs",
          t: "Ce chapitre traite des logiques à une infinité de valeurs, avec pour échelle tout [0, 1]. Le cas fini (Ł₃, Łn, Gn…), la table des trois valeurs de Łukasiewicz (1920), les valeurs désignées, l'histoire et l'axiomatisation de Ł∞ (axiomatisation de Ł3 annoncée par Wajsberg en 1931 ; complétude de l'axiomatisation de Ł∞ par Rose et Rosser en 1958, et par Chang), le lien entre Ł∞ et les Łn (les tautologies de Ł∞ sont celles que partagent tous les Łn : théorème de Łukasiewicz et Tarski) et la déduction locale dans les Łn finis sont traités dans la logique « Logiques multivaluées » (chapitres « La logique de Łukasiewicz », « Gödel, Post et les logiques à n valeurs » et « Valeurs désignées et conséquence ») : on n'y revient pas ici. En revanche, le théorème de McNaughton et la non-compacité de Ł∞ sont démontrés ci-dessous, et les chapitres de cette autre logique y renvoient.",
        },
      ],
    },
    {
      id: "semantique",
      titre: "Langage et sémantique",
      blocs: [
        {
          b: "def",
          titre: "langage et évaluation",
          t: [
            "Le langage propositionnel flou a des variables $p$, $q$, $r$, les constantes $⊥$ et $⊤$ et les connecteurs $¬$, $∧$, $∨$, $→$, $↔$, $⊗$ (conjonction forte) et $⊕$ (disjonction forte). On se donne une t-norme continue ⊗ (par défaut l'une des trois de base), son résidu et sa négation résiduelle.",
            "Une **valuation** attribue à chaque variable un degré de [0, 1]. Le **degré** d'une formule est calculé de proche en proche : $¬φ$ vaut $φ → ⊥$, $φ ∧ ψ$ le minimum, $φ ∨ ψ$ le maximum, $φ ⊗ ψ$ le produit de la t-norme, $φ → ψ$ son résidu, $φ ↔ ψ$ le minimum des deux sens.",
          ],
        },
        {
          b: "def",
          titre: "tautologie et formule satisfaisable",
          t: "Une formule est une **tautologie** de la logique de la t-norme ⊗ si son degré vaut **1** sous toute valuation. Elle est **satisfaisable** si son degré est 1 sous au moins une valuation, **contradictoire** si elle vaut 0 sous toutes, et **contingente** sinon. La désignation du degré 1 (et de lui seul) joue ici le rôle de la valeur « vrai ».",
        },
        {
          b: "piege",
          titre: "« Presque vraie » n'est pas valide",
          t: "Une formule dont le degré est toujours au moins 0,99 n'est **pas** une tautologie : seule la valeur 1 compte. Par exemple, en Łukasiewicz, $p ∨ ¬p$ prend toujours une valeur d'au moins 1/2, mais pas toujours 1 : ce n'est pas une tautologie, et ce n'en est une dans aucune des trois logiques de base.",
        },
        {
          b: "floue",
          formule: "(p → q) ∨ (q → p)",
          variables: { p: 0.3, q: 0.8 },
          legende: "La prélinéarité : quels que soient les degrés (essaie-en d'autres), le résultat est 1 pour les trois t-normes.",
        },
        {
          b: "p",
          t: "Le bloc ci-dessus exhibe la **prélinéarité** $(p → q) ∨ (q → p)$ : elle vaut 1 dans les trois logiques, car l'ordre sur [0, 1] est total, de sorte que l'un des sens de l'implication vaut toujours 1. Elle est typique des logiques floues et sépare celles-ci de la logique intuitionniste générale.",
        },
      ],
    },
    {
      id: "trois",
      titre: "Łukasiewicz, Gödel, produit",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Łukasiewicz Ł∞", t: "⊗ = max(0, a + b − 1) ; a → b = min(1, 1 − a + b) ; ¬a = 1 − a (involutive). La double négation est valide ($¬¬p → p$). Histoire et axiomatisation : voir le chapitre « La logique de Łukasiewicz » de la logique « Logiques multivaluées »." },
            { titre: "Gödel G∞", t: "⊗ = ∧ = min ; a → b = 1 si a ≤ b, sinon b ; ¬a vaut 1 si a = 0, sinon 0. Contraction valide ($p → p ⊗ p$). C'est la logique **intuitionniste augmentée de la prélinéarité**, appelée aussi LC (Dummett, 1959 ; voir le chapitre « Gödel, Post et les logiques à n valeurs » de la logique « Logiques multivaluées »). Elle ne dépend que de l'ordre des degrés." },
            { titre: "Produit Π", t: "⊗ = a × b ; a → b = 1 si a ≤ b, sinon b / a ; même négation que Gödel. Hájek, Esteva et Godo (1996) l'axiomatisent ; l'identité $¬(p ∧ ¬p)$ y est valide. C'est la logique où les degrés se multiplient comme des probabilités indépendantes." },
          ],
        },
        {
          b: "p",
          t: "Pour Gödel, les opérateurs forts $⊗$ et $⊕$ coïncident avec $∧$ et $∨$. Pour les deux autres logiques, ils en diffèrent, et c'est ce qui les rend intéressantes : en Łukasiewicz, $p ⊗ p$ perd de la valeur à chaque répétition, ce qui permet de **compter les ressources** (un air de famille avec la logique linéaire de Girard, 1987).",
        },
        {
          b: "floue",
          formule: "p → p ⊗ p",
          variables: { p: 0.5 },
          legende: "La contraction p → (p ⊗ p) : elle vaut 1 en Gödel (min(p, p) = p), 0,5 pour Łukasiewicz (0,5 ⊗ 0,5 = 0, donc 1 − 0,5 + 0 = 0,5) et 0,5 pour le produit (0,25 / 0,5). Elle caractérise Gödel parmi les trois.",
        },
        {
          b: "h",
          t: "Ce qui sépare les trois logiques",
        },
        {
          b: "cartes",
          items: [
            { titre: "Valide en Ł seulement", t: "$¬¬p → p$ ; $(¬p → ¬q) → (q → p)$ ; $p ⊕ ¬p$ ; $((p → q) → q) → ((q → p) → p)$ (la double formulation du maximum). Tout repose sur l'involutivité de 1 − x." },
            { titre: "Valide en G seulement", t: "$p → p ⊗ p$ (contraction) ; $p ∧ q → p ⊗ q$ ; $p ∧ (p → q) → q$. Rappelle la logique intuitionniste, sans copies perdues." },
            { titre: "Valide en G et en Π, pas en Ł", t: "$¬(p ∧ ¬p)$ (non-contradiction avec ∧) ; $¬p ∨ ¬¬p$ (tiers exclu faible ; Gödel et Jankov) ; $¬(p ⊗ q) → ¬p ∨ ¬q$." },
            { titre: "Valide en Ł, G et Π (et démontrable dans BL)", t: "$p → p$ ; $p ∧ q → p$ ; $(p → q) ∨ (q → p)$ ; $p ⊗ (p → q) → q$ ; $(p → q) → (¬q → ¬p)$ ; $¬(p ⊗ ¬p)$ ; $p → ¬¬p$ ; la curryfication $(p ⊗ q → r) → (p → (q → r))$." },
            { titre: "Valide dans aucune des trois", t: "Le tiers exclu $p ∨ ¬p$ (pour p = 1/2, il vaut 1/2 dans chacune) ; et $(p → q) ∨ (q → r)$ (pour p = 1, q = 1/2, r = 0)." },
          ],
        },
        {
          b: "ex",
          titre: "Une loi qui sépare Ł de G et de Π",
          t: "La non-contradiction ∧ : $¬(p ∧ ¬p)$. Pour p = 1/2, $p ∧ ¬p$ vaut min(1/2, 1/2) = 1/2 en Łukasiewicz, donc $¬(p ∧ ¬p)$ vaut 1/2 : pas une tautologie. En Gödel et en produit, $¬p$ vaut 0 dès que p > 0, donc $p ∧ ¬p$ vaut toujours 0 et sa négation vaut 1. En revanche $¬(p ⊗ ¬p)$ est valide dans les trois logiques : en Łukasiewicz, p ⊗ (1 − p) = max(0, p + 1 − p − 1) = 0.",
        },
        {
          b: "evaluateur",
          f: "¬(p ∧ ¬p)",
        },
        {
          b: "floue",
          formule: "p ⊕ ¬p",
          variables: { p: 0.5 },
          legende: "Le « tiers exclu fort » p ⊕ ¬p vaut 1 en Łukasiewicz (min(1, p + 1 − p)) mais 0,5 pour Gödel (max(0,5 ; 0)) et pour le produit (0,5 + 0 − 0). C'est une loi propre à Łukasiewicz, qui y tient lieu de tiers exclu.",
        },
      ],
    },
    {
      id: "bl",
      titre: "La logique de base BL",
      blocs: [
        {
          b: "p",
          t: "Le chapitre précédent a montré (Mostert-Shields) que toute t-norme continue est un assemblage de Łukasiewicz, du produit et du minimum. Hájek se demande alors quelles formules sont valides **pour toutes les t-normes continues à la fois** : c'est la logique **BL** (*Basic Logic*), dont Ł, G et Π sont des extensions.",
        },
        {
          b: "def",
          titre: "le système BL",
          t: [
            "Le langage de BL a pour primitives $⊗$ (conjonction forte, notée & chez Hájek), $→$ et $⊥$. On définit : $¬φ$ comme $φ → ⊥$ ; $φ ∧ ψ$ comme $φ ⊗ (φ → ψ)$ ; $φ ∨ ψ$ comme $((φ → ψ) → ψ) ∧ ((ψ → φ) → φ)$ ; $φ ↔ ψ$ comme $(φ → ψ) ∧ (ψ → φ)$. (Ces définitions donnent bien le minimum et le maximum sur [0, 1] grâce à la divisibilité.)",
            "Les **axiomes** sont les sept schémas suivants. La seule **règle** est le *modus ponens* : de φ et de $φ → ψ$, on tire ψ.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "$(φ → ψ) → ((ψ → χ) → (φ → χ))$ (transitivité de l'implication)",
            "$φ ⊗ ψ → φ$",
            "$φ ⊗ ψ → ψ ⊗ φ$ (commutativité)",
            "$φ ⊗ (φ → ψ) → ψ ⊗ (ψ → φ)$ (divisibilité : le min est un « et » commutatif)",
            "$(φ → (ψ → χ)) → (φ ⊗ ψ → χ)$ et $(φ ⊗ ψ → χ) → (φ → (ψ → χ))$ (adjonction, forme curryfiée)",
            "$((φ → ψ) → χ) → (((ψ → φ) → χ) → χ)$ (prélinéarité : preuve par cas selon le sens de l'ordre)",
            "$⊥ → φ$",
          ],
        },
        {
          b: "rem",
          titre: "Les trois extensions comme ajouts d'un axiome",
          t: "Ł s'obtient en ajoutant $¬¬φ → φ$ ; G en ajoutant la contraction $φ → φ ⊗ φ$ ; Π en ajoutant $¬¬χ → (((φ ⊗ χ) → (ψ ⊗ χ)) → (φ → ψ))$ et $φ ∧ ¬φ → ⊥$. La logique classique est obtenue en ajoutant à BL le tiers exclu $φ ∨ ¬φ$ (ou, ce qui revient au même, en ajoutant la double négation à G).",
        },
        {
          b: "thm",
          nom: "Complétude standard (Cignoli, Esteva, Godo, Torrens, 2000)",
          t: "BL est complète pour la sémantique des **t-normes continues** : une formule est prouvable dans BL si et seulement si elle vaut 1 sous toute valuation dans [0, 1] pour toute t-norme continue. De même, Ł, G et Π sont complètes pour leurs t-normes standard, et chacune est la logique de sa t-norme sur [0, 1].",
        },
        {
          b: "histoire",
          titre: "Historique de la complétude",
          t: "Hájek (1998) montre la complétude de BL pour les **BL-algèbres** linéairement ordonnées (la sémantique algébrique générale), et conjecture la complétude standard. La conjecture est démontrée par Cignoli, Esteva, Godo et Torrens, « Basic fuzzy logic is the logic of continuous t-norms and their residua », *Soft Computing* 4 (2000), en s'appuyant sur la structure en sommes ordinales des t-normes continues (Mostert-Shields). Les complétudes de Ł (voir la logique « Logiques multivaluées »), de G (Dummett 1959) et de Π (Hájek, Esteva et Godo 1996 ; Cignoli et Torrens) sont antérieures.",
        },
        {
          b: "rem",
          titre: "MTL, la logique des t-normes continues à gauche",
          t: "Esteva et Godo (« Monoidal t-norm based logic », *Fuzzy Sets and Systems* 124, 2001) obtiennent **MTL** en retirant à BL l'axiome de divisibilité (et en prenant ∧ comme connecteur primitif, puisqu'il n'est plus définissable par ⊗ et →), de sorte qu'elle capture les t-normes **continues à gauche** (celles qui ont un résidu : voir l'adjonction du chapitre précédent). Sa complétude standard est démontrée par Jenei et Montagna (*Studia Logica* 70, 2002). On dit que MTL est la logique « de la résiduation et de la prélinéarité » : c'est la plus générale des logiques floues à implication résiduée.",
        },
      ],
    },
    {
      id: "consequence",
      titre: "Conséquence et déduction",
      blocs: [
        {
          b: "def",
          titre: "conséquence",
          t: "Soit Γ un ensemble de formules. φ est **conséquence** de Γ (pour la t-norme considérée), noté $Γ ⊨ φ$, si toute valuation qui donne à **toutes** les formules de Γ le degré 1 donne le degré 1 à φ. C'est la préservation de la vérité complète, et non du degré.",
        },
        {
          b: "ex",
          titre: "Modus ponens, et sa version graduée",
          t: "$p, p → q ⊨ q$ est valide dans les trois logiques : si $p → q$ vaut 1, alors p ≤ q ; si p vaut 1, q vaut 1. Mais ce raisonnement n'est **pas robuste** quand les prémisses ne sont que presque vraies : la conclusion n'est alors assurée qu'au degré donné par le modus ponens gradué (voir le chapitre « Normes triangulaires et implications »), ce que le bloc suivant illustre.",
        },
        {
          b: "floue",
          formule: "p ⊗ (p → q)",
          variables: { p: 0.9, q: 0.7 },
          legende: "Le degré de p ⊗ (p → q) est le minimum de p et de q (divisibilité) : 0,7 pour 0,9 et 0,7. C'est le degré que la règle garantit pour q.",
        },
        {
          b: "rem",
          titre: "Conséquence de degré",
          t: "On peut exiger davantage : que le degré de la conclusion ne soit **jamais inférieur** au plus petit des degrés des prémisses (la **conséquence préservant le degré**, étudiée pour les logiques résiduées par Bou, Esteva, Font, Gil, Godo, Torrens et Verdú, 2009 ; voir aussi le chapitre « Valeurs désignées et conséquence » de la logique « Logiques multivaluées »). Pour une théorie finie γ₁, …, γₙ, elle revient à la validité de γ₁ ∧ … ∧ γₙ → φ (avec la conjonction faible). La conséquence de ce chapitre, qui préserve seulement le degré 1, est la plus courante (Hájek, 1998).",
        },
        {
          "b": "def",
          "titre": "⊢ et φⁿ : deux signes à lire avec soin",
          "t": [
            "$Γ ⊢ φ$ se lit « φ se **dérive** de Γ » : on part des axiomes de la logique (BL, Ł, G, Π) et des formules de Γ pris comme hypothèses, et l'on applique le modus ponens. C'est une relation de **preuve**, qui se distingue de $Γ ⊨ φ$, relation de **degrés** (voir ci-dessus). Les théorèmes de complétude relient les deux ; voir le chapitre « Langage et métalangage » de la logique de la métathéorie.",
            "L'exposant de φⁿ désigne ici la **puissance forte** φ ⊗ … ⊗ φ (n fois). Il n'a rien à voir avec la traduction négative φⁿ de Gödel-Gentzen (chapitre « Traductions et propriétés » de la logique intuitionniste) : même typographie, autre emploi."
          ]
        },
        {
          b: "thm",
          nom: "Théorème de la déduction local (BL)",
          t: "Pour toute théorie Γ et formules φ, ψ : $Γ ∪ {φ} ⊢ ψ$ si et seulement s'il existe un entier n ≥ 1 tel que Γ ⊢ φⁿ → ψ, où φⁿ est la conjonction forte φ ⊗ … ⊗ φ (n fois). Il est **local** : l'entier n dépend de la démonstration. Pour Gödel, φⁿ équivaut à φ et on retrouve le théorème de la déduction ordinaire. (Pour les logiques finies Łn, l'entier n est connu d'avance et la preuve y est complète : voir le chapitre « Valeurs désignées et conséquence » de la logique « Logiques multivaluées ».)",
        },
        {
          b: "ex",
          titre: "La déduction échoue en version simple",
          t: "Dans la logique de Łukasiewicz, $p ⊨ p ⊗ p$ (si p vaut 1, $p ⊗ p$ vaut 1), mais $p → p ⊗ p$ n'est **pas** une tautologie : pour p = 1/2, elle vaut 1/2. Il faut n = 2 : $p ⊗ p → p ⊗ p$ est valide. Même chose pour le produit. Cet échec est la contrepartie de la sensibilité aux ressources de ces logiques.",
        },
        {
          b: "p",
          t: "La conséquence de Ł∞ n'est pas **compacte** : un ensemble infini de formules peut avoir une conséquence que n'a aucune de ses parties finies. Or une démonstration n'utilise qu'un nombre fini de prémisses : la **complétude forte** (pour des théories infinies) échoue donc pour Ł∞ avec la sémantique standard [0, 1]. Ce qu'on a, c'est la **complétude standard finie forte** : pour une théorie **finie** Γ, $Γ ⊢ φ$ si et seulement si $Γ ⊨ φ$ dans la sémantique des t-normes continues (BL) ou de la t-norme considérée (Ł, G, Π).",
        },
        {
          b: "thm",
          nom: "Non-compacité de Ł∞",
          t: "Notons *n·p* la disjonction forte de *n* copies de $p$ (par exemple *2·p* est $p ⊕ p$) : elle vaut *min(1, n·a)* quand $p$ vaut *a*. Posons *γₙ = p → ¬((n − 1)·p)* pour *n ≥ 2* (*γ₂* est $p → ¬p$). Alors l'ensemble des *γₙ* a pour conséquence $¬p$ dans Ł∞, mais aucune de ses parties finies n'a $¬p$ pour conséquence.",
          preuve: "Soit *a* le degré de $p$. *γₙ* vaut 1 si et seulement si *a ≤ 1 − min(1, (n − 1)a)*. Si *(n − 1)a < 1*, cela dit *na ≤ 1* ; si *(n − 1)a ≥ 1*, cela dit *a ≤ 0*, impossible puisque alors *a > 0*. Donc *γₙ* vaut 1 exactement quand *a ≤ 1/n*. Toutes les *γₙ* valent 1 si et seulement si *a ≤ 1/n* pour tout *n*, c'est-à-dire *a = 0*, et $¬p$ vaut alors 1 : c'est la conséquence. Mais une partie finie est contenue dans {*γ₂*, …, *γN*} : la valuation *a = 1/N* donne 1 à toutes ses formules et seulement *1 − 1/N < 1* à $¬p$. Cette valuation n'existe que parce que l'échelle est infinie et continue ; sur une échelle finie, la conséquence est compacte (voir le chapitre « Valeurs désignées et conséquence » de la logique « Logiques multivaluées »).",
        },
      ],
    },
    {
      id: "metatheorie",
      titre: "Décidabilité, McNaughton, liens avec la logique classique",
      blocs: [
        {
          b: "thm",
          nom: "Décidabilité et complexité",
          t: "Les ensembles de tautologies de Ł∞, de G∞, de Π et de BL sont **décidables**. Celui de chacune des trois logiques de base est de plus **coNP-complet** : décider si une formule est une tautologie est exactement aussi difficile que décider la tautologie classique. Le résultat est de Mundici (1987) pour Łukasiewicz, de Hájek (1998) pour les autres.",
        },
        {
          b: "p",
          t: "Pour Gödel, il suffit d'examiner une valuation par **ordre faible** des variables entre 0 et 1, parce que toutes les opérations sont invariantes par toute bijection croissante de [0, 1] qui fixe 0 et 1 : il y a 3 ordres pour une variable, 11 pour deux, 51 pour trois. Pour Łukasiewicz, on découpe [0, 1]ⁿ en cellules polyédrales sur lesquelles la formule est affine, et on résout des problèmes de programmation linéaire.",
        },
        {
          b: "thm",
          nom: "Théorème de McNaughton (1951)",
          t: "Une fonction *f* de [0, 1]ⁿ dans [0, 1] est définie par une formule de Łukasiewicz à *n* variables si et seulement si elle est **continue** et **affine par morceaux à coefficients entiers** : il y a un nombre fini de polynômes de degré 1 à coefficients entiers, et en chaque point *f* coïncide avec l'un d'eux.",
          preuve: "Esquisse. Sens direct, par récurrence sur la formule : une variable est une fonction coordonnée ; $¬$ et $→$ composent les fonctions précédentes avec *1 − x* et *min(1, 1 − x + y)*, qui sont continues et affines par morceaux à coefficients entiers, et cette classe est stable par composition. Sens réciproque, plus difficile : une fonction continue affine par morceaux est un maximum de minima de ses morceaux affines, tronqués à [0, 1] ; le max et le min sont $∨$ et $∧$, et il reste à définir chaque morceau tronqué, ce qu'on ne peut pas faire terme à terme, car les troncatures intermédiaires de $⊕$ fausseraient la somme. McNaughton y parvient en découpant le cube en cellules ; la preuve moderne, par les MV-algèbres, est de Mundici (1994).",
        },
        {
          b: "p",
          t: "C'est ce qui justifie la méthode des cellules affines de la décidabilité : sur chaque cellule polyédrale, la formule est une fonction affine, et décider si elle vaut 1 partout revient à résoudre des problèmes de programmation linéaire. Le chapitre « La logique de Łukasiewicz » de la logique « Logiques multivaluées » en tire les exemples propres à Ł3 et Łn."
        },
        {
          b: "thm",
          nom: "Sous-logiques de la logique classique",
          t: "Chacun des connecteurs ¬, ∧, ∨, →, ↔, ⊗, ⊕ de chaque logique prend, sur les degrés 0 et 1, les valeurs de la logique classique. Toute tautologie de Ł, de G ou de Π est donc une tautologie classique ; la réciproque est fausse (le tiers exclu). Ajouter à l'une des trois (ou à BL) le tiers exclu donne exactement la logique classique.",
        },
        {
          b: "ex",
          titre: "Le théorème de Glivenko",
          t: "En logique intuitionniste, si φ est une tautologie classique, alors $¬¬φ$ est prouvable (Glivenko, 1929). Ceci reste vrai en logique de Gödel et en logique du produit : $¬¬(p ∨ ¬p)$ y est valide. Mais pas en Łukasiewicz : $¬¬(p ∨ ¬p)$ vaut max(p, 1 − p), qui est 1/2 pour p = 1/2. La négation de Łukasiewicz, involutive, ne neutralise pas une double négation.",
        },
        {
          b: "rem",
          titre: "Aller plus loin",
          t: [
            "**Constantes de vérité** : Pavelka (1979) puis Novák, Hájek et Godo ajoutent à la logique une constante pour chaque rationnel de [0, 1] (avec la constante pour 0,7, la phrase « 0,7 → φ » dit que φ vaut au moins 0,7) : c'est la logique **graduée** de la preuve.",
            "**Projection Δ** (Baaz, 1996) : l'opérateur qui envoie 1 sur 1 et tout autre degré sur 0, c'est-à-dire un « interrupteur » vers le net.",
            "**Premier ordre** : BL∀ et ses extensions ; la logique de Łukasiewicz du premier ordre n'est pas récursivement axiomatisable (Scarpellini, 1962).",
          ],
        },
        {
          b: "retenir",
          titre: "À retenir",
          t: [
            "Une tautologie floue vaut 1 sous toute valuation ; $p ∨ ¬p$ n'en est une dans aucune des trois logiques de base.",
            "Ł, G, Π sont trois extensions de BL : Ł ajoute la double négation, G la contraction, Π un axiome de simplification et la non-contradiction.",
            "BL est la logique des t-normes continues (complétude standard : Cignoli, Esteva, Godo, Torrens, 2000) ; MTL, celle des t-normes continues à gauche (Esteva et Godo 2001 ; Jenei et Montagna 2002).",
            "La conséquence préserve le degré 1 ; le théorème de la déduction y est local ; Ł∞ n'est pas compacte.",
            "Les tautologies sont décidables, coNP-complètes. Le cas fini de Ł est celui de la logique multivaluée de Łukasiewicz.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "l1", niveau: 1, notions: ["etroit"], type: "qcm",
      question: "Qu'est-ce que la logique floue « au sens étroit » selon Zadeh ?",
      options: [
        { t: "Un système logique de raisonnement approximatif, extension des logiques multivaluées", juste: true, pourquoi: "C'est le sens étroit : la logique elle-même." },
        { t: "L'ensemble des applications industrielles du flou", pourquoi: "Cela relève du sens large." },
        { t: "La théorie des probabilités", pourquoi: "Les degrés ne sont pas des probabilités." },
        { t: "La logique classique à deux valeurs", pourquoi: "Elle est bivalente." },
      ],
    },
    {
      id: "l2", niveau: 1, notions: ["semantique"], type: "vraifaux",
      affirmation: "Une formule est une tautologie de la logique floue si son degré vaut 1 sous toute valuation.",
      juste: true,
      pourquoi: "Seul le degré 1 est désigné ; « presque vrai » ne suffit pas.",
    },
    {
      id: "l3", niveau: 1, notions: ["semantique", "comparaison"], type: "vraifaux",
      affirmation: "$p ∨ ¬p$ est une tautologie de la logique de Gödel.",
      juste: false,
      pourquoi: "Pour p = 1/2, ¬p vaut 0 et p ∨ ¬p vaut max(1/2, 0) = 1/2. Le tiers exclu échoue dans les trois logiques.",
    },
    {
      id: "l4", niveau: 2, notions: ["lukasiewicz"], type: "floue",
      tnorme: "lukasiewicz", formule: "p ⊗ p", valuation: { p: 0.6 },
      consigne: "Calcule la conjonction forte de p avec elle-même, pour p = 0,6, dans Łukasiewicz.",
    },
    {
      id: "l5", niveau: 2, notions: ["godel"], type: "floue",
      tnorme: "godel", formule: "¬¬p", valuation: { p: 0.3 },
      consigne: "Calcule la double négation de Gödel pour p = 0,3.",
    },
    {
      id: "l6", niveau: 2, notions: ["lukasiewicz", "semantique"], type: "floue",
      tnorme: "lukasiewicz", formule: "p ∨ ¬p", valuation: { p: 0.2 },
      consigne: "Calcule le « tiers exclu » pour p = 0,2 dans Łukasiewicz.",
    },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "signes-consequence"
      ],
      "type": "qcm",
      "question": "Quelle est la différence entre Γ ⊢ φ et Γ ⊨ φ dans une logique floue ?",
      "options": [
        {
          "t": "⊢ : φ se dérive de Γ par un calcul ; ⊨ : toute valuation qui donne le degré 1 à Γ le donne à φ",
          "juste": true,
          "pourquoi": "L'un parle de preuves, l'autre de degrés. La complétude (pour les théories finies) les rapproche."
        },
        {
          "t": "⊢ est la conséquence de degrés, ⊨ la dérivation",
          "pourquoi": "C'est l'inverse."
        },
        {
          "t": "Aucune : ce sont deux notations du même fait",
          "pourquoi": "Ce sont deux notions distinctes, qui ne coïncident que par la complétude."
        },
        {
          "t": "⊢ ne s'emploie jamais en logique floue",
          "pourquoi": "On l'emploie, par exemple dans le théorème de la déduction local."
        }
      ]
    },
    {
      id: "l7", niveau: 3, notions: ["produit", "comparaison"], type: "floue",
      tnorme: "produit", formule: "¬(p ∧ ¬p)", valuation: { p: 0.5 },
      consigne: "Calcule la non-contradiction ∧ pour le produit, p = 0,5.",
    },
    {
      id: "l8", niveau: 3, notions: ["lukasiewicz", "comparaison"], type: "floue",
      tnorme: "lukasiewicz", formule: "¬(p ∧ ¬p)", valuation: { p: 0.5 },
      consigne: "La même non-contradiction dans Łukasiewicz, p = 0,5.",
    },
    {
      id: "l9", niveau: 3, notions: ["lukasiewicz", "comparaison"], type: "floue",
      tnorme: "lukasiewicz", formule: "p → p ⊗ p", valuation: { p: 0.75 },
      consigne: "La contraction pour p = 0,75, dans Łukasiewicz.",
    },
    {
      id: "l10", niveau: 3, notions: ["produit", "comparaison"], type: "floue",
      tnorme: "produit", formule: "p → p ⊗ p", valuation: { p: 0.5 },
      consigne: "La contraction pour le produit, p = 0,5.",
    },
    {
      id: "l11", niveau: 3, notions: ["lukasiewicz", "comparaison"], type: "floue",
      tnorme: "lukasiewicz", formule: "¬(p ⊗ ¬p)", valuation: { p: 0.3 },
      consigne: "Non-contradiction avec ⊗, p = 0,3, Łukasiewicz.",
    },
    {
      id: "l12", niveau: 2, notions: ["comparaison", "lukasiewicz"], type: "qcm",
      question: "Laquelle de ces formules est valide dans la logique de Łukasiewicz mais ni dans celle de Gödel ni dans celle du produit ?",
      options: [
        { t: "$¬¬p → p$", juste: true, pourquoi: "Elle repose sur l'involutivité de ¬ (1 − x), propre à Łukasiewicz. Pour p = 1/2, en Gödel, ¬¬p vaut 1 et ¬¬p → p vaut 1/2." },
        { t: "$p → p$", pourquoi: "Elle est valide partout." },
        { t: "$(p → q) ∨ (q → p)$", pourquoi: "Prélinéarité : valide dans les trois." },
        { t: "$¬p ∨ ¬¬p$", pourquoi: "Valide en Gödel et en produit, non en Łukasiewicz." },
      ],
    },
    {
      id: "l13", niveau: 3, notions: ["comparaison", "godel"], type: "qcm",
      question: "Quelle formule caractérise Gödel parmi les trois logiques (valide en G, mais ni en Ł, ni en Π) ?",
      options: [
        { t: "$p → p ⊗ p$ (contraction)", juste: true, pourquoi: "En Gödel, ⊗ = min, donc p ⊗ p = p ; en Ł et en Π, p ⊗ p < p pour p intermédiaire." },
        { t: "$¬¬p → p$", pourquoi: "C'est Łukasiewicz." },
        { t: "$p ⊕ ¬p$", pourquoi: "C'est Łukasiewicz." },
        { t: "$p → p$", pourquoi: "Valide partout." },
      ],
    },
    {
      "id": "sg2",
      "niveau": 3,
      "notions": [
        "signes-consequence"
      ],
      "type": "vraifaux",
      "affirmation": "Dans le théorème de la déduction local de BL, l'exposant de φⁿ est la traduction négative de Gödel-Gentzen de φ.",
      "juste": false,
      "pourquoi": "Ici φⁿ est la conjonction forte de n copies de φ ; la traduction négative est un autre emploi de la même typographie, en logique intuitionniste."
    },
    {
      id: "l14", niveau: 4, notions: ["comparaison"], type: "qcm",
      question: "Pour p = 1/2, laquelle de ces formules vaut 1 dans Gödel et dans le produit, mais 1/2 dans Łukasiewicz ?",
      options: [
        { t: "$¬p ∨ ¬¬p$", juste: true, pourquoi: "Gödel et produit : ¬¬p = 1, donc le maximum vaut 1. Łukasiewicz : max(1/2, 1/2) = 1/2." },
        { t: "$p ∨ ¬p$", pourquoi: "Elle vaut 1/2 dans les trois." },
        { t: "$p → p$", pourquoi: "Elle vaut 1 dans les trois." },
        { t: "$p ⊕ ¬p$", pourquoi: "Elle vaut 1 en Łukasiewicz, 1/2 ailleurs : le contraire." },
      ],
    },
    {
      id: "l15", niveau: 3, notions: ["semantique"], type: "vraifaux",
      affirmation: "La prélinéarité $(p → q) ∨ (q → p)$ est une tautologie des trois logiques de base.",
      juste: true,
      pourquoi: "L'ordre de [0, 1] est total : l'un des deux sens de l'implication vaut 1, donc le maximum vaut 1.",
    },
    {
      id: "l16", niveau: 2, notions: ["bl"], type: "qcm",
      question: "Quelle est la règle d'inférence de BL ?",
      options: [
        { t: "Le modus ponens uniquement", juste: true, pourquoi: "Hájek : sept schémas d'axiomes et le modus ponens." },
        { t: "Le modus ponens et la généralisation", pourquoi: "La généralisation relève du premier ordre." },
        { t: "La coupure", pourquoi: "C'est une règle du calcul des séquents." },
        { t: "La nécessitation", pourquoi: "C'est une règle modale." },
      ],
    },
    {
      id: "l17", niveau: 3, notions: ["bl"], type: "qcm",
      question: "Quel axiome de BL garantit que ∧ défini par $φ ⊗ (φ → ψ)$ est commutatif (divisibilité) ?",
      options: [
        { t: "$φ ⊗ (φ → ψ) → ψ ⊗ (ψ → φ)$", juste: true, pourquoi: "C'est l'axiome de divisibilité : il donne la commutativité de la conjonction faible." },
        { t: "$⊥ → φ$", pourquoi: "C'est ex falso." },
        { t: "$φ ⊗ ψ → φ$", pourquoi: "C'est l'élimination de la conjonction forte." },
        { t: "$(φ → ψ) → ((ψ → χ) → (φ → χ))$", pourquoi: "C'est la transitivité." },
      ],
    },
    {
      id: "l18", niveau: 3, notions: ["bl", "lukasiewicz"], type: "qcm",
      question: "Quel axiome ajoute-t-on à BL pour obtenir la logique de Łukasiewicz ?",
      options: [
        { t: "$¬¬φ → φ$", juste: true, pourquoi: "Elle exprime l'involutivité de la négation." },
        { t: "$φ → φ ⊗ φ$", pourquoi: "C'est la contraction : Gödel." },
        { t: "$φ ∨ ¬φ$", pourquoi: "Cela donne la logique classique." },
        { t: "Aucun", pourquoi: "BL est strictement plus faible que Ł." },
      ],
    },
    {
      id: "l19", niveau: 3, notions: ["godel", "bl"], type: "qcm",
      question: "Quelle est la logique de Gödel G∞ en termes de logique intuitionniste ?",
      options: [
        { t: "La logique intuitionniste augmentée de la prélinéarité $(p → q) ∨ (q → p)$ (LC de Dummett)", juste: true, pourquoi: "Dummett (1959) : LC est la logique de la chaîne [0, 1] de Gödel." },
        { t: "La logique intuitionniste sans l'implication", pourquoi: "L'implication y figure." },
        { t: "La logique classique", pourquoi: "Elle est plus faible que la logique classique." },
        { t: "La logique minimale", pourquoi: "Elle contient la logique intuitionniste." },
      ],
    },
    {
      id: "l20", niveau: 3, notions: ["completude"], type: "vraifaux",
      affirmation: "La complétude de BL pour les t-normes continues (sémantique standard) a été démontrée par Hájek lui-même dans son livre de 1998.",
      juste: false,
      pourquoi: "Hájek (1998) la conjecture après avoir montré la complétude algébrique ; la preuve est de Cignoli, Esteva, Godo et Torrens (2000).",
    },
    {
      id: "l21", niveau: 3, notions: ["mtl"], type: "qcm",
      question: "De quelle t-norme parle MTL (Esteva et Godo, 2001) ?",
      options: [
        { t: "Toute t-norme continue à gauche, sans divisibilité", juste: true, pourquoi: "MTL retire à BL la divisibilité ; la continuité à gauche suffit à l'existence du résidu." },
        { t: "Seulement les t-normes strictes", pourquoi: "MTL est plus générale." },
        { t: "Seulement le minimum", pourquoi: "C'est Gödel." },
        { t: "Les t-normes non associatives", pourquoi: "Les t-normes sont toujours associatives." },
      ],
    },
    {
      id: "l22", niveau: 4, notions: ["mtl", "completude"], type: "vraifaux",
      affirmation: "La complétude standard de MTL (pour les t-normes continues à gauche) est due à Jenei et Montagna (2002).",
      juste: true,
      pourquoi: "Studia Logica 70 (2002) ; elle confirme la conjecture d'Esteva et Godo.",
    },
    {
      id: "l23", niveau: 2, notions: ["consequence"], type: "qcm",
      question: "Que veut dire $Γ ⊨ φ$ dans la logique floue (sens usuel) ?",
      options: [
        { t: "Toute valuation qui donne le degré 1 à chaque formule de Γ donne le degré 1 à φ", juste: true, pourquoi: "C'est la préservation de la vérité complète." },
        { t: "Le degré de φ est au moins la moyenne de celui des formules de Γ", pourquoi: "Aucune moyenne n'intervient." },
        { t: "Toute valuation qui rend Γ fausse rend φ fausse", pourquoi: "Ce n'est pas la définition." },
        { t: "φ est une tautologie", pourquoi: "C'est la conséquence à partir d'un ensemble vide." },
      ],
    },
    {
      id: "l24", niveau: 4, notions: ["consequence", "lukasiewicz"], type: "vraifaux",
      affirmation: "Dans Łukasiewicz, $p ⊨ p ⊗ p$ est valide, mais $p → p ⊗ p$ n'est pas une tautologie.",
      juste: true,
      pourquoi: "Si p = 1, p ⊗ p = 1. Mais pour p = 1/2, p → p ⊗ p vaut min(1, 1 − 1/2 + 0) = 1/2. Le théorème de la déduction n'est que local.",
    },
    {
      id: "l25", niveau: 4, notions: ["consequence"], type: "qcm",
      question: "Que dit le théorème de la déduction local de BL ?",
      options: [
        { t: "$Γ ∪ {φ} ⊢ ψ$ ssi Γ ⊢ φⁿ → ψ pour un certain n", juste: true, pourquoi: "On doit utiliser la prémisse un nombre fini de fois." },
        { t: "$Γ ∪ {φ} ⊢ ψ$ ssi $Γ ⊢ φ → ψ$", pourquoi: "Faux pour Ł et Π : p ⊨ p ⊗ p mais p → p ⊗ p n'est pas valide." },
        { t: "La déduction est impossible", pourquoi: "Elle existe, sous cette forme." },
        { t: "n est le même pour toutes les preuves", pourquoi: "n dépend de la preuve : c'est un théorème local." },
      ],
    },
    {
      id: "l26", niveau: 4, notions: ["compacite"], type: "vraifaux",
      affirmation: "Pour Ł∞, la complétude forte (théories infinies) échoue : la relation de démonstration est finitaire, alors que la conséquence sémantique ne l'est pas.",
      juste: true,
      pourquoi: "Une démonstration n'emploie qu'un nombre fini de prémisses. Si ⊢ et ⊨ coïncidaient pour toutes les théories, la conséquence de Ł∞ serait donc finitaire ; or elle ne l'est pas (voir la logique « Logiques multivaluées »).",
    },
    {
      id: "l27", niveau: 5, notions: ["compacite", "completude"], type: "qcm",
      question: "Quelle est la forme de complétude la plus forte que BL possède pour la sémantique des t-normes continues ?",
      options: [
        { t: "Pour toute théorie finie Γ : Γ ⊢ φ si et seulement si Γ ⊨ φ", juste: true, pourquoi: "C'est la complétude standard finie forte (Cignoli, Esteva, Godo, Torrens, 2000)." },
        { t: "Pour toute théorie Γ, même infinie : Γ ⊢ φ si et seulement si Γ ⊨ φ", pourquoi: "Elle échoue : la démonstration est finitaire, pas la conséquence (cas de Ł∞, extension de BL)." },
        { t: "Aucune : BL n'est pas complète pour les t-normes continues", pourquoi: "C'est justement le théorème de 2000." },
        { t: "Seulement pour la t-norme de Łukasiewicz", pourquoi: "BL est complète pour toutes les t-normes continues à la fois." },
      ],
    },
    {
      id: "l28", niveau: 3, notions: ["consequence"], type: "floue",
      tnorme: "lukasiewicz", formule: "p ⊗ (p → q)", valuation: { p: 0.8, q: 0.6 },
      consigne: "Quel degré le modus ponens garantit-il pour q si p vaut 0,8 et q 0,6 (c'est la valeur de p ⊗ (p → q)) ?",
    },
    {
      id: "l29", niveau: 4, notions: ["decision"], type: "nombre",
      question: "Pour la logique de Gödel, combien d'ordres faibles des deux variables p et q entre 0 et 1 faut-il examiner pour décider une formule en p, q ?",
      reponse: 11,
      pourquoi: "Chaque variable est 0, 1 ou intermédiaire, et les intermédiaires sont rangés : 3 ordres pour une variable, 11 pour deux (51 pour trois).",
    },
    {
      id: "l31", niveau: 4, notions: ["decision"], type: "vraifaux",
      affirmation: "L'ensemble des tautologies de Ł∞ est décidable et coNP-complet.",
      juste: true,
      pourquoi: "Mundici (1987) : décider si une formule peut prendre un degré inférieur à 1 est NP-complet, donc décider la tautologie est coNP-complet.",
    },
    {
      id: "l32", niveau: 3, notions: ["classique"], type: "vraifaux",
      affirmation: "Toute tautologie de Łukasiewicz, de Gödel ou du produit est une tautologie classique.",
      juste: true,
      pourquoi: "Sur {0, 1}, les connecteurs prennent les valeurs classiques : une formule de degré 1 sur [0, 1] l'est a fortiori sur {0, 1}. La réciproque est fausse (p ∨ ¬p).",
    },
    {
      id: "l33", niveau: 4, notions: ["classique", "godel"], type: "qcm",
      question: "Pour quelles logiques de base la formule $¬¬(p ∨ ¬p)$ est-elle valide ?",
      options: [
        { t: "Gödel et produit, pas Łukasiewicz", juste: true, pourquoi: "En Gödel et en produit, ¬¬q = 1 dès que q > 0, et p ∨ ¬p est toujours positif ; en Łukasiewicz, ¬¬q = q, et p ∨ ¬p vaut 1/2 pour p = 1/2." },
        { t: "Łukasiewicz seulement", pourquoi: "C'est l'inverse." },
        { t: "Les trois", pourquoi: "Elle n'est pas valide en Łukasiewicz." },
        { t: "Aucune", pourquoi: "Elle est valide en Gödel et en produit (théorème de Glivenko)." },
      ],
    },
    {
      id: "l34", niveau: 2, notions: ["etroit", "bl"], type: "qcm",
      question: "Quel ouvrage de 1998 fonde l'étude mathématique des logiques floues au sens étroit et y introduit la logique BL ?",
      options: [
        { t: "Hájek, Metamathematics of Fuzzy Logic", juste: true, pourquoi: "Hájek y présente BL et ses extensions Ł, G, Π." },
        { t: "Zadeh, « Fuzzy sets »", pourquoi: "Cet article (1965) fonde les ensembles flous, non une logique mathématique du flou." },
        { t: "Gottwald, A Treatise on Many-Valued Logics", pourquoi: "Cet ouvrage date de 2001." },
        { t: "Elkan, « The paradoxical success of fuzzy logic »", pourquoi: "C'est une critique de 1993, non une axiomatisation." },
      ],
    },
  ],
};
