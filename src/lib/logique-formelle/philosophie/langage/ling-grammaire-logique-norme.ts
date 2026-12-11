import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const lingGrammaireLogiqueNorme: Chapitre = {
  id: "ling-grammaire-logique-norme",
  titre: "Grammaire, logique et norme (linguistique)",
  resume:
    "La grammaire générale de Port-Royal et sa critique par Dauzat, Brunot et Meillet, la thèse que la syntaxe s'explique par l'histoire et non par la logique, la loi qui constate contre la règle qui commande, la syntaxe historique, la pédagogie grammaticale, le bon usage, les puristes et la norme, les langues dites logiques, et ce que la grammaire générative, la typologie et la sémantique formelle ont corrigé depuis 1912.",
  notions: [
    { id: "ancienne", nom: "L'ancienne grammaire et la grammaire générale et raisonnée de Port-Royal" },
    { id: "usage", nom: "Usage, bel usage et raison : deux conceptions de la norme (Vaugelas, Port-Royal)" },
    { id: "historicisme", nom: "La thèse historiciste de Dauzat : une langue s'explique par son histoire" },
    { id: "forme-logique", nom: "Grammaire et logique : sujet-copule-prédicat, analyse logique, forme logique" },
    { id: "ordre-mots", nom: "L'ordre des mots : conventionnel, mais non quelconque (Greenberg)" },
    { id: "loi-regle", nom: "Loi et règle : constater contre commander" },
    { id: "histoire-explique", nom: "Expliquer une exception par l'histoire ; rationalisation ad hoc" },
    { id: "utilite", nom: "L'utilité, le progrès des langues et l'amphibologie" },
    { id: "syntaxe-hist", nom: "Syntaxe historique : analogie, contamination, compensation des flexions" },
    { id: "pedagogie", nom: "Pédagogie grammaticale : induction, définitions, double description" },
    { id: "norme", nom: "Fixité et unité ; système, norme et usage" },
    { id: "puristes", nom: "Puristes et descriptivistes ; langue littéraire figée" },
    { id: "ecrit-orthographe", nom: "Écrit, oral et réforme de l'orthographe" },
    { id: "langue-logique", nom: "Les langues artificielles « logiques » et la perfection linguistique" },
    { id: "politique", nom: "Norme et politique : patois, école, identité" },
    { id: "corrections", nom: "Ce que la linguistique a corrigé depuis 1912" },
  ],
  sections: [
    /* ───────────────────────────── 1. Ancienne grammaire ───────────────────────────── */
    {
      id: "ancienne",
      titre: "L'ancienne grammaire",
      blocs: [
        {
          b: "p",
          t: "Le livre III de Dauzat raconte l'histoire des idées sur le langage : l'ancienne grammaire, la découverte du sanscrit, la grammaire comparée, les premiers essais de synthèse, l'origine du langage, la réaction phénoméniste, les limites de l'inconnaissable, puis la spécialisation de la science. Ce chapitre prend la première étape et les débats que Dauzat y rattache : le rapport de la grammaire à la logique, la norme et l'enseignement. La suite de l'histoire est dans « Linguistique : naissance et courants (Dauzat) » ; la grammaire indienne de Pāṇini et la réflexion grecque et islamique sur le langage, dans « Le langage et le signe ».",
        },
        { b: "h", t: "Avant le XVIIe siècle : mouler les langues sur le latin" },
        {
          b: "p",
          t: "Jusqu'à la fin du XVIIIe siècle, dit Dauzat, l'étude du langage se limite à la grammaire des langues littéraires : flexions et syntaxe. Les Anciens, surtout les Grecs, avaient fait des remarques fines sur la prononciation, que le Moyen Âge a laissées de côté (voir « Sons, lois phonétiques et écriture (linguistique) »). Quand la Renaissance étudie les langues modernes, elle le fait sur le modèle du latin : on cherche en italien les six cas latins, et les catégories latines servent de grille à toutes les langues.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Première grammaire d'une langue romane", t: "Le *Donat provençal* (*Donatz proensals*, d'Uc Faidit) date du XIIIe siècle, non du XIIe comme l'écrit Dauzat. Son titre dit le modèle : le *Donat*, manuel de latin de l'Antiquité tardive." },
            { titre: "Le français décrit en français", t: "Louis Meigret publie en 1550 son *Tretté de la grammere françoeze*, qui propose aussi d'écrire d'après la prononciation. La grammaire du français naît donc avec une proposition de réforme de l'orthographe." },
            { titre: "La phonétique ignorée", t: "Géraud de Cordemoy donne en 1668 un *Discours physique de la parole*, d'inspiration cartésienne. Il faut attendre le XIXe siècle pour une phonétique suivie ; l'éducation des sourds-muets, au XVIIIe siècle, y a contribué." },
            { titre: "Les origines du français, avant la science", t: "Claude Fauchet (*Recueil de l'origine de la langue et poésie françoise*, 1581) met sur la bonne voie : la filiation latine. Joachim Périon fait du gaulois l'ancêtre du français et l'identifie au grec ; Henri Estienne rapproche le français du grec (*Traicté de la conformité du langage françois avec le grec*, 1565) ; d'autres cherchent l'hébreu originel. Gilles Ménage (*Les Origines de la langue françoise*, 1650) mêle erreurs et intuitions justes, et sert de modèle au Vadius de Molière." },
          ],
        },
        {
          b: "piege",
          titre: "Saint Augustin et le changement des mots",
          t: "Dauzat prête à saint Augustin l'idée que les modifications des mots tiennent à la fantaisie individuelle. L'attribution est approximative : Augustin traite surtout du signe (*De magistro*, *De doctrina christiana*), pas du changement phonétique. Ne retiens pas cette thèse sous son nom. Pour l'hébreu, langue d'Adam, et la question de l'origine, voir « Le langage et le signe » (tawqīf ou iṣṭilāḥ).",
        },
        {
          b: "rem",
          titre: "Le lointain avant le proche",
          t: "Dauzat note qu'au XIXe siècle les premières études scientifiques portent sur les faits les plus lointains (le sanscrit, les langues anciennes) : l'éloignement donne au passé un prestige de mystère, alors que les patois, tout proches, sont étudiés les derniers. La découverte du sanscrit et la grammaire comparée sont racontées dans « Sons, lois phonétiques et écriture (linguistique) » (Jones, Rask, Grimm) et dans « Linguistique : naissance et courants (Dauzat) ».",
        },
        { b: "h", t: "Académies et dictionnaires" },
        {
          b: "cartes",
          items: [
            { titre: "Les académies", t: "Académie de la Crusca (Florence, 1583), Académie française (1635), Académie espagnole (Real Academia Española, 1713)." },
            { titre: "Les grands dictionnaires français", t: "Richelet (1680), Furetière (1690), première édition du dictionnaire de l'Académie (1694), dictionnaire de Trévoux (1704)." },
            { titre: "Le jugement de Dauzat", t: "Les grammairiens des XVIIe et XVIIIe siècles ont aidé à former une langue commune, nationale et littéraire ; mais ils se sont placés au seul point de vue didactique, et des principes inexacts ont longtemps pesé sur la science." },
          ],
        },
        { b: "h", t: "Le bon usage : deux conceptions de la norme" },
        {
          b: "p",
          t: "Au début du XVIIe siècle, dit Dauzat, on admet que l'**usage** est la seule règle du langage. Une anecdote rapportée par son disciple Racan veut que Malherbe (1555-1628) se soit renseigné auprès des crocheteurs, les portefaix du port : peu importe qu'elle soit exacte, elle dit l'idée, que le bon langage est celui que parlent les gens. Sous l'influence de l'hôtel de Rambouillet, l'usage se restreint vite au **bel usage**, celui des salons et de la Cour.",
        },
        {
          b: "def",
          titre: "bon usage (Vaugelas)",
          t: "Claude Favre de Vaugelas (1585-1650), dans ses *Remarques sur la langue françoise* (1647), définit le bon usage par la façon de parler de « la plus saine partie de la Cour », en accord avec celle des meilleurs auteurs du temps. C'est une norme **sociale** : elle choisit un groupe de locuteurs et le prend pour référence.",
        },
        {
          b: "p",
          t: "Dauzat écrit que Vaugelas « ne condamne pas » et se contente d'enregistrer, comme l'Académie, « greffier de l'usage » ; Molière aurait tort de le faire passer pour un juge. La réalité est plus nuancée. Chez Molière, Philaminte renvoie sa servante Martine pour un mot « qu'en termes décisifs condamne Vaugelas » (*Les Femmes savantes*, acte II). Et Vaugelas lui-même tranche entre des usages concurrents : décrire le bon usage, c'est déjà exclure les autres. Dauzat a raison sur le principe (la règle se fonde sur l'usage, pas sur une raison extérieure) ; il simplifie sur le ton.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Norme d'usage", t: "Est correct ce que dit un groupe de référence (la Cour, les bons auteurs). La règle suit l'usage, qui varie : on peut en arriver à l'idée d'évolution, que Dauzat estime avoir été ainsi à portée de main." },
            { titre: "Norme de raison", t: "Est correct ce qui est conforme à la raison : la règle est un précepte, la grammaire introduit le bien et le mal, et l'on peut condamner un usage universel comme « corruption »." },
          ],
        },
        { b: "h", t: "Port-Royal : la grammaire générale et raisonnée" },
        {
          b: "def",
          titre: "grammaire générale et raisonnée",
          t: [
            "Titre abrégé de la *Grammaire générale et raisonnée* d'Antoine Arnauld (1612-1694) et de Claude Lancelot (vers 1615-1695), publiée à Paris en 1660. Elle veut donner les fondements de l'art de parler, **les raisons de ce qui est commun à toutes les langues** et celles de leurs principales différences. Elle est **générale** parce qu'elle cherche ce qui vaut pour toutes les langues, **raisonnée** parce qu'elle explique par la raison.",
            "Le principe est que parler, c'est expliquer ses pensées par des signes, et que les mots se classent d'après ce que fait la pensée : concevoir, juger, raisonner. Les uns désignent les **objets** de nos pensées (noms, articles, pronoms, participes, prépositions, adverbes), les autres la **manière** de nos pensées (verbes, conjonctions, interjections). Le verbe est défini par l'affirmation, et le seul vrai verbe est *être* : les autres verbes sont *être* joint à un attribut.",
          ],
        },
        {
          b: "p",
          t: "L'idée d'un lien entre grammaire et logique n'est pas nouvelle. Dauzat la fait remonter à Aristote et aux stoïciens, et la voit déjà chez Jules-César Scaliger (*De causis linguae Latinae*, 1540) et chez Francisco Sánchez de las Brozas, dit Sanctius (*Minerva*, 1587), qui explique les irrégularités du latin en supposant des mots sous-entendus : nous retrouverons cette ellipse. Elle est dans l'air du temps : la même année 1662, des mêmes milieux, paraît la *Logique ou l'Art de penser*, présentée dans « Port-Royal, Leibniz et Boole » (de la logique « Syllogistique »).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La grammaire reflète les opérations de l'esprit (concevoir, juger, raisonner). (prémisse 1)",
            "Ces opérations sont les mêmes chez tous les hommes : la logique est universelle. (prémisse 2)",
            "Donc il existe une grammaire universelle, que les langues réalisent plus ou moins bien. (conclusion)",
            "Donc les langues les plus régulières sont les plus parfaites, et l'usage populaire qui s'en écarte est une corruption. (conséquence normative, que Dauzat attribue à l'école)",
          ],
        },
        {
          b: "p",
          t: "Dauzat décrit les conséquences de cette conception : la règle devient un précepte moral ; les langues connaissent croissance, apogée et déclin selon leur obéissance à la raison ; elles peuvent se fixer une fois parfaites ; seuls les classiques (Démosthène, Cicéron, Virgile ; Racine, Bossuet, La Bruyère, Boileau) sont à étudier, Corneille étant jugé archaïque ; le français parlé doit se conformer au « grand siècle » ; et l'on se méfie des patois (voir « Puristes, norme et politique »). L'idée dure : Condillac fait de la grammaire une partie de l'art de penser, et un auteur de 1875, Chaignet, écrit encore que le système des formes grammaticales est le système des rapports logiques. Elle se voit aussi dans l'éloge du français comme langue de « l'ordre naturel » (Rivarol, *Discours sur l'universalité de la langue française*, 1784).",
        },
        {
          b: "piege",
          titre: "Une caricature de Port-Royal",
          t: "Dauzat résume la grammaire de Port-Royal par ses conséquences normatives. Or ses auteurs annoncent explicitement qu'ils étudient les **différences** entre langues, et ils font de l'usage le juge de ce qui se dit. Leur analyse est parfois fine : « Dieu invisible a créé le monde visible » est décomposée en trois propositions sous-jacentes (Dieu est invisible ; Dieu a créé le monde ; le monde est visible). Cette idée d'une structure cachée sous la phrase sera reprise (section « Ce que la linguistique a corrigé depuis »). La critique de Dauzat vise surtout les héritiers scolaires de Port-Royal.",
        },
        {
          b: "retenir",
          t: [
            "L'ancienne grammaire moule les langues sur le latin et vise le didactique.",
            "Deux normes s'opposent : l'usage (Vaugelas, bel usage) et la raison (Port-Royal).",
            "La *Grammaire générale et raisonnée* (1660) lie grammaire et logique et cherche ce qui est commun à toutes les langues ; ses héritiers en tirent une norme de régularité.",
            "Dauzat caricature un peu : Port-Royal tient compte des différences et de l'usage ; Vaugelas tranche entre usages.",
          ],
        },
      ],
    },
    /* ───────────────────────────── 2. Logique contre langage ───────────────────────────── */
    {
      id: "logique-langage",
      titre: "Logique contre langage",
      blocs: [
        {
          b: "p",
          t: "Dauzat ouvre son livre sur une thèse : une langue ne s'explique qu'**historiquement**, non par la logique. Ses traits généraux et particuliers ont leur raison d'être dans leurs antécédents ; une langue n'est pas un système rationnel conçu à l'avance, et les grammairiens de la grammaire générale se sont trompés. Voyons ce que cette thèse affirme, ce qu'elle laisse de côté, et ce que les logiciens en pensent.",
        },
        { b: "h", t: "La thèse historiciste" },
        {
          b: "def",
          titre: "thèse historiciste (Dauzat)",
          t: "L'état d'une langue à un moment donné s'explique par son histoire, non par un plan logique. La syntaxe est affaire d'usage et d'association d'idées ; ce n'est pas la langue qui reflète la pensée, c'est la pensée qui se plie au moule de la phrase, et même les grands esprits ne changent pas la syntaxe.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Thèse 1 : une langue n'est pas construite d'après la logique", t: "Acceptée de presque tous, logiciens compris (voir plus bas Frege, Russell, Wittgenstein)." },
            { titre: "Thèse 2 : la forme d'une langue s'explique d'abord par son histoire", t: "Acceptée comme méthode : on rend raison d'un état par les états antérieurs. Mais l'histoire dit comment on est arrivé là, non pourquoi certains états ne se rencontrent jamais." },
            { titre: "Thèse 3 : aucune contrainte de la pensée ne pèse sur les langues", t: "Contestée : des régularités profondes (typologie, grammaire générative, sémantique formelle) laissent penser que la diversité a des limites (voir la dernière section)." },
          ],
        },
        {
          b: "p",
          t: "Dauzat prévoit l'objection : certaines structures (négation, quantification, condition) se retrouvent partout et suggèrent des contraintes logiques. Il répond que la syntaxe est affaire d'usage et d'analogie. La réponse ne vaut que contre la thèse 3 prise au sens fort ; elle laisse intacte la question de savoir **pourquoi** l'usage, partout, retrouve ces structures.",
        },
        { b: "h", t: "Le mot ne généralise pas : volatilis" },
        {
          b: "p",
          t: "Le logicien décrit la formation d'un concept général par comparaison des espèces et abstraction des caractères communs : l'idée d'oiseau viendrait de la comparaison des oiseaux. Dauzat soutient que le langage procède autrement.",
        },
        {
          b: "ex",
          titre: "« Le volant »",
          t: "Le latin a pu appeler les oiseaux *volatilia* (« les volants », comme dans la Vulgate) en pensant au vol. Ce n'est pas une généralisation : les oiseaux ont bien d'autres caractères communs, et le vol caractérise aussi les insectes, qui ne reçoivent pas ce nom. Le mot retient un **trait saillant**, pas l'ensemble des traits partagés.",
        },
        {
          b: "p",
          t: "Dauzat ajoute que les classements populaires dépendent de l'intérêt des locuteurs : les pêcheurs distinguent beaucoup de poissons là où les terriens n'ont qu'un mot, et aucune langue populaire n'aurait de mot pour « mammifères » ou « insectes ». L'ethnobiologie (Brent Berlin) confirme en gros ces faits : les langues ont souvent des termes englobants comme *arbre*, *oiseau*, *poisson*, rarement *mammifère*. Pour la classification savante par genre et différence, voir « Les cinq universaux » et « La définition » (de la logique arabe classique) ; pour la nomenclature de Linné, « Analogie, formation des mots et emprunts (linguistique) ».",
        },
        { b: "h", t: "Le moule sujet-verbe-attribut" },
        {
          b: "p",
          t: "Dauzat juge que la grammaire générale a identifié le jugement à la phrase et le raisonnement à l'enchaînement de phrases. Sa critique la plus concrète vise l'**analyse logique**, exercice scolaire qui découpe la phrase en propositions, et le réflexe de tout ramener au type sujet-verbe-attribut : « je marche » serait « je suis marchant ». La syllogistique fait le même geste de mise en forme (« Pierre court » devient « Pierre est courant », voir « Les propositions catégoriques »), mais pour une raison de méthode, non de description de la langue.",
        },
        {
          b: "ex",
          titre: "Une analyse absurde",
          t: "Dans « Une brise faisait frissonner les arbres au bord de la route », un manuel de l'époque (cité par Dauzat d'après Brunot) analyse « au bord de la route » comme une proposition incidente explicative elliptique : sujet *qui* (sous-entendu), verbe *étaient* (sous-entendu), attribut *situés au bord de la route*. Meillet n'y voit qu'un mot juste : démence. Le procédé est celui de l'ellipse de Sanctius : on invente les mots qui manquent pour que la phrase entre dans le moule.",
        },
        {
          b: "piege",
          titre: "Ce que le moule S est P ne dit pas",
          t: "Beaucoup de phrases n'ont pas la forme sujet-prédicat. « Pierre donne un livre à Marie » met en rapport trois êtres ; « il pleut » n'a pas de sujet qui désigne quelque chose. Frege (*Begriffsschrift*, 1879) remplace le couple sujet-prédicat par la **fonction et l'argument**, ce qui permet de traiter les relations (voir « Traduire en langage du premier ordre » dans la logique des prédicats). Le défaut de l'analyse logique scolaire, c'est de forcer la langue dans un moule que la logique moderne a abandonné.",
        },
        {
          b: "formule",
          f: "D(a, b, c)",
          legende: "« Pierre donne un livre à Marie » : un prédicat à trois places (*a* : Pierre, *b* : ce livre, *c* : Marie). Aucune forme sujet-copule-prédicat ne la rend sans artifice.",
        },
        { b: "h", t: "Ce que disent les logiciens eux-mêmes" },
        {
          b: "p",
          t: "La thèse 1 n'oppose pas les linguistes aux logiciens : les fondateurs de la logique moderne la soutiennent. Frege compare sa notation à la langue comme le microscope à l'œil : l'œil est plus souple, mais le microscope voit ce que l'œil ne voit pas. Russell (*On Denoting*, 1905) montre que la forme grammaticale d'une phrase peut égarer sur sa forme logique. Wittgenstein écrit dans le *Tractatus* (4.002) que le langage déguise la pensée. La divergence tient à la conclusion : le logicien construit une notation régulée, le linguiste décrit la langue telle qu'elle est.",
        },
        {
          b: "rem",
          t: "Pour la traduction du français en formules et ses ambiguïtés (« un » générique ou existentiel, portée des quantificateurs), voir « Traduire le français en formules » (logique propositionnelle) et « Traduire en langage du premier ordre » (logique des prédicats). Nous ne les reprenons pas.",
        },
        { b: "h", t: "L'ordre des mots" },
        {
          b: "cartes",
          items: [
            { titre: "Français : sujet-verbe-complément", t: "« Il mange du pain » : sujet, verbe, complément." },
            { titre: "Allemand : verbe final en subordonnée", t: "« dass er Brot isst » : le verbe conjugué est rejeté à la fin." },
            { titre: "Turc : complément avant le verbe", t: "« Ali ekmeği yiyor » : Ali, le pain, mange. Le verbe est en dernière place." },
            { titre: "Interrogation : sujet après le verbe", t: "« Mange-t-il ? » : le pronom sujet passe après le verbe. Le verbe vient aussi en tête en arabe classique (*akala l-waladu l-khubza*, « mangea le garçon le pain »)." },
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les langues placent le verbe au milieu, à la fin ou au début, et inversent le sujet dans l'interrogation. (prémisse 1)",
            "Ces constructions n'obéissent à aucune logique. (prémisse 2)",
            "Donc la syntaxe est affaire d'usage et d'association d'idées. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "L'argument réussit contre l'idée que l'**ordre des mots** reflète l'ordre de la pensée : si c'était le cas, toutes les langues auraient le même. Il ne dit rien de la **structure** sous-jacente (qui prédique quoi de quoi, quelle négation porte sur quoi). La prémisse 2 est aussi trop forte. Joseph Greenberg (« Some universals of grammar… », 1963), comparant une trentaine de langues, a établi des **corrélations** entre les ordres : par exemple, les langues à verbe en tête sont presque toujours à prépositions, celles à verbe final presque toujours à postpositions. Conventionnel ne veut donc pas dire quelconque.",
        },
        {
          b: "retenir",
          t: [
            "Dauzat : une langue s'explique par son histoire ; le nom d'une classe retient un trait saillant, non une abstraction logique.",
            "L'analyse logique scolaire force les phrases dans le moule sujet-verbe-attribut ; la logique moderne l'a elle-même abandonné (fonction et argument).",
            "Logiciens et linguistes s'accordent que la grammaire n'est pas la logique ; ils diffèrent sur ce qu'on en fait.",
            "L'ordre des mots est conventionnel, mais lié par des corrélations (Greenberg).",
          ],
        },
      ],
    },
    /* ───────────────────────────── 3. Loi et règle ───────────────────────────── */
    {
      id: "loi-regle",
      titre: "Loi et règle",
      blocs: [
        {
          b: "p",
          t: "Dauzat tient pour irréductible l'opposition entre la **règle** de l'ancienne grammaire et la **loi** de la linguistique nouvelle. Le moment est décisif : la linguistique prend conscience d'elle-même et se range à côté de la physique et de la biologie. En 1878, la préface des *Morphologische Untersuchungen* d'Osthoff et Brugmann fait le manifeste des néo-grammairiens : les lois phonétiques opèrent sans exception (le principe est exposé dans « Linguistique : naissance et courants (Dauzat) » et « Sons, lois phonétiques et écriture (linguistique) »). Ici, le point est philosophique : que veut dire « loi » ?",
        },
        {
          b: "def",
          titre: "règle et loi",
          t: [
            "La **règle** de l'ancienne grammaire est **prescriptive** : elle dit ce qu'on doit dire, admet des exceptions arbitraires, se proclame immuable et prétend régenter l'usage.",
            "La **loi** linguistique est **descriptive** : elle constate un rapport de nécessité, relatif à une époque et à une langue, sans exception dans son domaine, comme tout rapport de causalité.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Règle prescriptive", t: "« On ne dit pas *je m'en rappelle*. » On peut y contrevenir : c'est alors une faute." },
            { titre: "Règle constitutive", t: "Ce que le locuteur sait faire, sans l'avoir appris : la grammaire d'un enfant contient des règles qu'il suit et ne formule pas. Voir « Suivre une règle » dans « Définir, nommer, employer les mots » et la distinction règle régulative et constitutive dans « Actes de langage, implicature et communication »." },
            { titre: "Loi synchronique et diachronique (Saussure)", t: "Dans le *Cours* de 1916, la loi synchronique est générale mais non impérative (c'est l'état d'un système) ; la loi diachronique est impérative (le changement s'impose aux locuteurs) mais non générale (elle vaut pour un événement, une langue, une époque)." },
          ],
        },
        {
          b: "rem",
          titre: "Une loi qui n'est pas une loi de physique",
          t: "La loi phonétique est relative à un temps et à un lieu : elle ne vaut pas pour toujours ni pour toutes les langues. C'est donc une régularité historique plutôt qu'une loi de la nature au sens des physiciens. Pour ce que veut dire loi dans les sciences, voir « Réfutabilité, démarcation et critique de la falsification » (Philosophie des sciences).",
        },
        { b: "h", t: "Expliquer l'exception par l'histoire" },
        {
          b: "p",
          t: "Brunot juge que « l'idée de l'exception est vraiment trop grossière ». Pour lui, la grammaire n'a pas à dire le *pourquoi* ; elle doit expliquer le *comment*, et l'explication vient de l'histoire. Le pluriel *chevaux* (voir « Linguistique : naissance et courants (Dauzat) ») est l'exemple type : une anomalie en apparence, une régularité en fait.",
        },
        {
          b: "ex",
          titre: "Les sept pluriels en -oux",
          t: "On enseigne que *bijou*, *caillou*, *chou*, *genou*, *hibou*, *joujou*, *pou* font leur pluriel en *-x*. Dauzat, après Brunot, juge la règle arbitraire. L'histoire en donne la raison : l'*x* était une graphie abrégée de *-us* en ancien français, et les mots en *-ou* l'ont perdue presque tous par régularisation analogique ; sept l'ont gardée. L'explication historique ne **justifie** pas la règle (rien ne la rend meilleure), elle la rend **intelligible**.",
        },
        { b: "h", t: "La rationalisation ad hoc" },
        {
          b: "p",
          t: "Quand les logiciens-grammairiens se heurtent à une exception, ils s'efforcent de la justifier par la raison, avec des distinctions arbitraires. Dauzat cite un grammairien de 1865, Guerrier de Haupt : après *douter*, on emploierait *ne*, sauf pour exprimer une vérité éternelle. La distinction est inventée après coup pour sauver la règle. C'est la structure de l'**hypothèse auxiliaire** (voir « Réfutabilité, démarcation et critique de la falsification ») : on protège une théorie en lui adjoignant une exception « motivée ».",
        },
        {
          b: "ex",
          titre: "Le *ne* explétif : logique ou contamination ?",
          t: "Dans « il est plus grand que je ne croyais », le *ne* ne nie rien. On a voulu y voir une négation cachée. Dauzat propose une explication historique : une **contamination syntaxique** (une des quatre sortes d'analogie de Victor Henry) avec la locution voisine « je ne le croyais pas aussi grand ». Une autre hypothèse, de Damourette et Pichon, voit dans ce *ne* la marque d'un désaccord (*discordantiel*) entre le fait et l'attente. Les deux sont des hypothèses, mais aucune ne suppose que la langue obéit à la logique.",
        },
        { b: "h", t: "L'utilité gouverne-t-elle le langage ?" },
        {
          b: "p",
          t: "Dauzat s'attaque au « progrès des langues ». Il note aussi que l'évolution échappe à la réflexion et à la volonté (voir « La langue, fait social et historique (linguistique) » pour l'inconscient du changement, et « Linguistique : naissance et courants (Dauzat) » pour la neutralité du progrès). Voici l'argument tiré de l'utilité.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si l'utilité commandait, on ne perdrait pas de formes commodes. (prémisse 1)",
            "Or le français a perdu le passé défini à l'oral, et remplacé *destre* et *senestre* par *droit* et *gauche*, qui servent aussi à dire « tout droit » ou « un homme gauche ». (prémisse 2)",
            "Toute langue garde des synonymes inutiles ; les changements de déclinaison ou de suffixe n'apportent aucun service. (prémisse 3)",
            "Donc l'utilité ne gouverne pas le langage, et le progrès des langues est un mythe. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "La prémisse 1 est un *si* trop fort : une forme peut disparaître parce qu'une autre la remplace sans perte globale. Le passé composé a pris en partie les emplois du passé simple. Dauzat lui-même décrit plus loin des **compensations** (le pronom devient la marque de la personne, l'article celle du pluriel), qui sont des réorganisations fonctionnelles. André Martinet (*Économie des changements phonétiques*, 1955) a défendu que le changement résulte d'un équilibre entre besoin de communiquer et moindre effort. La conclusion juste est plus modeste : l'utilité n'est **pas la seule** cause, et ses effets ne sont pas un progrès général.",
        },
        {
          b: "ex",
          titre: "Amphibologie : droit, gauche",
          t: "Une **amphibologie** est une expression à deux sens possibles. « Je vais à droite », « je vais tout droit », « cet homme est gauche », « il tourne à gauche » : le même mot désigne une direction, une qualité (la ligne droite, sans détour), un défaut (maladroit). Dauzat y voit la preuve que les langues ne sont pas gouvernées par la logique. C'est de la polysémie, que traite « Le mot, l'idée et le changement de sens (linguistique) » ; la logique, elle, la traite comme un défaut à lever par un dictionnaire (voir « Concept et jugement » dans le manṭiq, à propos de l'homonymie, *ishtirāk*).",
        },
        {
          b: "retenir",
          t: [
            "Règle : prescriptive, avec exceptions ; loi : descriptive, nécessaire dans son domaine, relative à une époque et à une langue.",
            "L'histoire rend intelligible une exception (*-oux*) sans la justifier.",
            "Une exception « motivée » inventée après coup est une rationalisation ad hoc.",
            "L'utilité n'est pas la seule cause du changement ; elle n'en fait pas un progrès.",
          ],
        },
      ],
    },
    /* ───────────────────────────── 4. Syntaxe ───────────────────────────── */
    {
      id: "syntaxe",
      titre: "Syntaxe : décrire et expliquer",
      blocs: [
        {
          b: "p",
          t: "Dauzat présente la **syntaxe descriptive** comme une étude très ancienne mais longtemps imparfaite : elle classe les rapports entre les mots et les types de phrases. Selon lui, l'orthographe a égaré les grammairiens sur des « règles » artificielles. Il recommande la **méthode statistique**, qui avait rénové la syntaxe du latin, pour les langues romanes ; il se méfie de la syntaxe des écrivains, souvent artificielle, et donne la préséance à la langue parlée. Les syntaxistes de son temps (Delbrück) savent la difficulté pour les langues mortes, dont on n'a que des textes littéraires.",
        },
        {
          b: "rem",
          titre: "Les corpus aujourd'hui",
          t: "La méthode que Dauzat réclame existe : la linguistique de corpus compte les emplois dans de grands ensembles de textes écrits et oraux. Le *Bon Usage* de Maurice Grevisse (1936) s'appuie, lui, sur des citations d'écrivains, ce qui est exactement le choix que Dauzat critique ; la description du français parlé a pris son essor plus tard.",
        },
        { b: "h", t: "L'extension analogique d'une construction" },
        {
          b: "p",
          t: "La syntaxe historique explique les évolutions par les mêmes mécanismes que le vocabulaire (voir « Analogie, formation des mots et emprunts (linguistique) » pour l'analogie en général). Dauzat prend un cas ancien : en latin populaire, *liber de Petro* a remplacé *liber Petri*.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Extraction", t: "*De* marque d'abord l'éloignement : « venir de Rome »." },
            { titre: "Origine", t: "Par contamination avec les emplois voisins : « un homme de Rome »." },
            { titre: "Attribution", t: "« Le livre de la bibliothèque » : ce qui appartient à un ensemble." },
            { titre: "Possession", t: "« Le livre de Pierre » : le génitif latin est supplanté. La construction avec *de* s'est étendue de cas en cas." },
          ],
        },
        { b: "h", t: "Perdre les flexions, les compenser" },
        {
          b: "p",
          t: "Quand les flexions s'effacent, la syntaxe prend le relais. Dauzat note que le français a perdu ses derniers cas au XIVe siècle, l'anglais plus tôt ; ensuite les pluriels disparaissent dans la prononciation, ou les féminins, et les désinences personnelles s'effacent. Le **pronom personnel**, devenu inséparable du verbe, exprime la personne (*je donne, tu donnes, il donne* se prononcent de la même façon, seuls les pronoms les distinguent) ; le pluriel se marque sur l'**article** (*les hommes, des hommes*, avec la liaison). Pour le *s* muet du pluriel, voir « Sons, lois phonétiques et écriture (linguistique) ».",
        },
        {
          b: "p",
          t: "Dauzat y voit un perpétuel recommencement : le grec primitif *didōmi, didōsi* avait des désinences qui ont pu être, à l'origine, des pronoms accolés au verbe, ce que le français retrouve avec *je, tu* placés devant. C'est l'**évolution cyclique** décrite dans « Linguistique : naissance et courants (Dauzat) » (la grammaticalisation de Meillet). L'hypothèse que les désinences viennent de pronoms remonte à Bopp ; elle est plausible mais n'est pas démontrée pour toutes les désinences.",
        },
        {
          b: "piege",
          titre: "La compensation n'est pas une loi",
          t: "Il est tentant d'en faire une règle : perte des cas, donc ordre fixe des mots. Mais des langues sans cas ont un ordre libre, et l'inverse existe. La compensation décrit des cas réels (français, anglais) ; elle ne se déduit pas d'un principe.",
        },
        {
          b: "ex",
          titre: "« Insulter de »",
          t: "Dans un film de 2008, *Entre les murs* (Laurent Cantet, d'après François Bégaudeau), un personnage dit qu'on l'a « insultée de » tel mot injurieux. La construction mêle *insulter quelqu'un* et *traiter quelqu'un de* : c'est une contamination syntaxique au sens de Henry, du même type que le *ne* explétif. Qu'elle soit « incorrecte » est un jugement de norme (voir la section « Puristes, norme et politique »), pas un fait de syntaxe.",
        },
        {
          b: "retenir",
          t: [
            "La syntaxe descriptive classe les rapports de mots et les types de phrases ; la parole prime sur la syntaxe des écrivains.",
            "Les constructions s'étendent par analogie et contamination (*de* pour le génitif).",
            "La perte des flexions est compensée : pronom pour la personne, article pour le nombre.",
          ],
        },
      ],
    },
    /* ───────────────────────────── 5. Pédagogie ───────────────────────────── */
    {
      id: "pedagogie",
      titre: "Pédagogie grammaticale",
      blocs: [
        {
          b: "p",
          t: "Dauzat consacre un chapitre à l'enseignement de la grammaire devant la science : les bases scientifiques de la pédagogie, les idées fausses à rejeter (méthode déductive, définitions a priori, exceptions, règles inexactes, superstition de la forme écrite) et les principes nouveaux. La pédagogie grammaticale est autonome ; elle ne doit pas reposer sur des bases inexactes, et l'héritage classique pèse encore sur l'enseignement, surtout celui de la grammaire française.",
        },
        { b: "h", t: "Brunot : l'induction et l'ordre combiné" },
        {
          b: "def",
          titre: "méthode de Brunot",
          t: "Ferdinand Brunot (1860-1938), auteur d'une *Histoire de la langue française*, applique la méthode scientifique à l'école (cours de 1908-1909 sur *L'Enseignement de la langue française* ; *Méthode de langue française*, avec Bony). Deux principes : le **procédé inductif** (extraire les règles de l'observation des faits au lieu de les déduire) et l'**ordre combiné** (grouper grammaire, vocabulaire, lecture et rédaction autour d'idées générales, parce que le but est d'apprendre la langue et non la grammaire).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La langue est un fait social, produit du passé, non une création voulue et réfléchie. (prémisse 1)",
            "Les explications fondées sur la logique sont a priori. (prémisse 2)",
            "Donc l'explication grammaticale doit être historique et inductive : la grammaire est une science d'observation, non une branche de la logique. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Dauzat reprend la formule de Brunot : si la grammaire est une école médiocre de logique, la logique est une très mauvaise maîtresse de grammaire. L'argument a un trou : de « l'explication logique est a priori » on ne peut conclure qu'elle est fausse. Il faut en plus montrer qu'elle échoue (comme on l'a vu pour l'analyse logique). Notons enfin que Brunot a lui-même écrit plus tard *La Pensée et la langue* (1922), qui part des idées à exprimer plutôt que des formes : le divorce avec la pensée n'est pas total.",
        },
        {
          b: "rem",
          titre: "La grammaire de Port-Royal, la logique et le manṭiq",
          t: "Cette discussion rejoint un débat plus ancien de la tradition islamique, entre le grammairien al-Sīrāfī et le logicien Mattā ibn Yūnus (Bagdad, vers 937), exposé dans « Le manṭiq : histoire et place ». Al-Sīrāfī dit que la logique est faite pour le grec ; Mattā répond qu'elle porte sur les sens (*maʿānī*), que toutes les langues expriment. Meillet et Brunot rejoignent le premier sur un point : les catégories logiques n'ont pas à régir une langue. Ils ne contestent pas le second : on peut étudier les sens, indépendamment des mots, dans une discipline qui n'est pas la grammaire.",
        },
        { b: "h", t: "Des définitions a priori impossibles" },
        {
          b: "p",
          t: "Dauzat pose, après Brunot, que la grammaire ne peut pas procéder par définitions a priori comme les mathématiques : il est impossible de réunir dans une phrase juste tous les emplois d'une forme. La définition grammaticale est vague, incomplète ou fausse, parce que fonction et forme des mots sont mobiles. Exemple : définir le radical comme « la portion du verbe qui ne change pas » échoue, puisque *prends, prenons, prennent* changent trois fois de radical. Il vaut mieux dire que les terminaisons s'ajoutent à une portion qui porte le sens propre. Ainsi un écolier qui devait conjuguer « se tenir mal » l'a conjugué comme *aimer* (« je me tiente mal »), appliquant avec logique le modèle de départ : la déduction propage l'erreur initiale.",
        },
        {
          b: "p",
          t: "Les définitions notionnelles des parties du discours (« le verbe exprime une action ») ont le même défaut : *dormir* n'est pas une action, *départ* est un nom d'action. La linguistique du XXe siècle les a remplacées par des critères de forme et de distribution (Bloomfield, *Language*, 1933 ; Harris), c'est-à-dire par ce que Dauzat appelle l'appellation empirique.",
        },
        { b: "h", t: "Les règles inexactes : la double description" },
        {
          b: "p",
          t: "Dauzat dénonce deux défauts de la grammaire traditionnelle : avoir calqué le français sur le latin et n'avoir eu souci que de la forme écrite. Exemple : « le féminin se forme par l'addition d'un e muet ». À l'oral, *petit* et *petite*, *gros* et *grosse*, *grand* et *grande* se distinguent par une **consonne qui apparaît** ; l'enfant se trouve devant un « e muet qui n'est rien » et qui fait pourtant entendre toutes les consonnes. La grammaire rationnelle doit décrire **simultanément** l'écrit et le parlé.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Au Moyen Âge", t: "L'orthographe correspondait à peu près à la prononciation : on faisait entendre le *t* de *petit* et l'*e* de *petite*. L'addition de l'*e* marquait bien le féminin, pour l'œil comme pour l'oreille." },
            { titre: "Aujourd'hui, à l'oral", t: "Le *e* et les consonnes finales ne sont plus prononcés au masculin : le féminin se distingue par l'adjonction de la consonne que le masculin a perdue. La phonologie générative parlera de « consonne latente »." },
            { titre: "À l'écrit", t: "La règle de l'*e* reste valable, mais elle ne concerne plus que la langue écrite : le maître doit le dire." },
          ],
        },
        {
          b: "p",
          t: "Dauzat y ajoute la **superstition de la forme visuelle**, qui conduit à méconnaître l'évolution. Les maîtres enseignent le passé défini et le passé antérieur, alors que dans la moitié nord de la France parlée ils sont remplacés par le passé indéfini et le passé **surcomposé** (*quand il a eu fini*), d'usage courant mais longtemps absent des grammaires. Nuance : le surcomposé figure aujourd'hui dans les grammaires de référence, mais ce décalage entre norme enseignée et usage vivant reste un thème.",
        },
        { b: "h", t: "Les principes nouveaux" },
        {
          b: "liste",
          items: [
            "Se défier du dogmatisme : la science est modeste et se borne souvent à constater.",
            "Penser l'évolution : l'état d'une langue est momentané, et une langue a changé avant et changera après.",
            "Enseigner en puriste, si l'on veut, mais sans enclore la langue dans des barrières artificielles : telle locution réprouvée aujourd'hui peut s'imposer demain.",
            "Garder la liberté des procédés pédagogiques, sans rompre avec la linguistique.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Brunot : induction et ordre combiné ; la grammaire est une science d'observation.",
            "Les définitions a priori échouent ; les parties du discours se définissent aujourd'hui par la forme et la distribution.",
            "Décrire à la fois l'écrit et l'oral (féminin, temps surcomposés).",
          ],
        },
      ],
    },
    /* ───────────────────────────── 6. Puristes et norme ───────────────────────────── */
    {
      id: "norme",
      titre: "Puristes, norme et politique",
      blocs: [
        {
          b: "h",
          t: "Fixer ou unifier ?",
        },
        {
          b: "p",
          t: "Une erreur courante, dit Dauzat, est de croire qu'une langue peut être **fixée** par l'orthographe ou la littérature. Le français n'a pas été fixé au XVIIe siècle (Brunot, Meillet) : le moment où la langue écrite change le moins est celui où la langue parlée change le plus (désinences, particules, passage à un type à préfixation, vu plus haut avec les pronoms). La norme écrite classique cache l'évolution de l'oral. Il faut donc distinguer deux choses.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Fixité", t: "Immobilité d'une langue. Impossible, parce que la langue parlée change de génération en génération." },
            { titre: "Unité", t: "Existence d'une norme commune, comprise par tous. Possible, par l'école, l'écrit, un pouvoir central (voir « La langue, fait social et historique (linguistique) »)." },
          ],
        },
        {
          b: "def",
          titre: "système, norme, usage (Coseriu)",
          t: "Eugenio Coseriu (1952) distingue trois niveaux : le **système** (ce que la langue permet), la **norme** (ce que la communauté réalise de coutume) et la **parole** (les actes individuels). Brunot en donne un exemple : le système français permettrait *vieillardin* sur le modèle d'*enfantin* ; l'usage admet l'un et repousse l'autre. Le suffixe *-ière* donne des sens tout différents (*couturière, épicière, souricière*) : la forme l'emporte sur le sens.",
        },
        {
          b: "ex",
          titre: "L'arabe : norme écrite et dialectes",
          t: "Le cas de l'arabe, norme écrite maintenue par le Coran et l'école, avec des dialectes parlés très divergents (diglossie), est présenté dans « La langue, fait social et historique (linguistique) ». Il illustre la distinction : unité de l'écrit, divergence de l'oral. Pour les grammairiens arabes, la même tension se joue dans le débat entre *samāʿ* (ce qu'on a entendu des locuteurs de confiance) et *qiyās* (l'analogie qui régularise) : les grammairiens de Basra, plus rigoureux sur l'analogie, écartent des formes que ceux de Kūfa acceptent ; Ibn Jinnī (m. 392/1002) consacre dans *al-Khaṣāʾiṣ* un développement au conflit des deux. C'est l'équivalent arabe de l'opposition entre usage et raison.",
        },
        { b: "h", t: "Puristes contre linguistes" },
        {
          b: "def",
          titre: "purisme et descriptivisme",
          t: "Les **puristes** voient dans l'évolution une corruption, une déformation de la langue, et la combattent ; ils soutiennent aussi que les changements nuisent à la pensée. Les **linguistes** (descriptivistes) se bornent à constater et à analyser, et répondent que les changements sont inévitables et ont toujours existé. Selon Lecomte, la philosophie du langage s'intéresse moins à ce débat qu'au rapport entre langage et pensée.",
        },
        {
          b: "p",
          t: "Émile Deschanel (1819-1904) reprochait aux philologues d'accepter tout, comme des naturalistes devant des hybrides. Dauzat répond que la comparaison est juste mais que les évolutions critiquées sont **aussi régulières** que celles qui les ont précédées. Toute la grammaire classique repose sur d'anciens « barbarismes » :",
        },
        {
          b: "liste",
          items: [
            "*Liber Petri* → *liber de Petro* → *le livre de Pierre* : un écart du latin vulgaire devenu règle.",
            "*Je m'en rappelle*, condamné par les puristes (on devrait dire *je me le rappelle*), n'est pas plus étrange que le passage de *il m'en souvient* à *je m'en souviens*.",
            "Le peuple dit *mairerie* sur le modèle de *gendarmerie* ; la langue classique avait tiré *gendarmerie* de *gendarme*, et non *gendarmie* comme on l'eût fait des siècles plus tôt.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute forme aujourd'hui correcte a été un écart. (prémisse 1)",
            "Aucune ligne naturelle ne sépare la faute de l'évolution. (prémisse 2)",
            "Donc il n'y a qu'une question d'usage. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Le puriste peut répondre avec force : qu'une forme ait été un écart ne prouve pas qu'elle fût bonne, et que le changement soit inévitable n'interdit pas de choisir lequel on accepte. Il invoque des raisons sociales : une langue commune garantit l'intercompréhension entre régions et générations, donne accès aux textes du passé et égalise les chances à l'école. Dauzat admet cet **intérêt social** à ne pas admettre d'emblée l'usage populaire dans la langue soignée. Les deux positions ne se contredisent pas : l'une décrit (une langue change), l'autre prescrit (voici la variété à enseigner). Le tort commun est de passer de l'une à l'autre : « cela change, donc c'est bon » et « cela est mauvais, donc cela ne doit pas changer » ne se déduisent pas du fait. Voir « Métaéthique, valeurs et faits » (Morale et métaéthique) pour le passage de l'être au devoir.",
        },
        { b: "h", t: "La langue littéraire figée" },
        {
          b: "p",
          t: "Dauzat avertit aussi du danger inverse : une langue écrite coupée de la langue parlée se stérilise. Le latin littéraire s'est figé dès Claudien (vers 400) et chez le cardinal Bembo à la Renaissance, qui écrit un latin cicéronien (Érasme avait raillé ce cicéronianisme dans son *Ciceronianus*, 1528). La littérature byzantine, par obéissance à ces préceptes, n'a enrichi le patrimoine d'aucun chef-d'œuvre, selon lui ; le grec connaîtra jusqu'en 1976 la coexistence de la langue puriste et de la langue parlée. Dauzat en trouve le contrepoint dans le romantisme français, révolution linguistique qui a renié le « style noble » (Hugo : « Je mis un bonnet rouge au vieux dictionnaire », *Les Contemplations*, 1856).",
        },
        { b: "h", t: "Écrit, oral et réforme de l'orthographe" },
        {
          b: "liste",
          num: true,
          items: [
            "L'écriture n'est que la transcription de la parole. (prémisse 1)",
            "La langue évolue, l'orthographe reste. (prémisse 2)",
            "L'écart croît : discordance, perte de temps scolaire (les dictées), obstacle pour les étrangers. (prémisse 3)",
            "Il faut réformer par petites étapes régulières. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Dauzat cite des réformes ou des projets : Allemagne (conférence de 1901), Norvège, Brésil, Pays-Bas, États-Unis (le président Theodore Roosevelt ordonne en 1906 l'emploi de formes simplifiées dans les documents officiels, puis recule devant le Congrès), France (projets de l'Académie à la fin du XIXe siècle, arrêté de tolérances de 1901). La réforme est plus souvent demandée pour le français que pour l'italien, dont l'écriture est plus proche de la prononciation. La prémisse 1 est discutable : l'orthographe note aussi des rapports de sens (*grand, grandeur*) et distingue des homophones, ce que développe « Sons, lois phonétiques et écriture (linguistique) », qui présente aussi les rectifications de 1990.",
        },
        { b: "h", t: "Norme et politique" },
        {
          b: "p",
          t: "La norme est aussi un enjeu de pouvoir. Dauzat montre comment l'idée que la langue parfaite est régulière mène au mépris des patois : en 1794, la Convention charge l'abbé Grégoire d'un rapport « sur la nécessité et les moyens d'anéantir les patois et d'universaliser l'usage de la langue française ». Les historiens nuancent le lien avec Port-Royal : les motifs étaient surtout politiques (unité de la République, accès à l'administration) ; Dauzat y voit pourtant l'effet d'un rationalisme de la langue unique. Sur l'ordonnance de Villers-Cotterêts et la centralisation, voir « La langue, fait social et historique (linguistique) » ; sur les patois, « Dialectes, familles de langues et étymologie (linguistique) ».",
        },
        {
          b: "p",
          t: "La polémique est actuelle : la sortie d'*Entre les murs* (2008) a donné lieu à des articles, dont celui d'Alain Finkielkraut intitulé « Palme d'or pour une syntaxe défunte », qui s'insurgeait contre l'emploi de tournures jugées incorrectes. Le débat sur la pureté de la langue est repris par les politiques, souvent en lien avec l'éducation, l'identité et l'intégration. La question posée est celle-ci : le « bon usage » est-il une norme **sociale** (le parler d'un groupe qui a le pouvoir) ou une norme **logique** ? Dauzat répond que ce n'est pas une norme logique ; la sociolinguistique (Bourdieu, *Ce que parler veut dire*, 1982) soutient que c'est une norme sociale, qui a un prix sur le « marché » des échanges.",
        },
        {
          b: "retenir",
          t: [
            "Fixer une langue est impossible ; l'unifier est possible (fixité contre unité).",
            "Système, norme, usage : trois niveaux ; la norme est sociale.",
            "Puristes (prescrire) et linguistes (décrire) ne répondent pas à la même question.",
            "Une langue écrite figée meurt ; la norme est aussi un enjeu politique (Grégoire, 1794).",
          ],
        },
      ],
    },
    /* ───────────────────────────── 7. Langue logique ───────────────────────────── */
    {
      id: "langue-logique",
      titre: "Langue logique",
      blocs: [
        {
          b: "p",
          t: "Si les langues naturelles ne sont pas logiques, ne pourrait-on pas en bâtir une qui le soit ? La réponse de Dauzat est que la perfection logique n'est pas une perfection linguistique. Les projets de langues internationales (a priori ou a posteriori, volapük, espéranto, ido) et le débat sur leur utilité sont exposés dans « La langue, fait social et historique (linguistique) » ; nous ne gardons ici que l'idée de langue **logique**.",
        },
        { b: "h", t: "Le plan logique d'Ostwald" },
        {
          b: "p",
          t: "Les inventeurs récents procèdent a posteriori, comme la **koinè** (la langue commune de la Grèce, d'où le mot *koinē*, « commune »). Mais ils veulent, selon Wilhelm Ostwald (1853-1932, chimiste, prix Nobel 1909), un langage conforme aux lois de la logique, où serait établie une **correspondance numérique et réciproque entre les idées et les morphèmes** : un morphème par idée, une idée par morphème. C'est l'exact opposé de ce que la linguistique constate dans les langues naturelles (voir « Le mot, l'idée et le changement de sens (linguistique) » pour la polysémie).",
        },
        {
          b: "p",
          t: "Cet idéal a un ancêtre : la *characteristica universalis* de Leibniz, exposée dans « Port-Royal, Leibniz et Boole ». Louis Couturat (1868-1914), logicien et historien de Leibniz (*La Logique de Leibniz*, 1901 ; *L'Algèbre de la logique*, 1905), a défendu l'ido. Dauzat objecte que cette logique oublie que toute langue vivante évolue d'après des principes physiologiques et psychologiques qui n'ont rien de rationnel. Sa position est l'écho de la thèse historiciste.",
        },
        {
          b: "ex",
          titre: "Un projet a priori : Wilkins",
          t: "John Wilkins (*An Essay towards a Real Character and a Philosophical Language*, 1668) classe tous les concepts en quarante genres, et fait de chaque mot un code qui porte sa place dans la classification. Borges (« L'idiome analytique de John Wilkins », 1942) a montré l'arbitraire de ces classements : toute classification des idées est culturelle, ce qui rejoint l'argument de Dauzat sur les taxinomies populaires.",
        },
        { b: "h", t: "L'argument de la perfection" },
        {
          b: "liste",
          num: true,
          items: [
            "Une langue naturelle est un instrument complexe, adapté à l'infinie diversité de la pensée. (prémisse 1)",
            "Un outil trop simple ne rend pas les nuances. (prémisse 2)",
            "Donc la régularité logique d'une langue artificielle est un défaut, non une qualité. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Dauzat ajoute que distinguer le nom et l'adjectif par une désinence spéciale est peu utile, puisque le langage les fait passer d'une catégorie à l'autre, et que les irrégularités ont leurs raisons d'être. L'argument est solide contre l'idéal d'Ostwald, mais il y a deux failles : la régularité n'est pas la pauvreté (une langue peut avoir une dérivation régulière et exprimer des nuances par la combinaison de ses éléments, comme l'espéranto, qui a une littérature), et il confond deux fins. Un **langage formel** n'est pas une langue de communication : il est volontairement moins expressif (pas de nuance, d'ironie, d'implicature) pour gagner en précision, comme un instrument de mesure. Le logicien ne prétend pas parler en formules, il s'en sert pour étudier l'inférence.",
        },
        {
          b: "rem",
          titre: "Les langues construites pour la logique",
          t: "Quelques projets ont visé exactement cet objet : Peano a proposé en 1903 un *latino sine flexione* ; James Cooke Brown a imaginé le *Loglan* (1955), langue à grammaire fondée sur la logique des prédicats, dont est issu le *Lojban*. Ces langues ont des locuteurs, mais en petit nombre ; on y verrait volontiers une confirmation prudente de Dauzat : une langue construite peut être logique, mais ce n'est pas elle qui sert la vie sociale.",
        },
        { b: "h", t: "Convergence ou divergence : où prendre le commun ?" },
        {
          b: "p",
          t: "Couturat soutient que la langue universelle existe déjà en puissance dans les langues européennes. Dauzat répond que les langues se rapprochent par le **vocabulaire** (emprunts réciproques, néologismes gréco-latins) mais divergent par la **grammaire** (le latin et le gothique avaient des flexions parallèles ; le français moderne a perdu la plupart de ses flexions nominales, l'allemand conserve ses cas) et par la **prononciation**. Retirer le commun des langues européennes ne livre donc qu'un vocabulaire, pas une grammaire. À l'échelle du monde, il note deux mouvements : l'unification (les langues prééminentes écrasent les patois voisins et refoulent les idiomes indigènes avec l'expansion coloniale) et, à l'inverse, la segmentation, qui menace les langues trop étendues. La disparition des langues est traitée dans « Dialectes, familles de langues et étymologie (linguistique) ».",
        },
        { b: "h", t: "Une langue sans métropole" },
        {
          b: "liste",
          num: true,
          items: [
            "Toute langue vivante évolue de façon divergente. (prémisse 1)",
            "Une langue ne garde son unité que comme organe d'un groupe social ayant une capitale régulatrice (Paris pour le français). (prémisse 2)",
            "Une langue artificielle n'a pas de métropole. (prémisse 3)",
            "Donc elle se disloquera dès qu'elle sera vraiment parlée. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Dauzat cite à l'appui Muselli (*Le Spectateur*, 1909 : une langue internationale perd en triomphant son caractère professionnel). Les sources de lecture écrivent « Meselli » : c'est une erreur, il s'agit de Vincent Muselli. Les espérantistes ont fini par admettre l'évolution à regret, les idistes plus franchement, en espérant la réglementer (réformes de l'espéranto en 1894 et 1907, scission de l'ido). L'histoire donne des réponses partielles : l'espéranto n'a pas éclaté en dialectes mutuellement inintelligibles, sans doute parce que sa communauté, dispersée, s'est donné des textes de référence (le *Fundamento*, 1905) et une académie. La prémisse 2 est donc trop forte : une capitale n'est qu'un moyen parmi d'autres. L'anglais mondial montre inversement une langue dont l'usage dépasse tout centre.",
        },
        {
          b: "retenir",
          t: [
            "Idéal d'Ostwald : un morphème par idée, une idée par morphème ; l'opposé des langues naturelles.",
            "La perfection logique n'est pas une perfection linguistique ; mais régularité n'est pas pauvreté.",
            "Un langage formel est un instrument de précision, non une langue de communication.",
            "Dauzat parie sur la dislocation des langues artificielles ; l'histoire est plus nuancée.",
          ],
        },
      ],
    },
    /* ───────────────────────────── 8. Corrections ───────────────────────────── */
    {
      id: "corrections",
      titre: "Ce que la linguistique a corrigé depuis 1912",
      blocs: [
        {
          b: "p",
          t: "Dauzat écrit avant Saussure (1916), avant la phonologie et avant Chomsky. Ses arguments contre la grammaire générale gardent leur force quand ils visent l'usage scolaire de la logique ; ils sont corrigés ou nuancés quand ils prétendent qu'aucune contrainte de la pensée ne pèse sur les langues. Voici ce que la linguistique a ajouté, sur ce point précis (le reste des corrections est dans « Linguistique : naissance et courants (Dauzat) »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "La syntaxe autonome (Chomsky)", t: "Dans *Syntactic Structures* (1957), Chomsky donne la phrase « Colorless green ideas sleep furiously » : grammaticale, mais sans sens ; et la suite inversée des mêmes mots est agrammaticale. La bonne formation d'une phrase ne se confond ni avec son sens, ni avec sa probabilité. C'est le point de Dauzat sous une forme précise : grammaire et logique ne coïncident pas." },
            { titre: "Port-Royal réhabilité, puis discuté", t: "Dans *Cartesian Linguistics* (1966), Chomsky présente Port-Royal comme précurseur de la distinction entre structure profonde et structure de surface (l'analyse de « Dieu invisible a créé le monde visible »). Des historiens (Hans Aarsleff, notamment) ont jugé cette lecture sélective. La conclusion prudente : Port-Royal a eu des intuitions que Dauzat ne voit pas, sans être pour autant une grammaire générative avant la lettre." },
            { titre: "Une forme logique, mais dans la grammaire", t: "La théorie générative a réintroduit un niveau de forme logique (Robert May, 1977, pour les portées de quantificateurs) : un lien entre syntaxe et logique, mais défini par la syntaxe, non importé de la logique scolaire." },
            { titre: "La typologie (Greenberg)", t: "Les langues varient, mais selon des corrélations (ordre des mots, prépositions et postpositions). Dauzat parlait de hasard d'usage ; la science voit des tendances." },
            { titre: "La sémantique formelle (Montague)", t: "Richard Montague (1930-1971) soutient, vers 1970, qu'il n'y a pas de différence théorique importante entre langues naturelles et langues formelles, et traite l'anglais avec des outils de la logique intensionnelle. Ce n'est pas la thèse de Port-Royal (la syntaxe reflète la pensée) : c'est que le sens se calcule compositionnellement. Voir « Sens, référence, vérité et signification »." },
            { titre: "Le contre-courant fonctionnel et usage-based", t: "La grammaire des constructions (Goldberg, 1995), les approches fondées sur l'usage (Tomasello, voir « Langage, pensée, cognition et traduction ») contestent l'autonomie de la syntaxe. Le débat reste ouvert." },
          ],
        },
        {
          b: "rem",
          titre: "Qui a raison, en somme ?",
          t: "Dauzat a raison : une langue naturelle n'est pas un calque de la logique, l'exception s'explique par l'histoire, la règle scolaire n'est pas une loi, et la norme est sociale. Il a tort si l'on lit sa thèse comme l'affirmation qu'**aucune** régularité profonde ne contraint les langues, ou que le langage n'a aucun rapport avec la forme logique : la typologie, la grammaire générative et la sémantique formelle montrent des liens, sans retourner à Port-Royal. L'enjeu pour le site : un langage formel est un modèle, qui ne dit pas que les langues sont logiques, mais qui aide à voir ce qui, dans leurs phrases, est une inférence.",
        },
        {
          b: "retenir",
          t: [
            "Syntaxe autonome : bien formé ne veut pas dire sensé ni probable.",
            "Port-Royal n'est ni la caricature de Dauzat ni un précurseur exact de Chomsky.",
            "Typologie et sémantique formelle : des régularités, mais pas la grammaire logique de 1660.",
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
      notions: ["ancienne"],
      type: "qcm",
      question: "En quelle année paraît la *Grammaire générale et raisonnée* d'Arnauld et Lancelot ?",
      options: [
        o("1660", "C'est la date de la première édition de la grammaire de Port-Royal.", true),
        o("1647", "C'est la date des *Remarques* de Vaugelas."),
        o("1662", "C'est la date de la *Logique ou l'Art de penser*, œuvre distincte."),
        o("1694", "C'est la première édition du dictionnaire de l'Académie."),
      ],
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["usage"],
      type: "vraifaux",
      affirmation: "Vaugelas définit le bon usage par la façon de parler de la plus saine partie de la Cour.",
      juste: true,
      pourquoi: "C'est sa définition dans les *Remarques* (1647) : une norme sociale, fondée sur un groupe de référence.",
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["historicisme"],
      type: "qcm",
      question: "Quelle thèse Dauzat attaque-t-il dans l'ouvrage ?",
      options: [
        o("La grammaire générale, selon laquelle une langue reflète la logique", "C'est la cible de son argument historiciste : une langue s'explique par son histoire.", true),
        o("L'arbitraire du signe", "Dauzat ne la combat pas."),
        o("L'onomatopée", "Elle est étudiée ailleurs, sans que ce soit sa cible ici."),
        o("Le tabou linguistique", "C'est un thème d'un autre chapitre."),
      ],
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["loi-regle"],
      type: "vraifaux",
      affirmation: "Pour Dauzat, une loi linguistique est prescriptive comme une règle de grammaire scolaire.",
      juste: false,
      pourquoi: "C'est l'inverse : la règle prescrit et admet des exceptions ; la loi constate un rapport de nécessité, sans exception dans son domaine.",
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["pedagogie"],
      type: "qcm",
      question: "Quels sont les deux principes de la méthode pédagogique de Brunot ?",
      options: [
        o("Le procédé inductif et l'ordre combiné", "On extrait les règles de l'observation, et l'on groupe grammaire, vocabulaire, lecture et rédaction.", true),
        o("La déduction et la mémorisation", "La déduction est précisément la méthode que Brunot rejette."),
        o("La phonétique et l'étymologie", "Ce sont des disciplines, non des principes pédagogiques."),
        o("La dictée et la récitation", "Brunot ne les érige pas en principes."),
      ],
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["puristes"],
      type: "vraifaux",
      affirmation: "Les puristes voient dans l'évolution d'une langue une corruption ; les linguistes se bornent à constater et analyser.",
      juste: true,
      pourquoi: "C'est l'opposition que Dauzat pose entre purisme et attitude scientifique.",
    },
    {
      id: "e7",
      niveau: 1,
      notions: ["langue-logique"],
      type: "qcm",
      question: "Que veut établir Wilhelm Ostwald dans une langue construite ?",
      options: [
        o("Une correspondance numérique et réciproque entre les idées et les morphèmes", "C'est l'idéal rapporté par Dauzat : un morphème par idée.", true),
        o("Un alphabet phonétique universel", "Ce n'est pas son projet."),
        o("Un retour au latin", "Il ne le propose pas."),
        o("Une réforme de l'orthographe", "C'est un autre sujet."),
      ],
    },
    {
      id: "e8",
      niveau: 1,
      notions: ["ordre-mots"],
      type: "vraifaux",
      affirmation: "Dans l'allemand d'une proposition subordonnée, le verbe conjugué est placé à la fin.",
      juste: true,
      pourquoi: "« dass er Brot isst » : le verbe est rejeté en fin de subordonnée, ce qui montre que l'ordre est conventionnel.",
    },
    /* ── niveau 2 ── */
    {
      id: "e9",
      niveau: 2,
      notions: ["historicisme"],
      type: "qcm",
      question: "Que montre l'exemple *volatilis* (« le volant ») selon Dauzat ?",
      options: [
        o("Que le mot retient un trait saillant, pas une généralisation de tous les caractères communs", "Le vol caractérise aussi les insectes, qui ne reçoivent pas ce nom : le mot n'abstrait pas comme le logicien.", true),
        o("Que les oiseaux ont été nommés d'après leurs plumes", "Le vol, non les plumes, est le trait retenu."),
        o("Que le latin n'avait pas de mot pour oiseau", "Le latin en avait d'autres ; l'exemple porte sur la façon de nommer."),
        o("Que toute généralisation est impossible", "La thèse porte sur la dénomination, non sur l'impossibilité de généraliser."),
      ],
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["usage"],
      type: "vraifaux",
      affirmation: "Selon Dauzat, Port-Royal fonde la règle sur la raison plus que sur le bel usage.",
      juste: true,
      pourquoi: "Il présente l'école de Port-Royal comme faisant de la règle un précepte et de la raison son fondement ; Vaugelas, lui, la fonde sur l'usage.",
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["ancienne"],
      type: "qcm",
      question: "Dans la *Grammaire* de Port-Royal, le seul vrai verbe est…",
      options: [
        o("*être*, les autres verbes étant *être* joint à un attribut", "C'est l'analyse qui mène à « Pierre court » = « Pierre est courant ».", true),
        o("*avoir*", "Ce n'est pas l'analyse de Port-Royal."),
        o("*faire*", "Non plus."),
        o("*aimer*", "C'est un modèle de conjugaison, pas le verbe de l'analyse."),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["forme-logique"],
      type: "vraifaux",
      affirmation: "L'analyse logique scolaire qui ramène « je marche » à « je suis marchant » préserve la structure grammaticale de la phrase.",
      juste: false,
      pourquoi: "Elle préserve peut-être une forme logique (sujet, copule, prédicat), mais change la structure grammaticale (un verbe devient une copule et un participe).",
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["loi-regle", "histoire-explique"],
      type: "qcm",
      question: "Pourquoi dit-on *chevaux* ?",
      options: [
        o("Parce que *l* devant *s* s'est vocalisé en *u* (*chevaus*), l'*x* notant *us*", "C'est l'explication de Brunot et Dauzat : une règle irrégulière devient intelligible par l'histoire.", true),
        o("Parce qu'un décret l'a imposé", "Aucun décret ne l'a fait."),
        o("Parce que le pluriel en *-aux* est une règle logique", "Il y a une régularité historique, non logique."),
        o("Parce que *cheval* est un mot savant", "C'est l'inverse : *festival* est un mot savant et fait *festivals*."),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["syntaxe-hist"],
      type: "vraifaux",
      affirmation: "En français parlé, le pluriel de *homme* s'entend sur l'article (*les hommes*, *des hommes*) plutôt que sur le *s* final.",
      juste: true,
      pourquoi: "Le *s* final est muet : c'est l'article, avec sa liaison, qui porte la marque du pluriel.",
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["pedagogie"],
      type: "qcm",
      question: "Pourquoi la règle « le féminin se forme par l'addition d'un e muet » est-elle inexacte à l'oral ?",
      options: [
        o("Parce que *petit/petite* ou *gros/grosse* se distinguent par une consonne qui apparaît", "À l'oral, le féminin s'entend à la consonne finale que le masculin a perdue.", true),
        o("Parce que le *e* muet se prononce toujours", "Il est muet, justement."),
        o("Parce que le masculin n'existe pas à l'oral", "Il existe, sans la consonne finale."),
        o("Parce que les adjectifs sont invariables", "Seuls certains le sont (*rouge*)."),
      ],
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["norme"],
      type: "vraifaux",
      affirmation: "Selon Dauzat, il est impossible de fixer une langue, mais possible de l'unifier.",
      juste: true,
      pourquoi: "La fixité est irréalisable (l'oral change) ; l'unité (une norme commune) s'obtient par l'école, l'écrit et un pouvoir central.",
    },
    {
      id: "e37",
      niveau: 2,
      notions: ["utilite"],
      type: "vraifaux",
      affirmation: "Dauzat donne *droit* et *gauche*, qui servent aussi à dire « tout droit » ou « un homme gauche », comme exemple d'amphibologie.",
      juste: true,
      pourquoi: "Un même mot désigne une direction ou une qualité : pour Dauzat, preuve que l'utilité ne gouverne pas le langage.",
    },
    {
      id: "e38",
      niveau: 2,
      notions: ["ecrit-orthographe"],
      type: "qcm",
      question: "Quel argument Dauzat avance-t-il pour réformer l'orthographe ?",
      options: [
        o("La langue évolue, l'orthographe reste, et l'écart croît", "D'où la discordance, la perte de temps scolaire et la gêne pour les étrangers.", true),
        o("L'écriture précède toujours la parole", "C'est l'inverse de sa thèse."),
        o("Le latin doit être rétabli", "Il ne le propose pas."),
        o("L'orthographe est parfaite", "Il la juge discordante."),
      ],
    },
    /* ── niveau 3 ── */
    {
      id: "e17",
      niveau: 3,
      notions: ["ordre-mots"],
      type: "qcm",
      question: "Que reproche-t-on à l'argument « les langues ordonnent diversement les mots, donc elles n'ont aucune logique » ?",
      options: [
        o("Il confond l'ordre des mots, conventionnel, avec la structure sous-jacente, et néglige les corrélations (Greenberg)", "L'argument réussit contre un ordre « naturel », non contre toute contrainte.", true),
        o("Il est invalide parce que les langues ont toutes le même ordre", "C'est faux : les ordres diffèrent."),
        o("Il suppose que le turc est une langue artificielle", "Rien de tel."),
        o("Il confond le sens et la référence", "Ce n'est pas le défaut en cause."),
      ],
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["utilite"],
      type: "qcm",
      question: "Quelle est la faille de la prémisse « si l'utilité commandait, on ne perdrait pas de formes commodes » ?",
      options: [
        o("Une forme peut disparaître parce qu'une autre la remplace sans perte globale (le passé composé a pris des emplois du passé simple)", "La perte d'une forme n'implique pas une perte d'expressivité.", true),
        o("Elle est vraie mais sans importance", "Elle est discutable, non triviale."),
        o("Elle suppose que le français n'a jamais changé", "Elle suppose le contraire."),
        o("Elle confond sons et lettres", "Rien de tel."),
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["histoire-explique"],
      type: "vraifaux",
      affirmation: "Expliquer par l'histoire pourquoi sept mots gardent un pluriel en *-x* revient à justifier cette règle.",
      juste: false,
      pourquoi: "L'histoire rend la règle intelligible, non meilleure : expliquer n'est pas justifier.",
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["syntaxe-hist"],
      type: "qcm",
      question: "Dans « il est plus grand que je ne croyais », comment Dauzat explique-t-il le *ne* ?",
      options: [
        o("Par une contamination avec « je ne le croyais pas aussi grand »", "C'est une contamination syntaxique, selon Victor Henry.", true),
        o("Par une négation logique cachée", "C'est l'explication par la logique, que Dauzat refuse."),
        o("Par un emprunt à l'allemand", "Aucune source ne le dit."),
        o("Par une réforme de l'Académie", "Pas du tout."),
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["norme", "usage"],
      type: "qcm",
      question: "Dans la distinction de Coseriu, que représente *vieillardin* par rapport à *enfantin* ?",
      options: [
        o("Une forme que le système permet, mais que la norme (l'usage) refuse", "Le système autorise la dérivation, l'usage choisit.", true),
        o("Une forme que le système interdit", "Le système la permettrait."),
        o("Un acte de parole individuel", "C'est un niveau différent."),
        o("Un emprunt à une autre langue", "Rien ne l'indique."),
      ],
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["puristes"],
      type: "qcm",
      question: "Que veut dire Dauzat en écrivant que les évolutions critiquées sont « aussi régulières que celles qui les ont précédées » ?",
      options: [
        o("Que la forme condamnée suit les mêmes mécanismes que celles dont est faite la grammaire classique", "Liber de Petro et *je m'en rappelle* relèvent du même mécanisme.", true),
        o("Que les puristes ont toujours raison", "C'est le contraire."),
        o("Que tout changement est une amélioration", "Régulier ne veut pas dire meilleur."),
        o("Que l'on ne peut rien enseigner", "L'enseignement reste possible."),
      ],
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["ecrit-orthographe"],
      type: "vraifaux",
      affirmation: "La prémisse « l'écriture n'est que la transcription de la parole » est indiscutable.",
      juste: false,
      pourquoi: "L'orthographe note aussi des rapports de sens (*grand, grandeur*) et distingue des homophones ; l'écriture a une valeur propre.",
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["langue-logique"],
      type: "qcm",
      question: "Pourquoi l'argument « la régularité logique est un défaut » reste-t-il discutable ?",
      options: [
        o("Régularité n'est pas pauvreté, et un langage formel n'est pas fait pour la communication courante", "Une langue peut avoir une dérivation régulière et être expressive ; le langage formel vise la précision.", true),
        o("Parce que Dauzat n'a jamais vu de langue artificielle", "Il en parle précisément."),
        o("Parce que toutes les langues naturelles sont régulières", "Elles ne le sont pas."),
        o("Parce que l'espéranto est une langue morte", "Elle est utilisée."),
      ],
    },
    /* ── niveau 4 ── */
    {
      id: "e25",
      niveau: 4,
      notions: ["forme-logique"],
      type: "formaliser",
      phrase: "Pierre donne un livre à Marie.",
      dictionnaire: { D: "x donne y à z", L: "x est un livre", pierre: "Pierre", marie: "Marie" },
      attendue: "∃x(L(x) ∧ D(pierre, x, marie))",
      explication: "Le prédicat à trois places est ce que la forme sujet-copule-prédicat rend mal ; l'article « un » est existentiel.",
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["ancienne", "forme-logique"],
      type: "validite",
      premisses: ["Ia", "C(a, b)", "Vb"],
      conclusion: "∃x(Ix ∧ ∃y(Vy ∧ C(x, y)))",
      explication: "« Dieu invisible a créé le monde visible » se décompose en trois propositions (a : Dieu, b : le monde ; I invisible, V visible, C créer) ; la conclusion en est la conjonction, existentiellement généralisée.",
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["historicisme"],
      type: "qcm",
      question: "Laquelle des trois thèses (1 : les langues ne sont pas construites d'après la logique ; 2 : leur forme s'explique d'abord par l'histoire ; 3 : aucune contrainte de la pensée ne pèse sur elles) est la plus contestée aujourd'hui ?",
      options: [
        o("La thèse 3", "Typologie, grammaire générative et sémantique formelle y voient des contraintes.", true),
        o("La thèse 1", "Même les logiciens (Frege, Russell) l'admettent."),
        o("La thèse 2", "Elle est acceptée comme méthode."),
        o("Aucune des trois", "La thèse 3 est discutée."),
      ],
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["pedagogie", "histoire-explique"],
      type: "qcm",
      question: "Pourquoi l'argument de Brunot « les explications logiques sont a priori, donc la grammaire doit être inductive » est-il incomplet ?",
      options: [
        o("Il faut montrer aussi que les explications logiques échouent, non seulement qu'elles sont a priori", "Un raisonnement a priori peut être juste ; l'analyse logique échoue en fait.", true),
        o("Parce que les explications a priori sont toujours vraies", "Elles ne le sont pas toujours."),
        o("Parce que l'induction est impossible", "Elle est possible."),
        o("Parce que la grammaire n'existe pas", "Elle existe."),
      ],
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["puristes", "norme"],
      type: "vraifaux",
      affirmation: "« Toute forme correcte a été un écart ; donc rien ne distingue une forme correcte d'une forme fautive » est un raisonnement valide.",
      juste: false,
      pourquoi: "L'origine d'une forme ne dit rien de sa valeur sociale actuelle : on peut distinguer, aujourd'hui, la variété enseignée de celles qui ne le sont pas.",
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["langue-logique"],
      type: "qcm",
      question: "Dans l'argument de la métropole (une langue garde son unité grâce à une capitale régulatrice), quelle prémisse l'histoire de l'espéranto affaiblit-elle ?",
      options: [
        o("Celle qui fait de la capitale la condition de l'unité", "L'espéranto s'est donné d'autres moyens (texte de référence, académie).", true),
        o("Celle qui dit que les langues vivantes évoluent", "Elle reste vraie."),
        o("Celle qui dit que Paris est la capitale de la France", "Elle n'est pas en jeu."),
        o("La conclusion seulement", "C'est la prémisse sur la capitale qui est trop forte."),
      ],
    },
    /* ── niveau 5 ── */
    {
      id: "e31",
      niveau: 5,
      notions: ["corrections"],
      type: "qcm",
      question: "Que montre la phrase « Colorless green ideas sleep furiously » de Chomsky (1957) ?",
      options: [
        o("Qu'une phrase peut être grammaticale sans avoir de sens", "La bonne formation syntaxique est distincte du sens et de la probabilité.", true),
        o("Que toute phrase grammaticale est vraie", "Elle n'est pas vraie."),
        o("Que la grammaire est une branche de la logique", "C'est la thèse contraire."),
        o("Que l'anglais est une langue logique", "Rien de tel."),
      ],
    },
    {
      id: "e32",
      niveau: 5,
      notions: ["corrections", "ancienne"],
      type: "vraifaux",
      affirmation: "Les historiens de la linguistique sont unanimes à voir en Port-Royal un précurseur exact de la grammaire générative de Chomsky.",
      juste: false,
      pourquoi: "Chomsky (1966) l'a présenté ainsi ; Hans Aarsleff et d'autres ont jugé cette lecture sélective.",
    },
    {
      id: "e33",
      niveau: 5,
      notions: ["corrections", "forme-logique"],
      type: "qcm",
      question: "En quoi la sémantique de Montague diffère-t-elle de la grammaire de Port-Royal ?",
      options: [
        o("Elle ne dit pas que la syntaxe reflète la pensée ; elle calcule le sens de façon compositionnelle avec une logique", "Le lien est entre syntaxe et sens, par une traduction, non par un miroir.", true),
        o("Elle soutient que les langues n'ont pas de sens", "Elle soutient le contraire."),
        o("Elle rejette la logique", "Elle l'emploie."),
        o("Elle est identique à celle de Port-Royal", "Elle en diffère."),
      ],
    },
    {
      id: "e34",
      niveau: 5,
      notions: ["loi-regle"],
      type: "qcm",
      question: "Selon Saussure (*Cours*, 1916), quelle est la propriété de la loi diachronique ?",
      options: [
        o("Impérative (le changement s'impose) mais non générale", "Elle vaut pour un événement, une langue, une époque.", true),
        o("Générale mais non impérative", "C'est la loi synchronique."),
        o("Générale et impérative", "Il ne faut pas les confondre."),
        o("Ni générale ni impérative", "La loi diachronique est impérative."),
      ],
    },
    {
      id: "e35",
      niveau: 5,
      notions: ["politique", "puristes"],
      type: "qcm",
      question: "Qu'est-ce qui distingue « le bon usage est une norme logique » de « le bon usage est une norme sociale » ?",
      options: [
        o("La première le fonde sur la raison universelle, la seconde sur le parler d'un groupe doté de prestige ou de pouvoir", "Dauzat et la sociolinguistique penchent pour la seconde.", true),
        o("La seconde nie qu'il y ait une norme", "Elle affirme au contraire une norme, mais sociale."),
        o("Il n'y a aucune différence", "Les fondements diffèrent."),
        o("La première est celle de Vaugelas", "Vaugelas appuie la norme sur l'usage de la Cour."),
      ],
    },
    {
      id: "e36",
      niveau: 5,
      notions: ["politique"],
      type: "vraifaux",
      affirmation: "Le rapport de Grégoire (1794) prouve que le mépris des patois vient de la seule logique de Port-Royal.",
      juste: false,
      pourquoi: "Dauzat établit un lien avec le rationalisme de la langue unique ; les historiens soulignent des motifs politiques (unité de la République, administration).",
    },
  ],
};
