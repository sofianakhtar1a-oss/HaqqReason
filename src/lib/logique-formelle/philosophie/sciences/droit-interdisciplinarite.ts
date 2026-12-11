import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const droitInterdisciplinarite: Chapitre = {
  id: "droit-interdisciplinarite",
  titre: "Épistémologie du droit et interdisciplinarité",
  resume:
    "Les postulats épistémologiques du juriste (exercice réflexif, positivisme juridique, jusnaturalisme, théories critiques, constructivisme, pragmatisme de Peirce, James et Dewey), les points de vue interne et externe sur le droit, puis l'interdisciplinarité : curricula et manuels, relations internationales selon Braillard (objet, fragmentation, paradigmes réaliste, interdépendantiste et marxiste), formes d'interdisciplinarité effective ; avec les repères de la science islamique du droit (fiqh, uṣūl al-fiqh).",
  notions: [
    { id: "reflexivite", nom: "Exercice réflexif, a priori du chercheur, pré-compréhension, pluralisme épistémique" },
    { id: "postulats", nom: "Postulats épistémologiques du juriste, sens du mot « positivisme », science du droit" },
    { id: "positivisme-jusnaturalisme", nom: "Positivisme juridique et jusnaturalisme : thèses, auteurs, débat Hart-Fuller, neutralité axiologique" },
    { id: "effectivite", nom: "Validité, existence et effectivité d'une norme" },
    { id: "theories-critiques", nom: "Théories critiques du droit, École de Francfort, non-séparation, ambivalence du droit" },
    { id: "constructivisme", nom: "Constructivisme et socioconstructivisme juridiques, anticognitivisme de Troper" },
    { id: "pragmatisme", nom: "Pragmatisme (Peirce, James, Dewey), faillibilisme, droit comme processus social, Bachelard" },
    { id: "interne-externe", nom: "Points de vue interne et externe, externe modéré, quid sit iuris et critère du juste" },
    { id: "fiqh-usul", nom: "Science islamique du droit : fiqh, uṣūl al-fiqh, sources, ḥukm et ses qualifications, regards internes et externes" },
    { id: "interdisciplinarite", nom: "Interdisciplinarité, pluridisciplinarité, trois questions d'Ost et Van de Kerchove" },
    { id: "interets-connaissance", nom: "Intérêts de connaissance de l'interdisciplinarité : technique, pratique, émancipatoire" },
    { id: "curriculum", nom: "Curriculum, manuels, droit souple, world society et naturalisation" },
    { id: "objet-ri", nom: "Objet et discipline : relations internationales, objet et perspective, fragmentation, réductionnisme" },
    { id: "paradigmes-ri", nom: "Paradigmes réaliste, interdépendantiste et marxiste ; complémentarité et ses limites" },
    { id: "interdisciplinarite-effective", nom: "Interdisciplinarité effective : par problème, d'intégration, transdisciplinarité, complexité" },
  ],
  sections: [
    {
      id: "reflexivite",
      titre: "L'exercice réflexif et l'a priori du chercheur",
      blocs: [
        {
          b: "p",
          t: "Quand tu lis une thèse ou un article de recherche, tu lis un résultat : un plan net, une problématique, une méthode qui semble s'imposer. Tu ne vois pas le chemin qui y a mené, les hésitations, les intuitions fausses, les croyances de départ. Or ces croyances orientent tout : ce qu'on trouve digne d'étude, ce qu'on appelle « preuve », ce qu'on juge « scientifique ». Ce chapitre commence donc par une démarche, avant d'aborder les théories du droit : **mettre au jour ses propres prémisses**.",
        },
        {
          b: "p",
          t: "Le fil conducteur est un texte réflexif de la juriste Pénélope Dufourt, qui explicite les postulats d'une recherche de droit public portant sur le droit à l'éducation aux droits de l'Homme. Ce texte sert de laboratoire : chaque postulat qu'il avoue ouvre un débat classique de l'épistémologie du droit, traité dans les sections suivantes. Les deux dernières sections suivent un autre texte, de Philippe Braillard, pour étendre la question à l'interdisciplinarité en relations internationales.",
        },
        {
          b: "def",
          titre: "exercice réflexif",
          t: [
            "Un **exercice réflexif** (ou démarche réflexive) consiste, pour un chercheur, à revenir sur son propre parcours afin de mettre au jour les **prémisses** de son travail : hypothèses de départ, conceptions du vrai et de la science, valeurs. Il explique les raisons des choix de problématique, de méthode et de plan, que le texte publié présente comme déjà faits.",
            "La réflexivité rend visible ce que le résultat fige. Son bénéfice est méthodologique : un choix dont on connaît la raison se justifie mieux, et un lecteur qui ne partage pas les prémisses peut au moins en mesurer la portée.",
          ],
        },
        {
          b: "ex",
          titre: "Le fil rouge : le droit à l'éducation aux droits de l'Homme (EDH)",
          t: [
            "La recherche étudiée porte sur la façon dont l'ONU, depuis les années 1990, a construit un discours institutionnel mondial sur l'**éducation aux droits de l'Homme** (EDH : pratiques éducatives qui transmettent connaissances, valeurs et compétences relatives aux droits humains et à leur protection), puis un « nouveau droit » à cette éducation. L'étude se limite au droit international des droits de l'Homme ; le mot « Homme » suit la traduction officielle onusienne.",
            "Le jalon central est la **Déclaration des Nations Unies sur l'éducation et la formation aux droits de l'Homme**, adoptée par l'Assemblée générale le 19 décembre 2011, qui présente cette éducation comme un droit à part entière à visée universelle. Dans la ligne du Programme mondial pour l'éducation aux droits de l'Homme (lancé en 2004-2005), les instances internationales ont aussi produit des **manuels pédagogiques** qui précisent le contenu et les modalités de cet enseignement. Ces manuels sont un objet inhabituel d'analyse juridique : on y lit, en filigrane, des théories de la connaissance et de l'apprentissage.",
          ],
        },
        { b: "h", t: "Présupposé épistémologique et a priori du chercheur" },
        {
          b: "def",
          titre: "présupposé épistémologique",
          t: "Un **présupposé épistémologique** est une conception implicite de ce que c'est que connaître, apprendre, prouver, qui se trouve derrière un programme, une méthode ou un manuel sans y être énoncée. Analyser un corpus (ici les manuels de l'EDH) revient à reconstruire ces présupposés et leurs implications, notamment politiques.",
        },
        {
          b: "def",
          titre: "a priori du chercheur",
          t: [
            "L'**a priori du chercheur** (au sens non kantien) est tout ce qu'un chercheur apporte avant l'enquête : postulats, paradigmes, présupposés, préjugés, biais, croyances sur l'objet. Cet ensemble forme une **pré-compréhension** qui joue sur la manière de saisir l'objet. Les mettre en débat, c'est rendre explicites le lieu et le moment depuis lesquels on décrit l'objet, donc le caractère partiellement subjectif de la connaissance produite.",
            "À ne pas confondre avec l'*a priori* de Kant, connaissance indépendante de l'expérience : voir le chapitre « Les sources du savoir : perception, raison, a priori et innéité » (de la théorie de la connaissance).",
          ],
        },
        {
          b: "p",
          t: "La **relation cognitive à l'objet** est à double sens. L'objet n'est pas un simple vis-à-vis : en le définissant, le chercheur circonscrit son propre regard, et l'objet, en retour, oriente sa pensée. Le choix de l'EDH, par exemple, détermine la façon de poser la question de ce qu'est une science du droit. Le **regard disciplinaire** joue de même : un juriste, un sociologue et un philosophe n'observent pas l'EDH de la même manière, ne tirent pas les mêmes problèmes des mêmes constats et n'ont pas les mêmes attentes de rigueur. L'objet n'est jamais donné brut ; il est défini depuis un champ.",
        },
        { b: "h", t: "L'argument de la réflexivité" },
        {
          b: "p",
          t: "Pourquoi expliciter ses a priori plutôt que de prétendre s'en défaire ? Le texte étudié avance un argument en trois temps, qu'on peut reconstruire ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute recherche part d'intuitions ou d'hypothèses premières, souvent implicites. (prémisse 1)",
            "Y rester sans les objectiver interdit l'explication scientifique à visée universelle : on garde une précompréhension intuitive, voire affective. (prémisse 2)",
            "Prétendre à un regard de surplomb sans subjectivité est impossible : le scientifique est engagé dans le monde par ses croyances et sa sensibilité. (prémisse 3)",
            "Donc il faut un effort de réflexivité, qui délimite la portée de ce qu'on avance. (conclusion)",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Premier écueil : l'affectivité non maîtrisée", t: "Rester dans l'intuition de départ sans mise à distance : la recherche prend ses premières impressions pour des résultats." },
            { titre: "Second écueil : le surplomb illusoire", t: "Prétendre à une explication universelle qui oublie qu'elle est faite par un chercheur situé : la recherche prend son point de vue pour celui de personne." },
          ],
        },
        {
          b: "p",
          t: "Une hypothèse même fausse peut avoir été utile. L'a priori de départ de la recherche étudiée était que la **philosophie pour enfants** (voir plus bas) pouvait fournir des ressources pour un enseignement critique des droits humains, ouvert au pluralisme culturel mais à visée universelle. Cette intuition fut en grande partie mise à mal, mais elle avait mis la recherche en mouvement et orienté son regard. C'est le rôle **heuristique** d'une hypothèse démentie : elle guide les premiers pas, sans valoir comme résultat.",
        },
        {
          b: "histoire",
          titre: "Bourdieu et la réflexivité sociologique",
          t: "Pierre Bourdieu (1930-2002) défend, dans son dernier cours au Collège de France (2000-2001, publié sous le titre *Science de la science et réflexivité*, Raisons d'agir, 2001), une réflexivité d'un autre type : le sociologue doit objectiver aussi sa propre position dans le champ scientifique, c'est-à-dire les intérêts et les habitudes de pensée que lui donne sa place. La réflexivité n'est pas un aveu intime : c'est un instrument de connaissance.",
        },
        { b: "h", t: "Pourquoi un détour par l'épistémologie" },
        {
          b: "liste",
          num: true,
          items: [
            "Un savoir qui vise la vérité suppose une conception de ce qu'est le vrai et de ce qu'est la science. (prémisse 1)",
            "Les chercheurs d'une discipline, notamment les juristes, ne sont pas toujours conscients de ces axiomes philosophiques. (prémisse 2)",
            "L'épistémologie, comprise ici au sens large de **philosophie des sciences** (étude de ce qu'est une connaissance scientifique, de ses méthodes, de ses critères de validité et de ses présupposés), a précisément pour tâche de penser, de décrire et de préparer le choix des hypothèses d'un travail dit scientifique. (prémisse 3)",
            "Donc un détour par l'épistémologie aide à situer son travail parmi les conceptions de la science. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Expliciter ses axiomes a trois bénéfices : la **cohérence** de la démarche, la **définition de l'objet**, la **justification des choix méthodologiques**. Les postulats épistémologiques a priori des juristes déterminent en effet leur conception de l'objet et de ce que signifie « faire de la science du droit ». Pour le détail de ce que l'on entend par épistémologie et par science, voir le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ».",
        },
        {
          b: "rem",
          t: "Dans la logique de l'argumentation, ces prémisses déclarées sont ce que le chapitre « Construire un argument » (de la logique « Argumentation formelle ») appelle des prémisses explicites : expliciter ce qui restait implicite rend l'argument discutable. La réflexivité ne garantit pas pour autant la vérité de ce qu'elle explicite : connaître l'origine d'une croyance ne dit pas si elle est vraie (voir, sur ce sophisme génétique, « Savoir et pouvoir : marchandisation, idéologie, discours »).",
        },
        { b: "h", t: "Pluralisme épistémique, sans relativisme" },
        {
          b: "p",
          t: "La posture du texte est celle d'un **pluralisme épistémique** : on déclare ses prémisses sans prétendre qu'elles sont les meilleures. Cela permet à un lecteur d'autres croyances de cerner l'ambition du travail et d'éviter des débats contradictoires sur ce qu'il est impossible de trancher. Les chercheurs ne partent pas des mêmes prémisses, et cette pluralité est une richesse. Le philosophe Léo Coutellec la défend, y compris politiquement, sous le nom de « science au pluriel » (*De la démocratie dans les sciences*, 2013 ; *La science au pluriel*, 2015) : plusieurs conceptions légitimes de la connaissance et de la méthode coexistent, et cette coexistence doit être protégée.",
        },
        {
          b: "p",
          t: "Reste une objection : déclarer des prémisses sans les juger revient-il à dire qu'elles ne se jugent pas, donc à tomber dans le relativisme ? Le texte répond par un argument tiré de la pédagogie, emprunté à Jean-Claude Forquin (« Justification de l'enseignement et relativisme culturel », *Revue française de pédagogie*, n° 97, 1991) : éduquer, c'est préférer certaines postures (l'ouverture, le respect, l'écoute) à d'autres ; un relativisme intégral interdirait cette préférence ; donc le relativisme est incompatible avec l'éducation. C'est un *modus tollens*.",
        },
        {
          b: "argument",
          premisses: ["p → ¬q", "q"],
          conclusion: "¬p",
          legende: "$p$ : le relativisme (intégral) est vrai ; $q$ : il y a éducation (on préfère légitimement certaines postures) ; première prémisse : si le relativisme est vrai, on ne peut légitimement rien préférer, donc il n'y a pas d'éducation. La forme est valide (modus tollens, voir « Arguments valides et sophismes formels » de la logique propositionnelle) ; c'est la prémisse $p → ¬q$ qui se discute : un pluraliste peut soutenir qu'on peut préférer des postures sans prétendre à un fondement absolu des valeurs.",
        },
        {
          b: "piege",
          t: "Pluralisme épistémique n'est pas relativisme. Le pluraliste admet plusieurs points de départ légitimes, mais admet aussi qu'on peut en discuter les conséquences et les justifications ; le relativiste soutient que rien ne permet de préférer une prémisse à une autre. Le texte étudié affirme la première position et rejette la seconde. L'enjeu est repris dans les chapitres « Scepticisme, doute et relativisme » (de la théorie de la connaissance) et « Faillibilisme et histoire des réfutations ».",
        },
        { b: "h", t: "Du « je » à la règle commune" },
        {
          b: "p",
          t: "La science combine deux moments. Dans le premier, le chercheur dit **d'où il parle** : usage du « je », aveu de sa positionnalité. Dans le second, il quitte le « je » et se plie à des règles formelles, communicables, évaluables par les pairs, dans un langage commun. Sans le premier, le travail se prétend sans point de vue ; sans le second, il n'est qu'une confidence. La suite du texte étudié alterne ainsi : prémisses personnelles, puis démonstration à la troisième personne.",
        },
        {
          b: "p",
          t: "Deux remarques de méthode complètent ce portrait. L'**état de l'art** sert à situer sa contribution : le travail critique sur le discours onusien de l'EDH avait déjà été largement produit, surtout par des auteurs anglophones, et la recherche se pose en héritière qui approfondit plutôt qu'en inventeur qui répète. Puis il faut **éprouver ses hypothèses sur le terrain**, pour ne pas proposer une réflexion hors-sol : l'auteure a animé des ateliers et des travaux dirigés de libertés fondamentales (en L3 et en M1) et s'est demandé s'il est possible d'enseigner les théories critiques du droit sans fabriquer un nouveau dogme ni imposer un jugement de valeur. Cette alternance de la pratique et de la théorie est typiquement pragmatiste (voir plus bas), et la question restée ouverte vaut pour tout enseignement critique.",
        },
        {
          b: "retenir",
          t: [
            "Un texte publié montre un résultat ; seule la réflexivité rend visible le chemin et les prémisses.",
            "L'a priori du chercheur (postulats, préjugés, biais) est une pré-compréhension ; il ne s'élimine pas, il s'explicite et se discute.",
            "L'argument : toute recherche part d'hypothèses premières, le surplomb est impossible ; donc il faut délimiter la portée de ce qu'on avance.",
            "Pluralisme épistémique ne veut pas dire relativisme (argument de Forquin : éduquer suppose de préférer).",
            "Le « je » sert aux prémisses ; ensuite, des règles communes permettent l'évaluation par les pairs.",
          ],
        },
      ],
    },
    {
      id: "positivisme-jusnaturalisme",
      titre: "Positivisme juridique et jusnaturalisme",
      blocs: [
        {
          b: "p",
          t: "Le premier postulat du juriste porte sur le droit lui-même : qu'est-ce qui fait qu'une règle est du droit ? Deux grandes réponses ont structuré la théorie du droit, et le texte étudié estime que leur opposition, trop réductrice, doit être dépassée.",
        },
        {
          b: "def",
          titre: "jusnaturalisme (droit naturel)",
          t: "Le **jusnaturalisme** soutient qu'il existe une norme de justice, tirée de la nature des choses, de la raison ou de la volonté divine, qui précède et mesure le droit posé par les hommes. Une règle injuste à l'extrême ne mérite pas, ou pas pleinement, le nom de droit.",
        },
        {
          b: "def",
          titre: "positivisme juridique",
          t: [
            "Le **positivisme juridique** soutient que le droit se définit par sa **source** (décision d'une autorité, pratique sociale reconnue), non par sa valeur morale : il n'y a pas de lien nécessaire entre ce qu'est le droit et ce qu'il devrait être. La science du droit décrit le droit tel qu'il est, sans le modifier.",
            "Il y a donc deux thèses distinctes, que les auteurs combinent diversement : la **thèse des sources sociales** (est du droit ce qui est posé ou reconnu) et la **thèse de la séparation** du droit et de la morale (la validité juridique n'est pas conditionnée par la justice).",
          ],
        },
        {
          b: "histoire",
          titre: "Quelques repères",
          t: [
            "**Côté droit naturel** : Aristote distingue, dans l'*Éthique à Nicomaque* (livre V), un juste naturel et un juste légal ; Cicéron fait de la « droite raison » la loi véritable (*De la république*, livre III) ; Thomas d'Aquin place la loi naturelle sous la loi éternelle (*Somme théologique*, Ia-IIae, questions 90 à 95) ; Grotius (*Du droit de la guerre et de la paix*, 1625) en fait un droit que la raison reconnaîtrait même sans Dieu ; plus près de nous, Lon Fuller (*The Morality of Law*, 1964) soutient que le droit a une moralité interne, et John Finnis (*Natural Law and Natural Rights*, 1980) renouvelle la théorie des biens humains fondamentaux. Gustav Radbruch, après 1945, formule le principe selon lequel une loi d'une injustice insupportable perd sa validité juridique.",
            "**Côté positivisme** : Jeremy Bentham et John Austin (*The Province of Jurisprudence Determined*, 1832) voient dans le droit le commandement d'un souverain ; Hans Kelsen (*Théorie pure du droit*, première version 1934, seconde édition 1960) en fait un système hiérarchisé de normes, étudié par une science « pure » de toute morale et de toute politique ; H. L. A. Hart (*The Concept of Law*, 1961) l'analyse comme union de règles primaires et de règles secondaires, fondée sur une règle de reconnaissance ; Joseph Raz prolonge cette tradition (*The Authority of Law*, 1979).",
          ],
        },
        {
          b: "p",
          t: "Le débat a connu un moment fameux : la controverse Hart-Fuller de 1958 dans la *Harvard Law Review*, à propos des lois du régime nazi et de la façon dont les juges d'après-guerre devaient les traiter. Hart y défend la séparation (une loi peut être du droit et pourtant gravement injuste), Fuller y oppose une moralité interne du droit. Le problème est réel : pour un juge qui doit statuer sur des actes accomplis sous une loi abominable, dire « ce n'était pas du droit » ou dire « c'était du droit, mais il est rétroactivement écarté » ne revient pas au même.",
        },
        {
          b: "piege",
          titre: "Positivisme : de quel positivisme parle-t-on ?",
          t: "Le mot recouvre plusieurs choses qu'il faut distinguer. Le **positivisme philosophique** (Comte, puis le Cercle de Vienne) est une thèse sur la connaissance : seul le fait observable fonde le savoir (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants »). Le **positivisme juridique** est une thèse sur la nature du droit. Au sens large où le texte l'emploie, le positivisme épistémologique désigne l'idée que la science décrit des faits de façon neutre, séparée des jugements de valeur, et que le chercheur peut entretenir un rapport non engagé à la vérité ; c'est ce que critiquent l'École de Francfort et les théories critiques. Un positiviste juridique peut très bien rejeter le positivisme philosophique, et inversement : Hart, par exemple, défend une théorie descriptive mais fait place au point de vue des participants.",
        },
        { b: "h", t: "Weber, la neutralité axiologique et le « juriste technicien »" },
        {
          b: "p",
          t: "Le positivisme juridique est central depuis le XIXe siècle dans la pensée et l'enseignement des juristes, ce qui forme volontiers des « juristes techniciens » : maîtres de la règle et de ses procédés, peu portés à discuter ses fins. Il s'accorde avec un idéal défendu par Max Weber (1864-1920) : la **neutralité axiologique** (*Wertfreiheit*). Le savant, selon Weber, doit distinguer ce qui relève de l'établissement des faits et ce qui relève de la prise de parti sur des valeurs, en particulier dans l'enseignement ; la science peut éclairer les moyens et les conséquences d'un choix, mais non trancher les fins dernières (voir *Essais sur la théorie de la science*, trad. Julien Freund, Plon, 1965 ; l'idée est exposée en détail dans « Individualisme et holisme, explication et compréhension, valeurs »).",
        },
        {
          b: "p",
          t: "Le texte étudié se tient à distance de ce courant (« réticence n'est pas rejet »), mais pose la question du juste milieu entre l'« excès » du jusnaturalisme, qui risque de plaquer ses valeurs sur le droit, et le « défaut » du positivisme, qui risque de dispenser le juriste de toute réflexion sur la justice (formules reprises de la réflexion collective de l'Association Henri Capitant, *La place du juriste face à la norme*, 2012). Il refuse à la fois l'idéologie et le droit naturel préexistant.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le droit vient de…", t: "Jusnaturalisme : d'une norme de justice qui précède le droit posé. Positivisme : d'une autorité ou d'une pratique sociale reconnue. Voie moyenne (Ost, Van de Kerchove, Frydman) : d'une construction sociale que l'on peut critiquer et améliorer." },
            { titre: "La science du droit…", t: "Positivisme : décrit son objet sans le modifier. Jusnaturalisme : l'éclaire à la lumière d'un critère du juste. Théories critiques et constructivisme : participe à le faire (voir les deux sections suivantes)." },
            { titre: "Le risque propre", t: "Jusnaturalisme : confondre ses propres valeurs avec la nature des choses (excès). Positivisme : former des techniciens du droit qui n'en interrogent plus ni les fins ni l'idéologie (défaut)." },
          ],
        },
        {
          b: "h",
          t: "Anticognitivisme : pourquoi le positiviste refuse que la science modifie le droit",
        },
        {
          b: "p",
          t: "Pour Michel Troper (« Le positivisme juridique », dans *Pour une théorie juridique de l'État*, PUF, 1994), le positivisme repose sur un présupposé **anticognitiviste** : il n'y a pas de connaissance de ce qui doit être. Donc la science du droit a pour objet le droit tel qu'il est, non tel qu'il devrait être. Prétendre décrire scientifiquement un devoir-être objectif, et modifier le droit au nom de cette science, reviendrait à faire passer ses désirs pour le résultat d'une recherche. Le positiviste y voit une exigence d'honnêteté. Voir, sur le versant formel de la distinction entre ce qui est et ce qui doit être, la logique « Logique déontique » (chapitre « Obligation, permission, interdiction »).",
        },
        {
          b: "argument",
          premisses: ["p → ¬q", "r → q", "p"],
          conclusion: "¬r",
          legende: "$p$ : l'anticognitivisme est vrai (aucune connaissance du devoir-être) ; $q$ : la science du droit connaît ce que le droit devrait être ; $r$ : la science du droit peut légitimement modifier le droit en son nom. De $p$ et $p → ¬q$ on tire $¬q$ (modus ponens) ; de $¬q$ et $r → q$ on tire $¬r$ (modus tollens). Le raisonnement est valide, mais il repose sur une prémisse que Troper ne développe pas : $r → q$, « on ne modifie légitimement le droit au nom de la science que si la science connaît le devoir-être ».",
        },
        {
          b: "rem",
          t: "C'est cette prémisse cachée que contestent le constructivisme et le pragmatisme (voir plus bas) : on peut agir sur le droit en assumant un engagement, sans prétendre que la science découvre le devoir-être. L'argument de Troper n'est donc pas une réfutation de l'engagement du juriste, mais l'exposé d'un choix de postulats.",
        },
        { b: "h", t: "Validité, existence et effectivité" },
        {
          b: "p",
          t: "Un cas pratique montre ce que ce débat engage. L'EDH est proclamée par une déclaration de l'ONU, mais les organes de suivi des droits de l'Homme n'en font presque pas mention. Elle « existe » donc dans un texte ; existe-t-elle comme droit ? Pour certains juristes, « à défaut d'être effectifs, les droits de l'homme ne sont pas des droits, mais de simples prétentions » (Éric Millard) ; Véronique Champeil-Desplats décrit un renversement du lien entre proclamation et réalisation : l'idée gagne du terrain qu'un droit n'existe pas s'il n'est pas garanti ou effectif, c'est-à-dire que l'effectivité conditionne l'existence.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un droit existe seulement s'il est garanti ou effectif. (prémisse 1)",
            "La simple proclamation ne garantit rien. (prémisse 2)",
            "Donc un droit proclamé mais non effectif n'est qu'une prétention. (conclusion)",
          ],
        },
        {
          b: "def",
          titre: "validité et effectivité",
          t: "La **validité** d'une norme est son existence spécifique comme norme : elle appartient à un système juridique parce qu'elle a été produite conformément aux normes supérieures. Son **effectivité** (ou efficacité) est le fait qu'elle soit suivie et appliquée. Pour Kelsen, une norme n'est valide que si l'ordre juridique auquel elle appartient est globalement efficace, mais la validité d'une norme particulière ne dépend pas de ce qu'elle soit effectivement observée.",
        },
        {
          b: "p",
          t: "L'objection est donc claire : la première prémisse identifie l'existence normative avec l'effectivité, ce que la théorie kelsénienne ne fait que pour l'ordre pris dans son ensemble. L'auteure laisse la question de côté, la jugeant relever d'une conception plus positiviste de la science du droit, et reconnaît que c'est une limite de son travail (cela lui permet aussi de restreindre son ambition). Éric Millard, lui-même, souligne l'intérêt du positivisme pour étudier l'effectivité des droits de l'Homme : même un travail critique peut s'appuyer sur un outil positiviste, ce qui illustre le **pluralisme méthodologique**.",
        },
        {
          b: "rem",
          titre: "Un parallèle avec le droit islamique, à manier avec soin",
          t: [
            "Le débat entre droit posé et droit naturel a un écho dans la théologie islamique, à propos de la source du ḥukm (la qualification d'un acte). Les **ashʿarites** soutiennent que l'obligation et l'interdiction ne sont connues que par la révélation (*sharʿ*) : avant elle, la raison n'établit pas de ḥukm ; le Législateur (*al-Shāriʿ*) est la source du droit. Les **muʿtazilites** soutiennent que la raison connaît par elle-même le bien et le mal (*ḥusn* et *qubḥ ʿaqliyyān*) de nombreux actes, et que la révélation les confirme ; les **māturīdites** admettent largement la connaissance rationnelle du bien et du mal tout en réservant à la révélation la force obligatoire, avec des nuances selon les auteurs.",
            "Mais l'analogie est partielle. La position ashʿarite ressemble à un volontarisme (le droit est ce que le Législateur prescrit), non à un positivisme au sens moderne : la source n'est pas un fait social, c'est la volonté divine, et la qualification qui en découle est tenue pour juste parce que le Législateur est sage. Les muʿtazilites ne sont pas des jusnaturalistes au sens chrétien ou moderne non plus : la valeur objective de l'acte y est un aspect de l'acte, connu de la raison, mais l'obligation reste liée à Dieu. Voir les chapitres « Ḥusn et qubḥ : définitions et trois sens », « Al-Ījī : la raison ne fonde pas la valeur » et « Les muʿtazilites : aspects et valeur objective » (de la morale et métaéthique).",
          ],
        },
        {
          b: "retenir",
          t: [
            "Jusnaturalisme : une norme de justice précède et mesure le droit posé. Positivisme juridique : le droit se définit par sa source, non par sa valeur morale.",
            "Le mot « positivisme » a au moins trois sens (philosophique, juridique, large) ; ne les confonds pas.",
            "Weber : neutralité axiologique ; Troper : anticognitivisme, la science du droit ne modifie pas son objet.",
            "Validité (appartenance à un système) et effectivité (application) se distinguent ; leur lien est débattu.",
            "Les ashʿarites, muʿtazilites et māturīdites ne sont pas des positivistes ni des jusnaturalistes au sens moderne : l'analogie éclaire, elle ne remplace pas l'exposé.",
          ],
        },
      ],
    },
    {
      id: "theories-critiques",
      titre: "Théories critiques du droit",
      blocs: [
        {
          b: "p",
          t: "Une question se pose d'emblée : les théories critiques du droit relèvent-elles de l'épistémologie positiviste ? Le texte étudié répond que non : elles sont **post-positivistes**. Elles refusent la neutralité d'un savoir qui décrit sans engager, mais elles refusent aussi le droit naturel préexistant.",
        },
        {
          b: "def",
          titre: "théorie critique du droit",
          t: [
            "La **théorie critique du droit** est un courant de la seconde moitié du XXe siècle qui veut produire à la fois une **connaissance scientifique** du droit et un **projet de changement social**. Elle traite le droit comme **construit** et lié au pouvoir. On y range les *Critical Legal Studies* américaines (mouvement né à la fin des années 1970, avec notamment Duncan Kennedy et Roberto Unger), l'école française de Michel Miaille (*Une introduction critique au droit*, Maspero, 1976) et l'école de Bruxelles de François Ost et Michel Van de Kerchove (*Jalons pour une théorie critique du droit*, Bruxelles, 1987).",
            "Elle repose sur trois postulats : (a) le droit n'est pas séparable de la science du droit (**non-séparation**) ; (b) le droit est un instrument **ambivalent**, à la fois de dominations structurelles et d'émancipation sociale ; (c) il n'y a pas de droit naturel préexistant au droit construit.",
          ],
        },
        {
          b: "p",
          t: "L'ambition est de rendre compte du **politique** comme rapport structurel entre droit et pouvoir, de façon explicative plutôt qu'idéologique, et d'émanciper les sujets soumis à des dominations. Duncan Kennedy en résume la tâche : déceler le sens politique de la pratique quotidienne des juges et des juristes, qui construisent le droit en se donnant pour de simples instruments. Les théories critiques s'accordent donc avec les positivistes sur un point (pas de droit naturel préexistant) et s'en séparent sur un autre (la neutralité de la science). Les prolongements sont nombreux : théories féministes du droit, *Critical Race Theory* (Derrick Bell, Kimberlé Crenshaw), approches postcoloniales.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Positivisme : séparation", t: "La science du droit décrit son objet sans l'influencer ; elle est distincte du droit qu'elle étudie." },
            { titre: "Théorie critique : non-séparation", t: "La science du droit n'est pas neutre : elle contribue à faire et à défaire le droit, en le justifiant ou en le dévoilant." },
            { titre: "Constructivisme : non-séparation assumée", t: "La connaissance du droit est une construction qui construit à son tour le droit ; l'engagement du juriste est un élément de la méthode (section suivante)." },
          ],
        },
        { b: "h", t: "L'École de Francfort et la critique du positivisme" },
        {
          b: "histoire",
          titre: "L'École de Francfort",
          t: "On désigne ainsi les chercheurs liés à l'Institut de recherche sociale fondé à Francfort en 1923 : Max Horkheimer, Theodor Adorno, Herbert Marcuse et, plus tard, Jürgen Habermas ; Walter Benjamin lui est associé sans en être un membre central. Horkheimer oppose en 1937 la *théorie critique* à la théorie « traditionnelle » (article « Théorie traditionnelle et théorie critique »), et il analyse avec Adorno la « raison instrumentale » dans *La Dialectique de la raison* (1944-1947), qui réduit la rationalité au calcul des moyens.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le positivisme réduit la rationalité à une forme limitée : calcul des moyens, description neutre. (prémisse 1)",
            "Imposer cette forme au nom de la raison, c'est imposer une domination politique : ce qui est décrit comme « donné » est tenu pour inévitable. (prémisse 2)",
            "Donc la connaissance doit être liée à l'émancipation. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Pour Leszek Kolakowski (*Positivist Philosophy : From Hume to the Vienna Circle*, 1972), cité par les commentateurs de l'École, le positivisme est une fuite devant les engagements, déguisée en définition de la connaissance. Habermas prolonge cette critique par sa théorie des intérêts de connaissance, qui sera reprise plus loin (voir « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société »). Michel Foucault, enfin, étudie les liens du savoir et du pouvoir, par la notion de « régimes de vérité » : la recherche étudiée se réclame de cette démarche pour s'écarter des pratiques de pouvoir inscrites dans les discours et les dispositifs du savoir, notamment de l'enseignement établi (voir « Savoir et pouvoir : marchandisation, idéologie, discours »).",
        },
        { b: "h", t: "Faire le droit en l'étudiant : les entrepreneurs de morale" },
        {
          b: "p",
          t: "L'idée que les chercheurs participent à faire le droit se rattache à la sociologie de la déviance. Howard Becker, dans *Outsiders* (1963), nomme **entrepreneurs de morale** ceux qui font adopter ou appliquer des normes et décident ce qui est dévié. Des politistes ont transposé la notion à des « entrepreneurs de cause juridique » : des acteurs, souvent des juristes, qui font entrer une cause dans le droit. Un juriste qui promeut un droit nouveau, ou qui en théorise le fondement, est ainsi acteur et non seulement observateur.",
        },
        {
          b: "piege",
          titre: "Explication non idéologique, mais engagée : une tension à résoudre",
          t: "Le projet affiche deux exigences qui tirent en sens contraires. D'un côté, les choix politiques personnels ne devraient pas influencer la méthode explicative (l'explication se veut non idéologique) ; de l'autre, la finalité est l'émancipation. Un critique pourrait dire : en reconnaissant un engagement, vous prétendez à une science qui n'en est pas une. La réponse classique distingue le **rapport aux valeurs**, qui guide le choix des objets et que Weber admet, du **jugement de valeur** mêlé à la preuve, qu'il exclut ; Habermas la formule par la différence entre l'intérêt qui oriente une connaissance et les procédures qui la contrôlent. Reste la question pratique : un enseignement critique évite-t-il de devenir un dogme de plus ? Elle est laissée ouverte par le texte étudié.",
        },
        {
          b: "retenir",
          t: [
            "La théorie critique est post-positiviste : elle refuse la neutralité de la science du droit et le droit naturel préexistant.",
            "Ses postulats : non-séparation entre droit et science du droit ; droit ambivalent (domination et émancipation) ; pas de droit naturel préexistant.",
            "École de Francfort : critique de la raison instrumentale ; la connaissance est liée à l'émancipation.",
            "Tension à discuter : explication non idéologique et engagement émancipateur.",
          ],
        },
      ],
    },
    {
      id: "constructivisme-pragmatisme",
      titre: "Constructivisme juridique et pragmatisme (Peirce, James, Dewey, Bachelard)",
      blocs: [
        {
          b: "p",
          t: "L'enseignement critique du droit suggérait à l'auteure de dépasser l'opposition positivisme-jusnaturalisme : ce sont les juristes qui, en révolutionnant leurs connaissances, élaborent de nouveaux fondements pour un droit tenu pour construit, plus **inclusif**. Cette posture porte un nom : le constructivisme juridique.",
        },
        {
          b: "def",
          titre: "constructivisme juridique",
          t: [
            "Le **constructivisme juridique** (Christophe Sintez, *Le droit construit. Penser le droit par le constructivisme*, Dalloz, 2021) est une représentation intellectuelle qui a vocation à gouverner le réel, à le modeler. Il conçoit la connaissance du droit comme le résultat d'une construction par le sujet à la fois **du droit et de la science du droit**. La science du droit agit donc sur le droit qu'elle étudie, ce qui appelle de la part des juristes un certain engagement.",
            "On le dit **socioconstructiviste** quand on insiste sur la construction sociale : les objets sociaux (droit, institutions, catégories) et la connaissance qu'on en a sont produits par des interactions sociales, non donnés indépendamment de nous (thèse popularisée par Peter Berger et Thomas Luckmann, *La Construction sociale de la réalité*, 1966).",
          ],
        },
        {
          b: "piege",
          titre: "Trois constructivismes",
          t: "Ne confonds pas le constructivisme juridique avec le **constructivisme mathématique** (prouver, c'est construire : voir « Prouver, c'est construire » dans la logique intuitionniste) ni avec le **constructivisme psychologique** de Piaget, selon lequel l'enfant construit ses connaissances (voir « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie »). Le point commun est l'idée d'une activité du sujet ; l'objet de la construction diffère.",
        },
        {
          b: "p",
          t: "Constructivisme et positivisme s'opposent point par point. Pour le positiviste, la science du droit, en tant que science, doit se borner à connaître son objet ; pour le constructiviste, elle le transforme. Le constructiviste doit donc répondre à l'objection de Troper (voir plus haut) : engagement n'est pas synonyme de production non scientifique. Pour le montrer, le texte invoque le pragmatisme philosophique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le droit est construit. (prémisse 1)",
            "Considérer le droit comme construit relève du pragmatisme philosophique. (prémisse 2)",
            "Le pragmatisme admet qu'un travail engagé a le statut de connaissance scientifique. (prémisse 3)",
            "Donc l'engagement n'est pas, en soi, non scientifique. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "L'argument est valide mais dépend de la deuxième prémisse, discutable : on peut tenir le droit pour construit sans être pragmatiste (un positiviste le fait), et un pragmatiste n'est pas obligé de dire que toute activité engagée est scientifique. Il vaut surtout par sa troisième prémisse, qui renvoie à la théorie de la connaissance des pragmatistes, exposée maintenant.",
        },
        { b: "h", t: "Le pragmatisme : origines et thèses" },
        {
          b: "histoire",
          titre: "Peirce, James, Dewey",
          t: [
            "Le pragmatisme naît aux États-Unis à la fin du XIXe siècle. Charles Sanders Peirce (1839-1914) en formule la **maxime** en 1878 (« Comment rendre nos idées claires », *Popular Science Monthly*) : le sens d'un concept se ramène aux effets pratiques concevables de son objet. William James (1842-1910) popularise le mot dans une conférence de 1898 à Berkeley (« Philosophical Conceptions and Practical Results »), puis dans *Pragmatism* (1907, traduit en français en 1911 avec une préface de Bergson). Peirce prit ses distances avec cette popularisation et rebaptisa sa doctrine « pragmaticisme » (1905).",
            "John Dewey (1859-1952) est le troisième nom. Le texte étudié le dit « élève de Peirce » : à nuancer. Dewey a suivi à Johns Hopkins un cours de logique de Peirce, mais il a été plus marqué par James et par ses maîtres néo-hégéliens ; on le rattache au pragmatisme par l'*instrumentalisme* et sa théorie de l'enquête (*Logique. Théorie de l'enquête*, 1938). Sur James et le pragmatisme comme théorie de la vérité, voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ».",
          ],
        },
        {
          b: "def",
          titre: "pragmatisme (selon le texte étudié)",
          t: "Le **pragmatisme** est ici une conception constructiviste et faillibiliste de l'accès à la connaissance. Il n'y a pas de position d'observation neutre du réel, pas de point de vue omniscient de « Dieu » : l'être humain est incarné par son expérience dans le monde, et la connaissance qu'il en a n'est pas une entité extérieure totalement indépendante de lui. Elle est le fruit de son **intentionnalité** face au monde et d'une **co-construction avec des pairs**, depuis une posture existentielle. Le réel connaissable est celui que le sujet expérimente. L'objectif n'est pas de produire des connaissances vraies absolues, mais fiables, argumentées, reproductibles.",
        },
        {
          b: "p",
          t: "Pour Benoît Frydman (« Le droit comme savoir et comme instrument d'action dans la philosophie pragmatique », *Revue de la recherche juridique – Les Cahiers de méthodologie juridique*, 2017), le pragmatisme est une philosophie essentiellement **pratique** : toute idée se juge à ses effets, toute recherche précède une décision et une action. Il rejette les grandes séparations héritées de Platon, et Dewey en dénonce aussi les doubles modernes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Théorie / pratique", t: "La séparation platonicienne entre savoir et action, rejetée : toute recherche prépare une décision." },
            { titre: "Idées / phénomènes ; epistémè / technè", t: "Science pure d'un côté, savoirs techniques de l'autre : Dewey refuse cette barrière." },
            { titre: "Sciences de la nature / sciences humaines", t: "Le double moderne de la barrière précédente." },
            { titre: "Faits / valeurs", t: "Le monde objectif des faits contre le monde subjectif des valeurs : pour les pragmatistes, la distinction ne tient pas entièrement." },
            { titre: "Droit naturel / droit positif", t: "La summa divisio moderne du droit, elle aussi tenue pour une opposition à dépasser." },
          ],
        },
        {
          b: "p",
          t: "Pour les pragmatistes, la connaissance se forme dans une **relation permanente entre la pensée et l'expérience** : le sens d'une notion n'est pas donné une fois pour toutes, il se précise et se nuance au fil de ses applications et des controverses qu'elle suscite (Frydman). Un écho se trouve chez Émile Durkheim (*Pragmatisme et sociologie*, cours de 1913-1914, publiés en 2001) : lier la pensée à l'existence, établir que réalité et pensée font partie d'un même processus. Edgar Morin ajoute un avertissement qui sert de garde-fou : l'idée de « réalité » est dangereuse quand elle prétend enfermer le réel dans le concept qui l'absorbe. C'est le faillibilisme, qui sera traité dans « Faillibilisme et histoire des réfutations ».",
        },
        {
          b: "p",
          t: "Cette conception porte sa conséquence éthique : connaissances faillibles, valeurs plurielles, mais aucune séparation entre pensée et éthique, puisque la formation de la connaissance est liée à l'action. Frydman présente ainsi le défi du pragmatisme : naviguer entre le **dogmatisme** d'un ordre objectif des valeurs et le **scepticisme axiologique**, c'est-à-dire, dans le vocabulaire du droit, entre un jusnaturalisme qui fonde le droit sur la nature objective des choses et un positivisme qui le réduit à la volonté arbitraire du pouvoir. Il s'agit de bâtir une démocratie pluraliste où les décisions reposent sur l'exercice public de la raison sans accord préalable sur les fins.",
        },
        { b: "h", t: "L'argument pragmatiste contre le point de vue de nulle part" },
        {
          b: "liste",
          num: true,
          items: [
            "L'humain connaît par son expérience incarnée. (prémisse 1)",
            "Donc sa connaissance dépend de l'intentionnalité du connaissant. (de 1)",
            "Elle se construit avec les pairs. (prémisse 2)",
            "Donc il n'y a pas de connaissance neutre depuis un point de vue divin, qui échapperait à l'expérience : le réel connaissable est celui que le sujet expérimente. (conclusion)",
          ],
        },
        {
          b: "rem",
          titre: "Deux précisions d'exactitude",
          t: "Le texte écrit que, pour les pragmatistes, connaissances et valeurs ne peuvent prétendre « au réalisme ». C'est une simplification. Peirce se disait réaliste : la vérité est pour lui l'opinion sur laquelle s'accorderait, à terme, toute enquête menée jusqu'au bout. Dewey préfère parler d'« assertabilité garantie ». Quant à l'expression « point de vue de Dieu », elle vient plutôt de Hilary Putnam (*Raison, vérité et histoire*, 1981), qui la dirige contre le réalisme métaphysique : ce que le pragmatisme conteste, c'est l'idée d'un point de vue exempt de tout point de vue.",
        },
        {
          b: "p",
          t: "**Le point de contact avec la théologie islamique.** L'argument suppose qu'il n'y a pas d'accès humain à la perspective divine. La tradition islamique l'affirme à sa manière, sans en tirer la conclusion pragmatiste. Le Coran dit : « وَيَسْـَٔلُونَكَ عَنِ ٱلرُّوحِ قُلِ ٱلرُّوحُ مِنْ أَمْرِ رَبِّى وَمَآ أُوتِيتُم مِّنَ ٱلْعِلْمِ إِلَّا قَلِيلًا » (Coran 17:85). Traduction : « Ils t'interrogent sur l'esprit. Dis : l'esprit relève de l'ordre de mon Seigneur ; et il ne vous a été donné de la science que peu. » La finitude du savoir humain est donc reconnue ; mais le théologien y ajoute une source qui n'est pas une position d'observation : la **révélation** (*waḥy*), reçue comme témoignage, non comme vue de surplomb, à côté de la raison (voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » et « Témoignage, miracle et preuves de la prophétie en islam »). Le pragmatisme, lui, nie qu'un humain puisse se placer au point de vue de Dieu, non que Dieu sache ; l'objection théologique n'est donc pas une contradiction frontale, et la discussion porte sur le statut de ce témoignage et sur le fait de savoir si le pragmatisme y répond ou l'ignore.",
        },
        { b: "h", t: "Bachelard : l'objet scientifique est un projet" },
        {
          b: "p",
          t: "Le texte invoque aussi Gaston Bachelard (1884-1962). Dans *Le Nouvel Esprit scientifique* (PUF, 1934), Bachelard soutient que la science moderne n'est pas contemplation d'un objet : elle se fonde sur le **projet**, l'expérience étant guidée par une construction rationnelle. Il en tire que le réel observé n'est pas une chose en soi, mais désigne toujours des **relations** : il n'y a pas de phénomène simple, tout phénomène est un tissu de relations. D'où un lien nécessaire entre la méthode, la posture de recherche et l'objet. Bachelard n'est pas un pragmatiste, mais un représentant du *rationalisme appliqué* ; le rapprochement tient à l'idée qu'on ne connaît pas un objet indépendamment du projet qui le construit (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » sur la rupture épistémologique).",
        },
        { b: "h", t: "Le droit comme processus social : Dewey" },
        {
          b: "def",
          titre: "objet de recherche pragmatiste, objet-processus",
          t: "Dans la conception pragmatiste, l'**objet de recherche** est un **problème** relevé dans l'expérience et à résoudre, plus qu'un état du réel à dévoiler : c'est la « situation problématique » que l'enquête de Dewey cherche à résoudre. Étudier un droit comme **processus** (élaboration, interprétation, interactions entre acteurs) plutôt que comme chose figée s'appelle ici un objet-processus. Dans la recherche étudiée, l'objet n'est donc pas le droit à l'EDH figé, mais son processus d'édiction, son activité et les facteurs de son évolution sous l'effet des instances internationales ; on y étudie aussi la réceptivité de ces instances aux critiques qui leur sont adressées.",
        },
        {
          b: "p",
          t: "Dewey (*My Philosophy of Law*, 1941) tient le droit pour un phénomène social de part en part : social dans son origine, dans son but et dans son application. Il ne peut être considéré comme une entité distincte, mais doit être saisi à travers les conditions sociales où il se produit et dans ses opérations et conséquences concrètes.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le droit naît dans des conditions sociales. (prémisse 1)",
            "Il vise des fins sociales. (prémisse 2)",
            "Il s'applique socialement. (prémisse 3)",
            "Donc on ne peut le connaître en l'isolant du social. (conclusion)",
          ],
        },
        { b: "h", t: "La responsabilité du chercheur" },
        {
          b: "liste",
          num: true,
          items: [
            "Toute connaissance est liée à une action possible. (prémisse 1)",
            "Toute action a des conséquences éthiques. (prémisse 2)",
            "La science est une action du scientifique dans le monde. (prémisse 3)",
            "Donc le chercheur est responsable des conséquences de sa posture. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "L'**objection** classique est celle de Weber : la science établit des faits, et le savant n'est pas juge des fins. La **réponse** pragmatiste est que la prétendue neutralité est elle-même un choix, dont les conséquences sont aussi éthiques que celles de l'engagement. L'engagement du pragmatiste est une exigence de lucidité, non une bannière : il évite au juriste de n'être, selon une formule de Field et Munagorri (*Recueil Dalloz*, 2010), que la courroie de transmission aveugle du pouvoir, et il donne à ses travaux une dimension éthique. La production de connaissance devient un effort collectif pour stabiliser des interprétations faillibles, mais vraisemblables, qui donnent sens à l'expérience dans des contextes locaux, avec une utilité sociale possible dans des contextes d'injustice vécue.",
        },
        {
          b: "retenir",
          t: [
            "Constructivisme juridique (Sintez) : la connaissance du droit construit le droit et la science du droit ; elle agit sur son objet, contrairement au positivisme.",
            "Pragmatisme : connaissance faillible, co-construite, incarnée ; pas de point de vue de nulle part ; l'objet de recherche est un problème ; le droit est un processus social.",
            "Peirce (maxime, 1878), James (1898, 1907), Dewey (enquête, 1938) : trois figures à ne pas confondre ; Dewey n'est que partiellement « élève de Peirce ».",
            "Bachelard : l'objet scientifique est projet et tissu de relations ; il n'est pas pragmatiste.",
            "Responsabilité du chercheur : l'objection de Weber est que le savant n'est pas juge des fins ; la réponse est que la neutralité est elle-même un choix.",
          ],
        },
      ],
    },
    {
      id: "interne-externe",
      titre: "Points de vue interne et externe",
      blocs: [
        {
          b: "p",
          t: "Le chercheur de la thèse étudiée a d'abord une formation de philosophe et de spécialiste des sciences humaines, à postulat socioconstructiviste, donc un regard **externe** sur le droit ; puis, en master, il découvre le point de vue **interne** : langage, technique et raisonnement des juristes. D'où une question de statut : que signifie *former un juriste*, et que faut-il savoir du droit de l'intérieur pour en parler de l'extérieur ?",
        },
        {
          b: "def",
          titre: "point de vue interne, point de vue externe",
          t: [
            "Le **point de vue interne** est celui de l'acteur du droit (juge, avocat, juriste) qui utilise ses concepts et raisonne dans ses règles pour en tirer des conclusions. Le **point de vue externe** est celui de l'observateur (sociologue, philosophe, historien) qui décrit ou explique le droit du dehors.",
            "La distinction est classique chez H. L. A. Hart (*The Concept of Law*, 1961), qui oppose un observateur qui ne note que des régularités de comportement à un participant qui accepte les règles comme normes de sa conduite et comme critères de critique. Le **point de vue externe modéré** est celui d'un observateur extérieur au système juridique qui prend en compte le point de vue interne des acteurs. Une variante herméneutique (Neil MacCormick, Vittorio Villa) insiste sur la compréhension du sens que les participants donnent à leurs règles.",
          ],
        },
        {
          b: "p",
          t: "Cette nuance importe : le **positivisme** de Hart n'est pas un point de vue purement interne, puisqu'il décrit le point de vue interne depuis une position descriptive. L'attaque d'Ost et de Van de Kerchove vise plutôt la **dogmatique juridique**, c'est-à-dire la doctrine qui systématise le droit positif pour les praticiens.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La description « positiviste » des règles, notions et institutions épouse le point de vue des acteurs juridiques. (prémisse 1)",
            "Cette position est celle d'un utilisateur, d'un technicien, non d'un savant. (prémisse 2)",
            "L'objectivité scientifique exige de changer de point de vue et de voir les choses telles qu'elles sont, non telles que le système social les laisse voir. (prémisse 3)",
            "Donc une science du droit exige un point de vue externe. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Ce raisonnement, tiré de Ost et Van de Kerchove (*Jalons pour une théorie critique du droit*, 1987), se discute : ce qu'on appelle « voir les choses telles qu'elles sont » suppose lui-même un cadre, et un observateur externe radical manquerait ce qui fait du droit un ensemble de normes et non de simples régularités.",
        },
        {
          b: "p",
          t: "La distinction doit être bien comprise. Quand on parle de points de vue interne et externe, on ne vise pas deux domaines ontologiques distincts, deux régions du monde (celle du droit et celle du social) qui s'opposeraient face à face : la distinction est **épistémologique**, elle porte sur deux perspectives, deux manières de connaître. Le droit n'est qu'une partie de la totalité sociale, en interaction constante avec elle. Le raisonnement associé : il n'y a pas deux domaines ontologiquement séparés ; il y a deux perspectives ; donc on peut adopter l'une ou l'autre sans nier l'unité du réel.",
        },
        { b: "h", t: "Philosophie du droit : quid sit iuris et critère du juste" },
        {
          b: "p",
          t: "Où situer la philosophie du droit elle-même ? Pour Mathieu Carpentier, le discours des juristes est sous-tendu par une philosophie sous-jacente, mais la philosophie du droit n'est pas du droit. Il s'appuie sur Joseph Raz.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si la philosophie du droit faisait partie de l'activité juridique, elle varierait avec les droits positifs. (prémisse 1)",
            "Elle ne pourrait donc prétendre à l'universalité. (de 1)",
            "Or elle prétend à la correction et à la vérité. (prémisse 2)",
            "Donc elle ne peut être une partie du droit positif : elle requiert un point de vue externe, même modéré, et déterminer « la notion de droit » est une tâche philosophique. (conclusion)",
          ],
        },
        {
          b: "def",
          titre: "quid sit iuris et critère du juste (Kant)",
          t: [
            "Dans l'introduction de la *Doctrine du droit* (1797), Kant distingue deux questions. La première, *quid sit iuris* (« ce qui est de droit »), demande ce que disent ou ont dit les lois en un lieu et à une époque : c'est la question du juriste, qui peut y répondre en consultant le droit en vigueur. La seconde demande le **critère universel** pour distinguer le juste de l'injuste : c'est la question du philosophe, et Kant observe que le juriste sans philosophie risque de ressembler à la tête de la fable de Phèdre, belle mais sans cervelle.",
            "Ne la confonds pas avec l'autre couple kantien *quid facti* / *quid iuris* de la *Critique de la raison pure* (déduction des concepts), qui demande, au sujet de l'usage d'un concept, s'il est un fait ou s'il est légitime. Les sources donnent parfois la formule « quid jus / quid juris » : elle ne répond pas au texte kantien.",
          ],
        },
        {
          b: "p",
          t: "Le texte étudié en tire une **méthode en deux temps** pour l'interdisciplinarité : (1) un point de vue **interne enrichi** pour analyser les textes juridiques et leurs présupposés (ici les manuels de l'EDH) ; (2) un point de vue **externe modéré** pour tirer les implications philosophiques de ce droit sur la théorie des droits humains. Sa conclusion est que cette interdisciplinarité (discours externe modéré explicatif, mais attentif au point de vue interne) illustre la thèse d'Ost et de Van de Kerchove d'un dépassement du positivisme et du jusnaturalisme.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le positivisme reste interne et technicien. (prémisse 1)",
            "Le jusnaturalisme suppose un droit naturel préexistant. (prémisse 2)",
            "L'externe modéré explicatif prend en compte le point de vue interne, sans postuler un droit naturel. (prémisse 3)",
            "Donc il y a une voie moyenne. (conclusion)",
          ],
        },
        {
          b: "rem",
          t: "L'argument établit qu'une voie moyenne est *possible* : il ne montre pas qu'elle soit plus vraie que ses rivales. La prémisse 1 est aussi une caricature de Hart et de Kelsen, qui se veulent externes sur un point (description) tout en reconnaissant le point de vue des participants. L'argument vaut donc comme programme de recherche, non comme réfutation.",
        },
        { b: "h", t: "La science islamique du droit : un regard interne exemplaire" },
        {
          b: "p",
          t: "L'opposition interne-externe éclaire aussi la tradition islamique. Le **fiqh** désigne, selon la définition classique, la connaissance des qualifications légales pratiques (*aḥkām sharʿiyya ʿamaliyya*) acquise à partir de leurs preuves détaillées (*adilla tafṣīliyya*). Les **uṣūl al-fiqh** sont la théorie des sources et des méthodes : ses preuves globales, la manière d'en tirer des qualifications, la condition de celui qui s'y livre (le *mujtahid*). Le texte fondateur est la *Risāla* d'al-Shāfiʿī (mort en 204/820).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les sources admises par l'ensemble des écoles", t: "Le Coran, la Sunna, le consensus (*ijmāʿ*), l'analogie juridique (*qiyās*)." },
            { titre: "Les sources discutées", t: "L'*istiḥsān* (préférence juridique ; surtout hanafite), l'intérêt non attesté (*maṣlaḥa mursala* ; surtout mālikite et ḥanbalite), la présomption de continuité (*istiṣḥāb*), la coutume (*ʿurf*), l'usage de Médine (*ʿamal ahl al-Madīna*, mālikite), la fermeture des voies (*sadd al-dharāʾiʿ*)." },
            { titre: "Le ḥukm", t: "Le *ḥukm* est la qualification que le Législateur attache à l'acte d'un être responsable. Il est **taklīfī** (cinq qualifications : *wājib*, *mandūb*, *mubāḥ*, *makrūh*, *ḥarām*) ou **waḍʿī** (« posé » : cause *sabab*, condition *sharṭ*, empêchement *māniʿ*, validité *ṣiḥḥa*, nullité *buṭlān*, cas strict *ʿazīma* et dispense *rukhṣa*)." },
            { titre: "Une nuance hanafite", t: "Les hanafites distinguent le *fard* (obligation établie par une preuve certaine) du *wājib* (établie par une preuve probable), et deux degrés de réprobation du *makrūh* (*taḥrīmī* proche de l'interdit, *tanzīhī* simple déconseillé)." },
          ],
        },
        {
          b: "p",
          t: "Le Coran sert de fondement à la hiérarchie des preuves : « يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ أَطِيعُوا۟ ٱللَّهَ وَأَطِيعُوا۟ ٱلرَّسُولَ وَأُو۟لِى ٱلْأَمْرِ مِنكُمْ فَإِن تَنَٰزَعْتُمْ فِى شَىْءٍ فَرُدُّوهُ إِلَى ٱللَّهِ وَٱلرَّسُولِ إِن كُنتُمْ تُؤْمِنُونَ بِٱللَّهِ وَٱلْيَوْمِ ٱلْءَاخِرِ ذَٰلِكَ خَيْرٌ وَأَحْسَنُ تَأْوِيلًا » (Coran 4:59). Traduction : « Vous qui croyez, obéissez à Dieu, obéissez au Messager et à ceux qui détiennent l'autorité parmi vous ; si vous vous disputez sur quelque chose, renvoyez-le à Dieu et au Messager, si vous croyez en Dieu et au Jour dernier : c'est préférable, et de meilleure issue. » Les traités d'uṣūl y lisent l'ordre de référer le litige aux sources révélées ; le sens exact de « ceux qui détiennent l'autorité » (*ulū l-amr* : les gouvernants, les savants, ou les deux) est discuté par les exégètes.",
        },
        {
          b: "p",
          t: "Le raisonnement juridique formel du fiqh (qualification d'un cas nouveau par analogie avec un cas régi par un texte : *aṣl*, *farʿ*, *ʿilla*, *ḥukm*) relève du *qiyās* ; sa structure logique est étudiée dans « Induction, analogie, absurde » (logique du manṭiq, *tamthīl*) et dans « Les schémas d'argumentation, un par un » (analogie), et la logique des cinq qualifications dans « Les cinq qualifications » (logique déontique). Ce chapitre ne s'occupe que de la dimension épistémologique : le fiqh est un savoir **interne** par excellence. Le *faqīh* ou le *muftī* raisonne à l'intérieur des règles, en acceptant qu'elles obligent, et l'**ijtihād** (effort de qualification) y est le propre de qui possède les conditions requises, tandis que le *taqlīd* consiste à suivre une qualification sans en connaître la preuve.",
        },
        {
          b: "p",
          t: "À côté de ce regard interne s'est développé un regard **externe**, celui de l'histoire et de la sociologie du droit islamique, parfois radical, parfois modéré. Joseph Schacht (*The Origins of Muhammadan Jurisprudence*, 1950) soutenait que la plupart des traditions juridiques attribuées au Prophète sont une projection rétrospective d'avis juridiques plus tardifs. Cette thèse a été contestée par Muhammad Mustafa al-Aʿẓamī (*On Schacht's Origins of Muhammadan Jurisprudence*, 1985), qui défend l'ancienneté de la transmission, et par Harald Motzki, qui, par l'étude des plus anciens recueils (*The Origins of Islamic Jurisprudence : Meccan Fiqh before the Classical Schools*, édition allemande 1991, anglaise 2002), reconstitue un fiqh plus ancien que ne l'admettait Schacht. Wael Hallaq (*A History of Islamic Legal Theories*, 1997 ; *Sharīʿa : Theory, Practice, Transformations*, 2009) rappelle de son côté que la sharīʿa ne se réduit pas à ce qu'on appelle « droit » dans la tradition occidentale : un système moral et juridique à la fois.",
        },
        {
          b: "rem",
          t: "Le débat montre ce que l'opposition interne-externe apporte à l'apologétique. Le regard externe radical (Schacht) n'est pas une réfutation théologique : il part d'un postulat historique contesté et de sources lues autrement. Le regard interne (science du ḥadīth, critique des chaînes de transmission) peut dialoguer avec le regard externe modéré sur les preuves (comme le fait Motzki), à condition que chacun avoue ses prémisses : c'est exactement l'exercice réflexif de la première section.",
        },
        {
          b: "retenir",
          t: [
            "Interne : celui de l'acteur du droit (Hart : participant qui accepte les règles). Externe : celui de l'observateur. L'externe modéré tient compte du point de vue interne.",
            "La distinction est épistémologique, non ontologique : deux perspectives sur le même monde social.",
            "Kant : *quid sit iuris* (ce que disent les lois) est la question du juriste ; le critère universel du juste est celle du philosophe. À distinguer de *quid facti* / *quid iuris*.",
            "Fiqh : savoir interne ; uṣūl al-fiqh : théorie des sources (Coran, Sunna, ijmāʿ, qiyās, et sources discutées) ; ḥukm taklīfī et waḍʿī ; regards externes (Schacht) et leurs critiques (Aʿẓamī, Motzki).",
          ],
        },
      ],
    },
    {
      id: "interdisciplinarite-manuels",
      titre: "Interdisciplinarité et manuels",
      blocs: [
        {
          b: "p",
          t: "Comment analyser le droit à l'EDH de façon qui reste juridique, à partir de deux constats : l'existence de la Déclaration de 2011 et celle d'une littérature critique qui en dévoile les implications politiques ? La réponse du texte étudié est **l'interdisciplinarité**. Cette section en pose la définition, les enjeux et le terrain d'application : les manuels et les curricula.",
        },
        {
          b: "def",
          titre: "interdisciplinarité, pluridisciplinarité",
          t: [
            "Pour François Ost et Michel Van de Kerchove, l'**interdisciplinarité** est une articulation des savoirs qui entraîne, par approches successives, comme dans un dialogue, des réorganisations partielles des champs théoriques en présence. Ils en tirent la thèse qu'une théorie du droit ne peut rendre compte de façon critique des traits structurels de son objet qu'en s'enrichissant continuellement des sciences humaines, dont les objets se recoupent partiellement (« Possibilité et limites d'une science du droit », *Revue internationale d'études juridiques*, 1978 ; « De la scène au balcon : d'où vient la science du droit ? », 1991).",
            "La **pluridisciplinarité** est au contraire la juxtaposition de points de vue : plusieurs disciplines regardent le même objet côte à côte, sans que leurs champs en soient changés. Le risque d'une démarche qui se dit interdisciplinaire est de n'être que cela, en dissolvant les problématiques de chaque discipline sur un même objet.",
          ],
        },
        {
          b: "p",
          t: "Dans la recherche étudiée, le travail s'opère depuis le champ théorique d'une discipline, le droit, qui développe des problématiques recoupant partiellement celles de l'autre, les sciences de l'éducation. L'enjeu est d'enrichir d'une part le point de vue interne sur le droit à l'EDH, et d'autre part d'en tirer, depuis un point de vue externe modéré, les implications politiques (voir la section précédente).",
        },
        { b: "h", t: "Trois questions d'Ost et de Van de Kerchove" },
        {
          b: "cartes",
          items: [
            { titre: "Le statut de la recherche", t: "À quelle discipline appartient un travail interdisciplinaire, et selon quels critères l'évalue-t-on ? Un travail de droit qui emprunte à l'éducation reste-t-il du droit ?" },
            { titre: "L'articulation interne / externe", t: "Comment combiner le regard du participant et celui de l'observateur sans les confondre ? Voir la section précédente : l'externe modéré." },
            { titre: "La variété des intérêts", t: "L'interdisciplinarité ne sert pas qu'à savoir davantage : elle répond à des intérêts de connaissance différents, au sens de Habermas." },
          ],
        },
        {
          b: "p",
          t: "Habermas (*Connaissance et intérêt*, 1968) distingue trois intérêts qui orientent la connaissance : l'intérêt **technique** (maîtriser la nature : sciences empirico-analytiques), l'intérêt **pratique** (s'entendre, comprendre le sens : sciences historico-herméneutiques), l'intérêt **émancipatoire** (se libérer des dominations : sciences critiques). Le détail est donné dans « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société ». Remarque d'exactitude : le texte étudié n'en retient que deux pour l'interdisciplinarité, le technique et l'émancipatoire, et laisse de côté l'intérêt pratique de compréhension, qui est pourtant l'intérêt de l'herméneutique et du point de vue interne ; il faut le rétablir pour avoir la triade complète. Un des facteurs les plus importants de l'essor de l'interdisciplinarité est sa fonction pratique, ses objectifs utilitaires (Anne-Marie Ho Dinh, *Les frontières de la science du droit*, 2018).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Intérêt technique", t: "Une autre discipline fournit des **outils** pour mieux atteindre l'objet. Ici : les sciences de l'éducation affinent la compréhension de l'évolution du droit à l'EDH, par exemple en éclairant les manuels que l'ONU a élaborés à partir du Programme mondial pour institutionnaliser des curricula." },
            { titre: "Intérêt pratique", t: "Une autre discipline aide à **comprendre le sens** que les acteurs donnent à leurs pratiques (point de vue interne enrichi). Intérêt rétabli par le rédacteur." },
            { titre: "Intérêt émancipatoire", t: "Une autre discipline fournit un **recul critique** : l'interdisciplinarité favorise la critique de la rationalité sociale dominante inscrite dans le droit et la recherche de finalités alternatives. Elle donne, selon Lionel Zevounou, le recul nécessaire sur sa propre discipline (*Usages de l'interdisciplinarité en droit*, 2014)." },
          ],
        },
        {
          b: "rem",
          titre: "Un écho dans l'uṣūl al-fiqh : l'expertise dans la qualification",
          t: "Le fiqh pratique connaît l'équivalent de l'intérêt technique. Les juristes distinguent l'établissement de la qualification d'un cas type (*tanqīḥ al-manāṭ*, dégager le motif pertinent) et la **vérification que ce motif se réalise dans le cas concret** (*taḥqīq al-manāṭ*), qui suppose des connaissances de fait : médicales pour une prescription thérapeutique, comptables pour une transaction, techniques pour un procédé. Le faqīh y consulte les spécialistes. Le Coran dit, à propos des messagers : « وَمَآ أَرْسَلْنَا مِن قَبْلِكَ إِلَّا رِجَالًا نُّوحِىٓ إِلَيْهِمْ فَسْـَٔلُوٓا۟ أَهْلَ ٱلذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ » (Coran 16:43). Traduction : « Nous n'avons envoyé avant toi que des hommes à qui Nous révélions : interrogez les gens du Rappel si vous ne savez pas. » Le verset concerne d'abord les gens du Livre ; les juristes en tirent un principe général (la règle d'uṣūl selon laquelle on retient la généralité de l'énoncé, non la particularité de la circonstance) : qui ne sait pas interroge qui sait. Le principe ne dit pas que le spécialiste décide à la place du juriste, mais qu'il informe la qualification, ce qui est précisément l'interdisciplinarité *technique*.",
        },
        { b: "h", t: "Curriculum et manuels" },
        {
          b: "def",
          titre: "curriculum",
          t: [
            "Le **curriculum** est l'ensemble de tout ce qui est censé être enseigné et appris, selon un ordre déterminé de programmation et de progression, dans le cadre d'un cycle d'études donné (Jean-Claude Forquin, *Sociologie du curriculum*, Presses universitaires de Rennes, 2008). Le mot est souvent traduit par « programme d'enseignement ».",
            "La **sociologie du curriculum** étudie ce qui est choisi pour être enseigné et comment ces savoirs sont organisés. Analyser les manuels de l'EDH montre ainsi en quoi la formalisation de l'enseignement des droits humains constitue un objet pertinent pour étudier la construction d'un savoir, et saisir l'articulation entre curricula proposés et production des savoirs.",
          ],
        },
        {
          b: "p",
          t: "Un manuel scolaire n'est pas un simple vecteur neutre. Il est le produit d'un processus permanent d'élaboration et d'institutionnalisation, où se traduisent des mobilisations de compétences et de ressources, des confrontations d'intérêts, des conflits de valeurs et des enjeux de pouvoir. D'où la tâche de l'analyse : préciser les théories de la connaissance et de l'apprentissage sous-jacentes aux documents internationaux qui promeuvent l'EDH, donc révéler les présupposés théoriques d'enseignement que ce droit induit.",
        },
        {
          b: "def",
          titre: "sciences de l'éducation, philosophie de l'éducation",
          t: "Les **sciences de l'éducation** désignent l'ensemble des disciplines qui étudient l'éducation : histoire et sociologie de l'éducation, didactique des disciplines, psychologie des apprentissages, philosophie de l'éducation. La **philosophie de l'éducation** en est un niveau de discours qui interroge les fondements d'un enseignement : ce qu'on enseigne, comment on connaît, pourquoi on valorise telle fin, et donc ses fondements épistémologiques **et** éthiques. C'est à ce niveau que se place la recherche étudiée.",
        },
        {
          b: "histoire",
          titre: "La philosophie pour enfants",
          t: "Matthew Lipman (1923-2010) conçoit, à partir des années 1970, une pratique de la réflexion philosophique avec des enfants, fondée sur la **communauté de recherche**, discussion collaborative entre pairs ; il la théorise dans *Thinking in Education* (1re éd. 1991, 2e éd. Cambridge University Press, 2003), avec Ann Margaret Sharp. L'UNESCO publie en 2007 *La Philosophie : une école de la liberté*. L'auteure avait pratiqué des ateliers de ce type en milieu scolaire avant de s'intéresser à l'éducation aux droits humains : l'expérience lui a permis de comprendre l'intérêt de l'interdisciplinarité pour une analyse critique approfondie du droit à l'EDH.",
        },
        { b: "h", t: "Droit souple : des manuels sans portée normative peuvent-ils être objet de droit ?" },
        {
          b: "p",
          t: "Objection : les manuels de l'ONU n'ont pas de portée normative réelle ; en quoi relèvent-ils de l'analyse du juriste ? Jacques Chevallier répond que l'assimilation de la juridicité et de la normativité conduit à condamner les « lois d'affichage » et néglige que les textes juridiques remplissent de multiples fonctions, symboliques et politiques.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le droit remplit des fonctions symboliques et politiques. (prémisse 1)",
            "Réduire la normativité au seul dispositif instrumental d'un texte est une conception étroite, que Chevallier qualifie d'« intégriste ». (prémisse 2)",
            "Donc les textes de **droit souple**, dépourvus de force contraignante, relèvent de l'analyse juridique. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "La notion de « droit souple » (instruments non contraignants : déclarations, lignes directrices, recommandations) exprime la volonté des juristes d'élargir leur appréhension du phénomène juridique. L'enjeu est de révéler que le droit à l'EDH est implicitement une source de « normativité », tant sur le contenu des droits humains que sur les théories de l'éducation à mettre en œuvre.",
        },
        { b: "h", t: "World society, naturalisation et philosophie politique" },
        {
          b: "def",
          titre: "world society (John Meyer)",
          t: "La théorie de la **world society** (ou *world polity*), du sociologue John W. Meyer et de l'école néo-institutionnaliste de Stanford, soutient que des modèles culturels occidentaux de rationalisation (l'État, l'école, les droits de l'individu) se diffusent mondialement par les organisations internationales. Enseigner les droits humains, c'est transmettre des connaissances destinées à penser et à organiser les conduites humaines ; l'institutionnalisation de l'EDH peut donc entretenir la diffusion d'une conception particulière du droit et de la rationalité. C'est une **thèse de sociologie**, à discuter, non un fait acquis.",
        },
        {
          b: "p",
          t: "Dans le prolongement de Meyer, des chercheurs (Barrier, Quéré et Vanneuville, 2019) rapportent que l'enseignement du droit apprend à décrire le réel en se détachant des situations particulières et en le mettant en forme dans des catégories abstraites. Il véhiculerait ainsi une idéologie : une représentation en apparence neutre qui gomme la dimension politique et **naturalise** les normes d'une économie capitaliste. La **naturalisation** consiste à présenter comme naturel ce qui est construit. Cette thèse est avancée comme une hypothèse sociologique, non comme un fait établi (voir « Savoir et pouvoir : marchandisation, idéologie, discours » sur l'idéologie et la naturalisation).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une pédagogie suppose une théorie de la connaissance et de l'apprentissage. (prémisse 1)",
            "Cette théorie suppose une anthropologie, c'est-à-dire une conception de la nature humaine. (prémisse 2)",
            "Cette anthropologie n'est pas neutre politiquement. (prémisse 3)",
            "Donc analyser les manuels, c'est dévoiler une philosophie politique. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "L'hypothèse de la recherche est qu'on décèle ainsi un changement de paradigme dans la théorie de la connaissance et de l'apprentissage du droit à l'EDH, qui ouvre la voie à une nouvelle philosophie des droits humains, appuyée sur une ontologie de la nature humaine plus **relationnelle** qu'individualiste. Cette philosophie s'émanciperait du jusnaturalisme. La thèse annoncée au fond de la recherche est que la théorie de la valuation de Dewey est essentielle pour comprendre ce changement de paradigme, face aux critiques d'un usage technicien, instrumental et sans affect de la rationalité moderne.",
        },
        {
          b: "rem",
          titre: "Universalité, pluralisme et tradition islamique",
          t: "La promotion mondiale de l'EDH repose sur le pari d'une visée universelle compatible avec le pluralisme culturel. La question rejoint les débats islamiques sur les droits de l'Homme, par exemple la Déclaration du Caire sur les droits de l'Homme en Islam (1990, Organisation de la conférence islamique), qui fonde ces droits sur la charia, par différence avec la Déclaration universelle de 1948. Que l'enseignement des droits humains diffuse, selon la thèse de Meyer, un modèle occidental ne dit pas encore lequel de ses contenus est vrai ou faux : ce sont les arguments, non l'origine, qui en décident (sophisme génétique, voir plus haut).",
        },
        {
          b: "retenir",
          t: [
            "Interdisciplinarité : dialogue qui réorganise partiellement les champs ; pluridisciplinarité : juxtaposition.",
            "Trois questions : statut, articulation interne/externe, variété des intérêts (technique, pratique, émancipatoire ; le texte oublie le pratique).",
            "Curriculum : ce qui doit être enseigné et appris ; manuel : produit de rapports de pouvoir, non transmission neutre.",
            "Droit souple : un texte sans force contraignante peut être objet d'analyse juridique (Chevallier).",
            "World society et naturalisation : thèses sociologiques à discuter, sans les prendre pour des faits.",
          ],
        },
      ],
    },
    {
      id: "relations-internationales",
      titre: "Relations internationales : objet et fragmentation",
      blocs: [
        {
          b: "p",
          t: "Les deux dernières sections suivent l'article de **Philippe Braillard** dans le numéro 102 (1984) de la *Revue internationale des sciences sociales* (UNESCO), consacré à l'épistémologie des sciences sociales. L'éditorial de ce numéro annonçait des études de disciplines : l'institutionnalisation de la sociologie en France (Burke), les relations internationales (Braillard), la géographie (Santos). Les autres parties de l'article de Braillard (modèles explicatifs, critique idéologique) sont traitées dans « Individualisme et holisme, explication et compréhension, valeurs » et « Savoir et pouvoir : marchandisation, idéologie, discours » ; ici sont traités son objet, ses paradigmes et son interdisciplinarité.",
        },
        {
          b: "histoire",
          titre: "Philippe Braillard",
          t: "Professeur de théorie et de sociologie des relations internationales à l'Institut universitaire de hautes études internationales de Genève. Œuvres : *Théorie des systèmes et relations internationales* (1977), *Théories des relations internationales* (PUF, 1977), *L'Imposture du Club de Rome* (PUF, 1982), *Tiers Monde et relations internationales* (1984).",
        },
        { b: "h", t: "L'essor des sciences sociales et ses dangers" },
        {
          b: "p",
          t: "Braillard part d'un constat : le développement rapide des sciences sociales est l'un des phénomènes marquants du siècle. Les approches se diversifient, les outils et méthodes se multiplient, le champ s'élargit, de nouveaux objets sont conquis ; ces sciences revendiquent un statut authentiquement scientifique et une place académique, et des secteurs sont nés de la volonté de les appliquer à l'action. Mais la **spécialisation** a un prix : la réalité sociale est reflétée de façon parcellaire et **réductionniste**. Certains vont jusqu'à mettre en doute le projet même d'une science sociale rigoureuse, en invoquant deux limites radicales : l'**ethnocentrisme** (voir les autres sociétés à travers les catégories de la sienne) et l'**engagement idéologique** inévitable de tout chercheur. Ces deux arguments sceptiques sont discutés ailleurs (voir « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société »).",
        },
        {
          b: "def",
          titre: "réductionnisme (en sciences sociales)",
          t: "Le **réductionnisme** consiste à expliquer un phénomène complexe par un seul facteur ou une seule dimension (économique, politique, démographique…). On le distingue du réductionnisme ontologique de la philosophie des sciences (voir « Expérimentation, réductionnisme, systèmes et métascience »).",
        },
        {
          b: "p",
          t: "Plutôt que de développer une réflexion générale et abstraite, Braillard choisit une **étude de cas** : un champ particulier, les relations internationales, lieu privilégié de rencontre de plusieurs sciences sociales, dont il se sert pour illustrer des problèmes généraux d'épistémologie.",
        },
        { b: "h", t: "Un champ qui s'ouvre : chronologie et facteurs" },
        {
          b: "p",
          t: "L'étude des relations entre États relevait traditionnellement de la philosophie politique, de l'histoire diplomatique, du droit international et de l'économie politique. Au XXe siècle, la sociologie, la science politique, l'ethnologie, la psychologie, l'anthropologie et la démographie investissent le champ. L'entre-deux-guerres voit naître l'objet « relations internationales » comme objet autonome et un **décentrement** : l'objet n'est plus étudié par un seul groupe de disciplines. Deux séries de facteurs expliquent son importance : les conflits et la capacité de destruction (guerre froide, deux systèmes d'alliance, émergence du Tiers Monde, caractère planétaire du système), mais aussi la croissance des échanges économiques, technologiques et culturels, qui tisse un réseau d'**interdépendances**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Interdépendance", t: "Dépendance mutuelle de sociétés ou d'États par leurs échanges." },
            { titre: "Interdépendance asymétrique", t: "L'un dépend plus de l'autre que l'autre de lui : l'interdépendance devient instrument de pénétration et de domination." },
            { titre: "Acteurs non étatiques ou transnationaux", t: "Entreprises, organisations, sociétés savantes, groupements sportifs ou religieux : des acteurs qui franchissent les frontières sans être des États." },
            { titre: "Politique étrangère et interne", t: "La séparation devient difficile : les affaires intérieures ont des effets extérieurs et inversement." },
          ],
        },
        { b: "h", t: "Une discipline autonome ?" },
        {
          b: "p",
          t: "Cette importance appelle l'interdisciplinarité. Mais certains politologues affirment qu'une **discipline propre et autonome** est née, fondée sur la spécificité du système international : faible degré d'intégration, absence de structures politiques contraignantes. Pour eux, les outils conçus pour les sociétés intégrées seraient inopérants, voire dangereux, appliqués à un système à l'état de nature.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "p"],
          conclusion: "r",
          legende: "$p$ : le système international est peu intégré et sans pouvoir contraignant (état de nature) ; $q$ : les outils conçus pour les sociétés intégrées y sont inopérants ; $r$ : il faut une discipline propre. De $p$ et $p → q$, on tire $q$ ; de $q$ et $q → r$, on tire $r$ (deux modus ponens, ou syllogisme hypothétique suivi d'un modus ponens). Braillard conteste la deuxième prémisse, comme il est vu ci-dessous.",
        },
        {
          b: "def",
          titre: "relations internationales (Braillard)",
          t: [
            "Pour Braillard, les **relations internationales** sont les relations sociales qui traversent les frontières et s'établissent entre sociétés constituées en États-nations. La spécificité tient à la **structure** (des frontières traversées par des flux de communication), non à la nature des acteurs. La notion couvre l'**intergouvernemental** et l'**infragouvernemental** (entreprises, sociétés savantes, groupements sportifs ou religieux). Raymond Aron (*Paix et guerre entre les nations*, 1962) caractérisait le système international comme un milieu d'entités étatiques souveraines, qui peuvent légitimement recourir à la force armée.",
            "La définition est **historiquement conditionnée** : sans États, elle serait caduque et la notion elle-même vide de sens. Si les États disparaissaient, on pourrait voir l'objet comme une phase d'un système mondial, comme le propose Immanuel Wallerstein (*The Modern World-System*, 1974 ; *The Capitalist World-Economy*, 1979). Braillard maintient qu'ignorer l'État comme élément structurant du milieu international serait un autre réductionnisme.",
          ],
        },
        {
          b: "p",
          t: "La frontière entre interne et externe s'estompe en effet : des acteurs non étatiques restreignent le pouvoir des États, et l'organisation croissante réduit l'écart avec les sociétés intégrées. Une comparaison éclaire : le droit international public, discipline classique du champ, a lui-même été contesté comme « droit » parce qu'il manque d'un souverain commun. Austin lui refusait ce nom ; Hart, au chapitre X du *Concept de droit*, le tient pour un droit, mais encore proche d'un ensemble de seules règles primaires, sans législateur ni juridiction obligatoire. Le débat de la section sur le positivisme a ainsi un prolongement direct en relations internationales.",
        },
        {
          b: "p",
          t: "Pour Braillard, l'argument de la discipline autonome échoue de deux façons. D'abord, une discipline se caractérise **non seulement par son objet, mais par la perspective adoptée** pour l'étudier, c'est-à-dire la façon de délimiter son champ d'analyse. Ensuite, les relations internationales sont un espace où cohabitent la science politique, la sociologie, l'économie, le droit, l'histoire, l'anthropologie et la psychologie sociale. Il n'y a donc pas de discipline propre.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une discipline est un objet et une perspective (une façon de délimiter le champ d'analyse). (prémisse 1)",
            "Les relations internationales ont plusieurs dimensions (économique, politique, sociale, culturelle), étudiées par plusieurs perspectives. (prémisse 2)",
            "Aucune dimension ne doit être jugée primordiale, sous peine de réductionnisme. (prémisse 3)",
            "Donc on ne peut revendiquer une discipline nouvelle. (conclusion)",
          ],
        },
        { b: "h", t: "L'objection et la réponse" },
        {
          b: "p",
          t: "**Objection** : le concept et les modèles élaborés pour les sociétés intégrées sont-ils utilisables au système international ? **Réponse** de Braillard, en deux temps : (1) la spécificité n'exclut ni l'organisation ni la coopération, le système international est partiellement organisé ; (2) les sciences sociales de l'intégration ont, depuis la sociologie marxiste, rejeté le modèle d'une société sans conflits, et ont donc intégré la dimension conflictuelle, ce qui les rend aptes à éclairer l'international.",
        },
        {
          b: "def",
          titre: "fragmentation",
          t: "La **fragmentation** est l'éclatement d'un champ en perspectives sans lien : la pluralité des disciplines enrichit mais nuit à la cohérence de l'analyse. Ce phénomène est commun à toutes les sciences sociales, et c'est lui qui fait appeler à l'interdisciplinarité, la coopération entre disciplines sur un même objet (voir les deux dernières sections).",
        },
        {
          b: "retenir",
          t: [
            "Braillard étudie les relations internationales comme cas pour illustrer l'épistémologie des sciences sociales.",
            "Définition : relations sociales qui traversent les frontières entre sociétés constituées en États-nations ; la spécificité tient à la structure, non à la nature des acteurs ; définition historiquement conditionnée.",
            "Argument de la discipline autonome : valide, mais sa deuxième prémisse est contestée ; une discipline = objet + perspective.",
            "Fragmentation : richesse des perspectives contre cohérence ; l'interdisciplinarité est la réponse proposée.",
          ],
        },
      ],
    },
    {
      id: "paradigmes-ri",
      titre: "Paradigmes réaliste, interdépendantiste, marxiste",
      blocs: [
        {
          b: "p",
          t: "La fragmentation tient aussi à l'absence d'accord sur l'essence de l'objet et sur un cadre explicatif général. Braillard décrit pour cela trois paradigmes en rivalité, intitulant sa partie « À la recherche d'un paradigme ».",
        },
        {
          b: "def",
          titre: "paradigme (au sens de Braillard)",
          t: "Le terme vient de Thomas Kuhn (*La Structure des révolutions scientifiques*, 1962 ; traduction française 1972) : ensemble de croyances, de méthodes, d'exemples et de cadre explicatif partagé par une communauté scientifique, qui organise la recherche « normale » (voir « Paradigmes, incommensurabilité et choix des théories »). Braillard l'emploie pour désigner ici un **cadre explicatif général et une conception de l'objet**. L'absence d'un paradigme unique et la rivalité de modèles explicatifs est la situation de toutes les sciences sociales : elles sont multiparadigmatiques.",
        },
        { b: "h", t: "Premier paradigme : le réalisme" },
        {
          b: "p",
          t: "Le **réalisme** a des racines chez Thucydide et chez Hobbes. Hobbes, dans le *Léviathan* (1651), décrit l'état de nature comme guerre de tous contre tous, et note que les souverains, dans leurs relations, sont dans la posture des gladiateurs. Le système international est donc non intégré, anarchique, conflictuel. Raymond Aron en tire le critère de la légitimité du recours à la force armée par les États.",
        },
        {
          b: "cartes",
          items: [
            { titre: "T1. Anarchie", t: "Le système est sans autorité supérieure." },
            { titre: "T2. L'État, acteur central", t: "L'État est l'unité principale ; politique étrangère distincte de la politique intérieure, centrée sur la sécurité." },
            { titre: "T3. Rationalité de l'intérêt national", t: "Les choix de l'État se font selon son intérêt national." },
            { titre: "T4. Équilibre des forces", t: "La dynamique est le rapport de forces ; un ordre minimal est assuré par la diplomatie, le droit international et les organisations." },
          ],
        },
        {
          b: "histoire",
          titre: "Le courant réaliste américain",
          t: "Après 1945, le réalisme américain s'oppose à l'idéalisme wilsonien, légaliste, qui croyait à la sécurité collective par le droit et la Société des Nations. L'échec de la Société des Nations, la Seconde Guerre mondiale et la guerre froide lui ont donné du poids. Auteurs : E. H. Carr (*The Twenty Years' Crisis*, 1939), Hans Morgenthau (*Politics among Nations*, 1948), Raymond Aron (*Paix et guerre entre les nations*, 1962). Le courant est dominant jusqu'aux années 1960 et toujours représenté ; Kenneth Waltz en donnera une version structurelle, le néoréalisme (*Theory of International Politics*, 1979).",
        },
        { b: "h", t: "Deuxième paradigme : l'interdépendance et la coopération" },
        {
          b: "p",
          t: "La modernisation (révolution industrielle, technologie, échanges) a tissé un réseau d'interdépendances et fait apparaître de nouveaux acteurs : supranationaux, transnationaux, subnationaux. L'État perd de l'autonomie, a des tâches nouvelles, des valeurs de **bien-être** apparaissent, la politique étrangère devient indissociable de la politique interne, et l'explication n'est plus purement stratégique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "T1. Multiplicité des acteurs", t: "L'État n'est plus le seul acteur : organisations internationales, firmes, ONG." },
            { titre: "T2. Le conflit au second plan", t: "Le système tend vers l'interdépendance et la communauté d'intérêts plutôt que vers la guerre." },
            { titre: "T3. Coopération et organisations", t: "Les organisations internationales sont la preuve et le moyen d'une évolution profonde." },
            { titre: "T4. Valeurs de bien-être", t: "Les objectifs de prospérité, de santé, de développement prennent le pas sur la sécurité militaire seule." },
          ],
        },
        {
          b: "histoire",
          titre: "Le fonctionnalisme et ses prolongements",
          t: "David Mitrany (*A Working Peace System*, 1943) soutient que la coopération technique et économique par fonctions bâtit un système plus intégré : la paix se construit par des tâches communes (« la forme suit la fonction »). Ce **fonctionnalisme** fournit le cadre idéologique du développement des organisations internationales après 1945. Ernst Haas (*Beyond the Nation-State*, 1964) en tire le néofonctionnalisme, avec l'idée de contagion des intégrations (*spillover*). Le paradigme se prolonge par des travaux sur la résolution des conflits (John Burton), la politique étrangère, les relations Nord-Sud (rapport Brandt, 1980) et, plus tard, l'« interdépendance complexe » de Robert Keohane et Joseph Nye (*Power and Interdependence*, 1977). Le paradigme s'est développé dans les années 1960 à la faveur de la détente. Un **cadre idéologique** sert aussi à légitimer.",
        },
        { b: "h", t: "Troisième paradigme : l'approche marxiste et les théories de l'impérialisme" },
        {
          b: "p",
          t: "Le système international y est vu comme l'expression du capitalisme et de ses contradictions, porteur d'impérialisme. Les auteurs fondateurs analysent l'expansion coloniale de la fin du XIXe siècle : Rudolf Hilferding (*Le Capital financier*, 1910), Rosa Luxemburg (*L'Accumulation du capital*, 1913), Nikolaï Boukharine (*L'Économie mondiale et l'impérialisme*, rédigé en 1915), Lénine (*L'Impérialisme, stade suprême du capitalisme*, écrit en 1916). Après la décolonisation, des courants néomarxistes expliquent le sous-développement par l'impérialisme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "T1. La dynamique du capitalisme", t: "Elle gouverne le système international." },
            { titre: "T2. Le centre exploite la périphérie", t: "Exportation de capitaux vers des taux de profit plus élevés, débouchés, matières premières." },
            { titre: "T3. Le maintien de la dépendance", t: "Par les entreprises multinationales, les organisations internationales, l'aide, l'exportation de capitaux et les élites relais." },
            { titre: "T4. Le pillage du Tiers Monde", t: "Thèse de Pierre Jalée (*Le Pillage du tiers monde*, 1965)." },
          ],
        },
        {
          b: "p",
          t: "Ce paradigme rejette l'explication du sous-développement par les seuls facteurs endogènes (la théorie de la dépendance en est la version latino-américaine, voir « Savoir et pouvoir : marchandisation, idéologie, discours ») et se lie aux revendications pour un **nouvel ordre économique international** (déclaration de l'Assemblée générale de l'ONU, 1974 ; Mohammed Bedjaoui, *Pour un nouvel ordre économique international*, UNESCO, 1979). Wallerstein y ajoute l'analyse du système-monde.",
        },
        {
          b: "rem",
          titre: "Corrections de dates",
          t: "Les notes de la source donnent plusieurs dates à rectifier : *Politics among Nations* de Morgenthau est de 1948 (la source cite 1955) ; *A Working Peace System* de Mitrany est de 1943 (la source cite 1946) ; *Le Pillage du tiers monde* de Jalée est de 1965 (la source cite 1973).",
        },
        { b: "h", t: "Complémentarité des paradigmes, contre l'incommensurabilité" },
        {
          b: "p",
          t: "Braillard soutient que ces paradigmes sont **complémentaires** plutôt qu'irréductiblement opposés, contre la thèse de l'incommensurabilité de Kuhn (voir « Paradigmes, incommensurabilité et choix des théories »).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Chaque paradigme repose sur une dimension réelle des relations internationales et néglige les autres. (prémisse 1)",
            "Chaque paradigme reflète les préoccupations d'une époque : le deuxième, dans les années 1960, privilégie l'interdépendance et les acteurs non étatiques à la faveur de la détente. (prémisse 2)",
            "Donc ils montrent plusieurs faces d'une même réalité faite d'harmonie et de conflit, d'interdépendance et de dépendance, d'équilibre et de changement (formule de Ralf Dahrendorf). (conclusion)",
          ],
        },
        {
          b: "p",
          t: "La limite est donnée à la page suivante : les paradigmes reposent sur des **philosophies de l'histoire** et des options idéologiques peu compatibles. Leur intégration n'est possible qu'en les détachant de leurs cadres philosophiques et idéologiques, ce qui n'est pas un problème technique mais un **choix philosophique et idéologique**. C'est l'argument de Kuhn retourné : la complémentarité est possible à condition de décider ce qu'on retient de chaque cadre, et cette décision n'est pas neutre. Le débat du chapitre « Savoir et pouvoir : marchandisation, idéologie, discours » est ici convoqué : même un paradigme de synthèse porte un choix de valeur.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la pensée islamique",
          t: "La tradition islamique dispose de sa propre pensée des relations entre communautés. La littérature des **siyar** (droit de la guerre et des relations extérieures), dont *al-Siyar al-kabīr* d'al-Shaybānī (mort en 189/805) est une source majeure, répartit le monde en domaines (*dār al-islām*, *dār al-ḥarb*, et, chez al-Shāfiʿī et ses disciples, un *dār al-ʿahd* ou *ṣulḥ*) : ces catégories sont des constructions des juristes, non des termes coraniques, et elles ont été discutées. Le Coran affirme la pluralité des peuples comme un fait voulu : « يَٰٓأَيُّهَا ٱلنَّاسُ إِنَّا خَلَقْنَٰكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَٰكُمْ شُعُوبًا وَقَبَآئِلَ لِتَعَارَفُوٓا۟ إِنَّ أَكْرَمَكُمْ عِندَ ٱللَّهِ أَتْقَىٰكُمْ إِنَّ ٱللَّهَ عَلِيمٌ خَبِيرٌ » (Coran 49:13). Traduction : « Ô gens, Nous vous avons créés d'un mâle et d'une femelle, et Nous avons fait de vous des peuples et des tribus pour que vous vous connaissiez ; le plus noble d'entre vous auprès de Dieu est le plus pieux. Dieu est savant et informé. » Ce verset ne tranche pas entre les paradigmes, mais il situe la connaissance mutuelle (*taʿāruf*) au cœur de la pluralité. Quant à Ibn Khaldūn (mort en 808/1406), son analyse de la solidarité de groupe (*ʿaṣabiyya*) et des cycles des dynasties est souvent rapprochée du réalisme pour sa lecture de la force, mais elle n'en partage ni le cadre étatique moderne ni l'idée d'un système international.",
        },
        {
          b: "retenir",
          t: [
            "Paradigme (Braillard) : cadre explicatif général et conception de l'essence de l'objet ; les sciences sociales sont multiparadigmatiques.",
            "Réalisme : anarchie, État central, intérêt national, équilibre des forces (Hobbes, Aron, Morgenthau).",
            "Interdépendance : acteurs multiples, conflit au second plan, coopération, bien-être (Mitrany, Haas).",
            "Marxisme : le capitalisme gouverne le système ; le centre exploite la périphérie (Hilferding, Luxemburg, Boukharine, Lénine ; Jalée, Wallerstein).",
            "Complémentarité plausible, mais leur intégration est un choix philosophique et idéologique, pas technique.",
          ],
        },
      ],
    },
    {
      id: "interdisciplinarite-effective",
      titre: "Interdisciplinarité effective",
      blocs: [
        {
          b: "p",
          t: "Reste la question pratique : comment faire de l'interdisciplinarité autrement qu'en la proclamant ? Braillard critique d'abord le **discours incantatoire** : un projet global et indifférencié de rapprocher « les sciences sociales » aboutit à une juxtaposition désordonnée de résultats.",
        },
        {
          b: "def",
          titre: "interdisciplinarité par problème",
          t: "La bonne voie, selon Braillard, est de partir des besoins précis d'un **phénomène** ou d'une **structure** (le développement, les firmes multinationales, les organisations internationales, les conflits) pour opérer une fécondation mutuelle des disciplines. L'interdisciplinarité est **locale**, déterminée par un problème, non décrétée par principe.",
        },
        { b: "h", t: "Première forme : l'intégration" },
        {
          b: "def",
          titre: "interdisciplinarité d'intégration",
          t: "La **première forme** d'interdisciplinarité consiste à intégrer, à l'intérieur d'une discipline, des dimensions, des variables et des hypothèses d'autres disciplines : on reste monodisciplinaire, mais enrichi. Exemples croisés : le politologue qui étudie la stratification internationale prend en compte le droit international public comme élément et instrument de domination ; le juriste du droit du développement prend en compte la structure du pouvoir international (voir Mohammed Bedjaoui, *Pour un nouvel ordre économique international*, 1979).",
        },
        {
          b: "p",
          t: "Elle ressemble à ce que les juristes appellent ici le **point de vue interne enrichi** : le droit garde son cadre, mais ajoute des dimensions venues d'ailleurs. Elle correspond à l'intérêt technique de l'interdisciplinarité.",
        },
        { b: "h", t: "Transdisciplinarité et complexité" },
        {
          b: "p",
          t: "La limite de l'intégration est que certains phénomènes doivent être considérés **de façon globale** dès le départ. Alors seule une approche **transdisciplinaire**, qui dépasse les cadres traditionnels, respecte leur multidimensionnalité. Braillard l'associe à un paradigme de la **complexité** (Edgar Morin, *Science avec conscience*, 1982).",
        },
        {
          b: "def",
          titre: "transdisciplinarité, paradigme de la complexité",
          t: [
            "La **transdisciplinarité** est une approche qui dépasse les cadres disciplinaires en élaborant des cadres conceptuels et des modèles nouveaux, par opposition à l'interdisciplinarité, qui coordonne des disciplines données. Jean Piaget en avait donné la typologie lors du séminaire de l'OCDE de 1970 (publiée en 1972) : la **multidisciplinarité** juxtapose des disciplines, l'**interdisciplinarité** les fait échanger, la **transdisciplinarité** place les échanges dans un système total sans frontières stables entre disciplines.",
            "Le **paradigme de la complexité** (Morin) consiste à penser des objets multidimensionnels sans les réduire : ni les séparer en dimensions indépendantes, ni les ramener à un facteur unique.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les modèles disciplinaires, même enrichis par l'intégration, saisissent mal le développement. (prémisse 1)",
            "Le développement est un phénomène global : il n'y a pas un développement économique, social ou politique séparés, mais un phénomène unique multidimensionnel (économique, politique, social, culturel). (prémisse 2)",
            "Donc une approche transdisciplinaire est nécessaire, avec des cadres conceptuels et des modèles nouveaux (McGranahan, 1974, cité par Braillard). (conclusion)",
          ],
        },
        { b: "h", t: "Trois modèles et des critères" },
        {
          b: "cartes",
          items: [
            { titre: "Dialogue (Ost, Van de Kerchove)", t: "Approches successives qui réorganisent partiellement les champs ; la recherche part d'une discipline qui dialogue avec une autre. Écueil : la pluridisciplinarité (juxtaposition)." },
            { titre: "Intégration (Braillard)", t: "Chaque discipline emprunte aux autres des dimensions, des variables, des hypothèses sans changer de cadre. Écueil : manquer les phénomènes globaux." },
            { titre: "Transdisciplinarité (Piaget, Morin)", t: "Un cadre conceptuel nouveau, au-delà des disciplines. Écueil : l'absence de critères d'évaluation clairs pour des pairs de disciplines différentes." },
          ],
        },
        {
          b: "p",
          t: "Quel que soit le modèle, des **critères** se dégagent des deux textes étudiés : partir d'un problème précis plutôt que d'un programme général ; avouer les prémisses de chaque discipline (exercice réflexif) ; préciser lequel des trois intérêts de connaissance est visé ; éviter la fragmentation en explicitant comment les résultats s'articulent ; soumettre le résultat à l'évaluation de pairs en un langage commun. L'exemple de l'EDH réunit ces critères : un problème précis (les manuels de l'ONU), un point de vue interne enrichi par les sciences de l'éducation, un point de vue externe modéré qui en tire les implications philosophiques.",
        },
        {
          b: "rem",
          t: "L'interdisciplinarité ne résout pas par elle-même le problème du choix entre paradigmes ou entre postulats (voir la section précédente et la première) : elle les met en dialogue, elle ne les arbitre pas.",
        },
        {
          b: "retenir",
          t: [
            "Interdisciplinarité efficace : locale, partant d'un problème, non décrétée.",
            "Intégration : emprunter des dimensions à d'autres disciplines dans le cadre d'une discipline donnée.",
            "Transdisciplinarité : un cadre nouveau, au-delà des disciplines ; elle s'impose pour les phénomènes globaux (le développement), avec un paradigme de la complexité (Morin).",
            "Trois modèles (dialogue, intégration, transdisciplinarité), chacun avec son écueil ; des critères communs : problème précis, prémisses avouées, intérêt visé, articulation des résultats, évaluation par les pairs.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["reflexivite"], type: "vraifaux",
      affirmation: "Le texte publié d'une thèse suffit à rendre visible le chemin intellectuel suivi par le chercheur.",
      juste: false,
      pourquoi: "Faux : un texte publié présente un résultat figé, avec un plan et une méthode qui semblent s'imposer. Seule une démarche réflexive explicite les prémisses, les hésitations et les raisons des choix.",
    },
    {
      id: "e2", niveau: 1, notions: ["postulats", "positivisme-jusnaturalisme"], type: "qcm",
      question: "Quelle thèse définit le jusnaturalisme ?",
      options: [
        o("Il existe une norme de justice, tirée de la nature ou de la raison, qui précède et mesure le droit posé", "Oui : c'est la définition du droit naturel.", true),
        o("Le droit se définit par la décision d'une autorité, sans condition morale", "C'est la thèse du positivisme juridique.", false),
        o("La science du droit contribue à faire le droit qu'elle étudie", "C'est la thèse des théories critiques et du constructivisme juridique.", false),
        o("Un droit qui n'est pas effectif n'existe pas", "C'est la thèse de l'effectivité, qui n'est pas propre au jusnaturalisme.", false),
      ],
    },
    {
      id: "e3", niveau: 1, notions: ["positivisme-jusnaturalisme"], type: "vraifaux",
      affirmation: "Pour le positivisme juridique, la science du droit doit se borner à connaître son objet, sans chercher à le modifier.",
      juste: true,
      pourquoi: "Vrai : c'est la position de Troper (anticognitivisme) : puisqu'il n'y a pas de connaissance du devoir-être, la science du droit décrit le droit tel qu'il est. Le constructivisme soutient l'inverse.",
    },
    {
      id: "e4", niveau: 1, notions: ["pragmatisme"], type: "qcm",
      question: "Pour les pragmatistes, la connaissance est :",
      options: [
        o("La découverte d'une réalité totalement indépendante du connaissant", "C'est la conception qu'ils contestent : pas de point de vue neutre sur le réel.", false),
        o("Une co-construction faillible, ancrée dans l'expérience et l'intentionnalité du connaissant", "Oui : c'est la conception retenue par le texte étudié.", true),
        o("Impossible", "Le pragmatisme n'est pas un scepticisme : il admet une connaissance fiable, mais faillible.", false),
        o("Réservée aux sciences de la nature", "Les pragmatistes refusent la barrière entre sciences de la nature et sciences humaines.", false),
      ],
    },
    {
      id: "e5", niveau: 1, notions: ["interne-externe"], type: "qcm",
      question: "Lequel de ces observateurs adopte un point de vue interne sur le droit ?",
      options: [
        o("Un juge qui raisonne à l'intérieur des règles du système pour trancher une affaire", "Oui : le point de vue interne est celui de l'acteur du droit qui utilise ses concepts.", true),
        o("Un sociologue qui décrit comment les règles sont appliquées", "C'est un point de vue externe : il décrit du dehors.", false),
        o("Un historien qui retrace l'origine d'une institution", "C'est un point de vue externe.", false),
        o("Un observateur qui note seulement des régularités de comportement sans accepter les règles", "C'est le point de vue externe au sens de Hart.", false),
      ],
    },
    {
      id: "e6", niveau: 1, notions: ["interdisciplinarite"], type: "vraifaux",
      affirmation: "La pluridisciplinarité juxtapose des points de vue, alors que l'interdisciplinarité réorganise partiellement les champs théoriques en présence.",
      juste: true,
      pourquoi: "Vrai : c'est la distinction d'Ost et Van de Kerchove. Le risque d'une démarche qui se veut interdisciplinaire est de rester une simple juxtaposition.",
    },
    {
      id: "e7", niveau: 1, notions: ["objet-ri"], type: "qcm",
      question: "Pour Braillard, qu'est-ce qui définit les relations internationales ?",
      options: [
        o("Les relations sociales qui traversent les frontières entre sociétés constituées en États-nations", "Oui : la spécificité tient à la structure, non à la nature des acteurs.", true),
        o("La nature des acteurs : seuls les États en font partie", "Non : la notion couvre aussi l'infragouvernemental (entreprises, sociétés savantes, groupements).", false),
        o("Le seul recours à la force armée", "Aron y voit un critère du système ; ce n'est pas la définition de Braillard.", false),
        o("L'existence d'une discipline autonome", "Braillard soutient au contraire qu'il n'y a pas de discipline propre.", false),
      ],
    },
    {
      id: "e8", niveau: 1, notions: ["paradigmes-ri"], type: "vraifaux",
      affirmation: "Les sciences sociales disposent d'un paradigme unique et partagé.",
      juste: false,
      pourquoi: "Faux : elles sont multiparadigmatiques. En relations internationales, trois paradigmes (réaliste, interdépendantiste, marxiste) rivalisent.",
    },
    {
      id: "e9", niveau: 2, notions: ["reflexivite"], type: "qcm",
      question: "Quels sont les deux écueils que l'effort de réflexivité cherche à éviter ?",
      options: [
        o("L'affectivité non maîtrisée et le surplomb illusoire", "Oui : rester dans une précompréhension affective sans objectivation, ou prétendre à un regard sans subjectivité.", true),
        o("Le relativisme et le dogmatisme", "Ce sont deux écueils d'autres débats ; le texte les évoque à propos de l'éducation, pas de la réflexivité.", false),
        o("Le positivisme et le jusnaturalisme", "Ce sont deux théories du droit, non des écueils de la réflexivité.", false),
        o("La pluridisciplinarité et la transdisciplinarité", "Ce sont des formes de recherche, non des écueils de la réflexivité.", false),
      ],
    },
    {
      id: "e10", niveau: 2, notions: ["theories-critiques"], type: "qcm",
      question: "Lequel de ces énoncés n'est PAS un postulat des théories critiques du droit ?",
      options: [
        o("Le droit n'est pas séparable de la science du droit", "C'est le postulat de non-séparation.", false),
        o("Le droit est un instrument à la fois de domination et d'émancipation", "C'est le postulat d'ambivalence.", false),
        o("Il existe un droit naturel préexistant qui fonde le droit posé", "Oui : c'est la thèse du jusnaturalisme, que les théories critiques rejettent.", true),
        o("Il n'y a pas de droit naturel préexistant au droit construit", "C'est un de leurs postulats.", false),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["constructivisme"], type: "qcm",
      question: "Pour Sintez, la connaissance du droit est :",
      options: [
        o("Le résultat d'une construction par le sujet à la fois du droit et de la science du droit", "Oui : la science du droit agit donc sur le droit qu'elle étudie.", true),
        o("La description neutre d'un droit naturel préexistant", "C'est une position jusnaturaliste.", false),
        o("La simple reproduction des textes en vigueur", "C'est plutôt la dogmatique positiviste.", false),
        o("Impossible, faute d'objet", "Le constructivisme ne nie pas l'objet : il en fait un produit de construction.", false),
      ],
    },
    {
      id: "e12", niveau: 2, notions: ["reflexivite", "curriculum"], type: "nombre",
      question: "En quelle année l'Assemblée générale de l'ONU a-t-elle adopté la Déclaration sur l'éducation et la formation aux droits de l'Homme ?",
      reponse: 2011,
      pourquoi: "La déclaration a été adoptée le 19 décembre 2011. Elle présente l'éducation aux droits de l'Homme comme un droit à part entière à visée universelle.",
    },
    {
      id: "e13", niveau: 2, notions: ["curriculum"], type: "qcm",
      question: "Que désigne un curriculum ?",
      options: [
        o("L'ensemble de ce qui est censé être enseigné et appris, dans un ordre de progression, dans un cycle d'études", "Oui : c'est la définition de Forquin, souvent rendue par « programme d'enseignement ».", true),
        o("Le seul manuel utilisé par l'enseignant", "Le manuel est un produit du curriculum, non le curriculum lui-même.", false),
        o("L'évaluation finale d'un cycle", "L'évaluation en fait partie, elle ne le définit pas.", false),
        o("La méthode pédagogique d'un enseignant", "Un curriculum porte sur les contenus et leur organisation, non sur le style d'un enseignant.", false),
      ],
    },
    {
      id: "e14", niveau: 2, notions: ["interets-connaissance"], type: "vraifaux",
      affirmation: "Habermas distingue trois intérêts de connaissance, mais le texte étudié n'en retient que deux pour l'interdisciplinarité : l'intérêt technique et l'intérêt émancipatoire.",
      juste: true,
      pourquoi: "Vrai : la triade complète est technique, pratique (compréhension), émancipatoire. Le texte omet l'intérêt pratique, qu'il faut rétablir.",
    },
    {
      id: "e15", niveau: 2, notions: ["objet-ri"], type: "qcm",
      question: "Pourquoi Braillard refuse-t-il l'idée d'une discipline propre aux relations internationales ?",
      options: [
        o("Parce qu'une discipline se définit par un objet et une perspective, et que cet objet est étudié sous plusieurs perspectives", "Oui : l'objet ne suffit pas à définir une discipline.", true),
        o("Parce que les États n'existent pas", "Au contraire : sa définition suppose les États-nations.", false),
        o("Parce que le système international est parfaitement intégré", "Il est peu intégré ; ce n'est pas l'argument.", false),
        o("Parce que les sciences sociales n'y sont pas applicables", "Il soutient qu'elles le sont, car elles ont intégré le conflit.", false),
      ],
    },
    {
      id: "e16", niveau: 2, notions: ["paradigmes-ri"], type: "qcm",
      question: "Quel paradigme soutient que le centre exploite la périphérie ?",
      options: [
        o("Le paradigme marxiste et néomarxiste", "Oui : exportation de capitaux, débouchés, matières premières ; dépendance maintenue.", true),
        o("Le paradigme réaliste", "Il met l'État, l'intérêt national et l'équilibre des forces au centre.", false),
        o("Le paradigme de l'interdépendance", "Il met en avant les acteurs multiples, la coopération et le bien-être.", false),
        o("Aucun des trois", "L'exploitation du centre sur la périphérie est la thèse T2 du troisième paradigme.", false),
      ],
    },
    {
      id: "e17", niveau: 2, notions: ["interdisciplinarite"], type: "qcm",
      question: "Laquelle de ces questions n'est PAS l'une des trois difficultés de l'interdisciplinarité relevées par Ost et Van de Kerchove ?",
      options: [
        o("Le statut de la recherche", "C'est l'une des trois.", false),
        o("L'articulation d'un point de vue interne et d'un point de vue externe", "C'est l'une des trois.", false),
        o("La variété des intérêts de connaissance, au sens de Habermas", "C'est l'une des trois.", false),
        o("Le choix entre jusnaturalisme et positivisme", "Oui : c'est un débat de théorie du droit, non l'une des trois difficultés de l'interdisciplinarité.", true),
      ],
    },
    {
      id: "e18", niveau: 3, notions: ["reflexivite"], type: "validite",
      premisses: ["p → ¬q", "q"],
      conclusion: "¬p",
      explication: "$p$ : le relativisme intégral est vrai ; $q$ : il y a éducation. C'est le modus tollens de l'argument de Forquin.",
    },
    {
      id: "e19", niveau: 3, notions: ["reflexivite"], type: "formaliser",
      phrase: "Si le relativisme est vrai, alors il n'y a pas d'éducation.",
      dictionnaire: { p: "le relativisme est vrai", q: "il y a éducation" },
      attendue: "p → ¬q",
    },
    {
      id: "e20", niveau: 3, notions: ["effectivite"], type: "qcm",
      question: "Quelle est, pour Kelsen, la relation entre validité et efficacité d'une norme ?",
      options: [
        o("Une norme n'est valide que si l'ordre juridique auquel elle appartient est globalement efficace, mais la validité d'une norme particulière ne dépend pas de ce qu'elle soit effectivement observée", "Oui : l'efficacité est une condition de l'ordre pris dans son ensemble, non de chaque norme.", true),
        o("Toute norme non appliquée est invalide", "Ce serait identifier validité et efficacité norme par norme, ce que Kelsen ne fait pas.", false),
        o("La validité se confond avec l'efficacité", "Il les distingue.", false),
        o("L'efficacité n'a aucun rapport avec la validité", "Il exige une efficacité globale de l'ordre juridique.", false),
      ],
    },
    {
      id: "e21", niveau: 3, notions: ["effectivite"], type: "vraifaux",
      affirmation: "L'argument « un droit non effectif n'est qu'une prétention » identifie l'existence normative d'un droit avec son effectivité, ce que Kelsen ne fait que pour l'ordre juridique pris globalement.",
      juste: true,
      pourquoi: "Vrai : c'est l'objection au premier raisonnement. Un droit proclamé peut être valide sans être encore effectif. L'auteure du texte étudié laisse cette question de côté.",
    },
    {
      id: "e22", niveau: 3, notions: ["pragmatisme"], type: "qcm",
      question: "Que faut-il corriger dans la phrase « Dewey est l'élève de Peirce » ?",
      options: [
        o("Dewey a suivi à Johns Hopkins un cours de logique de Peirce, mais il a été plus marqué par James et par ses maîtres néo-hégéliens", "Oui : la formule est à nuancer, non à rejeter.", true),
        o("Rien : Dewey était l'élève principal de Peirce", "Trop fort : l'influence de Peirce n'a pas été la principale.", false),
        o("Dewey n'a jamais connu Peirce", "Faux : il a suivi un de ses cours.", false),
        o("Dewey est l'inventeur du mot « pragmatisme »", "Le mot est popularisé par James, d'après la maxime de Peirce de 1878.", false),
      ],
    },
    {
      id: "e23", niveau: 3, notions: ["fiqh-usul"], type: "qcm",
      question: "Quelles sont les quatre sources du fiqh admises par l'ensemble des écoles ?",
      options: [
        o("Le Coran, la Sunna, le consensus (ijmāʿ) et l'analogie juridique (qiyās)", "Oui : ce sont les quatre sources communes.", true),
        o("Le Coran, la Sunna, l'istiḥsān et la maṣlaḥa mursala", "Les deux dernières sont des sources discutées, non admises par toutes les écoles.", false),
        o("Le Coran, le consensus, la coutume et l'usage de Médine", "La coutume et l'usage de Médine sont discutés ; la Sunna manque.", false),
        o("La Sunna, la présomption de continuité, la coutume et le qiyās", "Le Coran, première source, manque ; la présomption et la coutume sont discutées.", false),
      ],
    },
    {
      id: "e24", niveau: 3, notions: ["fiqh-usul"], type: "qcm",
      question: "Lequel de ces termes relève du ḥukm waḍʿī et non des cinq qualifications du ḥukm taklīfī ?",
      options: [
        o("Sabab (la cause)", "Oui : cause, condition, empêchement, validité et nullité sont des qualifications « posées » (waḍʿī).", true),
        o("Wājib (obligatoire)", "C'est une des cinq qualifications taklīfī.", false),
        o("Mandūb (recommandé)", "C'est une des cinq qualifications taklīfī.", false),
        o("Ḥarām (interdit)", "C'est une des cinq qualifications taklīfī.", false),
      ],
    },
    {
      id: "e25", niveau: 3, notions: ["interets-connaissance"], type: "qcm",
      question: "Un juriste utilise les sciences de l'éducation pour mieux comprendre l'évolution du droit à l'EDH et les manuels de l'ONU. De quel intérêt de connaissance relève cet usage ?",
      options: [
        o("L'intérêt technique : l'autre discipline fournit des outils pour mieux atteindre l'objet", "Oui : c'est l'exemple donné par le texte étudié.", true),
        o("L'intérêt émancipatoire exclusivement", "Il s'agit d'outils de compréhension, non d'un recul critique visant la libération.", false),
        o("Aucun intérêt : l'interdisciplinarité est gratuite", "Elle répond toujours à un intérêt de connaissance, au sens de Habermas.", false),
        o("Un intérêt purement esthétique", "Aucun des trois intérêts de Habermas (technique, pratique, émancipatoire) n'est esthétique.", false),
      ],
    },
    {
      id: "e26", niveau: 3, notions: ["curriculum"], type: "vraifaux",
      affirmation: "Un texte de droit souple, sans force contraignante, ne peut pas être objet d'analyse juridique.",
      juste: false,
      pourquoi: "Faux : pour Chevallier, réduire la normativité au dispositif instrumental est une conception étroite ; les textes juridiques ont des fonctions symboliques et politiques, que l'analyse juridique peut étudier.",
    },
    {
      id: "e27", niveau: 4, notions: ["objet-ri"], type: "validite",
      premisses: ["p → q", "q → r", "r"],
      conclusion: "p",
      explication: "$p$ : le système international est peu intégré ; $q$ : les outils des sociétés intégrées y sont inopérants ; $r$ : il faut une discipline propre. De $r$ on ne peut remonter à $p$ : c'est l'affirmation du conséquent. L'argument de la discipline autonome va de $p$ à $r$, non l'inverse.",
    },
    {
      id: "e28", niveau: 4, notions: ["positivisme-jusnaturalisme"], type: "qcm",
      question: "Parmi ces énoncés sur la source du ḥukm, lequel est exact ?",
      options: [
        o("Pour les ashʿarites, avant la révélation la raison n'établit pas de ḥukm : le Législateur est la source de l'obligation", "Oui : c'est un volontarisme divin, que l'on rapproche du positivisme sans l'y identifier.", true),
        o("Les ashʿarites sont des positivistes juridiques au sens de Hart", "Non : pour Hart la source est un fait social, pour les ashʿarites c'est la volonté divine.", false),
        o("Les muʿtazilites nient que la raison connaisse le bien et le mal", "Au contraire : ils soutiennent que la raison les connaît (ḥusn et qubḥ ʿaqliyyān).", false),
        o("Les māturīdites refusent toute connaissance rationnelle du bien et du mal", "Ils admettent largement cette connaissance rationnelle, tout en réservant à la révélation la force obligatoire.", false),
      ],
    },
    {
      id: "e29", niveau: 4, notions: ["interne-externe"], type: "qcm",
      question: "Que distingue Kant avec la formule quid sit iuris dans l'introduction de la Doctrine du droit ?",
      options: [
        o("Ce que les lois d'un lieu et d'une époque prescrivent : question du juriste, distincte du critère universel du juste", "Oui : le critère universel du juste est la question du philosophe.", true),
        o("Si un concept est utilisé légitimement ou seulement en fait", "C'est la question quid facti / quid iuris de la Critique de la raison pure, autre couple.", false),
        o("Ce qui est juste en soi, pour tous les temps", "C'est le critère que Kant oppose à quid sit iuris.", false),
        o("La différence entre droit naturel et droit positif au sens de Dewey", "Ce n'est pas la distinction de Kant, et Dewey la refuse.", false),
      ],
    },
    {
      id: "e30", niveau: 4, notions: ["theories-critiques"], type: "qcm",
      question: "Les théories critiques veulent expliquer le droit sans idéologie tout en visant l'émancipation. Quelle réponse classique à cette tension est exacte ?",
      options: [
        o("Distinguer le rapport aux valeurs, qui guide le choix des objets, et le jugement de valeur mêlé à la preuve", "Oui : Weber admet le premier et exclut le second ; Habermas distingue l'intérêt qui oriente et les procédures qui contrôlent.", true),
        o("Nier qu'il y ait une tension : l'émancipation est un fait établi par la science", "La finalité émancipatrice est un engagement, non un résultat scientifique.", false),
        o("Renoncer à toute explication pour ne faire que de la critique", "Les théories critiques revendiquent un modèle explicatif.", false),
        o("Adopter le positivisme juridique", "Elles s'en séparent sur la neutralité de la science.", false),
      ],
    },
    {
      id: "e31", niveau: 4, notions: ["postulats"], type: "vraifaux",
      affirmation: "Le mot « positivisme » désigne la même thèse chez Comte, chez Kelsen et dans la critique de l'École de Francfort.",
      juste: false,
      pourquoi: "Faux : le positivisme philosophique (Comte, Cercle de Vienne) est une thèse sur la connaissance, le positivisme juridique (Kelsen, Hart) une thèse sur la nature du droit, et le positivisme épistémologique au sens large est la cible des critiques de Francfort. Un auteur peut rejeter l'un et défendre l'autre.",
    },
    {
      id: "e32", niveau: 4, notions: ["paradigmes-ri"], type: "nombre",
      question: "En quelle année paraît la première édition de *Politics among Nations*, de Hans Morgenthau ?",
      reponse: 1948,
      pourquoi: "La première édition date de 1948. Une source donne 1955, date à laquelle il ne faut pas se fier ici.",
    },
    {
      id: "e33", niveau: 4, notions: ["interdisciplinarite-effective"], type: "qcm",
      question: "Quelle est la différence entre l'interdisciplinarité d'intégration et la transdisciplinarité ?",
      options: [
        o("La première emprunte à d'autres disciplines dans un cadre disciplinaire donné ; la seconde construit un cadre nouveau, au-delà des disciplines", "Oui : c'est la distinction de Braillard, qui s'appuie sur la typologie de Piaget.", true),
        o("La première juxtapose des disciplines sans échange ; la seconde les fait dialoguer", "C'est la différence entre pluridisciplinarité et interdisciplinarité.", false),
        o("La première concerne les sciences de la nature, la seconde les sciences humaines", "La distinction ne porte pas sur le type de science.", false),
        o("Il n'y en a pas : ce sont deux noms d'une même démarche", "Les deux démarches diffèrent par la place du cadre conceptuel.", false),
      ],
    },
    {
      id: "e34", niveau: 4, notions: ["constructivisme"], type: "validite",
      premisses: ["p → ¬q", "r → q", "p"],
      conclusion: "¬r",
      explication: "$p$ : l'anticognitivisme est vrai ; $q$ : la science du droit connaît le devoir-être ; $r$ : elle peut légitimement modifier le droit. Modus ponens puis modus tollens. La prémisse $r → q$ est la prémisse cachée que le constructivisme conteste.",
    },
    {
      id: "e35", niveau: 5, notions: ["interdisciplinarite-effective"], type: "qcm",
      question: "Pourquoi Braillard estime-t-il que le développement exige une approche transdisciplinaire plutôt que d'intégration ?",
      options: [
        o("Parce que le développement est un phénomène global et multidimensionnel que des modèles disciplinaires, même enrichis, saisissent mal", "Oui : il n'y a pas un développement économique, social ou politique séparés, mais un phénomène unique.", true),
        o("Parce que les économistes refusent de coopérer", "L'argument porte sur la nature du phénomène, non sur les attitudes.", false),
        o("Parce que les juristes ne s'intéressent pas au développement", "Braillard donne au contraire l'exemple du juriste du droit du développement.", false),
        o("Parce que l'interdisciplinarité d'intégration est toujours impossible", "Elle est possible et utile, mais limitée pour les phénomènes globaux.", false),
      ],
    },
    {
      id: "e36", niveau: 5, notions: ["paradigmes-ri"], type: "qcm",
      question: "Pourquoi, selon Braillard, l'intégration des trois paradigmes n'est-elle pas un simple problème technique ?",
      options: [
        o("Parce qu'ils reposent sur des philosophies de l'histoire et des options idéologiques peu compatibles : il faut les détacher de leurs cadres, ce qui est un choix philosophique et idéologique", "Oui : la complémentarité n'est possible qu'au prix de ce choix.", true),
        o("Parce qu'ils étudient des objets sans rapport entre eux", "Ils étudient le même objet, sous des dimensions différentes.", false),
        o("Parce que Kuhn a démontré que les paradigmes sont toujours incommensurables", "Braillard soutient au contraire leur complémentarité, avec cette limite.", false),
        o("Parce qu'aucun paradigme n'éclaire une dimension réelle", "Chacun repose sur une dimension réelle des relations internationales.", false),
      ],
    },
    {
      id: "e37", niveau: 5, notions: ["constructivisme"], type: "formaliser",
      phrase: "La science du droit ne peut légitimement modifier le droit que si elle connaît le devoir-être.",
      dictionnaire: { q: "la science du droit connaît le devoir-être", r: "la science du droit peut légitimement modifier le droit" },
      attendue: "r → q",
    },
    {
      id: "e38", niveau: 5, notions: ["fiqh-usul", "interne-externe"], type: "qcm",
      question: "Quel énoncé résume exactement le débat sur la thèse de Schacht à propos des traditions juridiques ?",
      options: [
        o("Schacht tient la plupart des traditions juridiques attribuées au Prophète pour une projection rétrospective d'avis plus tardifs ; Aʿẓamī et Motzki contestent cette thèse, le second en reconstituant un fiqh plus ancien par l'étude des plus anciens recueils", "Oui : le débat porte sur la datation et la fiabilité des sources, non sur la foi.", true),
        o("Schacht soutient l'authenticité de toutes les traditions et Motzki la nie", "C'est l'inverse de leurs positions.", false),
        o("Motzki partage la thèse de Schacht et en tire une réfutation théologique de l'islam", "Motzki la conteste, et un regard externe n'est pas une réfutation théologique.", false),
        o("Hallaq a démontré que la sharīʿa n'a jamais existé", "Hallaq soutient que la sharīʿa est un système moral et juridique distinct du « droit » occidental, non qu'elle n'existe pas.", false),
      ],
    },
    {
      id: "e39", niveau: 5, notions: ["pragmatisme"], type: "qcm",
      question: "Le texte étudié écrit que, pour les pragmatistes, connaissances et valeurs « ne peuvent prétendre au réalisme ». Quelle précision d'exactitude faut-il apporter ?",
      options: [
        o("Peirce se disait réaliste : pour lui la vérité est l'opinion sur laquelle s'accorderait, à terme, toute enquête menée jusqu'au bout", "Oui : l'énoncé simplifie ; ce que le pragmatisme conteste, c'est un point de vue exempt de tout point de vue.", true),
        o("Aucune : tous les pragmatistes nient l'existence d'un réel", "Faux : Peirce défend un réalisme, et Dewey parle d'assertabilité garantie.", false),
        o("Le pragmatisme est un réalisme métaphysique intégral", "Il le critique : la « vue de Dieu » est précisément ce que Putnam rejette.", false),
        o("Le pragmatisme est un solipsisme", "Il insiste au contraire sur la co-construction avec les pairs.", false),
      ],
    },
  ],
};
