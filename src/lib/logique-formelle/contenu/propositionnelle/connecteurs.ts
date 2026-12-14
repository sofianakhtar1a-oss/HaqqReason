import type { Chapitre } from "../types";

export const connecteurs: Chapitre = {
  id: "connecteurs",
  titre: "Les connecteurs, un par un",
  resume: "Négation, conjonction, disjonction, implication, biconditionnel, ou exclusif, Sheffer et Peirce : sens, tables et pièges.",
  notions: [
    { id: "vfonct", nom: "Connecteur vérifonctionnel, arité" },
    { id: "non", nom: "Négation ¬ : lectures, portée, contraires et contradictoires" },
    { id: "et", nom: "Conjonction ∧" },
    { id: "mais", nom: "« Mais », « bien que », « sans que » : des conjonctions" },
    { id: "ou", nom: "Disjonction inclusive ∨" },
    { id: "ou-excl", nom: "Ou inclusif et ou exclusif (⊕)" },
    { id: "imp", nom: "Implication matérielle →" },
    { id: "conditions", nom: "« Si », « seulement si », « pourvu que », condition nécessaire et suffisante" },
    { id: "sauf-si", nom: "« Sauf si », « à moins que », « sinon »" },
    { id: "paradoxes", nom: "Paradoxes de l'implication matérielle" },
    { id: "causalite", nom: "Implication et causalité" },
    { id: "reciproque", nom: "Réciproque, contraposée, inverse, négation d'une implication" },
    { id: "eq", nom: "Biconditionnel ↔" },
    { id: "eq-meta", nom: "↔ contre ≡ (connecteur contre relation)" },
    { id: "xor", nom: "Ou exclusif ⊕" },
    { id: "nand", nom: "Barre de Sheffer ↑ (non-et)" },
    { id: "nor", nom: "Flèche de Peirce ↓ (non-ou)" },
    { id: "ni-ni", nom: "« Ni… ni… » et « pas les deux »" },
    { id: "constantes", nom: "Constantes ⊤ et ⊥" },
    { id: "non-vf", nom: "Expressions non vérifonctionnelles" },
    { id: "signes-imp", nom: "Les signes →, ⊃ : une même implication, deux écritures" },
    { id: "signes-eq", nom: "Les signes ↔, ⇔, ≡, = qui se ressemblent" },
    { id: "signes-ou", nom: "Les signes ⊕, ⊻ et le « ou bien » du français" },
    { id: "ecritures", nom: "Autres écritures de ¬, ∧, ∨ (~, &, ·, +)" },
    { id: "sheffer-barre", nom: "La barre « | » : Sheffer, programmation, arithmétique" },
    { id: "constantes-notations", nom: "⊤ ⊥ contre 1 0 et V F" },
    { id: "syntaxe", nom: "Un connecteur fabrique des phrases (arité) et se définit par sa table" },
    { id: "circuit", nom: "L'image des interrupteurs en série et en parallèle" },
    { id: "ou-langue", nom: "Le « ou » de la langue : contrat, menace, maximum d'information" },
    { id: "refuter", nom: "Réfuter une conjonction, prouver une disjonction" },
    { id: "nier-pratique", nom: "Bien nier : forme négative, contraire, relation, fausseté quelconque" },
    { id: "justif-table", nom: "Justifier la table de l'implication (réfutation, élimination, ordre F < V)" },
    { id: "cas-impl", nom: "Exemple, contre-exemple, hors-sujet" },
    { id: "impl-libre", nom: "Implication d'une valeur fixée contre énoncé universel" },
    { id: "donc", nom: "« Si… alors » contre « donc » : proposition contre raisonnement" },
    { id: "nier-cond", nom: "Nier un « si… alors » : les fausses négations" },
    { id: "seul-connecteur", nom: "Aucun connecteur usuel ne suffit seul ; le prix d'un connecteur unique" },
  ],
  sections: [
    {
      id: "nature",
      titre: "Qu'est-ce qu'un connecteur ?",
      blocs: [
        {
          b: "p",
          t: "Un **connecteur** est d'abord un moyen de **fabriquer** : à partir d'une ou de plusieurs phrases, il en construit une nouvelle. Cet aspect syntaxique vient avant l'aspect sémantique : la table de vérité, qui dit comment la valeur de la phrase fabriquée dépend de celles des phrases de départ, ne vient qu'ensuite. Le nombre de phrases dont il a besoin est son **arité** : un pour $¬$ (connecteur *unaire*, ou *monadique*), deux pour les autres (*binaires*, ou *dyadiques*), zéro pour les constantes $⊤$ et $⊥$ (*nullaires*).",
        },
        {
          b: "def",
          titre: "connecteur vérifonctionnel",
          t: [
            "Un connecteur est **vérifonctionnel** (ou *extensionnel*) quand la valeur de vérité de la phrase composée est entièrement déterminée par les valeurs de vérité des phrases qu'il relie. Il est alors décrit par une **table de vérité** : pour chaque façon d'attribuer V ou F aux composantes, la valeur du tout.",
            "Tous les connecteurs de ce chapitre le sont : c'est ce qui rend possible un calcul des formules. On verra à la fin que beaucoup de mots du français, eux, ne le sont pas.",
          ],
        },
        {
          b: "ex",
          titre: "lire une table comme la table d'une fonction",
          t: "En mathématiques, la fonction « carré » associe à chaque nombre son carré : on lui donne 3, elle rend 9 ; les entrées possibles forment son domaine, les sorties son image. Un connecteur binaire fait de même avec des valeurs de vérité : on lui donne un couple, (V, V), (V, F), (F, V) ou (F, F), il rend V ou F. Son domaine n'a que quatre éléments, si bien qu'on peut écrire toute la fonction en quatre lignes : c'est sa table. Lis-la ligne par ligne : les premières colonnes décrivent un cas (une façon de donner V ou F aux lettres), la dernière dit ce que vaut la formule dans ce cas. Le chapitre « Tables de vérité et valuations » apprend à dresser la table d'une formule entière.",
        },
        {
          b: "rem",
          titre: "pourquoi la table, et non le mot",
          t: "Dire que $∧$ « se lit **et** » ne le définit pas : on expliquerait le symbole par le mot qu'il est censé traduire, et ce mot a ses propres usages, flottants (la suite le montre). La définition réelle est la table : pour chaque façon d'attribuer V ou F aux composantes, elle impose la valeur du tout, sans passer par le sens d'aucun mot français. Les mots de la langue ne servent plus qu'à *lire* le symbole ; leur écart avec lui (« mais », « ou » exclusif, « si » causal) est étudié dans la suite.",
        },
        {
          b: "p",
          t: "Avec deux composantes, il y a quatre cas ; chaque cas peut recevoir V ou F ; on peut donc imaginer 2⁴ = 16 connecteurs binaires. Le langage en retient sept, plus $¬$ et les deux constantes. Pourquoi sept, et non deux ou seize ? C'est un compromis : chaque connecteur ajouté raccourcit certaines formules, mais charge la mémoire et allonge les règles. Les langues ont fait le même tri : elles n'ont un mot simple que pour quelques combinaisons utiles (« et », « ou », « si », « ni… ni »). Les seize fonctions, et le fait que ces connecteurs suffisent à toutes les exprimer, seront étudiés dans le chapitre sur les fonctions de vérité. Voici d'abord chacun d'eux, avec sa fiche : glyphe, noms, lectures, table, expressions françaises, puis ses pièges.",
        },
        {
          b: "retenir",
          t: [
            "Un connecteur fabrique une phrase à partir d'une ou de plusieurs phrases ; son arité est leur nombre.",
            "Vérifonctionnel : la valeur du tout ne dépend que des valeurs des parties ; la table de vérité le définit, le mot français ne sert qu'à le lire.",
            "Une table se lit ligne par ligne : un cas, puis la valeur de la formule dans ce cas.",
          ],
        },
      ],
    },
    {
      id: "non-et-ou",
      titre: "Négation, conjonction, disjonction",
      blocs: [
        {
          b: "connecteur",
          op: "¬",
          nom: "négation",
          lectures: ["non p", "il n'est pas vrai que p", "il est faux que p"],
          f: "¬p",
          expressions: [
            "« Il ne pleut pas » : $¬p$ (avec $p$ = « il pleut »).",
            "« Il est faux que Zayd soit médecin » : $¬p$.",
            "« Il n'est pas vrai que Marie vienne et que Paul vienne » : $¬(p ∧ q)$ ; la négation porte sur tout ce qui suit.",
          ],
          note: "Seul connecteur unaire : il renverse la valeur de vérité. $¬¬p$ a la même valeur que $p$ (loi de la double négation).",
        },
        {
          b: "p",
          t: "La négation est le connecteur le plus simple, et celui où l'on se trompe le plus souvent sur **ce qu'on nie**. Nier une phrase, c'est dire qu'elle est fausse, rien de plus. « Paul n'est pas grand » est la négation de « Paul est grand » ; elle ne dit pas que Paul est petit.",
        },
        {
          b: "def",
          titre: "contradictoires et contraires",
          t: [
            "Deux phrases sont **contradictoires** quand l'une est vraie exactement lorsque l'autre est fausse : $p$ et $¬p$. Elles ne peuvent être ni vraies ensemble ni fausses ensemble.",
            "Elles sont **contraires** quand elles ne peuvent pas être vraies ensemble, mais peuvent être fausses ensemble : « Paul est grand » et « Paul est petit » (il peut être de taille moyenne). La négation formalise la contradiction, jamais la contrariété.",
          ],
        },
        {
          b: "piege",
          titre: "malheureux n'est pas « non heureux »",
          t: "« Marie est malheureuse » se formalise par une lettre propre, pas par $¬p$ avec $p$ = « Marie est heureuse » : on peut n'être ni heureux ni malheureux. Un préfixe négatif (in-, dé-, mal-) exprime souvent un contraire, pas une contradiction. De même, nier « Tous les invités sont venus » n'est pas dire que personne n'est venu : les quantificateurs viendront avec la logique des prédicats.",
        },
        {
          b: "piege",
          titre: "la portée de la négation",
          t: "$¬(p ∧ q)$ et $¬p ∧ ¬q$ ne disent pas la même chose. La première est vraie si l'un des deux au moins est faux ; la seconde exige que les deux le soient. Écrire en français « il n'est pas vrai que… » ou « il ne faut pas que… » suppose de décider jusqu'où va la négation, et la langue ne le dit pas toujours. Les lois de De Morgan, vues plus loin, les relient proprement ; un exemple avec les nombres (« n'est pas divisible par 6 ») se trouve au chapitre « Tables de vérité et valuations », section « Lire une table ».",
        },
        {
          b: "connecteur",
          op: "∧",
          nom: "conjonction",
          lectures: ["p et q", "p ainsi que q", "à la fois p et q"],
          f: "p ∧ q",
          expressions: [
            "« Il pleut et il fait froid. »",
            "« Il pleut mais il fait chaud », « quoique », « pourtant », « cependant », « alors que ».",
            "« Bien que Karim soit fatigué, il court » : $p ∧ q$.",
            "« Karim sort sans manteau » : $p ∧ ¬q$ (« sans » = et pas).",
            "« Non seulement $p$, mais encore $q$ » : $p ∧ q$.",
          ],
          note: "Vraie seulement quand les deux composantes sont vraies. Les conjoints jouent le même rôle : $p ∧ q$ et $q ∧ p$ ont la même table.",
        },
        {
          b: "piege",
          titre: "« mais » est un $∧$",
          t: [
            "En français, « mais » ajoute à « et » une idée d'opposition ou de surprise : « Elle est riche mais honnête » suggère que la richesse rend l'honnêteté inattendue. Pour la logique, seule compte la condition de vérité : la phrase est vraie exactement si elle est riche **et** honnête. La nuance de contraste n'est pas perdue pour autant : elle fait partie de ce qu'on *suggère*, pas de ce qu'on *affirme*. Frege parlait de « coloration » (*Färbung*), et Grice d'implicature conventionnelle.",
            "Même chose pour « bien que », « quoique », « pourtant », « cependant » : on les formalise tous par $∧$ en perdant la coloration, et cette perte est voulue.",
          ],
        },
        {
          b: "piege",
          titre: "le « et » du récit n'est pas commutatif, le $∧$ l'est",
          t: "« Elle s'est mariée et a eu un enfant » n'est pas la même chose que « Elle a eu un enfant et s'est mariée » : le français entend l'ordre des événements, parfois une cause. Mais $p ∧ q$ et $q ∧ p$ ont toujours la même valeur. En formalisant par $∧$, on garde seulement que les deux faits ont eu lieu ; l'ordre se perd, ou se code autrement (avec des lettres distinctes ou des temps, dans une logique temporelle).",
        },
        {
          b: "histoire",
          titre: "le « et » du récit : un sens du mot, ou un effet de la conversation ?",
          t: "Les linguistes ont étudié cette asymétrie du « et » (R. Lakoff, 1971 ; S. Schmerling, 1975). Dans la ligne de Grice, on y voit plutôt un effet de la conversation qu'un sens du mot : « et » garde son sens logique, et l'ordre des événements est une implicature (voir le chapitre « Traduire le français en formules »).",
        },
        {
          b: "piege",
          titre: "« verte et rouge » : un « et » qui répartit ou qui réunit",
          t: [
            "« Cette chemise est verte et rouge » peut être vraie sans que la chemise soit entièrement verte ni entièrement rouge : le « et » porte ici sur des **parties** (un col vert, des manches rouges). Formaliser par $p ∧ q$, avec $p$ = « la chemise est verte » et $q$ = « la chemise est rouge », donnerait « entièrement verte et entièrement rouge », donc une phrase contradictoire. Deux remèdes : des lettres plus fines (« le col est vert », « les manches sont rouges »), ou admettre que la phrase n'a pas la forme qui convient à la logique propositionnelle.",
            "Le même mot sert aussi à **réunir des collections** : « le groupe est formé des garçons et des filles », ou « la réunion de *A* et de *B* est l'ensemble des éléments de *A* et de ceux de *B* ». Ce « et » d'addition (R. Cori parle de « et » d'adjonction) ne relie pas deux phrases, alors que « *x* est dans la réunion si et seulement si *x* est dans *A* ou dans *B* », c'est-à-dire dans au moins l'un des deux, emploie bien un connecteur. Pour le « et » qui relie deux noms dans une relation (« Marie et Paul se sont rencontrés »), voir le chapitre « Le langage des propositions ».",
            "Reste le « et » d'**énumération** : « 1 et 3 sont les solutions de (*x* − 1)(*x* − 3) = 0 » ne se réduit pas à « 1 est solution » ET « 3 est solution ». L'article « les » ajoute que la liste est complète, si bien que la phrase dit trois choses : 1 est solution, 3 est solution, et toute solution vaut 1 ou 3. Le « et » de la phrase cache donc, dans sa dernière partie, un « ou ».",
          ],
        },
        {
          b: "connecteur",
          op: "∨",
          nom: "disjonction inclusive",
          lectures: ["p ou q", "p ou q ou les deux", "au moins l'un de p, q"],
          f: "p ∨ q",
          expressions: [
            "« Les étudiants ou les enseignants peuvent entrer. »",
            "« Le candidat a une licence ou trois ans d'expérience. »",
            "« Il pleut ou il neige » (peut-être les deux).",
            "« Soit $p$, soit $q$ » et « ou bien $p$, ou bien $q$ » : souvent exclusifs, voir $⊕$ (le ou exclusif, présenté plus bas dans ce chapitre).",
          ],
          note: "Fausse seulement quand les deux composantes sont fausses. Le symbole vient du latin *vel*, le « ou » inclusif, par opposition à *aut*, plus souvent exclusif.",
        },
        {
          b: "p",
          t: "Le « ou » du français est ambigu. Il est **inclusif** quand la phrase reste vraie si les deux membres le sont : « Pour ce poste, il faut parler anglais ou allemand » est satisfait par quelqu'un qui parle les deux. Il est **exclusif** quand l'un exclut l'autre : « Le menu propose fromage ou dessert » signifie souvent l'un des deux, pas les deux. Un test simple : imagine les deux membres vrais ; si la phrase reste vraie, le « ou » est inclusif ; si on la jugerait fausse, il est exclusif.",
        },
        {
          b: "rem",
          t: "Quand les deux membres ne peuvent pas être vrais ensemble, la question ne se pose pas : « Il est né en 1990 ou en 1991 » se formalise indifféremment par $∨$ ou par $⊕$, puisque la ligne où les deux sont vrais n'existe pas dans le monde. Par défaut, dans cet espace, **ou** se traduit par $∨$ ; on choisit $⊕$ quand l'exclusion est explicitement voulue.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le contrat : un « ou » inclusif", t: "« Les heures effectuées les week-ends ou les jours fériés sont payées une fois et demie. » Si le jour de l'an tombe un samedi, le salarié a droit à la majoration : le « ou » est inclusif (week-end, férié, ou les deux). Un employeur qui le lirait comme exclusif refuserait de payer ce samedi, ce qui trahirait l'intention du texte. Le contexte et l'intention décident." },
            { titre: "« Fromage ou dessert ? – Oui. »", t: "La réponse « oui » est logiquement correcte, puisqu'elle rend vraie la disjonction inclusive ; pourtant elle ne répond pas, parce que la question sous-entendait un choix. Cet écart entre le sens logique de « ou » et son emploi dans la conversation est étudié dans la section « Ce que « ou » et « mais » suggèrent sans le dire » du chapitre « Traduire le français en formules »." },
            { titre: "Le « ou » de menace", t: "« Répare ta voiture, ou tu seras en panne » veut dire « si tu ne la répares pas, tu seras en panne » : $¬p → q$, formule équivalente à $p ∨ q$. Ce n'est pas un ou exclusif : on peut réparer sa voiture et tomber en panne pour une autre cause. C'est une lecture conditionnelle de $∨$, le même « sinon » que traite le chapitre « Traduire le français en formules »." },
          ],
        },
        {
          b: "ex",
          titre: "un circuit pour comprendre",
          t: "Donne un interrupteur à chaque lettre : fermé = vrai, ouvert = faux. Deux interrupteurs montés **en série** (l'un derrière l'autre) ne laissent passer le courant que si les deux sont fermés : c'est $p ∧ q$. Montés **en parallèle** (sur deux branches), ils le laissent passer dès que l'un au moins est fermé, donc aussi quand les deux le sont : c'est $p ∨ q$, et le caractère inclusif se voit à l'œil. Un inverseur (fermé quand sa commande est ouverte) réalise $¬p$. Tout circuit de ce genre calcule une formule ; les portes logiques et leur histoire sont dans le chapitre « Fonctions de vérité, connecteurs et circuits ».",
        },
        {
          b: "histoire",
          titre: "copulatives et disjonctives chez Port-Royal",
          t: [
            "Dans *La Logique ou l'Art de penser* (Arnauld et Nicole, 1662), la conjonction s'appelle proposition **copulative** (avec « et », « ni ») : elle est vraie quand toutes ses parties le sont (« la foi et la bonne vie sont nécessaires au salut »), fausse dès qu'une seule ne l'est pas (« la bonne vie et les richesses sont nécessaires au salut »). Sa contradictoire consiste à nier la conjonction tout entière.",
            "La **disjonctive** (« ou ») est plus exigeante que notre $∨$ : elle est vraie quand ses branches s'opposent sans milieu (« une action faite avec jugement est bonne ou mauvaise »), c'est-à-dire quand l'une est vraie et l'autre fausse : un ou exclusif **et** exhaustif. Quand l'opposition ne vaut qu'ordinairement (« les hommes ne se remuent que par l'intérêt ou par la crainte »), elle n'est que « moralement » vraie. Le $∨$ inclusif est donc un choix de la logique moderne, non l'héritage tel quel de la tradition.",
          ],
        },
        {
          b: "piege",
          titre: "une disjonction vraie peut sembler fausse",
          t: [
            "« 2 ≤ 3 » est vraie : c'est la disjonction « 2 < 3 ou 2 = 3 », dont le premier membre est vrai. Beaucoup d'élèves la jugent pourtant fausse : puisque « 2 < 3 » dit davantage, pourquoi dire moins ? Ils appliquent à la logique la maxime de quantité de Grice (donne toute l'information dont tu disposes), qui régit la conversation. En mathématiques, une phrase moins précise n'est pas pour autant fausse : il n'y a pas de proposition « plus vraie » qu'une autre.",
            "Le même réflexe fait trouver étranges « Paris est en France ou à Lyon », ou « *x* est pair ou multiple de 4 » pour *x* = 8, et fait croire que, si l'on sait « $p$ et $q$ », « $p$ ou $q$ » est faux. Or $p ⊨ p ∨ q$ et $p ∧ q ⊨ p ∨ q$ : on peut toujours ajouter une alternative, et un « et » vrai rend toujours le « ou » vrai. Ainsi « si (*x* − 1)(*x* − 3) = 0, alors *x* = 1 ou *x* = 2 ou *x* = 3 » est vraie ; elle est seulement moins précise qu'elle pourrait l'être. Se sentir mal à l'aise devant un énoncé ne le rend pas faux : la fausseté se juge sur les conditions de vérité.",
          ],
        },
        {
          b: "piege",
          titre: "réfuter une conjonction, prouver une disjonction",
          t: "Pour réfuter « $p$ et $q$ », il suffit qu'**une seule** des deux composantes soit fausse : inutile de chercher un cas où les deux le sont. « Pour tout nombre *x* supérieur à 1, *x* > 0 et *x* < 5 » est fausse : *x* = 7 la réfute, car la première composante est vraie et la seconde fausse. Symétriquement, pour établir « $p$ ou $q$ », il suffit d'établir **un** de ses membres.",
        },
        {
          b: "ex",
          titre: "compter les cartes « vertes ou petites »",
          t: "Dans un jeu de 20 cartes, 8 sont vertes, 6 sont petites et 3 sont à la fois vertes et petites. Combien de cartes sont vertes ou petites ? Le « ou » est inclusif : on compte celles qui ont au moins l'une des deux propriétés, et les 3 cartes qui ont les deux ne doivent être comptées qu'une fois : 8 + 6 − 3 = 11. Les cartes ni vertes ni petites sont donc 20 − 11 = 9.",
        },
        {
          b: "rem",
          titre: "les connecteurs et les ensembles",
          t: "Associe à chaque phrase l'ensemble des cas (ou des objets) qui la rendent vraie. Alors $∧$ correspond à l'**intersection** ∩, les cas communs aux deux ; $∨$ à la **réunion** ∪, les cas de l'une, de l'autre ou des deux, ce qui montre encore que $∨$ est inclusif ; $¬$ au **complémentaire**, les cas qui restent. Et une implication vraie dans **tous** les cas correspond à l'**inclusion** ⊆ : « tout multiple de 4 est pair » dit que l'ensemble des multiples de 4 est inclus dans celui des nombres pairs. C'est ce dictionnaire qui fait des diagrammes de Venn un outil de logique ; il est développé au chapitre « Tables de vérité et valuations » (l'ensemble Mod(φ) des valuations qui rendent une formule vraie) et, pour les objets, au chapitre « Structures et vérité » de la logique des prédicats (section « Prédicats et ensembles : le dictionnaire »).",
        },
        {
          b: "retenir",
          t: [
            "$¬$ contredit ; elle ne dit pas le contraire.",
            "$∧$ : vrai seulement si les deux sont vrais ; « mais », « bien que », « sans » se traduisent par $∧$ (avec une négation pour « sans »).",
            "$∨$ : faux seulement si les deux sont faux ; l'exclusion est un autre connecteur.",
          ],
        },
      ],
    },
    {
      id: "nier",
      titre: "Bien nier : négation, contraire et forme négative",
      blocs: [
        {
          b: "p",
          t: "La portée de $¬$ dans une phrase française (« il n'est pas vrai que… ») est étudiée dans le chapitre « Traduire le français en formules ». Ici, on regarde la négation elle-même : comment la fabriquer correctement, et ce qu'elle n'est pas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Pas de mot « non » devant la phrase", t: "« Et » et « ou » s'insèrent entre deux phrases. En français, on nie une phrase en modifiant le verbe (« ne… pas »), en changeant un mot (« impair » pour « pas pair ») ou en écrivant « il est faux que » ; aucun mot posé devant la phrase entière ne joue le rôle de $¬$. Les stoïciens, en grec, exigeaient au contraire, pour nier une proposition, qu'on place la particule négative en tête de toute la phrase (« non : il fait jour ») : elle jouait le rôle de notre $¬$. L'arabe dispose aussi d'un tel opérateur, d'après les travaux de V. Durand-Guerrier et I. Ben Kilani (2004). Le français mathématique place volontiers « non » devant un adjectif (« une fonction non continue », « un réel non nul »), jamais devant une proposition. D'où la difficulté de repérer une négation : le $¬$ du logicien se lit « il est faux que »." },
            { titre: "La négation n'est pas une fausseté quelconque", t: "La table de $¬$ dit que $¬p$ est fausse quand $p$ est vraie, mais $¬p$ est une phrase précise, construite à partir de $p$. La négation de « 6 > 5 » est « 6 ≤ 5 » (ou « il est faux que 6 > 5 »), et non « 2 × 3 = 7 », même si les deux sont fausses : deux phrases fausses ne sont pas la négation l'une de l'autre. On fabrique la négation par la forme, non en cherchant une phrase qui ait la bonne valeur." },
            { titre: "Forme négative et négation", t: "La grammaire demande parfois « la forme négative », pas la négation. De « je mange toujours des fruits », la négation est « je ne mange pas toujours de fruits » (il m'arrive de ne pas en manger) ; « je ne mange jamais de fruits » est une forme négative scolaire (toujours devient jamais), mais c'est le **contraire**, plus fort. Même mécanisme que pour « tous » et « aucun » (voir le piège sur « malheureux » plus haut) : le contraire est le plus grand écart possible, la contradictoire est le minimum nécessaire pour nier." },
            { titre: "Nier une relation", t: "Quand la phrase est une relation écrite avec un signe, on nie en barrant le signe ou en prenant le signe associé : la négation de *a* = *b* est *a* ≠ *b*, celle de *a* ∈ *A* est *a* ∉ *A*, celle de *a* < *b* est *a* ≥ *b* (et non *a* > *b*, qui oublie le cas d'égalité), celle de *a* ≤ *b* est *a* > *b*. Pour deux réels, exactement l'un des trois cas <, =, > a lieu, ce qui justifie ces règles. Plusieurs écritures peuvent dire la même négation (« 2 n'est pas pair » et « 2 est impair »), mais pas toujours : « *x* n'est pas pair » n'entraîne « *x* est impair » que si *x* est un entier." },
            { titre: "Ni l'un ni l'autre", t: "« *f* n'est pas croissante » ne veut pas dire « *f* est décroissante » : la fonction *x* ↦ *x*² sur l'intervalle [−1 ; 1] décroît puis croît, elle n'est ni croissante ni décroissante. De même, en convention française où 0 est à la fois positif et négatif, « *x* n'est pas positif » (donc *x* < 0) diffère de « *x* est négatif » (*x* ≤ 0) pour *x* = 0. On ne confond pas contraire et négation." },
          ],
        },
        {
          b: "ex",
          titre: "« indémontable » et « pas indémontable »",
          t: "« Ce meuble est démontable » : $p$. « Ce meuble est indémontable » : le préfixe exprime ici l'absence stricte, donc $¬p$ convient. « Ce meuble n'est pas indémontable » : $¬¬p$, c'est-à-dire $p$ (le meuble est démontable) ; une double négation se lit comme deux négations successives. Cela ne marche que s'il n'y a pas d'entre-deux : « malheureux » n'est pas « non heureux », et « pas malheureux » n'entraîne pas « heureux ».",
        },
        {
          b: "retenir",
          t: [
            "On nie une phrase en la modifiant précisément, non en cherchant une phrase fausse ou une phrase « opposée ».",
            "Contraire et négation diffèrent : « toujours » a pour contraire « jamais » et pour négation « pas toujours ».",
            "La négation de *a* < *b* est *a* ≥ *b* ; celle de « croissante » n'est pas « décroissante ».",
          ],
        },
      ],
    },
    {
      id: "implication",
      titre: "L'implication matérielle et ses pièges",
      blocs: [
        {
          b: "connecteur",
          op: "→",
          nom: "implication (conditionnel matériel)",
          lectures: ["si p, alors q", "p implique q", "p seulement si q", "q si p"],
          f: "p → q",
          expressions: [
            "« Si tu travailles, tu réussiras. »",
            "« Tu réussiras pourvu que tu travailles », « à condition que », « dès lors que », « du moment que » : $p → q$ avec $p$ = « tu travailles ».",
            "« Je réussirai seulement si je travaille » : $r → t$ (réussir $→$ travailler).",
            "« Pour que $q$, il suffit que $p$ » : $p → q$ ; « pour que $q$, il faut que $p$ » : $q → p$.",
          ],
          note: "Fausse dans un seul cas : antécédent vrai et conséquent faux. $p$ est l'**antécédent**, $q$ le **conséquent**. Ni commutative ni associative.",
        },
        {
          b: "p",
          t: "L'implication est de loin le connecteur le plus délicat. Sa table se justifie par un raisonnement en trois temps, que présente notamment la philosophe Dorothy Edgington (article « Conditionals » de la *Stanford Encyclopedia of Philosophy*) avec des figures dessinées. Prends l'énoncé universel « tout nombre divisible par 4 est pair ». Il est vrai ; pourtant, il contient, pour chaque nombre, une phrase de la forme « si n est divisible par 4, alors n est pair ». Regarde trois nombres :",
        },
        {
          b: "cartes",
          items: [
            { titre: "n = 8", t: "Divisible par 4 : vrai. Pair : vrai. L'instance est vraie : V $→$ V est vrai." },
            { titre: "n = 6", t: "Divisible par 4 : faux. Pair : vrai. L'instance doit rester vraie : F $→$ V est vrai." },
            { titre: "n = 3", t: "Divisible par 4 : faux. Pair : faux. L'instance doit rester vraie : F $→$ F est vrai." },
          ],
        },
        {
          b: "p",
          t: "Comme l'énoncé général est vrai, chacune de ses instances doit l'être, quel que soit le cas où l'on tombe. La seule ligne que l'énoncé interdit est celle d'un nombre divisible par 4 et impair (V $→$ F). L'implication matérielle est précisément le connecteur qui n'est faux que dans ce cas : $p → q$ a la même table que $¬(p ∧ ¬q)$, et que $¬p ∨ q$. Ces deux écritures sont deux lectures de la même table : $¬p ∨ q$ énumère les cas où l'implication est vraie (« $p$ est faux, ou $q$ est vrai, ou les deux »), tandis que $¬(p ∧ ¬q)$ désigne l'unique cas où elle est fausse.",
        },
        {
          b: "ex",
          titre: "la promesse",
          t: "« Si tu réussis ton examen, je t'offre un vélo. » Quand ai-je menti ? Seulement si tu as réussi et que je ne t'ai pas offert de vélo. Si tu as échoué, ma promesse n'est pas violée, que je t'offre un vélo ou non : elle est vraie, au sens de « non démentie ».",
        },
        {
          b: "h",
          t: "Sept autres façons de se convaincre de la table",
        },
        {
          b: "cartes",
          items: [
            { titre: "La réfutation", t: "Comment convaincre quelqu'un que « si $p$, alors $q$ » est fausse ? D'une seule manière : exhiber un cas où $p$ est vrai et $q$ faux. Si l'on n'y parvient pas (parce que $p$ est faux, ou parce que $q$ est vrai), on n'a aucune réfutation et l'on tient l'énoncé pour vrai. L'implication n'est fausse que dans un cas, parce qu'un seul cas la contredit." },
            { titre: "L'élimination", t: "Les deux lignes où $p$ est vrai sont imposées (V, V donne vrai ; V, F donne faux). Pour les deux lignes où $p$ est faux, il y a quatre choix. Mettre faux sur les deux redonne $∧$ ; mettre vrai sur (F, V) et faux sur (F, F) redonne simplement $q$ ; mettre faux sur (F, V) et vrai sur (F, F) redonne $↔$ ; il reste vrai sur les deux : la table de $→$. C'est un argument par élimination : il montre que $→$ est le seul connecteur nouveau, non qu'il traduit bien le « si »." },
            { titre: "L'ordre F < V", t: "Range les valeurs : F < V. Alors $p → q$ est vraie exactement quand la valeur de $p$ est inférieure ou égale à celle de $q$ : $q$ n'est pas plus faux que $p$. On voit aussitôt pourquoi F → $q$ et $p$ → V sont toujours vraies (F est le plus petit, V le plus grand) et pourquoi V → F est la seule ligne fausse." },
            { titre: "Le dessin", t: "Un carré a un bord rouge ou bleu et un intérieur gris ou blanc ; l'énoncé est « si le bord est rouge, alors l'intérieur est gris ». Un seul dessin le viole : bord rouge, intérieur blanc. Si le bord est bleu, l'énoncé ne dit rien : il n'est démenti ni par l'intérieur gris, ni par le blanc. Bord rouge et intérieur gris : il est vérifié. Avec $p$ = « bord rouge » et $q$ = « intérieur gris », les quatre dessins redonnent la table. Le même dessin montre le piège de la réciproque : bord bleu et intérieur gris violent « si l'intérieur est gris, alors le bord est rouge »." },
            { titre: "Le crime", t: "Un crime a été commis à Lyon par une seule personne. « Si Paul est l'auteur, Paul était à Lyon au moment du crime » est sûrement vraie. Avec $p$ = « Paul est l'auteur » et $q$ = « Paul était à Lyon » : si $p$ est vrai, $q$ l'est forcément ; si $p$ est faux, on ne sait rien de $q$ (Paul peut être à Lyon ou ailleurs). La phrase reste vraie dans ces deux cas ; elle ne serait fausse que si Paul était l'auteur sans avoir été à Lyon. Seule la table de $→$ la rend vraie sur (V, V), (F, V), (F, F) et fausse sur (V, F)." },
            { titre: "L'urne", t: "Une urne contient des balles toutes de la même couleur, que tu ignores. Tu sais que « si la balle A est rouge, la balle B est rouge » est vraie, sans savoir de quelle couleur sont les balles. Si elles sont vertes, les deux composantes sont fausses et l'implication est vraie : c'est la ligne (F, F). Un conditionnel peut donc être vrai sans que ses composantes le soient, et sans qu'on connaisse leurs valeurs : il exprime un lien, non l'assertion de chacune." },
            { titre: "La disjonction", t: "En mathématiques, pour démontrer « $r$ ou $q$ », on suppose $r$ faux et l'on démontre $q$ : établir « si non $r$, alors $q$ » revient à établir « $r$ ou $q$ ». Pour que cette méthode soit juste, « si $p$, alors $q$ » (avec $p$ = non $r$) doit avoir la même table que $¬p ∨ q$, « non $p$, ou $q$ » : vraie dès que $p$ est faux, et dès que $q$ est vrai. C'est exactement la table de $→$." },
          ],
        },
        {
          b: "histoire",
          titre: "des mégariques aux logiciens modernes",
          t: [
            "La discussion est ancienne. Philon de Mégare (fin du IVᵉ siècle avant notre ère) soutient que le conditionnel n'est faux que lorsque l'antécédent est vrai et le conséquent faux : c'est exactement l'implication matérielle. Son maître Diodore Cronos exige davantage, que l'antécédent ne puisse *jamais* être vrai sans le conséquent. Le débat était tel, rapporte-t-on, que « même les corbeaux sur les toits croassent à propos des conditionnels vrais » (Callimaque, cité par Sextus Empiricus).",
            "L'exemple de Diodore éclaire la querelle : « s'il fait jour, je discute » est vrai à certains moments (il fait jour et je discute, ou il fait nuit) et faux à d'autres (il fait jour et je me tais). Philon juge le conditionnel à un instant donné, entre deux propositions fixées : c'est notre $→$. Diodore le juge comme nous jugerions « à tout instant, s'il fait jour, je discute », une implication **universellement quantifiée** sur le temps, vraie ou fausse une fois pour toutes. Selon l'analyse de Z. Mesnil, les deux ne parlent donc pas du même objet, et seule la logique des prédicats sait les distinguer (voir la tâche du labyrinthe au chapitre « Raisonnements mathématiques » de la logique des prédicats, section « Le « pour tout » caché de l'implication »).",
            "Frege et Russell au XIXᵉ-XXᵉ siècle reprennent la version de Philon, qui suffit aux mathématiques.",
          ],
        },
        {
          b: "histoire",
          titre: "Frege : un signe qui n'est pas toujours un « si… alors »",
          t: "Dès l'*Idéographie* (1879), Frege précise que son signe du conditionnel exprime seulement qu'on ne peut pas avoir l'antécédent vrai et le conséquent faux ; il n'en fait pas l'équivalent du « si… alors » de la langue, qui suggère un lien. Il remarque que la langue ne dit naturellement « si… alors » que lorsqu'une partie du contenu est indéterminée (« si un nombre est divisible par 4, il est pair », avec un nombre quelconque), ce qui donne à l'ensemble un caractère de généralité. Entre deux propositions entièrement déterminées, comme « 2 + 2 = 4 » et « 2² = 4 », « si 2 + 2 = 4, alors 2² = 4 » sonne faux, bien qu'elle soit vraie pour son signe. L'écart entre la table et le « si » ordinaire est donc connu depuis l'origine.",
        },
        {
          b: "histoire",
          titre: "à Port-Royal, une conditionnelle est vraie si la conséquence est bonne",
          t: "Pour Arnauld et Nicole (*La Logique ou l'Art de penser*, 1662), une proposition conditionnelle est vraie quand on voit que le conséquent *suit* de l'antécédent, même si les deux parties sont fausses : « si la volonté de la créature peut empêcher que la volonté absolue de Dieu s'accomplisse, Dieu n'est pas tout-puissant » est vraie, disent-ils, alors que ses deux parties sont fausses à leurs yeux. Ce critère est celui d'un lien de **conséquence** entre les deux parties, non celui de la table de $→$, qui rend vraie toute implication dont l'antécédent est faux, lien ou non.",
        },
        {
          b: "h",
          t: "Les « paradoxes » de l'implication matérielle",
        },
        {
          b: "p",
          t: "Deux conséquences de la table semblent étranges, mais n'ont rien de contradictoire. Ce sont des faits de calcul, pas des erreurs.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le faux implique tout", t: "Si $p$ est faux, $p → q$ est vrai, quel que soit $q$. En particulier $⊥ → q$ est vrai pour toute $q$ : on l'appelle *ex falso quodlibet*." },
            { titre: "Le vrai est impliqué par tout", t: "Si $q$ est vrai, $p → q$ est vrai, quel que soit $p$. En particulier $p → ⊤$ est vrai pour toute $p$." },
            { titre: "Deux formules toujours vraies", t: "$p → (q → p)$ est vraie quelles que soient $p$ et $q$ ; et $(p → q) ∨ (q → p)$ aussi (preuve ci-dessous) : parmi deux phrases quelconques, l'une implique l'autre au sens matériel." },
          ],
        },
        {
          b: "ex",
          t: [
            "« Si Paris est en Italie, alors la Lune est en fromage » est vraie : l'antécédent est faux. « Si Paris est en Italie, alors Paris est en Europe » aussi : l'antécédent est faux, le conséquent vrai. « S'il pleut, alors 2 + 2 = 4 » est vraie : le conséquent est vrai, quelle que soit la météo.",
            "Aucune de ces phrases ne **dit** quoi que ce soit d'utile : elles sont vraies sans que l'antécédent soit pertinent pour le conséquent.",
          ],
        },
        {
          b: "ex",
          titre: "« Si tu as raison, je suis le pape »",
          t: "La langue courante emploie déjà des implications à antécédent faux, et c'est précisément pour cela qu'elle les emploie. « Si tu as raison, alors je suis le pape » est vraie parce que l'antécédent est faux, et on la prononce pour dire « tu as tort ». De même « je le ferai quand les poules auront des dents » : l'antécédent est impossible, la phrase est vraie que je fasse la chose ou non, et on l'emploie pour refuser. La ligne F → $q$ n'est donc pas une bizarrerie de logiciens.",
        },
        {
          b: "rem",
          titre: "une ligne qui ne va pas de soi, même pour des spécialistes",
          t: "Si la ligne « antécédent faux » te gêne, tu n'es pas seul. J. et M. Rogalski (2004) ont interrogé, à Lille en 1999 et en 2001, des étudiants qui entraient en préparation au concours de professeur de mathématiques, sur des implications à prémisse fausse. Environ un sur cinq répondait comme la table (« vraie, puisque l'hypothèse est fausse ») ; un autre cinquième la jugeait absurde ou dénuée de sens ; et environ quatre sur dix la déclaraient fausse, « puisque l'hypothèse est fausse ». À l'inverse, dans une autre étude (thèse de V. Deloustal-Jorrand, 2004), seize étudiants de quatrième année sur dix-sept, qui avaient travaillé la table en séance, ont bien jugé des implications comme « 3 pair ⇒ 4 pair » : la ligne F → $q$ s'apprend.",
        },
        {
          b: "thm",
          nom: "De deux implications opposées, l'une est toujours vraie",
          t: "Pour toutes formules $φ$ et $ψ$ : $⊨ (φ → ψ) ∨ (ψ → φ)$.",
          preuve: "Prends une valuation. Si $φ$ est fausse, $φ → ψ$ est vraie. Si $φ$ est vraie, deux cas : $ψ$ vraie, et $φ → ψ$ est vraie ; $ψ$ fausse, et $ψ → φ$ est vraie, car son antécédent est faux. Dans tous les cas l'une des deux implications est vraie, donc la disjonction l'est. (Le chapitre « La méthode des arbres » en donne une preuve par arbre.)",
        },
        {
          b: "ex",
          titre: "le rhume de Pierre et la tour Eiffel",
          t: "Appliqué à deux phrases sans rapport, « Pierre attrape un rhume » et « la tour Eiffel est vendue aux Japonais », ce théorème affirme que l'une au moins des deux phrases « si Pierre attrape un rhume, la tour Eiffel sera vendue » et « si la tour Eiffel est vendue, Pierre attrapera un rhume » est vraie, ce que l'intuition refuse. Les remèdes sont ceux des « paradoxes » : l'implication stricte *□(φ → ψ)* de C. I. Lewis, les conditionnels de la logique conditionnelle (chapitre « Indicatifs et contrefactuels ») ou les logiques de la pertinence (chapitre « Les paradoxes de l'implication »).",
        },
        {
          b: "piege",
          titre: "implication matérielle et « si » du français",
          t: "Le « si » de la conversation exprime en général un lien entre les deux faits, que le connecteur $→$ ne contient pas. Grice explique l'écart par la pragmatique : on n'asserte pas « si $p$, $q$ » quand on sait déjà que $p$ est faux ou que $q$ est vrai, car ce serait moins informatif que de le dire. D'autres logiciens (Stalnaker, Lewis, Adams, Edgington) proposent une autre analyse du « si » ordinaire. Pour les mathématiques et pour tout ce cours, $→$ est le conditionnel matériel, et c'est un choix assumé.",
        },
        {
          b: "piege",
          titre: "$→$ n'est pas la causalité",
          t: [
            "« Si le thermomètre indique 40 °C, il fait chaud » exprime un signe, non une cause : le thermomètre ne cause pas la chaleur. À l'inverse, « Si le feu est mal éteint, la forêt brûlera » traduit bien une cause. La logique ne regarde que la table : $p → q$ est vraie ou fausse selon les valeurs de $p$ et de $q$, sans aucun égard pour un lien de cause, de temps ou de sens entre elles.",
            "Il ne faut pas non plus confondre $→$ avec « donc » (qui marque qu'on tire une conclusion d'un raisonnement) ni avec la conséquence logique $⊨$ (une relation entre formules, dans le métalangage) : $p → q$ est une formule, qui peut être vraie ou fausse, et qu'on peut nier. La différence est détaillée dans la section « « Si… alors » contre « donc » » ci-dessous.",
          ],
        },
        {
          b: "ex",
          titre: "des implications vraies qu'on n'énonce pas",
          t: "« Si 2 est pair, alors trois points non alignés déterminent un cercle » est vraie, puisque le conséquent est vrai ; aucun lien ne relie pourtant le nombre 2 et les cercles, et aucun mathématicien ne l'écrirait. De même, « si 2 + 2 = 4, alors √2 est irrationnel » donne l'impression d'un lien inexistant, alors que « si 2 + 2 = 4, alors 2 + 3 = 5 » passe mieux : on y voit une dépendance concevable (ajouter 1 de chaque côté). Le « si » du français suppose une dépendance que le connecteur $→$ ne contient pas ; en mathématiques, on n'énonce une implication que lorsqu'on voit un lien, par exemple une démonstration du conséquent à partir de l'antécédent. L'usage mathématique est donc un sous-ensemble de l'usage logique : ils ne se contredisent pas. Les programmes français de seconde (2009) demandent d'ailleurs de distinguer implication mathématique et causalité.",
        },
        {
          b: "piege",
          titre: "« seulement si » n'inverse pas la cause",
          t: "« Si tu bois de l'époxy, tu le regretteras » se traduit $p → q$, avec $p$ = « tu bois de l'époxy » et $q$ = « tu le regretteras ». On peut la reformuler « tu bois de l'époxy seulement si tu le regretteras », qui paraît absurde, comme si le regret provoquait la boisson. Il n'en est rien : « seulement si » exprime une condition **nécessaire** logique (si $p$, alors $q$), non un ordre causal. Le sens de la cause (boire, puis regretter) est une information supplémentaire que $→$ ne transmet pas. Réflexe : ramène la phrase à ses conditions de vérité (que faut-il pour la rendre fausse ? $p$ vrai et $q$ faux).",
        },
        {
          b: "piege",
          titre: "antécédent, hypothèse, condition : des mots trompeurs",
          t: "Pour $p$ dans $p → q$, on dit antécédent, prémisse, hypothèse ou condition. « Hypothèse » fait croire que $p$ est posé comme vrai, alors qu'affirmer $p → q$ ne dit rien de la vérité de $p$. « Condition » est ambigu : $p$ est une condition suffisante et $q$ une condition nécessaire, et la vie courante dit souvent « à condition que » pour une condition nécessaire et suffisante (« j'irai me promener à condition qu'il ne pleuve pas »).",
        },
        {
          b: "rem",
          titre: "conditionnel ou implication ?",
          t: [
            "Beaucoup d'auteurs (Quine, dans *Méthodes de logique*) réservent le mot **conditionnel** à la formule « si $φ$ alors $ψ$ », objet du langage, et le mot **implication** à la relation entre deux formules selon laquelle ce conditionnel est valide ($φ ⊨ ψ$). Ici, on dit « implication » pour le connecteur $→$ et « conséquence » pour la relation $⊨$ (chapitre « Conséquence et équivalence »). Devant un livre qui distingue les deux, lis « conditionnel » là où nous disons « implication matérielle ».",
            "La grammaire va dans le sens de Quine. En français, « implique » et « entraîne » relient des noms (« la pluie entraîne des retards »), non des phrases : « il pleut implique la route est mouillée » n'est pas correct, il faut dire « le fait qu'il pleuve implique que la route soit mouillée ». Le verbe « implique » demande donc des noms de phrases : il parle des phrases, depuis le métalangage. Ainsi « $p ∧ q$ implique $p$ » n'affirme pas seulement que la formule $(p ∧ q) → p$ est vraie ; il affirme qu'elle l'est quelles que soient les valeurs de $p$ et de $q$, ce qui est la conséquence $p ∧ q ⊨ p$.",
          ],
        },
        {
          b: "piege",
          titre: "$→$ et ⊃ : une même flèche, deux écritures",
          t: [
            "Dans les *Principia Mathematica* de Whitehead et Russell, chez Peano, chez Hilbert et Ackermann et dans bien des manuels de langue anglaise (Quine, Copi…), l'implication matérielle s'écrit avec un « fer à cheval » : *p ⊃ q* se lit comme $p → q$. C'est le même connecteur, avec la même table.",
            "Le piège vient de la théorie des ensembles, où ⊃ est l'inclusion renversée : « A ⊃ B » veut dire que B est une partie de A, c'est-à-dire « si x est dans B, alors x est dans A ». Lire cette inclusion comme « si A, alors B » inverse le sens de la flèche. Dans un livre de logique le signe sépare des formules ; dans un livre d'ensembles, des ensembles : regarde ce qui l'entoure.",
            "Les signes ⇒, ⊨ et ⊢, qui ressemblent aussi à une implication sans en être le connecteur, sont comparés au chapitre « Conséquence et équivalence »."
          ]
        },
        {
          b: "piege",
          titre: "les conditionnels contrefactuels",
          t: "« Si César avait eu une mitrailleuse, il aurait conquis la Gaule plus vite » a un antécédent faux, donc serait vrai au sens matériel — mais « Si César avait eu une mitrailleuse, il aurait perdu la guerre » le serait tout autant. Le français distingue ces deux phrases : l'implication matérielle ne le peut pas. Les logiques conditionnelles étudient ce « si » contrefactuel.",
        },
        {
          b: "retenir",
          t: [
            "$p → q$ n'est fausse que lorsque $p$ est vrai et $q$ faux ; elle équivaut à $¬p ∨ q$.",
            "Le faux implique tout ; le vrai est impliqué par tout.",
            "Pas de lien de cause, de temps ou de sens requis entre antécédent et conséquent.",
          ],
        },
      ],
    },
    {
      id: "cas-impl",
      titre: "Tester une implication : exemples, contre-exemples, hors-sujet",
      blocs: [
        {
          b: "def",
          titre: "exemple, contre-exemple, hors-sujet",
          t: [
            "Pour tester « si $p$ alors $q$ » sur un cas (une valuation, une valeur de *n*…), on classe le cas selon les valeurs de $p$ et de $q$ :",
            "un **exemple** : $p$ et $q$ sont vrais ;",
            "un **contre-exemple** : $p$ est vrai et $q$ faux ;",
            "un **hors-sujet** : $p$ est faux ; le cas ne peut ni confirmer ni infirmer l'implication.",
          ],
        },
        {
          b: "p",
          t: "Ce classement regroupe les lignes de la table de $→$, sans la remplacer : (V, V) donne un exemple, (V, F) un contre-exemple, (F, V) et (F, F) un hors-sujet. Quand le « cas » parcourt tout un univers (tous les entiers, par exemple), l'énoncé général « si $p$ alors $q$ » est **faux** dès qu'il a un contre-exemple, et **vrai** dès qu'il n'en a aucun, même s'il n'a que des hors-sujet. Seul le contre-exemple décide : ni l'abondance des exemples, ni leur absence, ni la présence de hors-sujet ne comptent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Presque rien que des exemples, et pourtant fausse", t: "« Si *n* est premier, alors *n* est impair » : presque tous les cas sont des exemples (3, 5, 7…), mais *n* = 2 est un contre-exemple. L'énoncé est faux." },
            { titre: "Aucun exemple, et pourtant fausse", t: "« Si *n* est multiple de 4, alors *n* est impair » : aucun entier n'a les deux propriétés, donc aucun exemple ; mais *n* = 4 a la première sans la seconde, c'est un contre-exemple. L'énoncé est faux : l'absence d'exemples n'est pas un critère." },
            { titre: "Que des hors-sujet, et vraie", t: "« Si *n* est à la fois pair et impair, alors *n* = 17 » : aucun entier n'a la prémisse, tous les cas sont des hors-sujet, il n'y a aucun contre-exemple. L'énoncé est vrai, « à vide ». Pour la même raison, « si *n* est pair et impair, alors *n* ≠ 17 » est vrai aussi : $p → q$ et $p → ¬q$ sont toutes deux vraies quand $p$ n'est jamais vrai." },
          ],
        },
        {
          b: "piege",
          titre: "trois erreurs d'élève",
          t: [
            "**Un exemple ne prouve pas.** « Si *n* est pair, alors *n* est multiple de 4 » : avec *n* = 4, tout est vrai, mais l'énoncé général est faux (contre-exemple *n* = 6). Ne conclus pas du cas V, V que l'implication est vraie pour tout *n*.",
            "**Un hors-sujet ne réfute pas.** « Si *n* est multiple de 4, alors *n* est multiple de 8 » : avec *n* = 3, la prémisse est fausse, l'implication est vraie pour ce cas (hors-sujet). Seul *n* = 4 (prémisse vraie, conclusion fausse) la réfute.",
            "**Ne regarder que la conclusion.** « Si *n* est multiple de 6, alors *n* est pair » : on ne peut pas répondre « faux pour *n* = 5, puisque 5 n'est pas pair ». Pour *n* = 5, la prémisse est fausse : c'est un hors-sujet. Un contre-exemple doit avoir la prémisse vraie.",
          ],
        },
        {
          b: "h",
          t: "Une valeur fixée, ou tous les nombres ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un entier fixé", t: "Fixons un entier *n* et posons $p$ = « *n* est impair », $q$ = « *n* est premier ». Pour *n* = 3, $p$ et $q$ sont vraies : $p → q$ est vraie. Pour *n* = 15, $p$ est vraie et $q$ fausse (15 = 3 × 5) : $p → q$ est fausse. Pour *n* = 4, $p$ est fausse : $p → q$ est vraie, bien que 4 ne soit pas premier. Ici *n* est une valeur donnée, et la formule est une simple implication dont la valeur dépend de *n*. Ne la lis pas comme « tout entier impair est premier », énoncé universel faux que réfute le contre-exemple 15 (et qui ne réfute pas l'implication pour *n* = 3)." },
            { titre: "La quantification sous-entendue", t: "Avec *n* libre, « *n* est pair ⇒ *n* est divisible par 4 » est vraie pour *n* = 4 (V → V), vraie pour *n* = 3 (F → F), fausse pour *n* = 2 (V → F). Le mathématicien la lit pourtant « pour tout entier *n*, si *n* est pair alors *n* est divisible par 4 » et la juge fausse : le « pour tout » est sous-entendu. Deux « si… alors » se cachent donc derrière la même flèche : l'implication entre propositions closes (le connecteur $→$ de ce chapitre) et l'implication universellement quantifiée, que seule la logique des prédicats sait écrire (chapitre « Au-delà des propositions » de la logique des prédicats). En mathématiques, « si *n* est pair alors *n*² est pair » signifie presque toujours la seconde." },
            { titre: "Une paire minimale", t: "« *n* est premier et *n* est impair » est vraie pour *n* = 3, fausse pour *n* = 2 : elle parle d'un nombre *n*. « *n* est premier ⇒ *n* est impair » se lit « tout nombre premier est impair » et se déclare fausse (contre-exemple 2) : elle parle de tous les entiers. Un seul connecteur a changé ($∧$, puis $→$), et pourtant *n* est lu comme une valeur à tester dans le premier énoncé, comme une variable parcourant tous les nombres dans le second." },
            { titre: "Une disjonction déguisée", t: "« *n* est divisible par 5, ou *n* n'est pas divisible par 4 » équivaut à « si *n* est divisible par 4, alors *n* est divisible par 5 » ($¬p ∨ q$ et $p → q$ ont la même table). Pour *n* = 4, les deux membres de la disjonction sont faux : l'énoncé est faux. Pour *n* = 20 ($p$ et $q$ vrais) et pour *n* = 3 ($p$ faux), il est vrai." },
          ],
        },
        {
          b: "ex",
          titre: "de l'équation à la phrase",
          t: "Résoudre *x*² = 2 dans les réels revient à dire : pour tout réel *x*, *x*² = 2 si et seulement si *x* = √2 ou *x* = −√2. Le sens direct (si *x*² = 2, alors *x* = √2 ou *x* = −√2) est la propriété d'intégrité des réels : on factorise *x*² − 2. Sa réciproque, « si *x* = √2 ou *x* = −√2, alors *x*² = 2 », a un « ou » dans l'antécédent ; elle équivaut à la conjonction « si *x* = √2, alors *x*² = 2, et si *x* = −√2, alors *x*² = 2 », en vertu de $(p ∨ q) → r ≡ (p → r) ∧ (q → r)$. En langage courant : « √2 et −√2 ont tous deux pour carré 2 ». Chaque étape se vérifie séparément.",
        },
        {
          b: "retenir",
          t: [
            "Cas d'une implication : exemple (V, V), contre-exemple (V, F), hors-sujet (prémisse fausse).",
            "Seul un contre-exemple réfute ; un exemple ne prouve pas ; un hors-sujet ne réfute pas.",
            "Avec une variable libre, il faut savoir si l'on teste une valeur ou si l'on affirme un énoncé pour tous.",
          ],
        },
      ],
    },
    {
      id: "donc",
      titre: "« Si… alors » contre « donc »",
      blocs: [
        {
          b: "p",
          t: "Un piège de l'enseignement des mathématiques est de lire « si $p$ alors $q$ » et « $p$, donc $q$ » comme deux façons de dire la même chose. Ce sont des objets de nature différente, et la flèche mal employée les confond.",
        },
        {
          b: "def",
          titre: "« $p$, donc $q$ »",
          t: [
            "Rappel (chapitre « Raisonner, argumenter, valider », section « La validité ») : « $p$, donc $q$ » affirme trois choses, $p$, $q$ et le passage de l'un à l'autre ; c'est un **raisonnement**, correct ou incorrect, jamais vrai ou faux.",
            "« Si $p$ alors $q$ », elle, n'affirme ni $p$ ni $q$ : c'est une proposition (dès que $p$ et $q$ en sont), vraie ou fausse, qui exclut seulement le cas $p$ vrai et $q$ faux. « *n* = 4, donc *n* est pair » affirme que *n* vaut 4 et que *n* est pair ; « si *n* = 4, alors *n* est pair » ne dit rien de la valeur de *n*. De même, « si ABC est isocèle en A, alors ses angles en B et C sont égaux » est vraie sans que ABC soit isocèle, tandis que « ABC est isocèle en A, donc ses angles en B et C sont égaux » affirme les deux faits.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Pas de valeur de vérité", t: "« Si *n* ∈ ℕ alors *n* ≥ 0 » est une proposition vraie. « *n* ∈ ℕ, donc *n* ≥ 0 » est un raisonnement : on dit qu'il est correct. « *n* est impair, donc *n* est premier » est un raisonnement incorrect (9 est impair sans être premier). Remarque : « *n* ∈ ℕ » seul est une proposition (vraie ou fausse selon *n*, de négation « *n* ∉ ℕ ») ; le « donc » n'en fabrique pas une nouvelle." },
            { titre: "Pas de négation", t: "Toute proposition a une négation. Celle de « si *n* ∈ ℕ alors *n* ≥ 0 » est « *n* ∈ ℕ et *n* < 0 ». Que serait celle de « *n* ∈ ℕ, donc *n* ≥ 0 » ? Nie-t-on la prémisse, la conclusion, le lien ? Proposer « il existe *n* ∈ ℕ tel que *n* < 0 » ne convient pas : c'est la négation de « pour tout *n* ∈ ℕ, *n* ≥ 0 », autre énoncé ; en la niant à son tour, on ne retrouve pas « *n* ∈ ℕ, donc *n* ≥ 0 » : l'épreuve de la double négation ($¬¬p ≡ p$) échoue." },
            { titre: "Pas de « pour tout » implicite", t: "Dans « *n* est impair donc *n* est premier », rien n'engage *n* : il est libre, comme dans « *n* est impair et *n* est premier ». Le « donc » ne sous-entend aucun « pour tout » ; c'est le « si… alors » à variable libre qui le fait (voir plus haut)." },
          ],
        },
        {
          b: "piege",
          titre: "affirmer un conditionnel n'affirme pas son antécédent",
          t: "Croire que dire « si $p$ alors $q$ » affirme $p$ est une erreur : « si ce triangle est équilatéral, alors il est isocèle » n'affirme pas qu'il l'est. L'idée vient de l'usage scolaire, où l'on vérifie les hypothèses d'un théorème avant de conclure. Seul le **modus ponens** (de $p$ et de $p → q$, on tire $q$ ; voir le chapitre « Arguments valides et sophismes formels ») permet d'affirmer $q$. Quand $p$ est faux, $p → q$ reste vraie mais ne dit rien de $q$, qui peut être vrai ou faux. Beaucoup d'étudiants écrivent « $p ⇒ q$ » et lisent « donc $q$ » : ils ajoutent en silence que $p$ est vrai.",
        },
        {
          b: "piege",
          titre: "« faux implique faux » n'est pas un cheminement",
          t: "On justifie parfois « faux implique faux est vrai » par « on part du faux, on arrive au faux, le chemin est cohérent ». C'est mélanger l'implication, proposition qu'on évalue ligne par ligne, et la déduction, cheminement qu'on suit. De même, la maxime « le faux implique n'importe quoi » est exacte mais trompeuse : elle laisse croire que le faux *produit* n'importe quoi, alors qu'elle dit seulement que les lignes (F, V) et (F, F) sont vraies, sans qu'aucune déduction s'ensuive (voir *ex falso quodlibet* plus haut). Ce que dit $p → q$, c'est qu'on n'a pas à la fois $p$ vrai et $q$ faux. En particulier, d'une prémisse **seulement fausse**, on ne déduit pas n'importe quoi : « Paris est en Italie, donc 2 + 2 = 5 » n'est pas valide, puisqu'on peut concevoir un cas où Paris serait en Italie sans que 2 + 2 fasse 5. Ce qui permet de tout déduire, c'est une prémisse **contradictoire** (ou l'absurde $⊥$), vraie dans aucun cas : c'est la règle d'élimination de $⊥$ du chapitre « La déduction naturelle ».",
        },
        {
          b: "piege",
          titre: "la flèche dans les manuels et dans les copies",
          t: [
            "Les mathématiciens écrivent $p ⇒ q$ pour l'implication, et l'usage a détourné ce signe : il est devenu un « donc » écrit entre deux lignes de calcul (« *x*² = 4 ⇒ *x* = 2 », fausse comme implication, puisque *x* = −2 la réfute, mais qu'on lit « on en déduit »). Dans des textes scolaires français des années 1960, la flèche désigne souvent une déduction plutôt que le connecteur. On rencontre aussi, dans des copies, la flèche écrite à la place d'un « et » ou d'un « donc » pour passer d'une étape à la suivante : aucun de ces emplois n'est une implication.",
            "En mathématiques, « A ⇒ B ⇒ C » abrège souvent « *A* entraîne *B*, qui entraîne *C* », c'est-à-dire $(p → q) ∧ (q → r)$, d'où l'on tire $p → r$ ; ce n'est pas la formule $p → q → r$ (voir le piège « $p → q → r$ n'est pas une chaîne de raisonnement » du chapitre « Le langage des propositions »). Écris les deux implications, ou enchaîne par « donc ».",
          ],
        },
        {
          b: "retenir",
          t: [
            "« Si $p$ alors $q$ » : une proposition, qui n'affirme ni $p$ ni $q$ ; elle exclut seulement ($p$ vrai, $q$ faux).",
            "« $p$, donc $q$ » : un raisonnement, qui affirme $p$, affirme $q$ et les relie ; correct ou incorrect, ni vrai ni faux.",
            "La flèche ⇒ des manuels est tantôt un connecteur, tantôt un « donc », tantôt un signe du métalangage : lis le contexte.",
          ],
        },
      ],
    },
    {
      id: "converses",
      titre: "Réciproque, contraposée, inverse",
      blocs: [
        {
          b: "def",
          titre: "les trois implications associées",
          t: [
            "À partir de $p → q$, on forme trois autres implications :",
            "la **réciproque** $q → p$ (on échange antécédent et conséquent) ;",
            "la **contraposée** $¬q → ¬p$ (on échange *et* on nie) ;",
            "l'**inverse** $¬p → ¬q$ (on nie sans échanger).",
          ],
        },
        {
          b: "table",
          f: ["p → q", "q → p", "¬q → ¬p", "¬p → ¬q"],
          colonnes: "finales",
          legende: "Une implication, sa réciproque, sa contraposée et son inverse. Les colonnes 1 et 3 sont identiques ; les colonnes 2 et 4 aussi ; les deux couples diffèrent aux lignes 2 et 3.",
        },
        {
          b: "def",
          titre: "le signe $≡$ (équivalence logique)",
          t: [
            "Dans l'encadré qui suit, on écrit $≡$. Ce signe se lit « est logiquement équivalent à » : $φ ≡ ψ$ dit que les formules $φ$ et $ψ$ ont **la même table de vérité**, c'est-à-dire la même valeur sous toute valuation. Ainsi $p → q ≡ ¬q → ¬p$ est vrai, et $p → q ≡ q → p$ est faux. Son contraire s'écrit $≢$.",
            "Ce n'est pas un connecteur : il ne figure jamais à l'intérieur d'une formule, il parle de deux formules depuis le métalangage. La différence avec le biconditionnel $↔$ est expliquée dans la section « Biconditionnel et ou exclusif », et la définition précise au chapitre « Conséquence et équivalence »."
          ]
        },
        {
          b: "thm",
          nom: "Contraposée et réciproque",
          t: "Une implication est équivalente à sa contraposée. Elle n'est pas équivalente à sa réciproque, ni à son inverse ; la réciproque et l'inverse sont équivalentes entre elles.",
          preuve: "Lecture de la table : $p → q$ et $¬q → ¬p$ ont la colonne VFVV ; $q → p$ et $¬p → ¬q$ ont la colonne VVFV. Ces deux colonnes diffèrent aux lignes 2 et 3.",
        },
        {
          b: "ex",
          t: [
            "« Si un nombre est divisible par 4, il est pair » est vraie. Sa contraposée, « s'il est impair, il n'est pas divisible par 4 », l'est aussi. Mais sa réciproque, « s'il est pair, il est divisible par 4 », est fausse (6 est pair), et l'inverse, « s'il n'est pas divisible par 4, il est impair », l'est tout autant.",
          ],
        },
        {
          b: "rem",
          titre: "ce qu'une implication vraie permet de conclure",
          t: "Rappel : si « s'il a plu cette nuit, la pelouse est mouillée » est vraie, apprendre qu'il a plu donne la pelouse mouillée (**modus ponens**), et la trouver sèche donne qu'il n'a pas plu (**modus tollens**, la contraposée au travail) ; dans les deux autres cas, on ne conclut rien (voir la remarque « ce qu'une implication vraie autorise » du chapitre « Arguments valides et sophismes formels », qui traite aussi l'équivalence). Le modus tollens n'a rien d'un raffinement savant : selon des travaux de psychologie cités par la didacticienne Viviane Durand-Guerrier, des enfants l'emploient dès huit ans.",
        },
        {
          b: "piege",
          titre: "affirmer le conséquent, nier l'antécédent",
          t: "Confondre l'implication et sa réciproque est la plus répandue des fautes de raisonnement : « S'il pleut, la rue est mouillée ; la rue est mouillée ; donc il pleut » (le camion-citerne est passé). Confondre avec l'inverse en est une autre : « S'il pleut, la rue est mouillée ; il ne pleut pas ; donc la rue n'est pas mouillée ». Ces deux fautes ont des noms et sont étudiées dans le chapitre sur les arguments.",
        },
        {
          b: "p",
          t: "Il y a enfin la **négation** d'une implication, qui n'est pas une implication : $¬(p → q)$ équivaut à $p ∧ ¬q$ (« $p$ et pas $q$ »), comme on le voit en lisant la table : l'implication n'est fausse que sur la ligne V, F. Nier « Si tu réussis, tu auras un vélo » revient à dire « Tu as réussi et tu n'as pas eu de vélo ».",
        },
        {
          b: "piege",
          titre: "nier un « si… alors » : les fausses négations",
          t: "Trois erreurs reviennent : écrire $p → ¬q$, $¬p → q$ ou $q → ¬p$ pour la négation de $p → q$. Aucune n'est équivalente à $¬(p → q)$ : $p → ¬q$ et $q → ¬p$ (équivalentes entre elles, par contraposition) sont vraies quand $p$ est faux ; $¬p → q$ (équivalente à $p ∨ q$) est vraie quand $p$ et $q$ sont tous deux vrais ; or $¬(p → q)$ est fausse dans ces deux situations. La bonne réponse est $p ∧ ¬q$. Pour s'en souvenir : on réfute « si $p$ alors $q$ » en exhibant un contre-exemple, un cas où $p$ est vrai et $q$ faux. La langue le sait : on nie un conditionnel en niant le lien (« il n'est pas vrai que, si vous mangez du fruit défendu, vous mourrez ») ou par concession (« quoique vous mangiez du fruit défendu, vous ne mourrez pas »), c'est-à-dire $p ∧ ¬q$.",
        },
        {
          b: "ex",
          titre: "le majordome, le jardinier et Paul",
          t: [
            "« Si ce n'est pas le majordome, c'est le jardinier » s'écrit $¬p → q$, avec $p$ = « le majordome a fait le coup » et $q$ = « le jardinier a fait le coup ». Sa négation est $¬(¬p → q) ≡ ¬(p ∨ q) ≡ ¬p ∧ ¬q$ : ni l'un ni l'autre n'est coupable. C'est bien plus fort que ce qu'on entend d'ordinaire (« même si ce n'est pas le majordome, le jardinier n'est pas forcément coupable »), qui dit seulement que le lien n'est pas assuré : la négation d'un « si… alors » de la langue n'est pas un « si… alors » négatif.",
            "« Il n'est pas vrai que, si Paul est coupable, il a avoué » se symbolise $¬(p → q)$, avec $p$ = « Paul est coupable » et $q$ = « Paul a avoué », ce qui entraîne $p$ : on affirmerait que Paul est coupable ! La phrase voulait dire « si Paul est coupable, il n'a pas avoué », soit $p → ¬q$. Mais cette formule et $p → q$ sont toutes deux vraies quand $p$ est faux : ce sont encore les « paradoxes » de l'implication matérielle, et $→$ ne rend pas le « si » de la conversation.",
            "L'effet est plus frappant quand l'antécédent est justement ce que l'on conteste. Un athée peut dire, sans se contredire : « Il est faux que, si Dieu existe, Il exauce les prières malveillantes. » Symbolisée $¬(p → q)$, avec $p$ = « Dieu existe », la phrase entraînerait $p$ : l'athée affirmerait l'existence de Dieu ! Avec $p → ¬q$ (« si Dieu existe, Il n'exauce pas les prières malveillantes »), le paradoxe disparaît, mais si $p$ est faux, $p → q$ est vraie elle aussi : la formalisation ne rend pas ce qu'il veut dire.",
          ],
        },
        {
          b: "h",
          t: "Condition nécessaire, condition suffisante",
        },
        {
          b: "p",
          t: "Dans $p → q$, $p$ est une condition **suffisante** pour $q$ et $q$ une condition **nécessaire** pour $p$ ; dans $p ↔ q$ (le biconditionnel, présenté plus bas), chacune est nécessaire et suffisante pour l'autre. Le chapitre « Traduire le français en formules » développe ce vocabulaire.",
        },
        {
          b: "ex",
          t: "Être divisible par 4 est suffisant pour être pair, mais non nécessaire (6). Être pair est nécessaire pour être divisible par 4, mais non suffisant. Avoir un billet est nécessaire pour monter dans le train, et ne suffit pas : il faut aussi le valider.",
        },
        {
          b: "retenir",
          t: [
            "$p → q ≡ ¬q → ¬p$ et $q → p ≡ ¬p → ¬q$ ; mais $p → q ≢ q → p$.",
            "$¬(p → q)$ se lit « $p$ et non $q$ ».",
            "« $p → q$ » : $p$ suffisant, $q$ nécessaire.",
          ],
        },
      ],
    },
    {
      id: "eq-xor",
      titre: "Biconditionnel et ou exclusif",
      blocs: [
        {
          b: "connecteur",
          op: "↔",
          nom: "biconditionnel (équivalence matérielle)",
          lectures: ["p si et seulement si q", "p ssi q", "p équivaut à q", "p exactement quand q"],
          f: "p ↔ q",
          expressions: [
            "« Un entier est pair si et seulement si son carré est pair. »",
            "« Tu entres exactement quand tu as un billet. »",
            "« Condition nécessaire et suffisante », « équivaut à », « autant dire que ».",
            "Dans une définition mathématique, « un entier est pair s'il est divisible par 2 » veut dire « si et seulement si ».",
          ],
          note: "Vrai quand les deux composantes ont la même valeur. $p ↔ q$ équivaut à $(p → q) ∧ (q → p)$ et à $¬(p ⊕ q)$.",
        },
        {
          b: "piege",
          titre: "$↔$ n'affirme ni $p$ ni $q$",
          t: "Écrire $p ↔ q$ n'affirme pas que $p$ et $q$ sont vraies : cela affirme qu'elles ont la **même valeur**, toutes deux vraies ou toutes deux fausses (avec $p$ et $q$ fausses, $p ↔ q$ est vraie). C'est le pendant de la mise en garde sur $→$ : de $p ↔ q$ on ne tire pas $p$ sans savoir autre chose, par exemple $q$.",
        },
        {
          b: "piege",
          titre: "$↔$ contre $→$ : un sens ou les deux",
          t: "Avec $p$ = « tu as un billet » et $q$ = « tu peux entrer » : « si tu as un billet, tu peux entrer » ($p → q$) n'interdit pas d'entrer sans billet, avec une invitation par exemple ; « tu peux entrer si et seulement si tu as un billet » ($p ↔ q$) l'interdit. Les deux tables ne diffèrent que sur cette ligne, où $p$ est faux et $q$ vrai : $→$ y est vrai, $↔$ faux. Dans une définition mathématique, le « si » vaut « si et seulement si » ; ailleurs, ne l'ajoute pas de toi-même, même si la conversation le suggère souvent (voir « La perfection conditionnelle » au chapitre « Traduire le français en formules »).",
        },
        {
          b: "table",
          f: ["p → q", "p ↔ q"],
          colonnes: "finales",
          legende: "L'implication et le biconditionnel : seule la troisième ligne ($p$ faux, $q$ vrai) les distingue.",
        },
        {
          b: "piege",
          titre: "$↔$ n'est pas $≡$",
          t: [
            "Le symbole $↔$ est un **connecteur** du langage : $p ↔ q$ est une formule, qui peut être vraie ou fausse selon la valuation (contingente si $p$ et $q$ sont des lettres indépendantes).",
            "Le symbole $≡$, défini dans la section « Réciproque, contraposée, inverse », est une relation du métalangage entre deux formules ; l'espace refuse de l'écrire à l'intérieur d'une formule. Le lien entre les deux est un théorème : $φ ≡ ψ$ si et seulement si $φ ↔ ψ$ est une tautologie (chapitre « Conséquence et équivalence »).",
          ],
        },
        {
          b: "rem",
          titre: "↔, ⇔, ≡ et = : quatre signes qui se ressemblent",
          t: [
            "**$↔$** est le connecteur du biconditionnel, dans le langage-objet. **⇔** est le « si et seulement si » du métalangage : il relie deux énoncés *sur* les formules (« $φ ≡ ψ$ ⇔ $φ ↔ ψ$ est une tautologie »), jamais deux formules à l'intérieur d'une formule ; le chapitre « Conséquence et équivalence » en parle. **≡** est ici la relation d'équivalence logique. Mais chez Whitehead et Russell, et chez beaucoup d'auteurs après eux, ≡ note le **connecteur** du biconditionnel (leur *p ≡ q* est notre $p ↔ q$), de même que leur ⊃ est notre $→$. **=** enfin est l'égalité entre **objets** : des nombres, des termes, des valeurs de vérité (v($p$) = v($q$)).",
            "Pour trancher dans un livre qu'on ne connaît pas : si le signe peut se trouver à l'intérieur d'une formule plus grande (sous une négation, entre parenthèses, dans une conjonction), c'est un connecteur ; s'il relie deux formules dans une phrase qui parle d'elles, c'est une relation.",
            "L'erreur typique est d'écrire « p ∧ q = q ∧ p » pour dire que les deux formules sont équivalentes. Entre deux formules, le signe = dirait que ce sont les mêmes mots, ce qui est faux : ce sont deux écritures différentes. Il faut écrire $p ∧ q ≡ q ∧ p$. En revanche v($p ∧ q$) = v($q ∧ p$) est correct, car l'égalité porte alors sur deux *valeurs* de vérité."
          ]
        },
        {
          b: "piege",
          titre: "« p ↔ q ↔ r » ne dit pas que les trois sont équivalentes",
          t: "Comme on l'a vu au chapitre « Le langage des propositions », la chaîne $↔$ est refusée sans parenthèses. Pour dire que $p$, $q$ et $r$ ont la même valeur, on écrit $(p ↔ q) ∧ (q ↔ r)$.",
        },
        {
          b: "connecteur",
          op: "⊕",
          nom: "disjonction exclusive (ou exclusif, xor)",
          lectures: ["p ou bien q (mais pas les deux)", "soit p, soit q", "l'un ou l'autre, pas les deux"],
          f: "p ⊕ q",
          expressions: [
            "« Le menu comprend fromage ou dessert (pas les deux). »",
            "« Ou bien tu viens, ou bien tu restes. »",
            "« Soit il pleut, soit il fait beau » (si l'on exclut la pluie sous le soleil).",
          ],
          note: "Vrai quand les deux composantes ont des valeurs différentes. $p ⊕ q$ équivaut à $¬(p ↔ q)$ et à $(p ∨ q) ∧ ¬(p ∧ q)$. C'est l'addition modulo 2 (V = 1, F = 0).",
        },
        {
          b: "piege",
          titre: "$⊕$ contre $∨$",
          t: "Les deux tables ne diffèrent que sur une ligne : celle où les deux composantes sont vraies, où $p ∨ q$ est vrai et $p ⊕ q$ faux. Prendre le « ou » exclusif pour l'inclusif, ou l'inverse, est une erreur de formalisation fréquente : « Il faut un passeport ou une carte d'identité » est inclusif (avoir les deux ne gêne personne), « Tu peux prendre le thé ou le café, au choix » est exclusif.",
        },
        {
          b: "table",
          f: ["p ∨ q", "p ⊕ q"],
          colonnes: "finales",
          legende: "Les deux « ou » : seule la première ligne les distingue.",
        },
        {
          b: "histoire",
          titre: "pourquoi Boole a choisi l'exclusif",
          t: "Quand Boole réunit deux classes (*The Mathematical Analysis of Logic*, 1847 ; *An Investigation of the Laws of Thought*, 1854), il emploie le signe + à la fois pour « et » et pour « ou » : « et » réunit les éléments (« les éléments de *x* et ceux de *y* »), « ou » réunit les caractérisations (« être dans la réunion, c'est être dans *x* ou dans *y* »). Sa loi de base est l'addition de classes **sans élément commun** : son « ou » est donc exclusif, et « les *x* sont des *y* ou des *z* » signifie à la rigueur « *y* sans *z*, ou *z* sans *y* ». Il reconnaît pourtant que l'usage courant admet aussi le cas des deux ; pour le dire, il découpe l'énoncé en parties réellement séparées qu'il additionne. Le « ou » inclusif, devenu la norme, est défendu peu après par Jevons.",
        },
        {
          b: "rem",
          titre: "⊕, ⊻ et « ou bien » : un connecteur, plusieurs écritures",
          t: [
            "Le ou exclusif s'écrit $⊕$ dans ce cours. On le trouve aussi ⊻ (un ∨ barré), XOR, « ^ » dans les langages C, Java et Python (bit à bit), ou encore « + » dans l'algèbre de Boole modulo 2, où 1 + 1 = 0 ; attention, en électronique « + » note au contraire le $∨$ ordinaire, où 1 + 1 = 1. Toutes ces écritures donnent la même table.",
            "Le piège de la langue est plus sérieux que celui de l'écriture. « Ou bien… ou bien » et « soit… soit » ne sont pas toujours exclusifs : « Ou bien tu viens, ou bien tu m'appelles » n'interdit pas de faire les deux. Inversement, un simple « ou » est exclusif dans « fromage ou dessert ». Ce n'est pas le mot qui décide, mais le test de la ligne où les deux composantes sont vraies.",
            "Le signe ⊕ ne désigne pas la même chose dans toutes les logiques. Ici, c'est le ou exclusif. En logique multivaluée de Łukasiewicz et en logique floue, il note la disjonction « forte » (la somme bornée, min(1, a + b)) ; en méréologie, on le rencontre parfois pour la somme de deux choses. Voir le chapitre « La logique de Łukasiewicz » (logique multivaluées) et le chapitre « Normes triangulaires et implications » (logique floue)."
          ]
        },
        {
          b: "rem",
          t: "Le ou exclusif est associatif et commutatif. $p ⊕ q ⊕ r$ est vrai quand un nombre **impair** de lettres sont vraies (une ou trois) : c'est le principe du bit de parité en informatique. Dans l'espace, $⊕$ s'enchaîne (lecture à gauche), alors que $↔$ ne s'enchaîne pas.",
        },
        {
          b: "retenir",
          t: [
            "$↔$ : même valeur ; $⊕$ : valeurs différentes ; $p ⊕ q ≡ ¬(p ↔ q)$.",
            "$↔$ est un connecteur ; $≡$ est une relation du métalangage.",
            "Pour dire que trois lettres sont équivalentes, il faut une conjonction de deux biconditionnels.",
          ],
        },
      ],
    },
    {
      id: "sheffer",
      titre: "Sheffer, Peirce et les constantes",
      blocs: [
        {
          b: "connecteur",
          op: "↑",
          nom: "barre de Sheffer (non-et, NAND)",
          lectures: ["pas à la fois p et q", "p et q sont incompatibles", "non-et"],
          f: "p ↑ q",
          expressions: [
            "« On ne peut pas être à la fois dans la salle et dehors. »",
            "« Ali et Sara ne viendront pas tous les deux. »",
            "« Ce n'est pas le cas que $p$ et $q$. »",
          ],
          note: "Faux seulement quand les deux sont vrais. $p ↑ q ≡ ¬(p ∧ q)$. Il n'est pas associatif : les deux groupements de p ↑ q ↑ r diffèrent, d'où l'interdiction de la chaîne.",
        },
        {
          b: "connecteur",
          op: "↓",
          nom: "flèche de Peirce (non-ou, NOR)",
          lectures: ["ni p ni q", "aucun de p et q", "non-ou"],
          f: "p ↓ q",
          expressions: [
            "« Ni Ali ni Sara ne viendront. »",
            "« Il ne pleut pas et il ne neige pas. »",
            "« Ni l'un ni l'autre. »",
          ],
          note: "Vrai seulement quand les deux sont faux. $p ↓ q ≡ ¬(p ∨ q) ≡ ¬p ∧ ¬q$. Non associatif lui aussi.",
        },
        {
          b: "piege",
          titre: "$↑$ ou $↓$ ? Deux fois « pas… » mais deux sens",
          t: [
            "« Ali et Sara ne viendront pas **tous les deux** » est $p ↑ q$ : l'un des deux peut venir. « **Ni** Ali **ni** Sara ne viendront » est $p ↓ q$ : aucun ne vient. Les deux phrases nient quelque chose, mais $↑$ est vraie sur trois lignes de sa table et $↓$ sur une seule ; les confondre revient à confondre « pas les deux » avec « aucun des deux ».",
            "Un moyen mnémotechnique : la flèche $↑$, pointe en haut comme $∧$, est le **non-et** ; la flèche $↓$, pointe en bas comme $∨$, est le **non-ou**."
          ]
        },
        {
          b: "p",
          t: "Ces deux connecteurs ont une propriété remarquable : **chacun suffit à exprimer tous les autres**. Avec la seule barre de Sheffer, $¬p ≡ p ↑ p$ ; $p ∧ q ≡ (p ↑ q) ↑ (p ↑ q)$ ; $p ∨ q ≡ (p ↑ p) ↑ (q ↑ q)$. Avec la seule flèche de Peirce, $¬p ≡ p ↓ p$ ; $p ∨ q ≡ (p ↓ q) ↓ (p ↓ q)$ ; $p ∧ q ≡ (p ↓ p) ↓ (q ↓ q)$. C'est pourquoi on peut construire tout circuit numérique avec des portes NAND seules, ou NOR seules. On étudiera ce phénomène, la complétude fonctionnelle, dans un chapitre à part.",
        },
        {
          b: "rem",
          titre: "un seul connecteur suffit-il ?",
          t: "Parmi $¬$, $∧$, $∨$, $→$ et $↔$, **aucun** ne suffit seul. $¬$ est unaire : il ne permet de construire aucune formule à deux lettres différentes. Les quatre autres conservent le vrai : une formule bâtie avec l'un d'eux seulement est vraie quand toutes ses lettres le sont, donc ne peut pas valoir $¬p$ (qui est fausse quand $p$ est vraie). Il faut donc un connecteur binaire nouveau, qui fusionne la négation avec la conjonction (Sheffer) ou avec la disjonction (Peirce). Le détail est dans le chapitre « Fonctions de vérité, connecteurs et circuits ».",
        },
        {
          b: "ex",
          titre: "le prix d'un connecteur unique",
          t: "Si l'on s'impose de n'écrire que des barres, $¬p$ s'écrit $p ↑ p$, donc $¬¬p$ s'écrit $(p ↑ p) ↑ (p ↑ p)$ : une simple double négation devient difficile à lire. Vérification : si $p$ est vrai, $p ↑ p$ est faux, puis faux ↑ faux est vrai ; si $p$ est faux, $p ↑ p$ est vrai, puis vrai ↑ vrai est faux. On retrouve $p$. Un langage à un seul connecteur est possible, mais pénible.",
        },
        {
          b: "histoire",
          titre: "Peirce, Sheffer, Nicod",
          t: [
            "Charles S. Peirce remarque dès 1880 qu'un seul connecteur suffit, mais son texte reste inédit jusqu'en 1933. Henry Sheffer le redécouvre et le publie en 1913 ; dans sa version d'origine, c'est plutôt le « ni… ni » qu'il note par la barre. L'usage moderne réserve la barre « | » ou « $↑$ » au non-et, et la flèche « $↓$ » au non-ou, qu'on dit parfois « dague de Quine ».",
            "Jean Nicod montre en 1917 qu'on peut bâtir toute la logique propositionnelle avec cette barre, un seul axiome et une seule règle d'inférence.",
            "Le logicien polonais Edward Stamm avait pourtant publié le résultat en 1911 (*Monatshefte für Mathematik und Physik*, 22), deux ans avant Sheffer, dont l'article de 1913 (*Transactions of the American Mathematical Society*, 14) porte sur les postulats des algèbres de Boole et en tire parti pour réduire les connecteurs des *Principia Mathematica* de Russell et Whitehead. Peirce appelait lui-même $↓$ « ampheck » (du grec, « qui coupe des deux côtés ») ; on dit aujourd'hui « nor ». Ne confonds pas cette flèche avec la **loi de Peirce**, $((p → q) → p) → p$, autre contribution du même auteur, qui n'utilise que $→$ (voir le chapitre « La méthode des arbres »).",
          ],
        },
        {
          b: "piege",
          titre: "la barre « | » n'a pas un seul sens",
          t: "Hors de la logique, le trait vertical note bien d'autres choses : « a | b » signifie « a divise b » en arithmétique, « {x | P(x)} » se lit « l'ensemble des x tels que P(x) », |x| est la valeur absolue, P(A | B) une probabilité conditionnelle. En programmation (C, Java, JavaScript), « | » est un **ou** bit à bit et « || » un ou logique : c'est donc le contraire du non-et de Sheffer. De même la flèche ↑ désigne chez Knuth l'exponentiation (a ↑ b = a puissance b). Quand tu rencontres l'un de ces signes dans un livre, regarde ce qu'il relie."
        },
        {
          b: "connecteur",
          op: "⊤",
          nom: "le vrai (verum)",
          lectures: ["vrai", "le vrai", "tautologie constante"],
          f: "⊤",
          expressions: [
            "Élément neutre de la conjonction : $p ∧ ⊤ ≡ p$.",
            "Absorbant de la disjonction : $p ∨ ⊤ ≡ ⊤$.",
            "« Toujours vrai », « trivialement vrai ».",
          ],
          note: "Constante : aucune valuation ne la change. À ne pas confondre avec la valeur V : $⊤$ est une formule, V est une valeur de vérité.",
        },
        {
          b: "connecteur",
          op: "⊥",
          nom: "le faux (falsum, absurde)",
          lectures: ["faux", "l'absurde", "contradiction constante"],
          f: "⊥",
          expressions: [
            "Élément neutre de la disjonction : $p ∨ ⊥ ≡ p$.",
            "Absorbant de la conjonction : $p ∧ ⊥ ≡ ⊥$.",
            "« Contradiction », « absurde ». En logique de la preuve, $¬p$ se définit souvent comme $p → ⊥$.",
          ],
          note: "Constante, toujours fausse. On a $⊤ ≡ ¬⊥$ et $⊥ ≡ ¬⊤$.",
        },
        {
          b: "p",
          t: "Les deux constantes sont des connecteurs sans argument. Elles semblent inutiles, mais servent partout : elles rendent les lois plus lisibles, donnent un sens à la conjonction ou à la disjonction « vide » (la conjonction d'aucune formule vaut $⊤$, la disjonction d'aucune formule vaut $⊥$) et permettent de définir la négation comme abréviation de $φ → ⊥$, ce que font beaucoup de systèmes de preuve.",
        },
        {
          b: "retenir",
          t: [
            "$p ↑ q ≡ ¬(p ∧ q)$ et $p ↓ q ≡ ¬(p ∨ q)$ ; chacun suffit à exprimer tous les autres connecteurs.",
            "$⊤$ est neutre pour $∧$ et absorbant pour $∨$ ; $⊥$ est neutre pour $∨$ et absorbant pour $∧$.",
            "$⊤$ et $⊥$ sont des formules ; V et F sont des valeurs.",
          ],
        },
      ],
    },
    {
      id: "francais",
      titre: "Du français aux connecteurs",
      blocs: [
        {
          b: "p",
          t: "Traduire une phrase, c'est repérer quels mots jouent le rôle de connecteurs, et sur quelles phrases ils portent. Voici les expressions courantes, rangées par connecteur. L'apprentissage méthodique de la traduction fait l'objet d'un chapitre ultérieur ; ici, on fixe le vocabulaire.",
        },
        {
          b: "cartes",
          items: [
            { titre: "$∧$", t: "et ; mais ; bien que ; quoique ; pourtant ; cependant ; alors que ; non seulement… mais encore ; de plus ; sans que (avec une négation) ; à la fois… et…" },
            { titre: "$∨$", t: "ou ; ou… ou… ; soit… soit… (inclusif sauf précision) ; au moins l'un des deux ; ou les deux." },
            { titre: "$⊕$", t: "ou bien… ou bien… ; soit… soit… (exclusif) ; l'un ou l'autre mais pas les deux ; l'un ou l'autre, exclusivement." },
            { titre: "$→$", t: "si… alors… ; $p$ seulement si $q$ ; $q$ si $p$ ; $q$ pourvu que $p$ ; $q$ à condition que $p$ ; $q$ dès que $p$ ; $p$ suffit pour $q$ ; $q$ est nécessaire à $p$ ; sauf si, à moins que (avec une négation)." },
            { titre: "$↔$", t: "si et seulement si ; ssi ; équivaut à ; exactement quand ; condition nécessaire et suffisante ; dans le cas où et seulement dans le cas où." },
            { titre: "$¬$", t: "ne… pas ; il est faux que ; il n'est pas vrai que ; sans ; ne… ni… ni… (avec $∧$) ; il n'est pas le cas que." },
          ],
        },
        {
          b: "p",
          t: "Le détail de la traduction (« si » contre « seulement si », « sauf si » et « sinon », « ni… ni… » contre « pas les deux », « au moins », « au plus », « exactement », et les ambiguïtés de structure) est l'objet du chapitre « Traduire le français en formules » : on ne le répète pas ici. Retiens pour l'instant que le français renverse parfois le sens de la flèche.",
        },
        {
          b: "h",
          t: "Les mêmes connecteurs dans d'autres livres"
        },
        {
          b: "p",
          t: "Un même connecteur s'écrit de plusieurs façons selon les livres, les époques et les disciplines. Voici, connecteur par connecteur, les écritures que tu rencontreras ; toutes désignent la même table de vérité. Les signes qui changent de sens d'un domaine à l'autre viennent ensuite."
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Négation $¬p$",
              t: "~p (Peano, Russell), p̄ (barre au-dessus, algèbre de Boole et manuels français des années 1970), p' (algèbre de Boole), !p (programmation), Np (notation polonaise). Le trait −p se rencontre chez des logiciens anciens. La barre est commode pour une lettre seule, mais illisible sur une longue formule, alors que $¬$ se place devant et se précise par des parenthèses. Une barre tracée au-dessus de toute une formule nie la formule entière : elle tient lieu de parenthèses (la barre sur « p ∧ q » vaut $¬(p ∧ q)$, alors qu'une barre sur p et une autre sur q ne notent pas la même chose). Attention : dans certains systèmes avancés, deux négations coexistent (par exemple une négation classique et une négation « forte », notées ¬ et ∼) ; le même signe a alors deux sens, et il faut lire la définition de l'ouvrage."
            },
            {
              titre: "Conjonction $p ∧ q$",
              t: "p & q, p . q ou pq (juxtaposition), p · q, p && q (programmation), Kpq (polonaise). L'esperluette « & » est une ligature de la conjonction latine *et* ; beaucoup de logiciens l'ont abandonnée parce qu'elle sert aussi dans l'écriture courante (« Dupont & Fils »), ce qui brouille la frontière entre le langage de la logique et le langage qui en parle. Le point ressemble au signe de la multiplication, et la juxtaposition se perd dans une longue formule : $∧$ évite ces deux ambiguïtés."
            },
            {
              titre: "Disjonction $p ∨ q$",
              t: "p v q (la lettre v, du latin vel), p + q (électronique), p || q (programmation), Apq (polonaise). Attention : « + » vaut parfois ou exclusif, voir plus bas."
            },
            {
              titre: "Implication $p → q$",
              t: "p ⊃ q (Peano, Russell, Whitehead, Hilbert, Heil), p ⇒ q (mathématiques, informatique, cours français comme ceux de Dehornoy ou de Cori-Lascar ; voir « ⇒ et ⇔ : trois emplois » plus bas), Cpq (polonaise). Le signe ⊃ est dû à Peano, qui le dessine comme un C retourné ; la flèche → note aussi, chez Gentzen, le séquent, et elle est parfois réservée à la réécriture, auquel cas le connecteur s'écrit ⇒."
            },
            {
              titre: "Biconditionnel $p ↔ q$",
              t: "p ≡ q (Russell et Whitehead, Hilbert, Heil), p ⇔ q (mathématiques et nombre de cours d'informatique ; d'abord abréviation de « ont la même valeur de vérité »), Epq (polonaise). Dans ces textes, ≡ et ⇔ jouent le rôle de notre $↔$ (voir l'encadré « ↔, ⇔, ≡ et = : quatre signes qui se ressemblent » plus haut)."
            },
            {
              titre: "Ou exclusif $p ⊕ q$",
              t: "p ⊻ q, p ≠ q, p ^ q (programmation : ou exclusif bit à bit), p + q modulo 2. Chez Gardies, « p ∨ q » est la disjonction non exclusive et « ou bien p, ou bien q » la disjonction exclusive, qu'il écrit avec la lettre w (p w q)."
            },
            {
              titre: "Non-et et non-ou",
              t: "$p ↑ q$ : p | q (barre de Sheffer dans l'usage moderne, NAND). $p ↓ q$ : NOR, et le signe de Peirce. Chez Sheffer, la barre signifiait d'abord « ni… ni », c'est-à-dire notre $↓$. Gardies note p | q l'incompatibilité (« si p, alors non q », c'est-à-dire « pas les deux ») : c'est notre $p ↑ q$."
            },
          ]
        },
        {
          b: "p",
          t: "Pour traduire d'un système à l'autre, on remplace signe pour signe. La formule $¬(p ∧ q) → r$ s'écrit ∼(p & q) ⊃ r dans un manuel ancien, et ¬(p · q) → r avec le point. Les quantificateurs ont aussi leurs variantes, qui relèvent de la logique des prédicats : *(x)(Fx ⊃ Gx)* est notre *∀x(Fx → Gx)* (voir la section sur les notations des quantificateurs du chapitre « Le langage du premier ordre » de la logique des prédicats).",
        },
        {
          b: "rem",
          t: "La diversité de ces signes ne tient pas toujours à des raisons de principe : les logiciens ont souvent dû employer les caractères que leur imprimeur savait composer (une idée courante, donnée ici avec prudence). Savoir reconnaître les écritures concurrentes permet de lire un article ou un manuel d'une autre tradition.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Les barres",
              t: "Une **barre au-dessus** d'une lettre (p̄) est une négation. La **barre verticale** « | » est le non-et de Sheffer (voir l'encadré sur la barre) ; elle veut dire « divise » en arithmétique et « ou bit à bit » en programmation."
            },
            {
              titre: "« + » et le point",
              t: "En électronique, « + » est le ou ($∨$) et le point ou la juxtaposition le et ($∧$) : 1 + 1 = 1. En algèbre de Boole modulo 2, « + » est au contraire le ou exclusif ($⊕$) : 1 + 1 = 0. La ligne « 1 + 1 » dit de quelle convention il s'agit."
            },
            {
              titre: "Les constantes",
              t: "$⊤$ et $⊥$ s'écrivent 1 et 0 dans les circuits et en algèbre de Boole, T et F ou true et false en programmation. Rappel : V et F sont des valeurs, non des formules (voir les fiches de $⊤$ et de $⊥$ plus haut, et « les deux valeurs de vérité et leurs noms » au chapitre « Tables de vérité et valuations »)."
            },
            {
              titre: "⇒ et ⇔ : trois emplois",
              t: "Selon les ouvrages, ⇒ et ⇔ sont : (1) des **connecteurs** du langage, notre $→$ et notre $↔$ ; (2) des signes du **métalangage**, « entraîne » et « équivaut à » (voir le chapitre « Conséquence et équivalence ») ; (3) un simple « donc » écrit entre deux lignes de calcul (voir la section « « Si… alors » contre « donc » »). Ici, $→$ et $↔$ sont les connecteurs, et les flèches doubles ne servent qu'au métalangage."
            },
            {
              titre: "Lire à voix haute : NON, ET, OU",
              t: "$¬$, $∧$ et $∨$ sont les signes du logicien ; le mathématicien écrit presque toujours « non », « et », « ou » en toutes lettres et réserve les flèches ⇒ et ⇔ aux implications et aux équivalences. Pour montrer qu'on parle du connecteur et non du mot de la langue, on peut écrire ET, OU, NON en majuscules : « $p$ ET $q$ » est la conjonction, alors qu'un « et » minuscule peut avoir d'autres sens. Les textes officiels français de 1970 recommandent ¬A ou Ā, A ∧ B, A ∨ B, A ⇒ B, A ⇔ B, tout en permettant de s'en tenir aux mots non, et, ou, implique, équivaut."
            },
            {
              titre: "Devant un signe inconnu",
              t: "Regarde ce qu'il relie. Entre deux **formules**, à l'intérieur d'une formule plus grande : un connecteur. Entre deux formules dans une phrase qui parle d'elles : une relation du métalangage (≡, ⊨, ⊢, ⇒). Entre des **ensembles** ou des nombres : ce n'est plus de la logique propositionnelle (⊃ et ⊂, + et ·)."
            }
          ]
        },
      ],
    },
    {
      id: "non-vf",
      titre: "Quand ce n'est pas un connecteur",
      blocs: [
        {
          b: "p",
          t: "Le français regorge de mots qui relient deux phrases sans être des connecteurs vérifonctionnels. Pour le savoir, on emploie le **test de substitution** : on remplace l'une des phrases par une autre de **même valeur de vérité** ; si la valeur du tout peut changer, le mot n'est pas vérifonctionnel.",
        },
        {
          b: "ex",
          titre: "« parce que »",
          t: [
            "« La route est mouillée parce qu'il a plu » est vraie. Remplaçons « il a plu » par une phrase qui a la même valeur (vraie), « Paris est en France » : « La route est mouillée parce que Paris est en France » est fausse. Les composantes ont gardé leur valeur, le tout a changé : « parce que » n'est pas vérifonctionnel.",
            "Sa table aurait un trou : dans la ligne V, V, rien ne dit si le tout est vrai ou faux ; il dépend du lien réel entre les deux faits.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Cause et ordre", t: "« parce que », « puisque », « donc » (qui marque une inférence), « avant que », « après que », « pendant que », « afin que » : la valeur du tout dépend du lien, du temps ou du but, pas seulement des valeurs." },
            { titre: "Attitudes", t: "« Marie croit que », « sait que », « veut que », « craint que » : « Marie croit que 2 + 2 = 4 » et « Marie croit que Paris est en France » ont des composantes vraies et peuvent avoir des valeurs différentes." },
            { titre: "Modalités", t: "« il est nécessaire que », « il est possible que », « il est probable que », « il est interdit que » : la modalité regarde au-delà de la valeur actuelle." },
          ],
        },
        {
          b: "p",
          t: "Ces expressions ne sont pas « illogiques » ; elles relèvent d'autres logiques, que d'autres chapitres de l'espace étudient : logiques modales, épistémiques, temporelles, déontiques, conditionnelles. La logique propositionnelle classique est le socle commun : elle ne traite que ce qui se calcule sur les valeurs de vérité.",
        },
        {
          b: "ex",
          titre: "« il est nécessaire que »",
          t: "« 7 est premier » et « Molière est né à Paris » sont deux phrases vraies. Précédées de « il est nécessaire que », la première reste vraie (7 est nécessairement premier), la seconde devient fausse (Molière aurait pu naître ailleurs). Mêmes valeurs en entrée, sorties différentes : la modalité n'est pas vérifonctionnelle.",
        },
        {
          b: "ex",
          titre: "le prince et sa constellation",
          t: "« Le prince est né sous telle constellation, et il a été malheureux » peut être vrai sans que son malheur vienne de sa naissance. La causale « le prince a été malheureux parce qu'il est né sous telle constellation » exige que les deux parties soient vraies **et** qu'un lien de cause les unisse ; sa négation peut laisser les deux parties vraies. La logique de Port-Royal (1662) remarquait déjà qu'une causale peut être fausse bien que ses deux parties soient vraies : « parce que » n'est pas un connecteur vérifonctionnel.",
        },
        {
          b: "piege",
          titre: "« mais », « bien que » sont, eux, vérifonctionnels",
          t: "Il ne faut pas ranger « mais » avec « parce que ». « Mais » ne change pas la valeur de vérité d'une conjonction : on peut remplacer ses composantes par d'autres de même valeur sans changer celle du tout. Seul l'effet de contraste, qui n'entre pas dans les conditions de vérité, échappe à la formalisation.",
        },
        {
          b: "retenir",
          t: [
            "Test de substitution : changer une composante en une autre de même valeur ne doit pas changer la valeur du tout.",
            "« Parce que », « avant que », « croit que », « il est nécessaire que » échouent au test ; ils ne se traduisent pas par un connecteur de ce chapitre.",
            "« Mais », « bien que », « sans » réussissent : ce sont des $∧$ (avec une négation éventuelle).",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "c1",
      niveau: 1,
      notions: ["et", "ou", "imp"],
      type: "table",
      formules: ["p ∧ q", "p ∨ q", "p → q"],
      colonnes: "finales",
    },
    {
      id: "c2",
      niveau: 1,
      notions: ["non", "ou"],
      type: "evaluer",
      formule: "¬(p ∨ q)",
      valuation: { p: false, q: false },
    },
    {
      id: "c3",
      niveau: 1,
      notions: ["imp", "paradoxes"],
      type: "evaluer",
      formule: "p → q",
      valuation: { p: false, q: true },
    },
    {
      id: "c4",
      niveau: 1,
      notions: ["imp"],
      type: "evaluer",
      formule: "p → q",
      valuation: { p: true, q: false },
    },
    {
      id: "pr1",
      niveau: 1,
      notions: ["syntaxe", "vfonct"],
      type: "vraifaux",
      affirmation: "Pour définir le connecteur $∧$, il suffit de dire qu'il « se lit et ».",
      juste: false,
      pourquoi: "Ce serait expliquer le symbole par le mot qu'il traduit, et « et » a des emplois flottants. La définition réelle est la table de vérité : pour chaque valeur des composantes, elle impose la valeur du tout. Les mots ne servent qu'à lire le symbole.",
    },
    {
      id: "pr2",
      niveau: 1,
      notions: ["syntaxe", "constantes"],
      type: "qcm",
      question: "Quelle est l'arité de la constante $⊤$ ?",
      options: [
        { t: "Zéro : c'est un connecteur nullaire.", juste: true, pourquoi: "Une constante n'a besoin d'aucune phrase pour fabriquer une phrase : $⊤$ est déjà une formule." },
        { t: "Un : c'est un connecteur unaire, comme $¬$.", pourquoi: "$¬$ demande une phrase à nier ; $⊤$ n'en demande aucune." },
        { t: "Deux : c'est un connecteur binaire.", pourquoi: "Un connecteur binaire relie deux phrases ; $⊤$ n'en relie aucune." },
      ],
    },
    {
      id: "pr59",
      niveau: 1,
      notions: ["eq", "imp"],
      type: "table",
      formules: ["p → q", "p ↔ q"],
      colonnes: "finales",
      explication: "Les deux colonnes ne diffèrent que sur la ligne où $p$ est faux et $q$ vrai : l'implication y est vraie, le biconditionnel faux.",
    },
    {
      id: "pr60",
      niveau: 1,
      notions: ["ou", "et"],
      type: "qcm",
      question: "Dans une classe, *A* est l'ensemble des élèves qui parlent arabe et *B* celui des élèves qui parlent anglais. Quels élèves rendent vraie la phrase « il parle arabe ou il parle anglais » ?",
      options: [
        { t: "Ceux de la réunion *A* ∪ *B*.", juste: true, pourquoi: "Le « ou » est inclusif : il suffit de parler l'une des deux langues, et ceux qui parlent les deux comptent aussi. La réunion contient exactement ces élèves." },
        { t: "Ceux de l'intersection *A* ∩ *B*.", pourquoi: "L'intersection correspond au « et » : ce sont les élèves qui parlent les deux langues." },
        { t: "Ceux de la réunion, sauf ceux qui parlent les deux langues.", pourquoi: "Ce serait le ou exclusif $⊕$ ; le « ou » ordinaire, $∨$, garde ceux qui parlent les deux." },
      ],
    },
    {
      id: "c5",
      niveau: 2,
      notions: ["paradoxes", "imp"],
      type: "vraifaux",
      affirmation: "Si $p$ est faux, alors $p → q$ est vrai, quelle que soit la valeur de $q$.",
      juste: true,
      pourquoi: "L'implication n'est fausse que dans le cas antécédent vrai et conséquent faux. Si l'antécédent est faux, ce cas n'a pas lieu : c'est le principe « le faux implique tout ».",
    },
    {
      id: "c6",
      niveau: 2,
      notions: ["paradoxes", "constantes"],
      type: "vraifaux",
      affirmation: "La formule $p → ⊤$ est vraie quelle que soit la valeur de $p$.",
      juste: true,
      pourquoi: "Le conséquent $⊤$ est toujours vrai ; or une implication à conséquent vrai est vraie (le vrai est impliqué par tout).",
    },
    {
      id: "c7",
      niveau: 2,
      notions: ["mais", "et"],
      type: "formaliser",
      phrase: "Il pleut mais je reste au sec.",
      dictionnaire: { p: "il pleut", q: "je reste au sec" },
      attendue: "p ∧ q",
    },
    {
      id: "c8",
      niveau: 2,
      notions: ["mais", "et"],
      type: "formaliser",
      phrase: "Bien que Karim soit fatigué, il court.",
      dictionnaire: { p: "Karim est fatigué", q: "Karim court" },
      attendue: "p ∧ q",
    },
    {
      id: "c9",
      niveau: 2,
      notions: ["mais", "non"],
      type: "formaliser",
      phrase: "Karim sort sans prendre de manteau.",
      dictionnaire: { p: "Karim sort", q: "Karim prend un manteau" },
      attendue: "p ∧ ¬q",
    },
    {
      id: "c10",
      niveau: 2,
      notions: ["conditions", "imp"],
      type: "formaliser",
      phrase: "Je réussirai seulement si je travaille.",
      dictionnaire: { r: "je réussis", t: "je travaille" },
      attendue: "r → t",
    },
    {
      id: "c11",
      niveau: 2,
      notions: ["conditions"],
      type: "formaliser",
      phrase: "Tu auras ton dessert pourvu que tu finisses ta soupe.",
      dictionnaire: { s: "tu finis ta soupe", d: "tu as ton dessert" },
      attendue: "s → d",
    },
    {
      id: "c16",
      niveau: 2,
      notions: ["ou-excl", "xor"],
      type: "formaliser",
      phrase: "Le menu propose fromage ou dessert, pas les deux.",
      dictionnaire: { p: "on prend du fromage", q: "on prend un dessert" },
      attendue: "p ⊕ q",
    },
    {
      id: "c17",
      niveau: 2,
      notions: ["ou", "ou-excl"],
      type: "formaliser",
      phrase: "Ce billet est valable pour les étudiants ou pour les retraités.",
      dictionnaire: { p: "l'étudiant peut l'utiliser", q: "le retraité peut l'utiliser" },
      attendue: "p ∨ q",
    },
    {
      id: "c24",
      niveau: 2,
      notions: ["nand", "et"],
      type: "equivalence",
      a: "p ↑ q",
      b: "¬(p ∧ q)",
    },
    {
      id: "c25",
      niveau: 2,
      notions: ["nor", "ni-ni"],
      type: "equivalence",
      a: "p ↓ q",
      b: "¬p ∧ ¬q",
    },
    {
      id: "c27",
      niveau: 2,
      notions: ["xor", "ou-excl"],
      type: "table",
      formules: ["p ∨ q", "p ⊕ q"],
      colonnes: "finales",
    },
    {
      id: "c31",
      niveau: 2,
      notions: ["eq", "non"],
      type: "statut",
      formule: "p ↔ ¬p",
    },
    {
      id: "c35",
      niveau: 2,
      notions: ["nand", "vfonct"],
      type: "nombre",
      question: "Sur combien de lignes de sa table de vérité à quatre lignes la formule $p ↑ q$ est-elle vraie ?",
      reponse: 3,
      pourquoi: "La barre de Sheffer n'est fausse que sur la ligne où $p$ et $q$ sont tous deux vrais : elle est vraie sur les trois autres.",
    },
    {
      id: "c36",
      niveau: 2,
      notions: ["nor"],
      type: "nombre",
      question: "Sur combien de lignes de sa table à quatre lignes la formule $p ↓ q$ est-elle vraie ?",
      reponse: 1,
      pourquoi: "« Ni $p$ ni $q$ » n'est vraie que lorsque $p$ et $q$ sont tous deux faux : une seule ligne.",
    },
    {
      id: "c39",
      niveau: 2,
      notions: ["reciproque", "conditions"],
      type: "qcm",
      question: "Quelle est la réciproque de « Si un nombre est divisible par 4, alors il est pair » ?",
      options: [
        { t: "Si un nombre est pair, alors il est divisible par 4.", juste: true, pourquoi: "On échange l'antécédent et le conséquent, sans rien nier. Elle est d'ailleurs fausse (6)." },
        { t: "Si un nombre n'est pas pair, alors il n'est pas divisible par 4.", pourquoi: "C'est la contraposée, qui reste vraie." },
        { t: "Si un nombre n'est pas divisible par 4, alors il n'est pas pair.", pourquoi: "C'est l'inverse : on nie sans échanger." },
      ],
    },
    {
      id: "c43",
      niveau: 2,
      notions: ["mais"],
      type: "vraifaux",
      affirmation: "Dans « Elle est riche mais honnête », le mot « mais » ajoute une condition de vérité que $∧$ ne contient pas.",
      juste: false,
      pourquoi: "« Mais » ajoute un contraste, c'est-à-dire une suggestion, pas une condition de vérité : la phrase est vraie exactement quand elle est riche et honnête. On la formalise donc par $∧$.",
    },
    {
      id: "c44",
      niveau: 2,
      notions: ["ou", "ou-excl"],
      type: "vraifaux",
      affirmation: "Si $p$ et $q$ sont tous deux vrais, la formule $p ∨ q$ est vraie.",
      juste: true,
      pourquoi: "$∨$ est inclusif : il n'est faux que si les deux composantes sont fausses. C'est $⊕$ qui devient faux quand les deux sont vraies.",
    },
    {
      id: "c45",
      niveau: 2,
      notions: ["non-vf", "vfonct"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquels de ces mots, appliqués à deux phrases, ne sont pas vérifonctionnels ?",
      options: [
        { t: "« parce que »", juste: true, pourquoi: "Deux phrases vraies peuvent être reliées par un lien causal réel ou non : la valeur du tout n'est pas déterminée." },
        { t: "« mais »", pourquoi: "Il se comporte comme $∧$ pour la vérité : seul son effet de contraste n'entre pas dans les conditions de vérité." },
        { t: "« avant que »", juste: true, pourquoi: "« Il est parti avant que je n'arrive » dépend de l'ordre des événements, pas seulement de leur vérité." },
        { t: "« ni… ni… »", pourquoi: "C'est $↓$ : vrai exactement quand les deux composantes sont fausses." },
      ],
    },
    {
      id: "c48",
      niveau: 2,
      notions: ["causalite", "imp"],
      type: "vraifaux",
      affirmation: "$p → q$ signifie que $p$ est la cause de $q$.",
      juste: false,
      pourquoi: "L'implication matérielle ne regarde que les valeurs de vérité : elle est fausse seulement quand $p$ est vrai et $q$ faux, sans aucun lien causal requis.",
    },
    {
      id: "c52",
      niveau: 2,
      notions: ["non"],
      type: "qcm",
      question: "« Paul est grand » et « Paul est petit » sont-elles contradictoires ?",
      options: [
        { t: "Non : ce sont des contraires, car Paul peut être de taille moyenne.", juste: true, pourquoi: "Elles ne peuvent pas être vraies ensemble, mais peuvent être fausses ensemble. Seule « Paul n'est pas grand » est la contradictoire de « Paul est grand »." },
        { t: "Oui : si l'une est vraie, l'autre est fausse.", pourquoi: "C'est vrai, mais insuffisant : deux contradictoires ne peuvent pas non plus être fausses ensemble, et ici Paul peut n'être ni grand ni petit." },
        { t: "Oui : « petit » signifie « non grand ».", pourquoi: "« Petit » n'est pas la négation de « grand » : entre les deux, il y a les tailles moyennes." },
      ],
    },
    {
      id: "sy7",
      niveau: 2,
      notions: [
        "signes-imp"
      ],
      type: "qcm",
      question: "Dans les *Principia Mathematica* de Russell et Whitehead, que signifie « p ⊃ q » ?",
      options: [
        {
          t: "« si p, alors q » : c'est notre $p → q$.",
          juste: true,
          pourquoi: "Le fer à cheval ⊃ est l'ancienne écriture de l'implication matérielle, avec la même table."
        },
        {
          t: "« q est incluse dans p », comme en théorie des ensembles.",
          pourquoi: "C'est le sens de ⊃ dans un livre d'ensembles ; ici p et q sont des propositions, pas des ensembles."
        },
        {
          t: "« p ou q ».",
          pourquoi: "La disjonction s'écrit $∨$ (ou « v » chez Russell)."
        },
        {
          t: "« q est démontrable à partir de p ».",
          pourquoi: "C'est le rôle de ⊢, qui parle de démonstration ; ⊃ est un connecteur."
        }
      ]
    },
    {
      id: "sy9",
      niveau: 2,
      notions: [
        "signes-eq"
      ],
      type: "qcm",
      question: "Dans l'énoncé « $φ ≡ ψ$ ⇔ $φ ↔ ψ$ est une tautologie », que fait le signe ⇔ ?",
      options: [
        {
          t: "Il relie deux énoncés du métalangage et se lit « si et seulement si ».",
          juste: true,
          pourquoi: "⇔ est le « ssi » de la langue mathématique : il unit deux affirmations *sur* les formules."
        },
        {
          t: "Il est le connecteur du langage-objet, comme $↔$, et peut figurer dans une formule.",
          pourquoi: "Le connecteur du langage-objet est $↔$. Écrire ⇔ à l'intérieur d'une formule est une faute de langage."
        },
        {
          t: "Il note l'égalité de deux formules.",
          pourquoi: "L'égalité entre objets s'écrit =. Ici, aucune égalité n'est affirmée."
        },
        {
          t: "Il note la conséquence sémantique.",
          pourquoi: "La conséquence s'écrit ⊨ ; ⇔ unit deux énoncés, sans parler de valuations."
        }
      ]
    },
    {
      id: "sy12",
      niveau: 2,
      notions: [
        "signes-ou"
      ],
      type: "vraifaux",
      affirmation: "Les signes ⊕ et ⊻ désignent la même table de vérité, celle du ou exclusif.",
      juste: true,
      pourquoi: "⊻, XOR, « ^ » des langages de programmation, parfois ≢ entre deux formules : ce sont des écritures concurrentes du même connecteur, vrai quand les deux valeurs sont différentes."
    },
    {
      id: "sy14",
      niveau: 2,
      notions: [
        "ecritures"
      ],
      type: "qcm",
      question: "Dans un manuel d'électronique, une porte calcule « a + b » pour deux entrées valant 0 ou 1. Que vaut 1 + 1 ?",
      options: [
        {
          t: "1 : le « + » y note le ou ($a ∨ b$).",
          juste: true,
          pourquoi: "En algèbre de Boole des circuits, « + » est la somme logique, c'est-à-dire la disjonction : 1 ∨ 1 = 1."
        },
        {
          t: "2 : c'est l'addition ordinaire.",
          pourquoi: "Les valeurs n'ont que 0 et 1 ; 2 n'en fait pas partie."
        },
        {
          t: "0 : le « + » y note le ou exclusif.",
          pourquoi: "C'est le cas de l'addition modulo 2 (⊕), mais pas de la convention des circuits, où « + » est le ou inclusif."
        },
        {
          t: "0 : le « + » y note la conjonction.",
          pourquoi: "La conjonction est le produit, noté par un point ou une simple juxtaposition."
        }
      ]
    },
    {
      id: "sy15",
      niveau: 2,
      notions: [
        "ecritures"
      ],
      type: "qcm",
      question: "Lequel de ces signes est une écriture concurrente de la conjonction $∧$ ?",
      options: [
        {
          t: "&",
          juste: true,
          pourquoi: "Très répandu ; le point · de Russell et Whitehead et le produit de l'algèbre de Boole sont d'autres écritures."
        },
        {
          t: "∪",
          pourquoi: "C'est la réunion d'ensembles, qui correspond plutôt à la disjonction."
        },
        {
          t: "⊃",
          pourquoi: "C'est l'ancienne écriture de l'implication."
        },
        {
          t: "~",
          pourquoi: "Le tilde note la négation."
        }
      ]
    },
    {
      id: "sy18",
      niveau: 2,
      notions: [
        "constantes-notations"
      ],
      type: "qcm",
      question: "Quelle correspondance est la convention usuelle de l'algèbre de Boole et des circuits ?",
      options: [
        {
          t: "$⊤$ se note 1 et $⊥$ se note 0.",
          juste: true,
          pourquoi: "On note 1 le vrai, 0 le faux. Les lettres V et F, elles, sont les valeurs dans nos tables."
        },
        {
          t: "$⊤$ se note 0 et $⊥$ se note 1.",
          pourquoi: "C'est l'inverse de la convention usuelle."
        },
        {
          t: "$⊤$ et $⊥$ se notent V et F : ce sont les mêmes objets.",
          pourquoi: "V et F sont des valeurs de vérité ; $⊤$ et $⊥$ sont des formules, qui prennent respectivement la valeur V et la valeur F."
        },
        {
          t: "$⊥$ désigne toujours un connecteur à deux arguments.",
          pourquoi: "Les deux constantes n'ont aucun argument."
        }
      ]
    },
    {
      id: "pr3",
      niveau: 2,
      notions: ["circuit", "ou"],
      type: "qcm",
      question: "Deux interrupteurs montés en parallèle (fermé = vrai) laissent passer le courant :",
      options: [
        { t: "dès que l'un au moins est fermé : c'est $p ∨ q$.", juste: true, pourquoi: "Le courant a deux branches possibles ; il passe aussi quand les deux sont fermés, ce qui montre le caractère inclusif de $∨$." },
        { t: "seulement si les deux sont fermés : c'est $p ∧ q$.", pourquoi: "C'est le montage en série, où le courant doit traverser les deux interrupteurs." },
        { t: "seulement si exactement un des deux est fermé : c'est $p ⊕ q$.", pourquoi: "Avec les deux fermés, le courant passe encore : le montage en parallèle est inclusif." },
        { t: "jamais, tant qu'aucun inverseur n'est installé.", pourquoi: "Un inverseur réalise $¬$ ; il n'est pas nécessaire pour qu'un interrupteur fermé laisse passer le courant." },
      ],
    },
    {
      id: "pr4",
      niveau: 2,
      notions: ["circuit", "et"],
      type: "vraifaux",
      affirmation: "Deux interrupteurs montés en série réalisent la disjonction $p ∨ q$.",
      juste: false,
      pourquoi: "En série, le courant doit traverser les deux : il passe seulement si les deux sont fermés. C'est la conjonction $p ∧ q$ ; la disjonction est le montage en parallèle.",
    },
    {
      id: "pr5",
      niveau: 2,
      notions: ["ou-langue", "ou"],
      type: "vraifaux",
      affirmation: "La phrase « 2 ≤ 3 » est fausse, puisqu'on aurait pu dire « 2 < 3 », qui est plus précis.",
      juste: false,
      pourquoi: "« 2 ≤ 3 » est la disjonction « 2 < 3 ou 2 = 3 », dont un membre est vrai : elle est vraie. Qu'on puisse être plus précis relève de la conversation (maxime de quantité de Grice), pas des conditions de vérité.",
    },
    {
      id: "pr6",
      niveau: 2,
      notions: ["ou-langue", "ou"],
      type: "qcm",
      plusieurs: true,
      question: "On veut une proposition vraie : « 7 est premier … 7 est impair ». Quels mots peuvent compléter les points ?",
      options: [
        { t: "ET", juste: true, pourquoi: "Les deux membres sont vrais : la conjonction est vraie, et c'est même la formulation la plus informative." },
        { t: "OU", juste: true, pourquoi: "Un « ou » est vrai dès qu'un membre l'est, même si l'autre l'est aussi : $p ∧ q ⊨ p ∨ q$. Il est moins précis, pas faux." },
        { t: "Aucun des deux.", pourquoi: "Les deux conviennent, puisque les deux membres sont vrais." },
      ],
    },
    {
      id: "pr7",
      niveau: 2,
      notions: ["ou"],
      type: "nombre",
      question: "Dans un jeu de 20 cartes, 8 sont vertes, 6 sont petites et 3 sont vertes et petites. Combien de cartes sont vertes ou petites ?",
      reponse: 11,
      pourquoi: "Le « ou » est inclusif : on compte les cartes ayant au moins une des deux propriétés, et les 3 cartes qui ont les deux ne comptent qu'une fois : 8 + 6 − 3 = 11.",
    },
    {
      id: "pr8",
      niveau: 2,
      notions: ["refuter", "ou"],
      type: "vraifaux",
      affirmation: "Pour établir « $p$ ou $q$ », il suffit d'établir l'un des deux membres.",
      juste: true,
      pourquoi: "$p ⊨ p ∨ q$ et $q ⊨ p ∨ q$ : une disjonction est vraie dès que l'un de ses membres l'est.",
    },
    {
      id: "pr9",
      niveau: 2,
      notions: ["nier-pratique", "non"],
      type: "qcm",
      question: "Quelle est la négation de « *x* ≥ 5 » ?",
      options: [
        { t: "*x* < 5", juste: true, pourquoi: "Pour un réel, exactement un des cas <, =, > a lieu : « pas ≥ 5 » est « < 5 »." },
        { t: "*x* ≤ 5", pourquoi: "Pour *x* = 5, « *x* ≥ 5 » est vraie et « *x* ≤ 5 » aussi : ce ne sont pas des contradictoires." },
        { t: "*x* > 5", pourquoi: "Pour *x* = 4, « *x* ≥ 5 » et « *x* > 5 » sont fausses toutes les deux : ce ne sont pas des contradictoires." },
        { t: "*x* ≠ 5", pourquoi: "Pour *x* = 7, « *x* ≥ 5 » et « *x* ≠ 5 » sont vraies ensemble." },
      ],
    },
    {
      id: "pr10",
      niveau: 2,
      notions: ["nier-pratique", "non"],
      type: "qcm",
      question: "Quelle phrase est la négation de « Je mange toujours des fruits » ?",
      options: [
        { t: "Je ne mange pas toujours de fruits.", juste: true, pourquoi: "Il m'arrive de ne pas en manger : c'est le minimum nécessaire pour contredire « toujours »." },
        { t: "Je ne mange jamais de fruits.", pourquoi: "C'est la forme négative scolaire (toujours devient jamais), mais c'est le contraire, plus fort : les deux peuvent être fausses ensemble (j'en mange parfois)." },
        { t: "Je mange parfois des fruits.", pourquoi: "Elle est compatible avec « toujours » : celui qui en mange toujours en mange parfois." },
      ],
    },
    {
      id: "pr11",
      niveau: 2,
      notions: ["nier-pratique", "non"],
      type: "vraifaux",
      affirmation: "« 2 × 3 = 7 » est la négation de « 6 > 5 », puisque les deux phrases sont fausses.",
      juste: false,
      pourquoi: "« 6 > 5 » est vraie, et sa négation est « 6 ≤ 5 », qui est fausse. Deux phrases fausses ne sont pas la négation l'une de l'autre : la négation est une phrase construite à partir de l'autre, non une phrase quelconque de la bonne valeur.",
    },
    {
      id: "pr12",
      niveau: 2,
      notions: ["justif-table", "imp"],
      type: "qcm",
      question: "Dans la table de $→$, la ligne (V, V) donne V et la ligne (V, F) donne F. Si l'on mettait F sur les deux lignes où l'antécédent est faux, on obtiendrait :",
      options: [
        { t: "la conjonction $∧$.", juste: true, pourquoi: "La table serait V, F, F, F : c'est celle de $∧$." },
        { t: "la disjonction $∨$.", pourquoi: "$∨$ vaut V sur (F, V), ce que cette table interdirait." },
        { t: "le biconditionnel $↔$.", pourquoi: "$↔$ vaut V sur (F, F) et F sur (F, V) ; ce n'est pas deux F." },
        { t: "le ou exclusif $⊕$.", pourquoi: "$⊕$ vaut F sur (V, V), alors qu'ici cette ligne donne V." },
      ],
    },
    {
      id: "pr13",
      niveau: 2,
      notions: ["justif-table", "imp"],
      type: "vraifaux",
      affirmation: "La seule façon de réfuter « si $p$ alors $q$ » est d'exhiber un cas où $p$ est vrai et $q$ faux.",
      juste: true,
      pourquoi: "Si l'on ne trouve aucun tel cas (parce que $p$ est faux, ou parce que $q$ est vrai), il n'y a aucune réfutation : c'est ce qui justifie que l'implication ne soit fausse que sur la ligne (V, F).",
    },
    {
      id: "pr14",
      niveau: 2,
      notions: ["paradoxes", "imp"],
      type: "vraifaux",
      affirmation: "« Si tu as raison, alors je suis le pape » est vraie quand tu as tort.",
      juste: true,
      pourquoi: "L'antécédent est faux, donc l'implication est vraie : c'est ce qui permet de l'employer pour dire « tu as tort ». La ligne F → $q$ est déjà à l'œuvre dans la langue courante.",
    },
    {
      id: "pr15",
      niveau: 2,
      notions: ["conditions", "imp"],
      type: "formaliser",
      phrase: "Tu bois de l'époxy seulement si tu le regretteras.",
      dictionnaire: { p: "tu bois de l'époxy", q: "tu le regretteras" },
      attendue: "p → q",
    },
    {
      id: "pr16",
      niveau: 2,
      notions: ["cas-impl", "imp"],
      type: "qcm",
      question: "Pour l'énoncé « Si *n* est multiple de 4, alors *n* est multiple de 8 », le cas *n* = 3 est :",
      options: [
        { t: "un hors-sujet : la prémisse est fausse, le cas ne réfute rien.", juste: true, pourquoi: "3 n'est pas multiple de 4 : l'implication est vraie pour ce cas, qui ne dit rien pour ou contre l'énoncé." },
        { t: "un exemple : l'énoncé est vérifié.", pourquoi: "Un exemple suppose la prémisse et la conclusion vraies ; ici la prémisse est fausse." },
        { t: "un contre-exemple : 3 n'est pas multiple de 8.", pourquoi: "Un contre-exemple doit avoir la prémisse vraie. C'est *n* = 4 qui réfute l'énoncé." },
      ],
    },
    {
      id: "pr58",
      niveau: 2,
      notions: ["cas-impl", "imp"],
      type: "qcm",
      question: "Parmi ces quatre implications, laquelle est fausse ?",
      options: [
        { t: "5 est pair ⇒ 6 est impair", pourquoi: "L'antécédent (5 est pair) est faux : l'implication est vraie, F → F." },
        { t: "5 est pair ⇒ 6 est pair", pourquoi: "L'antécédent est faux, le conséquent vrai : l'implication est vraie, F → V." },
        { t: "5 est impair ⇒ 6 est pair", pourquoi: "Les deux sont vrais : l'implication est vraie, V → V." },
        { t: "5 est impair ⇒ 6 est impair", juste: true, pourquoi: "L'antécédent est vrai (5 est impair) et le conséquent faux (6 est pair) : c'est la seule ligne fausse, V → F." },
      ],
    },
    {
      id: "pr17",
      niveau: 2,
      notions: ["eq"],
      type: "vraifaux",
      affirmation: "Si $p ↔ q$ est vraie, alors $p$ est vraie.",
      juste: false,
      pourquoi: "$p ↔ q$ dit seulement que $p$ et $q$ ont la même valeur : avec $p$ et $q$ fausses, elle est vraie et $p$ est fausse.",
    },
    {
      id: "pr18",
      niveau: 2,
      notions: ["imp", "justif-table"],
      type: "qcm",
      question: "On suppose $p$ fausse. Pour quelles valeurs de $q$ la formule $q → p$ est-elle vraie ?",
      options: [
        { t: "Seulement pour $q$ faux.", juste: true, pourquoi: "$q → p$ est fausse quand $q$ est vrai et $p$ faux ; elle n'est vraie que si $q$ est faux." },
        { t: "Pour les deux valeurs de $q$.", pourquoi: "C'est le cas de $p → q$ (antécédent faux), pas de $q → p$ : ici $p$ est le conséquent." },
        { t: "Seulement pour $q$ vrai.", pourquoi: "Avec $q$ vrai et $p$ faux, $q → p$ est fausse." },
        { t: "Pour aucune valeur.", pourquoi: "Avec $q$ faux, l'antécédent est faux : l'implication est vraie." },
      ],
    },
    {
      id: "pr19",
      niveau: 2,
      notions: ["donc", "imp"],
      type: "vraifaux",
      affirmation: "En disant « si $p$ alors $q$ », on affirme que $p$ est vrai.",
      juste: false,
      pourquoi: "Un conditionnel n'affirme ni son antécédent ni son conséquent : il exclut seulement le cas $p$ vrai et $q$ faux. C'est « $p$, donc $q$ » qui affirme $p$.",
    },
    {
      id: "pr20",
      niveau: 2,
      notions: ["donc", "imp"],
      type: "evaluer",
      formule: "p → (q → r)",
      valuation: { p: false, q: false, r: false },
    },
    {
      id: "pr21",
      niveau: 2,
      notions: ["donc", "imp"],
      type: "evaluer",
      formule: "(p → q) → r",
      valuation: { p: false, q: false, r: false },
    },
    {
      id: "pr22",
      niveau: 2,
      notions: ["eq", "imp"],
      type: "qcm",
      question: "On suppose $p$ vraie. Pour quelles valeurs de $q$ la formule $p ↔ q$ est-elle vraie ?",
      options: [
        { t: "Seulement pour $q$ vrai.", juste: true, pourquoi: "Le biconditionnel est vrai quand les deux valeurs coïncident : avec $p$ vrai, $q$ doit être vrai." },
        { t: "Seulement pour $q$ faux.", pourquoi: "Ce serait $p ⊕ q$ : le ou exclusif exige des valeurs différentes." },
        { t: "Pour les deux valeurs de $q$.", pourquoi: "C'est le cas de $p ∨ q$ quand $p$ est vrai, pas de $p ↔ q$." },
      ],
    },
    {
      id: "pr61",
      niveau: 2,
      notions: ["et"],
      type: "qcm",
      question: "« 2 et 5 sont les solutions de l'équation (*x* − 2)(*x* − 5) = 0. » Que dit exactement cette phrase ?",
      options: [
        { t: "2 est solution, 5 est solution, et l'équation n'en a pas d'autre.", juste: true, pourquoi: "L'article « les » ajoute que la liste est complète : toute solution vaut 2 ou 5. Le « et » de la phrase énumère ; la conjonction qu'il cache a trois membres, et le dernier contient un « ou »." },
        { t: "2 est solution et 5 est solution.", pourquoi: "C'est vrai mais incomplet : « 2 et 5 sont des solutions » dirait cela ; « les solutions » dit en plus qu'il n'y en a pas d'autre." },
        { t: "2 est solution ou 5 est solution.", pourquoi: "C'est bien plus faible : la phrase affirme les deux, et que ce sont les seules." },
      ],
    },
    {
      id: "pr62",
      niveau: 2,
      notions: ["et"],
      type: "nombre",
      question: "Combien d'entiers compris entre 0 et 20 (bornes comprises) sont à la fois pairs et multiples de 5 ?",
      reponse: 3,
      pourquoi: "« Pair et multiple de 5 » est une conjonction : il faut les deux propriétés. Ce sont 0, 10 et 20. Les entiers pairs ou multiples de 5 seraient bien plus nombreux : 11 pairs et 5 multiples de 5, dont 3 communs, soit 13.",
    },
    {
      id: "pr63",
      niveau: 2,
      notions: ["ou", "refuter"],
      type: "qcm",
      question: "On sait que « *n* est pair ou *n* est multiple de 3 » est vraie, et que *n* est impair. Que peut-on conclure ?",
      options: [
        { t: "*n* est multiple de 3.", juste: true, pourquoi: "La disjonction est vraie et son premier membre est faux : le second est forcément vrai. C'est le syllogisme disjonctif." },
        { t: "*n* n'est pas multiple de 3.", pourquoi: "Ce serait le cas si la disjonction était fausse ; elle est vraie, donc l'un de ses membres au moins l'est." },
        { t: "Rien.", pourquoi: "Une disjonction vraie dont un membre est faux force l'autre : on conclut que *n* est multiple de 3." },
      ],
    },
    {
      id: "pr74",
      niveau: 2,
      notions: ["et", "refuter"],
      type: "vraifaux",
      affirmation: "Si « *n* est pair et *n* est multiple de 3 » est fausse et que *n* est pair, alors *n* n'est pas multiple de 3.",
      juste: true,
      pourquoi: "Une conjonction n'est fausse que si l'une de ses composantes l'est au moins. Ici la première est vraie : c'est donc la seconde qui est fausse.",
    },
    {
      id: "pr64",
      niveau: 2,
      notions: ["eq", "imp"],
      type: "qcm",
      question: "Sur quelle ligne de leurs tables $p → q$ et $p ↔ q$ diffèrent-elles ?",
      options: [
        { t: "$p$ faux, $q$ vrai.", juste: true, pourquoi: "$p → q$ y est vraie, puisque son antécédent est faux ; $p ↔ q$ y est fausse, puisque les deux valeurs diffèrent." },
        { t: "$p$ vrai, $q$ faux.", pourquoi: "Les deux formules y sont fausses." },
        { t: "$p$ faux, $q$ faux.", pourquoi: "Les deux y sont vraies : $→$ parce que l'antécédent est faux, $↔$ parce que les deux valeurs sont les mêmes." },
        { t: "$p$ vrai, $q$ vrai.", pourquoi: "Les deux y sont vraies." },
      ],
    },
    {
      id: "pr65",
      niveau: 2,
      notions: ["reciproque", "imp"],
      type: "qcm",
      question: "On sait que « s'il a plu cette nuit, la pelouse est mouillée » est vraie. Ce matin, la pelouse est sèche. Que peut-on conclure ?",
      options: [
        { t: "Il n'a pas plu cette nuit.", juste: true, pourquoi: "C'est le modus tollens : s'il avait plu, la pelouse serait mouillée ; elle ne l'est pas, donc il n'a pas plu. On applique la contraposée « si la pelouse est sèche, il n'a pas plu »." },
        { t: "Il a plu cette nuit.", pourquoi: "S'il avait plu, la pelouse serait mouillée, d'après l'implication : elle est sèche, ce qui exclut la pluie." },
        { t: "Rien : l'implication ne dit rien quand la pelouse est sèche.", pourquoi: "Elle dit quelque chose : elle exclut le cas « il a plu et la pelouse est sèche ». C'est quand la pelouse est mouillée, ou quand il n'a pas plu, qu'elle ne permet aucune conclusion." },
      ],
    },
    {
      id: "c12",
      niveau: 3,
      notions: ["sauf-si"],
      type: "formaliser",
      phrase: "Nous irons à la plage à moins qu'il ne pleuve.",
      dictionnaire: { p: "il pleut", q: "nous allons à la plage" },
      attendue: "¬p → q",
    },
    {
      id: "c13",
      niveau: 3,
      notions: ["sauf-si", "ou"],
      type: "formaliser",
      phrase: "Dépêche-toi, sinon tu seras en retard.",
      dictionnaire: { p: "tu te dépêches", q: "tu es en retard" },
      attendue: "¬p → q",
    },
    {
      id: "c14",
      niveau: 3,
      notions: ["ni-ni", "non"],
      type: "formaliser",
      phrase: "Ni Ali ni Sara ne viendront.",
      dictionnaire: { p: "Ali viendra", q: "Sara viendra" },
      attendue: "¬p ∧ ¬q",
    },
    {
      id: "c15",
      niveau: 3,
      notions: ["ni-ni", "nand"],
      type: "formaliser",
      phrase: "Ali et Sara ne viendront pas tous les deux.",
      dictionnaire: { p: "Ali viendra", q: "Sara viendra" },
      attendue: "¬(p ∧ q)",
    },
    {
      id: "c18",
      niveau: 3,
      notions: ["eq", "conditions"],
      type: "formaliser",
      phrase: "Un entier est pair si et seulement si son carré est pair.",
      dictionnaire: { p: "l'entier est pair", q: "son carré est pair" },
      attendue: "p ↔ q",
    },
    {
      id: "c19",
      niveau: 3,
      notions: ["xor", "eq"],
      type: "equivalence",
      a: "p ⊕ q",
      b: "¬(p ↔ q)",
    },
    {
      id: "c20",
      niveau: 3,
      notions: ["reciproque", "imp"],
      type: "equivalence",
      a: "p → q",
      b: "q → p",
    },
    {
      id: "c21",
      niveau: 3,
      notions: ["reciproque"],
      type: "equivalence",
      a: "p → q",
      b: "¬q → ¬p",
    },
    {
      id: "c22",
      niveau: 3,
      notions: ["reciproque"],
      type: "equivalence",
      a: "q → p",
      b: "¬p → ¬q",
    },
    {
      id: "c26",
      niveau: 3,
      notions: ["ni-ni", "non"],
      type: "equivalence",
      a: "¬p ∧ ¬q",
      b: "¬p ∨ ¬q",
    },
    {
      id: "c28",
      niveau: 3,
      notions: ["paradoxes", "imp"],
      type: "statut",
      formule: "p → (q → p)",
    },
    {
      id: "c29",
      niveau: 3,
      notions: ["paradoxes"],
      type: "statut",
      formule: "(p → q) ∨ (q → p)",
    },
    {
      id: "c30",
      niveau: 3,
      notions: ["constantes", "paradoxes"],
      type: "statut",
      formule: "⊥ → p",
    },
    {
      id: "c32",
      niveau: 3,
      notions: ["constantes", "et"],
      type: "equivalence",
      a: "p ∧ ⊤",
      b: "p",
    },
    {
      id: "c33",
      niveau: 3,
      notions: ["constantes", "ou"],
      type: "equivalence",
      a: "p ∨ ⊥",
      b: "p",
    },
    {
      id: "c34",
      niveau: 3,
      notions: ["xor", "vfonct"],
      type: "evaluer",
      formule: "p ⊕ q ⊕ r",
      valuation: { p: true, q: true, r: true },
    },
    {
      id: "c40",
      niveau: 3,
      notions: ["conditions"],
      type: "qcm",
      question: "« Le train partira seulement si tous les voyageurs sont montés. » Quelle formule exprime cette phrase ? ($p$ = « le train part », $q$ = « tous les voyageurs sont montés »)",
      options: [
        { t: "$p → q$", juste: true, pourquoi: "« Seulement si » introduit une condition nécessaire : si le train part, alors tous sont montés." },
        { t: "$q → p$", pourquoi: "Ce serait « le train partira si tous les voyageurs sont montés » : on aurait renversé la direction." },
        { t: "$p ↔ q$", pourquoi: "Ce serait « si et seulement si » ; la phrase ne dit pas que le départ est assuré quand tous sont montés." },
      ],
    },
    {
      id: "c41",
      niveau: 3,
      notions: ["sauf-si"],
      type: "qcm",
      question: "« Il neigera sauf si la température monte. » Parmi ces formules ($p$ = « il neige », $q$ = « la température monte »), laquelle est la lecture standard ?",
      options: [
        { t: "$¬q → p$", juste: true, pourquoi: "« Sauf si $q$ » : si ce n'est pas $q$, alors $p$. Elle équivaut à $q ∨ p$." },
        { t: "$q → ¬p$", pourquoi: "C'est une lecture renforcée tronquée : elle dit que si la température monte, il ne neige pas, ce que la phrase n'affirme pas dans la lecture standard." },
        { t: "$p → ¬q$", pourquoi: "Elle est équivalente à $q → ¬p$ : même défaut." },
      ],
    },
    {
      id: "c42",
      niveau: 3,
      notions: ["sauf-si", "ou-excl"],
      type: "vraifaux",
      affirmation: "La lecture standard de « $p$ à moins que $q$ » est équivalente à $p ∨ q$.",
      juste: true,
      pourquoi: "$¬q → p$ est fausse seulement quand $q$ est faux et $p$ faux, comme $p ∨ q$. La nuance qu'on entend parfois (« et si $q$, alors pas $p$ ») relève de la lecture renforcée $p ⊕ q$.",
    },
    {
      id: "c46",
      niveau: 3,
      notions: ["non-vf"],
      type: "vraifaux",
      affirmation: "« Marie croit que $p$ » est vraie dès que $p$ est vraie.",
      juste: false,
      pourquoi: "Marie peut ignorer $p$, ou croire une chose fausse. La valeur de « Marie croit que $p$ » ne se déduit pas de celle de $p$ : « croit que » n'est pas vérifonctionnel.",
    },
    {
      id: "c47",
      niveau: 3,
      notions: ["non-vf", "vfonct"],
      type: "qcm",
      question: "Pourquoi « La route est mouillée parce qu'il a plu » n'est-elle pas décrite par une table de vérité ?",
      options: [
        { t: "Quand les deux phrases sont vraies, le tout peut être vrai ou faux selon le lien réel entre elles.", juste: true, pourquoi: "La ligne V, V de la table n'a pas de valeur unique : elle dépend du lien causal, absent de la table." },
        { t: "Parce que « parce que » est une conjonction déguisée.", pourquoi: "Si c'était une conjonction, la phrase serait vraie dès que les deux sont vraies ; ce n'est pas le cas." },
        { t: "Parce que la pluie n'est pas une proposition.", pourquoi: "« Il a plu » est un énoncé vrai ou faux : c'est bien une proposition." },
      ],
    },
    {
      id: "c49",
      niveau: 3,
      notions: ["causalite", "paradoxes"],
      type: "qcm",
      question: "Que vaut, au sens de l'implication matérielle, « S'il pleut, alors 2 + 2 = 4 » ?",
      options: [
        { t: "Vraie, quelle que soit la météo.", juste: true, pourquoi: "Le conséquent est vrai : le vrai est impliqué par tout. Aucun lien entre la pluie et l'arithmétique n'est exigé." },
        { t: "Fausse, car la pluie ne cause pas l'arithmétique.", pourquoi: "C'est confondre l'implication avec la causalité, que la table ignore." },
        { t: "Vraie seulement s'il pleut.", pourquoi: "Le conséquent étant vrai, la phrase est vraie qu'il pleuve ou non." },
      ],
    },
    {
      id: "sy8",
      niveau: 3,
      notions: [
        "signes-imp"
      ],
      type: "vraifaux",
      affirmation: "Le signe ⊃ a le même sens dans un cours de logique de style Russell et dans un cours de théorie des ensembles.",
      juste: false,
      pourquoi: "En logique, p ⊃ q est une implication, avec les mêmes valeurs que $p → q$. En théorie des ensembles, A ⊃ B est l'inclusion renversée : B est une partie de A, soit « si x est dans B, alors x est dans A ». La flèche de l'implication va de A vers B dans le premier cas et de B vers A dans le second."
    },
    {
      id: "sy10",
      niveau: 3,
      notions: [
        "signes-eq"
      ],
      type: "vraifaux",
      affirmation: "Pour dire que $p ∧ q$ et $q ∧ p$ sont équivalentes, on peut écrire « p ∧ q = q ∧ p », puisque = est le signe de l'égalité.",
      juste: false,
      pourquoi: "Le signe = affirme l'identité de deux objets, et les deux formules sont deux écritures différentes. L'équivalence logique s'écrit $p ∧ q ≡ q ∧ p$. L'égalité n'est correcte qu'entre des valeurs : v($p ∧ q$) = v($q ∧ p$)."
    },
    {
      id: "sy11",
      niveau: 3,
      notions: [
        "signes-eq"
      ],
      type: "qcm",
      question: "Dans un livre ancien, tu lis « ¬(p ≡ q) ∨ r ». Comment le lire ?",
      options: [
        {
          t: "Comme $¬(p ↔ q) ∨ r$ : ici ≡ est le connecteur du biconditionnel, puisqu'il est à l'intérieur d'une formule.",
          juste: true,
          pourquoi: "Un signe qui s'écrit sous une négation et avant un ∨ est un connecteur. Chez Russell et Whitehead, ≡ est le biconditionnel."
        },
        {
          t: "Comme une affirmation sur $p$ et $q$ : « $p$ est logiquement équivalente à $q$ ».",
          pourquoi: "Une relation du métalangage ne se trouve jamais à l'intérieur d'une formule ni sous un connecteur."
        },
        {
          t: "Comme une faute d'écriture : ≡ ne peut jamais servir de connecteur.",
          pourquoi: "Chez Russell, Whitehead et d'autres, il le fait. Le lecteur doit s'adapter aux conventions du livre."
        },
        {
          t: "Comme l'égalité de $p$ et de $q$.",
          pourquoi: "L'égalité s'écrit =, et ne note pas un biconditionnel."
        }
      ]
    },
    {
      id: "sy13",
      niveau: 3,
      notions: [
        "signes-ou"
      ],
      type: "qcm",
      question: "« Ou bien tu viens, ou bien tu m'appelles. » Si rien n'interdit de faire les deux, quelle formalisation est la plus fidèle ?",
      options: [
        {
          t: "$p ∨ q$",
          juste: true,
          pourquoi: "Le « ou bien » du français n'est pas toujours exclusif : ici, venir et appeler restent compatibles, donc le ou inclusif convient."
        },
        {
          t: "$p ⊕ q$",
          pourquoi: "Ce serait imposer que tu fasses exactement l'un des deux. Le « ou bien » invite à cette lecture, mais le contexte ne l'impose pas."
        },
        {
          t: "$p ↔ q$",
          pourquoi: "Ce serait dire que tu viens exactement quand tu appelles : ce n'est pas le sens."
        },
        {
          t: "$p ↑ q$",
          pourquoi: "Ce serait dire « pas les deux », ce qui revient à exclure d'avoir fait les deux, sans exiger de faire l'un d'eux."
        }
      ]
    },
    {
      id: "sy16",
      niveau: 3,
      notions: [
        "sheffer-barre"
      ],
      type: "qcm",
      question: "En langage C, que calcule l'opérateur « a | b » sur des bits ?",
      options: [
        {
          t: "Un ou (a ∨ b).",
          juste: true,
          pourquoi: "En C, | est le ou bit à bit. Le non-et de Sheffer se programme avec un ET suivi d'un NON."
        },
        {
          t: "Un non-et, comme la barre de Sheffer.",
          pourquoi: "Le même trait vertical n'y a pas ce sens : le C ne parle pas de Sheffer."
        },
        {
          t: "Un ou exclusif.",
          pourquoi: "Le ou exclusif bit à bit est « ^ »."
        },
        {
          t: "Un et.",
          pourquoi: "Le et bit à bit est « & »."
        }
      ]
    },
    {
      id: "sy17",
      niveau: 3,
      notions: [
        "sheffer-barre"
      ],
      type: "vraifaux",
      affirmation: "Dans l'article de Sheffer (1913), la barre « | » note le non-et, comme dans l'usage moderne.",
      juste: false,
      pourquoi: "Dans sa version d'origine, Sheffer note plutôt par la barre le « ni… ni » (le non-ou). L'usage moderne a réservé « | » ou $↑$ au non-et et la flèche $↓$ au non-ou ; d'où l'importance de vérifier la table dans un livre ancien."
    },
    {
      id: "sy19",
      niveau: 3,
      notions: [
        "constantes-notations"
      ],
      type: "vraifaux",
      affirmation: "La ligne « 0 0 » d'une table de vérité de manuel d'informatique correspond à la ligne « F F » de nos tables.",
      juste: true,
      pourquoi: "0 y note le faux et 1 le vrai : c'est la même valuation. Seul l'ordre des lignes change souvent d'un livre à l'autre, car les manuels d'informatique commencent par la ligne tout à 0."
    },
    {
      id: "pr23",
      niveau: 3,
      notions: ["syntaxe", "imp"],
      type: "qcm",
      question: "Parmi ces énoncés, lequel **affirme** que *n* vaut 4 ?",
      options: [
        { t: "« *n* = 4, donc *n* est pair. »", juste: true, pourquoi: "« Donc » affirme la prémisse et la conclusion, et le lien de l'une à l'autre." },
        { t: "« Si *n* = 4, alors *n* est pair. »", pourquoi: "Un conditionnel n'affirme pas son antécédent : il reste vrai pour *n* = 3." },
        { t: "« *n* est pair seulement si *n* = 4. »", pourquoi: "Elle dit que *n* = 4 est nécessaire pour être pair (ce qui est faux pour *n* = 6), et n'affirme pas que *n* vaut 4." },
      ],
    },
    {
      id: "pr24",
      niveau: 3,
      notions: ["donc"],
      type: "vraifaux",
      affirmation: "L'énoncé « *n* est impair, donc *n* est premier » est une proposition fausse.",
      juste: false,
      pourquoi: "« Donc » ne fabrique pas une proposition : c'est un raisonnement, qu'on dit correct ou incorrect, non vrai ou faux. Celui-ci est incorrect (9 est impair sans être premier). On ne sait d'ailleurs pas en former la négation.",
    },
    {
      id: "pr25",
      niveau: 3,
      notions: ["donc", "signes-imp"],
      type: "qcm",
      question: "Une copie écrit « *x*² = 4 ⇒ *x* = 2 » pour passer d'une ligne à la suivante. Que peut-on lui reprocher ?",
      options: [
        { t: "Lue comme une implication, elle est fausse (*x* = −2 la réfute) ; lue comme un « donc », le raisonnement est incorrect.", juste: true, pourquoi: "Dans les deux lectures, l'étape n'est pas valable : de *x*² = 4 on ne tire pas *x* = 2." },
        { t: "Rien : la flèche ⇒ signifie toujours « donc ».", pourquoi: "Selon les textes, ⇒ est un connecteur, un signe du métalangage ou un « donc » ; et l'étape est ici fausse dans chacune des lectures." },
        { t: "La flèche devrait être ↔, car les deux membres ont la même valeur.", pourquoi: "Ils n'ont pas la même valeur pour *x* = −2 : *x*² = 4 est vraie, *x* = 2 est fausse." },
      ],
    },
    {
      id: "pr26",
      niveau: 3,
      notions: ["donc", "paradoxes"],
      type: "vraifaux",
      affirmation: "« Faux implique faux » est vraie parce qu'on part du faux pour aller vers le faux par un chemin cohérent.",
      juste: false,
      pourquoi: "Cette justification confond l'implication, qu'on évalue ligne par ligne, avec une déduction qu'on suivrait. F → F est vraie parce que la seule ligne fausse de la table est V → F.",
    },
    {
      id: "pr27",
      niveau: 3,
      notions: ["ou-langue", "sauf-si"],
      type: "formaliser",
      phrase: "Répare ta voiture, ou tu seras en panne.",
      dictionnaire: { p: "tu répares ta voiture", q: "tu seras en panne" },
      attendue: "¬p → q",
    },
    {
      id: "pr28",
      niveau: 3,
      notions: ["ou-langue", "ou"],
      type: "qcm",
      question: "« Les heures effectuées les week-ends ou les jours fériés sont majorées. » Un samedi, jour de l'an, la majoration est-elle due ?",
      options: [
        { t: "Oui : le « ou » est inclusif, et le jour est à la fois un week-end et un férié.", juste: true, pourquoi: "Le contexte et l'intention du texte imposent l'inclusif : les deux membres vrais rendent la phrase vraie." },
        { t: "Non : le « ou » est exclusif, il ne faut pas les deux.", pourquoi: "Un employeur qui lirait ainsi refuserait de payer ce samedi, ce qui trahirait l'intention du texte." },
        { t: "On ne peut pas savoir, la logique ne tranche pas.", pourquoi: "La logique donne la lecture standard, $∨$ ; l'exclusif est un autre connecteur que rien n'impose ici." },
      ],
    },
    {
      id: "pr29",
      niveau: 3,
      notions: ["ou-langue", "et"],
      type: "vraifaux",
      affirmation: "« Si (*x* − 1)(*x* − 3) = 0, alors *x* = 1 ou *x* = 2 ou *x* = 3 » est fausse, parce que *x* = 2 n'est pas solution.",
      juste: false,
      pourquoi: "La disjonction est vraie dès que l'un de ses membres l'est : si (*x* − 1)(*x* − 3) = 0, alors *x* = 1 ou *x* = 3, donc aussi « *x* = 1 ou *x* = 2 ou *x* = 3 ». On peut toujours ajouter une alternative ; la phrase est vraie, seulement moins précise.",
    },
    {
      id: "pr30",
      niveau: 3,
      notions: ["ou-langue", "ou"],
      type: "qcm",
      question: "On veut une proposition vraie : « 4 est pair … 4 est multiple de 3 ». Que peut-on écrire ?",
      options: [
        { t: "OU seulement.", juste: true, pourquoi: "4 est pair (vrai) et 4 n'est pas multiple de 3 (faux) : la disjonction est vraie, la conjonction fausse." },
        { t: "ET seulement.", pourquoi: "La conjonction est fausse : 4 n'est pas multiple de 3." },
        { t: "ET et OU conviennent tous deux.", pourquoi: "Ils conviendraient si les deux membres étaient vrais ; ici le second est faux." },
      ],
    },
    {
      id: "pr31",
      niveau: 3,
      notions: ["refuter", "et"],
      type: "qcm",
      question: "Pour réfuter « pour tout nombre *x* supérieur à 1, *x* > 0 **et** *x* < 5 », que faut-il exhiber ?",
      options: [
        { t: "Un *x* supérieur à 1 qui rend au moins l'une des deux composantes fausse, par exemple *x* = 7.", juste: true, pourquoi: "Une conjonction est fausse dès qu'une de ses composantes l'est : avec *x* = 7, *x* > 0 est vraie mais *x* < 5 est fausse." },
        { t: "Un *x* supérieur à 1 qui rend les deux composantes fausses.", pourquoi: "C'est trop demander : il suffit qu'une des deux soit fausse (et d'ailleurs aucun *x* > 1 ne rend *x* > 0 fausse)." },
        { t: "Un *x* inférieur ou égal à 1.", pourquoi: "Un tel *x* est hors-sujet : il ne vérifie pas la prémisse « *x* supérieur à 1 » et ne peut rien réfuter." },
      ],
    },
    {
      id: "pr32",
      niveau: 3,
      notions: ["et", "mais"],
      type: "qcm",
      question: "Pourquoi formaliser « Cette chemise est verte et rouge » par $p ∧ q$ ($p$ = « la chemise est verte », $q$ = « la chemise est rouge ») est-il risqué ?",
      options: [
        { t: "Parce que la formule se lit « entièrement verte et entièrement rouge », donc contradictoire, alors que la phrase peut être vraie (un col vert, des manches rouges).", juste: true, pourquoi: "Ici le « et » répartit sur des parties ; il faut des lettres plus fines ou renoncer à la formalisation propositionnelle." },
        { t: "Parce que $∧$ n'est pas commutatif.", pourquoi: "$∧$ est commutatif : $p ∧ q$ et $q ∧ p$ ont la même table." },
        { t: "Parce que « et » n'est jamais une conjonction.", pourquoi: "« Et » est très souvent une conjonction ; c'est cet emploi réparti qui fait difficulté." },
      ],
    },
    {
      id: "pr33",
      niveau: 3,
      notions: ["nier-pratique"],
      type: "vraifaux",
      affirmation: "« *f* n'est pas croissante » signifie « *f* est décroissante ».",
      juste: false,
      pourquoi: "La fonction *x* ↦ *x*² sur [−1 ; 1] décroît puis croît : elle n'est ni croissante ni décroissante. Contraire et négation diffèrent.",
    },
    {
      id: "pr34",
      niveau: 3,
      notions: ["nier-pratique", "non"],
      type: "formaliser",
      phrase: "Ce meuble n'est pas indémontable.",
      dictionnaire: { p: "ce meuble est démontable" },
      attendue: "¬¬p",
    },
    {
      id: "pr35",
      niveau: 3,
      notions: ["justif-table", "imp"],
      type: "qcm",
      question: "En rangeant les valeurs F < V, quand $p → q$ est-elle vraie ?",
      options: [
        { t: "Quand la valeur de $p$ est inférieure ou égale à celle de $q$.", juste: true, pourquoi: "V → F est la seule ligne où la valeur de $p$ dépasse celle de $q$ ; dans les trois autres, elle est inférieure ou égale." },
        { t: "Quand la valeur de $p$ est supérieure ou égale à celle de $q$.", pourquoi: "Ce serait l'implication renversée $q → p$." },
        { t: "Quand les deux valeurs sont égales.", pourquoi: "Ce serait le biconditionnel $↔$." },
      ],
    },
    {
      id: "pr36",
      niveau: 3,
      notions: ["cas-impl", "imp"],
      type: "vraifaux",
      affirmation: "Un seul cas où la prémisse et la conclusion sont vraies suffit à établir qu'une implication est vraie pour tous les entiers.",
      juste: false,
      pourquoi: "Un exemple ne prouve pas : « si *n* est pair, alors *n* est multiple de 4 » est vérifiée par *n* = 4 et réfutée par *n* = 6. Seul un contre-exemple décide, et aucun contre-exemple n'est exclu par un exemple.",
    },
    {
      id: "pr37",
      niveau: 3,
      notions: ["cas-impl", "imp"],
      type: "qcm",
      question: "Un circuit à deux interrupteurs S et T donne l'état de deux lampes. (S0, T0) : L1 éteinte, L2 éteinte ; (S0, T1) : L1 allumée, L2 éteinte ; (S1, T0) : L1 allumée, L2 allumée ; (S1, T1) : L1 allumée, L2 allumée. Quel cas est un contre-exemple de la conjecture « si L1 est allumée, alors L2 est allumée » ?",
      options: [
        { t: "(S0, T1)", juste: true, pourquoi: "L1 est allumée (prémisse vraie) et L2 éteinte (conclusion fausse)." },
        { t: "(S0, T0)", pourquoi: "L1 est éteinte : la prémisse est fausse, c'est un hors-sujet." },
        { t: "(S1, T0)", pourquoi: "Les deux lampes sont allumées : c'est un exemple." },
        { t: "(S1, T1)", pourquoi: "Les deux lampes sont allumées : c'est un exemple." },
      ],
    },
    {
      id: "pr38",
      niveau: 3,
      notions: ["impl-libre", "imp"],
      type: "vraifaux",
      affirmation: "Pour l'entier fixé *n* = 4, l'implication « *n* est impair → *n* est premier » est vraie.",
      juste: true,
      pourquoi: "L'antécédent « 4 est impair » est faux : l'implication est vraie (F → F), bien que 4 ne soit pas premier. Pour *n* = 15, au contraire, V → F la rend fausse.",
    },
    {
      id: "pr39",
      niveau: 3,
      notions: ["nier-cond", "imp"],
      type: "qcm",
      question: "Quelle est la négation de « Si Paul est coupable, alors il a avoué » ?",
      options: [
        { t: "Paul est coupable et il n'a pas avoué.", juste: true, pourquoi: "$¬(p → q) ≡ p ∧ ¬q$ : on réfute un conditionnel par un cas où l'antécédent est vrai et le conséquent faux." },
        { t: "Si Paul est coupable, alors il n'a pas avoué.", pourquoi: "$p → ¬q$ est vraie dès que $p$ est faux, alors que la négation de $p → q$ est alors fausse." },
        { t: "Si Paul n'est pas coupable, alors il n'a pas avoué.", pourquoi: "C'est l'inverse $¬p → ¬q$ : elle ne nie rien." },
        { t: "Paul est innocent et il a avoué.", pourquoi: "Avec $p$ faux, $p → q$ est vraie : cette phrase ne la contredit pas." },
      ],
    },
    {
      id: "pr40",
      niveau: 3,
      notions: ["nier-cond", "imp"],
      type: "equivalence",
      a: "¬(¬p → q)",
      b: "¬p ∧ ¬q",
      explication: "$¬p → q$ équivaut à $p ∨ q$ ; sa négation est $¬p ∧ ¬q$ : « ni le majordome ni le jardinier n'est coupable ».",
    },
    {
      id: "pr41",
      niveau: 3,
      notions: ["nier-cond", "imp"],
      type: "equivalence",
      a: "p → ¬q",
      b: "¬(p → q)",
      explication: "Elles diffèrent quand $p$ est faux : $p → ¬q$ est vraie et $¬(p → q)$ est fausse.",
    },
    {
      id: "pr42",
      niveau: 3,
      notions: ["seul-connecteur"],
      type: "vraifaux",
      affirmation: "Avec le seul connecteur $¬$, on peut former une formule équivalente à $p ∧ q$.",
      juste: false,
      pourquoi: "$¬$ est unaire : il ne combine pas deux lettres. Une formule bâtie avec $¬$ seul ne contient qu'une seule lettre.",
    },
    {
      id: "pr43",
      niveau: 3,
      notions: ["seul-connecteur", "xor"],
      type: "nombre",
      question: "Combien de connecteurs différents, parmi $¬$, $∧$, $∨$, $→$ et $↔$, faut-il au minimum pour écrire une formule équivalente à $p ⊕ q$ ?",
      reponse: 2,
      pourquoi: "Deux suffisent : $p ⊕ q ≡ ¬(p ↔ q)$. Un seul ne suffit pas : $∧$, $∨$, $→$ et $↔$ donnent V quand toutes leurs lettres sont V, alors que $p ⊕ q$ est faux avec $p$ et $q$ vrais ; et $¬$, unaire, ne peut pas combiner $p$ et $q$.",
    },
    {
      id: "pr44",
      niveau: 3,
      notions: ["signes-imp", "signes-eq"],
      type: "qcm",
      question: "Dans un cours de mathématiques, que peut signifier « P ⇒ Q » ?",
      options: [
        { t: "Selon le texte : l'implication-connecteur, l'« entraîne » du métalangage, ou un simple « donc ».", juste: true, pourquoi: "Le signe ⇒ n'a pas de sens unique : il faut regarder ce qu'il relie et comment on s'en sert." },
        { t: "Toujours le connecteur $→$.", pourquoi: "Beaucoup de cours le réservent au métalangage ou l'emploient comme un « donc »." },
        { t: "Toujours la conséquence sémantique $⊨$.", pourquoi: "$⊨$ a son propre signe ; ⇒ ne parle pas de valuations." },
      ],
    },
    {
      id: "pr45",
      niveau: 3,
      notions: ["ecritures"],
      type: "vraifaux",
      affirmation: "Écrire « $p$ ET $q$ » en majuscules signale qu'on parle du connecteur $∧$ et non du mot de la langue.",
      juste: true,
      pourquoi: "C'est une convention de lecture : les majuscules distinguent le connecteur du « et » minuscule, qui peut avoir d'autres sens.",
    },
    {
      id: "pr46",
      niveau: 3,
      notions: ["non-vf"],
      type: "vraifaux",
      affirmation: "Si $p$ est une phrase vraie, « il est nécessaire que $p$ » est toujours vraie.",
      juste: false,
      pourquoi: "« Molière est né à Paris » est vraie, mais n'est pas nécessairement vraie : il aurait pu naître ailleurs. « Il est nécessaire que » n'est pas vérifonctionnel.",
    },
    {
      id: "pr47",
      niveau: 3,
      notions: ["non-vf", "causalite"],
      type: "vraifaux",
      affirmation: "« Le prince a été malheureux parce qu'il est né sous telle constellation » est vraie dès que ses deux parties sont vraies.",
      juste: false,
      pourquoi: "Une causale exige les deux parties vraies **et** un lien de cause ; les deux parties peuvent être vraies sans que le malheur vienne de la naissance. « Parce que » n'est pas vérifonctionnel.",
    },
    {
      id: "pr48",
      niveau: 3,
      notions: ["ou-excl", "ou-langue"],
      type: "vraifaux",
      affirmation: "Chez Boole, le « ou » qui réunit deux classes est d'abord un ou exclusif.",
      juste: true,
      pourquoi: "Sa loi de base est l'addition de classes sans élément commun : « les *x* sont des *y* ou des *z* » signifie à la rigueur « *y* sans *z*, ou *z* sans *y* ». Le ou inclusif s'est imposé ensuite.",
    },
    {
      id: "pr66",
      niveau: 3,
      notions: ["paradoxes", "donc"],
      type: "vraifaux",
      affirmation: "De la prémisse fausse « Paris est en Italie », on peut déduire validement n'importe quelle conclusion.",
      juste: false,
      pourquoi: "L'implication « si Paris est en Italie, alors 2 + 2 = 5 » est vraie, puisque son antécédent est faux ; mais l'argument « Paris est en Italie, donc 2 + 2 = 5 » n'est pas valide : on peut concevoir un cas où Paris serait en Italie et où 2 + 2 ne ferait toujours pas 5. On ne peut tout déduire que de prémisses contradictoires, vraies dans aucun cas.",
    },
    {
      id: "pr67",
      niveau: 3,
      notions: ["nier-pratique"],
      type: "qcm",
      question: "Pierre remarque qu'une fonction *f* vérifie *f*(0) = 4 et *f*(1) = 3, et il conclut : « *f* est décroissante. » Que vaut son raisonnement ?",
      options: [
        { t: "Ces deux valeurs prouvent seulement que *f* n'est pas croissante ; pour « décroissante », il faudrait comparer tous les couples de valeurs.", juste: true, pourquoi: "« *f* est croissante » dit que, pour tous *x* ≤ *y*, *f*(*x*) ≤ *f*(*y*). Sa négation demande un seul couple *x* ≤ *y* avec *f*(*x*) > *f*(*y*), et (0, 1) en est un. Mais « décroissante » est un autre énoncé universel, que deux valeurs ne prouvent pas." },
        { t: "Il est correct : la valeur baisse entre 0 et 1.", pourquoi: "Deux valeurs ne disent rien des autres : *f* peut remonter ensuite, par exemple avec *f*(2) = 10. « Pas croissante » n'est pas « décroissante »." },
        { t: "Il ne prouve rien du tout sur *f*.", pourquoi: "Il prouve quelque chose : *f* n'est pas croissante, puisque 0 ≤ 1 et *f*(0) > *f*(1). C'est la conclusion « décroissante » qui va trop loin." },
      ],
      explication: "Bonne méthode : établis d'abord que « *f* n'est pas croissante » est la négation de « *f* est croissante » ; puis demande-toi si elle équivaut à « *f* est décroissante ». Le contre-exemple *x* ↦ *x*² sur [−1 ; 1] montre que non.",
    },
    {
      id: "pr68",
      niveau: 3,
      notions: ["cas-impl", "reciproque"],
      type: "qcm",
      plusieurs: true,
      question: "Règle d'un tournoi : « Tous les joueurs de l'équipe A portent un maillot vert. » Lesquelles de ces conclusions sont sûres ?",
      options: [
        { t: "Un joueur porte un maillot blanc : il n'est pas de l'équipe A.", juste: true, pourquoi: "S'il était de l'équipe A, il porterait un maillot vert. Il n'en porte pas : il n'est donc pas de l'équipe A (modus tollens)." },
        { t: "Un joueur porte un maillot vert : il est de l'équipe A.", pourquoi: "La règle ne dit pas que seuls les joueurs de A portent du vert : un joueur d'une autre équipe peut en porter. Conclure serait affirmer le conséquent." },
        { t: "Un joueur de l'équipe B ne porte pas de maillot vert.", pourquoi: "La règle ne dit rien des autres équipes : pour un joueur de B, c'est un hors-sujet, qui ne permet aucune conclusion. Conclure serait nier l'antécédent." },
        { t: "Un joueur de l'équipe A a enfilé un coupe-vent : il porte un maillot vert dessous.", juste: true, pourquoi: "La prémisse est vraie pour lui : la règle s'applique, que le maillot se voie ou non (modus ponens)." },
      ],
    },
    {
      id: "pr69",
      niveau: 3,
      notions: ["cas-impl", "imp"],
      type: "qcm",
      question: "Un circuit a deux interrupteurs, S (positions S0, S1) et T (positions T0, T1). La lampe L2 n'est allumée qu'en (S1, T0) et en (S1, T1) ; la lampe L4 ne l'est qu'en (S0, T1). Que penser de la conjecture « si L4 est allumée, alors L2 est allumée » ?",
      options: [
        { t: "Elle est fausse : en (S0, T1), L4 est allumée et L2 éteinte.", juste: true, pourquoi: "C'est un contre-exemple : prémisse vraie, conclusion fausse. Aucun cas n'en est un exemple (les deux lampes ne sont jamais allumées ensemble), mais l'absence d'exemple ne compte pas : seul le contre-exemple décide." },
        { t: "Elle est vraie : aucun cas ne montre L4 et L2 allumées ensemble, donc rien ne la contredit.", pourquoi: "Le cas (S0, T1) la contredit : L4 allumée, L2 éteinte. Ne pas avoir d'exemple, ce n'est pas ne pas avoir de contre-exemple." },
        { t: "On ne peut pas trancher, faute d'exemple.", pourquoi: "Avec un nombre fini de cas, on tranche en les examinant tous : un seul contre-exemple rend la conjecture fausse, et il y en a un." },
      ],
      explication: "La conjecture « si L4 est allumée, alors L2 est éteinte » est, elle, vraie. Mais ce n'est pas cela qui réfute la première : $p → q$ et $p → ¬q$ peuvent être vraies ensemble, quand $p$ n'est jamais vrai. Ce qui la réfute, c'est le cas où L4 est allumée et L2 éteinte.",
    },
    {
      id: "pr70",
      niveau: 3,
      notions: ["impl-libre", "cas-impl"],
      type: "qcm",
      plusieurs: true,
      question: "Chacune de ces phrases cache un « si… alors » valable pour tous les entiers. Lesquelles sont vraies ?",
      options: [
        { t: "Un multiple de 9 est un multiple de 3.", juste: true, pourquoi: "Elle dit : pour tout entier *n*, si *n* est multiple de 9, alors *n* est multiple de 3. C'est toujours le cas, puisque 9*k* = 3 × 3*k* : aucun contre-exemple." },
        { t: "Un multiple de 3 est un multiple de 9.", pourquoi: "6 est multiple de 3 sans être multiple de 9 : un seul contre-exemple suffit, même si 9, 18 ou 27 en sont des exemples." },
        { t: "Lorsqu'un entier est inférieur à 2, il est inférieur à 3.", juste: true, pourquoi: "« Lorsque » dit ici : pour tout entier *n*, si *n* < 2, alors *n* < 3. C'est toujours vrai." },
        { t: "Les nombres pairs se terminent par 2.", pourquoi: "Elle dit : tout nombre pair se termine par 2. Or 4 est pair et se termine par 4 : contre-exemple." },
      ],
    },
    {
      id: "pr71",
      niveau: 3,
      notions: ["donc"],
      type: "qcm",
      question: "« 204 est divisible par 4 et par 6, donc 204 est divisible par 24. » Que dire de cette phrase ?",
      options: [
        { t: "C'est un raisonnement, et il est incorrect : 12 est divisible par 4 et par 6 sans l'être par 24.", juste: true, pourquoi: "« Donc » marque un raisonnement, qu'on juge correct ou incorrect. Le passage « divisible par 4 et par 6, donc par 24 » a un contre-exemple, 12 : il est incorrect. Sa conclusion est d'ailleurs fausse ici (204 = 24 × 8 + 12)." },
        { t: "C'est une proposition vraie, puisque 204 est divisible par 4 et par 6.", pourquoi: "La vérité de la prémisse ne rend pas le passage correct ; et un raisonnement n'est pas vrai ou faux, il est correct ou incorrect." },
        { t: "C'est une proposition fausse, puisque 204 n'est pas divisible par 24.", pourquoi: "On juge un « donc » sur la correction du passage, non sur une valeur de vérité. Le passage resterait incorrect avec une conclusion vraie, par exemple pour 48." },
      ],
    },
    {
      id: "c23",
      niveau: 4,
      notions: ["reciproque", "imp"],
      type: "equivalence",
      a: "¬(p → q)",
      b: "p ∧ ¬q",
    },
    {
      id: "c37",
      niveau: 4,
      notions: ["nand", "vfonct"],
      type: "reecrire",
      formule: "¬p",
      connecteurs: ["↑"],
      consigne: "Écris une formule équivalente à $¬p$ qui n'utilise que le connecteur $↑$ (et la lettre $p$).",
      indice: "Que vaut $p ↑ p$ ?",
    },
    {
      id: "c50",
      niveau: 4,
      notions: ["eq-meta", "eq"],
      type: "vraifaux",
      affirmation: "Les symboles $↔$ et $≡$ désignent la même chose : l'un est une écriture abrégée de l'autre.",
      juste: false,
      pourquoi: "$↔$ est un connecteur : $p ↔ q$ est une formule, vraie ou fausse selon la valuation. $≡$ est une relation du métalangage entre deux formules : $φ ≡ ψ$ dit que $φ ↔ ψ$ est vraie dans tous les cas.",
    },
    {
      id: "c51",
      niveau: 4,
      notions: ["eq-meta"],
      type: "qcm",
      question: "Quel lien y a-t-il entre $φ ≡ ψ$ et $φ ↔ ψ$ ?",
      options: [
        { t: "$φ ≡ ψ$ si et seulement si $φ ↔ ψ$ est une tautologie.", juste: true, pourquoi: "Deux formules ont la même table exactement quand le biconditionnel qui les relie est vrai sur toutes les lignes." },
        { t: "$φ ≡ ψ$ si et seulement si $φ ↔ ψ$ est vraie pour une valuation au moins.", pourquoi: "Ce serait seulement dire que le biconditionnel est satisfiable : $p ↔ q$ l'est ($p$ et $q$ vraies) sans que $p ≡ q$." },
        { t: "Il n'y a aucun lien : ce sont deux notions indépendantes.", pourquoi: "Le lien est précisément ce théorème." },
      ],
    },
    {
      id: "c53",
      niveau: 4,
      notions: ["conditions", "imp"],
      type: "formaliser",
      phrase: "Tu peux sortir si tu as fini tes devoirs, mais seulement si tu as prévenu tes parents.",
      dictionnaire: { p: "tu peux sortir", d: "tu as fini tes devoirs", v: "tu as prévenu tes parents" },
      attendue: "(d → p) ∧ (p → v)",
    },
    {
      id: "pr49",
      niveau: 4,
      notions: ["impl-libre", "cas-impl"],
      type: "qcm",
      question: "« Si *n* est un multiple de 4, alors *n* est impair » : que penser de cet énoncé, sachant qu'aucun entier n'est à la fois multiple de 4 et impair ?",
      options: [
        { t: "Il est faux : *n* = 4 a la prémisse vraie et la conclusion fausse.", juste: true, pourquoi: "L'absence d'exemples n'est pas un critère : seul le contre-exemple décide, et 4 en est un." },
        { t: "Il est vrai : aucun cas ne le contredit.", pourquoi: "Le cas *n* = 4 le contredit (multiple de 4, mais pair)." },
        { t: "Il n'est ni vrai ni faux, faute d'exemple.", pourquoi: "Une implication est vraie ou fausse ; ici, elle est fausse." },
      ],
    },
    {
      id: "pr50",
      niveau: 4,
      notions: ["cas-impl"],
      type: "qcm",
      question: "« Si *n* est à la fois pair et impair, alors *n* = 17 » : que penser de cet énoncé ?",
      options: [
        { t: "Il est vrai, à vide : tous les cas sont des hors-sujet et il n'a aucun contre-exemple.", juste: true, pourquoi: "Aucun entier n'a la prémisse ; il n'y a donc rien qui puisse le réfuter. De même « si *n* est pair et impair, alors *n* ≠ 17 » est vrai." },
        { t: "Il est faux : aucun entier n'en est un exemple.", pourquoi: "L'absence d'exemples ne réfute pas ; il faudrait un contre-exemple, c'est-à-dire un entier pair et impair différent de 17." },
        { t: "Il est faux : on ne peut pas déduire que *n* = 17.", pourquoi: "Il ne s'agit pas de déduire quelque chose d'un « donc » : l'implication est vraie quand sa prémisse est impossible." },
      ],
    },
    {
      id: "pr51",
      niveau: 4,
      notions: ["cas-impl", "imp"],
      type: "qcm",
      question: "Un circuit à deux interrupteurs S et T commande trois lampes (1 = allumée, 0 = éteinte) : (S0, T0) : L1 = 0, L2 = 0, L3 = 0 ; (S0, T1) : L1 = 1, L2 = 0, L3 = 0 ; (S1, T0) : L1 = 1, L2 = 1, L3 = 0 ; (S1, T1) : L1 = 1, L2 = 1, L3 = 1. La conjecture « si L3 est allumée et L1 éteinte, alors L2 est allumée » est :",
      options: [
        { t: "vraie : sa prémisse n'est vraie dans aucun cas, tous les cas sont des hors-sujet.", juste: true, pourquoi: "L3 est allumée seulement en (S1, T1), où L1 est allumée : la prémisse « L3 allumée et L1 éteinte » n'a jamais lieu." },
        { t: "fausse : aucun cas n'en est un exemple.", pourquoi: "Un contre-exemple devrait avoir la prémisse vraie ; il n'y en a aucun." },
        { t: "indéterminée : aucun cas ne permet de la tester.", pourquoi: "Une implication dont la prémisse n'est jamais vraie est vraie dans tous les cas : aucun contre-exemple n'est possible, et la valeur de L2 n'y change rien." },
      ],
    },
    {
      id: "pr52",
      niveau: 4,
      notions: ["impl-libre", "imp"],
      type: "qcm",
      question: "Pour tous réels *a* et *b*, soit I : « si *a* + *b* = 0, alors *a*² = *b*² » et R sa réciproque : « si *a*² = *b*², alors *a* + *b* = 0 ». Lesquelles sont vraies comme énoncés universels ?",
      plusieurs: true,
      options: [
        { t: "I", juste: true, pourquoi: "Si *a* + *b* = 0, alors *a* = −*b* et *a*² = *b*²." },
        { t: "R", pourquoi: "Faux pour *a* = *b* = 1 : *a*² = *b*² mais *a* + *b* = 2. R est vraie pour certains couples (*a* = 1, *b* = −1), mais un énoncé universel tombe dès qu'un couple le contredit." },
      ],
    },
    {
      id: "pr53",
      niveau: 4,
      notions: ["impl-libre", "imp"],
      type: "qcm",
      question: "Pour un réel *x*, soit $p$ : « *x* ≥ 3 » et $q$ : « *x*² ≥ 9 ». Pour quels *x* la formule $q → p$ est-elle fausse ?",
      options: [
        { t: "Pour *x* ≤ −3.", juste: true, pourquoi: "$q → p$ est fausse quand $q$ est vraie et $p$ fausse : *x*² ≥ 9 et *x* < 3, c'est-à-dire *x* ≤ −3." },
        { t: "Pour *x* < 3.", pourquoi: "Pour *x* = 0, $q$ est fausse : l'implication est vraie." },
        { t: "Pour *x* ≥ 3.", pourquoi: "Pour *x* ≥ 3, $p$ et $q$ sont vraies : $q → p$ est vraie." },
        { t: "Pour aucun réel.", pourquoi: "*x* = −4 convient : $q$ vraie, $p$ fausse." },
      ],
    },
    {
      id: "pr54",
      niveau: 4,
      notions: ["impl-libre", "eq"],
      type: "qcm",
      question: "Avec les mêmes $p$ et $q$ ($p$ : « *x* ≥ 3 », $q$ : « *x*² ≥ 9 »), pour quels réels *x* la formule $p ↔ q$ est-elle vraie ?",
      options: [
        { t: "Pour tout *x* > −3.", juste: true, pourquoi: "Pour −3 < *x* < 3, $p$ et $q$ sont fausses ; pour *x* ≥ 3, elles sont vraies : même valeur. Pour *x* ≤ −3, $q$ est vraie et $p$ fausse." },
        { t: "Pour *x* ≥ 3 seulement.", pourquoi: "Pour −3 < *x* < 3, les deux sont fausses : $p ↔ q$ est vraie aussi." },
        { t: "Pour *x* ≤ −3.", pourquoi: "C'est le seul intervalle où elle est fausse." },
        { t: "Pour tous les réels.", pourquoi: "Elle est fausse pour *x* = −5 ($q$ vraie, $p$ fausse)." },
      ],
    },
    {
      id: "pr55",
      niveau: 4,
      notions: ["seul-connecteur"],
      type: "complet",
      connecteurs: ["∧", "∨", "→", "↔"],
    },
    {
      id: "pr56",
      niveau: 4,
      notions: ["seul-connecteur", "nand"],
      type: "reecrire",
      formule: "¬¬p",
      connecteurs: ["↑"],
      consigne: "Écris une formule équivalente à $¬¬p$ qui n'utilise que le connecteur $↑$ (et la lettre $p$).",
      indice: "Réécris $¬p$ avec $p ↑ p$, puis recommence.",
    },
    {
      id: "pr72",
      niveau: 4,
      notions: ["impl-libre", "imp"],
      type: "qcm",
      plusieurs: true,
      question: "Pour tous réels *a* et *b*, lesquelles de ces implications sont vraies ?",
      options: [
        { t: "Si *a*² = *b*², alors *a* = *b* ou *a* = −*b*.", juste: true, pourquoi: "*a*² − *b*² = (*a* − *b*)(*a* + *b*) ; si ce produit est nul, l'un des facteurs l'est : *a* = *b* ou *a* = −*b*." },
        { t: "Si *a*² = *b*², alors *a* = *b*.", pourquoi: "Faux pour *a* = 1 et *b* = −1 : les carrés sont égaux, les nombres non. Un seul couple suffit à réfuter l'énoncé universel." },
        { t: "Si *a* = −*b*, alors *a*² = *b*².", juste: true, pourquoi: "(−*b*)² = *b*² : aucun contre-exemple n'est possible." },
        { t: "Si (*a* + *b*)² = 0, alors *a* = 0 ou *b* = 0.", pourquoi: "Faux pour *a* = 1 et *b* = −1 : (*a* + *b*)² = 0 sans qu'aucun des deux soit nul. La conclusion juste serait *a* = −*b*." },
      ],
    },
    {
      id: "pr73",
      niveau: 4,
      notions: ["impl-libre", "ou"],
      type: "qcm",
      plusieurs: true,
      question: "Pour tous réels *a* et *b*, lesquelles de ces implications sont vraies ?",
      options: [
        { t: "Si *a* × *b* = 0, alors *a* = 0 ou *b* = 0.", juste: true, pourquoi: "C'est la règle du produit nul : un produit de réels n'est nul que si l'un des facteurs l'est." },
        { t: "Si *a* × *b* = 0, alors *a* = 0 et *b* = 0.", pourquoi: "Faux pour *a* = 0 et *b* = 5 : le produit est nul sans que *b* le soit. Le « et » exige les deux, le produit nul n'en demande qu'un." },
        { t: "Si *a* < 0 et *b* = 0, alors *a* × *b* = 0.", juste: true, pourquoi: "Avec *b* = 0, le produit est nul quel que soit *a* : la condition *a* < 0 est même superflue." },
        { t: "Si *a* < 0 et *b* = 0, alors *a* = 0 ou *b* = 0.", juste: true, pourquoi: "La prémisse contient *b* = 0, qui suffit à rendre la disjonction vraie : un « et » vrai rend vrai tout « ou » qui contient l'un de ses membres." },
        { t: "Si *a* = 0 ou *b* = 0, alors *a* < 0 et *b* = 0.", pourquoi: "Faux pour *a* = 0 et *b* = 1 : la prémisse est vraie, mais ni *a* < 0 ni *b* = 0." },
      ],
    },
    {
      id: "c38",
      niveau: 5,
      notions: ["nor", "et"],
      type: "reecrire",
      formule: "p ∧ q",
      connecteurs: ["↓"],
      consigne: "Écris une formule équivalente à $p ∧ q$ qui n'utilise que le connecteur $↓$.",
      indice: "Nie d'abord chacune des lettres avec $↓$, puis combine les résultats.",
    },
    {
      id: "c54",
      niveau: 5,
      notions: ["xor", "eq"],
      type: "equivalence",
      a: "p ⊕ q ⊕ r",
      b: "(p ↔ q) ↔ r",
      explication: "$p ⊕ q ⊕ r$ est vraie quand un nombre impair de lettres sont vraies ; $(p ↔ q) ↔ r$ est vraie quand un nombre pair sont fausses, c'est-à-dire (avec trois lettres) un nombre impair de vraies. Les tables coïncident, même si la chaîne p ↔ q ↔ r sans parenthèses est refusée dans l'espace.",
    },
    {
      id: "c55",
      niveau: 5,
      notions: ["xor", "eq", "paradoxes"],
      type: "statut",
      formule: "(p ⊕ q) ⊕ (p ↔ q)",
      explication: "Comme $p ↔ q ≡ ¬(p ⊕ q)$, la formule a la forme $φ ⊕ ¬φ$, avec $φ$ égale à $p ⊕ q$ : elle est toujours vraie.",
    },
    {
      id: "pr57",
      niveau: 5,
      notions: ["imp", "cas-impl"],
      type: "qcm",
      question: "Trois nombres *x*, *y*, *z* sont tels que l'un est négatif, l'un est nul et l'un est positif (dans un ordre inconnu), avec (1) *y* = 0 ⇒ *x* > 0 ; (2) *y* > 0 ⇒ *x* < 0 ; (3) *x* ≠ 0 ⇒ *z* > 0. Quelle est la seule répartition possible ?",
      options: [
        { t: "*x* = 0, *y* < 0, *z* > 0", juste: true, pourquoi: "Les trois prémisses sont fausses : (1) et (2) sont vides car *y* < 0, (3) l'est car *x* = 0. Une implication à prémisse fausse est vraie : rien n'est contredit." },
        { t: "*y* = 0, *x* > 0, *z* < 0", pourquoi: "La prémisse de (3) est vraie (*x* ≠ 0) et sa conclusion *z* > 0 est fausse." },
        { t: "*y* > 0, *x* < 0, *z* = 0", pourquoi: "La prémisse de (3) est vraie (*x* ≠ 0) et sa conclusion *z* > 0 est fausse (*z* = 0)." },
        { t: "*x* = 0, *y* > 0, *z* < 0", pourquoi: "La prémisse de (2) est vraie (*y* > 0) et sa conclusion *x* < 0 est fausse (*x* = 0)." },
      ],
    },
  ],
};
