import type { Chapitre, Exercice } from "../types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });

export const structure: Chapitre = {
  id: "structure",
  titre: "La structure d'un argument",
  resume: "Prémisses, conclusion et garant ; le modèle de Toulmin (données, garant, fondement, qualificateur, réfutation) ; réfutation, sape et coupure ; les schémas d'arguments de Walton et leurs questions critiques ; les définitions de l'argumentation.",
  notions: [
    { id: "argument", nom: "L'argument en contexte : produit et processus" },
    { id: "explication", nom: "Argument, explication, démonstration" },
    { id: "qualite", nom: "Un bon argument : acceptabilité, pertinence, suffisance" },
    { id: "definitions", nom: "Les définitions de l'argumentation : critère structural et critère pragmatique" },
    { id: "garant", nom: "Garant et prémisse implicite" },
    { id: "toulmin", nom: "Le modèle de Toulmin : les six composantes" },
    { id: "toulmin-logique", nom: "Toulmin face à la logique formelle : champs et défaisabilité" },
    { id: "structures", nom: "Structures complexes : série, convergence, liaison" },
    { id: "rebut", nom: "Réfutation (rebut) : attaquer la conclusion" },
    { id: "undermine", nom: "Sape (undermine) : attaquer une prémisse" },
    { id: "undercut", nom: "Coupure (undercut) : attaquer le garant" },
    { id: "walton", nom: "Les schémas d'arguments de Walton" },
    { id: "qc", nom: "Les questions critiques" },
    { id: "presomptif", nom: "Raisonnement présomptif et charge de la preuve" },
  ],
  sections: [
    {
      id: "argument",
      titre: "L'argument, vu de l'argumentation",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « Raisonner, argumenter, valider » de la logique propositionnelle a défini l'argument (des prémisses, une conclusion), la validité et la différence entre déduire, induire et abduire. On ne revient pas dessus. Ici, on change de point de vue : on ne demande plus seulement « la conclusion découle-t-elle des prémisses ? », mais « que fait cet argument, devant qui, et que peut-on lui répondre ? ». Un argument devient un **objet de discussion**, qui peut être attaqué, défendu, renforcé ou abandonné.",
        },
        {
          b: "def",
          titre: "produit et processus",
          t: [
            "Le mot « argument » désigne deux choses. Daniel O'Keefe (1977), spécialiste de la communication, les distingue : l'**argument-produit** est l'ensemble d'énoncés qu'on a devant soi (le texte, le raisonnement écrit) ; l'**argument-processus** est l'échange où l'on s'oppose, où l'on avance des raisons et où l'on y répond (« avoir une argumentation avec quelqu'un »).",
            "La logique formelle classique étudie le produit. L'argumentation formelle étudiée dans ce module tient les deux : elle décrit des produits (arguments structurés), mais pour dire **lesquels tiennent** elle simule le processus (attaques, défenses, dialogues).",
          ],
        },
        {
          b: "h",
          t: "Argument, explication, démonstration",
        },
        {
          b: "p",
          t: "Trois textes se ressemblent par leur forme (« A parce que B ») et diffèrent par leur fonction.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Argument", t: "On veut faire accepter ou rendre plus acceptable une affirmation (la conclusion) qui n'est pas déjà admise, au moyen de raisons qui, elles, le sont davantage." },
            { titre: "Explication", t: "L'affirmation est déjà admise de tous ; on cherche à dire **pourquoi** elle est vraie, par quelle cause. L'explication n'a pas à convaincre que le fait a lieu." },
            { titre: "Démonstration", t: "Les prémisses sont des axiomes ou des résultats déjà démontrés d'un système, et chaque pas suit une règle explicite : la conclusion est certaine, relativement au système." },
          ],
        },
        {
          b: "ex",
          t: [
            "« Le pont est fermé : une crue a emporté une pile. » Si tout le monde sait déjà que le pont est fermé, c'est une **explication**. Si l'on parle à quelqu'un qui compte passer par là, c'est un **argument** (on le convainc que le pont est fermé).",
            "La même phrase peut donc jouer les deux rôles : c'est le contexte (ce que l'interlocuteur accepte déjà) qui tranche.",
          ],
        },
        {
          b: "h",
          t: "Ce qui fait un bon argument",
        },
        {
          b: "def",
          titre: "acceptabilité, pertinence, suffisance",
          t: [
            "Ralph Johnson et Anthony Blair (*Logical Self-Defense*, 1977) jugent un argument selon trois critères (**RSA** ou **ARS**, selon l'ordre où on les cite) : l'**acceptabilité** des prémisses (un critique raisonnable peut-il les admettre ?), leur **pertinence** (soutiennent-elles bien cette conclusion ?) et leur **suffisance** (y en a-t-il assez, et les objections prévisibles ont-elles été prises en compte ?).",
            "Ces critères ne se réduisent pas à la validité déductive : un argument valide peut être mauvais, et un argument non valide peut être bon.",
          ],
        },
        {
          b: "ex",
          t: [
            "**Valide mais mauvais.** « Le journal dit vrai ; donc le journal dit vrai » est valide, mais la prémisse n'est pas plus acceptable que la conclusion : l'argument ne fait avancer personne.",
            "**Non valide mais bon.** « Tous les cygnes observés dans ce lac depuis dix ans sont blancs ; donc le prochain sera blanc » n'est pas valide, mais la conclusion est bien soutenue : le raisonnement est inductif et défaisable.",
          ],
        },
        {
          b: "piege",
          titre: "valide, vrai, acceptable : trois choses distinctes",
          t: "Un argument valide transmet la vérité (si les prémisses sont vraies, la conclusion l'est). Un argument bon, au sens de l'argumentation, transmet de l'**acceptabilité** : il rend la conclusion plus recevable qu'elle ne l'était, pour qui accepte les prémisses. C'est une notion plus faible, relative à un auditoire et à un moment, et plus riche : elle tient compte de la pertinence et de la suffisance.",
        },
      ],
    },
    {
      id: "definitions",
      titre: "Une notion, plusieurs définitions",
      blocs: [
        {
          b: "histoire",
          titre: "1958 : la renaissance",
          t: "Deux livres paraissent la même année et relancent l'étude de l'argumentation, délaissée depuis l'Antiquité : *The Uses of Argument* de Stephen Toulmin et le *Traité de l'argumentation. La nouvelle rhétorique* de Chaïm Perelman et Lucie Olbrechts-Tyteca. Tous deux reprochent à la logique formelle de ne rien dire des raisonnements du droit, de la morale ou de la vie courante. Depuis, le champ est une « nébuleuse » (rhétorique, logique informelle, linguistique, philosophie, informatique). Cette section suit l'article de Raphaël Micheli (2013), qui propose de s'y repérer avec deux critères.",
        },
        {
          b: "def",
          titre: "critère structural et critère pragmatique",
          t: [
            "Selon le **critère structural**, l'argumentation est un agencement d'énoncés : des raisons (données, prémisses) censées rendre acceptable une conclusion (thèse) grâce à un principe de passage (garant, loi de passage, topos). C'est un **produit textuel**.",
            "Selon le **critère pragmatique**, c'est une **activité de communication** : des personnes poursuivent un but (persuader, convaincre, se justifier, résoudre une divergence) et leur échange obéit à des normes.",
            "Les deux critères sont les pôles d'un continuum, non deux camps étanches. Deux questions permettent de situer une définition : suppose-t-elle une forme textuelle particulière ? lui associe-t-elle un but unificateur ?",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Primauté du structural", t: "Toulmin (1958) : donnée, garant, conclusion. Ducrot et Anscombre (*L'argumentation dans la langue*, 1983) : l'argumentation est l'enchaînement de deux segments reliés par « donc » ou « alors » ; l'orientation vers la conclusion est inscrite dans le sens de l'énoncé lui-même." },
            { titre: "Primauté du pragmatique", t: "La tradition rhétorique : Aristote (persuader), Perelman et Olbrechts-Tyteca (provoquer ou accroître l'adhésion à une thèse), Amossy (agir sur l'auditoire par des moyens verbaux). Définir par le but laisse libres les moyens, mais risque d'étendre l'argumentation à tout discours qui cherche à agir." },
            { titre: "Équilibre normatif", t: "La pragma-dialectique de van Eemeren et Grootendorst : activité verbale, sociale et rationnelle qui vise à convaincre un critique raisonnable du bien-fondé d'un point de vue. La logique informelle de Johnson : un noyau illatif (raisons et conclusion) et un niveau dialectique (l'argumentateur répond aux objections)." },
            { titre: "Équilibre descriptif", t: "Christian Plantin : l'argumentation articule deux discours contradictoires autour d'une question. Trois rôles, un trilogue : le **Proposant**, l'**Opposant** et le **Tiers**. On décrit les échanges réels sans y imposer de norme de raisonnabilité." },
          ],
        },
        {
          b: "rem",
          titre: "le tournant dialectique",
          t: "Dans toutes les approches équilibrées, argumenter, c'est gérer un **contre-discours**, réel (échange à plusieurs voix) ou imaginé (un orateur seul qui anticipe les objections). Deux conséquences vont structurer la suite du module : on décrit les types d'arguments par les **questions critiques** qu'on peut leur poser (voir plus bas), et l'on conçoit les sophismes comme des arguments mal employés dans un dialogue, plus que comme de simples formes invalides (voir le chapitre « Dialogue et dialectique »).",
        },
        {
          b: "piege",
          titre: "persuader, convaincre, démontrer",
          t: "Pour Perelman, on **persuade** un auditoire particulier (on agit sur lui) et l'on **convainc** un auditoire universel (on s'adresse à tout être de raison). L'objection de la **rémanence** montre qu'une définition par la persuasion est trop étroite : on continue d'argumenter alors que toute persuasion est improbable, ne serait-ce que pour se justifier ou prendre position. Enfin, une preuve formelle n'est pas une argumentation au sens de cette section : elle n'a ni auditoire ni contre-discours.",
        },
        {
          b: "rem",
          t: "Où se place ce module ? Il étudie des modèles **structurels** (arguments, attaques) soumis à une norme (l'acceptabilité d'un argument se calcule), et il emprunte au pôle dialectique l'idée centrale : un argument est acceptable quand il **résiste** aux attaques, c'est-à-dire quand il se défend.",
        },
      ],
    },
    {
      id: "toulmin",
      titre: "Le garant et le modèle de Toulmin",
      blocs: [
        {
          b: "p",
          t: "« Il pleut, donc prends ton parapluie. » Entre la raison et la conclusion, il y a un pont que personne ne construit à voix haute : « quand il pleut, on a intérêt à avoir un parapluie ». La plupart des arguments de la vie courante laissent ainsi quelque chose dans l'ombre.",
        },
        {
          b: "def",
          titre: "garant",
          t: [
            "Le **garant** (en anglais *warrant*, en français aussi « garantie », « loi de passage », et *topos* chez Ducrot) est la règle générale qui **autorise le passage** des raisons à la conclusion : « d'un fait de telle sorte, on peut tirer une conclusion de telle sorte ».",
            "Quand le garant n'est pas dit, l'argument est **elliptique**. Pour le syllogisme, la tradition appelle cela un enthymème (voir le chapitre « Raisonnements composés » de la syllogistique).",
          ],
        },
        {
          b: "argument",
          premisses: ["p", "p → q"],
          conclusion: "q",
          legende: "Rendre le garant explicite (« si $p$, alors $q$ ») rend l'argument valide : mais on a changé de nature d'argument, et la prémisse ajoutée est exactement ce qui est contestable.",
        },
        {
          b: "rem",
          titre: "le garant est-il une prémisse comme les autres ?",
          t: "Un courant, le **déductivisme**, veut que tout argument se reconstruise en argument déductif valide, en ajoutant les prémisses manquantes. Toulmin répond que le garant n'est pas une prémisse de même rang que les données : c'est une **licence d'inférer** (*inference-licence*), non un fait de plus. Les données sont des faits particuliers, avancés explicitement ; le garant est un principe général, utilisé implicitement, qui rend le passage légitime. Traiter les garants comme des prémisses est commode pour le calcul, mais efface cette différence de statut. En outre, reconstruire à tout prix un argument déductif peut le transformer en un argument plus faible ou en caricature (on retrouve le principe de charité : reconstruire le meilleur argument plausible, non le plus facile à abattre).",
        },
        {
          b: "histoire",
          titre: "Stephen Toulmin (1922-2009)",
          t: "Philosophe britannique, Toulmin publie *The Uses of Argument* en 1958 (seconde édition en 2003). Il y soutient que la logique formelle, calquée sur la géométrie, convient mal aux raisonnements pratiques, mieux décrits sur le modèle de la **jurisprudence** : on avance des données, on invoque des règles, on prévoit des exceptions, on se réfère à des textes. Les logiciens de l'époque l'ont peu suivi. Mais sa grille a profondément marqué les études d'argumentation, l'enseignement de l'écriture argumentative et, plus tard, l'informatique juridique et l'intelligence artificielle. Toulmin, Rieke et Janik en ont fait une version pédagogique (*An Introduction to Reasoning*, 1979).",
        },
        {
          b: "h",
          t: "Les six composantes",
        },
        {
          b: "cartes",
          items: [
            { titre: "Conclusion (claim)", t: "L'assertion qu'on veut faire admettre : le point d'arrivée." },
            { titre: "Donnée (data, grounds)", t: "Les faits particuliers sur lesquels on s'appuie : le point de départ explicite." },
            { titre: "Garant (warrant)", t: "La règle générale qui autorise le passage des données à la conclusion. Hypothétique : « si D, alors en général C »." },
            { titre: "Fondement (backing)", t: "Ce qui soutient le garant lui-même : lois, statistiques, théorie, usage. Il varie selon le domaine." },
            { titre: "Qualificateur (qualifier)", t: "Le mot qui module la force du passage : certainement, probablement, vraisemblablement, sans doute." },
            { titre: "Réfutation (rebuttal)", t: "Les circonstances d'exception où l'autorité du garant cesse : « à moins que… », « sauf si… »." },
          ],
        },
        {
          b: "ex",
          titre: "l'exemple de Toulmin : Harry",
          t: [
            "**Donnée** : Harry est né aux Bermudes.",
            "**Garant** : un homme né aux Bermudes est en général sujet britannique.",
            "**Fondement** : les lois et statuts qui règlent la nationalité britannique.",
            "**Qualificateur** : donc, vraisemblablement,",
            "**Conclusion** : Harry est sujet britannique,",
            "**Réfutation** : à moins que ses deux parents n'aient été étrangers, ou qu'il ait acquis une autre nationalité.",
          ],
        },
        {
          b: "ex",
          titre: "un exemple de la vie courante",
          t: [
            "**Donnée** : de gros nuages noirs s'accumulent à l'ouest.",
            "**Garant** : de tels nuages annoncent en général la pluie.",
            "**Fondement** : l'expérience de la région et les relevés de la station météorologique.",
            "**Qualificateur** : probablement,",
            "**Conclusion** : il pleuvra ce soir,",
            "**Réfutation** : sauf si le vent les chasse vers la mer.",
          ],
        },
        {
          b: "piege",
          titre: "quatre confusions fréquentes",
          t: [
            "**Fondement et donnée.** La donnée est un fait particulier (Harry est né aux Bermudes) ; le fondement appuie une règle générale (la législation sur la nationalité). Le fondement répond à « pourquoi cette règle vaut-elle ? », la donnée à « sur quoi se fonde-t-on ici ? ».",
            "**Réfutation de Toulmin et réfutation de l'adversaire.** Chez Toulmin, la réfutation est un **ensemble de conditions d'exception** prévues par celui qui argumente ; ce n'est pas le contre-argument que l'adversaire a effectivement avancé. Plus loin, « réfutation » désignera autre chose (l'attaque d'une conclusion).",
            "**Qualificateur et probabilité.** Le qualificateur dit la force que le garant confère au passage ; il ne fournit pas un nombre, et il ne dit rien de la vérité de la conclusion hors de ce passage.",
            "**Garant et prémisse majeure.** Dans un syllogisme, la majeure joue un rôle voisin ; mais le garant de Toulmin est un principe d'inférence, pas nécessairement un énoncé quantifié universel : il admet l'exception (« en général »).",
          ],
        },
        {
          b: "def",
          titre: "arguments analytiques et substantiels",
          t: "Toulmin appelle **analytique** un argument dont le fondement du garant contient déjà l'information de la conclusion (le cas des syllogismes ou des calculs : la conclusion ne fait qu'expliciter ce que les données et le garant contiennent), et **substantiel** tout autre argument (on franchit un pas que les données ne contenaient pas : prévision, qualification juridique). Presque tous les arguments pratiques sont substantiels.",
        },
        {
          b: "def",
          titre: "champs d'argumentation",
          t: "Toulmin soutient que la **forme** des arguments (donnée, garant, conclusion) est la même partout, mais que les **critères de qualité** dépendent du **champ** : on ne juge pas un argument de médecin, de juriste, de mathématicien ou de critique d'art avec la même règle. Il refuse donc l'idée d'un étalon unique de validité.",
        },
        {
          b: "rem",
          titre: "Toulmin et les logiques non monotones",
          t: "Le qualificateur et la réfutation décrivent un raisonnement qui peut **perdre** sa conclusion quand une information s'ajoute (« Harry est né aux Bermudes ; mais ses deux parents sont étrangers »). En logique classique, ajouter des prémisses ne retire jamais une conséquence (monotonie). C'est précisément ce que les logiques **non monotones** des années 1980 (la logique des défauts de Reiter, 1980, la circonscription de McCarthy, 1980) ont voulu modéliser, et ce que le chapitre « Les cadres abstraits de Dung » formalise par l'attaque et la défense. Ce que Toulmin appelle réfutation, l'intelligence artificielle l'appellera exception à une règle par défaut.",
        },
      ],
    },
    {
      id: "complexes",
      titre: "Plusieurs raisons : les structures complexes",
      blocs: [
        {
          b: "p",
          t: "Un argument réel est rarement un pas unique. Une donnée peut elle-même être la conclusion d'un autre argument (on applique alors le schéma de Toulmin récursivement), et plusieurs raisons peuvent se combiner. Les manuels (Beardsley 1950, Thomas 1973, puis Freeman) distinguent quatre structures de base.",
        },
        {
          b: "cartes",
          items: [
            { titre: "En série (subordonnée)", t: "Une chaîne : A soutient B, qui soutient C. « Il a plu, donc la route est mouillée, donc elle est glissante, donc ralentis. »" },
            { titre: "Convergente (multiple)", t: "Plusieurs raisons **indépendantes** soutiennent la même conclusion ; chacune suffit, en partie, sans les autres. « Il faut adopter ce plan : il coûte moins cher, et il protège aussi l'environnement. »" },
            { titre: "Liée (coordonnée)", t: "Plusieurs prémisses ne soutiennent la conclusion **qu'ensemble** : sans l'une, l'autre ne dit rien. « Tout mammifère a des poumons ; la baleine est un mammifère ; donc la baleine a des poumons. »" },
            { titre: "Divergente", t: "Une même raison soutient plusieurs conclusions distinctes. « Le chantier est bruyant : on ne peut ni dormir ni travailler à côté. »" },
          ],
        },
        {
          b: "def",
          titre: "le test d'indépendance",
          t: "Pour savoir si des raisons sont **liées** ou **convergentes**, on en retire une par la pensée : la conclusion reste-t-elle soutenue par les autres ? Si oui, les raisons convergent ; si non, elles sont liées. Le test est imparfait, car l'indépendance dépend de l'interprétation, et les analystes ne s'accordent pas toujours.",
        },
        {
          b: "rem",
          titre: "pourquoi cela compte pour la suite",
          t: "La différence a des conséquences sur les attaques. Si l'on attaque une des raisons d'un argument **lié**, toute la conclusion s'effondre ; si l'on attaque une raison d'un argument **convergent**, les autres continuent de la soutenir. Les cadres abstraits du chapitre suivant ne gardent rien de la structure interne des arguments : ils ne distinguent pas ces deux cas. Les cadres à base logique (chapitre « L'argumentation déductive ») les retrouvent.",
        },
      ],
    },
    {
      id: "attaques",
      titre: "Réfuter, saper, couper : les trois attaques",
      blocs: [
        {
          b: "p",
          t: "Argumenter, c'est s'exposer à la contestation. Un **contre-argument** est un argument avancé contre un autre argument. On dit qu'il l'**attaque** quand il remet en cause sa force. Un argument a trois endroits par où l'on peut le prendre : sa conclusion, l'une de ses prémisses, et le lien qui va des prémisses à la conclusion (le garant).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Réfutation (rebut)", t: "On attaque la **conclusion** : on avance une conclusion incompatible. « Le bulletin météo annonce un soir sec : il ne pleuvra pas. »" },
            { titre: "Sape (undermine)", t: "On attaque une **prémisse** (une donnée) : on conteste qu'elle soit vraie ou acceptable. « Ce ne sont pas des nuages, c'est la fumée d'un incendie. »" },
            { titre: "Coupure (undercut)", t: "On attaque le **garant** : on dit que, dans ce cas, le passage ne vaut pas, sans nier la conclusion. « Le vent pousse ces nuages vers la mer : ils n'annoncent pas la pluie ici. »" },
          ],
        },
        {
          b: "p",
          t: "Les termes anglais font référence : *rebutting defeater* et *undercutting defeater* viennent de John Pollock (« Defeasible reasoning », 1987), *undermining* de la littérature sur ASPIC+ (Prakken). Les mots français ne sont pas fixés : on dit aussi « réfutation de la conclusion », « attaque des prémisses », « sape » ou « coupure » pour l'*undercut*. On emploiera ici les trois noms ci-dessus, et l'on garde les termes anglais entre parenthèses.",
        },
        {
          b: "ex",
          titre: "l'exemple de la lumière rouge (Pollock)",
          t: "« Cet objet **paraît** rouge ; donc il est rouge. » Si j'apprends que l'objet est éclairé par une lumière rouge, je ne conclus pas qu'il n'est pas rouge : je perds seulement la raison de le croire, parce que son apparence ne prouve plus rien. C'est une **coupure** : elle n'établit pas la conclusion contraire. Une **réfutation** serait : « un témoin fiable m'assure qu'il est bleu ». Une **sape** : « je ne suis pas sûr qu'il paraisse rouge ; je l'ai mal vu ».",
        },
        {
          b: "thm",
          nom: "la symétrie des attaques",
          t: "Deux arguments dont les conclusions sont contradictoires se **réfutent mutuellement** : la réfutation est typiquement symétrique. La sape et la coupure sont, elles, asymétriques : celui qui attaque une prémisse ou un garant ne se trouve pas, de ce fait, attaqué par l'argument qu'il vise.",
        },
        {
          b: "dung",
          cadre: {
            arguments: ["a", "b", "c", "d"],
            attaques: [
              ["b", "a"],
              ["a", "b"],
              ["c", "a"],
              ["d", "a"],
            ],
          },
          titre: "le soir qui s'annonce pluvieux",
          legende: "a : « il pleuvra ce soir (nuages à l'ouest) » ; b : « il ne pleuvra pas (bulletin météo) » ; c : « le vent chasse les nuages » ; d : « ce n'est pas un nuage, c'est de la fumée ». Les flèches sont les attaques : b et a se réfutent mutuellement, c coupe a, d sape a. Le graphe garde qui attaque qui, et oublie la nature de l'attaque : c'est le prix de l'abstraction (chapitre suivant).",
        },
        {
          b: "piege",
          titre: "attaquer n'est pas vaincre",
          t: "Une attaque rend un argument **contestable**, pas **faux** : le contre-argument peut lui-même être attaqué, et l'on ne sait pas encore qui l'emporte. Dire quels arguments restent debout après tous les échanges est tout l'objet des chapitres suivants.",
        },
        {
          b: "rem",
          titre: "attention aux mots",
          t: "Les termes varient d'un auteur à l'autre : l'*undercut* de Besnard et Hunter est ce qu'on nomme ici une **sape** (voir « L'argumentation déductive »), et certains opposent « réfutation » (conclusions contradictoires, symétrique) à « opposition » (la conclusion contredit une prémisse, asymétrique). Quand tu lis un auteur, vérifie toujours quel mot il met sur quelle attaque.",
        },
      ],
    },
    {
      id: "schemas",
      titre: "Les schémas d'arguments de Walton",
      blocs: [
        {
          b: "p",
          t: "Les arguments se répètent : on invoque un expert, on compare deux cas, on remonte d'une corrélation à une cause, on pèse des conséquences. Peut-on dresser le catalogue de ces formes stéréotypées et dire, pour chacune, quand elle est bonne ? C'est le programme des **schémas d'arguments**, qui prolonge les *lieux* (*topoi*) d'Aristote (voir le chapitre « L'Organon, la dialectique et les sophismes » de la syllogistique) et les « schèmes » de Perelman et Olbrechts-Tyteca.",
        },
        {
          b: "def",
          titre: "schéma d'argument",
          t: "Un **schéma d'argument** (*argumentation scheme*) est une forme stéréotypée d'inférence **présomptive**, composée de **prémisses**, d'une **conclusion** et d'une liste de **questions critiques**. Douglas Walton en a fait la théorie (*Argumentation Schemes for Presumptive Reasoning*, 1996 ; avec Chris Reed et Fabrizio Macagno, *Argumentation Schemes*, 2008, qui recense une soixantaine de schémas). Le chapitre « Les schémas d'argumentation, un par un » les passe en revue un à un, avec leurs questions critiques.",
        },
        {
          b: "def",
          titre: "question critique",
          t: "Une **question critique** est une question que l'interlocuteur peut légitimement poser pour mettre à l'épreuve l'application du schéma à un cas donné. Tant qu'elle n'a pas de réponse satisfaisante, la conclusion n'est que présumée ; une réponse insatisfaisante, ou son absence, affaiblit l'argument.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Opinion d'expert",
              t: "**Prémisses** : la source E est un expert dans le domaine D, qui contient A ; E affirme que A. **Conclusion** : A peut être pris pour vrai (présomptivement). **Questions critiques** : E est-il vraiment un expert (expertise) ? Est-il expert dans le domaine de A (domaine) ? Qu'a-t-il exactement affirmé (opinion) ? Est-il digne de confiance (fiabilité personnelle) ? A est-il compatible avec ce que disent d'autres experts (cohérence) ? Son affirmation s'appuie-t-elle sur des éléments (preuves) ?",
            },
            {
              titre: "Analogie",
              t: "**Prémisses** : le cas C1 ressemble au cas C2 ; A est vrai dans C1. **Conclusion** : A est vrai dans C2. **Questions critiques** : A est-il vraiment vrai dans C1 ? Les ressemblances sont-elles pertinentes ? Y a-t-il des différences pertinentes qui minent la comparaison ? Un autre cas C3, tout aussi semblable à C1, rend-il A faux ?",
            },
            {
              titre: "De la corrélation à la cause",
              t: "**Prémisses** : il y a une corrélation positive entre A et B. **Conclusion** : A cause B. **Questions critiques** : la corrélation est-elle réelle ? Est-elle due au hasard ? Est-ce B qui cause A ? Une troisième cause C produit-elle A et B ?",
            },
            {
              titre: "Conséquences pratiques",
              t: "**Prémisses** : si l'on accomplit A, de bonnes (ou mauvaises) conséquences s'ensuivront vraisemblablement. **Conclusion** : il faut (ou il ne faut pas) accomplir A. **Questions critiques** : les conséquences sont-elles probables ? Sur quelles preuves ? D'autres conséquences, de poids contraire, les compensent-elles ?",
            },
            {
              titre: "Signe",
              t: "**Prémisses** : dans ce cas, A est vrai ; B accompagne en général A (A est un signe de B). **Conclusion** : B est vrai dans ce cas. **Questions critiques** : le signe est-il bien corrélé à ce qu'il signale ? D'autres événements expliquent-ils mieux le signe ?",
            },
            {
              titre: "Exemple",
              t: "**Prémisses** : dans ce cas, l'individu a a la propriété F et aussi G. **Conclusion** : en général, ce qui a F a aussi G. **Questions critiques** : le cas est-il bien tel qu'on le décrit ? Est-il typique ? Soutient-il vraiment la généralisation ? Ses circonstances particulières nuisent-elles à sa portée ?",
            },
          ],
        },
        {
          b: "ex",
          titre: "poser les questions critiques",
          t: [
            "« Le Dr Aït-Ali affirme que ce médicament est sans danger ; donc il est sans danger. » (opinion d'expert).",
            "Question de **domaine** : le Dr Aït-Ali est-il pharmacologue, ou dermatologue qui parle hors de sa spécialité ? Question de **cohérence** : les autres pharmacologues disent-ils la même chose ? Question de **preuves** : s'appuie-t-il sur des essais publiés ?",
            "Si l'on ne peut répondre à aucune, l'argument est faible ; s'il y a de bonnes réponses, il est renforcé.",
          ],
        },
        {
          b: "rem",
          titre: "les questions critiques sont des attaques en puissance",
          t: "Chaque question critique ouvre l'une des trois attaques de la section précédente (Prakken, 2010). Mettre en doute une **prémisse** (« est-il vraiment expert ? ») prépare une **sape**. Invoquer une **exception** (« un autre cas, plus proche, rend A faux ») prépare une **coupure**. Rappeler qu'une autre conclusion est mieux soutenue (« les autres experts disent le contraire ») prépare une **réfutation**. Les schémas fournissent ainsi un répertoire de contre-arguments types : c'est ce qu'exploite le chapitre « L'argumentation déductive » avec ASPIC+.",
        },
        {
          b: "def",
          titre: "raisonnement présomptif, défaisable",
          t: "Un raisonnement est **présomptif** ou **défaisable** quand sa conclusion est acceptée **provisoirement**, jusqu'à preuve du contraire : une information nouvelle peut lui retirer sa force sans que ses prémisses deviennent fausses. La **charge de la preuve** se déplace alors : celui qui propose l'argument a fourni une raison, et c'est à celui qui le conteste de poser la question critique ou d'avancer le contre-argument pertinent ; celui-ci, à son tour, doit pouvoir y répondre quand elle est appuyée.",
        },
        {
          b: "piege",
          titre: "un schéma n'est pas une forme valide",
          t: "Ces schémas ne sont **pas** des formes déductivement valides : les prémisses peuvent être vraies et la conclusion fausse (un expert peut se tromper). Ils ne sont pas non plus des sophismes : « faire appel à un expert » n'est ni bon ni mauvais en soi ; tout dépend des réponses aux questions critiques. L'argument d'autorité devient un sophisme lorsqu'on s'en sert en esquivant ces questions (voir « Dialogue et dialectique »).",
        },
      ],
    },
    {
      id: "bilan",
      titre: "Ce qu'il faut retenir, et la suite",
      blocs: [
        {
          b: "retenir",
          t: [
            "L'argumentation étudie des arguments **en contexte** : produit (le texte) et processus (l'échange). Un bon argument est acceptable, pertinent et suffisant ; il n'est pas seulement valide.",
            "Le **garant** est la règle de passage des données à la conclusion ; Toulmin (1958) y ajoute le fondement, le qualificateur et la réfutation (conditions d'exception).",
            "Les structures complexes se composent en série, par convergence ou par liaison.",
            "Trois attaques : la **réfutation** (conclusion), la **sape** (prémisse), la **coupure** (garant). La première est symétrique, les deux autres ne le sont pas.",
            "Un **schéma de Walton** associe des prémisses, une conclusion et des **questions critiques** ; son raisonnement est présomptif, défaisable.",
            "La définition de l'argumentation oscille entre le critère structural (le produit) et le critère pragmatique (l'activité) ; le tournant dialectique les rapproche.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Chapitre « Les cadres abstraits de Dung »", t: "On oublie la structure interne des arguments et l'on ne garde que le graphe des attaques : qui attaque qui, et qui se défend." },
            { titre: "Chapitre « Les extensions »", t: "Plusieurs façons de dire quels arguments l'emportent : complète, fondée, préférée, stable, semi-stable ; accepter par crédulité ou par scepticisme." },
            { titre: "Chapitre « L'argumentation déductive »", t: "On rouvre la boîte : les arguments sont des supports minimaux et cohérents tirés d'une base de connaissances incohérente (Besnard et Hunter), puis des arguments structurés avec règles défaisables (ASPIC+)." },
            { titre: "Chapitre « Dialogue et dialectique »", t: "Argumenter comme jeu réglé : types de dialogues, dialectique aristotélicienne, logique dialogique de Lorenzen, sophismes comme violation des règles." },
            { titre: "Chapitres pratiques", t: "« Construire un argument » (plan, thèse, enthymème), « Évaluer un argument » (acceptabilité, pertinence, suffisance), « Réfuter et répondre aux objections » et « Les sophismes : les reconnaître, y répondre » appliquent ces notions à l'art d'argumenter." },
          ],
        },
      ],
    },
  ],
  exercices: ([
    qcm("s1", 1, ["argument"], "Dans la distinction d'O'Keefe, qu'est-ce que l'argument-processus ?", [
      o("L'échange où l'on s'oppose et où l'on avance des raisons les uns aux autres.", "C'est le sens de « avoir une argumentation avec quelqu'un » : une activité, non un texte.", true),
      o("L'ensemble des prémisses et de la conclusion écrites sur la page.", "C'est l'argument-produit : le résultat qu'on a sous les yeux."),
      o("Le calcul qui produit la conclusion à partir des prémisses.", "Ce n'est pas la distinction d'O'Keefe : un calcul formel relève de la déduction, pas de l'échange."),
    ]),
    vf("s2", 1, ["argument", "definitions"], "La logique formelle classique étudie surtout l'argument-produit, alors que la théorie de l'argumentation s'intéresse aussi au processus.", true, "Les définitions pragmatiques de l'argumentation (activité de communication, dialogue) rapprochent les deux pôles ; la logique formelle classique étudie le lien entre prémisses et conclusion."),
    qcm("s3", 1, ["explication"], "Tout le monde sait que le métro est en panne ce matin. Quelqu'un dit : « Le métro est en panne parce qu'un câble a brûlé. » Cette phrase est :", [
      o("une explication : le fait est déjà admis, on en donne la cause.", "Ce qui est dit après « parce que » rend compte d'un fait que personne ne conteste.", true),
      o("un argument qui cherche à convaincre que le métro est en panne.", "Personne n'en doute : il n'y a rien à faire admettre."),
      o("une démonstration dans un système formel.", "Il n'y a ni axiomes ni règles explicites : c'est de la causalité ordinaire."),
    ]),
    vf("s4", 1, ["explication"], "Une même phrase de la forme « X parce que Y » peut être un argument dans un contexte et une explication dans un autre.", true, "Tout dépend de ce que l'interlocuteur admet déjà : si X est contesté, Y sert d'argument ; si X est acquis, Y l'explique."),
    qcm("s5", 1, ["toulmin"], "Dans le modèle de Toulmin, quelle composante est la règle générale qui autorise le passage des données à la conclusion ?", [
      o("Le garant.", "C'est lui qui répond à « comment passe-t-on de ces faits à cette conclusion ? ».", true),
      o("La donnée.", "Les données sont les faits particuliers de départ, non la règle."),
      o("Le qualificateur.", "Il module la force du passage (probablement, certainement), il ne l'autorise pas."),
    ]),
    {
      id: "s6",
      niveau: 1,
      notions: ["toulmin"],
      type: "nombre",
      question: "Combien de composantes comporte le schéma complet de Toulmin (conclusion, donnée, garant, fondement, qualificateur, réfutation) ?",
      reponse: 6,
      pourquoi: "Conclusion, donnée, garant, fondement, qualificateur et réfutation : six composantes, dont trois seulement (donnée, garant, conclusion) sont indispensables à un argument minimal.",
    },
    qcm("s7", 1, ["rebut", "undermine", "undercut"], "Une attaque dirigée contre la conclusion d'un argument s'appelle :", [
      o("une réfutation (rebut).", "On avance une conclusion incompatible avec la sienne.", true),
      o("une sape (undermine).", "La sape vise une prémisse, pas la conclusion."),
      o("une coupure (undercut).", "La coupure vise le lien entre les prémisses et la conclusion, sans nier la conclusion."),
    ]),
    qcm("s8", 2, ["explication"], "Qu'est-ce qui distingue le plus nettement une démonstration mathématique d'un argument ordinaire ?", [
      o("Ses prémisses sont des axiomes ou des résultats déjà démontrés, et chaque pas suit une règle explicite.", "Dans une démonstration, rien n'est laissé à l'appréciation de l'auditoire ; dans un argument ordinaire, l'acceptabilité des prémisses est relative à un auditoire.", true),
      o("Elle n'a pas de conclusion.", "Toute démonstration conclut : c'est son but."),
      o("Elle n'utilise que des prémisses fausses.", "Rien de tel : on veut au contraire transmettre la vérité."),
    ]),
    qcm("s9", 2, ["qualite"], "« Cet homme est maire, donc c'est un bon cuisinier. » Quel critère de Johnson et Blair fait d'abord défaut ?", [
      o("La pertinence : être maire ne soutient en rien la conclusion.", "La prémisse est probablement acceptable, mais elle n'a aucun rapport avec la compétence culinaire.", true),
      o("L'acceptabilité : « cet homme est maire » est invraisemblable.", "Rien n'indique que la prémisse soit douteuse ; le défaut est ailleurs."),
      o("La suffisance : il faudrait plus de prémisses.", "Même avec dix prémisses de ce genre, le lien ne serait pas meilleur : c'est un défaut de pertinence avant d'être de suffisance."),
    ]),
    {
      id: "s10",
      niveau: 2,
      notions: ["qualite", "garant"],
      type: "validite",
      premisses: ["p"],
      conclusion: "p",
      explication: "« $p$, donc $p$ » est valide (un argument circulaire l'est) ; ce qui lui manque, c'est l'acceptabilité des prémisses indépendamment de la conclusion.",
    },
    vf("s11", 2, ["qualite"], "Un argument inductif peut être un bon argument bien qu'il ne soit pas déductivement valide.", true, "La qualité d'un argument se mesure à l'acceptabilité, à la pertinence et à la suffisance, pas seulement à la validité. Une induction bien fondée soutient sa conclusion sans la garantir."),
    qcm("s12", 2, ["definitions"], "Qu'est-ce qui distingue une définition « structurale » d'une définition « pragmatique » de l'argumentation ?", [
      o("La première la voit comme un agencement d'énoncés (un produit), la seconde comme une activité de communication ayant un but.", "C'est le critère de Micheli : forme textuelle d'un côté, activité et but de l'autre.", true),
      o("La première concerne la logique formelle, la seconde les mathématiques.", "Les deux critères portent sur la notion d'argumentation, pas sur des disciplines scolaires."),
      o("La première est normative, la seconde descriptive.", "La distinction normatif/descriptif est un autre axe : on peut être structural et normatif, ou pragmatique et descriptif."),
    ]),
    qcm("s13", 2, ["definitions"], "Pour Perelman et Olbrechts-Tyteca, l'argumentation consiste à :", [
      o("provoquer ou accroître l'adhésion des esprits aux thèses qu'on leur présente.", "C'est une définition par le but : l'adhésion.", true),
      o("enchaîner une donnée, un garant et une conclusion.", "C'est la structure proposée par Toulmin."),
      o("dériver des conclusions à partir d'axiomes par des règles explicites.", "C'est la démonstration formelle, pas leur « nouvelle rhétorique »."),
    ]),
    vf("s14", 2, ["definitions"], "La pragma-dialectique de van Eemeren et Grootendorst cherche un équilibre entre le critère structural et le critère pragmatique.", true, "Elle voit l'argumentation comme une activité verbale et rationnelle, soumise à des normes, visant à convaincre un critique raisonnable de l'acceptabilité d'un point de vue au moyen d'énoncés structurés."),
    {
      id: "s15",
      niveau: 2,
      notions: ["definitions"],
      type: "nombre",
      question: "Combien de rôles le modèle dialogal de Plantin distingue-t-il (Proposant, Opposant, …) ?",
      reponse: 3,
      pourquoi: "Le Proposant, l'Opposant et le Tiers : l'argumentation est un trilogue autour d'une question.",
    },
    qcm("s16", 2, ["garant"], "« Le sol est mouillé, donc il a plu. » Quel est le garant implicite ?", [
      o("Quand le sol est mouillé, c'est en général qu'il a plu.", "C'est la règle générale qui autorise le passage de la donnée à la conclusion (et elle est faillible : on a pu arroser).", true),
      o("Il a plu.", "C'est la conclusion, non le garant."),
      o("Le sol est mouillé.", "C'est la donnée, un fait particulier."),
    ]),
    {
      id: "s17",
      niveau: 2,
      notions: ["garant"],
      type: "formaliser",
      phrase: "Si Harry est né aux Bermudes alors il est britannique, et Harry est né aux Bermudes.",
      dictionnaire: { p: "Harry est né aux Bermudes", q: "Harry est britannique" },
      attendue: "(p → q) ∧ p",
    },
    {
      id: "s18",
      niveau: 2,
      notions: ["garant"],
      type: "validite",
      premisses: ["p", "p → q"],
      conclusion: "q",
      explication: "Une fois le garant écrit comme prémisse, l'argument devient un modus ponens : valide.",
    },
    qcm("s19", 2, ["toulmin"], "Dans « Harry est né aux Bermudes ; or un homme né aux Bermudes est en général britannique ; donc, vraisemblablement, Harry est britannique », que représente « vraisemblablement » ?", [
      o("Le qualificateur.", "Il module la force avec laquelle le garant fait passer à la conclusion.", true),
      o("Le fondement.", "Le fondement soutient le garant (par exemple la législation), il n'exprime pas de degré."),
      o("La réfutation.", "La réfutation énumère des cas d'exception (« à moins que… »)."),
    ]),
    qcm("s20", 2, ["toulmin"], "Quel énoncé est un fondement du garant « un homme né aux Bermudes est en général britannique » ?", [
      o("Les lois et statuts qui régissent la nationalité britannique.", "Le fondement répond à « pourquoi ce garant vaut-il ? » : ici, un corpus juridique.", true),
      o("Harry est né aux Bermudes.", "C'est la donnée, un fait particulier."),
      o("À moins que ses deux parents ne soient étrangers.", "C'est la réfutation : une condition d'exception."),
    ]),
    qcm("s21", 2, ["structures"], "« Il faut fermer cette rue : elle est dangereuse pour les enfants, et en plus elle est très bruyante. » Quelle est la structure ?", [
      o("Convergente : deux raisons indépendantes soutiennent la conclusion.", "Si l'on retire l'une, l'autre soutient encore la conclusion.", true),
      o("Liée : les deux raisons ne valent qu'ensemble.", "Le danger suffit à soutenir en partie la conclusion sans le bruit, et inversement."),
      o("En série : la première raison soutient la seconde.", "Il n'y a pas de chaîne : le bruit ne découle pas du danger."),
    ]),
    qcm("s22", 2, ["structures"], "« Tout mammifère a des poumons ; la baleine est un mammifère ; donc la baleine a des poumons. » Cette structure est :", [
      o("liée : chaque prémisse est inutile sans l'autre.", "Sans la seconde, la première ne dit rien de la baleine ; sans la première, la seconde non plus.", true),
      o("convergente : chaque prémisse suffit seule.", "Aucune des deux ne soutient la conclusion seule."),
      o("divergente : une raison soutient plusieurs conclusions.", "Il n'y a qu'une conclusion ici."),
    ]),
    qcm("s23", 2, ["rebut", "undermine", "undercut"], "L'objet paraît rouge, donc il est rouge. On apprend qu'il est éclairé par une lumière rouge. Quelle attaque est-ce ?", [
      o("Une coupure (undercut) : elle ôte au passage sa valeur sans établir que l'objet n'est pas rouge.", "L'apparence cesse d'être un indice fiable ; la conclusion n'est pas niée pour autant.", true),
      o("Une réfutation (rebut).", "La réfutation affirmerait que l'objet n'est pas rouge, ce qu'on n'a pas appris."),
      o("Une sape (undermine).", "La sape nierait que l'objet paraisse rouge : la prémisse n'est pas contestée ici."),
    ]),
    qcm("s24", 2, ["undermine"], "« Ce ne sont pas des nuages noirs, c'est la fumée d'un incendie. » Contre « il va pleuvoir car des nuages noirs approchent », c'est :", [
      o("une sape (undermine) : elle conteste la donnée.", "Elle nie la prémisse « ce sont des nuages noirs ».", true),
      o("une réfutation (rebut).", "Elle ne dit rien de la pluie : elle ne vise pas la conclusion."),
      o("une coupure (undercut).", "La coupure laisse la donnée intacte et conteste le passage."),
    ]),
    qcm("s25", 2, ["walton"], "Un schéma d'argument de Walton se compose de :", [
      o("prémisses, une conclusion et des questions critiques.", "Les questions critiques font partie du schéma : elles disent comment le mettre à l'épreuve.", true),
      o("prémisses et conclusion seulement, comme une règle de déduction.", "Il manque l'élément propre au schéma : ses questions critiques."),
      o("une donnée, un garant et une réfutation.", "C'est (en partie) la structure de Toulmin, non celle de Walton."),
    ]),
    vf("s26", 2, ["walton", "presomptif"], "Les schémas d'arguments de Walton sont des formes d'inférence déductivement valides.", false, "Ils sont présomptifs : les prémisses peuvent être vraies et la conclusion fausse (un expert peut se tromper). Leur force est révisable selon les réponses aux questions critiques."),
    qcm("s27", 2, ["qc"], "Parmi ces questions, laquelle est une question critique de l'argument d'opinion d'expert ?", [
      o("Cette personne est-elle réellement experte dans le domaine concerné ?", "C'est la question d'expertise : elle teste la première prémisse du schéma.", true),
      o("Combien de personnes croient-elles cette affirmation ?", "Elle relève d'un autre schéma (la popularité), non de l'opinion d'expert."),
      o("L'affirmation se déduit-elle des axiomes d'un système formel ?", "On n'attend pas une déduction : le schéma est présomptif."),
    ]),
    vf("s28", 3, ["toulmin"], "Dans le modèle de Toulmin, la « réfutation » désigne le contre-argument que l'adversaire a effectivement avancé.", false, "Chez Toulmin, c'est l'ensemble des conditions d'exception (« à moins que… ») prévues par l'argumentateur, qui limitent l'autorité du garant."),
    vf("s29", 3, ["toulmin-logique"], "Selon Toulmin, les critères de qualité d'un argument sont les mêmes dans tous les champs (droit, médecine, mathématiques).", false, "La forme (donnée, garant, conclusion) est commune, mais les critères d'évaluation dépendent du champ d'argumentation : c'est une thèse centrale de *The Uses of Argument*."),
    qcm("s30", 3, ["toulmin-logique", "presomptif"], "Pourquoi le qualificateur et la réfutation de Toulmin annoncent-ils les logiques non monotones ?", [
      o("Parce que la conclusion peut être perdue quand une information (une exception) s'ajoute aux données.", "En logique classique, ajouter des prémisses ne retire jamais une conséquence ; ici si.", true),
      o("Parce qu'ils rendent l'argument invalide.", "Ils ne parlent pas de validité déductive : ils décrivent un passage défaisable."),
      o("Parce qu'ils interdisent d'employer la négation.", "Rien de tel : la négation intervient librement dans les réfutations."),
    ]),
    qcm("s31", 3, ["structures"], "Dans un argument convergent, que devient la conclusion si l'on réfute l'une des raisons ?", [
      o("Elle reste soutenue par les autres raisons.", "Les raisons sont indépendantes : perdre l'une n'ôte pas l'appui des autres.", true),
      o("Elle s'effondre.", "C'est ce qui arrive dans un argument **lié**, pas dans un argument convergent."),
      o("Elle devient automatiquement fausse.", "Une conclusion n'est jamais rendue fausse par la perte d'une raison ; elle perd seulement un appui."),
    ]),
    qcm("s32", 3, ["structures"], "« Il a plu (A), donc la route est mouillée (B), donc elle est glissante (C), donc ralentis (D). » Cette structure est :", [
      o("en série (subordonnée) : chaque conclusion sert de raison à l'étape suivante.", "B est conclusion de A puis raison de C, et ainsi de suite.", true),
      o("convergente.", "Les raisons ne soutiennent pas la même conclusion indépendamment."),
      o("divergente.", "Une seule raison ne soutient pas ici plusieurs conclusions distinctes."),
    ]),
    qcm("s33", 3, ["rebut", "undermine", "undercut"], "Quelle attaque est typiquement symétrique ?", [
      o("La réfutation : deux arguments aux conclusions contradictoires se réfutent mutuellement.", "Si A conclut $p$ et B conclut non $p$, chacun contredit la conclusion de l'autre.", true),
      o("La sape : attaquer une prémisse est toujours un coup à sens unique.", "Elle est asymétrique : celui qui nie une prémisse n'est pas, pour autant, attaqué par l'argument visé."),
      o("La coupure : le garant et l'attaquant se contestent mutuellement.", "Elle est asymétrique elle aussi : la coupure n'établit pas de conclusion incompatible."),
    ]),
    vf("s34", 3, ["undercut", "rebut"], "Une coupure (undercut) soutient toujours que la conclusion de l'argument attaqué est fausse.", false, "Elle conteste seulement que les raisons avancées soutiennent la conclusion dans ce cas ; la conclusion peut rester vraie, ou rester plausible pour d'autres raisons."),
    qcm("s35", 3, ["qc", "rebut"], "La question critique « un autre expert, tout aussi qualifié, soutient-il le contraire ? » prépare quelle attaque ?", [
      o("Une réfutation : on opposerait une conclusion incompatible.", "L'autre expert fournit un argument concluant le contraire.", true),
      o("Une sape : on nierait la prémisse « E affirme A ».", "On ne nie pas que le premier expert ait parlé."),
      o("Une coupure : on nierait le garant « les experts disent vrai ».", "Ce n'est pas le garant qui est visé, mais la conclusion."),
    ]),
    qcm("s36", 3, ["qc", "undermine"], "La question critique « E est-il vraiment un expert du domaine de A ? » prépare quelle attaque ?", [
      o("Une sape : on met en doute une prémisse (E est expert dans le domaine).", "La question porte sur une prémisse du schéma.", true),
      o("Une réfutation.", "Elle ne propose pas de conclusion contraire."),
      o("Une coupure.", "Elle ne conteste pas le passage mais la prémisse d'expertise."),
    ]),
    vf("s37", 3, ["presomptif"], "Un argument présomptif conserve toute sa force même quand une question critique pertinente reste sans réponse.", false, "Sans réponse satisfaisante, la conclusion cesse d'être solidement présumée : la charge de la preuve revient à celui qui propose l'argument."),
    qcm("s38", 3, ["presomptif"], "Qu'est-ce qui rend un raisonnement défaisable ?", [
      o("Une information nouvelle peut lui retirer sa force sans que ses prémisses initiales soient devenues fausses.", "C'est la non-monotonie : la conclusion était acceptée provisoirement.", true),
      o("Ses prémisses sont toujours fausses.", "Un raisonnement défaisable peut avoir des prémisses vraies."),
      o("Sa conclusion est toujours une tautologie.", "Une tautologie est valide par forme ; rien à défaire."),
    ]),
    qcm("s39", 4, ["toulmin", "toulmin-logique"], "Dans « Les nuages noirs annoncent la pluie ; donc il pleuvra ce soir, sauf si le vent les chasse vers la mer », que représente « sauf si le vent les chasse vers la mer » ?", [
      o("La réfutation de Toulmin : une condition d'exception prévue.", "L'argumentateur anticipe lui-même ce qui ferait tomber le garant.", true),
      o("Une sape de la donnée.", "Les nuages ne sont pas niés."),
      o("Le fondement du garant.", "Le fondement soutient le garant ; ici on en limite la portée."),
    ]),
    qcm("s40", 4, ["undercut", "toulmin"], "Quel lien existe entre la réfutation de Toulmin et la coupure (undercut) ?", [
      o("Une coupure avancée par l'adversaire réalise l'une des exceptions que la réfutation de Toulmin anticipait.", "Elle montre que, dans ce cas, le garant ne s'applique pas : exactement ce que « à moins que… » prévoyait.", true),
      o("Aucun : l'une porte sur la conclusion, l'autre sur les données.", "La réfutation de Toulmin ne porte sur aucune de ces deux composantes mais sur le garant."),
      o("Elles sont identiques : une réfutation de Toulmin est toujours un rebut.", "Un rebut nierait la conclusion ; la réfutation de Toulmin limite le garant."),
    ]),
    qcm("s41", 4, ["walton", "qc", "undercut"], "À quelle attaque correspond la question critique d'une analogie : « y a-t-il des différences pertinentes entre C1 et C2 ? »", [
      o("Une coupure : on soutient que, dans ce cas, la ressemblance ne justifie pas le passage.", "Les différences invalident l'application du garant d'analogie sans nier directement la conclusion.", true),
      o("Une réfutation : on affirme la conclusion contraire.", "La question ne propose pas de conclusion contraire."),
      o("Une sape : on nie une donnée de l'argument.", "Les données (A vrai dans C1, ressemblance) ne sont pas niées."),
    ]),
    qcm("s42", 5, ["undercut", "garant"], "Contre « le thermomètre indique 38,5 °C, donc elle a de la fièvre », on objecte : « ce thermomètre est déréglé ». Cette objection est :", [
      o("une coupure : elle ne nie ni la lecture ni la fièvre, mais la fiabilité du passage de l'une à l'autre.", "Le garant « un thermomètre indique la température » ne vaut plus ici ; la fièvre peut exister quand même, on n'a plus de raison de l'admettre.", true),
      o("une sape : elle nie la prémisse.", "On ne conteste pas que le thermomètre indique 38,5 °C : on conteste que cette indication prouve quelque chose."),
      o("une réfutation : elle affirme qu'elle n'a pas de fièvre.", "Elle n'avance aucune conclusion contraire : elle ôte seulement sa force à l'argument."),
    ]),
    qcm("s43", 5, ["definitions", "toulmin"], "Dans la classification de Micheli, où se situe le modèle de Toulmin ?", [
      o("Du côté de la primauté du structural : il décrit un agencement d'énoncés.", "Donnée, garant, conclusion : c'est un produit textuel, même si Toulmin l'inspire du modèle juridique.", true),
      o("Du côté de la primauté du pragmatique : il définit l'argumentation par son but.", "Le modèle de Toulmin ne définit pas l'argumentation par un but de persuasion."),
      o("Du côté du modèle dialogal : il articule trois rôles.", "Les trois rôles (Proposant, Opposant, Tiers) sont dans le modèle de Plantin."),
    ]),
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
