import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const notionsHistoire: Chapitre = {
  id: "notions-histoire",
  titre: "Qu'est-ce que l'identité ? Notions, distinctions et histoire",
  resume:
    "Le chapitre d'entrée du domaine : les trois questions de l'identité (être le même que soi, être le même qu'un autre, rester le même), la distinction de l'identité numérique et de l'identité qualitative, identité, ressemblance, égalité et équivalence, l'identité comme relation, le même et l'autre chez Platon, les sens du « même » chez Aristote, l'histoire du problème d'Héraclite et des stoïciens à Locke, Leibniz, Hume et Kant, puis aux débats du XXe siècle, le vocabulaire arabe (huwiyya, ʿayn, dhāt, ghayr, mithl) et la mêmeté au sens de Ricœur.",
  notions: [
    { id: "questions", nom: "Les trois questions de l'identité et la carte du domaine" },
    { id: "numerique-qualitative", nom: "Identité numérique et identité qualitative" },
    { id: "ressemblance", nom: "Identité, ressemblance, égalité, équivalence" },
    { id: "relation", nom: "L'identité comme relation : propriétés formelles et énigme de la trivialité" },
    { id: "meme-autre", nom: "Le même et l'autre : Platon, le type et l'occurrence" },
    { id: "aristote", nom: "Les sens du « même » chez Aristote" },
    { id: "anciens", nom: "Héraclite, Parménide, les stoïciens" },
    { id: "modernes", nom: "Locke, Leibniz, Hume, Kant" },
    { id: "contemporains", nom: "Les débats du XXe siècle" },
    { id: "arabe", nom: "Le vocabulaire arabe de l'identité" },
    { id: "memete", nom: "La mêmeté (idem) et ses quatre composantes" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "questions",
      titre: "Être le même : trois questions",
      blocs: [
        {
          b: "p",
          t: "Tu reconnais dans la rue un ami que tu n'as pas vu depuis vingt ans : il a vieilli, il a changé d'avis sur presque tout, ses cellules ont été renouvelées plusieurs fois, et pourtant tu dis sans hésiter : « c'est lui ». Un musée expose le navire d'un héros dont toutes les planches ont été remplacées : est-ce encore son navire ? Un peuple traverse les siècles en changeant de langue, de frontières et de lois : est-ce le même peuple ? Le texte du Coran que tu lis dans un exemplaire imprimé hier est-il le même texte que celui que récitaient les Compagnons ? Toutes ces questions emploient un seul petit mot : **le même**. La philosophie de l'identité est l'étude de ce mot, de ce qu'il veut dire et de ce qui rend vrai, dans chaque cas, qu'une chose est la même.",
        },
        {
          b: "p",
          t: "Sous la variété des exemples, on retrouve trois questions distinctes. Il faut les séparer dès le début, car beaucoup de confusions viennent de ce qu'on répond à l'une en croyant répondre à l'autre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Être le même que soi", t: "Qu'est-ce qu'être **une** chose, distincte de toutes les autres ? Toute chose est identique à elle-même et différente de toute autre : la question porte sur la nature de cette relation (est-elle une propriété ? une relation ? est-elle définissable ?) et sur ce qui fait qu'une chose est *celle-ci* (son individualité)." },
            { titre: "2. Être le même qu'un autre", t: "Quand deux noms ou deux descriptions désignent-ils la même chose ? « L'étoile du soir » et « l'étoile du matin » désignent la même planète, Vénus : l'énoncé d'identité est vrai et pourtant il nous apprend quelque chose. C'est la question de l'identité **synchronique** (à un même moment) et des énoncés d'identité." },
            { titre: "3. Rester le même", t: "À quelles conditions une chose qui existe à un moment est-elle la même qu'une chose qui existe à un autre moment, malgré le changement ? C'est la question de l'identité **diachronique** (à travers le temps), ou de la **persistance** : le navire, l'arbre, la personne, la nation." },
          ],
        },
        {
          b: "def",
          titre: "identité synchronique et diachronique",
          t: "L'identité est **synchronique** quand on demande si deux désignations au même moment renvoient à la même chose (ce bureau est-il le bureau du directeur ?). Elle est **diachronique** quand on demande si une chose à un moment est la même qu'une chose à un autre moment (ce vieillard est-il l'enfant de la photographie ?). Les deux questions emploient la même relation d'identité ; seule la seconde fait intervenir le changement.",
        },
        {
          b: "p",
          t: "À ces trois questions s'ajoute une distinction de méthode, qu'on rencontrera dans tous les chapitres : la question **ontologique** (qu'est-ce qui fait que x est le même que y ?) n'est pas la question **épistémique** (comment savons-nous, ou comment reconnaissons-nous, que x est le même que y ?). Les empreintes digitales permettent de reconnaître une personne ; elles ne sont pas ce qui fait qu'elle est la même. Confondre le critère de reconnaissance et le fondement de l'identité est une faute fréquente.",
        },
        {
          b: "h",
          t: "La carte du domaine",
        },
        {
          b: "p",
          t: "Le domaine « Philosophie de l'identité » suit ces questions. Ce chapitre donne les distinctions de base et l'histoire. Viennent ensuite :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "« La logique de l'identité : loi de Leibniz et indiscernables » : la relation d'identité, ses propriétés, la loi de Leibniz et le principe contesté de l'identité des indiscernables.",
            "« Identité, nécessité et référence : de Frege à Kripke » : les énoncés d'identité, leur valeur informative, et la thèse selon laquelle toute identité vraie est nécessaire.",
            "« Identité relative, identité floue et critères d'identité » : la question « le même quoi ? », l'identité relative de Geach, les objets flous.",
            "« Changer et durer : persistance, navire de Thésée et constitution » : le problème du changement et les théories de la persistance.",
            "« Le même et l'autre dans le kalām et la falsafa » : les théories des théologiens et des philosophes de l'islam.",
            "« L'identité personnelle : mémoire, corps, cerveau, animal » et « Parfit : fission, téléportation et ce qui compte » : qu'est-ce qui fait que je suis le même ?",
            "« Le soi : récit, reconnaissance et non-soi » : l'identité au sens du soi, du récit et de la reconnaissance.",
            "« Mort, résurrection et identité : le même ou un semblable ? » : la survie, la résurrection et l'objection de la réplique.",
            "« Identités collectives : groupes, nations, cultures, religions » : l'identité des groupes.",
            "« L'identité des types : mots, textes, œuvres » : l'identité de ce qui existe en plusieurs exemplaires.",
            "« Identité et théologie : unicité, attributs, Trinité » : l'identité dans la question de Dieu.",
          ],
        },
        {
          b: "rem",
          titre: "Ce qui relève de la logique",
          t: "Le signe $=$, ses règles de déduction, les quantificateurs numériques (« au moins deux », « exactement un ») et les descriptions définies sont exposés dans le chapitre « L'identité et le dénombrement » de la logique « Logique des prédicats ». La philosophie de l'identité part de ces acquis et demande ce qu'ils supposent.",
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "numerique-qualitative",
      titre: "Identité numérique et identité qualitative",
      blocs: [
        {
          b: "p",
          t: "Deux ampoules neuves sortent de la même boîte : « elles sont identiques », dit-on. L'étoile du soir et l'étoile du matin : « c'est la même », dit l'astronome. Dans le premier cas, il y a **deux** ampoules qui se ressemblent parfaitement ; dans le second, il n'y a qu'**une** planète désignée de deux façons. La langue emploie le même mot pour deux relations très différentes.",
        },
        {
          b: "def",
          titre: "identité numérique",
          t: "Deux désignations sont **numériquement identiques** quand elles désignent une seule et même chose : il n'y a qu'un objet. « Mark Twain » et « Samuel Clemens » désignent le même écrivain ; « 2 + 2 » et « 4 » le même nombre. C'est l'identité au sens strict, celle que note le signe $=$ : $a = b$ est vrai si et seulement si « a » et « b » nomment le même objet.",
        },
        {
          b: "def",
          titre: "identité qualitative",
          t: "Deux choses sont **qualitativement identiques** quand elles ont les mêmes qualités (même forme, même couleur, même masse…) tout en étant deux. On parle aussi de **ressemblance exacte** ou de **similitude parfaite**. Deux pièces de monnaie frappées par le même coin, deux exemplaires d'un même livre, deux jumeaux qu'on ne distingue pas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Numérique sans qualitative", t: "Une même chose peut changer de qualités : l'arbre qui était un jeune plant est aujourd'hui un grand chêne. Si l'on admet que c'est le même arbre, on a une identité numérique à travers le temps sans identité qualitative. C'est le problème du changement (chapitre « Changer et durer : persistance, navire de Thésée et constitution »)." },
            { titre: "Qualitative sans numérique", t: "Deux choses distinctes peuvent se ressembler parfaitement : deux gouttes d'eau, deux électrons. Peut-il y avoir deux choses exactement semblables en tout, y compris en leurs relations ? C'est la question de l'identité des indiscernables (chapitre « La logique de l'identité : loi de Leibniz et indiscernables »)." },
          ],
        },
        {
          b: "piege",
          titre: "« Il a le même manteau que moi »",
          t: "La phrase est ambiguë. Au sens qualitatif, nous avons deux manteaux du même modèle. Au sens numérique, il porte le manteau qui est le mien, qu'il m'a pris ou que je lui ai prêté. Les deux lectures n'ont pas les mêmes conséquences : dans la seconde, si je retrouve mon manteau dans mon placard, il ne peut pas le porter au même moment. Toujours se demander : une chose ou deux ?",
        },
        {
          b: "p",
          t: "Un test simple distingue les deux : on **compte**. Si l'identité est numérique, il n'y a qu'une chose ; si elle est qualitative, il y en a au moins deux. Une conséquence en découle : l'identité numérique obéit à la **loi de Leibniz** (tout ce qui est vrai de l'un est vrai de l'autre, puisqu'il n'y a qu'un seul objet), alors que l'identité qualitative n'y obéit pas (deux ampoules exactement semblables ne sont pas au même endroit).",
        },
        {
          b: "retenir",
          t: [
            "Identité numérique : une seule chose, plusieurs désignations. C'est l'identité au sens strict, notée $=$.",
            "Identité qualitative : deux choses (ou plus) qui ont les mêmes qualités. C'est une ressemblance.",
            "Test : compter. Une chose ou deux ?",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "ressemblance-relation",
      titre: "Identité, ressemblance, égalité, équivalence ; l'identité comme relation",
      blocs: [
        {
          b: "p",
          t: "Plusieurs relations voisines se confondent facilement avec l'identité. Les distinguer précise ce que l'identité a de propre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ressemblance", t: "Deux choses se ressemblent quand elles partagent certaines qualités. La ressemblance admet des **degrés** (plus ou moins semblable) et dépend d'un **point de vue** (semblables par la couleur, non par la forme). Elle n'est pas transitive : A ressemble à B, B ressemble à C, et pourtant A peut ne pas ressembler à C (une suite de nuances de gris qui va du blanc au noir)." },
            { titre: "Égalité", t: "En mathématiques, « égal » se dit de quantités : deux segments de même longueur sont égaux, deux triangles de même aire sont égaux en aire. L'égalité de deux grandeurs est l'identité de leur **mesure**, non l'identité des choses mesurées : deux segments égaux restent deux segments. Entre deux nombres, en revanche, « 2 + 2 = 4 » est une identité numérique : c'est le même nombre." },
            { titre: "Équivalence", t: "Une relation d'**équivalence** est réflexive, symétrique et transitive : « avoir le même âge que », « être de même couleur que », « être parallèle ou confondu avec ». Elle regroupe les choses en classes. L'identité est la plus fine des relations d'équivalence : chacune de ses classes ne contient qu'un seul objet." },
            { titre: "Identité", t: "L'identité numérique n'admet pas de degrés (on n'est pas « un peu » la même chose), ne dépend d'aucun point de vue, est transitive, et obéit à la loi de Leibniz. C'est ce qui en fait une relation à part." },
          ],
        },
        {
          b: "def",
          titre: "relation d'équivalence",
          t: "Une relation $R$ est une **relation d'équivalence** si elle est **réflexive** (toute chose est en relation avec elle-même), **symétrique** (si $x$ est en relation avec $y$, $y$ l'est avec $x$) et **transitive** (si $x$ l'est avec $y$ et $y$ avec $z$, $x$ l'est avec $z$). Toute équivalence partage son domaine en **classes** disjointes.",
        },
        {
          b: "h",
          t: "L'identité est-elle une relation ?",
        },
        {
          b: "p",
          t: "Grammaticalement, « a est identique à b » a deux termes : on dirait une relation entre deux choses, comme « a est plus grand que b ». Mais si l'énoncé est vrai, il n'y a qu'une chose ; et s'il est faux, la relation ne tient pas. L'identité serait donc une relation que chaque chose n'entretient qu'avec **elle-même**. D'où une énigme ancienne, que Frege et Wittgenstein ont rendue célèbre.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si « a est identique à b » est vrai, il dit d'une chose qu'elle est identique à elle-même. (prémisse)",
            "Dire d'une chose qu'elle est identique à elle-même, c'est ne rien dire (c'est vrai de tout). (prémisse)",
            "Si « a est identique à b » est faux, il dit de deux choses qu'elles sont une seule, ce qui est absurde. (prémisse)",
            "Donc un énoncé d'identité est soit vide, soit absurde. (conclusion apparente)",
          ],
        },
        {
          b: "p",
          t: "La conclusion est fausse : « l'étoile du soir est l'étoile du matin » a été une **découverte** astronomique. Ce qui informe, ce n'est pas que Vénus soit identique à elle-même, c'est que **deux manières de la désigner** désignent la même chose. La solution de Frege (le sens et la dénotation) et les débats qui l'ont suivie sont exposés dans le chapitre « Identité, nécessité et référence : de Frege à Kripke ». Wittgenstein en tire une conclusion plus radicale : le signe d'identité serait superflu dans une langue bien faite (voir « La logique de l'identité : loi de Leibniz et indiscernables »).",
        },
        {
          b: "retenir",
          t: [
            "Ressemblance : degrés, point de vue, non transitive. Égalité : identité de mesure. Équivalence : réflexive, symétrique, transitive.",
            "L'identité est l'équivalence la plus fine ; elle n'a pas de degrés et obéit à la loi de Leibniz.",
            "Énigme : un énoncé d'identité serait vide ou absurde ; il informe pourtant, parce qu'il relie deux désignations.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "meme-autre",
      titre: "Le même et l'autre : Platon ; le type et l'occurrence",
      blocs: [
        {
          b: "p",
          t: "La pensée grecque a très tôt fait du **même** et de l'**autre** deux notions premières. Dans le *Sophiste* (vers 360 av. J.-C.), Platon cherche à comprendre comment on peut dire ce qui n'est pas sans se contredire. Il examine cinq « très grands genres » (*megista genē*) : l'être, le mouvement, le repos, le **même** (*tauton*) et l'**autre** (*thateron*).",
        },
        {
          b: "ex",
          titre: "Le raisonnement du Sophiste",
          t: [
            "Le mouvement **est** (il participe de l'être) ; il est le **même** que lui-même ; il est **autre** que le repos. Il est donc, à la fois, « le même » et « non le même », sans contradiction : le même que lui, autre que le repos.",
            "Platon en tire une conclusion décisive : le « non-être » dont on parle sans absurdité n'est pas le néant, c'est l'**altérité**. Dire « le mouvement n'est pas le repos », c'est dire qu'il est autre que le repos. Le même et l'autre traversent tous les genres : chaque chose est la même qu'elle-même et autre que toutes les autres.",
          ],
        },
        {
          b: "p",
          t: "Cette idée simple (toute chose est identique à soi et différente des autres) n'a jamais été abandonnée. On la retrouve dans les « lois de la pensée » des manuels modernes (voir « La logique de l'identité : loi de Leibniz et indiscernables ») et, sous un autre vocabulaire, chez les théologiens musulmans qui définissent ce qu'est être « autre » (*ghayr*) (voir « Le même et l'autre dans le kalām et la falsafa »).",
        },
        {
          b: "h",
          t: "Le type et l'occurrence",
        },
        {
          b: "p",
          t: "Une autre ambiguïté du mot « même » vient de ce qu'il y a des choses qui existent en **plusieurs exemplaires**. Combien de mots dans « la rose est une rose » ? Cinq, si l'on compte les mots écrits ; quatre, si l'on compte les mots différents (« rose » revient deux fois). Le philosophe américain Charles Sanders Peirce a appelé **type** le mot en général et **occurrence** (*token*) chacun de ses exemplaires.",
        },
        {
          b: "def",
          titre: "type et occurrence",
          t: "Le **type** est ce qui peut avoir plusieurs exemplaires (un mot, une phrase, une symphonie, un modèle de voiture) ; une **occurrence** est un exemplaire particulier, situé dans l'espace et le temps (ce mot imprimé à cette ligne, cette exécution de la symphonie, cette voiture-ci). Deux occurrences d'un même type sont numériquement distinctes : elles sont « le même » au sens où elles sont du même type.",
        },
        {
          b: "p",
          t: "La distinction éclaire beaucoup de débats : quand on demande si « le même texte » a été transmis, on parle du type, non de la feuille de papier. Elle est étudiée en détail dans le chapitre « L'identité des types : mots, textes, œuvres ».",
        },
        {
          b: "retenir",
          t: [
            "Platon (*Sophiste*) : le même et l'autre sont des genres premiers ; le non-être dont on parle est l'altérité.",
            "Toute chose est la même qu'elle-même et autre que toutes les autres.",
            "Type (le mot, l'œuvre) et occurrence (l'exemplaire) : deux occurrences du même type sont numériquement deux.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "aristote",
      titre: "Les sens du « même » chez Aristote",
      blocs: [
        {
          b: "p",
          t: "Aristote est le premier à dresser une liste ordonnée des sens du mot « même ». Il le fait deux fois : dans les *Topiques*, manuel de la discussion réglée, et dans le livre Δ de la *Métaphysique*, qui est un lexique philosophique.",
        },
        {
          b: "def",
          titre: "les trois sens des Topiques (I, 7)",
          t: [
            "Une chose est la même qu'une autre **par le nombre** (*arithmōi*) quand il n'y a qu'une seule chose sous plusieurs noms : « vêtement » et « manteau », si les deux désignent ce même habit ; ou quand une chose est désignée par un nom et par une propriété qui n'appartient qu'à elle.",
            "**Par l'espèce** (*eidei*) quand deux choses appartiennent à la même espèce : un homme et un autre homme.",
            "**Par le genre** (*genei*) quand elles appartiennent au même genre : un homme et un cheval, qui sont tous deux des animaux.",
          ],
        },
        {
          b: "p",
          t: "Aristote ajoute que le sens le plus propre est le premier : c'est surtout de ce qui est un par le nombre qu'on dit qu'il est « le même ». Les deux autres sens disent une **communauté de nature** entre des choses distinctes ; ils sont proches de l'identité qualitative. L'identité par l'espèce et par le genre est la base de la théorie des universaux (voir le chapitre « Identité, individuation, universaux, parties et touts » du domaine « Métaphysique »).",
        },
        {
          b: "h",
          t: "Métaphysique, Δ 9 : le même par accident et par soi",
        },
        {
          b: "p",
          t: "Dans la *Métaphysique* (Δ 9), Aristote distingue d'abord le même **par accident** : « le blanc » et « le musicien » sont le même quand ils sont dits d'un même homme, Coriscos, qui est blanc et musicien ; mais ils ne le sont que parce qu'ils sont réunis dans un même sujet. Puis le même **par soi**, qui se dit en autant de sens que l'**un** : sont les mêmes les choses dont la matière est une (par l'espèce ou par le nombre) et celles dont l'essence est une.",
        },
        {
          b: "def",
          titre: "l'identité comme unité",
          t: "Aristote résume : l'identité est une certaine **unité de l'être**, soit de plusieurs choses, soit d'une seule prise comme plusieurs. Quand on dit qu'une chose est la même qu'elle-même, on la prend comme deux (le sujet et ce qu'on lui compare) pour dire qu'elle est une. Ce lien entre le **même** et l'**un** traverse toute la philosophie antique et médiévale, grecque et arabe : le même, c'est ce qui est un.",
        },
        {
          b: "ex",
          titre: "Un exemple pour fixer les idées",
          t: "Socrate et Platon sont les mêmes par l'espèce (deux hommes). Socrate et le cheval de Socrate sont les mêmes par le genre (deux animaux). Socrate et « le maître de Platon » sont les mêmes par le nombre (un seul homme, deux désignations). « Le blanc » et « le philosophe », dits de Socrate, sont les mêmes par accident.",
        },
        {
          b: "retenir",
          t: [
            "*Topiques* I, 7 : même par le nombre (le sens propre), par l'espèce, par le genre.",
            "*Métaphysique* Δ 9 : même par accident (réunis dans un sujet) et par soi (unité de la matière ou de l'essence).",
            "L'identité est une unité de l'être : le même est ce qui est un.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "anciens",
      titre: "Le fleuve, l'être et l'individu : Héraclite, Parménide, les stoïciens",
      blocs: [
        {
          b: "p",
          t: "Avant Platon et Aristote, deux pensées opposées ont posé le problème de l'identité à travers le changement, qui occupe encore les philosophes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Héraclite (vers 500 av. J.-C.)", t: "Héraclite d'Éphèse insiste sur le flux : « sur ceux qui entrent dans les mêmes fleuves, d'autres et d'autres eaux s'écoulent » (fragment 12, dans la numérotation de Diels et Kranz). La formule « on ne peut pas entrer deux fois dans le même fleuve » est la version que rapporte Platon (*Cratyle*). Le fleuve reste le même alors que ses eaux changent : l'identité d'une chose tiendrait à la permanence d'une forme ou d'un ordre dans le flux, non à celle de sa matière." },
            { titre: "Parménide (début du Ve siècle av. J.-C.)", t: "Parménide d'Élée soutient, dans son poème, que l'être est, que le non-être n'est pas, et que l'être est donc un, immobile, sans naissance ni fin. Le changement supposerait que ce qui est devienne ce qui n'est pas : il est une illusion des sens. Si Parménide a raison, l'identité ne pose aucun problème, puisque rien ne change ; s'il a tort, il faut expliquer comment une chose reste la même en changeant." },
          ],
        },
        {
          b: "p",
          t: "La réponse d'Aristote (une substance qui demeure, des accidents qui changent) est exposée dans le chapitre « Substance, accident, matière et forme » du domaine « Métaphysique » ; les théories contemporaines de la persistance, le navire de Thésée et l'**argument de la croissance** (qui faisait dire à un débiteur, dans une comédie d'Épicharme, qu'il n'était plus celui qui avait emprunté) le sont dans « Changer et durer : persistance, navire de Thésée et constitution ».",
        },
        {
          b: "h",
          t: "Les stoïciens : chaque individu a sa qualité propre",
        },
        {
          b: "p",
          t: "Les stoïciens (Zénon de Citium, Chrysippe, au IIIe siècle av. J.-C.) apportent une thèse qui annonce Leibniz. Chaque individu possède une **qualité propre** (*idiōs poion*, « ce qui est qualifié de façon propre ») qui le distingue de tous les autres et qu'il garde toute sa vie. Il en découle qu'il n'existe pas deux choses absolument semblables : deux cheveux, deux grains de sable, deux œufs diffèrent toujours par quelque trait.",
        },
        {
          b: "ex",
          titre: "La querelle des œufs",
          t: "Cicéron rapporte, dans les *Premiers Académiques*, la discussion entre stoïciens et académiciens : un éleveur de poules de Délos, disait-on, savait reconnaître de quelle poule venait chaque œuf. Les académiciens, sceptiques, s'en servaient pour une autre fin : si deux choses peuvent se ressembler au point qu'on ne les distingue pas, aucune impression ne garantit à coup sûr ce qu'elle représente. Les stoïciens répondaient qu'aucune chose n'est indiscernable d'une autre. On voit ici se croiser la question ontologique (deux choses peuvent-elles être exactement semblables ?) et la question épistémique (peut-on toujours les distinguer ?).",
        },
        {
          b: "retenir",
          t: [
            "Héraclite : le flux ; le fleuve reste le même alors que ses eaux changent.",
            "Parménide : l'être est un et immobile ; le changement est une illusion.",
            "Stoïciens : chaque individu a sa qualité propre ; il n'y a pas deux choses absolument semblables.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "modernes",
      titre: "Les modernes : Locke, Leibniz, Hume, Kant",
      blocs: [
        {
          b: "p",
          t: "Entre le Moyen Âge et le XIXe siècle, le problème de l'identité prend la forme qu'on lui connaît. La question médiévale de l'**individuation** (ce qui fait qu'un individu est *cet* individu : la matière désignée pour Thomas d'Aquin, l'« eccéité » pour Duns Scot) est exposée dans le chapitre « Identité, individuation, universaux, parties et touts » du domaine « Métaphysique ». On retient ici les quatre auteurs qui fixent les termes du débat moderne.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Locke (1694)", t: "Dans le chapitre « De l'identité et de la diversité » de l'*Essai sur l'entendement humain* (livre II, chapitre 27, ajouté à la deuxième édition), John Locke montre que la condition d'identité dépend de la sorte de chose : une masse de matière reste la même si elle garde les mêmes particules, un vivant s'il garde la même vie organisée, une personne si sa conscience s'étend à ses actions passées. Voir « L'identité personnelle : mémoire, corps, cerveau, animal »." },
            { titre: "Leibniz (1686, 1714)", t: "Gottfried Wilhelm Leibniz énonce le principe de l'**identité des indiscernables** : il n'y a pas dans la nature deux êtres parfaitement semblables (*Discours de métaphysique*, § 9 ; *Monadologie*, § 9). Il en donne pour exemple les feuilles d'un jardin, dont aucune n'est exactement semblable à une autre. Voir « La logique de l'identité : loi de Leibniz et indiscernables »." },
            { titre: "Hume (1739)", t: "Dans le *Traité de la nature humaine* (livre I, partie IV, section 6), David Hume soutient que l'identité que nous attribuons aux choses qui changent, et au moi, est une **fiction** de l'imagination : nous prenons pour une seule chose une suite d'objets semblables et liés par la causalité. Voir « L'identité personnelle : mémoire, corps, cerveau, animal »." },
            { titre: "Kant (1781)", t: "Dans la *Critique de la raison pure* (« De l'amphibologie des concepts de la réflexion »), Kant objecte à Leibniz que deux gouttes d'eau identiques par tous leurs concepts restent **deux** du seul fait qu'elles occupent deux lieux de l'espace : la diversité des lieux suffit à la diversité numérique des phénomènes. Il rattache aussi l'identité du moi à l'unité de la conscience qui accompagne toutes nos représentations." },
          ],
        },
        {
          b: "p",
          t: "Ces quatre positions dessinent les grandes options. Pour Leibniz, l'identité numérique se ramène à l'identité qualitative (pas de différence sans différence de qualités). Pour Kant, l'espace suffit à distinguer. Pour Locke, l'identité dépend de la sorte de chose. Pour Hume, l'identité à travers le changement est une projection de l'esprit. On retrouvera chacune de ces options, transformée, au XXe siècle.",
        },
        {
          b: "retenir",
          t: [
            "Locke : la condition d'identité dépend de la sorte de chose (masse, vivant, personne).",
            "Leibniz : pas deux choses parfaitement semblables (identité des indiscernables).",
            "Hume : l'identité à travers le changement est une fiction de l'imagination.",
            "Kant : deux choses semblables en tout restent deux si elles occupent deux lieux.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "contemporains",
      titre: "Le XXe siècle : les grands débats",
      blocs: [
        {
          b: "p",
          t: "La logique moderne, née avec Frege, a donné à la question de l'identité une précision nouvelle ; la métaphysique analytique et la philosophie de l'esprit en ont fait l'un de leurs objets centraux. Voici les auteurs qu'on retrouvera, chacun dans le chapitre qui le traite.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Gottlob Frege", t: "« Sens et dénotation » (1892) : pourquoi « a = b » peut-il nous apprendre quelque chose alors que « a = a » ne nous apprend rien ? Réponse : les deux noms ont la même dénotation mais pas le même sens. Chapitre « Identité, nécessité et référence : de Frege à Kripke »." },
            { titre: "Ludwig Wittgenstein", t: "*Tractatus logico-philosophicus* (1921) : dire de deux choses qu'elles sont identiques est un non-sens, et dire d'une chose qu'elle est identique à elle-même ne dit rien. Chapitre « La logique de l'identité : loi de Leibniz et indiscernables »." },
            { titre: "Willard Van Orman Quine", t: "« Pas d'entité sans identité » : on ne doit admettre une sorte d'objets que si l'on sait dire quand deux d'entre eux sont le même. Chapitre « Identité relative, identité floue et critères d'identité »." },
            { titre: "Peter Geach", t: "L'identité serait toujours relative à une sorte : on est le même homme, le même fleuve, jamais « le même » tout court (1962, 1967). Chapitre « Identité relative, identité floue et critères d'identité »." },
            { titre: "Saul Kripke", t: "Toute identité vraie entre noms propres est nécessaire, même quand on la découvre par l'expérience (1971, 1980). Chapitre « Identité, nécessité et référence : de Frege à Kripke »." },
            { titre: "Derek Parfit", t: "*Reasons and Persons* (1984) : dans la survie, ce qui compte n'est pas l'identité mais la continuité psychologique. Chapitre « Parfit : fission, téléportation et ce qui compte »." },
            { titre: "David Lewis", t: "Les choses persistent en ayant des parties temporelles ; les individus n'existent que dans un monde possible et ont des contreparties dans les autres. Chapitres « Changer et durer : persistance, navire de Thésée et constitution » et « Identité, nécessité et référence : de Frege à Kripke »." },
            { titre: "Paul Ricœur", t: "*Soi-même comme un autre* (1990) : la mêmeté (*idem*) et l'ipséité (*ipse*), réunies par l'identité narrative. Chapitre « Le soi : récit, reconnaissance et non-soi »." },
          ],
        },
        {
          b: "p",
          t: "À ces auteurs s'ajoutent les débats sur l'identité collective (Renan, Sen, Taylor), sur l'identité des œuvres (Goodman), et les discussions théologiques, en islam comme dans le christianisme, sur l'unicité divine et sur la résurrection, qui ont toujours mobilisé les notions d'identité et d'altérité. Le domaine les traite chacune à sa place.",
        },
      ],
    },
    // ───────────────────────────── 9
    {
      id: "arabe",
      titre: "Le vocabulaire arabe de l'identité",
      blocs: [
        {
          b: "p",
          t: "La philosophie et la théologie de langue arabe ont élaboré un vocabulaire précis de l'identité et de la différence. Le connaître permet de lire les textes et de comprendre les débats exposés dans les chapitres « Le même et l'autre dans le kalām et la falsafa », « Mort, résurrection et identité : le même ou un semblable ? » et « Identité et théologie : unicité, attributs, Trinité ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Huwiyya", t: "Mot forgé à partir du pronom *huwa* (« lui », « il »), sur le modèle des noms abstraits en *-iyya*. Les premiers traducteurs et falāsifa l'emploient pour rendre l'« être » des textes grecs ; il en vient à désigner ce qui fait qu'une chose est *elle-même*, son existence individuelle propre. C'est aussi le mot de l'arabe contemporain pour « identité » (la carte d'identité est *biṭāqat al-huwiyya*)." },
            { titre: "ʿAyn", t: "Littéralement « l'œil », « la source », puis « la chose même ». L'expression *bi-ʿaynihi* signifie « lui-même, en personne » : revenir *bi-ʿaynihi*, c'est revenir numériquement le même, non sous la forme d'un semblable. Les *aʿyān* sont les choses individuelles, concrètes." },
            { titre: "Dhāt", t: "L'essence ou le soi d'une chose, ce qu'elle est en elle-même ; *bi-dhātihi* : « par soi ». Dans la théologie des attributs, la question est de savoir si les attributs de Dieu sont sa *dhāt* ou s'y ajoutent." },
            { titre: "Ghayr et mughāyara", t: "*Ghayr* signifie « autre » ; la *mughāyara* (ou *ghayriyya*) est l'altérité. Les théologiens ont défini avec précision quand deux choses sont « autres » (*ghayrān*) ; la définition ashʿarite (deux choses dont l'une peut exister sans l'autre) a des conséquences importantes en théologie." },
            { titre: "Mithl et tamāthul", t: "*Mithl* : le semblable ; *mithlān* : deux semblables ; *tamāthul* : la similitude. Deux semblables sont deux : c'est l'identité qualitative, distincte de l'identité numérique. La différence entre « la même chose » (*ʿaynuhu*) et « son semblable » (*mithluhu*) est au centre du débat sur la résurrection." },
            { titre: "Khilāf et taḍādd", t: "Deux choses **différentes** (*khilāfān*) ne sont pas semblables ; deux **contraires** (*ḍiddān*) sont des différents qui s'excluent dans un même sujet (le noir et le blanc). Semblables, différents et contraires forment une classification des paires de choses." },
            { titre: "Waḥda", t: "L'unité. Comme chez Aristote, l'identité est pensée comme une sorte d'unité ; et l'unicité divine (*tawḥīd*) est l'affirmation que Dieu est un, sans second et sans parties." },
          ],
        },
        {
          b: "rem",
          titre: "Le même (ʿayn) ou le semblable (mithl) : un enjeu théologique",
          t: "Quand le Coran dit que Dieu est capable de créer « leurs semblables » (*mithlahum*, 17:99 ; 36:81), les exégètes et les théologiens se sont demandé si la résurrection ramène *la même* personne (*bi-ʿaynihā*) ou un semblable, et ce qui garantit l'identité de celui qui est ressuscité avec celui qui a vécu. Ce débat, qui demande toutes les distinctions de ce chapitre, est exposé dans « Mort, résurrection et identité : le même ou un semblable ? ».",
        },
        {
          b: "retenir",
          t: [
            "*Huwiyya* : ce qui fait qu'une chose est elle-même ; « identité » en arabe moderne.",
            "*ʿAyn* (la chose même, *bi-ʿaynihi*), *dhāt* (l'essence, le soi), *ghayr* (l'autre).",
            "*Mithl* (le semblable : identité qualitative), *khilāf* (le différent), *ḍidd* (le contraire).",
          ],
        },
      ],
    },
    // ───────────────────────────── 10
    {
      id: "memete",
      titre: "La mêmeté (idem) et ses composantes",
      blocs: [
        {
          b: "p",
          t: "Le latin a deux mots pour « même » : *idem* (le même, l'identique) et *ipse* (soi-même, en personne). Paul Ricœur, dans *Soi-même comme un autre* (1990), en fait la distinction centrale de sa réflexion sur l'identité personnelle. La **mêmeté** (*idem*) est l'identité comme permanence d'une chose dans le temps ; l'**ipséité** (*ipse*) est l'identité comme maintien de soi, celle de celui qui tient sa parole. On présente ici la mêmeté, qui rassemble les notions de ce chapitre ; l'ipséité est étudiée dans « Le soi : récit, reconnaissance et non-soi ».",
        },
        {
          b: "def",
          titre: "les composantes de la mêmeté selon Ricœur",
          t: [
            "**L'identité numérique** : il n'y a qu'une chose, qu'on **ré-identifie** comme la même à plusieurs reprises (reconnaître, c'est connaître à nouveau).",
            "**L'identité qualitative** : la ressemblance extrême, qui permet de substituer une chose à une autre sans perte (deux exemplaires d'un même vêtement).",
            "**La continuité ininterrompue** : entre le premier et le dernier stade d'une chose qui change (le chêne et le gland, l'enfant et le vieillard), une série continue de petits changements, qui vient appuyer la ressemblance quand elle fait défaut.",
            "**La permanence dans le temps** : quelque chose qui demeure à travers les changements, une structure invariable ; pour une personne, son **caractère**, c'est-à-dire l'ensemble des marques durables qui la font reconnaître.",
          ],
        },
        {
          b: "p",
          t: "Ricœur montre que ces critères sont fragiles l'un sans l'autre : la ressemblance s'affaiblit avec le temps (la photographie de l'enfant ressemble peu au vieillard), d'où le recours à la continuité ; la continuité peut être douteuse (le navire dont on remplace les planches), d'où la recherche d'une permanence. Pour une personne, cette permanence est le caractère ; mais le caractère lui-même change. C'est pourquoi Ricœur introduit l'ipséité, qui ne dépend pas de la permanence d'un noyau.",
        },
        {
          b: "piege",
          titre: "« Mêmeté » et « ipséité » chez d'autres auteurs",
          t: "Certains lexiques philosophiques contemporains emploient ces deux mots dans un sens propre : l'ipséité comme ce qui fait qu'un être est soi, manifesté tel qu'il est et non selon ses apparences ; la mêmeté comme une identité de nature entre choses séparées. Avant de comparer deux textes, vérifie toujours l'auteur et le sens qu'il donne au mot : la distinction de Ricœur est la plus répandue, ce n'est pas la seule.",
        },
        {
          b: "retenir",
          t: [
            "Mêmeté (*idem*) : identité numérique, identité qualitative, continuité ininterrompue, permanence dans le temps (le caractère).",
            "Ipséité (*ipse*) : maintien de soi, la parole tenue (chapitre « Le soi : récit, reconnaissance et non-soi »).",
            "Ces critères se soutiennent l'un l'autre et restent chacun fragile.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    { id: "e01", niveau: 1, notions: ["numerique-qualitative"], type: "qcm", question: "« L'étoile du soir est l'étoile du matin. » De quelle identité s'agit-il ?",
      options: [
        o("D'une identité numérique : un seul astre, Vénus, désigné de deux façons", "Il n'y a qu'un objet : les deux expressions désignent la même planète.", true),
        o("D'une identité qualitative : deux étoiles qui se ressemblent", "Il n'y a pas deux astres : on compte un seul objet."),
        o("D'une identité par le genre : deux astres du même genre", "Ce serait le cas de deux planètes distinctes ; ici il n'y en a qu'une."),
        o("D'une simple égalité de mesure", "On ne compare pas deux grandeurs : on identifie un objet."),
      ] },
    { id: "e02", niveau: 1, notions: ["numerique-qualitative"], type: "vraifaux", affirmation: "Deux pièces de monnaie frappées par le même coin, qu'on ne sait pas distinguer, sont numériquement identiques.", juste: false,
      pourquoi: "Elles sont qualitativement identiques (elles se ressemblent parfaitement), mais il y a deux pièces : on peut les compter, elles ne sont pas au même endroit. L'identité numérique suppose qu'il n'y ait qu'une seule chose." },
    { id: "e03", niveau: 1, notions: ["questions"], type: "qcm", question: "« Ce vieillard est-il l'enfant de cette photographie ? » pose une question d'identité :",
      options: [
        o("diachronique", "On demande si une chose à un moment est la même qu'une chose à un autre moment, malgré le changement.", true),
        o("synchronique", "L'identité synchronique compare deux désignations au même moment."),
        o("qualitative", "La question n'est pas de savoir si les deux se ressemblent (ils se ressemblent peu), mais s'ils sont une seule personne."),
        o("générique", "On ne demande pas s'ils appartiennent au même genre (c'est évident)."),
      ] },
    { id: "e04", niveau: 1, notions: ["ressemblance"], type: "vraifaux", affirmation: "La ressemblance admet des degrés, l'identité numérique n'en admet pas.", juste: true,
      pourquoi: "On est plus ou moins semblable, mais on n'est pas « un peu » la même chose : il y a un objet ou il y en a deux." },
    { id: "e05", niveau: 1, notions: ["aristote"], type: "qcm", question: "Selon les *Topiques* d'Aristote (I, 7), un homme et un cheval sont « les mêmes » :",
      options: [
        o("par le genre", "Tous deux sont des animaux : ils ont en commun le genre.", true),
        o("par l'espèce", "Ils sont d'espèces différentes ; deux hommes seraient les mêmes par l'espèce."),
        o("par le nombre", "Il y a deux êtres : ils ne sont pas un seul."),
        o("par accident", "La distinction par accident est celle de la *Métaphysique* Δ 9 : ici, c'est leur nature commune qui compte."),
      ] },
    { id: "e06", niveau: 1, notions: ["meme-autre"], type: "qcm", question: "Combien d'**occurrences** de mots compte la phrase « la rose est une rose » ?",
      options: [
        o("Cinq", "On compte chaque exemplaire écrit : la, rose, est, une, rose.", true),
        o("Quatre", "C'est le nombre de **types** de mots (« rose » revient deux fois)."),
        o("Trois", "Ni les types ni les occurrences ne donnent trois."),
        o("Une", "La phrase a plusieurs mots."),
      ] },
    { id: "e07", niveau: 1, notions: ["arabe"], type: "qcm", question: "Quel mot arabe désigne aujourd'hui l'« identité » (comme dans « carte d'identité ») et vient du pronom *huwa* (« lui ») ?",
      options: [
        o("Huwiyya", "Formé sur *huwa*, il dit ce qui fait qu'une chose est elle-même ; *biṭāqat al-huwiyya* est la carte d'identité.", true),
        o("Mithl", "*Mithl* est le semblable, non l'identité."),
        o("Ghayr", "*Ghayr* signifie « autre »."),
        o("Ḍidd", "*Ḍidd* est le contraire."),
      ] },
    { id: "e08", niveau: 1, notions: ["anciens"], type: "vraifaux", affirmation: "Pour Parménide, l'être est un et immobile, et le changement est une illusion.", juste: true,
      pourquoi: "Parménide soutient que ce qui est ne peut ni naître ni périr ni changer : le changement supposerait que l'être devienne non-être. S'il a raison, l'identité à travers le changement ne pose aucun problème, puisque rien ne change." },
    // ── niveau 2
    { id: "e09", niveau: 2, notions: ["numerique-qualitative", "ressemblance"], type: "qcm", question: "« Il a le même manteau que moi. » Dans quelle lecture est-il impossible que nous portions tous deux ce manteau au même moment, en des lieux différents ?",
      options: [
        o("Dans la lecture numérique : il porte le manteau qui est le mien", "Un seul manteau ne peut pas être en deux lieux au même moment.", true),
        o("Dans la lecture qualitative : nous avons deux manteaux du même modèle", "Deux manteaux peuvent être portés en même temps en deux lieux."),
        o("Dans les deux lectures", "La lecture qualitative le permet : il y a deux manteaux."),
        o("Dans aucune des deux lectures", "La lecture numérique l'interdit."),
      ] },
    { id: "e10", niveau: 2, notions: ["ressemblance"], type: "vraifaux", affirmation: "La ressemblance est transitive : si A ressemble à B et B ressemble à C, alors A ressemble à C.", juste: false,
      pourquoi: "Une suite de nuances de gris qui va du blanc au noir : chaque nuance ressemble à la suivante, mais le blanc ne ressemble pas au noir. L'identité, elle, est transitive." },
    { id: "e11", niveau: 2, notions: ["relation"], type: "qcm", question: "Laquelle de ces relations est une relation d'équivalence ?",
      options: [
        o("« Avoir le même âge que »", "Elle est réflexive, symétrique et transitive : elle répartit les personnes en classes d'âge.", true),
        o("« Être le père de »", "Elle n'est ni réflexive, ni symétrique, ni transitive."),
        o("« Ressembler à »", "Elle n'est pas transitive (la suite de nuances de gris)."),
        o("« Être plus grand que »", "Elle n'est ni réflexive ni symétrique."),
      ] },
    { id: "e12", niveau: 2, notions: ["relation"], type: "nombre", question: "Sur un domaine de 5 objets, combien de classes compte la relation d'identité ?", reponse: 5,
      pourquoi: "L'identité est l'équivalence la plus fine : chaque classe ne contient qu'un objet (celui qui est identique à lui seul). Il y a donc autant de classes que d'objets." },
    { id: "e13", niveau: 2, notions: ["aristote"], type: "qcm", question: "« Le blanc » et « le musicien », dits tous deux de Coriscos, sont les mêmes selon Aristote (*Métaphysique* Δ 9) :",
      options: [
        o("par accident", "Ils ne sont les mêmes que parce qu'ils sont réunis dans un même sujet, Coriscos.", true),
        o("par soi", "Le blanc et le musicien n'ont pas une même essence."),
        o("par l'espèce", "Ce ne sont pas deux individus d'une même espèce."),
        o("par le genre", "Ce ne sont pas deux individus d'un même genre."),
      ] },
    { id: "e14", niveau: 2, notions: ["meme-autre"], type: "qcm", question: "Dans le *Sophiste*, que veut dire « le mouvement n'est pas le repos » ?",
      options: [
        o("Que le mouvement est autre que le repos", "Platon montre que le « non-être » dont on parle sans absurdité est l'altérité, non le néant.", true),
        o("Que le mouvement n'existe pas", "Le mouvement est : il participe de l'être."),
        o("Que le mouvement est le même que le repos", "C'est l'inverse : ils sont autres."),
        o("Que le repos n'existe pas", "Le repos est aussi l'un des grands genres."),
      ] },
    { id: "e15", niveau: 2, notions: ["anciens"], type: "qcm", question: "Quelle thèse les stoïciens défendent-ils contre les académiciens à propos des œufs de Délos ?",
      options: [
        o("Aucune chose n'est absolument indiscernable d'une autre : chaque individu a sa qualité propre", "C'est la doctrine de la qualité propre (*idiōs poion*), qui annonce le principe de Leibniz.", true),
        o("Deux œufs peuvent être parfaitement semblables", "C'est la thèse des académiciens, qu'ils retournent contre la certitude des impressions."),
        o("Les œufs n'existent pas vraiment", "Ni les stoïciens ni les académiciens ne le soutiennent."),
        o("Seule la poule fait l'identité de l'œuf", "Ce n'est pas l'objet de la discussion."),
      ] },
    { id: "e16", niveau: 2, notions: ["arabe"], type: "qcm", question: "Que signifie l'expression arabe *bi-ʿaynihi* appliquée à une chose qui revient ?",
      options: [
        o("Qu'elle revient elle-même, numériquement la même", "*ʿAyn* désigne la chose même : revenir *bi-ʿaynihi*, ce n'est pas revenir sous la forme d'un semblable.", true),
        o("Qu'elle revient sous la forme d'un semblable", "C'est ce que dirait *mithluhu*, « son semblable »."),
        o("Qu'elle revient visible aux yeux", "*ʿAyn* signifie aussi l'œil, mais l'expression ne parle pas de la vue."),
        o("Qu'elle revient en partie", "L'expression dit l'identité entière, non une partie."),
      ] },
    // ── niveau 3
    { id: "e17", niveau: 3, notions: ["questions"], type: "vraifaux", affirmation: "Les empreintes digitales sont ce qui fait qu'une personne est la même au cours de sa vie.", juste: false,
      pourquoi: "Elles permettent de la **reconnaître** (question épistémique) ; elles ne sont pas ce qui **fait** son identité (question ontologique). Une personne sans doigts resterait la même personne." },
    { id: "e18", niveau: 3, notions: ["relation"], type: "qcm", question: "« Un énoncé d'identité vrai dit d'une chose qu'elle est identique à elle-même, donc ne dit rien. » Qu'est-ce qui montre que ce raisonnement va trop vite ?",
      options: [
        o("« L'étoile du soir est l'étoile du matin » a été une découverte astronomique", "L'énoncé informe : il apprend que deux manières de désigner désignent la même chose.", true),
        o("Toute chose est identique à elle-même", "C'est vrai, mais c'est la prémisse du raisonnement, non sa réfutation."),
        o("Il y a des identités fausses", "Le raisonnement en tient compte (il les dit absurdes)."),
        o("L'identité est transitive", "La transitivité n'explique pas la valeur informative de l'énoncé."),
      ] },
    { id: "e19", niveau: 3, notions: ["aristote", "numerique-qualitative"], type: "qcm", question: "Lequel des sens du « même » chez Aristote correspond le mieux à l'identité numérique ?",
      options: [
        o("Le même par le nombre", "Une seule chose sous plusieurs noms : c'est le sens le plus propre selon Aristote.", true),
        o("Le même par l'espèce", "Il s'agit de deux choses d'une même espèce, proche de l'identité qualitative."),
        o("Le même par le genre", "Deux choses d'un même genre : encore plus éloigné de l'identité numérique."),
        o("Le même par accident", "Il s'agit de deux attributs réunis dans un sujet."),
      ] },
    { id: "e20", niveau: 3, notions: ["modernes"], type: "qcm", question: "Quelle objection Kant fait-il au principe de l'identité des indiscernables de Leibniz ?",
      options: [
        o("Deux gouttes d'eau semblables par tous leurs concepts restent deux du seul fait qu'elles occupent deux lieux", "Pour Kant, la diversité des lieux suffit à la diversité numérique des phénomènes.", true),
        o("Il n'existe pas de gouttes d'eau semblables", "C'est plutôt la thèse de Leibniz."),
        o("L'identité est une fiction de l'imagination", "C'est la thèse de Hume sur l'identité à travers le changement."),
        o("L'identité dépend de la sorte de chose", "C'est la thèse de Locke."),
      ] },
    { id: "e21", niveau: 3, notions: ["modernes"], type: "qcm", question: "Selon Locke, de quoi dépend la condition d'identité d'une chose ?",
      options: [
        o("De la sorte de chose : une masse, un vivant, une personne ont des conditions différentes", "La masse garde les mêmes particules, le vivant la même vie organisée, la personne une même conscience.", true),
        o("De l'imagination seulement", "C'est la thèse de Hume."),
        o("Du lieu qu'elle occupe", "C'est l'argument de Kant contre Leibniz."),
        o("De sa qualité propre, présente dès sa naissance", "C'est la doctrine stoïcienne."),
      ] },
    { id: "e22", niveau: 3, notions: ["modernes"], type: "vraifaux", affirmation: "Selon Hume, l'identité que nous attribuons aux choses qui changent et au moi est une fiction de l'imagination.", juste: true,
      pourquoi: "Hume (*Traité*, I, IV, 6) soutient que l'imagination confond une suite d'objets semblables et liés par la causalité avec un seul objet qui demeure." },
    { id: "e23", niveau: 3, notions: ["arabe", "numerique-qualitative"], type: "qcm", question: "Deux *mithlān* (deux semblables) au sens des théologiens sont :",
      options: [
        o("deux choses distinctes qui ont les mêmes qualités essentielles", "Ce sont deux : leur relation est une identité qualitative, non numérique.", true),
        o("une seule chose désignée de deux façons", "Ce serait une identité numérique, que dit *ʿayn*."),
        o("deux contraires", "Les contraires sont *ḍiddān*."),
        o("deux choses sans aucun rapport", "Ce seraient des différents (*khilāfān*), qui ne se ressemblent pas."),
      ] },
    { id: "e24", niveau: 3, notions: ["memete"], type: "qcm", question: "Parmi les composantes de la mêmeté selon Ricœur, laquelle vient au secours de la ressemblance quand elle s'affaiblit avec le temps ?",
      options: [
        o("La continuité ininterrompue", "Entre le gland et le chêne, la ressemblance manque, mais une série continue de petits changements les relie.", true),
        o("L'identité numérique", "Elle est ce qu'on cherche à établir, non le moyen de l'établir."),
        o("L'ipséité", "Ce n'est pas une composante de la mêmeté : c'est l'autre pôle de l'identité."),
        o("La parole tenue", "Elle relève de l'ipséité."),
      ] },
    // ── niveau 4
    { id: "e25", niveau: 4, notions: ["memete"], type: "vraifaux", affirmation: "Pour Ricœur, le caractère d'une personne est la forme que prend chez elle la permanence dans le temps.", juste: true,
      pourquoi: "Le caractère est l'ensemble des marques durables qui font reconnaître quelqu'un : c'est le pôle de permanence de la mêmeté. Comme il change lui-même, Ricœur ne s'en contente pas et introduit l'ipséité." },
    { id: "e26", niveau: 4, notions: ["contemporains"], type: "qcm", question: "Quel auteur soutient que l'identité est toujours relative à une sorte de chose (« le même homme », « le même fleuve »), jamais « le même » tout court ?",
      options: [
        o("Peter Geach", "C'est la thèse de l'identité relative (1962, 1967).", true),
        o("Saul Kripke", "Kripke soutient la nécessité de l'identité."),
        o("Derek Parfit", "Parfit soutient que l'identité n'est pas ce qui compte dans la survie."),
        o("Gottlob Frege", "Frege explique la valeur informative des énoncés d'identité."),
      ] },
    { id: "e27", niveau: 4, notions: ["contemporains"], type: "qcm", question: "« Pas d'entité sans identité. » Que demande cette maxime de Quine ?",
      options: [
        o("De n'admettre une sorte d'objets que si l'on sait dire quand deux d'entre eux sont le même", "Il faut un critère d'identité pour pouvoir compter et réidentifier les objets d'une sorte.", true),
        o("De nier l'existence des objets qui changent", "Ce n'est pas ce qu'elle dit."),
        o("De définir l'identité par la ressemblance", "La maxime ne dit rien de tel."),
        o("De réserver l'identité aux personnes", "Elle vaut pour toute sorte d'objets."),
      ] },
    { id: "e28", niveau: 4, notions: ["anciens", "modernes"], type: "qcm", question: "Quelle thèse ancienne annonce le plus directement le principe de l'identité des indiscernables ?",
      options: [
        o("Celle des stoïciens : aucune chose n'est absolument semblable à une autre", "Chaque individu a sa qualité propre : pas deux choses parfaitement semblables, comme le dira Leibniz.", true),
        o("Celle d'Héraclite : tout s'écoule", "Elle porte sur le changement, non sur la ressemblance entre choses distinctes."),
        o("Celle de Parménide : l'être est un", "Elle nie le changement et la pluralité, elle n'en compare pas les éléments."),
        o("Celle de Kant : deux lieux suffisent à faire deux choses", "C'est au contraire une objection au principe."),
      ] },
    { id: "e29", niveau: 4, notions: ["questions", "contemporains"], type: "qcm", question: "Dans quel chapitre du domaine trouveras-tu la thèse selon laquelle, dans la survie, la continuité psychologique compte plus que l'identité ?",
      options: [
        o("« Parfit : fission, téléportation et ce qui compte »", "C'est la thèse centrale de *Reasons and Persons* (1984).", true),
        o("« La logique de l'identité : loi de Leibniz et indiscernables »", "Ce chapitre traite de la relation d'identité et des indiscernables."),
        o("« Identités collectives : groupes, nations, cultures, religions »", "Il traite des groupes."),
        o("« L'identité des types : mots, textes, œuvres »", "Il traite de ce qui existe en plusieurs exemplaires."),
      ] },
    { id: "e30", niveau: 4, notions: ["arabe"], type: "qcm", question: "Pourquoi la distinction entre *ʿayn* et *mithl* importe-t-elle au débat sur la résurrection ?",
      options: [
        o("Parce qu'on demande si celui qui est ressuscité est la même personne ou un semblable de celle qui a vécu", "Un semblable serait une autre personne, qualitativement identique : la rétribution suppose l'identité numérique.", true),
        o("Parce que le Coran n'emploie jamais le mot *mithl*", "Le Coran l'emploie, notamment en 17:99 et 36:81 (« leurs semblables »)."),
        o("Parce que *ʿayn* signifie l'œil et que les ressuscités verront", "Le jeu sur le sens d'« œil » est sans rapport avec la question."),
        o("Parce que les théologiens confondaient les deux mots", "Ils les distinguaient au contraire avec soin."),
      ] },
    { id: "e31", niveau: 4, notions: ["numerique-qualitative", "relation"], type: "vraifaux", affirmation: "L'identité qualitative obéit à la loi de Leibniz : si deux choses sont qualitativement identiques, tout ce qui est vrai de l'une est vrai de l'autre.", juste: false,
      pourquoi: "Deux choses qualitativement identiques sont deux : elles n'occupent pas le même lieu, et l'une est identique à elle-même sans être identique à l'autre. La loi de Leibniz vaut pour l'identité numérique, où il n'y a qu'un objet." },
    { id: "e32", niveau: 4, notions: ["meme-autre"], type: "vraifaux", affirmation: "Deux exemplaires d'un même roman sont deux occurrences d'un même type.", juste: true,
      pourquoi: "Le roman (le texte) est le type ; chaque exemplaire imprimé est une occurrence. Les exemplaires sont numériquement deux ; ils sont « le même roman » au sens du type." },
    // ── niveau 5
    { id: "e33", niveau: 5, notions: ["relation"], type: "formaliser", phrase: "Antoine est identique à Bernard, et Bernard est identique à Claire.", dictionnaire: { a: "Antoine", b: "Bernard", c: "Claire" }, attendue: "a = b ∧ b = c" },
    { id: "e34", niveau: 5, notions: ["relation"], type: "validite", premisses: ["a = b", "b = c"], conclusion: "a = c",
      explication: "La transitivité de l'identité : si a et b désignent le même objet, et b et c aussi, alors a et c désignent le même objet." },
    { id: "e35", niveau: 5, notions: ["ressemblance", "relation"], type: "validite", premisses: ["Rab", "Rbc"], conclusion: "Rac",
      explication: "Invalide : une relation quelconque R (par exemple « ressembler à ») n'est pas forcément transitive. Une structure à trois éléments où a ressemble à b, b à c, mais a ne ressemble pas à c, en donne un contre-modèle. C'est ce qui distingue la ressemblance de l'identité." },
    { id: "e36", niveau: 5, notions: ["numerique-qualitative"], type: "validite", premisses: ["a = b", "Pa"], conclusion: "Pb",
      explication: "Valide : si a et b sont un seul objet, ce qui est vrai de l'un est vrai de l'autre (loi de Leibniz). Avec l'identité qualitative, la conclusion ne suivrait pas." },
    { id: "e37", niveau: 5, notions: ["numerique-qualitative"], type: "formaliser", phrase: "Le portrait et le modèle se ressemblent, mais ils ne sont pas identiques.", dictionnaire: { p: "le portrait", m: "le modèle", R: "x ressemble à y" }, attendue: "Rpm ∧ p ≠ m" },
    { id: "e38", niveau: 5, notions: ["memete", "questions"], type: "qcm", question: "Un navire dont toutes les planches ont été remplacées une à une : quelle composante de la mêmeté soutient l'idée que c'est le même navire, et laquelle la met en doute ?",
      options: [
        o("La continuité ininterrompue la soutient ; l'absence d'un élément permanent la met en doute", "Les remplacements se sont faits sans rupture, mais aucune planche d'origine ne demeure.", true),
        o("L'identité qualitative la soutient ; la continuité la met en doute", "Le navire peut ressembler à l'ancien, mais c'est la continuité qui plaide pour lui, non contre lui."),
        o("L'ipséité la soutient ; le caractère la met en doute", "Ces notions concernent les personnes, non les navires."),
        o("Aucune composante n'est concernée", "Le cas est justement celui que la mêmeté doit trancher."),
      ] },
    { id: "e39", niveau: 5, notions: ["aristote", "arabe"], type: "qcm", question: "Quel point commun la pensée d'Aristote et celle des philosophes de langue arabe ont-elles sur l'identité ?",
      options: [
        o("Le même est pensé comme une forme d'unité : être le même, c'est être un", "Aristote définit l'identité comme unité de l'être ; la falsafa rapproche de même l'identité et l'unité (*waḥda*).", true),
        o("L'identité y est une fiction de l'imagination", "C'est la thèse de Hume."),
        o("L'identité y est toujours relative à une sorte", "C'est la thèse de Geach."),
        o("L'identité y est définie par la mémoire", "C'est le critère de Locke pour les personnes."),
      ] },
    { id: "e40", niveau: 5, notions: ["questions", "modernes"], type: "qcm", question: "Une machine reconnaît un visage dans une foule à partir d'une photographie ancienne. Qu'a-t-elle établi ?",
      options: [
        o("Un indice de l'identité (question épistémique), non ce qui la fait (question ontologique)", "La reconnaissance est un moyen de savoir ; ce qui fait qu'une personne est la même est une autre question, que traitent les critères d'identité.", true),
        o("Que l'identité d'une personne consiste dans les traits de son visage", "Ce serait confondre le critère de reconnaissance et le fondement de l'identité."),
        o("Que la personne n'a pas changé", "Elle a pu changer beaucoup ; la machine a repéré des traits stables."),
        o("Que deux personnes sont qualitativement identiques", "Elle cherche une seule personne à deux moments."),
      ] },
  ],
};
