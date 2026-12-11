import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const theoriesEsprit: Chapitre = {
  id: "theories-esprit",
  titre: "Identité, fonctionnalisme et causalité mentale",
  resume:
    "Théories physicalistes de l'esprit : béhaviorisme logique, identité psychophysique et argument de Kripke, fonctionnalisme et réalisabilité multiple, éliminativisme, monisme anomal de Davidson, survenance et exclusion causale de Kim, réduction et naturalisation.",
  notions: [
    { id: "physicalisme", nom: "Physicalisme, monisme matérialiste et leurs variantes" },
    { id: "behaviorisme", nom: "Béhaviorisme (méthodologique et logique) et ses objections" },
    { id: "identite", nom: "Théorie de l'identité : types et occurrences" },
    { id: "kripke", nom: "L'argument de Kripke contre l'identité psychophysique" },
    { id: "realisabilite", nom: "Réalisabilité multiple (Putnam)" },
    { id: "fonctionnalisme", nom: "Fonctionnalisme : rôle et réalisateur, définitions de Lewis" },
    { id: "objections", nom: "Objections au fonctionnalisme : Chine-cerveau, qualia, douleur de fou et de Martien" },
    { id: "eliminativisme", nom: "Éliminativisme et psychologie populaire" },
    { id: "davidson", nom: "Monisme anomal de Davidson et critère du mental" },
    { id: "raisons", nom: "Raisons et causes : Melden contre Davidson" },
    { id: "survenance", nom: "Survenance : faible, forte, globale" },
    { id: "exclusion", nom: "Exclusion causale (Kim), épiphénoménisme et explications programmatiques" },
    { id: "reduction", nom: "Réductionnisme : ontologique, théorique, logique" },
    { id: "naturalisation", nom: "Naturalisme et naturalisation du mental" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "physicalisme-behaviorisme",
      titre: "Physicalisme et béhaviorisme logique",
      blocs: [
        {
          b: "p",
          t: "Ce chapitre étudie les réponses qui font de l'esprit une partie de la nature. Elles sont nées au xxe siècle, souvent dans le sillage de la science, et elles se sont succédé en se corrigeant l'une l'autre : le béhaviorisme, puis la théorie de l'identité, puis le fonctionnalisme, avec à côté l'éliminativisme et le monisme anomal de Davidson. Les thèses qui font de l'esprit une réalité distincte du corps sont étudiées au chapitre « Âme, corps et dualisme » ; la conscience et les qualia, au chapitre « Conscience, qualia et phénoménologie ». Ici, on suit le fil d'une question : *si tout est physique, que devient le mental, et peut-il encore faire quelque chose ?*",
        },
        {
          b: "def",
          titre: "physicalisme",
          t: [
            "Le **physicalisme** est la thèse ontologique selon laquelle tout ce qui existe est physique (matériel) : il n'y a dans le monde aucune entité d'une autre sorte. Appliqué à l'esprit, il demande que les phénomènes mentaux s'expliquent par des processus physiques, en pratique des processus cérébraux, sans entité immatérielle. Beaucoup de chercheurs en sciences cognitives le tiennent pour acquis.",
            "Le **monisme matérialiste** en est la forme la plus nue : il n'existe qu'une sorte de réalité, la matière ; l'esprit n'est pas une substance distincte du corps, c'est ce que fait le cerveau.",
          ],
        },
        {
          b: "rem",
          titre: "Une thèse métaphysique, pas un résultat de laboratoire",
          t: "« Tout est matériel » n'est pas une observation. Les neurosciences établissent des corrélations, des dépendances, des mécanismes ; qu'il n'existe *rien d'autre* que de la matière est une affirmation sur la totalité de l'être, que aucune expérience ne teste directement. Un auteur qui la présente comme « purement philosophique, voire métaphysique » ne la rabaisse pas : il la remet à sa place, celle d'une doctrine qu'on peut discuter par des arguments. Choisir d'expliquer l'esprit *uniquement* par la matière, c'est aussi engager une conception de l'être humain, une anthropologie : le débat porte sur ce qu'est l'homme, pas seulement sur une méthode de recherche.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Physicalisme réductif", t: "Le mental est *identique* à du physique, ou s'y réduit : théorie de l'identité (section 2), fonctionnalisme de Lewis et d'Armstrong (section 3)." },
            { titre: "Physicalisme non réductif", t: "Tout est physique, mais les propriétés mentales ne se réduisent pas aux propriétés physiques : monisme anomal de Davidson (section 6), fonctionnalisme autonomiste de Fodor (section 3)." },
            { titre: "Physicalisme éliminatif", t: "Ce que le sens commun appelle croyances et désirs n'existe pas : on le remplace par la science du cerveau (section 5)." },
            { titre: "Naturalisme", t: "Version plus large, qui accepte comme réel ce que reconnaissent les sciences naturelles, biologie comprise (section 8)." },
          ],
        },
        { b: "h", t: "Un argument classique pour le monisme matérialiste" },
        {
          b: "p",
          t: "L'argument le plus souvent avancé part de ce que montrent la médecine et l'expérience. Quand le cerveau est lésé, la pensée est altérée ou abolie ; et rien n'indique qu'un esprit survive à la destruction du cerveau. Donc l'esprit n'est qu'une production du cerveau.",
        },
        {
          b: "argument",
          premisses: ["p", "q", "(p ∧ q) → r"],
          conclusion: "r",
          legende: "$p$ : « les lésions du cerveau altèrent ou abolissent la pensée » ; $q$ : « rien n'indique qu'un esprit survive au cerveau » ; $r$ : « l'esprit n'est rien d'autre qu'une production du cerveau ». Le schéma est valide ; toute la discussion porte sur la prémisse de pont $(p ∧ q) → r$.",
        },
        {
          b: "piege",
          titre: "Dépendance n'est pas identité",
          t: "La prémisse $p$ établit une **dépendance causale** : sans cerveau intact, pas de pensée ordinaire. Elle n'établit pas que la pensée *est* le cerveau. Un pianiste dépend de son piano, un instrument détraqué ruine son jeu, et le pianiste n'est pas le piano. Conclure de la dépendance à l'identité revient à affirmer le conséquent : de « si l'esprit est le cerveau, alors la lésion du cerveau altère l'esprit » et de « la lésion altère l'esprit », on ne peut pas tirer « l'esprit est le cerveau ». C'est le sujet de l'exercice « dépendance et identité ».",
        },
        {
          b: "rem",
          titre: "Organe ou instrument ? Ce que le débat apporte à la théologie",
          t: [
            "La distinction entre le cerveau-organe qui *produit* la pensée et le cerveau-instrument qui la *transmet* est ancienne : William James l'a proposée en 1898, Bergson l'a reprise dans *L'âme et le corps* (1912). Elle permet à un dualiste de rendre compte des lésions sans céder le terrain.",
            "Le physicaliste a trois réponses. Les dépendances observées sont d'une finesse extrême (des lésions minuscules et localisées abolissent des capacités précises), ce que la métaphore de l'instrument n'a pas à prédire. L'hypothèse de l'instrument, elle, s'accommode de n'importe quelle lésion, donc ne prédit rien. Enfin, le rasoir d'Occam recommande de ne pas multiplier les entités. Les dualistes répondent que la simplicité n'est pas la vérité et que la thèse physicaliste n'est pas une conséquence des faits mais une lecture de ceux-ci. Le chapitre « Âme, corps et dualisme » développe les arguments du dualisme ; le chapitre « Âme et volonté dans la tradition islamique » présente l'homme volant d'Avicenne et les thèses de Rāzī. On y verra aussi que la tradition du kalām est partagée : certains théologiens, comme les muʿtazilites, identifient la personne à une structure corporelle vivante, d'autres, à la suite d'Avicenne, à une réalité non corporelle. Quant au verset 85 de la sourate al-Isrāʾ (17), qui dit que l'esprit (*al-rūḥ*) relève de l'ordre du Seigneur et que le savoir donné aux hommes est mince, les exégètes divergent sur ce que le mot désigne ; il n'est pas une thèse sur le rapport de l'âme et du corps.",
          ],
        },
        { b: "h", t: "Le béhaviorisme : trois choses à ne pas confondre" },
        {
          b: "cartes",
          items: [
            { titre: "Béhaviorisme méthodologique", t: "Une règle de méthode pour la psychologie scientifique : n'étudier que le comportement observable, parce que l'introspection n'est pas contrôlable. Watson l'érige en programme en 1913 ; Skinner en fait ensuite une psychologie du conditionnement. Il ne dit rien de l'existence ou non d'états mentaux." },
            { titre: "Béhaviorisme logique (ou analytique)", t: "Une thèse sur le *sens* des mots mentaux : tout énoncé sur un état mental équivaut à un énoncé, éventuellement conditionnel, sur le comportement. C'est lui qui compte en philosophie de l'esprit." },
            { titre: "Béhaviorisme ontologique", t: "Il n'y a rien d'autre que du comportement. Peu de philosophes l'ont soutenu tel quel ; il est plutôt l'épouvantail des autres thèses." },
          ],
        },
        {
          b: "def",
          titre: "béhaviorisme logique",
          t: "Le **béhaviorisme logique** soutient que les énoncés qui parlent d'états mentaux peuvent être traduits, sans perte de sens, en énoncés sur des comportements effectifs ou des **dispositions** à se comporter. Le mental n'est pas une chose cachée derrière le comportement : « avoir mal aux dents », c'est se comporter, ou être disposé à se comporter, d'une certaine manière.",
        },
        {
          b: "histoire",
          titre: "Carnap, Hempel, Ryle",
          t: "Dans les années 1930, Carnap (« La psychologie en langage physicaliste », 1932-1933) et Hempel (« L'analyse logique de la psychologie », 1935) en font une conséquence du positivisme logique : un énoncé n'a de sens que s'il est vérifiable ; seul le comportement est publiquement vérifiable ; donc les énoncés mentaux parlent de comportement. Ryle, dans *La notion d'esprit* (1949), développe une version plus souple, fondée sur les dispositions et sur l'idée que le dualisme cartésien commet une « erreur de catégorie » (le « fantôme dans la machine »). Ryle refusait pourtant l'étiquette de béhavioriste. Pour la place de Ryle et de Wittgenstein dans l'histoire du domaine, voir le chapitre « Qu'est-ce que la philosophie de l'esprit ? ». Wittgenstein lui-même n'est sans doute pas un béhavioriste logique ; le chapitre suivant lui rend sa nuance.",
        },
        {
          b: "ex",
          titre: "Traduire « Marie a mal aux dents »",
          t: "Le béhavioriste propose de remplacer cet énoncé par une liste ouverte de conditionnels : *si on lui offre quelque chose de dur à mâcher, elle refuse* ; *si on lui demande si quelque chose ne va pas, elle dit que sa dent lui fait mal* ; *si elle en a l'occasion, elle porte la main à sa joue*… L'énoncé mental est la somme de ces dispositions.",
        },
        {
          b: "piege",
          titre: "Le conditionnel du béhavioriste n'est pas le $→$ des tables de vérité",
          t: "Si on lit « si on lui demande, elle gémit » comme l'implication matérielle $p → q$, l'énoncé devient vrai dès que la condition n'est *pas* remplie : $¬p$ entraîne $p → q$. Alors tout le monde « est disposé » à tout tant qu'on ne l'a pas mis à l'épreuve. Une disposition demande un conditionnel plus fort, qui reste vrai ou faux même quand rien ne se produit (un conditionnel contrefactuel). Voir le chapitre « Indicatifs et contrefactuels » de la logique conditionnelle et, pour le paradoxe lui-même, « Les paradoxes de l'implication » de la logique de la pertinence.",
        },
        { b: "h", t: "Pourquoi le béhaviorisme logique a été abandonné" },
        {
          b: "liste",
          num: true,
          items: [
            "**Circularité** (Chisholm et Geach, 1957). Un comportement n'exprime un état mental que si l'on suppose d'autres états mentaux. Marie grimace de douleur *si elle veut* qu'on s'en aperçoive ; elle prend un comprimé *si elle croit* qu'il la soulagera. Pour définir un état mental, on est obligé d'en mentionner d'autres, et la liste des conditionnels ne se ferme jamais sans reconduire du mental.",
            "**Dissociation du mental et du comportement** (Putnam, « Brains and Behavior », 1963). On peut imaginer des « super-spartiates » qui ressentent la douleur sans jamais la montrer, et des acteurs qui montrent tout sans rien ressentir. Si le sens de « douleur » était le comportement, ces cas seraient contradictoires ; ils ne le sont pas.",
            "**L'asymétrie de la première personne.** Je sais que j'ai mal sans m'observer me comporter.",
            "**Les états mentaux causent le comportement.** On dit que Marie s'est plainte *parce qu'*elle avait mal : l'état mental est la cause, le comportement l'effet. Un conditionnel dispositionnel décrit le lien, il n'explique pas l'ancrage de la disposition. C'est le point de départ de la théorie de l'identité (section suivante).",
            "**Le contre-exemple de Block** (« Psychologism and Behaviorism », 1981). Une machine qui contiendrait en mémoire toutes les conversations raisonnables d'une heure et se contenterait de retrouver la bonne réponse aurait le comportement d'un être intelligent sans aucune intelligence. L'égalité de comportement ne suffit pas à l'égalité d'esprit.",
          ],
        },
        {
          b: "rem",
          titre: "Une dernière thèse, souvent rattachée au béhaviorisme : l'anticausalisme",
          t: "Wittgenstein, Anscombe et Melden ont aussi soutenu que les raisons d'agir ne sont pas des causes de l'action. Cette thèse, que l'on mêle parfois au béhaviorisme alors qu'elle en est distincte, et la réponse de Davidson sont étudiées à la section 6.",
        },
        {
          b: "retenir",
          t: [
            "Le physicalisme est une thèse ontologique (tout est physique), non un résultat expérimental.",
            "La dépendance du mental envers le cerveau n'établit pas leur identité.",
            "Le béhaviorisme logique traduit les énoncés mentaux en énoncés sur le comportement ; il échoue par circularité, par les cas de dissociation, par la causalité mentale et par le cas du « blockhead ».",
            "Une disposition demande un conditionnel plus fort que l'implication matérielle.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "identite-kripke",
      titre: "Théorie de l'identité et argument de Kripke",
      blocs: [
        {
          b: "p",
          t: "Dans les années 1950, une autre réponse se dégage : le mental n'est pas du comportement, il est quelque chose *dans* l'organisme, et ce quelque chose est un état du cerveau. Cette thèse s'appelle **théorie de l'identité** ou, chez Armstrong, **matérialisme de l'état central**.",
        },
        {
          b: "histoire",
          titre: "Place, Feigl, Smart, Armstrong",
          t: "U. T. Place (« La conscience est-elle un processus cérébral ? », 1956) ouvre la voie ; Herbert Feigl (1958) la prolonge ; J. J. C. Smart (« Sensations et processus cérébraux », 1959) en donne la version la plus discutée ; D. Armstrong (*A Materialist Theory of the Mind*, 1968) et David Lewis (« An Argument for the Identity Theory », 1966) l'enrichissent d'une analyse causale du mental. Les débats de l'époque sont rassemblés dans des recueils, dont celui de Block (1980).",
        },
        {
          b: "def",
          titre: "théorie de l'identité (des types)",
          t: [
            "La **théorie de l'identité des types** affirme que chaque *type* d'état mental est identique à un *type* d'état du système nerveux central : la douleur est, par exemple, l'activation de certaines fibres nerveuses (le fameux exemple des « fibres C », simplifié à dessein).",
            "L'identité n'est pas conceptuelle (le mot « douleur » ne *veut pas dire* « activation des fibres C ») ; elle est **empirique**, découverte par la science, comme l'identité de l'eau et de *H₂O*, ou de l'éclair et d'une décharge électrique.",
          ],
        },
        {
          b: "p",
          t: "Smart soutient que les énoncés sur les sensations sont « neutres quant au sujet » (*topic-neutral*) : dire « j'ai une image rémanente orange » signifie à peu près « il se passe en moi quelque chose comme ce qui se passe quand je vois une orange », et cette description laisse ouvert de quelle nature est le processus. La science nous apprend ensuite que c'est un processus cérébral. Place avait dénoncé la « faute phénoménologique », qui consiste à croire que, parce que je décris des sensations, il existe dans ma conscience des objets mentaux comme des taches orange.",
        },
        {
          b: "h",
          t: "Les raisons de l'identité",
        },
        {
          b: "liste",
          items: [
            "**L'économie.** Si le mental est identique à un état cérébral, il n'y a qu'une chose à expliquer et non deux ; le rasoir d'Occam est satisfait.",
            "**La clôture causale.** Si tout événement physique a une cause physique suffisante, un mental distinct du physique serait superflu. Feigl et Smart parlent de « lois qui pendillent » (*nomological danglers*) : des lois reliant des sensations non physiques aux processus cérébraux n'auraient aucune place dans la physique.",
            "**L'analogie des identités scientifiques.** La chaleur d'un gaz est l'énergie cinétique moyenne de ses molécules ; personne ne tient cette identité pour absurde.",
          ],
        },
        {
          b: "h",
          t: "Types et occurrences",
        },
        {
          b: "def",
          titre: "identité de types, identité d'occurrences",
          t: [
            "L'**identité de types** dit que *toute* douleur, partout et pour tout être, est un état du même type physique. L'**identité d'occurrences** (*token*) dit seulement que *chaque* douleur singulière (cette douleur, maintenant) est un événement physique, sans exiger que les douleurs singulières aient une même nature physique.",
            "La seconde est beaucoup plus faible, donc plus facile à défendre. C'est celle de Davidson (section 6) et de la plupart des physicalistes non réductifs.",
          ],
        },
        {
          b: "rem",
          titre: "Une objection tirée de la loi de Leibniz",
          t: "Si la douleur est identique à un processus cérébral, tout ce qui est vrai de l'une l'est de l'autre. Or je sais que j'ai mal sans rien savoir des fibres nerveuses ; ma douleur est vive, un processus neuronal ne l'est pas. Smart et ses successeurs répondent que « savoir que » crée un contexte opaque, où la substitution de termes qui désignent la même chose peut échouer : je puis savoir que Cicéron fut consul sans savoir que Tullius le fut. Voir, dans la logique des prédicats, le chapitre « L'identité et le dénombrement ». Rester dans l'opacité n'est pourtant pas une réponse suffisante : l'adversaire demande ce que l'on gagne à poser l'identité si les propriétés de l'un ne sont pas celles de l'autre.",
        },
        {
          b: "p",
          t: "Deux critiques ont ruiné la théorie des types. La première, la réalisabilité multiple, est exposée à la section suivante. La seconde, due à Kripke, est une critique *modale* : elle prétend que l'identité psychophysique ne peut pas être même contingente.",
        },
        { b: "h", t: "L'argument de Kripke" },
        {
          b: "histoire",
          titre: "Kripke (1970-1980)",
          t: "Saul Kripke présente l'argument dans les conférences données à Princeton en 1970, publiées en 1972 puis en livre en 1980 sous le titre *Naming and Necessity* (traduction française : *La logique des noms propres*, 1982). L'argument occupe quelques pages de la troisième conférence. La source que suit ce cours n'en donne que la référence ; la reconstruction qui suit est la lecture standard, plus nuancée chez Kripke lui-même.",
        },
        {
          b: "def",
          titre: "désignateur rigide",
          t: "Un terme est un **désignateur rigide** s'il désigne le même objet dans tous les mondes possibles où cet objet existe. Les noms propres (« Cicéron ») et les termes d'espèces naturelles (« eau », « chaleur ») le sont, selon Kripke. « Le président actuel » ne l'est pas. Pour les mondes possibles, voir le chapitre « La sémantique de Kripke » de la logique modale.",
        },
        {
          b: "p",
          t: "Premier ingrédient : si *a* et *b* sont des désignateurs rigides et que *a* est identique à *b*, alors cette identité est *nécessaire*. Voir le chapitre « La logique modale du premier ordre » (la nécessité de l'identité). Si « douleur » et « activation des fibres C » sont rigides, l'identité psychophysique, si elle est vraie, est vraie dans tous les mondes possibles. Elle devrait donc être nécessaire, alors que les théoriciens de l'identité la présentaient comme découverte empiriquement, donc contingente.",
        },
        {
          b: "p",
          t: "Deuxième ingrédient : les identités théoriques comme « la chaleur est le mouvement moléculaire » *paraissent* contingentes, et Kripke explique pourquoi. Nous fixons la référence de « chaleur » par un mode de présentation contingent : « la chose qui produit en nous telle sensation ». Il est concevable que cette sensation se produise sans mouvement moléculaire, ou le mouvement sans la sensation. Mais ce que nous concevons alors est une situation qualitativement analogue du point de vue de notre sensation, non la chaleur sans le mouvement. L'illusion de contingence s'explique : on a pris la chose pour la façon dont elle nous apparaît.",
        },
        {
          b: "p",
          t: "Troisième ingrédient : pour la douleur, ce déplacement échoue. La douleur *est* essentiellement ce qu'on ressent quand on a mal ; le mode de présentation n'est pas séparable de la chose présentée. Une situation qui nous apparaît exactement comme une douleur est une douleur. L'explication de l'illusion ne s'applique donc pas, et la contingence apparente est une vraie contingence.",
        },
        {
          b: "argument",
          premisses: ["p → q", "r → ¬q", "r"],
          conclusion: "¬p",
          legende: "$p$ : « la douleur est identique à l'état neuronal $N$ » ; $q$ : « l'identité est nécessaire » (conséquence de la rigidité) ; $r$ : « il est possible qu'il y ait douleur sans $N$, ou $N$ sans douleur ». Si $r$ est vrai, l'identité n'est pas nécessaire ; si elle était vraie, elle le serait ; donc elle est fausse. C'est un *modus tollens*.",
        },
        {
          b: "h",
          t: "Les réponses des identistes",
        },
        {
          b: "cartes",
          items: [
            { titre: "Refuser $r$", t: "Lewis, Churchland et d'autres nient que la douleur sans $N$ soit réellement possible. Que nous l'imaginions ne prouve rien : l'imaginabilité n'est pas toujours un guide de la possibilité (on peut croire concevoir un triangle dont la somme des angles dépasse deux droits). Kripke l'admet pour les identités scientifiques ; l'enjeu est de savoir pourquoi la douleur serait un cas à part." },
            { titre: "Rendre « douleur » non rigide", t: "Pour Lewis (section 3), « douleur » désigne *ce qui joue le rôle causal de la douleur*, un rôle que des réalisateurs différents peuvent remplir. Le terme n'est pas rigide, l'identité est alors contingente. Le prix est de renoncer à l'identité de types." },
            { titre: "Concepts phénoménaux", t: "Loar (1990) et d'autres soutiennent que nous avons deux concepts de la même propriété, l'un phénoménal, l'autre physique ; l'impression de contingence vient de l'écart entre ces deux concepts, non de l'écart entre les choses." },
          ],
        },
        {
          b: "rem",
          titre: "Portée de l'argument",
          t: "Kripke ne vise pas seulement l'identité de types : son raisonnement s'applique aussi, avec des ajustements, à l'identité d'occurrences (cette douleur serait cet événement cérébral). L'argument de la conceivabilité qui en est le prolongement moderne, les zombies de Chalmers, relève du chapitre « Conscience, qualia et phénoménologie ». Pour le dualisme qui s'appuie sur l'idée qu'on peut concevoir l'esprit sans le corps (Descartes), voir « Âme, corps et dualisme ».",
        },
        {
          b: "retenir",
          t: [
            "La théorie de l'identité (Place, Smart, Armstrong) identifie les types d'états mentaux à des types d'états cérébraux, de façon empirique et non conceptuelle.",
            "L'identité de types est forte ; l'identité d'occurrences est faible et se défend mieux.",
            "L'argument de Kripke : deux désignateurs rigides identiques donnent une identité nécessaire ; or l'identité psychophysique semble contingente et l'illusion de contingence ne s'explique pas comme pour la chaleur.",
            "Les identistes nient la possibilité de la douleur sans $N$, rendent « douleur » non rigide, ou invoquent les concepts phénoménaux.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "fonctionnalisme",
      titre: "Fonctionnalisme et réalisabilité multiple",
      blocs: [
        {
          b: "h",
          t: "L'argument de Putnam",
        },
        {
          b: "p",
          t: "Hilary Putnam, dans « Psychological Predicates » (1967, repris sous le titre « The Nature of Mental States »), attaque l'identité de types par un argument tiré de la diversité du vivant. La douleur est partagée par des êtres dont le système nerveux diffère beaucoup : un mammifère, un mollusque comme le poulpe, peut-être des créatures que nous n'avons pas rencontrées, voire des machines. Si la douleur était identique à *un seul* type d'état neuronal $N$, il faudrait que seul un être doté de $N$ puisse souffrir.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → ¬r", "r"],
          conclusion: "¬p",
          legende: "$p$ : « la douleur est identique à un type d'état neuronal $N$ » ; $q$ : « seuls les êtres qui ont $N$ souffrent » ; $r$ : « des êtres sans $N$ souffrent (le poulpe, un Martien, une machine) ». Si $p$ était vrai, $q$ le serait ; $q$ exclut $r$ ; or $r$ est admis ; donc $p$ est faux.",
        },
        {
          b: "def",
          titre: "réalisabilité multiple",
          t: "Une propriété est **multiplement réalisable** si elle peut être instanciée par des propriétés physiques de types différents. La douleur chez l'humain et chez le poulpe, une horloge à ressort et une horloge à quartz, un même programme sur deux ordinateurs : ce sont des exemples. Putnam l'a défendue le premier au service du fonctionnalisme.",
        },
        {
          b: "p",
          t: "La réalisabilité multiple n'est pas une évidence. Les identistes répondent de deux façons. On peut **relativiser l'identité à l'espèce** : la douleur humaine est identique à un état cérébral humain, la douleur du poulpe à un état cérébral du poulpe (Lewis, Kim). On peut aussi former un type **disjonctif** : la douleur est « $N_1$ ou $N_2$ ou $N_3$… ». Fodor écarte cette seconde voie : une disjonction ouverte de propriétés hétérogènes n'est pas un type naturel, et les sciences ne formulent pas de lois sur de tels types. Kim (1992) renverse l'argument : si la réalisabilité est multiple, les propriétés mentales sont hétérogènes, donc ne sont pas des types scientifiques ; ce n'est pas la preuve de leur autonomie mais de leur absence d'unité.",
        },
        { b: "h", t: "Le fonctionnalisme" },
        {
          b: "def",
          titre: "fonctionnalisme",
          t: [
            "Le **fonctionnalisme** affirme qu'un état est mental en vertu de son **rôle causal** : ce qui le provoque, ce qu'il provoque, ses liens avec d'autres états, et non la matière dont il est fait. Les phénomènes mentaux sont constitués par leur place dans un réseau de relations causales entre entrées sensorielles, autres états mentaux et sorties motrices.",
            "Deux êtres de constitutions différentes peuvent donc avoir la même douleur si leurs états jouent le même rôle. La relation entre le mental et le physique est celle du logiciel au matériel, ou plutôt de la fonction à ce qui la remplit.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Rôle", t: "Ce que fait l'état : ses causes typiques (une blessure), ses effets (grimace, évitement, plainte), ses liens avec d'autres états (le désir que cela cesse)." },
            { titre: "Réalisateur", t: "Ce qui, dans un système donné, occupe le rôle : des fibres nerveuses chez nous, autre chose chez un Martien. Une même fonction, plusieurs réalisateurs." },
            { titre: "Analogie du piège à souris", t: "« Piège à souris » se définit par ce qu'il fait (attraper des souris), pas par sa matière : bois et ressort, plastique, cage. Le fonctionnalisme dit de l'état mental ce que cette définition dit de l'objet." },
          ],
        },
        {
          b: "histoire",
          titre: "Putnam, Sellars, Fodor, Lewis",
          t: "Putnam jette les bases dans « Minds and Machines » (1960), où il compare les états mentaux aux états d'une machine de Turing, puis dans « Psychological Predicates » (1967). Sellars (1956) avait déjà proposé de voir les termes mentaux comme les termes théoriques d'une théorie de l'esprit. Fodor développe la version « psychofonctionnaliste » à partir de la psychologie cognitive (*Psychological Explanation*, 1968). Lewis donne la version analytique : « How to Define Theoretical Terms » (1970) et « Psychophysical and Theoretical Identifications » (1972, et non 1975 comme l'écrit parfois la bibliographie).",
        },
        {
          b: "def",
          titre: "définition de Lewis par le rôle (phrase de Ramsey)",
          t: "On rassemble tout ce que le sens commun sait de la douleur en une théorie $T$ (ses causes, ses effets, ses rapports avec les autres états), puis on remplace chaque terme mental par une variable. On obtient la **phrase de Ramsey** de $T$, qui dit : « il existe des états $x_1, x_2…$ tels que $x_1$ a les causes et effets de la douleur, $x_2$ ceux de la croyance… ». La douleur est alors *l'état qui occupe le rôle* ainsi décrit. Le terme « douleur » est défini par le rôle ; il désigne, dans chaque espèce, le réalisateur de ce rôle.",
        },
        {
          b: "p",
          t: "Cette construction a un grand avantage : elle permet à la fois de **définir** ou d'analyser les termes mentaux, ce qui est la tâche des philosophes, et de respecter les résultats de la psychologie cognitive, qui s'occupe de la façon dont le rôle est rempli. Elle explique aussi pourquoi l'identité de types ne tient pas, et pourquoi l'identité d'occurrences suffit.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Fonctionnalisme de machine (Putnam, années 1960)", t: "Les états mentaux sont les états d'un automate : un état est défini par les transitions que la machine opère à partir de lui, selon l'entrée reçue et l'état précédent." },
            { titre: "Fonctionnalisme analytique (Lewis, Armstrong)", t: "Les rôles sont fixés par ce que le sens commun sait de l'esprit ; l'identité du réalisateur se découvre ensuite. C'est un physicalisme réductif : le mental est réalisé physiquement." },
            { titre: "Psychofonctionnalisme (Fodor, Block)", t: "Les rôles sont fixés par la meilleure psychologie scientifique, non par la psychologie populaire." },
          ],
        },
        {
          b: "piege",
          titre: "Le fonctionnalisme n'est pas un physicalisme",
          t: "Le fonctionnalisme est une thèse sur ce qui *individue* les états mentaux (leur rôle), pas sur la nature de ce qui les réalise. Il est compatible avec une âme immatérielle qui remplirait les rôles. Putnam ne le présentait d'ailleurs pas comme un matérialisme. Il devient physicaliste quand on ajoute que, dans notre monde, les réalisateurs sont physiques. De même, « le cerveau agit comme un système de fonctions logiques » est une formule floue, que le fonctionnalisme ne soutient pas : c'est une thèse sur les états mentaux, non sur le cerveau comme calculateur logique. Les liens avec le calcul sont étudiés au chapitre « Cognitivisme, calcul et langage de la pensée », où l'on retrouve aussi les trois niveaux d'explication de Marr (tâche, algorithme, réalisation), dont les deux premiers relèvent du fonctionnalisme.",
        },
        {
          b: "rem",
          titre: "Un projet à deux visages",
          t: "Le fonctionnalisme tient deux promesses qui semblent se contredire. Il est **réductionniste** : il montre comment le mental est réalisé par du physique. Il est **autonomiste** : le niveau fonctionnel a ses lois propres, indépendantes des détails de la réalisation (Fodor, « Special Sciences », 1974). Si les lois psychologiques ne se déduisent pas des lois physiques, la psychologie est une science autonome ; mais alors le mental n'est pas réduit à ce qu'il serait censé être réduit. D'où un dilemme interne au projet naturaliste : réduire, et perdre l'autonomie ; préserver l'autonomie, et renoncer à la réduction complète. La suite du chapitre (sections 6 et 7) montre que ce dilemme n'est pas un détail.",
        },
        {
          b: "retenir",
          t: [
            "La réalisabilité multiple (Putnam) réfute l'identité de types : la douleur n'est pas liée à un seul type d'état neuronal.",
            "Le fonctionnalisme définit l'état mental par son rôle causal ; le réalisateur peut varier.",
            "Lewis définit les termes mentaux par la phrase de Ramsey de la théorie du sens commun.",
            "Le fonctionnalisme n'est pas, par lui-même, un physicalisme ; il est à la fois réductionniste et autonomiste, ce qui fait son dilemme.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "objections-fonctionnalisme",
      titre: "Objections au fonctionnalisme",
      blocs: [
        {
          b: "p",
          t: "Dès les années 1970, le fonctionnalisme est attaqué de plusieurs côtés. Trois familles d'objections se dégagent : celles qui portent sur la *conscience* (le rôle suffit-il à l'expérience ?), celles qui portent sur les *cas limites* (le fou, le Martien), celles qui portent sur la *causalité* (le rôle fait-il quelque chose de plus que son réalisateur ?).",
        },
        { b: "h", t: "La Chine-cerveau et les qualia" },
        {
          b: "histoire",
          titre: "Block, « Troubles with Functionalism » (1978)",
          t: "Ned Block imagine la population entière de la Chine, munie de postes de radio, chacun jouant le rôle d'un neurone, et organisée pour reproduire pendant une heure l'organisation fonctionnelle d'un cerveau humain. Si le fonctionnalisme est vrai, la nation chinoise a alors une douleur, ou l'état mental correspondant. Block juge cette conséquence absurde : il ne semble y avoir là aucune expérience.",
        },
        {
          b: "def",
          titre: "chauvinisme et libéralisme (Block)",
          t: "Une théorie fonctionnaliste est **chauvine** si elle refuse la vie mentale à des êtres qui en ont une (un Martien dont l'organisation diffère de la nôtre) ; elle est **libérale** si elle l'accorde à des systèmes qui n'en ont pas (la Chine-cerveau). Block soutient que toute définition fonctionnelle assez précise pour éviter le libéralisme tombe dans le chauvinisme, et inversement.",
        },
        {
          b: "p",
          t: "Deux scénarios plus simples visent les qualia, le « effet que cela fait ». Les **qualia absents** : un système qui a le rôle fonctionnel de la douleur sans rien ressentir, un zombie fonctionnel. Les **qualia inversés** : deux personnes dont les expériences de couleur sont permutées (ce que l'une voit comme rouge est pour l'autre ce que l'on appelle le vert) sans que leur comportement ni leur rôle fonctionnel diffèrent. Locke avait déjà envisagé le cas dans l'*Essai sur l'entendement humain* (II, xxxii, 15) : la même violette pourrait produire dans l'esprit de deux hommes des idées de couleurs opposées, sans qu'on le voie à leur usage des mots. On parle de « spectre inversé ». Si ces cas sont possibles, le rôle fonctionnel ne détermine pas l'expérience. Le fonctionnalisme laisse échapper précisément le mental conscient.",
        },
        {
          b: "rem",
          titre: "Où ces objections sont traitées",
          t: "L'objection de la chambre chinoise de Searle (1980), qui vise l'idée que la simple manipulation de symboles suffit à penser, relève du chapitre « Cognitivisme, calcul et langage de la pensée ». Les qualia, leur statut et le problème difficile de la conscience sont traités au chapitre « Conscience, qualia et phénoménologie ». Seul ce qui concerne le rôle fonctionnel est examiné ici.",
        },
        { b: "h", t: "La douleur de fou et la douleur de Martien" },
        {
          b: "histoire",
          titre: "Lewis, « Mad Pain and Martian Pain » (1980)",
          t: "Lewis oppose deux cas possibles. La **douleur de fou** : un homme a, dans la tête, un état de réalisation humaine (les fibres nerveuses habituelles), mais cet état n'a pas chez lui le rôle de la douleur : il la ressent en réfléchissant aux mathématiques, elle ne le gêne pas, elle favorise sa concentration. La **douleur de Martien** : un Martien a un état qui joue exactement le rôle causal de la douleur (il est causé par les blessures, il provoque les gémissements, l'évitement), mais cet état est de nature physique très différente : il gonfle des cavités dans ses pieds.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le Martien", t: "Même rôle, autre réalisateur. Pour l'identité de types, il n'a pas de douleur (il n'a pas l'état neuronal $N$). Pour le fonctionnalisme, il en a. Le cas est un problème pour la théorie de l'identité." },
            { titre: "Le fou", t: "Même réalisateur, autre rôle. Pour l'identité de types, il a une douleur (il a $N$). Pour le fonctionnalisme causal, il n'en a pas, puisque le rôle fait défaut. Le cas est un problème pour le fonctionnalisme." },
            { titre: "La solution de Lewis", t: "Les deux cas sont possibles. Lewis relativise : on dit « douleur » tantôt pour le rôle, tantôt pour la réalisation, selon le contexte. L'état du fou est une douleur parce qu'il occupe, dans la population des humains, le rôle de la douleur ; l'état du Martien, parce qu'il l'occupe dans la population des Martiens. Le rôle est donc défini relativement à l'espèce." },
          ],
        },
        { b: "h", t: "L'épiphénoménisme et le renoncement de Putnam" },
        {
          b: "p",
          t: "Troisième famille : l'objection de **l'épiphénoménisme** (Block, « Can the Mind Change the World? », 1990). Si une propriété mentale se réduit à *avoir un état qui joue tel rôle*, alors le travail causal est fait par l'état qui joue le rôle, c'est-à-dire par le réalisateur physique. La propriété de second ordre « jouer le rôle » ne fait rien de plus ; elle est causalement redondante. L'objection est assez forte pour que Kim en fasse l'arme principale de son argument d'exclusion (section 7).",
        },
        {
          b: "histoire",
          titre: "Putnam renonce au fonctionnalisme (1988)",
          t: "Dans *Representation and Reality* (1988), Putnam abandonne la théorie qu'il avait fondée. Il soutient notamment que le contenu des états mentaux dépend de l'environnement et de la communauté, donc ne se réduit pas à un rôle interne, et que tout système physique ouvert pourrait, en un sens trivial, être décrit comme implémentant n'importe quel automate fini.",
        },
        {
          b: "retenir",
          t: [
            "La Chine-cerveau (Block) vise le libéralisme du fonctionnalisme ; qualia absents et inversés vise l'expérience ; Locke avait déjà imaginé le spectre inversé.",
            "Le Martien embarrasse l'identité de types, le fou embarrasse le fonctionnalisme causal ; Lewis les accepte et relativise le rôle à l'espèce.",
            "Un mental défini comme rôle risque d'être causalement redondant par rapport à son réalisateur.",
            "Putnam lui-même a renoncé au fonctionnalisme en 1988.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "eliminativisme",
      titre: "Éliminativisme",
      blocs: [
        {
          b: "p",
          t: "Faut-il toujours *sauver* le mental en l'identifiant au physique ? Les éliminativistes répondent que non : ce que nous appelons croyances, désirs, peurs, intentions n'est pas un pan de la réalité à réduire, c'est le vocabulaire d'une théorie fausse, qu'il faut remplacer.",
        },
        {
          b: "def",
          titre: "éliminativisme (matérialisme éliminatif)",
          t: [
            "L'**éliminativisme** soutient que la **psychologie populaire** (*folk psychology*), celle qui explique l'action par des croyances et des désirs, est une théorie empirique, probablement fausse, comme l'ont été la physique aristotélicienne, la théorie des humeurs ou celle du phlogistique. Il n'y a donc pas de croyances ni de désirs au sens où nous l'entendons ; les neurosciences fourniront un vocabulaire meilleur.",
            "On le distingue de la théorie de l'identité. Pour celle-ci, la douleur *est* un état cérébral : le terme est conservé et son référent découvert. Pour l'éliminativiste, il n'y a pas de douleur au sens du sens commun : le terme ne désigne rien et disparaît.",
          ],
        },
        {
          b: "histoire",
          titre: "Les étapes de l'éliminativisme",
          t: "Feyerabend (« Mental Events and the Brain », 1963) et Rorty (« Mind-Body Identity, Privacy, and Categories », 1965, la « théorie de la disparition ») le préparent ; l'idée est latente chez Skinner et Quine. Paul Churchland le met en forme dans « Eliminative Materialism and the Propositional Attitudes » (1981, et non 1979). Patricia Churchland l'intègre à un programme dans *Neurophilosophy* (1986), qui annonce que la philosophie de l'esprit deviendra une neurophilosophie. Les articles de Paul Churchland sur la logique de l'explication de l'action (1970) en annoncent la logique : le matérialisme éliminatif est lui aussi un réductionnisme, une réduction déjà faite ou à faire, la plus radicale, qui remplace au lieu de traduire.",
        },
        {
          b: "argument",
          premisses: ["p", "q", "r", "(p ∧ q ∧ r) → s"],
          conclusion: "s",
          legende: "$p$ : « la psychologie populaire est une théorie » ; $q$ : « elle est stagnante et échoue sur le rêve, la folie, l'apprentissage, la créativité » ; $r$ : « elle ne se réduit pas aux neurosciences » ; $s$ : « elle sera éliminée ». La prémisse de pont est contestable : un échec partiel suffit-il à condamner une théorie ?",
        },
        {
          b: "p",
          t: "L'argument tire sa force de comparaisons historiques. La « chaleur-fluide » (calorique) a été éliminée ; la température a été réduite à l'énergie cinétique moyenne. Les sorcières ont été éliminées de l'ontologie ; les atomes de la chimie ont été retrouvés dans la physique. Il n'y a donc pas de dichotomie entre une réduction douce, qui conserve le terme, et une élimination brutale : c'est un continuum, et l'on ne sait pas à l'avance où tombera la psychologie populaire.",
        },
        { b: "h", t: "Objections" },
        {
          b: "liste",
          items: [
            "**L'auto-réfutation.** L'éliminativiste affirme sa thèse, la croit, veut la faire accepter : il se sert précisément de ce qu'il nie. Les éliminativistes répondent que l'argument confond la *nature* d'une croyance avec ce qu'on dit d'elle : une théorie fausse peut encore servir, en attendant mieux ; et que le paradoxe disparaîtrait avec un vocabulaire neuronal. L'objection garde pourtant un poids : un discours qui n'a plus aucun moyen de se dire lui-même est difficile à défendre.",
            "**La psychologie populaire est-elle une théorie ?** L'argument suppose que oui. Beaucoup en doutent : pour Wittgenstein, Ryle, Dennett, elle est une pratique normative d'interprétation, non une explication causale qui concurrence les sciences. Si elle n'est pas une théorie, elle ne peut être « réfutée ».",
            "**Son succès.** Nous prédisons avec succès des comportements : tu viendras me chercher à l'aéroport parce que tu l'as promis. Pour Fodor, c'est un point où la psychologie populaire est plus solide que bien des théories scientifiques. Voir le chapitre « Intentionnalité, croyance et contenu mental » pour la psychologie populaire, la nature de la croyance et l'interprétationnisme de Dennett.",
          ],
        },
        { b: "h", t: "Le connexionnisme au secours de l'éliminativisme" },
        {
          b: "p",
          t: "Ramsey, Stich et Garon (« Connectionism, Eliminativism, and the Future of Folk Psychology », 1990) tirent un argument des réseaux de neurones. La psychologie populaire suppose des états *discrets*, à contenu propositionnel, causalement efficaces séparément : on peut avoir une croyance sans en avoir une autre, une croyance peut être la cause d'une action et pas l'autre (la « modularité propositionnelle »). Or, dans un réseau connexionniste distribué, l'information est répartie sur l'ensemble des poids et aucun état ne correspond à une proposition isolée. Si les réseaux modélisent bien la cognition, il n'y a pas de croyances au sens commun. Pour le connexionnisme lui-même et les arguments qu'on lui oppose, voir le chapitre « Cognitivisme, calcul et langage de la pensée ».",
        },
        { b: "h", t: "Éliminer les contenus, et pas seulement la psychologie populaire" },
        {
          b: "def",
          titre: "représentationnalisme et antireprésentationnalisme",
          t: "Le **représentationnalisme** postule des états à contenu (intentionnels) qui encodent le monde. L'**antireprésentationnalisme** (certains éliminativistes, mais aussi Skinner ou Stich dans sa théorie syntaxique de l'esprit) soutient qu'on peut remplacer ce vocabulaire sémantique par un vocabulaire neurologique, comportemental ou syntaxique. Ce débat rejoint celui de la philosophie du langage sur la sémantique.",
        },
        {
          b: "rem",
          titre: "Ce qu'en retient la théologie",
          t: "Un éliminativisme total aurait pour conséquence de priver d'objet la foi comme croyance (*īmān* comme assentiment, *taṣdīq*), l'intention (*niyya*) et la volonté. Le dossier de l'islam parle sans cesse d'états du cœur (*qalb*), de l'âme (*nafs*), de l'intellect (*ʿaql*), de la volonté (*irāda*) ; l'éliminativisme les rangerait avec le phlogistique. Ses défenseurs diraient que ce n'est pas une objection de principe : la vérité d'une théorie ne dépend pas de ses conséquences. Mais le même raisonnement s'applique à tout discours, y compris à la philosophie de l'esprit elle-même, ce qui en fait une position d'équilibre difficile, qu'il faut peser avec les réponses de la section précédente.",
        },
        {
          b: "retenir",
          t: [
            "L'éliminativisme n'est pas une identité : il nie qu'il y ait des croyances et des désirs, il ne les identifie pas à des états cérébraux.",
            "L'argument comparatif : la psychologie populaire est une théorie stagnante, comme le calorique ou la physique d'Aristote.",
            "Objections : auto-réfutation ; la psychologie populaire n'est peut-être pas une théorie ; son succès prédictif.",
            "Le connexionnisme est invoqué contre les états à contenu discret.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "davidson",
      titre: "Davidson : monisme anomal",
      blocs: [
        {
          b: "p",
          t: "Donald Davidson (1917-2003) propose une position qui veut tenir ensemble trois idées apparemment incompatibles : le mental agit sur le physique, tout ce qui arrive obéit à des lois, et il n'y a pas de lois du mental. Elle se prépare par une thèse sur l'action, dont on part.",
        },
        { b: "h", t: "Raisons et causes" },
        {
          b: "p",
          t: "Chez les wittgensteiniens (Wittgenstein, Anscombe) et chez A. I. Melden (*Free Action*, 1961), expliquer une action par ses raisons n'est pas indiquer sa cause. Pourquoi ? Parce que le lien entre la raison et l'action est **logique** (conceptuel), non contingent.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si $A$ causait $B$, alors $A$ et $B$ seraient logiquement indépendants : on pourrait concevoir l'un sans l'autre (Hume).",
            "Or vouloir lever le bras et lever le bras sont liés conceptuellement : une volition de lever le bras est, par définition, la volition d'une action de ce genre.",
            "Donc la volition n'est pas la cause du geste.",
          ],
        },
        {
          b: "histoire",
          titre: "Davidson, « Actions, Reasons, and Causes » (1963)",
          t: "Davidson répond en deux temps. D'abord, la cause d'une action doit s'entendre autrement que par une raison *quelconque* : un agent a plusieurs raisons de faire $A$ ; il le fait pour l'une d'elles, la « vraie raison ». Ce qui distingue la raison qui *explique* de la simple raison disponible, c'est que la première a causé l'action. Donc les raisons sont des causes. Ensuite, l'argument de la connexion logique confond événements et descriptions : la connexion logique est entre les *descriptions* (« la cause de l'explosion » a une relation logique avec « l'explosion »), non entre les événements, qui restent logiquement indépendants. Le recueil *Essays on Actions and Events* (1980) rassemble ces articles ; la traduction française de Pascal Engel est *Actions et événements* (PUF, 1993).",
        },
        { b: "h", t: "Le monisme anomal" },
        {
          b: "p",
          t: "Dans « Mental Events » (1970), Davidson énonce trois principes.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Interaction causale.** Certains événements mentaux causent des événements physiques, et inversement.",
            "**Caractère nomologique de la causalité.** Tout rapport de cause à effet tombe sous une loi stricte : si $a$ cause $b$, il y a des descriptions de $a$ et de $b$ telles que l'énoncé « les événements du premier type sont suivis des événements du second » est une loi stricte.",
            "**Anomalisme du mental.** Il n'existe pas de lois strictes sur lesquelles on puisse prédire et expliquer les événements mentaux, ni entre le mental et le physique.",
          ],
        },
        {
          b: "def",
          titre: "loi stricte",
          t: "Une **loi stricte** est une généralisation sans clause *toutes choses égales d'ailleurs*, qui ne dépend pas de conditions de fond extérieures au système qu'elle décrit : seules les lois de la physique, dit Davidson, ont cette fermeture. La psychologie ne connaît que des généralisations approximatives.",
        },
        {
          b: "argument",
          premisses: ["p", "p → q", "q → (r ∨ s)", "¬s", "r → t"],
          conclusion: "t",
          legende: "$p$ : « un événement mental cause un événement physique » (1) ; $q$ : « il existe une loi stricte qui couvre cette relation de cause à effet » (2) ; $r$ : « cette loi est une loi physique » ; $s$ : « cette loi est une loi du mental ou psychophysique » ; $t$ : « l'événement mental est identique à un événement physique ». La prémisse $¬s$ est l'anomalisme (3) ; la dernière prémisse dit qu'un événement qui tombe sous une loi physique a une description physique, donc est physique.",
        },
        {
          b: "p",
          t: "De $p$, on tire $q$ ; comme il n'y a pas de loi stricte du mental ($¬s$), la loi qui couvre le rapport est physique ($r$) ; donc l'événement mental a une description physique et est un événement physique. La conclusion est le **monisme** : tout événement mental est un événement physique. Elle s'accompagne de l'**anomalisme** : le vocabulaire mental ne se réduit pas au vocabulaire physique, il n'y a pas de lois psychophysiques. Pour le dire d'un mot : *monisme ontologique, dualisme conceptuel*.",
        },
        {
          b: "piege",
          titre: "L'identité porte sur les occurrences, non sur les types",
          t: "Le monisme anomal identifie chaque événement mental *singulier* à un événement physique singulier. Il n'identifie pas les types : il n'y a pas de type physique unique pour toutes les douleurs. C'est la seule forme d'identité compatible avec l'anomalisme (voir la section 2) et avec la réalisabilité multiple (voir la section 3). Retrouver la prémisse à sacrifier pour échapper à la conclusion est l'objet d'un exercice : on peut rejeter l'interaction causale (épiphénoménisme), la nomologie de la causalité (certains défenseurs de la causalité singulière), ou l'anomalisme (réductionnisme) ; Davidson garde les trois.",
        },
        {
          b: "rem",
          titre: "Trois principes, une tension",
          t: "Pourquoi l'anomalisme ? Pour Davidson, l'attribution d'états mentaux suppose un principe de charité et de rationalité : on interprète autrui en le supposant à peu près cohérent. Cet idéal de rationalité n'a pas d'équivalent dans la physique, et les deux champs ne peuvent donc pas être couplés par des lois. L'interprétationnisme est étudié au chapitre « Intentionnalité, croyance et contenu mental ».",
        },
        {
          b: "rem",
          titre: "Un dualisme caché ?",
          t: "Le monisme anomal est parfois rangé parmi les formes **cryptiques** de dualisme. Le **dualisme de propriétés** soutient qu'il n'y a qu'une sorte de substance (physique), mais deux familles de propriétés irréductibles, physiques et mentales. Davidson ne se dit pas dualiste, mais son anomalisme donne un statut spécial aux propriétés mentales. Le fonctionnalisme et l'épiphénoménisme en sont aussi parfois soupçonnés. Le courant dominant rejette le **dualisme de substances** (Descartes : une âme pensante immatérielle et un corps étendu) ; voir « Âme, corps et dualisme ». Le dualisme de propriétés est un compromis qui garde les mots du physicalisme et une part du dualisme.",
        },
        { b: "h", t: "Le critère du mental" },
        {
          b: "p",
          t: "Quand on parle d'un « événement mental », on suppose qu'on sait ce qu'est un tel événement. Davidson définit le mental par l'**intentionnalité** : est mental tout événement qui a une description mentale, c'est-à-dire une description qui contient un terme mental non éliminable (penser, croire, désirer, découvrir que…). Le physique est ce qui est décrit dans le vocabulaire de la physique. Mais ce critère pose problème.",
        },
        {
          b: "p",
          t: "Premier problème : il ne s'applique pas naturellement aux **sensations et aux qualia**. Une douleur n'a pas de contenu propositionnel ; est-elle anomique ? Davidson soutient qu'on peut étendre son critère, mais le doute reste.",
        },
        {
          b: "p",
          t: "Second problème : le critère semble **trivial**. Soit $F$ un prédicat purement physique, vrai seulement de la collision de deux étoiles lointaines (l'événement $e$). Soit $R$ la relation « être simultané à » et $d$ la découverte, unique, que Pierre a faite un jour, que la Terre est ronde. Considérons la description : « l'unique événement $x$ tel que $x$ est $F$ et $x$ est simultané à $d$ ». Elle désigne $e$. Elle contient le terme mental « découverte que… », qui est non éliminable. Donc, d'après le critère, $e$ est mental. Comme n'importe quel événement physique se prête au même artifice, tout événement physique est mental, et le critère est vide : la thèse de l'identité devient triviale.",
        },
        {
          b: "p",
          t: "La description de Russell (« l'unique *x* tel que *x* est *F* et en relation *R* avec *d* ») relève de la logique des prédicats (voir le chapitre « L'identité et le dénombrement »). La leçon est logique : une description définie complexe peut importer du vocabulaire mental sans que l'objet décrit soit mental. Le critère doit donc porter sur des **prédicats** (des propriétés), non sur des descriptions de l'événement. C'est aussi pourquoi Davidson formule l'anomalisme pour des *descriptions* d'événements, non pour des événements.",
        },
        {
          b: "retenir",
          t: [
            "Pour Davidson, les raisons sont des causes ; la connexion logique unit des descriptions, non des événements.",
            "Monisme anomal : interaction causale + nomologie de la causalité + anomalisme du mental, donc identité d'occurrences sans réduction.",
            "Le monisme anomal est un dualisme de propriétés pour certains critiques.",
            "Le critère du mental doit viser des prédicats, non des descriptions, sans quoi il devient trivial ; il s'applique mal aux sensations.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "survenance-exclusion",
      titre: "Survenance et exclusion causale (Kim)",
      blocs: [
        {
          b: "h",
          t: "La causalité mentale",
        },
        {
          b: "p",
          t: "Dans une théorie matérialiste, les événements mentaux « font-ils une différence » ou sont-ils causalement inertes ? C'est le problème de la **causalité mentale**. Il vient de ce que, si tout événement physique a une cause physique suffisante, la pensée semble n'avoir rien à faire. Le physicalisme non réductif (Davidson, Putnam, Fodor) est le plus exposé.",
        },
        {
          b: "def",
          titre: "épiphénoménisme",
          t: "L'**épiphénoménisme** est la thèse que les états mentaux (sensations, sentiments) sont des produits secondaires de l'activité cérébrale, qui ne causent rien en retour : comme la fumée d'une locomotive, qui accompagne le mouvement sans le produire. T. H. Huxley le défend pour les animaux-automates en 1874 ; Frank Jackson (« Epiphenomenal Qualia », 1982) pour les qualia, avant de s'en détourner. L'objection classique : si le mental n'agit pas, pourquoi parlons-nous de nos sensations, et d'où vient que nos paroles sur elles s'accordent avec elles ? Pour la forme dualiste de la thèse, voir « Âme, corps et dualisme ».",
        },
        { b: "h", t: "La survenance" },
        {
          b: "p",
          t: "Les anglophones ont forgé le mot *supervenience* pour dire une dépendance sans réduction. Le français hésite : dépendance, superposition, surimposition, covariance, covariation systématique, et enfin **survenance**, que Pascal Engel lui-même juge insatisfaisante, faute de mieux. C'est le terme retenu ici.",
        },
        {
          b: "def",
          titre: "survenance",
          t: [
            "Un ensemble de propriétés $A$ **survient** sur un ensemble $B$ si deux choses identiques du point de vue de $B$ le sont aussi du point de vue de $A$ : *il n'y a pas de différence en $A$ sans différence en $B$*. Appliqué au mental : pas de différence mentale sans différence physique.",
            "La survenance n'est pas la réduction. Elle est une relation de **covariation**, qui n'explique pas pourquoi la covariation a lieu et n'identifie rien.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Survenance faible", t: "Dans chaque monde possible, deux individus semblables physiquement sont semblables mentalement. La condition ne porte pas sur les différences entre mondes." },
            { titre: "Survenance forte", t: "Pour tous mondes et tous individus : si $x$ (dans un monde) et $y$ (dans un autre) sont semblables physiquement, ils sont semblables mentalement. Elle est plus exigeante et exprime une dépendance nécessaire." },
            { titre: "Survenance globale", t: "Deux mondes possibles qui sont physiquement indiscernables sont mentalement indiscernables. Elle compare des mondes entiers, non des individus : c'est la plus faible et la plus utile à l'externaliste." },
          ],
        },
        {
          b: "p",
          t: "Davidson a introduit le terme en philosophie de l'esprit (1970) pour dire que le mental dépend du physique sans s'y réduire. Kim en a précisé les variétés (« Concepts of Supervenience », 1984). Une question se pose pour les **externalistes** : si le contenu de la croyance dépend en partie de l'environnement (la Terre Jumelle de Putnam, 1975 ; Burge, 1979), le mental ne survient pas sur l'état interne du cerveau seul ; il survient sur l'état physique *global*, y compris l'environnement. Le mot « physiquement identiques » demande donc d'être précisé ; voir le chapitre « Intentionnalité, croyance et contenu mental ».",
        },
        {
          b: "ex",
          titre: "La France est en récession",
          t: "Les propriétés d'une nation surviennent sur celles des individus qui la composent. « La France est en récession » est vrai en vertu de ce que font des millions de personnes, et deux populations identiques en tous points ne peuvent différer sur ce point. Pourtant, on ne peut pas dire *chez quels individus* se trouve la récession, et l'énoncé ne se réduit pas à une liste d'énoncés sur des individus (sinon on tomberait dans un individualisme radical). L'analogie est offerte pour le mental et le physique : survenance sans réduction.",
        },
        {
          b: "rem",
          titre: "La base de survenance",
          t: "La base physique est souvent supposée microphysique (particules, champs). Dretske (*Explaining Behavior*, 1988) soutient qu'on peut distinguer trois niveaux causaux : mental, biologique, physique, le niveau biologique jouant un rôle propre. De son côté, Mellor et Crane (« There is no Question of Physicalism », *Mind*, 1990) contestent que le physicalisme ait un contenu assez net pour qu'on s'interroge sur sa vérité.",
        },
        { b: "h", t: "L'argument d'exclusion de Kim" },
        {
          b: "p",
          t: "Jaegwon Kim (1934-2019) en a donné la forme canonique dans une série de textes de la fin des années 1980 à *Mind in a Physical World* (1998). Il vise le physicalisme non réductif.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Clôture causale du physique** : tout événement physique qui a une cause en a une cause physique suffisante.",
            "**Exclusion** : un événement n'a pas deux causes suffisantes distinctes, sauf surdétermination systématique (comme deux balles de fusil qui touchent en même temps).",
            "**Non-réduction** : la propriété mentale $M$ est distincte de la propriété physique $P$ qui l'a engendrée.",
            "Si $M$ cause un événement physique $E$, cette cause s'ajoute à la cause physique suffisante ; par l'exclusion, $E$ est surdéterminé, ou $M$ est réduite à $P$.",
            "On refuse la surdétermination systématique et on a admis la non-réduction : donc $M$ ne cause pas $E$.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → (q ∨ r)", "¬r", "¬q"],
          conclusion: "¬p",
          legende: "$p$ : « la propriété mentale $M$ cause l'événement physique $E$ » ; $q$ : « $M$ est réductible à la propriété physique $P$ » ; $r$ : « $E$ est surdéterminé (deux causes suffisantes distinctes) ». La première prémisse résume la clôture et l'exclusion ; $¬r$ refuse la surdétermination systématique ; $¬q$ est la non-réduction. D'où $¬p$ : $M$ n'est pas une cause, c'est l'épiphénoménisme.",
        },
        {
          b: "p",
          t: "Ce que Kim montre, c'est que le physicalisme non réductif est instable : il doit réduire le mental (et renoncer à l'autonomie) ou le tenir pour épiphénoménal. Kim choisit la **réduction fonctionnelle** : les propriétés cognitives, étant des rôles causaux, sont réductibles à leurs réalisateurs. Il admet que les qualia résistent à cette réduction et risquent d'être épiphénoménaux. L'argument complète l'objection de Block (section 4).",
        },
        { b: "h", t: "L'objection d'épiphénoménisme contre Davidson" },
        {
          b: "p",
          t: "Si le mental n'agit qu'en vertu de ses propriétés physiques (monisme anomal), ses propriétés mentales sont inertes : ce serait un **épiphénoménisme de propriétés** (Honderich, 1982 ; Kim, 1984 ; Dretske, 1989). On a aussi tenté d'interpréter Davidson comme éliminativiste (Melchert), lecture écartée. Deux réponses ont été données. (a) La causalité est une relation entre **événements**, non entre propriétés : un événement cause ce qu'il cause quel que soit le nom sous lequel on le désigne (Davidson, 1992 ; Le Pore et Loewer, 1987). (b) Les **explications programmatiques**.",
        },
        {
          b: "def",
          titre: "explication par processus et explication programmatique",
          t: [
            "Une **explication par processus** cite la propriété qui produit effectivement l'effet (le mouvement des molécules).",
            "Une **explication programmatique** (Jackson et Pettit, 1990) cite une propriété de niveau supérieur dont l'existence *garantit* que l'une des propriétés de niveau inférieur produira l'effet : la propriété mentale « croire que » programme le cerveau. La propriété mentale est causalement *pertinente* sans être le *producteur*.",
          ],
        },
        {
          b: "ex",
          titre: "Le tenon carré et la planche percée",
          t: "Un cube de 3 cm de côté ne passe pas dans un trou rond de 3 cm de diamètre. L'explication par la microphysique de chaque atome serait vraie, et sans intérêt ; l'explication par la forme et la taille est la seule qui montre pourquoi *tout* cube de ce genre échoue. Le niveau supérieur programme le résultat. L'exemple est un classique, dû à Putnam. Le physicaliste non réductif y voit le modèle de la pertinence causale du mental.",
        },
        {
          b: "rem",
          titre: "Autres issues",
          t: "On peut encore rejeter la clôture causale (un dualiste interactionniste : voir « Âme, corps et dualisme »), accepter la surdétermination (une partie du débat), ou soutenir que la causalité est un rapport de *différence* (la propriété mentale fait la différence au sens contrefactuel). Pour les questions de pertinence causale des énoncés causaux singuliers (Le Pore et Loewer, 1987 ; McDonald, 1989), les critiques de Rosenberg, et la façon dont Sober et Segal (1991) pensent que les sciences cognitives traitent le problème, on se reportera aux notes de la bibliographie.",
        },
        {
          b: "rem",
          titre: "La double causalité en théologie",
          t: "La question de savoir si un acte peut avoir deux causes efficientes complètes se pose aussi en kalām, à propos de l'acte humain et de la puissance divine : c'est le débat sur l'acquisition (*kasb*) chez les ashʿarites et sur la production (*tawallud*) chez les muʿtazilites. La forme du problème est voisine, mais les enjeux (liberté, responsabilité, toute-puissance) diffèrent ; voir le chapitre « Âme et volonté dans la tradition islamique ». Dans les deux cas, la discussion porte sur ce que signifie *agir* quand une autre cause paraît déjà suffisante, et sur le prix de chaque solution.",
        },
        {
          b: "retenir",
          t: [
            "La survenance exprime une covariation (« pas de différence mentale sans différence physique »), non une réduction ; elle est faible, forte ou globale.",
            "L'argument d'exclusion de Kim : clôture causale + exclusion + non-réduction conduisent à l'épiphénoménisme du mental.",
            "Réponses : réduction fonctionnelle (Kim), causalité entre événements (Davidson), explications programmatiques (Jackson et Pettit), différence causale.",
            "Il n'y a pas de consensus : la causalité mentale reste le point faible du physicalisme non réductif.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "reduction-naturalisation",
      titre: "Réductionnisme et naturalisation",
      blocs: [
        {
          b: "def",
          titre: "réductionnisme",
          t: [
            "Le **réductionnisme** est le projet d'expliquer une chose (théorie, propriété, entité) à partir d'une autre, réputée plus fondamentale. Pour Nadeau, c'est définir une notion par d'autres, l'éliminer de la liste des entités de base d'une discipline et éventuellement montrer qu'elle n'existe pas.",
            "Le principe qui le justifie est l'économie ontologique : ne pas multiplier les entités sans nécessité (rasoir d'Occam).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Réduction ontologique", t: "X n'est rien d'autre que Y : la douleur *est* l'activation de tels neurones. L'identité psychophysique en est le cas." },
            { titre: "Réduction théorique", t: "Les lois d'une théorie se déduisent de celles d'une autre, moyennant des « lois de passage » entre leurs vocabulaires (Nagel, *The Structure of Science*, 1961). La thermodynamique se déduit ainsi de la mécanique statistique. Pour le mental, il faudrait des lois psychophysiques que l'anomalisme (section 6) refuse." },
            { titre: "Réduction logique (sens du positivisme)", t: "Tout énoncé signifiant non analytique équivaut à une construction logique à partir de termes d'expérience immédiate ou d'objets physiques. Carnap l'a tenté dans *La construction logique du monde* (1928) ; le béhaviorisme logique (section 1) en est le cas psychologique." },
            { titre: "Réduction micro-structurale", t: "Les états mentaux se ramènent à des états neurophysiologiques, puis à des états de particules : une chaîne de niveaux (Oppenheim et Putnam, 1958)." },
          ],
        },
        {
          b: "histoire",
          titre: "L'homme neuronal de Changeux",
          t: "Jean-Pierre Changeux, dans *L'Homme neuronal* (1983), identifie les états mentaux à des états cérébraux. Il a défendu cette position dans son dialogue avec Paul Ricœur, *Ce qui nous fait penser. La nature et la règle* (1998). C'est l'illustration la plus connue, en neurobiologie, d'une thèse de réduction que le chapitre a examinée : elle revient à la théorie de l'identité (section 2), exposée aux mêmes objections.",
        },
        { b: "h", t: "Qu'est-ce qui compte comme « physique » ?" },
        {
          b: "p",
          t: "Le physicalisme se heurte à une question de définition, connue comme le **dilemme de Hempel**. Si « physique » désigne ce que dit la physique *actuelle*, la thèse est probablement fausse : la physique d'aujourd'hui sera corrigée. Si « physique » désigne ce que dira une physique *idéale* et achevée, la thèse est vide, car on ne sait pas ce qu'elle contiendra, et peut-être des propriétés mentales fondamentales. Les physicalistes répondent par des définitions négatives (rien de mental au niveau fondamental) ou par la voie des *explications* (tout se réduit à ce qu'expliquent les sciences). Aucune ne fait l'unanimité.",
        },
        { b: "h", t: "Le naturalisme" },
        {
          b: "def",
          titre: "naturalisme",
          t: [
            "Le **naturalisme** est une notion vague qui recouvre deux thèses. La thèse **ontologique** : il n'y a pas d'états, de propriétés, d'événements ou de processus mentaux « au-delà » des entités physiques de la physique (physicalisme) ou des sciences naturelles (biologie comprise). La thèse **méthodologique** : le langage et les concepts mentaux usuels doivent être expliqués, ou réduits, à des concepts valides en physique ou en sciences naturelles.",
            "« Tout état mental est un état du cerveau » relève de la première ; « les concepts mentaux doivent se traduire en concepts neuronaux » relève de la seconde. Le mot « au-delà » est vague : il peut recouvrir plusieurs formes de matérialisme (identité, survenance, constitution). Le naturalisme ontologique nie l'âme immatérielle ; voir le chapitre « Âme, corps et dualisme » pour les réponses des dualistes.",
          ],
        },
        {
          b: "def",
          titre: "naturalisation du mental",
          t: [
            "**Naturaliser** le mental, c'est le traiter comme un phénomène de la nature, expliqué par les mêmes moyens que le reste, en montrant comment des processus physiques l'engendrent. Deux temps : (1) une **analyse fonctionnelle**, qui dit ce que l'état fait ; (2) l'**identification des mécanismes** qui le réalisent, à partir de laquelle on montre comment des mécanismes neurophysiologiques causent les états mentaux.",
            "Le défi est de faire comprendre qu'une même chose ait des propriétés matérielles et des propriétés mentales, c'est-à-dire de faire disparaître l'hétérogénéité apparente.",
          ],
        },
        {
          b: "p",
          t: "Deux phénomènes sont les grands objets de la naturalisation : l'**intentionnalité** (comment un état peut-il porter sur quelque chose ?), pour laquelle on a proposé des théories causales et la téléosémantique (Dretske, Millikan), et la **conscience**. Dans la lignée des travaux d'Élisabeth Pacherie, la naturalisation de l'intentionnalité est devenue un domaine à part ; elle est étudiée au chapitre « Intentionnalité, croyance et contenu mental », et la conscience au chapitre « Conscience, qualia et phénoménologie ».",
        },
        {
          b: "p",
          t: "Le courant majoritaire de la philosophie de l'esprit, tel que le résument Fisette et Poirier, a pris trois décisions : le champ est délimité par la psychologie du sens commun et la thèse croyance-désir ; les problèmes se rangent sous trois chefs (l'intentionnalité, la rationalité, la conscience) ; on recourt, pour les traiter, aux sciences cognitives, c'est-à-dire à des modèles computationnels et représentationnels. Les deux premiers points sont repris au chapitre « Qu'est-ce que la philosophie de l'esprit ? » ; le troisième, aux chapitres consacrés au cognitivisme.",
        },
        {
          b: "rem",
          titre: "Les postulats ne sont pas neutres",
          t: "Le **réductionnisme**, entendu en ce sens philosophique, est le présupposé commun de bien des recherches sur les processus cognitifs normaux et pathologiques, et il est responsable de limites rapidement atteintes. Ce qui est en jeu n'est pas la science, mais l'idée qu'on s'en fait : on peut faire de la science du cerveau sans soutenir que le cerveau est tout ce qu'il y a. Pour l'apologétique, la distinction compte : un résultat de neurosciences n'est pas une preuve du physicalisme.",
        },
        { b: "h", t: "Pour aller plus loin" },
        {
          b: "cartes",
          items: [
            { titre: "Identité et fonctionnalisme", t: "Armstrong, *A Materialist Theory of the Mind* (1968) ; Putnam, « Psychological Predicates » (1967) ; Lewis, « Psychophysical and Theoretical Identifications » (1972) ; Block (dir.), *Readings in Philosophy of Psychology* (1980)." },
            { titre: "Davidson et la causalité mentale", t: "Davidson, *Essays on Actions and Events* (1980 ; *Actions et événements*, PUF, 1993) ; Kim, *Mind in a Physical World* (1998) ; Fodor, « Special Sciences » (1974)." },
            { titre: "Kripke et les éliminativistes", t: "Kripke, *Naming and Necessity* (1980 ; *La logique des noms propres*, 1982) ; P. S. Churchland, *Neurophilosophy* (1986) ; P. M. Churchland, « Eliminative Materialism and the Propositional Attitudes » (1981)." },
          ],
        },
        {
          b: "rem",
          titre: "Autres ouvrages de la bibliographie d'Engel",
          t: "Les titres suivants, fondateurs, relèvent d'autres chapitres de ce domaine : Dennett, « Intentional Systems » (1971) et « Real Patterns » (1991) ; Dretske, *Knowledge and the Flow of Information* (1981) ; Fodor, *The Language of Thought* (1975) ; Marr, *Vision* (1982) ; Penrose, *The Emperor's New Mind* (1989, et non 1990) ; Parfit, *Reasons and Persons* (1984) ; Nagel, *The View from Nowhere* (1986). On les retrouvera là où leur objet est traité.",
        },
        {
          b: "retenir",
          t: [
            "Le réductionnisme prend trois formes : ontologique (X n'est rien d'autre que Y), théorique (les lois se déduisent) et logique (traduction en énoncés d'expérience).",
            "Le dilemme de Hempel : le physicalisme est faux si « physique » désigne la physique actuelle, vide si c'est la physique idéale.",
            "Le naturalisme a une face ontologique et une face méthodologique.",
            "Naturaliser le mental, c'est une analyse fonctionnelle suivie de l'identification de ses mécanismes.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ───────────── niveau 1
    {
      id: "physicalisme-def",
      niveau: 1,
      notions: ["physicalisme"],
      type: "qcm",
      question: "Que dit le physicalisme ?",
      options: [
        o("Tout ce qui existe est physique : il n'y a pas d'entités d'une autre sorte.", "C'est la définition : une thèse ontologique, appliquée à l'esprit elle demande des explications par des processus physiques.", true),
        o("Seule la physique est une science.", "C'est une thèse sur les sciences (réductionnisme méthodologique), non sur ce qui existe.") ,
        o("Le cerveau fonctionne comme un ordinateur.", "C'est une analogie du cognitivisme ; elle peut s'allier à un dualisme.") ,
        o("L'esprit est un comportement.", "C'est le béhaviorisme, qui n'est pas la même chose.") ,
      ],
    },
    {
      id: "physicalisme-experience",
      niveau: 1,
      notions: ["physicalisme", "naturalisation"],
      type: "vraifaux",
      affirmation: "Le physicalisme est un résultat expérimental établi par les neurosciences.",
      juste: false,
      pourquoi: "Les neurosciences établissent des corrélations et des mécanismes. Que rien n'existe qui ne soit matériel est une thèse sur la totalité de l'être : une thèse métaphysique, qu'on discute par des arguments.",
    },
    {
      id: "behaviorisme-logique",
      niveau: 1,
      notions: ["behaviorisme"],
      type: "qcm",
      question: "Que soutient le béhaviorisme logique ?",
      options: [
        o("Les énoncés mentaux se traduisent en énoncés sur le comportement ou les dispositions à se comporter.", "C'est sa thèse sur le sens des mots mentaux.", true),
        o("La psychologie doit s'interdire l'introspection.", "C'est le béhaviorisme méthodologique, une règle de méthode.") ,
        o("Les états mentaux sont des états du cerveau.", "C'est la théorie de l'identité.") ,
        o("Les états mentaux n'existent pas.", "C'est l'éliminativisme, qui est une autre thèse.") ,
      ],
    },
    {
      id: "identite-def",
      niveau: 1,
      notions: ["identite"],
      type: "qcm",
      question: "Pour la théorie de l'identité des types, que serait la douleur ?",
      options: [
        o("Un type d'état du système nerveux central, découvert empiriquement.", "C'est la thèse de Place, Smart et Armstrong : identité empirique, comme celle de l'eau et de la molécule d'eau.", true),
        o("Un rôle causal que n'importe quelle matière peut remplir.", "C'est le fonctionnalisme.") ,
        o("Un ensemble de dispositions à gémir.", "C'est le béhaviorisme logique.") ,
        o("Une illusion du sens commun.", "C'est l'éliminativisme.") ,
      ],
    },
    {
      id: "fonctionnalisme-douleur",
      niveau: 1,
      notions: ["fonctionnalisme", "realisabilite"],
      type: "vraifaux",
      affirmation: "Pour un fonctionnaliste, deux êtres de constitutions différentes peuvent avoir la même douleur si leurs états jouent le même rôle causal.",
      juste: true,
      pourquoi: "C'est la thèse de la réalisabilité multiple : un même rôle peut être rempli par des réalisateurs différents (neurones, silicium, autre chose).",
    },
    {
      id: "elimination-identite",
      niveau: 1,
      notions: ["eliminativisme", "identite"],
      type: "qcm",
      question: "Quelle différence y a-t-il entre la théorie de l'identité et l'éliminativisme ?",
      options: [
        o("L'identité dit que la douleur est un état cérébral ; l'éliminativisme dit qu'il n'y a pas de douleur au sens du sens commun.", "L'identité conserve le terme et lui trouve un référent ; l'élimination le supprime.", true),
        o("Il n'y en a aucune : ce sont deux noms pour la même thèse.", "Ce serait confondre réduction et élimination ; la première préserve le mental, la seconde le supprime.") ,
        o("L'identité nie l'existence du cerveau.", "Au contraire, elle l'invoque.") ,
        o("L'éliminativisme défend l'existence d'une âme immatérielle.", "L'éliminativisme est un matérialisme.") ,
      ],
    },
    // ───────────── niveau 2
    {
      id: "formaliser-disposition",
      niveau: 2,
      notions: ["behaviorisme"],
      type: "formaliser",
      phrase: "Si Marie a mal aux dents, alors elle gémit.",
      dictionnaire: { p: "Marie a mal aux dents", q: "Marie gémit" },
      attendue: "p → q",
      explication: "C'est la forme d'un conditionnel dispositionnel lu comme implication matérielle. Le piège de la section 1 : cette lecture rend l'énoncé vrai dès que Marie n'a pas mal.",
    },
    {
      id: "davidson-principes",
      niveau: 2,
      notions: ["davidson"],
      type: "qcm",
      question: "Quel principe de Davidson affirme qu'il n'y a pas de lois strictes sur lesquelles on puisse prédire et expliquer le mental ?",
      options: [
        o("L'anomalisme du mental.", "C'est le troisième principe : il n'y a pas de lois strictes du mental.", true),
        o("L'interaction causale.", "Ce principe dit que le mental et le physique agissent l'un sur l'autre.") ,
        o("Le caractère nomologique de la causalité.", "Il dit que tout rapport de causalité tombe sous une loi stricte.") ,
        o("Le principe de charité.", "C'est un principe d'interprétation, pas l'un des trois principes de « Mental Events ».") ,
      ],
    },
    {
      id: "davidson-types",
      niveau: 2,
      notions: ["davidson", "identite"],
      type: "vraifaux",
      affirmation: "Le monisme anomal identifie les types d'états mentaux aux types d'états physiques.",
      juste: false,
      pourquoi: "Il identifie les événements mentaux *singuliers* à des événements physiques singuliers (identité d'occurrences). L'anomalisme interdit l'identité des types.",
    },
    {
      id: "survenance-def",
      niveau: 2,
      notions: ["survenance"],
      type: "qcm",
      question: "Que veut dire « le mental survient sur le physique » ?",
      options: [
        o("Pas de différence mentale sans différence physique.", "C'est la définition : la covariation des deux ordres, sans réduction.", true),
        o("Le mental est identique au physique.", "L'identité est plus forte ; la survenance n'identifie rien.") ,
        o("Le mental cause le physique.", "La survenance n'est pas une relation causale.") ,
        o("Le mental est une illusion.", "Ce serait l'éliminativisme.") ,
      ],
    },
    {
      id: "survenance-reduction",
      niveau: 2,
      notions: ["survenance", "reduction"],
      type: "vraifaux",
      affirmation: "Si le mental survient sur le physique, alors il se réduit au physique.",
      juste: false,
      pourquoi: "La survenance est une covariation, qui n'explique ni n'identifie. « La France est en récession » survient sur les faits individuels sans s'y réduire.",
    },
    {
      id: "realisabilite-def",
      niveau: 2,
      notions: ["realisabilite"],
      type: "qcm",
      question: "Laquelle de ces propriétés est multiplement réalisable ?",
      options: [
        o("Être une horloge : un ressort, un quartz ou un sablier la réalisent.", "Elle se définit par sa fonction, non par sa matière.", true),
        o("Être de l'eau (pour Kripke).", "Être de l'eau est lié à la composition en *H₂O* ; ce n'est pas un type réalisé de manières différentes.") ,
        o("Avoir une masse de 3 kg.", "C'est une propriété physique de base, non définie par un rôle.") ,
        o("Être le nombre 7.", "Un objet abstrait n'est pas réalisé par des propriétés physiques.") ,
      ],
    },
    {
      id: "kripke-ingredient",
      niveau: 2,
      notions: ["kripke"],
      type: "qcm",
      question: "Pourquoi, pour Kripke, une identité entre deux désignateurs rigides est-elle nécessaire si elle est vraie ?",
      options: [
        o("Parce que les deux termes désignent le même objet dans tous les mondes où il existe.", "La rigidité fixe la référence ; si a = b, aucun monde ne peut les séparer.", true),
        o("Parce que les deux termes ont le même sens.", "Ce n'est pas la thèse : les identités scientifiques ne sont pas analytiques.") ,
        o("Parce que la science ne peut pas se tromper.", "Rien à voir avec l'infaillibilité de la science.") ,
        o("Parce que la douleur est un état cérébral.", "C'est la conclusion qu'on veut établir, non une raison de la nécessité.") ,
      ],
    },
    {
      id: "naissance-eliminativisme",
      niveau: 2,
      notions: ["eliminativisme"],
      type: "nombre",
      question: "En quelle année Paul Churchland publie-t-il « Eliminative Materialism and the Propositional Attitudes » ?",
      reponse: 1981,
      pourquoi: "L'article paraît dans le *Journal of Philosophy* en 1981. Une bibliographie le date de 1979 par erreur.",
    },
    {
      id: "raisons-causes-davidson",
      niveau: 2,
      notions: ["raisons"],
      type: "vraifaux",
      affirmation: "Pour Davidson, la raison pour laquelle l'agent a agi est une cause de son action.",
      juste: true,
      pourquoi: "Ce qui distingue la raison qui explique de la simple raison disponible, c'est qu'elle a causé l'action (« Actions, Reasons, and Causes », 1963).",
    },
    {
      id: "naturalisme-deux-thèses",
      niveau: 2,
      notions: ["naturalisation", "reduction"],
      type: "qcm",
      question: "« Les concepts mentaux usuels doivent être traduits en concepts de la neurophysiologie » : quelle thèse du naturalisme est-ce ?",
      options: [
        o("La thèse méthodologique.", "Elle porte sur la manière d'expliquer ou de réduire les concepts mentaux.", true),
        o("La thèse ontologique.", "L'ontologique dit qu'il n'y a pas d'entités mentales au-delà du physique ; elle ne parle pas de traduction.") ,
        o("Le dilemme de Hempel.", "Ce dilemme porte sur le sens du mot « physique ».") ,
        o("L'éliminativisme.", "L'éliminativisme dit que ces concepts désignent une théorie fausse et ne les traduit pas.") ,
      ],
    },
    // ───────────── niveau 3
    {
      id: "implication-materielle",
      niveau: 3,
      notions: ["behaviorisme"],
      type: "validite",
      premisses: ["¬p"],
      conclusion: "p → q",
      consigne: "Soit $p$ : « on interroge Marie sur sa dent » et $q$ : « elle dit que sa dent lui fait mal ». Si on lit la disposition « si on l'interroge, elle répond » comme $p → q$, l'argument ci-dessous est-il valide ?",
      explication: "Il l'est : une implication matérielle est vraie quand son antécédent est faux. Le béhavioriste ne peut donc pas lire ses dispositions ainsi : il lui faut un conditionnel qui reste vrai ou faux quand l'épreuve n'a pas lieu.",
    },
    {
      id: "dependance-identite",
      niveau: 3,
      notions: ["physicalisme", "identite"],
      type: "validite",
      premisses: ["p → q", "q"],
      conclusion: "p",
      consigne: "Soit $p$ : « l'esprit est identique au cerveau » et $q$ : « la lésion du cerveau altère la pensée ». Les prémisses sont : si l'esprit est le cerveau, la lésion altère la pensée ; et la lésion altère la pensée. La conclusion est : l'esprit est le cerveau.",
      explication: "C'est l'affirmation du conséquent. Contre-exemple : $p$ faux, $q$ vrai : l'esprit n'est pas le cerveau, mais en dépend (comme un pianiste dépend de son piano). Une dépendance causale n'est pas une identité.",
    },
    {
      id: "kripke-schema",
      niveau: 3,
      notions: ["kripke"],
      type: "validite",
      premisses: ["p → q", "r → ¬q", "r"],
      conclusion: "¬p",
      consigne: "Schéma de l'argument de Kripke (section 2) : $p$, identité psychophysique ; $q$, elle est nécessaire ; $r$, la douleur sans $N$ est possible. Le schéma est-il valide ?",
      explication: "Oui : de $r$ et $r → ¬q$ on tire $¬q$ ; avec $p → q$ cela donne $¬p$ (modus tollens). Le débat porte sur la vérité de $r$, non sur la validité.",
    },
    {
      id: "putnam-schema",
      niveau: 3,
      notions: ["realisabilite"],
      type: "validite",
      premisses: ["p → q", "q → ¬r", "r"],
      conclusion: "¬p",
      consigne: "Schéma de Putnam : $p$, la douleur est un type d'état neuronal unique $N$ ; $q$, seuls les êtres qui ont $N$ souffrent ; $r$, des êtres sans $N$ souffrent. Valide ou non ?",
      explication: "Valide : $r$ et $q → ¬r$ donnent $¬q$, puis $p → q$ donne $¬p$. On voit le même schéma que celui de Kripke : les deux arguments sont des réductions à l'absurde de l'identité de types, par des chemins différents.",
    },
    {
      id: "identite-leibniz",
      niveau: 3,
      notions: ["identite"],
      type: "vraifaux",
      affirmation: "L'identiste est réfuté par l'observation que je sais que j'ai mal sans rien savoir des fibres nerveuses.",
      juste: false,
      pourquoi: "« Savoir que » crée un contexte opaque : on peut savoir quelque chose d'une chose sous un nom sans le savoir sous un autre (Cicéron et Tullius). L'objection n'est pas décisive, même si l'identiste doit encore dire ce qu'il gagne à l'identité.",
    },
    {
      id: "exemple-fonctionnel",
      niveau: 3,
      notions: ["fonctionnalisme"],
      type: "qcm",
      question: "Dans la comparaison de Lewis, que désigne le terme « douleur » dans chaque espèce ?",
      options: [
        o("Le réalisateur du rôle de la douleur dans cette espèce.", "Le terme est défini par le rôle (phrase de Ramsey) ; il désigne ce qui occupe ce rôle.", true),
        o("Toujours l'activation des fibres C.", "Ce serait l'identité de types, que Lewis refuse.") ,
        o("Le comportement de plainte.", "Le rôle comprend des causes et des liens avec d'autres états, pas seulement le comportement.") ,
        o("Rien : le terme est vide.", "Ce serait l'éliminativisme.") ,
      ],
    },
    {
      id: "chine-cerveau",
      niveau: 3,
      notions: ["objections"],
      type: "qcm",
      question: "Que montre l'exemple de la Chine-cerveau de Block ?",
      options: [
        o("Le fonctionnalisme semble libéral : il attribue une vie mentale à un système qui n'en a pas.", "La nation organisée comme un cerveau aurait, selon la thèse, une douleur ; c'est jugé absurde.", true),
        o("Le fonctionnalisme est chauvin : il refuse la douleur aux Martiens.", "C'est le défaut inverse ; la Chine-cerveau illustre l'excès de libéralisme.") ,
        o("Le béhaviorisme est faux.", "Ce n'est pas le sujet de l'exemple.") ,
        o("Le dualisme est vrai.", "L'exemple ne dit rien en faveur d'une âme immatérielle.") ,
      ],
    },
    {
      id: "fou-martien",
      niveau: 3,
      notions: ["objections", "fonctionnalisme"],
      type: "qcm",
      question: "Quel cas est un problème pour la théorie de l'identité de types, et lequel pour le fonctionnalisme causal ?",
      options: [
        o("Le Martien pour l'identité ; le fou pour le fonctionnalisme.", "Le Martien a le rôle sans la réalisation humaine (embarras de l'identité) ; le fou a la réalisation humaine sans le rôle (embarras du fonctionnalisme).", true),
        o("Le fou pour l'identité ; le Martien pour le fonctionnalisme.", "C'est l'inverse : le fou a les fibres humaines, l'identité lui accorde la douleur.") ,
        o("Le Martien pour les deux.", "Le fonctionnalisme accorde sans difficulté la douleur au Martien.") ,
        o("Le fou pour les deux.", "L'identité accorde sans difficulté la douleur au fou.") ,
      ],
    },
    // ───────────── niveau 4
    {
      id: "davidson-schema",
      niveau: 4,
      notions: ["davidson"],
      type: "validite",
      premisses: ["p", "p → q", "q → (r ∨ s)", "¬s", "r → t"],
      conclusion: "t",
      consigne: "Schéma du monisme anomal : $p$, interaction causale ; $q$, il existe une loi stricte qui couvre ce lien ; $r$, cette loi est physique ; $s$, c'est une loi du mental ou psychophysique ; $t$, l'événement mental est physique. Valide ou non ?",
      explication: "Valide : de $p$ et $p → q$ vient $q$ ; avec $q → (r ∨ s)$ et $¬s$ vient $r$ ; avec $r → t$ vient $t$. Sacrifier l'une des prémisses (interaction, nomologie, anomalisme) est la façon d'échapper à la conclusion.",
    },
    {
      id: "formaliser-exclusion",
      niveau: 4,
      notions: ["exclusion"],
      type: "formaliser",
      phrase: "Si le mental cause l'action, alors ou bien il est réductible au physique, ou bien l'action est surdéterminée.",
      dictionnaire: { p: "le mental cause l'action", q: "le mental est réductible au physique", r: "l'action est surdéterminée" },
      attendue: "p → (q ∨ r)",
      explication: "C'est la première prémisse de l'argument de Kim, qui condense la clôture causale et l'exclusion.",
    },
    {
      id: "kim-schema",
      niveau: 4,
      notions: ["exclusion"],
      type: "validite",
      premisses: ["p → (q ∨ r)", "¬r", "¬q"],
      conclusion: "¬p",
      consigne: "Argument d'exclusion : $p$, $M$ cause $E$ ; $q$, $M$ est réductible à $P$ ; $r$, $E$ est surdéterminé. Valide ou non ?",
      explication: "Valide : $¬q$ et $¬r$ donnent $¬(q ∨ r)$ ; avec $p → (q ∨ r)$, on conclut $¬p$ (modus tollens). Ce que le physicalisme non réductif conteste, ce sont les prémisses, pas la forme.",
    },
    {
      id: "survenance-externalisme",
      niveau: 4,
      notions: ["survenance"],
      type: "vraifaux",
      affirmation: "Si le contenu mental dépend de l'environnement (Terre Jumelle), le mental ne survient pas sur l'état interne du cerveau seul, mais peut survenir sur l'état physique global.",
      juste: true,
      pourquoi: "Deux individus identiques de l'intérieur peuvent différer par le contenu de leurs croyances si leurs milieux diffèrent. La survenance reste possible si la base comprend l'environnement (survenance globale).",
    },
    {
      id: "critere-mental",
      niveau: 4,
      notions: ["davidson"],
      type: "qcm",
      question: "Pourquoi le critère « est mental tout événement décrit par une expression contenant un terme mental non éliminable » est-il trivial ?",
      options: [
        o("Parce qu'une description définie complexe peut contenir un terme mental (« la découverte que… ») pour désigner un événement purement physique.", "Cela rend mental n'importe quel événement physique ; le critère doit viser des prédicats, non des descriptions.", true),
        o("Parce qu'aucun événement n'est mental.", "Ce serait l'éliminativisme ; le critère ne le dit pas.") ,
        o("Parce que les sensations n'ont pas de contenu.", "C'est un autre problème (l'application aux qualia).") ,
        o("Parce que la physique est complète.", "C'est la clôture causale, sans lien avec la trivialité du critère.") ,
      ],
    },
    {
      id: "programmatique",
      niveau: 4,
      notions: ["exclusion"],
      type: "qcm",
      question: "Qu'est-ce qu'une explication programmatique (Jackson et Pettit) ?",
      options: [
        o("Une explication qui cite une propriété de niveau supérieur dont l'existence garantit qu'une propriété du niveau inférieur produira l'effet.", "La propriété mentale est causalement pertinente sans être le producteur de l'effet.", true),
        o("Une explication qui cite la propriété physique qui produit l'effet.", "C'est l'explication par processus.") ,
        o("Une explication qui nie la causalité.", "Elle la conserve : c'est la pertinence qui est en cause.") ,
        o("Une explication par un programme informatique.", "Le mot « programme » est métaphorique ici.") ,
      ],
    },
    {
      id: "raisons-melden",
      niveau: 4,
      notions: ["raisons"],
      type: "qcm",
      question: "Comment Davidson répond-il à l'argument de la connexion logique (Melden) ?",
      options: [
        o("La connexion logique unit des descriptions, non les événements, qui restent logiquement indépendants.", "« La cause de l'explosion » est logiquement liée à « l'explosion » sans que l'événement-cause et l'événement-effet le soient.", true),
        o("La connexion logique n'existe pas.", "Il ne la nie pas : il en déplace le siège.") ,
        o("Les raisons sont des effets, non des causes.", "Ce n'est pas sa thèse.") ,
        o("L'action n'a pas de cause.", "C'est le contraire de sa position.") ,
      ],
    },
    {
      id: "fonctionnalisme-dilemme",
      niveau: 4,
      notions: ["fonctionnalisme", "reduction"],
      type: "qcm",
      question: "Quel dilemme interne le fonctionnalisme rencontre-t-il ?",
      options: [
        o("Il est réductionniste (le mental est réalisé physiquement) et autonomiste (le niveau fonctionnel a ses lois) ; réduire fait perdre l'autonomie.", "Réduire complètement, c'est perdre l'autonomie ; préserver l'autonomie, c'est renoncer à la réduction complète.", true),
        o("Il est à la fois moniste et dualiste de substances.", "Le fonctionnalisme ne soutient pas un dualisme de substances.") ,
        o("Il est à la fois béhavioriste et éliminativiste.", "Ces deux thèses ne le définissent pas.") ,
        o("Il est vrai et faux.", "Ce n'est pas un dilemme, c'est une absurdité.") ,
      ],
    },
    // ───────────── niveau 5
    {
      id: "eliminativisme-schema",
      niveau: 5,
      notions: ["eliminativisme"],
      type: "qcm",
      question: "Dans l'argument de Churchland, quelle est la prémisse la plus contestée par les adversaires de l'éliminativisme ?",
      options: [
        o("La psychologie populaire est une théorie empirique, au même titre que la physique aristotélicienne.", "Beaucoup (Wittgenstein, Ryle, Dennett) en font une pratique normative d'interprétation ; si elle n'est pas une théorie, l'argument tombe.", true),
        o("Le cerveau existe.", "Personne ne le conteste.") ,
        o("Les neurosciences existent.", "Personne ne le conteste non plus.") ,
        o("L'élimination est toujours impossible.", "Ce n'est pas une prémisse de l'argument.") ,
      ],
    },
    {
      id: "hempel",
      niveau: 5,
      notions: ["naturalisation", "physicalisme"],
      type: "qcm",
      question: "Que dit le dilemme de Hempel contre le physicalisme ?",
      options: [
        o("Si « physique » désigne la physique actuelle, la thèse est probablement fausse ; si c'est la physique idéale, elle est vide faute de contenu connu.", "C'est un dilemme sur le sens du mot « physique » : faux d'un côté, vide de l'autre.", true),
        o("Le physicalisme est contradictoire.", "Le dilemme n'établit pas de contradiction.") ,
        o("Le physicalisme ne peut pas être enseigné.", "Aucun rapport.") ,
        o("Les neurones ne sont pas physiques.", "Le dilemme ne porte pas sur les neurones.") ,
      ],
    },
    {
      id: "lewis-relativise",
      niveau: 5,
      notions: ["objections"],
      type: "qcm",
      question: "Quelle solution Lewis propose-t-il pour le fou et le Martien ?",
      options: [
        o("Définir « douleur » par le rôle qu'occupe l'état dans la population de l'espèce concernée.", "L'état du fou est une douleur parce qu'il occupe le rôle chez les humains ; celui du Martien, parce qu'il l'occupe chez les Martiens.", true),
        o("Nier que le fou et le Martien soient possibles.", "Lewis les admet tous deux.") ,
        o("Renoncer à toute définition de la douleur.", "Il maintient la définition fonctionnelle, mais la relativise.") ,
        o("Dire que tous deux ont exactement les mêmes états neuronaux.", "Ils diffèrent justement par leur réalisation.") ,
      ],
    },
    {
      id: "exclusion-sortie",
      niveau: 5,
      notions: ["exclusion", "reduction"],
      type: "qcm",
      question: "Pour échapper à la conclusion de l'argument d'exclusion, laquelle de ces options n'est PAS ouverte au physicalisme non réductif sans coût ?",
      options: [
        o("Admettre une surdétermination systématique de chaque action par deux causes suffisantes.", "Elle paraît ad hoc : deux causes suffisantes, indépendantes, pour chaque événement, seraient une coïncidence universelle.", true),
        o("Soutenir que la causalité est une relation entre événements, non entre propriétés.", "C'est la réponse de Davidson, qui a ses limites mais est ouverte.") ,
        o("Recourir aux explications programmatiques.", "C'est la réponse de Jackson et Pettit, discutée mais ouverte.") ,
        o("Défendre une réduction fonctionnelle.", "C'est le choix de Kim lui-même pour les propriétés cognitives.") ,
      ],
    },
  ],
};
