import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const substanceAccident: Chapitre = {
  id: "substance-accident",
  titre: "Substance, accident, matière et forme",
  resume:
    "Ce qui fait qu'une chose est une chose : substance et hypostase, subsistance et perséité, accident et débat d'al-Ījī sur la subsistance d'un accident dans un accident, relation, matière et forme, puissance et acte, statut de l'étendue, éphémérité des accidents dans le kalām.",
  notions: [
    { id: "substance", nom: "Substance (ousia, jawhar) : substrat, substances première et seconde, substance du kalām" },
    { id: "modernes", nom: "Substance chez Descartes, Spinoza et Leibniz : attribut, mode, monade" },
    { id: "hypostase", nom: "Hypostase, ousia, homoousios et hypostasier" },
    { id: "subsistance", nom: "Subsistance, perséité, per se et per accidens, subsistentia et substantia" },
    { id: "accident", nom: "Accident (ʿaraḍ) : inhérence, propriété essentielle et accidentelle, accident et fortuité" },
    { id: "argument-iji", nom: "L'argument « un accident ne subsiste pas sur un accident » : prémisses, critiques d'al-Ījī et d'al-Jurjānī, défense d'al-Āmidī" },
    { id: "existentiel", nom: "Attribut existentiel, considération (iʿtibārī) et état (ḥāl)" },
    { id: "relation", nom: "Relation (iḍāfa, nisba) : catégorie, statut, taʿalluq, corrélationnisme" },
    { id: "chose", nom: "Chose, être, objet : res, pragma, chosification, hypostasier" },
    { id: "hylemorphisme", nom: "Matière, forme, privation, matière première et seconde, hylémorphisme" },
    { id: "puissance-acte", nom: "Puissance et acte, première et seconde actualité, entéléchie" },
    { id: "etendue", nom: "Étendue : substance étendue de Descartes, espace newtonien, mode d'exister propre" },
    { id: "ephemerite", nom: "Éphémérité des accidents, akwān, coexistence du pouvoir et de l'acte" },
  ],
  sections: [
    /* ───────────────────────── 1. Substance et hypostase ───────────────────────── */
    {
      id: "substance-hypostase",
      titre: "Substance et hypostase",
      blocs: [
        {
          b: "p",
          t: "Une pomme est rouge, ronde, sucrée, posée sur la table. Si l'on retire par la pensée le rouge, la rondeur, le goût et la place, que reste-t-il ? Pour beaucoup de philosophes, il reste *quelque chose* qui porte ces déterminations et qui demeure quand elles changent : la pomme elle-même. La **substance** est le nom classique de ce porteur ; l'**accident** est le nom de ce qu'elle porte. Ce chapitre étudie cette paire, puis ce qui lui est lié : la matière et la forme, la puissance et l'acte, la relation, le statut de l'étendue, et la thèse du kalām selon laquelle les accidents ne durent pas.",
        },
        {
          b: "rem",
          titre: "Ce qui est déjà dit ailleurs",
          t: "Les dix catégories d'Aristote et les cinq prédicables de Porphyre sont présentés dans le chapitre « Introduction à la métaphysique et son histoire » (section « Catégories et prédicables ») ; le manṭiq traite l'accident comme *prédicable* (l'« accident général ») dans le chapitre « Les cinq universaux ». Ici, on prend l'accident comme **manière d'exister** : non plus la façon dont un prédicat se rapporte à son sujet, mais la façon dont une réalité dépend d'une autre pour être. Les deux emplois ont le même mot et ne répondent pas à la même question ; on y revient dans la section sur l'accident.",
        },
        { b: "h", t: "Aristote : ce qui n'est ni dit d'un sujet ni dans un sujet" },
        {
          b: "p",
          t: "Dans les *Catégories* (chapitre 2), Aristote croise deux relations. Une chose peut être **dite d'un sujet** (« homme » se dit de Socrate : c'est une prédication) ; elle peut être **dans un sujet**, c'est-à-dire présente en lui non comme une partie et sans pouvoir exister séparément de ce en quoi elle est (une blancheur dans un corps). En croisant les deux relations, on obtient quatre cases.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dit d'un sujet, pas dans un sujet", t: "Les espèces et les genres : *homme*, *animal*. Ils se disent de Socrate, mais ne sont pas des réalités présentes en lui comme une couleur." },
            { titre: "Dans un sujet, pas dit d'un sujet", t: "Les accidents individuels : *ce blanc-ci*, *cette connaissance de grammaire*. Ils sont présents dans un sujet précis et ne se disent d'aucun sujet." },
            { titre: "Dit d'un sujet et dans un sujet", t: "Les accidents généraux : *la science* est dans l'âme (comme dans un sujet) et se dit de la grammaire (comme d'un sujet)." },
            { titre: "Ni dit d'un sujet ni dans un sujet", t: "Les individus : *Socrate*, *ce cheval*. Ce sont les substances au sens premier." },
          ],
        },
        {
          b: "def",
          titre: "substance première, substance seconde",
          t: [
            "La **substance première** (*prōtē ousia*) est ce qui n'est ni dit d'un sujet ni dans un sujet : cet homme, ce cheval (*Catégories* 5, 2a11). Les **substances secondes** sont les espèces et les genres où les substances premières sont rangées : *homme*, *animal*. Elles sont dites des individus, mais elles ne sont pas dans eux comme des accidents.",
            "Aristote ajoute une marque propre de la substance : tout en restant numériquement une et la même, elle peut recevoir des contraires. Le même homme est pâle puis hâlé, bien portant puis malade (*Catégories* 5, 4a10).",
          ],
        },
        {
          b: "p",
          t: "Dans la *Métaphysique* (livre Z), Aristote reprend la question et la rend plus difficile. Qu'est-ce qui mérite le nom de substance : le **sujet** sous-jacent (*hypokeimenon*), l'**essence** (*to ti ên einai*, « ce que c'était d'être »), l'**universel**, le **genre**, le **composé** de matière et de forme ? Il écarte la matière seule, qui n'est pas un « ceci » déterminé, et conclut que la substance au sens principal est la **forme**, l'essence de l'individu, cause de ce qu'il est cette chose-là (Z, 17). La section « Matière, forme, hylémorphisme » en tire les conséquences.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "p"],
          conclusion: "q",
          legende: "Le raisonnement qui conduit au substrat (*Physique* I, 7), en schéma. $p$ : il y a changement, et le changement suppose que quelque chose demeure à travers lui (l'homme qui était pâle et qui est hâlé). $q$ : il y a un substrat qui demeure. La forme est un *modus ponens* ; c'est la prémisse $p$ qui porte la thèse, et les atomistes comme Hume la contestent (voir le chapitre « Introduction à la métaphysique et son histoire »).",
        },
        { b: "h", t: "Falsafa et kalām : deux sens de jawhar" },
        {
          b: "p",
          t: "L'arabe rend *ousia* par **jawhar** (pluriel *jawāhir*), mot d'origine persane qui désigne d'abord la gemme. Chez les falāsifa, le mot garde le sens d'Aristote. Avicenne en donne une définition qui contourne une difficulté : l'existence n'entrant pas dans la quiddité, il ne dit pas que la substance est « un existant qui n'est pas dans un sujet », mais qu'elle est une quiddité telle que, *lorsqu'elle existe dans les choses*, elle n'est pas dans un sujet. La falsafa compte cinq sortes de substances : matière, forme, corps, intellect et âme.",
        },
        {
          b: "p",
          t: "Le kalām emploie le même mot, mais lui donne un autre contenu. Pour les mutakallimūn, le **jawhar** est ce qui occupe de l'espace par soi (*mutaḥayyiz bi-dhātihi*) : l'atome, partie indivisible de la matière (*jawhar fard*). Les **corps** (*ajsām*) ne sont pas des substances au sens strict : ils sont des composés d'atomes. Les **accidents** (*aʿrāḍ*) sont ce qui ne subsiste pas par soi et subsiste dans les substances. Tout ce qui existe hors de Dieu se range ainsi en substances et accidents ; on y reviendra à propos de la preuve de l'origine du monde (voir « Nécessaire, possible, cause et Dieu comme Être nécessaire »). La théorie des atomes et de leurs compositions est étudiée dans le chapitre « Identité, individuation, universaux, parties et touts ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Aristote", t: "La substance première est l'individu (cet homme) ; elle est le sujet des accidents. Une substance peut être composée de matière et de forme." },
            { titre: "Falāsifa", t: "Jawhar : quiddité qui, existant dans les choses, n'est pas dans un sujet. Cinq substances : matière, forme, corps, âme, intellect." },
            { titre: "Mutakallimūn", t: "Jawhar : ce qui occupe l'espace par soi, c'est-à-dire l'atome. Le corps est un agrégat d'atomes, et les accidents subsistent dans les atomes." },
          ],
        },
        { b: "h", t: "Les modernes : substance, attribut, mode" },
        {
          b: "p",
          t: "Les modernes gardent le mot et en resserrent le sens. **Descartes** définit la substance comme une chose qui existe de telle façon qu'elle n'a besoin que de soi-même pour exister (*Principes de la philosophie*, 1644, I, 51). Au sens strict, seul Dieu répond à cette définition ; les substances créées n'ont besoin que du concours de Dieu. Le dualisme de la pensée et de l'étendue est rappelé dans « Introduction à la métaphysique et son histoire » ; la section « Étendue et mode d'exister » en reprend le vocabulaire (attribut principal, mode). **Spinoza** durcit la définition : la substance est ce qui est en soi et se conçoit par soi (*Éthique*, I, déf. 3) ; il en tire qu'il n'y en a qu'une (I, 14). **Locke**, à l'inverse, y voit un « je ne sais quoi » : un substrat dont nous n'avons aucune idée distincte (*Essai sur l'entendement humain*, 1689, II, 23). **Kant** en fait une catégorie de l'entendement : dans tout changement des phénomènes, la substance persiste (*Critique de la raison pure*, 1781, première analogie de l'expérience).",
        },
        {
          b: "p",
          t: "**Leibniz** reprend l'idée d'activité. Dans le *Discours de métaphysique* (1686, § 8), la notion d'une substance individuelle est si complète qu'on peut en déduire tous les prédicats du sujet. Dans sa maturité, il définit la **monade** : une substance simple, sans parties (*Monadologie*, 1714, § 1), dont les seules propriétés sont la **perception** (la représentation, dans l'unité, d'une multitude : les états du monde) et l'**appétition** (la tendance qui fait passer d'une perception à une autre). Une lettre à De Volder du 30 juin 1704 le dit d'une phrase : il n'y a dans les choses que des substances simples et, en elles, perception et appétit. La perception chez Leibniz est étudiée dans le chapitre « Leibniz : perception, conscience et petites perceptions » (philosophie de l'esprit).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Descartes", t: "Substance : n'avoir besoin que de soi pour exister (strictement, Dieu seul). Deux substances créées : la pensée et l'étendue." },
            { titre: "Spinoza", t: "Substance : ce qui est en soi et se conçoit par soi. Attribut : ce que l'intellect perçoit de la substance comme constituant son essence. Mode : ce qui est dans autre chose et se conçoit par cette chose (I, déf. 3 à 5)." },
            { titre: "Leibniz", t: "Substances simples, sans parties ni fenêtres : les monades, définies par perception et appétition. Chacune exprime l'univers de son point de vue." },
            { titre: "Locke", t: "Un substrat inconnu qui soutient les qualités. Nous n'avons pas d'idée claire de ce qui soutient ; Locke ne conclut pourtant pas que cela n'existe pas." },
          ],
        },
        { b: "h", t: "Hypostase" },
        {
          b: "def",
          titre: "hypostase",
          t: [
            "**Hypostase** (grec *hypostasis*, de *hypo*, « sous », et *histēmi*, « se tenir » : « ce qui se tient dessous ») : support, réalité subsistante. Le mot n'a pas un sens unique ; il en a trois grands, qu'il ne faut pas mêler.",
            "(1) Dans le **néoplatonisme**, les trois hypostases de Plotin sont l'Un, l'Intellect et l'Âme : les trois niveaux de réalité (voir « Introduction à la métaphysique et son histoire »).",
            "(2) Dans la **théologie chrétienne**, la formule des Cappadociens (Basile de Césarée, Grégoire de Nysse, Grégoire de Nazianze, IVᵉ siècle) parle d'*une* ousia et de *trois* hypostases.",
            "(3) En **critique de la pensée**, *hypostasier* est traiter une abstraction comme si elle subsistait en soi.",
          ],
        },
        {
          b: "p",
          t: "Le deuxième emploi demande de la précision. Le concile de Nicée (325) affirme que le Fils est **homoousios** au Père (*homos*, « même », *ousia*, « substance » ou « essence ») : de même substance. Mais Nicée utilise encore *ousia* et *hypostasis* comme équivalents : son texte condamne ceux qui disent que le Fils vient d'une autre hypostase ou d'une autre ousia que le Père. C'est après Nicée que les Cappadociens distinguent les deux mots : l'ousia est ce qui est commun (la divinité), l'hypostase est ce qui est propre à chacun (la paternité, la filiation, la sanctification). Cette formule s'impose après le concile de Constantinople (381). Les Ariens (de Arius, vers 256-336) niaient la consubstantialité ; Athanase d'Alexandrie (vers 296-373) en fut le grand défenseur. Une source contemporaine écrit que *ousia* viserait l'indivision de l'« essence d'être » et de la « substance d'avoir » : c'est une formule de son auteur, qu'il ne faut pas attribuer à la tradition.",
        },
        {
          b: "piege",
          titre: "Le mot grec ne se calque pas sur le latin",
          t: "Le latin *substantia* vient de *substare* (« se tenir dessous ») et correspond mot à mot à *hypostasis*, non à *ousia*. Boèce (vers 480-524), dans *Contre Eutychès et Nestorius*, met en regard : *ousia* = *essentia*, *ousiōsis* = *subsistentia*, *hypostasis* = *substantia*, *prosōpon* = *persona*. Quand tu lis « substance » dans un texte latin, demande-toi s'il traduit *ousia* ou *hypostasis* ; les débats trinitaires ont été troublés par cet écart.",
        },
        {
          b: "p",
          t: "La polémique musulmane reprend ce vocabulaire (en arabe, l'hypostase se dit *uqnūm*, pluriel *aqānīm*, d'un mot syriaque). Elle porte sur la cohérence de la formule et sur la place de l'unicité (*tawḥīd*). Le raisonnement des théologiens musulmans se reconstruit ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'essence divine est une, disent les chrétiens ; il y a pourtant trois hypostases.",
            "Ou bien les hypostases sont identiques à l'essence : alors elles ne se distinguent pas entre elles, et on ne voit plus ce qui est trois.",
            "Ou bien elles sont distinctes de l'essence : alors elles sont soit des substances (et il y a trois dieux), soit des accidents ou des attributs (et ce ne sont pas des personnes qui agissent).",
            "Donc la formule « une essence, trois hypostases » est incohérente, ou bien ruine l'unité.",
          ],
        },
        {
          b: "p",
          t: "Il faut donner aussi la réponse des défenseurs de la formule. Pour eux, les hypostases ne sont ni trois substances ni trois attributs ajoutés : elles se distinguent seulement par leurs **relations d'origine** (paternité, filiation, spiration) ; Thomas d'Aquin dira que la personne divine est une relation subsistante (*Somme théologique* I, q. 29, a. 4). Les théologiens chrétiens de langue arabe, comme Yaḥyā ibn ʿAdī (mort en 974), ont fait valoir que la tradition musulmane affirme elle-même, à propos des attributs, des réalités distinctes qui ne sont ni identiques à l'essence ni autres qu'elle. Les théologiens musulmans répondent que les attributs divins ne sont pas des agents indépendants, ne sont pas adorés et ne s'incarnent pas : la ressemblance des formules ne fait pas celle des doctrines. Ce différend est cité ici pour son vocabulaire (voir aussi le rôle de la relation dans la section « Relation »), non pour le trancher. Pour la polémique elle-même, on retrouve les noms d'Ibn Ḥazm (994-1064), de Ghazālī (1058-1111), de Juwaynī (1028-1085) et d'Ibn Taymiyya (1263-1328).",
        },
        {
          b: "def",
          titre: "hypostasier",
          t: "**Hypostasier**, c'est traiter une abstraction comme si elle était une substance qui agit : « le Progrès exige », « la Science a prouvé », « la Nature veut ». Whitehead appelle cette erreur le sophisme de la concrétion mal placée (*Science and the Modern World*, 1925). Une source contemporaine y voit au contraire une démarche légitime : ce qu'on pose pour rendre compte d'une expérience, comme l'existence des incorporels à partir du corporel, du temps à partir des événements, de l'espace à partir des rapports entre choses. La différence tient à la **justification** : on peut poser une réalité pour expliquer, à condition de ne pas oublier qu'on l'a posée.",
        },
        { b: "h", t: "Chose, être, objet : un lexique à trier" },
        {
          b: "p",
          t: "La langue courante, et les lexiques de métaphysique, emploient *chose*, *être*, *objet* sans les distinguer. L'usage juridique offre un repère : en droit romain, tout le droit concerne les personnes, les choses et les actions (Gaïus, *Institutes*, I, 8) ; la chose (*res*) ne peut être sujet de droit. Le grec avait *pragma* (de *prattein*, « faire » : ce qui est fait ou à faire). La **chosification** (*Verdinglichung*, traduit aussi par réification ; Lukács, *Histoire et conscience de classe*, 1923) est le fait de traiter une personne ou un rapport social comme une chose.",
        },
        {
          b: "p",
          t: "Un lexique contemporain (Alphonse, *Vocabulaire de métaphysique moderne*) propose une distinction à lui : les **choses** sont des produits sans réalité autonome (objets, œuvres, sujets de l'esprit) ; les **êtres** sont des agents autonomes, qui agissent par un pouvoir-faire (matérialisation), un savoir-faire (mentalisation) ou un vouloir-faire (spiritualisation). La chose se rapporterait à un avoir, un substrat ; l'être, à une essence. L'auteur ajoute qu'une chose suppose au moins un être (elle est l'œuvre d'étants), alors qu'un **objet** peut surgir par de simples réactions physiques. Ce sont ses thèses : on les prend comme un cadre, non comme un vocabulaire reçu. Son exemple de l'enfant, pour qui l'autre est d'abord un objet, et celui de l'adulte régressé, sont un modèle psychologique de l'auteur, non un fait établi.",
        },
        {
          b: "rem",
          titre: "Un vieux repère : le beau et les belles choses",
          t: "Le grec neutre substantive les adjectifs : *to kalon* (« le beau ») n'est pas une belle chose. Dans l'*Hippias majeur*, Socrate demande ce qu'est le beau lui-même, et non ce qui est beau (287d). La distinction du *quelque chose de beau* et du *beau* annonce celle de l'être et de ses manifestations ; elle explique aussi pourquoi on peut hypostasier un adjectif.",
        },
        {
          b: "retenir",
          t: [
            "La **substance première** d'Aristote est ce qui n'est ni dit d'un sujet ni dans un sujet ; la marque de la substance est de recevoir les contraires en restant une.",
            "Le **jawhar** des falāsifa est la substance aristotélicienne ; celui du kalām est l'**atome** qui occupe de l'espace par soi, et les corps sont des composés.",
            "Descartes : n'avoir besoin que de soi ; Spinoza : être en soi et se concevoir par soi ; Leibniz : la monade, définie par perception et appétition.",
            "**Hypostase** : support. Ne mêle pas les trois sens (Plotin, théologie trinitaire, critique) ; Nicée (325) dit *homoousios*, les Cappadociens distinguent ousia et hypostase.",
            "*Hypostasier* : traiter une abstraction comme une substance qui agit.",
          ],
        },
      ],
    },
    /* ───────────────────────── 2. Subsistance et perséité ───────────────────────── */
    {
      id: "subsistance-perseite",
      titre: "Subsistance et perséité",
      blocs: [
        {
          b: "p",
          t: "Le mot **subsister** a deux sens qu'il faut tenir distincts. Au sens large, c'est continuer d'exister (« il ne subsiste rien de ce temple »). Au sens technique, c'est exister **par soi**, sans reposer dans un autre être : ce que la scolastique nomme *subsistentia* et que l'arabe dit *qiyām bi-nafsihi* ou *qāʾim bi-dhātihi*. Une substance subsiste ; un accident *inhère* dans une substance, et on dit en arabe qu'il *subsiste dans* (*yaqūm bi*) la substance : le verbe est le même, mais on le lit selon la structure de dépendance.",
        },
        {
          b: "def",
          titre: "perséité",
          t: [
            "**Perséité** (de *per se*, « par soi » ; en arabe, *bi-dhātihi*) : le fait d'être ou d'agir en soi, par opposition à l'accidentel (*per accidens*). Le mot a trois emplois, qu'on tient à l'écart l'un de l'autre.",
            "(a) Dans la **prédication**, un prédicat est dit *per se* quand il convient au sujet en vertu de ce qu'il est (« l'homme est un animal »), *per accidens* quand il lui convient par hasard (« l'homme est musicien »). Aristote distingue plusieurs sens du « par soi » dans les *Seconds Analytiques* (I, 4).",
            "(b) Dans l'**existence**, ce qui est *per se* est ce qui ne repose pas dans un autre : la substance. Une substance créée est *per se* en ce sens, même si elle est *ab alio* (tenant son existence d'un autre) : le chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire » le distingue de l'aséité.",
            "(c) Dans la **causalité**, une cause est *per se* quand elle agit par ce qu'elle est (le médecin soigne), *per accidens* quand son action tient à autre chose (le médecin est aussi un homme blanc).",
          ],
        },
        {
          b: "p",
          t: "Ce triple usage éclaire une source qui définit la perséité comme le fait d'exister en soi, par opposition à l'accidentel, et la subsistance comme le fait de subsister par soi. Les deux définitions sont justes si l'on prend la perséité au sens (b) ; le sens (a) concerne le langage et le sens (c) la cause.",
        },
        {
          b: "histoire",
          titre: "Boèce et l'invention de la « subsistance »",
          t: "Dans *Contre Eutychès et Nestorius* (début du VIᵉ siècle), Boèce établit une distinction qui sera reprise pendant tout le Moyen Âge. Ce qui n'a pas besoin d'accidents pour être *subsiste* (*subsistit*) ; ce qui sert de sujet aux accidents *se tient dessous* (*substat*). Le genre et l'espèce subsistent mais ne sont pas des substances individuelles ; l'individu est à la fois subsistant et substant. Boèce en tire sa définition de la personne comme substance individuelle d'une nature rationnelle (chapitre 3). Ce vocabulaire passe ensuite à Thomas d'Aquin.",
        },
        {
          b: "p",
          t: "Un lexique contemporain (Alphonse) introduit une distinction supplémentaire entre **subsistance**, graphie ordinaire (ce qui perdure sans interaction avec son milieu), et **subsistence**, graphie qu'il réserve à la permanence dans le changement (ce qui demeure au travers d'un changement relationnel). La distinction n'est pas traditionnelle et la graphie est la seule marque de la différence ; en français courant, *subsistence* est une variante rare de *subsistance*. Elle est utile comme question : une chose subsiste-t-elle parce qu'elle est isolée, ou parce qu'elle reste elle-même dans ses rapports ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Subsister (scolastique)", t: "Exister par soi, sans reposer dans un autre. S'oppose à *inhérer* (*inesse*) : un accident inhère, une substance subsiste." },
            { titre: "Substare (Boèce)", t: "Se tenir dessous : servir de sujet aux accidents. Ce que l'arabe appelle *mawḍūʿ* (sujet) ou *maḥall* (lieu, support)." },
            { titre: "Perdurer", t: "Continuer d'être à travers le temps. Rien à voir avec l'autonomie : un accident peut perdurer (pour Avicenne), une substance peut ne pas perdurer (pour certains atomistes)." },
            { titre: "Ab alio, a se", t: "Renvoie à l'origine de l'existence, non à l'autonomie de la chose. Une créature est *per se* et *ab alio*." },
          ],
        },
        {
          b: "piege",
          titre: "Subsister n'est pas être nécessaire",
          t: "On entend dire que la substance subsiste « par elle-même » comme si elle se suffisait. La substance créée a besoin de sa cause pour exister ; ce qu'elle n'a pas, c'est un *sujet d'inhérence* qui la porte. Pour Descartes, une substance n'a besoin que de soi pour exister : à la rigueur, seul Dieu le fait, et les créatures n'y répondent que par le concours de Dieu, et le mot ne se dit pas au même sens de Dieu et d'elles (*Principes* I, 51).",
        },
        {
          b: "p",
          t: "Le rapport d'inhérence est étudié, comme relation de la partie et du tout et comme lien de la propriété à son porteur, dans le chapitre « Identité, individuation, universaux, parties et touts » (section « Inhérence »). On retient ici une seule conséquence : si subsister, c'est ne reposer dans aucun sujet, la question « un accident peut-il subsister sur un autre accident ? » est une question sur la *forme générale de la dépendance*, et c'est elle qu'on étudie dans la section suivante.",
        },
        {
          b: "retenir",
          t: [
            "Subsister = exister par soi, sans reposer dans un sujet ; inhérer = reposer dans un sujet. Les mots arabes *qāʾim bi-nafsihi* (par soi) et *yaqūm bi* (subsister dans) disent l'un et l'autre.",
            "*Per se* a trois emplois : prédication, existence, causalité. Seul le deuxième est celui de la substance.",
            "Boèce : *subsistere* (n'avoir pas besoin d'accidents), *substare* (porter des accidents).",
            "Subsister (autonomie) ≠ perdurer (durée) ≠ être *a se* (aséité).",
          ],
        },
      ],
    },
    /* ───────────────────────── 3. L'accident et le débat d'al-Ījī ───────────────────────── */
    {
      id: "accident-iji",
      titre: "L'accident et le débat d'al-Ījī",
      blocs: [
        { b: "h", t: "Qu'est-ce qu'un accident ?" },
        {
          b: "def",
          titre: "accident",
          t: [
            "**Accident** (latin *accidens*, de *accidere*, « survenir » ; grec *symbebēkos*, « ce qui se trouve avec » ; arabe **ʿaraḍ**, de *ʿaraḍa*, « se présenter, survenir ») : ce qui n'existe pas par soi, mais dans autre chose. Porphyre en donne la définition qu'on retrouve dans toute la tradition : ce qui peut être présent ou absent sans que le sujet soit corrompu (*Isagogè*). Un lexique contemporain, qui propose le mot *adessessaire* (du latin *adesse*, « être présent »), appelle ainsi la présence dans un substrat qui ne dépend pas, pour être, de cette présence : c'est la même idée, du côté du porteur.",
            "On distingue l'accident **individuel** (cette pâleur-ci, dans Socrate) de l'accident **général** (la pâleur). Il y a une dissymétrie : l'accident dépend de son porteur pour exister ; le porteur n'a pas besoin de cet accident pour exister, mais il lui en faut *quelques-uns* (une substance sans aucune détermination ne se conçoit pas).",
          ],
        },
        {
          b: "p",
          t: "Aristote distingue deux sens de l'accident (*Métaphysique* Δ, 30). Le premier est l'accident au sens fort : ce qui appartient à une chose, peut se dire avec vérité, mais ne lui appartient ni nécessairement ni le plus souvent (celui qui creuse pour planter trouve un trésor). Le second est l'accident « par soi » : ce qui suit de la nature de la chose sans entrer dans son essence (pour le triangle, avoir des angles égaux à deux droits). C'est ce second sens qui deviendra le **propre** (*idion*) de Porphyre : on voit que « accident » désigne deux choses très différentes et que les confondre est une source d'erreurs.",
        },
        {
          b: "piege",
          titre: "Trois mots « accident »",
          t: "(1) L'accident **ontologique** : une manière d'être qui repose dans une substance (la pâleur). (2) L'accident **logique** ou prédicable de Porphyre : un prédicat qui n'appartient pas à l'essence, séparable ou non (voir « Les cinq universaux »). Les logiciens arabes distinguent les deux emplois : le *ʿaraḍ* au sens de prédicat (*maḥmūl*) et le *ʿaraḍ* au sens d'existant dans un sujet (*mawjūd fī mawḍūʿ*). (3) L'accident de la **langue courante** : l'événement fâcheux et fortuit, un mot qu'un lexique renvoie à *fortuité*. Chez Aristote, l'accident comme coïncidence (le trésor) et le hasard (*tychē*) sont liés (*Physique* II, 5), mais la voiture accidentée n'est pas l'accident du philosophe.",
        },
        { b: "h", t: "Prédication essentielle et prédication accidentelle" },
        {
          b: "p",
          t: "Une source de philosophie du langage (Panis) fait remarquer que la prédication n'exprime pas toujours inhérence ou substantialité. « Socrate est mortel » est nécessaire, car la mortalité fait partie de ce qu'est un homme ; « Socrate est fatigué » est vrai aussi, mais d'une vérité qui peut changer. Cette distinction entre prédication **essentielle** et prédication **accidentelle** est correcte, mais l'exemple suivant de la source est à corriger : les corbeaux sont noirs. La noirceur du corbeau n'est pas une essence. Porphyre en fait l'exemple même de l'**accident inséparable** : une propriété que le sujet a toujours, mais qui n'entre pas dans sa définition, et qu'on peut concevoir absente sans détruire le concept de corbeau. « Mortel », en revanche, entre dans la définition traditionnelle de l'homme (« animal raisonnable mortel »). Sur la prédication, on lira « Prédication et prétention à la validité » (philosophie du langage).",
        },
        {
          b: "def",
          titre: "propriété essentielle (dhātī)",
          t: "Une **propriété essentielle** (*dhātī*) d'une chose est une propriété qui ne peut être séparée d'elle, ni en pensée, ni dans aucun contexte (temps, lieu, circonstances). Les modernes la disent aussi *de re* : une propriété est essentielle à un objet s'il l'a dans tous les mondes où il existe (Kripke, *La logique des noms propres*, 1972-1980). Kit Fine a objecté (« Essence and Modality », 1994) que cette définition modale est trop large : être membre de l'ensemble singleton de Socrate lui est nécessaire, et n'appartient pas à son essence.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "Le critère de séparabilité en action. $p$ : le mensonge est essentiellement mauvais. $q$ : aucune circonstance imaginable ne le rendrait bon. L'argument est un *modus tollens*. Si l'on admet qu'une circonstance le rend bon (par exemple mentir pour sauver un innocent), $¬q$ est vrai et $p$ est écarté. Pour la valeur éthique elle-même, voir « Al-Ījī : la raison ne fonde pas la valeur » (morale).",
        },
        { b: "h", t: "Le débat d'al-Ījī : un accident ne subsiste pas sur un accident" },
        {
          b: "p",
          t: "ʿAḍud al-Dīn al-Ījī (mort en 756/1355) est l'un des grands théologiens du kalām tardif ; ses *Mawāqif* et son *Sharḥ Mukhtaṣar* (commentaire de l'abrégé d'Ibn al-Ḥājib) sont les sources de la discussion. Les ashʿarites affirment que ḥusn (le bon) et qubḥ (le mauvais) ne sont pas des propriétés intrinsèques des actes. L'un de leurs arguments, qu'al-Ījī présente comme *ashʿarite en général* sans le prendre pour son argument principal, est ontologique. Il repose sur une affirmation courante dans leur littérature : *al-ʿaraḍ lā yaqūm bi-l-ʿaraḍ*, « l'accident ne subsiste pas par un accident », autrement dit un accident ne peut avoir d'accident (voir Tahānawī, *Kashshāf iṣṭilāḥāt al-funūn*, 2, p. 1175, pour le sens de « accident » ou « sens » *(maʿnā)* en kalām).",
        },
        {
          b: "p",
          t: "Voici la reconstruction en six prémisses et une conclusion, d'après la présentation d'al-Ījī dans le *Sharḥ Mukhtaṣar* (2/50) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**I.** Ḥusn et qubḥ sont *additionnels* à la réalité de l'acte : on peut concevoir l'acte sans concevoir sa valeur.",
            "**II.** Cette valeur additionnelle a une *existence ontologique*, elle n'est pas une pure négation.",
            "**III.** Un sens existentiel additionnel appartient à la catégorie des accidents (*maʿnā*, au sens où l'entend al-Ījī).",
            "**IV.** Les actes humains sont des accidents (prémisse concédée par les adversaires).",
            "**V.** Un accident ne subsiste pas sur un autre accident.",
            "**VI.** Donc ḥusn et qubḥ ne subsistent pas sur les actes.",
            "**Conclusion.** Ḥusn et qubḥ sont additionnels aux actes, non intrinsèques à eux (non inhérents).",
          ],
        },
        {
          b: "argument",
          premisses: ["A(husn)", "∀x(F(x) → A(x))", "∀x∀y((A(x) ∧ S(x, y)) → ¬A(y))"],
          conclusion: "∀x(F(x) → ¬S(husn, x))",
          legende: "Le cœur logique (III, IV, V ⊢ VI). $A(x)$ : x est un accident ; $F(x)$ : x est un acte ; $S(x, y)$ : x subsiste sur y ; la constante $husn$ nomme la valeur positive. Le raisonnement est valide : si la valeur subsistait sur un acte $x$, elle serait un accident subsistant sur un accident (car l'acte en est un), ce que V interdit. Toute la question est donc de savoir si les prémisses sont vraies, et non si la forme est bonne.",
        },
        {
          b: "p",
          t: "Les prémisses I et II sont celles qu'il faut établir. La prémisse I se prouve par l'argument de conception : si la valeur était identique à l'acte, concevoir l'acte reviendrait à concevoir sa valeur, ce qui n'est pas le cas. La prémisse II est plus délicate, et la source la juge condensée ; voici une reconstruction.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le contradictoire de ḥusn est le non-ḥusn (*lā-ḥusn*).",
            "On peut dire de ce qui n'existe pas qu'il est non-ḥusn (un acte inexistant n'est pas bon). Or une propriété existante a pour support un existant : on ne peut donc pas l'attribuer à ce qui n'existe pas.",
            "Le non-ḥusn n'est donc pas une propriété existante : c'est une négation (*ʿadamī*).",
            "Deux contradictoires ne peuvent pas être toutes deux de simples négations : l'une des deux doit poser quelque chose.",
            "Donc ḥusn n'est pas une négation : il a une existence propre.",
          ],
        },
        {
          b: "rem",
          titre: "Où le raisonnement est fragile",
          t: "Le pas 2 suppose que toute propriété positive a besoin d'un support existant, ce qui est la thèse même en discussion dans la prémisse V. Le pas 4 suppose en outre que le contradictoire d'une négation doit être positif, ce que contestent ceux qui font de ḥusn un simple point de vue sur l'acte. La reconstruction ci-dessus est la meilleure qu'on puisse tirer du texte ; le texte original est plus bref encore (*Sharḥ Mukhtaṣar*, 2/50).",
        },
        { b: "h", t: "Les critiques : al-Ījī, al-Jurjānī, al-Āmidī" },
        {
          b: "p",
          t: "La première critique est d'al-Ījī lui-même, qui signale le défaut de l'argument (*Mawāqif*, p. 326 ; Jurjānī, *Sharḥ al-Mawāqif*, 8/211). Si l'on applique la même preuve à la **contingence** (*imkān*) de l'acte, ou à son **occurrence** (*ḥudūth*), on obtient que la contingence n'est pas inhérente à l'acte : l'acte ne serait donc pas contingent par lui-même, ce qui est faux. C'est un argument parallèle (*tu quoque*) : une preuve qui prouve trop est suspecte. Il faut donc que la prémisse II soit fausse ou que son usage soit trompeur : la contingence est bien inhérente à l'acte, et pourtant elle ne s'ajoute pas à lui comme un accident existant. Contingence et occurrence sont des **considérations** (*iʿtibārāt*), non des accidents.",
        },
        {
          b: "p",
          t: "La seconde critique est d'al-Jurjānī (*Sharḥ al-Mawāqif*, 8/212) et attaque la prémisse V : la preuve de l'impossibilité qu'un accident subsiste sur un accident n'a pas été faite. L'objection a du poids : les falāsifa admettent d'ordinaire qu'un accident puisse en porter un autre (la vitesse est dans le mouvement, le mouvement dans le corps, la teinte dans l'étendue). La prémisse V est un dogme d'école avant d'être une conclusion.",
        },
        {
          b: "p",
          t: "Sayf al-Dīn al-Āmidī (mort en 631/1233, *al-Iḥkām fī uṣūl al-aḥkām*, 1, pp. 84-85) défend l'argument. Il refuse de mettre sur le même plan contingence et valeur : contingence et occurrence sont des considérations, ḥusn et qubḥ sont des attributs existentiels. Il ajoute un dilemme, qui rend la prémisse II moins nécessaire.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p ∨ q", "p → r", "q → r"],
          conclusion: "r",
          legende: "Le dilemme d'al-Āmidī. $p$ : la valeur est un accident existant. $q$ : la valeur est une simple considération. $r$ : la valeur n'est pas une propriété intrinsèque de l'acte. Si $p$, elle ne subsiste pas sur l'acte (V) ; si $q$, elle n'est pas une propriété réelle. La forme est un dilemme constructif, donc valide ; la prémisse faible est $q → r$, qui suppose qu'une propriété n'est réelle que si elle existe comme un accident.",
        },
        {
          b: "p",
          t: "Al-Ījī lui-même continue à tenir l'argument pour faible. Sa critique porte sur ce qu'il faut tirer de l'inhérence : être inhérent à une chose n'implique pas être un accident existant en elle. Le point intéresse la métaéthique réaliste : un moraliste peut soutenir que la valeur est une propriété réelle de l'acte (donc en un sens inhérente) sans en faire un accident existant ; l'argument ne l'atteint pas. Pour ce débat, voir « Métaéthique, valeurs et faits » (morale) et « Ḥusn et qubḥ : définitions et trois sens ».",
        },
        { b: "h", t: "Existentiel, considération, état" },
        {
          b: "p",
          t: "Le débat repose sur une distinction qui sert bien au-delà de l'éthique. Un **attribut existentiel** (*ṣifa wujūdiyya*) ajoute une réalité à l'essence : la couleur, la chaleur, la science. Un **attribut de considération** (*ṣifa iʿtibāriyya*) n'ajoute rien de réel : c'est un point de vue de l'esprit sur l'essence, comme le fait d'être « un », « possible », « originé ». Un exemple discuté est la **permanence** (*baqāʾ*) : al-Ashʿarī en fait un attribut existentiel, surajouté à l'essence ; al-Ījī, un attribut de considération, qui n'est que la continuité de l'existence de la chose, et il juge faible la position d'al-Ashʿarī. Dans la *ʿAqīda ʿAḍudiyya*, la note de l'édition indique qu'al-Ījī affirme d'abord l'éternité (*qidam*, *azaliyya*) puis la nécessité.",
        },
        {
          b: "def",
          titre: "ḥāl (état)",
          t: "Le **ḥāl** (« état », pluriel *aḥwāl*) est une notion introduite par le muʿtazilite Abū Hāshim al-Jubbāʾī (mort en 933) : un attribut d'un existant qui n'est lui-même ni existant ni inexistant. Être un corps, être savant, sont des *aḥwāl* : on les attribue à des existants, mais ils ne sont pas des choses qui existent à côté de ces existants. La doctrine est adoptée par al-Bāqillānī (mort en 1013) et, au moins un temps, par al-Juwaynī, puis rejetée par l'ashʿarisme tardif, qui la juge contradictoire : entre être et ne pas être, il n'y a pas de milieu. La question ouvre un autre rapprochement, étudié plus bas avec le troisième genre d'être de Newton.",
        },
        {
          b: "p",
          t: "La **volonté contingente** (celle de la créature) est un bon cas d'étude. Elle peut être comprise comme un attribut **privatif** (l'absence de contrainte), comme un attribut **existentiel** (un accident dans le vivant), ou comme un **ḥāl**. Les ashʿarites et les muʿtazilites s'accordent sur la deuxième réponse : un accident (*maʿnā*) qui ne subsiste pas par lui-même et demande un être vivant pour subsister. Les ashʿarites tardifs affirment que c'est un attribut réel et non un ḥāl. On le démontre comme on démontre l'existence des **akwān** (*kawn*, pluriel *akwān*), les quatre accidents principaux : le mouvement (*ḥaraka*), le repos (*sukūn*), la réunion (*ijtimāʿ*) et la séparation (*iftirāq*) (Jurjānī, *Sharḥ al-Mawāqif*, 5/13). L'argument est celui du changement : quand un corps passe du repos au mouvement, ses atomes restent les mêmes, et pourtant quelque chose est advenu qui rend compte de la différence. Il faut distinguer cette volonté de la volonté divine (voir « Dieu, pouvoir et volonté chez al-Ījī » en philosophie de la nature).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Existentiel (wujūdī)", t: "Il ajoute une réalité à l'essence. Exemples : couleur, chaleur, science. Il subsiste dans un porteur comme accident." },
            { titre: "Considération (iʿtibārī)", t: "Il n'ajoute rien de réel ; c'est un regard de l'esprit sur l'essence. Exemples : unité, contingence, occurrence, permanence (selon al-Ījī)." },
            { titre: "État (ḥāl)", t: "Ni existant ni inexistant ; attribut d'un existant qui n'est pas lui-même une chose. Abū Hāshim, al-Bāqillānī ; rejeté par les ashʿarites tardifs." },
            { titre: "Privatif (salbī)", t: "Il consiste en l'absence de quelque chose. Il ne demande aucun support existant (voir « Le néant et l'anexistence »)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "L'argument ashʿarite : la valeur serait un accident existant ; or les actes sont des accidents ; un accident ne subsiste pas sur un accident ; donc la valeur ne subsiste pas sur l'acte.",
            "La prémisse II (existence de la valeur) est faible : le même raisonnement ruinerait l'inhérence de la contingence (critique d'al-Ījī lui-même) ; la prémisse V (accident sur accident) est contestée par al-Jurjānī.",
            "Al-Āmidī répond par un dilemme : accident existant, donc non subsistant ; ou considération, donc non intrinsèque.",
            "Existentiel (ajoute du réel), considération (point de vue) et ḥāl (ni existant ni inexistant) sont trois statuts d'attributs.",
          ],
        },
      ],
    },
    /* ───────────────────────── 4. Relation ───────────────────────── */
    {
      id: "relation",
      titre: "Relation",
      blocs: [
        {
          b: "p",
          t: "Aristote range la **relation** (*pros ti*, « par rapport à quelque chose ») parmi les dix catégories (*Catégories* 7) : le double et la moitié, le plus grand et le plus petit, le savoir et le su. Une chose relative est ce dont l'être consiste à se dire d'autre chose ou à se rapporter à autre chose. En arabe, on dit **iḍāfa** ou **nisba** (pluriel *nisab*). La relation pose une question difficile : est-elle une réalité de plus dans le monde, ou une manière de dire ? Aristote lui-même la juge la moins « chose » de toutes les catégories (*Métaphysique* N, 1).",
        },
        {
          b: "def",
          titre: "relation (iḍāfa, nisba)",
          t: "Une **relation** est un rapport entre deux termes (les *relata*) qui n'est ni l'un ni l'autre. Elle est **réelle** quand elle tient à la nature des termes et subsiste dans le monde externe ; elle est un **être de raison** (*amr iʿtibārī*) quand elle n'existe que par l'esprit qui compare. Pour Rāzī et pour les ashʿarites en général, la relation est de ce second type : un rapport sans existence propre dans le monde externe. Un **changement de relation** n'est pas un changement du terme : je deviens « à droite de » quelqu'un parce qu'il se déplace, sans que je change.",
        },
        {
          b: "rem",
          titre: "Le changement « de Cambridge »",
          t: "Peter Geach (*God and the Soul*, 1969) appelle changement « de Cambridge » le changement purement relationnel : Socrate devient plus petit que Théétète parce que celui-ci grandit, sans que Socrate ait changé. Un vrai changement modifie les propriétés intrinsèques de la chose ; un changement de Cambridge ne modifie que des relations. L'exemple vient du *Théétète* de Platon (155).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Réalisme fort", t: "La relation est une réalité distincte de ses termes, dans les choses. Avicenne range la relation parmi les accidents réels, quoique du plus faible être." },
            { titre: "Rāzī, ashʿarites", t: "La relation n'a pas d'existence propre dans le monde externe : c'est une considération (iʿtibār). Les choses seules existent." },
            { titre: "Ockham", t: "La relation n'est pas une chose distincte (*Somme de logique*) : il n'y a que les termes, et le mot « relation » sert à parler de leurs rapports." },
            { titre: "Leibniz", t: "Il n'y a pas de dénomination purement extrinsèque (*Primae veritates*) : toute relation se fonde sur des propriétés intrinsèques des termes. Les relations sont idéales." },
            { titre: "Bradley, Russell", t: "Bradley (1893) soutient que les relations sont inintelligibles parce qu'elles engendrent une régression ; Russell défend, au début du XXᵉ siècle, la réalité des relations externes." },
          ],
        },
        { b: "h", t: "La régression de la relation" },
        {
          b: "p",
          t: "Un argument, qu'on appelle depuis Bradley (*Apparence et réalité*, 1893) la régression de la relation, joue des deux côtés. Si une relation est une réalité distincte, elle doit elle-même se rapporter à ses termes, par une seconde relation, puis une troisième, et ainsi de suite. Les péripatéticiens répondent que la relation est relative par elle-même et n'a pas besoin d'une autre relation pour l'être. Rāzī emploie une régression de ce genre à propos du « lieu de la chaleur », que l'on étudie maintenant.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "q → r", "¬r"],
          conclusion: "¬p",
          legende: "L'argument de la régression, en schéma. $p$ : « être le lieu (*maḥall*) de la chaleur » est un attribut positif du corps. $q$ : il faut alors un nouvel attribut positif, « être le lieu de cet attribut ». $r$ : la série des attributs est infinie, et cette régression est vicieuse. La conclusion $¬p$ s'obtient par deux *modus tollens* enchaînés. La prémisse faible est $q → r$, que l'objecteur conteste (voir ci-dessous).",
        },
        {
          b: "p",
          t: "Dans la discussion de la quatrième objection à la preuve de la création du monde (le repos n'est pas un existant positif), un objecteur prend un corps d'abord froid, puis chaud. Avant, il n'était pas le **lieu** (*maḥall*, locus) de la chaleur ; après, il l'est. Il y a donc un changement. Mais, dit-il, être le lieu de la chaleur n'est pas un attribut positif : sinon il faudrait, en plus de la chaleur, un second attribut (être le lieu de cet attribut), puis un troisième, et la série serait infinie.",
        },
        {
          b: "p",
          t: "On répond : être le lieu de la chaleur, c'est que la chaleur existe en lui ; il n'y a pas de second attribut, donc pas de régression. À cela, la contre-réponse distingue **l'existence de l'accident en soi** (*wujūd fī nafsihi*) et **l'existence de l'accident pour le corps** (*wujūd li-ghayrihi*, pour un autre). On peut connaître la chaleur et douter qu'elle soit dans ce corps ; si les deux existences étaient la même chose, on connaîtrait et ignorerait la même chose à la fois. Les deux existences sont donc distinctes, et la régression reviendrait. Cette distinction est un classique de la philosophie arabe ; la formule varie d'un auteur à l'autre, et le sens qu'on lui donne ici est celui de la discussion de Rāzī rapportée par la source (pp. 21-22).",
        },
        {
          b: "ex",
          titre: "Connaître l'accident sans savoir où il est",
          t: "Je sais ce qu'est la chaleur ; je ne sais pas si ce morceau de fer en est chauffé. Mon savoir de l'un ne donne pas mon savoir de l'autre. Donc « la chaleur existe » et « la chaleur existe dans ce fer » sont deux choses, et la seconde ajoute quelque chose : un rapport de dépendance.",
        },
        { b: "h", t: "La réponse de Rāzī à la sixième objection : le changement en Dieu" },
        {
          b: "p",
          t: "Rāzī soutient (dans la preuve de l'origine du monde par le repos) que ce qui est éternel et positif ne peut cesser. La sixième objection lui oppose trois cas où de l'éternel semble avoir cessé. (1) Avant la création, Dieu savait que le monde existerait ; une fois le monde existant, cette science (« il existera ») n'est plus vraie telle quelle. (2) Dieu avait de toute éternité la possibilité de créer le monde ; une fois le monde créé, on ne peut plus dire qu'il peut le créer. (3) Une loi (*sharʿ*) abrogée était éternelle et a cessé.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "q → r", "p"],
          conclusion: "r",
          legende: "La réponse de Rāzī, en schéma. $p$ : ce qui cesse dans ces trois cas est une relation. $q$ : une relation n'a pas d'existence réelle dans le monde externe. $r$ : ce qui cesse n'est pas un existant éternel et positif qui cesserait. La forme est une chaîne de *modus ponens*. La force de la réponse est dans $p$ : il faut montrer que la science (« que le monde existera »), la possibilité et la loi sont bien des relations entre l'essence divine et les créatures, ou entre la loi et son objet.",
        },
        {
          b: "p",
          t: "La réponse (source : p. 25-26, avec un renvoi à al-Ḥillī, *Kashf al-murād*) est que tous ces cas sont des **relations** (*iḍāfāt*, *nisab*) sans existence réelle dans le monde externe. Cet outil est général dans la théologie sunnite contre le reproche de changement en Dieu : si, quand le monde apparaît, ce qui change est un rapport (« Dieu *est* désormais le créateur de ce monde »), alors aucune qualité réelle n'a été acquise ou perdue. On le rapproche d'une thèse de Rāzī dans les *Maṭālib* sur la durée : les changements sont dans les relations, non dans l'essence. Le *taʿalluq* (attachement) en donne l'application la plus précise.",
        },
        {
          b: "def",
          titre: "taʿalluq (attachement)",
          t: "La parole divine (*kalām nafsī*, parole intérieure) est un attribut éternel de Dieu. Elle a des **attachements** (*taʿalluqāt*) à des objets contingents : l'ordre « fais ceci » s'attache à l'acte. Les manuels tardifs distinguent le **taʿalluq éternel** (*ṣulūḥī*), par lequel la parole est en soi, de toute éternité, une demande qui vaut pour tout acte à venir, et le **taʿalluq contingent** (*tanjīzī*), qui naît quand l'acte existe et que le sujet est à même de l'accomplir. L'attribut ne change pas : ce qui devient, c'est le rapport de l'attribut à l'objet.",
        },
        {
          b: "rem",
          titre: "Une autre solution : le takwīn",
          t: "Les māturīdites donnent une autre réponse au même problème : ils affirment, outre le pouvoir, un attribut éternel de **création** (*takwīn*), l'effet créé (*mukawwan*) étant seul originé. Les deux solutions évitent le changement en Dieu, la première en niant que le rapport soit un être, la seconde en le distinguant de l'effet.",
        },
        {
          b: "piege",
          titre: "Relation n'est pas fiction",
          t: "Dire que la relation est un être de raison (*iʿtibārī*) ne la réduit pas à une invention : elle a un **fondement dans la chose**. « Père de » est fondé sur le fait qu'un homme en a engendré un autre (voir « Êtres de raison et êtres mentaux » dans « L'être, l'existence et l'essence »). La thèse est que ce fondement ne s'ajoute pas comme un nouvel existant à ses deux termes.",
        },
        { b: "h", t: "Le corrélationnisme : l'être comme relation" },
        {
          b: "p",
          t: "Faut-il inverser l'ordre et faire des relations le fond de la réalité ? Octave Hamelin (1856-1907), dans son *Essai sur les éléments principaux de la représentation* (1907), considère le monde comme une synthèse de relations. Le philosophe espagnol Ángel Amor Ruibal (1869-1930), dans *Los problemas fundamentales de la filosofía y del dogma* (1914-1936), en tire une doctrine générale, la **corrélation** : l'être est relation, et toute chose existe dans la corrélation avec les autres, comme la goutte dans l'océan. Le substantialisme (le monde est fait de substances qui ont des relations) s'oppose ainsi au **relationnisme** (le monde est fait de relations dont les substances sont des nœuds), proche de Leibniz et de la métaphysique du processus de Whitehead (*Procès et réalité*, 1929). L'auteur du lexique qui rapporte cette doctrine y voit aussi l'aséité et l'abaléité comme deux faces d'une même relation : voir « Aséité et abaléité » dans « Nécessaire, possible, cause et Dieu comme Être nécessaire ».",
        },
        {
          b: "piege",
          titre: "Corrélationnisme : deux sens à ne pas confondre",
          t: "Le même mot désigne chez Quentin Meillassoux (*Après la finitude*, 2006) l'idée qu'on n'accède jamais qu'à la corrélation entre la pensée et l'être, jamais à l'un sans l'autre : une thèse sur la connaissance, qu'il critique. Chez Amor Ruibal, c'est une thèse sur l'être. Les deux n'ont rien en commun que le nom.",
        },
        {
          b: "retenir",
          t: [
            "La relation (*iḍāfa*) est la catégorie dont l'être est le plus faible : Aristote la dit la moins « chose ».",
            "Rāzī et les ashʿarites : pas d'existence propre dans le monde externe ; c'est un être de raison fondé dans les choses.",
            "La réponse à la sixième objection : ce qui change quand le monde apparaît, ce sont des relations (science, possibilité, loi) ; l'essence divine ne change pas.",
            "*Taʿalluq* : l'attachement d'un attribut éternel à un objet ; éternel (*ṣulūḥī*) ou contingent (*tanjīzī*).",
            "Relation et régression : Bradley (1893) ; distinction entre existence en soi et existence pour un autre dans la discussion de Rāzī.",
          ],
        },
      ],
    },
    /* ───────────────────────── 5. Matière, forme, hylémorphisme ───────────────────────── */
    {
      id: "matiere-forme",
      titre: "Matière, forme, hylémorphisme",
      blocs: [
        {
          b: "def",
          titre: "hylé, matière",
          t: [
            "**Hylé** (grec *hylē*, d'abord « bois, forêt », puis « matière ») : chez Aristote, le substrat indéterminé qui reçoit la forme (*morphē*, *eidos*). En arabe, **ḥayūlā** (emprunt du grec) désigne la matière première chez al-Fārābī et Avicenne ; *ṣūra* est la forme. Une source donne « hilia » comme mot arabe pour la matière : c'est une forme erronée, que l'on corrige en *ḥayūlā*.",
            "**Hylémorphisme** (de *hylē* et *morphē*) : la thèse selon laquelle toute substance corporelle est composée de matière et de forme (Aristote, *Physique* I et II ; *Métaphysique* Z-H ; puis Thomas d'Aquin). Le mot est moderne (XIXᵉ siècle) ; la doctrine est ancienne.",
          ],
        },
        {
          b: "p",
          t: "Le point de départ est le changement (voir le problème du changement dans « Introduction à la métaphysique et son histoire »). Pour qu'un changement soit possible, Aristote demande **trois principes** (*Physique* I, 7) : le **sujet** qui demeure (la matière : le bronze), la **forme** qui est acquise (la figure de la statue), et la **privation** (*sterēsis*) de cette forme avant le changement (le bronze informe). La matière n'est pas la privation : elle est ce qui est privé, et qui peut recevoir. Aristote pense la matière comme inengendrée et incorruptible (*Physique* I, 9) : elle ne naît ni ne périt, elle prend ou perd des formes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Matière (hylē)", t: "Ce dont une chose est faite, ce qui peut recevoir la forme. Aristote : par elle-même, elle n'a ni qualité ni quantité (*Métaphysique* Z, 3). Ce n'est pas un « ceci »." },
            { titre: "Forme (morphē, eidos)", t: "Ce qui fait que la matière est telle chose. Le principe d'organisation et d'unité. La substance au sens principal, pour Aristote (Z, 17)." },
            { titre: "Privation (sterēsis)", t: "L'absence d'une forme que le sujet est apte à recevoir. L'aveugle est privé de la vue ; la pierre n'est pas aveugle, elle n'est pas apte à voir." },
            { titre: "Composé (synolon)", t: "L'ensemble de la matière et de la forme : cette statue de bronze, cet homme. C'est l'objet de la génération et de la corruption." },
          ],
        },
        { b: "h", t: "Matière première et matière seconde" },
        {
          b: "def",
          titre: "matière première, matière seconde",
          t: [
            "La **matière première** (*prōtē hylē*) est la matière entièrement privée de forme, qu'on atteint en pensée en retirant à une chose toutes ses déterminations : pure potentialité, sans existence séparée. La **matière seconde**, ou prochaine (*Métaphysique* H, 4), est une matière déjà formée, qui peut servir de matière à un nouveau composé : le bronze est la matière de la statue, mais il est lui-même un composé de matière et de forme (un alliage a une forme), et la matière prochaine du bronze est plus fruste.",
            "L'exemple du lit éclaire la hiérarchie : le lit est fait de bois, le bois d'arbre, l'arbre de matière organique, et ainsi de suite jusqu'à une matière sans forme qu'on ne rencontre jamais seule.",
          ],
        },
        {
          b: "p",
          t: "Un autre lexique (Alphonse, *Pour une métascience*) étend la notion : la matière peut être **physique** (il la place dans l'« exocosme »), **psychique** (le « mésocosme ») ou **spirituelle** (l'« endocosme »). La *hylè primordiale* y désigne le pur contenu amorphe et malléable, d'où naît la composition hylémorphique. Le sens que l'auteur donne à *ḥayūlā* (le « pur ex-sisté sans être ») est son néologisme et ne se rattache pas à al-Fārābī ni à Avicenne. L'idée d'une matière spirituelle a pourtant un ancêtre médiéval : Ibn Gabirol (Avicebron, mort vers 1058, *Fons vitae*) soutient l'hylémorphisme **universel**, selon lequel même les êtres spirituels sont composés de matière et de forme. Thomas d'Aquin le rejette : les anges sont des formes pures.",
        },
        { b: "h", t: "Vocabulaire de la forme : amorphe, isomorphe, anamorphose" },
        {
          b: "liste",
          items: [
            "**Amorphe** (grec *a-*, « sans », *morphē*, « forme ») : sans forme déterminée. L'**amorphie** est l'état de ce qui n'a pas de forme.",
            "**Isomorphe** (*isos*, « égal ») : qui a la même forme. En logique du premier ordre, deux structures isomorphes satisfont les mêmes énoncés (voir « Théories et modèles »).",
            "**Anamorphose** (*ana-*, « de nouveau, en retour ») : transformation d'une forme par une déformation réglée qui ne se corrige que sous un angle ou à l'aide d'un instrument. Un lexique contemporain parle de *métamorphie* pour le changement de forme en général (*metamorphosis*).",
          ],
        },
        { b: "h", t: "L'argument d'Avicenne et la réponse atomiste" },
        {
          b: "p",
          t: "Pourquoi poser une matière première ? Les falāsifa ont un argument en schéma, que l'on rattache à Avicenne (*Shifāʾ*, Physique et Métaphysique) : un corps est continu, et pourtant il peut être divisé ; la divisibilité est une puissance, qui doit avoir un sujet persistant avant et après la division. Il faut donc un principe qui soit en puissance de division : la **matière** ; et un principe qui fait que cette étendue continue est un corps : la **forme de corporéité** (*ṣūrat al-jismiyya*). Le corps est composé de l'un et de l'autre.",
        },
        {
          b: "p",
          t: "Les mutakallimūn répondent par l'**atomisme** : le corps n'est pas un continu, c'est un agrégat d'atomes. Il n'y a pas de matière première ni de forme de corporéité, seulement des substances et des accidents. Le débat porte à son tour sur un enjeu théologique. Si la matière première est ingénérable et éternelle, comme le dit Aristote, quelque chose existe avec Dieu de toute éternité, et la création n'est que l'imposition de formes (voir le *Timée* de Platon, où le démiurge façonne une réalité préexistante). Les mutakallimūn rejettent cette conséquence au nom de la création du monde, et Maïmonide en rend compte dans le *Guide des égarés* (II, 13 et suivants). Le débat est repris dans « Création du monde : ḥudūth et qidam » (philosophie de la nature) ; les parties formelles et matérielles d'un tout sont étudiées dans « Identité, individuation, universaux, parties et touts ».",
        },
        {
          b: "histoire",
          titre: "Le sort de l'hylémorphisme",
          t: "La science moderne naissante rejette les formes substantielles comme des « qualités occultes » : Descartes explique la nature par l'étendue et le mouvement. La moquerie de Molière (la « vertu dormitive » de l'opium, *Le Malade imaginaire*, 1673) vise cette explication par des formes. Mais l'hylémorphisme revient dans la métaphysique contemporaine : Kit Fine (« Things and Their Parts », 1999) et Kathrin Koslicki (*The Structure of Objects*, 2008) défendent une composition où la forme est un constituant propre de l'objet, qui explique qu'un tas de briques ne soit pas une maison.",
        },
        {
          b: "retenir",
          t: [
            "Changement : un sujet (matière), une forme acquise, une privation de cette forme (*Physique* I, 7).",
            "Matière première : sans aucune forme, pure potentialité, jamais donnée seule ; matière seconde : déjà formée, matière d'un nouveau composé.",
            "*Ḥayūlā* est l'arabe de *hylē* (et non « hilia »).",
            "Avicenne : le corps continu se compose de matière et de forme de corporéité ; le kalām : le corps est un agrégat d'atomes.",
            "Enjeu théologique : une matière éternelle limiterait la création ; les mutakallimūn la rejettent.",
          ],
        },
      ],
    },
    /* ───────────────────────── 6. Puissance et acte ───────────────────────── */
    {
      id: "puissance-acte",
      titre: "Puissance et acte",
      blocs: [
        {
          b: "p",
          t: "Le couple **puissance-acte** est l'instrument qui permet à Aristote de répondre à Parménide : le changement ne vient pas du non-être pur, mais de ce qui n'est pas *encore* quelque chose et peut le devenir (voir « Introduction à la métaphysique et son histoire »). On en donne ici le vocabulaire exact et l'usage.",
        },
        {
          b: "def",
          titre: "puissance, acte, entéléchie",
          t: [
            "**Puissance** (*dynamis*, arabe *quwwa*) : capacité d'être autre chose ou de produire un changement, soit dans une autre chose, soit en soi-même en tant qu'autre (*Métaphysique* Θ, 1). La puissance est **active** (la capacité d'agir : le médecin) ou **passive** (la capacité de subir : le bois qui brûle).",
            "**Acte** (*energeia*, arabe *fiʿl*) : la réalisation, l'être en plein exercice. L'*energeia* est l'activité ; l'**entéléchie** (*entelecheia*, de *en telei echein*, « avoir sa fin en soi ») est la réalisation achevée, la perfection accomplie. Aristote emploie souvent les deux mots comme équivalents.",
          ],
        },
        {
          b: "ex",
          titre: "Le marbre et le gland",
          t: "Un bloc de marbre est une statue en puissance : la matière peut recevoir la figure (Aristote parle d'un Hermès « dans le bois », Θ, 6). L'exemple scolaire du gland, qui est un chêne en puissance, précise la leçon : le gland n'est chêne en puissance que dans des conditions (un sol, un climat). Aristote note que la graine n'est pas encore en puissance un homme, car il lui faut d'abord être déposée dans un autre être (Θ, 7).",
        },
        {
          b: "p",
          t: "Aristote ne définit pas puissance et acte, qui sont premiers : il les montre par **analogie** (Θ, 6) : l'acte est à la puissance comme celui qui bâtit est à celui qui sait bâtir, comme celui qui veille est à celui qui dort, comme ce qui est façonné est à la matière. Il établit aussi la **priorité de l'acte** (Θ, 8) : dans la définition (on ne définit la puissance que par son acte), dans le temps (la graine vient du chêne, avant le chêne vient de la graine), et dans la substance (la forme achevée est la fin vers laquelle tend la matière).",
        },
        {
          b: "histoire",
          titre: "Contre les mégariques",
          t: "Pour les mégariques, une chose n'a de puissance que quand elle agit : celui qui ne bâtit pas ne peut pas bâtir. Aristote réfute cette thèse (Θ, 3) : on n'aurait alors plus d'architecte quand il dort, et l'on devrait apprendre son métier à chaque réveil. On en rapprochera, sans qu'ils s'en réclament, la thèse ashʿarite sur le pouvoir humain (voir la section « Éphémérité des accidents (kalām) »).",
        },
        {
          b: "p",
          t: "Un principe d'importance est que ce qui passe de la puissance à l'acte est mis en acte par un être déjà en acte (Aristote, *Métaphysique* Θ, 8 ; Thomas d'Aquin, *Somme théologique* I, q. 2, a. 3, première voie). C'est un principe de causalité, utilisé pour arrêter la régression des moteurs : l'infini des moteurs mus ne suffit pas à rendre compte du mouvement. La régression elle-même est étudiée dans « Nécessaire, possible, cause et Dieu comme Être nécessaire ».",
        },
        { b: "h", t: "Première actualité, seconde actualité" },
        {
          b: "p",
          t: "Le *De anima* (II, 5, 417a21-b2) distingue trois états à propos du savoir. Tout homme a la **puissance** de savoir la géométrie (il est capable d'apprendre). Celui qui la connaît mais ne s'en sert pas, par exemple parce qu'il dort, est en **première actualité** (*hexis*, l'état acquis : la disposition). Celui qui l'exerce en ce moment est en **seconde actualité** (l'exercice). Le même De anima (II, 1, 412a27) définit l'âme comme l'entéléchie première d'un corps naturel qui a la vie en puissance : le principe qui fait que ce corps est vivant, même quand il dort.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Pur potentiel", t: "Le petit enfant par rapport à la géométrie : aucune disposition, seulement l'aptitude à en acquérir." },
            { titre: "Première actualité", t: "Le géomètre qui dort : il possède le savoir (*hexis*) mais ne l'exerce pas. C'est un acte par rapport à l'enfant, une puissance par rapport à la démonstration en cours." },
            { titre: "Seconde actualité", t: "Le géomètre qui démontre : l'exercice du savoir. C'est l'acte au sens plein (*energeia*)." },
          ],
        },
        {
          b: "p",
          t: "Cette échelle éclaire un lexique contemporain, qui distingue **anactif** et **inactif**. L'*anactif* est privé de potentialité : il n'a même pas la capacité d'agir. L'*inactif* est capable d'activité mais sans activité. C'est l'écart entre l'absence d'une aptitude (la pierre ne peut pas voir : elle n'est pas privée de la vue) et l'absence d'exercice d'une aptitude existante (le géomètre endormi). Le même lexique forge d'autres mots (*antactant*, pour ce qui s'oppose à l'action ; *adaction*, l'action de contraindre) que l'on ne retient pas hors de son vocabulaire.",
        },
        {
          b: "p",
          t: "Le même lexique distingue le **potentialisé** (la capacité interne de réalisation, un pouvoir « endocosmique ») de la **puissance environnementale** (la condition extérieure qui décide de la réalisation) : le gland a en lui la capacité d'être un chêne, mais sa réalisation dépend du sol et du climat. On rapproche cela de la condition d'Aristote (Θ, 7) : une chose est en puissance quand rien d'extérieur ne l'empêche. Le même auteur appelle **activilogie** la science des activités, avec l'opposition de l'être stable (Parménide) et du devenir (Héraclite) ; agir y est convertir de l'énergie en surcroît d'être (**réalisation**), ou la restituer à l'état de puissance (**déréalisation**). C'est un néologisme de l'auteur, qui reprend en langage énergétique l'opposition de l'acte et de la puissance.",
        },
        { b: "h", t: "L'entéléchie et l'argument de l'organisation" },
        {
          b: "p",
          t: "Chez Aristote, l'entéléchie est immanente : c'est la forme accomplie de la chose, non une force extérieure qui la tirerait. Leibniz appelle entéléchies les monades. Hans Driesch (1867-1941) en fait, dans *Philosophie des Organischen* (1909), un facteur vital irréductible à la physique et à la chimie : c'est le **néovitalisme**. Un lexique contemporain (Alphonse) range l'entéléchie comme énergie « proactive » de l'esprit, qui tire les individuations vers leur achèvement, par opposition à l'énergie « réactive » des formations matérielles. Il l'appuie sur l'idée que l'acte réalisateur produit de l'être dans le non-être, qu'il attribue à Aristote : c'est une formule de l'auteur, non un énoncé d'Aristote.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un milieu livré au hasard, laissé à lui-même, n'augmente pas son niveau d'organisation.",
            "Or le niveau d'organisation augmente dans le monde (apparition de la vie, de l'esprit, des œuvres).",
            "Donc il existe un principe qui n'est pas réactif : un principe entéléchique, qui tire le monde vers l'achèvement.",
          ],
        },
        {
          b: "p",
          t: "L'argument est discutable à chaque pas. Pour 1, les thermodynamiciens répondent que, dans un **système ouvert**, traversé par un flux d'énergie, l'organisation locale peut croître (les structures dissipatives d'Ilya Prigogine, prix Nobel de chimie en 1977). Pour 3, la **sélection naturelle** (Darwin, 1859) explique un type d'adaptation sans recourir à un principe de finalité. Enfin l'analogie de l'acteur et de l'auteur, que le lexique associe à l'entéléchie (l'« actorialité » d'un acteur suppose un auteur dont l'existence se prouve indépendamment), est un **argument de dessein**. Pour le théologien musulman, il rejoint le *dalīl al-ʿināya* (preuve par la providence) d'Averroès ; mais le point est ailleurs : l'entéléchie d'Aristote est *dans* le vivant, et l'auteur est *hors* de lui. Passer de l'une à l'autre est un saut, et non une inférence immédiate. Pour la finalité et le dessein, voir « Finalité, ordre du monde et théodicée » (philosophie de la nature).",
        },
        {
          b: "rem",
          titre: "Deux thèses d'un même lexique, à signaler comme telles",
          t: "Le lexique contemporain avance deux idées que l'on peut mentionner pour compléter le tableau. (1) Le niveau du **devenant** (ce qui est en train de devenir) se distingue du niveau de l'**étant** (ce qui est constitué) : les événements qui assurent le passage de l'un à l'autre seraient d'une autre nature que ceux qui s'appliquent aux états en devenir, comme on passe des « performances » aux « compétences » par l'épuisement des potentialités de perfectionnement. (2) Deux niveaux de transformation se distingueraient : la transformation du **substrat** impersonnel (la substance, malléable) et la **génération** par dissémination d'étants depuis les essences, qui relève du personnel et de la création de l'esprit. Ces formules sont des thèses personnelles, non des positions de la tradition ; elles reprennent, en langage propre, l'opposition aristotélicienne de la matière malléable et de la forme qui crée.",
        },
        {
          b: "retenir",
          t: [
            "Puissance : capacité d'être autre chose ou d'agir ; acte : réalisation ; entéléchie : réalisation achevée (*en telei echein*).",
            "Aristote montre puissance et acte par analogie ; l'acte est premier par la définition, le temps et la substance (Θ, 8).",
            "Trois états : pur potentiel, première actualité (le savoir possédé), seconde actualité (l'exercice). *Anactif* : sans capacité ; *inactif* : capacité sans exercice.",
            "Ce qui passe de la puissance à l'acte est mis en acte par un être déjà en acte.",
            "L'entéléchie d'Aristote est immanente à la chose ; l'argument de l'organisation prête à des objections (systèmes ouverts, sélection naturelle) et ne mène à un auteur extérieur que par un saut.",
          ],
        },
      ],
    },
    /* ───────────────────────── 7. Étendue et mode d'exister ───────────────────────── */
    {
      id: "etendue",
      titre: "Étendue et mode d'exister",
      blocs: [
        {
          b: "p",
          t: "L'étendue est-elle une substance, un accident, ou ni l'un ni l'autre ? La division classique de l'être en substances et accidents semble épuiser les possibilités ; l'espace la met à l'épreuve. Trois grandes réponses se succèdent à l'âge classique : celle de Descartes, celle de Newton, celle de Leibniz.",
        },
        { b: "h", t: "Descartes : l'étendue est la substance corporelle" },
        {
          b: "p",
          t: "Pour Descartes (*Méditations*, 1641 ; *Principes de la philosophie*, 1644), il y a deux substances créées : la **pensée** (*res cogitans*) et l'**étendue** (*res extensa*). Chacune a un **attribut principal**, qui constitue son essence (*Principes* I, 53) : *penser* pour la première, l'*extension en longueur, largeur et profondeur* pour la seconde. Les **modes** sont les manières d'être de la substance : la figure et le mouvement pour le corps, l'imagination et la volonté pour l'esprit. Une pierre a pour attribut principal l'étendue, pour modes sa figure et son mouvement. La substance pensante n'a aucune étendue ; la substance étendue ne pense pas. L'espace est identifié à la matière étendue : il n'y a pas de vide (*Principes* II, 16). Le dualisme et son devenir sont étudiés dans « Âme, corps et dualisme » (philosophie de l'esprit).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Substance", t: "Ce qui existe de façon à n'avoir besoin que de soi (et de Dieu). Ici : la chose pensante ; la chose étendue." },
            { titre: "Attribut principal", t: "Ce qui constitue l'essence de la substance et que tout le reste suppose. Penser pour l'esprit, être étendu pour le corps." },
            { titre: "Mode", t: "Une manière d'être de la substance, qui la suppose : figure, mouvement, repos pour le corps ; volonté, affirmation, sensation pour l'esprit." },
          ],
        },
        { b: "h", t: "Newton : ni substance ni accident" },
        {
          b: "p",
          t: "Dans un texte de jeunesse non publié de son vivant, dit *De gravitatione* (publié au XXᵉ siècle), Newton refuse l'identification cartésienne. Selon le cours de H. Regnauld (master 1), l'espace newtonien est **infini**, **infiniment divisible** en parties immobiles, **éternel** et **immuable** ; il est une « affection de l'être en tant qu'être ». Il est le cadre de toute existence : Dieu est partout, les esprits créés sont quelque part, le corps est dans l'espace qu'il remplit, et ce qui n'est ni partout ni quelque part n'a pas d'être. Mais l'espace n'a aucun pouvoir d'action : il est condition de l'ontologie et n'est cause de rien. La question que le cours pose est de savoir comment une condition non active peut conditionner l'être.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "L'argument de Newton contre l'espace-accident. $p$ : l'espace est un accident (il suppose un corps qui le porte). $q$ : si l'on ôte tous les corps, l'espace disparaît. Newton propose une expérience de pensée : si Dieu anéantissait un corps, l'espace qu'il occupait demeurerait, ce que le raisonnement suppose ($¬q$). *Modus tollens* : l'espace n'est pas un accident. Reste à montrer qu'il n'est pas non plus substance ; Newton y voit un effet « émanatif » de Dieu, qui ne subsiste pas par soi.",
        },
        {
          b: "p",
          t: "Newton écrit donc que l'étendue a un **mode d'exister propre**, qui n'appartient ni aux substances ni aux accidents (source, p. 123). Certains commentateurs, dont Louis Althusser selon le cours de Regnauld, y voient l'acte de naissance d'un nouveau concept et la mise en cause de la logique médiévale, qui n'admettait que la substance et l'accident. La *Scholie générale* des *Principia* (2ᵉ éd., 1713) précise le rapport de Dieu à l'espace : Dieu n'est ni la durée ni l'espace, mais il dure et il est présent partout, non par sa puissance seule, mais par sa substance. La formule de l'espace comme « sensorium » de Dieu, dans l'*Optique* (traduction latine de 1706 puis éditions anglaises), a été vivement contestée par Leibniz dans sa correspondance avec Clarke (1715-1716).",
        },
        {
          b: "rem",
          titre: "Un rapprochement avec la tradition islamique",
          t: "L'idée d'un Dieu « partout » dans l'espace est rejetée par le **tanzīh** (la transcendance) des sunnites : Dieu n'est pas dans un lieu et rien ne lui ressemble ; voir « Immanence et transcendance » dans « Nécessaire, possible, cause et Dieu comme Être nécessaire », où le verset 42:11 est cité avec sa traduction. Pour être juste envers Newton, il faut noter qu'il dit lui-même que Dieu n'*est* pas l'espace, qu'il en est le fondateur et non le contenu. Les mutakallimūn ont leur propre débat sur l'étendue : la théorie du lieu de Rāzī (surface ou extension) est exposée dans « Le lieu selon Rāzī : les théories et leur défense » (philosophie de la nature).",
        },
        {
          b: "def",
          titre: "mode d'exister propre",
          t: "On parle d'un **troisième genre d'être** quand une réalité ne se range ni parmi les substances ni parmi les accidents. L'espace de Newton est un cas. Le **ḥāl** (voir la section « L'accident et le débat d'al-Ījī »), qui n'est ni existant ni inexistant, en est un autre, d'une espèce différente : l'un concerne un statut d'existence, l'autre un mode d'inhérence. On ne dit pas qu'ils sont la même thèse, mais qu'ils procèdent du même doute : la division à deux branches (substance ou accident) est-elle exhaustive ?",
        },
        { b: "h", t: "Leibniz : l'espace comme relation" },
        {
          b: "p",
          t: "Pour Leibniz, l'espace n'est pas une chose : c'est l'**ordre des coexistants**, un système de relations (voir la section « Relation »). Sans corps, il n'y aurait pas d'espace, mais seulement la possibilité de relations. Il s'oppose ainsi à Newton sur deux points : l'espace n'est pas un être absolu, et Dieu n'a pas besoin d'un « organe » pour percevoir. Kant fera de l'espace une forme de l'intuition sensible (*Critique de la raison pure*, 1781). L'histoire de ces positions, avec leurs enjeux physiques, est dans « Du cosmos médiéval à Newton et Leibniz » (philosophie de la nature).",
        },
        { b: "h", t: "Réel, concret, matériel, existant" },
        {
          b: "p",
          t: "Newton admet aussi des figures géométriques qui préexistent « insensiblement » dans l'espace : le dessin matériel d'une figure n'est pas sa production, mais sa représentation corporelle. C'est un platonisme géométrique (voir « Les sources du savoir : perception, raison, a priori et innéité » en théorie de la connaissance). Il faut aussi noter que Spinoza avait déclaré les idées justes réelles et non concrètes, tandis que Newton admet des causes physiques réelles à conséquences non matérielles. Cela appelle quatre mots à ne pas mêler.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Existant", t: "Ce qui est (voir « L'être, l'existence et l'essence »). Le mot le plus large : une idée, un nombre, un corps existent, chacun à sa manière." },
            { titre: "Réel", t: "Ce qui ne dépend pas de la pensée qui le considère. Une idée juste peut être réelle sans être un objet de la nature." },
            { titre: "Concret", t: "Ce qui est un individu déterminé, ici et maintenant : cette pierre, et non la pierre en général." },
            { titre: "Matériel", t: "Ce qui est fait de matière. Une puissance, un espace, une idée peuvent être réels et non matériels." },
          ],
        },
        { b: "h", t: "Un continuum absolu ? Une thèse à situer" },
        {
          b: "p",
          t: "Un lexique contemporain (Alphonse) soutient qu'à côté du monde fini des individuations, borné, relatif et variable (le **bornable**), existe un **continuum de plénitude *in extenso*** absolu, infini et invariant, auquel on ne peut rien ajouter ni retirer. La thèse est celle de l'auteur. On la rapproche de l'acte pur d'Aristote, immuable, opposé aux êtres en devenir, et de la distinction d'Avicenne entre le **nécessaire par soi** (*wājib al-wujūd*) et le **possible** (*mumkin*) : voir « Nécessaire, possible, impossible » et « Infini et indéfini » dans le chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire ». Pour l'étendue, elle rappelle la place de l'espace chez Newton : un cadre immuable, qui conditionne sans agir.",
        },
        {
          b: "retenir",
          t: [
            "Descartes : substance étendue, attribut principal l'extension, modes la figure et le mouvement ; l'espace s'identifie à la matière, sans vide.",
            "Newton : espace absolu, infini, éternel, immuable ; ni substance ni accident, mais « affection de l'être en tant qu'être » ; il conditionne l'être sans agir.",
            "Le tanzīh sunnite exclut que Dieu soit dans un lieu ; Newton dit pourtant que Dieu n'est pas l'espace.",
            "Leibniz : l'espace est l'ordre des coexistants, une relation ; Kant : une forme de l'intuition.",
            "Réel, concret, matériel, existant : quatre notions voisines.",
          ],
        },
      ],
    },
    /* ───────────────────────── 8. Éphémérité des accidents (kalām) ───────────────────────── */
    {
      id: "ephemerite",
      titre: "Éphémérité des accidents (kalām)",
      blocs: [
        {
          b: "p",
          t: "Les accidents durent-ils ? Pour Avicenne et pour Aristote, évidemment : la blancheur de ce mur est restée blanche hier et aujourd'hui. Les ashʿarites soutiennent le contraire : un accident n'existe qu'un instant et ne reste pas deux instants (*al-ʿaraḍ lā yabqā zamānayn*). Ce qui paraît durer est une succession d'accidents semblables, créés l'un après l'autre. La thèse est l'un des piliers de l'ontologie du kalām ; Maïmonide la rapporte parmi les propositions fondamentales des mutakallimūn (*Guide des égarés* I, 73).",
        },
        {
          b: "def",
          titre: "éphémérité des accidents",
          t: "On appelle **éphémérité** (ou caractère transitoire) des accidents la thèse ashʿarite selon laquelle les accidents ne perdurent pas : à chaque instant, Dieu crée de nouveaux accidents, et le même accident ne se prolonge jamais. L'instant d'après, c'est un accident semblable. C'est une doctrine de **renouvellement perpétuel**, qui appelle une conception occasionnaliste de la création : l'accident dépend de Dieu à chaque instant (voir « Causalité naturelle et divine, occasionnalisme » en philosophie de la nature).",
        },
        { b: "h", t: "Le dilemme d'al-Ashʿarī" },
        {
          b: "p",
          t: "Al-Ashʿarī (mort vers 935) démontre l'éphémérité sur le cas du pouvoir (*qudra*) : le pouvoir est un accident, donc il ne dure pas plus d'un instant. Voici son argument, tel que l'expose al-Jurjānī.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si le pouvoir durait, il durerait par soi ou par un attribut qui s'ajoute à lui.",
            "S'il durait par soi, sa durée serait nécessaire : il serait toujours là, et son existence serait nécessaire, contre sa contingence.",
            "S'il durait par un attribut surajouté, cet attribut serait un accident subsistant dans un accident, ce que l'on tient pour impossible.",
            "Donc le pouvoir ne dure pas.",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → (q ∨ r)", "q → ¬t", "t", "r → s", "¬s"],
          conclusion: "¬p",
          legende: "Le dilemme d'al-Ashʿarī. $p$ : le pouvoir dure. $q$ : il dure par soi. $r$ : il dure par un attribut surajouté. $s$ : un accident subsiste sur un accident. $t$ : le pouvoir est contingent. La forme est valide. Les prémisses discutables sont $¬s$ (reprise de l'argument de la section « L'accident et le débat d'al-Ījī », contestée par al-Jurjānī) et la clause qui exclut un troisième cas.",
        },
        {
          b: "rem",
          titre: "Une tension apparente chez al-Ījī",
          t: "Pour al-Ījī, la permanence est une considération (*iʿtibārī*) et non un attribut existentiel (voir « L'accident et le débat d'al-Ījī »). Si la durée n'est pas un accident surajouté, le second cas du dilemme (r) perd sa force. Il n'est pas étonnant qu'al-Ījī, qui suit la conception ashʿarite du pouvoir, ne reprenne pas l'argument tel quel : dans le chapitre des accidents des *Mawāqif* (pp. 101-103), il donne d'autres arguments. La source signale la difficulté sans la résoudre ; on la relève ici sans la trancher.",
        },
        { b: "h", t: "Conséquences : le pouvoir coexiste avec l'acte" },
        {
          b: "p",
          t: "Si le pouvoir est un accident éphémère, il est recréé à chaque instant, et il **coexiste** avec l'acte : il n'est ni avant, ni après. Al-Ījī et son commentateur al-Jurjānī (*Sharḥ al-Mawāqif*, 6/92-95) montrent que le pouvoir ne peut précéder l'acte par une **réduction à l'absurde** (*khulf*) : on suppose le pouvoir existant avant l'acte et attaché à lui à ce moment ; mais attacher le pouvoir à l'acte, c'est faire exister l'acte, de sorte que ce moment, supposé antérieur à l'acte, serait le moment même de l'acte : contradiction. Après l'acte, le pouvoir n'a plus d'office : le faire exister d'une chose déjà existante est impossible.",
        },
        {
          b: "p",
          t: "Le pouvoir qui n'existe qu'avec l'acte rappelle, pour un lecteur d'aujourd'hui, la thèse des mégariques, que réfutait Aristote : on n'a de puissance qu'en acte. Il faut y mettre une nuance. Les ashʿarites ne nient pas la **possibilité** (*imkān*) de l'acte avant qu'il ait lieu ; ils nient seulement qu'un accident de pouvoir subsiste auparavant. La comparaison se fait donc sans que les ashʿarites s'en réclament. Les conséquences pour la responsabilité sont étudiées dans « Al-Ījī : kasb, motif et responsabilité » (philosophie de la nature).",
        },
        {
          b: "p",
          t: "Cette éphémérité se rapproche d'une idée cartésienne : dans la troisième *Méditation* (1641), Descartes soutient que la conservation d'une chose n'est qu'une création continuée : la durée de ma vie se divise en parties indépendantes les unes des autres, et il faut une cause qui me recrée à chaque instant. Malebranche en tirera l'occasionnalisme. La différence est que les ashʿarites appliquent la thèse aux *accidents*, laissant la question de la durée des substances à des débats propres (voir « Identité, individuation, universaux, parties et touts »).",
        },
        {
          b: "histoire",
          titre: "Pourquoi les théologiens y tiennent",
          t: "La thèse est liée à la preuve de l'origine du monde. Dans la méthode ashʿarite, on divise tout ce qui n'est pas Dieu en substances et accidents ; on montre que les accidents sont originés (ils ne durent pas, ils changent) ; on en conclut qu'une substance qui ne peut être sans accidents originés est elle-même originée. L'étude de cette preuve est dans « Nécessaire, possible, cause et Dieu comme Être nécessaire » (section « Preuves d'al-Ījī et de Rāzī »). L'éphémérité est un moyen de cette démonstration ; ses critiques (avicenniens, certains muʿtazilites) en nient les prémisses, mais le mouvement ou le son, par exemple, sont tenus pour transitoires par beaucoup d'autres écoles, y compris les falāsifa.",
        },
        {
          b: "retenir",
          t: [
            "Éphémérité : un accident n'existe pas deux instants (*al-ʿaraḍ lā yabqā zamānayn*) ; ce qui semble durer est une série d'accidents semblables.",
            "Dilemme d'al-Ashʿarī : durée par soi (nécessité, contre la contingence) ou par un attribut (accident dans un accident) ; donc le pouvoir ne dure pas.",
            "Conséquence : le pouvoir existe avec l'acte, ni avant ni après ; démonstration par l'absurde (*khulf*).",
            "Les quatre akwān sont le mouvement, le repos, la réunion et la séparation.",
            "Rapprochements : mégariques (puissance seulement en acte) et création continuée de Descartes ; sans que les ashʿarites s'en réclament.",
          ],
        },
      ],
    },
  ],
  exercices: [
    /* ───────── niveau 1 ───────── */
    {
      id: "e1", niveau: 1, notions: ["hypostase"], type: "qcm",
      question: "Que signifie, à la lettre, le grec *hypostasis* ?",
      options: [
        o("Ce qui se tient dessous", "De *hypo* (« sous ») et *histēmi* (« se tenir ») : support, réalité subsistante.", true),
        o("Ce qui est semblable", "C'est l'idée de *homoios*, non de *hypostasis*."),
        o("Ce qui est le même", "C'est *homos* (« même »), qui entre dans *homoousios*."),
        o("Ce qui apparaît", "C'est plutôt *phainomenon*."),
      ],
    },
    {
      id: "e2", niveau: 1, notions: ["substance"], type: "vraifaux",
      affirmation: "Pour Aristote, la substance première est ce qui n'est ni dit d'un sujet ni dans un sujet.",
      juste: true,
      pourquoi: "C'est la définition des *Catégories* (5, 2a11) : cet homme, ce cheval. Les espèces et les genres sont des substances secondes ; la blancheur est dans un sujet.",
    },
    {
      id: "e3", niveau: 1, notions: ["accident"], type: "qcm",
      question: "Quelle définition de l'accident la tradition retient-elle depuis Porphyre ?",
      options: [
        o("Ce qui peut être présent ou absent sans que le sujet soit corrompu", "C'est la définition de l'*Isagogè* : la présence ou l'absence de l'accident ne détruit pas le sujet.", true),
        o("Ce qui appartient à l'essence de la chose", "C'est le contraire : l'essence est ce qui ne peut manquer sans destruction du sujet."),
        o("Ce qui existe par soi", "C'est la marque de la substance."),
        o("Un événement fâcheux et fortuit", "C'est le sens courant du mot, non le sens philosophique."),
      ],
    },
    {
      id: "e4", niveau: 1, notions: ["etendue", "modernes"], type: "vraifaux",
      affirmation: "Pour Descartes, la *res cogitans* possède une étendue.",
      juste: false,
      pourquoi: "Son attribut principal est penser. L'étendue est l'attribut principal de l'autre substance, la *res extensa*.",
    },
    {
      id: "e5", niveau: 1, notions: ["hylemorphisme"], type: "qcm",
      question: "Quel est le sens premier du grec *hylē* ?",
      options: [
        o("Bois, forêt", "Le mot a d'abord ce sens, puis il désigne la matière dont une chose est faite.", true),
        o("Forme", "La forme se dit *morphē* ou *eidos*."),
        o("Esprit", "L'esprit se dit *nous* ou *pneuma*."),
        o("Lieu", "Le lieu se dit *topos*."),
      ],
    },
    {
      id: "e6", niveau: 1, notions: ["etendue"], type: "vraifaux",
      affirmation: "Pour Newton, l'espace est causalement actif.",
      juste: false,
      pourquoi: "L'espace est la condition de toute existence, mais il n'a aucun pouvoir d'action : c'est ce qui rend la question de l'être conditionné par une condition non active si délicate.",
    },
    {
      id: "e7", niveau: 1, notions: ["puissance-acte"], type: "qcm",
      question: "En quel sens un bloc de marbre est-il une statue ?",
      options: [
        o("En puissance", "Il peut recevoir la figure : la matière est ce qui est apte à recevoir la forme.", true),
        o("En acte", "S'il l'était, la statue serait déjà faite."),
        o("En privation", "La privation est l'absence d'une forme que le sujet est apte à recevoir ; elle n'est pas la puissance de la recevoir."),
        o("En entéléchie", "L'entéléchie est la réalisation achevée, non la simple aptitude."),
      ],
    },
    {
      id: "e8", niveau: 1, notions: ["ephemerite"], type: "vraifaux",
      affirmation: "Selon la thèse ashʿarite de l'éphémérité, un accident dure plusieurs instants.",
      juste: false,
      pourquoi: "La thèse dit le contraire : *al-ʿaraḍ lā yabqā zamānayn*, l'accident ne dure pas deux instants ; ce qui semble durer est une série d'accidents semblables.",
    },
    {
      id: "e9", niveau: 1, notions: ["ephemerite", "accident"], type: "nombre",
      question: "Combien d'accidents principaux (*akwān*) le kalām compte-t-il : mouvement, repos, réunion, séparation ?",
      reponse: 4,
      pourquoi: "Les quatre *akwān* sont le mouvement (*ḥaraka*), le repos (*sukūn*), la réunion (*ijtimāʿ*) et la séparation (*iftirāq*).",
    },
    {
      id: "e10", niveau: 1, notions: ["substance"], type: "nombre",
      question: "Combien de cases obtient-on en croisant « dit d'un sujet » et « dans un sujet » (oui ou non pour chacun) ?",
      reponse: 4,
      pourquoi: "Deux relations à deux valeurs : quatre cases (espèces, accidents individuels, accidents généraux, individus).",
    },
    /* ───────── niveau 2 ───────── */
    {
      id: "e11", niveau: 2, notions: ["argument-iji"], type: "qcm",
      question: "Quelle est la première critique qu'al-Ījī adresse lui-même à l'argument « un accident ne subsiste pas sur un accident » ?",
      options: [
        o("Appliquée à la contingence, la même preuve montrerait qu'elle n'est pas inhérente à l'acte", "C'est l'argument parallèle : la contingence est inhérente à l'acte sans être un accident existant. La preuve prouve trop.", true),
        o("Les actes ne sont pas des accidents", "Al-Ījī traite la prémisse IV comme concédée."),
        o("La valeur n'existe pas", "Ce n'est pas la critique ; il demande si l'existence de la valeur (II) suit de son inhérence."),
        o("L'argument est invalide dans sa forme", "La forme est valide ; ce sont les prémisses qui sont discutées."),
      ],
    },
    {
      id: "e12", niveau: 2, notions: ["argument-iji", "accident"], type: "qcm",
      question: "Quelle prémisse al-Jurjānī attaque-t-il ?",
      options: [
        o("Un accident ne subsiste pas sur un autre accident", "Il dit que la preuve de cette impossibilité n'a pas été faite (*Sharḥ al-Mawāqif*, 8/212).", true),
        o("Les actes humains sont des accidents", "Cette prémisse est concédée."),
        o("La valeur est additionnelle à l'acte", "Ce n'est pas l'objet de sa critique."),
        o("Le contradictoire de ḥusn est le non-ḥusn", "Ce n'est pas la prémisse qu'il attaque."),
      ],
    },
    {
      id: "e13", niveau: 2, notions: ["hypostase"], type: "vraifaux",
      affirmation: "*Homoousios* signifie « de substance semblable ».",
      juste: false,
      pourquoi: "Le mot de Nicée (325) signifie « de même substance » (*homos*, « même »). « De substance semblable » est *homoiousios*, formule des semi-ariens.",
    },
    {
      id: "e14", niveau: 2, notions: ["subsistance", "hypostase"], type: "qcm",
      question: "Dans le vocabulaire de Boèce, à quel mot grec correspond le latin *substantia* ?",
      options: [
        o("*Hypostasis*", "Boèce met en regard *substantia* et *hypostasis* : « se tenir dessous ».", true),
        o("*Ousia*", "Il rend *ousia* par *essentia*."),
        o("*Prosōpon*", "Il le rend par *persona*."),
        o("*Ousiōsis*", "Il le rend par *subsistentia*."),
      ],
    },
    {
      id: "e15", niveau: 2, notions: ["relation"], type: "qcm",
      question: "Socrate devient plus petit que Théétète parce que celui-ci grandit. De quel changement s'agit-il ?",
      options: [
        o("Un changement purement relationnel, dit « de Cambridge »", "Socrate n'a pas changé de propriété intrinsèque ; seule sa relation à Théétète a changé.", true),
        o("Un changement substantiel", "Socrate n'est ni engendré ni corrompu."),
        o("Une altération de Socrate", "Aucune de ses qualités intrinsèques n'a varié."),
        o("Un passage de la puissance à l'acte", "Ce n'est pas la réalisation d'une aptitude de Socrate."),
      ],
    },
    {
      id: "e16", niveau: 2, notions: ["relation"], type: "vraifaux",
      affirmation: "Le « corrélationnisme » d'Amor Ruibal est la thèse de Meillassoux selon laquelle on n'accède jamais qu'à la corrélation entre la pensée et l'être.",
      juste: false,
      pourquoi: "Chez Amor Ruibal, c'est une thèse sur l'être (l'être est relation). Chez Meillassoux (*Après la finitude*, 2006), c'est une thèse sur la connaissance, qu'il critique. Le mot est le même, pas la doctrine.",
    },
    {
      id: "e17", niveau: 2, notions: ["chose"], type: "vraifaux",
      affirmation: "En droit romain, une chose (*res*) peut être sujet de droit.",
      juste: false,
      pourquoi: "Le droit concerne les personnes, les choses et les actions (Gaïus) ; la chose est ce sur quoi s'exerce le droit, non qui en est titulaire.",
    },
    {
      id: "e18", niveau: 2, notions: ["puissance-acte"], type: "qcm",
      question: "Un géomètre qui possède son savoir mais dort est, selon la distinction des deux actualités :",
      options: [
        o("en première actualité", "Il a l'état acquis (*hexis*) sans l'exercer : c'est un acte par rapport à l'enfant, une puissance par rapport à la démonstration.", true),
        o("en seconde actualité", "La seconde actualité est l'exercice, qu'il n'accomplit pas en dormant."),
        o("en pure privation", "Il possède le savoir ; la privation serait l'absence de toute aptitude."),
        o("sans aucune puissance", "Il peut démontrer dès qu'il s'éveille."),
      ],
    },
    {
      id: "e19", niveau: 2, notions: ["accident"], type: "vraifaux",
      affirmation: "Pour Porphyre, la noirceur du corbeau est un accident inséparable.",
      juste: true,
      pourquoi: "C'est son exemple : une propriété que le sujet a toujours mais qui n'entre pas dans sa définition. Elle n'est donc pas une essence, contrairement à ce qu'écrit une source de philosophie du langage.",
    },
    {
      id: "e20", niveau: 2, notions: ["modernes", "substance"], type: "qcm",
      question: "Quelles sont, selon Leibniz, les deux propriétés d'une monade ?",
      options: [
        o("La perception et l'appétition", "La perception représente la multitude dans l'unité ; l'appétition fait passer d'une perception à une autre.", true),
        o("L'étendue et le mouvement", "Ce sont les propriétés du corps cartésien ; la monade n'a pas de parties."),
        o("La pensée et l'étendue", "Ce sont les deux substances de Descartes."),
        o("L'attribut et le mode", "C'est le vocabulaire de Spinoza."),
      ],
    },
    /* ───────── niveau 3 ───────── */
    {
      id: "e21", niveau: 3, notions: ["argument-iji", "accident"], type: "validite",
      consigne: "A(x) : x est un accident ; F(x) : x est un acte ; S(x, y) : x subsiste sur y ; husn : la valeur positive. L'argument est-il valide ?",
      premisses: ["A(husn)", "∀x(F(x) → A(x))", "∀x∀y((A(x) ∧ S(x, y)) → ¬A(y))"],
      conclusion: "∀x(F(x) → ¬S(husn, x))",
    },
    {
      id: "e22", niveau: 3, notions: ["argument-iji"], type: "validite",
      consigne: "Mêmes lettres. On supprime la prémisse « les actes sont des accidents ». La conclusion suit-elle encore ?",
      premisses: ["A(husn)", "∀x∀y((A(x) ∧ S(x, y)) → ¬A(y))"],
      conclusion: "∀x(F(x) → ¬S(husn, x))",
    },
    {
      id: "e23", niveau: 3, notions: ["argument-iji", "existentiel"], type: "validite",
      l: "prop",
      consigne: "p : la valeur est un accident existant ; q : la valeur est une simple considération ; r : la valeur n'est pas intrinsèque à l'acte. Le dilemme d'al-Āmidī est-il valide ?",
      premisses: ["p ∨ q", "p → r", "q → r"],
      conclusion: "r",
    },
    {
      id: "e24", niveau: 3, notions: ["ephemerite"], type: "validite",
      l: "prop",
      consigne: "p : le pouvoir dure ; q : il dure par soi ; r : il dure par un attribut surajouté ; s : un accident subsiste sur un accident ; t : le pouvoir est contingent. Le dilemme d'al-Ashʿarī est-il valide ?",
      premisses: ["p → (q ∨ r)", "q → ¬t", "t", "r → s", "¬s"],
      conclusion: "¬p",
    },
    {
      id: "e25", niveau: 3, notions: ["accident"], type: "validite",
      l: "prop",
      consigne: "p : le mensonge est essentiellement mauvais ; q : aucune circonstance ne le rendrait bon. On raisonne : « si p, alors q ; or q ; donc p. » Est-ce valide ?",
      premisses: ["p → q", "q"],
      conclusion: "p",
    },
    {
      id: "e26", niveau: 3, notions: ["argument-iji", "accident"], type: "formaliser",
      phrase: "Aucun accident ne subsiste sur un accident.",
      dictionnaire: { A: "x est un accident", S: "x subsiste sur y" },
      attendue: "∀x∀y((A(x) ∧ S(x, y)) → ¬A(y))",
    },
    {
      id: "e27", niveau: 3, notions: ["substance", "subsistance"], type: "formaliser",
      phrase: "Toute substance est telle qu'elle n'inhère dans aucun sujet.",
      dictionnaire: { U: "x est une substance", I: "x inhère dans y" },
      attendue: "∀x(U(x) → ¬∃y I(x, y))",
    },
    {
      id: "e28", niveau: 3, notions: ["relation"], type: "qcm",
      question: "Que répond Rāzī à la sixième objection, selon laquelle des choses éternelles et positives auraient cessé (science divine, possibilité, loi abrogée) ?",
      options: [
        o("Ce sont des relations, sans existence réelle dans le monde externe", "Leur cessation n'est donc pas celle d'un existant éternel et positif ; l'essence divine ne change pas.", true),
        o("Ce sont des substances que Dieu a créées", "Il ne les tient pas pour des substances, mais pour des rapports."),
        o("Elles n'ont jamais existé", "Il ne nie pas la science de Dieu ; il en dit la nature relationnelle."),
        o("Dieu change réellement", "C'est la conséquence qu'il veut éviter."),
      ],
    },
    {
      id: "e29", niveau: 3, notions: ["relation", "existentiel"], type: "qcm",
      question: "Pour distinguer l'existence de l'accident en soi de son existence pour le corps, l'argument allégué est :",
      options: [
        o("On peut connaître l'accident tout en doutant qu'il soit dans ce corps", "Si les deux existences étaient identiques, on connaîtrait et on ignorerait la même chose à la fois.", true),
        o("L'accident ne peut jamais exister sans corps", "C'est l'affirmation que la distinction ne cherche pas à établir."),
        o("Tous les accidents sont éternels", "Ce n'est pas en cause."),
        o("Le corps est une substance", "Cela ne dit rien de la différence en question."),
      ],
    },
    {
      id: "e30", niveau: 3, notions: ["hylemorphisme"], type: "qcm",
      question: "Dans un lit de bois, le bois est la matière du lit. Que dire du bois lui-même ?",
      options: [
        o("Il est une matière seconde : un composé de matière et de forme, qui sert de matière à un autre composé", "La matière seconde est déjà formée ; la matière première n'est jamais rencontrée seule.", true),
        o("Il est la matière première", "La matière première est entièrement sans forme."),
        o("Il est la forme du lit", "La forme du lit est sa figure, non le bois."),
        o("Il est la privation du lit", "La privation est l'absence d'une forme, pas une matière."),
      ],
    },
    /* ───────── niveau 4 ───────── */
    {
      id: "e31", niveau: 4, notions: ["etendue"], type: "qcm",
      question: "Pourquoi Newton refuse-t-il de faire de l'espace un accident ?",
      options: [
        o("Parce que l'espace subsisterait si Dieu anéantissait un corps", "Un accident disparaît avec son porteur ; l'espace n'en dépend pas.", true),
        o("Parce que l'espace est causalement actif", "Il n'a aucun pouvoir d'action."),
        o("Parce qu'il n'existe pas", "Newton le tient pour réel."),
        o("Parce que Dieu est dans l'espace comme un corps", "Newton nie que Dieu soit l'espace ou un corps."),
      ],
    },
    {
      id: "e32", niveau: 4, notions: ["existentiel"], type: "vraifaux",
      affirmation: "Pour al-Ījī comme pour al-Ashʿarī, la permanence (*baqāʾ*) est un attribut existentiel.",
      juste: false,
      pourquoi: "Al-Ashʿarī en fait un attribut existentiel surajouté ; al-Ījī un attribut de considération, la simple continuité de l'existence. Il juge faible la position d'al-Ashʿarī.",
    },
    {
      id: "e33", niveau: 4, notions: ["existentiel"], type: "qcm",
      question: "Qu'est-ce qu'un *ḥāl* (état) dans la doctrine d'Abū Hāshim et d'al-Bāqillānī ?",
      options: [
        o("Un attribut d'un existant, qui n'est lui-même ni existant ni inexistant", "Être un corps ou être savant se disent d'existants sans être des choses à côté d'eux.", true),
        o("Un accident qui subsiste sur un accident", "C'est ce que la prémisse V du débat d'al-Ījī exclut."),
        o("Un attribut purement privatif", "Un attribut privatif est l'absence de quelque chose."),
        o("Une substance simple", "Ce serait une monade ou un atome."),
      ],
    },
    {
      id: "e34", niveau: 4, notions: ["puissance-acte"], type: "qcm",
      question: "Quelle objection ruine la prémisse « un milieu livré au hasard n'augmente jamais son organisation » de l'argument de l'entéléchie ?",
      options: [
        o("Dans un système ouvert, parcouru par un flux d'énergie, l'organisation locale peut croître", "Les structures dissipatives de Prigogine en sont l'exemple.", true),
        o("Aristote n'a jamais parlé d'entéléchie", "Il en parle (*De anima* II, 1), et ce n'est pas l'objection."),
        o("L'organisation n'existe pas", "Elle se constate."),
        o("L'entéléchie est une substance", "L'objection ne porte pas sur cela."),
      ],
    },
    {
      id: "e35", niveau: 4, notions: ["ephemerite", "puissance-acte"], type: "qcm",
      question: "Quel rapprochement peut-on faire entre la thèse ashʿarite du pouvoir et la philosophie d'Aristote ?",
      options: [
        o("Elle rappelle la thèse des mégariques, qu'Aristote réfutait : on n'a de puissance qu'en acte", "Les ashʿarites ne s'en réclament pas ; ils ne nient pas pour autant la possibilité de l'acte avant qu'il ait lieu.", true),
        o("Elle est identique à la distinction des deux actualités", "Aristote admet que le savoir possédé existe avant son exercice."),
        o("Elle reprend l'entéléchie", "L'entéléchie est une réalisation achevée, non un pouvoir qui coexiste avec l'acte."),
        o("Elle est la thèse d'Aristote sur la matière", "Cela n'a aucun rapport."),
      ],
    },
    {
      id: "e36", niveau: 4, notions: ["substance"], type: "qcm",
      question: "Pour les mutakallimūn, un corps est-il une substance au sens strict ?",
      options: [
        o("Non : le jawhar est l'atome, et le corps est un composé d'atomes", "Seul l'atome occupe l'espace par soi ; le corps en est un agrégat.", true),
        o("Oui : le corps est la substance première", "C'est la thèse d'Aristote, pour l'individu."),
        o("Oui : le corps est une relation", "Ce n'est pas la thèse du kalām."),
        o("Non : le corps est un accident", "Les accidents subsistent dans les atomes ; le corps n'en est pas un."),
      ],
    },
    {
      id: "e37", niveau: 4, notions: ["hypostase"], type: "qcm",
      question: "Que fait le concile de Nicée (325) pour *ousia* et *hypostasis* ?",
      options: [
        o("Il les emploie encore comme équivalents ; la distinction vient ensuite avec les Cappadociens", "Son texte condamne ceux qui disent que le Fils vient d'une autre hypostase ou d'une autre ousia.", true),
        o("Il formule déjà « une ousia, trois hypostases »", "La formule est cappadocienne, consacrée après Constantinople (381)."),
        o("Il condamne le mot *homoousios*", "C'est le mot qu'il adopte."),
        o("Il ne parle pas de substance", "Il affirme que le Fils est *homoousios* au Père."),
      ],
    },
    /* ───────── niveau 5 ───────── */
    {
      id: "e38", niveau: 5, notions: ["argument-iji", "existentiel"], type: "qcm",
      question: "Pourquoi la critique d'al-Ījī atteint-elle surtout la prémisse II (la valeur existe) ?",
      options: [
        o("Parce que être inhérent à une chose n'implique pas être un accident existant en elle (la contingence est une considération)", "Le raisonnement qui fait de la valeur un accident existant ferait aussi de la contingence un accident, ce qui est absurde.", true),
        o("Parce que les actes ne sont pas des accidents", "La prémisse IV est concédée."),
        o("Parce que la forme de l'argument est invalide", "Elle est valide ; la faiblesse est dans les prémisses."),
        o("Parce que ḥusn est une substance", "Ce n'est pas le point du débat."),
      ],
    },
    {
      id: "e39", niveau: 5, notions: ["argument-iji", "existentiel"], type: "qcm",
      question: "Dans le dilemme d'al-Āmidī (accident existant, ou considération), quelle est la prémisse la plus faible ?",
      options: [
        o("Si la valeur est une considération, elle n'est pas une propriété intrinsèque", "Elle suppose qu'une propriété n'est réelle que comme accident existant ; un réaliste pourrait la refuser (cas de la contingence).", true),
        o("Un accident existant ne subsiste pas sur l'acte", "Ce pas dépend de V, mais c'est le deuxième cas qui est le plus contestable."),
        o("La valeur est soit accident, soit considération", "Les ashʿarites admettent la dichotomie existentiel/considération ; les muʿtazilites pourraient parler de ḥāl."),
        o("Le dilemme est invalide", "Sa forme est un dilemme constructif valide."),
      ],
    },
    {
      id: "e40", niveau: 5, notions: ["chose", "hypostase"], type: "qcm",
      question: "Dans quel énoncé *hypostasie*-t-on, au sens critique du mot ?",
      options: [
        o("« Le Progrès exige que tu partes. »", "Une abstraction est traitée comme un agent qui subsiste et agit.", true),
        o("« Cet homme est fatigué. »", "Il s'agit d'un individu et d'un accident ordinaire."),
        o("« Il y a trois côtés à un triangle. »", "C'est une propriété, non une abstraction hypostasiée."),
        o("« Le bois est la matière du lit. »", "C'est un énoncé sur la matière, sans personnification."),
      ],
    },
  ],
};
