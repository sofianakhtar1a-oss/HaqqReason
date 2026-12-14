import type { Chapitre } from "../types";

export const raisonner: Chapitre = {
  id: "raisonner",
  titre: "Raisonner, argumenter, valider",
  resume: "Ce qu'est un argument, ce qui le rend valide, et pourquoi la forme compte plus que le contenu.",
  notions: [
    { id: "argument", nom: "Argument : prémisses, conclusion, mots indicateurs" },
    { id: "piliers", nom: "La logique, science du langage et du raisonnement" },
    { id: "pourquoi-formaliser", nom: "Pourquoi formaliser, et ce que cela ne fait pas" },
    { id: "proposition", nom: "Proposition et bivalence" },
    { id: "non-proposition", nom: "Ce qui n'est pas une proposition : question, ordre, exclamation, déclaration" },
    { id: "validite", nom: "Définition de la validité" },
    { id: "validite-verite", nom: "Validité et vérité ; argument correct" },
    { id: "donc-vocabulaire", nom: "« Donc » n'est ni vrai ni faux ; vocabulaire du raisonnement" },
    { id: "forme", nom: "La forme logique d'un argument" },
    { id: "forme-substitution", nom: "Substitution uniforme : de la forme à l'argument" },
    { id: "cas-validite", nom: "Les cas : validité nomologique, conceptuelle et formelle" },
    { id: "contre-exemple", nom: "Réfuter une forme par un contre-exemple" },
    { id: "types-raisonnement", nom: "Déduction, induction, prédiction, abduction" },
    { id: "modelisation", nom: "Modéliser : formaliser, calculer, interpréter" },
    { id: "plusieurs-logiques", nom: "Une logique, des logiques" },
    { id: "metalangage", nom: "Usage et mention, langage et métalangage" },
    { id: "langue-formelle", nom: "Langue naturelle et langue formelle" },
    { id: "syntaxe-semantique-pragmatique", nom: "Syntaxe, sémantique, pragmatique" },
    { id: "histoire-logique", nom: "Art, science ou calcul : conceptions de la logique" },
    { id: "premiers-signes", nom: "Lire les premiers signes : →, ¬, ∨, ∴, ⊨" },
  ],
  sections: [
    {
      id: "logique",
      titre: "Ce que fait la logique",
      blocs: [
        {
          b: "p",
          t: "Quand on débat, on avance des raisons pour soutenir une thèse. La logique ne demande pas si ces raisons sont vraies : c'est l'affaire de l'historien, du physicien ou du juge. Elle demande autre chose, plus précis : **si les raisons étaient vraies, la thèse le serait-elle forcément ?** Autrement dit, elle étudie le lien entre les raisons et la thèse.",
        },
        {
          b: "def",
          titre: "logique",
          t: [
            "Le mot **logique** vient du grec *logos* : la parole, le discours, et aussi la raison. La logique est l'étude du discours et, plus précisément, du raisonnement : elle cherche à dire quand un enchaînement de phrases est correct, **indépendamment de ce dont parlent les phrases**.",
            "Les dictionnaires la décrivent sous deux faces : la science du raisonnement correct (la déduction, mais aussi l'induction et l'hypothèse) et la science de la manière dont les vérités se formulent dans le discours. Pour Blanché (*Introduction à la logique contemporaine*), c'est la science ou théorie des raisonnements, ou inférences, valides. Les logiciens de Port-Royal (Arnauld et Nicole, 1662) en faisaient un art : « l'art de bien conduire sa raison dans la connaissance des choses, tant pour s'en instruire soi-même que pour en instruire les autres ».",
          ],
        },
        {
          b: "def",
          titre: "argument",
          t: [
            "Un **argument** est une suite de propositions dont l'une, la **conclusion**, est présentée comme découlant des autres, les **prémisses**.",
            "Dans un texte, la conclusion s'annonce souvent par « donc », « par conséquent », « c'est pourquoi », « il s'ensuit que » ; une prémisse par « car », « puisque », « en effet », « étant donné que », « or ». Ces mots sont des indices, pas des preuves : il faut lire le sens.",
            "En français courant, avoir « un argument » ou « une dispute » avec quelqu'un peut désigner une querelle. En logique, un argument est un ensemble de raisons qui soutiennent une thèse : deux personnes qui s'invectivent n'argumentent pas, elles s'opposent.",
          ],
        },
        {
          b: "ex",
          t: [
            "« Tout métal conduit l'électricité. Le cuivre est un métal. Donc le cuivre conduit l'électricité. »",
            "Prémisses : *tout métal conduit l'électricité* ; *le cuivre est un métal*. Conclusion : *le cuivre conduit l'électricité* (annoncée par « donc »).",
          ],
        },
        {
          b: "ex",
          titre: "un argument en une seule phrase",
          t: "« Il a un alibi ; il ne peut donc pas être le coupable. » Une prémisse (*il a un alibi*), une conclusion (*il n'est pas le coupable*), reliées par « donc » : un argument n'exige pas plusieurs phrases.",
        },
        {
          b: "piege",
          titre: "la conclusion n'est pas toujours à la fin",
          t: "« Le cuivre conduit l'électricité, puisque c'est un métal et que tout métal la conduit. » Ici la conclusion vient en premier ; « puisque » annonce les prémisses. Repère le rôle des phrases, pas leur place.",
        },
        {
          b: "h",
          t: "Deux piliers : le langage et le raisonnement",
        },
        {
          b: "p",
          t: "On associe d'ordinaire la logique au seul raisonnement : la conclusion suit-elle des prémisses ? Mais on ne contrôle aucun raisonnement avant d'avoir précisé de quelles phrases on parle (celles qui sont vraies ou fausses, les *propositions*), comment on les fabrique (négation, conjonction, quantification…) et comment on les lit sans ambiguïté. La logique repose donc sur deux piliers, le **langage** et le **raisonnement** : le premier dit quelles phrases on forme, le second comment on passe de l'une à l'autre en préservant la vérité. Les grands systèmes, d'Aristote à Frege, commencent d'ailleurs par régler la langue avant de dire quels raisonnements sont valides.",
        },
        {
          b: "p",
          t: "Le langage n'est pas un simple habillage de la pensée : il en est l'instrument (Boole en faisait la thèse de départ de sa logique symbolique, qui l'exploite systématiquement), et il la structure en retour. Aussi une grande part des erreurs de raisonnement est-elle d'abord une mauvaise lecture de l'énoncé : un « si… alors » dont on ne sait pas pour quels cas il vaut, un « ou » entendu tantôt exclusif, tantôt inclusif.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Clarifier le langage", t: "Dire ce que veulent dire « et », « ou », « si », « tout », et lever les ambiguïtés." },
            { titre: "Juger la validité", t: "Décider si une conclusion découle de ses prémisses." },
            { titre: "Formaliser", t: "Écrire les énoncés dans un langage précis, pour séparer la validité de ce dont on parle." },
            { titre: "Faire dialoguer syntaxe et sémantique", t: "Manipuler des signes d'un côté, interpréter ces signes de l'autre (voir « Parler de la langue » plus bas)." },
          ],
        },
        {
          b: "rem",
          titre: "deux sortes de relations",
          t: [
            "Un raisonnement relie des éléments. Tantôt ce sont des **classes** (« tous les hommes sont mortels » relie les hommes aux êtres mortels) : c'est le domaine de la logique « Syllogistique ». Tantôt ce sont des **propositions** (« si le Soleil connaît une éclipse totale, les étoiles seront visibles » relie deux faits) : c'est le domaine de ce cours. Boole appelait les premières des propositions « primaires » (elles portent sur des choses) et les secondes des propositions « secondaires » (elles portent sur des propositions) ; elles correspondent à peu près aux propositions catégoriques et hypothétiques de la tradition.",
          ],
        },
        {
          b: "h",
          t: "Pourquoi un langage formel ?",
        },
        {
          b: "p",
          t: "Dans une discussion, beaucoup de désaccords viennent de phrases comprises de deux façons. Pour qu'une preuve convainque, il faut des énoncés dont le sens est fixé sans équivoque : c'est la première raison de construire un langage formel. Formaliser n'appauvrit donc pas ce qu'on dit, cela le précise. L'objection classique est que trop de symboles étouffent l'intuition. La réponse : on ne formalise que pour lever un doute, puis on revient à la langue naturelle pour comprendre ; l'une sert l'autre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Réutiliser", t: "On raisonne souvent selon quelques formes seulement : montrer qu'une forme est valide (ou non) vaut pour tous les discours qui ont cette forme." },
            { titre: "Réfuter", t: "L'analyse de la forme montre qu'un discours est contradictoire, ou qu'il ne conclut pas." },
            { titre: "Mécaniser", t: "Une forme qui obéit à des règles peut être vérifiée, voire cherchée, par une machine : preuve automatique, vérification de programmes, circuits." },
          ],
        },
        {
          b: "rem",
          t: "Un système formel ressemble à un jeu : les phrases sont les pièces, certains coups sont permis, d'autres interdits. Cette rigidité, qui rend la langue formelle bien plus pauvre que le français, est aussi sa force : parce que les règles sont fixées une fois pour toutes, on peut démontrer des propriétés générales (ce qui est valide, ce qui est contradictoire) que le langage souple ne laisse pas voir. Le chapitre « Langage et métalangage » de la logique « Métathéorie » dit ce qu'est exactement un système formel. La logique formelle touche aussi aux mathématiques (preuves, fondements), à l'informatique (circuits, programmes, démonstration automatique), à la linguistique et à la philosophie : qui travaille sérieusement dans l'un de ces domaines gagne à la comprendre.",
        },
        {
          b: "h",
          t: "À quoi sert la logique, et à quoi elle ne sert pas",
        },
        {
          b: "p",
          t: "On raisonne souvent bien sans avoir appris une seule règle : les opérations de l'esprit se font naturellement, parfois mieux chez ceux qui n'ont rien étudié. La logique ne remplace pas cette aptitude, elle y réfléchit. Port-Royal lui donnait trois usages : être sûr qu'on use bien de sa raison ; découvrir et expliquer une erreur (on sent qu'un tableau est défectueux sans savoir dire pourquoi, jusqu'à ce que l'analyse nomme et localise la faute) ; mieux connaître la nature de l'esprit.",
        },
        {
          b: "piege",
          titre: "la logique ne rend pas meilleur penseur en tout",
          t: "Il serait faux de promettre qu'étudier la logique améliore le raisonnement quotidien. Des études suggèrent que ce qu'on apprend dans un domaine (la logique, les statistiques) ne se transfère pas spontanément ailleurs : nous cloisonnons nos acquis, et un excellent étudiant peut continuer à mal raisonner dans la vie courante. Le gain réaliste est plus modeste : on devient plus sensible aux formes de raisonnement défectueuses, surtout quand un problème est posé de façon à rappeler le cadre formel.",
        },
        {
          b: "rem",
          titre: "pourquoi étudier des phrases éclaire-t-il la pensée ?",
          t: [
            "Un argument : on peut attribuer à un chien une attente immédiate (il guette la porte), mais lui attribuer la pensée « mon maître reviendra après-demain » est difficile. Penser à ce qui est loin dans l'espace ou le temps, à des objets abstraits (les nombres, les ensembles) ou à des choses qui n'existent pas (un cercle carré) semble exiger un moyen d'expression, donc un langage, explicite ou implicite. Si la thèse est juste, étudier les formes du langage revient à étudier une part de la pensée.",
            "L'objection : l'absence de langage n'interdit pas la pensée, elle rend seulement difficile de la lui attribuer. La thèse reste donc discutée ; elle explique en tout cas pourquoi la logique, science de la forme des phrases, se prétend aussi science du raisonnement.",
          ],
        },
        {
          b: "rem",
          titre: "apprendre la logique : un savoir-faire",
          t: "La logique s'apprend comme une langue ou un instrument : en pratiquant. Suivre une correction n'est pas savoir faire l'exercice ; refais-le seul, puis fais-en d'autres, jusqu'à ce que les gestes deviennent des habitudes. La difficulté est surtout affaire de coup d'œil : reconnaître une même forme sous des mots différents, comme on apprend à reconnaître un oiseau ou une feuille d'arbre à l'aide d'un guide. Tu sais d'ailleurs déjà beaucoup sans le savoir : tu emploies correctement « si », « ou », « tous » ; le cours rend explicite ce savoir-faire. D'où une règle pour traduire une phrase en formule : commence par dire clairement, en français, ce qu'elle affirme.",
        },
        {
          b: "retenir",
          t: [
            "Un argument : des prémisses, et une conclusion présentée comme leur suite ; « donc », « car », « puisque » aident à les repérer, sans remplacer la lecture du sens.",
            "La logique étudie le lien entre les prémisses et la conclusion, non la vérité des prémisses.",
            "Deux piliers : le langage (quelles phrases on forme) et le raisonnement (quels passages sont permis).",
          ],
        },
      ],
    },
    {
      id: "propositions",
      titre: "Les propositions",
      blocs: [
        {
          b: "def",
          titre: "proposition",
          t: [
            "Une **proposition** est un énoncé qui est vrai ou faux : « Il pleut à Laval », « 7 est pair ». C'était déjà la définition d'Aristote : la phrase où réside le vrai ou le faux.",
            "Une question (« Pleut-il ? »), un ordre (« Ferme la porte ») ou une exclamation ne sont ni vrais ni faux : ce ne sont pas des propositions.",
            "Une même phrase peut dépendre du contexte (« Il pleut » : où, et quand ?) : on suppose ici que ce contexte est fixé, de sorte que la phrase exprime une proposition déterminée.",
          ],
        },
        {
          b: "p",
          t: "La logique classique repose sur le **principe de bivalence** : toute proposition a exactement une **valeur de vérité**, le vrai ou le faux, qu'on note V et F. Pense à un interrupteur : allumé ou éteint, jamais les deux à la fois, jamais entre les deux. Des logiques étudiées plus loin s'écartent de ce principe, de deux façons. Les unes admettent des phrases **ni vraies ni fausses**, ou vraies à un certain degré (logiques multivaluées, logique floue). Les autres admettent des phrases **à la fois vraies et fausses** : c'est le cas de la logique LP de Graham Priest, une logique dite paraconsistante, et Priest voit dans la phrase du menteur, « cette phrase est fausse », un exemple de telle phrase (voir le chapitre « La logique LP de Priest » de la logique « Logiques paraconsistantes »). Pour l'instant, on garde la bivalence.",
        },
        {
          b: "rem",
          titre: "phrase et proposition",
          t: "Une phrase appartient à une langue ; la proposition est ce qu'elle dit. « La neige est blanche » et « Snow is white » sont deux phrases, mais elles expriment la même proposition. À l'inverse, une phrase ambiguë en exprime plusieurs : « L'avocat est mûr » parle d'un fruit prêt à manger, ou d'un homme de loi d'âge mûr (d'autres ambiguïtés sont rangées au chapitre « Traduire le français en formules »). Ce que sont au juste les propositions (des pensées, des sens, des ensembles de situations ?), et même s'il faut admettre qu'il en existe, reste discuté. La logique n'a pas à trancher : elle travaille sur des phrases dont le sens est fixé, une lecture à la fois.",
        },
        {
          b: "rem",
          t: "Le mot « proposition » a deux sens usuels. Au sens de la logique, c'est un énoncé vrai ou faux, quel que soit son sujet (le monde, un circuit, des lampes). Dans le langage mathématique scolaire, on le réserve parfois aux énoncés qui parlent d'objets mathématiques et ne mettent en scène aucun locuteur (« je suis certain que… »). Ici, on prend le premier sens, mais on distingue toujours l'énoncé de l'acte qui le dit.",
        },
        {
          b: "histoire",
          titre: "des faits, pas des choses",
          t: "Wittgenstein ouvre le *Tractatus logico-philosophicus* (1921 ; traduction anglaise en 1922) en disant que le monde est l'ensemble des faits, non des choses (proposition 1.1), et qu'il se décompose en faits (1.2). La logique ne traite pas des choses mais des faits, que les propositions expriment.",
        },
        {
          b: "h",
          t: "Ce qui est une proposition, et ce qui n'en est pas",
        },
        {
          b: "cartes",
          items: [
            { titre: "Vrai ou faux n'est pas « fait vérifiable »", t: "« La rhubarbe est délicieuse » est affaire de goût, mais c'est le genre d'énoncé qui peut être vrai ou faux et servir de prémisse. De même, ignorer si un énoncé est vrai (« le roi Arthur a existé ») ne l'empêche pas d'être une proposition." },
            { titre: "Une question n'en est pas une, sa réponse si", t: "« Es-tu fatigué ? » n'est ni vrai ni faux ; la réponse « Je ne suis pas fatigué » l'est. Une question n'est jamais une prémisse, mais l'affirmation qui y répond peut l'être." },
            { titre: "La grammaire ne tranche pas", t: "« Ferme la porte » est un ordre ; « Tu fermeras la porte » est, grammaticalement, une affirmation sur l'avenir : elle sera vraie ou fausse selon ce que tu feras. Le critère logique est la possibilité d'être vrai ou faux, pas la forme de la phrase." },
            { titre: "Une exclamation se laisse tomber", t: "« Aïe » n'est ni vrai ni faux. Quand une exclamation accompagne une affirmation, elle n'ajoute rien à la valeur de vérité : « Aïe, je me suis fait mal au pied » vaut « Je me suis fait mal au pied »." },
          ],
        },
        {
          b: "def",
          titre: "trois tests pour reconnaître une proposition",
          t: [
            "1. Peut-on se demander si elle est vraie ou fausse, même si l'on ne sait pas y répondre (éventuellement selon la valeur de ses variables) ?",
            "2. Sait-on écrire sa négation ?",
            "3. Parle-t-elle seulement de son objet, sans mettre en scène quelqu'un qui parle, suppose, juge ou introduit un objet ?",
            "Une phrase qui réussit les trois tests est une proposition. Toute proposition a une négation ; la réciproque (« sans négation, pas de proposition ») est un critère à manier avec prudence. L'absence de quantificateur n'empêche pas d'être une proposition : « cos² x + sin² x = 3 » en est une (fausse pour toute valeur de *x*), comme « cos²(π/7) + sin²(π/7) = 3 ».",
          ],
        },
        {
          b: "p",
          t: "Faire des mathématiques, c'est examiner des objets (nombres, figures, fonctions) et en dire des choses vraies. On les nomme, puis on énonce des propositions qui racontent ce qui leur arrive : « tous les réels ont un carré positif » et « pour tout réel *x*, *x*² ≥ 0 » sont deux écritures d'une même proposition. Certaines se constatent (3 est un entier naturel) ; d'autres exigent une démonstration, c'est-à-dire un enchaînement de raisonnements qui partent d'informations acquises et en tirent de nouvelles. L'énoncé de Fermat (aucun triplet d'entiers non nuls ne vérifie *x*ⁿ + *y*ⁿ = *z*ⁿ pour *n* ≥ 3), formulé au XVIIᵉ siècle, est une information de même nature que « 3 est un entier naturel », mais elle n'a été établie qu'en 1994-1995 (Wiles). Les objets relèvent des noms, les informations des propositions ; la logique étudie comment ces propositions se fabriquent, quand elles sont vraies, et comment on passe de l'une à l'autre. Objection : la modélisation de situations concrètes fait aussi partie des mathématiques. Réponse : c'est une application, et c'est dans la théorie ainsi construite que la logique opère.",
        },
        {
          b: "def",
          titre: "langage et discours",
          t: [
            "Le **langage** mathématique, c'est les phrases qui parlent des objets (« *n* est pair ») et de rien d'autre. Le **discours** mathématique, c'est tout ce qui se dit quand on fait des mathématiques : « soit *x* un réel positif », « dans la suite, *n* désigne un entier », « supposons que… », « il suffit de montrer que… », « donc ». Ces expressions, dites **épimathématiques**, ne désignent aucun objet : elles disent au lecteur comment lire et compléter le texte. Elles ne sont ni vraies ni fausses, et n'ont pas de négation.",
            "Le discours organise le langage ; il n'est pas lui-même fait de propositions. La distinction ressemble à celle du langage-objet et du métalangage (voir « Parler de la langue » plus bas), sans s'y réduire. De même, « le théorème est évident » est un jugement sur un texte, non une affirmation sur des objets ; et « *n* ∈ ℕ » est une proposition quand on l'énonce comme affirmation, une convention de lecture quand on l'annonce comme cadre.",
          ],
        },
        {
          b: "rem",
          t: "Énoncer une proposition, c'est l'affirmer : un acte d'assertion, au sens des actes de langage d'Austin (dire, c'est parfois agir : poser, supposer, promettre ; voir le chapitre « Actes de langage, implicature et communication » du domaine « Philosophie du langage », espace « Philosophie »). Frege marquait cette affirmation par un signe de jugement, qui distingue la proposition simplement considérée de la proposition affirmée vraie ; ce trait est l'ancêtre du signe $⊢$ de démontrabilité.",
        },
        {
          b: "retenir",
          t: [
            "Une proposition est vraie ou fausse, même quand on ignore laquelle ; une question, un ordre, une exclamation n'en sont pas.",
            "Bivalence : en logique classique, toute proposition a exactement une des deux valeurs, V ou F.",
            "Plusieurs phrases peuvent exprimer la même proposition ; une phrase ambiguë en exprime plusieurs.",
            "Le discours (« soit… », « supposons… », « donc ») organise les propositions sans en être.",
          ],
        },
      ],
    },
    {
      id: "validite",
      titre: "La validité",
      blocs: [
        {
          b: "def",
          titre: "argument valide",
          t: [
            "Un argument est **valide** quand il est impossible que ses prémisses soient toutes vraies et sa conclusion fausse. On dit aussi que la conclusion **découle** des prémisses, ou qu'elle en est une **conséquence logique** : valide et conséquence logique sont deux noms pour la même chose.",
            "Un argument est donc **non valide** exactement quand on peut exhiber un cas qui rend toutes les prémisses vraies et la conclusion non vraie, c'est-à-dire fausse : un **contre-exemple**.",
          ],
        },
        {
          b: "p",
          t: "La validité ne dit rien de la vérité des prémisses. Elle dit seulement : *si* elles sont vraies, la conclusion l'est aussi. C'est une garantie conditionnelle, comme une machine qui ne fabrique jamais de faux à partir du vrai.",
        },
        {
          b: "ex",
          titre: "tester un argument, pas à pas",
          t: [
            "« Tous les chats sont des mammifères. Félix est un mammifère. Donc Félix est un chat. » (1) Suppose les prémisses vraies. (2) Cherche une situation où, malgré cela, la conclusion est fausse : Félix est un chien. Tous les chats sont bien des mammifères, Félix aussi, et pourtant Félix n'est pas un chat. (3) Tu tiens un contre-exemple : l'argument n'est pas valide.",
            "« Tous les chats sont des mammifères. Félix est un chat. Donc Félix est un mammifère. » Essaie de rendre la conclusion fausse : Félix n'est pas un mammifère. Mais alors, puisque tous les chats en sont, Félix n'est pas un chat, ce qui contredit la seconde prémisse. Aucune situation ne rend les prémisses vraies et la conclusion fausse : l'argument est valide.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Prémisses vraies, conclusion vraie", t: "L'argument peut être valide ou non : tout dépend du lien." },
            { titre: "Prémisses vraies, conclusion fausse", t: "L'argument est forcément **non valide** : c'est exactement ce que la validité interdit." },
            { titre: "Prémisses fausses, conclusion vraie", t: "Possible pour un argument valide, même quand toutes les prémisses sont fausses : « Tout poisson vole, le moineau est un poisson, donc le moineau vole. »" },
            { titre: "Prémisses fausses, conclusion fausse", t: "Possible aussi pour un argument valide, qu'une seule prémisse soit fausse (« Tout chat aboie, Félix est un chat, donc Félix aboie ») ou que toutes le soient (« Tout poisson aboie, Félix est un poisson, donc Félix aboie », Félix étant un chat)." },
          ],
        },
        {
          b: "rem",
          t: "On dit d'une proposition qu'elle est vraie ou fausse, et d'un argument qu'il est valide ou non valide : ne confonds pas les deux vocabulaires (dans l'usage courant, « correct » et « incorrect » servent aussi pour un raisonnement ; ici, « correct » a le sens précis défini plus bas). Deux cas limites, que le chapitre « Conséquence et équivalence » reprendra : un argument dont les prémisses ne peuvent pas être toutes vraies est valide (la condition « prémisses vraies et conclusion fausse » n'est jamais remplie), et un argument dont la conclusion ne peut pas être fausse l'est aussi.",
        },
        {
          b: "piege",
          titre: "entraîner n'est pas inférer",
          t: "Les prémisses **entraînent** la conclusion : c'est une relation entre des phrases. C'est **nous** qui **inférons** la conclusion à partir des prémisses : c'est un acte d'une personne. Dire que « les prémisses infèrent la conclusion » mélange les deux.",
        },
        {
          b: "h",
          t: "Ce que les faits décident, et ce qu'ils ne décident pas",
        },
        {
          b: "p",
          t: "La validité ne se lit pas sur le monde réel. Une seule configuration du réel suffit pourtant à trancher dans un sens : si, dans les faits, toutes les prémisses sont vraies et la conclusion fausse, alors notre monde est lui-même un contre-exemple et l'argument est non valide. Hors de ce cas, les faits n'apprennent rien sur la validité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Contester une prémisse", t: "Montrer qu'une prémisse n'est pas vraie. C'est une affaire de faits, hors de la logique : à chacun sa science." },
            { titre: "Contester l'inférence", t: "Exhiber un contre-exemple : un cas où les prémisses sont vraies et la conclusion fausse. C'est la seule voie qui relève de la logique." },
          ],
        },
        {
          b: "def",
          titre: "argument correct",
          t: "Un argument est **correct** (on dit aussi **solide**, en anglais *sound*) quand il est valide **et** que toutes ses prémisses sont vraies. Sa conclusion est alors forcément vraie.",
        },
        {
          b: "piege",
          titre: "valide ne veut pas dire vrai",
          t: [
            "Un argument valide peut avoir une conclusion fausse : il suffit qu'une prémisse soit fausse.",
            "À l'inverse, une conclusion vraie ne prouve pas que l'argument est valide : « Paris est en France, donc l'eau bout à 100 °C au niveau de la mer » a une prémisse et une conclusion vraies, mais la conclusion ne découle en rien de la prémisse.",
          ],
        },
        {
          b: "histoire",
          titre: "Descartes, Port-Royal et la validité",
          t: [
            "Depuis Descartes (1596-1650 ; *Discours de la méthode*, 1637 ; *Méditations*, 1641), on rêve de fonder toute connaissance sur quelques vérités incontestables, dont on tirerait le reste par des inférences valides. Ce fondationnalisme est aujourd'hui discuté (on peut aussi tenir une connaissance sans fondement absolu), mais il montre pourquoi la validité est requise : des prémisses vraies ne servent à rien sans règles qui préservent la vérité.",
            "Port-Royal (1662) en tire la leçon inverse : les hommes se trompent bien plus en raisonnant sur de faux principes qu'en raisonnant mal sur de bons principes. La logique contrôle la validité, jamais la solidité des prémisses.",
          ],
        },
        {
          b: "p",
          t: "Valider ne force donc à accepter la conclusion que si l'on accepte les prémisses. Si l'on retire une prémisse, notée $p$ (une lettre qui tient la place d'une proposition), d'un argument valide et qu'on en fait la condition d'une conclusion conditionnelle (« si $p$, alors la conclusion »), l'argument reste valide mais ne prouve plus rien d'absolu tant que la condition n'est pas établie : on peut tout lui accorder sans rien avoir concédé. Distingue « valide » (la forme est bonne) et « prouve la conclusion » (en outre, les prémisses sont vraies).",
        },
        {
          b: "retenir",
          t: [
            "Valide : impossible d'avoir des prémisses vraies et une conclusion fausse ; non valide : il existe un contre-exemple.",
            "Correct : valide et à prémisses vraies ; la conclusion est alors vraie.",
            "La seule combinaison qu'un argument valide exclut : prémisses vraies, conclusion fausse.",
          ],
        },
        {
          b: "h",
          t: "« Donc » n'est ni vrai ni faux",
        },
        {
          b: "p",
          t: "« Si $p$ alors $q$ » est une proposition : vraie ou fausse, sans que $p$ ni $q$ le soit forcément. « $p$ donc $q$ » n'en est pas une : c'est un raisonnement. Dire « $p$, donc $q$ », c'est affirmer trois choses : $p$ est vrai, $q$ est vrai, et $q$ se tire de $p$ (souvent grâce à une règle « si $p$ alors $q$ »). La troisième affirmation porte sur la validité du passage, non sur la vérité d'une proposition. Une inférence comme « *n* est pair, donc *n*² est pair » est ainsi bonne ou mauvaise, non vraie ou fausse ; son instance « 3 est pair, donc 3² est pair » a une prémisse et une conclusion fausses, et le passage reste bon : la dire « vraie » serait bizarre.",
        },
        {
          b: "p",
          t: "Voici quatre « donc » à comparer, tous fondés sur la règle « tout multiple de 4 est pair ». Trois critères, indépendants : la vérité des prémisses, la vérité de la conclusion, la validité du passage.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Prémisse vraie, conclusion vraie, passage valide", t: "Tout multiple de 4 est pair ; 12 est multiple de 4 ; donc 12 est pair." },
            { titre: "Prémisse fausse, conclusion vraie, passage valide", t: "Tout multiple de 4 est pair ; 14 est multiple de 4 (faux) ; donc 14 est pair (vrai)." },
            { titre: "Prémisse fausse, conclusion fausse, passage valide", t: "Tout multiple de 4 est pair ; 13 est multiple de 4 (faux) ; donc 13 est pair (faux)." },
            { titre: "Prémisse vraie, conclusion vraie, passage non valide", t: "Tout multiple de 4 est pair ; 12 est pair ; donc 12 est multiple de 4. Tout est vrai, mais 14 est pair sans être multiple de 4 : c'est l'affirmation du conséquent, une faute étudiée plus bas (section « La forme logique »)." },
          ],
        },
        {
          b: "rem",
          t: "Quand quelqu'un dit « Si je vois de la lumière sous la porte, je suis sûr qu'il est chez lui », il engage sa certitude : on lui répond « tu as raison » ou « tu as tort », plutôt que « vrai » ou « faux ». Derrière son raisonnement se cache une proposition (« toute situation où il y a de la lumière sous la porte est une situation où il est chez lui »), que l'on peut, elle, déclarer vraie ou fausse ; mais ce n'est pas ce qui est dit. De même, « Marc voit que ABCD a quatre angles droits ; il en déduit que c'est un carré » parle de Marc et de son raisonnement, pas seulement du quadrilatère : on la juge correcte ou non (ici non, car un rectangle suffit). Le vocabulaire à tenir : une proposition est vraie ou fausse ; un raisonnement est valide ou non.",
        },
        {
          b: "h",
          t: "Écrire un argument : $→$, $∴$ et $⊨$",
        },
        {
          b: "p",
          t: "Pour écrire un argument en colonne, on place les prémisses l'une sous l'autre et on précède la conclusion du signe $∴$, lu « donc » ou « par conséquent ». En ligne, on sépare les prémisses par des virgules : $p ∨ q, ¬p ∴ q$, qui se lit « $p$ ou $q$ ; non $p$ ; donc $q$ » (le signe $∨$ se lit « ou », le signe $¬$ « non »).",
        },
        {
          b: "argument",
          premisses: ["p ∨ q", "¬p"],
          conclusion: "q",
          legende: "Ou bien le majordome, ou bien le jardinier ($p ∨ q$) ; ce n'est pas le majordome ($¬p$) ; donc c'est le jardinier ($q$).",
        },
        {
          b: "cartes",
          items: [
            { titre: "$→$ : un connecteur", t: "Il vit à l'intérieur d'une prémisse, comme « si… alors » dans une phrase : $p → q$ se lit « si $p$, alors $q$ » ; c'est une formule, vraie ou fausse." },
            { titre: "$∴$ : le rôle d'une phrase", t: "Il indique seulement quelle phrase est la conclusion. Il appartient au métalangage : ce n'est pas un connecteur, il ne se combine pas avec $∧$ (« et ») ou $→$." },
            { titre: "$⊨$ : la conséquence", t: "Il affirme qu'une conclusion découle de prémisses : $p ∧ q ⊨ p$ se lit « $p$ et $q$ a pour conséquence $p$ ». Il ne se confond ni avec $∴$ (qui présente un argument sans l'affirmer valide) ni avec $→$." },
          ],
        },
        {
          b: "piege",
          titre: "une implication vraie n'est pas une conséquence",
          t: "Prenons $p$ = « l'herbe est verte » et $q$ = « la neige est blanche ». Les deux sont vraies, donc $p → q$ est vraie. Pourtant $p ⊨ q$ est fausse : il existe une situation où l'herbe est verte et la neige n'est pas blanche, c'est un contre-exemple. Une implication vraie n'est une conséquence que si elle est vraie dans **tous** les cas, c'est-à-dire si c'est une tautologie (le chapitre « Conséquence et équivalence » donne le détail : $p ⊨ q$ équivaut à $⊨ p → q$).",
        },
      ],
    },
    {
      id: "forme",
      titre: "La forme logique",
      blocs: [
        {
          b: "p",
          t: "Compare ces deux arguments : « S'il gèle, la route est glissante ; or il gèle ; donc la route est glissante » et « Si le nombre est pair, il est divisible par 2 ; or il est pair ; donc il est divisible par 2 ». Ils parlent de choses sans rapport, mais ils ont la même **forme** : *si A, alors B ; or A ; donc B*.",
        },
        {
          b: "def",
          titre: "forme logique",
          t: "La **forme logique** d'un argument est ce qui reste quand on remplace ses propositions élémentaires par des lettres, en gardant les mots logiques (non, et, ou, si… alors, tous, quelques…). Une forme est **valide** quand tous les arguments qui ont cette forme sont valides.",
        },
        {
          b: "argument",
          premisses: ["p → q", "p"],
          conclusion: "q",
          legende: "La forme du modus ponens : si $p$ alors $q$ ; or $p$ ; donc $q$. Le chapitre « Les connecteurs, un par un » étudie la flèche $→$ de l'implication.",
        },
        {
          b: "def",
          titre: "substitution uniforme",
          t: "Pour passer d'une forme à un argument, on remplace chaque lettre par une expression, **la même partout pour une même lettre**. Deux arguments ont la même forme quand on peut les obtenir l'un et l'autre par substitution uniforme à partir du même schéma, et un argument est **formellement valide** quand tous les arguments de même forme sont valides.",
        },
        {
          b: "ex",
          titre: "une substitution qui révèle l'invalidité",
          t: [
            "Schéma : *A est un X ou un Y ; A n'est pas un Y ; donc A est un Z*. En remplaçant A par Léa, X par cardiologue, Y par dentiste et Z par médecin du cœur, on obtient un argument qui paraît valide : le sens de « médecin du cœur » vient à son secours.",
            "Mais le même schéma donne aussi « Mei est mathématicienne ou botaniste ; elle n'est pas botaniste ; donc Mei est acrobate », dont les prémisses peuvent être vraies et la conclusion fausse. Le premier argument n'est donc pas valide **par sa forme**, seulement par le sens des mots.",
          ],
        },
        {
          b: "p",
          t: "C'est la grande découverte des logiciens, depuis Aristote : **la validité dépend de la forme, pas du contenu**. Un argument peut même parler de choses qui n'existent pas et rester valide : « Tous les glorps sont bleus, Zim est un glorp, donc Zim est bleu. »",
        },
        {
          b: "rem",
          titre: "la forme ne dépend pas de la langue",
          t: "« Si A alors B ; A ; donc B » vaut en français, en arabe, en anglais ou en ourdou : c'est la forme, non les mots, qui fait la validité. Traduire d'une langue en formules revient à retrouver cette structure commune, ce qui fait de la logique un outil d'étude du langage.",
        },
        {
          b: "rem",
          titre: "comprendre, c'est savoir inférer",
          t: "Qu'est-ce que comprendre une phrase ? Une réponse, dite inférentialiste : c'est, entre autres, savoir ce qui en découle et ce dont elle découle. Qui accepte « Si Socrate est sage, il est heureux » et « Socrate est sage » sans en tirer « Socrate est heureux » n'a pas compris le « si… alors » : le sens d'un connecteur se manifeste par les inférences qu'il autorise, et c'est l'idée de départ de la déduction naturelle (règles d'introduction et d'élimination). Objection : on peut comprendre une phrase sans en tirer toutes les conséquences (nous ne voyons pas toutes celles d'un axiome). Réponse : la compréhension porte sur les inférences élémentaires.",
        },
        {
          b: "h",
          t: "Quels cas compte-t-on ?",
        },
        {
          b: "p",
          t: "Dire qu'il est « impossible » que les prémisses soient vraies et la conclusion fausse suppose qu'on dise ce qu'on admet comme **cas**, c'est-à-dire comme scénario hypothétique. Le mot peut s'entendre de façons très diverses, et chaque choix donne une notion de validité différente : plus on restreint les cas, moins il y a de contre-exemples, donc plus d'arguments paraissent valides.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les cas qui respectent les lois de la nature", t: "Validité **nomologique** : « Un vaisseau a parcouru en 6 heures la distance entre deux astres ; donc cette distance est inférieure à 6,5 milliards de kilomètres » (c'est la distance parcourue par la lumière en 6 heures). Valide si l'on interdit les scénarios qui violent la physique, non valide si l'on admet un vaisseau plus rapide que la lumière." },
            { titre: "Les cas qui respectent les liens de sens entre les mots", t: "Validité **conceptuelle** : « Léa est cardiologue ; donc Léa est médecin du cœur » n'a aucun contre-exemple concevable, car « cardiologue » signifie « médecin du cœur »." },
            { titre: "Tous les cas où seule la forme compte", t: "Validité **formelle** : celle de la logique. On accepte même des scénarios inconcevables au sens ordinaire (une cardiologue qui n'est pas médecin du cœur), pour que seuls les mots logiques comptent et que les autres soient traités comme des lettres quelconques." },
          ],
        },
        {
          b: "ex",
          titre: "garder la forme, changer les mots",
          t: [
            "« Ce cheval est une jument ; donc c'est une femelle » est valide par le sens de « jument ». Pour s'en assurer, on garde la forme et on change les mots : « Ce cheval est une jument ; donc c'est une cathédrale » est de même forme, et non valide. La forme ne suffit donc pas à garantir le premier.",
            "De même, « Ce mur est entièrement vert ; donc il n'est pas entièrement rouge » est valide à cause de ce que sont les couleurs, tandis que « … donc il n'est pas entièrement brillant » est de même forme et non valide.",
          ],
        },
        {
          b: "p",
          t: "Comparons deux arguments aux mêmes prémisses : « Ou Léa est cardiologue, ou elle est dentiste ; elle n'est pas dentiste ; donc elle est médecin du cœur » et « … ; donc elle est cardiologue ». Les deux sont valides, mais le premier l'est grâce au sens de « médecin du cœur », le second par sa seule forme (« A est un X ou un Y ; A n'est pas un Y ; donc A est un X »).",
        },
        {
          b: "p",
          t: "Un cas doit en outre **trancher** chaque phrase de l'argument en vrai ou en faux : c'est la bivalence appliquée aux cas. Un scénario qui laisse indéterminée la vérité d'une phrase n'est pas un cas à examiner : « Léa est dentiste et non cardiologue » ne dit rien de Mei, il ne sert pas pour un argument qui parle de Mei.",
        },
        {
          b: "piege",
          titre: "la logique des propositions ne voit que la forme",
          t: "La logique des propositions n'a prise que sur les arguments valides en vertu de leur forme. Les validités dues au sens des mots (jument, femelle) ou aux lois de la nature lui échappent : elle les déclarera non valides, sans qu'ils le soient vraiment dans le langage ordinaire. C'est le prix à payer pour que la forme seule décide.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Conjointement possibles", t: "Des phrases sont conjointement possibles quand un cas les rend toutes vraies, incompatibles sinon. « Le seul frère de Jane est plus petit qu'elle » et « … est plus grand qu'elle » sont conjointement impossibles ; « … plus petit qu'elle » et « … plus jeune qu'elle » sont conjointement possibles. La logique formelle parlera d'un ensemble **satisfiable**." },
            { titre: "Nécessaire, impossible, contingent", t: "Une phrase vraie dans tous les cas est une vérité nécessaire, fausse dans tous les cas une fausseté nécessaire, vraie dans certains cas et fausse dans d'autres contingente. « Il pleut » est contingente ; « il pleut ou il ne pleut pas » est nécessaire ; « il pleut et il ne pleut pas » (au même endroit et au même moment) est fausse nécessairement. Le chapitre « Tautologies, contradictions, contingences » en donne la version formelle." },
          ],
        },
        {
          b: "p",
          t: "Ces notions se définissent toutes à partir des cas : si l'on élargit la notion de cas (des scénarios concevables aux interprétations de la logique formelle), on change les notions, et plus il y a de cas, plus il est difficile d'être nécessaire.",
        },
        {
          b: "ex",
          titre: "inférence logique ou inférence de contenu ?",
          t: [
            "Une inférence est **logique** quand la seule forme de l'énoncé la garantit, quels que soient les mots de contenu : « quelques élèves sont musiciens ; donc quelques musiciens sont élèves » reste correcte même si aucun élève n'est musicien (la prémisse est alors fausse, mais le passage reste bon). Elle est **empirique** quand elle dépend de ce qu'on sait du monde : « le baromètre a baissé ; donc il pleuvra probablement » (probabilité, non nécessité).",
            "Test : remplacer les mots de contenu par d'autres de même catégorie (élève et musicien par chat et animal) ; si l'inférence tient pour tous les remplacements, elle est de forme.",
          ],
        },
        {
          b: "def",
          titre: "réfuter une forme par un contre-exemple",
          t: "Pour montrer qu'une forme n'est **pas** valide, il suffit d'un seul argument de cette forme dont les prémisses sont vraies et la conclusion fausse. On l'appelle un **contre-exemple**.",
        },
        {
          b: "ex",
          titre: "l'affirmation du conséquent",
          t: [
            "Forme : *si A, alors B ; or B ; donc A*.",
            "Contre-exemple : « Si Paris est en Italie, Paris est en Europe ; or Paris est en Europe ; donc Paris est en Italie. » Prémisses vraies, conclusion fausse : la forme n'est pas valide.",
          ],
        },
        {
          b: "piege",
          titre: "un argument bien choisi ne prouve rien",
          t: "Trouver un argument de la forme dont la conclusion est vraie ne montre pas que la forme est valide : il faudrait que **tous** les arguments de cette forme le soient. Un seul contre-exemple suffit à réfuter ; aucun exemple ne suffit à prouver.",
        },
        {
          b: "retenir",
          t: [
            "La forme d'un argument : ce qui reste quand on remplace ses propositions par des lettres, en gardant les mots logiques ; la substitution est uniforme.",
            "Une forme est valide quand tous les arguments de cette forme le sont ; un seul contre-exemple la réfute.",
            "La validité d'un argument dépend de ce qu'on compte comme cas ; la logique des propositions ne voit que la forme.",
          ],
        },
      ],
    },
    {
      id: "raisonnements",
      titre: "Déduction, induction, abduction",
      blocs: [
        {
          b: "p",
          t: "On ne raisonne pas toujours de la même façon. La logique formelle étudie surtout la déduction ; il faut savoir la reconnaître.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Déduction", t: "La conclusion découle nécessairement des prémisses. « Tout carré a quatre côtés ; ceci est un carré ; donc ceci a quatre côtés. »" },
            { titre: "Induction", t: "On généralise à partir de cas observés. « Tous les cygnes que j'ai vus sont blancs, donc tous les cygnes sont blancs. » La conclusion peut être fausse alors que les prémisses sont vraies (il existe des cygnes noirs)." },
            { titre: "Prédiction", t: "On projette une régularité du passé vers le futur. « Le soleil s'est levé chaque jour jusqu'ici ; donc il se lèvera demain. » C'est un raisonnement voisin de l'induction, mais distinct : une induction conclut à une loi générale et implique donc des prédictions, alors qu'une prédiction n'implique aucune loi (« ces cygnes-ci resteront blancs demain » peut être vrai alors que « tous les cygnes sont blancs » est faux). Voir, dans la logique de l'argumentation, la section « Les raisonnements risqués : induction, projection, abduction » du chapitre « Évaluer un argument »." },
            { titre: "Abduction", t: "On remonte à l'explication la plus plausible. « Le sol est mouillé ; s'il avait plu, il serait mouillé ; donc il a sans doute plu. » Utile, mais non valide." },
          ],
        },
        {
          b: "p",
          t: "Boole voyait dans un argument logique des prémisses qui expriment des relations entre des éléments, et une conclusion qui exprime une relation que les prémisses enveloppaient déjà : une conclusion valide ne dit rien de plus que les prémisses, mais elle le rend explicite. À l'inverse, on appelle **raisonnements risqués** ceux dont la conclusion n'est qu'en partie contenue dans les prémisses, sans les contredire : l'induction (du particulier au général), la prédiction (du passé au futur), l'abduction (du symptôme à la cause, comme « ganglions enflammés, donc angine »). La logique déductive n'accepte que le passage du général au particulier ou du général au général. Un raisonnement peut servir à établir des définitions, à produire des hypothèses qui guident la recherche (on les dit heuristiques) ou à justifier des propositions : dans ce dernier cas, on l'appelle une **démonstration**.",
        },
        {
          b: "ex",
          titre: "une bonne induction est non valide",
          t: "« Chaque été jusqu'ici, il a fait plus de 30 °C à Séville ; donc cet été aussi. » Le raisonnement est raisonnable, mais non valide : on peut décrire un cas où les prémisses sont vraies et où cet été est frais. Les bons arguments inductifs ne sont pas « à l'épreuve » ; la logique déductive les classe non valides sans les condamner, et met de côté la mesure de leur qualité.",
        },
        {
          b: "rem",
          t: "On attribue le nom d'abduction à Charles Sanders Peirce (fin du XIXᵉ siècle). L'induction et l'abduction ne sont pas des fautes : la science et l'enquête en vivent. Mais elles ne **garantissent** pas la conclusion. Seule la déduction valide transmet la vérité à coup sûr.",
        },
        {
          b: "rem",
          t: "L'abduction n'est pas qu'une inférence de sens commun : c'est aussi un mode de **création** en sciences et même en mathématiques. Elle fait former des hypothèses et des cadres nouveaux : on choisit un axiome ou une définition parce qu'ils rendraient compte de ce qu'on veut établir. La justification vient ensuite et elle est, elle, déductive (une démonstration) ou expérimentale. L'image d'une mathématique « purement déductive » confond la découverte et la preuve.",
        },
        {
          b: "retenir",
          t: [
            "Déduction : la conclusion est garantie par les prémisses. Induction, prédiction, abduction : elle est seulement rendue plausible.",
            "Non valide ne veut pas dire mauvais : la science vit de bonnes inductions et de bonnes hypothèses.",
          ],
        },
      ],
    },
    {
      id: "modelisation",
      titre: "Modéliser, et choisir une logique",
      blocs: [
        {
          b: "p",
          t: "Raisonner avec la logique, c'est presque toujours modéliser : on part de faits concrets, on leur associe des faits abstraits, on manipule ces derniers pour en déduire d'autres, puis on retraduit en faits concrets.",
        },
        {
          b: "def",
          titre: "la modélisation en trois temps",
          t: [
            "1. **Formaliser** : à chaque fait concret on associe une proposition abstraite (une lettre, une formule).",
            "2. **Calculer** : on déduit de nouvelles formules par des règles qui ne regardent que la forme.",
            "3. **Interpréter** : on traduit les formules obtenues en faits concrets.",
          ],
        },
        {
          b: "p",
          t: "Un problème type se pose ainsi : on connaît certains faits (*a* est vrai, *c* est faux, si *a* alors *b*) et on demande si une affirmation est vraie : soit une lettre (*b* est-il vrai ?), soit une formule (*a* est-il vrai et *c* faux ?). Le calcul consiste à vérifier si l'affirmation découle des faits, sans jamais faire appel au contenu des lettres.",
        },
        {
          b: "ex",
          titre: "la vache dans le désert",
          t: [
            "Dictionnaire : $p$ = « la vache vit dans un désert sans herbe » ; $q$ = « la vache a ou aura faim » ; $r$ = « la vache va mourir de faim ». On sait $p$ et $p → q$ : peut-on en déduire $r$ ?",
            "Non : le cas $p$ vrai, $q$ vrai, $r$ faux (on dira une **valuation** : un choix de valeurs pour les lettres) rend $p$ et $p → q$ vraies et $r$ fausse. Ce qui manque n'est pas de la logique, mais une connaissance : « qui a faim sans autre nourriture meurt de faim ». Savoir ce qu'est un désert n'y aide pas : le calcul n'entre pas dans les atomes, et $p$ n'est pour lui qu'une lettre. Si l'on ajoute l'hypothèse $q → r$, alors $r$ découle de $p$, $p → q$ et $q → r$, par deux modus ponens. La logique ne devine pas les hypothèses cachées ; elle montre ce qu'il faut ajouter. Plutôt que de forcer la déduction, on écrit la prémisse sous-entendue : un argument qui en laisse une implicite s'appelle un enthymème (voir la carte « Prémisse sous-entendue » du chapitre « Arguments valides et sophismes formels »).",
          ],
        },
        {
          b: "argument",
          premisses: ["p", "p → q"],
          conclusion: "r",
          legende: "Non valide : $p$ et $q$ vrais, $r$ faux est un contre-exemple.",
        },
        {
          b: "argument",
          premisses: ["p", "p → q", "q → r"],
          conclusion: "r",
          legende: "Valide : deux modus ponens successifs, de $p$ et $p → q$ vers $q$, puis de $q$ et $q → r$ vers $r$.",
        },
        {
          b: "rem",
          titre: "le problème de l'adéquation",
          t: "Une déduction impeccable à partir d'hypothèses inadéquates donne une conclusion sans valeur. Vérifier que les hypothèses formelles représentent bien la situation relève de la modélisation, non de la logique : la logique garantit seulement la transmission de la vérité des hypothèses à la conclusion. La formalisation reflète une image du monde, qui peut être révisée quand les connaissances changent (la règle « tout corps lourd tombe plus vite » fut longtemps tenue pour exacte). Si la conclusion déduite est absurde dans la réalité, le défaut est dans la formalisation, pas dans la logique.",
        },
        {
          b: "h",
          t: "Une logique, des logiques",
        },
        {
          b: "def",
          titre: "une logique",
          t: "Une **logique** est une codification : un langage précis, une façon de calculer ce qui est vrai et une manière de dire quels enchaînements sont permis. Elle décrit un type de réalité (des faits qui sont ou non, des faits connus de quelqu'un, des faits dans le temps…). Dire qu'une affirmation est vraie, ou qu'un raisonnement est valide, c'est le dire relativement au langage et aux règles retenus.",
        },
        {
          b: "p",
          t: "Pourquoi plusieurs logiques ? Parce qu'on peut vouloir codifier des discours de nature différente. Un discours qui n'autorise que des constats (« il pleut », « il fait beau ») n'a besoin d'aucun connecteur ; un discours qui autorise des hypothèses (« s'il pleut, le sol est mouillé ») demande des mots comme « si… alors ». À chaque type de discours correspond sa codification ; c'est pourquoi ce site étudie plusieurs logiques (modales, temporelles, floues…). On peut voir une logique de deux façons : comme une restriction du langage courant (on ne garde que quelques tournures, parfaitement réglées) ou comme sa formalisation (on remplace ces tournures par des symboles). Les deux points de vue décrivent la même chose. À l'opposé, certains philosophes, comme Quine, ont vu dans une seule logique, celle du premier ordre, une « notation canonique » où trouverait place tout ce qui se dit littéralement du monde (voir la remarque « une notation canonique ? » du chapitre « Au-delà des propositions » de la logique des prédicats).",
        },
        {
          b: "rem",
          t: "La physique quantique a suscité l'idée d'une « logique quantique » non distributive (Birkhoff et von Neumann, 1936). Mais discuter si elle est nécessaire, et en quoi elle diffère de la logique classique, suppose de maîtriser cette dernière : les logiques non classiques se comprennent par écart avec la logique classique.",
        },
        {
          b: "retenir",
          t: [
            "Modéliser : formaliser, calculer, interpréter.",
            "La logique garantit la transmission de la vérité des hypothèses à la conclusion, non l'adéquation des hypothèses à la réalité.",
            "Une logique est une codification (langage, vérité, enchaînements permis) ; on la choisit selon le discours à décrire.",
          ],
        },
      ],
    },
    {
      id: "metalangage",
      titre: "Parler de la langue",
      blocs: [
        {
          b: "p",
          t: "La logique parle de phrases et de formules. Il faut donc distinguer les mots qu'on **emploie** et ceux dont on **parle**.",
        },
        {
          b: "def",
          titre: "usage et mention",
          t: [
            "Dans « Paris est une grande ville », le mot *Paris* est **employé** : il désigne la ville.",
            "Dans « “Paris” a cinq lettres », il est **mentionné** : on parle du mot lui-même. Les guillemets marquent la mention.",
          ],
        },
        {
          b: "def",
          titre: "langage et métalangage",
          t: [
            "Le **langage-objet** est celui qu'on étudie : ici, les formules logiques comme $p → q$.",
            "Le **métalangage** est celui dans lequel on en parle : le français, enrichi de signes comme $⊨$ (« a pour conséquence ») et de lettres grecques $φ$, $ψ$ qui désignent des formules quelconques.",
          ],
        },
        {
          b: "ex",
          t: "« $p ∨ ¬p$ est vraie quelle que soit la valeur de $p$ » est une phrase du métalangage qui parle d'une formule du langage-objet (le signe $∨$ se lit « ou » et le signe $¬$ « non » : le chapitre « Les connecteurs, un par un » les étudie). Et « $φ → φ$ est toujours vraie » parle de toutes les formules de cette forme à la fois.",
        },
        {
          b: "def",
          titre: "langue naturelle et langue formelle",
          t: [
            "Une **langue naturelle** (français, arabe, anglais) s'est constituée par l'usage, avant toute théorie. Ses mots sont polysémiques et ses phrases souvent ambiguës (« Marie a vu l'homme avec la longue-vue » : qui a la longue-vue ?), ce qui interdit en général de la formaliser entièrement.",
            "Une **langue formelle** (celle de la logique, des mathématiques) est fabriquée à partir d'une théorie choisie à l'avance : alphabet et règles de formation explicites, chaque formule n'a qu'une lecture (elle est **univoque**), son sens est réduit à ce que la théorie exige, et une machine peut la traiter. Le chemin est l'inverse de celui d'une langue naturelle : la théorie d'abord, l'usage ensuite. C'est pourquoi traduire du français vers une formule suppose toujours un choix d'interprétation (chapitre « Traduire le français en formules »). Entre la phrase et la formule, il existe d'ailleurs des écritures intermédiaires, à demi formalisées (voir « Trois registres pour un même énoncé » au chapitre « Traduire en langage du premier ordre » de la logique des prédicats).",
          ],
        },
        {
          b: "rem",
          t: "Ce qui distingue le langage mathématique du français courant n'est ni la précision du vocabulaire (tous les métiers ont un vocabulaire technique), ni l'absence d'ambiguïté (il y en a aussi : « si *n* est pair, alors *n*² est pair » sous-entend « pour tout *n* »), ni l'usage de symboles (on peut s'en passer), mais la présence de **variables** : des lettres qui tiennent la place d'objets non précisés et sur lesquelles on peut quantifier. Dans « hier j'ai rencontré M. X », le X remplace un nom propre ; il ne peut être ni quantifié ni lié, ce n'est pas une variable au sens mathématique. Le langage mathématique a en outre plus de synonymes : une même propriété s'exprime de nombreuses façons.",
        },
        {
          b: "histoire",
          titre: "les symboles ne sont pas l'essentiel",
          t: "Les mathématiques se sont longtemps écrites en phrases ; l'écriture symbolique, venue tard, a accéléré les progrès sans changer ce qu'on dit (voir l'encadré « des phrases aux symboles » du chapitre « Le langage des propositions »). Ce qui compte, c'est la structure logique, non la graphie.",
        },
        {
          b: "def",
          titre: "syntaxe, sémantique, pragmatique",
          t: [
            "Dans toute langue, on distingue trois dimensions. La **syntaxe** étudie la forme des expressions : la phrase est-elle bien construite ? Elle ne se soucie pas de ce que la phrase veut dire. La **sémantique** étudie leur sens et leur vérité : de quoi parle la phrase, est-elle vraie ? Ambiguïté et polysémie en relèvent. La **pragmatique** étudie l'usage : qui parle, à qui, dans quel contexte, avec quels effets.",
            "La logique étudie la syntaxe des formules (règles d'écriture, preuves), leur sémantique (vérité, modèles) et leur rapport : voir le chapitre « Langage et métalangage » de la logique « Métathéorie ». En mathématiques, on s'intéresse presque exclusivement au sens, et l'on ne respecte pas toujours rigoureusement la syntaxe tant qu'on se comprend.",
          ],
        },
        {
          b: "ex",
          titre: "mêmes mots, deux regards, trois dimensions",
          t: [
            "« Pour grands que soient les rois, ils sont ce que nous sommes » (Corneille, *Le Cid*). Syntaxe : une subordonnée d'opposition placée avant la principale, le « ils » renvoyant aux rois. Sémantique : une affirmation d'égalité des rois et des hommes. « Léa chante et Paul danse » et « Si Léa chante, Paul danse » sont construites de la même façon (deux propositions reliées par un connecteur) et n'ont pourtant pas le même sens.",
            "Pragmatique : « s'il est passé par C, il est passé par E » n'a pas la même portée selon qu'on la dit en cours de mathématiques (une loi générale) ou à propos d'un visiteur précis (un fait particulier) : le sens est le même, l'usage change.",
          ],
        },
        {
          b: "piege",
          titre: "bien formé, vrai, valide : trois exigences",
          t: "Tout texte de mathématiques répond à deux exigences distinctes : la **correction de la forme** (les phrases sont bien construites, les règles d'enchaînement respectées) et la **validité de fond** (si les prémisses sont vraies, ce qu'on conclut l'est aussi). Une expression peut être mal formée sans qu'on puisse se demander si elle est vraie (*3 + ∀ = 5*), bien formée mais fausse (*2 + 2 = 5*), et un raisonnement correct dans sa forme peut partir de prémisses fausses. Distinguer ces plans prépare la distinction syntaxe/sémantique de la métathéorie.",
        },
        {
          b: "def",
          titre: "approche naïve et approche formelle",
          t: [
            "Les notions de ce cours (proposition, variable, connecteur) peuvent d'abord s'aborder de façon **naïve**, à partir de phrases qu'on connaît : on les décrit sans les définir rigoureusement. Le cours de logique formelle les définit ensuite précisément (langage, formules bien formées, valuations). Les deux approches ne s'opposent pas : la première donne le sens, la seconde la précision. On peut ainsi étudier la logique de deux façons : fabriquer un système formel avec ses axiomes, ou analyser la langue que les mathématiciens parlent déjà, en décrivant comment on y forme des propositions de plus en plus complexes. Ce site fait surtout la première, mais l'élève doit toujours relier sa formule à la phrase d'origine.",
            "L'analyse naïve du langage ne démontre rien : on observe comment on parle, on propose des catégories (noms, propositions, connecteurs, variables) et on en vérifie l'utilité, sans s'interdire de les contester. La logique mathématique, elle, démontre des théorèmes sur un modèle de ce langage.",
          ],
        },
        {
          b: "rem",
          t: "On utilise la logique sans le savoir : on emploie « ou », « si… alors », « pour tout » comme des **outils** pour démontrer. L'étudier consiste à en faire des **objets** : leur donner des définitions, des lois, des preuves. C'est le passage de l'usage à la connaissance explicite, selon la distinction outil/objet de Régine Douady.",
        },
        {
          b: "retenir",
          t: [
            "Usage : le mot désigne la chose ; mention (entre guillemets) : on parle du mot lui-même.",
            "Langage-objet : les formules qu'on étudie ; métalangage : la langue qui en parle, avec $⊨$ et les lettres $φ$, $ψ$.",
            "Syntaxe : la forme ; sémantique : le sens et la vérité ; pragmatique : l'usage.",
          ],
        },
      ],
    },
    {
      id: "histoire",
      titre: "Un peu d'histoire : art, calcul ou langage",
      blocs: [
        {
          b: "histoire",
          titre: "d'Aristote à Frege",
          t: [
            "Aristote (IVᵉ siècle avant notre ère) est le premier à étudier la validité par la forme, avec ses syllogismes ; ses traités de logique forment l'*Organon*, « l'instrument » (*Catégories*, *De l'interprétation*, *Premiers Analytiques*, *Topiques*…).",
            "Les stoïciens (Chrysippe, IIIᵉ siècle avant notre ère) élaborent une logique des propositions, ancêtre de celle de ce cours. Puis les savants de l'islam (al-Fārābī, Ibn Sīnā) et les scolastiques prolongent cette étude. Au XIXᵉ siècle, Boole fait de la logique un calcul, et Frege invente en 1879, dans son *Begriffsschrift*, le langage formel dont descend celui qu'on apprend ici.",
          ],
        },
        {
          b: "histoire",
          titre: "Port-Royal contre Leibniz",
          t: [
            "Au XVIIᵉ siècle, deux idées de la logique s'opposent. Arnauld et Nicole (*La Logique ou l'Art de penser*, Port-Royal, 1662), proches de Descartes, la définissent comme l'art de bien conduire sa raison : elle s'exerce plus qu'elle ne se formalise, et une trop grande formalisation entrave l'intuition.",
            "Leibniz rêve au contraire d'une écriture symbolique universelle (*characteristica universalis*) et d'un calcul des raisonnements (*calculus ratiocinator*) : si l'on dispose des signes, on peut trancher une dispute en calculant. Il tente de formaliser la syllogistique d'Aristote (*Generales Inquisitiones de analysi notionum et veritatum*, 1686).",
          ],
        },
        {
          b: "histoire",
          titre: "mathématiser la logique, ou loger les mathématiques dans la logique",
          t: "Au XIXᵉ siècle naît la logique mathématique, par deux mouvements inverses. Boole (*The Mathematical Analysis of Logic*, 1847 ; *Les Lois de la pensée*, 1854) **mathématise** la logique d'Aristote en lui appliquant l'algèbre. Frege (*Begriffsschrift*, 1879) veut l'inverse : **ramener les mathématiques à la logique** (le logicisme), pour laquelle il invente un langage formel complet.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Aristote et les stoïciens", t: "La logique est une théorie formelle de la validité, assurée par la forme et ramenée à quelques raisonnements primitifs acceptés comme valides ; elle sert d'outil à toutes les sciences." },
            { titre: "Port-Royal", t: "La logique est un art : un savoir-faire éclairé pour conduire sa raison. La validité n'est pas l'essentiel, car on se trompe surtout sur les principes." },
            { titre: "Boole", t: "La logique est une science : la théorie mathématique du raisonnement, dont les lois fondamentales de l'esprit s'expriment en un calcul." },
            { titre: "Leibniz et Frege", t: "La logique est une écriture : un système de signes dans lequel l'infaillibilité des raisonnements est garantie par leur expression formelle." },
          ],
        },
        {
          b: "p",
          t: "Ces conceptions se répondent. Conception « art » (Port-Royal) : la logique est un exercice de l'esprit, la formalisation gêne. Conception « calcul » (Leibniz, Frege) : les signes protègent de l'erreur parce que le raisonnement devient vérifiable mécaniquement. Objection à la seconde : un calcul sans compréhension ne convainc pas ; objection à la première : l'intuition peut se tromper (les paradoxes en témoignent). Réponse moderne : on utilise les deux, l'intuition pour trouver, la formalisation pour contrôler.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le langage ordinaire sans symboles", t: "Port-Royal : on raisonne dans la langue courante, sans lettres ni signes." },
            { titre: "Le langage ordinaire avec des lettres", t: "Aristote met des lettres à la place des termes ; les stoïciens parlent du « premier » et du « second » pour les propositions, avec des mots toujours identiques pour « si », « ou », « et » : de vraies constantes logiques." },
            { titre: "Un langage symbolique propre", t: "Leibniz et Boole par l'algèbre ; Frege par une écriture bidimensionnelle. Dans les trois cas il y a mise en forme ; ce qui change est la part de langue naturelle conservée." },
          ],
        },
        {
          b: "rem",
          t: "Étudier la logique, c'est faire des mathématiques : on y applique les méthodes mathématiques aux mathématiques elles-mêmes (selon la formule du logicien Daniel Lacombe, « des mathématiques appliquées aux mathématiques »). Cette branche est jeune : jusqu'à la fin du XIXᵉ siècle, la logique est restée en dehors des mathématiques ; elle y est entrée avec Boole, Frege puis la théorie des ensembles. Elle se distingue de l'analyse ou de la topologie par ses questions, qui portent sur l'activité mathématique en général : que dit-on, comment, et qu'est-ce qu'un raisonnement correct.",
        },
        {
          b: "liste",
          items: [
            "**Pour aller plus loin** : Aristote, *Organon* ; Arnauld et Nicole, *La Logique ou l'Art de penser* (1662) ; Leibniz, *Generales Inquisitiones* (1686) ; Boole, *The Mathematical Analysis of Logic* (1847) et *An Investigation of the Laws of Thought* (1854) ; Frege, *Begriffsschrift* (1879) ; Couturat, *L'Algèbre de la logique* (1905) ; Gentzen, *Untersuchungen über das logische Schließen* (1934-1935) ; Blanché, *La Logique et son histoire d'Aristote à Russell* (1970) ; Cori et Lascar, *Logique mathématique*.",
            "Sur les rapports entre logique et langage : Ducrot, *Logique et linguistique* (1966) et *Dire et ne pas dire* (1972) ; Austin, *Quand dire, c'est faire* : dire peut être agir (promettre, supposer, poser), ce qu'on rencontre dans « soit *x*… » ou « supposons… ».",
            "**Pour s'initier**, en français : Quine, *Méthodes de logique*, très didactique ; F. Rivenc, *Introduction à la logique*, écrite pour des philosophes ; P. Gochet et P. Gribomont, *Logique*, très complet ; R. Lalement, *Logique, réduction, résolution*, tourné vers l'informatique.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "r1",
      niveau: 1,
      notions: ["argument"],
      type: "qcm",
      question: "« Il faut emporter un parapluie, car le ciel est couvert et la météo annonce de la pluie. » Quelle est la conclusion ?",
      options: [
        { t: "Il faut emporter un parapluie.", juste: true, pourquoi: "C'est la thèse soutenue ; « car » introduit les raisons qui l'appuient." },
        { t: "Le ciel est couvert.", pourquoi: "C'est une prémisse : elle vient après « car »." },
        { t: "La météo annonce de la pluie.", pourquoi: "C'est la seconde prémisse." },
      ],
    },
    {
      id: "r18",
      niveau: 1,
      notions: ["proposition"],
      type: "vraifaux",
      affirmation: "Selon le principe de bivalence, une proposition peut être à la fois vraie et fausse.",
      juste: false,
      pourquoi: "La bivalence dit le contraire : toute proposition a exactement une valeur, vrai ou faux — jamais les deux, jamais aucune.",
    },
    {
      id: "r2",
      niveau: 1,
      notions: ["proposition"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces phrases sont des propositions ?",
      options: [
        { t: "La Lune tourne autour de la Terre.", juste: true, pourquoi: "Elle est vraie : c'est une proposition." },
        { t: "Quelle heure est-il ?", pourquoi: "Une question n'est ni vraie ni fausse." },
        { t: "17 est un nombre pair.", juste: true, pourquoi: "Elle est fausse, mais c'est bien une proposition : elle a une valeur de vérité." },
        { t: "Ferme la fenêtre !", pourquoi: "Un ordre n'est ni vrai ni faux." },
      ],
    },
    {
      id: "r3",
      niveau: 1,
      notions: ["validite", "validite-verite"],
      type: "vraifaux",
      affirmation: "Un argument valide peut avoir une conclusion fausse.",
      juste: true,
      pourquoi: "Oui, si l'une de ses prémisses est fausse. Ce qu'un argument valide ne peut pas avoir, c'est des prémisses toutes vraies et une conclusion fausse.",
    },
    {
      id: "r4",
      niveau: 1,
      notions: ["validite-verite"],
      type: "vraifaux",
      affirmation: "Si les prémisses d'un argument sont vraies et sa conclusion aussi, l'argument est valide.",
      juste: false,
      pourquoi: "La validité porte sur le lien, pas sur les valeurs du moment. « Paris est en France, donc l'eau est liquide à 20 °C » a une prémisse et une conclusion vraies sans être valide.",
    },
    {
      id: "sy1",
      niveau: 1,
      notions: [
        "premiers-signes"
      ],
      type: "qcm",
      question: "Dans la forme « $p → q$ ; $p$ ; $∴ q$ », comment se lit le signe $→$ ?",
      options: [
        {
          t: "« si… alors »",
          juste: true,
          pourquoi: "La flèche note l'implication : $p → q$ se lit « si $p$, alors $q$ »."
        },
        {
          t: "« donc »",
          pourquoi: "« Donc » est le rôle du signe $∴$ devant la conclusion. La flèche est un connecteur qui vit à l'intérieur d'une prémisse, comme « si… alors » dans une phrase."
        },
        {
          t: "« et »",
          pourquoi: "« Et » se note $∧$ : $p ∧ q$."
        },
        {
          t: "« ou »",
          pourquoi: "« Ou » se note $∨$ : $p ∨ q$."
        }
      ]
    },
    {
      id: "n01",
      niveau: 1,
      notions: ["argument"],
      type: "qcm",
      question: "« Il a un alibi ; il ne peut donc pas être le coupable. » Que contient cette phrase ?",
      options: [
        { t: "Un argument : une prémisse (il a un alibi) et une conclusion (il n'est pas le coupable), reliées par « donc ».", juste: true, pourquoi: "Un argument n'exige pas plusieurs phrases : « donc » suffit à relier la raison à la thèse." },
        { t: "Une conclusion seule, sans prémisse.", pourquoi: "« Il a un alibi » est la raison avancée : c'est la prémisse." },
        { t: "Deux prémisses, sans conclusion.", pourquoi: "« Donc » annonce une conclusion : « il n'est pas le coupable »." },
      ],
    },
    {
      id: "n02",
      niveau: 1,
      notions: ["piliers"],
      type: "vraifaux",
      affirmation: "La logique ne s'occupe que du raisonnement : la manière dont les phrases se forment et se lisent n'est pas son affaire.",
      juste: false,
      pourquoi: "Le langage est l'un des deux piliers de la logique : on ne contrôle aucun raisonnement avant d'avoir dit de quelles phrases on parle, comment on les fabrique et comment on les lit sans ambiguïté.",
    },
    {
      id: "n03",
      niveau: 1,
      notions: ["proposition"],
      type: "vraifaux",
      affirmation: "Un énoncé dont on ignore s'il est vrai (par exemple « Le roi Arthur a existé ») n'est pas une proposition.",
      juste: false,
      pourquoi: "Une proposition est un énoncé qui est vrai ou faux ; que nous ignorions laquelle des deux valeurs il a ne l'empêche pas d'en avoir une.",
    },
    {
      id: "n04",
      niveau: 1,
      notions: ["pourquoi-formaliser"],
      type: "vraifaux",
      affirmation: "Étudier la logique garantit de mieux raisonner dans tous les domaines de la vie.",
      juste: false,
      pourquoi: "Ce qu'on apprend dans un domaine ne se transfère pas spontanément ailleurs : nous cloisonnons nos acquis. Le gain réaliste est une sensibilité accrue aux raisonnements défectueux, surtout quand le problème rappelle le cadre formel.",
    },
    {
      id: "r20",
      niveau: 1,
      notions: ["validite", "contre-exemple"],
      type: "qcm",
      question: "« Tous les chats sont des mammifères. Médor est un mammifère. Donc Médor est un chat. » Quelle situation est un contre-exemple à cet argument ?",
      options: [
        { t: "Médor est un chien.", juste: true, pourquoi: "Les deux prémisses restent vraies (les chats sont des mammifères, Médor aussi) et la conclusion est fausse : c'est exactement un contre-exemple, qui montre que l'argument n'est pas valide." },
        { t: "Médor est un chat.", pourquoi: "La conclusion est alors vraie : un contre-exemple demande des prémisses vraies et une conclusion fausse." },
        { t: "Médor est une sardine.", pourquoi: "La seconde prémisse devient fausse (une sardine n'est pas un mammifère) : un contre-exemple doit rendre toutes les prémisses vraies." },
      ],
    },
    {
      id: "r21",
      niveau: 1,
      notions: ["pourquoi-formaliser"],
      type: "vraifaux",
      affirmation: "Avoir compris la correction d'un exercice de logique suffit pour savoir le refaire.",
      juste: false,
      pourquoi: "La logique est un savoir-faire : suivre une correction n'est pas la produire. Il faut refaire l'exercice seul, puis d'autres, jusqu'à reconnaître les formes d'un coup d'œil.",
    },
    {
      id: "r17",
      niveau: 2,
      notions: ["argument"],
      type: "qcm",
      plusieurs: true,
      question: "« Puisque tout nombre premier plus grand que 2 est impair, et que 13 est un nombre premier plus grand que 2, 13 est impair. » Quelles sont les prémisses ?",
      options: [
        { t: "Tout nombre premier plus grand que 2 est impair.", juste: true, pourquoi: "« Puisque » l'annonce : c'est une raison donnée." },
        { t: "13 est un nombre premier plus grand que 2.", juste: true, pourquoi: "C'est la seconde raison, reliée à la première par « et que »." },
        { t: "13 est impair.", pourquoi: "C'est la conclusion, ce que les deux raisons soutiennent, même si elle vient à la fin sans « donc »." },
      ],
    },
    {
      id: "r5",
      niveau: 2,
      notions: ["validite-verite"],
      type: "vraifaux",
      affirmation: "Un argument correct (valide et à prémisses vraies) a toujours une conclusion vraie.",
      juste: true,
      pourquoi: "Puisqu'il est valide, il est impossible que ses prémisses soient vraies et sa conclusion fausse ; or ses prémisses sont vraies.",
    },
    {
      id: "r6",
      niveau: 2,
      notions: ["validite-verite"],
      type: "vraifaux",
      affirmation: "Un argument dont la conclusion est fausse n'est jamais valide.",
      juste: false,
      pourquoi: "« Tout chat aboie, Félix est un chat, donc Félix aboie » est valide, avec une conclusion fausse — parce que sa première prémisse est fausse.",
    },
    {
      id: "r7",
      niveau: 2,
      notions: ["validite"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquels de ces arguments sont valides ?",
      options: [
        { t: "Tout oiseau a des plumes. Le manchot est un oiseau. Donc le manchot a des plumes.", juste: true, pourquoi: "Si les deux prémisses sont vraies, la conclusion l'est forcément." },
        { t: "Si j'ai la grippe, j'ai de la fièvre. J'ai de la fièvre. Donc j'ai la grippe.", pourquoi: "On peut avoir de la fièvre pour une autre raison : prémisses vraies, conclusion fausse possible (affirmation du conséquent)." },
        { t: "Ou bien Ali est à Paris, ou bien il est à Lyon. Il n'est pas à Paris. Donc il est à Lyon.", juste: true, pourquoi: "Des deux cas, l'un est exclu : il reste l'autre (syllogisme disjonctif)." },
        { t: "Certains médecins sont sportifs. Certains sportifs sont champions. Donc certains médecins sont champions.", pourquoi: "Les médecins sportifs et les sportifs champions peuvent être des personnes différentes." },
      ],
    },
    {
      id: "r8",
      niveau: 2,
      notions: ["forme"],
      type: "qcm",
      question: "Quelle est la forme de : « Si l'eau gèle, le volume augmente. Le volume n'augmente pas. Donc l'eau ne gèle pas. » ?",
      options: [
        { t: "Si A, alors B ; or non-B ; donc non-A.", juste: true, pourquoi: "A : l'eau gèle ; B : le volume augmente. C'est le modus tollens, une forme valide." },
        { t: "Si A, alors B ; or B ; donc A.", pourquoi: "Ce serait l'affirmation du conséquent ; ici la deuxième prémisse nie B." },
        { t: "Si A, alors B ; or non-A ; donc non-B.", pourquoi: "Ce serait la négation de l'antécédent ; ici on nie le conséquent B, pas A." },
      ],
    },
    {
      id: "r10",
      niveau: 2,
      notions: ["types-raisonnement"],
      type: "qcm",
      question: "« Les 300 premiers clients interrogés préfèrent le thé. Donc la plupart des clients préfèrent le thé. » De quel raisonnement s'agit-il ?",
      options: [
        { t: "Une induction", juste: true, pourquoi: "On généralise à partir d'un échantillon : la conclusion n'est pas garantie." },
        { t: "Une déduction", pourquoi: "La conclusion ne découle pas nécessairement des prémisses : les autres clients pourraient préférer le café." },
        { t: "Une abduction", pourquoi: "On ne cherche pas l'explication d'un fait ; on généralise." },
      ],
    },
    {
      id: "r11",
      niveau: 2,
      notions: ["types-raisonnement"],
      type: "qcm",
      question: "« La fenêtre est brisée et un ballon est sur le tapis : un enfant a dû envoyer le ballon dans la vitre. » De quel raisonnement s'agit-il ?",
      options: [
        { t: "Une abduction", juste: true, pourquoi: "On remonte au fait qui expliquerait le mieux ce qu'on observe." },
        { t: "Une déduction", pourquoi: "D'autres explications restent possibles : la conclusion n'est pas forcée." },
        { t: "Une induction", pourquoi: "On ne généralise pas à partir de plusieurs cas." },
      ],
    },
    {
      id: "r12",
      niveau: 2,
      notions: ["metalangage"],
      type: "qcm",
      question: "Dans quelle phrase le mot « Coran » est-il mentionné (et non employé) ?",
      options: [
        { t: "« Coran » vient d'un mot arabe qui signifie « récitation ».", juste: true, pourquoi: "On parle du mot lui-même, de son origine : il est mentionné." },
        { t: "Le Coran compte 114 sourates.", pourquoi: "Ici le mot désigne le livre : il est employé." },
        { t: "Il récite le Coran chaque matin.", pourquoi: "Le mot désigne le texte récité : il est employé." },
      ],
    },
    {
      id: "sy2",
      niveau: 2,
      notions: [
        "premiers-signes"
      ],
      type: "qcm",
      question: "Que dit la phrase du métalangage « $p ∧ q ⊨ p$ » ?",
      options: [
        {
          t: "Que $p$ est une conséquence de $p ∧ q$ : chaque fois que $p ∧ q$ est vraie, $p$ l'est aussi.",
          juste: true,
          pourquoi: "Le signe $⊨$ se lit « a pour conséquence » ; il parle des formules et n'en construit pas."
        },
        {
          t: "Que $p ∧ q$ est vraie et que $p$ l'est aussi, dans la situation actuelle.",
          pourquoi: "Ce serait une affirmation sur une valuation donnée. $⊨$ parle de **toutes** les valuations qui rendent vraie la prémisse."
        },
        {
          t: "Que $p ∧ q$ et $p$ sont deux formules identiques.",
          pourquoi: "Ce sont deux formules différentes ; l'une est seulement conséquence de l'autre. La réciproque ($p ⊨ p ∧ q$) est fausse."
        },
        {
          t: "Que $p ∧ q$ se lit « $p$ ou $q$ ».",
          pourquoi: "Le signe $∧$ se lit « et ». Le « ou » est $∨$."
        }
      ]
    },
    {
      id: "n05",
      niveau: 2,
      notions: ["argument"],
      type: "qcm",
      question: "En logique, qu'est-ce qu'un argument ?",
      options: [
        { t: "Un ensemble de raisons (les prémisses) qui soutiennent une thèse (la conclusion).", juste: true, pourquoi: "C'est la définition logique : un lien entre des raisons et une thèse." },
        { t: "Une dispute vive entre deux personnes.", pourquoi: "C'est le sens courant de « avoir un argument avec quelqu'un » ; deux personnes qui s'invectivent n'argumentent pas, elles s'opposent." },
        { t: "Une phrase qui est forcément vraie.", pourquoi: "Un argument n'est pas une phrase mais un enchaînement de propositions, et rien n'y est forcément vrai : la logique n'examine que le lien." },
      ],
    },
    {
      id: "n06",
      niveau: 2,
      notions: ["non-proposition", "proposition"],
      type: "vraifaux",
      affirmation: "« Tu fermeras la porte » n'est pas une proposition, parce que c'est un ordre.",
      juste: false,
      pourquoi: "La forme grammaticale ne tranche pas : à l'indicatif futur, c'est une affirmation sur l'avenir, vraie ou fausse selon ce que tu feras. Le critère logique est la possibilité d'être vrai ou faux, pas la grammaire. (« Ferme la porte », à l'impératif, est un ordre.)",
    },
    {
      id: "n07",
      niveau: 2,
      notions: ["non-proposition"],
      type: "vraifaux",
      affirmation: "« Aïe, je me suis fait mal au pied » a la même valeur de vérité que « Je me suis fait mal au pied ».",
      juste: true,
      pourquoi: "Une exclamation pure (« Aïe ») n'est ni vraie ni fausse ; quand elle accompagne une affirmation, elle n'y ajoute aucune valeur de vérité : on la laisse tomber.",
    },
    {
      id: "n08",
      niveau: 2,
      notions: ["non-proposition"],
      type: "qcm",
      question: "Laquelle de ces expressions est une proposition ?",
      options: [
        { t: "8 est divisible par 2 ou par 3.", juste: true, pourquoi: "Elle parle d'un objet mathématique, on peut se demander si elle est vraie (elle l'est) et on sait la nier." },
        { t: "Soit ABC un triangle.", pourquoi: "C'est une phrase du discours : elle introduit un objet. Elle n'est ni vraie ni fausse et n'a pas de négation." },
        { t: "*x*² + 1", pourquoi: "C'est le nom d'un objet (un nombre, selon *x*), non un énoncé : ni vrai ni faux." },
        { t: "Supposons que *n* soit pair.", pourquoi: "C'est une phrase du discours : elle pose une hypothèse de travail, elle ne l'affirme pas." },
      ],
    },
    {
      id: "n09",
      niveau: 2,
      notions: ["donc-vocabulaire", "validite-verite"],
      type: "qcm",
      question: "« Tout multiple de 4 est pair ; 12 est pair ; donc 12 est multiple de 4. » Que dire de ce raisonnement ?",
      options: [
        { t: "Il n'est pas valide, bien que ses prémisses et sa conclusion soient vraies.", juste: true, pourquoi: "C'est l'affirmation du conséquent : 14 est pair sans être multiple de 4, ce qui donne un contre-exemple à la forme. Que tout soit vrai ne fait pas la validité." },
        { t: "Il est valide, puisque tout y est vrai.", pourquoi: "La validité porte sur le lien entre prémisses et conclusion, pas sur la vérité des phrases du moment." },
        { t: "Il est faux, puisque 12 n'est pas multiple de 4.", pourquoi: "12 = 3 × 4 : la conclusion est vraie. Et un raisonnement est valide ou non, pas « faux »." },
      ],
    },
    {
      id: "n10",
      niveau: 2,
      notions: ["donc-vocabulaire"],
      type: "vraifaux",
      affirmation: "« A donc B » est une proposition, vraie ou fausse comme « si A alors B ».",
      juste: false,
      pourquoi: "« Si A alors B » est une proposition. « A donc B » est un raisonnement : il affirme A, affirme B et affirme que B se tire de A ; on le dit valide ou non, pas vrai ou faux.",
    },
    {
      id: "n11",
      niveau: 2,
      notions: ["donc-vocabulaire"],
      type: "qcm",
      question: "Quelle phrase emploie correctement le vocabulaire de la logique ?",
      options: [
        { t: "Les prémisses entraînent la conclusion, et nous inférons la conclusion à partir des prémisses.", juste: true, pourquoi: "L'entraînement est une relation entre des phrases ; l'inférence est un acte d'une personne." },
        { t: "Les prémisses infèrent la conclusion.", pourquoi: "On mélange la relation entre phrases (entraîner) et l'acte d'une personne (inférer)." },
        { t: "Cette proposition est valide.", pourquoi: "Une proposition est vraie ou fausse ; c'est un argument qui est valide ou non." },
        { t: "Cet argument est vrai.", pourquoi: "Un argument est valide ou non ; c'est une proposition qui est vraie ou fausse." },
      ],
    },
    {
      id: "n12",
      niveau: 2,
      notions: ["validite-verite"],
      type: "qcm",
      plusieurs: true,
      question: "Un argument valide peut avoir…",
      options: [
        { t: "des prémisses toutes fausses et une conclusion vraie.", juste: true, pourquoi: "« Tout poisson vole ; le moineau est un poisson ; donc le moineau vole » : les deux prémisses sont fausses, la conclusion est vraie, et la forme « tout A est B ; x est A ; donc x est B » est valide." },
        { t: "des prémisses toutes fausses et une conclusion fausse.", juste: true, pourquoi: "« Tout poisson aboie ; Félix est un poisson ; donc Félix aboie » (Félix est un chat) : tout est faux, et la forme est la même, valide." },
        { t: "des prémisses toutes vraies et une conclusion fausse.", pourquoi: "C'est exactement la combinaison que la validité interdit." },
      ],
    },
    {
      id: "n13",
      niveau: 2,
      notions: ["validite-verite", "contre-exemple"],
      type: "vraifaux",
      affirmation: "Si, dans les faits, toutes les prémisses d'un argument sont vraies et sa conclusion fausse, on peut en conclure que l'argument n'est pas valide.",
      juste: true,
      pourquoi: "Le monde réel est alors lui-même un cas où les prémisses sont vraies et la conclusion fausse : un contre-exemple. C'est le seul cas où les faits décident ; hors de lui, ils n'apprennent rien sur la validité.",
    },
    {
      id: "n14",
      niveau: 2,
      notions: ["cas-validite"],
      type: "qcm",
      question: "« Un vaisseau a parcouru en 6 heures la distance entre deux astres ; donc cette distance est inférieure à 6,5 milliards de kilomètres. » (La lumière parcourt environ 6,5 milliards de kilomètres en 6 heures.) Que dire de sa validité ?",
      options: [
        { t: "Elle dépend des cas admis : valide si l'on exclut les scénarios qui violent la physique, non valide si l'on admet un vaisseau plus rapide que la lumière.", juste: true, pourquoi: "Plus on restreint les cas, moins il y a de contre-exemples. Ici, le seul contre-exemple possible est un vaisseau supraluminique." },
        { t: "Elle est valide quelle que soit la notion de cas.", pourquoi: "Avec des cas non restreints, on peut décrire un vaisseau plus rapide que la lumière : prémisse vraie, conclusion fausse." },
        { t: "Elle est non valide dans tous les cas, puisque la conclusion n'est pas l'une des prémisses.", pourquoi: "Une conclusion n'a pas à figurer parmi les prémisses ; la question est seulement de savoir s'il existe un contre-exemple, et cela dépend des cas admis." },
      ],
    },
    {
      id: "n15",
      niveau: 2,
      notions: ["types-raisonnement"],
      type: "qcm",
      question: "« Chaque été jusqu'ici, il a fait plus de 30 °C à Séville ; donc il fera plus de 30 °C cet été aussi. » Que dire de ce raisonnement ?",
      options: [
        { t: "Il est raisonnable mais non valide : on peut décrire un cas où les prémisses sont vraies et où cet été est frais.", juste: true, pourquoi: "C'est une induction : sa conclusion n'est pas garantie. La logique déductive la classe non valide sans la condamner." },
        { t: "Il est valide, puisque la régularité n'a jamais connu d'exception.", pourquoi: "Aucune accumulation de cas observés ne garantit le suivant : un contre-exemple reste concevable." },
        { t: "Il est absurde, puisqu'il n'est pas valide.", pourquoi: "Non valide ne veut pas dire mauvais : les bonnes inductions font vivre la science." },
      ],
    },
    {
      id: "n16",
      niveau: 2,
      notions: ["types-raisonnement"],
      type: "qcm",
      question: "« Le soleil s'est levé chaque jour jusqu'ici ; donc il se lèvera demain. » De quel raisonnement s'agit-il ?",
      options: [
        { t: "Une prédiction : un raisonnement risqué, du passé au futur.", juste: true, pourquoi: "On projette une régularité du passé sur l'avenir ; la conclusion n'est qu'en partie contenue dans les prémisses." },
        { t: "Une déduction.", pourquoi: "La conclusion ne découle pas nécessairement des prémisses : un contre-exemple reste concevable." },
        { t: "Une abduction.", pourquoi: "On ne cherche pas la cause d'un fait observé ; on projette une régularité." },
      ],
    },
    {
      id: "n17",
      niveau: 2,
      notions: ["plusieurs-logiques"],
      type: "qcm",
      question: "Pourquoi étudie-t-on plusieurs logiques ?",
      options: [
        { t: "Parce qu'on peut vouloir codifier des discours ou des réalités de natures différentes : des faits qui sont ou non, des faits connus de quelqu'un, des faits dans le temps…", juste: true, pourquoi: "À chaque type de discours correspond sa codification : un discours qui n'autorise que des constats n'a besoin d'aucun connecteur, un discours qui autorise des hypothèses demande « si… alors »." },
        { t: "Parce que les logiciens ne sont pas d'accord sur ce qui est vrai dans le monde.", pourquoi: "La logique ne dit pas ce qui est vrai dans le monde : elle étudie le lien entre des raisons et une thèse." },
        { t: "Parce que la logique classique est fausse.", pourquoi: "Rien de tel : les autres logiques se comprennent par écart avec la logique classique, qu'il faut d'abord maîtriser." },
      ],
    },
    {
      id: "n18",
      niveau: 2,
      notions: ["langue-formelle"],
      type: "qcm",
      question: "Qu'est-ce qui distingue une langue formelle d'une langue naturelle ?",
      options: [
        { t: "Elle est construite à partir d'une théorie choisie d'avance, avec des règles de formation explicites : chaque formule n'a qu'une lecture.", juste: true, pourquoi: "C'est l'univocité, qui permet aussi le traitement par machine." },
        { t: "Elle s'est formée par l'usage, avant toute théorie.", pourquoi: "C'est le cas d'une langue naturelle, pas d'une langue formelle." },
        { t: "Ses mots sont polysémiques et ses phrases souvent ambiguës.", pourquoi: "C'est encore le propre d'une langue naturelle." },
      ],
    },
    {
      id: "n19",
      niveau: 2,
      notions: ["histoire-logique"],
      type: "qcm",
      question: "Qui définit la logique comme « l'art de bien conduire sa raison dans la connaissance des choses » ?",
      options: [
        { t: "Arnauld et Nicole, dans la Logique de Port-Royal (1662).", juste: true, pourquoi: "Pour eux, la logique est un art : elle s'exerce plus qu'elle ne se formalise." },
        { t: "Boole, dans les Lois de la pensée (1854).", pourquoi: "Boole en fait une science : la théorie mathématique du raisonnement." },
        { t: "Frege, dans le Begriffsschrift (1879).", pourquoi: "Frege invente un langage formel complet, où la forme garantit la validité ; il ne parle pas d'« art »." },
      ],
    },
    {
      id: "n20",
      niveau: 2,
      notions: ["pourquoi-formaliser"],
      type: "qcm",
      question: "Laquelle de ces affirmations n'est PAS un bénéfice de la formalisation ?",
      options: [
        { t: "Elle garantit que les prémisses de nos raisonnements sont vraies.", juste: true, pourquoi: "Aucune formalisation ne dit si les prémisses sont vraies : la logique contrôle la validité, jamais la solidité." },
        { t: "Elle permet de réutiliser un résultat : une forme valide vaut pour tous les discours de cette forme.", pourquoi: "C'est bien un bénéfice : on raisonne selon peu de formes." },
        { t: "Elle permet de réfuter un discours en montrant qu'il est contradictoire ou qu'il ne conclut pas.", pourquoi: "C'est bien un bénéfice : l'analyse de la forme révèle les défauts." },
        { t: "Elle permet de faire vérifier ou chercher des preuves par une machine.", pourquoi: "C'est bien un bénéfice : c'est la mécanisation du raisonnement." },
      ],
    },
    {
      id: "n21",
      niveau: 2,
      notions: ["premiers-signes"],
      type: "vraifaux",
      affirmation: "Le signe $∴$ est un connecteur : on peut l'employer à l'intérieur d'une formule, comme $∧$.",
      juste: false,
      pourquoi: "Le signe $∴$ appartient au métalangage : il indique seulement quelle phrase est la conclusion. Il ne se combine ni avec $∧$ ni avec $→$.",
    },
    {
      id: "n22",
      niveau: 2,
      notions: ["modelisation"],
      type: "qcm",
      question: "Dans quel ordre se déroule une modélisation ?",
      options: [
        { t: "Formaliser, calculer, interpréter.", juste: true, pourquoi: "On écrit d'abord les faits en formules, on déduit par des règles qui ne regardent que la forme, puis on retraduit en faits concrets." },
        { t: "Calculer, formaliser, interpréter.", pourquoi: "Il faut des formules avant de pouvoir calculer." },
        { t: "Interpréter, calculer, formaliser.", pourquoi: "On ne peut interpréter un résultat qu'après l'avoir obtenu." },
      ],
    },
    {
      id: "n23",
      niveau: 2,
      notions: ["piliers"],
      type: "qcm",
      question: "Laquelle de ces tâches relève du pilier « langage » plutôt que du pilier « raisonnement » ?",
      options: [
        { t: "Décider si « 3 + ∀ = 5 » est une phrase bien construite.", juste: true, pourquoi: "Il s'agit de la formation des phrases, avant toute question de raisonnement." },
        { t: "Chercher un contre-exemple à un argument.", pourquoi: "C'est juger la validité d'un passage : pilier raisonnement." },
        { t: "Décider si une conclusion découle de ses prémisses.", pourquoi: "C'est la validité même : pilier raisonnement." },
      ],
    },
    {
      id: "n24",
      niveau: 2,
      notions: ["forme-substitution"],
      type: "vraifaux",
      affirmation: "Pour passer d'une forme à un argument, on peut remplacer une même lettre par des expressions différentes selon l'endroit où elle apparaît.",
      juste: false,
      pourquoi: "La substitution doit être uniforme : la même expression partout pour une même lettre. Sans cette règle, on pourrait « obtenir » des arguments qui n'ont plus rien de la forme.",
    },
    {
      id: "n25",
      niveau: 2,
      notions: ["syntaxe-semantique-pragmatique"],
      type: "qcm",
      question: "Laquelle de ces fautes est une faute de syntaxe ?",
      options: [
        { t: "Écrire « 3 + ∀ = 5 », qui n'est pas une phrase bien construite.", juste: true, pourquoi: "La syntaxe étudie la forme des expressions : celle-ci n'est pas bien formée, on ne peut même pas se demander si elle est vraie." },
        { t: "Affirmer « 2 + 2 = 5 », qui est bien construite mais fausse.", pourquoi: "C'est une question de sens et de vérité : sémantique." },
        { t: "Répondre « il est six heures » à quelqu'un qui demande qui a gagné.", pourquoi: "La phrase est bien formée et vraie ou fausse ; elle est hors de propos dans la situation : pragmatique." },
      ],
    },
    {
      id: "r22",
      niveau: 2,
      notions: ["proposition"],
      type: "qcm",
      question: "Que dire des phrases « La neige est blanche » et « Snow is white » ?",
      options: [
        { t: "Ce sont deux phrases différentes, qui expriment la même proposition.", juste: true, pourquoi: "Une phrase appartient à une langue ; la proposition est ce qu'elle dit. Ici les mots changent, mais ce qui est affirmé, et ce qui le rendrait vrai, est le même." },
        { t: "C'est une seule phrase, écrite dans deux langues.", pourquoi: "Ce sont deux suites de mots différentes, donc deux phrases ; ce qu'elles ont en commun est leur contenu, la proposition." },
        { t: "Ce sont deux propositions différentes, puisque les mots diffèrent.", pourquoi: "Les mots diffèrent, mais pas ce qui est affirmé : les deux phrases sont vraies exactement dans les mêmes situations." },
      ],
    },
    {
      id: "r23",
      niveau: 2,
      notions: ["proposition"],
      type: "qcm",
      plusieurs: true,
      question: "Une logique renonce au principe de bivalence. Que peut-elle admettre ?",
      options: [
        { t: "Des phrases ni vraies ni fausses, ou vraies à un certain degré.", juste: true, pourquoi: "C'est le choix des logiques multivaluées et de la logique floue." },
        { t: "Des phrases à la fois vraies et fausses.", juste: true, pourquoi: "C'est le choix de certaines logiques paraconsistantes, comme la logique LP de Priest." },
        { t: "Des phrases vraies dans une situation et fausses dans une autre.", pourquoi: "Cela n'a rien à voir avec la bivalence : en logique classique aussi, « il pleut » est vraie un jour de pluie et fausse un jour sec. La bivalence dit seulement que, dans une situation donnée, la phrase a exactement une des deux valeurs." },
      ],
    },
    {
      id: "r9",
      niveau: 3,
      notions: ["contre-exemple", "forme"],
      type: "qcm",
      question: "Lequel de ces arguments montre que la forme « Si A, alors B ; or non-A ; donc non-B » n'est pas valide ?",
      options: [
        { t: "Si Lyon est en Espagne, Lyon est en Europe. Lyon n'est pas en Espagne. Donc Lyon n'est pas en Europe.", juste: true, pourquoi: "Il a cette forme, ses prémisses sont vraies et sa conclusion est fausse : c'est un contre-exemple." },
        { t: "S'il pleut, je prends un parapluie. Il ne pleut pas. Donc je ne prends pas de parapluie.", pourquoi: "Il a bien la forme, mais rien n'assure que sa conclusion soit fausse : un jour sans pluie, je peux très bien ne pas prendre de parapluie, et alors prémisses et conclusion sont vraies. Un contre-exemple doit avoir des prémisses certainement vraies et une conclusion certainement fausse." },
        { t: "Si 4 est pair, 4 est divisible par 2. 4 n'est pas impair. Donc 4 est pair.", pourquoi: "Il n'a pas la forme demandée." },
      ],
    },
    {
      id: "r13",
      niveau: 3,
      notions: ["metalangage"],
      type: "vraifaux",
      affirmation: "« $p → q$ a pour conséquence $¬q → ¬p$ » est une phrase du langage-objet.",
      juste: false,
      pourquoi: "C'est une phrase du métalangage : elle parle de deux formules du langage-objet et affirme un lien entre elles.",
    },
    {
      id: "r14",
      niveau: 3,
      notions: ["validite", "forme"],
      type: "vraifaux",
      affirmation: "Un argument qui parle d'êtres imaginaires (« Tous les glorps sont bleus ; Zim est un glorp ; donc Zim est bleu ») ne peut pas être valide.",
      juste: false,
      pourquoi: "Il est valide : sa forme (tout A est B ; x est A ; donc x est B) garantit la conclusion si les prémisses sont vraies, quel que soit le sujet.",
    },
    {
      id: "r15",
      niveau: 3,
      notions: ["contre-exemple"],
      type: "vraifaux",
      affirmation: "Pour prouver qu'une forme d'argument est valide, il suffit de trouver un argument de cette forme dont les prémisses et la conclusion sont vraies.",
      juste: false,
      pourquoi: "Un exemple ne prouve pas une forme : il faudrait que tous les arguments de cette forme soient valides. Un seul contre-exemple, en revanche, suffit à la réfuter.",
    },
    {
      id: "n26",
      niveau: 3,
      notions: ["cas-validite", "forme"],
      type: "qcm",
      question: "« Ce cheval est une jument ; donc c'est une femelle. » Que dire de ce raisonnement ?",
      options: [
        { t: "Il est valide par le sens des mots, mais pas par sa forme : « Ce cheval est une jument ; donc c'est une cathédrale » a la même forme et n'est pas valide.", juste: true, pourquoi: "Garder la forme et changer les mots montre que la forme seule ne garantit rien ; c'est le sens de « jument » qui garantit la conclusion." },
        { t: "Il est valide par sa forme, comme tout argument valide.", pourquoi: "Il existe des arguments valides sans l'être par la forme : ceux qui reposent sur le sens des mots ou sur les lois de la nature." },
        { t: "Il n'est valide en aucun sens.", pourquoi: "Aucun contre-exemple concevable : une jument est par définition une femelle du cheval. Il est conceptuellement valide." },
      ],
    },
    {
      id: "n27",
      niveau: 3,
      notions: ["cas-validite"],
      type: "vraifaux",
      affirmation: "Un scénario qui ne dit pas si une phrase de l'argument est vraie ou fausse peut servir de contre-exemple.",
      juste: false,
      pourquoi: "Un cas doit trancher chaque phrase de l'argument en vrai ou en faux (bivalence). Un scénario qui laisse une phrase indéterminée n'est pas un cas à examiner.",
    },
    {
      id: "n28",
      niveau: 3,
      notions: ["cas-validite"],
      type: "qcm",
      question: "Lesquelles de ces deux phrases sont conjointement impossibles (aucun cas ne les rend vraies ensemble) ?",
      options: [
        { t: "« Léa est plus grande que Paul » et « Paul est plus grand que Léa ».", juste: true, pourquoi: "Aucun cas ne rend les deux vraies : la seconde contredit la première." },
        { t: "« Léa est plus grande que Paul » et « Léa est plus jeune que Paul ».", pourquoi: "Rien n'empêche Léa d'être à la fois plus grande et plus jeune : conjointement possibles." },
        { t: "« Il pleut » et « Il fait froid ».", pourquoi: "Un cas où il pleut et où il fait froid existe : conjointement possibles." },
      ],
    },
    {
      id: "n29",
      niveau: 3,
      notions: ["forme-substitution"],
      type: "qcm",
      question: "Lequel de ces arguments est obtenu de la forme « A est un X ou un Y ; A n'est pas un Y ; donc A est un X » par substitution uniforme ?",
      options: [
        { t: "Mei est mathématicienne ou botaniste ; elle n'est pas botaniste ; donc Mei est mathématicienne.", juste: true, pourquoi: "A = Mei, X = mathématicienne, Y = botaniste, partout les mêmes." },
        { t: "Mei est mathématicienne ou botaniste ; elle n'est pas botaniste ; donc Mei est acrobate.", pourquoi: "La lettre X a reçu « mathématicienne » dans la première prémisse et « acrobate » dans la conclusion : ce n'est pas uniforme." },
        { t: "Mei est mathématicienne ou botaniste ; elle est botaniste ; donc Mei n'est pas mathématicienne.", pourquoi: "La deuxième prémisse n'a pas la forme « A n'est pas un Y »." },
      ],
    },
    {
      id: "n31",
      niveau: 3,
      notions: ["donc-vocabulaire"],
      type: "qcm",
      question: "« Marc voit que ABCD a quatre angles droits ; il en déduit que c'est un carré. » Que peut-on dire ?",
      options: [
        { t: "Cette phrase parle du raisonnement de Marc : on le juge correct ou non, et ici non, car un rectangle a quatre angles droits sans être un carré.", juste: true, pourquoi: "On évalue la validité d'un raisonnement, non la vérité d'une proposition ; le contre-exemple est le rectangle." },
        { t: "Elle est vraie, puisque ABCD a quatre angles droits.", pourquoi: "Que la prémisse soit vraie ne rend pas le passage valide." },
        { t: "Elle est fausse, puisque ABCD n'est pas un carré.", pourquoi: "On ne sait rien du quadrilatère ABCD en dehors de ses angles ; et c'est le passage de Marc qui est en cause, non le fait qu'ABCD soit un carré." },
      ],
    },
    {
      id: "n32",
      niveau: 3,
      notions: ["contre-exemple", "validite"],
      type: "qcm",
      question: "Parmi les deux manières de réfuter un argument, laquelle relève de la logique ?",
      options: [
        { t: "Contester l'inférence en exhibant un cas où les prémisses sont vraies et la conclusion fausse.", juste: true, pourquoi: "C'est montrer que l'argument n'est pas valide : une affaire de forme, donc de logique." },
        { t: "Contester une prémisse en montrant qu'elle est fausse.", pourquoi: "C'est une affaire de faits, qui relève de la science ou de l'enquête concernée, non de la logique." },
      ],
    },
    {
      id: "n33",
      niveau: 3,
      notions: ["types-raisonnement"],
      type: "vraifaux",
      affirmation: "Dans un argument déductif valide, la conclusion ne dit rien de plus que ce que contenaient déjà les prémisses : elle le rend seulement explicite.",
      juste: true,
      pourquoi: "C'est ce qui distingue la déduction des raisonnements risqués (induction, prédiction, abduction), dont la conclusion n'est qu'en partie contenue dans les prémisses.",
    },
    {
      id: "n34",
      niveau: 3,
      notions: ["modelisation"],
      type: "validite",
      consigne: "Dictionnaire : $p$ = la vache vit dans un désert sans herbe ; $q$ = la vache a ou aura faim ; $r$ = la vache va mourir de faim. On sait $p$ et « si $p$ alors $q$ ». Peut-on conclure $r$ ?",
      premisses: ["p", "p → q"],
      conclusion: "r",
      explication: "Non : $p$ et $q$ vrais, $r$ faux est un contre-exemple. Ce qui manque est une connaissance (qui a faim sans autre nourriture meurt de faim), non de la logique.",
    },
    {
      id: "n35",
      niveau: 3,
      notions: ["modelisation"],
      type: "validite",
      consigne: "Même dictionnaire que précédemment, avec l'hypothèse ajoutée « si $q$ alors $r$ » (qui a faim sans autre nourriture meurt de faim). Peut-on maintenant conclure $r$ ?",
      premisses: ["p", "p → q", "q → r"],
      conclusion: "r",
      explication: "Oui : deux modus ponens successifs. La logique ne devine pas les hypothèses cachées ; elle montre ce qu'il faut ajouter.",
    },
    {
      id: "n36",
      niveau: 3,
      notions: ["modelisation"],
      type: "vraifaux",
      affirmation: "Si une déduction conduit à une conclusion absurde dans la réalité, c'est que la logique s'est trompée.",
      juste: false,
      pourquoi: "La logique garantit seulement la transmission de la vérité des hypothèses à la conclusion. Une conclusion absurde révèle un défaut dans la formalisation (des hypothèses inadéquates), pas dans la logique.",
    },
    {
      id: "n37",
      niveau: 3,
      notions: ["plusieurs-logiques"],
      type: "vraifaux",
      affirmation: "Dire qu'un raisonnement est valide suppose de dire dans quel langage et avec quelles règles on se place : une logique est une codification.",
      juste: true,
      pourquoi: "Une logique est un langage précis, une façon de calculer le vrai et une manière de dire quels enchaînements sont permis ; la validité se dit relativement à ce cadre.",
    },
    {
      id: "n38",
      niveau: 3,
      notions: ["langue-formelle"],
      type: "vraifaux",
      affirmation: "Dans une langue naturelle, une phrase peut être ambiguë (« Marie a vu l'homme avec la longue-vue ») ; dans une langue formelle bien construite, chaque formule n'a qu'une lecture.",
      juste: true,
      pourquoi: "Qui a la longue-vue ? La langue naturelle ne le dit pas. Une langue formelle fixe ses règles de formation d'avance : une formule, une lecture (c'est l'univocité).",
    },
    {
      id: "n39",
      niveau: 3,
      notions: ["syntaxe-semantique-pragmatique"],
      type: "vraifaux",
      affirmation: "Deux phrases construites de la même façon ont forcément la même sémantique.",
      juste: false,
      pourquoi: "« Léa chante et Paul danse » et « Si Léa chante, Paul danse » ont la même construction (deux propositions et un connecteur) mais des conditions de vérité différentes : la syntaxe ne fixe pas le sens.",
    },
    {
      id: "n40",
      niveau: 3,
      notions: ["histoire-logique"],
      type: "qcm",
      question: "Au XIXᵉ siècle, comment s'opposent les projets de Boole et de Frege ?",
      options: [
        { t: "Boole mathématise la logique en lui appliquant l'algèbre ; Frege veut ramener les mathématiques à la logique.", juste: true, pourquoi: "Deux mouvements inverses, qui font naître la logique mathématique : la mathématisation de la logique, puis le logicisme." },
        { t: "Boole veut ramener les mathématiques à la logique ; Frege mathématise la logique en lui appliquant l'algèbre.", pourquoi: "C'est l'inverse : le logicisme est le projet de Frege, l'algèbre de la logique celui de Boole." },
        { t: "Tous deux se contentent de commenter Aristote.", pourquoi: "Ils inventent des langages et des calculs nouveaux, bien au-delà de la syllogistique." },
      ],
    },
    {
      id: "n41",
      niveau: 3,
      notions: ["histoire-logique"],
      type: "qcm",
      question: "Que rêve de faire Leibniz avec sa characteristica universalis et son calculus ratiocinator ?",
      options: [
        { t: "Une écriture symbolique universelle et un calcul des raisonnements, pour trancher une dispute en calculant.", juste: true, pourquoi: "C'est l'idée du système de signes qui rend le raisonnement vérifiable mécaniquement." },
        { t: "Un art de l'intuition, que la formalisation ne ferait qu'entraver.", pourquoi: "C'est la position de Port-Royal, opposée à celle de Leibniz." },
        { t: "Une logique qui rejette le principe de bivalence.", pourquoi: "Ce n'est pas son projet : il s'agit de formaliser le raisonnement par des signes." },
      ],
    },
    {
      id: "r16",
      niveau: 4,
      notions: ["validite", "validite-verite"],
      type: "qcm",
      question: "On sait qu'un argument est valide et que sa conclusion est fausse. Que peut-on en conclure ?",
      options: [
        { t: "Au moins une prémisse est fausse.", juste: true, pourquoi: "Si toutes les prémisses étaient vraies, la conclusion le serait aussi (validité). Comme elle est fausse, une prémisse au moins est fausse." },
        { t: "Toutes les prémisses sont fausses.", pourquoi: "Une seule prémisse fausse suffit ; les autres peuvent être vraies." },
        { t: "L'argument n'est pas correct, mais on ne sait rien des prémisses.", pourquoi: "On en sait quelque chose : l'une d'elles au moins est fausse." },
      ],
    },
    {
      id: "n30",
      niveau: 4,
      notions: ["forme"],
      type: "qcm",
      plusieurs: true,
      question: "Parmi ces inférences, lesquelles sont valides par leur seule forme ?",
      options: [
        { t: "Quelques chats sont noirs ; donc quelques êtres noirs sont des chats.", juste: true, pourquoi: "C'est une conversion : elle tient quels que soient les mots de contenu (remplace chats et noirs par d'autres termes)." },
        { t: "Le ciel est rouge au soir ; donc il fera beau demain.", pourquoi: "C'est une inférence empirique : elle dépend de ce qu'on sait du temps, avec probabilité et non nécessité." },
        { t: "Tous les entiers pairs sont multiples de 2 ; 6 est pair ; donc 6 est multiple de 2.", juste: true, pourquoi: "La forme « tous les A sont B ; x est A ; donc x est B » garantit la conclusion, quel que soit le contenu." },
      ],
    },
    {
      id: "n42",
      niveau: 4,
      notions: ["premiers-signes"],
      type: "qcm",
      question: "Soit $p$ = « l'herbe est verte » et $q$ = « la neige est blanche ». Laquelle de ces affirmations est juste ?",
      options: [
        { t: "$p → q$ est vraie, mais $p ⊨ q$ est fausse.", juste: true, pourquoi: "$p → q$ est vraie ici (les deux sont vraies), mais il existe une situation où l'herbe est verte et la neige n'est pas blanche : un contre-exemple à $p ⊨ q$." },
        { t: "$p → q$ est vraie, donc $p ⊨ q$.", pourquoi: "Une implication vraie dans une situation n'est une conséquence que si elle est vraie dans tous les cas, c'est-à-dire si c'est une tautologie." },
        { t: "$p ⊨ q$ est vraie, parce que $p$ et $q$ sont vraies.", pourquoi: "$⊨$ parle de toutes les situations, pas de la situation actuelle." },
        { t: "$p → q$ est fausse, parce que $p$ n'a aucun rapport avec $q$.", pourquoi: "Le connecteur $→$ ne regarde que les valeurs de vérité : $p$ et $q$ vraies donnent $p → q$ vraie." },
      ],
    },
    {
      id: "r19",
      niveau: 5,
      notions: ["validite", "validite-verite"],
      type: "qcm",
      question: "Un argument a des prémisses qui ne peuvent pas être toutes vraies à la fois (« Il pleut. Il ne pleut pas. »). Quelle affirmation est juste ?",
      options: [
        { t: "Il est valide, quelle que soit la conclusion.", juste: true, pourquoi: "Pour qu'il soit non valide, il faudrait un cas où toutes les prémisses sont vraies et la conclusion fausse ; ce cas n'existe pas, puisque les prémisses ne sont jamais toutes vraies. Il n'est pourtant jamais correct." },
        { t: "Il n'est pas valide, car ses prémisses sont incompatibles.", pourquoi: "L'incompatibilité des prémisses rend l'argument valide, et non invalide : rien ne peut le réfuter." },
        { t: "Il est valide seulement si la conclusion est elle aussi contradictoire.", pourquoi: "La conclusion n'a aucune importance : le cas qui réfuterait l'argument suppose des prémisses toutes vraies, impossible ici." },
      ],
    },
  ],
};
