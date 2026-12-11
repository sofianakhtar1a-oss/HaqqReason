import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const savoirVraiCroyance: Chapitre = {
  id: "savoir-vrai-croyance",
  titre: "Savoir, croyance, vérité : définir la connaissance",
  resume:
    "Les degrés du connaître (doxa, épistèmè, échelle d'Aristote), la croyance, l'opinion et l'acceptation, ce que la connaissance demande à la vérité (consensus, quête progressive, nafs al-amr), la définition de la connaissance et sa version modeste, Gettier et ses réponses, le fiabilisme, les sens de la certitude et l'énigme de l'erreur dans le Théétète.",
  notions: [
    { id: "echelle", nom: "Doxa, épistèmè et l'échelle aristotélicienne du connaître" },
    { id: "connaitre", nom: "Les sens de « connaître » et la définition de la connaissance" },
    { id: "degres", nom: "Savoir et opinion : dichotomie ou différence de degré" },
    { id: "croyance", nom: "Croyance, acceptation et action sans conviction (Peirce, Clifford, Cohen)" },
    { id: "autorite", nom: "Jugement personnel, autorité, taqlīd et ijtihād" },
    { id: "consensus", nom: "La théorie consensuelle de la vérité (Habermas) et l'objection de l'accord situé" },
    { id: "vrai-objectif", nom: "Vérité objective, quête progressive et nafs al-amr" },
    { id: "modeste", nom: "La définition modeste : croyance sans objection actuelle (Panis, Austin, Lewis)" },
    { id: "gettier", nom: "Gettier, ses réponses et la réponse par la hiérarchie sujet/lecteur" },
    { id: "fiabilisme", nom: "Fiabilisme, internalisme et externalisme" },
    { id: "certitude", nom: "Certitude : sens, illusions, Wittgenstein et sa critique" },
    { id: "erreur", nom: "Savoir et erreur : l'aporie de la fausse opinion dans le Théétète" },
  ],
  sections: [
    {
      id: "doxa-episteme",
      titre: "Doxa et épistèmè : l'échelle des degrés du connaître",
      blocs: [
        {
          b: "p",
          t: "L'introduction du domaine a posé la distinction de départ : l'*epistèmè* est le savoir établi, la *doxa* l'opinion (voir le chapitre « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance »). Il reste à voir que cette opposition n'est pas un fossé net mais une **échelle** : les Grecs ont décrit des degrés, et la question moderne est de savoir si l'on peut encore tracer une frontière quand tout savoir humain est faillible.",
        },
        { b: "h", t: "Platon : la doxa entre l'être et le non-être" },
        {
          b: "p",
          t: "Dans la *République* (V, 476-480), Platon fait correspondre à chaque pouvoir de l'âme un domaine. Le savoir porte sur **ce qui est**, l'ignorance sur **ce qui n'est pas**. L'opinion, elle, porte sur ce qui est et n'est pas à la fois : les nombreuses choses belles se montrent aussi laides, les choses doubles aussi moitiés. Elle occupe donc une position intermédiaire : plus obscure que le savoir, plus claire que l'ignorance. Ceux qui ne s'attachent qu'à ces apparences multiples sont les *philodoxes*, que Platon oppose aux philosophes ; le mot est déjà expliqué dans l'introduction.",
        },
        {
          b: "p",
          t: "La **ligne divisée** (*République* VI, 509d-511e) précise l'échelle en quatre segments. Platon y range les segments selon leur degré de clarté, décroissant à mesure qu'on descend (511e).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Eikasia : la conjecture", t: "Le premier degré de l'opinion : on saisit des images, ombres et reflets des choses sensibles." },
            { titre: "Pistis : la croyance", t: "Le second degré de l'opinion : on tient pour réels les êtres sensibles eux-mêmes, animaux, plantes, objets fabriqués." },
            { titre: "Dianoia : la pensée discursive", t: "Le premier degré de l'intelligible : le géomètre raisonne à partir d'hypothèses qu'il ne justifie pas, en s'aidant de figures." },
            { titre: "Noèsis : l'intellection", t: "Le second degré de l'intelligible : l'esprit remonte des hypothèses au principe et redescend des principes aux conséquences, sans recourir à rien de sensible." },
          ],
        },
        {
          b: "rem",
          t: "Platon n'est pas aussi rigide qu'on le dit : dans le *Timée* (29b-d), il juge que le discours sur le monde sensible ne peut être qu'un récit **vraisemblable** (*eikôs logos*), et non un savoir indiscutable. C'est déjà l'idée d'un degré de crédibilité qui n'est ni l'ignorance ni la science parfaite.",
        },
        { b: "h", t: "Aristote : de la sensation à l'intellect" },
        {
          b: "histoire",
          titre: "Aristote, Métaphysique A 1 et Seconds Analytiques II 19",
          t: [
            "Aristote décrit une montée en cinq temps. La **sensation** (*aisthèsis*) est commune aux animaux. Chez certains, elle laisse une trace : la **mémoire** (*mnémè*). Plusieurs souvenirs du même type forment l'**expérience** (*empeiria*). De l'expérience naissent l'**art** (*technè*) et la **science** (*épistèmè*). Enfin, les principes premiers dont la science part ne se démontrent pas : c'est l'**intellect** (*noûs*) qui les saisit (*Seconds Analytiques* II 19, 99b-100b).",
            "L'exemple d'Aristote (*Métaphysique* A 1, 981a) : l'expérience sait que tel remède a guéri Callias, puis Socrate, puis d'autres ; l'art sait qu'il guérit tous les malades de telle constitution, et il sait **pourquoi**. La différence n'est pas la quantité de cas, mais la connaissance de la cause et de l'universel.",
          ],
        },
        {
          b: "p",
          t: "L'échelle d'Aristote ne remplace pas celle de Platon : elle la rend génétique (elle raconte comment on monte) alors que la ligne divisée la rend ontologique (elle range des objets). Dans les deux cas, le sommet est une saisie des principes, et ce sommet pose le problème de la fondation : voir le chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve ». La tradition islamique range de même les adhésions en degrés, de la certitude (*yaqīn*) à l'opinion (*ẓann*) et au doute : voir, dans la logique « La logique arabe classique (manṭiq) », le chapitre « Concept et jugement », et, pour les hiérarchies de Rāzī, « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ».",
        },
        {
          b: "rem",
          titre: "doxographie, doxologie, paradoxe",
          t: "La racine *doxa* donne d'autres mots. La **doxographie** est le recueil des opinions des philosophes (le modèle antique est Diogène Laërce, *Vies et doctrines des philosophes illustres*, au IIIᵉ siècle de notre ère). La **doxologie** désigne, en liturgie chrétienne, une formule de louange : *doxa* y veut dire « gloire », un autre sens du mot grec. Le **paradoxe** (*para-doxa*) est ce qui va contre l'opinion reçue.",
        },
        { b: "h", t: "Quand le savoir devient faillible : la dichotomie se défait-elle ?" },
        {
          b: "p",
          t: "Dans la tradition, savoir et opinion s'excluent. Le savoir est certain ou irréfutable ; l'opinion est une croyance qui peut être fausse. L'idée d'un « savoir faillible » sonne alors contradictoire. On la retrouve chez Platon (le *Théétète* fait du savoir un état qui ne se trompe pas), chez Spinoza (le *Court traité*, II, 1-2, distingue l'opinion, la croyance vraie et la connaissance claire, et réserve à la dernière la certitude) et, aujourd'hui, chez David Lewis, pour qui dire « je sais que P, mais peut-être que non P » sonne mal (« Elusive Knowledge », 1996).",
        },
        {
          b: "def",
          titre: "la thèse de Panis : opinion et connaissance comme degrés d'une même chose",
          t: [
            "Panis soutient que, si l'on n'a aucune fondation absolue, toute croyance humaine est faillible, y compris les théories scientifiques. La croyance certaine, au sens fort, n'est donc possible que pour des propositions finies à prétentions limitées. Il n'y a plus deux espèces (savoir infaillible, opinion faillible) mais une seule, la croyance faillible, avec des **degrés**.",
            "Il définit alors l'**opinion** comme une croyance exempte d'objections connues, mais dont on ne prétend pas avoir vérifié qu'elle résiste aux positions concurrentes. Plus on confronte une position à ses rivales connues, plus elle s'éloigne de l'opinion et s'approche de la connaissance : la différence est de degré, fonction du nombre de rivales examinées.",
          ],
        },
        {
          b: "ex",
          t: "« Je crois que Jean est parti » est plus faible que « je sais que Jean est parti ». De même, un sondage d'opinion vaut moins qu'une connaissance scientifique : le sondage ne prétend pas avoir écarté les explications rivales, la science, si.",
        },
        {
          b: "histoire",
          titre: "Mill et l'opinion jamais contestée",
          t: "Mill (*De la liberté*, 1859, chap. 2) soutient qu'une opinion vraie qu'on n'a jamais laissé contester n'est tenue que comme un préjugé : celui qui ne connaît que son propre côté d'une question en connaît à peine ce côté. Panis rejoint cette thèse : une position qui n'a pas affronté ses rivales n'a pas gagné le titre de connaissance.",
        },
        {
          b: "piege",
          titre: "l'opinion n'est pas la fausse science",
          t: "Dans cette thèse, l'opinion ne prétend pas être connaissance : celui qui dit « à mon avis » ne se donne pas pour savant. Ce qu'il faut distinguer, c'est la **pseudo-connaissance**, qui consiste à dire « je sais » sans avoir satisfait aux exigences : une tromperie, et non un degré de plus.",
        },
        {
          b: "rem",
          t: "Savoir ou opinion décrit un **statut épistémique** (combien de confrontations la position a subies). La validité, elle, dit si la position est la meilleure ou la plus acceptable : voir « L'acceptabilité rationnelle : vraisemblance et critère de préférence ». Les deux axes sont indépendants : une opinion peut être vraie ou meilleure que ses rivales, et une connaissance peut se révéler fausse.",
        },
        {
          b: "retenir",
          t: [
            "Platon : la doxa porte sur ce qui est et n'est pas ; la ligne divisée la scinde en conjecture et croyance, au-dessus desquelles viennent la pensée discursive et l'intellection.",
            "Aristote : sensation, mémoire, expérience, art et science, puis intellect qui saisit les principes ; la science sait la cause.",
            "La dichotomie classique oppose un savoir infaillible à une opinion faillible ; si tout est faillible, la différence devient une affaire de degré.",
            "Le statut (savoir ou opinion) et la validité sont deux axes différents.",
          ],
        },
      ],
    },
    {
      id: "croyance-opinion-acceptation",
      titre: "Croyance, opinion, acceptation",
      blocs: [
        {
          b: "p",
          t: "Le mot « croire » est piégé : on croit en Dieu, on croit que demain sera beau, on croit un témoin. Nous retiendrons le sens où **croire que P** est tenir P pour vrai. La nature mentale de cet état (disposition, représentation, attitude interprétée) relève de la philosophie de l'esprit : voir le chapitre « Intentionnalité, croyance et contenu mental ». Ici, une seule question : ce qu'on est en droit de **faire** de ses croyances.",
        },
        { b: "h", t: "Croyance et acceptation" },
        {
          b: "def",
          titre: "croyance et acceptation",
          t: [
            "**Croire** que P, c'est tenir P pour vrai, avec une adhésion qui n'est pas affaire de choix : on ne croit pas à volonté.",
            "**Accepter** que P, c'est décider de tenir P pour prémisse dans un contexte (un raisonnement, une expérience, une décision), sans nécessairement y adhérer. L. J. Cohen (*An Essay on Belief and Acceptance*, 1992) en fait un acte volontaire, lié à un contexte, et Michael Bratman (1992) y voit une politique de raisonnement adaptée à un projet.",
          ],
        },
        {
          b: "ex",
          titre: "la meilleure théorie du moment",
          t: "Les physiciens jugent la mécanique quantique la meilleure théorie actuelle de la matière ; ils la prennent pour prémisse de leurs calculs. Beaucoup attendent pourtant qu'elle soit un jour dépassée. Ils l'**acceptent** sans la **croire** au sens d'une adhésion sans réserve. C'est le sens qu'il faut garder pour l'acceptabilité rationnelle, qui n'est pas un sentiment de conviction.",
        },
        {
          b: "histoire",
          titre: "Peirce : la croyance n'a pas sa place dans la science pure",
          t: "Peirce lie la croyance à l'action : croire une proposition, c'est être prêt à agir sur elle quand l'enjeu est vital. Dans ses conférences de 1898, reprises dans les *Collected Papers* (vol. 1), il estime que la science pure, qui ne cherche pas à agir, n'a pas à croire : elle se contente d'hypothèses provisoires,.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La croyance est liée à l'action : croire que P, c'est être prêt à agir sur P dans les crises de la vie.",
            "La science pure n'a pas pour but d'agir.",
            "Donc la science n'a pas à croire : elle accepte provisoirement.",
            "Refuser de croire au sens d'une adhésion qui exclut toute objection favorise l'enquête, puisque rien n'est fermé.",
          ],
        },
        {
          b: "p",
          t: "Cette thèse a des défenseurs : Claudine Tiercelin (*Le doute en question*, 2005) ; des commentateurs de Popper la reprennent pour dédramatiser le problème de l'induction en séparant croyance et connaissance. Elle a aussi un adversaire célèbre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Clifford : une éthique de la croyance", t: "W. K. Clifford (« The Ethics of Belief », 1877) : il est toujours et partout mal de croire quoi que ce soit sur des preuves insuffisantes. L'exemple de l'armateur qui se persuade que son navire est sûr, et qui laisse partir des émigrants, montre que la croyance a des conséquences et engage la responsabilité." },
            { titre: "James : le droit de croire", t: "William James (« The Will to Believe », 1896) répond que, dans certaines options (vives, imposées, importantes) que les preuves ne peuvent trancher, nous avons le droit de laisser notre sensibilité décider." },
            { titre: "Panis contre Clifford", t: "Si l'exigence de Clifford est de n'avoir que des preuves suffisantes au sens de preuves décisives, elle est aussi inaccessible que le savoir absolu : personne ne la satisfait. Lue comme l'exigence de ne tenir que des positions sans objection pertinente connue, elle devient praticable, mais elle parle alors d'acceptation, non de croyance." },
          ],
        },
        {
          b: "rem",
          titre: "agir sans conviction",
          t: "La vie courante est pleine de choix entre des options toutes imparfaites : on vote pour le candidat le moins mauvais sans le croire bon. L'absence de conviction est alors un signe de lucidité, non d'irrationalité. Descartes l'avait vu dans sa morale provisoire (*Discours de la méthode*, III) : il faut imiter les voyageurs égarés dans une forêt, qui marchent droit dans une direction choisie sans la croire la meilleure, plutôt que de tourner en rond.",
        },
        {
          b: "piege",
          titre: "acceptable, vrai, cru : trois choses",
          t: "Une position peut être **acceptable** sans être crue (le physicien), **crue** sans être acceptable (la superstition), **vraie** sans être ni l'un ni l'autre. Pour la distinction entre vérité et acceptabilité rationnelle (Putnam, Rorty), voir le chapitre « Sens, référence, vérité et signification » du domaine du langage.",
        },
        { b: "h", t: "Opinion, jugement personnel et autorité" },
        {
          b: "p",
          t: "Pour qu'un jugement soit authentique, il doit être celui de la personne. Un jugement délégué (« je pense ce qu'on pense ») n'est pas un jugement : c'est un relais. La responsabilité suppose un droit propre au jugement. Cela n'interdit pas de s'appuyer sur la compétence d'autrui : on se fie au médecin, à l'astronome. Le consensus d'une communauté devient une autorité collective, légitime tant qu'elle ne bascule pas dans l'abus.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "On évite de juger par soi-même par crainte de l'erreur, ou parce qu'en pensant comme le plus grand nombre on se croit dans le vrai.",
            "Qui ne pense pas par soi ne risque pas l'erreur personnelle.",
            "Autrefois l'autorité de Dieu, du monarque ou du pontife fixait le vrai ; aujourd'hui, la mesure devient le plus grand nombre ou le spécialiste.",
            "La forme change, non la disposition : ne pas juger par soi-même.",
            "Or c'est le travail de la pensée, et non l'adoption d'idées reçues, qui fait l'expérience du penseur.",
          ],
        },
        {
          b: "p",
          t: "Deux fautes de raisonnement sont visées : l'*argumentum ad populum* (« tout le monde le croit, donc c'est vrai ») et le mauvais appel à l'autorité. Voir le chapitre « Les sophismes : les reconnaître, y répondre » de la logique « Argumentation formelle ». L'appel à l'expert reste légitime quand l'expert est compétent dans le domaine, indépendant des intérêts en jeu, et en accord avec ses pairs (c'est le sens des questions critiques de Walton ; voir « Les schémas d'argumentation, un par un »).",
        },
        {
          b: "histoire",
          titre: "taqlīd et ijtihād",
          t: "La théologie et le droit islamiques ont donné à cette question deux mots. Le **taqlīd** est le fait de suivre l'avis d'autrui sans connaître son argument ; l'**ijtihād** est l'effort personnel pour former un jugement. Les juristes distinguent ceux qui peuvent former un avis et ceux qui doivent suivre un savant. En théologie, les écoles se divisent sur la foi du *muqallid* (celui qui croit par imitation) : certaines la jugent insuffisante faute de réflexion (*naẓar*), d'autres la tiennent pour valable mais lacunaire. L'obligation de réfléchir est traitée dans « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ».",
        },
        {
          b: "p",
          t: "Le Coran invite à ne pas affirmer sans connaissance :",
        },
        {
          b: "p",
          t: "« وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِۦ عِلْمٌ إِنَّ ٱلسَّمْعَ وَٱلْبَصَرَ وَٱلْفُؤَادَ كُلُّ أُو۟لَٰٓئِكَ كَانَ عَنْهُ مَسْـُٔولًا » (Coran 17:36). Traduction : « Ne poursuis pas ce dont tu n'as aucune connaissance : l'ouïe, la vue et le cœur, de tout cela il sera demandé compte. »",
        },
        {
          b: "rem",
          t: "Les commentateurs en tirent d'abord l'interdiction de témoigner ou de juger sans savoir. La question de savoir si le verset exclut aussi l'opinion probable (*ẓann*) est discutée : les juristes fondent des règles sur une opinion dominante (*ẓann ghālib*), et ils ne voient pas là une violation du verset. On retrouve la distinction entre croire sans réserve et accepter une position suffisamment éprouvée pour agir.",
        },
        {
          b: "retenir",
          t: [
            "Croire, c'est tenir pour vrai sans choix ; accepter, c'est prendre une proposition pour prémisse dans un contexte.",
            "Peirce : la science pure accepte provisoirement et ne croit pas ; Clifford lui oppose l'exigence de preuves suffisantes, James le droit de croire.",
            "Agir sans conviction peut être rationnel.",
            "Un jugement authentique est personnel ; l'appel à l'expert n'est légitime que sous conditions.",
          ],
        },
      ],
    },
    {
      id: "theories-verite",
      titre: "Théories de la vérité (correspondance, consensus, nafs al-amr)",
      blocs: [
        {
          b: "p",
          t: "Qu'est-ce que la vérité, que la connaissance doit viser ? La carte générale des théories (correspondance, cohérence, pragmatisme, consensus, déflationnisme), les usages de « vrai » et la hiérarchie de Tarski sont dans le chapitre « Sens, référence, vérité et signification » du domaine du langage. Ce que rend vrai un énoncé est étudié dans la logique « Vérifacteurs : ce qui rend vrai ». Ici, nous gardons ce dont la définition de la connaissance a besoin : le consensus et son objection, la vérité comme quête, l'argument pour une vérité objective et le *nafs al-amr*.",
        },
        {
          b: "rem",
          titre: "vérité empirique et validité",
          t: "Panis distingue le code de la **vérité empirique**, qui qualifie les énoncés portant sur le monde objectif et mobilise à la fois les dimensions sémantique et pragmatique du langage, et le concept plus général de **validité**, qui s'applique aussi aux énoncés normatifs ou à ceux d'un système formel hypothétique. Cette distinction est développée dans « Prédication et prétention à la validité ».",
        },
        { b: "h", t: "La vérité comme consensus : Habermas" },
        {
          b: "def",
          titre: "théorie consensuelle de la vérité",
          t: [
            "Selon la théorie consensuelle, ce qui rend un énoncé vrai est l'**assentiment potentiel de tous les autres** : est vrai ce qui obtiendrait l'accord rationnel de tous dans une situation idéale de parole, faux ce qui ne l'obtiendrait pas. Habermas la défend dans « Wahrheitstheorien » (1973), après Apel, qui y rattache le faillibilisme et la fondation ultime.",
            "Le sens de « vrai » est alors fonction de l'exigence d'un consensus rationnel : une exigence que le locuteur élève nécessairement dès qu'il affirme.",
          ],
        },
        {
          b: "p",
          t: "Habermas lui-même a ensuite séparé la vérité de la justification (voir la carte des théories dans « Sens, référence, vérité et signification »). Panis, lui, objecte à la version simple :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout accord rationnel est situé dans le temps : il est, selon l'expression de Panis, « provincial par rapport à l'avenir ».",
            "De meilleurs arguments peuvent survenir plus tard.",
            "Donc un accord rationnel actuel ne garantit pas la validité : un argument convaincant ici et maintenant peut se révéler faux dans une autre situation épistémique, ce que Habermas reconnaît.",
          ],
        },
        {
          b: "ex",
          titre: "la somme des angles d'un triangle",
          t: "« La somme des angles d'un triangle vaut deux angles droits » fait l'objet d'un accord rationnel en conditions idéales, dans la géométrie d'Euclide. Elle n'est vraie que dans le plan euclidien : sur une sphère, ou dans une géométrie elliptique, la somme est supérieure. L'accord idéal ne l'a donc pas rendue vraie absolument.",
        },
        {
          b: "p",
          t: "Un défenseur du consensus peut répondre que la situation idéale inclut tous les arguments possibles, y compris ceux de l'avenir. L'objection se déplace alors : une situation idéale ne peut jamais être reconnue comme réalisée, ce qui rend le critère inopérant. Panis annonce qu'on peut identifier accord rationnel et validité si l'on modifie le concept de validité : voir « L'acceptabilité rationnelle : vraisemblance et critère de préférence ».",
        },
        { b: "h", t: "La vérité comme quête progressive" },
        {
          b: "p",
          t: "La position réaliste popperienne tient que la vérité est **objective**, mais jamais certaine : elle n'est pas donnée, elle se construit par le tri entre l'erreur et la non-erreur. Elle est universelle et éternelle, aussi permanente que la matière, mais notre accès à elle est une quête qui avance par élimination d'erreurs. Distinguer la vérité (propriété de l'énoncé) de sa certitude est précisément ce qui permet de la chercher.",
        },
        {
          b: "p",
          t: "Dans un cours d'épistémologie, H. Regnauld range les conceptions de la vérité scientifique en trois familles. C'est une grille d'auteur, utile mais simplificatrice.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Vrai par l'essence", t: "Le vrai est inaltérable, comme l'or. Des faits « robustes », non construits (Popper) ; une forme ou structure de l'espace (Kant)." },
            { titre: "Vrai par la vérification", t: "Le vrai se vérifie : par la logique et l'épistémologie analytique (héritée de Wittgenstein), ou par la démonstration expérimentale et le pragmatisme. Carnap en est rapproché par l'induction." },
            { titre: "Vrai par le rapport de force", t: "Le vrai est construit et affirmé, selon des jeux de pouvoir (Kuhn, Latour, Foucault). Le réalisme de Popper s'y oppose." },
          ],
        },
        {
          b: "piege",
          titre: "les rattachements sont schématiques",
          t: "Kuhn n'est pas un constructiviste social pur : son analyse des paradigmes laisse place à des critères de choix (précision, cohérence, portée, simplicité, fécondité). Carnap est plutôt un vérificationniste logique (voir « Sens, référence, vérité et signification » pour le principe de vérification), non un partisan de l'induction naïve. Et Popper n'est pas dans la famille de l'essence : sa vérité est un idéal régulateur, jamais un acquis. Lis cette grille comme un repérage commode, non comme une classification juste.",
        },
        {
          b: "histoire",
          titre: "Bernard Williams : vérité et véracité",
          t: "Dans *Truth and Truthfulness* (2002 ; traduit en français sous le titre *Vérité et véracité*, 2006), Bernard Williams distingue le problème de la vérité (existe-t-elle, la connaît-on ?) et celui de la **véracité** : les vertus de la sincérité et de l'exactitude. La vérité est-elle un enjeu scientifique, métaphysique ou moral ? Williams soutient qu'on ne peut se passer de ces vertus même si l'on doute de la vérité absolue.",
        },
        { b: "h", t: "Un argument pour la vérité objective : le juge qui se trompe" },
        {
          b: "p",
          t: "On attribue à Popper un argument politique : sans vérité ni faits objectifs, ni ordre de droit, ni justice, ni liberté ne tiennent. Si rien n'était objectivement le cas, un juge ne pourrait jamais se tromper sur les faits : il n'aurait ni tort ni raison. Or un ordre de droit suppose précisément qu'on puisse se tromper, et donc corriger.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "p"],
          conclusion: "r",
          legende: "p : il existe un ordre de droit ; q : un juge peut se tromper sur les faits ; r : il existe des faits objectifs.",
        },
        {
          b: "p",
          t: "La conclusion est un syllogisme hypothétique suivi d'un *modus ponens* : s'il y a un ordre de droit, un juge peut se tromper ; si un juge peut se tromper, il y a des faits objectifs ; or il y a un ordre de droit. Formulé par contraposition, c'est un *modus tollens* : pas de faits objectifs, donc pas d'ordre de droit. L'argument est valide ; sa force dépend des prémisses.",
        },
        {
          b: "p",
          t: "L'objection naturelle : le droit pourrait reposer sur des procédures (preuves recevables, voies de recours) et non sur une vérité métaphysique. Réponse possible : les procédures elles-mêmes (l'appel, la révision) n'ont de sens que si l'on suppose que la première décision a pu rater un fait. Le juge de procédure n'a pas besoin d'une métaphysique de la vérité, mais il a besoin d'une norme que ses jugements peuvent manquer.",
        },
        { b: "h", t: "Vérité et nafs al-amr" },
        {
          b: "p",
          t: "La tradition du manṭiq et du kalām définit la vérité d'un jugement comme sa conformité au *nafs al-amr* : l'état de choses tel qu'il est en soi, indépendamment de nos considérations et suppositions. On distingue ce qui est au dehors (*khārij*), ce qui est dans l'esprit (*dhihn*) et ce qui n'est que fictif. Un jugement sur un être purement fictif n'a donc pas de correspondant dans le *nafs al-amr*. Cette théorie est exposée dans le chapitre « Le vrai et le réel dans la tradition islamique » de la logique « Vérifacteurs : ce qui rend vrai », et elle est mise à l'épreuve, avec l'« inconnu absolu », dans « Paradoxes de la connaissance ».",
        },
        {
          b: "retenir",
          t: [
            "Consensus (Habermas) : est vrai ce qui obtiendrait l'accord rationnel de tous en situation idéale ; objection de Panis : l'accord est situé dans le temps, le triangle euclidien le montre.",
            "Vérité comme quête (Popper) : objective mais jamais certaine, atteinte par élimination d'erreurs.",
            "L'argument du juge : sans faits objectifs, un juge ne peut se tromper, donc il n'y a pas d'ordre de droit.",
            "Nafs al-amr : l'état de choses en soi, auquel se mesure la vérité ; renvoi aux chapitres du langage et des vérifacteurs.",
          ],
        },
      ],
    },
    {
      id: "definition",
      titre: "La définition de la connaissance : croyance vraie justifiée",
      blocs: [
        {
          b: "p",
          t: "L'analyse tripartite (le savoir comme croyance vraie justifiée), ses origines dans le *Ménon* et le *Théétète*, les trois tests de Chisholm et la factivité du savoir sont déjà exposés dans le chapitre « Savoir et croire » de la logique « Logique épistémique », ainsi que la distinction du savoir-que, du savoir-faire et de la connaissance par accointance. Nous n'y revenons pas. Nous examinons trois questions que ce chapitre laisse ouvertes : de quel « connaître » parle-t-on, que devient la définition quand « vrai » est pris au sens absolu, et peut-on la défendre sous sa forme modeste ?",
        },
        { b: "h", t: "De quelle connaissance parle-t-on ?" },
        {
          b: "cartes",
          items: [
            { titre: "Propositionnel évalué", t: "« Je sais que P » : on porte sur une proposition un jugement qui l'évalue du point de vue de la validité. C'est le seul sens visé ici." },
            { titre: "Objet ou personne", t: "« Connaître Paris », « connaître un ami » : un rapport à une chose, non à une proposition." },
            { titre: "Pratique", t: "« Savoir conduire » : une compétence." },
            { titre: "Érudit", t: "« Les connaissances des chamans », « les conceptions des Anciens » : on rapporte ce que d'autres tenaient pour vrai, sans l'évaluer soi-même." },
          ],
        },
        {
          b: "p",
          t: "Panis retient le premier sens. Le quatrième compte pour son critère de préférence : ce qui est « connu » des positions concurrentes est de l'érudition, non du savoir évalué. Il n'y a donc pas de cercle vicieux à définir la connaissance par la comparaison des positions connues.",
        },
        {
          b: "rem",
          titre: "deux sens de « connaissances » dans les sciences cognitives",
          t: "Un lexique de sciences cognitives donne deux sens au mot. (1) Des **représentations organisées** du réel ou de l'action, des ressources qu'on mobilise pour construire une compétence. (2) Un **processus**, le résultat intériorisé d'une expérience subjective. Le second s'écarte de la conception classique : il décrit la connaissance comme ce que l'expérience a laissé en nous, non comme une croyance vraie justifiée.",
        },
        { b: "h", t: "Si « vrai » est absolu : le scepticisme d'Unger" },
        {
          b: "p",
          t: "Si l'on prend « vrai » au sens absolutiste (valable pour tout être rationnel, en tout temps), la définition de Chisholm devient inaccessible en finitude : nous ne pouvons jamais garantir cette vérité-là, donc nous ne pouvons jamais dire « je sais que P ». Peter Unger a soutenu cette conclusion (« A Defense of Skepticism », 1971 ; *Ignorance*, 1975).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Savoir que P exige que P soit absolument vrai (ou certain).",
            "Nous ne pouvons jamais garantir cette vérité absolue.",
            "Donc nous ne savons jamais rien.",
          ],
        },
        {
          b: "p",
          t: "Le scepticisme d'Unger est étudié dans « Scepticisme, doute et relativisme ». On peut aussi refuser la première prémisse, et c'est ce que fait la définition modeste.",
        },
        { b: "h", t: "La définition modeste" },
        {
          b: "def",
          titre: "connaissance au sens modeste",
          t: [
            "**Savoir que P**, c'est croire que P et avoir établi que P ne rencontre actuellement aucune objection pertinente. La connaissance est une croyance justifiée provisoirement exempte d'objection ; elle n'exclut pas la révision future.",
            "La justification y est condition nécessaire et suffisante : montrer l'absence actuelle d'objection est une manière de justifier, et la « vérité » de la croyance au sens modeste en découle.",
          ],
        },
        {
          b: "p",
          t: "Deux auteurs soutiennent cet usage ordinaire. J. L. Austin (« Autrui », *Other Minds*, 1946) remarque que nous avons souvent raison de dire « je sais » même quand nous apprenons ensuite que nous nous sommes trompés : « je sais » est une **performance**, qui engage notre parole sur la valeur de ce que nous disons, non la description d'un état d'infaillibilité. Stephen Toulmin (*Les usages de l'argumentation*, 1958) ajoute que montrer qu'on n'a aucune raison concrète de croire une prédiction erronée suffit à dire « je sais que p » ou « il est probable que p ». Dans ce cadre, la phrase « je sais que c'est ainsi, mais je peux me tromper » est **redondante**, non contradictoire : en finitude, tout savoir est révisable.",
        },
        {
          b: "piege",
          titre: "ce que la thèse n'est pas",
          t: "Le critère de préférence **pris intégralement** (est connue la position meilleure que ses rivales) ne définit pas la connaissance : une position peut être la meilleure tout en étant réfutée, et l'on dirait alors à la fois « je sais que P » et « P est faux ». Seul le **cas limite** de la vraisemblance (l'absence actuelle de problèmes) rend compte de « je sais que P ». Être meilleur que les rivales est donc une condition non suffisante ; la croyance « vraie » au sens modeste est nécessaire, et « je sais que P » suppose l'adhésion subjective à P.",
        },
        { b: "h", t: "Une objection : la justification n'est pas toujours nécessaire" },
        {
          b: "p",
          t: "David Lewis (« Elusive Knowledge », 1996, repris dans *Papers in Metaphysics and Epistemology*, 1999) remarque que nous avons du savoir par la perception, la mémoire et le témoignage sans argument non circulaire : on a oublié ses raisons et l'on conserve le savoir.",
        },
        {
          b: "p",
          t: "Panis répond de deux façons.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Justifier n'est pas expliquer comment on y est arrivé. On peut ignorer comment Einstein a trouvé sa théorie sans ignorer ses arguments ; j'ignore comment je connais mon nom, mais j'ai des papiers administratifs. C'est la distinction entre le contexte de découverte et le contexte de justification, appliquée à la connaissance : l'histoire du savoir n'en est pas la justification (voir « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve » pour cette distinction).",
            "L'objection suppose une conception étroite de la justification, entendue comme inférence à partir de propositions antérieures. On peut justifier sans cela, par l'absence actuelle d'objections pertinentes, comme dans le cas du principe de non-contradiction et de la plupart des jugements de perception.",
          ],
        },
        {
          b: "rem",
          titre: "ce que la définition modeste doit encore expliquer",
          t: "Quand nous apprenons que P était faux, nous disons spontanément « je croyais savoir » : cet usage (le deuxième test de Chisholm) semble montrer que « savoir » est factif et que l'erreur annule l'attribution. Le défenseur de la thèse modeste répond que cette rétractation est une correction de performance, et que la phrase passée « je savais » reste correcte dans le contexte de ce moment. Ses adversaires (Lewis, Williamson) y voient au contraire la preuve qu'on a changé de concept.",
        },
        {
          b: "rem",
          t: "La définition de la **validité** comme acceptabilité rationnelle ici et maintenant, compte tenu des positions connues, est la thèse centrale de Panis. Elle est exposée dans « L'acceptabilité rationnelle : vraisemblance et critère de préférence ».",
        },
        {
          b: "retenir",
          t: [
            "Quatre sens de « connaître » : propositionnel évalué, objet ou personne, pratique, érudit ; seul le premier est visé.",
            "Si « vrai » est absolu, la connaissance est inaccessible (Unger) ; la définition modeste prend « vrai » comme « sans objection actuelle ».",
            "« Je sais » est une performance (Austin) ; « je sais mais je peux me tromper » est alors redondant.",
            "Objection de Lewis : la justification n'est pas toujours nécessaire ; réponse : justifier n'est pas raconter sa genèse.",
          ],
        },
      ],
    },
    {
      id: "gettier",
      titre: "Gettier et les définitions modestes",
      blocs: [
        {
          b: "p",
          t: "L'article de Gettier (1963), le cas de Smith et des dix pièces, le cas de Russell et de l'horloge, et les trois familles de réponses (quatrième condition, remplacement de la justification, abandon de l'analyse) sont exposés dans « Savoir et croire » de la logique « Logique épistémique ». Ici, nous approfondissons : le second cas de Gettier, l'analyse de ce qu'ont en commun les cas, les objections que chaque réponse rencontre, et la réponse de Panis par la définition modeste.",
        },
        { b: "h", t: "Le second cas de Gettier" },
        {
          b: "ex",
          titre: "Smith, la Ford et Brown à Barcelone",
          t: "Smith a de bonnes raisons de croire que Jones possède une Ford : Jones en a toujours eu une, et vient de proposer à Smith de le conduire dans sa Ford. Smith a aussi un ami, Brown, dont il ne sait pas où il se trouve. Il choisit au hasard trois lieux et forme trois disjonctions : (h) « Jones possède une Ford, ou Brown est à Boston » ; (i) « Jones possède une Ford, ou Brown est à Barcelone » ; (j) « Jones possède une Ford, ou Brown est à Brest-Litovsk ». Il les accepte toutes les trois, par déduction à partir de sa croyance sur Jones. Or Jones ne possède pas de Ford (il en loue une), et, par hasard, Brown est à Barcelone. La croyance (i) est vraie, crue et justifiée, mais Smith ne sait pas qu'elle est vraie.",
        },
        {
          b: "p",
          t: "Les deux cas partagent une structure : un raisonnement correct part d'une prémisse **fausse** mais bien justifiée, et aboutit à une conclusion vraie par une coïncidence qui n'a rien à voir avec les raisons du sujet. Gettier se sert de deux principes simples : la justification peut porter sur une proposition fausse, et elle se transmet par déduction (si l'on est justifié à croire A, et que A entraîne B, on est justifié à croire B).",
        },
        { b: "h", t: "Les réponses et leurs objections" },
        {
          b: "cartes",
          items: [
            { titre: "Sans fausse prémisse", t: "Exiger que le raisonnement ne passe par aucune fausseté (Clark, 1963). Objection : les cas de Gettier sans inférence. Dans le cas des fausses granges (Goldman, 1976, d'après une suggestion de Carl Ginet), Henry roule en voiture et voit une vraie grange dans une campagne parsemée de façades de granges en carton, sans pouvoir les distinguer : il n'infère rien d'une fausseté, et pourtant il ne sait pas." },
            { titre: "Défaisabilité", t: "Exiger que la justification ne soit pas défaite par un fait vrai ignoré du sujet (Lehrer et Paxson, 1969). Objection : il y a des défaiteurs qui ne devraient pas compter. Le cas de Tom Grabit (Lehrer et Paxson) : tu le vois voler un livre ; sa mère, déséquilibrée, déclare ensuite que le voleur était son jumeau ; tu ignores cette déclaration. Il existe donc un fait vrai (cette déclaration) qui, connu, ruinerait ta justification, mais on veut dire que tu sais. Il faut distinguer les défaiteurs authentiques et les défaiteurs trompeurs." },
            { titre: "Lien causal", t: "La croyance doit être causée par le fait (Goldman, 1967). Objection : le lien causal manque pour les vérités mathématiques et les vérités générales ou futures ; et il faut des chaînes causales « non déviantes ». Chez Goldman lui-même, le fiabilisme (section suivante) vient en partie de ces difficultés." },
            { titre: "Sensibilité", t: "Si P était fausse, le sujet n'y croirait pas (Nozick, *Philosophical Explanations*, 1981). Objection : la sensibilité viole la clôture du savoir (si je sais que j'ai des mains, et que cela entraîne que je ne suis pas un cerveau dans une cuve, alors je sais que je n'en suis pas un) ; Nozick accepte de renoncer à la clôture. Sosa et Williamson lui préfèrent la **sûreté** : dans les mondes proches où le sujet croit P, P est vraie." },
            { titre: "Le savoir d'abord", t: "Ne pas analyser (Williamson, *Knowledge and its Limits*, 2000) : le savoir est un état mental primitif, qu'on ne reconstruit pas à partir de la croyance. Objection : on perd l'ambition explicative de l'analyse." },
          ],
        },
        {
          b: "rem",
          titre: "l'argument de Zagzebski",
          t: "Linda Zagzebski (« The Inescapability of Gettier Problems », 1994) soutient que toute analyse où la justification ne garantit pas la vérité est exposée à des cas de Gettier : il suffit d'ajouter à une croyance justifiée mais fausse un coup de chance qui la rend vraie. Seule une justification qui entraîne la vérité y échapperait, mais alors la justification devient trop forte et le savoir inaccessible.",
        },
        { b: "h", t: "La réponse de Panis : le point de vue omniscient" },
        {
          b: "p",
          t: "Avec la définition modeste, les cas de Gettier ne sont plus des contre-exemples. Les sujets peuvent légitimement dire « je sais » parce que, pour eux, il n'y a pas d'objection pertinente. Pour nous, lecteurs, il n'y a pas de savoir, parce que nous voyons l'objection. Panis y voit une hiérarchie fallacieuse entre sujet et lecteur.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les cas de Gettier présupposent un point de vue omniscient (celui du lecteur, qui sait ce que le sujet ignore).",
            "En finitude, un tel point de vue n'est pas disponible : nous sommes tous à la place du sujet.",
            "Donc, avec un concept modeste de connaissance, les cas de Gettier ne sont plus des contre-exemples.",
          ],
        },
        {
          b: "piege",
          titre: "l'objection à garder en tête",
          t: "On n'explique pas ainsi pourquoi nous **retirons** l'attribution de savoir en lisant le cas. Panis répond que c'est parce que nous voyons alors une objection pertinente : notre jugement est lui aussi dépendant de notre information. Reste que les défenseurs de l'analyse parlent de savoir **réel**, pas de savoir attribué selon l'information disponible, et qu'ils jugent la thèse modeste comme un changement de sujet : on ne répond plus à la question « qu'est-ce que savoir ? » mais à « quand a-t-on le droit de dire qu'on sait ? ».",
        },
        {
          b: "retenir",
          t: [
            "Les deux cas de Gettier : une prémisse fausse mais bien justifiée, une conclusion vraie par coïncidence.",
            "Chaque réponse a ses objections : fausses granges (sans fausse prémisse), Tom Grabit (défaisabilité), clôture (sensibilité) ; Zagzebski : tout écart entre justification et vérité rouvre le problème.",
            "Panis : les cas supposent un point de vue omniscient inaccessible ; la réponse modeste est contestée comme changement de sujet.",
          ],
        },
      ],
    },
    {
      id: "fiabilisme-externalisme",
      titre: "Fiabilisme et externalisme",
      blocs: [
        {
          b: "p",
          t: "Les réponses de la section précédente qui remplacent la justification (lien causal, sensibilité, sûreté) forment une famille : plutôt que de demander au sujet des raisons, on regarde **comment** sa croyance est produite. C'est le tournant externaliste.",
        },
        {
          b: "def",
          titre: "internalisme et externalisme",
          t: [
            "L'**internalisme** exige que ce qui justifie une croyance soit accessible au sujet par réflexion : états mentaux, raisons qu'il peut citer. Descartes et Chisholm en sont des figures.",
            "L'**externalisme** admet que des facteurs que le sujet ne peut atteindre par réflexion (la fiabilité du processus, le lien causal avec le fait, l'environnement) suffisent à justifier ou à faire un savoir.",
          ],
        },
        {
          b: "def",
          titre: "fiabilisme",
          t: [
            "Le **fiabilisme** est la théorie selon laquelle une croyance est justifiée, ou constitue un savoir, si elle est produite par un **processus cognitif fiable**, c'est-à-dire qui produit en général des croyances vraies. Alvin Goldman l'a développé dans « What Is Justified Belief ? » (1979) et *Epistemology and Cognition* (1986).",
            "Il répond au problème de Gettier et au scepticisme sans demander au sujet de connaître ses raisons : il suffit que le processus soit fiable, que le sujet le sache ou non.",
          ],
        },
        {
          b: "histoire",
          titre: "le thermomètre d'Armstrong",
          t: "D. M. Armstrong (*Belief, Truth and Knowledge*, 1973) compare le savoir à la lecture d'un thermomètre fiable : le thermomètre n'a pas besoin de « connaître » ses raisons pour indiquer la bonne température. Le sujet qui sait est de même un instrument fiable.",
        },
        { b: "h", t: "Les objections" },
        {
          b: "cartes",
          items: [
            { titre: "Norman le clairvoyant", t: "BonJour (*The Structure of Empirical Knowledge*, 1985) : Norman a un pouvoir de clairvoyance parfaitement fiable, dont il ne sait rien ; un jour il croit que le président est à New York, sans aucune raison, et il a raison. Pour BonJour, il n'est pas justifié : une croyance fiable mais sans raisons accessibles est irresponsable." },
            { titre: "Le malin génie nouveau", t: "Lehrer et Stewart Cohen (1983), puis S. Cohen (1984) : un sujet dont l'expérience est identique à la nôtre, mais produite par un malin génie, a des processus non fiables. Pourtant ses croyances paraissent aussi justifiées que les nôtres. Le fiabiliste doit dire que non, ou distinguer justification et fiabilité." },
            { titre: "Le problème de la généralité", t: "Conee et Feldman (1998) : à quel **type** de processus rattacher une croyance particulière ? La perception de Karim est-elle un cas de « vision », de « vision de jour », de « vision d'un homme de quarante ans à travers un hublot » ? Selon le type retenu, la fiabilité varie." },
            { titre: "Les fausses granges", t: "Dans le pays des façades, la perception d'Henry est fiable en général, mais pas **ici**. Le fiabilisme doit relativiser la fiabilité à l'environnement ou à une zone locale." },
          ],
        },
        { b: "h", t: "Les raffinements" },
        {
          b: "p",
          t: "Pour répondre, les externalistes ont affiné leur théorie. Sosa (*Knowledge in Perspective*, 1991) propose un **fiabilisme des vertus** : ce qui compte est la fiabilité de facultés stables du sujet (vue, mémoire, raisonnement), non de processus pris isolément. Plantinga (*Warrant and Proper Function*, 1993) exige que la croyance soit produite par des facultés qui fonctionnent bien, dans un environnement pour lequel elles sont conçues, avec un but de vérité.",
        },
        {
          b: "rem",
          titre: "la normativité résiste",
          t: "Pascal Engel remarque que même le fiabilisme ne peut débarrasser l'épistémologie de traits **normatifs** : dire qu'un processus est fiable, c'est le juger bon pour atteindre la vérité, et l'on retrouve des notions comme « devoir croire » ou « être en droit de ». La naturalisation complète de la théorie de la connaissance reste donc contestée. Pour le cas du lien causal et de la naturalisation, voir « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie ».",
        },
        {
          b: "p",
          t: "Pour l'objection de Panis aux solutions externalistes (elles supposent un observateur idéal), voir la remarque finale de « Savoir et croire ». La tradition du kalām pose des questions voisines : la réflexion (*naẓar*) **produit-elle** la connaissance, par génération, ou Dieu la crée-t-il à l'occasion de la réflexion ? Voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ».",
        },
        {
          b: "retenir",
          t: [
            "Internalisme : les justifications sont accessibles par réflexion ; externalisme : des facteurs hors de portée de la réflexion peuvent suffire.",
            "Fiabiliste : savoir = croyance vraie produite par un processus fiable (Goldman).",
            "Objections : Norman, le malin génie nouveau, la généralité, les fausses granges.",
            "Réponses : fiabilisme des vertus (Sosa), fonctions propres (Plantinga) ; la normativité demeure.",
          ],
        },
      ],
    },
    {
      id: "certitude",
      titre: "Certitude : sens et illusions",
      blocs: [
        {
          b: "p",
          t: "On confond souvent trois choses : se sentir certain, être certain, et avoir une raison d'être certain. Le **sentiment** de certitude est un état psychologique ; on l'éprouve pour des erreurs. La certitude comme **qualité d'une connaissance** est une affaire d'épistémologie, et sa définition dépend de ce qu'on accepte comme fondation.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Certitude métaphysique", t: "Une proposition qu'il est impossible de douter raisonnablement, comme le *cogito* chez Descartes." },
            { titre: "Certitude morale", t: "Descartes (*Principes*, IV, art. 205-206) appelle ainsi une certitude suffisante pour la conduite de la vie, bien qu'elle puisse être fausse en elle-même à l'égard de la toute-puissance de Dieu." },
            { titre: "Certitude comme acceptabilité", t: "Chez Panis, ce n'est pas le contenu de la proposition qui est certain, mais son acceptabilité dans un contexte cognitif donné : « dans l'état actuel des connaissances, il n'existe pas d'objection sérieuse à X »." },
          ],
        },
        { b: "h", t: "L'illusion de la certitude mathématique" },
        {
          b: "p",
          t: "Panis explique ainsi le sentiment de certitude, surtout en mathématiques : on ne sent pas que la proposition est absolument vraie, on sent qu'on peut montrer rigoureusement qu'il n'existe pas de position meilleure. Les mathématiques donnent cette seconde certitude avec une grande précision, parce que leur langage est quasi univoque : il y a peu de place pour une ambiguïté qui ferait surgir une objection.",
        },
        {
          b: "p",
          t: "Distingue donc : être certain de P (le contenu, absolu) et être certain que P est aujourd'hui sans rival sérieux (l'acceptabilité, relative). Panis dit aussi que « connaissance certaine » a deux sens : celui d'une fondation absolue, inaccessible, et celui qu'il nomme sceptique ou pyrrhonien, l'absence d'objection pertinente donnant des raisons de douter. La certitude n'y est pas la preuve infaillible, mais l'absence de raison de douter.",
        },
        { b: "h", t: "Les vérités qui se passent de l'expérience" },
        {
          b: "p",
          t: "Kant classe les jugements selon leur modalité en **problématiques** (possibles), **assertoriques** (affirmés) et **apodictiques** (nécessaires ; *Critique de la raison pure*, A70/B95). Un exemple classique d'apodicticité : la loi des triangles rectangles (le théorème de Pythagore) ou le fait que la suite des nombres est indéfinie. Ces vérités ne se prouvent pas par l'expérience, puisque les cas sont infinis.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les vérités mathématiques générales ne se prouvent pas par l'expérience, car il y en a une infinité de cas.",
            "Pourtant on les tient pour vraies.",
            "Donc il existe des connaissances rationnelles indépendantes de l'expérience.",
            "Donc la connaissance métaphysique n'est pas disqualifiée a priori.",
          ],
        },
        {
          b: "piege",
          titre: "la faiblesse de l'analogie",
          t: "Le passage de (3) à (4) est le maillon fragile : la rigueur de la preuve mathématique tient à des **axiomes explicites** et à des règles de déduction précisées, tandis que la preuve de l'existence d'un être divin n'a pas cette base commune. Il faut distinguer la preuve par **induction empirique** (généraliser à partir de cas observés, jamais exhaustive) et la preuve par **récurrence** (établir la base, puis le passage de n à n+1, qui couvre tous les entiers). Le corollaire, développé dans « Les sources du savoir : perception, raison, a priori et innéité », est que l'a priori est un sujet à part entière.",
        },
        { b: "h", t: "L'évidence" },
        {
          b: "p",
          t: "Reste le mot « évident ». Pour Descartes, l'évidence est la clarté et la distinction de l'idée ; pour Leibniz, certaines vérités de raison (celles que l'identité garantit) sont immédiates et se passent de preuve. Le mot latin *patens* (« ouvert ») donne le **patent**, ce qui est manifeste : sur ce terme et son contraire, le latent, voir « L'être, l'existence et l'essence ». Dire qu'une vérité est patente, c'est dire qu'elle est universellement reconnue, ce qui ne la rend pas vraie : l'histoire a reconnu des « évidences » fausses (la géométrie d'Euclide comme seule géométrie). Voir « Finitude cognitive et faillibilisme ».",
        },
        { b: "h", t: "Wittgenstein : la certitude comme forme de vie" },
        {
          b: "p",
          t: "Wittgenstein remarque (*Recherches philosophiques*, seconde partie, XI) que les mathématiciens ne se disputent pas sur le résultat d'un calcul : s'ils le faisaient souvent, notre concept de certitude mathématique n'existerait pas. Supprimer la certitude détruirait la **forme de vie** (pratiques, concepts, apprentissage) qui rend le doute possible : le donné, ce qu'il faut accepter, ce sont les formes de vie. *De la certitude* (rédigé 1949-1951, publié en 1969) prolonge cette idée : le doute lui-même suppose des certitudes qui ne sont pas objets de doute.",
        },
        {
          b: "p",
          t: "Panis lui adresse quatre objections.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Wittgenstein réduit les causes du doute aux étourderies du mathématicien, alors que la finitude vient de l'absence de procédure de fondation absolue.",
            "Même si l'on montrait que le doute suppose des formes de vie, cela n'établirait pas une certitude absolue.",
            "Les formes de vie qui naissent d'essais et d'erreurs ne peuvent pas être incontestables sans bloquer l'apprentissage.",
            "La certitude se comprend sans dogme : on peut montrer précisément qu'il n'existe pas de position meilleure.",
          ],
        },
        {
          b: "rem",
          titre: "ce que Wittgenstein peut répondre",
          t: "Dans *De la certitude* (§ 96-99), Wittgenstein compare les propositions qui tiennent fermes au lit d'une rivière : le lit est durci, mais il peut se déplacer avec le temps. Les formes de vie ne sont donc pas des dogmes immuables : elles évoluent, sans qu'on puisse en sortir pour les juger d'un point de vue extérieur. Cela répond à (3) ; (1), (2) et (4) restent des objections que ses lecteurs discutent. Pour la réponse pragmatique au scepticisme, voir « Scepticisme, doute et relativisme ».",
        },
        {
          b: "retenir",
          t: [
            "Sentiment de certitude, certitude objective et certitude morale : trois choses.",
            "Panis : la certitude porte sur l'acceptabilité (aucun rival sérieux), non sur le contenu.",
            "Apodictique (Kant) : nécessaire ; la preuve mathématique par récurrence n'est pas une induction empirique.",
            "Wittgenstein : la certitude est condition du doute ; Panis objecte, et le lit de la rivière nuance l'objection (3).",
          ],
        },
      ],
    },
    {
      id: "savoir-erreur",
      titre: "Savoir et erreur (le Théétète)",
      blocs: [
        {
          b: "p",
          t: "Définir le savoir exige de comprendre comment on peut **se tromper**. Le *Théétète* de Platon cherche trois définitions du savoir : la sensation (151e-186e), l'opinion vraie (187b-201c) et l'opinion vraie accompagnée de *logos* (201c-210a). Dans le second temps, Socrate se heurte à un problème préalable : comment penser faux (187d-200d) ? Les trois définitions sont toutes rejetées et le dialogue s'achève sur une aporie, comme l'expose « Savoir et croire » de la logique « Logique épistémique ». Le problème de la fausse opinion mérite pourtant un examen séparé.",
        },
        { b: "h", t: "Penser faux, est-ce penser ce qui n'est pas ?" },
        {
          b: "p",
          t: "Si l'opinion fausse est l'opinion de ce qui n'est pas, elle est impossible : penser ce qui n'est pas, c'est ne penser rien, donc ne pas penser du tout. Socrate cherche alors une autre voie : l'erreur comme **allodoxia**, prendre une chose pour une autre (189b-191a ; l'examen du savoir et de l'ignorance précède, 187e-188c).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Pour prendre A pour B, il faut avoir A et B en tête.",
            "Si je connais A et B, je ne peux pas les confondre : je sais ce qu'est chacun.",
            "Si je connais A et ignore B, je ne peux pas confondre A avec ce que je ne connais pas : je n'ai rien à confondre.",
            "Si je ne connais ni A ni B, je ne peux pas non plus les confondre.",
            "Donc l'erreur de confusion est impossible.",
          ],
        },
        {
          b: "p",
          t: "Aucun cas ne rend l'erreur possible : voilà l'**aporie de la fausse opinion**. Elle est aussi vieille que la distinction du savoir et de l'opinion, et elle a une version moderne : comment une représentation peut-elle être **fausse**, c'est-à-dire représenter ce qui n'est pas ? Fred Dretske l'a retrouvée dans « Misrepresentation » (1986), à propos des théories naturalistes du contenu mental : si le contenu d'une représentation est ce qui la cause, une cause de mauvaise nature la fait représenter ce qu'elle cause, et l'erreur disparaît. Cette question relève de la philosophie de l'esprit : voir « Intentionnalité, croyance et contenu mental ».",
        },
        { b: "h", t: "Deux images : la tablette de cire et la volière" },
        {
          b: "cartes",
          items: [
            { titre: "La tablette de cire (191c-196c)", t: "L'âme est une tablette de cire qui garde l'empreinte de ce qu'on a perçu ou pensé. L'erreur est un mauvais appariement entre une perception présente et une empreinte : je prends Théodore pour Théétète parce que l'empreinte ne correspond pas. Limite : l'image n'explique pas les erreurs de pure pensée (somme de sept et de cinq mal calculée, onze au lieu de douze), où il n'y a pas de perception à apparier." },
            { titre: "La volière (197c-199c)", t: "Le savoir est un oiseau qu'on possède dans une volière (posséder) mais qu'on a ou non dans la main (avoir sous la main). L'erreur est de saisir le mauvais oiseau. Limite : cela revient à dire qu'on peut ne pas savoir ce qu'on sait, ce qui fait de l'ignorance une espèce de savoir ; et l'on voudrait des oiseaux d'ignorance dans la volière." },
          ],
        },
        {
          b: "p",
          t: "Socrate conclut (200c-e) qu'on ne peut expliquer l'erreur sans savoir ce qu'est le savoir, et qu'on ne peut définir le savoir sans expliquer l'erreur : le cercle est reconnu et la recherche est reprise sur une autre voie, celle de l'opinion vraie avec *logos*.",
        },
        {
          b: "rem",
          titre: "pourquoi cette aporie compte pour nous",
          t: "Toute théorie de la connaissance qui fait du savoir une relation entre un sujet et un fait doit expliquer la possibilité de l'erreur sans rendre le fait absent. L'externalisme du lien causal, le fiabilisme et la définition modeste, qui admet une connaissance révisable, sont aussi des manières de rendre l'erreur possible sans abolir le savoir. Pour l'infaillibilité, voir « Finitude cognitive et faillibilisme » ; pour ce qu'on peut tenir pour acquis face à l'erreur possible, voir « Scepticisme, doute et relativisme ».",
        },
        {
          b: "retenir",
          t: [
            "Le Théétète examine trois définitions du savoir (sensation, opinion vraie, opinion vraie avec logos) et les rejette.",
            "L'aporie de la fausse opinion : penser faux paraît impossible, soit parce que c'est penser ce qui n'est pas, soit parce que la confusion de A et B est impossible dans tous les cas.",
            "La tablette de cire explique l'erreur de perception, non l'erreur de calcul ; la volière aboutit à une ignorance qui est un savoir.",
            "Dretske retrouve la difficulté dans la fausse représentation.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1",
      niveau: 1,
      notions: ["echelle"],
      type: "qcm",
      question: "Dans la République, que place Platon entre le savoir et l'ignorance ?",
      options: [
        o("L'opinion (doxa)", "L'opinion porte sur ce qui est et n'est pas à la fois : elle occupe une position intermédiaire.", true),
        o("L'art (technè)", "La technè est un savoir-faire ; elle n'est pas un état intermédiaire entre savoir et ignorance dans ce passage."),
        o("La mémoire (mnémè)", "La mémoire appartient à l'échelle d'Aristote, non à la division platonicienne des pouvoirs."),
        o("La dialectique", "La dialectique est la méthode qui conduit au savoir, non un état intermédiaire."),
      ],
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["echelle"],
      type: "vraifaux",
      affirmation: "Chez Aristote, l'échelle du connaître commence par la mémoire.",
      juste: false,
      pourquoi: "Elle commence par la sensation (aisthèsis) ; la mémoire naît de la sensation, puis l'expérience de plusieurs souvenirs.",
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["connaitre"],
      type: "qcm",
      question: "Quel sens de « connaître » Panis retient-il pour définir la connaissance ?",
      options: [
        o("Le savoir propositionnel évalué : « je sais que P »", "C'est le sens retenu : une proposition évaluée du point de vue de la validité.", true),
        o("Connaître une ville", "C'est le rapport à un objet ou à une personne : écarté."),
        o("Savoir conduire", "C'est un savoir pratique : écarté."),
        o("Les connaissances des chamans", "C'est le sens érudit, rapport de ce que d'autres tenaient pour vrai, sans évaluation : il compte pour le critère de préférence, mais n'est pas le sens visé."),
      ],
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["croyance"],
      type: "vraifaux",
      affirmation: "Pour Cohen, accepter une proposition revient à y croire.",
      juste: false,
      pourquoi: "Cohen oppose la croyance, adhésion involontaire, et l'acceptation, prise de la proposition pour prémisse dans un contexte, qui est un acte volontaire.",
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["erreur"],
      type: "nombre",
      question: "Combien de définitions du savoir le Théétète examine-t-il ?",
      reponse: 3,
      pourquoi: "La sensation, l'opinion vraie, l'opinion vraie accompagnée d'un logos.",
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["fiabilisme"],
      type: "vraifaux",
      affirmation: "Pour le fiabiliste, le sujet doit pouvoir énoncer ses raisons pour savoir.",
      juste: false,
      pourquoi: "Le fiabilisme n'exige pas que le sujet connaisse ses raisons : il suffit que le processus qui produit la croyance soit fiable. C'est l'internalisme qui demande l'accès aux raisons.",
    },
    {
      id: "e7",
      niveau: 2,
      notions: ["degres", "connaitre"],
      type: "qcm",
      question: "Dans la thèse de Panis, qu'est-ce qui fait passer une position de l'opinion à la connaissance ?",
      options: [
        o("Le nombre de positions rivales connues qu'elle a affrontées", "L'opinion n'a pas été confrontée à ses rivales ; plus elle l'est, plus elle s'approche de la connaissance.", true),
        o("L'adhésion subjective plus forte du sujet", "L'adhésion subjective est nécessaire à « je sais » mais ne distingue pas savoir et opinion."),
        o("Le fait qu'elle soit absolument certaine", "Dans l'hypothèse de Panis, la certitude absolue est inaccessible : il y a seulement des degrés."),
        o("L'accord d'une majorité de personnes", "Le nombre de personnes qui y croient n'est pas le critère ; Mill le rappelle : une opinion jamais contestée n'est qu'un préjugé."),
      ],
    },
    {
      id: "e8",
      niveau: 2,
      notions: ["croyance"],
      type: "qcm",
      question: "Pourquoi Peirce estime-t-il que la science pure n'a pas à « croire » ?",
      options: [
        o("Parce que la croyance est liée à l'action et que la science pure ne vise pas à agir", "C'est l'argument : croire est être prêt à agir, la science pure se contente d'hypothèses provisoires.", true),
        o("Parce que la science pure étudie des vérités nécessaires", "Peirce parle d'hypothèses provisoires, non de vérités nécessaires."),
        o("Parce que la croyance est toujours fausse", "Rien de tel : la croyance peut être vraie ; elle n'est simplement pas ce qui convient à la science pure."),
        o("Parce que les savants sont incapables d'adhésion", "Ce n'est pas une affaire de psychologie des savants, mais de nature de la démarche."),
      ],
    },
    {
      id: "e9",
      niveau: 2,
      notions: ["autorite"],
      type: "qcm",
      question: "Quel principe le verset 17:36 (« Ne poursuis pas ce dont tu n'as aucune connaissance ») permet-il d'illustrer ?",
      options: [
        o("Ne pas affirmer ni juger sans connaissance", "C'est le sens que les commentateurs retiennent d'abord : on rendra compte de ce qu'on affirme.", true),
        o("L'exigence d'une certitude absolue avant toute action", "Le verset interdit d'affirmer ou de juger sans connaissance ; les juristes fondent des règles sur l'opinion dominante sans y voir une violation du verset."),
        o("L'obligation de tout démontrer par la logique", "Le verset ne parle pas de logique, mais de responsabilité de l'ouïe, de la vue et du cœur."),
        o("La supériorité de l'autorité sur le jugement personnel", "Le verset fait porter la responsabilité sur celui qui juge : c'est plutôt l'inverse."),
      ],
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["connaitre"],
      type: "formaliser",
      phrase: "On ne sait que ce qui est vrai et cru.",
      dictionnaire: { p: "on sait que P", q: "P est vrai", r: "on croit que P" },
      attendue: "p → (q ∧ r)",
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["modeste"],
      type: "vraifaux",
      affirmation: "Dans la définition modeste, « je sais que c'est ainsi, mais je peux me tromper » est contradictoire.",
      juste: false,
      pourquoi: "Elle est redondante : en finitude, tout savoir est révisable, donc le préciser n'ajoute rien ; elle n'est pas contradictoire.",
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["consensus"],
      type: "qcm",
      question: "Que dit la théorie consensuelle de la vérité de Habermas ?",
      options: [
        o("Est vrai ce qui obtiendrait l'accord rationnel de tous dans une situation idéale de parole", "C'est la formule de la théorie.", true),
        o("Est vrai ce qui correspond aux faits", "C'est la théorie de la correspondance, que la théorie consensuelle conteste ou complète."),
        o("Est vrai ce qui est utile à croire", "C'est le pragmatisme de James."),
        o("Est vrai ce qui est cohérent avec nos autres énoncés", "C'est la théorie de la cohérence."),
      ],
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["gettier"],
      type: "qcm",
      question: "Dans le second cas de Gettier (la Ford et Brown), quelle croyance de Smith est vraie, crue et justifiée sans être un savoir ?",
      options: [
        o("« Jones possède une Ford, ou Brown est à Barcelone »", "Elle est vraie parce que Brown est à Barcelone, alors que la raison de Smith (la Ford) est fausse : la coïncidence rend la croyance vraie.", true),
        o("« Jones possède une Ford »", "Elle est fausse (Jones loue une Ford), donc elle n'est pas un cas de croyance vraie."),
        o("« Brown est à Boston »", "Smith ne la croit pas : il ne croit que les disjonctions."),
        o("« Smith ne sait pas où est Brown »", "Ce n'est pas la croyance du cas."),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["certitude"],
      type: "vraifaux",
      affirmation: "Pour Panis, la certitude mathématique porte sur le contenu de la proposition, qui serait absolument vrai.",
      juste: false,
      pourquoi: "Elle porte sur son acceptabilité dans un contexte cognitif : on peut montrer rigoureusement qu'il n'existe pas de position meilleure.",
    },
    {
      id: "e15",
      niveau: 3,
      notions: ["vrai-objectif"],
      type: "validite",
      premisses: ["p → q", "q → r", "p"],
      conclusion: "r",
    },
    {
      id: "e16",
      niveau: 3,
      notions: ["vrai-objectif"],
      type: "validite",
      premisses: ["q → r", "r"],
      conclusion: "q",
      explication: "C'est l'affirmation du conséquent : on ne peut conclure de l'existence de faits objectifs qu'un juge puisse se tromper ; le modèle où r est vraie et q fausse le montre.",
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["consensus"],
      type: "validite",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      explication: "Soit p : l'accord rationnel suffit à garantir la validité ; q : aucun énoncé objet d'un accord rationnel n'est faux. L'exemple du triangle montre ¬q ; par modus tollens, ¬p.",
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["fiabilisme"],
      type: "qcm",
      question: "Que montre le cas des fausses granges contre le fiabilisme simple ?",
      options: [
        o("Qu'un processus fiable en général peut ne pas produire de savoir dans un environnement trompeur", "Henry voit une vraie grange avec un processus fiable en général, mais ne sait pas : la fiabilité doit être relativisée à l'environnement.", true),
        o("Que la perception n'est jamais fiable", "Le cas suppose au contraire une perception normalement fiable."),
        o("Que la croyance d'Henry est fausse", "Elle est vraie : il y a bien une grange."),
        o("Que le sujet n'a aucune raison de croire", "Il a des raisons perceptives ; c'est leur lien avec l'environnement qui est en cause."),
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["erreur"],
      type: "qcm",
      question: "Pourquoi l'erreur de confusion (prendre A pour B) paraît-elle impossible à Socrate si l'on connaît A et B ?",
      options: [
        o("Parce que qui connaît A et B sait ce qu'est chacun et ne peut donc les confondre", "C'est l'argument du Théétète : connaître les deux exclut la confusion.", true),
        o("Parce que A et B ne sont jamais semblables", "Socrate ne soutient pas cela ; il traite des cas où ils le seraient."),
        o("Parce que l'on ne connaît jamais rien", "Ce n'est pas la thèse : le problème porte sur l'explication de l'erreur, pas sur la possibilité du savoir."),
        o("Parce que l'erreur n'est qu'une apparence", "Socrate ne nie pas l'erreur ; il cherche à l'expliquer."),
      ],
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["fiabilisme"],
      type: "qcm",
      question: "Que veut montrer BonJour avec Norman le clairvoyant ?",
      options: [
        o("Qu'une croyance fiable mais sans raisons accessibles n'est pas justifiée", "Norman croit à une vérité par un pouvoir fiable dont il ne sait rien : BonJour juge sa croyance irresponsable.", true),
        o("Que la clairvoyance existe", "C'est un exemple de pensée, qui ne vise pas à établir un fait."),
        o("Que le fiabilisme est vrai", "Il s'agit d'une objection au fiabilisme."),
        o("Que la fiabilité est impossible", "Le cas suppose une fiabilité parfaite."),
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["vrai-objectif"],
      type: "qcm",
      question: "Pourquoi la grille de Regnauld range-t-elle Kuhn dans le « vrai par le rapport de force » avec quelque simplification ?",
      options: [
        o("Parce que Kuhn n'est pas un constructiviste social pur : il retient des critères de choix entre théories", "Kuhn parle de précision, cohérence, portée, simplicité, fécondité : son analyse n'est pas un simple rapport de force.", true),
        o("Parce que Kuhn était un réaliste popperien", "Kuhn s'oppose précisément à Popper sur la progression de la science."),
        o("Parce que Kuhn niait l'existence des paradigmes", "Le paradigme est au contraire sa notion centrale."),
        o("Parce que Kuhn ne parlait pas de science", "Il parlait d'histoire des sciences."),
      ],
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["vrai-objectif"],
      type: "vraifaux",
      affirmation: "Selon l'argument politique attribué à Popper, si l'on nie les faits objectifs, un juge ne peut jamais se tromper.",
      juste: true,
      pourquoi: "Sans faits objectifs, un juge n'a ni tort ni raison : or un ordre de droit suppose qu'on puisse se tromper.",
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["vrai-objectif"],
      type: "vraifaux",
      affirmation: "Un jugement sur un être purement fictif est vrai au sens plein par correspondance au nafs al-amr.",
      juste: false,
      pourquoi: "Le nafs al-amr est l'état de choses en soi ; un être purement fictif n'y a pas de correspondant, donc il n'y a pas de correspondance au sens plein.",
    },
    {
      id: "e24",
      niveau: 4,
      notions: ["modeste"],
      type: "qcm",
      question: "Comment Panis répond-il à l'objection de Lewis selon laquelle la justification n'est pas toujours nécessaire au savoir ?",
      options: [
        o("Justifier n'est pas expliquer comment on y est arrivé, et la justification peut être l'absence actuelle d'objection", "Il distingue contexte de découverte et de justification, et élargit la justification au-delà de l'inférence de propositions antérieures.", true),
        o("En niant que la perception donne du savoir", "Il admet au contraire que la plupart des jugements de perception sont justifiés par l'absence d'objection."),
        o("En abandonnant la condition de croyance", "La croyance reste nécessaire dans sa définition."),
        o("En exigeant toujours une preuve par déduction", "C'est la conception étroite de la justification qu'il rejette."),
      ],
    },
    {
      id: "e25",
      niveau: 4,
      notions: ["gettier"],
      type: "qcm",
      question: "Quelle est l'idée de la réponse de Panis aux cas de Gettier ?",
      options: [
        o("Ils présupposent un point de vue omniscient, qui n'existe pas en finitude", "Le lecteur sait ce que le sujet ignore ; avec un concept modeste, le sujet peut dire « je sais » sans objection pertinente.", true),
        o("Ils sont impossibles en pratique", "Panis ne le prétend pas ; il discute leur statut de contre-exemples."),
        o("Ils montrent que la justification est inutile", "Ils ne visent pas cela, et Panis maintient la justification comme condition."),
        o("Ils sont des paradoxes sémantiques", "Ce n'est pas la lecture de Panis."),
      ],
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["certitude"],
      type: "qcm",
      question: "Laquelle de ces objections est adressée par Panis à l'argument des formes de vie de Wittgenstein ?",
      options: [
        o("Les formes de vie issues d'essais et d'erreurs ne peuvent être incontestables sans bloquer l'apprentissage", "Elles sont révisables : les rendre incontestables bloquerait l'apprentissage.", true),
        o("Les mathématiciens se disputent constamment sur les résultats de calcul", "Panis ne soutient pas cela ; il reproche à Wittgenstein de réduire le doute aux étourderies."),
        o("Les formes de vie n'existent pas", "Panis ne les nie pas."),
        o("La certitude mathématique est un mythe sans raison d'être", "Il l'explique par l'absence de meilleure position, il ne la nie pas."),
      ],
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["croyance"],
      type: "validite",
      premisses: ["p → q", "r → ¬q"],
      conclusion: "r → ¬p",
      explication: "p : croire, q : être prêt à agir sur la proposition dans les affaires vitales, r : faire de la science pure. C'est l'argument de Peirce.",
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["gettier"],
      type: "formaliser",
      phrase: "Une croyance vraie n'est un savoir que si elle est justifiée et non due à la chance.",
      dictionnaire: { p: "la croyance vraie est un savoir", q: "elle est justifiée", r: "elle est vraie par chance" },
      attendue: "p → (q ∧ ¬r)",
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["erreur"],
      type: "qcm",
      question: "Quelle est la limite de la volière dans le Théétète ?",
      options: [
        o("Elle revient à dire qu'on peut ne pas savoir ce qu'on sait, et fait de l'ignorance une sorte de savoir", "Saisir le mauvais oiseau suppose de posséder le savoir sans l'avoir sous la main : l'ignorance devient un défaut d'usage du savoir.", true),
        o("Elle ne parle pas d'erreur", "Elle est précisément proposée pour expliquer l'erreur."),
        o("Elle ne suppose aucune mémoire", "Elle suppose au contraire une possession de savoir déjà acquis."),
        o("Elle montre que le savoir est la sensation", "C'est la première définition du Théétète, que la volière n'invoque pas."),
      ],
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["autorite"],
      type: "qcm",
      question: "Dans lequel de ces cas l'appel à l'expert est-il légitime ?",
      options: [
        o("L'expert est compétent dans le domaine, indépendant des intérêts en jeu et d'accord avec ses pairs", "Ce sont les conditions du bon appel à l'autorité (questions critiques de Walton).", true),
        o("L'expert est célèbre", "La notoriété n'est pas la compétence."),
        o("La majorité du public croit la même chose", "C'est un argument ad populum, non un appel à l'expert."),
        o("L'expert est payé par celui qui a intérêt à la conclusion", "Il n'est pas indépendant : l'appel est affaibli."),
      ],
    },
    {
      id: "e31",
      niveau: 5,
      notions: ["gettier"],
      type: "validite",
      premisses: ["(p ∧ q ∧ r) → s", "p ∧ q ∧ r", "¬s"],
      conclusion: "t",
      explication: "Si la croyance vraie justifiée suffisait au savoir (p, q, r : vraie, crue, justifiée ; s : savoir), un cas de Gettier (p ∧ q ∧ r et ¬s) rendrait l'ensemble contradictoire. De toute contradiction on déduit n'importe quoi : c'est pourquoi on abandonne la suffisance, non le cas.",
    },
    {
      id: "e32",
      niveau: 5,
      notions: ["modeste"],
      type: "qcm",
      question: "Pourquoi, pour Panis, le critère de préférence pris intégralement ne définit-il pas la connaissance ?",
      options: [
        o("Parce qu'une position meilleure que ses rivales peut être réfutée : on dirait « je sais que P » et « P est faux »", "Être meilleur est une condition non suffisante ; seul le cas limite de l'absence actuelle de problèmes rend compte de « je sais que P ».", true),
        o("Parce que le critère de préférence est inapplicable", "Il est applicable ; il sert à la validité."),
        o("Parce que la connaissance exige toujours l'unanimité", "Panis n'exige pas l'unanimité."),
        o("Parce que savoir ne suppose aucune croyance", "Il suppose au contraire l'adhésion subjective à P."),
      ],
    },
    {
      id: "e33",
      niveau: 5,
      notions: ["degres"],
      type: "vraifaux",
      affirmation: "Pour Panis, le statut épistémique (savoir ou opinion) détermine la validité : une connaissance ne peut pas s'avérer fausse.",
      juste: false,
      pourquoi: "Statut et validité sont deux axes : une opinion peut être vraie ou meilleure, et une connaissance peut se révéler fausse.",
    },
    {
      id: "e34",
      niveau: 5,
      notions: ["fiabilisme"],
      type: "qcm",
      question: "En quoi consiste le problème de la généralité contre le fiabilisme ?",
      options: [
        o("À quel type de processus rattacher une croyance particulière : la fiabilité varie selon le type retenu", "Une même perception relève de types de plus en plus étroits dont la fiabilité diffère, et la théorie ne dit pas lequel compte.", true),
        o("Le fiabilisme ne s'applique qu'aux vérités générales", "Ce n'est pas le sens de l'objection."),
        o("Les processus fiables sont trop rares", "L'objection ne porte pas sur leur fréquence."),
        o("Le fiabilisme ne peut pas parler de perception", "Il parle de perception ; la difficulté vient du choix du type."),
      ],
    },
    {
      id: "e35",
      niveau: 5,
      notions: ["gettier"],
      type: "qcm",
      question: "Que soutient Zagzebski au sujet des cas de Gettier ?",
      options: [
        o("Toute analyse où la justification ne garantit pas la vérité est exposée à de tels cas", "Il suffit d'ajouter un coup de chance à une croyance justifiée mais fausse pour la rendre vraie.", true),
        o("Une quatrième condition les règle tous", "Elle soutient l'inverse : le problème est inévitable tant qu'un écart subsiste."),
        o("Ils n'existent qu'en philosophie du langage", "Elle les voit dans toute théorie de la justification."),
        o("Ils prouvent le scepticisme", "Elle parle d'inévitabilité du problème, non de scepticisme."),
      ],
    },
    {
      id: "e36",
      niveau: 5,
      notions: ["certitude"],
      type: "qcm",
      question: "Que peut répondre un défenseur de Wittgenstein à l'objection que les formes de vie, issues d'essais et d'erreurs, bloqueraient l'apprentissage ?",
      options: [
        o("Que les propositions qui tiennent fermes ressemblent au lit d'une rivière, durci mais capable de se déplacer", "De la certitude, § 96-99 : ce qui tient fermement peut évoluer avec le temps.", true),
        o("Que les formes de vie sont fixes pour toujours", "Ce serait la thèse que l'image de la rivière écarte."),
        o("Que l'apprentissage est impossible", "Ce n'est pas la thèse de Wittgenstein."),
        o("Que le doute est toujours rationnel", "Wittgenstein soutient que le doute suppose des certitudes."),
      ],
    },
  ],
};
