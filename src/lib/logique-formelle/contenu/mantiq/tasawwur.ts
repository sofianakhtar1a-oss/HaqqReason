import type { Chapitre } from "../types";

export const tasawwur: Chapitre = {
  id: "tasawwur",
  titre: "Concept et jugement",
  resume: "Taṣawwur et taṣdīq, le nécessaire et l'acquis, les trois manières de signifier (dalāla).",
  notions: [
    { id: "ilm", nom: "La connaissance (ʿilm) et ses deux espèces" },
    { id: "tasawwur-tasdiq", nom: "Taṣawwur et taṣdīq ; le jugement" },
    { id: "darouri-nazari", nom: "Nécessaire (ḍarūrī) et acquis (naẓarī) ; la réflexion (naẓar)" },
    { id: "degres", nom: "Les degrés de l'assentiment : certitude, croyance, opinion, doute, soupçon" },
    { id: "qawl-hujja", nom: "Ce qui conduit au concept (qawl shāriḥ) et au jugement (ḥujja)" },
    { id: "dalala", nom: "La signification (dalāla) : verbale ou non, conventionnelle, naturelle, rationnelle" },
    { id: "trois-significations", nom: "Correspondance, inclusion, implication (muṭābaqa, taḍammun, iltizām)" },
    { id: "simple-compose", nom: "Mot simple et composé, complet et incomplet, déclaratif ou non" },
    { id: "kulli-juzi", nom: "Universel (kullī) et particulier (juzʾī)" },
    { id: "rapports-mots", nom: "Les rapports du mot au sens : univoque, analogique, homonyme, synonyme…" },
    { id: "inconnu", nom: "Le sujet jugé doit être connu : la règle d'al-Rāzī et l'inconnu absolu" },
  ],
  sections: [
    {
      id: "connaissance",
      titre: "Les deux espèces de connaissance",
      blocs: [
        {
          b: "p",
          t: "Tout le manṭiq part d'une question : comment passe-t-on de ce qu'on sait à ce qu'on ignore ? Pour y répondre, il commence par distinguer deux manières de savoir. La première consiste à avoir une chose présente à l'esprit ; la seconde, à tenir un énoncé pour vrai ou pour faux.",
        },
        {
          b: "def",
          titre: "connaissance (ʿilm)",
          t: "La **connaissance** (ʿilm) est ici prise au sens le plus large : toute saisie qu'a l'esprit, qu'elle soit simple ou accompagnée d'un jugement, sans qu'on s'interroge encore sur son degré de certitude. Les manuels recensent plusieurs sens du mot (image de la chose dans l'intellect, présence chez le sujet, relation entre le connaissant et le connu) ; le logicien retient celui qu'on vient de dire.",
        },
        {
          b: "def",
          titre: "le concept (taṣawwur)",
          t: [
            "Le **concept** (taṣawwur) est la saisie d'une chose sans aucun jugement. On se représente « Zayd », « debout », « triangle », « la liberté » : on les a à l'esprit, sans rien affirmer ni nier.",
            "Même une phrase entière peut n'être qu'un concept, si on la comprend sans la tenir pour vraie ou fausse : quelqu'un entend « Zayd est debout » sans savoir s'il faut le croire.",
          ],
        },
        {
          b: "def",
          titre: "le jugement ou assentiment (taṣdīq)",
          t: [
            "Le **jugement**, ou **assentiment** (taṣdīq), est l'acquiescement de l'esprit à un rapport entre deux choses, qu'il l'**affirme** (« Zayd est debout ») ou qu'il le **nie** (« Zayd n'est pas debout »). Les manuels le nomment aussi ḥukm (le verdict) ou idhʿān (l'acquiescement).",
            "Il est vrai ou faux : on peut dire qu'il est vrai de dire que Zayd est debout, tandis qu'il n'y a pas de sens à dire que le concept « debout » est vrai.",
          ],
        },
        {
          b: "rem",
          titre: "une définition trop courte",
          t: "On lit parfois que le taṣdīq est « la perception d'un rapport ». La formule est approximative : percevoir un rapport sans l'affirmer ni le nier n'est encore qu'un taṣawwur. Ce qui fait le taṣdīq, c'est l'adhésion, le verdict. Les grands auteurs (al-Rāzī, al-Kātibī, al-Taftāzānī) disent clairement : le taṣdīq est le jugement.",
        },
        {
          b: "ex",
          titre: "décomposer une phrase",
          t: [
            "« Le fer se dilate à la chaleur. » Pour juger de cette phrase, l'esprit doit saisir trois choses : le **sujet** (mawḍūʿ), « le fer » ; le **prédicat** (maḥmūl), « se dilate à la chaleur » ; et le **rapport** (nisba) qui relie l'un à l'autre. Ce sont trois concepts.",
            "Il faut ensuite le **jugement** lui-même : tenir ce rapport pour réel. Cette adhésion est le taṣdīq.",
          ],
        },
        {
          b: "p",
          t: "Les savants se sont demandé quelle est exactement la nature du taṣdīq. Deux thèses sont célèbres, et elles s'accordent sur un point : il n'y a pas de jugement sans concepts préalables.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Thèse des philosophes (ḥukamāʾ)", t: "Le taṣdīq est le jugement seul. Les trois concepts (sujet, prédicat, rapport) le **précèdent** comme des conditions, mais ne font pas partie de lui. Taṣawwur et taṣdīq sont alors deux espèces distinctes de connaissance." },
            { titre: "Thèse de Fakhr al-Dīn al-Rāzī (m. 606/1210)", t: "Le taṣdīq est un **ensemble** : le jugement plus les trois concepts. On dit parfois la thèse « des quatre » : sujet, prédicat, rapport, jugement. Tout taṣdīq contient alors des taṣawwurāt." },
          ],
        },
        {
          b: "h",
          t: "Sur quoi porte le jugement ?",
        },
        {
          b: "p",
          t: "Dans « Zayd est debout », on appelle **sujet jugé** (maḥkūm ʿalayhi, ce dont on juge) « Zayd » et **prédicat jugé** (maḥkūm bihi, ce qu'on en juge) « debout ». Mais le verdict ne tombe sur aucun des deux pris à part : il tombe sur leur **rapport**, la nisba ḥukmiyya (le rapport jugé). Juger, c'est tenir ce rapport pour réel, s'il est affirmé (« la station debout appartient à Zayd »), ou pour non réel, s'il est nié. Il faut donc distinguer trois choses : l'**acte** de juger (le taṣdīq, un état de l'esprit), son **contenu**, la proposition (qaḍiyya), et l'**état de choses** auquel elle se rapporte, ce que les logiciens appellent *nafs al-amr*, « la chose même ». Un jugement est vrai quand il **est conforme** (muṭābaqa) à cet état de choses, faux quand il ne l'est pas.",
        },
        {
          b: "piege",
          titre: "un jugement faux est encore un jugement",
          t: "Le taṣdīq est le verdict, non le verdict exact. Qui tient fermement que « la terre est plate » juge, et son jugement est faux : on y reviendra avec l'ignorance composée. Comme l'esprit peut aussi hésiter, les auteurs se partagent sur l'usage du mot : au sens strict, seul un jugement **ferme** (jāzim) est un taṣdīq, et l'opinion, le doute ou le soupçon, où le rapport n'est qu'envisagé avec une inclinaison, relèvent du taṣawwur du rapport ; d'autres étendent le mot jusqu'à l'opinion. Les degrés exposés plus bas décrivent donc l'état de l'esprit devant un rapport, qu'il y ait ou non verdict.",
        },
        {
          b: "p",
          t: "Dans les deux cas, on commence par les concepts : on ne peut pas juger de ce qu'on ne comprend pas. C'est pourquoi les manuels traitent d'abord des termes, des universaux et de la définition (le taṣawwur), puis des propositions et du raisonnement (le taṣdīq).",
        },
      ],
    },
    {
      id: "necessaire",
      titre: "Nécessaire et acquis",
      blocs: [
        {
          b: "p",
          t: "Concepts et jugements se divisent à leur tour selon la manière dont on y accède.",
        },
        {
          b: "def",
          titre: "nécessaire et acquis",
          t: [
            "Une connaissance est **nécessaire** (ḍarūrī ; aussi **badīhī**, « immédiat ») quand elle s'impose à l'esprit sans réflexion.",
            "Elle est **acquise** (naẓarī, « réflexive » ; aussi **kasbī**, « acquise par effort ») quand il faut raisonner pour l'obtenir.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Concept nécessaire", t: "La douleur, le rouge, l'existence : on les saisit sans qu'on nous les définisse." },
            { titre: "Concept acquis", t: "Le nombre premier, le triangle isocèle, la gravité : on ne les possède qu'après avoir été instruit ou après avoir réfléchi." },
            { titre: "Jugement nécessaire", t: "« Le tout est plus grand que sa partie », « deux est la moitié de quatre », « une chose ne peut être et ne pas être sous le même rapport » : évidents dès qu'on les comprend." },
            { titre: "Jugement acquis", t: "« La somme des angles d'un triangle plan vaut deux droits » : il faut une démonstration. Les manuels donnent aussi « le monde est changeant, donc il est produit dans le temps »." },
          ],
        },
        {
          b: "def",
          titre: "la réflexion (naẓar)",
          t: "La **réflexion** (naẓar) est l'opération de l'esprit qui ordonne des choses connues de manière à obtenir une chose inconnue. Elle est la voie de toute connaissance acquise, qu'il s'agisse d'un concept (par la définition) ou d'un jugement (par la preuve).",
        },
        {
          b: "p",
          t: "La réflexion peut se tromper. Deux élèves, devant le même problème de géométrie, aboutissent à des résultats opposés : l'un des deux s'est trompé, et rien ne dit lequel tant qu'on ne dispose pas d'une règle commune. D'où l'idée d'une **loi** (qānūn) qui protège l'esprit de l'erreur : c'est le manṭiq. Il ne rend pas intelligent ; il fournit à l'esprit des règles pour vérifier ce qu'il a fait.",
        },
        {
          b: "p",
          t: "Pourquoi faut-il des connaissances nécessaires ? Parce que, si toute connaissance devait être acquise, chacune demanderait une connaissance antérieure, qui en demanderait une autre, à l'infini : on ne commencerait jamais. Il existe donc un fonds de connaissances qui s'imposent d'elles-mêmes, les **premières évidences** (awwaliyyāt) ; les principes d'identité, de non-contradiction et du tiers exclu en font partie.",
        },
        {
          b: "piege",
          titre: "« nécessaire » n'est pas « obligatoire »",
          t: "Ici, nécessaire veut dire : qui s'impose sans réflexion. Cela n'a rien à voir avec le devoir. Et acquis ne veut pas dire douteux : un jugement acquis par démonstration peut être aussi certain qu'un jugement immédiat.",
        },
        {
          b: "h",
          t: "Les degrés de l'assentiment",
        },
        {
          b: "p",
          t: "Tous les jugements ne se valent pas : on distingue selon que l'esprit adhère avec fermeté (jazm) ou avec réserve, et selon que son adhésion est conforme ou non à la réalité. La liste varie un peu d'un auteur à l'autre ; voici celle des manuels.",
        },
        {
          b: "liste",
          items: [
            "**Certitude** (yaqīn) : adhésion ferme, conforme à la réalité, et qu'aucune objection ne peut ébranler.",
            "**Croyance ferme mais modifiable** : adhésion ferme et conforme, mais reçue sans preuve (par imitation, taqlīd) ; elle peut céder devant un doute.",
            "**Ignorance composée** (jahl murakkab) : adhésion ferme, mais **contraire** à la réalité ; on ignore, et on ignore qu'on ignore.",
            "**Opinion** (ẓann) : l'esprit penche d'un côté, tout en laissant ouverte la possibilité inverse.",
            "**Doute** (shakk) : les deux côtés se valent.",
            "**Soupçon** (wahm) : l'esprit voit une possibilité, mais moins probable que l'autre.",
          ],
        },
      ],
    },
    {
      id: "chemins",
      titre: "Ce qui mène du connu à l'inconnu",
      blocs: [
        {
          b: "p",
          t: "Si la réflexion peut échouer, il faut savoir comment elle doit s'y prendre. Le manṭiq répond par un partage simple : à chaque espèce d'inconnu correspond une espèce de discours qui y conduit.",
        },
        {
          b: "def",
          titre: "le discours explicatif (qawl shāriḥ)",
          t: "Le **discours explicatif** (qawl shāriḥ ; on dit aussi **muʿarrif**, « ce qui fait connaître ») est un énoncé composé de choses déjà connues, qui fait connaître une chose inconnue. C'est le chemin vers le **concept** : la définition et la description. Exemple : « l'homme est un animal raisonnant ».",
        },
        {
          b: "def",
          titre: "l'argument (ḥujja)",
          t: "L'**argument** (ḥujja) est un ensemble d'énoncés connus qui conduit à un énoncé inconnu. C'est le chemin vers le **jugement** : le syllogisme, l'induction, l'analogie. Exemple : « Tout corps est composé ; tout composé est originé ; donc tout corps est originé. »",
        },
        {
          b: "p",
          t: "La suite du cours reprend exactement ce partage : les principes et les buts de chaque chemin.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Principes du concept", t: "Les termes, leurs sens et leurs rapports : les **cinq universaux** (chapitre suivant)." },
            { titre: "But du concept", t: "Le discours explicatif, c'est-à-dire la **définition** (chapitre « La définition »)." },
            { titre: "Principes du jugement", t: "Les **propositions**, leur contradiction et leur conversion (chapitres « Les propositions », « La contradiction » et suivants)." },
            { titre: "But du jugement", t: "L'argument, c'est-à-dire le **syllogisme**, l'induction et l'analogie (chapitres sur le raisonnement)." },
          ],
        },
        {
          b: "piege",
          titre: "ne mélange pas les deux chemins",
          t: "Une définition ne démontre rien : « l'homme est un animal raisonnant » ne dit pas si l'homme existe, ni s'il est mortel. Un argument ne définit rien non plus : il te fait passer d'un jugement à un autre. Pour savoir ce qu'est une chose, on définit ; pour savoir si une chose est ainsi, on prouve.",
        },
      ],
    },
    {
      id: "signification",
      titre: "La signification (dalāla)",
      blocs: [
        {
          b: "p",
          t: "Concepts et jugements passent par le langage : on les exprime avec des mots, et c'est par les mots qu'on les transmet. Il faut donc comprendre comment un mot fait penser à autre chose.",
        },
        {
          b: "def",
          titre: "signification (dalāla)",
          t: "La **signification** (dalāla) est la propriété d'une chose telle que, quand on la connaît, on connaît une autre chose. La première est le **signifiant** (dāll), la seconde le **signifié** (madlūl).",
        },
        {
          b: "p",
          t: "On les classe de deux façons. D'abord selon le signifiant : un **mot** prononcé (dalāla lafẓiyya, signification verbale), ou autre chose qu'un mot (non verbale). Ensuite selon le lien : établi par une **convention** (waḍʿiyya), fondé sur la **nature** (ṭabʿiyya) ou imposé par la **raison** (ʿaqliyya). Cela fait six types.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Verbale conventionnelle", t: "Le mot « Zayd » désigne une personne parce qu'on est convenu de l'appeler ainsi." },
            { titre: "Verbale naturelle", t: "Le cri « aïe » signifie la douleur : tout être humain le pousse sans l'avoir appris." },
            { titre: "Verbale rationnelle", t: "On entend une voix derrière un mur : la raison conclut qu'il y a quelqu'un de vivant qui parle." },
            { titre: "Non verbale conventionnelle", t: "Le feu rouge, un geste de la main, les pièces d'un jeu : le sens vient d'un accord." },
            { titre: "Non verbale naturelle", t: "La pâleur du visage signifie la peur ; la rougeur, la gêne. Le lien tient à la nature du corps." },
            { titre: "Non verbale rationnelle", t: "La fumée signifie le feu : la raison remonte de l'effet à la cause." },
          ],
        },
        {
          b: "p",
          t: "Seule la **signification verbale conventionnelle** intéresse le logicien. Les définitions et les propositions s'énoncent en mots, qui n'ont de sens que par convention : une langue est un système de conventions. Les cinq autres types sont utiles à d'autres sciences, mais n'entrent pas dans la logique.",
        },
        {
          b: "piege",
          titre: "un mot ne signifie que pour qui connaît la convention",
          t: "Un mot ne signifie que pour celui qui connaît la convention qui le lie à son sens. Si je ne connais pas l'arabe, le mot *insān* ne me fait penser à rien. La signification verbale conventionnelle suppose donc toujours un locuteur et un auditeur qui partagent la même langue.",
        },
        {
          b: "h",
          t: "Les trois manières de signifier",
        },
        {
          b: "p",
          t: "Un mot qui a un sens complexe peut faire penser à ce sens de trois façons. Prenons « homme » (insān), dont le sens est « animal raisonnant ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Correspondance (muṭābaqa)", t: "Le mot signifie **tout** son sens : « homme » fait penser à « animal raisonnant », la chose entière." },
            { titre: "Inclusion (taḍammun)", t: "Le mot signifie une **partie** de son sens : « homme » fait penser à « animal », ou à « raisonnant »." },
            { titre: "Implication (iltizām)", t: "Le mot fait penser à une chose **extérieure** à son sens, mais inséparable de lui : « homme » fait penser à « apte à écrire » ou à « apte au savoir »." },
          ],
        },
        {
          b: "ex",
          titre: "avec un nombre",
          t: "« Quatre » signifie le nombre 4 par correspondance ; il signifie « deux » (qu'il contient) par inclusion ; il signifie « pair » par implication, car la parité est inséparable de quatre.",
        },
        {
          b: "liste",
          items: [
            "**L'inclusion exige un sens composé.** Un sens sans partie, comme celui du mot « point », n'a pas d'inclusion : il n'a que la correspondance et l'implication.",
            "**L'inclusion et l'implication supposent la correspondance, non l'inverse.** Pour faire penser à une partie ou à une suite, le mot doit d'abord signifier le tout. Un mot peut avoir la correspondance sans les deux autres.",
            "**L'implication exige un lien évident (bayyin).** Il faut que la pensée du sens fasse penser aussitôt à l'inséparable, par la raison ou par l'usage. Sans cette évidence, on pourrait faire dire à un mot n'importe quoi : « triangle » ne signifie pas, par implication, que la somme de ses angles vaut deux droits, car cela ne s'aperçoit qu'à la démonstration.",
          ],
        },
        {
          b: "rem",
          t: "Les manuels de la définition s'appuient sur cette distinction : la correspondance et l'inclusion y suffisent, et l'on évite en général l'implication, parce que les inséparables d'une chose ne sont pas les mêmes pour tous les esprits et que leur nombre n'est pas borné. Nous la retrouverons dans le chapitre « La définition ».",
        },
      ],
    },
    {
      id: "mots",
      titre: "Le mot : simple ou composé, universel ou particulier",
      blocs: [
        {
          b: "h",
          t: "Simple ou composé",
        },
        {
          b: "def",
          titre: "mot simple et mot composé",
          t: [
            "Un mot est **simple** (mufrad) quand aucune de ses parties ne signifie une partie de son sens : « homme », « Zayd », « écrire ».",
            "Il est **composé** (murakkab) quand l'une de ses parties signifie une partie de son sens : « tailleur de pierre », où « tailleur » dit le métier et « pierre » la matière.",
          ],
        },
        {
          b: "p",
          t: "Les noms propres composés, comme ʿAbd Allāh, posent une difficulté : en tant que mots, leurs parties ont un sens (« serviteur », « Allah »). Mais quand on les emploie pour désigner une personne, ces parties ne signifient plus chacune une part de la personne désignée : la plupart des auteurs les rangent donc parmi les simples.",
        },
        {
          b: "p",
          t: "Parmi les mots simples, on distingue le **nom** (ism : sens autonome, sans idée de temps), le **verbe** (kalima : sens autonome et temps) et la **particule** (adāt, que les grammairiens nomment ḥarf : sens non autonome, qui ne se comprend qu'avec d'autres mots, comme « de » ou « dans »). La *kalima* du logicien n'est pas le *fiʿl* du grammairien : ainsi, « aḍribu » (« je frappe ») est composé, parce que la lettre initiale signifie à elle seule le locuteur.",
        },
        {
          b: "p",
          t: "Parmi les composés, on distingue ceux qui sont **complets** (tāmm), après lesquels on peut s'arrêter, de ceux qui sont **incomplets** (nāqiṣ), qui laissent attendre une suite.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Complet déclaratif (khabar)", t: "« Zayd est debout » : il peut être vrai ou faux. C'est la matière de la **proposition**, étudiée plus loin." },
            { titre: "Complet non déclaratif (inshāʾ)", t: "« Ferme la porte ! » (ordre), « Où vas-tu ? » (question), « Puisses-tu réussir » (souhait), « Ne cours pas » (défense) : on n'y affirme rien, donc ni vrai ni faux." },
            { titre: "Incomplet par annexion (iḍāfī)", t: "« Le fils de Zayd » : on attend la suite (« est venu »)." },
            { titre: "Incomplet par qualification (tawṣīfī)", t: "« L'homme savant » : un nom et sa qualité." },
            { titre: "Incomplet par restriction (taqyīdī)", t: "« Dans la maison » : le sens est limité par un complément." },
          ],
        },
        {
          b: "h",
          t: "Universel ou particulier",
        },
        {
          b: "def",
          titre: "universel et particulier",
          t: [
            "Un concept est **universel** (kullī) quand le seul fait de le concevoir n'empêche pas qu'il soit dit de plusieurs : « homme », « triangle », « soleil ».",
            "Il est **particulier** (juzʾī) quand le fait de le concevoir l'empêche : « Zayd », « cette table-ci ». Il ne peut se dire que d'un seul.",
          ],
        },
        {
          b: "p",
          t: "Remarque capitale : on juge de l'universalité par le **concept**, non par le nombre d'individus qui existent. « Soleil » est un concept universel, bien qu'un seul soleil nous éclaire : l'esprit conçoit sans peine d'autres astres du même genre. Selon le nombre d'individus auxquels un concept s'applique, on distingue six cas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Impossible", t: "« Un cercle carré » : aucun individu ne peut exister. Les manuels donnent aussi « un associé de Dieu »." },
            { titre: "Possible mais inexistant", t: "« Une montagne d'or », « un phénix » : cela se conçoit, mais rien n'y correspond." },
            { titre: "Un seul existant, d'autres possibles", t: "« Le soleil » : un seul en fait, mais d'autres se conçoivent." },
            { titre: "Un seul existant, d'autres impossibles", t: "« L'Être nécessaire par soi » (wājib al-wujūd) : les théologiens montrent qu'un seul peut exister." },
            { titre: "Plusieurs, en nombre limité", t: "« Les sept astres errants » de l'astronomie ancienne." },
            { titre: "Plusieurs, sans limite fixée", t: "« Nombre pair », ou « homme » et « cheval » si l'on admet que les générations se succèdent sans fin : le concept ne borne pas le nombre de ses individus." },
          ],
        },
        {
          b: "piege",
          titre: "kull, kullī, kulliyya : trois mots, trois choses",
          t: [
            "**Kull** est le tout par rapport à ses parties (juzʾ) : « la maison » par rapport à ses murs. Il s'agit d'un rapport de composition.",
            "**Kullī** est l'universel par rapport à ses cas (juzʾī) : « homme » par rapport à Zayd. Il s'agit d'un rapport de généralité.",
            "**Kulliyya** est la proposition universelle (« tout homme est mortel ») ; **juzʾiyya** est la proposition particulière (« quelque homme est savant »). Il s'agit de la quantité d'une proposition.",
            "Les confondre produit des sophismes : de « tous les hommes de cette ville forment une foule » (kull, collectif) on ne peut pas tirer « chaque homme de cette ville est une foule » (kulliyya, distributif).",
          ],
        },
      ],
    },
    {
      id: "rapports",
      titre: "Les rapports du mot au sens",
      blocs: [
        {
          b: "p",
          t: "Un même mot peut avoir un sens ou plusieurs ; un même sens peut s'exprimer par plusieurs mots. Les manuels classent ces cas, car ils sont une source ordinaire d'erreurs de raisonnement.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Univoque (mutawāṭiʾ)", t: "Un mot, un sens, appliqué **également** à tous ses individus : « homme » dit de Zayd, de ʿAmr et de Bakr au même titre." },
            { titre: "Analogique ou à gradation (mushakkik)", t: "Un mot, un sens, appliqué **inégalement** : par antériorité ou par intensité. « Blancheur » se dit de la neige et de l'ivoire, mais plus fortement de la neige ; « existence » se dit de l'Être nécessaire et des êtres contingents, mais d'abord du premier." },
            { titre: "Homonyme (mushtarak)", t: "Un mot, **plusieurs** sens sans lien : *ʿayn* dit l'œil, la source, l'or ; en français, « banc » (siège, ou groupe de poissons)." },
            { titre: "Transféré (manqūl)", t: "Un mot dont un premier sens a été délaissé pour un second, par la loi religieuse (*ṣalāt*, de « invocation » à la prière rituelle), par l'usage commun (*dābba*, de « ce qui marche » à « bête de somme ») ou par une discipline technique." },
            { titre: "Propre et figuré (ḥaqīqa ; majāz)", t: "On emploie le mot dans son sens premier, ou dans un sens figuré lié au premier. « Lion » : le fauve, ou un homme courageux. Le figuré demande un lien et un indice (qarīna) qui l'annonce." },
            { titre: "Synonymes (murādif)", t: "Plusieurs mots, **un** sens : *asad* et *layth* (le lion), *burr* et *qamḥ* (le blé)." },
            { titre: "Divergents (mutabāyin)", t: "Plusieurs mots, plusieurs sens distincts : « homme » et « pierre »." },
          ],
        },
        {
          b: "piege",
          titre: "ne confonds pas analogie et homonymie",
          t: "En français philosophique, « équivoque » désigne en général l'homonymie, ce qui brouille le vocabulaire quand on traduit *mushakkik* par « équivoque ». Les deux sont différents : l'homonyme a des sens sans lien (œil, source), l'analogique a un seul sens appliqué avec des degrés. Aucun terme homonyme n'est analogique.",
        },
        {
          b: "ex",
          titre: "le sophisme de l'homonyme",
          t: "« Ceci est une *ʿayn* ; toute *ʿayn* est une source d'eau ; donc ceci est une source d'eau. » Si « ceci » désigne un œil, la conclusion est fausse malgré une forme de syllogisme correcte : le mot *ʿayn* n'a pas le même sens dans les deux prémisses. Les manuels y voient l'une des causes d'erreur de la matière du raisonnement.",
        },
      ],
    },
    {
      id: "inconnu",
      titre: "Le sujet d'un jugement doit être connu : la règle d'al-Rāzī",
      blocs: [
        {
          b: "p",
          t: "Si l'on ne peut penser que sur la base de ce qu'on connaît déjà, que dire d'une chose dont on ne saurait rien ? Fakhr al-Dīn al-Rāzī, dans le *Mulakhkhaṣ*, en tire une règle sur le jugement : puisque juger suppose de concevoir le sujet, **tout sujet d'un jugement doit être connu sous quelque aspect**. Notons $J$ pour « est jugé » et $C$ pour « est connu sous quelque aspect » : la règle s'écrit $∀x(Jx → Cx)$.",
        },
        {
          b: "def",
          titre: "inconnu absolu (al-majhūl al-muṭlaq)",
          t: "L'**inconnu absolu** est ce qui ne serait connu sous aucun aspect. La règle entraîne qu'on ne peut rien en juger : $∀x(¬Cx → ¬Jx)$, sa contraposée.",
        },
        {
          b: "rem",
          t: "Cette règle prolonge ce qu'on a vu plus haut : il n'y a pas de jugement sans concepts préalables. Appliquée à elle-même, elle engendre toutefois un paradoxe célèbre, que la tradition a discuté pendant des siècles. Sa présentation, avec le dilemme de Ménon, les solutions des commentateurs et les exercices, se trouve au chapitre « Paradoxes de la connaissance » de la logique « Paradoxes et vérité » ; la différence entre la contraposition et la conversion, que ce passage suppose, est au chapitre « Les conversions ».",
        },
      ],
    },
  ],
  exercices: [
    {
      id: "t1",
      niveau: 1,
      notions: ["tasawwur-tasdiq"],
      type: "qcm",
      question: "Qu'est-ce que le simple fait de se représenter « Zayd », sans rien affirmer à son sujet ?",
      options: [
        { t: "Un concept (taṣawwur)", juste: true, pourquoi: "On saisit la chose sans la juger." },
        { t: "Un jugement (taṣdīq)", pourquoi: "Un jugement affirme ou nie un rapport : ici il n'y en a aucun." },
        { t: "Un argument (ḥujja)", pourquoi: "Un argument est un ensemble d'énoncés qui conduit à une conclusion." },
      ],
    },
    {
      id: "t2",
      niveau: 1,
      notions: ["ilm", "tasawwur-tasdiq"],
      type: "qcm",
      question: "« Zayd est debout », tenu pour vrai par celui qui l'entend, est :",
      options: [
        { t: "Un jugement (taṣdīq)", juste: true, pourquoi: "L'auditeur adhère à un rapport entre Zayd et la station debout." },
        { t: "Un concept (taṣawwur)", pourquoi: "Il le serait si l'auditeur comprenait la phrase sans y adhérer ; ici il l'admet." },
        { t: "Un mot simple", pourquoi: "C'est une phrase entière, et elle est composée." },
      ],
    },
    {
      id: "t3",
      niveau: 1,
      notions: ["qawl-hujja"],
      type: "vraifaux",
      affirmation: "Le discours explicatif (qawl shāriḥ) conduit à un concept, et l'argument (ḥujja) conduit à un jugement.",
      juste: true,
      pourquoi: "C'est le partage fondamental du manṭiq : définir pour faire concevoir, prouver pour faire juger.",
    },
    {
      id: "t4",
      niveau: 1,
      notions: ["dalala"],
      type: "qcm",
      question: "Quelle signification intéresse le logicien ?",
      options: [
        { t: "La signification verbale conventionnelle", juste: true, pourquoi: "Les définitions et les propositions s'expriment en mots, qui ont un sens par convention." },
        { t: "La signification naturelle non verbale", pourquoi: "Elle appartient aux autres sciences (médecine, psychologie…)." },
        { t: "La signification rationnelle non verbale, comme la fumée qui signifie le feu", pourquoi: "Utile, mais en dehors du langage ; le logicien ne l'étudie pas." },
      ],
    },
    {
      id: "t5",
      niveau: 1,
      notions: ["kulli-juzi"],
      type: "qcm",
      question: "Lequel de ces termes est particulier (juzʾī) ?",
      options: [
        { t: "Zayd", juste: true, pourquoi: "Le seul fait de le concevoir empêche qu'il se dise de plusieurs : il désigne un individu." },
        { t: "Homme", pourquoi: "Concept universel : il se dit de Zayd, de ʿAmr et de tant d'autres." },
        { t: "Soleil", pourquoi: "Concept universel : on conçoit sans contradiction plusieurs soleils, même s'il n'en existe qu'un seul qui nous éclaire." },
      ],
    },
    {
      id: "t6",
      niveau: 1,
      notions: ["simple-compose"],
      type: "qcm",
      question: "Lequel de ces mots est composé (murakkab) ?",
      options: [
        { t: "Tailleur de pierre", juste: true, pourquoi: "Chacune des deux parties signifie une partie du sens : le métier et la matière." },
        { t: "Écrire", pourquoi: "Aucune partie du mot ne signifie une partie du sens : il est simple." },
        { t: "Homme", pourquoi: "Simple : ses syllabes ne signifient rien chacune." },
      ],
    },
    {
      id: "t7",
      niveau: 1,
      notions: ["darouri-nazari"],
      type: "qcm",
      question: "Quel jugement est nécessaire (ḍarūrī) ?",
      options: [
        { t: "Le tout est plus grand que sa partie.", juste: true, pourquoi: "Il s'impose dès qu'on comprend les termes, sans réflexion." },
        { t: "La somme des angles d'un triangle plan vaut deux droits.", pourquoi: "Vrai, mais il faut le démontrer : il est acquis." },
        { t: "Le nombre 97 est premier.", pourquoi: "On le vérifie par un calcul : il est acquis." },
      ],
    },
    {
      id: "t8",
      niveau: 2,
      notions: ["trois-significations"],
      type: "qcm",
      question: "Si « homme » signifie « animal raisonnant », que fait penser le mot « homme » à « animal » ?",
      options: [
        { t: "Il le signifie par inclusion (taḍammun)", juste: true, pourquoi: "« Animal » est une partie du sens entier de « homme »." },
        { t: "Il le signifie par correspondance (muṭābaqa)", pourquoi: "La correspondance porte sur le sens entier, ici « animal raisonnant »." },
        { t: "Il le signifie par implication (iltizām)", pourquoi: "L'implication porte sur une chose extérieure au sens ; « animal » en est une partie." },
      ],
    },
    {
      id: "t9",
      niveau: 2,
      notions: ["trois-significations"],
      type: "qcm",
      question: "Le mot « quatre » signifie « pair ». De quelle manière ?",
      options: [
        { t: "Par implication (iltizām)", juste: true, pourquoi: "La parité est extérieure au sens (le nombre 4), mais inséparable de lui, et le lien est évident." },
        { t: "Par inclusion (taḍammun)", pourquoi: "La parité n'est pas une partie du nombre 4 comme « deux » l'est." },
        { t: "Par correspondance (muṭābaqa)", pourquoi: "Le sens entier du mot est le nombre 4, non la parité." },
      ],
    },
    {
      id: "t10",
      niveau: 2,
      notions: ["dalala"],
      type: "qcm",
      question: "La pâleur du visage qui signifie la peur est une signification :",
      options: [
        { t: "Non verbale naturelle", juste: true, pourquoi: "Il n'y a pas de mot, et le lien tient à la nature du corps humain." },
        { t: "Verbale conventionnelle", pourquoi: "Aucun mot ni aucune convention ne sont en jeu." },
        { t: "Non verbale rationnelle", pourquoi: "La rationnelle remonte par raisonnement de l'effet à la cause (la fumée signifie le feu) ; ici, le lien tient à la constitution naturelle du corps humain, qui pâlit sous l'effet de la peur." },
      ],
    },
    {
      id: "t11",
      niveau: 2,
      notions: ["tasawwur-tasdiq"],
      type: "vraifaux",
      affirmation: "Percevoir un rapport entre deux choses, sans l'affirmer ni le nier, est déjà un taṣdīq.",
      juste: false,
      pourquoi: "Le taṣdīq est le jugement, l'adhésion. Percevoir un rapport sans y adhérer reste un taṣawwur : on peut comprendre « Zayd est debout » sans savoir si c'est vrai.",
    },
    {
      id: "t12",
      niveau: 2,
      notions: ["rapports-mots"],
      type: "qcm",
      question: "Le mot ʿayn, qui désigne l'œil, la source et l'or, est :",
      options: [
        { t: "Un homonyme (mushtarak)", juste: true, pourquoi: "Un mot, plusieurs sens sans lien." },
        { t: "Un synonyme (murādif)", pourquoi: "Les synonymes sont plusieurs mots pour un seul sens." },
        { t: "Un terme analogique (mushakkik)", pourquoi: "L'analogique n'a qu'un sens, appliqué avec des degrés." },
      ],
    },
    {
      id: "t13",
      niveau: 2,
      notions: ["rapports-mots"],
      type: "qcm",
      question: "Asad et layth, qui désignent tous deux le lion, sont :",
      options: [
        { t: "Des synonymes (murādif)", juste: true, pourquoi: "Plusieurs mots pour un sens unique." },
        { t: "Des homonymes (mushtarak)", pourquoi: "Un homonyme est un seul mot à plusieurs sens." },
        { t: "Des termes divergents (mutabāyin)", pourquoi: "Les divergents ont des sens différents." },
      ],
    },
    {
      id: "t14",
      niveau: 2,
      notions: ["kulli-juzi"],
      type: "qcm",
      question: "Quel mot arabe désigne le concept universel (« homme » par rapport à Zayd) ?",
      options: [
        { t: "Kullī", juste: true, pourquoi: "Le kullī est le concept universel, dit de plusieurs." },
        { t: "Kull", pourquoi: "Le kull est le tout par rapport à ses parties." },
        { t: "Kulliyya", pourquoi: "La kulliyya est la proposition universelle (« tout… »)." },
      ],
    },
    {
      id: "t15",
      niveau: 2,
      notions: ["simple-compose"],
      type: "qcm",
      question: "Laquelle de ces phrases est non déclarative (inshāʾ) ?",
      options: [
        { t: "Ferme la porte !", juste: true, pourquoi: "Un ordre n'affirme rien : il n'est ni vrai ni faux." },
        { t: "La porte est fermée.", pourquoi: "Déclarative : elle peut être vraie ou fausse." },
        { t: "Zayd est le fils de ʿAmr.", pourquoi: "Déclarative : une proposition." },
      ],
    },
    {
      id: "t16",
      niveau: 2,
      notions: ["darouri-nazari"],
      type: "vraifaux",
      affirmation: "Un jugement nécessaire (ḍarūrī) est un jugement obligatoire ; un jugement acquis (naẓarī) est un jugement douteux.",
      juste: false,
      pourquoi: "Nécessaire signifie : qui s'impose sans réflexion. Acquis signifie : qu'on obtient par réflexion. Cela n'a pas de lien avec le devoir, et un jugement acquis par démonstration peut être aussi certain qu'un jugement immédiat.",
    },
    {
      id: "t17",
      niveau: 3,
      notions: ["degres"],
      type: "qcm",
      question: "Comment appelle-t-on une adhésion ferme, mais contraire à la réalité ?",
      options: [
        { t: "L'ignorance composée (jahl murakkab)", juste: true, pourquoi: "On ignore, et l'on ignore qu'on ignore : la fermeté de l'adhésion ne corrige pas son erreur." },
        { t: "La certitude (yaqīn)", pourquoi: "La certitude est ferme **et** conforme à la réalité." },
        { t: "Le doute (shakk)", pourquoi: "Le doute n'est pas une adhésion ferme : les deux côtés se valent." },
      ],
    },
    {
      id: "t18",
      niveau: 3,
      notions: ["degres"],
      type: "qcm",
      question: "Un enquêteur pense « sans doute le coupable est l'intendant, mais ce n'est pas exclu qu'il s'agisse du jardinier ». Quel degré d'assentiment ?",
      options: [
        { t: "L'opinion (ẓann)", juste: true, pourquoi: "L'esprit penche d'un côté, tout en laissant ouvert le côté opposé." },
        { t: "Le doute (shakk)", pourquoi: "Dans le doute, les deux possibilités se valent ; ici l'une l'emporte." },
        { t: "La certitude (yaqīn)", pourquoi: "La certitude ne laisse plus ouverte la possibilité inverse." },
      ],
    },
    {
      id: "t19",
      niveau: 3,
      notions: ["tasawwur-tasdiq", "ilm"],
      type: "qcm",
      question: "Qu'est-ce qui distingue la thèse d'al-Rāzī sur le taṣdīq de celle des philosophes ?",
      options: [
        { t: "Pour al-Rāzī, le taṣdīq est un ensemble : le jugement et les concepts du sujet, du prédicat et du rapport", juste: true, pourquoi: "D'où la thèse « des quatre » : les trois concepts et le jugement." },
        { t: "Pour al-Rāzī, un jugement peut exister sans aucun concept", pourquoi: "Tous s'accordent qu'on ne juge pas sans concepts." },
        { t: "Pour al-Rāzī, le taṣdīq n'est qu'un concept particulier", pourquoi: "Il y ajoute, au contraire, le jugement." },
      ],
    },
    {
      id: "t20",
      niveau: 3,
      notions: ["trois-significations"],
      type: "vraifaux",
      affirmation: "Un mot peut signifier une partie de son sens par inclusion sans avoir d'abord signifié son sens entier par correspondance.",
      juste: false,
      pourquoi: "L'inclusion et l'implication supposent la correspondance : pour faire penser à une partie ou à une suite, le mot doit d'abord signifier le tout.",
    },
    {
      id: "t21",
      niveau: 3,
      notions: ["rapports-mots"],
      type: "qcm",
      question: "« Blancheur » se dit de la neige et de l'ivoire, plus intensément de la première. Comment appelle-t-on ce rapport ?",
      options: [
        { t: "Terme analogique ou à gradation (mushakkik)", juste: true, pourquoi: "Un sens unique, appliqué avec des degrés." },
        { t: "Terme univoque (mutawāṭiʾ)", pourquoi: "L'univoque s'applique également à tous les individus." },
        { t: "Homonyme (mushtarak)", pourquoi: "Il n'y a pas ici deux sens sans lien." },
      ],
    },
    {
      id: "t22",
      niveau: 3,
      notions: ["kulli-juzi"],
      type: "qcm",
      question: "Pourquoi le concept « soleil » est-il universel, alors que le soleil est unique ?",
      options: [
        { t: "Parce que le concept lui-même n'empêche pas qu'il se dise de plusieurs : on conçoit d'autres astres semblables", juste: true, pourquoi: "L'universalité se juge par le concept, non par le nombre d'individus qui existent." },
        { t: "Parce que le soleil existe depuis toujours", pourquoi: "L'ancienneté n'a rien à voir avec l'universalité." },
        { t: "Parce que tout le monde connaît le soleil", pourquoi: "Cela concerne la notoriété, non l'universalité du concept." },
      ],
    },
    {
      id: "t23",
      niveau: 3,
      notions: ["simple-compose", "dalala"],
      type: "vraifaux",
      affirmation: "En logique arabe, « aḍribu » (« je frappe ») est un verbe simple : son sens est unique.",
      juste: false,
      pourquoi: "La lettre initiale à elle seule signifie le locuteur (« je »), et le reste signifie l'action : une partie du mot signifie une partie du sens, donc il est composé. Le verbe du logicien (kalima), mot simple qui signifie une action et un temps, n'est donc pas le fiʿl du grammairien : « aḍribu » est un fiʿl pour le grammairien, mais un mot composé pour le logicien.",
    },
    {
      id: "t31",
      niveau: 3,
      notions: ["tasawwur-tasdiq", "degres"],
      type: "vraifaux",
      affirmation: "Si un jugement est faux, ce n'est pas un taṣdīq mais un taṣawwur.",
      juste: false,
      pourquoi: "Le taṣdīq est le verdict de l'esprit, qu'il soit conforme ou non à la réalité. Celui qui tient fermement pour vrai un rapport qui n'est pas réel juge, et il se trompe : c'est l'ignorance composée. Un taṣawwur, lui, n'affirme et ne nie rien.",
    },
    {
      id: "t24",
      niveau: 4,
      notions: ["qawl-hujja"],
      type: "qcm",
      question: "Lequel de ces énoncés est un discours explicatif (qawl shāriḥ) ?",
      options: [
        { t: "« L'homme est un animal raisonnant. »", juste: true, pourquoi: "Il fait concevoir ce qu'est l'homme à l'aide de notions déjà connues (animal, raisonnant)." },
        { t: "« Tout homme est mortel ; Socrate est un homme ; donc Socrate est mortel. »", pourquoi: "C'est un argument (ḥujja) : il conduit à un jugement." },
        { t: "« Ferme la porte ! »", pourquoi: "C'est un énoncé non déclaratif, qui ne fait ni concevoir une chose inconnue ni prouver quoi que ce soit." },
      ],
    },
    {
      id: "t25",
      niveau: 4,
      notions: ["inconnu"],
      type: "formaliser",
      l: "po",
      phrase: "Tout ce qui est jugé est connu sous quelque aspect.",
      dictionnaire: { J: "x est l'objet d'un jugement", C: "x est connu sous quelque aspect" },
      attendue: "∀x(Jx → Cx)",
      consigne: "Formalise la première règle d'al-Rāzī.",
    },
    {
      id: "t26",
      niveau: 4,
      notions: ["inconnu", "tasawwur-tasdiq"],
      type: "vraifaux",
      affirmation: "Selon la règle d'al-Rāzī, pour juger d'une chose, il faut la connaître sous tous ses aspects.",
      juste: false,
      pourquoi: "Il suffit qu'elle soit connue sous un aspect : celui sous lequel on la conçoit pour en parler. Exiger la connaissance complète rendrait tout jugement sur une chose en partie ignorée impossible, alors qu'on s'enquiert justement de ce qu'on ne connaît qu'en partie.",
    },
    {
      id: "t27",
      niveau: 4,
      notions: ["inconnu"],
      type: "qcm",
      question: "Qu'est-ce que l'« inconnu absolu » (al-majhūl al-muṭlaq) ?",
      options: [
        { t: "Ce qui ne serait connu sous aucun aspect", juste: true, pourquoi: "C'est le cas limite que la règle d'al-Rāzī déclare injugeable : rien n'en est conçu, donc rien n'en peut être affirmé ni nié." },
        { t: "Ce qu'on connaît mal, ou seulement en partie", pourquoi: "Une connaissance partielle est déjà une connaissance sous un aspect : on peut en juger." },
        { t: "Ce qu'on ne peut pas définir", pourquoi: "Ce qui échappe à la définition, comme les évidences premières, est connu sans définition : ce n'est pas un inconnu." },
      ],
    },
    {
      id: "t28",
      niveau: 4,
      notions: ["trois-significations", "dalala"],
      type: "qcm",
      question: "Pourquoi évite-t-on d'ordinaire l'implication (iltizām) dans les définitions ?",
      options: [
        { t: "Parce que les inséparables d'une chose ne sont pas les mêmes pour tous les esprits et que leur nombre n'est pas borné", juste: true, pourquoi: "Une définition doit être précise et la même pour tous ; l'implication dépend de la perspicacité de chacun." },
        { t: "Parce que l'implication ne fait penser à rien", pourquoi: "Elle fait bien penser à quelque chose, mais de façon trop ouverte." },
        { t: "Parce que l'implication est réservée aux noms propres", pourquoi: "Elle peut s'appliquer à n'importe quel mot, pourvu que le lien soit évident." },
      ],
    },
    {
      id: "t32",
      niveau: 4,
      notions: ["tasawwur-tasdiq"],
      type: "qcm",
      question: "Dans « Zayd est debout », sur quoi tombe proprement le verdict du jugement ?",
      options: [
        { t: "Sur le rapport entre « Zayd » et « debout » (la nisba ḥukmiyya), tenu pour réel", juste: true, pourquoi: "Les deux termes sont saisis comme des concepts ; le jugement consiste à tenir pour réel (ou non) leur rapport." },
        { t: "Sur le seul mot « Zayd »", pourquoi: "Un terme isolé se conçoit ; il n'est ni vrai ni faux, donc il n'est pas l'objet d'un verdict." },
        { t: "Sur la phrase en tant que suite de sons", pourquoi: "La suite de sons est le signifiant ; le jugement porte sur ce qu'elle signifie." },
      ],
    },
    {
      id: "t30",
      niveau: 5,
      notions: ["trois-significations"],
      type: "vraifaux",
      affirmation: "Le mot « triangle » signifie par implication (iltizām) que la somme de ses angles vaut deux droits.",
      juste: false,
      pourquoi: "L'implication exige un lien évident : concevoir le triangle doit faire aussitôt penser à la propriété. Celle-ci ne s'obtient que par une démonstration : c'est un jugement acquis, non un inséparable évident. En revanche, « figure » est signifié par inclusion.",
    },
  ],
};
