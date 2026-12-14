import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const quine: Chapitre = {
  id: "quine",
  titre: "Quine : les deux dogmes, le holisme et le naturalisme",
  resume:
    "La distinction analytique et synthétique, de Kant à Carnap ; « Les deux dogmes de l'empirisme » ; le holisme de la confirmation ; l'engagement ontologique ; l'indétermination de la traduction et l'inscrutabilité de la référence ; l'épistémologie naturalisée ; le débat avec Carnap.",
  notions: [
    { id: "place", nom: "Quine dans la tradition analytique : héritier critique de l'empirisme logique" },
    { id: "analyticite", nom: "Vérité logique et analyticité au sens large ; l'enjeu pour l'empirisme logique" },
    { id: "convention", nom: "« La vérité par convention » (1936) : la régression des conventions" },
    { id: "cercle", nom: "Le premier dogme : définition, interchangeabilité, règles sémantiques et le cercle" },
    { id: "reductionnisme", nom: "Le second dogme : réductionnisme et vérification ; l'identité des deux dogmes" },
    { id: "holisme", nom: "Holisme de la confirmation, centralité, révisabilité de la logique" },
    { id: "engagement", nom: "Le critère d'engagement ontologique ($∃x$) et la notation canonique" },
    { id: "paraphrase", nom: "Paraphrase, ontologie et idéologie, nominalisme et platonisme" },
    { id: "indispensabilite", nom: "L'argument d'indispensabilité et ses critiques" },
    { id: "objections", nom: "Objections au critère : substitution, meinongiens, univocité, pluriel, vérifacteurs" },
    { id: "cadres", nom: "Carnap : cadres linguistiques, questions internes et externes" },
    { id: "reponse-carnap", nom: "La réponse de Quine : catégories et sous-classes, ontologie continue avec la science" },
    { id: "inscrutabilite", nom: "Le mythe du musée et l'inscrutabilité de la référence" },
    { id: "relativite", nom: "Relativité ontologique et fonctions de substitution" },
    { id: "naturalisme", nom: "Le naturalisme : pas de philosophie première" },
    { id: "reponses", nom: "Réponses à « Deux dogmes » : Carnap, Grice et Strawson, Putnam, Quine tardif" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "tradition",
      titre: "Quine dans la tradition analytique",
      blocs: [
        {
          b: "p",
          t: "Willard Van Orman Quine a fait à l'empirisme logique ce qu'un héritier fait parfois à sa famille : il en a gardé l'essentiel (la logique moderne, l'empirisme, le respect des sciences) et il en a abattu deux piliers. Le premier est la distinction entre les vérités qui tiendraient au seul sens des mots (**analytiques**) et celles qui tiennent aux faits (**synthétiques**). Le second est l'idée que chaque énoncé, pris à part, a son propre contenu d'expérience. Sans ces deux piliers, plus aucune vérité n'est à l'abri de la révision, plus aucune philosophie ne se tient en amont des sciences, et la question « qu'y a-t-il ? » se tranche comme une question de théorie. Ce chapitre suit ce renversement, ses arguments et les réponses qu'on lui a faites.",
        },
        {
          b: "histoire",
          titre: "Willard Van Orman Quine (1908-2000)",
          t: [
            "Né à Akron (Ohio), Quine étudie les mathématiques à l'Oberlin College, puis la philosophie à Harvard, où il soutient en 1932 une thèse de logique sous la direction d'Alfred North Whitehead. En 1932-1933, une bourse lui fait faire le tour de la logique européenne : Vienne et son Cercle ; Prague, où il rencontre Rudolf Carnap et lit en manuscrit sa *Syntaxe logique du langage* ; Varsovie (Tarski, Leśniewski, Łukasiewicz). Il fait ensuite toute sa carrière à Harvard, interrompue par la guerre, pendant laquelle il sert dans la marine, et il y occupe la chaire Edgar Pierce de 1956 à 1978.",
            "Logicien de métier (*Mathematical Logic*, 1940 ; *Methods of Logic*, 1950 ; la théorie des ensembles « New Foundations », 1937 ; la méthode de simplification des formules qui porte son nom et celui de McCluskey, voir le chapitre « Formes normales » de la logique « Logique propositionnelle »), il fait de la logique du premier ordre l'instrument de toute sa philosophie.",
          ],
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Quine (1908-2000)",
              t: "« La vérité par convention » (« Truth by Convention », 1936) ; « De ce qui est » (« On What There Is », 1948) ; « Les deux dogmes de l'empirisme » (1951) ; *Du point de vue logique* (1953) ; *Le mot et la chose* (1960) ; *Relativité de l'ontologie et autres essais* (1969) ; *Philosophie de la logique* (1970) ; *La poursuite de la vérité* (1990). Thèse centrale : il n'y a de frontière de principe ni entre vérités de sens et vérités de fait, ni entre philosophie et science ; nos croyances forment un tissu que l'expérience éprouve en bloc ; on sait ce qu'une théorie dit exister en regardant sur quoi portent ses quantificateurs.",
            },
            {
              titre: "Rudolf Carnap (1891-1970)",
              t: "Figure majeure du Cercle de Vienne, émigré aux États-Unis à la fin de 1935 (Chicago, puis Los Angeles). Ici comptent *La construction logique du monde* (1928), *La syntaxe logique du langage* (1934), *Signification et nécessité* (1947), « Empirisme, sémantique et ontologie » (1950) et « Postulats de signification » (1952). Thèse centrale : la philosophie est l'analyse logique du langage de la science ; les vérités de la logique et des mathématiques sont analytiques, relatives à un langage qu'on choisit librement. Carnap et le Cercle sont présentés dans le chapitre « Le Cercle de Vienne et l'empirisme logique » de ce domaine.",
            },
            {
              titre: "Nelson Goodman (1906-1998)",
              t: "Logicien et philosophe américain, compagnon de route de Quine. « Steps Toward a Constructive Nominalism » (avec Quine, 1947) ; *The Structure of Appearance* (1951) ; *Faits, fictions et prédictions* (1954). Thèse centrale : le nominalisme, qui n'admet que des individus et refuse les classes et les propriétés.",
            },
          ],
        },
        {
          b: "p",
          t: "Quine a dit de Carnap qu'il avait été son plus grand maître. Les deux hommes restent amis toute leur vie, et leur désaccord a la forme d'une longue conversation : « La vérité par convention » (1936) en est le premier mot, les discussions de Harvard de 1940-1941 (où Carnap, Tarski et Quine débattent de l'analyticité) un épisode, « Les deux dogmes » et la réponse sur l'ontologie (1951) le sommet. Quine n'est pas seul : à Harvard, Morton White (« The Analytic and the Synthetic: An Untenable Dualism », 1950) et Nelson Goodman doutaient avec lui de la distinction.",
        },
        {
          b: "rem",
          titre: "ce que le chapitre ne refait pas",
          t: [
            "Plusieurs pièces de la pensée de Quine sont exposées ailleurs ; on les rappelle ici sous l'angle de l'histoire de la tradition, et l'on y renvoie.",
            "Les trois critères de l'analyticité (Kant, Frege, Carnap) : chapitre « Les sources du savoir : perception, raison, a priori et innéité » (domaine « Théorie de la connaissance »). Le holisme de Duhem et de Quine, la sous-détermination et la moindre mutilation : chapitre « Réfutabilité, démarcation et critique de la falsification » (domaine « Philosophie des sciences »). La traduction radicale et « gavagai » : chapitre « Langage, pensée, cognition et traduction » (domaine « Philosophie du langage »). L'épistémologie naturalisée et l'objection normative : chapitres « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie » et « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ».",
            "Pégase, McX et Wyman : chapitre « Les présupposés d'existence » de la logique « Logique libre ». Le second ordre : chapitre « Est-ce encore de la logique ? » de la logique « Second ordre et ordre supérieur ». La critique de la logique modale quantifiée : chapitre « La logique modale du premier ordre » de la logique « Logique modale ». « Pas d'entité sans identité » : chapitre « Identité relative, identité floue et critères d'identité » (domaine « Philosophie de l'identité »).",
          ],
        },
        {
          b: "retenir",
          t: [
            "Quine (1908-2000), logicien de Harvard, est l'héritier critique de l'empirisme logique : il en garde la logique et l'empirisme, il en rejette la distinction analytique et synthétique et le réductionnisme.",
            "Son interlocuteur principal est Carnap, son « plus grand maître » ; leur désaccord court de 1936 à 1951 et au-delà.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "analytique",
      titre: "Analytique et synthétique : de Kant à Carnap",
      blocs: [
        {
          b: "p",
          t: "Kant a donné son nom à la distinction (le prédicat est contenu dans le concept du sujet, ou il l'étend), Frege l'a redéfinie par la preuve (est analytique ce qui se démontre à partir des lois logiques et des définitions), Carnap par la convention (est analytique ce que les règles du langage rendent vrai). Ces trois critères sont comparés dans le chapitre « Les sources du savoir : perception, raison, a priori et innéité », section « Analytique et synthétique », avec la différence entre analytique, a priori et nécessaire ; on ne les redit pas. Ici, on demande pourquoi la distinction comptait tant pour l'empirisme logique, et sous quelle forme Quine l'a trouvée.",
        },
        { b: "h", t: "Pourquoi l'empirisme en avait besoin" },
        {
          b: "p",
          t: "L'empiriste soutient que toute connaissance du monde vient de l'expérience. Mais la logique et les mathématiques semblent connues sans expérience, et nécessaires. Trois réponses s'offraient. Avec John Stuart Mill, dire qu'elles sont des généralisations de l'expérience, très bien confirmées : alors « 2 + 2 = 4 » pourrait être démentie demain, ce que personne ne croit. Avec Kant, admettre des vérités **synthétiques a priori** : c'est accorder à la raison une connaissance du monde indépendante de l'expérience, ce que l'empiriste refuse (et la physique du XXe siècle, en adoptant une géométrie non euclidienne, semblait avoir réfuté l'un des exemples favoris de Kant). Reste la voie du Cercle de Vienne : les vérités logiques et mathématiques sont **analytiques**. Vraies en vertu du sens des mots, elles ne disent rien du monde, et leur nécessité ne coûte rien à l'empirisme. Wittgenstein avait montré dans le *Tractatus* que les vérités de la logique sont des tautologies vides de contenu (voir le chapitre « Le Tractatus de Wittgenstein et l'atomisme logique ») ; le Cercle étend la thèse aux mathématiques. Pour le vocabulaire classique des modalités du jugement (assertorique, apodictique), voir le chapitre « Vocabulaire sémantique et sémiotique » du domaine « Philosophie du langage ».",
        },
        {
          b: "p",
          t: "Tout l'édifice repose alors sur une frontière : d'un côté les énoncés analytiques, vrais par convention de langage ; de l'autre les synthétiques, vrais ou faux par l'expérience, et doués de sens seulement s'ils sont vérifiables (voir le critère de vérification dans le chapitre « Le Cercle de Vienne et l'empirisme logique »). Si la frontière tombe, l'édifice vacille.",
        },
        { b: "h", t: "Deux classes d'énoncés analytiques" },
        {
          b: "def",
          titre: "vérité logique ; analyticité au sens large",
          t: [
            "Quine (1951) distingue deux sortes d'énoncés qu'on dit analytiques. Une **vérité logique** est un énoncé vrai qui reste vrai quelle que soit la manière dont on réinterprète ses mots non logiques (les noms et les prédicats) : seuls les mots logiques (« aucun », « non », « et », « si », « tout ») y figurent de façon essentielle. Exemple : « aucun homme non marié n'est marié ».",
            "Un énoncé **analytique au sens large** est un énoncé qu'on peut changer en vérité logique en remplaçant des mots par des **synonymes**. Exemple : « aucun célibataire n'est marié » devient une vérité logique si l'on remplace « célibataire » par son synonyme « homme non marié ». La première classe ne pose pas de problème à Quine ; c'est la seconde, et la notion de synonymie qu'elle suppose, qu'il met en cause.",
          ],
        },
        {
          b: "ex",
          titre: "les deux énoncés, formalisés",
          t: [
            "Prenons $H$ : « x est un homme », $M$ : « x est marié », $C$ : « x est célibataire ». « Aucun homme non marié n'est marié » s'écrit $∀x((Hx ∧ ¬Mx) → ¬Mx)$, qui se lit : « pour tout x, si x est un homme et que x n'est pas marié, alors x n'est pas marié ». Elle est vraie dans toute structure : quel que soit le sens qu'on donne à $H$ et à $M$, le conséquent répète une partie de l'antécédent. C'est une **vérité logique**.",
            "« Aucun célibataire n'est marié » s'écrit $∀x(Cx → ¬Mx)$. Cette formule n'est pas valide : dans la structure ci-dessous, l'élément 1 est à la fois « célibataire » et « marié ». La logique seule ne l'exclut pas ; il faut savoir ce que veut dire « célibataire ».",
            "Ajoute la définition $∀x(Cx ↔ Hx ∧ ¬Mx)$ (« être célibataire, c'est être un homme non marié ») : la conclusion suit. L'énoncé est donc analytique **si** cette définition exprime une vraie synonymie, et non une simple vérité générale sur les hommes. Toute la question est là.",
          ],
        },
        {
          b: "evaluateur-po",
          structure: { domaine: ["1", "2"], predicats: { H: ["1", "2"], M: ["1"], C: ["1"] } },
          formules: ["∀x((Hx ∧ ¬Mx) → ¬Mx)", "∀x(Cx → ¬Mx)", "∀x(Cx ↔ Hx ∧ ¬Mx)"],
          legende: "Un « célibataire marié » (l'élément 1) : la vérité logique reste vraie, « aucun célibataire n'est marié » devient fausse, et la définition aussi. La structure n'a rien d'absurde pour la logique : elle viole seulement le sens des mots.",
        },
        {
          b: "argument",
          premisses: ["∀x(Cx ↔ Hx ∧ ¬Mx)"],
          conclusion: "∀x(Cx → ¬Mx)",
          legende: "Avec la définition pour prémisse, l'argument est valide. Carnap fera de telles prémisses des « postulats de signification » (1952) : voir la dernière section.",
        },
        { b: "h", t: "« La vérité par convention » (1936) : un premier doute" },
        {
          b: "p",
          t: "Dès 1936, dans un recueil offert à Whitehead, Quine examine la thèse selon laquelle la logique et les mathématiques seraient vraies **par convention**, c'est-à-dire en vertu de décisions sur l'emploi des mots. Il ne la réfute pas encore ; il montre qu'elle n'explique pas ce qu'elle prétend expliquer.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les vérités logiques sont en nombre infini. Une convention qui les fonderait toutes doit donc être **générale** : « tout énoncé de telle forme sera tenu pour vrai ». (P1)",
            "Pour tirer d'une convention générale la vérité d'un énoncé particulier, il faut raisonner : reconnaître que l'énoncé a la forme voulue, puis appliquer la convention (une instanciation, un *modus ponens*). (P2)",
            "Or ce raisonnement est lui-même de la logique : il faut déjà la logique pour se servir des conventions censées la fonder. (P3)",
            "Donc la thèse conventionnaliste ne fonde pas la logique ; au mieux, elle redécrit une pratique dont la logique fait déjà partie. (C)",
          ],
        },
        {
          b: "p",
          t: "C'est la régression que Lewis Carroll avait mise en scène avec Achille et la tortue (voir le chapitre « Définir, nommer, employer les mots », section « Signification et usage (Wittgenstein) ») : une règle d'inférence ne se remplace pas par une prémisse de plus. Quine ajoute qu'une convention tacite, qu'on n'aurait jamais formulée, se distingue mal d'un simple accord dans l'usage : le mot « convention » n'explique plus rien.",
        },
        {
          b: "histoire",
          titre: "Carnap : la syntaxe et la tolérance (1934-1947)",
          t: "Dans *La syntaxe logique du langage* (1934), Carnap fait de l'analyticité une notion **relative à un langage** : est analytique dans L ce que les règles de L suffisent à établir. Comme on est libre de choisir ses règles (c'est le **principe de tolérance** : en logique, il n'y a pas de morale ; chacun construit la forme de langage qu'il veut, pourvu qu'il en énonce clairement les règles), il n'y a pas à demander quelle logique est « la vraie ». Dans *Signification et nécessité* (1947), il définit la vérité logique d'une phrase comme sa vérité dans toutes les descriptions d'état, ancêtres des mondes possibles (voir le chapitre « La sémantique de Kripke » de la logique « Logique modale »). C'est cette conception, qui attache l'analyticité au choix d'un langage, que Quine vise en 1951.",
        },
        {
          b: "piege",
          titre: "une vérité analytique ne parle pas des mots",
          t: "On résume souvent l'analyticité en disant que « tout célibataire est non marié » est vrai « à cause des mots ». La formule prête à confusion. L'énoncé ne **parle** pas des mots : il parle des célibataires, et ne mentionne aucun mot. Ce sont les **raisons** de sa vérité qui tiendraient au sens des mots. Confondre les deux, c'est confondre l'usage et la mention (voir l'autonymie dans le chapitre « Définir, nommer, employer les mots ») ; et c'est rendre Quine incompréhensible, puisqu'il ne nie pas que l'énoncé soit vrai : il nie qu'on sache dire ce que serait une vérité « par le seul sens ».",
        },
        {
          b: "retenir",
          t: [
            "L'empirisme logique avait besoin de l'analyticité pour expliquer la nécessité de la logique et des mathématiques sans synthétique a priori.",
            "Quine distingue les vérités logiques (vraies sous toute réinterprétation des mots non logiques) et les énoncés analytiques au sens large (réductibles aux premières par synonymie) ; seuls les seconds sont en cause.",
            "1936 : fonder la logique sur des conventions suppose déjà la logique ; une convention tacite se distingue mal d'un usage.",
            "Carnap rend l'analyticité relative à un langage choisi librement (tolérance).",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "deux-dogmes",
      titre: "« Les deux dogmes de l'empirisme » (1951)",
      blocs: [
        {
          b: "histoire",
          titre: "un article, un tournant",
          t: "Quine lit « Les deux dogmes de l'empirisme » devant la division orientale de l'American Philosophical Association, à Toronto, en décembre 1950 ; le texte paraît dans la *Philosophical Review* en 1951, puis, retouché, dans *Du point de vue logique* (1953). Il vise nommément Carnap et, à travers lui, tout l'empirisme logique. Il compte parmi les articles de philosophie les plus discutés du XXe siècle, et marque pour beaucoup la fin de l'empirisme logique comme école.",
        },
        {
          b: "def",
          titre: "les deux dogmes",
          t: [
            "Le **premier dogme** est la croyance en une coupure de principe entre les vérités **analytiques**, fondées sur les significations indépendamment des faits, et les vérités **synthétiques**, fondées sur les faits.",
            "Le **second dogme** est le **réductionnisme** : la croyance que chaque énoncé doué de sens équivaut à une construction logique sur des termes qui désignent l'expérience immédiate ; ou, sous une forme affaiblie, que chaque énoncé **pris isolément** a son propre domaine d'expériences qui le confirmeraient ou l'infirmeraient.",
          ],
        },
        {
          b: "p",
          t: "Quine commence par écarter les significations elles-mêmes. Signification et référence diffèrent (l'étoile du soir et l'étoile du matin désignent la même planète, voir « Sens, référence, vérité et signification ») ; mais une fois la référence mise à part, il propose de ne garder de la « signification » que deux notions : la **synonymie** de deux expressions et l'**analyticité** des énoncés. Reste à les expliquer. Il essaie quatre voies, et chacune le ramène au point de départ.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "1. La définition",
              t: "On dira que « célibataire » est **défini** comme « homme non marié ». Mais qui l'a défini ? Le lexicographe **rapporte** des synonymies qui existent avant lui dans l'usage : sa définition suppose la synonymie au lieu de l'expliquer. L'**explication** au sens de Carnap (préciser un concept vague) suppose, elle aussi, une synonymie entre l'ancien et le nouveau terme dans les contextes qu'on veut garder. Seule l'introduction d'une **abréviation** nouvelle, par pure convention, crée une synonymie ; c'est un cas marginal, qui n'éclaire pas « célibataire ».",
            },
            {
              titre: "2. L'interchangeabilité",
              t: "Deux mots seraient synonymes s'ils s'échangent dans toute phrase sans en changer la valeur de vérité (*salva veritate*). Dans un langage **extensionnel**, c'est trop peu : « créature qui a un cœur » et « créature qui a des reins » s'appliquent (on le supposait) aux mêmes animaux et s'échangent partout sans changer le vrai et le faux, sans être synonymes. Pour séparer synonymie et simple coextension, il faut un contexte comme « **nécessairement**, tout célibataire est un homme non marié » ; mais ce « nécessairement » n'a de sens que si l'on sait déjà ce qu'est une vérité analytique.",
            },
            {
              titre: "3. Les règles sémantiques",
              t: "Dans un langage artificiel, Carnap donne des **règles** qui disent quels énoncés sont analytiques. Mais une telle règle définit « analytique-dans-L₀ » par une liste, non « analytique » ; et si elle dit seulement que certains énoncés sont vrais, n'importe quelle vérité pourrait figurer dans la liste. Qu'est-ce qui fait d'une règle une règle **sémantique** ? La question est aussi obscure que la première.",
            },
            {
              titre: "4. La vérification",
              t: "Deux énoncés seraient synonymes s'ils sont confirmés et infirmés par les mêmes expériences, et un énoncé serait analytique s'il est confirmé **quoi qu'il arrive**. Cette voie suppose que chaque énoncé a ses expériences confirmantes à lui : c'est le **second dogme**.",
            },
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'analyticité au sens large se définit par la synonymie. (P1)",
            "La synonymie ne se définit ni par la définition, qui la suppose, ni par l'interchangeabilité dans un langage extensionnel, qui ne donne que la coextension. (P2)",
            "L'interchangeabilité dans un langage qui contient « nécessairement » donnerait la synonymie, mais ce « nécessairement » se définit par l'analyticité. (P3)",
            "Les règles sémantiques ne font que nommer le problème, et la vérification suppose le second dogme. (P4)",
            "Donc on n'a pas tracé de frontière entre analytique et synthétique ; qu'il y en ait une est, conclut Quine, « un article de foi métaphysique » des empiristes. (C)",
          ],
        },
        {
          b: "piege",
          titre: "un cercle n'est pas une réfutation",
          t: "Montrer qu'une famille de notions ne s'explique qu'en tournant en rond ne prouve pas qu'elles sont vides : « vrai », « cause » ou « nombre » ne se laissent peut-être pas définir non plus. L'argument de Quine tire sa force d'une **exigence d'empiriste** : une notion qui prétend éclairer la connaissance doit se rattacher à quelque chose d'observable, ici le comportement des locuteurs. Ses critiques (dernière section) attaquent précisément ce point.",
        },
        { b: "h", t: "Le second dogme et le holisme" },
        {
          b: "p",
          t: "Le réductionnisme radical est celui de Locke et de Hume, pour qui toute idée vient d'une impression. Carnap lui a donné sa forme la plus ambitieuse dans *La construction logique du monde* (1928), qui voulait reconstruire tout le discours sur le monde à partir de données d'expérience et de logique. Quine note que l'entreprise échoue au moment de passer de l'expérience aux objets situés dans l'espace et le temps : le « est en » qui attribue une qualité à un point de l'espace-temps reste un terme non défini, dont les maximes de Carnap guident l'emploi sans l'éliminer. Le dogme survit pourtant sous une forme affaiblie dans le critère de vérification : chaque énoncé, pris à part, aurait ses expériences confirmantes.",
        },
        {
          b: "def",
          titre: "holisme de la confirmation",
          t: "Le **holisme de la confirmation** est la thèse que nos énoncés sur le monde extérieur n'affrontent le tribunal de l'expérience que **collectivement**, non un à un. Ce qui a un contenu d'expérience, c'est un ensemble assez vaste d'énoncés ; en 1951, Quine dit même : la science tout entière. Dans la version de 1953, une note renvoie à Pierre Duhem, qui l'avait soutenu pour la physique ; d'où le nom de **thèse de Duhem-Quine**.",
        },
        {
          b: "argument",
          premisses: ["(H ∧ A) → O", "¬O"],
          conclusion: "¬(H ∧ A)",
          legende: "$H$ : l'hypothèse testée ; $A$ : les hypothèses auxiliaires (instruments, conditions initiales, et même logique et mathématiques) ; $O$ : la prédiction. L'échec de la prédiction réfute la conjonction, non $H$ seule. Le détail (Duhem, l'expérience cruciale, la sous-détermination, la moindre mutilation) est dans le chapitre « Réfutabilité, démarcation et critique de la falsification ».",
        },
        {
          b: "p",
          t: "Pourquoi deux dogmes, et non un ? Quine les dit « au fond identiques ». Tant qu'on croit que chaque énoncé a son contenu d'expérience à lui, il est naturel d'imaginer un cas limite : l'énoncé dont le contenu est **nul**, confirmé quoi qu'il arrive. C'est l'énoncé analytique. Si au contraire seul un ensemble d'énoncés affronte l'expérience, la question « cet énoncé-ci est-il confirmé quoi qu'il arrive ? » perd son sens : n'importe quel énoncé peut être maintenu si l'on fait ailleurs des ajustements assez radicaux, et aucun n'est à l'abri d'une révision.",
        },
        { b: "h", t: "Un empirisme sans dogmes" },
        {
          b: "p",
          t: "La dernière section de l'article décrit nos croyances comme un tissu qui ne touche l'expérience que par ses bords (l'image et ses freins sont présentés dans le chapitre « Réfutabilité, démarcation et critique de la falsification »). Ce qui compte ici est l'effet sur la distinction. Les énoncés d'observation sont à la **périphérie**, la logique et les mathématiques au **centre** : nous répugnons à les toucher, parce qu'un changement au centre se propage partout. La différence entre « analytique » et « synthétique » devient une différence de **degré** (de centralité), non de nature.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Des objets comme les dieux d'Homère",
              t: "Pour Quine, les objets physiques sont, du point de vue de la théorie de la connaissance, des entités **posées** pour organiser l'expérience. Il ose la comparaison : à cet égard, ils ne diffèrent des dieux d'Homère qu'en degré. Mais le mythe des objets physiques est **meilleur**, parce qu'il permet d'organiser bien plus efficacement le flux de l'expérience. La provocation vise l'idée d'un donné qui imposerait ses objets.",
            },
            {
              titre: "Un pragmatisme jusqu'au bout",
              t: "Carnap et C. I. Lewis jugent pragmatique le choix d'un langage ou d'un cadre, mais tiennent pour fixées les vérités analytiques qu'on y trouve. Quine leur reproche d'arrêter leur pragmatisme à la frontière imaginaire de l'analytique : en la supprimant, il étend le pragmatisme à tout le tissu. Ce point commande le débat avec Carnap (voir la section qui lui est consacrée).",
            },
          ],
        },
        {
          b: "piege",
          titre: "« tout est révisable » ne veut pas dire « tout se vaut »",
          t: "Le holisme n'autorise pas à sauver n'importe quoi à n'importe quel prix : on révise ce qui coûte le moins, et l'on préfère les théories simples. Quine a lui-même tempéré ses formules de 1951. Dans *Philosophie de la logique* (1970), il soutient que celui qui « révise » une loi logique en change souvent seulement le sujet, puisqu'il donne un autre sens aux connecteurs (voir le chapitre « Le dialethéisme » de la logique « Logiques paraconsistantes »). Dans « Two Dogmas in Retrospect » (1991), il précise que l'unité de confirmation n'est pas la science entière, mais une portion assez large pour avoir des conséquences observables. La révisabilité de principe demeure ; la révision réelle est rare et coûteuse.",
        },
        {
          b: "retenir",
          t: [
            "Premier dogme : une coupure de principe entre analytique et synthétique. Second dogme : chaque énoncé, pris isolément, a son contenu d'expérience (réductionnisme).",
            "Définition, interchangeabilité, règles sémantiques, vérification : aucune n'explique la synonymie sans cercle ou sans le second dogme.",
            "Holisme : nos énoncés affrontent l'expérience collectivement (Duhem-Quine) ; les deux dogmes sont « au fond identiques ».",
            "L'analytique devient le très central : une différence de degré. Les objets sont des entités posées ; le pragmatisme s'étend à tout le tissu.",
            "Révisable en principe ne veut pas dire révisé à la légère : changer de logique, c'est peut-être changer de sujet (1970) ; holisme modéré (1991).",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "engagement",
      titre: "L'engagement ontologique : « être, c'est être la valeur d'une variable »",
      blocs: [
        {
          b: "p",
          t: "Une théorie ne dit pas toujours ouvertement ce qu'elle suppose exister. Pour le savoir, Quine propose un test simple : demande-toi sur quoi elle doit **quantifier** pour être vraie. Un guide qui affirme « il y a dans ce village deux restaurants qui servent du couscous » s'engage envers des restaurants ; un ami qui soupire « ce village manque de restaurants » ne s'engage envers aucun objet qui serait un « manque ». La question « qu'y a-t-il ? » a, dit Quine, une réponse d'un mot, « tout », que chacun accepte ; le désaccord porte sur les cas (la métaphysique contemporaine part de cette question : voir le chapitre « La métaphysique analytique : renaissance, méthodes et critiques »).",
        },
        {
          b: "rem",
          titre: "rappel : la barbe de Platon",
          t: "Le point de départ de « De ce qui est » (1948) est le vieux casse-tête du non-être : pour nier que Pégase existe, il semble qu'il faille parler de lui, donc qu'il soit en quelque façon (la « barbe de Platon », qui ébrèche le rasoir d'Ockham). Quine fait parler McX et Wyman, qui accordent à Pégase une idée ou un être possible, et les congédie en suivant Russell : le nom « Pégase » devient un prédicat (« pégasiser »), et nier Pégase, c'est dire que rien ne pégasise. Le détail et la formalisation sont dans le chapitre « Les présupposés d'existence » de la logique « Logique libre » ; un précédent du kalām (le non-existant est-il une chose ?) dans le chapitre « L'être, l'existence et l'essence » du domaine « Métaphysique », section sur le thubūt muʿtazilite.",
        },
        {
          b: "def",
          titre: "engagement ontologique (Quine)",
          t: [
            "Une théorie est **engagée** envers des entités d'une certaine sorte si et seulement si ses variables liées doivent pouvoir prendre de telles entités pour valeurs pour que ce qu'elle affirme soit vrai. D'où la formule : **être, c'est être la valeur d'une variable**, qu'on trouve chez Quine dès 1939 et qui gouverne l'article de 1948.",
            "Sous forme enrégimentée : une théorie *T* s'engage envers des $F$ quand elle entraîne $∃x Fx$, qui se lit « il existe au moins un x tel que x est F ». Le quantificateur $∃x$ traduit « il y a » ; la variable $x$ est le pronom « quelque chose » ; être la **valeur** de la variable, c'est être l'une des choses que ce pronom peut désigner.",
            "Dans ce vocabulaire, une **entité** est n'importe quoi dont on peut se demander s'il existe : objet physique, nombre, classe, propriété, événement. Le mot n'a pas ici le sens plus étroit que lui donnent certains lexiques de métaphysique (une réalité obtenue par abstraction de la pensée) : il désigne tout ce qu'une ontologie peut compter.",
          ],
        },
        {
          b: "formule",
          f: "∃x(Cx ∧ Bx)",
          legende: "« Certains chiens sont blancs » ($C$ : « x est un chien », $B$ : « x est blanc »). La phrase engage envers des chiens et des choses blanches ; elle n'engage ni envers la « canitude » ni envers la « blancheur », car aucune variable ne doit les prendre pour valeur.",
        },
        {
          b: "formule",
          f: "∃x∃y(Ex ∧ Ey ∧ x ≠ y ∧ Ixy)",
          legende: "« Certaines espèces zoologiques sont interfécondes » ($E$ : « x est une espèce zoologique », $I$ : « x et y sont interféconds »). Ici les variables doivent prendre pour valeurs des **espèces**, entités abstraites : Quine (1948) admet qu'on s'y engage, au moins tant qu'on n'a pas trouvé de paraphrase qui l'évite.",
        },
        {
          b: "ex",
          titre: "paraphraser pour ne pas s'engager",
          t: [
            "« Il y a une différence d'âge entre Ali et Karim. » Prise à la lettre, la phrase quantifie sur des différences : $∃x(Différence(x) ∧ Entre(x, ali, karim))$. Une théorie qui l'affirme semble s'engager envers des objets d'un genre curieux, les différences.",
            "Étape 1 : on se demande ce que la phrase sert à dire. Elle sert à dire que l'un des deux est plus âgé que l'autre.",
            "Étape 2 : on paraphrase, avec $A$ : « x est plus âgé que y » : $A(ali, karim) ∨ A(karim, ali)$. Aucune variable ne parcourt plus de différences ; la nouvelle phrase n'engage qu'envers Ali et Karim.",
            "Étape 3 : on conclut. L'engagement envers les différences était une **façon de parler** dont on peut se passer. La paraphrase n'a pas à être synonyme de l'original (Quine se méfie de la synonymie) : il suffit qu'elle serve aux mêmes fins dans la théorie.",
          ],
        },
        { b: "h", t: "Enrégimenter : la notation canonique" },
        {
          b: "p",
          t: "Dans *Le mot et la chose* (1960), Quine précise la méthode. On **enrégimente** une théorie en la traduisant dans une **notation canonique** : la logique du premier ordre avec identité, faite de prédicats, de variables, de quantificateurs et de connecteurs. Les noms propres y sont éliminés au profit de prédicats (comme « pégasiser ») ; restent les variables liées, qui seules portent l'engagement. L'ontologie d'une théorie se lit alors sur ses quantificateurs, et nulle part ailleurs.",
        },
        {
          b: "def",
          titre: "ontologie et idéologie",
          t: "Quine appelle **ontologie** d'une théorie l'ensemble des objets sur lesquels portent ses variables, et **idéologie** l'ensemble de ses prédicats, c'est-à-dire de ce qu'elle peut dire de ces objets. Les prédicats n'engagent à rien par eux-mêmes : employer « rouge » engage envers des choses rouges, non envers la rougeur. On ne s'engage envers la rougeur que si l'on quantifie sur elle (« il y a une couleur que ces deux roses partagent »). C'est ce qui permet au nominaliste d'employer librement des prédicats.",
        },
        {
          b: "histoire",
          titre: "réalisme, conceptualisme, nominalisme",
          t: "Quine (1948) reconnaît dans la philosophie des mathématiques de son temps les trois partis de la querelle médiévale des universaux : le **réalisme** (des entités abstraites existent indépendamment de nous) revit dans le **logicisme** de Frege, Russell, Church et Carnap ; le **conceptualisme** (elles existent si nous les construisons) dans l'**intuitionnisme** de Poincaré, Brouwer et Weyl ; le **nominalisme** (il n'existe que des individus) dans le **formalisme** de Hilbert. En 1947, avec Goodman, il tente une reconstruction nominaliste des mathématiques, dont la première phrase dit : « nous ne croyons pas aux entités abstraites ». Il y renonce : les sciences ont besoin des classes, et il finit par les admettre, en platonicien à regret. Pour la querelle des universaux elle-même, voir le chapitre « Identité, individuation, universaux, parties et touts » du domaine « Métaphysique ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce que Quine admet", t: "Les objets physiques, conçus comme le contenu de portions de l'espace-temps, et les **classes** (les ensembles), parce que les mathématiques des sciences en ont besoin." },
            { titre: "Ce qu'il refuse", t: "Les **propriétés**, les **propositions** et les **significations**, faute de critère d'identité : quand deux propriétés sont-elles la même ? C'est la maxime « pas d'entité sans identité » (voir le chapitre « Identité relative, identité floue et critères d'identité »)." },
            { titre: "Les possibles", t: "Contre Wyman, qui peuple l'univers d'êtres possibles non actuels, Quine demande : le gros homme possible dans l'embrasure de cette porte et le chauve possible dans la même embrasure sont-ils un seul homme possible ou deux ? Faute de réponse, l'univers des possibles est surpeuplé et sans principe d'ordre. Quine avoue un goût pour les paysages désertiques." },
          ],
        },
        { b: "h", t: "L'argument d'indispensabilité" },
        {
          b: "p",
          t: "Pourquoi admettre les classes ? Parce que nos meilleures théories quantifient sur elles et sur les nombres, et que leur vérité l'exige. Le raisonnement, développé par Quine et par Hilary Putnam (*Philosophy of Logic*, 1971), porte leurs deux noms.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Nous devons admettre l'existence de toutes les entités indispensables à nos meilleures théories scientifiques, et seulement d'elles. (P1)",
            "Les entités mathématiques (nombres, fonctions, ensembles) sont indispensables à nos meilleures théories scientifiques : la physique ne s'énonce pas sans elles. (P2)",
            "Donc nous devons admettre l'existence des entités mathématiques. (C)",
          ],
        },
        {
          b: "argument",
          premisses: ["∀x(Mx → Ix)", "∀x(Ix → Ex)"],
          conclusion: "∀x(Mx → Ex)",
          legende: "Avec $M$ : « x est une sorte d'entité mathématique », $I$ : « x est indispensable à nos meilleures théories », $E$ : « nous devons admettre l'existence de x ». La forme est valide ; tout le débat porte sur les prémisses.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Field : les mathématiques ne sont pas indispensables", t: "Hartry Field (*Science Without Numbers*, 1980) réécrit la théorie de la gravitation de Newton sans quantifier sur des nombres, en ne parlant que de points et de régions de l'espace-temps. Les mathématiques deviennent un instrument commode, qui raccourcit les preuves sans ajouter de conséquences sur le monde physique. Il attaque la deuxième prémisse." },
            { titre: "Maddy : les savants ne croient pas tout ce qu'ils emploient", t: "Penelope Maddy (« Indispensability and Practice », 1992) observe que les physiciens emploient sciemment des idéalisations qu'ils savent fausses (un fluide continu, une surface sans frottement). Une théorie confirmée n'est donc pas crue dans toutes ses parties : la première prémisse décrit mal la pratique." },
            { titre: "Sober : les mathématiques ne sont pas mises à l'épreuve", t: "Elliott Sober (« Mathematics and Indispensability », 1993) : une confirmation est toujours **comparative** ; or toutes les théories rivales emploient les mêmes mathématiques, qui ne reçoivent donc aucune confirmation de leurs succès. Il vise le holisme qui soutient l'argument." },
          ],
        },
        { b: "h", t: "Les objections au critère" },
        {
          b: "cartes",
          items: [
            { titre: "La quantification substitutionnelle", t: "Ruth Barcan Marcus (années 1960) propose de lire $∃x Fx$ comme « au moins une **instance** F(t) est vraie », pour un nom t du langage. On peut alors quantifier sans parler d'objets. Quine répond que cette lecture échoue quand les objets dépassent les noms (il y a plus de nombres réels que de noms possibles), et qu'elle ne dit plus rien de l'ontologie. Le poids métaphysique de la différence entre lecture objectuelle et lecture substitutionnelle reste discuté : Susan Haack (*Philosophy of Logics*, 1978) en examine les enjeux, E. J. Lowe le juge faible. Voir le chapitre « Structures et vérité » de la logique « Logique des prédicats »." },
            { titre: "Il y a des choses qui n'existent pas", t: "Les héritiers de Meinong (Routley, Parsons, Priest) séparent « il y a » et « exister » : on peut quantifier sur Pégase sans lui accorder l'existence, et le quantificateur ne mesure plus l'ontologie. Voir les chapitres « Le prédicat d'existence » et « L'existence est-elle un prédicat ? » de la logique « Logique libre »." },
            { titre: "Un seul sens d'« exister » ?", t: "Ryle soutenait qu'« exister » n'a pas le même sens quand on parle d'esprits ou de corps (voir le chapitre « La philosophie du langage ordinaire : le second Wittgenstein, Ryle, Austin, Strawson, Grice » de ce domaine). Quine tient qu'il n'y a qu'un « il y a », celui de $∃x$, pour les nombres comme pour les corps ; E. J. Lowe (2002) y voit la position par défaut. Ne pas confondre avec l'univocité de l'être chez Duns Scot, qui porte sur Dieu et les créatures (voir le chapitre « Introduction à la métaphysique et son histoire »)." },
            { titre: "Le second ordre", t: "George Boolos (1984) soutient qu'un quantificateur du second ordre peut se lire au pluriel (« il y a des choses telles que… ») sans engager envers des ensembles : voir le chapitre « Est-ce encore de la logique ? » de la logique « Second ordre et ordre supérieur »." },
            { titre: "Le critère des vérifacteurs", t: "On s'engagerait envers ce qui **rend vraies** nos thèses, non envers les valeurs de nos variables (Heil, Cameron) ; Schaffer juge la question de l'existence moins importante que celle du fondamental. Voir le chapitre « Débats et critiques » de la logique « Vérifacteurs : ce qui rend vrai »." },
            { titre: "La paraphrase marche dans les deux sens", t: "William Alston (« Ontological Commitments », 1958) : si « il y a une différence d'âge entre Ali et Karim » et « Ali est plus âgé que Karim, ou l'inverse » disent la même chose, pourquoi la seconde révélerait-elle le vrai engagement plutôt que la première ? La paraphrase montre qu'on **peut** éviter un engagement ; elle ne dit pas laquelle des deux phrases décrit ce qu'il y a." },
          ],
        },
        {
          b: "piege",
          titre: "le critère dit ce qu'une théorie affirme, non ce qu'il y a",
          t: "Quine y insiste : on regarde les variables liées non pour savoir ce qu'il y a, mais pour savoir ce qu'une théorie, la nôtre ou celle d'un autre, **dit** qu'il y a. Le critère est un instrument de lecture. Savoir ce qu'il y a demande de choisir la meilleure théorie, et ce choix se fait par les critères ordinaires des sciences (simplicité, pouvoir explicatif, accord avec l'expérience). On peut accepter le critère sans accepter l'ontologie de Quine.",
        },
        {
          b: "retenir",
          t: [
            "Une théorie s'engage envers des $F$ si elle entraîne $∃x Fx$ : être, c'est être la valeur d'une variable.",
            "On enrégimente en logique du premier ordre ; les noms s'éliminent, les prédicats (l'idéologie) n'engagent à rien, la paraphrase permet d'éviter des engagements.",
            "Quine admet objets physiques et classes ; il refuse propriétés, propositions, significations et possibles (pas d'entité sans identité).",
            "Indispensabilité (Quine, Putnam) : nos meilleures théories quantifient sur des nombres, donc on doit les admettre ; objections de Field, Maddy, Sober.",
            "Objections au critère : quantification substitutionnelle, meinongiens, sens multiples d'« exister », second ordre pluriel, vérifacteurs, symétrie de la paraphrase.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "carnap",
      titre: "Le débat avec Carnap : cadres linguistiques, questions internes et externes",
      blocs: [
        {
          b: "p",
          t: "Vers 1950, la sémantique de Carnap, de Tarski et de Church parle volontiers de propriétés, de classes et de propositions. Les nominalistes, Goodman et Quine en tête, s'en inquiètent, et Ryle, dans un compte rendu sévère de *Signification et nécessité* (1949), reproche à Carnap de traiter toute expression comme le nom d'une chose. Carnap répond par un article court et décisif, pour montrer qu'un empiriste peut parler d'entités abstraites sans s'engager dans la métaphysique.",
        },
        {
          b: "histoire",
          titre: "« Empirisme, sémantique et ontologie » (1950)",
          t: "L'article paraît dans la *Revue internationale de philosophie* en 1950 ; Carnap l'ajoute en 1956 à la seconde édition de *Signification et nécessité*. Il y formule sa doctrine des **cadres linguistiques**, qui reste le point de départ des discussions de **métaontologie**, la réflexion sur ce que l'on fait quand on demande ce qui existe.",
        },
        {
          b: "def",
          titre: "cadre linguistique",
          t: "Un **cadre linguistique** est un système de nouvelles manières de parler, gouverné par des règles : on introduit un terme général (« nombre », « proposition », « chose »), de nouvelles variables qui parcourent ces entités, et des règles pour former et évaluer les phrases. Carnap en donne des exemples : le monde des choses, les nombres naturels, les propositions, les propriétés des choses, les nombres réels, le système des coordonnées spatio-temporelles de la physique.",
        },
        {
          b: "def",
          titre: "question interne, question externe",
          t: [
            "Une question **interne** se pose **dans** un cadre et se résout par ses méthodes. Dans le cadre des nombres, « y a-t-il un nombre premier plus grand que cent ? » se résout par l'analyse logique : la réponse est oui, et elle est analytique. Dans le cadre des choses, « y a-t-il une feuille blanche sur mon bureau ? », « le roi Arthur a-t-il vraiment vécu ? », « les licornes sont-elles réelles ? » se résolvent par l'enquête empirique.",
            "Une question **externe** porte sur l'existence ou la réalité du système d'entités **tout entier** : « les nombres existent-ils vraiment ? », « le monde des choses est-il réel ? », posées par le philosophe en dehors de tout cadre. Prises comme questions théoriques, elles n'ont, selon Carnap, aucun contenu cognitif. Elles n'ont de sens que comme questions **pratiques** : faut-il adopter ce cadre ? On en décide par son efficacité, sa fécondité, sa simplicité, non par le vrai et le faux.",
          ],
        },
        {
          b: "ex",
          titre: "« y a-t-il des nombres ? » : interne ou externe",
          t: [
            "Posée dans le cadre des nombres, la question est triviale. Le cadre contient « zéro est un nombre » ; une généralisation existentielle suffit (voir l'argument ci-dessous). La réponse est oui, et aucun mathématicien n'en doute.",
            "Le philosophe qui demande si les nombres existent « vraiment » ne veut pas de cette réponse : il veut savoir si le cadre lui-même correspond à une réalité. Pour Carnap, sa question ne se pose pas **dans** le langage des nombres, et il n'existe pas d'autre langage où la poser : elle ne peut être qu'un choix de langage déguisé en thèse.",
            "Conséquence : le réalisme (« les nombres existent ») et le nominalisme (« ils n'existent pas ») ne sont pas deux thèses rivales dont l'une serait vraie. Pris comme thèses, ce sont des pseudo-énoncés ; pris comme recommandations, des choix pratiques.",
          ],
        },
        {
          b: "argument",
          premisses: ["N(zéro)"],
          conclusion: "∃x Nx",
          legende: "La réponse interne à « y a-t-il des nombres ? » : de $N(zéro)$ (« zéro est un nombre »), qui suit des règles du cadre, on tire $∃x Nx$ par généralisation existentielle. La question est triviale ; ce n'est pas celle du philosophe.",
        },
        {
          b: "p",
          t: "Carnap conclut par un appel à la tolérance : prudence dans les affirmations, esprit critique dans leur examen, mais liberté dans le choix des formes de langage, que leur succès comme instruments jugera. On reconnaît le principe de tolérance de 1934, étendu à l'ontologie, et le refus de la métaphysique du Cercle de Vienne.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute question d'existence douée de sens se pose dans un cadre linguistique, dont les règles fixent comment y répondre. (P1)",
            "Les questions internes se tranchent par la logique, quand la réponse suit des règles du cadre, ou par l'expérience. (P2)",
            "La question externe ne se pose dans aucun cadre. (P3)",
            "Donc, comme question théorique, elle est dépourvue de sens ; il ne reste qu'une question pratique, le choix d'un cadre. (C)",
          ],
        },
        { b: "h", t: "La réponse de Quine (1951)" },
        {
          b: "p",
          t: "Quine répond la même année (« On Carnap's Views on Ontology », *Philosophical Studies*, 1951). Sa réponse a deux étages.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "1. Catégories et sous-classes",
              t: "La distinction de Carnap recouvre, dit Quine, celle entre questions de **catégorie** et questions de **sous-classe**. « Y a-t-il des nombres premiers plus grands que cent ? » demande si une sous-classe des valeurs d'une sorte de variables est vide ; « y a-t-il des nombres ? » demande si toute une sorte de variables a des valeurs. Mais cette différence dépend de la construction du langage. Qu'on emploie un seul genre de variables, qui parcourt tout ce qu'il y a, et « y a-t-il des nombres ? » devient une question de sous-classe comme une autre, à laquelle on répond par $∃x Nx$. La frontière est un fait de notation.",
            },
            {
              titre: "2. Plus d'analytique, plus de frontière",
              t: "Plus profondément, la distinction de Carnap repose sur celle de l'analytique et du synthétique : les réponses internes sur les nombres sont analytiques, le choix externe est pragmatique. Sans analyticité, il ne reste qu'un seul niveau. Le savant aussi choisit ses théories par simplicité et fécondité ; le philosophe qui choisit une ontologie ne fait rien d'autre. Les questions d'ontologie sont donc **au même rang que les questions des sciences de la nature** : réelles, révisables, tranchées par la meilleure théorie d'ensemble.",
            },
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "La distinction entre questions internes et externes n'est de principe que si l'on distingue de principe l'analytique et le synthétique. (P1)",
            "Il n'y a pas de distinction de principe entre l'analytique et le synthétique (« Les deux dogmes »). (P2)",
            "Donc il n'y a pas de distinction de principe entre questions internes et externes : l'ontologie est continue avec la science, et l'on répond à « y a-t-il des nombres ? » comme à toute question de théorie. (C)",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce qu'ils partagent", t: "Le refus d'une métaphysique a priori, au-dessus des sciences ; l'idée que le choix des formes de langage et de théorie est pragmatique ; la logique comme instrument." },
            { titre: "Ce qui les sépare", t: "Pour Carnap, deux niveaux : le choix d'un cadre (pratique) et les assertions faites dans le cadre (théoriques). Pour Quine, un seul tissu, révisable partout. D'où deux verdicts sur « les nombres existent-ils ? » : pseudo-question pour Carnap ; vraie question pour Quine, qui répond oui (indispensabilité)." },
            { titre: "La suite", t: "La victoire apparente de Quine, des années 1950 aux années 1970, a rendu sa respectabilité à l'ontologie et préparé la renaissance de la métaphysique (Kripke ; David Lewis, qui fut l'élève de Quine). Depuis les années 1990, le débat a repris : des néo-carnapiens contestent que les disputes d'ontologie soient substantielles, des néo-quiniens les défendent. Ces héritiers sont présentés dans le chapitre « La métaphysique analytique : renaissance, méthodes et critiques » (section « La métaontologie : Carnap, Quine et leurs héritiers »)." },
          ],
        },
        {
          b: "piege",
          titre: "Carnap n'est pas nominaliste",
          t: "On lit parfois que Carnap « nie l'existence » des nombres ou des propositions. C'est un contresens : dans le cadre des nombres, il affirme sans réserve qu'il y a des nombres, et même une infinité de nombres premiers. Ce qu'il refuse, c'est que la question **externe** soit une question de fait. Inversement, Quine n'est pas un métaphysicien au sens traditionnel : s'il admet les nombres, c'est parce que la physique en a besoin, non par une intuition d'un monde intelligible.",
        },
        {
          b: "retenir",
          t: [
            "Carnap (1950) : un cadre linguistique introduit des termes, des variables et des règles ; les questions internes se tranchent par la logique ou l'expérience ; la question externe n'a pas de sens théorique et se réduit à un choix pratique.",
            "Quine (1951) : la distinction se ramène à celle des catégories et des sous-classes, qui dépend de la notation ; surtout, elle suppose l'analytique et le synthétique. Sans eux, l'ontologie est continue avec la science.",
            "Les deux partagent l'antimétaphysique et le pragmatisme ; Quine l'étend à tout le tissu. Les héritiers du débat (métaontologie) sont présentés dans « La métaphysique analytique : renaissance, méthodes et critiques » (section « La métaontologie : Carnap, Quine et leurs héritiers »).",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "traduction",
      titre: "Traduction, référence et relativité ontologique",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « Langage, pensée, cognition et traduction » (domaine « Philosophie du langage », section « Incommensurabilité, traduction et indétermination ») expose la **traduction radicale** du *Mot et la chose* (1960) : le linguiste sans dictionnaire, le lapin, « gavagai », la signification stimulus, les phrases d'observation, et la thèse que plusieurs **manuels de traduction**, tous compatibles avec le comportement des locuteurs, peuvent se contredire sans qu'aucun fait ne tranche ; avec les objections de Chomsky et les prolongements de Davidson et de Dennett. On n'y revient pas. Cette section prend la thèse par l'autre bout : ce qu'elle fait à la **référence** et à l'**ontologie**.",
        },
        {
          b: "def",
          titre: "le mythe du musée",
          t: "Quine appelle **mythe du musée** la sémantique naïve pour laquelle les significations sont des pièces exposées et les mots, leurs étiquettes : changer de langue, ce serait changer d'étiquettes. Contre ce mythe, il pose que la signification est affaire de **comportement** : rien dans le sens d'un mot ne se trouve ailleurs que dans les dispositions des locuteurs à employer le mot, à approuver ou à refuser des phrases. Si deux traductions s'accordent avec toutes ces dispositions, aucune pièce cachée, dans un musée de l'esprit, ne donne raison à l'une.",
        },
        { b: "h", t: "L'inscrutabilité de la référence" },
        {
          b: "p",
          t: "Supposons la phrase « Gavagai ! » bien traduite par « Tiens, un lapin ! ». Reste le **terme** « gavagai ». Désigne-t-il des lapins ? Rien, dans les stimulations, ne l'établit. Chaque fois qu'un lapin est là, il y a aussi une **partie non détachée** de lapin, un **stade temporel** de lapin (le lapin pendant ces quelques secondes), un morceau de la **fusion** éparse de tous les lapins du monde, et la **lapinité** qui se manifeste. Les mêmes situations provoquent l'assentiment. Montrer du doigt n'aide pas : montrer un lapin, c'est montrer en même temps une partie de lapin et un stade de lapin.",
        },
        {
          b: "ex",
          titre: "« est-ce le même gavagai ? »",
          t: [
            "Le linguiste croit pouvoir trancher. Il montre la tête du lapin, puis la queue, et demande : « est-ce le même gavagai ? ». Si l'indigène acquiesce, « gavagai » désignerait des lapins entiers, puisque la tête et la queue sont des parties différentes.",
            "Mais pour poser la question, il a fallu traduire l'expression indigène de l'identité, « est-ce le même ». Cette traduction est elle-même une **hypothèse analytique**. Rends-la par « fait partie du même [lapin] que », et l'acquiescement confirme aussi bien la lecture « partie de lapin ».",
            "Il faut alors ajuster en même temps les pluriels, les pronoms, les nombres et l'identité : tout l'**appareil d'individuation** de la langue se traduit d'un bloc. Deux ajustements d'ensemble, l'un pour « lapin », l'autre pour « partie de lapin », s'accordent avec tout ce que disent et font les locuteurs.",
            "Conclusion : on ne découvre pas la référence d'un terme isolé ; on la fixe en même temps que la traduction de tout l'appareil, et plusieurs fixations restent possibles.",
          ],
        },
        {
          b: "def",
          titre: "inscrutabilité de la référence",
          t: "L'**inscrutabilité** (ou **indétermination**) **de la référence** est la thèse qu'aucun fait ne détermine si un terme désigne des lapins, des parties de lapins ou des stades de lapins, dès lors que des ajustements compensatoires ailleurs dans la traduction conservent la valeur de vérité de toutes les phrases et toutes les dispositions des locuteurs. C'est l'indétermination de la traduction ramenée aux termes.",
        },
        { b: "h", t: "Relativité ontologique et fonctions de substitution" },
        {
          b: "p",
          t: "Dans « La relativité de l'ontologie » (conférences de 1968, publiées en 1969), Quine tire la leçon chez lui : **la traduction radicale commence à la maison**. Rien ne fixe davantage la référence des mots de mon voisin, ni des miens ; traduire mon voisin mot pour mot est un choix commode, non une découverte. Demander à quoi un terme réfère n'a de sens que **relativement** à une langue de fond dans laquelle on répond, comme une position ou une vitesse n'a de sens que relativement à un système de coordonnées. En pratique, on arrête la régression en prenant les mots de sa langue maternelle tels qu'ils sont.",
        },
        {
          b: "def",
          titre: "fonction de substitution",
          t: "Une **fonction de substitution** (*proxy function*) associe à chaque objet un autre objet, de façon biunivoque : deux objets différents ont deux images différentes. Si l'on réinterprète chaque prédicat comme vrai des **images** des choses dont il était vrai, toutes les phrases gardent leur valeur de vérité, alors que chaque terme désigne désormais d'autres objets. Quine en donne un exemple extrême : faire désigner à chaque terme le « complément cosmique » de ce qu'il désignait, c'est-à-dire tout l'univers moins cet objet.",
        },
        {
          b: "structure",
          titre: "avant la substitution",
          structure: { domaine: ["1", "2", "3"], predicats: { L: ["1"], T: ["2"], P: [["2", "1"]] } },
          legende: "$L$ : « x est un lapin » ; $T$ : « x est une tête » ; $P$ : « x est une partie de y ». Le lapin est 1, sa tête est 2, et 3 est un caillou.",
        },
        {
          b: "structure",
          titre: "après la substitution",
          structure: { domaine: ["1", "2", "3"], predicats: { L: ["2"], T: ["3"], P: [["3", "2"]] } },
          legende: "On applique aux extensions la permutation qui envoie 1 sur 2, 2 sur 3 et 3 sur 1 : « lapin » est vrai de 2, « tête » de 3, et 3 est partie de 2.",
        },
        {
          b: "evaluateur-po",
          structure: { domaine: ["1", "2", "3"], predicats: { L: ["2"], T: ["3"], P: [["3", "2"]] } },
          formules: ["∃x Lx", "∃x∃y(Lx ∧ Ty ∧ Pyx)", "∀x(Lx → ¬Tx)", "∃x(¬Lx ∧ ¬Tx)", "∀x∀y(Pxy → Ly)"],
          legende: "Dans la structure obtenue par substitution, chaque phrase a la même valeur qu'avant. Aucune phrase vraie ne dit de quel élément « lapin » est vrai.",
        },
        {
          b: "thm",
          nom: "invariance par isomorphisme",
          t: "Soit une structure et une bijection *f* de son domaine sur un domaine (le même ou un autre). Interprétons, dans la nouvelle structure, chaque prédicat par l'image de son ancienne extension et chaque constante par l'image de son ancienne valeur. Alors toute formule close a la même valeur de vérité dans les deux structures.",
          preuve: [
            "On montre plus généralement, par induction sur les formules, qu'une assignation *g* satisfait $φ$ dans la première structure si et seulement si l'assignation qui envoie chaque variable sur l'image par *f* de sa valeur la satisfait dans la seconde.",
            "Pour une formule atomique, c'est la définition des nouvelles extensions. Les connecteurs passent tels quels. Pour $∃x φ$ : si un élément *d* convient dans la première structure, son image convient dans la seconde ; et comme *f* est une bijection, tout élément de la seconde est l'image d'un élément de la première, ce qui donne la réciproque. Une formule close ne dépend pas de l'assignation.",
          ],
        },
        {
          b: "p",
          t: "Quine en tire une thèse qu'il appellera **structuralisme global** : ce que nos théories fixent, ce n'est pas *quels* objets il y a, mais la **structure** des objets, à une permutation près. L'ontologie reste relative à une traduction ou à une réinterprétation ; ce qui ne bouge pas, c'est la vérité des phrases. Un argument de la même famille, tourné contre le réalisme métaphysique, sera repris par Putnam (« Models and Reality », 1980 ; voir le chapitre « Davidson, Kripke, Putnam : vérité, référence et retour de la métaphysique »).",
        },
        { b: "h", t: "Les raisons de l'indétermination, et les objections" },
        {
          b: "cartes",
          items: [
            { titre: "L'argument « par le bas »", t: "C'est celui de « gavagai » : la référence des termes n'est pas fixée par les stimulations, parce que tout l'appareil d'individuation se traduit d'un bloc." },
            { titre: "L'argument « par le haut »", t: "Quine l'oppose au premier en 1970 (« On the Reasons for Indeterminacy of Translation ») : si la physique est sous-déterminée par toutes les observations possibles, traduire la physique d'un autre l'est doublement, puisqu'il faut deviner à la fois sa théorie et le sens de ses mots." },
            { titre: "Evans (1975)", t: "Gareth Evans (« Identity and Predication ») soutient que les lectures rivales ne s'accordent pas avec **toutes** les phrases : elles prédisent des réponses différentes quand on combine les prédicats (devant un lapin brun à la queue blanche, y a-t-il un « gavagai blanc » ?). Le choix ne serait donc pas sans fait." },
            { titre: "Searle (1987)", t: "John Searle retourne l'argument : je sais, de mon propre point de vue, qu'en disant « lapin » je veux dire lapin et non stade de lapin ; si une théorie behavioriste du sens ne peut faire cette différence, tant pis pour le behaviorisme. Quine maintient qu'aucun fait ne s'ajoute à ce que montre le comportement." },
          ],
        },
        {
          b: "piege",
          titre: "inscrutable ne veut pas dire inconnu",
          t: "L'inscrutabilité n'est pas un scepticisme : Quine ne dit pas qu'il existe une référence que nous ne parvenons pas à connaître, il dit qu'il n'y a **pas de fait** de la référence au-delà de ce que fixent les dispositions de parole. Elle ne gêne pas la communication : on traduit, on se comprend, on agit ensemble. Et elle ne se confond pas avec la sous-détermination des théories par l'expérience, où plusieurs théories restent possibles alors qu'il y a un fait (voir le chapitre « Langage, pensée, cognition et traduction »).",
        },
        {
          b: "retenir",
          t: [
            "Contre le mythe du musée : la signification est affaire de dispositions observables.",
            "Inscrutabilité : lapins, parties de lapins, stades de lapins s'accordent avec toutes les stimulations, si l'on ajuste en bloc l'appareil d'individuation.",
            "Relativité ontologique : la référence n'a de sens que relativement à une langue de fond ; la traduction radicale commence à la maison.",
            "Fonctions de substitution : une bijection qui réinterprète tous les prédicats conserve la vérité de toutes les phrases ; nos théories fixent une structure, non ses objets (structuralisme global).",
            "Arguments par le bas et par le haut ; objections d'Evans et de Searle.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "naturalisme",
      titre: "Le naturalisme : la philosophie sans philosophie première",
      blocs: [
        {
          b: "p",
          t: "L'épistémologie naturalisée (« Epistemology Naturalized », conférence de Vienne, 1968) est exposée deux fois sur ce site : comme thèse sur la connaissance dans le chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie » (domaine « Théorie de la connaissance »), et comme moment de l'histoire de l'épistémologie dans le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » (domaine « Philosophie des sciences »), avec l'échec de la reconstruction de Carnap, la contenance réciproque de l'épistémologie et de la science, le bateau de Neurath et l'objection normative de Kim. On en rappelle l'idée : puisqu'on ne peut ni fonder la science sur des certitudes plus fermes qu'elle, ni la reconstruire à partir des seules données des sens, étudions comment, à partir des stimulations de leurs récepteurs, les humains construisent la science. Ici, on regarde ce que le naturalisme a fait à la **philosophie** elle-même.",
        },
        {
          b: "def",
          titre: "naturalisme (Quine)",
          t: "Le **naturalisme** est, selon la définition de Quine (1981), la reconnaissance que c'est à l'intérieur de la science elle-même, et non dans une philosophie préalable, que la réalité doit être identifiée et décrite. Il a deux faces : il n'y a **pas de philosophie première**, pas de point de vue extérieur à la science d'où l'on pourrait la fonder ; et la philosophie est **continue** avec la science, dont elle est la partie la plus générale et la plus abstraite.",
        },
        {
          b: "p",
          t: "« L'embarras humien est l'embarras humain », écrit Quine (1969) : nous n'avons pas de fondement, nous commençons au milieu, avec la science que nous avons, et nous la corrigeons de l'intérieur. La formule prolonge la leçon des deux dogmes : s'il n'y a pas de vérités analytiques, la philosophie ne peut plus se définir comme l'analyse a priori des significations, à l'abri des faits. Elle n'a plus de territoire propre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Physicalisme", t: "Rien ne change sans qu'il y ait un changement dans l'état ou la position d'objets physiques : la physique fixe tous les faits." },
            { titre: "Extensionnalisme", t: "Le langage de la science est extensionnel : « nécessairement » et les contextes de croyance n'y figurent pas comme notions de base. D'où la méfiance de Quine envers la logique modale quantifiée (voir le chapitre « La logique modale du premier ordre » de la logique « Logique modale ») et envers les attitudes propositionnelles." },
            { titre: "Behaviorisme en sémantique", t: "En psychologie, on peut choisir d'être behavioriste ou non ; en linguistique, selon Quine, on n'a pas le choix, car chacun a appris sa langue en observant le comportement verbal des autres." },
            { titre: "Ontologie scientifique", t: "Ce qu'il y a, c'est ce sur quoi quantifie notre meilleure théorie d'ensemble : objets physiques et classes (voir la section sur l'engagement ontologique)." },
            { titre: "Les dispositions", t: "Un terme de disposition (« soluble ») nomme, pour Quine, un état physique en attente d'une description de structure ; quand la chimie la donne, le terme devient respectable et, en principe, superflu (voir l'exemple « Les termes dispositionnels selon Quine » du chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants », section « Positivisme logique, Cercle de Vienne, Carnap et Quine »). La métaphysique récente a réhabilité les dispositions comme pouvoirs (voir la remarque « le retour des dispositions » dans « La métaphysique analytique : renaissance, méthodes et critiques », section « Les catégories : le carré ontologique de Lowe »)." },
          ],
        },
        { b: "h", t: "Ce que le naturalisme a changé" },
        {
          b: "p",
          t: "Après Quine, une large part de la philosophie analytique américaine se pense comme continue avec les sciences. La philosophie de l'esprit cherche à **naturaliser** le contenu mental (Dretske, Fodor, Dennett, qui fut l'élève de Quine ; voir le domaine « Philosophie de l'esprit »), l'épistémologie devient fiabiliste (Goldman), la métaphysique se veut parfois « naturalisée » (Ladyman et Ross ; voir le chapitre « La métaphysique analytique : renaissance, méthodes et critiques », section « Métaphysique naturalisée et réalisme structural »), et la philosophie expérimentale va jusqu'à faire des enquêtes sur nos intuitions (voir le chapitre « Les méthodes : analyse, explication, intuitions, expériences de pensée »). À l'inverse, des défenseurs de l'analyse conceptuelle et de l'a priori (Frank Jackson, George Bealer, Laurence BonJour) soutiennent que la philosophie garde une part de connaissance a priori ; et Timothy Williamson (*The Philosophy of Philosophy*, 2007) juge la frontière entre a priori et a posteriori moins profonde qu'on ne le croit, ce qui n'est ni un retour à Carnap ni une victoire de Quine. Le philosophe et anthropologue Ernest Gellner range le pragmatisme de Quine parmi les grandes théories de la science (une amélioration par touches successives, en continuité avec l'évolution biologique) : voir « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » (domaine « Philosophie des sciences », section « Les théories de la science et leurs thèmes ; le verdict de Gellner »).",
        },
        {
          b: "piege",
          titre: "naturaliser n'est pas abolir la philosophie",
          t: "Le naturalisme ne dit pas que la philosophie doit se taire, ni que seuls les physiciens ont le droit de parler. Quine a passé sa vie à faire de la logique, de l'ontologie et de la théorie de la connaissance. Il dit que ces disciplines n'ont ni méthode à part ni vérités à part : elles sont jugées, comme toute partie de la science, par leur contribution au tissu d'ensemble. On peut contester ce point (c'est l'objection normative, voir les chapitres cités), mais ce n'est pas une démission.",
        },
        {
          b: "retenir",
          t: [
            "Naturalisme : pas de philosophie première ; la philosophie est continue avec la science (définition de 1981).",
            "Il découle des deux dogmes : sans vérités analytiques, la philosophie n'est plus l'analyse a priori des significations.",
            "Thèses associées : physicalisme, extensionnalisme, behaviorisme en sémantique, ontologie de la meilleure théorie.",
            "Héritage : naturalisation de l'esprit et de la connaissance, métaphysique naturalisée, philosophie expérimentale ; résistance des défenseurs de l'a priori.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "reponses",
      titre: "Réponses, révisions et héritage",
      blocs: [
        {
          b: "p",
          t: "« Les deux dogmes » ont suscité une littérature immense. Le chapitre « Les sources du savoir : perception, raison, a priori et innéité » en retient deux réponses : qu'une distinction indéfinissable n'est pas pour autant inexistante (Grice et Strawson), et qu'il faut séparer analyticité métaphysique et épistémique (Boghossian, 1996). On complète ici le tableau, dans l'ordre chronologique.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Carnap : les postulats de signification (1952)",
              t: "Dans un langage construit, on déclare des **postulats de signification**, par exemple $∀x(Cx → ¬Mx)$ ; est analytique ce qui suit logiquement des postulats (c'est l'argument de la deuxième section). La réponse évite le cercle en le rendant explicite : on **décide** des postulats. En 1955 (« Meaning and Synonymy in Natural Languages »), Carnap propose aussi un test empirique pour les langues naturelles : décrire au locuteur des cas possibles (une créature imaginaire) et lui demander s'il y appliquerait le mot. Quine répond que la décision ne dit rien du statut de la connaissance ainsi obtenue.",
            },
            {
              titre: "Grice et Strawson : croire ou comprendre (1956)",
              t: "Outre l'argument de l'usage constant, ils comparent deux phrases étranges : « l'enfant de trois ans de mon voisin comprend la théorie des types de Russell » et « l'enfant de trois ans de mon voisin est un adulte ». La première est **incroyable** : on sait ce qu'il faudrait pour qu'elle soit vraie. La seconde est **inintelligible** tant que les mots gardent leur sens. Cette différence entre réviser une croyance et changer de sens est ce que l'analyticité voulait dire. Ils ajoutent : si parler de synonymie n'a pas de sens, parler de ce qu'une phrase signifie n'en a plus non plus.",
            },
            {
              titre: "Putnam : une distinction réelle mais triviale (1962)",
              t: "Hilary Putnam (« The Analytic and the Synthetic ») donne raison à Quine pour les concepts scientifiques liés à de nombreuses lois : l'expression classique de l'énergie cinétique a été révisée par la relativité sans qu'on change de sujet. Mais il y a des mots à **un seul critère**, comme « célibataire » : là, la distinction existe, et elle est philosophiquement sans importance. Plus tard (« ‹ Two Dogmas › Revisited »), il soutient qu'au moins un énoncé est a priori : « tout énoncé n'est pas à la fois vrai et faux ».",
            },
            {
              titre: "Quine lui-même (1974, 1991)",
              t: "Dans *The Roots of Reference* (1974) et « Two Dogmas in Retrospect » (1991), Quine admet une notion modeste : un énoncé est analytique pour un locuteur s'il l'a appris vrai en apprenant l'un de ses mots, comme « aucun célibataire n'est marié ». La notion est behaviorale et de bon aloi, mais elle n'a aucun des pouvoirs que l'empirisme logique prêtait à l'analyticité : elle n'explique ni la logique ni les mathématiques.",
            },
            {
              titre: "Aujourd'hui",
              t: "Le débat continue. Timothy Williamson (2007) imagine des logiciens compétents qui, pour des raisons théoriques (la portée existentielle de « tout », le vague), refusent « toute renarde est une renarde », et en conclut que comprendre un énoncé n'oblige jamais à l'accepter. David Chalmers (2011) relit « Les deux dogmes » et défend une forme d'analyticité compatible avec la révisabilité.",
            },
          ],
        },
        { b: "h", t: "L'héritage de Quine" },
        {
          b: "p",
          t: "Peu de philosophes ont eu autant d'élèves et d'adversaires qui se réclament de lui. Davidson a fait de la traduction radicale une **interprétation radicale** (voir le chapitre « Davidson, Kripke, Putnam : vérité, référence et retour de la métaphysique »). David Lewis, son élève, a défendu contre lui des mondes possibles bien réels. Kripke a rendu l'essentialisme respectable, malgré l'objection de Quine à la logique modale quantifiée. Les discussions de métaontologie partent toujours de son critère et de sa réponse à Carnap. En France, Quine a été lu, commenté et traduit notamment par Paul Gochet, Jean Largeault, Pierre Jacob et Sandra Laugier.",
        },
        {
          b: "retenir",
          t: [
            "Carnap répond par des postulats de signification (1952) et un test empirique des intensions (1955).",
            "Grice et Strawson : la différence entre l'incroyable et l'inintelligible est celle entre réviser une croyance et changer de sens.",
            "Putnam : Quine a raison pour les concepts liés à des lois, tort pour les mots à un seul critère ; au moins une vérité a priori (la non-contradiction minimale).",
            "Quine admet une analyticité behaviorale modeste, sans portée épistémologique ; Williamson et Chalmers relancent le débat.",
            "Héritiers et adversaires : Davidson, Lewis, Kripke, la métaontologie ; en France, Gochet, Largeault, Jacob, Laugier.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ───────── niveau 1
    {
      id: "q01",
      niveau: 1,
      notions: ["place"],
      type: "qcm",
      question: "Quelle est la relation de Quine à l'empirisme logique du Cercle de Vienne ?",
      options: [
        o("Il en est un héritier critique : il garde la logique moderne et l'empirisme, et rejette la distinction analytique/synthétique et le réductionnisme.", "C'est sa place dans l'histoire : la critique vient de l'intérieur, et Carnap fut son « plus grand maître ».", true),
        o("Il en est un adversaire continental, qui récuse la logique formelle.", "Quine est logicien de métier ; il fait de la logique du premier ordre l'instrument de sa philosophie."),
        o("Il fut l'un des fondateurs du Cercle et signa son manifeste de 1929.", "Le manifeste est l'œuvre de Carnap, Hahn et Neurath ; Quine, Américain, n'a visité Vienne qu'en 1932-1933."),
        o("Il reprend sans changement la doctrine de Carnap.", "Il en attaque deux piliers en 1951 : c'est ce qui l'a rendu célèbre."),
      ],
    },
    {
      id: "q02",
      niveau: 1,
      notions: ["analyticite"],
      type: "vraifaux",
      affirmation: "Au sens de Quine, « aucun homme non marié n'est marié » est une vérité logique.",
      juste: true,
      pourquoi: "Elle reste vraie quelle que soit l'interprétation des mots non logiques « homme » et « marié » : sa forme $∀x((Hx ∧ ¬Mx) → ¬Mx)$ est valide. C'est « aucun célibataire n'est marié » qui pose problème, parce qu'il faut un synonyme pour la ramener à cette forme.",
    },
    {
      id: "q03",
      niveau: 1,
      notions: ["engagement"],
      type: "qcm",
      question: "Que veut dire la formule « être, c'est être la valeur d'une variable » ?",
      options: [
        o("Une théorie s'engage envers les entités que ses variables liées doivent pouvoir prendre pour valeurs pour qu'elle soit vraie.", "C'est le critère d'engagement ontologique : on lit l'ontologie d'une théorie sur ses quantificateurs.", true),
        o("Tout ce qu'on peut nommer existe.", "Les noms n'engagent à rien chez Quine : il les élimine au profit de prédicats, précisément pour pouvoir nier l'existence de Pégase."),
        o("Seules les variables des mathématiciens désignent des êtres réels.", "Le critère vaut pour toute théorie et tout domaine : chiens, espèces, nombres."),
        o("Exister, c'est changer, comme une variable change de valeur.", "Jeu de mots sans rapport : la « variable » est celle de la logique, le pronom « quelque chose »."),
      ],
    },
    {
      id: "q04",
      niveau: 1,
      notions: ["cadres"],
      type: "vraifaux",
      affirmation: "Pour Carnap, « y a-t-il un nombre premier plus grand que cent ? » est une question interne au cadre des nombres, qui se résout par la logique.",
      juste: true,
      pourquoi: "Elle se pose dans le cadre et se tranche par ses règles : la réponse (oui) est analytique. C'est la question « les nombres existent-ils vraiment ? », posée hors de tout cadre, qui serait externe.",
    },
    {
      id: "q05",
      niveau: 1,
      notions: ["holisme"],
      type: "qcm",
      question: "Selon le holisme de la confirmation, qu'est-ce qui affronte le « tribunal de l'expérience » ?",
      options: [
        o("Un ensemble assez vaste de nos énoncés, et non chaque énoncé pris isolément.", "C'est la thèse de Duhem et de Quine : une expérience éprouve une conjonction d'hypothèses ; en 1951, Quine va jusqu'à dire la science entière.", true),
        o("Chaque énoncé, un par un, comme le voulait le critère de vérification.", "C'est précisément le second dogme que Quine rejette."),
        o("Seulement les énoncés analytiques.", "Pour l'empirisme logique, les énoncés analytiques sont justement ceux que l'expérience ne peut pas atteindre."),
        o("Seulement les énoncés d'observation, jamais les lois.", "Les lois aussi sont éprouvées, mais en bloc avec les autres hypothèses."),
      ],
    },
    {
      id: "q06",
      niveau: 1,
      notions: ["inscrutabilite"],
      type: "vraifaux",
      affirmation: "Selon Quine, montrer du doigt un lapin en disant « gavagai » suffit à établir que le mot désigne des lapins plutôt que des parties de lapins.",
      juste: false,
      pourquoi: "Montrer un lapin, c'est aussi montrer une partie de lapin et un stade de lapin : le geste ne départage pas les lectures. Seul l'ajustement de tout l'appareil d'individuation (pluriel, identité) les distingue, et plusieurs ajustements restent possibles.",
    },
    {
      id: "q07",
      niveau: 1,
      notions: ["naturalisme"],
      type: "qcm",
      question: "Que refuse le naturalisme de Quine ?",
      options: [
        o("Une philosophie première, qui fonderait la science depuis un point de vue extérieur à elle.", "C'est sa définition même : la réalité s'identifie et se décrit à l'intérieur de la science.", true),
        o("La logique formelle.", "Quine en fait au contraire l'instrument de sa philosophie."),
        o("L'existence d'objets physiques.", "Il les admet, avec les classes : ce sont les entités posées par notre meilleure théorie."),
        o("Toute théorie de la connaissance.", "Il garde une théorie de la connaissance, mais la fait entrer dans la psychologie et les sciences."),
      ],
    },
    {
      id: "q08",
      niveau: 1,
      notions: ["engagement"],
      type: "formaliser",
      phrase: "Certains chiens sont blancs.",
      dictionnaire: { C: "x est un chien", B: "x est blanc" },
      attendue: "∃x(Cx ∧ Bx)",
      explication: "La phrase quantifie sur des chiens (et des choses blanches). Ni la canitude ni la blancheur ne sont des valeurs de la variable : elle ne s'engage pas envers elles.",
    },
    {
      id: "q09",
      niveau: 1,
      notions: ["reductionnisme"],
      type: "vraifaux",
      affirmation: "Le second dogme est l'idée que chaque énoncé doué de sens, pris isolément, a son propre domaine d'expériences qui le confirmeraient ou l'infirmeraient.",
      juste: true,
      pourquoi: "C'est la forme affaiblie du réductionnisme, qui survit dans le critère de vérification. Quine lui oppose le holisme.",
    },
    // ───────── niveau 2
    {
      id: "q10",
      niveau: 2,
      notions: ["analyticite"],
      type: "validite",
      premisses: [],
      conclusion: "∀x((Hx ∧ ¬Mx) → ¬Mx)",
      consigne: "Avec $H$ : « x est un homme » et $M$ : « x est marié », « aucun homme non marié n'est marié » est-elle valide ?",
      explication: "Valide : quelle que soit l'interprétation de $H$ et de $M$, le conséquent répète un membre de l'antécédent. C'est la première classe d'énoncés analytiques, les vérités logiques.",
    },
    {
      id: "q11",
      niveau: 2,
      notions: ["analyticite"],
      type: "validite",
      premisses: [],
      conclusion: "∀x(Cx → ¬Mx)",
      consigne: "Avec $C$ : « x est célibataire » et $M$ : « x est marié », « aucun célibataire n'est marié » est-elle valide ? Sinon, construis un contre-modèle.",
      explication: "Non valide : une structure où un même élément est $C$ et $M$ la rend fausse. La logique ne connaît pas le sens de « célibataire » : il faut une définition, c'est-à-dire une synonymie, pour en faire une vérité logique. C'est la seconde classe, celle que Quine met en cause.",
    },
    {
      id: "q12",
      niveau: 2,
      notions: ["engagement"],
      type: "formaliser",
      phrase: "Il y a deux espèces zoologiques distinctes qui sont interfécondes.",
      dictionnaire: { E: "x est une espèce zoologique", I: "x et y sont interféconds" },
      attendue: "∃x∃y(Ex ∧ Ey ∧ x ≠ y ∧ Ixy)",
      explication: "Les variables doivent prendre des espèces pour valeurs : la phrase s'engage envers des entités abstraites, au moins tant qu'on ne la paraphrase pas autrement (Quine, 1948).",
    },
    {
      id: "q13",
      niveau: 2,
      notions: ["convention"],
      type: "qcm",
      question: "Quelle objection Quine fait-il, en 1936, à l'idée que la logique est vraie par convention ?",
      options: [
        o("Les conventions doivent être générales ; pour en tirer chaque vérité particulière, il faut déjà raisonner, donc déjà la logique.", "C'est la régression : la logique est supposée par l'usage même des conventions censées la fonder.", true),
        o("Les conventions sont arbitraires, donc la logique serait fausse.", "Quine ne dit pas que la logique est fausse ; il dit que la convention n'explique pas sa vérité."),
        o("Personne n'a jamais employé la logique.", "Absurde : c'est notre usage constant de la logique qui est en question."),
        o("La logique est une science empirique comme la chimie.", "Ce n'est pas la thèse de 1936 ; en 1951, Quine rendra la logique révisable, mais en la plaçant au centre du tissu, non comme une chimie."),
      ],
    },
    {
      id: "q14",
      niveau: 2,
      notions: ["cercle"],
      type: "qcm",
      question: "Que montre l'exemple de « créature qui a un cœur » et de « créature qui a des reins » ?",
      options: [
        o("Dans un langage extensionnel, l'interchangeabilité sans changement de vérité garantit seulement que deux expressions s'appliquent aux mêmes choses, non qu'elles sont synonymes.", "Les deux expressions s'échangent partout sans changer le vrai et le faux, sans avoir le même sens ; il faudrait « nécessairement » pour les séparer, et ce mot suppose l'analyticité.", true),
        o("Que ces deux expressions sont synonymes.", "Elles ont même extension (on le supposait), non même sens : c'est tout l'intérêt de l'exemple."),
        o("Que la biologie réfute la logique.", "L'exemple n'a rien de biologique : il porte sur la différence entre coextension et synonymie."),
        o("Que l'interchangeabilité est impossible.", "Elle est possible ; elle prouve seulement trop peu."),
      ],
    },
    {
      id: "q15",
      niveau: 2,
      notions: ["cadres"],
      type: "qcm",
      question: "Dans les termes de Carnap, de quelle sorte est la question « le roi Arthur a-t-il vraiment vécu ? » ?",
      options: [
        o("Interne au cadre des choses, et empirique.", "Elle se pose dans le langage des choses et se tranche par l'enquête historique.", true),
        o("Externe, donc sans contenu cognitif.", "Elle ne met pas en cause le cadre des choses tout entier, seulement l'existence d'un individu dans ce cadre."),
        o("Interne au cadre des nombres.", "Elle ne porte pas sur des nombres."),
        o("Interne et analytique.", "Les règles du cadre ne disent rien d'Arthur : il faut des documents, non une analyse logique."),
      ],
    },
    {
      id: "q16",
      niveau: 2,
      notions: ["paraphrase"],
      type: "vraifaux",
      affirmation: "Pour Quine, employer le prédicat « rouge » engage à l'existence d'une entité abstraite, la rougeur.",
      juste: false,
      pourquoi: "Les prédicats relèvent de l'idéologie d'une théorie, non de son ontologie : « rouge » est vrai de choses rouges. On ne s'engage envers la rougeur qu'en quantifiant sur elle (« il y a une couleur que… »).",
    },
    {
      id: "q17",
      niveau: 2,
      notions: ["inscrutabilite"],
      type: "qcm",
      question: "Qu'appelle Quine le « mythe du musée » ?",
      options: [
        o("La sémantique naïve selon laquelle les significations sont des pièces exposées et les mots leurs étiquettes.", "Changer de langue serait changer d'étiquettes ; Quine lui oppose une sémantique du comportement, où rien de caché ne départage deux traductions.", true),
        o("Le fait que les dictionnaires vieillissent.", "Ce n'est pas le sens de l'expression."),
        o("La thèse de Wittgenstein selon laquelle la signification est l'usage.", "Wittgenstein critique au contraire une image du même genre ; Quine en est proche sur ce point."),
        o("L'idée que les objets physiques sont des entités posées.", "C'est une autre thèse de Quine, sans rapport avec le musée."),
      ],
    },
    {
      id: "q18",
      niveau: 2,
      notions: ["holisme"],
      type: "vraifaux",
      affirmation: "Dans « Les deux dogmes », Quine soutient que même une loi logique comme le tiers exclu n'est pas à l'abri de la révision.",
      juste: true,
      pourquoi: "Aucun énoncé n'est immunisé ; il rappelle qu'on a proposé de réviser le tiers exclu pour simplifier la mécanique quantique. Il nuancera en 1970 : changer de logique, c'est peut-être changer de sujet.",
    },
    {
      id: "q19",
      niveau: 2,
      notions: ["indispensabilite"],
      type: "qcm",
      question: "Hartry Field réécrit la gravitation de Newton sans quantifier sur des nombres. Quelle prémisse de l'argument d'indispensabilité attaque-t-il ?",
      options: [
        o("Que les entités mathématiques sont indispensables à nos meilleures théories.", "Si l'on peut faire la physique sans elles, elles ne sont pas indispensables, et l'argument ne conclut plus.", true),
        o("Que nous devons admettre ce qui est indispensable à nos meilleures théories.", "C'est plutôt la prémisse que Maddy conteste."),
        o("Que la physique de Newton est vraie.", "Field prend Newton comme cas d'école ; la vérité de la théorie n'est pas l'enjeu."),
        o("Que la forme de l'argument est valide.", "La forme est valide, et Field n'en doute pas."),
      ],
    },
    // ───────── niveau 3
    {
      id: "q20",
      niveau: 3,
      notions: ["paraphrase"],
      type: "formaliser",
      phrase: "Ali est plus âgé que Karim, ou Karim est plus âgé qu'Ali (paraphrase de « il y a une différence d'âge entre Ali et Karim »).",
      dictionnaire: { A: "x est plus âgé que y", ali: "Ali", karim: "Karim" },
      attendue: "A(ali, karim) ∨ A(karim, ali)",
      explication: "La paraphrase ne quantifie plus sur des différences : elle n'engage qu'envers Ali et Karim.",
    },
    {
      id: "q21",
      niveau: 3,
      notions: ["engagement"],
      type: "validite",
      premisses: ["Cheval(pégase)"],
      conclusion: "∃x Cheval(x)",
      consigne: "En logique classique, de « Pégase est un cheval » peut-on conclure « il existe un cheval » ?",
      explication: "Valide : en logique classique, tout nom désigne un élément du domaine, et la généralisation existentielle s'applique. Employer un nom engage donc envers son porteur. C'est pourquoi Quine élimine les noms au profit de prédicats ; la logique libre, elle, modifie la règle.",
    },
    {
      id: "q22",
      niveau: 3,
      notions: ["engagement"],
      type: "validite",
      premisses: ["¬∃x Px"],
      conclusion: "¬∃x(Px ∧ ∀y(Py → y = x) ∧ Vx)",
      consigne: "Avec $P$ : « x pégasise » et $V$ : « x vole » : de « rien ne pégasise » suit-il « il est faux que l'unique chose qui pégasise vole » ?",
      explication: "Valide : s'il n'y a rien qui pégasise, il n'y a pas d'unique chose qui pégasise et vole. On nie que Pégase vole sans poser Pégase : c'est la solution de Russell et de Quine au casse-tête du non-être.",
    },
    {
      id: "q23",
      niveau: 3,
      notions: ["analyticite", "reponses"],
      type: "validite",
      premisses: ["∀x(Cx ↔ Hx ∧ ¬Mx)"],
      conclusion: "∀x(Cx → ¬Mx)",
      consigne: "Ajoute la définition de « célibataire » comme prémisse ($C$ : « x est célibataire », $H$ : « x est un homme », $M$ : « x est marié »). L'argument est-il valide ?",
      explication: "Valide : avec la définition, « aucun célibataire n'est marié » suit logiquement. La définition joue le rôle d'un postulat de signification (Carnap, 1952) ; la question de Quine est de savoir ce qui la distingue d'une vérité empirique très ferme.",
    },
    {
      id: "q24",
      niveau: 3,
      notions: ["reponse-carnap"],
      type: "qcm",
      question: "Comment Quine réinterprète-t-il, en 1951, la distinction de Carnap entre questions internes et externes ?",
      options: [
        o("Comme la distinction entre questions de sous-classe et questions de catégorie, qui dépend de la façon dont on a construit les sortes de variables.", "Avec un seul genre de variables, « y a-t-il des nombres ? » devient une question de sous-classe comme une autre : la frontière est un fait de notation.", true),
        o("Comme la distinction entre questions vraies et questions fausses.", "Une question n'est ni vraie ni fausse, et ce n'est pas l'analyse de Quine."),
        o("Comme la distinction entre questions scientifiques et questions religieuses.", "Rien de tel chez Quine."),
        o("Comme une distinction de principe, qu'il accepte.", "Il la rejette, précisément parce qu'elle suppose l'analytique et le synthétique."),
      ],
    },
    {
      id: "q25",
      niveau: 3,
      notions: ["inscrutabilite"],
      type: "qcm",
      question: "Pourquoi demander à l'indigène « est-ce le même gavagai ? » ne tranche-t-il pas entre « lapin » et « partie de lapin » ?",
      options: [
        o("Parce que l'expression indigène de l'identité doit elle-même être traduite, et qu'on peut la rendre par « fait partie du même [lapin] que ».", "Tout l'appareil d'individuation (identité, pluriel, pronoms) se traduit d'un bloc ; des ajustements compensatoires préservent les deux lectures.", true),
        o("Parce que l'indigène ne répond jamais.", "Le linguiste dispose de ses assentiments et de ses refus ; le problème n'est pas le silence."),
        o("Parce que les lapins n'ont pas de parties.", "Ils en ont ; c'est même ce qui rend la lecture rivale disponible."),
        o("Parce que l'identité n'existe pas dans les langues sans écriture.", "Affirmation gratuite : la difficulté est de traduction, non d'existence."),
      ],
    },
    {
      id: "q26",
      niveau: 3,
      notions: ["objections"],
      type: "qcm",
      question: "Que change la lecture substitutionnelle de $∃x Fx$ défendue par Ruth Barcan Marcus ?",
      options: [
        o("La phrase est vraie si l'une de ses instances F(t), pour un nom t du langage, est vraie : on quantifie sans parler d'objets.", "Le quantificateur ne mesure plus l'ontologie. Quine objecte que la lecture échoue quand il y a plus d'objets que de noms, comme pour les nombres réels.", true),
        o("Elle rend fausse toute phrase existentielle.", "Non : elle donne d'autres conditions de vérité, non la fausseté."),
        o("Elle oblige à admettre des objets possibles.", "Elle cherche au contraire à éviter tout engagement envers des objets."),
        o("Elle remplace les variables par des nombres.", "Les variables sont remplacées par des noms, non par des nombres."),
      ],
    },
    {
      id: "q27",
      niveau: 3,
      notions: ["cadres"],
      type: "vraifaux",
      affirmation: "Pour Carnap, la question externe « les nombres existent-ils vraiment ? » est une question théorique, dont la réponse est non.",
      juste: false,
      pourquoi: "Carnap ne répond ni oui ni non : prise comme question théorique, elle n'a pas de contenu cognitif ; elle n'a de sens que comme question pratique (faut-il adopter le cadre des nombres ?). Dans le cadre, il y a des nombres.",
    },
    {
      id: "q28",
      niveau: 3,
      notions: ["cercle"],
      type: "qcm",
      question: "Pourquoi les « règles sémantiques » de Carnap n'expliquent-elles pas, selon Quine, ce qu'est l'analyticité ?",
      options: [
        o("Elles définissent « analytique-dans-L₀ » par une liste, non « analytique » en général, et l'on ne sait pas ce qui fait d'une règle une règle sémantique.", "On obtient un mot nouveau pour chaque langage, non une explication de la notion commune.", true),
        o("Parce que Carnap n'a jamais construit de langage artificiel.", "Il en a construit plusieurs ; c'est justement leur usage que Quine examine."),
        o("Parce que les règles sémantiques sont toujours fausses.", "Quine ne dit pas qu'elles sont fausses, mais qu'elles n'expliquent rien."),
        o("Parce qu'elles ne s'appliquent qu'aux langues naturelles.", "Elles valent au contraire pour des langages construits."),
      ],
    },
    {
      id: "q29",
      niveau: 3,
      notions: ["reductionnisme"],
      type: "qcm",
      question: "Pourquoi Quine dit-il que les deux dogmes sont « au fond identiques » ?",
      options: [
        o("Si chaque énoncé a son contenu d'expérience à part, il est naturel de concevoir un cas limite, l'énoncé de contenu nul confirmé quoi qu'il arrive : l'analytique.", "Le second dogme rend le premier pensable ; le holisme, qui retire à l'énoncé isolé son contenu propre, les fait tomber ensemble.", true),
        o("Parce que Carnap les a défendus dans le même livre.", "Raison historique, qui n'explique rien du lien logique."),
        o("Parce que tous deux portent sur les mathématiques.", "Le second dogme porte sur tous les énoncés empiriques."),
        o("Parce que l'un est la négation de l'autre.", "Ce sont deux thèses compatibles, que l'empirisme logique soutenait ensemble."),
      ],
    },
    {
      id: "q30",
      niveau: 3,
      notions: ["indispensabilite"],
      type: "validite",
      premisses: ["∀x(Mx → Ix)", "∀x(Ix → Ex)"],
      conclusion: "∀x(Mx → Ex)",
      consigne: "Avec $M$ : « x est une sorte d'entité mathématique », $I$ : « x est indispensable à nos meilleures théories », $E$ : « nous devons admettre l'existence de x » : l'argument d'indispensabilité est-il valide ?",
      explication: "Valide : c'est la forme d'un syllogisme en Barbara. La discussion porte entièrement sur la vérité des prémisses (Field, Maddy, Sober).",
    },
    // ───────── niveau 4
    {
      id: "q31",
      niveau: 4,
      notions: ["cadres", "reponse-carnap"],
      type: "validite",
      premisses: ["N(zéro)"],
      conclusion: "∃x Nx",
      consigne: "Avec $N$ : « x est un nombre » : dans le cadre des nombres, de « zéro est un nombre » suit-il « il y a des nombres » ?",
      explication: "Valide, par généralisation existentielle : la question interne « y a-t-il des nombres ? » est triviale. Pour Carnap, le philosophe qui la pose « vraiment » pose donc une autre question, externe ; pour Quine, c'est une question de sous-classe comme une autre.",
    },
    {
      id: "q32",
      niveau: 4,
      notions: ["relativite"],
      type: "qcm",
      question: "Qu'est-ce qu'une fonction de substitution (*proxy function*) conserve, selon Quine ?",
      options: [
        o("La valeur de vérité de toutes les phrases, quand on réinterprète chaque prédicat par l'image de son extension.", "Les phrases restent vraies ou fausses ; seuls changent les objets auxquels réfèrent les termes. D'où le structuralisme global.", true),
        o("La référence de chaque terme.", "C'est justement ce qui change : « lapin » vise d'autres objets."),
        o("Le nombre de mots de la langue.", "Sans rapport : la langue ne change pas, seule son interprétation."),
        o("Seulement les phrases d'observation.", "Toutes les phrases sont conservées, théoriques comme d'observation."),
      ],
    },
    {
      id: "q33",
      niveau: 4,
      notions: ["relativite"],
      type: "modele",
      structure: { domaine: ["1", "2", "3"], predicats: { L: ["2"], T: ["3"], P: [["3", "2"]] } },
      formule: "∃x∃y(Lx ∧ Ty ∧ Pyx)",
      consigne: "Dans la structure obtenue par substitution (« lapin » vrai de 2, « tête » vrai de 3, et 3 partie de 2), la phrase « un lapin a une tête qui fait partie de lui » est-elle vraie ?",
      explication: "Vraie, comme avant la substitution : la phrase ne dit pas quel élément est le lapin. Toute phrase close garde sa valeur sous une bijection (invariance par isomorphisme).",
    },
    {
      id: "q34",
      niveau: 4,
      notions: ["reponses"],
      type: "qcm",
      question: "Que veulent montrer Grice et Strawson en opposant « l'enfant de trois ans de mon voisin comprend la théorie des types de Russell » et « l'enfant de trois ans de mon voisin est un adulte » ?",
      options: [
        o("La première est incroyable mais intelligible, la seconde inintelligible tant que les mots gardent leur sens : c'est la différence entre réviser une croyance et changer de sens.", "Cette différence est ce que la distinction analytique/synthétique voulait marquer ; elle se constate sans définition préalable.", true),
        o("Que les deux phrases sont également fausses.", "Elles sont peut-être fausses toutes deux, mais pas de la même manière : c'est le cœur de l'argument."),
        o("Que la théorie des types est trop difficile.", "L'exemple vise la sémantique, non la pédagogie."),
        o("Que Quine a raison.", "L'argument est dirigé contre Quine."),
      ],
    },
    {
      id: "q35",
      niveau: 4,
      notions: ["reponses"],
      type: "qcm",
      question: "Quelle est la position de Putnam dans « The Analytic and the Synthetic » (1962) ?",
      options: [
        o("Quine a raison pour les concepts scientifiques liés à de nombreuses lois, tort pour les mots à un seul critère comme « célibataire », où la distinction existe mais est philosophiquement sans importance.", "Exemple : l'expression de l'énergie cinétique a été révisée sans qu'on change de sujet ; rien de tel pour « célibataire ».", true),
        o("La distinction est une vérité de la physique.", "Putnam ne dit rien de tel."),
        o("Toutes les vérités sont analytiques.", "Ce serait un rationalisme extrême, étranger à Putnam."),
        o("Quine a entièrement tort.", "Putnam lui donne raison pour une large part du vocabulaire scientifique."),
      ],
    },
    {
      id: "q36",
      niveau: 4,
      notions: ["naturalisme"],
      type: "vraifaux",
      affirmation: "Pour Quine, l'épistémologie naturalisée ne doit pas se servir des résultats des sciences, sous peine de cercle vicieux.",
      juste: false,
      pourquoi: "Quine assume la contenance réciproque : l'épistémologie est une partie de la science qui étudie la science. Le cercle ne serait vicieux que si l'on prétendait fonder la science de l'extérieur, projet qu'il a abandonné.",
    },
    {
      id: "q37",
      niveau: 4,
      notions: ["holisme"],
      type: "qcm",
      question: "Quine écrit en 1951 que même la logique est révisable, puis en 1970 que celui qui révise la logique « change de sujet ». Comment comprendre cette tension ?",
      options: [
        o("La révisabilité est de principe ; mais celui qui rejette une loi logique donne en général un autre sens aux connecteurs, si bien qu'il ne contredit pas vraiment la loi classique.", "Les deux thèses visent des niveaux différents : la place de la logique dans le tissu, et l'identité des connecteurs. Le débat est repris dans le chapitre « Le dialethéisme ».", true),
        o("Quine s'est simplement contredit sans s'en apercevoir.", "On peut défendre une lecture cohérente, que Quine a lui-même suggérée."),
        o("En 1970, Quine revient à la distinction analytique/synthétique.", "Il ne la rétablit pas ; il parle du sens des connecteurs, non de vérités par le seul sens."),
        o("La logique n'a jamais fait partie du tissu des croyances.", "Elle en occupe le centre : c'est ce qui rend sa révision si coûteuse."),
      ],
    },
    {
      id: "q38",
      niveau: 4,
      notions: ["objections"],
      type: "qcm",
      question: "Sur l'univocité de l'existence, qu'oppose Quine à Ryle ?",
      options: [
        o("Il n'y a qu'un « il y a », celui que rend $∃x$, valable pour les nombres comme pour les corps.", "Ryle disait qu'« exister » a des sens différents pour les esprits et pour les corps ; Quine n'admet qu'un sens, celui du quantificateur.", true),
        o("« Exister » a autant de sens qu'il y a de catégories d'objets.", "C'est plutôt la thèse de Ryle."),
        o("Seul Dieu existe au sens propre.", "Thèse de théologie, étrangère à Quine."),
        o("L'univocité de l'être de Duns Scot.", "La thèse de Scot porte sur Dieu et les créatures ; il ne faut pas la confondre avec l'univocité du quantificateur."),
      ],
    },
    {
      id: "q39",
      niveau: 4,
      notions: ["engagement", "paraphrase"],
      type: "contremodele",
      vraies: ["∃x(Cx ∧ Bx)"],
      fausses: ["∃x Propriété(x)"],
      consigne: "Avec $C$ : « x est un chien », $B$ : « x est blanc ». Construis une structure où « certains chiens sont blancs » est vraie et où rien n'est une propriété. Qu'en conclure ?",
      explication: "Une telle structure existe : la phrase n'entraîne pas $∃x Propriété(x)$. Selon le critère de Quine, elle ne s'engage donc pas envers des propriétés. Exhiber un modèle sans $F$, c'est montrer qu'une théorie ne s'engage pas envers des $F$.",
    },
    // ───────── niveau 5
    {
      id: "q40",
      niveau: 5,
      notions: ["reponse-carnap"],
      type: "qcm",
      question: "Quel est le fond de la réponse de Quine à Carnap sur l'ontologie ?",
      options: [
        o("La distinction entre questions internes et externes repose sur celle de l'analytique et du synthétique ; sans elle, les questions d'ontologie sont au même rang que celles des sciences de la nature.", "Carnap tranche les questions internes sur les nombres analytiquement et la question externe pragmatiquement ; Quine n'a qu'un niveau, où tout choix de théorie est à la fois pragmatique et empirique.", true),
        o("Les nombres se perçoivent par les sens.", "Quine n'admet aucune perception des nombres ; il les admet comme indispensables à la théorie."),
        o("Les questions externes sont dénuées de sens, comme le dit Carnap.", "C'est la thèse de Carnap, que Quine conteste."),
        o("Le principe de tolérance est faux, parce qu'il n'existe qu'une seule logique.", "Quine ne conteste pas la liberté de choisir ses langages ; il conteste qu'on puisse séparer ce choix des affirmations faites dans le langage."),
      ],
    },
    {
      id: "q41",
      niveau: 5,
      notions: ["indispensabilite"],
      type: "qcm",
      question: "Quelle objection Penelope Maddy et Elliott Sober font-ils, chacun à sa manière, à l'argument d'indispensabilité ?",
      options: [
        o("Les mathématiques employées par une théorie confirmée ne reçoivent pas forcément la confirmation : les savants emploient des idéalisations qu'ils ne croient pas (Maddy), et toutes les théories rivales partagent les mêmes mathématiques (Sober).", "Ils visent le holisme, qui fait passer la confirmation de la théorie entière à chacune de ses parties.", true),
        o("La physique peut se faire sans nombres.", "C'est l'objection de Field, non celle de Maddy et de Sober."),
        o("La forme de l'argument est invalide.", "Elle est valide ; les objections portent sur les prémisses."),
        o("Les mathématiques sont analytiques, donc sans objet.", "C'est la position de l'empirisme logique que Quine rejette ; Maddy et Sober ne s'y rallient pas."),
      ],
    },
    {
      id: "q42",
      niveau: 5,
      notions: ["inscrutabilite"],
      type: "qcm",
      question: "Laquelle de ces objections à l'inscrutabilité de la référence est celle de Searle (1987) ?",
      options: [
        o("Je sais, de mon propre point de vue, qu'en disant « lapin » je veux dire lapin et non stade de lapin ; si le behaviorisme ne peut rendre compte de cette différence, il est réfuté.", "C'est une réduction à l'absurde par la première personne. Quine répond qu'il n'y a pas de fait au-delà des dispositions.", true),
        o("Les lectures rivales prédisent des réponses différentes quand on combine les prédicats.", "C'est l'objection d'Evans (1975)."),
        o("L'indétermination n'est qu'une sous-détermination ordinaire.", "C'est l'objection de Chomsky (1968)."),
        o("La traduction radicale ne commence pas à la maison.", "C'est nier une thèse de Quine, non formuler l'argument de Searle."),
      ],
    },
    {
      id: "q43",
      niveau: 5,
      notions: ["cercle"],
      type: "validite",
      premisses: ["∀x(Cx ↔ Rx)", "∃x(Cx ∧ Ax)"],
      conclusion: "∃x(Rx ∧ Ax)",
      consigne: "Avec $C$ : « x a un cœur », $R$ : « x a des reins », $A$ : « x est un animal domestique » : si deux prédicats ont la même extension, peut-on les échanger dans un contexte extensionnel sans changer la vérité ?",
      explication: "Valide : dans un contexte extensionnel, échanger deux prédicats coextensifs conserve la vérité. C'est pourquoi l'interchangeabilité ne distingue pas la synonymie de la simple coextension, ce qui fait la force de la deuxième étape de l'argument de Quine.",
    },
    {
      id: "q44",
      niveau: 5,
      notions: ["naturalisme"],
      type: "qcm",
      question: "Pourquoi le rejet de la distinction analytique/synthétique conduit-il au naturalisme ?",
      options: [
        o("Si aucune vérité n'est vraie par le seul sens, la philosophie ne peut plus se définir comme l'analyse a priori des significations, à l'abri des faits : elle devient une partie du savoir, révisable comme lui.", "La philosophie perd son territoire propre ; elle se fond dans le tissu, à son extrémité la plus générale.", true),
        o("Parce que la psychologie a démontré que les significations n'existent pas.", "Ce n'est pas un résultat de la psychologie, mais une conséquence de l'argument de Quine."),
        o("Parce que Carnap était naturaliste.", "Carnap tenait au contraire à la reconstruction rationnelle et à l'analyticité."),
        o("Parce que la logique est inutile en philosophie.", "Quine fait de la logique l'instrument de toute sa philosophie."),
      ],
    },
    {
      id: "q45",
      niveau: 5,
      notions: ["reponse-carnap", "place"],
      type: "vraifaux",
      affirmation: "Le différend entre Carnap et Quine porte sur l'existence des nombres : Carnap la nie, Quine l'affirme.",
      juste: false,
      pourquoi: "Carnap ne nie pas qu'il y ait des nombres : dans le cadre des nombres, il y en a. Il refuse la question externe comme question théorique. Le différend porte sur le statut des questions d'existence, et derrière lui sur l'analyticité.",
    },
    {
      id: "q46",
      niveau: 5,
      notions: ["convention", "place"],
      type: "qcm",
      question: "Quel rapport y a-t-il entre l'argument de « La vérité par convention » (1936) et le dialogue d'Achille et de la tortue de Lewis Carroll (1895) ?",
      options: [
        o("Dans les deux cas, une règle d'inférence ne peut pas être remplacée par un énoncé de plus sans régression : appliquer une convention générale suppose déjà l'inférence.", "Carroll montre que le modus ponens ne se réduit pas à une prémisse supplémentaire ; Quine, que la logique ne se tire pas de conventions qu'il faudrait appliquer logiquement.", true),
        o("Carroll démontre que la logique est conventionnelle.", "Carroll montre plutôt les limites de toute réduction des règles à des prémisses."),
        o("Aucun : l'un parle de logique, l'autre d'athlétisme.", "Achille et la tortue ne sont qu'un décor : le sujet est l'inférence."),
        o("Quine reprend à Carroll l'idée que la logique est empirique.", "Ni Carroll ni le Quine de 1936 ne le soutiennent."),
      ],
    },
    {
      id: "q47",
      niveau: 3,
      notions: ["naturalisme"],
      type: "qcm",
      question: "Comment Quine traite-t-il un terme de disposition comme « soluble » ?",
      options: [
        o("Comme le nom provisoire d'un état physique durable, qu'une description de structure, celle de la chimie moléculaire, viendra préciser.", "C'est la lecture physicaliste des dispositions : le terme est admis, en attendant que la science dise quelle structure fait qu'un corps se dissout.", true),
        o("Comme un pouvoir irréductible, aussi réel que les objets qui le portent.", "C'est la thèse que défendent aujourd'hui des métaphysiciens des pouvoirs, non celle de Quine."),
        o("Comme un mot dénué de sens, à chasser de la science.", "Quine n'est pas aussi sévère : il garde le terme, à condition d'y voir un état physique."),
        o("Comme une vérité analytique, vraie par le sens du mot.", "Quine rejette justement l'idée de vérités tenues pour vraies par le seul sens des mots."),
      ],
    },
  ],
};
