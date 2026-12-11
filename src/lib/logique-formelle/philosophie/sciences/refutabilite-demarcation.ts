import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const refutabiliteDemarcation: Chapitre = {
  id: "refutabilite-demarcation",
  titre: "Réfutabilité, démarcation et critique de la falsification",
  resume:
    "Popper : conjectures et réfutations, asymétrie entre vérifier et falsifier, critère de démarcation et pseudo-science, falsificationnisme sophistiqué et hypothèses ad hoc ; les objections de Duhem et de Quine (holisme, sous-détermination), de Lakatos, de Kuhn et de Watkins ; le critère de S. Panis (l'absence actuelle d'objection), ses limites, et un critère élargi de scientificité par confrontation des positions concurrentes.",
  notions: [
    { id: "popper", nom: "Popper : conjectures, réfutations, asymétrie logique, corroboration et quatre épreuves d'une théorie" },
    { id: "existentiel", nom: "Énoncés universels et existentiels, lois comme interdits" },
    { id: "demarcation", nom: "Le problème de la démarcation : falsifiabilité, falsification, degrés de falsifiabilité" },
    { id: "pseudo", nom: "Pseudo-science et immunisation : vague, ambivalence, ajustement après coup" },
    { id: "adhoc", nom: "Falsificationnisme sophistiqué et hypothèses ad hoc" },
    { id: "duhem", nom: "Duhem-Quine : holisme du test et sous-détermination des théories" },
    { id: "historique", nom: "La critique historique : anomalies, expérience cruciale, Lakatos, Kuhn, Watkins, Feyerabend" },
    { id: "panis", nom: "Le critère de Panis : l'absence actuelle d'objection, ses objections et ses réponses" },
    { id: "limites", nom: "Limites du critère : raisons de garder une position réfutée, rejet comparatif, statut normatif" },
    { id: "degres", nom: "Scientificité en degrés : confrontation des positions concurrentes" },
  ],
  sections: [
    {
      id: "popper",
      titre: "Popper : conjectures, réfutations, asymétrie vérification/falsification",
      blocs: [
        {
          b: "p",
          t: "Une théorie scientifique se reconnaît-elle à ce qu'on peut la prouver, ou à ce qu'on peut la réfuter ? Karl Popper a soutenu la seconde réponse, et elle a marqué toute la philosophie des sciences du XXe siècle. Ce chapitre l'expose d'abord (cette section et la suivante), puis en examine les difficultés : les stratagèmes qui permettent de sauver une théorie, la thèse de Duhem et de Quine, les objections tirées de l'histoire (Lakatos, Kuhn, Watkins, Feyerabend). Il présente enfin la réponse de Sylvain Panis (*La démonstration dialectique*, thèse, 2007) : un critère d'acceptabilité par l'*absence actuelle d'objection*, et un critère de scientificité par la *confrontation* des positions concurrentes.",
        },
        {
          b: "p",
          t: "Pour ne rien redire, les voisins de ce chapitre sont à lire avant ou après : l'histoire des théories réfutées et la charge théorique de l'observation sont dans « Faillibilisme et histoire des réfutations » ; l'induction, la confirmation et la probabilité dans « Induction, abduction, confirmation et probabilité » ; les paradigmes de Kuhn dans « Paradigmes, incommensurabilité et choix des théories » ; les programmes de recherche de Lakatos et le progrès scientifique dans « Progrès, vérisimilitude et démonstration dialectique ». On n'en dit ici que ce qui touche la falsification.",
        },
        {
          b: "h",
          t: "L'auteur et son livre",
        },
        {
          b: "histoire",
          titre: "Karl Raimund Popper (1902-1994)",
          t: [
            "Né à Vienne en 1902, mort à Londres en 1994. Il passe les années de guerre en Nouvelle-Zélande (de 1937 à 1945) et enseigne à Londres, à la London School of Economics, à partir de 1946. Il n'a pas appartenu au Cercle de Vienne ; on rapporte que Neurath l'appelait, par plaisanterie, l'« opposition officielle ».",
            "*Logik der Forschung* paraît à Vienne fin 1934 (l'ouvrage est daté de 1935). La version anglaise, très augmentée, est *The Logic of Scientific Discovery* (1959) ; la traduction française est *La logique de la découverte scientifique* (1973). Autres livres cités ici : *Conjectures et réfutations* (1963 ; traduction française 1985), *La connaissance objective* (1972) et l'autobiographie intellectuelle *La quête inachevée* (1974).",
          ],
        },
        {
          b: "rem",
          titre: "Un titre trompeur",
          t: "*Logik der Forschung* signifie « logique de la recherche ». Le titre anglais, repris en français, parle de « découverte » : or Popper soutient précisément qu'il n'existe pas de logique de la découverte au sens d'une méthode pour avoir des idées neuves. Son livre porte sur la manière dont une idée, d'où qu'elle vienne, se met à l'épreuve (voir plus bas, « Découverte et justification »).",
        },
        {
          b: "h",
          t: "Deux problèmes, une idée",
        },
        {
          b: "p",
          t: "Popper appelle *problème de Hume* celui de la justification de l'induction (voir le chapitre « Induction, abduction, confirmation et probabilité ») et *problème de Kant* celui de la démarcation entre la science et ce qui n'en est pas. Il y voit les deux problèmes fondamentaux de la théorie de la connaissance, titre d'un livre rédigé au début des années 1930 et publié seulement en 1979 (*Die beiden Grundprobleme der Erkenntnistheorie*). Son idée directrice répond aux deux à la fois : la science ne procède pas des faits aux lois par généralisation, elle propose des **conjectures** et cherche à les **réfuter**.",
        },
        {
          b: "def",
          titre: "conjecture",
          t: "Une **conjecture** est une hypothèse hardie, formulée sans qu'aucune observation ne la dicte, et qu'on tient pour provisoire : on ne la prouve jamais, on la soumet à des tentatives de réfutation. Une théorie scientifique, pour Popper, est toujours une conjecture, quel que soit le nombre de ses succès.",
        },
        {
          b: "def",
          titre: "énoncé de base",
          t: [
            "Un **énoncé de base** (*Basissatz*) est un énoncé singulier d'observation, de la forme « il y a tel objet à tel endroit, à tel moment » : « ce cygne, près de cette rive, est noir ». C'est avec de tels énoncés qu'on contrôle une théorie générale.",
            "Ils ne sont pas des fondements définitifs. Popper les dit acceptés par une **décision**, révisable, des chercheurs ; il compare les assises de la science à des pieux enfoncés dans un marais : ils tiennent assez pour qu'on bâtisse dessus, non parce qu'ils reposent sur un roc. Les énoncés d'observation sont d'ailleurs imprégnés de théorie (voir « Faillibilisme et histoire des réfutations », section sur l'observation) : confronter une théorie à un énoncé de base, c'est donc en réalité confronter des théories entre elles.",
          ],
        },
        {
          b: "def",
          titre: "falsifiabilité",
          t: "Une théorie est **falsifiable** (ou **réfutable**) lorsqu'il existe un énoncé de base *possible*, c'est-à-dire concevable, dont la vérité la contredirait. Le mot désigne une propriété de la théorie, que l'on constate avant tout test : on ne dit pas que la théorie a été réfutée, on dit qu'elle *pourrait* l'être. Panis résume le rôle de la notion : la falsifiabilité est le critère par lequel Popper distingue les théories empiriques des autres ; la falsification en est l'application, quand une prédiction échoue.",
        },
        {
          b: "h",
          t: "L'asymétrie logique entre vérifier et réfuter",
        },
        {
          b: "p",
          t: "Le point de départ est logique. Soit une loi universelle : « tous les cygnes sont blancs ». Elle entraîne, pour chaque cygne observable, que ce cygne est blanc. Si l'on trouve un cygne qui n'est pas blanc, la loi est fausse : c'est le *modus tollens*. Mais si l'on trouve mille cygnes blancs, la loi n'en est pas démontrée, car le raisonnement qui irait des cas à la loi affirme le conséquent, forme invalide. Les deux formes sont étudiées dans le chapitre « Arguments valides et sophismes formels » de la logique « Logique propositionnelle ».",
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "Valide : la loi $p$ (« tous les cygnes sont blancs ») entraîne l'observation $q$ (« ce cygne est blanc ») ; or $q$ est fausse ; donc $p$ est fausse. Un seul contre-exemple suffit.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q"],
          conclusion: "p",
          legende: "Invalide : que ce cygne soit blanc ne démontre pas que tous le soient. Aucun nombre fini de cas favorables n'établit la loi.",
        },
        {
          b: "p",
          t: "Voilà le fond logique de Popper : il existe une asymétrie entre la **vérification**, qui n'aboutit jamais pour une loi universelle, et la **falsification**, qui peut aboutir en un coup. Pour la forme quantifiée de l'argument (« ceci est un cygne et n'est pas blanc, donc il est faux que tout cygne soit blanc »), voir les chapitres « Les quantificateurs » et « Raisonnements mathématiques » de la logique « Logique des prédicats », où le contre-exemple est étudié pour lui-même.",
        },
        {
          b: "histoire",
          titre: "Le cygne noir",
          t: "Pendant des siècles, l'expression « cygne noir » désigna en Europe une chose impossible (le poète latin Juvénal parle d'un oiseau aussi rare qu'un cygne noir). La généralisation « tous les cygnes sont blancs » paraissait confirmée par toute l'expérience. En 1697, l'expédition de Willem de Vlamingh découvrit des cygnes noirs sur la rivière des Cygnes, en Australie-Occidentale : l'universalité tombait. L'exemple est devenu le symbole du pouvoir d'un seul cas.",
        },
        {
          b: "h",
          t: "Conjectures et réfutations : la méthode",
        },
        {
          b: "p",
          t: "De cette asymétrie Popper tire une conception de la méthode, dite parfois **falsificationnisme** (le mot est surtout employé par ses commentateurs ; lui préférait parler de *rationalisme critique*). La science avance ainsi : on propose une conjecture audacieuse ; on en déduit des conséquences observables, le plus risquées possible ; on cherche à les contredire par l'expérience ; une conjecture réfutée est abandonnée ou corrigée, une conjecture qui résiste est conservée, sans être pour autant prouvée. Il n'y a donc plus d'induction : les cas favorables n'ont de rôle que comme échecs de la réfutation. Le progrès est une suite de théories de plus en plus exposées à l'échec, dont les anciennes sont écartées ou absorbées (voir « Progrès, vérisimilitude et démonstration dialectique »).",
        },
        {
          b: "p",
          t: "Cette méthode vaut au-delà de la physique. Popper l'étend à l'histoire et aux sciences sociales, où l'on pratique aussi, dit-il, la résolution de problèmes par conjectures et réfutations (*La connaissance objective*). Imre Lakatos remarque de son côté que les « déplacements de problème » progressifs ou dégénératifs se généralisent à toute discussion rationnelle. Popper applique même sa méthode à sa propre méthodologie, dont les arguments se jugent à leurs conséquences logiques et à leur fécondité. Panis en retient une limite : cette généralisation reste une possibilité évoquée plus qu'une théorie systématique de la critique rationnelle (voir plus bas, « Le critère s'applique-t-il à lui-même ? »).",
        },
        {
          b: "def",
          titre: "corroboration",
          t: "La **corroboration** est le compte rendu des épreuves qu'une théorie a subies : elle a été testée de façon sévère et n'a pas été réfutée. Ce n'est ni une preuve, ni une probabilité, ni un gage pour l'avenir (la définition précise, avec la notion de précision d'une théorie, est donnée dans « Faillibilisme et histoire des réfutations »).",
        },
        {
          b: "piege",
          titre: "Corroborée, non « confirmée »",
          t: "Dans plusieurs manuels, une théorie qui n'a pas été réfutée est dite « confirmée ». Chez Popper, le mot est volontairement évité : la *confirmation* des inductivistes ou de Carnap augmente la probabilité d'une hypothèse, alors que Popper refuse cette idée (voir « Induction, abduction, confirmation et probabilité »). Dire « corroborée » rappelle que le succès d'un test n'est qu'un échec de la tentative de réfutation.",
        },
        {
          b: "h",
          t: "Universel et existentiel : ce qui se réfute et ce qui ne se réfute pas",
        },
        {
          b: "p",
          t: "Le critère ne s'applique pas à toutes les formes d'énoncés de la même manière. Popper distingue (chap. III de la *Logique de la découverte*) trois sortes d'énoncés, dont le sort logique est opposé.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Strictement universel", t: "« Tous les corbeaux sont noirs. » Aucune limite d'espace ni de temps. Falsifiable : un seul corbeau d'une autre couleur le réfute. Jamais vérifiable complètement." },
            { titre: "Existentiel pur", t: "« Il existe un corbeau non noir » (quelque part, un jour). Vérifiable : on exhibe un cas. Non falsifiable en pratique : il faudrait examiner chaque parcelle de l'univers, passée, présente et à venir." },
            { titre: "Existentiel singulier", t: "« Il y a un corbeau non noir devant ma porte en ce moment. » Borné dans l'espace et dans le temps : on peut aller voir, et l'énoncé est réfuté par l'inspection de la région. Les énoncés de base sont de cette forme." },
          ],
        },
        {
          b: "p",
          t: "Les deux premières formes sont liées par la négation : nier « il existe un corbeau non noir », c'est affirmer « tous les corbeaux sont noirs ». Une loi s'exprime donc comme une **interdiction** : « il n'existe pas de corbeau non noir ». C'est la dualité des quantificateurs, expliquée dans « Les quantificateurs » (logique « Logique des prédicats »).",
        },
        {
          b: "ex",
          titre: "Une loi dit ce qui ne se produit pas",
          t: "« Une pierre abandonnée à elle-même ne remonte pas une pente : il faudrait une force supérieure à celle de la gravité. » Cet énoncé exclut un type d'événements ; son contenu empirique est l'ensemble de ce qu'il interdit, et on le réfute en montrant un événement interdit. Une source présente l'exemple en ajoutant que « la science dit qu'il n'y a pas de réel sans gravité » ; la formule est trop forte et ne résulte pas de l'exemple. Il suffit de lire : *dans les conditions décrites, aucune pierre ne remonte spontanément*.",
        },
        {
          b: "ex",
          titre: "Première limite : des propositions qui ont un sens sans être réfutables",
          t: "Dans un exposé d'épistémologie de l'enseignement des sciences (Riopel, d'après Jarroson), la première limite du critère de Popper est celle-ci : « il existe des hommes immortels » est une proposition qui a un sens, qu'on vérifierait en exhibant un immortel, mais qu'aucune observation finie ne réfute (il faudrait tuer tous les hommes, y compris ceux à venir). La réponse de Riopel : on se borne aux théories réfutables. Retiens la leçon logique, qui rejoint le tableau précédent : un énoncé existentiel illimité est vérifiable mais non falsifiable, tandis que sa négation, un énoncé universel, est falsifiable mais non vérifiable. Les probabilités et les hypothèses statistiques posent une difficulté voisine, étudiée dans « Induction, abduction, confirmation et probabilité ».",
        },
        {
          b: "h",
          t: "Quatre épreuves pour une théorie",
        },
        {
          b: "p",
          t: "Il serait faux de réduire Popper à la seule falsification. Au début de la *Logique de la découverte* (chap. I), il distingue quatre manières de mettre une théorie à l'épreuve, dont la dernière seulement est empirique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Cohérence interne** : comparer logiquement entre elles les conclusions de la théorie, pour voir si le système est exempt de contradictions.",
            "**Forme logique** : chercher si la théorie est empirique ou si elle est, par exemple, tautologique (une théorie qui ne peut jamais être contredite ne dit rien).",
            "**Comparaison avec d'autres théories** : la théorie, si elle survivait aux épreuves, serait-elle un progrès scientifique par rapport aux autres ?",
            "**Applications empiriques** : mettre à l'épreuve les conclusions par des observations et des expériences.",
          ],
        },
        {
          b: "p",
          t: "Cette liste compte pour la suite. Le critère de Panis, qui juge une position sur toutes ses prétentions (cohérence, adéquation aux faits, comparaison avec les rivales), est plus proche de ces quatre épreuves que de la falsification seule ; et la comparaison des théories (troisième épreuve) est le point où les critiques de Lakatos et de Kuhn rejoindront Popper.",
        },
        {
          b: "h",
          t: "Axiomatiser pour mieux tester",
        },
        {
          b: "p",
          t: "Popper estime qu'une théorie présentée comme un système axiomatique est plus facile à éprouver : ses conséquences se déduisent et peuvent être contredites, et l'on repère les axiomes à modifier lorsqu'une conséquence échoue (chap. III). Il demande d'ailleurs qu'un tel système soit non contradictoire et que ses axiomes soient indépendants. Panis renvoie ici à Robert Blanché, *L'axiomatique* (1955). La notion de système axiomatique est étudiée pour elle-même dans « Les systèmes axiomatiques » (logique « Logique propositionnelle »). Le gain est celui de la déduction en général : rendre les présupposés explicites et la critique plus aisée (voir « Justifier une thèse : de la preuve à la démonstration dialectique »).",
        },
        {
          b: "h",
          t: "Découverte et justification",
        },
        {
          b: "def",
          titre: "contexte de la découverte et contexte de la justification",
          t: [
            "La distinction, popularisée par Hans Reichenbach (*Experience and Prediction*, 1938), sépare **comment une idée vient** (affaire de psychologie, de sociologie, d'histoire : c'est le *contexte de la découverte*) et **comment on la justifie** (affaire de logique et de preuves : le *contexte de la justification*).",
            "Les positivistes logiques tenaient que seul le second relève de la philosophie, dont la tâche est l'analyse logique du langage de la science. Popper en fait un usage voisin : il écarte le « psychologisme » et ne s'occupe que de la manière dont une théorie, d'où qu'elle vienne, se contrôle. La distinction a été progressivement abandonnée en philosophie des sciences, notamment à la suite de Norwood Russell Hanson (1958) et de Thomas Kuhn, pour qui l'histoire et la psychologie de la recherche ne sont pas étrangères à sa rationalité.",
          ],
        },
        {
          b: "p",
          t: "Cette distinction éclaire la suite : la question de Popper est normative (quand une théorie mérite-t-elle d'être retenue ?), celle de ses critiques est souvent descriptive (comment les savants décident-ils ?). Panis la reprend : voir plus bas, « Le statut du critère de préférence ». Pour la théorie générale de la justification, voir le chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve » du domaine « Théorie de la connaissance ».",
        },
        {
          b: "retenir",
          t: [
            "Pour Popper, une théorie est une **conjecture** : elle ne se prouve jamais, elle se met à l'épreuve.",
            "**Asymétrie** : un cas contraire réfute une loi universelle (modus tollens, valide) ; des cas favorables ne la prouvent pas (affirmation du conséquent, invalide).",
            "Une théorie **falsifiable** est une théorie qui a des conséquences observables possibles qui la contrediraient ; on dit **corroborée**, et non confirmée, celle qui y a résisté.",
            "Un énoncé existentiel pur est vérifiable mais non falsifiable ; sa négation, universelle, est falsifiable mais non vérifiable. Les lois sont des **interdits**.",
            "Popper distingue **quatre épreuves** : cohérence interne, forme logique, comparaison avec d'autres théories, applications empiriques.",
          ],
        },
      ],
    },
    {
      id: "demarcation",
      titre: "Le problème de la démarcation et la pseudo-science",
      blocs: [
        {
          b: "p",
          t: "Qu'est-ce qui fait qu'un discours est scientifique ? On ne peut répondre en disant simplement qu'il est *vrai* : la physique de Newton est scientifique et on la sait inexacte, alors qu'une fiction peut décrire fidèlement un événement réel sans être une science. Distinguer la science de ce qui n'en est pas, c'est le **problème de la démarcation** (en allemand *Abgrenzung*).",
        },
        {
          b: "def",
          titre: "problème de la démarcation",
          t: "Le **problème de la démarcation** est la recherche d'un critère qui sépare les théories scientifiques (empiriques) des théories qui ne le sont pas : mathématiques et logique, métaphysique, mais aussi pseudo-sciences, idéologies, impostures. Un tel critère ne dit pas si une théorie est vraie ni si elle est acceptable : il dit à quelle espèce de discours elle appartient.",
        },
        {
          b: "p",
          t: "Panis note un préalable : les simples définitions de « connaissance » et d'« opinion » ne suffisent pas à distinguer connaissance et pseudo-connaissance, science et pseudo-science, escroquerie ou idéologie. Le critère de la reconnaissance par la communauté ne suffit pas non plus, puisque la communauté peut se tromper. Il faut un critère propre. Les épistémologues proposent alors qu'une théorie scientifique est une théorie dont la **validité peut être contrôlée** ; la scientificité se définit donc, en partie, à partir des critères de validité.",
        },
        {
          b: "rem",
          titre: "Scientificité et validité : liées, non confondues",
          t: "Un discours scientifique peut être faux : la physique de Newton, qui suppose un espace plat, est scientifique et pourtant invalidée par la relativité générale. Inversement, une fiction (des énoncés sans argument et sans prétention à la validité) peut dire vrai, et les paroles d'un fou, qui ne satisfont aucune des exigences de la validité, sont difficilement tenues pour scientifiques. Retiens donc deux questions distinctes : *ce discours est-il scientifique ?* et *est-il valide ?* Elles se recoupent (on contrôle la validité d'une théorie scientifique) sans se confondre. La section « Scientificité en degrés : confrontation des positions concurrentes » y revient (« Deux axes : scientificité et validité »).",
        },
        {
          b: "h",
          t: "Origine : 1919 et les trois théories",
        },
        {
          b: "histoire",
          titre: "Einstein, Marx, Freud, Adler",
          t: [
            "Popper raconte (*Conjectures et réfutations*, chap. 1) que le problème lui est venu en 1919, alors qu'il était adolescent, au moment où l'on discutait à Vienne de quatre théories : celle d'Einstein, celle de Marx sur l'histoire, la psychanalyse de Freud et la « psychologie individuelle » d'Adler. L'éclipse de Soleil du 29 mai 1919, dont les observations devaient dire si la lumière des étoiles est déviée comme le prévoyait la relativité générale, fut pour lui un modèle : Einstein avait pris un risque, puisque l'observation pouvait contredire sa théorie.",
            "Les trois autres théories lui parurent au contraire s'adapter à n'importe quelle observation. Il donne un exemple devenu célèbre : un homme qui jette un enfant à l'eau, un autre qui se sacrifie pour le sauver. Freud explique le premier par un refoulement, le second par une sublimation ; Adler explique les deux par un sentiment d'infériorité. Aucun comportement imaginable ne les gêne, et c'est, dit Popper, ce qui devrait nous inquiéter.",
          ],
        },
        {
          b: "h",
          t: "Le critère : la falsifiabilité",
        },
        {
          b: "def",
          titre: "critère de démarcation de Popper",
          t: "Selon Popper, est **scientifique** une théorie **falsifiable** : on peut concevoir un énoncé d'observation qui la contredit, directement ou par ses conséquences. Une théorie qui ne peut être contredite par aucune observation possible n'est pas empirique. Le critère porte sur la *forme* de la théorie, non sur son contenu ni sur sa vérité.",
        },
        {
          b: "p",
          t: "Pour que le critère opère, la théorie doit dire quelque chose de ce qui *ne* doit *pas* arriver. Voici la reconstruction usuelle de l'argument.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une théorie est scientifique si et seulement si elle est falsifiable (critère de démarcation).",
            "La psychanalyse (selon Popper) et le matérialisme historique dans son usage tardif s'adaptent à tout fait observable : aucun fait n'est incompatible avec elles.",
            "Donc elles ne sont pas falsifiables.",
            "Donc elles ne sont pas scientifiques.",
          ],
        },
        {
          b: "piege",
          titre: "Condition nécessaire, ou nécessaire et suffisante ?",
          t: "Certains manuels écrivent : « scientifique implique falsifiable ». Ce n'est qu'une moitié du critère (la falsifiabilité serait une condition nécessaire). Popper en fait le critère complet : est empirique, donc scientifique, ce qui est falsifiable, et seulement cela. L'autre sens est le plus discuté (voir plus bas, « Les limites de la démarcation : un critère trop étroit et trop large »), mais il faut savoir que c'est celui de Popper. Retiens aussi que le critère est un critère de *statut*, non de *sens* : voir ci-dessous.",
        },
        {
          b: "h",
          t: "Ce que la démarcation n'est pas : un critère de signification",
        },
        {
          b: "p",
          t: "Le Cercle de Vienne proposait un critère de **signification** : un énoncé n'a de sens que s'il est vérifiable, et la métaphysique est un non-sens (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants », section sur le positivisme logique). Popper refuse cette identification. La falsifiabilité sépare les sciences empiriques des autres systèmes d'énoncés, mais ceux-ci ne sont pas privés de sens : une proposition métaphysique peut être riche, féconde, voire vraie. Il lui arrive de parler de « programmes métaphysiques de recherche », qui orientent des théories scientifiques sans en être (l'atomisme en est un exemple). Il avait d'ailleurs jugé un temps la théorie de l'évolution par sélection naturelle non testable, donc de ce type, avant de revenir sur ce jugement en 1978.",
        },
        {
          b: "rem",
          titre: "Démarcation et pseudo-science : un glissement de sens ?",
          t: "Panis interprète le problème de la démarcation, chez Popper, comme celui de séparer les sciences empiriques des systèmes logiques et mathématiques, et des systèmes « métaphysiques », au contenu informatif non empirique (*Logique de la découverte*, chap. I). La distinction entre science et **pseudo-science** au sens d'escroquerie ou de fausse science, elle, serait le fruit d'une généralisation plus tardive (*Conjectures et réfutations*, chap. 8 ; *La connaissance objective* ; *La quête inachevée*). Popper raconte lui-même l'épisode de 1919 comme point de départ ; on peut donc lire les deux usages comme deux faces d'un même problème. Dans *La connaissance objective*, il range encore la métaphysique parmi les pseudo-sciences : le mot n'a pas chez lui la valeur d'insulte que lui donne le langage courant.",
        },
        {
          b: "p",
          t: "Dans l'histoire de la philosophie, l'emploi du mot est ancien. Kant, dans les *Prolégomènes* (1783), oppose déjà la chimie à l'alchimie, l'astronomie à l'astrologie, et la métaphysique critique à la métaphysique dogmatique (d'après Panis). Le critère de Popper précise ce que ces oppositions tiennent d'une intuition : la science ouvre ses énoncés à l'épreuve.",
        },
        {
          b: "h",
          t: "Vérifier est trop facile : le risque pris",
        },
        {
          b: "p",
          t: "Pourquoi préférer la falsifiabilité à la vérifiabilité ? Parce que vérifier ne coûte rien. Une théorie fausse peut s'accorder avec de très nombreuses observations : le système de Ptolémée est faux et reproduit pourtant les positions des planètes. Les prédictions des astrologues sont si vagues qu'elles sont toujours « vérifiées » : « vous traverserez une période de changements » se vérifie dans toute vie. L'intérêt d'une théorie tient à ce qu'elle *interdit*.",
        },
        {
          b: "ex",
          titre: "Deux prédictions",
          t: [
            "*« Cette semaine, une rencontre importante vous attend. »* Presque tout événement peut passer pour tel : la prédiction n'exclut rien.",
            "*« Au bord du Soleil, la lumière d'une étoile sera déviée d'environ 1,75 seconde d'arc, et non de 0,87 comme le prévoyait le calcul newtonien. »* La prédiction exclut toutes les autres valeurs, et elle a pu échouer : elle prend un risque. Les observations de 1919 en ont été l'épreuve (voir « Faillibilisme et histoire des réfutations » pour la discussion de leur précision).",
          ],
        },
        {
          b: "p",
          t: "La conséquence est un critère de *préférence* entre théories falsifiables : parmi celles qu'on n'a pas réfutées, est préférable celle qui s'expose le plus à la réfutation (lois plus générales, prédictions plus précises, descriptions plus détaillées : elle interdit davantage) et qui a été corroborée (*Logique de la découverte*, chap. VI). D'où une conclusion paradoxale que Panis relève : *plus une théorie est improbable, plus elle vaut*, puisque une théorie qui dit beaucoup a peu de chances d'être vraie par hasard. Ce point, qui oppose la logique de Popper à celle de la probabilité, est expliqué dans « Induction, abduction, confirmation et probabilité » (section « Pourquoi plus probable ne veut pas dire meilleur »).",
        },
        {
          b: "h",
          t: "Des degrés de falsifiabilité",
        },
        {
          b: "p",
          t: "Selon Popper, il y a rupture entre ce qui est falsifiable et ce qui ne l'est pas, mais plusieurs *degrés* parmi les théories falsifiables : certaines prennent plus de risques que d'autres (*Conjectures et réfutations*). Une théorie est d'autant plus scientifique qu'elle explicite elle-même ses conditions de falsification. Le chapitre « Faillibilisme et histoire des réfutations » donne le cas modèle (la déviation et le décalage vers le rouge d'Einstein) et la règle générale de Popper : dire à l'avance quels faits on tiendrait pour des réfutations.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Non falsifiable", t: "Aucun énoncé d'observation concevable ne la contredit (« tout est changement », « tout est dialectique »)." },
            { titre: "Peu falsifiable", t: "Elle interdit peu de choses, ou de façon vague : ses prédictions se plient à presque tous les résultats." },
            { titre: "Très falsifiable", t: "Elle interdit beaucoup, avec précision : un résultat très particulier la réfute." },
          ],
        },
        {
          b: "ex",
          titre: "Un test de la relativité restreinte",
          t: "La question à se poser est : *la théorie prédit-elle un énoncé observable qui peut la contredire ?* La relativité restreinte annonce que deux horloges identiques en mouvement relatif, plongées dans les mêmes conditions de fonctionnement, ne mesurent pas la même durée pour un même processus (la durée de vie des particules instables en mouvement, par exemple, est allongée). Si l'on observait dans les mêmes conditions des durées égales, la théorie serait réfutée. Elle est donc falsifiable, donc scientifique, et on tient aujourd'hui pour corroborées ses prédictions de cet ordre.",
        },
        {
          b: "h",
          t: "Falsifiable n'est pas falsifié",
        },
        {
          b: "def",
          titre: "falsifiabilité et falsification",
          t: [
            "La **falsifiabilité** est un critère de *scientificité* : la théorie peut être contredite par un énoncé de base concevable. La **falsification** est un critère de *validité* ou d'acceptation rationnelle : la théorie *a été* contredite, par un effet reproductible qu'on a accepté comme tel (Popper, *Logique de la découverte*, chap. IV). Un événement isolé, qu'on ne sait pas reproduire, ne falsifie pas.",
            "Ptolémée est falsifiable, donc scientifique, mais n'est plus rationnellement acceptable ; un système sans falsifiabilité n'est pas non plus acceptable *scientifiquement*, même si aucun fait ne le contredit.",
          ],
        },
        {
          b: "retenir",
          titre: "Quatre propositions à ne pas confondre",
          t: [
            "Falsifiable ne veut pas dire acceptable (Ptolémée est falsifiable et falsifié).",
            "Non falsifié ne veut pas dire scientifique : une théorie qui ne dit rien n'est jamais contredite.",
            "Falsifiable ne veut pas dire faux, ni non falsifiable dénué de sens.",
            "Dans l'ordre historique, Popper a d'abord conçu le critère de démarcation, puis ses critères de validité (falsification, corroboration, vérisimilitude) ; mais dans l'ordre *logique*, la démarcation dépend de la validité : il faut savoir ce qu'on contrôle avant de dire ce qui est contrôlable (*La quête inachevée*, d'après Panis).",
          ],
        },
        {
          b: "h",
          t: "Trois façons d'immuniser une théorie",
        },
        {
          b: "p",
          t: "Reste à savoir *comment* une théorie échappe en fait à la réfutation. Popper et ses commentateurs relèvent trois manières, qui sont des fautes de méthode au sens du critère : elles excluent d'avance la falsification.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Le vague", t: "Des énoncés si imprécis que tout résultat s'y accorde : les horoscopes, les formules du type « tout obéit au yin et au yang ». Ce qui ne dit rien de précis ne risque rien." },
            { titre: "2. L'objet déclaré ambivalent", t: "On postule que l'objet étudié se manifeste par une chose *et par son contraire* : tout comportement, quel qu'il soit, confirme la théorie. C'est le procédé que Popper reproche à Freud et à Adler dans l'exemple de l'enfant à l'eau." },
            { titre: "3. Les hypothèses ad hoc sans limite", t: "À chaque fait contraire, on ajoute une hypothèse qui l'absorbe. Popper en fait le sort de la théorie marxiste de l'histoire : d'abord testable (elle annonçait la révolution dans les pays industrialisés), elle fut réfutée, puis protégée par des réinterprétations qui lui ôtèrent son contenu. Voir la section suivante." },
          ],
        },
        {
          b: "p",
          t: "À ces trois moyens, un enseignant d'épistémologie en ajoute un quatrième, voisin du troisième : **l'ajustement après coup**. Une théorie qui « explique tout » parce qu'on l'ajuste *a posteriori* à chaque observation n'a pas de force : ce qui compte, c'est qu'elle fasse au moins une prédiction, et que celle-ci porte sur une expérience *nouvelle* dont le résultat n'est pas encore connu avec précision, de sorte qu'elle puisse échouer (Riopel, lisant Popper). L'ajustement a posteriori ne passe pas ce critère, d'où une conclusion qui heurte l'intuition courante : une théorie qui explique tout n'est pas la meilleure, c'est la moins informative.",
        },
        {
          b: "rem",
          titre: "S'immuniser est une objection, non un simple défaut de style",
          t: "Le manque de « scientificité » au sens de Popper (la tendance à s'immuniser contre la critique) constitue une **objection pertinente** à une position, à la manière d'une imprécision (Popper, *Logique de la découverte*, chap. I). Le stratagème est étudié comme sophisme dans « Les sophismes : les reconnaître, y répondre » (section sur l'immunisation) et l'objection comme telle dans « Justifier une thèse : de la preuve à la démonstration dialectique ».",
        },
        {
          b: "h",
          t: "Équité envers les théories visées",
        },
        {
          b: "p",
          t: "La critique de Popper a été discutée par ceux qui jugent qu'elle vise de travers. Le philosophe Adolf Grünbaum soutient que la psychanalyse n'est pas irréfutable : elle fait des prédictions que des travaux cliniques ont pu contredire, de sorte qu'elle est falsifiable, et plutôt mal corroborée. L'astrologie, de son côté, a été mise à l'épreuve : dans un test en double aveugle publié dans *Nature* en 1985 (Shawn Carlson), des astrologues n'ont pas su associer des thèmes de naissance à des profils de personnalité mieux que par hasard. Quand elle prend un risque, l'astrologie est donc falsifiable, et réfutée ; c'est quand elle se réfugie dans le vague qu'elle est immunisée. Popper lui-même ne tient pas ces théories pour sans valeur : un discours non scientifique n'est pas pour autant négligeable, et la psychanalyse, dit-il, peut contenir des éléments appelés à entrer dans une psychologie scientifique (*Conjectures et réfutations*).",
        },
        {
          b: "p",
          t: "Kuhn, lui, conteste que l'astrologie soit écartée par le critère de Popper : elle faisait des prédictions testables qui échouaient souvent, et si l'on s'en tient à la réfutation, elle devrait compter comme une science mal réussie. Ce qui lui manque, selon Kuhn, c'est une tradition de résolution d'énigmes qui permettrait de tirer des leçons de ses échecs (*La logique de la découverte ou la psychologie de la recherche ?*, 1970). Cette objection ouvre la section « Objections de Lakatos, de Kuhn et de Watkins ».",
        },
        {
          b: "h",
          t: "Les limites de la démarcation : un critère trop étroit et trop large",
        },
        {
          b: "p",
          t: "Deux difficultés sont classiques. Le critère est **trop étroit** : il exclut des énoncés qui ont un sens et une valeur de connaissance, mais ne sont pas réfutables par l'observation (les énoncés existentiels purs, les mathématiques, certains énoncés de la logique), et il rend problématique le statut de théories qu'on voudrait scientifiques mais difficilement testables (la théorie probabiliste, la théorie des cordes dont le chapitre « Faillibilisme et histoire des réfutations » examine le cas avec les critiques de Smolin). Il est **trop large** : il admet des théories absurdes, pourvu qu'elles soient réfutables (voir « Scientificité en degrés : confrontation des positions concurrentes »).",
        },
        {
          b: "retenir",
          t: [
            "La **démarcation** sépare les théories empiriques des autres ; elle est un critère de statut, non de sens ni de vérité.",
            "Popper : est scientifique une théorie **falsifiable** ; il y a **rupture** entre falsifiable et non falsifiable, mais des **degrés** de falsifiabilité (plus elle interdit, plus elle dit).",
            "**Falsifiabilité** (critère de scientificité) et **falsification** (critère de validité) sont distinctes.",
            "Trois façons de s'immuniser : le vague, l'objet ambivalent, les hypothèses ad hoc ; on y joint l'ajustement après coup.",
            "Les critiques de la démarcation (Kuhn, Grünbaum) rappellent que les théories visées par Popper peuvent être falsifiables, et que le critère ne dit pas tout du statut scientifique.",
          ],
        },
      ],
    },
    {
      id: "ad-hoc",
      titre: "Falsificationnisme sophistiqué et modifications ad hoc",
      blocs: [
        {
          b: "p",
          t: "L'asymétrie entre vérifier et réfuter est logique : elle suppose qu'une observation contraire *oblige* à abandonner la théorie. Or, dans la pratique, on peut presque toujours sauver une théorie en modifiant quelque chose d'autre, et un falsificationnisme qui l'ignorerait serait **naïf**. Cette section montre comment Popper, puis ses successeurs, ont tenté de répondre, et ce qu'il en coûte à l'élégance logique de la méthode.",
        },
        {
          b: "h",
          t: "Les stratagèmes conventionnalistes",
        },
        {
          b: "p",
          t: "Popper discute (*Logique de la découverte*, chap. IV) l'objection des **conventionnalistes**, dont Henri Poincaré et Pierre Duhem : aucun système théorique n'est jamais définitivement falsifié, car on peut toujours le sauver. Il en énumère les procédés : introduire une hypothèse ad hoc, modifier les définitions des termes de la théorie, mettre en doute la compétence ou la bonne foi de l'expérimentateur dont le résultat gêne. Hempel, dans ses *Éléments d'épistémologie*, avait donné le même constat. Popper ne conteste pas que ces manœuvres soient *logiquement* possibles ; il conclut que la falsification n'est pas une affaire de pure logique et qu'elle demande des **règles de méthode** : on décide de ne pas y recourir.",
        },
        {
          b: "def",
          titre: "hypothèse ad hoc",
          t: [
            "Une hypothèse est **ad hoc** (en latin : « pour cela ») quand on l'ajoute à une théorie *uniquement* pour la sauver d'une réfutation, sans qu'elle puisse être testée indépendamment du cas qu'elle doit sauver. Le critère de Popper : une modification est acceptable si elle *augmente* la falsifiabilité du système, c'est-à-dire s'il en découle de nouvelles conséquences testables, et inacceptable si elle la diminue ou la laisse inchangée.",
            "Le mot a, en épistémologie, un sens péjoratif. Dans la langue courante (et dans le vocabulaire de métaphysique moderne de Jean Alphonse, 2004, pour qui l'**adhocité** est le caractère de ce qui est adéquat à sa fin), on parle d'une commission *ad hoc* sans reproche aucun ; ne confonds pas les deux emplois. Le chapitre « Évaluer un argument » (logique « Argumentation formelle ») définit l'hypothèse ad hoc d'un point de vue argumentatif.",
          ],
        },
        {
          b: "h",
          t: "Trois cas pour apprendre à les distinguer",
        },
        {
          b: "ex",
          titre: "Les cratères de la Lune : une modification ad hoc",
          t: "Galilée voit des montagnes et des cratères sur la Lune. C'est une menace pour la thèse aristotélicienne selon laquelle les corps célestes sont des sphères parfaites. Un aristotélicien sauve sa thèse en supposant que les creux sont comblés par une substance transparente et indétectable, qui rend la Lune parfaitement ronde. L'hypothèse n'a aucune conséquence testable en dehors du cas qu'elle sauve : on ne peut ni voir ni détecter la substance. Elle est ad hoc (cas rapporté par Chalmers).",
        },
        {
          b: "ex",
          titre: "Uranus et Neptune : une hypothèse qui n'est pas ad hoc",
          t: [
            "L'orbite d'Uranus s'écarte de la prédiction newtonienne. Urbain Le Verrier et John Couch Adams proposent qu'une planète inconnue la perturbe ; Johann Galle la découvre en 1846, à l'endroit calculé. L'hypothèse était *testable indépendamment* : on savait où pointer la lunette. Elle ne sauvait pas la théorie par un artifice, elle avait une conséquence nouvelle qui pouvait échouer, et elle a même renforcé la théorie de Newton. Pour la comparaison avec l'échec de Vulcain, proposé pour Mercure, voir « Évaluer un argument » (section « Neptune réussit, Vulcain échoue »).",
            "*Exercice mental.* Pour sauver Newton après l'écart d'Uranus, on aurait pu dire : « la gravité cesse de s'appliquer à Uranus ». C'est ad hoc : cette hypothèse n'a aucune conséquence testable en dehors du cas à sauver.",
          ],
        },
        {
          b: "ex",
          titre: "Le cygne noir australien : une prémisse cachée",
          t: [
            "Un défenseur de « tous les cygnes sont blancs » peut dire que l'oiseau noir d'Australie n'est pas un cygne (c'est une « autre espèce »), ou qu'il est « malade ». On a changé la *définition* du cygne ou ajouté une hypothèse sur l'individu : dans les deux cas, on conserve la généralisation en sacrifiant une prémisse que l'argument de réfutation contenait sans la dire : **« ceci est un cygne »**.",
            "Si la couleur noire fait partie de la définition de « non-cygne », la généralisation devient vraie par construction et ne dit plus rien du monde : elle a perdu son contenu empirique. C'est le stratagème de la *modification des définitions*.",
          ],
        },
        {
          b: "p",
          t: "Pour juger une modification, trois questions suffisent.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "A-t-elle des conséquences testables **autres** que le cas qu'elle doit sauver ?",
            "Ces conséquences ont-elles été effectivement mises à l'épreuve, ou le pourraient-elles ?",
            "Qu'ont-elles montré ?",
          ],
        },
        {
          b: "h",
          t: "Lakatos : trois sens d'« ad hoc »",
        },
        {
          b: "p",
          t: "Imre Lakatos (1922-1974) distingue plusieurs sens d'*ad hoc* (« Falsification and the Methodology of Scientific Research Programmes », 1970 ; traduit dans *Histoire et méthodologie des sciences*). Il les numérote.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ad hoc 1", t: "La nouvelle théorie n'a **aucun excédent** de contenu empirique sur la précédente : elle ne prédit rien de plus. C'est le cas des cratères." },
            { titre: "Ad hoc 2", t: "Elle a un excédent de contenu, mais **aucune** de ses prédictions n'a été corroborée. L'hypothèse est testable, mais n'a pas encore tenu ses promesses." },
            { titre: "Ad hoc 3", t: "Elle n'est ad hoc ni 1 ni 2, mais elle a été fabriquée de façon contraire à l'**esprit** du programme de recherche (à son heuristique positive) : un rapiéçage, non un développement. La notion de programme est expliquée dans « Progrès, vérisimilitude et démonstration dialectique »." },
          ],
        },
        {
          b: "h",
          t: "Le falsificationnisme sophistiqué",
        },
        {
          b: "def",
          titre: "falsificationnisme sophistiqué",
          t: [
            "Le **falsificationnisme sophistiqué** (terme de Lakatos, repris par Chalmers) est la version de la méthode qui **rejette les modifications ad hoc** et qui apprécie différemment les épreuves : les falsifications de théories *prudentes* et les confirmations (corroborations) de théories *audacieuses* sont les plus instructives. Une théorie est audacieuse quand elle prédit ce qui est improbable, au regard du savoir de l'époque ; elle est prudente quand elle prédit ce qui était déjà attendu. Audace et prudence sont donc **relatives à l'état des connaissances** : l'histoire entre dans le critère.",
            "Le **falsificationnisme naïf**, lui, croit qu'une observation contraire suffit à rejeter une théorie. Lakatos soutient que la pensée de Popper contient les deux versions, sans toujours les distinguer.",
          ],
        },
        {
          b: "p",
          t: "Le coût de cette sophistication est clair : le falsificationnisme perd sa belle simplicité *purement logique*. Savoir si une modification est ad hoc, si une prédiction était improbable, suppose de connaître l'état de la science et ce qui était attendu. Il n'y a pas d'algorithme pour trancher, il faut un jugement. Cela rapproche la méthode de Popper de ce que ses critiques (Lakatos, Kuhn) décrivent par l'histoire.",
        },
        {
          b: "h",
          t: "Ajourner une anomalie n'est pas sauver une théorie",
        },
        {
          b: "p",
          t: "Pour ne pas conclure que toute persévérance est suspecte, il faut distinguer. Le sauvetage ad hoc est un sophisme quand l'hypothèse ajoutée n'est pas testable indépendamment. Mais maintenir une théorie face à une anomalie peut être *rationnel*, quand on suppose que l'erreur vient d'une hypothèse auxiliaire encore mal connue et qu'aucune théorie rivale meilleure n'est disponible.",
        },
        {
          b: "def",
          titre: "ajournement d'une anomalie",
          t: "**Ajourner** une anomalie, c'est la ranger parmi les problèmes à résoudre plus tard sans abandonner la théorie. Lakatos l'explique par l'**heuristique positive** d'un programme : le programme contient des directives qui permettront, le moment venu, de traiter l'anomalie.",
        },
        {
          b: "ex",
          titre: "Mendel et Bohr",
          t: [
            "Mendel, après ses pois (1866), ne put expliquer les résultats de ses croisements d'épervières (*Hieracium*), qui ne suivaient pas ses lois ; on y reconnaîtra plus tard une reproduction sans fécondation (l'apomixie). Il garda ses lois pour les pois. L'« exception » était un problème à traiter, non une réfutation.",
            "Le modèle de l'atome de Bohr (1913) ignorait la structure fine des raies de l'hydrogène, déjà observée par Michelson en 1891 ; elle sera expliquée plus tard (Sommerfeld, 1916) dans le prolongement du même programme.",
          ],
        },
        {
          b: "p",
          t: "L'ajournement est rationnel tant qu'il n'est pas éternel et qu'il est compensé par des succès ailleurs : on retrouve ici la critique historique de la falsification (section « Objections de Lakatos, de Kuhn et de Watkins ») et l'examen détaillé des raisons de garder une position réfutée (section « Les limites du critère »). Panis observe que ce contrepoint appelle une réponse à l'objection des hypothèses ad hoc contre son propre critère, qu'on trouvera dans la section « Le critère de Panis ».",
        },
        {
          b: "retenir",
          t: [
            "Le modus tollens n'oblige pas à abandonner la théorie : on peut la sauver (hypothèse ad hoc, redéfinition, mise en doute de l'expérience).",
            "Popper répond par des **règles de méthode** : une modification doit augmenter la falsifiabilité. Lakatos distingue **ad hoc 1, 2 et 3**.",
            "Une hypothèse est légitime quand elle est **testable indépendamment** (Neptune) ; elle est ad hoc quand elle ne l'est pas (la substance qui comble les cratères).",
            "Le **falsificationnisme sophistiqué** rejette l'ad hoc et pèse audace et prudence selon l'état du savoir : il perd l'élégance purement logique du modus tollens.",
            "**Ajourner** une anomalie n'est pas sauver ad hoc : c'est rationnel quand le programme progresse par ailleurs.",
          ],
        },
      ],
    },
    {
      id: "duhem-quine",
      titre: "Duhem-Quine : holisme et sous-détermination",
      blocs: [
        {
          b: "p",
          t: "Même sans stratagème ni mauvaise foi, la falsification ne dit pas ce qu'elle réfute. Cette difficulté, la plus profonde que rencontre le critère de Popper, porte le nom de **thèse de Duhem-Quine**. Elle ne fait pas qu'ajouter un obstacle pratique : elle atteint la logique même de la réfutation. Le chapitre « Faillibilisme et histoire des réfutations » en a donné la forme élémentaire (section sur l'expérience cruciale, avec le cas de Foucault) ; le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » l'a annoncée, à propos du holisme de Quine et de la sous-détermination. On la développe ici.",
        },
        {
          b: "h",
          t: "Duhem : on ne teste jamais une hypothèse seule",
        },
        {
          b: "histoire",
          titre: "Pierre Duhem (1861-1916)",
          t: "Physicien, philosophe et historien des sciences français. *La théorie physique, son objet, sa structure* (1906 ; réédité en 1914 avec des appendices) est son livre de philosophie des sciences le plus lu. Duhem y défend une conception de la théorie comme classification économique des lois expérimentales plutôt que comme explication de la réalité cachée (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants », section sur le réalisme et l'instrumentalisme), et y expose l'argument qu'on nomme aujourd'hui sa thèse.",
        },
        {
          b: "def",
          titre: "holisme du test (thèse de Duhem)",
          t: [
            "Le physicien ne soumet jamais à l'expérience une hypothèse isolée, mais tout un ensemble d'hypothèses : la théorie testée, les hypothèses sur les instruments et sur leur fonctionnement, sur le milieu, sur les conditions initiales, les théories dont dépend la lecture des résultats. Quand l'expérience contredit la prévision, elle apprend que **l'une au moins** de ces hypothèses est inacceptable, **sans dire laquelle** (*La théorie physique*, chap. VI).",
            "On appelle **hypothèses auxiliaires** celles qui accompagnent la théorie testée dans la déduction de la conséquence observable.",
          ],
        },
        {
          b: "p",
          t: "Duhem illustre la situation par une comparaison : le physicien ressemble au médecin qui doit juger du fonctionnement d'un organisme entier à partir de ses effets, non à l'horloger qui démonte la montre pièce à pièce. Le physicien ne peut pas « démonter » son dispositif en dehors de l'expérience pour contrôler chaque hypothèse séparément. À la question « laquelle faut-il changer ? », la logique ne répond pas : Duhem renvoie au **bon sens** du physicien, jugement qu'on ne peut réduire à une règle, ce qui fait de lui un adversaire de toute méthode purement algorithmique.",
        },
        {
          b: "p",
          t: "On appelle parfois cette thèse **holisme épistémologique** : le physicien qui rejette l'hypothèse litigieuse suppose implicitement exactes toutes les autres. Duhem ajoute que certaines hypothèses fondamentales fonctionnent comme des **définitions** que nul fait ne contredit, et qu'il est difficile de savoir à l'avance lesquelles (la frontière entre l'analytique et le synthétique est incertaine) ; une proposition indépendante de l'expérience peut ainsi être mise en cause indirectement. Prudence d'attribution : l'idée que certaines hypothèses ne sont que des définitions est celle de Le Roy, de Milhaud et de Poincaré (le conventionnalisme), non de Duhem lui-même, qui la discute. La forme générale, « on ne sait pas quelle prémisse est fausse », se retrouve dans la logique (voir « Réfuter et répondre aux objections »).",
        },
        {
          b: "h",
          t: "La forme logique",
        },
        {
          b: "p",
          t: "Soit $p$ la théorie testée, $q$ et $s$ deux hypothèses auxiliaires (l'instrument est bien réglé ; les conditions initiales sont telles qu'on les a décrites) et $r$ la prédiction observable. La théorie ne prédit $r$ qu'avec les auxiliaires : $(p ∧ q ∧ s) → r$. Voici ce que l'échec de la prédiction autorise à conclure, et ce qu'il n'autorise pas.",
        },
        {
          b: "argument",
          premisses: ["(p ∧ q ∧ s) → r", "¬r"],
          conclusion: "¬p ∨ ¬q ∨ ¬s",
          legende: "Valide : au moins une des trois hypothèses est fausse. C'est tout ce que dit le modus tollens appliqué à une conjonction.",
        },
        {
          b: "argument",
          premisses: ["(p ∧ q ∧ s) → r", "¬r"],
          conclusion: "¬p",
          legende: "Invalide : la théorie peut être vraie si c'est une auxiliaire qui est fausse (contre-modèle : $p$ vrai, $q$ faux, $r$ faux).",
        },
        {
          b: "argument",
          premisses: ["(p ∧ q ∧ s) → r", "¬r", "q", "s"],
          conclusion: "¬p",
          legende: "Valide : *si l'on tient les auxiliaires pour acquises*, la théorie est réfutée. La falsification est donc relative à ce qu'on admet comme *connaissance d'arrière-plan*.",
        },
        {
          b: "p",
          t: "Cette dernière forme montre que la thèse n'interdit pas de falsifier ; elle fait voir que toute falsification repose sur des auxiliaires qu'on *décide* de tenir pour acquises. Le physicien dispose de quatre issues : rejeter la théorie testée, rejeter une auxiliaire, mettre en cause les résultats (l'observation), ou mettre en cause une théorie d'arrière-plan.",
        },
        {
          b: "ex",
          titre: "Des neutrinos plus rapides que la lumière (2011-2012)",
          t: [
            "En septembre 2011, l'expérience OPERA (faisceau de neutrinos du CERN vers le Gran Sasso, sur environ 730 kilomètres) annonce que les neutrinos arrivent environ soixante nanosecondes plus tôt que la lumière : ils iraient plus vite qu'elle. Si l'on traitait ce résultat comme une falsification naïve, la relativité serait réfutée.",
            "Les physiciens ont raisonné comme Duhem le décrit : ils ont d'abord cherché du côté des auxiliaires (la synchronisation des horloges, le temps de trajet des signaux, la géométrie), parce que la relativité avait été confirmée par d'innombrables épreuves. Début 2012, l'équipe a trouvé deux défauts de mesure, dont un connecteur de fibre optique mal serré ; après correction, l'écart disparaissait. L'enseignement : rien, dans la logique, ne désignait l'auxiliaire en cause, et c'est la connaissance d'arrière-plan qui a guidé l'enquête.",
          ],
        },
        {
          b: "h",
          t: "Quine : le holisme généralisé",
        },
        {
          b: "p",
          t: "Willard Van Orman Quine (1908-2000) reprend l'idée dans « Les deux dogmes de l'empirisme » (1951, recueilli dans *Du point de vue logique*) et la **radicalise**. Il critique deux dogmes des empiristes logiques : la distinction tranchée entre énoncés analytiques et synthétiques, et le **réductionnisme**, l'idée que chaque énoncé significatif a ses propres conséquences d'expérience, ou son propre « paquet » de conséquences empiriques. Contre ce second dogme, il soutient que nos énoncés ne font face à l'expérience que **comme un corps**, et non un à un.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Duhem : un holisme de physicien", t: "La thèse porte sur les *théories physiques* et leur test. Elle laisse intactes les vérités logiques et mathématiques, et vise à comprendre pourquoi aucune expérience n'est cruciale." },
            { titre: "Quine : un holisme de l'ensemble du savoir", t: "Le tissu de nos croyances (physique, mais aussi mathématiques, logique, énoncés ordinaires) ne touche l'expérience que sur ses bords. Aucun énoncé n'est à l'abri de la révision : devant une expérience contraire, on peut, au prix d'ajustements suffisants ailleurs, conserver n'importe lequel, et même réviser une loi logique (Quine cite le tiers exclu, proposé de réviser pour simplifier la physique quantique)." },
            { titre: "Les freins de Quine", t: "Le holisme n'est pas l'arbitraire : Quine propose une maxime de **moindre mutilation** (*Philosophie de la logique*, 1970), qui demande de réviser ce qui coûte le moins à l'ensemble, et il a lui-même, plus tard, atténué la radicalité de ses formulations de 1951 pour parler d'un holisme modéré." },
          ],
        },
        {
          b: "p",
          t: "Quine étend le holisme à tout le savoir : les conclusions d'une expérience dépendent aussi de la logique, des mathématiques et du sens commun, et il est impossible de dresser à l'avance la liste de toutes les prémisses d'une expérience. Le sens commun est lui-même révisable : la simultanéité de deux événements éloignés, évidente pour lui, a été modifiée par Einstein. Popper en tire une conséquence qu'il admet (*Conjectures et réfutations*) : savoir quel constituant incriminer est affaire de supposition. Pour Hösle, on falsifie rarement des axiomes isolés, mais des théorèmes, c'est-à-dire des conséquences de l'ensemble. L'**expérience cruciale**, qui trancherait seule entre deux théories, est donc impossible en toute rigueur.",
        },
        {
          b: "p",
          t: "On parle de la **thèse de Duhem-Quine** pour l'ensemble (le nom, qui date du milieu du XXe siècle, fait de deux auteurs aux positions distinctes une même thèse). Les conséquences de ce holisme pour l'épistémologie normative sont discutées dans « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » à propos de l'épistémologie naturalisée.",
        },
        {
          b: "h",
          t: "Sous-détermination des théories par les données",
        },
        {
          b: "def",
          titre: "sous-détermination",
          t: [
            "On dit qu'une théorie est **sous-déterminée par les données** lorsque les mêmes observations peuvent être interprétées par des théories **incompatibles entre elles**. Plusieurs théories rivales s'accordent avec toutes les données disponibles ; les données ne désignent pas l'une d'elles.",
            "On distingue une version *faible* (pour l'instant, faute de données, plusieurs théories restent possibles) et une version *forte* (aucune donnée possible, même future, ne départagerait des théories **empiriquement équivalentes** : Quine, « Sur les systèmes du monde empiriquement équivalents », 1975).",
          ],
        },
        {
          b: "ex",
          titre: "Des exemples classiques",
          t: [
            "La chute verticale d'une pierre lâchée du haut d'une tour s'accorde avec la rotation de la Terre comme avec son immobilité (voir « Faillibilisme et histoire des réfutations », section « Un même fait, deux théories : la chute de la pierre »). Duhem note de même que des théories contradictoires sur le mouvement apparent du Soleil ont été bâties à partir des mêmes observations.",
            "La mécanique de Newton ne distingue pas un univers au repos d'un univers animé d'un mouvement rectiligne uniforme : les lois, et toutes les observations qu'on en tire, sont les mêmes. On a là deux « systèmes du monde » incompatibles, empiriquement équivalents.",
          ],
        },
        {
          b: "def",
          titre: "fait pratique, fait théorique (Duhem)",
          t: [
            "Entre ce que l'on constate et le résultat de l'expérience tel que le physicien le formule s'intercale une élaboration intellectuelle complexe (*La théorie physique*, 1906). Duhem distingue le **fait pratique**, l'énoncé d'observation aux contours vagues, décrit « à peu près », et le **fait théorique**, exactement défini. Aucune adéquation stricte n'existe entre eux : un même fait pratique peut correspondre à une infinité de faits théoriques logiquement incompatibles, d'où la sous-détermination de la théorie par l'observation. Panis y voit une disparité distincte de celle entre sensations et énoncés d'observation.",
            "La relation est aussi **réciproque** : un énoncé théorique (« tel fil est traversé par un courant de tant d'ampères ») renvoie à une infinité d'observations possibles, non à un fait unique. Le rapport entre observation et théorie est donc de **plusieurs à plusieurs**.",
          ],
        },
        {
          b: "p",
          t: "Deux illustrations de cette sous-détermination. Les astronomes anciens « sauvent les apparences » par des suppositions sans garantie de vérité, comme le dit déjà saint Thomas dans son commentaire du *Traité du ciel* d'Aristote. Quine (*La poursuite de la vérité*, 1990) oppose un espace infini à corps rigides et un espace sphérique fini où les corps rétrécissent vers le bord : tous deux s'accordent avec toute observation possible, mais l'un contient un terme théorique (le « centre de l'espace ») sans équivalent chez l'autre.",
        },
        {
          b: "rem",
          titre: "Deux thèses à ne pas confondre",
          t: "Le **holisme** dit qu'on ne peut pas assigner l'échec d'une prédiction à une hypothèse précise (difficulté de *blâmer*). La **sous-détermination** dit que les données ne choisissent pas entre des théories rivales (difficulté de *choisir*). Elles se rejoignent : si le blâme est indéterminé, on peut sauver n'importe quelle théorie en retouchant l'ensemble, d'où la possibilité de théories rivales toutes compatibles avec les mêmes données. Mais l'une n'entraîne pas l'autre logiquement. Larry Laudan et Jarrett Leplin (1991) ont d'ailleurs objecté que l'équivalence empirique est relative aux auxiliaires admises à un moment : elle peut disparaître quand ces dernières changent.",
        },
        {
          b: "p",
          t: "La sous-détermination est l'un des arguments classiques contre la **thèse épistémique** du réalisme scientifique (les théories donnent accès à la constitution du monde) : voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants », section sur le réalisme et l'instrumentalisme.",
        },
        {
          b: "h",
          t: "Ce que la thèse change pour Popper",
        },
        {
          b: "p",
          t: "La conséquence immédiate est qu'une **réfutation décisive d'une hypothèse isolée est impossible**, et qu'une expérience n'est jamais, à elle seule, cruciale entre deux hypothèses (voir la section suivante). Les histoires de Neptune et de Mercure en donnent l'exemple. Dans les deux cas, la mécanique de Newton prédit mal une orbite. Dans le premier, on met en cause une auxiliaire (il existe une planète de plus) et la théorie sort renforcée ; dans le second, c'est finalement la théorie elle-même qui est remplacée par la relativité générale. Aucune logique n'indiquait d'avance quelle issue choisir (voir « Évaluer un argument », section « Neptune réussit, Vulcain échoue »).",
        },
        {
          b: "p",
          t: "Popper connaît l'objection : il l'attribue aux conventionnalistes (Poincaré, Duhem). Il répond par la méthode. On distingue la théorie testée de la **connaissance d'arrière-plan** qu'on accepte provisoirement, on exige que les auxiliaires soient elles-mêmes testables indépendamment, et l'on convient de règles contre les modifications ad hoc (voir la section précédente). Panis cite sa concession (*Conjectures et réfutations*) : on ne peut jamais être assuré de mettre en cause l'élément qui convient, mais notre quête ne vise pas la certitude. Lakatos en conclura que seul un falsificationnisme *sophistiqué*, qui juge des suites de théories et non des théories isolées, est défendable.",
        },
        {
          b: "p",
          t: "Dans l'autre sens, certains ont contesté la portée de la thèse. Adolf Grünbaum (années 1960) soutient que, dans des cas précis, on peut isoler logiquement une composante d'un système par des expériences où les autres restent fixées ; la pratique expérimentale (contrôles, variations d'un dispositif à l'autre) montre aussi qu'on met des auxiliaires à l'épreuve les unes après les autres. Le holisme n'est donc pas l'impossibilité de tout test, mais l'absence de test *concluant en droit* isolé.",
        },
        {
          b: "h",
          t: "Deux limites que les manuels attribuent à Popper",
        },
        {
          b: "p",
          t: "Après la limite des énoncés existentiels (section « Popper : conjectures, réfutations, asymétrie vérification/falsification »), un exposé d'épistémologie de l'enseignement des sciences en relève deux autres, liées à la thèse de Duhem et Quine.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Limite 2 : une expérience ne réfute presque jamais une théorie isolée", t: "Faire tomber une bille suppose la mécanique de la chute, mais aussi l'optique qui permet de la voir. Toute expérience met en jeu un réseau de théories. Réponse de Riopel : considérer la science comme un ensemble, ce qui revient à accepter le holisme." },
            { titre: "Limite 3 : on n'est jamais certain de la validité d'une expérience", t: "Toute expérience repose sur la confiance dans les instruments et le protocole : la réfutation elle-même repose sur une **conjecture** (qu'on peut se fier à l'expérience). Riopel y voit la limite la plus profonde ; le constructivisme la reprend pour nier la possibilité de relations objectives (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants », section sur le constructivisme)." },
          ],
        },
        {
          b: "p",
          t: "Cette dernière limite est moins une objection qu'une concession que Popper fait lui-même : ses énoncés de base sont acceptés par décision et sont révisables. Une réfutation est une conjecture de plus, qu'on tient pour solide jusqu'à preuve du contraire ; le faillibilisme (voir « Faillibilisme et histoire des réfutations ») l'assume.",
        },
        {
          b: "retenir",
          t: [
            "**Duhem** : on ne teste jamais une hypothèse isolée, mais un ensemble ; un échec de prédiction montre qu'**au moins une** hypothèse de l'ensemble est fausse, non laquelle.",
            "Forme logique : de $(p ∧ q ∧ s) → r$ et $¬r$, on tire $¬p ∨ ¬q ∨ ¬s$ ; on ne tire $¬p$ qu'en tenant les auxiliaires pour acquises.",
            "**Quine** généralise le holisme à tout le savoir, logique et mathématiques comprises (le « tissu » des croyances), avec la maxime de moindre mutilation.",
            "**Sous-détermination** : des théories incompatibles peuvent s'accorder avec toutes les données ; ce n'est pas le même problème que le holisme.",
            "Pour Popper, la réponse est méthodologique : arrière-plan admis par décision, auxiliaires testables indépendamment, rejet de l'ad hoc.",
          ],
        },
      ],
    },
    {
      id: "lakatos-kuhn-watkins",
      titre: "Objections de Lakatos, de Kuhn et de Watkins",
      blocs: [
        {
          b: "p",
          t: "La thèse de Duhem-Quine est une objection de *logique* : l'échec d'une prédiction ne dit pas ce qui est faux. Une seconde famille d'objections est *historique* : si les savants avaient suivi à la lettre le critère de Popper, l'histoire de la science serait une suite de mauvaises décisions. Les grandes théories seraient mortes à leur naissance. Cette section présente la critique, ses auteurs (Lakatos, Kuhn, Feyerabend) et la réplique de Watkins.",
        },
        {
          b: "h",
          t: "Toute théorie vit avec des problèmes",
        },
        {
          b: "p",
          t: "La première observation est presque banale. Aucune théorie n'a jamais résolu toutes les énigmes qui se posaient à elle. Kuhn le dit (*La structure des révolutions scientifiques*) : il n'y a pas de recherche sans contre-exemples, et si l'impossibilité d'accorder théorie et nature suffisait à rejeter une théorie, toutes les théories devraient toujours être rejetées. Popper l'écrit à sa façon : la science naît dans les problèmes et finit dans les problèmes (*La quête inachevée*). Lakatos répète que les théories sont toujours problématiques.",
        },
        {
          b: "p",
          t: "Feyerabend (*Contre la méthode*, 1975) donne des exemples précis. La théorie de Newton est, à la rigueur, incompatible avec la loi de Galilée sur la chute libre (qui suppose une accélération constante, alors que, chez Newton, elle varie avec la distance au centre de la Terre) et avec les lois de Kepler (les planètes s'attirent entre elles) ; l'optique ondulatoire est incompatible, à la rigueur, avec l'optique géométrique (Duhem l'avait observé). Aucune théorie ne s'accorde avec tous les faits connus, et cette difficulté tient à des mesures très précises et sûres, non à des négligences de méthode. Conséquence : exiger des théories compatibles avec tous les faits ne laisserait *aucune* théorie.",
        },
        {
          b: "p",
          t: "L'objection historique contre le falsificationnisme s'énonce donc ainsi. Une partie des grands progrès scientifiques est incompatible avec lui, puisqu'ils se sont faits *malgré* des falsifications apparentes (les anomalies de l'orbite de Mercure ou de la Lune contre Newton). Il y a de plus une asymétrie douteuse : un rejet « définitif » repose sur une observation qui est elle-même incertaine, et qui suppose une théorie (voir « Faillibilisme et histoire des réfutations », section sur l'observation) ; aucune falsification n'est concluante.",
        },
        {
          b: "ex",
          titre: "Newton et l'« océan d'anomalies »",
          t: "Quand Newton construisit son programme de la gravitation, il se heurtait à de nombreux contre-exemples qu'il avait en partie prévus. Selon Lakatos, son premier modèle (une planète ponctuelle autour d'un Soleil fixe) contredisait sa propre troisième loi ; il le corrigea pas à pas, en conservant le noyau. Pierre Thuillier (*D'Archimède à Einstein*, 1988) tire la leçon : certaines théories sont réfutées au moment même où elles naissent et prospèrent quand même. La formule de Lakatos est que les programmes tenus en haute estime progressent dans un « océan d'anomalies ».",
        },
        {
          b: "ex",
          titre: "Copernic, la relativité générale, la physique quantique",
          t: [
            "Feyerabend soutient que la théorie copernicienne, à l'époque de Galilée, était plus difficile à défendre que l'astronomie de Ptolémée : elle ne reproduisait pas mieux les positions des planètes, ne se passait pas d'épicycles et se heurtait à des objections sérieuses (Tycho Brahe : l'absence de parallaxe des étoiles fixes, qu'on ne mesurera qu'en 1838 avec Bessel ; l'argument de la tour). « En termes stricts, dit-il, on aurait dû la considérer comme réfutée. »",
            "La relativité générale a rencontré dès sa naissance des difficultés qui ne sont pas toutes résolues (la notion de **singularité**, selon Eisenstaedt) ; la physique quantique ne dit pas ce qu'est la matière (particules, vibrations, énergie, pure géométrie), et cette indétermination n'a pas empêché sa fécondité.",
          ],
        },
        {
          b: "rem",
          titre: "Des anomalies qui ne sont pas toutes des désaccords avec l'observation",
          t: "Le calcul infinitésimal a progressé pendant près de deux siècles sur des fondements dont la rigueur faisait défaut (les infiniment petits), avant les travaux de Cauchy et de Weierstrass. La théorie naïve des ensembles a poursuivi son développement malgré ses antinomies (Russell, 1902). L'atome de Bohr (1913) était en désaccord avec l'électrodynamique de Maxwell, et il n'aurait jamais été publié si l'on avait fait de la cohérence avec les théories admises une condition absolue ; les fonctions delta de Dirac, utiles en physique, auraient été interdites jusqu'à la théorie des distributions de Laurent Schwartz (années 1940-1950). Lakatos le relève : une anomalie peut être une contradiction logique, pas seulement une contradiction avec l'observation.",
        },
        {
          b: "h",
          t: "« Nées réfutées » : Lakatos et la réplique de Watkins",
        },
        {
          b: "p",
          t: "Lakatos va plus loin : toute théorie, dit-il, naît réfutée et meurt réfutée. Cette thèse a rencontré l'objection de John Watkins (*Science and Scepticism*, 1984, 8.6) : les théories historiquement citées comme réfutées dès leur naissance ne l'étaient pas, si l'on entend par réfutation une **incompatibilité avec les évidences empiriques admises à l'époque**. Les anomalies relevées étaient pour la plupart des difficultés supposées, ou reconnues plus tard.",
        },
        {
          b: "p",
          t: "Panis juge que même si l'analyse historique de Watkins était exacte, elle repose sur un concept *étroit* de réfutation : il y a d'autres objections que l'incompatibilité empirique (incohérences internes, incompatibilité avec d'autres théories admises, insuffisances). Le désaccord porte donc sur le mot : réfuter strictement (Watkins) ou objecter en un sens large (Lakatos, Panis). Le critère de Panis, étudié plus bas, prend le sens large.",
        },
        {
          b: "h",
          t: "Kuhn : l'anomalie n'est pas la crise",
        },
        {
          b: "p",
          t: "Pour Thomas Kuhn, la science dite *normale* est une activité de résolution d'énigmes à l'intérieur d'un paradigme. Quand une énigme résiste, c'est le plus souvent le chercheur qu'on met en cause, non la théorie : seul le savant est discrédité. Une anomalie isolée ne suffit pas à faire abandonner un paradigme : pour provoquer une **crise**, il faut généralement qu'elle soit « plus qu'une anomalie » (*La structure des révolutions scientifiques*). Le détail de cette théorie est exposé dans « Paradigmes, incommensurabilité et choix des théories » ; on ne retient ici que sa leçon pour la falsification.",
        },
        {
          b: "p",
          t: "Kuhn reproche à Popper de confondre la science normale avec les moments de crise. La mise à l'épreuve d'une théorie n'est pas, le plus souvent, un test de la *théorie* : c'est celui de l'habileté du savant à résoudre une énigme. Le critère de Popper, qui érige en règle ce qui n'arrive qu'en période révolutionnaire, ne décrit pas la pratique ordinaire de la science.",
        },
        {
          b: "h",
          t: "Pas de falsification avant une théorie meilleure",
        },
        {
          b: "def",
          titre: "règle de Lakatos sur l'élimination d'une théorie",
          t: "À l'intérieur d'un programme de recherche, une théorie ne peut être éliminée que par une **théorie meilleure**, de **contenu empirique supérieur**, dont l'excédent est au moins en partie confirmé ; il n'est pas nécessaire qu'elle soit falsifiée au sens de Popper (Lakatos, *Histoire et méthodologie des sciences*). Autrement dit, « falsification » n'est pas un événement qu'une observation produit à elle seule, c'est un verdict **comparatif**.",
        },
        {
          b: "ex",
          titre: "Mercure : de la banale anomalie à la brillante réfutation",
          t: "L'avance anormale du périhélie de Mercure est connue depuis le XIXe siècle (environ 43 secondes d'arc par siècle que le calcul newtonien n'explique pas ; Le Verrier la chiffre en 1859). Pendant plus d'un demi-siècle, c'est une difficulté parmi d'autres. Elle devient une **réfutation** de Newton quand Einstein, en 1915, l'explique mieux que lui. Le statut d'une anomalie dépend donc de l'existence d'une théorie meilleure. Popper partage l'idée (*Logique de la découverte*, d'après Panis) : l'expérience qui falsifie est habituellement une expérience *cruciale entre deux hypothèses*, car on en a une autre en réserve ; Feyerabend (*Adieu la raison*) écrit aussi qu'une réfutation n'est habituellement pas admise avant que la théorie réfutée ait été remplacée.",
        },
        {
          b: "p",
          t: "Chez Kuhn, la même idée prend la forme suivante. Une théorie n'est déclarée sans valeur que si une rivale est prête à la remplacer. **Rejeter un paradigme, c'est toujours en accepter un autre** ; la mise à l'épreuve n'est pas la comparaison d'un seul paradigme avec la nature, mais la concurrence entre deux paradigmes et le monde. Rejeter un paradigme sans lui en substituer un autre serait rejeter la science elle-même. La vérification est donc *comparative*, par essence.",
        },
        {
          b: "ex",
          titre: "Leibniz contre Newton",
          t: "Dans la correspondance avec Clarke (1715-1716), Leibniz soutient que les positions et les mouvements absolus n'ont aucune fonction dans le système de Newton. Sans théorie rivale capable d'intégrer ces critiques, Newton resta la meilleure théorie et ne fut pas rejeté. Les critiques « relativistes » du système de Newton furent de même négligées aux XVIIIe et XIXe siècles. La seule critique ne suffit pas : il faut l'alternative.",
        },
        {
          b: "h",
          t: "L'expérience cruciale",
        },
        {
          b: "def",
          titre: "expérience cruciale",
          t: [
            "Une **expérience cruciale** est une expérience dont le résultat départage deux hypothèses rivales : si l'une est réfutée, l'autre est confirmée. Le nom vient de Francis Bacon, qui parle d'« instances de la croisée des chemins » (*instantiae crucis*, *Novum Organum*, II, 36), image du poteau indicateur qui, à un carrefour, montre la voie à suivre.",
            "On distingue deux conceptions. Pour **Popper**, l'expérience qui falsifie est habituellement cruciale : elle tranche entre deux hypothèses en réfutant l'une au moins, parce qu'on en a une autre en réserve. Pour **Lakatos**, une expérience n'est dite cruciale qu'*après coup*, comme un titre honorifique conféré à une expérience quand un programme a été vaincu par un autre ; aucun énoncé de base accepté n'autorise à lui seul le rejet d'une théorie.",
          ],
        },
        {
          b: "p",
          t: "Lakatos cite l'expérience de Michelson et Morley (1887), longtemps présentée comme celle qui aurait réfuté l'éther et annoncé la relativité. Elle n'a pas été reçue ainsi sur le moment : la contraction de Lorentz et FitzGerald sauvait l'éther, et le résultat n'a été relu comme « crucial » qu'après la relativité d'Einstein. Les prétendues expériences cruciales cachent, dit-il, une *guerre d'usure* entre deux programmes. Duhem avait déjà montré, pour l'expérience de Foucault, qu'une expérience ne tranche jamais logiquement entre deux hypothèses (voir « Faillibilisme et histoire des réfutations »). Panis relève que Popper est plus nuancé que ne le suggère Lakatos : l'expérience falsifiante est chez lui, le plus souvent, une expérience entre deux hypothèses.",
        },
        {
          b: "h",
          t: "Popper répond-il ? Le dogmatisme nécessaire",
        },
        {
          b: "p",
          t: "Popper n'ignorait pas la difficulté. Dans *La connaissance objective*, il reconnaît la valeur d'une certaine attitude **dogmatique** : il faut que quelqu'un défende une théorie contre la critique, sinon elle succombe avant d'avoir pu contribuer au progrès. Le chercheur est encouragé quand la nature répond « oui » ; il ne doit pas se décourager quand elle répond « non ». De là le « **programme métaphysique de recherche** » de Popper, qui consiste à maintenir une position jusqu'à épuisement de ses potentialités malgré les objections ; Lakatos le développera en **programme scientifique de recherche**.",
        },
        {
          b: "def",
          titre: "programme de recherche (Lakatos)",
          t: "Un **programme de recherche** est un ensemble évolutif de théories qui partagent un **noyau** maintenu malgré les anomalies, et une **heuristique positive** qui oriente les modifications. Il est *progressif* s'il prédit des faits nouveaux, *dégénératif* sinon. La notion est développée dans « Progrès, vérisimilitude et démonstration dialectique » ; elle n'est pas identique à la « position » de Panis (voir plus bas).",
        },
        {
          b: "p",
          t: "Lakatos note pourtant l'ambiguïté de Popper : celui-ci dit que le dogmatisme (traiter les anomalies comme du bruit de fond) est « dans une certaine mesure nécessaire », puis l'assimile à la pseudo-science. Lakatos tire de l'ensemble une **dureté méthodologique** à éviter : donner une « interprétation réfutable » à une version encore dans l'enfance d'un programme est dangereux, car la rejeter trop tôt écarte peut-être une théorie qui eût fini par se montrer excellente. L'explication « externe » de Popper (les savants ne sont pas assez critiques) lui paraît inférieure à l'explication « interne » : les anomalies devaient rester ignorées jusqu'à ce qu'une théorie progressive de rechange les transforme en exemples favorables.",
        },
        {
          b: "h",
          t: "Le critère s'applique-t-il à lui-même ?",
        },
        {
          b: "p",
          t: "Lakatos retourne enfin la question contre Popper : « À quelles conditions renonceriez-vous à votre critère de démarcation ? » (*Histoire et méthodologie des sciences*). Une méthodologie qui prétend juger les théories devrait, elle aussi, pouvoir être mise à l'épreuve par l'histoire et nommer ses conditions d'échec. Panis conclut que la méthodologie de Popper est enracinée dans le problème de la démarcation et dans celui de l'induction ; que sa généralisation à toute discussion rationnelle reste une possibilité évoquée, non une théorie systématique ; et qu'il n'a pas proposé de théorie de la critique rationnelle des conventions cohérentes. C'est le point de départ de l'effort de Panis pour fonder un critère de portée générale.",
        },
        {
          b: "retenir",
          t: [
            "**Toute théorie a des problèmes** (Kuhn, Popper, Lakatos, Feyerabend) : exiger une compatibilité avec tous les faits ne laisserait aucune théorie.",
            "Des programmes ont progressé dans un « océan d'anomalies » (Newton), et même sur des fondements contradictoires (calcul infinitésimal, Bohr 1913).",
            "Watkins objecte que les théories « nées réfutées » ne l'étaient pas au sens strict ; Panis répond que sa notion de réfutation est trop étroite.",
            "Kuhn : une anomalie n'est pas une crise ; **rejeter un paradigme, c'est en accepter un autre**. Lakatos : **pas de falsification sans théorie meilleure**.",
            "L'expérience cruciale est, selon Lakatos, une qualification **après coup**, non un verdict immédiat.",
          ],
        },
      ],
    },
    {
      id: "critere-panis",
      titre: "Le critère de Panis : l'absence actuelle d'objection",
      blocs: [
        {
          b: "p",
          t: "Si la falsification ne suffit pas (Duhem, Quine), si la théorie réfutée peut rester la meilleure (Lakatos, Kuhn), que peut-on exiger d'une théorie pour la tenir pour acceptable ? Sylvain Panis (*La démonstration dialectique*, 2007) répond : qu'elle **ne rencontre actuellement aucune objection pertinente**. Rappelons seulement la définition, donnée dans « Justifier une thèse : de la preuve à la démonstration dialectique » (section « Vrai, valide, vraisemblable ») et développée dans « L'acceptabilité rationnelle : vraisemblance et critère de préférence » (domaine « Théorie de la connaissance ») : une position est *vraisemblable* quand elle résout des problèmes de ses rivales et ne rencontre aucun problème actuel, sur toutes ses prétentions (adéquation aux faits, cohérences interne et externe, justification, précision). Cette section ne la redémontre pas : elle montre comment ce critère se situe par rapport à Popper et quelles objections de philosophie des sciences il doit affronter.",
        },
        {
          b: "h",
          t: "Ce que le critère doit à Popper, et ce qu'il n'en prend pas",
        },
        {
          b: "p",
          t: "Panis juge son critère « poppérien » dans l'esprit : il établit abstraitement, pour toute proposition, ce que Popper dit des théories empiriques, à savoir qu'une position est d'autant plus acceptable qu'elle a survécu à la critique. Mais il prend soin de dire qu'il ne décrit **pas la position de Popper**. Les différences sont les suivantes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'objet", t: "Popper traite des théories empiriques et, au-delà, de toute discussion rationnelle par extension. Panis propose un critère valable pour **toute** proposition." },
            { titre: "Ce qui compte comme objection", t: "Popper met en avant la falsification, dans une mise à l'épreuve en quatre temps (cohérence, forme logique, comparaison, applications). Panis range sous « objection pertinente » la réfutation, mais aussi l'incohérence, l'insuffisance, l'imprécision et **l'absence de justification**." },
            { titre: "Le statut d'une conjecture non réfutée", t: "Chez Popper, une conjecture qui n'est pas réfutée est rationnellement retenue à titre provisoire, tant qu'elle résiste. Chez Panis, une simple conjecture non réfutée **n'est pas vraisemblable** : elle rencontre l'objection de n'être pas justifiée." },
            { titre: "Les problèmes visés", t: "Popper veut résoudre le problème de la démarcation et celui de l'induction. Panis **ne prétend résoudre ni l'un ni l'autre** : son critère évalue des positions, il ne trie pas des disciplines." },
          ],
        },
        {
          b: "p",
          t: "Cette différence a une conséquence que Panis assume : le critère est plus exigeant que celui de Popper sur la justification, et moins lié à la forme logique d'une théorie. Il répond à quatre objections, que voici.",
        },
        {
          b: "h",
          t: "Première objection : les objections sont elles-mêmes faillibles",
        },
        {
          b: "p",
          t: "Lakatos fait observer que l'hypothèse qui falsifie, et l'énoncé de base qui l'appuie, sont tout aussi problématiques que l'hypothèse falsifiée (Feyerabend, *Contre la méthode*, le dit aussi ; Popper reconnaît que les « données » sont des interprétations à la lumière de théories, *Conjectures et réfutations*). Les objections sont donc finies et faillibles. Le raisonnement se reconstruit ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les objections sont aussi faillibles que les positions qu'elles attaquent.",
            "On ne sait donc pas si une objection est vraie, ni si la position visée n'est pas finalement acceptable.",
            "Donc l'absence (ou la présence) d'objection ne suffit pas à décider de l'acceptabilité.",
          ],
        },
        {
          b: "p",
          t: "**Réponse de Panis** : on applique le critère aux objections elles-mêmes. Une position n'est écartée que par des objections qui ne rencontrent **elles-mêmes aucune objection** actuelle. L'objection est évaluée comme une position, par le même critère. Le doute que Lakatos soulève ne se perd donc pas : il est intégré à la procédure (la question d'un point d'arrêt à ce retour est celle du trilemme, traitée dans « Justifier une thèse : de la preuve à la démonstration dialectique »).",
        },
        {
          b: "ex",
          titre: "Mercure, l'objection et ses données",
          t: "Le périhélie de Mercure joue ici un second rôle, différent de celui qu'il a dans l'histoire de Vulcain (où il illustre une hypothèse auxiliaire : voir « Évaluer un argument »). La théorie de Newton rencontre effectivement le problème de Mercure ; elle n'est donc *non vraisemblable* à cause de cela que si **les données sur ce périhélie ne rencontrent aucune objection pertinente** (exactitude des mesures, effet des autres planètes, forme du Soleil). Une objection de ce type ne vaut que si l'on peut la défendre elle-même.",
        },
        {
          b: "h",
          t: "Deuxième objection : le Yéti",
        },
        {
          b: "p",
          t: "Si l'on se contente de l'*absence d'objection*, que dire d'une thèse que personne n'a réfutée, comme l'existence du Yéti, soutenue par de nombreux témoignages ? On croirait pouvoir l'admettre. L'exemple sert de test de plausibilité du critère : *une thèse sans réfutation mais sans bonne justification ne doit pas être acceptée*.",
        },
        {
          b: "p",
          t: "La réponse tient à l'**absence de justification**, qui est elle-même une objection (voir « Justifier une thèse : de la preuve à la démonstration dialectique » et « Réfuter et répondre aux objections », où le Yéti est cité). Les témoignages sont vagues et contradictoires, aucun spécimen n'a été capturé, les arguments sont à peine plus solides que ceux qui décrivent des fantômes. Le Yéti n'est pas réfuté, mais n'est pas non plus vraisemblable.",
        },
        {
          b: "rem",
          titre: "Le Yéti est-il réfutable ? Le point de vue de Panis",
          t: [
            "Panis ajoute une remarque sur la forme logique de l'énoncé (voir plus haut, « Universel et existentiel : ce qui se réfute et ce qui ne se réfute pas »). « Le Yéti existe » est, selon lui, un énoncé existentiel **singulier**, car il est localisé (l'Himalaya) : à la différence d'un énoncé existentiel pur (« il existe un corbeau non noir quelque part »), il pourrait être réfuté en inspectant la région, et **indirectement** par les théories générales de l'évolution des primates.",
            "On peut nuancer : une région aussi vaste que l'Himalaya ne s'inspecte pas de bout en bout, de sorte que la réfutation directe reste en pratique impossible. C'est la voie indirecte (ce que les théories de l'évolution et de l'écologie disent des conditions d'existence d'une population viable de grands primates) qui est la plus convaincante ; elle fait du Yéti une hypothèse peu vraisemblable plutôt qu'irréfutable.",
          ],
        },
        {
          b: "h",
          t: "Troisième objection : Duhem et le holisme",
        },
        {
          b: "p",
          t: "Si l'on ne sait jamais quelle hypothèse est réfutée (voir « Duhem-Quine : holisme et sous-détermination »), comment parler d'objection pertinente ? Panis juge l'objection **sans pertinence pour son critère** : une position qui rencontre une objection pertinente n'est pas rationnellement acceptable, *quelles que soient les propositions précisément réfutées*. Le critère s'applique à des **positions** entières, à l'ensemble de ce qui est avancé, non à des hypothèses isolées. Il s'accorde ici avec Duhem, pour qui l'unité du test est l'ensemble ; et avec Popper, qui accorde qu'on ne peut jamais être assuré de mettre en cause l'élément qui convient, tout en observant que notre quête ne vise pas la certitude (*Conjectures et réfutations*).",
        },
        {
          b: "p",
          t: "Ce que le critère ne dit pas, c'est *où réparer*. Savoir quelle partie d'une position modifier est une question d'heuristique (Lakatos : l'heuristique positive du programme), non de justification. Le critère n'est donc pas une méthode de recherche, mais un critère d'acceptabilité des positions déjà formulées.",
        },
        {
          b: "h",
          t: "Quatrième objection : on peut toujours sauver une position",
        },
        {
          b: "p",
          t: "On objecte enfin qu'une position réfutée se sauve toujours par une hypothèse ad hoc (Hempel, Popper, la typologie de Lakatos : voir « Falsificationnisme sophistiqué et modifications ad hoc ») : un critère fondé sur l'absence d'objection serait inopérant. Si le cygne noir est un cygne « malade » ou d'une « autre espèce », la position « tous les cygnes sont blancs » n'a plus de problème.",
        },
        {
          b: "p",
          t: "**Réponse de Panis** : ajouter une hypothèse ad hoc revient à **modifier la position**, qui n'est plus la même. La position augmentée n'est pas la position d'origine sauvée, c'est une autre position, que l'on juge à son tour. Ainsi la théorie chimique qui rendra compte de la spécialisation des cellules n'est pas celle qui ne le peut pas, même à prémisses identiques, puisqu'elles diffèrent par ce dont elles rendent compte. Alain Boyer exprime la même idée : toute modification du contenu empirique est la construction d'un nouveau système, à juger sur son avancée cognitive. On retrouve la règle du chapitre de logique : la position modifiée est une autre position, qui seule répond (voir « Justifier une thèse : de la preuve à la démonstration dialectique », « ce qui n'est pas une réplique »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "La « position » (Panis)", t: "Une unité définie par son **contenu** : ce qu'elle affirme et ce dont elle rend compte. Modifier le contenu empirique, c'est changer de position, laquelle entre en concurrence avec la précédente." },
            { titre: "Le « programme de recherche » (Lakatos)", t: "Une unité définie par un **noyau** et une **heuristique** : le programme peut intégrer des hypothèses ad hoc sans changer de nature, tant que le noyau demeure. C'est la continuité du noyau, non celle du contenu, qui fait l'identité." },
          ],
        },
        {
          b: "p",
          t: "La différence est de fond : pour Panis, c'est le **critère de préférence** qui classe ensuite la position modifiée et la position d'origine ; pour Lakatos, c'est la fécondité du programme dans la durée. Le sauvetage ad hoc est donc écarté non par une interdiction de modifier, mais par la comparaison : une modification qui ne résout aucun problème de plus et laisse les autres entières ne fait pas de la position modifiée une meilleure position.",
        },
        {
          b: "retenir",
          t: [
            "Le critère de Panis est *poppérien* dans l'esprit mais n'est pas la position de Popper : il vaut pour toute proposition, compte l'**absence de justification** comme objection, et ne prétend résoudre ni la démarcation ni l'induction.",
            "Réponse à Lakatos et à Feyerabend : on applique le critère **aux objections elles-mêmes** ; la présence d'objections à l'objection suffit à les écarter.",
            "Réponse à l'objection du Yéti : l'absence de justification est une objection ; une thèse non réfutée mais mal justifiée n'est pas vraisemblable.",
            "Réponse à Duhem : le critère évalue des **positions**, non des hypothèses isolées ; il n'a pas à savoir laquelle est fausse.",
            "Réponse à l'objection de l'ad hoc : la position augmentée est **une autre position**, jugée à son tour ; la « position » de Panis n'est pas le « programme » de Lakatos.",
          ],
        },
      ],
    },
    {
      id: "limites",
      titre: "Les limites du critère",
      blocs: [
        {
          b: "p",
          t: "Panis ne présente pas son critère comme une panacée. Il en examine lui-même l'insuffisance, qui tient à un fait : si l'on compte parmi les objections toutes les exigences de la validité (cohérences interne et externe, justification, précision), presque toutes les théories actuelles en rencontrent. Prise à la lettre, l'**absence** d'objection est un critère trop dur. Cette section suit le raisonnement de Panis, ses réponses, et le critère comparatif qui en résulte.",
        },
        {
          b: "h",
          t: "Un critère « tout ou rien » ne distingue plus rien",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute théorie actuelle rencontre des objections pertinentes si l'on inclut toutes les exigences de la validité.",
            "Donc, selon le critère strict, presque aucune n'est vraisemblable.",
            "Donc le critère est trop exigeant : un critère binaire (« aucune objection ») ne départage plus rien.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "L'arithmétique classique", t: "Sa consistance n'est pas démontrable par ses propres moyens (second théorème d'incomplétude de Gödel, 1931). Gentzen l'a démontrée en 1936 par des moyens plus forts, dont la sûreté se discute : on ne peut donc exclure qu'elle contienne une contradiction. Voir « Les théorèmes d'incomplétude » (logique « Métathéorie »)." },
            { titre: "La physique quantique", t: "Elle juxtapose plusieurs théories des champs pour les interactions électromagnétique, faible et forte, et n'incorpore pas la gravitation : elle n'unifie pas **les quatre interactions fondamentales**. (Panis écrit « trois » en en énumérant quatre ; l'énumération correcte compte quatre interactions.)" },
            { titre: "La relativité générale", t: "Elle ne s'accorde pas avec la théorie quantique des champs, et connaît le problème des singularités (voir « Objections de Lakatos, de Kuhn et de Watkins »)." },
          ],
        },
        {
          b: "h",
          t: "Où mène le critère strict : la quasi-cécité",
        },
        {
          b: "p",
          t: "Si l'absence actuelle d'objection était le seul critère d'acceptabilité, il faudrait rejeter l'arithmétique classique, la physique quantique, la relativité générale, et même la physique newtonienne bien avant Einstein, dont l'orbite de Mercure était connue depuis longtemps (Roseveare, *Mercury's Perihelion from Le Verrier to Einstein*, 1982). Il faudrait aussi abandonner d'autres institutions, comme la démocratie, que ses critiques jugent insuffisante pour garantir la stabilité sociale et que ses défenseurs maintiennent pourtant. Panis parle de **quasi-cécité** : rejeter tout ce qui rencontre une objection, c'est ne plus rien voir.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Presque toutes les théories actuelles rencontrent des objections pertinentes.",
            "Si l'absence d'objection était le critère d'acceptabilité, il faudrait toutes les rejeter.",
            "Ce serait la cécité : une science sans théories.",
            "Donc il faut un concept d'acceptabilité qui **autorise l'acceptation de positions réfutées**.",
          ],
        },
        {
          b: "p",
          t: "Deux appuis. Kuhn (*La structure des révolutions scientifiques*) : si l'impossibilité de faire coïncider théorie et nature entraînait le rejet, toutes les théories devraient toujours être rejetées. Galilée, répondant en 1624 à Francesco Ingoli, qui relevait les erreurs de Copernic : si les astronomes anciens avaient détruit leur construction à chaque détail récalcitrant, ni le système de Ptolémée ni la connaissance du ciel n'existeraient (d'après Panis). On ne maintient pas seulement des théories mal assurées, on maintient des positions qu'on *sait* insuffisantes : la physique quantique, jugée incomplète par plusieurs de ses fondateurs (Einstein, Schrödinger), a d'immenses applications (spectres, semi-conducteurs, lasers) ; ce sont les fusées qui, elles, se calculent en mécanique de Newton, ce que le chapitre « Faillibilisme et histoire des réfutations » a déjà noté.",
        },
        {
          b: "h",
          t: "Une explication non rationnelle de ces maintiens ?",
        },
        {
          b: "p",
          t: "On peut répondre que les savants s'entêtent par habitude ou par intérêt, non pour de bonnes raisons. Cette **objection sociologique** a plusieurs versions. Kuhn et Feyerabend sont cités : la communauté scientifique obéit autant à des principes non rationnels (attachement à une théorie longtemps enseignée, stratégies de protection) qu'à des principes rationnels ; on accuse la compétence ou la persévérance des collègues plutôt que la théorie (voir « Objections de Lakatos, de Kuhn et de Watkins »). L'astrologie, l'alchimie (que Newton pratiqua, surtout dans la seconde moitié du XVIIe siècle, et non au XVIIIe siècle comme l'écrit la source), les réticences devant l'atomisme à la fin du XIXe siècle (Thuillier) seraient de ce côté.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute position n'est acceptée que sur la base de critères non rationnels (psychologiques ou sociaux) : refus de l'Église de reconnaître la supériorité du système copernicien, mysticisme solaire de Kepler, vérité nouvelle qui ne triomphe que parce que ses adversaires meurent (Planck, *Autobiographie scientifique*) ; pour Kuhn, la concurrence entre paradigmes n'est pas une bataille qu'on gagne par des preuves ; pour Feyerabend, propagande, émotion, hypothèses ad hoc, préjugés.",
            "Donc il n'y a pas de critère rationnel d'acceptation.",
            "Donc il est vain d'en chercher un.",
          ],
        },
        {
          b: "p",
          t: "Panis répond de trois manières. **D'abord**, la question qu'il pose est *normative* : pourquoi devrait-on préférer une position ? Elle ne porte pas sur le fait : pourquoi l'a-t-on préférée ? La logique déductive cherche ce que doit être un bon raisonnement sans s'appuyer sur la psychologie du raisonnement réel, et les raisonnements réels s'en écartent sans que la logique soit vaine. **Ensuite**, la thèse sociologique est exposée à une objection d'**autoréfutation** : si toute acceptation d'une thèse a des causes non rationnelles, la thèse sociologique est acceptée elle-même pour de telles causes, et ne peut prétendre à l'appui d'arguments. Offerte comme thèse rationnelle, elle se contredit ; offerte comme simple relevé causal, elle ne répond pas à la question normative. **Enfin**, Kuhn lui-même a corrigé sa position dans *La tension essentielle* (1977, chap. XIII) : des critères *communs* (précision, cohérence, portée, simplicité, fécondité) jouent un rôle, les facteurs idiosyncrasiques (biographie, personnalité) expliquent la conversion rapide d'un Kepler ou d'un Galilée, mais les efforts pour améliorer la théorie nouvelle furent déterminés par les seules valeurs communes. Panis note que Kuhn parle de critères « communs », non « objectifs » ou « rationnels ». Les cinq critères de Kuhn sont étudiés dans « Paradigmes, incommensurabilité et choix des théories ».",
        },
        {
          b: "h",
          t: "Quatre raisons rationnelles de maintenir une position réfutée",
        },
        {
          b: "p",
          t: "Lakatos avance un argument de portée générale : s'il était irrationnel de travailler sur une théorie dont la supériorité n'est pas encore établie, presque toute l'histoire des sciences serait inexplicable rationnellement. Or accepter des théories réfutées est très répandu ; donc, au moins en partie, c'est rationnel. Panis en déduit quatre raisons.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. L'efficacité", t: "Une position fausse ou insuffisante peut être plus efficace que toute autre. La théorie quantique, tenue pour insuffisante, fait dans son domaine des prédictions plus précises que toute autre théorie connue." },
            { titre: "2. L'étape nécessaire", t: "Une théorie fausse peut résoudre des problèmes jusque-là insolubles et constituer ainsi l'étape vers une théorie meilleure. La relativité générale résout le problème de Mercure sur lequel butait Newton ; Einstein la tenait pour un pas vers une théorie plus générale (Popper, *La quête inachevée*)." },
            { titre: "3. L'énigme qu'on accepte", t: "Certaines objections sont longtemps insolubles, et l'on s'en accommode comme d'énigmes : une décélération inexpliquée des sondes Pioneer dans un espace supposé vide en est un cas, qui a reçu depuis (2012) une explication par l'émission thermique asymétrique des sondes (elle fut donc une énigme, non une réfutation)." },
            { titre: "4. L'objection apparente", t: "Les objections sont faillibles : elles peuvent n'être qu'**apparentes**, soit qu'elles n'aient pas de fondement, soit qu'elles soient justes mais **intégrées** plus tard par une théorie mieux formulée (Popper : on peut toujours prétendre que les divergences entre résultats et théorie disparaîtront avec le progrès de la compréhension)." },
          ],
        },
        {
          b: "rem",
          titre: "Une correction sur la troisième raison",
          t: "Panis cite aussi, comme objection insoluble, la trisection de l'angle pour la géométrie euclidienne. L'exemple est à écarter : la trisection d'un angle quelconque à la règle et au compas a été **démontrée impossible** (Pierre-Laurent Wantzel, 1837). Ce n'est donc pas une énigme non résolue ni une objection contre la géométrie d'Euclide, mais un théorème d'impossibilité, établi à l'intérieur même de cette géométrie.",
        },
        {
          b: "h",
          t: "Quand l'objection n'est pas fondée",
        },
        {
          b: "p",
          t: "Premier cas de la quatrième raison : l'objection **n'est pas réellement fondée**, parce que l'anomalie vient d'une hypothèse auxiliaire erronée. L'histoire de Newton en fournit des exemples.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La comète d'Encke", t: "Son accélération anormale paraissait contredire la gravitation ; elle fut rapportée à des forces dues à l'évaporation des gaz de la comète (modèle de Fred Whipple, 1950), non à la loi de Newton." },
            { titre: "La Lune et Clairaut", t: "En 1747, Alexis Clairaut trouve que la loi en 1/r² ne rend compte que de la moitié du mouvement de l'apside lunaire, et songe à la corriger par un terme en 1/r⁴. En 1749, il reprend le calcul : les termes négligés expliquent le reste, la loi est sauvée (publication en 1750). Les partisans de Newton avaient eu raison de la garder." },
            { titre: "Mercure", t: "Pour Mercure, on pouvait penser à une planète inconnue, à un anneau d'astéroïdes ou à un léger aplatissement du Soleil (Sokal et Bricmont, *Impostures intellectuelles*) ; la plupart des physiciens ont **ajourné** l'anomalie." },
          ],
        },
        {
          b: "h",
          t: "Quand l'objection sera intégrée",
        },
        {
          b: "p",
          t: "Second cas : l'objection est **juste**, mais sera **intégrée** dans une théorie mieux comprise ou mieux formulée : les « exemples récalcitrants » deviennent des confirmations. Kuhn rappelle qu'au XVIIIe siècle, remplacer le carré inverse pour rendre compte de la Lune aurait changé le paradigme, en définissant une énigme nouvelle sans résoudre l'ancienne ; en 1750, Clairaut réussit sans toucher à la loi. Les chercheurs gardent leurs règles tant qu'une application réussie reste possible. Feyerabend : l'explication classique est introduite, non parce qu'on l'a montrée adéquate, mais dans l'espoir qu'elle le deviendra.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une objection pertinente peut être non fondée, intégrable, insoluble sans importance, ou faire l'objet d'une réponse ultérieure.",
            "Rejeter une position sur la seule existence d'une telle objection risque d'écarter des positions peut-être vraies.",
            "Donc **persévérer avec une théorie réfutée n'est pas irrationnel** : l'existence d'objections pertinentes n'est pas une raison *suffisante* de rejet.",
          ],
        },
        {
          b: "p",
          t: "On reconnaît ici la « dureté méthodologique » dénoncée par Lakatos (voir « Objections de Lakatos, de Kuhn et de Watkins ») et la nécessité de l'ajournement (section « Falsificationnisme sophistiqué et modifications ad hoc »).",
        },
        {
          b: "h",
          t: "Du critère absolu au critère comparatif",
        },
        {
          b: "p",
          t: "Si l'on garde des positions réfutées, qu'est-ce qui autorise alors à en rejeter une ? Panis tire de Lakatos et de Kuhn une règle.",
        },
        {
          b: "def",
          titre: "règle du rejet comparatif",
          t: "Une position A, même réfutée auparavant, ne peut être **rationnellement rejetée** que si une position B **meilleure** se présente. Rejeter A sans position meilleure à lui substituer n'est pas rationnel. Il faut la distinguer de la simple **anomalie** : une position peut en rencontrer et rester la meilleure. Au sens fort, « falsification » veut dire rejet (Lakatos : il n'y a pas de falsification avant l'apparition d'une théorie meilleure), non simple anomalie.",
        },
        {
          b: "p",
          t: "Cette règle décrit aussi ce que prétendent les scientifiques. Ils n'affirment pas que leurs théories sont absolument vraies, mais qu'elles sont **meilleures que leurs concurrentes connues**. Newton n'a jamais cru détenir le dernier mot ; Einstein tenait sa théorie pour un pas vers une théorie plus générale ; Eisenstaedt appelle la relativité générale « la moins mauvaise théorie de la gravitation possible » (on ne peut la dire vraie, l'expérience n'ayant dit que « peut-être ») ; Lachièze-Rey voit dans la théorie quantique des champs une approximation provisoire d'une théorie plus complète, encore inconnue. Le comparatif est l'usage scientifique.",
        },
        {
          b: "p",
          t: "On le trouve chez Popper, dans une distinction capitale (*La connaissance objective*) : on ne peut jamais **justifier** une théorie, c'est-à-dire prétendre savoir qu'elle est vraie ; on peut **justifier rationnellement une préférence** pour une théorie dans un ensemble de théories concurrentes, selon l'état présent de la discussion. Chez Kuhn, la vérification est toujours comparative, entre deux paradigmes rivaux et le monde ; elle ressemble à la **sélection naturelle**, qui choisit la plus viable parmi les possibilités d'une situation historique donnée. Habermas (*Vérité et justification*) dit que tout état du savoir reste conditionné par une situation épistémique, la meilleure possible ; Putnam (*Le réalisme à visage humain*), qu'il y a des situations épistémiques meilleures ou pires que d'autres.",
        },
        {
          b: "def",
          titre: "vérisimilitude",
          t: "Popper nomme **vérisimilitude** (*verisimilitude*, en allemand *Wahrheitsähnlichkeit*) le rapprochement d'une théorie de la vérité : le but de la science, dit-il, est de chercher des théories de plus en plus vérisimilaires, notion plus claire et plus réaliste que la recherche de la vérité (*La connaissance objective*). On compare les contenus de vérité et de fausseté de théories concurrentes. La définition par contenus a été réfutée en 1974 par David Miller et par Pavel Tichý : voir « Progrès, vérisimilitude et démonstration dialectique », où le théorème de Miller est étudié.",
        },
        {
          b: "rem",
          titre: "Logique du progrès ou logique de la justification ?",
          t: "Kuhn et Lakatos parlent d'une logique du **progrès** scientifique (quand une théorie est-elle remplacée ?), non d'une logique de la **justification** (quand est-elle acceptable ?). Panis reprend leur analyse comme critère d'acceptabilité ou de rejet rationnel, parce qu'elle hiérarchise des positions concurrentes : les théories du progrès et celles de l'argumentation sont, dit-il, étroitement liées.",
        },
        {
          b: "h",
          t: "Le statut du critère de préférence : normatif, non algorithmique",
        },
        {
          b: "p",
          t: "Reste à savoir comment dire qu'une position *problématique* est meilleure qu'une autre position problématique : la relativité générale plutôt que Newton (toutes deux ont des problèmes) ; ou, hors de la science, l'état civil plutôt que l'état de nature (tous deux ont des inconvénients). C'est le problème du **critère de préférence**, étudié dans « L'acceptabilité rationnelle : vraisemblance et critère de préférence » et dans « Justifier une thèse : de la preuve à la démonstration dialectique ». Trois précisions de statut concernent notre sujet.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Normatif, non descriptif", t: "Le critère répond à *pourquoi devrait-on préférer ?*, non à *pourquoi a-t-on préféré ?* Il écarte donc les considérations psychologiques ou sociologiques, comme la logique déductive prescrit ce que doit être un raisonnement sans décrire la psychologie du raisonnement réel." },
            { titre: "Les critères esthétiques", t: "Kuhn dit qu'une proposition peut séduire certains savants par des considérations esthétiques personnelles (« plus élégante », « plus simple », « mieux adaptée »). Panis se demande si l'élégance et la simplicité ne sont pas aussi des critères rationnels, et propose de distinguer les critères esthétiques **personnels** et ceux qui sont **partagés** de façon intersubjective." },
            { titre: "Pas un algorithme neutre", t: "Le critère ne prétend pas être un « algorithme parfaitement neutre » (Kuhn), mais un critère rationnellement meilleur que ceux qu'on connaît. Il ne prémunit pas contre l'intrusion de facteurs psychologiques ou sociologiques, comme la meilleure législation n'empêche pas les comportements déviants et comme les règles de déduction sont parfois détournées. Il complète, sans l'infirmer, le point de vue descriptif des historiens." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Pris à la lettre, le critère « aucune objection » est **trop strict** : presque toute théorie en rencontre (consistance de l'arithmétique, quatre interactions non unifiées, gravitation) ; il mène à la quasi-cécité.",
            "L'explication **sociologique** de la persévérance ne répond pas à la question normative et s'expose à l'autoréfutation ; Kuhn tardif admet des critères communs.",
            "Quatre raisons rationnelles de garder une position réfutée : efficacité, étape nécessaire, énigme acceptée, objection apparente (non fondée ou intégrée).",
            "**Règle du rejet comparatif** : on ne rejette rationnellement une position que devant une meilleure ; les scientifiques ne prétendent que le comparatif.",
            "Le critère de préférence est **normatif** et **non algorithmique**.",
          ],
        },
      ],
    },
    {
      id: "scientificite-degres",
      titre: "Scientificité en degrés : confrontation des positions concurrentes",
      blocs: [
        {
          b: "p",
          t: "On revient au problème de la démarcation, avec les leçons des sections précédentes : le critère de Popper est utile mais insuffisant (il sépare mal, comme on l'a vu, ce qui relève de la science de ce qui n'en relève pas), et l'acceptabilité d'une position ne se confond pas avec sa scientificité. Panis propose alors **deux critères** de scientificité qui se complètent : un critère de réfutabilité élargi, qui traduit les critères de validité de Popper, et un critère de **confrontation** des positions concurrentes.",
        },
        {
          b: "h",
          t: "Le critère élargi de réfutabilité",
        },
        {
          b: "def",
          titre: "critère élargi de réfutabilité (Panis)",
          t: [
            "Est **scientifique** un énoncé ou une théorie **réfutable**, c'est-à-dire soumis à des tests, logiques ou empiriques, susceptibles d'établir sa fausseté. La réfutabilité est l'existence d'un énoncé *possible* (une observation, un résultat de logique, une autre théorie admise) qui contredit la théorie.",
            "Pour les théories non empiriques (mathématiques, logique), la réfutation est un **contre-exemple** ou une **contradiction**. Pour les disciplines qui ne sont pas strictement falsifiables (biologie évolutionniste, métaphysique, macroéconomie), c'est la réfutabilité du point de vue de la **cohérence interne et externe**.",
          ],
        },
        {
          b: "ex",
          titre: "La conjecture de Goldbach",
          t: "« Tout nombre pair supérieur à 2 est la somme de deux nombres premiers » (Goldbach écrit à Euler en 1742). L'énoncé est universel : un seul nombre pair qui ne s'écrit pas ainsi le réfuterait. Il est donc réfutable, donc scientifique au sens élargi, bien qu'il soit mathématique : on le confronte aux nombres pairs, un par un. Il a été vérifié par ordinateur jusqu'à plus de 4 × 10¹⁸ sans contre-exemple, et n'est toujours pas démontré. C'est l'asymétrie de Popper hors de la physique : des milliards de vérifications ne le prouvent pas, un cas le détruirait. La notion de contre-exemple est étudiée dans « Raisonnements mathématiques » (logique « Logique des prédicats »), et les mathématiques dites quasi empiriques (Lakatos) dans « Induction, abduction, confirmation et probabilité ».",
        },
        {
          b: "rem",
          titre: "Un élargissement qui dépasse Popper",
          t: "Popper lui-même réserve la falsifiabilité aux théories empiriques ; l'élargissement aux mathématiques, à la logique et à la métaphysique est le fait de Panis, qui s'appuie sur les critères de validité de Popper (*La quête inachevée*) plutôt que sur son critère de démarcation. Il garde l'idée centrale : ce qui est scientifique s'expose à pouvoir être contredit.",
        },
        {
          b: "h",
          t: "Pourquoi la réfutabilité ne suffit pas",
        },
        {
          b: "p",
          t: "Panis juge pourtant son critère élargi *juste mais insuffisant*. Il est **trop large**, parce qu'il admet des théories ridicules qui sont réfutables. Il est **trop étroit**, ou du moins muet, devant des discours sérieux qu'il ne sait pas ranger.",
        },
        {
          b: "ex",
          titre: "Les « Quarfs » et la face cachée de la Lune",
          t: [
            "Imagine l'hypothèse des **Quarfs** : des êtres passe-murailles qui raffolent des melons frais et habitent les maisons abandonnées depuis plus d'un an. Elle est réfutable : on laisse un melon frais dans une maison close, sans vermine, et l'on constate qu'il reste intact. Elle est donc scientifique d'après le critère de réfutabilité seul, ce que personne n'admet.",
            "Panis cite encore des théories théosophiques sur l'évolution de la conscience et sur la civilisation qui vivrait dans les cavernes de la face cachée de la Lune : elles sont réfutables, certains des faits invoqués sont confirmés (la conscience évolue, il existe des cavernes), elles sont cohérentes, et pourtant elles ne sont pas scientifiques *intuitivement*. Panis laisse de côté les critiques sur les hypothèses ad hoc, qui concernent la réfutation et non la réfutabilité.",
          ],
        },
        {
          b: "p",
          t: "L'autre face du problème est que le critère ne distingue pas la physique sérieuse de la métaphysique absurde, ni les discours qui se soumettent aux faits de ceux qui s'en abstraient. Il laisse de même sans nom des constructions utiles : une cosmologie spéculative, non testable à court terme, peut orienter fructueusement la recherche en physique (Panis cite Omnès et Granger).",
        },
        {
          b: "h",
          t: "Le premier critère de Panis : la confrontation",
        },
        {
          b: "def",
          titre: "critère de la confrontation",
          t: "**Plus un exposé confronte de positions concurrentes, plus il est scientifique.** Une position confrontée à peu de rivales, ou à aucune, est une **pseudo-connaissance**, voire une escroquerie. Le critère porte sur la *méthode* d'un discours (ce qu'il fait des positions adverses), non sur son objet ni sur la vérité de ce qu'il affirme.",
        },
        {
          b: "p",
          t: "Panis en tire des jugements dont il faut dire qu'ils sont **les siens** et qu'ils se discutent. Il tient pour non scientifiques l'argumentation de l'*Éthique* de Spinoza, celle du *Tractatus* de Wittgenstein et une partie de l'œuvre de Freud, car ces textes exposent leurs positions sans tenir compte des rivales (Popper relève que Freud n'examine nulle part de théorie concurrente qui expliquerait les rêves d'angoisse). À l'inverse, les traités d'Aristote et les exposés d'Einstein sont scientifiques, car ils les confrontent.",
        },
        {
          b: "piege",
          titre: "Des jugements à manier avec précaution",
          t: "Deux réserves. L'*Éthique* est composée « à la manière des géomètres » parce que Spinoza a choisi un mode d'exposition, et il y critique expressément des rivaux (les cartésiens sur les passions, les théologiens finalistes dans l'appendice du livre I) ; le *Tractatus* ne se donne pas pour un exposé scientifique, mais pour une série d'éclaircissements, de sorte que le juger comme une théorie rivale parmi d'autres est une question de genre autant que de méthode. Popper précise d'ailleurs (*Conjectures et réfutations*) qu'un discours non scientifique ou « métaphysique » n'est pas pour autant négligeable, et que la psychanalyse peut contenir des éléments décisifs pour une psychologie scientifique future. Le critère classe la *méthode d'un exposé*, non la valeur d'une pensée.",
        },
        {
          b: "p",
          t: "On retient trois dimensions de la confrontation, qui déterminent le degré de scientificité : la **quantité** des rivales examinées, la **qualité** de cet examen (les rivales les plus convaincantes, dans leur meilleure forme) et la **critique de la position défendue** par son propre auteur. Un exposé qui cite beaucoup de rivales sans les prendre au sérieux est peu scientifique ; un exposé qui examine peu de rivales, mais bien, l'est davantage.",
        },
        {
          b: "h",
          t: "Euclide : la scientificité varie avec le temps",
        },
        {
          b: "p",
          t: "On objecte les *Éléments* d'Euclide : les axiomes y sont posés sans confrontation à des rivaux, et l'ouvrage est pourtant scientifique. Réponse de Panis : à l'époque, on ne parvenait pas à imaginer de rivales sérieuses aux axiomes ; aujourd'hui, avec les géométries non euclidiennes (Lobatchevski, 1829 ; Bolyai, 1832), un exposé de ce type ne serait plus tenu pour scientifique. La scientificité d'un discours **varie avec le temps** : elle dépend de l'état des positions concurrentes à l'époque T1 ou T2, et elle peut même revenir si les rivales disparaissent.",
        },
        {
          b: "h",
          t: "Des degrés, non une rupture",
        },
        {
          b: "p",
          t: "Chez Popper, la falsifiabilité sépare ce qui est scientifique de ce qui ne l'est pas (rupture), même si elle admet des degrés parmi les théories falsifiables. Pour Panis, la scientificité est **une question de degrés**, mesurés par la quantité et la qualité de l'examen des rivales et par la critique de la position défendue ; entre discours scientifique et pseudo-scientifique, il y a une différence de degré, comme entre opinion et connaissance. La frontière que cherchait la démarcation devient une pente.",
        },
        {
          b: "h",
          t: "Deux axes : scientificité et validité",
        },
        {
          b: "p",
          t: "Il ne faut pas confondre ce degré avec la validité d'une position. Deux axes sont indépendants.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'axe de la validité (accepter ou rejeter)", t: "Il dit si une position est acceptable, compte tenu de ses objections et de ses rivales (critère de préférence, règle du rejet comparatif). Une théorie très scientifique peut être inacceptable." },
            { titre: "L'axe de la scientificité (qualité de l'examen)", t: "Il dit à quel point la position a été examinée et confrontée. Une théorie peu scientifique (peu de rivales, voire aucune, comme les *Éléments* d'Euclide à l'origine) peut être meilleure que ses rivales connues." },
            { titre: "Leur lien", t: "La scientificité ne détermine ni le rejet ni l'acceptation, mais la *qualité* ; elle peut intervenir dans la sélection entre positions concurrentes (Panis, § 2.6.2)." },
          ],
        },
        {
          b: "h",
          t: "Applications",
        },
        {
          b: "cartes",
          items: [
            { titre: "Platon", t: "La métaphysique platonicienne est scientifique par cette méthode : Socrate n'avance aucune thèse avant d'avoir montré les insuffisances des rivales ; la thèse défendue est souvent critiquée elle-même, avec l'esquisse d'une meilleure position." },
            { titre: "Habermas", t: "Le matérialisme historique reconstruit par Habermas (*Après Marx*) est scientifique, car il confronte Marx, Weber, Parsons et Luhmann." },
            { titre: "La théologie", t: "Elle peut l'être si elle compare rigoureusement les conceptions les plus convaincantes de Dieu, Dieu pouvant être admis comme simple hypothèse de travail, sans foi préalable. Le critère juge la méthode, non l'objet." },
            { titre: "Le saint suaire de Turin", t: "Panis cite, comme exemple de discours qui omet les positions adverses, des défenses de l'authenticité du suaire qui s'appuient sur le seul évangile de Jean et sur une équipe d'étude déjà acquise à la thèse (STURP, 1978). L'exemple illustre la méthode (l'omission des rivales) ; il n'est pas un verdict sur le suaire." },
          ],
        },
        {
          b: "p",
          t: "Cette dernière remarque a un enjeu pour la théologie comme pour la philosophie : le critère de la confrontation **réhabilite** des théories que la démarcation de Popper reléguait parmi les pseudo-sciences, parce qu'il juge une discipline par sa méthode de comparaison des positions et non par la nature de son objet.",
        },
        {
          b: "h",
          t: "Deux critères conjoints",
        },
        {
          b: "p",
          t: "Panis conclut que le critère de la confrontation du plus grand nombre de théories convaincantes est un critère rationnel de scientificité qui **complète, sans le remettre en cause**, le critère de réfutabilité : plus une théorie satisfait aux deux, plus elle est scientifique. La réfutabilité exige que la théorie s'expose aux tests ; la confrontation exige qu'elle s'expose aux rivales.",
        },
        {
          b: "rem",
          titre: "Objections à prévoir",
          t: "Quatre difficultés se posent à ce second critère. (1) *Quantité n'est pas qualité* : on peut confronter beaucoup de rivales en les caricaturant. (2) *Qui décide qu'une rivale est convaincante ?* Le critère suppose qu'on sache reconnaître les meilleures positions concurrentes, ce qui est lui-même un jugement. (3) *L'absence de rivales n'est pas toujours un défaut* : elle peut tenir à l'unanimité fondée d'une communauté. (4) *Une fausse symétrie* : faire figurer une thèse dans une liste de rivales ne lui donne pas le même crédit que les autres ; le critère juge la manière d'exposer, non l'égalité des positions. Ce sont des raisons de pratiquer la confrontation avec rigueur, non de l'abandonner.",
        },
        {
          b: "h",
          t: "Ce que ce débat apporte à la théologie islamique",
        },
        {
          b: "p",
          t: "Un site d'apologétique est en droit de se demander ce que le débat entre falsifiabilité, honnêteté devant les objections et confrontation des rivales peut dire de sa propre démarche. Quatre points, qu'on peut discuter.",
        },
        {
          b: "p",
          t: "« Ils ont dit : Nul n'entrera au Paradis, sinon celui qui est juif ou chrétien. Telles sont leurs chimères. Dis : Apportez votre preuve, si vous êtes véridiques. » (2:111 ; texte arabe dans « Débattre : l'art de la controverse »). Le verset répond à une prétention d'exclusivité ; ce qui compte ici est l'exigence de **preuve** (*burhān*), qui vaut pour toute prétention, y compris celle des croyants. Elle rejoint le critère de Panis : l'absence de justification est une objection.",
        },
        {
          b: "p",
          t: "« Ne méditent-ils donc pas le Coran ? S'il provenait d'un autre qu'Allah, ils y trouveraient certes beaucoup de contradictions. » (4:82 ; texte arabe dans « Témoignage, miracle et preuves de la prophétie en islam »). Le verset propose un **test de cohérence interne**, c'est la première des quatre épreuves de Popper. Ce n'est pas un test expérimental, et sa force dépend de ce qu'on appelle contradiction : la tradition distingue les contradictions de simples tensions apparentes (le *taʿāruḍ* de l'*uṣūl al-fiqh*, traité par des méthodes de conciliation). Une objection sérieuse demeure : la cohérence n'est pas la vérité ; un texte peut être cohérent et faux.",
        },
        {
          b: "p",
          t: "« Si vous êtes dans le doute au sujet de ce que Nous avons fait descendre sur Notre serviteur, apportez une sourate semblable, et appelez vos témoins en dehors d'Allah, si vous êtes véridiques. » (2:23 ; texte arabe, sens de « semblable » et discussions sur l'inimitabilité dans « Témoignage, miracle et preuves de la prophétie en islam »). Ce **défi** énonce publiquement une condition d'échec : c'est ce que Popper demande à tout auteur, dire à l'avance quels faits il tiendrait pour une réfutation. Du point de vue de Popper, l'échec des tentatives *corrobore* la thèse sans la prouver, et il faut examiner de près les attestations historiques sur lesquelles s'appuie ce constat, qui traite aussi de la circularité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Confronter les rivaux, une tradition de la pensée islamique", t: "Les grands traités de kalām, de tafsīr ou de droit exposent longuement les positions adverses avant de les discuter : Fakhr al-Dīn al-Rāzī dans ses commentaires et ses sommes de théologie, al-Shahrastānī dans *al-Milal wa-l-niḥal*, Ibn Rushd dans *Bidāyat al-mujtahid* (qui compare les écoles juridiques). La technique de la controverse (*ādāb al-baḥth wa-l-munāẓara*) est étudiée dans « Débattre : l'art de la controverse »." },
            { titre: "Ce que le critère ne fait pas", t: "La réfutabilité et la confrontation sont des critères de **scientificité** et de **méthode**. Ils ne décident pas de la vérité d'une thèse : que l'existence de Dieu ne se réfute pas expérimentalement ne dit rien de sa fausseté, et Popper souligne que ce qui n'est pas empirique n'est pas insensé. Une apologétique honnête ne tire donc ni de la falsifiabilité une preuve, ni de la non-falsifiabilité une réfutation." },
            { titre: "Une mise en pratique sur ce site", t: "Exposer la meilleure version des positions rivales, nommer ses propres difficultés, dire à quelles conditions on abandonnerait une thèse : c'est la démarche que visent les modules d'apologétique du site (Le Calame, L'Alambic), et un test de scientificité au sens de Panis." },
          ],
        },
        {
          b: "retenir",
          t: [
            "**Critère élargi** de Panis : est scientifique ce qui est réfutable par des tests logiques ou empiriques ; la conjecture de Goldbach en est un exemple.",
            "La réfutabilité est **juste mais insuffisante** : elle admet des hypothèses ridicules (les Quarfs) et ne classe pas les discours sérieux non testables.",
            "**Premier critère de Panis** : plus un exposé confronte de positions concurrentes, avec rigueur, plus il est scientifique ; la scientificité est une question de **degrés**, et **varie avec le temps** (Euclide).",
            "**Deux axes** indépendants : validité (accepter ou rejeter) et scientificité (qualité de l'examen).",
            "Les deux critères, réfutabilité et confrontation, se **complètent** ; ils jugent la méthode, non la vérité.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "r1", niveau: 1, notions: ["popper"], type: "vraifaux",
      affirmation: "Selon Popper, un grand nombre de cas favorables suffit à prouver qu'une loi universelle est vraie.",
      juste: false,
      pourquoi: "Faux : aucun nombre fini de cas favorables ne prouve une loi universelle (le raisonnement qui va des cas à la loi affirme le conséquent, forme invalide). En revanche, un seul cas contraire suffit à la réfuter (modus tollens).",
    },
    {
      id: "r2", niveau: 1, notions: ["popper"], type: "validite",
      premisses: ["p → (q ∧ r)", "¬r"], conclusion: "¬p",
      consigne: "p : la théorie est vraie ; q : la première prédiction se réalise ; r : la seconde prédiction se réalise. La théorie entraîne les deux prédictions, or la seconde échoue. La théorie est-elle fausse ? (Forme de la réfutation.)",
    },
    {
      id: "r3", niveau: 1, notions: ["existentiel", "demarcation"], type: "qcm",
      question: "Lequel de ces énoncés est falsifiable au sens de Popper ?",
      options: [
        o("« Tous les corbeaux sont noirs »", "Oui : un seul corbeau d'une autre couleur le réfuterait. C'est un énoncé strictement universel.", true),
        o("« Il existe quelque part, un jour, un corbeau non noir »", "Non : c'est un énoncé existentiel pur, vérifiable (on exhibe un cas) mais non falsifiable (il faudrait inspecter tout l'univers, passé et futur).", false),
        o("« Il est possible de gagner au loto »", "Non : un énoncé de simple possibilité n'est contredit par aucune observation.", false),
        o("« Dans un cercle euclidien, tous les points sont équidistants du centre »", "Non : c'est une vérité de définition, ni empirique ni réfutable par l'expérience.", false),
      ],
    },
    {
      id: "r4", niveau: 1, notions: ["popper"], type: "nombre",
      question: "Combien d'épreuves Popper distingue-t-il pour mettre une théorie à l'épreuve (cohérence interne, forme logique, comparaison avec d'autres théories, applications empiriques) ?",
      reponse: 4,
      pourquoi: "Quatre : la falsification par les applications empiriques n'en est que la dernière ; les trois autres sont la cohérence interne, la recherche de la forme logique (empirique ou tautologique) et la comparaison avec d'autres théories.",
    },
    {
      id: "r5", niveau: 1, notions: ["demarcation"], type: "qcm",
      question: "Que cherche à établir le problème de la démarcation ?",
      options: [
        o("Un critère qui distingue les théories scientifiques (empiriques) de celles qui ne le sont pas", "Oui : c'est le problème que Popper appelle celui de Kant ; il porte sur le statut d'une théorie, non sur sa vérité.", true),
        o("Un critère qui distingue les théories vraies des théories fausses", "Non : une théorie scientifique peut être fausse (Newton) et une fiction peut dire vrai ; la démarcation ne juge pas de la vérité.", false),
        o("Une méthode pour trouver des idées neuves", "Non : Popper soutient qu'il n'existe pas de logique de la découverte au sens d'une méthode pour avoir des idées.", false),
        o("Une justification de l'induction", "Non : c'est le problème de Hume, que Popper distingue de celui de la démarcation.", false),
      ],
    },
    {
      id: "r6", niveau: 1, notions: ["pseudo"], type: "vraifaux",
      affirmation: "Une théorie qui s'accorde avec n'importe quelle observation possible est, pour Popper, la meilleure des théories.",
      juste: false,
      pourquoi: "Faux : une théorie qui s'accorde avec tout n'interdit rien, donc ne dit rien du monde. La meilleure théorie est celle qui interdit le plus et qui a résisté à des tests sévères.",
    },
    {
      id: "r7", niveau: 2, notions: ["existentiel"], type: "vraifaux",
      affirmation: "L'énoncé « il existe un corbeau non noir » (sans limite d'espace ni de temps) est réfuté par l'observation d'un seul corbeau noir.",
      juste: false,
      pourquoi: "Faux : un corbeau noir ne dit rien des autres corbeaux. Il faudrait examiner tous les corbeaux, partout et toujours, pour réfuter un énoncé existentiel pur : il est vérifiable (on exhibe un cas) mais non falsifiable. Sa négation, « tous les corbeaux sont noirs », est universelle : falsifiable mais non vérifiable.",
    },
    {
      id: "r8", niveau: 2, notions: ["demarcation"], type: "qcm",
      question: "Quelle différence Popper établit-il entre falsifiabilité et falsification ?",
      options: [
        o("La falsifiabilité est la propriété d'une théorie qui pourrait être contredite ; la falsification, le fait qu'elle l'ait effectivement été", "Oui : la première est un critère de scientificité, la seconde un critère de validité (acceptation rationnelle).", true),
        o("La falsifiabilité est le fait d'être contredite ; la falsification, la propriété de pouvoir l'être", "C'est l'inverse de la distinction de Popper.", false),
        o("Ce sont deux mots pour la même chose", "Non : Ptolémée est falsifiable (donc scientifique) et falsifié (donc plus acceptable) ; les deux notions se séparent.", false),
        o("La falsifiabilité mesure la probabilité qu'une théorie soit vraie", "Non : elle ne mesure pas une probabilité ; plus une théorie est falsifiable, moins elle est probable.", false),
      ],
    },
    {
      id: "r9", niveau: 2, notions: ["pseudo"], type: "qcm",
      question: "Lequel de ces énoncés est immunisé contre la réfutation par son vague ?",
      options: [
        o("« Vous connaîtrez cette année un changement important dans votre vie »", "Oui : presque toute vie connaît un changement, de sorte que la prédiction n'exclut rien et est toujours « vérifiée ».", true),
        o("« Au bord du Soleil, la lumière d'une étoile est déviée d'environ 1,75 seconde d'arc »", "Non : la valeur est précise, elle exclut les autres et a pu échouer.", false),
        o("« L'eau pure bout à 100 °C sous la pression atmosphérique normale »", "Non : précis et falsifiable ; une autre température la réfuterait.", false),
        o("« Dans le vide, deux corps de masses différentes tombent avec la même accélération »", "Non : l'énoncé interdit des observations précises (une différence d'accélération).", false),
      ],
    },
    {
      id: "r10", niveau: 2, notions: ["adhoc"], type: "qcm",
      question: "Devant les cratères de la Lune, un aristotélicien suppose qu'une substance transparente et indétectable les comble, pour garder la thèse des sphères parfaites. Pourquoi cette hypothèse est-elle ad hoc ?",
      options: [
        o("Parce qu'elle n'a aucune conséquence testable en dehors du cas qu'elle sauve", "Oui : on ne peut ni voir ni détecter la substance, donc rien ne la met à l'épreuve indépendamment des cratères.", true),
        o("Parce qu'elle est fausse", "Non : on ne qualifie pas une hypothèse d'ad hoc parce qu'elle est fausse, mais parce qu'elle ne sert qu'à sauver la théorie.", false),
        o("Parce qu'elle contredit Galilée", "Non : toute hypothèse rivale contredit la théorie adverse ; ce n'est pas ce qui fait l'ad hoc.", false),
        o("Parce qu'elle vient d'un philosophe et non d'un astronome", "Non : l'origine d'une hypothèse n'est pas un critère ; seule compte sa testabilité.", false),
      ],
    },
    {
      id: "r11", niveau: 2, notions: ["duhem"], type: "formaliser",
      phrase: "Si la théorie et l'hypothèse auxiliaire sont toutes deux vraies, alors la prédiction se réalise.",
      dictionnaire: { p: "La théorie testée est vraie", q: "L'hypothèse auxiliaire est vraie", r: "La prédiction se réalise" },
      attendue: "(p ∧ q) → r",
    },
    {
      id: "r12", niveau: 2, notions: ["pseudo"], type: "vraifaux",
      affirmation: "Pour Popper, une théorie non falsifiable comme la psychanalyse est sans aucun intérêt.",
      juste: false,
      pourquoi: "Faux : Popper précise qu'un discours non scientifique ou « métaphysique » n'est pas pour autant négligeable ; la psychanalyse peut contenir des éléments appelés à entrer dans une psychologie scientifique. Le critère classe un statut, non une valeur.",
    },
    {
      id: "r13", niveau: 2, notions: ["historique"], type: "qcm",
      question: "Pour Kuhn, quand une énigme résiste à la science normale, que met-on le plus souvent en cause ?",
      options: [
        o("Le chercheur, plutôt que la théorie", "Oui : l'échec à résoudre une énigme discrédite le savant ; une anomalie isolée ne suffit pas à faire abandonner un paradigme.", true),
        o("La théorie, qu'on abandonne aussitôt", "Non : c'est ce que décrirait le falsificationnisme naïf, que l'histoire ne confirme pas.", false),
        o("La logique elle-même", "Non : rien dans le propos de Kuhn n'invite à réviser la logique.", false),
        o("Rien : l'anomalie est toujours ignorée", "Non : elle peut s'accumuler jusqu'à la crise ; il faut alors qu'elle soit plus qu'une simple anomalie.", false),
      ],
    },
    {
      id: "r14", niveau: 2, notions: ["panis"], type: "qcm",
      question: "Pourquoi le critère de Panis ne conduit-il pas à admettre l'existence du Yéti, alors qu'elle n'est pas réfutée ?",
      options: [
        o("Parce que l'absence de justification est elle-même une objection pertinente", "Oui : témoignages vagues et contradictoires, aucun spécimen ; la thèse n'est pas réfutée mais n'est pas vraisemblable.", true),
        o("Parce que le Yéti a été réfuté par l'expérience", "Non : Panis ne dit pas qu'il est réfuté ; il dit qu'il est mal justifié.", false),
        o("Parce que les énoncés existentiels sont toujours faux", "Non : un énoncé existentiel peut être vrai ; la question est celle de sa justification.", false),
        o("Parce que seul le sens commun peut trancher", "Non : le critère n'invoque pas le sens commun mais les objections et leur évaluation.", false),
      ],
    },
    {
      id: "r15", niveau: 3, notions: ["duhem"], type: "validite",
      premisses: ["(p ∧ q ∧ s) → r", "¬r"], conclusion: "¬p ∨ ¬q ∨ ¬s",
      consigne: "p : la théorie testée ; q et s : deux hypothèses auxiliaires (instrument, conditions initiales) ; r : la prédiction. La prédiction échoue : au moins une des trois hypothèses est-elle fausse ?",
    },
    {
      id: "r16", niveau: 3, notions: ["duhem"], type: "validite",
      premisses: ["(p ∧ q ∧ s) → r", "¬r"], conclusion: "¬p",
      consigne: "Mêmes prémisses. Peut-on conclure que la théorie p elle-même est fausse ? (Cherche un contre-modèle.)",
    },
    {
      id: "r17", niveau: 3, notions: ["duhem", "adhoc"], type: "validite",
      premisses: ["(p ∧ q ∧ s) → r", "¬r", "q", "s"], conclusion: "¬p",
      consigne: "Cette fois, on tient pour acquises les deux hypothèses auxiliaires q et s. La théorie p est-elle alors réfutée ?",
    },
    {
      id: "r18", niveau: 3, notions: ["limites"], type: "nombre",
      question: "En quelle année Pierre-Laurent Wantzel démontre-t-il l'impossibilité de la trisection de l'angle à la règle et au compas ?",
      reponse: 1837,
      pourquoi: "En 1837. Ce n'est donc pas une énigme non résolue, ni une objection contre la géométrie euclidienne, mais un théorème d'impossibilité démontré dans cette géométrie même.",
    },
    {
      id: "r19", niveau: 3, notions: ["duhem"], type: "qcm",
      question: "Quelle thèse affirme que les mêmes données peuvent s'accorder avec des théories incompatibles entre elles ?",
      options: [
        o("La sous-détermination des théories par les données", "Oui : c'est la difficulté de choisir entre des théories rivales empiriquement équivalentes.", true),
        o("Le holisme du test", "Non : il dit qu'on ne peut assigner l'échec d'une prédiction à une hypothèse précise (difficulté de blâmer), non que des théories rivales s'accordent avec les données.", false),
        o("L'asymétrie entre vérifier et falsifier", "Non : c'est un résultat de logique sur les énoncés universels.", false),
        o("La corroboration", "Non : elle est le compte rendu des épreuves subies, non une thèse sur l'équivalence des théories.", false),
      ],
    },
    {
      id: "r20", niveau: 3, notions: ["historique"], type: "qcm",
      question: "Pour Lakatos, une « expérience cruciale » est :",
      options: [
        o("Un titre conféré après coup à une expérience, quand un programme a été vaincu par un autre", "Oui : aucun énoncé de base accepté n'autorise à lui seul le rejet d'une théorie ; la crucialité se reconnaît rétrospectivement (cas de Michelson et Morley).", true),
        o("Une expérience qui réfute à elle seule et immédiatement une théorie", "Non : c'est ce que Lakatos conteste.", false),
        o("Une expérience qui prouve définitivement une théorie", "Non : aucune expérience ne prouve une théorie générale.", false),
        o("Une expérience qui teste la cohérence interne d'une théorie", "Non : cette épreuve est logique, non expérimentale.", false),
      ],
    },
    {
      id: "r21", niveau: 3, notions: ["adhoc"], type: "qcm",
      question: "L'orbite d'Uranus s'écarte de la prédiction newtonienne. Laquelle de ces hypothèses sauve la théorie sans être ad hoc ?",
      options: [
        o("Une planète inconnue perturbe Uranus, et l'on calcule où la chercher", "Oui : l'hypothèse a une conséquence testable indépendamment (la position de la planète) ; Neptune est observée en 1846.", true),
        o("La gravité cesse de s'appliquer à Uranus", "Elle est ad hoc : sans conséquence testable en dehors du cas à sauver.", false),
        o("Les mesures sur Uranus sont toujours fausses, sans qu'on sache pourquoi", "C'est le stratagème qui consiste à mettre en doute l'observation : aucun test ne la soutient.", false),
        o("Uranus n'est pas une planète au sens où Newton l'entendait", "Redéfinition ad hoc du terme pour exclure le cas gênant.", false),
      ],
    },
    {
      id: "r22", niveau: 3, notions: ["limites"], type: "nombre",
      question: "Combien d'interactions fondamentales la physique distingue-t-elle (électromagnétique, forte, faible, gravitationnelle), dont la gravitation n'est pas incorporée à la théorie quantique des champs ?",
      reponse: 4,
      pourquoi: "Quatre : électromagnétique, forte, faible et gravitationnelle ; seule la gravitation n'est pas incorporée au cadre de la théorie quantique des champs.",
    },
    {
      id: "r23", niveau: 3, notions: ["panis"], type: "qcm",
      question: "Lakatos et Feyerabend objectent que les objections sont aussi faillibles que les positions qu'elles visent. Quelle est la réponse de Panis ?",
      options: [
        o("On applique le critère aux objections elles-mêmes : une position n'est écartée que par des objections qui ne rencontrent pas d'objection", "Oui : le doute est intégré à la procédure, qui évalue les objections comme des positions.", true),
        o("Il renonce à parler d'objections", "Non : son critère repose sur elles.", false),
        o("Il soutient que les objections sont infaillibles", "Non : il admet précisément leur faillibilité.", false),
        o("Il demande qu'on tranche par un vote de la communauté", "Non : le critère n'est pas un vote.", false),
      ],
    },
    {
      id: "r24", niveau: 3, notions: ["degres"], type: "qcm",
      question: "Que montre l'exemple des « Quarfs » (êtres passe-murailles qui raffolent des melons frais) ?",
      options: [
        o("Que la réfutabilité seule est insuffisante : une hypothèse ridicule peut être réfutable", "Oui : on la réfuterait en laissant un melon dans une maison close ; elle serait pourtant scientifique d'après ce critère seul, ce qui montre qu'il est trop large.", true),
        o("Que les Quarfs existent", "Non : l'exemple est imaginé pour tester le critère.", false),
        o("Que toute hypothèse non empirique est irréfutable", "Non : l'exemple porte sur une hypothèse empirique, réfutable, et ridicule.", false),
        o("Que la falsification est impossible", "Non : elle est ici facile à imaginer.", false),
      ],
    },
    {
      id: "r25", niveau: 4, notions: ["duhem"], type: "vraifaux",
      affirmation: "Contrairement à Duhem, dont la thèse porte sur la physique, Quine étend le holisme à l'ensemble de nos énoncés, y compris ceux de la logique et des mathématiques.",
      juste: true,
      pourquoi: "Vrai : dans « Les deux dogmes de l'empirisme » (1951), Quine soutient qu'aucun énoncé n'est à l'abri de la révision, et cite même la révision proposée du tiers exclu pour simplifier la physique quantique. Il propose cependant une maxime de moindre mutilation, qui limite l'arbitraire.",
    },
    {
      id: "r26", niveau: 4, notions: ["adhoc"], type: "qcm",
      question: "Dans la typologie de Lakatos, une hypothèse qui a un excédent de contenu empirique, mais dont aucune des prédictions nouvelles n'a été corroborée, est :",
      options: [
        o("Ad hoc 2", "Oui : elle est testable (excédent de contenu), mais n'a pas encore tenu ses promesses.", true),
        o("Ad hoc 1", "Non : l'ad hoc 1 n'a aucun excédent de contenu empirique sur la théorie précédente.", false),
        o("Ad hoc 3", "Non : l'ad hoc 3 est contraire à l'esprit (l'heuristique positive) du programme, même si elle n'est ni 1 ni 2.", false),
        o("Pas ad hoc du tout", "Non : sans corroboration, l'hypothèse reste suspecte au sens de Lakatos.", false),
      ],
    },
    {
      id: "r27", niveau: 4, notions: ["duhem"], type: "nombre",
      question: "La prédiction r échoue (r est fausse) et l'on ne tient aucune auxiliaire pour acquise. Parmi les huit valuations de p, q, s, combien rendent vraie la prémisse « (p ∧ q ∧ s) → r » tout en laissant la théorie p vraie ?",
      reponse: 3,
      pourquoi: "Comme r est faux, la prémisse n'est vraie que si p ∧ q ∧ s est faux. Avec p vrai, il faut que q ∧ s soit faux : (q, s) peut valoir (V, F), (F, V) ou (F, F), soit 3 valuations. La théorie peut donc survivre à l'échec : c'est le holisme de Duhem.",
    },
    {
      id: "r28", niveau: 4, notions: ["historique"], type: "qcm",
      question: "Quelle est l'objection de Watkins à la thèse selon laquelle les théories naissent réfutées ?",
      options: [
        o("Les théories citées n'étaient pas réfutées si l'on entend par réfutation une incompatibilité avec les évidences empiriques admises à l'époque", "Oui : c'est son analyse ; Panis répond que sa notion de réfutation est trop étroite, car il y a d'autres objections que l'incompatibilité empirique.", true),
        o("Toutes les théories sont réfutées dès leur naissance", "Non : c'est la thèse de Lakatos que Watkins discute.", false),
        o("La réfutation n'a aucune importance en science", "Non : Watkins est un faillibiliste qui préfère les théories qui résistent le mieux à la critique.", false),
        o("Seules les théories mathématiques sont réfutables", "Non : le débat porte sur les théories empiriques.", false),
      ],
    },
    {
      id: "r29", niveau: 4, notions: ["limites"], type: "qcm",
      question: "Laquelle de ces propositions n'est pas l'une des quatre raisons rationnelles de maintenir une position réfutée selon Panis ?",
      options: [
        o("Elle est soutenue par la majorité de la communauté scientifique", "Oui, c'est l'intrus : l'accord de la communauté ne justifie pas à lui seul le maintien d'une position réfutée.", true),
        o("Elle est plus efficace que toute autre dans son domaine", "C'est la première raison (efficacité).", false),
        o("Elle est une étape nécessaire vers une théorie meilleure", "C'est la deuxième raison.", false),
        o("L'objection qui la vise n'est qu'apparente", "C'est la quatrième raison (objection non fondée ou intégrée plus tard).", false),
      ],
    },
    {
      id: "r30", niveau: 4, notions: ["limites"], type: "vraifaux",
      affirmation: "Pour Panis, la question du critère de préférence est descriptive : elle demande pourquoi les savants ont, de fait, préféré une théorie.",
      juste: false,
      pourquoi: "Faux : elle est normative (pourquoi devrait-on préférer ?). Panis écarte les considérations psychologiques et sociologiques, comme la logique déductive prescrit ce que doit être un bon raisonnement sans s'appuyer sur la psychologie du raisonnement réel. Le point de vue descriptif des historiens est complété, non infirmé.",
    },
    {
      id: "r31", niveau: 4, notions: ["limites"], type: "qcm",
      question: "Au XIXe siècle, l'orbite de Mercure s'écarte de la prédiction newtonienne et aucune théorie meilleure n'existe encore. Selon la règle du rejet comparatif, rejeter alors la mécanique de Newton était :",
      options: [
        o("Irrationnel : on ne rejette une position que devant une position meilleure", "Oui : l'anomalie ne suffit pas ; elle devient réfutation de Newton quand Einstein l'explique mieux, en 1915.", true),
        o("Rationnel, car toute anomalie impose le rejet", "Non : c'est ce que refuse la règle (et la critique de la « dureté méthodologique »).", false),
        o("Rationnel, car Newton n'avait pas de preuve", "Non : aucune théorie n'est prouvée ; l'absence de preuve ne fonde pas le rejet.", false),
        o("Sans signification, car Mercure n'est pas une anomalie", "Non : l'anomalie est connue et chiffrée dès le milieu du XIXe siècle.", false),
      ],
    },
    {
      id: "r32", niveau: 4, notions: ["degres"], type: "vraifaux",
      affirmation: "Selon Panis, la scientificité d'un discours varie avec le temps : un exposé tenu pour scientifique à une époque peut ne plus l'être quand des rivales sérieuses apparaissent.",
      juste: true,
      pourquoi: "Vrai : c'est le cas des *Éléments* d'Euclide, dont les axiomes n'avaient pas de rivales sérieuses à l'époque ; avec les géométries non euclidiennes, un tel exposé ne serait plus tenu pour scientifique. La scientificité peut même revenir si les rivales disparaissent.",
    },
    {
      id: "r33", niveau: 4, notions: ["panis", "adhoc"], type: "qcm",
      question: "À l'objection que toute position réfutée peut être sauvée par une hypothèse ad hoc, que répond Panis ?",
      options: [
        o("La position augmentée n'est plus la même position : c'est une autre, qu'on juge à son tour", "Oui : toute modification du contenu empirique crée un nouveau système, à comparer à l'ancien selon le critère de préférence.", true),
        o("Il interdit toute modification d'une position", "Non : modifier est possible ; ce qui change, c'est qu'on a désormais une autre position.", false),
        o("Il juge que l'hypothèse ad hoc est toujours acceptable", "Non : elle est jugée comme toute position, à ses résultats comparés.", false),
        o("Il assimile sa « position » au « programme de recherche » de Lakatos", "Non : il distingue les deux, le programme pouvant intégrer des hypothèses ad hoc sans changer de nature.", false),
      ],
    },
    {
      id: "r34", niveau: 5, notions: ["limites"], type: "qcm",
      question: "Pourquoi l'argument « toute acceptation d'une position a des causes non rationnelles, donc il est vain de chercher un critère rationnel » est-il contestable ?",
      options: [
        o("Offerte comme thèse rationnelle, elle se contredit ; offerte comme simple relevé causal, elle ne répond pas à la question normative", "Oui : si toutes les acceptations ont des causes non rationnelles, la thèse sociologique l'est aussi ; et décrire pourquoi on a préféré ne dit pas pourquoi on devrait préférer.", true),
        o("Elle est réfutée par une expérience célèbre", "Non : aucune expérience ne la réfute ; l'objection est logique.", false),
        o("Elle est fausse parce que les savants sont toujours rationnels", "Non : Panis n'affirme pas cela ; il admet l'intrusion de facteurs psychologiques et sociologiques.", false),
        o("Elle viole le principe du tiers exclu", "Non : le tiers exclu n'est pas en cause.", false),
      ],
    },
    {
      id: "r35", niveau: 5, notions: ["demarcation", "popper"], type: "qcm",
      question: "Lequel de ces énoncés est un contresens sur Popper ?",
      options: [
        o("« La falsifiabilité est un critère de signification : ce qui n'est pas falsifiable est dépourvu de sens. »", "C'est le contresens : Popper sépare démarcation et signification (c'est le Cercle de Vienne qui proposait un critère de signification) ; une proposition métaphysique peut avoir un sens et même être vraie.", true),
        o("« Une théorie corroborée n'est pas pour autant prouvée. »", "Exact : la corroboration est le bilan de la résistance à des tests sévères.", false),
        o("« Falsifiable ne veut pas dire falsifié. »", "Exact : le premier terme décrit la forme de la théorie, le second son sort.", false),
        o("« Plus une théorie interdit de choses, plus elle est testable. »", "Exact : le contenu empirique d'une loi est ce qu'elle exclut.", false),
      ],
    },
    {
      id: "r36", niveau: 5, notions: ["degres", "limites"], type: "qcm",
      question: "Panis distingue la scientificité et la validité. Que peut-on en tirer ?",
      options: [
        o("Une théorie très scientifique (qui a confronté beaucoup de rivales) peut être rejetée, et une théorie peu scientifique peut être meilleure que ses rivales connues", "Oui : les deux axes sont indépendants ; la scientificité mesure la qualité de l'examen, la validité décide de l'acceptation.", true),
        o("Une théorie scientifique est toujours valide", "Non : Ptolémée et Newton sont (ont été) scientifiques sans être valides.", false),
        o("La validité se déduit du nombre de rivales examinées", "Non : le nombre ne décide pas d'une acceptation.", false),
        o("Les deux notions sont synonymes", "Non : Panis les sépare expressément.", false),
      ],
    },
    {
      id: "r37", niveau: 5, notions: ["degres"], type: "vraifaux",
      affirmation: "Selon Panis, le critère de la confrontation des positions concurrentes remet en cause le critère de réfutabilité de Popper.",
      juste: false,
      pourquoi: "Faux : Panis présente le critère de la confrontation comme un critère rationnel qui complète, sans le remettre en cause, celui de la réfutabilité : plus une théorie satisfait aux deux, plus elle est scientifique.",
    },
    {
      id: "r38", niveau: 5, notions: ["duhem", "panis"], type: "formaliser",
      phrase: "Il est faux que la théorie et l'hypothèse auxiliaire soient toutes deux vraies.",
      dictionnaire: { p: "La théorie testée est vraie", q: "L'hypothèse auxiliaire est vraie" },
      attendue: "¬(p ∧ q)",
    },
  ],
};
