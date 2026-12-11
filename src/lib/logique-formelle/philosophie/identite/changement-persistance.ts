import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const changementPersistance: Chapitre = {
  id: "changement-persistance",
  titre: "Changer et durer : persistance, navire de Thésée et constitution",
  resume:
    "Comment une chose peut-elle rester la même en changeant ? Le problème du changement (la loi de Leibniz contre la feuille verte puis rousse) et les cinq manières d'en sortir ; l'argument de la croissance (Épicharme, stoïciens et académiciens) ; le navire de Thésée et l'éventail de ses solutions ; les propriétés intrinsèques temporaires (Lewis), endurantisme, perdurantisme et théorie des étapes, leurs arguments et leurs objections ; la persistance des vivants (Locke, van Inwagen) ; la coïncidence et la constitution (Dion et Théon, Tib et Tibbles, le problème du fondement) ; la recréation continue du kalām en contrepoint.",
  notions: [
    { id: "changement", nom: "Le problème du changement et ses issues" },
    { id: "croissance", nom: "L'argument de la croissance" },
    { id: "thesee", nom: "Le navire de Thésée et ses solutions" },
    { id: "intrinseques", nom: "Les propriétés intrinsèques temporaires" },
    { id: "theories", nom: "Endurantisme, perdurantisme, théorie des étapes" },
    { id: "arguments", nom: "Arguments et objections sur la persistance" },
    { id: "vivants", nom: "La persistance des vivants" },
    { id: "coincidence", nom: "Coïncidence et constitution : Dion et Théon, Tib et Tibbles" },
    { id: "fondement", nom: "Le problème du fondement et les positions sur la constitution" },
    { id: "kalam", nom: "La recréation continue en contrepoint" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "changement",
      titre: "Le problème du changement",
      blocs: [
        {
          b: "p",
          t: "En mai, la feuille du tilleul est verte ; en octobre, elle est rousse. On dit : **c'est la même feuille**, elle a changé de couleur. Or la loi de Leibniz dit que si a = b, tout ce qui est vrai de a est vrai de b. La feuille de mai est verte, celle d'octobre ne l'est pas : elles ne seraient donc pas identiques. Le changement semble incompatible avec l'identité. C'est le problème que Parménide résolvait en niant le changement et qu'Héraclite résolvait, selon certaines lectures, en niant que les choses restent les mêmes.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La feuille de mai est identique à la feuille d'octobre. (sens commun)",
            "La feuille de mai est verte, la feuille d'octobre n'est pas verte. (constat)",
            "Si a = b, tout ce qui est vrai de a est vrai de b. (loi de Leibniz)",
            "Donc la feuille d'octobre est verte et n'est pas verte. (contradiction)",
          ],
        },
        {
          b: "p",
          t: "Il faut rejeter l'une des prémisses ou en préciser le sens. Cinq issues ont été proposées ; les sections suivantes en développent les principales.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Substance et accident (Aristote)", t: "La feuille est une substance qui demeure ; la couleur est un accident qui change. Être vert n'est pas une propriété de la feuille tout court : c'est un accident qui lui appartient à un moment. Exposé dans le chapitre « Substance, accident, matière et forme » du domaine « Métaphysique »." },
            { titre: "2. Relativiser au temps", t: "La feuille n'est pas « verte » tout court : elle est *verte-en-mai* et *rousse-en-octobre*. Ces deux propriétés ne se contredisent pas. La couleur devient une relation entre la feuille et un moment." },
            { titre: "3. Les parties temporelles", t: "Ce qui est vert, c'est la **partie temporelle** de mai de la feuille ; ce qui est roux, sa partie d'octobre. La feuille entière est un ver étendu dans le temps, qui a des parties différentes à des moments différents, comme une route a des tronçons différents en des lieux différents." },
            { titre: "4. Le présentisme", t: "Seul le présent existe. En octobre, la feuille *est* rousse et *a été* verte : « avoir été vert » n'est pas « être vert ». Il n'y a pas de contradiction, puisque les propriétés passées ne sont pas des propriétés présentes." },
            { titre: "5. Nier la persistance", t: "La feuille de mai et celle d'octobre sont deux choses distinctes, que nous regroupons sous un même nom par commodité (Hume, et en un sens tout autre la recréation continue du kalām)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Problème : la loi de Leibniz semble interdire qu'une même chose ait des propriétés incompatibles à deux moments.",
            "Issues : substance et accident ; relativiser au temps ; parties temporelles ; présentisme ; nier la persistance.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "croissance",
      titre: "L'argument de la croissance",
      blocs: [
        {
          b: "p",
          t: "Les Grecs connaissaient une version comique du problème. Le poète Épicharme (Ve siècle av. J.-C.), selon Diogène Laërce, met en scène un débiteur qui refuse de payer : si à un nombre on ajoute ou retranche quelque chose, ce n'est plus le même nombre ; or l'homme gagne et perd sans cesse de la matière ; il n'est donc plus celui qui a emprunté. Le créancier le frappe ; quand le débiteur se plaint, le créancier répond qu'il n'est plus celui qui a frappé.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une chose qui gagne ou perd des parties n'est plus la même (comme un nombre auquel on ajoute une unité). (prémisse)",
            "Tout corps vivant gagne et perd sans cesse des parties. (prémisse)",
            "Donc aucun corps vivant ne reste le même d'un moment à l'autre ; rien ne croît, puisque ce qui serait plus grand n'est plus la même chose. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Cet **argument de la croissance** (*auxanomenos logos*) a été repris par les académiciens contre les stoïciens. Les stoïciens répondaient en distinguant deux choses en chaque individu : sa **substance** matérielle, qui change sans cesse, et l'**individu proprement qualifié**, qui demeure. Ce qui croît, ce n'est pas la matière (qui est remplacée), c'est l'individu, qui reste le même pendant que sa matière change. C'est une première forme de la distinction entre une chose et la matière qui la constitue, qu'on retrouvera avec la statue et l'argile.",
        },
        {
          b: "piege",
          titre: "La première prémisse confond deux sortes de choses",
          t: "Un nombre auquel on ajoute une unité n'est plus le même nombre : 5 + 1 n'est pas 5. Mais un corps n'est pas un nombre : il peut perdre une partie et rester le même corps, comme une ville perd des habitants et reste la même ville. L'argument suppose que l'identité d'une chose est celle de la somme de ses parties ; c'est précisément ce qui est en question.",
        },
        {
          b: "retenir",
          t: [
            "Épicharme : le débiteur n'est plus celui qui a emprunté, puisqu'il a changé de matière.",
            "Réponse stoïcienne : la substance change, l'individu proprement qualifié demeure.",
            "L'argument suppose qu'une chose est la somme de ses parties.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "thesee",
      titre: "Le navire de Thésée",
      blocs: [
        {
          b: "p",
          t: "Plutarque (*Vie de Thésée*, 23) rapporte que les Athéniens conservèrent jusqu'à son époque le navire sur lequel Thésée était revenu de Crète, en remplaçant une à une les planches qui pourrissaient ; les philosophes, ajoute-t-il, s'en servaient comme exemple dans la discussion sur ce qui croît, les uns disant que c'était le même navire, les autres non. Thomas Hobbes (*De Corpore*, 1655, II, 11, 7) a ajouté une variante : un homme recueille les vieilles planches retirées et les remonte dans le même ordre. On a alors **deux** navires. Lequel est celui de Thésée ? La présentation méréologique du cas, et l'essentialisme de Chisholm qu'il a inspiré, sont dans le chapitre « Composition, coïncidence, et Rāzī » de la logique « Méréologie » ; on examine ici les solutions au problème de l'identité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La continuité", t: "Le navire réparé est celui de Thésée : il a été continuellement en service, au même port, conservé par les mêmes gardiens, et chaque remplacement était minime. Le navire remonté est un **autre** navire, fait avec les anciennes planches. C'est la réponse la plus répandue : l'identité d'un artefact suit la continuité spatio-temporelle de sa forme." },
            { titre: "La matière", t: "Le navire remonté est celui de Thésée : il est fait des planches mêmes sur lesquelles Thésée a navigué, dans le même ordre. Si l'on démonte une montre pour la nettoyer et qu'on la remonte, c'est la même montre ; pourquoi pas ici ?" },
            { titre: "Tout dépend du nom (Hobbes)", t: "Hobbes répond que la question dépend du **nom** sous lequel on considère la chose : si l'on parle de la matière, c'est le navire remonté ; si l'on parle de la forme, c'est le navire réparé. Sa réponse annonce la thèse sortale : « le même quoi ? » (voir « Identité relative, identité floue et critères d'identité »)." },
            { titre: "Il n'y a pas de réponse", t: "Pour d'autres, la question est **vide** : tous les faits sont connus (quelles planches sont où, quelles réparations ont eu lieu) ; demander en plus lequel est « le vrai » navire, c'est chercher un fait qui n'existe pas. On décide par convention, selon nos intérêts (un musée, un tribunal). C'est la position que Parfit défendra pour les personnes." },
            { titre: "Deux navires depuis le début", t: "Pour le perdurantiste, il y a deux navires qui **partagent** leurs parties temporelles d'avant la séparation, comme deux routes qui se confondent sur un tronçon. Avant la séparation, on ne compte qu'un navire, au sens où tout ce qui était là était commun aux deux." },
          ],
        },
        {
          b: "ex",
          titre: "Un test : le procès",
          t: "Supposons que le navire de Thésée appartienne à la cité et que l'homme qui a remonté les vieilles planches prétende posséder « le navire de Thésée ». Le tribunal donnera presque sûrement raison à la cité : le navire réparé a toujours été en sa possession. Mais ce verdict tient aux règles de la propriété, qui suivent la continuité de la possession ; il ne prouve pas à lui seul quel navire est métaphysiquement le même. Distinguer la question juridique de la question métaphysique est déjà un progrès.",
        },
        {
          b: "retenir",
          t: [
            "Plutarque : le navire réparé planche à planche ; Hobbes : les vieilles planches remontées.",
            "Solutions : continuité de la forme ; identité de la matière ; selon le nom (Hobbes) ; question vide ; deux navires qui partagent des parties temporelles.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "intrinseques",
      titre: "Les propriétés intrinsèques temporaires",
      blocs: [
        {
          b: "p",
          t: "David Lewis (*On the Plurality of Worlds*, 1986) a reformulé le problème du changement d'une manière qui a orienté toute la discussion récente. Quand je suis assis, j'ai une forme courbée ; debout, une forme droite. La **forme** est une propriété **intrinsèque** : je l'ai en moi-même, sans rapport à autre chose. Comment une même chose peut-elle avoir deux propriétés intrinsèques incompatibles ?",
        },
        {
          b: "def",
          titre: "propriété intrinsèque",
          t: "Une propriété est **intrinsèque** quand une chose l'a en vertu de ce qu'elle est en elle-même, indépendamment de ses relations aux autres choses : la forme, la masse, la charge. Elle est **extrinsèque** quand elle dépend des relations : être à gauche de l'arbre, être célèbre, être le plus grand de la classe. Un changement de propriété extrinsèque (devenir le plus petit quand un plus grand arrive) n'est pas un changement en la chose elle-même.",
        },
        {
          b: "p",
          t: "Lewis examine les trois solutions de la section 1 qui ne nient pas la persistance, et rejette les deux premières.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La relativisation au temps", t: "Si la forme est une relation à un moment (« courbé-à-t »), alors la forme n'est plus une propriété intrinsèque : elle devient une relation, comme « être à gauche de ». Pour Lewis, c'est renoncer à ce que nous savons des formes : je suis courbé, tout court, pas courbé par rapport à un instant." },
            { titre: "Le présentisme", t: "Seules les propriétés présentes existent : je suis courbé, j'ai été droit. Lewis objecte que c'est renoncer à ce que le passé et l'avenir soient aussi réels que le présent, une thèse qu'il juge inacceptable." },
            { titre: "Les parties temporelles", t: "Ce qui est courbé, c'est ma partie temporelle pendant que je suis assis ; ce qui est droit, ma partie temporelle pendant que je suis debout. Chacune a sa forme de manière intrinsèque. Le changement est la différence entre parties temporelles successives, comme la différence de couleur entre deux tronçons d'une route. C'est la solution de Lewis." },
          ],
        },
        {
          b: "rem",
          titre: "Une quatrième voie : l'adverbialisme",
          t: "Des endurantistes (Mark Johnston, E. J. Lowe, Sally Haslanger) proposent une autre réponse : ni la propriété ni la chose ne sont relatives au temps, c'est la **possession** qui l'est. Je suis courbé *de façon assise-maintenant* (ou je l'ai « à-t ») : la forme reste intrinsèque, et la manière de l'avoir porte la marque du temps. L'idée rejoint la manière dont la grammaire marque le temps sur le verbe (« il est », « il était ») plutôt que sur l'attribut.",
        },
        {
          b: "retenir",
          t: [
            "Lewis : une même chose ne peut pas avoir deux propriétés intrinsèques incompatibles (courbé, droit).",
            "Relativiser au temps : la forme devient une relation. Présentisme : seul le présent est réel. Lewis choisit les parties temporelles.",
            "Adverbialisme : c'est la possession qui est relative au temps.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "theories",
      titre: "Endurer, perdurer, ou se succéder : trois théories de la persistance",
      blocs: [
        {
          b: "p",
          t: "La persistance d'une chose à travers le temps s'explique de trois manières. Le chapitre « Composition, coïncidence, et Rāzī » de la logique « Méréologie » présente les deux premières du point de vue des axiomes de la partie ; on les compare ici comme théories de l'identité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'endurantisme (trois dimensions)", t: "Une chose qui persiste est **entièrement présente** à chaque moment de son existence. La feuille d'octobre est numériquement la même que celle de mai, tout entière, sans parties temporelles. C'est la conception du sens commun et de la tradition aristotélicienne." },
            { titre: "Le perdurantisme (quatre dimensions)", t: "Une chose qui persiste est un **ver** étendu dans le temps : elle a des parties temporelles, et elle n'est présente à chaque moment que par une partie. La feuille est la somme de ses parties de mai, juin, juillet… Défendu par Quine (« Identity, Ostension, and Hypostasis », 1950), Lewis, Mark Heller, Theodore Sider (*Four-Dimensionalism*, 2001)." },
            { titre: "La théorie des étapes (exdurantisme)", t: "Une chose qui persiste est une **étape** instantanée ; dire qu'elle « a été verte », c'est dire qu'une étape antérieure, reliée à elle par la bonne relation de continuité (sa contrepartie temporelle), était verte. Défendue par Sider (« All the World's a Stage », 1996) et Katherine Hawley (*How Things Persist*, 2001). Ce qu'on désigne par « la feuille », à chaque moment, est l'étape présente." },
          ],
        },
        {
          b: "ex",
          titre: "Compter les navires selon chaque théorie",
          t: [
            "**Endurantisme** : avant la séparation, un navire entièrement présent ; après, deux navires ; il faut dire lequel est le même que celui d'avant (problème de Thésée entier).",
            "**Perdurantisme** : deux vers qui partagent un tronçon. Avant la séparation, il y a deux navires qui coïncident ; on dit « un navire » parce qu'on compte par tronçons, non par vers.",
            "**Étapes** : à chaque moment, une étape de navire. Avant la séparation, une seule étape ; elle a deux successeurs, et dire « ce navire sera remonté au musée » est vrai par l'une de ses contreparties futures.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Endurantisme : entièrement présent à chaque moment. Perdurantisme : un ver avec des parties temporelles. Étapes : une étape instantanée reliée à d'autres par des contreparties temporelles.",
            "Chaque théorie compte autrement les choses dans les cas de séparation.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "arguments",
      titre: "Arguments et objections",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Pour le perdurantisme : le vague (Sider)", t: "Si les choses composées n'existent que dans certaines conditions, le passage de l'existence à l'inexistence serait parfois vague ; or l'existence ne peut pas être vague (il ne peut pas être vague combien il y a de choses). Sider en conclut que toute suite d'étapes compose quelque chose : c'est le perdurantisme avec une composition sans restriction (*Four-Dimensionalism*, 2001)." },
            { titre: "Pour le perdurantisme : la fission", t: "Quand une chose se divise en deux, l'endurantiste doit dire qu'elle cesse d'exister ou qu'elle devient l'un des deux sans raison. Le perdurantiste dit qu'il y avait deux choses depuis le début, qui partageaient leurs parties d'avant la division. Lewis applique cette réponse aux personnes (voir « Parfit : fission, téléportation et ce qui compte »)." },
            { titre: "Pour le perdurantisme : la relativité", t: "Selon la relativité restreinte, la simultanéité dépend du référentiel ; parler de ce qu'est une chose « entièrement présente à un moment » suppose un découpage du temps que la physique ne fixe pas de façon absolue. Certains (Yuri Balashov) y voient un argument pour les objets à quatre dimensions." },
            { titre: "Contre le perdurantisme : le disque homogène", t: "Un disque parfaitement homogène tourne-t-il ou est-il immobile ? Dans les deux cas, ses parties temporelles sont exactement les mêmes (le même disque uniforme à chaque instant). Si la persistance n'est qu'une suite de parties temporelles, la différence entre tourner et rester immobile disparaît. Argument attribué à Kripke, publié par David Armstrong (1980). Les perdurantistes répondent que la différence tient aux **relations causales** entre les parties." },
            { titre: "Contre le perdurantisme : « une métaphysique folle »", t: "Judith Jarvis Thomson (« Parthood and Identity Across Time », 1983) juge absurde que, lorsque je prends un morceau de craie, j'aie en main seulement une partie de la craie, le reste étant dans le passé et l'avenir. Le perdurantisme demande de croire à des objets étranges (la somme de mon nez de lundi et de la tour Eiffel de mardi)." },
            { titre: "Contre l'endurantisme : les propriétés intrinsèques", t: "L'endurantiste doit répondre à Lewis : comment une chose entièrement présente à deux moments a-t-elle deux formes incompatibles ? Il le fait par la relativisation au temps, l'adverbialisme ou le présentisme, chacun ayant son prix." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Pour le perdurantisme : vague (Sider), fission, relativité.",
            "Contre : le disque homogène (Kripke, Armstrong), la « métaphysique folle » (Thomson).",
            "Contre l'endurantisme : le problème des propriétés intrinsèques temporaires.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "vivants",
      titre: "La persistance des vivants",
      blocs: [
        {
          b: "p",
          t: "Un chêne de trois cents ans n'a plus aucun des atomes du gland dont il est sorti. Pourtant personne ne doute que ce soit le même chêne. Les vivants sont le cas le plus clair d'une identité qui ne suit pas la matière.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Locke (1694) : la même vie", t: "Dans le chapitre « De l'identité et de la diversité » de l'*Essai* (II, 27, § 4-5), Locke distingue l'identité d'une **masse** de matière (qui ne reste la même que si elle garde les mêmes particules) et celle d'une **plante** ou d'un **animal** : ils restent les mêmes tant que se poursuit **la même vie**, c'est-à-dire une organisation des parties qui se transmet à la matière nouvelle. Le chêne reste le même chêne en changeant toute sa matière." },
            { titre: "Van Inwagen (1990) : la vie compose", t: "Peter van Inwagen (*Material Beings*, 1990) soutient que des particules composent quelque chose **seulement** si leur activité constitue une vie. Il n'existe donc, en dehors des particules simples, que des organismes : pas de navires, pas de chaises, mais des particules disposées en navire ou en chaise. L'identité d'un organisme à travers le temps est celle de sa vie, qu'il compare à un tourbillon qui garde sa forme en changeant d'eau." },
          ],
        },
        {
          b: "p",
          t: "Cette conception éclaire aussi le problème d'Héraclite. Le fleuve reste le même parce que son cours, son lit et son régime se maintiennent, alors que l'eau change ; le vivant reste le même parce que son organisation se maintient, alors que la matière change. Dans les deux cas, l'identité est celle d'un **processus** ou d'une **forme**, non d'une quantité de matière. L'identité des personnes est-elle de ce type (celle d'un organisme vivant) ou d'un autre ? C'est la question de l'animalisme, discutée dans « L'identité personnelle : mémoire, corps, cerveau, animal ».",
        },
        {
          b: "retenir",
          t: [
            "Locke : la masse reste la même avec les mêmes particules ; la plante et l'animal avec la même vie.",
            "Van Inwagen : seuls les organismes (et les particules simples) existent ; leur identité est celle de leur vie.",
            "Le fleuve et le vivant : identité d'un processus ou d'une forme, non d'une matière.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "coincidence",
      titre: "Coïncidence et constitution : Dion et Théon, Tib et Tibbles",
      blocs: [
        {
          b: "p",
          t: "La statue et l'argile dont elle est faite occupent le même lieu, ont la même masse, sont faites des mêmes atomes ; elles semblent pourtant différer par leur histoire et leurs possibilités (l'argile survivrait à un écrasement, la statue non). Ce cas (Lumpl et Goliath) est présenté dans le chapitre « Identité, nécessité et référence : de Frege à Kripke » et du point de vue des axiomes de la partie dans le chapitre « Composition, coïncidence, et Rāzī ». Deux autres énigmes, l'une antique, l'autre moderne, montrent que le problème ne dépend pas des statues.",
        },
        {
          b: "ex",
          titre: "Dion et Théon (Chrysippe)",
          t: [
            "Le stoïcien Chrysippe (IIIe siècle av. J.-C.), selon le récit de Philon d'Alexandrie (*De l'incorruptibilité du monde*), imagine Dion, un homme entier, et Théon, la partie de Dion qui comprend tout sauf son pied droit. Dion et Théon sont deux : l'un a un pied droit, l'autre non.",
            "On ampute Dion de son pied droit. Il reste un seul homme, qui occupe exactement le lieu qu'occupait Théon. Lequel a survécu ? Si les deux ont survécu, deux choses distinctes coïncident exactement. Chrysippe répond, de façon surprenante, que c'est **Dion** qui survit et **Théon** qui périt : deux individus proprement qualifiés ne peuvent pas occuper une même substance. Michael Burke (« Dion and Theon: An Essentialist Solution to an Ancient Puzzle », 1994) a défendu une réponse voisine : Théon n'était pas un homme, mais une partie d'homme ; après l'amputation, la matière qui le constituait constitue un homme, Dion, et Théon a cessé d'exister.",
          ],
        },
        {
          b: "ex",
          titre: "Tib et Tibbles (Wiggins, 1968)",
          t: "David Wiggins (« On Being in the Same Place at the Same Time », 1968) reprend le cas avec un chat, Tibbles, et Tib, la partie de Tibbles qui comprend tout sauf la queue. On coupe la queue. Il reste un chat, qui occupe le lieu qu'occupait Tib. Tib et Tibbles sont-ils maintenant identiques ? Ils ne l'étaient pas avant (l'un avait une queue). Si l'identité est nécessaire et ne peut pas commencer à un moment, deux choses distinctes occupent maintenant le même lieu, avec la même matière.",
        },
        {
          b: "def",
          titre: "coïncidence et constitution",
          t: "Deux choses **coïncident** quand elles occupent le même lieu et sont faites de la même matière, à un moment, sans être identiques. La **constitution** est la relation entre une chose et la matière (ou l'agrégat) qui la compose à ce moment : l'argile constitue la statue. Les partisans de la constitution soutiennent que **la constitution n'est pas l'identité** (Wiggins ; Mark Johnston, « Constitution Is Not Identity », 1992 ; Lynne Rudder Baker, *Persons and Bodies*, 2000).",
        },
        {
          b: "retenir",
          t: [
            "Dion et Théon (Chrysippe) : après l'amputation, Dion survit, Théon périt ; Burke (1994) : Théon n'était qu'une partie d'homme.",
            "Tib et Tibbles (Wiggins 1968) : après la queue coupée, deux choses au même lieu ?",
            "Coïncidence : même lieu, même matière, sans identité. Constitution : la matière constitue la chose ; elle n'est pas l'identité.",
          ],
        },
      ],
    },
    // ───────────────────────────── 9
    {
      id: "fondement",
      titre: "Le problème du fondement et les positions",
      blocs: [
        {
          b: "p",
          t: "Si la statue et l'argile sont deux, elles ont exactement les mêmes atomes, disposés de la même manière, dans le même entourage. Qu'est-ce qui fait alors que l'une survivrait à un écrasement et l'autre non ? Leurs propriétés modales différentes semblent ne reposer sur rien de ce qui est là. On appelle cette difficulté le **problème du fondement** (*grounding problem*, formulé notamment par Karen Bennett, 2004).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Pluralisme (constitution)", t: "Deux objets. Leurs propriétés modales différentes sont fondées sur leurs **sortes** : être une statue, c'est avoir certaines conditions de persistance. Baker ajoute que la constitution est une relation d'unité, non de séparation : la statue n'est pas « une chose de plus » à côté de l'argile. Kit Fine (« The Non-Identity of a Material Thing and Its Matter », 2003) défend la non-identité par des différences que même le monisme doit reconnaître (la statue est bien faite, l'argile ne l'est pas)." },
            { titre: "Monisme", t: "Un seul objet. Les propriétés modales ne sont pas des propriétés de la chose tout court : elles dépendent de la manière dont on la désigne (comme statue, comme argile). Lewis le fait par la théorie des contreparties : « pouvoir survivre à un écrasement » est vrai de la chose sous la relation de contrepartie « argile », faux sous la relation « statue »." },
            { titre: "Éliminativisme", t: "Ni la statue ni l'argile, au sens ordinaire, n'existent : seules existent des particules disposées en statue (van Inwagen, *Material Beings*, 1990), ou des particules et des êtres conscients (Trenton Merricks, *Objects and Persons*, 2001). Pas de coïncidence, puisqu'il n'y a pas deux choses ; mais il faut réinterpréter presque tout ce que nous disons." },
            { titre: "Perdurantisme", t: "La statue et l'argile sont deux vers qui partagent un tronçon temporel (le temps où la statue existe). Pendant ce tronçon, il n'y a qu'une partie temporelle commune ; les différences modales viennent des tronçons que l'un a et que l'autre n'a pas. Le cas de Lumpl et Goliath, qui naissent et périssent ensemble, reste difficile pour cette solution." },
          ],
        },
        {
          b: "rem",
          titre: "Pourquoi la question touche les personnes",
          t: "Si une personne est constituée par un organisme humain sans lui être identique (Baker), la personne et l'animal coïncident ; s'ils sont identiques (l'animalisme), c'est un seul être. La question de la constitution réapparaît ainsi au cœur de l'identité personnelle : voir « L'identité personnelle : mémoire, corps, cerveau, animal ».",
        },
        {
          b: "retenir",
          t: [
            "Problème du fondement : qu'est-ce qui fonde des différences modales entre deux choses faites de la même matière ?",
            "Pluralisme (sortes, Baker, Fine) ; monisme (contreparties, Lewis) ; éliminativisme (van Inwagen, Merricks) ; perdurantisme (tronçons partagés).",
          ],
        },
      ],
    },
    // ───────────────────────────── 10
    {
      id: "kalam",
      titre: "En contrepoint : la recréation continue du kalām",
      blocs: [
        {
          b: "p",
          t: "Les théologiens ashʿarites ont proposé une réponse au problème du changement qui n'a pas d'équivalent exact chez les Grecs. Le monde est fait d'atomes (*jawāhir*) et d'accidents (*aʿrāḍ*) ; et l'accident **ne dure pas deux instants** : Dieu le crée à chaque instant à nouveau. La couleur de la feuille n'est pas une qualité qui demeure puis change ; c'est une suite d'accidents créés instant après instant, semblables tant que la feuille est verte, différents quand elle rougit.",
        },
        {
          b: "p",
          t: "Dans cette conception, la persistance des choses n'est pas une propriété qu'elles auraient par elles-mêmes : elle tient à la **constance de l'acte créateur**, qui renouvelle des semblables. Le problème de la feuille verte puis rousse ne se pose plus dans les mêmes termes, puisque ce qui est vert et ce qui est roux sont des accidents distincts. Mais une autre question surgit : si les accidents sont recréés à chaque instant, qu'est-ce qui fait qu'une chose est **la même** d'un instant à l'autre, et non une série de semblables ? Cette théorie, ses variantes (les atomes persistent-ils ?), la notion de persistance (*baqāʾ*) et le renouvellement des semblables sont exposés dans le chapitre « Le même et l'autre dans le kalām et la falsafa ». L'atomisme lui-même et l'occasionnalisme sont présentés dans les chapitres « Création du monde : ḥudūth et qidam » et « Causalité naturelle et divine, occasionnalisme » du domaine « Philosophie de la nature ».",
        },
        {
          b: "retenir",
          t: [
            "Kalām ashʿarite : l'accident ne dure pas deux instants ; Dieu le recrée sans cesse.",
            "La persistance des choses tient à la constance de l'acte créateur ; la question devient : le même, ou une suite de semblables ?",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    { id: "e01", niveau: 1, notions: ["changement"], type: "qcm", question: "Pourquoi le changement semble-t-il contredire l'identité ?",
      options: [
        o("Parce que, selon la loi de Leibniz, une même chose ne peut pas avoir une propriété et ne pas l'avoir", "La feuille de mai est verte, celle d'octobre non : elles ne seraient donc pas identiques.", true),
        o("Parce que les choses ne changent jamais", "C'est la thèse de Parménide, non la difficulté."),
        o("Parce que l'identité n'est pas transitive", "Elle l'est ; la difficulté vient de la loi de Leibniz."),
        o("Parce que les couleurs n'existent pas", "La difficulté ne dépend pas de la nature des couleurs."),
      ] },
    { id: "e02", niveau: 1, notions: ["thesee"], type: "qcm", question: "Qui a ajouté au navire de Thésée la variante des vieilles planches remontées en un second navire ?",
      options: [
        o("Thomas Hobbes, dans le *De Corpore* (1655)", "Il fait apparaître deux navires concurrents.", true),
        o("Plutarque", "Plutarque rapporte le navire réparé planche à planche, sans la variante du remontage."),
        o("Aristote", "Il n'est pas l'auteur de la variante."),
        o("David Lewis", "Lewis discute la persistance, mais la variante est de Hobbes."),
      ] },
    { id: "e03", niveau: 1, notions: ["theories"], type: "qcm", question: "Selon l'endurantisme, une chose qui persiste :",
      options: [
        o("est entièrement présente à chaque moment de son existence", "Elle n'a pas de parties temporelles.", true),
        o("a des parties temporelles", "C'est le perdurantisme."),
        o("n'existe qu'un instant", "C'est plutôt la théorie des étapes, pour ce qu'on désigne à chaque moment."),
        o("n'existe pas", "Ce serait nier la persistance."),
      ] },
    { id: "e04", niveau: 1, notions: ["croissance"], type: "vraifaux", affirmation: "Dans la comédie d'Épicharme, le débiteur refuse de payer parce qu'il n'est plus, dit-il, celui qui a emprunté.", juste: true,
      pourquoi: "Il soutient qu'en gagnant et perdant de la matière, il est devenu un autre ; le créancier retourne l'argument contre lui en le frappant." },
    { id: "e05", niveau: 1, notions: ["vivants"], type: "qcm", question: "Selon Locke, à quelle condition une plante reste-t-elle la même ?",
      options: [
        o("Tant que se poursuit la même vie, c'est-à-dire la même organisation qui se transmet à la matière nouvelle", "Le chêne reste le même en changeant toute sa matière.", true),
        o("Tant qu'elle garde les mêmes particules", "C'est la condition d'une masse de matière."),
        o("Tant qu'elle garde la même conscience", "C'est la condition d'une personne."),
        o("Tant qu'elle reste au même endroit", "Le lieu ne fait pas l'identité selon Locke."),
      ] },
    { id: "e06", niveau: 1, notions: ["coincidence"], type: "qcm", question: "Dans l'énigme de Chrysippe, qui est Théon ?",
      options: [
        o("La partie de Dion qui comprend tout sauf son pied droit", "Après l'amputation, un seul homme occupe le lieu qu'occupait Théon.", true),
        o("Le frère de Dion", "Ce n'est pas un autre homme au sens ordinaire."),
        o("Le pied droit de Dion", "C'est tout sauf ce pied."),
        o("Le navire de Thésée", "C'est une autre énigme."),
      ] },
    { id: "e07", niveau: 1, notions: ["kalam"], type: "vraifaux", affirmation: "Selon les ashʿarites, l'accident ne dure pas deux instants : Dieu le recrée à chaque instant.", juste: true,
      pourquoi: "C'est la doctrine de la recréation continue des accidents ; la persistance des choses tient à la constance de l'acte créateur." },
    { id: "e08", niveau: 1, notions: ["intrinseques"], type: "qcm", question: "Laquelle de ces propriétés est intrinsèque ?",
      options: [
        o("La forme d'un corps", "Le corps l'a en vertu de ce qu'il est en lui-même.", true),
        o("Être à gauche d'un arbre", "C'est une relation à l'arbre."),
        o("Être célèbre", "Cela dépend des autres."),
        o("Être le plus grand de la classe", "Cela dépend des autres élèves."),
      ] },
    // ── niveau 2
    { id: "e09", niveau: 2, notions: ["changement"], type: "qcm", question: "Selon la solution qui relativise les propriétés au temps, la feuille est :",
      options: [
        o("verte-en-mai et rousse-en-octobre, deux propriétés qui ne se contredisent pas", "La couleur devient une relation entre la feuille et un moment.", true),
        o("verte et rousse en même temps", "Ce serait une contradiction."),
        o("ni verte ni rousse", "Elle a bien une couleur à chaque moment."),
        o("une autre feuille en octobre", "Cette solution garde l'identité de la feuille."),
      ] },
    { id: "e10", niveau: 2, notions: ["croissance"], type: "qcm", question: "Comment les stoïciens répondaient-ils à l'argument de la croissance ?",
      options: [
        o("En distinguant la substance matérielle, qui change, et l'individu proprement qualifié, qui demeure", "Ce qui croît, c'est l'individu, pendant que sa matière est remplacée.", true),
        o("En niant que les corps changent de matière", "Ils l'admettaient."),
        o("En acceptant que personne ne reste le même", "C'est la conclusion qu'ils voulaient éviter."),
        o("En disant que l'identité est une fiction", "C'est plutôt Hume."),
      ] },
    { id: "e11", niveau: 2, notions: ["croissance"], type: "qcm", question: "Quelle supposition cachée fait fonctionner l'argument de la croissance ?",
      options: [
        o("Qu'une chose n'est rien de plus que la somme de ses parties, comme un nombre", "Un corps peut perdre une partie et rester le même corps, comme une ville perd des habitants.", true),
        o("Que les nombres n'existent pas", "L'argument se sert au contraire de la comparaison avec les nombres."),
        o("Que les corps ne changent pas", "Il suppose le contraire."),
        o("Que l'identité est relative", "Il ne le suppose pas."),
      ] },
    { id: "e12", niveau: 2, notions: ["thesee"], type: "qcm", question: "Selon la solution par la continuité, lequel des deux navires est celui de Thésée ?",
      options: [
        o("Le navire réparé planche à planche, resté en service", "L'identité d'un artefact suit la continuité de sa forme et de son usage.", true),
        o("Le navire remonté avec les vieilles planches", "C'est la solution par la matière."),
        o("Les deux", "Ce serait violer l'unicité de l'identité."),
        o("Aucun", "C'est la position de la question vide, ou d'une destruction."),
      ] },
    { id: "e13", niveau: 2, notions: ["thesee"], type: "vraifaux", affirmation: "Selon Hobbes, la réponse à la question du navire dépend du nom sous lequel on considère la chose (la matière ou la forme).", juste: true,
      pourquoi: "Sa réponse annonce la thèse sortale : « le même quoi ? »." },
    { id: "e14", niveau: 2, notions: ["theories"], type: "qcm", question: "Selon le perdurantisme, comment la feuille est-elle présente en mai ?",
      options: [
        o("Par une partie temporelle seulement, la feuille entière étant étendue dans le temps", "Elle est un ver dont la partie de mai est verte.", true),
        o("Entièrement", "C'est l'endurantisme."),
        o("Pas du tout", "Elle est présente par une partie."),
        o("Comme une étape instantanée sans rapport avec les autres", "Les étapes de la théorie des étapes sont reliées par des contreparties."),
      ] },
    { id: "e15", niveau: 2, notions: ["vivants"], type: "qcm", question: "Selon van Inwagen (*Material Beings*, 1990), qu'est-ce qui existe en dehors des particules simples ?",
      options: [
        o("Les organismes vivants", "Des particules composent quelque chose seulement si leur activité constitue une vie.", true),
        o("Les navires et les chaises", "Il n'y a, selon lui, que des particules disposées en navire ou en chaise."),
        o("Les statues", "Elles n'existent pas au sens ordinaire."),
        o("Rien", "Les organismes existent."),
      ] },
    { id: "e16", niveau: 2, notions: ["coincidence"], type: "qcm", question: "Que répond Chrysippe à la question de savoir qui survit à l'amputation, Dion ou Théon ?",
      options: [
        o("Dion survit, Théon périt", "Deux individus proprement qualifiés ne peuvent pas occuper la même substance.", true),
        o("Théon survit, Dion périt", "C'est l'inverse."),
        o("Tous deux survivent", "Chrysippe refuse que deux individus coïncident."),
        o("Aucun ne survit", "Il reste un homme."),
      ] },
    // ── niveau 3
    { id: "e17", niveau: 3, notions: ["intrinseques"], type: "qcm", question: "Pourquoi Lewis rejette-t-il la solution qui relativise la forme au temps ?",
      options: [
        o("Parce que la forme deviendrait une relation, alors qu'elle est une propriété intrinsèque", "Je suis courbé tout court, pas courbé par rapport à un instant.", true),
        o("Parce que le temps n'existe pas", "Lewis tient le temps pour réel."),
        o("Parce que les formes ne changent jamais", "Elles changent : c'est le problème."),
        o("Parce que cette solution nie la persistance", "Elle garde la persistance."),
      ] },
    { id: "e18", niveau: 3, notions: ["intrinseques"], type: "qcm", question: "Selon l'adverbialisme, qu'est-ce qui est relatif au temps ?",
      options: [
        o("La manière d'avoir la propriété (la possession), non la propriété ni la chose", "Je suis courbé « de façon assise-maintenant » ; la forme reste intrinsèque.", true),
        o("La propriété elle-même", "C'est la relativisation des propriétés."),
        o("La chose, qui a des parties temporelles", "C'est le perdurantisme."),
        o("Rien du tout", "L'adverbialisme marque le temps sur la possession."),
      ] },
    { id: "e19", niveau: 3, notions: ["theories"], type: "qcm", question: "Selon la théorie des étapes, que veut dire « la feuille a été verte » ?",
      options: [
        o("Qu'une étape antérieure, reliée à l'étape présente par la bonne relation de continuité, était verte", "Ce qu'on désigne à chaque moment est l'étape présente ; le passé passe par ses contreparties temporelles.", true),
        o("Que la feuille entière est verte", "La feuille présente est rousse."),
        o("Que la partie de mai de la feuille, partie d'un ver, était verte", "C'est la lecture perdurantiste."),
        o("Que la feuille n'a jamais existé", "Ce n'est pas la théorie des étapes."),
      ] },
    { id: "e20", niveau: 3, notions: ["arguments"], type: "qcm", question: "Quel argument contre le perdurantisme invoque un disque parfaitement homogène ?",
      options: [
        o("Ses parties temporelles sont les mêmes qu'il tourne ou non : la différence entre tourner et rester immobile disparaît", "Les perdurantistes répondent par les relations causales entre parties.", true),
        o("Le disque n'a pas de parties", "Il en a, spatiales et temporelles."),
        o("Le disque est vague", "L'argument ne porte pas sur le vague."),
        o("Le disque ne peut pas être vu", "L'argument est métaphysique, non perceptif."),
      ] },
    { id: "e21", niveau: 3, notions: ["arguments"], type: "qcm", question: "Comment le perdurantiste traite-t-il la fission ?",
      options: [
        o("Il y avait deux choses depuis le début, qui partageaient leurs parties d'avant la division", "Comme deux routes qui se confondent sur un tronçon.", true),
        o("La chose devient l'un des deux, sans raison", "C'est une option endurantiste peu satisfaisante."),
        o("La chose cesse d'exister et deux nouvelles naissent", "C'est une autre option endurantiste."),
        o("La fission est impossible", "Le perdurantiste ne nie pas la possibilité de la fission."),
      ] },
    { id: "e22", niveau: 3, notions: ["arguments"], type: "vraifaux", affirmation: "Judith Jarvis Thomson (1983) juge que le perdurantisme est une « métaphysique folle ».", juste: true,
      pourquoi: "Elle trouve absurde que, tenant un morceau de craie, je n'en tienne qu'une partie, le reste étant dans le passé et l'avenir." },
    { id: "e23", niveau: 3, notions: ["coincidence"], type: "qcm", question: "Que pose le cas de Tib et Tibbles après qu'on a coupé la queue du chat ?",
      options: [
        o("Deux choses qui n'étaient pas identiques semblent occuper le même lieu avec la même matière", "Si l'identité ne peut commencer à un moment, Tib et Tibbles restent deux.", true),
        o("Il n'y a plus de chat", "Il reste un chat."),
        o("Tib et Tibbles étaient identiques avant", "L'un avait une queue, l'autre non."),
        o("La queue est un chat", "La queue n'est pas un chat."),
      ] },
    { id: "e24", niveau: 3, notions: ["coincidence"], type: "vraifaux", affirmation: "Selon les partisans de la constitution, l'argile qui constitue une statue est identique à cette statue.", juste: false,
      pourquoi: "Leur thèse est précisément que la constitution n'est pas l'identité : la statue et l'argile sont deux objets qui coïncident." },
    // ── niveau 4
    { id: "e25", niveau: 4, notions: ["fondement"], type: "qcm", question: "Qu'est-ce que le « problème du fondement » ?",
      options: [
        o("Si la statue et l'argile sont deux, qu'est-ce qui fonde leurs propriétés modales différentes, alors qu'elles ont les mêmes atomes disposés de la même manière ?", "Les différences modales semblent ne reposer sur rien de ce qui est là.", true),
        o("Le problème de savoir sur quoi repose une statue", "Il ne s'agit pas de son socle."),
        o("Le problème de fonder la loi de Leibniz", "La loi de Leibniz n'est pas en cause."),
        o("Le problème de la création du monde", "C'est une autre question."),
      ] },
    { id: "e26", niveau: 4, notions: ["fondement"], type: "qcm", question: "Comment le monisme de Lewis traite-t-il la statue et l'argile ?",
      options: [
        o("Un seul objet, dont les propriétés modales dépendent de la relation de contrepartie choisie (statue ou argile)", "« Pouvoir survivre à un écrasement » est vrai sous la contrepartie « argile », faux sous la contrepartie « statue ».", true),
        o("Deux objets constitués l'un par l'autre", "C'est le pluralisme."),
        o("Aucun objet", "C'est l'éliminativisme."),
        o("Deux vers temporels", "C'est la réponse perdurantiste, qui ne vaut pas bien quand les deux naissent et périssent ensemble."),
      ] },
    { id: "e27", niveau: 4, notions: ["fondement"], type: "qcm", question: "Pourquoi le cas de Lumpl et Goliath est-il difficile pour la réponse perdurantiste ?",
      options: [
        o("Parce qu'ils naissent et périssent ensemble : ils ont exactement les mêmes parties temporelles", "Il n'y a pas de tronçon que l'un aurait sans l'autre pour fonder leurs différences.", true),
        o("Parce qu'ils ne coïncident jamais", "Ils coïncident toute leur existence."),
        o("Parce qu'ils n'ont pas de parties", "Ils en ont."),
        o("Parce que les statues n'existent pas", "Le perdurantiste admet les statues."),
      ] },
    { id: "e28", niveau: 4, notions: ["arguments"], type: "qcm", question: "Sur quelle idée repose l'argument de Sider en faveur du perdurantisme à partir du vague ?",
      options: [
        o("L'existence ne peut pas être vague : il ne peut pas être vague combien de choses il y a", "Si la composition était restreinte, le passage à l'existence serait parfois vague ; donc toute suite d'étapes compose quelque chose.", true),
        o("Tout est vague", "L'argument repose au contraire sur ce que l'existence n'est pas vague."),
        o("Les noms propres sont rigides", "Ce n'est pas la prémisse de Sider."),
        o("La relativité restreinte", "C'est un autre argument (Balashov)."),
      ] },
    { id: "e29", niveau: 4, notions: ["thesee", "theories"], type: "qcm", question: "Pour un perdurantiste, combien y avait-il de navires avant la séparation, dans le cas de Hobbes ?",
      options: [
        o("Deux, qui partageaient leurs parties temporelles d'avant la séparation", "On disait « un navire » parce qu'on comptait par tronçons.", true),
        o("Un seul", "Le perdurantiste parle de deux vers qui coïncident sur un tronçon."),
        o("Aucun", "Il y avait bien des navires."),
        o("Autant que de planches", "Les planches ne sont pas des navires."),
      ] },
    { id: "e30", niveau: 4, notions: ["vivants", "changement"], type: "qcm", question: "Qu'ont en commun le fleuve d'Héraclite et le chêne de trois cents ans ?",
      options: [
        o("Leur identité est celle d'une forme ou d'un processus qui se maintient, non d'une matière", "L'eau et les atomes changent ; le cours et la vie se maintiennent.", true),
        o("Ils sont tous deux immobiles", "Ni l'un ni l'autre ne l'est."),
        o("Ils gardent tous deux la même matière", "Ils en changent tous deux."),
        o("Ils n'ont aucune identité à travers le temps", "On les dit au contraire les mêmes."),
      ] },
    { id: "e31", niveau: 4, notions: ["kalam"], type: "qcm", question: "Quelle question la recréation continue des accidents fait-elle surgir ?",
      options: [
        o("Ce qui fait qu'une chose est la même d'un instant à l'autre, et non une série de semblables", "Si les accidents sont recréés à chaque instant, la persistance doit être expliquée autrement que par la permanence d'une qualité.", true),
        o("Ce qui fait que le monde existe", "La doctrine répond par la création."),
        o("Pourquoi la feuille est verte", "La question porte sur la persistance, non sur la couleur."),
        o("Si les nombres existent", "Ce n'est pas la question soulevée."),
      ] },
    { id: "e32", niveau: 4, notions: ["coincidence"], type: "qcm", question: "Quelle réponse Burke (1994) donne-t-il à l'énigme de Dion et Théon ?",
      options: [
        o("Théon n'était pas un homme mais une partie d'homme ; après l'amputation, sa matière constitue Dion, et Théon a cessé d'exister", "C'est une solution essentialiste, voisine de celle de Chrysippe.", true),
        o("Dion et Théon survivent tous deux", "Burke évite cette coïncidence."),
        o("Seul Théon survit", "C'est l'inverse."),
        o("Il n'y a jamais eu de Dion", "Dion existe."),
      ] },
    // ── niveau 5
    { id: "e33", niveau: 5, notions: ["changement"], type: "validite", premisses: ["a = b", "Va", "¬Vb"], conclusion: "Va ∧ ¬Va",
      explication: "Valide : si la feuille de mai (a) est la feuille d'octobre (b), que a est verte et b ne l'est pas, on obtient une contradiction par la loi de Leibniz. C'est le problème du changement : il faut rejeter une prémisse ou en préciser le sens (propriétés relatives au temps, parties temporelles…)." },
    { id: "e34", niveau: 5, notions: ["coincidence", "fondement"], type: "validite", premisses: ["Sl", "¬Sg"], conclusion: "l ≠ g",
      explication: "Valide : si S est « pouvoir survivre à un écrasement », l'argile (l) l'a et la statue (g) ne l'a pas, donc elles sont distinctes. Le monisme doit nier que S soit une propriété de la chose tout court." },
    { id: "e35", niveau: 5, notions: ["thesee"], type: "formaliser", phrase: "Le navire réparé est le navire de Thésée, et le navire remonté ne l'est pas.", dictionnaire: { r: "le navire réparé", t: "le navire de Thésée", m: "le navire remonté" }, attendue: "r = t ∧ m ≠ t",
      explication: "C'est la solution par la continuité." },
    { id: "e36", niveau: 5, notions: ["thesee"], type: "validite", premisses: ["r = t", "m = t"], conclusion: "r = m",
      explication: "Valide : si les deux navires étaient chacun le navire de Thésée, ils seraient identiques entre eux, alors qu'il y en a deux. C'est pourquoi on ne peut pas dire que les deux sont le navire de Thésée." },
    { id: "e37", niveau: 5, notions: ["croissance", "vivants"], type: "qcm", question: "Un ami dit : « Tous mes atomes ont été renouvelés depuis dix ans, je ne suis donc plus celui qui t'a fait cette promesse. » Quel argument reprend-il, et quelle est la meilleure réponse ?",
      options: [
        o("L'argument de la croissance ; un vivant (et une personne) ne se réduit pas à la somme de ses atomes : sa vie, son organisation, sa conscience se maintiennent", "Comme le chêne de Locke ; ce qui demeure n'est pas la matière.", true),
        o("L'argument de Black ; deux personnes indiscernables peuvent exister", "Ce n'est pas la même question."),
        o("Le sorite ; aucune promesse n'engage", "Le sorite ne conclut pas cela."),
        o("Le problème de César ; une personne n'est pas un nombre", "Le problème de César concerne les critères d'identité des objets abstraits."),
      ] },
    { id: "e38", niveau: 5, notions: ["theories", "intrinseques"], type: "qcm", question: "Quelle théorie de la persistance correspond à la solution que Lewis donne au problème des propriétés intrinsèques temporaires ?",
      options: [
        o("Le perdurantisme : ce qui est courbé et ce qui est droit sont deux parties temporelles distinctes", "Chacune a sa forme de manière intrinsèque.", true),
        o("L'endurantisme", "C'est la théorie que le problème met en difficulté."),
        o("Le présentisme", "Lewis le rejette."),
        o("L'éliminativisme", "Ce n'est pas une théorie de la persistance des choses ordinaires."),
      ] },
    { id: "e39", niveau: 5, notions: ["fondement", "vivants"], type: "qcm", question: "Pourquoi la question de la constitution concerne-t-elle aussi l'identité personnelle ?",
      options: [
        o("Parce qu'on peut soutenir qu'une personne est constituée par un organisme sans lui être identique (Baker) ou qu'elle lui est identique (animalisme)", "La personne et l'animal coïncideraient comme la statue et l'argile.", true),
        o("Parce que les personnes sont des statues", "Ce n'est qu'une analogie de structure."),
        o("Parce que les personnes n'ont pas de corps", "La question suppose un corps."),
        o("Parce que l'identité personnelle est une question de propriété juridique", "La question est métaphysique."),
      ] },
    { id: "e40", niveau: 5, notions: ["changement", "kalam"], type: "qcm", question: "Parmi les cinq issues au problème du changement, laquelle se rapproche le plus de la conception ashʿarite selon laquelle la couleur de la feuille est une suite d'accidents recréés ?",
      options: [
        o("Nier la persistance des qualités : ce qui est vert et ce qui est roux sont des accidents distincts", "La difficulté se déplace vers l'identité de la chose à travers cette suite.", true),
        o("Le présentisme", "Le kalām ne fonde pas sa réponse sur la réalité du seul présent, mais sur la recréation."),
        o("Les parties temporelles de Lewis", "Il n'y a pas de ver étendu dans le temps chez les ashʿarites."),
        o("La relativisation des propriétés au temps", "La couleur n'y est pas une relation à un moment, mais un accident créé."),
      ] },
  ],
};
