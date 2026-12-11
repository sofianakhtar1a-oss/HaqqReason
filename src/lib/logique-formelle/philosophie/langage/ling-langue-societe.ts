import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const lingLangueSociete: Chapitre = {
  id: "ling-langue-societe",
  titre: "La langue, fait social et historique (linguistique)",
  resume:
    "Ce que veut dire que la langue est un fait social (Meillet, Durkheim), pourquoi il y a tant de langues, quelles forces les unissent ou les divisent, comment elles changent sans que personne le décide, ce que la volonté peut y faire, ce qui lie une langue à une nation, et le débat sur les langues internationales, d'après Dauzat (1912) et ce que la linguistique en a gardé.",
  notions: [
    { id: "fait-social", nom: "La langue, fait social : Meillet, Durkheim, formation collective" },
    { id: "innovation", nom: "Innovation : invention individuelle puis imitation, ou évolution simultanée" },
    { id: "valeur-sociale", nom: "Valeur sociale des mots : tabou, prestige, registres" },
    { id: "inventaire", nom: "La langue, inventaire d'un état social (paléontologie linguistique)" },
    { id: "diversite", nom: "Diversité des langues : analogie biologique, Babel et āya, singularité du signe" },
    { id: "forces", nom: "Forces d'unification et de scission ; pouvoir central ; accent acquis" },
    { id: "mentalite", nom: "Langue et mentalité d'un peuple (Humboldt) ; chevauchement des sens" },
    { id: "evolution", nom: "Évolution lente, inconsciente, refaite par l'enfant ; vitesse du changement" },
    { id: "classification", nom: "Classification des évolutions (Meillet) et échelle de l'inconscient au conscient" },
    { id: "volonte", nom: "Volonté, néologisme et déterminisme linguistique" },
    { id: "nation", nom: "Langue et nationalité : trois modèles, langue et nation" },
    { id: "internationales", nom: "Langues internationales : projets, divergence, spécialisation, diversité comme bien" },
  ],
  sections: [
    /* ───────────────────────────── 1. Fait social ───────────────────────────── */
    {
      id: "fait-social",
      titre: "Fait social",
      blocs: [
        {
          b: "p",
          t: "Quand tu parles, tu fais quelque chose de très personnel : tu choisis tes mots, tu mets ta voix, tu dis ce que tu penses. Pourtant, rien de ce que tu dis ne serait compris si tu avais inventé ta langue. Cette tension entre l'acte individuel et le cadre collectif est le point de départ de la sociologie du langage. Dauzat y consacre le début de son premier chapitre, et il ajoute une remarque de méthode : la linguistique **apporte** des faits à la sociologie et en **reçoit** des idées. Ce chapitre en suit les conséquences : une langue est un fait social, donc historique ; elle se divise, s'unifie, change lentement, résiste à la volonté, accompagne les nations et se heurte à l'idée d'une langue commune à tous.",
        },
        {
          b: "rem",
          titre: "Où trouver le reste",
          t: "L'histoire des écoles (grammaire comparée, néo-grammairiens, sociologues) est dans « Linguistique : naissance et courants (Dauzat) », qui expose déjà la thèse de Meillet sur les causes sociales et la distinction entre origine et propagation d'un changement. Ici, on étudie la langue elle-même comme objet social ; on n'y revient pas. Le signe, l'arbitraire et la distinction entre langue et parole (Saussure) sont dans « Le langage et le signe ».",
        },
        { b: "h", t: "La langue comme institution collective" },
        {
          b: "def",
          titre: "langue, fait social (Meillet)",
          t: [
            "Pour Antoine Meillet (*Introduction à l'étude comparative des langues indo-européennes*, 1903), le langage est un **fait social** : il sert à échanger des pensées, et il n'existe qu'au sein d'un groupe. Le système d'associations entre sons et idées que chaque individu porte en lui n'est jamais identique à celui d'un autre ; il est pourtant **sensiblement le même** dans un groupe, et cette quasi-identité est la condition de l'intercompréhension.",
            "Remarque ce que la thèse ne dit pas : elle n'exige pas que deux locuteurs aient exactement les mêmes associations, seulement qu'elles se recouvrent assez pour que les messages passent. C'est une identité approximative, qui admet des écarts d'un individu à l'autre.",
          ],
        },
        {
          b: "def",
          titre: "fait social (Durkheim)",
          t: "Émile Durkheim (1858-1917) appelle **fait social** une manière d'agir, de penser ou de sentir qui est **extérieure** à l'individu (elle existe avant lui et sans lui) et qui exerce sur lui une **contrainte** (on la ressent comme une règle quand on s'en écarte). Il le dit dans *Les Règles de la méthode sociologique* (1895). Dauzat rapporte l'application de cette idée à la langue, telle que les sociologues de *L'Année sociologique* la formulaient.",
        },
        {
          b: "p",
          t: "Voici l'argument de Durkheim appliqué à la langue, mis en prémisses et en conclusion :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute déviation de l'usage provoque une réaction : moquerie, correction, incompréhension. (prémisse 1)",
            "Aucun individu ne peut, à lui seul, changer la langue. (prémisse 2)",
            "Donc la langue ne dépend de la volonté d'aucun locuteur : elle est extérieure à chacun et le contraint. (conclusion)",
            "Et pourtant elle n'a aucune réalité en dehors des individus qui la parlent : elle existe seulement dans leurs têtes et leurs bouches. (complément)",
          ],
        },
        {
          b: "p",
          t: "Le paradoxe est voulu : la langue est **générale** (commune à tous les membres du groupe), **extérieure** à chacun, et pourtant faite uniquement de ce que font les individus. C'est un fait **sui generis**, qui n'est ni purement psychologique (il dépasse chaque esprit) ni une chose matérielle (il n'existe que par les esprits).",
        },
        {
          b: "rem",
          titre: "Les échos de la thèse",
          t: "Saussure reprend l'idée : la langue est le côté social du langage, que l'individu ne peut ni créer ni modifier, tandis que la parole est un acte individuel (voir « Le langage et le signe »). Wittgenstein, de son côté, tire de l'usage commun la notion de règle ; et le problème de savoir ce que c'est que *suivre une règle* (Kripke, *Wittgenstein on Rules and Private Language*, 1982) revient à demander ce qui fait qu'un usage est correct pour une communauté (voir « Définir, nommer, employer les mots »).",
        },
        {
          b: "piege",
          titre: "Les limites de l'argument",
          t: [
            "Trois objections montrent ce que l'argument ne prouve pas. Première objection : la sanction sociale d'une faute de langue est souvent faible ou nulle (un accent, un mot nouveau passent sans réaction) ; la contrainte est donc graduée, non absolue. Deuxième objection : la prémisse 2 est vraie d'un individu isolé, mais fausse pour des groupes : un changement d'usage est toujours le fait de plusieurs locuteurs, souvent de jeunes, et la langue change (on l'a vu à Martha's Vineyard, où William Labov a observé en 1963 un changement de prononciation porté par un groupe précis). Troisième objection, celle de Chomsky : ce que l'enfant acquiert est une **grammaire intériorisée**, un savoir individuel, qui n'est pas une chose extérieure à lui.",
            "Il faut donc lire « extérieure » avec prudence : la langue est extérieure à chaque individu *pris isolément*, non à tous les individus ensemble, et on ne doit pas faire d'elle une réalité qui flotterait au-dessus des locuteurs. Parler d'une langue comme d'un organisme, d'un être qui vit et qui meurt, c'est précisément l'abus que Dauzat dénonce plus loin.",
          ],
        },
        {
          b: "rem",
          titre: "Une formation collective",
          t: "Pris en bloc, le langage est donc une **formation collective**, au même titre que la religion, le droit ou les institutions d'un groupe. On ne peut pas dire ce qui revient à chacun dans cette formation : personne n'a inventé le français, personne n'en est l'auteur. C'est la raison pour laquelle Dauzat juge vaine, faute de documents, la recherche d'un inventeur ou d'un moment d'invention (voir « Linguistique : naissance et courants (Dauzat) », section « Origine du langage »).",
        },
        { b: "h", t: "Qui innove ? Deux mécanismes" },
        {
          b: "p",
          t: "Dauzat range parmi les questions controversées la **part des phénomènes d'origine individuelle**, propagés par imitation plus ou moins consciente, et la **part des phénomènes produits simultanément** chez un grand nombre d'individus, sous une même cause. Cette alternative est celle de tout changement de langue.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Invention puis imitation",
              t: "Un individu produit une forme nouvelle (un mot, une façon de prononcer) ; d'autres l'adoptent par imitation, puis elle se répand. C'est le modèle du sociologue Gabriel Tarde (*Les Lois de l'imitation*, 1890) et d'Hermann Paul (*Prinzipien der Sprachgeschichte*, 1880). Il convient bien aux mots, aux tournures et aux modes de langage.",
            },
            {
              titre: "Évolution parallèle",
              t: "Le même changement se produit à peu près en même temps chez beaucoup de locuteurs, parce que la cause (la même habitude articulatoire, le même contexte) est la même pour tous. C'est le modèle qui rend compte de la régularité des lois phonétiques (voir « Sons, lois phonétiques et écriture (linguistique) »).",
            },
          ],
        },
        {
          b: "rem",
          titre: "Ce que la sociolinguistique a tranché",
          t: "Les deux modèles ne s'excluent pas. La sociolinguistique de Labov (années 1960 et 1970) montre qu'un changement commence chez des groupes précis, puis gagne d'autres groupes selon des liens sociaux : c'est la distinction entre origine et propagation déjà présentée dans « Linguistique : naissance et courants (Dauzat) ».",
        },
        { b: "h", t: "La valeur sociale des mots" },
        {
          b: "p",
          t: "Les mots n'ont pas seulement un sens : ils ont un **statut social**. Dauzat en donne deux séries d'exemples.",
        },
        {
          b: "def",
          titre: "tabou linguistique",
          t: "Le **tabou** (défini avec l'euphémisme dans « Le mot, l'idée et le changement de sens (linguistique) », section « Causes et rythme du changement de sens ») est ici regardé comme un fait social : une société frappe un mot d'interdit, que l'on ne prononce qu'en des circonstances fixées (rites solennels). Dauzat cite le latin *infandum* (« ce qui ne doit pas être dit ») et un nom secret de Rome que la religion défendait de prononcer ou d'écrire ; on a conjecturé *Quirites*, mais l'identité de ce nom reste incertaine. À l'inverse, certains mots ou formules ont un **pouvoir de conjuration ou d'exorcisme** : on croit qu'en les disant, on agit sur les choses.",
        },
        {
          b: "ex",
          titre: "Quand le tabou change la langue : l'ours",
          t: "Le mot indo-européen de l'ours (*h₂ṛ́tḱos* reconstruit) subsiste en latin (*ursus*) et en grec (*arktos*). Les langues germaniques et slaves l'ont perdu : l'anglais *bear* est à l'origine un surnom (« le brun »), le russe *medved'* signifie « le mangeur de miel ». L'hypothèse la plus courante veut que le nom ancien ait été évité par crainte d'attirer l'animal. Le tabou agit ainsi comme une **cause de changement de vocabulaire**, par substitution d'un euphémisme.",
        },
        {
          b: "rem",
          titre: "Le tabou et les noms divins",
          t: [
            "Dans la perspective de la théologie, on rapproche volontiers les mots-tabous des **noms divins**. Les religions n'ont pas toutes la même attitude : certaines évitent de prononcer le nom de Dieu (la tradition juive lit *Adonaï* à la place du nom écrit, par respect), alors que l'islam en fait au contraire un objet d'invocation. Le Coran dit :",
            "Le Coran (7:180) appelle à invoquer Dieu par ses « plus beaux noms » (*al-asmāʾ al-ḥusnā*) et à laisser ceux qui dévient au sujet de ces noms ; le verset est cité en arabe dans « Sens, référence, vérité et signification ».",
            "Ce n'est donc pas un tabou, puisque le nom doit être prononcé (*duʿāʾ*, *dhikr*). L'interdit porte sur la **déviation** (*ilḥād*) : détourner les noms, les appliquer à autre chose que Dieu. Les exégètes y voient notamment l'emploi de noms dérivés de ceux de Dieu pour des idoles. Cette distinction entre usage réglé et usage détourné rejoint l'étude des formules rituelles comme actes de langage : voir « Actes de langage, implicature et communication » pour les performatifs, et « Sens, référence, vérité et signification » pour les noms divins. Une tradition prudente distingue aussi la récitation qui invoque Dieu seul de toute formule qui associerait à Lui une autre puissance (*shirk*).",
          ],
        },
        {
          b: "p",
          t: "Seconde série : le **prestige** des mots. Dans toute société, certains mots sont socialement frappés d'ostracisme ou de déchéance (jurons, blasphèmes, termes désignant des objets répugnants ou jugés inconvenants), d'autres portent un « brevet de distinction » ; ceux-ci sont tour à tour flattés ou proscrits par la mode, réservés aux circonstances solennelles, ou propres au langage familier. Des mots rares, vieillis, sont recherchés par ceux qui ont horreur de la banalité, par certains écrivains, par les poètes. Les conceptions sociales d'une époque pèsent donc sur la langue.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Registre familier", t: "Celui de la conversation entre proches : *voiture*, *bagnole*. Un mot qui y reste cantonné est jugé déplacé dans un écrit solennel." },
            { titre: "Registre soutenu", t: "Celui des écrits cérémonieux et des occasions solennelles : *automobile*, *véhicule*, *s'acquitter de*." },
            { titre: "Registre vulgaire", t: "Les mots que la société juge grossiers ou inconvenants ; leur statut change avec l'époque (certains tombent, d'autres remontent)." },
            { titre: "Mode", t: "Un mot peut être à la mode, puis passer de mode : sa valeur sociale dépend du moment, non de ses sons ou de son sens." },
            { titre: "Archaïsme poétique", t: "Mots rares ou vieillis, recherchés pour leur éloignement de l'usage courant (par exemple *ombrage*, *onde* pour *eau* dans la poésie classique)." },
          ],
        },
        {
          b: "rem",
          titre: "Au-delà de Dauzat : le marché des mots",
          t: "Le sociologue Pierre Bourdieu (*Ce que parler veut dire*, 1982) a systématisé l'idée : les façons de parler sont inégalement valorisées, et la maîtrise de la langue légitime est un **capital linguistique** qui s'échange sur un marché. William Labov a de son côté décrit l'**hypercorrection** : des locuteurs d'un groupe qui veulent imiter un usage prestigieux le dépassent. Retiens la leçon commune : la valeur d'un mot ne se lit ni dans sa forme ni dans son sens, mais dans les rapports sociaux qui l'entourent.",
        },
        { b: "h", t: "La langue, témoin d'un état social" },
        {
          b: "def",
          titre: "paléontologie linguistique",
          t: "Dauzat remarque que toute langue, à toute période de son histoire, **exprime les conceptions d'un état social** et forme comme l'**inventaire des connaissances** (idées et objets) de ceux qui l'ont parlée. En inférant, d'après la présence ou l'absence de tel mot, le genre de vie, les occupations et les pensées d'une époque, on pratique ce qu'Adolphe Pictet (*Les Origines indo-européennes ou les Aryas primitifs*, 1859-1863) a appelé la **paléontologie linguistique**.",
        },
        {
          b: "ex",
          titre: "Le seigle des Landes",
          t: "Dauzat prend un cas simple : dans les patois landais, le mot *blat* signifie « seigle ». Il en infère que, dans cette région, le seigle fut longtemps la seule céréale cultivée. Le raisonnement : puisque le mot par lequel on désigne le grain ordinaire est celui du seigle, c'est que le seigle était le grain ordinaire.",
        },
        {
          b: "piege",
          titre: "Ne pas conclure trop vite",
          t: "L'inférence est plausible, mais elle demande des garde-fous. Le mot *blat* (du latin médiéval *bladum*, « produit du sol, grain ») a d'abord un sens générique ; son sens de « seigle » est le résultat d'une spécialisation locale, dont la date et la cause restent à établir. Ensuite, **l'absence d'un mot ne prouve pas l'absence de la chose** (on peut la nommer autrement, ou la connaître sans l'avoir en nom propre) et **sa présence ne prouve pas son ancienneté** (un mot peut être emprunté ou venir d'une autre chose). La paléontologie linguistique donne des hypothèses qu'il faut confronter à l'archéologie et aux textes, comme dans le débat sur la patrie des Indo-Européens, où la présence ou l'absence de mots communs (hêtre, mer, neige, roue) est l'objet de lectures divergentes.",
        },
        {
          b: "ex",
          titre: "Les Grecs et le bêlement du mouton",
          t: "La langue conserve aussi des témoignages sur les **sons** d'autrefois. Les Grecs écrivaient le bêlement du mouton *βῆ βῆ* (on cite un vers du comique Cratinus) : or la lettre êta y note la voix du mouton, donc un son proche de [ɛː] ou [e], non de [i]. L'argument est classique depuis la querelle de la prononciation du grec entre Érasme et Reuchlin au XVIe siècle (la prononciation dite « érasmienne » contre la prononciation moderne, qui lit [i]). Une onomatopée, mot fait pour imiter un bruit, devient ainsi un document sur la phonétique. (La source note la lettre « r » par une erreur de lecture automatique ; il s'agit bien de êta.) Voir « Analogie, formation des mots et emprunts (linguistique) » pour la formation des onomatopées, qui varient d'une langue à l'autre : le même bêlement est *bê* en français, *baa* en anglais.",
        },
        {
          b: "retenir",
          t: [
            "La langue est un **fait social** : sa condition est une identité approximative des associations entre locuteurs (Meillet), et elle est extérieure à chaque individu et contraignante pour lui (Durkheim).",
            "Ce n'est pas une chose qui flotte au-dessus des locuteurs : elle n'existe que par eux, et la contrainte est graduée.",
            "Deux mécanismes d'innovation : invention puis imitation, ou évolution simultanée sous une même cause.",
            "Les mots ont une **valeur sociale** (tabou, prestige, registres) ; les noms divins, dans le Coran, sont à invoquer et non à taire, mais à ne pas détourner (*ilḥād*).",
            "La langue est un **inventaire** d'un état social ; on peut en inférer des faits, avec des garde-fous.",
          ],
        },
      ],
    },
    /* ───────────────────────────── 2. Diversité ───────────────────────────── */
    {
      id: "diversite",
      titre: "Diversité des langues",
      blocs: [
        {
          b: "p",
          t: "Dauzat distingue deux aspects **externes** du langage : sa **diversité** (il y a beaucoup de langues) et sa **mobilité** incessante (chacune change). La diversité tombe sous le sens ; l'évolution est lente, et la science n'a su l'établir qu'au XIXe siècle, avec les méthodes historique et comparative. Avant, on n'avait ni la durée ni les documents pour la voir.",
        },
        { b: "h", t: "La comparaison avec les espèces vivantes" },
        {
          b: "p",
          t: "Les linguistes du XIXe siècle ont comparé les langues aux espèces animales et végétales : elles naissent, évoluent, se différencient et disparaissent. Dauzat rappelle cette analogie chez Whitney et chez Arsène Darmesteter (*La Vie des mots*, 1887), et l'**arbre généalogique des langues** d'August Schleicher (proposé dès 1853, repris dans son *Compendium* de 1861) la rend visible. Il note aussi que l'on a *abusé* de ces comparaisons biologiques.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Ce que l'analogie éclaire",
              t: "Une langue se divise en variétés, qui divergent peu à peu et finissent par ne plus se comprendre, comme des populations d'un même ancêtre. On peut reconstituer des parentés et dater des divisions. Des langues disparaissent sans laisser de descendance. L'idée darwinienne de **descendance avec modification** s'y applique.",
            },
            {
              titre: "Ce qu'elle cache",
              t: "Une langue n'est pas un organisme : elle n'a ni corps, ni naissance, ni mort au sens propre. La transmission n'est pas biologique, mais **culturelle** : elle passe par l'apprentissage. Les langues s'**empruntent** des mots et des tours, ce que les espèces ne font pas ; deux langues peuvent se mêler (les créoles). Et le déclin d'une langue vient d'un changement de pratique sociale (voir « Dialectes, familles de langues et étymologie (linguistique) », section « Mort des langues »).",
            },
          ],
        },
        {
          b: "histoire",
          titre: "De la parenté à l'évolution",
          t: "Dante, dans *De vulgari eloquentia* (vers 1303-1305), observait déjà que les langues changent avec le temps et les lieux. Mais la parenté entre le sanskrit, le grec, le latin et d'autres langues ne fut reconnue qu'à la fin du XVIIIe siècle : sir William Jones, juge à Calcutta, en fit l'hypothèse en 1786, puis Franz Bopp (1816), Rasmus Rask et Jacob Grimm l'établirent. Dauzat voit dans cette méthode la généralisation de l'esprit critique du XIXe siècle. L'histoire de ces découvertes est dans « Linguistique : naissance et courants (Dauzat) », section « Grammaire comparée (Bopp, Grimm, Diez) ».",
        },
        { b: "h", t: "Babel, le Coran et l'explication scientifique" },
        {
          b: "p",
          t: "Dauzat explique la diversité par un fait simple : le langage change, et ses changements **divergent** selon les milieux. Le mythe de la tour de Babel (Genèse 11) y voyait un acte surnaturel qui punit l'orgueil des hommes. Selon Dauzat, il repose sur une idée fausse : une divergence qui apparaîtrait d'un coup au sein d'un groupe qui travaille ensemble. La divergence réelle est lente, et elle vient de **groupes séparés**, qui cessent de communiquer.",
        },
        {
          b: "p",
          t: "Pour un lecteur croyant, il faut distinguer deux niveaux d'explication. La cause naturelle répond à la question *comment ?* : par quel mécanisme les langues se différencient. Le **sens** répond à la question *pourquoi ?* et *pour quoi ?* : que faut-il comprendre de cette diversité ? Le Coran la place parmi les signes (*āyāt*) de Dieu (30:22, cité et commenté dans « Le langage et le signe », section sur l'origine et les fonctions du langage). Un autre verset rattache la diversité à la **compréhension** du message :",
        },
        {
          b: "p",
          t: "« وَمَآ أَرْسَلْنَا مِن رَّسُولٍ إِلَّا بِلِسَانِ قَوْمِهِۦ لِيُبَيِّنَ لَهُمْ فَيُضِلُّ ٱللَّهُ مَن يَشَآءُ وَيَهْدِى مَن يَشَآءُ وَهُوَ ٱلْعَزِيزُ ٱلْحَكِيمُ » (Coran 14:4). Traduction : « Nous n'avons envoyé aucun messager autrement qu'avec la langue de son peuple, afin qu'il leur explique clairement. Puis Allah égare qui Il veut et guide qui Il veut ; et c'est Lui le Puissant, le Sage. »",
        },
        {
          b: "rem",
          titre: "Cause naturelle et signification ne se concurrencent pas",
          t: "Le verset ne propose aucun mécanisme linguistique : il dit que le message est donné dans une langue que le peuple comprend, pour qu'il soit *clair* (*bayān*). La linguistique, elle, n'en dit rien sur le sens de la diversité : elle décrit comment les langues divergent. Les deux discours ne répondent pas à la même question, et c'est une erreur de les opposer (comme de croire que le récit de Babel est un traité de linguistique, ou que la linguistique a réfuté le sens que lui donnent les religions). Que Babel présente la diversité comme un châtiment et le Coran comme un signe, c'est une divergence de **lecture** d'un même fait, non de description.",
        },
        { b: "h", t: "La singularité des faits linguistiques et l'argument de la parenté" },
        {
          b: "def",
          titre: "principe de la singularité (arbitraire)",
          t: "Dauzat énonce le **principe de la singularité** (ou arbitraire) des faits linguistiques : les idées n'ont avec leurs expressions que des relations de fait, non de nécessité. Rien dans l'idée de « cheval » ne commande la suite de sons *cheval*, *horse* ou *Pferd*. C'est le principe de l'arbitraire du signe (voir « Le langage et le signe »), mis ici au service d'une méthode.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le lien entre un son et un sens est arbitraire : rien dans l'idée n'impose le son. (prémisse 1)",
            "Si deux langues ont un grand nombre de concordances de vocabulaire et de grammaire, ces concordances ne peuvent venir de la nature des choses. (prémisse 2)",
            "Le hasard est exclu quand les concordances sont nombreuses et systématiques. (prémisse 3)",
            "Donc elles s'expliquent par une origine commune : les deux langues sont parentes. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "C'est un raisonnement **abductif** (une inférence à la meilleure explication) : on ne prouve pas la parenté, on montre que c'est l'hypothèse qui explique le mieux les faits. Sa force vient de la prémisse 1 : plus le signe est arbitraire, plus une ressemblance est surprenante, donc plus elle est significative.",
        },
        {
          b: "piege",
          titre: "Toute ressemblance n'est pas une parenté",
          t: [
            "Le hasard et l'emprunt produisent des ressemblances. Le grec moderne *mati* et le malais *mata* signifient « œil » sans aucune parenté ; l'anglais *much* et l'espagnol *mucho* se ressemblent et ont des origines différentes ; le mot *dog* existe en mbabaram, langue d'Australie, avec le sens de « chien », par pur hasard. Les **onomatopées** et les mots enfantins (*papa*, *maman*) se ressemblent dans le monde entier parce qu'ils imitent ou parce que le babil des enfants se ressemble.",
            "La comparaison exige donc des **correspondances régulières** (le même son d'une langue répondant toujours au même son de l'autre) portant sur un vocabulaire de base et sur des formes grammaticales, que l'emprunt touche peu. C'est ce que montrent, à partir de Grimm, les lois de correspondance (voir « Sons, lois phonétiques et écriture (linguistique) », section « Lautverschiebung : la loi de Grimm »). Enfin, la parenté de langues n'est pas la parenté de peuples : voir la carte « Race et langue » de « Linguistique : naissance et courants (Dauzat) ».",
          ],
        },
        {
          b: "retenir",
          t: [
            "La diversité et la mobilité sont les deux aspects externes du langage ; seule la méthode historique et comparative a permis d'en rendre compte, au XIXe siècle.",
            "L'analogie avec les espèces éclaire la divergence, mais une langue n'est pas un organisme : la transmission est culturelle, l'emprunt est constant.",
            "La cause naturelle de la diversité (évolution divergente de groupes séparés) et son sens (signe divin, Coran 30:22 ; langue du peuple pour que le message soit clair, 14:4) répondent à deux questions différentes.",
            "Le principe de la singularité fonde l'argument abductif de la parenté, qui exige des correspondances régulières et nombreuses.",
          ],
        },
      ],
    },
    /* ───────────────────────────── 3. Forces ───────────────────────────── */
    {
      id: "forces",
      titre: "Forces d'unification et de divergence",
      blocs: [
        {
          b: "def",
          titre: "forces d'unification et de scission",
          t: "Dauzat décrit dans toute langue deux forces opposées, qu'il compare aux forces **centripète** et **centrifuge**. La **force d'unification** est la conformité des membres du groupe entre eux : celui qui dévie s'expose au ridicule, et il tend à se corriger. La **force de scission** est la divergence des évolutions selon les régions et les milieux : elle engendre les dialectes (voir « Dialectes, familles de langues et étymologie (linguistique) ») et les langues spéciales (voir « Analogie, formation des mots et emprunts (linguistique) », section « Langues spéciales et argots »). Selon celle qui l'emporte, la langue reste une ou se divise.",
        },
        {
          b: "rem",
          titre: "Ce que la sociolinguistique en a fait",
          t: "On retrouve ce modèle dans la sociolinguistique : la **convergence** des locuteurs (ils ajustent leur façon de parler à celle de leur interlocuteur, ce que Howard Giles appelle l'*accommodation*) et la **divergence** (on se marque comme membre d'un groupe par son parler). Le prestige d'une variété, sa diffusion par l'école et les médias, l'effet du ridicule sont ce que Dauzat appelait pression d'unité.",
        },
        { b: "h", t: "Le pouvoir central, la littérature, la métropole" },
        {
          b: "p",
          t: "Dans un petit groupe, l'unité l'emporte : tout le monde se connaît, tout écart se voit. Pour un vaste espace, il faut l'action **énergique d'un pouvoir central** : écoles, examens, concours. Il faut aussi une **littérature commune** et une **métropole** qui sert de modèle. Si le lien social se relâche, les groupes se disloquent et les évolutions deviennent indépendantes.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'unité d'une langue sur un grand territoire exige une cohésion sociale. (prémisse 1)",
            "Quand la cohésion disparaît, chaque groupe évolue de son côté. (prémisse 2)",
            "L'Empire romain, en se disloquant, a rompu les liens entre ses provinces. (prémisse 3)",
            "Donc les parlers latins des provinces ont divergé jusqu'à devenir les langues romanes. (conclusion de Dauzat)",
          ],
        },
        {
          b: "piege",
          titre: "Un schéma trop simple",
          t: "L'argument est juste dans son principe mais trop simple pour être exact. Le latin parlé variait déjà d'une province à l'autre **avant** la chute de l'Empire (voir « Dialectes, familles de langues et étymologie (linguistique) » pour le rôle des substrats), et le latin écrit est resté commun pendant des siècles : le concile de Tours (813) demande que les homélies soient dites en langue romane rustique, preuve que le peuple ne comprenait déjà plus le latin lu. La dislocation politique a surtout permis la **reconnaissance écrite** de langues déjà distinctes (les *Serments de Strasbourg*, 842).",
        },
        {
          b: "ex",
          titre: "Unifier une langue en France",
          t: "L'ordonnance de Villers-Cotterêts (1539) impose le français, et non plus le latin, dans les actes de justice et d'administration ; l'Académie française est créée en 1635 ; l'abbé Grégoire présente en 1794 son rapport sur la nécessité d'« anéantir les patois » ; les lois scolaires de Jules Ferry (1881-1882) rendent l'école gratuite et obligatoire, ce qui diffuse le français partout. Ces moyens sont ceux que Dauzat énumère. Voir « Grammaire, logique et norme (linguistique) » pour l'ancienne norme.",
        },
        {
          b: "ex",
          titre: "Arabe écrit et dialectes parlés",
          t: "L'arabe offre un cas inverse du latin. La langue du Coran, fixée par les grammairiens à partir des VIIIe-IXe siècles (Sībawayh, *al-Kitāb*), est restée la langue écrite et savante commune, de l'Andalousie à l'Asie centrale, parce que le Coran, l'école et la culture savante l'ont maintenue. Les dialectes parlés, eux, ont divergé, au point que la compréhension mutuelle est parfois difficile. Charles Ferguson a appelé **diglossie** (1959) cette répartition entre une variété haute (écrite, formelle) et une variété basse (parlée). La force d'unification a ici agi sur l'écrit, la force de scission sur l'oral.",
        },
        { b: "h", t: "Les accents : hérédité ou apprentissage ?" },
        {
          b: "p",
          t: "Entre peuples voisins, il existe des divergences phonétiques que l'on dit irréductibles (français et allemand, français et anglais) : chaque langue a un **système de sons** qui lui est propre. Dauzat explique le fait par « des dispositions héréditaires des organes ».",
        },
        {
          b: "piege",
          titre: "Une explication héréditaire à écarter",
          t: "Cette explication est fausse, et nous ne la retenons pas. Un enfant né de parents français et adopté tout petit en Allemagne parle allemand sans accent, et inversement ; les organes de la parole sont les mêmes chez tous les humains, et c'est l'**apprentissage** dans l'enfance qui fixe le système de sons. La capacité d'acquérir un accent natif décroît avec l'âge de début de l'apprentissage, mais c'est une affaire d'âge, non d'ascendance. Le système de sons de la langue maternelle fonctionne comme un crible : on entend les sons d'une langue étrangère à travers lui (voir « Sons, lois phonétiques et écriture (linguistique) », section « Observer et noter les sons »), ce qui explique pourquoi un Français entend mal la différence entre deux sons anglais d'une seule lettre *th*. La différence est acquise, non innée. Voir aussi la carte « Race et langue » de « Linguistique : naissance et courants (Dauzat) ».",
        },
        { b: "h", t: "Une même langue, plusieurs prononciations : le latin de Cicéron" },
        {
          b: "p",
          t: "Dauzat donne un exemple de ce que la dispersion fait même à une langue d'élite, le latin enseigné dans toute l'Europe. Le nom de Cicéron s'y prononçait, selon les pays, *Siséro* par les Français, *Tchitchéro* par les Italiens, *Tsitséro* par les Allemands. Chaque peuple lisait le latin avec les sons de sa langue. Les Anglais le faisaient plus encore, au point que l'*Énéide* récitée par un étudiant de Cambridge devenait incompréhensible à un Français.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Prononciation restituée", t: "Les philologues reconstituent la prononciation classique grâce aux transcriptions, aux textes de grammairiens et aux comparaisons : Cicéron était *Kikéro* [kikero]. Érasme en avait proposé les bases dans son dialogue sur la prononciation du latin et du grec (1528)." },
            { titre: "Prononciation française traditionnelle", t: "[sisero] : le *c* devant *e* est lu comme en français, c'est-à-dire [s]." },
            { titre: "Prononciation italienne (dite ecclésiastique)", t: "[tʃitʃero] : le *c* devant *e* est lu comme en italien, [tʃ]." },
            { titre: "Prononciation allemande", t: "[tsitsero] : le *c* devant *e* est lu comme [ts]." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Deux forces opposent l'unité (conformité, ridicule, pouvoir central, école, littérature, métropole) à la scission (milieux et régions séparés).",
            "L'exemple romain doit être nuancé : le latin variait déjà, et la dislocation de l'Empire a surtout rendu visible une divergence ancienne.",
            "Les accents s'apprennent dans l'enfance : l'explication par l'hérédité des organes est fausse.",
            "Même une langue savante partagée se disperse à l'oral : le latin de Cicéron.",
          ],
        },
      ],
    },
    /* ───────────────────────────── 4. Évolution et volonté ───────────────────────────── */
    {
      id: "evolution-volonte",
      titre: "Évolution et volonté",
      blocs: [
        {
          b: "p",
          t: "Dauzat ouvre son troisième chapitre sur un principe de méthode : un état de langue se comprend **historiquement**, non logiquement. Les évolutions sont lentes, continues et régulières, et presque personne ne les décide.",
        },
        { b: "h", t: "L'état de langue : une trace de l'histoire, non un système logique" },
        {
          b: "ex",
          titre: "est, sont : pourquoi le verbe être est irrégulier",
          t: "Le verbe *être* mêle des formes de racines différentes. Le latin *est* et *sunt* (français *il est*, *ils sont*) viennent d'une même racine indo-européenne, mais d'une **alternance** de voyelles : *est* reflète une forme avec voyelle pleine (*h₁és-ti*), *sunt* une forme sans voyelle (*h₁s-ónti*). La langue a éliminé presque partout ces alternances par analogie ; elles subsistent ici. D'autres formes viennent de racines distinctes : *fus* (de *fui*, racine de *être* au sens de « devenir »), *été* et *étais* (de *stare*, « se tenir »). On appelle **supplétisme** ce mélange de racines dans un paradigme.",
        },
        {
          b: "rem",
          titre: "L'irrégularité n'est pas une faute de logique",
          t: "Les verbes irréguliers sont des **vestiges** d'états anciens (Meillet). Ils sont souvent les plus fréquents, et c'est la fréquence qui les protège : on les mémorise tels quels et on ne les refait pas par analogie. L'irrégularité est donc une trace historique, non un défaut de raison. Voir « Grammaire, logique et norme (linguistique) » pour la critique de la logique appliquée à la langue.",
        },
        { b: "h", t: "L'enfant refait la langue à chaque génération" },
        {
          b: "def",
          titre: "transmission par reconstruction (Meillet)",
          t: "Selon Meillet, la plupart des changements s'opèrent à la **transmission** d'une génération à l'autre. L'enfant ne reçoit ni un système rationnel ni la langue en entier : il entend des phrases, et **recrée** à partir d'elles le système d'associations (psychiques, auditives, motrices) qui lui permet de parler. Il ne reçoit pas de paradigmes tout faits ; il refait chaque forme sur le modèle de celles qu'il entend.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'enfant n'entend qu'un nombre limité de phrases. (prémisse 1)",
            "Il doit pourtant produire une infinité de phrases nouvelles. (prémisse 2)",
            "Il généralise donc à partir de ce qu'il a entendu : il recrée les formes. (de 1 et 2)",
            "Cette recréation n'est jamais exactement la copie du modèle. (prémisse 3)",
            "Donc la langue change, imperceptiblement, à chaque génération. (conclusion)",
          ],
        },
        {
          b: "rem",
          titre: "Un lien avec l'innéisme",
          t: "Chomsky (voir « Langage, pensée, cognition et traduction ») part du même fait, l'écart entre ce que l'enfant entend et ce qu'il sait produire, mais en tire une conclusion différente : cet écart exige selon lui un équipement cognitif inné. Meillet n'en dit rien ; il en tire seulement la raison du changement. Les deux lectures sont compatibles. Une observation moderne les éclaire : la langue des signes du Nicaragua est née vers 1980 chez des enfants sourds réunis à l'école ; les plus jeunes y ont régularisé et enrichi ce que les aînés avaient produit.",
        },
        {
          b: "ex",
          titre: "Quand l'analogie refait une forme",
          t: "Les enfants francophones disent parfois *vous faisez* au lieu de *vous faites* : ils ont refait la forme sur le modèle de *vous chantez* ou *vous mangez*. Le raisonnement est celui d'une **quatrième proportionnelle** : *il chante / vous chantez = il fait / vous x*, d'où x = *faisez*. L'analogie s'est fixée en d'autres cas : *mairerie*, que Dauzat cite d'après Deschanel, est ainsi refait sur le modèle de *gendarmerie*. La théorie complète de l'analogie est dans « Analogie, formation des mots et emprunts (linguistique) ».",
        },
        { b: "h", t: "Des changements involontaires, et qui ne s'arrêtent pas à l'enfance" },
        {
          b: "p",
          t: "Les changements ne sont pas voulus : ils se produisent **malgré** l'effort de l'enfant pour reproduire exactement le langage des adultes. Il n'y a pas de décision, ni du locuteur ni de la communauté.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le métier", t: "Un artisan, un marin, un employé de bureau adoptent le vocabulaire et les façons de parler de leur milieu de travail." },
            { titre: "La famille", t: "Le conjoint, les enfants, les beaux-parents apportent des mots et des prononciations qu'on adopte peu à peu." },
            { titre: "La mobilité", t: "Les déplacements, un séjour en ville, une migration font entendre d'autres parlers." },
            { titre: "L'école et l'armée", t: "Dauzat cite le **service militaire** : à la caserne, les conscrits de régions différentes se mélangent. Il y voit un facteur de francisation, de disparition des patois et de diffusion de l'argot." },
          ],
        },
        {
          b: "p",
          t: "Le langage de l'adulte n'est donc pas figé : sons et sens se précisent encore à l'adolescence, et l'on change encore de vocabulaire et, un peu, de prononciation à l'âge adulte. Il faut toutefois nuancer : les sociolinguistes constatent que les changements de **prononciation** se font surtout dans l'enfance et l'adolescence, alors que le **vocabulaire** se renouvelle à tout âge.",
        },
        { b: "h", t: "La vitesse de l'évolution" },
        {
          b: "p",
          t: "La rapidité de l'évolution varie, pour une même langue, suivant les phénomènes, et d'une langue à l'autre. Dauzat l'illustre par des cas contrastés.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Stabilité : lime", t: "Le français *lime* est presque identique au latin *lima* : peu de changement en vingt siècles." },
            { titre: "Évolution moyenne : cent", t: "Latin *centum*, où le *c* devant *e* passe par une série d'étapes (de [k] à [s], en passant par des sons palatalisés), que l'écriture ne révèle pas. Dauzat note la chaîne k → ky → ty → ts → s ; c'est un schéma, non l'histoire exacte de chaque étape." },
            { titre: "Évolution maximale : eau", t: "Latin *aqua*, devenu en ancien français *ewe*, *eve*, puis *eaue*, enfin *eau* [o]. Le mot actuel ne ressemble plus du tout à l'ancêtre ; seules les lettres de l'orthographe en gardent un souvenir." },
            { titre: "Sens stable : père", t: "Il garde le sens du latin *pater* (au sens propre). Le sens peut donc être très stable." },
            { titre: "Sens dérivé : livrer, chenille", t: "Le français *livrer* vient du latin *liberare*, « libérer » (le sens a glissé vers « remettre à quelqu'un »). Dauzat écrit *librare*, « équilibrer », ce qui est une erreur : on ne retient pas cette étymologie. *Chenille* vient de *canicula*, « petite chienne », à cause de l'aspect velu de l'animal. Les changements de sens sont étudiés dans « Le mot, l'idée et le changement de sens (linguistique) »." },
          ],
        },
        {
          b: "piege",
          titre: "Une correction de la source : le j initial",
          t: "Dauzat écrit que la prononciation du *j* initial n'a pas changé depuis l'époque romaine. C'est inexact en français : le latin *iustum* se disait avec la consonne [j], et le français *juste* avec [ʒ], après des étapes intermédiaires ([dʒ]). La source ne peut donc pas servir d'exemple de stabilité de sons.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Germanique", t: "Selon Dauzat, l'allemand et l'anglais évoluent plus vite que le suédois, resté archaïque. C'est discutable : la langue la plus conservatrice du groupe germanique est l'**islandais**, non le suédois." },
            { titre: "Roman", t: "L'italien est resté proche du système de sons du latin, le français s'en est éloigné au maximum : le contraste est réel, et il tient à l'histoire propre de chaque langue." },
            { titre: "Cas nominaux", t: "Le lituanien conserve sept cas sur les huit de l'indo-européen reconstruit (nominatif, vocatif, accusatif, génitif, datif, ablatif, locatif, instrumental). Le français et l'anglais n'ont plus de déclinaison des noms : il reste des traces (le génitif anglais en *'s*, les pronoms)." },
          ],
        },
        {
          b: "rem",
          titre: "Pas d'horloge des langues",
          t: "Il ne faut pas en conclure qu'une langue évolue à vitesse constante. La **glottochronologie**, proposée par Morris Swadesh dans les années 1950, supposait qu'une proportion fixe du vocabulaire de base est remplacée par millénaire ; l'hypothèse n'a pas résisté à la critique, car les rythmes varient avec les contacts, les migrations et le prestige. Pour la chronologie des langues, voir « Dialectes, familles de langues et étymologie (linguistique) », section « Chronologie ».",
        },
        { b: "h", t: "Classer les évolutions" },
        {
          b: "p",
          t: "Meillet classe les évolutions en deux ensembles ; un autre classement les range selon l'objet.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Évolutions spontanées", t: "Les changements phonétiques et sémantiques : ils viennent de l'intérieur de la langue, sans modèle extérieur." },
            { titre: "Formations externes", t: "Les emprunts aux langues étrangères et les créations savantes : ils viennent de l'extérieur de l'usage spontané." },
            { titre: "Classement par objet", t: "Les **sons** (phonétique), le **sens des mots** (sémantique), les **phrases** (syntaxe)." },
          ],
        },
        {
          b: "def",
          titre: "échelle de l'inconscient au conscient",
          t: "Dauzat ordonne les évolutions du **collectif** au **singulier**, du plus **inconscient** au plus **conscient**. En tête, les transformations des sons : purement collectives, l'initiative individuelle y est nulle. Viennent ensuite les flexions, puis le lexique spontané, puis les emprunts ; en bout de série, les **mots savants**, créés par des individus, en pleine conscience, qui ne dépendent d'aucun déterminisme. Quant à la propagation, elle se fait de façon simultanée ou par imitation.",
        },
        {
          b: "liste",
          num: true,
          items: ["Les sons (inconscient, collectif).", "Les flexions.", "Le lexique spontané.", "Les emprunts.", "Les mots savants (conscient, individuel)."],
        },
        {
          b: "thm",
          nom: "Régularité et nécessité décroissent le long de l'échelle",
          t: "La continuité des évolutions n'est jamais parfaite ; elle est presque complète pour les changements phonétiques, et elle diminue le long de l'échelle. Les **lois phonétiques** sont donc très précises (avec quelques résidus morphologiques), tandis que les mots savants échappent à toute loi.",
        },
        {
          b: "rem",
          titre: "La loi phonétique, en une phrase",
          t: "Le principe des néo-grammairiens : dans une même langue, un son placé dans les mêmes conditions change de la même façon partout. La dissimilation et la métathèse sont des évolutions spéciales qui échappent à cette règle générale (voir « Sons, lois phonétiques et écriture (linguistique) »).",
        },
        { b: "h", t: "Le rôle de la volonté" },
        {
          b: "p",
          t: "La volonté agit **rarement** sur la langue : la forme est indifférente à la plupart des locuteurs. Elle intervient plus souvent quand l'attention est attirée sur les signes, et plus encore avec la civilisation (l'école, l'écriture, la lecture). Le motif principal est de **mieux parler** : on imite une classe ou une région jugée prestigieuse.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La prononciation s'acquiert dans l'enfance et ne se change plus guère. (prémisse 1)",
            "Personne n'a intérêt à changer sa langue, sauf pour s'assimiler à un groupe. (prémisse 2)",
            "Un changement individuel nuit à la compréhension : on risque de ne plus être compris. (prémisse 3)",
            "Donc le rôle de la volonté dans l'évolution de la langue est faible. (conclusion)",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "L'ô fermé du Méridional", t: "Un Méridional qui possède déjà l'ô fermé peut apprendre à dire *jône* (avec ô fermé) au lieu de *jone* ; mais il ne peut pas acquérir une articulation que son système ne contient pas." },
            { titre: "Le l mouillé des Parisiens", t: "Au XIXe siècle, les grammairiens ont voulu faire rétablir le *l mouillé* ([ʎ]) devenu [j] (*travailler*, prononcé « travayé »). Ils n'ont pas réussi." },
          ],
        },
        {
          b: "rem",
          titre: "Quand la volonté réussit",
          t: "Le tableau de Dauzat vaut pour les sons ; la volonté réussit plus facilement sur le **vocabulaire** et sur des cadres formels. On cite *ordinateur*, proposé en 1955 par le latiniste Jacques Perret à IBM France pour remplacer l'anglais *computer*. On cite aussi l'hébreu moderne, relancé comme langue parlée à partir de la fin du XIXe siècle (Eliezer Ben-Yehuda) ; la réforme turque de 1928, qui remplace l'alphabet arabe par l'alphabet latin ; le nynorsk norvégien, construit sur les parlers ruraux par Ivar Aasen au milieu du XIXe siècle ; et les académies de la langue arabe (Damas, 1919 ; Le Caire, 1932), qui créent des termes nouveaux. Ces entreprises réussissent par la **durée**, l'école et l'appui d'un pouvoir, et elles agissent surtout sur le lexique, l'écriture et la langue officielle.",
        },
        {
          b: "p",
          t: "Dauzat remarque que les initiatives individuelles sont plus nombreuses dans le **lexique**, mais que les métaphores et les néologismes doivent se modeler sur des analogues et suivre les tendances de la langue, sous peine d'incompréhension.",
        },
        {
          b: "def",
          titre: "condition de succès d'un néologisme",
          t: "Un néologisme réussit s'il est **intelligible dès qu'on l'entend** et s'il suit un modèle déjà présent dans la langue (un suffixe, un procédé de composition, une métaphore reconnaissable). Un mot qui ne ressemble à rien n'a pas de prise, et il reste confidentiel. Les difficultés du vocabulaire spécialisé et de la création de termes sont examinées dans « Définir, nommer, employer les mots », section « Vocabulaires spécialisés et néologisme ».",
        },
        { b: "h", t: "Le déterminisme linguistique et la volonté" },
        {
          b: "p",
          t: "Si la volonté peut intervenir, la loi est-elle réfutée ? Dauzat répond avec Joseph Vendryès (*Mélanges Meillet*) par une analogie : détacher à la main la boule de liège attirée par un conducteur électrique ne réfute pas l'attraction ; les mutilations volontaires n'infirment pas l'évolution physiologique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une loi est une **tendance** qui s'exerce en l'absence de perturbation extérieure. (prémisse 1)",
            "Les lois phonétiques sont des régularités de ce genre. (prémisse 2)",
            "Une intervention volontaire exceptionnelle est une perturbation extérieure. (prémisse 3)",
            "Donc elle ne réfute pas la loi. (conclusion)",
          ],
        },
        {
          b: "piege",
          titre: "L'objection du « toutes choses égales d'ailleurs »",
          t: "L'argument est exposé à une objection forte : une loi qui précise qu'elle vaut « en l'absence de perturbation » est protégée contre toute réfutation, puisque tout contre-exemple peut être attribué à une perturbation. Pour qu'elle reste scientifique, il faut pouvoir dire d'avance **quelles** perturbations sont admises et les observer indépendamment. C'est le problème des clauses *ceteris paribus* dans la philosophie des sciences (voir le domaine « Philosophie des sciences »). Dauzat ne répond pas à cette objection ; l'analogie physique n'en est pas une réponse.",
        },
        {
          b: "retenir",
          t: [
            "Un état de langue s'explique historiquement : l'irrégularité est une trace, non une faute de logique.",
            "L'enfant refait la langue à chaque génération (Meillet) ; les changements sont involontaires, et l'adulte change encore un peu.",
            "La vitesse varie (lime, cent, eau) ; il n'y a pas de rythme constant. Les chiffres de Dauzat sont à corriger (j initial, *livrer*, suédois).",
            "Les évolutions vont du collectif inconscient (sons) à l'individuel conscient (mots savants) ; la régularité baisse le long de l'échelle.",
            "La volonté agit peu sur les sons, plus sur le lexique ; un néologisme doit imiter un modèle de la langue pour être compris. L'argument du déterminisme se heurte à l'objection *ceteris paribus*.",
          ],
        },
      ],
    },
    /* ───────────────────────────── 5. Nationalité ───────────────────────────── */
    {
      id: "nation",
      titre: "Langue et nationalité",
      blocs: [
        { b: "h", t: "La langue, miroir d'une mentalité ?" },
        {
          b: "p",
          t: "Dauzat rapporte une thèse répandue en son temps : chaque peuple a une **mentalité collective** (des associations coutumières, une vision des choses) qui se traduit dans la grammaire, la syntaxe, la valeur des mots et les métaphores. La langue serait le **miroir de la pensée d'un peuple**. Le linguiste espagnol Julio Cejador la poussait jusqu'à dire que la mentalité d'une « race » se trouve frappée dans sa langue comme sur une médaille.",
        },
        {
          b: "piege",
          titre: "Le mot « race » est écarté",
          t: "Dauzat écrit « race » ; il faut lire « **communauté linguistique** ». Les ensembles de personnes qui parlent une langue ne sont pas des ensembles biologiques : un groupe peut changer de langue sans changer d'ascendance, et des peuples d'ascendances très diverses parlent la même langue. La thèse, ainsi corrigée, n'a plus rien de biologique ; elle reste une thèse sur la **culture**.",
        },
        {
          b: "histoire",
          titre: "Humboldt et la vision du monde",
          t: "La thèse remonte à Wilhelm von Humboldt (1767-1835), pour qui chaque langue est une **vision du monde** (*Weltansicht*) : on se trouve toujours enfermé dans une langue, comme dans un cercle (voir « Linguistique : naissance et courants (Dauzat) » pour sa place dans l'histoire de la linguistique). Elle a connu des versions plus fortes au XXe siècle : l'hypothèse de Sapir et Whorf (voir « Langage, pensée, cognition et traduction », section « Relativité linguistique »).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les mots représentent subjectivement les objets : ils expriment une manière de les voir. (prémisse 1)",
            "Cette représentation varie d'un peuple à l'autre. (prémisse 2)",
            "Donc la langue d'un peuple reflète sa mentalité. (conclusion)",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "L'universalisme (Chomsky)", t: "Les langues partagent des propriétés profondes, qui tiennent à l'esprit humain : la diversité de surface n'implique pas une diversité de pensée." },
            { titre: "Les couleurs (Berlin et Kay)", t: "Dans leur étude de 1969, Brent Berlin et Paul Kay ont montré que les langues organisent les noms de couleurs selon un ordre universel (noir et blanc d'abord, puis rouge, etc.). Cela tempère l'idée d'une division arbitraire du monde par chaque langue." },
            { titre: "La direction de la causalité", t: "Rien ne prouve que la langue **cause** la mentalité plutôt que l'inverse, ou que les deux dépendent d'une troisième cause (le milieu, l'histoire commune). Le mot qu'un peuple n'a pas ne prouve pas qu'il n'a pas l'idée." },
            { titre: "La diversité interne", t: "Les locuteurs d'une même langue ne partagent pas une mentalité unique : des classes, des religions, des opinions s'y opposent. Une langue est parlée par des personnes qui pensent très différemment." },
          ],
        },
        { b: "h", t: "Peu de mots se correspondent exactement" },
        {
          b: "p",
          t: "Dauzat tire de l'expérience de la traduction un indice plus modeste en faveur de la thèse : il y a peu de mots qui se correspondent **exactement** d'une langue à l'autre, et les nuances tiennent aux constructions grammaticales propres à chaque langue, qu'on ne peut pas rendre. L'intraduisibilité est étudiée en détail dans « Le mot, l'idée et le changement de sens (linguistique) » ; on n'en garde ici que ce qui touche la thèse de la mentalité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Timbre", t: "Le français *timbre* couvre un timbre-poste, le timbre d'une sonnette et la qualité d'une voix. L'allemand dit *Briefmarke*, *Klingel*, *Klangfarbe* ; l'italien *francobollo*, *campanello*, *timbro*. Les mots se recoupent partiellement, sans se superposer." },
            { titre: "Raison, reason, ragione, Vernunft", t: "Ces quatre mots ont des origines communes pour les trois premiers (latin *ratio*) ; ils ne signifient pas la même chose. *Reason* signifie aussi « cause » ; *ragione* (comme *raison* dans *avoir raison*) signifie aussi « le fait d'être dans son droit » ; l'allemand *Vernunft* s'oppose à *Verstand* (« entendement ») chez Kant, distinction que le français rend mal." },
            { titre: "Mots de la pensée en arabe et en grec", t: "Les philosophes arabes ont traduit le grec *logos* par *manṭiq*, de *nuṭq* (« parole »), et le grec *nous* par *ʿaql* ; le mot *kalām* signifie « parole » avant de désigner la théologie spéculative. Chaque choix de traduction fixe une partie du sens." },
          ],
        },
        { b: "h", t: "Comment une langue devient nationale" },
        {
          b: "def",
          titre: "langue nationale",
          t: "Une **langue nationale** est la langue commune d'un État ou d'un peuple, que l'on enseigne et que l'on écrit. Dauzat dit que la langue est le produit d'une société et l'expression d'une civilisation. Il distingue plusieurs voies, qui correspondent à trois modèles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Centralisation politique : France, Angleterre, Espagne", t: "Une langue commune se développe autour de la **capitale** : Paris, Londres, Tolède puis Madrid (la cour s'y fixe en 1561). Le parler de la cour et de la capitale devient le modèle, et se diffuse par l'administration et l'école." },
            { titre: "Prestige littéraire : l'Italie", t: "L'italien fut une langue **littéraire** avant d'être nationale : le toscan, langue de la littérature florentine (Dante, Pétrarque, Boccace), sert de modèle aux écrivains de toute la péninsule (querelle de la langue, Bembo, 1525). Lors de l'unité politique (1861), une petite minorité seulement parlait couramment cette langue." },
            { titre: "Colonisation et bourgeoisie urbaine : l'Allemagne", t: "Selon Dauzat, qui s'appuie sur Gutjahr, l'allemand commun s'est formé dans les villes de colonisation de l'Allemagne de l'Est, où se mêlaient des colons de dialectes différents. L'histoire de l'allemand standard (chancelleries, Bible de Luther, imprimerie) reste discutée ; on retient le principe : une langue commune naît d'un brassage, non d'un dialecte pur." },
          ],
        },
        { b: "h", t: "Une langue, une nation ?" },
        {
          b: "p",
          t: "Dauzat voit dans la langue le **symbole le plus tangible de la nationalité** et le lien social le plus puissant. Peu de nations ont un seul peuple, une seule langue ; les minorités défendent leur langue comme un **patrimoine moral** (c'est la formule du juriste suisse Johann Caspar Bluntschli). Il cite la question des langues en Autriche-Hongrie, où chaque nationalité se mesurait à la place de sa langue dans l'administration et l'école. La **Suisse**, en revanche, prouve que l'unité de langage n'est pas la condition de l'unité morale d'une nation.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une nation est d'autant plus soudée qu'elle partage une langue. (thèse : langue = nation)",
            "Or la Suisse a quatre langues nationales (allemand, français, italien, romanche) et forme une nation. (contre-exemple 1)",
            "Et l'on parle anglais, espagnol ou arabe dans des nations très différentes. (contre-exemple 2)",
            "Donc la langue n'est ni nécessaire ni suffisante pour faire une nation. (conclusion)",
          ],
        },
        {
          b: "histoire",
          titre: "Herder, Fichte, Renan",
          t: "Pour Johann Gottfried Herder (1744-1803), puis pour Fichte (*Discours à la nation allemande*, 1807-1808), la langue est le critère de la nation. Ernest Renan, dans sa conférence *Qu'est-ce qu'une nation ?* (1882), répond que la langue invite à se réunir mais n'y force pas : ce qui fait la nation, c'est le passé partagé et la volonté de vivre ensemble. La Belgique, le Canada, l'Irlande (où la langue nationale n'est plus la langue de la majorité) sont des cas où langue et nation ne coïncident pas.",
        },
        {
          b: "rem",
          titre: "L'arabe, langue d'une religion, non d'un peuple",
          t: [
            "La tradition islamique offre un exemple frappant, qui vaut comme contrepoint. L'arabe est pour les musulmans la langue de la révélation et du culte : l'avis dominant des juristes exige la récitation du Coran en arabe dans la prière, et la traduction du sens (*tarjamat al-maʿānī*) est une interprétation, non le Coran lui-même. Mais cette langue sacrée n'enferme pas la communauté dans un peuple : la grande majorité des musulmans ne parle pas l'arabe comme langue maternelle (Indonésie, Pakistan, Bangladesh, Turquie, Iran, Nigeria).",
            "Le Coran affirme lui-même que la diversité des peuples n'est pas hiérarchie : « يَٰٓأَيُّهَا ٱلنَّاسُ إِنَّا خَلَقْنَٰكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَٰكُمْ شُعُوبًا وَقَبَآئِلَ لِتَعَارَفُوٓا۟ إِنَّ أَكْرَمَكُمْ عِندَ ٱللَّهِ أَتْقَىٰكُمْ إِنَّ ٱللَّهَ عَلِيمٌ خَبِيرٌ » (Coran 49:13). Traduction : « Ô hommes ! Nous vous avons créés d'un mâle et d'une femelle, et Nous avons fait de vous des peuples et des tribus, afin que vous vous connaissiez. Le plus noble d'entre vous auprès d'Allah est le plus pieux. Allah est Omniscient et Informé. »",
            "Le verset ne parle pas de langues : c'est une lecture par rapprochement avec 14:4 et 30:22 qui relie diversité des peuples, des langues et des couleurs à la connaissance mutuelle (*taʿāruf*). L'identité de la communauté musulmane (*umma*) ne se confond donc pas avec une langue. Ce qui est relié à l'arabe est la **langue de la foi**, non le critère d'appartenance à une nation.",
          ],
        },
        {
          b: "retenir",
          t: [
            "La thèse de la langue comme miroir de la mentalité (Humboldt, Cejador) se corrige : il faut dire « communauté linguistique », non « race », et elle se heurte à l'universalisme, à la question de la direction de la causalité et à la diversité interne.",
            "Les mots ne se correspondent pas exactement d'une langue à l'autre ; l'intraduisibilité est partielle.",
            "Trois modèles de langue nationale : centralisation politique (France), prestige littéraire (Italie), brassage urbain et colonisation (Allemagne).",
            "La langue est un symbole de nationalité, non une condition : la Suisse le montre.",
          ],
        },
      ],
    },
    /* ───────────────────────────── 6. Langues internationales ───────────────────────────── */
    {
      id: "internationales",
      titre: "Langues internationales",
      blocs: [
        {
          b: "p",
          t: "Dauzat termine son chapitre sur la diversité par une question pratique : comment remédier à la diversité des langues, qui crée de nombreux obstacles aux rapports internationaux (commerce, science, tourisme) ? Il évoque l'ancien rêve d'une langue commune à tous les hommes, et il la juge, en 1912, « une pure chimère » dans sa forme ancienne. Les projets plus récents se placent sur un terrain plus réaliste. Pour la place de ce rêve dans la recherche d'une langue de la science (Leibniz, Frege, Carnap), voir « Le langage et le signe ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Projets a priori", t: "Langues construites sans partir des langues existantes : les « langages philosophiques » du XVIIe siècle (John Wilkins, *Essay towards a Real Character*, 1668 ; George Dalgarno), le solrésol de François Sudre (1827). Dauzat les juge non viables." },
            { titre: "Projets a posteriori", t: "Langues construites à partir de matériaux des langues existantes, surtout européennes : le volapük de Schleyer, l'espéranto de Zamenhof, l'*Universal* de Molenaar, l'ido de Beaufront et Couturat (1907), le *latino sine flexione* de Peano (1903)." },
          ],
        },
        {
          b: "p",
          t: "Dauzat cite la thèse de Louis Couturat, qui défend les projets a posteriori : la langue universelle n'a pas besoin d'être inventée, elle existe déjà **en puissance** dans les langues européennes, qui ont une origine commune et reflètent la même science et la même civilisation ; il suffit de dégager leurs éléments communs. Couturat a lui-même écrit avec Léopold Leau une *Histoire de la langue universelle* (1903).",
        },
        { b: "h", t: "Les langues artificielles évoluent aussi" },
        {
          b: "p",
          t: "Dauzat remarque que ces langues **divergent déjà**. La différence de prononciation est irréductible (le *Cicéron* des Français n'est pas celui des Italiens : voir plus haut la section « Forces d'unification et de divergence ») : une langue internationale parlée par des peuples différents se prononcera de façons différentes, et la comprendre en sera moins facile. De plus, sur le vocabulaire et la grammaire, des germes de différenciation ont déjà produit un certain malaise.",
        },
        {
          b: "histoire",
          titre: "L'ido, ou le schisme prévu",
          t: "En 1905, au congrès de Boulogne-sur-Mer, les espérantistes proclament le *Fundamento* de l'espéranto intangible, pour que la langue ne change pas. En 1907, une partie du mouvement, autour de Couturat et de Louis de Beaufront, présente une version réformée, l'**ido**, et se sépare. Le fait donne raison à Dauzat sur un point : une langue artificielle ne se fige pas, et la réforme ou la scission menace dès que la communauté grandit. On y ajoute que des familles ont élevé des enfants en espéranto : des « locuteurs natifs » existent, et chez eux la langue évolue comme toute autre.",
        },
        { b: "h", t: "Plusieurs langues internationales plutôt qu'une" },
        {
          b: "def",
          titre: "internationalisme spécialisé (Muselli)",
          t: "Vincent Muselli (1909) fait observer l'**internationalisme croissant des langues professionnelles**, chacune sur un terrain distinct : l'italien règne depuis longtemps dans le vocabulaire de la musique (*allegro*, *piano*), l'anglais dans celui du sport, le français dans celui du tourisme et de l'hôtellerie. On peut donc se demander si l'on ne verra pas plusieurs langues internationales, chacune répondant à des besoins sociaux distincts, plutôt qu'une seule. Dauzat y ajoute l'anglais du commerce, le français de la diplomatie et de la civilisation.",
        },
        {
          b: "ex",
          titre: "Ce que le XXe siècle a changé",
          t: "La diplomatie en français a pris fin en 1919 : le traité de Versailles est rédigé en français et en anglais. L'anglais est devenu, de fait, la langue commune de la science, de l'aviation, de l'informatique. Cela rejoint la thèse de Muselli (des domaines, des vocabulaires), mais la tendance a été plus unificatrice que ce qu'il prévoyait. Historiquement, des **langues de savoir** ont joué ce rôle sans plan : le latin dans l'Europe savante jusqu'au XVIIe siècle, l'arabe dans le monde musulman, de l'Andalousie à l'Asie centrale.",
        },
        { b: "h", t: "L'objection de principe : la diversité est un bien" },
        {
          b: "p",
          t: "Des sociologues et des linguistes ont combattu l'idée même d'une langue internationale. Arnold Van Gennep (*Religions, mœurs et légendes*) y voit une conception **rétrograde** dont l'exécution n'est pas souhaitable. Il faut se féliciter, dit-il, de la variété croissante des expressions de la pensée, qui enrichit le patrimoine intellectuel général et se manifeste dans la multiplication de productions scientifiques et littéraires, chacune avec son cachet propre.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Chaque langue exprime une manière singulière de penser. (prémisse 1)",
            "Le progrès va de l'homogène à l'hétérogène : par différenciation croissante. (prémisse 2, formule de Herbert Spencer)",
            "Une langue unique supprimerait cette différenciation. (prémisse 3)",
            "Donc elle appauvrirait la pensée humaine, et elle irait contre le progrès. (conclusion)",
            "Les difficultés de compréhension se résoudront par l'apprentissage généralisé de quelques grandes langues. (solution)",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Réponse des partisans", t: "La communication internationale est un **besoin pratique** distinct du maintien des langues nationales : on ne propose pas de supprimer celles-ci, mais d'en ajouter une, seconde pour tous. Les deux souhaits sont compatibles." },
            { titre: "Critique de la prémisse 1", t: "On a vu que la thèse d'une langue exprimant une pensée singulière est contestée (voir la section précédente). Si elle est faible, la perte de diversité n'est pas une perte de pensées." },
            { titre: "Critique de la prémisse 2", t: "La formule de Spencer est une loi dite d'évolution, non une preuve : le progrès n'est pas forcément un accroissement de différences, et le mouvement de l'histoire des langues (spécialisation, brassages, extinction de langues) n'est pas univoque." },
            { titre: "Risque d'une langue de fait", t: "Un anglais de fait (non choisi) est une langue sans accord : il avantage ceux qui la parlent de naissance, et il menace les autres langues. C'est l'argument d'un linguiste comme Robert Phillipson (*Linguistic Imperialism*, 1992). Un projet délibéré (espéranto) écarte cet avantage mais ne bénéficie pas d'un pouvoir qui le diffuse." },
          ],
        },
        {
          b: "rem",
          titre: "Ne pas trancher trop vite",
          t: "Le débat est ouvert, et il n'est pas de pure linguistique : il mêle des fins pratiques (échanger), des fins culturelles (conserver une diversité) et des rapports de pouvoir entre langues. Dauzat l'enregistre sans conclure. Le lecteur doit surtout distinguer trois questions : *faut-il* une langue commune ? *laquelle* ? *à quel prix* pour les autres langues ?",
        },
        {
          b: "retenir",
          t: [
            "Projets a priori (jugés non viables par Dauzat) et a posteriori (volapük, espéranto, ido…).",
            "Les langues artificielles évoluent et se divisent aussi (prononciation, vocabulaire ; schisme de l'ido en 1907).",
            "Muselli : plusieurs langues internationales par domaine (musique, sport, tourisme), plutôt qu'une seule.",
            "Van Gennep : la diversité est un bien (progrès de l'homogène à l'hétérogène) ; réponse des partisans : le besoin pratique est distinct du maintien des langues.",
          ],
        },
      ],
    },
  ],
  exercices: [
    /* ── niveau 1 ── */
    {
      id: "e1",
      niveau: 1,
      notions: ["fait-social"],
      type: "qcm",
      question: "Quel sociologue définit le fait social comme extérieur à l'individu et exerçant sur lui une contrainte ?",
      options: [
        o("Émile Durkheim", "C'est sa définition dans *Les Règles de la méthode sociologique* (1895), que Dauzat applique à la langue.", true),
        o("Gabriel Tarde", "Tarde met en avant l'imitation, non l'extériorité du fait social."),
        o("Franz Bopp", "Bopp est un linguiste comparatiste, fondateur de la grammaire comparée."),
        o("Ludwik Zamenhof", "Zamenhof est le créateur de l'espéranto."),
      ],
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["valeur-sociale"],
      type: "vraifaux",
      affirmation: "Un mot tabou est un mot dont la société interdit l'usage, ou ne le permet que dans des circonstances fixées.",
      juste: true,
      pourquoi: "C'est la définition : l'interdit peut être total ou limité à des rites solennels (comme *infandum* en latin).",
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["diversite"],
      type: "vraifaux",
      affirmation: "Selon Dauzat, la diversité des langues s'explique par une évolution divergente des groupes séparés, non par un acte surnaturel.",
      juste: true,
      pourquoi: "Le langage change, et ses changements diffèrent selon les milieux ; le mythe de Babel repose, selon lui, sur une idée fausse (une divergence soudaine au sein d'un groupe qui travaille ensemble).",
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["forces"],
      type: "qcm",
      question: "Quelles sont les deux forces opposées que Dauzat voit dans toute langue ?",
      options: [
        o("L'unification et la scission", "La conformité du groupe (sanction du ridicule) s'oppose à la divergence des régions et des milieux ; il les compare aux forces centripète et centrifuge.", true),
        o("La phonétique et la sémantique", "Ce sont deux branches de la linguistique, non des forces opposées."),
        o("La parole et l'écriture", "C'est une opposition d'un autre ordre."),
        o("L'emprunt et la dérivation", "Ce sont deux procédés de formation de mots."),
      ],
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["evolution"],
      type: "vraifaux",
      affirmation: "Selon Meillet, une langue se transmet d'une génération à l'autre comme un système reçu tout fait, que l'enfant copie exactement.",
      juste: false,
      pourquoi: "L'enfant recrée le système à partir de ce qu'il entend ; sa copie n'est jamais exacte, et c'est ce qui fait changer la langue à chaque génération.",
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["nation"],
      type: "qcm",
      question: "Que montre l'exemple de la Suisse dans le débat sur langue et nation ?",
      options: [
        o("Que l'unité de langue n'est pas la condition de l'unité morale d'une nation", "La Suisse a quatre langues nationales et forme pourtant une nation.", true),
        o("Que toute nation doit avoir une langue unique", "C'est la thèse que la Suisse contredit."),
        o("Que le latin est la langue de la Suisse", "Le latin n'est pas une langue nationale suisse."),
        o("Que les langues se mêlent toujours en créoles", "Rien à voir avec l'exemple."),
      ],
    },
    {
      id: "e7",
      niveau: 1,
      notions: ["internationales"],
      type: "vraifaux",
      affirmation: "L'espéranto est un projet *a posteriori* : il est construit à partir d'éléments de langues existantes.",
      juste: true,
      pourquoi: "Il puise surtout dans les langues européennes ; les projets *a priori* (Wilkins, solrésol) partent d'un système de signes sans modèle dans les langues réelles.",
    },
    /* ── niveau 2 ── */
    {
      id: "e8",
      niveau: 2,
      notions: ["innovation"],
      type: "qcm",
      question: "Quels sont les deux mécanismes d'innovation que Dauzat oppose ?",
      options: [
        o("L'invention individuelle propagée par imitation, et l'évolution simultanée chez beaucoup de locuteurs", "C'est exactement l'alternative qu'il range parmi les questions controversées.", true),
        o("L'emprunt et la dérivation", "Ce sont des procédés de formation de mots, non des mécanismes de propagation."),
        o("La parole et la langue", "C'est l'opposition de Saussure."),
        o("Le vocabulaire et la syntaxe", "Ce sont deux parties de la langue."),
      ],
    },
    {
      id: "e9",
      niveau: 2,
      notions: ["inventaire"],
      type: "qcm",
      question: "Que peut-on inférer, avec prudence, du fait que *blat* signifie « seigle » dans les patois landais ?",
      options: [
        o("Que le seigle y était la céréale ordinaire, ce qu'il faut confirmer par d'autres sources", "L'inférence est plausible, mais c'est une hypothèse que l'archéologie et les textes doivent corroborer.", true),
        o("Que le seigle est la seule céréale qui ait jamais poussé dans les Landes", "Rien dans le mot ne permet cette conclusion absolue."),
        o("Que le mot vient du latin *segala*", "La question de l'étymologie est autre ; *blat* vient du latin médiéval *bladum*."),
        o("Que les habitants des Landes parlent une langue sans parenté avec le français", "Les patois landais sont des parlers d'origine latine."),
      ],
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["mentalite"],
      type: "vraifaux",
      affirmation: "Les mots *raison*, *reason*, *ragione* et *Vernunft* se recouvrent exactement dans leurs emplois.",
      juste: false,
      pourquoi: "Chacun a ses emplois propres : *reason* signifie aussi « cause », *ragione* aussi « le droit d'avoir raison », *Vernunft* s'oppose à *Verstand* chez Kant, ce qui n'a pas d'équivalent en français.",
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["evolution"],
      type: "nombre",
      question: "Sur les huit cas de l'indo-européen reconstruit, combien le lituanien a-t-il conservés d'après Dauzat ?",
      reponse: 7,
      pourquoi: "Il en conserve sept sur huit (nominatif, vocatif, accusatif, génitif, datif, locatif, instrumental), l'ablatif n'ayant pas été gardé en tant que cas distinct.",
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["classification"],
      type: "qcm",
      question: "Dans la classification de Meillet, lequel de ces faits est une formation externe ?",
      options: [
        o("La création d'un mot savant à partir du grec", "Les mots savants et les emprunts sont des formations externes, venues de l'extérieur de l'usage spontané.", true),
        o("Le passage du son [k] à [s] devant *e*", "C'est un changement phonétique, donc une évolution spontanée."),
        o("Le glissement de sens de *canicula* (« petite chienne ») à *chenille*", "C'est un changement sémantique, donc une évolution spontanée."),
        o("La disparition de la déclinaison des noms en français", "C'est un changement interne de la langue, donc une évolution spontanée."),
      ],
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["volonte"],
      type: "vraifaux",
      affirmation: "Pour Dauzat, la volonté individuelle n'a jamais aucun effet sur le langage.",
      juste: false,
      pourquoi: "Il dit qu'elle agit **rarement** sur la langue (surtout sur les sons), plus souvent dans le lexique, et davantage avec la civilisation et l'attention aux signes.",
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["valeur-sociale"],
      type: "qcm",
      question: "D'après Dauzat, d'où vient le fait qu'un mot soit jugé vulgaire ou distingué ?",
      options: [
        o("Des conceptions sociales de l'époque", "La valeur d'un mot ne se lit ni dans sa forme ni dans son sens, mais dans le jugement social qui l'entoure.", true),
        o("De la forme sonore du mot", "Rien dans les sons ne rend un mot grossier ou noble par lui-même."),
        o("De son ancienneté seule", "Un mot ancien peut être poétique, ou vieilli et moqué : l'âge ne suffit pas."),
        o("De l'organe qui le prononce", "Les organes de la parole sont les mêmes pour tous."),
      ],
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["diversite"],
      type: "qcm",
      question: "Pourquoi des concordances nombreuses de vocabulaire et de grammaire entre deux langues prouvent-elles leur parenté, selon le principe de la singularité ?",
      options: [
        o("Parce que le lien son-sens est arbitraire : le hasard et la nécessité du sens sont exclus", "Si rien dans l'idée ne commande le son, des ressemblances nombreuses et systématiques ne s'expliquent que par une origine commune.", true),
        o("Parce que toutes les langues viennent de l'hébreu", "Thèse sans fondement scientifique, et sans rapport avec le principe."),
        o("Parce que les sons suivent toujours le sens des mots", "C'est le contraire du principe d'arbitraire."),
        o("Parce que les peuples voisins parlent de la même façon", "Le voisinage peut donner des emprunts, mais ne prouve pas la parenté."),
      ],
    },
    /* ── niveau 3 ── */
    {
      id: "e16",
      niveau: 3,
      notions: ["fait-social"],
      type: "qcm",
      question: "Quelle est la preuve de l'extériorité de la langue dans l'argument de Durkheim rapporté par Dauzat ?",
      options: [
        o("Toute déviation de l'usage provoque une réaction, et aucun individu ne peut changer la langue à lui seul", "Ce sont les deux prémisses : la sanction et l'impuissance de l'individu isolé.", true),
        o("La langue existe dans les livres, hors des esprits", "Durkheim dit au contraire qu'elle n'a pas de réalité en dehors des individus."),
        o("La langue est héréditaire", "Aucun lien avec l'hérédité : la langue s'apprend."),
        o("La langue ne change jamais", "Elle change, quoique sans que l'individu seul puisse la modifier."),
      ],
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["forces"],
      type: "vraifaux",
      affirmation: "On peut affirmer que la chute de l'Empire romain a, à elle seule, créé la diversité des langues romanes, qui n'existait pas auparavant.",
      juste: false,
      pourquoi: "Le latin parlé variait déjà d'une province à l'autre, et le latin écrit est resté commun longtemps : la dislocation politique a surtout rendu visible et reconnu par l'écrit une divergence ancienne (concile de Tours 813, Serments de Strasbourg 842).",
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["evolution"],
      type: "qcm",
      question: "Que montre l'exemple de *aqua* devenu *eau* ?",
      options: [
        o("Que les sons peuvent évoluer jusqu'à rendre le mot méconnaissable, tandis que l'orthographe en garde la trace", "*Aqua* → *ewe*, *eve* → *eaue* → *eau* [o] : l'écart sonore est maximal, alors que d'autres mots (*lime*) restent proches du latin.", true),
        o("Que toutes les langues changent à la même vitesse", "Au contraire : *lima* → *lime* a très peu changé, *aqua* → *eau* énormément."),
        o("Que le français descend de l'allemand", "Le français descend du latin."),
        o("Que l'orthographe reflète toujours la prononciation", "*Eau* s'écrit en trois lettres pour un seul son : l'écriture ne révèle pas les étapes."),
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["mentalite"],
      type: "qcm",
      question: "Quelle objection vise la thèse de la langue comme miroir de la mentalité d'un peuple ?",
      options: [
        o("Rien ne prouve que la langue cause la mentalité plutôt que l'inverse", "Les deux pourraient dépendre d'une troisième cause (milieu, histoire commune).", true),
        o("Les langues ne comportent aucun mot propre à une culture", "Faux : chaque langue a des mots propres à sa culture ; l'objection n'est pas là."),
        o("La thèse est confirmée par toutes les expériences", "Elle est au contraire discutée (Chomsky, Berlin et Kay)."),
        o("Les peuples n'ont pas de mentalité", "Ce n'est pas l'objection : on discute le rapport entre langue et mentalité."),
      ],
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["innovation"],
      type: "vraifaux",
      affirmation: "Dans le modèle de l'évolution parallèle, un changement phonétique se propage nécessairement de proche en proche par imitation.",
      juste: false,
      pourquoi: "C'est le modèle de l'invention puis imitation. Dans l'évolution parallèle, le changement se produit presque simultanément chez beaucoup de locuteurs, sous l'effet d'une même cause.",
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["classification"],
      type: "qcm",
      question: "Sur l'échelle de Dauzat, quelle évolution est la plus consciente et la plus individuelle ?",
      options: [
        o("La création d'un mot savant", "Les mots savants sont créés par des individus, en pleine conscience, et ne dépendent d'aucun déterminisme.", true),
        o("Un changement de prononciation", "Les changements de sons sont purement collectifs et inconscients : initiative individuelle nulle."),
        o("Un changement de flexion", "Il se situe vers l'inconscient, près des sons."),
        o("Le lexique spontané", "Moins conscient qu'un emprunt ou qu'un mot savant."),
      ],
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["nation"],
      type: "qcm",
      question: "Quel modèle de langue nationale illustre l'italien, selon Dauzat ?",
      options: [
        o("Le prestige littéraire : une langue littéraire avant d'être nationale", "Le toscan de la littérature florentine sert de modèle bien avant l'unité politique de 1861.", true),
        o("La centralisation politique autour de la capitale", "C'est le modèle de la France, de l'Angleterre et de l'Espagne."),
        o("La colonisation de territoires de l'Est", "C'est le modèle proposé pour l'allemand."),
        o("L'imposition d'un parler artificiel", "Aucun des trois modèles n'est de ce genre."),
      ],
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["internationales"],
      type: "qcm",
      question: "Que soutient Vincent Muselli, d'après Dauzat ?",
      options: [
        o("La communication internationale se fait par domaines spécialisés, avec plusieurs langues, plutôt que par une seule", "L'italien en musique, l'anglais dans le sport, le français dans le tourisme : chaque langue répond à un besoin social distinct.", true),
        o("Il faut une langue universelle inventée de toutes pièces", "C'est la thèse des projets *a priori*, qu'il ne défend pas."),
        o("L'espéranto doit remplacer toutes les langues nationales", "Rien de tel chez Muselli."),
        o("Les langues spéciales n'ont aucune importance internationale", "Il dit le contraire."),
      ],
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["volonte"],
      type: "vraifaux",
      affirmation: "Selon Dauzat, un néologisme qui s'écarte des tendances de la langue a toutes les chances d'être compris et adopté.",
      juste: false,
      pourquoi: "Il dit le contraire : néologismes et métaphores doivent se modeler sur des analogues et suivre les tendances de la langue, sous peine d'incompréhension.",
    },
    /* ── niveau 4 ── */
    {
      id: "e25",
      niveau: 4,
      notions: ["diversite"],
      type: "qcm",
      question: "Quelle est la principale limite de l'analogie entre langues et espèces vivantes ?",
      options: [
        o("La transmission d'une langue est culturelle, et les langues s'empruntent des éléments", "Une langue n'est pas un organisme : elle s'apprend, et se mélange, ce que les espèces ne font pas.", true),
        o("Les langues ne changent jamais", "Elles changent sans cesse, et c'est le point de départ de l'analogie."),
        o("Les langues ne peuvent pas disparaître", "Elles disparaissent aussi (voir « Mort des langues »)."),
        o("Il n'existe aucune parenté entre langues", "La parenté existe : c'est ce qu'établit la grammaire comparée."),
      ],
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["inventaire"],
      type: "qcm",
      question: "Pourquoi l'absence d'un mot dans une langue ancienne ne prouve-t-elle pas l'absence de la chose ?",
      options: [
        o("Parce qu'on peut nommer la chose autrement, ou la connaître sans nom propre, et que nos documents sont lacunaires", "L'argument *ex silentio* est fragile : on ne connaît d'une langue ancienne qu'une partie.", true),
        o("Parce que toutes les choses ont toujours un nom unique", "Faux : une chose peut avoir plusieurs noms, ou n'être pas nommée."),
        o("Parce que les mots n'ont jamais de rapport avec les choses", "Le principe de la paléontologie linguistique est qu'ils en ont ; il faut seulement prudence."),
        o("Parce que les langues anciennes n'étaient pas parlées", "Elles étaient parlées ; ce sont les documents qui manquent."),
      ],
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["forces"],
      type: "qcm",
      question: "Quel fait réfute l'explication par « des dispositions héréditaires des organes » des différences de prononciation entre peuples ?",
      options: [
        o("Un enfant de parents français adopté très jeune en Allemagne parle allemand sans accent", "C'est l'apprentissage dans l'enfance qui fixe le système de sons, non l'ascendance.", true),
        o("Les Français n'ont pas de voyelles nasales", "Faux : le français en possède."),
        o("Le latin se prononçait de la même façon partout", "Faux : le latin lui-même se prononçait différemment selon les peuples."),
        o("Les organes de la parole sont différents d'un peuple à l'autre", "C'est l'hypothèse héréditaire, que le fait réfute."),
      ],
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["volonte"],
      type: "qcm",
      question: "Quelle est l'objection à l'argument de Vendryès (la boule de liège détachée à la main) ?",
      options: [
        o("Une loi qui vaut « en l'absence de perturbation » risque d'être irréfutable : tout contre-exemple serait une perturbation", "Il faut préciser d'avance les perturbations admises et pouvoir les observer à part ; c'est le problème des clauses *ceteris paribus*.", true),
        o("Les boules de liège n'existent pas", "L'objection ne porte pas sur l'exemple physique."),
        o("Les lois phonétiques sont toutes fausses", "L'objection ne conclut pas à la fausseté, mais au statut de l'argument."),
        o("La volonté est toujours la cause du changement de langue", "C'est la thèse inverse de celle de Dauzat."),
      ],
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["mentalite"],
      type: "vraifaux",
      affirmation: "Remplacer « race » par « communauté linguistique » suffit à rendre démontrée la thèse selon laquelle la langue reflète la mentalité d'un peuple.",
      juste: false,
      pourquoi: "La correction retire le vocabulaire biologique ; la thèse reste discutée (universalisme de Chomsky, travaux de Berlin et Kay sur les couleurs, question de la direction de la causalité, diversité interne des locuteurs).",
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["internationales"],
      type: "qcm",
      question: "Dans l'argument de Van Gennep, quelle prémisse est empruntée à Herbert Spencer ?",
      options: [
        o("Le progrès va de l'homogène à l'hétérogène", "C'est la formule d'évolution de Spencer : une différenciation croissante.", true),
        o("Chaque nation doit avoir sa langue", "Cette prémisse n'est pas de Spencer."),
        o("Une langue artificielle ne peut pas évoluer", "Au contraire, Dauzat montre qu'elle évolue aussi."),
        o("L'anglais est la langue du commerce", "C'est une remarque de Dauzat, non une prémisse de Van Gennep."),
      ],
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["evolution"],
      type: "vraifaux",
      affirmation: "Les exemples de Dauzat (*lime*, *cent*, *eau*) autorisent à conclure qu'une langue évolue à un rythme constant, qu'on pourrait mesurer comme une horloge.",
      juste: false,
      pourquoi: "Ils montrent au contraire des vitesses très inégales. La glottochronologie, qui supposait un rythme constant, n'a pas résisté à la critique.",
    },
    /* ── niveau 5 ── */
    {
      id: "e32",
      niveau: 5,
      notions: ["fait-social"],
      type: "qcm",
      question: "Quelle erreur de lecture faut-il éviter dans la thèse de Durkheim sur la langue ?",
      options: [
        o("Croire que la langue existe indépendamment de tous les individus, comme une réalité qui flotterait au-dessus d'eux", "Elle est extérieure à chacun pris isolément, mais n'a aucune réalité en dehors des individus ensemble.", true),
        o("Croire que la langue est apprise", "C'est exact : elle est apprise."),
        o("Croire que la langue est commune à un groupe", "C'est exact : elle est générale dans le groupe."),
        o("Croire que la langue sanctionne les écarts", "C'est la preuve qu'avance Durkheim."),
      ],
    },
    {
      id: "e33",
      niveau: 5,
      notions: ["valeur-sociale"],
      type: "qcm",
      question: "Quelle distinction faut-il faire entre un tabou et l'attitude du Coran envers les noms divins (7:180) ?",
      options: [
        o("Le tabou interdit de prononcer ; le Coran commande d'invoquer les plus beaux noms et interdit la déviation (*ilḥād*)", "L'interdit porte sur le détournement des noms, non sur leur emploi, qui est prescrit.", true),
        o("Le Coran interdit de prononcer les noms divins", "Il dit : « invoquez-Le par eux »."),
        o("Il n'y a aucune différence", "L'une interdit l'usage, l'autre le prescrit en interdisant seulement son détournement."),
        o("Le Coran ne mentionne pas les noms divins", "Le verset 7:180 les mentionne expressément."),
      ],
    },
    {
      id: "e34",
      niveau: 5,
      notions: ["evolution", "innovation"],
      type: "qcm",
      question: "Un enfant dit *vous faisez*. Résous la quatrième proportionnelle *il chante / vous chantez = il fait / vous x*. Que montre cette forme ?",
      options: [
        o("x = *faisez* : une forme refaite par analogie, qui montre que l'enfant recrée les paradigmes au lieu de les recevoir", "C'est le mécanisme de recréation de Meillet ; *faites* est un vestige irrégulier que l'enfant n'a pas encore mémorisé.", true),
        o("x = *faites* : l'enfant a copié le modèle exact", "*Faites* est la forme de l'adulte, vestige irrégulier ; ce n'est pas la solution de la proportion."),
        o("x = *fait* : l'enfant ne conjugue pas", "La proportion donne une forme en *-ez*, par analogie avec *chantez*."),
        o("x = *fasons* : l'enfant utilise la première personne du pluriel", "La proportion porte sur la deuxième personne du pluriel."),
      ],
    },
    {
      id: "e35",
      niveau: 5,
      notions: ["internationales"],
      type: "qcm",
      question: "En quoi le schisme de l'ido (1907) illustre-t-il une thèse de Dauzat ?",
      options: [
        o("Une langue artificielle ne se fige pas : dès que sa communauté grandit, elle se réforme ou se divise", "Le *Fundamento* de 1905 voulait la rendre intangible ; deux ans plus tard, une partie du mouvement adoptait une version réformée.", true),
        o("Les langues naturelles ne peuvent pas se diviser", "Dauzat dit le contraire : elles se divisent sans cesse."),
        o("Les langues artificielles sont plus stables que les langues naturelles", "Le schisme montre l'inverse."),
        o("L'ido est la langue de la science", "Ce n'est pas la thèse en cause."),
      ],
    },
    {
      id: "e36",
      niveau: 5,
      notions: ["nation"],
      type: "qcm",
      question: "Quel ensemble de faits réfute le mieux la thèse « une langue, une nation » ?",
      options: [
        o("La Suisse a plusieurs langues nationales et l'anglais, l'espagnol ou l'arabe sont parlés dans des nations différentes", "La langue n'est ni nécessaire (Suisse) ni suffisante (langues partagées par plusieurs nations) pour faire une nation.", true),
        o("L'italien était d'abord une langue littéraire", "Cela montre une voie de formation d'une langue nationale, non une réfutation de la thèse."),
        o("Le toscan est la langue de Florence", "C'est un fait sans portée contre la thèse."),
        o("Le latin est une langue morte", "Cela ne dit rien du lien entre langue et nation."),
      ],
    },
  ],
};
