import type { Chapitre, Exercice } from "../types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[], plusieurs = false): Exercice => ({ id, niveau, notions, type: "qcm", question, options, ...(plusieurs ? { plusieurs: true } : {}) });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

export const evaluer: Chapitre = {
  id: "evaluer",
  titre: "Évaluer un argument",
  resume: "Validité, solidité et force ; acceptabilité, pertinence et suffisance en pratique ; évaluer une généralisation, une analogie, un témoignage, une explication, un raisonnement causal ; les raisonnements risqués (induction, projection faible, prédiction, abduction) ; l'intuition probabiliste (taux de base, règle de Bayes) ; arguments défaisables, présomption et grille d'évaluation.",
  notions: [
    { id: "mesures", nom: "Validité, solidité et force : trois mesures" },
    { id: "non-deductif", nom: "Raisonnement déductif et non déductif ; degrés de force" },
    { id: "acceptabilite", nom: "Acceptabilité : juger une prémisse" },
    { id: "pertinence", nom: "Pertinence : juger le lien" },
    { id: "suffisance", nom: "Suffisance : y en a-t-il assez ?" },
    { id: "generalisation", nom: "Évaluer une généralisation : taille et représentativité" },
    { id: "analogie", nom: "Évaluer une analogie : ressemblances pertinentes, différences décisives" },
    { id: "temoignage", nom: "Évaluer un témoignage et une autorité" },
    { id: "explication", nom: "Évaluer une explication : l'inférence à la meilleure explication" },
    { id: "causal", nom: "Évaluer un raisonnement causal : corrélation, cause commune, méthodes de Mill" },
    { id: "bayes", nom: "L'intuition probabiliste : taux de base, vraisemblance, règle de Bayes" },
    { id: "cumul", nom: "Peser et combiner les raisons : chaînes, convergence, raisonnement conductif" },
    { id: "defaisable", nom: "Arguments défaisables, présomption et exigence de preuve" },
    { id: "grille", nom: "Une grille d'évaluation en étapes" },
    { id: "valide-position", nom: "Les trois sens de « valide » ; la forme, condition nécessaire mais non suffisante de la preuve" },
    { id: "risque", nom: "Le raisonnement risqué : définition, tripartition, exclusion par la déduction, justification comparative" },
    { id: "induction-forme", nom: "L'induction : les deux défauts de sa forme, ses définitions chez Aristote, ce qu'on en exclut" },
    { id: "projection", nom: "La projection faible : prédiction, rétrodiction, extension ; prédiction fondée et conjecture" },
    { id: "induction-prediction", nom: "Induction et prédiction : deux raisonnements distincts ; le problème de Hume, Popper, Hacking" },
    { id: "pessimiste", nom: "L'induction pessimiste et la sous-détermination des hypothèses (Goodman)" },
    { id: "abduction", nom: "L'abduction : explication et identification, sa forme et ses défauts" },
    { id: "kuhn", nom: "Les vertus d'une théorie peuvent s'opposer : les critères de Kuhn et leur pondération" },
    { id: "statistique", nom: "Du syllogisme statistique à la crédence : fréquence en prémisse, degré de croyance en conclusion" },
    { id: "miseajour", nom: "La mise à jour d'une probabilité par l'information : pièce truquée, hypothèses rivales" },
  ],
  sections: [
    {
      id: "mesures",
      titre: "Trois mesures : validité, solidité, force",
      blocs: [
        {
          b: "p",
          t: "« Ce raisonnement est bon » ne veut rien dire tant qu'on ne dit pas **selon quelle mesure**. Ce chapitre est le deuxième des trois cours pratiques (après « Construire un argument », avant « Réfuter et répondre aux objections ») : il donne les instruments pour juger un argument, et les applique aux types d'appui les plus courants. Les définitions de la validité et de l'argument correct sont dans « Raisonner, argumenter, valider », celles de l'acceptabilité, de la pertinence et de la suffisance dans « La structure d'un argument » ; on les suppose connues.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Validité", t: "Question : si les prémisses étaient vraies, la conclusion le serait-elle **nécessairement** ? Réponse : oui ou non, sans degrés. Elle ne dépend que de la forme." },
            { titre: "Solidité (argument correct)", t: "Validité **et** prémisses vraies. Le chapitre « Raisonner, argumenter, valider » dit « argument correct » ; les manuels anglo-saxons disent *sound*. Un argument solide a une conclusion vraie." },
            { titre: "Force", t: "Question : si les prémisses étaient vraies, la conclusion serait-elle **probable, plausible, présumée** ? Réponse : par degrés. Elle sert à juger les arguments qui ne prétendent pas à la déduction." },
            { titre: "Argument concluant (cogent)", t: "Un argument **fort** dont les prémisses sont acceptables (ou vraies) et qui ne passe sous silence aucune information pertinente connue. C'est l'analogue de la solidité pour les arguments non déductifs." },
            { titre: "Validité d'une position", t: "En philosophie de la connaissance, « valide » se dit aussi d'une affirmation, d'une théorie ou d'un avis d'expert jugés **légitimes** (c'est l'emploi de Panis). Ce troisième sens ne se réduit ni à la validité de forme ni à la vérité : voir « Justifier une thèse : de la preuve à la démonstration dialectique »." },
          ],
        },
        {
          b: "p",
          t: "Deux questions indépendantes se posent donc toujours : **le lien** (valide ? fort ?) et **le point de départ** (les prémisses sont-elles vraies, acceptables ?). Un défaut sur l'une ne dit rien de l'autre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Valide et solide", t: "« Tout être humain est mortel ; Socrate est un être humain ; donc Socrate est mortel. » Forme valide, prémisses vraies." },
            { titre: "Valide, non solide", t: "« Tous les oiseaux volent ; le manchot est un oiseau ; donc le manchot vole. » Forme valide, première prémisse fausse." },
            { titre: "Fort et concluant", t: "« Le Soleil s'est levé chaque jour depuis qu'on tient registre ; donc il se lèvera demain. » Non valide (rien n'interdit l'exception), mais très fort." },
            { titre: "Faible", t: "« Mon voisin a gagné au loto ; donc j'ai de bonnes chances de gagner. » Prémisse vraie, lien presque nul." },
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "p"],
          conclusion: "q",
          legende: "Un modus ponens est **valide** : cela ne dépend pas de ce que désignent $p$ et $q$. Que ses prémisses soient vraies, c'est une autre question, qu'on ne tranche pas en regardant la forme.",
        },
        {
          b: "ex",
          titre: "deux couples qui séparent la validité de la vérité",
          t: [
            "« Tout triangle est quadrilatère ; donc quelque quadrilatère est triangle. » L'énoncé de départ est faux, la conclusion aussi, et pourtant l'inférence est **valide** : c'est la conversion d'une universelle affirmative en particulière, qui exige de supposer le sujet non vide (voir « Les inférences immédiates » de la syllogistique).",
            "« Quelques quadrilatères ont quatre côtés ; donc tous les quadrilatères ont quatre côtés. » Départ et conclusion sont vrais, mais passer de « quelques » à « tous » est un **défaut de forme**.",
            "Conséquence : puisque la déduction ne présuppose rien du contenu, ses règles s'écrivent avec de simples variables ; c'est ce qui la rend formelle, applicable à tout contenu, et candidate au rang de procédure de preuve fondamentale (exemples empruntés à Blanché).",
          ],
        },
        {
          b: "rem",
          titre: "nécessaire, non suffisante",
          t: "La validité formelle est **nécessaire** à l'acceptation rationnelle, mais **non suffisante** : un raisonnement valide ne rend pas une thèse acceptable si ses prémisses ne le sont pas, ni sans comparaison avec les thèses rivales. La logique de la démonstration n'épuise pas le concept de preuve ; elle en est la condition formelle.",
        },
        {
          b: "h",
          t: "Déductif et non déductif",
        },
        {
          b: "p",
          t: "Un raisonnement **déductif** ne fait qu'expliciter ce que les prémisses contiennent : sa conclusion n'a pas plus de contenu qu'elles. Un raisonnement **non déductif** (induction, analogie, abduction, témoignage, causalité) est **ampliatif** : sa conclusion dit plus que les prémisses, et c'est précisément pourquoi elle peut être fausse alors qu'elles sont vraies. On ne peut pas avoir à la fois l'audace (aller au-delà de ce qu'on sait) et la garantie.",
        },
        {
          b: "p",
          t: "De là une règle de justice : on évalue un argument **selon l'étalon qu'il vise**. Reprocher à une induction de n'être pas déductivement valide revient à lui reprocher de ne pas être autre chose ; mais accepter comme preuve ce qui n'est que probable est une erreur symétrique. Toulmin soutenait déjà que les critères de qualité dépendent du champ d'argumentation (voir « La structure d'un argument »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un échelonnement utile", t: "Très faible (le lien est quasi nul), faible (il joue un peu), modérée (plausible, mais des rivaux sérieux subsistent), forte (les rivaux sont peu plausibles), très forte (on voit mal ce qui pourrait la défaire). Ces mots n'ont de valeur que **justifiés** : on dit pourquoi on place l'argument là." },
            { titre: "La monotonie, ou son absence", t: "Un argument valide reste valide si l'on ajoute des prémisses (monotonie). Un argument non déductif peut **perdre** sa force : « l'oiseau vole », puis « c'est un manchot ». Ce comportement se traite dans la section sur la défaisabilité." },
          ],
        },
        {
          b: "rem",
          titre: "l'exigence de preuve totale",
          t: "Rudolf Carnap (1950) a formulé l'**exigence de preuve totale** : pour juger de la force d'une conclusion, il faut tenir compte de **tout** ce qu'on sait de pertinent, non seulement des prémisses que l'argument avance. Un argument inductif qui omet une information connue et contraire n'est pas concluant, même si ses prémisses sont vraies et son lien correct en apparence.",
        },
        {
          b: "retenir",
          t: [
            "Validité : oui ou non, par la forme. Solidité : validité plus prémisses vraies. Force : degrés, pour les arguments non déductifs.",
            "Deux questions indépendantes : le **lien** et le **point de départ**.",
            "On évalue selon l'étalon visé ; on tient compte de toute l'information pertinente.",
          ],
        },
      ],
    },
    {
      id: "criteres",
      titre: "Acceptabilité, pertinence, suffisance en pratique",
      blocs: [
        {
          b: "p",
          t: "Les trois critères de Johnson et Blair (voir « La structure d'un argument ») sont des **questions** qu'on pose à chaque argument. Voici comment les poser concrètement.",
        },
        {
          b: "h",
          t: "Acceptabilité : la prémisse est-elle recevable ?",
        },
        {
          b: "p",
          t: "Une prémisse est acceptable quand un lecteur raisonnable, au courant de ce qu'il faut savoir, pourrait l'admettre. On cherche donc **ce qui la soutient**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Évidence ou observation", t: "On peut la constater directement (« il pleut dehors ») ou elle suit de ce qu'on sait déjà." },
            { titre: "Source fiable", t: "Témoignage, document, mesure d'un instrument, expert (voir plus bas pour les critères)." },
            { titre: "Accord de l'interlocuteur", t: "Dans un échange, une prémisse que l'autre concède est acceptable **pour cet échange** (voir « Débattre : l'art de la controverse »)." },
            { titre: "Résultat d'un autre argument", t: "Elle est la conclusion d'un argument solide ou fort : on le suit en amont." },
            { titre: "Signaux d'alerte", t: "Elle contredit ce qu'on sait ; elle est obscure ou équivoque ; elle est circulaire (elle suppose la conclusion) ; elle est donnée comme évidente (« tout le monde sait ») sans rien de plus." },
          ],
        },
        {
          b: "p",
          t: "L'acceptabilité se juge **par rapport à un contexte** et à un **enjeu** : une prémisse qu'on admet pour choisir un restaurant ne suffirait pas pour fonder une décision de justice. Elle admet aussi des **degrés** : on peut tenir une prémisse pour vraisemblable sans la tenir pour sûre, et le noter.",
        },
        {
          b: "h",
          t: "Pertinence : le lien tient-il ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le test du changement", t: "Suppose la prémisse vraie, puis fausse : la conclusion devient-elle plus ou moins acceptable ? Si oui dans un sens, elle est pertinente (positivement ou négativement) ; si l'effet est nul, elle est hors sujet." },
            { titre: "Le test du « et alors ? »", t: "Lis « A, donc C » à voix haute. Si l'on répond « et alors ? », il manque un pont, ou la raison est étrangère." },
            { titre: "Le test du garant", t: "Dis le garant explicitement (voir « Construire un argument » pour le retrouver) et demande-toi s'il est plausible dans ce cas." },
            { titre: "Le test de l'alternative", t: "Cette raison serait-elle tout aussi vraie si la conclusion était fausse ? Si oui, elle ne soutient pas la conclusion." },
          ],
        },
        {
          b: "h",
          t: "Suffisance : assez, face à quoi ?",
        },
        {
          b: "p",
          t: "Des raisons acceptables et pertinentes peuvent être trop **peu nombreuses**, ou trop **légères**, face à l'enjeu et aux contre-raisons. La suffisance se juge sur trois plans : le **poids** des raisons (une raison forte peut suffire, dix faibles ne suffisent pas), la **couverture** (a-t-on examiné les cas et les objections évidentes ?) et l'**enjeu** (le niveau de preuve exigé croît avec le prix d'une erreur).",
        },
        {
          b: "ex",
          titre: "embaucher ?",
          t: [
            "« Elle a dix ans d'expérience ; embauchons-la. »",
            "**Acceptabilité** : oui, si le CV est vérifié. **Pertinence** : oui, l'expérience compte pour le poste. **Suffisance** : non. On ne sait rien de ses résultats, de ses références, de son entretien, ni de ce que fait le reste des candidats. La raison est bonne et l'argument insuffisant : il ne manque pas une raison fausse, il manque d'autres raisons.",
          ],
        },
        {
          b: "ex",
          titre: "une prémisse « évidente »",
          t: [
            "« Tout le monde sait que ce complément alimentaire est miraculeux ; il faut donc en prendre. »",
            "**Acceptabilité** : défaillante : « tout le monde sait » est une manière de ne pas donner de source. **Pertinence** : si c'était vrai, oui ; mais aucune indication ne dit qui sait, ni sur quoi. **Suffisance** : aucune donnée sur les effets, les risques, les alternatives. Le défaut majeur est en amont : avant de juger le lien, il faut établir la prémisse.",
          ],
        },
        {
          b: "piege",
          titre: "une grille n'est pas un calcul",
          t: "Ces trois critères ne se calculent pas : ce sont des jugements, qu'on **justifie**. Deux évaluateurs honnêtes peuvent diverger sur la suffisance ; ce qu'on leur demande, c'est de dire pourquoi, pas d'atteindre le même chiffre. L'évaluation est aussi un exercice de **charité** : on juge l'argument le plus fort que l'auteur pouvait donner, non la version la plus faible (voir « Réfuter et répondre aux objections »).",
        },
      ],
    },
    {
      id: "induire",
      titre: "Évaluer une généralisation et une analogie",
      blocs: [
        {
          b: "h",
          t: "La généralisation",
        },
        {
          b: "def",
          titre: "généralisation inductive",
          t: "Une **généralisation inductive** conclut d'un **échantillon** à une **population** : « les *n* cas observés ont telle propriété ; donc tous (ou la plupart, ou tel pourcentage de) les cas l'ont. » Sa force dépend de trois choses : la **taille** de l'échantillon, sa **représentativité**, et la **proportion** de la conclusion à ce qu'on a observé.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Quelle population vise la conclusion ?** Tous les cygnes, les électeurs d'une ville, les patients d'un hôpital ? Plus la population est vaste et hétérogène, plus la tâche est ardue.",
            "**Comment l'échantillon a-t-il été constitué ?** Au hasard, ou par commodité, ou par auto-sélection (qui répond à un sondage en ligne ?), ou par survie (ne voit-on que ce qui est resté ?).",
            "**Est-il assez grand pour la variabilité de la propriété ?** Si la propriété varie peu (le point de fusion d'un corps pur), un petit échantillon suffit ; si elle varie beaucoup (les opinions), il en faut davantage.",
            "**La conclusion est-elle proportionnée ?** « Tous » exige beaucoup plus que « la plupart », et « dans cet échantillon » moins que « dans la population ». Un argument gagne souvent en force à **réduire** sa conclusion.",
            "**Connaît-on des contre-exemples ?** Un seul suffit contre une généralisation universelle.",
          ],
        },
        {
          b: "rem",
          titre: "un ordre de grandeur",
          t: "Pour un sondage aléatoire simple, la **marge d'erreur** à 95 % sur un pourcentage est d'environ 1/√n (en proportion, avec *n* la taille de l'échantillon) : de l'ordre de dix points pour cent personnes, cinq pour quatre cents, trois pour mille. Quadrupler l'échantillon ne fait que **diviser par deux** la marge. Cet ordre de grandeur suppose un échantillon vraiment aléatoire : il ne dit **rien** d'un échantillon biaisé.",
        },
        {
          b: "histoire",
          titre: "1936 : deux millions de réponses ne valent pas un bon échantillon",
          t: "Avant l'élection présidentielle américaine de 1936, la revue *Literary Digest* interroge des millions de personnes (plus de deux millions de réponses) et prédit la victoire d'Alf Landon. Franklin Roosevelt est réélu avec environ soixante et un pour cent des voix. Le *Digest* avait puisé ses destinataires dans des annuaires téléphoniques et des fichiers de propriétaires d'automobiles, qui, en pleine crise économique, favorisaient les foyers aisés, et il n'avait reçu qu'une minorité de réponses. George Gallup, avec un échantillon bien plus petit, mais mieux construit, prévoit la victoire de Roosevelt. La leçon : **la taille ne corrige pas un biais**.",
        },
        {
          b: "ex",
          titre: "le biais du survivant",
          t: "Selon un récit classique, le statisticien Abraham Wald, pendant la Seconde Guerre mondiale, aurait fait remarquer qu'on ne voyait que les avions **revenus** : les impacts relevés sur leurs ailes montraient où l'on peut être touché **et survivre**. Les zones intactes sur ces avions étaient celles où une touche empêchait de rentrer. L'échantillon n'était pas aléatoire : la survie le triait. Quand on conclut d'une population qu'on observe, on se demande toujours **ce qu'on ne voit pas**.",
        },
        {
          b: "rem",
          titre: "le problème de l'induction",
          t: "Hume (*Traité de la nature humaine*, 1739-1740 ; *Enquête sur l'entendement humain*, 1748) a posé la question de savoir ce qui justifie, **en général**, de projeter le passé sur l'avenir ; Goodman (1955) l'a renouvelée par l'énigme du « vleu ». Ce problème philosophique reste débattu. L'évaluation d'une induction **particulière** n'attend pas sa solution : on peut dire qu'un échantillon est biaisé ou un autre représentatif sans avoir réglé la question de principe.",
        },
        {
          b: "h",
          t: "L'analogie",
        },
        {
          b: "p",
          t: "Une analogie conclut : « le cas *A* ressemble au cas *B* ; *A* a la propriété *P* ; donc *B* a probablement *P*. » Les questions critiques de Walton figurent dans « La structure d'un argument » et « Les schémas d'argumentation, un par un » ; on donne ici la **méthode**. (La réfutation d'un raisonnement par un raisonnement **de même forme** est traitée dans « Réfuter et répondre aux objections ».)",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**A-t-on bien *P* dans le cas source ?** L'analogie ne vaut pas plus que ce qu'elle affirme du cas qu'elle prend pour modèle.",
            "**Les ressemblances sont-elles pertinentes pour *P* ?** Une ressemblance est pertinente si elle touche à ce qui **produit** ou **explique** *P* ; deux villes qui portent le même nom se ressemblent, sans que cela dise quoi que ce soit de leur budget. Plus que le nombre des ressemblances, c'est leur **pertinence** qui compte.",
            "**Y a-t-il des différences décisives ?** Celles qui touchent à ce qui produit *P* : le métabolisme d'un rat et celui d'un humain diffèrent sur des points qui comptent pour certains médicaments.",
            "**Combien de cas, de quelle variété ?** Plusieurs cas sources divers appuyant la même conclusion font une meilleure analogie qu'un cas isolé.",
            "**Existe-t-il une contre-analogie ?** Un autre cas, aussi semblable, qui conduit à la conclusion contraire, annule en partie la force de la première.",
          ],
        },
        {
          b: "ex",
          titre: "le précédent et la différence décisive",
          t: "En droit, raisonner par précédent, c'est argumenter par analogie : « ce cas ressemble à celui qu'une cour a tranché hier ; il faut donc le trancher de même. » Le juriste dispose aussi de l'outil inverse, **distinguer** le cas : montrer que, sur un point qui compte pour la règle posée, les deux affaires diffèrent. Savoir **distinguer** est aussi important que savoir **assimiler**.",
        },
        {
          b: "ex",
          titre: "la montre et le monde",
          t: [
            "William Paley (*Natural Theology*, 1802) compare le monde à une montre trouvée sur une lande : l'ordre des parties, adaptées à une fonction, fait conclure à un artisan. L'argument a une longue histoire ; avant lui, Hume avait fait valoir, dans les *Dialogues sur la religion naturelle* (publiés après sa mort, en 1779), des objections sur la force de l'analogie elle-même.",
            "L'évaluation de l'**analogie** (non celle de la conclusion, qu'on laisse à chacun) porte sur les points suivants. **Ressemblances alléguées** : parties ordonnées vers une fonction, complexité. **Différences discutées** : une montre est fabriquée, et l'on a vu des montres fabriquées, alors qu'on n'a jamais vu fabriquer de monde ; on peut comparer le monde à d'autres choses (un organisme, un végétal) qui conduisent ailleurs. La force de l'analogie dépend du poids qu'on donne à ces points. L'argument a été reformulé depuis ; le reprendre dépasse le propos de ce chapitre.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Généralisation : population visée, **constitution** de l'échantillon, taille **relative à la variabilité**, conclusion proportionnée, contre-exemples ; marge d'erreur d'environ 1/√n pour un échantillon aléatoire.",
            "La taille ne corrige pas un biais ; on se demande toujours ce qu'on ne voit pas.",
            "Analogie : ressemblances **pertinentes**, différences **décisives**, nombre et variété des cas, contre-analogie.",
          ],
        },
      ],
    },
    {
      id: "risque",
      titre: "Les raisonnements risqués : induction, projection, abduction",
      blocs: [
        {
          b: "p",
          t: "Les appuis évalués dans ce chapitre (généralisation, analogie, explication, témoignage, cause) ont un trait commun : leur conclusion déborde leurs prémisses. Ian Hacking (*L'Ouverture au probable*) les appelle des raisonnements **risqués**, mot que Panis reprend. On précise ici la notion et ses trois formes, avant d'en examiner les difficultés.",
        },
        {
          b: "def",
          titre: "raisonnement risqué",
          t: "Un raisonnement est **risqué** quand sa conclusion n'est qu'en partie contenue dans ses prémisses, sans les contredire. Il n'est donc pas valide en déduction, mais il n'est **ni fallacieux ni un paralogisme** : l'induction, la projection faible et l'abduction ne sont pas des fautes de forme, ce sont d'autres sortes de raisonnements. (Le chapitre « Raisonner, argumenter, valider » de la logique propositionnelle range la prédiction avec l'induction, au sens large ; on les distingue ici, parce que la distinction éclaire le problème de l'induction.)",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'induction", t: "Du **particulier au général** : de « quelques *x* sont *y* » à « tous les *x* sont *y* » (ou « aucun *x* n'est *y* »). « Les cygnes que j'ai vus sont blancs ; donc tous les cygnes sont blancs. »" },
            { titre: "La projection faible", t: "D'un **particulier à un autre particulier** de même prédication, en changeant seulement le repère spatio-temporel : « le soleil est revenu après chaque nuit ; donc il reviendra après la prochaine »." },
            { titre: "L'abduction", t: "Vers une **explication** ou une **identification**, à partir d'un énoncé particulier : « ganglions enflammés et fièvre ; donc angine »." },
          ],
        },
        {
          b: "rem",
          titre: "risqué et ampliatif",
          t: "Les deux mots ne se recouvrent pas tout à fait. **Ampliatif** qualifie un raisonnement dont la conclusion dit plus que les prémisses ; **risqué**, un raisonnement dont la conclusion n'est qu'en partie contenue dans les prémisses, sans les contredire. La projection faible est risquée parce que la prédication est identique mais pas son indexation spatio-temporelle ; on peut hésiter à la dire ampliative au sens strict, puisqu'elle n'introduit aucune loi générale.",
        },
        {
          b: "p",
          t: "Pourquoi tenir à ces raisonnements, que la déduction écarte ? **Argument** de Panis :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La déduction exige la cohérence, la non-contradiction et l'implication analytique. Elle exclut donc les raisonnements risqués : prédictions, abductions, la plupart des inductions, raisonnements du présent vers un passé lointain.",
            "Or ces raisonnements sont indispensables et courants en médecine, en astronomie, en historiographie.",
            "**Donc** la logique déductive n'est pas d'application universelle : si l'on appelle « invalide » tout ce qui n'est pas déductif, on exclut des pratiques légitimes.",
          ],
        },
        {
          b: "rem",
          titre: "les justifier : comparer",
          t: "Pour Panis, la conclusion d'un raisonnement risqué ne se justifie pas en la déduisant : elle se justifie en **comparant** l'hypothèse retenue aux hypothèses concurrentes (critère de préférence). C'est la solution exposée dans « Justifier une thèse : de la preuve à la démonstration dialectique ». Elle s'applique aux trois formes, y compris à la prédiction.",
        },
        {
          b: "h",
          t: "L'induction : deux défauts de forme et une histoire",
        },
        {
          b: "p",
          t: "Vue comme une forme, l'induction a deux défauts déductifs. D'abord, la conclusion **excède** les prémisses : les cas non observés ne sont pas épuisés. Ensuite, **la forme autoriserait des conclusions contraires** : si l'on observait des cygnes blancs et des cygnes noirs, la même forme donnerait « tous les cygnes sont blancs » et « tous les cygnes sont noirs », qui se contredisent. Ce second défaut montre que la forme seule ne peut pas fonder l'induction : la force de chaque induction tient à sa matière (échantillon, variabilité de la propriété ; voir « Évaluer une généralisation et une analogie »).",
        },
        {
          b: "ex",
          titre: "un exemple à la manière de Hempel",
          t: "« Tous les sels de sodium qu'on a chauffés ont coloré la flamme en jaune ; donc tous les sels de sodium le font. » C'est une induction, dont la conclusion est une loi : on passe de cas observés à tous les cas.",
        },
        {
          b: "rem",
          titre: "ce qu'on met à part",
          t: "On écarte de l'induction au sens strict deux choses qui en portent le nom. L'**énumération complète** : si l'on a examiné **tous** les cas, la conclusion est déductive. L'**induction mathématique**, c'est-à-dire la récurrence, que Poincaré a analysée : c'est une déduction, non un raisonnement risqué.",
        },
        {
          b: "histoire",
          titre: "trois définitions chez Aristote",
          t: "Aristote parle d'induction (*epagôgè*) en trois sens. Dans les *Premiers Analytiques* (II, 23), c'est un syllogisme par **énumération** des cas. Dans les *Seconds Analytiques* (II, 19), c'est la **perception** de ressemblances, qui mène à une intuition des principes. Dans les *Topiques* (I, 12 ; VIII, 1), c'est le **passage du particulier à l'universel**. C'est ce dernier sens, le plus proche de l'usage moderne, qu'on retient ici.",
        },
        {
          b: "h",
          t: "La projection faible et la prédiction",
        },
        {
          b: "def",
          titre: "projection faible",
          t: "La **projection faible** conclut à une ou plusieurs propositions **particulières** à partir de propositions particulières de **même sujet et de même prédicat**, en ne changeant que le repère spatio-temporel (le mot « projection » vient de Goodman). Elle inclut la **prédiction**, mais aussi la **rétrodiction** et l'**extension à un autre lieu**. Elle est risquée : la prédication est identique, mais pas son indexation dans l'espace et le temps (Hempel en a donné, en 1943, une définition syntaxique de la confirmation).",
        },
        {
          b: "liste",
          items: [
            "**Prédiction** : « chaque nuit a pris fin avec le retour du jour ; donc la prochaine nuit prendra fin aussi ». Risqué : un nuage de cendres volcaniques pourrait prolonger l'obscurité.",
            "**Rétrodiction** : « depuis ma naissance, le jour est revenu après chaque nuit ; donc il en fut de même avant ». Hobbes note (*Léviathan*, I, 3) qu'on conjecture le passé comme le futur, avec une incertitude presque égale.",
            "**Extension spatiale** : « le soleil brûle la peau en altitude dans les Alpes ; donc dans les Andes ».",
          ],
        },
        {
          b: "rem",
          titre: "prédiction fondée et conjecture",
          t: "Il faut distinguer la **prédiction par extrapolation**, qui s'appuie sur une régularité passée, de la **pure conjecture** (« demain, le loto donnera 3, 14 et 27 », sans prémisse aucune). La première est vraisemblable sans être garantie ; la seconde n'a aucun fondement. Hume demande pourquoi l'on tirerait de mille cas ce qu'on ne tire pas d'un seul. Quant aux futurs contingents, Aristote les traite dans le *De l'interprétation* (9) : voir « Le temps en logique » dans les logiques temporelles.",
        },
        {
          b: "h",
          t: "Induction et prédiction : deux raisonnements distincts",
        },
        {
          b: "thm",
          nom: "induction et prédiction",
          t: [
            "Toute induction implique plusieurs prédictions, mais une prédiction n'implique aucune induction.",
            "« Tous les corbeaux sont noirs » implique « ces corbeaux-ci seront noirs demain » ; mais « ces cygnes-ci seront blancs demain » peut être vrai alors que « tous les cygnes sont blancs » est faux.",
          ],
          preuve: "Le premier sens est une déduction : d'une universelle on tire ses instances, y compris celles qui portent sur l'avenir. Le second est un contre-exemple : les cygnes d'ici peuvent rester blancs tandis qu'il existe, ailleurs, des cygnes noirs. Les deux raisonnements sont donc distincts. La prédiction n'a pas besoin de présupposer une loi universelle (« le soleil brillera éternellement ») pour être raisonnable.",
        },
        {
          b: "piege",
          titre: "un piège de vocabulaire",
          t: "On confond souvent induction et prédiction. Hume n'emploie pas le mot « induction » : il pose surtout le problème de la **prédiction**, c'est-à-dire de l'extension à d'autres objets et au futur. Russell (*Problèmes de philosophie*, chap. VI) illustre l'induction par « le soleil se lèvera demain », qui est une prédiction ; et Goodman, dans la « nouvelle énigme de l'induction », parle surtout de prédiction. Le « problème de l'induction » est d'abord un problème de **projection vers l'inobservé**.",
        },
        {
          b: "rem",
          titre: "Hume, Popper, Hacking",
          t: "Dans l'*Enquête sur l'entendement humain* (1748, chap. IV), Hume demande pourquoi une expérience limitée à des objets précis et à une période précise s'étendrait à d'autres objets et au futur. Popper (*La connaissance objective*) transforme la question en problème de la validité des **théories universelles**, non des cas singuliers. Hacking distingue deux inductions par simple énumération : de cas à cas, et de cas à généralisation. Panis en tire que l'induction est une forme extrême de prédiction : résoudre l'induction supprimerait le problème de la prédiction.",
        },
        {
          b: "h",
          t: "Deux objections à l'induction",
        },
        {
          b: "rem",
          titre: "l'induction pessimiste",
          t: "« Les théories d'autrefois, jugées parfaitement fondées, se sont révélées fausses ; donc les nôtres le sont peut-être. » Ce raisonnement est une analogie entre le passé et le présent : il présuppose que les **conditions de justification et d'acceptation** n'ont pas changé. Or l'échec de la mécanique de Newton a pu les modifier. Il confond aussi le doute psychologique, qui explique la prudence, avec le doute rationnel, qui exigerait une raison de douter. Il en va de même pour les croyances individuelles : avoir été induit en erreur explique qu'on se méfie, non qu'on doive douter de tout. Une analogie entre passé et présent exige des **similitudes pertinentes**.",
        },
        {
          b: "rem",
          titre: "une observation ne soutient pas une seule hypothèse",
          t: "L'énigme de Goodman (le prédicat « vleu », ou « grue » en anglais) montre qu'une même observation (des émeraudes vertes, jusqu'à aujourd'hui) soutient autant des hypothèses **incompatibles** (« toutes les émeraudes sont vertes » et « toutes les émeraudes sont vleues », qui diffèrent après un certain instant) : c'est la **sous-détermination** des hypothèses par les données. Il faut donc des critères supplémentaires pour choisir, et c'est là que la comparaison de positions intervient.",
        },
        {
          b: "h",
          t: "L'abduction : explication et identification",
        },
        {
          b: "def",
          titre: "abduction",
          t: [
            "L'**abduction** conclut, à partir d'un énoncé particulier, à une proposition **explicative** (on parle alors d'inférence à l'explication) ou à une **identification** (on parle aussi de jugement réfléchissant) : « inflammation des ganglions et fièvre, donc angine » ; « fleur de telle forme et de telle couleur, donc orchidée ».",
            "Sa forme est celle de l'affirmation du conséquent : si H, alors E ; E ; donc H. Elle est risquée pour deux raisons : d'autres causes ou d'autres espèces produisent les mêmes signes, et la forme autoriserait des conclusions contraires (mêmes signes, hypertrophie de la thyroïde, grippe ou angine).",
          ],
        },
        {
          b: "p",
          t: "Aristote en donne une première trace dans les *Premiers Analytiques* (II, 25) ; Peirce la nomme « hypothèse » (*Collected Papers*, 2.636 et 2.640) ; Peter Lipton en fait l'inférence à la meilleure explication (1991), à laquelle on revient plus bas ; Lorenzo Magnani (2001) et Douglas Walton (*Abductive Reasoning*, 2004) l'ont étudiée en détail.",
        },
      ],
    },
    {
      id: "sources",
      titre: "Évaluer un témoignage, une autorité, une explication",
      blocs: [
        {
          b: "h",
          t: "Le témoignage",
        },
        {
          b: "p",
          t: "Presque tout ce que nous savons, nous le tenons d'autrui : le témoignage est la source de savoir la plus répandue, et celle dont il faut le plus savoir se méfier **à bon escient**. On ne le rejette pas en bloc (on ne vérifie pas soi-même la distance de la Terre à la Lune), on le **soumet à des questions**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'accès", t: "Était-il en position de savoir : présent, attentif, bien placé, assez longtemps ? Est-il de première main, ou rapporte-t-il ce qu'on lui a dit ?" },
            { titre: "La compétence", t: "Sait-il observer et rapporter (vue, mémoire, connaissance du sujet) ? Un connaisseur reconnaît mieux qu'un profane ce qu'il voit dans son domaine." },
            { titre: "La sincérité et les intérêts", t: "A-t-il intérêt à dire cela ? Un intérêt ne rend pas faux, mais exige de recouper." },
            { titre: "La cohérence", t: "Son récit est-il cohérent en lui-même, et avec ce que disent d'autres sources **indépendantes** ?" },
            { titre: "La précision", t: "Qu'a-t-il exactement affirmé ? Distingue-t-il ce qu'il a vu de ce qu'il en a conclu ?" },
            { titre: "La vraisemblance du contenu", t: "Plus ce qui est dit est extraordinaire, plus le témoignage doit être solide : Laplace, dans son *Essai philosophique sur les probabilités* (1814), le dit en une formule célèbre : plus un fait est extraordinaire, plus il a besoin d'être appuyé de fortes preuves." },
          ],
        },
        {
          b: "p",
          t: "L'**autorité** est un témoignage d'une espèce particulière : celui d'une personne dont la **compétence** dans un domaine donne à ses énoncés un poids supplémentaire. Trois conditions : le domaine est **pertinent** (un physicien n'est pas, en tant que tel, une autorité en nutrition) ; l'expertise **existe** dans ce domaine (là où il n'y a pas de critère de réussite, on parle d'avis plus que de savoir) ; on regarde le **consensus** des experts plutôt qu'un expert isolé. L'abus de ce schéma est traité dans « Les sophismes : les reconnaître, y répondre » ; la liste complète de ses questions critiques, dans « Les schémas d'argumentation, un par un ».",
        },
        {
          b: "rem",
          titre: "l'expert peut se tromper, le consensus aussi",
          t: "Quand Alfred Wegener propose la dérive des continents (1912), l'immense majorité des géologues la rejette ; elle est acceptée dans les années 1960, avec la tectonique des plaques. Le consensus est une bonne **présomption**, non une preuve : on le suit faute de mieux, et l'on reste prêt à le réviser devant des raisons sérieuses. C'est la logique des arguments défaisables (voir plus bas).",
        },
        {
          b: "ex",
          titre: "la critique des chaînes de transmission en islam",
          t: [
            "La science du ḥadīth, élaborée à partir des premiers siècles, évalue un récit transmis oralement en examinant la chaîne de ses rapporteurs (*isnād*, *sanad*). Dans la définition classique qu'en donne Ibn al-Ṣalāḥ (XIIIᵉ siècle, *Muqaddima*), un ḥadīth ṣaḥīḥ est transmis par une chaîne **ininterrompue** (*ittiṣāl al-sanad*), de rapporteurs **intègres** (*ʿadāla*) et **exacts** (*ḍabṭ*), sans **anomalie** (*shudhūdh*) ni **défaut caché** (*ʿilla*).",
            "On y reconnaît les questions du témoignage : l'**accès** (la chaîne est-elle continue : chacun a-t-il pu rencontrer son prédécesseur ?), la **sincérité** (ʿadāla), la **compétence** et la précision (ḍabṭ), la **cohérence** avec d'autres sources (l'absence d'anomalie). La notion de transmission par **tawātur**, c'est-à-dire par un si grand nombre de voies indépendantes qu'un accord sur une fausseté est inconcevable, correspond, parmi les prémisses certaines de la logique arabe, à ce que le chapitre « Les cinq arts » appelle les *mutawātirāt*. On reconnaît aussi le critère de l'**indépendance** des sources : des témoins qui se copient ne s'additionnent pas.",
            "Le même cadre sert à n'importe quel témoignage historique, judiciaire ou scientifique : c'est son intérêt méthodologique, indépendamment des conclusions qu'on en tire.",
          ],
        },
        {
          b: "h",
          t: "L'explication : l'inférence à la meilleure explication",
        },
        {
          b: "def",
          titre: "inférence à la meilleure explication",
          t: "Gilbert Harman (1965) a nommé **inférence à la meilleure explication** le raisonnement qui conclut, d'un ensemble de faits, à l'hypothèse qui les explique **le mieux** parmi les hypothèses en lice. C'est l'abduction de Peirce (voir « Raisonner, argumenter, valider »), vue comme une comparaison. Le détective, le médecin qui diagnostique, l'historien, le physicien raisonnent ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Établir les faits à expliquer**, y compris ceux qui dérangent.",
            "**Lister les hypothèses rivales**, en nombre suffisant, sans oublier le hasard, l'erreur de mesure, la fraude, la cause commune.",
            "**Comparer** par les vertus ci-dessous.",
            "**Contrôler la plausibilité initiale** : une hypothèse qui explique parfaitement, mais qui était très improbable au départ, n'est pas pour autant à retenir.",
            "**Chercher des prédictions risquées** : ce que les hypothèses rivales prédisent de différent, et qu'on pourrait vérifier.",
            "**Garder en tête** que la meilleure du lot peut être mauvaise.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Pouvoir explicatif", t: "L'hypothèse explique **tous** les faits, y compris les plus surprenants, et rend compte de leurs liens." },
            { titre: "Portée", t: "Elle explique aussi des faits qui n'ont pas servi à la formuler. William Whewell (1840) parlait de *consilience*, la convergence d'inductions de domaines différents sur une même hypothèse." },
            { titre: "Simplicité", t: "Elle ne multiplie pas les entités ni les hypothèses auxiliaires sans nécessité (le « rasoir d'Ockham », du nom de Guillaume d'Ockham, XIVᵉ siècle)." },
            { titre: "Cohérence", t: "Elle s'accorde avec ce qu'on sait déjà par ailleurs." },
            { titre: "Testabilité", t: "Elle prédit des choses qu'on peut vérifier, au risque de se tromper." },
            { titre: "Absence de caractère ad hoc", t: "Elle n'a pas besoin d'être aménagée, cas par cas, pour sauver ce qu'elle disait." },
          ],
        },
        {
          b: "rem",
          titre: "les vertus s'opposent, et rien ne les pondère",
          t: "Thomas Kuhn (*La tension essentielle*, chap. XIII) retient cinq critères de choix d'une théorie : la précision, la cohérence, la portée, la simplicité, la fécondité. Il note que chacun est ambigu à appliquer et que les critères peuvent **entrer en conflit** : une théorie plus précise peut être moins simple. Il n'existe pas de règle neutre de pondération : deux savants également rationnels peuvent, devant les mêmes données, choisir des théories différentes. La liste des vertus aide donc à **dire pourquoi** on préfère, non à calculer qui l'emporte.",
        },
        {
          b: "def",
          titre: "hypothèse ad hoc",
          t: "Une hypothèse est **ad hoc** quand on l'ajoute **seulement** pour sauver une théorie d'une objection, sans qu'elle ait d'autre soutien ni de conséquences testables par ailleurs. « L'absence de preuve de ce complot est la preuve de l'habileté des conspirateurs » est ad hoc : elle transforme toute observation, y compris l'absence d'observation, en confirmation, et protège la thèse de toute vérification.",
        },
        {
          b: "ex",
          titre: "Neptune réussit, Vulcain échoue",
          t: [
            "Au milieu du XIXᵉ siècle, l'orbite d'Uranus s'écarte de ce que prédit la mécanique de Newton. Urbain Le Verrier (France) et John Couch Adams (Angleterre) calculent séparément la position d'une planète inconnue qui expliquerait l'écart ; l'astronome Johann Galle l'observe là où Le Verrier l'avait annoncée, en 1846 : c'est Neptune.",
            "Le même Le Verrier propose en 1859, pour expliquer l'avance anormale du périhélie de Mercure, une autre planète, Vulcain, plus proche du Soleil : on ne l'observe jamais. L'anomalie de Mercure sera expliquée en 1915 par la relativité générale d'Einstein, sans planète.",
            "Même type d'hypothèse, deux sorts différents. Ce qui compte pour l'évaluer : la **prédiction indépendante** (Neptune prédit où regarder, et on l'y voit), et l'existence d'une **rivale** meilleure (la relativité explique Mercure et d'autres faits que la planète ne concernait pas).",
          ],
        },
        {
          b: "ex",
          titre: "le gâteau disparu",
          t: [
            "Le gâteau a disparu de la cuisine. Hypothèses : (a) l'enfant l'a mangé ; (b) le chien l'a pris ; (c) l'invité de la veille l'a emporté ; (d) on ne l'avait jamais fait. Faits : des miettes sur le tapis du salon à hauteur d'enfant, l'assiette posée sur la table (hors de portée du chien), une trace de glaçage sur le menton de l'enfant.",
            "(b) explique mal l'assiette sur la table ; (c) ne rend pas compte des miettes ; (d) ne rend pas compte de l'assiette ; (a) explique tout. Les faits sont de **natures différentes** et se recoupent : c'est ce qui fait la force de (a), plus que n'importe quel fait isolé.",
          ],
        },
        {
          b: "piege",
          titre: "le meilleur du lot",
          t: "Peter Lipton (*Inference to the Best Explanation*, 1991) a distingué l'explication la plus **plausible** (celle qui a le plus de chances d'être vraie) de la plus **belle** (celle qui explique le plus profondément) ; savoir si la seconde guide vers la première est un débat ouvert. L'avertissement pratique est plus simple : l'hypothèse qu'on a retenue n'est jamais « la meilleure » dans l'absolu, seulement la meilleure **parmi celles qu'on a pensé à comparer**.",
        },
      ],
    },
    {
      id: "causes",
      titre: "Évaluer un raisonnement causal",
      blocs: [
        {
          b: "p",
          t: "On passe souvent de « A et B vont ensemble » à « A cause B ». Le lien est tentant et rarement automatique. Le chapitre « Les sophismes : les reconnaître, y répondre » traite l'erreur *post hoc ergo propter hoc* ; on donne ici la **méthode positive**.",
        },
        {
          b: "h",
          t: "Pourquoi deux choses vont ensemble",
        },
        {
          b: "cartes",
          items: [
            { titre: "A cause B", t: "L'hypothèse qu'on cherche à établir." },
            { titre: "B cause A (causalité inverse)", t: "Les personnes qui dorment mal boivent davantage de café : le café en est-il la cause, ou la conséquence de la fatigue ?" },
            { titre: "Une cause commune C", t: "Les ventes de glaces et le nombre de noyades montent ensemble en été : la chaleur cause les deux. Les glaces ne noient personne." },
            { titre: "Le hasard", t: "Sur de nombreuses comparaisons, certaines coïncident par chance. Une corrélation sur peu de cas, ou une parmi mille testées, a de fortes chances d'être fortuite." },
            { titre: "Un biais de sélection", t: "La population qu'on observe est triée selon A et B : les patients d'un hôpital ne sont pas le public." },
            { titre: "Une boucle", t: "A et B se renforcent mutuellement : le stress nuit au sommeil, qui augmente le stress." },
          ],
        },
        {
          b: "h",
          t: "Les méthodes de Mill",
        },
        {
          b: "p",
          t: "John Stuart Mill, dans son *Système de logique* (1843), a codifié cinq méthodes pour **chercher** les causes. Elles reposent toutes sur la comparaison de cas ; elles servent plus à **éliminer** qu'à démontrer.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Concordance", t: "Si les cas où le phénomène se produit n'ont **qu'une** circonstance en commun, celle-ci est la cause (ou une partie de la cause). Six convives tombent malades après un banquet, et tous, dont les menus diffèrent, ont mangé la mayonnaise." },
            { titre: "Différence", t: "Deux cas semblables en tout, sauf une circonstance, et le phénomène n'a lieu que dans l'un : cette circonstance est cause (ou partie). C'est le principe de l'**expérience contrôlée** : un groupe reçoit le traitement, l'autre non, et rien d'autre ne distingue les groupes." },
            { titre: "Méthode conjointe", t: "On combine les deux : les cas où le phénomène se produit ont une seule circonstance en commun, et les cas où il ne se produit pas sont semblables mais sans elle." },
            { titre: "Variations concomitantes", t: "Si le phénomène varie quand une circonstance varie (en intensité, en nombre), un lien causal est probable. La logique arabe connaît le procédé voisin du *dawarān* (voir « Induction, analogie, absurde »)." },
            { titre: "Résidus", t: "On soustrait au phénomène la part qu'on sait expliquer par des causes connues ; ce qui reste est l'effet de la cause restante. Le procédé de l'élimination (*sabr wa taqsīm*) de la logique arabe lui est comparable." },
          ],
        },
        {
          b: "piege",
          titre: "les limites de Mill",
          t: "Les méthodes supposent qu'on connaît la **liste** des facteurs candidats : si la vraie cause n'y figure pas, on la manque. Elles supposent aussi que les causes agissent **séparément** et sans se compenser, ce qui est rare en biologie ou en sciences sociales. La concordance se laisse prendre au piège des coïncidences ; la différence exige que les cas ne diffèrent **vraiment** que par un facteur, condition que seule la **randomisation** (tirage au sort des groupes) approche, en répartissant au hasard tous les facteurs, connus ou non.",
        },
        {
          b: "h",
          t: "Les critères de Bradford Hill",
        },
        {
          b: "p",
          t: "Austin Bradford Hill, en 1965, a proposé à propos de la santé publique neuf « points de vue » à examiner avant de conclure qu'une association est causale. Hill lui-même ne les tenait pas pour une procédure mécanique : ce sont des **indices**, non des conditions toutes requises.",
        },
        {
          b: "liste",
          items: [
            "**Force** de l'association : un lien très marqué est moins vraisemblablement dû à un facteur de confusion mineur.",
            "**Constance** : on retrouve le lien dans des études différentes, par des chercheurs différents.",
            "**Spécificité** : l'exposition est liée à un effet précis (indice faible, car beaucoup de causes ont plusieurs effets).",
            "**Temporalité** : la cause **précède** l'effet. C'est, selon l'analyse courante, le seul critère qu'on tienne pour une condition nécessaire.",
            "**Gradient** (relation dose-effet) : plus l'exposition est forte, plus l'effet l'est.",
            "**Plausibilité** : un mécanisme est concevable, compte tenu des connaissances du moment.",
            "**Cohérence** avec le reste du savoir.",
            "**Expérimentation** : retirer l'exposition fait baisser l'effet.",
            "**Analogie** avec des causes connues.",
          ],
        },
        {
          b: "ex",
          titre: "le petit-déjeuner et les notes",
          t: [
            "« Les enfants qui prennent un petit-déjeuner ont de meilleures notes ; donc le petit-déjeuner améliore les notes. »",
            "**Hypothèses rivales** : une cause commune (un foyer stable, plus de temps le matin, des revenus plus élevés, qui favorisent à la fois le petit-déjeuner et la réussite) ; le hasard (échantillon petit) ; la causalité inverse (peu plausible ici) ; un biais de sélection (qui a répondu à l'enquête ?). **Pour trancher** : comparer des enfants semblables par ailleurs (méthode de la différence), de préférence en distribuant au hasard un petit-déjeuner à certains seulement (randomisation) ; chercher un gradient (régularité du petit-déjeuner) ; vérifier la constance dans d'autres écoles.",
            "Tant qu'on n'a rien de tel, la conclusion reste une **hypothèse**, éventuellement plausible, non un résultat.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Une corrélation a au moins six explications : A cause B, B cause A, cause commune, hasard, sélection, boucle.",
            "Mill : concordance, différence, méthode conjointe, variations concomitantes, résidus ; elles **éliminent** des candidats plus qu'elles ne démontrent.",
            "Hill : neuf indices, dont la temporalité est le seul indispensable ; la randomisation est l'outil le plus fort contre la confusion.",
          ],
        },
      ],
    },
    {
      id: "probabilites",
      titre: "L'intuition probabiliste : taux de base, vraisemblance, Bayes",
      blocs: [
        {
          b: "p",
          t: "Évaluer un argument non déductif, c'est souvent juger d'une probabilité. L'intuition y est mauvaise dans des situations typiques ; quelques outils élémentaires suffisent à la redresser. On les présente **sans calcul compliqué** : un peu d'arithmétique, et des fréquences plutôt que des fractions.",
        },
        {
          b: "def",
          titre: "taux de base, vraisemblance, rapport de vraisemblance",
          t: [
            "Le **taux de base** (ou probabilité initiale, *prior*) d'une hypothèse est sa probabilité **avant** qu'on tienne compte de l'indice : la proportion de malades dans la population, de taxis bleus dans la ville.",
            "La **vraisemblance** d'un indice, sachant une hypothèse, est la probabilité d'observer cet indice **si** l'hypothèse est vraie : la probabilité qu'un test soit positif chez un malade.",
            "Le **rapport de vraisemblance** compare deux vraisemblances : à quel point l'indice est plus probable si l'hypothèse est vraie que si elle est fausse. S'il vaut 1, l'indice **ne soutient ni l'une ni l'autre** ; plus il est grand, plus l'indice est probant.",
          ],
        },
        {
          b: "thm",
          nom: "la règle de Bayes en langage simple",
          t: [
            "Les **chances** (le rapport entre ce qui parle pour et ce qui parle contre) d'une hypothèse, après l'indice, sont égales à ses chances initiales **multipliées par** le rapport de vraisemblance.",
            "En probabilités : *P(H | E) = P(E | H) × P(H) / P(E)*, où *H* est l'hypothèse, *E* l'indice, *P(H | E)* la probabilité de *H* sachant *E*.",
          ],
          preuve: "C'est la définition de la probabilité conditionnelle, écrite deux fois : *P(H et E) = P(H | E) × P(E) = P(E | H) × P(H)*. On divise par *P(E)*. En passant aux chances, le facteur *P(E)* disparaît et reste le rapport des vraisemblances.",
        },
        {
          b: "histoire",
          titre: "Bayes et Laplace",
          t: "Le pasteur et mathématicien Thomas Bayes (mort en 1761) n'a pas publié son résultat : son ami Richard Price le fait paraître en 1763 (« An Essay towards solving a Problem in the Doctrine of Chances »). Pierre-Simon de Laplace le redécouvre et le généralise dans les années 1770-1780, puis l'applique à des questions de témoignage et de justice dans son *Essai philosophique sur les probabilités* (1814).",
        },
        {
          b: "h",
          t: "Raisonner en fréquences",
        },
        {
          b: "p",
          t: "Gerd Gigerenzer et Ulrich Hoffrage (1995) ont montré qu'on se trompe beaucoup moins quand on pense en **fréquences naturelles** (« sur dix mille personnes… ») qu'en pourcentages. C'est la méthode qu'on emploie ici.",
        },
        {
          b: "ex",
          titre: "le test médical",
          t: [
            "Une maladie touche **1 %** de la population (taux de base). Un test est positif chez **80 %** des malades (sensibilité), et chez **10 %** des personnes saines (faux positifs). Quelqu'un est testé positif : quelle est la probabilité qu'il soit malade ?",
            "Sur **10 000** personnes : 100 sont malades ; 80 d'entre elles sont positives. 9 900 sont saines ; 990 d'entre elles sont positives à tort. Il y a donc **1 070** positifs, dont 80 malades : 80 / 1 070 ≈ **7,5 %**.",
            "L'intuition dit « environ 80 % », en confondant « le test est positif chez 80 % des malades » avec « 80 % des positifs sont malades ». Ce sont deux probabilités conditionnelles **inverses** l'une de l'autre. Ici, le taux de base est faible : les faux positifs, même rares chez les sains, sont plus nombreux que les vrais positifs, car les sains sont quatre-vingt-dix-neuf fois plus nombreux. David Eddy (1982), puis d'autres études auprès de médecins, ont montré que beaucoup de praticiens surestiment fortement ce genre de probabilité.",
          ],
        },
        {
          b: "ex",
          titre: "le taxi (Tversky et Kahneman)",
          t: [
            "Dans une ville, 85 % des taxis sont verts et 15 % sont bleus. Un témoin, dont on sait qu'il identifie correctement la couleur dans 80 % des cas, déclare avoir vu un taxi **bleu** dans un accident. Quelle est la probabilité que le taxi ait été bleu ?",
            "Sur 100 taxis impliqués : 15 sont bleus, et le témoin en identifie 12 comme bleus ; 85 sont verts, et le témoin en identifie 17 comme bleus à tort. Sur 29 « bleus » annoncés, 12 sont réellement bleus : **12 / 29 ≈ 41 %**. Le témoin a l'air fiable à 80 % ; sa déclaration laisse pourtant plus de chances que le taxi soit vert, parce que les taxis verts sont bien plus nombreux.",
          ],
        },
        {
          b: "ex",
          titre: "la correspondance d'ADN",
          t: [
            "Une trace d'ADN correspond à celle d'un suspect ; la probabilité qu'un innocent ait, par hasard, ce profil est d'une sur un million. Le jury en conclut que l'accusé est innocent avec une chance sur un million. **C'est une confusion** entre la probabilité d'une correspondance **si l'on est innocent** et la probabilité d'être innocent **si l'on correspond**.",
            "Supposons qu'on a trouvé le suspect parmi dix millions d'habitants, sans autre indice. On attend, en plus du vrai coupable, environ **dix** correspondances fortuites : sur onze personnes qui correspondent, une seule est coupable. Sans autre élément, la probabilité d'innocence de celui qu'on a trouvé n'est pas une sur un million : elle avoisine dix sur onze. Le chapitre « Les sophismes : les reconnaître, y répondre » traite cette confusion sous le nom de sophisme du procureur, avec l'affaire Sally Clark.",
          ],
        },
        {
          b: "h",
          t: "De la fréquence à la crédence, puis à la mise à jour",
        },
        {
          b: "ex",
          titre: "un syllogisme statistique",
          t: [
            "« Si un dé n'est pas pipé, il a une chance sur six de tomber sur 5. Un dé non pipé est lancé, et son résultat est caché. Donc il est probable, à raison d'une chance sur six, qu'il soit tombé sur 5. »",
            "La prémisse est **fréquentiste** : elle est vraie ou fausse. La conclusion est **épistémique** : elle exprime un degré de croyance, non une fréquence du lancer particulier. Le passage suppose qu'on s'est accordé sur la classe de référence (les lancers d'un dé non pipé) ; voir « Les schémas d'argumentation, un par un », schéma des probabilités.",
          ],
        },
        {
          b: "ex",
          titre: "la pièce truquée : l'information déplace la préférence, selon le point de départ",
          t: [
            "Une urne contient 1 000 pièces, dont une seule est truquée (deux faces « pile »). On en tire une au hasard et on la lance. Deux piles de suite : la probabilité qu'elle soit truquée passe d'environ 0,1 % à **0,4 %** (le rapport de vraisemblance est 4, face à un taux de base de un sur mille). On n'a presque rien appris.",
            "Dix piles de suite : le rapport de vraisemblance est 1 024 (une pièce équilibrée donne dix piles une fois sur 1 024). Sur un million d'essais de ce genre, 1 000 se font avec la pièce truquée, qui donne dix piles chaque fois ; 999 000 avec une pièce équilibrée, qui en donne environ 976. La probabilité d'avoir la pièce truquée est alors 1 000 / 1 976, soit environ **51 %**. La même sorte d'information (« pile ») déplace donc peu ou beaucoup la préférence, selon qu'on en accumule peu ou beaucoup, et selon le taux de base. C'est la mise à jour bayésienne, que Hacking illustre par des lancers de pièces (*L'Ouverture au probable*) ; voir aussi Lipton, *Inference to the Best Explanation* (1991), chap. 7.",
          ],
        },
        {
          b: "ex",
          titre: "trois hypothèses, un indice (à la manière de Hacking)",
          t: [
            "Pour expliquer la disparition des dinosaures, trois hypothèses : (A) l'impact d'une météorite, (B) un bouleversement climatique graduel, (C) un volcanisme intense. Au départ, une chance sur trois chacune. Un indice apparaît : une couche mondiale riche en iridium, métal rare dans la croûte et abondant dans les météorites. Supposons que l'indice soit probable à 0,9 si A est vraie, 0,1 si B l'est, 0,4 si C l'est (certains volcans émettent de l'iridium). Les probabilités, après l'indice, deviennent proportionnelles à 0,9, 0,1 et 0,4 : A à 9/14, soit **64 %**, B à 1/14 (7 %), C à 4/14 (29 %).",
            "Une information ultérieure (le même iridium dans des roches profondes d'origine terrestre) rendrait l'origine extraterrestre moins nécessaire et relèverait C. **Leçon** : la préférence repose sur les informations disponibles. D'où une exigence de méthode : collecter l'information, y compris celle qui étaye les rivales (exploration, expérimentation, mises à l'épreuve répétées). Il existe en réalité une infinité d'hypothèses (Goodman) : on les sélectionne (voir « Recenser les rivales, et choisir » dans « Construire un argument ») ou on leur affecte des probabilités infimes.",
          ],
        },
        {
          b: "h",
          t: "Ce que cela change en pratique",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un indice qui ne discrimine pas ne prouve rien", t: "Si l'indice est aussi probable que l'hypothèse soit vraie ou fausse (rapport de vraisemblance égal à 1), il ne la soutient pas. « Tout le monde fait des rêves prémonitoires » : si c'est vrai, un rêve suivi d'un événement ne prouve rien." },
            { titre: "L'absence de preuve est un indice, parfois fort", t: "Si l'on **aurait dû** trouver une trace de la chose, si elle existait, et qu'on n'en trouve pas, cela parle contre elle. Si aucune enquête sérieuse n'a eu lieu, l'absence ne dit presque rien." },
            { titre: "Les affirmations extraordinaires", t: "Quand la probabilité initiale est très faible, il faut un rapport de vraisemblance très élevé pour la renverser. C'est la formule de Laplace, traduite en calcul. Elle sert au débat sur les miracles : Hume (*Enquête sur l'entendement humain*, 1748) soutenait qu'un témoignage ne suffit à établir un miracle que si sa fausseté serait plus miraculeuse encore que le fait ; ses critiques (dont John Earman, *Hume's Abject Failure*, 2000) répondent que l'analyse probabiliste ne donne pas ce verdict général, et que tout dépend des probabilités initiales et de la fiabilité du témoignage. L'outil **clarifie ce qui est en jeu** (probabilité initiale, fiabilité, probabilité d'une erreur de témoin) sans trancher à la place des participants." },
          ],
        },
        {
          b: "h",
          t: "Les chaînes : le produit des probabilités",
        },
        {
          b: "p",
          t: "Quand une conclusion exige que **plusieurs** prémisses soient **toutes** vraies (une chaîne, ou des raisons liées), sa probabilité est celle d'une **conjonction**, plus faible que celle de chaque maillon. Si quatre maillons indépendants sont chacun vrais à 90 %, la chaîne l'est à 0,9 × 0,9 × 0,9 × 0,9 ≈ **66 %**. Plus un argument est long, plus il est fragile : chaque maillon « très probable » érode la conclusion. À l'inverse, des raisons **convergentes et indépendantes** se renforcent : il est improbable qu'elles échouent **toutes**. On retrouve la différence entre raisons liées et convergentes de « La structure d'un argument » : elle se traduit ici en probabilités.",
        },
        {
          b: "retenir",
          t: [
            "Avant de juger d'un indice, regarder le **taux de base** : un test fiable, appliqué à un phénomène rare, donne surtout de faux positifs.",
            "Règle de Bayes : chances finales = chances initiales × rapport de vraisemblance ; un rapport égal à 1 ne soutient rien.",
            "Penser en **fréquences** (« sur 10 000 »). Ne pas confondre *P(A | B)* et *P(B | A)*.",
            "Dans une chaîne, la probabilité d'ensemble est celle de la **conjonction** : elle décroît à chaque maillon.",
          ],
        },
      ],
    },
    {
      id: "defaisable",
      titre: "Défaisabilité, présomption, preuve et pesée",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « La structure d'un argument » a défini le raisonnement **présomptif** ou **défaisable** : sa conclusion est acceptée provisoirement, jusqu'à preuve du contraire. On regarde ici comment on **évalue** un tel argument, et comment on pèse les raisons quand elles se contredisent.",
        },
        {
          b: "h",
          t: "Évaluer un argument défaisable",
        },
        {
          b: "p",
          t: "On ne cherche pas une preuve, mais l'**absence de défaiteur sérieux**. Trois questions : (1) Connaît-on un défaiteur (une réfutation, une sape, une coupure, au sens de « La structure d'un argument ») ? (2) A-t-on **cherché** ceux qui sont vraisemblables ? (3) Compte tenu de **toute** l'information disponible (exigence de preuve totale), la conclusion reste-t-elle la meilleure ?",
        },
        {
          b: "argument",
          premisses: ["p → q", "p", "r"],
          conclusion: "q",
          legende: "Un argument **déductif** est monotone : ajouter une prémisse ($r$) à une inférence valide ne l'abîme pas. Un argument défaisable ne l'est pas : « cet oiseau vole » est une bonne présomption ; ajoutez « c'est un manchot », elle tombe.",
        },
        {
          b: "h",
          t: "La présomption",
        },
        {
          b: "def",
          titre: "présomption",
          t: "Une **présomption** est une position que l'on tient **faute de raison contraire**, et qui demeure jusqu'à ce qu'une raison contraire suffisante apparaisse. Richard Whately, dans ses *Elements of Rhetoric* (1828), a le premier mis en avant le couple présomption – **charge de la preuve** : celui qui a la présomption pour lui n'a rien à prouver tant qu'on n'a pas avancé de raison contre ; celui qui veut la renverser porte la charge. Nicholas Rescher (*Dialectics*, 1977) en a fait une théorie. La charge de la preuve et ses abus sont traités dans « Réfuter et répondre aux objections ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "En droit pénal", t: "L'accusé est présumé innocent : c'est à l'accusation de le prouver coupable. La présomption est ici **protectrice**." },
            { titre: "En droit civil", t: "La bonne foi est présumée : c'est à qui allègue la mauvaise foi d'en apporter la preuve." },
            { titre: "Dans la connaissance ordinaire", t: "On présume qu'une personne dit la vérité, que les instruments fonctionnent, que la nature se comporte demain comme aujourd'hui, jusqu'à raison contraire." },
            { titre: "Présomptions simples et irréfragables", t: "Le droit distingue la présomption **simple** (qu'on peut renverser par la preuve contraire) de la présomption **irréfragable** (qu'aucune preuve ne renverse). L'argumentation ordinaire n'en connaît que de la première espèce." },
          ],
        },
        {
          b: "h",
          t: "Le niveau d'exigence",
        },
        {
          b: "p",
          t: "Le **niveau** de preuve exigé n'est pas le même partout : il croît avec le **coût d'une erreur**. Le droit pénal des pays de common law exige une preuve « au-delà de tout doute raisonnable » ; le droit civil se contente d'une « prépondérance des probabilités » ; en droit pénal français, le juge se détermine selon son **intime conviction**. Pour décider de traverser une rue, il suffit qu'on n'entende pas de voiture ; pour retirer un médicament, il faut davantage. C'est la **suffisance** du chapitre « La structure d'un argument », rapportée à l'enjeu.",
        },
        {
          b: "h",
          t: "Peser des raisons qui se contredisent : le raisonnement conductif",
        },
        {
          b: "p",
          t: "Carl Wellman (*Challenge and Response*, 1971) a appelé **conductif** le raisonnement où des raisons **pour** et des raisons **contre** pèsent sur la même conclusion, sans qu'aucune ne la décide seule. « Il faut accepter ce poste : le salaire est plus élevé et la ville est agréable ; mais il m'éloigne de ma famille. » Ce n'est ni une déduction ni une induction : on **pèse**.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Lister** les considérations des deux côtés, en nombre suffisant.",
            "**Estimer leur poids** : leur probabilité (est-ce certain ?), leur importance (compte-t-elle beaucoup ?), leur portée (touche-t-elle beaucoup de monde, longtemps ?).",
            "**Vérifier** qu'il ne manque pas une considération décisive (suffisance).",
            "**Conclure avec franchise** : une pesée n'est pas un calcul ; dire ce qui ferait basculer la balance.",
          ],
        },
        {
          b: "piege",
          titre: "peser n'est pas compter",
          t: "Aligner trois raisons pour et deux contre et conclure « pour » est une erreur : une raison peut peser plus que quatre. Le travail de l'évaluateur est d'expliquer **pourquoi** telle raison l'emporte.",
        },
      ],
    },
    {
      id: "grille",
      titre: "Une grille d'évaluation en étapes",
      blocs: [
        {
          b: "p",
          t: "Voici la procédure qui résume le chapitre. Elle s'applique à tout argument, qu'il soit tiré d'un journal, d'un débat, d'un article scientifique ou d'un texte religieux ou philosophique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Reconstruire.** Conclusion, raisons, structure (liée, convergente), prémisses implicites rétablies sans caricature (voir « Construire un argument »).",
            "**Reconnaître le type d'inférence** et donc l'étalon : déduction (validité), généralisation (échantillon), analogie (ressemblances), témoignage ou autorité (accès, compétence, intérêt), explication (rivales, vertus), causalité (corrélation, Mill, Hill), probabilités (taux de base), pesée (conductif).",
            "**Acceptabilité** de chaque prémisse : toutes, si les raisons sont liées ; chacune à part, si elles convergent. Noter le degré de confiance.",
            "**Pertinence du lien** : le garant est-il plausible **ici** ? Ses questions critiques ont-elles des réponses ?",
            "**Défaiteurs** : réfutations (une meilleure raison du contraire), sapes (une prémisse mise en doute), coupures (le garant ne vaut pas dans ce cas), explications rivales non écartées.",
            "**Suffisance** : poids cumulé, contre-considérations, exigence de preuve totale, enjeu.",
            "**Verdict nuancé** : une note de force **justifiée**, ce qui la ferait varier, ce que l'auteur devrait ajouter ou corriger.",
          ],
        },
        {
          b: "ex",
          titre: "un article (fictif) sur le café",
          t: [
            "« Une étude a suivi 3 000 adultes pendant dix ans : ceux qui boivent au moins trois cafés par jour ont moins souvent développé un diabète. Buvons du café pour nous protéger. »",
            "**1. Reconstruction.** Raison : association observée ; conclusion intermédiaire : le café protège ; conclusion pratique : il faut en boire. Prémisses implicites : l'association n'est pas due à autre chose ; protéger du diabète est un bien qui justifie le coût (caféine, sommeil, grossesse, tension).",
            "**2. Type d'inférence.** Causal (de l'association à la cause), puis pratique (de la cause à l'action).",
            "**3. Acceptabilité.** L'étude existe-t-elle, est-elle publiée, ses résultats sont-ils exacts ? À vérifier ; supposons-la correcte.",
            "**4-5. Lien et défaiteurs.** Sape et rivales : cause commune (mode de vie, revenus, alimentation), hasard (3 000 personnes, mais combien de facteurs testés ?), biais de sélection (qui a accepté de participer ?), causalité inverse (peu plausible, la maladie se déclarant après). Aucun critère de Hill ne dispose d'un appui : constance non établie, mécanisme non évoqué, pas d'expérimentation.",
            "**6. Suffisance.** Une seule étude observationnelle, pour une recommandation à large échelle : insuffisante.",
            "**7. Verdict.** Association : établie, sous réserve de vérification. Lien causal : **présomption faible à modérée**. Recommandation : **insuffisamment soutenue**. Ce qui la renforcerait : des études répliquées, un essai randomisé, un mécanisme.",
          ],
        },
        {
          b: "ex",
          titre: "un témoin oculaire",
          t: [
            "« Je l'ai vu sortir du magasin à vingt-deux heures. Je suis sûr que c'était lui. » Un second témoin dit n'avoir rien vu ; l'accusé invoque un alibi.",
            "**Accès** : à quelle distance, avec quel éclairage, pendant combien de temps ? Reconnaître de loin et de nuit est sujet à l'erreur, davantage pour un inconnu que pour une personne familière. **Sincérité** : y a-t-il un conflit avec l'accusé ? **Cohérence** : le récit est-il stable entre les auditions ? **Corroboration** : des preuves **indépendantes** (caméra, ticket, téléphone) ? **Rivales** : le témoin a-t-il pu confondre avec quelqu'un d'autre ? **Alibi** : est-il vérifiable ?",
            "**Verdict.** Le témoignage seul, bien que sincère, est une présomption faible à modérée ; il devient fort s'il est recoupé par des éléments indépendants. La certitude exprimée par le témoin n'est pas elle-même un indice de son exactitude.",
          ],
        },
        {
          b: "rem",
          titre: "évaluer n'est pas détruire",
          t: "L'évaluation est une **aide** : elle dit ce qui tient, ce qui ne tient pas, et ce qu'il faudrait pour que cela tienne. Un verdict « modéré » n'est pas une condamnation, c'est une information précieuse : il précise où investir pour renforcer l'argument, ou jusqu'où le croire. Quand tu **évalues l'argument d'un autre**, applique la charité : évalue sa meilleure version.",
        },
        {
          b: "rem",
          titre: "des règles valides, mal appliquées",
          t: "La démarche d'évaluation reste incertaine : elle comporte de la subjectivité dans l'interprétation et dans l'appréciation des problèmes, elle n'est pas mécanique, et plusieurs personnes peuvent aboutir à des résultats différents. Cela n'ôte rien à la validité des règles, qui ne dépend ni de la difficulté de les appliquer ni de la valeur du contenu : une déduction mal conduite, ou partie de prémisses fausses, n'invalide pas les règles de la déduction.",
        },
        {
          b: "retenir",
          t: [
            "Validité, solidité, force sont **trois mesures** ; on choisit celle que l'argument vise.",
            "Acceptabilité, pertinence, suffisance se **testent** : on dit ce qui soutient la prémisse, ce qui change si elle tombe, ce qui manque face à l'enjeu.",
            "Chaque type d'appui a ses critères : échantillon (généralisation), pertinence des ressemblances (analogie), accès-compétence-intérêt (témoignage), rivales et vertus (explication), cause commune et Mill (causalité), taux de base (probabilités).",
            "Les arguments défaisables s'évaluent par la **recherche de défaiteurs** ; la présomption déplace la charge ; le niveau d'exigence croît avec l'enjeu.",
            "La grille en sept étapes : reconstruire, typer, acceptabilité, lien, défaiteurs, suffisance, verdict nuancé.",
            "Les raisonnements risqués (induction, projection faible dont la prédiction, abduction) ne sont ni des fautes ni des déductions : une induction implique des prédictions, non l'inverse ; on les justifie en comparant l'hypothèse retenue à ses rivales.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Chapitre « Construire un argument »", t: "L'envers de l'évaluation : bâtir un argument qui résiste à la grille." },
            { titre: "Chapitre « Réfuter et répondre aux objections »", t: "Quand l'évaluation débouche sur une attaque : contre-exemple, distinction, charge de la preuve." },
            { titre: "Chapitre « Les schémas d'argumentation, un par un »", t: "Les questions critiques de chaque schéma, qu'on a employées ici sans les redonner toutes." },
            { titre: "Chapitre « Les sophismes : les reconnaître, y répondre »", t: "Ce qui arrive quand on **détourne** ces critères : post hoc, sophisme du procureur, appel abusif à l'autorité." },
          ],
        },
      ],
    },
  ],
  exercices: ([
    vf("e1", 1, ["mesures"], "Un argument valide a forcément une conclusion vraie.", false, "La validité garantit seulement que **si** les prémisses sont vraies, la conclusion l'est. Avec une prémisse fausse, la conclusion peut être fausse : l'argument est valide mais non solide."),
    qcm("e2", 1, ["mesures"], "Laquelle de ces mesures admet des degrés ?", [
      o("La force.", "Un argument non déductif peut être plus ou moins fort : très faible, modéré, très fort.", true),
      o("La validité.", "Un argument est valide ou ne l'est pas : il n'y a pas de demi-validité."),
      o("La solidité.", "Elle combine la validité (tout ou rien) et la vérité des prémisses : un argument solide est valide et à prémisses vraies."),
    ]),
    vf("e3", 1, ["non-deductif"], "Un argument inductif peut être bon bien qu'il ne soit pas déductivement valide.", true, "Il s'évalue par sa **force** : si les prémisses étaient vraies, la conclusion serait fortement soutenue. Exiger la validité déductive d'une induction lui reproche de ne pas être autre chose."),
    qcm("e4", 1, ["generalisation"], "Pour juger une généralisation tirée d'un échantillon, on regarde sa taille et :", [
      o("sa représentativité.", "Un petit échantillon bien choisi peut valoir mieux qu'un grand échantillon biaisé.", true),
      o("sa couleur.", "Rien à voir avec la généralisation : seule compte la représentativité de ce qu'on a observé."),
      o("l'âge de celui qui l'a constitué.", "La qualité d'un échantillon ne dépend pas de l'âge de qui l'a constitué, mais de la façon dont il a été constitué."),
    ]),
    vf("e5", 1, ["temoignage"], "Un témoin n'a besoin ni d'avoir eu accès aux faits ni d'être compétent : sa sincérité suffit.", false, "Un témoin sincère peut se tromper : il a pu mal voir, mal retenir, ou n'être pas là. L'accès et la compétence comptent autant que la sincérité."),
    qcm("e6", 1, ["causal"], "Deux phénomènes évoluent ensemble. Peut-on en conclure que l'un cause l'autre ?", [
      o("Pas encore : il faut écarter le hasard, la causalité inverse et une cause commune.", "Une corrélation est compatible avec plusieurs explications ; la causalité n'est que l'une d'elles.", true),
      o("Oui, une corrélation suffit à prouver une cause.", "C'est l'erreur classique : la corrélation n'est pas une cause."),
      o("Non, jamais : aucune corrélation ne peut indiquer une cause.", "Elle peut être un indice, et la source d'une hypothèse à tester ; elle n'est simplement pas suffisante."),
    ]),
    vf("e7", 1, ["bayes"], "Le taux de base d'une hypothèse est sa probabilité avant qu'on tienne compte d'un nouvel indice.", true, "C'est la probabilité initiale (*prior*) : la proportion de malades dans la population, avant le résultat du test."),
    vf("e8", 1, ["acceptabilite"], "Une prémisse est acceptable dès que celui qui argumente y croit sincèrement.", false, "L'acceptabilité se juge du point de vue d'un lecteur raisonnable, au vu de ce qui soutient la prémisse (observation, source fiable, accord...), non de la conviction de l'auteur."),
    {
      id: "e9",
      niveau: 2,
      notions: ["mesures"],
      type: "validite",
      consigne: "« Si cette boisson est un poison (p), elle est dangereuse (q). Elle est un poison. Donc elle est dangereuse. » L'argument est-il valide, que la boisson en soit un ou non ?",
      premisses: ["p → q", "p"],
      conclusion: "q",
      explication: "La validité dépend de la seule forme : modus ponens. Que la boisson soit réellement un poison est une question de vérité des prémisses : elle intervient dans la solidité, non dans la validité.",
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["non-deductif", "defaisable"],
      type: "validite",
      consigne: "On ajoute une prémisse ($r$) à un modus ponens. L'argument reste-t-il valide ?",
      premisses: ["p → q", "p", "r"],
      conclusion: "q",
      explication: "Oui : la déduction est monotone. Un argument non déductif, lui, peut perdre sa force quand une information s'ajoute (« l'oiseau vole », puis « c'est un manchot »).",
    },
    qcm("e11", 2, ["acceptabilite"], "Laquelle de ces prémisses est la moins acceptable, telle qu'elle est formulée ?", [
      o("« Tout le monde sait que ce produit est miraculeux. »", "On ne dit ni qui sait, ni comment : « tout le monde sait » donne l'apparence d'un consensus sans source. C'est un signal d'alerte.", true),
      o("« Selon le relevé de la station météo, il est tombé 40 mm de pluie hier. »", "Une source précise, vérifiable, mesurée par un instrument : acceptable."),
      o("« J'ai vu moi-même la voiture griller le feu rouge. »", "Une observation directe d'un témoin : acceptable, sous réserve d'accès et de fiabilité de l'observateur."),
    ]),
    qcm("e12", 2, ["pertinence"], "« Le maire est un excellent cuisinier ; donc il gérera bien la commune. » Quel critère fait d'abord défaut ?", [
      o("La pertinence : la compétence culinaire ne dit rien de l'aptitude à gérer.", "La prémisse peut être vraie ; mais si elle était fausse, la conclusion n'en serait pas affectée : elle n'est pas pertinente.", true),
      o("L'acceptabilité : un maire n'est jamais un bon cuisinier.", "Rien ne rend la prémisse invraisemblable : le défaut est ailleurs."),
      o("La suffisance : il faudrait une seconde raison de même nature.", "Une seconde raison du même genre n'améliorerait rien : le lien lui-même fait défaut."),
    ]),
    nb("e13", 2, ["generalisation"], "Pour un sondage aléatoire simple, la marge d'erreur à 95 % est d'environ 1/√n en proportion. Pour un échantillon de 100 personnes, quelle est la marge, en points de pourcentage ?", 10, "1/√100 = 1/10 = 0,10, soit environ dix points de pourcentage : un résultat de 50 % signifie « entre 40 % et 60 % environ »."),
    qcm("e14", 2, ["analogie"], "Une analogie est d'autant plus forte que :", [
      o("les ressemblances touchent ce qui produit la propriété conclue, et qu'aucune différence décisive ne les contredit.", "La pertinence des ressemblances et l'absence de différences décisives sont les deux critères essentiels.", true),
      o("les deux cas portent le même nom.", "Un nom commun ne dit rien des propriétés pertinentes."),
      o("on énumère beaucoup de ressemblances, quelles qu'elles soient.", "Le nombre ne compte pas s'il porte sur des traits sans rapport avec la propriété concluante."),
    ]),
    vf("e15", 2, ["temoignage"], "Deux témoignages **indépendants** qui concordent valent davantage qu'un seul.", true, "L'indépendance est la condition : si les deux témoins se sont copiés, leur accord n'ajoute rien."),
    {
      id: "e16",
      niveau: 2,
      notions: ["generalisation"],
      type: "formaliser",
      phrase: "La généralisation n'est bien soutenue que si l'échantillon est assez grand et représentatif.",
      dictionnaire: { p: "la généralisation est bien soutenue", q: "l'échantillon est assez grand", r: "l'échantillon est représentatif" },
      attendue: "p → (q ∧ r)",
      explication: "« Ne… que si » exprime une condition nécessaire : la taille et la représentativité sont requises, non suffisantes.",
    },
    qcm("e17", 3, ["explication"], "Laquelle de ces situations est une hypothèse **ad hoc** ?", [
      o("Un traitement échoue sur plusieurs patients ; on ajoute « il ne marche que sur ceux qui y croient », sans autre raison ni test.", "L'hypothèse sert uniquement à sauver la théorie de l'échec ; elle n'a pas de soutien indépendant, et elle protège la théorie de toute vérification.", true),
      o("Au XIXᵉ siècle, on prédit une planète inconnue d'après l'orbite d'Uranus, et on la cherche là où le calcul l'indique.", "L'hypothèse a une conséquence testable, indépendante de l'anomalie : ce n'est pas ad hoc, même si l'on avait pu échouer."),
      o("Avant de conclure, on cherche une explication rivale.", "C'est une démarche, non une hypothèse sauvetage ; c'est précisément ce qu'on recommande."),
    ]),
    qcm("e18", 3, ["causal"], "Six convives tombent malades après un banquet. Leurs menus diffèrent, sauf qu'ils ont tous mangé la mayonnaise. Quelle méthode de Mill suit-on pour incriminer la mayonnaise ?", [
      o("La concordance : les cas où le phénomène se produit n'ont qu'une circonstance en commun.", "On cherche ce que les cas positifs ont en commun ; c'est la méthode de concordance.", true),
      o("La différence : on compare un cas avec phénomène et un cas semblable sans phénomène.", "Il faudrait des convives semblables qui n'ont pas mangé de mayonnaise et qui ne sont pas malades."),
      o("Les variations concomitantes : on regarde si le mal croît avec la quantité.", "Cela exigerait des informations sur la quantité mangée par chacun : c'est un autre procédé."),
    ]),
    qcm("e19", 3, ["causal"], "Les ventes de glaces et le nombre de noyades augmentent ensemble en été. Quelle est l'explication la plus plausible ?", [
      o("Une cause commune : la chaleur incite à manger des glaces et à se baigner.", "C'est le cas typique de la cause commune : aucun des deux phénomènes ne cause l'autre.", true),
      o("Les glaces causent des noyades.", "Aucun mécanisme plausible, et la cause commune l'explique mieux."),
      o("Les noyades font vendre des glaces.", "Causalité inverse sans le moindre appui."),
    ]),
    nb("e20", 3, ["bayes"], "Une maladie touche 20 % d'une population. Un test est positif chez 60 % des malades et chez 5 % des personnes saines. Quelqu'un est positif : quelle est la probabilité (en pourcentage) qu'il soit malade ?", 75, "Sur 100 personnes : 20 malades dont 12 positifs ; 80 sains dont 4 positifs. 12 positifs sur 16 sont malades : 12 / 16 = 0,75, soit 75 %."),
    qcm("e21", 3, ["suffisance"], "« Elle a dix ans d'expérience ; embauchons-la. » Quel critère est le plus en défaut ?", [
      o("La suffisance : la raison est bonne mais seule, on ne sait rien des résultats, des références, des autres candidats.", "L'expérience est acceptable et pertinente ; l'argument est trop mince pour la décision.", true),
      o("L'acceptabilité : une expérience de dix ans est invraisemblable.", "Rien ne le laisse penser ; et elle se vérifie."),
      o("La pertinence : l'expérience n'a aucun rapport avec l'aptitude à un poste.", "L'expérience compte normalement pour un poste : le lien est pertinent."),
    ]),
    vf("e22", 3, ["suffisance"], "Le niveau de preuve exigé est le même pour décider de traverser une rue et pour condamner quelqu'un.", false, "L'exigence croît avec le coût d'une erreur : une condamnation injuste est bien plus grave qu'une traversée imprudente, et les procédures judiciaires exigent un niveau de preuve élevé."),
    qcm("e23", 3, ["temoignage"], "Laquelle de ces sources est la plus solide ?", [
      o("Un voisin qui, de sa fenêtre éclairée, à dix mètres, a vu toute la scène, ne connaît pas l'accusé, et dont la description concorde avec une caméra.", "Il réunit un bon accès, aucun intérêt apparent et une corroboration indépendante.", true),
      o("Un ami de la victime, certain de lui, qui rapporte ce qu'on lui a raconté.", "Il n'est pas de première main, et son lien avec la victime est un intérêt possible."),
      o("Un passant très sûr de lui, qui a vu la scène de loin, de nuit, pendant quelques secondes.", "La certitude exprimée n'est pas un indice d'exactitude ; son accès est mauvais."),
    ]),
    nb("e24", 3, ["cumul"], "Une conclusion exige que quatre prémisses indépendantes soient toutes vraies, chacune avec une probabilité de 90 %. Quelle est la probabilité de la conjonction, en pourcentage, arrondie à l'unité ?", 66, "0,9 × 0,9 × 0,9 × 0,9 = 0,6561, soit environ 66 %. Chaque maillon « très probable » érode la probabilité de l'ensemble."),
    vf("e25", 3, ["pertinence"], "Une prémisse qui serait tout aussi vraie si la conclusion était fausse ne soutient pas la conclusion.", true, "C'est le test de l'alternative : un indice qui ne discrimine pas entre « la conclusion est vraie » et « elle est fausse » n'apporte rien en sa faveur."),
    qcm("e26", 4, ["bayes"], "Une maladie touche 1 % de la population. Un test est positif chez 80 % des malades et chez 10 % des personnes saines. Pour une personne positive, la probabilité d'être malade est :", [
      o("environ 7,5 %", "Sur 10 000 personnes : 80 vrais positifs, 990 faux positifs ; 80 / 1 070 ≈ 7,5 %.", true),
      o("environ 80 %", "C'est la confusion de « 80 % des malades sont positifs » avec « 80 % des positifs sont malades » : les deux probabilités sont inverses l'une de l'autre."),
      o("environ 10 %", "10 % est le taux de faux positifs chez les sains, non la probabilité qu'un positif soit malade."),
    ]),
    nb("e27", 4, ["bayes"], "Une hypothèse a 50 % de chances avant un indice. L'indice est 4 fois plus probable si l'hypothèse est vraie que si elle est fausse. Quelle est sa probabilité (en pourcentage) après l'indice ?", 80, "Chances initiales : 1 contre 1. Multipliées par le rapport de vraisemblance 4 : 4 contre 1. Probabilité : 4 / (4 + 1) = 0,8, soit 80 %."),
    qcm("e28", 4, ["bayes"], "Dans une ville, 85 % des taxis sont verts et 15 % sont bleus. Un témoin qui identifie la couleur correctement dans 80 % des cas déclare avoir vu un taxi bleu. La probabilité que le taxi ait été bleu est environ :", [
      o("41 %", "Sur 100 taxis : 12 bleus identifiés comme bleus, 17 verts identifiés comme bleus à tort ; 12 / 29 ≈ 41 %.", true),
      o("80 %", "C'est la fiabilité du témoin, non la probabilité de la couleur ; elle néglige le taux de base."),
      o("15 %", "C'est le taux de base : le témoignage change cette probabilité, il ne la laisse pas intacte."),
    ]),
    qcm("e29", 4, ["analogie"], "On teste un médicament sur des souris pour en inférer l'effet chez l'homme. Laquelle de ces différences serait **décisive** ?", [
      o("Le médicament est transformé par une enzyme que l'homme ne possède pas, ou possède sous une autre forme.", "Elle touche au mécanisme qui produit l'effet : l'analogie est brisée sur ce qui compte.", true),
      o("Les souris pèsent moins que les humains.", "Une différence de poids se corrige par la dose : elle n'est pas décisive."),
      o("Les souris ont de la fourrure.", "Cela n'a aucun rapport avec le métabolisme du médicament."),
    ]),
    qcm("e30", 4, ["causal"], "Parmi les neuf indices de Bradford Hill, lequel est tenu, selon l'analyse courante, pour une condition **nécessaire** d'un lien causal ?", [
      o("La temporalité : la cause précède l'effet.", "Un effet ne peut avoir une cause qui lui est postérieure ; les autres critères sont des indices dont l'absence n'est pas rédhibitoire.", true),
      o("La spécificité : une cause, un effet.", "Beaucoup de causes ont plusieurs effets, et beaucoup d'effets plusieurs causes : critère faible."),
      o("La force de l'association.", "Une faible association peut être causale : un indice, non une condition."),
    ]),
    qcm("e31", 4, ["explication"], "Les histoires de Neptune (confirmée) et de Vulcain (jamais observée) montrent surtout que :", [
      o("une hypothèse explicative n'est soutenue que par ses prédictions vérifiables, et reste exposée à une rivale meilleure.", "Neptune a prédit où regarder et on l'y a vue ; Vulcain n'a jamais été vue, et l'anomalie a reçu une autre explication, plus riche.", true),
      o("une hypothèse qui postule un corps inconnu est toujours bonne.", "Vulcain en est le contre-exemple."),
      o("une hypothèse explicative n'a aucune valeur tant qu'on ne l'a pas déduite d'axiomes.", "L'inférence à la meilleure explication n'est pas déductive, et elle est pourtant précieuse."),
    ]),
    qcm("e32", 4, ["defaisable"], "En droit civil, la bonne foi est présumée. Dans un litige, qui doit apporter la preuve ?", [
      o("Celui qui allègue la mauvaise foi.", "La présomption est en faveur de la bonne foi : c'est à qui veut la renverser de porter la charge.", true),
      o("Celui qui invoque sa bonne foi.", "Il n'a rien à prouver tant qu'on n'a pas apporté de raison contraire : c'est l'effet de la présomption."),
      o("Les deux à parts égales.", "La présomption répartit la charge de manière inégale, justement."),
    ]),
    vf("e33", 4, ["bayes"], "Un indice aussi probable lorsque l'hypothèse est fausse que lorsqu'elle est vraie ne la soutient pas du tout.", true, "Son rapport de vraisemblance vaut 1 : les chances de l'hypothèse sont inchangées. C'est le cas d'un horoscope « vague », qui s'accorde avec presque tout."),
    qcm("e34", 4, ["grille"], "Quelle est la première étape de la grille d'évaluation ?", [
      o("Reconstruire l'argument : conclusion, raisons, structure, implicites.", "On ne peut juger ce qu'on n'a pas identifié : tout le reste en dépend.", true),
      o("Donner un verdict de force.", "Le verdict est la dernière étape, après acceptabilité, lien, défaiteurs et suffisance."),
      o("Chercher les sophismes.", "Nommer un sophisme n'est pas évaluer : on le fait, s'il y a lieu, en cours de route."),
    ]),
    nb("e35", 4, ["bayes"], "Un crime a été commis dans une ville de dix millions d'habitants, tous coupables possibles a priori ; le vrai coupable, qui s'y trouve, présente certainement un certain profil d'ADN, qu'un innocent a une chance sur un million de présenter. Combien de personnes présentent ce profil, en moyenne, y compris le coupable ?", 11, "Dix millions d'innocents × une chance sur un million = environ 10 correspondances fortuites, plus le coupable : 11. Sans autre indice, un seul de ces onze est coupable : la probabilité d'innocence de l'un d'eux est proche de 10 sur 11, non d'une sur un million."),
    qcm("e36", 5, ["generalisation"], "En 1936, le *Literary Digest* a prédit la défaite de Roosevelt à partir de plus de deux millions de réponses ; Roosevelt a été largement réélu. Pourquoi cet énorme échantillon n'a-t-il pas suffi ?", [
      o("Il avait été constitué de façon biaisée (listes de propriétaires d'automobiles et d'abonnés au téléphone, réponses d'une minorité) : la taille ne corrige pas un biais.", "Un échantillon doit être représentatif de la population visée ; ici, il favorisait les foyers aisés.", true),
      o("Deux millions de réponses ne suffisent jamais, quelle que soit la méthode.", "La taille n'était pas le problème : un échantillon bien constitué, plus petit, a donné un meilleur résultat."),
      o("Les personnes interrogées ont toutes menti.", "Rien ne l'indique : c'est la sélection des personnes, non leur sincérité, qui était en cause."),
    ]),
    qcm("e37", 5, ["temoignage"], "Dans la critique des chaînes de transmission en islam, la ʿadāla et le ḍabṭ des rapporteurs correspondent respectivement à :", [
      o("la probité du rapporteur (sa sincérité et sa fiabilité morale) et son exactitude (mémoire, précision).", "On retrouve les questions du témoignage : la sincérité d'un côté, la compétence et la précision de l'autre.", true),
      o("la continuité de la chaîne et l'absence d'anomalie.", "Ce sont deux autres conditions : *ittiṣāl al-sanad* et l'absence de *shudhūdh*."),
      o("le nombre de voies de transmission et leur indépendance.", "Cela relève du *tawātur*, autre critère."),
    ]),
    qcm("e38", 5, ["grille", "causal"], "Une étude observationnelle montre que les buveurs de café ont moins de diabète ; un journal conclut « buvez du café pour vous protéger ». Quel verdict est le mieux justifié ?", [
      o("L'association est établie sous réserve, le lien causal n'est qu'une présomption faible à modérée (confusion, hasard, sélection), et la recommandation est insuffisamment soutenue.", "Il applique la grille : association, rivales (cause commune), absence d'expérimentation, enjeu d'une recommandation à grande échelle.", true),
      o("L'argument est entièrement faux.", "Une association observée est un indice ; la rejeter en bloc est aussi peu justifié que l'accepter en bloc."),
      o("L'argument est démontré par l'étude.", "Une étude observationnelle ne démontre pas un lien causal : des explications rivales demeurent."),
    ]),
    qcm("e39", 5, ["cumul", "defaisable"], "Pour évaluer un raisonnement **conductif** (des raisons pour et contre pèsent sur une décision), que faut-il faire ?", [
      o("Peser les considérations des deux côtés (probabilité, importance, portée), vérifier qu'il n'en manque pas de décisive, et dire ce qui ferait basculer la balance.", "La pesée est un jugement justifié ; elle ne se réduit ni à un compte ni à une déduction.", true),
      o("Compter les raisons : le côté le plus fourni l'emporte.", "Une raison peut peser plus que quatre : compter n'est pas peser."),
      o("Chercher une déduction valide de la conclusion.", "Le raisonnement conductif n'est pas déductif : on lui reproche à tort de ne pas l'être."),
    ]),
    vf("e40", 1, ["induction-prediction"], "« Ces cygnes-ci seront blancs demain » implique que tous les cygnes sont blancs.", false, "Une prédiction n'implique aucune induction : les cygnes d'ici peuvent rester blancs tandis qu'il existe ailleurs des cygnes noirs. C'est l'inverse qui vaut : toute induction implique plusieurs prédictions."),
    vf("e41", 1, ["risque"], "Un raisonnement risqué (induction, projection faible, abduction) est un raisonnement fallacieux, un paralogisme.", false, "Sa conclusion n'est qu'en partie contenue dans les prémisses, sans les contredire. Il n'est pas valide en déduction, mais ce n'est pas une faute de forme : il relève d'une autre sorte de raisonnement, qu'on évalue par sa force."),
    qcm("e42", 2, ["valide-position", "mesures"], "En philosophie de la connaissance, que veut dire « valide » quand on parle d'une théorie ou de l'avis d'un expert ?", [
      o("Légitime : un troisième sens, qui ne se réduit ni à la validité de forme ni à la vérité.", "C'est l'emploi de Panis : on juge la légitimité de ce qui est avancé.", true),
      o("Dont la forme est valide.", "La validité de forme concerne un raisonnement, non une théorie."),
      o("Vraie.", "On peut juger une théorie valide, au sens de légitime, sans la savoir vraie."),
    ]),
    qcm("e43", 2, ["induction-forme", "generalisation"], "Quels sont les deux défauts déductifs de la forme « quelques cygnes sont blancs, donc tous les cygnes sont blancs » ?", [
      o("La conclusion excède les prémisses, et la même forme autoriserait aussi « tous les cygnes sont noirs » selon les cas observés.", "Les cas non observés ne sont pas épuisés, et la forme seule ne départage pas deux conclusions contraires.", true),
      o("La conclusion contredit les prémisses, et l'échantillon est toujours trop petit.", "Elle ne les contredit pas : elle va au-delà, ce qui n'est pas la même chose."),
      o("La forme est valide, mais les prémisses sont toujours fausses.", "La forme n'est pas valide, et les prémisses peuvent être vraies."),
    ]),
    qcm("e44", 2, ["projection"], "« Le soleil brûle la peau en altitude dans les Alpes ; donc dans les Andes. » De quel raisonnement s'agit-il ?", [
      o("D'une projection faible, par extension à un autre lieu.", "On passe d'un particulier à un autre particulier de même prédication, en changeant seulement le repère spatial.", true),
      o("D'une induction : on va du particulier au général.", "La conclusion n'est pas une loi générale : elle porte sur un autre lieu particulier."),
      o("D'une abduction : on remonte à une explication.", "Aucune explication n'est cherchée."),
    ]),
    qcm("e45", 2, ["abduction"], "« Ganglions enflammés et fièvre ; donc angine. » Quelle est la forme de ce raisonnement ?", [
      o("Une abduction : si angine, alors ganglions et fièvre ; ganglions et fièvre ; donc angine (affirmation du conséquent).", "Elle conclut à l'hypothèse qui explique les signes, sans que la forme soit valide.", true),
      o("Une déduction valide.", "Affirmer le conséquent n'est pas une forme valide : d'autres maladies donnent les mêmes signes."),
      o("Une induction.", "On ne généralise pas : on cherche l'explication d'un cas particulier."),
    ]),
    qcm("e46", 3, ["statistique"], "« Un dé non pipé a une chance sur six de tomber sur 5. Un dé non pipé est lancé, résultat caché. Donc il est probable, à raison d'une chance sur six, qu'il soit tombé sur 5. » Quelle est la nature de la conclusion ?", [
      o("Un degré de croyance : une conclusion épistémique, tirée d'une prémisse fréquentiste.", "La prémisse est vraie ou fausse ; la conclusion exprime une croyance graduée.", true),
      o("Une certitude : le dé est tombé sur 5.", "Rien ne garantit le résultat particulier."),
      o("Une fréquence observée : on a compté les lancers.", "Aucun lancer n'a été compté ici : la fréquence est dans la prémisse."),
    ]),
    qcm("e47", 3, ["projection"], "« Depuis ma naissance, le jour est revenu après chaque nuit ; donc il en fut de même avant ma naissance. » De quelle sorte de projection faible s'agit-il ?", [
      o("D'une rétrodiction, vers le passé.", "Le repère temporel change vers l'antérieur ; Hobbes note qu'une telle conjecture est presque aussi incertaine que celle du futur.", true),
      o("D'une prédiction, vers le futur.", "La conclusion porte sur le passé, non sur l'avenir."),
      o("D'une extension à un autre lieu.", "Le lieu ne change pas, seul le temps."),
    ]),
    qcm("e48", 3, ["induction-prediction"], "Quelle relation logique y a-t-il entre induction et prédiction ?", [
      o("Toute induction implique plusieurs prédictions, mais une prédiction n'implique aucune induction.", "D'une universelle on tire ses instances, y compris futures ; l'inverse est faux.", true),
      o("Toute prédiction implique une induction.", "« Ces cygnes-ci seront blancs » peut être vrai quand « tous les cygnes sont blancs » est faux."),
      o("Induction et prédiction sont synonymes.", "Les deux raisonnements sont distincts, comme le montre ce contre-exemple."),
    ]),
    qcm("e49", 3, ["induction-forme"], "Quelle définition aristotélicienne de l'induction y voit le passage du particulier à l'universel ?", [
      o("Celle des Topiques (I, 12).", "C'est la définition la plus proche de l'usage moderne.", true),
      o("Celle des Premiers Analytiques (II, 23).", "Elle y voit un syllogisme par énumération des cas."),
      o("Celle des Seconds Analytiques (II, 19).", "Elle y voit la perception de ressemblances, qui mène à une intuition des principes."),
    ]),
    qcm("e50", 3, ["kuhn", "explication"], "Selon Kuhn, que se passe-t-il quand la précision, la simplicité et les autres vertus d'une théorie s'opposent ?", [
      o("Il n'existe pas de règle neutre de pondération : deux savants rationnels peuvent choisir différemment.", "Les critères sont ambigus à appliquer et peuvent entrer en conflit.", true),
      o("La théorie la plus précise l'emporte toujours.", "Aucune vertu n'a de priorité automatique."),
      o("On compte les vertus et la théorie qui en a le plus l'emporte.", "Compter n'est pas peser : une vertu peut compter plus que deux autres."),
    ]),
    qcm("e51", 3, ["risque"], "Pourquoi Panis juge-t-il que la logique déductive n'est pas d'application universelle ?", [
      o("Parce qu'elle exclut des raisonnements risqués, pourtant indispensables en médecine, en astronomie ou en historiographie.", "Appeler « invalide » tout ce qui n'est pas déductif exclut des pratiques légitimes.", true),
      o("Parce que la déduction est toujours fausse.", "La déduction valide transmet la vérité des prémisses à la conclusion."),
      o("Parce que la déduction ne s'applique qu'en mathématiques.", "Elle s'applique partout où l'on raisonne de façon déductive."),
    ]),
    nb("e52", 4, ["miseajour", "bayes"], "On choisit au hasard l'une de deux pièces : l'une équilibrée, l'autre à deux faces « pile ». On la lance deux fois : deux piles. Quelle est, en pourcentage, la probabilité qu'on ait pris la pièce truquée ?", 80, "Probabilité des deux piles : 1 pour la pièce truquée, 1/4 pour l'équilibrée. Sur quatre essais avec chaque pièce, la truquée en donne 4, l'équilibrée 1 : 4 sur 5, soit 80 %."),
    qcm("e53", 4, ["miseajour"], "Dans une urne de 1 000 pièces dont une seule est truquée (deux piles), la pièce tirée donne deux piles de suite. Que dire de la probabilité qu'elle soit truquée ?", [
      o("Elle reste très faible, autour de 0,4 % : le taux de base est faible et l'indice, peu discriminant.", "Le rapport de vraisemblance vaut 4 seulement, face à un taux de base de un sur mille.", true),
      o("Elle devient certaine.", "Deux piles sont courants avec une pièce équilibrée (une fois sur quatre)."),
      o("Elle dépasse 50 %.", "Il faudrait un rapport de vraisemblance proche de 1 000, soit environ dix piles de suite."),
    ]),
    qcm("e54", 4, ["pessimiste", "analogie"], "Quel présupposé caché contient l'induction pessimiste (« les théories d'autrefois, jugées fondées, ont été fausses ; donc les nôtres peut-être aussi ») ?", [
      o("Que les conditions de justification et d'acceptation n'ont pas changé depuis.", "Or l'échec d'une théorie comme celle de Newton a pu les modifier ; une analogie entre passé et présent exige des similitudes pertinentes.", true),
      o("Que toute théorie est fausse.", "C'est ce qu'elle voudrait établir, non un présupposé caché."),
      o("Que le passé n'enseigne jamais rien.", "Elle utilise au contraire le passé comme leçon."),
    ]),
    qcm("e55", 4, ["pessimiste", "induction-forme"], "Qu'illustre l'énigme de Goodman (« vleu ») à propos de l'évaluation d'une induction ?", [
      o("Qu'une observation soutient autant des hypothèses incompatibles : il faut des critères supplémentaires pour choisir.", "C'est la sous-détermination des hypothèses par les données.", true),
      o("Que toute induction est valide.", "L'énigme ne rend rien valide : elle complique le choix."),
      o("Que l'échantillon est toujours trop petit.", "Le problème tient à la pluralité des hypothèses, non à la taille de l'échantillon."),
    ]),
    qcm("e56", 4, ["induction-prediction"], "De quoi Hume traite-t-il surtout, sans employer le mot « induction » ?", [
      o("Du problème de la prédiction : pourquoi étendre l'expérience à d'autres objets et au futur.", "C'est le sens premier du « problème de l'induction », que Popper reformulera en problème de la validité des lois universelles.", true),
      o("De la validité des syllogismes.", "Ce n'est pas l'objet de son Enquête, chap. IV."),
      o("De l'abduction à la meilleure explication.", "Le mot et la théorie sont ultérieurs, de Peirce et Lipton."),
    ]),
    qcm("e57", 4, ["statistique", "miseajour"], "Trois hypothèses A, B et C ont chacune une probabilité de 1/3. Un indice est probable à 0,9 si A est vraie, 0,1 si B l'est, 0,4 si C l'est. Quelle est la probabilité de A après l'indice ?", [
      o("Environ 64 %, soit 9/14.", "Les probabilités finales sont proportionnelles à 0,9, 0,1 et 0,4, de somme 1,4.", true),
      o("90 %.", "0,9 est la probabilité de l'indice si A est vraie, non celle de A sachant l'indice."),
      o("33 %.", "C'est la probabilité de départ : l'indice la déplace."),
    ]),
    qcm("e58", 5, ["projection", "induction-forme", "abduction"], "Parmi ces raisonnements, lesquels sont des projections faibles ?", [
      o("« Ces cygnes-ci étaient blancs hier ; ils le seront demain. »", "Même sujet, même prédicat, seul le temps change.", true),
      o("« Le soleil brûle la peau dans les Alpes ; donc dans les Andes. »", "Même prédication, seul le lieu change.", true),
      o("« Tous les cygnes que j'ai vus sont blancs ; donc tous les cygnes sont blancs. »", "C'est une induction : on passe au général."),
      o("« Fièvre et ganglions enflammés ; donc angine. »", "C'est une abduction : on remonte à une explication."),
    ], true),
    qcm("e59", 5, ["risque", "abduction"], "Lesquelles de ces affirmations sur les raisonnements risqués sont justes ?", [
      o("Leur conclusion n'est qu'en partie contenue dans les prémisses, sans les contredire.", "C'est leur définition.", true),
      o("Ils comprennent l'induction, la projection faible et l'abduction.", "C'est la tripartition retenue.", true),
      o("Pour Panis, on les justifie en comparant l'hypothèse retenue aux hypothèses concurrentes, non en la déduisant.", "C'est la solution comparative du critère de préférence.", true),
      o("Ce sont des paralogismes, c'est-à-dire des fautes de forme.", "Ils ne sont pas fallacieux : ils sont non valides en déduction, voilà tout."),
    ], true),
    qcm("e60", 5, ["valide-position", "mesures"], "« Quelques quadrilatères ont quatre côtés ; donc tous les quadrilatères ont quatre côtés. » La prémisse et la conclusion sont vraies. Que dire de l'inférence ?", [
      o("Elle n'est pas valide : le passage de « quelques » à « tous » est un défaut de forme, bien que tout soit vrai.", "La validité dépend de la forme seule, non de la vérité des énoncés.", true),
      o("Elle est valide, puisque la conclusion est vraie.", "La vérité de la conclusion ne rend pas une forme valide."),
      o("Elle est solide, puisque les prémisses sont vraies.", "La solidité exige la validité, qui manque ici."),
    ]),
    qcm("e61", 5, ["valide-position", "mesures"], "« Tout triangle est quadrilatère ; donc quelque quadrilatère est triangle. » L'énoncé de départ est faux, la conclusion aussi. Que dire ?", [
      o("L'inférence est valide (conversion d'une universelle en particulière) dans la syllogistique traditionnelle, qui suppose le sujet non vide : la validité est indépendante de la vérité.", "La conversion de A en I est valide avec l'import existentiel ; les énoncés faux n'y changent rien.", true),
      o("Elle est invalide, puisque la conclusion est fausse.", "Une conclusion fausse n'invalide pas la forme ; elle montre seulement qu'une prémisse est fausse."),
      o("Elle est solide, puisqu'elle est valide.", "La solidité exige aussi des prémisses vraies, ce qui manque ici."),
    ]),
    qcm("e62", 5, ["abduction", "risque"], "Pourquoi la forme de l'abduction (si H alors E ; E ; donc H) est-elle risquée ?", [
      o("Elle affirme le conséquent : d'autres hypothèses donnent les mêmes signes, et la forme autoriserait des conclusions contraires.", "Grippe, angine ou hypertrophie de la thyroïde peuvent produire des signes voisins.", true),
      o("Elle nie l'antécédent.", "Ce serait une autre forme invalide."),
      o("Elle suppose que toute explication est vraie.", "Elle suppose seulement qu'une explication est la meilleure du lot."),
    ]),
    vf("e63", 3, ["grille"], "Une règle d'évaluation valide, mal appliquée par quelqu'un, cesse d'être valide.", false, "La validité des règles ne dépend ni de la difficulté de les appliquer ni du contenu : comme pour la déduction, mal appliquée ou partie de prémisses fausses, les règles restent valides. Plusieurs évaluateurs peuvent diverger, ce qui n'invalide pas la grille."),
    vf("e64", 2, ["kuhn", "explication"], "Pour Kuhn, il existe une règle neutre qui pondère précisément la précision, la cohérence, la portée, la simplicité et la fécondité d'une théorie.", false, "Les critères sont ambigus à appliquer et peuvent entrer en conflit : il n'existe pas de règle neutre de pondération, et deux savants rationnels peuvent choisir différemment."),
    vf("e65", 3, ["miseajour", "bayes"], "Une information du même type (« pile ») peut déplacer très peu ou beaucoup la probabilité d'une hypothèse selon le taux de base et la quantité d'information accumulée.", true, "Avec un taux de base de un sur mille, deux piles font passer la probabilité d'une pièce truquée à 0,4 % ; dix piles la portent autour de 51 %."),
    vf("e66", 2, ["induction-forme", "risque"], "On écarte de l'induction au sens strict l'énumération complète des cas et l'induction mathématique (la récurrence).", true, "Examiner tous les cas rend la conclusion déductive ; la récurrence est elle-même une déduction. Ni l'une ni l'autre n'est un raisonnement risqué."),
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
