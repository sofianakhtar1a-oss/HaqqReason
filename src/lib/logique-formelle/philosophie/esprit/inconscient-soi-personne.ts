import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const inconscientSoiPersonne: Chapitre = {
  id: "inconscient-soi-personne",
  titre: "Inconscient, soi, affects et identité personnelle",
  resume:
    "L'inconscient (Freud, Lacan) et ses critiques, la connaissance de soi et la critique du sujet, les affects et le thymos, l'identité personnelle (Locke, Butler, Reid, Parfit), expériences de pensée et cas réels, personne et personnage.",
  notions: [
    { id: "inconscient", nom: "L'inconscient : sens du mot, preuves, topiques, seuil de la conscience" },
    { id: "psychodynamique", nom: "Pulsion, refoulement, énergie psychique et formations de compromis" },
    { id: "blessures", nom: "Les trois blessures narcissiques (Copernic, Darwin, Freud)" },
    { id: "evaluation", nom: "Évaluer la psychanalyse : Sartre, Popper, Grünbaum, herméneutique, position par position" },
    { id: "lacan", nom: "Lacan : réel, symbolique, imaginaire, discours de l'Autre, mathèmes et quatre discours" },
    { id: "soi", nom: "Le soi et sa connaissance : Delphes, introspection, clivage, autorité de la première personne" },
    { id: "empathie", nom: "L'empathie et la connaissance d'autrui" },
    { id: "sujet", nom: "La critique du sujet : langage public, grammaire, faisceau, constitution du soi" },
    { id: "affects", nom: "Affects, émotions, humeurs, passions, thymos et équilibre mental" },
    { id: "irrationalite", nom: "Faiblesse de la volonté, auto-tromperie et esprit partitionné" },
    { id: "locke", nom: "Locke, Butler et Reid : la personne, la conscience et la mémoire" },
    { id: "parfit", nom: "Parfit : réductionnisme, continuité psychologique, ce qui importe" },
    { id: "methode", nom: "Expériences de pensée et cas réels : Dennett, Nagel, Wilkes" },
    { id: "personne", nom: "Personne, personnage, personnalité et vocabulaire de l'organisation psychique" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "freud",
      titre: "Freud et l'inconscient",
      blocs: [
        {
          b: "p",
          t: "Peut-il y avoir de la pensée, du désir, de la mémoire dont tu n'as pas conscience, et qui pourtant agissent sur ce que tu fais ? Les chapitres précédents ont décrit la conscience (voir le chapitre « Conscience, qualia et phénoménologie ») ; celui-ci s'occupe de ce qui lui échappe et de ce qui, en elle, reste obscur : l'inconscient, le soi, les affects, la personne. Le premier à avoir construit une théorie complète de l'inconscient est Sigmund Freud (1856-1939), médecin viennois, fondateur de la psychanalyse. Ses idées ont profondément marqué la culture, et elles restent très discutées : on les expose d'abord, on les évalue ensuite.",
        },
        {
          b: "def",
          titre: "inconscient psychique",
          t: [
            "L'**inconscient** (au sens psychique) désigne l'ensemble des contenus et processus mentaux (désirs, souvenirs, représentations, affects) qui agissent sur la pensée et la conduite **sans être présents à la conscience** du sujet et sans qu'il y ait directement accès.",
            "Freud distingue trois emplois du mot (*L'inconscient*, 1915). Au sens **descriptif**, est inconscient tout ce dont on n'a pas conscience à un moment donné. Au sens **dynamique**, est inconscient ce qui est activement tenu à l'écart de la conscience par une force de refus (le refoulement). Au sens **topique** (ou systématique), l'Inconscient est un lieu ou système de l'appareil psychique, régi par ses propres lois.",
          ],
        },
        {
          b: "piege",
          titre: "Inconscient n'est pas subconscient",
          t: "Dans la langue courante, on parle de « subconscient » pour une conscience plus faible, située « en dessous ». Freud n'emploie pas ce mot et rejette l'idée : l'inconscient dynamique n'est pas une conscience diminuée, c'est un autre régime de fonctionnement. Le **préconscient**, lui, est descriptivement inconscient mais peut devenir conscient sans résistance (un numéro de téléphone que tu connais) : voir le chapitre « Conscience, qualia et phénoménologie » pour cette distinction.",
        },
        { b: "h", t: "Avant Freud : une longue préparation" },
        {
          b: "p",
          t: "Freud n'a pas inventé l'idée d'un esprit qui dépasse la conscience. Leibniz soutient que l'âme a des perceptions trop petites pour être aperçues (voir le chapitre « Leibniz : perception, conscience et petites perceptions », qui traite en détail ce précédent : ne le cherche pas ici). Kant parle de représentations obscures, dont nous ne sommes pas conscients, mais qui orientent nos jugements (*Anthropologie du point de vue pragmatique*, 1798). Herbart (1776-1841) introduit un seuil de la conscience ; Carus, Schopenhauer et Eduard von Hartmann (*Philosophie de l'inconscient*, 1869) font de l'inconscient une force fondamentale ; Nietzsche voit dans la conscience une surface ; Pierre Janet (*L'Automatisme psychologique*, 1889) décrit des dissociations où des idées fixes agissent à l'insu du sujet. L'historien Henri Ellenberger a montré que la psychanalyse prolonge une tradition de psychologie dynamique (*À la découverte de l'inconscient*, 1970).",
        },
        {
          b: "histoire",
          titre: "De l'hystérie à la psychanalyse",
          t: "Freud commence par la médecine nerveuse. Avec Josef Breuer, il publie les *Études sur l'hystérie* (1895) : des symptômes (paralysies, toux) sans cause organique disparaissent quand le malade retrouve et dit le souvenir oublié qui les a produits. D'où la « cure par la parole ». À partir de 1897, Freud analyse ses propres rêves : cette auto-analyse nourrit *L'Interprétation du rêve* (publié fin 1899, daté de 1900). *Psychopathologie de la vie quotidienne* (1901) étend l'idée aux lapsus et aux actes manqués, *Trois essais sur la théorie de la sexualité* (1905) à la sexualité infantile.",
        },
        { b: "h", t: "Les raisons de postuler un inconscient" },
        {
          b: "p",
          t: "Pourquoi supposer ce que, par définition, personne ne perçoit directement ? Freud répond par une **inférence à la meilleure explication** (voir le chapitre « Évaluer un argument » de la logique « Argumentation formelle »). Les données de la conscience sont pleines de trous : un lapsus, un rêve, un symptôme, un oubli sélectif ne s'expliquent pas si l'on s'en tient à ce que le sujet sait de lui. Pour combler ces lacunes, on suppose des actes psychiques qui s'accomplissent hors de la conscience, comme on suppose, chez autrui, des pensées qu'on ne perçoit pas.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Des phénomènes (lapsus, rêve, symptôme névrotique) ont un sens, mais le sujet ne le connaît pas. (prémisse 1)",
            "Si leur sens est mental, il existe des états mentaux dont le sujet n'a pas conscience. (prémisse 2)",
            "Les attribuer à un inconscient actif rend compte de ces phénomènes mieux que l'absence d'explication ou une cause purement physiologique. (prémisse 3)",
            "Donc l'hypothèse de l'inconscient psychique est justifiée. (conclusion)",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Le lapsus et l'acte manqué", t: "Je veux ouvrir la séance et je la déclare « levée ». Freud y lit l'irruption d'une intention contrariée qui a trouvé un passage (*Psychopathologie de la vie quotidienne*, 1901). Les psycholinguistes y voient aussi des erreurs de planification : l'exemple montre que l'interprétation est une hypothèse parmi d'autres." },
            { titre: "Le rêve", t: "Le **contenu manifeste** (ce que je me rappelle) déguise un **contenu latent** (le désir), par le **travail du rêve** : condensation (plusieurs idées dans une image), déplacement (l'accent passe sur un détail), figuration (les idées deviennent des images) et élaboration secondaire (on met en récit). Le rêve est, dit Freud, un accomplissement déguisé d'un désir refoulé." },
            { titre: "Le symptôme", t: "Un symptôme névrotique est un **compromis** : il exprime le désir refoulé sous une forme déformée et acceptable, et il protège en même temps le moi de l'angoisse." },
            { titre: "L'association libre", t: "La méthode : le patient dit tout ce qui lui vient à l'esprit, sans choisir ; le psychanalyste repère les résistances et les enchaînements. Elle est à la fois méthode d'enquête et traitement." },
          ],
        },
        { b: "h", t: "Les deux topiques" },
        {
          b: "cartes",
          items: [
            { titre: "Première topique (1900, reprise en 1915)", t: "Trois systèmes : l'**Inconscient** (Ics), le **Préconscient** (Pcs) et le **Conscient** (Cs). Entre Ics et Pcs, une **censure** empêche les contenus refoulés de passer. Les processus de l'Inconscient (processus primaires) ignorent le temps, la négation et la contradiction ; ceux du Pcs-Cs (processus secondaires) obéissent à la logique et au temps." },
            { titre: "Seconde topique (*Le Moi et le Ça*, 1923)", t: "Trois instances : le **ça** (réservoir des pulsions), le **moi** (qui médie entre le ça, la réalité et le surmoi) et le **surmoi** (intériorisation des interdits et de l'idéal). Une partie du moi et du surmoi est elle-même inconsciente." },
          ],
        },
        {
          b: "piege",
          titre: "Le ça n'est pas l'inconscient",
          t: "Dans la seconde topique, l'inconscient n'est plus un lieu : c'est une *qualité* que possèdent le ça, mais aussi une part du moi (les défenses, par exemple) et du surmoi. Confondre « ça » et « inconscient », c'est retomber dans la première topique.",
        },
        { b: "h", t: "Pulsion, refoulement, énergie" },
        {
          b: "def",
          titre: "refoulement",
          t: [
            "Le **refoulement** (*Verdrängung*) est l'opération par laquelle le moi écarte de la conscience, et maintient dans l'inconscient, une représentation liée à une pulsion dont la satisfaction serait source de déplaisir (angoisse, culpabilité). Ce qui est refoulé ne disparaît pas : il revient, déformé, sous forme de rêve, de lapsus, de symptôme (**retour du refoulé**).",
            "Une **pulsion** (*Trieb*) est une poussée constante d'origine corporelle, qui pousse à une action pour supprimer une tension ; elle se distingue de l'instinct animal par la variabilité de son objet et de son but (*Pulsions et destins des pulsions*, 1915). Dans la dernière théorie (*Au-delà du principe de plaisir*, 1920), Freud oppose les pulsions de vie (Éros) et les pulsions de mort.",
          ],
        },
        {
          b: "p",
          t: "La **métapsychologie** freudienne regarde chaque fait psychique sous trois points de vue : *topique* (dans quel système ?), *dynamique* (quelles forces en conflit ?), *économique* (quelle quantité d'énergie investie ou déchargée ?). Le vocabulaire énergétique (investissement, décharge, tension) est une analogie héritée de la physique du XIXe siècle. Il explique que des auteurs aient voulu le transposer plus loin.",
        },
        {
          b: "rem",
          titre: "L'« entropie psychique » : une métaphore",
          t: "Jean Alphonse (*Vocabulaire de métaphysique moderne*, 2004) soutient que le niveau d'« entropie psychique » reste proportionnel à la participation synergique de l'être aux acteurs du monde, que la réflexion, en transformant l'information en conscience, la diminue, que la non-conscience correspondrait à une entropie infinie et l'omniconscience à une entropie nulle. Retiens que c'est un **usage métaphorique** : l'entropie est une grandeur définie en thermodynamique (Clausius, Boltzmann) et en théorie de l'information (Shannon, 1948), non en psychologie. Ces affirmations sont des thèses d'auteur, non des résultats de psychologie, et rien ne les confirme à ce jour.",
        },
        { b: "h", t: "Deux exemples cliniques à citer avec réserve" },
        {
          b: "cartes",
          items: [
            { titre: "Le doute obsessionnel", t: "Dans le cas de l'« homme aux rats » (*Remarques sur un cas de névrose obsessionnelle*, 1909), Freud explique le doute qui ronge l'obsessionnel par une **ambivalence** de sentiments (amour et hostilité pour la même personne). Cela reste une **thèse de Freud**, non un fait de psychologie établi ; la psychiatrie actuelle décrit le trouble obsessionnel compulsif dans d'autres termes (et le traite par des méthodes éprouvées sans cette hypothèse)." },
            { titre: "La névrose d'échec", t: "René Laforgue (*Psychopathologie de l'échec*, 1939) décrit des personnes qui, sans le vouloir consciemment, organisent leurs propres échecs : elles agissent en s'attendant à échouer, et leur désir de réussir est contrarié par un désir inconscient d'être puni. L'idée rejoint la « compulsion de répétition » de Freud (1920). Certains auteurs vont jusqu'à lire la boulimie comme une volonté inhibée au point de viser l'opposé de la dynamique de la personne : c'est une description simplifiée ; la boulimie est un trouble des conduites alimentaires aux causes multiples." },
          ],
        },
        { b: "h", t: "Au seuil de la conscience" },
        {
          b: "def",
          titre: "liminaire, liminal, subliminal",
          t: "Le mot vient du latin *limen*, le seuil. **Liminaire** : qui est au seuil ou au début (une page liminaire). **Liminal** : qui est au seuil de la perception ou de la conscience. **Subliminal** : en dessous du seuil de conscience ; un stimulus subliminal est trop faible ou trop bref pour être perçu consciemment. La notion de seuil vient de la psychophysique : Weber (1834) montre qu'une différence n'est perçue que si elle dépasse une fraction du stimulus, Fechner (*Éléments de psychophysique*, 1860) mesure ces **seuils différentiels**, et Herbart avait déjà parlé du seuil de la conscience.",
        },
        {
          b: "p",
          t: "Dire d'une perception qu'elle est subliminale signifie, *par définition*, qu'elle n'est pas consciente : elle n'est ni rapportée ni remarquée. Cela ne veut pas dire qu'elle n'a aucun effet. Des expériences d'amorçage montrent qu'un mot présenté trop brièvement pour être lu peut accélérer la reconnaissance d'un mot voisin. Le débat porte sur la **taille de ces effets** et sur la possibilité d'une perception sans aucune conscience. On parle d'inconscient *cognitif* : un traitement automatique et rapide, qui n'a rien de pulsionnel ni de refoulé (Kihlstrom, 1987), très différent de l'inconscient freudien.",
        },
        { b: "h", t: "Les trois blessures narcissiques" },
        {
          b: "p",
          t: "Freud donne à sa découverte une portée historique. Dans *Une difficulté de la psychanalyse* (1917), thèse déjà esquissée dans les *Leçons d'introduction à la psychanalyse* (1916-1917), il soutient que la science a infligé à l'amour-propre (le narcissisme) de l'humanité **trois démentis**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le démenti cosmologique", t: "Copernic (*Des révolutions des orbes célestes*, 1543) : la Terre n'est qu'une parcelle du système cosmique, ni centre ni point fixe. Freud rappelle que la science alexandrine (Aristarque de Samos) l'avait déjà annoncé." },
            { titre: "Le démenti biologique", t: "Darwin (*L'Origine des espèces*, 1859) et Wallace : l'homme descend du règne animal ; sa nature animale est indestructible. L'être humain n'a plus de place à part dans la série du vivant." },
            { titre: "Le démenti psychologique", t: "La psychanalyse : le moi n'est pas maître dans sa propre maison. Il n'a que des renseignements fragmentaires et incertains sur ce qui se passe dans sa vie psychique en dehors de la conscience." },
          ],
        },
        {
          b: "p",
          t: "Freud ajoute que les résistances à la psychanalyse viennent surtout de cette troisième blessure. L'argument est lui-même contestable : une théorie n'est pas vraie parce qu'elle choque, et ses adversaires peuvent avoir d'autres raisons (voir plus bas, sur la scientificité). Il reste que le schéma est devenu un lieu commun : trois centres perdus (le lieu, l'espèce, la raison).",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: [
            "Freud présente le centre perdu comme une illusion de grandeur qu'il fallait corriger. La tradition islamique ne fonde pourtant pas la dignité de l'homme sur une position centrale dans l'espace ou sur une séparation biologique : elle la fonde sur un honneur accordé et une charge confiée. Le Coran dit :",
            "« وَلَقَدْ كَرَّمْنَا بَنِىٓ ءَادَمَ وَحَمَلْنَٰهُمْ فِى ٱلْبَرِّ وَٱلْبَحْرِ وَرَزَقْنَٰهُم مِّنَ ٱلطَّيِّبَٰتِ وَفَضَّلْنَٰهُمْ عَلَىٰ كَثِيرٍ مِّمَّنْ خَلَقْنَا تَفْضِيلًا » (Coran 17:70). Traduction : « Nous avons certes honoré les fils d'Adam ; Nous les avons portés sur la terre et sur la mer, Nous leur avons accordé de bonnes nourritures, et Nous les avons préférés, d'une nette préférence, à beaucoup de ceux que Nous avons créés. »",
            "L'honneur dont parle le verset ne dépend ni de la position de la Terre dans le cosmos ni du rapport à l'animal : la blessure suppose une dignité qui reposerait sur ces points, et c'est cette prémisse que le théologien peut contester, sans nier que l'astronomie ou la psychologie nous apprennent des choses déconcertantes. La question de l'origine de l'homme (Darwin) est discutée par les savants musulmans selon des positions variées, qu'on ne résume pas ici.",
          ],
        },
        { b: "h", t: "Critiques et évaluation" },
        {
          b: "p",
          t: "Une théorie aussi vaste appelle un examen position par position. Panis (dans l'argumentation dialectique que développe le chapitre « La démonstration dialectique et la rationalité », domaine « Théorie de la connaissance ») rappelle qu'**une position inférieure sur un point n'est pas rejetée en bloc** : un courant de pensée contient plusieurs positions portant sur des sujets distincts, et l'on compare chaque position à ses rivales *sur son terrain*. Son exemple : la théorie freudienne de l'inconscient serait moins efficace qu'une approche médicale pour la dépression, mais plus satisfaisante pour comprendre certaines névroses familiales. C'est une illustration de méthode, non un avis clinique : l'efficacité des traitements de la dépression se mesure par des essais cliniques, qui comparent aujourd'hui des médicaments et des psychothérapies de plusieurs écoles.",
        },
        { b: "h", t: "Les grandes critiques de la psychanalyse" },
        {
          b: "cartes",
          items: [
            { titre: "Brentano, Sartre : le paradoxe de l'inconscient", t: "Pour Brentano (*Psychologie du point de vue empirique*, 1874), tout phénomène psychique est conscient. Sartre (*L'Être et le Néant*, 1943) objecte à la « censure » de Freud : pour refouler une pulsion, la censure doit savoir ce qu'elle refoule et ce qu'elle laisse passer ; elle est donc elle-même consciente, et l'inconscient redevient mauvaise foi : un mensonge à soi-même, où l'on se cache une vérité qu'on connaît." },
            { titre: "Searle : le principe de connexion", t: "Un état mental ne peut être inconscient que s'il est *en principe accessible à la conscience* (*La Redécouverte de l'esprit*, 1992) ; un processus cérébral qui ne l'est jamais n'est pas un état mental inconscient. Cette thèse limite le sens de l'inconscient, mais ne l'exclut pas." },
            { titre: "Popper, Grünbaum : la scientificité", t: "Popper (*Conjectures et réfutations*, 1963) juge la psychanalyse irréfutable : toute observation lui donne raison, donc elle n'enseigne rien. Grünbaum (*Les Fondements de la psychanalyse*, 1984) répond que Freud formulait des hypothèses testables (qu'on peut réfuter) mais que les preuves cliniques sont contaminées par la suggestion de l'analyste. Voir le chapitre « Réfutabilité, démarcation et critique de la falsification » (domaine « Philosophie des sciences »)." },
            { titre: "Ricœur, Habermas : une herméneutique", t: "Ricœur (*De l'interprétation. Essai sur Freud*, 1965) lit la psychanalyse comme un art d'interpréter des textes déformés (rêves, symptômes) : elle ne relève ni de la physique ni de la simple psychologie, mais de la compréhension du sens. Habermas (*Connaissance et intérêt*, 1968) y voit une science critique orientée vers l'émancipation. La question devient : un savoir d'interprétation peut-il être testé ?" },
            { titre: "Les sciences cognitives", t: "L'inconscient cognitif (amorçage, automatismes, perception non rapportée) est admis ; mais il n'a ni sexualité ni censure. Nisbett et Wilson (1977) montrent que nous inventons souvent les raisons de nos actes sans accès à leurs causes : l'ignorance de soi est donc réelle, sans que l'explication freudienne s'impose." },
          ],
        },
        {
          b: "rem",
          titre: "Une fausse piste : l'argument de l'illusion",
          t: "Dans *L'Avenir d'une illusion* (1927), Freud soutient que la croyance religieuse naît du désir de protection d'un père tout-puissant. Même s'il en était ainsi, **l'origine d'une croyance ne décide pas de sa vérité** : c'est le sophisme génétique (voir le chapitre « Les sophismes : les reconnaître, y répondre », logique « Argumentation formelle »). Freud le sait : il note qu'une illusion n'est pas nécessairement fausse. La question de la vérité de la croyance se juge par des arguments, non par la psychologie de ceux qui y croient ; l'inverse vaudrait aussi pour l'athéisme, que l'on pourrait attribuer à des motifs de rébellion.",
        },
        {
          b: "histoire",
          titre: "Psychologie des profondeurs dans la tradition islamique",
          t: "Sans y trouver une préfiguration de Freud, on notera que la tradition islamique a pensé les conflits intérieurs. Le Coran distingue trois états de la *nafs* (âme, personne) : la *nafs ammāra* (qui incite au mal, 12:53), la *nafs lawwāma* (qui se reproche, 75:2) et la *nafs muṭmaʾinna* (apaisée, 89:27). Al-Ghazālī (m. 505/1111) analyse, dans l'*Iḥyāʾ ʿulūm al-dīn* (livre « Les merveilles du cœur »), les sens des mots *qalb*, *rūḥ*, *nafs* et *ʿaql*, et les mouvements intérieurs (*khawāṭir*) qui précèdent l'acte. La comparaison avec les trois instances de Freud est tentante ; elle reste une analogie, parce que ces classifications sont éthiques et spirituelles, non cliniques. Des psychologues musulmans contemporains (Malik Badri, *The Dilemma of Muslim Psychologists*, 1979) ont discuté la reprise des cadres occidentaux, dont la psychanalyse.",
        },
        {
          b: "rem",
          titre: "Jung : l'inconscient collectif et le « mème »",
          t: "Carl Gustav Jung (1875-1961), disciple dissident de Freud, ajoute à l'inconscient personnel un **inconscient collectif** : un fonds commun à l'humanité, fait d'images primordiales qu'il appelle **archétypes** (le terme date de 1919 ; *Les Archétypes et l'inconscient collectif*, 1934). On rapproche parfois, à tort, l'inconscient collectif des « mimèmes » de Dawkins. Le terme exact est **mème** (*meme*), forgé par Dawkins dans *Le Gène égoïste* (1976) sur le grec *mimēma* : c'est une unité de transmission culturelle (une mélodie, une idée), non un contenu psychique hérité. Les deux notions n'ont pas le même objet : un archétype est supposé inné, un mème se transmet par imitation.",
        },
        {
          b: "retenir",
          t: [
            "L'inconscient psychique a trois emplois chez Freud : descriptif, dynamique et topique ; il ne se confond ni avec le subconscient, ni avec le préconscient, ni avec le ça.",
            "Raison d'être : les lapsus, rêves et symptômes ont un sens que le sujet ne connaît pas ; l'inconscient est une inférence à la meilleure explication.",
            "Refoulement et retour du refoulé ; deux topiques (Ics-Pcs-Cs, puis ça-moi-surmoi) ; points de vue topique, dynamique, économique.",
            "Trois blessures narcissiques : Copernic, Darwin, la psychanalyse. L'argument est une thèse historique, pas une preuve.",
            "Critiques : paradoxe de la censure (Sartre), connexion avec la conscience (Searle), irréfutabilité (Popper), preuve clinique contaminée (Grünbaum) ; défense herméneutique (Ricœur).",
            "On évalue une théorie position par position, non en bloc (Panis) ; et l'origine d'une croyance ne dit rien de sa vérité (sophisme génétique).",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "lacan",
      titre: "Lacan et la psychanalyse",
      blocs: [
        {
          b: "p",
          t: "Jacques Lacan (1901-1981), psychiatre et psychanalyste français, propose en 1953 un « retour à Freud » (*Fonction et champ de la parole et du langage en psychanalyse*) : relire Freud à la lumière de la linguistique de Saussure et de l'anthropologie de Lévi-Strauss. Son œuvre est surtout orale (son *Séminaire*, de 1953 à 1980) et écrite dans un style volontairement difficile (les *Écrits*, 1966). On expose ici ce qui se laisse reconstruire, puis la réception critique. La question qui l'oriente : si l'inconscient est une force psychique active, comment se manifeste-t-il ? Réponse : par des **symboles**, donc par du langage.",
        },
        { b: "h", t: "Réel, symbolique, imaginaire" },
        {
          b: "p",
          t: "Dès 1953, dans une conférence intitulée *Le symbolique, l'imaginaire et le réel*, Lacan distingue trois **registres** qui organisent toute vie psychique. Un commentaire de recueil de textes d'épistémologie des sciences humaines le résume ainsi : il y a un **réel** (pulsions, désirs, obstacles), et nous y insérons des représentations et des identifications avant d'en avoir conscience ; cette insertion est un processus de **symbolisation** qui structure notre vécu. Elle suppose la relation à autrui, intériorisée sous la forme d'un « discours de l'Autre ». Le moi n'est alors qu'une représentation mettant en scène le sujet du discours, qui n'en est pas l'auteur véritable, mais l'acteur.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le réel", t: "Ce qui résiste à la symbolisation, ce qui revient toujours à la même place (le manque, la mort, la pulsion). Ce n'est pas la « réalité » des sciences, que le langage ordonne déjà." },
            { titre: "Le symbolique", t: "L'ordre du langage, des lois, des places (père, mère, enfant), des signifiants. Il préexiste au sujet qui naît dans un monde de mots, de noms et d'interdits. C'est lui que Lacan appelle l'Autre (avec une majuscule)." },
            { titre: "L'imaginaire", t: "L'ordre de l'image et de l'identification : le rapport à son propre corps, à l'autre comme semblable, à l'idéal du moi. Lacan l'a décrit dès le **stade du miroir** (communication de 1936, texte de 1949) : entre six et dix-huit mois environ, l'enfant se reconnaît dans son image et acquiert, par cette image, une unité que son corps n'a pas encore." },
          ],
        },
        {
          b: "def",
          titre: "l'Imaginaire comme « fiction réelle »",
          t: [
            "Dans le texte « La topique de l'Imaginaire », les représentations et identifications insérées dans le vécu (comme un bouquet virtuel dans un vase réel, image empruntée à l'optique) forment l'**Imaginaire**. L'Imaginaire n'est pas l'inexistant : c'est une **fiction réelle**, qui remplit une fonction structurante pour la personnalité.",
            "Le mot a deux sens. Le premier : le rapport du sujet à ses identifications formatrices (le sens plein d'« image »). Le second : le rapport au réel, de caractère illusoire (celui qu'on met le plus souvent en avant). L'imaginaire n'est donc pas l'irréel.",
          ],
        },
        {
          b: "piege",
          titre: "Névrose et psychose : attention à la formule trop simple",
          t: "Le texte du recueil dit que le névrosé recourt à la fantaisie (une substitution imaginaire), alors que le psychotique, ayant perdu la réalisation du réel, ne retrouverait aucune substitution imaginaire. C'est trop rapide, et même discutable. Freud (*Névrose et psychose* et *La perte de réalité dans la névrose et la psychose*, 1924) dit au contraire que le psychotique se détache de la réalité puis se **reconstruit un monde de substitution** (le délire, l'hallucination), alors que le névrosé conserve le lien à la réalité tout en refoulant. Chez Lacan, la psychose tient à la **forclusion** d'un signifiant fondamental, le Nom-du-Père (*Séminaire III*, 1955-1956) : c'est le symbolique qui fait défaut, plus que l'imaginaire. L'irréalité du psychotique vient de la déstructuration du rapport entre réel et imaginaire, que Lacan lit comme un « irréel symbolique ».",
        },
        { b: "h", t: "L'inconscient est le discours de l'Autre" },
        {
          b: "p",
          t: "La formule la plus célèbre de Lacan, dans diverses variantes depuis les années 1950, est que l'inconscient est **structuré comme un langage**, et qu'il est le **discours de l'Autre**. Le sens : l'inconscient n'est pas un réservoir de pulsions brutes enfoui dans l'individu ; il est fait de mots et de places reçus d'autrui, avant même qu'on soit capable de parler. L'inconscient est le lieu où l'Autre parle en nous.",
        },
        {
          b: "ex",
          titre: "Le cas Dick (Mélanie Klein)",
          t: [
            "Mélanie Klein (*L'importance de la formation du symbole dans le développement du moi*, 1930) décrit un enfant de quatre ans, appelé Dick, qui ne parle presque pas, ne manifeste aucun appel et paraît indifférent à son entourage (on parlait alors de psychose infantile). Klein lui nomme sa situation : « La gare, c'est Maman », « Dick entre dans Maman ». Après ces mots, l'enfant verbalise un appel, progresse, et organise le monde autour de lui en un noyau symbolique, avec des objets substituables et la relation contenant-contenu.",
            "Lacan commente ce cas dans le *Séminaire I* (1953-1954). Il en tire qu'il n'y a pas d'inconscient « dans » le sujet : c'est le discours de Klein qui greffe sur l'enfant les premières symbolisations. D'où la formule : l'inconscient est le discours de l'Autre. Le raisonnement est discutable (l'enfant avait peut-être un équipement avant les paroles de Klein) ; il montre néanmoins comment Lacan passe d'une scène clinique à une thèse générale.",
          ],
        },
        {
          b: "rem",
          titre: "Une référence à ne pas faire glisser",
          t: "Certains manuels renvoient ce commentaire à *Écrits I*. Le passage sur Dick relève du *Séminaire I* ; Lacan revient aussi à ce cas dans l'*Écrit* qui répond à Jean Hyppolite sur la *Verneinung*. Cite le séminaire si tu cites cette analyse.",
        },
        { b: "h", t: "Mathèmes et quatre discours" },
        {
          b: "def",
          titre: "mathème",
          t: [
            "Lacan appelle **mathème** une écriture condensée, ressemblant à une formule mathématique, qui vise à être transmise sans commentaire. Les plus connus : S barré (noté S avec une barre : le **sujet divisé**), *a* (l'**objet petit a**, objet cause du désir), S₁ (le **signifiant maître**), S₂ (le **savoir**, la chaîne des signifiants).",
            "Ces barres ne sont **pas des divisions arithmétiques**. La barre marque une division du sujet et une position : le désir est « sous » le sujet, caché, et c'est lui qui le divise ou le « clive ». Freud disait déjà que le moi est *spaltbar*, « fissile ». À ne pas confondre avec la barre de fraction des mathématiques, qui a un sens précis.",
          ],
        },
        {
          b: "piege",
          titre: "« S/a » : une formule simplifiée",
          t: "Dans certains cours, la formule « S/a » (S sur a) désigne le sujet barré en rapport à l'objet. L'écriture exacte de Lacan est la **formule du fantasme**, S barré, poinçon, a (le sujet divisé en relation à l'objet-cause de son désir). L'écriture « S/a » est une simplification pédagogique ; l'**algorithme** « S sur s » de Lacan (*L'instance de la lettre dans l'inconscient*, 1957) est autre chose : le signifiant au-dessus du signifié, avec primauté du signifiant (voir, pour Saussure, le chapitre « Le langage et le signe » du domaine « Philosophie du langage »).",
        },
        {
          b: "p",
          t: "Dans le *Séminaire XVII* (*L'envers de la psychanalyse*, 1969-1970), Lacan systématise quatre **discours**, entendus comme des liens sociaux. Chaque discours se compose de quatre **places**, qu'on dispose en deux lignes : en haut, l'**agent** (à gauche) et l'**autre** (à droite) ; en bas, la **vérité** (à gauche) et la **production** (à droite). Les quatre lettres S₁, S₂, S barré et *a* occupent ces places, et l'on passe d'un discours à un autre par un quart de tour. La vérité est « sous » l'agent : elle le divise sans qu'il le sache, comme l'inconscient le fait du sujet parlant.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Discours du maître", t: "Agent : S₁ (le signifiant maître). Autre : S₂ (le savoir de l'esclave). Vérité : S barré. Production : *a* (le plus-de-jouir, que Lacan rapproche de la plus-value de Marx : au désir ce que la plus-value est au profit)." },
            { titre: "Discours de l'université", t: "Agent : S₂ (le savoir). Autre : *a*. Vérité : S₁. Production : S barré. Le savoir parle au nom d'une autorité cachée et produit un sujet divisé (l'étudiant)." },
            { titre: "Discours de l'hystérique", t: "Agent : S barré (le sujet divisé). Autre : S₁. Vérité : *a*. Production : S₂. Le sujet divisé interroge le maître et le force à produire du savoir." },
            { titre: "Discours de l'analyste", t: "Agent : *a* (l'analyste en position d'objet). Autre : S barré (le patient). Vérité : S₂. Production : S₁. L'analyste suscite chez l'analysant une parole qui produit ses propres signifiants maîtres." },
          ],
        },
        {
          b: "rem",
          t: "Dans plusieurs présentations pour non-spécialistes, ces discours sont décrits par paraphrase, et la lecture dévie parfois du schéma : un auteur avoue même ne pas comprendre le discours de l'hystérique. On s'en tient donc ici au schéma standard du *Séminaire XVII*, repris dans le *Séminaire XX* (*Encore*, 1972-1973). Comme le note ce commentaire, ce qui compte est l'idée d'un **espace de dessus et de dessous** où s'ordonnent les rapports entre discours et activités psychiques. Dans ce schéma, le langage divise l'inconscient (on ne dispose que de mots reçus) ; faute de mots, il y a **symptôme** (compromis qui exprime un désir inconscient, au sens de Freud) ; la **cure** (traitement par la parole) aide à trouver les mots.",
        },
        { b: "h", t: "Phallus, manque et topologie" },
        {
          b: "def",
          titre: "phallus, manque, signifiant",
          t: [
            "Pour Lacan, le **phallus** n'est pas l'organe : c'est le **signifiant du désir**. Le **manque** n'est pas un défaut mais une « place libre » pour un signifiant. Un **signifiant** est un élément de langage qui produit de la signification sans en avoir de fixe.",
            "Un commentateur lit ainsi : le sens vient du déplacement, qui n'est possible que si l'espace n'est pas saturé ; le trou est aussi important que le plein. Le phallus signifierait « pénétrant » (une idée peut être pénétrante et féminine), mais la pénétration suppose un pénétré, un trou.",
          ],
        },
        {
          b: "p",
          t: "Ces thèses sont l'objet de deux lectures. Les défenseurs insistent sur le statut de signifiant du phallus, qui ne renvoie pas à un sexe. Les critiques (Sabine Prokhoris, *Le sexe prescrit*, 2000 ; Luce Irigaray, *Speculum*, 1974) estiment que la « différence des sexes » ainsi pensée repose sur une conception binaire et limitée de l'espace psychique, et que le phallus continue de privilégier le masculin. On expose ici les deux, sans trancher.",
        },
        {
          b: "p",
          t: "À partir de 1972-1973, Lacan recourt à la topologie : les **nœuds borroméens** (trois ronds de ficelle noués de sorte que si l'un est coupé, les deux autres se séparent) représentent l'enlacement du réel, du symbolique et de l'imaginaire. Dans une intervention publiée en 1977, il demande au mathématicien Georges-Théodule Guilbaud (1912-2008) ce qui fait qu'il y a de l'un : le lapsus (la « bévue ») n'est pas un, et il forge le mot **unitude**, ce qui fait « rond ». Il s'interroge aussi sur le trou. L'idée est que l'unité n'appartient pas à l'inconscient.",
        },
        { b: "h", t: "L'espace de l'inconscient et la discussion de Prokhoris" },
        {
          b: "p",
          t: "Dans un cours d'épistémologie de l'espace, la séance consacrée aux psychanalystes (conçue avec Patricia Desroches) n'est pas un cours de psychanalyse mais un exposé de la manière dont ces auteurs emploient le concept d'espace. Trois ensembles : (1) y a-t-il une perception féminine et une perception masculine de l'espace (vertical dressé contre horizontal réceptif, espace domestique contre espace public) ? (2) pour Lacan, l'espace n'est pas intuitif mais **inconscient et langagier** ; (3) la critique de Lacan par Sabine Prokhoris. Si Lacan a raison, la différence éventuelle entre hommes et femmes dans la perception de l'espace est de l'ordre du concept, non de l'organisme, puisque l'inconscient n'est pas genré.",
        },
        {
          b: "p",
          t: "La thèse que l'on en retient : l'espace n'est ni une forme a priori de la sensibilité (Kant) ni un contenant (Newton), mais une **dimension de l'inconscient**, structuré comme un langage, dont la logique est celle de la libre association, du rêve, du lapsus. Elle prolonge une phrase de Freud, écrite en août 1938 et publiée à titre posthume : « la psyché est étendue, elle n'en sait rien ». Cette note (et non, comme on l'écrit parfois, l'*Abrégé de psychanalyse*) est l'origine de la formule de la « psyché étendue ».",
        },
        {
          b: "def",
          titre: "l'espace analytique de Prokhoris",
          t: [
            "Pour Prokhoris, la séance d'analyse est un **analogon du rêve** : un espace intermédiaire, une zone mixte, où les nécessités de l'existence sont suspendues (**décalage**) et où deux protagonistes dialoguent sans hiérarchie, sans échanger totalement leurs rôles (**redoublement**). Cet espace est fictif, artificiel, virtuel et **performatif** : la parole y simule le rêve, et deux personnes y simulent l'égalité. Elle ne nie pas la différence des sexes, mais refuse de réduire la pensée à l'opposition binaire et au tiers exclu.",
            "Sur le mot « performatif », voir le chapitre « Actes de langage, implicature et communication » du domaine « Philosophie du langage ».",
          ],
        },
        {
          b: "piege",
          titre: "Remettre en cause le tiers exclu n'est pas accepter les contradictions",
          t: "Le principe du **tiers exclu** dit que toute proposition est vraie ou sa négation l'est (p ∨ ¬p) ; voir le chapitre « Tautologies, contradictions, contingences » de la logique « Logique propositionnelle ». Refuser de penser par oppositions binaires peut s'accorder avec une logique sans tiers exclu (voir la logique « Logique intuitionniste ») ou à plusieurs degrés (voir le chapitre « Le vague et les degrés » de la « Logique floue »), mais **ne revient pas à rejeter la non-contradiction** : on peut ne pas admettre que, pour toute proposition, elle ou sa négation soit vraie, sans accepter qu'une proposition soit à la fois vraie et fausse.",
        },
        { b: "h", t: "Réception et critique" },
        {
          b: "p",
          t: "Lacan a des disciples fervents et des détracteurs acharnés. On lui reproche un style obscur, des répétitions et des auto-citations, un usage d'images mathématiques sans fondement rigoureux (Alan Sokal et Jean Bricmont, *Impostures intellectuelles*, 1997 ; Jacques Bouveresse, *Prodiges et vertiges de l'analogie*, 1999) ; ses défenseurs (Soury, Granon-Lafont) soutiennent le sérieux de sa topologie, au moins comme outil de pensée. On rapporte aussi des anecdotes sur la durée de ses séances et sur ses revenus : on ne les reprend pas comme des faits (elles sont rarement sourcées). Et d'ailleurs, quel qu'en soit le degré de vérité, **elles ne réfutent pas sa théorie** : conclure de la richesse d'un auteur à la fausseté de ses idées est un argument *ad hominem* (voir le chapitre « Les sophismes : les reconnaître, y répondre », logique « Argumentation formelle »).",
        },
        {
          b: "rem",
          titre: "Pour aller plus loin",
          t: "Lacan, *Écrits* (1966), *Le Séminaire XX, Encore* (1972-1973, publié en 1975) et *Le Séminaire IV, La relation d'objet* (publié en 1994) ; Élisabeth Roudinesco, *Jacques Lacan. Esquisse d'une vie, histoire d'un système de pensée* (1993) ; François Cusset, *French Theory* (2003) ; Bruce Fink, *Lacan to the Letter* (2004) ; Sabine Prokhoris, *Le sexe prescrit* (2000).",
        },
        {
          b: "retenir",
          t: [
            "Lacan : retour à Freud par le langage ; l'inconscient est structuré comme un langage et il est le discours de l'Autre.",
            "Trois registres : réel, symbolique, imaginaire. L'imaginaire est une fiction réelle, non l'irréel.",
            "Mathèmes : S barré (sujet divisé), a (objet cause du désir), S₁ (signifiant maître), S₂ (savoir) ; la barre n'est pas une division.",
            "Quatre discours (maître, université, hystérique, analyste) : quatre places (agent, autre, vérité, production), quatre lettres, rotation d'un quart de tour.",
            "L'espace et le tiers exclu chez Prokhoris : une discussion de la différence des sexes ; contester le tiers exclu n'est pas rejeter la non-contradiction.",
            "Réception partagée : fécondité clinique et philosophique pour les uns, impostures intellectuelles pour les autres ; l'anecdote sur l'auteur ne réfute pas la théorie.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "soi",
      titre: "Le soi et sa connaissance",
      blocs: [
        {
          b: "p",
          t: "Sur un point au moins, il semble que je ne puisse pas me tromper : je sais que j'existe, que je pense, que j'ai mal ou peur. Et pourtant, qui suis-je, que sais-je de mes motifs, de mes croyances, de ce qui me fait agir ? L'histoire de la philosophie oscille entre la certitude du *cogito* et la méfiance envers l'introspection. On distingue trois questions : *que* suis-je (la nature du soi), *comment* me connais-je (les voies de la connaissance de soi), et *ai-je une autorité* sur mes états mentaux (la première personne).",
        },
        { b: "h", t: "« Connais-toi toi-même »" },
        {
          b: "p",
          t: "La maxime *gnôthi seauton* était inscrite au temple d'Apollon à Delphes ; Socrate la fait sienne (Platon, *Alcibiade*, *Charmide*, *Phèdre*, et la vie « examinée » de l'*Apologie*). Un psychanalyste contemporain, Bruno Bettelheim (1903-1990), la corrige : se connaître soi-même est bon, mais pas dans toutes les situations ; souvent il vaut mieux **connaître les autres** (*Pour être des parents acceptables*, 1987 ; trad. fr. 1988). Il la prête au poète comique Ménandre (IVe-IIIe siècle avant l'ère) : c'est une erreur d'attribution. Ménandre a pu la citer ; il ne l'a pas inventée, et on ne la reprend pas sans cette correction.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Descartes", t: "Le *cogito* (*Méditations*, 1641) : tant que je pense, je suis. C'est le point d'appui d'un savoir de soi immédiat. Mais je ne sais pas encore *ce que* je suis : une chose pensante, répond Descartes (voir le chapitre « Âme, corps et dualisme »)." },
            { titre: "Hume", t: "Quand j'entre dans ce que j'appelle moi, je tombe toujours sur une perception particulière (chaleur, plaisir, douleur), jamais sur le moi seul (*Traité de la nature humaine*, I, iv, 6, 1739). Il n'y a qu'un faisceau de perceptions. Voir la section « Critique du sujet »." },
            { titre: "Kant", t: "Le « je pense » doit pouvoir accompagner toutes mes représentations (*Critique de la raison pure*, 1781, aperception transcendantale) : c'est une unité formelle, non une connaissance de ce que je suis. La psychologie rationnelle qui en fait une substance simple commet des paralogismes." },
            { titre: "Sartre", t: "*La Transcendance de l'Ego* (1936) : le moi n'habite pas la conscience, il est un objet pour elle, comme celui d'autrui. La conscience est d'abord conscience (de) soi pré-réflexive (voir le chapitre « Conscience, qualia et phénoménologie »)." },
            { titre: "Ricœur", t: "*Soi-même comme un autre* (1990) : le soi se dit en deux sens, la **mêmeté** (*idem*, ce qui reste identique) et l'**ipséité** (*ipse*, le maintien de soi par la promesse et le récit). Pour la mêmeté, voir le chapitre « Identité, individuation, universaux, parties et touts » du domaine « Métaphysique »." },
          ],
        },
        { b: "h", t: "Le clivage du moi et l'auto-analyse" },
        {
          b: "def",
          titre: "clivage du moi, réflexivité",
          t: [
            "Pour Freud, le moi est à la fois **objet** et **agent** de connaissance : il peut se prendre lui-même pour objet d'examen. La **réflexivité** est cette capacité de la pensée à se prendre pour objet. Le **clivage du moi** (*Ichspaltung*, qu'il décrit dans un texte de 1938) est la coexistence, dans le moi, de deux attitudes opposées envers la réalité : l'une reconnaît, l'autre dénie.",
            "Freud pratique l'**auto-analyse** à partir de 1897, d'abord à travers l'analyse de ses rêves. Elle montre qu'on peut se prendre pour objet, mais elle suppose des appuis extérieurs (une correspondance, un interlocuteur) : l'un des enseignements de la psychanalyse est que la connaissance de soi passe par autrui.",
          ],
        },
        { b: "h", t: "L'introspection est-elle fiable ?" },
        {
          b: "p",
          t: "L'**introspection** est la perception interne de ses propres états. Locke l'appelle *réflexion* (*Essai*, II, i) ; les empiristes la tiennent pour la source de nos idées des opérations de l'esprit (voir le chapitre « Les sources du savoir : perception, raison, a priori et innéité » du domaine « Théorie de la connaissance »). Deux défauts sont souvent notés. Elle peut me tromper : Nisbett et Wilson (1977) ont montré que les sujets donnent des raisons de leurs choix qui ne correspondent pas aux vraies causes, et les inventent sans le savoir (**confabulation**). Et elle ne dit rien sur les processus qui produisent mes états : elle donne le contenu de la pensée, non son mécanisme.",
        },
        { b: "h", t: "L'autorité de la première personne" },
        {
          b: "def",
          titre: "autorité de la première personne",
          t: "On appelle **autorité de la première personne** la thèse selon laquelle chacun a, en général, un accès privilégié à ses propres états mentaux : si je dis « j'ai mal » ou « je crois qu'il pleut », on me croit plus qu'un observateur, et il est étrange que je me trompe. Elle ne dit pas que je sois infaillible, ni que mes états soient transparents.",
        },
        {
          b: "p",
          t: "Pour Davidson (« First Person Authority », 1984), cette autorité est réelle, mais elle n'implique pas que le point de vue de la première personne puisse être éliminé, ni qu'on le sépare de la troisième personne : les deux points de vue sont **interdépendants**. Pour attribuer des états mentaux à quelqu'un, on interprète ses paroles en supposant sa rationalité (principe de charité) ; il faut donc que le locuteur ait été compris et qu'il se comprenne en même temps. Cette lecture, en un sens kantienne, est développée par Rovane (1986, 1990) ; elle ne réduit pas la première personne à la troisième, contrairement à ce que lui reprochent Madell (1988) et, à sa suite, Cayla (1991), qui voient dans la perspective à la première personne un point de vue **ineffaçable** du mental.",
        },
        {
          b: "rem",
          titre: "Externalisme et connaissance de soi",
          t: "Si le contenu de mes pensées dépend de mon environnement (voir le chapitre « Intentionnalité, croyance et contenu mental »), puis-je savoir ce que je pense sans enquêter sur lui ? Davidson (« Knowing One's Own Mind », 1987) et Burge (1988) répondent que oui : je n'ai pas besoin de déduire mon contenu de mon milieu pour le penser ; la dépendance est constitutive, non inférentielle. Le débat continue (le « paradoxe de McKinsey », 1991) : on peut alors savoir a priori ce que l'on pense, et en déduire des faits du monde, ce qui paraît absurde.",
        },
        {
          b: "retenir",
          t: [
            "Trois questions : la nature du soi, les voies de la connaissance de soi, l'autorité de la première personne.",
            "Delphes et Socrate : la maxime n'est pas de Ménandre ; Bettelheim lui préfère « connais les autres » (empathie).",
            "L'introspection est un accès privilégié, non infaillible : les confabulations montrent qu'on invente parfois ses raisons.",
            "Davidson : l'autorité de la première personne est compatible avec l'interdépendance des points de vue de première et de troisième personne.",
          ],
        },
        { b: "h", t: "Ignorance de soi et connaissance de Dieu : Rāzī" },
        {
          b: "p",
          t: "Dans la troisième section du *Dhamm* (le « pessimisme épistémologique » de Rāzī), la connaissance de soi joue un rôle dans l'argument sceptique. D'une part, on sait immédiatement que son soi existe ; d'autre part, sa **nature** reste obscure, comme le montre le conflit des théories sur l'homme et sur l'âme (voir le chapitre « Âme et volonté dans la tradition islamique »). Or une théorie de la connaissance suppose une notion du soi connaissant : si le connaisseur est incertain, la notion de connaissance l'est aussi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Connaître Dieu suppose qu'on se connaisse soi-même. (prémisse 1)",
            "Nous ne connaissons pas la nature de notre soi. (prémisse 2)",
            "Donc nous ne pouvons pas connaître Dieu avec certitude. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Rāzī cite, à l'appui de la première prémisse, un adage (*Risāla fī l-nafs*) et des vers persans de Sanāʾī (*Ḥadīqat al-ḥaqīqa*) : en substance, comment connaîtras-tu Dieu, toi qui ignores ta propre nature ? L'adage « qui se connaît connaît son Seigneur » est très souvent cité comme parole prophétique ; plusieurs savants du ḥadīth ne le tiennent pas pour établi comme tel. On le cite donc comme sentence des maîtres du soufisme et de la sagesse, non comme ḥadīth. Le caractère de l'argument est typique d'un sceptique : il utilise les limites de notre savoir de nous-mêmes pour affaiblir tout savoir ; la réponse qu'on peut y faire est que **savoir qu'on est** (immédiat) n'exige pas **savoir ce qu'on est** (ce qui est un résultat de l'enquête). Voir le chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ».",
        },
        {
          b: "rem",
          titre: "Ce que le Coran dit du rapport à soi",
          t: [
            "« وَفِىٓ أَنفُسِكُمْ أَفَلَا تُبْصِرُونَ » (Coran 51:21). Traduction : « et en vous-mêmes. Ne voyez-vous donc pas ? » Le verset invite à lire des signes de Dieu dans la constitution de l'être humain.",
            "« وَلَا تَكُونُوا۟ كَٱلَّذِينَ نَسُوا۟ ٱللَّهَ فَأَنسَىٰهُمْ أَنفُسَهُمْ أُو۟لَٰٓئِكَ هُمُ ٱلْفَٰسِقُونَ » (Coran 59:19). Traduction : « Ne soyez pas comme ceux qui ont oublié Dieu : Il leur a fait oublier leurs propres personnes. Ceux-là sont les pervers. » L'oubli de Dieu est ici lié à l'oubli de soi : le verset fait de la connaissance de soi une affaire à la fois cognitive et morale.",
            "« بَلِ ٱلْإِنسَٰنُ عَلَىٰ نَفْسِهِۦ بَصِيرَةٌ وَلَوْ أَلْقَىٰ مَعَاذِيرَهُۥ » (Coran 75:14-15). Traduction : « Bien plus, l'homme a sur lui-même une claire vision, même s'il avance ses excuses. » Les exégètes lisent souvent ici que l'homme sait, au fond, ce qu'il a fait : c'est une vue proche de ce que la philosophie appelle l'**auto-tromperie** (voir la section « Affects, thymos et émotions »).",
          ],
        },
        { b: "h", t: "Connaître autrui : l'empathie" },
        {
          b: "def",
          titre: "empathie (Einfühlung)",
          t: "L'**empathie** est la compréhension d'autrui par résonance avec ses propres états vécus, par opposition à la compréhension purement verbale ou explicative. Le mot allemand *Einfühlung*, « sentir de l'intérieur », vient de l'esthétique (Robert Vischer, 1873 ; Theodor Lipps) ; Edith Stein lui consacre un livre (*Sur le problème de l'empathie*, 1917), Max Scheler une analyse de la **sympathie** (1913). Le rapport avec la distinction de Dilthey entre *expliquer* (la nature) et *comprendre* (la vie psychique) est étroit.",
        },
        {
          b: "p",
          t: "Bettelheim (*Pour être des parents acceptables*, 1987) en tire une thèse pratique : il n'existe pas de recette générale pour être de « bons parents », car la relation parents-enfants est en grande partie inconsciente et passe par un langage masqué et individualisé. Le seul conseil est de rechercher l'empathie, en renonçant à imposer à l'avance son discours, sa volonté, ses sentiments. Son argument se reconstruit ainsi :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Pour savoir ce que l'on demande à l'enfant, il faut l'entendre. (prémisse 1)",
            "Freud : il existe une sympathie entre inconscients ; on comprend l'inconscient d'un tiers par le sien. (prémisse 2)",
            "L'amour, la colère, l'angoisse ne s'expliquent pas par des mots : ils se reconnaissent si on les a vécus. (prémisse 3)",
            "Les poètes recourent au langage symbolique (métaphore, allégorie), qu'on lit entre les lignes. (prémisse 4)",
            "Donc notre esprit rationnel comprend ce que les enfants disent, tandis que l'inconscient, par une « projection dans l'objet de la contemplation », les relie à nos propres expériences : en les comprenant, on se comprend mieux. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Freud avait déjà comparé l'inconscient du médecin à un récepteur tourné vers l'inconscient du patient (*Conseils aux médecins sur le traitement analytique*, 1912). L'argument est fragile : la prémisse 2 présuppose la théorie qu'il faut établir, et la conclusion glisse de « comprendre l'autre » à « se comprendre soi ». Il garde une valeur de méthode. À noter : l'autorité de Bettelheim a été sérieusement contestée après sa mort (sur ses titres et sur ses pratiques) ; l'argument se juge sur ses raisons, non sur son auteur.",
        },
        {
          b: "rem",
          titre: "Le problème des autres esprits",
          t: "Comment savoir qu'autrui a un esprit, et ce qu'il y a dans cet esprit ? L'**argument par analogie** (Mill, 1865 ; Russell) infère : mon corps et mes états sont liés, autrui a un corps semblable, donc il a des états semblables. On lui reproche de généraliser à partir d'un seul cas. Wittgenstein répond que nous ne déduisons pas les états d'autrui : nous les voyons dans ses conduites (critères). Les théories contemporaines (théorie-théorie, simulation) sont exposées au chapitre « Intentionnalité, croyance et contenu mental » ; on ne les répète pas. L'empathie en est une version : elle suppose qu'on utilise ses propres états comme modèle de ceux d'autrui.",
        },
        {
          b: "retenir",
          t: [
            "Argument de l'ignorance de soi (Rāzī) : connaître Dieu suppose se connaître ; nous ignorons la nature du soi ; donc pas de certitude sur Dieu. La réponse : exister n'est pas connaître sa nature.",
            "Le Coran lie connaissance de soi, signes de Dieu et oubli de soi (51:21, 59:19, 75:14-15).",
            "Empathie : comprendre autrui par résonance avec ses propres états vécus ; elle diffère de l'explication.",
            "Bettelheim : pas de recette, mais l'empathie ; l'argument suppose la théorie de Freud.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "critique-sujet",
      titre: "Critique du sujet",
      blocs: [
        {
          b: "p",
          t: "Le **sujet** est, dans la tradition cartésienne, l'instance qui pense, juge et décide, identique à elle-même et source de ses pensées. Le XXe siècle l'a beaucoup attaqué. On distingue plusieurs critiques, qui ne se confondent pas : une critique par le **langage** (on ne pense pas seul), une critique par la **grammaire** (le sujet est un effet de la phrase), une critique par l'**analyse** de l'expérience (il n'y a que des perceptions), une critique par l'**inconscient** (le moi n'est pas maître chez lui, voir la section « Freud et l'inconscient »).",
        },
        { b: "h", t: "Le langage est public" },
        {
          b: "p",
          t: "Un argument s'appuie sur le fait que penser demande un langage et que le langage est public. Reconstruit :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Penser exige un langage. (prémisse 1)",
            "Un langage est public : il n'existe pas de langage purement privé (Wittgenstein, *Recherches philosophiques*, § 243 et suivants). (prémisse 2)",
            "Donc ma pensée n'est pas purement subjective. (de 1 et 2)",
            "Donc le sujet cartésien comme source unique de la pensée est mis en cause. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Les formules qu'on rencontre à ce sujet sont frappantes. Nietzsche remarque qu'une pensée vient quand « elle » veut, non quand « je » veux (*Par-delà bien et mal*, § 17) : dire « je pense » est déjà trop, car l'acte est précédé d'une grammaire qui exige un sujet pour tout verbe. Dans la *Généalogie de la morale* (I, § 13), il écrit qu'il n'y a pas d'être derrière l'agir : l'agent est une fiction ajoutée à l'action ; et dans le *Crépuscule des idoles*, il dit que nous ne nous débarrassons pas de Dieu parce que nous croyons encore à la grammaire. Lichtenberg (1742-1799) avait déjà suggéré de dire « il pense » comme on dit « il éclaire ». Un cours rapporte la formule « la pensée a lieu, donc je ne suis pas » ; on ne l'attribue à personne sans vérifier.",
        },
        {
          b: "piege",
          titre: "L'étape faible : de la publicité du langage à l'absence de sujet",
          t: "L'argument est valide seulement si on ajoute une prémisse cachée : *si ma pensée n'est pas purement subjective, alors le sujet n'existe pas* (ou n'est pas source de ma pensée). Or **la publicité du langage ne prouve pas l'inexistence du sujet** : on peut parler une langue commune et être celui qui, ici et maintenant, la parle et la comprend. L'indexical « je » (voir la section « Le soi et sa connaissance ») montre que la première personne est inéliminable dans l'usage. Le passage de (3) à (4) est donc le maillon faible. Ce qu'on peut tirer des prémisses 1 et 2, c'est que le sujet n'est pas la *seule* source de sa pensée.",
        },
        { b: "h", t: "Hume, Kant, Sartre : un sujet sans substance" },
        {
          b: "p",
          t: "Les trois positions présentées dans la section « Le soi et sa connaissance » sont des critiques différentes du sujet-substance : le sujet est un faisceau (Hume), une unité formelle (Kant), un objet pour la conscience et non son habitant (Sartre). Hume avoue d'ailleurs, dans l'Appendice de 1740 au *Traité*, ne pas savoir expliquer ce qui unit les perceptions. Le débat reprend dans la section « Identité personnelle : Locke, Parfit » avec la critique de la substance. On retrouve ici le **réductionnisme** : le soi n'est rien de plus que ses éléments.",
        },
        { b: "h", t: "Deleuze : peut-on se passer du sujet ?" },
        {
          b: "p",
          t: "Gilles Deleuze (1925-1995) et Félix Guattari rejettent le sujet dans *L'Anti-Œdipe* (1972) et *Mille plateaux* (1980) : le sujet est une fiction idéaliste, et le « schizo » est un moi clivé, un agencement de flux. Mais dans *Logique de la sensation* (1981) et *Le Pli* (1988), Deleuze décrit un individu **affecté**, un quasi-sujet hérité de l'empirisme de Hume (*Empirisme et subjectivité*, 1953), qui sent et qui réfléchit ce qu'il sent. Une contradiction apparente en résulte, qu'on peut présenter comme un dilemme.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Il n'y a pas de sujet. (thèse des années 1970)",
            "Pourtant, un être humain individuel doit pouvoir se soucier de lui et réfléchir ce qu'il sent, créer des concepts, avoir une forme de conscience. (thèse des années 1980-1990)",
            "Tout souci de soi suppose un soi. (prémisse)",
            "Donc (1) et (2) semblent incompatibles.",
          ],
        },
        {
          b: "p",
          t: "Le dilemme n'est apparent que si on prend « sujet » en un seul sens. La réponse visée par Deleuze est un **mécanisme immanent** reliant sensation, sens et affects en un continuum : on passe d'une logique du sens à une logique de la sensation sans réinvestir un sujet préalable. Il y a un soi, mais il est **produit** et non donné : chez Hume, déjà, le sujet se constitue dans le donné, par les principes d'association et les passions. La thèse (3) vaut pour un soi, non pour un sujet-substance. Ce n'est pourtant qu'une solution possible : à présenter comme un **problème ouvert**. On le rapproche du dernier Foucault (*Histoire de la sexualité*, III, *Le souci de soi*, 1984), qui parle de subjectivation : un sujet qui se fait par des pratiques.",
        },
        {
          b: "rem",
          titre: "Foucault et « la mort de l'homme »",
          t: "À la fin des *Mots et les choses* (1966), Foucault annonce que « l'homme » comme objet de savoir (figure née aux alentours de 1800) pourrait s'effacer, « comme à la limite de la mer un visage de sable ». C'est une thèse sur l'histoire des sciences humaines, non sur l'existence des personnes.",
        },
        {
          b: "retenir",
          t: [
            "Quatre critiques du sujet : par le langage, par la grammaire, par l'analyse de l'expérience (Hume), par l'inconscient.",
            "L'argument de la publicité du langage ne prouve pas que le sujet n'existe pas : le maillon faible est le passage de (3) à (4).",
            "Nietzsche : l'agent est une habitude grammaticale ; Lichtenberg : « il pense » ; Hume : faisceau ; Kant : unité formelle ; Sartre : un moi qui est objet.",
            "Deleuze : contradiction apparente entre rejet du sujet et individu affecté ; réponse : un soi produit, constitué dans le donné ; problème ouvert.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "affects",
      titre: "Affects, thymos et émotions",
      blocs: [
        {
          b: "p",
          t: "Nous ne sommes pas que des penseurs : nous avons peur, nous aimons, nous nous irritons, nous traversons des humeurs. La philosophie de l'esprit a longtemps traité ces états comme secondaires par rapport à la connaissance. Ils sont aujourd'hui au centre de la psychologie, des neurosciences (voir le chapitre « Neurosciences cognitives et alternatives au cognitivisme » pour Damasio, qu'on ne répète pas) et de la philosophie morale. On commence par les mots, puis on passe aux grandes théories.",
        },
        { b: "h", t: "Les mots de la vie affective" },
        {
          b: "cartes",
          items: [
            { titre: "Affect", t: "Mot le plus large. Chez Spinoza (*Éthique*, III, 1677), toute modification subie par un corps et par l'idée de ce corps ; trois affects primitifs : le désir, la joie, la tristesse. En psychologie, la tonalité plaisante ou pénible d'un état. À ne pas confondre avec l'**effet**, ce qu'une cause produit." },
            { titre: "Émotion", t: "Réaction brève, intense, tournée vers un objet (j'ai peur *de* ce chien), avec composantes corporelles, expressives, évaluatives et motivationnelles. L'émotion est **intentionnelle** au sens de Brentano (voir le chapitre « Intentionnalité, croyance et contenu mental »)." },
            { titre: "Humeur", t: "Disposition diffuse et durable, sans objet précis (être de bonne ou de mauvaise humeur). Les psychiatres parlent de **trouble thymique** (ou de l'humeur) pour la dépression et la manie." },
            { titre: "Sentiment", t: "État affectif plus stable et plus élaboré, souvent dirigé vers une personne ou une valeur (amitié, admiration, honte)." },
            { titre: "Passion", t: "Chez Descartes (*Les Passions de l'âme*, 1649), toute perception ou émotion que l'âme subit par le corps (six passions primitives : admiration, amour, haine, désir, joie, tristesse). Chez Kant (*Anthropologie*, 1798), la passion est une inclination durable, qui se distingue de l'émotion (*Affekt*) brève et violente." },
          ],
        },
        {
          b: "def",
          titre: "euphorie et dysphorie",
          t: "Du grec *eu* (bien) et *dys* (mal), joints à *pherein* (porter) : l'**euphorie** est un état de bien-être, souvent exalté ; la **dysphorie** est son contraire, un état de malaise, d'irritabilité ou de tristesse sans cause précise. Ces mots décrivent la *tonalité* de l'humeur (sa valence), non son intensité.",
        },
        { b: "h", t: "Le thymos et la tripartition" },
        {
          b: "p",
          t: "Platon (*République*, IV, 439e-441c ; *Phèdre*, 246a) distingue trois parties de l'âme : la raison (*logistikon*), le **cœur** ou l'ardeur (*thymoeides*) et le désir (*epithymêtikon*). La tripartition elle-même est présentée au chapitre « Âme, corps et dualisme », qu'on ne répète pas. On ajoute ici ce qui concerne les affects. Le **thymos** (θυμός) est le siège du courage, de l'indignation, de l'ardeur, du sens de l'honneur. Il peut s'allier à la raison pour dominer le désir (l'histoire de Léontios, qui se met en colère contre lui-même pour avoir regardé des cadavres, en donne l'exemple) ou s'allier au désir contre elle. Le *thymoeides* est la partie « irascible » de l'âme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Thymos chez Platon", t: "Un des trois principes de l'âme : l'ardeur qui se met au service de la raison pour défendre le juste. Mot moderne dérivé : **thymique**, relatif à l'humeur." },
            { titre: "Thymique en psychologie", t: "Se dit de ce qui concerne l'humeur : un **trouble thymique** est un trouble de l'humeur (dépression, trouble bipolaire). Il n'a pas le sens platonicien, mais le mot a la même racine." },
            { titre: "Une triple lecture", t: "Selon l'auteur du *Vocabulaire de métaphysique moderne*, le *thymos* est le « cœur » de l'âme au niveau psychospirituel, qu'il oppose au cœur psychosomatique, et il aligne trois niveaux : le cardiaque (exocosme), le thymique des psychologues (mésocosme) et le thymos platonicien (endocosme). C'est une thèse d'auteur, qui ne fait pas autorité." },
            { titre: "Un faux ami : l'enthymème", t: "Ne confonds pas *thymos* (ardeur) avec l'**enthymème**, syllogisme abrégé dont une prémisse est sous-entendue : voir le chapitre « Raisonnements composés » de la logique « Syllogistique »." },
          ],
        },
        {
          b: "rem",
          titre: "Une mise en garde sur les sources",
          t: "Le texte de l'auteur cité associe encore au thymos l'*homakoeion* de Pythagore (l'école des « auditeurs ») et trois valeurs (*aretê*, *ponos*, *philia*). Ces rapprochements ne sont pas vérifiables ici et on ne les reprend pas. Note aussi que l'*epithymêtikon* désigne chez Platon les **appétits**, non une « personnalisation sous-jacente ».",
        },
        {
          b: "histoire",
          titre: "Trois parties de l'âme dans la tradition islamique",
          t: "Miskawayh (m. 421/1030, *Tahdhīb al-akhlāq*) reprend d'après Platon trois facultés : l'**appétitive** (*shahwiyya*), l'**irascible** (*ghaḍabiyya*) et la **rationnelle** (*nāṭiqa*), dont l'équilibre fait les vertus. Al-Ghazālī (*Iḥyāʾ ʿulūm al-dīn*) parle de même de l'appétit (*shahwa*) et de la colère (*ghaḍab*), qu'il faut maintenir sous la conduite de l'intellect (*ʿaql*) et de la loi. On y retrouve la structure du *thymos* et du désir, avec une dimension spirituelle propre ; pour les vertus, voir le chapitre « Bonheur, sagesse et vertus » du domaine « Morale et métaéthique ».",
        },
        { b: "h", t: "Que sont les émotions ? Les grandes théories" },
        {
          b: "cartes",
          items: [
            { titre: "Théorie périphérique (James-Lange)", t: "William James (« What is an emotion? », 1884) et Carl Lange (1885) : l'émotion est la perception des changements du corps. Je n'ai pas peur *parce que* je tremble ; je tremble, et c'est ce que j'appelle peur. Objection (Cannon, 1927) : les mêmes modifications corporelles accompagnent des émotions différentes." },
            { titre: "Théorie à deux facteurs (Schachter et Singer, 1962)", t: "L'émotion résulte d'une activation physiologique et de l'interprétation cognitive qu'on en fait. Elle a inspiré les théories de l'**évaluation** (*appraisal* : Arnold, 1960 ; Lazarus)." },
            { titre: "Théories cognitives", t: "Les stoïciens voyaient dans la passion un jugement faux sur un bien ou un mal ; Martha Nussbaum (*Upheavals of Thought*, 2001) y revient : l'émotion est un jugement évaluatif sur ce qui compte pour ma vie. Objection : un enfant ou un animal peut avoir peur sans juger." },
            { titre: "Émotions de base (Darwin, Ekman)", t: "Darwin (*L'Expression des émotions chez l'homme et les animaux*, 1872) tient l'expression de certaines émotions pour innée et universelle ; Ekman (années 1970) en dresse la liste (peur, colère, joie, tristesse, dégoût, surprise). Les constructionnistes (Barrett) répondent que les catégories sont apprises." },
            { titre: "Sartre", t: "Sartre (*Esquisse d'une théorie des émotions*, 1939) : l'émotion est une manière de transformer magiquement le monde quand l'action échoue (je m'évanouis pour échapper au danger)." },
          ],
        },
        {
          b: "p",
          t: "Pour organiser ces thèses, on distingue deux questions : l'émotion est-elle plutôt une **sensation corporelle** ou un **jugement** ? est-elle naturelle (universelle) ou construite (culturelle) ? Les théories contemporaines sont mixtes. Une représentation courante de la vie affective la décrit par deux axes : la **valence** (plaisir ou déplaisir) et l'**activation** (calme ou excité) : le « circumplexe » de Russell (1980). Le chapitre « Rāzī : plaisir, douleur et pessimisme » (domaine « Morale et métaéthique ») traite la nature du plaisir et de la douleur ; on n'y revient pas.",
        },
        {
          b: "rem",
          t: [
            "La tradition islamique ne sépare pas la vie affective de la relation à Dieu. Le Coran dit : « ٱلَّذِينَ ءَامَنُوا۟ وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ ٱللَّهِ أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ » (Coran 13:28). Traduction : « ceux qui ont cru et dont les cœurs s'apaisent par l'évocation de Dieu. Oui, c'est par l'évocation de Dieu que les cœurs s'apaisent. »",
            "Le verset dit ce qui apaise le cœur (*qalb*), non pas la théorie complète de l'émotion ; il invite à voir que la sérénité est une affaire de sens plus que de simple réglage physiologique, sans nier le rôle du corps.",
          ],
        },
        { b: "h", t: "Équilibre mental, syntonie, normalité" },
        {
          b: "p",
          t: "Qu'est-ce qu'un esprit équilibré ? Jean Alphonse (*Vocabulaire de métaphysique moderne*, 2004) soutient que l'équilibre mental ne se mesure pas à une « pensée unique » (une norme extérieure et collective, que d'autres appellent psychoses collectives) mais à la **maîtrise de ses propres opérations intellectives**. L'idée distingue la norme extérieure de la maîtrise intérieure. Elle rejoint deux idées classiques : la **normalité statistique** (ce qui est fréquent) n'est pas la **normalité normative** (ce qui est bon) ; et le pathologique n'est pas simplement un écart (Canguilhem, *Le Normal et le pathologique*, 1943). Quant aux « psychoses collectives », c'est une métaphore : Freud (*Psychologie des foules et analyse du moi*, 1921) et Le Bon (1895) décrivent des conduites de foule, non de véritables troubles.",
        },
        {
          b: "def",
          titre: "syntonie",
          t: "Du grec *syn* (avec) et *tonos* (ton). En musique, un rapport avec la tonique (comma syntonique). En psychologie, l'**accord psychique et thymique avec l'entourage** : Eugen Bleuler appelle *syntone* un tempérament en harmonie avec son milieu, chaleureux et ouvert, par opposition au tempérament replié sur lui-même. L'auteur du *Vocabulaire* y voit l'ambiance d'unisson psychique entre des personnes.",
        },
        { b: "h", t: "Quand les passions l'emportent : faiblesse de la volonté et auto-tromperie" },
        {
          b: "p",
          t: "Les affects peuvent nous faire agir contre ce que nous jugeons meilleur. Ce phénomène porte un nom grec, l'**akrasia** (faiblesse de la volonté) : faire A tout en jugeant qu'il vaudrait mieux faire B (Aristote, *Éthique à Nicomaque*, VII ; voir le chapitre « Bonheur, sagesse et vertus » pour l'analyse d'Aristote et de Socrate, qu'on ne répète pas). Or cela pose un problème d'explication rationnelle : comment un agent peut-il agir *intentionnellement* contre son propre meilleur jugement ? Même question pour l'**auto-tromperie** (*self-deception* ; en français, parfois « mauvaise foi », terme que Sartre emploie au sens d'un mensonge à soi) : on se cache une vérité qu'on connaît.",
        },
        {
          b: "def",
          titre: "esprit partitionné",
          t: "La solution de Davidson (« How is weakness of the will possible? », 1970 ; « Paradoxes of Irrationality », 1982) **partitionne** l'esprit : il y a, dans un même sujet, plusieurs « systèmes » ou sous-ensembles de croyances et de désirs, relativement indépendants, dont chacun est rationnel en lui-même, tandis que leur rapport ne l'est pas. Ronald de Sousa (« Rational Homunculi », 1976) parle de petits homoncules rationnels. Un tel cadre fait écho à la division freudienne (moi, ça, surmoi), que Davidson reprend comme modèle d'explication.",
        },
        {
          b: "piege",
          titre: "Le risque de l'homoncule",
          t: "Postuler des sous-systèmes déplace le problème (comme le « petit homme dans la tête » d'une explication de la perception : voir le chapitre « Âme, corps et dualisme ») : si chaque sous-système est un agent rationnel, comment s'articulent-ils ? La réponse de Davidson est que les sous-systèmes n'ont pas à être des agents complets, mais des **compartiments** : la rationalité y est locale.",
        },
        {
          b: "retenir",
          t: [
            "Affect, émotion, humeur, sentiment, passion : cinq mots à ne pas confondre ; euphorie et dysphorie décrivent la valence de l'humeur.",
            "Thymos : l'ardeur et le courage (Platon), distinct du désir ; thymique : relatif à l'humeur ; ne le confonds pas avec l'enthymème.",
            "Théories de l'émotion : sensation (James-Lange), deux facteurs (Schachter-Singer), jugement (Stoïciens, Nussbaum), émotions de base (Darwin, Ekman), transformation magique (Sartre).",
            "Équilibre mental : maîtrise de ses opérations plutôt que conformité à la norme ; la normalité statistique n'est pas normative.",
            "Akrasia et auto-tromperie : Davidson partitionne l'esprit en sous-systèmes ; le risque est de retomber dans l'homoncule.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "identite",
      titre: "Identité personnelle : Locke, Parfit",
      blocs: [
        {
          b: "p",
          t: "Tu n'es plus l'enfant que tu as été : ton corps, tes goûts, tes croyances, presque tous tes souvenirs ont changé. Pourtant on dit de la même personne qu'elle a grandi, vieilli, mérité une récompense ou une peine. Qu'est-ce qui fait qu'une personne à un moment est la même qu'une personne à un autre ? C'est le problème de l'**identité personnelle**. Il est voisin de l'identité d'un objet à travers le temps (le navire de Thésée, les parties qui changent), traitée au chapitre « Identité, individuation, universaux, parties et touts » du domaine « Métaphysique » ; on s'y reporte pour les notions générales d'identité numérique, de persistance et de changement. Ici, on ne s'occupe que de ce qui est propre aux **personnes** : la conscience de soi, la mémoire, la responsabilité, et le fait que mon propre avenir m'importe d'une façon particulière.",
        },
        {
          b: "def",
          titre: "critère d'identité personnelle",
          t: "Un **critère d'identité personnelle** est une condition nécessaire et suffisante pour qu'une personne P1 au temps t1 soit identique à une personne P2 au temps t2. Les grandes familles : le critère **psychologique** (mémoire, continuité des croyances, des intentions, du caractère), le critère **corporel** (le même corps ou le même cerveau), le critère **animal** (le même organisme vivant), et la thèse selon laquelle l'identité est un **fait ultime** (une âme, un ego), que ces critères ne font que révéler.",
        },
        { b: "h", t: "Locke : la personne et la conscience" },
        {
          b: "histoire",
          titre: "Un chapitre ajouté en 1694",
          t: "John Locke (1632-1704) publie l'*Essai sur l'entendement humain* en 1689. Le chapitre « De l'identité et de la diversité » (livre II, chapitre 27) n'est ajouté qu'à la deuxième édition (1694), à la demande de son ami Molyneux. Il y fonde la discussion moderne : on y trouve la plus ancienne définition de la **personne** par la conscience de soi, et l'idée que l'identité d'une substance (âme, corps) et celle d'une personne sont deux questions différentes.",
        },
        {
          b: "def",
          titre: "personne (Locke)",
          t: "La **personne** est, selon Locke (*Essai*, II, 27, § 9), « un être pensant et intelligent, doué de raison et de réflexion, qui peut se considérer soi-même comme le même, en différents temps et lieux ». C'est la **conscience** (*consciousness*) qui rend la personne une et la même : ce par quoi je me tiens pour le même que celui qui a agi, senti, pensé autrefois. La conscience s'étend aussi loin dans le passé que le souvenir ; on interprète donc ce critère comme **mémoire**.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La personne est un être qui se saisit comme le même en différents temps. (prémisse 1)",
            "Cette identité tient à la conscience (au souvenir), non à la substance qui la porte (corps ou âme). (prémisse 2)",
            "Donc la même substance pensante pourrait porter deux personnes (si deux consciences ne communiquent pas), et une même personne pourrait passer d'une substance à une autre. (conclusion)",
          ],
        },
        {
          b: "ex",
          titre: "Le prince et le savetier",
          t: "Locke (§ 15) imagine l'âme d'un prince, avec ses souvenirs, qui entre dans le corps d'un savetier dont l'âme a quitté le corps. Le savetier-prince se souvient de la vie du prince et se tient pour lui, quoique le corps soit celui du savetier : chacun jugerait, dit Locke, que c'est le même prince, la même *personne*, alors que l'*homme* (l'animal d'une certaine espèce) est celui du savetier. Il distingue ainsi l'**homme**, la **substance** et la **personne** : l'un peut rester identique pendant que l'autre change, et inversement.",
        },
        {
          b: "rem",
          titre: "La personne est un « terme de tribunal »",
          t: [
            "Locke ajoute que « personne » est un **terme judiciaire** (*forensic*, § 26) : il désigne ce à quoi s'attachent la responsabilité, le mérite et le blâme. Je ne suis responsable que de ce que je me reconnais avoir fait ; au jugement dernier, personne n'aura à répondre de ce dont il n'a pas conscience (§ 22).",
            "Ce lien entre identité personnelle et responsabilité est capital pour la théologie. La tradition islamique affirme que chacun répondra de ses actes : « فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُۥ وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُۥ » (Coran 99:7-8). Traduction : « Celui qui aura fait le poids d'un atome de bien le verra, et celui qui aura fait le poids d'un atome de mal le verra. » La responsabilité suppose que la personne jugée soit la même que celle qui a agi ; on y revient plus bas. Le chapitre « Obligation et pouvoir ; rétribution » (domaine « Morale et métaéthique ») traite la rétribution : on n'y revient pas ici.",
          ],
        },
        { b: "h", t: "Butler et Reid : deux objections" },
        {
          b: "cartes",
          items: [
            { titre: "Butler : la circularité (1736)", t: "Joseph Butler (*Dissertation sur l'identité personnelle*, en appendice de *L'Analogie de la religion*, 1736) objecte que la conscience de mon identité **présuppose** mon identité et ne peut donc pas la constituer : je ne me souviens que de ce que *j'ai* vécu. Définir l'identité par la mémoire est donc circulaire." },
            { titre: "Reid : le paradoxe de l'officier (1785)", t: "Thomas Reid (*Essais sur les facultés intellectuelles de l'homme*, 1785) imagine un garçon fouetté pour avoir volé des fruits, devenu officier courageux, puis général. L'officier se souvient du fouet ; le général se souvient de la prise du drapeau, mais plus du fouet. Selon Locke, l'officier est le garçon, le général est l'officier, mais le général n'est pas le garçon : l'identité n'est plus transitive." },
          ],
        },
        {
          b: "argument",
          premisses: ["p", "q", "(p ∧ q) → r"],
          conclusion: "r",
          legende: "Le paradoxe de Reid, avec p : « l'officier est le garçon », q : « le général est l'officier », r : « le général est le garçon ». Locke accepte p et q ; la transitivité de l'identité (troisième prémisse) donne r ; or d'après le critère de la mémoire, r est faux. Le critère mnésique est donc incompatible avec la transitivité de l'identité.",
        },
        {
          b: "p",
          t: "Il n'y a que trois issues : abandonner la transitivité (impossible : c'est une propriété de l'**identité** au sens strict), abandonner le critère de la mémoire (on retombe sur le corps ou l'âme), ou **réformer** le critère. C'est ce qu'on fait ensuite : Grice (1941) propose de remplacer le souvenir direct par une **chaîne** de souvenirs qui se chevauchent : le général se souvient de l'officier, qui se souvient du garçon, donc le général appartient à la même chaîne, même s'il ne se souvient plus du fouet. Shoemaker (1970) répond à Butler avec le **quasi-souvenir** : un état qui ressemble à un souvenir et qui est causé de la bonne manière par une expérience passée, sans présupposer que ce soit *mon* expérience ; la mémoire ordinaire est le cas où l'expérience quasi-remémorée est la mienne. La circularité disparaît.",
        },
        {
          b: "rem",
          titre: "Pourquoi la mémoire n'est pas nécessaire à l'identité",
          t: "Le raisonnement de Reid donne un résultat utile. Si A se souvient d'être B, si B est C (ou se souvient d'être C), et si A ne se souvient pas d'être C, peut-on conclure que A est C ? **Oui**, si l'identité est transitive : A = B et B = C donnent A = C. Donc l'absence de souvenir ne suffit pas à empêcher l'identité : la mémoire n'est pas **nécessaire** à l'identité personnelle (même si elle en est un signe).",
        },
        { b: "h", t: "Les autres critères" },
        {
          b: "cartes",
          items: [
            { titre: "Le corps (Williams)", t: "Bernard Williams (« Le moi et l'avenir », 1970) imagine qu'on t'annonce que tu seras torturé demain, après qu'on aura effacé ta mémoire : tu auras peur quand même. Cela suggère que l'identité corporelle compte pour nos attentes, indépendamment de la mémoire." },
            { titre: "L'animal (animalisme)", t: "Eric Olson (*The Human Animal*, 1997) : nous sommes des organismes humains ; notre persistance est celle de l'organisme. Objection : un cerveau transplanté emporterait avec lui, semble-t-il, notre personne, non notre organisme." },
            { titre: "Le plus proche continuateur (Nozick)", t: "Dans *Philosophical Explanations* (1981), Robert Nozick fait de l'identité une relation au plus proche continuateur : x à t₁ est y à t₂ si y est le meilleur continuateur de x. Dans le cas de la fission, aucun des deux continuateurs n'est le plus proche si les deux sont égaux, donc il n'y a identité avec aucun." },
            { titre: "L'âme comme fait ultime (Swinburne)", t: "Richard Swinburne (dans *Personal Identity*, avec Shoemaker, 1984) soutient que l'identité personnelle est un fait ultime, qu'il faut rapporter à une âme immatérielle ; les critères psychologiques ou corporels sont des signes, non la chose même. C'est la thèse que Parfit attaque." },
            { titre: "Le quatridimensionnalisme (Lewis)", t: "David Lewis (« Survival and Identity », 1976) lit une personne comme une succession de **stades** reliés par des relations psychologiques ; une personne qui se divise partagerait ses stades avant la division avec deux personnes, qui seraient toutes les deux elle." },
          ],
        },
        { b: "h", t: "Parfit : ce qui importe n'est pas l'identité" },
        {
          b: "p",
          t: "Derek Parfit (1942-2017) a donné, dans *Reasons and Persons* (1984, troisième partie), la position la plus influente depuis Locke. Pascal Engel lui consacre un chapitre de son *Introduction à la philosophie de l'esprit* : il y présente la conception **réductionniste** selon laquelle les personnes ne sont que l'ensemble des continuités psychologiques qui les constituent, sans qu'il faille postuler, au-delà de ces faits, un sujet personnel.",
        },
        {
          b: "def",
          titre: "réductionnisme et fait supplémentaire",
          t: [
            "Pour le **réductionnisme**, l'existence d'une personne consiste simplement dans l'existence d'un cerveau et d'un corps, et dans la suite d'événements physiques et mentaux reliés entre eux. Pour le **non-réductionnisme**, elle exige un **fait supplémentaire** (*further fact*) : une âme, un ego cartésien, un sujet qui n'est pas réductible à ces événements.",
            "Parfit appelle **relation R** la relation de **connexion** psychologique (liens directs : un souvenir, une intention réalisée, un trait de caractère maintenu) et de **continuité** (chaînes de connexions qui se chevauchent), avec la bonne sorte de cause. Les connexions admettent des **degrés** : fortes d'un jour à l'autre, faibles à trente ans de distance.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Ce qui constitue l'identité personnelle, ce sont les relations de connexion et de continuité psychologiques (sans fait supplémentaire). (réductionnisme)",
            "Ces relations admettent des degrés : elles sont plus ou moins fortes. (prémisse)",
            "Or l'identité (au sens strict) est une relation du tout ou rien : on est ou on n'est pas la même personne. (prémisse)",
            "Donc dans les cas où la relation R est partielle ou se divise, la question « est-ce la même personne ? » n'a pas de réponse déterminée : c'est une question **vide**. (de 1 à 3)",
            "Ce qui importe dans la survie (ce dont nous nous soucions quand nous pensons à notre futur) n'est pas l'identité mais la relation R. (conclusion)",
          ],
        },
        {
          b: "rem",
          titre: "Une reconstruction fautive, à corriger",
          t: "On rencontre parfois ce raisonnement avec une conclusion intermédiaire : « donc il n'y a pas de fait supplémentaire ». Cette étape n'est pas déduite des degrés : c'est le **résultat** de l'argument de Parfit à partir des cas de fission, qu'on voit dans la suite. Les degrés montrent seulement que, si l'identité *consistait* en R, elle serait elle aussi une question de degrés ; l'argument décisif est la fission.",
        },
        {
          b: "ex",
          titre: "La téléportation, la branche et la fission",
          t: [
            "**Téléporteur.** On te scanne puis on détruit ton corps sur Terre ; sur Mars, un corps identique à tous égards est fabriqué à partir de l'information. Survis-tu ? Parfit répond que la relation R est préservée : c'est à peu près aussi bon que l'ordinaire.",
            "**Cas de la branche.** Le scanner ne détruit pas aussitôt ton corps sur Terre, qui vit encore quelques jours (le cœur a été abîmé par le scan) et qui peut parler à ta réplique sur Mars. Dès lors, on ne dit plus que « cela revient au même » : on pense qu'on va mourir alors que l'autre continuera. Parfit remarque que les deux cas ne diffèrent que par la durée de survie du corps d'origine, et il en conclut que la différence ressentie vient de la croyance que l'identité est ce qui importe.",
            "**Fission.** Les deux hémisphères de ton cerveau sont transplantés dans deux corps ; chacun donne une personne qui se souvient de ta vie. Trois réponses sont possibles : tu survis en l'un des deux (mais lequel, alors que tout est symétrique ?) ; tu survis en les deux (alors une seule personne en deux lieux, ou deux personnes qui sont toi ?) ; tu ne survis dans aucun des deux. Parfit retient la troisième comme la moins arbitraire : l'identité est une relation un-un, et tu ne peux pas être identique aux deux sans qu'ils le soient entre eux. Pourtant, la relation R tient pleinement avec chacun, et la situation est presque aussi bonne que la survie ordinaire. Donc ce qui importe n'est pas l'identité.",
          ],
        },
        {
          b: "rem",
          titre: "La bonne sorte de cause",
          t: "Parfit exige que la relation R soit produite par la « bonne sorte de cause », sans que cette cause soit nécessairement le cerveau d'origine : toute cause **fiable** suffit (la « conception large »). L'idée est voisine de celle qu'on rencontre en théorie de la connaissance : une croyance vraie n'est une connaissance que si elle est produite par un processus fiable (théories **fiabilistes**, par exemple chez Dretske et Goldman, dont on retrouve le principe au chapitre « Savoir, croyance, vérité : définir la connaissance »). La note qui y renvoie, chez Engel, signale que le concept de fiabilité traverse ainsi des domaines distincts : ici, c'est la **fiabilité du lien causal** entre les états de la personne passée et ceux de la personne présente qui compte, non l'identité d'une substance.",
        },
        { b: "h", t: "Objections à Parfit" },
        {
          b: "cartes",
          items: [
            { titre: "Le vague et le sorite", t: "Supposons qu'on remplace par des cellules identiques 1 %, puis 10 %, puis 50 %, puis 100 % de ton cerveau. Entre « je survis entièrement » et « je ne survis pas », il n'y a pas de frontière nette : c'est un **sorite** (ou argument du tas). Peter Unger (« Why There Are No People », 1979) en tire qu'il n'y a pas de personnes au sens ordinaire. Gareth Evans (1978) fait valoir qu'**il ne peut y avoir d'identité vague** : si a est indéterminément identique à b, a a une propriété (être indéterminément identique à b) que b n'a pas, donc a et b diffèrent. Voir le chapitre « Le vague et les degrés » de la logique « Logique floue » pour les traitements du sorite." },
            { titre: "L'externalisme (McGinn, White)", t: "Colin McGinn (*Mental Content*, 1989) remarque qu'on ne peut pas construire de **Terre jumelle** pour l'identité d'une personne : une personne transportée dans un environnement très différent aurait un esprit très différent, mais serait la même personne. L'identité d'une personne ne dépend donc pas de ses contenus mentaux comme le contenu de ses pensées dépend de son milieu. White (1989) soutient pourtant que des déterminants externes pèsent sur les propriétés de la personne. Engel juge que McGinn s'appuie trop sur une conception substantialiste de la personne." },
            { titre: "Le souci de soi (Williams)", t: "Même si la relation R est ce qui importe, mon avenir m'inquiète d'une manière que celui d'autrui ne provoque pas. Parfit répond que cette asymétrie est une illusion que sa thèse atténue : se sentir moins séparé des autres est un gain." },
            { titre: "Le subjectivisme (Nagel)", t: "Thomas Nagel (*Le point de vue de nulle part*, 1986) suspecte que la description objective de la personne laisse échapper le fait d'être *quelqu'un*. Voir la section « Expériences de pensée et cas réels »." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: [
            "Pour une tradition qui affirme une âme (*nafs*, *rūḥ*) réelle et une résurrection, la thèse de Parfit est une objection directe : si l'identité se réduit à des relations psychologiques, l'âme est un fait supplémentaire dont rien ne témoigne dans nos critères. Les ressources d'une réponse existent. Les dualistes (Swinburne) soutiennent que nos critères sont des **signes** de l'identité, non sa nature ; les cas de fission sont des cas imaginaires, qui ne montrent pas que l'âme est une fiction. Il reste que la discussion oblige à préciser ce que l'on affirme : est-ce que l'âme est un *critère* de l'identité ou un *fondement* ?",
            "Pour la résurrection, le Coran répond à celui qui doute de la reconstitution : « Il Nous propose une comparaison et oublie sa propre création : “Qui fera revivre les os alors qu'ils sont pourris ?” » (Coran 36:78) ; « Dis : Celui qui les a produits la première fois les fera revivre, et Il connaît parfaitement toute création. » (Coran 36:79). Le texte arabe de ces deux versets est donné au chapitre « Les cinq arts » de la logique « La logique arabe classique (manṭiq) » ; on n'y revient pas ici. Les théologiens ont discuté si la résurrection est un rassemblement des parties dispersées ou une nouvelle création, et ce qui garantit que c'est bien *le même* qui revient (voir le chapitre « Âme, corps et dualisme », section « Survie, mort et âme »). Al-Ghazālī, dans l'*Incohérence des philosophes*, défend la résurrection des corps contre ceux qui la nient. Le cas du téléporteur de Parfit donne à ce débat un énoncé moderne : une réplique est-elle le même ? Pour le croyant, la réponse ne vient pas de l'analyse du concept d'identité mais de la révélation et de la puissance divine (le verset renvoie à la première création) ; la philosophie aide à préciser ce que la question demande, sans la trancher à la place de la foi.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Locke : la personne se définit par la conscience de soi à travers le temps, non par la substance ; « personne » est un terme de tribunal (responsabilité).",
            "Butler : circularité (la mémoire présuppose l'identité) ; Reid : l'officier courageux (la mémoire n'est pas transitive). Réponses : chaîne de souvenirs (Grice), quasi-souvenir (Shoemaker).",
            "Autres critères : corps, animal, plus proche continuateur, âme comme fait ultime, stades.",
            "Parfit : réductionnisme ; relation R (connexion et continuité psychologiques, avec la bonne cause) ; cas de la téléportation et de la fission ; l'identité n'est pas ce qui importe.",
            "Objections : sorite et vague (Unger, Evans), externalisme (McGinn, White), souci de soi (Williams), subjectivité (Nagel).",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "methode",
      titre: "Expériences de pensée et cas réels",
      blocs: [
        {
          b: "p",
          t: "Pour trouver ce qui fait l'identité d'une personne, on ne peut pas faire varier à volonté son corps ou sa mémoire. Les philosophes recourent donc à des **expériences de pensée** : des scénarios imaginaires, où l'on sépare ce qui va d'ordinaire ensemble (le cerveau et le corps, le souvenir et l'organisme), pour demander ce que nous dirions. Cette méthode est la marque de la discussion sur l'identité personnelle : Locke (le prince et le savetier), Williams, Parfit (téléporteur, fission) l'emploient. Elle pose un problème de méthode, qu'on examine ici.",
        },
        {
          b: "def",
          titre: "expérience de pensée",
          t: "Une **expérience de pensée** est un scénario imaginé, construit pour isoler une variable et soumettre à nos intuitions une question que l'expérience ordinaire ne permet pas de trancher. Elle ne prouve rien par elle-même : elle fournit une **donnée** (ce qu'on est enclin à dire) qu'il faut ensuite interpréter.",
        },
        { b: "h", t: "Dennett : « Où suis-je ? »" },
        {
          b: "ex",
          titre: "Un cerveau dans une cuve, relié à un corps par radio",
          t: [
            "Dans « Where Am I? » (*Brainstorms*, 1978), Daniel Dennett se raconte : on lui propose de se prêter à une mission dangereuse ; son cerveau est retiré et conservé vivant dans une cuve à Houston, tandis que son corps, relié par radio à ce cerveau (chaque nerf a un émetteur), part travailler à Tulsa. Où est-il ? Il a l'impression de voir le monde depuis le corps, donc de se trouver là où se trouvent ses yeux ; mais c'est dans la cuve qu'est son cerveau.",
            "L'histoire se complique (on construit un second support électronique pour le cerveau, on bascule de l'un à l'autre) et finit par faire douter qu'il y ait une réponse unique. Dennett en tire qu'on aurait tort de faire du soi une chose localisée ; il développera plus tard l'idée d'un soi comme « centre de gravité narratif » (*Consciousness Explained*, 1991). Le récit illustre que **le point de vue** (d'où je perçois) et **le support** (ce qui me réalise) peuvent se séparer. Engel y voit la palme de la virtuosité en matière d'expériences de pensée."
          ],
        },
        { b: "h", t: "Nagel : les cerveaux divisés et l'unité de la conscience" },
        {
          b: "def",
          titre: "commissurotomie",
          t: "La **commissurotomie** (ou section du corps calleux) est une opération qui sépare les deux hémisphères cérébraux, pratiquée dans les années 1960 pour traiter des épilepsies sévères (travaux de Roger Sperry, prix Nobel 1981, et de Michael Gazzaniga, *The Bisected Brain*, 1970). Dans la vie ordinaire, les patients semblent normaux. Dans des tests où l'on présente une information à un seul hémisphère, ils montrent des comportements en apparence indépendants : la main gauche dessine ce que la bouche ne sait pas nommer.",
        },
        {
          b: "p",
          t: "Thomas Nagel (« La bissection du cerveau et l'unité de la conscience », 1971, repris dans *Questions mortelles*, 1979 ; trad. fr. 1983) en tire un argument sur l'unité de l'esprit :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Après la section, le patient semble avoir **deux flux de conscience** (deux séries d'expériences indépendantes). (prémisse 1)",
            "Mais la vie ordinaire du patient (son comportement intégré, son récit) paraît n'avoir qu'**un** flux. (prémisse 2)",
            "Aucune des deux descriptions (« un esprit », « deux esprits ») ne convient sans réserve. (de 1 et 2)",
            "Donc notre concept d'**unité de la conscience** ne s'applique pas de façon claire à ce cas : il n'y a pas de bonne réponse à la question « combien d'esprits ? ». (conclusion)",
          ],
        },
        {
          b: "rem",
          titre: "Ce que l'argument apporte à la question de l'âme",
          t: "Pour une anthropologie qui affirme l'**unité de l'âme** (voir le chapitre « Âme, corps et dualisme », et le chapitre « Âme et volonté dans la tradition islamique » où Rāzī et Avicenne font de l'unité de la conscience de soi un argument en faveur d'une réalité distincte du corps, notamment par l'homme volant), les cerveaux divisés sont un défi : si l'âme est une et simple, comment un cerveau coupé semble-t-il en produire deux ? Les réponses possibles : (1) le patient reste un sujet, et ce qui est divisé est l'accès à certaines informations (les deux hémisphères ne communiquent plus) ; (2) l'unité est un fait de degrés (Parfit) ; (3) l'unité de l'âme est une thèse sur ce qui fonde l'expérience, non sur la manière dont elle se manifeste dans un cerveau lésé. Nagel lui-même n'en conclut pas qu'il y a deux âmes, mais que notre concept d'unité est inadapté.",
        },
        { b: "h", t: "Wilkes : partir de cas réels" },
        {
          b: "p",
          t: "Kathleen Wilkes (*Real People: Personal Identity without Thought Experiments*, 1988) fait une objection de méthode : les expériences de pensée supposent des conditions (une réplique parfaite, une psychologie identique sans cerveau) qui nous éloignent de ce que nos concepts sont faits pour traiter ; nos intuitions y sont peu fiables. Elle propose de partir de **cas réels** : la commissurotomie, le dédoublement de personnalité, les amnésies, les lésions du lobe frontal.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Phineas Gage (1848)", t: "Une barre de fer lui traverse le cerveau (lobes frontaux). Il survit, mais, selon ses proches, son caractère change. Cas classique pour dire que le caractère dépend du cerveau ; les détails de sa vie ultérieure sont plus incertains qu'on ne le dit." },
            { titre: "Henry Molaison (H. M.)", t: "Opéré en 1953 (ablation des régions temporales médianes), il perd la capacité de former de nouveaux souvenirs à long terme, tout en gardant une personnalité reconnaissable. Il montre que la mémoire explicite n'est pas ce qui fait toute la personnalité." },
            { titre: "Clive Wearing", t: "Après une encéphalite en 1985, il ne retient presque rien de quelques secondes et a perdu une grande part de son passé, mais il reste musicien et reconnaît sa femme. Cas évoqué contre le critère mnésique de Locke." },
            { titre: "Trouble dissociatif de l'identité", t: "Aussi appelé « personnalités multiples » ; plusieurs états de personnalité avec des mémoires séparées. La réalité et la fréquence du diagnostic sont discutées par les cliniciens ; pour la philosophie, c'est un cas où la question « une personne ou plusieurs ? » se pose pour de vrai." },
          ],
        },
        {
          b: "p",
          t: "Engel répond que les deux sortes de cas **éprouvent ou mettent à mal nos intuitions** : il n'y a pas plus à tirer d'un cas réel que d'un cas imaginaire quand il s'agit d'analyser notre *concept* d'identité personnelle. Les cas réels ont néanmoins deux avantages : ils sont contrôlables par l'enquête, et ils rappellent que nos concepts doivent s'accorder avec les faits de la psychologie. Les cas imaginaires ont l'avantage de la netteté : ils permettent d'isoler une variable. La meilleure méthode utilise les deux.",
        },
        {
          b: "piege",
          titre: "Une intuition n'est pas une preuve",
          t: "Dire « on dirait que la réplique n'est pas moi » rapporte une réaction. Cette réaction peut s'expliquer par notre éducation, par l'évolution (la peur de la mort), ou par les mots que nous avons : ce que *nous* dirions ne décide pas de ce qui *est*. Les expériences de pensée sont des données à examiner, comme les observations d'un physicien : elles peuvent être discutées et révisées.",
        },
        {
          b: "retenir",
          t: [
            "Expérience de pensée : scénario qui isole une variable ; donnée sur nos intuitions, non preuve.",
            "Dennett (« Where Am I? », 1978) : point de vue et support peuvent se séparer.",
            "Nagel : après commissurotomie, ni « un esprit » ni « deux esprits » ne convient : notre concept d'unité ne s'applique pas clairement.",
            "Wilkes : partir de cas réels ; Engel : cas réels et imaginaires mettent tous deux nos intuitions à l'épreuve.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "personne",
      titre: "Personne et personnage",
      blocs: [
        {
          b: "p",
          t: "On a parlé d'identité de la personne sans dire ce qu'est une **personne**. Le mot a une histoire longue, qui explique son ambiguïté : il désigne à la fois ce qu'est un être humain en tant que sujet de droits et de devoirs, et le rôle que l'on joue aux yeux des autres. La distinction de la **personne** et du **personnage** résume cette tension.",
        },
        { b: "h", t: "L'histoire du mot" },
        {
          b: "cartes",
          items: [
            { titre: "Persona (latin)", t: "À l'origine, le masque de théâtre que porte l'acteur ; puis le rôle, puis le personnage juridique, celui qui a des droits et des obligations. Le mot passe ensuite au vocabulaire chrétien (les trois personnes de la Trinité) et à celui des philosophes. L'étymologie par *per-sonare* (« résonner à travers » le masque) est une tradition ancienne, que les linguistes ne retiennent pas." },
            { titre: "Prosôpon (grec)", t: "Le visage, puis le masque, puis le rôle : le mot grec a le même parcours. Les Pères grecs l'emploient pour dire « personne » dans les débats sur la Trinité et le Christ." },
            { titre: "Boèce (début du VIe siècle)", t: "Définit la personne comme « une substance individuelle de nature rationnelle » (*Contre Eutychès et Nestorius*, III). La définition domine le Moyen Âge : la personne est un individu (non une espèce) et raisonnable (non une chose ni un animal)." },
            { titre: "Locke (1694)", t: "La personne est un être pensant qui se saisit comme le même dans le temps ; c'est un terme judiciaire. Voir la section « Identité personnelle : Locke, Parfit »." },
            { titre: "Kant (1785)", t: "Les personnes sont des êtres raisonnables qui existent comme **fins en soi**, non comme simples moyens ; les choses n'ont qu'un prix, les personnes ont une dignité (*Fondements de la métaphysique des mœurs*). Voir le chapitre « Déontologie et conséquentialisme » du domaine « Morale et métaéthique »." },
          ],
        },
        { b: "h", t: "Qu'est-ce qu'une personne ? Les conceptions contemporaines" },
        {
          b: "cartes",
          items: [
            { titre: "Strawson (*Individus*, 1959)", t: "La personne est un concept **primitif** : une entité à laquelle s'appliquent à la fois des prédicats corporels (« pèse soixante kilos ») et des prédicats de conscience (« croit qu'il pleut »). On ne peut pas la dériver d'un corps ou d'une conscience seuls." },
            { titre: "Frankfurt (1971)", t: "Harry Frankfurt distingue les êtres qui ont des désirs et ceux qui ont des désirs sur leurs désirs (des **volitions de second ordre**) : seule la seconde catégorie est composée de personnes. Celui qui n'a aucune volition de second ordre, simple jouet de ses impulsions, est appelé *wanton*." },
            { titre: "Dennett (1976)", t: "« Conditions of Personhood » : six conditions plutôt qu'un critère unique : être rationnel ; se voir attribuer des états intentionnels ; faire l'objet d'une attitude de la part des autres ; pouvoir la leur rendre ; communiquer par le langage ; avoir une conscience de soi d'un genre particulier. Les conditions s'enchaînent." },
            { titre: "Mauss (1938)", t: "L'anthropologue Marcel Mauss (« Une catégorie de l'esprit humain : la notion de personne, celle de moi ») montre que la notion de personne a une histoire : du rôle social (masque, nom) à la personne morale (christianisme, droit) puis au moi psychologique." },
          ],
        },
        {
          b: "p",
          t: "Dans un vocabulaire proche, Carl Jung parle de **persona** pour le masque que l'individu présente au monde social ; Erving Goffman décrit la vie quotidienne comme une mise en scène (*La Mise en scène de la vie quotidienne*, 1959), où chacun joue un rôle devant un public. Dans ces emplois, le personnage est la face visible et socialement jouée, la personne est ce qui joue.",
        },
        { b: "h", t: "Personne, personnage, personnalité : le vocabulaire de Jean Alphonse" },
        {
          b: "p",
          t: "Jean Alphonse (*Vocabulaire de métaphysique moderne*, 2004, et le vocabulaire de métascience du même auteur) fixe un vocabulaire spiritualiste de ces mots. Il s'agit de thèses d'auteur, qu'on présente comme telles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Personne", t: "L'**identité existentielle**, étrangère au procès du monde : ce qui, en chaque être, reste lui-même malgré les changements." },
            { titre: "Personnage", t: "La **faculté de relier** les dispositions intérieures et les images de soi et d'autrui : la figure que l'on construit et que l'on joue." },
            { titre: "Personnalité", t: "La **source divine intérieure** qui permet ce que l'auteur appelle l'**actorialité** (la pièce de théâtre de l'Univers) : le fait d'être acteur d'un drame plus vaste." },
            { titre: "Individu", t: "Il **représente** la personne par son personnage." },
          ],
        },
        {
          b: "rem",
          titre: "La métaphore théâtrale et le risque du fatalisme",
          t: [
            "Une objection vient aussitôt : la métaphore du théâtre suppose un **scénario écrit d'avance** et un auteur ; on est tenté d'en conclure que les actes sont écrits et que la liberté est une illusion. La réponse la plus ancienne est stoïcienne : Épictète (*Manuel*, 17) dit de se souvenir qu'on est l'acteur d'une pièce dont un autre a choisi le rôle ; ce qui dépend de nous est de **bien jouer** ce rôle. L'image décrit alors la condition et la responsabilité, non la suppression du choix.",
            "La tradition islamique a ses propres analyses de la liberté et du décret divin (*qadar*), qui ne se réduisent pas à une pièce écrite ; elles sont présentées au chapitre « La théorie de l'action humaine de Rāzī » du domaine « Philosophie de la nature » et au chapitre « Âme et volonté dans la tradition islamique ».",
          ],
        },
        { b: "h", t: "Vocabulaire de l'organisation psychique" },
        {
          b: "cartes",
          items: [
            { titre: "Faculté, capacité, aptitude", t: "Trois mots proches qu'on distingue : la **faculté** est un pouvoir naturel d'une catégorie d'opérations (voir, mémoriser, vouloir) ; la **capacité** désigne ce qu'on peut effectivement accomplir ou contenir, en degré ; l'**aptitude** est la disposition, naturelle ou acquise, à bien réussir dans un domaine. Les scolastiques disaient : *potentia*, *capacitas*, *habitus*. Pour les facultés de l'âme chez Rāzī, voir le chapitre « Âme et volonté dans la tradition islamique »." },
            { titre: "Organisation", t: "Selon l'auteur, l'accordement de différences à l'intérieur d'un même substrat : physique pour le corps, psychique pour le mental, spirituel pour l'esprit." },
            { titre: "Intégration", t: "La réunion d'organisations de natures différentes (corps, mental, esprit) autour de desseins communs, qui fait de l'être une unité physico-psycho-spirituelle indivisible. Les trois ordres sont des moyens de l'être, non l'être lui-même. Critère pragmatique proposé : l'intégration procède par *intussusception* (assimilation interne), l'organisation par *antitypie* (résistance mutuelle des éléments). Voir le chapitre « Âme, corps et dualisme » pour les trois domaines." },
            { titre: "Individuation, entité", t: "La question de ce qui fait qu'un être est *celui-ci* et non un autre, et le statut de ce qui existe comme une chose. Elle est traitée au chapitre « Identité, individuation, universaux, parties et touts » du domaine « Métaphysique » : on n'y revient pas." },
          ],
        },
        { b: "h", t: "La personne en islam" },
        {
          b: "p",
          t: "La tradition islamique pense la personne par plusieurs termes : l'**homme** (*insān*), dont la réalité est l'âme (*nafs*) selon Rāzī (voir le chapitre « Âme et volonté dans la tradition islamique »), et le **responsable** (*mukallaf*), celui à qui s'adresse le *taklīf* (l'obligation). Pour être *mukallaf*, il faut la raison et la maturité : l'enfant, le fou et le dormeur ne le sont pas. On y retrouve l'idée de Locke selon laquelle la personne est ce à quoi s'attache la responsabilité (voir le chapitre « Obligation et pouvoir ; rétribution », domaine « Morale et métaéthique »). La notion juridique et la notion métaphysique ne se confondent pas : la première définit qui doit répondre, la seconde ce que cet être est.",
        },
        { b: "h", t: "Repères sur la personne" },
        {
          b: "cartes",
          items: [
            { titre: "Lévinas, *Totalité et infini* (1961)", t: "Le visage d'autrui est ce qui m'ordonne : la personne se révèle dans la rencontre éthique, non dans une catégorie." },
            { titre: "Merleau-Ponty, *Phénoménologie de la perception* (1945)", t: "La personne est un corps propre, être au monde, non un esprit dans une machine (voir le chapitre « Conscience, qualia et phénoménologie »)." },
            { titre: "Mounier, *Le personnalisme* (1949)", t: "Emmanuel Mounier défend une philosophie de la personne comme réalité d'engagement, ni individu isolé ni élément d'une masse." },
            { titre: "Marcel, *Le Mystère de l'être* (1951)", t: "Gabriel Marcel distingue le **problème** (qu'on peut poser devant soi) du **mystère** (où l'on est engagé) : la personne est de l'ordre du mystère." },
            { titre: "Maritain, *Les Degrés du savoir* (1932)", t: "Jacques Maritain, thomiste, situe la connaissance de la personne dans une hiérarchie de savoirs qui culmine dans la sagesse." },
          ],
        },
        {
          b: "retenir",
          t: [
            "*Persona* : masque, rôle, puis personne juridique ; Boèce : substance individuelle de nature rationnelle ; Locke : être conscient de soi dans le temps ; Kant : fin en soi.",
            "Contemporains : concept primitif (Strawson), volitions de second ordre (Frankfurt), six conditions (Dennett).",
            "Personne et personnage : ce qui joue et le rôle joué (Jung, Goffman) ; chez Alphonse, trois niveaux : personne, personnage, personnalité.",
            "La métaphore théâtrale ne suppose pas le fatalisme si la liberté est de bien jouer le rôle (Épictète).",
            "En islam : l'homme comme âme (Rāzī) et le *mukallaf* (le responsable).",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ───────────── niveau 1
    {
      id: "e1",
      niveau: 1,
      notions: ["inconscient"],
      type: "vraifaux",
      affirmation: "Au sens dynamique de Freud, est inconscient tout ce dont on n'a pas conscience à un moment donné.",
      juste: false,
      pourquoi: "Cette définition est celle du sens **descriptif**. Au sens dynamique, est inconscient ce qui est **activement tenu à l'écart** de la conscience par le refoulement ; le préconscient, descriptivement inconscient, n'est pas refoulé.",
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["psychodynamique"],
      type: "nombre",
      question: "Combien d'instances distingue la seconde topique de Freud (*Le Moi et le Ça*, 1923) ?",
      reponse: 3,
      pourquoi: "Le ça, le moi et le surmoi. La première topique, elle, distinguait aussi trois systèmes (Ics, Pcs, Cs), mais ce sont des systèmes, non des instances.",
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["blessures"],
      type: "qcm",
      question: "À quelle blessure narcissique le nom de Copernic est-il associé ?",
      options: [
        o("La blessure cosmologique : la Terre n'est qu'une parcelle du système cosmique.", "Copernic ôte à la Terre, donc à l'humanité, sa place centrale.", true),
        o("La blessure biologique : l'homme descend de l'animal.", "C'est le démenti de Darwin et de Wallace."),
        o("La blessure psychologique : le moi n'est pas maître dans sa maison.", "C'est le démenti de la psychanalyse elle-même."),
        o("La blessure morale : il n'y a ni bien ni mal.", "Freud ne retient aucune blessure de ce type."),
      ],
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["blessures"],
      type: "nombre",
      question: "Combien de démentis la science a-t-elle infligés à l'amour-propre de l'humanité, selon Freud ?",
      reponse: 3,
      pourquoi: "Un démenti cosmologique (Copernic), un démenti biologique (Darwin et Wallace) et un démenti psychologique (la psychanalyse).",
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["lacan"],
      type: "vraifaux",
      affirmation: "Les trois registres de Lacan sont le réel, le symbolique et l'imaginaire.",
      juste: true,
      pourquoi: "Lacan les présente dès 1953 dans une conférence intitulée *Le symbolique, l'imaginaire et le réel* ; leur enlacement est figuré plus tard par le nœud borroméen.",
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["soi"],
      type: "qcm",
      question: "Où la maxime « Connais-toi toi-même » était-elle inscrite ?",
      options: [
        o("Dans le temple d'Apollon à Delphes.", "Socrate l'a reprise, mais l'inscription était à Delphes.", true),
        o("Sur la porte de l'Académie de Platon.", "On prête à l'Académie une autre inscription (légendaire), non cette maxime."),
        o("Dans la bibliothèque d'Alexandrie.", "Rien de tel n'est attesté."),
        o("Dans la *Poétique* d'Aristote.", "Ce n'est pas un texte d'Aristote, mais une inscription religieuse."),
      ],
    },
    {
      id: "e7",
      niveau: 1,
      notions: ["locke"],
      type: "vraifaux",
      affirmation: "Pour Locke, la personne se définit d'abord par la conscience qu'elle a d'être la même à travers le temps.",
      juste: true,
      pourquoi: "C'est le sens de la définition de l'*Essai*, II, 27, § 9 : un être pensant qui peut se considérer comme le même en différents temps et lieux. L'identité de la substance, elle, est une autre question.",
    },
    {
      id: "e8",
      niveau: 1,
      notions: ["affects"],
      type: "qcm",
      question: "Dans la tripartition platonicienne de l'âme, quelle partie est le siège du courage et de l'indignation ?",
      options: [
        o("Le *thymos* (*thymoeides*).", "C'est la partie du cœur ou de l'ardeur, alliée de la raison contre le désir.", true),
        o("Le *logistikon*.", "C'est la partie rationnelle, qui pense et gouverne."),
        o("L'*epithymêtikon*.", "C'est la partie des appétits."),
        o("Aucune : le courage appartient au corps seul.", "Platon assigne bien le courage à une partie de l'âme."),
      ],
    },
    // ───────────── niveau 2
    {
      id: "e9",
      niveau: 2,
      notions: ["psychodynamique"],
      type: "qcm",
      question: "Que désigne le « retour du refoulé » ?",
      options: [
        o("La réapparition déformée du refoulé sous forme de rêve, de lapsus ou de symptôme.", "Ce qui est refoulé ne disparaît pas : il revient, déguisé.", true),
        o("La levée définitive du refoulement grâce à la cure.", "La cure vise à le rendre conscient, mais ce n'est pas ce que le terme désigne."),
        o("Le retour d'un souvenir banal oublié.", "L'oubli ordinaire n'est pas un refoulement."),
        o("La répétition d'un même mot dans le discours.", "Il ne s'agit pas d'un fait de langage superficiel."),
      ],
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["lacan"],
      type: "nombre",
      question: "Combien de places comporte chaque discours chez Lacan (agent, autre, vérité…) ?",
      reponse: 4,
      pourquoi: "L'agent, l'autre, la vérité et la production : quatre places, occupées par quatre lettres (S₁, S₂, S barré, a).",
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["lacan"],
      type: "vraifaux",
      affirmation: "Dans la formule « S sur a » attribuée à Lacan, la barre signifie une division arithmétique.",
      juste: false,
      pourquoi: "La barre marque la division du sujet et une position (dessus, dessous), non une division de nombres. Et la formule exacte est celle du fantasme (sujet barré, poinçon, objet a).",
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["inconscient"],
      type: "qcm",
      question: "Qu'est-ce qu'une perception subliminale, par définition ?",
      options: [
        o("Une perception en dessous du seuil de la conscience.", "*Sub-liminal* : sous le seuil ; le stimulus n'est pas consciemment perçu.", true),
        o("Une perception plus nette que la normale.", "C'est le contraire : elle est en dessous du seuil."),
        o("Une perception qui n'a aucun effet possible.", "Des effets (amorçage) sont discutés ; la définition ne dit rien de leur absence."),
        o("Une perception venant de l'inconscient collectif de Jung.", "Rien à voir : l'inconscient collectif est une autre théorie."),
      ],
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["sujet"],
      type: "qcm",
      question: "Que trouve Hume quand il cherche à saisir son « moi » ?",
      options: [
        o("Toujours une perception particulière (chaleur, douleur…), jamais un moi à part.", "D'où l'idée que l'esprit est un faisceau de perceptions.", true),
        o("Une substance simple et immatérielle.", "C'est la thèse que Hume refuse."),
        o("Une unité formelle accompagnant toutes les représentations.", "C'est la position de Kant, non de Hume."),
        o("Un moi extérieur, objet pour la conscience.", "C'est celle de Sartre."),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["empathie"],
      type: "qcm",
      question: "Qu'est-ce que l'empathie (*Einfühlung*) ?",
      options: [
        o("Comprendre autrui par résonance avec ses propres états vécus.", "Elle s'oppose à une compréhension purement verbale ou explicative.", true),
        o("Déduire les états d'autrui par une théorie psychologique.", "Cela décrit plutôt la théorie-théorie."),
        o("Imposer ses sentiments à l'autre pour le guider.", "Bettelheim préconise le contraire : renoncer à imposer."),
        o("Ne rien ressentir pour rester objectif.", "C'est l'inverse de l'empathie."),
      ],
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["locke"],
      type: "vraifaux",
      affirmation: "Le paradoxe de l'officier courageux (Reid) montre que le critère de la mémoire ne respecte pas la transitivité de l'identité.",
      juste: true,
      pourquoi: "L'officier se souvient du garçon, le général de l'officier, mais le général ne se souvient pas du garçon : selon le critère mnésique, le général serait l'officier, l'officier le garçon, et le général n'est pas le garçon.",
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["affects"],
      type: "qcm",
      question: "Qu'est-ce que la dysphorie ?",
      options: [
        o("Un état de malaise, d'irritabilité ou de tristesse, sans cause précise.", "Du grec *dys* (mal) : c'est l'opposé de l'euphorie.", true),
        o("Un état de bien-être exalté.", "C'est l'euphorie."),
        o("Une perte de mémoire.", "Elle relève de l'amnésie."),
        o("Une peur liée à un objet précis.", "Une émotion dirigée vers un objet est la peur, non une humeur."),
      ],
    },
    // ───────────── niveau 3
    {
      id: "e17",
      niveau: 3,
      notions: ["evaluation"],
      type: "qcm",
      question: "Quelle objection Sartre adresse-t-il à la censure freudienne ?",
      options: [
        o("Pour refouler, la censure doit savoir ce qu'elle refoule : elle est donc consciente, et l'on retombe dans la mauvaise foi.", "C'est le paradoxe du refoulement : un inconscient qui sait.", true),
        o("La censure n'agit qu'en rêve, jamais à l'état de veille.", "Freud la fait aussi agir dans les lapsus et les symptômes."),
        o("La censure est une invention de Lacan.", "Elle est dans la première topique de Freud."),
        o("La censure est purement biologique et non psychique.", "Sartre critique son statut psychique, non son origine biologique."),
      ],
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["evaluation"],
      type: "vraifaux",
      affirmation: "Selon Popper, la psychanalyse est critiquable surtout parce que toute observation peut être interprétée comme la confirmant.",
      juste: true,
      pourquoi: "C'est le grief d'irréfutabilité : une théorie qui s'accommode de tout ne se laisse pas tester. Grünbaum répond que Freud avançait des hypothèses testables, dont les preuves cliniques sont toutefois contaminées par la suggestion.",
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["locke"],
      type: "validite",
      premisses: ["p", "q", "(p ∧ q) → r"],
      conclusion: "r",
      explication: "Avec p : « l'officier est le garçon », q : « le général est l'officier », r : « le général est le garçon ». Par modus ponens sur la conjonction de p et q, r s'ensuit. Le paradoxe de Reid tient à ce que le critère de la mémoire rend r faux.",
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["sujet"],
      type: "validite",
      premisses: ["p", "q", "(p ∧ q) → r"],
      conclusion: "¬s",
      explication: "Avec p : « penser exige un langage », q : « le langage est public », r : « ma pensée n'est pas purement subjective », s : « le sujet existe ». De p et q on obtient r ; mais « le sujet n'existe pas » ne suit pas : il faudrait une prémisse de plus (r → ¬s), que rien ne justifie.",
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["locke"],
      type: "qcm",
      question: "Quelle est l'objection de Butler à la définition de l'identité personnelle par la mémoire ?",
      options: [
        o("La conscience de mon identité présuppose mon identité : la définition est circulaire.", "Je ne me souviens que de ce que *j'ai* vécu : le souvenir suppose l'identité qu'on veut définir.", true),
        o("La mémoire est toujours fausse.", "Butler n'affirme rien de tel."),
        o("Le corps change trop pour qu'on puisse parler de la même personne.", "Ce n'est pas son argument."),
        o("La mémoire n'est pas transitive.", "C'est l'objection de Reid, non de Butler."),
      ],
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["soi", "empathie"],
      type: "qcm",
      question: "Que faut-il corriger dans le propos de Bettelheim sur la maxime « Connais-toi toi-même » ?",
      options: [
        o("Il la prête à Ménandre, alors qu'elle est inscrite à Delphes et reprise par Socrate ; Ménandre a pu la citer sans l'avoir inventée.", "L'attribution est inexacte ; la thèse (souvent mieux vaut connaître les autres) est une affaire distincte.", true),
        o("Il l'attribue à Socrate, alors qu'elle est de Platon.", "Ce n'est pas ce que dit Bettelheim."),
        o("Il en fait une maxime du Coran.", "Il n'en est pas question."),
        o("Rien : l'attribution est exacte.", "Ménandre n'a pas inventé la maxime."),
      ],
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["soi"],
      type: "validite",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      explication: "Avec p : « nous pouvons connaître Dieu avec certitude » et q : « nous connaissons la nature de notre soi ». La première prémisse reprend l'adage (connaître Dieu suppose se connaître), la seconde l'obscurité du soi ; l'argument est un modus tollens, valide. La discussion porte sur la vérité des prémisses, non sur la forme.",
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["irrationalite"],
      type: "qcm",
      question: "Comment Davidson explique-t-il l'akrasia et l'auto-tromperie ?",
      options: [
        o("En partitionnant l'esprit en sous-systèmes partiellement indépendants, chacun rationnel en lui-même.", "La rationalité est locale ; c'est entre les compartiments qu'elle fait défaut.", true),
        o("En niant que l'on puisse agir contre son meilleur jugement.", "C'est la position de Socrate, que Davidson ne reprend pas."),
        o("En supposant un désir de mort universel.", "C'est une thèse de Freud, non la solution de Davidson."),
        o("En attribuant tout à l'ignorance du corps.", "Aucun rapport."),
      ],
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["inconscient"],
      type: "vraifaux",
      affirmation: "L'inconscient cognitif de la psychologie contemporaine est le même que l'inconscient refoulé de Freud.",
      juste: false,
      pourquoi: "L'inconscient cognitif désigne des traitements automatiques et rapides, sans refoulement ni pulsion ; l'inconscient freudien est dynamique et lié au conflit.",
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["methode"],
      type: "qcm",
      question: "Que montre l'histoire de « Où suis-je ? » de Dennett ?",
      options: [
        o("Que le point de vue d'où je perçois et le support qui me réalise peuvent se séparer, de sorte que « où suis-je ? » peut n'avoir pas de réponse nette.", "Le cerveau est dans la cuve, le corps est ailleurs, et l'impression d'être est liée aux yeux.", true),
        o("Que le cerveau est identique à la personne.", "Le récit fait précisément douter d'une localisation simple."),
        o("Que les expériences de pensée sont inutiles.", "Dennett est au contraire un virtuose du genre."),
        o("Que l'âme est dans le cœur.", "L'histoire ne dit rien de tel."),
      ],
    },
    // ───────────── niveau 4
    {
      id: "e27",
      niveau: 4,
      notions: ["parfit"],
      type: "qcm",
      question: "Qu'est-ce que la relation R chez Parfit ?",
      options: [
        o("La connexion et la continuité psychologiques, avec la bonne sorte de cause ; c'est ce qui importe dans la survie.", "Elle admet des degrés, contrairement à l'identité stricte.", true),
        o("La relation de ressemblance physique entre deux corps.", "Elle est psychologique, non physique."),
        o("L'identité numérique d'un ego cartésien.", "C'est ce que Parfit nie."),
        o("Un rapport de responsabilité morale entre personnes.", "Ce n'est pas sa définition."),
      ],
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["parfit"],
      type: "qcm",
      question: "Pourquoi le cas de la fission est-il décisif pour Parfit ?",
      options: [
        o("Parce que tu ne peux pas être identique aux deux descendants (l'identité est une relation un-un) ni à l'un plutôt qu'à l'autre, alors que la relation R tient pleinement avec chacun : l'identité n'est pas ce qui importe.", "L'identité est une relation un-un ; R peut être un-plusieurs.", true),
        o("Parce qu'il prouve que le cerveau n'a aucun rôle.", "Le cas suppose au contraire que le cerveau est divisé."),
        o("Parce qu'il montre que l'âme se coupe en deux.", "Parfit nie l'âme comme fait supplémentaire."),
        o("Parce qu'il est un cas réel observé en clinique.", "C'est une expérience de pensée."),
      ],
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["lacan"],
      type: "qcm",
      question: "Que veut montrer Lacan par le cas Dick de Mélanie Klein ?",
      options: [
        o("Que l'inconscient n'est pas « dans » le sujet : le discours de l'autre y greffe les premières symbolisations.", "D'où la formule : l'inconscient est le discours de l'Autre.", true),
        o("Que l'enfant a un inconscient inné et muet.", "C'est l'inverse de sa thèse."),
        o("Que Klein s'est trompée de diagnostic.", "Lacan n'en fait pas son sujet."),
        o("Que les enfants n'ont pas d'inconscient.", "Il dit que l'inconscient se constitue par le discours."),
      ],
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["lacan", "evaluation"],
      type: "qcm",
      question: "Remettre en cause le tiers exclu, c'est :",
      options: [
        o("Ne pas admettre que, pour toute proposition, elle ou sa négation soit vraie.", "Le tiers exclu dit : p ou non-p ; le contester ne revient qu'à cela (intuitionnisme, logiques à plusieurs degrés).", true),
        o("Accepter que des contradictions soient vraies.", "C'est une autre affaire : la non-contradiction reste intacte."),
        o("Affirmer que toute proposition est fausse.", "Ce n'est pas une position logique cohérente."),
        o("Nier toute différence entre les sexes.", "Prokhoris ne nie pas la différence, elle refuse la pensée binaire."),
      ],
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["methode"],
      type: "qcm",
      question: "Quelle conclusion Nagel tire-t-il des cerveaux divisés ?",
      options: [
        o("Ni « un esprit » ni « deux esprits » ne convient : notre concept d'unité de la conscience ne s'applique pas de façon claire à ce cas.", "Il n'y a pas de bonne réponse à « combien d'esprits ? ».", true),
        o("Qu'il y a toujours deux âmes dans un cerveau normal.", "Il ne soutient rien de tel."),
        o("Que les patients sont inconscients.", "Ils ne le sont pas."),
        o("Que la conscience est localisée dans l'hémisphère gauche.", "Ce n'est pas sa thèse."),
      ],
    },
    {
      id: "e32",
      niveau: 4,
      notions: ["methode"],
      type: "vraifaux",
      affirmation: "Pour Wilkes, les expériences de pensée sont plus fiables que les cas réels pour analyser l'identité personnelle.",
      juste: false,
      pourquoi: "Wilkes propose de partir de **cas réels** (commissurotomie, dédoublement de personnalité). Engel répond que les deux sortes de cas mettent à l'épreuve nos intuitions.",
    },
    {
      id: "e33",
      niveau: 4,
      notions: ["locke"],
      type: "formaliser",
      phrase: "Si le souvenir présuppose l'identité de la personne, alors il ne peut pas la constituer.",
      dictionnaire: { p: "le souvenir présuppose l'identité de la personne", q: "le souvenir peut constituer l'identité de la personne" },
      attendue: "p → ¬q",
    },
    {
      id: "e34",
      niveau: 4,
      notions: ["irrationalite"],
      type: "formaliser",
      phrase: "Si j'agis contre mon meilleur jugement sans y être contraint, alors je suis en état d'akrasia.",
      dictionnaire: { p: "j'agis contre mon meilleur jugement", q: "j'y suis contraint", r: "je suis en état d'akrasia" },
      attendue: "(p ∧ ¬q) → r",
    },
    {
      id: "e35",
      niveau: 4,
      notions: ["soi"],
      type: "qcm",
      question: "Que soutient Davidson sur l'autorité de la première personne ?",
      options: [
        o("Qu'elle est réelle, mais que le point de vue de la première personne est interdépendant de celui de la troisième : on ne peut ni l'éliminer ni la séparer de lui.", "L'autorité n'est pas l'infaillibilité.", true),
        o("Qu'elle est absolue : je ne peux jamais me tromper sur mes états.", "L'autorité n'est pas l'infaillibilité."),
        o("Qu'elle n'existe pas : tout se réduit à l'observation de l'extérieur.", "Davidson ne réduit pas la première personne à la troisième."),
        o("Qu'elle ne vaut que pour les sensations.", "Elle vaut aussi pour les croyances et désirs."),
      ],
    },
    // ───────────── niveau 5
    {
      id: "e36",
      niveau: 5,
      notions: ["sujet"],
      type: "qcm",
      question: "Comment peut-on lever l'apparente contradiction chez Deleuze entre le rejet du sujet et l'individu affecté ?",
      options: [
        o("En distinguant un sujet-substance préexistant (rejeté) et un soi produit et constitué dans le donné (conservé).", "La thèse « tout souci de soi suppose un soi » vaut pour un soi produit, non pour un sujet préalable ; c'est une solution parmi d'autres.", true),
        o("En affirmant que Deleuze a changé d'avis sur tout.", "Ce n'est pas une solution philosophique."),
        o("En niant que l'individu ait des affects.", "Les textes décrivent justement un individu affecté."),
        o("En revenant au sujet cartésien.", "Ce serait abandonner la critique."),
      ],
    },
    {
      id: "e37",
      niveau: 5,
      notions: ["parfit"],
      type: "qcm",
      question: "Que dit McGinn de l'externalisme appliqué à l'identité de la personne ?",
      options: [
        o("On ne peut pas construire de Terre jumelle pour l'identité d'une personne : transportée dans un autre milieu, elle aurait un esprit très différent mais resterait la même personne.", "L'identité de la personne ne dépend pas du milieu comme le contenu des pensées.", true),
        o("L'identité d'une personne dépend entièrement de son environnement.", "C'est la thèse inverse."),
        o("Les expériences de Terre jumelle prouvent que l'âme est immatérielle.", "Rien de tel."),
        o("L'externalisme est impossible pour les contenus mentaux.", "McGinn n'en traite pas ainsi."),
      ],
    },
    {
      id: "e38",
      niveau: 5,
      notions: ["evaluation"],
      type: "qcm",
      question: "L'argument de l'illusion de Freud (la religion naît d'un désir de protection) conclut-il que la croyance est fausse ?",
      options: [
        o("Non : l'origine d'une croyance ne décide pas de sa vérité (sophisme génétique) ; Freud note lui-même qu'une illusion n'est pas nécessairement fausse.", "La vérité se juge par des arguments, non par l'origine psychologique.", true),
        o("Oui : un désir produit toujours une erreur.", "Un désir peut accompagner une croyance vraie."),
        o("Oui, car Freud l'a démontré expérimentalement.", "Aucune démonstration expérimentale de ce genre."),
        o("Non, parce que Freud n'a jamais parlé de religion.", "Il en a parlé dans *L'Avenir d'une illusion* (1927)."),
      ],
    },
    {
      id: "e39",
      niveau: 5,
      notions: ["personne"],
      type: "qcm",
      question: "Dans le vocabulaire de Jean Alphonse, que désigne le « personnage » ?",
      options: [
        o("La faculté de relier les dispositions intérieures et les images de soi et d'autrui.", "Le personnage est la figure construite et jouée ; la personne est l'identité existentielle.", true),
        o("L'identité existentielle étrangère au procès du monde.", "C'est la personne."),
        o("La source divine intérieure qui permet l'actorialité.", "C'est la personnalité."),
        o("L'individu biologique.", "L'individu *représente* la personne par son personnage."),
      ],
    },
    {
      id: "e40",
      niveau: 5,
      notions: ["personne"],
      type: "vraifaux",
      affirmation: "Pour Épictète, comparer la vie à une pièce de théâtre mène nécessairement au fatalisme, puisqu'on ne choisit pas son rôle.",
      juste: false,
      pourquoi: "Épictète (*Manuel*, 17) dit qu'on ne choisit pas le rôle, mais que ce qui dépend de nous est de **bien jouer** celui qui nous est donné. L'image décrit une condition et une responsabilité, non la suppression de tout choix.",
    },
  ],
};
