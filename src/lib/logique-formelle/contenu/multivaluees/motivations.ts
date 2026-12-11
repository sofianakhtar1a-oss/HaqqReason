import type { Chapitre } from "../types";

export const motivations: Chapitre = {
  id: "motivations",
  titre: "Pourquoi plus de deux valeurs ?",
  resume: "Futurs contingents, termes vides, vague, non-sens, circuits : ce qui pousse à sortir du vrai et du faux, et la notion de matrice logique.",
  notions: [
    { id: "bivalence", nom: "Bivalence, tiers exclu, non-contradiction : trois choses distinctes" },
    { id: "ecarts", nom: "Lacune, excès, troisième valeur : trois façons de s'écarter du vrai et du faux" },
    { id: "futurs", nom: "Futurs contingents : Aristote, Épicure, Łukasiewicz" },
    { id: "presup", nom: "Présuppositions et termes vides : Frege, Russell, Strawson" },
    { id: "vague", nom: "Le vague et les cas limites" },
    { id: "sens", nom: "Phrases dénuées de sens et paradoxes" },
    { id: "circuits", nom: "L'indéterminé en informatique : circuits et partialité" },
    { id: "matrice", nom: "Matrice logique : valeurs, valeurs désignées, fonctions" },
    { id: "valuation", nom: "Valuation, tautologie et conséquence dans une matrice" },
    { id: "normalite", nom: "Accord avec la logique classique sur 1 et 0" },
    { id: "comptage", nom: "Combien de connecteurs possibles ?" },
    { id: "lectures", nom: "Lire la troisième valeur : ni probabilité, ni degré imposé" },
    {
      "id": "signes-noyau",
      "nom": "Les signes du noyau : ∧ et ∨ comme min et max, ¬ comme 1 − a, et l'implication à venir"
    },
  ],
  sections: [
    {
      id: "principes",
      titre: "Trois principes qu'on confond",
      blocs: [
        {
          b: "p",
          t: "La logique classique repose sur une idée si naturelle qu'on la remarque à peine : chaque phrase est vraie ou fausse, et pas autre chose. Les logiques à plusieurs valeurs naissent du doute sur cette idée. Pour comprendre ce qu'on y remet en cause, il faut d'abord séparer trois principes que la logique classique rend équivalents mais qui ne le sont pas en général.",
        },
        {
          b: "def",
          titre: "bivalence",
          t: "Le **principe de bivalence** est un principe de *sémantique* : toute phrase a exactement une valeur de vérité, et il n'y en a que deux, le vrai et le faux. Il parle des phrases et de leurs valeurs, pas d'une formule en particulier.",
        },
        {
          b: "def",
          titre: "tiers exclu et non-contradiction",
          t: [
            "Le **tiers exclu** est une *loi* du langage formel : la formule $p ∨ ¬p$ est vraie sous toute valuation. La **non-contradiction** en est une autre : $¬(p ∧ ¬p)$ est toujours vraie.",
            "Ces lois portent sur des formules ; la bivalence porte sur le rapport entre les phrases et la vérité. Il faut aussi distinguer le « ou » du langage formel, le connecteur $∨$, du « ou » du métalangage dans « φ est vraie ou φ est fausse ».",
          ],
        },
        {
          b: "p",
          t: "Dans la logique classique, les trois vont ensemble : si chaque phrase a l'une des deux valeurs, la table de $∨$ et celle de $¬$ donnent aussitôt $p ∨ ¬p$ vraie. Mais l'implication ne se renverse pas. On peut garder le tiers exclu en abandonnant la bivalence (c'est le cas de la supervaluation), abandonner le tiers exclu en gardant une fonction de valuation totale à trois valeurs (Łukasiewicz, Kleene), ou admettre des phrases à la fois vraies et fausses (c'est le cas de la logique LP de Priest : la bivalence tombe, alors que le tiers exclu et la non-contradiction restent des lois).",
        },
        {
          b: "histoire",
          titre: "Chrysippe contre Épicure",
          t: "Dans l'Antiquité, les stoïciens, Chrysippe en tête, tiennent que toute proposition, même sur l'avenir, est vraie ou fausse. Cicéron rapporte, dans *Du destin*, qu'Épicure refuse cette thèse de peur d'en tirer le destin : il préfère nier que « toute proposition est vraie ou fausse » plutôt que d'admettre que tout est fixé d'avance. C'est la première rupture connue avec la bivalence.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Lacune", t: "Une phrase n'est ni vraie ni fausse. C'est l'idée de Kleene, de Bochvar et de Łukasiewicz ; on lui donne souvent une valeur propre, notée ½ ou *indéterminé*." },
            { titre: "Excès", t: "Une phrase est à la fois vraie et fausse. C'est le point de vue de Priest et des logiques paraconsistantes (voir la logique « Logiques paraconsistantes »)." },
            { titre: "Degrés", t: "La vérité est une affaire de plus ou de moins. C'est la logique floue (voir la logique « Logique floue »), dont les logiques de Łukasiewicz à une infinité de valeurs sont le cadre." },
            { titre: "Supervaluation", t: "Les phrases à lacune restent sans valeur, mais on déclare vraie toute phrase vraie sous toutes les façons de combler les lacunes : $p ∨ ¬p$ reste vraie. Van Fraassen (1966), Fine (1975), Thomason (1970) pour l'avenir. Cette approche n'est pas vérifonctionnelle : elle sort de ce cours." },
          ],
        },
        {
          b: "piege",
          titre: "« Ni vrai ni faux » n'est pas toujours une valeur de plus",
          t: "Dire qu'une phrase est sans valeur de vérité (lacune) et lui donner une troisième valeur sont deux choses. Dans le premier cas, la bivalence est niée en laissant la fonction de valuation partielle ; dans le second, on garde une fonction totale à trois valeurs. Les tables sont les mêmes, mais ce qu'on dit de la phrase change : il y a une valeur « indéterminé », ou il n'y en a pas. La thèse de Suszko, au dernier chapitre, éclaire ce point sous un autre angle.",
        },
        {
          b: "retenir",
          t: [
            "Bivalence : chaque phrase a l'une de deux valeurs. Tiers exclu : $p ∨ ¬p$ est une tautologie. Non-contradiction : $¬(p ∧ ¬p)$ en est une.",
            "En logique classique, la bivalence entraîne les deux lois ; on peut s'en écarter de plusieurs façons : lacune, excès, degrés.",
          ],
        },
      ],
    },
    {
      id: "futurs-contingents",
      titre: "Les futurs contingents",
      blocs: [
        {
          b: "p",
          t: "Voici la source historique. Considère la phrase $p$ : « demain, il y aura une bataille navale ». Si la bivalence vaut pour elle, elle est déjà vraie ou déjà fausse aujourd'hui, et l'on croit pouvoir en tirer que l'événement est fixé d'avance : c'est le **fatalisme**. Le chapitre 9 du *De l'interprétation* d'Aristote, l'argument fataliste et la distinction entre nécessité de la conséquence et nécessité du conséquent sont exposés dans la logique modale (chapitres « Des mégariques à Kripke » et « Les arguments modaux » de la logique « Logique modale »), et les solutions proposées sont comparées dans le chapitre « Le temps en logique » des « Logiques temporelles ». Nous ne retenons ici que la voie qui nous concerne : refuser la bivalence pour l'avenir ouvert.",
        },
        {
          b: "p",
          t: "Certains, à la suite d'Épicure, nient que les phrases sur l'avenir ouvert soient déjà vraies ou fausses : elles ne le sont pas encore. Des commentateurs de l'Antiquité tardive et du Moyen Âge, comme al-Fārābī dans son commentaire du *De l'interprétation*, lisent Aristote dans ce sens ; l'interprétation du texte reste débattue.",
        },
        {
          b: "histoire",
          titre: "Łukasiewicz, 1920",
          t: [
            "Jan Łukasiewicz, de l'école de Lvov-Varsovie, fait de cette lecture un système formel dans une courte note de 1920, *O logice trójwartościowej* (« De la logique à trois valeurs », *Ruch Filozoficzny* 5). Il ajoute une troisième valeur, qu'il lit « possible » ou « indéterminé », pour les phrases sur l'avenir contingent. Il prend l'exemple d'une présence à Varsovie à une date précise de l'année suivante.",
            "L'année suivante, Emil Post, à New York, étudie indépendamment des tables à m valeurs (1921). Peirce avait aussi esquissé des tables à trois valeurs vers 1909, mais ses manuscrits n'ont été publiés qu'en 1966 (Fisch et Turquette).",
          ],
        },
        {
          b: "rem",
          titre: "une objection qui reviendra",
          t: "Nous sommes tentés de dire que « demain, il y aura une bataille ou il n'y en aura pas » est déjà vraie, alors que ni l'une ni l'autre de ses moitiés ne l'est. Les tables de vérité à trois valeurs rendent cette disjonction indéterminée aussi, ce qui heurte l'intuition. C'est le prix de la vérifonctionnalité, qu'on discute au chapitre « La logique de Łukasiewicz ».",
        },
      ],
    },
    {
      id: "autres-motifs",
      titre: "Présuppositions, vague, non-sens",
      blocs: [
        {
          b: "h",
          t: "Les termes vides et les présuppositions",
        },
        {
          b: "p",
          t: "Que penser de « le roi de France actuel est chauve » ? Frege (*Sens et dénotation*, 1892) soutient qu'une phrase contenant un nom sans référent a un sens mais pas de valeur de vérité ; Russell (1905) la déclare fausse et sauve ainsi la bivalence ; Strawson (1950) la dit ni vraie ni fausse, parce qu'elle *présuppose* l'existence d'un roi. Le détail de ces trois positions est au chapitre « Les descriptions définies » de la logique « Logique libre ». Pour nous, l'essentiel est que la thèse de la présupposition est une thèse de **lacune** : la phrase n'a pas de valeur.",
        },
        {
          b: "p",
          t: "Dès qu'on veut calculer la valeur de phrases composées contenant une phrase à présupposition (« si Jean fumait, il a cessé de fumer »), il faut décider ce qui arrive à l'ensemble : les linguistes ont proposé des tables à trois valeurs à cet effet (Peters, 1979). Les deux grands choix possibles sont ceux de Kleene et de Bochvar, comparés au chapitre « Les logiques de Kleene et de Bochvar ».",
        },
        {
          b: "p",
          t: "L'existence de termes vides pose un problème analogue à la syllogistique, dont certaines lois supposent des classes non vides (voir le chapitre « Les diagrammes de Venn » de la logique « Syllogistique », qui traite la question de l'existence).",
        },
        {
          b: "h",
          t: "Le vague",
        },
        {
          b: "p",
          t: "Le vague touche presque tous les mots (« chauve », « grand », « riche ») : il existe des cas limites, ni clairement vrais ni clairement faux, et le **sorite** d'Eubulide en tire un paradoxe. Le chapitre « Le vague et les degrés » de la logique « Logique floue » l'expose, avec les réponses possibles. Une troisième valeur pour les cas limites est une réponse, mais elle déplace le problème : où commence exactement la zone des cas limites ? Cette frontière est elle-même vague (*vague d'ordre supérieur*). C'est ce qui conduit à des degrés de vérité en nombre infini (Goguen, 1969 ; Zadeh, 1965), objet de la logique floue, à l'épistémisme (Williamson, *Vagueness*, 1994) ou à la supervaluation (Fine, 1975).",
        },
        {
          b: "h",
          t: "Le non-sens et les paradoxes",
        },
        {
          b: "p",
          t: "« Le nombre sept est vert » ou « la racine carrée est ivre » ne sont pas faux comme « 2 + 2 = 5 » l'est : ils sont une erreur de catégorie (Ryle). Le logicien russe Bochvar (1938) et le Suédois Halldén (1949) proposent de leur réserver une valeur « dépourvu de sens » qui *contamine* toute phrase où ils apparaissent. Bochvar cherchait surtout à traiter les paradoxes (Russell, le menteur) en leur donnant cette valeur. Kripke (1975) en donnera un traitement plus fécond, par une théorie de la vérité à trois valeurs (voir le chapitre « Kripke et la vérité partielle » de la logique « Paradoxes et vérité »).",
        },
        {
          b: "h",
          t: "L'indéterminé en informatique",
        },
        {
          b: "p",
          t: "Un programme peut ne jamais s'arrêter : la phrase « f(x) = y » n'est alors ni vraie ni fausse, elle est *non définie*. Kleene en fait la source d'une logique à trois valeurs dans sa théorie des fonctions partielles récursives (1938, 1952). Les bases de données SQL ont une valeur NULL qui donne à une comparaison la valeur UNKNOWN ; ce cas est détaillé au chapitre « Les logiques de Kleene et de Bochvar ».",
        },
        {
          b: "ex",
          titre: "le circuit qui clignote",
          t: [
            "Un circuit calcule $p ∧ ¬p$, qui vaut toujours 0 en logique classique. En pratique, quand $p$ passe de 0 à 1, la porte de négation réagit avec un petit retard : pendant un instant, les deux entrées de la porte ET valent 1 et la sortie émet une impulsion parasite (un *aléa statique*). Pendant la transition, le signal n'est ni 0 ni 1 : on le note X.",
            "La **simulation ternaire** (Eichelberger, 1965) propage X avec les tables de Kleene fort : X ∧ ¬X vaut X, non 0, ce qui signale un risque d'impulsion parasite. Les langages de description de matériel (Verilog, VHDL ; la bibliothèque `std_logic` du standard IEEE 1164 compte neuf valeurs) ont une valeur inconnue X pour cette raison.",
          ],
        },
        {
          b: "table-n",
          matrice: "K3",
          f: ["p ∧ ¬p"],
          colonnes: "toutes",
          legende: "Le circuit de l'exemple : la valeur du milieu, X, n'est pas écartée par la conjonction.",
        },
      ],
    },
    {
      id: "matrices",
      titre: "Les matrices logiques",
      blocs: [
        {
          b: "p",
          t: "Pour travailler avec plusieurs valeurs, on a besoin d'un cadre précis. C'est celui des **matrices logiques**, introduites par Łukasiewicz et Tarski (1930) : un ensemble de valeurs, un sous-ensemble de valeurs privilégiées et une table pour chaque connecteur.",
        },
        {
          b: "def",
          titre: "matrice logique",
          t: [
            "Une **matrice** est donnée par trois choses : un ensemble $V$ de **valeurs** ; un sous-ensemble non vide $D ⊆ V$ de **valeurs désignées** ; et, pour chaque connecteur d'arité k, une fonction qui à k valeurs associe une valeur (sa **table**).",
            "Une **valuation** $v$ envoie chaque variable propositionnelle sur une valeur de $V$ ; elle s'étend à toutes les formules en appliquant les tables. Une formule est une **tautologie** de la matrice quand sa valeur est désignée sous toute valuation. Le raisonnement $Γ ⊨ φ$ est **valide** quand toute valuation qui désigne chaque formule de $Γ$ désigne aussi $φ$.",
          ],
        },
        {
          b: "p",
          t: "La logique classique est la matrice à deux valeurs, 1 et 0, avec 1 seule désignée. Un connecteur d'arité k y est une fonction de {0, 1}ᵏ dans {0, 1} : c'est exactement ce qu'on a vu dans la logique propositionnelle. Les valeurs désignées jouent le rôle de « vrai » : ce que la logique veut conserver d'une prémisse à la conclusion.",
        },
        {
          b: "rem",
          titre: "pourquoi ne pas simplement « les valeurs vraies » ?",
          t: "Le choix des valeurs désignées est un choix de logique à part entière. Avec trois valeurs 1, ½, 0 et les mêmes tables, désigner seulement 1 donne une logique de lacunes (Kleene) ; désigner 1 et ½ donne une logique d'excès (LP de Priest, voir la logique « Logiques paraconsistantes »). On y reviendra au dernier chapitre.",
        },
        {
          b: "p",
          t: "Voici un premier exemple, qui servira de noyau aux chapitres suivants. Sur les valeurs 1, ½, 0, les connecteurs $¬$, $∧$ et $∨$ se calculent ainsi : la négation envoie a sur 1 − a, la conjonction prend le plus petit, la disjonction le plus grand. On appelle ce noyau les *tables de départ* : Łukasiewicz et Kleene s'accordent sur ces trois connecteurs et diffèrent par l'implication.",
        },
        {
          "b": "rem",
          "titre": "Lire ∧, ∨, ¬ — et attendre pour →",
          "t": [
            "Sur l'échelle 0 < ½ < 1, $∧$ prend la **plus petite** valeur (le minimum, ou « min »), $∨$ la **plus grande** (le maximum, « max ») et $¬$ envoie a sur 1 − a. Sur 0 et 1, on retrouve les tables classiques : ces trois connecteurs sont donc des **prolongements** des connecteurs classiques, comme le veut la propriété de normalité vue ci-dessous.",
            "Le noyau ne dit rien de l'implication $→$, parce que c'est elle qui sépare les logiques : il y a plusieurs façons de la prolonger. Les chapitres suivants en donnent trois (celle de Kleene, $¬p ∨ q$ ; celle de Łukasiewicz, min(1, 1 − a + b) ; celle de Gödel, qui vaut 1 si a ≤ b et b sinon). Avant d'avoir lu leurs chapitres, quand un exercice emploie $→$ dans K3, c'est la première : $p → q$ vaut $¬p ∨ q$, et $p ↔ q$ la conjonction de $p → q$ et de $q → p$. Le signe ≝ se lit « est défini comme » : on écrit ces définitions $p → q ≝ ¬p ∨ q$."
          ]
        },
        {
          b: "matrice",
          matrice: "K3",
          operateurs: ["et", "ou"],
          legende: "La conjonction (min) et la disjonction (max) sur 1, ½, 0 ; la négation échange 1 et 0 et laisse ½ en place.",
        },
        {
          b: "table-n",
          matrice: "K3",
          f: ["¬p", "p ∨ ¬p"],
          legende: "Dès que ½ est une valeur, le tiers exclu cesse d'être une tautologie : avec p = ½, $p ∨ ¬p$ vaut ½.",
        },
        {
          b: "def",
          titre: "matrice normale",
          t: "Une matrice à plus de deux valeurs est **normale** (ou classique sur 1 et 0) quand, si on n'y donne que les valeurs 1 et 0 aux variables, chaque connecteur retrouve sa table classique. C'est le cas de toutes les matrices de ce cours, sauf les matrices de Post à plus de deux valeurs, dont la négation cyclique envoie 0 sur une valeur intermédiaire. Une conséquence : toute tautologie d'une matrice normale dont seule la valeur 1 est désignée est une tautologie classique.",
        },
        {
          b: "thm",
          nom: "Les fonctions possibles",
          t: "Avec n valeurs, il y a n^(n^k) connecteurs d'arité k : par exemple 2⁴ = 16 connecteurs binaires classiques, mais 3³ = 27 connecteurs unaires et 3⁹ = 19 683 connecteurs binaires à trois valeurs.",
          preuve: "Une fonction de k arguments à n valeurs est donnée par une valeur pour chacun des nᵏ arguments possibles, soit n choix répétés nᵏ fois.",
        },
        {
          b: "p",
          t: "Cette abondance est le problème des logiques multivaluées : rien n'impose une table. Ce sont les motivations (lire la troisième valeur comme « possible », « non défini », « dénué de sens ») qui dictent le choix, et c'est pourquoi Łukasiewicz, Kleene et Bochvar, qui partent de la même troisième valeur, obtiennent des logiques différentes.",
        },
        {
          b: "piege",
          titre: "½ n'est pas 50 %",
          t: "La valeur ½ n'est pas une probabilité. Si p a la probabilité ½, alors $p ∧ ¬p$ est impossible et a la probabilité 0, alors qu'une table vérifonctionnelle donne à ½ ∧ ½ une valeur calculée à partir de ½ seulement : elle ne peut pas distinguer « p et ¬p » de « p et p ». Les degrés de vérité sont vérifonctionnels, les probabilités ne le sont pas. On ne mélange pas les deux.",
        },
        {
          b: "piege",
          titre: "plusieurs valeurs n'est pas plusieurs vérités",
          t: "Frege distinguait deux valeurs de vérité, le Vrai et le Faux. Parler de « valeurs » à propos d'une matrice ne dit pas qu'il existe plusieurs vérités ; Suszko (1975, 1977) soutiendra que ces valeurs sont des auxiliaires algébriques et que toute logique est bivalente en son fond. Voir le chapitre « Valeurs désignées et conséquence ».",
        },
        {
          b: "retenir",
          t: [
            "Une matrice : des valeurs, des valeurs désignées, une table par connecteur ; tautologie = toujours désignée ; conséquence = préservation de la désignation.",
            "Les motifs de la troisième valeur : futurs contingents, présuppositions, vague, non-sens, indétermination des calculs.",
            "Chaque motif suggère des tables différentes : c'est pourquoi il y a plusieurs logiques à trois valeurs.",
          ],
        },
      ],
    },
  ],
  exercices: [
    { id: "m01", niveau: 1, notions: ["bivalence"], type: "qcm", question: "Quel énoncé exprime le principe de bivalence ?", options: [
      { t: "Toute phrase est vraie ou fausse, et d'une seule de ces deux façons.", juste: true, pourquoi: "C'est la thèse sémantique : deux valeurs, toute phrase en a une seule." },
      { t: "La formule $p ∨ ¬p$ est une tautologie.", pourquoi: "C'est le tiers exclu, une loi de logique, non la bivalence." },
      { t: "La formule $¬(p ∧ ¬p)$ est une tautologie.", pourquoi: "C'est la non-contradiction." },
      { t: "Aucune phrase n'est à la fois vraie et fausse.", pourquoi: "C'est une des moitiés de la bivalence, mais non l'énoncé complet : il manque que toute phrase a une valeur." },
    ] },
    { id: "m02", niveau: 1, notions: ["bivalence"], type: "vraifaux", affirmation: "Le tiers exclu et la bivalence sont le même principe.", juste: false, pourquoi: "Le tiers exclu est une loi portant sur une formule ; la bivalence est une thèse sur les valeurs des phrases. Elles sont liées en logique classique, mais la supervaluation garde l'une sans l'autre." },
    { id: "m03", niveau: 1, notions: ["matrice", "normalite"], type: "table-n", matrice: "classique", formules: ["p ∧ ¬p"], colonnes: "toutes", consigne: "Complète la table de la matrice classique à deux valeurs." },
    { id: "m04", niveau: 1, notions: ["matrice", "valuation"], type: "valeur-n", matrice: "K3", formule: "¬p", valuation: { p: "½" } },
    { id: "m05", niveau: 1, notions: ["ecarts"], type: "qcm", question: "Dans une approche « à lacune », une phrase sans valeur de vérité est…", options: [
      { t: "ni vraie ni fausse", juste: true, pourquoi: "Une lacune est l'absence des deux valeurs." },
      { t: "à la fois vraie et fausse", pourquoi: "C'est un excès (glut), proposé par les paraconsistantes." },
      { t: "vraie à 50 %", pourquoi: "Un degré relève de la logique floue, non d'une lacune." },
      { t: "nécessairement fausse", pourquoi: "Elle n'est pas fausse : elle n'a pas de valeur." },
    ] },
    { id: "m06", niveau: 1, notions: ["futurs"], type: "qcm", question: "Qui propose en 1920 un système logique à trois valeurs pour les futurs contingents ?", options: [
      { t: "Jan Łukasiewicz", juste: true, pourquoi: "Sa note « O logice trójwartościowej » date de 1920." },
      { t: "Stephen Kleene", pourquoi: "Kleene publie ses tables en 1938 pour les fonctions partielles récursives." },
      { t: "Gottlob Frege", pourquoi: "Frege soutenait deux valeurs seulement." },
      { t: "Kurt Gödel", pourquoi: "Gödel étudie en 1932 des matrices finies liées à l'intuitionnisme." },
    ] },
    { id: "m07", niveau: 2, notions: ["futurs"], type: "vraifaux", affirmation: "L'argument fataliste suppose que la bivalence vaut aussi pour les phrases sur l'avenir.", juste: true, pourquoi: "C'est la première prémisse : si « il y aura une bataille » est déjà vraie ou fausse, l'avenir semble fixé. Nier cette prémisse échappe au fatalisme." },
    { id: "m08", niveau: 2, notions: ["futurs", "bivalence"], type: "qcm", question: "Chez Épicure, d'après Cicéron, pourquoi refuser « toute proposition est vraie ou fausse » ?", options: [
      { t: "Pour ne pas être conduit au destin", juste: true, pourquoi: "Admettre la bivalence pour l'avenir semblait conduire à la nécessité de tout." },
      { t: "Parce qu'il croyait au vague des mots", pourquoi: "Le sorite est d'une autre tradition (Eubulide)." },
      { t: "Parce qu'il admet les contradictions vraies", pourquoi: "Il refuse la bivalence mais ne soutient pas des phrases à la fois vraies et fausses." },
      { t: "Parce qu'il refuse la logique", pourquoi: "Il s'oppose à une thèse précise." },
    ] },
    { id: "m09", niveau: 2, notions: ["presup"], type: "qcm", question: "Quel lien y a-t-il entre la thèse de la présupposition et les logiques à plusieurs valeurs ?", options: [
      { t: "Si la présupposition échoue, la phrase n'a pas de valeur de vérité : c'est une lacune, qu'on peut coder par une troisième valeur", juste: true, pourquoi: "C'est la position de Strawson, qui ouvre la voie aux tables à trois valeurs pour les phrases à présupposition." },
      { t: "Elle montre que la logique classique est incohérente", pourquoi: "La logique classique n'est pas incohérente : elle suppose seulement la bivalence." },
      { t: "Elle impose de déclarer fausse toute phrase sur un objet inexistant", pourquoi: "C'est la solution de Russell, qui sauve la bivalence ; la présupposition la refuse." },
      { t: "Elle n'a aucun rapport avec les valeurs de vérité", pourquoi: "Elle porte justement sur les cas où la phrase n'est ni vraie ni fausse." },
    ] },
    { id: "m10", niveau: 2, notions: ["presup"], type: "vraifaux", affirmation: "Pour les phrases composées qui contiennent une phrase à présupposition, le choix de tables à trois valeurs n'est pas imposé : les tables de Kleene et celles de Bochvar donnent des résultats différents.", juste: true, pourquoi: "Avec « Jean a un fils » faux (F) et « le fils de Jean est malade » dépourvu de valeur (A ou ½), « si p alors q » vaut 1 dans K3 mais reste sans valeur dans B3. Chaque choix traduit une idée différente de la présupposition." },
    { id: "m11", niveau: 2, notions: ["vague"], type: "qcm", question: "Qu'appelle-t-on vague d'ordre supérieur ?", options: [
      { t: "Le fait que la frontière entre les cas clairs et les cas limites est elle-même vague", juste: true, pourquoi: "C'est ce qui menace toute solution à trois valeurs : le problème est déplacé d'un cran, non supprimé." },
      { t: "La présence de plusieurs prédicats vagues dans une même phrase", pourquoi: "Ce n'est pas ce que désigne l'expression." },
      { t: "Le fait qu'un prédicat soit vague pour un locuteur et précis pour un autre", pourquoi: "Le vague d'ordre supérieur est une propriété du prédicat lui-même." },
      { t: "L'impossibilité de définir une notion vague en logique classique", pourquoi: "Ce n'est pas la question." },
    ] },
    { id: "m12", niveau: 2, notions: ["vague"], type: "vraifaux", affirmation: "Si on donne la valeur ½ aux cas limites, « Paul est chauve » et « Paul n'est pas chauve » ont la même valeur quand Paul est un cas limite.", juste: true, pourquoi: "La négation envoie ½ sur ½ : un cas limite et sa négation ont la même valeur." },
    { id: "m13", niveau: 2, notions: ["sens"], type: "qcm", question: "Quelle phrase est une erreur de catégorie ?", options: [
      { t: "Le nombre sept est vert.", juste: true, pourquoi: "On attribue une couleur à un nombre : la phrase est dénuée de sens, non fausse au sens usuel." },
      { t: "Deux et deux font cinq.", pourquoi: "Elle a un sens, et elle est fausse." },
      { t: "Il pleuvra demain.", pourquoi: "C'est un futur contingent." },
      { t: "Cet homme est presque chauve.", pourquoi: "C'est un cas limite de vague." },
    ] },
    { id: "m14", niveau: 2, notions: ["sens", "ecarts"], type: "vraifaux", affirmation: "Chez Bochvar, la valeur « dépourvu de sens » contamine les phrases où elle apparaît.", juste: true, pourquoi: "Tout composé qui contient une composante sans sens est lui-même sans sens." },
    { id: "m15", niveau: 2, notions: ["circuits"], type: "valeur-n", matrice: "K3", formule: "p ∧ ¬p", valuation: { p: "½" }, consigne: "Un signal X (½) entre dans une porte ET dont l'autre entrée est sa négation. Quelle valeur sort ?" },
    { id: "m16", niveau: 2, notions: ["circuits"], type: "qcm", question: "Pourquoi le circuit $p ∧ ¬p$ peut-il émettre une impulsion parasite ?", options: [
      { t: "La négation réagit avec retard, et un instant les deux entrées valent 1", juste: true, pourquoi: "C'est l'aléa statique : le retard de ¬ rend p et ¬p brièvement vrais ensemble." },
      { t: "Parce que $p ∧ ¬p$ est une tautologie", pourquoi: "C'est une contradiction." },
      { t: "Parce que la porte ET est mal conçue", pourquoi: "Ce n'est pas une affaire de conception de la porte." },
      { t: "Parce que X est une valeur désignée", pourquoi: "Le problème est d'ordre temporel, non de désignation." },
    ] },
    { id: "m17", niveau: 2, notions: ["matrice"], type: "qcm", question: "Quels éléments définissent une matrice logique ?", options: [
      { t: "Des valeurs, des valeurs désignées et une table par connecteur", juste: true, pourquoi: "Les trois composantes de la définition." },
      { t: "Seulement des tables de vérité", pourquoi: "Sans valeurs désignées, on ne peut pas définir tautologie ni conséquence." },
      { t: "Un ensemble de formules et des règles", pourquoi: "C'est un système déductif, non une matrice." },
      { t: "Un ensemble de mondes possibles", pourquoi: "C'est la sémantique de Kripke." },
    ] },
    { id: "m18", niveau: 2, notions: ["valuation"], type: "tautologie-n", matrice: "K3", formule: "p ∨ ¬p" },
    { id: "m24", niveau: 2, notions: ["comptage"], type: "nombre", question: "Combien de connecteurs unaires distincts y a-t-il avec trois valeurs ?", reponse: 27, pourquoi: "Une fonction unaire à trois valeurs choisit une image parmi 3 pour chacun des 3 arguments : 3³ = 27." },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "signes-noyau"
      ],
      "type": "valeur-n",
      "matrice": "K3",
      "formule": "p → q",
      "valuation": {
        "p": "½",
        "q": "0"
      },
      "consigne": "Dans K3, p → q vaut ¬p ∨ q. Complète la valeur pour p = ½ et q = 0."
    },
    {
      "id": "sg2",
      "niveau": 2,
      "notions": [
        "signes-noyau"
      ],
      "type": "qcm",
      "question": "Avec les tables de départ, que valent ½ ∧ ½ et ½ ∨ ½ ?",
      "options": [
        {
          "t": "½ et ½ : le minimum et le maximum de deux valeurs égales",
          "juste": true,
          "pourquoi": "∧ prend le plus petit, ∨ le plus grand ; deux valeurs égales rendent cette valeur."
        },
        {
          "t": "0 et 1",
          "pourquoi": "Ce serait un comportement « fort » (les conjonction et disjonction fortes de Łukasiewicz, vues au chapitre suivant), qui n'est pas celui de ∧ et ∨."
        },
        {
          "t": "1 et 1",
          "pourquoi": "Rien ne les porte à 1 : le maximum de ½ et ½ est ½."
        },
        {
          "t": "0 et 0",
          "pourquoi": "Le minimum de ½ et ½ est ½, pas 0."
        }
      ]
    },
    { id: "m19", niveau: 3, notions: ["valuation"], type: "tautologie-n", matrice: "classique", formule: "p ∨ ¬p" },
    { id: "m20", niveau: 3, notions: ["valuation"], type: "consequence-n", matrice: "K3", premisses: ["p ∧ q"], conclusion: "p" },
    { id: "m21", niveau: 3, notions: ["valuation", "matrice"], type: "table-n", matrice: "K3", formules: ["p ∨ q", "p ∧ q"], consigne: "Complète ces deux colonnes, pour les neuf valuations." },
    { id: "m22", niveau: 3, notions: ["normalite"], type: "vraifaux", affirmation: "Dans une matrice normale où seule 1 est désignée, toute tautologie est une tautologie de la logique classique.", juste: true, pourquoi: "Les valuations en 1 et 0 sont des valuations de la matrice et s'y comportent comme en logique classique : une formule désignée sous toute valuation l'est en particulier sous celles-là." },
    { id: "m23", niveau: 3, notions: ["normalite"], type: "valeur-n", matrice: "K3", formule: "(p ∧ q) ∨ ¬q", valuation: { p: "1", q: "0" }, consigne: "Avec seulement 1 et 0 comme valeurs, retrouve-t-on la valeur classique ?" },
    { id: "m25", niveau: 3, notions: ["comptage"], type: "nombre", question: "Combien de connecteurs binaires distincts y a-t-il avec trois valeurs ?", reponse: 19683, pourquoi: "Il y a 3² = 9 couples d'arguments, chacun a 3 images possibles : 3⁹ = 19 683." },
    { id: "m26", niveau: 3, notions: ["comptage"], type: "nombre", question: "Combien de connecteurs binaires y a-t-il avec quatre valeurs ?", reponse: 4294967296, pourquoi: "Il y a 4² = 16 couples d'arguments, chacun a 4 images : 4¹⁶ = 4 294 967 296." },
    { id: "m27", niveau: 3, notions: ["lectures"], type: "vraifaux", affirmation: "Si p a la probabilité ½, la valeur de $p ∧ ¬p$ calculée comme min(½, ½) = ½ est conforme au calcul des probabilités.", juste: false, pourquoi: "La probabilité de $p ∧ ¬p$ est 0 : une contradiction n'a jamais lieu. Les degrés de vérité vérifonctionnels ne se confondent pas avec des probabilités." },
    { id: "m28", niveau: 4, notions: ["lectures", "matrice"], type: "qcm", question: "Les mêmes tables à trois valeurs peuvent donner deux logiques différentes. Comment ?", options: [
      { t: "En changeant l'ensemble des valeurs désignées", juste: true, pourquoi: "Avec 1 seule désignée on obtient une logique de lacunes ; avec 1 et ½, une logique d'excès. Les tautologies et les conséquences changent." },
      { t: "En changeant l'ordre des lignes de la table", pourquoi: "L'ordre d'écriture n'a pas d'effet sur la logique." },
      { t: "Ce n'est pas possible", pourquoi: "La désignation fait partie de la matrice." },
      { t: "En changeant le nom des variables", pourquoi: "Un renommage ne change rien." },
    ] },
    { id: "m29", niveau: 4, notions: ["ecarts", "bivalence"], type: "qcm", question: "Quelle approche rejette la bivalence tout en gardant $p ∨ ¬p$ comme loi ?", options: [
      { t: "La supervaluation", juste: true, pourquoi: "On déclare vraie toute phrase vraie sous toutes les façons de combler les lacunes ; $p ∨ ¬p$ l'est." },
      { t: "La logique de Kleene à trois valeurs", pourquoi: "Dans K3, $p ∨ ¬p$ a la valeur ½ pour p = ½ : ce n'est plus une loi." },
      { t: "La logique classique", pourquoi: "Elle garde la bivalence." },
      { t: "La logique de Bochvar", pourquoi: "Elle n'a aucune tautologie." },
    ] },
    { id: "m30", niveau: 4, notions: ["valuation", "normalite"], type: "tautologie-n", matrice: "K3", formule: "(p ∧ q) → p" },
  ],
};
