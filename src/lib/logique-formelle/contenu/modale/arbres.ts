import type { Chapitre, ModeleSaisi } from "../types";

/* Les modèles lus sur des branches ouvertes, réutilisés dans le cours et dans les exercices. */

/** Lu sur l'arbre de ¬(□(p ∨ q) → □p ∨ □q) en K : w0 voit w1 (q) et w2 (p). */
const fourche: ModeleSaisi = {
  mondes: ["w0", "w1", "w2"],
  relations: { "": [["w0", "w1"], ["w0", "w2"]] },
  valuation: { p: ["w2"], q: ["w1"] },
};

/** Lu sur l'arbre de ¬(◇p ∧ ◇q → ◇(p ∧ q)) en K : p seulement en w1, q seulement en w2. */
const deuxTemoins: ModeleSaisi = {
  mondes: ["w0", "w1", "w2"],
  relations: { "": [["w0", "w1"], ["w0", "w2"]] },
  valuation: { p: ["w1"], q: ["w2"] },
};

/** Lu sur l'arbre de ¬(□p → p) en K : un seul monde, sans successeur, où p est fausse. */
const impasse: ModeleSaisi = { mondes: ["w0"], relations: { "": [] }, valuation: { p: [] } };

/** Lu sur l'arbre de ¬(p → □◇p) en T : w0 et w1 sont réflexifs, w0 voit w1, p est vraie en w0 seulement. */
const reflexifSansRetour: ModeleSaisi = {
  mondes: ["w0", "w1"],
  relations: { "": [["w0", "w0"], ["w0", "w1"], ["w1", "w1"]] },
  valuation: { p: ["w0"] },
};

/** Lu sur l'arbre de ¬(□p → □□p) en T : une chaîne réflexive w0, w1, w2, p vraie en w0 et w1. */
const chaineReflexive: ModeleSaisi = {
  mondes: ["w0", "w1", "w2"],
  relations: { "": [["w0", "w0"], ["w0", "w1"], ["w1", "w1"], ["w1", "w2"], ["w2", "w2"]] },
  valuation: { p: ["w0", "w1"] },
};

/** Lu sur l'arbre de ¬(◇p → □◇p) en S4 : w0 voit w1 (p) et w2, relation réflexive et transitive. */
const s4Sans5: ModeleSaisi = {
  mondes: ["w0", "w1", "w2"],
  relations: { "": [["w0", "w0"], ["w0", "w1"], ["w0", "w2"], ["w1", "w1"], ["w2", "w2"]] },
  valuation: { p: ["w1"] },
};

/** Lu sur l'arbre de ◇q ∧ □◇q en K4 : w0 voit w1, qui se voit lui-même. */
const boucle: ModeleSaisi = {
  mondes: ["w0", "w1"],
  relations: { "": [["w0", "w1"], ["w1", "w1"]] },
  valuation: { q: ["w1"] },
};

/** Lu sur l'arbre de ¬(□◇p → ◇□p) en S4 : cinq mondes, réflexifs et transitifs. */
const mckinsey: ModeleSaisi = {
  mondes: ["w0", "w1", "w2", "w3", "w4"],
  relations: {
    "": [
      ["w0", "w0"], ["w0", "w1"], ["w0", "w2"], ["w0", "w3"], ["w0", "w4"],
      ["w1", "w1"], ["w1", "w3"],
      ["w2", "w2"], ["w2", "w4"],
      ["w3", "w1"], ["w3", "w3"],
      ["w4", "w2"], ["w4", "w4"],
    ],
  },
  valuation: { p: ["w1", "w4"] },
};

/** Lu sur l'arbre de ¬(□p → □□p) en K5 : w0 voit w1 ; w1 et w2 se voient tous deux et se voient eux-mêmes ; w0 n'est vu de personne. */
const k5Sans4: ModeleSaisi = {
  mondes: ["w0", "w1", "w2"],
  relations: { "": [["w0", "w1"], ["w1", "w1"], ["w1", "w2"], ["w2", "w1"], ["w2", "w2"]] },
  valuation: { p: ["w1"] },
};

