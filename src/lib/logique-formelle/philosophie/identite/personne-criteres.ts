import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const personneCriteres: Chapitre = {
  id: "personne-criteres",
  titre: "L'identité personnelle : mémoire, corps, cerveau, animal",
  resume:
    "Qu'est-ce qui fait qu'une personne aujourd'hui est la même que l'enfant d'autrefois ? Le problème et ses questions distinctes ; Locke (*Essai*, II, 27, 1694) : l'identité des masses, des plantes, des animaux, des hommes et des personnes, la conscience qui s'étend au passé, le prince et le savetier, le petit doigt, l'homme du jour et l'homme de la nuit, la personne « terme de tribunal » ; les objections de Butler (circularité) et de Reid (l'officier courageux) ; Hume et le faisceau de perceptions ; la continuité psychologique (chaînes de souvenirs, quasi-souvenir de Shoemaker, le cas Brownson) ; les critères corporel et cérébral (Williams, Nagel, Unger) ; l'animalisme (Olson, van Inwagen, Snowdon) et l'argument de l'animal pensant ; la vue de la constitution (Baker) ; les expériences de pensée et les cas réels (Dennett, Wilkes, amnésies, démence) ; ce que le débat apporte à la théologie.",
  notions: [
    { id: "probleme", nom: "Le problème de l'identité personnelle et ses questions" },
    { id: "locke-degres", nom: "Locke : masses, plantes, animaux, hommes" },
    { id: "locke-personne", nom: "Locke : la personne et la conscience" },
    { id: "butler-reid", nom: "Les objections de Butler et de Reid" },
    { id: "hume", nom: "Hume : le faisceau et la fiction de l'identité" },
    { id: "continuite", nom: "La continuité psychologique (Grice, Shoemaker)" },
    { id: "corps-cerveau", nom: "Les critères corporel et cérébral (Williams, Nagel, Unger)" },
    { id: "animalisme", nom: "L'animalisme et l'argument de l'animal pensant" },
    { id: "constitution", nom: "La vue de la constitution (Baker)" },
    { id: "methode", nom: "Expériences de pensée et cas réels" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "probleme",
      titre: "Le problème de l'identité personnelle",
      blocs: [
        {
          b: "p",
          t: "Tu n'es plus l'enfant que tu as été : ton corps, tes goûts, tes croyances, presque tous tes souvenirs ont changé. Pourtant on dit de la même personne qu'elle a grandi, vieilli, mérité une récompense ou une peine. Qu'est-ce qui fait qu'une personne à un moment est la même qu'une personne à un autre moment ? C'est le problème de l'**identité personnelle**. Il est un cas particulier de la persistance des choses à travers le changement (voir « Changer et durer : persistance, navire de Thésée et constitution »), mais il a des traits propres aux personnes : la conscience de soi, la mémoire, la responsabilité, et le souci particulier que j'ai de mon propre avenir.",
        },
        {
          b: "p",
          t: "Qu'est-ce qu'une personne ? Le mot vient du latin *persona*, le masque de théâtre, puis le rôle ; Boèce (début du VIe siècle) en donne la définition classique du Moyen Âge, « une substance individuelle de nature rationnelle ». L'histoire du mot et les conceptions de la personne (Strawson, Frankfurt, Dennett) sont exposées dans la section « Personne et personnage » du chapitre « Inconscient, soi, affects et identité personnelle » (domaine « Philosophie de l'esprit ») ; ici, on suppose qu'on sait à peu près ce qu'est une personne et l'on demande ce qui fait qu'elle **demeure la même**.",
        },
        {
          b: "def",
          titre: "critère d'identité personnelle",
          t: "Un **critère d'identité personnelle** est une condition nécessaire et suffisante pour qu'une personne P1 au temps t1 soit identique à une personne P2 au temps t2. Les grandes familles : le critère **psychologique** (mémoire, continuité des croyances, des intentions, du caractère), le critère **corporel** (le même corps) ou **cérébral** (le même cerveau), le critère **animal** (le même organisme vivant), et la thèse selon laquelle l'identité est un **fait ultime** (une âme, un ego), que ces critères ne font que révéler.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La question de la persistance", t: "À quelles conditions une personne qui existe à un moment est-elle la même qu'une personne qui existe à un autre ? C'est la question de ce chapitre, celle des critères." },
            { titre: "La question de la caractérisation", t: "Qui suis-je ? Quels traits, valeurs, appartenances font de moi la personne que je suis ? On parle alors d'identité au sens de l'identité d'une personne qui « se cherche » : c'est une question sur le **soi**, traitée dans « Le soi : récit, reconnaissance et non-soi ». Marya Schechtman (*The Constitution of Selves*, 1996) a insisté sur la différence entre ces deux questions." },
            { titre: "Le signe et la nature", t: "Comment **savons**-nous que c'est la même personne (le visage, les empreintes, le souvenir) ? Et en quoi **consiste** le fait que ce soit la même ? On reconnaît un ami à son visage, mais personne ne pense que l'identité consiste à avoir le même visage. Les critères de ce chapitre répondent à la seconde question." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Le problème : à quelles conditions une personne à t1 est-elle la même qu'une personne à t2 ?",
            "Quatre familles de réponses : psychologique, corporelle ou cérébrale, animale, fait ultime (âme).",
            "Distinguer la persistance (« est-ce la même ? ») de la caractérisation (« qui suis-je ? »), et le signe de la nature.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "locke-degres",
      titre: "Locke : masses, plantes, animaux, hommes",
      blocs: [
        {
          b: "histoire",
          titre: "Un chapitre ajouté en 1694",
          t: "John Locke (1632-1704) publie l'*Essai sur l'entendement humain* en 1689. Le chapitre « De l'identité et de la diversité » (livre II, chapitre 27) n'est ajouté qu'à la deuxième édition (1694), à la demande de son ami William Molyneux. Il fonde la discussion moderne : on y trouve la plus ancienne définition de la **personne** par la conscience de soi, et l'idée que l'identité d'une substance (âme, corps) et celle d'une personne sont deux questions différentes.",
        },
        {
          b: "p",
          t: "Avant d'en venir aux personnes, Locke pose un principe : la condition de l'identité dépend de la **sorte** de chose dont on parle. Être « le même » n'a pas les mêmes conditions pour un tas de matière, une plante ou un homme. C'est une forme ancienne de l'idée que l'identité est relative à une sorte (voir « Identité relative, identité floue et critères d'identité »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Une masse de matière", t: "Un amas d'atomes reste le même tant que ce sont les mêmes atomes, quel que soit leur arrangement. Qu'on en ôte un ou qu'on en ajoute un, ce n'est plus la même masse." },
            { titre: "Une plante", t: "Un chêne reste le même chêne alors que ses parties changent sans cesse, et qu'il passe d'une petite pousse à un grand arbre. Ce qui fait son identité est l'**organisation** de ses parties en un corps qui participe à une **vie commune**, continuée à travers des particules qui se succèdent." },
            { titre: "Un animal", t: "Il en va de même pour un animal : son identité est celle d'une vie continuée dans un corps organisé. Locke compare l'animal à une machine dont le mouvement viendrait de l'intérieur." },
            { titre: "Un homme", t: "L'identité de l'**homme** (l'être humain, l'animal d'une certaine forme) consiste à participer à la même vie continuée, par des particules de matière qui se succèdent, unies de façon vitale au même corps organisé. Ce n'est pas l'identité d'une âme : si l'on disait que le même homme est la même âme, il faudrait dire que des hommes vivant à des époques différentes peuvent être le même homme, si une âme passait de l'un à l'autre." },
          ],
        },
        {
          b: "ex",
          titre: "Le perroquet raisonnable",
          t: "Locke rapporte une histoire qu'il tient des *Mémoires* de Sir William Temple : un perroquet du prince Maurice de Nassau, au Brésil, aurait répondu de façon sensée à des questions. Même si l'histoire était vraie, dit Locke, personne n'appellerait ce perroquet un **homme** : on l'appellerait un perroquet très raisonnable. Donc le mot « homme » ne désigne pas seulement un être raisonnable ; il désigne un animal d'une certaine forme. D'où la nécessité d'une troisième notion : la **personne**, définie par la raison et la conscience de soi, non par la forme du corps.",
        },
        {
          b: "retenir",
          t: [
            "Locke : les conditions de l'identité dépendent de la sorte de chose (masse, plante, animal, homme, personne).",
            "Masse : les mêmes atomes. Plante, animal, homme : la même vie continuée dans un corps organisé.",
            "Le perroquet raisonnable : « homme » désigne un animal d'une certaine forme ; la personne est une autre notion.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "locke-personne",
      titre: "Locke : la personne et la conscience",
      blocs: [
        {
          b: "def",
          titre: "personne (Locke)",
          t: "La **personne** est, selon Locke (*Essai*, II, 27, § 9), « un être pensant et intelligent, doué de raison et de réflexion, qui peut se considérer soi-même comme le même, en différents temps et lieux ». C'est la **conscience** (*consciousness*) qui rend la personne une et la même : ce par quoi je me tiens pour le même que celui qui a agi, senti, pensé autrefois. « Aussi loin que cette conscience peut s'étendre en arrière à une action ou à une pensée passée, aussi loin s'étend l'identité de cette personne. » La conscience du passé est ce que nous appelons **mémoire** : on lit donc souvent ce critère comme un critère mnésique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La personne est un être qui se saisit comme le même en différents temps. (définition)",
            "Cette identité tient à la conscience (qui s'étend au passé par le souvenir), non à la substance qui la porte (corps ou âme). (thèse de Locke)",
            "Donc la même substance pensante pourrait porter deux personnes (si deux consciences ne communiquaient pas), et une même personne pourrait passer d'une substance à une autre. (conséquence)",
          ],
        },
        {
          b: "ex",
          titre: "Le prince et le savetier (§ 15)",
          t: "Locke imagine que l'âme d'un prince, avec la conscience de la vie passée du prince, entre dans le corps d'un savetier dont l'âme a quitté le corps. Le savetier-prince se souvient de la vie du prince et se tient pour lui, quoique le corps soit celui du savetier : chacun jugerait, dit Locke, que c'est la même **personne** que le prince, alors que l'**homme** (l'animal d'une certaine forme) est celui du savetier. Il distingue ainsi l'homme, la substance et la personne : l'un peut rester le même pendant que l'autre change.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le petit doigt (§ 17)", t: "Si l'on coupait mon petit doigt et que ma conscience s'en allait avec lui, laissant le reste du corps, alors la personne serait là où est le petit doigt : la conscience suit la personne, non la masse du corps. L'exemple prépare les transplantations de cerveau des philosophes du XXe siècle." },
            { titre: "L'homme du jour et l'homme de la nuit (§ 23)", t: "Supposons deux consciences distinctes qui ne communiquent pas, dont l'une fait agir un corps le jour et l'autre la nuit. Selon Locke, il y aurait deux personnes distinctes dans un seul homme, aussi distinctes que Socrate et Platon. Le cas annonce le dédoublement de personnalité, discuté en fin de chapitre." },
            { titre: "L'âme de Nestor", t: "Si mon âme était la même âme que celle de Nestor au siège de Troie, mais sans aucune conscience de ses actions, je ne serais pas pour autant la même personne que Nestor. L'identité de la substance (l'âme) ne suffit pas à faire l'identité de la personne : c'est la conscience qui compte." },
            { titre: "L'ivrogne", t: "Celui qui, ivre, a commis un acte dont il ne se souvient pas est puni par les tribunaux humains : ceux-ci ne peuvent pas savoir s'il dit vrai, et l'ivresse est un fait qu'on prouve, non l'absence de conscience. Mais, ajoute Locke, au jour du Jugement, où les secrets des cœurs seront dévoilés, personne n'aura à répondre de ce dont il n'a aucune conscience." },
          ],
        },
        {
          b: "rem",
          titre: "La personne est un « terme de tribunal » (§ 26)",
          t: [
            "Locke précise que « personne » est un **terme judiciaire** (*forensic*) : il désigne ce à quoi s'attachent les actions et leur mérite, la responsabilité, la récompense et la punition. Le souci du bonheur et du malheur futurs, et l'imputabilité des actes passés, supposent qu'il y ait une personne qui demeure.",
            "Ce lien entre identité personnelle et responsabilité est capital pour la théologie. Le Coran affirme que chacun verra ses propres actes : فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُۥ وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُۥ (Coran 99:7-8). Traduction : « Celui qui aura fait le poids d'un atome de bien le verra, et celui qui aura fait le poids d'un atome de mal le verra. » La rétribution suppose que la personne jugée soit **la même** que celle qui a agi ; la théorie de la rétribution est traitée dans le chapitre « Obligation et pouvoir ; rétribution » (domaine « Morale et métaéthique »), et le problème de l'identité du ressuscité dans « Mort, résurrection et identité : le même ou un semblable ? ».",
            "Sur l'oubli, la tradition islamique dit autre chose que Locke : le croyant demande à Dieu de ne pas être saisi pour ce qu'il a oublié ou fait par erreur (Coran 2:286, dont le texte arabe est donné dans « Obligation et pouvoir ; rétribution »). L'oubli n'abolit pas l'identité de l'auteur ; il peut seulement en excuser l'acte. Le responsable (*mukallaf*) est défini par la raison et la maturité, non par la mémoire de tous ses actes (voir la section « Personne et personnage » du chapitre « Inconscient, soi, affects et identité personnelle »).",
          ],
        },
        {
          b: "retenir",
          t: [
            "Personne (Locke) : être pensant qui se saisit comme le même en différents temps ; l'identité s'étend aussi loin que la conscience du passé.",
            "Homme, substance, personne : trois identités distinctes (le prince et le savetier, l'âme de Nestor, l'homme du jour et de la nuit).",
            "« Personne » est un terme de tribunal : il porte la responsabilité.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "butler-reid",
      titre: "Les objections de Butler et de Reid",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Butler : la circularité (1736)", t: "Joseph Butler (*Dissertation sur l'identité personnelle*, en appendice de *L'Analogie de la religion*, 1736) objecte que la conscience de mon identité **présuppose** mon identité et ne peut donc pas la constituer, pas plus que la connaissance ne constitue la vérité qu'elle présuppose. Je ne me souviens que de ce que *j'ai* vécu : un vrai souvenir est déjà un souvenir de *mon* passé. Définir l'identité par la mémoire est donc circulaire." },
            { titre: "Reid : le paradoxe de l'officier (1785)", t: "Thomas Reid (*Essais sur les facultés intellectuelles de l'homme*, 1785, essai III, chapitre 6) imagine un garçon fouetté à l'école pour avoir volé des fruits dans un verger, devenu officier courageux qui prend un étendard à l'ennemi lors de sa première campagne, puis général dans son âge avancé. L'officier se souvient du fouet ; le général se souvient de la prise de l'étendard, mais plus du fouet." },
          ],
        },
        {
          b: "p",
          t: "Selon Locke, l'officier est le garçon (il s'en souvient) et le général est l'officier (il s'en souvient) ; mais le général n'est pas le garçon (il ne s'en souvient pas). Or l'identité est **transitive** : si c = b et b = a, alors c = a (voir « La logique de l'identité : loi de Leibniz et indiscernables »).",
        },
        {
          b: "argument",
          premisses: ["b = a", "c = b"],
          conclusion: "c = a",
          legende: "Le paradoxe de Reid, avec a : le garçon, b : l'officier, c : le général. Locke accepte les deux prémisses ; la logique de l'identité en tire la conclusion ; or, d'après le critère de la mémoire directe, la conclusion est fausse. Le critère mnésique, pris à la lettre, est incompatible avec la transitivité de l'identité.",
        },
        {
          b: "p",
          t: "Il n'y a que trois issues : abandonner la transitivité (impossible : c'est une propriété de l'identité au sens strict) ; abandonner le critère de la mémoire (et l'on retombe sur le corps ou l'âme) ; ou **réformer** le critère. C'est ce que font les partisans de la continuité psychologique (section 6).",
        },
        {
          b: "rem",
          titre: "La mémoire n'est pas nécessaire à l'identité",
          t: "Le raisonnement de Reid a une leçon générale. Si A se souvient d'être B, si B se souvient d'être C, et si A ne se souvient pas d'être C, on peut conclure que A est C dès qu'on accepte les deux premiers liens comme des identités. Donc l'**absence** de souvenir ne suffit pas à empêcher l'identité : la mémoire directe n'est pas une condition **nécessaire** de l'identité personnelle, même si elle en est un signe.",
        },
        {
          b: "p",
          t: "Butler et Reid ne sont pas seulement des critiques : ils défendent tous deux que l'identité personnelle est **simple et indivisible**, et qu'elle n'admet pas de degrés. Pour Reid, une personne est une monade, sans parties ; nos critères (le corps, le souvenir) sont des **preuves** de l'identité, non ce en quoi elle consiste. C'est l'ancêtre de la position qui fait de l'identité un fait ultime, défendue de nos jours par Richard Swinburne et discutée dans « Parfit : fission, téléportation et ce qui compte ».",
        },
        {
          b: "retenir",
          t: [
            "Butler : le souvenir présuppose l'identité et ne peut la constituer (circularité).",
            "Reid : le garçon, l'officier, le général ; le critère de la mémoire directe viole la transitivité.",
            "Leçon : la mémoire directe n'est pas nécessaire à l'identité. Pour Butler et Reid, l'identité est simple ; les critères en sont des preuves.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "hume",
      titre: "Hume : le faisceau et la fiction de l'identité",
      blocs: [
        {
          b: "p",
          t: "David Hume consacre à l'identité personnelle une section du *Traité de la nature humaine* (livre I, partie 4, section 6, 1739). Il s'en prend aux philosophes qui disent que nous avons, à chaque instant, une conscience intime de notre **moi**, simple et identique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le faisceau de perceptions", t: "Quand j'entre dans ce que j'appelle moi, je tombe toujours sur une perception particulière (chaleur ou froid, plaisir ou douleur), jamais sur un moi sans perception. L'esprit n'est qu'un **faisceau** ou une collection de perceptions qui se succèdent avec une rapidité inconcevable, dans un flux perpétuel." },
            { titre: "Le théâtre, avec réserve", t: "L'esprit est une sorte de théâtre où les perceptions paraissent, passent et repassent. Mais Hume avertit aussitôt que la comparaison ne doit pas tromper : nous n'avons aucune idée d'un lieu où cette scène se jouerait, ni des matériaux dont il serait fait." },
            { titre: "Une identité fictive", t: "L'identité que nous attribuons à l'esprit est, dit Hume, **fictive**, comme celle que nous attribuons aux plantes et aux corps des animaux. L'imagination passe si facilement d'une perception à l'autre, liées par la **ressemblance** et la **causalité**, qu'elle confond cette succession avec un objet qui demeure." },
            { titre: "La république", t: "Hume compare l'âme à une **république**, dont les membres sont unis par des liens de gouvernement et de subordination, et qui donnent naissance à d'autres membres. Une république peut changer de membres, de lois et de constitution, et rester la même république ; de même, une personne peut changer de caractère et de dispositions sans perdre son identité." },
          ],
        },
        {
          b: "p",
          t: "Pour Hume, la mémoire ne **produit** pas tant l'identité personnelle qu'elle ne la **découvre**, en nous montrant la relation de cause et d'effet entre nos perceptions ; et nous étendons l'identité au-delà de ce dont nous nous souvenons (nous ne nous souvenons pas de nos pensées du 1er janvier 1715, et nous ne doutons pas d'avoir existé ce jour-là). Il en tire une conclusion déflationniste : les questions subtiles sur l'identité personnelle ne peuvent pas être tranchées, et relèvent de la grammaire plutôt que de la philosophie. On retrouvera cette idée chez Parfit (les « questions vides »).",
        },
        {
          b: "rem",
          titre: "Les doutes de l'Appendice (1740)",
          t: "Dans l'Appendice ajouté au troisième livre du *Traité* (1740), Hume avoue que sa théorie le laisse insatisfait : il ne parvient pas à expliquer ce qui **unit** nos perceptions successives. Deux principes qu'il ne peut abandonner sont, dit-il, inconciliables avec cette explication : que toutes nos perceptions distinctes sont des existences distinctes, et que l'esprit ne perçoit jamais de connexion réelle entre des existences distinctes. Les commentateurs discutent encore de ce qui l'inquiétait exactement. La critique du sujet-substance (Hume, Kant, Sartre) est présentée dans la section « Critique du sujet » du chapitre « Inconscient, soi, affects et identité personnelle » ; la théorie bouddhiste du non-soi, souvent rapprochée de Hume, dans « Le soi : récit, reconnaissance et non-soi ».",
        },
        {
          b: "retenir",
          t: [
            "Hume (*Traité* I, 4, 6, 1739) : l'esprit est un faisceau de perceptions ; aucun moi simple n'est perçu.",
            "L'identité de l'esprit est une fiction de l'imagination (ressemblance, causalité), comme celle des plantes et des animaux ; l'âme est comme une république.",
            "Appendice (1740) : Hume ne sait pas expliquer ce qui unit les perceptions.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "continuite",
      titre: "La continuité psychologique",
      blocs: [
        {
          b: "p",
          t: "Les héritiers de Locke ont gardé son idée centrale (l'identité personnelle est affaire de psychologie) et l'ont réformée pour échapper aux objections de Reid et de Butler.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les chaînes de souvenirs (Grice, 1941)", t: "H. P. Grice (« Personal Identity », *Mind*, 1941) remplace le souvenir direct par une **chaîne** d'états de conscience qui se chevauchent : le général se souvient de l'officier, qui se souvient du garçon ; le général appartient donc à la même chaîne que le garçon, même s'il ne se souvient plus du fouet. La relation « appartenir à la même chaîne » est transitive : le paradoxe de Reid disparaît." },
            { titre: "Le quasi-souvenir (Shoemaker, 1970)", t: "Sydney Shoemaker (« Persons and Their Pasts », 1970) répond à Butler avec le **quasi-souvenir** : un état qui ressemble à un souvenir et qui est causé, de la bonne manière, par une expérience passée, sans qu'on présuppose que cette expérience soit la mienne. La mémoire ordinaire est le cas où l'expérience quasi-remémorée est la mienne. On peut alors définir l'identité par des quasi-souvenirs sans cercle." },
            { titre: "Au-delà de la mémoire", t: "La continuité psychologique ne se limite pas aux souvenirs : elle comprend la persistance des croyances, des désirs, du caractère, et le lien entre une intention et l'action qui la réalise plus tard. Les connexions directes forment des chaînes qui se chevauchent : c'est ce que Parfit appellera **connexion** et **continuité** (voir « Parfit : fission, téléportation et ce qui compte »)." },
          ],
        },
        {
          b: "def",
          titre: "critère de la continuité psychologique",
          t: "Une personne P2 à t2 est la même qu'une personne P1 à t1 si et seulement si P2 est **psychologiquement continue** avec P1 : il y a, entre elles, une chaîne de connexions psychologiques directes (quasi-souvenirs, intentions réalisées, croyances et traits conservés) qui se chevauchent, et qui ont la bonne sorte de cause. La plupart des partisans de ce critère y ajoutent une clause de **non-ramification**, dont on verra la raison avec les cas de fission (« Parfit : fission, téléportation et ce qui compte »).",
        },
        {
          b: "ex",
          titre: "Le cas Brownson (Shoemaker, 1963)",
          t: "Dans *Self-Knowledge and Self-Identity* (1963), Shoemaker imagine que les cerveaux de deux hommes, Brown et Robinson, sont retirés pour une opération et remis par erreur : le cerveau de Brown est placé dans le crâne de Robinson. L'homme qui se réveille, qu'on appelle **Brownson**, a le corps de Robinson, mais les souvenirs, le caractère et les projets de Brown. Il reconnaît la femme de Brown, s'étonne de son nouveau visage dans le miroir. La plupart des lecteurs jugent que Brownson **est Brown**. Le cas a fait pencher beaucoup de philosophes vers un critère psychologique, ou du moins cérébral.",
        },
        {
          b: "retenir",
          t: [
            "Grice (1941) : des chaînes de souvenirs qui se chevauchent, relation transitive.",
            "Shoemaker (1970) : le quasi-souvenir, qui ne présuppose pas l'identité ; réponse à Butler.",
            "Continuité psychologique : chaînes de connexions (souvenirs, intentions, croyances, caractère) avec la bonne cause, et non-ramification.",
            "Brownson (Shoemaker, 1963) : le cerveau de Brown dans le corps de Robinson ; on juge que c'est Brown.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "corps-cerveau",
      titre: "Les critères corporel et cérébral",
      blocs: [
        {
          b: "p",
          t: "Face au critère psychologique, d'autres philosophes ont soutenu que l'identité personnelle exige la continuité d'un **corps** ou, au moins, d'un **cerveau**. Bernard Williams (1929-2003) a donné à cette position ses deux arguments les plus célèbres.",
        },
        {
          b: "ex",
          titre: "L'argument de la duplication (Williams, 1956-1957)",
          t: [
            "Dans « Personal Identity and Individuation » (*Proceedings of the Aristotelian Society*, 1956-1957), Williams imagine qu'un homme d'aujourd'hui, Charles, prétend se souvenir de la vie de Guy Fawkes (l'auteur de la Conspiration des poudres, 1605), avec des détails exacts et vérifiables. Faut-il dire que Charles **est** Guy Fawkes ?",
            "Williams répond : s'il est possible que Charles ait ces souvenirs, il est également possible qu'un autre homme, Robert, les ait en même temps. On ne peut pas dire alors qu'ils sont tous deux Guy Fawkes, car ils seraient identiques entre eux, alors qu'ils sont deux. Et rien ne permet de choisir l'un plutôt que l'autre. Donc ni l'un ni l'autre n'est Guy Fawkes ; et si Robert ne s'était pas présenté, la situation de Charles n'aurait pas été différente en elle-même. La ressemblance psychologique ne suffit pas : il faut la continuité d'un corps.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si avoir les souvenirs de Guy Fawkes suffisait pour être Guy Fawkes, Charles et Robert seraient tous deux Guy Fawkes. (hypothèse)",
            "Alors Charles et Robert seraient identiques entre eux (transitivité et symétrie). (logique de l'identité)",
            "Or ils sont deux. (prémisse)",
            "Donc les souvenirs ne suffisent pas à faire l'identité. (conclusion)",
          ],
        },
        {
          b: "ex",
          titre: "Les deux descriptions (« The Self and the Future », 1970)",
          t: [
            "Dans « The Self and the Future » (*Philosophical Review*, 1970), Williams décrit d'abord une expérience d'**échange de corps** : on va transférer les psychologies de A et de B l'un dans le corps de l'autre ; on demande à A, avant l'opération, quel corps-personne doit recevoir une forte somme d'argent et lequel une torture. Il semble raisonnable que A choisisse que l'argent aille au corps de B (qui portera sa psychologie) : on pense que A « suit » sa psychologie.",
            "Puis il décrit autrement la même opération : on t'annonce que demain tu seras torturé ; avant, on effacera tes souvenirs et on te donnera des souvenirs et un caractère qui sont ceux d'un autre. Tu as peur quand même : l'effacement de tes souvenirs ne t'ôte pas la crainte, ce qui suggère que c'est **toi** qui seras torturé, dans ton corps. Or les deux descriptions portent sur la même situation. Williams en conclut que nos intuitions sont instables, et que la crainte, en face de l'avenir, plaide pour le critère corporel.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Le cerveau (Nagel)", t: "Thomas Nagel (*Le point de vue de nulle part*, 1986) envisage que ce à quoi « je » renvoie, en fait, soit mon **cerveau**, dans la mesure où il est ce qui porte la continuité de ma vie mentale : comme l'eau est H₂O, ce que je suis pourrait être découvert par la science plutôt que par l'analyse du mot." },
            { titre: "Le cerveau capable de la psychologie de base (Unger)", t: "Peter Unger (*Identity, Consciousness and Value*, 1990) défend une approche « physique » : je survis tant que demeure, dans une continuité physique, ce qui réalise ma **psychologie de base** (la capacité de penser, de ressentir, de vouloir), même si mes souvenirs et mon caractère disparaissent." },
            { titre: "Les « parties essentielles » du kalām", t: "Les théologiens du kalām classique ont donné, à leur manière, un critère corporel : la réalité de l'homme est un noyau de **parties essentielles** (*ajzāʾ aṣliyya*) qui demeurent alors que le reste du corps se renouvelle. Rāzī l'expose avant de lui préférer l'âme ; voir la section « Rāzī : la réalité de l'homme » du chapitre « Âme et volonté dans la tradition islamique »." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Williams (1956-1957) : la duplication (Charles et Robert) ; la ressemblance psychologique ne suffit pas.",
            "Williams (1970) : deux descriptions d'une même opération ; la peur de la torture plaide pour le corps.",
            "Nagel : « je » pourrait désigner le cerveau. Unger : la continuité physique de ce qui réalise la psychologie de base.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "animalisme",
      titre: "L'animalisme",
      blocs: [
        {
          b: "p",
          t: "L'**animalisme** répond à la question par une thèse sur ce que nous **sommes** : chacun de nous est un animal humain, un organisme vivant de l'espèce *Homo sapiens*. Les conditions de notre persistance sont donc celles d'un organisme : la continuation de sa vie biologique, que la psychologie soit conservée ou non. Ses défenseurs principaux sont Eric Olson (*The Human Animal: Personal Identity Without Psychology*, 1997), Peter van Inwagen (*Material Beings*, 1990, où un être vivant persiste tant que persiste sa vie) et Paul Snowdon (articles depuis 1990, puis *Persons, Animals, Ourselves*, 2014).",
        },
        {
          b: "h",
          t: "L'argument de l'animal pensant",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Il y a un animal humain assis dans ta chaise. (prémisse évidente)",
            "Cet animal pense : il a un cerveau en bon état, de même structure que celui des autres animaux qui pensent. (prémisse)",
            "Tu es l'être qui pense dans ta chaise ; il n'y en a qu'un. (prémisse)",
            "Donc tu es cet animal. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Celui qui refuse la conclusion doit rejeter une prémisse. S'il dit que l'animal ne pense pas, il doit expliquer pourquoi un organisme doté d'un cerveau humain normal ne penserait pas. S'il dit que l'animal pense aussi, mais que je ne suis pas lui, il y a **deux penseurs** dans ma chaise, moi et l'animal : c'est le problème des **penseurs en trop** (*too many thinkers*). Pire, comment saurais-je que je suis la personne et non l'animal, puisque nous avons exactement les mêmes pensées ?",
        },
        {
          b: "h",
          t: "Les objections",
        },
        {
          b: "cartes",
          items: [
            { titre: "La transplantation", t: "Si l'on transplantait ton cerveau (ou ton cerveau supérieur) dans un autre corps, la plupart des gens jugent que **tu** irais avec lui, comme dans le cas Brownson. Selon l'animalisme, tu resterais au contraire l'organisme laissé derrière, privé de pensée. Olson accepte cette conséquence et juge que l'intuition contraire confond la question « que suis-je ? » avec la question « qu'est-ce qui m'importe ? »." },
            { titre: "Le fœtus et l'état végétatif", t: "Si je suis un organisme, j'ai été un fœtus (même sans aucune vie mentale), et je pourrais survivre dans un état végétatif persistant sans aucune pensée. Pour certains, c'est une absurdité ; pour d'autres, c'est un avantage (on sait enfin ce que désigne « je » avant la conscience). Les enjeux moraux de ces conséquences sont discutés." },
            { titre: "Les personnes résiduelles", t: "Mark Johnston (2007) et d'autres imaginent qu'on réduise l'organisme jusqu'à ne garder qu'un cerveau vivant et pensant, maintenu en vie artificiellement. Il y aurait encore un être qui pense ; mais ce n'est plus un organisme. Donc il peut y avoir des penseurs qui ne sont pas des animaux, et l'argument de l'animal pensant perd de sa force." },
            { titre: "Le cadavre", t: "Que devient l'animal à la mort ? Si le cadavre est le même animal, alors l'animal survit à sa vie, contre la thèse que sa persistance est celle de sa vie. Olson répond que l'organisme cesse d'exister à la mort ; le cadavre est une autre chose." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Animalisme (Olson 1997, van Inwagen 1990, Snowdon) : nous sommes des animaux humains ; nous persistons comme organismes.",
            "Argument de l'animal pensant : l'animal pense, je suis le seul penseur dans ma chaise, donc je suis l'animal ; sinon, trop de penseurs.",
            "Objections : la transplantation, le fœtus et l'état végétatif, les personnes résiduelles, le cadavre.",
          ],
        },
      ],
    },
    // ───────────────────────────── 9
    {
      id: "constitution",
      titre: "La vue de la constitution (Baker)",
      blocs: [
        {
          b: "p",
          t: "Lynne Rudder Baker (*Persons and Bodies: A Constitution View*, 2000) cherche une voie entre l'animalisme et le dualisme. Une personne est **constituée** par un animal humain, sans lui être identique, comme une statue est constituée par un bloc de marbre sans lui être identique (la relation de constitution est présentée dans « Changer et durer : persistance, navire de Thésée et constitution »).",
        },
        {
          b: "def",
          titre: "perspective en première personne (Baker)",
          t: "Ce qui fait d'un être une **personne**, selon Baker, est la capacité d'une **perspective en première personne** forte : non seulement avoir un point de vue (un chien en a un), mais se concevoir **soi-même** comme soi-même, par exemple penser « je me demande si je vais mourir ». Une personne persiste tant que persiste la même perspective en première personne.",
        },
        {
          b: "p",
          t: "La vue de la constitution garde l'intuition de la transplantation (la personne irait avec la perspective, donc avec le cerveau qui la réalise) et donne une réponse aux penseurs en trop : l'animal pense, mais de façon **dérivée**, parce qu'il constitue une personne ; il n'y a qu'un penseur au sens premier. Ses critiques répondent qu'avoir des propriétés « de façon dérivée » est une notion obscure, et que deux objets matériels au même lieu restent une difficulté (le problème de la coïncidence).",
        },
        {
          b: "retenir",
          t: [
            "Baker (2000) : la personne est constituée par l'animal humain sans lui être identique, comme la statue par le marbre.",
            "Ce qui fait une personne : la perspective en première personne forte.",
            "Réponse aux penseurs en trop : l'animal pense de façon dérivée. Critique : notion obscure, coïncidence.",
          ],
        },
      ],
    },
    // ───────────────────────────── 10
    {
      id: "methode",
      titre: "Expériences de pensée et cas réels",
      blocs: [
        {
          b: "p",
          t: "Pour trouver ce qui fait l'identité d'une personne, on ne peut pas faire varier à volonté son corps ou sa mémoire. Les philosophes recourent donc à des **expériences de pensée** : des scénarios imaginaires, où l'on sépare ce qui va d'ordinaire ensemble (le cerveau et le corps, le souvenir et l'organisme), pour demander ce que nous dirions. C'est la marque de la discussion sur l'identité personnelle : le prince et le savetier, Brownson, les deux descriptions de Williams, le téléporteur de Parfit.",
        },
        {
          b: "def",
          titre: "expérience de pensée",
          t: "Une **expérience de pensée** est un scénario imaginé, construit pour isoler une variable et soumettre à nos intuitions une question que l'expérience ordinaire ne permet pas de trancher. Elle ne prouve rien par elle-même : elle fournit une **donnée** (ce qu'on est enclin à dire) qu'il faut ensuite interpréter.",
        },
        {
          b: "ex",
          titre: "Dennett : « Où suis-je ? » (1978)",
          t: [
            "Dans « Where Am I? » (*Brainstorms*, 1978), Daniel Dennett se raconte : on lui propose une mission dangereuse ; son cerveau est retiré et conservé vivant dans une cuve à Houston, tandis que son corps, relié par radio à ce cerveau (chaque nerf a un émetteur), part travailler à Tulsa. Où est-il ? Il a l'impression de voir le monde depuis son corps, donc de se trouver là où sont ses yeux ; mais c'est dans la cuve qu'est son cerveau.",
            "L'histoire se complique (on fabrique un double électronique du cerveau, on bascule de l'un à l'autre) et finit par faire douter qu'il y ait une réponse unique. Le récit montre que **le point de vue** (d'où je perçois) et **le support** (ce qui me réalise) peuvent se séparer. Dennett développera plus tard l'idée d'un soi comme « centre de gravité narratif » (voir « Le soi : récit, reconnaissance et non-soi »).",
          ],
        },
        {
          b: "p",
          t: "Kathleen Wilkes (*Real People: Personal Identity without Thought Experiments*, 1988) fait une objection de méthode : les expériences de pensée supposent des conditions (une réplique parfaite, une psychologie identique sans cerveau) qui nous éloignent de ce que nos concepts sont faits pour traiter ; nos intuitions y sont peu fiables. Elle propose de partir de **cas réels**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Phineas Gage (1848)", t: "Une barre de fer lui traverse le crâne (lobes frontaux). Il survit, mais, selon ses proches, son caractère change. Cas classique pour dire que le caractère dépend du cerveau ; les détails de sa vie ultérieure sont plus incertains qu'on ne le dit souvent." },
            { titre: "Henry Molaison (H. M.)", t: "Opéré en 1953 (ablation des régions temporales médianes), il perd la capacité de former de nouveaux souvenirs durables, tout en gardant une personnalité reconnaissable et des savoir-faire. Il montre que la mémoire des événements n'est pas toute la continuité psychologique." },
            { titre: "Clive Wearing", t: "Après une encéphalite en 1985, ce musicien ne retient presque rien au-delà de quelques secondes et a perdu une grande part de son passé ; mais il reste musicien et reconnaît sa femme avec émotion. Cas évoqué contre un critère purement mnésique." },
            { titre: "Le trouble dissociatif de l'identité", t: "Aussi appelé « personnalités multiples » : plusieurs états de personnalité avec des mémoires séparées. La réalité et la fréquence du diagnostic sont discutées par les cliniciens ; pour la philosophie, c'est l'homme du jour et l'homme de la nuit de Locke devenu réel : la question « une personne ou plusieurs ? » se pose pour de vrai." },
          ],
        },
        {
          b: "ex",
          titre: "La démence et les directives anticipées",
          t: "Une femme atteinte d'une démence avancée semble heureuse, mais n'a plus ses souvenirs ni ses valeurs d'autrefois ; avant sa maladie, elle avait demandé qu'on ne la soigne pas en cas d'infection grave. Faut-il suivre sa volonté passée ? Ronald Dworkin (*Life's Dominion*, 1993) soutient qu'il faut respecter l'autonomie passée, car c'est la **même** personne, et sa vie forme un tout dont elle avait le souci. Rebecca Dresser répond que, si la continuité psychologique est très faible, il n'est pas évident que la personne d'aujourd'hui soit liée par les choix d'une personne si différente. Le désaccord dépend en partie du critère d'identité qu'on adopte : l'animalisme dit clairement « c'est la même », un critère psychologique strict hésite.",
        },
        {
          b: "p",
          t: "On peut répondre à Wilkes que les cas réels et les cas imaginaires **mettent tous deux à l'épreuve** nos intuitions, et qu'il n'y a pas plus à tirer d'un cas réel que d'un cas imaginaire pour analyser un *concept*. Les cas réels ont deux avantages : on peut les étudier, et ils rappellent que nos concepts doivent s'accorder aux faits de la psychologie. Les cas imaginaires ont l'avantage de la netteté. La meilleure méthode emploie les deux.",
        },
        {
          b: "piege",
          titre: "Une intuition n'est pas une preuve",
          t: "Dire « on dirait que la réplique n'est pas moi » rapporte une réaction. Cette réaction peut s'expliquer par notre éducation, par la peur de la mort, ou par les mots que nous avons : ce que **nous dirions** ne décide pas de ce qui **est**. Les deux descriptions de Williams le montrent : la même situation, décrite autrement, suscite des intuitions opposées.",
        },
        {
          b: "retenir",
          t: [
            "Expérience de pensée : un scénario qui isole une variable ; une donnée, non une preuve.",
            "Dennett (1978) : le point de vue et le support peuvent se séparer.",
            "Wilkes (1988) : partir des cas réels (Gage, H. M., Clive Wearing, dissociation). La démence pose une question pratique (Dworkin, Dresser).",
            "Cas réels et imaginaires mettent tous deux nos intuitions à l'épreuve ; la description change l'intuition.",
          ],
        },
      ],
    },
    // ───────────────────────────── 11
    {
      id: "bilan",
      titre: "Bilan, et ce que le débat apporte à la théologie",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Le critère psychologique", t: "Pour lui : les cas de transplantation (Brownson), le lien avec ce qui nous importe. Contre lui : la duplication (Williams), la circularité si l'on n'emploie pas le quasi-souvenir, et les cas de fission (chapitre suivant)." },
            { titre: "Le critère corporel ou cérébral", t: "Pour lui : la peur de la torture (Williams 1970), le rapport à la science. Contre lui : l'intuition de Brownson pour le corps entier ; pour le cerveau, la question de savoir quelle part de cerveau suffit." },
            { titre: "L'animalisme", t: "Pour lui : l'argument de l'animal pensant, la simplicité. Contre lui : la transplantation, les personnes résiduelles." },
            { titre: "L'âme comme fait ultime", t: "Pour elle : l'unité et la simplicité de la conscience (Butler, Reid), la résistance aux cas de duplication. Contre elle : l'absence de critère pour savoir si c'est la même âme, et l'objection de Parfit (chapitre suivant)." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: [
            "Le débat clarifie ce que suppose la croyance en la responsabilité devant Dieu : la personne jugée doit être **la même** que celle qui a agi. Un critère purement mnésique (Locke pris à la lettre) rendrait la responsabilité dépendante de la mémoire ; la tradition islamique ne l'admet pas : l'oubli peut excuser un acte, il n'en change pas l'auteur.",
            "Les théologiens et philosophes de l'islam ont défendu deux grandes réponses, qui ont leurs équivalents modernes : un critère corporel (les parties essentielles du kalām) et l'âme comme porteuse de l'identité (Avicenne, Rāzī dans ses dernières œuvres, al-Ghazālī). Elles sont exposées dans « Âme et volonté dans la tradition islamique », et leur rôle dans la résurrection dans « Mort, résurrection et identité : le même ou un semblable ? ». Le débat moderne montre que le dualiste n'a pas à prétendre que nos critères **découvrent** l'âme : ils en sont des signes, comme Reid le disait déjà.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Aucun critère ne s'impose sans coût : chacun a ses cas favorables et ses contre-exemples.",
            "La responsabilité devant Dieu suppose l'identité de l'agent et du jugé ; l'oubli n'abolit pas l'identité.",
            "Kalām (parties essentielles) et philosophes (l'âme) ont leurs équivalents modernes : critère corporel et fait ultime.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    { id: "e01", niveau: 1, notions: ["probleme"], type: "qcm", question: "Qu'est-ce qu'un critère d'identité personnelle ?",
      options: [
        o("Une condition nécessaire et suffisante pour qu'une personne à un moment soit la même qu'une personne à un autre moment", "C'est la définition donnée dans le cours.", true),
        o("Un moyen de reconnaître quelqu'un, comme son visage", "C'est un signe de l'identité, non ce en quoi elle consiste."),
        o("La liste des traits qui font la personnalité de quelqu'un", "Cela relève de la question de la caractérisation (« qui suis-je ? »)."),
        o("Une définition du mot « personne »", "Le critère porte sur la persistance, non sur la définition du mot."),
      ] },
    { id: "e02", niveau: 1, notions: ["locke-personne"], type: "qcm", question: "Selon Locke, qu'est-ce qui fait qu'une personne est la même à travers le temps ?",
      options: [
        o("La conscience, qui s'étend au passé par le souvenir", "L'identité s'étend aussi loin que cette conscience.", true),
        o("Le même corps", "Locke distingue l'homme (le corps vivant) et la personne."),
        o("La même âme", "L'âme de Nestor sans sa conscience ne ferait pas la même personne."),
        o("Le même nom", "Le nom n'est pas un critère pour Locke."),
      ] },
    { id: "e03", niveau: 1, notions: ["locke-degres"], type: "vraifaux", affirmation: "Pour Locke, une masse d'atomes cesse d'être la même masse si on lui ôte ou lui ajoute un atome.", juste: true,
      pourquoi: "L'identité d'une masse est celle de ses atomes ; celle d'une plante ou d'un animal, au contraire, est celle d'une vie continuée à travers des parties qui changent." },
    { id: "e04", niveau: 1, notions: ["butler-reid"], type: "qcm", question: "Quelle objection Butler (1736) fait-il au critère de Locke ?",
      options: [
        o("Il est circulaire : le souvenir présuppose l'identité et ne peut la constituer", "Je ne me souviens que de ce que j'ai vécu.", true),
        o("Il viole la transitivité de l'identité", "C'est l'objection de Reid."),
        o("Il ne tient pas compte du cerveau", "Butler n'avance pas cette objection."),
        o("Il fait de l'homme un animal", "Ce n'est pas l'objection de Butler."),
      ] },
    { id: "e05", niveau: 1, notions: ["hume"], type: "qcm", question: "Que trouve Hume quand il « entre dans ce qu'il appelle moi » ?",
      options: [
        o("Toujours une perception particulière, jamais un moi sans perception", "D'où sa thèse du faisceau de perceptions.", true),
        o("Un moi simple et identique", "C'est la thèse qu'il critique."),
        o("Une âme immatérielle", "Il ne perçoit aucune substance."),
        o("Son cerveau", "Ce n'est pas ce qu'il décrit."),
      ] },
    { id: "e06", niveau: 1, notions: ["animalisme"], type: "qcm", question: "Que soutient l'animalisme ?",
      options: [
        o("Que chacun de nous est un animal humain, et persiste comme un organisme vivant", "Thèse d'Olson, van Inwagen, Snowdon.", true),
        o("Que les animaux sont des personnes", "La thèse porte sur ce que nous sommes, non sur les animaux en général."),
        o("Que l'identité tient à la mémoire", "C'est le critère psychologique."),
        o("Que nous sommes des âmes", "C'est la thèse du fait ultime."),
      ] },
    { id: "e07", niveau: 1, notions: ["methode"], type: "vraifaux", affirmation: "Une expérience de pensée suffit à prouver une thèse sur l'identité personnelle.", juste: false,
      pourquoi: "Elle fournit une donnée (ce que nous sommes enclins à dire), qu'il faut interpréter. Les deux descriptions de Williams montrent que l'intuition dépend de la façon de décrire la situation." },
    { id: "e08", niveau: 1, notions: ["continuite"], type: "qcm", question: "Dans le cas imaginé par Shoemaker (1963), qui est Brownson ?",
      options: [
        o("L'homme qui a le corps de Robinson et le cerveau de Brown", "Il a les souvenirs et le caractère de Brown.", true),
        o("L'homme qui a le corps de Brown et le cerveau de Robinson", "C'est l'inverse."),
        o("Un troisième homme, sans rapport avec eux", "Il est issu de l'échange des cerveaux."),
        o("Une réplique de Brown faite sur Mars", "C'est le cas du téléporteur, chez Parfit."),
      ] },
    // ── niveau 2
    { id: "e09", niveau: 2, notions: ["locke-degres"], type: "qcm", question: "Que veut montrer Locke avec le perroquet raisonnable ?",
      options: [
        o("Que le mot « homme » désigne un animal d'une certaine forme, non seulement un être raisonnable", "D'où la nécessité de distinguer l'homme et la personne.", true),
        o("Que les perroquets sont des personnes", "Locke dit qu'on l'appellerait un perroquet raisonnable, non un homme."),
        o("Que la mémoire n'existe pas chez les animaux", "Ce n'est pas le propos."),
        o("Que l'âme passe d'un corps à l'autre", "C'est un autre exemple."),
      ] },
    { id: "e10", niveau: 2, notions: ["locke-personne"], type: "qcm", question: "Que montre l'exemple du prince et du savetier ?",
      options: [
        o("Que la même personne (le prince) peut se trouver dans le corps d'un autre homme (le savetier)", "La personne suit la conscience ; l'homme suit le corps vivant.", true),
        o("Que le savetier devient prince par décision juridique", "Il ne s'agit pas d'une décision juridique."),
        o("Que l'âme est le critère de l'identité", "Locke dit que c'est la conscience, non la substance."),
        o("Que le corps détermine la personne", "C'est l'inverse."),
      ] },
    { id: "e11", niveau: 2, notions: ["locke-personne"], type: "qcm", question: "Qu'est-ce que l'homme du jour et l'homme de la nuit, chez Locke ?",
      options: [
        o("Deux consciences sans communication dans un même corps, qui feraient deux personnes en un seul homme", "Un cas qui annonce le dédoublement de personnalité.", true),
        o("Un homme qui travaille le jour et dort la nuit", "Le cas suppose deux consciences distinctes."),
        o("Le prince et le savetier", "C'est un autre exemple."),
        o("Deux hommes qui partagent un souvenir", "Ce n'est pas le cas décrit."),
      ] },
    { id: "e12", niveau: 2, notions: ["locke-personne"], type: "qcm", question: "Pourquoi Locke dit-il que « personne » est un terme de tribunal (*forensic*) ?",
      options: [
        o("Parce qu'il désigne ce à quoi s'attachent la responsabilité, le mérite, la récompense et la punition", "La personne est le sujet de l'imputation.", true),
        o("Parce que seuls les juges peuvent dire qui est une personne", "Ce n'est pas le sens."),
        o("Parce que le mot vient du droit romain", "L'étymologie (*persona*) n'est pas la raison donnée par Locke."),
        o("Parce que les animaux sont jugés aussi", "Ce n'est pas son propos."),
      ] },
    { id: "e13", niveau: 2, notions: ["butler-reid"], type: "nombre", question: "Dans l'exemple de Reid, combien de liens de souvenir direct le récit contient-il (l'officier qui se souvient du garçon, etc.) ?", reponse: 2,
      pourquoi: "L'officier se souvient du garçon fouetté ; le général se souvient de l'officier qui prend l'étendard. Le général ne se souvient pas du garçon : c'est le lien manquant." },
    { id: "e14", niveau: 2, notions: ["hume"], type: "qcm", question: "À quoi Hume compare-t-il l'âme, pour expliquer qu'elle peut changer en restant la même ?",
      options: [
        o("À une république, qui change de membres, de lois et de constitution sans cesser d'être la même", "Les membres sont unis par des liens de gouvernement et de subordination.", true),
        o("À une machine", "C'est une image de Locke pour l'animal."),
        o("À une ligne continue", "C'est l'image de Mullā Ṣadrā."),
        o("À un navire", "Le navire de Thésée n'est pas l'image de Hume ici."),
      ] },
    { id: "e15", niveau: 2, notions: ["continuite"], type: "qcm", question: "Comment Grice (1941) répond-il au paradoxe de Reid ?",
      options: [
        o("En remplaçant le souvenir direct par une chaîne de souvenirs qui se chevauchent, relation transitive", "Le général est dans la même chaîne que le garçon.", true),
        o("En niant la transitivité de l'identité", "Il la conserve."),
        o("En introduisant le quasi-souvenir", "C'est Shoemaker, en réponse à Butler."),
        o("En choisissant le critère corporel", "Il reste dans le cadre psychologique."),
      ] },
    { id: "e16", niveau: 2, notions: ["corps-cerveau"], type: "qcm", question: "Dans l'argument de Williams (1956-1957), pourquoi Charles n'est-il pas Guy Fawkes, même s'il a ses souvenirs ?",
      options: [
        o("Parce qu'un autre, Robert, pourrait avoir les mêmes souvenirs ; tous deux ne peuvent être Guy Fawkes, et rien ne permet de choisir", "La ressemblance psychologique ne suffit pas.", true),
        o("Parce que Guy Fawkes n'a jamais existé", "Il a existé (Conspiration des poudres, 1605)."),
        o("Parce que les souvenirs de Charles sont faux", "Le cas suppose des détails exacts."),
        o("Parce que Charles n'a pas d'âme", "L'argument n'invoque pas l'âme."),
      ] },
    // ── niveau 3
    { id: "e17", niveau: 3, notions: ["continuite", "butler-reid"], type: "qcm", question: "Pourquoi le quasi-souvenir répond-il à l'objection de Butler ?",
      options: [
        o("Parce qu'il est causé de la bonne manière par une expérience passée sans qu'on présuppose qu'elle soit la mienne", "On peut alors définir l'identité par des quasi-souvenirs sans cercle.", true),
        o("Parce qu'il porte sur le futur", "Il porte sur le passé."),
        o("Parce qu'il est toujours vrai", "Ce n'est pas ce qui écarte le cercle."),
        o("Parce qu'il réside dans le corps", "Ce n'est pas la question."),
      ] },
    { id: "e18", niveau: 3, notions: ["butler-reid"], type: "qcm", question: "Quelle leçon générale tire-t-on du paradoxe de Reid ?",
      options: [
        o("La mémoire directe n'est pas une condition nécessaire de l'identité personnelle", "L'absence de souvenir n'empêche pas l'identité, si l'identité est transitive.", true),
        o("L'identité n'est pas transitive", "C'est une propriété de l'identité au sens strict."),
        o("Le général n'est pas le garçon", "C'est ce que le critère de Locke donne, et que l'argument met en cause."),
        o("La mémoire est une condition suffisante", "L'argument de Williams conteste même cela."),
      ] },
    { id: "e19", niveau: 3, notions: ["hume"], type: "qcm", question: "Qu'avoue Hume dans l'Appendice de 1740 ?",
      options: [
        o("Qu'il ne parvient pas à expliquer ce qui unit nos perceptions successives", "Deux de ses principes lui semblent inconciliables avec son explication.", true),
        o("Qu'il croit finalement à un moi simple", "Il ne revient pas à cette thèse."),
        o("Que la mémoire produit l'identité", "Il disait qu'elle la découvre plutôt."),
        o("Que l'âme est le cerveau", "Ce n'est pas son propos."),
      ] },
    { id: "e20", niveau: 3, notions: ["corps-cerveau"], type: "qcm", question: "Que veut montrer Williams avec les deux descriptions de la même opération (1970) ?",
      options: [
        o("Que nos intuitions sur l'identité sont instables, et que la crainte de la torture plaide pour le critère corporel", "Décrite autrement, la même situation suscite une intuition opposée.", true),
        o("Que l'échange de corps est impossible", "Il le suppose possible pour raisonner."),
        o("Que la mémoire est le seul critère", "La seconde description va contre."),
        o("Que l'argent compte plus que la douleur", "Ce n'est pas le propos."),
      ] },
    { id: "e21", niveau: 3, notions: ["animalisme"], type: "qcm", question: "Qu'appelle-t-on le problème des « penseurs en trop » ?",
      options: [
        o("Si l'animal dans ma chaise pense et que je ne suis pas lui, il y a deux penseurs dans ma chaise", "Et je ne pourrais pas savoir lequel je suis.", true),
        o("Il y a trop de philosophes de l'identité", "Ce n'est pas le problème."),
        o("Le cerveau a deux hémisphères", "C'est un autre sujet (le cerveau divisé)."),
        o("Les animaux ne pensent pas", "C'est une prémisse que l'animaliste rejette."),
      ] },
    { id: "e22", niveau: 3, notions: ["animalisme"], type: "qcm", question: "Quelle objection la transplantation du cerveau fait-elle à l'animalisme ?",
      options: [
        o("On juge que la personne irait avec le cerveau, alors que, selon l'animalisme, elle resterait l'organisme laissé derrière", "Olson accepte la conséquence et distingue ce que je suis et ce qui m'importe.", true),
        o("Elle montre que les animaux n'ont pas de cerveau", "Ce n'est pas l'objection."),
        o("Elle prouve l'existence de l'âme", "Elle ne prouve rien de tel."),
        o("Elle montre que l'identité est transitive", "Ce n'est pas la question."),
      ] },
    { id: "e23", niveau: 3, notions: ["constitution"], type: "qcm", question: "Selon Baker (2000), qu'est-ce qui fait d'un être une personne ?",
      options: [
        o("La capacité d'une perspective en première personne forte : se concevoir soi-même comme soi-même", "Un chien a un point de vue, mais ne se pense pas comme soi.", true),
        o("Le fait d'être un animal humain", "Baker distingue la personne de l'animal qui la constitue."),
        o("La possession d'une âme immatérielle", "Baker cherche une voie entre animalisme et dualisme."),
        o("La mémoire de toute sa vie", "Ce n'est pas son critère."),
      ] },
    { id: "e24", niveau: 3, notions: ["methode"], type: "qcm", question: "Quelle objection de méthode Kathleen Wilkes (1988) fait-elle aux expériences de pensée ?",
      options: [
        o("Elles supposent des conditions si éloignées de notre monde que nos intuitions y sont peu fiables ; mieux vaut partir des cas réels", "D'où le titre *Real People*.", true),
        o("Elles sont trop coûteuses à réaliser", "Ce sont des scénarios imaginaires."),
        o("Elles prouvent toujours le dualisme", "Ce n'est pas son objection."),
        o("Elles ne concernent pas les personnes", "Elles portent bien sur les personnes."),
      ] },
    // ── niveau 4
    { id: "e25", niveau: 4, notions: ["butler-reid"], type: "validite", premisses: ["b = a", "c = b"], conclusion: "c = a",
      explication: "Valide : c'est la transitivité de l'identité (a : le garçon, b : l'officier, c : le général). Si l'on accepte les deux prémisses du critère de Locke, il faut accepter la conclusion, que ce même critère rejette." },
    { id: "e26", niveau: 4, notions: ["butler-reid"], type: "formaliser", phrase: "Le général est l'officier, et l'officier est le garçon.", dictionnaire: { a: "le garçon", b: "l'officier", c: "le général" }, attendue: "c = b ∧ b = a" },
    { id: "e27", niveau: 4, notions: ["locke-personne"], type: "qcm", question: "Que dit Locke de l'ivrogne puni pour un acte dont il ne se souvient pas ?",
      options: [
        o("Les tribunaux humains le punissent parce qu'ils ne peuvent pas savoir s'il dit vrai ; au Jugement, nul n'aura à répondre de ce dont il n'a pas conscience", "Locke maintient son critère et explique la pratique des tribunaux.", true),
        o("Il n'est pas la même personne et ne doit jamais être puni", "Locke explique pourquoi les tribunaux le punissent."),
        o("Il est puni parce que l'homme est le même animal", "Ce n'est pas la raison donnée."),
        o("L'ivresse fait perdre l'âme", "Locke ne le dit pas."),
      ] },
    { id: "e28", niveau: 4, notions: ["locke-personne", "probleme"], type: "qcm", question: "En quoi la tradition islamique se sépare-t-elle d'un critère purement mnésique de la responsabilité ?",
      options: [
        o("L'oubli peut excuser un acte, mais il n'en change pas l'auteur : celui qui a oublié reste celui qui a agi", "Le croyant demande à ne pas être saisi pour ce qu'il a oublié (2:286) : c'est une excuse, non une autre personne.", true),
        o("Elle nie que l'oubli existe", "Elle en parle expressément."),
        o("Elle soutient que l'on n'est responsable que de ce dont on se souvient", "Ce serait le critère mnésique strict."),
        o("Elle ne lie pas la rétribution à l'identité", "La rétribution suppose que le jugé soit l'agent."),
      ] },
    { id: "e29", niveau: 4, notions: ["corps-cerveau"], type: "validite", premisses: ["c = g → r = g", "c ≠ r"], conclusion: "c ≠ g",
      explication: "Valide. Si c = g, alors r = g (première prémisse), donc c = r (symétrie et transitivité), ce qui contredit c ≠ r. Avec c : Charles, r : Robert, g : Guy Fawkes, c'est la forme de l'argument de la duplication : si Charles était Guy Fawkes en vertu de ses souvenirs, Robert le serait aussi au même titre." },
    { id: "e30", niveau: 4, notions: ["animalisme"], type: "validite", premisses: ["Aa", "Pa", "∀x(Px → x = m)"], conclusion: "Am",
      explication: "Valide : a est un animal (A) qui pense (P) ; tout ce qui pense dans ma chaise est moi (m) ; donc a = m, et par la loi de Leibniz je suis un animal. C'est l'argument de l'animal pensant : pour le refuser, il faut nier une prémisse." },
    { id: "e31", niveau: 4, notions: ["constitution", "animalisme"], type: "qcm", question: "Comment la vue de la constitution répond-elle au problème des penseurs en trop ?",
      options: [
        o("L'animal pense, mais de façon dérivée, parce qu'il constitue une personne ; il n'y a qu'un penseur au sens premier", "Les critiques jugent la notion de propriété dérivée obscure.", true),
        o("En niant que l'animal existe", "Baker admet l'animal."),
        o("En admettant deux penseurs indépendants", "C'est ce qu'elle veut éviter."),
        o("En identifiant la personne à l'animal", "Ce serait l'animalisme."),
      ] },
    { id: "e32", niveau: 4, notions: ["methode"], type: "qcm", question: "Dans le débat sur la démence et les directives anticipées, que soutient Ronald Dworkin (*Life's Dominion*, 1993) ?",
      options: [
        o("Qu'il faut respecter l'autonomie passée de la personne, car c'est la même personne et sa vie forme un tout", "Rebecca Dresser conteste ce lien quand la continuité psychologique est très faible.", true),
        o("Que la personne démente est une autre personne", "C'est plutôt la direction de l'objection de Dresser."),
        o("Que les directives anticipées n'ont aucune valeur", "Il leur en donne une grande."),
        o("Que la démence prouve l'animalisme", "Il ne raisonne pas ainsi."),
      ] },
    // ── niveau 5
    { id: "e33", niveau: 5, notions: ["continuite"], type: "qcm", question: "Pourquoi la relation « appartenir à la même chaîne de souvenirs qui se chevauchent » est-elle mieux adaptée que « se souvenir directement » pour définir l'identité ?",
      options: [
        o("Parce qu'elle est transitive, comme l'identité, alors que « se souvenir directement de » ne l'est pas", "Un critère d'identité doit avoir les propriétés formelles de l'identité.", true),
        o("Parce qu'elle est plus facile à vérifier", "Elle n'est pas plus facile à vérifier."),
        o("Parce qu'elle ne fait pas intervenir la mémoire", "Elle est faite de souvenirs."),
        o("Parce qu'elle est symétrique, contrairement à l'identité", "L'identité est symétrique."),
      ] },
    { id: "e34", niveau: 5, notions: ["corps-cerveau", "continuite"], type: "qcm", question: "Le cas Brownson et l'argument de la duplication tirent dans des sens opposés. Quelle position garde le meilleur des deux ?",
      options: [
        o("Un critère qui exige une continuité psychologique portée par le même cerveau (et non une simple ressemblance)", "Brownson garde le cerveau de Brown ; Charles et Robert n'ont qu'une ressemblance psychologique.", true),
        o("Le critère du corps entier", "Il donne le mauvais résultat pour Brownson, selon la plupart."),
        o("Le critère de la ressemblance psychologique seule", "La duplication le réfute."),
        o("Le critère du nom", "Ce n'est pas un critère sérieux."),
      ] },
    { id: "e35", niveau: 5, notions: ["hume", "locke-degres"], type: "qcm", question: "Hume et Locke traitent tous deux de l'identité des plantes et des animaux. Où est la différence ?",
      options: [
        o("Pour Locke, une vie continuée fonde une identité réelle ; pour Hume, l'identité attribuée aux plantes, aux animaux et à l'esprit est une fiction de l'imagination", "Hume étend à l'esprit le caractère fictif qu'il prête aux vivants.", true),
        o("Locke nie que les plantes persistent", "Il dit que le chêne reste le même chêne."),
        o("Hume fonde l'identité sur l'âme", "Il nie qu'on perçoive un moi simple."),
        o("Il n'y a aucune différence", "Leurs positions sur le statut de cette identité diffèrent."),
      ] },
    { id: "e36", niveau: 5, notions: ["animalisme", "methode"], type: "qcm", question: "Quelle réponse le cas de la démence avancée reçoit-il, selon l'animalisme ?",
      options: [
        o("C'est clairement la même personne : le même organisme vivant demeure", "Un critère psychologique strict, au contraire, hésite.", true),
        o("Ce n'est plus la même personne", "C'est ce qu'un critère psychologique strict pourrait dire."),
        o("La question n'a pas de sens", "L'animalisme y répond nettement."),
        o("Cela dépend des directives anticipées", "Elles ne décident pas de l'identité."),
      ] },
    { id: "e37", niveau: 5, notions: ["animalisme"], type: "qcm", question: "Pourquoi les « personnes résiduelles » (Johnston, 2007) affaiblissent-elles l'argument de l'animal pensant ?",
      options: [
        o("Parce qu'elles seraient des êtres qui pensent sans être des organismes ; donc tout penseur n'est pas un animal", "Le lien entre penser et être un animal se défait.", true),
        o("Parce qu'elles prouvent que l'animal ne pense pas", "Elles ne prouvent pas cela."),
        o("Parce qu'elles sont des âmes séparées", "Le cas est celui d'un cerveau maintenu en vie."),
        o("Parce qu'elles sont des répliques", "Le cas n'est pas une réplique."),
      ] },
    { id: "e38", niveau: 5, notions: ["butler-reid", "probleme"], type: "qcm", question: "Pour Butler et Reid, quel est le statut des critères (le corps, le souvenir) ?",
      options: [
        o("Ce sont des preuves ou des signes de l'identité, non ce en quoi elle consiste ; l'identité est simple et indivisible", "C'est l'ancêtre de la thèse du fait ultime (Swinburne).", true),
        o("Ce sont des définitions de l'identité", "C'est ce qu'ils refusent."),
        o("Ce sont des fictions de l'imagination", "C'est la position de Hume."),
        o("Ce sont des conventions juridiques", "Ce n'est pas leur position."),
      ] },
    { id: "e39", niveau: 5, notions: ["locke-personne", "methode"], type: "qcm", question: "Quel cas réel correspond le mieux à l'homme du jour et à l'homme de la nuit de Locke ?",
      options: [
        o("Le trouble dissociatif de l'identité : plusieurs états de personnalité avec des mémoires séparées", "La question « une personne ou plusieurs ? » s'y pose pour de vrai.", true),
        o("Phineas Gage", "Son cas porte sur un changement de caractère, non sur deux consciences alternées."),
        o("Henry Molaison", "Son cas porte sur la formation de nouveaux souvenirs."),
        o("Le cas Brownson", "C'est une expérience de pensée."),
      ] },
    { id: "e40", niveau: 5, notions: ["probleme", "corps-cerveau"], type: "qcm", question: "À quelle position moderne correspond la thèse du kalām classique selon laquelle la réalité de l'homme est un noyau de parties essentielles qui demeurent ?",
      options: [
        o("À un critère corporel : l'identité tient à la persistance d'une partie matérielle déterminée", "Rāzī l'expose avant de lui préférer l'âme.", true),
        o("Au critère psychologique", "Les parties essentielles sont matérielles."),
        o("À l'animalisme au sens strict", "L'animalisme ne retient pas un noyau de parties, mais la vie de l'organisme."),
        o("À la théorie du faisceau", "Elle nie toute chose qui demeure."),
      ] },
  ],
};
