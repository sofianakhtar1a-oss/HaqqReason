import type { Chapitre, StructureSaisie } from "../types";

const O = (x: string, y: string) => `∃w(P(w, ${x}) ∧ P(w, ${y}))`;
const Pp = (x: string, y: string) => `(P(${x}, ${y}) ∧ ¬P(${y}, ${x}))`;

/** Quatre éléments : deux atomes, et deux choses distinctes qui ont les mêmes parties propres (la statue et l'argile). */
const coincidents: StructureSaisie = {
  domaine: ["1", "2", "3", "4"],
  constantes: { a: "1", b: "2", statue: "3", argile: "4" },
  predicats: { P: [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["1", "3"], ["2", "3"], ["1", "4"], ["2", "4"]] },
};

const sous = ["a", "b", "c", "ab", "ac", "bc", "abc"];
const sept: StructureSaisie = {
  domaine: sous,
  predicats: {
    P: sous.flatMap((x) => sous.filter((y) => [...x].every((l) => y.includes(l))).map((y) => [x, y])),
  },
};

export const questions: Chapitre = {
  id: "questions",
  titre: "Composition, coïncidence, et Rāzī",
  resume:
    "Les grandes questions de la méréologie : la constitution et la coïncidence (la statue et l'argile), l'identité à travers le temps et les parties temporelles, la composition comme identité, la logique plurielle de Boolos ; la méréologie de Fakhr al-Dīn al-Rāzī : l'inhérence, le tout comme somme, l'antinomie des accidents multi-localisés.",
  notions: [
    { id: "coincidence", nom: "Constitution et coïncidence : la statue et l'argile" },
    { id: "reponses", nom: "Monisme, pluralisme, éliminativisme" },
    { id: "endurance", nom: "Endurantisme et perdurantisme : les parties temporelles" },
    { id: "theseus", nom: "Le bateau de Thésée et l'essentialisme méréologique" },
    { id: "cai", nom: "La composition comme identité" },
    { id: "innocence", nom: "L'innocence ontologique de la méréologie" },
    { id: "plurielle", nom: "Logique plurielle (Boolos) et axiome de fusion unique" },
    { id: "razi-inherence", nom: "Rāzī : l'inhérentisme (composition restreinte)" },
    { id: "razi-reduction", nom: "Rāzī : le tout est la somme de ses parties" },
    { id: "razi-antinomie", nom: "Rāzī : l'antinomie des accidents multi-localisés" },
    { id: "holisme", nom: "Holisme et atomisme des relations ; agrégat et être organisé" },
    { id: "tout-dehors", nom: "Un tout a-t-il un complément ? Le tout de la nature, l'altérité" },
    { id: "razi-contexte", nom: "Rāzī : héritages (falsafa et kalām), œuvres et sources" },
    { id: "razi-causalite", nom: "Rāzī : causalité efficiente, dépendance intra-parties et extra-parties, la fièvre" },
    { id: "razi-typologie", nom: "Rāzī : les structures qui produisent un tout" },
    { id: "razi-avicenne", nom: "Rāzī : Avicenne contre le réductionnisme, l'oxymel, la trichotomie" },
    { id: "razi-effondrement", nom: "Rāzī : l'objection de l'effondrement méréologique" },
    { id: "razi-regle", nom: "Rāzī : la règle contre les accidents multi-localisés et ses fondements" },
    { id: "razi-sorties", nom: "Rāzī : les structures combinatoires comme accidents multi-localisés, les sorties et leurs échecs" },
    { id: "razi-heritage", nom: "Rāzī et Avicenne : genre et différence, matière et forme ; partie formelle au sens large ; composition mentale ; prédication des parties" },
    { id: "razi-forme", nom: "Rāzī : distinctivité contextuelle ; l'objection à l'argument de circularité ; la forme réduite à un accident, différence et propre relatifs" },
    { id: "razi-tradition", nom: "La règle dans la tradition : défenseurs, exceptions (relations symétriques, taʾlīf), analogie du corps et du lieu, définition de l'inhérence" },
    {
      "id": "signes-identite",
      "nom": "= (identité ordinaire), identité plurielle, coïncidence : trois notions, un seul signe ="
    },
  ],
  sections: [
    {
      id: "coincidence",
      titre: "Constitution et coïncidence",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « Les systèmes méréologiques » a présenté le contre-exemple à l'extensionnalité. Voici le détail du débat, car il structure toute la métaphysique des objets matériels.",
        },
        {
          b: "p",
          t: "Un sculpteur façonne une statue dans un bloc d'argile. Les deux occupent le même lieu et semblent avoir les mêmes parties ; pourtant, si l'on écrase la statue en boule, le bloc survit et la statue non. Ils ont donc des propriétés différentes, et par la loi de Leibniz (voir « L'identité et le dénombrement » dans la logique des prédicats), ils seraient distincts : deux objets **coïncidents**. Dans le cas ordinaire, le bloc existait d'ailleurs avant la statue.",
        },
        {
          b: "p",
          t: "Allan Gibbard (« Contingent Identity », 1975) a donné au cas sa forme la plus aiguë et ses noms. Le sculpteur modèle deux moitiés, puis les colle : la statue, *Goliath*, et le morceau d'argile, *Lumpl*, commencent d'exister au même instant, et ils sont détruits ensemble. Ils ont exactement la même histoire ; seule demeure une différence **modale** : Lumpl *pourrait* survivre à un écrasement, Goliath non. Gibbard en conclut, lui, qu'ils sont identiques, mais de façon contingente (voir, dans l'espace « Philosophie », le chapitre « Identité, nécessité et référence : de Frege à Kripke »).",
        },
        {
          b: "def",
          titre: "coïncidence",
          t: "Deux choses **coïncident** (à un moment) quand elles ont les mêmes parties propres (à ce moment) sans être identiques. C'est exactement ce que SSP interdit. Dans le modèle ci-dessous (deux atomes $a$ et $b$ ; un modèle de MM, non d'EM), la statue et l'argile coïncident : elles ont les mêmes parties propres $a$ et $b$ sans être identiques.",
        },
        {
          b: "evaluateur-po",
          structure: coincidents,
          formules: [
            `∃x∃y(x ≠ y ∧ ∃z ${Pp("z", "x")} ∧ ∀z(${Pp("z", "x")} ↔ ${Pp("z", "y")}))`,
            "∀x∀y(∀z(P(z, x) ↔ P(z, y)) → x = y)",
            "P(statue, argile)",
          ],
          legende: "Il existe deux choses distinctes qui ont les mêmes parties propres (vrai) ; mais deux choses qui ont **exactement** les mêmes parties (impropres comprises) sont identiques (vrai : c'est l'antisymétrie) ; la statue n'est pas une partie de l'argile (faux).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Monisme (identité)", t: "Il n'y a qu'un objet. Les propriétés qui semblent différer se disent autrement : selon le « sortal » dont on part (« statue », « motte »), le même objet est dit survivre ou non (Geach, identité relative ; Gibbard 1975, identité contingente ; Lewis, théorie des contreparties, qui en fait des cas de *contreparties* différentes pour un même objet)." },
            { titre: "Pluralisme (constitution)", t: "Il y a deux objets, dont l'un, la statue, est **constitué** par l'autre. La constitution n'est pas l'identité (Wiggins, « On Being in the Same Place at the Same Time », 1968 ; Baker 2000, Fine 2003). Le prix : accepter des objets coïncidents, donc rejeter l'extensionnalité au sens fort. Le cas de Wiggins, un chat et sa partie sans la queue, est présenté dans « Changer et durer : persistance, navire de Thésée et constitution » (espace « Philosophie »)." },
            { titre: "Éliminativisme", t: "Ni la statue ni l'argile, au sens ordinaire, n'existent : il n'y a que des atomes arrangés en forme de statue (van Inwagen, qui ne garde que les simples et les organismes, Merricks ; voir le nihilisme et l'organicisme dans « Sommes et fusions »)." },
            { titre: "Quatre-dimensionnalisme", t: "Les objets ont des parties temporelles. Dans le cas ordinaire, le bloc existe avant la statue et lui survit : il est plus étendu dans le temps, et la statue n'est qu'une de ses parties temporelles ; ils n'ont donc pas les mêmes parties (section suivante). Cette réponse a des racines chez Quine et chez Goodman (*The Structure of Appearance*, 1951), et le recueil de Rea (*Material Constitution*, 1997) la range parmi les réponses classiques. Le cas de Gibbard lui résiste : Goliath et Lumpl ont la même histoire, donc les mêmes parties temporelles ; le perdurantiste doit les identifier, et expliquer autrement leur différence modale (par les contreparties de Lewis, par exemple)." },
          ],
        },
        {
          b: "piege",
          titre: "ce que prouve l'exemple, et ce qu'il ne prouve pas",
          t: "L'argument par la loi de Leibniz est une preuve de non-identité **si** on admet que la statue et le bloc ont des propriétés différentes. Le monisme nie la prémisse, ou dit qu'« avoir des propriétés modales » dépend du nom employé : c'est la voie de Gibbard, qui n'a donc pas forgé ses noms pour prouver la non-identité. La méréologie ne tranche pas : elle donne seulement le vocabulaire (même $Pp$, même $O$) dans lequel chaque camp s'exprime, et dit exactement quel axiome (SSP) chacun accepte.",
        },
      ],
    },
    {
      id: "temps",
      titre: "Le temps : endurance et perdurance",
      blocs: [
        {
          b: "p",
          t: "La méréologie de M à GEM est **atemporelle** : $P(x, y)$ est vraie ou fausse, sans date. Or les parties d'un objet changent : un arbre perd une branche, un navire change de planches. Comment en rendre compte ? Le problème du changement, la persistance et le navire de Thésée sont étudiés pour eux-mêmes dans l'espace « Philosophie » (chapitre « Changer et durer : persistance, navire de Thésée et constitution ») ; on ne retient ici que ce qu'ils font aux axiomes de la partie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Endurantisme", t: "Un objet persiste en étant **tout entier présent** à chaque instant de son existence. Il n'a pas de parties temporelles. Ses parties changent : la partie devient une relation à trois places, $P(x, y, t)$ (« $x$ est partie de $y$ à $t$ »), et les axiomes valent à chaque instant (Thomson 1998, Simons 1987)." },
            { titre: "Perdurantisme (quatre-dimensionnalisme)", t: "Un objet persiste en **s'étendant dans le temps** : il a des **parties temporelles**, comme il a des parties spatiales (Quine, Lewis 1986, Sider 2001). Un arbre est une chose à quatre dimensions, faite de ses stades. La partie reste atemporelle : $P(x, y)$ est vraie tout court." },
            { titre: "Théorie des stades", t: "Les noms désignent des stades, et « persister » se dit par une relation de contrepartie temporelle entre stades (Sider 1996, Hawley 2001)." },
          ],
        },
        {
          b: "p",
          t: "Le perdurantisme a un avantage logique : il garde les axiomes tels quels. Les parties temporelles se traitent comme les parties spatiales, et l'extensionnalité, appliquée à des objets à quatre dimensions, devient plausible (dans le cas ordinaire, la statue est une partie temporelle du bloc d'argile). Il s'attaque aussi au **problème des intrinsèques temporaires** (Lewis 1986) : comment la même chose peut-elle être assise puis debout, si « assis » et « debout » sont incompatibles ? Pour le perdurantiste, ce sont ses stades qui ont ces formes ; l'endurantiste doit relativiser les propriétés au temps.",
        },
        {
          b: "p",
          t: "Le perdurantisme sauve ainsi l'extensionnalité, mais il est **contesté** (Geach 1967, Mellor 1981, Thomson 1983, Haslanger 1989, Markosian 2002) : beaucoup jugent peu plausible qu'une chose ait des parties temporelles. Ces philosophes, qui sont endurantistes, ont une autre sortie : renoncer au principe d'extensionnalité (Simons 1987, Cotnoir 2010) et accepter que deux objets puissent avoir les mêmes parties tout en étant distincts. Choisir entre le perdurantisme et l'abandon de SSP, c'est choisir son prix.",
        },
        {
          b: "ex",
          titre: "des stades et des atomes",
          t: "Si le temps est discret, avec trois instants $t_1, t_2, t_3$ et si le stade de l'objet à chaque instant est un atome, alors l'objet, fusion de ses trois stades, a les sept parties temporelles non vides de l'ensemble des stades : il y a un modèle de GEM à sept éléments (voir « Atomes et divisibilité sans fin »).",
        },
        {
          b: "h",
          t: "Le bateau de Thésée et l'essentialisme méréologique",
        },
        {
          b: "p",
          t: "Plutarque rapporte (*Vie de Thésée*) que les Athéniens conservèrent le navire de Thésée en remplaçant, une à une, ses planches pourries. Hobbes (*De Corpore*, 1655) y ajoute : et si on assemblait les planches retirées pour en faire un navire ? Lequel est le navire de Thésée ? L'extensionnalité semble dire que le premier a perdu son identité dès qu'il a perdu une partie.",
        },
        {
          b: "def",
          titre: "essentialisme méréologique",
          t: "**Essentialisme méréologique** (Chisholm, « Parts as Essential to Their Wholes », 1973 ; *Person and Object*, 1976) : un objet ne peut pas exister sans ses parties : toute partie lui est essentielle. Le premier navire n'est alors pas le même après le remplacement de ses planches. C'est une conséquence extrême de l'extensionnalité si on la lit comme une thèse modale et temporelle ; les endurantistes l'évitent en réservant l'identité à une continuité de forme ou de fonction, les perdurantistes en identifiant le navire à un objet à quatre dimensions, fait de stades successifs.",
        },
      ],
    },
    {
      id: "cai",
      titre: "La composition comme identité",
      blocs: [
        {
          b: "p",
          t: "Plusieurs auteurs (Baxter 1988, Wallace 2011, Cotnoir 2013) soutiennent que la composition **est** une identité : un tout n'est rien de plus que ses parties prises ensemble, une fusion est identique aux choses qu'elle fusionne. Lewis (1991) la tient seulement pour presque une identité. C'est la thèse la plus radicale sur le lien entre le tout et ses parties, et la façon de comprendre l'extensionnalité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Thèse forte", t: "Les $xx$ composent $y$ **si et seulement si** les $xx$ sont identiques à $y$ (identité entre une pluralité et un objet, au sens plein de l'identité)." },
            { titre: "Thèse faible (Lewis)", t: "La composition ressemble à l'identité : elle en a des propriétés (innocence ontologique, unicité), sans en être une." },
            { titre: "Objection du nombre", t: "Les parties sont **plusieurs**, leur fusion est **une** : par la loi de Leibniz, elles ne peuvent pas être identiques. Réponse : le nombre dépend de la façon de compter (compter *sous une description*)." },
          ],
        },
        {
          b: "histoire",
          titre: "l'innocence ontologique",
          t: "Lewis soutient que si la composition est « quasi identité », alors affirmer que la fusion existe en plus de ses parties n'ajoute rien à l'inventaire : « innocence ontologique ». La formule vient de *Parts of Classes* (1991, p. 81). Yi (1999) conteste cette innocence.",
        },
        {
          b: "rem",
          t: "Le débat est surtout une question de logique des **pluriels** : « être identique à plusieurs choses » n'a de sens que dans une logique qui parle de pluralités (section suivante). Sider (2007) et Cotnoir (2013) y montrent des tensions : si une pluralité est identique à l'objet qu'elle compose, la loi de Leibniz force à attribuer à l'une les propriétés de l'autre, ce qui trouble la distinction entre singulier et pluriel.",
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "x = y : l'identité ordinaire",
              "t": "Deux noms pour un seul objet. C'est la relation du premier ordre, qu'on lit avec la loi de Leibniz (indiscernabilité des identiques)."
            },
            {
              "titre": "Les xx = y : l'identité plurielle",
              "t": "Chez Baxter ou Cotnoir, une pluralité est identique à un objet quand ils composent ce dernier. La relation n'est plus entre un objet et un objet : le même signe = relie plusieurs choses et une chose. Elle est censée garder les lois de l'identité, ce qui est discuté."
            },
            {
              "titre": "Coïncidence : pas =",
              "t": "Pour le pluraliste, la statue et le bloc coïncident : mêmes parties propres, sans identité (la statue ne survivrait pas à un écrasement, le bloc si). La coïncidence n'est donc pas =, et c'est justement ce qu'elle a de problématique."
            },
            {
              "titre": "Où l'erreur se cache",
              "t": "Confondre la coïncidence avec l'identité revient à adopter le monisme ; confondre l'identité plurielle avec l'identité ordinaire fait croire que la composition « est » une identité au sens strict, et rend l'innocence ontologique évidente : la discussion est précisément dans ce glissement."
            }
          ]
        },
      ],
    },
    {
      id: "plurielle",
      titre: "Logique plurielle et axiome unique",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « Sommes et fusions » a vu que GEM est, au premier ordre, un schéma. Pour parler de **toute pluralité**, il faut une logique où l'on quantifie sur plusieurs choses à la fois : la quantification **plurielle** de Boolos (1984), dont le chapitre « Est-ce encore de la logique ? » de la logique du second ordre donne la lecture ($∃X$ : « il y a des choses $X$… ») et le débat. Avec la sémantique pleine, l'axiome ci-dessous est celui qui donne le théorème de Tarski.",
        },
        {
          b: "formule",
          f: "∀X(∃x X(x) → ∃z(∀y(X(y) → P(y, z)) ∧ ∀u(P(u, z) → ∃y(X(y) ∧ ∃w(P(w, u) ∧ P(w, y))))))",
          l: "so",
          legende: "Le **principe de somme générale** : toutes choses $X$, s'il y en a au moins une, ont une fusion $z$. Un seul axiome remplace le schéma du premier ordre.",
        },
        {
          b: "rem",
          t: "On dit parfois que Lewis exploite cette logique pour dire que la fusion est « innocente » : parler d'une fusion n'est qu'une manière de parler *plusieurs* choses en une seule fois, sans en poser une de plus. Mais c'est l'objet d'une discussion qu'on ne reprend pas ici.",
        },
        {
          b: "retenir",
          t: [
            "La coïncidence est un modèle de M ou MM qui viole SSP : c'est l'objet d'un débat entre monisme, pluralisme et éliminativisme.",
            "Le temps se traite par des parties temporelles (perdurantisme) ou par une partie relativisée au temps (endurantisme).",
            "La composition comme identité : la fusion n'est rien de plus que ses parties ; elle suppose une logique des pluriels.",
          ],
        },
      ],
    },
    {
      id: "holisme",
      titre: "Le tout a-t-il un dehors ? Holisme, agrégats, altérité",
      blocs: [
        {
          b: "h",
          t: "Un tout a-t-il un complément ?",
        },
        {
          b: "p",
          t: "Un raisonnement célèbre procède ainsi : si l'on considère la nature comme un tout fini et relatif, comme un ensemble, on lui suppose un complémentaire ; il y a donc de l'« autre » que la nature, et une transcendance. L'argument est fallacieux, et la méréologie aide à voir pourquoi. En théorie des ensembles, il n'y a pas d'ensemble de tous les ensembles (paradoxe de Russell : voir le chapitre « Les paradoxes des ensembles » de la logique « Paradoxes et vérité ») ; le complémentaire d'un ensemble ne se calcule que dans un univers fixé, et il est **vide** quand l'ensemble est l'univers entier. En méréologie, l'Univers $U$ existe dans GEM et n'a **pas de complément** : rien n'est disjoint de lui, puisque tout en est partie (voir « Sommes et fusions »). Supposer que la nature a un complémentaire non vide, c'est donc supposer ce qu'on voulait prouver : que la nature n'est pas tout.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'autre en nombre, l'autre en nature", t: "Un autre peut l'être de deux façons : un second exemplaire de la même espèce (autre en nombre) ou une chose d'une autre espèce (autre en nature). Une modélisation ensembliste de l'altérité écrit « soi = Tout moins altérité », soit $A$ égal à l'univers privé du complémentaire de $A$. C'est un modèle, non un théorème : le Tout comme ensemble n'existe pas dans ZF (Russell, Cantor)." },
          ],
        },
        {
          b: "h",
          t: "Agrégat et être organisé",
        },
        {
          b: "p",
          t: "Un **agrégat** est un assemblage dû au hasard : un tas de sable, que la gravité a tassé ; un **coagrégat** est un agrégat hétérogène. Un être **organisé** est un assemblage dont les parties ont des fonctions et concourent à un effet attendu. La méréologie ne connaît que la somme simple : elle ne distingue pas un tas d'un organisme. L'organisé suppose une finalité (Kant : le produit organisé comme fin naturelle, *Critique de la faculté de juger*, § 65). La suite de la discussion se trouve dans « Sommes et fusions » (touts intégraux et agrégats).",
        },
        {
          b: "h",
          t: "Holisme et atomisme des relations",
        },
        {
          b: "def",
          titre: "holisme, atomisme des relations",
          t: [
            "Une partie peut-elle être ce qu'elle est sans le tout où elle se trouve ? Le **holisme** répond non : une partie n'est ce qu'elle est qu'en raison de ce qui est autre dans le tout (Hegel, Bradley : les relations sont **internes**, elles constituent les termes qu'elles relient). L'**atomisme** des relations répond oui (Russell, Moore : les relations sont **externes**, elles laissent leurs termes inchangés).",
            "Cet atomisme n'est pas celui du chapitre précédent : il ne parle pas de parties dernières, mais de la nature des relations. Chez Rāzī, c'est le tout qui dépend de ses parties (voir l'antériorité conceptuelle, au chapitre « La relation de partie ») ; le holisme renverserait cette priorité.",
          ],
        },
      ],
    },
    {
      id: "razi",
      titre: "La méréologie de Fakhr al-Dīn al-Rāzī",
      blocs: [
        {
          b: "p",
          t: "Ce qui suit rend compte, d'après l'étude de Zamboni (« Falling to Pieces », *Nazariyat* 11/2, 2025), de la méréologie de Fakhr al-Dīn al-Rāzī (vers 1149-1210) dans le *Mulakhkhaṣ* et les *Maṭālib al-ʿāliya*. Elle n'est pas formalisée : les comparaisons avec la méréologie moderne sont de l'interprète. Ses propriétés fondamentales de la partie (antériorité, absence de partie négative…) ont été vues au chapitre « La relation de partie » ; son atomisme final, au chapitre « Atomes et divisibilité sans fin ». Restent trois thèses.",
        },
        {
          b: "p",
          t: "La méréologie de Rāzī est un **assemblage**. L'inhérentisme (un vrai tout exige qu'une partie dépende asymétriquement des autres, le plus souvent par inhérence) prolonge l'hylomorphisme des philosophes (*falāsifa*) et la théorie avicennienne de la définition. Le réductionnisme (le tout est la somme de ses parties) vient du kalām atomiste. Rāzī tient ensemble ces deux héritages, et c'est de leur rapprochement, avec le rejet des accidents multi-localisés, que naissent les difficultés étudiées plus bas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les œuvres de Rāzī où se trouve cette méréologie", t: "*al-Mulakhkhaṣ fī l-ḥikma wa-l-manṭiq* (« Le résumé, sur la philosophie et la logique ») ; *al-Mabāḥith al-mashriqiyya* (« Les recherches orientales », métaphysique et physique) ; *al-Maṭālib al-ʿāliya* (« Les hautes questions », théologie) ; *Sharḥ ʿUyūn al-ḥikma* (commentaire d'Avicenne) ; *Sharḥ al-Ishārāt wa-l-tanbīhāt* (commentaire des *Directives et remarques* d'Avicenne) ; *al-Arbaʿīn fī uṣūl al-dīn* (« Les quarante », sur les principes de la religion) ; *Muḥaṣṣal afkār al-mutaqaddimīn wa-l-mutaʾakhkhirīn* (« Le résumé des pensées des anciens et des modernes »)." },
            { titre: "Avicenne et son école", t: "Avicenne (Ibn Sīnā, mort en 1037) : *Kitāb al-Shifāʾ*, dans ses parties *Madkhal* (l'introduction logique) et *Ilāhiyyāt* (la métaphysique) ; son disciple Bahmanyār : *al-Taḥṣīl*. Ce sont les sources de la méréologie avicennienne que Rāzī discute." },
            { titre: "Le kalām", t: "Ibn al-Malāḥimī (réductionniste atomiste) et, par lui, Abū l-Ḥusayn al-Baṣrī (mort en 1044), dont Rāzī reprend notamment la règle contre les accidents multi-localisés." },
            { titre: "Yaḥyā ibn ʿAdī", t: "Mort en 974, logicien et traducteur de l'école de Bagdad, il a composé un traité *Maqāla fī l-kull wa-l-ajzāʾ* (« Traité du tout et des parties »), où il propose des définitions de ces notions ; Rāzī, lui, n'en donne pas." },
          ],
        },
        {
          b: "h",
          t: "1. L'inhérentisme : un tout n'est pas n'importe quelle collection",
        },
        {
          b: "p",
          t: "Pour Rāzī, un « vrai tout » n'est pas une collection quelconque : il exige que **l'une au moins de ses parties dépende des autres de façon asymétrique**, c'est-à-dire sans que les autres dépendent d'elle. Le cas typique est l'**inhérence** (*ḥulūl*) : une partie « formelle » inhère dans une ou plusieurs parties « matérielles » (la forme corporelle dans la matière première). Une dépendance envers un tiers extérieur ne suffit pas : la volonté et la blancheur d'un même homme dépendent toutes deux de lui, mais aucune ne dépend de l'autre, et leur assemblage n'est qu'une quiddité « incomplète ».",
        },
        {
          b: "def",
          titre: "partie formelle, partie matérielle, partie distinctive",
          t: [
            "Dans un tout, la **partie matérielle** est celle qui reçoit : la matière, ou le sujet dans lequel autre chose inhère. La **partie formelle** est celle qui inhère dans une autre partie. Une partie est **distinctive** quand elle permet de distinguer le tout de toutes les autres quiddités.",
            "Avec Zamboni, on prend « partie formelle » au sens large : toute partie qui inhère dans une autre, **sans supposer** qu'elle soit distinctive. Ce choix de vocabulaire est nécessaire, car Rāzī admet des parties formelles qui ne distinguent rien (question 3 ci-dessous).",
          ],
        },
        {
          b: "p",
          t: "**L'héritage d'Avicenne.** Pour Avicenne, une définition réelle énumère toutes et seulement les parties essentielles d'une quiddité, et sa structure double celle de la chose : la **différence** répond à la partie formelle distinctive, le **genre** à la partie matérielle non distinctive. L'humain est ainsi une âme rationnelle (la différence « rationnel ») dans un corps animal (le genre « animal ») ; le nombre dix, une pluralité d'unités (le genre « multiplicité discrète ») qui reçoit une forme, la dixité (la différence de « dix »). Là où la chose n'a pas de telles parties (une couleur, une âme), Avicenne remarque que genre et différence sont construits par l'esprit, remarque dont l'école avicennienne fera la doctrine de la **composition mentale** (*tarkīb dhihnī*) ; Rāzī la refuse et conclut plutôt que ces quiddités ne sont pas définissables. Ces points sont développés dans l'espace « Philosophie », chapitre « Identité, individuation, universaux, parties et touts », section « Parties formelles et matérielles ».",
        },
        {
          b: "def",
          titre: "dépendance intra-parties, dépendance extra-parties",
          t: "Dans la formulation de l'inhérentisme d'après l'interprétation d'Ibrahim (2020), la dépendance requise est une dépendance entre une partie du tout et les autres : on la dit **intra-parties** (la traduction française de l'étude de Zamboni écrit « infra-parties »). On l'oppose à la dépendance **extra-parties**, celle d'une partie envers quelque chose qui n'est pas une partie du tout. Les conditions auxquelles une collection est un vrai tout s'appellent conditions de composition (ou de constitution) méréologique : c'est le problème de la « question spéciale de la composition » (voir « Sommes et fusions »), que l'universalisme résout d'un mot en disant que toute collection compose un tout.",
        },
        {
          b: "p",
          t: "**Pourquoi une dépendance dans un seul sens ?** Si deux parties dépendaient l'une de l'autre, aucune ne pourrait exister avant l'autre : le tout serait circulaire. Seule une dépendance **monodirectionnelle** (asymétrique) donne un ordre ; ici, le lien est l'inhérence de la forme dans la matière.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Question 1 : l'inhérence est-elle toujours requise ?", t: "Oui : c'est la forme que prend la dépendance asymétrique entre parties dans presque tous les cas. L'hypothèse concurrente serait la causalité efficiente : une cause et son effet constitueraient deux parties, l'effet dépendant de la cause et non l'inverse. Les exemples de Rāzī (dix, une préparation médicinale, une armée) ne prouvent l'inhérence que pour ces touts, car il les présente seulement pour couper court à une objection ; mais d'autres textes montrent qu'elle est toujours requise : sans elle, cause et effet ne forment pas un tout. Le raisonnement vaut pour toute cause efficiente : Dieu, cause efficiente absolue de l'univers, en gouverne aussi le cours (*tadbīr*) ; si la causalité efficiente suffisait, Dieu et le monde formeraient un tout, ce que Rāzī ne peut admettre. Il en tire une objection contre Avicenne : l'âme rationnelle n'inhère pas dans le corps, elle le gouverne seulement, si bien que l'humain avicennien ne serait pas une quiddité vraiment une (voir « Âme et volonté dans la tradition islamique », espace « Philosophie »). La causalité efficiente est souvent inutile et toujours insuffisante : elle accompagne l'inhérence, soit en conséquence d'elle (la fièvre, question 2), soit à côté d'elle (la matière est cause de la forme qu'elle porte)." },
            { titre: "Question 2 : suffit-elle ?", t: "Non. La fièvre est faite de deux attributs d'un même corps : la corruption des humeurs, plus étroite en extension, et l'élévation de la chaleur, plus large, que la première cause ; leur somme porte un nom unique. Structure à deux couches : (1) extra-parties, chacun des deux attributs inhère dans le même sujet (le corps) ; (2) intra-parties, la corruption cause la chaleur. Ni l'inhérence extra-parties seule, ni la causalité seule ne donnent la dépendance monodirectionnelle requise : il faut leur combinaison. Ici le genre (la fièvre comme chaleur) est l'attribut causé, large ; la différence est l'attribut-cause, étroit." },
            { titre: "Question 3 : les parties formelles sont-elles toujours distinctives ?", t: "Non, et de trois façons. (a) Matière et forme peuvent être également distinctives : pour les philosophes, le « corps » est fait de matière première et de forme corporelle, et l'une comme l'autre le distinguent de ce qui n'est pas corporel (un ange, une intelligence) ; Rāzī n'accepte pas cet hylomorphisme du corps, mais s'en sert pour montrer que le cas est concevable. (b) La matière peut être distinctive et la forme non : si « humain blanc » et « mur blanc » sont de vrais touts, le blanc, leur partie formelle, leur est commun, et ce sont les sujets, l'humain et le mur, qui les distinguent. Rāzī abandonne ainsi l'hypothèse avicennienne d'une forme toujours distinctive. (c) Surtout, la distinctivité dépend du contexte, alors qu'Avicenne la tenait pour fixe. Dans le composé d'« animal » et de « blancheur », si l'on veut le distinguer de l'animal non blanc, « animal » joue le rôle de genre et « blanc » celui de différence ; si l'on veut le distinguer du blanc non animal, c'est l'inverse." },
            { titre: "Question 4 : la forme peut-elle causer la matière ?", t: "Avicenne le soutenait : la différence, c'est-à-dire la forme, serait cause de l'existence de la portion de matière où elle se trouve. Rāzī répond non : la matière subsiste quand la forme est anéantie, alors qu'un effet ne survit pas à sa cause. Le corps d'un cheval persiste après la mort du cheval : la forme, ce par quoi il était cheval, a disparu, la matière demeure ; si la forme causait la matière, celle-ci disparaîtrait avec elle (cet argument ne vaut que pour les formes qui apparaissent puis disparaissent). De plus la forme dépend déjà de la matière par l'inhérence, ce qui rendrait la causalité circulaire. Des causes de même espèce n'ont pas d'effets différents." },
          ],
        },
        {
          b: "p",
          t: "**Pourquoi une partie non distinctive ne cause pas la partie distinctive.** Raisonnement en quatre temps (note 51 de l'étude) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La partie non distinctive d'une quiddité est, par définition, présente aussi dans une autre quiddité.",
            "Des causes de même espèce ont des effets de même espèce.",
            "Supposons que la partie distinctive soit l'effet de la non distinctive : elle serait alors présente, elle aussi, dans l'autre quiddité, et ne distinguerait rien.",
            "C'est absurde : donc la partie non distinctive ne cause pas la distinctive.",
          ],
        },
        {
          b: "rem",
          titre: "deux suites de la question 4",
          t: [
            "**L'objection à l'argument de circularité.** Un avicennien peut répondre que la forme causerait d'abord la matière, puis y inhérerait, sans dépendre d'elle pour exister : plus de cercle. Dans le *Mulakhkhaṣ*, Rāzī avoue ne pas avoir de réponse décisive, mais note que l'objection coûte cher aux avicenniens, car elle les oblige à renoncer à d'autres de leurs thèses ; dans les *Maṭālib*, il l'écarte par une évidence : la dépendance est comprise dans le concept même d'inhérence. D'après Zamboni, c'est aussi la discussion qui répond à l'objection que Rāzī se faisait contre la propriété [3] : ce qui inhère pourrait causer son sujet, et donc ne pas lui être postérieur (voir « La relation de partie »).",
            "**La forme n'est plus qu'un accident.** Pour Avicenne, ce qui sépare une forme substantielle d'un accident est sa causalité sur son sujet. Si la forme ne cause pas la matière, la différence n'est plus qu'un propre de la matière, et être différence ou propre devient **relatif** au tout considéré : la chaleur est la différence de « corps chaud », et la légèreté un propre qui l'accompagne ; dans « corps léger », c'est l'inverse. Relatif n'est pas arbitraire : être parent ou enfant dépend aussi du terme considéré, et c'est un fait objectif.",
            "Ces deux points sont développés dans « Identité, individuation, universaux, parties et touts » (espace « Philosophie », section « Parties formelles et matérielles ») et dans « Les cinq universaux » de la logique arabe classique (manṭiq).",
          ],
        },
        {
          b: "ex",
          titre: "un orchestre",
          t: "Un orchestre est composé de musiciens individuels ; ce qui en fait un orchestre est une organisation d'ensemble (sa « structure combinatoire »), qui dépend des musiciens, non l'inverse. Une simple collection de musiciens, sans cette dépendance asymétrique, serait au mieux un tout construit par l'esprit (*iʿtibārī*). Une pierre posée près d'un homme ne forme pas avec lui une nature unie : aucune des deux ne dépend de l'autre. En revanche dix unités, une préparation médicinale, une armée, une ville sont de vrais touts : la structure d'ensemble (*hayʾa ijtimāʿiyya*) est une partie formelle qui dépend de toutes les autres parties.",
        },
        {
          b: "p",
          t: "**Les structures qui produisent un tout.** D'après l'étude, on peut classer ainsi les structures qui font d'un ensemble de parties un vrai tout.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) Inhérence d'une partie dans une autre : (aa) forme distinctive, matière non distinctive", t: "Sans causalité entre les parties. (aaa) Une forme qui n'impose aucun ordre à la matière : un nombre. (aab) Une forme qui impose une structure : un artefact. (aac) Une structure avec des attributs nouveaux : un organisme." },
            { titre: "(ab) Matière distinctive, forme non distinctive", t: "(aba) La matière cause la forme : « humain mobile » (la quiddité plus un implicat plus large qu'elle). (abb) Sans causalité : « humain blanc » (la quiddité plus un accident plus large)." },
            { titre: "(ac) Matière et forme également distinctives", t: "(aca) La matière cause la forme : « humain risible » (la quiddité plus un implicat équivalent en extension). (acb) Sans causalité : le « corps » des philosophes (voir la question 3 ci-dessus). Rāzī ne cite pas explicitement ce cas : l'auteur de l'étude l'infère." },
            { titre: "(b) Causalité entre parties, conditionnée par l'inhérence des deux dans un tiers", t: "La fièvre (voir la question 2 ci-dessus). Les structures omises sont celles qui contredisent un principe déjà établi, par exemple la forme cause de la matière." },
          ],
        },
        {
          b: "rem",
          t: "On rapproche volontiers cette thèse de la **composition restreinte** (van Inwagen, Koslicki : voir « Sommes et fusions ») : tous les ensembles ne composent pas un vrai tout. Mais Rāzī répond à sa propre question et n'emploie pas le vocabulaire moderne ; on ne lui attribue pas la réponse de van Inwagen.",
        },
        {
          b: "rem",
          titre: "un problème laissé ouvert : la prédication des parties",
          t: "Pour Rāzī, une prédication vraie se fonde toujours sur un rapport entre une entité et un attribut. Or, par la propriété [3], une partie n'est jamais un attribut du tout. Que fonde alors « l'homme est rationnel », si la rationalité est une partie de l'humanité ? Rāzī envisage que la partie et le tout partagent la même existence, et rejette aussitôt l'idée : une existence unique dans plusieurs parties serait un accident multi-localisé (section 3), et la partie perdrait sa priorité d'existence, ou bien existerait deux fois. D'après Zamboni, le problème reste sans solution chez Rāzī. Les trois structures de la prédication qu'il admet sont exposées dans « Identité, individuation, universaux, parties et touts », section « Parties et touts » (espace « Philosophie »).",
        },
        {
          b: "h",
          t: "2. Le réductionnisme : le tout est la somme de ses parties",
        },
        {
          b: "p",
          t: "D'origine kalāmique (Ibn al-Malāḥimī, atomiste : seuls existent les atomes, les accidents et Dieu), le réductionnisme dit que **le tout est identique à la somme de ses parties** : énumérer toutes les parties épuise le tout. Il s'oppose au non-réductionnisme d'Avicenne (le tout est autre chose, une entité émergente). Ibn al-Malāḥimī argumente : le tout et la somme sont inséparables dans la pensée, donc identiques. Rāzī refuse cette prémisse : père et fils sont inséparables sans être identiques.",
        },
        {
          b: "p",
          t: "Le kalām n'est pas d'un seul bloc. Ses accidents forment une catégorie plus étroite que celle d'Aristote (qualités sensibles, vie, *akwān* ou déterminations de lieu, *taʾlīf* ou adhésion), où un tout irréductible n'a pas de place. Les ashʿarites refusent toute unité réelle aux touts, même aux humains. Pour Ibn al-Malāḥimī, un organisme n'est un qu'en un sens extrinsèque ou métaphorique : il est difficile à défaire, il a des pouvoirs que ses parties isolées n'ont pas, et il porte un nom qui ne leur convient pas. Les Bahshamites sont peut-être non réductionnistes : Benevich lit leurs humains comme des « composés substantiels », lecture qui demanderait une catégorie propre (peut-être les *aḥwāl*). Voir « Ontologie du kalām et des falāsifa », dans « Identité, individuation, universaux, parties et touts » (espace « Philosophie »).",
        },
        {
          b: "ex",
          titre: "le lit et l'oxymel",
          t: "Pour les falāsifa, des planches assemblées donnent un lit, quelque chose qui n'est ni telle planche, ni leur somme. Un mélange de vinaigre et de miel donne l'oxymel, une boisson : quelque chose d'autre qu'eux. Les mutakallimūn répondent qu'il n'y a rien d'autre que les ingrédients, arrangés : l'oxymel n'est pas une entité de plus. Ibn al-Malāḥimī écarte aussi l'idée que la somme des parties causerait l'existence d'un tout qui viendrait s'y ajouter (par survenance) ; Rāzī le suivra : il n'y a pas, en plus des parties arrangées, un effet appelé tout.",
        },
        {
          b: "p",
          t: "**Avicenne contre le réductionnisme.** Pour Avicenne (*Shifāʾ*, *Ilāhiyyāt*), la quiddité d'un composé hylomorphe est cette composition même, l'unité qui naît de la forme et de la matière. Son argument : (P1) on peut connaître une quiddité composite sans penser à ses parties (concevoir l'« humain » sans penser « animal » ni « rationnel ») ; (P2) si le tout était identique à la somme de ses parties, le concevoir reviendrait à concevoir chacune d'elles ; donc le tout n'est pas identique à la somme. Il y a aussi un soutien indirect : si une définition réelle (la somme des parties de la quiddité) était identique à la chose définie, elle serait circulaire et sans information ; pour qu'elle informe, il faut que le définiens diffère du défini. La prémisse cachée est que ce qui est vrai de la manière dont on conçoit une chose l'est aussi de ce qui lui est identique, une substitution des identiques que les contextes de connaissance rendent délicate.",
        },
        {
          b: "p",
          t: "**Où Rāzī se sépare d'Avicenne.** Avicenne (*Shifāʾ*, partie *Madkhal*) soutient seulement que, lorsqu'on conçoit à la fois les parties et le tout, on voit immédiatement que les parties sont antérieures. Rāzī soutient plus : la connaissance du tout dépend de la connaissance de chaque partie. Ce désaccord vient d'un autre, plus profond : Rāzī est réductionniste, Avicenne non ; si le composé est une somme, la connaître suppose de connaître ses éléments. Quant à la priorité existentielle, Avicenne la défend déjà, avec des réserves (*Shifāʾ*, partie *Ilāhiyyāt*) ; la priorité conceptuelle, elle, est propre à Rāzī.",
        },
        {
          b: "p",
          t: "Rāzī donne un argument par trichotomie : entre un tout et la somme de ses parties, il n'y a que trois relations possibles, l'**identité**, l'**inclusion** (la somme est interne au tout) et l'**extériorité** (la somme est externe) ; les deux dernières sont immédiatement fausses ; reste l'identité.",
        },
        {
          b: "p",
          t: "**Pourquoi les deux dernières branches sont fausses.** L'inclusion : la somme de toutes les parties serait alors l'une d'elles (ou serait comprise dans l'une d'elles), ce qui est impossible puisque toute partie est plus petite que la somme. L'extériorité : la somme des parties d'une quiddité ne peut être quelque chose d'étranger à cette quiddité, puisque ce sont ses propres parties. Reste l'identité : c'est un raisonnement par élimination, un syllogisme disjonctif à trois membres dont deux branches sont rejetées. Sa validité est acquise ; la question de fond est l'exhaustivité de la disjonction (voir le piège suivant).",
        },
        {
          b: "piege",
          titre: "une trichotomie incomplète ?",
          t: "En méréologie classique, deux choses quelconques peuvent se **chevaucher partiellement** sans que l'une soit partie de l'autre et sans être disjointes : dans le modèle à sept éléments du chapitre « Les systèmes méréologiques », $ab$ et $bc$. La trichotomie « identité, inclusion, extériorité » n'est donc pas exhaustive pour des choses quelconques. Elle l'est pourtant pour un tout et la somme de *ses* parties : en EM, un tout est la fusion de ses parties, donc identique à leur somme (unicité de la fusion). Remarque du rédacteur du cours, ni de Rāzī ni de Zamboni : la conclusion de Rāzī est un théorème de la méréologie classique ; on ne dit pas que son argument est complet pour autant.",
        },
        {
          b: "p",
          t: "Deux conséquences. D'abord, une **définition réelle** qui énumère toutes les parties d'une chose n'est pas informative : le définiens, antérieur au défini, serait identique à lui. Ensuite, si le tout est la somme de ses parties, comment ses parties lui seraient-elles antérieures ? Rāzī distingue la **priorité distributive** (chaque partie est antérieure au tout) de la **priorité collective** (les parties prises ensemble le seraient) : seule la première est acceptée, car elle se lit comme la conjonction « $P_1$ est antérieure au tout et $P_2$ est antérieure au tout », et non comme une priorité de la somme, qui est le tout.",
        },
        {
          b: "histoire",
          titre: "après Rāzī : la définition informe-t-elle ?",
          t: "Naṣīr al-Dīn al-Ṭūsī (1201-1274) défend la définition des philosophes contre Rāzī en soutenant que le tout excède la somme de ses parties. La plupart des auteurs postérieurs (al-Khūnajī, al-Abharī, al-Kātibī, al-Ījī, al-Jurjānī, Quṭb al-Dīn al-Taḥtānī) gardent au contraire un réductionnisme proche du sien, et cherchent ailleurs ce que la définition apprend. Le débat est exposé au chapitre « La définition » de la logique arabe classique (manṭiq).",
        },
        {
          b: "piege",
          titre: "une tension non levée",
          t: "La distinction collectif/distributif écarte l'auto-antériorité mais pas l'objection de fond : sous un réductionnisme strict, la loi de Leibniz exigerait que les parties, prises ensemble, aient les propriétés du tout, y compris celle d'être antérieures à chacune de ses parties (voir plus haut Sider 2007, Cotnoir 2013). Cette difficulté est celle de la littérature moderne, non celle que Rāzī formule.",
        },
        {
          b: "p",
          t: "**L'objection de l'effondrement méréologique.** Si le tout est la somme de ses parties, l'existence d'une quiddité composite dépend de celle de ses parties, et les parties de la quiddité sont la même chose que la quiddité : la quiddité dépendrait donc d'elle-même, ce qui est absurde. Même problème pour la conception : connaître la chose ne peut dépendre de connaître la même chose. Si l'on supprime le tout pour sauver la priorité, on retombe dans le nihilisme (seules des parties existent) ; mais alors on perd le tout dont les parties sont censées être antérieures. C'est l'« effondrement » méréologique.",
        },
        {
          b: "h",
          t: "3. L'antinomie des accidents multi-localisés",
        },
        {
          b: "p",
          t: "Un **accident multi-localisé** est un accident numériquement un qui inhère en plusieurs sujets à la fois ; un accident **mono-localisé** n'a qu'un sujet. Rāzī rejette les premiers (sinon, un corps pourrait être en deux lieux ; et deux accidents mono-localisés seraient indiscernables d'un accident multi-localisé).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Accident mono-localisé : les couleurs de l'atomisme du kalām", t: "La multiplicité numérique de l'accident suit celle de son sujet. Dans l'atomisme du kalām, chaque couleur est un accident d'un seul atome : si deux atomes sont noirs, il y a deux noirceurs, non une seule." },
            { titre: "Accident multi-localisé : la dixité", t: "Selon la falsafa, la dixité (la forme de « dix ») est une seule entité qui est dans chacune des dix unités à la fois." },
          ],
        },
        {
          b: "p",
          t: "**Les fondements de la règle.** Rāzī reprend à Abū l-Ḥusayn al-Baṣrī, par la voie d'Ibn al-Malāḥimī, trois fondements : (1) la connaissance immédiate qu'un accident ne peut pas être en deux sujets ; (2) l'argument d'indiscernabilité ; (3) l'analogie du corps et du lieu (un corps ne peut être en deux lieux). Pour (2), mettons une noirceur étendue sur deux moitiés d'une tache. Qu'il y ait une seule noirceur dans les deux moitiés, ou une noirceur dans chacune, l'œil voit la même chose : on ne pourrait pas décider s'il y en a une ou deux ; or nous savons immédiatement qu'on peut distinguer un de deux. Un accident multi-localisé est donc exclu, car il serait remplacé par deux contreparties mono-localisées aux mêmes propriétés (sauf l'unité numérique) ; selon la formule de Rāzī, « les deux accidents, en tant que deux, seraient comme un seul accident ».",
        },
        {
          b: "p",
          t: "Rāzī invoque la règle dans plusieurs contextes : contre la forme unitaire spécifique d'un nombre, qui ne peut inhérer à toutes ses unités ; contre une efficacité causale unique qui serait à la fois dans l'existence et dans la quiddité d'une cause ; contre une forme corporelle unique d'un corps continu, qui ne peut inhérer à plusieurs portions de matière à la fois ; contre une existence unique commune à toutes les parties d'une quiddité composée.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Une règle commune aux deux traditions", t: "Le refus des accidents multi-localisés est l'opinion courante de la falsafa et du kalām : Ibn Fūrak l'attribue à al-Ashʿarī lui-même ; Abū l-Ḥusayn al-Baṣrī et Ibn al-Malāḥimī la défendent ; Avicenne refuse qu'un accident soit dans deux sujets, sous réserve des formes substantielles, qui ne sont pas pour lui des accidents." },
            { titre: "Des exceptions", t: "Les deux traditions ont leurs minorités. Certains premiers falāsifa tiennent une relation symétrique (la fraternité, la proximité) pour un seul accident présent dans ses deux termes. La plupart des Bahshamites font de l'adhésion (*taʾlīf*), l'accident qui fonde la solidité des corps, un seul accident dans deux atomes à la fois ; selon Ibn Mattawayh, Abū l-Hudhayl fut le premier à le soutenir." },
            { titre: "L'analogie du corps et du lieu, et la définition de l'inhérence", t: "Pour certains théologiens, l'analogie est plus qu'une analogie : inhérer, ce serait occuper un lieu par dérivation, là où se trouve le sujet. Rāzī refuse cette conception : l'inhérence est pour lui l'attache particulière d'une chose à une autre, telle que l'une soit qualifiée par l'autre (le mur est dit blanc par sa blancheur). D'après la lecture de Zamboni, il garde l'analogie parce que l'inhérence et l'occupation de l'espace sont deux « marqueurs de multiplication » : une localisation, une entité ; plusieurs localisations, plusieurs entités. Al-Kātibī jugera l'analogie injustifiée." },
          ],
        },
        {
          b: "p",
          t: "Ces trois points sont développés, avec les références, dans « Identité, individuation, universaux, parties et touts », section « Inhérence » (espace « Philosophie »). On en retient ici que la règle n'allait pas de soi : la même tradition qui la pose admet, pour l'adhésion, un accident unique dans deux atomes.",
        },
        {
          b: "p",
          t: "Or les « structures combinatoires » qui font les touts, l'unité du tout, son existence, la totalité elle-même devraient être de tels accidents : une seule structure appartient à plusieurs parties. D'où un **trilemme** : trois principes que Rāzī tient et qui sont incompatibles.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout ce qui existe dans un sujet est un accident.",
            "La structure d'ensemble qui fait d'un tas de bois une table existe dans les morceaux ensemble, non dans l'un d'eux ni dans chacun isolément.",
            "C'est donc un accident dans plusieurs sujets : un accident multi-localisé.",
            "Or les accidents multi-localisés sont impossibles.",
            "Il n'y a donc pas de table, pas de tout : les morceaux n'ont pas de partie formelle.",
          ],
        },
        {
          b: "p",
          t: "Il en va de même des propriétés des touts comme touts : l'unité d'un tout n'est dans aucune de ses parties ni dans chacune isolément, elle est dans toutes ensemble ; même chose pour l'existence du tout, si elle diffère de celle de ses parties ; quant à la totalité, c'est un attribut du tout par rapport à ses parties, qui, par définition, n'est pas dans une seule partie. Ces trois propriétés sont donc multi-localisées.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(1) Pas d'accident multi-localisé", t: "Il n'y a pas d'accident numériquement un dans plusieurs sujets." },
            { titre: "(2) Les parties formelles sont multi-localisées", t: "La structure, l'unité, l'existence et la totalité d'un tout sont des accidents qui inhèrent dans plusieurs parties à la fois." },
            { titre: "(3) Il y a de vrais touts", t: "Des touts existent au sens de l'inhérentisme." },
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Première sortie : poser un sujet unitaire", t: "La triangularité n'est pas répartie dans les trois côtés, mais dans le triangle entier, qui est un sujet un. Objection de Rāzī : l'unité de ce sujet est elle-même un accident qui se trouve dans plusieurs côtés ; le problème est reculé d'un cran." },
            { titre: "Seconde sortie : un accident composé", t: "La triangularité est faite de trois accidents, un par côté. Mais un tel composé est lui-même un tout, qui exige une structure combinatoire (de second ordre), une unité, une existence : multi-localisées à leur tour. La régression continue." },
          ],
        },
        {
          b: "p",
          t: "Les deux sorties ne font donc que déplacer le problème. Le dilemme sur l'unité des parties assemblées : elles acquièrent toutes une unité unique (accident multi-localisé), chacune une portion (l'unité se divise), ou aucune (pas d'unité de composé, donc les simples ne sont parties de rien). L'antinomie reste ouverte dans l'article. Remarque du rédacteur du cours, non de Zamboni : l'argument d'indiscernabilité passe de ce qu'on ne saurait plus *distinguer* (indiscernabilité épistémique) à ce qui n'*existe* pas ; la littérature sur Leibniz sépare ces deux plans.",
        },
        {
          b: "rem",
          titre: "une antinomie réelle",
          t: [
            "Rāzī ne tient pas toujours la règle : il lui arrive de poser l'existence de structures combinatoires comme contre-exemple à « pas d'accident multi-localisé » (*Mulakhkhaṣ*). Il estime la croyance aux structures combinatoires au moins aussi fondée que la règle : contre l'existence de ces structures il invoque la règle, et contre la règle il invoque leur existence. Il n'a pas choisi entre les deux, ce qui est le signe d'une antinomie, non d'une simple erreur.",
            "Rāzī laisse d'autres antinomies sans solution (par exemple celle de la connaissabilité du non-être). Celle des accidents multi-localisés est particulière : il ne la formule jamais comme telle, et elle reste implicite au lieu d'être explicitement thématisée.",
            "Bilan de l'étude : l'inhérentisme de Rāzī s'inspire de l'hylomorphisme, mais il refuse systématiquement la distinction avicennienne entre accidents et formes substantielles (la dépendance serait circulaire) et l'hypothèse que les parties formelles soient toujours distinctives.",
          ],
        },
        {
          b: "rem",
          titre: "et le paradoxe de Ménon ?",
          t: "Rāzī est aussi l'auteur d'une discussion du paradoxe de Ménon et de l'« inconnu absolu ». Elle ne relève pas de la méréologie : on la trouvera dans la logique « Paradoxes et vérité », au chapitre « Paradoxes de la connaissance ».",
        },
        {
          b: "retenir",
          t: [
            "Inhérentisme : un tout exige une dépendance asymétrique entre ses parties, en général l'inhérence d'une partie formelle dans une partie matérielle. Quatre points : (1) l'inhérence est requise ; (2) une causalité conditionnée par l'inhérence est possible, parfois nécessaire ; (3) les parties formelles ne sont pas toujours distinctives, la distinctivité est contextuelle ; (4) la forme ne cause pas la matière, et n'est donc plus qu'un accident : différence et propre deviennent relatifs au tout.",
            "Rāzī hérite d'Avicenne la correspondance entre genre et différence d'un côté, matière et forme de l'autre, mais refuse la composition mentale ; la prédication des parties au tout reste chez lui sans fondement.",
            "Réductionnisme : le tout est la somme de ses parties ; la priorité est distributive, jamais collective ; la tension avec la loi de Leibniz subsiste.",
            "L'antinomie des accidents multi-localisés reste ouverte : trois principes incompatibles. La règle est commune au kalām et à la falsafa, avec des exceptions (relations symétriques, adhésion).",
          ],
        },
      ],
    },
  ],
  exercices: [
    { id: "q01", niveau: 1, notions: ["coincidence"], type: "qcm", question: "Que veut dire « coïncider » pour deux objets ?", options: [
      { t: "Avoir les mêmes parties propres sans être identiques.", juste: true, pourquoi: "C'est exactement le cas que la supplémentation forte interdit." },
      { t: "Être identiques.", pourquoi: "Alors il n'y a qu'un objet." },
      { t: "Être disjoints.", pourquoi: "Ils ont toutes leurs parties en commun." },
      { t: "Être l'un partie de l'autre.", pourquoi: "Ce n'est pas la coïncidence." },
    ] },
    { id: "q08", niveau: 1, notions: ["endurance"], type: "qcm", question: "Qu'est-ce que l'endurantisme ?", options: [
      { t: "Un objet persiste en étant tout entier présent à chaque instant.", juste: true, pourquoi: "Il n'a pas de parties temporelles." },
      { t: "Un objet persiste en ayant des parties temporelles.", pourquoi: "C'est le perdurantisme." },
      { t: "Un objet n'existe qu'un instant.", pourquoi: "C'est une thèse sur la durée, non sur la persistance." },
      { t: "Un objet n'a pas de parties.", pourquoi: "Cela décrit un simple, non une thèse sur la persistance." },
    ] },
    { id: "q02", niveau: 2, notions: ["coincidence"], type: "modele", structure: coincidents, formule: `∃x∃y(x ≠ y ∧ ∃z ${Pp("z", "x")} ∧ ∀z(${Pp("z", "x")} ↔ ${Pp("z", "y")}))`, consigne: "Y a-t-il deux choses distinctes qui ont les mêmes parties propres (et au moins une) ?" },
    { id: "q04", niveau: 2, notions: ["coincidence"], type: "vraifaux", affirmation: "L'argument pluraliste contre l'identité de la statue et du bloc d'argile repose sur la loi de Leibniz.", juste: true, pourquoi: "S'ils étaient identiques, ils auraient exactement les mêmes propriétés (indiscernabilité des identiques) ; or le bloc survivrait à un écrasement, et la statue non. Gibbard, qui a nommé Goliath et Lumpl, refuse cette conclusion : il les tient pour identiques, de façon contingente." },
    { id: "q05", niveau: 2, notions: ["reponses"], type: "qcm", question: "Quelle réponse refuse d'admettre deux objets coïncidents en niant la prémisse sur les propriétés ?", options: [
      { t: "Le monisme", juste: true, pourquoi: "Il identifie la statue et l'argile et relativise les propriétés au sortal." },
      { t: "Le pluralisme de la constitution", pourquoi: "Il admet deux objets distincts." },
      { t: "L'éliminativisme", pourquoi: "Il refuse les objets ordinaires eux-mêmes, au lieu de discuter leurs propriétés." },
      { t: "L'essentialisme méréologique", pourquoi: "Il porte sur les parties, non sur la coïncidence." },
    ] },
    { id: "q11", niveau: 2, notions: ["theseus"], type: "qcm", question: "Qui ajoute au bateau de Thésée de Plutarque la variante des planches retirées et réassemblées ?", options: [
      { t: "Hobbes, dans *De Corpore*", juste: true, pourquoi: "C'est son prolongement du paradoxe (1655)." },
      { t: "Chisholm", pourquoi: "Il en tire l'essentialisme méréologique, au XXᵉ siècle." },
      { t: "Lewis", pourquoi: "Il traite d'autres cas." },
      { t: "Leśniewski", pourquoi: "Il ne s'en occupe pas." },
    ] },
    { id: "q13", niveau: 2, notions: ["cai"], type: "qcm", question: "Que dit la thèse de la composition comme identité ?", options: [
      { t: "Un tout n'est rien de plus que ses parties prises ensemble.", juste: true, pourquoi: "La fusion est identique (ou presque) aux choses qu'elle fusionne." },
      { t: "Un tout est un ensemble.", pourquoi: "Ce n'est pas la méréologie." },
      { t: "Un tout est plus que ses parties.", pourquoi: "C'est le non-réductionnisme." },
      { t: "Un tout n'a pas de parties.", pourquoi: "Cela nierait la méréologie elle-même." },
    ] },
    { id: "q21", niveau: 2, notions: ["razi-inherence"], type: "qcm", question: "Pour Rāzī, que faut-il pour qu'un ensemble de parties forme un vrai tout ?", options: [
      { t: "Qu'au moins une partie dépende asymétriquement des autres, typiquement par inhérence.", juste: true, pourquoi: "C'est l'inhérentisme." },
      { t: "Qu'elles soient voisines dans l'espace.", pourquoi: "Ce serait le contact, une réponse moderne." },
      { t: "Qu'on puisse les nommer ensemble.", pourquoi: "Le tout mental (*iʿtibārī*) existe aussi, mais n'est pas un vrai tout." },
      { t: "Rien : toute collection est un tout.", pourquoi: "C'est l'universalisme, que Rāzī n'adopte pas." },
    ] },
    { id: "qx02", niveau: 2, notions: ["tout-dehors"], type: "vraifaux", affirmation: "Dans GEM, l'Univers a un complément.", juste: false, pourquoi: "Rien n'est disjoint de l'Univers, puisque tout en est partie : il n'y a rien à fusionner pour former son complément." },
    { id: "qx03", niveau: 2, notions: ["holisme"], type: "qcm", question: "Pour Hegel et Bradley, les relations sont…", options: [
      { t: "internes : elles constituent les termes qu'elles relient, si bien qu'une partie n'est ce qu'elle est qu'en raison du tout.", juste: true, pourquoi: "C'est le holisme." },
      { t: "externes : elles laissent leurs termes inchangés.", pourquoi: "C'est la position de Russell et de Moore (atomisme des relations)." },
      { t: "inexistantes.", pourquoi: "Ni l'un ni l'autre ne nie les relations." },
      { t: "toutes transitives.", pourquoi: "La transitivité est une propriété de certaines relations, sans rapport avec le débat." },
    ] },
    { id: "qx04", niveau: 2, notions: ["holisme"], type: "qcm", question: "Qu'est-ce qui distingue un être organisé d'un agrégat ?", options: [
      { t: "Ses parties ont des fonctions et concourent à un effet attendu ; l'agrégat est dû au hasard.", juste: true, pourquoi: "L'organisé suppose une finalité (Kant, *Critique de la faculté de juger*, § 65)." },
      { t: "Il a plus de parties.", pourquoi: "Le nombre de parties n'est pas en cause." },
      { t: "Il n'est pas une somme méréologique.", pourquoi: "La méréologie classique ne distingue pas les deux : c'est la différence à expliquer." },
      { t: "Il est toujours vivant.", pourquoi: "Un artefact est organisé sans être vivant." },
    ] },
    { id: "qx07", niveau: 2, notions: ["endurance"], type: "vraifaux", affirmation: "Le perdurantisme est admis par tous les philosophes : on ne lui connaît pas de critique sérieuse.", juste: false, pourquoi: "Il est contesté (Geach, Mellor, Thomson, Haslanger, Markosian) : beaucoup jugent peu plausible qu'une chose ait des parties temporelles." },
    { id: "qx08", niveau: 2, notions: ["razi-contexte"], type: "qcm", question: "D'où viennent les deux héritages que Rāzī tient ensemble ?", options: [
      { t: "L'inhérentisme vient de la falsafa (hylomorphisme avicennien) ; le réductionnisme, du kalām atomiste.", juste: true, pourquoi: "Leur rapprochement fait naître les difficultés étudiées." },
      { t: "L'inhérentisme vient du kalām ; le réductionnisme, de la falsafa.", pourquoi: "C'est l'inverse." },
      { t: "Les deux viennent de la falsafa.", pourquoi: "Le réductionnisme est kalāmique." },
      { t: "Les deux viennent de Leśniewski.", pourquoi: "Leśniewski est postérieur de sept siècles." },
    ] },
    { id: "qx09", niveau: 2, notions: ["razi-contexte"], type: "qcm", question: "Qui est l'auteur d'un « Traité du tout et des parties » (*Maqāla fī l-kull wa-l-ajzāʾ*), dont Rāzī n'a pas suivi la voie de la définition ?", options: [
      { t: "Yaḥyā ibn ʿAdī (mort en 974).", juste: true, pourquoi: "Logicien et traducteur de l'école de Bagdad ; il propose des définitions du tout et de la partie." },
      { t: "Ibn al-Malāḥimī.", pourquoi: "Réductionniste atomiste, il n'est pas l'auteur de ce traité." },
      { t: "Abū l-Ḥusayn al-Baṣrī.", pourquoi: "Rāzī lui reprend la règle sur les accidents." },
      { t: "Bahmanyār.", pourquoi: "Disciple d'Avicenne, auteur du *Taḥṣīl*." },
    ] },
    { id: "qx10", niveau: 2, notions: ["razi-contexte"], type: "qcm", question: "Laquelle de ces œuvres de Rāzī est un « résumé sur la philosophie et la logique » ?", options: [
      { t: "*Al-Mulakhkhaṣ fī l-ḥikma wa-l-manṭiq*.", juste: true, pourquoi: "C'est le « résumé » du titre." },
      { t: "*Al-Maṭālib al-ʿāliya*.", pourquoi: "« Les hautes questions » : théologie." },
      { t: "*Al-Arbaʿīn fī uṣūl al-dīn*.", pourquoi: "« Les quarante » : principes de la religion." },
      { t: "*Sharḥ al-Ishārāt wa-l-tanbīhāt*.", pourquoi: "Un commentaire d'Avicenne." },
    ] },
    { id: "qx24", niveau: 2, notions: ["razi-regle"], type: "nombre", question: "Dans l'atomisme du kalām, deux atomes sont noirs. Combien y a-t-il de noirceurs ?", reponse: 2, pourquoi: "Chaque couleur est un accident d'un seul atome : accident mono-localisé, un sujet, un accident ; deux sujets, deux accidents." },
    { id: "qx25", niveau: 2, notions: ["razi-regle"], type: "qcm", question: "Quel est l'exemple, dans la falsafa, d'un accident multi-localisé ?", options: [
      { t: "La dixité, une seule entité présente dans chacune des dix unités.", juste: true, pourquoi: "Rāzī la refuse, au nom de la règle." },
      { t: "La noirceur d'un atome.", pourquoi: "C'est un accident mono-localisé du kalām." },
      { t: "La couleur d'un seul corps.", pourquoi: "Un seul sujet : mono-localisé." },
      { t: "Un corps qui occupe un seul lieu.", pourquoi: "Ce n'est pas un accident." },
    ] },
    { id: "q33", niveau: 2, notions: ["razi-inherence"], type: "vraifaux", affirmation: "Pour Rāzī, l'inhérence d'une partie formelle dans une partie matérielle suffit toujours à expliquer l'unité d'un tout.", juste: false, pourquoi: "Elle est presque toujours requise, mais ne suffit pas : dans le cas de la fièvre, la dépendance entre les deux attributs est une causalité, qui s'ajoute à leur inhérence dans un même sujet." },

    { id: "q03", niveau: 3, notions: ["coincidence"], type: "modele", structure: coincidents, formule: "∀x∀y(∀z(P(z, x) ↔ P(z, y)) → x = y)", consigne: "Dans ce modèle, deux choses qui ont **exactement** les mêmes parties (impropres comprises) sont-elles identiques ?" },
    { id: "q06", niveau: 3, notions: ["reponses"], type: "qcm", question: "Que dit la théorie de la constitution (Wiggins, Baker, Fine) ?", options: [
      { t: "La statue est constituée par l'argile sans lui être identique : il y a deux objets.", juste: true, pourquoi: "La constitution n'est pas l'identité." },
      { t: "La statue est identique à l'argile.", pourquoi: "C'est le monisme." },
      { t: "Ni l'un ni l'autre n'existe.", pourquoi: "C'est l'éliminativisme." },
      { t: "La statue est une partie temporelle de l'argile.", pourquoi: "C'est le quatre-dimensionnalisme." },
    ] },
    { id: "q07", niveau: 3, notions: ["reponses", "endurance"], type: "vraifaux", affirmation: "Dans le cas ordinaire où le bloc d'argile existe avant la statue et lui survit, le perdurantiste dit que la statue est une partie temporelle du bloc : ils n'ont pas les mêmes parties propres.", juste: true, pourquoi: "Le bloc a des parties temporelles (avant la statue, après sa destruction) que la statue n'a pas : il est plus étendu dans le temps." },
    { id: "q34", niveau: 4, notions: ["endurance", "reponses"], type: "vraifaux", affirmation: "Dans le cas de Gibbard, où Goliath et Lumpl commencent et cessent d'exister au même instant, le perdurantisme suffit à distinguer la statue et le morceau d'argile.", juste: false, pourquoi: "Ils ont la même histoire, donc les mêmes parties temporelles : le perdurantiste doit les identifier. Il reste à expliquer leur différence modale (Lumpl pourrait survivre à un écrasement), par exemple avec les contreparties de Lewis." },
    { id: "q09", niveau: 3, notions: ["endurance"], type: "qcm", question: "Quel est le « problème des intrinsèques temporaires » (Lewis 1986) ?", options: [
      { t: "Une chose a des propriétés intrinsèques incompatibles à des moments différents (assise puis debout) sans contradiction.", juste: true, pourquoi: "Le perdurantiste attribue les formes aux stades ; l'endurantiste les relativise au temps." },
      { t: "Une chose perd toutes ses parties.", pourquoi: "C'est le bateau de Thésée." },
      { t: "Deux objets ont les mêmes parties.", pourquoi: "C'est la coïncidence." },
      { t: "Il n'y a pas de temps.", pourquoi: "Aucun rapport." },
    ] },
    { id: "q10", niveau: 3, notions: ["endurance"], type: "qcm", question: "Comment l'endurantiste écrit-il la relation de partie ?", options: [
      { t: "Comme une relation à trois places, $P(x, y, t)$ : $x$ est partie de $y$ à l'instant $t$.", juste: true, pourquoi: "L'objet est tout entier présent à chaque instant, et ses parties changent : la partie est relativisée au temps." },
      { t: "Comme une relation à deux places, sans date, appliquée à des parties temporelles.", pourquoi: "C'est la solution du perdurantiste." },
      { t: "Comme l'appartenance $∈$.", pourquoi: "La partie n'est pas l'appartenance." },
      { t: "Elle n'a pas de sens pour un objet qui change.", pourquoi: "Elle en a un, une fois relativisée au temps." },
    ] },
    { id: "q12", niveau: 3, notions: ["theseus"], type: "qcm", question: "Que dit l'essentialisme méréologique de Chisholm ?", options: [
      { t: "Un objet ne peut pas exister sans l'une quelconque de ses parties.", juste: true, pourquoi: "Toute partie lui est essentielle." },
      { t: "Un objet peut tout changer sauf sa forme.", pourquoi: "C'est une autre thèse (la forme est essentielle)." },
      { t: "Il n'y a pas de touts, seulement des simples.", pourquoi: "C'est le nihilisme." },
      { t: "Un objet a toujours un atome.", pourquoi: "C'est l'atomisme." },
    ] },
    { id: "q14", niveau: 3, notions: ["cai"], type: "vraifaux", affirmation: "L'objection du nombre dit que les parties sont plusieurs et leur fusion une, donc par la loi de Leibniz elles ne peuvent pas être identiques.", juste: true, pourquoi: "C'est l'objection classique ; la réponse consiste à compter selon une description." },
    { id: "q15", niveau: 3, notions: ["innocence"], type: "vraifaux", affirmation: "La formule « innocence ontologique » de Lewis vient de *Parts of Classes* (1991).", juste: true, pourquoi: "Elle est de la page 81 de ce livre, et non de *De la pluralité des mondes*, comme on le lit parfois." },
    { id: "q16", niveau: 3, notions: ["innocence", "cai"], type: "qcm", question: "Que veut dire l'innocence ontologique de la composition ?", options: [
      { t: "Admettre la fusion en plus de ses parties n'ajoute rien à l'inventaire de ce qui existe.", juste: true, pourquoi: "Parce que la fusion est « presque » identique à ses parties." },
      { t: "Les fusions n'existent pas.", pourquoi: "C'est le nihilisme." },
      { t: "Les parties sont innocentes de tout.", pourquoi: "Sans rapport." },
      { t: "La méréologie ne contient aucun axiome.", pourquoi: "Faux." },
    ] },
    { id: "q17", niveau: 3, notions: ["plurielle"], type: "qcm", question: "Pourquoi la logique plurielle permet-elle un axiome de fusion unique ?", options: [
      { t: "Parce qu'elle quantifie sur toutes les pluralités à la fois, au lieu d'une formule à la fois.", juste: true, pourquoi: "Le schéma devient « pour toutes choses $X$, s'il y en a, elles ont une fusion »." },
      { t: "Parce qu'elle supprime l'identité.", pourquoi: "Elle la garde." },
      { t: "Parce qu'elle remplace $P$ par $∈$.", pourquoi: "La partie n'est pas l'appartenance." },
      { t: "Parce qu'elle est plus faible que le premier ordre.", pourquoi: "Elle est plus forte, donc caractérise les modèles." },
    ] },
    {
      "id": "sg1",
      "niveau": 3,
      "notions": [
        "signes-identite"
      ],
      "type": "vraifaux",
      "affirmation": "Si Goliath (la statue) et Lumpl (l'argile) coïncident, alors Goliath = Lumpl au sens de l'identité ordinaire.",
      "juste": false,
      "pourquoi": "Par définition, coïncider, c'est avoir les mêmes parties propres **sans** être identiques : l'affirmation se contredit. Le débat porte sur la question de savoir si Goliath et Lumpl coïncident (le pluraliste, au nom de la loi de Leibniz) ou ne font qu'un (le moniste, et Gibbard, pour qui leur identité est contingente)."
    },
    {
      "id": "sg2",
      "niveau": 3,
      "notions": [
        "signes-identite"
      ],
      "type": "qcm",
      "question": "Dans la thèse « la composition est identité », que relie le signe = ?",
      "options": [
        {
          "t": "Plusieurs choses (les xx) et un objet (leur fusion)",
          "juste": true,
          "pourquoi": "C'est l'identité plurielle : elle ne relie plus un objet à un objet."
        },
        {
          "t": "Seulement deux noms d'un même objet",
          "pourquoi": "C'est l'identité ordinaire."
        },
        {
          "t": "Un objet et son singleton",
          "pourquoi": "La méréologie ne distingue pas un objet de son singleton."
        },
        {
          "t": "Deux ensembles de même cardinal",
          "pourquoi": "Cela ne parle pas de composition."
        }
      ]
    },
    { id: "q19", niveau: 3, notions: ["plurielle"], type: "qcm", question: "Dans l'axiome pluriel de somme générale, pourquoi la condition « $∃x X(x)$ » figure-t-elle en prémisse ?", options: [
      { t: "Pour exclure la pluralité vide : il n'y a pas de fusion de zéro chose, car la méréologie n'a pas de zéro.", juste: true, pourquoi: "Une fusion de rien serait une chose partie de toute chose, ce que la méréologie classique ne contient pas (algèbre de Boole sans zéro)." },
      { t: "Pour que la fusion soit unique.", pourquoi: "L'unicité vient de SSP, non de cette condition." },
      { t: "Pour que les $X$ ne se chevauchent pas.", pourquoi: "Les $X$ peuvent se chevaucher : c'est la différence entre somme et composition." },
      { t: "Pour que les $X$ soient des atomes.", pourquoi: "Aucune condition sur les atomes." },
    ] },
    { id: "q20", niveau: 3, notions: ["coincidence"], type: "formaliser", phrase: "a et b coïncident : ils sont distincts, a a au moins une partie propre, et ils ont les mêmes parties propres.", dictionnaire: { P: "x est une partie de y", a: "la chose a", b: "la chose b" }, attendue: `a ≠ b ∧ ∃z ${Pp("z", "a")} ∧ ∀z(${Pp("z", "a")} ↔ ${Pp("z", "b")})` },
    { id: "q22", niveau: 3, notions: ["razi-inherence"], type: "vraifaux", affirmation: "Pour Rāzī, une dépendance de deux parties envers un tiers extérieur (deux accidents dans une même substance) suffit à les faire former un tout.", juste: false, pourquoi: "Il faut une dépendance **entre** les parties (intra-parties), asymétrique ; la dépendance extra-parties ne suffit pas." },
    { id: "q24", niveau: 3, notions: ["razi-reduction"], type: "qcm", question: "Quel est le contre-exemple de Rāzī à l'argument « inséparable dans la pensée, donc identique » d'Ibn al-Malāḥimī ?", options: [
      { t: "Le père et le fils.", juste: true, pourquoi: "Corrélatifs et inséparables dans la pensée, mais non identiques." },
      { t: "Le feu et la chaleur.", pourquoi: "C'est l'exemple pour distinguer condition nécessaire et suffisante." },
      { t: "L'oxymel.", pourquoi: "C'est l'exemple du mélange, contre l'émergence." },
      { t: "La fièvre.", pourquoi: "C'est le cas de causalité intra-partie." },
    ] },
    { id: "q25", niveau: 3, notions: ["razi-reduction"], type: "qcm", question: "Quelles trois relations Rāzī considère-t-il entre un tout et la somme de ses parties ?", options: [
      { t: "Identité, inclusion, extériorité", juste: true, pourquoi: "Les deux dernières sont, pour lui, immédiatement fausses." },
      { t: "Identité, chevauchement, disjonction", pourquoi: "Ce sont des relations modernes, qu'il ne considère pas." },
      { t: "Partie, tout, attribut", pourquoi: "Cela n'a pas de rapport avec la trichotomie." },
      { t: "Cause, effet, condition", pourquoi: "Aucun rapport." },
    ] },
    { id: "q27", niveau: 3, notions: ["razi-reduction"], type: "vraifaux", affirmation: "La définition réelle par énumération complète des parties est, selon Rāzī, non informative.", juste: true, pourquoi: "Le définiens (la somme des parties) serait identique au défini, tout en lui étant antérieur : une chose antérieure à elle-même." },
    { id: "q30", niveau: 3, notions: ["razi-antinomie"], type: "qcm", question: "Qu'est-ce qu'un accident multi-localisé ?", options: [
      { t: "Un accident numériquement un qui inhère en plusieurs sujets.", juste: true, pourquoi: "Rāzī le rejette (il multiplierait les lieux)." },
      { t: "Un accident présent à plusieurs moments.", pourquoi: "Il s'agit de plusieurs sujets, non de plusieurs moments." },
      { t: "Un accident qui change de sujet.", pourquoi: "Ce n'est pas la définition." },
      { t: "Une substance en plusieurs lieux.", pourquoi: "C'est l'analogie qu'il fait avec le corps, non la définition." },
    ] },
    { id: "qx01", niveau: 3, notions: ["tout-dehors"], type: "qcm", question: "Pourquoi l'argument « la nature est un ensemble, donc elle a un complémentaire, donc il y a de l'autre que la nature » est-il fallacieux ?", options: [
      { t: "Le complémentaire d'une partie de l'univers est vide quand cette partie est l'univers entier : le supposer non vide, c'est supposer que la nature n'est pas tout.", juste: true, pourquoi: "L'argument présuppose ce qu'il veut établir." },
      { t: "Parce qu'un ensemble n'a jamais de complémentaire.", pourquoi: "Un ensemble a un complémentaire dans un univers fixé." },
      { t: "Parce que la nature est un ensemble infini.", pourquoi: "La taille n'intervient pas dans le raisonnement." },
      { t: "Parce qu'en méréologie le complément d'un objet est toujours l'objet lui-même.", pourquoi: "C'est faux : le complément est la fusion de ce qui est disjoint de l'objet." },
    ] },
    { id: "qx05", niveau: 3, notions: ["holisme"], type: "vraifaux", affirmation: "L'« atomisme » de Russell et de Moore (les relations sont externes) est la même thèse que l'atomisme méréologique (toute chose a un atome pour partie).", juste: false, pourquoi: "Le premier concerne la nature des relations, le second l'existence de parties dernières. Le même mot recouvre deux thèses sans rapport." },
    { id: "qx06", niveau: 3, notions: ["endurance"], type: "qcm", question: "Les philosophes qui jugent le perdurantisme peu plausible ont-ils une autre manière d'échapper au contre-exemple de la statue et de l'argile ?", options: [
      { t: "Oui : renoncer à l'extensionnalité et accepter que deux objets distincts aient les mêmes parties (Simons, Cotnoir).", juste: true, pourquoi: "C'est le prix à payer si l'on refuse les parties temporelles." },
      { t: "Oui : nier que la partie soit transitive.", pourquoi: "Ce n'est pas la sortie envisagée." },
      { t: "Non : le perdurantisme est la seule manière.", pourquoi: "L'endurantiste peut abandonner SSP." },
      { t: "Oui : admettre que tout objet a un atome.", pourquoi: "L'atomisme ne règle pas la coïncidence." },
    ] },
    { id: "qx11", niveau: 3, notions: ["razi-causalite"], type: "qcm", question: "Dans le cas de la fièvre selon Rāzī, quelle est la structure qui donne un tout ?", options: [
      { t: "L'inhérence des deux attributs dans un même sujet, et la causalité de l'un sur l'autre.", juste: true, pourquoi: "Aucune des deux couches ne suffit seule." },
      { t: "L'inhérence d'une partie dans l'autre.", pourquoi: "Les deux attributs inhèrent dans un tiers, non l'un dans l'autre." },
      { t: "La causalité efficiente seule.", pourquoi: "La causalité seule ne donne pas de dépendance monodirectionnelle." },
      { t: "Le simple voisinage.", pourquoi: "Une pierre près d'un homme ne forme pas un tout." },
    ] },
    { id: "qx12", niveau: 3, notions: ["razi-causalite"], type: "vraifaux", affirmation: "Pour Rāzī, la causalité efficiente suffit à faire de deux parties un tout.", juste: false, pourquoi: "L'inhérence est toujours requise ; la causalité efficiente est souvent inutile et toujours insuffisante. Sinon, Dieu, cause efficiente absolue de l'univers, formerait un tout avec lui." },
    { id: "qx14", niveau: 3, notions: ["razi-typologie"], type: "qcm", question: "Dans la typologie des structures productrices de touts, où classer « oiseau blanc » ?", options: [
      { t: "(ab), cas (abb) : matière distinctive (« oiseau »), forme non distinctive (le blanc, un accident plus large), sans causalité.", juste: true, pourquoi: "Le blanc n'est pas caractéristique de l'oiseau, et la matière ne le cause pas." },
      { t: "(aa) : forme distinctive, matière non distinctive.", pourquoi: "Ici c'est la matière qui est distinctive." },
      { t: "(b) : causalité entre deux attributs d'un même sujet.", pourquoi: "Le blanc n'est pas causé par un autre attribut." },
      { t: "(ac) : matière et forme également distinctives.", pourquoi: "Le blanc n'est pas distinctif." },
    ] },
    { id: "qx16", niveau: 3, notions: ["razi-typologie"], type: "vraifaux", affirmation: "Selon Rāzī, la forme qui cause la matière est une structure productrice de touts.", juste: false, pourquoi: "Ce principe est rejeté : la matière subsiste quand la forme est anéantie, et la forme dépend déjà de la matière. Les structures de ce genre sont omises de la typologie." },
    { id: "qx18", niveau: 3, notions: ["razi-avicenne"], type: "qcm", question: "Dans l'argument d'Avicenne contre le réductionnisme (on peut concevoir « humain » sans penser « animal » ni « rationnel »), quelle prémisse cachée faut-il ?", options: [
      { t: "Ce qui est vrai de la manière dont on conçoit une chose l'est aussi de ce qui lui est identique (substitution des identiques).", juste: true, pourquoi: "Sans elle, la différence de conception ne prouverait pas une différence d'objet." },
      { t: "Tout composé est une entité émergente.", pourquoi: "C'est la conclusion visée, non une prémisse cachée." },
      { t: "Toute définition est circulaire.", pourquoi: "Avicenne dit au contraire qu'une définition réelle informe." },
      { t: "La somme n'a pas de parties.", pourquoi: "Ce serait absurde : la somme a des parties." },
    ] },
    { id: "qx19", niveau: 3, notions: ["razi-avicenne"], type: "qcm", question: "Que se passe-t-il, selon les falāsifa, quand on mélange du vinaigre et du miel ?", options: [
      { t: "Il en émerge quelque chose d'autre, l'oxymel, qui n'est ni l'un ni l'autre ni leur somme.", juste: true, pourquoi: "Les mutakallimūn répondent qu'il n'y a que les ingrédients, arrangés." },
      { t: "Il n'émerge rien : les ingrédients restent séparés.", pourquoi: "C'est la position des mutakallimūn pour l'émergence, non celle des falāsifa." },
      { t: "Les deux ingrédients disparaissent.", pourquoi: "Aucune des deux écoles ne dit cela." },
      { t: "Le miel devient une partie du vinaigre.", pourquoi: "Ce n'est pas la thèse en jeu." },
    ] },
    { id: "qx20", niveau: 3, notions: ["razi-avicenne"], type: "vraifaux", affirmation: "Rāzī écarte l'inclusion (la somme est une partie du tout) parce que la somme de toutes les parties serait alors l'une d'elles, alors que toute partie est plus petite que la somme.", juste: true, pourquoi: "Quant à l'extériorité, elle est écartée parce que la somme des parties d'une quiddité n'est pas étrangère à cette quiddité. Reste l'identité." },
    { id: "qx21", niveau: 3, notions: ["razi-avicenne"], type: "validite", premisses: ["Id(a, b) ∨ In(a, b) ∨ Ex(a, b)", "¬In(a, b)", "¬Ex(a, b)"], conclusion: "Id(a, b)", consigne: "La trichotomie de Rāzī est un syllogisme disjonctif à trois membres (identité, inclusion, extériorité). L'argument est-il valide ?" },
    { id: "qx22", niveau: 3, notions: ["razi-effondrement"], type: "qcm", question: "Quelle absurdité voit-on dans « les parties sont la même chose que la quiddité et pourtant lui sont antérieures » ?", options: [
      { t: "La quiddité dépendrait d'elle-même, en existence comme en connaissance.", juste: true, pourquoi: "Si les parties sont la quiddité et que celle-ci dépend d'elles, elle dépend d'elle-même." },
      { t: "La quiddité serait infinie.", pourquoi: "Il n'est pas question d'infini ici." },
      { t: "La quiddité serait un accident.", pourquoi: "Ce n'est pas l'objection." },
      { t: "Les parties seraient postérieures à la quiddité.", pourquoi: "C'est la conséquence inverse." },
    ] },
    { id: "qx26", niveau: 3, notions: ["razi-regle"], type: "vraifaux", affirmation: "Rāzī tient la règle « pas d'accident multi-localisé » dans tous ses textes.", juste: false, pourquoi: "Il lui arrive de poser l'existence de structures combinatoires comme contre-exemple à la règle : c'est ce qui rend l'antinomie réelle." },
    { id: "qx30", niveau: 3, notions: ["razi-sorties"], type: "vraifaux", affirmation: "Selon l'argument de Rāzī, la structure qui fait d'un tas de bois une table existe dans les morceaux ensemble, non dans l'un d'eux ni dans chacun isolément.", juste: true, pourquoi: "C'est donc un accident dans plusieurs sujets, multi-localisé : si ces accidents sont impossibles, il n'y a pas de table, pas de tout." },
    { id: "q18", niveau: 4, notions: ["plurielle"], type: "vraifaux", affirmation: "En sémantique pleine, EM avec l'axiome de fusion plurielle a des modèles infinis dénombrables.", juste: false, pourquoi: "Ses modèles sont, d'après Tarski, les algèbres de Boole complètes sans zéro ; une algèbre complète infinie a au moins autant d'éléments que de réels. Le schéma du premier ordre, lui, a un modèle dénombrable (Löwenheim-Skolem)." },
    { id: "q23", niveau: 4, notions: ["razi-inherence"], type: "vraifaux", affirmation: "On peut attribuer à Rāzī la réponse de van Inwagen à la question spéciale de la composition (l'organicisme).", juste: false, pourquoi: "On rapproche les deux problèmes, mais Rāzī répond avec ses propres concepts (inhérence, dépendance) ; l'organicisme est une thèse moderne." },
    { id: "q26", niveau: 4, notions: ["razi-reduction"], type: "modele", structure: sept, formule: `∃x∃y(¬P(x, y) ∧ ¬P(y, x) ∧ ${O("x", "y")})`, consigne: "Dans les sept parties non vides de trois atomes, y a-t-il deux choses qui se chevauchent sans qu'aucune soit partie de l'autre ?", explication: "Oui : $ab$ et $bc$ (par $b$). La trichotomie « identité, inclusion, extériorité » ne couvre donc pas tous les cas de figure pour deux choses quelconques." },
    { id: "q28", niveau: 4, notions: ["razi-reduction"], type: "qcm", question: "Comment Rāzī écarte-t-il l'auto-antériorité de la somme ?", options: [
      { t: "Par la distinction entre priorité distributive (chaque partie) et collective (toutes ensemble).", juste: true, pourquoi: "Seule la première est acceptée : « $P_1$ est antérieure au tout et $P_2$ aussi »." },
      { t: "En niant que le tout soit la somme.", pourquoi: "Il l'affirme." },
      { t: "En niant que les parties soient antérieures.", pourquoi: "Il y tient (propriété [2])." },
      { t: "En admettant des parties négatives.", pourquoi: "Il les exclut (propriété [4])." },
    ] },
    { id: "q31", niveau: 4, notions: ["razi-antinomie"], type: "qcm", question: "Quels trois principes forment l'antinomie ?", options: [
      { t: "Pas d'accident multi-localisé ; les parties formelles des touts sont multi-localisées ; il y a de vrais touts.", juste: true, pourquoi: "Ils sont incompatibles ; l'article n'en résout aucun." },
      { t: "Le tout est la somme ; le tout est plus que la somme ; la somme n'existe pas.", pourquoi: "C'est une autre tension, sur le réductionnisme." },
      { t: "Tout a une partie ; tout est un atome ; rien n'est partie.", pourquoi: "Ce sont des thèses de ce chapitre sur l'atomisme." },
      { t: "Le feu précède la chaleur ; la chaleur précède le feu ; ni l'un ni l'autre.", pourquoi: "C'est un exemple sur la causalité." },
    ] },
    { id: "q32", niveau: 4, notions: ["razi-antinomie"], type: "vraifaux", affirmation: "Rāzī rejette l'accident multi-localisé en partie parce qu'on ne pourrait plus distinguer un accident unique en plusieurs sujets de plusieurs accidents, un par sujet.", juste: true, pourquoi: "C'est son argument d'indiscernabilité : un accident multi-localisé équivaudrait, en toutes ses propriétés, à plusieurs accidents mono-localisés, et l'on ne saurait plus dire s'il y en a un ou plusieurs, ce qu'il juge absurde." },
    { id: "qx13", niveau: 4, notions: ["razi-causalite"], type: "qcm", question: "Dans la fièvre, l'inhérence est-elle intra-parties ou extra-parties ?", options: [
      { t: "Extra-parties : les deux attributs inhèrent dans un même sujet, le corps, qui n'est pas l'une des parties.", juste: true, pourquoi: "C'est la couche extérieure ; la causalité, elle, est intra-parties (la corruption cause la chaleur)." },
      { t: "Infra-parties : l'un des attributs inhère dans l'autre.", pourquoi: "Ce serait l'inhérence d'une partie dans une autre." },
      { t: "Ni l'une ni l'autre.", pourquoi: "Il y a bien inhérence, mais extra-parties." },
      { t: "Les deux à la fois.", pourquoi: "L'inhérence est extra-parties ; seule la causalité est intra-parties." },
    ] },
    { id: "qx15", niveau: 4, notions: ["razi-typologie"], type: "qcm", question: "Dans la même typologie, où classer une armée ?", options: [
      { t: "(aa) : la structure d'ensemble (forme distinctive) inhère dans les soldats (matière non distinctive).", juste: true, pourquoi: "La forme impose une organisation, sans causalité entre les parties." },
      { t: "(b) : causalité entre deux attributs.", pourquoi: "Une armée n'est pas faite de deux attributs d'un même sujet." },
      { t: "(ab) : matière distinctive, forme non distinctive.", pourquoi: "Ce sont les soldats qui sont non distinctifs." },
      { t: "Nulle part : une armée n'est pas un vrai tout.", pourquoi: "Rāzī la cite parmi les vrais touts." },
    ] },
    { id: "qx17", niveau: 4, notions: ["razi-typologie"], type: "vraifaux", affirmation: "Pour prouver que la partie non distinctive ne cause pas la partie distinctive, on utilise le principe que des causes de même espèce ont des effets de même espèce.", juste: true, pourquoi: "Si la distinctive était l'effet de la non distinctive, elle serait présente dans l'autre quiddité où la non distinctive se trouve aussi, et ne distinguerait rien : absurde." },
    { id: "qx23", niveau: 4, notions: ["razi-effondrement"], type: "vraifaux", affirmation: "Supprimer le tout pour sauver la priorité des parties mène au nihilisme, mais fait perdre le tout dont les parties sont censées être antérieures.", juste: true, pourquoi: "C'est l'« effondrement méréologique » : seules des parties existent, et il n'y a plus de tout auquel elles seraient antérieures." },
    { id: "qx27", niveau: 4, notions: ["razi-regle"], type: "qcm", question: "Que montre l'exemple de la noirceur étendue sur deux moitiés d'une tache ?", options: [
      { t: "Qu'on ne pourrait pas décider s'il y a une noirceur ou deux ; or on sait immédiatement qu'on peut distinguer un de deux : donc un accident multi-localisé est exclu.", juste: true, pourquoi: "C'est l'argument d'indiscernabilité." },
      { t: "Que la noirceur est un accident multi-localisé.", pourquoi: "C'est la conclusion contraire." },
      { t: "Que la tache est une partie de la noirceur.", pourquoi: "Rien de tel." },
      { t: "Que deux sujets ont toujours deux accidents différents.", pourquoi: "L'exemple porte sur l'indiscernabilité, non sur cette généralité." },
    ] },
    { id: "qx28", niveau: 4, notions: ["razi-sorties"], type: "qcm", question: "Pourquoi la première sortie (la triangularité est dans le triangle entier, un sujet un) échoue-t-elle ?", options: [
      { t: "L'unité du triangle est elle-même un accident qui se trouve dans plusieurs côtés : le problème est reculé d'un cran.", juste: true, pourquoi: "On retrouve un accident multi-localisé, l'unité du sujet." },
      { t: "Parce que le triangle n'a pas de côtés.", pourquoi: "Le triangle a trois côtés." },
      { t: "Parce que la triangularité est un tout fabriqué par l'esprit.", pourquoi: "Ce n'est pas l'objection." },
      { t: "Parce que le triangle est infini.", pourquoi: "Aucun infini ici." },
    ] },
    { id: "qx29", niveau: 4, notions: ["razi-sorties"], type: "qcm", question: "Pourquoi la seconde sortie (la triangularité est faite de trois accidents, un par côté) échoue-t-elle ?", options: [
      { t: "Un accident composé est lui-même un tout : il exige une structure combinatoire de second ordre, une unité, une existence, multi-localisées à leur tour. La régression continue.", juste: true, pourquoi: "Le problème se reproduit à chaque niveau." },
      { t: "Parce que les trois accidents sont identiques.", pourquoi: "Ils sont distincts, un par côté." },
      { t: "Parce que les côtés ne sont pas des parties.", pourquoi: "Ils le sont." },
      { t: "Parce que la règle n'est pas respectée.", pourquoi: "Elle l'est ; c'est la régression qui est en cause." },
    ] },
    { id: "qx31", niveau: 4, notions: ["razi-sorties"], type: "vraifaux", affirmation: "Rāzī formule explicitement, comme telle, l'antinomie des accidents multi-localisés.", juste: false, pourquoi: "Il ne la formule jamais : elle reste implicite, ce qui la distingue d'autres antinomies qu'il laisse sans solution (comme la connaissabilité du non-être)." },
    { id: "qh01", niveau: 2, notions: ["razi-heritage"], type: "qcm", question: "Chez Avicenne, à quoi répond la différence « rationnel », dans la définition de l'humain ?", options: [
      { t: "À la partie formelle distinctive de l'humain, l'âme rationnelle.", juste: true, pourquoi: "La différence répond à la forme, qui distingue ; le genre « animal » répond au corps animal, la matière commune à tous les animaux." },
      { t: "À la partie matérielle, le corps animal.", pourquoi: "Le corps animal répond au genre « animal », commun à l'humain et aux autres animaux." },
      { t: "À un accident de l'humain, comme la blancheur.", pourquoi: "Un accident n'entre pas dans la définition réelle : celle-ci n'énumère que des parties essentielles." },
      { t: "À rien dans la chose : la définition n'est qu'un mot.", pourquoi: "C'est justement ce qu'Avicenne refuse pour les substances corporelles : la structure de la définition double celle de la chose." },
    ] },
    { id: "qh02", niveau: 2, notions: ["razi-heritage", "razi-inherence"], type: "vraifaux", affirmation: "Au sens large adopté dans ce chapitre, une partie formelle est toujours distinctive.", juste: false, pourquoi: "Au sens large, une partie formelle est toute partie qui inhère dans une autre, distinctive ou non : le blanc de « humain blanc » est une partie formelle qui ne distingue pas ce tout de « mur blanc »." },
    { id: "qd01", niveau: 2, notions: ["razi-forme"], type: "qcm", question: "Si « humain blanc » et « mur blanc » sont de vrais touts, quelle partie distingue chacun de l'autre ?", options: [
      { t: "La partie matérielle, l'humain ou le mur : le blanc, partie formelle, leur est commun.", juste: true, pourquoi: "Ici la matière est distinctive et la forme non : c'est le cas qui fait abandonner à Rāzī l'hypothèse avicennienne." },
      { t: "La partie formelle, le blanc.", pourquoi: "Le blanc est le même dans les deux touts : il ne les distingue pas." },
      { t: "Aucune : les deux touts sont identiques.", pourquoi: "Ils ont des sujets différents, l'humain et le mur." },
      { t: "Les deux parties, à égalité.", pourquoi: "Le blanc, commun aux deux, ne distingue pas ces deux touts." },
    ] },
    { id: "qt01", niveau: 2, notions: ["razi-tradition"], type: "qcm", question: "Quel accident la plupart des Bahshamites tiennent-ils pour un seul accident présent dans deux atomes à la fois ?", options: [
      { t: "L'adhésion (*taʾlīf*), qui fonde la solidité des corps.", juste: true, pourquoi: "Selon Ibn Mattawayh, Abū l-Hudhayl fut le premier à le soutenir : c'est une exception à la règle contre la multi-localisation." },
      { t: "La couleur.", pourquoi: "Dans l'atomisme du kalām, chaque couleur est l'accident d'un seul atome : deux atomes noirs, deux noirceurs." },
      { t: "La vie.", pourquoi: "Ce n'est pas l'exemple que donne la tradition." },
      { t: "Le mouvement.", pourquoi: "Le mouvement est une détermination de lieu (*kawn*) de chaque atome, non un accident partagé par deux atomes." },
    ] },
    { id: "qk01", niveau: 2, notions: ["razi-contexte"], type: "qcm", question: "Quelle position du kalām refuse toute unité réelle aux touts, même aux êtres humains ?", options: [
      { t: "Celle des ashʿarites.", juste: true, pourquoi: "Il n'y a pour eux que des atomes et des accidents." },
      { t: "Celle des Bahshamites, selon la lecture de Benevich.", pourquoi: "Benevich lit au contraire leurs humains comme des « composés substantiels »." },
      { t: "Celle d'Avicenne.", pourquoi: "Avicenne n'est pas un théologien du kalām, et il tient le composé pour une vraie unité." },
      { t: "Celle des falāsifa.", pourquoi: "Ils admettent de vraies unités : pour eux, le tout est autre chose que la somme." },
    ] },
    { id: "qh03", niveau: 3, notions: ["razi-heritage"], type: "qcm", question: "Une couleur n'a pas, hors de l'esprit, de parties qui répondent au genre et à la différence de sa définition. Que proposent les avicenniens, et que répond Rāzī ?", options: [
      { t: "Ils parlent de composition mentale (*tarkīb dhihnī*) : la couleur n'est composée que dans l'esprit. Rāzī refuse, et conclut que de telles quiddités ne sont pas définissables.", juste: true, pourquoi: "Rāzī rejette le conceptualisme : faute de parties hors de l'esprit, il n'y a pas de définition réelle." },
      { t: "Ils cherchent dans la couleur des parties matérielles cachées ; Rāzī les approuve.", pourquoi: "Personne ne propose cela : Avicenne reconnaît lui-même que ces parties manquent." },
      { t: "Ils renoncent à définir quoi que ce soit ; Rāzī défend la définition.", pourquoi: "C'est presque l'inverse : les avicenniens sauvent la définition, Rāzī y renonce pour ces quiddités." },
      { t: "Ils font de la couleur une substance ; Rāzī en fait un accident.", pourquoi: "Le débat ne porte pas sur la catégorie de la couleur, mais sur la composition de sa quiddité." },
    ] },
    { id: "qh04", niveau: 3, notions: ["razi-heritage"], type: "vraifaux", affirmation: "Pour Rāzī, « l'homme est rationnel », où la rationalité serait une partie de l'humanité, est une prédication sans difficulté, fondée sur la relation de partie à tout.", juste: false, pourquoi: "Pour lui, seule une relation entre une entité et un attribut fonde une prédication ; or une partie n'est jamais un attribut du tout (propriété [3]). Le problème reste ouvert chez Rāzī." },
    { id: "qd02", niveau: 3, notions: ["razi-forme"], type: "qcm", question: "Dans le composé d'« animal » et de « blancheur », lequel joue le rôle de genre ?", options: [
      { t: "Cela dépend de ce dont on veut le distinguer : de l'animal non blanc, « animal » est le genre et « blanc » la différence ; du blanc non animal, c'est l'inverse.", juste: true, pourquoi: "Pour Rāzī, la distinctivité dépend du contexte de comparaison." },
      { t: "Toujours « animal ».", pourquoi: "Ce serait une distinctivité fixe, la thèse d'Avicenne que Rāzī abandonne." },
      { t: "Toujours « blanc ».", pourquoi: "Même erreur : aucun des deux n'est genre dans tous les contextes." },
      { t: "Aucun, car ce composé n'a pas de parties.", pourquoi: "Il a deux parties, l'animal et la blancheur." },
    ] },
    { id: "qd03", niveau: 3, notions: ["razi-forme"], type: "vraifaux", affirmation: "Pour Avicenne, la partie distinctive d'une quiddité composée reste la même quel que soit ce à quoi on la compare.", juste: true, pourquoi: "Avicenne tient la distinctivité pour invariante, et propre à la forme ; Rāzī admet au contraire qu'elle varie avec le contexte." },
    { id: "qt02", niveau: 3, notions: ["razi-tradition"], type: "vraifaux", affirmation: "Certains premiers falāsifa tenaient la fraternité de deux frères pour un seul accident présent dans les deux.", juste: true, pourquoi: "Ils voyaient dans chaque relation symétrique (fraternité, proximité) un accident unique dans ses deux termes : une exception à la règle contre la multi-localisation." },
    { id: "qt03", niveau: 3, notions: ["razi-tradition"], type: "qcm", question: "Pourquoi, pour certains théologiens, l'analogie « un accident dans deux sujets, un corps en deux lieux » est-elle plus qu'une analogie ?", options: [
      { t: "Parce que, pour eux, inhérer, c'est occuper un lieu par dérivation, là où se trouve le sujet.", juste: true, pourquoi: "L'inhérence devient une façon d'occuper l'espace : les deux cas n'en font qu'un." },
      { t: "Parce qu'un accident est un corps.", pourquoi: "Aucun d'eux ne confond accident et corps." },
      { t: "Parce que les accidents n'ont pas de sujet.", pourquoi: "Un accident est toujours dans un sujet : c'est ce qui le définit." },
      { t: "Parce qu'un corps peut être en deux lieux.", pourquoi: "C'est justement ce que tous refusent : l'analogie sert à exclure le cas des accidents." },
    ] },
    { id: "qk02", niveau: 3, notions: ["razi-contexte", "razi-reduction"], type: "qcm", question: "Après Rāzī, que font la plupart des auteurs (al-Khūnajī, al-Abharī, al-Kātibī…) face à sa critique de la définition réelle ?", options: [
      { t: "Ils gardent un réductionnisme proche du sien, et cherchent ailleurs ce que la définition apprend.", juste: true, pourquoi: "Ṭūsī fait exception : il défend la définition des philosophes en soutenant que le tout excède la somme de ses parties." },
      { t: "Ils soutiennent tous que le tout excède la somme de ses parties.", pourquoi: "C'est la réponse de Ṭūsī, qui reste minoritaire." },
      { t: "Ils renoncent à toute définition.", pourquoi: "Ils défendent au contraire l'informativité de la définition." },
      { t: "Ils reviennent à la composition mentale.", pourquoi: "Ce n'est pas la voie qu'on leur prête ici." },
    ] },
    { id: "qk03", niveau: 3, notions: ["razi-contexte"], type: "qcm", question: "Selon Ibn al-Malāḥimī, pourquoi un organisme paraît-il un, alors qu'il n'est que ses parties ?", options: [
      { t: "Il est difficile à défaire, il a des pouvoirs que ses parties isolées n'ont pas, et il porte un nom qui ne leur convient pas.", juste: true, pourquoi: "Son unité est extrinsèque ou métaphorique : elle ne suppose aucune entité de plus." },
      { t: "Il a une forme substantielle qui cause sa matière.", pourquoi: "C'est la thèse avicennienne, que les théologiens refusent." },
      { t: "Ses parties ont un unique *ḥāl*.", pourquoi: "C'est une lecture proposée pour les Bahshamites, non la thèse d'Ibn al-Malāḥimī." },
      { t: "Il est une seule substance indivisible.", pourquoi: "Un organisme est fait de nombreux atomes : il n'est pas indivisible." },
    ] },
    { id: "qh05", niveau: 4, notions: ["razi-heritage", "razi-regle"], type: "qcm", question: "Pourquoi Rāzī rejette-t-il l'idée que prédiquer une partie du tout, c'est dire que la partie et le tout partagent une même existence ?", options: [
      { t: "Une existence unique dans plusieurs parties serait un accident multi-localisé ; et la partie perdrait sa priorité d'existence, ou bien existerait deux fois.", juste: true, pourquoi: "Ces issues heurtent des thèses qu'il tient : la règle contre la multi-localisation et la priorité existentielle de la partie [2]." },
      { t: "Parce que la partie n'existe pas.", pourquoi: "Rāzī tient au contraire que la partie existe avant le tout." },
      { t: "Parce que le tout n'existe pas.", pourquoi: "Ce serait le nihilisme, que Rāzī n'adopte pas." },
      { t: "Parce qu'une partie est toujours un attribut du tout.", pourquoi: "C'est l'inverse : par [3], une partie n'est jamais un attribut du tout." },
    ] },
    { id: "qd04", niveau: 4, notions: ["razi-forme"], type: "qcm", question: "Si la forme ne cause pas la matière, pourquoi la différence spécifique n'est-elle plus, pour Rāzī, qu'un propre ?", options: [
      { t: "Parce que, pour Avicenne, c'est sa causalité sur la matière qui séparait la forme substantielle d'un accident : sans elle, la forme n'est qu'un accident propre à sa matière.", juste: true, pourquoi: "Le rapport du genre à la différence devient celui d'une espèce à ses propres." },
      { t: "Parce que la forme cesse d'inhérer dans la matière.", pourquoi: "Elle y inhère toujours : c'est même ce qui interdit qu'elle la cause." },
      { t: "Parce que la différence devient une partie matérielle.", pourquoi: "Elle reste une partie formelle : elle inhère dans la matière." },
      { t: "Parce que la matière cause toujours la forme.", pourquoi: "Rāzī ne dit pas cela : la matière cause la forme dans certains touts, pas dans tous." },
    ] },
    { id: "qd05", niveau: 4, notions: ["razi-forme"], type: "vraifaux", affirmation: "Si être différence ou propre dépend du tout considéré, ces notions deviennent arbitraires.", juste: false, pourquoi: "Relatif n'est pas arbitraire : être parent ou enfant dépend du terme considéré, et c'est pourtant un fait objectif. La chaleur est la différence de « corps chaud » et un propre de « corps léger », sans caprice de personne." },
    { id: "qd06", niveau: 4, notions: ["razi-forme", "razi-causalite"], type: "qcm", question: "Comment Rāzī écarte-t-il, dans les *Maṭālib*, l'objection selon laquelle la forme pourrait causer la matière, puis y inhérer sans dépendre d'elle ?", options: [
      { t: "Par une évidence : la dépendance est comprise dans le concept même d'inhérence, donc rien n'inhère sans dépendre.", juste: true, pourquoi: "Dans le *Mulakhkhaṣ*, il avouait n'avoir pas de réponse décisive, tout en notant que l'objection coûte cher aux avicenniens." },
      { t: "Par l'expérience : on voit la matière précéder la forme.", pourquoi: "L'argument n'est pas expérimental : il porte sur le concept d'inhérence." },
      { t: "En admettant l'objection.", pourquoi: "Il ne l'admet pas : il y répond, d'abord faiblement, puis par une évidence." },
      { t: "En niant que la forme inhère dans la matière.", pourquoi: "C'est au contraire la prémisse qu'il garde." },
    ] },
    { id: "qt04", niveau: 4, notions: ["razi-tradition"], type: "qcm", question: "Comment Rāzī définit-il l'inhérence, et quel effet cette définition a-t-elle sur l'analogie du corps et du lieu ?", options: [
      { t: "Comme l'attache d'une chose à une autre, telle que l'une soit qualifiée par l'autre ; l'analogie perd son fondement spatial, et al-Kātibī la jugera injustifiée.", juste: true, pourquoi: "Zamboni lit alors l'analogie comme un rapprochement entre deux « marqueurs de multiplication »." },
      { t: "Comme une occupation d'espace dérivée ; l'analogie devient une identité.", pourquoi: "C'est la conception de certains théologiens, que Rāzī refuse." },
      { t: "Comme une causalité efficiente ; l'analogie devient inutile.", pourquoi: "L'inhérence n'est pas la causalité : Rāzī les distingue (question 1)." },
      { t: "Il ne la définit pas, car c'est un concept immédiat.", pourquoi: "Il en donne bien une définition, dans les *Mabāḥith*." },
    ] },
    { id: "qt05", niveau: 4, notions: ["razi-tradition", "razi-regle"], type: "vraifaux", affirmation: "D'après la lecture de Zamboni, Rāzī tient l'inhérence et l'occupation de l'espace pour deux « marqueurs de multiplication » : une localisation, une entité ; plusieurs localisations, plusieurs entités.", juste: true, pourquoi: "C'est ce qui justifierait l'analogie : la même règle vaudrait pour les accidents et leurs sujets, et pour les corps et leurs lieux." },
    { id: "q29", niveau: 5, notions: ["razi-reduction", "cai"], type: "vraifaux", affirmation: "La distinction collectif/distributif suffit à lever toute difficulté du réductionnisme strict.", juste: false, pourquoi: "Sous une composition strictement identique, la loi de Leibniz force à attribuer aux parties prises ensemble les propriétés du tout, y compris « antérieur à chacune de ses parties » : la tension subsiste (Sider, Cotnoir)." },
    { id: "qh06", niveau: 5, notions: ["razi-heritage", "razi-regle"], type: "qcm", question: "Deux thèses de Rāzī laissent sans fondement la prédication d'une partie au tout. Lesquelles ?", options: [
      { t: "Une partie n'est jamais un attribut du tout (propriété [3]), et aucun accident n'est dans plusieurs sujets.", juste: true, pourquoi: "La première écarte le rapport sujet-attribut, le seul qui fonde une prédication ; la seconde interdit de la fonder sur une existence unique, partagée par les parties et le tout." },
      { t: "Le tout est la somme de ses parties, et les définitions réelles ne sont pas informatives.", pourquoi: "Ces thèses relèvent du réductionnisme : elles ne touchent pas la prédication des parties." },
      { t: "Il n'y a pas d'infini de parties, et pas de partie négative.", pourquoi: "Ce sont les propriétés [7] et [4], sans rapport avec la prédication." },
      { t: "La causalité efficiente ne suffit pas à faire un tout, et la forme ne cause pas la matière.", pourquoi: "Ce sont des thèses de l'inhérentisme, non celles qui bloquent la prédication." },
    ] },
  ],
};