export const arbres: Chapitre = {
  id: "arbres",
  titre: "Les arbres modaux",
  resume: "Arbres à mondes étiquetés pour K, T, B, S4, S5 : règles, fermeture, contre-modèles, terminaison.",
  notions: [
    { id: "refutation", nom: "Prouver en réfutant : partir de la négation au monde w0" },
    { id: "etiquettes", nom: "Formules étiquetées et lignes d'accessibilité" },
    { id: "regles-prop", nom: "Les règles propositionnelles dans un monde" },
    { id: "regle-boite", nom: "La règle □ : propager aux mondes accessibles" },
    { id: "regle-diamant", nom: "La règle ◇ : créer un monde neuf" },
    { id: "fermeture", nom: "Fermeture d'une branche et d'un arbre" },
    { id: "contre-modele", nom: "Lire un contre-modèle sur une branche ouverte" },
    { id: "strategie", nom: "Conduire un arbre : ordre des règles et erreurs fréquentes" },
    { id: "regles-cadre", nom: "Les règles de cadre : T, D, B, 4, 5" },
    { id: "systemes-arbres", nom: "Un arbre par système : K, T, B, S4, S5 et les autres" },
    { id: "terminaison", nom: "Terminaison des arbres" },
    { id: "blocage", nom: "Le blocage dans les systèmes transitifs et sériels" },
    { id: "consequence-arbre", nom: "Conséquence locale par les arbres" },
    { id: "correction-arbre", nom: "Correction de la méthode des arbres" },
    { id: "completude-arbre", nom: "Complétude de la méthode des arbres" },
    { id: "histoire-arbres", nom: "Origines : Beth, Hintikka, Kripke, Fitting" },
    { id: "lire-arbre", nom: "Lire un arbre : numéros, justifications, croix et ronds" },
  ],
  sections: [
    {
      id: "principe",
      titre: "Prouver en réfutant",
      blocs: [
        {
          b: "p",
          t: "La sémantique de Kripke dit ce que veut dire « valide » : vraie en tout monde de tout modèle. Mais elle ne dit pas comment s'en assurer, car il y a une infinité de modèles. Les **arbres** (on dit aussi **tableaux**) donnent une procédure mécanique. On suppose que la formule est **fausse** quelque part, et l'on essaie de construire, pas à pas, un modèle qui le réalise. Si la construction échoue de toutes les façons possibles, il n'y a aucun contre-modèle : la formule est valide. Si elle réussit, le modèle construit est précisément le contre-modèle cherché. C'est ainsi qu'on vérifie qu'un emploi du temps est impossible : on essaie de le remplir ; si toutes les tentatives échouent, il est impossible, et si l'une réussit, on tient un exemple.",
        },
        {
          b: "p",
          t: "Si tu connais la méthode des arbres de la logique propositionnelle (voir le chapitre « La méthode des arbres » de la logique propositionnelle), tu en connais déjà la moitié : les règles pour $¬$, $∧$, $∨$, $→$ et $↔$ sont les mêmes. Il faut seulement apprendre à s'en servir **monde par monde**, et ajouter deux règles, une pour $□$ et une pour $◇$. Pour les systèmes plus forts que K, une règle de plus par propriété de l'accessibilité.",
        },
        {
          b: "def",
          titre: "formule étiquetée, ligne d'accessibilité",
          t: [
            "Une **formule étiquetée** est une formule accompagnée d'un monde. On l'écrit « $φ$, w » et on la lit « $φ$ est vraie au monde w ». Les noms de mondes sont w0, w1, w2…",
            "Une **ligne d'accessibilité** s'écrit « w R v » et se lit « le monde v est accessible depuis le monde w », comme dans le chapitre « La sémantique de Kripke ».",
            "Un **arbre** est un arbre de lignes de ces deux sortes. Une **branche** est un chemin de la racine à une feuille : elle représente un modèle en cours de construction. Une branche qui se divise en deux représente deux possibilités entre lesquelles on ne sait pas encore choisir.",
          ],
        },
        {
          b: "def",
          titre: "départ d'un arbre",
          t: "Pour tester la validité de $φ$, on écrit à la racine la ligne « $¬φ$, w0 ». Pour tester si des formules $φ₁, …, φₙ$ peuvent être vraies ensemble, on écrit à la racine « $φ₁$, w0 », …, « $φₙ$, w0 ». Le monde w0 est le monde de départ, celui où l'on cherche à réaliser la situation.",
        },
        {
          b: "piege",
          t: "Pour prouver $φ$, on écrit $¬φ$ à la racine, pas $φ$. Un arbre qui part de $φ$ se ferme quand $φ$ est **contradictoire**, ce qui est tout autre chose que valide. C'est l'erreur la plus fréquente des débutants.",
        },
        {
          b: "p",
          t: "Voici l'arbre de l'axiome $K$ lui-même, dans le système K. Parcours-le dans l'ordre des numéros. Chaque ligne indique d'où elle vient : « ¬→ (1) » veut dire « règle de la négation d'une implication appliquée à la ligne 1 », « □ (2, 6) » veut dire « règle □ appliquée à la ligne 2 et à la ligne d'accessibilité 6 ».",
        },
        {
          b: "tableau-modal",
          formules: ["¬(□(p → q) → (□p → □q))"],
          systeme: "K",
          legende: "L'arbre de la négation de l'axiome $K$ en K. Les deux branches se ferment : l'axiome $K$ est valide dans K, donc dans tous les systèmes qui le contiennent, c'est-à-dire tous.",
        },
        {
          b: "ex",
          titre: "lire cet arbre, ligne à ligne",
          t: [
            "Lignes 2 et 3 : la racine (ligne 1) dit que l'implication est fausse en w0 ; la règle « ¬→ » en tire son antécédent $□(p → q)$, vrai, et la négation de son conséquent, $¬(□p → □q)$.",
            "Lignes 4 et 5 : la même règle, appliquée à la ligne 3, donne $□p$ et $¬□q$ en w0.",
            "Lignes 6 et 7 : $¬□q$ se lit $◇¬q$. La règle ◇ crée un monde neuf, w1, écrit « w0 R w1 », et y place $¬q$.",
            "Lignes 8 et 9 : la règle □ apporte en w1 ce que w0 déclare nécessaire : $p → q$ (justification « □ (2, 6) ») et $p$ (« □ (4, 6) »).",
            "Lignes 10 et 11 : la règle « → », appliquée à la ligne 8, divise la branche. À gauche, $¬p$ contredit $p$ (ligne 9) ; à droite, $q$ contredit $¬q$ (ligne 7). Chaque fois, au même monde w1.",
            "Au bout de chaque branche, une croix × marque la fermeture, avec les numéros des deux lignes qui se contredisent : « 9 / 10 » à gauche, « 7 / 11 » à droite. Une branche ouverte et achevée finit au contraire par un rond ○, et le contre-modèle qu'elle donne est dessiné sous l'arbre. Ici, tout se ferme : l'axiome K est valide.",
          ],
        },
        {
          b: "histoire",
          titre: "d'où viennent ces arbres",
          t: [
            "L'idée de chercher une situation qui falsifie la formule remonte aux **tableaux sémantiques** que Evert Beth présente en 1955 (« Semantic entailment and formal derivability ») et que Jaakko Hintikka a imaginés indépendamment la même année avec ses **ensembles modèles** (« Form and content in quantification theory », 1955). Raymond Smullyan en donne une présentation très claire en 1968, avec sa notation uniforme (voir aussi « La méthode des arbres » de la logique propositionnelle).",
            "Pour la logique modale, c'est **Saul Kripke** qui adapte la méthode dans son article de 1963, « Semantical analysis of modal logic I: normal modal propositional calculi » : les nœuds de l'arbre sont des ensembles de formules, qu'on relie par l'accessibilité. Hintikka (« The modes of modality », 1963) travaille dans la même direction avec ses ensembles modèles, qui sont l'ancêtre des branches ouvertes achevées de ce chapitre.",
            "**Melvin Fitting** en fait une technique de preuve complète : un article de 1972 (« Tableau methods of proof for modal logics »), puis surtout son livre de 1983, *Proof Methods for Modal and Intuitionistic Logics*, qui traite les systèmes modaux usuels. Il étiquette chaque formule par un **préfixe** (1, 1.1, 1.1.2…) qui code le chemin depuis la racine. La présentation de ce cours, avec des mondes nommés et des lignes « w R v » explicites, est la variante dite **étiquetée** que l'on trouve par exemple chez Graham Priest (*An Introduction to Non-Classical Logic*, 2001). Rajeev Goré a écrit la synthèse de référence sur ces méthodes (« Tableau methods for modal and temporal logics », dans le *Handbook of Tableau Methods*, 1999).",
          ],
        },
      ],
    },
    {
      id: "regles-k",
      titre: "Les règles de K",
      blocs: [
        {
          b: "p",
          t: "Une règle d'arbre dit : « si cette ligne est sur la branche, alors ajoute celles-ci ». Elle est choisie pour que la branche garde un modèle possible, si elle en avait un.",
        },
        {
          b: "h",
          t: "Dans un monde : les règles propositionnelles",
        },
        {
          b: "p",
          t: "Les formules **sans modalité** se décomposent comme dans la méthode des arbres propositionnelle, et tout se passe **au même monde** : la formule $φ ∧ ψ$ au monde w donne $φ$ et $ψ$ au monde w, la formule $φ ∨ ψ$ au monde w divise la branche en une branche portant $φ$, w et une branche portant $ψ$, w. Aucune ligne d'accessibilité n'intervient. Voici les formes, où chaque ligne est écrite au monde w :",
        },
        {
          b: "cartes",
          items: [
            { titre: "Règles sans bifurcation", t: "$¬¬φ$ donne $φ$ · $φ ∧ ψ$ donne $φ$ et $ψ$ · $¬(φ ∨ ψ)$ donne $¬φ$ et $¬ψ$ · $¬(φ → ψ)$ donne $φ$ et $¬ψ$." },
            { titre: "Règles à bifurcation", t: "$φ ∨ ψ$ donne $φ$ | $ψ$ · $φ → ψ$ donne $¬φ$ | $ψ$ · $¬(φ ∧ ψ)$ donne $¬φ$ | $¬ψ$." },
            { titre: "Équivalence", t: "$φ ↔ ψ$ donne ($φ$ et $ψ$) | ($¬φ$ et $¬ψ$) · $¬(φ ↔ ψ)$ donne ($φ$ et $¬ψ$) | ($¬φ$ et $ψ$). Le ou exclusif, la barre de Sheffer $↑$ (« non-et ») et la flèche de Peirce $↓$ (« non-ou ») se traitent de la même manière, d'après leurs tables." },
          ],
        },
        {
          b: "h",
          t: "Entre les mondes : □ et ◇",
        },
        {
          b: "p",
          t: "Les deux règles modales traduisent la clause de vérité de chaque opérateur, lue en sens inverse : on sait ce qu'il faut pour que la formule soit vraie, on l'écrit.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Règle □ (propagation)", t: "Si « $□φ$, w » et « w R v » sont sur la branche, ajoute « $φ$, v ». Une formule $□φ$ est une promesse faite **à tous** les mondes accessibles : chaque fois qu'on découvre un monde accessible, on la lui applique." },
            { titre: "Règle ◇ (création)", t: "Si « $◇φ$, w » est sur la branche, prends un **nom neuf** u, ajoute « w R u » et « $φ$, u ». Une formule $◇φ$ affirme l'existence d'**un** monde accessible, dont on ignore tout sauf qu'il satisfait $φ$ : on lui donne un nom qui n'a servi à rien d'autre." },
            { titre: "Négations des modalités", t: "$¬□φ$ se lit $◇¬φ$ : applique la règle ◇ avec $¬φ$. $¬◇φ$ se lit $□¬φ$ : applique la règle □ avec $¬φ$. C'est la dualité du chapitre « Le langage modal »." },
            { titre: "Implication stricte", t: "$φ ⥽ ψ$ se lit $□(φ → ψ)$ et $¬(φ ⥽ ψ)$ se lit $¬□(φ → ψ)$ : on se ramène aux règles précédentes." },
          ],
        },
        {
          b: "piege",
          titre: "le nom neuf de la règle ◇",
          t: "On ne réutilise jamais un monde existant pour une formule $◇φ$. Supposons que « $◇p$, w0 » et « $◇q$, w0 » soient sur la branche : si l'on plaçait $p$ et $q$ dans un même monde, on décréterait que ce monde satisfait les deux, alors que $◇p ∧ ◇q$ n'exige pas cela. L'arbre pourrait se fermer à tort, et l'on proclamerait valide une formule qui ne l'est pas. (Le moteur de ce cours évite seulement les créations **inutiles** : si un monde accessible porte déjà $φ$, il ne crée pas de monde pour $◇φ$.)",
        },
        {
          b: "p",
          t: "La règle □ est elle aussi sensible à l'ordre. Elle s'applique **à chaque couple** ($□φ$ au monde w, monde v accessible depuis w). Si un monde accessible apparaît après coup, parce qu'une règle ◇ l'a créé, on doit y revenir et lui appliquer tous les $□$ du monde d'origine.",
        },
        {
          b: "h",
          t: "Fermer une branche",
        },
        {
          b: "def",
          titre: "branche fermée, arbre fermé",
          t: [
            "Une branche est **fermée** quand elle contient, **au même monde**, une formule et sa négation (« $φ$, w » et « $¬φ$, w »), ou encore « $⊥$, w », ou « $¬⊤$, w ». On marque la fermeture par une croix. Elle est **ouverte** sinon.",
            "Un arbre est **fermé** quand toutes ses branches sont fermées. Une branche ouverte est **achevée** quand plus aucune règle ne peut lui apporter de ligne nouvelle.",
          ],
        },
        {
          b: "piege",
          titre: "des contradictions qui ne se rencontrent pas",
          t: "Les lignes « $p$, w1 » et « $¬p$, w2 » ne se contredisent pas : $p$ est vraie dans un monde et fausse dans un autre, ce qui est tout à fait possible. La contradiction doit se trouver **au même monde**. C'est ce qui distingue ces arbres d'un arbre propositionnel, où il n'y a qu'un seul monde.",
        },
        {
          b: "retenir",
          t: [
            "On part de $¬φ$ au monde w0 ; si tout se ferme, $φ$ est valide.",
            "Règles propositionnelles : même monde. Règle □ : un monde accessible de plus, la même formule en moins du □. Règle ◇ : un monde neuf, accessible depuis le monde de la formule.",
            "Une branche se ferme sur une contradiction **au même monde**.",
          ],
        },
        {
          b: "p",
          t: "Voici un arbre fermé qui utilise toutes les règles, y compris une bifurcation. Il montre que le possible se distribue sur la disjonction : $◇(p ∨ q)$ entraîne $◇p ∨ ◇q$ (l'autre sens aussi, voir les exercices).",
        },
        {
          b: "tableau-modal",
          formules: ["¬(◇(p ∨ q) → ◇p ∨ ◇q)"],
          systeme: "K",
          legende: "L'arbre de $¬(◇(p ∨ q) → ◇p ∨ ◇q)$ en K. La règle $◇$ crée w1 ; la bifurcation $p ∨ q$ donne deux branches ; sur chacune, la règle $□$ (venue de $¬◇p$ et $¬◇q$, lues $□¬p$ et $□¬q$) amène la contradiction au monde w1.",
        },
      ],
    },
    {
      id: "contre-modele",
      titre: "Quand l'arbre ne se ferme pas : lire un contre-modèle",
      blocs: [
        {
          b: "p",
          t: "L'intérêt des arbres sur les preuves est qu'un échec **apprend quelque chose**. Quand une branche reste ouverte une fois achevée, elle décrit un modèle de Kripke où toutes les formules de départ sont vraies. Pour une formule à tester, c'est un contre-modèle.",
        },
        {
          b: "def",
          titre: "le modèle d'une branche ouverte",
          t: [
            "Soit une branche ouverte et achevée. Le **modèle de la branche** est le suivant :",
            "les mondes sont les noms de monde qui apparaissent sur la branche ;",
            "la relation d'accessibilité contient exactement les couples « w R v » écrits sur la branche ;",
            "la variable $p$ est vraie au monde w quand « $p$, w » est sur la branche, et fausse sinon.",
          ],
        },
        {
          b: "p",
          t: "Voici le cas typique. La formule $□(p ∨ q) → □p ∨ □q$ est la tentative de distribuer $□$ sur $∨$, que le chapitre « Le langage modal » a déclarée invalide. L'arbre la réfute.",
        },
        {
          b: "tableau-modal",
          formules: ["¬(□(p ∨ q) → □p ∨ □q)"],
          systeme: "K",
          legende: "L'arbre de $¬(□(p ∨ q) → □p ∨ □q)$ en K. Les branches qui se ferment sont celles où le choix de la disjonction contredit un $¬p$ ou un $¬q$ ; la branche qui reste ouverte donne le contre-modèle dessiné.",
        },
        {
          b: "p",
          t: "Lis-le. À la racine, on a $□(p ∨ q)$ et $¬(□p ∨ □q)$, c'est-à-dire $¬□p$ et $¬□q$. Chacune de ces deux négations demande un monde : l'un où $p$ est fausse (w1), l'autre où $q$ est fausse (w2). La règle □ applique ensuite $p ∨ q$ à chacun d'eux, et le seul choix qui ne contredit rien met $q$ en w1 et $p$ en w2. D'où ce modèle, vérifié ci-dessous.",
        },
        {
          b: "kripke",
          modele: fourche,
          formules: ["□(p ∨ q)", "□p", "□q", "□p ∨ □q", "□(p ∨ q) → □p ∨ □q"],
          titre: "le contre-modèle lu sur la branche ouverte",
          legende: "En w0, $□(p ∨ q)$ est vraie (chaque successeur satisfait $p$ ou $q$), mais ni $□p$ (à cause de w1) ni $□q$ (à cause de w2) ne l'est : l'implication est fausse en w0.",
        },
        {
          b: "ex",
          titre: "un monde qui ne voit rien",
          t: "L'arbre de $¬(□p → p)$ en K est minuscule : $□p$ et $¬p$ au monde w0, rien d'autre à faire, aucune contradiction. Le modèle de la branche a un seul monde, **sans successeur**, où $p$ est fausse. La formule $□p$ y est vraie parce qu'il n'y a aucun successeur à examiner (voir le chapitre « La sémantique de Kripke »), et $p$ y est fausse. Le même arbre dans T se ferme : voir plus loin la règle de réflexivité.",
        },
        {
          b: "kripke",
          modele: impasse,
          formules: ["□p", "p", "□p → p"],
          titre: "le contre-modèle de □p → p dans K",
          legende: "Un monde seul, sans flèche : $□p$ y est vraie par vacuité, $p$ y est fausse.",
        },
        {
          b: "rem",
          titre: "l'arbre ne dit pas tout",
          t: [
            "Une variable qui n'apparaît pas à un monde de la branche est déclarée **fausse** en ce monde. C'est un choix de lecture : une autre valeur conviendrait aussi, puisque la branche ne dit rien.",
            "Une branche ouverte qui n'est pas **achevée** ne prouve rien : il peut rester des règles à appliquer qui la fermeraient.",
            "Plusieurs branches peuvent rester ouvertes ; chacune donne un contre-modèle. Le moteur de ce cours s'arrête à la première branche ouverte achevée, ce qui suffit à réfuter.",
            "Le modèle lu est toujours **dans la classe du système** : si l'on a travaillé dans T, il est réflexif ; dans S4, réflexif et transitif. C'est ce que garantissent les règles du paragraphe suivant.",
          ],
        },
        {
          b: "p",
          t: "Un second exemple, qui montre le travail de la règle ◇. La formule $(◇p ∧ ◇q) → ◇(p ∧ q)$ est invalide dans K : il peut exister des mondes accessibles où $p$ est vraie et des mondes accessibles où $q$ est vraie, sans qu'aucun monde accessible ne les réunisse.",
        },
        {
          b: "tableau-modal",
          formules: ["¬(◇p ∧ ◇q → ◇(p ∧ q))"],
          systeme: "K",
          legende: "L'arbre de $¬(◇p ∧ ◇q → ◇(p ∧ q))$ en K. Les deux formules $◇p$ et $◇q$ créent deux mondes distincts, w1 et w2. La négation $¬◇(p ∧ q)$, lue $□¬(p ∧ q)$, se propage dans chacun, et choisit la branche du $¬p$ en w2 et du $¬q$ en w1.",
        },
        {
          b: "kripke",
          modele: deuxTemoins,
          formules: ["◇p ∧ ◇q", "◇(p ∧ q)"],
          titre: "le contre-modèle de la combinaison des possibles",
          legende: "Le monde w0 voit un monde où $p$ est vraie et un monde où $q$ est vraie, mais pas de monde où $p ∧ q$ l'est.",
        },
      ],
    },
    {
      id: "pratique",
      titre: "Conduire un arbre",
      blocs: [
        {
          b: "p",
          t: "L'arbre est complet quelle que soit la façon dont on applique les règles : c'est un résultat du chapitre (plus bas). Mais la **taille** de l'arbre dépend beaucoup de l'ordre. Quelques conseils, qui sont ceux de l'usage.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Applique d'abord les règles qui **ne divisent pas** : celles de la conjonction, de la négation d'une disjonction, de la négation d'une implication et de la double négation. Elles ne coûtent rien.",
            "Applique ensuite les règles de **bifurcation**, de préférence celles dont un côté se ferme tout de suite.",
            "Applique les règles $□$ avant les règles $◇$ quand tu le peux : les $□$ déjà écrits sont ainsi propagés au monde neuf dès sa création, et la contradiction éventuelle apparaît tout de suite.",
            "Crée les mondes en dernier recours, et vérifie ensuite que **tous** les $□$ des mondes existants ont été appliqués au monde créé.",
            "Dès qu'une branche se ferme, laisse-la ; ne termine que les branches ouvertes.",
          ],
        },
        {
          b: "piege",
          titre: "les cinq fautes classiques",
          t: [
            "Oublier de propager un $□$ à un monde créé après coup. L'arbre reste ouvert à tort ; on croit tenir un contre-modèle qui n'en est pas un.",
            "Propager un $□$ à un monde **non accessible** (par exemple d'un monde vers son parent, dans un système sans symétrie). Il faut une ligne « w R v ».",
            "Chercher une contradiction entre deux mondes différents (voir plus haut).",
            "Réutiliser un monde existant pour une formule $◇$.",
            "Partir de $φ$ au lieu de $¬φ$.",
          ],
        },
        {
          b: "p",
          t: "Voici un arbre fermé qui demande de la discipline : $□(p → q) → (◇p → ◇q)$, la version « possible » de l'axiome $K$. Il faut créer le monde w1 pour $◇p$, puis y propager à la fois $p → q$ et le $□¬q$ qui vient de la négation de $◇q$.",
        },
        {
          b: "tableau-modal",
          formules: ["¬(□(p → q) → (◇p → ◇q))"],
          systeme: "K",
          legende: "L'arbre de la négation de $□(p → q) → (◇p → ◇q)$ en K : un seul monde est créé, w1 ; il porte $p$, $p → q$ et $¬q$, d'où la bifurcation et la double fermeture.",
        },
        {
          b: "rem",
          titre: "la conséquence locale",
          t: "Pour savoir si $φ₁, …, φₙ ⊨ ψ$ au sens local (voir le chapitre « La sémantique de Kripke »), on met $φ₁, …, φₙ$ **et** $¬ψ$ au même monde w0. L'arbre se ferme si, et seulement si, la conséquence est valide. C'est le cas de $□(p → q), ◇p ⊨ ◇q$ ; en revanche $p ⊨ □p$ n'est pas une conséquence locale : l'arbre de $p$ et $¬□p$ reste ouvert, avec un monde w1 où $p$ est fausse. Pour la conséquence **globale**, le théorème du chapitre « La sémantique de Kripke » la ramène à la conséquence locale de $φ$, $□φ$, $□□φ$… : on ajoute donc aux prémisses leurs nécessitations itérées. L'arbre de $p$, $□p$ et $¬□p$ ci-dessous montre que $□p$ est conséquence globale de $p$.",
        },
        {
          b: "tableau-modal",
          formules: ["p", "□p", "¬□p"],
          systeme: "K",
          legende: "Conséquence globale de $□p$ à partir de $p$ : on met $p$ et $□p$ en prémisses, puis la négation de la conclusion. La règle $◇$ crée w1 ($¬p$), la règle $□$ y apporte $p$ : contradiction.",
        },
        {
          b: "p",
          t: "Combien de nécessitations faut-il ajouter ? Autant que nécessaire, et parfois plus que la profondeur modale de la conclusion. Prends pour $Γ$ les deux formules $◇p$ et $p → □⊥$ : dans un modèle où $Γ$ est vraie partout, tout monde verrait un monde où $p$ est vraie, et ce monde, où $p → □⊥$ rend $□⊥$ vraie, n'a pas de successeur, alors que $◇p$ y exige un monde où $p$ est vraie. Donc $Γ ⊨ ⊥$ au sens global, bien que $⊥$ soit de profondeur modale nulle. Il faut ici une couche de $□$ : $Γ$ seule est satisfaisable en un monde, $Γ$ avec ses nécessitations ne l'est pas.",
        },
        {
          b: "tableau-modal",
          formules: ["◇p", "p → □⊥", "□◇p", "□(p → □⊥)"],
          systeme: "K",
          legende: "Les prémisses $◇p$ et $p → □⊥$, leurs nécessitations $□◇p$ et $□(p → □⊥)$, et rien d'autre : la règle $◇$ crée w1 avec $p$ ; $□◇p$ y exige un monde w2 avec $p$ ; $□(p → □⊥)$ donne $□⊥$ en w1, donc $⊥$ en w2.",
        },
      ],
    },
    {
      id: "cadre",
      titre: "Les règles de cadre : T, D, B, 4, 5",
      blocs: [
        {
          b: "p",
          t: "Dans K, la relation d'accessibilité est quelconque : l'arbre ne lui impose rien. Pour un système plus fort, le modèle cherché doit avoir des mondes qui se voient selon une certaine propriété (voir le chapitre « Axiomes et propriétés des cadres »). On l'impose au modèle en l'écrivant dans l'arbre : à chaque propriété, une règle qui **ajoute des lignes d'accessibilité**. Ces règles ne créent pas de formule : elles ouvrent des chemins par lesquels la règle □ pourra ensuite propager.",
        },
        {
          b: "cartes",
          items: [
            { titre: "T : réflexivité", t: "Pour **chaque** monde w de la branche, ajoute « w R w ». Conséquence : $□φ$ au monde w donne $φ$ au monde w, c'est l'axiome T." },
            { titre: "B : symétrie", t: "Si « w R v » est sur la branche, ajoute « v R w ». Conséquence : si $φ$ est vraie en w, tout monde v accessible voit w, donc $◇φ$ est vraie en v : c'est l'axiome B." },
            { titre: "4 : transitivité", t: "Si « w R v » et « v R u » sont sur la branche, ajoute « w R u ». Conséquence : $□φ$ en w arrive en u en un pas : c'est l'axiome 4." },
            { titre: "5 : euclidianité", t: "Si « w R v » et « w R u » sont sur la branche, ajoute « v R u ». Ce couple peut être « v R v » (cas v = u) : tout monde accessible se voit lui-même. C'est l'axiome 5." },
            { titre: "D : sérialité", t: "Si un monde w n'a aucun successeur sur la branche, crée un monde neuf u et ajoute « w R u ». Conséquence : $□φ$ en w donne $φ$ en un monde, donc $◇φ$ : c'est l'axiome D." },
          ],
        },
        {
          b: "p",
          t: "Chaque système emploie les règles qui correspondent à ses propriétés. La règle de réflexivité s'applique à **tous** les mondes, y compris les mondes créés plus tard : comme pour $□$, on doit revenir sur chaque monde neuf.",
        },
        {
          b: "liste",
          items: [
            "**K** : aucune règle de cadre.",
            "**D** (ou KD) : sérialité.",
            "**T** : réflexivité.",
            "**B** : réflexivité et symétrie.",
            "**K4** : transitivité. **S4** : réflexivité et transitivité.",
            "**K5** : euclidianité.",
            "**KD45** : sérialité, transitivité, euclidianité.",
            "**S5** : réflexivité, symétrie et transitivité (la relation d'équivalence).",
          ],
        },
        {
          b: "p",
          t: "La même formule peut être valide dans un système et pas dans l'autre. Les arbres suivants le montrent pour trois formules : $□p → p$ (axiome T), $p → □◇p$ (axiome B) et $□p → □□p$ (axiome 4).",
        },
        {
          b: "tableau-modal",
          formules: ["¬(□p → p)"],
          systeme: "T",
          legende: "L'arbre de $¬(□p → p)$ en T. La règle de réflexivité ajoute w0 R w0, la règle □ donne alors $p$ en w0 : contradiction avec $¬p$. Dans K, le même arbre reste ouvert.",
        },
        {
          b: "tableau-modal",
          formules: ["¬(p → □◇p)"],
          systeme: "B",
          legende: "L'arbre de $¬(p → □◇p)$ en B. De « w0 R w1 » (créé par $¬□◇p$) vient « w1 R w0 » par symétrie ; alors $¬◇p$ en w1, lu $□¬p$, donne $¬p$ en w0 : contradiction avec $p$.",
        },
        {
          b: "p",
          t: "Dans T, cette formule n'est pas valide : sans symétrie, le monde w1 ne voit pas w0. Le modèle de la branche ouverte le montre.",
        },
        {
          b: "tableau-modal",
          formules: ["¬(p → □◇p)"],
          systeme: "T",
          legende: "Le même arbre en T : la symétrie manque, la branche reste ouverte et le modèle dessiné est un contre-modèle réflexif.",
        },
        {
          b: "kripke",
          modele: reflexifSansRetour,
          formules: ["p", "◇p", "□◇p", "p → □◇p"],
          titre: "un contre-modèle de B dans T",
          legende: "Le monde w0 voit w1 sans en être vu. En w1, $◇p$ est fausse : w1 ne se voit que lui-même, et $p$ y est fausse. Donc $□◇p$ est fausse en w0.",
        },
        {
          b: "tableau-modal",
          formules: ["¬(□p → □□p)"],
          systeme: "S4",
          legende: "L'arbre de $¬(□p → □□p)$ en S4. La règle de transitivité ajoute w0 R w2 à partir de w0 R w1 et w1 R w2, ce qui permet de propager $□p$ jusqu'à w2 et de fermer la branche.",
        },
        {
          b: "p",
          t: "Dans T, la même formule reste ouverte : sans transitivité, w0 ne voit pas w2. Le modèle lu est une chaîne réflexive.",
        },
        {
          b: "kripke",
          modele: chaineReflexive,
          formules: ["□p", "□□p", "□p → □□p"],
          titre: "un contre-modèle de 4 dans T",
          legende: "La chaîne réflexive w0, w1, w2 : $p$ est vraie en w0 et w1, fausse en w2. En w0, $□p$ est vraie (w0 et w1 satisfont $p$), mais $□□p$ est fausse (w1 voit w2).",
        },
        {
          b: "p",
          t: "Voici maintenant un arbre pour D : la sérialité suffit à prouver que le nécessaire est possible. Dans K, la formule $□p → ◇p$ n'est pas valide (un monde sans successeur la réfute). Dans D, un monde sans successeur n'est pas permis.",
        },
        {
          b: "tableau-modal",
          formules: ["¬(□p → ◇p)"],
          systeme: "D",
          legende: "L'arbre de $¬(□p → ◇p)$ en D. La règle D crée un monde w1 accessible depuis w0 ; $□p$ donne $p$ en w1, $¬◇p$ (lu $□¬p$) donne $¬p$ en w1.",
        },
        {
          b: "h",
          t: "S5 et la différence entre S4 et S5",
        },
        {
          b: "p",
          t: "Le schéma $◇p → □◇p$ (l'axiome 5) est la formule qui sépare S4 de S5. Dans S4, l'arbre reste ouvert : le modèle de la branche est réflexif et transitif, mais un monde y voit un témoin de $◇p$ sans que les autres mondes accessibles le voient. Dans S5, la symétrie ramène ce témoin à tout le monde et l'arbre se ferme.",
        },
        {
          b: "tableau-modal",
          formules: ["¬(◇p → □◇p)"],
          systeme: "S5",
          legende: "L'arbre de $¬(◇p → □◇p)$ en S5. De w0 R w1 (témoin de $p$) et w0 R w2 (témoin de $¬◇p$), la symétrie et la transitivité donnent w2 R w1 : $¬◇p$ en w2 se propage à w1 et contredit $p$.",
        },
        {
          b: "tableau-modal",
          formules: ["¬(◇p → □◇p)"],
          systeme: "S4",
          legende: "Le même arbre en S4 : sans symétrie, w2 ne voit pas w1, la branche reste ouverte, et le modèle lu est un contre-modèle de l'axiome 5 dans S4.",
        },
        {
          b: "kripke",
          modele: s4Sans5,
          formules: ["◇p", "□◇p", "◇p → □◇p"],
          titre: "un contre-modèle de 5 dans S4",
          legende: "Réflexive et transitive, la relation n'est pas symétrique : w2 ne voit pas w1. En w0, $◇p$ est vraie ; en w2, $◇p$ est fausse, donc $□◇p$ est fausse en w0.",
        },
        {
          b: "rem",
          titre: "S5 en plus économique",
          t: "Dans S5 chaque monde voit exactement les mondes de sa classe, et un arbre qui part d'un seul monde ne parle que d'une classe. On peut donc se passer des lignes d'accessibilité et considérer que tous les mondes de l'arbre se voient : la règle □ applique alors $□φ$ à **tous** les mondes, et la règle ◇ crée un monde de plus. Les arbres sont beaucoup plus courts. Cette variante, commode à la main, n'est pas celle du moteur de ce cours, qui applique les trois règles de cadre ; les deux donnent les mêmes verdicts.",
        },
        {
          b: "h",
          t: "K5 et KD45 : l'euclidianité seule, puis avec la transitivité et la sérialité",
        },
        {
          b: "p",
          t: "La règle 5 ajoute « v R u » quand w voit v et u ; pour v = u, elle donne « v R v » : **tout monde qui est vu se voit lui-même**, mais le monde de départ, lui, n'est pas forcément vu par quelqu'un. L'axiome 5 est donc valide dans K5, et l'axiome 4 ne l'est pas : un monde w0 peut voir w1, et w1 voir w2, sans que w0 voie w2.",
        },
        {
          b: "tableau-modal",
          formules: ["¬(◇p → □◇p)"],
          systeme: "K5",
          legende: "L'axiome 5 dans K5 : w0 voit w1 ($p$) et w2 ($□¬p$) ; l'euclidianité donne « w2 R w1 », et $□¬p$ en w2 contredit $p$ en w1.",
        },
        {
          b: "tableau-modal",
          formules: ["¬(□p → □□p)"],
          systeme: "K5",
          legende: "L'axiome 4 dans K5 : la branche reste ouverte, parce que l'euclidianité ne relie que des mondes qui ont un même prédécesseur.",
        },
        {
          b: "kripke",
          modele: k5Sans4,
          formules: ["□p", "□□p", "□p → □□p"],
          titre: "un contre-modèle de 4 dans K5",
          legende: "En w0, $□p$ est vraie (le seul successeur w1 satisfait $p$). En w1, $□p$ est fausse, car w1 voit w2 où $p$ est fausse : donc $□□p$ est fausse en w0. La relation est euclidienne mais non transitive : w0 voit w1 et w1 voit w2, sans que w0 voie w2.",
        },
        {
          b: "p",
          t: "Ajoute la sérialité et la transitivité : tu obtiens KD45, le système de la **croyance** dans la logique épistémique. L'axiome 4 y devient valide ; l'axiome T n'y est pas (une croyance peut être fausse), mais sa version faible D, si.",
        },
        {
          b: "tableau-modal",
          formules: ["¬(□p → □□p)"],
          systeme: "KD45",
          legende: "L'axiome 4 dans KD45 : la transitivité ajoute « w0 R w2 » et l'arbre se ferme.",
        },
        {
          b: "p",
          t: "Voici, pour fixer les idées, le comportement de quelques formules célèbres dans tous les systèmes du cours. Chaque carte donne les systèmes où la formule est **valide** ; elle est invalide dans tous les autres (les arbres le démontrent, chacun avec un contre-modèle).",
        },
        {
          b: "cartes",
          items: [
            { titre: "T : $□p → p$", t: "Valide dans T, B, S4, S5. Invalide dans K, D (= KD), K4, K5, KD45." },
            { titre: "D : $□p → ◇p$", t: "Valide dans D (= KD), T, B, S4, S5, KD45. Invalide dans K, K4, K5." },
            { titre: "B : $p → □◇p$", t: "Valide dans B et S5 seulement." },
            { titre: "4 : $□p → □□p$", t: "Valide dans K4, KD45, S4, S5. Invalide dans K, D, T, B, K5." },
            { titre: "5 : $◇p → □◇p$", t: "Valide dans K5, KD45, S5. Invalide dans K, D, T, B, K4, S4." },
            { titre: "Distribution de □ sur ∨ : $□(p ∨ q) → □p ∨ □q$", t: "Invalide dans tous les systèmes du cours, S5 compris." },
            { titre: "McKinsey : $□◇p → ◇□p$", t: "Invalide dans tous les systèmes du cours, S4 et S5 compris. Elle est l'axiome qui définit le système S4.1, extension de S4 qui n'est pas contenue dans S5 (voir plus loin l'arbre de S4)." },
          ],
        },
      ],
    },
    {
      id: "terminaison",
      titre: "Terminaison et blocage",
      blocs: [
        {
          b: "p",
          t: "Un arbre doit finir, sinon la méthode ne décide rien. Dans K, T et B, il finit toujours, pour une raison simple : la **profondeur modale** diminue à mesure qu'on s'éloigne de la racine.",
        },
        {
          b: "thm",
          nom: "terminaison dans K, T et B",
          t: "Soit d la profondeur modale maximale des formules de départ. Dans K, T et B, un monde créé à k pas de w0 ne porte que des formules de profondeur modale au plus d − k. L'arbre a donc au plus d + 1 niveaux de mondes, et il est fini.",
          preuve: "Par récurrence sur k. À la racine, c'est l'hypothèse. Un monde créé par une règle ◇ depuis un monde de niveau k reçoit le corps χ d'une formule ◇χ de profondeur au plus d − k : χ est de profondeur au plus d − k − 1. Les autres formules qu'il reçoit viennent de la règle □, appliquée à un □ψ d'un monde voisin : le corps ψ est strictement moins profond que □ψ. La symétrie de B et la réflexivité de T ne font circuler les formules qu'entre un monde, son parent, ses enfants et lui-même, avec ce même gain d'un cran. Un monde de niveau d ne porte que des formules sans modalité, il n'en crée aucun. Enfin chaque monde crée au plus un fils par formule ◇, et il y a un nombre fini de sous-formules.",
        },
        {
          b: "p",
          t: "Ce raisonnement est en défaut dès que la transitivité ou la sérialité s'en mêle. En K4, S4, S5, D, KD45, une formule peut **forcer** un monde de plus, qui force à son tour un monde de plus, sans fin. Voici le cas le plus simple : $◇q ∧ □◇q$ en K4. Le monde w1 créé pour $◇q$ reçoit $◇q$ (par $□◇q$) et exige donc un monde w2, qui reçoit $◇q$ et exige un monde w3, et ainsi de suite.",
        },
        {
          b: "def",
          titre: "monde bloqué",
          t: "Un monde est **bloqué** quand l'un de ses ancêtres (un monde dont il descend par les règles ◇ ou D) porte au moins toutes ses formules. On ne développe plus un monde bloqué. Dans le modèle lu, il est identifié à l'ancêtre qui le bloque : les flèches qui y arrivaient arrivent désormais chez l'ancêtre.",
        },
        {
          b: "p",
          t: "Dans l'exemple, w2 porte $q$ et $◇q$, que w1 porte aussi : w2 est bloqué par w1. Le modèle lu a donc deux mondes, avec une boucle sur w1, ce qui est la relation transitive la plus petite qui convienne.",
        },
        {
          b: "tableau-modal",
          formules: ["◇q", "□◇q"],
          systeme: "K4",
          legende: "L'arbre de $◇q$ et $□◇q$ en K4. Le monde w2 est bloqué par w1 : on ne le développe pas, et le modèle lu boucle sur w1.",
        },
        {
          b: "kripke",
          modele: boucle,
          formules: ["◇q", "□◇q"],
          titre: "le modèle bouclé",
          legende: "Transitive, la relation est vérifiée : w0 R w1 et w1 R w1 donnent w0 R w1. Chaque monde accessible voit un monde où $q$ est vraie, lui-même pour w1.",
        },
        {
          b: "p",
          t: "Pourquoi le blocage est-il légitime ? Dans un système transitif, le monde bloqué w' ne demande rien que son ancêtre w'' n'ait déjà fait : tout ce que w' devrait recevoir ou créer, w'' le reçoit et l'a créé, puisque w'' porte au moins ses formules et que le développement de w'' est mené à bout. Remplacer w' par w'' ne casse donc ni un □ (les corps des □ reçus par w' sont déjà chez w'') ni un ◇ (les témoins de w'' servent). Cet argument est celui de la présentation usuelle, où une formule $□φ$ est transmise telle quelle aux mondes accessibles (c'est la règle 4 de S4). Le moteur de ce cours, qui matérialise la transitivité par des lignes « w R v », ne s'y fie pas : il revérifie chaque modèle lu avant de le montrer, et, s'il n'était pas bon, rendrait le verdict « inconnu ».",
        },
        {
          b: "p",
          t: "Pourquoi le blocage garantit-il l'arrêt ? Sur une même chaîne de mondes, les ensembles de formules sont des parties d'un ensemble **fini** (les sous-formules et leurs négations). Une chaîne assez longue répète donc un ensemble, et le monde le plus profond est bloqué. Comme le nombre de fils d'un monde est borné, l'arbre est fini (lemme de König).",
        },
        {
          b: "ex",
          titre: "McKinsey en S4",
          t: "La formule de McKinsey $□◇p → ◇□p$ n'est pas valide dans S4. Son arbre est long : chaque monde accessible voit un monde où $p$ est vraie et un monde où $p$ est fausse, ce qui crée de nouveaux mondes que la transitivité relie à tous les précédents. Le blocage arrête le développement dès qu'un monde ressemble à l'un de ses ancêtres.",
        },
        {
          b: "tableau-modal",
          formules: ["¬(□◇p → ◇□p)"],
          systeme: "S4",
          legende: "L'arbre de $¬(□◇p → ◇□p)$ en S4. Plusieurs mondes sont bloqués par un ancêtre : le modèle lu ne garde que cinq mondes.",
        },
        {
          b: "kripke",
          modele: mckinsey,
          formules: ["□◇p", "◇□p", "□◇p → ◇□p"],
          titre: "un contre-modèle de McKinsey dans S4",
          legende: "Tout monde voit un monde où $p$ est vraie (w1 ou w4), donc $□◇p$ est vraie en w0. Mais tout monde voit aussi un monde où $p$ est fausse (w3 ou w2), donc $◇□p$ est fausse.",
        },
        {
          b: "rem",
          titre: "taille et complexité",
          t: "Un arbre peut avoir une taille exponentielle. La satisfaisabilité est PSPACE-complète dans K, T et S4 (Ladner, 1977) et NP-complète dans S5 ; la validité est donc PSPACE-complète dans les trois premiers et coNP-complète dans S5 (voir le chapitre « Correction, complétude, décidabilité »). Des variantes soignées des arbres atteignent la borne PSPACE ; l'arbre naïf de ce chapitre, lui, peut prendre un espace exponentiel.",
        },
      ],
    },
    {
      id: "methode",
      titre: "Pourquoi la méthode est juste",
      blocs: [
        {
          b: "p",
          t: "Une méthode de preuve doit n'accepter que des formules valides (**correction**) et accepter toutes les formules valides (**complétude**). Ce sont deux théorèmes, qui se démontrent ici de façon directe, sans passer par les modèles canoniques du chapitre « Correction, complétude, décidabilité ».",
        },
        {
          b: "def",
          titre: "branche satisfaisable",
          t: "Soit S un système. Une branche est **satisfaisable dans S** quand il existe un modèle M dont le cadre est dans la classe de S, et une application f des noms de mondes de la branche vers les mondes de M, telles que : pour toute ligne « w R v » de la branche, f(w) voit f(v) dans M ; pour toute ligne « $φ$, w », la formule $φ$ est vraie en f(w).",
        },
        {
          b: "thm",
          nom: "correction des arbres",
          t: "Si l'arbre de départ $φ₁, …, φₙ$ dans S se ferme, alors $φ₁, …, φₙ$ ne sont vraies ensemble en aucun monde d'aucun modèle de S. En particulier, si l'arbre de $¬φ$ se ferme, $φ$ est valide dans S.",
          preuve: [
            "Supposons que $φ₁, …, φₙ$ soient vraies ensemble en un monde m d'un modèle M de S. La branche initiale est satisfaisable : prends f(w0) = m.",
            "Chaque règle conserve la satisfaisabilité : si la branche avant la règle est satisfaisable, l'une au moins des branches obtenues l'est. Règles propositionnelles : les formules obtenues sont vraies en f(w) ; pour une bifurcation, l'une des deux branches convient. Règle □ : si $□φ$ est vraie en f(w) et f(w) voit f(v), alors $φ$ est vraie en f(v). Règle ◇ : si $◇φ$ est vraie en f(w), un monde m' accessible satisfait $φ$ ; on prolonge f par f(u) = m', et le nom u est neuf. Règles de cadre : M a la propriété correspondante, donc la ligne ajoutée est vraie pour les images ; pour D, on prend un successeur dans M.",
            "Une branche fermée n'est jamais satisfaisable : elle contient $φ$ et $¬φ$ au même monde (impossibles ensemble en f(w)), ou $⊥$, ou $¬⊤$.",
            "Par récurrence sur le nombre d'étapes, il reste toujours une branche satisfaisable, donc non fermée. L'arbre ne peut pas se fermer.",
          ],
        },
        {
          b: "thm",
          nom: "complétude des arbres",
          t: "Si une branche est ouverte et achevée, alors les formules de départ sont vraies ensemble au monde w0 d'un modèle de S. Par contraposée, si $φ$ est valide dans S, l'arbre de $¬φ$ se ferme.",
          preuve: [
            "Prends le modèle de la branche (voir plus haut). Son cadre est dans la classe de S : la branche est achevée, donc les règles de cadre y ont ajouté toutes les lignes qu'elles exigent (réflexivité en chaque monde, symétrie, transitivité, euclidianité, un successeur à chaque monde pour D). Avec le blocage, on redirige les flèches et l'on referme sous les propriétés ; c'est la partie technique que l'on ne détaille pas ici (Fitting, 1983).",
            "On montre par récurrence sur $φ$ : si « $φ$, w » est sur la branche, $φ$ est vraie en w ; si « $¬φ$, w » y est, $φ$ est fausse en w. Atomes : par définition de la valuation, et la branche ne contient pas à la fois $p$ et $¬p$ en w parce qu'elle est ouverte. Connecteurs : une règle propositionnelle a été appliquée, et l'hypothèse de récurrence donne le résultat ; pour une bifurcation, l'un des deux côtés est sur la branche.",
            "$□φ$ en w : pour tout v tel que « w R v » soit sur la branche, la règle □ a mis « $φ$, v ». Par récurrence, $φ$ est vraie en chacun de ces v, et ce sont tous les successeurs de w dans le modèle. $◇φ$ en w : un monde u avec « w R u » et « $φ$, u » existe (créé, ou déjà présent). Les formules $¬□φ$ et $¬◇φ$ se lisent $◇¬φ$ et $□¬φ$.",
            "Les formules de départ sont à la racine, donc vraies en w0. Si $φ$ est valide, le modèle de la branche de $¬φ$ ne peut exister : toutes les branches sont fermées.",
          ],
        },
        {
          b: "retenir",
          titre: "à retenir sur la méthode",
          t: [
            "L'arbre de $¬φ$ se ferme dans S **si et seulement si** $φ$ est valide dans S, quel que soit l'ordre des règles.",
            "Un arbre fini donne donc une **procédure de décision** : les logiques K, T, B, D, K4, K5, S4, S5, KD45 sont décidables.",
            "Un échec de fermeture n'est pas un vide : la branche ouverte donne un contre-modèle, qu'on peut vérifier à la main.",
            "Pour une preuve rédigée, lisible, on préfère la déduction naturelle (voir le chapitre « La déduction naturelle modale ») ou l'axiomatique (voir « Le système K »).",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "a1", niveau: 1, notions: ["refutation"], type: "vraifaux",
      affirmation: "Pour prouver que $φ$ est valide par un arbre, on écrit $φ$ au monde w0 et l'on cherche une contradiction.",
      juste: false,
      pourquoi: "On écrit $¬φ$ : l'arbre cherche un contre-modèle, et sa fermeture montre qu'il n'y en a pas. Un arbre qui part de $φ$ se ferme quand $φ$ est contradictoire, ce qui est autre chose.",
    },
    {
      id: "a2", niveau: 1, notions: ["etiquettes"], type: "qcm",
      question: "Que veut dire la ligne « w1 R w2 » ?",
      options: [
        { t: "Le monde w2 est accessible depuis le monde w1.", juste: true, pourquoi: "C'est la lecture d'une ligne d'accessibilité : une flèche de w1 vers w2." },
        { t: "Le monde w1 est accessible depuis le monde w2.", pourquoi: "C'est le sens inverse ; sans symétrie, il n'est pas garanti." },
        { t: "Les formules de w1 et de w2 sont les mêmes.", pourquoi: "L'accessibilité ne dit rien sur le contenu des mondes." },
        { t: "La formule R est vraie en w1.", pourquoi: "R n'est pas une formule : c'est la relation d'accessibilité." },
      ],
    },
    {
      id: "a3", niveau: 1, notions: ["regles-prop", "etiquettes"], type: "qcm",
      question: "La branche contient « $¬(p → q)$, w1 ». Qu'ajoutes-tu ?",
      options: [
        { t: "« $p$, w1 » et « $¬q$, w1 », sur la même branche.", juste: true, pourquoi: "Une implication est fausse exactement quand son antécédent est vrai et son conséquent faux : c'est une règle sans bifurcation, au même monde." },
        { t: "« $¬p$, w1 » sur une branche et « $q$, w1 » sur l'autre.", pourquoi: "C'est la règle de $p → q$, pas celle de sa négation." },
        { t: "« $p$, w2 » et « $¬q$, w2 », avec un monde neuf w2.", pourquoi: "Les règles propositionnelles ne créent aucun monde." },
        { t: "« $¬p$, w1 » et « $¬q$, w1 ».", pourquoi: "Ce serait $¬(p ∨ q)$ ; l'implication fausse veut $p$ vraie." },
      ],
    },
    {
      id: "a4", niveau: 1, notions: ["regle-boite"], type: "qcm",
      question: "La branche contient « $□p$, w0 » et « w0 R w1 ». Qu'ajoutes-tu ?",
      options: [
        { t: "« $p$, w1 »", juste: true, pourquoi: "C'est la règle □ : ce qui est nécessaire en w0 est vrai dans tout monde accessible." },
        { t: "« $p$, w0 »", pourquoi: "Cela demanderait « w0 R w0 », c'est-à-dire la réflexivité, absente de K." },
        { t: "« $□p$, w1 »", pourquoi: "Cela demanderait la transitivité (axiome 4) ; la règle □ retire le □." },
        { t: "Un monde neuf w2.", pourquoi: "C'est le travail de la règle ◇, pas de la règle □." },
      ],
    },
    {
      id: "a5", niveau: 1, notions: ["regle-diamant"], type: "qcm",
      question: "La branche contient « $◇p$, w0 », et le plus grand monde déjà utilisé est w1. Qu'ajoutes-tu ?",
      options: [
        { t: "« w0 R w2 » et « $p$, w2 ».", juste: true, pourquoi: "La règle ◇ prend un nom neuf, ici w2, accessible depuis w0, et y met $p$." },
        { t: "« $p$, w1 », en réutilisant w1.", pourquoi: "On ne réutilise pas un monde existant : on imposerait à w1 des formules qu'il n'a pas à porter." },
        { t: "« $p$, w0 »", pourquoi: "Ce serait la réflexivité, absente de K." },
        { t: "Rien : $◇p$ n'a pas de règle.", pourquoi: "Elle a une règle : la création d'un monde neuf." },
      ],
    },
    {
      id: "a6", niveau: 1, notions: ["fermeture"], type: "vraifaux",
      affirmation: "Une branche qui contient « $p$, w1 » et « $¬p$, w2 » est fermée.",
      juste: false,
      pourquoi: "Les deux formules sont dans des mondes différents : $p$ peut être vraie en w1 et fausse en w2. La contradiction doit se trouver au même monde.",
    },
    {
      id: "a7", niveau: 2, notions: ["refutation", "regle-boite", "fermeture"], type: "valide-modal",
      formule: "□(p → q) → (□p → □q)", systeme: "K",
      consigne: "Cette formule est-elle valide dans K ? Pense à l'arbre de sa négation.",
    },
    {
      id: "a8", niveau: 2, notions: ["contre-modele", "regle-boite"], type: "valide-modal",
      formule: "□p → p", systeme: "K",
      consigne: "L'arbre de la négation reste ouvert. Construis le contre-modèle qu'il donne.",
      indice: "Un seul monde suffit, qui ne voit rien.",
    },
    {
      id: "a9", niveau: 2, notions: ["regles-cadre", "systemes-arbres"], type: "valide-modal",
      formule: "□p → p", systeme: "T",
      consigne: "Même formule qu'avant, dans T. L'arbre se ferme-t-il ?",
    },
    {
      id: "a10", niveau: 2, notions: ["regles-cadre", "systemes-arbres"], type: "valide-modal",
      formule: "□p → ◇p", systeme: "D",
      consigne: "La règle de sérialité crée un monde où $p$ et $¬p$ se rencontrent. Valide dans D ?",
    },
    {
      id: "a11", niveau: 2, notions: ["regles-cadre", "contre-modele"], type: "valide-modal",
      formule: "□p → ◇p", systeme: "K",
      consigne: "Dans K, l'arbre de la négation reste ouvert. Construis le contre-modèle.",
      indice: "Un monde sans successeur : $□p$ y est vraie par vacuité et $◇p$ y est fausse.",
    },
    {
      id: "a12", niveau: 2, notions: ["strategie"], type: "qcm",
      question: "Une branche contient « $□p$, w0 », « $◇q$, w0 » et « $r ∧ s$, w0 ». Quelle règle appliquer en dernier ?",
      options: [
        { t: "La règle ◇ sur $◇q$ (création de monde).", juste: true, pourquoi: "On applique d'abord les règles qui ne créent rien ($∧$) ; la création d'un monde vient en dernier, pour que $□p$ soit propagé au monde neuf dès sa création." },
        { t: "La règle ∧ sur $r ∧ s$.", pourquoi: "C'est la règle la moins coûteuse : on commence par elle." },
        { t: "Aucune règle : $□p$ est déjà utilisée.", pourquoi: "$□p$ ne s'applique qu'à un monde accessible ; il n'y en a pas encore." },
        { t: "L'ordre n'a aucune importance.", pourquoi: "Il n'a pas d'importance pour le verdict, mais il en a beaucoup pour la taille de l'arbre." },
      ],
    },
    {
      id: "a13", niveau: 2, notions: ["fermeture", "regle-boite"], type: "qcm",
      question: "Une branche contient « $□¬p$, w0 », « w0 R w1 » et « $p$, w1 ». Que se passe-t-il ?",
      options: [
        { t: "La règle □ ajoute « $¬p$, w1 » et la branche se ferme.", juste: true, pourquoi: "La contradiction est au même monde w1." },
        { t: "Rien : $□¬p$ et $p$ sont dans des mondes différents.", pourquoi: "La règle □ transporte $¬p$ en w1, où elle rencontre $p$." },
        { t: "La branche se ferme sans règle.", pourquoi: "Il faut d'abord appliquer la règle □ pour faire apparaître $¬p$ en w1." },
        { t: "On crée un monde w2.", pourquoi: "Aucune formule ◇ n'est à satisfaire." },
      ],
    },
    {
      id: "a36", niveau: 2, notions: ["histoire-arbres"], type: "qcm",
      question: "Qui adapte les tableaux sémantiques à la logique modale propositionnelle dans un article de 1963 ?",
      options: [
        { t: "Saul Kripke.", juste: true, pourquoi: "« Semantical analysis of modal logic I » (1963) traite les calculs propositionnels normaux par des tableaux sémantiques." },
        { t: "Evert Beth.", pourquoi: "Beth a introduit les tableaux sémantiques classiques en 1955, avant la modale." },
        { t: "Clarence Lewis.", pourquoi: "Lewis a proposé les systèmes S1 à S5 dans les années 1910-1930, sans sémantique." },
        { t: "Melvin Fitting.", pourquoi: "Fitting fait des tableaux modaux une méthode complète, mais en 1972 et 1983." },
      ],
    },
    {
      id: "a40", niveau: 2, notions: ["regles-cadre", "strategie"], type: "vraifaux",
      affirmation: "Dans un arbre de T, la règle de réflexivité s'applique aussi aux mondes créés après coup.",
      juste: true,
      pourquoi: "La réflexivité vaut pour **tout** monde de la branche : chaque monde neuf reçoit sa ligne « w R w », comme chaque monde neuf reçoit les $□$ de son créateur.",
    },
    {
      id: "a14", niveau: 3, notions: ["regle-diamant", "regles-prop", "fermeture"], type: "valide-modal",
      formule: "◇(p ∨ q) → ◇p ∨ ◇q", systeme: "K",
      consigne: "Valide dans K ? L'arbre de la négation crée un monde, bifurque et se ferme (ou non).",
    },
    {
      id: "a15", niveau: 3, notions: ["regle-boite", "contre-modele"], type: "valide-modal",
      formule: "□(p ∨ q) → □p ∨ □q", systeme: "K",
      consigne: "Réfute-la : donne un modèle où $□(p ∨ q)$ est vraie mais ni $□p$ ni $□q$.",
      indice: "Il faut deux mondes accessibles.",
    },
    {
      id: "a16", niveau: 3, notions: ["contre-modele", "regle-diamant"], type: "construire-kripke",
      vraies: ["□(p → q)", "◇p", "◇¬q"], fausses: [], systeme: "T",
      consigne: "Construis un modèle réflexif et un monde où $p → q$ est nécessaire, où $p$ est possible et où $¬q$ est possible. Combien de mondes accessibles te faut-il ?",
    },
    {
      id: "a17", niveau: 3, notions: ["contre-modele"], type: "monde",
      modele: fourche, formule: "□p ∨ □q", monde: "w0",
    },
    {
      id: "a18", niveau: 3, notions: ["contre-modele", "regle-boite"], type: "mondes",
      modele: fourche, formule: "p ∨ q",
      consigne: "Dans le modèle lu sur la branche ouverte de $¬(□(p ∨ q) → □p ∨ □q)$, touche les mondes où $p ∨ q$ est vraie.",
    },
    {
      id: "a19", niveau: 3, notions: ["regles-cadre", "systemes-arbres"], type: "valide-modal",
      formule: "p → □◇p", systeme: "B",
      consigne: "Valide dans B ? La symétrie ramène w1 vers w0.",
    },
    {
      id: "a20", niveau: 3, notions: ["regles-cadre", "systemes-arbres", "contre-modele"], type: "valide-modal",
      formule: "p → □◇p", systeme: "T",
      consigne: "La même formule dans T. Construis le contre-modèle.",
      indice: "w0 voit w1, mais w1 ne voit pas w0, et $p$ est fausse en w1.",
    },
    {
      id: "a21", niveau: 3, notions: ["regles-cadre", "systemes-arbres"], type: "valide-modal",
      formule: "□p → □□p", systeme: "S4",
      consigne: "Valide dans S4 ? Quelle règle de cadre ferme l'arbre ?",
    },
    {
      id: "a22", niveau: 3, notions: ["regles-cadre", "contre-modele"], type: "valide-modal",
      formule: "□p → □□p", systeme: "T",
      consigne: "Dans T, la formule n'est pas valide. Construis le contre-modèle.",
      indice: "Trois mondes en chaîne, réflexifs : w0 voit w1, w1 voit w2.",
    },
    {
      id: "a23", niveau: 3, notions: ["regles-cadre", "strategie"], type: "qcm",
      question: "Dans un arbre de S4, une branche contient « w0 R w1 » et « w1 R w2 ». Quelle ligne les règles de cadre ajoutent-elles ?",
      options: [
        { t: "« w0 R w2 », par transitivité.", juste: true, pourquoi: "Si w0 voit w1 et w1 voit w2, alors w0 voit w2 : règle 4." },
        { t: "« w2 R w1 », par symétrie.", pourquoi: "La symétrie n'est pas une propriété de S4 (elle l'est de B et S5)." },
        { t: "« w1 R w0 », par symétrie.", pourquoi: "S4 n'est pas symétrique." },
        { t: "Seulement « w0 R w0 », « w1 R w1 », « w2 R w2 ».", pourquoi: "Ce sont les lignes de la réflexivité, que S4 ajoute aussi, mais la transitivité ajoute « w0 R w2 »." },
      ],
    },
    {
      id: "a32", niveau: 3, notions: ["terminaison"], type: "nombre",
      question: "Combien de mondes (w0 compris) l'arbre de $¬(□(p ∨ q) → □p ∨ □q)$ en K contient-il ?",
      reponse: 3,
      pourquoi: "Les deux négations $¬□p$ et $¬□q$ créent chacune un monde : w1 et w2, accessibles depuis w0.",
    },
    {
      id: "a37", niveau: 3, notions: ["histoire-arbres"], type: "vraifaux",
      affirmation: "La méthode de Fitting étiquette les formules par des préfixes, tandis que ce cours nomme les mondes et écrit explicitement des lignes « w R v ».",
      juste: true,
      pourquoi: "Fitting (1983) emploie des préfixes comme 1, 1.1, 1.1.2 ; la présentation étiquetée avec lignes d'accessibilité est la variante de Priest, adoptée ici.",
    },
    {
      id: "a38", niveau: 3, notions: ["correction-arbre"], type: "qcm",
      question: "Dans la preuve de correction, pourquoi la règle ◇ conserve-t-elle une branche satisfaisable ?",
      options: [
        { t: "Parce que $◇φ$ vraie en f(w) fournit un monde accessible qui satisfait $φ$, auquel on associe le nom neuf.", juste: true, pourquoi: "Le nom étant neuf, on peut prolonger f sans contredire rien d'autre." },
        { t: "Parce qu'on réutilise un monde existant.", pourquoi: "Le nom doit être neuf, et c'est ce qui rend l'argument valable." },
        { t: "Parce que $◇φ$ est une tautologie.", pourquoi: "Ce n'est pas une tautologie ; la règle l'exploite seulement quand elle est vraie." },
        { t: "Parce que le modèle est réflexif.", pourquoi: "La réflexivité n'intervient pas dans la règle ◇." },
      ],
    },
    {
      id: "a41", niveau: 3, notions: ["contre-modele", "regles-cadre"], type: "cadre",
      modele: mckinsey,
      proprietes: ["reflexif", "seriel", "symetrique", "transitif", "euclidien"],
      consigne: "Le modèle lu sur la branche ouverte de McKinsey en S4. Quelles propriétés a sa relation ?",
    },
    {
      id: "a42", niveau: 3, notions: ["systemes-arbres", "regles-cadre"], type: "valide-modal",
      formule: "□p → □□p", systeme: "KD45",
      consigne: "L'axiome 4 est-il valide dans KD45 ? Pense à la règle de transitivité.",
    },
    {
      id: "a24", niveau: 4, notions: ["systemes-arbres", "regles-cadre"], type: "valide-modal",
      formule: "◇p → □◇p", systeme: "S5",
      consigne: "L'axiome 5 est-il valide dans S5 ? Essaie de le prouver par un arbre.",
    },
    {
      id: "a25", niveau: 4, notions: ["systemes-arbres", "contre-modele"], type: "valide-modal",
      formule: "◇p → □◇p", systeme: "S4",
      consigne: "Dans S4, la formule n'est pas valide. Construis le contre-modèle (réflexif et transitif).",
      indice: "Deux mondes accessibles depuis w0 : l'un avec $p$, l'autre qui ne voit pas le premier.",
    },
    {
      id: "a26", niveau: 4, notions: ["systemes-arbres"], type: "valide-modal",
      formule: "◇p → □◇p", systeme: "K5",
      consigne: "Dans K5, l'euclidianité suffit-elle à valider cette formule ?",
    },
    {
      id: "a27", niveau: 4, notions: ["systemes-arbres", "regles-cadre"], type: "valide-modal",
      formule: "□(□p → p) → □p", systeme: "S4",
      consigne: "Cette formule est l'axiome de Löb. Est-elle valide dans S4 ? Sinon, construis le contre-modèle.",
      indice: "Un monde unique, qui se voit lui-même, où $p$ est fausse.",
    },
    {
      id: "a28", niveau: 4, notions: ["consequence-arbre", "regle-diamant"], type: "valide-modal",
      formule: "◇q", systeme: "K", premisses: ["□(p → q)", "◇p"],
      consigne: "Mets les prémisses et la négation de la conclusion au même monde w0 : l'arbre se ferme-t-il ?",
    },
    {
      id: "a29", niveau: 4, notions: ["consequence-arbre", "contre-modele"], type: "valide-modal",
      formule: "□q", systeme: "K", premisses: ["p"],
      consigne: "Est-ce que $□q$ découle localement de $p$ ? Sinon, construis le contre-modèle.",
    },
    {
      id: "a30", niveau: 4, notions: ["terminaison", "blocage"], type: "qcm",
      question: "Dans quel système l'arbre de $◇q ∧ □◇q$ ne finirait-il jamais sans blocage ?",
      options: [
        { t: "K4 : chaque monde créé reçoit $◇q$ et exige un successeur.", juste: true, pourquoi: "La transitivité fait arriver $□◇q$ à tous les descendants, qui exigent chacun un nouveau monde : c'est une chaîne infinie sans blocage." },
        { t: "K : la profondeur modale borne l'arbre.", pourquoi: "En K l'arbre s'arrête après deux niveaux : $□◇q$ a une profondeur de 2." },
        { t: "T : la réflexivité suffit à satisfaire $◇q$.", pourquoi: "La profondeur modale borne aussi l'arbre de T, et la réflexivité n'ajoute que des boucles." },
        { t: "Dans aucun : un arbre termine toujours.", pourquoi: "Il termine grâce au blocage ; sans lui, certains systèmes divergent." },
      ],
    },
    {
      id: "a31", niveau: 4, notions: ["blocage"], type: "vraifaux",
      affirmation: "Un monde est bloqué quand l'un de ses ancêtres porte au moins toutes ses formules, et le modèle lu renvoie alors les flèches vers cet ancêtre.",
      juste: true,
      pourquoi: "C'est la définition du blocage : le monde bloqué n'apporterait rien de neuf, on l'identifie à l'ancêtre. D'où la boucle dans le modèle de $◇q ∧ □◇q$.",
    },
    {
      id: "a34", niveau: 4, notions: ["correction-arbre"], type: "vraifaux",
      affirmation: "Si l'arbre de $¬φ$ se ferme dans S, alors $φ$ est valide dans S.",
      juste: true,
      pourquoi: "C'est la correction : si $¬φ$ avait un modèle dans S, la branche initiale serait satisfaisable, et chaque règle en garderait une satisfaisable ; aucune branche satisfaisable ne se ferme.",
    },
    {
      id: "a43", niveau: 4, notions: ["blocage", "regles-cadre"], type: "cadre",
      modele: boucle,
      proprietes: ["reflexif", "seriel", "symetrique", "transitif", "euclidien"],
      consigne: "Le modèle bouclé lu sur l'arbre de $◇q ∧ □◇q$ en K4. Quelles propriétés a sa relation ? (Il est en fait un modèle de KD45.)",
    },
    {
      id: "a44", niveau: 4, notions: ["systemes-arbres", "contre-modele"], type: "valide-modal",
      formule: "□p → □□p", systeme: "K5",
      consigne: "L'euclidianité ne donne pas la transitivité. Construis un contre-modèle de l'axiome 4 dans K5.",
      indice: "Trois mondes : w0 voit w1, qui voit w2 ; l'euclidianité impose « w1 R w1 », « w2 R w1 » et « w2 R w2 ».",
    },
    {
      id: "a33", niveau: 5, notions: ["terminaison", "systemes-arbres"], type: "qcm",
      question: "Pourquoi l'arbre d'un système comme K, T ou B se termine-t-il sans blocage ?",
      options: [
        { t: "Parce que la profondeur modale des formules d'un monde diminue à chaque pas.", juste: true, pourquoi: "Un monde à k pas de la racine ne porte que des formules de profondeur au plus d − k : on ne peut créer plus de d niveaux." },
        { t: "Parce que le nombre de variables est fini.", pourquoi: "Cela borne les valuations, pas la hauteur de l'arbre." },
        { t: "Parce que la relation est réflexive.", pourquoi: "K n'est pas réflexif, et la réflexivité ne borne rien par elle-même : ce sont les profondeurs modales qui bornent l'arbre." },
        { t: "Parce que les formules sont finies : l'arbre est donc fini dans tous les systèmes.", pourquoi: "En K4 ou S4, la transitivité peut créer une chaîne infinie sans blocage." },
      ],
    },
    {
      id: "a35", niveau: 5, notions: ["completude-arbre", "contre-modele"], type: "qcm",
      question: "Une branche est ouverte et achevée. Que garantit le théorème de complétude ?",
      options: [
        { t: "Le modèle lu sur la branche rend vraies les formules de départ en w0.", juste: true, pourquoi: "C'est le lemme de vérité : toute formule de la branche est vraie en son monde, dans le modèle de la branche." },
        { t: "La formule de départ est valide.", pourquoi: "C'est le contraire : la formule de départ est $¬φ$, et un modèle la satisfait, donc $φ$ n'est pas valide." },
        { t: "Il faut continuer jusqu'à créer une infinité de mondes.", pourquoi: "Une branche achevée est finie." },
        { t: "La branche se fermera dès qu'on applique une règle de plus.", pourquoi: "Achevée veut dire qu'aucune règle n'apporte de ligne nouvelle." },
      ],
    },
    {
      id: "a39", niveau: 5, notions: ["completude-arbre"], type: "vraifaux",
      affirmation: "Si l'arbre de $¬φ$ ne se ferme pas dans S, alors $φ$ possède un contre-modèle dans S.",
      juste: true,
      pourquoi: "C'est la complétude : une branche ouverte achevée donne un modèle de S qui satisfait $¬φ$ en w0. Dans le moteur du cours, ce modèle est en outre vérifié.",
    },
    {
      id: "a45", niveau: 5, notions: ["systemes-arbres", "contre-modele"], type: "valide-modal",
      formule: "◇□p → □p", systeme: "S4",
      consigne: "Valide dans S5, cette formule ne l'est pas dans S4. Construis le contre-modèle.",
      indice: "w0 voit w1, où $□p$ est vraie, et w2, où $p$ est fausse ; les deux sont réflexifs.",
    },
    {
      id: "a46", niveau: 5, notions: ["consequence-arbre", "completude-arbre"], type: "vraifaux",
      affirmation: "Pour la conséquence globale dans K, il suffit toujours d'ajouter aux prémisses leurs nécessitations jusqu'à la profondeur modale de la conclusion.",
      juste: false,
      pourquoi: "Le nombre de couches nécessaire dépend aussi des prémisses : avec $◇p$ et $p → □⊥$, la conclusion $⊥$ (profondeur 0) n'est conséquence globale qu'après ajout d'une couche de $□$.",
    },
    {
      id: "a47", niveau: 1, notions: ["lire-arbre", "regle-boite"], type: "qcm",
      question: "Dans un arbre modal, que signifie la justification « □ (2, 6) » à côté d'une ligne ?",
      options: [
        { t: "La ligne a été obtenue par la règle □, appliquée à la formule de la ligne 2 et à la ligne d'accessibilité 6.", juste: true, pourquoi: "Les nombres sont des numéros de lignes : la ligne 2 porte une formule $□φ$, la ligne 6 dit qu'un monde est accessible ; la règle □ y place $φ$." },
        { t: "Les lignes 2 et 6 se contredisent.", pourquoi: "Une contradiction se lit sous une croix, au bout d'une branche fermée, et non dans une justification." },
        { t: "Le monde w2 voit le monde w6.", pourquoi: "Les nombres désignent des lignes de l'arbre, pas des mondes ; une accessibilité s'écrit « w R v »." },
        { t: "La règle □ a créé deux mondes neufs.", pourquoi: "La règle □ ne crée aucun monde : elle propage une formule vers un monde déjà accessible. C'est la règle ◇ qui crée." },
      ],
    },
    {
      id: "a48", niveau: 2, notions: ["lire-arbre", "regle-diamant"], type: "nombre",
      question: "Dans l'arbre de la négation de l'axiome K, en K (début du chapitre), combien de mondes apparaissent, w0 compris ?",
      reponse: 2,
      pourquoi: "w0 et w1. Seule la formule $¬□q$, lue $◇¬q$, demande un monde neuf ; la règle □ apporte ensuite $p → q$ et $p$ dans ce même monde w1, sans en créer d'autre.",
    },
    {
      id: "a49", niveau: 2, notions: ["lire-arbre", "fermeture"], type: "qcm",
      question: "Au bout d'une branche, une croix × porte la mention « 9 / 10 ». Que veut-elle dire ?",
      options: [
        { t: "La branche est fermée : les lignes 9 et 10 se contredisent, au même monde.", juste: true, pourquoi: "La croix marque une branche fermée, et les deux numéros désignent la formule et sa négation qui la ferment." },
        { t: "La branche est ouverte et achevée.", pourquoi: "Une branche ouverte et achevée finit par un rond ○, et son contre-modèle est dessiné sous l'arbre." },
        { t: "Il reste à appliquer les règles des lignes 9 et 10.", pourquoi: "Une branche fermée est terminée : on ne la développe plus." },
        { t: "Les mondes w9 et w10 sont inaccessibles.", pourquoi: "Les nombres désignent des lignes, pas des mondes." },
      ],
    },
  ],
};
