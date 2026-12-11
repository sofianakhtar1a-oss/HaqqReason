import type { Chapitre, Exercice } from "../../contenu/types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

export const justiceDroitsAppliquee: Chapitre = {
  id: "justice-droits-appliquee",
  titre: "Justice, droits, responsabilité et éthique appliquée",
  resume:
    "Fondation procédurale des normes (Rawls, éthique de la discussion, Habermas), universalité des droits de l'homme, pluralisme, bioéthique, éthique de la technique et de la science (Jonas), care.",
  notions: [
    { id: "sens-justice", nom: "Les sens de la justice : distributive, corrective, sociale ; les critères de répartition" },
    { id: "rawls-procedure", nom: "Contractualisme et procéduralisme ; position originelle et voile d'ignorance" },
    { id: "rawls-principes", nom: "Les deux principes de justice, la priorité lexicale et le maximin" },
    { id: "rawls-critiques", nom: "Priorité du juste sur le bien ; objections (Nozick, communautariens, Harsanyi, Sen) et libéralisme politique" },
    { id: "discussion", nom: "Éthique de la discussion : raison communicationnelle, principes D et U (Apel, Habermas)" },
    { id: "discussion-obj", nom: "Négociation et discussion ; objections ; décisionnisme ; « pourquoi être moral ? »" },
    { id: "droits-fondements", nom: "Les droits de l'homme : générations, fondements, droits « innés », argument pratique" },
    { id: "droits-universalite", nom: "Universalisme et relativisme culturel ; universalité de fait et de droit ; les droits en islam" },
    { id: "pluralisme", nom: "Pluralisme, jusnaturalisme et positivisme, éthos démocratique, neutralité, subsidiarité, politique et morale" },
    { id: "multiculturalisme", nom: "Multiculturalisme, reconnaissance, citoyenneté, ethnocentrisme et anomie" },
    { id: "bioethique", nom: "Naissance de l'éthique appliquée, définition de la bioéthique, pluralisme des principes, QALY, comités" },
    { id: "principisme", nom: "Le principisme (autonomie, bienfaisance, non-malfaisance, justice), spécification, pondération, critiques" },
    { id: "bioethique-islam", nom: "La bioéthique islamique : maqāṣid, maximes, début et fin de vie, dons d'organes, procréation" },
    { id: "responsabilite", nom: "La responsabilité : imputation et charge ; libre arbitre ; taklīf et capacité" },
    { id: "jonas", nom: "Jonas : impératif de responsabilité, heuristique de la peur, précaution et développement durable" },
    { id: "science-ethique", nom: "Science et valeurs : engagement, mondialisation, impératif technologique, éthique de l'ingénieur et des entreprises" },
    { id: "care", nom: "L'éthique du care (Gilligan, Tronto) et ses objections" },
    { id: "animaux", nom: "Considérabilité morale, agent et patient moral, éthique animale" },
  ],
  sections: [
    {
      id: "rawls",
      titre: "Rawls : voile d'ignorance et principes de justice",
      blocs: [
        {
          b: "p",
          t: "Les chapitres précédents ont demandé ce qu'est une action bonne ou un devoir. Celui-ci change d'objet : il s'agit de savoir ce qui rend **juste** un arrangement collectif (une constitution, un impôt, un système de santé) et de dire comment des normes peuvent être fondées sans qu'on s'accorde au préalable sur ce qu'est la vie bonne. L'éthique du juste (les obligations impartiales envers tous) et l'éthique du bien (les obligations partiales, liées à ce qu'on estime bon) ont été distinguées dans « Déontologie et conséquentialisme » ; la justice est le terrain où cette distinction pèse le plus lourd.",
        },
        { b: "h", t: "Les sens du mot « justice »" },
        {
          b: "p",
          t: "Le mot recouvre des choses différentes, et une partie des désaccords sur la justice vient de là. La tradition retient d'abord la division d'Aristote (*Éthique à Nicomaque*, livre V). Il distingue une justice **générale**, qui est la conformité aux lois, et une justice **particulière**, qui se divise elle-même en justice distributive et justice corrective.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Justice distributive", t: "Répartir honneurs, biens et charges d'une communauté selon une proportion : à chacun selon sa valeur (*axia*). Aristote la dit « géométrique », parce que le rapport des parts suit le rapport des mérites. Qui a quoi, et selon quel critère ?" },
            { titre: "Justice corrective", t: "Rétablir l'égalité rompue par un tort, dans les échanges volontaires comme dans les délits. Aristote la dit « arithmétique » : le juge ne regarde pas la valeur des personnes, seulement le gain et la perte. Les scolastiques l'appellent « commutative » (Thomas d'Aquin)." },
            { titre: "Justice sociale", t: "Terme moderne : corriger par des règles contraignantes des inégalités qu'on juge injustifiées, qu'elles soient naturelles ou fabriquées par la société. Elle déplace la question : non plus « qui mérite quoi ? » mais « quelle structure de base de la société est équitable ? »." },
            { titre: "Justice rétributive", t: "Proportionner la peine à la faute. Elle relève de la responsabilité (voir la section « Responsabilité et technique ») plus que de la répartition." },
          ],
        },
        {
          b: "p",
          t: "La répartition elle-même peut suivre plusieurs critères. Le logicien et philosophe belge Chaïm Perelman (*De la justice*, 1945) en dénombre six : à chacun la même chose, à chacun selon ses mérites, selon ses œuvres, selon ses besoins, selon son rang, selon ce que la loi lui attribue. Chacun est défendable, et ils se contredisent : donner à tous la même chose ignore les besoins, donner selon le rang ignore les mérites. Une théorie de la justice est avant tout un choix et une hiérarchie entre ces critères, et une raison de ce choix.",
        },
        {
          b: "rem",
          titre: "Dans la tradition islamique",
          t: [
            "Le Coran fait de l'équité (*qisṭ*, *ʿadl*) un commandement qui l'emporte sur l'intérêt, la parenté et la rancune :",
            "« كُونُوا۟ قَوَّٰمِينَ بِٱلْقِسْطِ شُهَدَآءَ لِلَّهِ وَلَوْ عَلَىٰٓ أَنفُسِكُمْ أَوِ ٱلْوَٰلِدَيْنِ وَٱلْأَقْرَبِينَ » — « Soyez fermement attachés à l'équité, témoins pour Allah, fût-ce contre vous-mêmes, vos père et mère ou vos proches » (Coran, 4:135, extrait).",
            "Le même mot arabe, *ʿadl*, désigne la vertu humaine de justice (reprise d'Aristote par Miskawayh, *Tahdhīb al-akhlāq*, et par Naṣīr al-Dīn al-Ṭūsī, *Akhlāq-i Nāṣirī*) et ce qu'on attend de Dieu, dont la justice est discutée en détail dans « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) ». Cette justice divine est un thème de théologie ; le chapitre présent traite de la justice entre humains.",
          ],
        },
        { b: "h", t: "Le contractualisme et la comparaison des positions" },
        {
          b: "p",
          t: "L'idée que la société juste est celle que des personnes libres accepteraient vient des théories du contrat social : Hobbes (*Léviathan*, 1651), Locke (*Second traité du gouvernement civil*, 1690), Rousseau (*Du contrat social*, 1762). Chacun imagine un état de nature d'où l'on sort par un accord. Rawls en retient l'outil et en change l'usage : il ne s'agit plus d'une origine historique, mais d'un test de ce qui est acceptable.",
        },
        {
          b: "ex",
          titre: "Comparer deux positions par les problèmes qu'elles laissent",
          t: "Le chapitre « L'acceptabilité rationnelle : vraisemblance et critère de préférence » donne une règle : une position est meilleure qu'une autre quand elle résout les problèmes que l'autre pose, sans en poser de plus graves. Appliquée à la politique, elle donne ceci. L'**État de droit** corrige en partie la partialité des jugements (nul n'est juge dans sa propre cause) et limite la domination des plus forts ; l'**état de nature** ne corrige ni l'un ni l'autre. L'État de droit garde pourtant des problèmes à lui (un État peut être partial lui aussi, et rien n'empêche la guerre entre États), que l'état de nature ne résout pas non plus. La comparaison est donc favorable à l'État de droit, sans le déclarer parfait.",
        },
        { b: "h", t: "Le procéduralisme : monologique et dialogique" },
        {
          b: "def",
          titre: "procéduralisme",
          t: [
            "Une théorie **procédurale** soutient que les normes valides sont celles qui résultent d'une procédure correcte, et non celles qui correspondent à un bien déjà connu ou à un ordre naturel des valeurs. La procédure tient lieu de fondement.",
            "Elle est **monologique** quand un seul sujet, placé dans des conditions d'impartialité, choisit les principes (Rawls). Elle est **dialogique** quand les principes ne valent que s'ils sont issus d'une discussion réelle entre les intéressés (Apel, Habermas : voir la section suivante). Les deux modèles visent le même but : faire exister l'universel dans le champ pratique et fonder le débat public sur l'éthique.",
          ],
        },
        { b: "h", t: "La position originelle et le voile d'ignorance" },
        {
          b: "histoire",
          titre: "John Rawls (1921-2002)",
          t: "Philosophe américain, professeur à Harvard. *A Theory of Justice* paraît en 1971 (*Théorie de la justice*, traduction de Catherine Audard, Seuil, 1987) et renouvelle la philosophie politique anglophone, alors dominée par l'utilitarisme. Rawls y reprend le contrat social et la morale kantienne. Ses ouvrages suivants infléchissent la théorie : *Political Liberalism* (1993), *The Law of Peoples* (1999), *Justice as Fairness: A Restatement* (2001).",
        },
        {
          b: "p",
          t: "Rawls demande quels principes choisiraient des personnes qui doivent fixer d'un seul acte collectif les droits et les devoirs de base ainsi que la répartition des avantages de la coopération sociale (*Théorie de la justice*, § 3). Pour que ce choix soit équitable, il les place dans une **position originelle**, situation hypothétique qui joue le rôle de l'état de nature, mais dont la définition est purement logique. Le dispositif central est le **voile d'ignorance**.",
        },
        {
          b: "def",
          titre: "voile d'ignorance",
          t: [
            "Dans la position originelle, les partenaires ignorent la place qu'ils occuperont dans la société : leur classe et leur fortune, leurs talents naturels, leur sexe et leur génération, et même leur conception du bien. Ils connaissent en revanche les faits généraux sur la société humaine (la rareté, la psychologie, les lois de l'économie).",
            "Le voile retire ce qui rendrait le choix partial. Comme chacun ignore son sort, chacun choisit pour tous : son intérêt personnel coïncide avec celui de n'importe qui. Cet effet fait le lien avec la procédure d'universalisation de Kant (voir « Déontologie et conséquentialisme »).",
          ],
        },
        {
          b: "p",
          t: "On appelle cette procédure **monologique** parce que le voile garde chaque partenaire dans la solitude de son calcul : il choisit pour lui, mais comme n'importe qui. Les partenaires sont de plus supposés **rationnels au sens instrumental** : chacun veut un maximum de ce que Rawls nomme les **biens premiers** (libertés fondamentales, chances, revenu et richesse, bases sociales du respect de soi), quel que soit son projet de vie. On ne suppose donc pas qu'ils sont moralement bien disposés. L'équité ne vient pas de leurs vertus, mais de la situation où ils choisissent.",
        },
        { b: "h", t: "L'argument de Rawls contre l'utilitarisme" },
        {
          b: "liste",
          num: true,
          items: [
            "Sous le voile d'ignorance, des personnes rationnelles qui ignorent leur place choisiraient des principes qui protègent contre le pire sort possible.",
            "L'utilitarisme maximise la somme (ou la moyenne) des satisfactions ; il peut donc sacrifier une minorité si le total y gagne.",
            "Chaque partenaire peut se retrouver dans la minorité sacrifiée, et rien ne l'en protège.",
            "Donc ils rejetteraient l'utilitarisme et choisiraient les deux principes de justice.",
          ],
        },
        {
          b: "p",
          t: "La prémisse de fond est kantienne : la dignité de la personne tient à sa capacité morale (sa nature raisonnable), et non à sa recherche du bonheur (sa nature sensible). Rawls reproche aussi à l'utilitarisme de ne pas prendre au sérieux la **séparation des personnes** : il traite la société comme une seule personne qui arbitre entre ses satisfactions, alors que la souffrance de l'un n'est pas compensée par le plaisir d'un autre. L'utilitarisme agrège les conceptions du bien dans un calcul unique ; il ne peut donc rendre raison du fait que les personnes diffèrent par leurs préférences. Cette objection est présentée dans « Déontologie et conséquentialisme » ; on retient ici qu'elle donne sa motivation à la procédure.",
        },
        { b: "h", t: "Les deux principes de justice" },
        {
          b: "p",
          t: "Selon Rawls, les partenaires choisiraient deux principes, dans cet ordre de priorité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Principe des libertés égales", t: "Chaque personne a un droit égal au système le plus étendu de libertés de base égales pour tous qui soit compatible avec le même système pour les autres. Il s'agit des libertés de conscience, d'expression, de réunion, de participation politique, de la protection de la personne et de la propriété personnelle. Rawls le dit parfois « l'impératif catégorique de la démocratie formelle »." },
            { titre: "2a. Égalité équitable des chances", t: "Les inégalités sociales et économiques ne sont admises que si elles sont attachées à des fonctions et des positions ouvertes à tous dans des conditions d'égalité équitable des chances. Il ne suffit pas qu'il n'y ait pas de barrière légale : l'éducation et la santé doivent compenser les handicaps de départ." },
            { titre: "2b. Principe de différence", t: "Ces inégalités doivent en outre être à l'avantage de chacun, et en pratique au plus grand bénéfice des membres les plus défavorisés de la société. Une inégalité qui ne profite pas au dernier échelon est injuste." },
          ],
        },
        {
          b: "p",
          t: "Les principes sont ordonnés par une **priorité lexicale** : le premier passe avant le deuxième, et 2a avant 2b. « Lexicale » veut dire que l'on n'échange jamais un peu de l'un contre beaucoup de l'autre, comme l'ordre des mots dans un dictionnaire : on ne regarde la deuxième lettre qu'à égalité de la première. Les libertés fondamentales ne se marchandent donc pas contre des avantages économiques, et l'égalité des chances ne se sacrifie pas non plus pour améliorer le sort des plus pauvres. La numérotation varie un peu d'un ouvrage de Rawls à l'autre (la source de ce chapitre note 2a pour l'égalité des chances et 2b pour la différence, ce qui suit l'ordre de priorité) ; c'est l'ordre qui compte.",
        },
        { b: "h", t: "La règle du maximin" },
        {
          b: "def",
          titre: "maximin",
          t: "Le **maximin** (maximum des minima) est une règle de décision : parmi plusieurs options, choisir celle dont le *pire résultat* est le meilleur. Rawls la juge rationnelle quand on ne peut pas calculer les probabilités des différents états du monde, quand on tient fortement à une garantie minimale, et quand les autres options peuvent produire des résultats inacceptables. Catherine Audard la résume ainsi : c'est la règle de qui planifierait une société où son pire ennemi lui assignerait sa place.",
        },
        {
          b: "ex",
          titre: "Un maximin chiffré",
          t: [
            "Trois organisations sociales (A, B, C) donnent aux trois positions possibles dans la société (haute, moyenne, basse) les gains suivants, en unités de biens premiers.",
            "A : 15 pour la position haute, 9 pour la moyenne, 1 pour la basse. B : 10, 7, 6. C : 8, 7, 5.",
            "Le pire résultat de A est 1, de B est 6, de C est 5. Le **maximin choisit B**, dont le minimum (6) est le plus élevé. Une règle utilitariste (somme des gains, ou moyenne si les positions sont également probables) choisirait A (25 contre 23 pour B et 20 pour C). Le voile d'ignorance produit donc B, à l'inverse de la maximisation du total.",
          ],
        },
        {
          b: "piege",
          titre: "Maximin et principe de différence ne sont pas la même chose",
          t: "Le maximin est une règle de **décision** (comment choisir quand on est dans l'incertitude) ; le principe de différence est un principe de **justice** (comment répartir). Rawls s'appuie sur la première pour justifier le second dans la position originelle, mais il ne les identifie pas. Le principe de différence vaut pour la structure de base de la société, non pour toutes les décisions de la vie.",
        },
        {
          b: "p",
          t: "Le principe de différence prolonge, selon Rawls, l'idée de traiter les personnes comme des fins et jamais seulement comme des moyens : il refuse d'imposer aux plus défavorisés des perspectives de vie plus limitées au nom des attentes plus élevées des autres. Il ne laisse pas le hasard des dons naturels et des naissances régler la répartition des pouvoirs et des avantages, et favorise le respect mutuel et le respect de soi. Paul Ricœur lit dans ce raisonnement, qui adopte le point de vue du plus défavorisé, une reprise formalisée de la règle d'or (voir « Bonheur, sagesse et vertus », section sur Ricœur, et « Déontologie et conséquentialisme »).",
        },
        { b: "h", t: "La priorité du juste sur le bien" },
        {
          b: "p",
          t: "Rawls appelle **téléologique** toute théorie qui définit d'abord le bien, puis le juste comme ce qui maximise le bien (*Théorie de la justice*, p. 50 de l'édition de 1971) ; l'utilitarisme en est l'exemple le plus abouti. Il appelle **déontologique** toute théorie qui ne fait pas cela (l'usage des mots est différent de celui qui est rappelé dans « Déontologie et conséquentialisme »). Les théories téléologiques séduisent parce qu'elles semblent incarner la rationalité : il est naturel de définir la rationalité comme maximisation, et la morale comme maximisation du bien. Rawls leur oppose deux objections.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Elles ne donnent pas de valeur intrinsèque aux droits de la personne : si la privation de liberté de quelques-uns satisfait davantage la société prise comme un tout, rien ne l'interdit.",
            "Dans des démocraties pluralistes, où les conceptions du bien diffèrent, elles sont impuissantes à fonder un accord sur la justice, puisqu'elles supposent résolu ce qui est précisément en désaccord.",
          ],
        },
        {
          b: "p",
          t: "La justice comme équité met donc entre parenthèses les conceptions du bien. Les partenaires ne s'accordent pas sur ce qui est bien ; ils s'accordent sur la forme acceptable de répartition des moyens qui permet à chacun de poursuivre son bien. La **priorité du juste sur le bien** signifie que les libertés égales limitent les manières de rechercher le bien. La liberté n'est pas un bien parmi d'autres, mais un droit lié à la dignité et soustrait à toute transaction. Rawls se range, avec Nozick et Dworkin, parmi ceux qui reconnaissent aux individus des droits contre le conséquentialisme.",
        },
        {
          b: "p",
          t: "Cette conception repose sur une autre idée de la rationalité pratique. La rationalité des valeurs n'est pas réductible à la rationalité instrumentale (choisir les meilleurs moyens pour une fin donnée) que suppose l'utilitarisme : le raisonnable (équitable, acceptable pour tous) encadre le rationnel (avantageux pour soi). Le même thème, avec une procédure différente, est au cœur de la section suivante.",
        },
        { b: "h", t: "Critiques et révisions" },
        {
          b: "cartes",
          items: [
            { titre: "Nozick : la justice comme droit de propriété", t: "Robert Nozick (*Anarchie, État et utopie*, 1974) soutient qu'une distribution est juste si elle résulte de transferts libres à partir d'une acquisition juste, quelle que soit la forme du résultat. Redistribuer par l'impôt revient à traiter les gens comme des moyens. Rawls aussi défend des droits contre le calcul ; la différence tient à l'étendue de ces droits." },
            { titre: "Les communautariens", t: "Michael Sandel (*Le libéralisme et les limites de la justice*, 1982), Alasdair MacIntyre (*Après la vertu*, 1981), Charles Taylor, Michael Walzer (*Sphères de justice*, 1983) objectent que le voile suppose un moi « désengagé », sans attaches, alors que nos identités se forment dans des communautés et que les biens sociaux ont des significations propres à chaque société." },
            { titre: "Harsanyi : l'utilité moyenne", t: "John Harsanyi (1953, 1975) soutient que, sous un voile d'ignorance, des personnes rationnelles maximiseraient l'utilité espérée, c'est-à-dire la moyenne, non le minimum : le maximin serait trop prudent, et il condamnerait à refuser tout pari avantageux." },
            { titre: "Sen : les capacités", t: "Amartya Sen (*L'idée de justice*, 2009) objecte qu'on peut comparer des situations plus ou moins injustes sans une société parfaitement juste en tête, et que les biens premiers mesurent mal l'avantage réel : ce qui compte est ce que les personnes sont capables de faire et d'être (capabilités)." },
            { titre: "Critiques féministes", t: "Susan Okin (*Justice, genre et famille*, 1989) montre que la théorie laisse hors de son champ la famille, où se joue une part des inégalités entre les sexes. Cette objection rejoint l'éthique du care (voir la dernière section)." },
          ],
        },
        {
          b: "p",
          t: "Rawls a lui-même révisé sa théorie. Dans *Libéralisme politique* (1993), il admet que sa théorie initiale, fondée sur une doctrine kantienne complète, ne peut être acceptée par tous dans une société pluraliste. Il la présente alors comme une conception **politique** de la justice, neutre entre les doctrines compréhensives raisonnables (religieuses, philosophiques, morales), qui peut être l'objet d'un **consensus par recoupement** : chaque doctrine y parvient par ses propres raisons. Il distingue le **fait du pluralisme raisonnable** (le désaccord durable sur le bien n'est pas un défaut de la raison, mais son résultat normal) et la **raison publique**, dont les arguments doivent pouvoir être reçus par tous les citoyens. Ce tournant est examiné dans la section « Pluralisme, démocratie, multiculturalisme ».",
        },
        {
          b: "retenir",
          t: [
            "La justice a plusieurs sens (distributive, corrective, sociale) et plusieurs critères de répartition (Perelman) ; une théorie choisit et hiérarchise.",
            "Rawls (1971) : dans la position originelle, sous le voile d'ignorance, des partenaires rationnels et désintéressés choisissent deux principes : libertés égales (prioritaires), puis égalité équitable des chances et principe de différence.",
            "Le maximin (choisir l'option dont le pire résultat est le meilleur) soutient le principe de différence ; il diffère d'une maximisation de la moyenne ou du total (Harsanyi, utilitarisme).",
            "Le procéduralisme de Rawls est monologique : chacun choisit seul, mais comme n'importe qui. La priorité du juste sur le bien soustrait les droits à la transaction.",
            "Objections : Nozick (propriété), communautariens (le moi désengagé), Sen (capacités), Okin (famille). Rawls reformule sa théorie comme conception politique avec consensus par recoupement.",
          ],
        },
      ],
    },
    {
      id: "discussion",
      titre: "Éthique de la discussion et démonstration dialectique",
      blocs: [
        {
          b: "p",
          t: "Rawls fait choisir les principes à un sujet seul, voilé d'ignorance. Karl-Otto Apel (1922-2017) et Jürgen Habermas (né en 1929) jugent que ce montage reste prisonnier d'un modèle de la raison où le sujet délibère dans son coin. Ils proposent un autre procéduralisme, **dialogique** : une norme n'est valable que si ceux qu'elle concerne peuvent l'accepter à l'issue d'une discussion réelle. Leur **éthique de la discussion** (*Diskursethik*) répond à une question qui précède toute théorie normative : une raison pratique est-elle possible, c'est-à-dire peut-on connaître rationnellement ce qui est bien ou mal, et pas seulement l'éprouver ?",
        },
        {
          b: "histoire",
          titre: "Repères",
          t: "Apel : *La transformation de la philosophie* (1973), puis *Discussion et responsabilité* (*Diskurs und Verantwortung*, 1988 ; traduction française 1996). Habermas : *Théorie de l'agir communicationnel* (1981 ; traduction française 1987), *Morale et communication* (1983), *De l'éthique de la discussion* (1991), *Droit et démocratie* (*Faktizität und Geltung*, 1992), *L'intégration républicaine* (1996). Les pages citées dans les cours français renvoient aux traductions du Cerf et de Fayard.",
        },
        { b: "h", t: "Contre la séparation des faits et des valeurs : une raison élargie" },
        {
          b: "p",
          t: "Le préjugé selon lequel les jugements de valeur ne sont ni vrais ni faux, et la morale donc non rationnelle, vient, selon les deux auteurs, d'une conception étroite de la raison : la raison **instrumentale**, qui calcule les moyens d'une fin donnée. Les non-cognitivistes (voir « Métaéthique, valeurs et faits ») en tirent que les normes expriment des attitudes, au mieux. Cette position porte le nom d'**anticognitivisme** chez les juristes (Michel Troper l'emploie) : il n'y aurait pas de connaissance de ce qui doit être. Habermas la conteste en rouvrant la raison au langage. Il distingue deux orientations internes de l'agir : l'**agir stratégique** ou instrumental, qui cherche à influencer autrui comme on manipule une chose, et l'**agir communicationnel**, qui cherche l'entente par l'échange de raisons. La formule du cours est que « la raison est assise dans le langage » : chaque acte de parole sérieux engage des prétentions à la validité qu'on peut critiquer et défendre (voir « La prétention à la validité et à l'universalité »). La raison est donc d'abord communicationnelle (le *logos* du dialogue), avant d'être calculante (la *ratio* qui compte).",
        },
        {
          b: "rem",
          titre: "Une thèse plus générale : justifier ses jugements de valeur",
          t: "Panis défend, dans *La démonstration dialectique*, que la démonstration dialectique s'applique à tous les domaines : sciences formelles et de la nature, sciences humaines, métaphysique, éthique, critique d'art. Les énoncés normatifs ne sont donc pas nécessairement arbitraires : ils se justifient, selon les critères propres à leur domaine, comme les énoncés descriptifs, et il n'y a pas lieu de réserver les mots « connaissance », « savoir », « validité » aux sciences de la nature. Il s'appuie sur Stephen Toulmin (*Les usages de l'argumentation*, 1958), pour qui la structure des arguments est la même dans tous les champs (le droit, la morale, l'esthétique n'ont pas moins de raisons que les mathématiques), sur Hilary Putnam (*Raison, vérité et histoire*, 1981, qui conteste la dichotomie des faits et des valeurs) et sur Apel. Cette thèse est prudente : elle ne dit pas que la morale est démontrable comme un théorème, mais qu'elle est discutable avec des raisons.",
        },
        {
          b: "ex",
          titre: "Habermas et la démonstration par comparaison de théories",
          t: "Dans le premier chapitre de *L'intégration républicaine* (1996), consacré au contenu cognitif de la morale, Habermas justifie le point de vue moral impartial sans le déduire d'un axiome : il montre ce que chaque théorie apporte et ce qui lui manque (l'utilitarisme, la morale kantienne, la philosophie morale écossaise, le contractualisme, mais aussi Allan Gibbard et Ernst Tugendhat), puis conclut que le point de vue impartial est ce qui tient compte de leurs apports sans leurs insuffisances. Panis y voit une démonstration dialectique moderne : une position est justifiée parce qu'elle est celle qui survit à la comparaison. Le principe de cette méthode est exposé dans « La démonstration dialectique et la rationalité ».",
        },
        { b: "h", t: "Justifier une norme : la communauté idéale de discussion" },
        {
          b: "p",
          t: "Pour Apel, nos prétentions à la validité ne sont fondées que si elles peuvent recueillir l'assentiment d'une **communauté illimitée et idéale de communication** (formule de Cusset, *L'espoir de la discussion*, 2001, rapportée dans le cours). Cette communauté n'existe nulle part : c'est une idée régulatrice, que l'on suppose déjà en argumentant. Quiconque argumente est obligé de présupposer qu'il cherche à convaincre autrui par de bonnes raisons, que chacun a un accès égal à la parole, qu'on ne contraint personne et que le meilleur argument l'emporte. Contester ces présuppositions en discutant, c'est tomber dans une **contradiction performative** : on utilise ce qu'on nie. L'argument de fondation est donc réflexif (voir « La démonstration dialectique et la rationalité », section sur le cercle), non déductif.",
        },
        {
          b: "def",
          titre: "discussion et négociation",
          t: [
            "La **discussion** (ou argumentation pratique) vise un accord sur *le meilleur argument*, idéalement valable pour tous.",
            "La **négociation** (un des types de dialogue du chapitre « Dialogue et dialectique ») vise un compromis entre intérêts particuliers : chacun cède pour obtenir autre chose, et la force relative des parties pèse sur le résultat. Un accord obtenu par marchandage peut être utile, il n'est pas pour autant une norme valide au sens de l'éthique de la discussion. Habermas reprendra la distinction dans *Droit et démocratie* : le droit démocratique combine négociations équitables et discussions morales.",
          ],
        },
        { b: "h", t: "Les principes D et U" },
        {
          b: "def",
          titre: "principe D (discussion)",
          t: "Seules peuvent prétendre à la validité les normes susceptibles de rencontrer l'adhésion de tous les intéressés, en tant que participants à une discussion pratique (Habermas, *Morale et communication*, 1983). Ce principe énonce la procédure de formation impartiale de la volonté, accessible aux sociétés modernes.",
        },
        {
          b: "def",
          titre: "principe U (universalisation)",
          t: "Une norme est valable si les conséquences et les effets secondaires prévisibles de son observation universelle, pour la satisfaction des intérêts de chacun, peuvent être acceptés sans contrainte par toutes les personnes concernées. U traduit en termes de discussion l'exigence kantienne d'universalisation (voir « Déontologie et conséquentialisme »).",
        },
        {
          b: "p",
          t: "Deux exigences sont enfermées dans U. L'une est **conséquentialiste** : considérer les intérêts de tous ceux qu'affecterait la norme, ce qui excède l'héritage de Kant, pour qui seule la forme de la maxime comptait. L'autre est **dialogale** : prendre en compte le jugement de tous sur l'acceptabilité de ces conséquences. La seconde est la plus neuve. Habermas insiste : il ne suffit pas qu'un individu se demande, après réflexion, s'il pourrait adhérer à une norme, ni même que chacun le fasse dans son coin et qu'on additionne les suffrages. Il faut une argumentation **réelle**, à laquelle les concernés participent ensemble : seul un processus intersubjectif d'entente permet de savoir qu'on est parvenu en commun à une conviction. C'est ce qui sépare son procéduralisme de celui de Rawls (et de Kant), qu'il qualifie de monologique.",
        },
        {
          b: "p",
          t: "On peut montrer la forme logique de U sur un cas simplifié à trois personnes concernées. Quand l'ensemble des concernés est fini, le quantificateur universel (*pour tout x concerné, x peut accepter…*) se réduit à une conjonction. Notons $p$ : « Ali peut accepter les conséquences prévisibles de l'observance universelle de la norme », $q$ la même chose pour Zoé et $r$ pour Yanis, et $s$ : « la norme est valable ».",
        },
        {
          b: "formule",
          f: "s ↔ (p ∧ q ∧ r)",
          legende: "Le principe U, pour trois concernés : la norme est valable si et seulement si chacun peut en accepter les conséquences. Il suffit qu'un seul refuse, pour de bonnes raisons, pour que la norme ne soit pas valable. Pour un nombre quelconque de concernés, on écrirait un énoncé quantifié (*pour tout x : si x est concerné, x peut accepter…*), dont la logique est celle du premier ordre.",
        },
        {
          b: "p",
          t: "Cette forme ne dit pas encore *comment* on saura que chacun accepte : c'est la discussion réelle qui le dit. Elle ne livre pas non plus le **contenu** de la morale. Les normes existent déjà, dans le monde vécu ; l'éthique de la discussion ne les produit pas, elle fournit le critère (U) qui permet de dire si une norme est valide. C'est aussi pourquoi les règles du dialogue, étudiées dans « Dialogue et dialectique » (logique de l'argumentation), prennent un sens moral : l'engagement, la charge de la preuve et la sincérité sont, pour Apel et Habermas, des présuppositions morales de toute argumentation, et non seulement des règles de méthode.",
        },
        { b: "h", t: "Objections" },
        {
          b: "p",
          t: "L'éthique de la discussion a suscité une littérature considérable. On retient quatre objections, avec ce qu'on peut leur répondre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Des conditions idéales", t: "Les conditions de la discussion sont si exigeantes (égalité, absence de contrainte, sincérité) qu'aucune discussion réelle ne les remplit ; et on ne discute pas avec qui nie les principes de la discussion (*contra negantem principia non est disputandum*, adage scolastique plus ancien que Schopenhauer, qui le cite dans *L'art d'avoir toujours raison*, et dont Aristote avait déjà le sens à propos du principe de non-contradiction, *Métaphysique*, Γ). Réponse : l'idéal est régulateur, il sert à mesurer l'écart des discussions réelles ; et celui qui nie ces principes les emploie en le faisant (contradiction performative)." },
            { titre: "2. Existence et justification des normes", t: "Les normes sont déjà là, vécues, avant toute discussion : les justifier est autre chose que les faire exister. Réponse : la distinction est juste, mais on ne doit pas l'exagérer. Une norme n'existe socialement que si elle est acceptée par ceux à qui elle s'adresse : son existence appelle sa justification et montre déjà un début de reconnaissance." },
            { titre: "3. Là où la discussion est impossible", t: "La morale s'impose d'autant plus que la violence a réduit la raison au silence. Face à un persécuteur qui ne discute pas, que vaut une morale de la discussion ? Réponse : l'éthique de la discussion fournit un critère de validité, non l'unique source de l'exigence morale, qui demeure une affaire de conscience quand la communication est rompue." },
            { titre: "4. Pourquoi être moral ?", t: "On ne peut démontrer à quelqu'un la « volonté bonne » : aucun argument ne contraint à transformer l'idée du devoir en décision d'agir (Apel, *Discussion et responsabilité*). Il faut distinguer la question *existentielle* (pourquoi me décider à agir moralement ?), à laquelle une théorie répond mal, et la question *métaéthique* du fondement (qu'est-ce qui rend une norme valide ?), qui est celle de l'éthique de la discussion." },
          ],
        },
        { b: "h", t: "Le décisionnisme" },
        {
          b: "def",
          titre: "décisionnisme moral",
          t: "Le **décisionnisme** soutient que la valeur d'une norme repose, en dernière instance, sur une décision sans arbitrage rationnel : au bout du compte, choisir une norme est affaire de décision, non de raison. On le rattache à Max Weber (la « guerre des dieux » entre valeurs irréconciliables, mentionnée dans « Métaéthique, valeurs et faits ») et, en philosophie du droit et de la politique, à Carl Schmitt. En théorie de la connaissance, Hans Albert en donne une version : le **trilemme de Münchhausen** (régression à l'infini, cercle, arrêt dogmatique) interdit toute fondation dernière, si bien que le rationaliste lui-même doit faire une décision pour la raison (voir « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve »).",
        },
        {
          b: "p",
          t: "Apel et Habermas répondent que le décisionnisme se contredit : celui qui argumente en sa faveur prétend à la validité de son argument, donc présuppose ce qu'il nie. L'objection de Hans Albert vise la fondation *dernière* ; Apel soutient que la réflexion sur les présuppositions inévitables de l'argumentation est une autre sorte de fondation, qui n'est ni déduction ni dogme. Leurs adversaires répondent que cette sorte de fondation reste, elle aussi, discutable ; la discussion se poursuit dans « La prétention à la validité et à l'universalité ».",
        },
        {
          b: "piege",
          titre: "Ne confonds pas l'accord de fait et la validité",
          t: "L'éthique de la discussion ne dit pas qu'une norme est valide parce que tous y consentent dans les faits, ni parce que la majorité l'a votée. Elle dit qu'une norme est valide si elle *pourrait* recueillir l'accord de tous dans une discussion respectant les conditions de l'argumentation. Un consensus obtenu par la peur ou le conformisme ne vaut rien. La section « Droits de l'homme : universalité et relativisme » en tire une conséquence pour les droits.",
        },
        {
          b: "retenir",
          t: [
            "Apel et Habermas proposent un procéduralisme dialogique : une norme est valide si elle est acceptable par tous les concernés dans une discussion pratique (principe D) et si ses conséquences prévisibles peuvent être acceptées par chacun (principe U).",
            "Ils fondent cette éthique sur les présuppositions de l'argumentation, et défendent une raison communicationnelle contre la seule raison instrumentale.",
            "La discussion se distingue de la négociation (compromis d'intérêts) ; U contient une exigence conséquentialiste et une exigence dialogale.",
            "Objections : conditions idéales, distinction entre existence et justification, impuissance face à la violence, question « pourquoi être moral ? » ; le décisionnisme y répond par une décision sans raison, que les deux auteurs jugent autocontradictoire.",
          ],
        },
      ],
    },
    {
      id: "droits",
      titre: "Droits de l'homme : universalité et relativisme",
      blocs: [
        {
          b: "p",
          t: "Les droits de l'homme sont l'un des principaux acquis normatifs de la modernité politique, et l'un des plus discutés. Deux questions s'y mêlent. La première est **normative** : sur quoi repose leur validité ? La seconde est **comparative** : valent-ils pour tout être humain, partout, ou seulement dans la culture qui les a formulés ? Cette section expose ce qu'ils sont, les fondements proposés, l'argument pratique en faveur de leur caractère non provisoire, puis le débat entre universalisme et relativisme, avec la place de la tradition islamique.",
        },
        {
          b: "histoire",
          titre: "Des déclarations au droit international",
          t: "Les droits naturels sont formulés au XVIIe siècle (Locke) puis proclamés dans la Déclaration d'indépendance américaine (1776) et la Déclaration des droits de l'homme et du citoyen (1789). La Déclaration universelle des droits de l'homme est adoptée par l'Assemblée générale des Nations unies le 10 décembre 1948, à Paris (résolution 217 A), après la Seconde Guerre mondiale ; sa rédaction fut présidée par Eleanor Roosevelt, avec René Cassin, le Libanais Charles Malik et le Chinois Peng-chun Chang entre autres. Deux pactes de 1966 (droits civils et politiques ; droits économiques, sociaux et culturels), entrés en vigueur en 1976, lui donnent force obligatoire entre États qui les ratifient. La conférence de Vienne (1993) proclame les droits « universels, indissociables, interdépendants et intimement liés ».",
        },
        { b: "h", t: "La liste, les générations, les conflits" },
        {
          b: "p",
          t: "On range souvent les droits en **trois générations**, d'après la classification proposée par le juriste Karel Vasak en 1979. Les droits **civils et politiques** (liberté de conscience, procès équitable, vote) limitent le pouvoir de l'État. Les droits **économiques, sociaux et culturels** (travail, santé, éducation) obligent l'État à agir. Les droits de **solidarité** (paix, environnement, développement), qu'on discute depuis les années 1970 et 1980, supposent la coopération de tous. Le classement suggère un progrès, mais il cache des tensions.",
        },
        {
          b: "liste",
          items: [
            "Quand deux droits entrent en conflit (liberté d'expression et protection de la dignité, droit de propriété et droit au logement), qui tranche et selon quelle hiérarchie ?",
            "Les droits civils sont parfois menacés par l'État lui-même, quand il agit au nom des droits sociaux.",
            "La liste est-elle close ? Faut-il compter le droit au développement ou le droit à un environnement sain parmi les droits fondamentaux (c'est le cas de la Charte française de l'environnement, 2004), ou les réserver à des politiques publiques ?",
          ],
        },
        {
          b: "rem",
          titre: "Une théorie insuffisante qu'on accepte",
          t: "Les défenseurs des droits de l'homme les jugent eux-mêmes insuffisants : aucune théorie de la démocratie ne fait l'unanimité, et la liste des droits, leur ordre, leur fondement restent débattus (Kervégan, Haarscher, Lebreton, cités par Panis). C'est un exemple de ce que le chapitre « L'acceptabilité rationnelle : vraisemblance et critère de préférence » appelle une position acceptée tout en la sachant imparfaite : on l'adopte parce qu'on n'en connaît pas de meilleure, non parce qu'elle serait sans problème.",
        },
        { b: "h", t: "Sur quoi fonder les droits ?" },
        {
          b: "cartes",
          items: [
            { titre: "Le droit naturel", t: "Les droits viennent de la nature humaine ou de la volonté du Créateur et précèdent toute loi (Locke : vie, liberté, biens). Objection : l'accord manque sur ce qu'est la nature humaine, et la nature ne dicte pas de droits." },
            { titre: "La dignité (Kant)", t: "Toute personne a une valeur sans prix, parce qu'elle est une fin et jamais seulement un moyen (voir « Déontologie et conséquentialisme »). Les droits expriment ce respect. La dignité de la personne peut aussi se dire dans un registre métaphysique : J. Alphonse (*Vocabulaire de métaphysique moderne*, 2004) tient la personne pour une fin irremplaçable, dont le corps, le mental et l'esprit sont les moyens, et refuse d'en faire un moyen de l'Être suprême." },
            { titre: "Le scepticisme utilitariste", t: "Bentham, dans les *Sophismes anarchiques* (écrits en 1795-1796), qualifie les droits naturels et imprescriptibles de non-sens rhétorique (« non-sens sur des échasses »). Les droits ne sont que des instruments juridiques utiles : le calcul d'utilité les justifie ou non." },
            { titre: "La critique marxiste", t: "Marx (*La Question juive*, 1843-1844) voit dans les droits de l'homme les droits de l'individu séparé de la communauté, c'est-à-dire du membre de la société bourgeoise : ils protègent la propriété et masquent l'inégalité réelle." },
            { titre: "Arendt : le droit d'avoir des droits", t: "Hannah Arendt (*Les origines du totalitarisme*, 1951) observe que les apatrides du XXe siècle, qui n'avaient que leur humanité, n'ont pas été protégés : les droits « de l'homme » ne valent que s'ils sont garantis par une appartenance politique. Il faut d'abord le droit d'appartenir à une communauté qui garantit des droits." },
            { titre: "Le pragmatisme (Rorty, Frydman)", t: "Richard Rorty (« Droits de l'homme, rationalité et sentimentalité », 1993) renonce à les fonder en raison : on les étend par l'éducation sentimentale, en apprenant à voir en autrui un des nôtres. Une approche pragmatiste cherche une voie entre le jusnaturalisme et le positivisme (voir la section suivante). Une auteure contemporaine propose d'émanciper la philosophie des droits humains du jusnaturalisme, en les pensant dans une **ontologie relationnelle** plutôt que sur une nature humaine fixe." },
          ],
        },
        { b: "h", t: "« Innés », ou non révisables ?" },
        {
          b: "p",
          t: "Quand on dit que les droits de l'homme sont « innés » ou « inaliénables », que veut-on dire ? Habermas (*L'intégration républicaine*, 1996 ; *La paix perpétuelle*, 1996) soutient que l'adjectif ne sert pas à les ancrer dogmatiquement dans une nature humaine, mais à les soustraire à la révision ordinaire du droit positif : ils ne sont pas à la disposition du législateur. Il s'agit d'une réserve rhétorique, destinée à prévenir un malentendu positiviste. Elle ne les met pas à l'abri du sort de tout droit positif : ils peuvent être modifiés ou, après un changement de régime, invalidés. Les défenseurs des droits de l'homme prétendent à leur application **universelle** sans affirmer leur **incontestabilité**. La différence compte : une norme peut s'appliquer à tous sans que sa validité soit établie une fois pour toutes (voir « Finitude cognitive et faillibilisme »).",
        },
        { b: "h", t: "Un argument pratique : pourquoi des normes non seulement hypothétiques ?" },
        {
          b: "p",
          t: "Panis, reprenant Hösle et Habermas, examine un argument en faveur de l'universalité des normes qui ne passe pas par la logique, mais par les conséquences (voir « La prétention à la validité et à l'universalité » et « Finitude cognitive et faillibilisme », qui donnent le contexte épistémologique). Il vaut la peine de le reconstruire du point de vue de la morale et du droit.",
        },
        {
          b: "p",
          t: "**L'argument moral.** Si toute croyance n'est qu'hypothétique, toute croyance est révisable, y compris le jugement sur les crimes de masse. Or il est moralement inacceptable de tenir pour révisable la qualification de crime contre l'humanité : douter de ce jugement nierait les victimes et priverait les générations futures d'un enseignement. Donc certaines prétentions doivent être tenues pour non hypothétiques. Panis rapporte que le philosophe Marcel Conche voit dans Auschwitz la limite du scepticisme en morale et en politique. Hume est cité dans ce contexte comme repoussoir : dans le *Traité de la nature humaine* (II, 3, 3), il affirme qu'il n'est pas contraire à la **raison** de préférer la ruine du monde entier à une égratignure de son doigt. Sa thèse porte sur la raison et les passions : ce n'est pas la raison qui meut, ni qui condamne ; la désapprobation morale vient du sentiment. Elle n'a donc pas la même portée que dans l'usage qu'en fait Panis, où elle illustre le prix d'un cynisme qui ôterait toute justification absolue.",
        },
        {
          b: "p",
          t: "**L'argument politique.** Si les normes publiques ne sont que provisoires, au sens où elles ne vaudraient pas mieux que leur contraire, leur remise en cause est aussi légitime que leur acceptation, ce qui entraîne l'instabilité et appelle un remède autoritaire. Le raisonnement, soutenu par Hösle, a la forme d'un enchaînement :",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r"],
          conclusion: "p → r",
          legende: "$p$ : « les normes publiques sont seulement hypothétiques, c'est-à-dire équivalentes à n'importe quelle autre » ; $q$ : « leur remise en cause est aussi légitime que leur acceptation » ; $r$ : « le régime est instable et ne se stabilise que par l'arbitraire ». La forme est valide (syllogisme hypothétique) ; le débat porte sur les prémisses.",
        },
        {
          b: "ex",
          titre: "La loi des pleins pouvoirs (Weimar, 1933)",
          t: "L'exemple historique est la loi du 24 mars 1933 « pour remédier à la détresse du peuple et du Reich ». Le Reichstag l'a votée le 23 mars, à la majorité des deux tiers que la Constitution de Weimar exigeait pour la réviser, puis elle a été promulguée le lendemain ; elle donnait au gouvernement le pouvoir de légiférer sans le Parlement. Elle a donc été adoptée selon la forme prévue, dans un climat de contrainte (députés communistes arrêtés ou empêchés de siéger, présence des SA dans la salle). Une procédure respectée n'a pas protégé les droits : c'est l'argument qu'on oppose à une conception purement formelle de la légalité (voir « Pluralisme, démocratie, multiculturalisme » pour la formule de Radbruch).",
        },
        {
          b: "p",
          t: "À l'échelle mondiale, l'absence d'une norme commune ne laisserait que la force ou la persuasion pour coordonner les États : Feyerabend est cité comme tenant de cette position, qui assume qu'aucune tradition n'a de raison de céder à une autre. **La réponse de Panis** est la même pour les deux arguments : ils critiquent justement le relativisme, mais ne remettent pas en cause une limitation de la prétention à l'universalité. La remise en cause systématique des normes ne suivrait que si toute norme était hypothétique au sens de « équivalente à toute autre ». Or il existe d'autres sens de « hypothétique » : une position peut être *meilleure que toutes celles qu'on connaît* sans être absolument fondée (validité intermédiaire). Le révisionnisme n'apparaît que si tout savoir est tenu pour équivalent à tout autre.",
        },
        {
          b: "piege",
          titre: "Ces arguments sont pratiques, non probatoires",
          t: "Montrer qu'une thèse a des conséquences désastreuses ne montre pas qu'elle est fausse (voir l'avertissement analogue dans « La prétention à la validité et à l'universalité »). L'argument pratique donne une *raison de ne pas renoncer* à la validité des droits ; il ne démontre pas leur fondement. L'affirmation sur l'autoritarisme est aussi une généralisation historique, discutable cas par cas.",
        },
        { b: "h", t: "Universalisme, relativisme et position intermédiaire" },
        {
          b: "cartes",
          items: [
            { titre: "Universalisme", t: "Des droits valables pour tout être humain, quels que soient sa culture, son époque et son régime. La Déclaration de 1948 le formule ; la conférence de Vienne (1993) le réaffirme." },
            { titre: "Relativisme culturel", t: "La valeur d'une norme est relative à la culture qui la produit. En 1947, l'Association américaine d'anthropologie, par la voix de Melville Herskovits, critique le projet de Déclaration comme l'expression d'une culture particulière. Dans les années 1990, plusieurs États d'Asie (Déclaration de Bangkok, 1993) mettent en avant des « valeurs asiatiques » et la priorité du développement et de la communauté." },
            { titre: "Position « transcendante »", t: "Théories qui veulent dépasser l'opposition : universalisme minimal, consensus par recoupement (Rawls), dialogue interculturel (Panikkar, 1982 : la notion de droits de l'homme est-elle occidentale ?), universalité comme horizon qu'on construit plutôt que point de départ. À traiter sans trancher : les trois positions ont leurs arguments." },
          ],
        },
        {
          b: "p",
          t: "Deux distinctions évitent des malentendus. L'**universalité de fait** (un modèle se répand) n'est pas l'**universalité de droit** (une valeur vaut pour tous) : l'extension mondiale du marché, des techniques et des goûts est un fait, qui ne prouve ni n'établit une morale. Et l'**universalisme normatif** (des normes qui valent pour tous) n'est pas l'**universalisme culturel** (tous doivent adopter une même culture). Le relativisme culturel, de son côté, peut être **descriptif** (les cultures diffèrent) sans être **normatif** (aucune norme ne vaut hors de sa culture) ; seul le second est un relativisme moral (voir « Métaéthique, valeurs et faits » pour sa critique).",
        },
        { b: "h", t: "La tradition islamique et les droits" },
        {
          b: "p",
          t: "On expose ici les positions musulmanes sur les droits sans préjuger du débat. Il faut d'abord éviter un anachronisme : la théorie des « droits de l'homme » est récente, mais le vocabulaire du droit (*ḥaqq*, pl. *ḥuqūq*, qui signifie à la fois « droit », « vérité » et « ce qui est dû ») est ancien. Les juristes distinguent les **droits de Dieu** (*ḥuqūq Allāh*), qui relèvent de l'ordre commun et que la personne ne peut abandonner, et les **droits des serviteurs** (*ḥuqūq al-ʿibād*), dont le titulaire peut parfois faire remise (le pardon de la victime, par exemple).",
        },
        {
          b: "p",
          t: "Plusieurs thèmes coraniques sont souvent invoqués comme fondements d'une dignité universelle :",
        },
        {
          b: "liste",
          items: [
            "« Nous avons honoré les fils d'Adam, Nous les avons portés sur la terre et sur la mer » (Coran, 17:70, extrait ; texte arabe et traduction complète dans le chapitre « Inconscient, soi, affects et identité personnelle »). La dignité (*karāma*) est attribuée à tous les fils d'Adam, croyants ou non.",
            "Coran 49:13 (texte arabe et traduction dans le chapitre « La langue, fait social et historique (linguistique) ») : l'origine commune et la diversité des peuples sont posées ensemble ; le critère de supériorité devant Dieu est la piété (*taqwā*), non la lignée.",
            "« مَن قَتَلَ نَفْسًۢا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِى ٱلْأَرْضِ فَكَأَنَّمَا قَتَلَ ٱلنَّاسَ جَمِيعًا » — « Quiconque tue une personne, sans que celle-ci ait tué ou semé la corruption sur terre, c'est comme s'il avait tué tous les hommes » (Coran, 5:32, extrait). Le verset rappelle une prescription faite aux fils d'Israël ; les juristes y voient un principe général de l'inviolabilité (*ḥurma*) de la vie.",
            "« لَآ إِكْرَاهَ فِى ٱلدِّينِ » — « Nulle contrainte en matière de religion » (Coran, 2:256, extrait).",
          ],
        },
        {
          b: "p",
          t: "La doctrine classique des **objectifs de la loi** (*maqāṣid al-sharīʿa*) en tire un cadre : la loi vise à préserver cinq nécessités (*ḍarūriyyāt*), la religion, la vie, l'intellect, la descendance et les biens (al-Ghazālī, *al-Mustaṣfā* ; al-Shāṭibī, *al-Muwāfaqāt*, XIVe siècle). Le réformateur tunisien Ibn ʿĀshūr (*Maqāṣid al-sharīʿa al-islāmiyya*, 1946) y ajoute la liberté et l'égalité parmi les objectifs, ce qui rapproche cette doctrine du langage des droits.",
        },
        {
          b: "p",
          t: "Trois réponses contemporaines se distinguent. **La compatibilité par réinterprétation** : les droits de l'homme se retrouvent dans l'islam, ou l'islam peut s'en accommoder à condition d'en distinguer les normes historiques du droit public classique (Abdullahi An-Naʿim, *Toward an Islamic Reformation*, 1990, soutient que la sharia ne doit pas être appliquée comme droit d'État). **La distinction** : l'islam a sa propre conception des droits, fondée sur la loi divine et non sur l'autonomie humaine ; c'est ce qu'expriment la *Déclaration universelle islamique des droits de l'homme* (Conseil islamique d'Europe, 1981) et la *Déclaration du Caire sur les droits de l'homme en islam* (Organisation de la conférence islamique, aujourd'hui de la coopération islamique, 1990), dont les articles finaux soumettent les droits à la sharia. **La critique** : Ann Elizabeth Mayer (*Islam and Human Rights*, 1991) reproche à ces déclarations de reprendre le vocabulaire des droits en le vidant de sa portée, quand certaines règles du droit classique restreignent l'égalité ou la liberté. Les points de tension les plus discutés sont la liberté de religion (le statut de l'apostasie, *ridda*, sur lequel la majorité des juristes classiques s'appuie sur des hadiths rapportés notamment par al-Bukhārī, 3017 et 6922, alors que des auteurs contemporains, comme Ṭāhā Jābir al-ʿAlwānī, distinguent la simple conversion de la trahison en temps de guerre et invoquent 2:256), l'égalité des sexes (héritage, témoignage), le statut des non-musulmans (la *dhimma*) et les peines légales (*ḥudūd*). Aucune de ces positions n'est réduite à une caricature : elles diffèrent sur ce qui, dans le droit classique, relève de la révélation et ce qui relève de l'interprétation et du contexte.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie",
          t: "Les droits de l'homme reposent la question de la **source de la valeur**. Si les droits résultent de la volonté divine seule (la position ashʿarite, voir « Al-Ījī : la raison ne fonde pas la valeur »), leur universalité repose sur celle de l'ordre divin, et leur contenu dépend de la révélation. Si certaines valeurs, comme l'injustice, sont mauvaises en elles-mêmes et connues par la raison (la position muʿtazilite, voir « Les muʿtazilites : aspects et valeur objective »), un fondement rationnel commun aux croyants et aux non-croyants est possible. La position d'al-Rāzī (voir « Rāzī conventionnaliste : convention, ordre et pouvoir ») ajoute que l'ordre politique tient à des conventions et à la crainte du pouvoir. Chaque option donne une réponse différente à la question « pourquoi respecter autrui ? » : volonté de Dieu, nature des choses, convention utile. C'est le dilemme d'Euthyphron, étudié dans « Métaéthique, valeurs et faits », transposé aux droits.",
        },
        { b: "h", t: "Éduquer le sujet de droit" },
        {
          b: "p",
          t: "Une dernière question touche à la formation du sujet de droit. Une approche d'inspiration pragmatiste soutient que former un sujet de droit, c'est éduquer sa faculté de juger au sens pratique, et que ce jugement engage la sensibilité autant que l'intelligence. Le raisonnement tient en trois étapes : la pensée est un acte, et pas seulement du langage ; l'acte de juger engage la sensibilité et les émotions ; donc former le jugement suppose d'éduquer aussi les émotions. Le sujet de droit est un sujet **incarné**, non un esprit pur, comme le suppose le dualisme cartésien (voir « Âme, corps et dualisme » dans le domaine « Philosophie de l'esprit »). On retrouve ici l'idée de Rorty (l'éducation sentimentale), qui prépare l'éthique du care.",
        },
        {
          b: "retenir",
          t: [
            "Les droits de l'homme se rangent en trois générations (Vasak, 1979) ; leurs conflits et leur liste restent débattus, et on les accepte comme la meilleure position connue, non comme une théorie sans problème.",
            "Fondements proposés : droit naturel, dignité kantienne, critique utilitariste (Bentham), critique marxiste, droit d'avoir des droits (Arendt), éducation sentimentale (Rorty).",
            "« Innés » signifie, pour Habermas, soustraits à la révision ordinaire du législateur, non incontestables : universalité d'application et incontestabilité sont deux choses.",
            "L'argument pratique (Hösle, Panis) donne une raison de ne pas tenir les normes pour provisoires au sens d'équivalentes à n'importe quelle autre ; Weimar montre les limites d'une légalité purement formelle.",
            "Universalisme, relativisme culturel, positions intermédiaires. En islam : dignité (*karāma*), origine commune, *maqāṣid*, droits de Dieu et des serviteurs ; trois réponses contemporaines (réinterprétation, distinction, critique) et des tensions discutées.",
          ],
        },
      ],
    },
    {
      id: "pluralisme",
      titre: "Pluralisme, démocratie, multiculturalisme",
      blocs: [
        {
          b: "p",
          t: "Les sections précédentes cherchaient un fondement procédural aux normes. Celle-ci se demande ce qui reste possible quand on admet que les citoyens d'une même société ne s'accordent ni sur la vie bonne ni sur la religion, et pourtant doivent vivre sous des règles communes. On y croise la philosophie politique (qui étudie les normes : ce qui est juste) et les sciences politiques (qui décrivent les faits : institutions, comportements). L'une et l'autre ont la même origine : la question « quelle est la meilleure façon d'organiser la société ? », autrefois philosophique, est devenue pour partie une affaire de planification et d'expertise, sans que la partie normative disparaisse.",
        },
        { b: "h", t: "Entre dogmatisme et scepticisme des valeurs" },
        {
          b: "def",
          titre: "scepticisme axiologique",
          t: "Le **scepticisme axiologique** est la thèse qu'on ne peut ni connaître ni justifier de valeurs. Le **dogmatisme** des valeurs est la thèse opposée : il existe un ordre objectif des valeurs, connu, qui s'impose à tous. Le pragmatisme rejette les deux : il admet la pluralité des valeurs (et leur indécidabilité objective, c'est-à-dire l'impossibilité de les trancher une fois pour toutes) sans conclure qu'elles se valent toutes ni qu'on peut se retirer du débat.",
        },
        {
          b: "p",
          t: "Le juriste Benoît Frydman (article de 2017) propose pour le droit une « voie moyenne » entre le dogmatisme d'un ordre objectif des valeurs (jusnaturalisme) et le scepticisme axiologique (positivisme réduit à une volonté arbitraire) : une démocratie pluraliste où les décisions reposent sur l'exercice public de la raison, sans accord sur les fins. L'argument, sa reconstruction en prémisses, la caricature de Hart et de Kelsen qu'il suppose et le débat Radbruch-Hart sont exposés dans le chapitre « Épistémologie du droit et interdisciplinarité » ; retiens ici ce qu'il implique pour la démocratie : on peut délibérer des moyens, des arguments et des conséquences sans s'accorder sur les fins dernières.",
        },
        {
          b: "rem",
          titre: "Une objection musulmane possible",
          t: [
            "On peut objecter que la voie moyenne laisse sans réponse la question de la **source de l'obligation** : pourquoi la délibération publique obligerait-elle, si les fins ne sont pas fondées ? Pour la théologie, la question est celle de l'obligation et du pouvoir, traitée dans « Obligation et pouvoir ; rétribution ». Mais la tradition islamique connaît aussi la délibération. Deux versets sont invoqués :",
            "« وَشَاوِرْهُمْ فِى ٱلْأَمْرِ » — « Consulte-les à propos de l'affaire » (Coran, 3:159, extrait) ; « وَأَمْرُهُمْ شُورَىٰ بَيْنَهُمْ » — « leur affaire se règle par consultation entre eux » (Coran, 42:38, extrait).",
            "La **consultation** (*shūrā*) est reconnue par tous ; ce qui est débattu est sa portée : conseil que le prince peut écarter, ou procédure obligatoire ? Les juristes classiques se divisent, et les auteurs contemporains en tirent, selon les cas, une défense de la démocratie ou une institution distincte. La question de la source de l'obligation se pose, du reste, à toute philosophie, non aux seuls pragmatistes : elle est étudiée dans « Dieu, obligation et mensonge divin » pour le point de vue des théologiens.",
          ],
        },
        { b: "h", t: "L'éthos démocratique et la neutralité de l'État" },
        {
          b: "p",
          t: "La démocratie n'est pas seulement un régime : c'est une manière de vivre, un **éthos**, c'est-à-dire un ensemble de dispositions acquises au cours du temps, dont le pluralisme et la tolérance font partie. Ses prémisses sont **morales** : elle repose sur la reconnaissance de la liberté et de l'égalité des individus comme droits fondamentaux. C'est pourquoi, dans l'expérience de pensée de Rawls, les partenaires choisissent comme premier principe celui des libertés. L'éthique de la démocratie est donc une éthique du **juste**, ou de la **priorité du juste sur le bien** : est moral ce qui est juste, et ce qui est juste est de respecter inconditionnellement l'égale liberté des personnes.",
        },
        {
          b: "p",
          t: "La **neutralité** de l'État en découle : ses décisions doivent faire appel à des raisons morales impartiales (déontologiques ou conséquentialistes), non à une conception particulière du bien. Nul n'accepterait qu'un chef d'État impose à toute la population la langue ou la religion de son groupe d'origine. Rawls en tire, dans *Libéralisme politique* (1993), trois notions.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le fait du pluralisme raisonnable", t: "Dans une société libre, des citoyens raisonnables adhèrent durablement à des doctrines religieuses, philosophiques et morales incompatibles. Ce désaccord n'est pas un défaut de la raison : il résulte de son exercice libre (les « fardeaux du jugement »)." },
            { titre: "Le consensus par recoupement", t: "Une conception politique de la justice peut être acceptée par chaque doctrine raisonnable pour ses propres raisons. Un croyant, un kantien et un utilitariste peuvent appuyer les mêmes principes sans partager leurs raisons dernières." },
            { titre: "La raison publique", t: "Quand ils discutent des fondements constitutionnels, les citoyens doivent avancer des raisons que les autres peuvent recevoir, non des raisons tirées de leur seule doctrine. Habermas objecte, dans un débat avec Rawls (1995), que cette exigence prive les religieux d'une part de leur voix, et propose plutôt une traduction des raisons religieuses en raisons publiques (2006)." },
          ],
        },
        {
          b: "p",
          t: "Cette position suppose qu'on peut séparer le politique du comprehensif ; plusieurs traditions religieuses, dont la pensée politique de l'islam classique, ne la font pas de la même manière. La difficulté est pratique en France, où la laïcité sépare l'État des cultes : les citoyens musulmans y débattent pour savoir comment participer au débat public avec leurs raisons, sans les imposer. La question n'est pas propre à une religion : elle se pose pour toute doctrine qui prétend orienter l'ensemble de la vie.",
        },
        {
          b: "def",
          titre: "subsidiarité",
          t: "La **subsidiarité** est le principe selon lequel une instance supérieure n'intervient qu'en appui de l'instance inférieure, quand celle-ci est défaillante. La décision revient d'abord à l'échelon le plus proche de la personne capable de l'exercer. Elle est formulée par la doctrine sociale de l'Église catholique (Pie XI, encyclique *Quadragesimo anno*, 1931) et reprise par le traité de Maastricht (1992) pour répartir les compétences entre l'Union européenne et les États. Le sens de la subsidiarité est donc à la fois moral (respect des capacités de la personne) et politique (protection contre la centralisation). Un auteur de vocabulaire métaphysique y ajoute le « divin habitant intérieur » qui soutiendrait l'être humain dans son apprentissage ; c'est un prolongement théologique propre à cet auteur, qui n'est pas inclus dans le principe politique.",
        },
        { b: "h", t: "Politique et morale : l'autonomie du politique" },
        {
          b: "p",
          t: "La politique est-elle immorale ? Machiavel soutient, au chapitre XV du *Prince* (rédigé en 1513, publié en 1532, après sa mort en 1527), que celui qui veut gouverner doit apprendre à pouvoir « ne pas être bon » selon les circonstances, user de ruse, et parfois mentir : il faut juger l'action politique d'après son effet, non d'après les vertus privées. C'est l'**autonomie du politique** (la raison d'État). Elle n'est pas pour autant immoraliste, si l'on adopte l'éthique de la responsabilité décrite par Max Weber dans « Déontologie et conséquentialisme » : l'homme politique répond des conséquences prévisibles de ses actes, parce qu'il a la charge du destin d'un peuple. On la juge immorale quand on la compare à l'éthique de conviction.",
        },
        {
          b: "ex",
          titre: "Légiférer sur les fausses informations",
          t: "Une loi contre la désinformation en période électorale met en jeu les deux éthiques. La responsabilité y voit un devoir : le mensonge organisé fausse le jeu démocratique. La conviction y voit un risque : vérité et liberté d'expression sont inséparables, et confier à l'État la tâche de dire le vrai est dangereux (c'est l'argument de Mill sur la discussion libre, rappelé dans « Finitude cognitive et faillibilisme »). En cas de conflit insurmontable, la politique choisit la responsabilité ; mais elle peut aussi obéir à la conviction, quand celle-ci porte sur l'essentiel.",
        },
        {
          b: "p",
          t: "Le contre-modèle est la **belle âme**, dont la figure est présentée dans « Qu'est-ce que la philosophie morale ? ». On y ajoute ici la lecture de Hegel (*Phénoménologie de l'esprit*, 1807) : la conscience qui, par crainte de souiller la pureté de son cœur, fuit le contact de la réalité et persiste dans l'impuissance ; et qui, quand elle agit, fait de l'universel abstrait une violence, celle de la Terreur. La pureté mène à l'inaction ou à l'action destructrice. L'éthique de la responsabilité est la sagesse qui sait, comme un savoir empirique, que le mal peut résulter du bien et inversement.",
        },
        { b: "h", t: "Multiculturalisme et reconnaissance" },
        {
          b: "p",
          t: "Les démocraties sont de fait de plus en plus multiculturelles. Chaque communauté a sa conception du bien et peut en exiger la reconnaissance publique. Le droit va alors au **groupe** et non plus seulement à l'individu, comme dans le modèle libéral. La **politique de la reconnaissance** (Charles Taylor, « La politique de reconnaissance », 1992, recueilli dans *Multiculturalisme. Différence et démocratie*) soutient que l'identité se forme dans le regard des autres, de sorte que la non-reconnaissance ou la méconnaissance d'un groupe est une forme d'oppression. Will Kymlicka (*La citoyenneté multiculturelle*, 1995) défend des droits spécifiques à certains groupes (minorités nationales, peuples autochtones), compatibles selon lui avec le libéralisme. En face, la **citoyenneté indifférenciée** (l'expression est discutée par Catherine Audard) tient que l'égalité exige de traiter les citoyens sans égard à leur appartenance.",
        },
        {
          b: "p",
          t: "Le multiculturalisme est-il une menace pour la citoyenneté ou un approfondissement ? Il peut remettre en cause la priorité du juste sur le bien et faire peser le risque d'une « guerre civile des conceptions du bien ». Dans le champ politique, les conflits moraux sont limités, soit parce que l'éthique de la responsabilité y domine, soit parce que l'éthique du juste y prévaut ; dans la vie privée, ils sont inévitables. Faut-il alors se rendre au relativisme, ou existe-t-il des règles pour arbitrer ces conflits ?",
        },
        {
          b: "def",
          titre: "égomisme, ethnocentrisme",
          t: "L'**ethnocentrisme** (mot popularisé par le sociologue William Graham Sumner, *Folkways*, 1906) est l'attitude qui juge les autres groupes à l'aune du sien. J. Alphonse appelle **égomisme** un égoïsme collectif, où l'identification à une communauté étend à tout un groupe ce que l'égoïsme fait pour une personne. On peut en rapprocher le « tribalisme ». La thèse qu'on en tire est que l'altruisme limité au groupe est un narcissisme étendu : le cercle de la considération morale s'arrête là où commence l'autre. C'est le cas d'école du problème que posent les droits (voir « Droits de l'homme : universalité et relativisme ») et la considérabilité des animaux (voir « Care et éthique animale »).",
        },
        {
          b: "rem",
          titre: "Pluralisme dans la tradition islamique",
          t: [
            "Le Coran lie la diversité des lois et des voies à l'épreuve du bien :",
            "« لِكُلٍّ جَعَلْنَا مِنكُمْ شِرْعَةً وَمِنْهَاجًا وَلَوْ شَآءَ ٱللَّهُ لَجَعَلَكُمْ أُمَّةً وَٰحِدَةً وَلَٰكِن لِّيَبْلُوَكُمْ فِى مَآ ءَاتَىٰكُمْ فَٱسْتَبِقُوا۟ ٱلْخَيْرَٰتِ » — « À chacun de vous Nous avons donné une loi et une voie. Si Allah l'avait voulu, Il aurait fait de vous une seule communauté ; mais Il veut vous éprouver en ce qu'Il vous a donné. Rivalisez donc de bonnes œuvres » (Coran, 5:48, extrait).",
            "Historiquement, la tradition rapporte, à Médine, un texte de pacte (la « Constitution » ou ṣaḥīfa de Médine) liant les croyants et des groupes juifs et autres dans une même communauté politique, dont les historiens discutent l'unité et la date ; l'Empire ottoman organise plus tard ses minorités religieuses en communautés reconnues (*millet*). Aujourd'hui, un courant de jurisprudence, le **fiqh des minorités** (*fiqh al-aqalliyyāt*), élaboré notamment par Ṭāhā Jābir al-ʿAlwānī et Yūsuf al-Qaraḍāwī et par le Conseil européen de la fatwa et de la recherche (fondé en 1997), cherche les règles de la vie des musulmans comme minorité dans des États non musulmans. Ces solutions ne s'accordent pas toutes ; elles montrent que le pluralisme est un problème interne à la pensée musulmane et pas seulement une question posée du dehors.",
          ],
        },
        { b: "h", t: "L'anomie : quand les repères s'effacent" },
        {
          b: "def",
          titre: "anomie",
          t: "L'**anomie** (du grec *a-nomos*, sans loi) est l'absence ou l'effondrement de normes qui orientent les conduites. Émile Durkheim en fait un concept de sociologie (*De la division du travail social*, 1893 ; *Le suicide*, 1897) : quand la régulation sociale est trop faible, les désirs ne rencontrent plus de limite, et la détresse monte. Dans son vocabulaire de métaphysique, J. Alphonse emploie le mot « anomique » dans un sens étendu au domaine physique et psychique (des réactions sans loi d'action) ; on garde ici le sens sociologique, qui est celui de la philosophie morale.",
        },
        { b: "h", t: "Bilan : fonder sans fondation dernière" },
        {
          b: "p",
          t: "Une fondation de la morale est-elle donc possible ? Le relativisme est-il insurmontable ? Le cours de Cournarie répond par quatre certitudes, qui servent ici de bilan, et par une conclusion.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. On ne se passe pas de morale", t: "La morale est au cœur de la vie humaine : vouloir bien vivre et non seulement vivre, évaluer et régler l'action. Il est mal venu de proclamer la fin de la morale." },
            { titre: "2. Plusieurs justifications", t: "Nos intuitions peuvent se justifier de plusieurs façons, d'après la distinction de l'éthique du **juste** (obligations impartiales envers tous : maximiser le bonheur du plus grand nombre, ou interdire d'atteindre la liberté et la dignité d'autrui) et de l'éthique du **bien** (obligations partiales : on a des raisons d'estimer qu'une chose est un bien). On renonce au monisme éthique." },
            { titre: "3. Une vie morale tragique", t: "Les obligations contradictoires créent des dilemmes (voir « Déontologie et conséquentialisme »). Dans les sociétés démocratiques modernes, la religion ne compense plus le vide laissé par la perte de la référence au salut ; cette inévidence explique l'attrait des systèmes idéologiques ou religieux qui simplifient la morale en défendu et permis." },
            { titre: "4. « From chance to choice »", t: "Avec les évolutions techniques et écologiques, ce qui relevait de la nature ou du hasard relève du choix humain. L'éthique doit définir l'humain ou les limites de l'humain : les hommes sont responsables de la forme que prendra l'humanité possible. C'est un changement de paradigme : la morale partait de la finitude constitutive de l'humanité." },
          ],
        },
        {
          b: "p",
          t: "Conclusion : « nous sommes condamnés à être éthiques pour savoir quels humains nous voulons être », selon la formule qui clôt le cours. La morale reste dans le champ de la raison, mais la justification rationnelle est **contextuelle**, non fondationnaliste. Elle part du contexte pratique : la contingence de l'action, l'éthos démocratique, la complexité du monde, le pluralisme des principes. Charles Larmore parle, pour la rejeter, d'« épistémologie fondamentaliste » : il n'y a ni fondation en dernière instance, ni relativisme absolu. On retrouve la position de Panis sur la validité intermédiaire (« L'acceptabilité rationnelle : vraisemblance et critère de préférence »).",
        },
        {
          b: "retenir",
          t: [
            "Le pragmatisme cherche une voie entre le dogmatisme et le scepticisme des valeurs, entre jusnaturalisme et positivisme (qui n'est pas la volonté arbitraire : Kelsen, Hart ; Radbruch et Hart débattent de la loi injuste).",
            "L'éthos démocratique repose sur l'éthique du juste ; l'État est neutre. Rawls tardif : pluralisme raisonnable, consensus par recoupement, raison publique ; Habermas y objecte.",
            "Subsidiarité : l'instance supérieure n'intervient qu'en appui.",
            "Politique et morale : autonomie du politique (Machiavel), éthique de responsabilité (Weber), belle âme (Hegel).",
            "Multiculturalisme : reconnaissance (Taylor), droits de groupe (Kymlicka), citoyenneté indifférenciée ; risque d'une « guerre civile » des conceptions du bien. Anomie (Durkheim) : absence de normes.",
            "Bilan : on ne se passe pas de morale, il y a plusieurs justifications, la vie morale est tragique, le choix remplace le hasard ; la justification est contextuelle.",
          ],
        },
      ],
    },
    {
      id: "bioethique",
      titre: "Bioéthique et principisme",
      blocs: [
        {
          b: "p",
          t: "Les théories des chapitres précédents disent ce qu'est un devoir ou une société juste. L'**éthique appliquée** se demande ce qu'il faut faire dans un domaine précis : la médecine, les affaires, les soins, l'environnement. Elle ne se contente pas d'appliquer une théorie à un cas, comme on appliquerait une formule : elle s'invente au contact des problèmes, avec les personnes concernées.",
        },
        {
          b: "histoire",
          titre: "La naissance de l'éthique appliquée (années 1960-1970)",
          t: "Le domaine naît aux États-Unis, dans un contexte de bouleversements sociaux et techniques : décolonisation, droits civiques, guerre du Vietnam, menace nucléaire, mais aussi progrès biomédicaux comme le respirateur artificiel et la première transplantation cardiaque (Christiaan Barnard, Le Cap, 1967). Avant le respirateur, la question de l'acharnement thérapeutique ne se posait pas : on ne pouvait pas maintenir en vie un corps dont la respiration avait cessé. Il faut désormais décider à partir de quand un acte médical devient de l'acharnement, s'il faut donner ses organes après sa mort, si l'État peut les prélever d'office. Des institutions se créent : le Hastings Center (1969) et le Kennedy Institute of Ethics de l'université de Georgetown (1971). Les abus de la recherche (le Code de Nuremberg, 1947, après les expérimentations nazies ; la Déclaration d'Helsinki de l'Association médicale mondiale, 1964 ; l'étude de Tuskegee sur la syphilis, menée de 1932 à 1972 sans traiter des hommes noirs pauvres) ont imposé des règles de consentement. Les trois domaines historiques sont l'éthique biomédicale, l'éthique des affaires et l'éthique du soin.",
        },
        { b: "h", t: "Qu'est-ce que la bioéthique ?" },
        {
          b: "def",
          titre: "bioéthique (Hottois)",
          t: "Gilbert Hottois (*Qu'est-ce que la bioéthique ?*, Vrin, 2004) en donne une définition courte : un ensemble de recherches, de discours et de pratiques généralement pluridisciplinaires et pluralistes, qui visent à clarifier et, si possible, à résoudre des questions de portée éthique suscitées par la recherche et le développement biomédicaux et technologiques, au sein de sociétés individualistes, multiculturelles et évolutives.",
        },
        {
          b: "p",
          t: "La bioéthique ne repose ni sur un fondement substantiel (un commandement divin), ni sur un critère formel (le déontologisme), ni sur le succès pragmatique (l'utilitarisme). Elle s'invente au contact des cas : procréation, génétique, clonage, thérapie cellulaire, greffes, euthanasie. C'est une **micro-éthique** : elle descend dans le détail des relations (patient, famille, équipe médicale), et un **laboratoire** où se rencontrent, en interne, sciences dures et sciences humaines (philosophie, sociologie, droit) et, vers l'extérieur, science, politique et citoyens. Elle est placée sous le signe du pluralisme, de trois manières.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Pluralisme des objets", t: "Du côté de la nature : espèces et écosystèmes menacés, biodiversité, expérimentation animale. Au plan des personnes : procréation médicalement assistée, expérimentation humaine, médecine de convenance. Au plan de la société : politique de santé, brevetabilité du vivant." },
            { titre: "Pluralisme des approches", t: "Déontologie et éthique médicales (relation patient-médecin), éco-éthique ou éthique de l'environnement, biodroit. Cette pluridisciplinarité produit aussi un fractionnement." },
            { titre: "Pluralisme des principes", t: "Autonomie, bienfaisance, non-malfaisance, justice, mais aussi dignité, sacralité de la vie, proportionnalité, précaution. C'est le thème de la suite." },
          ],
        },
        {
          b: "rem",
          titre: "Éthique appliquée et relativisme",
          t: "L'éthique appliquée résout des problèmes concrets à partir de valeurs reconnues par des individus dans un contexte particulier. Le risque est un **relativisme** : une solution valable ici, avec ces valeurs, ne le serait plus ailleurs. Deux méthodes s'y opposent. La méthode **descendante** (*top-down*) déduit la solution d'une théorie générale (utilitarisme, kantisme) ; elle est cohérente, mais elle bute sur la diversité des cas. La méthode **ascendante** (*bottom-up*), propre à la casuistique, part des cas et de leurs ressemblances ; elle est souple, mais elle manque de critère général. La méthode de l'équilibre réfléchi (voir « Qu'est-ce que la philosophie morale ? ») tente de les concilier.",
        },
        { b: "h", t: "Le principisme de Beauchamp et Childress" },
        {
          b: "p",
          t: "Le cadre le plus répandu est le **principisme** (aussi appelé principlisme ou principalisme), formulé par Tom L. Beauchamp et James F. Childress dans *Principles of Biomedical Ethics* (1979 ; l'ouvrage a connu huit éditions). Il s'inspire du rapport Belmont (publié en 1979 aux États-Unis, après les scandales de la recherche), qui retenait le respect des personnes, la bienfaisance et la justice. Les quatre principes sont les suivants.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Autonomie", t: "Respecter les décisions des personnes capables : c'est la source du consentement libre et éclairé. Elle s'appuie sur le respect kantien de la personne et sur la défense de la liberté individuelle chez J. S. Mill, et se présente comme moralement neutre, sans conception substantielle du bien." },
            { titre: "Bienfaisance", t: "Faire du bien au patient, promouvoir son bien-être. Elle réintroduit la visée du bien, mais subordonnée à l'autonomie (« fais à autrui ce qu'il veut qu'on lui fasse », variante de la règle d'or qui tient compte de la volonté d'autrui)." },
            { titre: "Non-malfaisance", t: "*Primum non nocere* (« d'abord ne pas nuire »), attribué à la tradition hippocratique, bien que la formule latine ne figure pas telle quelle dans le Serment. Ne pas infliger de mal ni de risque disproportionné." },
            { titre: "Justice", t: "Répartir équitablement des ressources rares : liste d'attente de greffe, accès à une nouvelle thérapie, budgets de santé. C'est la justice distributive de la section « Rawls : voile d'ignorance et principes de justice »." },
          ],
        },
        {
          b: "piege",
          titre: "Ross n'est pas coauteur du principisme",
          t: "Un manuel du cours attribue le principisme à Beauchamp, Childress et Ross : c'est une erreur. Le principisme est de Beauchamp et Childress. W. D. Ross est l'auteur de la théorie des devoirs *prima facie* (*The Right and the Good*, 1930), dont le principisme s'inspire : des principes qui valent « à première vue », dont aucun n'est absolu, et qu'on pèse au cas par cas (voir « Déontologie et conséquentialisme »).",
        },
        {
          b: "ex",
          titre: "Quand les principes s'opposent",
          t: "Un médecin refuse un traitement que le patient demande, parce qu'il le croit nuisible. Il invoque la **bienfaisance** (et la non-malfaisance) contre l'**autonomie** : c'est du paternalisme. Inversement, quand il fournit un traitement refusé par un patient capable, il viole l'autonomie au nom du bien. Aucune formule ne règle ces conflits : Beauchamp et Childress parlent de **spécification** (préciser le principe pour le cas) et de **pondération** (peser des principes qui ne sont ni hiérarchisés ni absolus).",
        },
        {
          b: "p",
          t: "Le principisme a des critiques. Pour K. D. Clouser et B. Gert (1990), les « principes » ne sont que des listes de rappels, sans théorie qui en fixe le contenu ni les rapports : ils servent de mantras et non de guides. Pour les défenseurs de la casuistique (Albert Jonsen et Stephen Toulmin, *The Abuse of Casuistry*, 1988), l'accord se fait sur des cas typiques (paradigmes), non sur des principes. Pour l'éthique du care, il manque l'attention aux relations (voir « Care et éthique animale »). D'autres lui reprochent d'être américain, individualiste, centré sur l'autonomie.",
        },
        { b: "h", t: "Autres principes, autres doctrines" },
        {
          b: "p",
          t: "La liste des principes s'allonge : **dignité**, **sacralité de la vie**, **scientificité** (ce qui n'est pas scientifique n'est pas éthique), **proportionnalité** (avantages et coûts), **précaution**. La bioéthique puise aussi à d'autres doctrines, parfois anciennes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Prudentialisme néo-aristotélicien", t: "La pratique médicale (*praxis*) et le soin sont irréductibles aux protocoles du savoir scientifique : il faut la sagesse pratique (*phronèsis*) du soignant." },
            { titre: "Casuistique", t: "Raisonner de cas en cas, par analogie avec des cas passés, à la manière du juge de *common law*. Elle a une portée didactique dans la clinique." },
            { titre: "Éthique narrative", t: "Restituer la maladie ou le handicap dans le récit d'une vie : prendre en compte l'expérience et la perception des différents acteurs." },
            { titre: "Utilitarisme et QALY", t: "Quantifier et calculer moyens, résultats, conséquences. Le **QALY** (*quality-adjusted life year*, « année de vie pondérée par la qualité ») mesure la valeur d'un traitement par le nombre d'années de vie gagnées, multiplié par un coefficient de qualité entre 0 et 1. Il sert à comparer des options thérapeutiques et à éclairer les gestionnaires de santé." },
            { titre: "Les droits de l'homme comme consensus", t: "L'affirmation de la dignité confère au corps un statut d'**indisponibilité** : il ne peut être vendu. Ce statut limite la liberté individuelle au nom de la non-marchandisation du corps (en France, l'article 16-1 du Code civil, issu des lois de 1994, déclare le corps humain inviolable et hors du commerce)." },
          ],
        },
        {
          b: "ex",
          titre: "Un calcul de QALY",
          t: "Le traitement X offre 10 années de vie avec un coefficient de qualité de 0,6 : 10 × 0,6 = **6 QALY**. Le traitement Y offre 8 années avec un coefficient de 0,75 : 8 × 0,75 = **6 QALY**. À coût égal, les deux se valent. Mais le calcul est critiquable : il suppose qu'une année d'une personne handicapée vaut moins qu'une année d'une personne valide, ce que les associations de personnes handicapées contestent comme une discrimination, et il traite les vies comme des quantités à agréger, ce qui est l'objection de la séparation des personnes (voir la section sur Rawls).",
        },
        {
          b: "p",
          t: "Cette surabondance de principes est, selon Hottois, « symptomatique de la crise des repères normatifs stables et communs » (*La science entre valeurs modernes et postmodernité*). Mais elle peut aussi être une chance : elle enrichit la conscience morale en situation de choix, et elle rappelle que le choix moral procède d'un jugement qui, pour être rationnel, n'est pas une simple déduction logique. En éthique, « le conflit des principes est de principe » : ce n'est pas un défaut de la théorie, mais un trait de la vie morale (voir l'hétérogénéité des principes dans « Déontologie et conséquentialisme »).",
        },
        { b: "h", t: "Une complexité processuelle" },
        {
          b: "p",
          t: "Les sociétés technoscientifiques sont **évolutives** : leur complexité n'est pas seulement structurelle, elle est *processuelle*. Hottois en tire un argument pour l'organisation de la bioéthique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les sociétés modernes sont mues par la recherche et le développement et par le désir de leurs membres.",
            "Les normes, négociées entre intéressés hétérogènes, sont dépassées avant d'être publiées : le droit et la morale ont du retard sur la recherche, et la morale demande du temps pour assimiler une nouveauté.",
            "Les changements touchent maintenant les structures réputées immuables (la reproduction, la barrière entre espèces) et résultent de décisions humaines dont on ne peut prévoir toutes les conséquences. Ce sont trois nouveautés : le rythme, la profondeur, la conscience qu'on en a.",
            "Donc la prudence s'impose (principe de précaution, moratoires qui ne deviennent pas stagnation), avec des institutions **procédurales** aux conclusions révisables, plutôt que des règles fondamentalistes ou essentialistes propres à des sociétés closes.",
          ],
        },
        {
          b: "p",
          t: "D'où les **comités de bioéthique** : en France, le Comité consultatif national d'éthique (créé en 1983) donne des avis, et les lois de bioéthique (1994, puis révisions en 2004, 2011 et 2021) prévoient leur réexamen périodique. Un point logique en découle : une obligation qui change dans le temps (permise aujourd'hui, interdite demain) pose des questions de forme que traitent les logiques « Logique déontique » et « Logiques temporelles ».",
        },
        { b: "h", t: "Ontologie de la personne, subjectivité du patient, éthique « technologique »" },
        {
          b: "p",
          t: "Quatre thèses, tirées de textes d'épistémologie et de philosophie de l'esprit, montrent que la bioéthique ne se réduit pas à des procédures.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une éthique du soin suppose une idée de ce qu'est la personne (une ontologie). (prémisse 1)",
            "Le matérialisme physicaliste ne donne pas à la personne le statut que l'éthique du soin lui reconnaît : dignité, subjectivité. (prémisse 2)",
            "L'éthique médicale institutionnelle évite souvent de se fonder sur une métaphysique, par crainte d'une ontologie rivale ou du questionnement religieux. (prémisse 3)",
            "Donc elle est mal fondée : elle est définie par ce qu'elle refuse. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Cet argument, que l'auteur d'un article d'épistémologie reprend de Hans Jonas (voir la section suivante), est à citer avec prudence : l'article prête à Jonas la thèse que « la position éthique se fonde sur une métaphysique », et cette formulation n'est pas vérifiée dans l'œuvre elle-même. **Objection** : une éthique peut se fonder sur des principes procéduraux (autonomie, bienfaisance) sans métaphysique. Le principisme en est la preuve, au prix d'un fondement dit « négatif ». La réponse du partisan de Jonas est que cette neutralité n'est jamais complète : l'autonomie suppose elle aussi une certaine idée de la personne.",
        },
        {
          b: "p",
          t: "Deuxième thèse, sur la **subjectivité du patient**. Quand on guérit, on traite le corps comme un objet ; quand on ne peut pas guérir (douleur chronique, démences, maladies incurables), c'est la qualité de vie perçue par le malade qui décide. On ne peut nier ni l'objectivité ni la subjectivité : une médecine honnête doit les articuler. L'argument selon lequel décrire un patient sans sa subjectivité est un coup de force épistémologique et éthique est examiné dans « Neurosciences cognitives et alternatives au cognitivisme ». **Objection** ici : une échelle de qualité de vie permet d'objectiver la subjectivité (un rapport subjectif n'est pas la subjectivité). La question éthique est celle du consentement éclairé et de l'autonomie.",
        },
        {
          b: "p",
          t: "Troisième thèse, sur les dilemmes. Dans une pensée en **réseaux**, il y a « problème » dès qu'un produit scientifique ou technique met en rapport deux branches du réseau sans moyen de les articuler. Les interventions que la biologie génétique rend possibles mobilisent à la fois la notion d'embryon (biologie), celle de personne humaine (philosophie, religion), un statut juridique et une politique de santé ; personne ne sait les relier sans faire de l'homme un produit de plus du réseau. Le besoin d'une éthique « technologique » répond à ce déficit d'articulation. Elle expose à un risque : si l'éthique n'existe que pour suivre l'urgence des productions techniques, elle devient un **sous-produit de la technologie**, et l'être humain un être « prothétique » (défini par les outils qui le complètent). Les comités d'éthique sont, dit-on, « complexes et nécessaires dans leur ordre », mais ils ne règlent pas la question de la **source** de l'éthique, irréductible à ses manifestations techniques : les nouveaux problèmes (torture, biotechnologies) renouvellent la dynamique de l'éthique comme causes conjoncturelles, non comme sa source.",
        },
        { b: "h", t: "La position islamique en bioéthique" },
        {
          b: "p",
          t: "La bioéthique musulmane s'exprime surtout par la jurisprudence (*fiqh*) et par des **conseils de jurisconsultes** : l'Académie du fiqh islamique de l'Organisation de la coopération islamique (Djeddah), le Conseil du fiqh de la Ligue islamique mondiale (La Mecque), l'Organisation islamique des sciences médicales (Koweït), ainsi que des fatwas d'institutions nationales (al-Azhar). L'ijtihād y est souvent collectif : juristes et médecins délibèrent ensemble. Le *Code islamique d'éthique médicale* (Koweït, 1981) en est une codification. Les raisonnements s'appuient sur les objectifs de la loi (*maqāṣid*) et sur des maximes juridiques (*qawāʿid fiqhiyya*). La plus citée est tirée d'un hadith :",
        },
        {
          b: "p",
          t: "« لَا ضَرَرَ وَلَا ضِرَارَ » — « Ni préjudice subi ni préjudice rendu » (rapporté notamment par Ibn Māja, 2340-2341, et Aḥmad ; le degré d'authenticité de chaque voie est discuté, mais les juristes en font un fondement de maximes ; al-Nawawī l'a retenu dans ses *Quarante hadiths*, n° 32). De ce hadith et d'autres, les juristes dégagent des maximes : « le dommage doit être écarté », « la nécessité autorise l'interdit » (*al-ḍarūrāt tubīḥ al-maḥẓūrāt*), « on choisit le moindre de deux maux ». Elles correspondent, en gros, à la non-malfaisance, à la proportionnalité et à la pesée des principes ; mais leur point de départ n'est pas l'autonomie de l'individu : certains droits sont des droits de Dieu (*ḥuqūq Allāh*) que la personne ne peut abandonner. Le consentement du patient ne suffit donc pas à rendre licite un acte qui détruirait sa vie. Mohammed Ghaly et d'autres ont étudié comment les quatre principes de Beauchamp et Childress se rapportent à ce cadre (*Islamic Perspectives on the Principles of Biomedical Ethics*, 2016).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Début de la vie : l'embryon, l'insufflation de l'esprit", t: "Un hadith rapporté par Ibn Masʿūd (al-Bukhārī, 3208 ; Muslim, 2643) décrit le développement : quarante jours sous forme de goutte (*nuṭfa*), quarante de caillot (*ʿalaqa*), quarante de morceau de chair (*muḍgha*) ; l'ange est ensuite envoyé, insuffle l'esprit (*rūḥ*) et reçoit l'ordre d'écrire la subsistance, le terme, les actes et le sort. D'où le repère des **120 jours** pour l'« insufflation de l'esprit » (*nafkh al-rūḥ*). Les juristes divisent : avant 120 jours, les hanafites permettent l'avortement avec excuse (certains sans), les malikites l'interdisent dès la conception (avec des exceptions), les shaféites et hanbalites varient (certains le permettent avant 40 jours, d'autres avant 120). Al-Ghazālī (*Iḥyāʾ*) tient que la faute croît avec les stades, mais commence dès la conception. Après 120 jours, tous l'interdisent sauf nécessité (le salut de la mère). La *ḥurma* (inviolabilité) de l'embryon croît donc par degrés ; on y lie le dédommagement prévu pour la perte du fœtus (*ghurra*). Des conseils contemporains admettent, avant 120 jours, l'interruption en cas de malformation grave établie par des médecins fiables." },
            { titre: "Fin de vie, euthanasie", t: "L'euthanasie active (provoquer la mort par compassion, *qatl al-raḥma*) est interdite : la vie est un dépôt (*amāna*) dont la personne n'a pas la disposition (voir Coran, 4:29, plus bas, et 5:32). Se soigner est, selon la majorité des écoles, recommandé et non obligatoire, sauf lorsque le traitement sauverait certainement la vie, ce que certains juristes jugent obligatoire. On admet donc de s'abstenir d'acharnement quand il n'y a pas d'espoir. La mort cérébrale a été reconnue comme mort par l'Académie du fiqh islamique de l'OCI dans l'une de ses résolutions des années 1980, sous conditions ; des juristes et des médecins musulmans la contestent." },
            { titre: "Dons et greffes d'organes", t: "Le corps est un dépôt (*amāna*) : on ne le vend pas, et on ne le mutile pas (interdiction de la *muthla*). Mais la plupart des conseils (dont l'Académie du fiqh islamique de l'OCI) admettent le **don** d'un organe (d'une personne vivante, si cela ne met pas sa vie en danger ; d'un mort avec son consentement ou celui de sa famille), au nom du salut d'une vie (5:32) et de la nécessité. La **vente** d'organes est interdite par la grande majorité. Certains juristes refusent toute greffe, au nom de l'inviolabilité du corps." },
            { titre: "Procréation médicalement assistée et clonage", t: "La fécondation *in vitro* entre époux, avec leurs propres gamètes, est admise par les conseils de fiqh et par des fatwas d'institutions nationales. Le don de gamètes par un tiers et la gestation pour autrui sont refusés par la plupart des conseils sunnites, à cause du lignage (*nasab*) ; des juristes chiites contemporains sont plus ouverts sur le don de gamètes, sous conditions. Le clonage reproductif est condamné ; le clonage dit thérapeutique et la recherche sur les cellules souches d'embryons surnuméraires sont discutés : certains les admettent avant l'insufflation de l'esprit." },
          ],
        },
        {
          b: "p",
          t: "Les trois versets qui suivent sont les plus invoqués dans ces débats :",
        },
        {
          b: "liste",
          items: [
            "« وَلَا تَقْتُلُوٓا۟ أَنفُسَكُمْ إِنَّ ٱللَّهَ كَانَ بِكُمْ رَحِيمًا » — « Ne vous tuez pas vous-mêmes ; Allah est miséricordieux envers vous » (Coran, 4:29, extrait).",
            "« et quiconque la fait vivre, c'est comme s'il avait fait vivre tous les hommes » (Coran, 5:32, suite du verset cité plus haut).",
            "« وَلَا تُلْقُوا۟ بِأَيْدِيكُمْ إِلَى ٱلتَّهْلُكَةِ » — « Ne vous jetez pas de vos propres mains dans la perdition » (Coran, 2:195, extrait).",
          ],
        },
        {
          b: "rem",
          titre: "Ce que cette comparaison apporte",
          t: "La bioéthique pose la question de la source de l'éthique, que la section précédente laissait entière. La position séculière procédurale (principisme, comités) évite de se fonder sur une métaphysique, au prix d'un consensus provisoire ; la position musulmane s'appuie sur une théorie des finalités de la loi et sur un statut de la vie comme dépôt, qui lui donnent un point fixe et le moyen de dire non à l'autonomie dans certains cas. L'une et l'autre doivent justifier leurs conclusions devant ceux qui ne partagent pas leurs prémisses : le principisme s'expose à l'objection de neutralité apparente, la position musulmane à celle de l'autorité de la révélation. Aucune ne dispense de la pesée des principes dans le détail du cas.",
        },
        {
          b: "retenir",
          t: [
            "L'éthique appliquée naît dans les années 1960-1970 de problèmes nouveaux (respirateur, greffes, abus de la recherche) ; la bioéthique est pluridisciplinaire et pluraliste (Hottois).",
            "Le principisme (Beauchamp et Childress, 1979) retient autonomie, bienfaisance, non-malfaisance, justice ; il s'appuie sur la spécification et la pondération, et il est critiqué (Clouser et Gert, casuistes, care). Ross n'en est pas coauteur.",
            "D'autres principes et doctrines coexistent (dignité, précaution, casuistique, QALY, droits) ; le conflit des principes est de principe.",
            "Les sociétés technoscientifiques évoluent plus vite que leurs normes : procédures révisables, précaution, comités.",
            "Une éthique du soin suppose une idée de la personne ; la subjectivité du patient ne se réduit pas à une mesure.",
            "En islam : jurisprudence collective, objectifs de la loi, maximes (« ni préjudice ni rendu »), avortement selon les stades (120 jours), euthanasie active interdite, don d'organes admis et vente refusée, PMA entre époux admise.",
          ],
        },
      ],
    },
    {
      id: "jonas",
      titre: "Responsabilité et technique (Jonas)",
      blocs: [
        {
          b: "p",
          t: "Le mot **responsabilité** a deux histoires. La première est celle du droit et de la morale : on est responsable de ce qu'on a fait, on en répond devant autrui. La seconde est récente : Hans Jonas en fait, en 1979, le principe d'une éthique tournée vers l'avenir, à l'âge où l'humanité a le pouvoir de détruire les conditions de sa propre vie. Cette section traite des deux, parce que la deuxième ne se comprend qu'à partir de la première.",
        },
        { b: "h", t: "Répondre de ses actes : imputation et responsabilité" },
        {
          b: "def",
          titre: "responsabilité",
          t: [
            "Être **responsable** (du latin *respondere*, répondre), c'est devoir répondre de ses actes, ou de ceux dont on a la charge, devant quelqu'un. On distingue :",
            "la **responsabilité rétrospective**, ou imputation, par laquelle on attribue à un agent une action passée et ses conséquences (elle sert à blâmer, à réparer, à punir) ; la **responsabilité prospective**, ou charge, par laquelle on est tenu de veiller sur quelque chose ou quelqu'un à l'avenir (le parent pour l'enfant, le gouvernant pour son peuple). Paul Ricœur (*Le juste*, 1995) montre que le sens contemporain passe de la première à la seconde. On distingue encore la responsabilité **juridique** (civile : réparer ; pénale : être puni) de la responsabilité **morale** (être digne de reproche).",
          ],
        },
        {
          b: "rem",
          titre: "Dans la tradition islamique",
          t: [
            "La responsabilité comme charge est un thème prophétique. Le hadith des « bergers » le dit pour tous les rôles sociaux :",
            "« Chacun de vous est un berger, et chacun de vous répondra de son troupeau » (al-Bukhārī, 893 ; Muslim, 1829) ; le texte arabe figure dans le chapitre « Le syllogisme ».",
            "La responsabilité devant Dieu suppose, en théologie, la capacité d'agir (*qudra*) : « Allah ne charge aucune âme au-delà de sa capacité » (Coran, 2:286 ; texte arabe dans le chapitre « Les paradoxes déontiques »). Le rapport du *taklīf* (la charge de l'obligation légale) à la capacité, et la question de savoir si Dieu peut charger d'un impossible, sont étudiés dans « Obligation et pouvoir ; rétribution ». La théorie du *kasb* (acquisition) d'al-Ījī, qui explique comment l'acte humain est imputable à l'homme bien qu'il soit créé par Dieu, est examinée dans « Al-Ījī : kasb, motif et responsabilité » (domaine « Philosophie de la nature »).",
          ],
        },
        { b: "h", t: "Responsabilité et libre arbitre" },
        {
          b: "p",
          t: "Un argument classique relie la responsabilité à la possibilité d'agir autrement. Il se reconstruit ainsi :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un agent n'est responsable d'un acte que s'il aurait pu agir autrement.",
            "Sans libre arbitre, un agent ne pourrait pas agir autrement.",
            "Donc, sans libre arbitre, personne n'est responsable : la responsabilité juridique serait fictive.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "¬r → ¬q"],
          conclusion: "¬r → ¬p",
          legende: "$p$ : « l'agent est responsable de son acte » ; $q$ : « il aurait pu agir autrement » ; $r$ : « il y a libre arbitre ». Valide : de la première prémisse on tire par contraposition $¬q → ¬p$ ; en l'enchaînant avec la seconde, on obtient la conclusion. La forme est sans défaut ; les objections portent sur les prémisses.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le compatibilisme", t: "Hobbes et Hume : la responsabilité requiert seulement l'absence de contrainte, c'est-à-dire que l'acte vienne des désirs et des décisions de l'agent. La prémisse 1 est alors fausse, ou comprise autrement (« aurait pu agir autrement s'il l'avait voulu »)." },
            { titre: "Frankfurt (1969)", t: "Harry Frankfurt imagine des cas où un agent ne pouvait pas agir autrement (un dispositif aurait forcé l'acte s'il n'avait pas choisi de lui-même de le faire), et où il reste pourtant responsable : le principe des possibilités alternatives serait faux." },
            { titre: "Strawson (1962)", t: "Peter Strawson (« Freedom and Resentment ») soutient que nos attitudes de ressentiment et de gratitude précèdent toute théorie du libre arbitre ; on ne peut y renoncer sans perdre la relation entre personnes." },
            { titre: "Responsabilité et utilité", t: "J. J. C. Smart distingue la responsabilité morale de l'utilité sociale de la sanction : on peut punir pour dissuader sans supposer le libre arbitre." },
          ],
        },
        {
          b: "p",
          t: "Voir aussi « Déontologie et conséquentialisme » pour la distinction entre responsabilité et conviction, qui porte sur un autre sujet : non pas l'imputabilité d'un acte passé, mais la manière dont l'agent doit tenir compte des conséquences en agissant.",
        },
        { b: "h", t: "Jonas et la civilisation technologique" },
        {
          b: "histoire",
          titre: "Hans Jonas (1903-1993)",
          t: "Philosophe d'origine allemande, élève de Husserl, Heidegger et Bultmann, ami de Hannah Arendt. Juif, il quitte l'Allemagne en 1933, combat dans la Brigade juive de l'armée britannique pendant la guerre ; sa mère est morte à Auschwitz. Il enseigne ensuite aux États-Unis (New School for Social Research, New York). Il publie *Le phénomène de la vie* (1966), puis *Das Prinzip Verantwortung* (1979 ; *Le principe responsabilité. Une éthique pour la civilisation technologique*, traduction de Jean Greisch, Cerf, 1990). Il est aussi l'auteur d'un petit livre sur *Le concept de Dieu après Auschwitz* (1984).",
        },
        {
          b: "p",
          t: "Le point de départ de Jonas est un constat : la technique moderne a changé la nature de l'agir humain. Les éthiques traditionnelles (celles de Kant, des Anciens, des théologiens) supposaient quatre choses. L'agir sur la nature était moralement neutre, parce que la nature était supposée stable et indestructible. L'éthique concernait seulement les rapports entre humains. Elle portait sur le proche, dans l'espace et le temps (le voisin, le contemporain). Elle supposait une réciprocité (on répond de ses actes devant ses pairs). Aujourd'hui, le pouvoir de la technique est **cumulatif** (ses effets s'ajoutent et se transmettent), **collectif** (aucun acteur n'est seul à l'origine), **irréversible** et d'une portée qui dépasse les générations. Il peut menacer l'existence de l'humanité et la vie sur terre. On se trouve devant un pouvoir sans précédent, et une éthique qui n'a pas été pensée pour lui.",
        },
        { b: "h", t: "L'impératif de responsabilité et l'heuristique de la peur" },
        {
          b: "p",
          t: "Jonas propose un **impératif nouveau**, qu'il formule de plusieurs façons (*Le principe responsabilité*, chap. 1). Sa forme positive (agis de façon que les effets de ton action soient compatibles avec la permanence d'une vie authentiquement humaine sur terre) est citée dans « Neurosciences cognitives et alternatives au cognitivisme ». Dans sa forme négative : n'agis pas de telle sorte que les effets de ton action détruisent la possibilité future d'une telle vie ; ne compromets pas les conditions de la survie indéfinie de l'humanité. Une troisième forme dit : inclus dans ton choix actuel l'intégrité future de l'homme comme objet secondaire de ton vouloir. Au fond, il faut qu'il y ait une humanité, avant toute autre fin : c'est ce que Jonas appelle l'impératif ontologique.",
        },
        {
          b: "p",
          t: "Il diffère de l'impératif catégorique de Kant (voir « Déontologie et conséquentialisme ») sur trois points. Le critère de Kant est la **non-contradiction** de la maxime universalisée ; celui de Jonas est la **compatibilité des effets avec la vie**. Kant demande que chacun puisse vouloir la maxime sans contradiction ; Jonas ne demande aucune réciprocité, mais une **responsabilité asymétrique** envers ceux qui ne sont pas encore là. Enfin, Kant juge la maxime de l'agent individuel, Jonas s'adresse aux acteurs collectifs, dont les politiques portent sur le long terme.",
        },
        {
          b: "def",
          titre: "heuristique de la peur",
          t: "Comment savoir ce qu'il faut protéger, puisque l'humanité n'a pas d'expérience de sa propre destruction ? Jonas répond par une **heuristique** (une méthode de découverte) **de la peur** : c'est en nous représentant le pire que nous pouvons percevoir ce qui est en jeu et qui vaut. Quand on hésite, le pronostic de malheur a priorité sur le pronostic de bonheur : on ne parie pas avec l'enjeu de l'humanité. La peur n'est pas ici une émotion qui paralyse ; elle est une disposition de l'attention qui sert à discerner. Jonas écrit en substance que l'éthique ne doit pas craindre de faire appel à la peur.",
        },
        {
          b: "piege",
          titre: "Deux « éthiques de la responsabilité » à ne pas confondre",
          t: "Max Weber (*Le savant et le politique*, conférences de 1917 et 1919) oppose l'**éthique de la responsabilité**, où l'agent répond des conséquences prévisibles de ses actes, à l'éthique de la conviction (voir « Déontologie et conséquentialisme »). Elle porte sur l'action politique d'un acteur précis et sur les effets prévisibles à court ou moyen terme. L'éthique de Jonas porte sur l'avenir lointain de l'humanité et de la nature, sur des effets incertains, et elle demande des restrictions. Les deux emploient le même mot, mais ce ne sont pas les mêmes théories. Une source de ce chapitre attribue par ailleurs l'expression « éthique de la responsabilité » au dernier Husserl : cela n'est pas établi ici, et le seul usage certain est celui de Weber.",
        },
        { b: "h", t: "Le fondement : une métaphysique de la vie" },
        {
          b: "p",
          t: "Jonas ne veut pas que son impératif reste un simple décret. Il cherche un **fondement ontologique**, qu'il tire d'une phénoménologie de la vie (*Le phénomène de la vie*, 1966), poussée jusqu'à une métaphysique. On peut reconstruire ainsi, d'après la version qu'en rapporte Hervé Barreau, la démarche de l'argument.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La technoscience menace l'essence et l'existence de l'homme et de la nature.",
            "La vie est une valeur première, car tout être vivant poursuit sa propre vie comme une fin : un organisme affirme son être, il s'oppose au non-être.",
            "L'homme est le seul être capable de responsabilité : il peut répondre de la vie des autres, et donc il le doit.",
            "Donc l'homme a la responsabilité de préserver la vie, ce qui impose des restrictions de production et de consommation, quand l'utile et l'agréable passent avant le nécessaire et le vital.",
          ],
        },
        {
          b: "p",
          t: "La conclusion est que l'éthique doit reposer sur une métaphysique de la vie. Le modèle de toute responsabilité est, pour Jonas, celui du **parent et du nouveau-né** : le souffle de l'enfant, dit-il, adresse à l'entourage un « tu dois » ; la responsabilité n'est pas réciproque, elle est une charge dont l'objet est vulnérable. Le deuxième modèle est celui de l'homme d'État, responsable d'un peuple. Cette métaphysique est discutée. On y objecte que le passage de l'être au devoir-être est illégitime (la « loi de Hume » rappelée dans « Métaéthique, valeurs et faits ») ; Jonas répond que l'être qui poursuit une fin contient déjà une valeur, de sorte que la frontière entre le descriptif et le prescriptif est plus poreuse qu'on ne le dit. On objecte aussi qu'une éthique de la peur et de la restriction est autoritaire : Jonas, qui s'oppose au *Principe espérance* du marxiste Ernst Bloch (utopie et progrès sans limites), laisse entendre qu'un pouvoir fort serait peut-être nécessaire, ce que ses critiques jugent contraire à la démocratie.",
        },
        { b: "h", t: "Principe de précaution et développement durable" },
        {
          b: "p",
          t: "Jonas est souvent cité comme source du **principe de précaution**. L'affirmation demande de la mesure. Le principe est formulé juridiquement par la Déclaration de Rio (1992, principe 15) : en cas de risque de dommage grave ou irréversible, l'absence de certitude scientifique absolue ne doit pas retarder l'adoption de mesures effectives. Il est inscrit en France dans la loi Barnier (1995), puis à l'article 5 de la Charte de l'environnement (2004), de valeur constitutionnelle depuis 2005. Une notion allemande voisine, le *Vorsorgeprinzip* (principe de prévoyance), est née dans les années 1970 en droit de l'environnement. L'influence de Jonas est réelle sur la réflexion, mais elle n'en fait pas l'inventeur du principe. Quant au **développement durable** (rapport Brundtland, 1987 : répondre aux besoins du présent sans compromettre ceux des générations futures), on peut dire qu'il est lié par filiation de pensée à la responsabilité envers les générations futures, non qu'il en soit issu : la source de ce chapitre qui dit que Jonas a « engendré » le développement durable va trop loin.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Prévention", t: "Agir contre un risque **connu** et probabilisable (on sait que le tabac cause des cancers). Elle repose sur le calcul." },
            { titre: "Précaution", t: "Agir malgré une **incertitude** scientifique sur un risque grave et irréversible. Elle ne se réduit pas au refus de toute innovation : elle suppose des mesures proportionnées, provisoires et révisables, et un effort de recherche." },
            { titre: "Critiques", t: "Cass Sunstein (*Laws of Fear*, 2005) soutient que le principe, appliqué à la lettre, paralyse, parce que toute option, y compris l'inaction, comporte des risques. Jean-Pierre Dupuy (*Pour un catastrophisme éclairé*, 2002) en propose une version : agir comme si la catastrophe était certaine, pour l'éviter." },
          ],
        },
        { b: "h", t: "D'autres penseurs de la technique" },
        {
          b: "p",
          t: "Jonas n'est pas isolé. Jacques Ellul (*La Technique ou l'enjeu du siècle*, 1954) décrit la technique comme un système autonome qui impose sa propre logique d'efficacité. Günther Anders (*L'obsolescence de l'homme*, 1956) parle d'un « décalage prométhéen » : l'homme ne peut plus se représenter ni sentir la portée de ce qu'il produit. Karl-Otto Apel étend l'éthique de la discussion à une **macro-éthique de la coresponsabilité** pour les effets collectifs de l'action (*Discussion et responsabilité*, 1988). Tous partagent l'idée que l'éthique doit se mesurer au pouvoir réel de la technique.",
        },
        {
          b: "p",
          t: "Un auteur de philosophie des sciences rattache ces trois penseurs à une **éthique des limites**. Il part de la distinction usuelle entre morale (corps de normes : impératifs et interdits) et éthique (réflexion argumentée sur ces normes et sur les fins de l'action), exposée dans « Qu'est-ce que la philosophie morale ? ». Il note le risque d'une éthique sans limite, qui finirait par douter de la vérité même et glisserait au relativisme, et lui oppose un « pessimisme de méthode », dont l'heuristique de la peur est la forme chez Jonas.",
        },
        {
          b: "rem",
          titre: "La technique et la responsabilité dans la perspective islamique",
          t: [
            "Pour la théologie, la responsabilité envers l'avenir se lie à deux notions : le **vicariat** (*khilāfa*) et le **dépôt** (*amāna*). L'homme est établi sur terre comme lieutenant :",
            "« إِنِّى جَاعِلٌ فِى ٱلْأَرْضِ خَلِيفَةً » — « Je vais établir sur terre un vicaire (khalīfa) » (Coran, 2:30, extrait). Le sens exact de *khalīfa* (successeur, lieutenant, représentant) est débattu par les exégètes ; la plupart y lisent une charge, donc une responsabilité.",
            "« ظَهَرَ ٱلْفَسَادُ فِى ٱلْبَرِّ وَٱلْبَحْرِ بِمَا كَسَبَتْ أَيْدِى ٱلنَّاسِ » — « La corruption est apparue sur terre et sur mer, à cause de ce que les mains des hommes ont acquis » (Coran, 30:41, extrait). Les auteurs contemporains de l'écologie musulmane y lisent un avertissement que l'on rapproche de la crise écologique ; c'est une lecture actualisante, que les exégètes classiques n'ont pas formulée en ces termes.",
            "Un hadith rapporté notamment par Aḥmad et par al-Bukhārī dans *al-Adab al-mufrad* dit que si l'Heure arrive alors que l'un de vous tient un plant, il doit le planter s'il le peut : l'effort pour le bien de ce qui vient après vaut même devant la fin du monde. La ressemblance avec Jonas est de thème, non de doctrine : chez les juristes, la limite du pouvoir sur la nature vient des interdits (corruption, gaspillage, dommage) et des objectifs de la loi, pas d'une métaphysique de la vie.",
          ],
        },
        {
          b: "retenir",
          t: [
            "La responsabilité se dit rétrospectivement (imputation) et prospectivement (charge) ; l'argument « pas de libre arbitre, pas de responsabilité » est valide en forme, et discuté dans ses prémisses (compatibilisme, Frankfurt, Strawson).",
            "Jonas (*Le principe responsabilité*, 1979 ; traduction française 1990) : la technique moderne est cumulative, collective, irréversible ; il faut une éthique de l'avenir lointain, avec un impératif de permanence d'une vie authentiquement humaine.",
            "L'heuristique de la peur donne priorité au pire pronostic en cas de doute ; le fondement est une métaphysique de la vie, dont le modèle est la responsabilité du parent pour l'enfant (asymétrique).",
            "Ne pas confondre l'éthique de la responsabilité de Weber (conséquences prévisibles de l'action politique) et celle de Jonas (avenir de l'humanité).",
            "Le principe de précaution (Rio, 1992) et le développement durable (1987) sont proches de Jonas par la pensée, non issus de lui ; la précaution suppose des mesures proportionnées et révisables.",
            "En islam : *khilāfa*, *amāna*, interdit de la corruption sur terre ; responsabilité de chacun devant son troupeau.",
          ],
        },
      ],
    },
    {
      id: "science-ethique",
      titre: "Science, marchandisation et éthique",
      blocs: [
        {
          b: "p",
          t: "La section sur la bioéthique a montré que l'éthique risque de devenir un sous-produit de la technique. Il reste à voir le rapport de la science elle-même aux valeurs : choisit-elle ses fins ? Peut-elle fournir ses propres garde-fous ? Que devient la science quand elle se fait marchandise ? Les chapitres du domaine « Philosophie des sciences » traitent de l'épistémologie de ces questions (voir « Savoir et pouvoir : marchandisation, idéologie, discours » et « Individualisme et holisme, explication et compréhension, valeurs »). On se limite ici à leur versant éthique.",
        },
        { b: "h", t: "La science ne fournit pas ses garde-fous" },
        {
          b: "p",
          t: "Dans les sociétés laïques et techniciennes, la science semble arbitrer : on invoque ce que « disent les études » pour trancher des questions de politique, de santé, de consommation. Cela conduit à des **abus du langage scientifique**, mis au service d'intérêts politiques ou commerciaux (une publicité qui se pare d'un vocabulaire de laboratoire, un argument d'autorité qui dissimule un choix de valeurs). Les garde-fous éthiques relèvent de la cohésion sociale, du débat et du droit ; ils ne se déduisent pas de la science. On retrouve la séparation des faits et des valeurs de Hume et de Weber (voir « Métaéthique, valeurs et faits », section sur la science et la morale). Cette séparation n'implique pas que la science soit sans responsabilité : elle implique qu'elle ne suffit pas à dire ce qu'il faut en faire.",
        },
        { b: "h", t: "Le choix des problèmes est un choix politique" },
        {
          b: "p",
          t: "Dans un texte sur la marchandisation des sciences sociales, Claude Ake soutient que lutter contre la marchandisation est d'abord une entreprise **politique** et accessoirement scientifique. L'argument se reconstruit ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Choisir quels problèmes résoudre, quels intérêts servir et quelles valeurs privilégier est une décision politique.",
            "La science ne peut pas trancher seule ce choix.",
            "Donc l'engagement fait partie de la pratique scientifique : le chercheur ne peut se prétendre neutre.",
          ],
        },
        {
          b: "p",
          t: "Ake y ajoute que l'engagement des spécialistes au service des intérêts des masses stimule la science, en la plaçant devant les vrais problèmes. **Objection** : l'engagement risque de biaiser les résultats ; Philippe Braillard, contre l'illusion positiviste, ne tient pas non plus la critique idéologique pour une simple technique. Il faut distinguer deux notions que la discussion confond souvent : la **neutralité** (l'absence d'engagement) et l'**objectivité** (le contrôle public des méthodes et des preuves). On peut être engagé et objectif, si l'on expose ses choix de valeur et si l'on soumet ses résultats à la critique ; la neutralité, elle, est souvent une illusion (la neutralité axiologique de Weber est étudiée dans « Individualisme et holisme, explication et compréhension, valeurs »). La question « le choix des valeurs servies par les sciences sociales est-il une décision scientifique ? » reçoit donc une réponse nette : non, il est politique, même si la science l'éclaire.",
        },
        {
          b: "p",
          t: "Cette position se distingue du **scepticisme axiologique** (voir la section « Pluralisme, démocratie, multiculturalisme ») : le pragmatisme demande au scientifique de prendre acte de la pluralité et de l'indécidabilité objective des valeurs *sans* tomber dans le scepticisme axiologique, le cynisme ou le retrait. Le retrait, qui paraît scientifiquement prudent, serait éthiquement intenable, voire scandaleux. C'est l'**engagement du scientifique** (Frydman, 2017) : accepter qu'on ne peut séparer connaissance et responsabilité dans le monde.",
        },
        { b: "h", t: "Universaliser une rationalité n'est pas fonder une morale" },
        {
          b: "p",
          t: "Le géographe brésilien Milton Santos (1926-2001), dans le numéro de la *Revue internationale des sciences sociales* consacré en 1984 à l'épistémologie des sciences sociales, décrit une universalisation de la production, des échanges, du capital, de la marchandise, des prix, de l'argent, des finances, des techniques, du marché du travail, mais aussi des goûts, de la culture et des modèles de vie. Cette universalité est d'abord **économique**, puis culturelle et morale : une rationalité au service du capital se trouve érigée en moralité universelle (une « idéologie marchande »), et l'homme se trouve menacé d'une aliénation totale. Dans une « mondialisation perverse », la concentration de l'économie et du pouvoir, la culture de masse, la scientifisation de la bureaucratie et la centralisation de l'information aggravent les inégalités, l'oppression et la désintégration de l'individu ; la science elle-même est atteinte. Reconstruit en argument :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La mondialisation actuelle concentre le pouvoir et l'information.",
            "Elle accroît les inégalités.",
            "La science est soumise aux mêmes forces.",
            "Donc la science est pervertie : ses finalités sont dictées par le profit.",
          ],
        },
        {
          b: "piege",
          titre: "Universalité de fait et universalité de droit",
          t: "L'universalité de **fait** est la diffusion d'un modèle (le marché, la technique) ; l'universalité de **droit** est la validité d'une valeur pour tous (voir « Droits de l'homme : universalité et relativisme »). Confondre les deux revient à croire qu'une rationalité universellement répandue est, par là même, une morale universellement fondée : c'est faux. La diffusion d'une rationalité instrumentale (choisir les moyens les plus efficaces pour une fin donnée) n'est pas un accord sur des valeurs. C'est exactement la distinction que fait Habermas entre l'agir stratégique et l'agir communicationnel (voir la section sur l'éthique de la discussion). Les thèses de Santos sont des thèses critiques : elles se discutent comme toute thèse empirique et politique, par leurs données et leurs alternatives.",
        },
        { b: "h", t: "L'impératif technologique" },
        {
          b: "def",
          titre: "impératif technologique",
          t: "L'**impératif technologique** est l'idée que ce qui est techniquement possible doit être fait. Contre lui, Santos observe que la science économique organise ses postulats autour d'équations techniques rigides, et qu'il faut subordonner les choix techniques à des finalités plus larges que l'économie. C'est une question non technique, qui relève des sciences sociales, dont la responsabilité s'accroît. Le possible technique n'est pas le désirable : nombre de combinaisons désormais possibles ne sont pas souhaitables.",
        },
        {
          b: "p",
          t: "L'impératif technologique repose sur un glissement du possible au permis, puis au souhaitable. On peut le résumer en trois niveaux : *ce qu'on peut faire* (le possible), *ce qu'on a le droit de faire* (le permis, qui relève du droit et de la morale), *ce qu'il vaut mieux faire* (le souhaitable). Passer du premier au deuxième est une inférence que la logique ne valide pas (voir « Logique déontique », chapitre « Obligation, permission, interdiction »), et que l'éthique de Jonas refuse expressément. La formule *from chance to choice* (voir « Pluralisme, démocratie, multiculturalisme ») dit que le pouvoir nouveau nous oblige à choisir ce que le hasard réglait.",
        },
        { b: "h", t: "L'éthique de l'ingénieur" },
        {
          b: "p",
          t: "Une remarque de méthode relie l'éthique à l'épistémologie. Si les sciences de l'ingénieur n'ont pas d'identité propre, on ne peut en parler que par des moyens indirects, voire métaphoriques : « technologie » et « éthique » en sont alors des métaphores (l'« éthique » qui accompagne aujourd'hui les produits de l'ingénierie). Avec l'identité des sciences de l'ingénieur, établie dans « Modèles, technologie, sciences de l'ingénieur et objectivité », une **critique des discours éthiques** qui accompagnent les produits de l'ingénierie devient possible : on peut distinguer l'éthique qui limite la conception d'un produit de celle qui l'enrobe après coup.",
        },
        {
          b: "ex",
          titre: "La navette Challenger (1986)",
          t: "La veille du lancement de la navette Challenger (28 janvier 1986), des ingénieurs du fournisseur des propulseurs (dont Roger Boisjoly) avaient alerté sur le risque de défaillance des joints par temps froid. La direction a passé outre à leur recommandation. L'accident a coûté la vie aux sept membres de l'équipage. Le cas est un classique de l'éthique de l'ingénieur : responsabilité de l'expert qui avertit, pression de la hiérarchie et du calendrier, devoir de refuser de signer. Il illustre aussi l'écart entre un code de déontologie et son application.",
        },
        { b: "h", t: "La responsabilité des entreprises" },
        {
          b: "p",
          t: "Les entreprises ont, selon une doctrine répandue, le devoir de rendre compte à la société civile des conséquences environnementales et sociales de leur activité. Deux positions s'opposent. Milton Friedman (« The Social Responsibility of Business is to Increase its Profits », 1970) soutient que la seule responsabilité de l'entreprise est de faire du profit dans le respect des lois. La **théorie des parties prenantes** (R. Edward Freeman, *Strategic Management: A Stakeholder Approach*, 1984) soutient que l'entreprise doit tenir compte de tous ceux que son action affecte : salariés, clients, riverains, générations futures. En France, la loi du 27 mars 2017 sur le devoir de vigilance oblige les grandes sociétés à prévenir les atteintes graves aux droits humains et à l'environnement dans leur chaîne d'activité. C'est un cas d'éthique des affaires (voir la section sur la bioéthique pour la naissance de l'éthique appliquée) et de responsabilité prospective au sens de Jonas.",
        },
        {
          b: "p",
          t: "La tradition islamique pose elle aussi la question des fins de la science : la notion de science profitable (*ʿilm nāfiʿ*), l'invocation du Prophète contre une science qui ne profite pas (Muslim, 2722) et la hiérarchie des savoirs d'al-Ghazālī sont exposées dans les chapitres « Savoir et pouvoir : marchandisation, idéologie, discours » et « Science et philosophie : querelle, autonomisation, apports ». Le point propre à l'éthique est que la finalité des savoirs y est posée en termes de **bien commun** (*maṣlaḥa*) plutôt que de neutralité, ce qui rapproche cette tradition de l'engagement que défend Ake, sans en partager les prémisses.",
        },
        {
          b: "retenir",
          t: [
            "La science ne fournit pas ses garde-fous éthiques : elle peut être détournée par le langage scientifique, et son usage relève du débat et du droit.",
            "Le choix des problèmes et des valeurs est politique : il faut distinguer la neutralité (illusoire) de l'objectivité (contrôle des méthodes) ; le scepticisme axiologique, le cynisme et le retrait sont intenables.",
            "L'universalité de fait (diffusion d'une rationalité) n'est pas l'universalité de droit (une valeur valable pour tous) ; la mondialisation concentre pouvoir et information (Santos).",
            "Impératif technologique : le possible n'est ni le permis ni le souhaitable ; il faut subordonner les choix techniques à des finalités plus larges.",
            "L'éthique de l'ingénieur (Challenger) et la responsabilité des entreprises (Friedman contre les parties prenantes ; devoir de vigilance) sont des cas d'éthique appliquée.",
          ],
        },
      ],
    },
    {
      id: "care-animaux",
      titre: "Care et éthique animale",
      blocs: [
        {
          b: "p",
          t: "Les éthiques de la justice (Rawls) et de la discussion (Habermas) partent de personnes autonomes, égales, capables d'argumenter. Deux questions les mettent en difficulté : celle des relations de dépendance (l'enfant, le malade, la personne âgée), et celle des êtres qui ne peuvent pas argumenter du tout (les animaux). L'éthique du care et l'éthique animale en font leur point de départ.",
        },
        { b: "h", t: "L'éthique du care" },
        {
          b: "def",
          titre: "éthique du care",
          t: "L'**éthique du care** (mot anglais qui dit à la fois le soin, la sollicitude et le souci) fait de l'attention aux besoins concrets d'autrui et de la relation de soin le cœur de la moralité. Elle s'oppose au primat des principes abstraits et de l'impartialité : une situation se juge dans son contexte, avec sensibilité, émotions et responsabilité envers des personnes particulières.",
        },
        {
          b: "histoire",
          titre: "Origines",
          t: "Carol Gilligan (*In a Different Voice*, 1982 ; traduction française *Une voix différente*) répond à Lawrence Kohlberg, dont l'échelle du développement moral place au sommet le raisonnement par principes universels de justice, et où les filles semblaient obtenir de moins bons résultats. Gilligan montre que beaucoup de filles raisonnent autrement, à partir des relations et de la responsabilité envers les autres : une « voix différente », qui n'est pas inférieure. Nel Noddings (*Caring*, 1984) et Joan Tronto (*Moral Boundaries*, 1993) développent le thème. Tronto en fait une notion **politique** et distingue des phases du soin : se soucier de (reconnaître un besoin), prendre en charge, donner des soins, recevoir des soins. En France, Sandra Laugier et Patricia Paperman (*Le souci des autres*, 2005), puis Fabienne Brugère (*L'éthique du care*, 2011), l'ont introduite.",
        },
        {
          b: "p",
          t: "L'éthique du care est apparentée à plusieurs autres pensées de la relation. À l'éthique de la responsabilité, au sens large d'une charge envers un être vulnérable (voir « Responsabilité et technique (Jonas) » ; elle ne se confond pas avec celle de Weber). À l'attention à l'autre chez Lévinas, pour qui le visage d'autrui oblige avant tout calcul. À la « spontanéité bienveillante » de Ricœur, la sollicitude (voir « Bonheur, sagesse et vertus »). Elle complète l'impartialité des éthiques de la justice par la prise en compte de la singularité (Laugier et Paperman) et de la subjectivité, du soin, de la sollicitude (Brugère).",
        },
        {
          b: "ex",
          titre: "Justice ou care ?",
          t: "Un devoir de soin envers un parent âgé relève plutôt du care : il ne se déduit pas d'un principe impartial (ce parent n'est pas n'importe quel vieillard), mais d'une relation particulière, d'une histoire, d'une dépendance qui engage. Un impôt pour financer les maisons de retraite relève de la justice distributive. Les deux éthiques ne s'excluent pas : on a des devoirs partiaux et des devoirs impartiaux, et la difficulté est de les articuler (voir l'hétérogénéité des principes dans « Déontologie et conséquentialisme »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Objection d'essentialisme", t: "Le care risque d'enfermer les femmes dans le rôle de soignantes. Gilligan et Tronto répondent que le care n'est pas une morale féminine par nature : c'est une pratique, que la division sociale du travail a confiée aux femmes, et que tous devraient partager." },
            { titre: "Objection de paternalisme", t: "Prendre soin peut devenir décider à la place d'autrui. Le care suppose, pour être juste, d'écouter la personne soignée (l'autonomie du principisme y reste nécessaire)." },
            { titre: "Objection de partialité", t: "Une éthique des relations proches ne dit rien des étrangers lointains. Tronto lui donne une dimension politique (un monde où l'on prend soin ensemble) ; Held et d'autres cherchent à étendre le soin aux institutions." },
            { titre: "Réponse à Rawls", t: "Susan Okin (voir la section sur Rawls) montre que la théorie de la justice a ignoré la famille, lieu des soins et des inégalités entre les sexes. Le care corrige ce point aveugle." },
          ],
        },
        {
          b: "rem",
          titre: "La miséricorde, le soin des parents : la tradition islamique",
          t: [
            "L'attribut divin de miséricorde (*raḥma* ; les noms *al-Raḥmān*, *al-Raḥīm*) fonde une éthique de la compassion entre humains :",
            "« ٱلرَّاحِمُونَ يَرْحَمُهُمُ ٱلرَّحْمَٰنُ » — « Les miséricordieux, le Tout-Miséricordieux leur fait miséricorde » (hadith rapporté par Abū Dāwūd, 4941, et al-Tirmidhī, 1924).",
            "Les devoirs envers les parents âgés en sont un cas typique :",
            "« Envers les père et mère, la bienfaisance : si l'un d'eux ou tous deux atteignent la vieillesse auprès de toi, ne leur dis pas *ouf* et ne les rudoie pas » (Coran, 17:23, extrait ; texte arabe dans le chapitre « Induction, analogie, absurde »).",
            "« وَٱخْفِضْ لَهُمَا جَنَاحَ ٱلذُّلِّ مِنَ ٱلرَّحْمَةِ » — « Abaisse devant eux l'aile de l'humilité, par miséricorde » (Coran, 17:24, extrait).",
            "Le droit classique y ajoute des obligations d'entretien (*nafaqa*) entre proches. La tradition connaît donc un devoir de soin particulier, spécifique et attentif aux relations, à côté de normes générales de justice (*ʿadl*) : elle les tient ensemble, ce que cherche aussi l'éthique du care.",
          ],
        },
        { b: "h", t: "Éthique animale : qui compte moralement ?" },
        {
          b: "p",
          t: "Où commence la morale ? Commence-t-elle avec l'humain, et ne concerne-t-elle que les humains ? La question de la **considérabilité morale** (le **statut moral**) est celle de savoir qui compte moralement, c'est-à-dire envers qui l'on a des devoirs. Le cours de Cournarie pose une thèse de départ : un monde où les animaux que nous sommes ne seraient pas devenus des hommes serait sans moralité, car la morale, comme pratique, suppose des agents capables de normes. Cela n'exclut pas d'étendre la considération morale aux animaux : c'est l'**éthique animale**.",
        },
        {
          b: "def",
          titre: "agent moral et patient moral",
          t: [
            "Un **agent moral** est un être capable de responsabilité : il peut comprendre des normes, agir par devoir, répondre de ses actes. Un **patient moral** est un être digne de considération morale, envers lequel on peut avoir des devoirs, qu'il soit ou non agent.",
            "Tout agent moral est aussi patient moral ; l'inverse est faux. Un nourrisson est un patient moral, et agent moral seulement potentiellement (il le deviendra) ; un animal est patient moral pour qui lui reconnaît ce statut ; une personne en démence avancée reste patient moral.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Descartes : l'animal-machine", t: "Les animaux seraient des automates sans pensée ni sensation véritable (*Lettre à More*, 1649). Aucun devoir envers eux. La thèse a peu de défenseurs aujourd'hui." },
            { titre: "Kant : des devoirs indirects", t: "Les animaux n'ont pas de dignité (ils ne sont pas des êtres raisonnables), mais la cruauté envers eux endurcit envers les hommes : on a un devoir indirect, envers l'humanité (*Métaphysique des mœurs*, Doctrine de la vertu, § 17)." },
            { titre: "Bentham : la sensibilité", t: "Le critère n'est ni la raison ni la parole : la question est de savoir si les animaux peuvent souffrir (*Introduction aux principes de la morale et de la législation*, 1789, chap. 17, note). Ce critère de la **sensibilité** (*sentience*) est repris par Peter Singer (*La libération animale*, 1975), qui accuse le **spécisme** (terme de Richard Ryder, 1970) de traiter les êtres selon l'espèce comme d'autres l'ont fait selon la race." },
            { titre: "Regan : des droits", t: "Tom Regan (*The Case for Animal Rights*, 1983) soutient que les animaux d'une certaine complexité sont des « sujets d'une vie » et ont une valeur inhérente, donc des droits qu'aucun calcul d'utilité ne peut écarter. Position déontologique, opposée à celle de Singer, qui est utilitariste." },
            { titre: "Les capacités (Nussbaum)", t: "Martha Nussbaum (*Frontiers of Justice*, 2006) étend l'approche des capacités aux animaux : chaque animal a des formes de vie propres, dont l'épanouissement compte." },
            { titre: "L'éthique de l'environnement", t: "Aldo Leopold (*A Sand County Almanac*, 1949) propose une « éthique de la terre » où la communauté morale inclut les sols, les eaux, les plantes ; Arne Næss (1973) parle d'écologie profonde. Le cercle de la considération s'étend aux écosystèmes." },
          ],
        },
        {
          b: "p",
          t: "L'opinion savante et le droit ont évolué : la Déclaration de Cambridge sur la conscience (2012) affirme que de nombreux animaux non humains possèdent les substrats neurologiques de la conscience ; en France, la loi du 16 février 2015 a modifié le Code civil (art. 515-14) pour qualifier les animaux d'« êtres vivants doués de sensibilité », tout en les soumettant au régime des biens. J. Alphonse déplore, dans son vocabulaire de métaphysique, que les affaires humaines n'admettent pas de **citoyenneté plus élargie** que celle des gouvernements humains. Cette remarque s'ajoute à l'idée de Jonas que les générations futures et la nature sont des objets de responsabilité (voir « Responsabilité et technique (Jonas) »).",
        },
        {
          b: "rem",
          titre: "Les animaux dans la tradition islamique",
          t: [
            "Le Coran range les animaux parmi les êtres qui forment des communautés :",
            "« وَمَا مِن دَآبَّةٍ فِى ٱلْأَرْضِ وَلَا طَٰٓئِرٍ يَطِيرُ بِجَنَاحَيْهِ إِلَّآ أُمَمٌ أَمْثَالُكُم » — « Il n'est pas de bête sur terre ni d'oiseau volant de ses ailes qui ne forme des communautés comme vous » (Coran, 6:38, extrait).",
            "Les hadiths rapportent des sanctions pour la cruauté (une femme entrée en Enfer à cause d'une chatte qu'elle avait enfermée : al-Bukhārī, 3318 ; Muslim, 2242) et des récompenses pour la compassion (un homme pardonné pour avoir donné à boire à un chien assoiffé : al-Bukhārī, 2363 ; Muslim, 2244). Un hadith rapporté par Muslim (1955) prescrit la bienfaisance (*iḥsān*) même dans l'abattage : aiguiser la lame et épargner l'animal. Les juristes déduisent des devoirs : nourrir l'animal dont on a la charge, ne pas le surcharger, ne pas le mutiler. Les animaux ne sont pas des *mukallaf* (ils ne sont pas chargés de l'obligation légale), mais ils sont des patients moraux. Le traité des *Épîtres des Frères de la Pureté* (Ikhwān al-Ṣafāʾ, Xe siècle) contient un célèbre débat où les animaux plaident contre l'homme devant le roi des djinns. La tradition ne répond donc pas à la question du statut animal par une doctrine unique, mais elle contient les matériaux d'une éthique de la considération.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Le care (Gilligan, Tronto, Noddings) place la relation et le soin au cœur de la morale ; il complète la justice impartiale plutôt qu'il ne la remplace, et affronte les objections d'essentialisme, de paternalisme et de partialité.",
            "La considérabilité morale se pose pour les animaux : agent moral et patient moral ne sont pas la même chose (nourrisson : patient moral, agent potentiel).",
            "Positions : animal-machine (Descartes), devoirs indirects (Kant), sensibilité (Bentham, Singer), droits (Regan), capacités (Nussbaum), éthique de la terre (Leopold).",
            "La tradition islamique connaît des devoirs précis de soin (parents) et de bienfaisance envers les animaux, sans doctrine unique du statut animal.",
          ],
        },
      ],
    },
  ],
  exercices: [
    qcm("e01", 1, ["sens-justice"], "Selon Aristote (Éthique à Nicomaque, livre V), comment se divise la justice particulière ?", [
      o("En justice distributive (répartir selon une proportion) et justice corrective (rétablir l'égalité rompue).", "C'est la division d'Aristote ; les scolastiques nomment la seconde « commutative ».", true),
      o("En justice divine et justice humaine.", "Ce n'est pas la division d'Aristote : la justice divine relève d'une autre question, celle des chapitres de théologie."),
      o("En justice formelle et justice matérielle.", "Distinction de la philosophie du droit moderne, non d'Aristote."),
      o("En justice sociale et justice pénale.", "La justice sociale est une notion moderne ; la justice pénale relève de la justice corrective ou rétributive."),
    ]),
    vf("e02", 1, ["sens-justice"], "Chaïm Perelman soutient qu'il n'existe qu'un seul critère de répartition juste : le mérite.", false, "Perelman (De la justice, 1945) dénombre six critères (la même chose, le mérite, les œuvres, les besoins, le rang, la loi), qui se contredisent : une théorie de la justice en choisit et hiérarchise."),
    qcm("e03", 1, ["rawls-procedure"], "Que ne connaissent pas les partenaires placés sous le voile d'ignorance ?", [
      o("Les faits généraux sur la société (rareté, lois de l'économie).", "Ils les connaissent : sans eux ils ne pourraient pas choisir de principes réalistes."),
      o("La place qu'ils occuperont dans la société, leurs talents et leur conception du bien.", "C'est le contenu du voile : il rend le choix impartial.", true),
      o("L'existence même d'une société à organiser.", "Ils savent qu'ils doivent choisir les règles d'une société."),
      o("Le fait qu'ils sont rationnels.", "Ils sont supposés rationnels (au sens instrumental)."),
    ]),
    vf("e04", 1, ["rawls-principes"], "Pour Rawls, le principe des libertés égales est prioritaire sur le principe de différence.", true, "La priorité est lexicale : les libertés fondamentales ne s'échangent pas contre des avantages économiques."),
    qcm("e05", 1, ["discussion"], "Quel philosophe est, avec Karl-Otto Apel, le principal représentant de l'éthique de la discussion ?", [
      o("John Rawls.", "Rawls représente le procéduralisme monologique, que Habermas critique."),
      o("Jürgen Habermas.", "Auteur de Morale et communication (1983) et des principes D et U.", true),
      o("Robert Nozick.", "Nozick défend une théorie de la justice comme titre de propriété (1974)."),
      o("Hans Jonas.", "Jonas est le philosophe de la responsabilité envers l'avenir (1979)."),
    ]),
    vf("e06", 1, ["droits-fondements"], "La Déclaration universelle des droits de l'homme a été adoptée par l'Assemblée générale des Nations unies le 10 décembre 1948.", true, "Elle fut adoptée à Paris (résolution 217 A) ; les deux pactes de 1966 lui ont donné une force obligatoire entre États parties."),
    qcm("e07", 1, ["principisme"], "Quels sont les quatre principes de Beauchamp et Childress ?", [
      o("Liberté, égalité, fraternité, laïcité.", "C'est la devise républicaine française, sans rapport avec le principisme."),
      o("Dignité, sacralité de la vie, précaution, proportionnalité.", "Ce sont d'autres principes, que la bioéthique ajoute à la liste sans les compter parmi les quatre."),
      o("Autonomie, bienfaisance, non-malfaisance, justice.", "Ce sont les quatre principes de Principles of Biomedical Ethics (1979).", true),
      o("Conviction, responsabilité, utilité, vertu.", "Mélange de notions étudiées ailleurs (Weber, utilitarisme, vertus)."),
    ]),
    qcm("e08", 1, ["multiculturalisme"], "Quel auteur est associé à la « politique de la reconnaissance » ?", [
      o("Robert Nozick.", "Nozick défend un État minimal et la justice comme titre de propriété."),
      o("Hans Jonas.", "Jonas est le penseur de la responsabilité envers les générations futures."),
      o("Charles Taylor.", "Son article « La politique de reconnaissance » (1992) est recueilli dans Multiculturalisme. Différence et démocratie.", true),
      o("John Rawls.", "Rawls défend la priorité du juste sur le bien, que le multiculturalisme met à l'épreuve."),
    ]),
    qcm("e09", 1, ["care"], "Qui est l'auteure de In a Different Voice (1982), texte fondateur de l'éthique du care ?", [
      o("Carol Gilligan.", "Elle répond à Kohlberg en décrivant une voix morale fondée sur la relation et la responsabilité.", true),
      o("Susan Okin.", "Okin critique la théorie de la justice au nom de la famille (1989), mais n'est pas l'auteure de ce livre."),
      o("Martha Nussbaum.", "Nussbaum est connue pour l'approche des capacités."),
      o("Hannah Arendt.", "Arendt est l'auteure du droit d'avoir des droits (1951)."),
    ]),
    nb("e10", 2, ["rawls-principes"], "Trois organisations sociales donnent aux positions haute, moyenne et basse les gains suivants : A : 15, 9, 1 ; B : 10, 7, 6 ; C : 8, 7, 5. Quel est le gain de la position basse garanti par l'option que choisit la règle du maximin ?", 6, "Les pires résultats sont 1 (A), 6 (B) et 5 (C). Le maximin choisit celle dont le pire résultat est le meilleur : B, qui garantit 6."),
    vf("e11", 2, ["rawls-critiques"], "Pour Nozick, une distribution est juste si elle résulte de transferts libres à partir d'une acquisition juste, quelle que soit la forme du résultat.", true, "C'est sa théorie de la justice comme titre de propriété (Anarchie, État et utopie, 1974), qui refuse de juger une répartition par son schéma final."),
    qcm("e12", 2, ["discussion-obj"], "Qu'est-ce que le décisionnisme moral ?", [
      o("La thèse selon laquelle une norme est valide quand la majorité l'a décidée.", "C'est confondre le décisionnisme avec la règle majoritaire."),
      o("La thèse selon laquelle la valeur d'une norme repose, en dernière instance, sur une décision sans arbitrage rationnel.", "C'est ce que contestent Apel et Habermas.", true),
      o("La thèse selon laquelle toute décision doit être précédée d'une discussion réelle.", "C'est plutôt le principe D."),
      o("La thèse selon laquelle les juges décident seuls de la validité des normes.", "Elle ne définit pas le décisionnisme moral."),
    ]),
    qcm("e13", 2, ["droits-universalite"], "Qui a critiqué en 1947, au nom du relativisme culturel, le projet de Déclaration universelle des droits de l'homme ?", [
      o("L'Association américaine d'anthropologie, avec Melville Herskovits.", "Elle y voyait l'expression d'une culture particulière.", true),
      o("Jürgen Habermas.", "Habermas défend au contraire une validité universelle des droits."),
      o("Les auteurs de la Déclaration de Vienne.", "Cette conférence date de 1993 et réaffirme l'universalité."),
      o("Hans Jonas.", "Jonas n'a pas pris part à ce débat."),
    ]),
    qcm("e14", 2, ["principisme"], "Un médecin refuse un traitement que le patient demande, parce qu'il le croit nuisible. Quel principe est invoqué contre quel autre ?", [
      o("La justice contre la non-malfaisance.", "Aucune question de répartition de ressources n'est en jeu."),
      o("L'autonomie contre la bienfaisance.", "C'est l'inverse : le patient invoquerait son autonomie."),
      o("La bienfaisance contre l'autonomie.", "Le médecin veut le bien du patient contre sa demande : c'est le paternalisme.", true),
      o("La non-malfaisance contre la justice.", "Le conflit ne porte pas sur la justice."),
    ]),
    vf("e15", 2, ["animaux"], "Un nourrisson est un patient moral, et seulement potentiellement un agent moral.", true, "Il mérite la considération morale, mais n'est pas encore capable de responsabilité."),
    nb("e16", 2, ["bioethique"], "Un traitement offre 10 années de vie avec un coefficient de qualité de 0,6. Combien de QALY cela représente-t-il ?", 6, "Le QALY multiplie les années gagnées par un coefficient de qualité compris entre 0 et 1 : 10 × 0,6 = 6."),
    vf("e17", 2, ["jonas", "responsabilite"], "L'éthique de la responsabilité de Max Weber et celle de Hans Jonas sont la même théorie.", false, "Weber oppose la responsabilité (conséquences prévisibles de l'action politique) à la conviction ; Jonas pense la responsabilité envers l'avenir lointain de l'humanité. Le mot est le même, pas la théorie."),
    qcm("e18", 2, ["pluralisme"], "Le principe de subsidiarité confie en priorité la décision à…", [
      o("l'échelon le plus central, qui voit l'ensemble.", "C'est l'inverse de la subsidiarité."),
      o("l'échelon le plus proche de la personne capable de l'exercer.", "L'instance supérieure n'intervient qu'en appui, quand l'instance inférieure est défaillante.", true),
      o("l'instance religieuse.", "La doctrine sociale de l'Église l'a formulé, mais le principe n'attribue pas la décision à une instance religieuse."),
      o("le juge constitutionnel.", "Le principe ne porte pas sur le contrôle juridictionnel."),
    ]),
    qcm("e19", 2, ["care"], "Un devoir de soin envers un parent âgé relève plutôt de…", [
      o("l'éthique du care, qui part de relations particulières.", "Il se fonde sur une histoire et une dépendance, non sur un principe impartial.", true),
      o("la règle du maximin.", "Le maximin est une règle de décision en situation d'incertitude."),
      o("la justice distributive de Rawls.", "Elle concerne la structure de base de la société, non une relation particulière."),
      o("le principe U d'Habermas.", "U valide les normes générales, il ne fonde pas un devoir envers une personne donnée."),
    ]),
    {
      id: "e20",
      niveau: 3,
      notions: ["discussion"],
      type: "formaliser",
      phrase: "La norme est valide si et seulement si Ali, Zoé et Yanis peuvent tous accepter les conséquences prévisibles de son observance universelle.",
      dictionnaire: {
        p: "Ali peut accepter les conséquences prévisibles de l'observance universelle de la norme",
        q: "Zoé peut accepter ces conséquences",
        r: "Yanis peut accepter ces conséquences",
        s: "la norme est valide",
      },
      attendue: "s ↔ (p ∧ q ∧ r)",
      explication: "C'est le principe U réduit à trois personnes concernées : l'équivalence entre la validité et la conjonction des trois acceptations.",
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["rawls-procedure"],
      type: "formaliser",
      phrase: "Les partenaires ne choisissent les deux principes de Rawls que s'ils ignorent leur place dans la société et sont rationnels.",
      dictionnaire: {
        p: "les partenaires ignorent leur place dans la société",
        q: "les partenaires choisissent les deux principes de Rawls",
        r: "les partenaires sont rationnels",
      },
      attendue: "q → (p ∧ r)",
      explication: "« Ne… que si » exprime une condition nécessaire : choisir les principes entraîne ignorer sa place et être rationnel.",
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["responsabilite"],
      type: "validite",
      consigne: "p : l'agent est responsable ; q : il aurait pu agir autrement ; r : il y a libre arbitre. L'argument est-il valide ?",
      premisses: ["p → q", "¬r → ¬q"],
      conclusion: "¬r → ¬p",
      explication: "Valide : supposons ¬r ; la seconde prémisse donne ¬q ; la première, par contraposition, donne alors ¬p. Les objections portent sur les prémisses (compatibilisme, cas de Frankfurt), non sur la forme.",
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["droits-fondements"],
      type: "validite",
      consigne: "p : les normes sont seulement hypothétiques, au sens d'équivalentes à n'importe quelle autre ; q : le régime est instable. D'après l'argument politique, p entraîne q. Peut-on conclure de l'instabilité observée que les normes sont seulement hypothétiques ?",
      premisses: ["p → q", "q"],
      conclusion: "p",
      explication: "Non valide (affirmation du conséquent) : si p est faux et q vrai, les prémisses sont vraies et la conclusion fausse. L'instabilité d'un régime peut avoir d'autres causes.",
    },
    qcm("e24", 3, ["discussion-obj"], "Quelle objection Apel reconnaît-il lui-même à l'éthique de la discussion ?", [
      o("Elle ignore les conséquences de l'application d'une norme.", "Faux : le principe U contient une exigence conséquentialiste."),
      o("Elle est monologique, comme celle de Rawls.", "Faux : elle est dialogique."),
      o("On ne peut contraindre quelqu'un par des arguments à décider d'agir moralement : la question « pourquoi être moral ? » reste ouverte au sens existentiel.", "C'est la distinction entre la question existentielle et la question métaéthique du fondement.", true),
      o("Elle suppose une communauté réelle et illimitée de discussion.", "Faux : la communauté est idéale, c'est une idée régulatrice."),
    ]),
    qcm("e25", 3, ["science-ethique"], "Quelle distinction faut-il faire pour répondre à l'objection selon laquelle l'engagement du chercheur biaise ses résultats ?", [
      o("Entre neutralité (absence d'engagement) et objectivité (contrôle public des méthodes et des preuves).", "On peut être engagé et objectif, si l'on expose ses choix et soumet ses résultats à la critique.", true),
      o("Entre sciences de la nature et sciences sociales.", "Elle ne répond pas à l'objection : le problème se pose dans les deux cas."),
      o("Entre théorie et pratique.", "Elle ne sépare pas l'engagement du contrôle des méthodes."),
      o("Entre vrai et vraisemblable.", "C'est une distinction épistémique, étrangère à celle-ci."),
    ]),
    nb("e26", 3, ["bioethique-islam"], "Le hadith d'Ibn Masʿūd décrit trois périodes de quarante jours (nuṭfa, ʿalaqa, muḍgha), après lesquelles l'ange est envoyé pour insuffler l'esprit. Après combien de jours en tout l'insufflation a-t-elle lieu ?", 120, "3 × 40 = 120 jours : c'est le repère que les juristes retiennent pour distinguer les stades de la ḥurma de l'embryon."),
    qcm("e27", 3, ["droits-universalite"], "Qu'est-ce qui distingue l'universalité de fait de l'universalité de droit ?", [
      o("La première concerne les droits, la seconde les faits.", "C'est l'inverse : la première est un fait."),
      o("La première est la diffusion d'un modèle ; la seconde est la validité d'une valeur pour tous.", "La diffusion mondiale du marché ou d'une technique ne prouve pas qu'une valeur vaille pour tous.", true),
      o("La première est plus ancienne que la seconde.", "Aucune distinction d'âge n'est en jeu."),
      o("Elles désignent la même chose.", "Les confondre revient à croire qu'une rationalité répandue est une morale fondée."),
    ]),
    vf("e28", 3, ["bioethique-islam"], "Selon la grande majorité des conseils contemporains de jurisconsultes, la vente d'organes est licite alors que le don est interdit.", false, "C'est l'inverse : le don est admis par la plupart des conseils (sous conditions, au nom du salut d'une vie), la vente est interdite par la grande majorité, car le corps est un dépôt (amāna)."),
    qcm("e29", 4, ["rawls-critiques"], "Quelle objection les communautariens (Sandel, MacIntyre, Taylor, Walzer) adressent-ils au voile d'ignorance ?", [
      o("Il suppose un moi désengagé, sans attaches, alors que nos identités se forment dans des communautés.", "C'est l'objection de Sandel, qui voit dans la position originelle un sujet sans histoire ni appartenance.", true),
      o("Il est trop favorable à l'utilitarisme.", "Rawls construit son voile contre l'utilitarisme."),
      o("Il suppose que les partenaires sont altruistes.", "Au contraire : ils sont supposés rationnels et désintéressés au sens instrumental."),
      o("Il ne protège pas les libertés fondamentales.", "Le premier principe, prioritaire, les protège."),
    ]),
    qcm("e30", 4, ["discussion", "rawls-procedure"], "En quoi le procéduralisme d'Habermas diffère-t-il de celui de Rawls ?", [
      o("Chez Rawls chacun choisit seul sous le voile, comme n'importe qui ; chez Habermas la norme n'est valide que si les concernés l'acceptent à l'issue d'une discussion réelle.", "Monologique contre dialogique : une délibération intérieure, même répétée par tous, ne suffit pas.", true),
      o("Rawls exige une discussion réelle, Habermas un calcul solitaire.", "C'est l'inverse."),
      o("Habermas rejette toute prétention à l'universalité.", "Le principe U est un principe d'universalisation."),
      o("Rawls fonde la justice sur une religion, Habermas sur la science.", "Ni l'un ni l'autre."),
    ]),
    qcm("e31", 4, ["jonas"], "En quoi l'impératif de Jonas diffère-t-il de l'impératif catégorique de Kant ?", [
      o("Il juge la compatibilité des effets de l'action avec la permanence de la vie, vise des acteurs collectifs et pose une responsabilité asymétrique envers ceux qui ne sont pas encore là.", "Kant teste la non-contradiction de la maxime universalisée et suppose une réciprocité entre êtres raisonnables.", true),
      o("Il supprime toute référence aux conséquences.", "C'est l'inverse : les effets sont son critère."),
      o("Il s'adresse seulement aux individus.", "Jonas pense aux acteurs collectifs et à la politique."),
      o("Il n'exige aucune responsabilité envers l'avenir.", "L'avenir lointain est son objet."),
    ]),
    qcm("e32", 4, ["science-ethique"], "Une rationalité universellement répandue est-elle, par là même, une morale universellement fondée ?", [
      o("Oui, car ce qui est universel est valide.", "C'est confondre l'universalité de fait avec l'universalité de droit."),
      o("Oui, si elle sert le capital.", "La diffusion d'un modèle ne fonde pas une valeur."),
      o("Non : la diffusion d'une rationalité instrumentale n'est pas un accord sur des valeurs.", "Santos distingue l'universalisation économique de la validité morale ; Habermas distingue agir stratégique et agir communicationnel.", true),
      o("Cela dépend uniquement du nombre de pays concernés.", "Le nombre ne fait pas la validité."),
    ]),
    qcm("e33", 4, ["pluralisme"], "Sur la consultation (*shūrā*) invoquée par Coran 3:159 et 42:38, qu'est-ce qui est débattu entre les juristes ?", [
      o("Son existence : certains juristes la nient.", "Elle est reconnue par tous ; le débat porte sur sa portée."),
      o("Sa portée : conseil que le prince peut écarter, ou procédure obligatoire.", "C'est la division des juristes classiques et des auteurs contemporains.", true),
      o("Son contenu : elle ne concernerait que la prière.", "Les versets parlent de « l'affaire » et de ce qui regarde les croyants en commun."),
      o("Sa langue : elle ne se pratiquerait qu'en arabe.", "La langue n'est pas en cause."),
    ]),
    vf("e34", 4, ["droits-fondements"], "Pour Habermas, qualifier les droits de l'homme d'« innés » les met à l'abri de toute modification ou invalidation.", false, "L'adjectif les soustrait à la révision ordinaire du législateur (malentendu positiviste), mais ne les met pas à l'abri du sort de tout droit positif : ils peuvent être modifiés ou, après un changement de régime, invalidés. Universalité d'application et incontestabilité sont deux choses."),
    qcm("e35", 4, ["animaux"], "Qu'est-ce qui oppose Peter Singer et Tom Regan sur les animaux ?", [
      o("Singer fonde la considération sur la sensibilité et un calcul d'utilité ; Regan attribue des droits à des « sujets d'une vie », qu'aucun calcul d'utilité ne peut écarter.", "Singer est utilitariste, Regan déontologue.", true),
      o("Singer nie que les animaux souffrent.", "Faux : la souffrance est son critère."),
      o("Regan défend l'animal-machine de Descartes.", "Faux : il leur attribue une valeur inhérente."),
      o("Ils s'opposent sur la date de la Déclaration de Cambridge.", "Rien à voir : elle date de 2012."),
    ]),
    qcm("e36", 4, ["multiculturalisme"], "Pourquoi le multiculturalisme peut-il remettre en cause la priorité du juste sur le bien ?", [
      o("Parce que chaque communauté exige la reconnaissance publique de sa conception du bien, au risque d'une « guerre civile des conceptions du bien ».", "La neutralité de l'État devient difficile quand les droits vont au groupe.", true),
      o("Parce qu'il supprime les libertés fondamentales.", "Il ne les supprime pas, il discute leur forme."),
      o("Parce qu'il rétablit le jusnaturalisme.", "Aucun lien."),
      o("Parce qu'il ne concerne que les affaires privées.", "Il concerne l'espace public ; ce sont les conflits moraux privés qui sont inévitables."),
    ]),
    qcm("e37", 5, ["principisme", "bioethique"], "Un manuel affirme que le principisme a été formulé par Beauchamp, Childress et Ross. Que répondre ?", [
      o("C'est exact : Ross est le troisième coauteur de Principles of Biomedical Ethics.", "Faux : l'ouvrage est de Beauchamp et Childress."),
      o("C'est une erreur : le principisme est de Beauchamp et Childress (1979) ; Ross est l'auteur de la théorie des devoirs prima facie (1930), dont il s'inspire.", "Les principes du principisme valent à première vue et se pèsent au cas par cas, à la manière des devoirs de Ross.", true),
      o("C'est une erreur : le principisme est de Kant.", "Kant a influencé le principe d'autonomie, il n'a pas formulé le principisme."),
      o("C'est une erreur : le principisme est de Rawls.", "Rawls fournit la justice distributive, non le principisme."),
    ]),
    qcm("e38", 5, ["bioethique-islam"], "Pourquoi, dans le raisonnement juridique islamique, le consentement du patient ne suffit-il pas à rendre licite un acte qui détruirait sa vie ?", [
      o("Parce que le droit classique ignore le consentement.", "Faux : le consentement compte dans de nombreux cas."),
      o("Parce que la vie est un dépôt (amāna) et que certains droits sont des droits de Dieu, que la personne ne peut abandonner.", "C'est ce qui sépare ce cadre d'un principe d'autonomie sans limite ; voir aussi Coran, 4:29.", true),
      o("Parce que le Coran ne mentionne pas la vie.", "Faux : il en parle en 4:29, 5:32 et ailleurs."),
      o("Parce que les juristes refusent toute intervention médicale.", "Faux : se soigner est en général recommandé."),
    ]),
    vf("e39", 5, ["jonas"], "Jonas a inventé le principe de précaution et engendré le développement durable.", false, "Son influence sur la réflexion est réelle, mais le principe de précaution a des formulations juridiques indépendantes (Vorsorgeprinzip allemand des années 1970, Rio 1992) et le développement durable est défini par le rapport Brundtland (1987) : on parle de filiation de pensée, non d'origine."),
    qcm("e40", 5, ["responsabilite"], "Quelle prémisse de l'argument « pas de libre arbitre, pas de responsabilité » les cas de Frankfurt (1969) attaquent-ils ?", [
      o("La première : on n'est responsable que si l'on aurait pu agir autrement.", "Frankfurt imagine un agent qui ne pouvait pas agir autrement mais reste responsable : le principe des possibilités alternatives serait faux.", true),
      o("La seconde : sans libre arbitre on ne pourrait pas agir autrement.", "Elle est contestée par d'autres arguments, non par les cas de Frankfurt."),
      o("La conclusion : la responsabilité juridique serait fictive.", "La conclusion n'est pas une prémisse."),
      o("La forme : elle est invalide.", "La forme est valide (syllogisme hypothétique avec contraposition)."),
    ]),
  ],
};
