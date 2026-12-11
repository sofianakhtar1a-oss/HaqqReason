import type { Chapitre } from "../types";

export const presupposes: Chapitre = {
  id: "presupposes",
  titre: "Les présupposés d'existence",
  resume:
    "Ce que la logique classique suppose sans le dire (un domaine non vide, des noms qui dénotent toujours) ; les inférences qui en découlent ; les noms vides (Pégase, Vulcain, le roi de France) ; Mostowski, Hailperin, Quine, Leonard, Hintikka et Lambert, qui forge le terme « logique libre ».",
  notions: [
    { id: "domaine", nom: "Le domaine non vide et ses conséquences" },
    { id: "denotation", nom: "Tout nom dénote : le présupposé de dénotation" },
    { id: "inferences", nom: "Les inférences qui reposent sur ces présupposés" },
    { id: "noms-vides", nom: "Les noms vides et leur variété" },
    { id: "athena", nom: "L'argument d'Athéna : un nom signifie-t-il son porteur ?" },
    { id: "panis-sans-denotation", nom: "Énoncés sans dénotation (Panis) : hors du champ de la validité" },
    { id: "americain-moyen", nom: "Paraphrase et engagement ontologique (l'Américain moyen)" },
    { id: "pegase", nom: "« Pégase n'existe pas » : le paradoxe de la négation d'existence" },
    { id: "reponses", nom: "Les réponses classiques : objet choisi, élimination des noms" },
    { id: "histoire", nom: "Histoire : Mostowski, Hailperin, Quine, Leonard, Hintikka, Lambert" },
    { id: "libertes", nom: "Logique libre, logique inclusive, logique universellement libre" },
    { id: "motivations", nom: "Les motivations de la logique libre" },
    {
      "id": "signes",
      "nom": "Les signes =, ≡, ≝ et ⊢ : égalité, équivalence, définition, dérivation"
    },
  ],
  sections: [
    {
      id: "classique",
      titre: "Ce que la logique classique suppose sans le dire",
      blocs: [
        {
          b: "p",
          t: "Dans le chapitre « Structures et vérité » de la logique des prédicats, une structure se donne avec un domaine, des constantes, des prédicats. Deux petites clauses y passent presque inaperçues : le domaine est **non vide**, et chaque constante est interprétée par **un élément du domaine**. Ce sont des conventions de départ, qu'on adopte parce qu'elles simplifient la théorie. Mais elles ont des conséquences logiques précises, et certaines choquent dès qu'on parle d'autre chose que de nombres.",
        },
        {
          b: "def",
          titre: "les deux présupposés d'existence de la logique classique",
          t: [
            "**Présupposé du domaine** : toute structure a un domaine qui contient au moins un élément. Les quantificateurs parcourent cet ensemble ; il y a donc toujours « quelque chose ».",
            "**Présupposé de dénotation** : toute constante (et plus généralement tout terme clos) désigne un élément du domaine. Un nom propre du langage nomme toujours un individu qui appartient à l'univers dont on parle.",
          ],
        },
        {
          b: "p",
          t: "Ces deux présupposés ne sont pas des axiomes qu'on écrit : ils sont **incorporés** dans la définition même de la validité. Un argument est valide quand aucune structure ne rend les prémisses vraies et la conclusion fausse ; or les structures à domaine vide, ou à constante sans dénotation, ne sont pas des structures. Ce sont donc des contre-modèles qu'on s'interdit de considérer, et des arguments deviennent valides par cette interdiction.",
        },
        {
          b: "h",
          t: "Ce que le domaine non vide rend valide",
        },
        {
          b: "p",
          t: "Si le domaine contient toujours un élément, alors ce qui est vrai de **tout** élément est vrai d'**au moins un**. La formule suivante est un théorème de la logique classique.",
        },
        {
          b: "formule",
          f: "∀x Fx → ∃x Fx",
          legende: "Valide en logique classique. Dans un domaine vide, la prémisse serait vraie « à vide » et la conclusion fausse : seul le présupposé du domaine interdit ce contre-modèle.",
        },
        {
          "b": "rem",
          "titre": "=, ≡ et ≝ : trois signes qui se ressemblent",
          "t": [
            "Le signe **=** appartient au langage du premier ordre : $a = b$ est une **formule**, qui dit que les termes $a$ et $b$ désignent le même objet (voir le chapitre « L'identité et le dénombrement » de la logique des prédicats). Le signe **≡** est du **métalangage** : $φ ≡ ψ$ se lit « $φ$ et $ψ$ sont logiquement équivalentes » (elles ont la même valeur dans toute structure) ; ce n'est pas une formule, c'est une phrase *sur* des formules (voir le chapitre « Conséquence et équivalence » de la logique propositionnelle). Le signe **≝** se lit « est défini comme » : $E!a ≝ ∃x x = a$ introduit une abréviation.",
            "Un exemple où les confondre trompe : $∀x P ≡ P$ (quand x n'est pas libre dans $P$) est un énoncé *sur* deux formules, qui vaut en logique classique et cesse de valoir quand le domaine peut être vide ; $a = a$, lui, est une formule qu'on peut vérifier dans une structure donnée."
          ]
        },
        {
          b: "p",
          t: "Plus généralement, toute formule close de la forme $∃x (φ ∨ ¬φ)$ est valide, ainsi que $∃x x = x$ (« il y a quelque chose »). La logique classique démontre donc, sans aucune prémisse, qu'il y a au moins un objet. Le chapitre « Lois et équivalences du premier ordre » de la logique des prédicats l'a déjà signalé : les lois des quantificateurs vides ($∀x P ≡ P$ et $∃x P ≡ P$, quand $x$ n'est pas libre dans $P$) ne valent que sous cette convention.",
        },
        {
          b: "h",
          t: "Ce que la dénotation des noms rend valide",
        },
        {
          b: "p",
          t: "Si chaque nom dénote un élément du domaine, alors on peut, de n'importe quelle propriété que possède le nom, conclure que quelque chose la possède, et de ce qui est vrai de tout, conclure que c'est vrai du nom. La plus étonnante de ces conséquences se démontre sans aucune prémisse (voir le chapitre « L'identité et le dénombrement » de la logique des prédicats).",
        },
        {
          b: "argument",
          premisses: [],
          conclusion: "∃x x = a",
          legende: "Valide en logique classique : le nom $a$ nomme quelque chose. Preuve : $a = a$ par =I, puis ∃I.",
        },
        {
          b: "p",
          t: "Cette formule dit que $a$ **existe**, au sens où l'on peut quantifier existentiellement sur ce qu'il désigne. En logique classique, **chaque nom existe, par la seule vertu de sa syntaxe**. On ne peut pas écrire un langage contenant le nom « Pégase » sans s'engager à ce que Pégase existe.",
        },
        {
          b: "retenir",
          t: [
            "Deux conventions de la logique classique : domaine non vide, termes qui dénotent toujours.",
            "Elles ne sont pas écrites dans les règles, mais dans la définition des structures, donc de la validité.",
            "Elles rendent valides $∀x Fx → ∃x Fx$ et $∃x x = a$ : on démontre sans prémisse qu'il y a quelque chose, et que chaque nom nomme quelque chose.",
          ],
        },
      ],
    },
    {
      id: "inferences",
      titre: "Les inférences qui reposent sur ces présupposés",
      blocs: [
        {
          b: "p",
          t: "Quand on fait la liste des schémas d'inférence de la logique des prédicats et qu'on demande, pour chacun, s'il survit sans l'un des deux présupposés, on trouve trois familles de principes qui s'effondrent. Ce sont elles que la logique libre va réviser.",
        },
        {
          "b": "rem",
          "titre": "⊢ et ⊨ dans ce chapitre",
          "t": "Dans les cartes ci-dessous, $⊢$ marque une inférence **de la logique classique** : « de ceci on tire cela dans le système de preuve classique ». C'est dans cette logique que ces principes sont démontrables ; la logique libre dira dans quelle mesure ils le restent. Les inférences libres se jugent avec **⊨** (au chapitre « Sémantiques négative, positive, neutre ») : $Γ ⊨ φ$ quand $φ$ est vraie dans toute structure à double domaine où $Γ$ l'est. Dérivable ($⊢$) et valide ($⊨$) sont deux notions distinctes (voir le chapitre « Langage et métalangage » de la logique de la métathéorie), qu'on rapproche par la correction et la complétude."
        },
        {
          b: "cartes",
          items: [
            {
              titre: "L'instanciation universelle",
              t: "$∀x Fx ⊢ Fa$. De « tout est $F$ », on tire « $a$ est $F$ ». Cela suppose que $a$ est l'un des objets sur lesquels porte « tout ». La règle ∀E de la déduction naturelle classique n'a aucune autre condition.",
            },
            {
              titre: "La généralisation existentielle",
              t: "$Fa ⊢ ∃x Fx$. De « $a$ est $F$ », on tire « quelque chose est $F$ ». Cela suppose que $a$ est l'un des objets sur lesquels porte « quelque chose ». C'est la règle ∃I.",
            },
            {
              titre: "L'existence des noms et du domaine",
              t: "$⊢ ∃x x = a$ et $∀x Fx ⊢ ∃x Fx$. Le premier principe dit que tout nom nomme quelque chose ; le second que le domaine n'est pas vide, ce qui est la même clause d'existence portée par les quantificateurs et non par les noms.",
            },
          ],
        },
        {
          b: "p",
          t: "Voici ces trois familles, lues en logique libre positive (la plus généreuse des trois variantes, présentée dans le chapitre « Sémantiques négative, positive, neutre »). Le moteur du cours donne la même réponse dans chaque cas : aucun de ces arguments n'est valide.",
        },
        {
          b: "argument",
          premisses: ["∀x Fx"],
          conclusion: "Fa",
          l: "libre",
          legende: "Non valide en logique libre. Un contre-modèle : un seul existant, qui est $F$ ; le nom $a$ désigne un objet **hors** de ce domaine d'existants, qui n'est pas $F$.",
        },
        {
          b: "argument",
          premisses: ["Fa"],
          conclusion: "∃x Fx",
          l: "libre",
          legende: "Non valide en logique libre positive. Un contre-modèle : aucun existant, et un nom $a$ qui désigne un objet hors du domaine d'existants, objet dont on dit qu'il est $F$.",
        },
        {
          b: "argument",
          premisses: [],
          conclusion: "∃x x = a",
          l: "libre",
          legende: "Non valide : si le nom $a$ ne désigne aucun existant, il n'y a rien dans le domaine qui lui soit identique.",
        },
        {
          b: "argument",
          premisses: ["∀x Fx"],
          conclusion: "∃x Fx",
          l: "libre",
          legende: "Non valide : un domaine d'existants vide rend $∀x Fx$ vraie et $∃x Fx$ fausse. Ce contre-modèle ne dépend d'aucun nom.",
        },
        {
          b: "h",
          t: "Ce qui survit",
        },
        {
          b: "p",
          t: "Il ne faut pas croire que la logique libre jette tout. Les principes qui n'engagent à rien sur l'existence d'un objet nommé restent valides, y compris quand le domaine est vide. Les lois de dualité des quantificateurs ($¬∀x φ ≡ ∃x ¬φ$), la distribution de $∀$ sur $∧$, l'implication $∀x(Fx → Gx) ⊢ ∀x Fx → ∀x Gx$ et l'argument qui suit en sont des exemples.",
        },
        {
          b: "argument",
          premisses: ["∀x(Fx → Gx)", "∃x Fx"],
          conclusion: "∃x Gx",
          l: "libre",
          legende: "Valide en logique libre : l'existentiel de la deuxième prémisse fournit lui-même un existant qui est $F$, donc $G$. Seuls les arguments qui passent par un **nom** non quantifié sont atteints.",
        },
        {
          b: "p",
          t: "Pour rendre valide l'une des inférences en danger, il suffit d'ajouter une prémisse qui dit que le nom existe. Ainsi $∀x Fx$ et « $a$ existe » entraînent $Fa$, et $Fa$ avec « $a$ existe » entraîne $∃x Fx$. C'est tout le projet des deux chapitres qui suivent : donner à cette prémisse supplémentaire un symbole, **E!**, et en faire une condition des règles.",
        },
        {
          b: "piege",
          titre: "la logique libre n'est pas « n'importe quoi »",
          t: "Dire que $∀x Fx ⊢ Fa$ n'est plus valide ne veut pas dire que la logique libre est une logique « sans quantificateurs » ou « où tout est permis ». C'est un système aussi rigoureux que la logique classique, avec une sémantique précise, des règles de preuve correctes et complètes et ses propres théorèmes. Il retire seulement une hypothèse cachée, et ce faisant montre à quels endroits on s'en servait.",
        },
      ],
    },
    {
      id: "noms-vides",
      titre: "Les noms vides",
      blocs: [
        {
          b: "p",
          t: "Un **nom vide** (on dit aussi *terme sans référent*, *terme non dénotant* ou *nom vide de référence*) est un terme singulier qui, dans l'usage ordinaire, ne désigne aucun existant. Le français n'en manque pas, et ils sont de natures très différentes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Mythe et religion", t: "Pégase, Zeus, le Minotaure. On en parle avec précision (« Pégase a des ailes », « Zeus est le père d'Athéna »), sans croire qu'ils existent." },
            { titre: "Fiction", t: "Sherlock Holmes, Gandalf, Emma Bovary. Un récit leur attribue des propriétés, et l'on peut dire qu'un énoncé sur eux est juste ou faux, selon le récit." },
            { titre: "Erreur scientifique", t: "Vulcain, la planète que Le Verrier postulait en 1859 pour expliquer l'avance du périhélie de Mercure ; le phlogistique ; l'éther lumineux. Des savants y ont cru, et leurs raisonnements étaient corrects." },
            { titre: "Descriptions qui échouent", t: "« Le roi de France actuel » (c'est l'exemple de Russell, en 1905), « le plus grand nombre premier », « l'actuel prince de Suisse »." },
            { titre: "Futur et possible", t: "« Mon premier petit-fils », « le prochain président ». On peut s'y référer avant qu'il existe, ou alors qu'il n'existera jamais." },
            { titre: "Termes partiels en mathématiques", t: "1 ÷ 0, la racine carrée de −1 dans les réels, le plus petit élément d'un ensemble vide. Le terme est bien construit, mais l'opération n'a pas de valeur." },
          ],
        },
        {
          b: "p",
          t: "Cette variété compte pour la suite. Un logicien qui veut traiter les noms vides doit dire si c'est la **même** difficulté dans tous les cas. La logique libre répond *oui* au niveau formel : un terme ne désigne rien d'existant. Elle ne tranche pas la question philosophique de savoir pourquoi, ni si les phrases sur Sherlock Holmes sont vraies, fausses ou ni l'un ni l'autre. Le chapitre « Sémantiques négative, positive, neutre » présente les trois réponses formelles possibles.",
        },
        {
          b: "ex",
          titre: "des phrases sensées malgré l'absence de référent",
          t: [
            "« Pégase est un cheval ailé. » Un enfant de sept ans le sait, et se tromperait en répondant « faux ».",
            "« Vulcain n'existe pas. » Cette phrase est vraie, et on l'a découverte : on a cru, puis on a cessé de croire. Mais elle porte sur Vulcain ; que dirait-elle sans lui ?",
            "« Le roi de France est chauve. » Que doit-on répondre : vrai, faux, ou refuser la question ?",
          ],
        },
        {
          b: "rem",
          t: "Ne confonds pas un **nom vide** avec un **prédicat vide**. Un prédicat comme « licorne » n'a aucune instance, mais il est interprété normalement : son extension est l'ensemble vide, et $∃x Licorne(x)$ est simplement fausse. La logique classique s'en accommode parfaitement. La difficulté vient d'un **terme singulier** qui n'a pas de référent, c'est-à-dire d'une constante qui ne choisit aucun élément.",
        },
        {
          b: "def",
          titre: "l'argument d'Athéna",
          t: [
            "Si un nom a pour signification **l'objet qu'il nomme** (la théorie « le langage reflète la réalité », où les catégories linguistiques calquent celles de l'être), que signifie « Athéna » ?",
            "**P1.** Un nom a pour signification son porteur. **P2.** Il n'y a pas d'Athéna. **P3.** « Athéna est sage » a un sens. **Conclusion embarrassante.** « Athéna » n'a pas de signification, donc la phrase non plus, ce qui contredit P3. Même difficulté pour le faux : « Socrate est sphérique » se comprend sans qu'il existe un état de choses correspondant ; on le résout en disant que Socrate existe mais n'a pas cette configuration, ce qui ne règle pas le cas du nom vide.",
          ],
        },
        {
          b: "h",
          t: "Trois réponses à la difficulté du nom vide",
        },
        {
          b: "cartes",
          items: [{"titre": "Réponse de l'idée", "t": "Le nom « Athéna » désignerait **l'idée** d'Athéna, qui existe. Objection : « Athéna est sage » dirait alors qu'une **idée** est sage, ce qui n'est pas ce que dit la phrase. On a changé de sujet."}, {"titre": "Réforme du langage", "t": "Réserver les noms aux existants et créer une **catégorie grammaticale à part** pour les noms apparents (« Athéna », « Euterpe »). Ce rêve d'un langage idéal où se lirait la structure du réel est peu plausible : la logique du premier ordre ne le réalise pas."}, {"titre": "Le langage reflète nos croyances", "t": "Mieux vaut renverser l'idée : ce que nous disons révèle ce que nous **croyons** exister. La fausseté est guérissable (on corrige la croyance) ; la confusion ne l'est pas."}],
        },
      ],
    },
    {
      id: "pegase",
      titre: "« Pégase n'existe pas » : le paradoxe",
      blocs: [
        {
          b: "p",
          t: "Le cas le plus gênant est celui des **énoncés d'existence négatifs**. Dire qu'une chose n'existe pas est un acte de langage ordinaire, et vrai dans bien des cas : « Vulcain n'existe pas », « les licornes n'existent pas ». Voyons ce qu'en fait la logique classique.",
        },
        {
          b: "p",
          t: "Pour la phrase générale, c'est facile : « les licornes n'existent pas » se traduit $¬∃x Licorne(x)$, qui est vraie dans toute structure où l'extension de $Licorne$ est vide. Pour la phrase singulière, si l'on garde « Pégase » comme constante, la lecture de Quine et de Russell (« $a$ existe » se rend par $∃x x = a$) donne « Pégase n'existe pas » par $¬∃x x = pégase$.",
        },
        {
          b: "thm",
          nom: "l'inconsistance de « Pégase n'existe pas »",
          t: "En logique classique, la formule $¬∃x x = pégase$ est une **contradiction** : elle est fausse dans toute structure. Elle n'est donc jamais vraie, et son contraire, $∃x x = pégase$, est un théorème.",
          preuve: "Dans toute structure, la constante $pégase$ désigne un élément $d$ du domaine. Alors l'assignation qui envoie $x$ sur $d$ vérifie $x = pégase$, donc $∃x x = pégase$ est vraie.",
        },
        {
          b: "p",
          t: "Voilà le paradoxe. L'énoncé « Pégase n'existe pas » est vrai, et le formaliser comme on le fait naturellement le rend **contradictoire**. De la même façon, « Pégase est un cheval qui n'existe pas », écrit $Cheval(pégase) ∧ ¬∃x x = pégase$, est un énoncé **inconsistant**, alors que Meinong y verrait une description exacte de Pégase. Platon avait déjà vu ce problème dans le *Sophiste* : pour dire qu'une chose n'est pas, on semble devoir lui accorder d'être pour la désigner. Quine l'a appelé en 1948 « la vieille barbe de Platon », parce qu'il s'emmêle chaque fois qu'on tente de la raser.",
        },
        {
          b: "histoire",
          titre: "Quine, « De ce qui est » (1948)",
          t: [
            "Dans « On What There Is » (*Review of Metaphysics*, 1948), Quine imagine deux interlocuteurs, McX, qui soutient que Pégase n'existe pas, et Wyman, qui répond que, pour qu'on puisse nier quelque chose, il faut bien que ce quelque chose soit : Pégase *subsiste*, sans exister.",
            "Quine congédie Wyman, et en tire la thèse célèbre : « être, c'est être la valeur d'une variable liée ». Les engagements ontologiques d'une théorie sont ce sur quoi ses quantificateurs doivent porter pour qu'elle soit vraie. Mais à la différence de ce qu'on pense parfois, c'est précisément pour **échapper** au paradoxe que Quine veut éliminer les noms, par la voie de Russell (voir plus bas).",
          ],
        },
        {
          b: "p",
          t: "Cette situation donne un sens précis à la question que pose la logique libre. Elle ne demande pas « Pégase existe-t-il ? », à laquelle tout le monde répond non. Elle demande : **quel langage formel permet d'écrire sans contradiction que Pégase n'existe pas, tout en gardant une logique des quantificateurs qui se comporte comme d'habitude pour les objets qui existent ?** Au chapitre suivant, on verra que la réponse est simple : on écrit $¬E!pégase$, et les règles mentionnent le prédicat **E!**.",
        },
      ],
    },
    {
      id: "reponses",
      titre: "Les réponses de la tradition classique",
      blocs: [
        {
          b: "p",
          t: "Avant de modifier la logique, on peut préférer garder la logique classique et trouver une parade. Il y en a deux, qui ont été défendues par de grands noms et qu'il faut connaître : elles sont la concurrence directe de la logique libre.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "L'objet choisi (Carnap, et Frege à sa façon)",
              t: "On décide qu'un terme sans référent désigne, par convention, un objet **fixé d'avance** : le nombre $0$, l'ensemble vide, un « objet nul ». Carnap l'adopte pour les descriptions impropres dans *Meaning and Necessity* (1947). Frege avait réglé le cas d'une description impropre dans les *Grundgesetze* (1893, §11) par une convention voisine, mais qui dépend du concept : le terme désigne alors l'extension du concept lui-même ; pour les noms propres, il exige d'un langage rigoureux qu'ils dénotent tous, par stipulation. Tout nom dénote encore, la logique reste classique, les noms vides deviennent des synonymes d'un même objet (chez Carnap)."
            },
            {
              titre: "L'élimination des noms (Russell, Quine)",
              t: "On soutient que les noms propres ordinaires sont des **descriptions déguisées**. « Pégase » veut dire « le cheval ailé qui fut dompté par Bellérophon », ou, dans le style de Quine, on fabrique un prédicat « pégase » (« être pégasien ») et on traduit « Pégase vole » par $∃x(Pégase(x) ∧ ∀y(Pégase(y) → y = x) ∧ Vole(x))$. Plus de constante, plus de nom vide : seulement des prédicats vides, que la logique classique digère très bien.",
            },
          ],
        },
        {
          b: "p",
          t: "Chacune a ses coûts. L'**objet choisi** (un seul objet pour tous les termes vides) a des conséquences qu'on juge absurdes : « le roi de France actuel » et « le plus grand nombre premier » désignent le **même** objet, donc leur identité devient vraie, et « Vulcain est identique à Pégase » aussi. Les phrases sur des termes vides ne sont plus indépendantes les unes des autres. L'**élimination** est élégante, mais elle réécrit tout le français ordinaire : on y gagne la logique, on y perd la surface de la langue, et rien n'impose que chaque nom propre abrège une description. Kripke, dans *Naming and Necessity* (1972), a donné des arguments célèbres contre cette thèse.",
        },
        {
          b: "p",
          t: "Il existe un troisième parti, celui de **Meinong**, pour qui « Pégase » désigne un objet qui n'existe pas mais qui possède bien les propriétés qu'on lui prête. Il est examiné dans le dernier chapitre. La logique libre propose une quatrième voie : modifier **les règles** pour que les noms qui ne désignent aucun existant soient permis, sans pour autant les remplacer par un objet ni par une description.",
        },
        {
          b: "rem",
          titre: "Une troisième voie : refuser d'évaluer",
          t: "Dans *La démonstration dialectique*, Panis range l'énoncé « l'actuel roi de France est chauve » parmi les énoncés **sans dénotation** (« absurdes ») : faute de sujet, il ne peut être évalué et sort du champ de la validité. On a donc, à côté de Russell (faux) et de Strawson (ni vrai ni faux), la position d'un théoricien de l'argumentation : la question ne se pose pas.",
        },
        {
          b: "ex",
          titre: "Existe-t-il un Américain moyen ?",
          t: [
            "Lu à la lettre, « l'Américain moyen est droitier » s'écrit « il existe exactement un *x* tel que *x* est l'Américain moyen et *x* est droitier » : il engage envers un objet de plus. On le **paraphrase** par un énoncé sur les Américains (« la plupart des Américains sont droitiers »), sans quantifier sur l'Américain moyen.",
            "Règle de choix : on garde la paraphrase qui rend la vision d'ensemble du monde plus simple et plus cohérente. La question se pose aussi pour les tables (des nuages de particules ?) : jusqu'où paraphraser est un choix de théorie.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Objet choisi : tout terme dénote, on fixe une dénotation conventionnelle pour les termes vides.",
            "Élimination : les noms propres sont des descriptions déguisées, donc plus de nom à dénotation vide.",
            "Logique libre : on garde les noms mais on modifie les règles des quantificateurs.",
          ],
        },
      ],
    },
    {
      id: "histoire",
      titre: "Histoire de la logique libre",
      blocs: [
        {
          b: "p",
          t: "La logique libre est née en deux temps. Le premier est une libération du **domaine** : dans les années 1950, on s'avise qu'on peut se passer de l'hypothèse qu'il y ait quelque chose. Le second est une libération des **termes** : on accepte qu'un nom ne désigne rien. Le terme de « logique libre » désigne ensuite l'ensemble.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Mostowski (1951)",
              t: "Dans « On the rules of proof in the pure functional calculus of the first order » (*Journal of Symbolic Logic*, 1951), Andrzej Mostowski examine les règles de preuve de la logique des prédicats quand le domaine peut être vide et montre comment les ajuster.",
            },
            {
              titre: "Hailperin (1953), Quine (1954)",
              t: "Theodore Hailperin, « Quantification theory and empty individual domains » (*JSL*, 1953), et Quine, « Quantification and the empty domain » (*JSL*, 1954), étudient les systèmes qui admettent le domaine vide. Ces systèmes sont dits **inclusifs**.",
            },
            {
              titre: "Leonard (1956)",
              t: "Henry S. Leonard publie « The logic of existence » (*Philosophical Studies*, 1956) : il y propose de lire « $a$ existe » par $∃x x = a$ et de réviser les lois des quantificateurs pour que les termes puissent être vides. C'est l'un des premiers systèmes de logique libre.",
            },
            {
              titre: "Hintikka (1959)",
              t: "Jaakko Hintikka, dans « Existential presuppositions and existential commitments » (*Journal of Philosophy*, 1959), distingue ce que suppose un énoncé de ce à quoi il engage, et donne un système où l'existence d'un individu nommé s'exprime par $∃x x = a$ au lieu d'être présupposée.",
            },
            {
              titre: "Lambert (1960 et après)",
              t: "Karel Lambert forge le terme **« free logic »** dans un résumé présenté au congrès de Stanford de 1960 (« The definition of E! in free logic »), pour désigner une logique « libre de présupposés d'existence à l'égard de ses termes, singuliers comme généraux ». Il en sera l'infatigable promoteur pendant quarante ans (*Free Logic : Selected Essays*, 2003).",
            },
            {
              titre: "Leblanc, Schock, van Fraassen, Thomason (années 1960)",
              t: "Hugues Leblanc et Theodore Hailperin (« Nondesignating singular terms », *Philosophical Review*, 1959) ouvrent la voie ; Rolf Schock (*Logics without Existence Assumptions*, 1968), Bas van Fraassen (« The completeness of free logic », 1966) et Hugues Leblanc avec Richmond Thomason (1968) donnent les sémantiques et les théorèmes de complétude des principaux systèmes ; l'article de Robert Meyer et Karel Lambert (1968) introduit la logique **universellement libre**.",
            },
            {
              titre: "Burge, Bencivenga et la suite",
              t: "Tyler Burge, « Truth and singular terms » (*Noûs*, 1974), défend la variante négative. Ermanno Bencivenga, dans le *Handbook of Philosophical Logic* (1986, puis 2002), en donne le panorama de référence ; le dossier de Morscher et Hieke, *New Essays in Free Logic* (2001), en prolonge l'étude.",
            },
          ],
        },
        {
          b: "rem",
          t: "L'adjectif « libre » peut tromper. Il ne s'agit pas d'une logique à laquelle on aurait ôté des règles par laxisme, mais d'une logique **libérée** d'une hypothèse : les termes ne sont plus *tenus* de désigner. Lambert l'a dit de la façon la plus nette : le but est que la logique soit neutre sur l'existence de ce dont on parle, pour que l'existence relève des théories et non de la syntaxe.",
        },
      ],
    },
    {
      id: "libertes",
      titre: "Libre, inclusive, universellement libre",
      blocs: [
        {
          b: "p",
          t: "Les deux présupposés se lèvent indépendamment l'un de l'autre. On a donc trois sortes de logiques, qu'il faut savoir nommer, car la littérature les mélange parfois.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Logique libre (stricto sensu)",
              t: "Libre de l'hypothèse de **dénotation** : un terme peut ne rien désigner d'existant. On garde parfois l'exigence d'un domaine non vide : alors $∀x Fx → ∃x Fx$ reste valide.",
            },
            {
              titre: "Logique inclusive",
              t: "Libre de l'hypothèse du **domaine non vide** : le domaine d'existants peut être vide. On garde parfois l'exigence que les termes dénotent : alors, sans constante dans le langage, un domaine vide est possible, mais avec une constante, il ne l'est plus. C'est le cas des systèmes de Mostowski, Hailperin et Quine.",
            },
            {
              titre: "Logique universellement libre",
              t: "Libre des deux à la fois (Meyer et Lambert, 1968). C'est le cadre de ce cours : le domaine d'existants peut être vide, et un nom peut ne désigner aucun existant. Le moteur des exercices adopte cette convention, et toutes les validités indiquées le sont en ce sens.",
            },
          ],
        },
        {
          b: "p",
          t: "On se souvient de la distinction ainsi : l'**inclusive** libère le domaine, la **libre** libère les noms, l'**universellement libre** libère les deux. Quand on n'ajoute pas de précision, « logique libre » sans autre épithète désigne souvent en pratique la troisième, parce qu'elle est la plus générale et que les autres s'en déduisent en ajoutant l'un des deux présupposés comme axiome : par exemple $∃x E!x$ pour le domaine non vide.",
        },
        {
          b: "piege",
          titre: "« libre » n'est pas « libre de variables »",
          t: "Ne confonds pas la logique libre avec les **variables libres** du chapitre « Variables libres et liées, substitution ». Le mot « libre » qualifie ici une logique libérée de présupposés d'existence ; ce qui est libre dans une formule est une variable que rien ne lie. Les deux usages du mot n'ont aucun rapport.",
        },
      ],
    },
    {
      id: "pourquoi",
      titre: "Pourquoi s'en préoccuper ?",
      blocs: [
        {
          b: "p",
          t: "On peut trouver ces subtilités sans importance. Il y a six raisons de les prendre au sérieux, et chacune renvoie à un domaine où l'on a rencontré, ou rencontrera, la logique libre.",
        },
        {
          b: "liste",
          items: [
            "**Le langage naturel.** « Le roi de France est chauve », « Sherlock Holmes habite à Baker Street » : on y emploie des termes sans référent, et l'on veut formaliser les raisonnements qui s'en nourrissent sans faire sauter la validité (chapitre « Les descriptions définies »).",
            "**La philosophie de l'existence.** La question de savoir si l'existence est un prédicat, et ce qu'en font Kant, Frege, Russell et Meinong, suppose un cadre dans lequel l'existence se dise et se nie sans contradiction (chapitre « L'existence est-elle un prédicat ? »).",
            "**Les sciences.** Les théories se trompent sur ce qui existe : Vulcain, le phlogistique, l'éther. Un raisonnement exact à partir de termes vides n'est pas un raisonnement absurde, et l'histoire des sciences en est faite.",
            "**Les mathématiques.** Les opérations partielles (1 ÷ 0, le logarithme d'un nombre négatif) sont courantes ; la logique classique oblige à leur donner une valeur, la logique libre non (Scott, 1967).",
            "**L'informatique.** Un pointeur nul, une valeur indéfinie : dans un programme, une expression peut ne désigner aucun objet (section « Applications » du chapitre « L'existence est-elle un prédicat ? »).",
            "**La modalité.** Quand on passe d'un monde possible à un autre, les existants changent : ce qui existe ici peut ne pas exister là. La logique modale à domaines variables est, au fond, une logique libre à plusieurs mondes (voir le chapitre « La logique modale du premier ordre » de la logique modale).",
          ],
        },
        {
          b: "p",
          t: "Il y a aussi des objections. Quine, dans « On What There Is », soutenait qu'il suffisait de bien analyser les noms. Sa position est cohérente, mais elle oblige à décrire la langue d'une façon qui n'est pas la sienne. La logique libre répond que **la logique doit s'adapter au langage, et non l'inverse** ; Quine répond que la logique classique est la meilleure théorie, et qu'on a de bonnes raisons de réformer le langage. La discussion reste ouverte, et les deux camps ont chacun leurs systèmes formels.",
        },
        {
          b: "rem",
          titre: "Ce que le premier ordre rend visible",
          t: "Le premier ordre ne dit pas **ce qui existe** (affaire de science et de métaphysique) ; il rend visible ce que l'on **dit** exister. Transcrire sa théorie en formules révèle ses engagements (des nombres ? des propriétés ? des esprits ? des valeurs morales ?), ce qui permet de la réviser ou de juger le langage inadéquat. La logique est un miroir, non de la réalité, mais de nos opinions réfléchies sur elle.",
        },
        {
          b: "retenir",
          t: [
            "La logique classique suppose un domaine non vide et des noms qui dénotent ; ces deux conventions rendent valides $∀x Fx → ∃x Fx$, $∀x Fx ⊢ Fa$, $Fa ⊢ ∃x Fx$ et $⊢ ∃x x = a$.",
            "Les noms vides (Pégase, Vulcain, le roi de France) rendent paradoxal l'énoncé « Pégase n'existe pas », car $¬∃x x = pégase$ est contradictoire en logique classique.",
            "Les réponses classiques : objet choisi (Carnap ; Frege pour ses descriptions) ou élimination des noms (Russell, Quine). La logique libre garde les noms et modifie les règles.",
            "Mostowski, Hailperin, Quine libèrent le domaine ; Leonard, Hintikka et Lambert, les termes ; Lambert forge le mot « free logic » en 1960 ; Meyer et Lambert décrivent la logique universellement libre (1968).",
            "Ce cours travaille en logique universellement libre : domaine d'existants éventuellement vide, noms éventuellement vides.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "p01",
      niveau: 1,
      notions: ["domaine"],
      type: "vraifaux",
      affirmation: "En logique classique, la formule $∀x Fx → ∃x Fx$ est valide parce que le domaine d'une structure n'est jamais vide.",
      juste: true,
      pourquoi: "Dans un domaine vide, $∀x Fx$ serait vraie à vide et $∃x Fx$ fausse. Seule la convention du domaine non vide écarte ce contre-modèle.",
    },
    {
      id: "p02",
      niveau: 1,
      notions: ["denotation"],
      type: "qcm",
      question: "Quelle clause de la définition classique d'une structure rend valide $∃x x = a$ ?",
      options: [
        { t: "Chaque constante est interprétée par un élément du domaine.", juste: true, pourquoi: "Le nom $a$ désigne un élément $d$ ; l'assignation $x ↦ d$ rend $x = a$ vraie, donc $∃x x = a$ l'est." },
        { t: "Le domaine est infini.", pourquoi: "La taille du domaine n'a aucun rapport : $∃x x = a$ est valide même dans un domaine à un seul élément." },
        { t: "Les prédicats sont interprétés par des ensembles non vides.", pourquoi: "La formule ne contient aucun prédicat, et un prédicat peut avoir une extension vide sans que cela change rien." },
        { t: "Le signe $=$ est une relation symétrique.", pourquoi: "La symétrie n'intervient pas : il suffit que le nom désigne quelque chose pour que $x = a$ ait une valeur de vérité avec $x$ sur cet élément." },
      ],
    },
    {
      id: "p03",
      niveau: 1,
      notions: ["noms-vides"],
      type: "qcm",
      question: "Lequel de ces termes n'est pas un nom vide ?",
      options: [
        { t: "Vulcain, la planète postulée par Le Verrier.", pourquoi: "Aucune planète de ce nom n'a jamais été trouvée : c'est un nom vide d'origine scientifique." },
        { t: "Sherlock Holmes.", pourquoi: "Un personnage de fiction : nom vide, même si les phrases qui le concernent ont un sens." },
        { t: "Marie Curie.", juste: true, pourquoi: "Une personne a porté ce nom : le terme a un référent (même si elle n'existe plus aujourd'hui, la question du temps est un autre sujet)." },
        { t: "Le plus grand nombre premier.", pourquoi: "Il n'y en a pas (Euclide) : la description échoue, et le terme est vide." },
      ],
    },
    {
      id: "p04",
      niveau: 1,
      notions: ["inferences", "domaine"],
      type: "validite",
      premisses: ["∀x Fx"],
      conclusion: "∃x Fx",
      consigne: "Cet argument est-il valide en logique libre ?",
      explication: "Un domaine d'existants vide rend la prémisse vraie et la conclusion fausse. La logique classique écarte ce contre-modèle par convention ; la logique libre universelle l'admet.",
    },
    {
      id: "p05",
      niveau: 1,
      notions: ["inferences"],
      type: "validite",
      premisses: ["∀x Fx"],
      conclusion: "Fa",
      consigne: "Cet argument est-il valide en logique libre ?",
      explication: "Si $a$ désigne un objet qui n'existe pas, « tout existant est $F$ » ne dit rien de $a$. C'est l'instanciation universelle sans condition qui échoue.",
    },
    {
      id: "p06",
      niveau: 2,
      notions: ["inferences", "denotation"],
      type: "validite",
      premisses: ["Fa"],
      conclusion: "∃x Fx",
      consigne: "Cet argument est-il valide en logique libre (variante positive) ?",
      explication: "En variante positive, un objet qui n'existe pas peut être $F$. Alors $Fa$ est vraie et rien d'existant n'est $F$ : la généralisation existentielle échoue.",
    },
    {
      id: "p07",
      niveau: 2,
      notions: ["denotation", "inferences"],
      type: "validite",
      premisses: [],
      conclusion: "∃x x = a",
      consigne: "Cette formule est-elle un théorème de la logique libre ?",
      explication: "Si $a$ désigne un objet hors du domaine d'existants, aucune valeur de $x$ ne lui est identique. C'est ce qu'on veut dire en affirmant que $a$ n'existe pas.",
    },
    {
      id: "p08",
      niveau: 2,
      notions: ["inferences", "domaine"],
      type: "validite",
      premisses: ["∀x Fx", "E!a"],
      conclusion: "∃x Fx",
      consigne: "Et si l'on ajoute la prémisse que $a$ existe, passe-t-on de « tout est $F$ » à « quelque chose est $F$ » ?",
      explication: "Oui : avec $E!a$, il y a au moins un existant ($a$), donc le domaine n'est pas vide et le contre-modèle de la question précédente disparaît.",
    },
    {
      id: "p09",
      niveau: 2,
      notions: ["inferences"],
      type: "validite",
      premisses: ["∀x(Fx → Gx)", "∃x Fx"],
      conclusion: "∃x Gx",
      consigne: "Cet argument passe-t-il par un nom non quantifié ?",
      explication: "Non : la prémisse existentielle fournit un existant $F$, donc $G$. Rien n'y suppose qu'un nom désigne quelque chose.",
    },
    {
      id: "p10",
      niveau: 2,
      notions: ["domaine", "inferences"],
      type: "equivalence",
      a: "¬∀x Fx",
      b: "∃x ¬Fx",
      consigne: "Ces formules sont-elles équivalentes en logique libre ?",
      explication: "La dualité des quantificateurs ne dépend ni d'un domaine non vide ni de la dénotation des noms : elle vaut même dans un domaine vide (les deux sont fausses).",
    },
    {
      id: "p11",
      niveau: 2,
      notions: ["noms-vides", "pegase"],
      type: "formaliser",
      phrase: "Pégase est un cheval ailé.",
      dictionnaire: { Cheval: "x est un cheval", Ailé: "x a des ailes", pégase: "Pégase" },
      attendue: "Cheval(pégase) ∧ Ailé(pégase)",
    },
    {
      id: "p12",
      niveau: 2,
      notions: ["pegase", "denotation"],
      type: "formaliser",
      phrase: "Pégase n'existe pas.",
      dictionnaire: { "E!": "x existe", pégase: "Pégase" },
      attendue: "¬E!pégase",
      indice: "Écris l'existence de Pégase, puis nie-la.",
    },
    {
      id: "p13",
      niveau: 2,
      notions: ["noms-vides", "pegase"],
      type: "formaliser",
      phrase: "Il existe un cheval ailé.",
      dictionnaire: { Cheval: "x est un cheval", Ailé: "x a des ailes" },
      attendue: "∃x(Cheval(x) ∧ Ailé(x))",
    },
    {
      id: "p14",
      niveau: 2,
      notions: ["pegase"],
      type: "qcm",
      question: "En logique classique, que dire de $¬∃x x = pégase$ ?",
      options: [
        { t: "Elle est fausse dans toute structure : c'est une contradiction.", juste: true, pourquoi: "La constante $pégase$ désigne toujours un élément, donc $∃x x = pégase$ est vraie dans toute structure." },
        { t: "Elle est vraie, puisque Pégase n'existe pas.", pourquoi: "La logique classique ne dit rien de la mythologie : elle interprète $pégase$ par un élément du domaine, quel que soit le sens du mot." },
        { t: "Elle est contingente.", pourquoi: "Elle ne dépend d'aucune interprétation de prédicat : elle est fausse partout." },
        { t: "Elle est mal formée.", pourquoi: "La formule est bien formée : c'est la négation d'un existentiel portant sur une identité." },
      ],
    },
    {
      id: "p15",
      niveau: 2,
      notions: ["reponses"],
      type: "qcm",
      question: "Qui propose de donner aux descriptions impropres un objet fixé d'avance, le même pour toutes ?",
      options: [
        { t: "Carnap (1947), par un objet choisi.", juste: true, pourquoi: "C'est la solution de l'objet choisi : tous les termes vides désignent le même objet conventionnel. Frege avait une convention voisine, mais qui dépend du concept." },
        { t: "Russell et Quine, par l'élimination des noms.", pourquoi: "C'est l'autre solution classique : on remplace les noms par des descriptions, au lieu de leur donner une dénotation." },
        { t: "Lambert, en modifiant les règles de la logique.", pourquoi: "C'est la logique libre : on ne donne aucun objet particulier aux termes vides." },
        { t: "Kant, en niant que l'existence soit un prédicat.", pourquoi: "C'est la position de Kant sur l'existence, qui ne concerne pas directement la dénotation des termes." },
      ],
    },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "signes"
      ],
      "type": "qcm",
      "question": "Quelle est la nature du signe ≡ dans « ∀x P ≡ P » ?",
      "options": [
        {
          "t": "Un signe du métalangage : « ces deux formules sont logiquement équivalentes »",
          "juste": true,
          "pourquoi": "≡ est une relation entre formules, énoncée dans le cours ; ce n'est pas un connecteur du langage formel."
        },
        {
          "t": "Un connecteur du langage, comme ↔",
          "pourquoi": "↔ est un connecteur ; ≡ parle de ces formules."
        },
        {
          "t": "Le symbole d'identité entre termes",
          "pourquoi": "L'identité est =, formule du langage."
        },
        {
          "t": "Une définition : « ∀x P est défini comme P »",
          "pourquoi": "Une définition s'écrit ≝."
        }
      ]
    },
    {
      "id": "sg2",
      "niveau": 2,
      "notions": [
        "signes"
      ],
      "type": "vraifaux",
      "affirmation": "E!a ≝ ∃x x = a est une formule du langage de la logique libre, qu'on peut évaluer dans une structure.",
      "juste": false,
      "pourquoi": "≝ n'est pas un connecteur : il introduit une abréviation. La formule évaluée est E!a, ou ∃x x = a, séparément."
    },
    {
      id: "lp1",
      niveau: 2,
      notions: ["athena"],
      type: "qcm",
      question: "Quelle prémisse, avec « il n'y a pas d'Athéna » et « Athéna est sage a un sens », mène à la conclusion embarrassante ?",
      options: [
        { t: "Un nom a pour signification l'objet qu'il nomme.", juste: true, pourquoi: "Sans porteur, « Athéna » n'aurait pas de signification, donc la phrase non plus." },
        { t: "Toute phrase a une valeur de vérité.", pourquoi: "Elle n'est pas utilisée dans l'argument." },
        { t: "Les dieux existent.", pourquoi: "C'est contraire à la prémisse P2." },
        { t: "Le langage est ambigu.", pourquoi: "Sans rapport." },
      ],
    },
    {
      id: "lp3",
      niveau: 2,
      notions: ["panis-sans-denotation"],
      type: "qcm",
      question: "Pour Panis, que faire de « l'actuel roi de France est chauve » ?",
      options: [
        { t: "Le tenir hors du champ de la validité, faute de sujet.", juste: true, pourquoi: "Il ne peut pas être évalué." },
        { t: "Le tenir pour faux (Russell).", pourquoi: "C'est la position de Russell, non de Panis." },
        { t: "Le tenir pour ni vrai ni faux (Strawson).", pourquoi: "C'est la position de Strawson." },
        { t: "Le tenir pour vrai.", pourquoi: "Aucune des positions ne le fait." },
      ],
    },
    {
      id: "lp5",
      niveau: 2,
      notions: ["americain-moyen"],
      type: "qcm",
      question: "Comment éliminer l'engagement envers « l'Américain moyen » dans « l'Américain moyen est droitier » ?",
      options: [
        { t: "Par une paraphrase sur les Américains : la plupart des Américains sont droitiers.", juste: true, pourquoi: "On ne quantifie plus sur l'Américain moyen." },
        { t: "En le déclarant faux.", pourquoi: "Il n'y a aucune raison de le déclarer faux." },
        { t: "En ajoutant un prédicat d'existence.", pourquoi: "Cela ne supprime pas l'engagement." },
        { t: "En ne le formalisant pas.", pourquoi: "On cherche justement à le formaliser." },
      ],
    },
    {
      id: "p16",
      niveau: 3,
      notions: ["reponses", "noms-vides"],
      type: "qcm",
      question: "Quelle conséquence jugée absurde découle de la solution de l'objet choisi ?",
      options: [
        { t: "« Le roi de France actuel » et « le plus grand nombre premier » désignent le même objet, donc sont identiques.", juste: true, pourquoi: "Tous les termes vides reçoivent la même dénotation conventionnelle : leur identité devient vraie." },
        { t: "Aucun terme ne peut plus être vide.", pourquoi: "C'est le but de la solution, pas son défaut : tous les termes dénotent." },
        { t: "La logique n'est plus classique.", pourquoi: "Elle reste classique : c'est son avantage, et son coût vient du choix de l'objet." },
        { t: "Les noms propres deviennent des prédicats.", pourquoi: "C'est la solution de l'élimination, pas celle de l'objet choisi." },
      ],
    },
    {
      id: "p17",
      niveau: 3,
      notions: ["histoire", "libertes"],
      type: "qcm",
      question: "Qui a forgé l'expression « free logic », et à quelle date ?",
      options: [
        { t: "Karel Lambert, en 1960.", juste: true, pourquoi: "Dans un résumé pour le congrès de Stanford de 1960, « The definition of E! in free logic »." },
        { t: "Willard Quine, en 1948.", pourquoi: "Quine écrit « On What There Is » en 1948 et traite de Pégase, mais il défend la logique classique et ne parle pas de logique libre." },
        { t: "Jaakko Hintikka, en 1959.", pourquoi: "Hintikka propose un système sans présupposé d'existence en 1959, mais le terme vient de Lambert l'année suivante." },
        { t: "Bertrand Russell, en 1905.", pourquoi: "Russell propose la théorie des descriptions, qui est une solution **classique** à la difficulté des termes vides." },
      ],
    },
    {
      id: "p18",
      niveau: 3,
      notions: ["histoire"],
      type: "vraifaux",
      affirmation: "Mostowski (1951), Hailperin (1953) et Quine (1954) ont étudié des logiques qui admettent un domaine vide, avant que l'expression « logique libre » existe.",
      juste: true,
      pourquoi: "Ces travaux libèrent le domaine (logiques inclusives). L'expression « free logic » ne date que de 1960, et la libération des termes vient avec Leonard (1956), Hintikka (1959) et Lambert.",
    },
    {
      id: "p19",
      niveau: 3,
      notions: ["libertes"],
      type: "qcm",
      question: "Une logique où le domaine peut être vide mais où tout terme dénote un élément est dite…",
      options: [
        { t: "inclusive.", juste: true, pourquoi: "Elle est libre de l'hypothèse du domaine non vide seulement." },
        { t: "libre, au sens strict.", pourquoi: "La logique libre au sens strict est libre de l'hypothèse de dénotation, pas de celle du domaine." },
        { t: "universellement libre.", pourquoi: "Cette logique lève les deux hypothèses, ce qui n'est pas le cas ici." },
        { t: "classique.", pourquoi: "La logique classique exige les deux conditions." },
      ],
    },
    {
      id: "p20",
      niveau: 3,
      notions: ["libertes", "domaine"],
      type: "qcm",
      question: "Pour passer de la logique universellement libre à une logique libre au sens strict (domaine non vide), qu'ajoute-t-on ?",
      options: [
        { t: "L'axiome $∃x E!x$ : il y a au moins un existant.", juste: true, pourquoi: "On retrouve la condition du domaine non vide, sans toucher à la dénotation des noms." },
        { t: "L'axiome $E!a$ pour toute constante $a$.", pourquoi: "Cela rétablit la dénotation de tous les noms, ce qui donne la logique inclusive." },
        { t: "L'axiome $a = a$.", pourquoi: "L'identité $a = a$ est déjà valide en variante positive et n'ajoute aucun présupposé." },
        { t: "Aucun axiome : la logique libre a toujours un domaine non vide.", pourquoi: "Dans le cadre universel, le domaine d'existants peut être vide." },
      ],
    },
    {
      id: "p21",
      niveau: 3,
      notions: ["inferences", "noms-vides"],
      type: "validite",
      premisses: ["∀x(Cheval(x) → Mortel(x))", "Cheval(pégase)"],
      conclusion: "Mortel(pégase)",
      consigne: "Cet argument classique (un syllogisme) est-il valide en logique libre positive ?",
      explication: "Un cheval qui n'existe pas n'est pas couvert par « tous les chevaux (existants) sont mortels ». Pégase peut être un cheval fictif non mortel.",
    },
    {
      id: "p22",
      niveau: 3,
      notions: ["inferences", "noms-vides"],
      type: "validite",
      premisses: ["∀x(Cheval(x) → Mortel(x))", "Cheval(pégase)", "E!pégase"],
      conclusion: "Mortel(pégase)",
      consigne: "Et si l'on ajoute que Pégase existe ?",
      explication: "Avec $E!pégase$, Pégase est dans le domaine d'existants : l'instanciation de la prémisse universelle donne l'implication, puis le modus ponens fait le reste.",
    },
    {
      id: "p23",
      niveau: 3,
      notions: ["denotation", "histoire"],
      type: "qcm",
      question: "À qui attribue-t-on la lecture de « $a$ existe » par $∃x x = a$ ?",
      options: [
        { t: "À Leonard (1956) et à Hintikka (1959).", juste: true, pourquoi: "Tous deux proposent de définir l'existence d'un individu nommé par le quantificateur : $E!a ≝ ∃x x = a$." },
        { t: "À Frege, dans les *Fondements de l'arithmétique*.", pourquoi: "Frege fait de l'existence une propriété de concept, non un prédicat d'individu défini par l'identité." },
        { t: "À Meinong, dans la théorie des objets.", pourquoi: "Meinong sépare l'être-tel de l'être : il n'identifie pas l'existence à une quantification." },
        { t: "À Lambert, qui forge l'expression « free logic » dès 1960.", pourquoi: "Lambert est postérieur : il reprend et développe cette définition, mais elle précède son terme." },
      ],
    },
    {
      id: "lp2",
      niveau: 3,
      notions: ["athena"],
      type: "vraifaux",
      affirmation: "La réponse « le nom désigne l'idée d'Athéna » résout la difficulté sans rien changer au sens de la phrase.",
      juste: false,
      pourquoi: "« Athéna est sage » dirait alors qu'une idée est sage : on a changé de sujet.",
    },
    {
      id: "lp4",
      niveau: 3,
      notions: ["panis-sans-denotation"],
      type: "vraifaux",
      affirmation: "La position de Panis s'ajoute à celles de Russell et de Strawson comme troisième réponse.",
      juste: true,
      pourquoi: "La question ne se pose pas, faute de dénotation.",
    },
    {
      id: "lp6",
      niveau: 3,
      notions: ["americain-moyen"],
      type: "vraifaux",
      affirmation: "Pour choisir entre deux paraphrases, on garde celle qui rend la vision d'ensemble du monde plus simple et plus cohérente.",
      juste: true,
      pourquoi: "C'est un critère pragmatique, non une règle logique.",
    },
    {
      id: "p24",
      niveau: 4,
      notions: ["reponses", "noms-vides"],
      type: "validite",
      premisses: ["¬E!vulcain", "¬E!pégase"],
      conclusion: "vulcain = pégase",
      consigne: "Dans la solution de l'objet choisi, tous les termes vides désignent le même objet. La logique libre en tire-t-elle que Vulcain est identique à Pégase ?",
      explication: "Non : deux noms vides peuvent désigner deux objets extérieurs distincts. La logique libre ne confond pas les noms vides, contrairement à l'objet choisi, où l'identité serait vraie.",
    },
    {
      id: "p25",
      niveau: 4,
      notions: ["histoire", "reponses"],
      type: "qcm",
      question: "Que veut dire Quine par « être, c'est être la valeur d'une variable liée » ?",
      options: [
        { t: "Une théorie s'engage à l'existence de ce que ses quantificateurs doivent parcourir pour qu'elle soit vraie.", juste: true, pourquoi: "C'est le critère d'engagement ontologique de « On What There Is » : les noms n'engagent à rien, car on peut les éliminer par des descriptions." },
        { t: "Tout nom propre désigne un objet qui existe.", pourquoi: "C'est le présupposé de dénotation de la logique classique ; Quine le contourne en éliminant les noms, il ne l'affirme pas." },
        { t: "Pégase subsiste sans exister.", pourquoi: "C'est la thèse de Wyman, l'adversaire que Quine congédie dans l'article." },
        { t: "Seules les variables existent.", pourquoi: "La formule parle de ce qu'une théorie suppose exister, non de ce qu'est une variable." },
      ],
    },
    {
      id: "p26",
      niveau: 4,
      notions: ["inferences", "pegase"],
      type: "validite",
      premisses: ["¬∃x Fx"],
      conclusion: "¬Fa",
      variante: "positive",
      consigne: "« Rien n'est $F$ » entraîne-t-il « $a$ n'est pas $F$ » en logique libre positive ?",
      explication: "Non : $a$ peut désigner un objet hors du domaine d'existants, auquel le prédicat $F$ s'applique. « Rien n'est $F$ » ne parle que des existants.",
    },
    {
      id: "p27",
      niveau: 4,
      notions: ["inferences", "pegase"],
      type: "validite",
      premisses: ["¬∃x Fx"],
      conclusion: "¬Fa",
      variante: "negative",
      consigne: "Et en logique libre **négative** ?",
      explication: "En variante négative, $Fa$ est fausse dès que $a$ ne désigne pas un existant, et fausse aussi quand $a$ en désigne un qui n'est pas $F$. La conclusion est valide.",
    },
    {
      id: "p28",
      niveau: 4,
      notions: ["domaine", "denotation"],
      type: "validite",
      premisses: ["∀x(x = a)"],
      conclusion: "E!a",
      consigne: "Si tout est identique à $a$, $a$ existe-t-il ? Raisonne en logique libre universelle.",
      explication: "Si le domaine d'existants est vide, $∀x x = a$ est vraie à vide, et $a$ désigne un objet hors du domaine : la conclusion est fausse. C'est une conséquence du domaine vide admis.",
    },
    {
      id: "p29",
      niveau: 4,
      notions: ["noms-vides", "motivations"],
      type: "qcm",
      question: "Laquelle de ces situations ne motive pas la logique libre ?",
      options: [
        { t: "Les opérations partielles en mathématiques, comme 1 ÷ 0.", pourquoi: "Un terme peut y être bien construit sans valeur : c'est le cas typique d'un terme non dénotant." },
        { t: "Les valeurs nulles ou indéfinies d'un programme informatique.", pourquoi: "Une expression peut ne désigner aucun objet : la logique libre en donne une théorie." },
        { t: "La table de vérité de la conjonction.", juste: true, pourquoi: "La logique propositionnelle ne contient ni terme, ni quantificateur : aucun présupposé d'existence n'y intervient." },
        { t: "Les erreurs scientifiques comme Vulcain ou le phlogistique.", pourquoi: "On raisonne correctement sur des termes qui n'ont pas de référent : c'est un cas de nom vide." },
      ],
    },
    {
      id: "p30",
      niveau: 5,
      notions: ["pegase", "noms-vides"],
      type: "formaliser",
      phrase: "Pégase est un cheval ailé, mais aucun cheval ailé n'existe.",
      dictionnaire: { Cheval: "x est un cheval", Ailé: "x a des ailes", pégase: "Pégase" },
      attendue: "Cheval(pégase) ∧ Ailé(pégase) ∧ ¬∃x(Cheval(x) ∧ Ailé(x))",
      indice: "Un nom pour la première partie, un quantificateur nié pour la seconde.",
    },
    {
      id: "p31",
      niveau: 5,
      notions: ["motivations", "libertes"],
      type: "validite",
      premisses: [],
      conclusion: "∃x(Fx ∨ ¬Fx)",
      consigne: "Cette formule est un théorème de la logique classique. L'est-elle de la logique libre universelle ?",
      explication: "C'est une version sans nom de « il y a quelque chose » : dans un domaine vide, un existentiel est faux. Le domaine non vide est un présupposé, pas une loi.",
    },
  ],
};
