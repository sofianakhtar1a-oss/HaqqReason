import type { Chapitre } from "../types";

export const approches: Chapitre = {
  id: "approches",
  titre: "Da Costa, Jaśkowski et les autres",
  resume: "Plusieurs façons d'être paraconsistant : logique discussive de Jaśkowski, calculs Cn de da Costa et logiques de la consistance formelle, logiques adaptatives de Batens, pertinence, préservation de la cohérence maximale.",
  notions: [
    { id: "panorama", nom: "Panorama : où intervenir pour bloquer l'explosion" },
    { id: "discussive", nom: "La logique discussive de Jaśkowski (D2) et sa traduction modale" },
    { id: "non-adjonctif", nom: "Logiques non adjonctives" },
    { id: "dacosta", nom: "Le calcul C1 de da Costa et l'opérateur ° (bon comportement)" },
    { id: "hierarchie", nom: "La hiérarchie Cn, Cω et ses propriétés" },
    { id: "lfi", nom: "Les logiques de la consistance formelle (LFI) et l'opérateur ∘" },
    { id: "explosion-douce", nom: "Explosion douce : ∘φ, φ, ¬φ ⊢ ψ" },
    { id: "adaptatives", nom: "Les logiques adaptatives de Batens : limite inférieure, limite supérieure, stratégie" },
    { id: "preuves-dyn", nom: "Preuves dynamiques, conditions et marquage" },
    { id: "pertinence", nom: "La voie de la pertinence" },
    { id: "rescher", nom: "Préservation de la cohérence maximale (Rescher et Manor)" },
    { id: "schotch", nom: "Niveaux de cohérence et forçage (Schotch et Jennings)" },
    {
      "id": "signes",
      "nom": "° et ∘, ¬ et ∼ : les signes de la consistance et de la négation"
    },
  ],
  sections: [
    {
      id: "panorama",
      titre: "Où intervenir ?",
      blocs: [
        {
          b: "p",
          t: "Les deux chapitres précédents ont présenté deux logiques construites par des matrices : LP et FDE. Ce n'est qu'une famille. On peut refuser l'explosion en agissant à des endroits très différents, et chaque endroit donne une famille de logiques avec sa philosophie. Voici la carte avant le détail.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Changer la sémantique des connecteurs", t: "LP, FDE : on ajoute des valeurs (le glut, la lacune) pour que $p$ et $¬p$ puissent être désignées ensemble. Chapitres précédents." },
            { titre: "Restreindre la façon de rassembler les prémisses", t: "La logique discussive de Jaśkowski : de $p$ et de $q$ affirmés séparément, on ne tire pas $p ∧ q$. Il n'y a plus de « contradiction » à exploiter." },
            { titre: "Distinguer les formules bien comportées", t: "Da Costa, les LFI : l'explosion reste valide pour les formules marquées comme consistantes ; elle tombe pour les autres." },
            { titre: "Raisonner de façon dynamique", t: "Les logiques adaptatives de Batens : on raisonne classiquement tant que rien ne l'interdit, et on retire une conclusion quand une contradiction la rend suspecte." },
            { titre: "Exiger un lien entre prémisses et conclusion", t: "Les logiques de la pertinence : l'explosion viole le partage de variables. Voir la logique « Logiques de la pertinence »." },
            { titre: "Raisonner sur des sous-ensembles cohérents", t: "Rescher et Manor, Schotch et Jennings : on ne change pas la logique, on change ce qu'on fait des prémisses (on les découpe en parties cohérentes)." },
          ],
        },
      ],
    },
    {
      id: "jaskowski",
      titre: "La logique discussive de Jaśkowski",
      blocs: [
        {
          b: "histoire",
          titre: "1948 : la première logique paraconsistante",
          t: "Stanisław Jaśkowski, élève de Łukasiewicz, publie en polonais en 1948 « Un calcul propositionnel pour les systèmes déductifs contradictoires » (*Studia Societatis Scientiarum Torunensis*), puis, en 1949, un complément consacré à la conjonction discussive. Une traduction anglaise paraît en 1969 dans *Studia Logica* et fait connaître le travail hors de Pologne. Jaśkowski motive son calcul par des situations où l'on doit raisonner sur des thèses qui se contredisent, et surtout par les **discussions**, où plusieurs participants avancent des thèses incompatibles.",
        },
        {
          b: "p",
          t: "L'idée est la suivante. Dans une discussion, chaque participant est cohérent, mais ils ne sont pas d'accord entre eux. On dira qu'une phrase est **avancée dans la discussion** si l'un des participants au moins la soutient. Le système de toutes les phrases ainsi avancées est donc contradictoire : $p$ y figure (soutenu par Zayd), $¬p$ y figure (soutenu par Amina). Mais il ne contient pas $q$ pour autant : tant que personne ne soutient $q$, cette phrase n'y figure pas.",
        },
        {
          b: "p",
          t: "Formellement, Jaśkowski utilise un langage modal : un participant est un monde possible, et « avancer $A$ » se dit « il est possible que $A$ », écrit ◇A. On définit alors des connecteurs **discussifs**, qui traduisent en logique modale S5 les connecteurs usuels.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Implication discussive", t: "A →_d B s'écrit ◇A → B. On dit : « si quelqu'un soutient $A$, alors B »." },
            { titre: "Conjonction discussive", t: "A ∧_d B s'écrit A ∧ ◇B (le premier terme est soutenu par le participant considéré, le second par l'un des participants au moins). Elle n'est pas symétrique : A ∧ ◇B et B ∧ ◇A ne sont pas équivalentes, même si ◇(A ∧ ◇B) et ◇(B ∧ ◇A) le sont." },
            { titre: "Disjonction et négation", t: "La disjonction et la négation restent celles de la logique modale." },
            { titre: "Thèse de D2", t: "Une formule $A$ est une thèse du calcul discussif D2 quand ◇A* est une thèse de S5, où A* est la traduction de $A$ par ces connecteurs." },
          ],
        },
        {
          b: "p",
          t: "Voici un modèle de Kripke qui rend compte de la situation de la discussion à deux participants. Dans le monde w₁ (le point de vue de Zayd), $p$ est vraie ; dans le monde w₂ (le point de vue d'Amina), elle est fausse. Les deux mondes se voient (relation d'équivalence, comme en S5). On regarde ◇p, ◇¬p, ◇q et ◇(p ∧ ¬p) : les deux premières sont vraies partout, les deux dernières sont fausses partout.",
        },
        {
          b: "kripke",
          modele: {
            mondes: ["w1", "w2"],
            relations: { "": [["w1", "w1"], ["w1", "w2"], ["w2", "w1"], ["w2", "w2"]] },
            valuation: { p: ["w1"] },
          },
          formules: ["◇p", "◇¬p", "◇q", "◇(p ∧ ¬p)"],
          l: "modale",
          titre: "Une discussion à deux voix",
          legende: "Chaque participant est cohérent (aucun monde où $p ∧ ¬p$ soit vraie) ; la discussion, vue comme l'ensemble des opinions possibles, contient à la fois ◇p et ◇¬p mais pas ◇q ni ◇(p ∧ ¬p).",
        },
        {
          b: "def",
          titre: "logique non adjonctive",
          t: "Une logique est **non adjonctive** quand la règle d'**adjonction**, $φ, ψ ⊢ φ ∧ ψ$, n'y est pas valide pour la conjonction ordinaire. On ne peut plus rassembler en une phrase ce qu'on a affirmé séparément.",
        },
        {
          b: "p",
          t: "D2 est non adjonctive : de ◇p et ◇¬p on ne tire pas ◇(p ∧ ¬p). Elle perd aussi le syllogisme disjonctif (de ◇(p ∨ q) et ◇¬p on ne tire pas ◇q, car deux participants différents peuvent soutenir ces deux prémisses) : c'est lui, avec l'addition, qui bloque la preuve de Lewis menée sur des prémisses séparées. En revanche, une contradiction conjonctive reste explosive : ◇(p ∧ ¬p) n'est jamais vraie, donc $p ∧ ¬p ⊢ q$ est valide dans D2 alors que $p, ¬p ⊢ q$ ne l'est pas. Le modus ponens se conserve pour l'implication discussive : de A →_d B et de A, on tire B (parce que ◇(◇A → B) et ◇A entraînent ◇B).",
        },
        {
          b: "rem",
          titre: "avantages et prix",
          t: "L'avantage est un modèle très naturel (la discussion) et un système traduisible en S5, donc décidable. Le prix est lourd : on perd l'adjonction, donc la possibilité de conjoindre ses connaissances. Des variantes cherchent à regagner une forme d'adjonction : Jaśkowski introduit dès 1949 la conjonction discussive A ∧ ◇B vue plus haut, et Kotas, da Costa et Dubikajtis ont étudié d'autres systèmes discussifs.",
        },
      ],
    },
    {
      id: "dacosta",
      titre: "Da Costa : de C1 à Cω",
      blocs: [
        {
          b: "histoire",
          titre: "le Brésil",
          t: "Newton da Costa, logicien brésilien, publie en 1963 (*Comptes rendus de l'Académie des sciences de Paris*, 257) des calculs propositionnels pour les « systèmes formels inconsistants » ; sa thèse, *Sistemas formais inconsistentes* (1963, publiée en 1993), développe la hiérarchie $C_n$, et un article de 1974 (*Notre Dame Journal of Formal Logic*) en donne la présentation standard. Autour de lui se forme une école, brésilienne puis internationale, qui développe la théorie des modèles, les ensembles, la physique et la théorie des algèbres paraconsistantes.",
        },
        {
          b: "p",
          t: "Da Costa part d'un constat : une logique paraconsistante doit **séparer** les formules bien comportées (pour lesquelles les principes classiques s'appliquent) des autres. Il introduit pour cela une abréviation.",
        },
        {
          b: "def",
          titre: "formule bien comportée",
          t: "Pour toute formule $φ$, on écrit φ° pour $¬(φ ∧ ¬φ)$ et on lit : « φ se comporte bien » (ou : φ est consistante). Les formules bien comportées sont celles pour lesquelles la contradiction est exclue.",
        },
        {
          b: "p",
          t: "Le calcul **C1** se compose de trois ingrédients : la logique positive classique (les axiomes de la logique classique pour la conjonction, la disjonction et l'implication, sans la négation), le tiers exclu $φ ∨ ¬φ$ et la double négation $¬¬φ → φ$, et deux axiomes qui font intervenir °. Le premier dit que la réduction à l'absurde marche pour les formules bien comportées, le second que les formules bien comportées sont closes par les connecteurs binaires : si φ° et ψ° alors (φ ∧ ψ)°, (φ ∨ ψ)° et (φ → ψ)°.",
        },
        {
          b: "liste",
          items: [
            "Logique positive classique pour ∧, ∨, → (avec le modus ponens comme règle).",
            "$φ ∨ ¬φ$ (tiers exclu) et $¬¬φ → φ$ (élimination de la double négation).",
            "ψ° → ((φ → ψ) → ((φ → ¬ψ) → ¬φ)) : la réduction à l'absurde, valable quand ψ est bien comportée.",
            "φ° ∧ ψ° → ((φ ∧ ψ)° ∧ (φ ∨ ψ)° ∧ (φ → ψ)°) : la bonne conduite se propage.",
          ],
          num: true,
        },
        {
          b: "p",
          t: "Dans C1, la loi de non-contradiction $¬(φ ∧ ¬φ)$ n'est pas une thèse générale (c'est le premier desideratum de da Costa) et l'explosion n'est pas valide en général. Elle se restreint aux formules bien comportées : φ°, φ, ¬φ ⊢ ψ **est** valide. Les contradictions portant sur des formules bien comportées restent donc explosives.",
        },
        {
          b: "def",
          titre: "la hiérarchie Cn",
          t: [
            "On définit pour tout n ≥ 1 la formule φ⁽ⁿ⁾ de **bon comportement d'ordre n** : φ⁽¹⁾ est φ°, et φ⁽ⁿ⁾ est la conjonction φ° ∧ φ°° ∧ … ∧ φ°…° (n fois °). Le calcul **Cn** se définit comme C1 en remplaçant, dans les axiomes, le bon comportement φ° par φ⁽ⁿ⁾. On pose C0 = la logique classique.",
            "Le calcul **Cω** est obtenu en supprimant toute hypothèse de bon comportement : c'est le plus faible de la série.",
          ],
        },
        {
          b: "thm",
          nom: "Les propriétés de la hiérarchie",
          t: "Les calculs forment une chaîne décroissante : C0 ⊋ C1 ⊋ C2 ⊋ … ⊋ Cω (chacun est strictement plus faible que le précédent, au sens des thèses). Pour $n$ fini, Cn n'a pas de matrice finie caractéristique (da Costa), mais est décidable et admet une sémantique bivalente non vérifonctionnelle (da Costa et Alves, 1977).",
        },
        {
          b: "p",
          t: "La **sémantique bivalente** de da Costa et Alves emploie deux valeurs, mais la valeur de la négation n'est pas fonction de celle de la formule niée : dans le cas où $φ$ est vraie, $¬φ$ peut être vraie ou fausse (la contrainte est qu'au moins l'une des deux soit vraie, d'où le tiers exclu ; et si φ° est vraie, $¬φ$ est vraie exactement quand $φ$ est fausse). La négation n'est donc pas un connecteur vérifonctionnel. C'est l'un des traits qui distinguent les calculs de da Costa de LP ou de FDE.",
        },
        {
          b: "piege",
          titre: "da Costa et LP ne sont pas comparables",
          t: "LP valide $¬(p ∧ ¬p)$ ; C1 ne la valide pas. LP invalide le modus ponens matériel ; C1, qui a une vraie implication, le valide. LP est vérifonctionnelle ; C1 ne l'est pas. Les deux logiques sont paraconsistantes, mais elles ne s'ordonnent pas : ce sont deux réponses différentes.",
        },
      ],
    },
    {
      id: "lfi",
      titre: "Les logiques de la consistance formelle",
      blocs: [
        {
          b: "p",
          t: "L'idée de da Costa d'un opérateur marquant le bon comportement a été généralisée au début des années 2000 par Walter Carnielli, João Marcos et Marcelo Coniglio : les **logiques de la consistance formelle** (LFI, *Logics of Formal Inconsistency*). Les références sont Carnielli et Marcos, « A taxonomy of C-systems » (2002), Carnielli, Coniglio et Marcos, « Logics of Formal Inconsistency » (Handbook of Philosophical Logic, 2007), et le livre de Carnielli et Coniglio, *Paraconsistent Logic: Consistency, Contradiction and Negation* (2016).",
        },
        {
          b: "def",
          titre: "logique de la consistance formelle",
          t: [
            "Une logique est une **LFI** (pour un opérateur de consistance ∘, primitif ou défini) quand :",
            "(a) elle n'est pas explosive : pour certaines formules, $φ, ¬φ ⊬ ψ$ ;",
            "(b) **explosion douce** (*gentle explosion*) : ∘φ, φ, ¬φ ⊢ ψ pour toutes formules ;",
            "(c) en général, on demande aussi que ∘ ne soit pas trop fort : pour certaines formules, ∘φ, φ ⊬ ψ et ∘φ, ¬φ ⊬ ψ (sans quoi la consistance seule ferait déjà exploser chaque membre d'une contradiction).",
          ],
        },
        {
          b: "p",
          t: "La différence avec da Costa est de principe : chez lui, la consistance ° est une abréviation (¬(φ ∧ ¬φ)), alors que dans une LFI, ∘ est un **opérateur propre** qui n'est pas forcément défini par les autres. Cela permet d'étudier toute une famille de systèmes, dont la logique de base est **mbC** (Carnielli et Marcos) : la logique classique positive, le tiers exclu, et l'axiome d'explosion douce ∘φ → (φ → (¬φ → ψ)). En lui ajoutant d'autres axiomes, on obtient la logique Ci (avec ¬∘φ → (φ ∧ ¬φ) : si φ n'est pas consistante, c'est une vraie contradiction), puis des systèmes de plus en plus forts : Cil (où ∘φ est équivalente à ¬(φ ∧ ¬φ)) et, avec des axiomes de propagation de ∘ par ∧, ∨ et →, la logique Cila.",
        },
        {
          "b": "h",
          "t": "° et ∘ : deux petits ronds, deux statuts"
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "φ° (rond haut, chez da Costa)",
              "t": "Une **abréviation** de $¬(φ ∧ ¬φ)$ : « φ se comporte bien ». Elle n'ajoute rien au langage."
            },
            {
              "titre": "∘φ (rond plein, dans les LFI)",
              "t": "Un **opérateur propre** : « φ est consistante ». Ce n'est pas forcément une abréviation de $¬(φ ∧ ¬φ)$ : seules les logiques comme Cil l'imposent. C'est un connecteur d'un place, qui s'ajoute au langage."
            },
            {
              "titre": "∘ ailleurs : la fusion et la composition",
              "t": "En logique de la pertinence, ∘ (ou ⊗) désigne la **fusion** de deux formules, φ ∘ ψ := ¬(φ → ¬ψ) (voir le chapitre « Les systèmes R et E ») ; en mathématiques, ∘ compose deux fonctions. Ici ∘ n'a qu'un argument et se pose devant la formule : ∘p."
            },
            {
              "titre": "Pour ne pas se tromper",
              "t": "Si le signe est derrière la formule (φ°) ou si le texte parle de da Costa, c'est l'abréviation. S'il est devant (∘φ) et que le texte parle de LFI, c'est l'opérateur primitif."
            }
          ]
        },
        {
          "b": "h",
          "t": "¬ et ∼ : la négation paraconsistante et la négation « forte »"
        },
        {
          "b": "p",
          "t": "Dans une logique paraconsistante, ¬ n'**exclut** pas : $φ$ et $¬φ$ peuvent être vraies ensemble. Pour pouvoir dire « φ est vraie et seulement vraie » ou « φ n'est pas du tout vraie », beaucoup d'auteurs ajoutent une seconde négation, qu'on note souvent **∼** (ou ¬ avec un indice) : une négation **forte**, ou classique, vraie exactement quand $φ$ n'est pas vraie. Avec elle, $φ, ∼φ ⊢ ψ$ est valide : l'explosion revient, mais seulement pour cette négation-là. Les deux signes se distinguent à l'usage : ¬ est la négation d'« être dit faux », ∼ celle de « ne pas être vrai ». Ce cours écrit ¬ pour la négation faible ; ∼ n'est introduit que pour en parler (par exemple dans les débats sur la vengeance du Menteur, chapitre « Le dialethéisme »)."
        },
        {
          b: "rem",
          titre: "la place de C1 parmi les LFI",
          t: "Le C1 de da Costa est lui-même une LFI, avec ∘φ défini comme ¬(φ ∧ ¬φ) ; il est strictement plus fort que mbC. La LFI qui lui correspond quand ∘ est un symbole primitif est Cila, dont C1 est le fragment sans ∘ : Cila est une extension conservative de C1 (Carnielli, Coniglio et Marcos, 2007). Autrement dit, C1 est une LFI où la consistance se définit à l'intérieur du langage (comme dans Cil, plus faible) ; mbC et Ci n'ont pas cette propriété, ce qui les laisse plus libres.",
        },
        {
          b: "rem",
          titre: "LFI1, une LFI à trois valeurs",
          t: "LFI1 (Carnielli, Marcos et de Amo, 2000) est une LFI à trois valeurs V, B, F : la négation, la conjonction et la disjonction ont les tables de LP, les valeurs désignées sont V et B, et l'opérateur ∘ vaut V sur V, F sur B et V sur F. Autrement dit, ∘φ est désignée exactement quand φ n'est pas un glut. Elle possède de plus un conditionnel dont le modus ponens est valide, ce qui répond à l'un des défauts de LP. À une traduction près, elle coïncide avec la logique trivalente J3 de D'Ottaviano et da Costa (1970).",
        },
        {
          b: "ex",
          titre: "l'explosion douce dans LFI1",
          t: "Pour que ∘p, p et ¬p soient désignées en même temps, il faudrait que $p$ vaille B (pour que $p$ et $¬p$ soient désignées) et que ∘p vaille V (c'est-à-dire que $p$ ne soit pas B) : c'est impossible. Les trois prémisses n'ont donc pas de modèle, et toute conclusion en découle : l'explosion douce est valide, alors que l'explosion ordinaire $p, ¬p ⊢ q$ ne l'est pas.",
        },
        {
          b: "p",
          t: "L'intérêt pratique des LFI est qu'elles permettent de **récupérer** le raisonnement classique : si l'on sait que ∘φ, on raisonne sur φ comme en logique classique ; si l'on ne sait rien, on garde la prudence. C'est un cadre où l'on fait de la science avec des données incohérentes, à la manière des bases de données.",
        },
      ],
    },
    {
      id: "adaptatives",
      titre: "Les logiques adaptatives de Batens",
      blocs: [
        {
          b: "histoire",
          titre: "Batens et l'école de Gand",
          t: "Diderik Batens (université de Gand) introduit dans les années 1980 (« Dynamic dialectical logics », 1989, puis des articles de 1999 à 2007) les **logiques adaptatives** : des systèmes qui s'ajustent dynamiquement au raisonnement qu'on fait. Elles servent aussi à formaliser l'induction, la révision des croyances et, ici, le raisonnement avec des prémisses incohérentes.",
        },
        {
          b: "p",
          t: "Une logique adaptative a trois ingrédients. Une **logique de limite inférieure** (LLL), qui est faible et sûre, et valide donc toutes les inférences qu'on est prêt à accepter même en présence d'incohérences : pour l'incohérence, Batens utilise **CLuN** (*Classical Logic allowing gluts for Negation*), qui est la logique classique positive augmentée du tiers exclu, sans l'explosion. Un ensemble d'**anomalies** : ici, les formules de la forme $φ ∧ ¬φ$, dont on veut éviter de trouver qu'elles sont vraies. Une **stratégie** de lecture des anomalies (fiabilité, ou minimalité).",
        },
        {
          b: "p",
          t: "La **logique de limite supérieure** (ULL) est la logique qu'on obtiendrait en supposant que les anomalies sont fausses : ici, la logique classique. L'idée adaptative est la suivante : on raisonne comme dans ULL, aussi longtemps que cette hypothèse n'est pas démentie par les prémisses ; quand on découvre qu'une anomalie est effectivement dérivée, on retire les conclusions qui reposaient sur l'hypothèse qu'elle était fausse.",
        },
        {
          b: "def",
          titre: "preuve dynamique",
          t: "Dans une **preuve dynamique**, chaque ligne comporte une formule, une justification et une **condition** : l'ensemble des anomalies dont on suppose la fausseté. Une ligne est dite **marquée** (retirée) quand sa condition contient une anomalie jugée *non fiable* au stade courant de la preuve. Une formule est **finalement dérivée** si elle figure sur une ligne qui, à partir d'un certain stade, reste non marquée quel que soit le prolongement de la preuve.",
        },
        {
          b: "p",
          t: "Dans la stratégie de **fiabilité**, on appelle formule de Dab (disjonction d'anomalies) toute disjonction d'anomalies qui est dérivée de manière inconditionnelle. Une Dab-formule est **minimale** si aucune sous-disjonction n'est elle-même dérivée. Une anomalie est **non fiable** quand elle figure dans une Dab-formule minimale ; une ligne est marquée quand sa condition contient une anomalie non fiable. La stratégie de **minimalité** (*minimal abnormality*) est plus généreuse : elle conserve les conclusions qui valent dans tous les choix minimaux d'anomalies.",
        },
        {
          b: "ex",
          titre: "isoler la contradiction",
          t: [
            "Prenons les prémisses $p$, $¬p$, $¬p ∨ q$, $r$ et $¬r ∨ s$. Dans CLuN, de $p$ et $¬p ∨ q$, on dérive $q ∨ (p ∧ ¬p)$ ; si l'on suppose l'anomalie $p ∧ ¬p$ fausse, on obtient $q$ : on l'écrit avec la condition {p ∧ ¬p}. De même de $r$ et $¬r ∨ s$ on tire $s$ avec la condition {r ∧ ¬r}.",
            "Mais $p$ et $¬p$ sont prémisses : la formule $p ∧ ¬p$ est dérivée sans condition. C'est une Dab-formule minimale à un terme, donc $p ∧ ¬p$ est non fiable : la ligne de $q$ est marquée. $q$ n'est pas finalement dérivée. Rien de pareil pour $r ∧ ¬r$ : aucune Dab-formule ne la contient, la ligne de $s$ reste non marquée, et $s$ est finalement dérivée.",
            "Le syllogisme disjonctif est donc conservé là où il est sûr (sur $r$) et bloqué là où la contradiction l'a rendu douteux (sur $p$) : la logique « s'adapte » aux prémisses.",
          ],
        },
        {
          b: "thm",
          nom: "Retour au classique pour les prémisses cohérentes",
          t: "Si l'ensemble des prémisses est cohérent au sens classique, la logique adaptative a exactement les mêmes conséquences que la logique classique.",
          preuve: "Si les prémisses sont cohérentes, aucune anomalie $φ ∧ ¬φ$ ne s'en déduit (même dans ULL, la logique classique, qui est la plus forte). Aucune Dab-formule n'est donc dérivable ; aucune ligne n'est jamais marquée ; les conclusions finales sont celles de la logique de limite supérieure.",
        },
        {
          b: "rem",
          titre: "non monotonie et décidabilité",
          t: "Les logiques adaptatives sont **non monotones** : ajouter une prémisse peut faire marquer une ligne et donc perdre une conséquence. En général (au premier ordre, ou avec des prémisses infinies) elles ne sont pas décidables, mais l'on dispose pour elles de calculs de preuve dynamique et de sémantiques de modèles préférés. Elles formalisent ce qu'on fait dans la pratique : tirer des conclusions et les réviser. Une autre voie voisine est LPm (voir le chapitre « La logique LP de Priest »).",
        },
      ],
    },
    {
      id: "coherence",
      titre: "Pertinence, cohérence maximale et forçage",
      blocs: [
        {
          b: "h",
          t: "La pertinence",
        },
        {
          b: "p",
          t: "La famille des **logiques de la pertinence** (ou *relevantes*) mérite à elle seule une logique de la carte : elle rejette l'explosion parce que les prémisses $p$ et $¬p$ n'ont aucun rapport avec une conclusion $q$ quelconque. Leur critère minimal est le partage de variables. Leurs systèmes (R, E, T), leur sémantique de Routley et Meyer et l'examen du syllogisme disjonctif figurent dans les chapitres « Les systèmes R et E », « La sémantique de Routley et Meyer » et « Le syllogisme disjonctif en question » de la logique « Logiques de la pertinence ». La logique FDE (chapitre « Les quatre valeurs de Belnap et Dunn ») en est le noyau.",
        },
        {
          b: "h",
          t: "Préserver la cohérence maximale",
        },
        {
          b: "p",
          t: "Une autre idée consiste à ne **pas** toucher à la logique, mais à changer le traitement des prémisses. Quand l'ensemble $Γ$ des prémisses est incohérent, on le découpe en **sous-ensembles maximaux cohérents** (SMC) : des sous-ensembles cohérents auxquels aucune autre formule de $Γ$ ne peut être ajoutée sans produire une incohérence. Nicholas Rescher et Ruth Manor (« On inference from inconsistent premises », *Theory and Decision*, 1970) proposent plusieurs notions de conséquence à partir des SMC : la conséquence faible (*W-consequence*) et la conséquence inévitable (*I-consequence*), présentées ci-dessous, et des conséquences « préférées » (*P-consequence*), qui ne retiennent que les SMC favorisés par un critère de préférence.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Conséquence faible (existentielle)", t: "$φ$ est conséquence faible de $Γ$ quand elle découle classiquement d'**au moins un** SMC. Inconvénient : on peut avoir à la fois $φ$ et $¬φ$ comme conséquences faibles." },
            { titre: "Conséquence inévitable (universelle)", t: "$φ$ est conséquence inévitable de $Γ$ quand elle découle classiquement de **tous** les SMC. C'est une notion prudente : ce qui est vrai quel que soit le choix de la partie cohérente retenue." },
          ],
        },
        {
          b: "ex",
          titre: "un petit ensemble incohérent",
          t: [
            "Soit Γ = {p, ¬p ∨ q, ¬q}. L'ensemble est incohérent, mais chaque paire de formules est cohérente : il a donc trois SMC : ${p, ¬p ∨ q}$, ${p, ¬q}$ et ${¬p ∨ q, ¬q}$.",
            "$q$ est conséquence faible (elle découle du premier SMC) et $¬q$ l'est aussi (elle découle du deuxième) ; aucune n'est inévitable. En revanche $p ∨ ¬q$ est inévitable : elle découle de chacun des trois SMC.",
          ],
        },
        {
          b: "p",
          t: "Cette approche est **non monotone**, et la conséquence faible est **non adjonctive** (deux conséquences faibles peuvent venir de SMC différents, sans que leur conjonction en soit une). Elle est très utilisée en intelligence artificielle (théories préférées de Brewka, 1989 ; conséquences libres de Benferhat, Dubois et Prade) parce qu'elle ne demande aucune logique nouvelle : on compose un test de cohérence classique avec un choix de sous-ensembles.",
        },
        {
          b: "h",
          t: "Niveaux de cohérence et forçage",
        },
        {
          b: "p",
          t: "Peter Schotch et Raymond Jennings (« Inference and necessity », *Journal of Philosophical Logic*, 1980) proposent une variante plus fine. Le **niveau de cohérence** d'un ensemble $Γ$ est le plus petit nombre $n$ de cellules cohérentes en lesquelles on peut le **partitionner**. $φ$ est conséquence (relation de **forçage**) de $Γ$ quand, pour **toute** partition de $Γ$ en $n$ cellules cohérentes, **l'une au moins** des cellules entraîne classiquement $φ$.",
        },
        {
          b: "ex",
          titre: "le niveau 2",
          t: "L'ensemble ${p, ¬p, q}$ est de niveau 2 (une cellule ne peut contenir à la fois $p$ et $¬p$). Dans toute partition en deux cellules cohérentes, $q$ se trouve dans l'une d'elles : $q$ est donc forcée. Chacune des formules $p$ et $¬p$ est forcée (la cellule qui la contient l'entraîne), mais $p ∧ ¬p$ ne l'est pas ; $p ∧ q$ non plus (la partition ${p}$, ${¬p, q}$ n'a aucune cellule qui l'entraîne), ni $r$. L'explosion n'a pas lieu, et l'adjonction est perdue : le forçage est une logique non adjonctive qui a des affinités avec celle de Jaśkowski.",
        },
        {
          b: "retenir",
          t: [
            "Six endroits où bloquer l'explosion : les valeurs (LP, FDE), l'adjonction (Jaśkowski), l'opérateur de consistance (da Costa, LFI), la dynamique des preuves (Batens), le lien de pertinence, le traitement des prémisses (Rescher et Manor, Schotch et Jennings).",
            "Jaśkowski (1948) : logique discussive D2, traduite en S5, non adjonctive, sans syllogisme disjonctif.",
            "Da Costa (1963) : C1, φ° pour ¬(φ ∧ ¬φ), explosion restreinte aux formules bien comportées ; hiérarchie C0 ⊋ C1 ⊋ … ⊋ Cω, sémantique bivalente non vérifonctionnelle.",
            "LFI : opérateur ∘ ; explosion douce ∘φ, φ, ¬φ ⊢ ψ ; mbC logique de base ; C1 est une LFI, dont Cila est la version à ∘ primitif ; LFI1 à trois valeurs.",
            "Logiques adaptatives de Batens : LLL (CLuN), ULL (classique), anomalies φ ∧ ¬φ, preuves dynamiques avec marquage, stratégies de fiabilité et de minimalité.",
            "Rescher et Manor : conséquences faible (un SMC), inévitable (tous les SMC) et préférées ; Schotch et Jennings : niveau de cohérence et forçage.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e01",
      niveau: 1,
      notions: ["panorama"],
      type: "qcm",
      question: "Quelle approche bloque l'explosion en refusant de rassembler en une seule phrase des prémisses affirmées séparément ?",
      options: [
        { t: "La logique discussive de Jaśkowski (non adjonctive).", juste: true, pourquoi: "De $p$ et $¬p$ affirmées séparément on ne tire pas $p ∧ ¬p$, donc la preuve de l'explosion ne démarre pas." },
        { t: "LP de Priest.", pourquoi: "LP garde l'adjonction : $p, ¬p ⊨ p ∧ ¬p$ y est valide. Elle bloque l'explosion en changeant la sémantique des valeurs." },
        { t: "La logique classique.", pourquoi: "Elle est explosive." },
        { t: "Les logiques adaptatives.", pourquoi: "Elles bloquent l'explosion par un marquage dynamique, pas par un rejet de l'adjonction." },
      ],
    },
    {
      id: "e02",
      niveau: 2,
      notions: ["panorama", "non-adjonctif"],
      type: "consequence-n",
      matrice: "LP",
      premisses: ["p", "q"],
      conclusion: "p ∧ q",
      consigne: "LP est-elle une logique adjonctive ?",
      explication: "Oui : le minimum de deux valeurs désignées est désigné. LP rejette l'explosion tout en gardant l'adjonction.",
    },
    {
      id: "e03",
      niveau: 2,
      notions: ["discussive"],
      type: "qcm",
      question: "Que veut dire, pour Jaśkowski, qu'une phrase est « avancée dans la discussion » ?",
      options: [
        { t: "Au moins un participant la soutient (elle est possible au sens de S5).", juste: true, pourquoi: "Chaque participant est un monde cohérent, et la discussion est l'ensemble de ce que l'un des mondes soutient : d'où ◇A." },
        { t: "Tous les participants la soutiennent.", pourquoi: "Ce serait la nécessité □A, qui n'est pas ce que traduit l'assertion." },
        { t: "Aucun participant ne la conteste.", pourquoi: "Ce serait encore un genre de nécessité." },
        { t: "Elle est vraie dans le monde réel.", pourquoi: "Jaśkowski ne parle pas de vérité dans le monde réel mais d'opinions de participants." },
      ],
    },
    {
      id: "e04",
      niveau: 2,
      notions: ["discussive"],
      type: "mondes",
      l: "modale",
      modele: {
        mondes: ["w1", "w2", "w3"],
        relations: { "": [["w1", "w1"], ["w1", "w2"], ["w1", "w3"], ["w2", "w1"], ["w2", "w2"], ["w2", "w3"], ["w3", "w1"], ["w3", "w2"], ["w3", "w3"]] },
        valuation: { p: ["w1"], q: ["w2"] },
      },
      formule: "◇p ∧ ◇¬p",
      consigne: "Dans cette discussion à trois voix (relation d'équivalence), en quels mondes ◇p ∧ ◇¬p est-elle vraie ?",
    },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "signes"
      ],
      "type": "qcm",
      "question": "Quelle est la différence entre φ° chez da Costa et ∘φ dans une LFI ?",
      "options": [
        {
          "t": "φ° abrège ¬(φ ∧ ¬φ) ; ∘φ est un opérateur propre, qu'on ajoute au langage",
          "juste": true,
          "pourquoi": "Chez da Costa, la consistance se définit par ¬ et ∧ ; dans une LFI, ∘ est primitif, sauf dans certains systèmes (Cil)."
        },
        {
          "t": "φ° est un opérateur propre ; ∘φ est une abréviation",
          "pourquoi": "C'est l'inverse."
        },
        {
          "t": "Ce sont deux écritures strictement identiques",
          "pourquoi": "Elles coïncident dans Cil, pas en général : mbC, par exemple, n'identifie pas ∘φ à ¬(φ ∧ ¬φ)."
        },
        {
          "t": "Ils désignent la fusion de la logique de la pertinence",
          "pourquoi": "La fusion est un connecteur binaire ∘ de la pertinence, sans rapport avec la consistance."
        }
      ]
    },
    {
      id: "e05",
      niveau: 3,
      notions: ["discussive", "non-adjonctif"],
      type: "monde",
      l: "modale",
      modele: {
        mondes: ["w1", "w2"],
        relations: { "": [["w1", "w1"], ["w1", "w2"], ["w2", "w1"], ["w2", "w2"]] },
        valuation: { p: ["w1"] },
      },
      formule: "◇(p ∧ ¬p)",
      monde: "w1",
      consigne: "Dans la discussion de Zayd (w₁) et d'Amina (w₂), la contradiction $p ∧ ¬p$ est-elle possible, vue de w₁ ?",
    },
    {
      id: "e06",
      niveau: 2,
      notions: ["non-adjonctif", "discussive"],
      type: "vraifaux",
      affirmation: "Dans la logique discussive de Jaśkowski, de ◇p et de ◇¬p on peut tirer ◇(p ∧ ¬p).",
      juste: false,
      pourquoi: "C'est précisément ce que la non-adjonction interdit : deux participants différents soutiennent $p$ et $¬p$, mais aucun ne soutient leur conjonction. Dans le modèle à deux mondes, ◇p et ◇¬p sont vraies, ◇(p ∧ ¬p) est fausse.",
    },
    {
      id: "e07",
      niveau: 3,
      notions: ["discussive"],
      type: "qcm",
      question: "Quelle est la traduction de l'implication discussive A →_d B ?",
      options: [
        { t: "◇A → B", juste: true, pourquoi: "« S'il est avancé quelque part que A, alors B » : c'est l'implication discussive de Jaśkowski." },
        { t: "A → ◇B", pourquoi: "La possibilité porte sur l'antécédent, non sur le conséquent." },
        { t: "□A → B", pourquoi: "Jaśkowski n'utilise pas la nécessité : il utilise ◇ pour traduire l'assertion." },
        { t: "A → B", pourquoi: "Ce serait l'implication matérielle ordinaire." },
      ],
    },
    {
      id: "e08",
      niveau: 2,
      notions: ["dacosta"],
      type: "qcm",
      question: "Que note φ° chez da Costa ?",
      options: [
        { t: "¬(φ ∧ ¬φ), « φ se comporte bien ».", juste: true, pourquoi: "C'est l'abréviation de da Costa pour le bon comportement (la consistance) d'une formule." },
        { t: "¬¬φ", pourquoi: "C'est la double négation, qui n'a pas de rapport particulier avec °." },
        { t: "φ ∨ ¬φ", pourquoi: "C'est le tiers exclu, un axiome de C1 mais non l'abréviation °." },
        { t: "φ ∧ ¬φ", pourquoi: "C'est la contradiction, l'inverse de ce que dit °." },
      ],
    },
    {
      id: "e09",
      niveau: 2,
      notions: ["dacosta", "hierarchie"],
      type: "vraifaux",
      affirmation: "Dans C1, la loi de non-contradiction $¬(φ ∧ ¬φ)$ est une thèse pour toute formule φ.",
      juste: false,
      pourquoi: "C'est le premier desideratum de da Costa : elle ne doit pas être valide en général, et elle n'est pas un théorème pour une variable propositionnelle. Elle ne vaut que pour les formules dont on sait, par hypothèse ou par propagation, qu'elles sont bien comportées (c'est ce que dit φ°).",
    },
    {
      id: "e10",
      niveau: 3,
      notions: ["dacosta", "explosion-douce"],
      type: "qcm",
      question: "Dans C1, que reste-t-il de l'explosion ?",
      options: [
        { t: "Elle reste valide pour les formules bien comportées : φ°, φ, ¬φ ⊢ ψ.", juste: true, pourquoi: "C'est une explosion restreinte : les contradictions franches (portant sur des formules bien comportées) restent explosives." },
        { t: "Elle reste valide pour toutes les formules.", pourquoi: "Ce serait la logique classique : C1 est paraconsistante." },
        { t: "Elle est invalide pour toutes les formules sans exception.", pourquoi: "Avec l'hypothèse de bon comportement, elle redevient valide." },
        { t: "Elle devient valide seulement pour la contradiction $⊥$.", pourquoi: "L'*ex falso* reste valide, mais ce n'est pas ce que dit la restriction par °." },
      ],
    },
    {
      id: "e11",
      niveau: 3,
      notions: ["hierarchie"],
      type: "qcm",
      question: "Comment s'ordonnent les calculs de da Costa du plus fort au plus faible ?",
      options: [
        { t: "C0 (classique) ⊋ C1 ⊋ C2 ⊋ … ⊋ Cω.", juste: true, pourquoi: "Chaque calcul est strictement plus faible que le précédent ; Cω, qui n'a plus aucune hypothèse de bon comportement, est le plus faible." },
        { t: "Cω ⊋ … ⊋ C2 ⊋ C1 ⊋ C0.", pourquoi: "C'est l'ordre inverse : C0 est la logique classique, la plus forte." },
        { t: "Ils sont tous équivalents.", pourquoi: "Ils sont tous distincts : la hiérarchie est strictement décroissante." },
        { t: "C1 est plus forte que la logique classique.", pourquoi: "La logique classique est la plus forte : C1 en est un affaiblissement." },
      ],
    },
    {
      "id": "sg2",
      "niveau": 3,
      "notions": [
        "signes"
      ],
      "type": "vraifaux",
      "affirmation": "Dans la logique de la pertinence, le signe ∘ (fusion) et dans les LFI le signe ∘ (consistance) sont le même connecteur.",
      "juste": false,
      "pourquoi": "La fusion est un connecteur binaire, ¬(φ → ¬ψ) ; la consistance est un opérateur d'un seul argument. Même forme, deux emplois."
    },
    {
      "id": "sg3",
      "niveau": 3,
      "notions": [
        "signes"
      ],
      "type": "qcm",
      "question": "Dans une logique paraconsistante à deux négations, laquelle est explosive ?",
      "options": [
        {
          "t": "La négation forte ∼ : de φ et de ∼φ, tout se déduit",
          "juste": true,
          "pourquoi": "∼ est classique : elle exclut. C'est la négation faible ¬ qui peut tolérer φ et ¬φ."
        },
        {
          "t": "La négation faible ¬",
          "pourquoi": "C'est elle qui est paraconsistante."
        },
        {
          "t": "Les deux, comme en logique classique",
          "pourquoi": "Si les deux explosaient, la logique ne serait plus paraconsistante."
        },
        {
          "t": "Aucune des deux",
          "pourquoi": "La négation forte rétablit une forme d'explosion."
        }
      ]
    },
    {
      id: "e12",
      niveau: 4,
      notions: ["hierarchie"],
      type: "vraifaux",
      affirmation: "Les calculs Cn (1 ≤ n < ω) se caractérisent par une matrice finie à plusieurs valeurs.",
      juste: false,
      pourquoi: "Da Costa a montré qu'aucune matrice finie ne les caractérise. On leur donne en revanche une sémantique bivalente non vérifonctionnelle (da Costa et Alves, 1977) et ils sont décidables.",
    },
    {
      id: "e13",
      niveau: 4,
      notions: ["dacosta", "hierarchie"],
      type: "qcm",
      question: "Pourquoi dit-on que la sémantique bivalente de da Costa et Alves est « non vérifonctionnelle » ?",
      options: [
        { t: "La valeur de $¬φ$ n'est pas déterminée par celle de $φ$ seule.", juste: true, pourquoi: "Quand φ est vraie, ¬φ peut être vraie ou fausse ; seule l'hypothèse que φ° est vraie la détermine." },
        { t: "Il y a plus de deux valeurs de vérité.", pourquoi: "La sémantique est bivalente : seulement le vrai et le faux." },
        { t: "La conjonction n'est pas définie.", pourquoi: "La conjonction y est classique." },
        { t: "Elle n'admet aucun modèle.", pourquoi: "Elle a bien des modèles : elle est correcte et complète pour Cn." },
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["lfi"],
      type: "qcm",
      question: "Quel symbole désigne l'opérateur de consistance des logiques de la consistance formelle ?",
      options: [
        { t: "∘ (un opérateur primitif ou défini)", juste: true, pourquoi: "∘φ se lit « φ est consistante » ; ce n'est pas forcément une abréviation de ¬(φ ∧ ¬φ)." },
        { t: "□", pourquoi: "□ est la nécessité de la logique modale." },
        { t: "⊥", pourquoi: "⊥ est la constante absurde." },
        { t: "⊕", pourquoi: "⊕ est le ou exclusif." },
      ],
    },
    {
      id: "e15",
      niveau: 3,
      notions: ["lfi", "explosion-douce"],
      type: "vraifaux",
      affirmation: "Dans une LFI, l'ensemble {∘φ, φ, ¬φ} entraîne toute formule ψ.",
      juste: true,
      pourquoi: "C'est l'explosion douce (*gentle explosion*), propriété qui caractérise les LFI : si l'on sait que φ est consistante, la contradiction φ, ¬φ redevient explosive.",
    },
    {
      id: "e16",
      niveau: 3,
      notions: ["lfi"],
      type: "qcm",
      question: "En quoi les LFI diffèrent-elles du C1 de da Costa ?",
      options: [
        { t: "∘ est un opérateur propre, pas nécessairement l'abréviation de ¬(φ ∧ ¬φ).", juste: true, pourquoi: "Cela permet d'étudier toute une famille de systèmes, de mbC à des extensions où ∘ redevient définissable." },
        { t: "Les LFI sont explosives.", pourquoi: "Non : refuser l'explosion est la première condition de la définition." },
        { t: "Les LFI utilisent seulement deux connecteurs.", pourquoi: "Elles ont le langage usuel plus ∘." },
        { t: "Les LFI sont plus fortes que la logique classique.", pourquoi: "Elles refusent l'explosion, donc affaiblissent la logique classique sur la négation ; et ce n'est pas ce qui les distingue de C1, qui est lui aussi plus faible que la logique classique." },
      ],
    },
    {
      id: "e17",
      niveau: 4,
      notions: ["lfi", "explosion-douce"],
      type: "qcm",
      question: "Dans LFI1 (valeurs V, B, F ; ∘V = V, ∘B = F, ∘F = V), pourquoi l'explosion douce est-elle valide ?",
      options: [
        { t: "Il n'existe aucune valuation qui désigne à la fois ∘p, p et ¬p.", juste: true, pourquoi: "Avoir p et ¬p désignées exige que p vaille B, mais alors ∘p vaut F, non désignée. Les prémisses n'ont pas de modèle." },
        { t: "Parce que $p$ vaut toujours V.", pourquoi: "Ce n'est pas le cas : p peut valoir V, B ou F." },
        { t: "Parce que ∘p vaut toujours B.", pourquoi: "∘p vaut V ou F, jamais B." },
        { t: "Parce que LFI1 est classique.", pourquoi: "LFI1 est paraconsistante (p, ¬p ⊬ q)." },
      ],
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["adaptatives"],
      type: "qcm",
      question: "Dans une logique adaptative de Batens pour la paraconsistance, que sont la limite inférieure et la limite supérieure ?",
      options: [
        { t: "LLL = CLuN (paraconsistante) ; ULL = la logique classique.", juste: true, pourquoi: "On commence par ce que CLuN autorise, puis on raisonne classiquement dans la mesure où les prémisses ne démentent pas l'hypothèse que les anomalies sont fausses." },
        { t: "LLL = la logique classique ; ULL = CLuN.", pourquoi: "C'est l'inverse : la limite inférieure est la plus faible." },
        { t: "LLL = LP ; ULL = FDE.", pourquoi: "FDE est plus faible que LP : ce n'est pas la structure d'une logique adaptative." },
        { t: "Aucune des deux n'est classique.", pourquoi: "La limite supérieure est la logique classique." },
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["adaptatives", "preuves-dyn"],
      type: "qcm",
      question: "Qu'appelle-t-on anomalie dans l'adaptation à l'incohérence ?",
      options: [
        { t: "Une formule de la forme φ ∧ ¬φ.", juste: true, pourquoi: "On suppose les anomalies fausses tant que rien ne le dément." },
        { t: "Une tautologie.", pourquoi: "Une tautologie n'est pas une anomalie." },
        { t: "Une règle d'inférence.", pourquoi: "Les anomalies sont des formules, non des règles." },
        { t: "Une formule bien comportée.", pourquoi: "C'est l'inverse : une formule bien comportée est exempte d'anomalie." },
      ],
    },
    {
      id: "e20",
      niveau: 4,
      notions: ["preuves-dyn", "adaptatives"],
      type: "qcm",
      question: "Avec les prémisses $p$, $¬p$, $¬p ∨ q$, $r$ et $¬r ∨ s$, quelles conclusions sont finalement dérivées par la stratégie de fiabilité ?",
      options: [
        { t: "$s$ est finalement dérivée, mais pas $q$.", juste: true, pourquoi: "La contradiction $p ∧ ¬p$ est dérivée sans condition : elle est non fiable, donc la ligne de $q$ (condition {p ∧ ¬p}) est marquée. Aucune Dab-formule ne touche $r ∧ ¬r$ : la ligne de $s$ reste." },
        { t: "$q$ et $s$ sont toutes deux finalement dérivées.", pourquoi: "Non : $q$ repose sur l'hypothèse que $p ∧ ¬p$ est fausse, hypothèse démentie par les prémisses." },
        { t: "Ni $q$ ni $s$.", pourquoi: "Rien ne met en cause $r$ : le syllogisme disjonctif y reste valide." },
        { t: "Toute formule est dérivée.", pourquoi: "Ce serait l'explosion classique, que la logique adaptative évite." },
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["preuves-dyn"],
      type: "vraifaux",
      affirmation: "Dans une preuve dynamique, une ligne marquée peut se démarquer lorsqu'on prolonge la preuve.",
      juste: true,
      pourquoi: "Le marquage dépend des Dab-formules minimales dérivées *à l'étape courante*. Si une Dab-formule qui était minimale cesse de l'être parce qu'on en dérive une sous-disjonction plus petite, une anomalie jusque-là non fiable ne l'est plus : la ligne se démarque. Seule compte la dérivation *finale*.",
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["adaptatives"],
      type: "vraifaux",
      affirmation: "Si l'ensemble des prémisses est classiquement cohérent, une logique adaptative a les mêmes conséquences que la logique classique.",
      juste: true,
      pourquoi: "Aucune anomalie n'est dérivable, donc aucune ligne n'est marquée : on obtient les conséquences de la logique de limite supérieure.",
    },
    {
      id: "e23",
      niveau: 4,
      notions: ["adaptatives"],
      type: "vraifaux",
      affirmation: "Les logiques adaptatives sont monotones.",
      juste: false,
      pourquoi: "Ajouter une prémisse peut faire dériver une Dab-formule, marquer une ligne et supprimer une conclusion. Elles sont non monotones, comme LPm et les approches par SMC.",
    },
    {
      id: "e24",
      niveau: 2,
      notions: ["pertinence"],
      type: "qcm",
      question: "Pourquoi les logiques de la pertinence rejettent-elles l'explosion ?",
      options: [
        { t: "Les prémisses $p, ¬p$ n'ont aucun rapport avec une conclusion $q$ quelconque : elles ne partagent aucune variable.", juste: true, pourquoi: "Le partage de variables est le critère minimal de pertinence ; l'explosion lui contredit." },
        { t: "Parce qu'elles refusent la négation.", pourquoi: "Elles ont une négation." },
        { t: "Parce qu'elles n'ont pas de disjonction.", pourquoi: "Elles ont la disjonction, et c'est le syllogisme disjonctif qu'elles critiquent." },
        { t: "Parce qu'elles sont trivalentes.", pourquoi: "Ce n'est pas la trivalence, mais le lien de contenu, qui les définit." },
      ],
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["pertinence"],
      type: "consequence-n",
      matrice: "FDE",
      premisses: ["p ∧ ¬p"],
      conclusion: "q",
      consigne: "FDE, noyau de la pertinence, valide-t-elle l'explosion ?",
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["rescher"],
      type: "qcm",
      question: "Soit Γ = {p, ¬p ∨ q, ¬q}. Combien de sous-ensembles maximaux cohérents a-t-il ?",
      options: [
        { t: "Trois", juste: true, pourquoi: "Chaque paire est cohérente, l'ensemble entier ne l'est pas : ${p, ¬p ∨ q}$, ${p, ¬q}$, ${¬p ∨ q, ¬q}$." },
        { t: "Un", pourquoi: "L'ensemble entier n'est pas cohérent." },
        { t: "Deux", pourquoi: "Il y a trois paires cohérentes différentes." },
        { t: "Aucun", pourquoi: "Chaque formule seule est cohérente : il y a des SMC." },
      ],
    },
    {
      id: "e27",
      niveau: 3,
      notions: ["rescher"],
      type: "consequence-n",
      matrice: "classique",
      premisses: ["p", "¬p ∨ q"],
      conclusion: "q",
      consigne: "$q$ est-elle conséquence classique du SMC ${p, ¬p ∨ q}$ ? (Elle est alors conséquence faible de Γ.)",
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["rescher"],
      type: "qcm",
      question: "Pour Γ = {p, ¬p ∨ q, ¬q}, laquelle de ces formules est conséquence inévitable (conséquence classique de tous les SMC) ?",
      options: [
        { t: "$p ∨ ¬q$", juste: true, pourquoi: "Chacun des trois SMC l'entraîne : ${p, ¬p ∨ q}$ et ${p, ¬q}$ entraînent $p$ ; ${¬p ∨ q, ¬q}$ entraîne $¬q$." },
        { t: "$q$", pourquoi: "Elle découle de ${p, ¬p ∨ q}$ seulement : c'est une conséquence faible, non inévitable." },
        { t: "$¬q$", pourquoi: "${p, ¬p ∨ q}$ n'entraîne pas $¬q$ (il entraîne $q$)." },
        { t: "$p$", pourquoi: "${¬p ∨ q, ¬q}$ entraîne $¬p$, donc ne l'entraîne pas." },
      ],
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["rescher"],
      type: "vraifaux",
      affirmation: "Une conséquence faible (existentielle) de Rescher et Manor peut être contradictoire avec une autre conséquence faible du même ensemble.",
      juste: true,
      pourquoi: "Dans ${p, ¬p ∨ q, ¬q}$, $q$ et $¬q$ sont toutes deux conséquences faibles (de deux SMC différents). C'est pourquoi on préfère souvent la conséquence inévitable.",
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["schotch"],
      type: "nombre",
      question: "Quel est le niveau de cohérence de l'ensemble ${p, ¬p, q, ¬q}$ (plus petit nombre de cellules cohérentes d'une partition) ?",
      reponse: 2,
      pourquoi: "On peut partitionner en deux cellules cohérentes, par exemple ${p, q}$ et ${¬p, ¬q}$ ; une cellule unique serait incohérente.",
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["schotch"],
      type: "qcm",
      question: "Pour Γ = {p, ¬p, q} (niveau 2), laquelle de ces formules est forcée au sens de Schotch et Jennings ?",
      options: [
        { t: "$q$", juste: true, pourquoi: "Dans toute partition en deux cellules cohérentes, $q$ est dans l'une des deux : elle est conséquence de cette cellule." },
        { t: "$p ∧ q$", pourquoi: "Dans la partition ${p}$, ${¬p, q}$, aucune cellule n'entraîne $p ∧ q$." },
        { t: "$r$", pourquoi: "Aucune cellule n'entraîne une formule étrangère comme $r$ : l'explosion n'a pas lieu." },
        { t: "$p ∧ ¬p$", pourquoi: "Aucune cellule cohérente ne l'entraîne." },
      ],
    },
    {
      id: "e32",
      niveau: 3,
      notions: ["schotch", "non-adjonctif"],
      type: "vraifaux",
      affirmation: "Le forçage de Schotch et Jennings est une relation non adjonctive.",
      juste: true,
      pourquoi: "Avec ${p, ¬p, q}$, $p$ et $¬p$ sont forcées chacune (la cellule qui contient $p$ l'entraîne, de même pour $¬p$), mais $p ∧ ¬p$ ne l'est pas : une conjonction d'éléments de cellules différentes n'est pas toujours forcée. On perd l'adjonction.",
    },
    {
      id: "e33",
      niveau: 4,
      notions: ["panorama", "hierarchie"],
      type: "qcm",
      question: "Laquelle de ces propriétés distingue les calculs Cn de da Costa de la logique LP ?",
      options: [
        { t: "$¬(p ∧ ¬p)$ n'est pas une thèse de Cn, alors que LP la valide.", juste: true, pourquoi: "C'est le premier desideratum de da Costa : la loi de non-contradiction ne doit pas être valide en général. LP la garde." },
        { t: "Les Cn n'ont pas de négation.", pourquoi: "Ils en ont une." },
        { t: "LP n'a pas de disjonction.", pourquoi: "LP a ¬, ∧, ∨ et →." },
        { t: "Les Cn sont explosifs.", pourquoi: "Ils sont paraconsistants." },
      ],
    },
    {
      "id": "sg4",
      "niveau": 4,
      "notions": [
        "signes"
      ],
      "type": "vraifaux",
      "affirmation": "Ajouter une négation forte ∼ à une logique paraconsistante la rend, par là, triviale dès qu'une contradiction pour ¬ est acceptée.",
      "juste": false,
      "pourquoi": "Seule l'explosion pour ∼ est restaurée (φ, ∼φ ⊢ ψ) ; une contradiction φ, ¬φ reste inoffensive. Une contradiction φ, ∼φ serait au contraire fatale."
    },
  ],
};
