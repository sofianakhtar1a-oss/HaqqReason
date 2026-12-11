import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const definitionUsage: Chapitre = {
  id: "definition-usage",
  titre: "Définir, nommer, employer les mots",
  resume:
    "Méthodes de définition (lexicographie et langage ordinaire d'Austin, construction conceptuelle de Panis, pièges de la définition), thèse « la signification, c'est l'usage » de Wittgenstein, maxime pragmatique de Peirce, autonymes et analyse du langage, difficultés du vocabulaire spécialisé et du néologisme.",
  notions: [
    { id: "types", nom: "Les manières de définir : lexicale, stipulative, précisante, théorique, persuasive, ostensive ; définition de nom et de chose" },
    { id: "austin", nom: "La méthode d'Austin : recenser les usages, chercher l'emploi cardinal" },
    { id: "objections", nom: "Les objections à la méthode d'Austin et ses réponses" },
    { id: "construire", nom: "Définir en construisant le concept : stipulation, problème résolu, explication" },
    { id: "predication", nom: "Des termes à la prédication : juxtaposition, prédication binaire, exclusion" },
    { id: "pieges", nom: "Les pièges de la définition : cas limites, traits absents, homonymie, glissements" },
    { id: "famille", nom: "La ressemblance de famille et la critique de la définition par traits communs" },
    { id: "usage", nom: "La signification comme usage : jeux de langage, définition ostensive, forme de vie" },
    { id: "regle", nom: "Suivre une règle : régression, paradoxe de Wittgenstein, quaddition de Kripke" },
    { id: "antonyme", nom: "Préciser un mot par ses contraires : la méthode de l'antonyme" },
    { id: "maxime", nom: "La maxime pragmatique de Peirce : trois degrés de clarté" },
    { id: "autonyme", nom: "Autonymes, mention et analyse du langage" },
    { id: "parmenide", nom: "Parménide : « est », « n'est pas » et le simple nom" },
    { id: "specialise", nom: "Vocabulaires spécialisés : précision, lexiques, multi-ordinalité, clarté asymétrique" },
    { id: "neologisme", nom: "Néologisme, réemploi et dérive du sens des mots" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "deux-manieres",
      titre: "Les deux manières de définir",
      blocs: [
        {
          b: "p",
          t: "Tu veux savoir ce que veut dire « liberté ». Tu peux faire deux gestes très différents. Soit tu regardes comment les gens emploient le mot et tu rapportes ce que tu y trouves ; soit tu décides, pour la discussion en cours, ce que le mot voudra dire. Le premier geste **décrit**, le second **décide**. Toute la philosophie de la définition commence par cette différence, et la plupart des disputes de mots viennent de ce qu'on mélange les deux.",
        },
        {
          b: "rem",
          titre: "ce que ce chapitre ne refait pas",
          t: "La logique de la définition (ḥadd et rasm, parfaits et imparfaits, les fautes de forme comme le cercle ou le terme plus obscur que le défini) est dans le chapitre « La définition » de la logique « La logique arabe classique (manṭiq) » ; la théorie des prédicables (genre, différence, propre, accident) dans le chapitre « L'Organon, la dialectique et les sophismes » de la logique « Syllogistique ». Ici, on pose la question qui vient avant : **quel geste** est définir, que vaut chacune de ses manières, et que devient la définition quand on fait de la philosophie.",
        },
        { b: "h", t: "Décrire un usage, décider un usage" },
        {
          b: "def",
          titre: "définition lexicale",
          t: "Une **définition lexicale** (ou **rapportée**, ou descriptive) dit comment un mot est employé dans une communauté de locuteurs : « *célibataire* : qui n'est pas marié ». Elle est **vraie ou fausse**, puisqu'elle affirme un fait d'usage, et on la corrige par un contre-exemple (« on dit pourtant *célibataire* d'un prêtre marié à l'Église, non ? »). Elle procède par **recensement** : on rassemble des emplois, puis on les trie ou on les synthétise.",
        },
        {
          b: "def",
          titre: "définition stipulative",
          t: "Une **définition stipulative** (ou conventionnelle, ou par décision) fixe l'emploi d'un terme pour un travail donné : « dans ce cours, un *argument* sera une suite de phrases dont la dernière est la conclusion ». Elle n'est **ni vraie ni fausse** ; on ne la juge qu'à son utilité. Le chapitre « La définition » du manṭiq en donne la règle logique (le défini doit avoir un domaine d'application) ; on en examine ici la philosophie.",
        },
        {
          b: "p",
          t: "Les deux gestes se mélangent facilement. Un dictionnaire, qui rapporte, est lu comme une règle qui prescrit (« ce n'est pas le bon mot »). Une stipulation est présentée comme une description (« la vraie liberté, c'est… ») : on fait alors passer une décision pour un constat. Savoir lequel des deux gestes est en train de se faire est la première question à poser à toute définition.",
        },
        { b: "h", t: "Une famille de définitions" },
        {
          b: "p",
          t: "Les manuels de logique (celui d'Irving Copi est resté classique) distinguent plusieurs fonctions de la définition. La liste ci-dessous reprend leur classement, enrichi de la définition ostensive.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Lexicale", t: "Rapporte l'usage : « *hôte* : personne qui donne l'hospitalité ou qui la reçoit ». Vraie ou fausse." },
            { titre: "Stipulative", t: "Décide l'usage : « on appellera *chômeur* toute personne sans emploi, disponible et en recherche active », comme le fait la définition statistique du Bureau international du travail. Ni vraie ni fausse." },
            { titre: "Précisante", t: "Part d'un usage courant mais flou et en **resserre** la frontière par décision : « *majeur* : qui a dix-huit ans révolus ». Elle respecte l'usage là où il est net et tranche là où il hésite." },
            { titre: "Théorique", t: "Propose une caractérisation liée à une théorie : « le son est une onde de pression qui se propage dans un milieu élastique ». Elle est jugée à la fécondité de la théorie qui la porte." },
            { titre: "Persuasive", t: "Charles Stevenson (« Persuasive Definitions », *Mind*, 1938) : on change le sens descriptif d'un mot dont la charge émotive reste la même, pour déplacer les attitudes (« un *vrai* artiste est celui qui… »). C'est la stipulation déguisée en description." },
            { titre: "Ostensive", t: "Consiste à **montrer** un exemple (« ceci est du rouge »). On en verra les limites dans la section sur Wittgenstein." },
          ],
        },
        { b: "h", t: "Définition de nom, définition de chose" },
        {
          b: "histoire",
          titre: "du nom à la chose, d'Aristote à Leibniz",
          t: [
            "Aristote (*Seconds Analytiques*, II, 7-10) distingue ce que signifie un nom, qu'on peut expliquer sans savoir si la chose existe, et ce qu'est la chose, qu'on ne peut chercher que si l'on sait qu'elle est. La tradition retiendra la distinction entre définition **de nom** et définition **de chose** (ou nominale et réelle).",
            "Pascal (« De l'esprit géométrique », vers 1655) fait des définitions de nom de pures libertés : on peut donner à une chose clairement désignée le nom qu'on veut. Locke (*Essai sur l'entendement humain*, 1689-1690, livre III) oppose l'essence **nominale** (l'idée complexe que le mot désigne) à l'essence **réelle** (la constitution intime des choses, le plus souvent inconnue). Leibniz (« Méditations sur la connaissance, la vérité et les idées », 1684) précise : la définition nominale donne des marques suffisantes pour reconnaître la chose ; la définition **réelle** montre en plus que la chose est **possible**.",
            "Cette dernière exigence est celle que le chapitre du manṭiq reprend sous la forme du domaine d'application, et que Panis retrouvera plus loin (voir « Définir en construisant le concept »).",
          ],
        },
        {
          b: "histoire",
          titre: "Kant : en mathématiques on définit, en philosophie on expose",
          t: "Dans la *Critique de la raison pure* (« Discipline de la raison pure », A 727-732 / B 755-760), Kant soutient que seules les mathématiques définissent au sens strict, parce que leurs concepts sont **produits** par construction : le concept est ce que la définition le fait. En philosophie, les concepts sont **donnés** (empiriques ou obscurs) et l'on ne peut qu'en proposer des *expositions*, qui n'ont jamais la certitude d'être complètes. La philosophie du langage hérite de ce partage : une définition philosophique est-elle une décision (comme en mathématiques), un compte rendu de l'usage (comme une exposition), ou une construction qui vise à résoudre un problème ?",
        },
        {
          b: "rem",
          titre: "Panis : deux voies, une préférence",
          t: "Dans *La démonstration dialectique*, Panis ouvre sa première partie en annonçant qu'il faut définir sa notion centrale. Il écarte le procédé le plus répandu en philosophie, qui recense les usages d'un mot puis les synthétise, qu'il juge « vain et inutile » : recenser ne donne **aucun critère** pour choisir entre les usages, et la synthèse n'est pas nécessairement la bonne. Il préfère une **définition conventionnelle**, rattachée aux usages qu'il juge pertinents. La section suivante expose la première voie sous sa forme la plus forte (Austin) ; la troisième, la seconde.",
        },
        {
          b: "retenir",
          t: [
            "Définir peut décrire un usage (définition lexicale, vraie ou fausse) ou le décider (définition stipulative, ni vraie ni fausse) ; la précisante et la théorique sont des cas intermédiaires.",
            "La définition persuasive est une stipulation déguisée en description.",
            "De Aristote à Leibniz, on distingue la définition de nom (ce que signifie le mot) et la définition de chose, qui suppose la chose possible.",
            "Kant : seules les mathématiques définissent ; la philosophie expose des concepts donnés.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "austin",
      titre: "La méthode d'Austin et ses objections",
      blocs: [
        {
          b: "p",
          t: "Le procédé du recensement a trouvé son plus grand défenseur dans la philosophie dite du **langage ordinaire**, née à Oxford après la guerre. Son chef de file, John L. Austin, en a fait une méthode et une morale : avant de théoriser, regarde ce que nous disons.",
        },
        {
          b: "histoire",
          titre: "John L. Austin (1911-1960)",
          t: "Philosophe britannique, professeur à Oxford, Austin n'a presque rien publié de son vivant. Ses articles ont été réunis après sa mort (*Philosophical Papers*, 1961, éd. Urmson et Warnock ; traduction française : *Écrits philosophiques*), ainsi que ses cours : *Sense and Sensibilia* (1962) et *How to Do Things with Words* (1962, traduit par Gilles Lane sous le titre *Quand dire, c'est faire*, 1970). Il a lui-même nommé sa manière de travailler une « phénoménologie linguistique » (« Un plaidoyer pour les excuses », 1956-1957). On y reviendra pour les actes de langage dans le chapitre « Actes de langage, implicature et communication ».",
        },
        { b: "h", t: "La méthode en quatre temps" },
        {
          b: "liste",
          num: true,
          items: [
            "**Choisir un mot** qui pose problème (« vrai », « libre », « savoir », « bon », « excuse ») et **recenser toutes les expressions où il figure** : les façons de le dire, les mots voisins, les contraires. Austin recommande de puiser dans le dictionnaire, le droit et la psychologie. À propos de « vrai », on distinguera par exemple des croyances, des descriptions, des propositions, des assertions, des mots ou des phrases vrais, et les tournures « il est vrai que le chat est sur le paillasson » et « “le chat est sur le paillasson” est vrai ».",
            "**Mettre les emplois à l'épreuve** : dans quelle situation dirait-on cela, et dans quelle situation ne le dirait-on pas ? On imagine des cas inédits et l'on demande ce que nous dirions.",
            "**Chercher un emploi cardinal** ou ce que les emplois ont en commun, c'est-à-dire ce qui les rassemble.",
            "**En tirer l'essentiel du concept** et **dissoudre** le problème : plutôt que de se demander si la liberté est compatible avec le déterminisme, on examine d'abord toutes les manières dont une action peut ne pas être libre. Et, selon Panis, Austin juge qu'on n'aura pas une notion claire de « bon » avant d'avoir la liste des actes (louer, graduer, recommander…) qu'on accomplit en l'employant.",
          ],
        },
        {
          b: "ex",
          titre: "le mot « valide » : un recensement qui s'arrête en route",
          t: "Appliquons la méthode au mot *valide*. On dit un **argument** valide, un **billet** valide, une **personne** valide. Le recensement fait voir que le mot s'applique à des choses très différentes, mais il ne dit pas **lequel de ces emplois gouverne les autres** : le billet valide est celui qu'on peut utiliser, l'argument valide celui dont la conclusion suit, la personne valide celle qui est en état d'agir. Rien n'indique un emploi cardinal ; on est peut-être devant une simple homonymie. Panis tire la leçon : la méthode ne choisit pas pour nous (voir plus loin « Définir en construisant le concept »). Le sens que prend « valide » en logique formelle (une inférence dont la conclusion suit des prémisses) est traité dans le chapitre « Raisonner, argumenter, valider » de la logique « Logique propositionnelle ».",
        },
        { b: "h", t: "Pourquoi suivre cette méthode ? Les deux arguments" },
        {
          b: "p",
          t: "Austin donne lui-même un argument, et Panis en reconstruit un second, implicite.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Argument 1 : le langage, réserve de distinctions éprouvées",
              t: "Notre stock de mots incarne les distinctions que des générations ont jugé utile de tracer, et la sélection du temps a testé ces distinctions. Elles sont plus nombreuses, et à ras de pratique plus fines, que celles que tu inventerais dans un fauteuil, un après-midi. Donc il vaut la peine de l'interroger avant de théoriser.",
            },
            {
              titre: "Argument 2 : une méthode qui ressemble aux sciences de la nature",
              t: "(Reconstruit par Panis.) P1 : les sciences de la nature sont le modèle de la scientificité. P2 : la méthode d'Austin procède comme elles : une base empirique (les usages observés), un ordre qu'on fait apparaître sous la masse des faits, des tests par cas inédits (les expériences de pensée). C : donc cette méthode est scientifique. Austin envisage même qu'elle prépare une future « science du langage ».",
            },
          ],
        },
        { b: "h", t: "Les objections et les réponses" },
        {
          b: "p",
          t: "Panis expose une série d'objections à la méthode, avec les réponses d'Austin et les siennes. On y ajoutera deux critiques classiques (Grice, Cavell).",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "1. Le postulat essentialiste",
              t: "La méthode suppose qu'un mot a **une** signification essentielle. Héritage de Socrate : dans le *Ménon* (72a), il se plaint qu'on lui donne « un essaim » de vertus quand il en cherche une ; dans le *Théétète* (146d-147b), il refuse qu'on réponde à « qu'est-ce que la science ? » par une liste de savoir-faire. Or un même mot désigne parfois des choses opposées : *hôte* (qui donne l'hospitalité ou qui la reçoit), *aucun* (« personne » dans « aucun n'est venu », « quelques-uns » dans « d'aucuns pensent »), *quelques* (« quelques-uns au moins, peut-être tous » ou « quelques-uns, mais pas tous »). — *Réponse* : la méthode ne présuppose pas nécessairement l'essentialisme. Une fois les sens incompatibles repérés par l'étude des emplois, on précise chacun à part, et l'on laisse ouverte la question d'un fond commun.",
            },
            {
              titre: "2. L'inventaire exhaustif est impossible",
              t: "La langue change (état T1, puis état T2) : la liste complète des usages n'existe pas. — *Réponses* : Panis se contente d'une « meilleure » définition, appuyée sur le plus grand nombre d'usages connus, donc rationnellement acceptable sans être définitive ; Gilles Lane, dans son introduction à *Quand dire, c'est faire*, prête à Austin l'idée que les emplois ne sont pas infinis (contre Wittgenstein), ce que Panis juge non prouvé. Austin lui-même reconnaît que la liste complète est un idéal.",
            },
            {
              titre: "3. Des usages contingents ou parasitaires",
              t: "Austin écarte de l'analyse de « savoir » des emplois trop particuliers (« je connais vos sentiments », « il sait ce qu'il a derrière la tête »), mais **sans critère** pour distinguer l'usage contingent de l'emploi général. Et le langage ordinaire est un savoir « au sens large » qui contient des superstitions, des théories périmées, des modes : la base d'Austin est plus fragile que la base empirique des sciences de la nature, car elle mêle le savoir rationnel et ses résidus sans critère de tri.",
            },
            {
              titre: "4. Le langage ordinaire est toujours une langue particulière",
              t: "Situé dans le temps et dans un milieu, il ne vaut que pour ses locuteurs ; une définition tirée d'une seule langue impose ses idiosyncrasies aux autres, et recourir à plusieurs langues multiplie les problèmes de tri.",
            },
            {
              titre: "5. Confondre sens et suggestion (Grice)",
              t: "Paul Grice (« Prolegomena », 1967, publié en 1989 dans *Studies in the Way of Words*) reproche aux philosophes du langage ordinaire de lire dans le **sens** d'un mot ce qui tient à ce qu'on **suggère** en le disant dans telle situation. On ne dit pas « je vois que c'est un chien » de ce qu'on voit tout simplement ; il n'en résulte pas que « voir » a un sens différent. Voir le chapitre « Actes de langage, implicature et communication ».",
            },
            {
              titre: "6. Le statut de la preuve par « ce que nous disons » (Cavell)",
              t: "Stanley Cavell (« Must We Mean What We Say ? », 1958) défend Austin : quand le philosophe dit « nous dirions… », il ne fait pas une statistique, il **se soumet au jugement** des autres locuteurs et leur demande s'ils se reconnaissent dans ce qu'il dit. C'est une affirmation d'universalité faite à titre d'invitation, que seule la discussion peut confirmer ou récuser.",
            },
          ],
        },
        { b: "h", t: "Ce qu'Austin répond lui-même" },
        {
          b: "liste",
          items: [
            "Le langage ordinaire **contient des erreurs et des superstitions** ; les scientifiques voient plus loin, avec un intérêt plus universel.",
            "Il résume l'**expérience héritée** de la vie pratique, non les ressources du microscope.",
            "Mais ce qu'il distingue pour la pratique a de bonnes chances de valoir quelque chose : s'il est une distinction qui marche, « il y a certainement quelque chose » dedans.",
            "Ses prétentions sont limitées : on n'obtient peut-être que les concepts de locuteurs français (ou anglais), « mais aussi rien de moins ».",
          ],
        },
        {
          b: "def",
          titre: "le « premier mot »",
          t: "Austin résume sa position (« Un plaidoyer pour les excuses », 1956-1957) : le langage ordinaire n'est **pas le dernier mot** (on peut partout le compléter, l'améliorer, le remplacer), mais il est le **premier mot**. Il est nécessaire comme point de départ, non suffisant comme point d'arrivée.",
        },
        {
          b: "rem",
          titre: "un écho dans la lexicographie arabe",
          t: "La tradition arabe a pratiqué ces deux gestes. Ibn Fāris (m. 395/1004) cherche, dans ses *Maqāyīs al-lugha*, le **sens de base** que partagent les mots d'une même racine, ce qui est très proche de l'« emploi cardinal » d'Austin. Al-Rāghib al-Iṣfahānī (m. vers 502/1108 ; la date est discutée), dans ses *Mufradāt*, explique les mots du Coran en recensant leurs emplois dans la langue arabe et dans le Livre. Dans les deux cas, l'inventaire des emplois précède la théorie, et la question de l'unité du sens se pose aussitôt.",
        },
        {
          b: "retenir",
          t: [
            "Austin : recenser les expressions où figure un mot, les mettre à l'épreuve par des cas, chercher l'emploi cardinal, en tirer une clarification qui dissout le problème.",
            "Deux arguments : les distinctions du langage ont passé une longue sélection ; la méthode ressemble aux sciences de la nature.",
            "Objections : postulat essentialiste, inventaire impossible, usages contingents sans critère de tri, langue particulière, confusion du sens et de la suggestion (Grice).",
            "Réponse centrale d'Austin : le langage ordinaire est le premier mot, jamais le dernier.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "construire",
      titre: "Définir en construisant le concept",
      blocs: [
        {
          b: "p",
          t: "Face au recensement, Panis choisit de **fixer le sens** d'un terme au lieu de chercher à rapporter celui qu'il a déjà. Le geste a une longue histoire, et une règle : une définition qui décide n'a pas le droit d'être arbitraire.",
        },
        {
          b: "rem",
          titre: "la question qui précède : de quoi parle-t-on ?",
          t: "Avant de définir la **prétention à la validité**, Panis pose une alternative : cette prétention est-elle **contingente** (un choix du locuteur, qu'il pourrait retirer) ou **immanente** au langage (liée à l'acte même d'asserter) ? Il retient la seconde. L'enjeu est traité dans le chapitre « Prédication et prétention à la validité » ; il montre ici que choisir une définition engage déjà une thèse.",
        },
        { b: "h", t: "« Qu'est-ce que X ? » ou « Qu'entendrons-nous par X ? »" },
        {
          b: "def",
          titre: "définition par décision (Popper)",
          t: "Karl Popper (*La société ouverte et ses ennemis*, 1945, tome II, chapitre 11 ; *La connaissance objective*, 1972) oppose à l'**essentialisme** (« qu'est-ce que la validité ? ») un **nominalisme méthodologique** : on demande « qu'entendrons-nous par *validité* ? » et l'on décide. Une définition n'est alors qu'une abréviation, qu'on lit de la formule longue (le définissant) vers le mot court (le défini), et non l'inverse. Panis suit cette position pour sa propre définition.",
        },
        { b: "h", t: "Une définition par stipulation n'est pas arbitraire" },
        {
          b: "p",
          t: "Pour Panis, un concept doit être **justifié comme une proposition** : il l'est s'il **résout un problème** ou **comble un vide conceptuel**, c'est-à-dire s'il renvoie à un objet existant ou possible. Tu peux décider qu'un « plus grand nombre premier » existe ; tu ne peux pas le décider sans qu'on te demande de quoi il s'agit, puisqu'il n'en existe pas. Même chose pour « le point commun de deux droites parallèles du plan » : le mot ne désigne rien, et le concept est vide. Cette règle prolonge l'exigence de possibilité de Leibniz (définition réelle) et celle du domaine d'application de la définition du manṭiq.",
        },
        { b: "h", t: "Le procédé en trois temps" },
        {
          b: "liste",
          num: true,
          items: [
            "**Mettre en lumière un vide conceptuel** (un « contexte problématique ») : une difficulté qu'aucun concept disponible ne traite.",
            "**Définir le concept par ce vide et sa solution** : il est ce qui comble le manque. On le tient pour légitime s'il est utile à cette tâche.",
            "**Lui donner un nom** : arbitraire (une lettre, un chiffre), emprunté au langage courant pour aider la mémoire, ou forgé pour éviter les confusions.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "En astronomie : la masse cachée", t: "La masse visible des galaxies ne suffit pas à rendre compte de leur dynamique (Zwicky en 1933 pour l'amas de Coma, puis les courbes de rotation de Vera Rubin dans les années 1970). La « masse cachée » (ou matière noire) est définie par ce déséquilibre : le nom ne désigne que **la solution à venir**, sans dire ce qu'elle est." },
            { titre: "En philosophie politique : les contractualistes", t: "Les concepts de *société politique*, de *république* ou de *droit* y sont les solutions des problèmes de l'état de nature : chez Locke (*Second traité*, 1689-1690, § 87), l'individu remet à la communauté son pouvoir naturel de se préserver et de juger ; chez Hobbes (*Léviathan*, 1651, chap. XVII), la république naît pour sortir de la guerre de tous contre tous ; chez Rousseau (*Du contrat social*, 1762, I, 6), « trouver une forme d'association… » est le problème dont le contrat est la solution." },
          ],
        },
        {
          b: "p",
          t: "Les termes ainsi définis **ne rendent pas compte du langage ordinaire** : ils restent pourtant reliés à des situations concrètes (par le vide qu'ils comblent) et peuvent coïncider avec un usage courant.",
        },
        {
          b: "histoire",
          titre: "Hegel : produire le concept avant de le comparer aux usages",
          t: "Hegel (*Principes de la philosophie du droit*, 1820, § 2) refuse que la science philosophique se contente de recueillir les représentations courantes et d'en tirer une définition : le concept doit être **développé de lui-même**, et sa nécessité montrée ; on le confronte ensuite seulement aux usages. C'est l'inverse de la méthode d'Austin, et plus exigeant que la stipulation simple de Popper.",
        },
        { b: "h", t: "Une cousine : l'explication de Carnap" },
        {
          b: "def",
          titre: "explication (Carnap)",
          t: "Rudolf Carnap (*Logical Foundations of Probability*, 1950, §§ 2-3) appelle **explication** le remplacement d'un concept flou de la vie courante (l'*explicandum*) par un concept exact (l'*explicatum*). Elle ne rapporte pas l'usage et ne le décide pas non plus sans contrainte. Quatre critères la jugent : la **similarité** (l'explicatum s'applique là où l'explicandum s'applique clairement), l'**exactitude** (règles précises), la **fécondité** (il sert à énoncer des lois ou des théorèmes) et la **simplicité**.",
        },
        { b: "h", t: "De la définition des termes à la prédication" },
        {
          b: "p",
          t: "Panis passe de la définition des concepts à une description du langage qui en prépare l'usage. Le langage a deux grandes fonctions. La première est de **thématiser, énumérer et distinguer** les objets utiles à une tâche : les termes de la physique des particules (quark, boson, gluon) ou de l'informatique ; on les classe, on les caractérise, on exprime leurs relations. La seconde est de les **combiner** pour dire quelque chose.",
        },
        {
          b: "def",
          titre: "juxtaposition et prédication",
          t: [
            "On combine des termes de deux façons. Par **juxtaposition** ou conjonction (« et », « ou », « + », « × » ou le symbole de la disjonction) : « corbeau et noir » : les termes sont simplement mis côte à côte. Par **prédication** : « le corbeau est noir » : on dit **quelque chose de quelque chose**.",
            "La prédication est une liaison plus forte : Quine (*La poursuite de la vérité*, 1990) y voit, selon Panis, une « immersion » (le corbeau dans le noir) qu'une simple conjonction n'a pas.",
          ],
        },
        {
          b: "p",
          t: "Panis ajoute deux règles. D'abord, une prédication met en relation **exactement deux termes** ; une phrase plus complexe se décompose en prédications binaires. « Socrate court vite » devient « Socrate court » et « la course de Socrate est rapide » : l'adverbe est analysé comme le prédicat d'un événement. Il s'appuie pour cette analyse sur Russell (*Problèmes de philosophie*, 1912) ; l'analyse est voisine de celle que Donald Davidson a proposée en 1967 (« The Logical Form of Action Sentences »), que Panis ne cite pas. La combinaison de termes identiques (« A est A ») est admise.",
        },
        {
          b: "formule",
          f: "∃x(Cx ∧ A(x, socrate) ∧ Rx)",
          legende: "Une lecture à la Davidson : il y a une course ($C$) de Socrate ($A$) et elle est rapide ($R$). Le prédicat « rapide » porte sur l'événement, non sur Socrate : on retrouve les deux prédications binaires de Panis.",
        },
        {
          b: "p",
          t: "Ensuite, **toute prédication prend position et exclut** des prédications concurrentes : « Socrate est mortel » exclut « Socrate est immortel » et « Socrate est un dieu ». On peut la contester de deux façons : **douter** (la forme interrogative « X est-il Y ? » ; la prédication peut même se définir comme la réponse à une question réelle ou potentielle) ou **nier** (« X n'est pas Y », « X ne peut pas être Y », « X ne doit pas être Y »), éventuellement en proposant une autre prédication. La thèse que Panis bâtit sur cette base est celle du chapitre « Prédication et prétention à la validité ».",
        },
        {
          b: "retenir",
          t: [
            "Panis définit par décision (Popper : « qu'entendrons-nous par… ? ») et exige que le concept ait un domaine d'application possible.",
            "Procédé en trois temps : un vide conceptuel, un concept défini par ce vide et sa solution, un nom (arbitraire, emprunté ou forgé).",
            "Carnap : l'explication remplace un concept flou par un concept exact ; critères : similarité, exactitude, fécondité, simplicité.",
            "Hegel exige le contraire de l'inventaire : produire d'abord le concept, le comparer ensuite aux usages.",
            "Les termes servent à distinguer ; on les combine par juxtaposition ou par prédication (binaire, qui exclut des prédications concurrentes).",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "pieges",
      titre: "Les pièges de la définition",
      blocs: [
        {
          b: "p",
          t: "Qu'on décrive ou qu'on décide, une définition ordinaire énumère des **traits**. Dire ce qu'est une *science*, c'est par exemple l'appeler « une connaissance vraie, fondée et universelle ». Cette formule est claire. Elle rencontre pourtant deux pièges, que les cours d'épistémologie mettent en garde.",
        },
        {
          b: "formule",
          f: "∀x(Sx ↔ (Vx ∧ Fx ∧ Ux))",
          legende: "La définition par traits : $S$ « x est une science », $V$ « x est vrai », $F$ « x est fondé », $U$ « x est universel ». Le sens de gauche à droite dit la **nécessité** des traits (ce que le manṭiq appelle *jāmiʿ* : aucun individu du défini n'est laissé de côté) ; le sens de droite à gauche dit leur **suffisance** (*māniʿ* : rien d'extérieur n'entre).",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Piège 1 : les cas limites",
              t: "Il est impossible de décider sans ambiguïté, dans chaque cas, si un élément tombe sous la définition. Une connaissance vraie, fondée, mais qui ne vaut que pour une vallée : est-elle « universelle », donc une science ? Chaque trait est lui-même **vague**, et leur conjonction l'est plus encore. Même si l'objet semble avoir tous les traits, l'hésitation demeure. Le vague et le paradoxe du tas sont traités dans le chapitre « Le vague et les degrés » de la logique « Logique floue ».",
            },
            {
              titre: "Piège 2 : les traits ne sont pas toujours tous présents",
              t: "On emploie souvent le mot **sans exiger** tous les traits : on appelle science une connaissance vraie et fondée mais non universelle, et personne n'y trouve à redire. La définition est alors trop étroite (non *jāmiʿ*) pour l'usage réel. La section suivante montre que cette expérience est le point de départ de Wittgenstein.",
            },
            {
              titre: "Piège 3 : l'homonymie masquée",
              t: "Un mot peut avoir plusieurs sens sans rapport (voir l'exemple de « valide » dans la section sur Austin). On cherche une définition unique là où il faut en donner plusieurs, ou l'on glisse de l'une à l'autre en cours de raisonnement. Le manṭiq nomme cette faute (voir « La définition », fautes de définition).",
            },
            {
              titre: "Piège 4 : le glissement de la description à la prescription",
              t: "Une définition qui prétend rapporter l'usage mais décide en secret (la définition persuasive) fait passer un choix pour un fait. Popper en tire une règle : annoncer qu'on stipule.",
            },
            {
              titre: "Piège 5 : le paradoxe de l'analyse",
              t: "Si l'analyse « un frère est un fils du même père et de la même mère » donne le **même sens** que « frère », elle est triviale ; si elle ne le donne pas, elle est **incorrecte**. Le dilemme, posé par Cooper H. Langford à propos de G. E. Moore (1942), oblige à dire en quoi une analyse peut être à la fois exacte et instructive.",
            },
          ],
        },
        {
          b: "piege",
          titre: "croire qu'un cas qui a tous les traits tombe forcément sous le mot",
          t: "Un objet possède tous les traits de la définition : doit-on toujours admettre qu'il tombe sous le terme ? **Non**, dans l'usage ordinaire : les traits sont vagues et la décision d'application ne se réduit pas à vérifier une liste. Ne confonds pas ce constat avec une critique logique : *si* les traits sont précis et la définition vraie, l'application est forcée (voir exercice).",
        },
        {
          b: "retenir",
          t: [
            "Une définition par traits peut échouer dans les deux directions : cas limites (suffisance douteuse) et mot employé sans tous les traits (nécessité douteuse).",
            "S'y ajoutent l'homonymie masquée, le glissement de la description à la prescription et le paradoxe de l'analyse.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "wittgenstein",
      titre: "Signification et usage (Wittgenstein)",
      blocs: [
        {
          b: "p",
          t: "Ludwig Wittgenstein (1889-1951) a écrit deux philosophies du langage, et la seconde s'oppose à la première. Le *Tractatus logico-philosophicus* (1921) faisait de la proposition une image du fait ; le langage avait une forme logique cachée, à découvrir. Les *Recherches philosophiques* (publiées en 1953, après sa mort) renoncent à cette idée : pour comprendre un mot, on regarde ce qu'on en fait. Le *Tractatus* est présenté dans le chapitre « Le langage et le signe » ; on s'attache ici aux *Recherches*.",
        },
        {
          b: "histoire",
          titre: "le changement de pensée",
          t: [
            "Dans le *Tractatus*, la logique tient une place médiane, un peu précaire, entre le langage et le monde : elle garantit que la proposition peut être l'image d'un fait. Dans les *Recherches*, Wittgenstein abandonne l'idée d'une logique cachée sous le langage et d'une essence de la proposition (§ 108, § 97). Le langage n'a pas l'unité formelle qu'il imaginait ; il forme une **famille** de structures plus ou moins apparentées, et ses règles ne viennent pas d'un modèle logique extérieur : elles sont celles de nos pratiques.",
            "Nana Last (*Wittgenstein's House*, 2008) résume ainsi l'évolution : dans le *Tractatus*, la logique **médiatise** le langage et le monde ; dans les *Recherches*, le langage tire son exactitude de ses propres règles, dans le temps et dans l'espace de son emploi. La grammaire, c'est-à-dire l'ensemble des règles d'emploi, devient le cadre de ce qui a un sens.",
          ],
        },
        { b: "h", t: "L'image augustinienne et l'impasse de l'ostension" },
        {
          b: "p",
          t: "Les *Recherches* s'ouvrent sur un passage des *Confessions* d'Augustin (I, 8) : l'enfant apprendrait à parler quand les adultes nomment un objet en le montrant. Wittgenstein (§ 1) en tire une **image du langage** : les mots sont des noms, et leur sens est l'objet pour lequel ils tiennent. Il l'éprouve sur un cas simple : un marchand à qui l'on tend un papier « cinq pommes rouges ». Que fait-il du mot « cinq » ? Que fait-il de « rouge » ? On ne les montre pas comme on montre la pomme : on les **emploie** dans une pratique (compter, comparer à un échantillon).",
        },
        {
          b: "def",
          titre: "définition ostensive",
          t: "Une **définition ostensive** explique un mot en montrant ce qu'il désigne : « ça, c'est *jaune* ». Wittgenstein (§§ 28-30) montre qu'elle peut toujours s'interpréter de plusieurs façons : je montre un citron en disant « jaune » ; l'élève comprend-il la **couleur**, la **forme**, le **fruit**, le **nom propre** de cet objet ? Il faut déjà savoir quelle sorte de mot on explique : « la place est préparée » dans le langage. L'ostension suppose donc une pratique ; elle ne la fonde pas.",
        },
        { b: "h", t: "La signification, c'est l'usage" },
        {
          b: "def",
          titre: "la signification comme usage",
          t: "Pour Wittgenstein (*Recherches philosophiques*, § 43), dans une grande classe de cas, sinon dans tous, la **signification** d'un mot est son **emploi dans le langage**. Le sens n'est ni l'objet désigné, ni une image mentale, ni une essence. Il n'est pas fixé une fois pour toutes : selon le contexte, des infléchissements se produisent, parce que ce ne sont pas les mêmes traits qui sont activés. Les dictionnaires retiennent les acceptions les plus consacrées, et n'éclairent que les possibilités à l'intérieur du discours.",
        },
        {
          b: "p",
          t: "La thèse s'oppose à la **théorie référentielle** (le sens est ce que le mot désigne) et à la théorie **du sens comme idée** dans l'esprit (voir le chapitre « Sens, référence, vérité et signification » pour Frege, Russell et Kripke). Pour la logique, elle a une conséquence : un mot peut avoir plusieurs sens selon son contexte d'emploi (voir, dans le manṭiq, le chapitre « Concept et jugement » pour l'homonymie et l'ambiguïté des termes).",
        },
        {
          b: "def",
          titre: "jeu de langage, forme de vie",
          t: [
            "Un **jeu de langage** (*Sprachspiel*, §§ 7 et 23) est un ensemble formé d'un langage et des activités qu'il tisse : donner des ordres et agir selon eux, décrire un objet, rapporter un événement, faire une conjecture, raconter une histoire, remercier, prier. Il y en a des quantités innombrables ; ils ne se réduisent pas à un seul, qui serait décrire.",
            "Parler un langage fait partie d'une **forme de vie** (§ 19, § 23), c'est-à-dire d'un ensemble de pratiques, de réactions et d'accords sans lesquels les mots n'auraient pas de sens.",
          ],
        },
        {
          b: "piege",
          titre: "« Alors tout est relatif, chacun joue son jeu »",
          t: "Wittgenstein n'affirme pas que n'importe quel emploi est aussi bon qu'un autre. Un jeu de langage a des règles, que l'on peut suivre ou violer ; c'est même ce qui fait la **normativité** du sens. Ce qu'il refuse, c'est d'en chercher le fondement hors de la pratique.",
        },
        {
          b: "rem",
          titre: "un parallèle dans l'uṣūl al-fiqh : waḍʿ, istiʿmāl, ḥaml",
          t: "Les juristes-théologiens de l'islam distinguent depuis longtemps trois niveaux. Le **waḍʿ** est l'institution d'un mot pour un sens (l'assignation initiale) ; l'**istiʿmāl** est l'emploi effectif du mot par un locuteur ; le **ḥaml** est l'interprétation de l'énoncé par l'auditeur, qui le comprend comme visant tel sens. La thèse de Wittgenstein déplace le centre de gravité du premier niveau vers le deuxième : ce qu'un mot signifie se lit dans son istiʿmāl, non dans un acte originaire d'assignation. Al-ʿAḍud al-Ījī a consacré à ces questions une *Risāla* sur la science du waḍʿ.",
        },
        { b: "h", t: "Contre la définition par traits communs : la ressemblance de famille" },
        {
          b: "p",
          t: "Qu'est-ce qu'un jeu ? Si tout jeu a un trait commun, une définition par genre et différence suffira. Wittgenstein (§§ 66-67) invite à regarder au lieu de penser : « *Don't think, but look* ». Il y a les jeux de plateau, de cartes, de balle, les jeux olympiques, la ronde des enfants. Tous sont-ils *amusants* ? Les échecs ne le sont pas toujours. Y a-t-il toujours gagnant et perdant ? Non (la patience, la ronde). Y a-t-il de la chance ? Dans les échecs, non. Le résultat : une **suite de ressemblances qui se recoupent et se croisent**, non un trait commun à tous.",
        },
        {
          b: "def",
          titre: "ressemblance de famille (Familienähnlichkeit)",
          t: [
            "Des choses rangées sous un même mot peuvent n'avoir **aucun trait unique commun**, mais un réseau de ressemblances partielles, comme les traits des membres d'une famille (la taille, les yeux, le nez, la démarche) : tel membre ressemble à tel autre par les yeux, à un troisième par la démarche. Wittgenstein compare le concept à un **fil** formé de fibres qui se chevauchent : aucune ne court sur toute la longueur, et c'est pourtant un seul fil (§ 67).",
            "Cela s'oppose à la définition par genre et différence, qui suppose des conditions **nécessaires et suffisantes**. Une définition explicite ne fournit **jamais** le répertoire de conditions qui fixerait pour toujours le sens.",
          ],
        },
        {
          b: "p",
          t: "Wittgenstein en tire une conséquence sur les frontières (§§ 68-71). Un concept aux contours flous est-il encore un concept ? Frege l'aurait nié : un concept doit délimiter strictement ce qui tombe sous lui. Wittgenstein répond que nous n'avons pas toujours besoin de frontière précise, et que nous pouvons en **tracer une pour un besoin particulier** (§ 69). On retrouve, dans la vie des mots, la définition précisante et la stipulation de la première section : la ressemblance de famille dit ce que sont les usages ; la stipulation, ce qu'on peut en faire.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le prolongement cognitif : prototype", t: "Eleanor Rosch et Carolyn Mervis (« Family Resemblances », *Cognitive Psychology*, 1975) montrent expérimentalement que nos catégories s'organisent autour de **prototypes** : un moineau est un meilleur oiseau qu'un pingouin. La psychologie rejoint Wittgenstein contre la vue classique des conditions nécessaires et suffisantes." },
            { titre: "Une résistance : Suits", t: "Bernard Suits (*The Grasshopper*, 1978) soutient pourtant qu'un jeu est une « tentative volontaire de surmonter des obstacles inutiles », définition que Wittgenstein aurait contestée mais qui montre qu'une définition par traits n'est pas toujours impossible." },
            { titre: "Une voisine du manṭiq : le mushakkik", t: "Le terme **à gradation** (*mushakkik*, voir « Concept et jugement ») s'applique à ses cas selon l'antériorité ou l'intensité, mais garde **un** sens commun. Ce n'est donc pas une ressemblance de famille : il y a une fibre qui court sur toute la longueur du fil." },
          ],
        },
        { b: "h", t: "Suivre une règle" },
        {
          b: "p",
          t: "Si le sens est un usage, et si l'usage est fait de règles, encore faut-il dire ce que c'est que suivre une règle. Wittgenstein pose le problème dans les §§ 185-242 des *Recherches*, et c'est l'un des arguments les plus discutés de la philosophie du XXᵉ siècle.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une règle ne détermine pas **à elle seule** son application : toute application peut s'accorder avec elle sous une interprétation (§ 198, § 201).",
            "Si une seconde règle R₂ doit dire comment appliquer R₁, il faut une troisième R₃ pour appliquer R₂, et ainsi de suite : **régression** à l'infini.",
            "Si rien ne détermine l'application, elle est arbitraire et la règle perd sa **normativité** : tout, alors, peut passer pour s'y conformer ou la contredire (§ 201).",
            "Donc suivre une règle n'est pas un **acte d'interprétation** : c'est une **pratique**, un usage partagé, qui se manifeste dans nos façons de dire « c'est conforme » et « ce n'est pas conforme » (§ 202).",
          ],
        },
        {
          b: "histoire",
          titre: "Lewis Carroll : ce que la tortue dit à Achille (1895)",
          t: "Lewis Carroll (« What the Tortoise Said to Achilles », *Mind*, 1895) met la même régression à propos de l'inférence. Achille a posé A et « si A alors B ». La tortue lui demande de l'obliger à accepter B. Il ajoute alors la prémisse « si A et si A → B, alors B » : la tortue en demande une autre, et ainsi de suite. **Une règle d'inférence ne peut pas devenir une prémisse sans régression.**",
        },
        {
          b: "argument",
          premisses: ["Fa", "∀x(Fx → Gx)"],
          conclusion: "Ga",
          legende: "Le modus ponens (ici sous sa forme quantifiée) est la règle qu'Achille voudrait faire accepter. La tortue accorde les prémisses, mais réclame un nouvel énoncé pour autoriser le pas qui mène à la conclusion. Ce pas ne se justifie pas en ajoutant des lignes : il se **fait**.",
        },
        {
          b: "histoire",
          titre: "Kripke : la quaddition (1982)",
          t: [
            "Saul Kripke (*Wittgenstein on Rules and Private Language*, 1982) en tire une version frappante. Tu as toujours additionné, et jamais avec un nombre supérieur ou égal à 57. Qui te dit que ton « plus » ne veut pas dire **quus** : x quus y = x + y si x et y sont inférieurs à 57, sinon 5 ? Aucun fait de ton passé, ni mental ni comportemental, ne tranche. Kripke conclut que la signification pose un **problème sceptique**, et propose une « solution sceptique » : on ne peut dire ce que signifie un mot que par la pratique d'une communauté qui l'accepte ou le corrige.",
            "Cette lecture est très contestée. Gordon Baker et Peter Hacker (*Scepticism, Rules and Language*, 1984) et John McDowell (« Wittgenstein on Following a Rule », 1984) soutiennent que Wittgenstein ne souscrit à aucune forme de scepticisme : ce que montre le paradoxe, c'est qu'il existe une manière de suivre une règle qui **n'est pas une interprétation**.",
          ],
        },
        { b: "h", t: "Que devient la définition ?" },
        {
          b: "p",
          t: "Si le sens est l'usage, une définition ne peut être qu'un **résumé**, utile et révisable, de ce qu'on fait avec le mot. Aucune formule n'épuise l'usage ; on s'exerce à employer le mot dans ses contextes et à voir ce qu'il qualifie. Des critiques font cependant remarquer qu'une théorie de l'usage doit expliquer comment on comprend des phrases **nouvelles** (compositionnalité) et comment l'usage de deux locuteurs peut différer sans que la référence diffère (voir le chapitre « Sens, référence, vérité et signification »). La pensée de Wittgenstein a été prolongée par les théories **inférentialistes** (Wilfrid Sellars, Robert Brandom, *Making It Explicit*, 1994) et par la théorie de l'usage de Paul Horwich (*Meaning*, 1998).",
        },
        { b: "h", t: "Une méthode pratique : l'antonyme" },
        {
          b: "p",
          t: "La maîtrise de l'emploi d'un terme s'acquiert en fréquentant ses contextes et les choses qu'il qualifie. Une question utile : **à quel terme le mot s'oppose-t-il ici ?** Un terme a autant d'acceptions que d'oppositions possibles à des antonymes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Science / opinion", t: "Le trait activé est le **certain** contre le douteux." },
            { titre: "Science / art", t: "Le trait activé est la **théorie** contre la pratique." },
            { titre: "Science / croyance", t: "Le trait activé est la **raison** contre la foi." },
            { titre: "Science / pseudo-science", t: "Le trait activé est la **méthode contrôlée** contre l'imitation de la méthode." },
          ],
        },
        {
          b: "histoire",
          titre: "Austin : le mot qui porte la culotte",
          t: "Austin (*Sense and Sensibilia*, 1962) remarque qu'avec un mot comme « réel », c'est l'emploi **négatif** qui commande : on comprend « réel » en apprenant ce qu'on exclut en le disant (un faux, un leurre, un rêve, un reflet). Selon le contraire envisagé, le sens du mot se déplace : c'est la même idée que l'antonyme.",
        },
        {
          b: "retenir",
          t: [
            "Le second Wittgenstein : la signification est, dans une grande classe de cas, l'emploi du mot dans un jeu de langage, au sein d'une forme de vie.",
            "L'ostension ne fonde pas la signification : elle est interprétable de plusieurs manières et suppose une pratique.",
            "Ressemblance de famille : pas de trait commun, un réseau de ressemblances qui se recoupent ; on peut tracer une frontière pour un besoin particulier.",
            "Suivre une règle : une règle ne dicte pas son application ; chercher une règle de plus donne une régression ; c'est une pratique partagée (Carroll, Kripke et ses critiques).",
            "Préciser un mot : chercher ce à quoi il s'oppose dans le contexte.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "maxime",
      titre: "Maxime pragmatique",
      blocs: [
        {
          b: "p",
          t: "Une autre façon de répondre à « que veut dire ce mot ? » consiste à demander : « qu'est-ce que cela change ? ». C'est la maxime de Peirce. Le chapitre « Sens, référence, vérité et signification » (section « Vérité, « vrai » et acceptabilité ») la mentionne à propos de la théorie pragmatiste de la vérité. Ici, on la considère comme **méthode de clarification** des idées, et on la rapporte à l'usage qu'en fait Panis.",
        },
        {
          b: "histoire",
          titre: "Charles S. Peirce (1839-1914)",
          t: "Peirce publie « Comment rendre nos idées claires » (*Popular Science Monthly*, 1878), deuxième d'une série d'articles sur la logique de la science. Il s'y attaque à une idée simple : comment sait-on qu'on **comprend** une idée ? Il reprendra la maxime en 1905 dans « What Pragmatism Is » et renommera sa position « pragmaticisme » pour la distinguer de celle de William James, qui l'avait popularisée en 1898.",
        },
        { b: "h", t: "Trois degrés de clarté" },
        {
          b: "cartes",
          items: [
            { titre: "1. La familiarité", t: "On est à l'aise avec une idée : on l'emploie sans hésiter, on la reconnaît. C'est la clarté de celui qui parle sa langue maternelle. Elle n'apprend rien sur l'idée et permet d'énormes confusions." },
            { titre: "2. La distinction", t: "On sait **définir** l'idée, par une analyse de ses éléments : c'est la clarté des logiciens et des cartésiens. Peirce la juge utile, mais elle ne dit pas à quoi sert la définition." },
            { titre: "3. L'effet pratique", t: "Considère quels effets, pouvant avoir des conséquences pratiques, tu conçois que l'objet de ton idée ait : ta conception de ces effets est **toute** ta conception de l'objet." },
          ],
        },
        {
          b: "ex",
          titre: "le diamant et la dureté",
          t: "Qu'est-ce que dire d'un diamant qu'il est **dur** ? Cela veut dire qu'il ne sera rayé par aucun autre corps. Imagine un diamant qui se désagrège dans le feu avant d'avoir été touché : était-il dur ? Peirce note que la question est alors de pure **nomenclature** : tout ce qui compte, ce sont les épreuves qu'il aurait subies. Le sens de « dur » est un ensemble de conditionnels : *si* on le frottait, il ne se rayerait pas.",
        },
        {
          b: "ex",
          titre: "la transsubstantiation",
          t: "Peirce emploie aussi l'exemple de l'eucharistie : si le vin consacré garde toutes les propriétés sensibles du vin, que signifie qu'il est devenu autre chose ? Sa conclusion est qu'une différence qui ne peut en rien se manifester n'en est pas une, du point de vue de la signification. La tradition islamique rencontre des questions comparables (par exemple celle de savoir si des qualifications verbales sur Dieu, indiscernables dans leurs effets, désignent des réalités distinctes) : la maxime les met à l'épreuve.",
        },
        { b: "h", t: "Ce que la maxime permet" },
        {
          b: "p",
          t: "Pour qui l'adopte, un concept inapplicable ou inutile n'a pas de signification : il n'y a, comme le dit Rorty, rien à comprendre sous le concept de X en dehors des usages du mot « X ». Toute différence conceptuelle doit se traduire par une différence dans la pratique. Panis s'en sert pour demander ce que le concept de « validité universelle » ajoute à l'usage. La maxime se rapproche ainsi de la thèse de Wittgenstein (le sens, c'est l'usage), avec un déplacement : Wittgenstein décrit l'usage **présent**, Peirce regarde les **conséquences concevables**.",
        },
        {
          b: "piege",
          titre: "ne pas la confondre avec le principe de vérification",
          t: "Le positivisme logique en a fait un critère de sens (un énoncé non vérifiable est dépourvu de sens ; voir le chapitre « Sens, référence, vérité et signification »). Peirce, lui, raisonne sur les effets **concevables**, sous forme de conditionnels, et ne s'en sert pas d'abord pour condamner des énoncés. Il lui arrive pourtant d'annoncer que la maxime dissoudra bien des propositions de la métaphysique : les deux filiations sont proches, sans être identiques.",
        },
        {
          b: "rem",
          titre: "les objections classiques",
          t: "On reproche à la maxime son flou (quel effet est « pratique » ?), sa portée (le passé lointain, la douleur d'autrui, des vérités mathématiques sans effet observable) et son statut (l'énoncé de la maxime a-t-il lui-même des conséquences pratiques ?). Peirce répond en élargissant les effets aux **conditionnels contrefactuels** et aux habitudes d'action ; ses successeurs ont montré que cette réponse ne règle pas toutes les difficultés.",
        },
        {
          b: "retenir",
          t: [
            "Peirce (1878) : trois degrés de clarté, la familiarité, la distinction (la définition) et l'effet pratique concevable.",
            "La maxime clarifie un concept en le rapportant à des conditionnels sur ce qu'on observerait ou ferait.",
            "Elle est parente de la thèse de l'usage, mais regarde les conséquences ; elle n'est pas le principe de vérification des positivistes.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "autonymes",
      titre: "Autonymes et analyse du langage",
      blocs: [
        {
          b: "p",
          t: "Une partie de la philosophie du langage consiste à parler **des mots** plutôt que **des choses**. Dès qu'on définit, on parle d'un mot : « *célibataire* signifie homme non marié » est un énoncé sur un mot. Cela soulève une difficulté de forme : comment le mot peut-il être à la fois le sujet de la phrase et la chose dont on parle ?",
        },
        {
          b: "def",
          titre: "autonyme",
          t: [
            "Un **autonyme** est un mot ou une expression employé pour **se désigner lui-même** : dans « *Paris* a cinq lettres », « *Paris* » ne désigne pas la ville mais le mot. Le terme est de Rudolf Carnap (*Logische Syntax der Sprache*, 1934), repris en linguistique par Josette Rey-Debove (*Le métalangage*, 1978).",
            "C'est ce que la logique appelle la **mention**, par opposition à l'**emploi** (ou usage), et ce que les scolastiques nommaient la **supposition matérielle** (par exemple chez Pierre d'Espagne et Guillaume d'Ockham). Le chapitre « Raisonner, argumenter, valider » (logique « Logique propositionnelle ») explique l'usage et la mention, et le chapitre « Tarski et la hiérarchie des langages » (logique « Paradoxes et vérité ») montre leur rôle dans la définition de la vérité : on n'y revient pas ; on regarde ici ce qu'ils apportent à la philosophie du langage.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Les marques de la mention", t: "Les guillemets (« “chat” a quatre lettres »), l'italique, ou une formule explicite (« le mot *chat* », « le terme de *validité* »). Dans le langage parlé, c'est le contexte qui décide ; d'où la confusion fréquente." },
            { titre: "Pourquoi il y en a partout", t: "Toute définition nominale, tout dictionnaire, toute discussion sur le sens d'un mot, toute citation sont des autonymes. Définir *stipulativement* est un acte sur un mot ; définir *lexicalement* est un énoncé sur un mot." },
            { titre: "La montée sémantique", t: "Carnap (*Syntaxe logique*, 1934) distingue le mode **matériel** (« la lune est une chose ») et le mode **formel** (« “lune” est un mot-chose »). Quine (*Le mot et la chose*, 1960) parle de **montée sémantique** : quand une dispute sur les choses piétine, on passe à une discussion sur les mots qui les désignent. Elle est le geste habituel de l'analyse du langage." },
          ],
        },
        { b: "h", t: "Parménide, premier analyste du langage ?" },
        {
          b: "p",
          t: "Parménide d'Élée (VIᵉ-Vᵉ siècle av. J.-C.) est le plus ancien penseur grec dont le poème nous soit en partie parvenu. Pour son lecteur Sachot, il aurait été aussi l'un des premiers à **analyser le langage** : il isole dans la chaîne parlée des formes (des autonymes) pour les examiner en elles-mêmes, rapproche des formes (fragments III et VI) et réfléchit aux **modes verbaux** (indicatif, infinitif, participe). Ses successeurs, dit-il, n'auraient pas compris la démarche ; il faudra attendre Abélard et l'époque moderne. C'est une **interprétation**, qu'il faut présenter comme telle ; elle suppose qu'on lise dans le poème une réflexion grammaticale que le texte n'énonce pas.",
        },
        {
          b: "def",
          titre: "« est » (esti) et « ne pas être » (mè einai)",
          t: "*Esti* est la troisième personne de l'indicatif présent du verbe « être » : le grec en tire l'expression de l'**existence**. L'**infinitif** *einai* (avec la négation *mè*, « ne saurait être ») est le mode verbal d'une intelligence qui saisit le réel ou croit le saisir. Dans le poème, deux « voies » s'opposent : celle qui dit « est » (et qu'il ne se peut pas ne pas être), et celle qui dit « n'est pas » : Parménide rejette la seconde (fragment 2 selon la numérotation de Diels et Kranz).",
        },
        {
          b: "p",
          t: "Sachot lit l'argument suivant. Il est ici reconstruit :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "« Est », à l'indicatif, dit d'un sujet, **constate une réalité**.",
            "« N'est pas est », ou « le non-être est », attribue l'existence à ce qui n'existe pas.",
            "Donc l'énoncé « ce qui n'est pas est » est **impossible** comme constat.",
            "Donc le principe d'inexistence ne peut pas être formulé comme un constat : on ne peut pas **dire** ce qui n'est pas comme on dit ce qui est.",
          ],
        },
        {
          b: "argument",
          premisses: ["∀x(Cx → Ex)", "∀x(Nx → ¬Ex)"],
          conclusion: "∀x(Cx → ¬Nx)",
          legende: "Reconstruction : $C$ « x est ce dont un énoncé constate qu'il est », $E$ « x existe », $N$ « x est le non-être ». Si ce dont on constate qu'il est existe, et si le non-être n'existe pas, alors rien de ce qu'on constate comme étant n'est le non-être.",
        },
        {
          b: "p",
          t: "La question reste ouverte : « il y a » est-il un prédicat comme les autres ? Voir le chapitre « L'existence est-elle un prédicat ? » de la logique « Logique libre », où l'argument ontologique et les noms sans référent sont discutés.",
        },
        { b: "h", t: "Le simple nom : un terme sans réalité" },
        {
          b: "p",
          t: "Un infinitif qui ne correspond à aucune réalité n'est qu'un **mot**. Parménide l'écrit (fragment 8, vers 38-39) : toutes les choses que les mortels ont établies, croyant qu'elles étaient vraies, ne seront qu'un **nom**. Sachot y voit le « concept » pur, sans correspondant dans le réel, sans que Parménide ait le mot de « concept ». C'est la notion de **terme vide**, que la logique libre traite dans le chapitre « Les présupposés d'existence » de la logique « Logique libre », et que Frege nomme un terme sans dénotation (voir « Sens, référence, vérité et signification »).",
        },
        {
          b: "p",
          t: "Le Coran connaît cette critique des noms sans réalité. Il l'adresse à ceux qui ont donné des noms à des divinités qui n'ont pas d'existence ni d'autorité.",
        },
        {
          b: "ex",
          titre: "des noms sans preuve (Coran, sourate al-Najm)",
          t: [
            "إِنْ هِىَ إِلَّآ أَسْمَآءٌ سَمَّيْتُمُوهَآ أَنتُمْ وَءَابَآؤُكُم مَّآ أَنزَلَ ٱللَّهُ بِهَا مِن سُلْطَٰنٍ إِن يَتَّبِعُونَ إِلَّا ٱلظَّنَّ وَمَا تَهْوَى ٱلْأَنفُسُ وَلَقَدْ جَآءَهُم مِّن رَّبِّهِمُ ٱلْهُدَىٰٓ (sourate al-Najm, 53:23)",
            "Traduction : « Ce ne sont là que des noms que vous avez forgés, vous et vos pères, et dont Dieu n'a fait descendre aucune preuve. Ils ne suivent que la conjecture et ce que désirent les âmes, alors que la guidance leur est venue de leur Seigneur. »",
          ],
        },
        {
          b: "p",
          t: "Le verset sépare le **nom** (*ism*) de ce qui devrait lui correspondre, et exige une **preuve** (*sulṭān*) : un mot ne suffit pas à garantir qu'il y a quelque chose. L'idée est la même que celle du « simple nom » de Parménide, sans que la parenté historique soit à chercher : il s'agit de la distinction entre un nom et sa dénotation. La théologie a élargi le débat à la relation du nom et du nommé : l'acte de nommer (*tasmiya*), le nom (*ism*) et le nommé (*musammā*) sont-ils une seule chose ? Les ashʿarites refusent de répondre en bloc et distinguent les noms divins selon qu'ils signifient l'essence, un attribut ou un acte (voir « Noms divins et véracité de la parole divine » dans le chapitre « Sens, référence, vérité et signification »).",
        },
        {
          b: "retenir",
          t: [
            "L'autonyme (mention) est un mot qui se désigne lui-même ; toute définition de nom, toute discussion sur le sens est faite d'autonymes.",
            "L'analyse du langage procède par montée sémantique : on remplace une question sur les choses par une question sur les mots.",
            "Parménide (selon Sachot, comme interprétation) : « n'est pas est » ne peut s'énoncer comme un constat ; ce qui ne correspond à aucune réalité n'est qu'un nom.",
            "Le Coran (53:23) critique des noms qui n'ont ni réalité ni preuve ; la théologie y ajoute la question du nom et du nommé.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "specialise",
      titre: "Vocabulaires spécialisés et néologisme",
      blocs: [
        {
          b: "p",
          t: "Chaque discipline, chaque métier, chaque école crée ses mots. Cette tendance est un fait, et un problème : elle protège la précision, mais elle rend les textes fermés à ceux qui n'en ont pas la clé.",
        },
        { b: "h", t: "Le jargon : précision ou hermétisme ?" },
        {
          b: "p",
          t: "Un vocabulaire technique est d'abord une **condition de précision**. Edmond Goblot (1858-1935), logicien français, auteur d'un *Traité de logique* (1918), rappelle que les médecins, les architectes ou les fauconniers ont chacun un vocabulaire qu'un profane ne comprend pas, et que personne n'y voit de mal. Pourquoi la philosophie ferait-elle exception ? L'argument a une limite : une langue de spécialistes protège aussi des critiques, et son hermétisme peut dissimuler l'absence de contenu. Kant, dans la *Critique de la raison pure* (A 312 / B 368-369), juge qu'on ne doit pas forger de mot nouveau quand la langue en possède déjà un qui convient, car créer des mots est une manière de prétendre légiférer sur la langue.",
        },
        {
          b: "ex",
          titre: "« géographie » : un mot savant qui masque un désaccord",
          t: "Le mot vient du grec *gê* (« terre ») et *graphein* (« écrire », « décrire ») : Ératosthène passe pour l'avoir forgé. Il crée une distance avec la langue quotidienne (un « géographe » serait alors un dessinateur de terre) et masque l'absence de consensus sur ce que fait la discipline. L'imprécision permet d'étendre le mot à tout ce que l'on fait. C'est un cas de **jeu de langage savant** opposé au jeu de langage ordinaire, au sens de la section sur Wittgenstein.",
        },
        { b: "h", t: "Deux sortes de lexiques" },
        {
          b: "cartes",
          items: [
            { titre: "Le lexique analytique", t: "Modèle : André Lalande (1867-1963), *Vocabulaire technique et critique de la philosophie* (1926). Il **distingue** plusieurs acceptions d'un même radical : *savoir*, par exemple, comme **acte** (je sais) ou comme **objet** (le savoir d'une époque). La distinction est celle du savoir propositionnel traité dans la logique « Logique épistémique ». Le lexique analytique sépare." },
            { titre: "Le lexique évocateur", t: "L'auteur du *Vocabulaire de métaphysique moderne* (Jean Alphonse, 2004) choisit une autre voie : **rapprocher** des termes d'une même famille sans les dire synonymes (*univers*, *cosmos*, *monde*, *Ouranos*). Il évoque un champ plutôt qu'il ne définit. Le lexique évocateur rapproche." },
          ],
        },
        { b: "h", t: "Principe pragmatique et clarté asymétrique" },
        {
          b: "p",
          t: "Alphonse énonce un principe d'allure pragmatique : une idée est **plus claire pour qui l'énonce que pour son interlocuteur**, et sa signification dépend du contexte et de la **proximité intellectuelle** entre les deux. Ce qu'un spécialiste trouve évident ne l'est pas pour le lecteur, parce que le contexte qui lui donne son sens n'est pas partagé : c'est le principe de Wittgenstein appliqué à la communication. Pour cet auteur aussi, le contexte d'emploi donne leur signification aux mots, et les dictionnaires n'éclairent que les possibilités à l'intérieur du discours.",
        },
        { b: "h", t: "Les termes multi-ordinaux" },
        {
          b: "p",
          t: "Alphonse parle de termes **multi-ordinaux**, qui évoquent plusieurs niveaux d'abstraction à la fois et qu'il juge difficiles à mouler dans les langues naturelles : par exemple « conscience » comme conscience d'un objet et comme conscience de cette conscience. C'est un terme propre à cet auteur. Il rappelle la hiérarchie des langages de Tarski (chapitre « Tarski et la hiérarchie des langages ») : un mot du langage ordinaire peut jouer à plusieurs étages. Le glossaire du chapitre « Vocabulaire sémantique et sémiotique » le définit plus complètement.",
        },
        { b: "h", t: "Néologisme et dérive du sens" },
        {
          b: "p",
          t: "Un mot change de sens avec le temps. *Fauve* a d'abord désigné une couleur (jaune roux), puis les bêtes de cette couleur, puis les grands carnassiers, puis la sauvagerie en général. En 1905, un critique, Louis Vauxcelles, voyant des tableaux aux couleurs vives exposés au Salon d'Automne, parle de « Donatello chez les fauves » : le mot, employé en plaisantant, est devenu le nom d'une école, le **fauvisme**. Les causes et les formes du changement de sens sont étudiées dans le chapitre « Le mot, l'idée et le changement de sens (linguistique) ».",
        },
        {
          b: "def",
          titre: "le dilemme du néologisme",
          t: "Pour dire une idée nouvelle, deux voies s'ouvrent. **Forger un mot** : il n'a, avant l'usage, **que peu de charge sémantique** ; il faut le définir, et son opacité peut gêner. **Réemployer un mot connu** : il porte son histoire et ses connotations, et appliqué à l'idée nouvelle, il **dérive**. Dans les deux cas, le sens se fixe par l'usage qu'on en fait.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Mot forgé : l'entropie", t: "Rudolf Clausius (1865) construit *Entropie* sur le grec *tropē* (« transformation ») en le rapprochant d'*énergie*. Le nom n'a aucun sens avant que la théorie le lui donne." },
            { titre: "Mot emprunté à la littérature : le quark", t: "Murray Gell-Mann (1964) nomme *quark* une particule hypothétique, d'après une phrase de *Finnegans Wake* de James Joyce. Le mot a aussitôt un sens technique et aucun autre." },
            { titre: "Mot ancien, sens nouveau : l'ordinateur", t: "En 1955, IBM France demande à Jacques Perret un nom français pour ses machines. Il propose *ordinateur*, mot ancien de la langue religieuse (Dieu « ordinateur » du monde), qui évoque l'ordre. Le sens ancien s'efface, mais le mot garde une trace de l'idée d'ordre." },
            { titre: "Mot réemployé par la loi : les termes sharʿiyya", t: "Les juristes de l'islam discutent si le Législateur a créé, pour des termes comme *ṣalāt* ou *zakāt*, des sens **nouveaux** (une « ḥaqīqa sharʿiyya »), ou employé les mots dans leur sens ordinaire en y ajoutant des conditions. La question est celle du néologisme appliqué à un vocabulaire sacré. Elle fait partie de la distinction plus large entre ḥaqīqa lughawiyya, sharʿiyya et ʿurfiyya (sens établi par la langue, par la Loi, par l'usage)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Un vocabulaire technique est une condition de précision (Goblot) ; il peut aussi être hermétique ou masquer un désaccord.",
            "Lalande : lexique analytique (sépare les acceptions) ; Alphonse : lexique évocateur (rapproche des termes d'une même famille).",
            "Le sens dépend du contexte, et une idée est plus claire pour qui l'énonce que pour son interlocuteur.",
            "Néologisme : mot forgé (peu de charge avant l'usage) ou mot réemployé (dérive du sens) ; dans les deux cas, l'usage fixe le sens.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ───────── niveau 1
    {
      id: "chat-autonyme",
      niveau: 1,
      notions: ["autonyme"],
      type: "qcm",
      question: "Dans laquelle de ces phrases le mot « chat » est-il employé comme autonyme, c'est-à-dire pour se désigner lui-même ?",
      options: [
        o("Le chat dort sur le canapé.", "Ici le mot désigne l'animal : il est employé, non mentionné."),
        o("« Chat » a quatre lettres.", "On parle du mot lui-même : c'est un autonyme (mention).", true),
        o("Mon chat est un mammifère.", "Le mot désigne un animal, non lui-même."),
        o("Un chat noir a traversé la route.", "Là encore, le mot désigne un animal."),
      ],
    },
    {
      id: "lexicale-qcm",
      niveau: 1,
      notions: ["types"],
      type: "qcm",
      question: "Un dictionnaire écrit : « célibataire : personne qui n'est pas mariée ». De quelle sorte de définition s'agit-il ?",
      options: [
        o("Lexicale (rapportée)", "Elle rapporte un usage d'une communauté de locuteurs ; elle peut être vraie ou fausse.", true),
        o("Stipulative", "Une stipulation décide l'usage ; le dictionnaire le constate."),
        o("Ostensive", "L'ostension consiste à montrer un exemple."),
        o("Persuasive", "La définition persuasive cherche à déplacer des attitudes ; ce n'est pas le but d'un dictionnaire."),
      ],
    },
    {
      id: "stipulative-vf",
      niveau: 1,
      notions: ["types"],
      type: "vraifaux",
      affirmation: "Une définition stipulative est vraie ou fausse, comme une affirmation sur l'usage d'un mot.",
      juste: false,
      pourquoi: "Elle décide de l'emploi d'un terme pour un travail donné : on ne la juge qu'à son utilité. C'est la définition lexicale, qui rapporte un usage, qui est vraie ou fausse.",
    },
    {
      id: "premier-mot",
      niveau: 1,
      notions: ["austin"],
      type: "vraifaux",
      affirmation: "Pour Austin, le langage ordinaire est le dernier mot de la philosophie.",
      juste: false,
      pourquoi: "Il est le « premier mot », jamais le dernier : on peut partout le compléter, l'améliorer ou le remplacer.",
    },
    {
      id: "these-usage",
      niveau: 1,
      notions: ["usage"],
      type: "qcm",
      question: "Laquelle de ces thèses est celle du second Wittgenstein (*Recherches philosophiques*, § 43) ?",
      options: [
        o("Le sens d'un mot est l'objet qu'il désigne.", "C'est la théorie référentielle, que les *Recherches* critiquent dans l'image augustinienne."),
        o("Le sens d'un mot est son usage dans le langage.", "C'est la thèse du § 43, vraie « pour une grande classe de cas ».", true),
        o("Le sens d'un mot est l'image mentale qu'il évoque.", "Wittgenstein rejette cette conception psychologique du sens."),
        o("Le sens d'un mot est une essence que seule la raison découvre.", "Il refuse toute essence cachée derrière l'emploi."),
      ],
    },
    {
      id: "jeu-trait",
      niveau: 1,
      notions: ["famille"],
      type: "qcm",
      question: "Pour Wittgenstein, les choses que nous appelons « jeux » ont-elles toutes un trait commun ?",
      options: [
        o("Oui : elles sont toutes amusantes.", "Les échecs ou un jeu de patience ne sont pas toujours amusants."),
        o("Oui : elles ont toutes un gagnant et un perdant.", "Non : la ronde des enfants n'a ni l'un ni l'autre."),
        o("Non : seulement des ressemblances qui se chevauchent, comme dans une famille.", "C'est l'idée de ressemblance de famille (§§ 66-67).", true),
        o("Non : le mot « jeu » n'a aucun sens.", "Le mot a un sens très précis dans l'usage ; il n'a simplement pas de trait commun unique."),
      ],
    },
    // ───────── niveau 2
    {
      id: "hote",
      niveau: 2,
      notions: ["objections"],
      type: "qcm",
      question: "Parmi ces mots, lequel sert d'exemple à l'objection essentialiste contre Austin, parce qu'il désigne deux rôles opposés ?",
      options: [
        o("Hôte", "Il désigne celui qui donne l'hospitalité et celui qui la reçoit : un seul mot, deux rôles opposés.", true),
        o("Table", "Un mot sans ambiguïté de ce type."),
        o("Triangle", "Son sens est univoque."),
        o("Courir", "Ses emplois sont variés, mais non contradictoires."),
      ],
    },
    {
      id: "recenser",
      niveau: 2,
      notions: ["austin"],
      type: "qcm",
      question: "Quel est le premier temps de la méthode d'Austin ?",
      options: [
        o("Poser une définition essentielle du mot.", "L'essence est cherchée à la fin, non au début."),
        o("Recenser les expressions où figure le mot.", "On commence par rassembler les emplois (dictionnaire, droit, psychologie).", true),
        o("Consulter un philosophe de référence.", "La méthode se fonde sur les usages, non sur une autorité."),
        o("Construire un langage formel.", "Austin refuse précisément de remplacer le langage ordinaire au départ."),
      ],
    },
    {
      id: "quest-ce",
      niveau: 2,
      notions: ["construire"],
      type: "vraifaux",
      affirmation: "Selon Popper, mieux vaut demander « qu'entendrons-nous ici par X ? » que « qu'est-ce que X ? ».",
      juste: true,
      pourquoi: "La seconde question suppose une essence de X ; la première décide, par stipulation, de ce que le mot voudra dire.",
    },
    {
      id: "valide-homonymie",
      niveau: 2,
      notions: ["pieges"],
      type: "qcm",
      question: "On dit un argument valide, un billet valide, une personne valide. Que montre ce recensement ?",
      options: [
        o("Que le mot s'applique à des choses très différentes, sans désigner l'emploi qui gouverne les autres.", "C'est la limite du recensement : il juxtapose les emplois sans les hiérarchiser.", true),
        o("Que « valide » a un sens unique évident.", "Au contraire, les emplois paraissent hétérogènes."),
        o("Que « valide » ne signifie rien.", "Chaque emploi a un sens ; c'est leur lien qui est douteux."),
        o("Que tous ces emplois signifient « vrai ».", "Un billet valide n'est pas un billet vrai."),
      ],
    },
    {
      id: "mention-vf",
      niveau: 2,
      notions: ["autonyme"],
      type: "vraifaux",
      affirmation: "Dans « Paris est une grande ville », le mot « Paris » est mentionné et non employé.",
      juste: false,
      pourquoi: "Le mot désigne la ville : il est employé. Il serait mentionné dans « « Paris » a cinq lettres », où l'on parle du mot.",
    },
    {
      id: "fauve",
      niveau: 2,
      notions: ["neologisme"],
      type: "qcm",
      question: "Que montre l'histoire du mot « fauve » (couleur, puis animaux, puis sauvagerie, puis école de peinture en 1905) ?",
      options: [
        o("La dérive du sens d'un mot réemployé pour des idées nouvelles.", "Le mot ancien s'étend et change de valeur au fil de ses usages.", true),
        o("Que les mots gardent toujours leur sens d'origine.", "L'exemple prouve le contraire."),
        o("Qu'on ne peut pas réemployer un mot.", "Le réemploi est une stratégie fréquente de néologisme."),
        o("Que le mot a été forgé de toutes pièces en 1905.", "Il existait bien avant : c'est son réemploi qui est nouveau."),
      ],
    },
    {
      id: "lexiques",
      niveau: 2,
      notions: ["specialise"],
      type: "qcm",
      question: "Quel lexique « rapproche » des termes d'une même famille (univers, cosmos, monde) sans les dire synonymes ?",
      options: [
        o("Le lexique évocateur", "Il évoque un champ plutôt qu'il ne distingue les acceptions.", true),
        o("Le lexique analytique", "Il sépare les acceptions d'un même radical (c'est le modèle de Lalande)."),
        o("Un lexique ostensif", "Il montrerait des objets : il ne s'agit pas d'objets ici."),
        o("Un lexique stipulatif", "Il décide du sens des termes pour un travail donné, sans rapprochement de famille."),
      ],
    },
    {
      id: "antonyme-science",
      niveau: 2,
      notions: ["antonyme"],
      type: "qcm",
      question: "Dans « la science s'oppose à l'art », quel sens de « science » est activé ?",
      options: [
        o("Le contraire de l'opinion : le certain.", "C'est l'opposition à « opinion », non à « art »."),
        o("Le contraire de la pratique : la théorie.", "L'art est ici le savoir-faire ; la science est la connaissance théorique.", true),
        o("Le contraire de la foi : la raison.", "C'est l'opposition à « croyance »."),
        o("Le contraire du vrai : le faux.", "L'art n'est pas le faux."),
      ],
    },
    {
      id: "juxtaposition",
      niveau: 2,
      notions: ["predication"],
      type: "qcm",
      question: "Laquelle de ces suites de mots est une prédication, et non une simple juxtaposition de termes ?",
      options: [
        o("« Corbeau et noir »", "Les deux termes sont seulement placés côte à côte."),
        o("« Le corbeau est noir »", "On dit quelque chose (le noir) de quelque chose (le corbeau) : c'est une prédication.", true),
        o("« Orage, vent, pluie »", "Une énumération de termes, sans rien dire de l'un d'eux."),
        o("« Corbeau ou noir »", "Une conjonction (ou disjonction) de termes."),
      ],
    },
    // ───────── niveau 3
    {
      id: "celibataire-form",
      niveau: 3,
      notions: ["types", "pieges"],
      type: "formaliser",
      phrase: "Est un célibataire tout homme adulte non marié, et seulement lui.",
      dictionnaire: { C: "x est un célibataire", H: "x est un homme", A: "x est adulte", M: "x est marié" },
      attendue: "∀x(Cx ↔ (Hx ∧ Ax ∧ ¬Mx))",
    },
    {
      id: "exclusion-form",
      niveau: 3,
      notions: ["predication"],
      type: "formaliser",
      phrase: "Tout être mortel n'est pas immortel.",
      dictionnaire: { M: "x est mortel", I: "x est immortel" },
      attendue: "∀x(Mx → ¬Ix)",
    },
    {
      id: "famille-form",
      niveau: 3,
      notions: ["famille"],
      type: "formaliser",
      phrase: "Chaque jeu possède au moins l'un des trois traits A, B, C, mais aucun de ces trois traits n'est possédé par tous les jeux.",
      dictionnaire: { J: "x est un jeu", A: "x a le trait A", B: "x a le trait B", C: "x a le trait C" },
      attendue: "∀x(Jx → (Ax ∨ Bx ∨ Cx)) ∧ ¬∀x(Jx → Ax) ∧ ¬∀x(Jx → Bx) ∧ ¬∀x(Jx → Cx)",
    },
    {
      id: "necess-suff-valide",
      niveau: 3,
      notions: ["pieges", "types"],
      type: "validite",
      premisses: ["∀x(Sx ↔ (Vx ∧ Fx ∧ Ux))", "Va", "Fa", "¬Ua"],
      conclusion: "¬Sa",
    },
    {
      id: "ostension",
      niveau: 3,
      notions: ["types", "usage"],
      type: "qcm",
      question: "Pourquoi, selon Wittgenstein (§§ 28-30), la définition ostensive ne suffit-elle pas à fixer le sens d'un mot ?",
      options: [
        o("Parce qu'on peut toujours l'interpréter de plusieurs façons (couleur, forme, nom propre…), et qu'elle suppose une pratique du langage déjà installée.", "C'est l'argument du citron montré : « la place est préparée » dans le langage.", true),
        o("Parce qu'on ne peut pas montrer d'objets.", "On peut montrer des objets ; c'est l'interprétation qui reste ouverte."),
        o("Parce qu'elle est toujours fausse.", "Elle peut très bien réussir, en contexte ; mais elle ne fonde pas le sens."),
        o("Parce qu'elle ne s'applique qu'aux mots abstraits.", "Le problème est là aussi pour les mots les plus concrets."),
      ],
    },
    {
      id: "maxime-grades",
      niveau: 3,
      notions: ["maxime"],
      type: "qcm",
      question: "Dans « Comment rendre nos idées claires » (1878), quel degré de clarté la maxime pragmatique ajoute-t-elle à la familiarité et à la distinction (la définition) ?",
      options: [
        o("La clarté par les effets pratiques concevables de l'objet de l'idée.", "C'est le troisième degré : on conçoit les effets que l'objet pourrait avoir.", true),
        o("La clarté par l'autorité d'un dictionnaire.", "Peirce ne se fonde pas sur une autorité lexicale."),
        o("La clarté par l'étymologie.", "L'étymologie n'est pas le critère de Peirce."),
        o("La clarté par le consensus des experts.", "Le consensus n'est pas ce que vise la maxime."),
      ],
    },
    {
      id: "ordinateur",
      niveau: 3,
      notions: ["neologisme"],
      type: "qcm",
      question: "Le mot « ordinateur » (proposé en 1955 par Jacques Perret pour IBM France) illustre quelle stratégie ?",
      options: [
        o("Réemployer un mot ancien pour une idée nouvelle.", "Le mot existait dans la langue religieuse ; on le charge d'un sens nouveau.", true),
        o("Forger un mot à partir de rien.", "Le mot existait déjà."),
        o("Emprunter un mot à une langue étrangère.", "Le mot n'est pas un emprunt."),
        o("Créer un sigle.", "Ce n'est pas un sigle."),
      ],
    },
    {
      id: "trois-temps",
      niveau: 3,
      notions: ["construire"],
      type: "qcm",
      question: "Dans quel ordre Panis décrit-il le procédé de définition par construction du concept ?",
      options: [
        o("Mettre en lumière un vide conceptuel, définir le concept par ce vide et sa solution, lui donner un nom.", "C'est l'ordre en trois temps du texte de Panis.", true),
        o("Donner un nom, recenser les usages, synthétiser.", "C'est plutôt le procédé lexical qu'il rejette."),
        o("Chercher un trait commun, formuler une essence, la tester.", "C'est la logique essentialiste, que Panis écarte."),
        o("Consulter un dictionnaire, puis corriger.", "Ce n'est pas la méthode constructive."),
      ],
    },
    {
      id: "antonyme-culotte",
      niveau: 3,
      notions: ["antonyme"],
      type: "qcm",
      question: "Qu'entend Austin en disant qu'avec un mot comme « réel », c'est l'emploi négatif qui « porte la culotte » ?",
      options: [
        o("On comprend le mot en apprenant ce qu'il exclut (faux, leurre, rêve, reflet).", "Selon le contraire envisagé, le sens se déplace : c'est le principe de l'antonyme.", true),
        o("Le mot n'a aucun emploi positif.", "Il a un emploi positif ; mais il est dérivé de l'emploi négatif."),
        o("Le mot est toujours ironique.", "Aucun rapport avec l'ironie."),
        o("Le mot est un terme logique.", "C'est une remarque sur l'usage ordinaire."),
      ],
    },
    {
      id: "inventaire",
      niveau: 3,
      notions: ["objections"],
      type: "vraifaux",
      affirmation: "Pour répondre à l'objection de l'inventaire impossible, Panis exige que le recensement des usages soit complet.",
      juste: false,
      pourquoi: "Il se contente d'une « meilleure » définition, appuyée sur le plus grand nombre d'usages connus, donc rationnellement acceptable sans être définitive.",
    },
    {
      id: "asymetrie",
      niveau: 3,
      notions: ["specialise"],
      type: "qcm",
      question: "Que dit le principe pragmatique d'Alphonse sur la clarté d'une idée ?",
      options: [
        o("Elle est plus grande pour qui l'énonce que pour son interlocuteur, et dépend du contexte et de la proximité intellectuelle.", "C'est l'asymétrie de clarté : le contexte qui donne son sens à l'idée n'est pas partagé.", true),
        o("Elle est identique pour tous.", "La communication serait alors sans difficulté."),
        o("Elle dépend uniquement du dictionnaire.", "Le dictionnaire n'éclaire que les possibilités du discours."),
        o("Elle est plus grande pour l'interlocuteur.", "C'est l'inverse."),
      ],
    },
    {
      id: "quus",
      niveau: 3,
      notions: ["regle"],
      type: "nombre",
      question: "Dans l'exemple de Kripke, x ⊕ y vaut x + y si x et y sont tous deux inférieurs à 57, et 5 sinon. Que vaut 68 ⊕ 57 ?",
      reponse: 5,
      pourquoi: "68 n'est pas inférieur à 57 : on est dans le « sinon », et la valeur est 5 (alors que 68 + 57 = 125).",
    },
    // ───────── niveau 4
    {
      id: "davidson-form",
      niveau: 4,
      notions: ["predication"],
      type: "formaliser",
      phrase: "Socrate court vite : il y a une course de Socrate, et elle est rapide.",
      dictionnaire: { C: "x est une course", A: "x est une action de y", R: "x est rapide", socrate: "Socrate" },
      attendue: "∃x(Cx ∧ A(x, socrate) ∧ Rx)",
    },
    {
      id: "davidson-valide",
      niveau: 4,
      notions: ["predication"],
      type: "validite",
      premisses: ["∃x(Cx ∧ A(x, socrate) ∧ Rx)"],
      conclusion: "∃x(Cx ∧ A(x, socrate))",
    },
    {
      id: "suffisance-invalide",
      niveau: 4,
      notions: ["pieges", "types"],
      type: "validite",
      premisses: ["∀x(Sx → (Vx ∧ Fx ∧ Ux))", "Va", "Fa", "Ua"],
      conclusion: "Sa",
    },
    {
      id: "regression",
      niveau: 4,
      notions: ["regle"],
      type: "qcm",
      question: "Pourquoi la tentative « ajouter une règle d'application » pour fixer l'application d'une règle échoue-t-elle ?",
      options: [
        o("Elle engendre une régression à l'infini : la nouvelle règle demande à son tour une règle d'application.", "C'est l'argument de Wittgenstein, mis en scène par Carroll avec la tortue.", true),
        o("Parce que les règles sont toujours fausses.", "Une règle n'est ni vraie ni fausse ; le problème est son application."),
        o("Parce qu'il n'y a jamais de règles dans le langage.", "Wittgenstein ne nie pas qu'il y en ait ; il nie qu'elles soient seules à fixer leur application."),
        o("Parce qu'on ne peut jamais écrire de règle.", "On peut écrire des règles ; elles ne suffisent pas."),
      ],
    },
    {
      id: "grice-objection",
      niveau: 4,
      notions: ["objections", "austin"],
      type: "qcm",
      question: "Quelle objection Grice adresse-t-il aux philosophes du langage ordinaire ?",
      options: [
        o("Ils lisent dans le sens d'un mot ce qui tient à ce qu'on suggère en le disant dans telle situation.", "C'est la distinction entre ce que les mots signifient et ce qu'on laisse entendre (implicature).", true),
        o("Ils ne connaissent pas la logique formelle.", "Ce n'est pas l'objection de Grice."),
        o("Ils étudient trop de langues.", "Ils en étudient peu : c'est un autre reproche."),
        o("Ils refusent tout recensement des usages.", "Au contraire, ils recensent."),
      ],
    },
    {
      id: "parmenide-vf",
      niveau: 4,
      notions: ["parmenide"],
      type: "vraifaux",
      affirmation: "Selon l'argument grammatical reconstruit, l'énoncé « ce qui n'est pas est » ne peut s'énoncer comme un constat, parce que « est » attribue l'existence.",
      juste: true,
      pourquoi: "Attribuer l'existence à ce qui n'existe pas est contradictoire : un constat de réalité ne peut porter sur le non-être.",
    },
    {
      id: "parmenide-valide",
      niveau: 4,
      notions: ["parmenide", "autonyme"],
      type: "validite",
      premisses: ["∀x(Cx → Ex)", "∀x(Nx → ¬Ex)"],
      conclusion: "∀x(Cx → ¬Nx)",
    },
    {
      id: "explication",
      niveau: 4,
      notions: ["construire"],
      type: "qcm",
      question: "Lequel de ces critères n'est PAS l'un des quatre critères de l'explication chez Carnap ?",
      options: [
        o("La fidélité complète à tous les usages courants.", "L'explication remplace un concept flou : elle n'exige pas de coller à tous les usages.", true),
        o("La similarité avec l'explicandum dans les cas clairs.", "C'est un des quatre critères."),
        o("L'exactitude des règles.", "C'est un des quatre critères."),
        o("La fécondité.", "C'est un des quatre critères (avec la simplicité)."),
      ],
    },
    {
      id: "maxime-vf",
      niveau: 4,
      notions: ["maxime"],
      type: "vraifaux",
      affirmation: "Pour Peirce, deux idées dont l'adoption ne change aucun effet pratique concevable ne diffèrent pas par leur signification.",
      juste: true,
      pourquoi: "C'est le sens de la maxime : la conception des effets concevables est toute la conception de l'objet ; une différence sans effet n'en est pas une du point de vue du sens.",
    },
    // ───────── niveau 5
    {
      id: "quus-compte",
      niveau: 5,
      notions: ["regle"],
      type: "nombre",
      question: "Avec x ⊕ y = x + y si x et y sont tous deux inférieurs à 57, et 5 sinon : parmi les couples (x, y) d'entiers de 0 à 60 inclus, combien vérifient x ⊕ y = x + y ?",
      reponse: 3249,
      pourquoi: "Il faut x et y dans 0..56, soit 57 valeurs chacun : 57 × 57 = 3249. Hors de ce cadre, x ⊕ y = 5 alors que x + y ≥ 57, donc l'égalité ne tient jamais.",
    },
    {
      id: "adverbe-invalide",
      niveau: 5,
      notions: ["predication", "pieges"],
      type: "validite",
      premisses: ["∃x(Cx ∧ A(x, socrate))", "∃x Rx"],
      conclusion: "∃x(Cx ∧ A(x, socrate) ∧ Rx)",
    },
    {
      id: "nom-53",
      niveau: 5,
      notions: ["parmenide", "specialise"],
      type: "qcm",
      question: "Que reproche le verset 53:23 (« Ce ne sont là que des noms que vous avez forgés… ») à ceux dont il parle ?",
      options: [
        o("D'employer des noms auxquels ne correspond aucune réalité et pour lesquels aucune preuve n'a été donnée.", "Le verset oppose le nom à la réalité attestée, et réclame une preuve (sulṭān).", true),
        o("D'employer un vocabulaire trop technique.", "La critique ne porte pas sur le caractère technique des mots."),
        o("D'ignorer la grammaire arabe.", "Le verset ne parle pas de grammaire."),
        o("D'inventer de nouveaux mots pour des choses réelles.", "Le reproche vise des noms sans réalité, non la création de mots en soi."),
      ],
    },
  ],
};
