import type { Chapitre } from "../types";

export const explosion: Chapitre = {
  id: "explosion",
  titre: "L'explosion et son refus",
  resume: "Ex contradictione quodlibet : d'une contradiction, tout découle. D'où vient ce principe, comment le prouve-t-on, pourquoi certains le refusent, et ce qu'est une logique paraconsistante.",
  notions: [
    { id: "ecq", nom: "Principe d'explosion : ex contradictione quodlibet et ex falso quodlibet" },
    { id: "regle-these", nom: "La règle d'explosion et la thèse $(φ ∧ ¬φ) → ψ$ : deux choses distinctes" },
    { id: "preuve", nom: "La preuve par addition et syllogisme disjonctif" },
    { id: "histoire", nom: "Histoire de l'argument : Guillaume de Soissons, Lewis et Langford" },
    { id: "refus-donnees", nom: "Refuser l'explosion : bases de données, croyances, droit" },
    { id: "refus-theories", nom: "Refuser l'explosion : théories naïves et théories scientifiques incohérentes" },
    { id: "incoherence", nom: "Incohérence, trivialité, consistance absolue" },
    { id: "def-para", nom: "Définition d'une logique paraconsistante (Jaśkowski, da Costa)" },
    { id: "lnc", nom: "Explosion et loi de non-contradiction : deux principes distincts" },
    { id: "couts", nom: "Quelle étape de la preuve sacrifier ?" },
    { id: "reductio", nom: "Réduction à l'absurde et paraconsistance" },
    { id: "dual", nom: "Paracomplétude : le dual de la paraconsistance" },
    {
      "id": "signes",
      "nom": "⊢ contre ⊨, les valeurs V, F, B, N et le signe ¬ : lire les symboles du chapitre"
    },
  ],
  sections: [
    {
      id: "principe",
      titre: "Le principe d'explosion",
      blocs: [
        {
          b: "p",
          t: "Une prémisse contredit une autre : que s'ensuit-il ? En logique classique, **tout**. Si tu admets à la fois que Zayd est médecin et qu'il ne l'est pas, alors tu es tenu d'admettre que la Terre est plate, que 2 + 2 = 5 et que la lune est un fromage. Cette conséquence stupéfiante porte le nom de **principe d'explosion** : une seule contradiction fait « exploser » l'ensemble des conséquences d'une théorie. Le chapitre « Arguments valides et sophismes formels » de la logique propositionnelle l'a rencontré côté argument (les prémisses incohérentes rendent tout argument valide) ; ici on l'examine pour lui-même, pour savoir si on est obligé de l'accepter.",
        },
        {
          b: "def",
          titre: "principe d'explosion",
          t: [
            "Une relation de conséquence $⊢$ vérifie le **principe d'explosion** quand, pour toutes formules $φ$ et $ψ$ : $φ, ¬φ ⊢ ψ$. On dit aussi que la logique est **explosive**.",
            "Le nom latin complet est *ex contradictione quodlibet* (« d'une contradiction, n'importe quoi »), souvent abrégé en **ECQ**. On rencontre aussi *ex falso quodlibet* (« du faux, n'importe quoi »), mais ce dernier nom sert plutôt à désigner la règle $⊥ ⊢ ψ$ : de la constante absurde $⊥$, on tire n'importe quelle formule. La tradition passe de l'un à l'autre sans les distinguer ; les logiciens paraconsistants, eux, les distinguent avec soin (voir plus bas).",
          ],
        },
        {
          "b": "rem",
          "titre": "⊢ et ⊨ : deux signes pour deux façons de conclure",
          "t": "$Γ ⊢ φ$ se lit « de $Γ$ on **démontre** $φ$ » : c'est la conséquence par un calcul, par des règles. $Γ ⊨ φ$ se lit « toute valuation qui rend vraies les formules de $Γ$ rend $φ$ vraie » : c'est la conséquence par des **modèles**. Leur différence est celle du chapitre « Langage et métalangage » de la logique de la métathéorie. Dans une logique bien faite, les deux coïncident (correction et complétude) ; dans ce chapitre, on emploie l'un ou l'autre selon qu'on parle de preuves ou de valuations, et on dit explicitement quand on passe de l'un à l'autre. Les contraires sont $⊬$ et $⊭$ : « on ne démontre pas », « il existe une valuation qui sépare ». Enfin, les flèches doubles ⇒ et ⇔ qu'on rencontre dans le cours sont celles du métalangage (« entraîne », « équivaut à ») ; dans les formules, l'implication et l'équivalence s'écrivent $→$ et $↔$."
        },
        {
          b: "p",
          t: "Dans la sémantique des valuations à deux valeurs, l'explosion est immédiate. Un ensemble $Γ$ qui contient $φ$ et $¬φ$ n'est satisfait par aucune valuation (elle devrait rendre $φ$ vraie et fausse à la fois). Il est vrai, à vide, que toute valuation qui satisfait $Γ$ satisfait $ψ$ : donc $Γ ⊨ ψ$, pour tout $ψ$. L'explosion est ce que devient la définition de la conséquence quand les prémisses sont insatisfiables.",
        },
        {
          b: "cartes",
          items: [
            { titre: "ECQ (ex contradictione quodlibet)", t: "$φ, ¬φ ⊢ ψ$. Deux prémisses contradictoires entraînent tout. C'est la forme qui nous intéresse : c'est elle que les logiques paraconsistantes refusent." },
            { titre: "Ex falso (règle ⊥E)", t: "$⊥ ⊢ ψ$. La constante $⊥$ (« l'absurde », « tout est vrai ») entraîne tout. Presque toutes les logiques paraconsistantes la conservent, car $⊥$ y joue le rôle de la proposition triviale, pas d'une simple contradiction." },
            { titre: "Version conjonctive", t: "$φ ∧ ¬φ ⊢ ψ$. Équivalente à ECQ tant que l'adjonction ($φ, ψ ⊢ φ ∧ ψ$) est valide. Dans la logique discussive de Jaśkowski, qui la refuse, la version conjonctive est valide et la version à prémisses séparées ne l'est pas (voir le chapitre « Da Costa, Jaśkowski et les autres »)." },
            { titre: "Version théorème", t: "$(φ ∧ ¬φ) → ψ$ est une tautologie classique. Attention : ce n'est pas la même chose que la règle (voir ci-dessous)." },
          ],
        },
        {
          b: "piege",
          titre: "règle et thèse ne sont pas le même principe",
          t: [
            "Dire que $φ, ¬φ ⊢ ψ$ est valide (une **règle**), et dire que $(φ ∧ ¬φ) → ψ$ est une tautologie (une **thèse**), c'est dire deux choses, qui coïncident en logique classique seulement parce que le théorème de la déduction y relie conséquence et implication matérielle : $Γ, φ ⊨ ψ$ si et seulement si $Γ ⊨ φ → ψ$.",
            "Dans les logiques que tu vas étudier, ce lien casse : la logique LP de Priest, par exemple, garde $(p ∧ ¬p) → q$ comme tautologie, mais rejette la règle $p ∧ ¬p ⊢ q$, parce que son implication matérielle ne se « détache » pas (le modus ponens y est invalide). Refuser l'explosion, c'est refuser la **règle** ; il ne suffit pas de refuser (ou d'accepter) la thèse.",
          ],
        },
        {
          b: "p",
          t: "Cette distinction éclaire aussi un point de vocabulaire. Tout au long de ce chapitre, « explosion » désigne la règle $φ, ¬φ ⊢ ψ$ pour des formules quelconques ; la logique qui la refuse est dite **paraconsistante** (la définition précise vient plus bas).",
        },
      ],
    },
    {
      id: "preuve",
      titre: "La preuve classique de l'explosion",
      blocs: [
        {
          b: "p",
          t: "Il est difficile de rejeter l'explosion avec bonne conscience, parce qu'elle se démontre en deux pas, avec deux inférences d'allure très innocente : l'**addition** (introduction de la disjonction) et le **syllogisme disjonctif** (élimination de la disjonction par la négation d'un membre). C'est l'argument qu'on attribue à Lewis et Langford.",
        },
        {
          b: "argument",
          premisses: ["p ∧ ¬p"],
          conclusion: "q",
          legende: "Le schéma de l'explosion. Avec $p$ = « Zayd est médecin » et $q$ = « la lune est un fromage », la conclusion n'a aucun rapport avec les prémisses.",
        },
        {
          b: "preuve",
          premisses: ["p ∧ ¬p"],
          conclusion: "q",
          derivees: true,
          lignes: [
            ["p ∧ ¬p", 0, "hyp"],
            ["p", 0, "etE", 1],
            ["¬p", 0, "etE", 1],
            ["p ∨ q", 0, "ouI", 2],
            ["q", 0, "sd", 4, 3],
          ],
          legende: "La preuve de Lewis et Langford : élimination de la conjonction (deux fois), addition de $q$ à $p$, puis syllogisme disjonctif.",
        },
        {
          b: "p",
          t: "Chaque pas se lit en français courant. Ligne 2 et 3 : de « Zayd est médecin et il ne l'est pas », on tire chaque conjoint. Ligne 4 : si Zayd est médecin, alors « Zayd est médecin ou la lune est un fromage » (une disjonction est vraie dès qu'un membre l'est : on peut ajouter n'importe quoi). Ligne 5 : or Zayd n'est pas médecin ; la disjonction ne peut donc être vraie que par son second membre : la lune est un fromage.",
        },
        {
          b: "rem",
          titre: "d'où vient le syllogisme disjonctif ?",
          t: "Dans le système de déduction naturelle du cours, le syllogisme disjonctif est une règle *dérivée* : on le démontre par élimination de la disjonction (preuve par cas) et par la règle ⊥E. Cette démonstration est précisément un cas d'usage de l'explosion. Un logicien paraconsistant ne peut donc pas s'en servir pour justifier le syllogisme disjonctif sans cercle : s'il veut le garder, il doit le prendre comme règle primitive, ce que la plupart refusent de faire. La critique du syllogisme disjonctif est menée en détail dans la logique « Logiques de la pertinence » (chapitre « Le syllogisme disjonctif en question »).",
        },
        {
          b: "p",
          t: "Il existe d'autres démonstrations de l'explosion. On peut passer par l'absurde (de $φ$ et $¬φ$, on obtient $⊥$ par ¬E, puis $ψ$ par ⊥E, preuve déjà vue au chapitre « La déduction naturelle » de la logique propositionnelle). On peut aussi la tirer de la thèse classique $¬φ → (φ → ψ)$. Mais la preuve par addition et syllogisme disjonctif a un avantage dialectique : elle n'utilise que des règles que beaucoup de logiciens non classiques acceptent, de sorte qu'elle oblige à dire *laquelle* des règles de départ on abandonne.",
        },
        {
          b: "histoire",
          titre: "une preuve plus vieille que la logique symbolique",
          t: [
            "Clarence Irving Lewis et Cooper Harold Langford présentent l'argument en 1932 dans *Symbolic Logic*, comme une preuve « indépendante » des paradoxes de l'implication stricte : si l'on admet la simplification, l'addition et le syllogisme disjonctif, une proposition impossible implique strictement n'importe quelle proposition. Lewis acceptait cette conséquence : ses systèmes de logique modale stricte la gardent. D'où le nom d'« argument de Lewis » (ou de « preuve indépendante de Lewis »).",
            "L'argument est pourtant bien plus ancien. L'historien Clarence Martin (« William's Machine », *Journal of Philosophy*, 1986) l'a retrouvé dans des textes logiques parisiens du XIIᵉ siècle et le rattache à Guillaume de Soissons (milieu du XIIᵉ siècle) ; on le lit aussi au XIVᵉ siècle dans des *Questions sur les Premiers Analytiques* longtemps attribuées à Duns Scot, aujourd'hui rendues à un auteur inconnu, qu'on appelle le « Pseudo-Scot ». Ces attributions restent celles de l'historiographie, non des certitudes absolues. Les médiévaux en tiraient l'idée que l'impossible entraîne tout (*ex impossibili quodlibet*).",
          ],
        },
      ],
    },
    {
      id: "raisons",
      titre: "Pourquoi refuser l'explosion ?",
      blocs: [
        {
          b: "p",
          t: "Si la logique classique est confortable, pourquoi chercher à la modifier ? Parce qu'il y a des situations, bien réelles, où l'on doit raisonner à partir d'informations contradictoires sans en tirer n'importe quoi. Dans une logique explosive, il n'y a que deux options : exiger la cohérence avant tout raisonnement, ou accepter la trivialité. Les raisons de refuser cette alternative sont de plusieurs ordres.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les bases de données et les informations", t: "Un système d'information reçoit ses données de sources distinctes : l'une dit que le vol arrive à 14 h, l'autre à 15 h. Le système n'a pas à conclure que le vol arrive à 3 h du matin, ni à déclarer tout vrai. Belnap (1977) a fait de cette image le point de départ de sa logique à quatre valeurs : un ordinateur ne devrait pas penser classiquement, mais raisonner « en présence de contradiction » (voir le chapitre « Les quatre valeurs de Belnap et Dunn »)." },
            { titre: "Les croyances et les témoignages", t: "Une personne raisonnable a des croyances qui ne sont pas toutes compatibles entre elles. Le paradoxe de la préface (Makinson, 1965) l'illustre : l'auteur d'un livre a de bonnes raisons de croire chaque énoncé du livre, et de bonnes raisons de croire qu'il s'y trouve au moins une erreur. Cette personne n'est pas pour autant une personne qui croit tout." },
            { titre: "Le droit et les normes", t: "Un corpus de lois est écrit par plusieurs mains, à plusieurs époques : il arrive que deux articles s'opposent. Un tribunal ne conclut pas pour autant que tout est permis, ni que tout est obligatoire. Les conflits de normes sont étudiés pour eux-mêmes en logique déontique (voir cette logique de la carte)." },
            { titre: "Les théories naïves", t: "La compréhension naïve des ensembles (« à toute propriété correspond l'ensemble de ses éléments ») est une idée très naturelle, qu'on utilisait avant 1900. Elle mène à la contradiction de Russell, et la logique classique en tire alors tout. On a donc dû abandonner la théorie naïve. Un logicien paraconsistant propose une autre voie : la garder, et rendre la logique assez douce pour supporter la contradiction." },
            { titre: "La vérité naïve", t: "Le schéma de Tarski (la phrase « $φ$ » est vraie si et seulement si $φ$) appliqué à toutes les phrases, y compris à celles qui parlent d'elles-mêmes, engendre le Menteur (voir le chapitre « Le Menteur et ses variantes » de la logique « Paradoxes et vérité »). Une théorie naïve de la vérité est donc incohérente en logique classique." },
            { titre: "La science", t: "L'histoire des sciences regorge de théories à la fois fécondes et incohérentes : le calcul infinitésimal des premiers temps (les infiniment petits sont tantôt nuls, tantôt non nuls), l'atome de Bohr (qui mélange électrodynamique classique et quantification). Brown et Priest (2004, 2015) y voient des applications d'une stratégie dite « chunk and permeate »." },
          ],
        },
        {
          b: "p",
          t: "Il y a un autre argument, plus abstrait : celui de la **pertinence**. Pourquoi une contradiction sur la médecine de Zayd aurait-elle le moindre rapport avec la planète Terre ? La conclusion d'une inférence devrait avoir un rapport avec les prémisses, et l'explosion viole cette idée. C'est la motivation des logiques de la pertinence (voir la logique « Logiques de la pertinence »), qui rejettent l'explosion et sont, pour la plupart, paraconsistantes.",
        },
        {
          b: "rem",
          titre: "ce n'est pas la même motivation pour tous",
          t: "Les raisons ci-dessus justifient une logique qui *tolère* les contradictions sans s'effondrer. Elles ne disent pas que les contradictions soient *vraies*. Un ingénieur qui conçoit une base de données tolérante aux contradictions n'est pas pour autant dialethéiste. La thèse plus forte, selon laquelle certaines contradictions sont vraies, est l'objet du dernier chapitre de cette logique. Retiens la distinction : la paraconsistance est une propriété de la **relation de conséquence** ; le dialethéisme est une thèse sur le **monde**, ou sur la vérité.",
        },
      ],
    },
    {
      id: "definitions",
      titre: "Incohérence, trivialité et définition de la paraconsistance",
      blocs: [
        {
          b: "p",
          t: "Le mot « paraconsistant » est vite devenu un lieu de confusions. Voici le vocabulaire précis, pour une relation de conséquence $⊢$ et une **théorie** $Γ$ (ensemble de formules ; on peut la supposer close par $⊢$, ce qui ne change rien à ce qui suit).",
        },
        {
          b: "def",
          titre: "théorie incohérente, théorie triviale",
          t: [
            "Une théorie $Γ$ est **incohérente** (ou *inconsistante*) quand il existe une formule $φ$ telle que $Γ ⊢ φ$ et $Γ ⊢ ¬φ$.",
            "Elle est **triviale** quand $Γ ⊢ ψ$ pour **toute** formule $ψ$ du langage. Elle est **absolument consistante** quand elle n'est pas triviale. Une logique est elle-même triviale quand l'ensemble vide la rend triviale, c'est-à-dire quand elle démontre toutes les formules.",
          ],
        },
        {
          b: "thm",
          nom: "Incohérence et trivialité en logique explosive",
          t: "Dans une logique qui satisfait le principe d'explosion, une théorie est incohérente si et seulement si elle est triviale.",
          preuve: "Une théorie triviale démontre en particulier $φ$ et $¬φ$ : elle est incohérente. Réciproquement, si $Γ ⊢ φ$ et $Γ ⊢ ¬φ$, alors par explosion, pour tout $ψ$ : $φ, ¬φ ⊢ ψ$ ; en enchaînant (transitivité de la conséquence), $Γ ⊢ ψ$. La théorie est triviale.",
        },
        {
          b: "def",
          titre: "logique paraconsistante",
          t: [
            "Une logique est **paraconsistante** quand sa relation de conséquence n'est pas explosive : il existe des formules $φ$ et $ψ$ telles que $φ, ¬φ ⊬ ψ$. De façon équivalente, elle permet des théories **incohérentes mais non triviales**.",
            "Le préfixe « para- » (« à côté de ») fut proposé par le philosophe péruvien Francisco Miró Quesada en 1976 : une logique qui est *à côté* de la consistance, qui n'en fait pas la condition de toute pensée.",
          ],
        },
        {
          b: "p",
          t: "Cette définition est volontairement minimale. Elle laisse ouvert ce qu'on garde par ailleurs. Newton da Costa, qui a le plus contribué à fonder le domaine, a donné en 1974 des exigences qu'on cite souvent comme *desiderata* pour une logique paraconsistante.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le principe de non-contradiction, $¬(φ ∧ ¬φ)$, ne doit pas être valide en général.",
            "De deux propositions contradictoires $φ$ et $¬φ$, on ne doit pas pouvoir déduire une proposition quelconque.",
            "Le calcul doit s'étendre simplement à la quantification.",
            "Il doit contenir autant que possible des schémas et des règles de la logique classique, pour autant qu'ils n'interfèrent pas avec les trois premières exigences.",
          ],
        },
        {
          b: "rem",
          titre: "le premier desideratum n'est pas universel",
          t: "Le premier point est propre à l'école de da Costa. D'autres paraconsistants, comme Priest avec sa logique LP, gardent $¬(φ ∧ ¬φ)$ comme thèse et refusent seulement l'explosion (voir le chapitre suivant). La définition retenue ci-dessus, celle de l'absence d'explosion, est donc la plus large ; les exigences de da Costa décrivent un programme particulier.",
        },
        {
          b: "histoire",
          titre: "quelques jalons",
          t: [
            "**1910.** Łukasiewicz critique les preuves aristotéliciennes du principe de non-contradiction, et le logicien russe Vasil'ev conçoit une « logique imaginaire » où ce principe n'est pas valable ; c'est l'ancêtre lointain de la paraconsistance.",
            "**1948.** Stanisław Jaśkowski publie, en polonais, « Un calcul propositionnel pour les systèmes déductifs contradictoires » : la première logique paraconsistante formelle, motivée par les discussions où plusieurs interlocuteurs affirment des choses incompatibles (voir le chapitre « Da Costa, Jaśkowski et les autres »).",
            "**1963.** Newton da Costa construit, indépendamment de Jaśkowski, ses calculs $C_n$ (voir le même chapitre), puis son école brésilienne les étudie.",
            "**1966–1975.** Asenjo propose une logique à trois valeurs des « antinomies » ; Anderson et Belnap étudient les implications du premier degré (la logique FDE) ; Routley et Routley en donnent une sémantique.",
            "**1976.** Miró Quesada forge le terme « paraconsistant ». **1979.** Priest publie « The Logic of Paradox » (la logique LP), et défend l'idée de contradictions *vraies* (voir le dernier chapitre).",
          ],
        },
        {
          b: "piege",
          titre: "inconsistant ne veut pas dire « tout est vrai »",
          t: "Une théorie qui contient une contradiction n'affirme pas pour autant tout. Quand tu lis qu'une logique paraconsistante « accepte les contradictions », cela signifie : elle peut les **représenter** sans trivialité. Elle ne dit ni que les contradictions sont souhaitables, ni qu'on peut asserter n'importe quoi. La trivialité, elle, n'est défendue que par de rares auteurs.",
        },
      ],
    },
    {
      id: "cout",
      titre: "Ce que coûte le refus, et les voisins de la paraconsistance",
      blocs: [
        {
          b: "p",
          t: "Si la preuve de Lewis est valide en logique classique, refuser sa conclusion oblige à refuser une de ses étapes. Quatre choix sont possibles, et chacun a ses défenseurs ; les chapitres suivants en détaillent plusieurs.",
        },
        {
          "b": "rem",
          "titre": "Les valeurs V, F, B, N, en avant-première",
          "t": "Les exercices de ce chapitre emploient les valeurs des logiques paraconsistantes, qu'on étudie en détail aux deux chapitres suivants. **V** : vrai seulement ; **F** : faux seulement ; **B** (de *both*) : vrai **et** faux ; **N** (de *neither*) : ni vrai ni faux, valeur de FDE. Dans LP, V et B sont désignées. La négation y échange V et F, et laisse B (et N) en place : $¬B$ est encore B. C'est ce qui permet à $p ∧ ¬p$ d'être désignée sans faire de $q$ une conséquence."
        },
        {
          "b": "rem",
          "titre": "◇ et □ en avant-première",
          "t": "Les exercices de la fin évoquent la traduction de Jaśkowski, qui emploie des opérateurs de la logique modale : **◇A** se lit « il est possible que A » et **□A** « il est nécessaire que A » (voir le chapitre « Le langage modal » de la logique modale). Jaśkowski y traduit « un participant avance A » par ◇A : la discussion devient un ensemble de points de vue possibles."
        },
        {
          b: "cartes",
          items: [
            { titre: "Rejeter le syllogisme disjonctif", t: "Le choix de loin le plus répandu. Dans LP, FDE, les calculs de da Costa et la logique discussive de Jaśkowski, le syllogisme disjonctif n'est plus valide en général : de $p ∨ q$ et $¬p$, on ne tire pas $q$. Dans LP, c'est que $p$ peut être à la fois vraie et fausse ; chez Jaśkowski, que $p ∨ q$ et $¬p$ peuvent être soutenues par deux participants différents." },
            { titre: "Rejeter l'addition", t: "Pour que de $p$ on ne tire pas $p ∨ q$ pour un $q$ sans rapport. Ce choix est celui de logiques « de contenu » (l'implication analytique de Parry, notamment). Il est coûteux : on perd une règle très naturelle." },
            { titre: "Rejeter la transitivité de la conséquence", t: "On accepte chaque pas pris isolément, mais pas leur enchaînement sans contrôle. C'est la voie de logiques à coupure restreinte, comme la logique du noyau (*core logic*) de Tennant. Elle est technique et peu suivie." },
            { titre: "Rejeter l'adjonction", t: "Le geste de Jaśkowski : de $p$ et de $q$ on ne tire pas $p ∧ q$ ; une logique « non adjonctive » ne rassemble pas les prémisses en un seul bloc. Ce refus n'est pas une étape de la preuve de Lewis menée sur les prémisses séparées $p$ et $¬p$ (elle n'emploie que l'addition et le syllogisme disjonctif) : chez Jaśkowski, c'est aussi le syllogisme disjonctif qui tombe. L'adjonction compte surtout pour la version conjonctive de l'explosion et pour l'idée de fond : une contradiction répartie entre plusieurs points de vue n'est pas une contradiction « assertée »." },
          ],
        },
        {
          b: "p",
          t: "Dans chaque cas, il faut vérifier que la logique obtenue reste *utile* : qu'elle conserve assez de raisonnements classiques pour qu'on puisse faire des mathématiques, du droit, de l'informatique. C'est la raison d'être de la quatrième exigence de da Costa.",
        },
        {
          b: "h",
          t: "La réduction à l'absurde",
        },
        {
          b: "p",
          t: "Tout aussi important : la preuve par l'absurde. En logique classique, si l'hypothèse $φ$ conduit à une contradiction, on conclut $¬φ$. Cette règle repose sur le fait qu'une contradiction est inacceptable. Si on tolère les contradictions, il faut se demander ce qui reste de la réduction à l'absurde. Selon la logique choisie, il en reste une version affaiblie : on conclut $¬φ$ seulement si la contradiction obtenue est de la forme $⊥$ (trivialité), ou si les formules en jeu sont « consistantes » (voir, dans le chapitre « Da Costa, Jaśkowski et les autres », les logiques de la consistance formelle).",
        },
        {
          b: "p",
          t: "Dans LP, par exemple, de $p → q$ et $p → ¬q$ on ne peut pas déduire $¬p$ : si $p$ est vraie et $q$ à la fois vraie et fausse, les deux implications sont (désignées) vraies et $¬p$ est fausse. On en trouve des exercices plus bas.",
        },
        {
          b: "h",
          t: "Explosion et non-contradiction",
        },
        {
          b: "p",
          t: "Il faut ne pas confondre le **principe d'explosion** (une règle) avec le **principe de non-contradiction**, que la tradition aristotélicienne énonce de plusieurs façons (ontologique, sémantique, doxastique : voir le chapitre « Le dialethéisme ») et dont la forme logique est la thèse $¬(φ ∧ ¬φ)$. On peut refuser l'explosion et garder la thèse (c'est le cas de LP ; FDE, elle, n'a aucune thèse), refuser les deux (da Costa, premier desideratum), ou même défendre la thèse tout en acceptant des contradictions vraies : pour une phrase dialethéique, $¬(φ ∧ ¬φ)$ est alors vraie *et* fausse (voir le chapitre « Le dialethéisme »).",
        },
        {
          b: "h",
          t: "Le dual : la paracomplétude",
        },
        {
          b: "p",
          t: "La logique classique est faite de deux symétries. Le principe d'explosion dit que les contradictions entraînent tout. Son dual dit que **tout entraîne le tiers exclu** : $ψ ⊢ φ ∨ ¬φ$. Les logiques qui rejettent la première sont **paraconsistantes** ; celles qui rejettent la seconde sont **paracomplètes**. La logique intuitionniste (qui ne démontre pas $p ∨ ¬p$) et la logique trivalente de Kleene K3 (voir le chapitre « Les logiques de Kleene et de Bochvar » de la logique « Logiques multivaluées ») sont paracomplètes. La logique à quatre valeurs de Belnap les rejette toutes les deux ; la logique classique n'en rejette aucune.",
        },
        {
          b: "table-n",
          matrice: "K3",
          f: ["p ∧ ¬p", "p ∨ ¬p"],
          legende: "K3 (valeurs 1, ½, 0 ; seule la valeur 1 est désignée) : $p ∧ ¬p$ n'est jamais désignée, donc elle entraîne tout (explosion valide) ; mais $p ∨ ¬p$ prend la valeur ½ quand $p$ la prend : le tiers exclu n'est pas valide. LP, étudiée au chapitre suivant, a les mêmes tables avec la valeur ½ désignée : elle est le miroir de K3.",
        },
        {
          b: "retenir",
          t: [
            "L'**explosion** : $φ, ¬φ ⊢ ψ$ pour toutes formules. C'est une règle d'inférence, distincte de la thèse $(φ ∧ ¬φ) → ψ$.",
            "Sa preuve classique : élimination de ∧, addition, syllogisme disjonctif. Refuser l'explosion, c'est refuser l'une de ces étapes (le plus souvent le syllogisme disjonctif).",
            "En logique explosive : incohérent ⇔ trivial. Une logique est **paraconsistante** quand cette équivalence tombe : il y a des théories incohérentes non triviales.",
            "Paraconsistance (propriété de la conséquence) et dialethéisme (thèse sur la vérité) sont deux choses distinctes.",
            "Le dual de la paraconsistance est la **paracomplétude** : rejet de $ψ ⊢ φ ∨ ¬φ$.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e01",
      niveau: 1,
      notions: ["ecq"],
      type: "qcm",
      question: "Quelle formule exprime le principe d'explosion (sous forme de règle) ?",
      options: [
        { t: "$φ, ¬φ ⊢ ψ$", juste: true, pourquoi: "De $φ$ et de sa négation, on tire une formule $ψ$ quelconque : c'est exactement *ex contradictione quodlibet*." },
        { t: "$φ ⊢ φ ∨ ¬φ$", pourquoi: "C'est une instance du dual (tout entraîne le tiers exclu), pas de l'explosion." },
        { t: "$φ ∧ ψ ⊢ φ$", pourquoi: "C'est l'élimination de la conjonction, une règle sans rapport avec les contradictions." },
        { t: "$φ → ψ, φ ⊢ ψ$", pourquoi: "C'est le modus ponens, pas l'explosion." },
      ],
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["ecq", "incoherence"],
      type: "statut",
      formule: "p ∧ ¬p",
      explication: "En logique classique, $p ∧ ¬p$ est une contradiction : fausse sous toutes les valuations. C'est la formule type de l'incohérence.",
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["ecq", "regle-these"],
      type: "validite",
      premisses: ["p ∧ ¬p"],
      conclusion: "q",
      explication: "Classiquement, l'argument est valide : aucune valuation ne rend vraie la prémisse. C'est l'explosion sous forme sémantique. Pour voir qu'un contre-exemple n'existe pas, cherche une ligne où $p ∧ ¬p$ est vraie : il n'y en a pas.",
    },
    {
      id: "e04",
      niveau: 1,
      notions: ["ecq"],
      type: "vraifaux",
      affirmation: "Le principe d'explosion affirme que toute contradiction est vraie.",
      juste: false,
      pourquoi: "Il dit tout autre chose : si une contradiction est *admise* (comme prémisse), alors n'importe quelle formule s'en déduit. Il ne dit pas que les contradictions sont vraies (c'est au contraire la logique classique qui les juge fausses).",
    },
    {
      id: "e05",
      niveau: 1,
      notions: ["preuve", "ecq"],
      type: "deduction",
      premisses: ["p", "¬p"],
      conclusion: "q",
      derivees: true,
      solution: [
        ["p", 0, "hyp"],
        ["¬p", 0, "hyp"],
        ["p ∨ q", 0, "ouI", 1],
        ["q", 0, "sd", 3, 2],
      ],
      consigne: "Démontre l'explosion par la voie de Lewis : addition, puis syllogisme disjonctif.",
    },
    {
      id: "e06",
      niveau: 2,
      notions: ["preuve"],
      type: "deduction",
      premisses: ["p ∧ ¬p"],
      conclusion: "q ∨ r",
      derivees: true,
      solution: [
        ["p ∧ ¬p", 0, "hyp"],
        ["p", 0, "etE", 1],
        ["¬p", 0, "etE", 1],
        ["p ∨ (q ∨ r)", 0, "ouI", 2],
        ["q ∨ r", 0, "sd", 4, 3],
      ],
      consigne: "À partir de $p ∧ ¬p$, démontre $q ∨ r$ (l'explosion pour une conclusion qui est elle-même une disjonction).",
    },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "signes"
      ],
      "type": "vraifaux",
      "affirmation": "Écrire $Γ ⊢ φ$ et écrire $Γ ⊨ φ$ revient à dire la même chose : dans les deux cas, c'est la preuve qui est en cause.",
      "juste": false,
      "pourquoi": "$⊢$ parle de dérivabilité (des règles) ; $⊨$ parle de valuations. Dans une logique correcte et complète elles coïncident, mais ce sont deux notions."
    },
    {
      "id": "sg2",
      "niveau": 2,
      "notions": [
        "signes"
      ],
      "type": "qcm",
      "question": "Dans LP, la valeur B désigne…",
      "options": [
        {
          "t": "Une phrase vraie et fausse à la fois (désignée, comme V)",
          "juste": true,
          "pourquoi": "B est la valeur « les deux » (*both*) ; elle est désignée, ce qui permet d'accepter une contradiction sans tout accepter."
        },
        {
          "t": "Une phrase ni vraie ni fausse",
          "pourquoi": "C'est N, valeur de FDE."
        },
        {
          "t": "Une phrase fausse seulement",
          "pourquoi": "C'est F."
        },
        {
          "t": "Une phrase à moitié vraie",
          "pourquoi": "B n'est pas un degré intermédiaire : c'est une valeur de couple (vrai, faux) qui sont tous deux oui."
        }
      ]
    },
    {
      id: "e07",
      niveau: 3,
      notions: ["preuve", "ecq"],
      type: "deduction",
      premisses: ["p", "¬p"],
      conclusion: "q ∧ ¬q",
      derivees: true,
      solution: [
        ["p", 0, "hyp"],
        ["¬p", 0, "hyp"],
        ["p ∨ q", 0, "ouI", 1],
        ["q", 0, "sd", 3, 2],
        ["p ∨ ¬q", 0, "ouI", 1],
        ["¬q", 0, "sd", 5, 2],
        ["q ∧ ¬q", 0, "etI", 4, 6],
      ],
      consigne: "Montre qu'une contradiction en produit une autre : de $p$ et $¬p$, déduis $q ∧ ¬q$.",
    },
    {
      id: "e08",
      niveau: 2,
      notions: ["def-para", "ecq"],
      type: "consequence-n",
      matrice: "LP",
      premisses: ["p ∧ ¬p"],
      conclusion: "q",
      consigne: "Dans LP (valeurs V, B, F ; V et B désignées), l'explosion est-elle valide ? Sinon, donne une valuation qui la réfute.",
    },
    {
      id: "e09",
      niveau: 2,
      notions: ["ecq", "regle-these"],
      type: "consequence-n",
      matrice: "classique",
      premisses: ["p ∧ ¬p"],
      conclusion: "q",
      consigne: "Dans la logique classique, l'explosion est-elle valide ?",
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["couts", "preuve"],
      type: "consequence-n",
      matrice: "LP",
      premisses: ["p ∧ ¬p"],
      conclusion: "p",
      explication: "L'élimination de la conjonction reste valide dans LP : si $p ∧ ¬p$ est désignée, chaque conjoint l'est (le minimum de deux valeurs est désigné seulement si les deux le sont).",
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["couts", "preuve"],
      type: "consequence-n",
      matrice: "LP",
      premisses: ["p"],
      conclusion: "p ∨ q",
      explication: "L'addition est valide dans LP : $p ∨ q$ prend la plus grande des deux valeurs, donc elle est au moins aussi haute que celle de $p$.",
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["couts", "preuve"],
      type: "qcm",
      question: "Dans LP, quelle étape de la preuve de Lewis (élimination de ∧, addition, syllogisme disjonctif) n'est plus valide ?",
      options: [
        { t: "Le syllogisme disjonctif.", juste: true, pourquoi: "Avec $p$ à B et $q$ à F : $p ∨ q$ vaut B, $¬p$ vaut B (deux prémisses désignées), mais $q$ vaut F. C'est l'étape que LP sacrifie." },
        { t: "L'addition.", pourquoi: "L'addition reste valide dans LP : $p ∨ q$ prend au moins la valeur de $p$." },
        { t: "L'élimination de la conjonction.", pourquoi: "Elle reste valide dans LP : un minimum désigné suppose deux valeurs désignées." },
        { t: "Aucune : LP valide chaque étape et rejette pourtant la conclusion.", pourquoi: "Ce serait incohérent : si chaque étape préservait la désignation, la conclusion la préserverait. Une étape au moins est invalide, et c'est le syllogisme disjonctif." },
      ],
    },
    {
      id: "e13",
      niveau: 3,
      notions: ["dual", "def-para"],
      type: "vraifaux",
      affirmation: "Une logique peut être paraconsistante sans être paracomplète, et inversement.",
      juste: true,
      pourquoi: "LP rejette l'explosion mais valide le tiers exclu (paraconsistante seulement) ; K3 valide l'explosion mais rejette le tiers exclu (paracomplète seulement). Les deux propriétés sont indépendantes : FDE les a toutes les deux.",
    },
    {
      id: "e14",
      niveau: 3,
      notions: ["dual"],
      type: "consequence-n",
      matrice: "K3",
      premisses: ["q"],
      conclusion: "p ∨ ¬p",
      consigne: "Dans K3, tout entraîne-t-il le tiers exclu ?",
    },
    {
      id: "e15",
      niveau: 3,
      notions: ["dual"],
      type: "consequence-n",
      matrice: "LP",
      premisses: ["q"],
      conclusion: "p ∨ ¬p",
      consigne: "Dans LP, tout entraîne-t-il le tiers exclu ?",
    },
    {
      id: "e16",
      niveau: 3,
      notions: ["dual"],
      type: "tautologie-n",
      matrice: "K3",
      formule: "p ∨ ¬p",
      consigne: "Le tiers exclu est-il une tautologie de K3 ?",
    },
    {
      id: "e17",
      niveau: 2,
      notions: ["lnc"],
      type: "tautologie-n",
      matrice: "LP",
      formule: "¬(p ∧ ¬p)",
      consigne: "La loi de non-contradiction est-elle valide dans LP ?",
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["regle-these", "lnc"],
      type: "tautologie-n",
      matrice: "LP",
      formule: "(p ∧ ¬p) → q",
      explication: "$(p ∧ ¬p) → q$ vaut ¬(p ∧ ¬p) ∨ q ; or ¬(p ∧ ¬p) est toujours désignée (V ou B) : la thèse est donc valide dans LP, alors que la règle $p ∧ ¬p ⊢ q$ ne l'est pas.",
    },
    {
      id: "e19",
      niveau: 2,
      notions: ["incoherence", "def-para"],
      type: "valeur-n",
      matrice: "LP",
      formule: "p ∧ ¬p",
      valuation: { p: "B" },
      consigne: "Calcule la valeur de $p ∧ ¬p$ dans LP quand $p$ vaut B (à la fois vraie et fausse).",
    },
    {
      id: "e20",
      niveau: 2,
      notions: ["dual", "def-para"],
      type: "table-n",
      matrice: "FDE",
      formules: ["p ∧ ¬p", "p ∨ ¬p"],
      consigne: "Complète la table de $p ∧ ¬p$ et de $p ∨ ¬p$ dans FDE (valeurs V, B, N, F).",
    },
    {
      id: "e21",
      niveau: 2,
      notions: ["def-para"],
      type: "qcm",
      question: "Quelle est la définition minimale d'une logique paraconsistante ?",
      options: [
        { t: "Une logique dont la relation de conséquence n'est pas explosive.", juste: true, pourquoi: "C'est la définition retenue : il existe des $φ$ et $ψ$ tels que $φ, ¬φ ⊬ ψ$." },
        { t: "Une logique où toutes les contradictions sont vraies.", pourquoi: "Cela décrirait le trivialisme ou une thèse dialethéiste forte ; la paraconsistance n'affirme rien de tel." },
        { t: "Une logique sans négation.", pourquoi: "La paraconsistance concerne le comportement de la négation, elle n'en supprime pas le symbole." },
        { t: "Une logique où le tiers exclu est invalide.", pourquoi: "Ce serait la paracomplétude, le dual de la paraconsistance." },
      ],
    },
    {
      id: "e22",
      niveau: 1,
      notions: ["def-para", "incoherence"],
      type: "vraifaux",
      affirmation: "Dans une logique paraconsistante, une théorie incohérente n'est pas nécessairement triviale.",
      juste: true,
      pourquoi: "C'est le cœur de la définition : le principe d'explosion étant refusé, l'équivalence entre incohérence et trivialité tombe.",
    },
    {
      id: "e23",
      niveau: 2,
      notions: ["incoherence"],
      type: "vraifaux",
      affirmation: "En logique classique, une théorie incohérente est triviale.",
      juste: true,
      pourquoi: "Si $Γ$ démontre $φ$ et $¬φ$, l'explosion donne $Γ ⊢ ψ$ pour toute $ψ$. Il n'y a donc, en logique classique, aucune théorie incohérente et non triviale.",
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["reductio", "couts"],
      type: "consequence-n",
      matrice: "LP",
      premisses: ["p → q", "p → ¬q"],
      conclusion: "¬p",
      explication: "Contre-exemple : $p$ vaut V et $q$ vaut B. Alors $p → q$ vaut B, $p → ¬q$ vaut B, mais $¬p$ vaut F. La réduction à l'absurde n'est pas valide dans LP.",
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["reductio", "couts"],
      type: "consequence-n",
      matrice: "LP",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      explication: "Le modus tollens tombe aussi dans LP : avec $p$ à V et $q$ à B, les deux prémisses sont désignées et $¬p$ vaut F. Cela vient de ce que $→$ y est une implication matérielle, voir le chapitre suivant.",
    },
    {
      id: "e26",
      niveau: 2,
      notions: ["histoire"],
      type: "qcm",
      question: "À qui attribue-t-on, au XIIᵉ siècle, la preuve par addition et syllogisme disjonctif ?",
      options: [
        { t: "Guillaume de Soissons", juste: true, pourquoi: "C'est à ce logicien parisien du XIIᵉ siècle que l'historien Clarence Martin (1986) rattache la première formulation connue de l'argument. Lewis et Langford le présentent comme une preuve indépendante en 1932." },
        { t: "Aristote", pourquoi: "Aristote défend le principe de non-contradiction mais ne formule pas cette preuve." },
        { t: "Gottlob Frege", pourquoi: "Frege est du XIXᵉ siècle et son système est explosif, mais ce n'est pas lui qu'on associe à l'argument." },
        { t: "Newton da Costa", pourquoi: "Da Costa est le fondateur des calculs paraconsistants $C_n$ (1963) : il refuse la conclusion de l'argument." },
      ],
    },
    {
      id: "e27",
      niveau: 2,
      notions: ["histoire"],
      type: "vraifaux",
      affirmation: "L'argument de Lewis pour l'explosion a été découvert par Lewis et Langford en 1932.",
      juste: false,
      pourquoi: "Lewis et Langford l'ont présenté en 1932 comme une preuve indépendante, mais d'après l'historiographie (Martin, 1986) il est déjà formulé au XIIᵉ siècle par Guillaume de Soissons, et on le lit au XIVᵉ siècle chez le Pseudo-Scot.",
    },
    {
      id: "e28",
      niveau: 2,
      notions: ["refus-donnees"],
      type: "qcm",
      question: "Quel exemple illustre le mieux le refus de l'explosion en informatique ?",
      options: [
        { t: "Une base de données reçoit de deux sources que le vol arrive à 14 h et à 15 h : elle ne doit pas conclure n'importe quoi.", juste: true, pourquoi: "C'est la situation de Belnap : des données inconsistantes ne doivent pas faire exploser les réponses du système." },
        { t: "Un programme boucle indéfiniment.", pourquoi: "La non-terminaison n'a pas de rapport avec les contradictions." },
        { t: "Un ordinateur calcule 2 + 2 = 4.", pourquoi: "C'est un calcul correct : aucune contradiction n'y figure." },
        { t: "Un fichier est trop volumineux pour la mémoire.", pourquoi: "C'est un problème de ressources, pas de logique." },
      ],
    },
    {
      id: "e29",
      niveau: 3,
      notions: ["refus-donnees", "refus-theories"],
      type: "qcm",
      question: "Pourquoi la compréhension naïve des ensembles (« toute propriété détermine un ensemble ») motive-t-elle le refus de l'explosion ?",
      options: [
        { t: "Elle mène à la contradiction de Russell ; si l'on veut la garder, la logique ne doit pas en tirer tout.", juste: true, pourquoi: "L'ensemble des ensembles qui ne s'appartiennent pas à eux-mêmes appartient à lui-même si et seulement s'il n'y appartient pas. Avec une logique explosive la théorie est triviale ; avec une logique paraconsistante, elle peut rester non triviale." },
        { t: "Elle utilise des ensembles infinis, qui sont inacceptables en logique classique.", pourquoi: "L'infini n'est pas en cause : c'est la compréhension non restreinte qui est contradictoire." },
        { t: "Elle viole le modus ponens.", pourquoi: "Le modus ponens est valide classiquement et n'est pas en cause dans le paradoxe de Russell." },
        { t: "Elle contredit l'axiome du choix.", pourquoi: "Aucun rapport : le paradoxe de Russell est antérieur à l'axiome du choix et s'en passe." },
      ],
    },
    {
      id: "e29b",
      niveau: 2,
      notions: ["refus-theories"],
      type: "vraifaux",
      affirmation: "Le calcul infinitésimal des premiers temps est cité comme exemple de théorie scientifique féconde mais incohérente.",
      juste: true,
      pourquoi: "Les infiniment petits y étaient traités tantôt comme nuls, tantôt comme non nuls (Brown et Priest, 2004). Une logique explosive ne permettrait pas de raisonner utilement dans une telle théorie.",
    },
    {
      "id": "sg3",
      "niveau": 3,
      "notions": [
        "signes"
      ],
      "type": "qcm",
      "question": "La négation de LP, comparée à celle de la logique classique, en diffère par…",
      "options": [
        {
          "t": "Sa table : ¬B = B, alors qu'il n'y a pas de B en logique classique",
          "juste": true,
          "pourquoi": "Sur V et F elle est classique ; la seule nouveauté est que B reste B."
        },
        {
          "t": "Le sens de ¬V, qui n'est plus F",
          "pourquoi": "¬V = F, comme en classique."
        },
        {
          "t": "Le fait qu'elle soit définie par p → ⊥",
          "pourquoi": "C'est la négation intuitionniste."
        },
        {
          "t": "Le fait qu'elle ne s'applique qu'à des phrases vraies",
          "pourquoi": "Elle s'applique à toute formule."
        }
      ]
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["couts"],
      type: "qcm",
      question: "Dans la logique discussive D2 de Jaśkowski (traduite en S5 : une prémisse $A$ y devient ◇A), l'explosion $p, ¬p ⊢ q$ n'est pas valide. Sur les prémisses séparées $p$ et $¬p$, quelle étape de la preuve de Lewis cesse d'être valide ?",
      options: [
        { t: "Le syllogisme disjonctif.", juste: true, pourquoi: "Traduites, les prémisses $p ∨ q$ et $¬p$ deviennent ◇(p ∨ q) et ◇¬p. Dans un modèle à deux mondes où $p$ est vraie en w₁, et où $p$ et $q$ sont fausses en w₂, ces deux formules sont vraies et ◇q est fausse : deux participants différents peuvent les soutenir sans que personne ne soutienne $q$." },
        { t: "L'addition.", pourquoi: "Elle reste valide : ◇p entraîne ◇(p ∨ q)." },
        { t: "L'élimination de la conjonction.", pourquoi: "Elle reste valide (◇(A ∧ B) entraîne ◇A) et, sur des prémisses séparées, la preuve n'en a pas besoin." },
        { t: "L'adjonction.", pourquoi: "D2 la refuse bien, mais elle n'est pas une étape de la preuve menée sur des prémisses séparées : seuls l'addition et le syllogisme disjonctif y interviennent." },
      ],
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["couts", "def-para"],
      type: "vraifaux",
      affirmation: "La logique minimale de Johansson (1937), qui rejette la règle $⊥ ⊢ ψ$, rejette aussi le principe d'explosion $φ, ¬φ ⊢ ψ$.",
      juste: true,
      pourquoi: "En logique minimale, $¬φ$ s'écrit $φ → ⊥$ et $⊥$ est une formule ordinaire : de $φ$ et $φ → ⊥$ on tire $⊥$, mais pas $ψ$. L'explosion y est donc invalide, ce qui en fait, au sens de la définition minimale, une logique paraconsistante. Elle reste pourtant explosive pour les négations ($φ, ¬φ ⊢ ¬ψ$ y est valide pour tout $ψ$) et paracomplète : on ne la range guère parmi les logiques paraconsistantes proprement dites.",
    },
    {
      id: "e32",
      niveau: 3,
      notions: ["lnc"],
      type: "vraifaux",
      affirmation: "Refuser le principe d'explosion oblige à rejeter la loi de non-contradiction $¬(φ ∧ ¬φ)$.",
      juste: false,
      pourquoi: "La logique LP rejette l'explosion mais valide $¬(p ∧ ¬p)$ : les deux principes sont indépendants. Seuls certains systèmes, comme les calculs $C_n$ de da Costa, rejettent aussi la loi de non-contradiction.",
    },
    {
      id: "e33",
      niveau: 2,
      notions: ["incoherence", "def-para"],
      type: "nombre",
      question: "Parmi les neuf valuations de $p$ et $q$ en logique LP (valeurs V, B, F), combien rendent $p ∧ ¬p$ désignée ?",
      reponse: 3,
      pourquoi: "$p ∧ ¬p$ est le minimum de $p$ et de $¬p$ : V ∧ F = F, F ∧ V = F, B ∧ B = B. Elle n'est donc désignée que si $p$ vaut B, et $q$ est libre : 1 × 3 = 3 valuations. C'est ce qui fait qu'une contradiction peut y être désignée sans que tout le soit.",
    },
    {
      id: "e34",
      niveau: 4,
      notions: ["dual", "def-para"],
      type: "qcm",
      question: "Dans laquelle de ces logiques à la fois l'explosion $p ∧ ¬p ⊨ q$ ET le dual $q ⊨ p ∨ ¬p$ sont-ils invalides ?",
      options: [
        { t: "FDE (quatre valeurs de Belnap et Dunn)", juste: true, pourquoi: "Avec $p$ à B et $q$ à F, l'explosion est réfutée ; avec $q$ à V et $p$ à N, le dual l'est aussi. FDE est à la fois paraconsistante et paracomplète." },
        { t: "K3 (Kleene)", pourquoi: "K3 valide l'explosion (la prémisse n'est jamais désignée) mais invalide le dual : paracomplète seulement." },
        { t: "LP (Priest)", pourquoi: "LP invalide l'explosion mais valide le dual (le tiers exclu est toujours désigné) : paraconsistante seulement." },
        { t: "La logique classique", pourquoi: "Elle valide les deux." },
      ],
    },
  ],
};
