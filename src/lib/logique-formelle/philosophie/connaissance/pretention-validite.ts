import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const pretentionValidite: Chapitre = {
  id: "pretention-validite",
  titre: "La prétention à la validité et à l'universalité",
  resume:
    "Ce que prétend tout énoncé : la validité comme prise de position critiquable, le locuteur idéal, les trois méthodes pour recenser les prétentions, la justification et la reconnaissance rationnelle, l'universalité et ses degrés, l'irréfutabilité de la prétention, les arguments logique, pratique et historique pour ne pas y renoncer, l'action et la finitude, l'anti-rationalisme radical.",
  notions: [
    { id: "definition", nom: "Prétention à la validité : prise de position critiquable, position, savoir fini, hypothèse" },
    { id: "locuteur", nom: "Le locuteur idéal : intention de dire le vrai, sincérité, intention de convaincre ; Apel et Panis" },
    { id: "methodes", nom: "Recenser les prétentions : limites de la méthode sémantique, objection à la pragmatique, méthode conceptuelle et son critère" },
    { id: "justification", nom: "Prétention à la justification et à l'accord rationnel : consensus, compromis, situation idéale de parole" },
    { id: "acceptabilite", nom: "Reconnaissance rationnelle et acceptabilité : absence d'objection décisive, relation ternaire" },
    { id: "universalite", nom: "Prétention à l'universalité : trois degrés, raisons disponibles, justification absolue, forme universelle" },
    { id: "inevitable", nom: "Prétention inévitable et prétention nécessairement satisfaite" },
    { id: "irrefutabilite", nom: "L'irréfutabilité de la prétention à la validité et l'impossibilité d'y renoncer" },
    { id: "hosle", nom: "L'argument réflexif de Hösle, la validité intermédiaire et la fausse alternative" },
    { id: "pratique", nom: "L'argument pratique de Habermas et la réponse de Panis" },
    { id: "histoire", nom: "L'argument historique et culturel, l'hubris, les deux traditions" },
    { id: "antirationalisme", nom: "Anti-rationalisme radical, autoréfutation et conscience déchirée" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "definition",
      titre: "Qu'est-ce qu'une prétention à la validité ?",
      blocs: [
        {
          b: "p",
          t: "En 1905, un jeune employé de l'office des brevets de Berne publie une série d'articles dont l'un propose de repenser l'espace et le temps. Il ne se contente pas de poser une hypothèse pour s'amuser : il soutient que sa théorie doit être acceptée, et que les conceptions concurrentes doivent être abandonnées. Une quinzaine d'années plus tard, lorsque le comité Nobel couronne Einstein (en 1921), c'est pour la loi de l'effet photoélectrique, et la relativité n'est pas citée dans le motif du prix. Pendant ce temps, Einstein combat des adversaires précis, dont le physicien allemand Max Abraham, qui défendait une autre théorie de l'électron et critiquait sa théorie de la gravitation. Or Einstein savait que sa théorie n'était qu'un état du savoir : il a cherché toute sa vie une théorie plus générale. Il **prétendait** donc à la validité tout en sachant son savoir provisoire. Le chapitre part de cette situation, qui est celle de tout énoncé sérieux.",
        },
        {
          b: "rem",
          titre: "ce que ce chapitre fait, et ce qu'il laisse aux voisins",
          t: "La thèse de Panis, dans *La démonstration dialectique*, est que toute prédication assertive prétend à la validité. Le chapitre « Prédication et prétention à la validité » (domaine « Philosophie du langage ») a posé la notion : porteurs de la validité, conditions d'application, méthodes sémantique et pragmatique, trois mondes de Habermas. Le chapitre « Actes de langage, implicature et communication » a exposé les quatre prétentions de Habermas, l'agir communicationnel et la distinction entre illocution et perlocution. On ne les refait pas. Ici, on traite ce qu'ils renvoient à ce chapitre : le locuteur idéal, la méthode conceptuelle, ce qui accompagne la prétention (justification, reconnaissance rationnelle), l'universalité, l'irréfutabilité de la prétention et les arguments pour ne pas y renoncer. La preuve réflexive et la typologie des autocontradictions sont dans « Justifier une thèse : de la preuve à la démonstration dialectique » (logique « Argumentation formelle »), et la discussion rationnelle de Habermas comme procédure de justification dans « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve ».",
        },
        { b: "h", t: "Prendre position, et pouvoir être critiqué" },
        {
          b: "def",
          titre: "prétention à la validité",
          t: [
            "Une **prétention** est une **prise de position critiquable** : celui qui la prend s'expose à ce qu'on lui réponde que sa position est mal fondée. La **validité** est un code de valeurs à deux termes, valide et non valide : on dit valide la prise de position qu'on estime légitime, non valide celle qu'on n'estime pas légitime, à tort ou à raison. Le code porte donc sur la légitimité estimée de la prise de position, non sur sa vérité (voir « Prédication et prétention à la validité » pour la différence entre les trois sens de « valide »).",
            "**Prétendre à la validité**, c'est soutenir une proposition contre des positions concurrentes en affirmant qu'elle doit être acceptée. Toute prédication assertive émet une telle prétention.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Une prise de position", t: "Qui affirme « P » exclut les propositions concurrentes de « P » : il prend parti entre elles. C'est ce qui sépare l'assertion d'une simple juxtaposition de mots." },
            { titre: "Une position critiquable", t: "Quiconque affirme peut être contredit, et l'on doit pouvoir lui demander ses raisons. Une prétention est faite pour être examinée." },
            { titre: "Une position à défendre", t: "La prétention n'est pas seulement émise ; elle s'accompagne de la disposition à la défendre contre les positions concurrentes (Einstein contre Abraham)." },
          ],
        },
        {
          b: "rem",
          titre: "« position » : un mot pour deux choses",
          t: "Panis appelle **position** aussi bien une prédication qu'un ensemble de prédications (une théorie, un discours). La validité s'applique aux deux. Il pose, par convention, qu'un discours est valide si chacune de ses prédications l'est. Cette convention ne dit rien de la validité d'une preuve ou d'une conséquence, qui tient aux liens entre les étapes (voir le piège sur ce point dans « Prédication et prétention à la validité »).",
        },
        {
          b: "piege",
          titre: "le faillibiliste prétend lui aussi",
          t: "On croit parfois que celui qui proclame la contingence de toute connaissance se retire du jeu : il ne prétendrait plus à rien. C'est faux. Le faillibiliste critique l'absolutiste, donc il soutient sa thèse contre une thèse concurrente et attend qu'on la juge meilleure. **Admettre la finitude de son savoir ne dispense pas de prétendre à la validité** ; on peut défendre une position tout en la sachant révisable, comme Einstein.",
        },
        { b: "h", t: "Le problème que pose le chapitre" },
        {
          b: "def",
          titre: "savoir fini",
          t: "Un savoir est **fini** quand il est (a) **faillible** (susceptible d'être révisé un jour) ou (b) **déjà réfuté**. Tout savoir actuel est fini dans l'un des deux sens ; la thèse de la finitude cognitive est étudiée dans « Finitude cognitive et faillibilisme ».",
        },
        {
          b: "p",
          t: "Deux faits se rencontrent. Premier fait : tout énoncé prétend à la validité. Second fait : tout énoncé ne s'appuie que sur un savoir fini. La question centrale de Panis est de savoir si ces deux faits sont **compatibles**. Comme la finitude dépend en partie de ce qu'on prétend (on ne peut mesurer l'écart entre ce qu'on sait et ce qu'on prétend avant de savoir ce qu'on prétend), il faut définir la prétention d'abord. Sa méthode est la suivante : poser un concept **général** de validité, qui ne se réduise à aucun champ d'argumentation (science, morale, droit), puis le décliner cas par cas ; justifier le résultat par la démonstration dialectique, c'est-à-dire par l'élimination des positions concurrentes connues (voir « La démonstration dialectique et la rationalité »). Les « détours » qu'il prend (analyse de la prédication, des méthodes de recension) ne sont pas des digressions : ils fournissent l'outillage conceptuel.",
        },
        {
          b: "rem",
          titre: "épistémologie générale",
          t: "Pour désigner ce genre d'enquête, Panis parle d'**épistémologie générale** : la discipline qui fonde ou critique l'ensemble des procédures de définition et de justification, dans les sciences comme dans la vie quotidienne. Il la distingue de l'**épistémologie** au sens français, c'est-à-dire de la philosophie des sciences (André Lalande en donne la définition : étude critique des principes, hypothèses et résultats des sciences), et de la **théorie de la connaissance**. Il doute que l'épistémologie générale coïncide avec la logique. Ces distinctions sont reprises dans « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance » et dans « Épistémologie et philosophie : Russell, Poincaré, Kant et la multiplicité des philosophies ».",
        },
        { b: "h", t: "Supposer n'est pas affirmer, mais ce n'est pas rien" },
        {
          b: "p",
          t: "Les hypothèses (« Supposons que… », « Imaginons que… ») suspendent le jugement de validité : on ne dit pas que c'est le cas. Elles portent pourtant une **prétention minimale** : celle d'avoir légitimement le statut d'axiome ou de postulat. Proposer de poser un énoncé comme point de départ est un acte critiquable. L'axiome est-il **indépendant** (non déductible des autres) ? Est-il **nécessaire** pour obtenir le système visé ? Le cinquième postulat d'Euclide, celui des parallèles, en est l'illustration : on a longtemps cherché à le déduire des autres, et les géométries non euclidiennes ont montré qu'il en est indépendant, donc qu'il ne pouvait pas s'en passer pour la géométrie euclidienne (voir « Théories et modèles » dans la logique « Logique des prédicats » pour l'indépendance d'un axiome). La prétention de l'hypothèse est donc différente de celle de l'assertion : elle porte sur son **rôle** dans le système, non sur son acceptabilité pour tous.",
        },
        {
          b: "retenir",
          t: [
            "Prétendre à la validité, c'est soutenir une proposition contre des positions concurrentes en affirmant qu'elle doit être acceptée.",
            "La validité qualifie la légitimité d'une prise de position ; une position est une prédication ou un ensemble de prédications.",
            "Reconnaître la finitude de son savoir ne dispense pas de prétendre : le faillibiliste prétend lui aussi (Einstein).",
            "Le problème du chapitre : la prétention de tout énoncé à la validité et la finitude de tout savoir sont-elles compatibles ?",
            "Une hypothèse suspend le jugement mais porte une prétention minimale : indépendance et nécessité pour le système.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "locuteur",
      titre: "Le locuteur idéal",
      blocs: [
        {
          b: "p",
          t: "Pour juger la validité d'un énoncé, il faut imaginer quelqu'un qui le dit. Mais ce n'est pas toujours possible : le texte tracé par hasard dans le sable, la phrase écrite par un programme aléatoire, l'énoncé dont on ignore l'auteur. Le chapitre « Prédication et prétention à la validité » montre pourquoi ce n'est pas l'intention réelle du locuteur qui délimite le champ de la validité (le menteur, la plaisanterie, le texte sans locuteur, la primauté de l'évaluation) et conclut qu'il faut un locuteur d'un autre genre. Cette section le décrit.",
        },
        {
          b: "def",
          titre: "locuteur idéal",
          t: [
            "Le **locuteur idéal** est le locuteur que l'on suppose quand on juge une prédication : celui qui l'avance **en assumant sa prétention à la validité**, avec l'intention de dire quelque chose de quelque chose et de le défendre, si nécessaire, contre des prédications concurrentes. C'est l'« intention de dire le vrai ».",
            "Sa présupposition est **contrefactuelle** : « on ferait comme si » la prédication avait été émise par un tel locuteur, même si elle ne l'a pas été, ou si son auteur réel poursuivait un autre but.",
          ],
        },
        {
          b: "p",
          t: "Pourquoi *idéal* ? Parce qu'il est abstrait : il n'a ni biographie ni ambitions. Il est défini seulement par ce qu'il faut supposer pour que l'évaluation de validité ait un sens. Panis lui reconnaît trois traits.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Il agit intentionnellement", t: "L'énoncé doit être intentionnel. Ce qu'on dit en dormant, ou par un réflexe, n'est pas une prédication assertive. Habermas ajoute qu'on ne peut imputer à un interlocuteur des déterminations causales inconscientes et en même temps le traiter comme un partenaire de discussion (*Théorie de l'agir communicationnel*)." },
            { titre: "Il croit ce qu'il dit", t: "Le locuteur idéal est sincère : il tient pour valide ce qu'il avance. On ne peut donc évaluer un énoncé comme émis par un menteur : dès qu'on découvre que le locuteur ne croit pas à son discours, on cesse de chercher la validité du contenu et l'on cherche ses motifs. L'objet que l'on évalue inclut ainsi, d'une certaine façon, une croyance, ce qui alimente le débat sur les porteurs de vérité." },
            { titre: "Il veut convaincre par de bonnes raisons", t: "Son intention est de formuler des énoncés acceptables par tout être rationnel : il vise l'adhésion d'interlocuteurs rationnels, donc un accord au terme d'une discussion rationnelle. Il doit pouvoir expliciter ses raisons devant des objections pertinentes. Celui qui souhaite seulement que ce qu'il dit soit vrai, sans raison de le croire, est exclu." },
          ],
        },
        {
          b: "rem",
          titre: "un menteur peut dire vrai : comment concilier ?",
          t: "Le chapitre « Prédication et prétention à la validité » a objecté à la thèse de l'intention que l'énoncé d'un menteur peut être vrai (il dit « il pleut », croyant qu'il fait beau, alors qu'il pleut). Ici, le locuteur idéal est sincère. Les deux sont compatibles : on évalue le **contenu**, en le détachant de son auteur réel et en lui supposant un auteur sincère ; si l'on apprend que l'auteur réel ment, on change d'objet d'étude (ses motifs) et l'on peut revenir ensuite au contenu, évalué pour lui-même. La fiction du locuteur idéal permet cette double évaluation.",
        },
        { b: "h", t: "Mettre de côté les motifs de l'auteur" },
        {
          b: "p",
          t: "L'évaluation fait abstraction de toute intention autre que celle de dire le vrai. Quelqu'un peut avancer un énoncé juste pour compromettre autrui, pour détourner l'attention, ou par désir de célébrité : cela n'entre pas dans le jugement du contenu. Quand on juge « L'espace physique est courbe », on ne pèse pas l'ambition d'Einstein ; quand on juge « Les impôts locaux ont baissé », dit par un élu en campagne, on regarde les chiffres, non les intentions de l'élu.",
        },
        {
          b: "ex",
          titre: "l'ambition d'un savant, la campagne d'un élu",
          t: "Un chercheur publie un résultat important en espérant la célébrité. Un adversaire répond : « Il ne cherche que la gloire. » La réponse ne touche pas la validité du résultat : elle ne dit pas qu'il est faux ni mal fondé. De même, l'élu qui annonce la baisse des impôts locaux peut le faire pour gagner des voix ; la baisse est constatée ou non dans les comptes. Dans les deux cas, on met de côté le motif et l'on examine l'énoncé.",
        },
        {
          b: "piege",
          titre: "mettre de côté les motifs n'est pas se fier à tout le monde",
          t: "La règle est le contraire du sophisme *ad hominem* (attaquer la personne au lieu de l'énoncé : voir « Les sophismes : les reconnaître, y répondre » dans la logique « Argumentation formelle »). Mais elle ne dit pas qu'un témoin intéressé mérite autant de confiance qu'un autre. Quand ton seul accès à un fait est le témoignage d'un tiers, ses intérêts sont une raison de plus ou de moins de le croire ; ce sont alors des **raisons relatives au contenu**, donc admises dans l'évaluation. Ce qu'on écarte, c'est l'idée que les motifs de l'auteur suffisent à réfuter ou à établir son énoncé.",
        },
        { b: "h", t: "Transcendantal ou seulement inévitable ?" },
        {
          b: "p",
          t: "Karl-Otto Apel tient ce présupposé pour **transcendantal** : au sens de Kant, c'est une condition de possibilité de toute évaluation. Sans locuteur supposé qui prétend, aucun jugement de validité n'aurait de sens. Panis refuse cette étiquette. Les conditions de possibilité de l'évaluation sont pour lui l'**intelligibilité** de l'énoncé et son **incarnation linguistique** (il faut une phrase d'une langue) ; le locuteur idéal est, lui, une **conséquence** de la volonté d'évaluer, non sa condition. Mais il admet que ce présupposé est **inévitable** : dès qu'on évalue une prédication, on le fait. Le désaccord porte sur le statut du présupposé, non sur son rôle (le chapitre « Prédication et prétention à la validité » en donne la comparaison des ordres de dépendance).",
        },
        {
          b: "retenir",
          t: [
            "Le locuteur idéal est présupposé de façon contrefactuelle : on évalue l'énoncé comme s'il avait été émis par quelqu'un qui assume sa prétention.",
            "Trois traits : il agit intentionnellement, il croit ce qu'il dit, il veut convaincre des interlocuteurs rationnels par de bonnes raisons.",
            "Évaluer un énoncé, c'est mettre de côté les autres motifs de son auteur ; ce n'est pas se dispenser de se méfier d'un témoin intéressé.",
            "Apel : présupposé transcendantal ; Panis : présupposé inévitable, mais non transcendantal.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "methodes",
      titre: "Méthodes pour recenser les prétentions",
      blocs: [
        {
          b: "p",
          t: "Une proposition émet-elle une seule prétention ? Non. « La table est verte », dans une conversation, prétend à la vérité, mais aussi à la cohérence avec ce que le locuteur et l'auditoire ont déjà admis, à être justifiable et à être reconnue par des interlocuteurs rationnels. Une proposition n'a donc pas une seule condition d'évaluation. Comment les recenser ? Les chapitres du domaine « Philosophie du langage » ont présenté la méthode sémantique (partir des domaines d'objets) et la méthode pragmatique (partir de l'acte de communication). On en reprend ici l'évaluation, puis on expose la troisième méthode.",
        },
        { b: "h", t: "Un enjeu : mesurer la contradiction entre validité et finitude" },
        {
          b: "p",
          t: "Le recensement n'est pas un exercice de classification. Il sert à tester la compatibilité de la validité et de la finitude : pour savoir si une prétention peut être satisfaite par un savoir fini, il faut savoir ce qu'elle exige. En épistémologie générale, il fixe aussi les points de vue à partir desquels on peut fonder ou critiquer une proposition.",
        },
        { b: "h", t: "Le défaut de la méthode sémantique : relever sans critiquer" },
        {
          b: "p",
          t: "La méthode sémantique relève les prétentions que les termes expriment. Elle ne distingue pas les prétentions légitimes des prétentions exagérées ou absurdes : « Il n'y a de vie intelligente que sur Terre », « Hénoch marcha avec Dieu » (Genèse 5, 22-24), « Tous les hommes sont stupides » sont recensées comme les autres. Elle ne peut donc pas trancher si, en droit, validité et finitude se contredisent. **Relever une prétention n'est pas la justifier.**",
        },
        {
          b: "rem",
          titre: "un énoncé religieux émet une prétention que l'on peut examiner",
          t: "L'exemple d'Hénoch est biblique, mais la leçon vaut pour tout énoncé religieux, y compris ceux de l'islam : affirmer qu'un prophète a été envoyé, ou qu'un texte vient de Dieu, c'est émettre une prétention, que l'on peut examiner à part, avec ses raisons, sans que cet examen préjuge du résultat. Le Coran lui-même, face à ceux qui revendiquent le salut pour leur seule communauté, leur demande de produire leur preuve : قُلْ هَاتُوا۟ بُرْهَٰنَكُمْ إِن كُنتُمْ صَٰدِقِينَ (2:111), « Dis : Apportez votre preuve, si vous êtes véridiques. » Le verset traite la prétention comme une prise de position **critiquable** : qui affirme doit pouvoir produire un *burhān*. Le principe s'applique de la même manière à celui qui parle au nom de l'islam, qui doit pouvoir répondre de ses affirmations devant des interlocuteurs qui ne les admettent pas d'avance.",
        },
        { b: "h", t: "L'objection de Panis à la méthode pragmatique" },
        {
          b: "p",
          t: "La méthode pragmatique voit dans toute assertion l'intention de **s'entendre avec quelqu'un à propos de quelque chose**. Panis y objecte : cette formule *juxtapose* deux relations, l'une à l'objet (« à propos de quelque chose », la vérité), l'autre aux interlocuteurs (« avec quelqu'un », l'accord rationnel), sans établir de **lien conceptuel** entre elles. La concomitance n'est pas la définition : la fumée accompagne le feu, mais on ne définit pas le feu à partir de la fumée. Si vérité et accord vont ensemble, cela ne vient pas de la pragmatique ; cela doit venir d'une analyse conceptuelle distincte (voir la section « Prétention à la justification et à la reconnaissance rationnelle »).",
        },
        {
          b: "p",
          t: "Bilan : la méthode pragmatique dégage des prétentions implicites (accord, rationalité, conditions de parole), mais elle ne peut pas décider si ces prétentions relèvent du concept **cognitif** de validité, c'est-à-dire de ce qui conditionne la légitimité de la prédication elle-même. D'où la troisième méthode.",
        },
        { b: "h", t: "La méthode conceptuelle et son critère" },
        {
          b: "def",
          titre: "méthode conceptuelle",
          t: "La **méthode conceptuelle** (ou logique et conceptuelle) **déduit les prétentions de la mise en relation de deux termes** : un sujet et un prédicat. Les prétentions sont des **prédications implicites** que la liaison suppose : « P est non contradictoire avec les propositions admises », « P est justifiée par de bonnes raisons », « P fait l'objet d'un consensus ». Nier une prétention revient à nier la légitimité de la mise en relation.",
        },
        {
          b: "def",
          titre: "critère de distinction",
          t: "Une prétention est une **vraie prétention à la validité** si elle **conditionne** la relation sujet-prédicat : si on la nie, la liaison devient illégitime. Si on peut la nier sans rendre la liaison illégitime, la prétention est seulement **concomitante**.",
        },
        {
          b: "ex",
          titre: "appliquer le critère",
          t: "Prends « Le fer se dilate sous l'effet de la chaleur ». Nie la prétention « cette proposition est justifiée par de bonnes raisons » : la liaison entre *fer* et *se dilate* devient arbitraire ; la prétention la **conditionne**. Nie maintenant « cette proposition sera comprise par mon voisin » : le fer se dilate tout autant, que le voisin comprenne ou non ; la liaison n'a pas changé. L'intelligibilité pour tel auditeur est concomitante, non conditionnante. Le critère donne donc un tri : certaines prétentions « accompagnent » sans être cognitives.",
        },
        {
          b: "p",
          t: "La recension reste **ouverte**. Un ouvrage entier serait nécessaire pour la mener à terme, et Panis ne retient que les prétentions utiles à son argumentation. Rien ne garantit qu'on en a épuisé la liste.",
        },
        { b: "h", t: "Une liste jamais close" },
        {
          b: "p",
          t: "La prétention à l'accord rationnel est implicite depuis toujours ; elle n'a été explicitée que récemment. Le concept de validité n'est donc pas achevé. Hilary Putnam (*Raison, vérité et histoire*, 1981) en a fait un argument général : on ne connaît pas à l'avance toutes les conditions de vérité d'une phrase. Panis en tire une alternative.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) Pas de certitude de validité", t: "Comme on ne peut être sûr de connaître toutes les prétentions, on ne peut jamais savoir avec certitude si une proposition est valide : il en reste peut-être une qu'elle ne satisfait pas." },
            { titre: "(b) Validité limitée aux prétentions connues", t: "On définit la validité comme la satisfaction des prétentions **connues** : on ne peut pas faire mieux, et c'est suffisant pour agir et discuter. Panis tranchera en faveur de la finitude : la validité s'évalue dans l'état actuel des connaissances." },
          ],
        },
        {
          b: "rem",
          titre: "la typologie à quatre cases : déjà dite",
          t: "La classification des prétentions selon la nature de l'association (vérité empirique pour « La table est verte », vérité mathématique pour « 3 + 2 = 5 », sincérité pour « J'aime le vélo », justesse normative pour « Il faut aider son prochain ») est celle du chapitre « Prédication et prétention à la validité », section « Habermas, Apel et les trois mondes » : voir la méthode sémantique corrigée. On ne la répète pas.",
        },
        {
          b: "retenir",
          t: [
            "Une même proposition émet plusieurs prétentions, dont des prétentions implicites : cohérence, justification, reconnaissance rationnelle.",
            "Méthode sémantique : elle relève les prétentions sans les critiquer. Méthode pragmatique : elle juxtapose vérité et accord sans lien conceptuel (fumée et feu).",
            "Méthode conceptuelle : déduire les prétentions de la mise en relation sujet-prédicat ; critère : une vraie prétention à la validité conditionne la liaison.",
            "La liste des prétentions est ouverte : la validité s'évalue en l'état actuel des connaissances.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "justification",
      titre: "Prétention à la justification et à la reconnaissance rationnelle",
      blocs: [
        {
          b: "p",
          t: "Quelles prétentions accompagnent toujours la prétention à la validité ? Panis les obtient par deux chaînes de déductions, qu'on peut suivre comme des raisonnements.",
        },
        { b: "h", t: "Première chaîne : de la validité à la justification rationnelle" },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "r → s"],
          conclusion: "p → s",
          legende: "$p$ : j'avance un énoncé comme valide ; $q$ : je cherche à convaincre des interlocuteurs ; $r$ : je cherche un accord obtenu par de bonnes raisons (non par émotion ou par menace) ; $s$ : je prétends à la justification rationnelle (ce que Habermas appelle la prétention à la rationalité). La forme est un enchaînement d'implications, donc valide ; ce sont les prémisses qui se discutent.",
        },
        {
          b: "p",
          t: "Évaluer un énoncé, c'est supposer un locuteur qui vise à convaincre (section précédente) ; convaincre, c'est viser un accord obtenu par de bonnes raisons, non par émotion, menace ou fatigue ; donc toute prétention à la validité s'accompagne d'une prétention à la **justification rationnelle**. Habermas distingue ici le **consensus** (un accord fondé sur les mêmes arguments) du **compromis** (un accord obtenu par des arguments différents pour chaque partie). Seul le consensus répond à la prétention : le compromis règle un conflit sans que chacun juge la position valide.",
        },
        { b: "h", t: "Raison, rationnel, reconnaissance rationnelle" },
        {
          b: "def",
          titre: "raison, rationnel, reconnaissance rationnelle",
          t: [
            "La **raison** est la faculté de reconnaître ou de produire de bonnes raisons. Est **rationnel** un être doué de cette faculté et y conformant ses actes et ses propos. Ces définitions de Panis sont **larges et conventionnelles** : il ne dit pas ce qu'est une bonne raison, mais fixe l'emploi du mot.",
            "Une proposition valide est, en ce sens, **acceptable par tout être qui reconnaît les bonnes raisons** : c'est la **prétention à la reconnaissance rationnelle** (ou à l'acceptabilité rationnelle).",
          ],
        },
        { b: "h", t: "Seconde chaîne : de la reconnaissance à l'universalité" },
        {
          b: "p",
          t: "Si l'on prétend convaincre par de bonnes raisons, on suppose un **auditoire capable de reconnaître les bonnes raisons** : des êtres rationnels. Donc la prétention à la validité est une prétention à convaincre **tout** être rationnel : c'est une prétention à l'**universalité**, que la section suivante examine. Habermas la rattache à l'auditoire de la communauté d'interprétation : celui qui parle s'adresse à tous ceux qui pourraient comprendre et juger.",
        },
        { b: "h", t: "Les conditions non discursives de l'accord" },
        {
          b: "def",
          titre: "situation idéale de parole",
          t: "La **situation idéale de parole** désigne l'ensemble des conditions non discursives d'un accord rationnel : **absence de menaces**, **égalité de parole**, **liberté** de contester. Elle ne désigne pas une situation réalisée : celui qui discute prétend, au moins implicitement, qu'elle est satisfaite.",
        },
        {
          b: "p",
          t: "Pour Habermas (*Morale et communication*, 1983), les normes du discours contiennent ainsi une hypothèse **pratique** : la pragmatique mène à la philosophie morale et politique, et elle est le point de départ d'une théorie critique de la société. Le rôle de cette situation dans la discussion rationnelle, avec le principe de discussion et l'objection de circularité, est traité dans « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve ». Pour l'éthique de la discussion, voir « Débattre : l'art de la controverse » (logique « Argumentation formelle »).",
        },
        { b: "h", t: "Acceptabilité n'est pas absence d'objection" },
        {
          b: "p",
          t: "Une position peut être **rationnellement acceptée** malgré des objections pertinentes : la relativité générale est admise, bien qu'on la juge largement insuffisante (elle ne rend pas compte de la gravitation à l'échelle quantique). L'acceptabilité rationnelle ne demande donc pas l'absence totale d'objections, mais l'absence d'objection **suffisamment décisive** pour la remettre en cause. Parmi les prétentions d'une prédication, la prétention à l'acceptabilité rationnelle est **privilégiée** : les objections qui la visent pèsent plus que celles qui visent les autres prétentions. Panis en donnera la définition finale dans « L'acceptabilité rationnelle : vraisemblance et critère de préférence ». Ici on retient la thèse de lien : l'accord rationnel est une condition **au moins nécessaire** de la validité ; une proposition valide entraîne, en conditions normales de discussion, l'adhésion d'un auditoire rationnel. Ce lien est établi par l'analyse conceptuelle, non par la pragmatique seule.",
        },
        { b: "h", t: "Validité et réussite illocutoire : une relation à trois termes" },
        {
          b: "p",
          t: "Si la validité suppose la reconnaissance, une position valide a **réussi son but illocutoire** (elle a convaincu, ou elle mérite de le faire). On passe ainsi de la vérité-correspondance, relation binaire entre un sujet et un objet (un énoncé et un fait), à une relation **ternaire** : un sujet, des arguments et un co-sujet. Cette thèse fait de la validité une affaire d'échange de raisons plutôt que de simple miroir du monde ; la vérité-correspondance est présentée dans « Ce qui rend vrai » (logique « Vérifacteurs : ce qui rend vrai »).",
        },
        { b: "h", t: "Le bilan : sept prétentions d'accompagnement" },
        {
          b: "p",
          t: "Panis tire de ces analyses un bilan : la prétention à la validité est **toujours accompagnée** de sept prétentions.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Reconnaissance intersubjective", t: "Le locuteur cherche l'adhésion d'autrui, non seulement la sienne." },
            { titre: "Rationalité", t: "L'adhésion doit résulter de bonnes raisons, non de la persuasion." },
            { titre: "Universalité", t: "L'adhésion est visée chez tout être rationnel, partout et toujours." },
            { titre: "Sincérité", t: "Le locuteur croit ce qu'il dit (voir le locuteur idéal)." },
            { titre: "Justesse normative", t: "L'acte de parole est approprié aux normes de la situation." },
            { titre: "Intelligibilité", t: "Ce qui est dit se comprend (comparer avec « Actes de langage, implicature et communication »)." },
            { titre: "Conditions sociales d'égalité et de liberté", t: "La situation idéale de parole : pas de menace, parole égale, liberté de contester." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Évaluer suppose un locuteur qui veut convaincre ; convaincre vise un accord par de bonnes raisons : donc prétention à la justification rationnelle (consensus, non compromis).",
            "Un auditoire d'êtres rationnels : la prétention à la validité est une prétention à convaincre tout être rationnel (universalité).",
            "Conditions non discursives : situation idéale de parole (Habermas).",
            "Acceptabilité rationnelle ≠ absence d'objection : seulement absence d'objection décisive ; sa place est privilégiée.",
            "La validité fait passer de la relation binaire (sujet, objet) à une relation ternaire (sujet, arguments, co-sujet).",
            "Sept prétentions d'accompagnement : reconnaissance intersubjective, rationalité, universalité, sincérité, justesse normative, intelligibilité, conditions d'égalité et de liberté.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "universalite",
      titre: "Prétention à l'universalité",
      blocs: [
        {
          b: "p",
          t: "La prétention à l'universalité est la plus controversée des prétentions. Elle découle directement de la reconnaissance rationnelle : « tout être rationnel », sans aucune limite, signifie **en tout lieu et en tout temps**. Dire « La table est verte » reviendrait alors à dire implicitement : « il est absolument vrai que la table est verte ». Panis ne tient pas cette thèse pour évidente. Il l'examine d'abord, la juge ensuite.",
        },
        {
          b: "def",
          titre: "prétention à l'universalité (validité universelle)",
          t: "Une prédication émet une **prétention à l'universalité** quand elle prétend être **acceptable par tout être rationnel, partout et toujours**. Elle ne dit pas que tous l'acceptent, mais qu'elle devrait l'être, aux yeux de quiconque disposerait des bonnes raisons.",
        },
        { b: "h", t: "Trois degrés qu'il ne faut pas confondre" },
        {
          b: "cartes",
          items: [
            { titre: "Forme universelle", t: "La proposition est de forme universelle (« Tout x est y », « Nul x n'est y ») : c'est une affaire de **quantité logique**. Popper (*Logique de la découverte scientifique*, § 13) distingue l'universalité au sens strict (sans limite d'espace ni de temps) de l'universalité numérique (portant sur un nombre fini de cas)." },
            { titre: "Acceptabilité universelle", t: "La proposition est acceptable par tout être rationnel, partout et toujours : c'est la **portée de la validité**. Une proposition particulière (« Quelques cygnes sont blancs ») peut y prétendre." },
            { titre: "Validité absolue", t: "La proposition s'applique à toute chose, en tout lieu et en tout temps (« Tout est feu », « Tout est dialectique ») : c'est une affaire de **portée du contenu**." },
          ],
        },
        {
          b: "p",
          t: "Les deux premiers sont **indépendants**. Une proposition de forme universelle peut être posée comme simple hypothèse de travail (« Tout se conserve, rien ne se perd », en physique) ; elle ne prétend alors pas à la validité universelle. Inversement, « Quelques cygnes sont blancs », une proposition particulière, prétend, si l'on ne lui ajoute aucune restriction, à une validité universelle : n'importe quel être rationnel devrait l'accepter. De même, « Jean aime jouer aux échecs » peut prétendre à l'universalité. Le chapitre « Sens, référence, vérité et signification » a posé en une ligne la différence entre quantité et portée ; elle est ici placée dans l'échelle des trois degrés (voir aussi, pour la forme universelle des propositions, « Les propositions catégoriques » dans la logique « Syllogistique »).",
        },
        {
          b: "rem",
          titre: "« métaphysiciens » ?",
          t: "Richard Rorty (*Contingence, ironie et solidarité*, 1989) appelle « métaphysiciens » les défenseurs de l'universalité. Panis juge l'emploi abusif : on peut soutenir qu'une proposition singulière (« Jean aime jouer aux échecs ») est universellement acceptable sans défendre aucune métaphysique. Le mot de Rorty confond une thèse sur la **portée de l'acceptabilité** avec une doctrine sur la **nature de la réalité**.",
        },
        { b: "h", t: "Ce que l'universalité n'exige pas" },
        {
          b: "p",
          t: "Première erreur : croire qu'il faut que les bonnes raisons soient **préservées** en tout temps et en tout lieu. Objection : les documents sur tel événement récent disparaîtront un jour, et, selon un récit répandu, des papiers de Riemann auraient été détruits après sa mort ; des preuves se perdent. Réponse : l'acceptabilité rationnelle découle des bonnes raisons **disponibles**. Une proposition peut être inacceptable à un moment T1 et acceptable à un moment T2, quand on dispose de nouvelles raisons. Tous les êtres rationnels sont **supposés** avoir accès aux raisons disponibles ; exiger la permanence des preuves est absurde et n'est pas ce que veut la prétention.",
        },
        {
          b: "p",
          t: "Seconde erreur : croire qu'il faut l'**absence totale d'objections**. On l'a vu : seule compte l'absence d'objection suffisamment décisive.",
        },
        { b: "h", t: "Une prétention ambitieuse" },
        {
          b: "p",
          t: "La prétention à l'universalité reste pourtant ambitieuse. Elle suppose de juger aussi objectivement que le feraient des êtres futurs plus évolués, donc de surmonter sa singularité : contexte socioculturel, obstacles psychologiques, impossibilité d'anticiper les données empiriques à venir. Elle suppose, en somme, une **procédure de justification absolument irréfutable** : l'acceptabilité par tous, toujours, exige une justification absolue. On retrouve là l'ambition de certains présocratiques, de théologiens et de l'idéalisme allemand. Chaîne : universalité, donc acceptabilité par tous et toujours, donc justification absolue.",
        },
        {
          b: "p",
          t: "Habermas en a eu conscience. Dans *La pensée postmétaphysique* (1988), il note que la validité revendiquée par les propositions et les normes transcende les espaces et les temps, alors qu'elle est élevée **ici et maintenant** ; dans *Vérité et justification* (1999), il reconnaît que l'esprit fini reste « provincial » à l'égard du savoir futur. Sa solution est la **discussion rationnelle**, qui confronte le plus grand nombre possible de points de vue pour atteindre un point de vue impartial, sur le modèle des forums scientifiques. Panis examinera si cela suffit (un dialogue ne suffit pas à fonder) ; l'examen est dans « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Universelle par son sens", t: "Elle l'est parce qu'elle vise tout être rationnel, sans limite d'espace ni de temps." },
            { titre: "Locale par son énonciation", t: "Elle est élevée par un locuteur précis, dans une langue, à un moment : « ici et maintenant »." },
            { titre: "Le décloisonnement des points de vue", t: "La discussion rationnelle tente de rapprocher la prétention locale de l'impartialité universelle, sans l'atteindre jamais tout à fait." },
          ],
        },
        { b: "h", t: "Une objection : les propositions hypothétiques" },
        {
          b: "p",
          t: "On objecte que tempérer une proposition par « Si… », « Admettons que… », « Supposons que… » la rend irréfutable et universellement acceptable : « Supposons que si A alors B ; or A ; donc B » vaut pour tous. C'est l'usage des sciences formelles. Panis répond que la question vise l'universalité **immanente**, celle de l'énoncé pris hors de toute locution atténuante. Il met aussi de côté les énoncés analytiques et les définitions de noms (Quine, « Deux dogmes de l'empirisme », 1951) : ceux-ci sont vrais en vertu de la signification, et la question de leur validité universelle se pose autrement.",
        },
        { b: "h", t: "Un argument conceptuel" },
        {
          b: "argument",
          premisses: ["p → q", "q → r"],
          conclusion: "p → r",
          legende: "$p$ : l'énoncé est valide (fondé sur de bonnes raisons) ; $q$ : il est acceptable par tout être rationnel ; $r$ : il prétend à la validité universelle (acceptabilité en tout lieu et en tout temps, car « tout » n'est pas limité). L'argument conceptuel de l'universalité est un enchaînement d'implications ; la seconde prémisse, qui lit « tout » sans limite, est la plus discutable.",
        },
        {
          b: "p",
          t: "Panis **accepte** ce raisonnement : toute prédication assertive émet bien une prétention à l'universalité. Mais il demande autre chose : cette prétention doit-elle **nécessairement être satisfaite** pour qu'une prédication soit justifiée ? Distinguer les deux questions est la clé de la suite.",
        },
        {
          b: "piege",
          titre: "inévitable n'est pas nécessairement satisfait",
          t: "Une prétention peut être **inévitablement émise** sans être **nécessairement satisfaite**. Conclure de « on prétend à X » à « il faut obtenir X » est un saut. Kant en donne l'exemple dans les *Prolégomènes* (1783) : la raison pure tend infailliblement vers un « principe du tout », vers l'inconditionné, mais ce principe n'est pas indispensable à la connaissance et ne peut être atteint. La tendance est inévitable ; sa satisfaction ne l'est pas. Panis appliquera cela à la prétention à l'universalité (section « Anti-rationalisme et autoréfutation »).",
        },
        {
          b: "ex",
          titre: "universalité et portée du message : une remarque apologétique",
          t: "Le Coran déclare que le prophète est envoyé à tous les hommes : وَمَآ أَرْسَلْنَٰكَ إِلَّا كَآفَّةً لِّلنَّاسِ بَشِيرًا وَنَذِيرًا (34:28), « Nous ne t'avons envoyé qu'à l'humanité tout entière, annonciateur et avertisseur. » Il s'agit de la **portée de la destination** d'un message : à qui il s'adresse. Ce n'est pas encore la prétention à l'universalité au sens de ce chapitre, qui porte sur l'**acceptabilité des raisons** : un message adressé à tous prétend que ses raisons, présentées à tout être rationnel, devraient être reconnues. Les deux se rejoignent, mais ne se confondent pas, et la seconde n'est pas établie par la première : il reste à produire les raisons (voir « Témoignage, miracle et preuves de la prophétie en islam »).",
        },
        {
          b: "retenir",
          t: [
            "Universalité : acceptable par tout être rationnel, partout et toujours ; elle découle de la reconnaissance rationnelle.",
            "Trois degrés : forme universelle (quantité logique), acceptabilité universelle (portée de la validité), validité absolue (portée du contenu). Les deux premiers sont indépendants.",
            "Elle n'exige ni la préservation éternelle des preuves (raisons disponibles), ni l'absence totale d'objections.",
            "Elle reste ambitieuse : elle suppose une justification absolue ; Habermas parle d'une prétention « ici et maintenant » et de l'esprit « provincial ».",
            "On peut inévitablement la prétendre sans devoir la satisfaire nécessairement (Kant, le principe du tout).",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "renoncer",
      titre: "Peut-on y renoncer ? Arguments logique et pratique",
      blocs: [
        {
          b: "p",
          t: "Supposons qu'on veuille se libérer de toute prétention à la validité, pour échapper à l'ambition de l'universalité. Est-ce possible ? Panis examine trois arguments : un argument logique (renoncer est autocontradictoire), un argument pratique (renoncer est intenable), et l'argument de Habermas (agir suppose un savoir absolument fondé). Les trois visent d'abord la prétention à la validité **en général**, puis la prétention à l'**universalité**.",
        },
        { b: "h", t: "L'argument d'irréfutabilité" },
        {
          b: "p",
          t: "La prétention à la validité est **irréfutable** : réfuter, c'est prendre position contre une prédication concurrente, donc émettre soi-même une prétention à la validité. Réfuter la prétention à la validité contredit ainsi les présupposés de la réfutation. Même un sceptique radical ne peut y renoncer.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r"],
          conclusion: "p → r",
          legende: "$p$ : je réfute la prétention à la validité ; $q$ : je prends position contre une prédication ; $r$ : je prétends moi-même à la validité. La conclusion $p → r$ dit que toute réfutation de la prétention à la validité en émet une : elle contredit ses propres présupposés.",
        },
        {
          b: "p",
          t: "Cet argument existe sous deux formes. La première est **logique** : prétendre à la validité, c'est prendre position pour ou contre d'autres prédications, et réfuter est une prise de position contre une prédication. La seconde est **pragmatique** : prétendre à la validité, c'est essayer de convaincre d'éventuels interlocuteurs, et réfuter, c'est aussi essayer de convaincre ; donc réfuter la prétention à la validité contredit les prétentions de cette réfutation. Les deux aboutissent au même résultat.",
        },
        {
          b: "piege",
          titre: "une autoréfutation n'est pas une preuve logique, et elle est datée",
          t: "L'argument d'irréfutabilité est d'une **forme pragmatique** : il montre que celui qui réfute se contredit en réfutant, non qu'une contradiction apparaît dans le contenu seul de sa thèse (voir la différence entre contradiction sémantique et contradiction réflexive dans « Justifier une thèse : de la preuve à la démonstration dialectique »). Panis ajoute lui-même qu'il est irréfutable « dans l'état actuel des connaissances » : il ne prétend pas qu'une réfutation future soit impossible en droit, seulement qu'on n'en connaît pas.",
        },
        { b: "h", t: "Renoncer à toute prétention : le raisonnement" },
        {
          b: "liste",
          num: true,
          items: [
            "Renoncer à toute prétention à la validité, c'est admettre qu'aucune position n'est plus défendable qu'une autre.",
            "Alors la thèse « on peut renoncer à toute prétention à la validité » est équivalente à son contraire : elle se neutralise.",
            "De plus, soutenir cette thèse, c'est prendre position contre les positions concurrentes (celle qui admet une fondation absolue) : c'est donc prétendre à la validité.",
            "Donc renoncer à toute prétention à la validité est **autocontradictoire** : c'est déjà y prétendre.",
          ],
        },
        {
          b: "p",
          t: "**Échappatoire envisagée** : ne jamais prendre position, ni thèse ni objection. Mais cela revient à renoncer à toute prédication assertive, y compris à la plus élémentaire, et à se demander si le langage garde un sens : autant se taire. Celui qui se tait ne contredit rien, mais ne soutient plus rien, y compris le renoncement qu'il voudrait défendre. L'échappatoire est donc **possible mais vide** : elle n'est pas une position qu'on pourrait défendre contre une autre.",
        },
        { b: "h", t: "Le renoncement rend toutes les positions équivalentes : l'argument pratique" },
        {
          b: "p",
          t: "Seconde voie, pratique : renoncer à toute prétention à la validité implique que toutes les positions se valent. Or on ne confie pas sa vie à une fusée construite selon la physique d'Aristote plutôt que selon la relativité ; on ne tient pas pour équivalentes la reconnaissance et la négation des crimes contre l'humanité ; on ne met pas les droits de l'homme sur le même plan que les règles de l'Ancien Régime. Le renoncement est donc pratiquement intenable ; en politique, il livre à l'arbitraire (normes instables, autoritarisme, absence de norme commune mondiale).",
        },
        {
          b: "piege",
          titre: "un argument par les conséquences n'établit pas une thèse",
          t: "L'argument pratique montre que le renoncement à toute validité est **invivable** et dangereux ; il ne montre pas que telle position particulière est valide, ni que la thèse adverse est fausse. C'est un argument par les conséquences : il pèse comme **raison de ne pas renoncer**, non comme preuve de la vérité d'une position. L'affirmation sur l'arbitraire autoritaire est en outre empirique : elle se discute historiquement.",
        },
        { b: "h", t: "L'argument réflexif de Hösle pour l'universalité" },
        {
          b: "p",
          t: "Vittorio Hösle prolonge l'argument logique du général au cas de l'**universalité**. Renoncer à prétendre à l'acceptabilité universelle reviendrait à admettre que toute proposition est susceptible d'être fausse ailleurs ou plus tard, c'est-à-dire que toute proposition est hypothétique. Or « Toute proposition est hypothétique » s'applique à elle-même : elle se relativise et contredit son contenu. Donc il existe des propositions universellement acceptables. Karl-Otto Apel (1975) et Wolfgang Kuhlmann (*Reflexive Letztbegründung*, 1985) défendent des arguments de la même famille, limités à l'autocontradiction pragmatique ou performative.",
        },
        {
          b: "argument",
          premisses: ["p ∨ q", "q → ¬q"],
          conclusion: "p",
          legende: "$p$ : il existe des propositions universellement acceptables ; $q$ : toute proposition est seulement hypothétique. La seconde prémisse dit que $q$ s'applique à elle-même et se détruit ; elle équivaut à $¬q$. La forme est valide (syllogisme disjonctif) ; c'est le sens de « hypothétique » qui est en cause.",
        },
        {
          b: "p",
          t: "Panis y trouve un sophisme sur le mot **hypothétique**. « Toute proposition peut être fausse » n'équivaut pas à « toute proposition est hypothétique **au sens** où elle n'a pas plus de valeur que son contraire ». Hösle réduit implicitement le non-hypothétique à l'absolu. Cet argument réflexif est de la même famille que « Il n'y a pas de vérité absolue » appliqué à lui-même. Le dilemme sur le mot « hypothétique » et la discussion de la preuve réflexive sont exposés dans « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve » et dans « Justifier une thèse : de la preuve à la démonstration dialectique » ; on n'y revient pas. Ce qui s'en dégage ici est un concept nouveau.",
        },
        {
          b: "def",
          titre: "validité intermédiaire",
          t: "Entre la validité universelle (acceptable par tous, toujours) et une validité « hypothétique » comprise comme équivalente à toute autre, il existe une **validité intermédiaire** : celle d'une position qui n'est qu'hypothétique, mais **meilleure que ses concurrentes**. La consistance du concept de finitude (savoir hypothétique non autocontradictoire) en montre la possibilité : on peut renoncer à la validité universelle sans autocontradiction.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Validité universelle", t: "La proposition devrait convaincre tout être rationnel, partout et toujours : elle prétend à une justification absolue." },
            { titre: "Validité intermédiaire", t: "La proposition est hypothétique, mais meilleure que ses concurrentes connues : elle est rationnellement acceptable, sans prétendre à l'absolu." },
            { titre: "Équivalence de toutes les positions", t: "Aucune ne vaut mieux qu'une autre : c'est le relativisme total, que l'argument d'irréfutabilité exclut." },
          ],
        },
        { b: "h", t: "Une fausse alternative" },
        {
          b: "p",
          t: "Absolutistes et relativistes partagent le postulat : *ou bien l'absolutisme, ou bien le relativisme*. Chacun grossit les traits de l'adversaire sans questionner l'alternative (Lakatos, *Histoire et méthodologie des sciences* ; Claudine Tiercelin, *Le doute en question*, 2005). L'absolutiste réfute le relativisme (incohérent) et en conclut à l'absolutisme ; le relativiste montre l'impossibilité de l'absolutisme et en conclut au relativisme. Même stratégie, par exclusion.",
        },
        {
          b: "argument",
          premisses: ["p ∨ q", "¬q"],
          conclusion: "p",
          legende: "$p$ : l'absolutisme est vrai ; $q$ : le relativisme est vrai. L'absolutiste réfute $q$ et conclut à $p$ ; le relativiste réfute $p$ et conclut à $q$ (même schéma, inversé). La forme est valide, mais la première prémisse, la disjonction, est fausse s'il existe une troisième voie : la validité intermédiaire.",
        },
        {
          b: "p",
          t: "Suggérer une **troisième voie** remet en cause simultanément leurs deux argumentations. Lakatos reproche au scepticisme de ne pas avoir réfuté le justificationnisme, mais d'avoir seulement nié qu'il y ait de la connaissance prouvée, ce qui ouvre la porte à l'irrationalisme. Les réponses à l'alternative sont développées dans « Scepticisme, doute et relativisme ».",
        },
        { b: "h", t: "L'argument pratique de Habermas : agir suppose un savoir absolument fondé" },
        {
          b: "p",
          t: "Habermas (*Vérité et justification*, 1999) formule un argument différent, qui part de l'action. Entreprendre une action suppose, dit-il, un savoir tenu pour absolument fondé, même si, du point de vue d'un observateur, tout savoir est faillible. Il ne s'agit plus de contradiction, mais de **ce que suppose le fait d'agir**.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r"],
          conclusion: "p → r",
          legende: "$p$ : j'agis intentionnellement ; $q$ : je tiens mon action pour réalisable et ses principes pour fondés ; $r$ : je tiens mon savoir pour absolument fondé. C'est un enchaînement valide ; Panis discutera la seconde implication (voir « Action et finitude »).",
        },
        {
          b: "p",
          t: "Les prémisses de Habermas : (1) avoir l'intention de faire ce qu'on croit impossible est absurde ; (2) agir en tenant les principes de l'action pour de simples hypothèses, sans justification, serait irrationnel (autant tenir toutes les actions pour également légitimes). Donc agir présuppose la certitude que l'action est adaptée à son but et réussira. On prend un médicament sans savoir s'il convient, on monte dans un avion conçu selon la physique moderne et non selon la physique aristotélicienne : on s'en remet à ce qu'on tient pour vrai.",
        },
        {
          b: "p",
          t: "Habermas distingue le **point de vue du participant**, qui tient son savoir pour absolument vrai quand il agit, et le **point de vue de la troisième personne**, celui de l'observateur qui n'agit pas et qui tient tout savoir pour faillible. On ne peut discuter du fondement de l'action qu'**avant** ou **après**, non **pendant** : « faire intuitivement confiance à ce que l'on tient pour vrai est une nécessité pratique » (*Théorie de l'agir communicationnel*, t. 1). Ce passage sépare les moments de l'action et de la réflexion.",
        },
        { b: "h", t: "Les raisons de ne pas renoncer à l'universalité" },
        {
          b: "p",
          t: "Panis rassemble, avant de les examiner une à une, les raisons qui poussent à maintenir la prétention à l'universalité. Elles sont de six espèces.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Logique", t: "Renoncer est autocontradictoire, et l'assertion prétend valoir pour tous." },
            { titre: "Pratique", t: "L'action suppose du savoir tenu pour absolument vrai." },
            { titre: "Morale", t: "Des normes éthiques non absolument fondées seraient à la merci de la contestation." },
            { titre: "Politique", t: "Des normes publiques instables ouvrent la voie à l'arbitraire autoritaire." },
            { titre: "Scientifique", t: "La science a longtemps exigé une connaissance prouvée (Lakatos)." },
            { titre: "Culturelle", t: "La culture occidentale tend vers un savoir de moins en moins dépendant du contexte (voyages d'Hérodote, Lumières) ; Habermas lie à notre compréhension occidentale du monde une prétention à l'universalité ; Dewey voit dans la philosophie classique l'ambition de démontrer une réalité ultime (*Reconstruction en philosophie*, 1920)." },
          ],
        },
        { b: "h", t: "Récapitulatif : une antinomie" },
        {
          b: "p",
          t: "**Thèse** (universalité) : toute prédication assertive comporte une prétention à la validité (la contester neutraliserait la contestation, donc elle est incontestable aujourd'hui) ; d'où une prétention à la validité universelle. De plus, aucune action quotidienne sans supposer le savoir absolument vrai ; des normes publiques non absolument fondées seraient à la merci de la contestation : c'est une nécessité logique et pratique. **Antithèse** (finitude) : aucune procédure connue ne satisfait la validité universelle ; la reconnaissance de la finitude rend possible la critique, notamment des normes publiques : c'est aussi une nécessité pratique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Refuser l'universalité", t: "Mène au relativisme (écueil logique) et à l'instabilité des normes (écueil pratique)." },
            { titre: "Refuser la finitude", t: "Mène au dogmatisme (écueil logique) et à l'autoritarisme (écueil pratique)." },
          ],
        },
        {
          b: "p",
          t: "La contradiction se formule ainsi : (1) toute assertion prétend à l'universalité ; (2) toute proposition est finie, aucune universalité n'étant établie ; (3) (1) et (2) ne se concilient pas. L'universalité exige des raisons acceptables par tout être rationnel, en tout lieu et en tout temps, donc la connaissance de l'avenir et de tous les points de vue rationnels ; la finitude nie qu'on puisse adopter un point de vue englobant, puisque l'avenir est imprévisible. D'où l'image d'une conscience contemporaine **déchirée**, que Panis rapproche de la « conscience malheureuse » de Hegel (*Phénoménologie de l'esprit*, 1807, chapitre IV, section B) : la conscience qui se sait divisée entre deux pôles qu'elle ne parvient pas à unir. Tel est le problème central de la thèse : la prétention à la validité contient une prétention à l'universalité, donc à la justification absolue irréfutable ; est-elle conforme à nos capacités réelles de fondation ?",
        },
        {
          b: "retenir",
          t: [
            "Argument d'irréfutabilité : réfuter la prétention à la validité, c'est y prétendre ; renoncer à toute prétention est autocontradictoire (sauf à se taire).",
            "Argument pratique : renoncer rend toutes les positions équivalentes, ce qui est intenable ; c'est une raison de ne pas renoncer, non une preuve.",
            "Hösle : renoncer à l'universalité, c'est dire que tout est hypothétique ; Panis y voit un sophisme sur « hypothétique » et oppose la validité intermédiaire.",
            "Absolutistes et relativistes partagent la fausse alternative : une troisième voie remet les deux en cause.",
            "Habermas : agir suppose un savoir tenu pour absolument fondé (point de vue du participant), alors que l'observateur le tient pour faillible.",
            "Une antinomie : universalité (nécessité logique et pratique) contre finitude ; d'où la « conscience déchirée ».",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "action",
      titre: "Action et finitude",
      blocs: [
        {
          b: "p",
          t: "L'argument de Habermas est le plus fort de ceux qui lient universalité et action. Panis lui répond en trois temps : agir ne demande pas la validité absolue (il existe une validité intermédiaire) ; c'est dans l'action qu'on fait l'expérience de la finitude ; et l'argument historique, qui voudrait faire de la prétention à l'universalité un fait incontournable de la culture occidentale, ne résiste pas à l'examen.",
        },
        { b: "h", t: "Agir sans savoir absolument fondé" },
        {
          b: "p",
          t: "Habermas infère que l'action présuppose une prétention à la validité absolue. Cette inférence suppose qu'il n'existe **rien entre** la prétention à l'universalité et une validité « équivalente à toute autre ». C'est précisément ce que contredit la validité intermédiaire. On peut agir en prétendant seulement que son action est **meilleure que les actions concurrentes connues**. L'action ne présuppose pas une prétention à la validité absolue.",
        },
        {
          b: "ex",
          titre: "l'examen et le pont",
          t: "Un étudiant investit des semaines de travail pour un examen dont il n'est pas sûr de la réussite : son action n'est pas absurde, parce qu'il ne croit pas qu'elle réussira à coup sûr, mais qu'elle est la meilleure voie connue. Un piéton traverse un pont qu'il ne tient pas pour absolument sûr : il ne le fait pas parce que son action serait absolument fondée, mais parce qu'il ne connaît pas de meilleure solution (le détour par l'autre rive est trop long, ou n'existe pas). Il ne se leurre pas sur le risque : il l'accepte. Lakatos le dit : jouer un jeu risqué est rationnel, se leurrer sur le risque est irrationnel.",
        },
        {
          b: "rem",
          titre: "les dix feuilles de carbone : une correction",
          t: "Pour appuyer le lien entre intention et croyance, la source cite Davidson et l'exemple d'un homme qui essaie de faire dix copies d'un texte en appuyant sur des feuilles de papier carbone. L'exemple est mal attribué. Dans « Intending » (1978, repris dans *Essais sur les actions et les événements*), Davidson l'utilise au contraire pour montrer qu'on peut **avoir l'intention** de faire quelque chose sans **croire qu'on y réussira** : l'homme tente, sans certitude, parce que c'est ce qu'il veut. Il reste une thèse plus faible, admise par beaucoup d'auteurs : on ne peut pas avoir l'intention de faire ce qu'on **croit impossible**. Cette thèse exige seulement de ne pas tenir l'action pour impossible, non de la tenir pour certaine. Elle ne donne donc pas la prémisse (1) de Habermas sous la forme forte dont il a besoin : entre « croire possible » et « savoir absolument fondé », il y a toute la place pour la validité intermédiaire.",
        },
        {
          b: "rem",
          titre: "dans la tradition juridique islamique",
          t: "Les juristes ont institutionnalisé cette distinction. Dans les traités d'*uṣūl al-fiqh* (chez Ghazālī comme chez Fakhr al-Dīn al-Rāzī), on distingue la **certitude** (*yaqīn*), requise dans certains domaines (les fondements de la croyance), du **jugement probable** (*ẓann*), suffisant pour agir : le juriste qui tire une règle d'indices probables agit légitimement, et les juristes ont même eu des termes pour le degré de probabilité (*ẓann ghālib*, probabilité prépondérante). Agir sur ce qui est seulement probable est donc admis sans que la norme soit tenue pour absolument fondée. Le sens exact de la certitude chez Rāzī est étudié dans « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ».",
        },
        { b: "h", t: "L'expérience de la finitude : dans l'action, non dans la contemplation" },
        {
          b: "p",
          t: "Panis avance une thèse plus audacieuse : c'est **dans l'action** plutôt que dans l'observation ou la réflexion qu'on fait l'expérience de la finitude cognitive. Toute action admet une certaine finitude : on ne sait jamais tout des circonstances. Le sujet agissant est donc plus conscient que le sujet contemplatif de la finitude de la connaissance. La conscience « métaphysique », celle qui vise des principes absolument fondés et universels, serait un trait du sujet **théorique**, non du sujet pratique. Ce serait donc un contresens de faire de la pratique le lieu où l'on tiendrait tout pour absolument fondé.",
        },
        {
          b: "p",
          t: "L'argument de Panis est ici une réponse à Habermas sur son terrain : si le participant à l'action est celui qui connaît le mieux l'incertitude de ce qu'il fait, la distinction entre participant (qui croit absolument) et observateur (qui sait faillible) devient moins claire. Elle reste défendable comme description d'une attitude, mais non comme condition de l'action.",
        },
        { b: "h", t: "L'argument historique" },
        {
          b: "p",
          t: "Dernier argument pour maintenir l'universalité : la communauté philosophique, la communauté scientifique, la tradition occidentale émettent depuis toujours cette prétention ; c'est donc un fait difficile à contourner. Panis répond que ce fait n'est pas pour autant **légitime** : la prétention pourrait, au contraire, être une maladie de la culture.",
        },
        {
          b: "piege",
          titre: "du fait au droit",
          t: "« On l'a toujours prétendu » n'établit pas « c'est légitime ». L'ancienneté d'une croyance ne la justifie pas, et l'universalité d'une habitude ne la rend pas valide. Le premier pas de l'argument historique est un passage du fait au droit.",
        },
        { b: "h", t: "L'universalité comme pathologie ?" },
        {
          b: "histoire",
          titre: "Dewey, Adorno, Rorty : la critique génétique",
          t: [
            "Plusieurs philosophes ont entrepris la **genèse critique** des ambitions fondationnalistes et universalistes de la culture occidentale, pour s'en débarrasser. John Dewey (*Reconstruction en philosophie*, 1920) y voit un héritage de la recherche d'une réalité ultime, par laquelle la philosophie a voulu se séparer de l'expérience ordinaire. Theodor Adorno (*Dialectique négative*, 1966) la lit comme une violence du concept sur le particulier. Richard Rorty (*L'homme spéculaire*, 1979) y voit l'effet d'une image de l'esprit comme miroir de la nature. Leur modèle est l'**autoréflexion psychanalytique** : comprendre la genèse d'une pathologie pour la dissoudre.",
            "Panis y répond que le diagnostic est erroné, car la prétention à une fondation absolue est bien plus **marginale** qu'ils ne le disent. Dans l'action, le sujet n'émet jamais cette prétention. En philosophie, elle n'est partagée que par certains (Platon, Descartes, Fichte), alors qu'un courant sceptique, de l'Antiquité à nos jours (Protagoras, Montaigne, Hume, le criticisme de Hans Albert), est au moins aussi important, par le nombre de textes et par l'influence : les travaux de Jean-Paul Dumont (*Le scepticisme et le phénomène*, 1972) et de Myles Burnyeat (*The Skeptical Tradition*, 1983) en témoignent.",
          ],
        },
        {
          b: "rem",
          titre: "la thèse de Panis reste discutable",
          t: "Dire que la tradition est « animée depuis l'Antiquité par une pensée anti-fondationnaliste » est une thèse de l'interprète, non un fait établi. On peut objecter qu'une grande partie de la philosophie ancienne et médiévale a visé la science (*epistēmē*) comme savoir démonstratif fondé sur des principes premiers (Aristote, *Seconds analytiques*) et que l'idéal cartésien d'un savoir sûr a durablement marqué l'époque moderne : la prétention à une fondation absolue ne paraît pas « marginale » à tous les historiens. La réponse de Panis a toutefois une force : il suffit, pour écarter l'argument historique, que la prétention à une fondation absolue **ne soit pas la seule** tradition, ce que ses références établissent.",
        },
        {
          b: "p",
          t: "Conclusion de Panis : l'affirmation d'une prétention incontournable à l'universalité dans la culture occidentale est erronée ; l'idée d'une **conscience déchirée** entre cette prétention et le sentiment de la finitude ne tient pas. Il n'y a donc pas, dans l'histoire des idées, de conflit originel de ce genre à résoudre. Cela ne règle pas la question logique : même si la culture occidentale n'est pas obsédée par l'absolu, la prétention à l'universalité reste émise, et la question est de savoir si elle doit être satisfaite.",
        },
        {
          b: "retenir",
          t: [
            "L'inférence de Habermas suppose qu'il n'y a rien entre la validité universelle et l'équivalence de toutes les positions : la validité intermédiaire la bloque.",
            "On agit rationnellement en prétendant seulement être meilleur que les concurrents connus (l'examen, le pont) ; Davidson montre qu'on peut avoir l'intention sans croire réussir ; la thèse faible (ne pas croire impossible) n'impose pas la certitude.",
            "La finitude s'éprouve dans l'action ; la visée de l'absolu serait un trait du sujet théorique.",
            "L'argument historique passe du fait au droit ; la critique génétique (Dewey, Adorno, Rorty) diagnostique une pathologie que Panis juge marginale.",
            "Deux traditions coexistent : fondationnaliste (Platon, Descartes, Fichte) et sceptique (Protagoras, Montaigne, Hume, Albert).",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "antirationalisme",
      titre: "Anti-rationalisme et autoréfutation",
      blocs: [
        {
          b: "p",
          t: "Reste une position extrême, que Panis examine pour la réfuter : et si la prétention à l'universalité était à la fois inhérente à toute pratique rationnelle et impossible à satisfaire aujourd'hui ? Alors, dit-on, aucune pratique rationnelle ne serait possible.",
        },
        {
          b: "def",
          titre: "anti-rationalisme radical",
          t: "L'**anti-rationalisme radical** soutient que, si la prétention à l'universalité est inhérente à toute pratique rationnelle (discours, action) et qu'elle est aujourd'hui impossible à satisfaire, **aucune pratique rationnelle n'est possible** : on agit par la persuasion que produisent la tradition ou les impulsions subjectives. On en rapproche Derrida (*Marges de la philosophie*, 1972) et Rorty (*Contingence, ironie et solidarité*, 1989, chapitre 2), qui verraient dans le renoncement aux normes rationnelles un moyen d'individuation et une éthique de vie.",
        },
        {
          b: "argument",
          premisses: ["p", "q", "(p ∧ q) → r"],
          conclusion: "r",
          legende: "$p$ : la prétention à l'universalité est inhérente à toute pratique rationnelle ; $q$ : elle est aujourd'hui impossible à satisfaire ; $r$ : aucune pratique rationnelle n'est possible. Si les trois prémisses sont admises, la conclusion suit : l'argument est valide. Pour y résister, il faut contester l'une d'elles : celle de Panis est la troisième (« si inhérente et insatisfaite, alors pas de pratique rationnelle »), car la satisfaction n'est pas nécessaire (voir plus bas).",
        },
        {
          b: "rem",
          titre: "une caricature à éviter",
          t: "Rorty récuse ce portrait : il ne se dit pas irrationaliste et pratique l'argumentation, tout en refusant de la fonder sur un point de vue extérieur à toute communauté ; Derrida ne prétend pas non plus renoncer à la raison. L'étiquette d'anti-rationalisme radical désigne ici une **position construite par hypothèse**, dont Panis examine la cohérence, non le portrait fidèle d'un auteur. Elle n'est pas contradictoire par son seul contenu : ses deux branches (l'universalité est inhérente, elle est inatteignable) peuvent être tenues ensemble.",
        },
        { b: "h", t: "Contradiction sémantique et contradiction réflexive" },
        {
          b: "def",
          titre: "autoréfutation (contradiction réflexive)",
          t: "Une thèse qui nie la rationalité de tout discours ne se contredit pas par son contenu pris seul, mais parce que **son énonciation relève d'un discours** : il y a contradiction entre ce qu'elle dit et ce qu'elle fait en le disant. C'est la **contradiction réflexive** (ou performative), qu'il faut distinguer de la contradiction **sémantique** (une proposition qui dit à la fois P et non-P). La typologie complète des autocontradictions est dans « Justifier une thèse : de la preuve à la démonstration dialectique ».",
        },
        {
          b: "p",
          t: "Appliquée à l'anti-rationalisme : en niant la rationalité de tout discours, il nie celle du sien et s'invalide. En outre, il est intenable pour des raisons pratiques, politiques et morales (voir l'argument pratique plus haut). On retrouve l'argument d'irréfutabilité sous une autre forme : celui qui réfute la rationalité émet une prétention à être cru par de bonnes raisons.",
        },
        { b: "h", t: "Comment Panis échappe à l'antinomie" },
        {
          b: "p",
          t: "La thèse de Panis est que **satisfaire la prétention à l'universalité n'est pas une condition nécessaire d'une justification rationnelle**. Son argument est le suivant : le fait de la finitude est justifié rationnellement ; le concept de finitude peut s'appliquer à lui-même, c'est-à-dire limiter sa propre prétention ; donc la justification rationnelle n'a pas besoin d'atteindre l'universalité. Il reprend alors un à un les arguments qui paraissaient imposer l'exigence : conceptuel (la prétention est inévitable, on l'a accordé, mais inévitable n'est pas nécessairement satisfait), réflexif (Hösle : le sens de « hypothétique »), pratique (Habermas : la validité intermédiaire suffit pour agir), historique (la prétention n'est pas universelle dans la culture).",
        },
        {
          b: "piege",
          titre: "ne pas confondre les trois niveaux",
          t: "Il y a trois affirmations distinctes. (1) *Toute prédication émet une prétention à la validité* : nécessaire, irréfutable. (2) *Toute prédication émet une prétention à la validité universelle* : inévitable, mais sa satisfaction n'est pas exigée. (3) *Toute prétention à la validité doit être satisfaite universellement pour être légitime* : refusée par Panis. Si tu mélanges (2) et (3), tu retombes dans l'antinomie.",
        },
        {
          b: "p",
          t: "Bilan de cette partie : la prétention à la validité **universelle** n'est pas nécessaire ; la prétention à la validité **en général** l'est. Il faut donc une notion de validité indépendante de l'universalité, en accord avec la finitude, et qui ne soit pas relativiste. Panis la cherche dans la suite : c'est l'acceptabilité rationnelle, conçue comme le fait qu'une position soit meilleure que ses concurrentes connues (voir « L'acceptabilité rationnelle : vraisemblance et critère de préférence »), établie par la démonstration dialectique (« La démonstration dialectique et la rationalité »).",
        },
        {
          b: "rem",
          titre: "ce que le débat apporte à la théologie islamique",
          t: "Pour un discours qui prétend à la vérité universelle, comme celui de l'islam, ces distinctions sont utiles. Elles permettent de dire que la **prétention** d'une religion à être reconnue par tout être rationnel est légitime, au sens où elle est la même que celle de tout énoncé sérieux, sans que sa **satisfaction** se décrète : elle se **travaille** par des raisons, qu'on met à l'épreuve des positions concurrentes. Le kalām a fait de cette mise à l'épreuve (*naẓar*, examen rationnel, et *burhān*, preuve) une obligation pour le croyant instruit (voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme »). La finitude, pour sa part, n'est pas une objection au caractère vrai d'un message : elle porte sur la manière dont **nous** le saisissons et le justifions.",
        },
        {
          b: "retenir",
          t: [
            "Anti-rationalisme radical (par hypothèse) : si la prétention à l'universalité est inhérente et insatisfaite, aucune pratique rationnelle n'est possible.",
            "Elle n'est pas contradictoire sémantiquement, mais réflexivement : elle nie la rationalité du discours qui la soutient.",
            "Panis : satisfaire la prétention à l'universalité n'est pas nécessaire à la justification rationnelle, parce que le concept de finitude s'applique à lui-même.",
            "Trois niveaux à ne pas confondre : validité en général (nécessaire), universalité (inévitable), satisfaction de l'universalité (non exigée).",
            "Il faut une validité indépendante de l'universalité, en accord avec la finitude et non relativiste : l'acceptabilité rationnelle.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ───────── niveau 1
    {
      id: "p01",
      niveau: 1,
      notions: ["definition"],
      type: "qcm",
      question: "Que veut dire, pour Panis, prétendre à la validité ?",
      options: [
        o("Soutenir une proposition contre des positions concurrentes en affirmant qu'elle doit être acceptée.", "C'est la définition de Panis : une prise de position critiquable, défendue contre ses concurrentes.", true),
        o("Affirmer qu'on ne peut pas se tromper.", "Prétendre à la validité n'est pas se croire infaillible : Einstein savait sa théorie révisable et prétendait pourtant à sa validité."),
        o("Prouver une proposition par une démonstration absolue.", "La prétention est une prise de position, non une preuve achevée : on peut prétendre sans avoir réussi à fonder absolument."),
        o("Dire une chose vraie, quelles que soient les raisons qu'on en a.", "La validité concerne la légitimité de la prise de position et les raisons qui la soutiennent, non le simple fait de dire vrai."),
      ],
    },
    {
      id: "p02",
      niveau: 1,
      notions: ["definition"],
      type: "vraifaux",
      affirmation: "Celui qui admet que toute connaissance est révisable cesse, par là même, de prétendre à la validité de ses propres thèses.",
      juste: false,
      pourquoi: "Le faillibiliste critique l'absolutiste : il soutient sa thèse contre une thèse concurrente et attend qu'on la juge meilleure. Admettre la finitude de son savoir ne dispense pas de prétendre (Einstein défendait sa théorie contre Abraham tout en la sachant provisoire).",
    },
    {
      id: "p03",
      niveau: 1,
      notions: ["definition"],
      type: "nombre",
      question: "En quelle année Einstein a-t-il reçu le prix Nobel de physique, pour la loi de l'effet photoélectrique, sans que la relativité soit citée dans le motif du prix ?",
      reponse: 1921,
      pourquoi: "Le prix Nobel de physique lui a été attribué au titre de l'année 1921, pour ses services à la physique théorique et plus particulièrement pour sa découverte de la loi de l'effet photoélectrique. Sa théorie de la relativité n'est pas mentionnée dans le motif.",
    },
    {
      id: "p04",
      niveau: 1,
      notions: ["locuteur"],
      type: "vraifaux",
      affirmation: "Pour évaluer la validité de la théorie de la relativité, il faut d'abord juger l'ambition personnelle d'Einstein.",
      juste: false,
      pourquoi: "Évaluer un énoncé, c'est mettre de côté les motifs de son auteur : on ne juge pas la relativité d'après l'ambition d'Einstein. Faire l'inverse est le sophisme ad hominem.",
    },
    {
      id: "p05",
      niveau: 1,
      notions: ["locuteur"],
      type: "qcm",
      question: "Qu'est-ce que le locuteur idéal ?",
      options: [
        o("Le locuteur que l'on suppose, de façon contrefactuelle, avoir avancé la prédication avec l'intention de dire le vrai et de la défendre.", "C'est la définition de Panis : « on ferait comme si » la prédication avait été émise par un tel locuteur, même si l'auteur réel est inconnu ou poursuit un autre but.", true),
        o("L'auteur réel de l'énoncé, quand il est sincère.", "Le locuteur idéal est un présupposé, pas l'auteur réel : on évalue aussi des énoncés sans locuteur (texte aléatoire) ou émis par un menteur."),
        o("Un locuteur parfaitement savant qui ne se trompe jamais.", "Le locuteur idéal n'est pas défini par son savoir, mais par son intention de dire le vrai et de convaincre par de bonnes raisons."),
        o("Un auditeur qui accepte tous les arguments.", "Il s'agit du locuteur, non de l'auditeur ; et le locuteur idéal vise des interlocuteurs rationnels, non complaisants."),
      ],
    },
    {
      id: "p06",
      niveau: 1,
      notions: ["methodes"],
      type: "qcm",
      question: "Quelle méthode déduit les prétentions de la simple mise en relation d'un sujet et d'un prédicat ?",
      options: [
        o("La méthode conceptuelle.", "Elle déduit les prétentions de la mise en relation de deux termes : nier une prétention revient à nier la légitimité de la mise en relation.", true),
        o("La méthode sémantique.", "Elle part des domaines d'objets et relève la prétention propre à chacun ; elle ne déduit rien de la relation sujet-prédicat."),
        o("La méthode pragmatique.", "Elle part de l'acte de communication (convaincre quelqu'un à propos de quelque chose)."),
        o("La méthode empirique.", "Panis ne propose pas de méthode empirique de recension des prétentions."),
      ],
    },
    // ───────── niveau 2
    {
      id: "p07",
      niveau: 2,
      notions: ["methodes"],
      type: "qcm",
      question: "Quel défaut Panis reproche-t-il à la méthode sémantique, avec l'exemple « Hénoch marcha avec Dieu » ?",
      options: [
        o("Elle relève les prétentions sans les critiquer : elle ne distingue pas les prétentions légitimes des prétentions exagérées ou absurdes.", "Relever une prétention n'est pas la justifier : la méthode recense tout, y compris les énoncés absurdes, sans pouvoir trancher.", true),
        o("Elle ignore les énoncés religieux.", "Au contraire, elle les recense, comme les autres."),
        o("Elle suppose un locuteur transcendantal.", "Ce n'est pas le reproche : c'est une discussion sur le locuteur idéal."),
        o("Elle ne peut traiter que les énoncés mathématiques.", "Elle traite plusieurs domaines (empirique, mathématique, normatif, etc.)."),
      ],
    },
    {
      id: "p08",
      niveau: 2,
      notions: ["methodes"],
      type: "vraifaux",
      affirmation: "L'exemple de la fumée et du feu sert à montrer que vérité et accord rationnel ne vont jamais ensemble.",
      juste: false,
      pourquoi: "L'exemple dit que la concomitance n'est pas la définition : fumée et feu vont ensemble sans que l'un définisse l'autre. De même, vérité et accord vont ensemble, mais ce lien doit venir d'une analyse conceptuelle, non de la pragmatique seule.",
    },
    {
      id: "p09",
      niveau: 2,
      notions: ["justification"],
      type: "qcm",
      question: "Comment Habermas distingue-t-il le consensus du compromis ?",
      options: [
        o("Le consensus est un accord fondé sur les mêmes arguments ; le compromis, un accord obtenu par des arguments différents pour chaque partie.", "Seul le consensus répond à la prétention à la justification rationnelle ; le compromis règle un conflit sans que chacun juge la position valide.", true),
        o("Le consensus est un accord à l'unanimité, le compromis un accord à la majorité.", "La distinction ne porte pas sur le nombre de voix, mais sur la nature des raisons."),
        o("Le consensus est un accord forcé, le compromis un accord libre.", "Un accord forcé n'est ni l'un ni l'autre : il viole les conditions de la situation idéale de parole."),
        o("Il n'y a aucune différence : ce sont deux mots pour la même chose.", "Habermas les distingue explicitement."),
      ],
    },
    {
      id: "p10",
      niveau: 2,
      notions: ["justification"],
      type: "nombre",
      question: "Combien de prétentions d'accompagnement Panis recense-t-il dans son bilan (reconnaissance intersubjective, rationalité, universalité, sincérité, justesse normative, intelligibilité, conditions d'égalité et de liberté) ?",
      reponse: 7,
      pourquoi: "Les sept prétentions sont : reconnaissance intersubjective, rationalité, universalité, sincérité, justesse normative, intelligibilité, conditions sociales d'égalité et de liberté.",
    },
    {
      id: "p11",
      niveau: 2,
      notions: ["acceptabilite"],
      type: "vraifaux",
      affirmation: "Une position ne peut être rationnellement acceptée que si aucune objection pertinente n'existe contre elle.",
      juste: false,
      pourquoi: "L'acceptabilité rationnelle n'est pas l'absence d'objection : la relativité générale est admise tout en étant jugée largement insuffisante. Ce qu'il faut, c'est l'absence d'objection suffisamment décisive pour remettre en cause l'acceptation.",
    },
    {
      id: "p12",
      niveau: 2,
      notions: ["universalite"],
      type: "qcm",
      question: "Que signifie « validité universelle » chez Panis ?",
      options: [
        o("L'acceptabilité par tout être rationnel, en tout lieu et en tout temps.", "C'est la définition : « tout » sans limite signifie partout et toujours.", true),
        o("La forme universelle d'une proposition (« Tout x est y »).", "C'est la quantité logique, indépendante de la portée de la validité."),
        o("L'application d'une proposition à toute chose, en tout lieu et en tout temps.", "C'est la validité absolue, une affaire de portée du contenu."),
        o("L'accord effectif de tous les hommes.", "Elle ne dit pas que tous l'acceptent, mais qu'ils devraient, s'ils disposaient des bonnes raisons."),
      ],
    },
    {
      id: "p13",
      niveau: 2,
      notions: ["universalite", "inevitable"],
      type: "qcm",
      question: "Parmi ces affirmations, lesquelles sont vraies ? (La forme logique d'une proposition est indépendante de la validité universelle.)",
      plusieurs: true,
      options: [
        o("« Tout se conserve » est de forme universelle.", "Elle commence par un quantificateur universel : c'est une proposition universelle, même posée comme hypothèse.", true),
        o("« Quelques cygnes sont blancs » ne prétend à aucune validité universelle.", "Faux : une proposition particulière non tempérée prétend, comme toute assertion, à être acceptée par tout être rationnel."),
        o("Une proposition universelle peut être posée comme simple hypothèse de travail.", "Vrai : « tout se conserve » peut servir d'hypothèse de travail en physique, sans prétendre à la validité universelle.", true),
        o("Une proposition particulière peut prétendre à la validité universelle.", "Vrai : forme logique et portée de la validité sont indépendantes.", true),
      ],
    },
    {
      id: "p14",
      niveau: 2,
      notions: ["methodes", "definition"],
      type: "qcm",
      question: "Que demande le verset 2:111, قُلْ هَاتُوا۟ بُرْهَٰنَكُمْ إِن كُنتُمْ صَٰدِقِينَ, à ceux qui revendiquent le salut pour leur seule communauté ?",
      options: [
        o("Apporter leur preuve, s'ils sont véridiques.", "Le verset traite leur prétention comme une position critiquable : qui affirme doit pouvoir produire un burhān.", true),
        o("Renoncer à toute prétention.", "Le verset ne demande pas de renoncer, mais de justifier."),
        o("Se taire devant la révélation.", "Il invite à la preuve, non au silence."),
        o("Se soumettre à un arbitre.", "Aucun arbitre n'est mentionné : c'est la preuve qui est demandée."),
      ],
    },
    // ───────── niveau 3
    {
      id: "p15",
      niveau: 3,
      notions: ["irrefutabilite"],
      type: "validite",
      premisses: ["p → q", "q → r"],
      conclusion: "p → r",
      consigne: "Avec p : « je réfute la prétention à la validité » ; q : « je prends position contre une prédication » ; r : « je prétends moi-même à la validité ». L'argument d'irréfutabilité est-il valide ?",
      explication: "C'est un enchaînement d'implications (syllogisme hypothétique) : valide. Il montre que toute réfutation de la prétention à la validité en émet une. Sa portée est pragmatique, non purement logique, et Panis le dit irréfutable seulement « dans l'état actuel des connaissances ».",
    },
    {
      id: "p16",
      niveau: 3,
      notions: ["irrefutabilite"],
      type: "formaliser",
      phrase: "Si je réfute la thèse, je prends position ; et si je prends position, je prétends à la validité.",
      dictionnaire: { p: "je réfute la thèse", q: "je prends position", r: "je prétends à la validité" },
      attendue: "(p → q) ∧ (q → r)",
    },
    {
      id: "p17",
      niveau: 3,
      notions: ["irrefutabilite"],
      type: "vraifaux",
      affirmation: "L'argument d'irréfutabilité établit, par une preuve purement logique, qu'aucune réfutation future de la prétention à la validité n'est possible en droit.",
      juste: false,
      pourquoi: "Il est de forme pragmatique (autoréfutation) et Panis le dit irréfutable « dans l'état actuel des connaissances » : il montre que celui qui réfute se contredit en réfutant, non qu'une réfutation future est logiquement impossible.",
    },
    {
      id: "p18",
      niveau: 3,
      notions: ["locuteur"],
      type: "qcm",
      question: "Sur quoi porte le désaccord entre Apel et Panis au sujet du locuteur idéal ?",
      options: [
        o("Sur son statut : Apel le dit transcendantal (condition de possibilité de toute évaluation), Panis le dit inévitable mais non transcendantal.", "Panis admet que le présupposé est inévitable, mais fonde les conditions de possibilité sur l'intelligibilité et l'incarnation linguistique.", true),
        o("Sur son existence : Panis nie qu'on le suppose jamais.", "Panis reconnaît qu'on le suppose dès qu'on évalue."),
        o("Sur sa sincérité : Apel admet qu'il peut mentir.", "Pour les deux auteurs, le locuteur idéal croit ce qu'il dit."),
        o("Sur sa langue : Apel le suppose parler une langue universelle.", "Le débat ne porte pas sur la langue."),
      ],
    },
    {
      id: "p19",
      niveau: 3,
      notions: ["acceptabilite", "justification"],
      type: "qcm",
      question: "Qu'implique le passage de la vérité-correspondance à la validité, selon Panis ?",
      options: [
        o("On passe d'une relation binaire (sujet, objet) à une relation ternaire (sujet, arguments, co-sujet).", "La validité suppose la reconnaissance par des interlocuteurs rationnels : elle engage un échange de raisons.", true),
        o("On passe d'une relation ternaire à une relation binaire.", "C'est l'inverse : la correspondance est binaire."),
        o("On abandonne toute référence à des arguments.", "Les arguments sont au centre de la relation ternaire."),
        o("On remplace la vérité par la sincérité.", "La sincérité est une prétention d'accompagnement, non un substitut de la vérité."),
      ],
    },
    {
      id: "p20",
      niveau: 3,
      notions: ["universalite"],
      type: "vraifaux",
      affirmation: "Pour Panis, la prétention à l'universalité exige que les bonnes raisons soient préservées en tout temps et en tout lieu.",
      juste: false,
      pourquoi: "L'acceptabilité rationnelle découle des bonnes raisons disponibles. Une proposition peut être inacceptable à T1 et acceptable à T2 ; exiger la permanence des preuves (documents perdus, papiers détruits) est absurde et n'est pas ce que veut la prétention.",
    },
    {
      id: "p21",
      niveau: 3,
      notions: ["inevitable"],
      type: "qcm",
      question: "Quelle est la leçon de l'exemple de Kant sur le « principe du tout » dans les Prolégomènes ?",
      options: [
        o("Une prétention peut être inévitablement émise sans être nécessairement satisfaite.", "La raison tend infailliblement vers l'inconditionné, sans que ce principe soit indispensable à la connaissance : l'inévitable n'est pas l'exigé.", true),
        o("La raison doit satisfaire toute prétention qu'elle émet.", "C'est ce que l'exemple écarte : passer de « on prétend » à « il faut obtenir » est un saut."),
        o("La raison ne peut rien prétendre.", "La raison prétend, c'est le point de départ de l'exemple."),
        o("Le principe du tout est une proposition particulière.", "Il s'agit d'un principe de la raison, non d'une catégorie de proposition."),
      ],
    },
    {
      id: "p22",
      niveau: 3,
      notions: ["histoire"],
      type: "validite",
      premisses: ["p"],
      conclusion: "q",
      consigne: "Avec p : « la tradition occidentale a toujours émis la prétention à l'universalité » ; q : « cette prétention est légitime ». Le passage de p à q est-il valide ?",
      explication: "Non : un contre-modèle suffit (p vrai, q faux). C'est le passage du fait au droit, qu'illustre l'argument historique : on peut avoir toujours prétendu une chose sans que la prétention soit légitime.",
    },
    {
      id: "p23",
      niveau: 3,
      notions: ["antirationalisme"],
      type: "validite",
      premisses: ["p", "q", "(p ∧ q) → r"],
      conclusion: "r",
      consigne: "Avec p : « la prétention à l'universalité est inhérente à toute pratique rationnelle » ; q : « elle est aujourd'hui impossible à satisfaire » ; r : « aucune pratique rationnelle n'est possible ». L'argument de l'anti-rationalisme radical est-il valide ?",
      explication: "Oui : si les trois prémisses sont vraies, la conclusion l'est (modus ponens sur la conjonction). La forme n'est pas en cause : pour y résister, il faut contester une prémisse. Panis conteste la troisième, car la satisfaction de la prétention n'est pas nécessaire à une pratique rationnelle.",
    },
    // ───────── niveau 4
    {
      id: "p24",
      niveau: 4,
      notions: ["hosle"],
      type: "validite",
      premisses: ["p ∨ q", "q → ¬q"],
      conclusion: "p",
      consigne: "Avec p : « il existe des propositions universellement acceptables » ; q : « toute proposition est seulement hypothétique ». L'argument réflexif de Hösle est-il valide ?",
      explication: "Oui : q → ¬q équivaut à ¬q, et p ∨ q avec ¬q donne p (syllogisme disjonctif). La forme est valide. Panis conteste le fond : le mot « hypothétique » est ambigu (équivalent à toute autre, ou seulement non universel), et la prémisse q → ¬q n'est vraie qu'au premier sens.",
    },
    {
      id: "p25",
      niveau: 4,
      notions: ["hosle"],
      type: "qcm",
      question: "Quelle faille Panis relève-t-il dans l'argument de Hösle pour l'universalité ?",
      options: [
        o("Un sophisme sur « hypothétique » : « toute proposition peut être fausse » n'équivaut pas à « toute proposition est hypothétique au sens de n'avoir pas plus de valeur que son contraire ».", "Hösle réduit implicitement le non-hypothétique à l'absolu ; or il existe une validité intermédiaire.", true),
        o("L'argument n'est pas valide logiquement.", "La forme est valide (syllogisme disjonctif) ; le défaut est dans le sens des mots."),
        o("L'argument n'est pas réflexif.", "Il est précisément réflexif : il applique la thèse à elle-même."),
        o("L'argument suppose que Dieu existe.", "Aucune prémisse théologique n'y figure."),
      ],
    },
    {
      id: "p26",
      niveau: 4,
      notions: ["hosle"],
      type: "qcm",
      question: "Qu'ont en commun, selon Panis (après Lakatos et Tiercelin), l'absolutiste et le relativiste ?",
      options: [
        o("Le postulat « ou bien l'absolutisme, ou bien le relativisme » et la stratégie de l'exclusion.", "Chacun réfute l'adversaire et en conclut à sa propre thèse, sans jamais questionner l'alternative.", true),
        o("La même conclusion sur la vérité.", "Leurs conclusions s'opposent."),
        o("Le refus de tout argument.", "Tous deux argumentent, précisément par réfutation de l'adversaire."),
        o("Le recours à la validité intermédiaire.", "C'est ce qu'ils ignorent tous deux : c'est la troisième voie."),
      ],
    },
    {
      id: "p27",
      niveau: 4,
      notions: ["pratique"],
      type: "validite",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      consigne: "Avec p : « on agit sur un savoir seulement hypothétique, sans justification » ; q : « l'action est irrationnelle ». Si l'on admet p → q et que l'on tient l'action pour non irrationnelle (¬q), peut-on conclure ¬p ?",
      explication: "Oui : c'est le modus tollens, valide. Mais Panis conteste la prémisse p → q : on peut agir sur un savoir hypothétique **justifié** (meilleur que les concurrents), ce que l'énoncé de p écarte par la clause « sans justification ».",
    },
    {
      id: "p28",
      niveau: 4,
      notions: ["pratique"],
      type: "vraifaux",
      affirmation: "Habermas distingue le point de vue du participant, qui tient son savoir pour absolument vrai quand il agit, et celui de l'observateur à la troisième personne, qui le tient pour faillible.",
      juste: true,
      pourquoi: "C'est sa façon de concilier le faillibilisme et la nécessité pratique de faire confiance à ce que l'on tient pour vrai (Vérité et justification, 1999).",
    },
    {
      id: "p29",
      niveau: 4,
      notions: ["histoire"],
      type: "qcm",
      question: "Dewey, Adorno et Rorty entreprennent la genèse critique des ambitions fondationnalistes de la culture occidentale. Quel est leur modèle de démarche, selon Panis ?",
      options: [
        o("L'autoréflexion psychanalytique : comprendre la genèse d'une pathologie pour la dissoudre.", "C'est le modèle que Panis leur attribue : éradiquer les ambitions fondationnalistes à la manière d'une cure.", true),
        o("La déduction axiomatique.", "Ce n'est pas leur méthode."),
        o("L'expérimentation en laboratoire.", "Ils font de l'histoire des idées, non de l'expérimentation."),
        o("L'argument ontologique.", "L'argument ontologique concerne l'existence de Dieu, non la critique génétique."),
      ],
    },
    {
      id: "p30",
      niveau: 4,
      notions: ["histoire", "antirationalisme"],
      type: "qcm",
      question: "Que veut dire Panis quand il écarte l'idée d'une « conscience déchirée » entre prétention à l'universalité et sentiment de la finitude ?",
      options: [
        o("Que la culture occidentale est animée depuis l'Antiquité aussi par une pensée anti-fondationnaliste ; il n'y a pas de conflit originel de ce genre.", "C'est la conclusion de sa critique de l'argument historique : l'universalité n'est pas la seule tradition.", true),
        o("Que la finitude n'existe pas.", "Panis soutient la finitude cognitive."),
        o("Que Hegel n'a jamais parlé de la conscience malheureuse.", "Hegel en parle (Phénoménologie, IV, B) ; Panis la rapproche d'abord de l'antinomie avant de la juger non fondée historiquement."),
        o("Que la prétention à l'universalité est satisfaite.", "Il ne soutient pas qu'elle est satisfaite, mais qu'elle n'a pas à l'être nécessairement."),
      ],
    },
    {
      id: "p31",
      niveau: 4,
      notions: ["methodes", "acceptabilite"],
      type: "qcm",
      question: "Quelle conséquence Panis tire-t-il, après Putnam, de la liste ouverte des prétentions à la validité ?",
      options: [
        o("Soit on ne peut jamais savoir avec certitude si une proposition est valide, soit on limite la validité à la satisfaction des prétentions connues ; il tranchera pour la seconde, en l'état actuel des connaissances.", "L'alternative (a) ou (b) vient de l'impossibilité de connaître d'avance toutes les conditions de vérité d'une phrase.", true),
        o("Il en conclut que le concept de validité est vide.", "Il en conclut au contraire qu'il est inachevé, non vide."),
        o("Il en conclut que toute proposition est valide.", "Rien de tel : la liste ouverte laisse la validité évaluable."),
        o("Il en conclut que seule la logique formelle donne la validité.", "Ce n'est pas la thèse."),
      ],
    },
    // ───────── niveau 5
    {
      id: "p32",
      niveau: 5,
      notions: ["pratique", "histoire"],
      type: "qcm",
      question: "L'exemple des dix feuilles de carbone (Davidson, « Intending », 1978) est parfois cité pour soutenir que l'intention suppose la croyance en la réussite. Que montre-t-il en réalité, et pourquoi cela gêne-t-il l'argument de Habermas ?",
      options: [
        o("Qu'on peut avoir l'intention de faire quelque chose sans croire qu'on y réussira ; l'argument de Habermas a donc besoin d'une prémisse trop forte, car croire possible n'est pas savoir absolument fondé.", "Davidson utilise l'exemple contre le lien fort entre intention et croyance de succès ; la thèse faible (ne pas croire impossible) n'impose pas la certitude.", true),
        o("Qu'on ne peut jamais agir sans certitude absolue.", "C'est l'inverse de ce que montre l'exemple."),
        o("Que le papier carbone est un instrument de preuve.", "L'exemple n'a rien à voir avec la preuve : il concerne le rapport entre intention et croyance."),
        o("Qu'il est irrationnel d'essayer un projet difficile.", "L'exemple dit au contraire que l'on peut rationnellement tenter sans être sûr."),
      ],
    },
    {
      id: "p33",
      niveau: 5,
      notions: ["pratique", "hosle"],
      type: "qcm",
      question: "Dans l'argument de Habermas (agir suppose un savoir absolument fondé), quelle inférence Panis conteste-t-il, et par quel concept ?",
      options: [
        o("L'inférence de « agir » à « tenir son savoir pour absolument fondé » : elle ignore la validité intermédiaire (meilleur que les concurrents connus).", "Habermas suppose qu'il n'existe rien entre la validité universelle et l'équivalence de toutes les positions.", true),
        o("L'inférence de « croire possible » à « agir ».", "Ce n'est pas ce qu'il conteste."),
        o("Toute inférence : il refuse la logique.", "Il accepte la forme logique, et conteste le fond de l'une des prémisses."),
        o("L'idée que l'action existe.", "Il ne nie pas l'action : il nie ce qu'elle présuppose."),
      ],
    },
    {
      id: "p34",
      niveau: 5,
      notions: ["antirationalisme", "inevitable", "irrefutabilite"],
      type: "qcm",
      question: "Quelle combinaison décrit correctement la position finale de Panis dans ce chapitre ?",
      options: [
        o("La prétention à la validité en général est nécessaire et irréfutable ; la prétention à l'universalité est inévitablement émise, mais sa satisfaction n'est pas nécessaire à une justification rationnelle.", "Ce sont les trois niveaux : validité en général (nécessaire), universalité (inévitable), satisfaction de l'universalité (non exigée).", true),
        o("La prétention à la validité est facultative, et l'universalité nécessaire.", "C'est l'inverse de sa thèse."),
        o("La prétention à la validité et l'universalité sont toutes deux nécessairement satisfaites.", "Il refuse que l'universalité doive être satisfaite."),
        o("Aucune prétention n'est inévitable.", "L'argument d'irréfutabilité établit le contraire pour la prétention à la validité."),
      ],
    },
    {
      id: "p35",
      niveau: 5,
      notions: ["universalite", "definition"],
      type: "qcm",
      question: "Le Coran dit que le prophète est envoyé à l'humanité entière (34:28). Quel rapport avec la prétention à l'universalité au sens du chapitre ?",
      options: [
        o("C'est la portée de la destination d'un message ; la prétention à l'universalité porte sur l'acceptabilité des raisons par tout être rationnel : les deux se rejoignent sans se confondre, et la seconde reste à établir par des raisons.", "Un message adressé à tous prétend que ses raisons devraient être reconnues de tous ; mais le fait de s'adresser à tous n'établit pas ces raisons.", true),
        o("Le verset établit la validité universelle de l'islam par sa seule énonciation.", "Une énonciation ne prouve pas son contenu : la prétention reste à justifier."),
        o("Le verset contredit la notion de prétention à l'universalité.", "Il ne la contredit pas : il en est une expression en matière de destination."),
        o("Le verset ne concerne que les Arabes.", "Le texte dit « l'humanité entière » (kāffatan li-l-nās)."),
      ],
    },
  ],
};
