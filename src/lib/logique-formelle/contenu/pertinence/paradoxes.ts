import type { Chapitre, Exercice } from "../types";

/* Quelques abréviations pour les exercices à matrice (le moteur recalcule chaque clé). */
const taut = (id: string, niveau: 1 | 2 | 3 | 4 | 5, notions: string[], matrice: string, formule: string, explication: string): Exercice => ({ id, niveau, notions, type: "tautologie-n", matrice, formule, explication });
const csq = (id: string, niveau: 1 | 2 | 3 | 4 | 5, notions: string[], matrice: string, premisses: string[], conclusion: string, explication: string): Exercice => ({ id, niveau, notions, type: "consequence-n", matrice, premisses, conclusion, explication });

/* Les exercices se présentent du niveau 1 au niveau 5 (le tri est stable : l'ordre d'écriture est gardé à niveau égal). */
const parNiveau = (l: Exercice[]): Exercice[] => [...l].sort((a, b) => a.niveau - b.niveau);

export const paradoxes: Chapitre = {
  id: "paradoxes",
  titre: "Les paradoxes de l'implication",
  resume: "Le vrai découle de tout, le faux implique tout : les paradoxes de l'implication matérielle et de l'implication stricte, et l'idée de pertinence qui naît pour les écarter (Orlov, Ackermann, Anderson et Belnap).",
  notions: [
    { id: "mat", nom: "Les paradoxes de l'implication matérielle : $p → (q → p)$ et $¬p → (p → q)$" },
    { id: "lineaire", nom: "La linéarité $(p → q) ∨ (q → p)$ et les autres thèses étranges" },
    { id: "stricte", nom: "Les paradoxes de l'implication stricte de Lewis" },
    { id: "pertinence", nom: "L'idée de pertinence : un lien de contenu entre antécédent et conséquent" },
    { id: "histoire", nom: "Histoire : Orlov, Ackermann, Anderson et Belnap, *Entailment*" },
    { id: "pragmatique", nom: "La défense pragmatique de l'implication matérielle (Grice, Jackson)" },
    { id: "rm3", nom: "Réfuter un paradoxe par une matrice : RM3" },
    { id: "explosion", nom: "Explosion, tiers exclu et pertinence" },
    { id: "para", nom: "Pertinence et paraconsistance : deux projets distincts" },
    {
      "id": "signes-implication",
      "nom": "→, ⊃, ⥽, ⊢ et ½ : cinq façons de dire « si… alors » et une valeur ambiguë"
    },
  ],
  sections: [
    {
      id: "matterielle",
      titre: "Ce que l'implication matérielle accepte",
      blocs: [
        {
          b: "p",
          t: "Le connecteur $→$ de la logique classique est faux dans un seul cas : antécédent vrai, conséquent faux (voir le chapitre « Les connecteurs, un par un » de la logique propositionnelle, où ses bizarreries ont été signalées). Les logiques de la pertinence naissent d'un constat : certaines de ses conséquences ne peuvent pas être celles d'une vraie relation de *conséquence*, ni même d'un vrai « si… alors… ». Ce chapitre les classe, les rend précises, et dit ce que veut la pertinence. Les chapitres suivants construisent les systèmes qui l'honorent.",
        },
        {
          b: "def",
          titre: "paradoxes de l'implication matérielle",
          t: [
            "On appelle **paradoxes de l'implication matérielle** les thèses classiques qui, lues comme des affirmations sur ce qui découle de quoi, choquent l'intuition. Les deux principaux se démontrent en une ligne par la table de $→$ :",
            "**Le vrai est impliqué par tout** (*verum ex quolibet*) : $p → (q → p)$. Si $p$ est vraie, $q → p$ l'est aussi, quel que soit $q$.",
            "**Le faux implique tout** (*ex falso quodlibet*) : $¬p → (p → q)$. Si $p$ est fausse, $p → q$ est vraie, quel que soit $q$.",
          ],
        },
        {
          b: "table",
          f: ["p → (q → p)", "¬p → (p → q)"],
          colonnes: "toutes",
          legende: "Les deux paradoxes sont des tautologies : aucune ligne ne les rend fausses. C'est ce que la pertinence refuse d'appeler des lois de l'implication.",
        },
        {
          b: "ex",
          titre: "des phrases qui ne sont pas des raisons",
          t: [
            "« S'il pleut à Laval, alors (si le chat dort, il pleut à Laval) » : c'est une thèse de la logique classique, et pourtant le sommeil du chat n'a rien à voir avec la pluie.",
            "« Si la Terre n'est pas ronde, alors (si la Terre est ronde, alors 2 + 2 = 5) » : c'est $¬p → (p → q)$ avec $p$ = « la Terre est ronde » et $q$ = « 2 + 2 = 5 ». Rien dans « la Terre est ronde » ne mène à $q$.",
          ],
        },
        {
          b: "p",
          t: "Ces deux thèses ont des cousines, toutes tautologiques et toutes aussi étranges. Voici les principales, avec ce qu'elles semblent dire.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Tautologie en conséquent", t: "$p → (q ∨ ¬q)$ et $p → (q → q)$ : n'importe quoi implique une loi logique, même sans rapport." },
            { titre: "Contradiction en antécédent", t: "$(p ∧ ¬p) → q$ : une contradiction implique tout (c'est l'explosion, vue au chapitre « L'explosion et son refus » de la logique paraconsistante)." },
            { titre: "Implication niée", t: "$¬(p → q) → p$ et $¬(p → q) → ¬q$ : nier une implication, c'est affirmer son antécédent et nier son conséquent. Rien d'étonnant pour la matérielle ; mais « il n'est pas vrai que, si Zayd est riche, alors il est heureux » ne dit pas que Zayd est riche." },
            { titre: "Renforcement", t: "$(p ∧ q) → (p → q)$ : de la vérité de deux phrases, on tire un lien conditionnel entre elles." },
            { titre: "Loi de Peirce", t: "$((p → q) → p) → p$ : une thèse qui ne se lit pas aisément en termes de lien, mais qui dépend de la même table. Elle n'est pas un « paradoxe » au sens strict, mais la pertinence la rejette aussi." },
          ],
        },
        {
          b: "h",
          t: "La linéarité",
        },
        {
          b: "thm",
          nom: "linéarité de l'implication matérielle",
          t: "Pour toutes phrases $p$ et $q$, la formule $(p → q) ∨ (q → p)$ est une tautologie classique.",
          preuve: "Supposons $p → q$ fausse : alors $p$ est vraie et $q$ fausse. Dans ce cas $q → p$ est vraie, puisque son conséquent $p$ est vrai. Donc l'une des deux implications au moins est vraie, sous toute valuation.",
        },
        {
          b: "ex",
          titre: "« ou bien… ou bien »",
          t: "« Ou bien (si Paris est en France, alors le chat est noir), ou bien (si le chat est noir, alors Paris est en France) » : la phrase est vraie en logique classique, quelles que soient les couleurs du chat. Aucune des deux branches n'exprime pourtant un lien. On l'appelle aussi *axiome de Dummett* : ajoutée à la logique intuitionniste, elle donne la logique de Gödel-Dummett, étudiée avec les logiques multivaluées.",
        },
        {
          b: "rem",
          titre: "tous ces paradoxes ont la même origine",
          t: "Ils découlent de ce que $p → q$ se réduit à $¬p ∨ q$. Dès que l'un des membres est vrai (ou que l'antécédent est faux), la disjonction est vraie, et la table ne regarde jamais s'il existe un lien entre $p$ et $q$. Le problème est donc la **vérifonctionnalité** de l'implication : une fonction de la seule valeur de vérité de ses composantes ne peut pas mesurer un rapport de contenu.",
        },
      ],
    },
    {
      id: "stricte",
      titre: "L'implication stricte : un remède incomplet",
      blocs: [
        {
          b: "p",
          t: "C. I. Lewis avait déjà cherché à remplacer $→$ par une implication plus exigeante : $p$ implique strictement $q$ quand il est *impossible* que $p$ soit vraie et $q$ fausse. Le chapitre « Le langage modal » de la logique modale la définit et démontre ses deux paradoxes : une impossibilité implique strictement tout, et une nécessité est impliquée strictement par tout (en particulier *(p ∧ ¬p) ⥽ q* et *q ⥽ (p ∨ ¬p)*). On a gagné quelque chose : $p → (q → p)$ n'est plus une thèse de l'implication stricte, car deux phrases contingentes vraies ne sont pas liées strictement. Mais on a déplacé le problème plutôt que supprimé.",
        },
        {
          b: "p",
          t: "Le diagnostic des relevantistes est celui qu'on a déjà fait pour la matérielle : tant que l'implication se définit par *« il n'y a pas de cas où… »* (cas réels pour la matérielle, cas possibles pour la stricte), elle est triviale quand l'antécédent n'a aucun cas ou que le conséquent les a tous. Lewis assumait ces conséquences. Pour les logiciens de la pertinence, elles montrent que la nécessité ne remplace pas le lien.",
        },
        {
          b: "piege",
          titre: "pertinence et nécessité sont deux demandes différentes",
          t: "Il y a deux défauts à corriger, et on les confond souvent. Le **défaut modal** : une implication devrait valoir par nécessité et non par accident (c'est ce que corrige l'implication stricte). Le **défaut de pertinence** : une implication devrait relier des contenus (ce que l'implication stricte ne corrige pas). Le système E d'Anderson et Belnap vise les deux à la fois ; le système R vise surtout la pertinence. Le sous-titre d'*Entailment* en témoigne : « la logique de la pertinence et de la nécessité ».",
        },
      ],
    },
    {
      id: "idee",
      titre: "L'idée de pertinence",
      blocs: [
        {
          b: "def",
          titre: "pertinence",
          t: [
            "Une implication $φ → ψ$ est **pertinente** quand l'antécédent et le conséquent sont liés par leur contenu : la vérité de $φ$ est une raison de la vérité de $ψ$, et non un simple accident de leurs valeurs.",
            "Une logique est dite de la **pertinence** (*relevance logic*, ou *relevant logic* chez les Australiens et les Britanniques) quand elle refuse comme théorèmes les implications où ce lien manque, et en particulier les paradoxes ci-dessus. Ce n'est pas une définition formelle : les chapitres suivants en donnent un critère nécessaire (le partage des variables) et des systèmes précis.",
          ],
        },
        {
          b: "p",
          t: "On entend trois intuitions sous le mot, qui s'accordent en pratique :",
        },
        {
          b: "liste",
          items: [
            "**Le lien de contenu** : $p → q$ ne devrait pas être un théorème si $p$ et $q$ parlent de choses sans rapport (les phrases n'ont pas de variable commune).",
            "**L'usage** : pour démontrer $q$ à partir de $p$, il faut *se servir* de $p$ ; une hypothèse qui ne sert à rien ne doit pas pouvoir être « introduite » dans l'implication (c'est la lecture de la déduction à indices, au chapitre « Les systèmes R et E »).",
            "**La nécessité du lien** (pour E) : le lien doit être de nature à valoir en toutes circonstances.",
          ],
          num: true,
        },
        {
          b: "p",
          t: "La conséquence immédiate est que la déduction, telle qu'on l'enseigne ailleurs dans ce cours, est trop libre : le théorème de la déduction y relie sans contrôle « $φ$ entraîne $ψ$ » à « $φ → ψ$ » et l'affaiblissement (ajouter une hypothèse inutile) y est toujours permis. Les logiques de la pertinence sont des **logiques sous-structurelles** : elles restreignent les règles structurelles (affaiblissement, parfois contraction ou permutation) plutôt que les règles propres aux connecteurs.",
        },
        {
          b: "histoire",
          titre: "d'Orlov à Entailment",
          t: [
            "**1928.** Le logicien russe **Ivan Orlov** publie dans le *Matematicheskii Sbornik* un calcul de la « compatibilité des propositions », dont les axiomes pour l'implication sont ceux qu'on retrouvera, un demi-siècle plus tard, dans la logique R : c'est probablement la première axiomatisation de ce type ; elle est restée largement ignorée jusqu'à sa redécouverte, dans les années 1970.",
            "**1933.** William Parry propose l'*implication analytique*, qui exige que le conséquent ne contienne aucune variable absente de l'antécédent : un critère de contenu, plus fort que la pertinence usuelle. **1950-1951.** Moh Shaw-Kwei (1950) et Alonzo Church (1951) étudient la « théorie faible de l'implication », fragment purement implicatif où l'affaiblissement $p → (q → p)$ n'est pas un théorème : c'est le fragment implicatif de R.",
            "**1956.** **Wilhelm Ackermann** publie « Begründung einer strengen Implikation » (*Journal of Symbolic Logic*, 21) : sa *strenge Implikation* (implication rigoureuse) veut que l'implication soit à la fois nécessaire et liée par le contenu, et il y pose la règle *γ* que le chapitre « Le syllogisme disjonctif en question » examine.",
            "**Années 1950-1970.** **Alan Ross Anderson** et **Nuel Belnap** reprennent le projet (dont « The pure calculus of entailment », 1962), l'organisent autour des systèmes E (*entailment*) et R (*relevant implication*), et le publient en un grand traité : *Entailment : The Logic of Relevance and Necessity*, vol. I (Princeton, 1975), vol. II (avec J. Michael Dunn, 1992).",
            "**1972-1973.** **Richard Routley** et **Robert Meyer** donnent la sémantique à relation ternaire (chapitre « La sémantique de Routley et Meyer »). **Après 1975.** La famille s'élargit : *Relevant Logics and Their Rivals* (Routley, Plumwood, Meyer et Brady, 1982), *Relevant Logic* de Stephen Read (1988), puis les travaux de Dunn, Restall et Mares la rattachent aux logiques sous-structurelles.",
          ],
        },
        {
          b: "rem",
          titre: "pertinence et logiques connexives",
          t: "Ne confonds pas la pertinence avec les **logiques connexives** (Aristote, Boèce, McCall 1966), qui adoptent au contraire comme théorèmes des thèses absentes de la logique classique, comme $¬(p → ¬p)$ (thèse d'Aristote) ou $(p → q) → ¬(p → ¬q)$ (thèse de Boèce), parce que, intuitivement, un énoncé ne peut pas impliquer sa propre négation. Les deux familles partagent le souci du lien, mais traitent des thèses différentes : par exemple $(p → ¬p) → ¬p$ est un théorème de R.",
        },
      ],
    },
    {
      id: "defense",
      titre: "Pour et contre la défense de l'implication matérielle",
      blocs: [
        {
          b: "p",
          t: "Faut-il vraiment modifier la logique ? Beaucoup de logiciens répondent que non : les paradoxes sont des illusions, nées de ce qu'on confond ce qu'on *dit* et ce qu'on *suggère*. C'est la ligne de Paul Grice (« Logic and Conversation », 1975, repris dans *Studies in the Way of Words*, 1989) et de Frank Jackson (« On Assertion and Indicative Conditionals », 1979), que le chapitre « Indicatifs et contrefactuels » de la logique conditionnelle expose parmi les théories des indicatifs. On n'en reprend ici que ce qui touche la pertinence.",
        },
        {
          b: "def",
          titre: "défense pragmatique",
          t: "La **défense pragmatique** soutient que « si $p$ alors $q$ » du français a bien les conditions de vérité de $p → q$, mais qu'on ne l'asserte, en conversation, que lorsqu'on a une raison de passer de $p$ à $q$ : asserter la phrase quand on sait déjà que $p$ est fausse, ou que $q$ est vraie, serait inutilement faible (maxime de quantité) et trompeur. Les paradoxes sont donc *vrais mais mal assertables*, non faux.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce qu'elle explique bien", t: "Pourquoi « si la lune est un fromage, alors Paris est en France » sonne étrangement alors que $¬p ∨ q$ est vraie : on ne parle pas comme cela quand on connaît la vérité de $q$." },
            { titre: "Ce qu'elle explique mal", t: "Les phrases où le conditionnel est *enchâssé*. La table prédit que $¬(p → q)$ entraîne $p$ ; or « il n'est pas vrai que, si Dieu existe, les prières sont exaucées » ne dit pas que Dieu existe. Une implicature de conversation ne corrige pas ce qui entre dans les conditions de vérité d'une phrase composée : la défense devient alors ad hoc." },
            { titre: "Le point des relevantistes", t: "Même si le langage ordinaire s'explique ainsi, la question change quand il s'agit de la *conséquence* : une logique est un modèle de ce qui suit de quoi, pas de ce qu'on peut dire poliment. Pour Anderson et Belnap, une relation qui laisse passer de $p$ à $q$ sans aucun lien ne peut pas définir un raisonnement valide." },
          ],
        },
        {
          b: "p",
          t: "Le débat reste ouvert, mais il faut bien noter ce que les logiques de la pertinence ne prétendent pas. Elles ne disent pas que la logique classique soit incohérente : tout théorème de R est un théorème classique, et les logiciens de la pertinence reconnaissent la validité *classique* de $p → (q → p)$. Elles disent que le symbole $→$ qui y figure n'est pas la bonne explication de « implique ». Elles introduisent d'ailleurs, à côté de leur implication, une opération matérielle ($¬φ ∨ ψ$) où ces thèses sont conservées (voir le chapitre « Les systèmes R et E »).",
        },
        {
          "b": "h",
          "t": "Quel « si… alors » ? →, ⊃, ⥽, ⊢"
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "→ en logique classique",
              "t": "C'est $¬p ∨ q$ : une table de vérité, fausse seulement si $p$ est vrai et $q$ faux. Dans la première partie de ce chapitre, c'est ce → que l'on critique."
            },
            {
              "titre": "→ en logique de la pertinence",
              "t": "Le même signe, dans R et E, désigne une implication **à lien** : elle n'a pas de table, elle se juge par un système de règles ou par la sémantique de Routley et Meyer. À partir du chapitre « Les systèmes R et E », c'est ce sens qu'il faut lire."
            },
            {
              "titre": "⊃ : la matérielle, dans les textes de pertinence",
              "t": "Pour garder le signe → à l'implication pertinente, ces textes écrivent $φ ⊃ ψ$ pour la matérielle, définie par $¬φ ∨ ψ$ : c'est le → classique de la carte précédente. Les paradoxes, écrits avec ⊃, sont des théorèmes de R ; écrits avec →, non."
            },
            {
              "titre": "⥽ : l'implication stricte de Lewis",
              "t": "*φ ⥽ ψ* est la nécessité de la matérielle, *□(φ ⊃ ψ)* (□ se lit « il est nécessaire que » et ◇ « il est possible que » : voir la logique modale) : « il est impossible que φ soit vraie et ψ fausse ». Elle évite les deux premiers paradoxes (ceux de la matérielle) mais garde « l'impossible implique tout » et « le nécessaire est impliqué par tout »."
            },
            {
              "titre": "⊢ et ⊨ : la conséquence, pas un connecteur",
              "t": "$p ⊢ q$ dit que $q$ se **démontre** à partir de $p$ ; $p → q$ est une **formule**. En logique classique les deux se répondent par le théorème de la déduction. En logique de la pertinence, la déduction est plus fine (hypothèses utilisées), et on distingue les deux avec soin."
            },
            {
              "titre": "½ de RM3, ½ de K3",
              "t": "Dans RM3 (ci-dessous), la valeur ½ veut dire « vrai **et** faux » et elle est désignée ; dans K3 elle veut dire « ni vrai ni faux » et n'est pas désignée. Les tables de ¬, ∧, ∨ sont les mêmes, la lecture et la désignation changent : c'est la même opposition que celle de LP et de K3 (voir la logique des logiques paraconsistantes)."
            }
          ]
        },
        {
          b: "retenir",
          t: [
            "Les paradoxes de l'implication matérielle : $p → (q → p)$ (le vrai est impliqué par tout), $¬p → (p → q)$ (le faux implique tout), $(p → q) ∨ (q → p)$ (linéarité).",
            "L'implication stricte de Lewis les atténue mais en garde deux autres : l'impossible implique tout, le nécessaire est impliqué par tout.",
            "La pertinence demande un lien de contenu (variables communes), l'usage des hypothèses et, pour E, la nécessité du lien.",
            "La défense de Grice et de Jackson traite les paradoxes comme des faits d'assertion ; les relevantistes répondent que la conséquence n'est pas une affaire de conversation.",
          ],
        },
      ],
    },
    {
      id: "matrice",
      titre: "Une première arme : la matrice RM3",
      blocs: [
        {
          b: "p",
          t: "Avant de construire le système R, on peut déjà *prouver* qu'une thèse n'y appartient pas, grâce à une matrice à trois valeurs, appelée **RM3**, due à Bolesław Sobociński (1952). Son origine et sa place exacte dans la famille sont au chapitre « La sémantique de Routley et Meyer » ; il suffit ici de savoir s'en servir comme d'un test de non-théorème.",
        },
        {
          b: "matrice",
          matrice: "RM3",
          operateurs: ["imp"],
          legende: "Les trois valeurs sont 1 (vrai seulement), ½ (à la fois vrai et faux) et 0 (faux seulement). Les valeurs **désignées** sont 1 et ½. La négation échange 1 et 0 et laisse ½ ; $a → b$ vaut $¬a ∨ b$ si *a ≤ b*, et $¬a ∧ b$ sinon.",
        },
        {
          b: "thm",
          nom: "RM3 est un modèle de R",
          t: "Tout théorème de R prend une valeur désignée sous toute valuation de RM3. Contraposée : une formule qui peut prendre la valeur 0 n'est pas un théorème de R (ni de E, ni de T).",
          preuve: "On vérifie que chaque axiome de R est désigné sous toute valuation (cas fini : *3^n* valuations pour $n$ variables), et que le modus ponens et l'adjonction préservent la désignation. Pour le modus ponens : si $a$ et $a → b$ sont désignées, $b$ l'est, car $a → b$ désignée avec $a$ désignée et $b$ valant 0 est impossible (si *a = 1* alors *1 → 0 = 0* ; si *a = ½* alors *½ → 0 = 0*). L'essentiel se lit dans la table, que l'on a sous les yeux.",
        },
        {
          b: "table-n",
          matrice: "RM3",
          f: ["p → (q → p)", "¬p → (p → q)"],
          colonnes: "toutes",
          legende: "Les deux paradoxes prennent la valeur 0 pour une seule valuation chacun : *p = ½* et *q = 1* pour le premier, *p = ½* et *q = 0* pour le second. Ce ne sont donc pas des théorèmes de R.",
        },
        {
          b: "p",
          t: "RM3 est en revanche trop *généreuse* en d'autres endroits : elle rend vraie la linéarité $(p → q) ∨ (q → p)$ et $(p ∧ ¬p) → (q ∨ ¬q)$ (voir le chapitre « Le partage des variables »), deux thèses que R rejette. L'outil réfute avec certitude, il ne prouve pas l'appartenance.",
        },
        {
          b: "table-n",
          matrice: "RM3",
          f: ["(p → q) ∨ (q → p)"],
          legende: "La linéarité est désignée sous toutes les valuations de RM3 : la matrice ne peut pas l'écarter. Pourtant ce n'est pas un théorème de R : ses deux côtés partagent des variables, et c'est un modèle de Routley et Meyer, au chapitre « La sémantique de Routley et Meyer », qui la réfute.",
        },
      ],
    },
    {
      id: "explosion",
      titre: "Explosion, tiers exclu, paraconsistance",
      blocs: [
        {
          b: "p",
          t: "Le plus connu des paradoxes est l'explosion $(p ∧ ¬p) → q$ : une contradiction implique tout (voir le chapitre « L'explosion et son refus » de la logique paraconsistante pour son histoire et sa preuve). Les logiques de la pertinence la rejettent comme **thèse** : $(p ∧ ¬p) → q$ n'est pas un théorème de R, ni de E, et la règle correspondante, $p, ¬p ⊢ q$, non plus. Elles sont donc paraconsistantes. Mais l'implication n'est pas la seule cause.",
        },
        {
          b: "table-n",
          matrice: "RM3",
          f: ["p ∧ ¬p", "(p ∧ ¬p) → q"],
          legende: "Quand $p$ vaut ½, $p ∧ ¬p$ vaut ½ : désignée. Si $q$ vaut 0, la conséquence échoue : l'implication $(p ∧ ¬p) → q$ prend alors la valeur 0.",
        },
        {
          b: "p",
          t: "Son dual, $p → (q ∨ ¬q)$ (tout implique une loi logique), est rejeté de la même façon, bien que $q ∨ ¬q$ reste un théorème de R. La pertinence est donc *symétrique* : elle sépare l'explosion et son contraire, les deux sans rapport de contenu.",
        },
        {
          b: "h",
          t: "Pertinence et paraconsistance : deux projets",
        },
        {
          b: "p",
          t: "Les deux projets se recoupent mais ne se confondent pas. La logique LP (voir le chapitre « La logique LP de Priest » de la logique paraconsistante) est paraconsistante sans être pertinente : son implication est la matérielle, de sorte qu'elle valide $p → (q → p)$ et $(p ∧ ¬p) → q$ comme tautologies. Elle refuse la *règle* $p, ¬p ⊢ q$, mais au prix du modus ponens pour son implication. Réciproquement, la pertinence n'est pas un autre nom de la paraconsistance : elle vise le lien de contenu, et c'est de là que vient la paraconsistance de toutes les logiques de la pertinence usuelles.",
        },
        {
          b: "table-n",
          matrice: "LP",
          f: ["p → (q → p)", "(p ∧ ¬p) → q"],
          legende: "Dans LP (valeurs V, B, F ; V et B désignées), les deux paradoxes restent des tautologies : l'implication est matérielle, donc l'étrangeté demeure. LP est paraconsistante, non pertinente.",
        },
        {
          b: "retenir",
          t: [
            "RM3 sert de test : une formule qui peut valoir 0 en RM3 n'est pas un théorème de R.",
            "L'inverse est faux : RM3 valide des thèses que R rejette (la linéarité $(p → q) ∨ (q → p)$, $(p ∧ ¬p) → (q ∨ ¬q)$).",
            "Pertinence et paraconsistance se recoupent sans se confondre : LP est paraconsistante mais non pertinente.",
          ],
        },
      ],
    },
  ],
  exercices: parNiveau([
    {
      id: "e01",
      niveau: 1,
      notions: ["mat"],
      type: "qcm",
      question: "Laquelle de ces formules est le paradoxe « le vrai est impliqué par tout » ?",
      options: [
        { t: "$p → (q → p)$", juste: true, pourquoi: "Si $p$ est vraie, $q → p$ est vraie quelle que soit $q$ : c'est le *verum ex quolibet*." },
        { t: "$¬p → (p → q)$", pourquoi: "C'est le paradoxe jumeau : le *faux* implique tout." },
        { t: "$(p ∧ q) → p$", pourquoi: "C'est l'élimination de la conjonction, qui n'a rien de paradoxal : le conséquent est contenu dans l'antécédent." },
        { t: "$p → p$", pourquoi: "C'est l'identité, une thèse que toutes les logiques de la pertinence acceptent." },
      ],
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["mat"],
      type: "qcm",
      question: "Laquelle de ces formules est le paradoxe « le faux implique tout » ?",
      options: [
        { t: "$¬p → (p → q)$", juste: true, pourquoi: "Si $p$ est fausse, $p → q$ est vraie pour tout $q$." },
        { t: "$p → (q → p)$", pourquoi: "C'est le *verum ex quolibet* : le vrai est impliqué par tout." },
        { t: "$(p → q) → (¬q → ¬p)$", pourquoi: "C'est la contraposition, qui est un théorème de R." },
        { t: "$p → (p ∨ q)$", pourquoi: "C'est l'introduction de la disjonction, un axiome de R." },
      ],
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["mat"],
      type: "statut",
      l: "prop",
      formule: "p → (q → p)",
      explication: "C'est une tautologie classique : si $p$ est vraie, $q → p$ l'est aussi. Cette formule est pourtant rejetée par les logiques de la pertinence.",
    },
    {
      id: "e04",
      niveau: 1,
      notions: ["mat"],
      type: "statut",
      l: "prop",
      formule: "¬p → (p → q)",
      explication: "Tautologie classique : quand $¬p$ est vraie, $p$ est fausse et $p → q$ est vraie. Pour un relevantiste, c'est une thèse trop forte.",
    },
    {
      id: "e05",
      niveau: 2,
      notions: ["mat", "pertinence"],
      type: "vraifaux",
      affirmation: "Les logiques de la pertinence disent que $p → (q → p)$ est fausse en logique classique.",
      juste: false,
      pourquoi: "La formule est une tautologie classique ; ce que la pertinence conteste, c'est qu'elle exprime une vraie implication, non qu'elle soit classiquement valide. Les théorèmes de R sont tous des théorèmes classiques.",
    },
    {
      id: "e06",
      niveau: 2,
      notions: ["lineaire"],
      type: "statut",
      l: "prop",
      formule: "(p → q) ∨ (q → p)",
      explication: "Tautologie classique : si $p → q$ est fausse, $p$ est vraie et $q$ fausse, donc $q → p$ est vraie.",
    },
    {
      id: "e07",
      niveau: 2,
      notions: ["lineaire", "pertinence"],
      type: "vraifaux",
      affirmation: "Le partage des variables suffit à rejeter la linéarité $(p → q) ∨ (q → p)$ comme thèse de R.",
      juste: false,
      pourquoi: "Les deux implications de la disjonction ont leurs deux côtés sur $p$ et $q$ : elles partagent des variables, et le critère de partage ne dit rien d'une disjonction. La linéarité est écartée par un autre moyen : un modèle de Routley et Meyer (voir le chapitre « La sémantique de Routley et Meyer »).",
    },
    taut("e08", 2, ["lineaire", "rm3"], "RM3", "(p → q) ∨ (q → p)", "Dans RM3 (qui est une chaîne), $p$ et $q$ sont toujours comparables : si *p ≤ q*, $p → q$ vaut $¬p ∨ q$, désignée ; sinon c'est $q → p$ qui l'est. La linéarité est donc valide dans RM3, alors qu'elle n'est pas un théorème de R."),
    taut("e09", 2, ["mat", "rm3"], "RM3", "p → (q → p)", "Avec *p = ½* et *q = 1* : $q → p$ vaut *1 → ½ = ¬1 ∧ ½ = 0* et *p → 0 = ½ → 0 = ¬½ ∧ 0 = 0*. La formule vaut 0 : ce n'est pas un théorème de R."),
    taut("e10", 2, ["mat", "rm3"], "RM3", "¬p → (p → q)", "Avec *p = ½* et *q = 0* : *¬p = ½* ; *p → q = ½ → 0 = 0* ; *½ → 0 = 0*. La formule n'est pas désignée."),
    {
      id: "e11",
      niveau: 2,
      notions: ["rm3", "mat"],
      type: "valeur-n",
      matrice: "RM3",
      formule: "p → (q → p)",
      valuation: { p: "1", q: "½" },
      explication: "*q → p = ½ → 1* ; comme *½ ≤ 1*, on prend *¬½ ∨ 1 = ½ ∨ 1 = 1*. Puis *p → 1 = 1 → 1 = 1*. Sous cette valuation, le paradoxe est désigné ; c'est avec *p = ½* et *q = 1* qu'il vaut 0.",
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["rm3"],
      type: "table-n",
      matrice: "RM3",
      formules: ["p → q"],
      explication: "Quand *a ≤ b* (avec *0 < ½ < 1*), $a → b$ vaut $¬a ∨ b$ ; quand *a > b*, il vaut $¬a ∧ b$. Remarque que *½ → ½ = ½* et *1 → ½ = 0*.",
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["stricte"],
      type: "qcm",
      question: "Quel paradoxe de l'implication stricte lit-on dans *¬◇p ⥽ (p ⥽ q)* ?",
      options: [
        { t: "Une impossibilité implique strictement tout", juste: true, pourquoi: "*¬◇p* dit que $p$ est impossible ; la formule dit qu'alors $p$ implique strictement n'importe quoi." },
        { t: "Une nécessité est impliquée strictement par tout", pourquoi: "C'est le second paradoxe, qui se lit *□q ⥽ (p ⥽ q)*." },
        { t: "L'implication stricte est transitive", pourquoi: "Cela s'écrirait avec trois variables : *(p ⥽ q) → ((q ⥽ r) → (p ⥽ r))*." },
        { t: "L'implication stricte entraîne l'implication matérielle", pourquoi: "C'est une autre thèse : *(p ⥽ q) → (p → q)*, vraie dans les systèmes réflexifs." },
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["stricte", "pertinence"],
      type: "vraifaux",
      affirmation: "L'implication stricte de Lewis est une implication de la pertinence.",
      juste: false,
      pourquoi: "Elle conserve *(p ∧ ¬p) ⥽ q* et *q ⥽ (p ∨ ¬p)* : une contradiction, ou une loi logique, y suffit sans aucun lien de contenu. Elle corrige le défaut modal, pas le défaut de pertinence.",
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["stricte"],
      type: "qcm",
      question: "Quel est, selon la critique relevantiste, le défaut qui reste dans l'implication stricte ?",
      options: [
        { t: "Un antécédent impossible ou un conséquent nécessaire suffit à garantir l'implication, sans lien de contenu", juste: true, pourquoi: "Dans les deux cas, la définition (« il n'y a aucun cas où $p$ est vrai et $q$ faux ») est satisfaite pour une raison étrangère au rapport entre $p$ et $q$." },
        { t: "Elle n'est pas vérifonctionnelle", pourquoi: "C'est justement ce qui la distingue de la matérielle et c'est un avantage pour les relevantistes, pas un défaut." },
        { t: "Elle n'a pas de sémantique", pourquoi: "Les mondes possibles de Kripke lui en donnent une." },
        { t: "Elle valide le modus ponens pour la matérielle seulement", pourquoi: "Le modus ponens pour l'implication stricte est valide : de *p ⥽ q* et $p$, on tire $q$ dans tout système réflexif." },
      ],
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["histoire"],
      type: "qcm",
      question: "Qui publie en 1956 « Begründung einer strengen Implikation » ?",
      options: [
        { t: "Wilhelm Ackermann", juste: true, pourquoi: "Son système de l'implication rigoureuse (strenge Implikation) contient la règle *γ* et inspire directement Anderson et Belnap." },
        { t: "Clarence Irving Lewis", pourquoi: "Lewis a publié ses systèmes S1 à S5 en 1932 (avec Langford), non cet article." },
        { t: "Ivan Orlov", pourquoi: "Orlov date de 1928, et il a écrit en russe." },
        { t: "Robert Meyer", pourquoi: "Meyer est l'un des auteurs de la sémantique ternaire (avec Routley, 1972-1973), non de cet article." },
      ],
    },
    {
      id: "e17",
      niveau: 2,
      notions: ["histoire"],
      type: "nombre",
      question: "En quelle année Orlov publie-t-il son calcul de la « compatibilité des propositions » ?",
      reponse: 1928,
      pourquoi: "Ivan Orlov l'a publié en 1928 dans le *Matematicheskii Sbornik* : cet article a longtemps été ignoré, on l'a redécouvert dans les années 1970.",
    },
    {
      id: "e18",
      niveau: 2,
      notions: ["histoire", "pertinence"],
      type: "qcm",
      question: "Quel est le titre complet du grand traité d'Anderson et Belnap (1975) ?",
      options: [
        { t: "*Entailment : The Logic of Relevance and Necessity*", juste: true, pourquoi: "Le sous-titre résume le programme : pertinence (système R) et nécessité (système E)." },
        { t: "*Symbolic Logic*", pourquoi: "C'est le livre de Lewis et Langford (1932)." },
        { t: "*Relevant Logics and Their Rivals*", pourquoi: "C'est le livre de Routley, Plumwood, Meyer et Brady (1982)." },
        { t: "*Relevant Logic : A Philosophical Examination of Inference*", pourquoi: "C'est le livre de Stephen Read (1988)." },
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["pragmatique"],
      type: "vraifaux",
      affirmation: "Selon la défense de Grice, « si $p$ alors $q$ » a des conditions de vérité plus fortes que $p → q$.",
      juste: false,
      pourquoi: "Au contraire : Grice garde les conditions de vérité de la matérielle et explique l'étrangeté des paradoxes par des règles de conversation (on n'asserte pas moins informatif quand on sait mieux).",
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["pragmatique", "pertinence"],
      type: "qcm",
      question: "Quelle est l'objection principale des relevantistes à la défense pragmatique ?",
      options: [
        { t: "La logique modélise ce qui suit de quoi, non ce qu'il est poli d'asserter ; une règle de conversation ne dit rien de la validité", juste: true, pourquoi: "La pertinence concerne la conséquence : même si on n'asserte pas de telles phrases, on les *enchaîne* dans les preuves, et c'est là que le lien manque." },
        { t: "La défense suppose que le français n'a pas de négation", pourquoi: "Aucun rapport : la défense accepte tous les connecteurs du français." },
        { t: "La défense est contradictoire", pourquoi: "Elle est cohérente ; on la juge insuffisante, non incohérente." },
        { t: "La défense ne s'applique qu'à la disjonction", pourquoi: "Elle s'applique aux conditionnels, c'est son sujet." },
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["rm3", "mat"],
      type: "nombre",
      question: "Sur les 9 valuations de RM3 pour $p$ et $q$, combien rendent $¬p → (p → q)$ non désignée ?",
      reponse: 1,
      pourquoi: "Seule la valuation *p = ½*, *q = 0* la rend non désignée (valeur 0). On l'a vérifié par la table : pour *p = 1* ou *p = 0*, la formule reste désignée.",
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["lineaire", "rm3", "pertinence"],
      type: "vraifaux",
      affirmation: "Puisque $(p → q) ∨ (q → p)$ est valide dans RM3, c'est un théorème de R.",
      juste: false,
      pourquoi: "RM3 est un modèle de R : tout théorème de R y est valide ; la réciproque est fausse. La linéarité est valide dans RM3 mais n'est pas un théorème de R (c'est un théorème de RM, le système R-mingle du chapitre « Les systèmes R et E »).",
    },
    taut("e23", 3, ["rm3", "mat"], "RM3", "p → (q → q)", "Avec *p = 1* et *q = ½* : *q → q = ½ → ½ = ¬½ ∨ ½ = ½* ; puis *1 → ½ = 0*. La formule n'est pas désignée : le vrai-en-conséquent est rejeté aussi quand le conséquent est une loi logique."),
    taut("e24", 3, ["rm3", "lineaire"], "RM3", "¬(p → q) → p", "Avec *p = ½* et *q = 0* : *p → q = ½ → 0 = 0*, donc *¬(p → q) = 1* ; puis *1 → ½ = 0*. La formule est classique mais rejetée."),
    taut("e25", 3, ["rm3", "lineaire"], "RM3", "((p → q) → p) → p", "Avec *p = ½* et *q = 0* : *p → q = 0* ; *0 → ½ = ¬0 ∨ ½ = 1* ; puis *1 → ½ = 0*. La loi de Peirce n'est pas valide en RM3, donc pas dans R."),
    csq("e26", 3, ["explosion", "rm3"], "RM3", ["p", "¬p"], "q", "Avec *p = ½* et *q = 0*, les deux prémisses valent ½ (désignées) et la conclusion 0 : l'explosion, prise avec deux prémisses séparées, est invalide dans RM3."),
    csq("e27", 3, ["explosion"], "classique", ["p ∧ ¬p"], "q", "En logique classique, aucune valuation ne désigne $p ∧ ¬p$ ; la conséquence est valide, vacuement."),
    csq("e28", 4, ["explosion", "para"], "FDE", ["p ∧ ¬p"], "q", "Dans FDE, *p = B* (« les deux ») rend la prémisse désignée et *q = N* ou $F$ la conclusion non désignée : l'explosion est invalide. FDE est le noyau de toutes les logiques de la pertinence (voir « Les quatre valeurs de Belnap et Dunn »)."),
    taut("e29", 4, ["para", "mat"], "LP", "p → (q → p)", "Dans LP, l'implication est $¬a ∨ b$ et les tautologies sont exactement les tautologies classiques. Le paradoxe y reste donc valide : LP est paraconsistante mais non pertinente."),
    csq("e30", 4, ["para", "explosion"], "LP", ["p ∧ ¬p"], "q", "Dans LP, avec *p = B* et *q = F*, la prémisse est désignée et la conclusion ne l'est pas : la *règle* d'explosion est invalide, alors que la thèse $(p ∧ ¬p) → q$ reste une tautologie. LP et R sont toutes deux paraconsistantes, pour des raisons différentes."),
    {
      id: "e32",
      niveau: 4,
      notions: ["pertinence", "pragmatique"],
      type: "qcm",
      question: "Pourquoi les relevantistes disent-ils que les paradoxes viennent de la vérifonctionnalité de $→$ ?",
      options: [
        { t: "Parce qu'une fonction des seules valeurs de vérité ne peut pas dire si deux phrases sont liées par leur contenu", juste: true, pourquoi: "Deux phrases de mêmes valeurs de vérité ont la même table, qu'elles parlent du même sujet ou non ; la table ne voit pas le contenu." },
        { t: "Parce que la table de $→$ a quatre lignes", pourquoi: "Le nombre de lignes ne joue aucun rôle ici." },
        { t: "Parce que $→$ est faux quand l'antécédent est vrai", pourquoi: "$→$ est faux quand l'antécédent est vrai *et* le conséquent faux." },
        { t: "Parce que $→$ n'est pas commutatif", pourquoi: "La non-commutativité est vraie mais sans rapport avec les paradoxes." },
      ],
    },
    {
      id: "e33",
      niveau: 5,
      notions: ["pertinence", "stricte", "mat"],
      type: "qcm",
      question: "Parmi ces thèses, laquelle reste valide dans S4 quand on remplace $→$ par l'implication stricte ?",
      options: [
        { t: "$(p ∧ ¬p) → q$, dont la version stricte *(p ∧ ¬p) ⥽ q* est valide dans S4", juste: true, pourquoi: "La contradiction n'est vraie dans aucun monde, donc *□((p ∧ ¬p) → q)* est valide ; la formule matérielle est une tautologie. Les deux familles de paradoxes s'y rejoignent." },
        { t: "$p → (q → p)$, dont la version stricte est valide dans S4", pourquoi: "La version stricte *p ⥽ (q ⥽ p)* n'est pas valide : deux phrases contingentes vraies ne sont pas strictement liées." },
        { t: "$(p → q) ∨ (q → p)$, dont la version stricte est valide dans S4", pourquoi: "*(p ⥽ q) ∨ (q ⥽ p)* échoue dès que $p$ et $q$ sont logiquement indépendantes." },
        { t: "$¬(p → q) → p$, dont la version stricte est valide dans S4", pourquoi: "L'analogue strict échoue de même pour des phrases contingentes." },
      ],
    },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "signes-implication"
      ],
      "type": "tautologie-n",
      "matrice": "RM3",
      "formule": "(p ∧ ¬p) → q",
      "consigne": "Cette formule est « l'explosion écrite avec l'implication pertinente ». Est-ce une tautologie de RM3 ?"
    },
    {
      "id": "sg2",
      "niveau": 2,
      "notions": [
        "signes-implication"
      ],
      "type": "tautologie-n",
      "matrice": "RM3",
      "formule": "¬(p ∧ ¬p) ∨ q",
      "consigne": "Même idée avec la matérielle (¬φ ∨ ψ, notée φ ⊃ ψ) : (p ∧ ¬p) ⊃ q. Est-ce une tautologie de RM3 ?"
    },
    {
      "id": "sg3",
      "niveau": 2,
      "notions": [
        "signes-implication"
      ],
      "type": "qcm",
      "question": "Dans les textes de la logique de la pertinence, comment note-t-on l'implication matérielle ?",
      "options": [
        {
          "t": "φ ⊃ ψ, définie par ¬φ ∨ ψ, pour réserver → à l'implication pertinente",
          "juste": true,
          "pourquoi": "Le signe → change de rôle : la matérielle prend une autre flèche."
        },
        {
          "t": "φ → ψ, comme en logique classique",
          "pourquoi": "Ce signe désigne l'implication pertinente."
        },
        {
          "t": "φ ⥽ ψ",
          "pourquoi": "C'est l'implication stricte de Lewis, une autre notion."
        },
        {
          "t": "φ ⊢ ψ",
          "pourquoi": "C'est la conséquence, un énoncé sur la démontrabilité, non un connecteur."
        }
      ]
    },
    {
      "id": "sg4",
      "niveau": 3,
      "notions": [
        "signes-implication"
      ],
      "type": "qcm",
      "question": "Que veut dire la valeur ½ dans la matrice RM3 ?",
      "options": [
        {
          "t": "Vrai et faux à la fois, valeur désignée",
          "juste": true,
          "pourquoi": "RM3 est une logique à excès (comme LP) : ½ est la valeur d'une phrase vraie et fausse."
        },
        {
          "t": "Ni vrai ni faux, valeur non désignée",
          "pourquoi": "C'est la lecture de ½ dans K3."
        },
        {
          "t": "Indéterminé, à moitié vrai",
          "pourquoi": "Ce serait Ł3 ; ici ½ n'est pas un degré."
        },
        {
          "t": "Vrai seulement",
          "pourquoi": "Vrai seulement se note 1."
        }
      ]
    },
    {
      "id": "sg5",
      "niveau": 3,
      "notions": [
        "signes-implication"
      ],
      "type": "vraifaux",
      "affirmation": "« p ⊢ q » et « p → q » disent la même chose : si p est vraie, q l'est aussi.",
      "juste": false,
      "pourquoi": "« p ⊢ q » est un énoncé sur la démontrabilité (hors du langage) ; « p → q » est une formule qu'on peut démontrer ou non. Dans les logiques de la pertinence, le théorème de la déduction ne les identifie plus sans conditions."
    },
  ]),
};
