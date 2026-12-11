import type { Chapitre } from "../types";

export const tradition: Chapitre = {
  id: "tradition",
  titre: "Les solutions arabes et médiévales",
  resume: "Les insolubilia latins (Bradwardine, Buridan, Swyneshed) et le Menteur dans la tradition arabe (kalām, al-Abharī, al-Ṭūsī, al-Taftāzānī, al-Dawānī) : arguments, solutions, querelle de Shīrāz.",
  notions: [
    { id: "trois", nom: "Trois traditions indépendantes : grecque, latine, arabe" },
    { id: "insolubilia", nom: "Les insolubilia latins et leurs premières théories" },
    { id: "bradwardine", nom: "Bradwardine : signification et clôture" },
    { id: "buridan", nom: "Buridan : toute proposition implique sa vérité" },
    { id: "swyneshed", nom: "Swyneshed : faux bien que les choses soient comme il le dit" },
    { id: "kalam", nom: "Le Menteur dans le kalām : le khabar et la bivalence" },
    { id: "abhari", nom: "Al-Abharī : un sophisme et sa solution" },
    { id: "tusi", nom: "Al-Ṭūsī : auto-référence et absence de valeur" },
    { id: "taftazani", nom: "Al-Taftāzānī : le premier cycle et la « racine sourde »" },
    { id: "dawani", nom: "Al-Dawānī : le khabar comme rapport d'une relation réelle" },
    { id: "shiraz", nom: "La querelle de Shīrāz : Dawānī contre Dashtakī" },
    { id: "bilan", nom: "Comparer : trou de vérité, hiérarchie, schéma restreint" },
  ],
  sections: [
    {
      id: "cadre",
      titre: "Trois traditions, pas une filiation",
      blocs: [
        {
          b: "p",
          t: "Le Menteur a été étudié en profondeur bien avant Tarski, dans trois traditions qui, d'après les historiens, ont connu leur propre développement : la tradition **grecque** antique (Eubulide, Chrysippe), la tradition **latine** médiévale des *insolubilia*, la tradition **arabe et persane** du kalām et du manṭiq. Aucune filiation entre la deuxième et la troisième n'est démontrée : on ne sait pas si les latins ont connu les arabes sur ce point. Le chapitre « Le Menteur et ses variantes » a présenté le paradoxe ; celui-ci présente ce que ces auteurs en ont fait.",
        },
        {
          b: "piege",
          titre: "ne pas projeter Tarski sur eux",
          t: "Ces auteurs n'ont ni langage formel, ni sémantique tarskienne, ni théorie des modèles. Quand une ressemblance de structure apparaît (une hiérarchie, un trou de vérité, une notion de « fondement »), c'est une ressemblance, pas une anticipation. Dire qu'Abharī « a trouvé la solution de Buridan » ou que Dawānī « annonce Kripke » est un raccourci que les articles de référence prennent avec précaution. Ce chapitre s'en tient à ce que les textes établissent, et signale les désaccords entre les interprètes.",
        },
        {
          b: "rem",
          t: "Le chapitre « Codage de Gödel et diagonalisation » de la logique « Métathéorie » cite déjà ces auteurs en passant. On entre ici dans le détail de leurs arguments.",
        },
        {
          b: "rem",
          titre: "Aristote, Avicenne, Averroès",
          t: "Alwishah et Sanson écartent de leur enquête l'exemple du jureur qui jure de se parjurer, dans les *Réfutations sophistiques* (25) d'Aristote, et ses commentaires par Avicenne et Averroès : les commentateurs arabes l'y lisent d'une façon qui n'est pas celle d'un Menteur (il s'agit de distinguer ce qui est vrai « absolument » de ce qui l'est « sous un rapport »). D'après ces historiens, le Menteur arabe commence ailleurs, dans la théologie dialectique.",
        },
      ],
    },
    {
      id: "latins",
      titre: "Les insolubilia latins",
      blocs: [
        {
          b: "def",
          titre: "insolubilia",
          t: "Les **insolubilia** (« insolubles ») sont, dans la logique latine des XIIᵉ-XIVᵉ siècles, les phrases dont la preuve de la vérité ou de la fausseté conduit à une contradiction : le Menteur et ses cousins. Un traité d'*insolubilia* propose une théorie qui dit ce que ces phrases sont, en général, et pourquoi le raisonnement qui paraît les rendre contradictoires est défectueux.",
        },
        {
          b: "p",
          t: "Les premiers siècles ont produit des familles de solutions. Les **cassantes** (de *cassare*, « annuler ») disent que l'insoluble ne dit rien : la phrase est vide de sens, et ne peut être ni vraie ni fausse. Les **restringentes** disent qu'un terme ne peut pas s'appliquer à la phrase qui le contient : « faux » dans « cette phrase est fausse » ne peut pas désigner la phrase elle-même. Ces deux familles rappellent, par leur structure, les positions « trou de vérité » et « hiérarchie ». Au XIVᵉ siècle, trois auteurs renouvellent le débat.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Thomas Bradwardine (vers 1295-1349)", t: "Son traité *Insolubilia* date des années 1320. Deux principes : toute proposition **signifie** tout ce qui suit de ce qu'elle dit (clôture de la signification) ; une proposition **vraie** signifie seulement ce qui est le cas. Le Menteur signifie donc sa propre fausseté et sa propre vérité : il signifie une contradiction, et il est faux." },
            { titre: "Jean Buridan (vers 1300-après 1358)", t: "Dans les *Sophismata* (chapitre 8), il soutient que toute proposition implique **virtuellement** sa propre vérité. Le Menteur implique alors à la fois qu'il est faux (ce qu'il dit) et qu'il est vrai (ce que toute proposition implique) : il est donc faux, puisqu'une proposition qui implique une contradiction ne peut pas être vraie. Il évite ainsi l'argument « faux, donc vrai »." },
            { titre: "Roger Swyneshed (XIVᵉ siècle, Oxford)", t: "Il admet que le Menteur est simplement **faux**, même si les choses sont comme il le dit. Il rompt ainsi avec l'idée qu'une proposition est vraie quand les choses sont comme elle le signifie : c'est le schéma de vérité qui est restreint, dans l'une de ses directions." },
          ],
        },
        {
          b: "p",
          t: "Les trois solutions ont un point commun : le Menteur est **faux**, non pas ni vrai ni faux. Elles diffèrent par ce qu'elles sacrifient. Bradwardine garde le schéma de vérité mais fait du Menteur une phrase qui en dit trop ; Buridan ajoute une implication à toute phrase ; Swyneshed accepte qu'une phrase fausse puisse être « comme elle le dit ». Albert de Saxe (vers 1320-1390) reprendra l'idée de Buridan.",
        },
        {
          b: "retenir",
          t: [
            "Les latins ont systématisé le Menteur comme un problème de théorie de la **signification** : ce qu'une proposition dit, ce qu'elle implique.",
            "Bradwardine, Buridan et Swyneshed tiennent le Menteur pour faux, mais par des moyens différents.",
            "Cassantes et restringentes rappellent les stratégies du trou de vérité et de la hiérarchie.",
          ],
        },
      ],
    },
    {
      id: "kalam",
      titre: "Le kalām : le Menteur contre la définition du khabar",
      blocs: [
        {
          b: "p",
          t: "Les plus anciens textes arabes qui traitent du Menteur ne sont pas de la logique pure : ce sont des textes de théologie dialectique (**kalām**), où l'on discute de la **définition du *khabar***, l'énoncé déclaratif. Un *khabar* est défini par les mutakallimūn comme ce qui est vrai ou faux. Cette définition suppose la **bivalence** : tout *khabar* est vrai ou faux, et pas les deux.",
        },
        {
          b: "def",
          titre: "bivalence exclusive et inclusive",
          t: "La bivalence a deux volets. La bivalence **exclusive** dit qu'aucun *khabar* n'est à la fois vrai et faux. La bivalence **inclusive** dit que tout *khabar* est au moins l'un des deux. Le Menteur met en cause l'un ou l'autre, selon la solution qu'on adopte.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Al-Baghdādī (mort en 1037)", t: "Accepte une exception à l'exclusivité : le Menteur est à la fois vrai et faux. Sa version est particulière : « je suis menteur » peut s'entendre « certains de mes énoncés sont faux »." },
            { titre: "Al-Āmidī (mort en 1233)", t: "Rapporte un débat mu'tazilite d'une génération antérieure (fin du IXᵉ ou début du Xᵉ siècle). Il présente le Menteur sous une forme universelle, « tout ce que je dis est faux », en supposant que c'est le seul énoncé de la personne, comme contre-exemple à la bivalence. Il rejette la solution d'al-Baghdādī parce que les deux contradictoires ne peuvent pas être réunis." },
          ],
        },
        {
          b: "p",
          t: "Le contexte a un autre contre-exemple, sans lien avec le Menteur : les **sujets pluriels**. « Muḥammad et Musaylima sont véridiques » est partiellement vrai (Muḥammad) et partiellement faux (Musaylima). Les mu'tazilites proposent plusieurs solutions : al-Jubbā'ī (la phrase est vraie si tous les sujets s'accordent), Abū Hāshim (la phrase vaut deux phrases, évaluées séparément), ʿAbd al-Jabbār (l'évaluation porte sur le locuteur). On y retrouve la **solution stoïcienne par division** attribuée à Chrysippe : l'expression indéfinie « ce que je dis » renvoie à plusieurs énoncés, la phrase serait vraie pour l'un et fausse pour l'autre. La parenté reste ténue.",
        },
        {
          b: "piege",
          titre: "universel, particulier, singulier",
          t: "Le Menteur d'al-Āmidī est **universel** (« tous mes énoncés sont faux », avec l'hypothèse qu'il n'y en a pas d'autre) ; celui d'al-Baghdādī, **particulier** (« certains de mes énoncés sont faux »). Aucun des deux n'est **singulier** et auto-référentiel (« cette phrase est fausse ») : c'est une idée qu'on rencontrera chez al-Ṭūsī. Les phrases universelles ont besoin du fait de fond « c'est tout ce que je dis », et l'on retrouve la logique du Menteur contingent. On notera aussi que, dans la logique aristotélicienne et arabe, une universelle fausse a un contre-exemple ou un sujet vide.",
        },
      ],
    },
    {
      id: "abhari",
      titre: "Al-Abharī : le Menteur comme sophisme",
      blocs: [
        {
          b: "histoire",
          titre: "Athīr al-Dīn al-Abharī",
          t: "Athīr al-Dīn al-Abharī (mort en 663 de l'hégire, soit 1265) est le logicien du célèbre manuel *Īsāghūjī* (voir le chapitre « Le manṭiq : histoire et place »). Il fait du Menteur un **sophisme** (*mughāliṭa*) autonome, avec un argument et une solution. Ses trois exemples vont du plus contingent au plus pur : un homme dont tous les énoncés passés sont faux et qui dit « chaque phrase que je dis est fausse » ; un homme dans une maison qui dit d'abord une fausseté, puis « tout ce que je dis dans cette maison est faux » ; enfin « tout ce que je dis en ce moment est faux ».",
        },
        {
          b: "p",
          t: "Notons $L$ le Menteur d'Abharī, avec sa clause « c'est la seule phrase dite par moi à ce moment ». Reconstruit par Zarepour (2020), son argument est un raisonnement par cas. Avec $v$ pour « $L$ est vraie » et $f$ pour « $L$ est fausse » :",
        },
        {
          b: "argument",
          premisses: ["v ∨ f", "v → (v ∧ f)", "f → (v ∧ f)"],
          conclusion: "v ∧ f",
          legende: "L'argument d'Abharī : le Menteur est vrai ou faux ; s'il est vrai, il est vrai et faux ; s'il est faux, il est vrai et faux ; donc il est vrai et faux.",
        },
        {
          b: "p",
          t: "Chaque prémisse a sa justification. La première est la bivalence. La deuxième : si $L$ est vraie, alors ce qu'elle dit est le cas, donc elle est fausse. La troisième : si $L$ est fausse, alors ce qu'elle dit n'est pas le cas, donc il y a une phrase vraie parmi celles que dit le locuteur ; la seule est $L$, donc $L$ est vraie. La conclusion est une contradiction.",
        },
        {
          b: "p",
          t: "Abharī refuse de la tirer. Il rejette la troisième prémisse, en proposant une **condition de vérité spéciale** pour le Menteur : sa vérité consiste en la **conjonction** de sa vérité et de sa fausseté. Autrement dit, $v ↔ (v ∧ f)$. Alors, si $L$ est fausse, on a seulement que la conjonction n'a pas lieu, c'est-à-dire $¬(v ∧ f)$, ce qui n'oblige pas à $v$.",
        },
        {
          b: "thm",
          nom: "Lecture de Zarepour (2020)",
          t: [
            "Pour Zarepour, ce qu'Abharī rejette est le **schéma de vérité** dans une de ses directions. Le schéma ordinaire pour une phrase $x$ est $v ↔ x$. Abharī le remplace par $v ↔ (v ∧ x)$ (le schéma noté T*), qui équivaut à $v → x$ : si une phrase est vraie, les choses sont comme elle le dit ; la direction inverse est perdue.",
          ],
          preuve: "De $v ↔ (v ∧ x)$ on tire $v → x$ : si $v$, la conjonction $v ∧ x$ est vraie, donc $x$. Mais on ne tire pas $x → v$ : la valuation $x$ vraie, $v$ fausse satisfait $v ↔ (v ∧ x)$ (les deux membres sont faux). Le Menteur devient « simplement faux » : il signifie une contradiction, comme chez Buridan, et la restriction du schéma est celle de Swyneshed : on garde « vrai ⇒ ainsi », on perd « ainsi ⇒ vrai ».",
        },
        {
          b: "table",
          f: ["v ↔ (v ∧ x)", "v → x", "x → v"],
          colonnes: "finales",
          legende: "Le schéma T* d'Abharī : la première formule est vraie exactement lorsque la deuxième l'est. La troisième, la direction perdue, est fausse sur la ligne $x$ vraie et $v$ fausse, qui satisfait pourtant la première.",
        },
        {
          b: "piege",
          titre: "des lectures qui divergent",
          t: [
            "Alwishah et Sanson (2009) lisent Abharī comme commettant une **faute de portée** : de la négation d'une conjonction $¬(v ∧ f)$ on ne tire pas la négation d'un conjoint. Ils le rapprochent de Bradwardine, en le jugeant « proto-bradwardinien », et notent qu'Abharī rejette peut-être la direction droite-gauche du schéma.",
            "Zarepour (2020) répond que l'enjeu est le schéma de vérité, et que la parenté est avec Buridan et Albert de Saxe, non avec Bradwardine : Abharī n'accepte pas le principe de clôture de la signification. Les historiens ne sont pas d'accord ; ne présente jamais l'une de ces lectures comme un fait.",
            "Un détail de langue : *ʿibāra ʿan* (« consiste en ») dit plus qu'une implication (*lazima*) : il faut lire une équivalence, d'où le biconditionnel.",
          ],
        },
      ],
    },
    {
      id: "tusi",
      titre: "Al-Ṭūsī : l'auto-référence et la correspondance",
      blocs: [
        {
          b: "histoire",
          titre: "Naṣīr al-Dīn al-Ṭūsī (1201-1274)",
          t: "Dans son *Taʿdīl al-miʿyār* (ou *Talkhīṣ*), une critique de l'ouvrage d'Abharī, al-Ṭūsī reprend le sophisme du Menteur et l'analyse autrement. Il est, selon Alwishah et Sanson, le premier auteur de la tradition à proposer le Menteur **singulier auto-référentiel** : « cette phrase est fausse » proprement dit.",
        },
        {
          b: "p",
          t: "Il observe d'abord qu'un énoncé peut, par nature, parler de n'importe quoi, y compris d'un autre énoncé, et pourquoi pas de lui-même. Un énoncé joue alors **deux rôles** : il est énoncé (il est vrai ou faux) et il est sujet d'une prédication (on dit de lui qu'il est faux). Soit $D₁$ qui dit « $D₂$ est faux », et $D₂$ « le chat dort » : la vérité de $D₁$ et la fausseté de $D₂$ vont ensemble, sans problème. Mais si $D₁$ dit « $D₁$ est faux », on a un seul énoncé aux deux rôles.",
        },
        {
          b: "thm",
          nom: "Le verdict d'al-Ṭūsī",
          t: "Le Menteur n'est ni vrai ni faux, non pas parce qu'il est paradoxal, mais parce que le prédicat « vrai » ou « faux » ne s'applique pas à lui.",
          preuve: "La vérité est un accord entre l'énoncé et ce dont il parle, la fausseté un désaccord. Un accord, un désaccord exigent **deux termes distincts**. Une chose n'est pas en accord, ni en désaccord, avec elle-même. Un énoncé qui ne parle que de lui-même n'a donc ni vérité ni fausseté. La faute de l'argument est d'appliquer « vrai » ou « faux » à ce à quoi ils ne s'appliquent pas.",
        },
        {
          b: "p",
          t: "Pour que cette absence de valeur ne devienne pas un retour de la contradiction (« il n'est pas faux, donc ce qu'il dit n'est pas le cas… »), al-Ṭūsī distingue deux sortes de non-existence de la vérité : **ʿadam**, la privation, qui est la fausseté (l'absence de vérité là où elle serait attendue), et **nafī**, la négation simple, qui laisse le Menteur « ni vrai ni faux ». On peut rapprocher cette distinction de celle, moderne, entre une négation privative (qui présuppose que le sujet pouvait avoir la propriété) et une négation simple ; c'est un rapprochement d'interprète, non une thèse du texte.",
        },
        {
          b: "piege",
          titre: "auto-référence n'est pas paradoxe",
          t: "On a objecté à al-Ṭūsī (c'est le point de Dashtakī et Dawānī, plus bas) que des phrases auto-référentielles sont parfaitement vraies ou fausses : « cette phrase comporte cinq mots » est vraie, « cette phrase est un melon » est fausse. Sa solution doit donc dire pourquoi *certaines* phrases auto-référentielles échouent ; on y répond par le contenu du prédicat, non par la forme.",
        },
      ],
    },
    {
      id: "taftazani",
      titre: "Al-Taftāzānī : le cycle et la « racine sourde »",
      blocs: [
        {
          b: "histoire",
          titre: "Sa'd al-Dīn al-Taftāzānī (1322-1390)",
          t: "Dans son commentaire théologique, le *Sharḥ al-maqāṣid*, al-Taftāzānī utilise le Menteur dans une querelle entre ash'arites et mu'tazilites sur la nature du bien et du mal : sont-ils **rationnels** (*ʿaqlī*, intrinsèques) ou fondés sur la **loi révélée** (*sharʿī*) ? Il avance aussi trois nouveautés : le premier **cycle** du Menteur de la tradition arabe, un nom pour le sophisme, *jadhr al-aṣamm*, et une solution qu'il juge lui-même insuffisante.",
        },
        {
          b: "def",
          titre: "le cycle du Menteur différé",
          t: [
            "Deux énoncés, dits à deux moments, chacun étant le seul de son jour : $s₁$ (aujourd'hui) « ce que je dirai demain n'est pas vrai » ; $s₂$ (demain) « ce que j'ai dit hier est vrai ». Aucun des deux ne parle de lui-même ; chacun est innocent seul ; le couple ne l'est pas.",
            "Si $s₁$ est vraie, alors $s₂$ n'est pas vraie, donc ce que $s₂$ dit (que $s₁$ est vraie) est faux, donc $s₁$ n'est pas vraie. Si $s₁$ n'est pas vraie, alors $s₂$ est vraie, donc $s₁$ est vraie.",
          ],
        },
        {
          b: "p",
          t: "Cet exemple a une portée immédiate contre al-Ṭūsī : **interdire l'auto-référence directe ne suffit pas**, puisque $s₁$ et $s₂$ sont deux phrases distinctes. Dawānī s'en servira.",
        },
        {
          b: "p",
          t: "Formellement, avec $a$ = « $s₁$ est vraie » et $b$ = « $s₂$ est vraie », les deux énoncés donnent $a ↔ ¬b$ et $b ↔ a$, d'où $a ↔ ¬a$ : c'est la structure de la carte de Jourdain, vue dans le chapitre « Le Menteur et ses variantes », avec cette différence que les deux phrases sont dites à des moments différents.",
        },
        {
          b: "p",
          t: "Sa solution essaie de distinguer deux rôles de la vérité : être **la condition du jugement** (*ḥālan li-l-ḥukm*, une propriété requise de toute proposition) et être **le jugement** (*ḥukman*, ce qu'on prédique d'un sujet). Une contradiction ne naît que si les deux sont dans le même rôle. L'idée évoque la distinction langage-objet / métalangage, mais sans niveaux indexés. Elle échoue, et les auteurs modernes l'expliquent : dès qu'on abrège $L$ = « $L$ est faux », la distinction syntaxique disparaît. Al-Taftāzānī lui-même conclut qu'on ne peut pas résoudre le sophisme, et avoue l'impuissance.",
        },
        {
          b: "rem",
          titre: "jadhr al-aṣamm",
          t: "Le nom signifie « racine sourde », au sens mathématique de « racine irrationnelle » (les Grecs disaient *alogos*, et al-Khwārizmī parle de grandeur sourde, *aṣamm*). L'analogie : l'irrationnel défait l'idée que toute grandeur est un rapport de deux nombres ; le Menteur défait l'idée que tout énoncé est vrai ou faux. C'est le nom courant du sophisme dans la tradition de Shīrāz. On a aussi prétendu, à tort, que le nom viendrait d'une prétendue surdité du philosophe Ibn Kammūna, auquel on a attribué à tort le paradoxe : cette explication n'est pas fondée.",
        },
        {
          b: "piege",
          titre: "énoncer qu'on mentira n'est pas mentir",
          t: "L'argument éthique d'al-Taftāzānī (la phrase « je mentirai demain » serait à la fois bonne et mauvaise) est défectueux, comme le reconnaissent ses interprètes modernes : énoncer qu'on mentira n'entraîne pas à soi seul qu'on mentira. Seule la vérité de l'énoncé a cette conséquence.",
        },
      ],
    },
    {
      id: "shiraz",
      titre: "La querelle de Shīrāz : Dawānī contre Dashtakī",
      blocs: [
        {
          b: "p",
          t: "À la fin du XVᵉ siècle, à Shīrāz, deux savants rivaux, **Jalāl al-Dīn al-Dawānī** (mort en 1502) et **Ṣadr al-Dīn al-Dashtakī** (mort en 1498), s'opposent violemment, entre autres, sur le Menteur. Les textes qui en rendent compte sont des gloses et des traités courts, que l'on trouve édités aujourd'hui dans un recueil de douze traités sur le Menteur.",
        },
        {
          b: "h",
          t: "L'objection de Dashtakī",
        },
        {
          b: "p",
          t: "Dashtakī reproche à Dawānī de faire de l'auto-référence l'obstacle. (La thèse « l'auto-référence ôte la valeur de vérité » est celle d'al-Ṭūsī et d'al-Ḥillī, que Dawānī rejette lui-même ailleurs.) Il cite des phrases auto-référentielles inoffensives : « ce que je dis aujourd'hui est composé », « ce que je dis aujourd'hui est une chose », « chaque proposition est vraie ou fausse », ou le verset II, 2 (« ce Livre est sans doute »), où « ce » renvoie au Coran ou à la sourate qui contient la phrase. Certaines sont vraies, d'autres (« est un terme simple ») fausses : l'auto-référence seule ne rend donc pas une phrase dépourvue de valeur de vérité.",
        },
        {
          b: "h",
          t: "La solution de Dawānī",
        },
        {
          b: "p",
          t: "Dawānī le reconnaît : l'auto-référence n'est pas la cause. Son critère touche à ce que fait un *khabar*. Un *khabar* **rapporte** (*ḥikāya*) une relation réelle (*nisba wāqiʿiyya*), qui existe indépendamment de l'esprit (*fī nafs al-amr*, ce qui inclut les mathématiques). Pour qu'une phrase ait une valeur de vérité, il faut deux conditions : l'intention de décrire, et que la chose décrite ne soit pas **produite** (*iḥdāth*) par la description. Le dessinateur qui fait une image sans modèle ne peut pas dessiner « faux » ; dessiner une image qui représente cette image même est absurde.",
        },
        {
          b: "cartes",
          items: [
            { titre: "« Cette phrase est composée »", t: "La relation sujet-prédicat existe indépendamment de toute énonciation de la phrase : la phrase la rapporte. Elle est vraie ou fausse." },
            { titre: "« Cette phrase est fausse »", t: "Sa valeur de vérité ne dépend que de la considération de cette valeur même : elle prétend décrire une valeur de vérité mais la produit. Elle est un *khabar* par la forme, non par la matière (le contenu). Elle n'est pas apte à la vérité : elle n'est ni vraie ni fausse parce qu'elle sort du champ du vrai et du faux, non parce qu'elle prendrait une troisième valeur." },
          ],
        },
        {
          b: "p",
          t: "Il applique le même traitement au Véridique (« cette phrase est vraie ») et à la phrase en cycle de trois temps : à 1 h, « ce que je dirai à 2 h est vrai » ; à 2 h, « ce que je dirai à 3 h est vrai » ; à 3 h, « ce que j'ai dit à 1 h est faux ». Elle est **sans fondement** (*intihāʾ*) dans une relation réelle. La notion ressemble à ce que Kripke appellera « fondé » (*grounded*) : c'est un rapprochement moderne, que ni Dawānī ni l'article de référence ne font.",
        },
        {
          b: "table",
          f: ["a ↔ b", "b ↔ c", "c ↔ ¬a"],
          colonnes: "finales",
          legende: "Le cycle de trois temps : $a$, $b$, $c$ pour les trois phrases (1 h, 2 h, 3 h) ; chaque phrase dit la valeur de la suivante, la dernière dit celle de la première en la niant. Un nombre impair de négations : aucune valuation ne satisfait les trois formules.",
        },
        {
          b: "h",
          t: "Ni vrai ni faux, ou hors de la catégorie ?",
        },
        {
          b: "p",
          t: "Dawānī se pose lui-même l'objection du Menteur renforcé : « s'il n'est ni vrai ni faux, alors ce qu'il dit, qu'il n'est pas vrai, est le cas ». Sa réponse : la conclusion « il est faux » ne suit de « ni vrai ni faux » que si la phrase est un *khabar*. Il distingue deux sortes d'oppositions : les **contradictoires**, qui épuisent tout (être pair ou non pair), et les oppositions de **privation et possession** (*ʿadam wa-malaka*), valables seulement pour ce qui est apte (« barbu » et « rasé » ne conviennent pas à un jeune garçon, qui n'est ni l'un ni l'autre). Vrai et faux sont du second type : ils ne s'appliquent qu'à ce qui est apte à la vérité.",
        },
        {
          b: "piege",
          titre: "troisième valeur ou absence de catégorie ?",
          t: "« Ni vrai ni faux » comme troisième valeur (on nie l'exhaustivité de la bivalence) n'est **pas** la thèse de Dawānī. Il dit que le Menteur n'est **pas apte** à la vérité, comme le jeune garçon de l'exemple précédent n'est ni barbu ni rasé. Il compare souvent le Menteur aux performatifs (*inshāʾ*), sans pourtant l'affirmer : d'après l'article de référence, le Menteur n'est alors ni un énoncé ni un performatif. Et l'objection de réapplication (« cette phrase n'est pas apte à la vérité ») appelle, selon l'interprète, la défense que « apte à la vérité » n'est pas un prédicat de valeur de vérité.",
        },
        {
          b: "h",
          t: "Dawānī chez les Moghols",
        },
        {
          b: "p",
          t: "En Inde moghole, deux commentateurs du manuel de logique *Sullam al-ʿulūm* d'al-Bihārī, Qāḍī Mubārak (mort en 1748) et Mullā Mubīn (mort en 1810), préfèrent Dawānī à Mīr Dāmād et à al-Bihārī, mais lui attribuent un autre principe : **la non-identité** (*mughāyara dhātiyya*) du rapport et du rapporté. Tout *khabar* exigerait que ce qui le rend vrai ou faux (*miṣdāq*) soit antérieur au jugement ; le Menteur ne se constitue qu'après le jugement qu'il exprime. C'est donc une interdiction de l'auto-référence au sens strict, que Dawānī, dans ses autres œuvres, a justement refusée. Les Moghols lisent surtout son *Sharḥ al-Tahdhīb*, médiatisé par la glose de Mīr Zāhid al-Harawī (mort en 1689).",
        },
        {
          b: "retenir",
          t: [
            "Dawānī : le Menteur n'est pas apte à la vérité parce qu'il produit ce qu'il prétend rapporter ; l'auto-référence n'est ni nécessaire ni suffisante à ce défaut.",
            "La version moghole est plus simple, et plus fragile : elle interdit toute auto-référence stricte, ce que « cette phrase est composée » réfute.",
            "Le principe d'identification des énoncés peut sembler *ad hoc* : c'est la limite reconnue par les commentateurs.",
          ],
        },
      ],
    },
    {
      id: "bilan",
      titre: "Comparer les solutions",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Contradiction acceptée", t: "Al-Baghdādī (le Menteur est vrai et faux), et, avec réserve, al-Taftāzānī dans le domaine sémantique. Parenté avec le dialethéisme de Priest." },
            { titre: "Absence de valeur (aptitude)", t: "Al-Ṭūsī, al-Ḥillī, al-Jurjānī (l'auto-référence ôte l'aptitude à la vérité) ; Dawānī, qui change la cause (production du contenu, non référence)." },
            { titre: "Le Menteur est simplement faux", t: "Bradwardine (par la clôture de la signification), Buridan et Swyneshed (par un schéma de vérité restreint) ; Abharī dans la lecture de Zarepour. Le Menteur signifie une contradiction, ou est faux bien que les choses soient comme il le dit." },
            { titre: "Aveu d'impuissance", t: "Al-Taftāzānī, qui conclut qu'on ne peut pas juger sans incohérence." },
          ],
        },
        {
          b: "p",
          t: "La grille correspond à celle des solutions modernes (Tarski, Kripke, Priest) et au tableau du chapitre précédent. Elle n'établit aucune influence. Elle montre surtout que ces auteurs, du XIVᵉ au XVᵉ siècle, ont compris deux leçons durables : que le paradoxe survit à une interdiction grammaticale de l'auto-référence (cycles), et qu'une solution par trou de vérité doit affronter le Menteur renforcé.",
        },
        {
          b: "retenir",
          t: [
            "Trois traditions indépendantes ; pas de filiation démontrée entre les latines et les arabes.",
            "Kalām : le Menteur teste la bivalence. Abharī : un sophisme dont la solution touche le schéma de vérité. Ṭūsī : l'auto-référence. Taftāzānī : les cycles. Dawānī : l'aptitude à la vérité.",
            "Toujours citer la source et signaler quand les interprètes divergent (Abharī).",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "t01", niveau: 1, notions: ["trois"], type: "vraifaux",
      affirmation: "Les historiens ont démontré que les insolubilia latins sont directement inspirés du Menteur arabe.",
      juste: false,
      pourquoi: "Faux. Les trois traditions (grecque, latine, arabe) paraissent indépendantes ; aucune filiation n'est démontrée.",
    },
    {
      id: "t02", niveau: 1, notions: ["insolubilia"], type: "qcm",
      question: "Que sont les insolubilia ?",
      options: [
        { t: "Les phrases (comme le Menteur) dont la preuve de la vérité ou de la fausseté mène à une contradiction.", juste: true, pourquoi: "C'est le sens du mot dans la logique latine médiévale." },
        { t: "Des syllogismes invalides.", pourquoi: "Ce n'est pas le sens du mot." },
        { t: "Des nombres irrationnels.", pourquoi: "Aucun rapport (même si « racine sourde » joue sur une analogie dans la tradition arabe)." },
        { t: "Des questions sans réponse en théologie.", pourquoi: "Trop vague : il s'agit de phrases paradoxales précises." },
      ],
    },
    {
      id: "t03", niveau: 1, notions: ["kalam"], type: "qcm",
      question: "Dans le kalām, le Menteur sert d'abord à discuter...",
      options: [
        { t: "De la définition du khabar (l'énoncé déclaratif : ce qui est vrai ou faux).", juste: true, pourquoi: "C'est le cadre des premiers textes (al-Baghdādī, al-Āmidī)." },
        { t: "Des catégories d'Aristote.", pourquoi: "Ce n'est pas le contexte." },
        { t: "Des modes du syllogisme.", pourquoi: "Ce n'est pas le contexte." },
        { t: "Du calcul des fractions.", pourquoi: "Aucun rapport." },
      ],
    },
    {
      id: "t04", niveau: 1, notions: ["kalam"], type: "vraifaux",
      affirmation: "Al-Baghdādī accepte que le Menteur soit à la fois vrai et faux.",
      juste: true,
      pourquoi: "Vrai : il admet une exception à la bivalence exclusive. Al-Āmidī refuse cette exception.",
    },
    {
      id: "t05", niveau: 1, notions: ["dawani"], type: "qcm",
      question: "Pour Dawānī, un khabar est essentiellement...",
      options: [
        { t: "Le rapport (ḥikāya) d'une relation réelle, qui existe indépendamment de l'esprit.", juste: true, pourquoi: "C'est le principe central de sa solution." },
        { t: "Une phrase qui contient un verbe.", pourquoi: "Critère grammatical, non le sien." },
        { t: "Une phrase qui parle d'elle-même.", pourquoi: "L'auto-référence n'est justement pas son critère." },
        { t: "Une phrase prononcée dans une mosquée.", pourquoi: "Aucun rapport." },
      ],
    },
    {
      id: "t06", niveau: 2, notions: ["bradwardine"], type: "qcm",
      question: "Pour Bradwardine, pourquoi le Menteur est-il faux ?",
      options: [
        { t: "Parce qu'il signifie tout ce qui suit de ce qu'il dit, donc sa propre vérité et sa propre fausseté : une contradiction.", juste: true, pourquoi: "Clôture de la signification, et une proposition vraie ne signifie que ce qui est." },
        { t: "Parce qu'il est ni vrai ni faux.", pourquoi: "Ce n'est pas sa solution : le Menteur est faux." },
        { t: "Parce qu'il appartient à un autre niveau de langage.", pourquoi: "Cette hiérarchie est celle de Tarski." },
        { t: "Parce qu'il est écrit en latin.", pourquoi: "Sans rapport." },
      ],
    },
    {
      id: "t07", niveau: 2, notions: ["buridan"], type: "qcm",
      question: "Quelle idée est caractéristique de Buridan ?",
      options: [
        { t: "Toute proposition implique virtuellement sa propre vérité.", juste: true, pourquoi: "Le Menteur implique ainsi sa vérité et sa fausseté ; il est faux." },
        { t: "Le Menteur est vrai et faux.", pourquoi: "C'est la position dialethéiste, non la sienne." },
        { t: "Le Menteur ne dit rien.", pourquoi: "C'est la position des cassantes." },
        { t: "Il faut interdire le mot « faux ».", pourquoi: "Ce n'est pas sa solution." },
      ],
    },
    {
      id: "t08", niveau: 2, notions: ["swyneshed"], type: "vraifaux",
      affirmation: "Pour Swyneshed, le Menteur est faux, même si les choses sont comme il le dit.",
      juste: true,
      pourquoi: "Vrai : il rompt avec l'idée qu'une proposition est vraie dès que les choses sont comme elle le signifie.",
    },
    {
      id: "t09", niveau: 2, notions: ["insolubilia"], type: "qcm",
      question: "Que disent les « restringentes » ?",
      options: [
        { t: "Un terme ne peut pas s'appliquer à la phrase qui le contient.", juste: true, pourquoi: "C'est une interdiction d'auto-application, ancêtre de la hiérarchie." },
        { t: "Le Menteur ne dit rien.", pourquoi: "C'est la thèse des cassantes." },
        { t: "Le Menteur est faux.", pourquoi: "C'est la solution de Bradwardine, Buridan, Swyneshed." },
        { t: "Le Menteur est vrai.", pourquoi: "Aucune de ces écoles ne dit cela." },
      ],
    },
    {
      id: "t10", niveau: 2, notions: ["abhari"], type: "validite",
      premisses: ["v ∨ f", "v → (v ∧ f)", "f → (v ∧ f)"], conclusion: "v ∧ f",
      consigne: "L'argument d'Abharī est-il valide en logique classique ?",
      explication: "Valide : raisonnement par cas. Abharī ne conteste pas la validité mais une prémisse (la troisième).",
    },
    {
      id: "t11", niveau: 2, notions: ["abhari"], type: "validite",
      premisses: ["v ∨ f", "v → (v ∧ f)"], conclusion: "v ∧ f",
      consigne: "Sans la troisième prémisse (« si $L$ est fausse, alors elle est vraie et fausse »), la conclusion d'Abharī suit-elle encore ?",
      explication: "Non : $f$ vrai et $v$ faux satisfait les prémisses sans la conclusion. C'est pourquoi Abharī vise la troisième prémisse.",
    },
    {
      id: "t31", niveau: 3, notions: ["bradwardine", "buridan"], type: "vraifaux",
      affirmation: "Bradwardine et Buridan s'accordent à tenir le Menteur pour faux, parce que, chez l'un comme chez l'autre, il signifie ou implique une contradiction.",
      juste: true,
      pourquoi: "Vrai. Bradwardine : il signifie sa vérité et sa fausseté. Buridan : il implique sa fausseté (ce qu'il dit) et sa vérité (ce que toute proposition implique). Les mécanismes diffèrent, le verdict est le même.",
    },
    {
      id: "t12", niveau: 3, notions: ["abhari"], type: "validite",
      premisses: ["v ↔ (v ∧ x)"], conclusion: "v → x",
      consigne: "Le schéma T* d'Abharī (dans la lecture de Zarepour) donne-t-il « si la phrase est vraie, alors les choses sont comme elle le dit » ?",
      explication: "Valide : si $v$, la conjonction $v ∧ x$ est vraie, donc $x$.",
    },
    {
      id: "t13", niveau: 3, notions: ["abhari"], type: "validite",
      premisses: ["v ↔ (v ∧ x)"], conclusion: "x → v",
      consigne: "Le même schéma donne-t-il la direction inverse : « si les choses sont comme la phrase le dit, alors elle est vraie » ?",
      explication: "Non : $x$ vrai et $v$ faux satisfait le schéma. C'est exactement la direction que le schéma perd, et par laquelle le Menteur échappe à l'argument « faux donc vrai ».",
    },
    {
      id: "t14", niveau: 3, notions: ["abhari"], type: "vraifaux",
      affirmation: "Les historiens s'accordent à dire qu'Abharī commet une faute de portée sur la négation d'une conjonction.",
      juste: false,
      pourquoi: "Faux. C'est la lecture d'Alwishah et Sanson (2009) ; Zarepour (2020) la conteste : l'enjeu serait le schéma de vérité. Il faut présenter les deux.",
    },
    {
      id: "t15", niveau: 3, notions: ["tusi"], type: "qcm",
      question: "Pourquoi, selon al-Ṭūsī, le Menteur n'est-il ni vrai ni faux ?",
      options: [
        { t: "Parce que la vérité est un accord entre deux termes distincts : un énoncé ne peut être en accord ni en désaccord avec lui-même.", juste: true, pourquoi: "C'est son argument par la correspondance." },
        { t: "Parce que la phrase est trop longue.", pourquoi: "Aucun rapport." },
        { t: "Parce que le tiers exclu est faux.", pourquoi: "Il ne rejette pas le tiers exclu en général, mais l'application de « vrai » à cette phrase." },
        { t: "Parce que la phrase est à la fois vraie et fausse.", pourquoi: "Cela contredit son verdict." },
      ],
    },
    {
      id: "t16", niveau: 3, notions: ["tusi"], type: "qcm",
      question: "Que distingue al-Ṭūsī entre ʿadam et nafī ?",
      options: [
        { t: "La privation (ʿadam : la fausseté) et la négation simple (nafī : l'absence de vérité sans fausseté).", juste: true, pourquoi: "Cela lui permet de dire que le Menteur n'est pas faux sans qu'il soit vrai." },
        { t: "Le nom et le verbe.", pourquoi: "Distinction grammaticale sans rapport." },
        { t: "Le sujet et le prédicat.", pourquoi: "Ce n'est pas cette distinction." },
        { t: "La logique et la rhétorique.", pourquoi: "Sans rapport." },
      ],
    },
    {
      id: "t17", niveau: 3, notions: ["taftazani"], type: "qcm",
      question: "Dans le cycle d'al-Taftāzānī ($s₁$ : « ce que je dirai demain n'est pas vrai » ; $s₂$ : « ce que j'ai dit hier est vrai »), supposons $s₁$ vraie. Que s'ensuit-il ?",
      options: [
        { t: "$s₂$ n'est pas vraie, donc ce qu'elle dit (que $s₁$ est vraie) n'est pas le cas : $s₁$ n'est pas vraie, contradiction.", juste: true, pourquoi: "Si $s₁$ est vraie, ce qu'elle dit est le cas : $s₂$ n'est pas vraie. Mais $s₂$ dit que $s₁$ est vraie : n'étant pas vraie, elle se trompe, donc $s₁$ n'est pas vraie." },
        { t: "$s₂$ est vraie, donc $s₁$ est vraie : tout est cohérent.", pourquoi: "Si $s₁$ est vraie, $s₂$ n'est pas vraie : $s₁$ le dit." },
        { t: "$s₂$ n'a aucune valeur, car elle ne parle pas d'elle-même.", pourquoi: "Elle parle de $s₁$, phrase bien distincte : c'est précisément l'intérêt du cycle." },
        { t: "$s₁$ est fausse parce qu'elle contient une négation.", pourquoi: "La négation ne suffit pas à rendre une phrase fausse." },
      ],
    },
    {
      id: "t18", niveau: 3, notions: ["taftazani"], type: "vraifaux",
      affirmation: "Le cycle d'al-Taftāzānī montre qu'interdire les phrases qui parlent d'elles-mêmes ne suffit pas.",
      juste: true,
      pourquoi: "Vrai : $s₁$ et $s₂$ sont deux phrases distinctes dont aucune ne se désigne, et le couple est paradoxal.",
    },
    {
      id: "t19", niveau: 3, notions: ["taftazani"], type: "qcm",
      question: "Que signifie jadhr al-aṣamm ?",
      options: [
        { t: "« La racine sourde », c'est-à-dire irrationnelle : le nom du sophisme du Menteur.", juste: true, pourquoi: "L'analogie est avec l'irrationnel, qui défait l'idée que toute grandeur est un rapport." },
        { t: "« Le grand menteur ».", pourquoi: "Traduction inventée." },
        { t: "« La preuve par l'absurde ».", pourquoi: "Ce n'est pas le sens du terme." },
        { t: "« Le syllogisme caché ».", pourquoi: "Ce n'est pas le sens du terme." },
      ],
    },
    {
      id: "t20", niveau: 3, notions: ["dawani", "shiraz"], type: "qcm",
      question: "Quel est l'argument de Dashtakī contre une solution qui interdit l'auto-référence ?",
      options: [
        { t: "Des phrases auto-référentielles comme « ce que je dis aujourd'hui est composé » sont vraies ou fausses sans difficulté.", juste: true, pourquoi: "Donc l'auto-référence n'est pas, à elle seule, la cause." },
        { t: "Le Menteur est écrit en arabe.", pourquoi: "Sans rapport." },
        { t: "Le Menteur est trop court.", pourquoi: "Sans rapport." },
        { t: "Toutes les phrases auto-référentielles sont fausses.", pourquoi: "C'est le contraire de son objection." },
      ],
    },
    {
      id: "t21", niveau: 3, notions: ["dawani"], type: "statut",
      formule: "(a ↔ b) ∧ (b ↔ c) ∧ (c ↔ ¬a)",
      consigne: "Le cycle de trois temps de Dawānī : à 1 h « la phrase de 2 h est vraie », à 2 h « la phrase de 3 h est vraie », à 3 h « la phrase de 1 h est fausse ». Statut de la conjonction ?",
      explication: "Contradiction : de $a ↔ b$, $b ↔ c$, on tire $a ↔ c$, puis avec $c ↔ ¬a$, $a ↔ ¬a$.",
    },
    {
      id: "t22", niveau: 3, notions: ["dawani", "shiraz"], type: "formaliser",
      phrase: "La phrase de 1 h dit que celle de 2 h est vraie, celle de 2 h dit que celle de 3 h est fausse, et celle de 3 h dit que celle de 1 h est fausse.",
      dictionnaire: { a: "la phrase de 1 h est vraie", b: "la phrase de 2 h est vraie", c: "la phrase de 3 h est vraie" },
      attendue: "(a ↔ b) ∧ (b ↔ ¬c) ∧ (c ↔ ¬a)",
      explication: "Ce cycle contient deux négations (un nombre pair) : il est cohérent, par exemple avec $a$ et $b$ vraies et $c$ fausse. Le cycle de Dawānī, avec une seule négation, ne l'est pas.",
    },
    {
      id: "t30", niveau: 3, notions: ["kalam", "trois"], type: "qcm",
      question: "Que reproche al-Āmidī à la solution d'al-Baghdādī (le Menteur serait vrai et faux) ?",
      options: [
        { t: "Les deux contradictoires ne peuvent pas être réunis.", juste: true, pourquoi: "Il maintient la bivalence exclusive ; il présente donc le Menteur comme contre-exemple à la bivalence." },
        { t: "Qu'elle est trop compliquée.", pourquoi: "Il ne dit pas cela." },
        { t: "Qu'elle vient des Grecs.", pourquoi: "Aucun reproche d'origine." },
        { t: "Qu'elle viole la grammaire arabe.", pourquoi: "Aucun rapport." },
      ],
    },
    {
      id: "t23", niveau: 4, notions: ["dawani"], type: "qcm",
      question: "Pourquoi, pour Dawānī, « ni vrai ni faux » n'entraîne-t-il pas que le Menteur renforcé soit vrai ?",
      options: [
        { t: "Parce que vrai et faux sont opposés par privation : ils ne valent que pour ce qui est apte à la vérité, et le Menteur n'est pas un khabar.", juste: true, pourquoi: "Nier « vrai » d'un non-khabar ne donne pas « faux » ni « vrai »." },
        { t: "Parce que le Menteur est vrai.", pourquoi: "Il le déclare non apte." },
        { t: "Parce que la logique classique est fausse.", pourquoi: "Il ne le dit pas." },
        { t: "Parce que le Menteur renforcé est écrit autrement.", pourquoi: "La difficulté est de fond." },
      ],
    },
    {
      id: "t24", niveau: 4, notions: ["dawani", "bilan"], type: "vraifaux",
      affirmation: "Pour Dawānī, « ni vrai ni faux » désigne une troisième valeur de vérité.",
      juste: false,
      pourquoi: "Faux. Il dit que le Menteur est hors du champ de la vérité (non apte), non qu'il possède une valeur intermédiaire. La confusion entre trou de vérité et non-aptitude est fréquente.",
    },
    {
      id: "t25", niveau: 4, notions: ["shiraz"], type: "qcm",
      question: "Qu'ajoutent les commentateurs moghols (Qāḍī Mubārak, Mullā Mubīn) à Dawānī ?",
      options: [
        { t: "Un principe de non-identité du rapport et du rapporté, qui exclut toute auto-référence stricte.", juste: true, pourquoi: "Ils s'éloignent des autres œuvres de Dawānī, qui admettait des auto-références inoffensives." },
        { t: "Une preuve que le Menteur est vrai.", pourquoi: "Non." },
        { t: "Le premier cycle du Menteur.", pourquoi: "Le cycle est dû à al-Taftāzānī." },
        { t: "Une hiérarchie de langages.", pourquoi: "C'est Tarski, ou les restringentes." },
      ],
    },
    {
      id: "t26", niveau: 4, notions: ["bilan"], type: "qcm",
      question: "Quels auteurs tiennent le Menteur pour simplement faux (ni vrai et faux, ni dépourvu de valeur) ?",
      options: [
        { t: "Bradwardine, Buridan, Swyneshed, et Abharī dans la lecture de Zarepour.", juste: true, pourquoi: "Dans chaque cas le Menteur signifie une contradiction, ou est faux bien que les choses soient comme il le dit." },
        { t: "Al-Baghdādī.", pourquoi: "Il accepte que le Menteur soit vrai et faux." },
        { t: "Al-Ṭūsī.", pourquoi: "Il y voit une absence de valeur." },
        { t: "Dashtakī.", pourquoi: "Il est un contradicteur de Dawānī." },
      ],
    },
    {
      id: "t27", niveau: 4, notions: ["swyneshed", "bilan"], type: "qcm",
      question: "Quelle moitié du schéma de vérité Swyneshed sacrifie-t-il en tenant le Menteur pour faux ?",
      options: [
        { t: "« Si les choses sont comme la phrase le dit, alors elle est vraie. »", juste: true, pourquoi: "Pour le Menteur, les choses sont comme il le dit (il n'est pas vrai), et pourtant il est faux." },
        { t: "« Si la phrase est vraie, alors les choses sont comme elle le dit. »", pourquoi: "C'est la moitié qu'il conserve." },
        { t: "Les deux moitiés.", pourquoi: "Il n'en perd qu'une." },
        { t: "Aucune : il sacrifie la bivalence.", pourquoi: "Le Menteur reste bel et bien faux : la bivalence est maintenue." },
      ],
    },
    {
      id: "t28", niveau: 5, notions: ["trois", "bilan"], type: "vraifaux",
      affirmation: "On peut dire qu'al-Ṭūsī « anticipe la hiérarchie de Tarski ».",
      juste: false,
      pourquoi: "Faux : c'est trop fort. Ṭūsī n'a ni niveaux de langage ni prédicat de vérité défini : il a une solution par absence de valeur, fondée sur la correspondance. Il ne faut pas projeter Tarski sur lui.",
    },
    {
      id: "t29", niveau: 5, notions: ["abhari", "bilan"], type: "qcm",
      question: "Pourquoi la lecture de Zarepour d'Abharī le rapproche-t-elle de Buridan plutôt que de Bradwardine ?",
      options: [
        { t: "Parce qu'Abharī n'accepte pas le principe de clôture de la signification de Bradwardine, mais restreint le schéma de vérité comme Buridan.", juste: true, pourquoi: "T* garde la direction « vrai ⇒ ainsi » et perd l'inverse." },
        { t: "Parce qu'Abharī a lu Buridan.", pourquoi: "Aucune filiation n'est démontrée." },
        { t: "Parce qu'ils sont de la même année.", pourquoi: "Faux : Abharī vit au XIIIᵉ siècle." },
        { t: "Parce que Buridan a écrit en arabe.", pourquoi: "Faux." },
      ],
    },
  ],
};
