import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const leibniz: Chapitre = {
  id: "leibniz",
  titre: "Leibniz : perception, conscience et petites perceptions",
  resume:
    "La philosophie de l'esprit de Leibniz : l'argument du moulin et le principe de dépendance explicative, la perception comme expression d'une multitude dans l'unité, les trois genres de monades, la distinction entre perception et aperception, les petites perceptions et le principe de continuité, la sensation comme perception distinguée, les idées innées comme dispositions, et les difficultés que l'ensemble laisse ouvertes.",
  notions: [
    { id: "situation", nom: "Un esprit traditionnel, radical et novateur : monade, innéisme, panpsychisme et idéalisme" },
    { id: "moulin", nom: "L'argument du moulin : forme, prémisse cachée, deux contresens, valeur illustrative" },
    { id: "dependance", nom: "Principe de dépendance explicative ; objection de Locke (matière pensante) et réponse par le miracle" },
    { id: "expression", nom: "Perception et expression : multitude dans l'unité, isomorphisme, miroir, appétition" },
    { id: "genres", nom: "Entéléchies, âmes, esprits : capacités, corps organique, préformation et création" },
    { id: "aperception", nom: "Perception et aperception ; thèses cartésiennes (A) et (B), position de Locke et de Leibniz" },
    { id: "reflexion", nom: "Conscience comme perception d'ordre supérieur : régression, mémoire, animaux, conscience de soi" },
    { id: "petites", nom: "Petites perceptions : inférence, continuité, bruit de la mer, accoutumance, motifs insensibles" },
    { id: "sensation", nom: "Sensation : perception distinguée, multitude et nouveauté, confusion constitutive, roue dentée" },
    { id: "ressemblance", nom: "Ressemblance expressive contre arbitraire (Malebranche) ; inconscience de l'introspection ; reproche de Kant" },
    { id: "innees", nom: "Idées innées comme dispositions ; analogie corpusculaire ; marbre veiné contre feuille blanche" },
    { id: "difficultes", nom: "Difficultés : multiplicité et simplicité, deux règnes de causalité, limites de l'étude" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "introduction",
      titre: "Introduction : un esprit traditionnel et radical",
      blocs: [
        {
          b: "p",
          t: "Gottfried Wilhelm Leibniz (1646-1716) n'a écrit aucun traité de « philosophie de l'esprit » : ses thèses sur la perception, la conscience et l'âme sont dispersées dans des lettres, des opuscules et quelques grands textes, et elles découlent de sa métaphysique des substances simples. Pourtant, peu d'auteurs ont autant marqué le domaine. C'est lui qui, au début du XVIIIe siècle, rend pensable l'idée d'un mental **non conscient**, deux siècles avant la psychanalyse, et qui propose l'une des expériences de pensée les plus citées contre le matérialisme : le moulin.",
        },
        {
          b: "p",
          t: "Sa philosophie de l'esprit est à la fois **traditionnelle**, **radicale** et **novatrice**. Les trois adjectifs désignent des plans différents, et les confondre fausse la lecture.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Traditionnelle", t: "L'âme est une substance, immatérielle, immortelle, distincte du corps, qui contient des idées et des principes innés. Ces thèses sont partagées par les scolastiques et les cartésiens ; l'innéité, elle, remonte à la tradition platonicienne et augustinienne." },
            { titre: "Radicale", t: "Avec la théorie des **monades** (élaborée vers 1700), les réalités fondamentales ne sont plus des atomes de matière mais des substances de nature spirituelle : les corps ne subsistent que par des unités immatérielles. C'est un renversement du matérialisme." },
            { titre: "Novatrice", t: "Leibniz conteste le primat cartésien de la conscience : la notion de base n'est plus la pensée consciente mais la **représentation**, que Leibniz appelle **expression**. La conscience devient un cas particulier de représentation, et le champ du mental s'étend à des représentations inconscientes." },
          ],
        },
        {
          b: "def",
          titre: "monade",
          t: [
            "Une **monade** (du grec *monas*, unité) est, chez Leibniz, une **substance simple** : sans parties, sans étendue, sans figure, donc indivisible et naturellement impérissable (*Monadologie*, §1-3). Les monades sont les véritables unités dont les composés (les corps, les agrégats) sont faits.",
            "Chaque monade est le siège d'états internes qui changent selon une loi propre : des **perceptions**, qui représentent le reste de l'univers, et des **appétitions**, tendances qui font passer d'une perception à l'autre. Voir « Perception et expression » plus bas.",
          ],
        },
        {
          b: "piege",
          titre: "L'innéisme n'est pas une invention de Leibniz",
          t: "Dire que l'esprit possède des idées ou des principes dès l'origine, ce n'est ni une nouveauté du XVIIe siècle ni une exclusivité leibnizienne : on le trouve chez Platon (la réminiscence), chez Augustin et chez Descartes. Ce qui est propre à Leibniz, c'est la manière dont il le comprend : comme une **disposition** fondée dans la structure de l'esprit (voir « Sensation et idées innées »).",
        },
        {
          b: "p",
          t: "La thèse radicale mérite un mot de prudence. Leibniz affirme que les briques de la réalité ont des propriétés mentales, ce qui conduit à lire chez lui une forme de **panpsychisme** (partout, quelque chose comme une perception) et, selon les interprètes, un **idéalisme** : le statut exact des corps (réels mais dérivés ? simples phénomènes bien fondés ?) reste débattu, et des commentateurs comme Hartz ou Garber ne le tranchent pas de la même façon. Ce chapitre n'a pas besoin de trancher : il suit la théorie de la perception, quelle que soit la lecture retenue des corps.",
        },
        {
          b: "rem",
          titre: "Pourquoi Leibniz importe à la théologie islamique",
          t: "Trois thèmes de Leibniz rencontrent des débats de la tradition islamique : l'argument de l'immatérialité de l'âme par son unité (voir le dualisme de Rāzī et l'homme volant d'Avicenne dans « Âme et volonté dans la tradition islamique »), la dépendance des propriétés d'une chose à sa nature (que les ashʿarites réfutent en ramenant l'enchaînement des événements à l'habitude voulue par Dieu), et le statut de la puissance divine face à ce qui n'est pas contradictoire (objection de Locke). Les sections suivantes les reprennent à l'endroit voulu, sans caricaturer aucune position.",
        },
        { b: "h", t: "Textes et abréviations" },
        {
          b: "p",
          t: "Leibniz a peu publié de son vivant la plupart de ces textes. Pour te repérer, voici les œuvres citées dans le chapitre, avec les abréviations usuelles chez les commentateurs.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Discours de métaphysique (DM, 1686)", t: "Exposé de sa métaphysique des substances individuelles. Le §9 : chaque substance est comme un monde entier, un miroir de Dieu ou de l'univers." },
            { titre: "Système nouveau (1695)", t: "Première présentation publique de l'harmonie préétablie (voir « Âme, corps et dualisme »)." },
            { titre: "Théodicée (Théod., 1710)", t: "Ouvrage consacré au mal, à la liberté et à la justice divine ; il traite aussi de la création des âmes (§90-91) et du rapport entre nature et miracle." },
            { titre: "Nouveaux essais sur l'entendement humain (NE)", t: "Rédigés vers 1703-1705 en dialogue avec l'*Essai sur l'entendement humain* de Locke (1689), publiés seulement en 1765. Source principale sur les petites perceptions et l'innéité." },
            { titre: "Principes de la nature et de la grâce (PNG, 1714) et Monadologie (M, 1714)", t: "Deux synthèses rédigées en 1714, citées par paragraphes : le moulin (M §17), la perception (M §14), l'aperception (PNG §4)." },
            { titre: "Éditions", t: "GP : *Die philosophischen Schriften*, édition de C. I. Gerhardt (7 volumes, 1875-1890). A : édition de l'Académie (Berlin), citée par série, tome et page (par exemple A VI, 4B)." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que le chapitre laisse de côté",
          t: [
            "Quatre sujets proches ne sont pas traités ici, ou seulement par renvoi. Les **appétits insensibles** et l'inquiétude ne sont abordés que comme conséquence des petites perceptions. La **causalité mentale** et les causes finales sont effleurées dans les difficultés finales. L'**identité personnelle**, où la mémoire joue un rôle sans constituer l'identité, relève du chapitre « Inconscient, soi, affects et identité personnelle ». L'**union de l'âme et du corps**, liée à l'harmonie préétablie, est exposée au chapitre « Âme, corps et dualisme ».",
            "Enfin, la **logique** de Leibniz (caractéristique universelle, calcul) est traitée dans la logique « Syllogistique », chapitre « Port-Royal, Leibniz et Boole ».",
          ],
        },
        {
          b: "rem",
          titre: "Lecture de référence",
          t: "Ce chapitre suit de près J.-P. Anfray, « Philosophie de l'esprit », dans Leduc, Laerke et Rabouin (dir.), *Leibniz. Lectures et commentaires* (Vrin, 2017, p. 79-103) : une synthèse commentée de la théorie leibnizienne de la perception, de la conscience et des petites perceptions.",
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "moulin",
      titre: "L'argument du moulin",
      blocs: [
        {
          b: "histoire",
          titre: "Un passage célèbre",
          t: "L'image figure dans la *Monadologie* (rédigée en 1714), §17, et reprend des formulations que Leibniz donne dans plusieurs textes à partir des années 1700. Elle est devenue, dans les débats contemporains, le prototype des arguments d'« explication manquante » : comparer avec ceux de Nagel et de Jackson exposés dans « Conscience, qualia et phénoménologie ».",
        },
        {
          b: "p",
          t: "Voici l'expérience de pensée. Imagine une machine dont la structure ferait penser, sentir, percevoir. Agrandis-la en conservant les proportions, au point de pouvoir y entrer comme dans un moulin. À l'intérieur, tu ne trouverais que des pièces qui se poussent les unes les autres, et jamais de quoi expliquer une perception. Conclusion de Leibniz : il faut chercher la perception dans la **substance simple**, non dans le composé.",
        },
        {
          b: "def",
          titre: "argument du moulin",
          t: "Argument de Leibniz (*Monadologie*, §17) selon lequel la perception ne s'explique pas par des raisons mécaniques (figures et mouvements de parties), de sorte que la matière, entendue mécaniquement, ne peut pas être ce qui perçoit : la perception appartient à une substance simple, la monade.",
        },
        { b: "h", t: "La forme logique" },
        {
          b: "p",
          t: "On peut reconstruire l'argument **sans l'image du moulin**. Une prémisse n'est que sous-entendue dans le texte : c'est elle qui rend l'argument valide, et c'est elle que ses adversaires contesteront.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "(P1) La perception ne s'explique pas mécaniquement.",
            "(P2, implicite) Toute propriété d'une chose s'explique par la nature de cette chose ; si la matière percevait, la perception s'expliquerait donc par sa nature, qui est mécanique.",
            "(C) La matière, définie mécaniquement, n'a pas la capacité de percevoir.",
            "(Corollaire) La perception appartient à une substance simple (une monade).",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "p : la matière a la capacité de percevoir ; q : la perception s'explique par la nature mécanique de la matière. La forme est celle du *modus tollens* ; l'objection portera sur la prémisse p → q.",
        },
        { b: "h", t: "La prémisse cachée : le principe de dépendance explicative" },
        {
          b: "def",
          titre: "principe de dépendance explicative",
          t: [
            "Principe selon lequel toutes les propriétés ou modifications d'une chose doivent pouvoir se dériver de sa nature ou de son essence (ce que Descartes appelle l'**attribut principal**).",
            "Corollaire théologique : dans l'ordre naturel, Dieu ne donne aux substances que des qualités qui leur sont naturelles, à moins d'un **miracle**. Leibniz l'énonce notamment dans la préface des *Nouveaux essais* et dans la *Théodicée* (§87 et §395).",
          ],
        },
        {
          b: "p",
          t: "Ce principe est aussi ce qui sépare Leibniz de ceux qui tolèrent l'idée d'une matière qui penserait. Écoute les deux voix.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Locke (*Essai*, IV, iii, §6)", t: "Nous ne concevons pas comment la matière penserait, mais l'hypothèse n'est pas contradictoire : il n'est pas exclu que Dieu ait surajouté la pensée à certains assemblages de matière. L'inexplicable n'est pas l'impossible." },
            { titre: "Leibniz", t: "Une pensée qui ne se dérive pas de la nature de la matière exigerait un **miracle** : une intervention contraire à l'ordre naturel. Or la distribution des qualités n'est pas arbitraire chez Dieu ; elle suit la sagesse et l'ordre. Prétendre que la matière pense par pure volonté divine, c'est faire de la nature un lieu de miracles permanents." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "La position de Locke a une cousine dans le kalām : pour les ashʿarites, tout ce qui n'est pas contradictoire (mumkin) relève de la puissance divine, et il n'existe pas de nécessité naturelle qui lierait une chose à ses effets ; l'enchaînement observé est une habitude (ʿāda) que Dieu fait régner. Le principe de dépendance explicative de Leibniz est l'inverse : il suppose des natures dont découlent les propriétés. Leibniz reprochait justement à l'occasionnalisme (Malebranche) de multiplier les miracles ; il ne vise pas les ashʿarites nommément, mais l'enjeu est identique. Retiens que la querelle ne porte pas sur la toute-puissance, que Leibniz affirme aussi, mais sur la question de savoir si une explication par des natures est requise.",
        },
        { b: "h", t: "Deux contresens à éviter" },
        {
          b: "piege",
          titre: "Inexplicable n'est pas inobservable",
          t: "L'argument ne dit pas qu'on ne *verrait* pas de perception en visitant le moulin (on ne voit pas non plus la liquidité en regardant une molécule d'eau). Il porte sur ce qui peut être **expliqué par des raisons mécaniques**, non sur ce qu'on observe. Lire le moulin comme un échec de l'observation, c'est confondre une thèse d'explication avec une thèse sur l'expérience.",
        },
        {
          b: "piege",
          titre: "Ce n'est pas un paralogisme de composition",
          t: "On objecte parfois : « Un tout peut avoir des propriétés que ses parties n'ont pas ; l'eau est liquide, pas la molécule isolée. » Leibniz ne le nie pas. La liquidité s'explique par le comportement d'un ensemble de molécules. Ce qu'il soutient est plus fort : **aucune organisation mécanique de parties** ne rend raison de la perception. L'argument ne repose pas sur « le tout n'a rien de plus que ses parties », ce qui serait une erreur de composition (ou de division) ; il repose sur l'impossibilité d'expliquer la perception par figures et mouvements, quel que soit l'agencement.",
        },
        { b: "h", t: "Le rôle de l'image" },
        {
          b: "p",
          t: "Le moulin n'est pas indispensable à l'argument. Son rôle est **heuristique** : le vrai cerveau est une machine subtile de fluides, difficile à se représenter ; un modèle rigide, agrandi, rend imaginable une explication strictement mécaniste. Sa valeur est donc **illustrative** : il aide à voir ce que la prémisse P1 affirme, il ne la prouve pas.",
        },
        { b: "h", t: "Une seconde ligne d'argument : l'activité" },
        {
          b: "p",
          t: "Leibniz avance aussi, ailleurs, que du seul mécanisme (la matière nue et ses modifications) on ne tire ni la perception ni le principe de l'action et du mouvement : il faut quelque chose de plus que la matière. La pensée, en effet, comporte une activité interne (le principe de la perception) en même temps qu'une activité externe (le principe du mouvement). Cette ligne ne repose pas sur la forme du moulin ; elle en est le complément.",
        },
        {
          b: "retenir",
          t: [
            "L'argument du moulin est une thèse d'**explication** : la perception ne se dérive pas de figures et de mouvements.",
            "Sa prémisse cachée est le **principe de dépendance explicative** ; Locke la conteste en invoquant la puissance divine, Leibniz répond par le miracle.",
            "Il ne confond ni inexplicable et inobservable, ni parties et tout : il ne commet pas de paralogisme de composition.",
            "L'image du moulin est **illustrative**, non démonstrative.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "expression",
      titre: "Perception et expression",
      blocs: [
        {
          b: "p",
          t: "Si la perception ne vient pas de la matière, qu'est-elle ? Leibniz la définit comme une forme particulière d'un rapport plus général, l'**expression**. Cette notion, empruntée à la géométrie et à la logique, est le fil conducteur de toute sa théorie de l'esprit.",
        },
        {
          b: "def",
          titre: "perception",
          t: [
            "**État passager qui enveloppe et représente une multitude dans l'unité**, c'est-à-dire dans la substance simple (*Monadologie*, §14). Dans la lettre à Arnauld, Leibniz précise : c'est la forme d'expression où ce qui est divisible et matériel est exprimé dans un être indivisible.",
            "À distinguer de l'**aperception**, qui est la conscience (voir plus bas).",
          ],
        },
        {
          b: "def",
          titre: "expression",
          t: [
            "Une chose en **exprime** une autre quand il existe un **rapport constant et réglé** entre ce qui se dit de l'une et de l'autre : une loi de relations fait correspondre les éléments de la première à ceux de la seconde (définition de 1677, *Quid sit idea*, A VI, 4B, 1370, reprise dans la lettre à Arnauld).",
            "Exemples de Leibniz : la projection en perspective d'une figure exprime la figure projetée ; un cercle est exprimé par une ellipse, voire par une hyperbole, chaque point de la courbe étant associé, selon une même loi, à un point du cercle.",
          ],
        },
        {
          b: "rem",
          titre: "Expression et isomorphisme",
          t: "Une expression est une **fonction** qui fait passer d'une chose à l'autre en conservant certaines structures de l'exprimé. L'isomorphisme (qui conserve toutes les relations) est une expression ; mais toute expression n'est pas un isomorphisme. La projection de Mercator (1569) conserve les angles et déforme les distances et les aires, surtout près des pôles : c'est une expression non isomorphe. Les notions de fonction et de structure relèvent de la sémantique de la logique du premier ordre.",
        },
        { b: "h", t: "Toute expression n'est pas une perception" },
        {
          b: "p",
          t: "Un miroir exprime ce qui s'y reflète, un portrait exprime son modèle, l'image rétinienne exprime la scène. Aucun ne perçoit. Pourquoi ? Parce que ces expressions sont **étendues et divisibles** : elles se réalisent dans une multitude de parties extérieures les unes aux autres. La perception exprime la multitude dans une **unité indivisible**. C'est le critère leibnizien du mental.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Miroir, portrait, image rétinienne", t: "Expriment sans percevoir : la multitude y est répartie entre des parties séparées." },
            { titre: "Une monade", t: "Perçoit : la multitude de ce qui est exprimé est enveloppée dans une substance indivisible." },
            { titre: "Une machine à parties multiples", t: "Ne peut penser, par une impossibilité non seulement physique mais **conceptuelle et métaphysique** : une organisation de parties n'a pas l'unité requise." },
          ],
        },
        { b: "h", t: "Comment Leibniz justifie l'exigence d'unité" },
        {
          b: "p",
          t: "Leibniz ne justifie pas cette exigence *a priori* : il s'appuie sur l'**expérience**. La moindre pensée consciente enveloppe une variété dans son objet (voir une feuille, c'est percevoir ensemble une couleur, une figure, une texture : *Monadologie*, §16). Il corrige ainsi l'étroitesse du **cogito** cartésien : la première vérité de fait n'est pas seulement « je pense », mais « je pense » avec la variété de mes pensées. Il le dit déjà dans les années 1670 (lettre à Foucher).",
        },
        {
          b: "piege",
          titre: "Unité de la conscience ou unité du sujet ?",
          t: "Margaret Wilson lit l'unité requise comme **unité de la conscience**. Anfray écarte cette lecture : l'unité caractérise **toutes** les perceptions (PNG, §4), y compris les inconscientes ; elle est fondée dans l'indivisibilité de la monade, non dans la conscience. Il s'ensuit que le moulin ne **prouve** pas l'unité : il l'illustre.",
        },
        { b: "h", t: "Miroirs vivants de l'univers" },
        {
          b: "p",
          t: "Chaque monade exprime tout l'univers **de son point de vue** : c'est la métaphore du **miroir** (DM, §9 ; *Monadologie*, §56). Les monades sont des miroirs de l'univers ; les esprits, en plus, sont des « images de la Divinité » (§83), capables de connaître le système des lois de la nature. Cette expression universelle est possible parce que tout est lié dans l'univers (chaque état d'une monade enveloppe, plus ou moins confusément, tous les autres).",
        },
        {
          b: "rem",
          titre: "Perception et appétition",
          t: "À la perception s'ajoute l'**appétition** : la tendance interne qui fait passer d'une perception à une autre (*Monadologie*, §15). Toute monade a donc perception et appétition ; on ne peut pas en trouver une qui n'ait que l'une des deux. Les appétits insensibles ne sont évoqués dans ce chapitre que par leur lien avec les petites perceptions (inquiétude).",
        },
        { b: "h", t: "Trois espèces d'expression cognitive" },
        {
          b: "p",
          t: "L'expression est un **genre** dont la connaissance est une espèce. Leibniz distingue trois types d'expression cognitive, non exclusifs (lettre à Arnauld, 9 octobre 1687) : la **perception naturelle** (dont toute monade est capable), le **sentiment animal** et la **connaissance intellectuelle**. Ces trois niveaux préparent la distinction entre les genres de monades.",
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "genres",
      titre: "Les genres de monades",
      blocs: [
        {
          b: "p",
          t: "Si toute monade perçoit, il y a partout, en un sens, des âmes. Mais toutes ne perçoivent pas de la même manière. Leibniz distingue trois genres, qu'il ne faut pas lire comme trois degrés de netteté d'une même faculté.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Entéléchies (monades « toutes nues »)", t: "Substances simples qui n'ont que la perception et l'appétition (*Monadologie*, §18, §24). Ce sont les âmes **au sens large** : elles perçoivent, sans sentiment ni mémoire distincte." },
            { titre: "2. Âmes (au sens strict)", t: "Monades dotées de **sentiment** : elles supposent perception, **attention** et **mémoire** (GP VII, 530). Unies à un corps organique, elles forment un **animal**. Vie sensitive des bêtes." },
            { titre: "3. Esprits", t: "Âmes capables de **réflexion sur soi**, de **raisonnement** et de **connaissance des vérités nécessaires** (*Monadologie*, §29 ; PNG, §5). Les humains n'en sont qu'une espèce : il existe toute une gradation d'esprits plus parfaits. Miroirs vivants de l'univers et images de la Divinité (§83)." },
          ],
        },
        {
          b: "p",
          t: "Pour présenter ces genres, une **échelle** convient mieux qu'un tableau : chaque niveau contient les capacités du précédent et en ajoute une.",
        },
        {
          b: "retenir",
          titre: "L'échelle des capacités",
          t: [
            "**Perception nue** : toute monade (entéléchie).",
            "**+ sentiment** (attention, mémoire) : les âmes, donc les animaux.",
            "**+ réflexion, raison, vérités nécessaires, Moi** : les esprits.",
          ],
        },
        { b: "h", t: "Un type se définit par une capacité, non par un état" },
        {
          b: "p",
          t: "On appartient à un type par **capacité** (avoir parfois des perceptions distinguées), non par exercice permanent. Un esprit profondément endormi ou évanoui n'exerce plus la réflexion ; cet état le ramène, le temps de l'évanouissement, à une condition proche de celle d'une monade simple (*Monadologie*, §20-21), sans qu'il cesse d'être un esprit. La différence entre âme et esprit est donc de **nature** (faculté de réflexion et de raisonnement, concept de nécessité), non de **degré** de netteté des sensations.",
        },
        { b: "h", t: "Monade et corps organique" },
        {
          b: "def",
          titre: "corps organique, machine de la nature",
          t: [
            "Les monades ne sont jamais séparées : chacune est jointe à d'autres monades qui forment son **corps organique**, appelé « machine de la nature » (lettre à Arnauld, 9 octobre 1687). Une monade nue plus son corps organique constitue un **vivant**, analogue à un animal.",
            "Leibniz y voit une confirmation par l'anatomie microscopique : les organes recèlent à l'infini d'autres vivants, à tous les niveaux de petitesse.",
          ],
        },
        {
          b: "p",
          t: "L'accord entre la monade et son corps n'est pas une action de l'un sur l'autre : c'est l'harmonie préétablie, exposée dans le chapitre « Âme, corps et dualisme ».",
        },
        { b: "h", t: "Préformation et création" },
        {
          b: "p",
          t: "La différence entre genres touche aussi leur origine (*Théodicée*, §90-91). Un vivant simple peut devenir animal par génération, dans la ligne de la **préformation** : l'animal était déjà présent, en petit, dans la semence. Un **esprit**, en revanche, n'existe que par un acte de **création divine particulière**, que Leibniz appelle ici « transcréation » (l'âme sensitive est élevée au rang d'esprit au moment de la conception).",
        },
        {
          b: "rem",
          titre: "Image de Dieu, transcendance et ressemblance",
          t: "L'expression « images de la Divinité » signifie, chez Leibniz, une **analogie de capacités** (connaître les vérités nécessaires, raisonner, se connaître soi-même) et non une similitude d'essence. La théologie islamique, attachée à la transcendance (tanzīh) de Dieu, n'emploie pas la formule telle quelle ; l'écart est néanmoins moins grand qu'il paraît, puisque Leibniz maintient que Dieu surpasse infiniment tout esprit créé. Quant à la création de l'âme humaine par un acte divin distinct de la génération, elle est partagée par de nombreux penseurs musulmans (voir « Âme et volonté dans la tradition islamique »).",
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "aperception",
      titre: "Perception et aperception",
      blocs: [
        {
          b: "def",
          titre: "perception et aperception",
          t: [
            "**Perception** : l'état intérieur de la monade qui représente les choses externes (PNG, §4).",
            "**Aperception** : la **conscience**, c'est-à-dire la **connaissance réflexive** de cet état intérieur. Elle n'est pas donnée à toutes les âmes, ni toujours à la même âme.",
            "La distinction sépare les perceptions **conscientes** (aperçues) des perceptions **inconscientes** (inaperçues).",
          ],
        },
        {
          b: "p",
          t: "Leibniz y voit la faute des cartésiens : faute de distinguer les deux, ils ont compté pour rien les perceptions dont on ne s'aperçoit pas, comme le peuple compte pour rien les corps insensibles. Cette erreur a trois conséquences : on nie l'âme des bêtes, on fait des seuls esprits des monades, et l'on risque de confondre l'absence de perception consciente avec la destruction de l'âme. Cette dernière confusion menace l'**immortalité** : si une âme sans conscience n'est plus rien, la mort, le sommeil profond ou l'évanouissement pourraient la détruire.",
        },
        { b: "h", t: "Les deux thèses cartésiennes" },
        {
          b: "def",
          titre: "thèses (A) et (B)",
          t: [
            "**(A) Toute pensée est consciente.** Elle découle de la définition cartésienne de la *cogitatio* (*Secondes réponses*, définition I : ce dont nous sommes immédiatement conscients) et du fait que la pensée est l'attribut principal de la chose pensante (*Principes*, I, 63).",
            "**(B) L'âme pense toujours.** Corollaire retenu par Leibniz : puisque la pensée est l'essence de l'âme, rien ne peut exister sans son essence.",
          ],
        },
        {
          b: "p",
          t: "Descartes répond aux paradoxes du sommeil en distinguant la conscience de la **mémoire** de la pensée (lettre à Gibieuf, 19 janvier 1642) et la conscience **immédiate** de la conscience **réflexive** (lettre à Arnauld, 29 juillet 1648) : on peut penser sans se souvenir d'avoir pensé.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Descartes : (A) et (B)", t: "Toute pensée est consciente, et l'âme pense toujours." },
            { titre: "Locke : (A) mais non-(B)", t: "Il accepte (A), donc nie (B) : l'âme ne pense pas toujours (*Essai*, II, i, §9-11), puisque l'on ne s'aperçoit pas de penser dans le sommeil profond." },
            { titre: "Leibniz : (B) mais non-(A)", t: "Il prend le contrepied de Locke : l'âme pense toujours, mais toute pensée n'est pas consciente." },
          ],
        },
        {
          b: "p",
          t: "Il y a quatre combinaisons logiquement possibles de (A) et (B). Trois sont occupées par les auteurs ci-dessus ; la quatrième (ni (A) ni (B)) n'est pas défendue par eux.",
        },
        {
          b: "p",
          t: "L'argument de Leibniz, en prémisses numérotées :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Chaque substance agit toujours.",
            "La perception est l'action propre de l'âme.",
            "(C1) L'âme perçoit donc toujours.",
            "Nous n'avons pas toujours conscience de nos pensées (sommeil profond, évanouissement).",
            "(C2) Donc toute perception n'est pas consciente.",
          ],
        },
        { b: "h", t: "Un argument contre (A) : la régression à l'infini" },
        {
          b: "p",
          t: "Leibniz avance aussi un argument interne contre (A) (*Nouveaux essais*, II, i, §19). Si toute pensée était consciente, penser à une chose supposerait de penser que je pense à cette chose ; cette pensée, étant elle-même consciente, supposerait de penser que je pense que je pense, et ainsi de suite. L'esprit ne pourrait alors jamais passer à une nouvelle pensée : il stagnerait.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si toute pensée est consciente, alors penser à *x* suppose de penser que je pense à *x*.",
            "Ce qui vaut de cette seconde pensée vaut de la troisième, et ainsi sans fin.",
            "L'esprit ne pourrait alors jamais passer à une nouvelle pensée.",
            "(C) Il faut donc qu'une pensée soit laissée passer sans être pensée : toute pensée n'est pas consciente.",
          ],
        },
        {
          b: "rem",
          titre: "La prémisse implicite",
          t: "L'argument suppose que **la conscience d'une perception est une perception d'ordre supérieur qui l'a pour objet** : penser à quelque chose et considérer qu'on y pense sont deux pensées distinctes. Si, avec Descartes, la conscience était l'identité de la pensée et de son propre savoir, la régression ne se déclencherait pas.",
        },
        { b: "h", t: "La conscience comme perception d'ordre supérieur" },
        {
          b: "def",
          titre: "théorie de l'ordre supérieur (higher-order)",
          t: [
            "Conception selon laquelle un état mental est conscient quand il est l'objet d'un autre état mental, d'ordre supérieur (pensée ou perception interne). Voir le chapitre « Conscience, qualia et phénoménologie » pour les versions contemporaines (Rosenthal, Armstrong, Lycan).",
            "Héritage aristotélicien : la réflexion est un acte **distinct** de l'acte premier (Thomas d'Aquin, *Somme théologique*, Ia, q. 87, a. 3). Descartes affirme au contraire leur identité (*Septièmes réponses*).",
          ],
        },
        {
          b: "p",
          t: "Plusieurs commentateurs (Kulstad, Gennaro, Simmons) lisent Leibniz comme un théoricien de l'ordre supérieur ; Jorgensen les critique. Retiens une précision indispensable : **toute perception réflexive n'est pas consciente**, sans quoi la régression reviendrait.",
        },
        { b: "h", t: "La mémoire est requise" },
        {
          b: "p",
          t: "L'acte réflexif n'est pas simultané à la perception : il faut que celle-ci soit **mémorisée** (*Nouveaux essais*, II, xxvii, §13). Exemple : tu n'as pas prêté attention au bruit d'une chute d'eau ; on te le fait remarquer ; tu t'en souviens et en prends conscience. La perception a été conservée en mémoire immédiate (ce que l'on appellerait aujourd'hui mémoire de travail), puis la réflexion l'a rendue consciente. Le lien entre esprit et mémoire est ancien chez Leibniz : dès 1671, il écrit que le corps est un « esprit momentané » (*mens momentanea*).",
        },
        { b: "h", t: "Les animaux ont-ils conscience ?" },
        {
          b: "p",
          t: "Les bêtes n'ont pas d'**entendement** (pas de vérités nécessaires), mais elles s'aperçoivent d'impressions remarquables. Exemple des *Nouveaux essais* (II, xxi, §5) : le sanglier s'aperçoit de la personne qui crie, alors qu'il n'avait d'elle qu'une perception nue et confuse.",
        },
        {
          b: "p",
          t: "Cela soulève un problème. Si l'aperception exige réflexion et raison, les animaux seraient dépourvus de sensations conscientes. Des textes appuient les deux lectures (lettre à Arnauld de septembre 1687 ; GP VI, 542) : certains commentateurs (McRae, Pelletier) réservent la conscience aux esprits ; Belaval voit dans l'animal une « mémoire-écho », sans réflexion. Anfray signale l'hésitation de Leibniz plutôt qu'il ne la lève. Pour le débat contemporain sur la conscience animale, voir « Intentionnalité, croyance et contenu mental ».",
        },
        {
          b: "p",
          t: "Pour sortir de l'impasse, Leibniz distingue deux niveaux de ce qu'on appelle aperception.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Aperception simple", t: "Conscience d'un **objet externe** (*Nouveaux essais*, II, xix, §1), sans conscience de soi comme sujet. Elle est le fait des âmes comme des esprits." },
            { titre: "Réflexion propre aux esprits", t: "L'esprit, « être réflexif », aperçoit aussi ses **états internes** (*aperception de ce qui est en nous*, NE I, i, §25) et le **Moi** (PNG, §5 ; *Monadologie*, §30)." },
          ],
        },
        {
          b: "rem",
          titre: "Une ambiguïté du texte",
          t: "Dans *Monadologie*, §14, la conjonction « l'aperception ou la conscience » est probablement un « ou » explicatif plutôt que disjonctif. Leibniz identifie tantôt l'aperception à la conscience, tantôt la présente comme connaissance réflexive, sans position claire dans la hiérarchie des trois genres : d'où les lectures concurrentes ci-dessus.",
        },
        { b: "h", t: "Conscience de soi et rationalité" },
        {
          b: "p",
          t: "Réfléchir sur soi donne les idées de **Moi**, de **substance**, d'**âme**, d'**esprit** et des choses immatérielles (*Nouveaux essais*, I, iii, §18 : la réflexion suffit pour trouver en nous l'idée de substance). Cela rend possibles les **sciences démonstratives**, qu'on oppose aux simples enchaînements empiriques (« consécutions ») que nous partageons avec les animaux. La conscience de soi est ainsi indissociable de la rationalité.",
        },
        {
          b: "retenir",
          t: [
            "Aperception = conscience = connaissance réflexive de la perception ; toutes les monades ont des perceptions, toutes n'ont pas d'aperception.",
            "Cartographie : Descartes (A, B) ; Locke (A, non-B) ; Leibniz (B, non-A).",
            "Contre (A) : l'âme agit toujours donc perçoit toujours, nous ne sommes pas toujours conscients ; et la régression à l'infini.",
            "La réflexion requiert la **mémoire** ; l'aperception simple n'est pas la réflexion propre aux esprits.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "petites-perceptions",
      titre: "Les petites perceptions",
      blocs: [
        {
          b: "def",
          titre: "petites perceptions (perceptions insensibles)",
          t: [
            "Perceptions **inconscientes** (non aperçues) : trop petites, trop nombreuses ou trop unies pour se distinguer les unes des autres. Il y en a une **infinité** dans l'âme à chaque instant.",
            "Leur existence n'est pas **observable** : elle est **inférée**. Leibniz les introduit dans la préface des *Nouveaux essais* comme on postule des corpuscules insensibles en physique.",
          ],
        },
        { b: "h", t: "Premier argument : la continuité" },
        {
          b: "def",
          titre: "principe de continuité",
          t: [
            "**La nature ne fait jamais de sauts** (*Nouveaux essais*, préface). On passe toujours du petit au grand, et inversement, par les **degrés intermédiaires**, dans les parties comme dans les degrés. Un mouvement ne naît pas immédiatement du repos ; il ne s'y réduit que par un mouvement plus petit.",
            "Leibniz le formule d'abord en physique et en géométrie ; il l'applique ensuite à l'esprit.",
          ],
        },
        {
          b: "p",
          t: "Appliqué à l'esprit, il donne l'argument de la continuité :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La nature ne fait pas de sauts.",
            "Passer du sommeil profond ou de l'évanouissement à une perception consciente serait un saut, s'il n'y avait pas de perceptions intermédiaires.",
            "(C) Il existe donc des perceptions inconscientes qui préparent les conscientes.",
          ],
        },
        {
          b: "piege",
          titre: "Petite ne veut pas dire faiblement consciente",
          t: "On pourrait comprendre : une petite perception est une perception consciente très faible. Leibniz n'a pas ce sens en tête. En physique, le repos est un mouvement infiniment lent, sans que le repos soit « un peu de mouvement » au sens ordinaire ; de même, la perception remarquable vient par degrés de perceptions trop petites pour être remarquées. Russell et Rescher ont lu les petites perceptions comme des états de conscience sans conscience de soi ; Anfray n'adopte pas cette lecture. Les discussions de Simmons et de Jorgensen portent précisément sur la force de l'argument.",
        },
        { b: "h", t: "Deuxième argument : le bruit de la mer" },
        {
          b: "ex",
          titre: "Le mugissement de la mer",
          t: "Pour entendre le bruit de la mer, il faut percevoir, sans les distinguer, chacune des vagues. Chaque petit bruit ne se remarquerait pas seul ; mais si aucune vague n'était perçue, l'ensemble ne le serait pas non plus. Une accumulation de riens ne donne pas quelque chose : il faut qu'il y ait quelque chose dans chaque partie.",
        },
        {
          b: "p",
          t: "Au-delà d'un certain nombre de vagues, l'effet franchit un **seuil de conscience** : la série est continue, l'effet paraît discontinu. Le mécanisme est analogue à celui du **sorite** : voir le chapitre « Le vague et les degrés » de la logique « Logique floue ». Le bruit de la mer est une instance perceptive du sorite : un grain ne fait pas un tas, mille en font un ; une vague ne fait pas un bruit perçu, cent mille en font un.",
        },
        {
          b: "piege",
          titre: "Une petite perception isolée n'est pas aperceptible",
          t: "Ne comprends pas : « perception du bruit de l'eau + aperception = perception consciente ». Une petite perception isolée ne se laisse pas apercevoir. Leibniz explique plutôt les **caractéristiques** qui rendent certaines perceptions aperceptibles à partir des petites perceptions qui les composent (voir « Sensation et idées innées »).",
        },
        { b: "h", t: "Les phénomènes qu'elles expliquent" },
        {
          b: "cartes",
          items: [
            { titre: "Accoutumance", t: "Celui qui vit près d'un moulin à eau ne remarque plus le bruit, mais s'en souvient si on l'interroge. Ne confonds pas ce moulin à eau avec le moulin de l'argument du §17 : ce sont deux images sans rapport." },
            { titre: "Réveil", t: "Le passage progressif du sommeil profond à la veille se fait par perceptions de plus en plus distinguées." },
            { titre: "Changement d'attention", t: "L'attention se réoriente vers une perception qui était déjà présente, mais confuse." },
            { titre: "Indifférence apparente", t: "Même quand aucun motif conscient ne semble l'emporter, des motifs insensibles nous déterminent à agir." },
            { titre: "Inquiétude", t: "Expérience consciente de petites inclinations (appétits insensibles) insuffisantes pour faire un motif d'action (NE, II, xxi, §36)." },
          ],
        },
        {
          b: "rem",
          titre: "Échos modernes",
          t: "Des phénomènes de la psychologie contemporaine sont rapprochés de ces analyses : la **vision aveugle** (*blindsight*, étudiée à partir des années 1970 par Weiskrantz), l'effet « cocktail party » (entendre son nom dans une conversation à laquelle on ne prête pas attention) ou le fait de remarquer qu'un réfrigérateur vient de s'arrêter, ce qui suppose qu'on le percevait sans y prêter attention. Pour la psychanalyse, qui fait de l'inconscient un acteur, voir « Inconscient, soi, affects et identité personnelle » : Leibniz en est un lointain précurseur, mais ses petites perceptions ne sont ni refoulées ni chargées d'un sens caché.",
        },
        {
          b: "rem",
          titre: "Ce que Leibniz ne dit pas",
          t: "Leibniz ne soutient pas que l'inconscient est un second sujet. Les petites perceptions sont des états d'une seule et même monade ; ce qui les distingue des perceptions conscientes, c'est leur manque de **distinction**, non leur appartenance à un autre moi.",
        },
        {
          b: "retenir",
          t: [
            "Les petites perceptions sont **inconscientes**, **infinies** en nombre et **inférées**, non observées.",
            "Deux arguments : la **continuité** (pas de saut du sommeil à la veille) et le **bruit de la mer** (effet de seuil, comme le sorite).",
            "Elles expliquent l'accoutumance, le réveil, l'attention, les motifs cachés, l'inquiétude.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "sensation-innees",
      titre: "Sensation et idées innées",
      blocs: [
        {
          b: "def",
          titre: "sensation (perception distinguée)",
          t: [
            "Une **sensation** est une perception **distinguée**, ou **relevée** : une perception qui se détache des autres et peut ainsi être aperçue. La distinction d'une perception est ce qui la rend consciente.",
            "Deux facteurs la produisent : la **multitude** et la **variété** (ou la nouveauté).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Multitude", t: "Assez de petites perceptions pour franchir le seuil. Elle explique à la fois la **confusion** (on ne distingue pas les composantes) et la **conscience** (l'ensemble est remarquable)." },
            { titre: "Variété et nouveauté", t: "Il faut un élément nouveau pour attirer l'attention (NE, II, ix, §1) : le bruit du moulin à eau n'est plus aperçu faute de nouveauté. À l'inverse, trop de petites perceptions peu distinguées (après un coup à la tête) étourdissent." },
          ],
        },
        {
          b: "p",
          t: "Le caractère distingué est donc **relatif au contexte** : une même perception peut passer au premier plan ou s'effacer selon les autres perceptions présentes.",
        },
        { b: "h", t: "Claire dans l'assemblage, confuse dans les parties" },
        {
          b: "p",
          t: "Les sensations de lumière, de couleur ou de goût sont **claires** dans leur assemblage (on les reconnaît) mais **confuses** dans leurs parties (on n'en discerne pas les composantes). La couleur est composée de petites perceptions inaperçues (NE, préface ; II, ix, §4) : c'est le « je ne sais quoi » qui constitue les goûts et les images des qualités sensibles. Chaque perception distincte comprend une infinité de perceptions confuses qui enveloppent l'univers (PNG, §13).",
        },
        {
          b: "ex",
          titre: "La roue dentée",
          t: "Une roue dentée qui tourne très vite donne l'illusion d'un disque transparent continu, où les dents ne se distinguent plus. Si on pouvait distinguer les dents, on ne verrait plus ce « fantôme de transparence ». De même, les sensations de jaune ou de bleu ne sont simples qu'en apparence, comme le vert est un mélange de bleu et de jaune ; l'apparence de simplicité vient de la confusion due à la multitude. La confusion est **constitutive** de la sensation, non un défaut qu'on corrigerait.",
        },
        { b: "h", t: "La ressemblance entre sensation et corps" },
        {
          b: "p",
          t: "Les cartésiens (Malebranche, *De la recherche de la vérité*, I, 1 et 13 ; III, 1) soutiennent que le lien entre idée sensible et état corporel est **arbitrairement institué** par Dieu : la sensation ne ressemble pas au mouvement, la douleur à l'épingle, la lumière à la flamme. Leibniz défend une position intermédiaire (NE, II, viii, §13 ; *Théodicée*, §356-357) : la représentation a un **rapport naturel** à ce qu'elle représente.",
        },
        {
          b: "p",
          t: "Cette ressemblance est **expressive** : comme l'ellipse, la parabole ou l'hyperbole ressemblent au cercle projeté, c'est-à-dire par une loi de correspondance. Elle ne se situe pas au niveau global de la sensation, mais au niveau des **petites perceptions**, isomorphes aux mouvements des corpuscules.",
        },
        { b: "h", t: "Aucune introspection ne dissipe l'apparence" },
        {
          b: "p",
          t: "Même avec un « microscope mental », la confusion ne se dissipe pas : l'apparence phénoménale reste ce qu'elle est. Seule l'**analyse scientifique** (un modèle mécaniste) atteint les propriétés réelles et modélise les petites perceptions. Leibniz n'a pas voulu « intellectualiser les apparences » : Kant le lui reproche pourtant dans l'Amphibologie des concepts de la réflexion (*Critique de la raison pure*, A 271 / B 327), pour avoir fait des phénomènes des perceptions confuses de choses en soi. Anfray conteste ce reproche (voir Parkinson).",
        },
        { b: "h", t: "Les idées innées comme dispositions" },
        {
          b: "p",
          t: "Les petites perceptions servent aussi à comprendre l'innéité. Leibniz le dit en une formule : les perceptions insensibles sont d'un aussi grand usage dans la **pneumatique** (la science des esprits) que les corpuscules insensibles dans la physique.",
        },
        {
          b: "def",
          titre: "disposition et base catégorique",
          t: "Une **disposition** (la fragilité d'un verre) est fondée dans une **base catégorique**, une structure effective (l'arrangement corpusculaire du verre). La disposition se manifeste dans certaines conditions ; la base est présente tout le temps.",
        },
        {
          b: "p",
          t: "Par analogie, les **idées innées**, dispositions mentales, seraient fondées sur les petites perceptions qui forment la **structure interne** de l'esprit (voir Jolley). L'innéité n'est donc pas la présence d'idées toutes faites mais un fonds structuré qui les rend possibles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Locke : la feuille blanche", t: "L'esprit est d'abord une feuille blanche, vide de tout caractère (*Essai*, II, i, §2) ; toutes les idées viennent de l'expérience." },
            { titre: "Leibniz : le marbre veiné", t: "L'esprit est comme un bloc de marbre dont les veines dessinent d'avance la figure qu'on en tirera (NE, préface) : les idées et les vérités nous sont innées comme des inclinations ou des dispositions, non comme des actes." },
          ],
        },
        {
          b: "rem",
          titre: "Innéité et théologie islamique",
          t: "L'idée d'une disposition naturelle de l'esprit à connaître se retrouve dans le kalām, où la connaissance nécessaire (ḍarūrī) et la disposition primordiale (fiṭra) occupent une place importante : voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » dans le domaine « Théorie de la connaissance ». La ressemblance est structurelle, non doctrinale : Leibniz ne parle pas de fiṭra et n'en tire pas une obligation de connaître Dieu.",
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "difficultes",
      titre: "Difficultés et exercices",
      blocs: [
        {
          b: "p",
          t: "Une théorie aussi systématique laisse des tensions. Deux, signalées par Anfray en conclusion, méritent d'être pesées : elles montrent où le travail continue.",
        },
        { b: "h", t: "Difficulté 1 : multiplicité et simplicité" },
        {
          b: "p",
          t: "Il y a une tension entre deux thèses. (a) L'âme est distincte du corps parce que la perception exige l'**unité** de ce qui perçoit. (b) L'analyse de la conscience et de la sensation repose sur une **multitude** de perceptions insensibles dans la monade. Si la monade est simple, comment contient-elle une multitude ?",
        },
        {
          b: "p",
          t: "La solution de Leibniz (*Monadologie*, §16) est que la multitude est **représentée dans l'unité** : la perception d'une feuille contient couleur, figure et texture sans que le sujet ait des parties. Mais plusieurs textes (GP VI, 628) traitent les petites perceptions comme des **parties** de la sensation. Il faut donc comprendre la définition comme celle de l'expression, par chaque perception insensible, **dans une unité métaphysiquement simple**.",
        },
        { b: "h", t: "Difficulté 2 : deux règnes de causalité" },
        {
          b: "p",
          t: "Pour Leibniz, les âmes agissent par **causes finales** (appétitions, fins, moyens) et les corps par **causes efficientes** (*Monadologie*, §79 ; PNG, §3) ; les deux règnes sont en harmonie. Mais l'explication par la microstructure inconsciente de l'esprit est mécanique et réintroduit la dualité des régimes **au sein même des esprits** : le conscient relèverait des fins, l'insensible d'un autre mode d'explication.",
        },
        {
          b: "rem",
          titre: "Ce que cela montre",
          t: "Le terme « pneumatique » (science des esprits) désignait un projet : traiter les esprits comme la physique traite les corps. La difficulté 2 est la limite de ce projet : si les petites perceptions servent d'explication mécaniste de la conscience, la frontière entre pneumatique et physique devient poreuse. Les débats contemporains sur la réduction de la conscience (voir « Identité, fonctionnalisme et causalité mentale ») reprennent la même question.",
        },
        { b: "h", t: "Ce qu'il faut retenir de Leibniz" },
        {
          b: "retenir",
          t: [
            "Une philosophie de l'esprit **à la fois traditionnelle** (âme substance, immatérielle, immortelle, idées innées), **radicale** (monades) et **novatrice** (conscience seconde par rapport à la représentation).",
            "Le **moulin** : la perception ne s'explique pas mécaniquement ; sa prémisse cachée est le principe de dépendance explicative.",
            "La perception exprime une multitude dans l'unité ; il y a des **perceptions sans conscience**, et la conscience (aperception) est une perception d'ordre supérieur, requérant la mémoire.",
            "Les **petites perceptions** : continuité, bruit de la mer, motifs insensibles ; elles fondent la sensation (perception distinguée) et l'innéité (disposition).",
            "Deux **difficultés** : multiplicité contre simplicité, et deux règnes de causalité.",
          ],
        },
        {
          b: "p",
          t: "Les exercices ci-dessous reprennent ces points ; ils vont de la reconnaissance d'une thèse à la formalisation d'un argument et au classement des genres de monades.",
        },
      ],
    },
  ],
  exercices: [
    // ───────────── niveau 1
    {
      id: "e1",
      niveau: 1,
      notions: ["situation"],
      type: "vraifaux",
      affirmation: "Pour Leibniz, l'innéisme est une idée nouvelle, introduite par lui contre Descartes.",
      juste: false,
      pourquoi: "L'innéisme est déjà platonicien (réminiscence), augustinien et cartésien. Ce qui est propre à Leibniz, c'est de l'entendre comme une disposition fondée dans la structure de l'esprit.",
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["moulin"],
      type: "qcm",
      question: "Dans l'argument du moulin (*Monadologie*, §17), qu'est-ce que Leibniz affirme ne pas pouvoir expliquer par des raisons mécaniques ?",
      options: [
        o("La perception.", "C'est la thèse du §17 : en visitant la machine agrandie, on ne trouverait que des pièces qui se poussent, jamais de quoi expliquer une perception.", true),
        o("L'existence de Dieu.", "Le moulin n'est pas un argument sur l'existence de Dieu."),
        o("Le mouvement des astres.", "Leibniz n'y met rien en cause en astronomie ; il reconnaît l'explication mécanique des corps."),
        o("La mémoire des animaux.", "Il est question de perception en général, non de la mémoire des animaux."),
      ],
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["genres"],
      type: "nombre",
      question: "Combien de genres de monades Leibniz distingue-t-il (entéléchies, âmes, …) ?",
      reponse: 3,
      pourquoi: "Il distingue les entéléchies (monades nues), les âmes au sens strict (sentiment, mémoire) et les esprits (réflexion, raison).",
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["aperception"],
      type: "vraifaux",
      affirmation: "Pour Leibniz, toute perception est consciente.",
      juste: false,
      pourquoi: "C'est la thèse (A) de Descartes, que Leibniz rejette : il y a des perceptions inaperçues (les petites perceptions), et l'on perçoit toujours sans toujours avoir conscience.",
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["expression"],
      type: "vraifaux",
      affirmation: "Leibniz soutient qu'il y a de la perception dans toute monade.",
      juste: true,
      pourquoi: "Toute monade a perception et appétition ; seules certaines ont en outre sentiment, mémoire ou réflexion.",
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["petites"],
      type: "qcm",
      question: "Qu'est-ce qu'une petite perception ?",
      options: [
        o("Une perception inconsciente, trop petite, trop nombreuse ou trop unie pour être distinguée.", "C'est la définition de Leibniz ; son existence est inférée, non observée.", true),
        o("Une perception consciente mais de faible intensité.", "Leibniz ne la considère pas comme faiblement consciente : elle n'est pas aperçue."),
        o("Une perception réservée aux animaux.", "Elle existe dans toute monade, y compris les esprits."),
        o("Une hallucination.", "Une hallucination est une perception consciente d'un objet inexistant ; ce n'est pas la question."),
      ],
    },
    // ───────────── niveau 2
    {
      id: "e7",
      niveau: 2,
      notions: ["situation", "expression"],
      type: "qcm",
      question: "Que désigne, chez Leibniz, le mot « monade » ?",
      options: [
        o("Une substance simple, sans parties, indivisible.", "C'est la définition de la *Monadologie* (§1-3) ; les composés sont faits de monades.", true),
        o("Un atome matériel insécable.", "Un atome est étendu ; la monade n'a ni étendue ni figure."),
        o("Une idée innée.", "Les idées innées sont des dispositions d'une monade, non la monade."),
        o("Un corps organique.", "Le corps organique est formé d'une multitude de monades."),
      ],
    },
    {
      id: "e8",
      niveau: 2,
      notions: ["moulin", "dependance"],
      type: "qcm",
      question: "Qui défend la thèse « la matière peut penser, si Dieu le veut » ?",
      options: [
        o("Locke.", "Il juge l'hypothèse non contradictoire et ne l'exclut pas (*Essai*, IV, iii, §6).", true),
        o("Leibniz.", "Leibniz juge qu'il faudrait un miracle contraire à l'ordre naturel."),
        o("Descartes.", "Descartes sépare la pensée et l'étendue : la matière n'a pas la pensée."),
        o("Malebranche.", "Malebranche n'attribue pas la pensée à la matière."),
      ],
    },
    {
      id: "e9",
      niveau: 2,
      notions: ["moulin"],
      type: "validite",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      explication: "Avec p : « la matière a la capacité de percevoir » et q : « la perception s'explique mécaniquement ». C'est le *modus tollens* : la forme est valide ; la discussion porte sur la prémisse p → q.",
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["expression"],
      type: "qcm",
      question: "Lequel de ces objets exprime sans percevoir, selon Leibniz ?",
      options: [
        o("Un miroir.", "Il reflète ce qui lui fait face, mais la multitude y est répartie en parties étendues : pas d'unité indivisible.", true),
        o("Une monade.", "Elle exprime en percevant : la multitude est enveloppée dans une substance simple."),
        o("Un esprit humain.", "Il perçoit, avec réflexion."),
        o("Une entéléchie.", "Elle a la perception nue."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["aperception", "reflexion"],
      type: "qcm",
      question: "Que désigne l'**aperception** (PNG, §4) ?",
      options: [
        o("La conscience, ou connaissance réflexive de l'état intérieur de perception.", "C'est la définition de Leibniz ; elle n'est pas donnée à toutes les âmes ni toujours à la même.", true),
        o("L'état intérieur de la monade qui représente les choses externes.", "C'est la **perception**, non l'aperception."),
        o("Une sensation très forte.", "L'aperception porte sur l'état, non sur son intensité."),
        o("Une idée innée.", "Elle n'a pas de rapport direct avec l'innéité."),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["petites", "sensation"],
      type: "vraifaux",
      affirmation: "L'existence des petites perceptions est établie par observation directe du contenu de l'esprit.",
      juste: false,
      pourquoi: "Elles sont **inférées** (continuité, bruit de la mer) ; aucune introspection ne les observe, même avec un microscope mental.",
    },
    // ───────────── niveau 3
    {
      id: "e13",
      niveau: 3,
      notions: ["moulin"],
      type: "qcm",
      question: "Quelle est la prémisse implicite de l'argument du moulin ?",
      options: [
        o("Toute propriété d'une chose s'explique par la nature de cette chose.", "C'est le principe de dépendance explicative : sans lui, rien n'interdit que la matière ait la perception sans que sa nature mécanique l'explique.", true),
        o("Tout ce qui est étendu est divisible à l'infini.", "Vraie pour Leibniz, mais elle n'est pas la prémisse qui rend l'argument valide."),
        o("Nous ne voyons pas la perception dans le moulin.", "Ce serait un contresens : l'argument porte sur l'explication, non sur l'observation."),
        o("Dieu ne fait jamais de miracles.", "Leibniz admet les miracles ; il dit seulement que la perception de la matière en serait un."),
      ],
    },
    {
      id: "e14",
      niveau: 3,
      notions: ["moulin"],
      type: "vraifaux",
      affirmation: "L'argument du moulin repose sur l'idée qu'un tout ne peut avoir aucune propriété que ses parties n'ont pas.",
      juste: false,
      pourquoi: "Ce serait un paralogisme de composition. Leibniz admet que l'eau est liquide sans que la molécule le soit ; il soutient qu'aucune organisation mécanique ne rend raison de la perception.",
    },
    {
      id: "e15",
      niveau: 3,
      notions: ["moulin", "dependance"],
      type: "vraifaux",
      affirmation: "Si Dieu surajoutait la pensée à la matière, ce serait selon Leibniz un miracle contraire à l'ordre naturel.",
      juste: true,
      pourquoi: "Le principe de dépendance explicative demande que les propriétés se dérivent de la nature de la chose ; une qualité non dérivable relève d'un miracle.",
    },
    {
      id: "e16",
      niveau: 3,
      notions: ["expression"],
      type: "vraifaux",
      affirmation: "Toute expression au sens de Leibniz est un isomorphisme.",
      juste: false,
      pourquoi: "L'isomorphisme est une expression, mais l'inverse est faux : la projection de Mercator exprime la Terre en conservant les angles et en déformant distances et aires.",
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["aperception"],
      type: "qcm",
      question: "Quelle ligne correspond à Locke dans la cartographie de (A) « toute pensée est consciente » et (B) « l'âme pense toujours » ?",
      options: [
        o("(A) oui, (B) non.", "Locke accepte (A) et nie que l'âme pense toujours (*Essai*, II, i, §9-11).", true),
        o("(A) oui, (B) oui.", "C'est la position de Descartes."),
        o("(A) non, (B) oui.", "C'est la position de Leibniz."),
        o("(A) non, (B) non.", "Aucun des trois auteurs n'occupe cette case."),
      ],
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["aperception"],
      type: "nombre",
      question: "Combien de combinaisons logiquement possibles obtient-on en croisant (A) vrai ou faux et (B) vrai ou faux ?",
      reponse: 4,
      pourquoi: "Deux valeurs pour A, deux pour B : 2 × 2 = 4. Descartes, Locke et Leibniz en occupent trois.",
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["genres"],
      type: "qcm",
      question: "Quelle capacité distingue un esprit d'une simple âme (au sens strict) ?",
      options: [
        o("La réflexion, le raisonnement et la connaissance des vérités nécessaires.", "C'est la différence de **nature** posée en *Monadologie*, §29.", true),
        o("Le sentiment.", "Les âmes l'ont déjà ; il suppose attention et mémoire."),
        o("La perception.", "Toute monade perçoit."),
        o("Le corps organique.", "Toute monade est jointe à un corps organique."),
      ],
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["expression", "moulin"],
      type: "formaliser",
      phrase: "Si la matière pouvait percevoir, la perception s'expliquerait mécaniquement ; or elle ne s'explique pas mécaniquement.",
      dictionnaire: { p: "la matière a la capacité de percevoir", q: "la perception s'explique mécaniquement" },
      attendue: "(p → q) ∧ ¬q",
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["ressemblance", "sensation"],
      type: "qcm",
      question: "Dans quel sens Leibniz parle-t-il de ressemblance entre sensation et corps ?",
      options: [
        o("Une ressemblance expressive, comme l'ellipse ressemble au cercle projeté, située au niveau des petites perceptions.", "Elle suit une loi de correspondance ; la douleur ne ressemble pas globalement à l'épingle.", true),
        o("Une ressemblance de forme entre la douleur et l'épingle.", "Il admet avec les cartésiens que la douleur ne ressemble pas à l'épingle."),
        o("Aucune ressemblance : le lien est arbitrairement institué par Dieu.", "C'est la position de Malebranche, que Leibniz refuse."),
        o("Une ressemblance qui n'existe que pour les esprits.", "Elle tient aux petites perceptions, présentes dans toutes les monades."),
      ],
    },
    // ───────────── niveau 4
    {
      id: "e22",
      niveau: 4,
      notions: ["aperception", "reflexion"],
      type: "qcm",
      question: "Quelle prémisse implicite l'argument de la régression (NE, II, i, §19) suppose-t-il ?",
      options: [
        o("La conscience d'une perception est une perception d'ordre supérieur qui l'a pour objet.", "Sans cette prémisse la régression ne se déclenche pas : si la conscience était l'identité de la pensée et de son savoir, il n'y aurait pas de pensée nouvelle à chaque niveau.", true),
        o("L'âme pense toujours.", "Elle intervient dans un autre argument (l'action de la substance)."),
        o("Les bêtes n'ont pas d'âme.", "Leibniz soutient l'inverse."),
        o("La mémoire ne joue aucun rôle dans la réflexion.", "Il l'exige au contraire."),
      ],
    },
    {
      id: "e23",
      niveau: 4,
      notions: ["reflexion"],
      type: "vraifaux",
      affirmation: "Pour la lecture « d'ordre supérieur » de Leibniz, toute perception réflexive est elle-même consciente.",
      juste: false,
      pourquoi: "Sinon la régression à l'infini reviendrait : la perception d'ordre supérieur qui rend consciente une perception peut elle-même rester inaperçue.",
    },
    {
      id: "e24",
      niveau: 4,
      notions: ["petites"],
      type: "validite",
      premisses: ["p → q", "q → r", "¬r"],
      conclusion: "¬p",
      explication: "Avec p : « il n'y a pas de perceptions intermédiaires », q : « le passage du sommeil à la veille est un saut », r : « la nature fait des sauts ». Deux fois la même forme : de p on tire q, de q on tire r, et r est niée ; donc non-p. C'est la structure de l'argument de la continuité.",
    },
    {
      id: "e25",
      niveau: 4,
      notions: ["petites", "aperception"],
      type: "formaliser",
      phrase: "Si l'âme perçoit toujours et si nous n'avons pas toujours conscience de ce que nous percevons, alors certaines perceptions sont inconscientes.",
      dictionnaire: { p: "l'âme perçoit toujours", q: "nous n'avons pas toujours conscience de ce que nous percevons", r: "certaines perceptions sont inconscientes" },
      attendue: "(p ∧ q) → r",
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["petites", "sensation"],
      type: "qcm",
      question: "Pourquoi le bruit de la mer sert-il d'argument en faveur des petites perceptions ?",
      options: [
        o("Si aucune vague n'était perçue, l'ensemble des vagues ne le serait pas non plus : il faut percevoir chaque vague sans la distinguer.", "Le bruit résulte de perceptions individuellement inaperçues dont l'accumulation franchit un seuil de conscience.", true),
        o("Parce que l'oreille humaine est capable d'entendre chaque vague isolément.", "Au contraire, chaque petit bruit ne se remarquerait pas seul."),
        o("Parce que la mer est un être vivant doué de perception.", "L'exemple ne dit rien de tel."),
        o("Parce qu'il prouve que la perception est impossible à expliquer mécaniquement.", "C'est l'objet du moulin, non de la mer."),
      ],
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["sensation", "ressemblance"],
      type: "vraifaux",
      affirmation: "Avec la roue dentée qui tourne vite, Leibniz veut montrer que la confusion est un défaut que l'attention parviendrait à éliminer.",
      juste: false,
      pourquoi: "La confusion est **constitutive** : si l'on distinguait les dents, ce ne serait plus le fantôme de transparence. Aucune introspection ne dissipe l'apparence.",
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["innees"],
      type: "qcm",
      question: "Quelle opposition résume la querelle sur l'innéité entre Locke et Leibniz ?",
      options: [
        o("La feuille blanche (Locke) contre le marbre veiné (Leibniz).", "Locke fait de l'esprit une feuille vide ; Leibniz y voit un bloc dont les veines préfigurent la forme.", true),
        o("Le marbre veiné (Locke) contre la feuille blanche (Leibniz).", "Inversion des deux images."),
        o("Le miroir (Locke) contre le moulin (Leibniz).", "Le miroir est une image de la monade, le moulin une expérience de pensée ; aucun ne résume la querelle."),
        o("La machine (Locke) contre l'horloge (Leibniz).", "Les horloges illustrent l'harmonie préétablie, non l'innéité."),
      ],
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["innees", "petites"],
      type: "vraifaux",
      affirmation: "Selon l'analogie corpusculaire, les idées innées sont aux petites perceptions ce que la fragilité du verre est à sa structure corpusculaire.",
      juste: true,
      pourquoi: "Une disposition (fragilité) est fondée dans une base catégorique (structure) ; de même, les idées innées sont des dispositions fondées sur les petites perceptions qui forment la structure interne de l'esprit.",
    },
    // ───────────── niveau 5
    {
      id: "e30",
      niveau: 5,
      notions: ["aperception", "genres"],
      type: "qcm",
      question: "Où l'« aperception simple » (celle du sanglier qui perçoit celui qui crie) se distingue-t-elle de la réflexion propre aux esprits ?",
      options: [
        o("L'aperception simple porte sur un objet externe ; la réflexion des esprits porte aussi sur leurs états internes et sur le Moi.", "C'est la distinction des *Nouveaux essais* (II, xix, §1 ; I, i, §25) et de la *Monadologie* (§30).", true),
        o("L'aperception simple porte sur le Moi ; la réflexion sur les objets externes.", "C'est l'inverse."),
        o("Il n'y a aucune différence, l'aperception est toujours réflexive.", "Cela rendrait impossible la conscience animale que Leibniz concède."),
        o("L'aperception simple est inconsciente.", "L'aperception est précisément la conscience."),
      ],
    },
    {
      id: "e31",
      niveau: 5,
      notions: ["difficultes", "expression"],
      type: "qcm",
      question: "Quelle tension la première difficulté finale (multiplicité et simplicité) met-elle en évidence ?",
      options: [
        o("L'âme doit être simple pour percevoir, mais l'analyse de la sensation suppose une multitude de petites perceptions en elle.", "Leibniz répond par l'expression d'une multitude dans l'unité (*Monadologie*, §16), mais certains textes traitent les petites perceptions comme des parties.", true),
        o("L'âme est corporelle, mais la perception est immatérielle.", "Leibniz dit exactement l'inverse de la première partie."),
        o("Les animaux ont une âme, mais pas les plantes.", "Elle ne porte pas sur cette question."),
        o("La mémoire est nécessaire, mais elle est impossible.", "Elle ne figure pas parmi les difficultés finales."),
      ],
    },
    {
      id: "e32",
      niveau: 5,
      notions: ["difficultes", "petites"],
      type: "vraifaux",
      affirmation: "La deuxième difficulté finale montre que l'explication par la microstructure inconsciente de l'esprit réintroduit, à l'intérieur même des esprits, la dualité entre causes finales et causes efficientes.",
      juste: true,
      pourquoi: "Les âmes agissent par causes finales, les corps par causes efficientes ; mais expliquer le conscient à partir d'une microstructure insensible, c'est mobiliser un schéma mécanique au sein de l'esprit.",
    },
    {
      id: "e33",
      niveau: 5,
      notions: ["situation", "dependance"],
      type: "qcm",
      question: "Que reproche Kant à Leibniz dans l'Amphibologie des concepts de la réflexion (A 271 / B 327), et qu'en pense Anfray ?",
      options: [
        o("D'avoir intellectualisé les phénomènes ; Anfray conteste ce reproche.", "Kant lit Leibniz comme réduisant l'apparence sensible à une connaissance confuse ; Anfray rappelle que la confusion est irréductible dans l'expérience phénoménale.", true),
        o("D'avoir nié l'existence des corps ; Anfray lui donne raison.", "Le reproche ne porte pas là-dessus."),
        o("D'avoir défendu l'âme des bêtes ; Anfray lui donne raison.", "Sans rapport."),
        o("D'avoir nié l'innéité ; Anfray lui donne raison.", "Leibniz défend l'innéité."),
      ],
    },
    {
      id: "e34",
      niveau: 5,
      notions: ["genres", "moulin"],
      type: "qcm",
      question: "Classe ces trois cas selon la capacité requise : (1) perception nue ; (2) sentiment (attention, mémoire) ; (3) réflexion et connaissance des vérités nécessaires. Quel est l'ordre entéléchie, âme, esprit ?",
      options: [
        o("1, 2, 3.", "Une entéléchie a la perception nue, une âme y ajoute le sentiment, un esprit la réflexion et les vérités nécessaires.", true),
        o("3, 2, 1.", "Inversion : l'esprit est le plus riche."),
        o("2, 1, 3.", "La perception nue est la capacité minimale, propre à l'entéléchie."),
        o("1, 3, 2.", "Le sentiment précède la réflexion dans l'échelle."),
      ],
    },
  ],
};
