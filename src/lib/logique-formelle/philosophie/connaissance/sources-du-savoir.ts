import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const sourcesDuSavoir: Chapitre = {
  id: "sources-du-savoir",
  titre: "Les sources du savoir : perception, raison, a priori et innéité",
  resume:
    "Ce que valent les sens (sensation et stimulus, relativité des sensations, écart entre sensation et jugement perceptif, mythe du donné), les principes premiers de la raison (existence, identité, non-contradiction), l'a priori et l'a posteriori, l'analytique et le synthétique (Quine, Poincaré), puis l'innéisme et la réminiscence (Platon, Descartes, Locke, Leibniz, Chomsky, Piaget, fiṭra).",
  notions: [
    { id: "sources", nom: "Les sources du savoir : sens, introspection, mémoire, raison, témoignage (asbāb al-ʿilm)" },
    { id: "sensation", nom: "Sensation, stimulus, phénomène : ce qui s'impose et ce qui se conteste" },
    { id: "relativite", nom: "Relativité des sensations : modes de Sextus, points de vue, objectivité et universalité" },
    { id: "jugement", nom: "Le jugement perceptif : écart entre sensation et jugement, et contingence du jugement" },
    { id: "donne", nom: "Le mythe du donné : causer n'est pas justifier, rôle limité des sensations" },
    { id: "principes", nom: "Les principes premiers : existence, identité, non-contradiction, tiers exclu" },
    { id: "apriori", nom: "A priori et a posteriori, nécessaire et contingent, question de fait et question de droit" },
    { id: "analytique", nom: "Analytique et synthétique : trois critères, critique de Quine, applicabilité des mathématiques" },
    { id: "recurrence", nom: "Récurrence et jugement synthétique a priori (Poincaré)" },
    { id: "innee", nom: "Innéisme : idées adventices, factices et innées, Locke, Leibniz, Chomsky, fiṭra" },
    { id: "reminiscence", nom: "Réminiscence : Phédon, Ménon, réponses d'Aristote et de la tradition arabe" },
    { id: "categories", nom: "Construction des catégories (Piaget) et épigenèse kantienne" },
  ],
  sections: [
    {
      id: "perception",
      titre: "La perception : sensations et phénomènes",
      blocs: [
        {
          b: "p",
          t: "Avant de demander ce qui justifie une croyance, on peut demander d'où elle vient. La tradition appelle **sources du savoir** les voies par lesquelles une connaissance entre dans l'esprit ou s'y conserve. Ce chapitre étudie les deux grandes sources que se disputent empiristes et rationalistes, **les sens** (les quatre premières sections) et **la raison** (les quatre suivantes), puis la question que leur querelle fait surgir : la raison tire-t-elle ses principes de l'expérience, d'elle-même, ou d'un fonds que l'esprit possède dès l'origine (a priori, innéité) ? Les autres sources se situent d'abord en quelques mots.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les sens (perception externe)", t: "Les cinq sens, mais aussi la douleur, la faim, l'équilibre : ce que le corps livre du monde extérieur et de lui-même. C'est la source la plus immédiate et la plus discutée ; elle occupe les quatre premières sections." },
            { titre: "L'introspection (perception interne)", t: "Locke l'appelle la *réflexion* : l'esprit s'aperçoit de ses propres opérations (douter, croire, vouloir). Ses garanties et ses limites relèvent surtout de la philosophie de l'esprit : voir le chapitre « Inconscient, soi, affects et identité personnelle » du domaine « Philosophie de l'esprit »." },
            { titre: "La mémoire", t: "Elle conserve un savoir déjà acquis sans en être l'origine : elle transmet dans le temps ce que les autres sources ont fourni. Ses images (la tablette de cire, la volière) sont examinées au chapitre « Savoir, croyance, vérité : définir la connaissance »." },
            { titre: "La raison", t: "L'intuition intellectuelle (saisie directe d'une vérité évidente) et la déduction (enchaînement de telles saisies) : c'est ainsi que Descartes les définit dans les *Règles pour la direction de l'esprit* (règle III). Elle occupe les quatre dernières sections." },
            { titre: "Le témoignage", t: "On sait beaucoup de choses parce que d'autres nous les ont dites. Le rapport de nombreux témoins (*mutawātir*), le rapport isolé (*āḥād*), la prophétie : voir le chapitre « Témoignage, miracle et preuves de la prophétie en islam »." },
          ],
        },
        {
          b: "rem",
          titre: "Les « causes du savoir » dans la tradition sunnite",
          t: "Les théologiens classent eux aussi les voies du savoir (*asbāb al-ʿilm*). Dans son credo, Najm al-Dīn al-Nasafī (mort en 537/1142) en compte trois pour les créatures : les sens sains (*al-ḥawāss al-salīma*, qu'il détaille en cinq), le rapport véridique (*al-khabar al-ṣādiq*) et la raison (*al-ʿaql*). Ses commentateurs discutent en outre le statut de l'inspiration (*ilhām*). La liste recoupe celle des philosophes, sauf l'introspection et la mémoire, qu'elle ne distingue pas. Pour la hiérarchie des savoirs nécessaires et acquis chez Rāzī, voir le chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ».",
        },
        { b: "h", t: "Sensation et stimulus" },
        {
          b: "p",
          t: "Soit une personne qui se pince : elle ressent une douleur. On a longtemps cherché là le modèle d'une connaissance certaine : personne, semble-t-il, ne peut lui dire qu'elle se trompe en affirmant qu'elle a mal, et la question « sur quoi te fondes-tu ? » n'a plus de prise. L'empiriste généralise : toute connaissance du monde viendrait de sensations de cette sorte, que les sens procurent. Avant de juger cette thèse, il faut préciser les mots.",
        },
        {
          b: "def",
          titre: "sensation",
          t: [
            "Une **sensation** est ce qu'un sujet éprouve par ses sens : une couleur, un son, une odeur, une saveur, un contact, une douleur, une démangeaison. Le mot désigne ici l'expérience immédiate, avant tout jugement sur ce qui la cause.",
            "Russell (*Les problèmes de philosophie*, 1912) appelle **sense-data** (« données des sens ») ce dont on est immédiatement conscient quand on voit, entend ou touche : la tache de couleur, le son, la dureté. Que ces données soient les objets directs de la perception ou une fiction commode, la discussion reste ouverte ; on peut s'en tenir à l'expérience immédiate sans trancher.",
          ],
        },
        {
          b: "def",
          titre: "stimulus",
          t: "Un **stimulus** est l'événement physique qui provoque la sensation : un rayonnement qui frappe la rétine, une vibration de l'air qui atteint l'oreille, des molécules odorantes qui se fixent sur la muqueuse olfactive. Le stimulus se décrit en termes de physique ; la sensation se décrit comme ce que le sujet éprouve. Entre les deux intervient le système nerveux.",
        },
        {
          b: "piege",
          titre: "Un exemple d'odeur à ne pas faire",
          t: "On cite parfois les molécules de dioxyde de carbone pour expliquer l'odeur des gaz d'échappement. L'exemple est faux : le dioxyde de carbone est inodore. Ce sont d'autres composés (hydrocarbures imbrûlés, aldéhydes) que la muqueuse détecte. Pour un exemple propre, prends les molécules de vanilline, qui produisent l'odeur de la vanille.",
        },
        {
          b: "p",
          t: "On prend souvent la vue comme exemple, parce qu'elle passe pour le sens le plus objectif, celui dont les données se mesurent et se partagent le mieux. C'est aussi pour cela que les arguments qui suivent portent d'abord sur la vue : si même elle est contestable, les autres sens le sont a fortiori.",
        },
        { b: "h", t: "Une sensation n'est pas un reflet" },
        {
          b: "p",
          t: "On se représente volontiers la sensation comme l'empreinte d'un stimulus, qu'on recopie comme on photographie. C'est une erreur : la sensation est une **interprétation** du stimulus par le système nerveux central, qui dépend de l'organisme et de ses habitudes. Deux faits le montrent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'image rétinienne est inversée", t: "Le cristallin forme sur la rétine une image renversée, et pourtant nous voyons les choses à l'endroit. Vers 1896, le psychologue George Stratton a porté plusieurs jours un dispositif optique qui renversait l'image rétinienne : le monde parut d'abord à l'envers, puis le trouble s'atténua au fil des jours. L'interprétation s'apprend et s'ajuste." },
            { titre: "L'intensité dépend du contexte", t: "La même décharge électrique paraît moins douloureuse si l'on vient d'en subir une plus forte. Locke avait déjà noté (*Essai*, II, viii) que de l'eau tiède paraît chaude à une main qui sort de l'eau froide et froide à l'autre main, qui sort de l'eau chaude : le même stimulus donne deux sensations." },
          ],
        },
        {
          b: "p",
          t: "Thomas Kuhn tire la leçon dans *La structure des révolutions scientifiques* (1962, chap. X, et postface de 1969) : ce qu'incorpore la transformation des stimuli en sensations est **appris** (par l'éducation, la pratique d'une discipline), il a été éprouvé plus efficace que ses concurrents au cours de l'histoire, et il peut être **modifié**. Il ne s'agit donc pas d'une « donnée des sens » que le cerveau laisserait intacte. La question de savoir si l'on peut malgré tout parler d'un donné est reprise plus bas (« Le mythe du donné »).",
        },
        { b: "h", t: "Ce qui s'impose, ce qui se conteste" },
        {
          b: "def",
          titre: "sensation et proposition sur le monde",
          t: "Il faut distinguer la **sensation** et la **proposition** qui décrit le monde sensible. La proposition peut être contestée : on peut dire que le feuillage n'est pas gris, qu'il l'est seulement sous cet éclairage, que tu t'es trompé de couleur. La sensation, elle, s'impose à celui qui l'éprouve (sa forme, son existence, son intensité) : on ne conteste pas « je perçois du gris » comme on conteste « le feuillage est gris ».",
        },
        {
          b: "ex",
          titre: "Voir gris un feuillage qu'on sait vert",
          t: "Une personne devenue brutalement incapable de percevoir les couleurs à la suite d'une lésion cérébrale (une achromatopsie acquise) sait que le feuillage est vert : elle l'a vu vert pendant des années et elle le tient de ceux qui la voient. Elle ne peut pourtant pas nier qu'elle perçoit du gris. Sa **proposition** (« le feuillage est vert ») ne se fonde pas sur sa sensation actuelle ; sa **sensation** (du gris) n'en est pas moins là. Les deux se séparent.",
        },
        {
          b: "p",
          t: "Même si un Malin Génie démontrait que le monde extérieur n'existe pas, les **sensations d'un monde extérieur** resteraient incontestables : on ne pourrait nier qu'on les éprouve (l'hypothèse du Malin Génie est examinée au chapitre « Scepticisme, doute et relativisme »). Trois autorités appuient cette distinction.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Aristote", t: "Dans le *De l'âme* (III, 3), il note que la perception de ses objets propres (la couleur pour la vue, le son pour l'ouïe) est vraie, ou ne comporte que le minimum d'erreur, alors que l'imagination et la pensée peuvent se tromper." },
            { titre: "Russell", t: "*Les problèmes de philosophie* (1912) : la connaissance des **choses** par contact direct (connaissance « par accointance ») n'a pas d'opposé : on ne peut pas se tromper sur une chose qu'on a sous les yeux au sens où l'on se trompe sur une vérité. La connaissance des **vérités**, elle, a pour contraire l'erreur." },
            { titre: "Peirce", t: "Pour lui, on ne critique pas les faits de perception eux-mêmes, mais les interprétations qu'on en donne : le perçu s'impose, le jugement se discute. Les conférences de Harvard de 1903 développent ce point." },
          ],
        },
        { b: "h", t: "Phénomène et chose en soi" },
        {
          b: "p",
          t: "La distinction entre ce qui nous apparaît et ce qui est indépendamment de nous porte un nom dans la tradition kantienne : le **phénomène** est ce qui apparaît au sujet, la **chose en soi** ce qu'elle est indépendamment de lui (la notion est présentée dans le chapitre « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance »). Deux exemples classiques mesurent l'écart.",
        },
        {
          b: "ex",
          titre: "La lune qui nous suit",
          t: "Quand tu marches, la lune paraît t'accompagner. C'est un effet de sa distance : à quelque 384 000 kilomètres, elle reste pratiquement dans la même direction quand tu avances de quelques mètres, alors que les arbres et les maisons proches changent de direction à chaque pas. Elle ne suit personne : l'apparence vient d'un rapport de distances. Le même mécanisme de correction par la raison, et non par une autre apparence, vaut pour la pierre qui, lâchée du haut d'une tour, semble tomber en ligne droite alors qu'elle partage le mouvement de la Terre ; cet exemple (repris de Feyerabend, *Contre la méthode*, 1975) est analysé au chapitre « Faillibilisme et histoire des réfutations » du domaine « Philosophie des sciences ».",
        },
        { b: "h", t: "Un fondationnisme empiriste" },
        {
          b: "def",
          titre: "fondationnisme empiriste",
          t: "Le **fondationnisme empiriste** soutient que toute connaissance du monde repose sur les sensations : une proposition serait fondée si on peut la rapporter à elles. Sa devise scolastique est *nihil est in intellectu quod non prius fuerit in sensu* (« rien n'est dans l'intellect qui ne soit d'abord dans les sens »), que l'on rattache à la tradition aristotélicienne et que reprend l'empirisme de Locke. Leibniz y ajoute *nisi ipse intellectus* (« sauf l'intellect lui-même ») : voir le chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie ».",
        },
        {
          b: "p",
          t: "Russell (1912) en tire une version précise. Une vérité qui ne fait qu'énoncer ce qu'une expérience directe donne (« cette tache est rouge ») jouit, dit-il, d'une évidence de premier genre : l'évidence maximale, qui la garantit contre l'erreur. Si toute connaissance du monde pouvait se ramener à de telles vérités, on tiendrait le fondement cherché.",
        },
        {
          b: "p",
          t: "Cette position a une conséquence pour les mathématiques et la logique, qui ne s'appuient sur aucune sensation. L'empiriste a deux issues. Il peut les tenir pour empiriques : c'est le choix de Mill, que Frege attaque sans ménagement dans les *Fondements de l'arithmétique* (1884). Ou bien il les tient pour des systèmes de signes dont on contrôle la correction par manipulation (les « relations d'idées » de Hume, les conventions du positivisme logique). Frege, qui n'est pas empiriste, veut précisément que chaque pas d'une preuve soit explicité dans une écriture sans lacune, l'*idéographie* (1879, puis deux articles de 1882) : une preuve se contrôle alors comme un calcul. Sur ce qu'est un système formel, voir le chapitre « Langage et métalangage » de la logique « Métathéorie ».",
        },
        {
          b: "p",
          t: "Reste la question que pose l'empiriste lui-même, et qui ouvre la section suivante : si les sensations sont le fondement, **satisfont-elles la prétention à l'universalité** ? Autrement dit, ce que mes sensations me donnent vaut-il pour tous ? Trois séries d'objections répondent que non, ou pas assez.",
        },
        {
          b: "retenir",
          t: [
            "Les sources classiques du savoir sont les sens, l'introspection, la mémoire, la raison et le témoignage ; la tradition sunnite compte les sens sains, le rapport véridique et la raison (*asbāb al-ʿilm*).",
            "La sensation est l'expérience immédiate ; le stimulus est l'événement physique qui la provoque ; elle est une interprétation, apprise et modifiable, non un reflet.",
            "La sensation s'impose à celui qui l'éprouve ; la proposition qui la décrit se conteste. Aristote, Russell et Peirce y voient la part de certitude de l'expérience.",
            "Le fondationnisme empiriste fait des sensations le sol de toute connaissance ; il laisse mal à l'aise les mathématiques et la logique.",
          ],
        },
      ],
    },
    {
      id: "relativite",
      titre: "Les arguments sur la relativité des sensations",
      blocs: [
        {
          b: "p",
          t: "Faire des sensations le sol de toute connaissance, c'est affirmer que ce qu'elles donnent vaut pour tous et reflète les choses. Trois objections se succèdent, et il faut ne pas les confondre. L'ordre de l'exposé suit celui d'une démonstration dialectique, de la thèse la plus forte aux difficultés qui amènent la suivante, et non l'ordre chronologique de l'histoire des idées.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) Elles ne reflètent pas forcément la réalité", t: "Rien ne garantit que ce que nous sentons ressemble aux choses (cette section, premier temps)." },
            { titre: "(b) Elles sont contingentes", t: "Même si l'on laisse la question précédente de côté, les sensations diffèrent d'une personne à l'autre, d'un moment à l'autre, d'un point de vue à l'autre (cette section, second temps)." },
            { titre: "(c) Même universelles, elles ne justifient pas par elles-mêmes", t: "Identiques pour tous, elles ne suffiraient pas à justifier un jugement : c'est l'objet des deux sections suivantes." },
          ],
        },
        { b: "h", t: "Premier mode : la diversité des vivants" },
        {
          b: "histoire",
          titre: "Sextus Empiricus et les dix modes",
          t: "Sextus Empiricus, médecin et philosophe sceptique des IIᵉ-IIIᵉ siècles de notre ère, rassemble dans les *Esquisses pyrrhoniennes* (livre I, ch. 14) dix **modes** (tropes) d'argumentation, dont la tradition attribue la mise en forme à Énésidème (Iᵉʳ siècle avant J.-C.). Chacun oppose des apparences contraires de force égale (*isosthéneia*), de façon à amener le sceptique à suspendre son jugement (*épochè*). Le premier mode repose sur la diversité des êtres vivants ; les suivants invoquent la diversité des hommes, des organes des sens, des circonstances, des positions et des distances.",
        },
        {
          b: "def",
          titre: "pyrrhonisme",
          t: "Le **pyrrhonisme** (de Pyrrhon d'Élis, vers 360-270 avant J.-C.) est le scepticisme d'**enquête** (*skepsis* : examen). Le pyrrhonien n'affirme pas que la connaissance est impossible, ce qui serait déjà une thèse dogmatique ; il constate que, sur chaque question, des raisons opposées se valent, et il suspend son jugement. Il en attend la tranquillité de l'âme (*ataraxie*). Les arguments d'Agrippa et la suite de la tradition sont étudiés au chapitre « Scepticisme, doute et relativisme ».",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les espèces animales ont des organes des sens différents. Sextus cite le malade atteint d'ictère, qui verrait en jaune ce que nous voyons blanc, et l'œil blessé qui verrait rouge sang (*Esquisses pyrrhoniennes*, I, 14, § 44).",
            "Des organes différents produisent des perceptions différentes.",
            "Il est donc vraisemblable que les espèces, hommes compris, saisissent les couleurs et les choses de façon différente.",
            "Rien n'autorise alors à tenir la perception humaine pour le reflet des choses ; on suspend le jugement sur leur nature réelle.",
          ],
        },
        {
          b: "rem",
          titre: "L'exemple et l'argument",
          t: "Le cas de l'ictère est une croyance médicale ancienne : la médecine moderne n'y retrouve pas un monde vu en jaune. L'argument ne dépend pourtant pas de ce cas. Les abeilles perçoivent l'ultraviolet, que nous ne voyons pas ; la plupart des chiens ne distinguent pas le rouge du vert comme nous ; certains serpents détectent le rayonnement infrarouge de leurs proies. Les organes diffèrent, les perceptions aussi. Remarque sur la portée : le mode ne prouve pas que notre perception **se trompe** ; il montre qu'on ne peut pas **départager** celle des espèces sans un critère de la perception juste, qu'on n'a pas.",
        },
        { b: "h", t: "L'objection par le succès" },
        {
          b: "p",
          t: "On répond à Sextus que l'homme, parmi les vivants, maîtrise le mieux son milieu, et que ses instruments (microscopes, télescopes, détecteurs, satellites) ont démasqué les illusions de la perception brute, comme celles de la lune et de la pierre. Sa perception, aidée, serait donc la plus proche du réel. C'est une objection par le **succès pratique**, voisine de l'argument du « miracle » de la science (si la science réussit, c'est qu'elle saisit au moins en partie le réel). La réponse comporte deux volets : qu'une perception soit meilleure qu'une autre ne prouve pas qu'elle soit conforme aux choses, et les instruments eux-mêmes traduisent des stimuli en signes qu'il faut interpréter. On la trouve développée au chapitre « Faillibilisme et histoire des réfutations ». L'argument qui suit va plus loin : il met en cause le principe même de la comparaison.",
        },
        { b: "h", t: "L'argument logique : sortir de ses propres sens" },
        {
          b: "p",
          t: "Pour prouver que nos sensations **correspondent** aux choses, il faudrait comparer les deux : mettre d'un côté la sensation, de l'autre la chose telle qu'elle est indépendamment des sens, et constater l'accord. Or comment connaître la chose indépendamment des sens ?",
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "Avec $p$ : « on peut établir que nos sensations correspondent aux choses » ; $q$ : « on dispose d'un accès aux choses qui ne passe pas par nos sens ». C'est un modus tollens, valide ; la seconde prémisse est la thèse qu'il faut défendre.",
        },
        {
          b: "p",
          t: "La seconde prémisse se soutient ainsi : on ne voit pas quel serait cet accès, que Thomas Nagel nomme le « point de vue de nulle part » (*Le point de vue de nulle part*, 1986), c'est-à-dire un point de vue détaché de tout point de vue particulier, dont on peut chercher à se rapprocher mais que personne n'occupe. Et s'il existait, il faudrait à son tour **le fonder** : on retombe sur la régression, le cercle ou l'arrêt arbitraire du trilemme de Münchhausen (voir le chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve »). Conclusion : on peut **croire** que nos perceptions correspondent au réel, on ne peut pas en avoir la **certitude**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Nietzsche", t: "Dans « Vérité et mensonge au sens extra-moral » (écrit en 1873, publié après sa mort), il juge absurde de demander laquelle des perceptions, celle de l'insecte ou celle de l'homme, est la plus juste : il n'existe pas de critère de la perception juste." },
            { titre: "Putnam", t: "*Raison, vérité et histoire* (1981) : rien dans notre usage du langage ne fixe à lui seul une correspondance unique entre mots et choses. Choisir « la bonne » correspondance supposerait qu'on puisse déjà se rapporter aux choses indépendantes de l'esprit, ce qu'on voulait établir. Putnam s'appuie sur des résultats de théorie des modèles du genre de ceux du chapitre « Löwenheim-Skolem » de la logique « Métathéorie »." },
          ],
        },
        {
          b: "piege",
          titre: "Ce que l'argument ne montre pas",
          t: "Il ne montre pas que nos sensations ne correspondent **pas** aux choses : il montre qu'on ne peut pas prouver qu'elles y correspondent. Passer de « on ne peut pas prouver l'accord » à « il n'y a pas d'accord » est un faux pas. Le réaliste peut continuer de croire à l'accord ; il lui est seulement interdit de le tenir pour démontré.",
        },
        { b: "h", t: "Objectivité et universalité" },
        {
          b: "def",
          titre: "objectivité et universalité",
          t: [
            "L'**objectivité** est l'exigence qu'une connaissance rende compte de la chose telle qu'elle est en soi, indépendamment du sujet qui la connaît (sur l'opposition objectivité-subjectivité, voir le chapitre « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance »).",
            "L'**universalité** est l'exigence qu'une connaissance puisse être acceptée par tout être rationnel. Une connaissance peut être universellement partagée sans qu'on sache si elle est conforme à la réalité en soi ; inversement, on peut croire qu'elle est objective sans qu'elle soit partagée.",
          ],
        },
        {
          b: "p",
          t: "Panis ne demande que la seconde exigence : sa démonstration vise une universalité, et il met donc entre parenthèses la question cartésienne du monde extérieur et le débat du réalisme. Le geste a des précédents. Chez Kant, selon Alain Renaut, la vérité se comprend comme l'aptitude d'un énoncé à valoir universellement, donc comme une **intersubjectivité**. Chez Peirce, la vérité est définie par l'enquête.",
        },
        {
          b: "histoire",
          titre: "Peirce : le vrai comme accord final des chercheurs",
          t: "Dans « Comment rendre nos idées claires » (*Popular Science Monthly*, janvier 1878), Charles Sanders Peirce propose d'appeler **vrai** l'opinion sur laquelle tous les chercheurs finiraient inévitablement par s'accorder, et **réel** l'objet représenté par cette opinion. C'est une théorie de la vérité par l'enquête idéale, qu'on oppose à la vérité-correspondance. Objection classique : l'accord final est une idéalisation, et rien ne garantit qu'une enquête sans fin converge. On retrouve la question à propos de la vérité comme quête progressive, au chapitre « Savoir, croyance, vérité : définir la connaissance ».",
        },
        {
          b: "p",
          t: "Le réalisme, de son côté, se maintient après ces objections sceptiques, sous des formes variées : Jacobi à la fin du XVIIIᵉ siècle, Putnam (*Le réalisme à visage humain*, 1990), Bernard d'Espagnat (*Le réel voilé*, 1994). Le débat entre réalisme et instrumentalisme est étudié dans le domaine « Philosophie des sciences » (chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants »).",
        },
        { b: "h", t: "Seconde série : la contingence des sensations" },
        {
          b: "p",
          t: "Laissons de côté la question du reflet. Une même chose donne des sensations différentes selon le point de vue, et aucun point de vue n'est absolument privilégié.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La lumière", t: "Une cravate paraît d'une couleur au soleil, d'une autre sous un néon. Le soleil n'est pas, absolument, la meilleure lumière pour juger des couleurs : c'est la meilleure pour certains buts, pas pour tous." },
            { titre: "L'échelle", t: "La côte de Bretagne change de configuration et de longueur selon l'échelle à laquelle on la relève : plus l'unité de mesure est petite, plus la longueur croît. Benoît Mandelbrot en a tiré en 1967 un article célèbre, « Quelle est la longueur de la côte de la Grande-Bretagne ? », qui reprend des mesures de Lewis Fry Richardson. Aucune échelle n'est absolument la bonne." },
          ],
        },
        {
          b: "argument",
          premisses: ["p", "q", "(p ∧ q) → r"],
          conclusion: "r",
          legende: "Avec $p$ : « une même chose donne des sensations différentes selon le point de vue » ; $q$ : « aucun point de vue n'est absolument privilégié » ; $r$ : « les sensations sont relatives ». Le raisonnement est valide ; la prémisse $q$ est le point à discuter.",
        },
        {
          b: "p",
          t: "**Réponse.** La relativité tombe quand le point de vue est explicité dans la proposition : « la côte mesure *y* kilomètres » est mal formée, « à l'échelle *x*, la côte mesure *y* kilomètres » ne l'est pas ; « la cravate est bleue » est ambigu, « sous tel néon, elle est bleue » ne l'est pas. Il n'existe sans doute pas de point de vue absolument meilleur, mais le choix d'un point de vue se justifie **relativement à un but** : le satellite sert aux cargos qui longent la côte, l'hélicoptère aux randonneurs qui la parcourent. La leçon est générale : une prétention à la validité universelle doit expliciter ses **conditions d'énonciation** (voir le chapitre « La prétention à la validité et à l'universalité »). Relativité d'une mesure à un repère et relativisme ne sont pas la même chose : voir, au chapitre « Faillibilisme et histoire des réfutations », le passage intitulé « La relativité d'Einstein n'est pas le relativisme ».",
        },
        { b: "h", t: "Autres variations : le corps, les organes, le milieu" },
        {
          b: "p",
          t: "Même du même endroit, les sensations varient. On peut classer les causes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La constitution des individus", t: "La sensibilité aux couleurs varie ; le daltonisme (déficience de la vision des couleurs) touche environ un homme sur douze et beaucoup moins de femmes. Deux personnes devant le même objet n'ont pas la même sensation." },
            { titre: "Le désaccord entre organes", t: "Une peinture montre des creux et des reliefs à la vue, et rien au toucher : la vue et la main ne s'accordent pas (Sextus, *Esquisses pyrrhoniennes*, I, 14, mode tiré de la diversité des sens)." },
            { titre: "L'état du corps et du milieu", t: "L'oreille d'une personne affamée est plus sensible ; les distances et les formes paraissent différentes dans l'air sec, humide ou brumeux. La sensation dépend de l'état de l'organe et de ce qui sépare l'organe de l'objet." },
          ],
        },
        {
          b: "p",
          t: "Conclusion de Panis : les sensations sont certes incontestables pour celui qui les éprouve, mais elles ne sont pas **universelles** ; toute proposition fondée sur elles serait donc contingente et ne satisferait pas la prétention à l'universalité.",
        },
        { b: "h", t: "L'objection de Nietzsche : la régularité des sensations" },
        {
          b: "p",
          t: "Nietzsche objecte (« Vérité et mensonge au sens extra-moral », 1873) que si les sensations variaient autant, on ne pourrait ni créer ni utiliser le concept de **régularité** : si chacun percevait au hasard, tantôt comme un oiseau, tantôt comme un ver, l'un voyant rouge ce que l'autre voit bleu, personne ne parlerait de lois de la nature. De même, parler de « pathologie » de la perception suppose une norme régulière. La contingence des sensations serait donc limitée.",
        },
        {
          b: "p",
          t: "Panis répond que la **régularité** est une affaire individuelle et l'**universalité** une affaire entre individus. Un sujet peut percevoir toujours de la même manière sans que tous perçoivent comme lui ; chacun peut aussi apercevoir des « lois de la nature » qui diffèrent de celles d'autrui. L'absence d'universalité n'interdit donc ni de percevoir des régularités ni de concevoir des lois. Nietzsche passe, sans le dire, de la régularité chez chacun à l'accord entre tous.",
        },
        {
          b: "retenir",
          t: [
            "Premier mode de Sextus : des organes différents donnent des perceptions différentes, et rien ne départage ; on suspend le jugement (pyrrhonisme, *épochè*).",
            "Prouver que les sensations correspondent aux choses exigerait un accès indépendant des sens, qu'on n'a pas : on peut le croire, non le démontrer. L'argument ne montre pas qu'elles ne correspondent pas.",
            "Objectivité (conformité à la chose en soi) et universalité (acceptabilité par tout être rationnel) sont deux exigences distinctes ; Kant et Peirce déplacent l'enjeu vers la seconde.",
            "Les sensations varient avec la lumière, l'échelle, le corps, les organes et le milieu ; expliciter le point de vue lève l'ambiguïté, mais n'établit pas leur universalité.",
            "Régularité chez un individu n'est pas universalité entre individus : c'est la réponse à Nietzsche.",
          ],
        },
      ],
    },
    {
      id: "jugement",
      titre: "De la sensation au jugement perceptif",
      blocs: [
        {
          b: "p",
          t: "Personne ne fonde une théorie sur « ceci est une sensation de vert » : on fonde les théories sur des affirmations (« le feuillage est vert », « ceci est un arbre »). Entre l'éprouvé et l'affirmé s'intercale un acte qu'il faut examiner, car c'est de lui que dépend le sort de l'empirisme.",
        },
        {
          b: "def",
          titre: "jugement perceptif",
          t: "Un **jugement perceptif** est un jugement sur le monde sensible formulé à partir d'une perception : « ceci est un arbre », « le feuillage est vert », « il pleut ». Il associe un prédicat à un sujet, et ces termes sont des **concepts**. Panis ne considère que les jugements formulés dans une langue, parce qu'on n'a pas, dans l'état des connaissances, accès aux jugements extra-linguistiques, et que la procédure dialogique de preuve passe par le langage. La question des jugements des animaux et des très jeunes enfants relève de la philosophie de l'esprit (voir le chapitre « Intentionnalité, croyance et contenu mental »).",
        },
        { b: "h", t: "Un écart logique, en trois traits" },
        {
          b: "cartes",
          items: [
            { titre: "Le général et le singulier", t: "Un jugement élémentaire comme « ceci est un arbre » emploie le concept général d'arbre, qu'aucun arbre particulier (chêne, baobab) n'épuise. Une expérience sensible est singulière : elle n'épuise pas la signification d'un concept. Références : Russell (*Les problèmes de philosophie*, ch. IX, « Le monde des universaux ») ; Hegel (*Phénoménologie de l'esprit*, « La certitude sensible ») pour qui le « ceci », censé désigner le singulier le plus immédiat, peut désigner n'importe quoi : il est déjà universel. Sur les universaux, voir le chapitre « Identité, individuation, universaux, parties et touts » du domaine « Métaphysique »." },
            { titre: "Le privé et le public", t: "La sensation est élaborée par le système nerveux d'un individu avec des ressources privées : seul celui qui l'éprouve en a l'expérience directe. Le jugement linguistique emploie un matériau déjà constitué et partagé : il peut être publié, contrôlé, contesté. Russell : les faits sur les *sense-data* sont privés, ceux sur les universaux partageables. Wittgenstein pousse plus loin : peut-il y avoir un langage qui ne se rapporterait qu'à des états privés (*Recherches philosophiques*, § 243 et suivants) ?" },
            { titre: "Le subi et le révisable", t: "La sensation s'impose sans qu'on puisse la modifier ; le jugement est une construction, que le sujet peut changer selon ses connaissances, ses intentions ou ses préjugés. Le soleil se couche : la sensation reste la même, mais celui qui sait que la Terre tourne juge « la Terre a tourné de tant de degrés »." },
          ],
        },
        {
          b: "rem",
          titre: "Une thèse voisine de Jean Alphonse",
          t: "Dans son *Vocabulaire de métaphysique moderne* (2004), Jean Alphonse écrit qu'il n'y a de particulier que par le senti et d'universel que par le ressenti et l'assentiment, le particulier et l'universel étant les deux faces d'un même axe. La formule recoupe l'écart précédent : le singulier tient à l'expérience éprouvée, l'universel à l'adhésion que l'esprit donne. On la rapprochera de l'intuition intellectuelle de Descartes (*Règles pour la direction de l'esprit*, III) et de l'**assentiment** que Newman analyse dans la *Grammaire de l'assentiment* (1870). Sur l'assentiment (*taṣdīq*) dans la logique arabe, voir le chapitre « Concept et jugement » de la logique « La logique arabe classique (manṭiq) ».",
        },
        { b: "h", t: "Voir, et voir que" },
        {
          b: "p",
          t: "L'écart entre ce qui est senti et ce qui est affirmé est un saut de nature, non une simple transcription. Plusieurs auteurs le disent à leur manière.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sellars", t: "Dans « Empirisme et philosophie de l'esprit » (1956, recueilli dans *Science, perception et réalité*, 1963), il distingue la sensation visuelle, épisode qui n'est pas en soi une connaissance, mais qui est une condition nécessaire, et le fait de **voir que** quelque chose est tel ou tel, épisode cognitif qui enveloppe tout un cadre de concepts." },
            { titre: "Eco", t: "*Kant et l'ornithorynque* (1997) : un « voir » primaire, premier contact avec ce qui se présente, s'oppose à ce qu'on en dit et à la manière dont on le classe." },
            { titre: "Rorty", t: "*L'homme spéculaire* (1979) distingue le **contact causal** avec le monde, qui n'est pas intentionnel et ne dépend d'aucune description, de son **traitement** (décrire, expliquer, prédire), qui passe toujours par des descriptions." },
            { titre: "Kant", t: "Les pensées sans contenu sont vides, les intuitions sans concepts sont aveugles (*Critique de la raison pure*, A51/B75). Les données sensibles se distinguent des objets de connaissance, qui supposent la synthèse du divers." },
            { titre: "Panis", t: "Il ajoute une distinction entre les **stimuli**, qui sont physiques, et les **sensations**, qui sont éprouvées : de l'un à l'autre, le système nerveux travaille déjà." },
          ],
        },
        {
          b: "p",
          t: "C'est le principal point d'attaque contre ce que Sellars nomme le **mythe du donné**, que la section suivante examine.",
        },
        { b: "h", t: "Du perçu au jugé : trois opérations" },
        {
          b: "p",
          t: "Pour passer de la perception d'un arbre au jugement « voici un arbre », il faut au moins trois capacités.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Abduire** le général à partir du particulier : reconnaître dans ce qui est vu un cas du concept d'arbre (l'inférence abductive remonte d'un effet observé à une hypothèse qui l'explique : voir le chapitre « Induction, abduction, confirmation et probabilité » du domaine « Philosophie des sciences »).",
            "L'**exprimer** dans des termes de la langue commune, partagés avec les autres.",
            "**Analyser les conditions d'observation** pour corriger les erreurs des sens : « le soleil semble se déplacer, mais c'est la Terre qui tourne ».",
          ],
        },
        {
          b: "p",
          t: "Le jugement perceptif est donc un lien d'**inférence**, non de causalité pure. Peirce, dans la septième conférence de Harvard (1903), le décrit comme le résultat d'un processus presque inconscient et non contrôlable, cas limite de l'inférence abductive ; Hermann von Helmholtz parlait déjà d'**inférence inconsciente** dans son traité d'optique physiologique (1867). Tout cela rejoint Sellars : voir que est un épisode cognitif.",
        },
        { b: "h", t: "Même le cas favorable régresse" },
        {
          b: "p",
          t: "Reprends l'exemple le plus favorable à l'empirisme : la douleur qu'on se cause en se pinçant. Le jugement « la douleur existe » ne dépend pas seulement de la sensation du pincement, mais aussi de ce qu'on entend par « douleur » et par « exister », et ces mots appellent à leur tour d'autres propositions à expliciter : la régression est ouverte. Russell le reconnaît : le fait perçu est infaillible, mais le jugement qui le décrit exige une **analyse** du fait complexe (isoler « le soleil » et « briller » dans « le soleil brille »), et l'analyse peut se tromper. Les sensations jouent donc un rôle, mais très réduit au regard des prétentions de l'empirisme.",
        },
        { b: "h", t: "Une même sensation, des jugements opposés" },
        {
          b: "p",
          t: "Seconde contingence, qui touche le jugement lui-même : les connaissances, les préjugés, les théories implicites et les intérêts qui guident les inférences varient d'une personne à l'autre. D'une même sensation, des jugements différents, voire contradictoires, peuvent sortir.",
        },
        {
          b: "ex",
          titre: "Le lapin-canard et l'ornithorynque",
          t: "Le dessin ambigu « lapin-canard » (connu depuis la fin du XIXᵉ siècle, étudié par le psychologue Joseph Jastrow en 1899, repris par Wittgenstein dans les *Recherches philosophiques*, seconde partie, XI) se voit tantôt comme une tête de lapin, tantôt comme une tête de canard, selon ce qu'on attend. Les Européens, quand ils découvrirent l'ornithorynque à la fin du XVIIIᵉ siècle, le tinrent pour un castor ou pour un canard, selon leurs théories ; cet épisode est analysé au chapitre « Faillibilisme et histoire des réfutations ». Kuhn en tire une formule : deux hommes qui reçoivent les mêmes impressions rétiniennes peuvent voir des choses différentes, et deux hommes aux impressions différentes peuvent voir la même chose. Il cite aussi les astronomes qui, après Copernic, voient des changements dans un ciel qu'on croyait immuable.",
        },
        {
          b: "p",
          t: "Conséquence : même si les sensations formaient un sol stable et universel, elles pourraient justifier simultanément des jugements opposés. Elles ne suffisent donc pas à garantir l'acceptabilité universelle d'une proposition empirique.",
        },
        { b: "h", t: "L'objection de Putnam : des descriptions équivalentes" },
        {
          b: "p",
          t: "Putnam (*Le réalisme à visage humain*, 1990) objecte qu'on peut décrire une pièce par son mobilier (une chaise devant un bureau) ou par ses particules et ses champs, et que demander laquelle est la description indépendante de toute perspective n'a pas de sens, puisque toutes deux la décrivent *telle qu'elle est*. C'est la **relativité conceptuelle**, ou pluralisme conceptuel : des jugements issus des mêmes sensations peuvent être très différents sans se contredire.",
        },
        {
          b: "p",
          t: "Panis répond en deux temps. D'abord, la coexistence pacifique des descriptions n'est pas garantie : l'ornithorynque et le daltonien qui nie certaines nuances montrent qu'elles entrent parfois en conflit. Ensuite, les deux descriptions ne sont équivalentes que pour la question vague « comment est cette pièce ? » ; pour une question précise (« quel est le taux de radioactivité de la pièce ? », « combien vaut-elle pour un antiquaire ? »), l'une des descriptions est plus pertinente que l'autre. Une question précise réintroduit donc un **critère de préférence** entre descriptions, qui est le thème du chapitre « L'acceptabilité rationnelle : vraisemblance et critère de préférence ».",
        },
        { b: "h", t: "Les sensations ne peuvent pas définir la vérité" },
        {
          b: "p",
          t: "Soit la définition D : « est vrai ce qui se rattache aux sensations ou ne les contredit pas » (une version de la vérité-correspondance comprise comme adéquation aux sensations). Elle se réfute par ses conséquences.",
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "Avec $p$ : « la définition D est correcte » ; $q$ : « deux jugements contradictoires issus de la même sensation peuvent être vrais à la fois ». Si D était correcte, $q$ serait vraie ; or $q$ est fausse, puisque deux contradictoires ne sont pas vraies ensemble (principe de non-contradiction, présupposé du concept même de validité). Donc D est incorrecte.",
        },
        {
          b: "piege",
          titre: "Contradictoire ou simplement différent ?",
          t: "L'argument ne vaut que pour des jugements **exclusifs** l'un de l'autre. « C'est une tête de lapin » et « c'est une tête de canard » ne se contredisent pas : le dessin supporte les deux lectures. En revanche « c'est un castor » et « ce n'est pas un castor » s'excluent, et une même sensation de l'animal a pu appuyer chacun. C'est dans ce second cas que D fait problème. La conception se supprime elle-même : en rendant valides des contradictoires, elle viole le principe dont dépend la validité qu'elle prétend définir.",
        },
        {
          b: "retenir",
          t: [
            "Entre la sensation et le jugement perceptif, trois différences : général contre singulier, public contre privé, révisable contre subi.",
            "Sellars distingue voir et voir que ; Rorty, le contact causal et le traitement par des descriptions ; Peirce et Helmholtz font du jugement perceptif une inférence presque inconsciente.",
            "Même l'exemple le plus favorable (la douleur) laisse place à la régression, parce que le jugement qui la décrit suppose des définitions et une analyse.",
            "Une même sensation peut supporter des jugements différents (lapin-canard, ornithorynque, Kuhn) ; Putnam y voit une relativité conceptuelle, à laquelle Panis oppose le critère de préférence.",
            "Définir la vérité par l'adéquation aux sensations est intenable : elle validerait des jugements contradictoires.",
          ],
        },
      ],
    },
    {
      id: "donne",
      titre: "Le mythe du donné",
      blocs: [
        {
          b: "p",
          t: "Les sections précédentes montrent que les sensations ne fondent pas absolument la connaissance : elles ne reflètent pas forcément les choses, elles varient, et le jugement qui les exprime ajoute beaucoup à ce qu'elles contiennent. Reste à dire ce qu'elles sont pour la connaissance. Sans elles, aucun jugement sur le monde ; avec elles seules, aucune justification. Comment tenir les deux bouts ?",
        },
        {
          b: "def",
          titre: "mythe du donné",
          t: "Le **mythe du donné** est le nom que Wilfrid Sellars (« Empirisme et philosophie de l'esprit », 1956) donne à la croyance qu'il existe, dans l'expérience, des éléments **immédiatement présents à l'esprit**, qui ne dépendent d'aucun concept ni d'aucun apprentissage, et qui **justifient** pourtant nos croyances sur le monde. Les sensations, les *sense-data* de Russell, en seraient l'exemple.",
        },
        {
          b: "p",
          t: "L'argument de Sellars est un dilemme. Justifier une croyance, c'est donner une **raison** de la tenir, et une raison est quelque chose qu'on peut énoncer et sur quoi l'on peut raisonner. Ou bien le donné a un contenu propositionnel (conceptuel) : alors il peut justifier, mais il a lui-même besoin d'être justifié, et il n'est pas un fondement. Ou bien il n'en a pas : alors il ne peut pas être une raison, puisqu'il n'est que le point d'arrivée d'une chaîne causale.",
        },
        {
          b: "argument",
          premisses: ["p → ¬q", "¬p → ¬q"],
          conclusion: "¬q",
          legende: "Avec $p$ : « le donné a un contenu propositionnel » ; $q$ : « le donné fonde (justifie sans être justifié) nos croyances empiriques ». La conclusion suit par disjonction de cas, puisque $p$ ou non-$p$.",
        },
        { b: "h", t: "Causer n'est pas justifier" },
        {
          b: "p",
          t: "Les sensations **causent** nos jugements perceptifs et les **motivent** ; elles ne les **justifient** pas. C'est la position de Popper dans la *Logique de la découverte scientifique* (1934, § 29) : les énoncés de base, ceux qui rapportent une observation, sont acceptés par une **décision**, liée causalement aux expériences perceptives, mais non justifiés par elles : une expérience peut motiver une décision, mais elle ne peut pas plus justifier un énoncé que des coups de poing sur la table. Sellars en dit autant à sa manière : le voir est condition nécessaire du voir que, non son fondement.",
        },
        {
          b: "p",
          t: "Une proposition ne se justifie donc que par d'autres propositions. C'est le principe par lequel Popper échappe au trilemme de Fries (dogmatisme, régression à l'infini, psychologisme ; voir le chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve ») ; Donald Davidson le formule dans « Une théorie cohérentiste de la vérité et de la connaissance » (1983) : seule une croyance peut être une raison d'une autre croyance, et l'expérience, en tant que cause, n'est pas une raison.",
        },
        {
          b: "rem",
          titre: "L'objection de McDowell",
          t: "Si les sensations ne sont que des causes, le cohérentisme semble tourner à vide : un système de croyances qui n'aurait de comptes à rendre qu'à lui-même ne dirait plus rien du monde. John McDowell (*L'esprit et le monde*, 1994) en tire la conclusion inverse : il faut que l'expérience soit **déjà conceptuelle**, pour que le monde puisse peser sur ce que nous pensons. La discussion est vive ; la section suivante donne une réponse modeste.",
        },
        { b: "h", t: "Une contrainte, non un fondement" },
        {
          b: "p",
          t: "Un rôle limité mais réel subsiste. Observée passivement et surtout par expérimentation répétée, la **régularité** de ses propres sensations permet à l'individu de distinguer ses moments « normaux » de ses moments « déficients ». S'il éprouve d'ordinaire l'immobilité de la Terre, et qu'une théorie prédit qu'un mouvement de la Terre serait perceptible, il est en droit de douter de la théorie. C'est une fondation **modeste** : la sensation ne démontre pas, mais elle borne le jeu de ce qu'on peut accepter.",
        },
        {
          b: "p",
          t: "Hilary Putnam (*Raison, vérité et histoire*, 1981) dit la même chose en termes d'**internalisme** : cette position ne nie pas que le savoir reçoive des *inputs* de l'expérience, et elle voit dans la réalité un pouvoir contraignant, auquel nos croyances doivent s'accorder ; le savoir n'est pas une histoire bâtie sur la seule cohérence interne.",
        },
        {
          b: "p",
          t: "Cette réponse tient la barre entre deux écueils : faire de la sensation un fondement qui justifie sans être justifié (le mythe du donné), et la réduire à rien (cohérentisme pur). Elle se rapproche de Popper : l'expérience pèse sur nos décisions d'acceptation, sans les prouver.",
        },
        { b: "h", t: "Corriger les sensations par une théorie du « normal » ?" },
        {
          b: "p",
          t: "Un défenseur de l'empirisme répondra qu'il suffit de **corriger** les sensations déviantes. Pour qu'une sensation réfute définitivement une théorie, il faudrait que tous les êtres rationnels éprouvent la même sensation, ce qui n'est pas garanti. On peut y remédier par une théorie normative, médicale, des sensations : le sujet qui sent bouger la Terre souffre de vertiges ; celui qui ne les sent pas est « normal ». Mais cette théorie du normal devrait, elle aussi, être fondée de façon irréfutable, sans quoi on a seulement reporté le problème de la **fondation absolue** : retour de la régression. Les deux premières réfutations de ce fondement négatif (le non-falsifié n'est pas le vrai ; une sensation n'est ni vraie ni fausse) sont exposées au chapitre « Faillibilisme et histoire des réfutations ».",
        },
        { b: "h", t: "Des sens faits pour agir" },
        {
          b: "p",
          t: "Une autre ligne de pensée détrône la sensation comme source de savoir pour en faire un guide de conduite. John Dewey (*Reconstruction en philosophie*, 1920) soutient qu'un stimulus oculaire ou auditif n'est pas une information neutre sur un événement extérieur, mais un **indice pour la conduite**, une invitation à agir. Paul Mouy (*Logique*, 1944) ajoute que nos sens, façonnés par l'évolution, sont plus faits pour l'action que pour la connaissance : l'observateur ordinaire a des sens d'animal terrestre, ajustés à ce qu'il lui faut pour vivre. Une telle origine ne dit pas que les sens trompent : elle dit que leur but n'est pas de livrer une image fidèle de tout le réel. Pour le prolongement évolutionniste (le kantisme naturalisé de Lorenz), voir le chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie ».",
        },
        { b: "h", t: "Du rapport à deux termes au rapport à trois termes" },
        {
          b: "p",
          t: "La conclusion de Panis est que ce qui joue le rôle primordial dans la fondation de propositions, même empiriques, ce sont **d'autres propositions** : la vérité empirique n'est pas l'adéquation à des sensations, mais l'adéquation à d'autres propositions. Il remplace la relation **dyadique** (la théorie, les sensations) par une relation **triadique**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La théorie à évaluer", t: "L'énoncé ou le système qu'on veut tester." },
            { titre: "La théorie de l'observation", t: "Les hypothèses sur l'observateur, le milieu et l'instrument, qui permettent de lire l'observation (voir le chapitre « Faillibilisme et histoire des réfutations »)." },
            { titre: "Les sensations, comme cadre limite", t: "Elles bornent ce qui est acceptable, sans le fonder : on ne peut pas tenir pour acceptable ce qui contredit en permanence l'expérience régulière d'un sujet normal." },
          ],
        },
        {
          b: "p",
          t: "Il rapproche cette thèse de Habermas, pour qui la vérité d'un énoncé ne se justifie qu'en référence à des énoncés déjà tenus pour vrais. Elle rejoint le **holisme** de Duhem et de Quine, selon lequel ce sont des ensembles de propositions que l'expérience met à l'épreuve, et la cohérence, sans nier que les sensations bornent le jeu (pour le holisme, voir le chapitre « Réfutabilité, démarcation et critique de la falsification »). Pour la question générale de savoir si la justification repose sur des fondements ou sur la cohérence, voir « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve ».",
        },
        {
          b: "retenir",
          t: [
            "Mythe du donné (Sellars) : croire que des éléments d'expérience, sans concepts, justifient nos croyances. Dilemme : propositionnel, il a besoin d'être justifié ; non propositionnel, il n'est qu'une cause.",
            "Causer, ou motiver, n'est pas justifier : Popper (énoncés de base acceptés par décision), Davidson (seule une croyance est une raison). McDowell répond que l'expérience doit être déjà conceptuelle.",
            "Les sensations restent une contrainte modeste : un sujet normal est en droit de douter d'une théorie qui contredit ses sensations régulières (Putnam).",
            "Corriger les sensations par une théorie du normal déplace le problème de la fondation sans le résoudre.",
            "Dewey et Mouy : les sens servent d'abord à agir. Panis : une relation triadique (théorie, théorie de l'observation, sensations) remplace la relation théorie-sensations.",
          ],
        },
      ],
    },
    {
      id: "principes",
      titre: "Les principes premiers de la raison",
      blocs: [
        {
          b: "p",
          t: "Si les sensations ne fondent pas la connaissance, une autre source reste en lice : la **raison**. Le rationaliste soutient qu'elle possède ses propres principes, qu'elle ne tient pas de l'expérience et sans lesquels aucune expérience ne pourrait être pensée. Ce sont les **principes premiers** : l'identité, la non-contradiction, le tiers exclu, et chez Leibniz la raison suffisante. Le débat commence très tôt. Dans la lecture de Maurice Sachot, que ce chapitre expose sans la faire sienne, Parménide d'Élée (début du Vᵉ siècle avant J.-C.) en serait le découvreur ; le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » du domaine « Philosophie des sciences » présente l'ensemble de cette lecture et la lecture dominante, qui voit dans le Poème une thèse sur l'être. Ici l'on s'attache aux principes eux-mêmes.",
        },
        { b: "h", t: "Vérité-règle et vérité-contenu" },
        {
          b: "p",
          t: "Pour Sachot, ce que Parménide nomme la **vérité** (*alètheia*) n'est pas un contenu de proposition : ce sont les **règles** que doit respecter toute pensée qui veut être vraie. Le contenu de nos propositions sur le monde relève de l'**opinion** (*doxa*), révisable. Parménide emploie les adjectifs *alèthès* et *etètumos* (« véridique », « véritable ») pour qualifier ce qui respecte ces règles. On a ainsi deux notions : une **vérité-règle**, condition formelle de toute énonciation vraie, et une **vérité-contenu**, ce que dit chaque proposition.",
        },
        {
          b: "p",
          t: "La distinction rappelle celle que la logique fait entre **validité** et **vérité** : un argument est valide quand sa forme respecte les règles, indépendamment de la vérité de ses prémisses (voir le chapitre « Raisonner, argumenter, valider » de la logique « Logique propositionnelle »). La vérité-règle de Sachot est plus proche de la validité que de la vérité au sens de la correspondance (sur celle-ci, voir « Savoir, croyance, vérité : définir la connaissance », et la logique « Vérifacteurs : ce qui rend vrai »). Le rapprochement n'est pas une identité : une règle de pensée n'est pas seulement une règle de déduction.",
        },
        { b: "h", t: "Le principe d'existence et son corollaire" },
        {
          b: "def",
          titre: "principe d'existence",
          t: [
            "Le **principe d'existence** (Sachot) pose que l'existence, en tant que telle, c'est-à-dire non dite d'une chose particulière, ne peut pas être niée : c'est la donnée de fait en deçà de laquelle on ne peut remonter, et sans laquelle rien ne peut être affirmé.",
            "Son corollaire, le **principe d'inexistence**, pose que l'inexistence, elle aussi non dite d'une chose particulière, ne peut pas être affirmée comme un fait : on peut la **concevoir** (c'est alors un pur concept, un acte de la subjectivité), mais on ne la **constate** pas.",
          ],
        },
        {
          b: "piege",
          titre: "Prendre une idée pour une réalité",
          t: "L'inexistence conçue est un piège pour la pensée : si elle ne soumet pas l'idée au principe d'existence, elle peut croire qu'il suffit d'avoir l'idée d'une chose pour que la chose existe réellement. Avoir l'idée d'une licorne n'en fait pas un animal. Le principe d'existence demande de **vérifier** que le concept correspond au réel.",
        },
        {
          b: "p",
          t: "Sachot s'appuie sur la voie de la recherche que la déesse décrit au début du Poème (fragments B 2 et B 3 de Diels-Kranz) : « est » est et « n'est pas » ne saurait être ; l'autre voie est inexplorable. Le fragment B 3 est célèbre. Beaucoup le lisent « c'est la même chose que penser et être », ou « ce qui peut être pensé et ce qui peut être sont une même chose ». Sachot y lit un avertissement.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'infinitif *einai* (« être ») renvoie au concept, qui peut se rapporter au réel comme à l'imaginaire.",
            "Le *esti* (« est »), à l'indicatif, est un constat de réalité.",
            "Parménide dit donc : c'est la même chose de penser **« est »** et d'être. Penser « est », affirmer l'existence, suppose de vérifier que le concept correspond au réel.",
            "Donc la pensée doit se soumettre au principe d'existence pour ne pas croire qu'avoir l'idée d'une chose suffit à la faire exister.",
          ],
        },
        {
          b: "rem",
          titre: "Une lecture contestée",
          t: "Cette lecture est personnelle à Sachot ; la traduction usuelle du fragment reste débattue, et les spécialistes de Parménide divergent sur ce que le Poème dit exactement de la pensée et de l'être. Il faut donc l'exposer comme un débat, non comme un résultat. L'intérêt philosophique de la thèse ne dépend pas de son exactitude exégétique : le principe qu'elle formule (une idée n'est pas une existence) est tenu pour sain par beaucoup, et discuté par d'autres, comme on va le voir.",
        },
        {
          b: "rem",
          titre: "Ce que cela change pour la théologie rationnelle",
          t: "Le principe d'existence est au cœur de la critique de l'**argument ontologique** : Anselme (*Proslogion*, vers 1078) conclut de l'idée d'un être tel que rien de plus grand ne se conçoit à son existence ; Gaunilon lui oppose qu'on pourrait conclure de même à l'existence d'une île parfaite ; Kant (*Critique de la raison pure*, A592-603/B620-631) soutient que l'existence n'est pas un prédicat réel : cent thalers réels ne contiennent pas un thaler de plus que cent thalers possibles. Les défenseurs de l'argument (Descartes, Leibniz sous conditions) répondent qu'un être **nécessaire** est le seul cas où l'essence enveloppe l'existence, et qu'il faut seulement démontrer que l'idée en est possible. La tradition islamique connaît une preuve voisine par sa structure, celle qu'Avicenne appelle la preuve des véridiques (*burhān al-ṣiddīqīn*) : elle part de l'existence même et non d'un concept de Dieu, et la comparaison avec l'argument ontologique est discutée. Le principe d'existence n'écarte pas ces preuves ; il exige qu'elles ne se contentent pas de l'idée. Voir le chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire » du domaine « Métaphysique ».",
        },
        { b: "h", t: "Axiome, évidence et pierre de touche" },
        {
          b: "def",
          titre: "axiome",
          t: [
            "Au sens strict et traditionnel, un **axiome** est une proposition **évidente mais indémontrable**, le tout premier fait que la pensée doit constater avant tout autre, et le critère premier de tout jugement ou énoncé, sous peine d'être incertain, invalide ou erroné. Aristote distingue les axiomes (ce qu'il faut avoir compris pour apprendre quoi que ce soit) des autres principes d'une science (*Seconds Analytiques*, I, 2).",
            "En logique moderne, un axiome d'un système formel est une proposition **stipulée** comme point de départ : il n'a pas à être évident. Voir le chapitre « Théories et modèles » de la logique « Logique des prédicats ».",
          ],
        },
        {
          b: "p",
          t: "L'écart entre les deux sens a une histoire. Euclide distingue dans les *Éléments* des « notions communes » (le tout est plus grand que la partie) et des postulats, parmi lesquels celui des parallèles ; ce dernier a perdu son évidence quand on a construit des géométries où il est faux (voir, au chapitre « Faillibilisme et histoire des réfutations », le passage « La géométrie, lieu de la certitude »).",
        },
        {
          b: "def",
          titre: "pierre de touche",
          t: "La **pierre de touche** est le critère premier auquel toute pensée doit être soumise : pierre de touche **absolue** (elle ne dépend de rien) et **permanente** (elle vaut en tout temps). Pour Sachot, le « est » est à la fois point de départ et point de retour de toute recherche : il lit dans le fragment B 5 la phrase « *est* m'est le point commun d'où je pars ; à ce point je reviendrai ».",
        },
        {
          b: "rem",
          titre: "Une traduction propre à Sachot",
          t: "La plupart des traducteurs lisent le fragment B 5 autrement : « peu m'importe par où je commence, car j'y reviendrai ». La lecture de Sachot, qui fait du mot « est » l'objet de la phrase, est personnelle ; elle sert son interprétation et ne peut pas être présentée comme la traduction établie.",
        },
        { b: "h", t: "Identité, non-contradiction, tiers exclu" },
        {
          b: "cartes",
          items: [
            { titre: "Principe d'identité", t: "« Ce qui est est ; ce qui n'est pas n'est pas. » Chaque chose est ce qu'elle est : $p → p$ en logique propositionnelle. Il ne faut pas le confondre avec le signe d'égalité de la logique des prédicats (voir le chapitre « L'identité et le dénombrement »), ni avec l'identité numérique d'une chose au fil du temps." },
            { titre: "Principe de non-contradiction", t: "La même chose ne peut pas à la fois être et ne pas être : forme négative de l'identité. En logique : $¬(p ∧ ¬p)$. Aristote en fait « le plus ferme de tous les principes » (*Métaphysique*, Γ 3, 1005b)." },
            { titre: "Principe du tiers exclu", t: "De deux propositions contradictoires, l'une est vraie, l'autre fausse ; elles ne peuvent être ni vraies ni fausses ensemble. En logique : $p ∨ ¬p$. Aristote : il n'y a pas d'intermédiaire entre les contradictoires (*Métaphysique*, Γ 7, 1011b)." },
          ],
        },
        {
          b: "p",
          t: "Pour Sachot, l'identité et la non-contradiction **découlent** des principes d'existence et d'inexistence, et le tiers exclu est « implicitement compris » dans les deux premiers : d'où une hiérarchie *existence → identité et non-contradiction → tiers exclu*. La thèse appelle une réserve logique.",
        },
        {
          b: "p",
          t: "Le tiers exclu **n'est pas dérivable** de l'identité et de la non-contradiction seules. La logique intuitionniste (Brouwer, Heyting) en fournit le contre-exemple : elle garde le principe de non-contradiction et ne prouve pas le tiers exclu. Elle prouve seulement sa double négation.",
        },
        {
          b: "formule",
          f: "¬¬(p ∨ ¬p)",
          legende: "Prouvable en logique intuitionniste : on ne peut pas nier le tiers exclu sans contradiction. Mais $p ∨ ¬p$ lui-même n'y est pas prouvable. Voir le chapitre « Prouver, c'est construire » de la logique « Logique intuitionniste ».",
        },
        {
          b: "p",
          t: "La hiérarchie peut malgré tout se défendre autrement, comme une thèse sur le **sens** des mots « vrai » et « faux » (Aristote : dire de ce qui est qu'il n'est pas, ou de ce qui n'est pas qu'il est, c'est dire faux) ; elle n'est alors pas une dérivation logique. De son côté, la logique contemporaine a mis ces principes à l'épreuve : l'intuitionnisme refuse le tiers exclu pour les infinis, et le dialéthéisme de Priest admet des contradictions vraies (voir le chapitre « Le dialethéisme » de la logique « Logiques paraconsistantes »). Cela ne tranche pas la question de leur statut : on peut y voir des règles de pensée, des vérités très générales sur le monde, ou des choix de langage.",
        },
        { b: "h", t: "D'autres lectures des principes premiers" },
        {
          b: "cartes",
          items: [
            { titre: "Aristote", t: "On ne démontre pas le principe de non-contradiction, parce qu'il est la condition de toute démonstration ; on peut seulement réfuter celui qui le nie en l'obligeant à dire quelque chose de déterminé, ce qui l'engage à s'y conformer (*Métaphysique*, Γ 4). La question de son autofondation est reprise au chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve »." },
            { titre: "Leibniz", t: "Nos raisonnements reposent sur deux grands principes : celui de contradiction (pour les vérités de raison) et celui de raison suffisante (pour les vérités de fait) ; *Monadologie*, § 31-32. Les vérités premières, identiques, se passent de preuve." },
            { titre: "Kant", t: "Le principe de contradiction est le principe suprême de tous les jugements **analytiques** (*Critique de la raison pure*, A151/B191) : il suffit à les établir, mais il ne suffit pas pour les jugements synthétiques. Sur cette distinction, voir plus bas la section sur l'analytique et le synthétique." },
            { titre: "Avicenne", t: "Dans la *Métaphysique* du *Shifāʾ* (I, 8), il propose une riposte célèbre à celui qui nie le principe : qu'on le batte ou qu'on le brûle jusqu'à ce qu'il reconnaisse qu'être brûlé et ne pas être brûlé ne sont pas la même chose. La plaisanterie a une portée logique : sa douleur montre qu'il distingue." },
            { titre: "La logique arabe", t: "Les **awwaliyyāt** sont les évidences premières, qui s'imposent dès qu'on comprend leurs termes (voir le chapitre « Les cinq arts » de la logique « La logique arabe classique (manṭiq) » pour les six familles de prémisses certaines). Chez Rāzī, la connaissance **nécessaire** (*ḍarūrī*) joue un rôle voisin : voir le chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme »." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Dans la lecture de Sachot, la vérité (*alètheia*) de Parménide est un ensemble de règles de la pensée vraie (vérité-règle), distinct du contenu des propositions, qui relève de la doxa (vérité-contenu).",
            "Principe d'existence : l'existence en tant que telle ne se nie pas ; corollaire : l'inexistence se conçoit, ne se constate pas. Avoir une idée n'est pas avoir un existant.",
            "Un axiome est, au sens traditionnel, évident et indémontrable ; au sens moderne, stipulé. La lecture de B 3 et de B 5 par Sachot est personnelle et contestée.",
            "Identité, non-contradiction, tiers exclu : le tiers exclu n'est pas dérivable des deux autres (contre-exemple intuitionniste), et l'on discute du statut de tous trois.",
          ],
        },
      ],
    },
    {
      id: "apriori",
      titre: "A priori et a posteriori",
      blocs: [
        {
          b: "p",
          t: "Les définitions de base sont posées au chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie » : une connaissance est **a priori** si elle est indépendante de toute expérience, **a posteriori** si elle en est tirée, et l'a priori n'est pas un « avant » dans le temps. On ne les redit pas. Cette section examine ce que le mot recouvre exactement, de quoi il faut le distinguer, et quelle question il pose en droit.",
        },
        { b: "h", t: "Trois couples à ne pas confondre" },
        {
          b: "p",
          t: "Trois couples de notions se croisent, et la tradition les a longtemps tenus pour un seul. Chacun répond à une question différente.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Épistémique : a priori / a posteriori", t: "**Comment le sait-on ?** La connaissance se justifie-t-elle par la raison seule ou par l'expérience ?" },
            { titre: "Sémantique : analytique / synthétique", t: "**Qu'est-ce qui rend l'énoncé vrai ?** Le sens de ses mots, ou la manière dont le monde est ?" },
            { titre: "Métaphysique : nécessaire / contingent", t: "**La chose pourrait-elle être autrement ?** Elle l'est de toute nécessité, ou elle aurait pu ne pas être." },
          ],
        },
        {
          b: "p",
          t: "Hume (*Enquête sur l'entendement humain*, IV, 1748) range ensemble, d'un côté, les « relations d'idées », que l'on connaît par la seule pensée, qui sont nécessaires et dont la négation est contradictoire, de l'autre les « choses de fait », connues par l'expérience, contingentes. Kant prend un chemin voisin : la nécessité et l'universalité strictes sont pour lui les marques sûres de l'a priori (*Critique de la raison pure*, introduction, II). Les trois couples coïncident alors, sauf dans la case « synthétique a priori » que Kant ajoute.",
        },
        {
          b: "p",
          t: "Saul Kripke (*La logique des noms propres*, conférences de Princeton de 1970, publiées en 1972 puis en livre en 1980) a montré qu'on peut dissocier les trois : il existe, selon lui, des vérités nécessaires connues seulement a posteriori, et des vérités contingentes connaissables a priori. Les exemples et la discussion sont présentés au chapitre « Nécessaire, possible, contingent » de la logique « Logique modale ». Ce qu'il faut retenir ici : *a priori* qualifie une manière de connaître, non un statut modal.",
        },
        { b: "h", t: "Que veut dire « indépendant de l'expérience » ?" },
        {
          b: "def",
          titre: "a priori pur",
          t: "Pour Kant, une connaissance a priori est **pure** quand rien d'empirique ne s'y mêle. « Tout changement a une cause » est a priori, puisqu'il est nécessaire et universel, mais il n'est pas pur : le concept de changement est tiré de l'expérience (*Critique de la raison pure*, introduction, II). « Sept et cinq font douze » l'est, selon lui : aucun concept empirique n'y entre.",
        },
        {
          b: "p",
          t: "Il faut distinguer deux rôles de l'expérience. Elle peut **fournir** les concepts qu'on emploie : pour comprendre « célibataire », il faut avoir appris la langue et vu des gens. Elle peut aussi **justifier** une croyance : « il pleut » se justifie en regardant par la fenêtre. Une connaissance est a priori si l'expérience ne joue que le premier rôle : on a eu besoin d'elle pour avoir les concepts, mais non pour savoir que l'énoncé est vrai. L'a priori est donc une affaire de **justification**, non d'acquisition. C'est le sens du mot de Kant : toute connaissance commence avec l'expérience, sans en dériver tout entière.",
        },
        {
          b: "piege",
          titre: "A priori n'est ni certain ni inné",
          t: "On confond souvent l'a priori avec l'infaillible, ou avec l'inné. Philip Kitcher (« A Priori Knowledge », 1980) soutient que l'a priori n'est pas infaillible : une croyance justifiée sans l'expérience peut être renversée par l'expérience ultérieure. La géométrie d'Euclide fut longtemps tenue pour connue a priori, puis la physique a conduit à d'autres géométries (voir « Faillibilisme et histoire des réfutations »). Quant à l'inné, il concerne l'origine d'une idée dans l'esprit ; l'a priori, la manière de la justifier. Une idée peut être innée sans être justifiée a priori, et une vérité connue a priori peut être apprise par l'enseignement. Pour l'innéité, voir la dernière section du chapitre.",
        },
        { b: "h", t: "Question de fait, question de droit" },
        {
          b: "def",
          titre: "de facto et de jure",
          t: "Une question **de fait** (*quaestio facti*, *quid facti*) demande ce qui est ; une question **de droit** (*quaestio juris*, *quid juris*) demande ce qui est légitime. La distinction vient du vocabulaire des juristes. Kant s'en sert dans la déduction transcendantale (*Critique de la raison pure*, A84/B116) : les juristes appellent déduction la preuve qui établit le droit à une possession, et la question est de savoir de quel droit les concepts a priori (comme celui de cause) s'appliquent aux objets de l'expérience.",
        },
        {
          b: "p",
          t: "Appliquée à la connaissance, la distinction sépare l'**origine** d'une idée de sa **validité**. Que l'idée de cause vienne de l'habitude (Hume), de la nature de l'esprit (Kant) ou de l'évolution est une question de fait ; savoir si on a le droit de l'appliquer au monde est une question de droit, et l'une ne tranche pas l'autre. Conclure de l'origine d'une idée à sa valeur est la **faute génétique**. Pour la façon dont la justification se distingue de la genèse, voir le chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve ».",
        },
        {
          b: "rem",
          titre: "Hume et le passage de l'être au devoir",
          t: "La même césure sert à Hume (*Traité de la nature humaine*, III, i, 1) : on ne passe pas d'énoncés sur ce qui est à des énoncés sur ce qui doit être sans une prémisse qui contienne déjà du devoir (la « guillotine de Hume »). La discussion relève de la morale (voir « Métaéthique, valeurs et faits ») et de la logique (voir la logique « Logique déontique »).",
        },
        {
          b: "rem",
          titre: "A priori et savoir rationnel dans le kalām",
          t: "Les théologiens distinguent les connaissances que la raison établit (*ʿaqliyyāt*) de celles qu'on ne connaît que par la transmission (*samʿiyyāt*), ce qui évoque l'opposition de l'a priori et de l'a posteriori sans la recouvrir. La connaissance **nécessaire** (*ḍarūrī*) comprend aussi des savoirs sensibles, que Kant rangerait dans l'a posteriori ; et les preuves rationnelles du kalām partent souvent de prémisses observées (le changement dans le monde), ce qui n'est pas de l'a priori au sens de Kant. Pour la hiérarchie des savoirs chez Rāzī, voir le chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ».",
        },
        {
          b: "retenir",
          t: [
            "Trois couples distincts : a priori/a posteriori (comment on sait), analytique/synthétique (ce qui rend l'énoncé vrai), nécessaire/contingent (la chose pourrait-elle être autrement). Kripke les dissocie.",
            "L'a priori porte sur la justification, non sur l'acquisition : l'expérience peut fournir les concepts sans justifier le jugement. Un a priori n'est ni inné ni infaillible (Kitcher).",
            "Question de fait (ce qui est) et question de droit (ce qui est légitime) : l'origine d'une idée ne tranche pas sa validité. Hume : on ne tire pas un devoir d'un fait.",
          ],
        },
      ],
    },
    {
      id: "analytique",
      titre: "Analytique et synthétique",
      blocs: [
        {
          b: "p",
          t: "Kant a posé la distinction : un jugement est analytique quand le prédicat est contenu dans le concept du sujet, synthétique quand il l'étend (voir le chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie » pour la présentation et pour la case du synthétique a priori). Mais la distinction a connu bien d'autres usages, et elle est aujourd'hui l'un des concepts les plus discutés de la philosophie analytique. Cette section en compare les critères, expose la critique de Quine et la manière dont elle déplace la question de l'a priori, puis examine deux jugements mathématiques : « 2 + 2 = 4 » et le principe de récurrence.",
        },
        { b: "h", t: "Trois critères de l'analyticité" },
        {
          b: "def",
          titre: "énoncé analytique et énoncé synthétique",
          t: "Un énoncé est **analytique** quand il est vrai en vertu de sa seule **signification** (« tout célibataire est non marié ») ; il est **synthétique** quand il est vrai en vertu de **l'expérience** (« il pleut »). La distinction a pris sa place dans la philosophie analytique comme l'incarnation de la distinction fregéenne entre le **logique** (ce qui tient à la signification et aux lois de la pensée) et le **psychologique** (ce qui tient aux états d'esprit de chacun). Sa critique, comme l'écrit Pascal Engel, remet en cause l'idéal classique de la philosophie analytique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Kant : la contenance", t: "Le prédicat est pensé dans le concept du sujet ; on le trouve en analysant ce concept, et le principe de contradiction suffit à établir le jugement. Critère de forme : sujet-prédicat. Il ne dit rien des jugements relationnels (« si Pierre est plus grand que Paul, Paul est plus petit que Pierre »)." },
            { titre: "Frege : la preuve logique", t: "*Les fondements de l'arithmétique* (1884, § 3) : un énoncé est analytique si sa preuve ne fait appel qu'à des lois logiques générales et à des définitions. Le critère est plus large que celui de Kant, et fait de l'arithmétique un savoir analytique (logicisme), alors que Kant la tenait pour synthétique." },
            { titre: "Carnap et le positivisme logique : la convention", t: "Un énoncé est analytique s'il est vrai en vertu des règles du langage ou des conventions de signification. Le critère vise à écarter les « synthétiques a priori » : les vérités de la logique et des mathématiques seraient analytiques, sans contenu sur le monde." },
          ],
        },
        { b: "h", t: "La critique de Quine" },
        {
          b: "p",
          t: "Willard Van Orman Quine, dans « Deux dogmes de l'empirisme » (1951, recueilli dans *From a Logical Point of View*, 1953), attaque deux idées que l'empirisme logique tenait pour acquises : une coupure nette entre énoncés analytiques et synthétiques (premier dogme) et l'idée que chaque énoncé a, pris isolément, son contenu empirique (second dogme, le **réductionnisme**). L'influence de cette critique a été déterminante, notamment dans la philosophie de l'esprit américaine.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'analyticité se définit par la **synonymie** (« célibataire » et « homme non marié » sont synonymes) ; la synonymie, à son tour, se définit par l'interchangeabilité sans changement de valeur de vérité, qui exige déjà la notion d'analyticité (ou de nécessité). **Le cercle** : les notions de la famille (analyticité, synonymie, nécessité, définition) s'expliquent l'une par l'autre, et aucune n'est indépendante.",
            "Donc aucun énoncé n'est vrai par la seule signification : tout énoncé est révisable à la lumière de l'expérience, parce que c'est la science **tout entière** qui affronte l'expérience en bloc (holisme).",
            "Donc il n'y a pas de frontière nette entre le conceptuel et l'empirique, entre philosophie et science.",
            "Donc la théorie de la connaissance devient un chapitre de la psychologie empirique (naturalisation) ; le scepticisme ne se résout plus par des raisons purement logiques ou conceptuelles.",
          ],
        },
        {
          b: "p",
          t: "L'épistémologie naturalisée de Quine et les objections qu'on lui adresse sont étudiées au chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie » ; le holisme de Duhem et de Quine, au chapitre « Réfutabilité, démarcation et critique de la falsification » du domaine « Philosophie des sciences ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Objection : indéfinissable n'est pas inexistant", t: "L'argument de Quine montre que la distinction ne se laisse pas **définir sans cercle** ; il ne montre pas qu'il n'y a **pas de distinction**. Grice et Strawson (« In Defense of a Dogma », 1956) notent que les locuteurs savent très bien séparer « tout célibataire est non marié » de « tout célibataire est heureux » : si une notion s'emploie avec constance et accord, l'impossibilité de la définir par d'autres ne prouve pas qu'elle est vide." },
            { titre: "Deux sens de l'analytique", t: "Paul Boghossian (« Analyticity Reconsidered », 1996) distingue l'analyticité **métaphysique** (l'énoncé est vrai par la seule signification, sans que le monde y contribue : notion que la critique de Quine rend suspecte) et l'analyticité **épistémique** (comprendre l'énoncé suffit à être justifié de le croire : notion qui résiste mieux)." },
            { titre: "Objection normative", t: "Si la théorie de la connaissance se réduit à la psychologie, elle ne dit plus ce qu'il faut croire, seulement ce qu'on croit. C'est l'objection de Kim et de Goldman à la naturalisation (voir le chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie »)." },
          ],
        },
        {
          b: "rem",
          titre: "Ce qu'en tire la théologie rationnelle",
          t: "Si le conceptuel et l'empirique se mêlent, les preuves a priori de l'existence de Dieu perdent leur statut particulier : elles ne sont plus à l'abri de l'expérience, et se jugent comme des théories, par leur cohérence, leur simplicité, leur capacité à rendre compte de ce que l'on sait. C'est une perte d'immunité, non un verdict. Les partisans de ces preuves peuvent répondre qu'elles supposent seulement des prémisses d'une généralité extrême (que le changement demande une cause, par exemple) que l'expérience n'a jamais contredites ; ses adversaires, que cette généralité même est suspecte. La question est reprise avec les preuves elles-mêmes au chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire ».",
        },
        { b: "h", t: "2 + 2 = 4 : vrai dans un système, appliqué à la réalité" },
        {
          b: "p",
          t: "L'énoncé « 2 + 2 = 4 » passe pour le modèle de la vérité certaine. Appliqué au concret, il l'est moins. Voici ce que cela montre : la formule est une **abstraction** issue des axiomes de l'arithmétique, et il faut écrire, pour être exact, « **dans l'arithmétique classique**, 2 + 2 = 4 ». Une chose est la vérité d'un énoncé arithmétique **dans un système**, une autre son **applicabilité** à la réalité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le volume", t: "Cinquante millilitres d'alcool et cinquante millilitres d'eau donnent environ 96 millilitres de mélange : les volumes ne s'additionnent pas." },
            { titre: "La température", t: "De l'eau à 2 °C versée dans de l'eau à 2 °C reste à 2 °C, non à 4 °C : la température est une grandeur qu'on moyenne, qu'on n'additionne pas." },
            { titre: "Le comptage", t: "Deux gouttes d'eau qui se rejoignent sur une vitre n'en font qu'une. Pour additionner des objets, il faut préciser ce qu'on compte, que les objets se conservent et qu'ils restent distincts." },
          ],
        },
        {
          b: "p",
          t: "Ces exemples ne montrent pas que « 2 + 2 = 4 » est faux : ils montrent la différence entre un **modèle mathématique** et une **grandeur physique**. Einstein l'a dit en 1921 (« La géométrie et l'expérience ») : en tant que les propositions des mathématiques se rapportent à la réalité, elles ne sont pas certaines, et en tant qu'elles sont certaines, elles ne se rapportent pas à la réalité. D'où la question de la nature de l'application : choisir quel modèle convient à quelle situation est un acte empirique et conceptuel.",
        },
        {
          b: "piege",
          titre: "Deux erreurs à ne pas faire sur Gödel et Russell",
          t: "On lit parfois que l'arithmétique classique n'est « pas absolument irréfutable » à cause des paradoxes de la théorie des ensembles ou de Gödel. C'est inexact. Le paradoxe de Russell (1901-1902) frappe la théorie *naïve* des ensembles (celle où toute propriété définit un ensemble), non l'arithmétique de Peano. Gödel (1931) établit qu'un système formel cohérent et assez riche pour exprimer l'arithmétique est **incomplet** : il existe des énoncés vrais qu'il ne démontre pas. Il n'établit pas que l'arithmétique est fausse, ni qu'on puisse y réfuter « 2 + 2 = 4 ». Voir les chapitres « Les théorèmes d'incomplétude » et « L'arithmétique formelle » de la logique « Métathéorie ».",
        },
        {
          b: "p",
          t: "Il est vrai en revanche que d'autres arithmétiques sont concevables, et que le signe « + » peut recevoir d'autres sens : sur un cadran de douze heures, 8 + 6 = 2 ; modulo 4, 2 + 2 = 0. Cela n'infirme pas l'arithmétique classique ; cela rappelle qu'un énoncé mathématique se lit toujours dans un système.",
        },
        { b: "h", t: "La récurrence : le « vrai type » du jugement synthétique a priori" },
        {
          b: "p",
          t: "Pour Henri Poincaré, le vrai type du jugement synthétique a priori n'est ni « 7 + 5 = 12 » ni la géométrie, mais le **principe d'induction complète**, c'est-à-dire le raisonnement par **récurrence** : si une propriété est vraie de 0, et si elle passe de tout entier *n* à son suivant, elle est vraie de tous les entiers (*La science et l'hypothèse*, 1902, chap. I). Il en a l'**intuition** : celle de la puissance de l'esprit de concevoir la répétition indéfinie d'un même acte, dès que cet acte est possible une fois. Le raisonnement résume en une seule formule une infinité de syllogismes.",
        },
        {
          b: "argument",
          premisses: ["¬p", "¬q", "r", "(¬p ∧ ¬q ∧ r) → s"],
          conclusion: "s",
          legende: "Avec $p$ : « la récurrence se démontre par la logique seule » ; $q$ : « elle se vérifie par l'expérience » ; $r$ : « elle s'impose à l'esprit avec nécessité » ; $s$ : « elle est un jugement synthétique a priori ». La dernière prémisse est la prémisse cachée, d'inspiration kantienne : un jugement nécessaire qui n'est ni logique ni empirique est synthétique a priori.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'arithmétique ne se réduit pas à la logique (contre Russell et Couturat).",
            "Le principe de récurrence n'est pas démontrable par la logique seule, et il ne se vérifie pas par l'expérience : il porte sur une infinité de cas.",
            "Pourtant, il s'impose à l'esprit avec nécessité.",
            "C'est donc un jugement synthétique a priori au sens de Kant : le prédicat s'ajoute au sujet sans être contenu dans son concept, et il est indépendant de l'expérience.",
          ],
        },
        {
          b: "histoire",
          titre: "Poincaré contre les logicistes",
          t: "Frege (dès l'*Idéographie*, 1879) puis Russell et Louis Couturat fondent au contraire l'arithmétique sur la logique : l'entier naturel est défini comme ce qui se déduit de 0 par la relation d'« ancêtre » du successeur, et la récurrence devient une conséquence de cette définition (Dedekind a donné une construction voisine en 1888). Poincaré objecte, entre autres, que ces définitions tournent en rond : elles supposent déjà la notion d'entier et la récurrence qu'elles prétendent fonder, et recourent à des définitions « imprédicatives ». Le débat est un moment fondateur de la philosophie des mathématiques, et on le cite ici sans le trancher. Pour la récurrence comme méthode de preuve (initialisation, hérédité, schéma), voir le chapitre « Raisonnements mathématiques » de la logique « Logique des prédicats » ; pour le schéma de récurrence dans l'arithmétique de Peano, le chapitre « Théories et modèles ».",
        },
        {
          b: "retenir",
          t: [
            "Trois critères de l'analyticité : la contenance (Kant), la preuve logique à partir de définitions (Frege), la convention de signification (Carnap). Selon le critère choisi, l'arithmétique est synthétique (Kant) ou analytique (Frege).",
            "Quine (1951) : les notions d'analyticité, de synonymie et de définition forment un cercle, et le holisme efface la frontière du conceptuel et de l'empirique. Réponses : indéfinissable n'est pas inexistant (Grice et Strawson), analyticité métaphysique et épistémique (Boghossian).",
            "« 2 + 2 = 4 » est vrai dans l'arithmétique classique ; l'appliquer à des volumes, des températures ou des gouttes d'eau est autre chose. Gödel n'a pas réfuté l'arithmétique ; Russell visait la théorie naïve des ensembles.",
            "Poincaré : la récurrence est le « vrai type » du synthétique a priori ; les logicistes soutiennent qu'elle se fonde sur la logique.",
          ],
        },
      ],
    },
    {
      id: "innee",
      titre: "Innéisme, réminiscence et construction des catégories",
      blocs: [
        {
          b: "p",
          t: "Si la raison possède des principes que l'expérience ne fournit pas, **d'où viennent-ils** ? Trois réponses se partagent la tradition : ils sont **innés** (Platon, Descartes, Leibniz, Chomsky), ils sont **construits** par l'expérience et l'action (Piaget), ils sont les **formes** de l'esprit qui rendent l'expérience possible (Kant). Le chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie » a présenté les deux textes qui structurent la querelle entre rationalisme et empirisme (le *Ménon*, 82b-85b, et les *Nouveaux essais* de Leibniz avec l'image du bloc de marbre veiné) ; on ne les redit pas. Cette section développe les arguments et les objections.",
        },
        { b: "h", t: "Descartes : idées adventices, factices et innées" },
        {
          b: "p",
          t: "Dans la troisième *Méditation* (1641), Descartes classe les idées selon leur origine apparente : « les unes me semblent être nées avec moi, les autres être étrangères, les autres être faites par moi-même ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Idées adventices", t: "Elles semblent venir **du dehors** : entendre un bruit, voir le soleil, sentir la chaleur du feu. Descartes doute pourtant qu'elles ressemblent à leur cause : il a en lui deux idées du soleil, l'une venue des sens (un petit disque), l'autre de l'astronomie (un astre immense), et elles ne se ressemblent pas. L'une seule peut ressembler au soleil." },
            { titre: "Idées factices", t: "Elles sont **inventées** par moi à partir d'éléments connus : les sirènes, les hippogriffes, les chimères." },
            { titre: "Idées innées", t: "Elles sont **nées avec moi** : ce que c'est qu'une chose, ce que c'est que la vérité, ce que c'est que la pensée ; l'idée de Dieu ; celle du moi ; les vérités mathématiques et logiques (les « vérités éternelles »)." },
          ],
        },
        {
          b: "p",
          t: "Il faut éviter de lire « inné » comme « toujours présent à la conscience ». Dans les *Remarques sur un certain placard* (1648), Descartes précise qu'il n'a jamais voulu dire autre chose que la **disposition** de l'esprit : une idée est innée en ce sens que nous disons de la générosité ou de la goutte qu'elles sont naturelles dans certaines familles, non que les enfants de ces familles en soient atteints, mais qu'ils naissent avec la disposition de les contracter.",
        },
        { b: "h", t: "Locke contre l'innéité, Leibniz en réponse" },
        {
          b: "p",
          t: "Dans le livre I de l'*Essai sur l'entendement humain* (1689), Locke attaque l'idée de principes inscrits dans l'âme. L'esprit est d'abord une feuille blanche (II, i, 2). Il avance trois arguments contre l'innéité.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Le consentement universel** : si un principe était inné, tous le reconnaîtraient. Or les enfants et les personnes très simples ne connaissent pas des principes comme « il est impossible qu'une chose soit et ne soit pas en même temps ».",
            "**Même un accord universel ne prouverait rien** : on peut s'accorder sur une vérité parce que tous l'ont apprise par les mêmes voies.",
            "**La conscience** : ce qui est dans l'esprit doit pouvoir être perçu par lui ; une idée innée dont l'esprit n'aurait aucune conscience est une contradiction.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "Avec $p$ : « un principe est inné » ; $q$ : « tous le reconnaissent ». Le raisonnement est valide (modus tollens) ; ce que Leibniz conteste est la première prémisse.",
        },
        {
          b: "p",
          t: "Locke ajoute une objection de fond : si « inné » veut dire que l'esprit a la **capacité** de connaître la vérité, alors toutes les vérités sont innées, puisque l'esprit est capable de toutes, et le mot ne distingue plus rien. Leibniz répond dans les *Nouveaux essais* (rédigés vers 1703-1705, publiés en 1765) sur trois points.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le critère est la nécessité, non le consentement", t: "L'expérience ne fournit que des exemples : elle ne peut établir qu'une vérité est **nécessaire**. Que nous reconnaissions la nécessité d'une vérité (le principe de contradiction, les vérités arithmétiques) montre que sa source n'est pas dans les sens. Le consentement universel peut servir d'indice, non de condition." },
            { titre: "Inné ne veut pas dire conscient", t: "Il y a en l'âme des connaissances **virtuelles** dont on n'est pas toujours conscient : nous pensons à plus de choses que nous n'en apercevons. C'est le rôle des petites perceptions : voir le chapitre « Leibniz : perception, conscience et petites perceptions » du domaine « Philosophie de l'esprit »." },
            { titre: "La disposition n'est pas une simple capacité", t: "Une cire uniforme prend n'importe quelle forme ; un marbre veiné a des veines qui orientent d'avance la figure qu'on en dégagera. Les inclinations et les virtualités de l'esprit sont **déterminées** : l'esprit n'est pas indifférent à tout contenu. La disposition est donc plus qu'un pouvoir général." },
          ],
        },
        {
          b: "rem",
          titre: "Les empiristes admettent-ils quelque chose d'inné ?",
          t: "Ils n'en admettent guère de **contenus**, mais admettent des **mécanismes** : Hume tient l'habitude, ce penchant à associer qui produit nos croyances, pour un principe de la nature humaine ; Quine soutient (« Espèces naturelles », 1969) que l'induction suppose un sens inné de la ressemblance entre les choses, sans lequel nous ne pourrions pas généraliser. La querelle porte donc moins sur l'existence d'un fonds inné que sur sa **richesse** : de simples capacités d'apprentissage, ou des contenus déjà structurés ?",
        },
        {
          b: "histoire",
          titre: "Chomsky et la pauvreté du stimulus",
          t: "Noam Chomsky (*Aspects de la théorie syntaxique*, 1965 ; *La linguistique cartésienne*, 1966) relance l'innéisme à propos du langage : l'enfant acquiert une grammaire très complexe à partir de données limitées et désordonnées (**pauvreté du stimulus**), ce qui suppose un équipement spécifique, la grammaire universelle. Il se réclame de Descartes, ce que des historiens contestent. Les objections viennent des approches fondées sur l'usage et l'apprentissage statistique (Tomasello) et, en 1975 à Royaumont, de Piaget, qui lui oppose la construction (*Théories du langage, théories de l'apprentissage*, éd. Piattelli-Palmarini, 1979). Pour Chomsky dans la philosophie du langage, voir le chapitre « Langage, pensée, cognition et traduction » du domaine « Philosophie du langage ».",
        },
        { b: "h", t: "La réminiscence platonicienne" },
        {
          b: "def",
          titre: "réminiscence (anamnèse)",
          t: "La **réminiscence** (*anamnèsis*) est la thèse platonicienne selon laquelle **apprendre, c'est se ressouvenir** : l'âme, avant son incarnation, a contemplé les réalités véritables (les Idées), et conserve de ce passé un savoir latent, que l'expérience sensible éveille. Elle explique la connaissance de vérités que les sens ne donnent pas, sans besoin du témoignage des sens.",
        },
        {
          b: "p",
          t: "Deux textes la fondent. L'argument du *Ménon* est rappelé dans le chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie ». Le *Phédon* (72e-77a) en donne une version plus argumentée, à partir de l'**égalité en soi**.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les choses égales que nous voyons (deux bâtons, deux pierres) paraissent égales à l'un, inégales à l'autre, et ne sont jamais parfaitement égales : elles sont **défectueuses** par rapport à l'égalité même (74b-c).",
            "Pour les juger défectueuses, il faut posséder déjà l'égalité en soi, la norme à laquelle on les compare.",
            "Cette norme ne peut venir des sens, qui ne livrent que de l'égalité approchée.",
            "Or nous jugeons ainsi dès nos premières perceptions : nous avions donc la norme avant de percevoir, c'est-à-dire avant la naissance (75b-c).",
            "Donc l'âme a préexisté, et apprendre est se ressouvenir.",
          ],
        },
        {
          b: "p",
          t: "Le *Ménon* ajoute trois temps (80d-86c) : on fait trouver à un esclave ignorant, par de seules questions, la solution du doublement du carré (82b-85b) ; Socrate en conclut que des opinions vraies sont **éveillées** en lui (85c) ; l'esclave possédait donc ce savoir sans le savoir, parce que l'âme l'a de toujours. Platon ne se montre pas dogmatique : Socrate dit qu'il n'affirmerait pas tout cela avec assurance, mais qu'il croit meilleur de chercher que de ne pas chercher (86b-c).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Objection : les questions sont guidantes", t: "Socrate contient la réponse dans ses questions et trace des figures : l'esclave suit le guide plus qu'il ne retrouve un savoir. Cela affaiblit la prémisse selon laquelle l'esclave n'a reçu aucun apport extérieur (voir le chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie »)." },
            { titre: "Objection : la prémisse 3 du Phédon", t: "Pour l'empiriste, la norme d'égalité se forme **par abstraction** à partir d'expériences d'égalités approchées ; il n'est pas nécessaire de la posséder d'avance. Le désaccord porte sur l'origine de la **perfection** d'un concept : la tire-t-on de l'expérience par idéalisation, ou doit-elle venir d'ailleurs ?" },
            { titre: "Un innéisme sans préexistence", t: "On peut garder l'innéité en renonçant à la vie antérieure de l'âme : Leibniz (dispositions virtuelles), Chomsky (grammaire universelle). Il reste alors à dire d'où vient le fonds inné : de Dieu, de la nature, de l'évolution." },
          ],
        },
        { b: "h", t: "Apprendre est-il possible ? Le dilemme de Ménon et ses réponses" },
        {
          b: "p",
          t: "La réminiscence répond à une difficulté posée par Ménon en 80d-e : ou bien l'on sait ce que l'on cherche, et la recherche est inutile ; ou bien on ne le sait pas, et l'on ne saurait ni chercher ni reconnaître ce qu'on trouve ; donc la recherche est inutile ou impossible. La forme logique du dilemme et sa validité sont étudiées au chapitre « Paradoxes de la connaissance » de la logique « Paradoxes et vérité » ; on n'y revient pas. On retient ici les réponses.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Platon : l'anamnèse", t: "L'âme sait déjà, mais a oublié : chercher, c'est retrouver. La première alternative (« on sait ») est vraie en un sens, la seconde aussi en un autre." },
            { titre: "Aristote : un savoir partiel préalable", t: "Tout enseignement et tout apprentissage rationnels partent d'une connaissance préexistante (*Seconds Analytiques*, I, 1) : on connaît l'universel avant le cas particulier, ou l'on sait **que** la chose est avant de savoir **ce qu'**elle est. Il refuse donc la dichotomie de la première prémisse (savoir tout ou ne rien savoir). Les principes eux-mêmes viennent de la sensation, de la mémoire, de l'expérience et de l'intellect (II, 19)." },
            { titre: "Fārābī et Avicenne : concept et assentiment", t: "On peut avoir le **concept** (*taṣawwur*) d'une chose sans avoir encore porté sur elle un **jugement** (*taṣdīq*) : chercher, c'est passer de l'un à l'autre. Avicenne écarte la préexistence de l'âme et explique l'acquisition du savoir par le lien de l'intellect humain avec l'intellect agent et par l'intuition (*ḥads*). Voir le chapitre « Concept et jugement » de la logique « La logique arabe classique (manṭiq) »." },
          ],
        },
        {
          b: "rem",
          titre: "Ménon, révélation et savoir qu'on ne peut atteindre seul",
          t: "Le dilemme touche l'apologétique : comment apprend-on ce qu'on ne sait absolument pas ? Si l'inconnu absolu ne se cherche pas, un enseignement venu du dehors peut fournir le point de départ, le concept initial. Le Coran présente ainsi le premier savoir humain comme un enseignement : وَعَلَّمَ ءَادَمَ ٱلْأَسْمَآءَ كُلَّهَا ثُمَّ عَرَضَهُمْ عَلَى ٱلْمَلَٰٓئِكَةِ فَقَالَ أَنۢبِـُٔونِى بِأَسْمَآءِ هَٰٓؤُلَآءِ إِن كُنتُمْ صَٰدِقِينَ (2:31) : « Et Il apprit à Adam tous les noms ; puis Il les présenta aux anges et dit : Informez-Moi des noms de ceux-ci, si vous êtes véridiques. » La question est alors de reconnaître l'enseignement pour ce qu'il est, ce qui ramène à la circularité de la preuve de la prophétie : voir le chapitre « Témoignage, miracle et preuves de la prophétie en islam ». Pour l'inconnu absolu chez Rāzī, voir « Paradoxes de la connaissance ». La remarque de Jean Alphonse selon laquelle la réminiscence relèverait d'un rapport de l'existant « endocosmique » à l'être devenant, parallèle à l'intuition, est une thèse d'auteur formulée dans son vocabulaire propre ; elle ne repose pas sur un argument indépendant, et on la signale sans l'adopter.",
        },
        { b: "h", t: "Fiṭra et pacte primordial dans la tradition islamique" },
        {
          b: "p",
          t: "La tradition islamique connaît un thème voisin de l'innéité sans être une anamnèse : la **fiṭra**, la nature première sur laquelle Dieu a créé l'être humain. Deux versets la fondent.",
        },
        {
          b: "p",
          t: "فَأَقِمْ وَجْهَكَ لِلدِّينِ حَنِيفًا فِطْرَتَ ٱللَّهِ ٱلَّتِى فَطَرَ ٱلنَّاسَ عَلَيْهَا لَا تَبْدِيلَ لِخَلْقِ ٱللَّهِ ذَٰلِكَ ٱلدِّينُ ٱلْقَيِّمُ وَلَٰكِنَّ أَكْثَرَ ٱلنَّاسِ لَا يَعْلَمُونَ (30:30) : « Tourne ton visage vers la religion, en croyant droit : c'est la nature originelle sur laquelle Dieu a créé les hommes. Il n'y a pas de changement dans la création de Dieu. Telle est la religion de droiture, mais la plupart des gens ne savent pas. »",
        },
        {
          b: "p",
          t: "وَإِذْ أَخَذَ رَبُّكَ مِنۢ بَنِىٓ ءَادَمَ مِن ظُهُورِهِمْ ذُرِّيَّتَهُمْ وَأَشْهَدَهُمْ عَلَىٰٓ أَنفُسِهِمْ أَلَسْتُ بِرَبِّكُمْ قَالُوا۟ بَلَىٰ شَهِدْنَآ أَن تَقُولُوا۟ يَوْمَ ٱلْقِيَٰمَةِ إِنَّا كُنَّا عَنْ هَٰذَا غَٰفِلِينَ (7:172) : « Et quand ton Seigneur tira des reins des fils d'Adam leur descendance et les fit témoigner contre eux-mêmes : Ne suis-Je pas votre Seigneur ? Ils dirent : Si, nous en témoignons. De peur que vous ne disiez, au Jour de la résurrection : Nous étions inattentifs à cela. »",
        },
        {
          b: "p",
          t: "Un hadith rapporté par Bukhārī et Muslim (Abū Hurayra) dit que tout nouveau-né naît sur la *fiṭra*, et que ce sont ses parents qui font de lui un juif, un chrétien ou un mage. Les commentateurs divergent sur 7:172. Certains y lisent un événement réel, antérieur à la naissance, que rapportent des traditions ; d'autres, une manière figurée de dire que Dieu a créé l'être humain avec la disposition à reconnaître son Seigneur (la lecture du *Kashshāf* de Zamakhsharī est souvent citée en ce sens). Rāzī examine ces thèmes en rapport avec la connaissance nécessaire : voir le chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce que la fiṭra partage avec l'innéisme", t: "Une **disposition** présente dès l'origine, que l'éducation peut développer ou altérer (le hadith) : c'est l'innéisme des dispositions de Descartes et de Leibniz." },
            { titre: "Ce qui la distingue de la réminiscence platonicienne", t: "Son **contenu** est la reconnaissance du Seigneur (le tawḥīd), non les vérités mathématiques ; elle ne suppose pas qu'on retrouve un savoir acquis dans une vie antérieure de l'âme ; elle ne s'oppose pas à ce que le Coran dit ailleurs de l'homme à la naissance : il ne sait rien de façon **actuelle**, et reçoit l'ouïe, la vue et le cœur (16:78, voir le chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie »)." },
          ],
        },
        { b: "h", t: "Connaître l'invisible : aperception, analogie et parabole" },
        {
          b: "p",
          t: "Jean Alphonse (*Vocabulaire de métaphysique moderne*, 2004) soutient que la conscience dépend de **perceptions** pour la réalité du monde extérieur (l'exocosme) et d'**aperceptions** pour celle de l'intérieur (l'endocosme) : les représentations aperceptives s'appuient sur un imaginaire qui rend signifiante une communication échappant au perceptible, par des relations d'analogie et de parabole, et parfois par une « clairvoyance intérieure ». Pour la tripartition exocosme, mésocosme, endocosme, voir le chapitre « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance ».",
        },
        {
          b: "p",
          t: "Une correction de vocabulaire s'impose. Alphonse juge le mot *aperception* inapproprié parce que son préfixe serait privatif et qu'il faudrait dire « imperception ». Ce n'est pas l'origine du mot : *aperception* est forgé par Leibniz à partir du français *apercevoir* (de *à* et de *percevoir*) ; le préfixe est le *ad* latin de « vers », non un préfixe privatif. Le terme a pris des sens variés : chez Leibniz, la perception qui s'accompagne de conscience de soi (*Monadologie*, § 14) ; chez Kant, l'**aperception transcendantale**, l'unité du « je pense » qui accompagne toutes mes représentations.",
        },
        {
          b: "p",
          t: "Reste l'idée intéressante : on connaît du non-sensible par **analogie** et par **parabole**. Le Coran emploie couramment les paraboles (*amthāl*) comme voie de compréhension : وَتِلْكَ ٱلْأَمْثَٰلُ نَضْرِبُهَا لِلنَّاسِ وَمَا يَعْقِلُهَآ إِلَّا ٱلْعَٰلِمُونَ (29:43) : « Telles sont les paraboles que Nous proposons aux hommes ; mais seuls les savants les comprennent. » Elles donnent à penser l'invisible à partir de ce qu'on voit. La limite, que la tradition ne cache pas, est la même que celle de toute analogie : elle éclaire sans prouver, et suppose une ressemblance qu'il faut justifier.",
        },
        { b: "h", t: "Construire les catégories : Piaget, Kant et l'épigenèse" },
        {
          b: "p",
          t: "Face à l'innéisme, Jean Piaget soutient que les **catégories** générales de la pensée et de l'action (objet permanent, causalité, espace, nombre, classe) ne sont pas innées : elles se construisent par l'activité du sujet qui agit sur le monde (*L'épistémologie génétique*, 1970). Mais un enfant ne dispose au départ que de **cas singuliers** et localisés ; il ne peut donc les construire qu'en généralisant, en extrapolant, en conjecturant, c'est-à-dire par des raisonnements **risqués**, que la déduction ne légitime pas.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les catégories générales (langage, pensée, action) ne sont pas innées.",
            "L'enfant ne dispose que de cas singuliers.",
            "Il ne peut donc les construire qu'en généralisant et en conjecturant.",
          ],
        },
        {
          b: "p",
          t: "La conséquence, que pose la source, est une question : faut-il alors juger **tous les individus irrationnels**, puisqu'ils raisonnent sans garantie déductive ? Ou existe-t-il d'autres principes que la déduction qui légitiment ces raisonnements ? C'est la voie que suivent l'**abduction** et l'**acceptabilité rationnelle** : on y accepte une généralisation tant qu'aucune objection sérieuse ne s'y oppose (voir les chapitres « Induction, abduction, confirmation et probabilité » et « L'acceptabilité rationnelle : vraisemblance et critère de préférence »).",
        },
        {
          b: "rem",
          titre: "Kant : ni innéité, ni construction empirique",
          t: "Kant écarte l'innéisme des *idées* : les catégories ne sont pas des représentations toutes faites déposées dans l'esprit. Il les décrit comme les fruits d'une sorte d'**épigenèse de la raison pure** (*Critique de la raison pure*, B167), c'est-à-dire d'un développement de l'esprit selon ses propres lois, et, dans la *Réponse à Eberhard* (1790), comme une **acquisition originaire** : acquises, mais non tirées de l'expérience. Ce qui est « inné », dans cette lecture, c'est le pouvoir, les formes de la sensibilité et de l'entendement, non des contenus. La biologie évolutionniste (Lorenz) reprend l'intuition en la naturalisant, avec la difficulté de la nécessité : voir le chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie ».",
        },
        {
          b: "retenir",
          t: [
            "Descartes distingue idées adventices (du dehors), factices (inventées) et innées (nées avec moi) ; « inné » signifie disposition, comme la générosité dans certaines familles.",
            "Locke : pas de consentement universel, donc pas d'innéité ; Leibniz : le critère est la nécessité, l'inné est virtuel et déterminé (marbre veiné). Les empiristes admettent des mécanismes innés (habitude chez Hume, sens de la ressemblance chez Quine).",
            "Platon : dans le *Phédon*, l'égalité en soi suppose une connaissance antérieure à l'expérience ; dans le *Ménon*, l'esclave retrouve un savoir. Aristote répond par un savoir partiel préalable ; Fārābī et Avicenne par la distinction concept-assentiment.",
            "La fiṭra (30:30, 7:172, hadith) est une disposition de la nature humaine, proche de l'innéisme des dispositions, distincte de l'anamnèse platonicienne.",
            "Piaget : les catégories se construisent, au prix de raisonnements risqués qu'il faut légitimer autrement que par la déduction ; Kant : épigenèse et acquisition originaire.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1",
      niveau: 1,
      notions: ["sources"],
      type: "nombre",
      question: "Combien de causes du savoir pour les créatures le credo de Nasafī énumère-t-il ?",
      reponse: 3,
      pourquoi: "Trois : les sens sains, le rapport véridique (*khabar ṣādiq*) et la raison (*ʿaql*). L'introspection et la mémoire n'y sont pas distinguées.",
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["sensation"],
      type: "vraifaux",
      affirmation: "Le stimulus est l'événement physique qui provoque la sensation ; il ne se confond pas avec la sensation elle-même.",
      juste: true,
      pourquoi: "Le stimulus (rayonnement, vibration de l'air, molécules odorantes) se décrit en physique ; la sensation est ce que le sujet éprouve, après le travail du système nerveux.",
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["sensation"],
      type: "qcm",
      question: "Lequel de ces exemples illustre correctement un stimulus olfactif ?",
      options: [
        o("Des molécules de vanilline qui se fixent sur la muqueuse olfactive", "Ce sont des molécules odorantes : un stimulus, qui produit la sensation d'odeur de vanille.", true),
        o("Le dioxyde de carbone des gaz d'échappement", "Le dioxyde de carbone est inodore : l'odeur des gaz vient d'autres composés."),
        o("L'impression de douceur d'une odeur", "C'est une sensation, éprouvée par le sujet, non un stimulus physique."),
        o("L'image d'une fleur sur la rétine", "C'est un stimulus visuel, non olfactif."),
      ],
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["relativite"],
      type: "qcm",
      question: "Sur quoi repose le premier mode de Sextus Empiricus ?",
      options: [
        o("La diversité des êtres vivants et de leurs organes des sens", "Des organes différents produisent des perceptions différentes : on ne peut départager celles des espèces.", true),
        o("L'impossibilité de comparer les sensations aux choses elles-mêmes", "C'est l'argument logique de la correspondance, qui n'est pas le premier mode de Sextus."),
        o("La variation de la longueur d'une côte avec l'échelle", "C'est un exemple de relativité au point de vue, non le premier mode."),
        o("Le désaccord entre les philosophes sur les premiers principes", "Il relève d'autres modes sceptiques, non du premier."),
      ],
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["principes"],
      type: "qcm",
      question: "Quel principe affirme que la même chose ne peut pas à la fois être et ne pas être ?",
      options: [
        o("Le principe de non-contradiction", "C'est lui ; il est la forme négative de l'identité, et Aristote en fait le plus ferme des principes.", true),
        o("Le principe d'identité", "Il dit que ce qui est est, et que ce qui n'est pas n'est pas."),
        o("Le principe du tiers exclu", "Il dit que, de deux propositions contradictoires, l'une est vraie et l'autre fausse."),
        o("Le principe de raison suffisante", "Chez Leibniz, il dit que rien n'arrive sans qu'il y ait une raison."),
      ],
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["categories"],
      type: "vraifaux",
      affirmation: "Pour Piaget, les catégories générales de la pensée et de l'action sont innées.",
      juste: false,
      pourquoi: "Piaget soutient qu'elles ne sont pas innées : l'enfant les construit, à partir de cas singuliers, en généralisant et en conjecturant.",
    },
    {
      id: "e7",
      niveau: 1,
      notions: ["innee"],
      type: "qcm",
      question: "Dans la troisième *Méditation* de Descartes, l'idée de chimère est une idée :",
      options: [
        o("Factice", "Elle est inventée par l'esprit à partir d'éléments connus, comme les sirènes et les hippogriffes.", true),
        o("Adventice", "Une idée adventice vient du dehors : entendre un bruit, voir le soleil."),
        o("Innée", "Les idées innées sont celles de Dieu, du moi, de la vérité, des vérités mathématiques."),
        o("Qui n'est pas une idée", "C'est bien une idée : une représentation dans l'esprit, quoique sans objet réel."),
      ],
    },
    {
      id: "e8",
      niveau: 1,
      notions: ["reminiscence"],
      type: "qcm",
      question: "Dans quel dialogue Platon argumente-t-il à partir de l'égalité en soi pour établir la réminiscence ?",
      options: [
        o("Le *Phédon*", "Il l'établit en 72e-77a : les choses égales sensibles sont défectueuses par rapport à l'Égal lui-même.", true),
        o("Le *Ménon*", "Le *Ménon* argumente à partir de l'esclave qui trouve le doublement du carré, non de l'égalité en soi."),
        o("Le *Théétète*", "Il traite de la définition du savoir (sensation, opinion vraie, opinion vraie avec *logos*)."),
        o("La *République*", "Elle place l'opinion entre l'être et le non-être (V, 476-480)."),
      ],
    },
    {
      id: "e9",
      niveau: 2,
      notions: ["sources"],
      type: "vraifaux",
      affirmation: "Dans la liste des causes du savoir de Nasafī, l'introspection figure comme une cause distincte.",
      juste: false,
      pourquoi: "La liste compte les sens sains, le rapport véridique et la raison ; l'introspection (la réflexion de Locke) et la mémoire n'y sont pas distinguées.",
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["jugement"],
      type: "vraifaux",
      affirmation: "Pour Panis, le passage de la sensation au jugement perceptif est un simple lien de causalité.",
      juste: false,
      pourquoi: "C'est un lien d'inférence : il faut abduire le général à partir du particulier, l'exprimer dans une langue commune et analyser les conditions d'observation. Sellars dit de même que voir que est un épisode cognitif.",
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["donne"],
      type: "qcm",
      question: "Qui a nommé « mythe du donné » la croyance que des éléments sans concepts justifient nos croyances sur le monde ?",
      options: [
        o("Wilfrid Sellars", "Dans « Empirisme et philosophie de l'esprit » (1956).", true),
        o("Karl Popper", "Il a distingué motiver et justifier à propos des énoncés de base, mais n'a pas forgé cette expression."),
        o("Willard Van Orman Quine", "Il a critiqué les « deux dogmes de l'empirisme », autre cible."),
        o("Charles Sanders Peirce", "Il a traité du jugement perceptif, non du mythe du donné."),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["apriori"],
      type: "vraifaux",
      affirmation: "Kripke a montré que « a priori » et « nécessaire » ne coïncident pas toujours.",
      juste: true,
      pourquoi: "Selon lui, il existe des vérités nécessaires connues seulement a posteriori et des vérités contingentes connaissables a priori : la manière de connaître et le statut modal sont deux choses.",
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["innee"],
      type: "nombre",
      question: "Combien de sortes d'idées Descartes distingue-t-il, selon leur origine, dans la troisième *Méditation* ?",
      reponse: 3,
      pourquoi: "Trois : les idées adventices (venues du dehors), factices (inventées par l'esprit) et innées (nées avec moi).",
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["analytique"],
      type: "qcm",
      question: "Quel critère d'analyticité Frege propose-t-il dans les *Fondements de l'arithmétique* (1884) ?",
      options: [
        o("Un énoncé est analytique si sa preuve ne fait appel qu'à des lois logiques générales et à des définitions", "C'est le critère de Frege, plus large que celui de Kant ; il fait de l'arithmétique un savoir analytique.", true),
        o("Le prédicat est contenu dans le concept du sujet", "C'est le critère de Kant."),
        o("L'énoncé est vrai en vertu des conventions de langage", "C'est le critère de Carnap et du positivisme logique."),
        o("L'énoncé est connu sans l'expérience", "C'est la définition de l'a priori, qui répond à une autre question."),
      ],
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["recurrence"],
      type: "vraifaux",
      affirmation: "Pour Poincaré, le principe de récurrence se démontre par la logique seule.",
      juste: false,
      pourquoi: "Poincaré soutient le contraire : il n'est démontrable ni par la logique ni vérifiable par l'expérience, et c'est pourquoi il y voit un jugement synthétique a priori.",
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["relativite"],
      type: "vraifaux",
      affirmation: "Pour Panis, objectivité et universalité sont deux noms de la même exigence.",
      juste: false,
      pourquoi: "L'objectivité demande que la connaissance rende compte de la chose en soi ; l'universalité, qu'elle puisse être acceptée par tout être rationnel. Panis ne demande que la seconde.",
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["sensation"],
      type: "qcm",
      question: "Une personne devenue brutalement achromate à l'âge adulte sait que le feuillage est vert mais ne perçoit que du gris. Que montre l'exemple ?",
      options: [
        o("La proposition (« le feuillage est vert ») et la sensation (du gris) se séparent : la sensation s'impose, la proposition se justifie autrement", "Elle ne peut nier qu'elle perçoit du gris, et sa proposition ne repose pas sur sa sensation actuelle.", true),
        o("Que le feuillage est vraiment gris", "Rien n'autorise cette conclusion : le sujet sait, par d'autres voies, qu'il est vert."),
        o("Que toutes les sensations sont trompeuses", "L'exemple ne dit pas cela : la sensation de gris est bien éprouvée."),
        o("Que le sujet se trompe sur ce qu'il perçoit", "Il ne se trompe pas sur sa sensation ; c'est sa sensation qui ne correspond plus à ce qu'il sait."),
      ],
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["jugement"],
      type: "qcm",
      question: "Que distingue Sellars dans « Empirisme et philosophie de l'esprit » ?",
      options: [
        o("La sensation visuelle, épisode qui n'est pas en soi une connaissance, et le fait de voir que quelque chose est tel ou tel, épisode cognitif", "C'est la distinction entre voir et voir que, point d'attaque contre le mythe du donné.", true),
        o("L'objectivité et l'universalité", "Cette distinction est celle de Panis, non de Sellars."),
        o("Le contact causal avec le monde et son traitement par des descriptions", "C'est la distinction de Rorty dans *L'homme spéculaire*."),
        o("Les idées adventices, factices et innées", "C'est la classification de Descartes dans la troisième *Méditation*."),
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["relativite"],
      type: "validite",
      consigne: "Soit $p$ : « les organes des sens diffèrent » et $q$ : « les perceptions diffèrent ». L'argument « si les organes diffèrent, les perceptions diffèrent ; les perceptions diffèrent ; donc les organes diffèrent » est-il valide ?",
      premisses: ["p → q", "q"],
      conclusion: "p",
      explication: "C'est l'affirmation du conséquent : les perceptions peuvent différer pour d'autres raisons (éclairage, point de vue, état du corps). Contre-modèle : $p$ faux, $q$ vrai.",
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["apriori"],
      type: "qcm",
      question: "À quelle question répond le couple analytique / synthétique ?",
      options: [
        o("Qu'est-ce qui rend l'énoncé vrai : le sens de ses mots ou la manière dont le monde est ?", "C'est une question sémantique, distincte de la manière de connaître et du statut modal.", true),
        o("Comment le sait-on : par la raison seule ou par l'expérience ?", "C'est la question du couple a priori / a posteriori."),
        o("La chose pourrait-elle être autrement ?", "C'est la question du couple nécessaire / contingent."),
        o("L'énoncé est-il probable ?", "La probabilité n'est le critère d'aucun de ces trois couples."),
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["apriori"],
      type: "vraifaux",
      affirmation: "Selon Kitcher, une croyance justifiée a priori ne peut jamais être renversée par l'expérience.",
      juste: false,
      pourquoi: "Kitcher soutient que l'a priori n'est pas infaillible : une croyance justifiée sans l'expérience peut être renversée par l'expérience ultérieure. L'exemple de la géométrie d'Euclide le montre.",
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["analytique"],
      type: "vraifaux",
      affirmation: "Gödel a démontré en 1931 que l'arithmétique est fausse : on peut y réfuter « 2 + 2 = 4 ».",
      juste: false,
      pourquoi: "Gödel a démontré l'**incomplétude** : un système formel cohérent et assez riche pour exprimer l'arithmétique ne démontre pas tous les énoncés vrais. Il n'en résulte aucune fausseté de l'arithmétique.",
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["donne"],
      type: "qcm",
      question: "Que dit Popper des énoncés de base (§ 29 de la *Logique de la découverte scientifique*) ?",
      options: [
        o("Ils sont acceptés par décision, motivée causalement par les expériences, mais non justifiée par elles", "L'expérience peut motiver, non justifier, pas plus que des coups de poing sur la table.", true),
        o("Ils sont justifiés par les sensations qui les causent", "C'est précisément ce que Popper refuse."),
        o("Ils sont toujours vrais", "Ils restent faillibles, comme les théories."),
        o("Ils n'ont aucun rapport avec l'expérience", "Ils y sont liés causalement : sans sensation, aucun jugement sur le monde."),
      ],
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["relativite"],
      type: "qcm",
      question: "Que ne montre PAS l'argument selon lequel on ne peut pas prouver que les sensations correspondent aux choses ?",
      options: [
        o("Que les sensations ne correspondent pas aux choses", "Il montre seulement qu'on ne peut pas prouver l'accord ; passer à « il n'y a pas d'accord » est un faux pas.", true),
        o("Qu'un accès aux choses indépendant des sens serait nécessaire pour la prouver", "C'est sa première prémisse."),
        o("Qu'on peut croire à la correspondance sans en avoir la certitude", "C'est sa conclusion."),
        o("Que l'accès indépendant, s'il existait, devrait à son tour être fondé", "C'est le renvoi au trilemme de Münchhausen."),
      ],
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["jugement", "relativite"],
      type: "formaliser",
      phrase: "Une sensation peut être incontestable pour celui qui l'éprouve sans être universelle.",
      dictionnaire: { p: "la sensation est incontestable pour celui qui l'éprouve", q: "la sensation est universelle" },
      attendue: "p ∧ ¬q",
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["principes"],
      type: "qcm",
      question: "Pourquoi le tiers exclu n'est-il pas dérivable de l'identité et de la non-contradiction seules ?",
      options: [
        o("Parce que la logique intuitionniste garde la non-contradiction sans prouver le tiers exclu", "Elle fournit le contre-exemple : le principe de non-contradiction s'y démontre, le tiers exclu non.", true),
        o("Parce que le tiers exclu est faux", "Il est valide en logique classique ; il n'est pas dérivable des deux autres pour une autre raison."),
        o("Parce que Parménide l'ignorait", "La question est logique, non historique."),
        o("Parce qu'il n'a aucun sens", "Il a un sens clair : de deux contradictoires, l'une est vraie."),
      ],
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["principes"],
      type: "prouvable-int",
      formule: "p ∨ ¬p",
      explication: "Le tiers exclu n'est pas prouvable en logique intuitionniste : il existe un modèle de Kripke où ni $p$ ni $¬p$ n'est forcé à l'état de départ.",
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["principes"],
      type: "prouvable-int",
      formule: "¬¬(p ∨ ¬p)",
      explication: "La double négation du tiers exclu est prouvable même en logique intuitionniste : nier le tiers exclu mène à la contradiction.",
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["donne"],
      type: "validite",
      consigne: "Soit $p$ : « le donné a un contenu propositionnel » et $q$ : « le donné fonde nos croyances empiriques ». Le dilemme « si le donné est propositionnel, il ne fonde pas ; s'il ne l'est pas, il ne fonde pas non plus ; donc il ne fonde pas » est-il valide ?",
      premisses: ["p → ¬q", "¬p → ¬q"],
      conclusion: "¬q",
      explication: "C'est une disjonction de cas : dans les deux cas, $q$ est faux. La forme est valide ; la discussion porte sur la vérité des prémisses (McDowell les conteste).",
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["apriori"],
      type: "equivalence",
      consigne: "Soit $p$ : « la connaissance est a priori » et $q$ : « elle est nécessaire ». Les phrases « si une connaissance est a priori, elle est nécessaire » et « si elle n'est pas nécessaire, elle n'est pas a priori » sont-elles équivalentes ?",
      a: "p → q",
      b: "¬q → ¬p",
      explication: "C'est la contraposition : les deux conditionnelles ont les mêmes valeurs de vérité. Kripke conteste la première, donc aussi la seconde.",
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["recurrence"],
      type: "validite",
      consigne: "Soit $p$ : « la récurrence se démontre par la logique seule », $q$ : « elle se vérifie par l'expérience », $r$ : « elle s'impose avec nécessité » et $s$ : « c'est un jugement synthétique a priori ». L'argument « ni $p$, ni $q$, et $r$ ; donc $s$ » est-il valide ?",
      premisses: ["¬p", "¬q", "r"],
      conclusion: "s",
      explication: "Non : il manque la prémisse cachée, d'inspiration kantienne : si un jugement nécessaire n'est ni logique ni empirique, il est synthétique a priori. Sans elle, $s$ peut être fausse alors que les trois prémisses sont vraies.",
    },
    {
      id: "e32",
      niveau: 4,
      notions: ["recurrence"],
      type: "qcm",
      question: "Qui, contre Poincaré, fonde l'arithmétique et la récurrence sur la logique ?",
      options: [
        o("Frege, Russell et Couturat", "Les logicistes définissent l'entier par la relation d'ancêtre du successeur : la récurrence devient une conséquence de la définition.", true),
        o("Poincaré lui-même", "Il soutient la thèse inverse."),
        o("Kant", "Il tient l'arithmétique pour synthétique a priori."),
        o("Quine", "Il conteste la distinction analytique/synthétique, et ne fonde pas l'arithmétique sur la logique en ce sens."),
      ],
    },
    {
      id: "e33",
      niveau: 4,
      notions: ["analytique"],
      type: "qcm",
      question: "Quelle conclusion Quine tire-t-il de l'argument de « Deux dogmes de l'empirisme » (1951) ?",
      options: [
        o("Il n'y a pas de frontière nette entre énoncés analytiques et synthétiques : tout énoncé est révisable dans le tout de la science", "L'analyticité, la synonymie et la définition forment un cercle ; le holisme efface la frontière du conceptuel et de l'empirique.", true),
        o("L'analyticité se définit sans cercle par la synonymie", "C'est justement ce que Quine nie."),
        o("Tous les énoncés mathématiques sont analytiques", "C'est la position de Frege et de Carnap, que Quine met en cause."),
        o("Il faut garder la distinction en la rebaptisant", "Quine conclut à son abandon, non à un changement de nom."),
      ],
    },
    {
      id: "e34",
      niveau: 4,
      notions: ["innee"],
      type: "validite",
      consigne: "Soit $p$ : « ce principe est inné » et $q$ : « tous le reconnaissent ». L'argument de Locke « si ce principe est inné, tous le reconnaissent ; or tous ne le reconnaissent pas ; donc il n'est pas inné » est-il valide ?",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      explication: "C'est un modus tollens, valide. Leibniz conteste la première prémisse : l'inné est virtuel, et le critère est la nécessité, non le consentement universel.",
    },
    {
      id: "e35",
      niveau: 4,
      notions: ["reminiscence"],
      type: "qcm",
      question: "Quelle prémisse du dilemme de Ménon Aristote rejette-t-il (*Seconds Analytiques*, I, 1) ?",
      options: [
        o("La première : on sait ce qu'on cherche ou on ne le sait pas, sans autre possibilité", "Il admet un savoir partiel préalable : on connaît l'universel avant le cas, ou l'on sait que la chose est avant de savoir ce qu'elle est.", true),
        o("La conclusion : le dilemme est une forme invalide", "La forme est valide ; c'est l'une de ses prémisses qui est contestable."),
        o("Aucune : il adopte la réminiscence de Platon", "Aristote refuse la préexistence : les principes viennent de la sensation, de la mémoire et de l'expérience (II, 19)."),
        o("Toutes : le dilemme est vide", "Il la tient pour mal posée sur un point précis, non pour vide."),
      ],
    },
    {
      id: "e36",
      niveau: 5,
      notions: ["apriori"],
      type: "qcm",
      question: "Pourquoi est-ce une faute de conclure de l'origine psychologique d'une idée à sa fausseté ?",
      options: [
        o("Parce que l'origine est une question de fait et la validité une question de droit : c'est la faute génétique", "Que l'idée de cause vienne de l'habitude, de la nature de l'esprit ou de l'évolution ne dit pas si l'on a le droit de l'appliquer au monde.", true),
        o("Parce que toutes les idées viennent de l'expérience", "Cette thèse est empiriste et ne répond pas à la question."),
        o("Parce que les idées n'ont pas d'origine", "Elles en ont : la querelle sur l'innéité est une querelle sur l'origine."),
        o("Parce que la validité dépend du nombre de gens qui croient l'idée", "Le nombre ne rend pas une idée valide ; la distinction fait/droit n'est pas un vote."),
      ],
    },
    {
      id: "e37",
      niveau: 5,
      notions: ["innee"],
      type: "qcm",
      question: "Que montrent les cas de Hume (l'habitude) et de Quine (le sens de la ressemblance) ?",
      options: [
        o("Que les empiristes peuvent admettre des mécanismes innés en refusant des contenus innés", "La querelle porte sur la richesse du fonds inné : simples capacités d'apprentissage, ou contenus déjà structurés ?", true),
        o("Que les empiristes sont devenus rationalistes", "Ils continuent de refuser les idées innées au sens de Descartes."),
        o("Que l'innéisme est réfuté", "L'existence de mécanismes innés ne réfute pas l'innéisme, elle déplace la question."),
        o("Que l'inné ne peut pas être étudié", "Ce n'est pas ce qui est en cause."),
      ],
    },
    {
      id: "e38",
      niveau: 5,
      notions: ["categories"],
      type: "qcm",
      question: "Quel est le statut des catégories chez Kant ?",
      options: [
        o("Ni des idées innées toutes faites ni des idées tirées de l'expérience : une épigenèse de la raison pure, ou acquisition originaire", "Ce qui est « inné » est le pouvoir (les formes de la sensibilité et de l'entendement), non des contenus.", true),
        o("Des idées innées au sens de Descartes", "Kant écarte l'innéisme des idées : les catégories ne sont pas des représentations déposées dans l'esprit."),
        o("Des abstractions tirées de l'expérience, comme chez Locke", "Elles sont a priori : elles rendent l'expérience possible."),
        o("Des conventions arbitraires du langage", "Ce serait la thèse conventionnaliste ; Kant leur attribue nécessité et universalité."),
      ],
    },
    {
      id: "e39",
      niveau: 5,
      notions: ["reminiscence", "innee"],
      type: "qcm",
      question: "Quelle objection empiriste vise l'étape « cette norme ne peut venir des sens » de l'argument du *Phédon* ?",
      options: [
        o("La norme d'égalité peut se former par abstraction à partir d'égalités approchées, sans qu'on la possède d'avance", "Le désaccord porte sur l'origine de la perfection du concept : idéalisation tirée de l'expérience, ou connaissance venue d'ailleurs.", true),
        o("L'esclave est guidé par les questions de Socrate", "C'est l'objection au *Ménon*, non au *Phédon*."),
        o("Le dialogue n'est pas de Platon", "Rien ne l'établit, et ce n'est pas une objection philosophique."),
        o("L'égalité n'existe nulle part", "Ce n'est pas l'objection : l'empiriste admet qu'il y a des égalités approchées."),
      ],
    },
    {
      id: "e40",
      niveau: 5,
      notions: ["donne"],
      type: "vraifaux",
      affirmation: "McDowell soutient que l'expérience doit être déjà conceptuelle pour que le monde puisse peser sur ce que nous pensons.",
      juste: true,
      pourquoi: "Il répond ainsi à la position de Davidson et au risque d'un cohérentisme qui tournerait à vide : si l'expérience n'était qu'une cause, le monde ne ferait aucune raison de croire.",
    },
  ],
};
