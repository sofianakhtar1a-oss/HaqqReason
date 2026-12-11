import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const lingMotSens: Chapitre = {
  id: "ling-mot-sens",
  titre: "Le mot, l'idée et le changement de sens (linguistique)",
  resume:
    "Le rapport du mot à l'idée selon Dauzat (1912) et ce que la linguistique en a corrigé : le mot qui évoque, l'unité du mot, polysémie et homonymie, contexte et synonymie, intraduisibilité, puis les formes et les causes du changement de sens, les collisions d'homonymes et le classement du lexique.",
  notions: [
    { id: "outil", nom: "Le langage, instrument imparfait de la pensée ; le mot comme objet de pensée" },
    { id: "evocation", nom: "Le mot évoque l'idée : image, association, mémoire, dénomination" },
    { id: "unite", nom: "L'unité du mot : mot-bloc, clitiques, amalgames, paradigme et supplétion" },
    { id: "polysemie", nom: "Polysémie et homonymie : critères et frontière" },
    { id: "contexte", nom: "Contexte, ambiance, spécialisation sociale et valeur affective" },
    { id: "synonymie", nom: "La synonymie : parfaite ou approchée" },
    { id: "intraduisible", nom: "L'intraduisibilité : faisceaux d'associations propres à chaque langue" },
    { id: "theories", nom: "Théories du changement de sens : logique, psychologique, sociale ; rayonnement et enchaînement" },
    { id: "usure", nom: "Usure des images, inflation, cristallisation ; métaphore, métonymie, ellipse" },
    { id: "causes", nom: "Causes sociales, tabou et euphémisme, valeur évolutive, discontinuité, rythme" },
    { id: "forme", nom: "Le rôle de la forme : étymologie populaire, contamination, divergence" },
    { id: "collision", nom: "Homonymie et collisions : thérapeutique verbale, mots trop courts" },
    { id: "lexico", nom: "Lexicologie : classer le vocabulaire par le sens ou par la forme" },
  ],
  sections: [
    // ------------------------------------------------------------------ 1
    {
      id: "evocation",
      titre: "Le mot évoque l'idée",
      blocs: [
        {
          b: "p",
          t: "Ce chapitre reprend le livre de Dauzat (*La Philosophie du langage*, 1912) là où il parle du mot et de son sens. Pour l'auteur, son projet et l'état de la linguistique en 1912, voir le chapitre « Linguistique : naissance et courants (Dauzat) » : on ne le répète pas. Dauzat s'exprime ici en linguiste de son temps, nourri de psychologie associationniste ; quand la science a corrigé une de ses thèses depuis, le chapitre le dit à la suite de la thèse. Les questions de logique et de philosophie du sens (sens et référence, vérité) sont traitées ailleurs dans le domaine ; ici, on regarde le mot tel que le linguiste le voit vivre.",
        },
        { b: "h", t: "Le langage, instrument de la pensée, mais instrument imparfait" },
        {
          b: "def",
          titre: "langage (comme instrument de la pensée)",
          t: [
            "Pour Dauzat, le langage est un **système de signes**, comme la mimique ou l'écriture, mais le plus souple et le plus complexe. Il traduit les **idées** par des **mots**, les **jugements** et les **raisonnements** par des **phrases**.",
            "La correspondance n'est pourtant ni parfaite ni toujours logique. Dauzat tire de là sa conclusion de principe : le langage ne transmet pas exactement la pensée ; il en est l'instrument **le moins imparfait**, non l'expression adéquate.",
          ],
        },
        {
          b: "rem",
          titre: "Ce que la définition laisse à d'autres chapitres",
          t: "Qu'est-ce qu'un signe, et pourquoi le lien du mot à la chose est arbitraire : voir le chapitre « Le langage et le signe ». Que la phrase ne coïncide pas avec le jugement de la logique : voir le chapitre « Grammaire, logique et norme (linguistique) », où Dauzat critique l'ancienne grammaire qui calquait la langue sur la logique.",
        },
        { b: "h", t: "Penser avec des mots" },
        {
          b: "p",
          t: "Dauzat soutient que le langage et la pensée se forment ensemble : les lois de l'intelligence sont liées à celles de la parole, et la connaissance se conçoit mal sans des signes qui fixent les idées. C'est une thèse de linguiste et de psychologue, non une démonstration. La question de savoir si l'on peut penser sans langage, et ce qu'en disent Humboldt, Sapir et Whorf, Vygotski ou Fodor, est discutée dans le chapitre « Langage, pensée, cognition et traduction » ; on ne la tranche pas ici.",
        },
        {
          b: "p",
          t: "Dauzat en tire une conséquence plus modeste. Le signe, créé pour servir la pensée, **réagit sur elle** : on pense avec des mots, substituts des idées, et ces substituts tendent à prendre une valeur propre. Le mot devient un objet de pensée à part entière. C'est le danger que Francis Bacon dénonçait dans le *Novum Organum* (1620, livre I) sous le nom d'**idoles de la place publique** (*idola fori*) : les erreurs qui naissent de ce qu'on raisonne sur des mots, comme s'ils nommaient des choses distinctes, alors qu'ils sont vagues, ambigus ou vides.",
        },
        {
          b: "ex",
          titre: "Un mot qui fait écran",
          t: "Quelqu'un dispute du « progrès » comme d'une chose unique, alors que le mot couvre des réalités sans rapport (le confort, la justice, la puissance technique). La discussion avance dès qu'on remplace le mot par ce qu'on met dessous. Les logiciens de la tradition arabe ont fait de ce piège une règle de méthode : voir, dans la logique « La logique arabe classique (manṭiq) », le chapitre « Les cinq arts », sur l'équivoque.",
        },
        { b: "h", t: "Langage et mémoire" },
        {
          b: "p",
          t: "Dauzat rattache le langage à l'**association des idées** : un mot est plus facile à évoquer que l'image d'un objet ou qu'une idée abstraite, et il aide donc la mémoire. La mémoire des mots obéit à la **vivacité** de l'impression et à la **répétition**, dont la mnémotechnie fait une application.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Mémoire auditive", t: "Retenir le son des mots : l'image sonore du mot rappelle l'idée, et réciproquement." },
            { titre: "Mémoire motrice", t: "Retenir le geste articulatoire : on dit un mot sans y penser, comme on fait un geste appris. C'est ce que vise la définition de Meillet ci-dessous." },
            { titre: "Mémoire visuelle", t: "Retenir l'aspect écrit du mot : l'écriture donne au langage une trace visible qui réagit sur la prononciation et l'orthographe." },
          ],
        },
        {
          b: "rem",
          titre: "Ce qu'on en sait depuis",
          t: "La psychologie de la mémoire a précisé ces idées : la répétition est étudiée depuis les expériences d'Ebbinghaus (1885), et Baddeley et Hitch (1974) ont décrit une « boucle phonologique » qui maintient brièvement les mots en tête, ce qui rejoint l'importance que Dauzat accorde à l'image sonore et motrice du mot. La distinction de Dauzat entre trois mémoires est un classement de son temps, non une théorie actuelle.",
        },
        { b: "h", t: "Arbitraire à l'origine, évocateur pour l'individu" },
        {
          b: "def",
          titre: "signe évocateur",
          t: [
            "Dauzat distingue deux points de vue sur le mot. **Historiquement**, le mot est un signe **arbitraire et conventionnel**, comme l'enseignait William Whitney. **Pour l'individu**, c'est un signe **évocateur** : il est lié à une ou plusieurs idées par une association habituelle et transmise de génération en génération, que l'enfant apprend sans pouvoir la discuter.",
            "Dans « héréditaire », il faut entendre *transmis par l'éducation*, non *transmis par le sang* : le chapitre « Linguistique : naissance et courants (Dauzat) » écarte ce vocabulaire de l'hérédité pour les langues.",
          ],
        },
        {
          b: "histoire",
          titre: "La définition de Meillet",
          t: "Antoine Meillet (1866-1936) définit le langage de chaque individu comme un système complexe d'associations inconscientes entre des mouvements et des sensations, grâce auquel on peut parler et comprendre la parole des autres. Dauzat la cite pour montrer que parler est une habitude nerveuse, non un calcul : on ne choisit pas ses mots un à un comme des outils sur un établi.",
        },
        {
          b: "rem",
          titre: "Whitney, Saussure et l'arbitraire",
          t: "Le chapitre « Le langage et le signe » expose l'arbitraire du signe que Saussure formule dans le *Cours de linguistique générale* (1916), après Dauzat. Chez Whitney et Dauzat, l'arbitraire est un fait d'origine (aucune nécessité n'a imposé tel son pour telle idée) ; chez Saussure, il devient le principe d'un système où chaque signe vaut par ses différences avec les autres.",
        },
        { b: "h", t: "Évoquer plutôt qu'exprimer" },
        {
          b: "def",
          titre: "thèse évocatrice",
          t: [
            "Le mot **n'exprime pas** l'idée comme une étiquette collée sur elle : il l'**évoque** imparfaitement, le plus souvent par une image. Dauzat reprend ici une thèse de Leroy (*Le Langage*) : comprendre une phrase, c'est sentir un **faible réveil des tendances** (réactions, associations) que susciterait la perception des objets, non avoir devant l'esprit l'image de ces objets.",
            "Elle s'oppose à la conception du mot comme étiquette d'une idée distincte et complète, qui fait du sens une chose qu'on porte, du locuteur à l'auditeur, comme un paquet.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Quand on comprend « Le gouvernement a démissionné », on ne voit rien de précis : pas de visage ni de salle (observation).",
            "Pourtant on comprend, et on est prêt à réagir comme on le ferait en face de ce dont on parle : s'étonner, approuver, poser une question (observation).",
            "Donc comprendre n'est pas avoir une image de l'objet, c'est avoir réveillé en soi une disposition à réagir (de 1 et 2).",
            "Donc le mot ne contient pas l'idée : il la **réveille** (de 3).",
          ],
        },
        {
          b: "p",
          t: "C'est une reconstruction de l'argument, non une citation de Dauzat. Elle montre l'enjeu : si le sens est une disposition, il varie avec l'histoire de chacun, d'où le caractère mouvant des idées liées aux mots, qui est le thème des sections suivantes.",
        },
        {
          b: "rem",
          titre: "Ce qu'on en pense depuis",
          t: "L'idée que comprendre un mot réveille des associations et des réactions a trouvé un écho dans la psychologie de l'amorçage (un mot en facilite d'autres de sens voisin) et, plus récemment, dans les théories de la simulation mentale (comprendre « saisir » activerait en partie les aires de la main), dont l'étendue reste discutée. L'objection de Wittgenstein vaut aussi contre une version trop imagée de la thèse : une image ne fixe pas à elle seule l'emploi d'un mot ; voir le chapitre « Définir, nommer, employer les mots ».",
        },
        { b: "h", t: "L'imagination avant l'abstraction" },
        {
          b: "p",
          t: "Dauzat soutient que les mots naissent d'**images**, c'est-à-dire d'un aspect frappant de l'objet, non d'une **abstraction** logique de caractères communs. Il s'oppose ainsi à d'anciens logiciens pour qui les idées générales viennent d'une abstraction (Locke y voyait l'œuvre de l'esprit qui retient ce qui est commun à plusieurs objets : *Essai sur l'entendement humain*, 1689), et s'accorde avec des psychologues anglais qui pensent que l'esprit part de cas concrets ; Berkeley avait attaqué les « idées abstraites générales » de Locke dès l'introduction des *Principes de la connaissance humaine* (1710).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Mots d'érudit : bicyclette, glycérine", t: "Formés par des savants sur des racines grecques et latines : *bicyclette* (deux roues), *glycérine* (du grec *glukeros*, « doux »). Dauzat y voit une création réfléchie." },
            { titre: "Mots populaires : brouette, doucette", t: "*Brouette* est un ancien nom de véhicule à **deux** roues (du latin populaire *birota*, formé sur *bi-* et *rota*), resté quand le véhicule n'en a plus eu qu'une. *Doucette*, nom d'une salade (la mâche), la dit « douce »." },
          ],
        },
        {
          b: "piege",
          titre: "« Image » n'est pas « image mentale »",
          t: "Chez Dauzat, *image* désigne le **trait frappant** retenu pour nommer, non une représentation visuelle. De plus, l'opposition est moins nette qu'il ne le dit : *bicyclette* nomme aussi une chose par un trait, les deux roues. La vraie différence est entre une création savante, réfléchie, et une création populaire, spontanée. Depuis, les travaux d'Eleanor Rosch sur les prototypes (années 1970) et de Lakoff et Johnson sur les métaphores conceptuelles (*Metaphors We Live By*, 1980) ont donné raison à l'idée générale : les catégories se construisent autour d'exemples typiques plutôt que par définitions.",
        },
        { b: "h", t: "Les noms de personnes et de lieux, anciennes images" },
        {
          b: "p",
          t: "Beaucoup de noms propres sont d'anciennes images devenues des étiquettes. Pour la méthode et les limites de l'étymologie des noms, voir le chapitre « Dialectes, familles de langues et étymologie (linguistique) » ; on donne ici les cas que cite Dauzat à l'appui de sa thèse.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Noms de personnes", t: "*Cicero* vient de *cicer*, « pois chiche » : d'après une tradition ancienne, un ancêtre aurait eu une excroissance de ce genre. *Leloup*, *Legrand*, *Picard* disent une particularité, un trait ou une origine. *Wolf* est le même nom de loup en allemand." },
            { titre: "Une erreur à corriger : Rothschild", t: "Le nom vient de l'allemand *roter Schild*, « écu rouge », l'enseigne de la maison de la famille à Francfort ; il ne veut pas dire « boucher rouge », comme le dit la source." },
            { titre: "Noms de lieux : circonstance", t: "*Villefranche* garde la trace d'une ville dotée de franchises (privilèges) à sa fondation ; *Le Havre* est un port ; *Rochefort* est un fort sur un rocher." },
            { titre: "Noms de lieux : extension et restriction", t: "*Provence* vient de *provincia*, la « Province » romaine par excellence. *Beauvaisis* étend le nom de la ville (*Beauvais*) à tout le pays autour. *Paris*, à l'inverse, vient du nom d'un peuple, les *Parisii*, resserré sur leur ville." },
          ],
        },
        {
          b: "rem",
          titre: "Garder la référence, perdre le sens",
          t: "Ces noms ont perdu le sens qui les a fait naître et gardent leur référence. Si *Cicero* voulait toujours dire « pois chiche », un Cicéron sans rien de commun avec un pois chiche serait contradictoire, ce qui n'a aucun sens. Ce petit argument illustre, sans le démontrer, la thèse de Kripke que le nom propre n'équivaut pas à une description : voir le chapitre « Sens, référence, vérité et signification ».",
        },
        {
          b: "retenir",
          t: [
            "Le langage est un système de signes, le moins imparfait des instruments de la pensée, non son expression exacte ni logique.",
            "Le signe réagit sur la pensée : on pense avec des mots, qui peuvent faire écran (idoles de la place publique de Bacon).",
            "Dauzat distingue le signe arbitraire à l'origine et le signe évocateur pour l'individu ; le mot **évoque** l'idée plus qu'il ne l'**exprime**.",
            "Les mots naissent d'un trait frappant (image) plus que d'une abstraction logique ; beaucoup de noms propres sont d'anciennes images devenues des étiquettes.",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 2
    {
      id: "unite",
      titre: "Unité du mot",
      blocs: [
        {
          b: "p",
          t: "Qu'est-ce qu'un mot ? La question paraît naïve : on voit les espaces entre les mots, sur la page. Dauzat montre que l'unité du mot est loin d'être évidente, et que l'écriture et l'école nous la font paraître plus nette qu'elle ne l'est dans la parole vivante.",
        },
        { b: "h", t: "Un tout pour le locuteur, des morceaux pour le savant" },
        {
          b: "def",
          titre: "mot-bloc",
          t: [
            "Pour celui qui parle, le mot **évoque en bloc**, non en détail. Le linguiste le décompose en **racine**, **suffixe** et **flexion**, et y retrouve les restes d'états anciens de la langue ; mais cette décomposition est un procédé de critique scientifique, qui ne correspond pas à la vie du langage chez le locuteur.",
            "Dauzat oppose donc l'**analyse savante** (les morphèmes) à la **perception ordinaire** (le mot d'un seul tenant).",
          ],
        },
        {
          b: "rem",
          titre: "À nuancer aujourd'hui",
          t: "La distinction est utile, mais Dauzat la durcit. Des expériences d'amorçage morphologique suggèrent que les locuteurs reconnaissent des parties de mots, au moins dans les mots réguliers et transparents (on perçoit *-eur* dans *chanteur*, *re-* dans *refaire*). Le locuteur n'est donc ni un analyseur de morphèmes ni un simple récitant de blocs : cela dépend du mot, de sa fréquence et de sa transparence.",
        },
        { b: "h", t: "Où couper ?" },
        {
          b: "p",
          t: "Dauzat avance que l'**individualité du mot est imparfaite** : son indépendance par rapport à la phrase est relative.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Découper le discours en mots suppose une force de réflexion et d'analyse que n'ont pas la plupart des gens qui parlent une langue (observation de Dauzat).",
            "Quand on demande à quelqu'un qui n'a pas appris la grammaire de séparer les mots d'une phrase, il hésite et se trompe, comme le montrent les observations faites dans des bureaux télégraphiques, rapportées par Michel Bréal (observation).",
            "Une particule réduite à une seule consonne (*l'*, *d'*, *qu'*, *j'*, *t'*, *s'*) s'appuie sur le mot suivant et peut s'y souder.",
            "Donc le mot n'est pas une unité naturelle évidente : il est en partie le produit de l'analyse grammaticale (de 1 à 3).",
          ],
        },
        {
          b: "ex",
          titre: "Quand l'article se soude",
          t: "L'ancien français *l'endemain* est devenu *lendemain* : l'article élidé s'est soudé au mot suivant et a cessé d'être perçu comme séparé. Même sort pour *lierre* (autrefois *l'ierre*) et pour *luette* (*l'uette*, du latin *uva*, « grappe »). Les étrangers qui apprennent le français commettent l'erreur inverse en séparant parfois ce qui est lié.",
        },
        {
          b: "rem",
          titre: "L'écriture a rendu les mots visibles",
          t: "Les espaces entre les mots sont une invention tardive de l'écriture : les textes grecs et latins s'écrivaient sans séparation (*scriptio continua*). Des recherches menées auprès d'adultes qui n'ont jamais appris à lire confirment que la conscience des segments du discours dépend en partie de l'apprentissage de l'écriture. La linguistique moderne distingue en outre le **mot graphique** (entre deux espaces), le **mot phonologique** (une unité d'accent) et le **mot grammatical** : ils ne coïncident pas toujours (*pomme de terre* : trois mots graphiques, un seul mot de sens).",
        },
        { b: "h", t: "Les mots atones" },
        {
          b: "def",
          titre: "enclitique, proclitique (mot atone)",
          t: [
            "Un mot **atone** n'a pas d'accent propre : il s'appuie sur un mot voisin. S'il s'appuie sur le mot **précédent**, c'est un **enclitique** (le latin *-que* dans *senatus populusque*, « le sénat et le peuple » ; le grec *te*). S'il s'appuie sur le mot **suivant**, c'est un **proclitique** (l'article *le* dans *le chat*).",
            "Dauzat y range la plupart des articles et des pronoms français, que leur faible relief sonore empêche de se détacher nettement dans l'esprit. La linguistique contemporaine parle de **clitiques** pour tous ces mots-appuis (*je*, *me*, *le*, *-t-il*).",
          ],
        },
        { b: "h", t: "Les amalgames dans les parlers" },
        {
          b: "p",
          t: "Dans certains patois, des mots de la phrase s'amalgament au point qu'aucune coupure n'est plus justifiée. Dans des patois de Savoie, le groupe *st* est devenu un son proche du *th* anglais de *thank* ; l'interrogation *as-tu ?* y est devenue *athu ?*, où l'on ne peut plus séparer le verbe du pronom.",
        },
        {
          b: "ex",
          titre: "garchonpêtre",
          t: "Dans des parlers du nord de la France, *garde-champêtre* est devenu *garchonpêtre*, sous l'influence de *garchon* (« garçon »). Faut-il couper *gar-chonpêtre* (d'après l'étymologie), *garchon-pêtre* (d'après l'analogie) ou écrire un mot unique ? Rien n'impose un choix : **l'unité du mot dépend de l'analyse**, non d'une réalité fixe. Voir aussi, dans le chapitre « Analogie, formation des mots et emprunts (linguistique) », le rôle de l'analogie dans la formation des mots.",
        },
        { b: "h", t: "Un mot, plusieurs formes" },
        {
          b: "def",
          titre: "paradigme, supplétion",
          t: [
            "Un mot n'a pas une forme fixe : il vit sous plusieurs formes, qui se présentent comme un **paradigme** (la liste de ses formes fléchies). Dauzat le dit ainsi : l'idée de « cheval » n'est pas représentée par une forme, mais par un **groupe d'images auditives apparentées** (*cheval*, *chevaux* ; en latin *equus*, *equi*, *equo*, *equum*, *equos*…).",
            "Il y a **supplétion** quand un même paradigme réunit des formes tirées de **racines différentes**, comme si plusieurs mots s'étaient mis en commun pour fournir les formes d'un seul.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Aller : trois verbes en un", t: "*Je vais* vient du latin *vadere* ; *j'irai* (futur et conditionnel) vient de *ire* ; *allons*, *allez* et l'infinitif *aller* ont une troisième origine. Dauzat dit qu'elle est inconnue, et on la discute encore (parmi les hypothèses : le latin *ambulare*)." },
            { titre: "Être : plusieurs racines", t: "*Suis*, *es*, *est* continuent la racine de *esse* ; *fus* celle de *fui* ; *été* celle de *stare*. Un seul paradigme, trois racines." },
            { titre: "Les formes de l'anglais", t: "*Go* et *went*, *be*, *is* et *was*, *good*, *better* et *best* : des phénomènes de même nature." },
            { titre: "Shall et will", t: "Dauzat rapproche l'alternance des futurs anglais *shall* et *will* du cas de *aller* : deux verbes jouent le rôle d'un seul temps." },
          ],
        },
        {
          b: "p",
          t: "Dauzat y voit la preuve que la distinction classique entre **mots variables et invariables** est artificielle : *que* a deux formes (*que*, *qu'*), *de* aussi (*de*, *d'*), et certains patois ont jusqu'à trois formes de *en* (*en*, *nen*, *n'*) selon la position dans la phrase. Il ajoute que le français parlé a perdu beaucoup de marques que l'écriture garde : à l'oral, *chat* et *chats* ne se distinguent pas, alors que *cheval* et *chevaux* (comme *œil* et *yeux*) restent bien distincts.",
        },
        {
          b: "rem",
          titre: "Lexème, forme de mot, lemme",
          t: "La linguistique a donné des noms à ce que Dauzat décrit. Le **lexème** est l'unité abstraite du vocabulaire (CHEVAL) ; les **formes de mots** sont ses réalisations (*cheval*, *chevaux*) ; le **lemme** est la forme qui sert d'entrée de dictionnaire. L'idée « un mot est une famille de formes » est donc devenue un outil de base, avec la nuance que le lexème est une unité de description du linguiste plus qu'une unité sentie par chaque locuteur.",
        },
        {
          b: "retenir",
          t: [
            "Pour le locuteur, le mot évoque en bloc ; la décomposition en racine, suffixe et flexion est une analyse savante (à nuancer : les locuteurs reconnaissent aussi des parties).",
            "L'unité du mot n'est pas naturelle : la coupure dépend de l'analyse (*endemain* → *lendemain*, *garchonpêtre*), et l'écriture la rend plus visible qu'elle n'est.",
            "Les enclitiques et proclitiques s'appuient sur un mot voisin ; la linguistique parle de clitiques.",
            "Un mot est une famille de formes (paradigme) ; la supplétion unit des racines différentes (*aller*).",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 3
    {
      id: "polysemie",
      titre: "Polysémie et homonymie",
      blocs: [
        {
          b: "p",
          t: "Après les formes du mot, Dauzat s'occupe de l'**idée** : il n'y a pas d'équivalence exacte entre le mot et l'idée. Dans aucune langue, dit-il, un seul mot ne correspond à une idée et à une seule.",
        },
        { b: "h", t: "Pas de correspondance un à un" },
        {
          b: "cartes",
          items: [
            { titre: "Le mot varie de forme", t: "Un mot n'a pas une forme fixe : il se présente sous plusieurs formes (voir la section précédente)." },
            { titre: "L'idée s'enrichit de traits grammaticaux", t: "Dans la phrase, l'idée du mot s'accompagne de nombre, de sexe, de personne, de temps, de mode : *poulain*, *pouliche*, *jument*, *hongre* précisent le sexe et l'âge de l'idée générale de « cheval »." },
            { titre: "L'idée varie avec le contexte", t: "Le sens d'un mot change selon la phrase, le lieu, le moment, le milieu social, l'état de l'individu et l'individu lui-même." },
          ],
        },
        {
          b: "p",
          t: "Deux phénomènes en résultent. Un mot a plusieurs sens : c'est la **polysémie** ou l'**homonymie**, qu'on distingue ci-dessous. Une idée est exprimée par plusieurs mots : c'est la **synonymie**, traitée plus loin.",
        },
        { b: "h", t: "Polysémie et homonymie" },
        {
          b: "def",
          titre: "polysémie, homonymie",
          t: [
            "Il y a **polysémie** quand un seul mot a plusieurs sens qui dérivent l'un de l'autre, ou qu'on sent liés. Il y a **homonymie** quand deux mots distincts ont la même forme sans lien de sens : ils ont des origines différentes ou ont divergé au point que personne ne perçoit plus de lien.",
            "Le mot *polysémie* lui-même ne se trouve pas chez Dauzat : on l'attribue à Michel Bréal (*Essai de sémantique*, 1897). Il parle seulement de mots ayant plusieurs significations.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Critère de l'histoire", t: "Un seul mot ou deux ? On remonte à l'étymologie. *Louer* « faire l'éloge » (latin *laudare*) et *louer* « donner à bail » (latin *locare*) sont deux mots qui se sont rencontrés : homonymie." },
            { titre: "Critère du locuteur", t: "Voit-on un lien de sens ? *Un pied de table* se rattache au pied du corps : polysémie. Si le lien n'est plus senti, on bascule vers l'homonymie." },
            { titre: "Critère du dictionnaire", t: "Les lexicographes ouvrent une entrée séparée pour chaque homonyme, et regroupent les sens d'un mot polysémique dans une seule entrée." },
          ],
        },
        {
          b: "ex",
          titre: "Le même mot, deux mots, ou l'entre-deux",
          t: "*Banc* (siège) et *banque* (établissement) semblent deux mots sans rapport. Pourtant ils remontent à un même mot germanique, pris par le français sous deux formes : *banc* directement, *banque* par l'italien *banca*, la table du changeur. Pour l'historien, il y a un seul mot ; pour le locuteur, deux. De même, *voler* « se déplacer dans l'air » et *voler* « dérober » sont d'ordinaire rapportés à un seul verbe (le second sens vient du vocabulaire de la chasse au vol) : l'homonymie est ici le résultat d'un lien perdu. La frontière entre polysémie et homonymie bouge donc avec le temps et avec le point de vue.",
        },
        {
          b: "ex",
          titre: "« Ascension », trois sens, aucune ambiguïté",
          t: [
            "Dauzat prend le mot *ascension*, qui désigne en français actuel une fête religieuse, une ascension de montagne et une ascension symbolique vers les honneurs. Le mot est polysémique, mais la phrase lève toute hésitation : « Quelle est la date de l'Ascension cette année ? » (la fête) ; « Combien d'heures faut-il pour faire l'ascension du Mont Blanc ? » (la montagne).",
            "Le **contexte linguistique** (la phrase) suffit donc, d'ordinaire, à choisir le sens ; la section suivante traite du second niveau de contexte, l'ambiance.",
          ],
        },
        {
          b: "rem",
          titre: "Des tests pour la polysémie",
          t: "Les linguistes ont cherché des tests : on regarde par exemple si le mot peut porter deux sens à la fois dans une même phrase (le zeugme), ce qui est étrange quand les sens sont séparés (« Il a pris le train et une décision »). Ces tests ne tranchent pas tous les cas ; ils montrent que la limite est graduelle.",
        },
        { b: "h", t: "Le regard du logicien arabe" },
        {
          b: "p",
          t: "Le chapitre « Concept et jugement » de la logique « La logique arabe classique (manṭiq) » traite des rapports du mot au sens avec d'autres termes. Le **mushtarak** (homonyme) y est un mot posé dès l'origine pour **chacun** de plusieurs sens sans lien (*ʿayn* : l'œil, la source) : c'est l'homonymie au sens strict. Les cas que le linguiste range sous la **polysémie** se retrouvent, à peu près, dans le **majāz** (sens figuré, lié au sens premier et signalé par un indice) et dans le **manqūl** (transféré : un premier sens délaissé au profit d'un second). Le chapitre « Les cinq arts » étend l'« équivoque lexicale » (*al-mushtarak al-lafẓī*) à l'un et à l'autre, parce que l'un et l'autre peuvent faire glisser un raisonnement d'un sens à un autre.",
        },
        {
          b: "rem",
          titre: "Ce que chaque tradition ajoute",
          t: "Le manṭiq classe les mots selon la **manière dont le sens a été posé** (par l'imposition d'origine, par l'usage, par un rapport) et selon les conséquences pour le raisonnement. Dauzat les classe selon l'**histoire** du mot. Les deux approches se complètent : l'une dit ce qui menace la validité d'un argument, l'autre dit comment les sens se séparent.",
        },
        {
          b: "retenir",
          t: [
            "Un mot ne correspond pas à une idée et à une seule : le mot varie de forme, l'idée de contexte.",
            "Polysémie : un mot, plusieurs sens liés ; homonymie : deux mots de même forme, sans lien. La frontière est historique et mouvante (*banc*/*banque*, *voler*).",
            "Le contexte (la phrase) lève d'ordinaire l'ambiguïté (*ascension*).",
            "*Mushtarak* = homonymie stricte ; la polysémie du linguiste recouvre en gros *majāz* et *manqūl*.",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 4
    {
      id: "contexte",
      titre: "Contexte, ambiance, synonymie",
      blocs: [
        { b: "h", t: "Deux niveaux de contexte" },
        {
          b: "p",
          t: "Dauzat distingue deux étages. La **phrase** fixe d'abord le sens des mots ; mais la phrase elle-même est enveloppée dans une **ambiance**, c'est-à-dire un milieu naturel ou social, un sujet de conversation, des interlocuteurs. L'ambiance suffit à fixer les idées quand la phrase manque : au début d'une conversation, ou pour un auditeur qui arrive. Le mot *ascension*, affiché à la porte d'une église, évoque une idée aussi précise, quoique différente, que le même mot entendu en montagne dans un groupe d'alpinistes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le contexte linguistique (cotexte)", t: "Les autres mots de la phrase et du texte. C'est ce que la linguistique appelle aujourd'hui le **cotexte**. John Firth (1957) en a donné la formule : on reconnaît un mot aux mots qui l'accompagnent." },
            { titre: "La situation", t: "Le lieu, le moment, les interlocuteurs, ce dont on parle. Elle fait partie du sens de ce qu'on dit, et elle prépare l'étude des expressions qui renvoient à la situation de parole (*je*, *ici*, *maintenant*)." },
          ],
        },
        {
          b: "rem",
          titre: "Où voir la suite",
          t: "Les expressions qui dépendent du contexte (indexicaux) et la manière dont David Kaplan en rend compte sont traitées dans le chapitre « Sens, référence, vérité et signification » ; la manière dont le contexte permet de dire plus que ce qu'on dit (implicature, Grice) dans le chapitre « Actes de langage, implicature et communication » ; l'idée que le sens se mesure à l'emploi, dans le chapitre « Définir, nommer, employer les mots ».",
        },
        { b: "h", t: "Le sens selon le milieu" },
        {
          b: "p",
          t: "Dauzat remarque que les mots **se spécialisent** selon le milieu social. Un mot qui a plusieurs sens dans la langue générale s'associe plus étroitement à l'un d'eux pour tel individu ou tel groupe, selon la profession, le genre de vie, les habitudes. Lancé à brûle-pourpoint, le mot *reprise* évoque une tout autre idée selon la personne. C'est le germe des **langues spéciales**, traitées dans le chapitre « Analogie, formation des mots et emprunts (linguistique) ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Au théâtre", t: "Une reprise est la remise à l'affiche d'une pièce déjà jouée." },
            { titre: "À l'escrime", t: "Une reprise est une attaque renouvelée immédiatement après une première action." },
            { titre: "Chez le notaire", t: "Une reprise est ce qu'un époux reprend de ses apports au moment de la liquidation d'un régime matrimonial." },
            { titre: "À la Bourse", t: "Une reprise des cours est un redressement après une baisse." },
            { titre: "En couture", t: "Une reprise est un raccommodage fait à l'aiguille." },
          ],
        },
        {
          b: "p",
          t: "Le même effet joue entre époques : pour un homme du XVIIe siècle, les mots *enfer* et *royauté* avaient, par l'ensemble des idées qu'ils éveillaient, une autre valeur que pour nous. Cette idée est développée plus loin, dans la section sur la valeur évolutive des mots.",
        },
        { b: "h", t: "Le sens et l'émotion" },
        {
          b: "p",
          t: "La **valeur** d'un mot varie aussi avec l'état affectif. Dauzat compare les querelleurs et les diplomates. Sous l'effet de la colère, les images jaillissent et les métaphores se précipitent, dans la recherche d'une expression forte, violente, qui frappe l'adversaire : gens du peuple qui se jettent à la tête des noms d'animaux, de métiers infâmants ou de personnes tarées, détournés de leur sens. Les **injures** se forment ainsi. À l'autre pôle, les diplomates en conférence pèsent la valeur de chaque terme et le jaugent sous toutes ses faces. La même expression (« un bon lit », « une source fraîche ») n'a pas la même valeur en temps normal, en hiver ou au retour d'une ascension estivale.",
        },
        {
          b: "def",
          titre: "connotation (sens émotif)",
          t: "Dans le vocabulaire moderne, la **dénotation** d'un mot est ce qu'il désigne ; sa **connotation** est ce qu'il suggère en plus (valeurs, émotions, registre, appartenance sociale). Ce que Dauzat appelle la valeur affective d'un mot est une connotation : *chien* et *cabot* désignent le même animal, mais pas avec la même tonalité.",
        },
        {
          b: "ex",
          titre: "Un mot ordinaire devenu insulte : rāʿinā",
          t: [
            "Le Coran offre un cas où la connotation décide d'un usage. Il est dit aux croyants :",
            "« يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تَقُولُوا۟ رَٰعِنَا وَقُولُوا۟ ٱنظُرْنَا وَٱسْمَعُوا۟ وَلِلْكَٰفِرِينَ عَذَابٌ أَلِيمٌ » (Coran 2:104). Traduction : « Ô vous qui croyez ! Ne dites pas : *Rāʿinā*, mais dites : *Unẓurnā*, et écoutez. Et pour les mécréants, un châtiment douloureux. »",
            "Les exégètes expliquent que *rāʿinā* signifie « prends garde à nous, regarde-nous » et que le mot, innocent par son sens, prêtait à un jeu de mots blessant dans la bouche de ceux qui voulaient se moquer (ils divergent sur l'insulte exacte visée). Le verset recommande un terme équivalent par le sens, mais sans l'équivoque : *unẓurnā*, « attends-nous, regarde-nous ». Le sens de dictionnaire ne change pas ; la **valeur** du mot en situation, si.",
          ],
        },
        { b: "h", t: "Y a-t-il des synonymes parfaits ?" },
        {
          b: "def",
          titre: "synonymes",
          t: "Deux mots sont **synonymes** quand ils expriment la même idée. Ils sont **parfaitement synonymes** s'ils sont substituables dans tous les contextes sans rien changer : ni au sens, ni à la tonalité. Cette définition rappelle le critère de substitution de Leibniz, *salva veritate*, dont le chapitre « L'identité et le dénombrement » de la logique « Logique des prédicats » reprend la logique ; la définition du manṭiq (*murādif*) est donnée dans « Concept et jugement ».",
        },
        {
          b: "liste",
          num: true,
          items: [
            "On dit souvent que dans aucune langue il n'y a de synonymes parfaits (thèse reçue).",
            "Cette affirmation n'est exacte que pour le langage d'un **individu** déterminé : de sang-froid, il donne un sens assez précis à chaque mot (réponse de Dauzat).",
            "Mais la valeur des synonymes **varie d'un individu à l'autre**, et les différences que les grammairiens leur assignent sont souvent artificielles, surtout quand des mots de sources différentes sont tombés pêle-mêle dans un déversoir commun (observation de Dauzat).",
            "Donc la synonymie parfaite est un fait d'**usage collectif**, non de la langue d'un individu (conclusion).",
          ],
        },
        {
          b: "ex",
          titre: "Péninsule et presqu'île",
          t: "*Péninsule*, mot savant, et *presqu'île*, mot populaire, ont **exactement le même sens étymologique** (« presque île » en latin comme en français). C'est l'usage qui décide de leur emploi, et il varie selon les habitudes, la culture, la recherche ou l'aversion du terme technique. Michel Bréal avait proposé une loi pour de tels cas, la répartition des sens entre mots voisins : voir le chapitre « Linguistique : naissance et courants (Dauzat) ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Parler et causer", t: "*Parler* vient du latin populaire *parabolare*, « dire une parabole ». *Causer* vient du latin *causari*, « alléguer ». Histoires différentes, mais synonymie complète aujourd'hui dans « parler à quelqu'un » et « causer avec (populaire : à) quelqu'un »." },
            { titre: "Visage et figure", t: "*Visage* garde le sens ancien (ce qu'on voit, l'aspect) ; *figure* a d'abord eu un sens géométrique (forme). Dans « se laver le visage / la figure », on ne sent aucune différence." },
            { titre: "Lorgnon et binocle", t: "*Lorgnon* (pour lorgner) et *binocle* (pour les deux yeux) : même objet, même emploi. Seule la préférence sociale varie : *binocle* semble faire reculer *lorgnon*." },
            { titre: "Les expressions figées", t: "Dauzat observe que *visage* est devenu archaïque, que *causer* l'emporte dans le langage populaire, mais qu'une expression toute faite comme « visage de bois » n'admet aucun substitut." },
          ],
        },
        {
          b: "histoire",
          titre: "Une dispute arabe sur la synonymie",
          t: "Les philologues arabes ont discuté la même question. On rapporte (par exemple dans *al-Muzhir* d'al-Suyūṭī, mort en 911/1505) une dispute célèbre à la cour de Sayf al-Dawla, à Alep : Ibn Khālawayh disait connaître de nombreux noms de l'épée, et Abū ʿAlī al-Fārisī lui répondit qu'il n'en connaissait qu'un, *sayf*, les autres étant des qualificatifs. C'est la même thèse que celle des « différences que les grammairiens assignent » : un nom donne la chose, les autres en soulignent un aspect.",
        },
        {
          b: "rem",
          titre: "Ce qu'on en dit depuis",
          t: "Les spécialistes de sémantique lexicale parlent aujourd'hui de **quasi-synonymie** : deux mots qui se substituent dans certains emplois sans jamais coïncider dans tous (registre, fréquence, collocations). Quine, dans « Deux dogmes de l'empirisme » (1951), a de plus contesté qu'on puisse définir la synonymie sans cercle ; voir le chapitre « Sens, référence, vérité et signification ».",
        },
        {
          b: "retenir",
          t: [
            "Le sens se fixe à deux étages : la phrase (cotexte) puis l'ambiance (situation).",
            "Les mots se spécialisent selon le milieu social (*reprise*) ; c'est le germe des langues spéciales.",
            "La valeur d'un mot varie avec l'émotion (injures) ; la connotation peut décider d'un usage (*rāʿinā*, Coran 2:104).",
            "Pas de synonymes parfaits pour un même individu, mais des synonymes complets dans l'usage collectif, malgré des histoires différentes (*parler*/*causer*).",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 5
    {
      id: "intraduisible",
      titre: "Intraduisibilité",
      blocs: [
        {
          b: "p",
          t: "Si un mot évoque un faisceau d'idées qui lui est propre, que devient la traduction ? Dauzat répond que d'une langue à l'autre il n'y a pas d'**équivalence** entre les moyens d'expression, et qu'une traduction rigoureusement exacte, d'une conversation comme d'une œuvre littéraire, ne saurait se concevoir.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Chaque mot évoque un **faisceau** d'idées et d'associations, propre à sa langue (observation).",
            "Deux mots de langues différentes ont des faisceaux qui se **chevauchent** sans coïncider : l'évocation d'une idée entraîne celle de sa voisine, qui n'est pas la même selon l'idiome (observation).",
            "Donc toute traduction **altère** le concept, de façon insensible peut-être, mais certaine (conclusion).",
          ],
        },
        {
          b: "p",
          t: "Dauzat prévient l'objection évidente : la traduction suffit à la communication pratique. L'altération est « insensible peut-être », mais « certaine ». Il en tire, en fin de développement, la thèse déjà posée au début du chapitre : le langage ne réalise pas la transmission exacte de la pensée, même entre deux locuteurs de langues différentes ; la traduction n'en est que le cas extrême.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sapere", t: "Le latin *sapere* signifiait « avoir de la saveur » et « savoir ». Un Latin qui disait *sapere* au sens de savoir pouvait-il faire complètement abstraction de la saveur ? Le français *savoir*, lui, est purement abstrait." },
            { titre: "To spend the holidays", t: "L'anglais *to spend the holidays* dit « passer les vacances » : le résultat est le même, mais l'image évoquée est celle de la dépense (le latin *dispendere*, « peser, payer »), non celle du passage." },
          ],
        },
        {
          b: "rem",
          titre: "Les exemples de Dauzat, de près",
          t: "Ces exemples demandent de la prudence. L'anglais comme le français font aussi du temps une dépense (*dépenser son temps*, *to spend time*) ; la différence est dans l'emploi courant, non dans une image absente de l'une des langues. Et les langues qui font de « goût » et de « savoir » un même mot ne sont pas rares : la parenté du latin *sapere* avec *saveur*, *sage* et *savoir* reste sensible en français. L'argument de Dauzat est donc exact sur le principe (les évocations diffèrent) et fragile dans ces cas précis.",
        },
        { b: "h", t: "Dauzat, Quine, Humboldt : trois thèses à ne pas confondre" },
        {
          b: "cartes",
          items: [
            { titre: "Dauzat : altération (1912)", t: "Les faisceaux d'associations diffèrent d'une langue à l'autre ; la traduction exacte est impossible, mais l'altération est faible. C'est une thèse psychologique sur l'évocation." },
            { titre: "Humboldt, Sapir, Whorf", t: "Wilhelm von Humboldt (*Über die Verschiedenheit des menschlichen Sprachbaues*, 1836) voit dans chaque langue une manière propre de se représenter le monde ; Sapir et Whorf en tirent la relativité linguistique." },
            { titre: "Quine : indétermination (1960)", t: "Dans *Word and Object*, Quine soutient que plusieurs manuels de traduction incompatibles peuvent s'accorder avec tout le comportement observable. La thèse porte sur le fondement empirique de la traduction, non sur des associations." },
          ],
        },
        {
          b: "piege",
          titre: "Ne rapproche pas trop vite",
          t: "L'élément qui rapproche Dauzat de Quine a raison sur un point (aucune des deux thèses n'admet de traduction parfaite) mais gomme une différence : Dauzat décrit un écart d'évocation, qui laisse la traduction possible et utile ; Quine soutient qu'il n'y a pas de fait qui départage deux traductions concurrentes. Le chapitre « Langage, pensée, cognition et traduction » traite ces positions, et le *Vocabulaire européen des philosophies : dictionnaire des intraduisibles* de Barbara Cassin (2004) en offre un inventaire par mots.",
        },
        {
          b: "rem",
          titre: "La tradition islamique : traduire les sens",
          t: "Les juristes et les exégètes parlent de **traduction des sens** du Coran (*tarjamat maʿānī al-Qurʾān*) plutôt que de traduction du Coran. L'une des raisons invoquées rejoint l'intuition de Dauzat : les mots arabes portent un faisceau de sens et d'évocations qu'un mot d'une autre langue ne recouvre pas exactement, de sorte qu'une traduction fixe un choix d'interprétation. Le chapitre « Langage, pensée, cognition et traduction » traite de la traduction elle-même.",
        },
        {
          b: "retenir",
          t: [
            "Chaque mot évoque un faisceau d'associations propre à sa langue ; deux faisceaux se chevauchent sans coïncider.",
            "Toute traduction altère un peu le concept : le langage reste le moins imparfait des instruments, non un transmetteur exact.",
            "Ne confonds pas l'écart d'évocation de Dauzat, la relativité linguistique de Humboldt et l'indétermination de Quine.",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 6
    {
      id: "usure",
      titre: "Usure, métaphore, métonymie",
      blocs: [
        { b: "h", t: "Trois manières de classer les changements de sens" },
        {
          b: "p",
          t: "Dauzat passe maintenant du sens d'un mot **à un moment donné** à son **changement** au fil du temps. Il commence par un état de la recherche : les changements de sens ont des causes psychologiques, sociales et formelles, et trois approches se partagent le terrain.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'approche logique : Darmesteter", t: "Arsène Darmesteter, *La Vie des mots étudiée dans leurs significations* (1887), classe les changements de sens selon la logique : métaphore, figures de grammaire, variations d'extension et de compréhension. Dauzat juge la méthode simpliste." },
            { titre: "L'approche psychologique : Wundt", t: "Wilhelm Wundt, dans *Die Sprache* (1900), s'en tient au terrain psychique, précise la valeur des métaphores et le jeu des associations et des aperceptions." },
            { titre: "L'approche sociale : Bréal, Meillet", t: "Michel Bréal (1832-1915), qui a créé le mot *sémantique* en 1883 et l'a mis en titre d'un *Essai* (1897), dégage les causes psychologiques et sociales négligées avant lui. Meillet les prolonge dans « Comment les mots changent de sens » (*L'Année sociologique*, 1904-1905)." },
          ],
        },
        {
          b: "def",
          titre: "rayonnement, enchaînement",
          t: [
            "Darmesteter décrit deux modes de changement. Dans le **rayonnement**, un mot développe plusieurs sens à partir d'un centre commun (*tête* : partie du corps, chef, tête de lit, tête d'épingle). Dans l'**enchaînement**, un sens mène au suivant, et celui-ci au troisième, sans lien direct entre le premier et le dernier (A → B → C).",
            "Dauzat les juge exacts, à condition de les ramener à leur juste valeur : ce sont des **résultats**, non des **causes**. On décrit comment les sens se rangent, non pourquoi ils changent.",
          ],
        },
        {
          b: "ex",
          titre: "Bureau : un enchaînement",
          t: "*Bureau* a d'abord désigné une étoffe grossière (*bure*), puis la table recouverte de cette étoffe, puis la pièce où se trouve la table, puis le service administratif logé dans la pièce. Chaque sens se rattache au précédent, mais le premier et le dernier n'ont plus rien de commun : un enchaînement. Cet exemple montre aussi comment la polysémie glisse vers l'homonymie : la chaîne est cassée, et plus personne ne rapproche l'étoffe du ministère.",
        },
        { b: "h", t: "L'usure des images" },
        {
          b: "liste",
          num: true,
          items: [
            "Le relief des mots s'efface peu à peu, comme celui des pièces de monnaie qui passent de main en main : une métaphore s'**use** par l'habitude (observation).",
            "La langue recherche alors, sans le savoir, des termes plus évocateurs, et recourt à la métaphore, aux restrictions et aux extensions de sens (hypothèse).",
            "Donc la langue se **renouvelle** sans cesse : les images neuves remplacent les images usées (conclusion).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Testa pour caput", t: "Le latin vulgaire a remplacé *caput* par *testa*, qui signifiait « pot » : de là le français *tête*. Quand l'image de *tête* s'est elle-même usée, le peuple a recouru à *boule*, *poire*, *fiole*, *citron*." },
            { titre: "Aversion pour les mots savants", t: "Les mots savants (*aérostat*, *télégramme*) n'ont aucune valeur évocatrice pour le peuple, qui cherche à les remplacer par des créations métaphoriques : *ballon*, *dépêche*." },
          ],
        },
        {
          b: "piege",
          titre: "La métaphore morte : trois positions",
          t: "Chez Dauzat, la métaphore usée disparaît et une autre la remplace. Emerson disait que le langage est de la « poésie fossile » (*The Poet*, 1844), mais Dauzat avertit qu'à l'analyse on trouve souvent, au lieu d'une métaphore, des usages sociaux précis. Nietzsche, dans *Vérité et mensonge au sens extra-moral* (1873), compare les vérités à des métaphores usées dont on a oublié l'origine ; Jacques Derrida, dans « La mythologie blanche » (1971), objecte que la distinction entre métaphore vive et morte repose sur un partage douteux de l'image et du concept ; Lakoff et Johnson (*Metaphors We Live By*, 1980) soutiennent que les métaphores courantes (*dépenser son temps*, *perdre du temps*) ne meurent pas : elles continuent de structurer la pensée. Pour le débat philosophique, voir le chapitre « Métaphore, exemple et rhétorique de la philosophie ».",
        },
        {
          b: "rem",
          titre: "Des étymologies pittoresques à ne pas croire sans examen",
          t: "Dauzat prévient contre la tentation de voir partout des images : le pittoresque n'existe souvent que pour l'interprète moderne. À l'origine, on se trouve face à des usages sociaux précis. *Rival* vient du latin *rivalis*, qui s'est dit de ceux qui se partageaient un cours d'eau (*rivus*) et s'en disputaient l'usage ; *arriver* signifiait d'abord « toucher la rive » (latin populaire *arripare*, de *ripa*) ; *apaiser* son créancier a donné *payer* (latin *pacare*). Pour *salaire*, l'explication traditionnelle par le sel donné aux soldats, que Dauzat reprend d'après l'Antiquité, est contestée : traite-la comme une hypothèse. *Niais* a d'abord désigné un faucon pris au nid, puis tout oiseau sorti du nid, puis un homme sans expérience.",
        },
        { b: "h", t: "Usure par le haut : l'inflation expressive" },
        {
          b: "p",
          t: "Les langues modernes éprouvent surtout le besoin de **renforcer** le sens des mots, par une surenchère sans fin. Dauzat cite le journalisme, en quête de termes plus vigoureux pour frapper le lecteur : la collision de trains la plus tragique, qui était un *accident de chemin de fer*, est devenue une *catastrophe* ; les *orages* sont devenus des *cyclones* ; les *malfaiteurs* sont devenus des *apaches*.",
        },
        {
          b: "rem",
          titre: "Le cycle des intensifs",
          t: "La surenchère affaiblit les mots forts, qu'il faut alors renforcer : *étonner* a signifié frapper de la foudre (latin *extonare*), *ennui* vient d'un mot qui disait la haine (latin *inodiare*), et *formidable* a d'abord voulu dire « qui fait peur » avant d'être un simple compliment. Les mots d'aujourd'hui (*génial*, *terrible*) suivent le même chemin.",
        },
        { b: "h", t: "La survie des mots : locutions figées et mots-outils" },
        {
          b: "def",
          titre: "cristallisation",
          t: "Les mots vaincus par des concurrents plus heureux s'embusquent souvent dans des **locutions figées** avant de disparaître : ils s'y **cristallisent**. Ainsi *vaux* (pluriel de *val*) n'existe plus que dans *par monts et par vaux* ; on n'emploie plus *rouelle* au sens de « petite roue », mais on garde la *rouelle de veau* ; l'argot dit *battre l'antif* (mendier) sans savoir que *antif*, de *antique*, a signifié « église », puis « parvis d'église ».",
        },
        {
          b: "p",
          t: "D'autres mots, en s'usant, perdent leur sens plein et deviennent des **outils grammaticaux** : pronoms, adverbes, préfixes, suffixes. Le français *on* vient du latin *homo*, « homme », comme l'allemand *man*. Ce processus a un nom depuis Meillet, la **grammaticalisation**, présentée dans le chapitre « Linguistique : naissance et courants (Dauzat) ».",
        },
        { b: "h", t: "Métonymie, synecdoque, ellipse" },
        {
          b: "p",
          t: "Dauzat range à part les changements que les grammairiens appellent **métonymie** et **synecdoque** : ils aboutissent à des **extensions** ou à des **restrictions** du sens primitif, d'après des rapports de contiguïté, de causalité, de contenant à contenu, de la partie au tout. Dans tous les cas, c'est l'association étroite entre deux idées qui provoque le changement.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Métonymie : le contenant pour le contenu", t: "*Boire un verre* : on boit le contenu du verre." },
            { titre: "Synecdoque : la partie pour le tout", t: "*Drapeau* a d'abord désigné un morceau de drap, une partie de l'étendard, avant de désigner l'étendard entier." },
            { titre: "Métonymie : l'effet pour la cause", t: "*Refroidir*, en argot, a pris le sens de tuer : le résultat du meurtre, le corps qui refroidit, désigne l'acte." },
            { titre: "Ellipse", t: "Une expression composée se raccourcit : *papier journal* → *journal* ; *dépêche télégraphique* → *dépêche* ; *bâtiment de mer* → *bâtiment* ; *une automobile de douze chevaux* → *une douze-chevaux*. L'ellipse efface un terme au profit de l'autre, sans loi simple (c'est tantôt le déterminé, tantôt le déterminant qui reste)." },
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Extension", t: "Un sens étroit devient large : *arriver* (toucher la rive) s'applique à tout lieu atteint." },
            { titre: "Restriction", t: "Un sens large devient étroit : *viande* a désigné toute nourriture, avant de désigner la chair des animaux." },
            { titre: "Amélioration", t: "Un mot gagne en valeur : *chevalier* est passé du cavalier au noble." },
            { titre: "Dégradation", t: "Un mot perd en valeur : *vilain* (habitant d'une villa, paysan) est passé au sens de laid et de méchant." },
          ],
        },
        {
          b: "rem",
          titre: "Majāz et naql",
          t: "La tradition arabe de la logique et du droit classe le passage d'un sens à l'autre sous les noms de **majāz** (figuré, lié au sens premier par un rapport et un indice) et de **naql** (transfert d'usage) : voir le chapitre « Concept et jugement » de la logique « La logique arabe classique (manṭiq) ». Elle donne des catégories et des critères ; Dauzat ajoute ce qui y manque, l'**histoire** et les **causes** de ces changements, qu'on aborde dans la section suivante.",
        },
        {
          b: "retenir",
          t: [
            "Trois approches du changement de sens : logique (Darmesteter), psychologique (Wundt), sociale (Bréal, Meillet). Le rayonnement et l'enchaînement sont des résultats, non des causes.",
            "Les images s'usent et se renouvellent ; l'inflation expressive affaiblit les mots forts.",
            "Les mots disparus survivent dans des locutions figées (cristallisation) ou deviennent des outils grammaticaux.",
            "Métonymie, synecdoque et ellipse changent le sens par contiguïté ; extension, restriction, amélioration et dégradation sont les grandes directions.",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 7
    {
      id: "causes",
      titre: "Causes et rythme du changement de sens",
      blocs: [
        {
          b: "p",
          t: "Dauzat range les causes du changement de sens en trois familles : **psychologiques** (association d'idées, usure des images), **sociales** (les choses, les milieux, la pudeur, les idées) et **formelles** (la ressemblance des mots). La section précédente a traité les premières ; celle-ci traite surtout les deux autres, puis le rythme du changement.",
        },
        { b: "h", t: "Les choses et leurs noms : produits, inventeurs, circonstances" },
        {
          b: "p",
          t: "Les influences sociales sur le changement de sens sont multiples et complexes. La disparition ou la création d'objets a une répercussion directe sur les mots. Les produits sont très souvent désignés par leur **pays d'origine ou leur lieu de fabrication**, ou par leur **inventeur** ; une circonstance très particulière peut aussi attacher un nom à un objet.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Lieu d'origine", t: "*Pêche* vient du latin *persicum malum*, « pomme de Perse » ; *dinde* est une *poule d'Inde* (l'Inde étant ici les Indes occidentales, l'Amérique) ; *baïonnette* se rattache, selon l'explication courante, à Bayonne ; *calicot* à Calicut ; *champagne* et *cachemire* sont transparents." },
            { titre: "Inventeur ou parrain", t: "*Guillotine* vient du docteur Guillotin, qui a proposé le principe d'une exécution plus douce sans avoir conçu la machine (Dauzat le dit « créateur », ce qui est inexact) ; *eustache*, couteau populaire, du coutelier Eustache Dubois, selon l'explication traditionnelle." },
            { titre: "Circonstance", t: "*Silhouette* vient d'Étienne de Silhouette, contrôleur général des finances en 1759, dont la faveur éphémère a fait baptiser ainsi les portraits d'ombres alors à la mode ; *poubelle*, du préfet de la Seine Eugène Poubelle, dont un arrêté de 1883 a imposé les récipients pour les ordures ménagères." },
            { titre: "Usage local", t: "À Lyon, des tramways sont appelés *buffalos* : les premières voitures conduisaient à une exhibition de Buffalo Bill. À Paris, dans le vingtième arrondissement, des tramways à plots (sujets à de nombreux accidents) sont devenus des *ploteurs*, nom resté après la disparition des plots. Les *baladeuses*, voitures à claire-voie, ont donné leur nom à toutes les voitures de ce genre." },
          ],
        },
        {
          b: "p",
          t: "Dans les cas locaux, une création, dans une langue d'une vaste extension, peut être limitée à une ville, un quartier, une famille. Le mot, qui vient souvent avec l'objet, disparaît avec lui s'il n'a pas pris profondément racine et poussé d'autres sens dans la langue.",
        },
        { b: "h", t: "Disparition, tabou et euphémisme" },
        {
          b: "def",
          titre: "tabou, euphémisme",
          t: [
            "Un terme est **tabou** quand sa prononciation est interdite ou réservée. Dauzat rappelle que dans les langues anciennes ou « primitives », les termes sacrés ont été vite éliminés de la langue générale et cantonnés dans le langage des prêtres ou des initiés. À l'inverse, les mots qui expriment des idées basses ou répugnantes **s'avilissent**.",
            "L'**euphémisme** (du grec *eu*, « bien », et *phēmi*, « dire ») est un mot atténué mis à la place d'un mot choquant. Dauzat cite l'anglais *inexpressibles* (« les inexprimables ») pour *pantalon*, et le français *lavement*, qui a remplacé *clystère*.",
          ],
        },
        {
          b: "p",
          t: "Mais l'euphémisme s'use à son tour : le mot qui remplace le mot choquant est contaminé par l'idée qu'il désigne et doit être remplacé. Dauzat note que *lavement* est lui-même menacé, depuis que le sens de remède lui est exclusivement attaché, et demande combien de mots on a employés, depuis moins de deux siècles, pour désigner les *water-closets*. Ce cycle porte un nom en anglais, **euphemism treadmill** (« tapis roulant de l'euphémisme »), popularisé par Steven Pinker.",
        },
        {
          b: "ex",
          titre: "Un euphémisme dans le Coran : al-ghāʾiṭ et lāmastum",
          t: [
            "Les juristes et les exégètes notent que le Coran use d'allusion (*kināya*) pour des sujets intimes. Dans le verset sur les ablutions sèches :",
            "« يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تَقْرَبُوا۟ ٱلصَّلَوٰةَ وَأَنتُمْ سُكَٰرَىٰ حَتَّىٰ تَعْلَمُوا۟ مَا تَقُولُونَ وَلَا جُنُبًا إِلَّا عَابِرِى سَبِيلٍ حَتَّىٰ تَغْتَسِلُوا۟ وَإِن كُنتُم مَّرْضَىٰٓ أَوْ عَلَىٰ سَفَرٍ أَوْ جَآءَ أَحَدٌ مِّنكُم مِّنَ ٱلْغَآئِطِ أَوْ لَٰمَسْتُمُ ٱلنِّسَآءَ فَلَمْ تَجِدُوا۟ مَآءً فَتَيَمَّمُوا۟ صَعِيدًا طَيِّبًا فَٱمْسَحُوا۟ بِوُجُوهِكُمْ وَأَيْدِيكُمْ إِنَّ ٱللَّهَ كَانَ عَفُوًّا غَفُورًا » (Coran 4:43). Traduction : « Ô vous qui croyez ! N'approchez pas de la prière quand vous êtes ivres, jusqu'à ce que vous sachiez ce que vous dites, ni en état d'impureté majeure (sauf si vous êtes en chemin), jusqu'à ce que vous vous soyez lavés. Et si vous êtes malades ou en voyage, ou si l'un de vous revient du lieu bas, ou si vous avez touché les femmes, et que vous ne trouvez pas d'eau, alors recourez à une terre pure et passez-en sur vos visages et vos mains. Certes, Dieu est Indulgent et Pardonneur. »",
            "*Al-ghāʾiṭ* désigne à l'origine un terrain bas, en contrebas : par euphémisme, le lieu où l'on se soulage. *Lāmastum* (« vous avez touché ») est entendu par une partie des commentateurs et des juristes comme une allusion aux rapports conjugaux (c'est la lecture qu'on rapporte d'Ibn ʿAbbās et que suivent les hanafites), tandis que d'autres (les shāfiʿites) y voient aussi le simple contact, avec des conséquences juridiques différentes. Le débat rappelle que le sens d'un euphémisme se joue entre la lettre et l'intention.",
          ],
        },
        {
          b: "rem",
          titre: "Une généralisation à écarter",
          t: "Dauzat ajoute que les peuples méridionaux sont moins pudiques que les autres. Cette généralisation n'est pas étayée : les tabous varient d'une société à l'autre et d'un sujet à l'autre, non selon la latitude. On ne la retient pas.",
        },
        { b: "h", t: "Les idées évoluent plus vite que les mots" },
        {
          b: "def",
          titre: "valeur évocatrice d'un mot",
          t: [
            "La **valeur** d'un mot, selon Dauzat, se mesure à l'**ensemble des idées associées** qu'il éveille, au-delà de son sens théorique. Un même terme garde son sens de dictionnaire et perd sa valeur évocatrice, parce que les idées évoluent plus vite que les mots, et plus vite que jadis dans les sociétés modernes.",
            "*Royauté* évoquait, pour un homme de l'ancien régime, tout un ensemble d'institutions vivantes, de traditions et de sentiments de vénération qui nous sont étrangers ; pour nous, c'est l'étiquette incolore d'une idée abstraite. *Enfer*, chez des dévots fervents, éveillait un cortège de tourments que même les croyants d'aujourd'hui ne se représentent plus sous le même aspect.",
          ],
        },
        {
          b: "ex",
          titre: "Géhenne et gêne",
          t: "Dauzat voit dans l'affaiblissement de la *géhenne* éternelle, devenue la simple *gêne*, un cas significatif. *Géhenne* vient du latin chrétien *gehenna*, de l'hébreu *gē-hinnōm* (la vallée de Hinnom, près de Jérusalem, associée au lieu du châtiment) ; l'ancien français *gehine* signifiait « torture, aveu arraché par la torture », d'où le sens affaibli de *gêne* (contrainte, malaise).",
        },
        {
          b: "rem",
          titre: "Traduire les termes religieux",
          t: "Cette thèse touche la traduction de concepts religieux. Traduire *jahannam* par *enfer* donne le sens de lieu de châtiment, mais la charge évocatrice du mot français n'est pas celle qu'a le mot arabe pour un lecteur du Coran : *enfer* vient du latin *infernus*, « d'en bas », tandis que *jahannam* est généralement rapproché, comme *géhenne*, de l'hébreu *gē-hinnōm*. De même *mulk* se rend par *royauté* ou par *souveraineté* selon le contexte, avec des évocations différentes. Un traducteur ou un commentateur doit donc, selon la remarque de Dauzat, mesurer la valeur du mot en plus de son sens. Voir aussi le chapitre « Langage, pensée, cognition et traduction ».",
        },
        { b: "h", t: "Les mêmes images, inventées séparément" },
        {
          b: "p",
          t: "Dauzat observe que certaines associations d'idées se reproduisent indépendamment des époques et des milieux sociaux. C'est une **polygenèse** : la même image est trouvée séparément par des locuteurs qui ne se sont pas copiés.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La jupe-cloche", t: "Quand les couturiers parisiens ont lancé la jupe-cloche, ils ne savaient pas que le bas latin avait nommé *cloche* un vêtement féminin et que l'argot espagnol du XVIIe siècle appelait la jupe *campana* (« cloche »), d'après Dauzat." },
            { titre: "Les mois de l'argot piémontais", t: "Les noms de mois de l'argot piémontais (« mois de la neige », « de la verdure », « de la vendange ») recourent aux mêmes images que le calendrier révolutionnaire (*nivôse*, *germinal*, *vendémiaire*), à ceci près que Fabre d'Églantine parlait latin. La valeur d'une dénomination varie avec le climat : le mois de la vendange est septembre en argot piémontais." },
          ],
        },
        {
          b: "piege",
          titre: "Un exemple mal choisi : le jour du soleil",
          t: "Dauzat donne comme invention indépendante l'argot qui nomme le dimanche « jour du soleil », comme l'allemand *Sonntag* et l'anglais *Sunday*. Or ces deux noms germaniques sont des **calques** du latin *dies solis* : on n'a pas une invention séparée, mais une transmission d'un modèle commun. Le français *dimanche*, lui, vient de *dies dominica*, « jour du Seigneur ». Avant de parler de polygenèse, il faut écarter la parenté et l'emprunt ; voir le chapitre « Analogie, formation des mots et emprunts (linguistique) ».",
        },
        { b: "h", t: "La discontinuité de la transmission" },
        {
          b: "liste",
          num: true,
          items: [
            "Dans la transmission de la parole d'une génération à l'autre, certaines évolutions se précipitent (observation de Dauzat).",
            "Les enfants ne retiennent que le ou les sens les plus fréquemment entendus (observation).",
            "Donc un mot perd ses sens accessoires, et son sens principal, qui est conservé, se **précise** et peut se durcir (conclusion, d'après Meillet).",
          ],
        },
        {
          b: "ex",
          titre: "Saoul : de « rassasié » à « ivre »",
          t: "*Saoul* a signifié « rassasié », et quand il s'appliquait à l'ivresse il gardait une nuance indulgente (celle de l'homme qui a trop bu). Quand l'enfant n'a plus retenu que le sens d'ivresse, le mot est devenu aussi précis et brutal que *ivre*. Le même phénomène se répète dans la langue populaire de Paris où, par un euphémisme analogue, l'adjectif *mûr* se substitue à *saoul* : chez les enfants, le mot n'éveille déjà plus l'image du fruit mûr qui se penche sur la branche.",
        },
        {
          b: "rem",
          titre: "Ce qu'on en pense depuis",
          t: "Depuis Hermann Paul (*Prinzipien der Sprachgeschichte*, 1880), on voit dans le passage d'une génération à l'autre un moment clé du changement. Les travaux de William Labov et d'autres ont nuancé : les adultes innovent aussi, et les changements en cours s'observent à tout âge. Les études quantitatives récentes (Hamilton, Leskovec et Jurafsky, 2016) montrent que les mots les plus fréquents changent de sens plus lentement et que les mots polysémiques changent plus vite.",
        },
        { b: "h", t: "La forme agit sur le sens" },
        {
          b: "p",
          t: "Un des facteurs les plus importants du changement de sens, longtemps négligé, est la **forme**, l'aspect phonique des mots. En vertu d'associations d'idées auditives, les mots s'apparentent par leur physionomie et se prêtent un mutuel appui. Chacun peut le constater chez les gens qui répètent des mots savants désignant des choses connues, mais isolés dans leur langage : sans le vouloir, ils cherchent à les rattacher à un mot connu pour les fixer en mémoire.",
        },
        {
          b: "def",
          titre: "étymologie populaire, contamination",
          t: [
            "L'**étymologie populaire** est le rapprochement spontané d'un mot rare, ou savant, avec un mot connu de forme voisine, au mépris du sens. Elle modifie la forme du mot ou son sens.",
            "La **contamination** (ou croisement) est la fusion de deux mots proches par la forme ou par le sens, qui donne un mot nouveau.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Laudanum → eau d'ânon", t: "L'ouvrier à qui l'on a dit *laudanum* a répété « de l'eau d'ânon » : la première syllabe a éveillé l'idée de l'eau." },
            { titre: "Hebdomadaire → hebdromadaire", t: "Lors des discussions sur la loi du repos hebdomadaire, le mot est devenu *hebdromadaire* dans la bouche du peuple, d'après *dromadaire*, en dépit du sens (on a même plaisanté sur le « repos des dromadaires »)." },
            { titre: "Vipère masculin", t: "Dans de nombreux patois, *vipère* est devenu masculin sous l'influence de *père*. Le suffixe seul peut aussi suffire : *carbonate*, popularisé pour le nettoyage, est devenu *carbonade*, comme *salade*, *panade*, *limonade*." },
            { titre: "Ouvrir, greve, Ghelfo", t: "*Ouvrir* résulte du croisement, en latin vulgaire, de *aperire* et de *cooperire* ; l'italien *greve* (lourd) d'un croisement entre *grave* et *lieve* ; *Ghelfo* doit son initiale à *Ghibellino*. Les contraires s'attirent comme les semblables : une idée évoque aussi bien l'idée contraire que l'idée voisine." },
          ],
        },
        {
          b: "p",
          t: "Dauzat décrit le mouvement inverse : dès que la phonétique éloigne deux termes apparentés au point de rendre leur lien de forme plus difficile à saisir, les **sens divergent**. Depuis que le changement de *u* en *f* a éloigné *vif* de *vive* (et de *vivre*), l'adjectif s'est peu à peu séparé du verbe par son sens, et des expressions comme « le mort saisit le vif » (maxime ancienne du droit de la succession), sont devenues incompréhensibles pour la majorité. De même *sage* et *savoir* remontent à une même racine latine (*sapere*), mais un traitement phonétique différent les a éloignés l'un de l'autre.",
        },
        {
          b: "rem",
          titre: "Saussure : rapports associatifs",
          t: "Ce rôle de la forme anticipe ce que Saussure appellera les **rapports associatifs** : un mot appelle dans l'esprit d'autres mots qui lui ressemblent par le son ou par le sens (*Cours de linguistique générale*, 1916). Le signe est arbitraire par rapport à la chose, mais il n'est pas isolé dans le système : voir le chapitre « Le langage et le signe ».",
        },
        { b: "h", t: "Le rythme du changement" },
        {
          b: "p",
          t: "Dauzat oppose le sort des sons et celui des sens. Les influences littéraires ralentissent et freinent l'évolution des sons et des formes grammaticales dans les langues modernes, mais elles sont impuissantes devant les changements de sens, qui vont au contraire **en s'accélérant** avec le développement de la civilisation : les mots s'usent et se renouvellent plus vite dans la vie contemporaine, et chacun peut le constater autour de soi, même chez un individu donné.",
        },
        {
          b: "retenir",
          t: [
            "Causes sociales : les choses (lieux d'origine, inventeurs, circonstances, usages locaux), la pudeur (tabou, euphémisme et son tapis roulant), les idées qui évoluent plus vite que les mots.",
            "La valeur d'un mot, c'est l'ensemble des idées associées : elle change sans que le sens de dictionnaire change (*enfer*, *royauté*, *géhenne* → *gêne*).",
            "La transmission aux enfants retient le sens le plus fréquent et durcit le sens principal (*saoul*).",
            "La forme agit sur le sens : étymologie populaire, contamination, divergence après divergence phonétique ; le rythme du changement de sens s'accélère.",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 8
    {
      id: "collisions",
      titre: "Collisions homonymiques et lexicologie",
      blocs: [
        { b: "h", t: "La thérapeutique verbale de Gilliéron" },
        {
          b: "def",
          titre: "collision homonymique",
          t: [
            "Il y a **collision** quand l'évolution phonétique fait aboutir deux mots à la **même forme**. Jules Gilliéron, fondateur de la géographie linguistique (voir le chapitre « Dialectes, familles de langues et étymologie (linguistique) »), a montré par ses cartes qu'une collision peut **tuer** l'un des deux mots.",
            "Il y a **attraction** quand deux mots de forme voisine s'influencent au lieu de s'exclure.",
          ],
        },
        {
          b: "ex",
          titre: "Le coq et le chat en Gascogne",
          t: [
            "D'après la phonétique des patois gascons, le latin *gallus* (« coq ») et *cattus* (« chat ») devaient aboutir au même mot *gat*. Le chat a gardé ce nom dans toute la région où l'homonymie se serait produite, tandis qu'on a eu recours, pour le coq, à d'autres termes, métaphores ou comparaisons (*vicaire*, *faisan*, etc.). *Gallus* a disparu parce qu'il était impossible de nommer par le même mot deux animaux domestiques aussi distincts que le coq et le chat.",
            "La condition tient aux **référents** : les deux animaux vivent dans la même cour, donc le même contexte ne suffirait pas à les séparer.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Attraction : le geai et le coq", t: "En Auvergne, *gallus* est devenu *dzo* ou *dzâou*, tandis que le geai se dit *dzè* ou *dzâï* ; par analogie de forme, ce dernier désigne aussi parfois le coq, et on précise le geai par « *dzè* de forêt ». Ici l'un des deux référents est sauvage, l'autre domestique : pas de gêne." },
            { titre: "Attraction : âne et hanneton", t: "Dans la même région, le latin *asinus* a abouti au nord à *ane* ou *ène*, au sud à *aze* ; le *hanneton* est devenu *ane* ou *ène* là où *âne* devient *ène*, forme qui n'est pas justifiée par la phonétique. Là où *âne* est *aze*, la forme des deux mots étant trop différente, l'attraction n'a pas eu lieu." },
          ],
        },
        {
          b: "rem",
          titre: "Ce qu'on en pense depuis",
          t: "L'œuvre de Gilliéron (*Pathologie et thérapeutique verbales*, 1915) a été critiquée sur deux points. D'une part, l'homonymie est souvent **tolérée** : le contexte et la situation suffisent à distinguer *pêcher* (le poisson) de *pécher* ou *vers*, *verre*, *ver*, *vert*. D'autre part, parler de « thérapeutique » prête à la langue une intention de se guérir : le vocabulaire est finaliste, alors que c'est l'usage des locuteurs, cas par cas, qui élimine un mot. Gilliéron reste cependant à l'origine d'une idée durable : les mots sont en concurrence, et la clarté de la communication pèse sur leur sort.",
        },
        {
          b: "p",
          t: "Pour le logicien, l'homonymie est aussi une **source d'équivoque dans le raisonnement** : un argument qui joue sur deux sens d'un même mot cesse d'être valide. Voir le chapitre « Les cinq arts » de la logique « La logique arabe classique (manṭiq) », sur l'équivoque (*ishtirāk*), et, pour la tradition grecque, le chapitre « L'Organon, la dialectique et les sophismes » de la logique « Syllogistique ».",
        },
        { b: "h", t: "L'analogie entre homonymes : de la harpe au violon" },
        {
          b: "p",
          t: "L'homonymie peut aussi **produire** du sens. L'ancien français avait deux mots *harpe* : l'un signifiait « griffe », l'autre désignait l'instrument de musique. De « griffe », l'argot des malfaiteurs a tiré le sens de « barreau de prison », et a appelé *pincer de la harpe* le fait d'être sous les verrous. Mais comme *harpe* signifiait aussi un instrument de musique, l'analogie de sens a produit *pincer de la guitare* ou *du violon*, et c'est ainsi que *violon* a pris le sens de « prison », parce que deux mots *harpe* se sont rencontrés jadis avec des sens différents.",
        },
        {
          b: "p",
          t: "Dauzat y voit un cas de **dérivation synonymique** : un sens étendu à tous les synonymes d'un mot. C'est ainsi que, dans l'argot, *nettoyer* a pris le sens de voler, puis *fourbir*, *polir*, etc.",
        },
        { b: "h", t: "Les mots trop courts" },
        {
          b: "p",
          t: "Par l'action des lois phonétiques, certaines langues, comme le français et l'anglais, tendent sans cesse à n'avoir plus que des **monosyllabes**. Les mots trop courts manquent d'individualité et créent de nombreux homonymes, qui gênent la langue. Elle réagit par la **dérivation**, la **composition** et les **emprunts** : c'est un équilibre entre l'usure phonétique et le besoin de se distinguer.",
        },
        {
          b: "ex",
          titre: "Des diminutifs pour remplacer des mots usés",
          t: "Le français dit *eau*, *au*, *aux*, *haut*, *os*, tous prononcés de la même façon ou presque : le monosyllabe est une source d'homonymes. On rappelle souvent, comme explication classique (discutée), que *oreille*, *soleil* et *abeille* viennent de diminutifs latins (*auricula*, *soliculus*, *apicula*) qui ont pris la place de mots devenus trop courts après l'usure phonétique.",
        },
        { b: "h", t: "Lexicologie : classer les mots" },
        {
          b: "def",
          titre: "lexicologie",
          t: [
            "Pour Dauzat, la **lexicologie** a pour but la constitution du **glossaire** d'une langue : la liste de ses mots, classée de façon systématique. Il constate qu'aucune classification complète de ce genre n'a encore été tentée pour aucune langue, sans doute à cause de l'énormité du travail, et que l'ordre alphabétique des dictionnaires n'est qu'un **expédient provisoire**, bien que les dictionnaires rendent de grands services.",
            "On distingue aujourd'hui la **lexicographie** (faire des dictionnaires) de la **lexicologie** (étudier le vocabulaire et sa structure).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Classer par le sens", t: "Le **philosophe** préfère classer les mots d'après leur sens. C'est difficile, mais préparé par les travaux sur la synonymie, qui ont plus de curiosité que d'esprit scientifique. On appelle cette démarche **onomasiologique** : on part de l'idée et on cherche les mots." },
            { titre: "Classer par la forme", t: "Le **linguiste** préfère classer les mots par **familles**, d'après leur parenté formelle : c'est le principe de la première édition du *Dictionnaire de l'Académie* et du *Dictionnaire provençal* de Raynouard. On appelle cette démarche **sémasiologique** : on part du mot et on cherche ses sens. Le sens n'y perd rien, dit Dauzat, car toutes les acceptions issues d'une même racine peuvent se rattacher historiquement à un sens primitif." },
          ],
        },
        {
          b: "rem",
          titre: "Une réserve et des réalisations",
          t: "L'affirmation que toutes les acceptions se ramènent à un sens primitif est trop forte : les homonymes ont des origines différentes. Quant à l'absence de classification par le sens, elle ne tient plus : le *Thesaurus* de Roget (1852) range le vocabulaire anglais par idées ; Hallig et Wartburg ont proposé un système de concepts pour le lexique (1952) ; le *Dictionnaire alphabétique et analogique* de Paul Robert (1953-1964) relie les mots par idées ; WordNet (Princeton, depuis les années 1980) organise les mots en réseaux de sens.",
        },
        {
          b: "histoire",
          titre: "Les deux ordres dans la lexicographie arabe",
          t: "La tradition arabe a pratiqué les deux classements. Le *Kitāb al-ʿAyn* d'al-Khalīl b. Aḥmad (mort vers 170/786) range les mots selon le point d'articulation des lettres de leur racine ; le *Lisān al-ʿArab* d'Ibn Manẓūr (mort en 711/1311) les range par racines, c'est-à-dire par familles formelles. À côté, des ouvrages par sujets, comme *al-Mukhaṣṣaṣ* d'Ibn Sīda (mort en 458/1066), regroupent les mots par domaines de sens : le ciel, les animaux, les armes. C'est la distinction de Dauzat, entre la forme et le sens, appliquée à une langue à racines.",
        },
        {
          b: "retenir",
          t: [
            "Une collision d'homonymes peut éliminer l'un des mots (*gallus* devant *cattus* en Gascogne), surtout quand les deux référents appartiennent au même champ ; la « thérapeutique verbale » est discutée.",
            "L'homonymie peut aussi produire du sens par analogie (*harpe* → *violon*) ; les mots trop courts suscitent dérivation, composition et emprunts.",
            "La lexicologie vise un classement systématique du vocabulaire : par le sens (onomasiologie) ou par la forme (familles, sémasiologie) ; l'ordre alphabétique est un expédient.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ------------------------------------------------------------ niveau 1
    {
      id: "e1",
      niveau: 1,
      notions: ["outil"],
      type: "vraifaux",
      affirmation: "Selon Dauzat, le langage est l'expression exacte et logique de la pensée.",
      juste: false,
      pourquoi: "Dauzat le décrit comme un système de signes, le plus souple et le moins imparfait, mais jamais comme une expression adéquate ni logique de la pensée.",
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["evocation"],
      type: "qcm",
      question: "Que veut dire Dauzat quand il écrit que le mot « évoque » l'idée plutôt qu'il ne l'« exprime » ?",
      options: [
        o("Le mot réveille chez l'auditeur des associations et des tendances à réagir, sans contenir l'idée tout entière", "C'est la thèse évocatrice : comprendre, c'est sentir un faible réveil de ce que la perception de l'objet susciterait.", true),
        o("Le mot est une étiquette collée sur une idée distincte et complète", "C'est la thèse que Dauzat écarte : le mot n'est pas une étiquette."),
        o("Le mot est un simple bruit sans lien avec une idée", "Le mot est bien lié à des idées, par une association habituelle."),
        o("Le mot décrit l'objet en détail par ses images visuelles", "Comprendre une phrase n'est pas avoir l'image des objets."),
      ],
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["unite"],
      type: "vraifaux",
      affirmation: "Tout locuteur sait spontanément où séparer les mots d'une phrase.",
      juste: false,
      pourquoi: "Selon Dauzat, découper le discours en mots suppose une réflexion que n'ont pas les gens qui n'ont pas appris la grammaire : les observations de Bréal montrent des erreurs et des hésitations.",
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["polysemie", "contexte"],
      type: "nombre",
      question: "Combien de sens actuels Dauzat reconnaît-il au mot *ascension* (fête religieuse, montagne, ascension symbolique) ?",
      reponse: 3,
      pourquoi: "Il en cite trois : la fête religieuse, l'ascension d'une montagne et l'ascension symbolique vers les honneurs. La phrase suffit à choisir entre eux.",
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["contexte"],
      type: "qcm",
      question: "Dans « Quelle est la date de l'Ascension cette année ? », qu'est-ce qui lève l'ambiguïté du mot *ascension* ?",
      options: [
        o("La phrase elle-même, qui parle d'une date", "C'est le contexte linguistique : une date convient à une fête, non à une montée en montagne.", true),
        o("L'étymologie du mot", "L'étymologie ne choisit pas entre les sens actuels."),
        o("L'orthographe, qui change selon le sens", "L'orthographe est la même pour les trois sens."),
        o("Le prestige social du locuteur", "Le statut du locuteur n'intervient pas ici."),
      ],
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["synonymie"],
      type: "vraifaux",
      affirmation: "Selon Dauzat, *parler* et *causer* ont des origines différentes mais sont aujourd'hui complètement synonymes dans certaines expressions.",
      juste: true,
      pourquoi: "*Parler* vient de *parabolare* (dire une parabole) et *causer* de *causari* (alléguer) ; pourtant « parler à quelqu'un » et « causer avec quelqu'un » sont, dans l'usage, la même chose.",
    },
    {
      id: "e7",
      niveau: 1,
      notions: ["theories"],
      type: "nombre",
      question: "Combien de grandes familles de causes du changement de sens Dauzat distingue-t-il (psychologiques, sociales, formelles) ?",
      reponse: 3,
      pourquoi: "Trois : les causes psychologiques (association d'idées, usure des images), les causes sociales (les choses, les milieux, les idées) et les causes formelles (la ressemblance des mots).",
    },
    {
      id: "e8",
      niveau: 1,
      notions: ["causes"],
      type: "qcm",
      question: "De qui le mot *poubelle* tient-il son nom ?",
      options: [
        o("Du préfet de la Seine Eugène Poubelle, qui a imposé ce récipient par un arrêté de 1883", "C'est l'exemple de Dauzat d'une circonstance très particulière qui attache un nom d'homme à un objet.", true),
        o("D'un inventeur nommé Poubelle, qui a déposé un brevet", "Il s'agit d'un préfet, non d'un inventeur."),
        o("Du latin *pubes*, « jeunesse »", "Aucun rapport étymologique de ce genre."),
        o("D'une ville appelée Poubelle", "*Poubelle* n'est pas un nom de lieu."),
      ],
    },
    // ------------------------------------------------------------ niveau 2
    {
      id: "e9",
      niveau: 2,
      notions: ["outil"],
      type: "qcm",
      question: "Pourquoi Dauzat compare-t-il le langage à la mimique ou à l'écriture ?",
      options: [
        o("Ce sont tous des systèmes de signes, dont le langage est le plus souple et le plus complexe", "C'est sa définition de départ : le langage est un système de signes parmi d'autres.", true),
        o("Parce que la mimique est l'origine historique du langage", "Dauzat ne tire pas cette thèse de la comparaison ; il considère l'origine du langage comme inaccessible."),
        o("Parce que l'écriture précède la parole", "L'écriture est postérieure, et elle réagit sur la prononciation."),
        o("Parce que le langage, comme la mimique, ne demande aucun apprentissage", "Le langage s'apprend et se transmet."),
      ],
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["evocation"],
      type: "qcm",
      question: "Pour Dauzat, comment sont d'abord formés des mots populaires comme *brouette* ou *doucette* ?",
      options: [
        o("À partir d'un aspect frappant de l'objet (une image), non par abstraction logique", "C'est la thèse de l'imagination avant l'abstraction : *brouette* dit les deux roues, *doucette* la salade douce.", true),
        o("Par abstraction logique de caractères communs à tous les objets de même espèce", "C'est la thèse des anciens logiciens, que Dauzat récuse."),
        o("Par imitation du bruit de l'objet", "Ce n'est pas une onomatopée."),
        o("Par décret d'un érudit qui les crée sur le grec", "Ce sont des formations savantes comme *glycérine* ; *brouette* est populaire."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["unite"],
      type: "qcm",
      question: "Dans *senatus populusque*, le *-que* latin est un mot atone qui s'appuie sur le mot précédent. Comment l'appelle-t-on ?",
      options: [
        o("Un enclitique", "Un mot atone qui s'appuie sur le mot précédent est un enclitique.", true),
        o("Un proclitique", "Un proclitique s'appuie sur le mot suivant (l'article *le*)."),
        o("Un suffixe de dérivation", "*-que* est un mot séparé, non un suffixe qui crée un mot nouveau."),
        o("Un mot supplétif", "La supplétion concerne des racines différentes dans un même paradigme."),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["polysemie"],
      type: "vraifaux",
      affirmation: "*Louer* « faire l'éloge » (latin *laudare*) et *louer* « donner à bail » (latin *locare*) sont un cas d'homonymie.",
      juste: true,
      pourquoi: "Deux mots d'origines différentes se sont rencontrés dans la même forme, sans lien de sens : c'est de l'homonymie, non de la polysémie.",
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["contexte"],
      type: "qcm",
      question: "Que montre l'exemple du mot *reprise* chez l'auteur dramatique, l'escrimeur, le notaire ou l'agent de change ?",
      options: [
        o("Qu'un mot polysémique tend à se spécialiser selon le milieu, germe des langues spéciales", "Chaque métier associe le mot à un sens particulier.", true),
        o("Que ces mots sont des homonymes sans origine commune", "Le mot est le même ; c'est son sens qui varie selon le milieu."),
        o("Que le sens d'un mot est fixé par son étymologie", "L'étymologie ne dit pas lequel des sens l'emporte dans un milieu."),
        o("Que le mot est devenu tabou", "Aucun tabou en jeu."),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["intraduisible", "outil"],
      type: "qcm",
      question: "Que pense Dauzat d'une traduction rigoureusement exacte ?",
      options: [
        o("Elle est inconcevable : toute traduction altère le concept, peut-être de façon insensible, mais certaine", "C'est sa thèse : les faisceaux d'associations diffèrent d'une langue à l'autre.", true),
        o("Elle est toujours possible avec un bon dictionnaire", "Il soutient précisément le contraire."),
        o("Elle est impossible, donc la traduction est inutilisable", "Il ne dit pas cela : il parle d'une altération insensible."),
        o("Elle est possible entre langues voisines seulement", "Il ne limite pas la thèse aux langues éloignées."),
      ],
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["usure"],
      type: "qcm",
      question: "Pourquoi, selon Dauzat, le latin vulgaire a-t-il remplacé *caput* par *testa* (« pot ») pour dire la tête ?",
      options: [
        o("Parce que l'image de *caput* s'était usée, et que la langue cherchait un terme plus évocateur", "C'est l'usure des images : la langue recourt à la métaphore pour renouveler ses mots.", true),
        o("Parce que *caput* est devenu tabou", "Aucun tabou en jeu."),
        o("Parce qu'un décret des grammairiens l'a imposé", "La langue évolue sans décision."),
        o("Parce que *testa* était plus court que *caput*", "La brièveté n'est pas l'explication donnée."),
      ],
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["causes"],
      type: "vraifaux",
      affirmation: "Le mot *guillotine* doit son nom au docteur Guillotin, qui n'a pourtant pas conçu la machine.",
      juste: true,
      pourquoi: "Guillotin a plaidé pour une exécution plus douce ; la machine a été conçue par d'autres. Dauzat l'appelle « créateur », ce qui est inexact.",
    },
    {
      id: "e17",
      niveau: 2,
      notions: ["lexico"],
      type: "qcm",
      question: "Quels sont, d'après Dauzat, les deux grands principes de classement du vocabulaire ?",
      options: [
        o("Par le sens (préférence du philosophe) et par la forme, en familles (préférence du linguiste)", "Ce sont les deux ordres systématiques, à la place de l'ordre alphabétique provisoire.", true),
        o("Par ordre alphabétique et par ordre de fréquence", "L'ordre alphabétique est jugé un expédient, non un principe scientifique."),
        o("Par langue d'origine et par date d'entrée dans la langue", "Ce ne sont pas les principes qu'il donne."),
        o("Par catégories grammaticales et par longueur", "Ce n'est pas la classification en jeu."),
      ],
    },
    // ------------------------------------------------------------ niveau 3
    {
      id: "e18",
      niveau: 3,
      notions: ["evocation"],
      type: "qcm",
      question: "Que veut dire le nom de famille *Rothschild* ?",
      options: [
        o("« Écu rouge » (allemand *roter Schild*), l'enseigne de la maison familiale à Francfort", "C'est l'origine exacte ; la source qui l'explique par « boucher rouge » se trompe.", true),
        o("« Boucher rouge »", "C'est l'erreur de la source : *Schild* est l'écu, non un métier."),
        o("« Enfant de la forêt rouge »", "Rien dans le nom ne dit cela."),
        o("« Fils de Rothe »", "Ce n'est pas un patronyme."),
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["unite"],
      type: "qcm",
      question: "Pourquoi le verbe *aller* est-il, selon Dauzat, un cas de supplétion ?",
      options: [
        o("Parce que son paradigme réunit des formes venues de verbes différents (*vadere* : je vais ; *ire* : j'irai ; une troisième origine pour *allons*, *allez*)", "Un seul verbe en apparence, trois racines : c'est la définition de la supplétion.", true),
        o("Parce qu'il est irrégulier à tous les temps", "L'irrégularité n'est pas la supplétion : celle-ci suppose des racines différentes."),
        o("Parce qu'il vient du grec", "Il vient de verbes latins et d'une origine incertaine."),
        o("Parce qu'il est enclitique", "L'enclise concerne les mots atones, non les verbes."),
      ],
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["polysemie"],
      type: "qcm",
      question: "Dans le vocabulaire du manṭiq, quel terme correspond à l'homonymie au sens strict, un mot posé d'origine pour plusieurs sens sans lien ?",
      options: [
        o("Mushtarak (homonyme), comme *ʿayn* : l'œil, la source", "C'est le mot posé dès l'origine pour chacun de ses sens.", true),
        o("Majāz (figuré)", "Le figuré est lié au sens premier par un rapport et un indice : proche de la polysémie."),
        o("Manqūl (transféré)", "Le transféré délaisse un premier sens pour un second : un changement, non une homonymie d'origine."),
        o("Mushakkik (à gradation)", "Il s'agit d'un sens unique appliqué avec des degrés, non d'un homonyme."),
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["synonymie"],
      type: "vraifaux",
      affirmation: "Selon Dauzat, l'affirmation « il n'y a pas de synonymes parfaits » n'est exacte que pour le langage d'un individu déterminé.",
      juste: true,
      pourquoi: "De sang-froid, chacun donne un sens assez précis à chaque mot ; mais la valeur des synonymes varie d'un individu à l'autre, et les différences des grammairiens sont souvent artificielles.",
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["theories"],
      type: "qcm",
      question: "*Bureau* a désigné une étoffe, puis la table recouverte de cette étoffe, puis une pièce, puis un service administratif. De quel type de changement s'agit-il ?",
      options: [
        o("Un enchaînement : chaque sens mène au suivant sans lien entre le premier et le dernier", "C'est la définition de Darmesteter : A → B → C.", true),
        o("Un rayonnement : plusieurs sens partent d'un centre commun", "Dans le rayonnement tous les sens se rattachent au même centre."),
        o("Une collision d'homonymes", "Il n'y a qu'un mot qui change de sens."),
        o("Une étymologie populaire", "Aucune ressemblance de forme avec un autre mot n'est en jeu."),
      ],
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["usure"],
      type: "qcm",
      question: "Le passage d'*accident de chemin de fer* à *catastrophe*, d'*orage* à *cyclone*, illustre :",
      options: [
        o("La surenchère expressive, qui affaiblit les mots forts et en appelle de plus forts", "C'est l'inflation expressive du journalisme décrite par Dauzat.", true),
        o("La cristallisation de mots disparus dans des locutions figées", "La cristallisation concerne les mots qui survivent seulement dans une locution."),
        o("L'ellipse d'un déterminant", "Aucun terme n'est supprimé."),
        o("Le tabou", "Ces mots ne sont pas interdits."),
      ],
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["causes"],
      type: "qcm",
      question: "Pourquoi *lavement* est-il, selon Dauzat, lui-même menacé après avoir remplacé *clystère* ?",
      options: [
        o("Parce que l'euphémisme est contaminé par l'idée qu'il désigne, depuis que ce sens lui est exclusivement attaché", "C'est le cycle de l'euphémisme : le mot atténué prend la charge du mot qu'il remplace.", true),
        o("Parce que *clystère* est revenu à la mode", "Rien de tel n'est dit."),
        o("Parce que *lavement* est un mot trop long", "La longueur n'est pas en cause."),
        o("Parce que *lavement* est un mot savant", "Il n'est pas savant : il est dérivé de *laver*."),
      ],
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["forme"],
      type: "qcm",
      question: "Que montre le passage de *hebdomadaire* à *hebdromadaire* dans la bouche du peuple ?",
      options: [
        o("Une étymologie populaire : le mot rare est rapproché de *dromadaire*, au mépris du sens", "C'est une association purement phonétique et mécanique avec un mot connu.", true),
        o("Une collision d'homonymes", "Les deux mots ne sont pas identiques de forme."),
        o("Une ellipse", "Aucun mot n'est supprimé."),
        o("Un euphémisme", "Aucune idée choquante n'est évitée."),
      ],
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["collision"],
      type: "qcm",
      question: "Pourquoi, d'après Gilliéron et Dauzat, *gallus* (« coq ») a-t-il disparu dans une partie de la Gascogne ?",
      options: [
        o("La phonétique l'aurait fait aboutir à *gat*, comme *cattus* (« chat ») : deux animaux domestiques ne pouvaient porter le même nom", "La collision tue l'un des mots quand les deux référents sont du même champ.", true),
        o("Parce que le coq était devenu un animal sacré", "Aucun tabou n'est invoqué."),
        o("Parce que les Gascons ont emprunté le mot à une langue voisine", "L'explication est une collision, non un emprunt."),
        o("Parce que *gallus* était trop long", "Ce n'est pas la cause donnée."),
      ],
    },
    // ------------------------------------------------------------ niveau 4
    {
      id: "e27",
      niveau: 4,
      notions: ["contexte"],
      type: "qcm",
      question: "Que montre le verset 2:104 (*Ne dites pas rāʿinā mais dites unẓurnā*) sur le sens des mots ?",
      options: [
        o("Qu'un mot de sens correct peut devenir inconvenant en situation, quand sa valeur d'usage change", "Le sens de dictionnaire est inchangé : c'est la connotation en situation qui compte.", true),
        o("Que le mot *rāʿinā* est un homonyme d'une insulte arabe d'origine différente", "Les commentateurs divergent sur l'insulte ; ils s'accordent sur l'idée d'un mot détourné en situation."),
        o("Qu'il faut toujours éviter les mots polysémiques", "Le verset ne parle pas de polysémie en général."),
        o("Que les mots n'ont pas de sens indépendant de leur orthographe", "L'orthographe n'est pas en cause."),
      ],
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["synonymie"],
      type: "qcm",
      question: "*Péninsule* et *presqu'île* ont le même sens étymologique. Qu'est-ce qui, selon Dauzat, décide de leur emploi ?",
      options: [
        o("L'usage, variable selon les habitudes, la culture et l'aversion ou la recherche du terme technique", "Le même sens étymologique n'implique pas le même emploi.", true),
        o("L'orthographe", "Elle ne joue aucun rôle."),
        o("La grammaire, qui assigne à chacun un sens différent", "Dauzat juge les différences des grammairiens souvent artificielles."),
        o("Le hasard seul", "Il y a des habitudes sociales, non du hasard pur."),
      ],
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["intraduisible"],
      type: "vraifaux",
      affirmation: "La thèse de Dauzat sur l'intraduisibilité est la même que l'indétermination de la traduction de Quine (1960).",
      juste: false,
      pourquoi: "Dauzat décrit un écart d'évocation entre faisceaux d'associations, qui laisse la traduction possible ; Quine soutient que plusieurs manuels de traduction incompatibles s'accordent avec tout le comportement observable. Les deux thèses sont différentes.",
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["usure"],
      type: "vraifaux",
      affirmation: "Dauzat admet que, en remontant à l'origine des mots, on retrouve toujours une métaphore pittoresque encore vivante.",
      juste: false,
      pourquoi: "Il cite l'idée d'Emerson (langage, poésie fossile) mais avertit que le pittoresque n'existe souvent que pour l'interprète moderne : à l'origine, on trouve des usages sociaux précis (*salaire*, *rival*, *arriver*).",
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["causes"],
      type: "qcm",
      question: "Que montre l'exemple de *saoul*, passé de « rassasié » à « ivre » et devenu aussi brutal que *ivre* ?",
      options: [
        o("Qu'en transmettant la langue, l'enfant ne retient que le sens le plus fréquent : le mot perd ses sens accessoires et son sens principal se durcit", "C'est le mécanisme décrit par Meillet : la discontinuité de la transmission.", true),
        o("Que les euphémismes ne s'usent jamais", "Le texte montre au contraire un euphémisme qui se durcit."),
        o("Qu'un mot ne peut jamais changer de sens", "L'exemple montre précisément un changement."),
        o("Qu'un mot change de sens uniquement par décision d'un lettré", "L'enfant et l'usage en sont les agents."),
      ],
    },
    {
      id: "e32",
      niveau: 4,
      notions: ["forme"],
      type: "vraifaux",
      affirmation: "D'après Dauzat, quand la phonétique éloigne deux mots apparentés au point que leur lien de forme devient difficile à saisir, leurs sens restent proches.",
      juste: false,
      pourquoi: "C'est l'inverse : dès que le lien de forme se défait, les sens divergent (*vif* et *vive*, *sage* et *savoir*).",
    },
    {
      id: "e33",
      niveau: 4,
      notions: ["lexico"],
      type: "qcm",
      question: "Dauzat écrit qu'aucune classification systématique du lexique par le sens n'a été tentée. Parmi ces ouvrages, lequel range pourtant le vocabulaire d'une langue par idées ?",
      options: [
        o("Le *Thesaurus* de Roget (1852), pour l'anglais", "Il range les mots par idées : c'est une classification par le sens, antérieure au livre de Dauzat.", true),
        o("Le *Dictionnaire provençal* de Raynouard", "Il range les mots par familles formelles, ce que Dauzat cite à l'appui du classement par la forme."),
        o("Un annuaire téléphonique", "Il ne range pas le vocabulaire."),
        o("Un lexique alphabétique ordinaire", "L'ordre alphabétique est justement un expédient."),
      ],
    },
    // ------------------------------------------------------------ niveau 5
    {
      id: "e34",
      niveau: 5,
      notions: ["unite"],
      type: "qcm",
      question: "Pourquoi la thèse de Dauzat « un mot est une famille de formes » doit-elle être nuancée aujourd'hui ?",
      options: [
        o("Parce que la linguistique distingue le lexème (unité abstraite de description) des formes de mots, et que le lexème n'est pas une unité sentie par chaque locuteur", "Le paradigme est un outil du linguiste ; les locuteurs ne perçoivent pas tous la même unité.", true),
        o("Parce qu'un mot a toujours une forme unique", "Il y a bien des formes multiples (*cheval*, *chevaux*)."),
        o("Parce que les mots invariables n'existent pas", "Il existe des mots invariables ; Dauzat conteste la rigueur de la distinction, non leur existence."),
        o("Parce que la supplétion n'existe pas", "Elle existe (*aller*)."),
      ],
    },
    {
      id: "e35",
      niveau: 5,
      notions: ["polysemie"],
      type: "vraifaux",
      affirmation: "Un mot polysémique peut devenir un cas d'homonymie quand les locuteurs cessent de percevoir le lien entre ses sens.",
      juste: true,
      pourquoi: "La frontière est historique : *voler* (dérober) et *voler* (se déplacer dans l'air) étaient un seul mot ; la chaîne de sens se rompt et le lien n'est plus senti. *Bureau* illustre aussi ce glissement.",
    },
    {
      id: "e36",
      niveau: 5,
      notions: ["usure"],
      type: "qcm",
      question: "Qui soutient que les métaphores courantes (*dépenser son temps*) ne meurent pas par usure mais continuent à structurer la pensée ?",
      options: [
        o("Lakoff et Johnson (*Metaphors We Live By*, 1980)", "Ils défendent que les métaphores conceptuelles structurent notre pensée et notre langage.", true),
        o("Dauzat", "Pour lui, les images s'usent et sont remplacées par d'autres."),
        o("Emerson", "Il parle de poésie fossile : les images sont figées, non vivantes."),
        o("Nietzsche", "Il voit dans les vérités des métaphores usées dont on a oublié l'origine."),
      ],
    },
    {
      id: "e37",
      niveau: 5,
      notions: ["causes"],
      type: "qcm",
      question: "Pourquoi l'exemple de *dimanche* (« jour du soleil ») est-il mal choisi pour illustrer une invention indépendante de la même image ?",
      options: [
        o("Parce que *Sonntag* et *Sunday* sont des calques du latin *dies solis*, et que le français *dimanche* vient de *dies dominica*", "Il y a transmission d'un modèle commun, non invention séparée.", true),
        o("Parce que ces mots n'ont aucune parenté", "Ils sont liés par un calque commun."),
        o("Parce que le soleil n'est pas un astre", "L'objection est étymologique, non astronomique."),
        o("Parce que l'argot piémontais n'existe pas", "Il existe, mais l'exemple est discutable pour une autre raison."),
      ],
    },
    {
      id: "e38",
      niveau: 5,
      notions: ["collision"],
      type: "qcm",
      question: "Quelle objection fait-on à la « thérapeutique verbale » de Gilliéron ?",
      options: [
        o("L'homonymie est souvent tolérée, et le mot « thérapeutique » prête à la langue une intention finaliste", "Le contexte suffit souvent à distinguer des homonymes (*vers*, *verre*, *ver*, *vert*), et c'est l'usage des locuteurs qui joue.", true),
        o("Les collisions n'existent pas", "Elles existent et peuvent éliminer des mots."),
        o("Elle ne vaut que pour le français", "Elle a été observée dans des patois de plusieurs régions."),
        o("Elle a été confirmée dans tous les cas", "Elle a été discutée cas par cas."),
      ],
    },
  ],
};
