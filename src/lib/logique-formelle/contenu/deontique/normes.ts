import type { Chapitre, ModeleSaisi } from "../types";

/**
 * Trois mondes. Le monde actuel w1 voit deux mondes « où les normes sont respectées » (w2 et w3), qui se voient
 * eux-mêmes. p vraie dans les deux (obligatoire), q dans aucun (interdite), r dans w2 seulement (facultative).
 */
const regles: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { "": [["w1", "w2"], ["w1", "w3"], ["w2", "w2"], ["w3", "w3"]] },
  valuation: { p: ["w2", "w3"], q: [], r: ["w2"] },
};

/** Un monde actuel où p est faux (on n'obéit pas), et deux mondes idéaux où p est vrai. */
const desobeir: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { "": [["w1", "w2"], ["w1", "w3"], ["w2", "w2"], ["w3", "w3"]] },
  valuation: { p: ["w2", "w3"], q: ["w1", "w2"] },
};

export const normes: Chapitre = {
  id: "normes",
  titre: "Obligation, permission, interdiction",
  resume: "Les opérateurs O, P, F : l'obligatoire, le permis, l'interdit et le facultatif ; Leibniz, Mally, von Wright ; normes et propositions normatives ; le dilemme de Jørgensen.",
  notions: [
    { id: "norme", nom: "Norme et raisonnement normatif" },
    { id: "sortes", nom: "Les sortes de normes et les éléments d'une norme (von Wright)" },
    { id: "statuts", nom: "Obligatoire, interdit, permis, facultatif" },
    { id: "moyen-fin", nom: "Des fins aux moyens : O(q → p), O q ⊢ O p" },
    { id: "permission", nom: "Permission faible et permission forte" },
    { id: "lacunes", nom: "Lacunes, conflits et règle de clôture" },
    { id: "cloture-equivalence", nom: "« Non permis donc interdit » et « non interdit donc permis »" },
    { id: "contradiction-taklif", nom: "Non-contradiction déontique et taklīf de l'impossible" },
    { id: "typologie-normes", nom: "Concepts déontiques, axiologiques, anankastiques" },
    { id: "gardies-deo", nom: "Opérateurs déontiques de Gardies : forte/faible, indice d'autorité" },
    { id: "etre-faire", nom: "Devoir-être et devoir-faire" },
    { id: "langue", nom: "Devoir, pouvoir, falloir : du français aux opérateurs" },
    { id: "boulique-teleo", nom: "Modalités bouliques et téléologiques" },
    { id: "raisonnement-pratique", nom: "Le raisonnement pratique défaisable" },
    { id: "leibniz", nom: "Leibniz et les modalités du droit" },
    { id: "mally", nom: "Mally (1926) et l'effondrement de son système" },
    { id: "vonwright", nom: "Von Wright (1951) et la logique déontique moderne" },
    { id: "descriptif", nom: "Norme et proposition normative, usage prescriptif et usage descriptif" },
    { id: "jorgensen", nom: "Le dilemme de Jørgensen (1937)" },
    { id: "anticognitivisme", nom: "Anticognitivisme, émotivisme, Frege-Geach" },
    { id: "homonymes-deo", nom: "O, P, F : leurs autres sens (temps, syllogistique) et leur ressemblance avec □, ◇" },
  ],
  sections: [
    {
      id: "pourquoi",
      titre: "Raisonner sur ce qui doit être",
      blocs: [
        {
          b: "p",
          t: "Jusqu'ici, les logiques de ce cours parlent de ce qui *est*, de ce qui *serait* ou de ce qui *pourrait être*. Or une grande part de nos raisonnements porte sur ce qui *doit* être ou *doit* être fait : le règlement d'un immeuble, le Code de la route, une règle de jeu, un contrat, un commandement moral ou religieux. Ces raisonnements ont leur propre rigueur. Le voici, sur un règlement : « Il est interdit de fumer dans les locaux. La cafétéria fait partie des locaux. Donc il est interdit d'y fumer. » La conclusion suit, et elle suit **même si personne ne fume jamais** : on raisonne sur ce que la règle exige, non sur ce qui se passe.",
        },
        {
          b: "def",
          titre: "norme",
          t: [
            "Une **norme** est une règle qui dit qu'une chose doit être faite ou être le cas, ne doit pas l'être, ou peut l'être : elle **prescrit** une conduite ou un état de choses. On l'oppose à un énoncé qui **décrit** : « il fume » décrit ce qui se passe, « il est interdit de fumer » dit ce qui doit ne pas se passer.",
            "La **logique déontique** (du grec *to deon*, « ce qu'il faut, ce qui est dû ») étudie les raisonnements où figurent les concepts normatifs : l'**obligation**, l'**interdiction**, la **permission**. C'est une logique modale : ces concepts se traitent par des opérateurs qui s'appliquent à une phrase entière, comme $□$ et $◇$ dans la logique modale générale (voir le chapitre « Nécessaire, possible, contingent » de la logique modale).",
          ],
        },
        {
          b: "p",
          t: "Ce chapitre installe le vocabulaire, raconte comment la discipline est née et pose la question qui la fonde : peut-on vraiment appliquer une logique à des normes, qui ne sont ni vraies ni fausses ? Le système formel qui en résulte, la logique déontique standard, fait l'objet du chapitre suivant.",
        },
        {
          b: "p",
          t: "Deux raisons de s'y intéresser. La première est pratique : les juristes, les informaticiens qui écrivent des règlements ou des contrats exécutables, les concepteurs de systèmes d'intelligence artificielle qui doivent « obéir » à des règles ont besoin de savoir ce qui découle d'un ensemble de normes, et si cet ensemble est cohérent. La seconde est théorique : les normes mettent à l'épreuve la logique, car elles posent des problèmes que ni la vérité ni la nécessité ne connaissaient (on les rencontrera dans le chapitre « Les paradoxes déontiques »).",
        },
        {
          b: "ex",
          titre: "Des fins aux moyens : un raisonnement normatif",
          t: [
            "« Je dois me rendre à un colloque à Lyon. Pour me rendre à Lyon, il faut que j'achète mon billet. Donc je dois acheter mon billet. » Avec $p$ = « j'achète mon billet » et $q$ = « je me rends à Lyon » : $O q$ et $O(q → p)$, donc $O p$. L'inférence est valide en logique déontique standard, car $O$ se distribue sur l'implication (axiome K) : les obligations se **transmettent de la fin aux moyens nécessaires**.",
            "Prudence : « pour aller à Lyon, il faut acheter un billet » est un énoncé de **nécessité du moyen** (on le dit *anankastique*, voir plus bas), non d'obligation au sens de la loi. Le schéma $O(q → p), O q ⊢ O p$ ne vaut que si l'on prend ce « il faut » comme une obligation de la même source que la première.",
          ],
        },
      ],
    },
    {
      id: "statuts",
      titre: "Les quatre statuts d'un acte",
      blocs: [
        {
          b: "p",
          t: "Face à une norme, une conduite (ou un état de choses) reçoit un **statut**. On en distingue quatre, qui se répondent comme les modalités du carré aléthique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Obligatoire : $O p$", t: "« Il est obligatoire que $p$ » : il faut que $p$. Omettre $p$ est une faute. Exemples : porter sa ceinture en voiture, payer ses impôts." },
            { titre: "Interdit : $F p$", t: "« Il est interdit que $p$ » : il faut que non-$p$. Faire $p$ est une faute. Exemples : brûler un feu rouge, voler. (Le $F$ est l'initiale de l'anglais *forbidden*, comme $O$ de *obligatory* et $P$ de *permitted*.)" },
            { titre: "Permis : $P p$", t: "« Il est permis que $p$ » : $p$ n'est pas interdit. On peut faire $p$ sans faute. Exemples : se promener, répondre à un courriel." },
            { titre: "Facultatif : $P p ∧ P ¬p$", t: "Ni obligatoire ni interdit : on est libre de faire $p$ comme de ne pas le faire. Exemples : choisir sa route, mettre une cravate (quand aucun règlement ne l'impose)." },
          ],
        },
        {
          b: "piege",
          titre: "O, P, F : des lettres qui servent ailleurs",
          t: [
            "Ces trois lettres sont celles de l'anglais (*obligatory*, *permitted*, *forbidden*), et le site s'en sert dans d'autres logiques avec d'autres sens. $P$ et $F$ sont, en logique du temps, « il a été le cas que » et « il sera le cas que » (voir « La logique des temps de Prior ») : $F p$ « il est interdit que $p$ » ici, « un jour $p$ » là-bas. $O$ est aussi la lettre de la proposition particulière négative de la syllogistique (« Quelque $S$ n'est pas $P$ ») et celle d'un coin du carré modal (« possible que non-$p$ », voir « Nécessaire, possible, contingent »). Enfin le $P$ de la permission n'est pas le *P_a* que Hintikka employait pour « possible pour $a$ » (voir « Savoir et croire »).",
            "Autre ressemblance, de sens cette fois : $O p$ ressemble à *□p* et $P p$ à *◇p* (ce sont leurs analogues déontiques), mais $O p → p$ n'est pas valide alors que *□p → p* l'est en logique modale T : ce qui est obligatoire peut ne pas être fait. Les deux familles se rejoignent par l'axiome D ($O p → P p$), pas par T."
          ]
        },
        {
          b: "p",
          t: "Ces quatre statuts ne sont pas indépendants. Ce qui est **interdit**, c'est ce dont l'**omission** est obligatoire : interdire de fumer, c'est exiger qu'on ne fume pas. Ce qui est **permis**, c'est ce qui n'est **pas interdit**. Ce qui est **obligatoire**, c'est ce dont l'omission n'est pas permise. On peut donc partir d'un seul de ces concepts et définir les autres : la logique déontique standard le fait avec $O$, et le chapitre suivant en tire les conséquences exactes. Le même mouvement de dualité relie, en logique modale, le nécessaire et le possible ; c'est l'une des intuitions de Leibniz (section suivante).",
        },
        {
          b: "kripke",
          modele: regles,
          formules: ["p", "O p", "F q", "P r", "P r ∧ P ¬r"],
          titre: "Un premier regard sur les trois statuts",
          legende: "Une lecture provisoire, que le chapitre suivant précisera : le monde w1 est la situation réelle ; les flèches mènent aux situations où les normes sont respectées (w2 et w3). Une phrase est obligatoire en w1 quand elle est vraie dans **toutes** ces situations ($O p$), permise quand elle l'est dans **au moins une**. Ici $p$ est obligatoire, $q$ interdite (elle est fausse partout), $r$ facultative (vraie en w2, fausse en w3). Remarque : $p$ est fausse en w1 ; la situation réelle n'est pas une situation idéale.",
        },
        {
          b: "h",
          t: "« Permis » : deux sens à ne pas confondre",
        },
        {
          b: "p",
          t: "Le mot français « permis » est ambigu. Dans « tu peux tourner à droite », on dit en général que tourner à droite est **permis**, et on ne veut pas dire qu'il est facultatif : si une flèche verte l'impose, tourner est permis *et* obligatoire. La logique déontique prend donc **permis** au sens **large** : $P p$ veut dire « non interdit », ce qui comprend l'obligatoire. Le sens étroit, « permis mais non obligatoire », est le **facultatif**.",
        },
        {
          b: "piege",
          titre: "« Permis » n'exclut pas « obligatoire »",
          t: "Entendre « il est permis que $p$ » comme « il est permis que $p$ et il est permis que non-$p$ » est une erreur fréquente. L'obligatoire est permis : si $O p$, alors $P p$ (c'est le principe que le chapitre suivant appelle l'axiome D). Pour dire « permis mais non obligatoire », on écrit $P p ∧ P ¬p$, ou $P p ∧ ¬O p$.",
        },
        {
          b: "def",
          titre: "permission faible et permission forte",
          t: [
            "La **permission faible** est l'**absence d'interdiction** : un acte est faiblement permis si aucune norme ne l'interdit. La **permission forte** est une permission **positive** : une norme (ou une autorité) l'accorde explicitement, par exemple une dérogation, une autorisation, un droit reconnu.",
            "La distinction est due à von Wright (*Norm and Action*, 1963). Elle a un enjeu pratique : une autorisation donnée par écrit peut être retirée par une norme nouvelle ; une simple absence d'interdit n'est protégée par rien. Les juristes parlent aussi de permission **négative** et **positive** (Alchourrón et Bulygin). Dans la logique déontique standard, le $P$ est la permission faible : $P p$ dit seulement que $¬F p$.",
          ],
        },
        {
          b: "h",
          t: "Lacunes, conflits et règle de clôture",
        },
        {
          b: "p",
          t: "Un système de normes réel est rarement parfait. Il peut laisser un acte **sans qualification** : ni obligatoire, ni interdit, ni explicitement permis. C'est une **lacune** normative (Alchourrón et Bulygin, *Normative Systems*, 1971). Il peut aussi qualifier un acte **de deux manières incompatibles** : obligatoire par une règle et interdit par une autre. C'est un **conflit** de normes.",
        },
        {
          b: "p",
          t: "Pour combler les lacunes, beaucoup de systèmes adoptent une **règle de clôture** : « tout ce qui n'est pas interdit est permis ». C'est le principe du droit pénal moderne, *nullum crimen sine lege* (« pas de crime sans loi »). Avec cette règle, il n'y a plus de lacune : chaque acte est interdit, ou faiblement permis. Elle identifie donc la permission à la permission faible. Les conflits, eux, ne disparaissent pas par décret : ils font l'objet d'un chapitre entier (« Les paradoxes déontiques »).",
        },
        {
          b: "ex",
          titre: "Une lacune et un conflit",
          t: [
            "*Lacune.* Un règlement de piscine interdit de courir et oblige à se doucher. Il ne dit rien du port d'un bonnet : le bonnet n'est ni obligatoire, ni interdit, ni explicitement permis. Avec la règle de clôture, il est permis.",
            "*Conflit.* Deux articles : « les visiteurs doivent déposer leur sac à l'entrée » et « les visiteurs ne doivent rien laisser sans surveillance ». Pour qui n'a personne à qui confier son sac, déposer le sac est à la fois obligatoire et interdit.",
          ],
        },
        {
          b: "rem",
          titre: "Une lecture rationaliste des statuts",
          t: "Les théologiens muʿtazilites lisent les statuts comme **déterminés par la nature rationnelle de l'acte**, avant toute Loi : un acte est obligatoire si son omission est *qabīḥ* (mauvaise), interdit s'il est *qabīḥ*, permis s'il n'est ni l'un ni l'autre ; la Loi vient confirmer ou compléter. Pour les ashʿarites, il n'y a pas de statut avant la Loi. La logique déontique est neutre sur cette question : voir le chapitre « Les cinq qualifications (al-aḥkām al-khamsa) » pour les définitions classiques et leur débat.",
        },
        {
          b: "rem",
          titre: "Tout ce qui n'est pas permis est interdit : deux formules, une seule ?",
          t: [
            "Deux phrases circulent : « tout ce qui n'est pas **permis** est interdit » et « tout ce qui n'est pas **interdit** est permis ». Si l'on définit $F p$ comme $¬P p$ (interdit = non permis), la première s'écrit $¬P p → F p$ et la seconde $¬F p → P p$ : ce sont deux manières de dire la même équivalence, donc elles sont **logiquement équivalentes** et triviales.",
            "La question n'a de sens que pour un système où « interdit » et « permis » sont **déclarés par des textes distincts**. La première phrase exprime alors une **fermeture** (rien n'est permis sans texte) ; la seconde, une **liberté par défaut** (rien n'est interdit sans texte). Elles cessent d'être équivalentes, et si aucune des deux n'est adoptée, il reste des lacunes.",
          ],
        },
        {
          b: "rem",
          titre: "Non-contradiction déontique et obligation impossible",
          t: "Dans SDL, la formule $O p ∧ O ¬p$ est exclue par l'axiome D. En théorie du droit islamique (uṣūl), on exclut qu'un même acte soit à la fois obligatoire et interdit sous le même rapport pour une **autre raison** : on y verrait une imposition de l'impossible (*taklīf mā lā yuṭāq*, voir le chapitre « Les paradoxes déontiques »). Deux motifs différents, la même conclusion : l'un tient à un axiome du système, l'autre à une conception de la justice de la Loi.",
        },
        {
          b: "rem",
          titre: "Normes, valeurs, nécessité du moyen",
          t: "Von Wright (*Norm and Action*, 1963) distingue les concepts **déontiques** (obligatoire, permis, interdit), **axiologiques** (bon, mauvais, meilleur) et **anankastiques** (nécessaire pour atteindre une fin : « pour passer l'examen, il faut réviser »). La logique déontique standard ne formalise que la première famille ; les deux autres demandent un traitement propre (logique des préférences ; logique des moyens et des fins).",
        },
        {
          b: "h",
          t: "Quatre opérateurs chez Gardies",
        },
        {
          b: "rem",
          titre: "La liste de symboles de Gardies : une notation, non un cadre à reprendre",
          t: "Dans la liste de symboles de l'*Essai sur la logique des modalités* (1979), Gardies note les opérateurs déontiques par des lettres voisines de celles de ce cours, avec une dualité **forte/faible** aussi pour l'obligation : *Op* (obligation forte) et *Pp* (permission faible), puis *O'p* (obligation faible) et *P'p* (permission forte, autorisation positive). Il indexe aussi par l'**autorité** : *O_x p* se lit « l'autorité $x$ oblige à ce que $p$ ». Nous ne disposons que d'extraits de l'ouvrage : les définitions exactes de chaque opérateur restent à vérifier dans le texte complet. Retenir surtout l'idée de l'indice d'autorité, qui permet de traiter des normes de sources différentes (loi, parent, contrat) et leurs conflits.",
        },
      ],
    },
    {
      id: "types",
      titre: "Normes, propositions normatives et vérité",
      blocs: [
        {
          b: "h",
          t: "Les sortes de normes",
        },
        {
          b: "p",
          t: "Toutes les normes ne se ressemblent pas. Dans *Norm and Action* (1963), von Wright en distingue trois grandes sortes, auxquelles il joint trois sortes secondaires.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les règles (de jeu, de grammaire)", t: "Elles disent ce qui compte comme un coup valide : « le fou se déplace en diagonale ». Les enfreindre, c'est ne pas jouer aux échecs." },
            { titre: "Les prescriptions", t: "Des commandements émis par une autorité à l'adresse d'un sujet : lois, ordres, règlements. Ce sont les normes que la logique déontique étudie d'abord." },
            { titre: "Les directives (ou normes techniques)", t: "Des moyens en vue d'une fin : « si tu veux que la sauce épaississe, remue-la ». Elles n'ont pas d'autorité derrière elles, seulement un rapport de moyen à fin." },
            { titre: "Les coutumes, les principes moraux, les règles idéales", t: "Les trois sortes secondaires : usages d'un groupe, exigences de la conscience, modèles de ce qu'est un bon dirigeant, un bon médecin." },
          ],
        },
        {
          b: "p",
          t: "Une prescription complète a, toujours d'après von Wright, plusieurs éléments : son **caractère** (obligation, interdiction ou permission), son **contenu** (ce qui doit, ne doit pas ou peut être fait), sa **condition d'application** (« quand il pleut »), l'**autorité** qui l'émet, le **sujet** à qui elle s'adresse, l'**occasion** où elle s'applique, sa **promulgation** (sa publication) et sa **sanction**. La logique déontique standard ne retient que deux de ces éléments, le caractère et le contenu : elle laisse de côté l'autorité, le sujet et le temps. C'est une simplification volontaire, dont on verra le prix.",
        },
        {
          b: "h",
          t: "Devoir-être et devoir-faire",
        },
        {
          b: "p",
          t: "Sur quoi porte une obligation ? Deux réponses. L'obligation peut porter sur un **état de choses** : « il faut que la porte soit fermée » (en allemand *Seinsollen*, « devoir-être »). Elle peut aussi porter sur une **action d'un agent** : « il faut que Paul ferme la porte » (*Tunsollen*, « devoir-faire »). Le premier cas ne dit pas qui doit agir ; le second dit qui, et ce qu'il doit faire.",
        },
        {
          b: "p",
          t: "Le système de Mally (1926) et la logique déontique standard sont des logiques du devoir-être : $O p$ s'applique à une phrase $p$ entière, une *proposition*, sans agent ni temps. Von Wright (1951) était parti du devoir-faire : ses opérateurs s'appliquaient à des types d'actes. La logique du devoir-faire a été reprise ensuite avec un opérateur d'agentivité (« l'agent voit à ce que… », en anglais *stit*) : on y reviendra dans le chapitre sur les paradoxes. Dans tout ce cours, $O p$ se lit « il est obligatoire que $p$ » (devoir-être).",
        },
        {
          b: "h",
          t: "Usage prescriptif, usage descriptif",
        },
        {
          b: "p",
          t: "Quand un officier dit « Partez ! », il **prescrit**. Quand un professeur de droit dit « selon le règlement de l'immeuble, il est interdit de fumer dans l'escalier », il **décrit** ce que le règlement exige. Le même mot « interdit » a deux **usages**. Le premier crée ou impose la norme ; le second **rapporte** qu'une norme existe dans un système donné. Von Wright appelle **proposition normative** (*norm-proposition*) l'énoncé de l'usage descriptif et réserve le mot **norme** à la prescription.",
        },
        {
          b: "def",
          titre: "proposition normative",
          t: "Une **proposition normative** est un énoncé qui dit qu'une norme **appartient à un système normatif donné** : « d'après le Code de la route, il est obligatoire de s'arrêter au feu rouge ». Elle est **vraie ou fausse**, selon ce que contient le système. Une **norme**, au sens strict, est la prescription elle-même : « arrêtez-vous au feu rouge ! », qui n'est ni vraie ni fausse, mais **en vigueur** ou non, **respectée** ou non.",
        },
        {
          b: "p",
          t: "La distinction a une conséquence : la même phrase « il est obligatoire de $p$ » est vraie dans un système et fausse dans un autre. Une proposition normative est **relative** à un système. Sauf précision contraire, ce cours écrit $O p$ en sous-entendant « d'après le système normatif considéré » et traite $O p$ comme un énoncé vrai ou faux. Pour les cinq statuts des juristes de l'islam, par exemple, le système considéré est le droit tiré des sources par les uṣūlīs (voir le chapitre « Les cinq qualifications »).",
        },
        {
          b: "rem",
          titre: "Violer une norme n'est pas la réfuter",
          t: "Une norme peut être violée sans cesser d'être en vigueur : l'interdit de voler ne devient pas faux le jour où quelqu'un vole. En termes de la logique déontique, $F p ∧ p$ est parfaitement cohérent : le vol est interdit **et** il a lieu. Il serait absurde d'écrire $F p → ¬p$ comme une loi logique (ce serait dire que les interdits sont toujours respectés).",
        },
      ],
    },
    {
      id: "histoire",
      titre: "De Leibniz à von Wright",
      blocs: [
        {
          b: "p",
          t: "La logique déontique est à la fois très ancienne par son idée et très jeune par sa forme. L'idée d'une logique du droit est médiévale, puis leibnizienne. La forme de la logique déontique moderne date du milieu du XXᵉ siècle.",
        },
        {
          b: "histoire",
          titre: "Leibniz : les modalités du droit (vers 1670)",
          t: [
            "Dans ses écrits de jeunesse sur le droit (les *Elementa juris naturalis*, rédigés vers 1670-1672), **Leibniz** (1646-1716), juriste de formation, remarque que les concepts du droit se comportent comme les modalités du carré aristotélicien. Il définit le juste par rapport à l'**homme de bien** (*vir bonus*) : le **licite** (*licitum*) est ce qui est *possible* pour l'homme de bien, le **dû** (*debitum*) ce qui lui est *nécessaire*, l'**illicite** (*illicitum*) ce qui lui est *impossible*. Le facultatif, ce qui n'est ni dû ni illicite, répond au contingent.",
            "Il y voit mieux qu'une analogie : une **même structure logique**, de sorte que les règles de conversion entre nécessaire et possible valent pour le dû et le licite. C'est l'origine de la dualité entre $O$ et $P$ que le chapitre suivant démontrera. Leibniz n'a pas de sémantique : elle viendra avec les mondes possibles de Hintikka et de Kripke, près de trois siècles plus tard.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Nécessaire ↔ obligatoire", t: "Le nécessaire est vrai dans toutes les situations possibles ; l'obligatoire, dans toutes les situations où les normes sont respectées. *□p* et $O p$." },
            { titre: "Possible ↔ permis", t: "Le possible est vrai dans au moins une situation possible ; le permis, dans au moins une situation où les normes sont respectées. *◇p* et $P p$." },
            { titre: "Impossible ↔ interdit", t: "L'impossible est ce dont la négation est nécessaire ; l'interdit, ce dont la négation est obligatoire. *□¬p* et $F p$." },
            { titre: "Contingent ↔ facultatif", t: "Le contingent est possible sans être nécessaire ; le facultatif, permis sans être obligatoire. *◇p ∧ ◇¬p* et $P p ∧ P ¬p$." },
          ],
        },
        {
          b: "p",
          t: "Cette analogie a un revers. Les modalités aléthiques ont une propriété que les normes n'ont pas : ce qui est nécessaire est **vrai** (*□p → p*, l'axiome T de la logique modale) ; ce qui est obligatoire peut très bien **ne pas être** réalisé. La logique déontique est une logique modale où l'axiome T **échoue**, et cet échec est sa marque.",
        },
        {
          b: "histoire",
          titre: "Mally (1926) : la première logique des normes",
          t: [
            "**Ernst Mally** (1879-1944), philosophe de Graz et élève d'Alexius Meinong, publie en 1926 les *Grundgesetze des Sollens. Elemente der Logik des Willens* (« Lois fondamentales du devoir. Éléments d'une logique de la volonté »). C'est le premier système formel de logique des normes. Il prend pour primitifs un opérateur du **devoir-être** (« $p$ doit être ») et une constante, le *schlechthin Gesollte*, « ce qui doit être sans condition », et pose cinq axiomes.",
            "Le système paraît raisonnable, mais il ne tient pas. Dès 1939, on observe, notamment avec Karl Menger, qu'il prouve l'équivalence $O p ↔ p$ : **tout ce qui est le cas est obligatoire, et tout ce qui est obligatoire est le cas**. Il ne reste aucune place pour la désobéissance ni pour le simple permis. Le système de Mally s'**effondre** (*collapse*). Il a montré, à ses dépens, que traduire naïvement des intuitions sur le devoir en axiomes mène vite à des conséquences désastreuses.",
          ],
        },
        {
          b: "histoire",
          titre: "Von Wright (1951) : le véritable départ",
          t: [
            "**Georg Henrik von Wright** (1916-2003), élève de Wittgenstein et son successeur à Cambridge, publie « Deontic Logic » dans la revue *Mind* en 1951 (60, p. 1-15), en même temps que *An Essay in Modal Logic*. Il y range les modalités en quatre familles : **aléthiques** (nécessaire, possible), **épistémiques** (vérifié, douteux), **existentielles** (universel, existant) et **déontiques** (obligatoire, permis, interdit). Il note qu'elles se laissent traiter par une même algèbre.",
            "Le mot « **déontique** » lui a été suggéré, dit-il, par le philosophe C. D. Broad, d'après le grec *to deon* (Bentham avait déjà forgé « déontologie » au XIXᵉ siècle sur la même racine). Von Wright prend la **permission** pour primitive, applique les opérateurs à des **types d'actes**, et pose notamment qu'**un acte est permis ou que sa négation l'est** (ce qui revient, dans les notations actuelles, à $P p ∨ P ¬p$, c'est-à-dire à l'axiome D) et que la permission se distribue sur la disjonction ($P(p ∨ q) ↔ P p ∨ P q$). Ces principes sont aujourd'hui des théorèmes de la logique déontique standard.",
          ],
        },
        {
          b: "p",
          t: "La suite se fait en quelques étapes que le cours retrouvera.",
        },
        {
          b: "liste",
          items: [
            "1957-1958 : **Kanger** puis **Anderson** réduisent l'obligation à la nécessité aléthique, en ajoutant une constante de « sanction » (chapitre suivant).",
            "1957 : **Hintikka** introduit des « alternatives déontiques » (mondes où les normes sont respectées), prélude à la sémantique de Kripke (1963) appliquée au devoir : c'est la sémantique standard.",
            "1963 : **Chisholm** publie l'exemple des obligations « contraires au devoir », qui met en échec la logique standard (chapitre « Les paradoxes déontiques »).",
            "1956-1974 : **von Wright**, **Hansson** (1969), **Lewis** (1974) introduisent la logique **dyadique** des obligations conditionnelles (chapitre « Les obligations conditionnelles »).",
            "Depuis les années 1980 : logiques déontiques temporelles, de l'action, **défaisables**, systèmes à entrées-sorties.",
          ],
        },
        {
          b: "histoire",
          titre: "Von Wright, de 1951 à 1968",
          t: "Après l'article fondateur de 1951 (« Deontic Logic », *Mind*), von Wright revient sur ses choix : *Norm and Action* (1963) étudie les types de normes, puis *An Essay in Deontic Logic and the General Theory of Action* (1968) fait de la logique déontique une partie d'une théorie générale de l'**action**, où l'obligation porte sur des actes plutôt que sur des états de choses.",
        },
      ],
    },
    {
      id: "jorgensen",
      titre: "Le dilemme de Jørgensen",
      blocs: [
        {
          b: "p",
          t: "Pourquoi la logique des normes a-t-elle mis si longtemps à naître ? À cause d'une objection de principe, formulée en 1937 par le logicien danois **Jørgen Jørgensen** dans « Imperatives and Logic » (*Erkenntnis*, 7, 1937-1938, p. 288-296).",
        },
        {
          b: "def",
          titre: "dilemme de Jørgensen",
          t: [
            "Le **dilemme de Jørgensen** oppose deux faits qu'on voudrait tous deux conserver.",
            "(1) La **logique** étudie les rapports entre des énoncés qui sont **vrais ou faux** : une inférence est valide quand la vérité des prémisses garantit celle de la conclusion. (2) Or des **impératifs** et, plus généralement, des normes ne sont ni vrais ni faux. (3) Et pourtant, certaines inférences entre impératifs semblent **manifestement valides**.",
          ],
        },
        {
          b: "ex",
          titre: "Une inférence sur des ordres",
          t: [
            "« Rangez tous les livres de la table. — Ceci est un livre de la table. — Donc, rangez ceci. »",
            "Si on ne range pas ceci, on désobéit à l'ordre de départ : l'inférence semble aussi contraignante qu'un syllogisme. Mais une phrase comme « rangez tous les livres » n'est pas **vraie** : comment une inférence pourrait-elle **conserver la vérité** de prémisses qui n'en ont pas ?",
          ],
        },
        {
          b: "p",
          t: "Si on tient à (1) et à (2), on devrait conclure qu'il n'y a pas de logique des normes, malgré (3). Si on tient à (3), il faut reconnaître que la validité n'est pas seulement la conservation de la vérité, ou que les normes ont, d'une façon ou d'une autre, des conditions de vérité. On a proposé quatre sorties.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Nier la logique des normes", t: "Il n'y a pas de rapports logiques entre normes. Cette thèse a été défendue par le juriste Hans Kelsen dans ses derniers écrits (*Théorie générale des normes*, posthume, 1979), puis, avec des nuances, par von Wright lui-même (« Is There a Logic of Norms ? », 1991) : les relations de cohérence ou de conséquence dépendraient de la **volonté** de l'autorité, non de la logique." },
            { titre: "Changer la notion de validité", t: "On remplace la conservation de la vérité par une autre propriété : la conservation de la **satisfaction** (un ordre est « satisfait » quand on fait ce qu'il demande ; Hofstadter et McKinsey, 1939), ou l'impossibilité de **souscrire** aux prémisses tout en refusant la conclusion (Hare, *The Language of Morals*, 1952, qui sépare le contenu descriptif d'une phrase, son *phrastique*, de l'acte de prescrire, son *néustique*)." },
            { titre: "Passer aux propositions normatives", t: "On ne raisonne pas sur les normes, mais sur les **énoncés qui décrivent** les normes d'un système : « d'après le système $S$, il est obligatoire que $p$ ». Ces énoncés sont vrais ou faux, et on peut leur appliquer une logique (Kalinowski, 1953 ; Alchourrón, 1969 ; Alchourrón et Bulygin, 1971)." },
            { titre: "Réduire à la logique aléthique", t: "On définit « obligatoire » par « nécessaire » et par une constante de sanction ($O p$ pour « nécessairement, si non-$p$, alors sanction »). Les phrases déontiques deviennent des phrases modales ordinaires, vraies ou fausses (Kanger, Anderson ; voir le chapitre suivant)." },
          ],
        },
        {
          b: "p",
          t: "Ce cours suit la troisième sortie, et en partie la quatrième : la logique déontique standard traite $O p$ comme une phrase **vraie ou fausse** (vraie quand $p$ est vraie dans toutes les situations où les normes du système sont respectées). C'est une logique des **propositions normatives**. Son rapport aux normes elles-mêmes reste discuté, et David Makinson, dans « On a Fundamental Problem of Deontic Logic » (1999), a proposé de ne pas le trancher : choisir une logique des propositions normatives n'empêche pas de se demander ce qu'est la validité *des normes*. L'honnêteté commande de le savoir : la logique déontique standard ne prouve pas qu'il y a une logique des *ordres*, elle en étudie une pour les énoncés qui rapportent ce que les ordres, les lois, les règlements exigent.",
        },
        {
          b: "piege",
          titre: "Ne pas confondre les deux usages",
          t: "Dire « $F p$ » pour prescrire (« ne faites pas $p$ ! ») et dire « $F p$ » pour rapporter (« d'après la loi, $p$ est interdit ») sont deux actes. Dans les exercices et les preuves, on prend toujours le second : $F p$ est un énoncé vrai ou faux dans un modèle.",
        },
        {
          b: "rem",
          titre: "D'où vient le dilemme ? L'anticognitivisme",
          t: "Le dilemme de Jørgensen a une source de métaéthique : si les jugements moraux n'ont pas de valeur de vérité (**anticognitivisme** : l'émotivisme d'A. J. Ayer et de C. L. Stevenson y voit l'expression d'une attitude, l'expressivisme plus généralement), la validité ne peut plus se définir comme préservation de la vérité. Le **problème de Frege-Geach** (Peter Geach, années 1960) en est le pendant : « si mentir est mal, alors… » ne **dit** pas que mentir est mal ; comment alors raisonner correctement avec un tel énoncé ? Les deux difficultés posent la même question : sur quoi fonder la validité d'un raisonnement qui contient des normes ?",
        },
      ],
    },
    {
      id: "langue",
      titre: "Du français aux opérateurs",
      blocs: [
        {
          b: "p",
          t: "Le français exprime les statuts par des verbes et des locutions dont les sens se chevauchent. Quelques correspondances à connaître avant d'écrire des formules.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Obligatoire : $O p$", t: "« Il faut que… », « on doit… », « il est obligatoire de… », « on est tenu de… », « il est de rigueur de… »." },
            { titre: "Interdit : $F p$", t: "« Il est interdit de… », « il est défendu de… », « on ne doit pas… », « il ne faut pas… », « on n'a pas le droit de… »." },
            { titre: "Permis : $P p$", t: "« On peut… », « il est permis de… », « on a le droit de… », « on est autorisé à… », « rien n'interdit de… »." },
            { titre: "Facultatif : $P p ∧ P ¬p$", t: "« On est libre de… », « c'est au choix », « c'est facultatif », « on n'est pas obligé de… mais on peut »." },
          ],
        },
        {
          b: "piege",
          titre: "« Ne pas devoir » : deux négations différentes",
          t: [
            "La négation se place à deux endroits : devant l'opérateur ($¬O p$) ou devant son contenu ($O ¬p$, c'est-à-dire $F p$). Le français les confond.",
            "« Tu **ne dois pas** venir » se lit presque toujours « il t'est interdit de venir » : $F p$. « Tu **n'es pas obligé** de venir » veut dire « ce n'est pas obligatoire » : $¬O p$, c'est-à-dire « il est permis de ne pas venir » : $P ¬p$. « Tu n'as pas **le droit** de venir » : $F p$ encore, et non $¬O p$. Retiens : **nier le devoir**, c'est $¬O p$ (la porte s'ouvre à la permission de s'abstenir) ; **ordonner de s'abstenir**, c'est $O ¬p$.",
          ],
        },
        {
          b: "p",
          t: "Deux autres traits de la langue à ne pas manquer. D'abord « devoir » et « pouvoir » sont polysémiques (on l'a vu dans le chapitre sur les modalités : « tu peux sortir » est une permission, « il peut pleuvoir » une éventualité). Ensuite, dans « il est interdit de ne pas déclarer ses revenus », les deux négations s'**annulent** : $F ¬p$ est $O ¬¬p$, c'est-à-dire $O p$ : déclarer est obligatoire.",
        },
        {
          b: "rem",
          titre: "Expressions du français, impératifs, éthique",
          t: "En français courant, la **permission** se dit « avoir le droit de », « être autorisé à » ; l'**obligation**, « il faut que », « avoir à ». L'impératif (« ferme la porte ! ») a une dimension déontique : il crée une obligation, et le même énoncé peut être rapporté par « tu dois fermer la porte ». Enfin, la modalité dite **éthique** (les devoirs moraux) n'est qu'un **cas particulier** du déontique, celui où la source des normes est la morale.",
        },
        {
          b: "def",
          titre: "modalités bouliques et téléologiques",
          t: [
            "La modalité **boulique** exprime ce qui est possible ou nécessaire relativement à un **désir** : « tu devrais aller en Finlande pour Noël, toi qui aimes le froid ». La modalité **téléologique** l'exprime relativement à un **but** : « pour venir chez moi, il faut prendre le ferry ».",
            "Ces deux modalités ont la même structure que le déontique : un ensemble de mondes **idéaux** (ceux où le désir est comblé, ceux où le but est atteint). Seule change la **source de l'idéal** : un désir ou un objectif, au lieu d'une loi.",
          ],
        },
        {
          b: "ex",
          titre: "Le raisonnement pratique : vouloir, moyen, devoir",
          t: [
            "(1) « Je veux être élu maire ; je ne le serai que si je vais souvent au pub ; donc je dois aller souvent au pub. » Le schéma est : but voulu, condition nécessaire, conclusion « je dois faire le moyen ». Ce n'est pas une déduction au sens strict : elle suppose que le but **prime**.",
            "(2) Ajoutons : « je ne veux pas aller au pub ». Deux désirs s'opposent et le raisonnement ne dit pas lequel l'emporte : la conclusion n'est plus tirée. Le raisonnement pratique est donc **défaisable**. Les désirs en jeu relèvent du boulique, non du déontique pur.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Une **norme** prescrit ; une **proposition normative** décrit ce qu'un système de normes prescrit, et elle est vraie ou fausse.",
            "Les quatre statuts : **obligatoire** ($O p$), **interdit** ($F p$, l'omission est obligatoire), **permis** ($P p$, non interdit : l'obligatoire est permis) et **facultatif** ($P p ∧ P ¬p$).",
            "La **permission faible** est l'absence d'interdiction ; la **permission forte** est une autorisation positive. $P$ est ici la permission faible.",
            "Un système peut avoir des **lacunes** (acte non qualifié) et des **conflits** (acte qualifié deux fois) ; la **règle de clôture** comble les lacunes en permettant tout ce qui n'est pas interdit.",
            "Leibniz fait de l'obligatoire, du permis, de l'interdit et du facultatif les analogues du nécessaire, du possible, de l'impossible et du contingent. À la différence du nécessaire, l'obligatoire peut ne pas être réalisé.",
            "Mally (1926) tente le premier système et s'effondre ($O p ↔ p$). Von Wright (1951) fonde la logique déontique moderne.",
            "Le **dilemme de Jørgensen** (1937) oppose l'idée que la logique traite le vrai et le faux à l'existence d'inférences entre normes. On l'évite en raisonnant sur des propositions normatives.",
          ],
        },
        {
          b: "rem",
          titre: "Pour aller plus loin",
          t: "Lectures conseillées pour tout le cours. Pour une vue d'ensemble : Paul McNamara, « Deontic Logic », dans la *Stanford Encyclopedia of Philosophy* ; Lennart Åqvist, « Deontic Logic », dans le *Handbook of Philosophical Logic*, 2ᵉ éd., vol. 8 (2002) ; Dov Gabbay et al. (dir.), *Handbook of Deontic Logic and Normative Systems* (2013). Pour l'histoire et les textes fondateurs : Risto Hilpinen (dir.), *Deontic Logic : Introductory and Systematic Readings* (1971) et *New Studies in Deontic Logic* (1981). Pour les normes elles-mêmes : G. H. von Wright, *Norm and Action* (1963) et *An Essay in Deontic Logic and the General Theory of Action* (1968). Pour la rationalité morale et juridique selon Gardies : J.-L. Gardies, *Essai sur les fondements a priori de la rationalité morale et juridique* (LGDJ, 1972).",
        },
      ],
    },
  ],
  exercices: [
    {
      id: "n01",
      niveau: 1,
      notions: ["statuts"],
      type: "qcm",
      question: "Un règlement dit : « Le port du casque est obligatoire. » Quel est le statut du fait de **ne pas** porter le casque ?",
      options: [
        { t: "Interdit.", juste: true, pourquoi: "Ce qui est obligatoire est ce dont l'omission est interdite : omettre le casque est interdit." },
        { t: "Facultatif.", pourquoi: "Un acte facultatif est permis et son omission l'est aussi. Ici l'omission est une faute." },
        { t: "Permis, mais pas interdit.", pourquoi: "Omettre ce qui est obligatoire est précisément ce qui n'est pas permis." },
        { t: "Aucun statut : la phrase ne le dit pas.", pourquoi: "Le statut se déduit : obligatoire d'un côté, interdit de l'autre." },
      ],
    },
    {
      id: "n02",
      niveau: 1,
      notions: ["statuts"],
      type: "mondes",
      modele: regles,
      formule: "P r",
      consigne: "En w2 et w3, les normes sont respectées ; $r$ est vraie en w2 seulement. Touche les mondes où $P r$ (« il est permis que $r$ ») est vraie. N'oublie pas qu'en w2 et w3 ce sont les successeurs de ces mondes qui comptent.",
    },
    {
      id: "n03",
      niveau: 1,
      notions: ["statuts", "permission"],
      type: "vraifaux",
      affirmation: "Ce qui est facultatif est permis.",
      juste: true,
      pourquoi: "Un acte facultatif est permis (on peut le faire) et son omission l'est aussi (on peut s'en abstenir). Il est en particulier non interdit, donc permis au sens large.",
    },
    {
      id: "n04",
      niveau: 1,
      notions: ["norme", "descriptif"],
      type: "qcm",
      question: "Laquelle de ces phrases **décrit** une norme au lieu de la prescrire ?",
      options: [
        { t: "« Ne stationnez pas ici ! »", pourquoi: "C'est un ordre : un usage prescriptif." },
        { t: "« Selon l'article 12 du règlement, il est interdit de stationner dans la cour. »", juste: true, pourquoi: "Elle rapporte ce que le règlement prescrit. Elle est vraie ou fausse, selon le texte de l'article 12 : c'est une proposition normative." },
        { t: "« Je t'interdis de sortir ce soir. »", pourquoi: "Dire cela, c'est interdire : un usage prescriptif." },
        { t: "« Tourne à droite. »", pourquoi: "Un ordre, ou une directive de route : ni vrai ni faux." },
      ],
    },
    {
      id: "n05",
      niveau: 1,
      notions: ["statuts", "langue"],
      type: "formaliser",
      phrase: "Il est interdit de fumer dans le hall.",
      dictionnaire: { p: "On fume dans le hall." },
      attendue: "F p",
    },
    {
      id: "n06",
      niveau: 1,
      notions: ["statuts", "langue"],
      type: "formaliser",
      phrase: "Il est obligatoire de s'arrêter au feu rouge.",
      dictionnaire: { p: "On s'arrête au feu rouge." },
      attendue: "O p",
    },
    {
      id: "n07",
      niveau: 1,
      notions: ["statuts", "permission"],
      type: "formaliser",
      phrase: "Le port de la cravate est facultatif.",
      dictionnaire: { p: "On porte une cravate." },
      attendue: "P p ∧ P ¬p",
    },
    {
      id: "c2-d01",
      niveau: 1,
      notions: [
        "homonymes-deo"
      ],
      type: "vraifaux",
      affirmation: "En logique déontique comme en logique du temps, $F p$ se lit « il sera le cas que $p$ ».",
      juste: false,
      pourquoi: "En logique du temps, $F p$ se lit « il sera le cas que $p$ ». En logique déontique, $F p$ se lit « il est interdit que $p$ » (de *forbidden*). Même lettre, deux opérateurs."
    },
    {
      id: "dn7",
      niveau: 1,
      notions: ["typologie-normes"],
      type: "qcm",
      question: "« Pour passer l'examen, il faut réviser » est un énoncé…",
      options: [
        { t: "anankastique : nécessité d'un moyen pour une fin.", juste: true, pourquoi: "Von Wright distingue ce type des concepts déontiques et axiologiques." },
        { t: "déontique : une loi l'oblige.", pourquoi: "Aucune norme n'est invoquée, seulement un but." },
        { t: "axiologique : la révision est « bonne ».", pourquoi: "Il n'est pas question de valeur." },
        { t: "de permission forte.", pourquoi: "Il n'y a pas d'autorisation." },
      ],
    },
    {
      id: "n08",
      niveau: 2,
      notions: ["langue"],
      type: "qcm",
      question: "« Tu n'es pas obligé de venir. » Comment s'écrit cette phrase ($p$ : « tu viens ») ?",
      options: [
        { t: "$¬O p$", juste: true, pourquoi: "On nie l'obligation : venir n'est pas obligatoire, donc rester est permis ($P ¬p$)." },
        { t: "$O ¬p$", pourquoi: "Ce serait « il faut que tu ne viennes pas » : une interdiction de venir, bien plus forte." },
        { t: "$F p$", pourquoi: "Même formule que $O ¬p$ : l'interdiction. La phrase de départ n'interdit rien." },
        { t: "$P p ∧ P ¬p$", pourquoi: "Elle dit que venir est facultatif, ce que n'affirme pas la phrase : elle ne dit pas que venir est permis (il pourrait être interdit)." },
      ],
    },
    {
      id: "n09",
      niveau: 2,
      notions: ["langue", "statuts"],
      type: "formaliser",
      phrase: "Il n'est pas obligatoire de voter.",
      dictionnaire: { p: "On vote." },
      attendue: "¬O p",
    },
    {
      id: "n10",
      niveau: 2,
      notions: ["langue", "statuts"],
      type: "formaliser",
      phrase: "Il est interdit de ne pas déclarer ses revenus.",
      dictionnaire: { p: "On déclare ses revenus." },
      attendue: "F ¬p",
      explication: "$F ¬p$ est équivalente à $O p$ : omettre de déclarer est interdit, donc déclarer est obligatoire.",
    },
    {
      id: "n11",
      niveau: 2,
      notions: ["langue", "permission"],
      type: "vraifaux",
      affirmation: "« Il n'est pas permis de $p$ » et « il n'est pas obligatoire de $p$ » sont deux manières de dire la même chose.",
      juste: false,
      pourquoi: "« Il n'est pas permis de $p$ » est $¬P p$, c'est-à-dire $F p$ : une interdiction. « Il n'est pas obligatoire de $p$ » est $¬O p$ : une simple absence d'obligation. La seconde est bien plus faible : elle laisse $p$ permis.",
    },
    {
      id: "n12",
      niveau: 2,
      notions: ["etre-faire"],
      type: "qcm",
      question: "Laquelle de ces phrases exprime un **devoir-faire** (porte sur l'action d'un agent) plutôt qu'un devoir-être ?",
      options: [
        { t: "« Il faut que la porte soit fermée. »", pourquoi: "Elle porte sur un état de choses, sans dire qui doit agir : devoir-être." },
        { t: "« Paul doit fermer la porte. »", juste: true, pourquoi: "Elle nomme un agent (Paul) et une action (fermer) : devoir-faire." },
        { t: "« Il est interdit qu'il y ait des déchets dans la rue. »", pourquoi: "Un état de choses (des déchets dans la rue) est interdit, sans agent : devoir-être." },
        { t: "« Il est souhaitable que la paix règne. »", pourquoi: "Un état de choses encore, et plutôt un vœu qu'une norme." },
      ],
    },
    {
      id: "n13",
      niveau: 2,
      notions: ["etre-faire", "descriptif"],
      type: "vraifaux",
      affirmation: "Dans la logique déontique standard, $O p$ s'applique à une proposition, sans agent ni temps.",
      juste: true,
      pourquoi: "L'opérateur $O$ se place devant une phrase entière : « il est obligatoire que $p$ ». La logique standard est une logique du devoir-être. L'agent et le temps sont ajoutés par des extensions ultérieures.",
    },
    {
      id: "n14",
      niveau: 2,
      notions: ["leibniz"],
      type: "qcm",
      question: "Dans l'analogie de Leibniz entre modalités du droit et modalités aléthiques, à quoi répond l'**interdit** ?",
      options: [
        { t: "Au nécessaire.", pourquoi: "Le nécessaire répond à l'obligatoire (le dû)." },
        { t: "Au possible.", pourquoi: "Le possible répond au permis (le licite)." },
        { t: "À l'impossible.", juste: true, pourquoi: "L'illicite est ce qui est impossible pour l'homme de bien : l'interdit répond à l'impossible." },
        { t: "Au contingent.", pourquoi: "Le contingent répond au facultatif." },
      ],
    },
    {
      id: "n15",
      niveau: 2,
      notions: ["leibniz", "statuts"],
      type: "vraifaux",
      affirmation: "Pour Leibniz, le licite est ce qui est possible pour l'homme de bien.",
      juste: true,
      pourquoi: "C'est son point de départ : le licite (*licitum*) est le possible pour l'homme de bien, le dû (*debitum*) le nécessaire et l'illicite l'impossible. Le droit a donc la structure du carré modal.",
    },
    {
      id: "n16",
      niveau: 2,
      notions: ["sortes"],
      type: "qcm",
      question: "« Si tu veux que la peinture sèche vite, ouvre la fenêtre. » De quelle sorte de norme s'agit-il, d'après von Wright ?",
      options: [
        { t: "Une prescription.", pourquoi: "Une prescription vient d'une autorité qui commande ; ici personne ne commande." },
        { t: "Une directive (norme technique).", juste: true, pourquoi: "Elle indique un moyen (ouvrir la fenêtre) pour une fin (sécher vite). Elle ne repose sur aucune autorité." },
        { t: "Une règle de jeu.", pourquoi: "Une règle de jeu dit ce qui compte comme un coup valide dans une pratique : ce n'est pas le cas." },
        { t: "Une coutume.", pourquoi: "Une coutume est un usage d'un groupe, ce qui ne se voit pas ici." },
      ],
    },
    {
      id: "n17",
      niveau: 2,
      notions: ["sortes", "norme"],
      type: "vraifaux",
      affirmation: "Selon von Wright, une prescription complète comporte, entre autres éléments, une autorité, un sujet et une sanction.",
      juste: true,
      pourquoi: "Il distingue dans une prescription son caractère, son contenu, sa condition d'application, son autorité, son sujet, son occasion, sa promulgation et sa sanction. La logique déontique standard n'en garde que le caractère et le contenu.",
    },
    {
      id: "c2-d02",
      niveau: 2,
      notions: [
        "homonymes-deo"
      ],
      type: "qcm",
      question: "Pourquoi $O p → p$ n'est-elle pas valide en logique déontique alors que *□p → p* l'est en logique modale T ?",
      options: [
        {
          t: "Parce que ce qui est obligatoire peut ne pas être fait : les mondes idéaux ne contiennent pas forcément le monde réel.",
          juste: true,
          pourquoi: "En logique déontique la relation relie le monde réel aux mondes idéaux, et n'est pas réflexive ; $O p → p$ échoue dès qu'une obligation est violée."
        },
        {
          t: "Parce que $O$ n'est pas un opérateur modal.",
          pourquoi: "C'en est un : il a la sémantique de Kripke d'un $□$ (avec la sérialité)."
        },
        {
          t: "Parce que $O p → p$ est valide en T mais seulement faux en S5.",
          pourquoi: "Elle n'est valide dans aucun des deux systèmes déontiques ; la comparaison avec T n'est pas déontique."
        },
        {
          t: "Parce que $O$ et $□$ sont le même opérateur et que T n'est pas déontique.",
          pourquoi: "$O$ est l'analogue déontique de $□$, mais son axiome est D (sérialité), pas T (réflexivité)."
        }
      ]
    },
    {
      id: "dn1",
      niveau: 2,
      notions: ["moyen-fin"],
      type: "valide-modal",
      formule: "O p",
      premisses: ["O(q → p)", "O q"],
      systeme: "K",
      consigne: "Avec $O(q → p)$ et $O q$ en prémisses, la conclusion $O p$ (je dois acheter mon billet) est-elle valide ?",
    },
    {
      id: "dn3",
      niveau: 2,
      notions: ["cloture-equivalence"],
      type: "vraifaux",
      affirmation: "Si l'on définit $F p$ comme $¬P p$, « tout ce qui n'est pas permis est interdit » et « tout ce qui n'est pas interdit est permis » sont logiquement équivalents.",
      juste: true,
      pourquoi: "Elles s'écrivent $¬P p → F p$ et $¬F p → P p$, deux formes de l'équivalence $F p ↔ ¬P p$.",
    },
    {
      id: "dn8",
      niveau: 2,
      notions: ["typologie-normes"],
      type: "vraifaux",
      affirmation: "La logique déontique standard formalise aussi bien les concepts axiologiques (bon, meilleur) que les concepts déontiques.",
      juste: false,
      pourquoi: "Elle ne formalise que la famille déontique ; les valeurs relèvent d'une logique des préférences.",
    },
    {
      id: "dn11",
      niveau: 2,
      notions: ["boulique-teleo"],
      type: "qcm",
      question: "« Pour venir chez moi, il faut prendre le ferry » est une modalité…",
      options: [
        { t: "téléologique : nécessité relative à un but.", juste: true, pourquoi: "L'idéal est le monde où le but (venir chez moi) est atteint." },
        { t: "boulique : relative à un désir.", pourquoi: "Aucun désir n'est exprimé." },
        { t: "déontique : une loi l'impose.", pourquoi: "Aucune loi n'est invoquée." },
        { t: "épistémique : relative à un savoir.", pourquoi: "Il ne s'agit pas de savoir." },
      ],
    },
    {
      id: "dn12",
      niveau: 2,
      notions: ["boulique-teleo"],
      type: "vraifaux",
      affirmation: "Les modalités bouliques ont la même structure que le déontique : seule change la source de l'idéal.",
      juste: true,
      pourquoi: "Dans tous les cas, on quantifie sur des mondes idéaux ; la source est un désir, un but ou une norme.",
    },
    {
      id: "n18",
      niveau: 3,
      notions: ["statuts"],
      type: "monde",
      modele: regles,
      formule: "P r ∧ P ¬r",
      monde: "w1",
      consigne: "En w1, $r$ est-elle facultative (la formule $P r ∧ P ¬r$ est-elle vraie) ? Rappelle-toi que $r$ est vraie en w2 et fausse en w3.",
    },
    {
      id: "n19",
      niveau: 3,
      notions: ["statuts", "norme"],
      type: "monde",
      modele: desobeir,
      formule: "O p ∧ ¬p",
      monde: "w1",
      consigne: "La norme exige $p$ (vraie dans les mondes idéaux w2 et w3), mais $p$ est fausse en w1. La formule $O p ∧ ¬p$ (« $p$ est obligatoire et n'est pas réalisée ») est-elle vraie en w1 ? Que dit ce résultat des normes violées ?",
      explication: "Une norme peut être violée : l'obligation est vraie et le fait contraire aussi. Les normes se distinguent ainsi des lois de la nature, qu'on ne viole pas.",
    },
    {
      id: "n20",
      niveau: 3,
      notions: ["permission", "lacunes"],
      type: "qcm",
      question: "Un code ne mentionne pas du tout les skateboards dans le parc. En appliquant la **règle de clôture**, que dit-on du skateboard dans ce parc ?",
      options: [
        { t: "Il est faiblement permis : rien ne l'interdit.", juste: true, pourquoi: "La clôture dit : tout ce qui n'est pas interdit est permis. Le skateboard, non interdit, est permis (permission faible)." },
        { t: "Il est fortement permis.", pourquoi: "La permission forte exige une autorisation explicite : ici aucune." },
        { t: "Il est interdit par prudence.", pourquoi: "La clôture va dans l'autre sens : on n'interdit pas par défaut." },
        { t: "Il est obligatoire.", pourquoi: "Rien dans le code ne l'exige." },
      ],
    },
    {
      id: "n21",
      niveau: 3,
      notions: ["permission"],
      type: "vraifaux",
      affirmation: "Une autorisation écrite délivrée par une autorité est une permission forte, alors que l'absence de toute interdiction est une permission faible.",
      juste: true,
      pourquoi: "C'est la distinction de von Wright : la permission forte est positive (accordée), la faible est négative (absence d'interdit). Seule la première est protégée contre le simple silence des règles.",
    },
    {
      id: "n22",
      niveau: 3,
      notions: ["lacunes"],
      type: "qcm",
      question: "Un acte est à la fois obligatoire par un article du règlement et interdit par un autre. Comment appelle-t-on cette situation ?",
      options: [
        { t: "Une lacune.", pourquoi: "Une lacune est l'absence de qualification : ici il y en a deux." },
        { t: "Un conflit de normes.", juste: true, pourquoi: "Deux normes qualifient le même acte de façons incompatibles : c'est un conflit (traité dans le chapitre sur les paradoxes)." },
        { t: "Une permission forte.", pourquoi: "Aucune autorisation n'est donnée : au contraire, l'acte est exigé et défendu." },
        { t: "Une règle de clôture.", pourquoi: "Cette règle comble les lacunes, elle n'en est pas l'inverse." },
      ],
    },
    {
      id: "n23",
      niveau: 3,
      notions: ["statuts", "leibniz"],
      type: "valide-modal",
      formule: "F p ↔ O ¬p",
      systeme: "K",
      consigne: "Cette équivalence (interdire $p$, c'est rendre obligatoire son omission) est-elle valide ? Le point de départ de la dualité de Leibniz.",
    },
    {
      id: "n25",
      niveau: 3,
      notions: ["mally", "descriptif"],
      type: "vraifaux",
      affirmation: "Le système de Mally prouve que tout ce qui est le cas est obligatoire ($p → O p$), et il en tire que la désobéissance est logiquement impossible.",
      juste: true,
      pourquoi: "Mally prouve $O p ↔ p$. Alors $p → O p$ : tout fait est obligatoire. Et $O p → p$ : toute obligation est remplie. Aucune violation n'est plus possible : c'est l'effondrement du système.",
    },
    {
      id: "n26",
      niveau: 3,
      notions: ["mally"],
      type: "qcm",
      question: "Quelle conséquence du système de Mally le rend inutilisable ?",
      options: [
        { t: "Il démontre $O p ↔ p$ : plus rien n'est ni obligatoire ni violé.", juste: true, pourquoi: "Si l'obligatoire coïncide avec le vrai, il n'y a plus de norme au sens où l'on peut y désobéir." },
        { t: "Il démontre que l'interdit n'existe pas.", pourquoi: "Le système ne supprime pas l'interdit : le problème est que l'obligatoire y coïncide avec le vrai." },
        { t: "Il n'a pas de négation.", pourquoi: "Son langage contient la négation et les connecteurs usuels." },
        { t: "Il est trop faible pour démontrer quoi que ce soit.", pourquoi: "Au contraire, il est trop fort." },
      ],
    },
    {
      id: "n27",
      niveau: 3,
      notions: ["vonwright"],
      type: "nombre",
      question: "En quelle année von Wright publie-t-il « Deontic Logic » dans la revue *Mind* ?",
      reponse: 1951,
      pourquoi: "L'article paraît en 1951 (*Mind*, 60, p. 1-15). Il fonde la logique déontique moderne et fixe le mot « déontique », suggéré par C. D. Broad.",
    },
    {
      id: "n28",
      niveau: 3,
      notions: ["vonwright", "leibniz"],
      type: "qcm",
      question: "Quelles quatre familles de modalités von Wright range-t-il côte à côte en 1951 ?",
      options: [
        { t: "Aléthiques, épistémiques, existentielles, déontiques.", juste: true, pourquoi: "Nécessaire et possible, vérifié et douteux, universel et existant, obligatoire et permis." },
        { t: "Temporelles, dynamiques, floues, déontiques.", pourquoi: "Il ne traite pas de la logique du temps ni de la logique floue dans ces textes de 1951." },
        { t: "Aléthiques, temporelles, relevantes, intuitionnistes.", pourquoi: "Ces familles ne sont pas celles qu'il distingue." },
        { t: "Catégoriques, hypothétiques, disjonctives, apodictiques.", pourquoi: "Ce sont des types de jugements de la logique de Kant, non les familles de modalités de von Wright." },
      ],
    },
    {
      id: "c2-d03",
      niveau: 3,
      notions: [
        "homonymes-deo"
      ],
      type: "qcm",
      question: "Dans ce chapitre, la lettre $O$ désigne l'obligation. Où la lettre O désigne-t-elle autre chose sur ce site ?",
      options: [
        {
          t: "Dans le carré des oppositions de la syllogistique, la particulière négative « Quelque $S$ n'est pas $P$ ».",
          juste: true,
          pourquoi: "Les voyelles A, E, I, O viennent de la syllogistique médiévale, reprises pour le carré modal."
        },
        {
          t: "En CTL, le quantificateur « il existe un chemin ».",
          pourquoi: "C'est E, non O."
        },
        {
          t: "En logique dynamique, l'opérateur de test.",
          pourquoi: "Le test est noté *φ?*."
        },
        {
          t: "Nulle part : O est propre à la déontique.",
          pourquoi: "Il y a au moins une autre occurrence : la proposition O de la syllogistique."
        }
      ]
    },
    {
      id: "dn2",
      niveau: 3,
      notions: ["moyen-fin"],
      type: "qcm",
      question: "Pourquoi le raisonnement « je dois aller à Lyon ; pour y aller il faut un billet ; donc je dois acheter un billet » demande-t-il de la prudence ?",
      options: [
        { t: "Le « il faut » du moyen est une nécessité pratique, non forcément une obligation de même source que la première.", juste: true, pourquoi: "Le schéma $O(q → p), O q ⊢ O p$ suppose que les deux « il faut » soient des obligations de la même source." },
        { t: "Parce que le schéma n'est pas valide en SDL.", pourquoi: "Il est valide : O se distribue sur l'implication (axiome K)." },
        { t: "Parce qu'il contient une négation.", pourquoi: "Il n'y a aucune négation." },
        { t: "Parce que $O q$ est fausse par définition.", pourquoi: "Rien ne rend $O q$ fausse : c'est une prémisse." },
      ],
    },
    {
      id: "dn4",
      niveau: 3,
      notions: ["cloture-equivalence"],
      type: "qcm",
      question: "Dans un système où « permis » et « interdit » sont déclarés par des textes distincts, que dit « tout ce qui n'est pas interdit est permis » ?",
      options: [
        { t: "Que rien n'est interdit sans texte : liberté par défaut.", juste: true, pourquoi: "C'est la règle de clôture libérale." },
        { t: "Que rien n'est permis sans texte : fermeture du système.", pourquoi: "C'est la lecture de l'autre phrase (« tout ce qui n'est pas permis est interdit »)." },
        { t: "Que tout est obligatoire.", pourquoi: "Elle ne concerne pas l'obligation." },
        { t: "Qu'il n'y a jamais de lacune.", pourquoi: "Seule la première phrase (fermeture) ou la seconde (liberté) comble les lacunes ; il faut en adopter une." },
      ],
    },
    {
      id: "dn5",
      niveau: 3,
      notions: ["contradiction-taklif"],
      type: "qcm",
      question: "Pourquoi la tradition des uṣūl exclut-elle un acte à la fois obligatoire et interdit sous le même rapport ?",
      options: [
        { t: "Parce que ce serait imposer l'impossible (taklīf mā lā yuṭāq).", juste: true, pourquoi: "On ne peut à la fois faire et ne pas faire le même acte." },
        { t: "Parce que l'axiome D l'interdit.", pourquoi: "C'est le motif de SDL, non celui des uṣūl : le système formel n'est pas la raison que ces auteurs donnent." },
        { t: "Parce que l'acte serait mubāḥ.", pourquoi: "Le mubāḥ n'est ni obligatoire ni interdit." },
        { t: "Parce que la Loi ne parle jamais d'actes.", pourquoi: "La Loi parle d'actes ; c'est la justice de l'imposition qui est en jeu." },
      ],
    },
    {
      id: "dn6",
      niveau: 3,
      notions: ["contradiction-taklif"],
      type: "vraifaux",
      affirmation: "En SDL (système KD), $¬(O p ∧ O ¬p)$ est une formule valide.",
      juste: true,
      pourquoi: "C'est l'axiome D sous une autre forme : une obligation et son contraire ne peuvent coexister dans un monde qui a au moins un idéal.",
    },
    {
      id: "dn9",
      niveau: 3,
      notions: ["gardies-deo"],
      type: "qcm",
      question: "Dans la notation déontique de Gardies présentée ici, que permet l'indice d'autorité (*O_x p*) ?",
      options: [
        { t: "Traiter des normes de sources différentes (loi, parent, contrat) et leurs conflits.", juste: true, pourquoi: "L'indice nomme l'autorité qui oblige." },
        { t: "Remplacer l'opérateur de permission.", pourquoi: "Il ne remplace rien : il précise la source." },
        { t: "Exprimer le temps de l'obligation.", pourquoi: "Il désigne une autorité, non une date." },
        { t: "Distinguer le faire de l'être.", pourquoi: "Telle n'est pas sa fonction." },
      ],
    },
    {
      id: "dn13",
      niveau: 3,
      notions: ["raisonnement-pratique"],
      type: "qcm",
      question: "Pourquoi le raisonnement « je veux être maire ; je ne le serai qu'en allant au pub ; donc je dois aller au pub » est-il défaisable ?",
      options: [
        { t: "Un désir opposé (« je ne veux pas aller au pub ») empêche de conclure.", juste: true, pourquoi: "Deux désirs en conflit : le raisonnement ne dit pas lequel l'emporte." },
        { t: "Parce qu'il est invalide en logique classique.", pourquoi: "Il n'est pas déduction stricte, mais ce n'est pas la raison de sa défaisabilité." },
        { t: "Parce que le but est faux.", pourquoi: "Un but n'est ni vrai ni faux." },
        { t: "Parce que l'obligation est de nature juridique.", pourquoi: "Le désir relève du boulique." },
      ],
    },
    {
      id: "dn14",
      niveau: 3,
      notions: ["raisonnement-pratique"],
      type: "vraifaux",
      affirmation: "Dans ce raisonnement, la conclusion « je dois aller au pub » découle déductivement du seul désir et de la condition nécessaire.",
      juste: false,
      pourquoi: "Il faut supposer en outre que le but prime ; ajouter un désir contraire suffit à bloquer la conclusion.",
    },
    {
      id: "dn15",
      niveau: 3,
      notions: ["anticognitivisme"],
      type: "qcm",
      question: "Quel est le rapport entre le dilemme de Jørgensen et l'anticognitivisme ?",
      options: [
        { t: "Si les jugements moraux n'ont pas de valeur de vérité, la validité ne peut plus se définir par préservation de la vérité.", juste: true, pourquoi: "C'est la source métaéthique du dilemme." },
        { t: "L'anticognitivisme prouve que la logique déontique est triviale.", pourquoi: "Il ne prouve rien de tel." },
        { t: "Le dilemme est une conséquence de l'axiome D.", pourquoi: "Le dilemme est antérieur et indépendant." },
        { t: "Le dilemme n'a rien à voir avec la vérité.", pourquoi: "Il porte précisément sur elle." },
      ],
    },
    {
      id: "n29",
      niveau: 4,
      notions: ["jorgensen"],
      type: "qcm",
      question: "En quoi consiste exactement le dilemme de Jørgensen ?",
      options: [
        { t: "La validité logique est liée à la vérité, or les impératifs ne sont ni vrais ni faux, et pourtant il semble y avoir des inférences valides entre impératifs.", juste: true, pourquoi: "Les trois affirmations sont à la fois plausibles et difficiles à tenir ensemble : c'est un dilemme." },
        { t: "Les normes sont toujours violées.", pourquoi: "Ce n'est pas le problème posé." },
        { t: "On ne peut pas obéir à deux ordres à la fois.", pourquoi: "Ce serait un conflit de normes, autre difficulté." },
        { t: "Les obligations ne se distinguent pas des permissions.", pourquoi: "Rien de tel dans l'article de 1937." },
      ],
    },
    {
      id: "n30",
      niveau: 4,
      notions: ["jorgensen"],
      type: "vraifaux",
      affirmation: "Le dilemme de Jørgensen démontre qu'aucune inférence entre impératifs n'est valide.",
      juste: false,
      pourquoi: "Il ne démontre rien : il met en tension deux idées, que la logique traite le vrai et le faux, et qu'il existe des inférences valides entre ordres. Chaque réponse sacrifie ou reformule l'une des deux (nier la logique des normes, changer la validité, raisonner sur des propositions normatives, réduire à l'aléthique).",
    },
    {
      id: "n31",
      niveau: 4,
      notions: ["jorgensen", "descriptif"],
      type: "qcm",
      question: "Quelle réponse au dilemme de Jørgensen le cours retient-il pour la logique déontique standard ?",
      options: [
        { t: "Traiter $O p$ comme une proposition normative, vraie ou fausse relativement à un système de normes.", juste: true, pourquoi: "Ainsi les énoncés déontiques ont des conditions de vérité (dans les mondes où les normes sont respectées) et la validité garde son sens habituel." },
        { t: "Refuser toute logique des normes.", pourquoi: "C'est la position de Kelsen tardif, que le cours ne suit pas." },
        { t: "Remplacer la vérité par la satisfaction des ordres.", pourquoi: "C'est la voie de Hofstadter et McKinsey, différente de la logique standard." },
        { t: "Admettre que les impératifs sont vrais.", pourquoi: "On ne soutient pas cela : on parle des propositions qui décrivent les normes, non des ordres eux-mêmes." },
      ],
    },
    {
      id: "n32",
      niveau: 4,
      notions: ["descriptif", "norme"],
      type: "vraifaux",
      affirmation: "$F p ∧ p$ est une formule cohérente : un acte peut être interdit et avoir lieu.",
      juste: true,
      pourquoi: "Une norme peut être violée. Dans un modèle, $p$ est vraie au monde actuel et fausse dans tous les mondes idéaux : $F p$ y est vraie et $p$ aussi. Ce que la logique déontique ne doit surtout pas démontrer, c'est $F p → ¬p$.",
    },
    {
      id: "n33",
      niveau: 4,
      notions: ["statuts", "permission"],
      type: "construire-kripke",
      vraies: ["P p", "P ¬p"],
      fausses: ["O p"],
      systeme: "KD",
      consigne: "Construis un modèle dont la relation est sérielle (tout monde en voit un autre) et un monde où $p$ est facultative : permise, son omission aussi. Vérifie que $O p$ est alors fausse.",
    },
    {
      id: "n34",
      niveau: 4,
      notions: ["statuts", "descriptif"],
      type: "construire-kripke",
      vraies: ["F p", "p"],
      fausses: [],
      systeme: "KD",
      consigne: "Construis un modèle sériel et un monde où $p$ est interdite et pourtant réalisée : la norme est violée.",
    },    {
      id: "dn10",
      niveau: 4,
      notions: ["gardies-deo"],
      type: "vraifaux",
      affirmation: "Les définitions exactes des opérateurs de Gardies sont ici établies d'après l'ouvrage complet.",
      juste: false,
      pourquoi: "Nous n'avons que des extraits : la liste de symboles est rapportée prudemment et reste à vérifier dans le texte complet.",
    },
    {
      id: "dn16",
      niveau: 4,
      notions: ["anticognitivisme"],
      type: "vraifaux",
      affirmation: "Le problème de Frege-Geach demande comment raisonner avec « si mentir est mal, alors… » alors que l'antécédent n'asserte pas que mentir est mal.",
      juste: true,
      pourquoi: "C'est le pendant métaéthique du dilemme de Jørgensen.",
    },

  ],
};
