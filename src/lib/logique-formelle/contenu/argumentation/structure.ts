import type { Chapitre, Exercice } from "../types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[], plusieurs = false): Exercice => ({ id, niveau, notions, type: "qcm", question, options, ...(plusieurs ? { plusieurs: true } : {}) });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

export const structure: Chapitre = {
  id: "structure",
  titre: "La structure d'un argument",
  resume: "Premiers pas : prémisses, conclusion, mots indicateurs et forme standard ; le garant et le modèle de Toulmin (données, garant, fondement, qualificateur, réfutation) ; raisons liées et convergentes ; réfutation, sape et coupure ; les schémas d'arguments de Walton et leurs questions critiques ; les définitions de l'argumentation.",
  notions: [
    { id: "premisses", nom: "Prémisses, conclusion et forme standard" },
    { id: "indicateurs", nom: "Les mots indicateurs et leurs pièges" },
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
    { id: "trois-poles", nom: "Orateur, argument, auditoire" },
    { id: "preuve-argument", nom: "Preuve et argument ; interaction et question argumentative" },
    { id: "contre-discours", nom: "Contre-discours : registres dialogal (polygéré) et dialogique (monogéré)" },
    { id: "cellule", nom: "La cellule argumentative et les limites du schéma de Toulmin" },
    { id: "conceptions", nom: "Conceptions larges et restreintes, téléologiques, normatives et descriptives" },
    { id: "qualificateur", nom: "Que fait « probablement » ? Le qualificateur chez Toulmin et Panis" },
    { id: "critique-deduction", nom: "Toulmin et Panis face à l'idéal déductif ; histoire de la déduction comme modèle" },
    { id: "pollock", nom: "Raisons concluantes et prima facie (Pollock) ; vocabulaire des attaques" },
  ],
  sections: [
    {
      id: "argument",
      titre: "Qu'est-ce qu'un argument ? Premiers pas",
      blocs: [
        {
          b: "p",
          t: "Tu argumentes tous les jours sans y penser. « Prends ton parapluie : la météo annonce de l'orage. » Tu veux faire admettre quelque chose (prendre le parapluie) et tu donnes une raison qui doit y conduire (l'orage annoncé). Ce chapitre ouvre la logique de l'argumentation et ne suppose **aucune** connaissance préalable : cette première section pose le vocabulaire de base, la suite montre comment on analyse, attaque et juge un argument.",
        },
        {
          b: "def",
          titre: "argument, prémisses, conclusion",
          t: [
            "Un **argument** est un ensemble d'énoncés dont l'un, la **conclusion**, est présenté comme soutenu par les autres, les **prémisses**. On dit aussi la **thèse** pour la conclusion, et les **raisons** pour les prémisses.",
            "Deux questions suffisent à les trouver. La conclusion répond à : « que veut-on me faire admettre ? ». Les prémisses répondent à : « pourquoi devrais-je l'admettre ? ».",
            "Mettre un argument en **forme standard**, c'est l'écrire dans un ordre fixe : les prémisses numérotées, l'une sous l'autre, puis un trait, puis la conclusion. En logique, on fait précéder la conclusion du signe $∴$, qui se lit « donc ».",
          ],
        },
        {
          b: "h",
          t: "Repérer la conclusion et les prémisses",
        },
        {
          b: "p",
          t: "Dans un texte, de petits mots signalent le rôle d'une phrase : on les appelle des **indicateurs**. Ce sont des indices précieux, jamais des preuves : c'est le sens qui décide.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ils annoncent une conclusion", t: "« donc », « par conséquent », « c'est pourquoi », « ainsi », « d'où », « voilà pourquoi », « il s'ensuit que », « j'en conclus que », « il faut donc »." },
            { titre: "Ils annoncent une prémisse", t: "« car », « parce que », « puisque », « en effet », « étant donné que », « vu que », « comme » (en tête de phrase), « la preuve, c'est que »." },
            { titre: "Ils ajoutent une prémisse", t: "« or », « de plus », « en outre », « d'ailleurs », « et puis ». « Or » introduit souvent la prémisse qui applique une règle à un cas : « Tout abonné peut emprunter ce livre ; or Lina est abonnée. »" },
            { titre: "Ils annoncent une objection", t: "« certes », « il est vrai que », « on objectera que », « on dira que ». Ce qui suit n'est pas une raison pour la conclusion, mais une raison contre, que l'auteur concède ou va discuter ; le « mais » qui vient ensuite annonce d'ordinaire sa réponse (voir « Construire un argument », section « Prévoir les objections, bâtir le texte »)." },
          ],
        },
        {
          b: "ex",
          titre: "mettre un texte en forme standard, pas à pas",
          t: [
            "Le texte : « Tu ne devrais pas acheter cette voiture d'occasion. Le vendeur refuse de te montrer le carnet d'entretien, et un garagiste de confiance t'a dit que ce modèle casse souvent sa boîte de vitesses. »",
            "**Étape 1 : la conclusion.** Que veut-on me faire admettre ? « Tu ne devrais pas acheter cette voiture. » Aucun « donc » ne l'annonce, et elle vient en premier : c'est fréquent.",
            "**Étape 2 : les prémisses.** Pourquoi devrais-je l'admettre ? Parce que le vendeur cache le carnet, et parce qu'un garagiste signale une faiblesse du modèle : deux raisons.",
            "**Étape 3 : la forme standard.** (1) Le vendeur refuse de montrer le carnet d'entretien. (2) Un garagiste de confiance dit que ce modèle casse souvent sa boîte de vitesses. Un trait. Donc : tu ne devrais pas acheter cette voiture.",
            "**Étape 4 : le contrôle.** On relit avec les indicateurs : « Tu ne devrais pas l'acheter, **car** le vendeur refuse de montrer le carnet **et** un garagiste dit que… ». Le sens est conservé : les rôles sont bien attribués. Essaie l'autre sens : « Le vendeur refuse de montrer le carnet, **donc** un garagiste dit que… » ; c'est absurde, la seconde phrase n'est pas une conclusion.",
          ],
        },
        {
          b: "piege",
          titre: "les indicateurs trompent parfois",
          t: [
            "**« Donc » sans inférence.** Dans « Viens donc ! » ou « Qu'as-tu donc fait ? », « donc » insiste ; il n'annonce aucune conclusion.",
            "**« Parce que » sans argument.** « La route est glissante parce qu'il a gelé » peut **expliquer** un fait que tout le monde constate, au lieu de le prouver (voir plus bas « Argument, explication, démonstration »).",
            "**Un « si… alors » n'est pas un argument.** « S'il gèle cette nuit, la route sera glissante » n'affirme ni qu'il gèlera, ni que la route sera glissante : c'est **un seul** énoncé, conditionnel, qui peut servir de prémisse. L'argument complet ajoute « or il va geler » et conclut « donc la route sera glissante ».",
            "**Pas d'indicateur du tout.** Beaucoup d'arguments n'en ont aucun ; la conclusion peut venir en tête, au milieu, ou rester sous-entendue. Une **question rhétorique** cache souvent une prémisse ou une conclusion : « Qui voudrait d'un maire qui ment ? » veut dire « personne ne voudrait d'un maire qui ment ».",
          ],
        },
        {
          b: "rem",
          titre: "une phrase, plusieurs prémisses",
          t: "Une seule phrase peut affirmer deux choses. « Seuls les abonnés empruntent ce livre » dit que les abonnés peuvent l'emprunter **et** qu'aucun non-abonné ne le peut ; « Tout le monde est venu, sauf Ali » dit que les autres sont venus **et** qu'Ali n'est pas venu. Pour reconstruire un argument, on sépare ces affirmations : souvent, une seule des deux sert. La tradition appelait ces phrases des **exponibles**, parce qu'il faut les « exposer » en plusieurs propositions (voir « Les propositions catégoriques » de la syllogistique, remarque « Exclusives et exceptives, les « exponibles » »).",
        },
        {
          b: "retenir",
          t: [
            "Un argument, ce sont des **prémisses** (les raisons) et une **conclusion** (ce qu'on veut faire admettre). Deux questions les trouvent : « que veut-on me faire admettre ? » et « pourquoi ? ».",
            "Les **indicateurs** (« donc », « car », « puisque », « or »…) aident à repérer les rôles, sans remplacer la lecture du sens.",
            "La **forme standard** : les prémisses numérotées, un trait, la conclusion (précédée de $∴$, « donc »). On la contrôle en relisant avec « car » et « donc ».",
            "Un conditionnel seul, une explication, une simple affirmation ne sont pas des arguments.",
          ],
        },
        {
          b: "h",
          t: "L'argument, vu de l'argumentation",
        },
        {
          b: "p",
          t: "La logique formelle demande surtout si un argument est **valide** : si les prémisses étaient vraies, la conclusion le serait-elle forcément ? C'est l'objet du chapitre « Raisonner, argumenter, valider » de la logique propositionnelle, qui présente aussi la déduction, l'induction et l'abduction. L'argumentation change de point de vue : on ne demande plus seulement « la conclusion découle-t-elle des prémisses ? », mais « que fait cet argument, devant qui, et que peut-on lui répondre ? ». Un argument devient un **objet de discussion**, qui peut être attaqué, défendu, renforcé ou abandonné.",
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
          titre: "les trois questions, pas à pas",
          t: [
            "« Prends ton parapluie : le bulletin météo annonce neuf chances sur dix d'averse cet après-midi, et tu seras dehors de 14 h à 18 h. »",
            "**Acceptabilité** : les prémisses sont-elles recevables ? Le bulletin est une source fiable, et ton emploi du temps, tu le connais : oui.",
            "**Pertinence** : soutiennent-elles la conclusion ? Oui : une averse probable, pendant que tu seras dehors, est exactement ce contre quoi protège un parapluie.",
            "**Suffisance** : suffisent-elles ? Pour une décision qui coûte si peu (porter un parapluie), oui ; pour annuler un mariage en plein air, on en demanderait davantage. Verdict : un bon argument, bien qu'il ne soit pas valide (il peut ne pas pleuvoir). Le chapitre « Évaluer un argument » montre aussi des arguments qui échouent à l'un des trois tests.",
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
        {
          b: "rem",
          titre: "d'où vient « argument »",
          t: "Le mot vient du latin *argumentum*, du verbe *arguo*, « faire briller, éclairer ». Dans ce vocabulaire, Pelletier emploie « raisonnement », « syllogisme » et « argument » comme des synonymes, chacun mettant l'accent sur un aspect : procéder de la raison, arranger des connaissances, éclairer.",
        },
        {
          b: "h",
          t: "Un orateur, un argument, un auditoire",
        },
        {
          b: "def",
          titre: "les trois pôles",
          t: [
            "Toute argumentation met en scène trois pôles. L'**orateur** est la personne qui argumente ; l'**argument** est l'opinion qu'il défend, mise en forme pour convaincre, persuader ou délibérer ; l'**auditoire** est l'ensemble de ceux qu'il veut gagner à cette opinion. Cette triade rappelle celle de la rhétorique d'Aristote (voir « Persuader : rhétorique et nouvelle rhétorique »).",
            "Le but d'un argument est de faire changer l'opinion ou le jugement d'un adversaire, ou de l'amener à agir. Il peut prendre la forme d'un morceau de discours en langue naturelle (dialogue, texte) ou d'une preuve dans un langage formel. Un argument se juge toujours **en fonction d'un auditoire** : le même argument peut convaincre l'un et laisser l'autre froid.",
          ],
        },
        {
          b: "ex",
          titre: "une candidature : deux manières de répondre",
          t: [
            "Une candidate défend sa candidature : « Engagez-moi : j'ai dirigé deux projets semblables. » Ce qui compte n'est pas tant la vérité de ses motifs que le fait de les justifier pour donner du poids à son opinion.",
            "Le recruteur répond de deux façons. « D'autres candidats ont autant d'expérience » : il conteste la **thèse**, en avançant une conclusion rivale. « Ces deux projets étaient bien plus petits » : il conteste **une des raisons**, en la privant de sa force. La candidate peut alors réviser son jugement ou défendre sa thèse par de nouveaux arguments (références, résultats). Remarque : le recruteur n'a pas besoin de montrer qu'elle a menti ; il lui suffit de la priver de ses raisons.",
          ],
        },
        {
          b: "h",
          t: "Preuve, argument, interaction",
        },
        {
          b: "rem",
          titre: "une preuve établit, un argument soutient",
          t: "La différence majeure : une **preuve** justifie sa conclusion ; un **argument** la soutient seulement, et peut être attaqué par d'autres. Les raisons d'un argument peuvent constituer une preuve de nature variée : **déductive** (la conclusion découle nécessairement), **inductive** (généralisation à partir de cas), **analogique** (transfert d'un cas semblable), **abductive** (meilleure explication d'un fait). Seule la première garantit la vérité de la conclusion ; les trois autres sont présomptives et se mettent à l'épreuve par des questions critiques (voir plus bas, et « Évaluer un argument »).",
        },
        {
          b: "def",
          titre: "interaction argumentative et question argumentative",
          t: "Rappel : pour Christian Plantin, l'**interaction argumentative** naît quand des discours répondent de façon opposée à une même **question argumentative** ; sans question commune, il n'y a qu'une juxtaposition de discours. La notion est exposée dans « Dialogue et dialectique », définition « situation argumentative (Plantin) ».",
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
          t: "Deux livres paraissent la même année et relancent l'étude de l'argumentation, délaissée depuis l'Antiquité : *The Uses of Argument* de Stephen Toulmin et le *Traité de l'argumentation. La nouvelle rhétorique* de Chaïm Perelman et Lucie Olbrechts-Tyteca. Tous deux reprochent à la logique formelle de ne rien dire des raisonnements du droit, de la morale ou de la vie courante. Depuis, le champ est une « nébuleuse » (rhétorique, logique informelle, linguistique, philosophie, informatique). Cette section suit l'article de Raphaël Micheli (2013), qui propose de s'y repérer avec deux critères, et le parcours en trois temps qu'il conseille à qui enseigne la matière : partir de l'idée spontanée qu'on se fait de l'argumentation, découvrir qu'il en existe plusieurs définitions savantes, puis comprendre pourquoi leurs désaccords comptent.",
        },
        {
          b: "def",
          titre: "critère structural et critère pragmatique",
          t: [
            "Selon le **critère structural**, l'argumentation est un agencement d'énoncés : des raisons (données, prémisses) censées rendre acceptable une conclusion (thèse) grâce à un principe de passage (garant, loi de passage, topos). C'est un **produit textuel**. Ralph Johnson (2000) appelle cette conception la *structural view* : l'argument y est un texte ou un discours ayant une structure déterminée, une thèse soutenue par une ou plusieurs raisons ; l'activité qui le produit existe, mais elle n'entre pas dans la définition.",
            "Selon le **critère pragmatique**, c'est une **activité de communication** : des personnes poursuivent un but (persuader, convaincre, se justifier, résoudre une divergence) et leur échange obéit à des normes. On lui pose quatre questions : qui sont les participants (les **agents**) ? quels **buts** poursuivent-ils ? quels **effets** cherchent-ils à produire les uns sur les autres ? quelles **normes** règlent le déroulement ? Pour Johnson, une approche pragmatique commence par la question « à quoi sert l'argument ? ».",
            "Les deux critères sont les pôles d'un continuum, non deux camps étanches. Deux questions permettent de situer une définition : suppose-t-elle une forme textuelle particulière ? lui associe-t-elle un but unificateur ?",
            "Christian Plantin dit la même chose avec d'autres mots : il appelle définitions **intra-discursives** celles qui portent sur les formes structurelles du discours, **extra-discursives** celles qui portent sur l'effet perlocutoire attendu. Le partage est le même que structural / pragmatique ; il est utile de le savoir pour lire Plantin.",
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
          b: "def",
          titre: "la définition de van Eemeren, en entier",
          t: [
            "Argumenter est une activité **verbale, sociale et rationnelle** qui vise à augmenter (ou à diminuer) l'acceptabilité d'un point de vue controversé aux yeux d'un auditeur ou d'un lecteur, en avançant un ensemble structuré de propositions censées le justifier (ou le réfuter) devant un **juge rationnel**.",
            "Quatre traits à retenir : **verbale** (on argumente avec des énoncés), **sociale** (on s'adresse à quelqu'un), **rationnelle** (on donne des raisons) et orientée vers un **point de vue controversé** (sans controverse, pas d'argumentation). Le « juge rationnel » est l'idéal de la discussion critique : celui qui n'est sensible qu'à la qualité des raisons. Les quatre stades de cette discussion et ses dix règles sont présentés dans « Dialogue et dialectique », section « Les règles de la discussion critique et les sophismes ».",
          ],
        },
        {
          b: "rem",
          titre: "dire de quelle argumentation on parle",
          t: "Le mot désigne des choses différentes selon les écoles : un texte structuré, une activité de persuasion, un échange réglé, un trait du sens des énoncés. Marianne Doury (2003) en tire une règle de méthode : avant d'analyser un discours, annoncer la conception retenue, sinon on compare des objets qui n'ont de commun que le nom. Quand tu lis « l'argumentation est… », demande-toi d'abord si l'auteur définit par la forme (structural), par le but (pragmatique) ou par les deux.",
        },
        {
          b: "piege",
          titre: "deux manières de se tromper devant la pluralité des définitions",
          t: "(1) **Naturaliser** : adopter une définition comme si elle allait de soi, c'est oublier le débat dont elle est issue et mal la comprendre. (2) **Se perdre dans le relativisme** : énumérer les définitions sans fil conducteur, et conclure que chaque théorie stipule son sens sans qu'aucune se justifie mieux. Le remède tient en un petit nombre de critères (structural, pragmatique) pour situer chaque définition et choisir en connaissance de cause selon ses objectifs et ses données.",
        },
        {
          b: "rem",
          titre: "qui l'emporte, le but ou la forme ?",
          t: "Chez Adam, Toulmin, Dufour, le but existe mais reste **subordonné à la forme** (Adam : viser à intervenir sur les opinions, attitudes, comportements d'un interlocuteur). Chez Perelman et Amossy, c'est l'inverse : le but définit, les moyens restent libres. Les approches « équilibrées » exigent les deux à la fois.",
        },
        {
          b: "rem",
          titre: "une définition par le but : « téléologique »",
          t: "Selon Marc Angenot (2008), les théories rhétoriques définissent la pratique oratoire par une efficacité, c'est-à-dire un résultat recherché : elles sont **téléologiques** (définies par une visée, produire un effet sur autrui). La plus ancienne de ces définitions est celle d'Aristote : la rhétorique est la faculté de considérer, pour chaque question, ce qui est propre à persuader (*Rhétorique*, I, 2, 1355b ; voir « Persuader : rhétorique et nouvelle rhétorique »). Elles sont très peu restrictives sur les moyens : aucune contrainte de mise en texte (pas besoin du triplet donnée-garant-conclusion), seulement une restriction de système sémiotique (moyens verbaux, ce qui semble exclure l'image). « Minorer » le critère structural ne veut pas dire ignorer les techniques : Perelman dresse un immense inventaire raisonné des types d'arguments, Amossy étudie les schèmes argumentatifs, l'ethos et le pathos ; ces moyens n'entrent simplement pas dans la définition.",
        },
        {
          b: "rem",
          titre: "l'argumentativisme généralisé",
          t: "Définir l'argumentation par un éventail de buts l'étend à tout le discours : pour Amossy, elle est inscrite dans le discours même et le déborde de toutes parts, bien au-delà de la parole dont la visée affichée est de persuader. Cette tendance, où l'argumentation est consubstantielle au discours, est l'**argumentativisme généralisé** ; elle rejoint Ducrot par un autre chemin (le sens des énoncés, voir « Persuader : rhétorique et nouvelle rhétorique »). Plantin la combat en proposant de réduire méthodologiquement le champ.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Conceptions larges", t: "Ducrot : tout énoncé est orienté vers une conclusion. Amossy et Grize : toute parole vise un effet." },
            { titre: "Conceptions restreintes", t: "Plantin : il faut une situation de confrontation à trois rôles (Proposant, Opposant, Tiers). Toulmin et Adam : il faut un agencement donnée-garant-conclusion." },
            { titre: "L'enjeu", t: "Une définition trop large rend le concept inutilisable (rien ne s'oppose à l'argumentation) ; une définition trop étroite exclut des pratiques argumentatives réelles." },
          ],
        },
        {
          b: "rem",
          titre: "normatif ou descriptif",
          t: "La pragma-dialectique et la logique informelle sont **normatives** : elles fournissent des critères pour juger si une argumentation est plus ou moins « raisonnable ». Une approche **descriptive** se borne à décrire comment les locuteurs gèrent leur désaccord, sans règle pour décider s'il est bien conduit (c'est la posture de Plantin). Le niveau dialectique de Johnson contient les **obligations** de l'arguant : anticiper et traiter les objections et les positions rivales. L'opposition normatif / descriptif est un autre axe que structural / pragmatique : on peut être normatif dans l'un ou l'autre.",
        },
        {
          b: "rem",
          titre: "argumenter sans vouloir persuader",
          t: "Chez Plantin, ce qui fait l'argumentation n'est pas un résultat à obtenir (persuader, faire adhérer) mais la **confrontation réglée** de deux discours, chacun répondant à l'autre : l'activité n'a pas de finalité externe. Deux avocats, ou deux chercheurs, peuvent argumenter à fond en sachant qu'aucun ne cédera, et en s'adressant en réalité à un tiers. C'est l'écart principal avec les définitions rhétoriques.",
        },
        {
          b: "rem",
          titre: "décrire ou juger ?",
          t: "Question laissée ouverte : l'analyste doit-il évaluer le caractère raisonnable des argumentations qu'il étudie, et selon quelles normes ? Une analyse descriptive (Plantin, Angenot, Doury) rend compte de ce que font les locuteurs ; une analyse normative (van Eemeren et Grootendorst, Johnson et Blair) juge selon des critères (acceptabilité, pertinence, suffisance ; règles de la discussion critique). Le chapitre « Évaluer un argument » prend le parti normatif, avec la conscience que les normes elles-mêmes se discutent.",
        },
        {
          b: "rem",
          titre: "le tournant dialectique",
          t: "Dans toutes les approches équilibrées, argumenter, c'est gérer un **contre-discours** : un discours qui défend un autre point de vue sur la même question, ou le même point de vue à l'aide d'autres raisons. Il peut être réellement tenu par quelqu'un d'autre : c'est le registre **dialogal** (plusieurs voix, on dit aussi **polygéré**). Il peut aussi être imaginé et mis en scène par un orateur seul : c'est le registre **dialogique** (une seule voix gère les deux, on dit **monogéré**), comme dans « On me dira que c'est trop cher. Je réponds que… ». Dans les deux cas, l'articulation discours / contre-discours est définitoire. Deux conséquences vont structurer la suite du module : on décrit les types d'arguments par les **questions critiques** qu'on peut leur poser (voir plus bas), et l'on conçoit les sophismes comme des arguments mal employés dans un dialogue, plus que comme de simples formes invalides (voir le chapitre « Dialogue et dialectique »).",
        },
        {
          b: "piege",
          titre: "persuader, convaincre, démontrer",
          t: "Pour Perelman, on **persuade** un auditoire particulier (on agit sur lui) et l'on **convainc** un auditoire universel (on s'adresse à tout être de raison). L'objection de la **rémanence** montre qu'une définition par la persuasion est trop étroite : on continue d'argumenter alors que toute persuasion est improbable, ne serait-ce que pour se justifier ou prendre position. Enfin, une preuve formelle n'est pas une argumentation au sens de cette section : elle n'a ni auditoire ni contre-discours.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Angenot : se justifier, se situer", t: "Marc Angenot (*Dialogue de sourds. Traité de rhétorique antilogique*, 2008) soutient que l'argumentation poursuit deux buts **logiquement antérieurs** à tout espoir de persuader : se justifier et se situer par rapport au point de vue d'autrui. Preuve par la rémanence : deux camps irréconciliables continuent de plaider." },
            { titre: "Wolff : un autre partage", t: "Dans sa lecture d'Aristote, **convaincre** désigne l'effet de la dialectique (obtenir l'assentiment d'un partenaire par ses propres concessions), **persuader** celui de la rhétorique (agir sur un auditoire qui décide), **démontrer** celui de la science. Ce n'est pas le partage de Perelman (persuader un auditoire particulier, convaincre un auditoire universel)." },
            { titre: "Panis : pourquoi « démonstration »", t: "Le mot « argumentation » couvre à la fois les discours qui convainquent par des raisons (ce que les savants appellent démonstration) et ceux qui persuadent par l'affectif (distinction de Grize). Il laisserait croire à un défaut, puisque, pour le mathématicien, une argumentation est une démonstration qui a mal tourné. Inversement, la démonstration n'est pas seulement la chaîne de conséquences d'axiomes : elle peut prendre la forme d'un dialogue. D'où le choix de « démonstration dialectique »." },
          ],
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
            "Quand le garant n'est pas dit, l'argument est **elliptique**. Pour le syllogisme, la tradition appelle cela un enthymème (voir le chapitre « Raisonnements composés » de la syllogistique) ; la manière de rétablir une prémisse tue sans trahir l'auteur est expliquée dans « Construire un argument », section « Ce qu'on ne dit pas : prémisses implicites et enthymème ».",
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
          b: "rem",
          titre: "le garant comme majeure modérée (lecture de Panis)",
          t: "Panis lit la garantie de Toulmin comme une **majeure affaiblie** : non plus « tout A est B », mais « en général, A est B » (une garantie quasi certaine). Le schéma intègre ainsi déductions et raisonnements risqués, et le qualificateur hérite la force des prémisses (« presque sûrement »). Précision à garder : Toulmin lui-même refuse de traiter le garant comme une prémisse de même rang (voir la remarque précédente).",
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
          b: "def",
          titre: "la cellule argumentative",
          t: "Trois auteurs ont retenu de Toulmin le même noyau à trois termes. Plantin le nomme **cellule argumentative** (1990) ; Michel Dufour y voit ce qui distingue le registre argumentatif d'un texte qui ne l'est pas (prémisse, inférence, conclusion) ; Jean-Michel Adam en fait le noyau de la séquence argumentative (donnée, loi de passage, assertion conclusive). Les trois autres composantes (fondement, qualificateur, réfutation) sont des enrichissements facultatifs. Exemple : « Il pleut (donnée) ; quand il pleut, on prend un parapluie (loi de passage) ; prends ton parapluie (conclusion). » Adam a exploité ce schéma dans une linguistique du texte : la séquence argumentative peut se déployer dans l'ordre **progressif** (raisons puis conclusion) ou **régressif** (conclusion puis raisons ; voir « Construire un argument », l'ordre des raisons).",
        },
        {
          b: "rem",
          titre: "layout : un agencement, pas une marche à suivre",
          t: "Toulmin parle du *layout* d'un argument (en français agencement, disposition, présentation), d'où l'expression « schéma de Toulmin ». Le mot rappelle qu'il décrit comment les énoncés s'ordonnent plus que comment on doit les enchaîner.",
        },
        {
          b: "rem",
          titre: "trois questions que le schéma laisse ouvertes",
          t: [
            "**Les unités.** Une donnée peut être un mot, une phrase, un paragraphe ; le schéma ne dit pas comment repérer chaque composante dans la matière langagière (propositions, phrases simples ou complexes, phrases périodiques).",
            "**La linéarité.** Un texte réel ne suit pas l'ordre donnée-garant-conclusion : on peut conclure d'abord (ordre régressif), ou en dernier (ordre progressif).",
            "**La complexité.** Plusieurs prémisses peuvent soutenir une conclusion, ou une prémisse être elle-même appuyée par un autre argument : voir la section suivante. Toulmin ne se plaçait pas sur ce terrain ; il dialoguait avec les logiciens de son temps, qu'il jugeait trop formels.",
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
          b: "rem",
          titre: "que fait « probablement » ?",
          t: [
            "Chez Toulmin, dire « S est probablement p » ou « je ferai probablement A », c'est **affirmer en s'entourant de précautions**, non annoncer qu'on est provisoirement disposé à affirmer que p. Le qualificateur est une valeur intermédiaire de langage : il couvre le locuteur contre les abus et les malentendus, et contre certaines conséquences de l'échec. Un énoncé de probabilité est une assertion nuancée, non un simple calcul ; et « il est probable que P », en usage courant, prend déjà parti pour P tout en tempérant l'engagement. Le « probable » du langage courant n'est pas celui des mathématiques : Panis rapproche le premier de la plus grande vérisimilitude, le second de la vérisimilitude (l'absence de réfutation) ou de la simple possibilité.",
            "Une objection de Toulmin : « je ferai x » ou « je promets de faire x » nous engage sans réserve ; il faut dire « probablement » pour tenir compte des obstacles. Réponse de Panis : on n'emploie « probablement » que lorsqu'on a conscience d'obstacles précis, ou qu'on discerne mal ses intentions futures ; la locution ne renvoie pas à **tous** les obstacles possibles. D'ailleurs, quand on échoue à tenir la promesse la plus ferme pour des raisons extérieures, on est généralement excusé, comme si l'éventualité de circonstances malheureuses était implicitement admise.",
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
          t: "Toulmin soutient que la **forme** des arguments (donnée, garant, conclusion) est la même partout, mais que les **critères de qualité** dépendent du **champ** : on ne juge pas un argument de médecin, de juriste, de mathématicien ou de critique d'art avec la même règle. Il refuse donc l'idée d'un étalon unique de validité. Le vocabulaire : ce qui ne varie pas avec le champ est *field-invariant* (la forme de l'agencement), ce qui en dépend est *field-dependent* (les critères d'évaluation).",
        },
        {
          b: "rem",
          titre: "qu'est-ce qui fait un champ ?",
          t: "Habermas objecte à Toulmin que les critères qui distinguent un champ d'un autre ne sont pas explicités : sont-ils sociologiques ou logiques ? Une division sociale (droit, médecine, politique) ne convient pas, car une même sphère mêle des énoncés descriptifs et des énoncés normatifs. Si les critères sont logiques, les champs se différencient par les **prétentions à la validité** (fait, norme, goût : voir « Construire un argument »). Panis en conclut que la prétention à la validité approfondit le champ d'argumentation, tout en laissant à Toulmin sa terminologie.",
        },
        {
          b: "rem",
          titre: "Toulmin et les logiques non monotones",
          t: "Le qualificateur et la réfutation décrivent un raisonnement qui peut **perdre** sa conclusion quand une information s'ajoute (« Harry est né aux Bermudes ; mais ses deux parents sont étrangers »). En logique classique, ajouter des prémisses ne retire jamais une conséquence (monotonie). C'est précisément ce que les logiques **non monotones** des années 1980 (la logique des défauts de Reiter, 1980, la circonscription de McCarthy, 1980) ont voulu modéliser, et ce que le chapitre « Les cadres abstraits de Dung » formalise par l'attaque et la défense. Ce que Toulmin appelle réfutation, l'intelligence artificielle l'appellera exception à une règle par défaut.",
        },
      ],
    },
    {
      id: "deduction",
      titre: "La déduction est-elle toute la logique ? Toulmin, Blanché, Panis",
      blocs: [
        {
          b: "p",
          t: "Le modèle de Toulmin est né d'une querelle : celle d'un philosophe qui trouve la logique formelle trop étroite pour dire comment on raisonne en droit, en science ou en médecine. Cette section rassemble les reproches de Toulmin, la réponse nuancée de S. Panis, et le contexte historique qui a fait de la déduction le modèle de tout raisonnement.",
        },
        {
          b: "h",
          t: "Ce que Toulmin reproche aux logiciens",
        },
        {
          b: "liste",
          items: [
            "**Un titre refusé.** Les logiciens refusent le titre de conclusion « nécessaire » ou d'argument « valide » à des arguments que les praticiens des sciences acceptent. Ils ont élevé en normes universelles les critères **analytiques**, les plus rigoureux, au détriment de normes plus accessibles et mieux adaptées à chaque domaine (historiographie, biologie).",
            "**Une superstition.** Croire que la vérité ou la validité d'un énoncé sont indépendantes des circonstances de son énonciation n'est vrai qu'en mathématiques pures. Le concept de connaissance n'est pas de cette nature.",
            "**Deux questions confondues.** Quelles normes sont les plus strictes ? Lesquelles sont pertinentes pour tel champ ? Les logiciens ont privilégié la première : des discours non analytiques (histoire, biologie) paraissent alors défaillants à tort.",
            "**Le cas des prédictions.** Un argument prédictif ne peut répondre aux critères analytiques sans cesser d'être prédictif : une prédiction n'est pas contenue dans ses données. Ce n'est pas un défaut, c'est sa fonction.",
            "**Un idéal irréalisable.** On ne voit de défauts qu'en comparant à un idéal philosophique inatteignable. Il faut chercher à quelle valeur les arguments des scientifiques, des moralistes, des critiques d'art et des théologiens peuvent raisonnablement prétendre.",
          ],
        },
        {
          b: "rem",
          titre: "une logique générale est-elle possible ?",
          t: "Toulmin se demande si l'on peut exposer et critiquer les arguments de façon indépendante du champ, avec des catégories logiques aussi indépendantes du champ que leur **force**. Il distingue la force des arguments (indépendante du champ) et les critères d'évaluation (dépendants du champ). Panis soutient qu'un critère formel général, la préférence entre positions (voir « Justifier une thèse : de la preuve à la démonstration dialectique »), peut valoir dans tous les champs, tout en se déclinant selon la nature des problèmes.",
        },
        {
          b: "h",
          t: "Ce que répond Panis",
        },
        {
          b: "rem",
          titre: "une critique reconnue mais secondaire",
          t: "Panis reconnaît la critique de Toulmin (seuls les syllogismes analytiques ont une validité assimilable à la validité formelle, donc la validité reste hors d'atteinte pour les arguments substantiels), mais la tient pour **secondaire** : sa propre question est de savoir si la déduction, **même dans son champ propre**, fonde de façon absolue. Son **argument d'inclusion** : respecter les principes de non-contradiction, d'identité et du tiers exclu n'oblige pas à tout déduire (les axiomes d'un système les respectent, mais ne se déduisent pas les uns des autres : ils sont **indépendants**, ni l'un n'entraîne l'autre, ni il ne l'exclut ; voir « Saccheri et l'indépendance de deux propositions » dans « Port-Royal, Leibniz et Boole » de la syllogistique). La déduction suppose donc davantage que ces trois principes : critiquer la déduction ne remet pas ces principes en cause.",
        },
        {
          b: "def",
          titre: "logique au sens large (Blanché)",
          t: "Pour Robert Blanché (*Raison et discours*, 1967), la vocation traditionnelle de la logique est de déterminer les **opérations légitimes de la pensée** : science du raisonnement au sens large (inférences, combinaisons d'inférences, tout raisonnement valide), et non de la seule déduction. C'est ce sens large que la section suivante appelle à rouvrir.",
        },
        {
          b: "histoire",
          titre: "comment la déduction est devenue le modèle de la démonstration",
          t: [
            "Depuis Aristote, la logique, comme théorie de la démonstration, s'est concentrée sur la déduction. Elle a imposé qu'une justification acceptable soit une chaîne de propositions reliées par des règles nécessaires, à partir de prémisses admises ; les *Éléments* d'Euclide en sont le modèle. Le poids de ce modèle est tel que « déduction » tend à se confondre avec « démonstration », puis avec « logique » et « raisonnement » tout court.",
            "Blanché note que *more geometrico* (à la manière des géomètres) est devenu *more logico*. Descartes (l'ordre des raisons, du simple au composé, dans le *Discours de la méthode*), Arnauld et Nicole (*La Logique ou l'Art de penser*, 1662), Pascal (*De l'esprit géométrique*) puis, au XXᵉ siècle, Hilbert (1922) ont tenté d'étendre à toute la pensée le modèle déductif de la géométrie. Hobbes fait exception : sa raison est un calcul (additionner, soustraire), plus proche de l'arithmétique que de la géométrie. Pour Panis, cette extension est non seulement abusive, mais elle **surestime** la déduction : on a cru qu'elle pouvait départager des thèses, alors qu'elle organise et vérifie la cohérence.",
            "La *Logique* de Port-Royal (quatre parties : concevoir, juger, raisonner, ordonner ou méthode, 1662, édition augmentée de 1664) est l'ouvrage classique qui présente la logique comme un **art de penser** ; Panis la prend pour modèle, sans prétendre la remplacer : la déduction reste indispensable. Voir « Port-Royal, Leibniz et Boole » (logique « Syllogistique ») et, pour la méthode des géomètres, « Raisonnements mathématiques » (logique des prédicats).",
          ],
        },
        {
          b: "rem",
          titre: "un code à deux valeurs suffit",
          t: "La déduction n'exige qu'un **code à deux valeurs** exclusives et exhaustives (« soit l'une, soit l'autre ; si l'une, alors pas l'autre »). Vrai / faux n'en est qu'un usage paradigmatique, remplaçable par oui / non, 0 / 1 ou « meilleur que / non meilleur que » ; les règles restent les mêmes. Panis en conclut que déduction et démonstration dialectique n'ont pas forcément des codes différents. Précision : cela vaut pour la logique classique bivalente, pas pour les logiques multivaluées ni intuitionnistes (voir les logiques « Logiques multivaluées » et « Logique intuitionniste »).",
        },
        {
          b: "rem",
          titre: "le statut des règles qui s'ajoutent à la déduction",
          t: "Les règles qu'on ajoute à la déduction sont-elles de vraies règles de démonstration, ou n'ont-elles qu'un rôle didactique et rhétorique ? Dérivent-elles de la déduction, ou reposent-elles sur d'autres prémisses, d'où le choix entre une pluralité de logiques indépendantes et une rationalité unique encore à découvrir ? Blanché distingue les nouvelles logiques « alternatives » (qui remplacent l'ancienne pour certains usages) et « englobantes » (dont l'ancienne n'est qu'un cas, comme la géométrie euclidienne par rapport à une géométrie générale). Toulmin oppose deux modèles de la forme logique : le modèle mathématique (une figure, comme un triangle) et le modèle juridique (un argument « en bonne et due forme », au sens d'une procédure).",
        },
        {
          b: "retenir",
          t: [
            "Toulmin reproche aux logiciens d'avoir fait des critères analytiques la norme universelle : les arguments prédictifs, par exemple, ne peuvent pas y répondre sans cesser d'être prédictifs.",
            "Panis tient cette critique pour secondaire et demande si la déduction fonde de façon absolue, même dans son champ ; respecter la non-contradiction n'oblige pas à tout déduire.",
            "Historiquement, la déduction est devenue le modèle de toute démonstration (more geometrico, puis more logico) ; Hobbes fait exception.",
            "La déduction n'exige qu'un code à deux valeurs exclusives, pas forcément « vrai / faux ».",
          ],
        },
      ],
    },
    {
      id: "complexes",
      titre: "Plusieurs raisons : les structures complexes",
      blocs: [
        {
          b: "p",
          t: "Un argument réel est rarement un pas unique. Une donnée peut elle-même être la conclusion d'un autre argument (on applique alors le schéma de Toulmin récursivement), et plusieurs raisons peuvent se combiner. Les manuels (Beardsley 1950, Thomas 1973, puis Freeman) distinguent quatre structures de base. L'analyse des structures complexes (multiples, coordonnées, subordonnées) a été développée par Francisca Snoeck Henkemans (1997), pour reconstruire l'argumentation d'un locuteur dans la discussion critique de la pragma-dialectique.",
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
          b: "rem",
          titre: "une image pour s'en souvenir",
          t: "Des raisons **convergentes** sont comme plusieurs amarres qui retiennent chacune le même bateau : si l'une casse, les autres tiennent encore. Des raisons **liées** sont comme les deux montants d'une échelle : l'un sans l'autre ne porte personne.",
        },
        {
          b: "def",
          titre: "le test d'indépendance",
          t: "Pour savoir si des raisons sont **liées** ou **convergentes**, on en retire une par la pensée : la conclusion reste-t-elle soutenue par les autres ? Si oui, les raisons convergent ; si non, elles sont liées. Le test est imparfait, car l'indépendance dépend de l'interprétation, et les analystes ne s'accordent pas toujours.",
        },
        {
          b: "ex",
          titre: "le test du retrait, pas à pas",
          t: [
            "« Tu devrais prendre le vélo : il fait beau, et la rue est fermée aux voitures. » Retire « il fait beau » : la rue fermée reste une raison de prendre le vélo. Retire l'autre : le beau temps en reste une aussi. Chaque raison soutient seule, en partie, la conclusion : elles sont **convergentes**.",
            "« Tout abonné peut emprunter ce livre ; or Lina est abonnée ; donc Lina peut l'emprunter. » Retire la première prémisse : savoir que Lina est abonnée ne dit rien de ce livre. Retire la seconde : la règle ne dit rien de Lina. Aucune ne soutient la conclusion sans l'autre : elles sont **liées**.",
          ],
        },
        {
          b: "piege",
          titre: "le mot « et » ne décide pas",
          t: "Deux raisons reliées par « et » peuvent être convergentes (le beau temps **et** la rue fermée) ou liées (la règle **et** le cas de Lina) ; deux phrases séparées par un point peuvent être liées. Le test porte sur le **soutien**, pas sur la grammaire. Autre piège : empiler des raisons liées ne rend pas un argument plus solide, mais plus fragile, puisqu'il suffit d'en faire tomber une.",
        },
        {
          b: "rem",
          titre: "pourquoi cela compte pour la suite",
          t: "La différence a des conséquences sur les attaques. Si l'on attaque une des raisons d'un argument **lié**, toute la conclusion s'effondre ; si l'on attaque une raison d'un argument **convergent**, les autres continuent de la soutenir. Les cadres abstraits de Dung (chapitre « Les cadres abstraits de Dung ») ne gardent rien de la structure interne des arguments : ils ne distinguent pas ces deux cas. Les cadres à base logique (chapitre « L'argumentation déductive ») les retrouvent. Pour **dessiner** ces structures sur un texte réel (numéroter les énoncés, noter « + » les raisons liées), voir « Construire un argument », section « Organiser : l'ordre des raisons et le schéma ».",
        },
        {
          b: "retenir",
          t: [
            "En **série**, une conclusion devient la raison de l'étape suivante ; une chaîne n'est pas plus solide que son maillon le plus faible.",
            "Des raisons **convergentes** soutiennent chacune la conclusion ; des raisons **liées** ne la soutiennent qu'ensemble.",
            "Le **test du retrait** les distingue : on retire une raison par la pensée et l'on regarde si les autres soutiennent encore la conclusion.",
            "Attaquer une raison liée fait tomber tout le groupe ; attaquer une raison convergente laisse les autres debout.",
          ],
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
          b: "rem",
          titre: "chez Pollock, seules les raisons prima facie s'attaquent",
          t: "John Pollock distingue les raisons **concluantes** (un schéma d'inférence valide, qu'on ne conteste jamais) des raisons **prima facie** (qui valent tant qu'aucune raison contraire n'apparaît). Seules les secondes sont attaquables, de deux manières : on leur oppose une raison contraire (**réfutation** : conclusions contradictoires) ou l'on avance une raison qui supprime le lien entre elles et leur conclusion (**coupure**, *undercut*).",
        },
        {
          b: "ex",
          titre: "Titi : une attaque à sens unique",
          t: [
            "Argument B : « Titi est un oiseau et Titi n'est pas un pingouin ; donc Titi vole. » Argument A : « Titi porte un smoking et nage sous la glace ; donc Titi est un pingouin. »",
            "La conclusion de A contredit la prémisse « Titi n'est pas un pingouin » de B : A attaque B (c'est une sape). Mais B n'attaque pas A : la conclusion « Titi vole » ne contredit rien dans A. L'attaque est **asymétrique**, à la différence d'une réfutation entre conclusions contradictoires.",
          ],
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
          legende: "a : « il pleuvra ce soir (nuages à l'ouest) » ; b : « il ne pleuvra pas (bulletin météo) » ; c : « le vent chasse les nuages » ; d : « ce n'est pas un nuage, c'est de la fumée ». Les flèches sont les attaques : b et a se réfutent mutuellement, c coupe a, d sape a. Le graphe garde qui attaque qui, et oublie la nature de l'attaque : c'est le prix de l'abstraction (chapitre « Les cadres abstraits de Dung »).",
        },
        {
          b: "piege",
          titre: "attaquer n'est pas vaincre",
          t: "Une attaque rend un argument **contestable**, pas **faux** : le contre-argument peut lui-même être attaqué, et l'on ne sait pas encore qui l'emporte. Dire quels arguments restent debout après tous les échanges est tout l'objet des chapitres « Les cadres abstraits de Dung » et « Les extensions ».",
        },
        {
          b: "rem",
          titre: "attention aux mots",
          t: "Les termes varient d'un auteur à l'autre : l'*undercut* de Besnard et Hunter est ce qu'on nomme ici une **sape** (voir « L'argumentation déductive »), et certains opposent « réfutation » (conclusions contradictoires, symétrique) à « opposition » (la conclusion contredit une prémisse, asymétrique). Quand tu lis un auteur, vérifie toujours quel mot il met sur quelle attaque. D'après la synthèse de Raddaoui, une même attaque porte plusieurs noms. Conclusions contradictoires (relation symétrique) : « désaccord » (Simari et Loui), *reductio ad absurdum attack* (Dung), « réfutation » (Amgoud et Cayrol), *rebuttal* (Pollock, Besnard et Hunter, ASPIC+). Attaque d'une prémisse ou d'un élément du support (relation asymétrique) : « contradiction » (Simari et Loui), *ground attack* (Dung), « attaque » (Amgoud et Cayrol), *undercut* (Besnard et Hunter), « sape » (ici). Lis toujours la définition formelle avant de te fier au mot.",
        },
      ],
    },
    {
      id: "schemas",
      titre: "Les schémas d'arguments de Walton",
      blocs: [
        {
          b: "p",
          t: "Les arguments se répètent : on invoque un expert, on compare deux cas, on remonte d'une corrélation à une cause, on pèse des conséquences. Une image aide à saisir l'idée : un schéma est un **moule** d'argument qu'on retrouve partout, et ses questions critiques sont la **liste de contrôle** qu'on parcourt avant de s'y fier, comme un pilote avant le décollage ; tant qu'aucun point ne révèle de problème, on peut partir, et si l'un échoue, on reste au sol. Peut-on dresser le catalogue de ces formes stéréotypées et dire, pour chacune, quand elle est bonne ? C'est le programme des **schémas d'arguments**, qui prolonge les *lieux* (*topoi*) d'Aristote (voir les chapitres « L'Organon, la dialectique et les sophismes » et « Les lieux des Topiques » de la syllogistique) et les « schèmes » de Perelman et Olbrechts-Tyteca.",
        },
        {
          b: "def",
          titre: "schéma d'argument",
          t: "Un **schéma d'argument** (*argumentation scheme*) est une forme stéréotypée d'inférence **présomptive**, composée de **prémisses**, d'une **conclusion** et d'une liste de **questions critiques**. Douglas Walton en a fait la théorie (*Argumentation Schemes for Presumptive Reasoning*, 1996 ; avec Chris Reed et Fabrizio Macagno, *Argumentation Schemes*, 2008, qui recense une soixantaine de schémas).",
        },
        {
          b: "def",
          titre: "question critique",
          t: "Une **question critique** est une question que l'interlocuteur peut légitimement poser pour mettre à l'épreuve l'application du schéma à un cas donné. Tant qu'elle n'a pas de réponse satisfaisante, la conclusion n'est que présumée ; une réponse insatisfaisante, ou son absence, affaiblit l'argument.",
        },
        {
          b: "p",
          t: "Voici trois schémas en raccourci. Les autres (les conséquences, le signe, l'exemple, le précédent, le raisonnement pratique, la pente glissante…) ont chacun leur fiche, avec leurs questions critiques, dans « Les schémas d'argumentation, un par un ».",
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
          ],
        },
        {
          b: "rem",
          titre: "les répertoires plus larges de la logique informelle",
          t: "Certains manuels dressent une typologie plus large : autorité, analogie, sens commun, exemple, valeurs, argument historique, argument économique, argument scientifique. Elle se retrouve ainsi : autorité, analogie, exemple, précédent (l'argument historique), valeurs et coût-bénéfice (l'argument économique, voir les conséquences et le gaspillage) ont leur fiche, avec leurs questions critiques, dans « Les schémas d'argumentation, un par un » ; l'argument scientifique relève de l'opinion d'experts et de l'induction ; le « bon sens » est l'opinion commune, point de départ de la dialectique d'Aristote (les *endoxa*, voir « La dialectique d'Aristote : endoxe, problème, instruments »).",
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
            "Un argument relie des **prémisses** à une **conclusion** ; les indicateurs (« donc », « car »…) aident à les repérer, la forme standard à les mettre au clair.",
            "L'argumentation étudie des arguments **en contexte** : produit (le texte) et processus (l'échange). Un bon argument est acceptable, pertinent et suffisant ; il n'est pas seulement valide.",
            "Le **garant** est la règle de passage des données à la conclusion ; Toulmin (1958) y ajoute le fondement, le qualificateur et la réfutation (conditions d'exception).",
            "Les structures complexes se composent en série, par convergence ou par liaison ; le test du retrait distingue les raisons liées des raisons convergentes.",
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
            { titre: "Chapitres pratiques", t: "« Construire un argument » (plan, thèse, enthymème), « Les schémas d'argumentation, un par un », « Évaluer un argument » (acceptabilité, pertinence, suffisance), « Les sophismes : les reconnaître, y répondre », « Réfuter et répondre aux objections », « Justifier une thèse : de la preuve à la démonstration dialectique », « Débattre : l'art de la controverse » et « Persuader : rhétorique et nouvelle rhétorique » appliquent ces notions à l'art d'argumenter." },
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "En français", t: "Breton et Gauthier, *Histoire des théories de l'argumentation* (2000) ; Plantin, *L'argumentation* (Seuil, puis PUF, une introduction) et *Essais sur l'argumentation* (1990) ; Amossy, *L'argumentation dans le discours* (2010), pour l'approche discursive ; Dufour, *Argumenter. Cours de logique informelle* (2008) ; Perelman et Olbrechts-Tyteca, *Traité de l'argumentation* (1958) ; Ducrot et Anscombre, *L'argumentation dans la langue* (1983). Normand Baillargeon, *Petit cours d'autodéfense intellectuelle* (2005), prolonge la tradition des *Réfutations sophistiques* en apprenant à repérer les sophismes et les manipulations du discours public." },
            { titre: "En anglais", t: "Johnson, *Manifest Rationality* (2000) ; Govier, *A Practical Study of Argument* ; van Eemeren et Grootendorst (pragma-dialectique) ; Walton (schémas d'arguments)." },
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
    qcm("s44", 1, ["trois-poles"], "Dans la triade orateur, argument, auditoire, qu'est-ce que l'**argument** ?", [
      o("L'opinion que l'orateur défend, mise en forme pour convaincre, persuader ou délibérer.", "C'est le pôle central : ce qu'on soutient et la forme qu'on lui donne.", true),
      o("L'ensemble des personnes qu'on veut gagner à l'opinion.", "C'est l'auditoire."),
      o("La personne qui prend la parole pour défendre l'opinion.", "C'est l'orateur."),
    ]),
    vf("s45", 2, ["trois-poles"], "Un argument se juge indépendamment de tout auditoire : s'il est bon, il convainc tout le monde.", false, "Un argument se juge en fonction d'un auditoire : le même argument peut convaincre l'un et laisser l'autre froid, car ce qu'on accepte déjà diffère."),
    qcm("s46", 2, ["trois-poles", "preuve-argument"], "Une candidate dit : « Engagez-moi : j'ai dirigé deux projets semblables. » Le recruteur répond : « Ces deux projets étaient bien plus petits. » Que fait-il ?", [
      o("Il conteste une des raisons en la privant de sa force, sans nier la thèse en tant que telle.", "Il ne propose pas de conclusion rivale (« ne l'engagez pas ») : il ôte à l'expérience invoquée son poids.", true),
      o("Il conteste la thèse en avançant une conclusion rivale.", "C'est ce que ferait « d'autres candidats ont autant d'expérience » : une autre conclusion s'oppose à la sienne."),
      o("Il montre que la candidate a menti.", "Il n'en a pas besoin : priver les raisons de leur force suffit."),
    ]),
    qcm("s47", 2, ["preuve-argument"], "Quelle différence majeure sépare une preuve d'un argument ?", [
      o("La preuve justifie sa conclusion ; l'argument la soutient seulement et peut être attaqué par d'autres.", "C'est la différence qui fait de l'argument un objet de discussion.", true),
      o("La preuve est toujours orale, l'argument toujours écrit.", "Le support n'a rien à voir : les deux peuvent être oraux ou écrits."),
      o("La preuve n'a pas de conclusion, l'argument si.", "Toute preuve a une conclusion : c'est ce qu'elle établit."),
    ]),
    qcm("s48", 3, ["preuve-argument"], "Parmi les sortes de preuve qui peuvent fonder un argument (déductive, inductive, analogique, abductive), laquelle garantit la vérité de la conclusion quand les prémisses sont vraies ?", [
      o("La preuve déductive.", "Dans une déduction valide, la conclusion découle nécessairement des prémisses ; les trois autres sont présomptives.", true),
      o("La preuve inductive.", "Elle généralise à partir de cas : elle rend la conclusion probable, sans la garantir."),
      o("La preuve abductive.", "Elle choisit la meilleure explication d'un fait, ce qui reste présomptif."),
    ]),
    vf("s49", 3, ["preuve-argument"], "Une suite de discours qui ne répondent pas à une même question est déjà une argumentation, même sans contradiction entre eux.", false, "Sans question commune, il n'y a qu'une juxtaposition de discours. C'est la mise en contradiction des discours sur une même question qui fait naître la question argumentative."),
    qcm("s50", 2, ["contre-discours"], "« On me dira que c'est trop cher. Je réponds que… » relève du registre :", [
      o("dialogique : un orateur seul met en scène le contre-discours (discours monogéré).", "Une seule voix gère à la fois le discours et son contre-discours imaginé.", true),
      o("dialogal : plusieurs locuteurs réels s'opposent (discours polygéré).", "Ici, personne d'autre n'a parlé : l'objection est imaginée par l'orateur."),
      o("aucun des deux : il n'y a pas de contre-discours.", "L'objection anticipée est précisément un contre-discours."),
    ]),
    vf("s51", 3, ["contre-discours"], "Le registre dialogal est dit « polygéré » parce que le discours et le contre-discours sont tenus par des locuteurs différents.", true, "Le contre-discours est réellement tenu par quelqu'un d'autre : plusieurs voix gèrent la confrontation. Quand une seule voix gère les deux, le registre est dit dialogique, ou monogéré."),
    qcm("s52", 2, ["cellule"], "Quels sont les trois termes de la cellule argumentative ?", [
      o("Une donnée, une loi de passage (garant) et une conclusion.", "C'est le noyau que Plantin, Dufour et Adam retiennent de Toulmin.", true),
      o("Une donnée, un fondement et une réfutation.", "Fondement et réfutation sont des enrichissements facultatifs, non le noyau."),
      o("Une thèse, une antithèse et une synthèse.", "C'est le plan de la dissertation, non la cellule argumentative."),
    ]),
    qcm("s53", 3, ["cellule"], "Un texte énonce d'abord sa conclusion, puis ses raisons. Quel ordre suit-il, selon la séquence argumentative d'Adam ?", [
      o("L'ordre régressif.", "Le régressif commence par la conclusion et remonte aux raisons ; le progressif va des raisons à la conclusion.", true),
      o("L'ordre progressif.", "Progressif : raisons d'abord, conclusion à la fin."),
      o("L'ordre nestorien.", "Le nestorien classe les raisons selon leur force (fort, faible, fort), il ne dit rien de la place de la conclusion."),
    ]),
    qcm("s54", 3, ["conceptions"], "Quelles conceptions de l'argumentation sont dites « larges » ?", [
      o("Celles de Ducrot (tout énoncé est orienté), d'Amossy et de Grize (toute parole vise un effet).", "Elles étendent l'argumentation à l'ensemble du discours.", true),
      o("Celles de Plantin (trois rôles : Proposant, Opposant, Tiers).", "Plantin défend une conception restreinte : il faut une situation de confrontation."),
      o("Celle de Toulmin (donnée, garant, conclusion).", "Toulmin et Adam sont restreints : il faut un agencement précis."),
    ]),
    vf("s55", 3, ["conceptions"], "Une définition très large de l'argumentation est sans risque : plus elle couvre de discours, mieux elle sert l'analyse.", false, "Une définition trop large rend le concept inutilisable, puisque plus rien ne s'oppose à l'argumentation ; une définition trop étroite exclut au contraire des pratiques argumentatives réelles."),
    qcm("s56", 4, ["conceptions"], "Qu'est-ce qu'une définition « téléologique » de l'argumentation ?", [
      o("Une définition par une visée (produire un effet sur autrui), qui laisse libres les moyens.", "C'est le cas des définitions rhétoriques : le but définit, l'agencement n'est pas imposé.", true),
      o("Une définition par une structure textuelle fixe, comme donnée-garant-conclusion.", "C'est le critère structural."),
      o("Une définition par les règles de la discussion critique.", "C'est l'approche normative de la pragma-dialectique, non la définition téléologique."),
    ]),
    qcm("s57", 4, ["conceptions"], "En quoi la position de Plantin diffère-t-elle de celle de la pragma-dialectique ?", [
      o("Elle est descriptive : elle décrit comment les locuteurs gèrent la confrontation, sans règles pour juger si le désaccord est bien conduit.", "La pragma-dialectique, elle, formule des règles pour décider si un désaccord est conduit de façon raisonnable : elle est normative.", true),
      o("Elle est normative : elle donne des règles de raisonnabilité.", "C'est la position de la pragma-dialectique."),
      o("Elle définit l'argumentation par la seule persuasion.", "Chez Plantin, l'argumentation n'a pas de finalité externe : elle est la confrontation réglée de deux discours."),
    ]),
    qcm("s58", 3, ["definitions"], "D'après la règle de méthode de Doury, que faut-il faire avant d'analyser un discours argumentatif ?", [
      o("Annoncer la conception de l'argumentation retenue.", "Sinon on compare des objets qui n'ont de commun que le nom.", true),
      o("Choisir la définition la plus large.", "Aucune règle n'impose la plus large, et une définition trop large est inutilisable."),
      o("Éviter toute définition, pour rester neutre.", "Ne pas définir laisse l'analyse sans objet précis."),
    ]),
    qcm("s59", 4, ["definitions"], "Pour Marc Angenot, quels buts de l'argumentation sont logiquement antérieurs à l'espoir de persuader ?", [
      o("Se justifier et se situer par rapport au point de vue d'autrui.", "Même quand deux camps irréconciliables savent ne pouvoir se persuader, ils continuent de plaider : la persuasion ne définit donc pas l'argumentation.", true),
      o("Gagner un procès et obtenir un vote.", "Ce sont des effets recherchés après l'espoir de persuader, non antérieurs."),
      o("Démontrer un théorème et prouver une identité.", "La démonstration relève d'un autre registre (sans auditoire ni contre-discours)."),
    ]),
    qcm("s60", 4, ["definitions"], "Dans la lecture d'Aristote par Wolff, quel effet est propre à la dialectique ?", [
      o("Convaincre : obtenir l'assentiment d'un partenaire par ses propres concessions.", "La conviction est affaire de dialectique ; persuader relève de la rhétorique, démontrer de la science.", true),
      o("Persuader : agir sur un auditoire qui décide.", "Dans ce partage, c'est l'effet de la rhétorique."),
      o("Démontrer : établir par axiomes et règles.", "C'est l'effet de la science."),
    ]),
    qcm("s61", 2, ["qualificateur"], "Chez Toulmin, dire « il est probable que P » revient à :", [
      o("affirmer P en tempérant l'engagement, par précaution de langage.", "Le qualificateur couvre le locuteur contre les abus, les malentendus et les conséquences d'un échec ; c'est une assertion nuancée.", true),
      o("annoncer qu'on est seulement provisoirement disposé à affirmer P, sans prendre parti.", "Dire « probablement » prend déjà parti pour P ; ce n'est pas la même chose que suspendre son jugement."),
      o("calculer une fréquence statistique de P.", "Un énoncé de probabilité du langage courant n'est pas un simple calcul."),
    ]),
    vf("s62", 4, ["qualificateur"], "Selon Panis, le « probablement » d'une promesse renvoie à tous les obstacles possibles.", false, "On n'emploie « probablement » que lorsqu'on a conscience d'obstacles précis ou qu'on discerne mal ses intentions futures ; la locution ne vise pas tous les obstacles imaginables. D'ailleurs, on excuse généralement qui échoue à tenir sa promesse pour des raisons extérieures."),
    qcm("s63", 3, ["critique-deduction"], "Pourquoi un argument prédictif ne peut-il pas, selon Toulmin, être analytique ?", [
      o("Parce que sa conclusion n'est pas contenue dans ses données : c'est justement sa fonction d'étendre le savoir.", "Un argument analytique ne fait qu'expliciter ce que les données contiennent ; une prédiction va au-delà.", true),
      o("Parce qu'il est toujours faux.", "Un argument prédictif peut être excellent."),
      o("Parce qu'il n'a pas de conclusion.", "Il en a une : ce qui est prédit."),
    ]),
    qcm("s64", 4, ["critique-deduction"], "Que montre l'argument d'inclusion de Panis ?", [
      o("Respecter la non-contradiction, l'identité et le tiers exclu n'oblige pas à tout déduire : les axiomes les respectent sans se déduire les uns des autres.", "La déduction suppose donc davantage que ces trois principes ; la critiquer ne les remet pas en cause.", true),
      o("Les principes logiques sont faux.", "L'argument ne remet pas ces principes en cause."),
      o("Tout énoncé vrai se déduit des axiomes.", "C'est l'inverse de ce que montre l'argument : les axiomes sont indéductibles entre eux."),
    ]),
    vf("s65", 4, ["critique-deduction"], "Comme Descartes et Pascal, Hobbes prend la géométrie d'Euclide pour modèle de la raison.", false, "Hobbes fait exception : sa raison est un calcul (addition, soustraction), sur le modèle de l'arithmétique plutôt que de la géométrie."),
    qcm("s66", 5, ["critique-deduction"], "Panis note qu'on peut lire les règles de déduction avec « meilleur / non meilleur » à la place de « vrai / faux ». À quelles logiques cette remarque s'applique-t-elle ?", [
      o("À la logique classique bivalente : deux valeurs exclusives et exhaustives suffisent.", "Les règles restent les mêmes dès que le code est à deux valeurs mutuellement exclusives et exhaustives.", true),
      o("À toutes les logiques, y compris multivaluées.", "Avec plus de deux valeurs, le code n'est plus un couple exclusif et exhaustif."),
      o("À la seule logique intuitionniste.", "La logique intuitionniste ne retient pas toutes les règles classiques (tiers exclu) ; elle n'est pas le cadre de la remarque."),
    ]),
    qcm("s67", 3, ["pollock"], "Chez Pollock, quelles raisons peut-on attaquer ?", [
      o("Les raisons prima facie.", "Elles valent tant qu'aucune raison contraire n'apparaît : on peut leur opposer une raison contraire (réfutation) ou couper leur lien à la conclusion (undercut).", true),
      o("Les raisons concluantes.", "Un schéma d'inférence valide n'est jamais contesté."),
      o("Toutes, sans distinction.", "Seules les raisons prima facie sont attaquables."),
    ]),
    qcm("s68", 4, ["pollock", "undermine"], "B : « Titi est un oiseau et n'est pas un pingouin ; donc Titi vole. » A : « Titi porte un smoking et nage sous la glace ; donc Titi est un pingouin. » Quelle relation entre A et B ?", [
      o("A attaque B (sape), mais B n'attaque pas A : l'attaque est asymétrique.", "La conclusion de A contredit une prémisse de B ; la conclusion de B (« Titi vole ») ne contredit rien dans A.", true),
      o("A et B se réfutent mutuellement.", "Les conclusions (« pingouin », « vole ») ne sont pas contradictoires entre elles : ce n'est pas une réfutation symétrique."),
      o("B attaque A, mais A n'attaque pas B.", "C'est l'inverse : c'est A qui s'en prend à une prémisse de B."),
    ]),
    qcm("s69", 4, ["pollock", "undermine"], "Dans la synthèse de Raddaoui, que désigne *undercut* chez Besnard et Hunter ?", [
      o("L'attaque d'une prémisse ou d'un élément du support : ce que ce chapitre appelle une sape.", "Les auteurs ne s'accordent pas sur les mots : il faut lire la définition formelle avant de se fier au terme.", true),
      o("L'attaque entre conclusions contradictoires : une réfutation.", "Cette attaque symétrique est nommée *rebuttal*."),
      o("L'attaque du garant seul.", "Chez Besnard et Hunter, *undercut* vise un élément du support, ce qui diffère de la coupure de ce chapitre."),
    ]),
    qcm("s70", 1, ["premisses"], "« Il vaut mieux prendre le train : l'autoroute est bloquée par un accident. » Quelle est la conclusion ?", [
      o("Il vaut mieux prendre le train.", "C'est ce qu'on veut faire admettre ; la phrase qui suit les deux-points répond à « pourquoi ? ».", true),
      o("L'autoroute est bloquée par un accident.", "C'est la raison avancée : elle répond à « pourquoi ? », c'est donc une prémisse."),
      o("Il y a eu un accident, donc l'autoroute est bloquée.", "Le texte ne cherche pas à prouver l'accident : il le donne comme raison de prendre le train."),
    ]),
    qcm("s71", 1, ["indicateurs"], "Lequel de ces mots annonce le plus souvent une **prémisse** ?", [
      o("« puisque »", "« Puisque » introduit la raison qu'on avance, en la présentant comme déjà admise.", true),
      o("« par conséquent »", "Il annonce une conclusion : ce qui suit découle de ce qui précède."),
      o("« c'est pourquoi »", "Il annonce aussi une conclusion : « c'est pourquoi » renvoie aux raisons déjà dites."),
    ]),
    qcm("s81", 1, ["structures"], "« Tu devrais prendre le vélo : il fait beau, et la rue est fermée aux voitures. » Si l'on retire « il fait beau », la conclusion reste-t-elle soutenue ?", [
      o("Oui : la rue fermée reste une raison de prendre le vélo ; les deux raisons sont convergentes.", "Chacune soutient en partie la conclusion sans l'autre : c'est le test du retrait.", true),
      o("Non : sans le beau temps, la fermeture de la rue ne dit plus rien.", "La rue fermée est une raison de prendre le vélo, quel que soit le temps."),
      o("On ne peut pas le savoir sans connaître la météo.", "Le test du retrait ne demande pas si les raisons sont vraies, mais si elles soutiennent la conclusion l'une sans l'autre."),
    ]),
    vf("s72", 2, ["indicateurs"], "Dans un texte, le mot « donc » annonce toujours une conclusion.", false, "Dans « Viens donc ! » ou « Qu'as-tu donc fait ? », « donc » marque l'insistance, pas une inférence. Les indicateurs sont des indices : c'est le sens qui décide."),
    vf("s73", 2, ["premisses"], "« S'il gèle cette nuit, la route sera glissante » est un argument dont la prémisse est « il gèle cette nuit » et la conclusion « la route sera glissante ».", false, "La phrase n'affirme ni qu'il gèlera, ni que la route sera glissante : c'est un seul énoncé, conditionnel. Il devient la prémisse d'un argument si l'on ajoute « or il va geler » et qu'on conclut « donc la route sera glissante »."),
    nb("s74", 2, ["premisses"], "« La bibliothèque est fermée le lundi. Nous sommes lundi. Inutile donc d'y aller ce matin ; d'ailleurs, il pleut à verse. » Combien de prémisses soutiennent la conclusion ?", 3, "La conclusion est « inutile d'y aller ce matin » (annoncée par « donc »). Trois prémisses la soutiennent : la bibliothèque est fermée le lundi ; nous sommes lundi ; il pleut à verse (« d'ailleurs » ajoute une raison). Les deux premières sont liées, la troisième converge avec elles."),
    vf("s80", 2, ["structures"], "Deux raisons reliées par « et » sont toujours liées.", false, "« Il fait beau et la rue est fermée aux voitures » donne deux raisons convergentes de prendre le vélo : chacune soutient seule la conclusion. Le test porte sur le soutien (on retire une raison par la pensée), non sur la grammaire."),
    qcm("s75", 3, ["premisses", "indicateurs"], "« Qui confierait ses économies à quelqu'un qui a déjà fait faillite trois fois ? Ne lui prête pas d'argent. » Quel rôle joue la question ?", [
      o("Elle cache une prémisse : « personne de sensé ne confierait ses économies à quelqu'un qui a fait faillite trois fois ».", "C'est une question rhétorique : elle affirme, sous forme de question, la raison qui soutient le conseil final.", true),
      o("Elle est la conclusion de l'argument.", "La conclusion est le conseil « ne lui prête pas d'argent » ; la question en donne la raison."),
      o("Elle ne joue aucun rôle : une question n'est ni vraie ni fausse.", "Une vraie question ne peut pas être une prémisse ; mais une question rhétorique est une affirmation déguisée."),
    ]),
    {
      id: "s76",
      niveau: 3,
      notions: ["premisses"],
      type: "formaliser",
      phrase: "Paul ne peut emprunter ce livre que s'il est abonné.",
      dictionnaire: { p: "Paul peut emprunter ce livre", q: "Paul est abonné" },
      attendue: "p → q",
      explication: "« Ne… que si » exprime une condition nécessaire : être abonné est requis pour emprunter. Appliquée à Paul, la phrase « Seuls les abonnés empruntent ce livre » contient cette affirmation, et c'est souvent la seule des deux qui sert dans l'argument.",
    },
    vf("s84", 2, ["qualite"], "Les mêmes raisons peuvent suffire pour une décision et ne pas suffire pour une autre.", true, "La suffisance se juge par rapport à l'enjeu : un bulletin annonçant une averse probable suffit pour prendre un parapluie, pas pour annuler un mariage en plein air. Plus une erreur coûterait cher, plus on exige de raisons."),
    qcm("s83", 3, ["qualite"], "« Il faut fermer la piscine municipale : son entretien a coûté 300 000 euros l'an dernier. » Le chiffre est exact. Quel critère fait d'abord défaut ?", [
      o("La suffisance : il faudrait aussi savoir ce que la piscine rend, et comparer ce coût aux autres dépenses et aux autres solutions.", "La raison est vraie et pertinente, mais elle est seule face à une décision qui engage bien d'autres considérations.", true),
      o("L'acceptabilité : un tel chiffre est invraisemblable.", "On a supposé le chiffre vérifié : la prémisse est acceptable."),
      o("La pertinence : le coût n'a aucun rapport avec la décision.", "Le coût compte quand on décide de fermer un équipement : la raison est pertinente, mais elle ne suffit pas."),
    ]),
    qcm("s77", 4, ["premisses", "indicateurs"], "« Les fraises de ce marchand sont souvent abîmées. Il vaut mieux acheter les nôtres chez la productrice d'à côté, puisque ses fraises sont cueillies le matin même. Certes, elle est un peu plus chère. » Quelle est la conclusion ?", [
      o("Il vaut mieux acheter les fraises chez la productrice d'à côté.", "Tout le reste la soutient : la qualité médiocre chez le marchand, la cueillette du matin (annoncée par « puisque »). « Certes » introduit une objection, le prix.", true),
      o("Elle est un peu plus chère.", "« Certes » annonce une objection que l'auteur concède : ce n'est pas la conclusion."),
      o("Les fraises de ce marchand sont souvent abîmées.", "C'est une raison de ne pas acheter chez lui : une prémisse."),
    ]),
    nb("s82", 4, ["structures"], "Une conclusion est soutenue par trois raisons convergentes. Combien faut-il en réfuter, au minimum, pour qu'elle ne soit plus soutenue du tout ?", 3, "Chaque raison convergente soutient seule la conclusion : tant qu'il en reste une, la conclusion garde un appui. Il faut donc les réfuter toutes les trois. Si les trois raisons étaient liées, en réfuter une seule suffirait."),
    qcm("s78", 4, ["premisses"], "Lesquels de ces textes sont des arguments ?", [
      o("« Prends un pull, car il fera froid ce soir. »", "Une conclusion (prends un pull) et une raison (il fera froid), annoncée par « car ».", true),
      o("« S'il fait froid ce soir, je prendrai un pull. »", "Un seul énoncé conditionnel : rien n'est conclu."),
      o("« Le lac a gelé parce que la température est restée sous zéro toute la semaine », dit à quelqu'un qui regarde le lac gelé.", "Le fait est déjà admis : on en donne la cause. C'est une explication."),
      o("« Personne ne répond au téléphone ; ils sont donc sortis. »", "Une raison (personne ne répond) et une conclusion (ils sont sortis), annoncée par « donc ».", true),
    ], true),
    qcm("s79", 5, ["premisses", "structures"], "« Le pont est fermé pour travaux jusqu'en juin ; le seul autre passage est à vingt kilomètres. Le trajet prendra donc une heure de plus. Partons à sept heures plutôt qu'à huit. » Quelle est la structure ?", [
      o("Les deux premières phrases soutiennent ensemble une conclusion intermédiaire (une heure de plus), qui soutient à son tour la conclusion finale (partir à sept heures).", "C'est une structure en série dont le premier pas est lié : la fermeture seule ne dit rien du détour, la distance du détour seule non plus.", true),
      o("Trois raisons convergentes soutiennent « partons à sept heures ».", "« Une heure de plus » est elle-même conclue des deux premières phrases (« donc ») : ce n'est pas une raison indépendante."),
      o("La conclusion finale est « le trajet prendra une heure de plus ».", "C'est une conclusion intermédiaire : elle sert ensuite de raison au conseil de partir plus tôt."),
    ]),
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
