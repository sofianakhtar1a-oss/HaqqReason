import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const tempsPreuvesRazi: Chapitre = {
  id: "temps-preuves-razi",
  titre: "L'existence du temps selon Rāzī : les preuves et leur critique",
  resume:
    "Les quatre preuves du faṣl 3 des Maṭālib : la possibilité de parcours d'Avicenne, la précédence et la postériorité, le temps sujet de division, la stipulation (tawqīt) héritée d'al-Jubbāʾī ; chacune est reconstruite en prémisses et conclusion, avec les objections de Rāzī, ses silences et le jugement d'Adamson.",
  notions: [
    { id: "sources", nom: "Le faṣl 3 : quatre preuves, existence et non quiddité" },
    { id: "avicenne", nom: "La preuve d'Avicenne : trois scénarios, imkān, existant quantitatif" },
    { id: "circularite", nom: "Circularité et dilemme de l'immédiat (3.1.1)" },
    { id: "mental", nom: "Existence mentale ou objective : l'objection du wahm (3.1.2)" },
    { id: "regression", nom: "Régression des temps et chevauchement des durées futures (3.1.3.1 et 3.1.3.2)" },
    { id: "verre", nom: "L'analogie du verre et le dilemme de la réification (3.1.3.3)" },
    { id: "precedence", nom: "La méthode de la précédence : père et fils, les six arguments" },
    { id: "relatifs", nom: "Corrélatifs, simultanéité et régression contre la précédence" },
    { id: "division", nom: "Le temps sujet de division : qārr et non-qārr, immunité contre la régression" },
    { id: "stipulation", nom: "La stipulation (tawqīt) : du kalām d'al-Jubbāʾī à Rāzī" },
    { id: "reponses", nom: "Avicenne contre la stipulation, objections et réponses de Rāzī" },
    { id: "methode", nom: "La méthode de Rāzī : mental et objectif, immédiat et prouvé, existence et essence" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "avicenne",
      titre: "La preuve d'Avicenne",
      blocs: [
        {
          b: "p",
          t: "Peux-tu *prouver* que le temps existe ? Pas le constater, ni le ressentir : le prouver, c'est-à-dire partir de choses que personne ne conteste et arriver, par un raisonnement, à l'existence d'un temps réel, indépendant de notre pensée. C'est le défi du troisième chapitre (*faṣl*) du traité de **Fakhr al-Dīn al-Rāzī** (Rayy 544/1149 - Hérat 606/1209) sur le temps, dans les *Maṭālib al-ʿāliya* (vol. 5, p. 33-49). Ce chapitre-ci suit l'étude de Peter Adamson sur ce passage. Les deux premiers *faṣl* ont donné la parole à ceux qui nient le temps et à ceux qui le tiennent pour évident : voir le chapitre « L'existence du temps selon Rāzī : sceptiques et évidence ». Le troisième examine ceux qui veulent le démontrer.",
        },
        {
          b: "cartes",
          items: [
            { titre: "3.1 La possibilité de parcours (Avicenne)", t: "À partir de trois scénarios de mouvements. Rāzī lui oppose trois objections, dont plusieurs de grand poids. Preuve non retenue." },
            { titre: "3.2 La précédence et la postériorité", t: "Le père existe avant le fils : cet « avant » est une relation réelle, qui demande un sujet. Six arguments pour, deux séries d'objections que Rāzī ne réfute pas. Preuve non retenue." },
            { titre: "3.3 Le temps sujet de division", t: "Nous divisons le temps en années, mois et jours : il y a donc un existant divisé. Rāzī ne la critique pas, mais ne la loue pas non plus ; elle évite les régressions." },
            { titre: "3.4 La stipulation (tawqīt)", t: "« Je viendrai quand le soleil se lèvera » : relier un moment inconnu à un moment connu suppose un moment commun. C'est la preuve que Rāzī préfère." },
          ],
        },
        {
          b: "rem",
          t: "Rāzī ne s'occupe ici que de l'**existence** du temps, pas de sa **quiddité** (ce qu'il est). Cette seconde question est traitée dans la section suivante des *Maṭālib* : voir « Le compte platonicien du temps chez Rāzī ». Adamson souligne combien cette séparation est rigoureuse, et peut-être sans précédent.",
        },
        {
          b: "h",
          t: "Trois mouvements sur un même intervalle",
        },
        {
          b: "p",
          t: "Rāzī cite presque mot à mot la version du *Naǧāt* (« La Délivrance », vol. 1, p. 143) d'**Avicenne** (Ibn Sīnā, mort en 428/1037) ; le texte parallèle du *Shifāʾ* est la Physique (*al-Samāʿ al-ṭabīʿī*), II, 11, 1-2. Il y renvoie aux deux livres et note la popularité de la théorie (*Maṭālib* V, p. 33-34, §3.1.1). Avicenne considère des mouvements sur un intervalle (*masāfa*) fixé, et il compare ce qui change d'un cas à l'autre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) Même départ, même arrivée, même vitesse", t: "Deux mouvements traversent l'intervalle ensemble (*maʿan*), c'est-à-dire en même temps. Selon Rāzī, ce cas établit qu'il existe quelque chose que nous appelons « temps »." },
            { titre: "(b) Départs différents, arrivée commune", t: "L'un commence alors que l'autre n'a pas encore commencé, mais ils finissent ensemble : celui qui part plus tard parcourt moins, ou doit aller plus vite pour parcourir autant. Ce cas établit que la « possibilité » en jeu n'est ni le mouvement lui-même, ni la lenteur ou la rapidité, ni la grandeur du mouvement." },
            { titre: "(c) Départ commun, vitesses différentes", t: "Ils partent ensemble, mais l'un est plus lent : le lent a parcouru moins quand le rapide a parcouru plus. Ce cas établit que cette possibilité n'est ni la grandeur du mobile, ni l'étendue de l'intervalle." },
          ],
        },
        {
          b: "p",
          t: "Dans chaque cas, entre le point de départ et le point d'arrêt d'un mouvement, il y a une **possibilité** (*imkān*) de traverser tant de distance à telle vitesse. Celle d'un mouvement plus bref ou plus lent n'est qu'une *partie* de celle d'un mouvement plus long ou plus rapide.",
        },
        {
          b: "def",
          titre: "mawjūd miqdārī",
          t: "Un **existant quantitatif** (*mawjūd miqdārī*) est ce qui possède une grandeur : il admet le plus et le moins. Avicenne soutient que la possibilité de parcours est de ce genre ; ce qui admet le plus et le moins est quelque chose, donc existe.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Entre le départ et l'arrivée d'un mobile, il y a une possibilité de parcourir une certaine distance à une certaine vitesse.",
            "Cette possibilité augmente et diminue : plus longue pour le mouvement lent, moindre pour le rapide, et plus courte pour celui qui part tard.",
            "Ce qui augmente et diminue est quelque chose d'existant (un existant quantitatif).",
            "Cette possibilité n'est ni le mouvement, ni la vitesse, ni la grandeur du mouvement (scénario b), ni le mobile, ni l'intervalle (scénario c).",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : il existe une grandeur distincte de ces quatre candidats, la possibilité de parcours ; c'est elle que nous appelons le temps. Chaque scénario joue donc un rôle précis : (a) établit qu'il y a quelque chose, (b) et (c) écartent chacun des candidats.",
        },
        {
          b: "h",
          t: "Ce qu'Avicenne ajoute à Aristote",
        },
        {
          b: "p",
          t: "Avicenne reste fidèle à la définition aristotélicienne : le temps est le nombre ou la grandeur du mouvement selon l'avant et l'après (*Shifāʾ*, Physique II, 11, 3 ; pour Aristote, voir la définition rappelée dans « Le lieu selon Rāzī : les théories et leur défense »). Il y ajoute une précision : cette grandeur est la possibilité de parcours. Cela lui permet aussi de répondre à **Abū Bakr al-Rāzī** (mort vers 925), pour qui le temps subsiste par lui-même.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le temps est la possibilité de mouvement entre deux points.",
            "Cette possibilité n'existe que tant que le mouvement est possible : elle cesse avec la fin du mouvement (*Shifāʾ* II, 11, 2).",
            "Donc le temps dépend du mouvement : il ne peut pas être autosubsistant.",
          ],
        },
        {
          b: "p",
          t: "Rāzī ne reprend pas cette dernière conséquence. Pour la seule question « le temps existe-t-il ? », peu importe qu'il dépende ou non du mouvement : il existe dans les deux cas. C'est une constante de sa méthode.",
        },
        {
          b: "histoire",
          titre: "Deux oiseaux, une pierre",
          t: "Avicenne distingue l'existence et l'essence du temps, mais les traite d'un seul geste : en exposant l'essence, dit-il, son existence nous deviendra claire (*Shifāʾ* II, 10, 13), « deux oiseaux d'une seule pierre ». Il croit donc que les trois scénarios révèlent aussi la nature du temps. Rāzī, lui, sépare scrupuleusement les deux questions : son résumé du dessein d'Avicenne est exact, mais incomplet.",
        },
        {
          b: "retenir",
          t: [
            "La preuve d'Avicenne infère l'existence du temps de la comparaison de mouvements : plus ou moins de possibilité de parcours.",
            "(a) montre qu'il y a quelque chose ; (b) et (c) écartent le mouvement, la vitesse, le mobile et l'intervalle.",
            "Le temps est ainsi un existant quantitatif distinct des quatre candidats ; chez Avicenne il dépend du mouvement, et c'est ce qui le sépare d'Abū Bakr.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "objections",
      titre: "Objections de Rāzī",
      blocs: [
        {
          b: "p",
          t: "Rāzī formule trois objections, qu'il appelle poliment des « questions » (§3.1.1 à 3.1.3, p. 36-38). Elles sont de poids très inégal. La première touche la structure de la preuve ; la deuxième retourne contre Avicenne sa propre arme ; la troisième se compose de trois arguments indépendants.",
        },
        {
          b: "h",
          t: "Première question : le cercle et le dilemme",
        },
        {
          b: "p",
          t: "Le point de départ est que « rapide » et « lent » se définissent avec le temps : est rapide ce qui parcourt, en moins de temps, ce que le lent parcourt, ou ce qui parcourt davantage dans un temps égal (p. 36). Les départs et les arrêts « ensemble » (*maʿan*) sont aussi des simultanéités. Avicenne évite pourtant le mot « instant » (*ān*). Mais, remarque Adamson, Rāzī peut insister à bon droit : « ensemble » ne se comprend que comme simultanéité temporelle, c'est-à-dire se produire au même moment.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La preuve exige de décrire les scénarios avec des notions de vitesse, de lenteur et de simultanéité.",
            "Ces notions se définissent par le temps.",
            "La preuve suppose donc l'existence du temps qu'elle veut établir.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : la preuve est circulaire. Adamson imagine la réponse d'Avicenne : la vitesse et la simultanéité des mouvements sont des phénomènes réels ; si on ne peut les décrire sans le temps, c'est que le temps existe. Mais Rāzī n'argumente pas ainsi. Il ne dit pas que le temps pourrait ne pas exister : il dit qu'Avicenne n'a pas exclu l'option examinée au faṣl 2, celle d'un temps connu immédiatement.",
        },
        {
          b: "argument",
          premisses: ["p ∨ q", "p → r", "q → s"],
          conclusion: "r ∨ s",
          legende: "p : l'existence du temps n'a pas besoin de preuve ; q : elle doit être prouvée ; r : la preuve d'Avicenne est inutile ; s : elle est circulaire, donc invalide. C'est un dilemme constructif : valide, la seule question étant de savoir si les prémisses sont vraies (p. 36-37).",
        },
        {
          b: "p",
          t: "Pour la forme de ce raisonnement, voir le chapitre « Arguments valides et sophismes formels » de la logique propositionnelle. Le dilemme prolonge le faṣl 2 : les arguments 2.1.9 et 2.1.10, qui invoquaient les mêmes scénarios (départs différents, lenteur), servaient à persuader qu'il n'est pas nécessaire de prouver le temps. Rāzī préparait donc déjà cette objection : même en concédant que le temps existe objectivement pour donner sens aux scénarios, on n'a rien *prouvé*, car on aurait pu simplement exploiter notre conscience immédiate du temps.",
        },
        {
          b: "h",
          t: "Deuxième question : un temps qui n'existe que dans l'estimation",
        },
        {
          b: "p",
          t: "Rāzī accepte pour un instant le principe d'Avicenne (ce qui augmente et diminue existe) et le retourne. Ce qui s'écoule a des parties instables, sans durée : le passé n'est plus, le futur n'est pas encore. L'argument remonte à Aristote (*Physique* IV, 10, 217b33-218a3), déjà rappelé dans « L'existence du temps selon Rāzī : sceptiques et évidence ». Rāzī en tire une conclusion sur la preuve d'Avicenne.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Selon Avicenne, tout ce qui est jugé augmenter ou diminuer existe.",
            "Le temps étendu est fait de parties qui n'ont ni stabilité ni endurance : ce qui est passé n'est plus, ce qui est futur n'est pas encore.",
            "Comparer des durées, c'est donc comparer des choses sans existence objective.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : tout ce qu'on peut inférer (*al-ghāya mā fī l-bāb*, « le maximum ») est que la chose étendue décrite par l'estimation (*wahm*) peut être *jugée* croître et décroître ; mais le temps comme chose étendue n'a aucune existence dans la réalité objective (*fī l-aʿyān*). Rāzī utilise ainsi contre Avicenne la tactique d'Avicenne : réduire la conclusion de l'adversaire à un produit du *wahm*. Pour cette faculté et la distinction entre existence objective et mentale, voir « L'existence du temps selon Rāzī : sceptiques et évidence ».",
        },
        {
          b: "rem",
          titre: "Qui conteste quelle prémisse ?",
          t: "L'argument d'Aristote a la forme : (1) le temps est composé de passé et de futur ; (2) passé et futur n'existent pas ; (3) ce qui est composé de non-existants n'existe pas ; donc (4) le temps n'existe pas. Un **éternaliste** (pour qui tous les instants existent, ailleurs dans le temps) refuse la prémisse (2) ; un **présentiste** (pour qui seul le présent existe) accepte (2) mais refuse (1) ou (3), puisqu'il ancre le temps dans le présent. Pour l'aspect formel du temps, voir « Le temps en logique ».",
        },
        {
          b: "p",
          t: "L'objection a toutefois une portée limitée : elle ne prouve que l'existence *mentale*, et même le sceptique du faṣl 1 était prêt à l'accorder. Toute la discussion porte sur l'existence objective.",
        },
        {
          b: "h",
          t: "Troisième question : trois problèmes de contenance",
        },
        {
          b: "p",
          t: "Cette « question » unique rassemble en réalité trois arguments indépendants (§3.1.3.1 à 3.1.3.3, p. 37-38).",
        },
        {
          b: "def",
          titre: "régression des temps (3.1.3.1)",
          t: [
            "Dans tout intervalle de temps, compris comme une possibilité de parcours, il y a une possibilité plus petite du même type. Donc, conclut Rāzī, le temps a un autre temps, et ainsi à l'infini.",
            "Adamson juge l'argument peu probant : les petites possibilités sont des **parties de premier ordre** de la grande, non des temps d'ordre supérieur. Un voyageur va de Londres (t1) à Paris (t2), à Würzburg (t3), à Munich (t4) : la possibilité d'aller de Paris à Würzburg à cette vitesse est une partie de celle d'aller de Londres à Munich. Pour obtenir la régression, il faudrait admettre que les parties d'un intervalle se mesurent à leur tour comme des mouvements, ce qu'Avicenne n'a aucune raison d'admettre. Sur la relation de partie (partie propre, partie de partie), voir le chapitre « La relation de partie » de la logique Méréologie.",
          ],
        },
        {
          b: "p",
          t: "Le deuxième argument (§3.1.3.2) est plus fin. Il prétend que le temps qui va de maintenant à demain existe déjà, donc que le temps de demain existe maintenant. Adamson le reconstruit en six étapes :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Il existe un temps t qui s'étend de maintenant à demain.",
            "t existe objectivement maintenant.",
            "Si t existe maintenant, la totalité de t existe maintenant.",
            "Une partie de t se produit demain.",
            "Si la totalité d'une chose existe maintenant, chacune de ses parties existe maintenant.",
            "Donc la partie de t qui se produit demain existe maintenant (absurde).",
          ],
        },
        {
          b: "argument",
          premisses: ["p", "p → q", "q → r"],
          conclusion: "r",
          legende: "p : t existe objectivement maintenant ; q : la totalité de t existe maintenant ; r : la partie de t qui tombe demain existe maintenant. La prémisse « p → q » est la 3 ; « q → r » regroupe les étapes 4 et 5. L'argument est valide (modus ponens enchaînés) : puisque r est inacceptable, il faut rejeter une prémisse.",
        },
        {
          b: "p",
          t: "Les prémisses méréologiques (4) et (5) sont plausibles ; la prémisse suspecte est la troisième. Elle est pourtant séduisante pour un avicennien. Si le temps existe comme chose étendue, et si la totalité de t n'existe à aucun moment, comment dire qu'il existe comme chose étendue ? Le deuxième argument complète ainsi le précédent : le premier dit que le temps ne peut pas exister comme étendue parce que passé et futur n'existent pas ; celui-ci suppose qu'il existe maintenant comme étendue, et en tire que le futur existe déjà. Cela place l'avicennien devant un dilemme : si le tout du temps n'existe jamais, le temps n'existe pas comme étendu ; s'il existe maintenant, ses parties futures existent maintenant.",
        },
        {
          b: "h",
          t: "Le verre et l'extension : un argument par parité",
        },
        {
          b: "p",
          t: "Le troisième argument (§3.1.3.3) transpose la preuve à l'espace. Entre le haut et le fond d'un verre, il y a une possibilité d'accueillir telle quantité de corps, ni plus ni moins. Si la règle d'Avicenne vaut, cette possibilité est quelque chose d'existant.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Avicenne infère l'existence du temps de la possibilité de mouvements plus ou moins longs.",
            "Par la même règle, la possibilité d'accueillir plus ou moins de corps dans un verre prouve l'existence d'une extension (*buʿd*, pl. *abʿād*) qui est le lieu de ces corps.",
            "Or Avicenne rejette l'extension autosubsistante comme lieu (*Shifāʾ*, Physique II, 7, 3-9 ; Aristote, *Physique* IV, 4, 211b14-29).",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : sa méthode prouve trop. L'argument aurait un poids dialectique : forcer Avicenne à admettre ce qu'il refuse. Rāzī défend d'ailleurs ailleurs que le lieu est une extension autosubsistante : voir « Le lieu selon Rāzī : les théories et leur défense ».",
        },
        {
          b: "p",
          t: "Avicenne pourrait répondre que la possibilité d'accueillir des corps n'a pas à être réifiée, c'est-à-dire changée en un « vase » (*ẓarf*) existant à l'intérieur du vase concret. Mais cette réponse se retourne : on pourrait dire la même chose du mouvement et du temps, sans voir dans la possibilité de mouvement un contenant existant. D'où le **dilemme de la réification** : ou bien l'on traite les possibilités comme des choses (alors l'espace existe), ou bien comme de simples possibilités (alors le temps n'existe pas). Il faut donc à Avicenne une disanalogie.",
        },
        {
          b: "p",
          t: "Adamson pense qu'il la trouve aisément. Pour le temps, un mouvement donné parcourt une distance donnée avec une vitesse donnée : rien d'autre que le temps ne peut jouer le rôle de la grandeur correspondante. Pour le lieu, au contraire, il existe déjà un substitut : la surface contenante (*Shifāʾ* II, 9, 1), qui a une grandeur et explique pourquoi des haricots versés dans une tasse occupent telle part de la tasse et pas plus. Lieu et temps dépendent tous deux du corps et du mouvement, mais ils existent objectivement.",
        },
        {
          b: "retenir",
          t: [
            "Première question : circularité, puis dilemme (immédiat ou à prouver) ; la preuve est inutile ou circulaire.",
            "Deuxième question : une chose dont les parties ne durent pas n'existe, au plus, que dans l'estimation.",
            "Troisième question : la régression repose sur une confusion entre partie et temps d'ordre supérieur ; le chevauchement repose sur une prémisse suspecte ; l'argument du verre oblige Avicenne à trouver une disanalogie, qu'il a.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "precedence",
      titre: "Méthode de la précédence",
      blocs: [
        {
          b: "p",
          t: "La deuxième preuve est dite « méthode de la précédence et de la postériorité » (*ṭarīqat al-qabliyya wa-l-baʿdiyya*, §3.2, p. 38-43). Rāzī dit que ses partisans s'expriment de façon confuse : l'exposé clair, et sans doute l'essentiel des arguments, est son œuvre. L'idée : « avant » et « après » ajoutent quelque chose aux choses qui sont avant et après, et ce quelque chose est le temps.",
        },
        {
          b: "def",
          titre: "précédence et postériorité",
          t: "La **précédence** (*qabliyya*) est le fait d'être *avant* ; la **postériorité** (*baʿdiyya*) celui d'être *après*. Dans l'exemple canonique, le père existe avant le fils : on se demande ce qu'est cet « avant », par rapport à l'existence du père et à la non-existence (encore) du fils.",
        },
        {
          b: "argument",
          premisses: ["p ∨ q", "¬p", "q → r", "r → s"],
          conclusion: "s",
          legende: "p : « avant » est identique à (le père existe et le fils n'existe pas encore) ; q : « avant » est quelque chose d'ajouté ; r : cet ajout est réel et objectif, une relation (nisba, iḍāfa) ; s : il y a un sujet de cet « avant », ni le père ni le fils, qui s'écoule et passe : le temps. Syllogisme disjonctif, puis deux prémisses qui condensent les étapes de Rāzī (p. 39-41).",
        },
        {
          b: "p",
          t: "La prémisse « ¬p » est établie par six arguments (voir plus bas). La prémisse « q → r » est établie « avec une étonnante facilité » (Adamson) : que le père soit avant son fils n'est évidemment pas une pure invention de notre esprit, mais une caractéristique du monde (p. 40). Pour la dernière : l'avant et l'après relèvent des relations (*nisab*, *iḍāfāt*), donc dépendent d'un sujet. Ce sujet n'est ni le père ni le fils, qui ne sont qu'accidentellement avant ou après l'un de l'autre. C'est donc quelque chose d'autre, qui « est existant, s'écoulant et passant » (p. 41). Pour la catégorie de la relation, voir « Les cinq universaux » (logique arabe classique, les dix catégories) et, pour l'accident, « Substance, accident, matière et forme » (domaine « Métaphysique »).",
        },
        {
          b: "ex",
          titre: "La mort du fils",
          t: "L'état « le père existe et le fils n'existe pas » se rencontre avant la naissance du fils, mais aussi après sa mort. Pourtant, « le père est avant le fils » n'est vrai que dans le premier cas. La précédence n'est donc pas la simple conjonction de ces deux états (§3.2.1.3). Écrit en formule, si l'on pose a : « le père est avant le fils », e : « le père existe », f : « le fils n'existe pas », l'équivalence « a ↔ (e ∧ f) » est fausse quand le fils est mort : e et f sont vrais, a est faux.",
        },
        {
          b: "h",
          t: "Les six arguments pour la distinction (§3.2.1)",
        },
        {
          b: "cartes",
          items: [
            { titre: "3.2.1.1 Indépendance conceptuelle", t: "On peut penser le père et le fils sans penser leur relation temporelle : ce n'est donc pas la même chose. C'est le test d'indépendance conceptuelle déjà vu à propos du lieu (voir « Le lieu selon Rāzī : les théories et leur défense », les admonitions)." },
            { titre: "3.2.1.2 Relation et relata", t: "L'avant est une relation, et une relation est distincte de ses termes (les relata)." },
            { titre: "3.2.1.3 Impossible à inverser", t: "Ce qui est avant peut exister un jour *après* ce qui vient plus tard (le père survit au fils), mais l'avant comme tel ne peut jamais se trouver après l'après." },
            { titre: "3.2.1.4 Des essences différentes", t: "Hommes, chevaux, ânes sont tous avant leurs petits. L'avant est donc commun à des quiddités diverses : il n'est la quiddité d'aucune." },
            { titre: "3.2.1.5 Éléments non relationnels", t: "Père et fils sont des êtres non relationnels ; l'avant et l'après sont relationnels. On ne les identifie pas." },
            { titre: "3.2.1.6 Dieu", t: "On dit de Dieu qu'Il est avant, et après ; or personne n'identifierait le temps à Dieu ni à Son essence. Donc l'avant n'est pas l'essence de ce qui est avant." },
          ],
        },
        {
          b: "rem",
          titre: "Apologétique : un « avant » qui ne fait pas de Dieu une chose temporelle",
          t: "Le sixième argument montre que dire de Dieu qu'Il est avant (le monde) n'identifie pas Dieu au temps : l'« avant » est d'un autre ordre que l'essence. Cette précaution intéresse la théologie islamique, qui dit de Dieu qu'Il précède toute chose sans qu'Il soit une partie du temps ni qu'Il le partage. Pour l'être nécessaire, voir « Nécessaire, possible, cause et Dieu comme Être nécessaire » (domaine « Métaphysique ») ; pour le rapport de Dieu à la durée, voir « Le compte platonicien du temps chez Rāzī ».",
        },
        {
          b: "p",
          t: "Dans les remarques conclusives, Rāzī tire deux conséquences. La précédence et la postériorité sont des existants réels, non seulement mentaux ; mais ils ne sont pas autosuffisants : ils sont relationnels et accidentels à ce qui existe en propre. Et ce n'est pas le mouvement mais le temps qui est « quelque chose qui s'écoule et passe en lui-même ».",
        },
        {
          b: "h",
          t: "Les objections (§3.2.2)",
        },
        {
          b: "p",
          t: "Rāzī donne deux séries d'objections, dont aucune n'est réfutée : c'est le signe qu'il ne tient pas cette preuve pour réussie. La première série comporte quatre raisons.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Le non-être** (3.2.2.1.1) : la non-existence peut être « avant » quelque chose, donc l'avant est attribué à un inexistant ; un attribut d'inexistant est lui-même inexistant. C'est l'argument 1.12 du faṣl 1 ; la réponse implicite d'Adamson est que l'avant s'applique aussi aux existants.",
            "**Régression** (3.2.2.1.2) : l'avant est lui-même avant d'autres choses ; il demande donc un avant d'ordre supérieur.",
            "**Simultanéité des corrélatifs** (3.2.2.1.3) : voir ci-dessous.",
            "**Seconde régression** (3.2.2.1.4) : si l'avant et l'après sont simultanés, il faut un temps d'ordre supérieur pour expliquer cette relation temporelle entre eux.",
          ],
        },
        {
          b: "p",
          t: "La seconde série (3.2.2.2) applique la même régression aux parties du temps : elles sont elles-mêmes avant et après d'autres, comme père et fils, et demandent donc un temps pour les situer. Le raisonnement de 3.2.2.1.3 est le plus intéressant, car il porte sur la nature relationnelle de la précédence.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les corrélatifs existent ensemble : si A est à gauche de B, B est à droite de A.",
            "« Avant » et « après » sont corrélatifs.",
            "Donc l'avant et l'après existent simultanément.",
            "Un attribut n'existe que si son sujet existe.",
            "Le père est le sujet de l'avant et le fils celui de l'après : ils existent donc simultanément.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** absurde : si A est avant B, A et B ne coexistent pas. Aristote note que les relatifs sont, en général, simultanés par nature (*Catégories*, 7) ; le raisonnement de Rāzī joue de cette règle contre la précédence. La preuve ne tient donc que si on réussit à faire échapper l'avant et l'après à cette simultanéité sans régression, et c'est ce qui fait chercher autre chose.",
        },
        {
          b: "retenir",
          t: [
            "Reconstruction : « avant » n'est pas la conjonction « père existe et fils pas encore » (mort du fils) ; c'est une relation réelle ; elle a un sujet qui n'est ni père ni fils : le temps.",
            "Six arguments pour la distinction ; la prémisse faible est celle qui rend l'avant réel et objectif.",
            "Objections laissées sans réponse : avant du non-être, régressions, simultanéité des corrélatifs. La preuve n'est pas retenue.",
            "Le critère que Rāzī cherche désormais : une conception du temps où le temps n'a pas lieu dans un autre temps.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "division",
      titre: "Le temps sujet de division",
      blocs: [
        {
          b: "p",
          t: "Les arguments précédents sont rongés par la régression : le temps aurait lui-même un avant et un après. Rāzī présente donc deux preuves qui y échappent. Il soutient la dernière ; sur la première il passe sans critique ni éloge (§3.3, *Maṭālib* V, p. 43-46), mais note son immunité contre les régressions.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Nous divisons le temps en parties de longueurs diverses : années, mois, jours (l'année est plus longue que le mois).",
            "Ce que l'on divise est quelque chose d'existant : le néant ne se divise pas, encore moins en parties inégales.",
            "Ce n'est pas non plus un pur inexistant : si cette chose n'avait aucune présence ni occurrence, l'esprit ne pourrait la juger passée ou future (p. 44).",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : il existe un existant qui sert de base (*mawrid*, littéralement « lieu où l'on vient puiser ») à ces divisions : c'est le temps. Il ne s'agit pas d'un existant « intégral ».",
        },
        {
          b: "def",
          titre: "qārr et non-qārr",
          t: [
            "Un existant est **qārr** (littéralement « stable », « installé » ; Adamson propose « intégral ») si toutes ses parties existent ensemble : un corps, une pierre. Il est **non-qārr** s'il n'existe que par succession : le mouvement, le temps.",
            "Le temps est donc non-qārr, car ses moments ne coexistent pas. Adamson note (note 43) que la distinction recoupe celle de l'infini actuel et de l'infini potentiel : un infini n'est possible que s'il est non-qārr.",
          ],
        },
        {
          b: "p",
          t: "Cette qualification a trois conséquences. Le temps n'est pas un existant intégral, tel un corps ou ses prédicats (*maqūlāt*, les catégories : voir « Les cinq universaux »). Il n'est pas non plus le mouvement ou une de ses propriétés : le mouvement est lui aussi non-qārr, mais il implique une succession, qui présuppose déjà le temps comme contenant. Enfin, aucun argument de régression ne tient : le temps visé n'est que le **contenant** (*ẓarf*) des mouvements divisibles en années, et il n'est pas « ceci et cela » (*laysa ka-dhā wa-lā ka-dhā*, p. 46). On n'a pas à reconnaître les temps comme « avant » ou « après » d'autres temps : ils n'ont aucune propriété temporelle supplémentaire. Pour le sens de *ẓarf*, voir « Le lieu selon Rāzī : les théories et leur défense ».",
        },
        {
          b: "histoire",
          titre: "La source probable : Abū l-Barakāt al-Baghdādī",
          t: "Rāzī ne nomme pas sa source, mais les idées remontent à **Abū l-Barakāt al-Baghdādī** (mort vers 560/1165), dans son *Kitāb al-Muʿtabar fī l-ḥikma*. Il y écrit que les gens divisent le temps en passé, présent et futur, puis en jours, heures, mois et années, et les définissent par le lever et le coucher du soleil, les cycles de la lune et du soleil, ou des périodes de chaud et de froid (vol. 2, p. 69-70). Il nie aussi que le temps soit *qārr* (vol. 3, p. 40). Rāzī modifie ce modèle : il abandonne le lien aux mouvements célestes, insiste sur l'existence indépendante du temps et ajoute l'immunité contre les régressions. L'exposé d'Abū l-Barakāt est une conception intuitive ; celui de Rāzī une théorie conçue pour résister.",
        },
        {
          b: "h",
          t: "Ce que Rāzī ne critique pas",
        },
        {
          b: "p",
          t: "Adamson cherche les critiques que Rāzī n'a pas faites. La première : cette preuve ressemble aux considérations qui soutenaient l'immédiateté du temps au faṣl 2 (§2.1.6, les noms des divisions) ; Rāzī lui-même dit que la division en années est « immédiate et évidente » (p. 44). Pourquoi alors une preuve ? Réponse : il faut distinguer la division, immédiate, et l'existence du sujet divisé, qui est une **inférence**. La seconde : les divisions en années, mois et jours sont conventionnelles. Réponse : on peut imposer mentalement des divisions arbitraires à une grandeur spatiale, mais il faut une grandeur objectivement réelle à diviser, un corps.",
        },
        {
          b: "rem",
          t: "Avicenne dit que, avant la division, le corps n'a aucune partie en acte ; la division crée la partie, soit par rupture de la continuité, soit par un acte de l'estimation (*Shifāʾ*, Physique III, 3, 1). Appliquée au temps, la leçon est subtile : la division crée les *parties*, non la *grandeur*. Les divisions peuvent être arbitraires et mentales ; la grandeur divisée, elle, est réelle.",
        },
        {
          b: "retenir",
          t: [
            "Preuve : nous divisons le temps ; le néant ne se divise pas ; donc il existe un sujet de division, non intégral.",
            "Qārr : toutes les parties coexistent ; non-qārr : elles se succèdent. Le temps est non-qārr, mais il n'est pas le mouvement.",
            "Le temps est un contenant sans propriété temporelle : il échappe aux régressions.",
            "Source probable : Abū l-Barakāt ; la preuve reste sans critique de Rāzī.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "stipulation",
      titre: "La stipulation (al-Jubbāʾī)",
      blocs: [
        {
          b: "p",
          t: "Vient la preuve préférée (§3.4, p. 46-49). Imagine que tu dises à quelqu'un : « Je viendrai quand le soleil se lèvera », ou « quand le printemps sera là ». Le moment de ton arrivée est inconnu ; le lever du soleil, lui, est connu. Tu relies ce qui est inconnu à ce qui est connu, pour que l'inconnu devienne connu par ce lien. Des gens de discernement (*ahl al-taḥqīq*) l'ont formulé ainsi : compter le temps (*taʾrīkh*), c'est relier un événement imaginé à un événement connu pour dissiper le doute (*Maṭālib* V, p. 47 ; *Mabāḥith* I, p. 761).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "On fixe un moment inconnu en le reliant à un événement connu (*tawqīt*, « stipulation »).",
            "Ce lien suppose un moment commun aux deux événements.",
            "Ce moment commun est quelque chose de distinct des deux événements.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : il existe un moment (*waqt*) qui est le contenant (*ẓarf*) des deux événements ; donc le temps existe. Ce troisième terme n'est pas durable (il n'est pas encore présent quand on fait la disposition) : c'est quelque chose qui coule, non un mouvement céleste.",
        },
        {
          b: "histoire",
          titre: "Abū ʿAlī al-Jubbāʾī et le kalām",
          t: "Cette idée précède Avicenne. Al-Ashʿarī (mort vers 324/935) rapporte dans ses *Maqālāt al-islāmiyyīn* (p. 443) la thèse d'**Abū ʿAlī al-Jubbāʾī** (mort en 303/915, muʿtazilite de Basra) : le moment (*al-waqt*) est ce qu'on stipule pour quelque chose ; si tu dis « j'arriverai quand Zayd arrivera », tu fais de l'arrivée de Zayd le moment de ta venue. Les moments sont les mouvements de la sphère céleste, que Dieu a stipulés pour les choses. Avicenne décrit la théorie au début de sa discussion (*Shifāʾ* II, 10, 1) : le temps serait la collection de moments, un moment étant un événement posé comme existant avec un autre, de sorte qu'il est le moment de cet autre. Il la critique en II, 10, 6, avec l'exemple « je te rencontrerai quand le soleil se lèvera » ; voir sur le cadre ancien du kalām « Création du monde : ḥudūth et qidam ».",
        },
        {
          b: "p",
          t: "Rāzī n'a pas inventé cette idée, mais il la modifie en profondeur. Pour al-Jubbāʾī, le moment *est* le mouvement céleste que Dieu a stipulé. Pour Rāzī, le moment est un contenant (*ẓarf*) non seulement pour mon arrivée mais aussi pour le lever du soleil ; il n'est pas identique au mouvement céleste.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dieu pourrait immobiliser les cieux et réaliser une action pendant leur arrêt.",
            "Cette action aurait lieu « à un moment ».",
            "Donc le moment n'est identique ni au mouvement céleste ni à aucun de ses attributs.",
          ],
        },
        {
          b: "p",
          t: "C'est le parallèle de l'argument d'Abū Bakr sur la disparition des cieux (§2.2.1), vu dans « L'existence du temps selon Rāzī : sceptiques et évidence ». Ce qui reste de la théorie d'al-Jubbāʾī est la seule idée que le temps est fait de moments stipulés. La primauté divine dans la stipulation n'apparaît plus ; elle disparaissait déjà du résumé d'Avicenne, et Rāzī n'essaie pas de la restaurer.",
        },
        {
          b: "rem",
          titre: "Ce que cela apporte à la théologie",
          t: "Pour un théologien, l'intérêt est double. D'un côté, la puissance divine n'est pas conditionnée par le mouvement des cieux : même cieux arrêtés, Dieu agit « à un moment ». De l'autre, la note 48 d'Adamson invite à la prudence : al-Jubbāʾī visait peut-être seulement un point épistémique (Dieu, par miséricorde, nous donne les mouvements célestes pour coordonner nos actes), non l'existence du temps comme chose distincte du lever du soleil et d'un autre événement. Il est plausible que Rāzī lise cette idée autrement qu'elle n'était prévue.",
        },
        {
          b: "p",
          t: "Le Coran lui-même relie la mesure du temps aux astres, sans que ce soit l'argument de Rāzī :",
        },
        {
          b: "p",
          t: "هُوَ ٱلَّذِى جَعَلَ ٱلشَّمْسَ ضِيَآءً وَٱلْقَمَرَ نُورًا وَقَدَّرَهُۥ مَنَازِلَ لِتَعْلَمُوا۟ عَدَدَ ٱلسِّنِينَ وَٱلْحِسَابَ مَا خَلَقَ ٱللَّهُ ذَٰلِكَ إِلَّا بِٱلْحَقِّ يُفَصِّلُ ٱلْءَايَٰتِ لِقَوْمٍ يَعْلَمُونَ",
        },
        {
          b: "p",
          t: "« C'est Lui qui a fait du soleil une clarté et de la lune une lumière, et en a fixé les phases, afin que vous sachiez le nombre des années et le calcul. Allah n'a créé cela qu'avec vérité. Il expose les signes pour des gens qui savent. » (Coran 10:5)",
        },
        {
          b: "p",
          t: "Le verset dit que les astres servent de repères au calcul ; il ne dit pas ce qu'est le moment qu'on stipule. La philosophie ajoute la question que le verset laisse ouverte : ce repère suffit-il, ou suppose-t-il un cadre qui l'excède ?",
        },
        {
          b: "h",
          t: "Avicenne contre la stipulation",
        },
        {
          b: "p",
          t: "Avicenne ne se contente pas de résumer la théorie : il la réfute (*Shifāʾ* II, 10, 9-10). Il admet d'abord que la simultanéité indique quelque chose de différent des deux mouvements simultanés (II, 10, 9) ; cela ressemble précisément au « moment » d'al-Jubbāʾī, posé pour coordonner deux événements. Puis il retourne l'observation en objection.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Selon la théorie, un moment est un événement (*ʿaraḍ*) qui sert à situer un autre événement.",
            "En tant qu'événement, il doit lui-même être situé : il lui faut un moment.",
            "Donc il faut un autre moment, et ainsi de suite.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : régression à l'infini ; en outre, l'occurrence du moment n'est pas la « vraie nature » (*ḥaqīqa*) des temps antérieur, postérieur ou simultané (II, 10, 10). Étonnamment, Rāzī, qui aime les régressions, ne soulève ni ne réfute cette objection.",
        },
        {
          b: "h",
          t: "Deux autres objections, rejetées par Rāzī",
        },
        {
          b: "p",
          t: "Il examine deux autres voies de réfutation (§3.4.1) et les écarte vite.",
        },
        {
          b: "cartes",
          items: [
            { titre: "3.4.1.1 Un lien direct", t: "Pourquoi une troisième chose ? On peut relier directement ma venue et le lever du soleil. Réponse de Rāzī (3.4.2.1, p. 49) : le lien n'est rien d'autre que « se produire en un seul et même moment et temps ». Adamson : peu satisfaisant, car circulaire, puisque le « même moment » est justement ce qu'il fallait établir." },
            { titre: "3.4.1.2 Un simple usage du langage", t: "L'argument repose sur l'usage conventionnel de la langue. Réponse (3.4.2.2, p. 49) : les débats sont vains si l'on ne compose pas des connaissances nécessaires ; tous les esprits sains reconnaissent la validité de la stipulation d'un moment ; or ces prémisses immédiates impliquent l'existence du temps." },
          ],
        },
        {
          b: "p",
          t: "La seconde réponse est une réponse de méthode. En trois temps : (1) argumenter exige des prémisses immédiates (*tarkīb ʿulūm ḍarūriyya*, « composer des connaissances nécessaires ») ; (2) la stipulation d'un moment est jugée valide par tout esprit sain ; (3) ces jugements immédiats impliquent le temps. C'est le même cercle sur les premiers principes que celui rencontré à propos du lieu (voir « Le lieu selon Rāzī : les théories et leur défense »). Pour les prémisses de la démonstration (*yaqīniyyāt*, *badīhiyyāt*), voir « Les cinq arts » de la logique arabe classique et « Le syllogisme ».",
        },
        {
          b: "h",
          t: "Pourquoi cette preuve est au faṣl 3 et non au faṣl 2",
        },
        {
          b: "p",
          t: "On pourrait croire qu'elle relève de l'évidence. Mais Rāzī dit que la connaissance immédiate est nécessaire et qu'une inférence reste requise pour aller à l'existence du temps. Nous savons immédiatement que nous stipulons des moments ; le temps est ce qui explique que nous le puissions. Une seule étape d'inférence suffit.",
        },
        {
          b: "p",
          t: "Pourquoi Rāzī n'a-t-il pas contesté la critique d'Avicenne ? Parce qu'il ne cherche pas la quiddité, seulement l'existence. Avicenne a dit que l'occurrence du moment n'est pas la nature des temps ; Rāzī répondrait : peut-être, mais elle montre que le temps existe.",
        },
        {
          b: "retenir",
          t: [
            "Pour fixer un moment inconnu par un moment connu, on suppose un moment commun, distinct des deux événements : le temps.",
            "Source : al-Jubbāʾī, rapporté par al-Ashʿarī et discuté par Avicenne ; Rāzī écarte l'identification du moment au mouvement céleste et la primauté divine.",
            "Les objections de lien direct et de convention sont écartées ; la régression d'Avicenne n'est pas discutée.",
            "Preuve rangée au faṣl 3 : une seule inférence part d'un immédiat.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "coherence",
      titre: "Cohérence et méthode",
      blocs: [
        {
          b: "p",
          t: "Comment les deux preuves finales s'accordent-elles ? La troisième parle d'un contenant (*ẓarf*) qui n'est ni intégral ni « ceci et cela » ; la quatrième parle du moment comme d'un contenant des événements, et d'un temps qui « coule ». Rāzī juge cette dernière « parmi les preuves les plus évidentes et les démonstrations les plus fortes » (p. 49). Elles se rejoignent : le temps est le contenant des événements, non un événement lui-même. Il n'a donc pas besoin d'être situé : cela répond à la régression qu'Avicenne opposait à al-Jubbāʾī, bien que Rāzī ne l'écrive pas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce que suppose 3.1", t: "Tout ce qui admet le plus et le moins existe." },
            { titre: "Ce que suppose 3.2", t: "La précédence est une relation réelle, qui demande un sujet." },
            { titre: "Ce que suppose 3.3", t: "On ne divise que ce qui existe, et qui a une grandeur." },
            { titre: "Ce que suppose 3.4", t: "Lier deux événements demande un moment commun, distinct d'eux." },
          ],
        },
        {
          b: "h",
          t: "Les trois distinctions de Rāzī",
        },
        {
          b: "p",
          t: "Adamson conclut en soulignant la rigueur méthodologique de Rāzī. Il respecte, tout au long du texte, trois distinctions.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Mental et objectif", t: "Rāzī précise chaque fois si une preuve (ou une considération qui n'est pas une preuve) établit l'existence objective ou seulement l'existence dans l'esprit." },
            { titre: "Immédiat et prouvé", t: "Affirmer l'immédiateté du temps n'est pas le prouver. Les deux preuves préférées de Rāzī exigent une seule inférence depuis ce qui est immédiat : la division en années, la stipulation d'un moment." },
            { titre: "Existence et essence", t: "Se demander si le temps existe, c'est autre chose que dire ce qu'il est. Cette discipline remonte à Aristote (*Physique* IV, 10, 217b31-32) et s'accorde avec la distinction avicennienne entre existence et essence." },
          ],
        },
        {
          b: "p",
          t: "Ce scrupule repose sur un principe de **parcimonie** tacite, sensible dans le faṣl 1 : l'hypothèse par défaut devrait être que le temps n'a qu'une existence mentale ; si nous devons croire en son existence objective, il faut une bonne raison. Adamson y voit la version de Rāzī de ce qu'on appellera plus tard le rasoir d'Ockham (Guillaume d'Ockham, vers 1287-1347), formulée plusieurs générations plus tôt et en termes de distinction entre existence mentale et objective. C'est un rapprochement d'historien, non une thèse que Rāzī énonce ainsi.",
        },
        {
          b: "h",
          t: "La position finale sur l'existence",
        },
        {
          b: "p",
          t: "Au total, Rāzī saisit le temps au sens étroit en reliant les événements du monde changeant, et il résiste aux preuves qui le font dépendre du mouvement. Dans une autre œuvre, la *Risāla kamāliyya* (p. 68), il dit que la plupart des philosophes affirment le temps parce que nous savons par nécessité de l'intellect qu'aujourd'hui existe, qu'hier est passé et que le futur est à venir ; la différence entre hier, aujourd'hui et demain est connue nécessairement. C'est l'équivalent arabe d'une intuition que la philosophie moderne appelle la série A de McTaggart (« L'irréalité du temps », 1908) : la distinction du passé, du présent et du futur est première, indépendante de l'ordre « plus tôt que ». Voir « Le temps en logique » pour la logique de ces séries, et « L'existence du temps selon Rāzī : sceptiques et évidence » pour l'évidence.",
        },
        {
          b: "rem",
          t: "La suite logique est la question de la quiddité : si le temps existe, qu'est-il ? Rāzī y répond dans la section suivante des *Maṭālib*, où il distingue trois durées (changeant avec changeant, changeant avec immuable, immuable avec immuable) et penche tardivement vers la thèse de Platon : voir « Le compte platonicien du temps chez Rāzī ».",
        },
        {
          b: "retenir",
          t: [
            "Quatre preuves : la possibilité de parcours (avicennienne), la précédence, la division, la stipulation.",
            "Rāzī rejette la première, ne soutient pas la deuxième, laisse passer la troisième, préfère la quatrième.",
            "Trois distinctions : mental et objectif, immédiat et prouvé, existence et essence.",
            "Le temps est un contenant sans propriété temporelle : cela le protège de la régression.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "lectures",
      titre: "Lectures",
      blocs: [
        {
          b: "p",
          t: "Cette section réunit les œuvres qui méritent d'être consultées. Les sources anciennes d'abord, puis les études modernes signalées par Adamson.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Aristote", t: "*Physique* IV, 10-14 : l'aporie du temps (217b29-218a30), puis sa définition." },
            { titre: "Avicenne", t: "*al-Shifāʾ*, partie *al-Samāʿ al-ṭabīʿī* (La Physique de la Guérison, éd. et trad. J. McGinnis, Brigham Young University Press, 2009) ; *al-Naǧāt* (éd. ʿA. R. ʿUmayra, 1992)." },
            { titre: "Abū l-Barakāt al-Baghdādī", t: "*Kitāb al-Muʿtabar fī l-ḥikma* (Hyderabad, 1938-1939), tome 2, p. 69-70 et tome 3, p. 36-40." },
            { titre: "Abū Bakr al-Rāzī", t: "*Rasāʾil falsafiyya* (éd. P. Kraus, Le Caire, 1939) ; *Kitāb al-Shukūk ʿalā Jālīnūs* (« Doutes sur Galien »)." },
            { titre: "Fakhr al-Dīn al-Rāzī", t: "*al-Maṭālib al-ʿāliya* (vol. 5, p. 33-49) ; *al-Mabāḥith al-mashriqiyya* (vol. 1, p. 755-761) ; *Risāla kamāliyya* ; *Sharḥ ʿUyūn al-ḥikma*." },
            { titre: "Al-Ashʿarī et Thémistius", t: "*Maqālāt al-islāmiyyīn* (éd. H. Ritter) pour la thèse d'al-Jubbāʾī ; Thémistius, *Paraphrase de la Physique*, pour la tradition grecque." },
            { titre: "Études", t: "Peter Adamson, l'étude sur l'existence du temps dans les *Maṭālib* ; U. Coope sur le temps chez Aristote ; J. McGinnis sur le temps chez Avicenne ; D. Black sur l'estimation (*wahm*) chez Avicenne ; Rizvi (Mīr Dāmād) ; R. Sharples sur Alexandre d'Aphrodise ; Shihadeh, Mayer, Griffel, Rashed, Ibrahim sur Rāzī et la philosophie arabe." },
          ],
        },
        {
          b: "rem",
          t: "Pour le lieu, le pendant spatial de ces discussions : « Le lieu selon Rāzī : les théories et leur défense » et « Le lieu selon Rāzī : l'attaque de la théorie de la surface ». Pour l'éternité du monde et la création, « Création du monde : ḥudūth et qidam ».",
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    {
      id: "e01",
      niveau: 1,
      notions: ["sources"],
      type: "nombre",
      question: "Combien de preuves de l'existence du temps le faṣl 3 des Maṭālib examine-t-il ?",
      reponse: 4,
      pourquoi: "Quatre : la possibilité de parcours d'Avicenne, la précédence et la postériorité, le temps sujet de division, la stipulation (tawqīt).",
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["sources", "methode"],
      type: "vraifaux",
      affirmation: "Dans le faṣl 3, Rāzī cherche à dire ce qu'est le temps (sa quiddité).",
      juste: false,
      pourquoi: "Il ne s'occupe que de son existence : la quiddité est traitée plus tard, dans une autre section des Maṭālib.",
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["avicenne"],
      type: "qcm",
      question: "Que conclut la preuve d'Avicenne à partir des trois scénarios de mouvements ?",
      options: [
        o("La possibilité de parcourir une distance à une vitesse est un existant quantitatif : c'est le temps", "C'est la conclusion : ce qui admet le plus et le moins est quelque chose d'existant.", true),
        o("Le temps est identique au mouvement", "Le scénario (b) écarte précisément cette identification.", false),
        o("Le temps est un pur concept de l'esprit", "Avicenne veut établir une existence objective.", false),
        o("Le temps est la grandeur du mobile", "Le scénario (c) écarte cette identification.", false),
      ],
    },
    {
      id: "e04",
      niveau: 1,
      notions: ["stipulation"],
      type: "qcm",
      question: "Qui défendait, selon al-Ashʿarī, la théorie du moment comme ce qu'on « stipule » pour un autre événement ?",
      options: [
        o("Abū ʿAlī al-Jubbāʾī, muʿtazilite de Basra", "C'est lui que rapporte al-Ashʿarī dans les Maqālāt.", true),
        o("Avicenne", "Avicenne décrit puis réfute cette théorie, il ne la défend pas.", false),
        o("Abū Bakr al-Rāzī", "Il tient le temps pour autosubsistant et évident.", false),
        o("Abū l-Barakāt al-Baghdādī", "Il est la source probable de la troisième preuve, non de celle-ci.", false),
      ],
    },
    {
      id: "e05",
      niveau: 1,
      notions: ["division"],
      type: "vraifaux",
      affirmation: "Une pierre est un existant qārr : toutes ses parties existent ensemble.",
      juste: true,
      pourquoi: "Un existant est qārr si ses parties sont présentes simultanément ; un corps l'est. Le temps et le mouvement, qui n'existent que par succession, ne le sont pas.",
    },
    {
      id: "e06",
      niveau: 1,
      notions: ["precedence"],
      type: "nombre",
      question: "Combien d'arguments Rāzī avance-t-il pour montrer que l'avant n'est pas identique à l'existence du père et à la non-existence du fils ?",
      reponse: 6,
      pourquoi: "Six arguments, de 3.2.1.1 à 3.2.1.6 : indépendance conceptuelle, relation et relata, impossibilité d'inverser, essences différentes, éléments non relationnels, et Dieu.",
    },
    // ── niveau 2
    {
      id: "e07",
      niveau: 2,
      notions: ["avicenne"],
      type: "qcm",
      question: "Quel scénario établit, selon Rāzī, que la possibilité de parcours n'est ni la grandeur du mobile ni l'étendue de l'intervalle ?",
      options: [
        o("(c) : départ commun, vitesses différentes", "C'est lui : à intervalle et départ identiques, seule la vitesse varie.", true),
        o("(a) : mêmes vitesses, mêmes points", "Il établit seulement qu'il existe quelque chose qu'on appelle temps.", false),
        o("(b) : départs différents, arrivée commune", "Il écarte le mouvement lui-même, la lenteur, la rapidité et la grandeur du mouvement.", false),
        o("Aucun des trois", "Chacun écarte des candidats.", false),
      ],
    },
    {
      id: "e08",
      niveau: 2,
      notions: ["circularite"],
      type: "qcm",
      question: "Pourquoi Rāzī juge-t-il la preuve d'Avicenne circulaire (§3.1.1) ?",
      options: [
        o("Parce que « rapide » et « lent », comme « ensemble », se définissent déjà par le temps", "On prétend prouver le temps avec des notions qui le supposent.", true),
        o("Parce que le temps n'existe pas", "Rāzī ne soutient pas cela ici.", false),
        o("Parce que le mouvement est impossible", "Aucun argument de ce genre.", false),
        o("Parce qu'Avicenne utilise le mot « instant »", "Au contraire, Avicenne évite ce mot (ān).", false),
      ],
    },
    {
      id: "e09",
      niveau: 2,
      notions: ["circularite"],
      type: "formaliser",
      phrase: "Si l'existence du temps est connue immédiatement, alors la preuve d'Avicenne est superflue.",
      dictionnaire: { p: "l'existence du temps est connue immédiatement", q: "la preuve d'Avicenne est superflue" },
      attendue: "p → q",
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["division"],
      type: "nombre",
      question: "Parmi une table, un mouvement, un mois et une pierre, combien d'existants sont qārr ?",
      reponse: 2,
      pourquoi: "La table et la pierre : leurs parties existent ensemble. Le mouvement et le mois (une période de temps) n'existent que par succession : aucune de leurs parties n'est co-présente avec les autres.",
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["precedence"],
      type: "qcm",
      question: "Pourquoi « le père est avant le fils » n'est-il pas la simple conjonction « le père existe et le fils n'existe pas » ?",
      options: [
        o("Parce que cette conjonction est aussi vraie après la mort du fils, alors que le père n'est plus « avant » lui", "C'est le contre-test : même état, mais l'avant n'a plus cours.", true),
        o("Parce que le père n'existe jamais en même temps que le fils", "C'est faux : ils coexistent.", false),
        o("Parce que le fils n'existe pas", "Cela décrit l'état, pas la relation.", false),
        o("Parce que les deux choses sont des relations", "Père et fils sont des êtres non relationnels.", false),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["precedence"],
      type: "evaluer",
      formule: "p ↔ (q ∧ r)",
      valuation: { p: false, q: true, r: true },
      consigne: "Pose p : « le père est avant le fils », q : « le père existe », r : « le fils n'existe pas ». Le fils est mort : p est faux, q et r sont vrais. Que vaut la formule ?",
      explication: "Ici q ∧ r est vrai et p est faux : le biconditionnel est faux. L'état « père existe, fils non » ne suffit pas à fonder l'avant.",
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["mental"],
      type: "qcm",
      question: "Que concède au plus la deuxième objection de Rāzī (§3.1.2) à la preuve d'Avicenne ?",
      options: [
        o("Que la chose étendue décrite par l'estimation (wahm) peut être jugée croître et décroître", "Ce serait une existence seulement mentale, que même le sceptique accordait.", true),
        o("Que le temps existe objectivement", "C'est justement ce qu'elle refuse.", false),
        o("Que le temps est un corps", "Il n'est question d'aucun corps.", false),
        o("Qu'il n'y a aucune comparaison de durées", "On compare bien des durées, mais cette comparaison est un acte de wahm.", false),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["avicenne", "methode"],
      type: "vraifaux",
      affirmation: "Rāzī reprend, dans son exposé de la preuve, la thèse d'Avicenne que le temps dépend du mouvement.",
      juste: false,
      pourquoi: "Il omet cette conséquence : pour la seule question de l'existence objective, il est sans importance que le temps soit ou non autosubsistant.",
    },
    // ── niveau 3
    {
      id: "e15",
      niveau: 3,
      notions: ["circularite"],
      type: "validite",
      premisses: ["p ∨ q", "p → r", "q → s"],
      conclusion: "r ∨ s",
    },
    {
      id: "e16",
      niveau: 3,
      notions: ["circularite"],
      type: "validite",
      premisses: ["p → r", "r"],
      conclusion: "p",
      explication: "Ce serait une affirmation du conséquent : « si le temps est immédiat, la preuve est superflue ; la preuve est superflue, donc le temps est immédiat » ne suit pas.",
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["regression"],
      type: "validite",
      premisses: ["p", "p → q", "q → r"],
      conclusion: "r",
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["regression"],
      type: "qcm",
      question: "Dans la reconstruction du chevauchement des durées futures (3.1.3.2), quelle prémisse est la plus contestable ?",
      options: [
        o("Si t existe maintenant, alors la totalité de t existe maintenant", "C'est la troisième, la prémisse suspecte : elle suppose que le temps est tout entier présent.", true),
        o("Une partie de t se produit demain", "Prémisse méréologique plausible.", false),
        o("Si le tout existe maintenant, chacune de ses parties existe maintenant", "Plausible aussi.", false),
        o("Il existe un temps de maintenant à demain", "C'est ce que l'avicennien affirme.", false),
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["regression"],
      type: "qcm",
      question: "Pourquoi Adamson juge-t-il peu probante la régression de 3.1.3.1 (« le temps a un autre temps ») ?",
      options: [
        o("Les possibilités plus petites sont des parties de premier ordre de la plus grande, non des temps d'ordre supérieur", "Paris-Würzburg est une partie de Londres-Munich, non un temps au second degré.", true),
        o("Parce que Avicenne ne parle pas de possibilités", "Il en parle précisément.", false),
        o("Parce que Rāzī reconnaît que la régression est inoffensive", "Il l'avance comme objection.", false),
        o("Parce que le temps est infini", "L'argument ne porte pas sur l'infinité du temps.", false),
      ],
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["verre"],
      type: "qcm",
      question: "Que montre l'argument du verre (3.1.3.3) ?",
      options: [
        o("Que la règle d'Avicenne prouverait aussi l'existence d'extensions autosubsistantes, qu'il rejette : elle prouve trop", "C'est une parité : si la possibilité de contenir existe, l'espace aussi.", true),
        o("Que le verre est un lieu", "L'argument ne porte pas sur la nature du verre.", false),
        o("Que le temps est identique au lieu", "Il n'y a pas d'identification.", false),
        o("Que le temps n'existe pas", "Il vise la règle d'inférence d'Avicenne.", false),
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["relatifs"],
      type: "equivalence",
      a: "p → ¬q",
      b: "q → ¬p",
      consigne: "Pose p : « A est avant B », q : « A et B existent ensemble ». Les deux phrases « si A est avant B, A et B ne coexistent pas » et « si A et B coexistent, A n'est pas avant B » sont-elles équivalentes ?",
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["mental"],
      type: "qcm",
      question: "Dans l'argument d'Aristote contre l'existence du temps (passé et futur n'existent pas ; ce qui est composé de non-existants n'existe pas), qui refuse la prémisse « passé et futur n'existent pas » ?",
      options: [
        o("L'éternaliste, pour qui tous les instants existent", "Il tient le passé et le futur pour existants, ailleurs dans le temps.", true),
        o("Le présentiste", "Il l'accepte : seul le présent existe.", false),
        o("Les deux", "Le présentiste ne la refuse pas.", false),
        o("Aucun des deux", "L'éternaliste la refuse.", false),
      ],
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["division"],
      type: "qcm",
      question: "Pourquoi, dans la troisième preuve, ce que l'on divise en années et en mois n'est-il pas un pur inexistant ?",
      options: [
        o("Parce que le néant ne se divise pas, et que l'esprit ne pourrait le juger passé ou futur s'il n'avait aucune présence", "Ce sont les deux raisons données.", true),
        o("Parce que les années sont des corps", "Le temps n'est pas un corps.", false),
        o("Parce que Dieu le divise", "Aucun rôle divin dans cette preuve.", false),
        o("Parce que les divisions sont arbitraires", "L'arbitraire n'établit rien : il faut une grandeur à diviser.", false),
      ],
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["stipulation"],
      type: "qcm",
      question: "Dans « je viendrai quand le soleil se lèvera », qu'est-ce qui est inconnu et qu'est-ce qui est connu ?",
      options: [
        o("Le moment de mon arrivée est inconnu ; le lever du soleil est connu", "On relie l'inconnu au connu pour dissiper le doute.", true),
        o("Le lever du soleil est inconnu ; mon arrivée est connue", "C'est l'inverse.", false),
        o("Les deux sont inconnus", "Le lever du soleil sert de repère connu.", false),
        o("Les deux sont connus", "Alors on n'aurait pas à les relier.", false),
      ],
    },
    // ── niveau 4
    {
      id: "e25",
      niveau: 4,
      notions: ["verre"],
      type: "qcm",
      question: "Quelle disanalogie Adamson prête-t-il à Avicenne entre la possibilité d'accueillir des corps et celle de se mouvoir ?",
      options: [
        o("Pour le lieu, la surface contenante donne déjà une grandeur ; pour le temps, rien d'autre ne joue ce rôle", "La surface explique l'occupation de la tasse ; le temps est la seule grandeur de la possibilité de mouvement.", true),
        o("Le lieu n'a aucune grandeur", "La surface en a une.", false),
        o("Le temps est un corps", "Il n'est pas un corps.", false),
        o("Lieu et temps n'existent ni l'un ni l'autre", "Avicenne tient les deux pour objectifs.", false),
      ],
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["relatifs"],
      type: "qcm",
      question: "Pourquoi l'objection des corrélatifs (3.2.2.1.3) aboutit-elle à une absurdité ?",
      options: [
        o("Si l'avant et l'après sont corrélatifs, ils existent ensemble ; leurs sujets, père et fils, existeraient donc ensemble", "Un attribut n'existe que si son sujet existe ; or A avant B suppose que A et B ne coexistent pas.", true),
        o("Parce que le père n'a pas de fils", "Ce n'est pas le point.", false),
        o("Parce que le temps est infini", "Pas de lien avec l'infini.", false),
        o("Parce que les relations n'existent pas", "L'objection part de l'hypothèse qu'elles existent.", false),
      ],
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["division"],
      type: "formaliser",
      phrase: "Le temps existe objectivement seulement s'il y a quelque chose qu'on divise, et le temps n'est ni un corps ni un mouvement.",
      dictionnaire: { p: "le temps existe objectivement", q: "il y a quelque chose qu'on divise", r: "le temps est un corps", s: "le temps est un mouvement" },
      attendue: "(p → q) ∧ ¬r ∧ ¬s",
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["division", "methode"],
      type: "qcm",
      question: "Pourquoi la troisième preuve est-elle immunisée contre les régressions ?",
      options: [
        o("Le temps visé est un simple contenant (ẓarf), non « ceci et cela » : il n'a pas de propriété temporelle qui demande un autre temps", "Aucune régression ne peut donc s'amorcer.", true),
        o("Parce que Rāzī la réfute", "Il ne la critique pas.", false),
        o("Parce qu'elle ne parle pas du temps", "Elle parle du sujet des divisions du temps.", false),
        o("Parce que le temps est intégral (qārr)", "Il est non-qārr.", false),
      ],
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["stipulation"],
      type: "qcm",
      question: "Que montre l'hypothèse d'un Dieu qui immobilise les cieux et agit pendant leur arrêt ?",
      options: [
        o("Que le moment n'est identique ni au mouvement céleste ni à ses attributs", "L'action aurait lieu « à un moment » malgré l'absence de mouvement.", true),
        o("Que Dieu est dans le temps", "Ce n'est pas la conclusion.", false),
        o("Que le temps n'existe pas", "Au contraire, il subsiste.", false),
        o("Que les cieux sont éternels", "Aucun rapport.", false),
      ],
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["reponses"],
      type: "qcm",
      question: "Quelle est l'objection d'Avicenne à la théorie de la stipulation ?",
      options: [
        o("Un moment, étant un événement, doit lui-même être situé par un moment : régression", "Le moment ne peut conférer la simultanéité simplement en étant un événement.", true),
        o("Le soleil ne se lève pas", "Aucun rapport.", false),
        o("Les moments sont infinis", "Le problème est la régression, non l'infinité.", false),
        o("Dieu n'a pas stipulé les moments", "Avicenne ne discute pas ce point.", false),
      ],
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["reponses"],
      type: "vraifaux",
      affirmation: "Rāzī soulève explicitement la régression d'Avicenne contre la stipulation, puis y répond.",
      juste: false,
      pourquoi: "Étonnamment, malgré son goût pour les régressions, il n'en parle pas : il examine deux autres objections (lien direct, usage du langage).",
    },
    // ── niveau 5
    {
      id: "e32",
      niveau: 5,
      notions: ["reponses", "methode"],
      type: "qcm",
      question: "Pourquoi la preuve de la stipulation est-elle rangée au faṣl 3 et non au faṣl 2 ?",
      options: [
        o("Nous savons immédiatement que nous stipulons des moments, mais il faut une inférence pour aller de là à l'existence du temps", "Une seule étape d'inférence : le temps explique que nous le puissions.", true),
        o("Parce qu'elle prouve que le temps est faux", "Elle le prouve réel.", false),
        o("Parce qu'elle ne suppose rien d'immédiat", "Elle part de jugements immédiats.", false),
        o("Parce qu'elle est d'Avicenne", "Elle vient du kalām.", false),
      ],
    },
    {
      id: "e33",
      niveau: 5,
      notions: ["reponses"],
      type: "qcm",
      question: "Pourquoi Adamson trouve-t-il peu satisfaisante la réponse de Rāzī à l'objection du lien direct (§3.4.2.1) ?",
      options: [
        o("Elle réduit le lien à « se produire en un même moment », ce qui suppose ce qu'il fallait établir", "Le « même moment » est justement l'objet de la preuve : cercle.", true),
        o("Elle ne répond à rien", "Elle répond : le lien consiste à partager un moment.", false),
        o("Elle contredit le Coran", "Il n'en est pas question.", false),
        o("Elle suppose que le temps est infini", "Pas de rapport.", false),
      ],
    },
    {
      id: "e34",
      niveau: 5,
      notions: ["methode"],
      type: "qcm",
      question: "Que signifie le principe tacite de parcimonie qu'Adamson décèle chez Rāzī ?",
      options: [
        o("L'hypothèse par défaut est que le temps n'a qu'une existence mentale ; l'existence objective exige une bonne raison", "C'est son rasoir d'Ockham avant la lettre, selon Adamson.", true),
        o("Le temps est le plus petit possible", "Sans rapport.", false),
        o("Il ne faut citer qu'une seule preuve", "Il en examine quatre.", false),
        o("Il faut préférer toute théorie courte", "Le principe porte sur les entités postulées.", false),
      ],
    },
    {
      id: "e35",
      niveau: 5,
      notions: ["verre"],
      type: "qcm",
      question: "Que dit le dilemme de la réification posé à Avicenne ?",
      options: [
        o("Traiter les possibilités comme des choses fait exister l'espace ; ne pas le faire retire aussi son existence au temps", "Il lui faut une disanalogie entre possibilité de contenir et possibilité de mouvement.", true),
        o("Que les possibilités n'existent jamais", "Ce n'est pas la conclusion.", false),
        o("Que l'espace est un corps", "Aucun lien.", false),
        o("Que le temps est éternel", "Aucun lien.", false),
      ],
    },
    {
      id: "e36",
      niveau: 5,
      notions: ["methode", "stipulation", "division"],
      type: "vraifaux",
      affirmation: "Selon Adamson, les deux preuves préférées de Rāzī (division et stipulation) exigent chacune une seule inférence à partir d'un jugement immédiat.",
      juste: true,
      pourquoi: "On passe de ce qui est connu immédiatement (nous divisons en années ; nous stipulons un moment) à l'existence du temps : elles se rapprochent ainsi d'accepter l'immédiateté du temps tout en restant des preuves.",
    },
  ],
};
