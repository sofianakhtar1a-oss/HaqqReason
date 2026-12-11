import type { Chapitre } from "../types";

export const raisonner: Chapitre = {
  id: "raisonner",
  titre: "Raisonner, argumenter, valider",
  resume: "Ce qu'est un argument, ce qui le rend valide, et pourquoi la forme compte plus que le contenu.",
  notions: [
    { id: "argument", nom: "Argument : prémisses, conclusion, mots indicateurs" },
    { id: "proposition", nom: "Proposition et bivalence" },
    { id: "validite", nom: "Définition de la validité" },
    { id: "validite-verite", nom: "Validité et vérité ; argument correct" },
    { id: "forme", nom: "La forme logique d'un argument" },
    { id: "contre-exemple", nom: "Réfuter une forme par un contre-exemple" },
    { id: "types-raisonnement", nom: "Déduction, induction, abduction" },
    { id: "metalangage", nom: "Usage et mention, langage et métalangage" },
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
          titre: "argument",
          t: [
            "Un **argument** est une suite de propositions dont l'une, la **conclusion**, est présentée comme découlant des autres, les **prémisses**.",
            "Dans un texte, la conclusion s'annonce souvent par « donc », « par conséquent », « c'est pourquoi », « il s'ensuit que » ; une prémisse par « car », « puisque », « en effet », « étant donné que », « or ». Ces mots sont des indices, pas des preuves : il faut lire le sens.",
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
          b: "piege",
          titre: "la conclusion n'est pas toujours à la fin",
          t: "« Le cuivre conduit l'électricité, puisque c'est un métal et que tout métal la conduit. » Ici la conclusion vient en premier ; « puisque » annonce les prémisses. Repère le rôle des phrases, pas leur place.",
        },
        {
          b: "def",
          titre: "proposition",
          t: [
            "Une **proposition** est un énoncé qui est vrai ou faux : « Il pleut à Laval », « 7 est pair ».",
            "Une question (« Pleut-il ? »), un ordre (« Ferme la porte ») ou une exclamation ne sont ni vrais ni faux : ce ne sont pas des propositions.",
            "Une même phrase peut dépendre du contexte (« Il pleut » : où, et quand ?) : on suppose ici que ce contexte est fixé, de sorte que la phrase exprime une proposition déterminée.",
          ],
        },
        {
          b: "p",
          t: "La logique classique repose sur le **principe de bivalence** : toute proposition a exactement une valeur de vérité, vrai ou faux. Certaines logiques étudiées plus loin y renoncent (les logiques multivaluées, la logique floue) ; pour l'instant, on le garde.",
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
          t: "Un argument est **valide** quand il est impossible que ses prémisses soient toutes vraies et sa conclusion fausse. On dit aussi que la conclusion **découle** des prémisses, ou qu'elle en est une **conséquence logique**.",
        },
        {
          b: "p",
          t: "La validité ne dit rien de la vérité des prémisses. Elle dit seulement : *si* elles sont vraies, la conclusion l'est aussi. C'est une garantie conditionnelle, comme une machine qui ne fabrique jamais de faux à partir du vrai.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Prémisses vraies, conclusion vraie", t: "L'argument peut être valide ou non : tout dépend du lien." },
            { titre: "Prémisses vraies, conclusion fausse", t: "L'argument est forcément **non valide** : c'est exactement ce que la validité interdit." },
            { titre: "Une prémisse fausse, conclusion vraie", t: "Possible pour un argument valide : « Tout poisson vole, le moineau est un poisson, donc le moineau vole. »" },
            { titre: "Une prémisse fausse, conclusion fausse", t: "Possible aussi pour un argument valide : « Tout chat aboie, Félix est un chat, donc Félix aboie. »" },
          ],
        },
        {
          b: "rem",
          t: "On dit d'une proposition qu'elle est vraie ou fausse, et d'un argument qu'il est valide ou non valide : ne confonds pas les deux vocabulaires. Deux cas limites, que le chapitre « Conséquence et équivalence » reprendra : un argument dont les prémisses ne peuvent pas être toutes vraies est valide (la condition « prémisses vraies et conclusion fausse » n'est jamais remplie), et un argument dont la conclusion ne peut pas être fausse l'est aussi.",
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
          b: "retenir",
          t: [
            "Valide : impossible d'avoir des prémisses vraies et une conclusion fausse.",
            "Correct : valide et à prémisses vraies ; la conclusion est alors vraie.",
            "La seule combinaison qu'un argument valide exclut : prémisses vraies, conclusion fausse.",
          ],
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
          legende: "La forme du modus ponens : si $p$ alors $q$ ; or $p$ ; donc $q$. Le signe $→$ est la flèche de l'implication, qui se lit « si… alors » (le chapitre « Les connecteurs, un par un » l'étudie) ; le signe $∴$ devant la conclusion se lit « donc ».",
        },
        {
          b: "p",
          t: "C'est la grande découverte des logiciens, depuis Aristote : **la validité dépend de la forme, pas du contenu**. Un argument peut même parler de choses qui n'existent pas et rester valide : « Tous les glorps sont bleus, Zim est un glorp, donc Zim est bleu. »",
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
            { titre: "Abduction", t: "On remonte à l'explication la plus plausible. « Le sol est mouillé ; s'il avait plu, il serait mouillé ; donc il a sans doute plu. » Utile, mais non valide." },
          ],
        },
        {
          b: "rem",
          t: "On attribue le nom d'abduction à Charles Sanders Peirce (fin du XIXᵉ siècle). L'induction et l'abduction ne sont pas des fautes : la science et l'enquête en vivent. Mais elles ne **garantissent** pas la conclusion. Seule la déduction valide transmet la vérité à coup sûr.",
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
          b: "histoire",
          titre: "d'Aristote à Frege",
          t: [
            "Aristote (IVᵉ siècle avant notre ère) est le premier à étudier la validité par la forme, avec ses syllogismes ; ses traités de logique forment l'*Organon*, « l'instrument ».",
            "Les stoïciens (Chrysippe, IIIᵉ siècle avant notre ère) élaborent une logique des propositions, ancêtre de celle de ce cours. Puis les savants de l'islam (al-Fārābī, Ibn Sīnā) et les scolastiques prolongent cette étude. Au XIXᵉ siècle, Boole fait de la logique un calcul, et Frege invente en 1879, dans son *Begriffsschrift*, le langage formel dont descend celui qu'on apprend ici.",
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
