import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const scientificiteSciencesSociales: Chapitre = {
  id: "scientificite-sciences-sociales",
  titre: "Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société",
  resume:
    "Les sciences sociales sont-elles des sciences ? Le sujet défini par dénotation et le prédicat « scientifique » normatif (Gellner), la science définie par ses conditions sociales (trois degrés de sociologisation, Popper et Kuhn, les trois phases de l'humanité), les six grandes théories de la science et le verdict de Gellner ; l'objectivité des sciences humaines (Cournot, Durkheim, Lévi-Strauss, Piaget, Habermas), les critiques sociologiques de la science, le contrat tacite du chercheur et le créationnisme, la science et la démocratie, les normes et l'éthique de la science (Merton, Weber, Hottois), la sociologie des laboratoires de Latour.",
  notions: [
    { id: "predicat", nom: "Le sujet défini par dénotation, le prédicat « scientifique » normatif et le « platonisme du prédicat »" },
    { id: "etiquette", nom: "La fonction de l'étiquette « scientifique » et la définition de la science par ses conditions sociales" },
    { id: "degres", nom: "Les trois degrés de sociologisation de la science (Durkheim, Popper et Kuhn, Gellner)" },
    { id: "popper-kuhn", nom: "Société ouverte (Popper) et société à paradigme (Kuhn) : thèses et objection de réflexivité" },
    { id: "phases", nom: "Les trois phases de l'humanité et la société agraire lettrée" },
    { id: "traits", nom: "Les cinq traits de la science moderne, ses conséquences sociales et sa définition fonctionnelle" },
    { id: "six-theories", nom: "Les six théories de la science et leurs thèmes communs ; l'absence de consensus philosophique" },
    { id: "verdict", nom: "Les cinq critères méthodologiques, le verdict en deux temps de Gellner et l'argument de la signification" },
    { id: "objectivite", nom: "Loi, raison des choses et objectivité (Cournot)" },
    { id: "sujet-objet", nom: "Le paradoxe du sujet et de l'objet : Piaget, Lévi-Strauss, Habermas" },
    { id: "faits-sociaux", nom: "Les faits sociaux traités comme des choses (Durkheim) et la notion de structure" },
    { id: "difficultes", nom: "Les difficultés d'objet : délimitation, inflation, réduction du psychique, temporalité, conscience et réactivité" },
    { id: "critiques", nom: "Les critiques sociologiques de la science : genèse et validité, limites de Kuhn, faits et consensus" },
    { id: "contrat", nom: "Le contrat tacite du chercheur, matérialisme méthodologique et créationnisme" },
    { id: "democratie", nom: "Science, savoirs et démocratie : Stengers, Bourdieu, Latour, Hottois, technoscience" },
    { id: "normes", nom: "Les normes de la science (Merton) et l'éthique du savant : conviction et responsabilité (Weber, Hottois)" },
  ],
  sections: [
    {
      id: "predicat",
      titre: "Qu'est-ce que les sciences sociales ? Le prédicat « scientifique »",
      blocs: [
        {
          b: "p",
          t: "« Les sciences sociales sont-elles des sciences ? » La question revient à chaque génération et elle est moins simple qu'elle n'en a l'air. Elle peut venir d'un étudiant qui se demande quel crédit accorder à un sociologue, d'un ministre qui répartit des crédits de recherche, d'un philosophe qui cherche le sens du mot « science ». Ce chapitre l'aborde par un texte célèbre d'Ernest Gellner, puis en élargit les angles : l'objectivité (peut-on prendre l'homme pour objet ?), les critiques sociologiques de la science, le « contrat » du chercheur, la science et la démocratie, les normes et l'éthique du savant, la sociologie des laboratoires.",
        },
        {
          b: "p",
          t: "Il ouvre le groupe des chapitres du domaine consacrés aux sciences sociales, et il en annonce trois sans les développer. « Individualisme et holisme, explication et compréhension, valeurs » traite des dimensions méthodologiques de la sociologie (Nowak), des huit arguments de Gellner en faveur d'une spécificité des sciences humaines et de la neutralité à l'égard des valeurs. « Savoir et pouvoir : marchandisation, idéologie, discours » traite de l'économie politique des sciences sociales, de Foucault et de Said. « Institutions de recherche et enseignement des sciences sociales : Inde et anthropologie » traite des lieux où ces sciences se pratiquent. Pour ne rien redire : la démarcation est dans « Réfutabilité, démarcation et critique de la falsification », les paradigmes de Kuhn dans « Paradigmes, incommensurabilité et choix des théories », le constructivisme social de Berger et Luckmann dans « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ».",
        },
        {
          b: "histoire",
          titre: "Ernest Gellner (1925-1995) et son article",
          t: [
            "Né à Paris, élevé à Prague, Ernest Gellner enseigne à la London School of Economics, puis à Cambridge (anthropologie sociale). Il est l'auteur de *Words and Things* (1959, contre la philosophie du langage ordinaire), de *Thought and Change* (1964), de *Saints of the Atlas* (1969), de *Muslim Society* (1981), de *Nations and Nationalism* (1983) et de *Plough, Sword and Book* (1988), où il développe le schéma des trois phases de l'humanité.",
            "L'article dont il est question ici, « Le statut scientifique des sciences sociales », est paru dans le numéro 102 (1984) de la *Revue internationale des sciences sociales* de l'Unesco, consacré à l'épistémologie des sciences sociales (pp. 599-619). C'est lui, avec l'éditorial du numéro et d'autres textes du même volume, qui fournit la matière des sections 1 à 4.",
          ],
        },
        {
          b: "h",
          t: "Une question, deux sous-questions",
        },
        {
          b: "p",
          t: "Avant de répondre, Gellner découpe la question. « Les sciences sociales sont-elles scientifiques ? » contient un **sujet** (qu'est-ce que les sciences sociales ?) et un **prédicat** (en quoi consiste le fait d'être scientifique ?). Les deux termes ne se définissent pas de la même façon, et c'est de cette différence que dépend la suite.",
        },
        {
          b: "def",
          titre: "définition par dénotation",
          t: "On définit un terme par **dénotation** quand on le fixe en nommant ou en énumérant ce qu'il désigne, sans donner de propriété commune. Pour le sujet, c'est suffisant : les « sciences sociales » sont les disciplines que les universités, les associations professionnelles et les individus qui servent de modèles reconnaissent et étiquettent comme telles dans les sociétés contemporaines.",
        },
        {
          b: "p",
          t: "On y soupçonnerait un cercle : la définition en appelle à un consensus, voilé mais réel, de la profession. Gellner répond que non. L'opinion publique peut se tromper à un moment donné sur ce qu'il faut penser des sciences sociales ; elle ne peut pas nous égarer sur ce que nous désignons ici, puisque notre objet est précisément la pratique actuellement reconnue. On peut aussi viser une science sociale « idéale », indépendante des cultures, à supposer qu'elle existe ; mais la question porte d'abord sur les pratiques existantes.",
        },
        {
          b: "rem",
          titre: "Le revers de la dénotation : l'inflation",
          t: "Si l'étiquette suit l'usage, la liste s'allonge. Paul-Antoine Miquel (*Épistémologie des sciences humaines*, Nathan, collection « Repères philosophiques », 1991, un manuel qui pose le problème de l'objectivité à travers des textes de Lévi-Strauss, Freud, Durkheim, Weber et d'autres) note que l'on y range volontiers le droit, l'étude des mythes, la science politique, les sciences de la communication. D'où, selon lui, la nécessité d'une réflexion **critique**, c'est-à-dire qui évalue au lieu de se contenter de décrire : l'usage ne garantit rien. Le cas du droit est traité dans « Épistémologie du droit et interdisciplinarité ».",
        },
        {
          b: "h",
          t: "Le prédicat est normatif : le « platonisme du prédicat »",
        },
        {
          b: "p",
          t: "Pour le prédicat, la dénomination ne suffit plus. Ce que la société qualifie de « scientifique » ne nous intéresse pas en soi : l'usage est partagé et flottant, et nous ne voulons ni un sondage ni savoir quel groupe réussit, à un moment donné, à imposer ses vues. Si « scientifique » ne signifiait que « ce que l'usage appelle ainsi », une enquête commandée à un institut suffirait, et la question n'aurait aucune profondeur. Elle n'en a que si « scientifique » exprime une norme qui fait autorité indépendamment de nos conventions.",
        },
        {
          b: "def",
          titre: "platonisme du prédicat",
          t: "Gellner appelle **platonisme du prédicat** le fait de traiter « scientifique » comme s'il renvoyait à une réalité indépendante de notre choix et douée d'autorité sur nous (essentialiste et prescriptif), alors que le sujet de la phrase est défini par convention. La phrase « les sciences sociales sont scientifiques » est donc un **hybride logique** : sujet nominaliste ou conventionnel, prédicat platonicien.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le sujet (« sciences sociales ») se définit par convention ou par dénotation.",
            "Le prédicat (« scientifique ») est traité comme s'il renvoyait à une norme indépendante de notre choix et ayant autorité sur nous.",
            "Ce « platonisme du prédicat » est fréquent et significatif : il montre que l'enjeu dépasse le vocabulaire.",
            "Si les deux termes étaient conventionnels, la question serait sans profondeur et se réglerait par une enquête.",
          ],
        },
        {
          b: "rem",
          titre: "Pourquoi tenir au mot ?",
          t: "Gellner explique cette rigidité par une expérience commune : nous ne choisissons pas toujours nos concepts, et certains nous commandent. Quand une société a besoin qu'un objet ou une pratique relève du concept T, le concept se charge d'une valeur morale que la volonté ne peut lui ôter. Il en va ainsi de « scientifique » dans la société moderne : nous ne savons pas bien le définir, mais nous savons qu'il compte. C'est ce qu'il appelle le paradoxe de Socrate : on peut se servir d'une notion sans pouvoir la définir.",
        },
        {
          b: "p",
          t: "Gellner remarque que les querelles sur la délimitation de « science » ou de « signification » ont toujours eu la passion de celles qui séparent les élus des damnés : ce qui est en jeu est une sorte de « salut cognitif ». Le théoricien n'invoquait la convention que lorsqu'on l'y acculait. Exemple : le principe de vérification du positivisme logique (une phrase n'a de sens que si elle est vérifiable). Ce principe est-il lui-même un fait empirique, alors on ne l'a pas vérifié ; ou une convention, alors on peut le refuser. Voir, sur ce programme et son échec, la section « Positivisme logique, Cercle de Vienne, Carnap et Quine » du chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ».",
        },
        {
          b: "h",
          t: "À quoi sert l'étiquette « scientifique » ?",
        },
        {
          b: "def",
          titre: "fonction de validation de l'étiquette",
          t: "Dire d'une assertion qu'elle est **scientifique**, c'est lui reconnaître le droit de retenir notre attention, voire d'emporter notre adhésion. L'étiquette valide une prétention particulière au nom d'un critère plus général. C'est un moyen de validation parmi d'autres, et il n'a pas toujours existé.",
        },
        {
          b: "p",
          t: "Gellner rappelle que d'autres moyens ont précédé celui-là ou coexisté avec lui. Là où l'institution du sage était établie, il fallait distinguer le vrai savoir de l'imposture (l'image du « service de protection du consommateur » est expliquée dans « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance »). Quand plusieurs prétendants se disaient messie, les critères relevaient de la manifestation visible plus que de l'épistémologie. Quand la révélation fut codifiée dans des Écritures, la question devint celle de l'authenticité du message et du messager, ou du réseau de personnes qui rattache le moment authentique de la communication au présent. On songe, bien que Gellner ne l'écrive pas, à la critique des chaînes de transmission (*isnād*) dans les sciences du hadith : le souci de valider une prétention par un critère général n'est pas propre à la science moderne. Ces questions recoupent la question de la scientificité sans se confondre avec elle.",
        },
        {
          b: "p",
          t: "D'où la méthode : pour comprendre l'autorité qu'a prise la notion de « scientifique », il faut chercher les données sociales qui l'ont fait naître, donc comparer les types de société qui engendrent cette notion et ceux qui ne l'engendrent pas. C'est la **définition de la science par ses conditions sociales**, que développe la section suivante.",
        },
        {
          b: "h",
          t: "Une épistémologie des sciences sociales : ce que le numéro annonce",
        },
        {
          b: "p",
          t: "L'éditorial du numéro compare l'activité scientifique à la pratique d'un sport de haut niveau : le sportif décompose ses gestes pour les améliorer, et le chercheur gagne à s'interroger sur l'orientation et la portée de son travail et sur les moyens théoriques et méthodologiques de le perfectionner. Cette réflexion, ajoute-t-il, ne se sépare pas de la recherche elle-même. Elle importe surtout dans les sciences de l'homme et de la société, car le chercheur y est membre de la société qu'il étudie et son objet (des personnes qui pensent, croient et évaluent) peut réagir à l'étude ; leur rapport n'est donc pas celui de l'astronome et de l'astre. Or les fondements épistémologiques de ces recherches y sont rarement explicités.",
        },
        {
          b: "piege",
          titre: "Charybde et Scylla",
          t: "La réflexion épistémologique éclaire une discipline à condition d'éviter deux écueils. D'un côté l'**épistémologisme** : ne plus faire de recherche et ne plus que discuter ses conditions. De l'autre l'**empirisme étroit** : accumuler des données en croyant qu'elles parlent d'elles-mêmes. La recherche demande les deux regards.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Nowak : méthodes et philosophies", t: "Aucune méthode d'enquête (questionnaire, observation participante, étude de documents) n'est philosophiquement neutre : chacune suppose une idée de ce qu'est la réalité sociale et de la façon de la connaître. Chapitre « Individualisme et holisme, explication et compréhension, valeurs »." },
            { titre: "Ake : une marchandise", t: "Soumises aux lois du marché, les sciences sociales seraient dominées par la valeur d'échange plutôt que par la valeur d'usage. Chapitre « Savoir et pouvoir : marchandisation, idéologie, discours »." },
            { titre: "Les disciplines", t: "L'institutionnalisation de la sociologie en France (Burke), les relations internationales (Braillard), la géographie (Santos) : « Savoir et pouvoir », « Épistémologie du droit et interdisciplinarité » et « Épistémologie de la géographie et du concept d'espace »." },
            { titre: "Le milieu des sciences sociales", t: "Les sciences sociales ne sont pas que des théories : ce sont aussi des institutions (universités, revues, enseignements), dont l'histoire et la sociologie éclairent le statut. Chapitre « Institutions de recherche et enseignement des sciences sociales : Inde et anthropologie »." },
          ],
        },
        {
          b: "retenir",
          t: [
            "La question se décompose : le sujet (« sciences sociales ») se définit par dénotation, à partir de la pratique reconnue ; le prédicat (« scientifique ») est normatif.",
            "« Platonisme du prédicat » : la phrase est un hybride logique, sujet conventionnel et prédicat qui prétend à une autorité indépendante de nos conventions.",
            "Dire qu'une assertion est scientifique, c'est lui reconnaître un droit à notre attention et à notre adhésion ; c'est une validation parmi d'autres, historiquement datée.",
            "Pour comprendre cette autorité, Gellner propose de chercher les conditions sociales qui l'ont engendrée.",
          ],
        },
      ],
    },
    {
      id: "sociologisation",
      titre: "Gellner : sociologisation de la science, Popper et Kuhn",
      blocs: [
        {
          b: "h",
          t: "Deux approches de la définition de la science",
        },
        {
          b: "def",
          titre: "approche philosophique individualiste",
          t: "Dans l'**approche philosophique**, on modélise l'acquisition du savoir à partir d'activités individuelles : un individu forme des idées, fait des expériences, les rapproche de ses généralisations. Poussée à l'extrême, la théorie suppose qu'un Robinson Crusoé doté de ressources, de longévité, d'ingéniosité et d'aptitudes pourrait en principe accomplir toute la science. La coopération (critique, contrôle, corroboration) et son infrastructure mathématique, technique et institutionnelle n'y sont qu'une condition extérieure et contingente.",
        },
        {
          b: "p",
          t: "L'**approche sociologique** soutient au contraire que la société est constitutive de la science. Mais « sociologiser » peut se faire à plusieurs degrés, que Gellner distingue.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Premier degré : la société en tant que telle", t: "La société est une condition préalable indispensable de la pensée, quelle que soit sa forme. Durkheim (*Les formes élémentaires de la vie religieuse*, 1912) : la pensée suppose une contrainte conceptuelle tributaire de la société et du rite collectif ; un individu présocial, avec toutes les aptitudes et tout le temps voulus, ne formerait aucune idée générale." },
            { titre: "Deuxième degré : un certain type de société", t: "On ne dit plus seulement qu'il faut une société, mais une société d'un type déterminé : Popper (une société ouverte, où la critique est possible) et Kuhn (une société dotée d'un paradigme, où un contrôle conceptuel assez serré en impose un)." },
            { titre: "Troisième degré : les traits non cognitifs", t: "Il ne suffit pas de distinguer les sociétés capables et incapables de science : il faut étudier leurs traits sociaux non cognitifs (économie, politique, instruction, religion) et leur effet sur leurs activités cognitives. C'est le programme de Gellner, qui reproche à Popper et à Kuhn de s'être arrêtés au deuxième degré." },
          ],
        },
        {
          b: "rem",
          titre: "Durkheim et Weber : la rationalité, constante ou trait différentiel ?",
          t: "Pour Durkheim, la rationalité est une constante, expliquée par la société en tant que telle (le « contrat social » y prend la forme d'un rite, non d'une convention). Pour Weber, c'est un trait différentiel : plus marqué dans certaines traditions et surtout dans la société moderne d'Occident. Le premier degré est donc durkheimien ; la thèse weberienne ouvre déjà le deuxième, qui distingue des types de société.",
        },
        {
          b: "h",
          t: "Popper : société ouverte et élimination des hypothèses",
        },
        {
          b: "p",
          t: "Gellner lit Popper (*La société ouverte et ses ennemis*, 1945) comme suit. La science naît de la critique ; seule une société qui tolère, voire institutionnalise la critique, même des sages respectés, la permet ; et c'est l'épreuve du jugement public d'une communauté diverse et indocile de chercheurs, non les vertus de chacun, qui élimine à terme les idées fausses, quels que soient le dogmatisme et l'irrationalité de leurs défenseurs individuels. La science dépend d'une **institution**, non de la qualité morale des personnes. Une société fermée, qui n'organise pas cette critique, est incapable de science.",
        },
        {
          b: "p",
          t: "Gellner relève une tension. Popper insiste sur la **continuité** du processus empirique dans toute la vie : de l'amibe à Einstein, on élimine les hypothèses erronées, avec cette différence que l'amibe disparaît avec la sienne. Mais il décrit aussi une **rupture** : les hommes préscientifiques éliminent les hommes qui portent des idées, les scientifiques éliminent les idées plutôt que les hommes (laisser les hypothèses mourir à notre place). Il faut donc un saut entre l'apparition de l'homme et la science née chez les penseurs ioniens, une sorte d'« âge des ténèbres » que Gellner rapproche de la chute dans le christianisme et de l'aliénation dans le marxisme ; les philosophes ioniens jouent le rôle du philosophe de la *République*, seuls capables de briser un cercle vicieux.",
        },
        {
          b: "rem",
          titre: "Monde 3 : essentialisme ou holisme ?",
          t: "Popper distingue le monde 1 (objets physiques), le monde 2 (expériences subjectives) et le monde 3 (contenus de pensée objectifs : théories, problèmes, arguments ; voir « Âme, corps et dualisme » dans la philosophie de l'esprit). Dans une note, Gellner demande si la terminologie platonicienne ou essentialiste vaut mieux que la terminologie holiste : si toutes les cultures partagent un seul monde 3, le vocabulaire essentialiste convient ; si chaque culture peut construire son propre univers, le langage socio-holiste est plus juste. L'individualisme méthodologique de Popper n'empêche d'ailleurs pas de tenir la science pour sociale par essence. L'opposition entre holisme et individualisme est traitée dans « Individualisme et holisme, explication et compréhension, valeurs ».",
        },
        {
          b: "h",
          t: "Kuhn : une société à paradigme",
        },
        {
          b: "p",
          t: "Pour Gellner, Thomas Kuhn (*La structure des révolutions scientifiques*, 1962) soutient que la science exige une société dotée d'un paradigme. Un paradigme est un cadre de pratiques et de concepts partagés ; la communauté scientifique mûre se définit par lui, l'impose la plupart du temps (science normale) et peut s'en défaire en cas de révolution ; les paradigmes successifs sont incommensurables. Les paradigmes ne sont pas logiquement contraignants : c'est la pression sociale qui les rend contraignants. Le détail de ces notions est dans « Paradigmes, incommensurabilité et choix des théories » ; on ne retient ici que le versant sociologique.",
        },
        {
          b: "p",
          t: "Kuhn lui-même avait été frappé, raconte-t-il dans la préface, de la différence entre des chercheurs en sciences naturelles et des chercheurs en sciences sociales, qui ne s'accordaient pas sur les problèmes et les méthodes légitimes. Gellner en tire une conséquence : si la science exige un paradigme, des spécialistes des sciences sociales qui discutent sans cesse leurs notions fondamentales n'ont pas de paradigme, donc pas de science authentique. Il compare avec Hobbes : tout souverain vaut mieux que l'anarchie ; ici, tout paradigme vaudrait mieux que la liberté des sociologues.",
        },
        {
          b: "h",
          t: "L'objection de réflexivité",
        },
        {
          b: "p",
          t: "Gellner critique Kuhn sur trois points : il n'a aucune opinion sur la différence entre paradigmes scientifiques et non scientifiques (la classe des paradigmes reste indifférenciée) ; il ne voit pas que certains paradigmes sont plus incommensurables que d'autres ; surtout, il se heurte à un cercle, dont Popper avait déjà fait l'ironie : à quelle sociologie le philosophe de la science doit-il recourir pour fonder la science ? Or la sociologie est elle-même tributaire de paradigmes.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une théorie de la science fondée sur la sociologie fait dépendre la science de ce que dit la sociologie.",
            "La sociologie dépend elle-même de paradigmes, qui ne sont pas logiquement contraignants.",
            "Donc le fondement de la science dépend d'un savoir lui-même non fondé : l'argument tourne en rond.",
          ],
        },
        {
          b: "p",
          t: "L'objection ne démontre pas que la sociologie de la science soit fausse ; elle montre qu'elle ne peut pas servir de fondement ultime sans se heurter à la question de sa propre légitimité. Elle rejoint un problème classique, celui de l'autoréférence des thèses sur la connaissance (voir « Paradigmes, incommensurabilité et choix des théories », section sur les autoréfutations).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Popper : un quasi-anarchisme", t: "Contrôle social lâche : critique permanente, conjectures audacieuses, falsification ; société ouverte, où l'on peut contester même les sages." },
            { titre: "Kuhn : un autoritarisme", t: "Contrôle social serré : loyauté au paradigme en science normale ; droit à la rébellion seulement dans les conditions mal définies d'une révolution." },
            { titre: "Ce qu'ils ont en commun", t: "Une sociologisation du deuxième degré (un type de société plutôt qu'une société quelconque) ; selon Gellner, la même erreur : s'arrêter là, sans étudier les traits sociaux non cognitifs." },
          ],
        },
        {
          b: "rem",
          titre: "Découverte et justification : un partage qui se brouille",
          t: "La distinction entre le contexte de découverte (comment naît une idée) et celui de justification (comment elle est contrôlée) est exposée dans « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve » (théorie de la connaissance) et discutée à propos de Feyerabend dans « Paradigmes, incommensurabilité et choix des théories ». En philosophie des sciences, elle a été peu à peu abandonnée, ou du moins relativisée, au profit d'une analyse historique, psychologique, voire sociologique des théories : Norwood Russell Hanson (*Patterns of Discovery*, 1958) et Kuhn (1962) montrent que l'observation est chargée de théorie et que les raisons internes d'une théorie comprennent des facteurs psychologiques et sociaux. La charge théorique de l'observation est traitée dans « Faillibilisme et histoire des réfutations ».",
        },
        {
          b: "retenir",
          t: [
            "Gellner oppose l'approche philosophique individualiste (la science à la Robinson Crusoé) à l'approche sociologique, et distingue trois degrés de sociologisation : la société en tant que telle (Durkheim), un type de société (Popper, Kuhn), les traits non cognitifs de ces sociétés (Gellner).",
            "Popper : la science dépend d'une institution de la critique (société ouverte), non des vertus des chercheurs. Kuhn : elle suppose une société à paradigme, avec un contrôle conceptuel serré.",
            "Objection de réflexivité : la philosophie de la science dépendrait d'une sociologie elle-même tributaire de paradigmes.",
          ],
        },
      ],
    },
    {
      id: "trois-phases",
      titre: "Trois phases de l'humanité et science moderne",
      blocs: [
        {
          b: "h",
          t: "Renverser la question",
        },
        {
          b: "p",
          t: "Plutôt que de demander comment la science réussit, Gellner propose de demander quel effet elle produit sur la société, ce qui explique son prestige. Deux questions se complètent : « comment la science fonctionne-t-elle ? » (philosophie de la science) et « que fait-elle à la société ? » (sociologie). Il reconnaît que cette division du travail est schématique.",
        },
        {
          b: "h",
          t: "Des philosophies de l'histoire en trois temps",
        },
        {
          b: "p",
          t: "Pour répondre, Gellner rappelle les philosophies de l'histoire à trois étapes, qu'il juge insatisfaisantes quand elles décrivent les stades par l'organisation sociale.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Comte (1830-1842)", t: "*Cours de philosophie positive* : la loi des trois états de l'esprit humain, théologique (religieux), métaphysique et positif." },
            { titre: "Frazer (1890)", t: "*Le rameau d'or* : la magie, puis la religion, puis la science." },
            { titre: "Polanyi (1944)", t: "*La grande transformation* : réciprocité, redistribution et échange marchand comme formes d'intégration économique." },
          ],
        },
        {
          b: "h",
          t: "Le modèle de Gellner : chasse-cueillette, agriculture, science",
        },
        {
          b: "p",
          t: "Gellner distingue trois phases : la **chasse-cueillette**, la **production alimentaire** (agriculture et pastoralisme) et la **production fondée sur la connaissance scientifique**. La coupure essentielle sépare le monde agraire du monde industriel et scientifique, plus que le capitalisme du socialisme (voir *Plough, Sword and Book*, 1988, dont ce schéma est la matrice).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les stades historiques décrits en termes d'organisation sociale (capitalisme, socialisme) ne satisfont pas : la société consommatrice de science est compatible avec diverses organisations.",
            "La grande ligne de démarcation est la base de production cognitive.",
            "De part et d'autre de cette ligne, toutes les formes sociales existent.",
            "Donc la science est la clé de l'âge moderne : s'interroger sur sa nature, c'est s'interroger sur le style de connaissance qui définit toute une phase de l'histoire.",
          ],
        },
        {
          b: "h",
          t: "La société agraire lettrée : la vérité à conserver",
        },
        {
          b: "p",
          t: "La société agraire lettrée dépend d'une production alimentaire qui limite sa croissance (Gellner la dit « malthusienne », stable), de l'instruction (l'écriture) et d'une centralisation politique. La division du travail y est complexe mais stable. Elle produit une classe de clercs diverse (organisation unique et centralisée, corporation relâchée, caste fermée, ou bureaucratie recrutée par concours, selon les cas). L'écrit sert à l'administration, à la fiscalité, à la communication hiérarchique, aux rites et à la codification doctrinale. Ce qui importe est de **conserver la vérité écrite et de l'appliquer**, non d'en acquérir de nouvelles : la croissance du savoir n'y est pas un idéal plausible, et le système de statut comme le système cognitif sont stables.",
        },
        {
          b: "p",
          t: "Gellner note la dualité entre une « grande tradition » savante et des « petites traditions » populaires (vocabulaire hérité de l'anthropologue Robert Redfield). Le corpus savant a une valeur de légitimation, d'édification et d'archivage, non d'exploration cognitive de la nature ; son contenu pratique est inférieur au savoir-faire de l'artisan. On voit le contraste avec la science moderne, dont l'enjeu est d'acquérir, non de conserver.",
        },
        {
          b: "h",
          t: "Cinq traits de la science moderne",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Un consensus étonnant", t: "La science est consensuelle à un degré remarquable, alors que la philosophie de la science ne l'est pas." },
            { titre: "2. Interculturelle", t: "Ses résultats passent d'une culture à l'autre, sans être liés à un contexte local." },
            { titre: "3. Cumulative", t: "Sa croissance est stupéfiante : chaque génération part de ce qu'a établi la précédente." },
            { titre: "4. Une formation ardue, contre-intuitive", t: "Il faut une longue formation, qui va à l'encontre de l'intuition ordinaire." },
            { titre: "5. Une technologie supérieure", t: "Elle engendre une technologie qualitativement différente de l'artisanat." },
          ],
        },
        {
          b: "p",
          t: "Gellner ajoute que, même si le flair est présent dans les grandes découvertes (il existe une inspiration libre, plus fréquente dans les traditions de recherche entretenues), la masse de la recherche ordinaire et des activités technologiques fonctionne comme les **scolastiques explicites** des sociétés agraires, avec une différence cruciale : « ça marche ». L'efficacité technique de la science ordinaire sépare la scolastique moderne de l'ancienne. Il va jusqu'à dire que les sociétés talmudiques passent rapidement à la science, ce qui est une thèse de sa part, discutée, et non un fait établi. Il souligne qu'il n'y a pas, à son avis, de logique de la découverte, mais qu'il peut y avoir une logique du contrôle.",
        },
        {
          b: "h",
          t: "Les conséquences sociales",
        },
        {
          b: "liste",
          items: [
            "Innovation continue, rôles professionnels changeants, mobilité professionnelle, donc une égalité relative (la mobilité produit l'égalité, non l'inverse).",
            "Communication indépendante du contexte, instruction élémentaire pour tous, culture liée à l'école plutôt qu'au foyer.",
            "Les grandes traditions l'emportent sur les petites ; l'État devient protecteur d'une culture (principe « un État, une culture ») ; naissance des nationalismes irrédentistes. C'est la thèse de *Nations and Nationalism* (1983) : l'industrialisme exige une culture homogène, diffusée par l'école.",
            "Une société d'abondance, avec ses pièges (Gellner cite celui de la progressivité fiscale).",
          ],
        },
        {
          b: "rem",
          titre: "La société agraire, ses bornes et la nôtre",
          t: "Gellner oppose la société agraire stable à la société industrielle, qui vit de croissance. Il tient donc la dichotomie capitalisme/socialisme pour secondaire face au clivage agraire/scientifique : la société consommatrice de science se révèle compatible avec les deux. Cette thèse peut se discuter (les institutions économiques ont aussi des effets cognitifs) ; elle sert ici de cadre à sa définition de la science, qu'on trouve à la fin de la section suivante.",
        },
        {
          b: "retenir",
          t: [
            "Gellner renverse la question : plutôt que « comment la science réussit-elle ? », « que fait-elle à la société ? ».",
            "Trois phases : chasse-cueillette, production alimentaire, production fondée sur la science. La coupure essentielle sépare l'agraire de l'industriel-scientifique, non le capitalisme du socialisme.",
            "La société agraire lettrée conserve la vérité écrite ; la science moderne est consensuelle, interculturelle, cumulative, contre-intuitive, source d'une technologie supérieure.",
            "Les conséquences sociales (mobilité, école, État-nation) découlent de la science, non l'inverse.",
          ],
        },
      ],
    },
    {
      id: "theories-verdict",
      titre: "Les théories de la science et leurs thèmes ; le verdict de Gellner",
      blocs: [
        {
          b: "h",
          t: "Six grandes théories de la science",
        },
        {
          b: "p",
          t: "Les théories philosophiques de la science, telles que Gellner les passe en revue, ne la définissent pas par son effet sur la société (elles tendent à l'ignorer) : elles cherchent le secret qui lui donne sa puissance. Il est impossible de toutes les énumérer, et rien ne permettrait de trancher. Un constat domine : **la science est consensuelle, la philosophie de la science ne l'est pas**. Gellner en rappelle six, parmi les plus influentes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. L'ultra-empirisme", t: "S'en tenir aux faits observables, accumuler les observations, n'aller au-delà que si elles sont fortement orientées, et surtout ne pas empiéter sur le transcendant. Francis Bacon (*Novum Organum*, 1620), Hume (*Enquête sur l'entendement humain*, 1748), puis le behaviorisme (pas de recours aux états mentaux internes inobservables). Gellner souligne la valeur historique de cet interdit : les systèmes de croyance agraires se confirmaient d'eux-mêmes, l'interdit de transgression étant leur meilleur moyen de se perpétuer." },
            { titre: "2. Le diagnostic kantien", t: "Il mêle l'interdit de la transgression et l'éloge de l'audace, dans des limites convenables, à l'intérieur du cadre conceptuel que la structure de l'esprit est censée imposer." },
            { titre: "3. L'autopropulsion collective", t: "Un développement qui se propulse en résolvant ses contradictions internes, dans le respect de la praxis privilégiée (celle de la classe privilégiée) : la meilleure approximation, selon Gellner, de la théorie de la connaissance qu'on associe au marxisme." },
            { titre: "4. Popper", t: "Le maximum d'audace dans l'hypothèse, dans les limites de sa contrôlabilité : conjectures hardies, tests capables de les réfuter. Voir « Réfutabilité, démarcation et critique de la falsification »." },
            { titre: "5. Kuhn", t: "La soumission à un environnement (un paradigme) donné, sauf rares révolutions, impossibles à définir génériquement et à prédire. Les environnements successifs étant incommensurables, la supériorité de l'après-révolution ne se démontre pas rationnellement ; l'idée de progrès est un présupposé et même un problème, car la comparer exigerait un métaparadigme que l'on ne possède pas." },
            { titre: "6. Le pragmatisme (Quine)", t: "Amélioration par touches successives de groupes de propositions, pour les prévisions et manipulations extérieures comme pour la cohérence et l'élégance internes. Quine (« Les deux dogmes de l'empirisme », 1951, repris dans *Du point de vue logique*) : nos énoncés affrontent l'expérience en bloc. La science prolonge l'évolution biologique ; la rupture majeure est le recours aux entités abstraites et l'essor des mathématiques." },
          ],
        },
        {
          b: "p",
          t: "Gellner note que Quine énonce la **continuité** avec l'évolution biologique avec plus de cohérence que Popper, chez qui elle contredit la discontinuité entre pensée ouverte et pensée fermée. Le holisme de la confirmation chez Quine est présenté dans « Réfutabilité, démarcation et critique de la falsification » (section sur Duhem et Quine).",
        },
        {
          b: "p",
          t: "Gellner n'a pas à trancher entre ces théories, mais il en retient les **thèmes communs**, qu'on retrouvera dans la conclusion.",
        },
        {
          b: "liste",
          items: [
            "l'exactitude de l'observation ;",
            "le contrôle ;",
            "la mathématisation ;",
            "des valeurs conceptuelles communes ;",
            "le refus de la transcendance (ou de la « circularité »).",
          ],
        },
        {
          b: "def",
          titre: "science (définition fonctionnelle de Gellner)",
          t: "La **science** désigne le type de connaissance qui a transformé radicalement et qualitativement le rapport de l'homme aux choses : la nature a cessé d'être une donnée pour devenir compréhensible et manipulable. C'est un système cognitif particulier, doté d'un « automatisme interne mystérieux » qui lui assure une croissance soutenue et perpétuelle, bénéfique pour la production, corrosive pour les systèmes de légitimation sociale. Nous ne savons pas comment cette croissance consensuelle s'obtient, mais le nom « science » désigne le processus, quel qu'il soit.",
        },
        {
          b: "p",
          t: "La question « les sciences sociales sont-elles scientifiques ? » n'est donc pas terminologique : elle revient à se demander si notre compréhension et nos manipulations du social peuvent changer de la même façon. Gellner précise que le jugement de valeur attaché au mot n'est pas pour autant sans réserve positif : une longue tradition soutient que l'étude de l'homme ne saurait être scientifique, ou ne le serait que dans un sens radicalement différent.",
        },
        {
          b: "h",
          t: "Réfuter les arguments d'exclusion : l'exemple de la signification",
        },
        {
          b: "p",
          t: "Gellner passe en revue les arguments qui prétendent établir que l'étude de la société ne saurait être scientifique (ou seulement en un autre sens). Il y en a huit, présentés dans « Individualisme et holisme, explication et compréhension, valeurs ». Un seul suffit ici pour montrer la méthode : l'**argument de la signification**, d'inspiration wittgensteinienne (Peter Winch, *The Idea of a Social Science*, 1958).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les actions et les institutions humaines se définissent par ce qu'elles signifient pour les acteurs, non par des traits matériels communs.",
            "(Prémisse cachée) Les lois causales ne peuvent relier que des classes d'événements identifiables indépendamment des significations, c'est-à-dire des catégories naturelles.",
            "Donc il n'existe pas de loi causale générale reliant des actions.",
          ],
        },
        {
          b: "p",
          t: "Reconstruire l'argument, c'est d'abord retrouver sa prémisse cachée (voir « Construire un argument » dans la logique « Argumentation formelle » et « Raisonnements composés » dans la logique « Syllogistique »). Gellner la conteste : le spectateur d'un film sait que ce qui va se passer est déjà déterminé, par le schéma imprimé sur la pellicule, bien que la suite des événements paraisse guidée par leur sens. L'argument de la signification établit seulement qu'on ne peut identifier les événements d'une culture par les significations qu'elle admet ; il n'exclut pas un déterminisme sous-jacent, qui choisirait ses événements selon d'autres caractéristiques. Les arguments d'impossibilité, conclut Gellner, ne sont pas valides.",
        },
        {
          b: "h",
          t: "Deux propositions décisives, cinq critères",
        },
        {
          b: "p",
          t: "Deux constats servent de pivot. Premièrement, les prétendues démonstrations de l'impossibilité de la science dans le champ social ne tiennent pas. Deuxièmement, il n'y a pas d'accord sur le pourquoi et le comment de l'efficacité de la science là où elle opère à l'évidence. On peut alors examiner si les sciences sociales ont les traits qui jouent un rôle de premier plan dans diverses théories de la science.",
        },
        {
          b: "liste",
          items: [
            "(a) des hypothèses bien construites et un contrôle systématique de leur validité ;",
            "(b) une mesure quantitative précise et l'opérationnalisation des concepts ;",
            "(c) une observation attentive, par des méthodes publiquement contrôlables ;",
            "(d) des structures conceptuelles élaborées et rigoureuses ;",
            "(e) des paradigmes admis dans de larges communautés et durables.",
          ],
        },
        {
          b: "p",
          t: "Gellner juge qu'on ne peut sérieusement douter que tous ces traits se retrouvent, souvent combinés, dans diverses branches des sciences sociales. La démographie et la géographie sociale se prêtent à la mesure précise ; l'économie dispose de modèles abstraits élaborés qui servent de paradigmes à de larges communautés ; dans les domaines proches du sens commun, une bonne formation donne une intelligence du sujet inaccessible avant. Il cite la formule mi-ironique, mi-compatissante du philosophe Hilary Putnam : ces spécialistes se donnent bien plus de mal que d'autres. Il ne sait pas lequel des « feux » proposés par la philosophie de la science est le feu sacré, mais il en voit plusieurs qui brillent aussi dans les études sociales.",
        },
        {
          b: "h",
          t: "Le verdict en deux temps",
        },
        {
          b: "cartes",
          items: [
            { titre: "Du point de vue des méthodes : scientifiques", t: "Il existe plusieurs théories du « feu sacré », et l'on ne sait laquelle est vraie ; les sciences sociales satisfont plusieurs de leurs critères ; elles sont donc scientifiques selon elles. Notre vie collective serait bien plus pauvre sans elles." },
            { titre: "Du point de vue de l'impact cognitif : pas encore", t: "Ni consensus global, ni rupture avec la pensée ordinaire, ni cumul rapide. Dans ce sens décisif, qui est celui de l'impact sur l'ordre social, elles ne sont pas scientifiques, si fort qu'elles puissent à juste titre en revendiquer l'étiquette en vertu des critères précédents." },
          ],
        },
        {
          b: "p",
          t: "Gellner énumère les échecs : à côté des descriptions quantitatives, aucune théorie aussi convaincante ni prédiction aussi exacte ; les modèles abstraits élaborés sont mal ancrés dans l'empirique ; les analyses brillantes ne recueillent pas l'assentiment général ; les paradigmes dominants existent, mais dans des cercles étroits, et leur succession n'est pas cumulative (un « bond en avant » est souvent le retour à un modèle plus ancien). Dans les sciences exactes, on se demande comment savoir qu'on progresse sans mesure commune ; en sciences sociales, on n'a même pas ce souci, car on n'est pas sûr d'avoir progressé.",
        },
        {
          b: "histoire",
          titre: "Quand les sciences sociales seront-elles scientifiques ?",
          t: "La conclusion de Gellner est prudente : la question reste ouverte. On saura que les sciences sociales sont devenues scientifiques quand leurs praticiens cesseront de dire qu'ils ont volé le feu sacré et que d'autres essaieront de le leur dérober ; quand la philosophie de la science sera l'explication, après coup, d'un miracle, plutôt qu'une recette. Son critère de maturité est donc : **être imité**.",
        },
        {
          b: "rem",
          titre: "Trois objections au critère d'impact",
          t: [
            "Ce n'est pas Gellner qui les formule, mais elles sont classiques. 1) Le critère d'impact est un critère de **réussite** : une science jeune y échoue par construction, comme la physique avant Galilée. Gellner répond que c'est justement un critère de maturité, et que les méthodes comptent aussi.",
            "2) Le consensus des sciences exactes tient en partie à une formation longue et contraignante (Kuhn insiste sur le rôle de l'apprentissage dans l'adhésion au paradigme) : consensus ne veut pas toujours dire que les faits l'imposent. 3) La définition fonctionnelle (« la science est ce qui produit cette croissance ») court le risque de la circularité : on identifie la science par ses effets, puis on la crédite de ces effets.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Six théories de la science : ultra-empirisme (Bacon, Hume), diagnostic kantien, autopropulsion collective (marxisme), Popper, Kuhn, pragmatisme de Quine. Aucune ne fait l'unanimité ; la science est consensuelle, pas sa philosophie.",
            "Thèmes communs : exactitude de l'observation, contrôle, mathématisation, valeurs conceptuelles communes, refus de la transcendance.",
            "Les arguments d'exclusion (par exemple celui de la signification) ne sont pas valides : une prémisse cachée est contestable.",
            "Verdict : scientifiques selon les méthodes (cinq critères), pas encore selon l'impact cognitif ; critère de maturité : être imité.",
          ],
        },
      ],
    },
    {
      id: "objectivite",
      titre: "Objectivité et sciences humaines : Durkheim, Lévi-Strauss, observateur et objet",
      blocs: [
        {
          b: "h",
          t: "Loi, raison des choses et objectivité",
        },
        {
          b: "p",
          t: "Avant de demander si l'on peut être objectif sur l'homme, il faut dire ce que veut dire « objectif ». Le manuel de Miquel part de Cournot : une science se distingue des autres savoirs par une règle qui n'est pas empirique, saisir la **raison des choses**.",
        },
        {
          b: "def",
          titre: "jugement empirique et jugement scientifique",
          t: [
            "Pour Antoine-Augustin Cournot (1801-1877, *Essai sur les fondements de nos connaissances et sur les caractères de la critique philosophique*, 1851), le **jugement empirique** est lié à ce que les sens éprouvent ; le **jugement scientifique** dégage la raison d'une relation, et non la simple constatation de faits.",
            "L'**objectivité** est alors l'indépendance de la règle à l'égard des circonstances particulières ressenties : une loi vaut universellement, quelle que soit l'expérience à venir, et non en telle circonstance.",
          ],
        },
        {
          b: "ex",
          titre: "Le rocher et le soleil",
          t: "À chaque apparition du soleil, le rocher s'échauffe : on conclut tout naturellement à une cause. Mais cette liaison reste tributaire de ce que nos sens éprouvent ; elle n'est scientifique que si l'on a dégagé la raison de la relation (par exemple le mécanisme du rayonnement et de l'absorption). Elle prend alors valeur de loi et vaut universellement : tout corps dont j'expérimente la chute vérifie la loi de la chute des corps. Retiens la distinction : une **régularité empirique** constate ce qui arrive, une **loi** dit pourquoi et vaut au-delà des cas observés.",
        },
        {
          b: "rem",
          titre: "Ce que Hume contestait",
          t: "Cournot présente la loi comme dégageant la raison d'une relation ; Hume contestait qu'on perçoive jamais autre chose que la succession des phénomènes. Le problème de l'induction est dans « Induction, abduction, confirmation et probabilité » (section sur Hume) ; la causalité naturelle, vue par les occasionnalistes, dans « Causalité naturelle et divine, occasionnalisme » (philosophie de la nature).",
        },
        {
          b: "h",
          t: "Le paradoxe des sciences humaines",
        },
        {
          b: "p",
          t: "La science prétend à l'objectivité, donc à une distance entre celui qui connaît et ce qu'il connaît. Or l'objet des sciences humaines est l'homme, c'est-à-dire celui qui connaît. Miquel en tire un paradoxe.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les sciences humaines prétendent au statut de science, donc à l'objectivité.",
            "Leur objet est l'homme, c'est-à-dire le sujet connaissant lui-même.",
            "L'objectivité scientifique suppose la distance (le détachement) entre sujet et objet.",
            "Peut-on se détacher de soi aussi aisément que de ce qui est hors de nous ?",
            "Donc il faut sortir de la perspective classique et établir si le sujet peut se prendre lui-même comme objet.",
          ],
        },
        {
          b: "p",
          t: "La **question de méthode** est alors : les sciences humaines peuvent-elles atteindre la même objectivité que les sciences de la nature ? Deux thèses s'opposent : le **naturalisme méthodologique** (mêmes méthodes, même objectivité) et l'**herméneutique** (l'étude de l'homme exige une compréhension du sens, non un simple modèle causal). Leur débat (*Erklären* et *Verstehen*) est le sujet de « Individualisme et holisme, explication et compréhension, valeurs ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Piaget : sujet et objet à la fois", t: "Jean Piaget (*Épistémologie des sciences de l'homme*, 1970) : les sciences humaines dépendent de l'homme comme objet et comme sujet qui les élabore ; la distance entre connaissant et connu y est plus difficile à établir. Il distingue le **sujet épistémique** (le pôle de la connaissance universelle) du **sujet égocentrique** (l'individu centré sur son point de vue) ; l'objectivité suppose la décentration du second au profit du premier." },
            { titre: "Habermas : des intérêts de connaissance", t: "Jürgen Habermas (*Connaissance et intérêt*, 1968, traduit en français en 1976) : toute connaissance est guidée par un intérêt. Trois intérêts : **technique** (maîtrise ; sciences empirico-analytiques, donc les sciences de la nature), **pratique** (entente ; sciences historico-herméneutiques), **émancipatoire** (libération ; sciences critiques). Les sciences sociales ne sont donc pas calquées sur celles de la nature, et l'on peut douter d'une distanciation parfaite." },
          ],
        },
        {
          b: "h",
          t: "Durkheim : faire des faits sociaux l'objet de la sociologie",
        },
        {
          b: "p",
          t: "La première réponse, avancée par Émile Durkheim (*Les règles de la méthode sociologique*, 1895), consiste à déplacer l'objet : il n'est pas « l'homme en général », abstraction qui recouvre des actes de natures diverses, mais des actes d'un certain type, les **faits sociaux**. On distingue l'homme comme individu et comme membre d'un groupe.",
        },
        {
          b: "def",
          titre: "fait social",
          t: "Pour Durkheim, un **fait social** est une manière d'agir, de penser ou de sentir, extérieure à l'individu et capable d'exercer sur lui une contrainte (ou, plus généralement, répandue dans une société et douée d'une existence propre, indépendante de ses manifestations individuelles). Tels sont le droit, la langue, les usages, la monnaie.",
        },
        {
          b: "ex",
          titre: "Le suicide (1897)",
          t: "Dans *Le suicide*, Durkheim étudie statistiquement des taux de suicide qui varient selon les groupes (religion, famille, statut) et restent remarquablement stables d'une année à l'autre dans un même groupe. Chaque groupe social a donc, dit-il, un penchant collectif au suicide dont dérivent les penchants individuels : un fait social stable, qu'on ne comprend pas en additionnant les motivations de chacun. La question du statut de ces faits (holisme, individualisme) est traitée dans le chapitre suivant.",
        },
        {
          b: "p",
          t: "D'où la règle célèbre : **traiter les faits sociaux comme des choses**. Le sociologue qui ne s'occupe pas de l'essence de l'homme, mais seulement de faits produits par lui et situés hors de l'individu, peut les traiter avec la rigueur et l'objectivité des phénomènes naturels, dans l'état d'esprit du physicien, du chimiste ou du physiologiste devant une région inexplorée. La sociologie aurait ainsi un objet déterminé, comme la linguistique (la langue).",
        },
        {
          b: "piege",
          titre: "« Chose » ne veut pas dire matière",
          t: "Traiter un fait social comme une chose, ce n'est pas le tenir pour un objet matériel. C'est le considérer comme une donnée qui s'impose à l'observation et dont on ne connaît pas encore la nature, qu'on étudie du dehors au lieu de la supposer connue par introspection.",
        },
        {
          b: "h",
          t: "Quatre difficultés d'objet",
        },
        {
          b: "p",
          t: "Cette première réponse soulève des difficultés, que Miquel range en quatre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Délimiter l'objet de chaque discipline", t: "En prenant la langue pour objet, la linguistique écarte les rapports de domination dans le langage ; Pierre Bourdieu (*Ce que parler veut dire*, 1982) introduit pour cela le « marché linguistique », qui fait intervenir la sociologie. Claude Lévi-Strauss (*Anthropologie structurale*, 1958) montre les implications réciproques de la linguistique, de la sociologie et de l'anthropologie. Comment dissocier ce qui est inextricablement mêlé ?" },
            { titre: "2. Quelles disciplines sont des sciences ?", t: "Peut-on parler de science en psychologie, si l'on analyse des actes psychiques comme des faits et qu'on prétend à l'objectivité ? Cela ne conduit-il pas à réduire le psychique au physiologique ? La théorie de Freud s'y oppose ; Jean-Pierre Changeux (*L'homme neuronal*, 1983) n'en est pas loin. Il faut une argumentation solide qui prenne la difficulté en charge. La question de la réduction est traitée dans la philosophie de l'esprit, « Âme, corps et dualisme » et « Neurosciences cognitives et alternatives au cognitivisme », où se joue, pour la théologie islamique, la question de l'irréductibilité du mental." },
            { titre: "3. L'inflation des « sciences humaines »", t: "Droit, étude des mythes, science politique, communication : voir plus haut (section « Qu'est-ce que les sciences sociales ? Le prédicat « scientifique » ») ; elle appelle une réflexion évaluative." },
            { titre: "4. La temporalité", t: "Tout acte humain est un événement, un fait qui suit un autre. On met aisément en rapport deux faits simultanés ; mais deux événements successifs ? Quand le second apparaît, le premier a disparu : les relier revient à projeter sur le temps une image qui le spatialise (thème de Bergson, qui associe la durée à une création continue d'imprévisible nouveauté). Ensuite, l'étude d'un acte participe elle-même au flux temporel qu'elle décrit : le savant ne peut se détacher entièrement de ce qu'il analyse, et son regard risque d'être faussé. La double temporalité menace l'objectivité." },
          ],
        },
        {
          b: "rem",
          titre: "Les logiques du temps et la difficulté bergsonienne",
          t: "Relier des événements successifs est exactement ce que formalisent les opérateurs temporels de la logique de Prior (voir « Le temps en logique » dans la logique « Logiques temporelles »). Cela ne résout pas à lui seul la difficulté soulevée par Bergson, qui conteste que la durée vécue soit réductible à une suite d'instants ; mais cela montre que le raisonnement sur la succession n'est pas, en lui-même, incohérent.",
        },
        {
          b: "h",
          t: "Le moi comme objet : Lévi-Strauss et Freud",
        },
        {
          b: "p",
          t: "Pour Miquel, les textes de Lévi-Strauss et de Freud ont en commun de remettre en cause la prétention du moi à n'être l'objet d'aucune science, sous prétexte que, sujet connaissant, il serait d'une autre nature que l'objet connaissable. Chez Lévi-Strauss (*Anthropologie structurale II*, 1973), sur le terrain, l'ethnologue, livré à un monde étranger, n'a que son moi (éprouvé, porteur de préjugés et d'une histoire personnelle) pour observer ; il lui faut donc se connaître pour évaluer ses observations d'autres « soi ». D'où le mot de « confessions » : chaque carrière ethnographique tire son principe de confessions, écrites ou inavouées. Il le rapproche de Rousseau (*Les rêveries du promeneur solitaire*, première promenade), qui, détaché des autres, se demande ce qu'il est lui-même. Pour s'accepter dans les autres, but que l'ethnologue assigne à la connaissance de l'homme, il faut d'abord se refuser en soi, c'est-à-dire se détacher de son moi.",
        },
        {
          b: "p",
          t: "Freud (*Leçons d'introduction à la psychanalyse*, 1916-1917) donne à la thèse un cadre historique : la science a infligé deux démentis à l'égoïsme de l'humanité, Copernic (la Terre n'est pas le centre) et Darwin (l'homme descend de l'animal) ; la recherche psychologique en inflige un troisième : le moi n'est pas maître dans sa propre maison, car il ne reçoit que des renseignements fragmentaires sur sa vie psychique. Le moi peut donc devenir objet de connaissance.",
        },
        {
          b: "rem",
          titre: "Une réserve poppérienne",
          t: "Le statut scientifique des thèses de Freud et de Lacan pose la question de la réfutabilité. Miquel ne la soulève pas dans les extraits retenus ; c'est un prolongement naturel, qu'on trouvera dans « Réfutabilité, démarcation et critique de la falsification » (section sur la démarcation et la pseudo-science, à propos de Popper, Freud et Adler).",
        },
        {
          b: "h",
          t: "Le dualisme de l'observateur et de l'objet ; la conscience, ennemie des sciences de l'homme",
        },
        {
          b: "def",
          titre: "dualisme de l'observateur et de l'objet",
          t: "Pour Lévi-Strauss, toute recherche scientifique **postule un dualisme de l'observateur et de son objet**. Dans les sciences de la nature, l'homme est l'observateur et le monde l'objet. Si les sciences sociales et humaines sont véritablement des sciences, elles doivent préserver ce dualisme, qu'elles déplacent seulement pour l'installer au sein de l'homme : la coupure passe alors entre celui qui observe et ceux qui sont observés.",
        },
        {
          b: "piege",
          titre: "Dualisme des positions, non des substances",
          t: "Dans une note, Miquel définit le dualisme comme la thèse que sujet pensant et objet pensé ne sont pas de même nature. C'est une définition étroite. Chez Lévi-Strauss, il s'agit d'une distinction de positions (qui observe, qui est observé), non nécessairement de deux substances ; le dualisme cartésien de l'esprit et du corps est autre chose (voir « Âme, corps et dualisme »).",
        },
        {
          b: "p",
          t: "Mais ce principe ne suffit pas. Lévi-Strauss reconstruit le raisonnement suivant, d'où la formule : « la conscience, ennemie secrète des sciences de l'homme ».",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Pour se modeler sur les sciences exactes, les sciences humaines devraient expérimenter sur des hommes (théoriquement concevable, difficile en pratique, moralement discutable).",
            "(Prémisse cachée) L'expérience suppose que les sujets observés ignorent qu'on expérimente sur eux.",
            "Sinon, la conscience qu'ils en prennent modifierait de manière imprévisible la marche de l'expérience.",
            "Donc la conscience est l'ennemie secrète des sciences de l'homme, sous deux aspects : la conscience spontanée, immanente (intérieure) à l'objet d'observation, et la conscience réfléchie (conscience de la conscience) chez le savant.",
          ],
        },
        {
          b: "ex",
          titre: "La prophétie qui se réalise d'elle-même",
          t: "Le sociologue Robert K. Merton (1948) a étudié le cas où une croyance fausse, en se diffusant, produit les faits qui la rendent vraie : la rumeur selon laquelle une banque est insolvable pousse les clients à retirer leurs dépôts, et la banque le devient. L'objet observé réagit aux discours qui le décrivent, ce qu'une planète ne fait pas : voilà un cas concret de la réactivité de l'objet des sciences sociales.",
        },
        {
          b: "h",
          t: "La notion de structure comme remède",
        },
        {
          b: "p",
          t: "Pour surmonter ces difficultés (objectivité, conscience, temps), certains ont introduit la **structure**, dont l'origine est la distinction opérée par Ferdinand de Saussure (*Cours de linguistique générale*, 1916) entre les points de vue **diachronique** (l'évolution des mots au cours du temps) et **synchronique** (l'état de langue à un moment donné). Dans la perspective synchronique, les signes sont organisés les uns par rapport aux autres, comme les pièces d'un jeu d'échecs, et leur valeur vient du réseau de leurs relations.",
        },
        {
          b: "def",
          titre: "structure",
          t: "Une **structure** est, en première approche, un système de relations ordonné et cohérent, dont on peut dégager objectivement les modalités de fonctionnement. Saussure n'ôte pas à la langue son évolution, mais il fait l'hypothèse qu'elle possède une autre dimension que le temps et qu'on peut l'analyser en dehors de la durée. Chaque parole, chaque comportement est conscient et inscrit dans le temps ; mais c'est là un effet de surface qui ne rend pas compte de la structure.",
        },
        {
          b: "p",
          t: "Miquel rassemble trois jugements sur cette notion : pour Merleau-Ponty, elle fait sortir de la corrélation du sujet et de l'objet propre à la philosophie classique ; pour Althusser, elle consiste dans ses effets ; pour Foucault (*Les mots et les choses*, 1966), l'homme est un « visage de sable » que la mer effacera. Ces jugements, connus ici par leur seul intitulé, ne sont pas développés. La structure répond à la question du sujet en l'écartant du premier plan ; l'objection est qu'une science de l'homme sans sujet ne rend plus compte de ce qui, dans l'action, relève de l'intention (le tournant intentionnaliste est annoncé dans « Individualisme et holisme, explication et compréhension, valeurs »). Les notions d'idéaltype (Weber) et d'empathie, que l'index du manuel signale, y sont aussi traitées.",
        },
        {
          b: "rem",
          titre: "Quatre thèses annoncées pour l'histoire et la sociologie",
          t: "La table des matières du manuel annonce des textes dont on ne connaît ici que l'intitulé : le choix d'un fait historique est nécessairement arbitraire (Seignobos) ; l'événement est singulier (Veyne) ; les modèles ne sont que des navires (Braudel) ; c'est l'être social des hommes qui détermine leur conscience (Marx). Elles relèvent de l'épistémologie de l'histoire et de la sociologie, et on ne les développe pas sans les textes. Elles ont un point commun : chacune met en cause la prétention de l'observateur à un regard sans point de vue, et rejoint les critiques de la section suivante.",
        },
        {
          b: "retenir",
          t: [
            "Cournot : le jugement scientifique dégage la raison d'une relation ; l'objectivité est l'indépendance de la règle à l'égard des circonstances ressenties.",
            "Paradoxe des sciences humaines : l'objectivité suppose la distance, et l'objet est le sujet connaissant lui-même. Piaget (sujet épistémique et sujet égocentrique), Habermas (trois intérêts de connaissance).",
            "Durkheim : l'objet est les faits sociaux, à traiter comme des choses. Quatre difficultés : délimitation, quelles disciplines sont des sciences, inflation, temporalité.",
            "Lévi-Strauss : dualisme de l'observateur et de l'objet, déplacé au sein de l'homme ; la conscience (spontanée et réfléchie) est l'ennemie secrète des sciences de l'homme. La structure (Saussure) est un remède partiel.",
          ],
        },
      ],
    },
    {
      id: "critiques",
      titre: "Critiques sociologiques, relativisme et science",
      blocs: [
        {
          b: "h",
          t: "Trois critiques de la science, d'après Barreau",
        },
        {
          b: "p",
          t: "Jusqu'ici, on a demandé si les sciences sociales sont des sciences. Une autre famille de questions retourne la perspective : et si la science dite exacte était elle-même un fait social, dont la légitimité tient à des pouvoirs, à des intérêts, à un consensus ? Hervé Barreau (« Épistémologie et phénoménologie de la vie », dans *La raison par quatre chemins*, hommage à Claude Troisfontaines, Peeters, 2007) en résume trois.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sociologique : la science dépend de ses commanditaires", t: "La science dure ne vivrait que des commandes d'industriels, de militaires et de firmes pharmaceutiques." },
            { titre: "Psychologique ou consensualiste : la science, c'est le consensus", t: "Elle ne serait que la partie du savoir dont la légitimité a été reconnue et enseignée, et reposerait sur un consensus de porte-parole (le mot rappelle le vocabulaire de Latour)." },
            { titre: "Ethnologique : la science détruit", t: "La science occidentale serait responsable de la disparition des cultures traditionnelles, et le sera de celle de l'environnement." },
          ],
        },
        {
          b: "p",
          t: "Barreau juge que ces critiques « exagèrent, mais n'ont pas tout à fait tort » (Barreau, 2007). On peut formuler, pour chacune, une réponse que la discussion rend plus précise.",
        },
        {
          b: "liste",
          items: [
            "**Sociologique** : la dépendance d'un chercheur à un financement n'invalide pas son résultat. Condamner une thèse à cause de son origine, c'est commettre la **faute de genèse** : on confond la genèse d'une idée (qui la finance, qui la propose) et sa **validité** (si elle est vraie). Cela n'ôte rien à l'importance de savoir qui finance, car les intérêts orientent le choix des questions.",
            "**Psychologique ou consensualiste** : un consensus peut être obtenu parce que les faits l'imposent, non seulement parce que la communauté le décide. L'accord n'est pas un critère indépendant de vérité ; il peut être l'effet de l'évidence.",
            "**Ethnologique** : l'usage d'une science n'est pas la science. Les effets de la technique sur les cultures et l'environnement posent un problème moral et politique réel (voir plus bas), distinct de celui de la validité des théories.",
          ],
        },
        {
          b: "piege",
          titre: "La faute de genèse",
          t: "Écarter une thèse parce qu'on connaît ses origines (« il est payé par l'industrie ») est un sophisme, quand la validité est en cause. Mais la réciproque n'est pas vraie : l'absence de conflit d'intérêts ne prouve rien non plus. Un financement doit alerter, il ne tient pas lieu de réfutation.",
        },
        {
          b: "rem",
          titre: "Positivisme, méfiance et « conspiration d'experts »",
          t: "Barreau soutient encore, de façon polémique, qu'une épistémologie réduite à la psychologie ou à la neurologie fournit des armes aux critiques de la science, et qu'il existe un lien entre le positivisme, la méfiance envers la science et la thèse d'une « conspiration d'experts » achetés par les pouvoirs. C'est une thèse d'auteur, non un fait ; elle est à discuter, d'autant que le positivisme logique (Cercle de Vienne) a plutôt cherché à défendre la science contre l'irrationnel.",
        },
        {
          b: "h",
          t: "La limite politique de l'analyse de Kuhn",
        },
        {
          b: "p",
          t: "On a objecté à l'analyse sociale de Kuhn qu'on ne voit pas de relation claire entre les conditions sociales dans lesquelles travaillent les chercheurs et la qualité de leur science. Voici l'objection, telle qu'elle apparaît dans le cours de Master d'Hervé Regnauld sur l'épistémologie de la géographie.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une société injuste ou idéologisée peut produire d'excellents résultats scientifiques.",
            "Une société conservatrice peut financer la recherche fondamentale.",
            "Il n'y a donc pas de relation claire entre la sociologie des scientifiques et la qualité de la science.",
            "Donc l'analyse sociale seule ne peut expliquer la vérité d'une théorie.",
          ],
        },
        {
          b: "p",
          t: "L'objection s'accompagne d'une autre : un discours politique détestable peut accompagner une excellente science, de sorte qu'un paradigme est plutôt un discours lié à des enjeux de pouvoir, qui s'autorise de la structure de la science pour établir la domination d'un groupe sur un autre, qu'une théorie au sens de Popper. Les cas d'un régime idéologique qui produit des mathématiques ou une physique excellentes (l'Union soviétique), à côté d'un régime qui corrompt une discipline (la génétique sous Lyssenko), montrent que l'idéologie ne détermine pas mécaniquement la qualité.",
        },
        {
          b: "rem",
          titre: "Ce que l'objection atteint, ce qu'elle manque",
          t: "Kuhn ne prétend pas que la vertu politique d'une société fasse la vérité de ses théories ; il décrit le fonctionnement d'une communauté (consensus, formation, pression). L'objection touche donc ceux qui voudraient tout expliquer par le contexte social, non la description de Kuhn elle-même. Pour Regnauld, la voie est le déplacement vers la sociologie des laboratoires (dernière section), qui étudie les conditions matérielles de fabrication des connaissances.",
        },
        {
          b: "h",
          t: "Faits ou consensus ? Un exemple de nomenclature",
        },
        {
          b: "p",
          t: "La question directrice du cours : le discours scientifique est-il vrai parce qu'il repose sur des faits univoques, ou sur des convictions qui emportent l'adhésion ? Plus précisément : la vérité d'une science dépend-elle d'un ensemble historique, économique et social, d'une propriété universelle de l'univers, ou des deux ? Le cours l'illustre par un texte d'une association de scientifiques sur la chronologie du Quaternaire, dont les arguments tantôt invoquent des faits, tantôt des consensus.",
        },
        {
          b: "ex",
          titre: "Quand commence le Quaternaire ?",
          t: "Faire commencer une période géologique au Néogène ou au début du Pléistocène n'est pas, d'abord, une découverte : c'est une décision de nomenclature, c'est-à-dire une convention qu'on peut justifier par des critères (stratigraphiques, climatiques) mais qui ne se lit pas dans les roches. Les limites des périodes sont fixées par des commissions internationales de stratigraphie. Dans ce genre de débat, les deux types d'arguments se mêlent : un fait (« les glaciations se multiplient à telle date ») peut servir à justifier une convention, et le consensus de la profession invoque l'autorité plus que le fait. Distinguer l'un de l'autre est un exercice de lucidité (voir « Les schémas d'argumentation, un par un », schéma de l'autorité, dans la logique « Argumentation formelle »).",
        },
        {
          b: "rem",
          titre: "La critique la plus radicale",
          t: "Pour Paul Feyerabend (*Contre la méthode*, 1975), aucune description de la méthode scientifique n'est assez large pour englober toutes les méthodes utilisées : la seule règle qui survit est « tout est bon ». Sa thèse, son interprétation (constat plutôt que conseil) et ses objections (autoréfutation, relativisme) sont exposées dans « Paradigmes, incommensurabilité et choix des théories » (section sur Feyerabend) et dans « Faillibilisme et histoire des réfutations ». On ne les répète pas.",
        },
        {
          b: "retenir",
          t: [
            "Trois critiques sociologiques : la science dépend de ses commanditaires, repose sur un consensus, détruit des cultures. Réponse commune : ne pas confondre genèse et validité, consensus et accord imposé par les faits, science et usages.",
            "La sociologie de Kuhn n'explique pas à elle seule la vérité d'une théorie (l'objection politique), ce qu'il ne prétendait d'ailleurs pas.",
            "Une nomenclature (début d'une période géologique) est une décision conventionnelle ; faits et consensus s'y mêlent.",
          ],
        },
      ],
    },
    {
      id: "contrat",
      titre: "Contrat tacite, créationnisme et démocratie",
      blocs: [
        {
          b: "h",
          t: "Le contrat tacite du chercheur",
        },
        {
          b: "p",
          t: "Le biologiste Guillaume Lecointre (*Les sciences face aux créationnismes. Ré-expliciter le contrat méthodologique de la recherche en biologie*, Quae, 2012), reprenant des travaux de Pierre Bourdieu, soutient que la profession scientifique a pour but collectif de produire des **connaissances objectives sur le monde réel**. Une connaissance publiée dans une revue à comité de lecture doit être corroborée par au moins une équipe indépendante avant d'entrer dans le corpus. Le principe vaut pour toutes les sciences, histoire, sociologie et psychologie comprises, puisque toutes produisent des discours à portée universelle parce qu'ils sont vérifiables.",
        },
        {
          b: "def",
          titre: "contrat tacite du chercheur",
          t: "Le **contrat tacite** est l'ensemble des engagements, rarement formulés, qui conditionnent la reproductibilité des résultats et la possibilité d'une validation croisée par des équipes indépendantes. Lecointre en distingue quatre termes.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Scepticisme initial** sur les faits : on n'admet pas sans contrôle une assertion.",
            "**Réalisme de principe** : on suppose un monde réel que la recherche vise à connaître.",
            "**Matérialisme méthodologique** : on ne fait appel, dans les hypothèses et les explications, qu'à des entités naturelles accessibles à l'expérience, immédiatement ou à terme.",
            "**Rationalité** (et logique) : cohérence des raisonnements, rapport des conclusions aux prémisses.",
          ],
        },
        {
          b: "def",
          titre: "matérialisme méthodologique et matérialisme métaphysique",
          t: [
            "Le **matérialisme méthodologique** (on dit aussi **naturalisme méthodologique**) est une **règle de méthode** : s'en tenir à des entités naturelles accessibles à l'expérience, sans nier pour autant le surnaturel.",
            "Le **matérialisme métaphysique** est une **thèse sur la réalité** : il n'existe que de la matière. La première n'entraîne pas la seconde.",
          ],
        },
        {
          b: "piege",
          titre: "De la méthode à la métaphysique",
          t: "« La science, qui n'explique que par des causes naturelles, a prouvé que rien d'autre n'existe » est un passage illégitime : une règle de méthode borne ce qu'on peut tester, elle ne dit pas que ce qu'on ne teste pas n'est pas. À l'inverse, reprocher à la science de nier Dieu parce qu'elle n'en parle pas dans ses explications confond aussi la méthode avec la thèse. La distinction est au centre des débats sur science et religion.",
        },
        {
          b: "h",
          t: "Le créationnisme est-il scientifique ?",
        },
        {
          b: "p",
          t: "Pour Lecointre, les créationnistes ne peuvent pas être scientifiques, car ils commettent de fréquentes entorses au contrat tacite, en particulier au principe de parcimonie. Voici l'argument reconstruit.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Depuis le tournant des XVIIe et XVIIIe siècles, les inférences et hypothèses de la science moderne portent sur des entités naturelles appréhendables expérimentalement (c'est, dit-il, la « condition scientifique moderne »).",
            "Les créationnistes enfreignent cette condition et d'autres termes du contrat (parcimonie, scepticisme initial).",
            "Donc le créationnisme n'est pas de la science.",
          ],
        },
        {
          b: "p",
          t: "Le mot « créationnisme » désigne ici des théories qui se présentent comme **scientifiques** : le « créationnisme scientifique » et le « dessein intelligent » (par exemple l'argument de la complexité irréductible de Michael Behe, *Darwin's Black Box*, 1996). Ce sont elles que vise l'argument, en tant que théories concurrentes de la biologie. Il ne vise pas la croyance en la création comme thèse métaphysique ou théologique, qui échappe par nature au contrat de la méthode : une thèse qui ne prétend pas être un résultat de laboratoire ne viole pas les règles du laboratoire.",
        },
        {
          b: "histoire",
          titre: "Tribunaux et démarcation : Arkansas (1982), Dover (2005)",
          t: [
            "Aux États-Unis, la question du statut scientifique du créationnisme a été portée devant les tribunaux. En 1982, dans l'affaire McLean contre Arkansas, le juge William Overton a invalidé une loi imposant l'enseignement de la « science de la création » à côté de l'évolution, en retenant comme caractères de la science : relever de lois naturelles, les invoquer pour expliquer, être testable, avoir des conclusions provisoires, être réfutable. Le philosophe Larry Laudan a critiqué cette argumentation (« Science at the Bar », 1982) : les critères de démarcation invoqués étaient discutables, et le tribunal aurait dû s'en tenir à la faiblesse des preuves du créationnisme plutôt qu'à son prétendu défaut de scientificité.",
            "En 2005, dans l'affaire Kitzmiller contre Dover Area School District, le juge John E. Jones III a conclu que le dessein intelligent n'est pas de la science et que l'enseigner dans les cours de sciences d'une école publique violait la Constitution. Ces décisions illustrent la difficulté pratique de la démarcation, étudiée dans « Réfutabilité, démarcation et critique de la falsification ».",
          ],
        },
        {
          b: "ex",
          titre: "Kansas, 2005 : changer la définition de la science",
          t: "En novembre 2005, le conseil de l'éducation du Kansas adopte un texte qui modifie la définition de la science de ses programmes scolaires. Avant : une activité qui cherche des **explications naturelles** aux phénomènes observés. Après : une méthode systématique d'investigation qui cherche des **explications adéquates** aux phénomènes naturels. La différence est de taille : « naturelle » limite la science au naturalisme méthodologique, « adéquate » ouvre la porte à des explications non naturelles (le dessein intelligent). (La décision a été annulée en 2007 par un conseil nouvellement élu.)",
        },
        {
          b: "ex",
          titre: "Irlande du Nord, 2010 : une pression politique sur des musées",
          t: "En mai 2010, le ministre de la Culture d'Irlande du Nord, Nelson McCausland, écrit aux administrateurs des musées nationaux pour demander que les expositions fassent place à la diversité des points de vue, y compris sur l'origine de l'univers. Un élu de son parti, Mervyn Storey, avait demandé que les vues créationnistes y soient représentées. Des responsables d'autres partis (SDLP, Sinn Féin) ont dénoncé une ingérence politique dans les institutions culturelles. Le cas pose la question de la neutralité d'une institution savante et de la liberté culturelle : qui décide de ce qu'une exposition scientifique doit montrer, les chercheurs ou le pouvoir politique ?",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: [
            "Trois niveaux sont à distinguer : une **méthode** (le matérialisme méthodologique), des **théories scientifiques** (évolution, cosmologie) et des **thèses théologiques**. La doctrine du *ḥudūth* du monde (le monde a commencé d'exister après n'avoir pas été) est défendue en kalām par des arguments philosophiques (voir « Création du monde : ḥudūth et qidam »), non par des tests de laboratoire. Elle ne concurrence donc pas une théorie scientifique sur son terrain et ne viole pas le contrat tacite : à distinguer d'un « créationnisme scientifique » qui prétend remplacer une explication biologique par un énoncé testable. Sur l'évolution des espèces et la place d'Adam, les savants musulmans contemporains sont partagés ; des courants créationnistes existent aussi dans le monde musulman, et l'argument de Lecointre vaut pour eux comme pour les autres.",
            "Les ashʿarites tiennent que les régularités naturelles sont l'**habitude** (*ʿāda*) que Dieu crée (voir « Causalité naturelle et divine, occasionnalisme »). Ce que la science étudie, ce sont ces régularités ; la règle méthodologique est donc compatible avec cette théologie. Le miracle, ce qui rompt l'habitude (*khāriq li-l-ʿāda*), ne se reconnaît d'ailleurs comme tel que sur fond de régularités connues (voir « Témoignage, miracle et preuves de la prophétie en islam »).",
            "Les objections sérieuses ne manquent pas. Le philosophe Alvin Plantinga (« Methodological Naturalism ? », 1997) soutient que s'interdire par principe une explication surnaturelle empêcherait la science de suivre les preuves si Dieu avait agi ; la réponse usuelle est qu'une hypothèse du type « Dieu a fait telle chose » ne prédit rien tant qu'on ne précise pas ce qu'elle exclut, et que la règle se justifie par sa fécondité plus que par un décret. Le débat reste ouvert.",
          ],
        },
        {
          b: "h",
          t: "Laïcité méthodologique et trois sphères",
        },
        {
          b: "p",
          t: "Lecointre ajoute que la validation croisée des résultats est un « espace laïque » au sens français : les options métaphysiques restent au vestiaire du laboratoire et n'interviennent pas dans les comptes rendus d'expériences. Avec Caroline Fourest, il distingue trois sphères : les contraintes du pouvoir public (le sens et le symbolique), l'espace public (les savoirs universels, testables) et la sphère privée (la liberté maximale). Il en tire une thèse politique : la priorité, dans le champ public, du **droit à l'indifférence** (ici métaphysique) sur le droit à la différence.",
        },
        {
          b: "p",
          t: "Pour lui, les connaissances empiriques universellement testables unissent les hommes, et c'est pourquoi elles sont politiquement publiques. Il conclut, d'un point de vue plus politique qu'épistémologique, que la meilleure arme contre le créationnisme est la laïcité française, et qu'il faut expliciter au public le périmètre des méthodes du chercheur et expliquer comment les créationnistes détournent les sciences à d'autres fins que les leurs.",
        },
        {
          b: "rem",
          titre: "Une position d'auteur, non un consensus",
          t: "Cette conclusion est une position politique, que Lecointre reconnaît comme telle. On peut l'objecter qu'un chercheur peut avoir des motivations religieuses sans qu'elles figurent dans son compte rendu (on retrouve la distinction entre genèse et validité) : ce que laisse au vestiaire le contrat tacite, c'est le contenu du rapport, non les convictions de la personne. On peut aussi défendre la distinction entre méthode et métaphysique sans adopter la doctrine française de la laïcité, qui n'est pas la seule manière d'organiser les rapports entre savoirs publics et convictions privées.",
        },
        {
          b: "h",
          t: "Enseigner le contrat, distinguer science et technique",
        },
        {
          b: "p",
          t: "Bruno Latour (*Le métier de chercheur : regard d'un anthropologue*, 1995) fait remarquer que les conditions de la recherche ne sont pas au programme des formations scientifiques. Lecointre demande qu'on explique aux futurs chercheurs leur contrat tacite, dans ses attendus épistémologiques et dans ses composantes sociologique, économique et politique.",
        },
        {
          b: "p",
          t: "Il faut aussi distinguer la **théorie scientifique**, qui peut fournir des critères fiables de vérité, et les **applications techniques**, surtout complexes et touchant un large public, source de risques. Des campagnes de communication tentent d'expliquer la méthode scientifique et le **scepticisme scientifique**, devant le décalage croissant entre le travail des scientifiques et la perception qu'en a la société.",
        },
        {
          b: "h",
          t: "La science dans le débat démocratique",
        },
        {
          b: "cartes",
          items: [
            { titre: "Stengers : la pertinence des savoirs", t: "Isabelle Stengers (*Sciences et pouvoirs*, 1997) : les incidences de la science sur la société posent la question de la pertinence des savoirs scientifiques ; la réponse ne peut venir que d'un débat démocratique." },
            { titre: "Bourdieu : restituer et dissoudre", t: "Pierre Bourdieu (*Les usages sociaux de la science*, 1997) : puisque les savants produisent de la vérité, ils doivent restituer les acquis utiles aux problèmes publics et, plus encore, dissoudre les faux problèmes ou problèmes mal posés. Il rêve de commandos d'intervention philosophique rapide, pour « faire du Wittgenstein » dans la vie quotidienne, et d'une résistance civique à l'imposition de problématiques par la télévision." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Contrat tacite du chercheur (Lecointre, d'après Bourdieu) : scepticisme initial, réalisme de principe, matérialisme méthodologique, rationalité ; corroboration par une équipe indépendante.",
            "Matérialisme méthodologique (règle de méthode) et matérialisme métaphysique (thèse sur le réel) sont distincts ; la première n'entraîne pas la seconde.",
            "L'argument contre le créationnisme vise le créationnisme comme théorie scientifique, non la doctrine de la création comme thèse métaphysique ou théologique (ḥudūth).",
            "La conclusion en faveur de la laïcité française est une position politique d'auteur ; Stengers et Bourdieu replacent les savoirs dans le débat public.",
          ],
        },
      ],
    },
    {
      id: "normes",
      titre: "Éthique et normes de la science (Weber, Merton)",
      blocs: [
        {
          b: "h",
          t: "Merton : la structure normative de la science",
        },
        {
          b: "p",
          t: "Le sociologue américain Robert K. Merton (1910-2003) a décrit en 1942 les normes qui régissent, de fait, le comportement des chercheurs dans leurs institutions : l'article, d'abord intitulé « A Note on Science and Democracy », est repris en 1973 dans *The Sociology of Science* sous le titre « The Normative Structure of Science ». On désigne ces normes par l'acronyme anglais **CUDOS**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Universalisme", t: "Les critères d'évaluation d'un résultat sont intersubjectifs et impersonnels, indépendants de l'identité de l'auteur : d'où l'évaluation par des rapporteurs." },
            { titre: "Communalisme", t: "Les résultats sont un bien collectif : une loi ou une théorie appartient à la communauté scientifique. Merton disait « communisme », au sens de propriété commune ; on préfère aujourd'hui « communalisme » pour éviter le malentendu politique." },
            { titre: "Désintéressement", t: "Le savant fait abstraction de ses intérêts personnels, ce qui exclut en principe mensonge et triche, du fait du caractère public et vérifiable des travaux." },
            { titre: "Scepticisme organisé", t: "On n'admet pas sans critique les résultats : le doute est une institution, pas une humeur. On le rapproche du scepticisme initial du contrat tacite de Lecointre ; Claude Bernard (*Introduction à l'étude de la médecine expérimentale*, 1865) consacre déjà un chapitre au doute dans le raisonnement expérimental." },
          ],
        },
        {
          b: "rem",
          titre: "Des normes, pas des mœurs",
          t: "Merton décrit des **impératifs institutionnels**, non ce que fait chaque chercheur : on peut les observer en pratique sans qu'ils soient toujours respectés. Des études ultérieures, comme celle d'Ian Mitroff sur des scientifiques du programme lunaire Apollo (1974), ont d'ailleurs relevé que les chercheurs observent aussi des **contre-normes** (secret, attachement à ses propres thèses). Le désintéressement n'est pas exigé de chaque personne : ce sont la publicité et la vérifiabilité des travaux qui limitent la triche.",
        },
        {
          b: "h",
          t: "Conviction et responsabilité : de la science classique à la technoscience",
        },
        {
          b: "p",
          t: "Gilbert Hottois (*La science entre valeurs modernes et postmodernité*, 2005) relit Max Weber, qui, dans *Le savant et le politique* (conférence de Munich en 1917, publiée en 1919), distingue deux maximes de l'agir éthique, la conviction et la responsabilité. Elles sont présentées dans « Déontologie et conséquentialisme » (section « Conviction et responsabilité (Weber) »). Hottois les applique à la science.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La **science classique**, théorie qui donne à voir le réel, relève de l'**éthique de la conviction** : la vérité y est la valeur suprême, universaliste et pacifiste (Hottois la dit « logothéorique »).",
            "La **technoscience** (recherche-développement technoscientifique, RDTS), puissance d'action sur l'homme, la vie, l'environnement, multiplie les conséquences et les risques : elle passe à l'**éthique de la responsabilité**.",
            "Difficultés : on ne peut pas prévoir les conséquences de la technoscience ; l'intérêt de l'humanité peut être privatisé par des visées de profit.",
            "Réponses : le savant garde l'exigence de vérité ; le politique acquiert la culture technoscientifique ; la société civile s'empare du débat sur les NBIC (nanotechnologies, biotechnologies, informatique, sciences cognitives).",
          ],
        },
        {
          b: "p",
          t: "On rapproche cette analyse de la responsabilité de Hans Jonas (*Le principe responsabilité*, 1979, traduit en français en 1990), qui porte sur les conditions d'application technique des sciences ; elle est traitée dans « Justice, droits, responsabilité et éthique appliquée ». La neutralité à l'égard des valeurs, autre thème wébérien, est étudiée dans « Individualisme et holisme, explication et compréhension, valeurs ».",
        },
        {
          b: "h",
          t: "Asservissement et valeur de la science",
        },
        {
          b: "p",
          t: "Hervé Barreau juge réel le risque d'un asservissement de l'activité scientifico-technique aux besoins qu'elle satisfait (économie, politique, médecine, corps humain devenu « dernière idole »), et celui d'un monde artificiel qui menace le monde naturel et l'espèce humaine. À mettre en regard de la responsabilité du savant selon Jonas.",
        },
        {
          b: "p",
          t: "Il n'en conclut pas à la culpabilité de la science, qui plaide en sa faveur un argument de valeur.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les mauvais usages de la science ne la rendent pas coupable par elle-même des maux de la société.",
            "Une Terre de plus de six milliards d'habitants doit pouvoir s'entendre sur la détection et la définition des faits.",
            "La discipline de l'esprit et le respect des faits, indispensables à cet accord, viennent de la science.",
            "Donc on ne peut se passer de la science ; elle est l'une des vocations les plus nobles et désintéressées.",
          ],
        },
        {
          b: "rem",
          titre: "La valeur du ʿilm dans la tradition musulmane",
          t: "Cet argument se rapproche de la place que la tradition musulmane donne à la science (*ʿilm*). Le Coran interroge : قُلْ هَلْ يَسْتَوِى ٱلَّذِينَ يَعْلَمُونَ وَٱلَّذِينَ لَا يَعْلَمُونَ (39:9), « Dis : ceux qui savent et ceux qui ne savent pas sont-ils égaux ? » La valorisation du savoir n'indique pas laquelle des disciplines modernes entre dans ce que le Coran appelle *ʿilm* ; elle donne, en tout cas, un motif religieux à la discipline de l'esprit et au respect des faits que Barreau réclame.",
        },
        {
          b: "retenir",
          t: [
            "Merton (1942) : universalisme, communalisme, désintéressement, scepticisme organisé (CUDOS) ; ce sont des normes institutionnelles, que les chercheurs n'observent pas toujours.",
            "Hottois, d'après Weber : la science classique relève de l'éthique de la conviction (vérité suprême) ; la technoscience impose l'éthique de la responsabilité, à cause de ses conséquences imprévisibles.",
            "Barreau : le risque d'asservissement de la recherche aux besoins est réel, mais la science n'est pas coupable de ses usages et reste indispensable pour s'accorder sur les faits.",
          ],
        },
      ],
    },
    {
      id: "laboratoires",
      titre: "Sociologie des laboratoires et Latour",
      blocs: [
        {
          b: "h",
          t: "Du scientifique au laboratoire",
        },
        {
          b: "p",
          t: "Pour garder l'apport de Kuhn tout en évitant son côté simpliste (voir la section sur les critiques), des sociologues, au premier rang desquels Bruno Latour, ont développé une **sociologie des laboratoires** : on ne s'intéresse plus aux scientifiques comme groupe, mais aux **conditions matérielles de fabrication des connaissances nouvelles** (instruments, financements, mesure, publication). Le livre de Latour et Steve Woolgar, *La vie de laboratoire* (*Laboratory Life*, 1979, traduction française en 1988), en est le texte fondateur.",
        },
        {
          b: "def",
          titre: "sociologie des laboratoires",
          t: "La **sociologie des laboratoires** étudie la production des faits scientifiques comme une activité située, avec ses instruments, ses inscriptions, ses réseaux et ses controverses. Dans la présentation (simplifiée, de l'aveu de son auteur) qu'en donne le cours de Regnauld : est tenu pour vrai ce qu'il est possible de mesurer et de publier à un moment donné ; le lien au politique n'est pas univoque, il est revendiqué et construit.",
        },
        {
          b: "p",
          t: "On touche là au **constructivisme social** (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants », section « Constructivisme (mathématique et social) », où Hacking demande, de chaque cas, *quoi* est construit, et où Bourdieu refuse l'analyse « idéaliste » des constructivistes). La question reste de savoir si montrer comment un fait est fabriqué le prive de sa vérité : la genèse d'un fait n'est pas sa validité (voir plus haut).",
        },
        {
          b: "h",
          t: "Latour : une science politiquement juste",
        },
        {
          b: "p",
          t: "Dans *Politiques de la nature. Comment faire entrer les sciences en démocratie* (1999), Latour propose le modèle d'une science politiquement juste. Il distingue deux pouvoirs, prendre en compte et mettre en ordre, et quatre exigences, que le cours de Regnauld résume en citant les pages 190 à 197.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Perplexité", t: "Prendre en compte des êtres nouveaux qui troublent le collectif." },
            { titre: "2. Consultation", t: "Discuter avec les parties concernées." },
            { titre: "3. Hiérarchisation", t: "Ordonner les propositions." },
            { titre: "4. Institution", t: "Rendre le résultat stable." },
          ],
        },
        {
          b: "p",
          t: "Latour écrit aussi que les chercheurs savent « irréversibiliser » une controverse qui vient de faire l'objet d'un accord : les habitudes deviennent des essences, et les causalités comme les responsabilités se trouvent durablement assignées. Il parle d'une « généralisation du laboratoire » et d'une multiplication de grands récits par lesquels les chercheurs emballent le collectif ; il répond ainsi à Jean-François Lyotard (*La condition postmoderne*, 1979), pour qui la postmodernité est la fin de la croyance aux métarécits, par *Nous n'avons jamais été modernes* (1991).",
        },
        {
          b: "h",
          t: "Hottois : ni réalisme ni relativisme, la technoscience",
        },
        {
          b: "p",
          t: "Gilbert Hottois (*Philosophie des sciences, philosophie des techniques*, 2004) conteste que l'alternative entre réalisme et constructivisme épuise la question. Voici son argument.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le réalisme, qui fonde la vérité sur la conformité au sens du réel, fait de la science un discours.",
            "Le constructivisme, qui la fonde sur la recevabilité sociale, en fait aussi un discours.",
            "Or la science est aussi une efficacité concrète, technique, hors du dispositif expérimental : un vaccin protège.",
            "Aucune philosophie de la conscience ne peut fonder une science qui dépend aussi de la technique.",
            "Donc l'épistémologie doit devenir l'étude de la **technoscience**, savoir à deux bases : symbolique ou langagière, et technique.",
          ],
        },
        {
          b: "p",
          t: "Hottois reprend ainsi, après Frédéric Worms (2009), une critique que Poincaré (*La science et l'hypothèse*, 1902) avait esquissée : refuser à la fois le scientisme (réalisme, qui tient la vérité scientifique pour hors du doute) et le relativisme (nominalisme, qui réduit la science à un discours). Jean Cavaillès et Georges Canguilhem partagent le refus de fonder la science sur la conscience. Il distingue l'**expérimentation**, confrontation d'une hypothèse et d'un dispositif construit pour l'occasion, et l'**efficacité technique**, qui doit fonctionner hors du laboratoire. D'où un enjeu éthique : la société n'est pas un laboratoire.",
        },
        {
          b: "rem",
          titre: "Latour contre Hottois",
          t: "Latour estime que les scientifiques doivent diffuser une métaphysique de la nature par le laboratoire ; pour Hottois, un lieu de discussion démocratique est aussi bien l'entreprise, qui fabrique une technique, que l'espace public où elle est mise en œuvre. Hottois, qui a lu Latour de près, accepte les notions de perplexité, de consultation et de hiérarchie, mais il juge vain de réfléchir à des théories sans réfléchir aux techniques qui produisent et mesurent les objets d'étude et qui diffusent les résultats. Un exemple qu'il donne : la souris transgénique brevetée comme modèle théorique du cancer, objet à la fois naturel et artificiel, théorique et pratique, vivant et breveté.",
        },
        {
          b: "retenir",
          t: [
            "Sociologie des laboratoires (Latour et Woolgar) : étudier les conditions matérielles de fabrication des connaissances ; montrer la fabrication d'un fait ne le réfute pas.",
            "Latour (*Politiques de la nature*, 1999) : quatre exigences d'une science politiquement juste (perplexité, consultation, hiérarchisation, institution).",
            "Hottois : ni réalisme ni constructivisme, car tous deux fondent la science comme discours ; l'épistémologie doit étudier la technoscience, à base symbolique et technique ; la société n'est pas un laboratoire.",
            "Suite du parcours : « Individualisme et holisme, explication et compréhension, valeurs », « Savoir et pouvoir : marchandisation, idéologie, discours », « Institutions de recherche et enseignement des sciences sociales : Inde et anthropologie ».",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["predicat"], type: "qcm",
      question: "Selon Gellner, comment le sujet de la question (« les sciences sociales ») se définit-il ?",
      options: [
        o("Par dénotation : en désignant les disciplines que la pratique professionnelle reconnaît et étiquette comme telles", "Oui : la définition renvoie à la pratique reconnue (universités, associations, individus-modèles), sans cercle vicieux.", true),
        o("Par une essence platonicienne indépendante de nos choix", "C'est le prédicat « scientifique » qui est traité ainsi, non le sujet.", false),
        o("Par la falsifiabilité de leurs énoncés", "La falsifiabilité est un critère de scientificité, donc du prédicat ; elle ne dit pas de quoi l'on parle.", false),
        o("Par un référendum auprès du grand public", "Gellner écarte le référendum ; c'est la pratique professionnelle reconnue qui sert de repère.", false),
      ],
    },
    {
      id: "e2", niveau: 1, notions: ["degres"], type: "nombre",
      question: "Combien de degrés de sociologisation de la science Gellner distingue-t-il (la société en tant que telle, un type de société, ses traits non cognitifs) ?",
      reponse: 3,
      pourquoi: "Premier degré : la société comme condition de la pensée (Durkheim). Deuxième degré : un certain type de société (Popper, Kuhn). Troisième degré : les traits sociaux non cognitifs de ces sociétés (le programme de Gellner).",
    },
    {
      id: "e3", niveau: 1, notions: ["objectivite"], type: "qcm",
      question: "Pour Cournot, qu'est-ce qui distingue un jugement scientifique d'un jugement empirique ?",
      options: [
        o("Il dégage la raison de la relation, au lieu de s'en tenir à ce que les sens éprouvent", "Oui : c'est ce qui lui donne valeur de loi, valable universellement et non en telle circonstance.", true),
        o("Il repose sur un plus grand nombre d'observations", "Accumuler les cas ne suffit pas : un cas répété reste empirique tant que la raison n'est pas dégagée.", false),
        o("Il est formulé en langage mathématique", "La mathématisation est un thème fréquent, mais ce n'est pas le critère de Cournot.", false),
        o("Il est accepté par la communauté des savants", "Le consensus n'est pas la raison des choses.", false),
      ],
    },
    {
      id: "e4", niveau: 1, notions: ["normes"], type: "qcm",
      question: "Un chercheur déclare : « les résultats de mes travaux ne m'appartiennent pas, ils appartiennent à la communauté scientifique ». Quelle norme de Merton exprime-t-il ?",
      options: [
        o("Le communalisme", "Oui : les résultats sont un bien collectif.", true),
        o("L'universalisme", "Il demande des critères d'évaluation impersonnels, indépendants de l'identité de l'auteur.", false),
        o("Le désintéressement", "Il demande de faire abstraction de ses intérêts personnels, ce qui exclut la triche.", false),
        o("Le scepticisme organisé", "Il demande de ne rien admettre sans critique.", false),
      ],
    },
    {
      id: "e5", niveau: 1, notions: ["critiques"], type: "vraifaux",
      affirmation: "Pour Barreau, les critiques sociologique, psychologique et ethnologique de la science sont entièrement dépourvues de fondement.",
      juste: false,
      pourquoi: "Barreau juge qu'elles exagèrent, mais qu'elles n'ont pas tout à fait tort. Il reconnaît notamment le risque d'asservissement de la recherche aux besoins qu'elle satisfait.",
    },
    {
      id: "e6", niveau: 1, notions: ["faits-sociaux"], type: "qcm",
      question: "Que signifie la règle de Durkheim : « traiter les faits sociaux comme des choses » ?",
      options: [
        o("Les observer du dehors, comme des données qui s'imposent, sans les supposer connus par introspection", "Oui : c'est la rigueur du physicien ou du chimiste devant une région inexplorée.", true),
        o("Les considérer comme des objets matériels", "« Chose » ne veut pas dire matière : un fait social n'est pas un objet physique.", false),
        o("Nier qu'ils soient produits par des hommes", "Durkheim parle de faits produits par l'homme, mais situés hors de l'individu.", false),
        o("Les réduire aux motivations de chaque individu", "C'est l'inverse : un fait social n'est pas la somme des motivations individuelles.", false),
      ],
    },
    {
      id: "e7", niveau: 2, notions: ["etiquette"], type: "qcm",
      question: "D'après Gellner, que fait-on en qualifiant une assertion de « scientifique » ?",
      options: [
        o("On lui reconnaît le droit de retenir notre attention, voire d'emporter notre adhésion : c'est un moyen de validation parmi d'autres", "Oui : l'étiquette valide une prétention particulière au nom d'un critère plus général, et elle n'a pas toujours existé.", true),
        o("On certifie qu'elle est vraie de façon définitive", "Gellner ne parle pas de certitude définitive ; il parle d'un droit à l'attention et à l'adhésion.", false),
        o("On décrit seulement ce qu'une enquête d'opinion révèle", "Il rejette cette lecture : l'usage courant n'est pas concluant.", false),
        o("On la rattache à une théorie particulière de la méthode, celle de Popper", "Il refuse de trancher entre les théories de la science.", false),
      ],
    },
    {
      id: "e8", niveau: 2, notions: ["degres"], type: "qcm",
      question: "Quelle thèse correspond au premier degré de sociologisation ?",
      options: [
        o("Durkheim : sans société, pas de pensée générale ; la société est la condition préalable de toute pensée, quelle que soit sa forme", "Oui : on parle de la société en tant que telle, non d'un type particulier de société.", true),
        o("Popper : seule une société ouverte permet la science", "C'est un type de société déterminé : deuxième degré.", false),
        o("Kuhn : la science exige une société dotée d'un paradigme", "Là encore, un type de société : deuxième degré.", false),
        o("Gellner : il faut étudier les traits sociaux non cognitifs des sociétés", "C'est le troisième degré.", false),
      ],
    },
    {
      id: "e9", niveau: 2, notions: ["popper-kuhn"], type: "qcm",
      question: "Laquelle de ces thèses est de Kuhn et non de Popper, dans la présentation de Gellner ?",
      options: [
        o("La science normale exige l'adhésion à un paradigme", "Oui : la communauté scientifique mûre se définit par un paradigme qu'elle impose la plupart du temps.", true),
        o("La science exige une société qui tolère la critique", "C'est Popper : la société ouverte.", false),
        o("On propose des conjectures audacieuses et l'on cherche à les réfuter", "C'est Popper.", false),
        o("L'épreuve du jugement public élimine à terme les idées fausses", "C'est Popper, qui compte sur la critique institutionnalisée.", false),
      ],
    },
    {
      id: "e10", niveau: 2, notions: ["phases"], type: "qcm",
      question: "Pour Gellner, quelle coupure sépare le plus profondément les phases de l'humanité ?",
      options: [
        o("Celle qui sépare le monde agraire du monde industriel et scientifique", "Oui : la base de production cognitive trace la grande ligne de démarcation.", true),
        o("Celle qui sépare le capitalisme du socialisme", "Il la juge secondaire : la société consommatrice de science est compatible avec les deux.", false),
        o("Celle qui sépare l'Orient de l'Occident", "Ce n'est pas le critère de son schéma.", false),
        o("Celle qui sépare la magie de la religion", "C'est l'un des découpages en trois temps qu'il passe en revue (Frazer), qu'il juge insuffisant.", false),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["traits"], type: "qcm",
      question: "Laquelle de ces propriétés ne figure pas parmi les cinq traits de la science moderne, selon Gellner ?",
      options: [
        o("La falsifiabilité de ses énoncés", "Oui : elle n'est pas dans la liste, qui décrit la science comme phénomène social.", true),
        o("Un consensus étonnant", "Elle y figure.", false),
        o("Le caractère cumulatif, avec une croissance stupéfiante", "Elle y figure.", false),
        o("Une technologie supérieure, qualitativement différente de l'artisanat", "Elle y figure.", false),
      ],
    },
    {
      id: "e12", niveau: 2, notions: ["verdict"], type: "formaliser",
      phrase: "Les sciences sociales sont scientifiques du point de vue des méthodes, mais elles ne le sont pas du point de vue de l'impact cognitif.",
      dictionnaire: { p: "Les sciences sociales sont scientifiques du point de vue des méthodes", q: "Les sciences sociales sont scientifiques du point de vue de l'impact cognitif" },
      attendue: "p ∧ ¬q",
    },
    {
      id: "e13", niveau: 2, notions: ["sujet-objet"], type: "vraifaux",
      affirmation: "Selon Lévi-Strauss, les sciences humaines préservent le dualisme de l'observateur et de l'objet en le déplaçant au sein de l'homme : la coupure passe entre celui qui observe et ceux qui sont observés.",
      juste: true,
      pourquoi: "Dans les sciences de la nature, l'homme observe le monde ; dans les sciences humaines, la coupure se déplace à l'intérieur de l'homme. Ce n'est pas un dualisme de substances, mais de positions.",
    },
    {
      id: "e14", niveau: 2, notions: ["critiques"], type: "qcm",
      question: "Un lecteur rejette une étude au seul motif qu'elle est financée par une firme, sans examiner ses données. Quelle faute commet-il ?",
      options: [
        o("Il confond la genèse d'un résultat (qui le finance) et sa validité (s'il est vrai)", "Oui : un financement doit alerter, mais il ne tient pas lieu de réfutation.", true),
        o("Il commet un cercle vicieux", "Il n'y a pas de cercle : c'est un déplacement du terrain de la validité vers celui de l'origine.", false),
        o("Il affirme le conséquent", "Cette faute formelle concerne un autre type de raisonnement (si p alors q, q, donc p).", false),
        o("Il pratique la définition par dénotation", "Cela n'a aucun rapport avec l'argument.", false),
      ],
    },
    {
      id: "e15", niveau: 2, notions: ["contrat"], type: "qcm",
      question: "Qu'est-ce que le matérialisme méthodologique, dans le contrat tacite de Lecointre ?",
      options: [
        o("Une règle de méthode : ne recourir qu'à des entités naturelles accessibles à l'expérience, sans nier pour autant le surnaturel", "Oui : c'est une règle, non une thèse sur la réalité.", true),
        o("La thèse qu'il n'existe que de la matière", "Cela, c'est le matérialisme métaphysique.", false),
        o("L'interdiction pour un chercheur d'être croyant", "Le contrat porte sur la méthode, non sur les convictions personnelles.", false),
        o("Le refus d'utiliser les mathématiques", "Sans rapport : le contrat inclut la rationalité et la logique.", false),
      ],
    },
    {
      id: "e16", niveau: 2, notions: ["six-theories"], type: "nombre",
      question: "Combien de grandes théories de la science Gellner passe-t-il en revue (de l'ultra-empirisme au pragmatisme de Quine) ?",
      reponse: 6,
      pourquoi: "Ultra-empirisme (Bacon, Hume), diagnostic kantien, autopropulsion collective (marxisme), Popper, Kuhn, pragmatisme de Quine : six.",
    },
    {
      id: "e17", niveau: 2, notions: ["objectivite"], type: "vraifaux",
      affirmation: "Selon Cournot, le fait que le rocher s'échauffe chaque fois que le soleil paraît suffit à faire de cette liaison une loi scientifique.",
      juste: false,
      pourquoi: "Cette liaison reste tributaire de ce que nos sens éprouvent. Elle n'est scientifique que lorsqu'on a dégagé la raison de la relation ; alors seulement elle prend valeur de loi.",
    },
    {
      id: "e18", niveau: 2, notions: ["difficultes"], type: "qcm",
      question: "Une rumeur affirme qu'une banque est insolvable ; des clients retirent leurs dépôts et la banque le devient (Merton, 1948). Qu'illustre cet exemple ?",
      options: [
        o("L'objet des sciences sociales peut réagir aux discours qui le décrivent, ce qui complique l'objectivité", "Oui : c'est la réactivité de l'objet, que ne connaît pas l'astronome face à son astre.", true),
        o("Que les statistiques sont inutiles en sociologie", "Rien de tel : l'exemple porte sur l'effet d'une croyance, non sur la valeur des statistiques.", false),
        o("Que les faits sociaux sont des objets matériels", "Un fait social n'est pas un objet matériel.", false),
        o("Que les sciences sociales n'ont pas d'objet", "Au contraire : elles ont un objet, mais qui réagit.", false),
      ],
    },
    {
      id: "e19", niveau: 3, notions: ["six-theories"], type: "qcm",
      question: "Quelle théorie de la science Gellner juge-t-il plus cohérente que celle de Popper quand il s'agit de la continuité avec l'évolution biologique ?",
      options: [
        o("Le pragmatisme de Quine : amélioration par touches successives, dans la continuité de l'évolution biologique", "Oui : chez Popper, la continuité contredit la discontinuité entre pensée ouverte et pensée fermée.", true),
        o("L'ultra-empirisme de Bacon et de Hume", "Cette théorie s'en tient aux faits observables ; la continuité biologique n'en est pas la marque.", false),
        o("Le marxisme", "Il met l'accent sur la praxis et les contradictions, non sur l'évolution biologique.", false),
        o("Kuhn", "Il insiste sur les ruptures révolutionnaires et sur l'incommensurabilité.", false),
      ],
    },
    {
      id: "e20", niveau: 3, notions: ["verdict"], type: "validite",
      premisses: ["p → ¬q", "r → q"], conclusion: "p → ¬r",
      consigne: "p : « une action est définie par ce qu'elle signifie pour les acteurs » ; q : « elle relève d'une catégorie naturelle » ; r : « une loi causale la relie à d'autres événements ». Premier énoncé : une action définie par son sens n'est pas dans une catégorie naturelle. Second énoncé (la prémisse cachée de l'argument de la signification) : une loi causale ne relie que des catégories naturelles. Conclusion : une action définie par son sens ne peut être reliée par une loi causale. L'argument est-il valide ?",
    },
    {
      id: "e21", niveau: 3, notions: ["critiques"], type: "validite",
      premisses: ["p"], conclusion: "q",
      consigne: "p : « l'étude est financée par une firme » ; q : « les résultats de l'étude sont faux ». L'argument « l'étude est financée par une firme, donc ses résultats sont faux » est-il valide ? Cherche un contre-exemple : que manque-t-il, et la prémisse manquante est-elle vraie en général ?",
    },
    {
      id: "e22", niveau: 3, notions: ["popper-kuhn"], type: "qcm",
      question: "Quelle est l'objection de réflexivité que Gellner adresse à une théorie de la science fondée sur la sociologie, comme celle de Kuhn ?",
      options: [
        o("La sociologie dont elle a besoin dépend elle-même de paradigmes : le fondement de la science reposerait sur un savoir lui-même non fondé", "Oui : l'argument tourne en rond (ironie de Popper : à quelle sociologie le philosophe doit-il recourir ?).", true),
        o("Les paradigmes sont toujours compatibles entre eux", "Au contraire, Kuhn les dit incommensurables ; ce n'est pas l'objection.", false),
        o("La sociologie est une science plus exacte que la physique", "Rien de tel.", false),
        o("La science ne dépend d'aucune société", "C'est la position individualiste, que Gellner critique justement.", false),
      ],
    },
    {
      id: "e23", niveau: 3, notions: ["verdict"], type: "qcm",
      question: "Pourquoi, d'après Gellner, la réponse à « les sciences sociales sont-elles scientifiques ? » dépend-elle du point de vue adopté ?",
      options: [
        o("Parce qu'elles satisfont plusieurs critères méthodologiques des théories de la science, mais n'ont ni le consensus ni le cumul rapide qui caractérisent l'impact cognitif de la science", "Oui : scientifiques selon les méthodes, pas encore selon l'impact.", true),
        o("Parce que la question n'a aucun sens", "Il la juge au contraire importante, car l'étiquette « scientifique » valide les prétentions.", false),
        o("Parce que chaque discipline fixe elle-même ses critères", "Il cherche une norme qui fasse autorité, non un critère propre à chaque discipline.", false),
        o("Parce que les sciences exactes elles-mêmes ne sont pas consensuelles", "Il soutient au contraire que la science est consensuelle.", false),
      ],
    },
    {
      id: "e24", niveau: 3, notions: ["predicat"], type: "formaliser",
      phrase: "Si les deux termes de la question étaient définis par convention, la question serait sans profondeur.",
      dictionnaire: { p: "Les deux termes de la question sont définis par convention", q: "La question est sans profondeur" },
      attendue: "p → q",
    },
    {
      id: "e25", niveau: 3, notions: ["sujet-objet"], type: "qcm",
      question: "Pour Habermas (*Connaissance et intérêt*, 1968), quel intérêt de connaissance guide les sciences de la nature ?",
      options: [
        o("L'intérêt technique, de maîtrise", "Oui : ce sont les sciences empirico-analytiques.", true),
        o("L'intérêt pratique, d'entente", "Il guide les sciences historico-herméneutiques.", false),
        o("L'intérêt émancipatoire", "Il guide les sciences critiques.", false),
        o("Aucun : leur connaissance est désintéressée", "Pour Habermas, toute connaissance est guidée par un intérêt.", false),
      ],
    },
    {
      id: "e26", niveau: 3, notions: ["critiques"], type: "qcm",
      question: "Que montre l'exemple du débat sur le début du Quaternaire ?",
      options: [
        o("Que fixer le début d'une période géologique est une décision de nomenclature, où des arguments de faits et des arguments de consensus se mêlent", "Oui : une convention peut s'appuyer sur des faits sans se lire dans les roches.", true),
        o("Que les périodes géologiques n'existent pas", "Elles existent comme découpage conventionnel, non comme réalité sans convention.", false),
        o("Que les scientifiques ne s'accordent jamais", "Le cas porte sur une décision particulière, non sur un désaccord général.", false),
        o("Que la géologie n'est pas une science", "Une convention de nomenclature ne retire pas à une discipline sa scientificité.", false),
      ],
    },
    {
      id: "e27", niveau: 3, notions: ["contrat"], type: "qcm",
      question: "Dans le débat du Kansas (2005), quelle différence y a-t-il entre une explication « naturelle » et une explication « adéquate » ?",
      options: [
        o("« Naturelle » limite la science au naturalisme méthodologique ; « adéquate » ouvre la porte à des explications non naturelles, comme le dessein intelligent", "Oui : c'est tout l'enjeu du changement de définition.", true),
        o("« Adéquate » exclut toute hypothèse", "Au contraire, elle élargit.", false),
        o("Les deux mots sont synonymes", "Si c'était le cas, le changement n'aurait pas fait polémique.", false),
        o("« Naturelle » désigne les sciences de la vie, « adéquate » les sciences sociales", "Aucun rapport avec cette distinction.", false),
      ],
    },
    {
      id: "e28", niveau: 3, notions: ["faits-sociaux"], type: "qcm",
      question: "Que montre, pour Durkheim, la stabilité des taux de suicide dans un groupe donné ?",
      options: [
        o("Qu'il existe un fait social stable, irréductible à la somme des motivations individuelles", "Oui : chaque groupe a un penchant collectif dont dérivent les penchants individuels.", true),
        o("Que chaque suicide a la même cause psychologique", "C'est l'inverse : les causes psychologiques varient, le taux social reste stable.", false),
        o("Que la statistique ne prouve rien", "Durkheim s'en sert comme d'un outil.", false),
        o("Que le suicide est un objet matériel", "Un fait social n'est pas un objet matériel.", false),
      ],
    },
    {
      id: "e29", niveau: 3, notions: ["traits"], type: "vraifaux",
      affirmation: "Pour Gellner, la masse de la recherche ordinaire fonctionne comme les scolastiques des sociétés agraires, avec une différence cruciale : elle « marche », c'est-à-dire qu'elle produit une efficacité technique.",
      juste: true,
      pourquoi: "L'efficacité technique de la science ordinaire sépare la scolastique moderne de l'ancienne, même si le flair joue un rôle dans les grandes découvertes.",
    },
    {
      id: "e30", niveau: 4, notions: ["degres"], type: "qcm",
      question: "Comment Durkheim et Weber s'opposent-ils sur la rationalité, selon Gellner ?",
      options: [
        o("Durkheim en fait une constante expliquée par la société en tant que telle ; Weber en fait un trait différentiel lié à un type de société, la nôtre", "Oui : la rationalité relève du premier degré chez Durkheim ; chez Weber, elle distingue des types de société.", true),
        o("Durkheim la nie ; Weber la défend", "Ni l'un ni l'autre ne la nie.", false),
        o("Durkheim en fait un trait propre à l'Occident ; Weber une constante", "C'est l'inverse.", false),
        o("Ils s'accordent sur ce point", "Gellner note précisément leur divergence.", false),
      ],
    },
    {
      id: "e31", niveau: 4, notions: ["phases"], type: "qcm",
      question: "Pourquoi la croissance du savoir n'est-elle pas un idéal plausible dans la société agraire lettrée ?",
      options: [
        o("Parce que l'important est de conserver et d'appliquer la vérité écrite (légitimation, édification, archivage), dans un système de statut et un système cognitif stables", "Oui : le corpus n'est pas un instrument d'exploration cognitive de la nature.", true),
        o("Parce que l'écriture y est inconnue", "Au contraire, ces sociétés sont lettrées : l'écrit sert à l'administration, aux rites, à la codification.", false),
        o("Parce que les artisans y détiennent le savoir pratique, et qu'on en doute", "Gellner dit que le contenu pratique du corpus savant est inférieur au savoir-faire de l'artisan, ce qui ne suffit pas à rendre compte de l'absence d'idéal de croissance.", false),
        o("Parce que la science y est interdite par la loi", "Gellner ne le dit pas : il décrit des conditions sociales, non une interdiction légale.", false),
      ],
    },
    {
      id: "e32", niveau: 4, notions: ["critiques"], type: "qcm",
      question: "On objecte à l'analyse sociale de Kuhn que des régimes très idéologisés ont produit d'excellentes recherches. Quelle réponse est la plus juste ?",
      options: [
        o("Kuhn décrit le fonctionnement d'une communauté (consensus, formation) et ne prétend pas que la vertu politique d'une société fasse la vérité de ses théories ; l'objection touche surtout les explications purement contextuelles", "Oui : l'objection porte contre ceux qui expliqueraient tout par le contexte social.", true),
        o("Elle prouve que la science n'a aucune dimension sociale", "Elle montre seulement que le contexte politique ne détermine pas mécaniquement la qualité scientifique.", false),
        o("Elle réfute le principe de non-contradiction", "Sans rapport.", false),
        o("Elle montre que Kuhn avait raison sur tous les points", "Elle limite la portée d'une explication sociale, non la confirme.", false),
      ],
    },
    {
      id: "e33", niveau: 4, notions: ["contrat"], type: "qcm",
      question: "Laquelle de ces affirmations respecte la distinction entre méthode et métaphysique ?",
      options: [
        o("Une thèse théologique sur la création du monde, défendue par des arguments philosophiques, n'est pas une théorie scientifique concurrente de la biologie", "Oui : l'argument contre le créationnisme vise les théories qui se présentent comme scientifiques.", true),
        o("Le matérialisme méthodologique prouve que le surnaturel n'existe pas", "C'est passer de la règle de méthode à la thèse métaphysique.", false),
        o("Tout croyant viole le contrat tacite du chercheur", "Le contrat porte sur le compte rendu de la recherche, non sur les convictions de la personne.", false),
        o("La science peut tester par l'expérience n'importe quelle thèse sur l'origine du monde", "Les thèses métaphysiques échappent par nature au contrat de la méthode.", false),
      ],
    },
    {
      id: "e34", niveau: 4, notions: ["democratie"], type: "qcm",
      question: "Laquelle de ces notions n'est pas une des quatre exigences de la science politiquement juste dans *Politiques de la nature* (Latour, 1999) ?",
      options: [
        o("La réfutation", "Oui : elle n'est pas dans la liste (perplexité, consultation, hiérarchisation, institution).", true),
        o("La perplexité", "Elle y figure : prendre en compte des êtres nouveaux qui troublent.", false),
        o("La consultation", "Elle y figure : discuter avec les parties concernées.", false),
        o("L'institution", "Elle y figure : rendre le résultat stable.", false),
      ],
    },
    {
      id: "e35", niveau: 4, notions: ["democratie"], type: "vraifaux",
      affirmation: "Pour Hottois, réalisme et constructivisme échouent tous deux parce que l'un et l'autre fondent la science comme un discours, alors qu'elle est aussi une action sur le monde.",
      juste: true,
      pourquoi: "Le réalisme (conformité au sens du réel) et le constructivisme (recevabilité sociale) font de la science un discours ; Hottois ajoute la technique (efficacité hors du laboratoire, comme un vaccin) et demande une étude de la technoscience.",
    },
    {
      id: "e36", niveau: 4, notions: ["normes"], type: "qcm",
      question: "Pour Hottois, lecteur de Weber, pourquoi la technoscience relève-t-elle de l'éthique de la responsabilité plutôt que de celle de la conviction ?",
      options: [
        o("Parce que sa puissance d'action sur l'homme, la vie et l'environnement multiplie les conséquences et les risques, qu'il faut prendre en charge", "Oui : la science classique, théorie qui donne à voir le réel, relevait de la conviction.", true),
        o("Parce que la technoscience ne vise plus la vérité", "Le savant garde l'exigence de vérité ; le changement porte sur la puissance d'action.", false),
        o("Parce que Weber interdisait la recherche appliquée", "Weber n'interdit rien de tel.", false),
        o("Parce que les conséquences de la technoscience sont toujours prévisibles", "C'est faux : la difficulté est précisément qu'on ne peut pas les prévoir.", false),
      ],
    },
    {
      id: "e37", niveau: 5, notions: ["predicat", "etiquette"], type: "qcm",
      question: "Pourquoi un sondage auprès des chercheurs ne répondrait-il pas à la question de Gellner ?",
      options: [
        o("Parce que le prédicat « scientifique » est normatif : il s'agit de savoir si une discipline mérite le prédicat, non ce qu'on s'accorde à dire d'elle", "Oui : si « scientifique » ne signifiait que « ce qu'on appelle ainsi », la question serait triviale.", true),
        o("Parce que les chercheurs mentent", "Le propos n'est pas la sincérité des personnes.", false),
        o("Parce que le sujet « sciences sociales » n'a pas d'extension", "Il a une extension : les disciplines reconnues par la pratique.", false),
        o("Parce que la question n'intéresse que les philosophes", "Gellner la juge importante pour toute société moderne.", false),
      ],
    },
    {
      id: "e38", niveau: 5, notions: ["difficultes", "sujet-objet"], type: "qcm",
      question: "Dans l'argument de Lévi-Strauss (« la conscience, ennemie secrète des sciences de l'homme »), quelle est la prémisse cachée ?",
      options: [
        o("Que l'expérience suppose que les sujets observés ignorent qu'on expérimente sur eux", "Oui : sinon la conscience qu'ils en prennent modifierait de manière imprévisible la marche de l'expérience.", true),
        o("Que les hommes sont tous conscients de la même façon", "L'argument ne le dit pas, et il n'en a pas besoin.", false),
        o("Que l'expérimentation est toujours immorale", "Il dit seulement que c'est moralement discutable, ce qui n'est pas une prémisse décisive.", false),
        o("Que les sciences exactes ne font pas d'expériences", "Elles en font ; c'est le modèle que les sciences humaines voudraient suivre.", false),
      ],
    },
    {
      id: "e39", niveau: 5, notions: ["verdict"], type: "qcm",
      question: "Quelle objection classique peut-on adresser au critère d'impact cognitif de Gellner ?",
      options: [
        o("C'est un critère de réussite : une science jeune y échoue par construction, comme la physique avant Galilée", "Oui : Gellner répond qu'il s'agit d'un critère de maturité, et que les méthodes comptent aussi.", true),
        o("Il ignore tous les critères méthodologiques", "Il en énumère cinq, auxquels les sciences sociales satisfont.", false),
        o("Il repose entièrement sur la falsifiabilité", "Ce n'est pas le cas : la falsifiabilité n'en fait pas partie.", false),
        o("Il identifie la science à la technique pure", "Il parle d'une connaissance qui rend la nature compréhensible et manipulable, pas de technique seule.", false),
      ],
    },
    {
      id: "e40", niveau: 5, notions: ["contrat"], type: "qcm",
      question: "Un communiqué affirme : « puisque la biologie explique la vie sans faire appel à Dieu, elle a prouvé que Dieu n'existe pas ». Que répondre, en s'appuyant sur le contrat tacite ?",
      options: [
        o("Le matérialisme méthodologique est une règle de méthode : ne pas invoquer le surnaturel dans les explications ne prouve pas qu'il n'existe pas", "Oui : le passage à la thèse (matérialisme métaphysique) n'est pas justifié par la règle.", true),
        o("Le communiqué a raison : la science doit nier le surnaturel", "Le contrat n'exige pas de le nier, il demande de ne pas l'invoquer dans les explications testables.", false),
        o("Le contrat tacite oblige les chercheurs à être croyants", "Il ne dit rien de tel.", false),
        o("La biologie est une pseudo-science", "Cela n'a aucun rapport avec l'argument.", false),
      ],
    },
  ],
};
