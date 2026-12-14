import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const necessiteReference: Chapitre = {
  id: "necessite-reference",
  titre: "Identité, nécessité et référence : de Frege à Kripke",
  resume:
    "Les énoncés d'identité et leur statut : l'énigme de Frege (pourquoi « a = b » informe) et ses solutions successives, la nécessité de l'identité et le choc qu'elle produit, la distinction de l'a priori, du nécessaire et de l'analytique, les identités nécessaires a posteriori (eau et H2O, chaleur et mouvement moléculaire) et l'illusion de contingence, le contingent a priori (le mètre étalon, Neptune), l'identité contingente de Gibbard (Lumpl et Goliath), l'identité à travers les mondes possibles (le paradoxe de Chisholm, la réponse de Kripke, haeccéitisme), l'essentialisme de l'origine et ses difficultés, et l'application au problème de l'esprit et du corps.",
  notions: [
    { id: "enigme", nom: "L'énigme de Frege et ses solutions" },
    { id: "necessite", nom: "La nécessité de l'identité et son coût" },
    { id: "trois-distinctions", nom: "A priori, nécessaire, analytique : trois distinctions" },
    { id: "a-posteriori", nom: "Identités nécessaires a posteriori et illusion de contingence" },
    { id: "contingent-a-priori", nom: "Le contingent a priori : fixer la référence" },
    { id: "gibbard", nom: "L'identité contingente : Lumpl et Goliath" },
    { id: "transmondaine", nom: "L'identité à travers les mondes possibles" },
    { id: "origine", nom: "L'essentialisme de l'origine" },
    { id: "esprit", nom: "Application : l'identité de l'esprit et du cerveau" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "enigme",
      titre: "L'énigme de Frege : pourquoi « a = b » nous apprend-il quelque chose ?",
      blocs: [
        {
          b: "p",
          t: "Les Babyloniens appelaient l'astre brillant du soir d'un nom, celui du matin d'un autre ; les Grecs disaient *Hesperos* et *Phosphoros*. Découvrir qu'il s'agit du même astre, la planète Vénus, a été un progrès de l'astronomie. Or, si « Hesperus = Phosphorus » est vrai, il dit d'une chose qu'elle est identique à elle-même, ce que dit aussi « Hesperus = Hesperus », qu'on sait sans rien observer. Comment deux énoncés qui disent la même chose de la même chose peuvent-ils différer par leur valeur de connaissance ? C'est l'**énigme de l'identité**, que Gottlob Frege a placée au point de départ de sa philosophie du langage.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Première solution (1879) : une relation entre des noms", t: "Dans la *Begriffsschrift* (§ 8), Frege traite l'« égalité de contenu » comme une relation entre **signes** : « a ≡ b » dirait que les noms « a » et « b » ont le même contenu. L'énoncé informe parce qu'il parle des noms." },
            { titre: "Pourquoi il l'abandonne (1892)", t: "Dans « Sens et dénotation », Frege objecte à sa première solution que l'usage des noms est **arbitraire** : rien ne m'empêche de nommer n'importe quoi n'importe comment. Si « a = b » ne parlait que des noms, il ne nous apprendrait rien sur le monde, seulement une convention d'écriture. Or la découverte de l'astronome porte sur les astres." },
            { titre: "Seconde solution (1892) : le sens", t: "Un nom a une **dénotation** (l'objet désigné) et un **sens** (le mode de présentation de cet objet : « l'astre qui paraît le soir », « l'astre qui paraît le matin »). « Hesperus = Phosphorus » relie deux sens différents à une même dénotation : c'est pourquoi il informe." },
            { titre: "La solution de Russell (1905)", t: "Pour Bertrand Russell, les noms ordinaires abrègent des **descriptions** : « Hesperus » veut dire « l'astre brillant du soir ». « Hesperus est Phosphorus » devient « l'astre brillant du soir est l'astre brillant du matin », qui affirme quelque chose sur le monde : qu'un seul objet satisfait les deux descriptions." },
          ],
        },
        {
          b: "p",
          t: "La théorie du sens et de la dénotation, et celle des descriptions définies, sont exposées dans le chapitre « Sens, référence, vérité et signification » du domaine « Philosophie du langage », et la traduction des descriptions en formules dans le chapitre « L'identité et le dénombrement » de la logique. On s'intéresse ici à ce que ces théories impliquent pour l'**identité** elle-même : sa nécessité ou sa contingence.",
        },
        {
          b: "rem",
          titre: "L'énigme revient chez les partisans de la référence directe",
          t: "À partir des années 1970, beaucoup de philosophes (Kripke, Kaplan, puis Nathan Salmon, *Frege's Puzzle*, 1986) soutiennent qu'un nom propre n'a pas de sens frégéen : il désigne directement son porteur. Mais alors « Hesperus = Phosphorus » et « Hesperus = Hesperus » expriment la même proposition, et l'énigme revient. Leur réponse : la différence de valeur cognitive tient à la **manière** dont on saisit la proposition (sous quel nom), non à la proposition elle-même. Le débat reste ouvert.",
        },
        {
          b: "retenir",
          t: [
            "Énigme : « a = a » est trivial, « a = b » peut être une découverte, alors que, si l'identité est vraie, ils disent la même chose de la même chose.",
            "Frege 1879 : relation entre noms ; abandonnée, car les noms sont arbitraires. Frege 1892 : même dénotation, sens différents.",
            "Russell : les noms abrègent des descriptions. Référence directe : l'énigme revient, la différence est dans la manière de saisir la proposition.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "necessite",
      titre: "La nécessité de l'identité et le choc qu'elle produit",
      blocs: [
        {
          b: "p",
          t: "Ruth Barcan Marcus (1947), puis Saul Kripke (« Identity and Necessity », 1971), ont établi un résultat qui a surpris : **si a = b, alors nécessairement a = b**. La preuve est courte : de la loi de Leibniz et du fait que tout objet est nécessairement identique à lui-même, on tire que si $b$ est le même objet que $a$, il a aussi la propriété « être nécessairement identique à $a$ ». La démonstration formelle, dans un système de logique modale du premier ordre, est donnée au chapitre « La logique modale du premier ordre » de la logique « Logique modale ».",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout objet est nécessairement identique à lui-même : nécessairement, a = a. (prémisse)",
            "Si a = b, tout ce qui est vrai de a est vrai de b (loi de Leibniz). (prémisse)",
            "« Être nécessairement identique à a » est vrai de a. (de 1)",
            "Donc, si a = b, « être nécessairement identique à a » est vrai de b : nécessairement, a = b. (de 2 et 3)",
          ],
        },
        {
          b: "p",
          t: "Le résultat heurte l'intuition. « Hesperus est Phosphorus » semble **contingent** : on aurait pu découvrir que les deux astres étaient différents ; l'astronomie a mis des siècles à l'établir. Comment ce qui a été découvert par l'observation, et qui aurait pu sembler faux, pourrait-il être nécessaire ? Trois attitudes sont possibles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Accepter (Kripke)", t: "Les identités entre noms propres sont nécessaires ; ce qui est contingent, c'est que ces noms aient été attachés à ces astres, ou notre situation de connaissance. La nécessité est une affaire de **métaphysique**, la découverte une affaire de **connaissance**. C'est la voie qu'on développe dans les sections suivantes." },
            { titre: "Rejeter la loi de Leibniz dans les contextes modaux (Quine)", t: "Pour Quine, « nécessairement » crée un contexte opaque, comme « croire que » : on n'y substitue pas librement. La preuve est alors bloquée à l'étape 4. Mais il faut renoncer à parler de la nécessité **des choses** (*de re*), ce que Quine accepte et que la plupart des métaphysiciens refusent." },
            { titre: "Distinguer noms et descriptions", t: "« L'étoile du soir est l'étoile du matin », prise comme identité entre **descriptions**, est contingente : un autre astre aurait pu paraître le soir. La preuve ne vaut que pour des termes qui désignent le même objet dans tous les mondes. C'est le rôle des désignateurs rigides, exposés au chapitre « La logique modale du premier ordre »." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Nécessité de l'identité (Barcan 1947, Kripke 1971) : si a = b, alors nécessairement a = b.",
            "Choc : certaines identités semblent contingentes parce qu'on les a découvertes.",
            "Réponses : accepter (Kripke), refuser la substitution en contexte modal (Quine), distinguer noms et descriptions.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "trois-distinctions",
      titre: "A priori, nécessaire, analytique : trois distinctions à ne pas confondre",
      blocs: [
        {
          b: "p",
          t: "La clé de la position de Kripke est de séparer trois distinctions que la philosophie, de Kant au positivisme logique, avait tendance à faire coïncider. Chacune appartient à un domaine différent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "A priori / a posteriori : la connaissance", t: "Une vérité est connue **a priori** si on peut la savoir sans recourir à l'expérience (« 7 + 5 = 12 », « tout célibataire est non marié ») ; **a posteriori** si son savoir dépend de l'expérience (« il pleut à Laval », « Vénus est la planète la plus proche de la Terre »). C'est une distinction **épistémique**." },
            { titre: "Nécessaire / contingent : la réalité", t: "Une vérité est **nécessaire** si elle n'aurait pas pu être fausse, si elle vaut dans toutes les situations possibles ; **contingente** si elle aurait pu être fausse. C'est une distinction **métaphysique** (ou modale)." },
            { titre: "Analytique / synthétique : la signification", t: "Un énoncé est **analytique** s'il est vrai en vertu de la seule signification de ses termes (« tout triangle a trois angles ») ; **synthétique** sinon. C'est une distinction **sémantique**." },
          ],
        },
        {
          b: "p",
          t: "Si l'on croit que tout ce qui est nécessaire est connu a priori, et que tout ce qui est connu a priori est analytique, les trois distinctions n'en font qu'une. Kripke montre qu'elles se séparent : il y a des vérités **nécessaires a posteriori** (les identités découvertes par la science) et des vérités **contingentes a priori** (celles qui fixent la référence d'un nom).",
        },
        {
          b: "def",
          titre: "les quatre combinaisons",
          t: [
            "**Nécessaire a priori** : « 2 + 2 = 4 ». Cas classique.",
            "**Contingent a posteriori** : « Paris compte plus de deux millions d'habitants ». Cas classique.",
            "**Nécessaire a posteriori** : « Hesperus est Phosphorus », « l'eau est H2O ». Cas de Kripke.",
            "**Contingent a priori** : « le mètre étalon mesure un mètre » (pour celui qui fixe ainsi le sens du mot « mètre »). Cas de Kripke.",
          ],
        },
        {
          b: "rem",
          titre: "Une distinction utile au théologien",
          t: "Les théologiens musulmans distinguent eux aussi ce qui est nécessaire, possible ou impossible **en soi** (*wājib*, *mumkin*, *mumtaniʿ*) et ce qui est connu **par la raison** ou **par la révélation** (*ʿaql*, *naql*). La séparation de Kripke rappelle qu'une vérité peut être nécessaire en elle-même tout en étant connue par une voie qui ne l'est pas : c'est une distinction familière à qui sépare le statut d'une proposition et la manière dont on y accède. L'exposé des modalités du kalām est dans le chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire » du domaine « Métaphysique ».",
        },
        {
          b: "retenir",
          t: [
            "A priori / a posteriori : la connaissance. Nécessaire / contingent : la réalité. Analytique / synthétique : la signification.",
            "Kripke : ces distinctions ne coïncident pas ; il y a du nécessaire a posteriori et du contingent a priori.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "a-posteriori",
      titre: "Identités nécessaires a posteriori et illusion de contingence",
      blocs: [
        {
          b: "p",
          t: "Les exemples les plus importants de vérités nécessaires a posteriori sont des **identités théoriques** découvertes par les sciences : l'eau est H2O, la chaleur est le mouvement moléculaire, l'or est l'élément de numéro atomique 79. On les a apprises par l'expérience ; pourtant, si elles sont vraies, elles sont nécessaires.",
        },
        {
          b: "ex",
          titre: "La Terre jumelle (Putnam, 1975)",
          t: [
            "Hilary Putnam (« The Meaning of “Meaning” », 1975) imagine une planète semblable à la Terre en tout, sauf que le liquide qui remplit les lacs, tombe en pluie et désaltère y a une composition chimique différente, qu'il note XYZ. Les habitants l'appellent « eau ».",
            "Selon Putnam, le XYZ n'est pas de l'eau, même s'il en a toutes les apparences : notre mot « eau » désigne la substance qui a la **même nature** que les échantillons de notre entourage, et cette nature s'est révélée être H2O. Dans tout monde possible, l'eau est H2O ; un liquide qui ne l'est pas n'est pas de l'eau. L'identité « eau = H2O » est donc nécessaire, quoique découverte.",
          ],
        },
        {
          b: "p",
          t: "Reste à expliquer pourquoi ces identités **semblent** contingentes. Kripke propose de redécrire ce que nous imaginons. Quand nous pensons « l'eau aurait pu ne pas être H2O », nous imaginons en réalité une situation de connaissance semblable à la nôtre (un liquide transparent qui désaltère, appelé « eau ») où ce liquide serait autre chose que H2O. Cette situation est possible ; mais ce qu'elle contient n'est pas de l'eau. Ce qui est contingent, c'est qu'un liquide de ces **apparences** soit H2O, non que l'eau le soit.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Nous pouvons imaginer une situation où « l'eau » ne serait pas H2O. (constat)",
            "Ce que nous imaginons alors est une situation épistémiquement semblable à la nôtre, où un liquide d'apparences semblables est autre chose. (redescription)",
            "Ce liquide n'est pas de l'eau, car « eau » désigne rigidement la substance de nos échantillons. (thèse de la désignation rigide)",
            "Donc l'imaginabilité ne montre pas que l'eau aurait pu ne pas être H2O : la contingence est une illusion. (conclusion)",
          ],
        },
        {
          b: "rem",
          titre: "La sémantique à deux dimensions",
          t: "Des philosophes comme David Chalmers (*The Conscious Mind*, 1996) et Frank Jackson (*From Metaphysics to Ethics*, 1998) ont systématisé cette idée, en reprenant la sémantique dite **bidimensionnelle** de Robert Stalnaker (« Assertion », 1978) et de Martin Davies et Lloyd Humberstone (1980) : un énoncé a deux sortes de conditions de vérité. La première fait varier le monde qu'on prend pour le monde réel : si le liquide de nos lacs avait été XYZ, « eau » aurait désigné XYZ. La seconde garde le monde réel fixe, donc la référence fixée, et fait varier le monde où l'on évalue l'énoncé : l'eau est H2O partout. « L'eau est H2O » est contingent selon la première et nécessaire selon la seconde. L'idée est discutée, mais elle donne un cadre précis à l'illusion de contingence. Sa forme logique (le monde pris pour actuel, le monde d'évaluation, l'opérateur « actuellement ») est exposée dans la logique « Logique modale », chapitre « La logique modale du premier ordre », section « Désignateurs rigides et descriptions ».",
        },
        {
          b: "retenir",
          t: [
            "Identités théoriques (eau = H2O, chaleur = mouvement moléculaire) : nécessaires et a posteriori.",
            "Terre jumelle (Putnam 1975) : XYZ n'est pas de l'eau ; « eau » désigne la nature de nos échantillons.",
            "Illusion de contingence : ce qui aurait pu être autre, c'est qu'un liquide de ces apparences soit H2O.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "contingent-a-priori",
      titre: "Le contingent a priori : fixer la référence",
      blocs: [
        {
          b: "p",
          t: "L'autre combinaison inattendue, le **contingent a priori**, apparaît quand on fixe la référence d'un nom par une description sans faire de cette description le sens du nom.",
        },
        {
          b: "ex",
          titre: "Le mètre étalon",
          t: [
            "Supposons qu'on définisse le mot « mètre » ainsi : « un mètre est la longueur de cette barre-ci, au temps t ». Pour celui qui pose cette définition, « la barre mesure un mètre au temps t » est connu **a priori** : il n'a pas besoin de mesurer la barre pour le savoir.",
            "Pourtant, l'énoncé est **contingent** : la barre aurait pu être plus longue (si on l'avait chauffée, par exemple). « Un mètre » désigne rigidement une longueur ; la barre a cette longueur par accident. La description a servi à **fixer la référence** du mot, non à en donner le sens.",
          ],
        },
        {
          b: "ex",
          titre: "Neptune",
          t: "Urbain Le Verrier calcule en 1846 la position d'une planète qui expliquerait les irrégularités de l'orbite d'Uranus, avant qu'on l'observe. Supposons qu'on nomme « Neptune » « la planète qui cause ces perturbations ». Alors « Neptune cause ces perturbations » est connu a priori par qui introduit le nom ; mais Neptune aurait pu exister sans causer ces perturbations (si son orbite avait été autre) : l'énoncé est contingent.",
        },
        {
          b: "piege",
          titre: "Fixer la référence n'est pas donner le sens",
          t: "Si « mètre » voulait **dire** « la longueur de cette barre, quelle qu'elle soit », alors, dans un monde où la barre est chauffée, « mètre » désignerait une autre longueur, et « la barre mesure un mètre » serait nécessaire. C'est parce que la description fixe une référence rigide sans devenir le sens du mot que l'énoncé est à la fois a priori et contingent.",
        },
        {
          b: "retenir",
          t: [
            "Contingent a priori : « la barre mesure un mètre » pour qui fixe ainsi le mot « mètre » ; « Neptune cause ces perturbations ».",
            "La description fixe la référence d'un nom rigide ; elle n'en donne pas le sens.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "gibbard",
      titre: "Une identité contingente ? Lumpl et Goliath",
      blocs: [
        {
          b: "p",
          t: "Si toute identité est nécessaire, deux choses qui pourraient être séparées ne sont pas identiques. Allan Gibbard (« Contingent Identity », 1975) propose un cas où cette conséquence semble absurde.",
        },
        {
          b: "ex",
          titre: "La statue et le morceau d'argile",
          t: [
            "Un sculpteur façonne séparément la moitié supérieure et la moitié inférieure d'une statue de Goliath, puis les assemble : au même instant naissent la **statue**, appelée Goliath, et le **morceau d'argile** dont elle est faite, appelé Lumpl. Plus tard, il plonge la statue dans l'eau, et statue et argile se dissolvent au même instant.",
            "Lumpl et Goliath ont toujours occupé le même lieu, eu la même masse, la même forme, la même histoire. On est tenté de dire : Lumpl = Goliath. Mais ils diffèrent par leurs propriétés **modales** : Lumpl aurait pu survivre à un écrasement en boule, Goliath non. Si la loi de Leibniz s'applique aux propriétés modales, ils ne sont pas identiques.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Gibbard : une identité contingente", t: "Lumpl est identique à Goliath, mais **contingentement** : ils auraient pu ne pas l'être. Pour éviter la preuve de Kripke, Gibbard soutient que les noms « Lumpl » et « Goliath » ne sont pas rigides de la même manière : les propriétés modales d'un objet dépendent de la sorte sous laquelle on le désigne." },
            { titre: "Lewis : des contreparties variables", t: "David Lewis (« Counterparts of Persons and Their Bodies », 1971) admet aussi des identités contingentes, grâce à la théorie des contreparties : un même objet a des contreparties différentes selon qu'on le considère comme statue ou comme argile. Sa théorie est présentée au chapitre « La logique modale du premier ordre » ; on y renvoie." },
            { titre: "Kripke et ses successeurs : deux objets qui coïncident", t: "Ceux qui tiennent à la nécessité de l'identité concluent que Lumpl et Goliath sont **deux** objets qui coïncident, sans être identiques : la statue est **constituée** par l'argile. Cette thèse a ses propres difficultés, exposées dans le chapitre « Changer et durer : persistance, navire de Thésée et constitution »." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Gibbard (1975) : Lumpl et Goliath naissent et périssent ensemble, mais n'ont pas les mêmes propriétés modales.",
            "Soit identité contingente (Gibbard, Lewis), soit deux objets coïncidents (constitution).",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "transmondaine",
      titre: "L'identité à travers les mondes possibles",
      blocs: [
        {
          b: "p",
          t: "Dire « Socrate aurait pu être charpentier », c'est parler d'une situation possible où **Socrate lui-même** est charpentier. Qu'est-ce qui fait que l'homme de cette situation est Socrate, et non un autre ? C'est le problème de l'**identité transmondaine**.",
        },
        {
          b: "ex",
          titre: "Le paradoxe de Chisholm (1967)",
          t: [
            "Roderick Chisholm (« Identity through Possible Worlds », 1967) part d'Adam et de Noé. Adam aurait pu vivre un peu plus longtemps et Noé un peu moins ; on imagine donc un monde où Adam a l'une des propriétés de Noé, et Noé l'une de celles d'Adam. Puis un deuxième monde, où l'échange va un peu plus loin. Et ainsi de suite, chaque monde étant possible par rapport au précédent.",
            "Au bout de la chaîne, on arrive à un monde où « Adam » a toutes les propriétés qu'a Noé dans le monde réel, et inversement. Ce monde est-il distinct du monde réel ? Si l'on dit oui, deux mondes diffèrent seulement par **qui** est qui, sans aucune différence de qualités ; si l'on dit non, Adam est devenu Noé, ce qui contredit la transitivité de l'identité.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "La réponse de Kripke : les mondes sont stipulés", t: "Pour Kripke, on ne découvre pas un monde possible avec un télescope pour y chercher Socrate : on **stipule** une situation à propos de Socrate. Dire « Socrate aurait pu être charpentier », c'est poser une situation où *cet homme-là* est charpentier ; il n'y a pas à l'identifier par ses qualités." },
            { titre: "L'haeccéitisme", t: "Si deux mondes peuvent différer seulement par l'identité des individus (Adam jouant le rôle de Noé et inversement), sans aucune différence qualitative, on est **haeccéitiste** : l'identité des individus est un fait qui ne se ramène pas aux qualités. Alvin Plantinga (*The Nature of Necessity*, 1974) admet ainsi des essences individuelles." },
            { titre: "L'anti-haeccéitisme (Lewis)", t: "Pour Lewis, chaque individu n'existe que dans un monde ; ce qui le représente ailleurs est une **contrepartie**, choisie par ressemblance. Deux mondes qualitativement identiques sont un seul monde. Le paradoxe de Chisholm perd alors son mordant : la relation de contrepartie n'est pas transitive." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Identité transmondaine : qu'est-ce qui fait que l'individu d'un monde possible est Socrate ?",
            "Chisholm (1967) : la chaîne d'échanges entre Adam et Noé.",
            "Kripke : les mondes sont stipulés. Haeccéitisme : l'identité ne se ramène pas aux qualités. Lewis : contreparties non transitives.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "origine",
      titre: "L'essentialisme de l'origine",
      blocs: [
        {
          b: "p",
          t: "Si l'identité d'un individu n'est pas fixée par l'ensemble de ses qualités, certaines propriétés lui seraient pourtant **essentielles** : il ne pourrait pas exister sans elles. Kripke en propose une : l'**origine**.",
        },
        {
          b: "ex",
          titre: "La reine et la table",
          t: [
            "La reine d'Angleterre aurait pu ne jamais régner, vivre ailleurs, avoir un autre caractère. Mais aurait-elle pu naître d'autres parents ? Kripke juge que non : une femme née d'autres parents, même semblable en tout, serait une autre personne.",
            "De même, une table faite d'un certain bloc de bois aurait pu être peinte en rouge ou placée ailleurs ; mais une table faite d'un tout autre bloc, même semblable, ne serait pas *cette* table.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si une table A a été faite du bloc B, alors toute table faite d'un bloc entièrement différent de B serait une autre table que A (principe de suffisance de l'origine). (prémisse)",
            "Dans un monde où une table est faite d'un bloc entièrement différent, on peut concevoir qu'une table soit aussi faite de B, en même temps. (prémisse)",
            "Cette seconde table aurait la meilleure prétention à être A. (de 1 et 2)",
            "Donc A n'aurait pas pu être faite d'un bloc entièrement différent : son origine matérielle lui est essentielle. (conclusion, selon la reconstruction de Nathan Salmon, 1981)",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Une petite différence est-elle permise ?", t: "Si la table avait été faite d'un bloc presque identique (un éclat de bois en moins), aurait-elle été la même ? Il semble que oui. Mais alors, en répétant de petites différences, on arrive à un bloc entièrement différent : c'est un **sorite** de l'origine. Salmon y répond en niant que la relation « être possible par rapport à » soit transitive (il rejette le système S4 pour la nécessité métaphysique)." },
            { titre: "Les critiques", t: "D'autres doutent que l'intuition de Kripke soit universelle (une personne née d'un autre ovule, mais avec la même vie, ne serait-elle pas la même ?) et contestent les prémisses de l'argument (Teresa Robertson, 1998 ; Penelope Mackie, *How Things Might Have Been*, 2006). L'essentialisme de l'origine reste une thèse discutée, non un résultat." },
          ],
        },
        {
          b: "rem",
          titre: "L'origine et la création",
          t: "Pour une théologie de la création, l'origine de chaque chose est l'acte de Dieu qui la fait exister. Les théologiens se sont demandé ce qui fait l'individualité d'une créature et si Dieu pouvait créer « cette même » chose d'une autre manière ; la question rejoint celle du retour du non-existant (peut-on recréer *la même* chose après son anéantissement ?), exposée dans le chapitre « Le même et l'autre dans le kalām et la falsafa ».",
        },
        {
          b: "retenir",
          t: [
            "Kripke : l'origine est essentielle (la reine, ses parents ; la table, son bloc de bois).",
            "Argument (Salmon 1981) : le principe de suffisance de l'origine.",
            "Difficultés : le sorite de l'origine ; intuitions contestées (Robertson, Mackie).",
          ],
        },
      ],
    },
    // ───────────────────────────── 9
    {
      id: "esprit",
      titre: "Application : l'esprit est-il identique au cerveau ?",
      blocs: [
        {
          b: "p",
          t: "Les théories de l'identité ont une application célèbre : la thèse selon laquelle les états mentaux sont identiques à des états du cerveau (la douleur serait l'excitation de certaines fibres nerveuses). Les partisans de cette thèse, dans les années 1950-1960, la présentaient comme une identité **contingente**, découverte par la science comme « l'éclair est une décharge électrique ».",
        },
        {
          b: "p",
          t: "Kripke objecte : si « douleur » et le nom de l'état cérébral sont des désignateurs rigides, leur identité, si elle est vraie, est nécessaire. Or il semble possible d'avoir de la douleur sans cet état, ou cet état sans douleur. Et l'explication de l'illusion de contingence qui vaut pour « eau = H2O » ne marche pas ici : ce qu'on imaginerait serait une situation où quelque chose **paraît** douloureux sans l'être, mais pour la douleur, paraître douloureux, c'est être douloureux. L'argument complet, et les réponses qu'on lui a faites, sont exposés au chapitre « Identité, fonctionnalisme et causalité mentale » du domaine « Philosophie de l'esprit ».",
        },
        {
          b: "retenir",
          t: [
            "La théorie de l'identité esprit-cerveau se voulait une identité contingente, découverte par la science.",
            "Kripke : une identité entre désignateurs rigides est nécessaire ; or la douleur semble séparable de l'état cérébral, et l'illusion de contingence ne s'explique pas comme pour l'eau.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    { id: "e01", niveau: 1, notions: ["enigme"], type: "qcm", question: "Pourquoi « Hesperus = Phosphorus » a-t-il pu être une découverte, alors que « Hesperus = Hesperus » ne l'est pas ?",
      options: [
        o("Parce que les deux noms présentent le même astre de deux manières différentes", "Même dénotation (Vénus), sens différents (l'astre du soir, l'astre du matin) : c'est la solution de Frege en 1892.", true),
        o("Parce que Hesperus et Phosphorus sont deux astres", "Ils sont un seul astre, Vénus."),
        o("Parce que l'identité est contingente", "La valeur informative ne vient pas de la contingence : elle vient de la différence de sens."),
        o("Parce que « Hesperus = Hesperus » est faux", "Il est vrai, et trivialement."),
      ] },
    { id: "e02", niveau: 1, notions: ["enigme"], type: "vraifaux", affirmation: "Dans la *Begriffsschrift* (1879), Frege traitait l'égalité de contenu comme une relation entre des noms.", juste: true,
      pourquoi: "C'est sa première solution ; il l'abandonne en 1892, parce que l'usage des noms est arbitraire et qu'un énoncé d'identité nous apprend quelque chose sur le monde." },
    { id: "e03", niveau: 1, notions: ["trois-distinctions"], type: "qcm", question: "La distinction entre a priori et a posteriori porte sur :",
      options: [
        o("la manière dont une vérité est connue", "C'est une distinction épistémique : avec ou sans recours à l'expérience.", true),
        o("la manière dont une chose existe", "C'est la distinction du nécessaire et du contingent."),
        o("la signification des mots", "C'est la distinction de l'analytique et du synthétique."),
        o("la date de la découverte", "La date ne compte pas : seule compte la dépendance à l'égard de l'expérience."),
      ] },
    { id: "e04", niveau: 1, notions: ["trois-distinctions"], type: "nombre", question: "En croisant a priori / a posteriori et nécessaire / contingent, combien de combinaisons obtient-on ?", reponse: 4,
      pourquoi: "Deux fois deux : nécessaire a priori, contingent a posteriori (cas classiques), nécessaire a posteriori et contingent a priori (cas de Kripke)." },
    { id: "e05", niveau: 1, notions: ["a-posteriori"], type: "qcm", question: "Quel exemple Kripke donne-t-il d'une vérité nécessaire a posteriori ?",
      options: [
        o("« L'eau est H2O »", "On l'a découvert par l'expérience ; si c'est vrai, c'est vrai dans tous les mondes possibles.", true),
        o("« 2 + 2 = 4 »", "C'est nécessaire et a priori."),
        o("« Il pleut à Laval »", "C'est contingent et a posteriori."),
        o("« La barre mesure un mètre »", "C'est l'exemple du contingent a priori."),
      ] },
    { id: "e06", niveau: 1, notions: ["gibbard"], type: "qcm", question: "Dans l'exemple de Gibbard, que désignent « Lumpl » et « Goliath » ?",
      options: [
        o("Le morceau d'argile et la statue faite de cette argile", "Ils naissent et périssent ensemble, mais n'ont pas les mêmes propriétés modales.", true),
        o("Deux planètes", "Ce sont Hesperus et Phosphorus qui désignent un astre."),
        o("Deux personnages bibliques", "Le nom de Goliath vient de la Bible, mais ici il nomme une statue."),
        o("Deux mondes possibles", "Ce sont deux objets d'un même monde."),
      ] },
    { id: "e07", niveau: 1, notions: ["origine"], type: "vraifaux", affirmation: "Selon Kripke, la reine d'Angleterre aurait pu ne jamais régner, mais non naître d'autres parents.", juste: true,
      pourquoi: "C'est l'essentialisme de l'origine : régner est accidentel, l'origine est essentielle. Une femme née d'autres parents serait une autre personne." },
    { id: "e08", niveau: 1, notions: ["necessite"], type: "qcm", question: "Que dit le résultat de Barcan (1947) et de Kripke (1971) ?",
      options: [
        o("Si a = b, alors nécessairement a = b", "La nécessité de l'identité, qui découle de la loi de Leibniz et de la nécessité de a = a.", true),
        o("Toute identité est connue a priori", "Kripke soutient au contraire qu'il y a des identités nécessaires a posteriori."),
        o("Toute identité est contingente", "C'est l'inverse."),
        o("Deux noms ne désignent jamais le même objet", "C'est faux : Hesperus et Phosphorus désignent Vénus."),
      ] },
    // ── niveau 2
    { id: "e09", niveau: 2, notions: ["enigme"], type: "qcm", question: "Pourquoi Frege abandonne-t-il l'idée que « a = b » parle des noms « a » et « b » ?",
      options: [
        o("Parce que l'usage des noms est arbitraire : l'énoncé n'apprendrait qu'une convention, non un fait sur le monde", "Or la découverte de l'astronome porte sur les astres.", true),
        o("Parce que les noms n'existent pas", "Les noms existent ; le problème est ce qu'un énoncé d'identité nous apprend."),
        o("Parce que l'identité est toujours fausse", "Elle est vraie dans l'exemple."),
        o("Parce que Russell l'a réfuté avant lui", "« Sens et dénotation » (1892) précède « On Denoting » (1905)."),
      ] },
    { id: "e10", niveau: 2, notions: ["enigme"], type: "qcm", question: "Selon Russell, comment l'énoncé « Hesperus est Phosphorus » devient-il informatif ?",
      options: [
        o("Les noms abrègent des descriptions : l'énoncé dit qu'un seul objet est l'astre du soir et l'astre du matin", "Il affirme un fait sur le monde.", true),
        o("Les noms ont un sens qui est une idée dans l'esprit", "Frege refuse que le sens soit une idée ; Russell ne fait pas appel au sens."),
        o("L'énoncé parle des mots « Hesperus » et « Phosphorus »", "C'est la première solution de Frege."),
        o("L'énoncé est faux", "Il est vrai."),
      ] },
    { id: "e11", niveau: 2, notions: ["necessite"], type: "qcm", question: "À quelle étape la preuve de la nécessité de l'identité est-elle bloquée selon Quine ?",
      options: [
        o("Quand on substitue b à a à l'intérieur de « nécessairement », qui serait un contexte opaque", "Pour Quine, on ne peut pas appliquer la loi de Leibniz sous un opérateur modal ; il faut alors renoncer à la nécessité de re.", true),
        o("Quand on pose que a = a", "Quine ne conteste pas la réflexivité."),
        o("Quand on emploie la loi de Leibniz dans un contexte extensionnel", "Elle y est valide."),
        o("Nulle part : Quine accepte la preuve", "Il conteste la substitution dans les contextes modaux."),
      ] },
    { id: "e12", niveau: 2, notions: ["trois-distinctions"], type: "qcm", question: "« Tout triangle a trois angles » est vrai en vertu de la signification de ses termes. C'est donc un énoncé :",
      options: [
        o("analytique", "La distinction analytique / synthétique est sémantique : l'énoncé est vrai par la signification de « triangle ».", true),
        o("contingent", "Il n'aurait pas pu être faux."),
        o("a posteriori", "On le sait sans observation."),
        o("synthétique a posteriori", "Il est analytique et a priori."),
      ] },
    { id: "e13", niveau: 2, notions: ["a-posteriori"], type: "qcm", question: "Sur la Terre jumelle de Putnam, le liquide des lacs a la composition XYZ. Selon Putnam :",
      options: [
        o("ce n'est pas de l'eau, même s'il en a toutes les apparences", "« Eau » désigne la substance qui a la même nature que nos échantillons, H2O.", true),
        o("c'est de l'eau, puisqu'il désaltère", "Les apparences ne suffisent pas : c'est la nature qui compte."),
        o("c'est de l'eau dans un sens et pas dans l'autre", "Putnam ne retient pas cette solution."),
        o("la question n'a pas de sens", "Elle en a un, et Putnam y répond."),
      ] },
    { id: "e14", niveau: 2, notions: ["contingent-a-priori"], type: "vraifaux", affirmation: "Pour celui qui définit le mètre par « la longueur de cette barre au temps t », « la barre mesure un mètre au temps t » est connu a priori, mais est contingent.", juste: true,
      pourquoi: "Il le sait sans mesurer (a priori), mais la barre aurait pu être plus longue (contingent) : « mètre » désigne rigidement une longueur que la barre a par accident." },
    { id: "e15", niveau: 2, notions: ["transmondaine"], type: "qcm", question: "Quelle est la réponse de Kripke au problème de l'identification d'un individu dans un monde possible ?",
      options: [
        o("Les mondes possibles sont stipulés à propos d'individus donnés, non observés comme de lointaines planètes", "Dire « Socrate aurait pu être charpentier », c'est poser une situation à propos de Socrate lui-même.", true),
        o("Il faut chercher dans chaque monde l'individu le plus ressemblant", "C'est l'idée de la théorie des contreparties de Lewis."),
        o("Les individus n'existent que dans un seul monde", "C'est la thèse de Lewis."),
        o("Le problème est insoluble", "Kripke le juge mal posé, non insoluble."),
      ] },
    { id: "e16", niveau: 2, notions: ["origine"], type: "qcm", question: "Selon l'essentialisme de l'origine, laquelle de ces propriétés d'une table lui est essentielle ?",
      options: [
        o("Avoir été faite de tel bloc de bois", "Une table faite d'un tout autre bloc, même semblable, serait une autre table.", true),
        o("Être peinte en rouge", "Elle aurait pu être peinte autrement."),
        o("Être placée dans la cuisine", "Elle aurait pu être ailleurs."),
        o("Avoir quatre pieds", "Kripke ne fait pas de la forme une propriété essentielle."),
      ] },
    // ── niveau 3
    { id: "e17", niveau: 3, notions: ["necessite"], type: "validite", premisses: ["a = b"], conclusion: "b = a",
      explication: "Valide : la symétrie de l'identité. La nécessité de l'identité se démontre de façon semblable, en ajoutant la nécessité de a = a." },
    { id: "e18", niveau: 3, notions: ["a-posteriori"], type: "qcm", question: "Selon Kripke, quand nous imaginons que « l'eau aurait pu ne pas être H2O », qu'imaginons-nous vraiment ?",
      options: [
        o("Une situation où un liquide d'apparences semblables à l'eau est autre chose que H2O", "Ce liquide n'est pas de l'eau ; la contingence porte sur les apparences, non sur l'eau.", true),
        o("Un monde où l'eau est XYZ", "Ce liquide ne serait pas de l'eau : c'est ce que Kripke veut montrer."),
        o("Un monde sans eau", "Ce n'est pas ce que nous imaginons en pensant « l'eau aurait pu ne pas être H2O »."),
        o("Une contradiction", "La situation imaginée est cohérente ; elle est seulement mal décrite."),
      ] },
    { id: "e19", niveau: 3, notions: ["a-posteriori"], type: "qcm", question: "Selon la sémantique à deux dimensions, « l'eau est H2O » est :",
      options: [
        o("contingent selon la première dimension (ce que le monde réel s'avère être) et nécessaire selon la seconde", "Si nos lacs avaient contenu XYZ, « eau » aurait désigné XYZ ; une fois la référence fixée, l'eau est H2O partout.", true),
        o("nécessaire selon les deux dimensions", "La première dimension dépend de ce que le monde réel s'avère être."),
        o("contingent selon les deux dimensions", "La seconde rend l'énoncé nécessaire."),
        o("analytique", "L'énoncé n'est pas vrai par la signification des mots."),
      ] },
    { id: "e20", niveau: 3, notions: ["contingent-a-priori"], type: "qcm", question: "Pourquoi « Neptune cause les perturbations de l'orbite d'Uranus », dit par qui nomme ainsi la planète, est-il contingent ?",
      options: [
        o("Parce que Neptune aurait pu exister sans causer ces perturbations", "La description fixe la référence du nom, mais Neptune n'a cette propriété que par accident.", true),
        o("Parce que Neptune n'existe pas", "Neptune existe ; on l'a observée en 1846."),
        o("Parce qu'il est connu a posteriori", "Pour qui introduit le nom ainsi, il est connu a priori."),
        o("Parce que les noms propres ne sont pas rigides", "Ils le sont, selon Kripke : c'est ce qui rend l'énoncé contingent."),
      ] },
    { id: "e21", niveau: 3, notions: ["gibbard"], type: "qcm", question: "Par quelle propriété Lumpl et Goliath diffèrent-ils ?",
      options: [
        o("Lumpl aurait pu survivre à un écrasement en boule, Goliath non", "C'est une différence modale ; leurs propriétés actuelles (lieu, masse, histoire) sont les mêmes.", true),
        o("Ils n'ont pas la même masse", "Ils ont la même masse."),
        o("Ils ne sont pas nés au même moment", "Dans l'exemple, ils naissent et périssent ensemble."),
        o("Ils ne sont pas au même endroit", "Ils occupent toujours le même lieu."),
      ] },
    { id: "e22", niveau: 3, notions: ["gibbard"], type: "validite", premisses: ["Pl", "¬Pg"], conclusion: "l ≠ g",
      explication: "Valide : si P est « pouvoir survivre à un écrasement », la loi de Leibniz donne la non-identité. Pour la refuser, il faut nier que P soit une vraie propriété de l'objet (Gibbard, Lewis) ou accepter deux objets coïncidents." },
    { id: "e23", niveau: 3, notions: ["transmondaine"], type: "qcm", question: "Être haeccéitiste, c'est admettre que :",
      options: [
        o("deux mondes peuvent différer seulement par l'identité des individus, sans aucune différence qualitative", "L'identité des individus serait un fait qui ne se ramène pas aux qualités.", true),
        o("deux mondes qualitativement identiques sont un seul monde", "C'est l'anti-haeccéitisme de Lewis."),
        o("les individus ont des contreparties", "C'est la théorie de Lewis."),
        o("rien n'est essentiel à un individu", "L'haeccéitisme ne dit rien de tel."),
      ] },
    { id: "e24", niveau: 3, notions: ["trois-distinctions"], type: "vraifaux", affirmation: "Selon Kripke, tout ce qui est nécessaire est connu a priori.", juste: false,
      pourquoi: "Kripke montre au contraire qu'il y a des vérités nécessaires a posteriori, comme les identités découvertes par les sciences." },
    // ── niveau 4
    { id: "e25", niveau: 4, notions: ["transmondaine"], type: "qcm", question: "Dans le paradoxe de Chisholm, pourquoi la conclusion « Adam est devenu Noé » est-elle inacceptable ?",
      options: [
        o("Parce qu'elle contredit la transitivité de l'identité : chaque pas préserve l'identité, mais Adam ne peut pas être Noé", "La chaîne d'échanges semble mener d'Adam à Noé par des identités successives.", true),
        o("Parce qu'Adam et Noé ont vécu à des époques différentes", "Le paradoxe porte sur les mondes possibles, non sur la chronologie."),
        o("Parce que les mondes possibles n'existent pas", "Chisholm ne conteste pas qu'on en parle."),
        o("Parce qu'Adam aurait pu ne pas exister", "Ce n'est pas la difficulté."),
      ] },
    { id: "e26", niveau: 4, notions: ["transmondaine"], type: "qcm", question: "Pourquoi le paradoxe de Chisholm perd-il son mordant dans la théorie de Lewis ?",
      options: [
        o("Parce que la relation de contrepartie, fondée sur la ressemblance, n'est pas transitive", "Chaque monde contient une contrepartie d'Adam ressemblant au précédent, sans que la dernière soit une contrepartie d'Adam.", true),
        o("Parce que Lewis nie l'existence des mondes possibles", "Il les tient au contraire pour réels."),
        o("Parce que Lewis accepte que deux mondes diffèrent seulement par qui est qui", "C'est l'haeccéitisme, qu'il rejette."),
        o("Parce que les noms propres sont rigides", "C'est la réponse de Kripke."),
      ] },
    { id: "e27", niveau: 4, notions: ["origine"], type: "qcm", question: "Quelle difficulté pose le « sorite de l'origine » ?",
      options: [
        o("Si une petite différence de bloc est permise, une suite de petites différences mène à un bloc entièrement différent", "Salmon y répond en niant que la relation de possibilité soit transitive.", true),
        o("Il montre que les tables n'existent pas", "Il ne nie pas l'existence des tables."),
        o("Il montre que l'origine n'a aucune importance", "Il met en difficulté une version stricte de l'essentialisme de l'origine."),
        o("Il prouve la nécessité de l'identité", "Il n'a pas ce but."),
      ] },
    { id: "e28", niveau: 4, notions: ["esprit"], type: "qcm", question: "Pourquoi, selon Kripke, l'explication de l'illusion de contingence qui vaut pour « eau = H2O » ne vaut-elle pas pour « douleur = état cérébral » ?",
      options: [
        o("Parce que pour la douleur, paraître douloureux, c'est être douloureux : il n'y a pas d'apparence de douleur qui ne soit une douleur", "On ne peut pas dire qu'on imagine seulement « quelque chose qui ressemble à la douleur ».", true),
        o("Parce que la douleur n'existe pas", "Kripke ne le soutient pas."),
        o("Parce que l'eau n'est pas H2O", "L'eau est H2O."),
        o("Parce que les noms d'états cérébraux ne sont pas rigides", "Kripke les traite comme rigides."),
      ] },
    { id: "e29", niveau: 4, notions: ["enigme"], type: "qcm", question: "Pour un partisan de la référence directe, « Hesperus = Phosphorus » et « Hesperus = Hesperus » expriment la même proposition. Comment explique-t-il alors leur différence de valeur cognitive ?",
      options: [
        o("Par la manière dont on saisit la proposition, sous tel ou tel nom", "La différence n'est pas dans la proposition elle-même (Salmon, *Frege's Puzzle*, 1986).", true),
        o("Par le sens frégéen des noms", "Il refuse justement que les noms aient un sens frégéen."),
        o("En niant toute différence de valeur cognitive", "Il reconnaît la différence et cherche à l'expliquer."),
        o("En disant que l'énoncé parle des noms", "C'est la solution de 1879, que Frege a abandonnée."),
      ] },
    { id: "e30", niveau: 4, notions: ["contingent-a-priori", "trois-distinctions"], type: "qcm", question: "Pourquoi l'exemple du mètre étalon suppose-t-il que la description fixe la référence sans donner le sens du mot ?",
      options: [
        o("Parce que si « mètre » voulait dire « la longueur de cette barre, quelle qu'elle soit », l'énoncé serait nécessaire", "Dans un monde où la barre est chauffée, « mètre » désignerait alors la nouvelle longueur.", true),
        o("Parce que les descriptions n'ont jamais de sens", "Elles en ont : c'est le rôle qu'on leur donne qui change."),
        o("Parce que l'énoncé serait alors a posteriori", "Il resterait a priori ; c'est la contingence qui disparaîtrait."),
        o("Parce que la barre n'existe pas", "La barre existe."),
      ] },
    { id: "e31", niveau: 4, notions: ["necessite", "trois-distinctions"], type: "vraifaux", affirmation: "Que l'identité « Hesperus = Phosphorus » ait été découverte par l'observation montre qu'elle est contingente.", juste: false,
      pourquoi: "C'est confondre le mode de connaissance (a posteriori) et le statut modal (nécessaire). Selon Kripke, l'identité est nécessaire et connue a posteriori." },
    { id: "e32", niveau: 4, notions: ["gibbard"], type: "qcm", question: "Ceux qui tiennent à la nécessité de toute identité concluent de l'exemple de Gibbard que :",
      options: [
        o("Lumpl et Goliath sont deux objets qui coïncident, la statue étant constituée par l'argile", "Ils ne sont pas identiques, puisqu'ils ont des propriétés modales différentes.", true),
        o("Lumpl et Goliath sont contingentement identiques", "C'est la thèse de Gibbard, qu'ils rejettent."),
        o("Lumpl n'existe pas", "On ne nie pas l'existence de l'argile."),
        o("la loi de Leibniz est fausse", "Ils l'acceptent et en tirent la non-identité."),
      ] },
    // ── niveau 5
    { id: "e33", niveau: 5, notions: ["necessite"], type: "formaliser", phrase: "Hesperus est Phosphorus, et Phosphorus est une planète.", dictionnaire: { h: "Hesperus", p: "Phosphorus", P: "x est une planète" }, attendue: "h = p ∧ Pp" },
    { id: "e34", niveau: 5, notions: ["necessite"], type: "validite", premisses: ["h = p", "Pp"], conclusion: "Ph",
      explication: "Valide, par la loi de Leibniz (et la symétrie). Dans un contexte extensionnel, ce qui est vrai de Phosphorus est vrai de Hesperus." },
    { id: "e35", niveau: 5, notions: ["trois-distinctions", "a-posteriori"], type: "qcm", question: "Classe « la chaleur est le mouvement des molécules » selon Kripke.",
      options: [
        o("Nécessaire a posteriori", "C'est une identité théorique découverte par la science ; si elle est vraie, elle vaut dans tous les mondes.", true),
        o("Contingent a posteriori", "C'est la thèse que les premiers théoriciens de l'identité esprit-cerveau prêtaient à de tels énoncés ; Kripke la rejette."),
        o("Nécessaire a priori", "On ne le sait pas sans recherche empirique."),
        o("Contingent a priori", "Elle n'est ni a priori ni contingente."),
      ] },
    { id: "e36", niveau: 5, notions: ["origine"], type: "qcm", question: "Dans la reconstruction de Salmon, quel principe soutient l'argument en faveur de l'essentialisme de l'origine ?",
      options: [
        o("Le principe de suffisance : une table faite de tel bloc est cette table, et une table faite d'un bloc entièrement différent en serait une autre", "Si l'on conçoit les deux tables ensemble, la seconde aurait la meilleure prétention à être la première.", true),
        o("Le principe de raison suffisante", "C'est un principe de Leibniz, sans rapport ici."),
        o("Le principe de l'identité des indiscernables", "Il n'est pas la prémisse de l'argument."),
        o("Le principe de non-contradiction", "Il ne suffit pas à établir l'essentialisme."),
      ] },
    { id: "e37", niveau: 5, notions: ["necessite", "gibbard"], type: "qcm", question: "Comment Gibbard évite-t-il la preuve de Kripke pour soutenir une identité contingente ?",
      options: [
        o("En soutenant que les noms « Lumpl » et « Goliath » ne sont pas rigides de la même manière, les propriétés modales dépendant de la sorte sous laquelle on désigne l'objet", "La preuve suppose deux désignateurs rigides du même objet.", true),
        o("En niant la loi de Leibniz dans les contextes extensionnels", "Il ne la nie pas dans ces contextes."),
        o("En niant que Lumpl et Goliath existent", "Il admet qu'ils existent."),
        o("En niant la réflexivité de l'identité", "Il ne la nie pas."),
      ] },
    { id: "e38", niveau: 5, notions: ["esprit", "a-posteriori"], type: "qcm", question: "Les premiers partisans de l'identité esprit-cerveau comparaient « la douleur est tel état cérébral » à « l'éclair est une décharge électrique ». Que voulaient-ils dire ?",
      options: [
        o("Qu'il s'agit d'une identité contingente, découverte par la science", "Kripke objecte qu'une identité entre désignateurs rigides n'est pas contingente.", true),
        o("Que l'identité est connue a priori", "Ils la tenaient pour une découverte empirique."),
        o("Que la douleur n'existe pas", "Ils l'identifiaient à un état cérébral, non qu'ils la niaient."),
        o("Que l'éclair est une douleur", "La comparaison porte sur la forme de l'identité."),
      ] },
    { id: "e39", niveau: 5, notions: ["contingent-a-priori", "trois-distinctions"], type: "qcm", question: "Pour quelqu'un qui n'a pas fixé lui-même la référence de « mètre » et qui apprend la longueur de la barre dans un manuel, « la barre mesure un mètre » est :",
      options: [
        o("contingent et a posteriori", "Il le sait par le témoignage du manuel, donc par l'expérience ; l'énoncé reste contingent. Le cas a priori est celui de qui fixe la référence.", true),
        o("nécessaire et a priori", "L'énoncé n'est pas nécessaire."),
        o("contingent et a priori", "C'est le cas de celui qui fixe la référence, non de celui qui l'apprend."),
        o("nécessaire et a posteriori", "L'énoncé n'est pas nécessaire."),
      ] },
    { id: "e40", niveau: 5, notions: ["enigme", "necessite"], type: "qcm", question: "Quelle phrase résume le mieux la position de Kripke sur « Hesperus est Phosphorus » ?",
      options: [
        o("Nécessaire, puisque les deux noms désignent rigidement le même astre ; mais connue a posteriori, par l'observation", "Le statut modal et le mode de connaissance sont deux choses distinctes.", true),
        o("Contingente, puisqu'on aurait pu découvrir deux astres", "Ce qu'on aurait pu découvrir, c'est une autre situation de connaissance, non que Vénus ne soit pas Vénus."),
        o("Analytique, puisque les deux noms ont le même sens", "Ils n'ont pas le même sens frégéen ; Kripke nie d'ailleurs que les noms aient un tel sens."),
        o("Fausse, puisque deux noms désignent deux choses", "Les deux noms désignent Vénus."),
      ] },
  ],
};
