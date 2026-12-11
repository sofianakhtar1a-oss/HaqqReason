import type { Chapitre, Exercice } from "../../contenu/types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

export const metaethiqueValeurs: Chapitre = {
  id: "metaethique-valeurs",
  titre: "Métaéthique, valeurs et faits",
  resume:
    "Réalisme, émotivisme, rationalisme, relativisme, internalisme, Moore et la question ouverte, axiologie et valeurs, science et morale (Harris, Russell), morale et religion, dilemme d'Euthyphron.",
  notions: [
    { id: "second-ordre", nom: "Les questions de second ordre : sémantique, épistémologie et ontologie morales ; les sens de « bon »" },
    { id: "axes", nom: "Trois axes de classement : réalisme, cognitivisme, internalisme ; les sens d'« objectif »" },
    { id: "realisme", nom: "Réalisme moral (naturaliste, non naturaliste), théorie de l'erreur et objections" },
    { id: "rationalisme", nom: "Rationalisme, sentimentalisme et constructivisme moraux" },
    { id: "relativisme", nom: "Relativisme descriptif, métaéthique et normatif ; l'objection du progrès moral" },
    { id: "emotivisme", nom: "Émotivisme, prescriptivisme et expressivisme" },
    { id: "frege-geach", nom: "Le problème de Frege-Geach : raisonner avec des énoncés moraux" },
    { id: "moore", nom: "Moore : la question ouverte et le sophisme naturaliste" },
    { id: "hume", nom: "Hume : être et devoir-être, raison et passions" },
    { id: "internalisme", nom: "Internalisme et externalisme : le jugement moral suffit-il à motiver ?" },
    { id: "valeurs", nom: "Axiologie : valeur-devoir et valeur-désir, découvrir ou inventer les valeurs" },
    { id: "sens-moral", nom: "Origine du sens moral : conditionnement, table rase, syndérèse, fiṭra ; deux niveaux de valeurs (Quito)" },
    { id: "science-morale", nom: "Faits et valeurs : Harris, Shermer, Russell, évolution et fallacie génétique" },
    { id: "euthyphron", nom: "Le dilemme d'Euthyphron : deux cornes et issues" },
    { id: "religion", nom: "Morale et religion : fondement, autonomie, argument moral, commandement d'amour" },
  ],
  sections: [
    {
      id: "second-ordre",
      titre: "Les questions de second ordre",
      blocs: [
        {
          b: "p",
          t: "Le premier chapitre du domaine a distingué l'éthique normative, l'éthique appliquée et la métaéthique, et posé qu'une question de **second ordre** porte sur les concepts moraux eux-mêmes, non sur ce qu'il faut faire (voir « Qu'est-ce que la philosophie morale ? »). Ce chapitre-ci est tout entier du second ordre. Quand tu dis « voler est mal », la philosophie morale normative demande si c'est vrai et pourquoi ; la métaéthique demande ce que tu *fais* en le disant : tu décris un état du monde, tu exprimes une émotion, tu donnes un ordre ? Et si tu décris, de quoi est faite la chose décrite, et comment la connais-tu ?",
        },
        { b: "h", t: "Trois champs : sémantique, épistémologie, ontologie" },
        {
          b: "p",
          t: "On range d'ordinaire les questions de second ordre en trois champs (le découpage est celui de l'article « Métaéthique » de S. Lemaire dans l'*Encyclopédie philosophique*, 2016, repris par le cours de L. Cournarie étudié dans ce domaine).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sémantique morale", t: "Que signifient « bon », « mal », « devoir » ? Un énoncé moral décrit-il quelque chose (et alors il est vrai ou faux), exprime-t-il une émotion, prescrit-il une conduite ? Et que veut dire « parce que » dans « c'est mal parce que cela fait souffrir » ?" },
            { titre: "Épistémologie morale", t: "Comment connaîtrait-on d'éventuelles vérités morales : par intuition, par raison, par expérience, par révélation ? Qu'est-ce qui justifie de tenir certaines réponses morales pour meilleures que d'autres ? D'où vient que nous nous posions seulement des questions morales ?" },
            { titre: "Ontologie morale", t: "Y a-t-il des faits ou des propriétés morales ? Sont-elles des propriétés naturelles (le plaisir, la santé), des propriétés d'un genre à part, des projections de nos attitudes, des conventions ?" },
          ],
        },
        {
          b: "rem",
          titre: "Un quatrième champ : la psychologie morale",
          t: "On y ajoute souvent la question de la **motivation** : un jugement moral sincère suffit-il à pousser à agir ? Elle fait l'objet de la fin de la section « Moore, Hume, internalisme et externalisme ». Pour la tradition islamique, ces champs ne sont pas séparés : la querelle sur ḥusn et qubḥ mêle la question ontologique (la valeur est-elle dans l'acte ?), la question épistémologique (la raison la connaît-elle sans la Loi ?) et la question sémantique (que veut dire ḥasan ?). Le chapitre « L'éthique du kalām : cadre, sources et auteurs » donne la typologie des théories, et « Ḥusn et qubḥ : définitions et trois sens » analyse les sens des mots.",
        },
        { b: "h", t: "Le mot « bon » : trois usages" },
        {
          b: "p",
          t: "Le point de départ de la métaéthique est la polysémie de « bon ». Comparons trois énoncés.",
        },
        {
          b: "cartes",
          items: [
            { titre: "« Il est bon de faire A pour obtenir B »", t: "Usage **instrumental** : A est un moyen adapté à la fin B. L'énoncé relie deux faits ; il est vrai ou faux, vérifiable par l'expérience, et ne contient aucune évaluation morale. C'est la forme de l'impératif hypothétique de Kant (voir « Déontologie et conséquentialisme »)." },
            { titre: "« C'est un bon couteau »", t: "Usage **attributif** : l'adjectif ne s'applique qu'avec un genre de chose (un bon couteau, un bon voleur, un bon critique), et se mesure à ce que l'on attend de cette chose. P. Geach (« Good and Evil », *Analysis*, 1956) y voit la marque que « bon » n'est pas un adjectif comme « rouge » : un bon voleur n'est pas un bon être qui serait aussi voleur." },
            { titre: "« Il a bien fait de pardonner »", t: "Usage **évaluatif moral** : on loue un acte sans le rapporter à une fin donnée. C'est lui que la métaéthique interroge : est-il réductible aux deux autres ? Moore soutient que non (section « Moore, Hume… »), Aristote cherche à le rattacher à la fonction propre de l'homme (voir « Bonheur, sagesse et vertus »)." },
          ],
        },
        {
          b: "piege",
          titre: "Un énoncé évaluatif n'est pas toujours moral",
          t: "« Ce couteau est bon » évalue, mais moralement rien n'est en jeu. À l'inverse, « il est bon de se taire pour ne pas être découvert » peut décrire un moyen au service d'une fin mauvaise. Le mot ne suffit pas à reconnaître un jugement moral : il faut regarder son usage et ce qu'il engage celui qui parle.",
        },
        { b: "h", t: "Neutralité de la métaéthique ? Le mot de Griffin" },
        {
          b: "p",
          t: "Le cours d'Amet cite un mot attribué à Griffin : la philosophie morale, c'est la métaéthique ; le reste, c'est moraliser. Il en tire un dilemme : ou l'on pose des questions concrètes (l'avortement, la société juste) et l'on risque de moraliser, ou l'on prend du recul et l'on ne répond à rien. La séparation n'est pourtant pas tenable sans nuance, pour deux raisons.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute thèse de métaéthique a des conséquences normatives. Si la théorie de l'erreur est vraie (section « Réalisme, rationalisme, relativisme »), nos jugements moraux sont tous faux, ce qui bouleverse la pratique ; si le réalisme est vrai, on peut se tromper en morale et il faut chercher.",
            "Inversement, toute théorie normative présuppose une réponse au second ordre : dire que « le bien est le bonheur du plus grand nombre » suppose que « bien » désigne quelque chose qu'on peut calculer. Ronald Dworkin (« Objectivity and Truth : You'd Better Believe It », *Philosophy and Public Affairs*, 1996) en tire que les thèses métaéthiques sont elles-mêmes des thèses morales de premier ordre.",
          ],
        },
        {
          b: "p",
          t: "Il reste utile de distinguer les deux étages, comme on distingue en logique un langage et son métalangage : on ne confond pas dire qu'il faut tenir ses promesses et analyser ce que « il faut » veut dire.",
        },
        { b: "h", t: "Trois axes pour s'orienter" },
        {
          b: "p",
          t: "Les positions de métaéthique se classent selon trois questions indépendantes, que le cours d'Amet résume en trois couples : objectiviste ou subjectiviste, externaliste ou internaliste, cognitiviste ou anticognitiviste. Pour éviter les confusions du mot « objectif » (voir plus bas), on les formule ainsi.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Axe ontologique : réalisme / antiréalisme", t: "Les faits moraux existent-ils indépendamment de nos attitudes ? (Réalisme : oui. Antiréalisme : non, ou il n'y en a pas.) Traité dans « Réalisme, rationalisme, relativisme »." },
            { titre: "Axe sémantique : cognitivisme / non-cognitivisme", t: "Un énoncé moral exprime-t-il une croyance, donc une proposition susceptible d'être vraie ou fausse ? (Cognitivisme : oui. Non-cognitivisme : il exprime une attitude, une émotion ou une prescription.) Traité dans « Émotivisme, expressivisme et problème de Frege-Geach »." },
            { titre: "Axe psychologique : internalisme / externalisme", t: "Juger moralement, c'est-à-dire sincèrement, suffit-il à être motivé ? (Internalisme : oui, il y a un lien interne. Externalisme : non, il faut en plus un désir.) Traité dans « Moore, Hume, internalisme et externalisme »." },
          ],
        },
        {
          b: "def",
          titre: "cognitivisme et non-cognitivisme",
          t: [
            "Le **cognitivisme** moral soutient qu'un jugement moral exprime une croyance et peut être vrai ou faux. Le **non-cognitivisme** (ou anticognitivisme) le nie : un jugement moral exprime plutôt une attitude (approbation, désapprobation), une norme acceptée ou une prescription.",
            "Le cognitivisme ne dit pas encore que des jugements moraux *soient* vrais : la théorie de l'erreur de Mackie est cognitiviste et soutient que tous sont faux.",
          ],
        },
        {
          b: "piege",
          titre: "Les trois sens d'« objectif »",
          t: "Dire qu'une valeur est « objective » peut vouloir dire (a) qu'elle existe indépendamment de nos attitudes (ontologie : réalisme), (b) qu'un énoncé moral est vrai ou faux (sémantique : cognitivisme), (c) qu'on peut la connaître et la justifier par des raisons valant pour tous (épistémologie). On peut tenir (b) sans (a), par exemple en disant que « bon » signifie « conforme à la loi de la cité » : l'énoncé est vrai ou faux, mais la valeur dépend de la cité. La classification en axes sert à ne pas passer de l'un à l'autre sans le dire.",
        },
        {
          b: "cartes",
          items: [
            { titre: "G. E. Moore", t: "Réaliste (le bien est une propriété réelle mais non naturelle), cognitiviste, intuitionniste (on le saisit par intuition)." },
            { titre: "J. L. Mackie", t: "Cognitiviste (« bon » prétend à l'objectivité) et antiréaliste : cette prétention est fausse, aucune propriété de ce genre n'existe (théorie de l'erreur)." },
            { titre: "A. J. Ayer, C. L. Stevenson", t: "Non-cognitivistes (émotivisme), antiréalistes ; la question de la motivation se règle presque d'elle-même, puisque l'attitude exprimée est déjà un mobile." },
            { titre: "D. Hume", t: "Sentimentaliste : le jugement moral procède du sentiment, qui motive (internalisme) ; il est lu tantôt comme cognitiviste (subjectivisme), tantôt comme précurseur du non-cognitivisme." },
            { titre: "E. Kant", t: "Cognitiviste et rationaliste : la raison pratique donne la loi morale, et reconnaître la loi est, pour un être raisonnable, être motivé par elle (internalisme rationaliste)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "La métaéthique pose des questions de sémantique (que signifie un énoncé moral ?), d'épistémologie (comment le sait-on ?) et d'ontologie (de quoi parle-t-il ?), auxquelles s'ajoute la motivation.",
            "« Bon » a au moins trois usages : instrumental, attributif, évaluatif moral. Le mot ne suffit pas à reconnaître un jugement moral.",
            "Trois axes indépendants : réalisme/antiréalisme, cognitivisme/non-cognitivisme, internalisme/externalisme. Le mot « objectif » en mêle plusieurs sens.",
            "Normatif et métaéthique se distinguent mais ne s'ignorent pas : chaque métaéthique a des conséquences normatives.",
          ],
        },
      ],
    },
    {
      id: "realisme",
      titre: "Réalisme, rationalisme, relativisme",
      blocs: [
        {
          b: "p",
          t: "Le cours de Cournarie ramène la métaéthique à quatre thèses : le réalisme, l'émotivisme, le rationalisme et le relativisme. L'émotivisme a sa section propre ; celle-ci traite les trois autres, avec les positions voisines (sentimentalisme, constructivisme, théorie de l'erreur).",
        },
        {
          b: "piege",
          titre: "Le rationalisme n'est pas un non-cognitivisme",
          t: "Dans le cours de Cournarie, le rationalisme est rangé avec l'émotivisme parce qu'il nie lui aussi une correspondance à une réalité extérieure, tout en prêtant aux jugements une forme d'universalité. C'est une présentation particulière : le rationalisme moral classique (Platon, Clarke, Kant) est cognitiviste, et plusieurs rationalistes sont réalistes. On classe donc mieux par les trois axes de la section précédente.",
        },
        { b: "h", t: "Le réalisme moral" },
        {
          b: "def",
          titre: "réalisme moral",
          t: [
            "Le **réalisme moral** soutient qu'il existe des faits moraux, indépendants des opinions et des attitudes de ceux qui jugent, et que les jugements moraux, quand ils sont vrais, les décrivent.",
            "Dans la version de Moore, « bon » est une propriété aussi réelle que « jaune », saisie par intuition. Les réalistes se partagent entre **naturalistes** (la propriété morale est une propriété naturelle, par exemple le bien-être) et **non-naturalistes** (elle est d'un genre à part).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Réalisme non naturaliste", t: "Moore (*Principia Ethica*, 1903), W. D. Ross et H. A. Prichard (l'intuitionnisme : des vérités morales évidentes par elles-mêmes), puis D. Parfit (*On What Matters*, 2011) et R. Shafer-Landau (*Moral Realism : A Defence*, 2003)." },
            { titre: "Réalisme naturaliste", t: "Le « réalisme de Cornell » (R. Boyd, N. Sturgeon, D. Brink, *Moral Realism and the Foundations of Ethics*, 1989) : les propriétés morales sont des propriétés naturelles complexes, connues comme les autres propriétés théoriques, par leur rôle explicatif." },
            { titre: "Réalisme théiste", t: "Les valeurs sont réelles et fondées en Dieu ou en sa nature (voir « Morale et religion : l'Euthyphron »)." },
          ],
        },
        {
          b: "p",
          t: "Les arguments en faveur du réalisme sont de quatre types. (1) *Phénoménologique* : l'expérience morale se présente comme la perception d'une exigence qui s'impose à nous. (2) *Du progrès* : si l'abolition de l'esclavage est un progrès, il y a quelque chose à découvrir. (3) *De l'explication* : des faits moraux expliquent des faits observables (Sturgeon : l'injustice d'un régime explique en partie sa chute). (4) *Du désaccord* : un désaccord moral ressemble à un désaccord scientifique, où l'on cherche à avoir raison.",
        },
        {
          b: "p",
          t: "Les objections viennent surtout de J. L. Mackie (*Ethics : Inventing Right and Wrong*, 1977). Son argument de l'**étrangeté** (*queerness*) a deux volets. Métaphysique : des propriétés qui prescrivent, qui portent en elles l'exigence d'être poursuivies, seraient des entités tout à fait différentes de ce que l'on connaît. Épistémologique : il faudrait une faculté d'intuition morale sans analogue. S'y ajoute l'argument de la **relativité** : les désaccords moraux s'expliquent mieux par la diversité des modes de vie que par une perception défaillante. Gilbert Harman (*The Nature of Morality*, 1977) objecte de plus que les faits moraux n'ont aucun rôle explicatif : on explique que l'enfant brûlé par des garnements ait ressenti de la cruauté sans supposer que la cruauté soit une propriété du monde.",
        },
        {
          b: "p",
          t: "Plus récemment, les **arguments de réfutation évolutionniste** (S. Street, « A Darwinian Dilemma for Realist Theories of Value », *Philosophical Studies*, 2006 ; R. Joyce, *The Evolution of Morality*, 2006) soutiennent que la sélection naturelle a façonné nos intuitions morales selon leur utilité pour la survie, non selon leur vérité : si des faits moraux indépendants existaient, il serait miraculeux que nos intuitions s'y accordent. Les réalistes répondent que la survie et le bien-être sont corrélés, ou que des vérités morales de base (la souffrance est mauvaise) peuvent être des vérités nécessaires que l'évolution n'avait pas à « suivre ».",
        },
        {
          b: "def",
          titre: "théorie de l'erreur",
          t: "La **théorie de l'erreur** (Mackie) est cognitiviste et antiréaliste : les énoncés moraux prétendent à l'objectivité, mais comme aucune propriété objectivement prescriptive n'existe, ils sont tous faux, comme le serait toute affirmation sur les sorcières.",
        },
        { b: "h", t: "Rationalisme, sentimentalisme et constructivisme" },
        {
          b: "p",
          t: "Quand on a renoncé à des propriétés étranges, trois voies restent pour comprendre l'autorité de la morale sans Dieu, que Cournarie résume sous la question de la source d'une loi impérative chez les Modernes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le rationalisme moral", t: "La raison seule donne le contenu ou l'autorité de la morale. S. Clarke (*A Discourse concerning the Unchangeable Obligations of Natural Religion*, 1706) soutient que les « convenances » entre les choses sont éternelles comme les rapports mathématiques ; R. Cudworth (traité publié en 1731) et R. Price (1758) défendent un réalisme rationnel ; Kant fonde la loi dans la raison pratique (voir « Déontologie et conséquentialisme »)." },
            { titre: "Le sentimentalisme", t: "Les distinctions morales viennent d'un sens moral ou de sentiments : Hutcheson (*Inquiry*, 1725), Hume, Adam Smith (*Théorie des sentiments moraux*, 1759). La raison éclaire les moyens ; elle ne donne pas les fins." },
            { titre: "Le constructivisme", t: "Les vérités morales sont les résultats d'une procédure idéale de raisonnement ou d'accord : le constructivisme kantien de Rawls (« Kantian Constructivism in Moral Theory », 1980), C. Korsgaard (*The Sources of Normativity*, 1996), le contractualisme de Scanlon (1998). Détails normatifs dans « Justice, droits, responsabilité et éthique appliquée »." },
          ],
        },
        {
          b: "rem",
          titre: "Le constructivisme rejoue le dilemme d'Euthyphron",
          t: "Si les principes sont justes parce qu'ils sortent de la procédure, la procédure paraît arbitraire ; si on la juge bonne parce qu'elle produit des principes justes, c'est que le juste préexiste à la procédure. Le schéma s'applique à toute théorie qui fait dépendre la valeur d'une attitude ou d'une procédure (observateur idéal, contrat, consensus), pas seulement au commandement divin.",
        },
        { b: "h", t: "Le relativisme" },
        {
          b: "cartes",
          items: [
            { titre: "Relativisme descriptif", t: "Les sociétés ont des normes différentes (« autres temps, autres mœurs »). C'est un fait d'anthropologie, que personne ne conteste sérieusement, même si l'on discute son ampleur (W. G. Sumner, *Folkways*, 1906 ; R. Benedict, *Patterns of Culture*, 1934)." },
            { titre: "Relativisme métaéthique", t: "Il n'y a pas de norme vraie en soi : la vérité d'un jugement dépend du cadre (société, culture) de celui qui juge (G. Harman, « Moral Relativism Defended », *Philosophical Review*, 1975)." },
            { titre: "Relativisme normatif", t: "Il faut tolérer toutes les pratiques des autres cultures. C'est une thèse de premier ordre, non de métaéthique, et elle n'en découle pas." },
          ],
        },
        {
          b: "p",
          t: "Lévi-Strauss (*Tristes tropiques*, 1955) donne l'exemple classique du renversement de perspective : les sociétés dites anthropophages absorbent leurs déviants, les nôtres, qu'il appelle **anthropémiques** (du grec *emein*, vomir), les rejettent hors du corps social, en prison ou en exil. Chaque camp juge l'autre barbare.",
        },
        { b: "h", t: "L'argument du désaccord et sa faiblesse" },
        {
          b: "liste",
          num: true,
          items: [
            "Les sociétés diffèrent dans leurs jugements moraux.",
            "Donc il n'y a pas de vérité morale objective.",
          ],
        },
        {
          b: "argument",
          premisses: ["p"],
          conclusion: "q",
          legende: "$p$ : « les sociétés diffèrent dans leurs jugements moraux » ; $q$ : « il n'y a pas de vérité morale objective ». La forme n'est pas valide : pour la rendre valide, il faut la prémisse cachée $p → q$, que rien ne justifie (voir « Construire un argument », logique « Argumentation formelle »).",
        },
        {
          b: "p",
          t: "La prémisse cachée est fausse en général : les sociétés ont aussi différé sur la forme de la Terre, sans qu'il n'y ait de vérité à ce sujet. J. Rachels (*The Elements of Moral Philosophy*, 1986) appelle cet enchaînement l'argument des différences culturelles. Il faut au moins montrer que le désaccord moral persiste quand les croyances factuelles sont les mêmes, et qu'il est de nature à ne pas pouvoir se résoudre.",
        },
        { b: "h", t: "L'objection de cohérence : le progrès moral" },
        {
          b: "liste",
          num: true,
          items: [
            "Le relativiste soutient qu'est moral ce qui est d'usage dans une société.",
            "Donc l'esclavage était légitime tant qu'il était socialement partagé.",
            "Pourtant des gens l'ont condamné alors qu'il était admis, au nom de principes contraires aux préjugés de leur temps.",
            "Donc le relativisme ne peut rendre compte ni de la critique morale ni du progrès moral.",
          ],
        },
        {
          b: "p",
          t: "Il y a une prémisse implicite : ce qui est socialement admis est moralement correct. Le relativiste a plusieurs réponses. Il distingue d'abord le relativisme descriptif du relativisme métaéthique : on peut reconnaître la diversité sans y voir une preuve. Il peut aussi invoquer la **critique interne** (M. Walzer, *Interpretation and Social Criticism*, 1987) : les abolitionnistes s'appuyaient sur des valeurs de leur propre société (la dignité, l'égalité devant Dieu, les Lumières) contre ses pratiques ; le progrès est alors la cohérence retrouvée, jugée avec *nos* critères (Rorty parle d'ethnocentrisme assumé).",
        },
        {
          b: "p",
          t: "Bernard Williams (*Morality*, 1972 ; « The Truth in Relativism », 1974-1975 ; *L'éthique et les limites de la philosophie*, 1985) nomme **relativisme vulgaire** la position qui tient ensemble trois propositions. (1) « Juste » signifie « juste pour une société donnée ». (2) « Juste pour » s'entend au sens fonctionnel, de ce qui convient au fonctionnement de la société. (3) Donc il est mal qu'une société en juge ou en transforme une autre. Il la juge incohérente : (3) n'est pas relative, c'est un principe universel de tolérance qui contredit (1), et l'on ne pourrait plus penser le progrès ni la critique d'autrui. Williams sauve une vérité du relativisme, le **relativisme de la distance** : quand une autre forme de vie est trop éloignée de la nôtre pour être une option réelle, la question de lui donner raison ou tort ne se pose pas vraiment.",
        },
        {
          b: "rem",
          titre: "« Considération » n'est pas relativisme",
          t: "Pour la tradition islamique, on se gardera de rapprocher trop vite le relativisme de la théorie muʿtazilite des aspects, où la valeur d'un acte varie selon la considération (*iʿtibār*) sous laquelle il est pris : voir « Les muʿtazilites : aspects et valeur objective ».",
        },
        {
          b: "retenir",
          t: [
            "Le réalisme (naturaliste ou non) affirme des faits moraux ; ses principales objections sont l'étrangeté (Mackie), le manque de pouvoir explicatif (Harman) et la réfutation évolutionniste (Street, Joyce).",
            "La théorie de l'erreur est cognitiviste et antiréaliste ; le rationalisme, le sentimentalisme et le constructivisme sont trois explications de l'autorité morale sans propriétés étranges.",
            "Le relativisme se dit de trois façons (descriptive, métaéthique, normative) : la diversité des mœurs ne prouve pas à elle seule qu'il n'y ait pas de vérité morale.",
            "L'objection du progrès moral porte contre le relativisme vulgaire ; la critique interne en est la réponse la plus forte.",
          ],
        },
      ],
    },
    {
      id: "emotivisme",
      titre: "Émotivisme, expressivisme et problème de Frege-Geach",
      blocs: [
        {
          b: "p",
          t: "Si l'on refuse les propriétés morales étranges, une issue radicale consiste à dire que les énoncés moraux ne décrivent rien. Cette famille de thèses, dite **non-cognitiviste**, vient de Hume (les distinctions morales dérivent du sentiment) et prend sa forme moderne au XXᵉ siècle.",
        },
        {
          b: "def",
          titre: "émotivisme",
          t: [
            "L'**émotivisme** soutient que les jugements moraux n'affirment aucun fait : ils expriment des émotions (approbation, réprobation) et cherchent à en susciter chez autrui. « Voler est mal » équivaut à peu près à « voler : bouh ! ».",
            "A. J. Ayer (*Langage, vérité et logique*, 1936) l'obtient à partir du principe de vérification : un énoncé n'a de sens cognitif que s'il est analytique ou vérifiable par l'expérience ; « voler est mal » n'est ni l'un ni l'autre ; il ajoute à « tu as volé » un ton de réprobation, rien de plus (sur ce principe, voir « Sens, référence, vérité et signification »). C. L. Stevenson (*Ethics and Language*, 1944, après « The Emotive Meaning of Ethical Terms », 1937) l'affine : un terme moral a un sens descriptif et un sens émotif, qui lui donne sa force d'influence ; « c'est mal » revient à « je désapprouve cela ; fais de même ».",
          ],
        },
        {
          b: "p",
          t: "Stevenson tire de là une analyse du désaccord : deux personnes peuvent s'opposer par leurs croyances (sur les faits) ou par leurs attitudes. Le désaccord moral est un désaccord d'attitudes, que l'argumentation factuelle réduit seulement quand les attitudes reposent sur des croyances erronées. La persuasion y prend une place que la preuve ne peut pas tenir.",
        },
        { b: "h", t: "Trois thèses à ne pas confondre" },
        {
          b: "cartes",
          items: [
            { titre: "Subjectivisme (cognitiviste)", t: "« Voler est mal » *rapporte* mon attitude : « je désapprouve le vol ». L'énoncé est vrai ou faux selon ce que je ressens. C'est une thèse sur ce dont on parle, donc cognitiviste." },
            { titre: "Émotivisme", t: "« Voler est mal » *exprime* mon attitude, comme un cri exprime la douleur sans la décrire. Il n'est ni vrai ni faux. C'est un non-cognitivisme." },
            { titre: "Prescriptivisme", t: "Pour R. M. Hare (*The Language of Morals*, 1952 ; *Freedom and Reason*, 1963), « voler est mal » est une prescription (« ne vole pas »), qui doit être **universalisable** : on se doit de prescrire de même dans tout cas semblable, y compris quand on en est la victime. Ce lien aux raisons le sépare de l'émotivisme." },
          ],
        },
        {
          b: "p",
          t: "Sur la différence entre « rapporter » et « exprimer » appliquée à la théorie de Rāzī, voir « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa » (lectures d'émotivisme et de subjectivisme de Shihadeh). Sur les actes de langage expressifs et directifs auxquels ces thèses font appel, voir « Actes de langage, implicature et communication » (domaine « Philosophie du langage »).",
        },
        { b: "h", t: "L'expressivisme contemporain" },
        {
          b: "def",
          titre: "expressivisme",
          t: [
            "L'**expressivisme** est le descendant sophistiqué de l'émotivisme : les jugements moraux expriment des attitudes (approbation, désapprobation, acceptation de normes) plutôt qu'ils ne représentent des faits.",
            "Simon Blackburn (*Spreading the Word*, 1984 ; *Ruling Passions*, 1998) défend un **quasi-réalisme** : l'expressiviste peut récupérer tout le langage du réalisme (vrai, fait, erreur, progrès) en le lisant comme une manière de projeter et de partager des attitudes. Allan Gibbard (*Wise Choices, Apt Feelings*, 1990) propose un expressivisme des normes : juger qu'un acte est rationnel ou convenable, c'est exprimer l'acceptation de normes qui le permettent.",
          ],
        },
        { b: "h", t: "Objections à l'émotivisme" },
        {
          b: "liste",
          num: true,
          items: [
            "*Trois critiques de MacIntyre* (*Après la vertu*, 1981) que résume le cours d'Amet : un acte d'approbation n'est pas en lui-même un acte moral ; nos jugements moraux prétendent dépasser les avis personnels (ils se veulent impersonnels) ; l'expression d'un sentiment dépend des usages et des circonstances, non du sens de l'énoncé, si bien que l'émotivisme confond sens et usage.",
            "*La délibération.* Nous débattons de morale en donnant des raisons, nous changeons d'avis, nous nous disons parfois dans l'erreur ; si tout se réduit à exprimer et à persuader, ces pratiques deviennent obscures.",
            "*Le problème de Frege-Geach*, ci-dessous, qui est une objection de logique.",
          ],
        },
        { b: "h", t: "Le problème de Frege-Geach" },
        {
          b: "p",
          t: "Peter Geach (« Ascriptivism », 1960 ; « Assertion », *Philosophical Review*, 1965), reprenant une remarque de Frege sur la différence entre asserter une proposition et la considérer sans l'asserter, a vu une difficulté de forme pour tout non-cognitivisme. Considère ce raisonnement.",
        },
        {
          b: "argument",
          premisses: ["p", "p → q"],
          conclusion: "q",
          legende: "$p$ : « voler est mal » ; $q$ : « faire voler son frère est mal ». C'est un *modus ponens*, valide (voir « Arguments valides et sophismes formels », logique « Logique propositionnelle »).",
        },
        {
          b: "p",
          t: "Dans la première prémisse, « voler est mal » est **asserté**, et l'émotiviste dit qu'il exprime une réprobation. Dans la seconde, il n'est que l'antécédent d'un conditionnel : on peut dire « si voler est mal, alors… » sans réprouver le vol, par exemple pour tester une hypothèse. Il ne peut donc pas y exprimer la même réprobation. Mais pour que le raisonnement soit valide, la phrase doit y avoir le même sens ; sinon le *modus ponens* commet un sophisme d'équivoque, à quatre termes. L'émotiviste doit donc donner à « voler est mal » un sens qui reste le même quand il est asserté, nié, supposé, mis dans un conditionnel ou une disjonction, ce que « voler : bouh ! » ne fait pas : « si voler : bouh !, alors… » n'a pas de sens.",
        },
        {
          b: "p",
          t: "John Searle (« Meaning and Speech Acts », 1962) formule l'objection pour le cas des actes de langage ; elle a sa version côté logique des normes dans le dilemme de Jørgensen (voir « Obligation, permission, interdiction », logique « Logique déontique »). Les réponses ont été de deux sortes : Blackburn (« Attitudes and Contents », *Ethics*, 1988) construit une logique des attitudes, où l'on est engagé à désapprouver ce qui entre dans le champ de ses désapprobations (si je réprouve le vol et que je réprouve de combiner « le vol est mal » à « ne pas réprouver le vol d'un frère », je suis incohérent) ; Gibbard et M. Schroeder (*Being For*, 2008) tentent de donner une sémantique des attitudes qui rende compte des connecteurs. La question reste ouverte.",
        },
        {
          b: "piege",
          titre: "Ce que l'objection ne montre pas",
          t: "Elle ne prouve pas que les jugements moraux aient une valeur de vérité ; elle exige seulement une explication *compositionnelle* du sens des énoncés moraux dans les contextes non assertés. Le cognitiviste, lui, n'a pas ce problème, mais il doit rendre compte de la motivation (section suivante).",
        },
        {
          b: "retenir",
          t: [
            "L'émotivisme (Ayer, Stevenson) fait des jugements moraux des expressions d'émotions ; le prescriptivisme (Hare) des prescriptions universalisables ; l'expressivisme et le quasi-réalisme (Gibbard, Blackburn) reprennent l'idée avec plus de moyens.",
            "Rapporter une attitude (subjectivisme, cognitiviste) n'est pas l'exprimer (émotivisme, non-cognitiviste).",
            "Frege-Geach : si « voler est mal » exprime une attitude, il ne peut garder son sens quand il est simplement supposé dans « si voler est mal, alors… » ; le *modus ponens* paraît alors équivoque.",
          ],
        },
      ],
    },
    {
      id: "moore-hume",
      titre: "Moore, Hume, internalisme et externalisme",
      blocs: [
        { b: "h", t: "Moore et la question ouverte" },
        {
          b: "p",
          t: "George Edward Moore (*Principia Ethica*, 1903) commence par distinguer la question « qu'est-ce que le bien ? » de la question « que faut-il faire ? ». Sa réponse à la première est que le bien, comme le jaune, est une notion simple, qu'on ne peut définir : on peut seulement le montrer. Son argument central porte le nom de **question ouverte** (§ 13).",
        },
        {
          b: "def",
          titre: "argument de la question ouverte",
          t: [
            "Soit une définition proposée de « bon » par une propriété naturelle N (par exemple « ce qui procure du plaisir »). Si « bon » était synonyme de N, la question « ce qui est N est-il bon ? » serait **fermée**, triviale, comme « un célibataire est-il non marié ? ». Or, pour toute N proposée, la question reste sensée, ouverte. Donc « bon » n'est synonyme d'aucune N.",
            "Moore appelle **sophisme naturaliste** l'erreur de définir le bien par une propriété naturelle ; il l'étend à toute définition du bien par autre chose que lui-même, y compris métaphysique (*Principia Ethica*, § 25).",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "$p$ : « *bon* est synonyme de N » ; $q$ : « la question *ce qui est N est-il bon ?* est fermée ». C'est un *modus tollens* (voir « Arguments valides et sophismes formels »).",
        },
        {
          b: "ex",
          titre: "Le bien comme bonheur",
          t: "« Le bien est ce qui augmente le bonheur. » Demandons : « ce qui augmente le bonheur est-il bon ? » La question garde un sens, au point qu'on peut en débattre (certains plaisirs sont mauvais). Donc, selon Moore, « bon » ne signifie pas « ce qui augmente le bonheur » : l'utilitarisme ne peut pas se donner pour une définition.",
        },
        {
          b: "piege",
          titre: "Ce n'est pas une régression des raisons",
          t: "Il arrive qu'on résume l'argument en disant qu'on pourrait « remonter à l'infini la chaîne des raisons ». C'est inexact : Moore ne parle pas d'une chaîne de justifications, mais d'une analyse de sens (synonymie). De même, le « sophisme naturaliste » n'est pas un sophisme au sens logique (une faute de raisonnement) : c'est une erreur de définition.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Paradoxe de l'analyse", t: "Si une analyse est correcte, elle est synonyme du terme analysé et donc triviale ; si elle est instructive, elle n'est pas synonyme. Le test de la question ouverte mettrait en échec toute analyse conceptuelle, y compris celles que Moore juge légitimes (C. H. Langford, 1942)." },
            { titre: "Pétition de principe", t: "W. K. Frankena (« The Naturalistic Fallacy », *Mind*, 1939) : le naturaliste soutient justement que le bien *est* N ; juger la question ouverte, c'est déjà supposer que « bon » désigne autre chose." },
            { titre: "Identité sans synonymie", t: "Après Kripke et Putnam, « l'eau est-elle H₂O ? » est une question ouverte et pourtant l'identité est vraie. Les réalistes naturalistes (Cornell) en concluent que la question ouverte prouve la non-synonymie, non la différence des propriétés." },
            { titre: "Lecture non cognitiviste", t: "Pour Hare, la question reste ouverte parce que « bon » sert à recommander : dire de N que c'est bon ajoute toujours un acte d'approbation." },
          ],
        },
        {
          b: "rem",
          titre: "Moore et la théologie islamique",
          t: "Le procédé de Rāzī, qui cherche ce qui reste de « bon » une fois ôtés le bénéfice et le dommage, est parfois rapproché de la question ouverte ; le rapprochement a ses limites, discutées dans « Rāzī contre le réalisme muʿtazilite et éthique divine » et dans « Les muʿtazilites : aspects et valeur objective ». Le même test s'applique au commandement divin : « Dieu l'ordonne ; est-ce bon ? » (section « Morale et religion : l'Euthyphron »). Pour la place de Moore dans les familles de théories normatives, voir « Déontologie et conséquentialisme ».",
        },
        { b: "h", t: "Hume : être et devoir-être" },
        {
          b: "p",
          t: "La section « Moral distinctions not deriv'd from reason » (*Traité de la nature humaine*, III, 1, 1, 1740) est une critique des rationalistes. Hume y avance deux arguments. Le premier est celui de la **motivation** : la morale pousse à agir, or la raison seule est inerte ; les distinctions morales ne viennent donc pas de la raison seule. Le second est celui du **fait introuvable** : si l'on examine un meurtre, on y trouve des passions, des motifs, des actions, mais aucun fait nommé « vice » ; il apparaît seulement quand on tourne le regard vers soi et que l'on y trouve de la désapprobation.",
        },
        {
          b: "p",
          t: "Sur la fin de ce passage, Hume remarque que dans chaque système de morale qu'il a rencontré, l'auteur raisonne d'abord sur ce qui est (l'existence de Dieu, les affaires humaines), puis passe soudain à des propositions où figure un « doit », sans expliquer comment une relation entièrement nouvelle découle de la première.",
        },
        {
          b: "def",
          titre: "loi de Hume (guillotine de Hume)",
          t: "La **loi de Hume** affirme qu'on ne peut pas déduire validement une conclusion normative (un « devoir ») de prémisses uniquement descriptives (des « est »). L'image de la « guillotine » est attribuée à Max Black (« The Gap Between *Is* and *Should* », 1964).",
        },
        {
          b: "piege",
          titre: "Trois lectures à distinguer",
          t: "Chez Hume, le passage vise des transitions non justifiées dans le raisonnement des rationalistes. Il est lu tantôt comme un principe logique (une déduction ne contient rien de plus que ses prémisses), tantôt comme une thèse sémantique (aucun terme normatif n'est définissable par des termes descriptifs), tantôt comme une simple mise en garde. Des commentateurs (A. MacIntyre, 1959) contestent qu'il y formule une interdiction logique. La question de savoir si c'est une loi ou un avertissement reste débattue.",
        },
        {
          b: "p",
          t: "Sa portée précise s'établit en logique : le théorème de Hume en logique déontique standard montre qu'aucune obligation non triviale ne se déduit de prémisses sans opérateur déontique, et marque les limites de cette thèse (voir « La logique déontique standard », logique « Logique déontique »). A. N. Prior (« The Autonomy of Ethics », 1960) avait déjà montré que la formulation naïve est trop forte : à partir d'un fait, on déduit validement des disjonctions mêlant faits et normes. Il faut donc exclure les occurrences triviales.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Searle : promettre", t: "J. Searle (« How to Derive *Ought* from *Is* », *Philosophical Review*, 1964) part de « Jones a prononcé les mots : je te promets de payer » et va, par des faits institutionnels, à « Jones doit payer ». Réponse de Hare (« The Promising Game », 1964) : les faits institutionnels ne valent qu'au sein d'un jeu qu'il faut d'abord accepter ; le « doit » est déjà là, dans cette acceptation." },
            { titre: "Anscombe : les faits bruts", t: "Les « faits bruts » (que j'ai commandé deux kilos de pommes) s'inscrivent dans des pratiques qui leur donnent une portée normative (G. E. M. Anscombe, « On Brute Facts », 1958)." },
            { titre: "Putnam", t: "H. Putnam (*The Collapse of the Fact/Value Dichotomy*, 2002) soutient que les concepts éthiques « épais » (cruel, courageux) mêlent description et évaluation, de sorte que la dichotomie, érigée par le positivisme logique, est intenable (voir « Qu'est-ce que la philosophie morale ? » pour ces concepts)." },
          ],
        },
        {
          b: "rem",
          titre: "La critique pragmatiste",
          t: "Un auteur d'inspiration pragmatiste (que cite le chapitre sur la connaissance) soutient que la distinction entre jugements de faits et de valeur est utile à la méthode scientifique, qui vise l'objectivité, mais n'est pas possible « en soi » : la rationalité d'un sujet incarné dépend de ses affects et de sa sensibilité, et juger des faits ne se sépare pas de valoriser. Deux précisions : chez Hume, l'objet est le passage de « est » à « doit », non une dichotomie des jugements de fait et de valeur, qui est un héritage du positivisme ; et l'on peut accepter l'interdépendance des deux dans la pratique tout en maintenant que la *déduction* de l'un à l'autre reste invalide.",
        },
        { b: "h", t: "Internalisme et externalisme : le jugement moral suffit-il à motiver ?" },
        {
          b: "p",
          t: "Reprenons le premier argument de Hume. La raison est, dit-il, l'esclave des passions (*Traité*, II, 3, 3) : les croyances ne poussent pas à agir sans un désir. Si juger moralement pousse à agir, le jugement moral n'est donc pas seulement une croyance.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un jugement moral sincère motive (internalisme).",
            "Une croyance seule ne motive pas : il faut en outre un désir (théorie humienne de la motivation).",
            "Donc un jugement moral n'est pas (seulement) une croyance : non-cognitivisme.",
          ],
        },
        {
          b: "def",
          titre: "internalisme et externalisme moraux",
          t: [
            "L'**internalisme** (du jugement) soutient qu'il y a un lien interne, conceptuel, entre le jugement moral sincère et la motivation à agir. Il se dit sous une forme forte (le jugement motive toujours) ou faible (il motive sauf défaillance, fatigue, dépression).",
            "L'**externalisme** le nie : bien juger ne suffit pas pour bien faire, la motivation vient d'un désir extérieur au jugement (D. Brink, 1989).",
            "À ne pas confondre avec l'internalisme des *raisons* de B. Williams (« Internal and External Reasons », 1979) : on n'a de raison d'agir que ce qui se rattache à ses propres motifs.",
          ],
        },
        {
          b: "p",
          t: "Michael Smith (*The Moral Problem*, 1994) montre que trois thèses plausibles forment un ensemble incohérent : (1) les jugements moraux expriment des croyances sur des faits objectifs ; (2) quiconque juge qu'il doit agir est motivé à le faire ; (3) un agent n'est motivé que s'il a un désir et une croyance sur les moyens. On abandonne (1) (non-cognitivisme), (2) (externalisme) ou (3) (antihumianisme, des rationalistes comme Kant et Korsgaard). La théorie de la motivation de Hume suppose que les désirs ont une direction d'ajustement du monde à l'esprit, ce que l'on retrouve dans « Actes de langage, implicature et communication ».",
        },
        {
          b: "p",
          t: "Le cours d'Amet distingue trois variantes d'internalisme : *cognitif* (Platon : la raison donne les raisons d'agir et connaître le bien suffit à le faire), *normatif* (les jugements moraux obligent à penser et agir conformément à leur vérité présumée), *conatif* (Hume : le jugement est désir et émotion qui incite à agir). C'est un découpage propre au cours, non standard. Le Socrate du *Protagoras* (352b-358d) refuse la possibilité de la faiblesse de la volonté, car nul ne fait le mal en le sachant.",
        },
        {
          b: "ex",
          titre: "« Je sais que c'est mal, mais je le fais »",
          t: "C'est le cas de l'*akrasia* (faiblesse de la volonté, Aristote, *Éthique à Nicomaque*, VII ; voir « Bonheur, sagesse et vertus »). Il est l'argument classique de l'externaliste : on juge bien sans agir bien. L'internaliste répond que ce jugement n'est pas « sincère » au sens plein, ou qu'il est prononcé entre guillemets (Hare). Le contre-exemple de l'**amoraliste**, qui comprend que c'est mal et s'en moque, oppose les deux camps.",
        },
        {
          b: "p",
          t: "Pour la théorie de l'action de Rāzī, où seule la connaissance du bénéfice motive, voir « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action » (section sur « un internalisme avant la lettre »).",
        },
        {
          b: "retenir",
          t: [
            "Question ouverte (Moore) : si « bon » était synonyme d'une propriété naturelle N, la question « N est-il bon ? » serait fermée ; elle ne l'est pas ; donc « bon » n'est pas synonyme de N. Objections : paradoxe de l'analyse, pétition de principe, identités a posteriori.",
            "Loi de Hume : pas de conclusion normative à partir de prémisses seulement descriptives ; sa portée est discutée (Prior, Searle, Putnam) et précisée en logique déontique.",
            "Internalisme : le jugement moral sincère motive ; externalisme : il faut en plus un désir. Le trilemme de M. Smith en donne la mesure.",
          ],
        },
      ],
    },
    {
      id: "valeurs",
      titre: "Valeurs : axiologie et genèse du sens moral",
      blocs: [
        { b: "h", t: "L'axiologie" },
        {
          b: "def",
          titre: "axiologie",
          t: "L'**axiologie** est la théorie des valeurs. Le mot apparaît au début du XXᵉ siècle (on l'attribue à P. Lapie, 1902, puis E. von Hartmann) ; la réflexion est plus ancienne, et reprise par Lotze, Brentano, Scheler et N. Hartmann (pour la hiérarchie de Scheler, voir « Bonheur, sagesse et vertus »). Un nom d'inventeur qu'on lit parfois (Alberini, 1919) ne se vérifie pas ; on ne le retient pas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Valeur-devoir", t: "La valeur renvoie à l'éthique, à « ce qui devrait être » : on tient à une valeur parce qu'elle oblige." },
            { titre: "Valeur-bien désiré", t: "La valeur est l'appréciation d'un plaisir, d'un avantage. La formule de « l'appréciation du plaisir » remonte à Bentham (*Introduction aux principes de la morale et de la législation*, 1789) : la valeur d'un acte se mesure à l'utilité, quantité de plaisir moins quantité de peine." },
            { titre: "Valeur de rupture d'égalité", t: "Pour Louis Lavelle (*Traité des valeurs*, 1951-1955), il y a valeur partout où l'on rompt l'égalité entre deux choses en jugeant l'une supérieure : toute valeur implique un choix." },
          ],
        },
        {
          b: "p",
          t: "Selon Emérita Quito (« La valeur en tant que facteur de l'action sociale », *Revue internationale des sciences sociales*, 1984), les deux conceptions, devoir et plaisir, sont également justes parce qu'elles correspondent à notre expérience ; ce qu'on a trop peu souligné, c'est que les valeurs humaines se répartissent en deux niveaux. Cette théorie des valeurs primaires et secondaires, et ses usages en sciences sociales, est exposée dans « Individualisme et holisme, explication et compréhension, valeurs » (domaine « Philosophie des sciences »), où l'on trouve aussi le rôle des valeurs dans la recherche (Weber, Myrdal, Nowak). Ce chapitre n'y revient pas : il en prend le versant moral, la question de l'origine du sens du bien et du mal.",
        },
        {
          b: "p",
          t: "Quito pose ensuite que la valeur échappe à toute définition (les définitions des philosophes et des théoriciens des sciences sociales divergent) et en tire parfois qu'elle échapperait à la science. Il faut refuser cette conclusion : une science peut étudier ce qu'elle ne définit pas de façon ultime (la physique étudie la gravité sans en donner de définition dernière). La prémisse « une science ne peut étudier que ce qu'elle peut définir » est la faible.",
        },
        {
          b: "rem",
          titre: "L'harmonie, quatrième valeur ?",
          t: "Le vocabulaire de métascience que le créateur a étudié propose d'ajouter l'harmonie au vrai, au beau et au bien : elle mettrait en relation les différences, sans les égaliser, jusqu'à satisfaire toute sensibilité. L'auteur la compare à la gravité, comme « influence à distance » dont la personne est le centre, et la donne lui-même pour une hypothèse. Il faut noter que l'analogie n'est pas une preuve : aucun effet de l'harmonie n'est mesuré. On rapprochera la thèse des transcendantaux de la scolastique (un, vrai, bon, auquel on ajoute souvent le beau) et de l'harmonie pythagoricienne et platonicienne (*Timée*).",
        },
        { b: "h", t: "Découvrir ou inventer les valeurs ?" },
        {
          b: "p",
          t: "Aimons-nous une chose parce qu'elle est bonne, ou est-elle bonne parce que nous l'aimons ? Platon est **objectiviste** : le désirable l'est indépendamment de nous (*Euthyphron*, 10a ; *République*, VI, l'Idée du Bien). Spinoza est **subjectiviste** : « nous ne désirons pas les choses parce qu'elles sont bonnes, mais nous les déclarons bonnes parce que nous les désirons » (*Éthique*, III, prop. 9, scolie, en substance).",
        },
        {
          b: "p",
          t: "Spinoza ajoute l'exemple de la musique (*Éthique*, IV, préface) : elle est bonne pour le mélancolique, mauvaise pour l'affligé, ni bonne ni mauvaise pour le sourd. Une même chose est bonne, mauvaise et indifférente selon l'état de celui qui en jouit. Le bon est ce que nous savons certainement nous être utile, le mauvais ce qui nous empêche de posséder un bien (IV, déf. 1 et 2). Bien et mal ne sont pas des propriétés des choses mais des manières de penser, des notions formées en comparant les choses à un modèle de la nature humaine que nous construisons. À partir de ce modèle, on peut ensuite dire ce qui est bon *pour* un être qui s'y conforme : la subjectivité est moins arbitraire qu'elle n'en a l'air.",
        },
        {
          b: "p",
          t: "Ruwen Ogien (tel que le cite le cours d'Amet) adopte une position intermédiaire : la valeur est inventée quand on l'envisage comme raison d'agir (subjectivisme de la raison d'agir), mais elle fonctionne comme un critère qui s'impose (objectivisme du critère).",
        },
        {
          b: "piege",
          titre: "Spinoza n'est pas la seconde corne d'Euthyphron",
          t: "On range parfois Spinoza dans le « subjectivisme » du dilemme d'Euthyphron. Mais il fait dépendre la valeur du *désir humain*, non de la volonté de Dieu. Pour l'autre corne, on parle plutôt de **volontarisme divin** : voir « Morale et religion : l'Euthyphron ».",
        },
        { b: "h", t: "Le sens moral : acquis ou inné ?" },
        {
          b: "p",
          t: "Quito soutient que l'être humain n'a à l'origine aucun sens moral : le sens primaire du bien et du mal s'installe dans la petite enfance par récompenses et punitions (« les fessées et les sucettes »), avant l'exercice d'une vraie liberté ; l'enfant l'absorbe aussi aisément que le lait de sa mère, il reste en partie inconscient et ressemble au surmoi freudien. L'enfant qui grandirait seul, comme un enfant sauvage, n'aurait ni sens primaire ni échelle secondaire. Le critère qu'elle propose : agir sans réfléchir, par instinct (se jeter à l'eau pour sauver un enfant) relève du niveau primaire ; agir en connaissant et en assumant les conséquences relève du niveau secondaire. À l'objection de l'acte spontané, qui n'obéit à aucune échelle, elle répond que c'est un fait primaire et non un contre-exemple.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La table rase", t: "L'image de la page blanche est de Locke (*Essai sur l'entendement humain*, 1690, II, 1, 2), qui nie aussi l'existence de principes pratiques innés (livre I, chap. 3). Elle n'est pas de Rousseau, contrairement à ce que Quito laisse entendre : Rousseau, lui, soutient la bonté naturelle de l'homme et la corruption par la société (*Discours sur l'inégalité*, 1755) et voit dans la conscience un « instinct divin » (*Émile*, 1762)." },
            { titre: "La syndérèse", t: "Thomas d'Aquin (*Somme théologique*, I, q. 79, a. 12) la décrit comme un *habitus* naturel des premiers principes de la raison pratique, et non comme un pouvoir quasi angélique, qu'on lui prête parfois : l'homme naît avec une aptitude à saisir qu'il faut faire le bien et éviter le mal. L'enfant de la jungle garderait donc encore cette lumière. Quito juge cette doctrine proche de la théologie. Voir « Bonheur, sagesse et vertus » pour la définition." },
            { titre: "La fiṭra", t: "La tradition islamique parle de la disposition naturelle originelle de l'homme. Le Coran dit : فَأَقِمْ وَجْهَكَ لِلدِّينِ حَنِيفًا فِطْرَتَ ٱللَّهِ ٱلَّتِى فَطَرَ ٱلنَّاسَ عَلَيْهَا لَا تَبْدِيلَ لِخَلْقِ ٱللَّهِ ذَٰلِكَ ٱلدِّينُ ٱلْقَيِّمُ وَلَٰكِنَّ أَكْثَرَ ٱلنَّاسِ لَا يَعْلَمُونَ — « Tourne ton visage, en croyant pur, vers la religion : telle est la disposition naturelle selon laquelle Dieu a créé les hommes. Il n'y a pas de changement à la création de Dieu. Telle est la religion de droiture, mais la plupart des gens ne savent pas » (Coran 30:30)." },
          ],
        },
        {
          b: "p",
          t: "Le hadith le plus cité : مَا مِنْ مَوْلُودٍ إِلَّا يُولَدُ عَلَى الْفِطْرَةِ فَأَبَوَاهُ يُهَوِّدَانِهِ وَيُنَصِّرَانِهِ وَيُمَجِّسَانِهِ — « Nul nouveau-né qui ne naisse selon la fiṭra ; ce sont ses parents qui font de lui un juif, un chrétien ou un mage » (Muslim, n° 2658 ; version voisine chez al-Bukhārī, n° 1385). Il fait de l'éducation le facteur qui *dévie* une disposition première, ce qui est l'inverse du conditionnement de Quito, où l'éducation *crée* le sens moral. Il faut rester prudent : les commentateurs discutent la portée de la fiṭra, disposition à reconnaître Dieu ou plus largement sens du bien ; on ne peut pas l'identifier telle quelle à la syndérèse ni à un sens moral. Le débat rejoint la querelle sur le caractère rationnel (*ʿaqlī*) ou révélé (*sharʿī*) du bien et du mal : voir « Ḥusn et qubḥ : définitions et trois sens ».",
        },
        {
          b: "p",
          t: "La psychologie du développement nuance l'idée d'un conditionnement simple. Piaget (*Le jugement moral chez l'enfant*, 1932) décrit des stades, de la morale de la contrainte à celle de la coopération ; Kohlberg y ajoute des niveaux de raisonnement moral ; des expériences sur de très jeunes enfants (K. Hamlin, K. Wynn et P. Bloom, *Nature*, 2007) suggèrent des préférences pour les personnages serviables avant tout langage. La limite de douze ans que cite Quito est rapportée aux psychologues de l'enfant, dont Piaget, comme fin de l'âge de l'innocence : elle est donnée comme opinion rapportée, non comme un résultat établi. La thèse de l'inaltérabilité absolue du niveau primaire est forte, sans preuve.",
        },
        {
          b: "p",
          t: "Quito tire de la théorie que la loi sociale suppose des principes rigides (le niveau primaire), mais que nos actes procèdent aussi du niveau secondaire : si les actions venaient toujours du premier, elles ne pourraient être mauvaises. Elle y voit la raison de dire que Socrate avait raison (qui connaît la loi ne la viole pas, *Protagoras* ; *Ménon*, 77b-78b) tout en ajoutant que l'homme n'est jamais à l'état primitif. Elle ajoute que l'homme obéirait alors à l'impératif catégorique de Kant, « l'homme doit parce qu'il doit ». C'est un raccourci : l'impératif catégorique exige d'agir selon une maxime universalisable (voir « Déontologie et conséquentialisme »).",
        },
        {
          b: "piege",
          titre: "Yi et li chez Confucius : une équivalence à ne pas reprendre",
          t: "Quito rapporte au niveau primaire le *yi* confucéen, sens de ce qu'il faut faire sans réflexion (sauver un noyé), et au niveau secondaire le *li*, acte réfléchi qui calcule le profit. Les textes classiques disent autre chose : *yi* désigne la rectitude, le juste, et il s'oppose au *li* qui signifie le *profit* (*Entretiens* de Confucius, IV, 16 : l'homme de bien comprend le juste, le petit homme comprend le profit). Un autre *li* signifie les rites, ce qui accroît le risque de confusion. L'écart avec la lecture de Quito est à signaler : on ne présente pas l'équivalence yi/primaire et li/secondaire comme confucéenne.",
        },
        {
          b: "rem",
          titre: "Exemples de Quito : à lire comme datés",
          t: "Quito illustre l'action collective par les valeurs communes d'une société : l'honneur chez les Japonais, la défense de la démocratie chez les Américains et les Britanniques, l'inégalité des sexes à l'origine des mouvements de libération des femmes, et par la manipulation des valeurs secondaires par les médias (jeux télévisés, récompenses faciles : le travail garde-t-il son rang si le prix s'obtient autrement ?). Elle oppose aussi un Oriental centré sur la personne et la famille, et un Occidental centré sur les biens matériels, l'efficacité et l'autonomie ; selon elle, le compromis entre cultures n'est possible qu'au niveau secondaire. Ces généralisations de 1984, sans sources, sont des points de vue d'auteur : l'anthropologie contemporaine récuse l'opposition Orient-Occident comme simplification.",
        },
        {
          b: "p",
          t: "Quito termine en disant que l'animal est orienté par son espèce vers des valeurs que l'on peut ramener à des schémas, tandis que l'homme, axé sur le bonheur, est libre de le poursuivre par les moyens qu'il choisit : d'où des « impondérables » (pourquoi renoncer à une fortune pour quelques mois de plaisir ?). La liberté et la faculté d'évaluer échappent aux raffinements statistiques, et elle propose une parodie du cogito : « J'évalue, donc je suis. » Que l'évaluation soit une dimension essentielle de l'humain se défend ; qu'elle soit imprévisible n'implique pas qu'elle ne suive aucune régularité.",
        },
        {
          b: "liste",
          items: [
            "Quito cite notamment Weber (*Methodology of the Social Sciences*, 1949), Nagel (*The Structure of Science*, 1961), Werkmeister (*Historical Spectrum of Value Theories*, 1970), Myrdal (*Objectivity in Social Research*, 1969), Emling, Sartre, Lavelle, Bergson. Quito signale que Werkmeister ne traite que la littérature allemande et anglo-américaine, à l'exclusion de tout auteur français.",
          ],
        },
        {
          b: "retenir",
          t: [
            "L'axiologie est la théorie des valeurs ; on distingue valeur-devoir et valeur-désir, et l'on débat de savoir si les valeurs se découvrent (Platon) ou s'inventent (Spinoza).",
            "L'origine du sens moral est disputée : conditionnement (Quito), page blanche (Locke), bonté naturelle (Rousseau), syndérèse (Thomas d'Aquin), fiṭra (tradition islamique).",
            "Les deux niveaux de Quito sont une thèse, non un résultat établi ; l'équivalence yi/li, la table rase attribuée à Rousseau et la syndérèse comme « pouvoir » sont des erreurs à ne pas reprendre.",
          ],
        },
      ],
    },
    {
      id: "faits-valeurs",
      titre: "Faits et valeurs : la science peut-elle fonder la morale ?",
      blocs: [
        {
          b: "p",
          t: "La question prend trois formes qu'il faut séparer. La science peut-elle *expliquer* l'origine de nos jugements moraux (question de fait, génétique) ? Peut-elle fournir les *moyens* de ce que nous voulons (question technique) ? Peut-elle déterminer les *fins*, ce qui vaut (question de fondement) ? Les deux premières reçoivent presque toutes un oui ; c'est la troisième qui se discute. La place des valeurs *dans* la recherche (choix des problèmes, méthodes, seuil de preuve) est un autre problème, traité dans « Individualisme et holisme, explication et compréhension, valeurs » (voir aussi, pour les contraintes éthiques sur les méthodes, « Justice, droits, responsabilité et éthique appliquée »).",
        },
        { b: "h", t: "Sam Harris : une science des valeurs" },
        {
          b: "p",
          t: "Sam Harris (*The Moral Landscape*, 2010) soutient que le bien-être des êtres conscients dépend de faits sur le cerveau et sur le monde, et que la science peut établir ces faits : la distinction entre faits et valeurs serait dépassée, et les questions morales auraient des réponses objectives. Son argument se reconstruit ainsi.",
        },
        {
          b: "argument",
          premisses: ["p", "p → q", "q ∧ r → s", "r"],
          conclusion: "s",
          legende: "$p$ : « le bien se définit par le bien-être des êtres conscients » ; $q$ : « les questions morales sont des questions de faits sur le bien-être » ; $r$ : « la science peut établir ces faits » ; $s$ : « la science peut déterminer les valeurs humaines ». L'argument est valide ; toute sa charge est dans la première prémisse, qui est une thèse *normative* cachée.",
        },
        {
          b: "p",
          t: "Quatre objections. (a) La loi de Hume : le passage de faits sur le bien-être à ce qu'il faut faire demande la prémisse normative. (b) La question ouverte de Moore : « le bien-être est-il bon ? » reste sensée. (c) Pourquoi le bien-être de tous, et non le mien seul ? (d) Il y a une pluralité de conceptions du bien-être, parfois incommensurables, que la mesure scientifique suppose résolue. Harris répond que toutes les valeurs reposent de toute façon sur le bien-être, et que refuser de le reconnaître est arbitraire : de même, la médecine présuppose la santé sans qu'on exige d'elle une preuve que la santé vaut. La réponse déplace le débat : on peut accepter que le bien-être est la valeur ultime sans que la science l'ait établi. Un auteur d'un texte sur les pratiques scientifiques le note : on ne résout pas pourquoi l'épanouissement a une valeur normative.",
        },
        {
          b: "rem",
          titre: "Un litige de mots ?",
          t: "Si l'on entend « science » au sens large (toute enquête rationnelle), la thèse de Harris devient presque triviale ; si on l'entend au sens des sciences empiriques, elle est contestable. Il faut toujours demander quel sens est en jeu avant de juger la thèse.",
        },
        {
          b: "p",
          t: "Un argument voisin, attribué à une présentation d'Aristote, se lit ainsi : le bonheur suppose le plaisir (l'*Éthique à Nicomaque*, X, 4-5, le dit accompagnant l'activité accomplie, sans identifier bonheur et plaisir) ; la science fournit les moyens du plaisir ; donc la science est compétente en morale. La faille est la confusion entre *moyens* et *fins* : la science dit comment obtenir ce qu'on veut, non ce qu'il faut vouloir. En outre, « le bonheur suppose le plaisir » donne une condition nécessaire, et on ne passe pas de là à « tout ce qui procure du plaisir touche au bonheur » (voir « Bonheur, sagesse et vertus »).",
        },
        { b: "h", t: "L'évolution explique-t-elle la morale ?" },
        {
          b: "p",
          t: "Michael Shermer (*The Science of Good and Evil*, 2004 ; « The Science of Right and Wrong », *Scientific American*, 2011) soutient que les scientifiques ont trop longtemps laissé aux philosophes la détermination des valeurs, et que l'évolution et la neuroéthique doivent y participer. Il est naturaliste : la morale s'explique par l'évolution de la coopération et de la réciprocité (R. Trivers, 1971) et par des sentiments moraux ; la règle d'or serait un produit évolutif. Le courant est ancien : Darwin (*La filiation de l'homme*, 1871) fait dériver la conscience des instincts sociaux, E. O. Wilson (*Sociobiology*, 1975) propose de retirer l'éthique des mains des philosophes, alors que T. H. Huxley (*Evolution and Ethics*, 1893) disait déjà que le processus cosmique n'est pas un modèle moral.",
        },
        {
          b: "piege",
          titre: "Expliquer l'origine n'est pas justifier la validité",
          t: "Expliquer d'où vient une morale (généalogie) ne dit pas si elle est correcte : conclure qu'une croyance est fausse à cause de son origine est la **fallacie génétique** (voir « Les sophismes : les reconnaître, y répondre », logique « Argumentation formelle »). L'inverse est aussi faux : de ce qu'une norme a favorisé la survie, on ne tire pas qu'elle soit bonne (Moore critiquait déjà l'éthique évolutionniste de Spencer). Les arguments de réfutation évolutionniste du réalisme (section « Réalisme, rationalisme, relativisme ») sont des arguments épistémiques sur la fiabilité de nos intuitions, qui ne tiennent que par une prémisse de plus : l'évolution n'aurait pas suivi la vérité morale.",
        },
        { b: "h", t: "Russell : la philosophie ne distingue pas le bien du mal" },
        {
          b: "p",
          t: "Dans le dossier d'A.-F. Schmid sur l'épistémologie, Russell sert d'exemple d'une séparation entre éthique et philosophie. L'œuvre de Russell se divise dès le début entre écrits éthiques d'un côté, écrits sur la science et la logique mathématique de l'autre. Il y défend que la philosophie traite des problèmes les plus généraux, non d'objets particuliers comme le bien et le mal ; que mêler éthique et philosophie, c'est subordonner la recherche de la vérité à un but pratique ; et qu'une philosophie qui n'impose pas au monde ses idées du bien et du mal a plus de chances d'atteindre la vérité et se tient à un niveau moral plus élevé (essais de *Mysticism and Logic*, 1918, trad. fr. *Mysticisme et logique*, 1922).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La philosophie traite des questions les plus générales.",
            "Le bien et le mal sont des objets particuliers, qui tiennent à des désirs et à des préférences.",
            "Mêler éthique et philosophie subordonne la recherche de la vérité à un but pratique.",
            "Donc la philosophie doit se tenir séparée de l'éthique.",
          ],
        },
        {
          b: "p",
          t: "Selon cette lecture, pour Russell l'éthique est plus proche de l'attitude scientifique (respect de la multiplicité et de la diversité des faits, impartialité) que de la philosophie ; la science ne peut cependant remplacer toute l'éthique, car la complexité de la vie quotidienne et la diversité des coutumes échappent aux faits dont elle s'occupe : l'imagination élabore alors des principes permettant de continuer à vivre. La connaissance est posée comme valeur authentique, mais une philosophie moralement élevée s'abstient de classer le bien et le mal. L'éthique est traitée comme une région extérieure à la philosophie, objet indépendant, « donné » ou « fait » : ici l'éthique est de seconde main.",
        },
        {
          b: "p",
          t: "Pour situer cette position : Russell fut d'abord moorien (« The Elements of Ethics », 1910, dans *Philosophical Essays* : le bien est indéfinissable et objectif), puis soutint un point de vue proche de l'émotivisme : dans *Religion and Science* (1935, chap. IX) les questions de valeur se situent hors du domaine de la connaissance, et dans *Human Society in Ethics and Politics* (1954) le bien se rapporte au désir. Ses écrits éthiques ont parfois été jugés de simple vulgarisation, appréciation que l'auteure juge peu fondée. On l'a lu aussi comme la décision d'écarter l'éthique, toute spécification régionale, de la philosophie, ce qui se comprend si elle est un domaine d'application.",
        },
        {
          b: "rem",
          titre: "Ce que la théologie islamique peut en dire",
          t: "La séparation entre vérité et bien est contestée par ceux pour qui la sagesse (*ḥikma*) lie savoir et valeur, et par les muʿtazilites, pour qui le bien et le mal sont connus par la raison (voir « Les muʿtazilites : aspects et valeur objective »). Mais l'opposition n'est pas simplement entre science et religion : les ashʿarites soutiennent que la raison ne fonde pas la valeur (voir « Al-Ījī : la raison ne fonde pas la valeur »), thèse qui converge en partie avec Hume et Russell, bien que ce soit la Loi, non le désir, qui en est la source.",
        },
        {
          b: "retenir",
          t: [
            "Trois questions : expliquer la morale, fournir ses moyens, fixer ses fins. La science répond aux deux premières ; la troisième est disputée.",
            "L'argument de Harris est valide, mais sa première prémisse (le bien est le bien-être) est normative : la loi de Hume et la question ouverte s'appliquent.",
            "Expliquer l'origine de la morale (Shermer, Darwin, Wilson) n'établit pas sa validité : fallacie génétique, dans les deux sens.",
            "Pour Russell (selon Schmid), la philosophie reste éthiquement neutre et l'éthique est plus proche de la science que de la philosophie.",
          ],
        },
      ],
    },
    {
      id: "euthyphron",
      titre: "Morale et religion : l'Euthyphron",
      blocs: [
        { b: "h", t: "Le texte de Platon" },
        {
          b: "p",
          t: "Dans l'*Euthyphron*, Socrate rencontre devant le tribunal un devin qui poursuit son propre père pour meurtre au nom de la piété. Interrogé sur la piété, Euthyphron la définit comme ce que tous les dieux aiment (9e). Socrate demande alors : ce qui est pieux est-il aimé des dieux parce qu'il est pieux, ou est-il pieux parce qu'il est aimé des dieux ? (10a). Il fait valoir que « être aimé » est un état qui arrive à ce qui est pieux, non ce qu'il est : la première branche est la bonne, et la définition échoue. Chez Platon, le problème est d'abord celui de la définition.",
        },
        {
          b: "p",
          t: "La version morale transpose : Dieu commande-t-il les devoirs parce qu'ils sont obligatoires, ou sont-ils obligatoires parce qu'il les commande ? Les deux branches s'appellent les deux **cornes** du dilemme.",
        },
        {
          b: "argument",
          premisses: ["p ∨ q", "p → r", "q → s"],
          conclusion: "r ∨ s",
          legende: "$p$ : « le bien est bien parce que Dieu le veut » ; $q$ : « Dieu le veut parce que c'est bien » ; $r$ : « le bien est arbitraire (Dieu aurait pu vouloir autrement) » ; $s$ : « le bien précède Dieu et le limite : Dieu n'en est pas la source ». C'est un dilemme constructif, valide.",
        },
        {
          b: "p",
          t: "Il faut bien lire ce que cela demande. Le théiste admet que *ce que Dieu commande* et *ce qui est bon* coïncident. Les deux cornes ne se distinguent pas par cette coïncidence, mais par l'**ordre d'explication** : quel est le fondement de l'autre ? Le « parce que » n'est pas une implication matérielle, il est asymétrique, comme la relation de rendre vrai (voir « Ce qui rend vrai », logique « Vérifacteurs : ce qui rend vrai »).",
        },
        {
          b: "piege",
          titre: "Savoir et rendre bon",
          t: "Ne confonds pas « Dieu sait ce qui est bon » (omniscience : il connaît la valeur) et « Dieu rend bon » (il en est le fondement). La première corne est compatible avec l'omniscience : Dieu connaît le bien parce qu'il y a un bien à connaître. La question porte sur le fondement, non sur la connaissance.",
        },
        { b: "h", t: "Première corne : le bien précède la volonté" },
        {
          b: "p",
          t: "Dieu commande parce que c'est bon : il y a une communauté morale entre l'homme et Dieu, et la raison peut comprendre les commandements. D'où une morale universelle, indépendante de toute confession, que défendent la religion naturelle (XVIIᵉ-XVIIIᵉ siècles) et Spinoza (le contenu rationnel de la religion est la justice et la charité, *Traité théologico-politique*). Cudworth l'oppose à Descartes et à Ockham ; Leibniz y revient dans la *Méditation sur la notion commune de justice* (vers 1703) : si la justice dépendait d'un décret arbitraire, Dieu ne serait ni juste ni sage, et les louanges qu'on lui adresse seraient vides de sens.",
        },
        {
          b: "p",
          t: "Objections : Dieu n'est pas la source du bien, il y est soumis, ce qui paraît limiter sa souveraineté ; et ses commandements sont superflus pour la morale (il ne ferait qu'informer). Réponses : une norme intérieure à sa nature n'est pas une limite extérieure, et la souveraineté de Dieu n'est pas celle d'un arbitraire ; la révélation garde son rôle d'enseigner à ceux qui ne voient pas.",
        },
        { b: "h", t: "Seconde corne : la volonté fonde le bien" },
        {
          b: "p",
          t: "Rien d'extérieur ne mesure Dieu : le bien est ce qu'il veut. Descartes l'applique aux vérités mêmes (lettres à Mersenne, 1630 ; *Réponses aux sixièmes objections*, 1641) : c'est parce que Dieu l'a voulu que le bien est bien. Guillaume d'Ockham passe pour avoir admis que Dieu pourrait ordonner de le haïr ; Duns Scot fait dépendre de la volonté divine la seconde table du Décalogue (les devoirs envers le prochain), non la première (la lecture est discutée). Le volontarisme sert aussi à défendre l'omnipotence.",
        },
        {
          b: "p",
          t: "Objections : (a) l'**arbitraire** : rien n'exclut que Dieu commande de ne pas tenir ses promesses, d'infliger la torture ; (b) la **vacuité** de « Dieu est bon » : si bon signifie « voulu par Dieu », la louange est tautologique (Leibniz) ; (c) l'épreuve d'**Abraham** : si Dieu ordonne le sacrifice de son fils (Genèse 22 ; Coran, sourate 37, versets 99-113), l'obligation de tuer prime-t-elle ? Kierkegaard (*Crainte et tremblement*, 1843) y voit une suspension téléologique de l'éthique. Thomas d'Aquin répond que Dieu, maître de la vie et de la mort, ne fait pas un meurtre : la mort qu'il inflige n'est pas injuste (*Somme théologique*, I-II, q. 100, a. 8, ad 3).",
        },
        { b: "h", t: "Une troisième voie : la nature divine" },
        {
          b: "p",
          t: "Plusieurs auteurs contestent que le dilemme soit complet. Selon eux, ni la volonté seule ni un bien indépendant n'est premier : le bien est la **nature** de Dieu, et ses commandements en découlent. Augustin et Thomas d'Aquin disent de Dieu qu'il est le Bien même ; William Alston (« What Euthyphro Should Have Said ») et Robert Adams l'ont développé. Adams (« A Modified Divine Command Theory of Ethical Wrongness », 1973 ; *Finite and Infinite Goods*, 1999) distingue deux notions : le *bien* (la ressemblance à Dieu, qui est le modèle excellent) et l'*obligation* (être commandé par un Dieu aimant), et compare l'identité entre « mal » et « contraire aux commandements de Dieu » à une identité théorique, comme l'eau et H₂O : sans synonymie, donc sans prise de la question ouverte. Il a pour devancier Philip Quinn (*Divine Commands and Moral Requirements*, 1978).",
        },
        {
          b: "p",
          t: "Objections : le dilemme se reproduit un cran plus bas (la nature de Dieu est-elle bonne parce qu'elle est telle, ou est-elle dite « bonne » par définition, ce qui la vide ?) ; et un Dieu dont la nature fixe le contenu de ce qu'il peut commander est-il encore libre ? Les défenseurs répondent qu'on s'arrête au nécessaire : la nature divine est la fin de l'explication, comme une réalité qu'on ne cherche pas à fonder davantage.",
        },
        { b: "h", t: "Lecture des textes : ce qu'ils ne tranchent pas" },
        {
          b: "p",
          t: "Chaque camp lit les textes à partir de sa thèse. Le Coran dit : إِنَّ ٱللَّهَ يَأْمُرُ بِٱلْعَدْلِ وَٱلْإِحْسَٰنِ وَإِيتَآئِ ذِى ٱلْقُرْبَىٰ وَيَنْهَىٰ عَنِ ٱلْفَحْشَآءِ وَٱلْمُنكَرِ وَٱلْبَغْىِ يَعِظُكُمْ لَعَلَّكُمْ تَذَكَّرُونَ — « Certes, Dieu ordonne la justice, la bienfaisance et la générosité envers les proches ; Il interdit la turpitude, le blâmable et l'oppression. Il vous exhorte, afin que vous vous souveniez » (Coran 16:90). Un lecteur de la première corne y voit que Dieu ordonne ce qui est déjà juste ; un lecteur de la seconde, que la Loi donne leur contenu à « justice » et « turpitude ». Le verset seul n'impose aucune des deux lectures. Pour les versets 7:28 et 21:23, lus à la lumière de chaque thèse, voir « Les muʿtazilites : aspects et valeur objective » et « Dieu, obligation et mensonge divin ».",
        },
        { b: "h", t: "Ce que le dilemme apporte à la théologie islamique" },
        {
          b: "p",
          t: "Le dilemme d'Euthyphron et la querelle sur ḥusn et qubḥ ne se recouvrent pas parfaitement, mais l'un éclaire l'autre. La théologie islamique distingue des questions que le dilemme confond : la valeur est-elle dans l'acte ou posée par la Loi (ontologie) ? La raison la connaît-elle sans révélation (épistémologie) ? Dieu a-t-il des obligations (déontique) ? Quelle sanction (motivation) ? Chaque réponse précise une corne.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Corne « parce que c'est bon »", t: "Elle est proche de la thèse muʿtazilite, selon laquelle le bien et le mal sont des propriétés des actes que la raison atteint : « Les muʿtazilites : aspects et valeur objective »." },
            { titre: "Corne « parce que Dieu le veut »", t: "Elle est proche de la thèse ashʿarite selon laquelle le bien et le mal se connaissent par la Loi, et Dieu n'est soumis à aucune obligation : « Al-Ījī : la raison ne fonde pas la valeur » et « Dieu, obligation et mensonge divin »." },
            { titre: "Voie intermédiaire", t: "Les māturīdites tiennent que la raison connaît le bien et le mal de beaucoup d'actes, que la Loi confirme : « Ḥusn et qubḥ : définitions et trois sens »." },
            { titre: "Rāzī", t: "Shihadeh le lit comme un subjectiviste (la valeur se définit par la fin de l'agent), ce qui n'est pas la seconde corne : voir « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa »." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Euthyphron : le pieux est-il aimé des dieux parce qu'il est pieux, ou pieux parce qu'il est aimé ? Version morale : Dieu commande-t-il le bien parce qu'il est bien, ou le bien est-il bien parce qu'il le commande ?",
            "Première corne : le bien précède la volonté (objectivisme, autonomie de la morale) ; seconde corne : volontarisme, qui encourt l'arbitraire et la vacuité.",
            "Troisième voie : le bien est la nature de Dieu (Adams, Alston) ; le dilemme se rejoue cependant sur la nature divine.",
            "La question porte sur le fondement, non sur la connaissance : « Dieu sait ce qui est bon » n'est pas « Dieu rend bon ».",
          ],
        },
      ],
    },
    {
      id: "religion",
      titre: "Commandement divin et autonomie de la morale",
      blocs: [
        { b: "h", t: "Deux liens entre morale et religion" },
        {
          b: "p",
          t: "On peut défendre un lien **logique** : la loi morale est d'essence hétéronome, et sans législateur divin il n'y a pas d'obligation impérative. Et un lien **factuel** : la société fut d'abord religieuse, et les religions ont été la matrice des valeurs (Marcel Gauchet, *Le désenchantement du monde*, 1985 ; *Le nouveau monde*, 2017). La seconde thèse décrit une genèse ; la première prétend à une validité, et l'on ne passe pas de l'une à l'autre (voir la fallacie génétique dans « Faits et valeurs »).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'obligation morale (« tu dois ») se déduit de l'autorité d'une loi.",
            "Cette autorité suppose une source transcendante.",
            "Donc, sans Dieu, la morale est sans assise : « si Dieu n'existe pas, tout est permis ».",
          ],
        },
        {
          b: "p",
          t: "On rattache la formule aux *Frères Karamazov* de Dostoïevski, où elle ne figure pas mot pour mot ; c'est Sartre (*L'existentialisme est un humanisme*, 1946) qui la donne ainsi et en fait le point de départ de l'existentialisme, pour conclure que l'homme est alors seul à fonder ses valeurs. Pierre Bayle avait soutenu qu'une société d'athées pourrait être vertueuse (*Pensées diverses sur la comète*, 1682) : l'athéisme fut longtemps confondu avec l'immoralisme, et la morale sans Dieu est récente, fragile, surtout propre aux démocraties libérales sécularisées.",
        },
        {
          b: "rem",
          titre: "Le pur et l'impur",
          t: "Paul Ricœur (*Finitude et culpabilité*, 1960) rappelle que, dans les sociétés traditionnelles, la première figure du mal est la **souillure** : violer un interdit, volontairement ou non, contamine tout le corps social, d'où purification, châtiment, vengeance. La responsabilité individuelle apparaît plus tard : la morale est d'abord sociale et religieuse, le moral est immanent au religieux.",
        },
        { b: "h", t: "L'argument moral et ses trois étages" },
        {
          b: "p",
          t: "Les apologistes formulent le lien logique en argument moral (sous une forme que popularise W. L. Craig).",
        },
        {
          b: "argument",
          premisses: ["¬p → ¬q", "q"],
          conclusion: "p",
          legende: "$p$ : « Dieu existe » ; $q$ : « il existe des valeurs et des devoirs moraux objectifs ». L'argument est valide (équivalent à $q → p$, par contraposition) ; ses prémisses sont à examiner.",
        },
        {
          b: "p",
          t: "La première prémisse est contestée par la tradition d'un réalisme moral sans Dieu (Parfit, Shafer-Landau, E. Wielenberg, *Value and Virtue in a Godless Universe*, 2005 ; W. Sinnott-Armstrong, *Morality Without God ?*, 2009), qui soutient que les vérités morales fondamentales sont nécessaires et ne dépendent de rien. Les défenseurs répondent par la contingence et la difficulté de loger un devoir sans législateur. Pour savoir ce que la prémisse affirme, il faut distinguer trois étages que l'argument confond souvent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Être", t: "D'où vient la valeur ? La valeur dépend-elle de Dieu ontologiquement ? C'est l'Euthyphron." },
            { titre: "Connaître", t: "Comment connaît-on le bien et le mal : par la raison, par la révélation ? Un athée peut connaître le bien sans que Dieu soit son fondement." },
            { titre: "Être obligé", t: "Pourquoi dois-je ? Et pourquoi agir quand cela me coûte ? C'est l'obligation et la sanction, plus que la valeur." },
          ],
        },
        {
          b: "p",
          t: "La seconde prémisse subit l'assaut de toutes les positions antiréalistes de ce chapitre (théorie de l'erreur, expressivisme, relativisme). Le choix de corne détermine la force de la première : sur la corne volontariste, elle est presque immédiate, au prix de l'arbitraire ; sur la corne rationaliste, la connaissance du bien est accessible sans révélation, et la prémisse devient plus faible. Cette discussion éclaire un point de l'apologétique, sans trancher.",
        },
        { b: "h", t: "Autonomie de la morale" },
        {
          b: "p",
          t: "L'argument d'autonomie part de ce qu'on peut adhérer à la règle d'or sans partager la foi (voir « Déontologie et conséquentialisme »). L'homme discerne le bien et le mal, la loi morale vaut par elle-même : un athée peut agir moralement, et un croyant fidèle à un commandement mal interprété peut agir immoralement. On peut dire : « si Dieu n'existe pas, tout n'est pas permis » ; et, quand un commandement est mal interprété, « si Dieu existe, tout est permis » au nom de Dieu.",
        },
        {
          b: "p",
          t: "Contre l'éthique du commandement divin, Charles Larmore (*Modernité et morale*, 1993) objecte que, si la validité de l'impératif tient à ce qu'il est commandé, le principe de la vie morale devient le désir de plaire à Dieu ou la crainte de lui déplaire, comme si l'on pouvait l'aider ou devait le craindre : c'est lui prêter des traits trop humains. Nous respectons Dieu comme Dieu quand nous apprécions la vie morale pour elle-même. Elle serait donc hétéronome. Le croyant répond que son obéissance ne naît pas de la crainte mais de ce que Dieu est le Bien ; Kant, lui, tient que la loi ne devient pas morale parce que Dieu la commande, mais que nous la reconnaissons pour morale (voir « Déontologie et conséquentialisme »).",
        },
        {
          b: "p",
          t: "Le même reproche d'hétéronomie vise la dette primordiale envers Dieu : même l'amour du prochain ne serait pas dirigé vers le prochain comme fin en soi, mais fondé sur l'égalité des créatures devant Dieu, ce qui est un principe hétéronome. Réponse possible : la loi divine est rationnelle (Euthyphron, première corne ou nature de Dieu).",
        },
        { b: "h", t: "Raison naturelle et loi révélée" },
        {
          b: "p",
          t: "Quelle était la valeur des actes avant la révélation, et que dire des « païens » ? Thomas d'Aquin (*Somme théologique*, I-II, q. 90-94) distingue la loi éternelle, la loi naturelle, que la raison lit dans les inclinations humaines, et la loi divine révélée ; il admet une autonomie de la raison. Deux partis théologiques s'opposent : une éthique de la raison naturelle, où la révélation confirme des principes que la raison découvre, et une éthique de la foi, où les devoirs sont révélés comme commandements. Un test : le vol serait-il permis sans le Décalogue ? Si l'on répond qu'il ne faudrait pas voler même sans lui, on admet l'autonomie de la loi naturelle ; toute action qui nuit délibérément à autrui est alors immorale, même absente de la liste. Grotius disait que ces principes vaudraient « même si l'on admettait que Dieu n'existe pas » (*Du droit de la guerre et de la paix*, 1625, Prolégomènes, § 11).",
        },
        {
          b: "p",
          t: "Cournarie rappelle la thèse inverse : « tu crois, donc tu dois ». Même alors, le croyant ne déduit pas toutes ses normes de la seule révélation : les sources de la théologie morale catholique sont l'Écriture, le magistère, la raison et la tradition, et la foi est aussi une forme de vie collective, héritée, ordonnée au salut, ce qui n'exclut ni conversion ni rupture. On rapprochera la structure, sans l'identifier, des sources du droit islamique (Coran, Sunna, consensus, raisonnement) ; la querelle sur le rôle de la raison est dans « Ḥusn et qubḥ : définitions et trois sens ».",
        },
        { b: "h", t: "Le Décalogue et le commandement d'amour" },
        {
          b: "p",
          t: "Dans le christianisme, la cohérence de l'enseignement moral repose sur la réciprocité de la foi et de la loi : le Christ prétend accomplir la loi de Moïse. Les dix commandements protègent la dignité de la personne par la protection de ses biens extérieurs et se résument au commandement d'amour (Mt 22,34-40 ; Mc 12,29-31 ; Rm 13,8-10 ; Lc 6). Dans l'épisode de Mt 19,16-21, à qui l'interroge sur le bon, Jésus répond qu'un seul est le Bon, puis demande d'observer les commandements, et la perfection exige de tout donner. L'ordre du Décalogue, où les commandements relatifs à Dieu précèdent les devoirs moraux, a été lu comme une subordination du moral au religieux et ordonne le tout au salut ; même le christianisme, plus « ouvert » au sens de Bergson, maintient cet ordre. Sur le Décalogue lui-même, voir « Déontologie et conséquentialisme ».",
        },
        {
          b: "p",
          t: "Le commandement « tu aimeras ton prochain comme toi-même » soulève quatre objections successives.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "*Aimer sur ordre.* Le futur « tu aimeras » exprime un devoir, or un sentiment spontané ne se commande pas. Kant répond en distinguant l'amour « pathologique », sensible, qu'on ne peut ordonner, de l'amour « pratique », bienveillance dans la volonté, qui est un devoir (*Fondements de la métaphysique des mœurs*, 1785, section I). Le principe « devoir implique pouvoir » entre ici en jeu (voir « Les paradoxes déontiques »).",
            "*Qui est le prochain ?* Est-il proche parce que je l'aime ou aimé parce que proche ? Réponse chrétienne : parce qu'il est fils de Dieu, donc au nom de Dieu plus que de l'autre.",
            "*Comme soi-même.* Si je m'aime spontanément, je n'ai pas à le faire par devoir : je n'aime donc pas autrui comme moi-même. L'idéal est de tendre vers cette spontanéité.",
            "*L'ennemi.* Aimer l'ennemi, c'est pardonner, devoir au-delà du devoir, qui dépasse la réciprocité ; mais le pardon ne concerne que ma relation, non celle entre le bourreau et sa victime, et traiter pareillement bourreau et victime serait injuste : d'où la limite de l'amour inconditionnel, qui renvoie à l'éthique du juste.",
          ],
        },
        { b: "h", t: "Interpréter la loi, conflits et violence" },
        {
          b: "p",
          t: "Une loi éthico-religieuse demande une interprétation. Tous les commandements sont-ils inconditionnels ? La volonté de Dieu, supérieure à sa loi, justifie-t-elle le meurtre (Abraham) ? Seuls les commandements proprement religieux seraient sans exception : si le salut peut s'obtenir au mépris du vol ou du meurtre, le devoir éthique est levé. Le risque est de justifier violence et guerre « au nom de Dieu » par des interprètes enthousiastes. C'est un problème qui exige une herméneutique réglée par les traditions elles-mêmes.",
        },
        { b: "h", t: "Antinomie et issues modernes" },
        {
          b: "cartes",
          items: [
            { titre: "Thèse 1 : fondement religieux", t: "Si Dieu n'existe pas, tout est permis : il faut Dieu. Mais la morale religieuse suppose la foi, risque l'anthropomorphisme, les préjugés et la « guerre des dieux » (Max Weber, *Le savant et le politique*, 1919), le conflit insoluble entre valeurs." },
            { titre: "Thèse 2 : fondement rationnel", t: "Laisser Dieu être Dieu pour sauver l'autonomie de la raison. Mais la loi morale manque alors de force et la société dérive. Une loi sans législateur est-elle possible ?" },
            { titre: "Dérive radicale", t: "Théologie politique, littéralisme, terrorisme religieux, qu'on lit comme réaction à la sécularisation et à la perte de la force de la loi." },
          ],
        },
        {
          b: "p",
          t: "Les Modernes cherchent la source de l'obligation dans la nature humaine, par deux voies : la voie sentimentaliste (un sens moral : Hutcheson, Hume, Smith) et la voie rationaliste (le pouvoir pratique de la raison chez Kant, le constructivisme moral par procédures, la validité universelle de principes comme la règle d'or). Ces deux voies sont examinées dans « Réalisme, rationalisme, relativisme » et « Justice, droits, responsabilité et éthique appliquée ». Le cours de Cournarie y voit la question de la croyance en morale : faut-il croire en des valeurs pour agir moralement ? Une éthique du bien suppose la croyance ; une éthique du juste (Kant, Rawls, Habermas) cherche un fondement rationnel sans elle.",
        },
        {
          b: "retenir",
          t: [
            "Le lien morale-religion est logique (sans législateur, pas d'obligation ?) ou factuel (les religions comme matrice des valeurs) ; la genèse ne prouve pas la validité.",
            "L'argument moral est valide ; ses prémisses sont à discuter : la première (l'Euthyphron, le réalisme sans Dieu), la seconde (toutes les positions antiréalistes).",
            "Distinguer trois étages : être (d'où vient la valeur), connaître (comment la saisit-on), être obligé (pourquoi dois-je).",
            "Raison naturelle et loi révélée : l'autonomie de la loi naturelle (Thomas d'Aquin, Grotius) n'exclut pas un fondement en Dieu.",
          ],
        },
      ],
    },
  ],
  exercices: [
    qcm("e01", 1, ["second-ordre"], "Laquelle de ces questions est une question de métaéthique ?", [
      o("Faut-il autoriser l'euthanasie ?", "C'est une question d'éthique appliquée, de premier ordre."),
      o("Que signifie « bon » dans « il a bien fait de pardonner » ?", "Elle porte sur le sens d'un concept moral : c'est une question de second ordre.", true),
      o("Qu'est-ce qu'une société juste ?", "C'est une question d'éthique normative."),
      o("Faut-il tenir sa promesse à un ami mourant ?", "C'est une question de premier ordre : que faire ?"),
    ]),
    vf("e02", 1, ["axes"], "Le cognitivisme moral affirme que tous les jugements moraux sont vrais.", false, "Il affirme seulement qu'un jugement moral exprime une croyance et peut être vrai ou faux. La théorie de l'erreur de Mackie est cognitiviste et soutient que tous sont faux."),
    qcm("e03", 1, ["emotivisme"], "« Voler est mal » ne ferait qu'exprimer de la désapprobation, sans rien décrire. Quelle thèse est-ce ?", [
      o("Le réalisme moral.", "Le réalisme soutient au contraire que l'énoncé décrit un fait moral."),
      o("L'émotivisme.", "C'est la thèse d'Ayer et de Stevenson : un jugement moral exprime une émotion et cherche à en susciter.", true),
      o("Le rationalisme moral.", "Il fonde la morale sur la raison, non sur une émotion."),
      o("Le relativisme descriptif.", "Il constate la diversité des mœurs et ne porte pas sur le sens des énoncés moraux."),
    ]),
    vf("e04", 1, ["moore"], "Pour Moore, le bien est une notion simple qu'on ne peut définir par une propriété naturelle.", true, "C'est la conclusion de l'argument de la question ouverte dans les *Principia Ethica* (1903)."),
    qcm("e05", 1, ["euthyphron"], "« Rien n'est bien en dehors de la volonté de Dieu. » De quelle corne du dilemme d'Euthyphron cette phrase relève-t-elle ?", [
      o("De la première : Dieu commande parce que c'est bon.", "Cette corne fait précéder le bien à la volonté de Dieu, ce que la phrase nie."),
      o("De la seconde : c'est bon parce que Dieu le commande.", "La valeur est fondée dans la volonté divine : c'est le volontarisme.", true),
      o("D'aucune : c'est une thèse sur l'omniscience.", "L'omniscience porte sur la connaissance du bien, non sur son fondement."),
      o("Des deux à la fois.", "Les deux cornes s'excluent comme réponses à la question du fondement."),
    ]),
    vf("e06", 1, ["hume"], "La loi de Hume interdit de déduire validement un « devoir » de prémisses uniquement descriptives.", true, "C'est son énoncé usuel, tiré de la fin de *Traité*, III, 1, 1 ; sa portée exacte reste discutée."),
    qcm("e07", 2, ["second-ordre"], "« Comment pourrait-on connaître d'éventuelles vérités morales ? » Quel champ de la métaéthique cette question relève-t-elle ?", [
      o("La sémantique morale.", "Elle demande ce que veulent dire les énoncés moraux."),
      o("L'épistémologie morale.", "Elle porte sur les moyens de connaître le bien et le mal : intuition, raison, expérience, révélation.", true),
      o("L'ontologie morale.", "Elle demande ce qui existe, non comment on le connaît."),
      o("L'éthique appliquée.", "Elle traite de domaines particuliers (médecine, affaires)."),
    ]),
    vf("e08", 2, ["relativisme"], "De ce que les sociétés diffèrent dans leurs jugements moraux, il suit qu'il n'y a pas de vérité morale objective.", false, "La diversité des opinions n'implique pas l'absence de vérité : on a longtemps divergé sur la forme de la Terre. Le relativisme descriptif ne prouve pas le relativisme métaéthique."),
    qcm("e09", 2, ["realisme"], "Quel est l'argument de l'étrangeté (*queerness*) de Mackie ?", [
      o("Les valeurs objectives seraient des entités et des connaissances étranges, sans analogue dans le monde.", "C'est son argument métaphysique et épistémologique contre le réalisme moral.", true),
      o("Les énoncés moraux ne sont pas vérifiables.", "C'est l'argument d'Ayer, en faveur de l'émotivisme."),
      o("On ne peut déduire un devoir d'un fait.", "C'est la loi de Hume."),
      o("La question « bon est-il N ? » reste ouverte.", "C'est la question ouverte de Moore."),
    ]),
    qcm("e10", 2, ["valeurs"], "Que dit Spinoza de la valeur (*Éthique*, III, prop. 9, scolie) ?", [
      o("Nous désirons les choses parce qu'elles sont bonnes.", "C'est la thèse objectiviste de Platon."),
      o("Nous déclarons les choses bonnes parce que nous les désirons.", "C'est son subjectivisme, illustré par l'exemple de la musique.", true),
      o("Le bien est ce que Dieu commande.", "Ce serait le volontarisme divin, non Spinoza."),
      o("Le bien est indéfinissable.", "C'est Moore."),
    ]),
    vf("e11", 2, ["sens-moral"], "L'image de la table rase (la page blanche de l'esprit) est de Rousseau.", false, "Elle est de Locke (*Essai sur l'entendement humain*, 1690). Rousseau soutient la bonté naturelle de l'homme."),
    qcm("e12", 2, ["internalisme"], "« Je sais que c'est mal, mais je le fais » (faiblesse de la volonté). Quel camp y trouve un argument ?", [
      o("L'internalisme fort : le jugement moral motive toujours.", "Le cas montre au contraire qu'on peut juger sans être motivé."),
      o("L'externalisme : juger bien ne suffit pas pour bien faire.", "L'akrasia montre qu'un désir peut manquer à un jugement sincère.", true),
      o("Le relativisme.", "Il ne porte pas sur le lien entre jugement et motivation."),
      o("L'émotivisme seul.", "Il rend le lien plus étroit, non plus lâche."),
    ]),
    vf("e13", 2, ["rationalisme"], "Le rationalisme moral classique (Clarke, Kant) est un non-cognitivisme.", false, "Il est cognitiviste : la raison donne des vérités ou des lois morales. Le cours de Cournarie le range avec l'émotivisme par une présentation particulière."),
    vf("e14", 2, ["valeurs"], "Pour Louis Lavelle, il y a valeur partout où l'on rompt l'égalité entre deux choses en en jugeant une supérieure.", true, "C'est sa définition : toute valeur implique un choix et donc un rang."),
    {
      id: "e15",
      niveau: 3,
      notions: ["frege-geach"],
      type: "validite",
      premisses: ["p", "p → q"],
      conclusion: "q",
      explication: "Le *modus ponens* est valide : si « voler est mal » et « si voler est mal, alors faire voler son frère est mal » sont vrais, la conclusion l'est. Le problème de Frege-Geach est de montrer comment l'émotiviste peut garder cette validité.",
    },
    {
      id: "e16",
      niveau: 3,
      notions: ["relativisme"],
      type: "validite",
      premisses: ["p"],
      conclusion: "q",
      explication: "Avec $p$ : « les sociétés diffèrent » et $q$ : « il n'y a pas de vérité morale objective », rien ne force $q$ : une valuation où $p$ est vraie et $q$ fausse est un contre-modèle. La prémisse cachée $p → q$ est précisément ce qu'il faudrait justifier.",
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["science-morale"],
      type: "validite",
      premisses: ["p", "p → q", "q ∧ r → s", "r"],
      conclusion: "s",
      explication: "L'argument reconstruit de Harris est valide ; la discussion porte sur la vérité de $p$, qui est une thèse normative (le bien est le bien-être), non sur la forme.",
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["euthyphron"],
      type: "validite",
      premisses: ["p ∨ q", "p → r", "q → s"],
      conclusion: "r ∨ s",
      explication: "C'est un dilemme constructif valide : l'une des deux cornes est affirmée, chacune a sa conséquence fâcheuse. Pour y échapper, il faut nier la première prémisse (le dilemme est-il complet ?) : c'est ce que fait la troisième voie.",
    },
    qcm("e19", 3, ["science-morale"], "L'argument « la science établit des faits sur le bien-être ; donc elle établit ce qui est moralement bon » repose sur une prémisse cachée. Laquelle ?", [
      o("Est moralement bon ce qui accroît le bien-être des êtres conscients.", "C'est la thèse normative qui comble le fossé entre faits et valeurs ; la loi de Hume interdit de s'en passer.", true),
      o("La science est toujours vraie.", "Rien de tel n'est requis."),
      o("Tout le monde est d'accord sur le bien-être.", "Le désaccord ne bloque pas la forme de l'argument."),
      o("Dieu veut le bien-être des créatures.", "L'argument de Harris est laïque ; il ne l'invoque pas."),
    ]),
    qcm("e20", 3, ["moore"], "Quelle objection, inspirée de Kripke et de Putnam, vise l'argument de la question ouverte ?", [
      o("Une identité vraie peut rester une question ouverte (l'eau est-elle H₂O ?), donc la question ouverte prouve la non-synonymie, non la différence des propriétés.", "C'est la réponse des naturalistes de Cornell.", true),
      o("Le bien n'existe pas.", "Ce n'est pas une objection à l'argument, mais une thèse antiréaliste."),
      o("Moore commet un sophisme d'équivoque.", "Ce n'est pas l'objection qui s'appuie sur les identités a posteriori."),
      o("Le bien est un sentiment.", "C'est une thèse sentimentaliste, non une objection de ce type."),
    ]),
    vf("e21", 3, ["frege-geach"], "Le problème de Frege-Geach prouve que les jugements moraux ont une valeur de vérité.", false, "Il exige seulement que le non-cognitiviste explique le sens des énoncés moraux dans les contextes non assertés (antécédent d'un conditionnel). Il ne démontre pas le cognitivisme."),
    qcm("e22", 3, ["sens-moral"], "Que faut-il corriger dans le rapprochement de Quito entre *yi* et *li* et les deux niveaux de valeurs ?", [
      o("Chez Confucius, *yi* est le juste et *li* le profit (*Entretiens*, IV, 16) : ce n'est pas l'opposition primaire/secondaire.", "Le texte classique oppose le juste au profit ; un autre *li* désigne les rites.", true),
      o("Confucius n'a jamais parlé du juste.", "Au contraire, il en fait l'objet de l'homme de bien."),
      o("*Yi* signifie le profit.", "C'est *li* (profit) que *yi* s'oppose."),
      o("Le rapprochement est exact.", "Il ne l'est pas : Quito prête à Confucius une équivalence qu'il ne formule pas."),
    ]),
    nb("e23", 3, ["axes"], "Combien d'axes indépendants (réalisme, cognitivisme, internalisme) utilise-t-on pour classer les positions de métaéthique dans ce chapitre ?", 3, "Un axe ontologique, un axe sémantique et un axe psychologique."),
    nb("e24", 3, ["relativisme"], "De combien de propositions se compose le « relativisme vulgaire » selon Williams ?", 3, "(1) « juste » = juste pour une société ; (2) au sens fonctionnel ; (3) il est donc mal qu'une société en juge une autre. La troisième est non relative et contredit la première."),
    {
      id: "e25",
      niveau: 4,
      notions: ["moore"],
      type: "validite",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      explication: "C'est la forme de la question ouverte : si « bon » était synonyme de N, la question serait fermée ($p → q$) ; elle ne l'est pas ($¬q$) ; donc « bon » n'est pas synonyme de N. La forme (*modus tollens*) est valide ; ce sont les prémisses que l'on discute.",
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["religion"],
      type: "validite",
      premisses: ["¬p → ¬q", "q"],
      conclusion: "p",
      explication: "L'argument moral est valide, par contraposition de la première prémisse. Il est donc faux de lui reprocher sa forme ; on discute la vérité de chacune de ses prémisses.",
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["euthyphron"],
      type: "equivalence",
      a: "p ↔ q",
      b: "(p → q) ∧ (q → p)",
      explication: "La coïncidence entre ce que Dieu commande ($p$) et ce qui est bon ($q$) s'écrit par un biconditionnel que les deux cornes admettent ; elles ne diffèrent que par l'ordre d'explication, que le biconditionnel ne reflète pas.",
    },
    qcm("e28", 4, ["relativisme"], "Que reproche Williams au relativisme vulgaire ?", [
      o("D'être fondé sur de mauvais faits d'anthropologie.", "Il ne conteste pas les faits d'anthropologie."),
      o("De conclure à un principe universel de tolérance à partir d'une thèse qui dit que tout est relatif.", "La troisième proposition n'est pas relative : elle contredit la première.", true),
      o("D'ignorer l'existence de Dieu.", "Ce n'est pas son objet."),
      o("D'être trop favorable au progrès moral.", "C'est l'inverse : il ne peut rendre compte du progrès."),
    ]),
    qcm("e29", 4, ["internalisme"], "Dans le trilemme de Michael Smith, que sacrifie le non-cognitiviste ?", [
      o("La thèse que les jugements moraux expriment des croyances sur des faits objectifs.", "Pour lui, un jugement moral exprime une attitude : il abandonne cette première thèse.", true),
      o("La thèse que juger motive.", "C'est celle que l'externaliste abandonne."),
      o("La théorie humienne de la motivation.", "C'est celle que rejettent les antihumiens, comme Kant et Korsgaard."),
      o("Aucune.", "Les trois thèses sont inconciliables : l'une doit être abandonnée."),
    ]),
    qcm("e30", 4, ["hume"], "Que montre l'exemple de la disjonction de Prior contre la loi de Hume énoncée naïvement ?", [
      o("Que la loi est fausse pour tout énoncé moral.", "Il ne montre pas cela."),
      o("Qu'une conclusion mêlant faits et normes peut se déduire de prémisses factuelles, donc qu'il faut exclure les occurrences triviales.", "La formulation « aucun devoir ne se déduit d'un fait » est trop forte telle quelle.", true),
      o("Que Hume était émotiviste.", "Aucun rapport."),
      o("Que les faits sont des valeurs.", "Ce n'est pas la leçon de Prior."),
    ]),
    qcm("e31", 4, ["religion"], "« Un athée peut connaître le bien sans que Dieu en soit le fondement. » À quel étage de l'argument moral cette phrase se situe-t-elle ?", [
      o("Être : la valeur dépend de Dieu.", "Elle ne dit rien de cela ; elle porte sur l'accès."),
      o("Connaître : comment on saisit le bien et le mal.", "Elle sépare la connaissance du fondement.", true),
      o("Être obligé : pourquoi je dois.", "La phrase ne parle pas de l'obligation."),
      o("Aucun.", "Elle est claire sur l'étage de la connaissance."),
    ]),
    qcm("e32", 4, ["rationalisme"], "Pourquoi dit-on que le constructivisme rejoue le dilemme d'Euthyphron ?", [
      o("Parce que la procédure est-elle juste parce qu'elle produit des principes justes, ou les principes sont-ils justes parce qu'ils sortent d'elle ?", "Le schéma vaut pour toute théorie qui fonde la valeur sur une procédure ou une attitude.", true),
      o("Parce que le constructivisme invoque Dieu.", "Il n'a pas besoin d'y recourir."),
      o("Parce qu'il est cognitiviste.", "Ce n'est pas le rapport."),
      o("Parce qu'il est un émotivisme.", "Il ne l'est pas."),
    ]),
    {
      id: "e33",
      niveau: 4,
      notions: ["science-morale"],
      type: "validite",
      premisses: ["p → q", "q"],
      conclusion: "p",
      explication: "Si « le bonheur suppose le plaisir » ($p → q$) et qu'il y a du plaisir ($q$), on ne peut en conclure le bonheur : c'est l'affirmation du conséquent. Elle illustre le glissement de la condition nécessaire à la condition suffisante.",
    },
    qcm("e34", 5, ["emotivisme"], "Quelle est la différence entre le subjectivisme et l'émotivisme ?", [
      o("Aucune : ce sont des synonymes.", "Rapporter un sentiment est vrai ou faux ; l'exprimer n'est ni l'un ni l'autre."),
      o("Le subjectivisme rapporte une attitude (l'énoncé est vrai ou faux) ; l'émotivisme l'exprime (ni vrai ni faux).", "Le premier est cognitiviste, le second non cognitiviste.", true),
      o("Le subjectivisme est non cognitiviste, l'émotivisme cognitiviste.", "C'est l'inverse."),
      o("L'émotivisme est une thèse réaliste.", "Il est antiréaliste."),
    ]),
    qcm("e35", 5, ["frege-geach"], "Pourquoi le *modus ponens* paraît-il équivoque pour l'émotiviste ?", [
      o("Parce que « voler est mal » asserté n'a pas, dans l'antécédent d'un conditionnel, le même rôle d'expression d'une réprobation.", "Pour être valide, la phrase doit y avoir le même sens ; sinon quatre termes.", true),
      o("Parce que les conditionnels sont toujours faux en morale.", "Aucun rapport."),
      o("Parce que la logique classique ne s'applique pas à la morale.", "Ce serait renoncer à la solution : il s'agit de la préserver."),
      o("Parce que le *modus ponens* est invalide.", "Il est valide."),
    ]),
    qcm("e36", 5, ["realisme"], "Quelle prémisse supplémentaire l'argument évolutionniste de Street contre le réalisme exige-t-il ?", [
      o("Que la sélection naturelle n'a pas suivi la vérité morale indépendante.", "Sans elle, l'argument ne montre pas que nos intuitions ne sont pas fiables.", true),
      o("Que Dieu n'existe pas.", "Elle n'est pas requise."),
      o("Que la morale est relative.", "Ce serait présupposer la conclusion antiréaliste."),
      o("Que tous les jugements sont des émotions.", "Ce serait un autre argument."),
    ]),
    qcm("e37", 5, ["euthyphron"], "Pourquoi la théorie adamsienne du commandement divin échappe-t-elle à la question ouverte de Moore ?", [
      o("Elle propose une identité théorique (comme l'eau et H₂O) et non une synonymie.", "La question « contraire aux commandements de Dieu : est-ce mal ? » peut rester ouverte sans que l'identité soit fausse.", true),
      o("Elle ne parle pas du bien.", "Elle distingue le bien et l'obligation."),
      o("Elle nie l'existence de Dieu.", "Au contraire."),
      o("Elle accepte la première corne.", "Elle propose une troisième voie."),
    ]),
    qcm("e38", 5, ["sens-moral"], "Quelle différence de fond oppose le hadith de la fiṭra au conditionnement selon Quito ?", [
      o("Dans le hadith, l'éducation dévie une disposition première ; chez Quito, elle crée le sens moral.", "L'inverse d'un conditionnement : la fiṭra est préalable à l'éducation.", true),
      o("Dans les deux, il n'y a aucun sens moral à la naissance.", "Chez Quito seulement."),
      o("Dans les deux, l'éducation est sans effet.", "Elle a un effet dans les deux."),
      o("Le hadith parle de la raison pratique de Kant.", "Aucun rapport."),
    ]),
    vf("e39", 5, ["religion"], "De ce que les religions ont été la matrice historique des valeurs, il suit que la morale en dépend pour sa validité.", false, "C'est une fallacie génétique : la genèse d'une norme n'établit ni sa validité ni sa dépendance."),
    qcm("e40", 5, ["axes"], "« Bon » signifie « conforme à la loi de la cité ». Que dire de cette thèse sur les trois axes ?", [
      o("Cognitiviste et antiréaliste : l'énoncé est vrai ou faux, mais la valeur dépend de la cité.", "Elle montre qu'on peut tenir que l'énoncé est vrai ou faux sans que la valeur existe indépendamment.", true),
      o("Non-cognitiviste et réaliste.", "Elle est cognitiviste."),
      o("Réaliste non naturaliste.", "Elle réduit le bien à un fait social."),
      o("Externaliste par définition.", "Rien ne la place sur cet axe."),
    ]),
  ],
};
