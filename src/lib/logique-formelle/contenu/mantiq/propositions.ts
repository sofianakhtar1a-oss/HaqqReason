import type { Chapitre } from "../types";

export const propositions: Chapitre = {
  id: "propositions",
  titre: "Les propositions",
  resume: "Catégoriques et conditionnelles, conjonctives et disjonctives, quantité et qualité.",
  notions: [
    { id: "qadiyya", nom: "La proposition (qaḍiyya) : vraie ou fausse en elle-même" },
    { id: "parties", nom: "Sujet, prédicat, copule ; antécédent et conséquent" },
    { id: "division", nom: "Catégoriques (ḥamliyya) et conditionnelles (sharṭiyya)" },
    { id: "qualite", nom: "La qualité : affirmative (mūjiba) et négative (sāliba)" },
    { id: "quantite", nom: "La quantité : singulière, naturelle, universelle, particulière, indéfinie" },
    { id: "formes", nom: "Les quatre formes et leur correspondance avec A, E, I, O" },
    { id: "existence", nom: "L'existence du sujet : lectures externe, essentielle, mentale" },
    { id: "terme-negatif", nom: "Le terme négatif (maʿdūla) et la copule négative" },
    { id: "conjonctive", nom: "La conditionnelle conjonctive (muttaṣila) : implicative et coïncidente" },
    { id: "quantite-cond", nom: "Les quantificateurs des conditionnelles" },
    { id: "disjonctive", nom: "La conditionnelle disjonctive (munfaṣila)" },
    { id: "trois-disjonctions", nom: "Les trois disjonctions : vraie, exclusion de la réunion, exclusion du manque" },
    { id: "lecture-moderne", nom: "Lire les propositions en logique moderne" },
    { id: "sur-arabes", nom: "Les mots arabes des quantificateurs : kull, baʿḍ, lā shayʾ, laysa baʿḍ" },
  ],
  sections: [
    {
      id: "qadiyya",
      titre: "La proposition (qaḍiyya)",
      blocs: [
        {
          b: "p",
          t: "Après les concepts, le manṭiq passe aux jugements. Un jugement s'exprime par un énoncé, que la tradition appelle **proposition**. C'est la brique de tout raisonnement : une prémisse, une conclusion, une thèse à prouver sont des propositions.",
        },
        {
          b: "def",
          titre: "proposition (qaḍiyya)",
          t: [
            "La **proposition** (qaḍiyya) est un énoncé dont on peut dire, **en lui-même**, qu'il est vrai (ṣādiq) ou faux (kādhib).",
            "Elle correspond au composé complet déclaratif (khabar) du chapitre « Concept et jugement » ; les énoncés non déclaratifs (ordre, défense, question, souhait, appel, énoncé performatif comme « je te vends cette maison ») ne sont pas des propositions : ils n'affirment rien.",
          ],
        },
        {
          b: "p",
          t: "L'expression « en lui-même » compte. D'une part, être une proposition ne dépend pas de la personne qui parle : un énoncé reste une proposition qu'il soit dit par un savant ou par un enfant. D'autre part, elle ne dépend pas de la facilité à voir sa valeur : « neuf est pair » est une proposition fausse, « tout nombre pair est divisible par deux » est une proposition vraie, et tous deux répondent à la définition.",
        },
        {
          b: "rem",
          t: "Lorsque le logicien dit qu'un énoncé est susceptible d'être vrai ou faux, il considère la **forme déclarative** de l'énoncé, non l'autorité de celui qui l'énonce. Cela n'ôte rien à la certitude que les croyants attachent à la Parole révélée : le statut de chaque source de savoir relève d'une autre question, celle de la certitude des prémisses, qu'on retrouvera au chapitre sur les cinq arts.",
        },
        {
          b: "piege",
          titre: "une proposition n'est pas une phrase",
          t: "« Zayd est debout » et « Zaydun qāʾim » sont deux phrases de deux langues, mais une seule proposition : le jugement qu'elles expriment. À l'inverse, « Il pleut » dit en deux lieux ou en deux temps différents exprime deux propositions. On raisonne sur le jugement, non sur sa tournure.",
        },
      ],
    },
    {
      id: "familles",
      titre: "Catégoriques et conditionnelles",
      blocs: [
        {
          b: "p",
          t: "On divise d'abord les propositions selon leur structure interne : certaines attribuent un prédicat à un sujet, d'autres relient deux propositions.",
        },
        {
          b: "def",
          titre: "catégorique (ḥamliyya)",
          t: [
            "La proposition **catégorique** (ḥamliyya), aussi dite **attributive**, affirme ou nie un **prédicat** d'un **sujet** : « Tout homme est mortel », « Zayd n'est pas écrivain ».",
            "Ses parties sont le **sujet** (mawḍūʿ) ce dont on juge, le **prédicat** (maḥmūl) ce qu'on en dit, et le lien qui les rattache, la **copule** (rābiṭa), que l'arabe laisse souvent implicite (phrase nominale) ou rend par le pronom « lui » (huwa).",
          ],
        },
        {
          b: "def",
          titre: "conditionnelle (sharṭiyya)",
          t: "La proposition **conditionnelle** (sharṭiyya) relie deux propositions (ou deux énoncés équivalents) par une **condition** ou par une **alternative** : « Si le soleil est levé, il fait jour », « Ce nombre est pair ou impair ». Ses parties sont l'**antécédent** (muqaddam) et le **conséquent** (tālī).",
        },
        {
          b: "p",
          t: "Un test simple les distingue : on retire la particule de liaison (« si », « ou ») et l'on voit si l'on obtient **deux propositions indépendantes**. « Si le soleil est levé, il fait jour » donne « le soleil est levé » et « il fait jour » : conditionnelle. « Zayd, son père est debout » donne un sujet simple (« Zayd ») et une proposition (« son père est debout »), qui ne se résout pas en deux propositions autonomes : catégorique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Catégorique", t: "« Tout homme est mortel. » Un sujet, un prédicat." },
            { titre: "Conditionnelle conjonctive (muttaṣila)", t: "« Chaque fois que le soleil est levé, il fait jour. » Un lien de dépendance entre deux propositions." },
            { titre: "Conditionnelle disjonctive (munfaṣila)", t: "« Un nombre entier est pair ou impair. » Une incompatibilité entre deux propositions." },
          ],
        },
        {
          b: "rem",
          titre: "deux façons de prédiquer",
          t: "Les manuels notent deux façons d'attacher un prédicat à son sujet. La prédication **par coexistence** (ḥaml bi-l-muwāṭaʾa) dit directement ce que le sujet est (« ʿAmr est médecin »). La prédication **par dérivation** (ḥaml bi-l-ishtiqāq) passe par un mot de rapport (« dans », « possesseur de », « pour ») : « Zayd est dans la maison » veut dire que Zayd est ce qui se trouve dans la maison. Dans les deux cas, le jugement pose que deux concepts distincts désignent un seul et même être (*huwa huwa*, « il est lui »).",
        },
      ],
    },
    {
      id: "quantite-qualite",
      titre: "Qualité, quantité et les quatre formes",
      blocs: [
        {
          b: "def",
          titre: "qualité",
          t: "La **qualité** (kayf) d'une proposition est son caractère affirmatif ou négatif. Elle est **affirmative** (mūjiba) quand elle attribue le prédicat au sujet (« Zayd est écrivain »), **négative** (sāliba) quand elle le lui retire (« Zayd n'est pas écrivain »).",
        },
        {
          b: "def",
          titre: "quantité",
          t: "La **quantité** (kamm) d'une catégorique dit sur combien d'individus du sujet porte le jugement. On distingue :",
        },
        {
          b: "cartes",
          items: [
            { titre: "Singulière (shakhṣiyya)", t: "Le sujet est un individu : « Zayd est écrivain »." },
            { titre: "Naturelle (ṭabʿiyya)", t: "Le jugement porte sur la nature même du sujet : « L'homme est une espèce »." },
            { titre: "Universelle (kulliyya)", t: "Elle porte sur **chacun** des individus du sujet : « Tout homme est mortel »." },
            { titre: "Particulière (juzʾiyya)", t: "Elle porte sur **au moins un** individu : « Quelque homme est savant »." },
            { titre: "Indéfinie (muhmala)", t: "Le sujet est universel, mais sans mot de quantité : « L'homme est en perdition »." },
          ],
        },
        {
          b: "p",
          t: "Les quatre dernières, une fois croisées avec la qualité, donnent **huit propositions** : singulière, universelle, particulière et indéfinie, chacune affirmative ou négative. La naturelle se traite à part, car elle ne parle pas des individus.",
        },
        {
          b: "p",
          t: "Le mot qui indique la quantité s'appelle le **quantificateur** (sūr, « le rempart », car il enclôt le sujet). Les plus courants sont les suivants.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Universelle affirmative", t: "« tout », « chaque », « tous les »." },
            { titre: "Universelle négative", t: "« aucun », « nul », « pas un seul »." },
            { titre: "Particulière affirmative", t: "« quelque », « certains », « il existe »." },
            { titre: "Particulière négative", t: "« quelque… n'est pas », « pas tous », « certains ne… pas »." },
          ],
        },
        {
          b: "p",
          t: "Les manuels arabes classiques donnent aussi ces quantificateurs (sūr) par des mots précis, qu'on retrouve dans les exemples : pour l'universelle affirmative, **kull** (« tout ») ou **jamīʿ** (« l'ensemble de ») ; pour l'universelle négative, **lā shayʾ** (« rien ») ou **lā aḥad** (« personne ») ; pour la particulière affirmative, **baʿḍ** (« une partie de », « quelque ») ; pour la particulière négative, **laysa baʿḍ** (« quelque… n'est pas ») ou **laysa kull** (« pas tout »)."
        },
        {
          b: "piege",
          titre: "« laysa kull » n'est pas un universel négatif",
          t: "Placer la négation devant « tout » (laysa kull, « pas tout ») ne donne pas « aucun » : « Pas tout homme est écrivain » est la particulière négative O, la contradictoire de « Tout homme est écrivain ». L'universelle négative E se dit avec lā shayʾ : « Aucun homme n'est pierre »."
        },
        {
          b: "p",
          t: "Les quatre propositions **quantifiées** (maḥṣūra) sont les quatre formes classiques de la syllogistique d'Aristote, dont les lettres viennent des mots latins *affirmo* (A, I) et *nego* (E, O). Ces lettres sont une convention latine, que les manuels arabes classiques n'emploient pas pour nommer les formes : ils parlent de mūjiba kulliyya, sāliba kulliyya, mūjiba juzʾiyya et sāliba juzʾiyya, et notent volontiers les termes par des lettres de l'alphabet (alif, bāʾ, jīm). Voici leur correspondance, avec la lecture en logique des prédicats : $S$ est le sujet, $P$ le prédicat.",
        },
        {
          b: "cartes",
          items: [
            { titre: "A : universelle affirmative (mūjiba kulliyya)", t: "« Tout S est P. » En logique des prédicats : $∀x(Sx → Px)$." },
            { titre: "E : universelle négative (sāliba kulliyya)", t: "« Aucun S n'est P. » En logique des prédicats : $∀x(Sx → ¬Px)$." },
            { titre: "I : particulière affirmative (mūjiba juzʾiyya)", t: "« Quelque S est P. » En logique des prédicats : $∃x(Sx ∧ Px)$." },
            { titre: "O : particulière négative (sāliba juzʾiyya)", t: "« Quelque S n'est pas P. » En logique des prédicats : $∃x(Sx ∧ ¬Px)$." },
          ],
        },
        {
          b: "piege",
          titre: "« quelque » veut dire « au moins un »",
          t: "Dans la logique arabe comme chez Aristote, « quelque homme est savant » ne dit pas que tous ne le sont pas : elle est vraie même si tous le sont. Le sens courant, « certains mais pas tous », n'est pas celui de la particulière logique. Cela explique pourquoi « tout A est B » entraîne « quelque A est B » (si l'on suppose qu'il y a des A).",
        },
        {
          b: "rem",
          titre: "la modalité",
          t: "Une proposition complète a un quatrième élément à côté du sujet, du prédicat et du rapport : la **modalité** (jiha), qui dit si le rapport tient nécessairement, toujours, de fait ou possiblement. Quand elle n'est pas dite, on traite la proposition comme **absolue** ; les propositions modales (muwajjahāt) font l'objet du chapitre « Les propositions modales ». Les trois mots de base de ces modalités sont ḍarūra (« nécessité »), dawām (« permanence », « toujours ») et imkān (« possibilité »).",
        },
        {
          b: "h",
          t: "Le singulier et l'indéfini dans les raisonnements",
        },
        {
          b: "p",
          t: "Pour raisonner, il faut donner une quantité à chaque proposition. Par convention, la **singulière** est traitée comme une universelle : « Zayd est écrivain » porte sur la totalité de ce dont on parle, qui est Zayd tout entier. L'**indéfinie** est traitée comme une particulière : faute d'indication, on retient la quantité minimale. Quand on ne peut pas décider, c'est le contexte qui parle.",
        },
        {
          b: "ex",
          titre: "une indéfinie coranique",
          t: [
            "إِنَّ الْإِنسَانَ لَفِي خُسْرٍ (sourate al-ʿAṣr, 103:2) : « Certes, l'homme est en perdition. » Le sujet « l'homme » n'a pas de quantificateur : c'est une indéfinie.",
            "Le verset suivant ajoute إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ (sourate al-ʿAṣr, 103:3) : « sauf ceux qui ont cru et accompli de bonnes œuvres ». Or une exception ne se conçoit que sur un énoncé qui vaut pour l'ensemble : le contexte oriente ici vers une lecture générale. La forme seule ne dit donc pas la quantité d'une indéfinie : c'est le contexte qui la détermine.",
          ],
        },
      ],
    },
    {
      id: "existence",
      titre: "Le sujet existe-t-il ? Les lectures et les termes négatifs",
      blocs: [
        {
          b: "p",
          t: "« Tout phénix est un oiseau » est-elle vraie, alors qu'il n'existe aucun phénix ? Tout dépend de ce que l'on entend par « tout phénix ». L'analyse remonte à Ibn Sīnā, qui distingue l'existence dans les choses et l'existence pensée du sujet ; ses successeurs, d'al-Khūnajī à al-Kātibī, l'ont fixée en trois lectures que les manuels reprennent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Lecture externe (khārijiyya)", t: "Le jugement porte sur les individus qui **existent effectivement** dans le monde. « Tout phénix est oiseau » est alors fausse, faute de phénix. L'affirmative suppose l'existence du sujet." },
            { titre: "Lecture essentielle (ḥaqīqiyya)", t: "Le jugement porte sur **tout ce qui, s'il existait, serait sujet**, qu'il existe ou non. « Tout carré est une figure » est vraie même s'il n'existait aucun carré ; « tout phénix est un oiseau » est vraie." },
            { titre: "Lecture mentale (dhihniyya)", t: "Le jugement porte sur les individus **tels que l'esprit les conçoit**. « Tout phénix est un oiseau fabuleux » est vraie : on parle du phénix de l'imagination." },
          ],
        },
        {
          b: "p",
          t: "En logique des prédicats, la lecture essentielle est $∀x(Sx → Px)$, où $x$ parcourt aussi les individus seulement possibles : vraie dès qu'aucun $S$, actuel ou possible, n'est non-$P$, même si aucun $S$ n'existe. La lecture externe de l'affirmative universelle ajoute l'existence : $∀x(Sx → Px) ∧ ∃x Sx$. On retrouve là la différence entre le point de vue **booléen** (sans importation d'existence) et le point de vue **traditionnel** de la syllogistique, que développe le chapitre « Les propositions catégoriques » de la logique « Syllogistique ».",
        },
        {
          b: "rem",
          t: "Dans la lecture externe, seule l'**affirmative** exige l'existence du sujet : une négative comme « aucun phénix n'est un homme » reste vraie sans phénix. Cette asymétrie sera décisive pour la contradiction (chapitre suivant).",
        },
        {
          b: "h",
          t: "Le terme négatif (maʿdūla)",
        },
        {
          b: "p",
          t: "Il ne faut pas confondre deux manières d'employer la négation. « Zayd n'est pas voyant » **nie** que le prédicat convienne à Zayd : c'est une négative (sāliba), qui reste vraie même si Zayd n'existe pas. « Zayd est non-voyant » **affirme** de Zayd un prédicat négatif : c'est une proposition à **terme négatif** (maʿdūla), qui est affirmative et suppose l'existence de Zayd.",
        },
        {
          b: "liste",
          items: [
            "**Sujet négatif** : « Le non-vivant est inanimé. »",
            "**Prédicat négatif** : « Zayd est non-savant. »",
            "**Les deux** : « Le non-vivant est non-savant. »",
            "Une proposition dont ni le sujet ni le prédicat ne sont négatifs est dite **accomplie** (muḥaṣṣala), qu'elle soit affirmative ou négative.",
          ],
        },
        {
          b: "piege",
          titre: "muhmala et muḥaṣṣala : deux oppositions différentes",
          t: "**Muhmala** (indéfinie) s'oppose aux autres quantités : elle n'a pas de quantificateur. **Muḥaṣṣala** s'oppose à **maʿdūla** : elle n'a pas de terme négatif. Certaines traductions les mélangent. Les deux oppositions portent sur des choses différentes : l'une sur la quantité, l'autre sur la forme des termes.",
        },
        {
          b: "rem",
          t: "Quand le sujet existe, « tout homme est non-pierre » et « aucun homme n'est pierre » disent la même chose. C'est l'idée de l'obversion, que le chapitre « Les inférences immédiates » de la logique « Syllogistique » détaille.",
        },
      ],
    },
    {
      id: "conjonctives",
      titre: "Les conditionnelles conjonctives",
      blocs: [
        {
          b: "def",
          titre: "conditionnelle conjonctive (muttaṣila)",
          t: "La **conditionnelle conjonctive** (muttaṣila, « liée ») affirme ou nie un **lien** entre deux propositions : si l'une est vraie, l'autre l'est. « Si le soleil est levé, il fait jour. » Elle s'exprime par « si » (in, idhā), « chaque fois que » (kullamā), « lorsque » (matā) ou « si… » dans le contrefactuel (law).",
        },
        {
          b: "p",
          t: "Le lien peut être de deux espèces.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Implicative (luzūmiyya)", t: "Le conséquent **suit** de l'antécédent à cause d'un lien réel : cause et effet, définition, nature. « Si le soleil est levé, il fait jour. »" },
            { titre: "Coïncidente (ittifāqiyya)", t: "Les deux sont vrais ensemble, sans que l'un suive de l'autre. « Si l'homme est raisonnant, l'âne brait » : c'est vrai, en un sens, parce que les deux sont vrais, sans aucun lien." },
          ],
        },
        {
          b: "ex",
          titre: "un exemple coranique",
          t: "لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللَّهُ لَفَسَدَتَا (sourate al-Anbiyāʾ, 21:22) : « S'il y avait dans les cieux et la terre d'autres divinités qu'Allah, tous deux seraient corrompus. » C'est une implicative : l'antécédent (« s'il y avait d'autres divinités ») est tenu pour faux, et le lien affirmé relie sa supposition à la corruption. Les théologiens y reconnaissent la forme d'un raisonnement : la corruption n'a pas lieu, donc l'antécédent est faux.",
        },
        {
          b: "p",
          t: "Le lien d'une implicative peut avoir plusieurs sources. Il peut venir d'une **cause** (le soleil levé cause le jour) ou d'un **effet** (s'il y a de la chaleur ici, il y a une cause de chaleur) ; d'une **cause commune** (si le jour se lève, les oiseaux chantent : deux effets d'une même cause) ; d'une **corrélation** entre deux termes qui se pensent l'un par l'autre (si Zayd est le père de ʿAmr, ʿAmr est le fils de Zayd).",
        },
        {
          b: "p",
          t: "Pour la logique moderne, deux rapprochements. L'**implicative** est plus forte que l'implication matérielle $P → Q$, vraie dès que $P$ est faux : elle exige un **lien**, ce que le connecteur $→$ ne dit pas. La **coïncidente** se contente de la rencontre : elle est vraie quand l'antécédent et le conséquent sont vrais tous deux, comme la conjonction $P ∧ Q$, et non comme $P → Q$, qui est aussi vraie quand $P$ est faux.",
        },
        {
          b: "rem",
          t: "Une implicative peut être vraie alors que son antécédent est faux : « Si l'homme était une pierre, il serait inanimé. » Le lien tient à ce que serait l'antécédent s'il était vrai. C'est ce que dit le français « si » contrefactuel.",
        },
        {
          b: "h",
          t: "Les quantificateurs des conditionnelles",
        },
        {
          b: "p",
          t: "Comme les catégoriques, les conditionnelles ont une quantité, qui porte non sur des individus, mais sur des **cas** (des situations où l'antécédent peut se réaliser).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Universelle affirmative", t: "« **Chaque fois que** (kullamā) le feu brûle, il y a de la chaleur », « **toujours** » (dāʾiman) : dans tous les cas." },
            { titre: "Particulière affirmative", t: "« **Il peut arriver que** (qad yakūn) quand on a de la fièvre, on soit malade » : dans certains cas." },
            { titre: "Universelle négative", t: "« **Jamais** (laysa al-battata), si le soleil est levé, il fait nuit » : dans aucun cas." },
            { titre: "Particulière négative", t: "« **Pas toujours** (laysa dāʾiman) quand il y a de la fumée, il y a du feu » : dans certains cas, non." },
          ],
        },
        {
          b: "p",
          t: "Sans mot de quantité, la conditionnelle est **indéfinie** (« si… »), et se lit comme une particulière. Les membres d'une conditionnelle peuvent être des catégoriques, mais aussi d'autres conditionnelles : « si, chaque fois que A, B, alors C ».",
        },
      ],
    },
    {
      id: "disjonctives",
      titre: "Les conditionnelles disjonctives",
      blocs: [
        {
          b: "def",
          titre: "conditionnelle disjonctive (munfaṣila)",
          t: "La **conditionnelle disjonctive** (munfaṣila, « séparée ») affirme ou nie une **incompatibilité** entre ses membres, qui peuvent être deux ou davantage : « Ce nombre est pair ou impair. » Il n'y a pas, selon certains, d'antécédent ni de conséquent ici : l'ordre des membres est indifférent.",
        },
        {
          b: "p",
          t: "L'incompatibilité peut avoir deux sens : les membres ne peuvent pas être **vrais ensemble**, ou ils ne peuvent pas être **faux ensemble**. D'où trois sortes de disjonctives, selon que l'on exclut l'un, l'autre, ou les deux.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Disjonctive vraie (ḥaqīqiyya)", t: "Les membres ne peuvent être ni vrais ensemble ni faux ensemble : **exactement un** est vrai. « Un entier est pair ou impair. » C'est la plus forte des trois." },
            { titre: "Exclusion de la réunion (māniʿat al-jamʿ)", t: "Les membres ne peuvent pas être vrais ensemble, mais peuvent être faux ensemble : **au plus un**. « Cet objet est une pierre ou un arbre » : il peut n'être ni l'un ni l'autre." },
            { titre: "Exclusion du manque (māniʿat al-khuluww)", t: "Les membres ne peuvent pas être faux ensemble, mais peuvent être vrais ensemble : **au moins un**. « Zayd est dans l'eau, ou il ne se noie pas » : il peut être dans l'eau sans se noyer." },
          ],
        },
        {
          b: "p",
          t: "En logique propositionnelle, ces trois sortes se lisent ainsi : l'exclusion de la réunion est $¬(P ∧ Q)$, l'exclusion du manque est $P ∨ Q$, et la disjonction vraie est le « ou exclusif » $P ⊕ Q$. La table de vérité les distingue sur les deux lignes où $P$ et $Q$ ont la même valeur.",
        },
        {
          b: "table",
          f: ["p ⊕ q", "¬(p ∧ q)", "p ∨ q"],
          l: "prop",
          colonnes: "finales",
          legende: "La disjonction vraie ($p ⊕ q$), l'exclusion de la réunion ($¬(p ∧ q)$) et l'exclusion du manque ($p ∨ q$). Regarde la ligne où $p$ et $q$ sont faux, puis celle où ils sont vrais.",
        },
        {
          b: "thm",
          nom: "la disjonction vraie réunit les deux exclusions",
          t: "$P ⊕ Q$ est équivalente à $¬(P ∧ Q) ∧ (P ∨ Q)$ : une disjonction vraie est à la fois exclusion de la réunion et exclusion du manque.",
          preuve: "$P ⊕ Q$ est vraie quand exactement l'une des deux est vraie. Cela revient à dire qu'elles ne sont pas vraies ensemble ($¬(P ∧ Q)$) et que l'une au moins est vraie ($P ∨ Q$).",
        },
        {
          b: "p",
          t: "Les disjonctives portent parfois sur plus de deux membres : « un nombre est plus grand, plus petit ou égal à un autre ». La disjonction vraie dit alors qu'**exactement un** des trois est vrai. Pour les deux autres sortes, la lecture la plus simple est « **au plus un** » (exclusion de la réunion) et « **au moins un** » (exclusion du manque) ; certains auteurs la restreignent à l'impossibilité de réunir, ou de manquer, l'ensemble des membres : vérifie la lecture que retient ton manuel.",
        },
        {
          b: "p",
          t: "L'incompatibilité peut venir de la nature des membres (**antagoniste**, ʿinādiyya : un nombre ne peut être à la fois pair et impair) ou d'une simple coïncidence (**coïncidente**, ittifāqiyya : « soit il pleut, soit l'âne brait », qui ne dit qu'une rencontre de fait).",
        },
        {
          b: "retenir",
          titre: "comment reconnaître une disjonctive",
          t: [
            "Pose-toi deux questions : les membres **peuvent-ils être vrais ensemble** ? **peuvent-ils être faux ensemble** ?",
            "Non et non : disjonction vraie. Non et oui : exclusion de la réunion. Oui et non : exclusion du manque. Oui et oui : pas une disjonction.",
            "La conjonctive établit un **lien** (si l'un, alors l'autre) ; la disjonctive établit une **incompatibilité** (l'un exclut l'autre).",
          ],
        },
      ],
    },
    {
      id: "ensemble",
      titre: "Vue d'ensemble",
      blocs: [
        {
          b: "p",
          t: "Voici le plan complet des propositions, tel que les manuels le dressent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Catégorique (ḥamliyya)", t: "Qualité : affirmative ou négative. Quantité : singulière, naturelle, universelle, particulière, indéfinie. Existence : externe, essentielle, mentale. Terme : accompli ou négatif." },
            { titre: "Conjonctive (muttaṣila)", t: "Implicative ou coïncidente ; affirmative ou négative ; quantifiée par « chaque fois que », « il peut arriver que »…" },
            { titre: "Disjonctive (munfaṣila)", t: "Vraie, exclusion de la réunion, exclusion du manque ; antagoniste ou coïncidente ; deux membres ou davantage." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Une proposition est un énoncé susceptible, en lui-même, d'être vrai ou faux.",
            "Les quatre formes quantifiées sont A, E, I, O : $∀x(Sx → Px)$, $∀x(Sx → ¬Px)$, $∃x(Sx ∧ Px)$, $∃x(Sx ∧ ¬Px)$.",
            "L'existence du sujet joue : lecture externe (l'affirmative exige l'existence), essentielle (elle ne l'exige pas), mentale.",
            "Les trois disjonctions se lisent $P ⊕ Q$, $¬(P ∧ Q)$, $P ∨ Q$ ; la conjonctive implicative exige un lien, la coïncidente se lit comme une conjonction.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "p1",
      niveau: 1,
      notions: ["qadiyya"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces phrases sont des propositions (qaḍāyā) ?",
      options: [
        { t: "Le nombre 9 est pair.", juste: true, pourquoi: "Elle est fausse, mais c'est bien une proposition : elle peut être vraie ou fausse." },
        { t: "Où est la bibliothèque ?", pourquoi: "Une question n'affirme rien." },
        { t: "Tout cercle a un centre.", juste: true, pourquoi: "Déclarative et vraie." },
        { t: "Ouvre la fenêtre !", pourquoi: "Un ordre n'est ni vrai ni faux." },
      ],
    },
    {
      id: "p2",
      niveau: 1,
      notions: ["qadiyya"],
      type: "vraifaux",
      affirmation: "Un énoncé faux ne peut pas être une proposition.",
      juste: false,
      pourquoi: "Une proposition est susceptible d'être vraie **ou** fausse. « Le nombre 9 est pair » est faux, mais c'est une proposition.",
    },
    {
      id: "p3",
      niveau: 1,
      notions: ["division"],
      type: "qcm",
      question: "« Si le soleil est levé, il fait jour » est :",
      options: [
        { t: "Une conditionnelle conjonctive", juste: true, pourquoi: "Elle relie deux propositions par un lien de dépendance." },
        { t: "Une catégorique", pourquoi: "Elle ne se réduit pas à un sujet et un prédicat : elle relie deux propositions." },
        { t: "Une conditionnelle disjonctive", pourquoi: "Aucune alternative, mais un lien : « si… alors »." },
      ],
    },
    {
      id: "p4",
      niveau: 1,
      notions: ["qualite"],
      type: "qcm",
      question: "« Aucun poisson n'est mammifère » est :",
      options: [
        { t: "Une négative (sāliba)", juste: true, pourquoi: "Elle retire le prédicat au sujet." },
        { t: "Une affirmative (mūjiba)", pourquoi: "Elle ne l'attribue pas, elle le retire." },
        { t: "Une conditionnelle", pourquoi: "C'est une catégorique : un sujet et un prédicat." },
      ],
    },
    {
      id: "p5",
      niveau: 1,
      notions: ["formes", "quantite", "qualite"],
      type: "categorique",
      proposition: { type: "A", sujet: "homme", predicat: "mortel" },
      demande: ["type", "quantite", "qualite"],
    },
    {
      id: "p6",
      niveau: 1,
      notions: ["formes", "quantite", "qualite"],
      type: "categorique",
      proposition: { type: "E", sujet: "poisson", predicat: "mammifère" },
      demande: ["type", "quantite", "qualite"],
    },
    {
      id: "p7",
      niveau: 1,
      notions: ["quantite"],
      type: "qcm",
      question: "« Zayd est écrivain » est une proposition :",
      options: [
        { t: "Singulière (shakhṣiyya)", juste: true, pourquoi: "Son sujet est un individu précis." },
        { t: "Universelle (kulliyya)", pourquoi: "Aucun quantificateur, et le sujet est un individu." },
        { t: "Indéfinie (muhmala)", pourquoi: "Une indéfinie a un sujet universel sans quantificateur ; ici, le sujet est un individu." },
      ],
    },
    {
      id: "p8",
      niveau: 2,
      notions: ["quantite"],
      type: "qcm",
      question: "« L'homme est en perdition », sans mot de quantité, est :",
      options: [
        { t: "Une indéfinie (muhmala)", juste: true, pourquoi: "Le sujet est un universel (« l'homme »), mais la quantité n'est pas indiquée." },
        { t: "Une singulière", pourquoi: "Le sujet ne désigne pas un individu précis." },
        { t: "Une particulière explicite", pourquoi: "Elle ne contient pas « quelque »." },
      ],
    },
    {
      id: "p9",
      niveau: 2,
      notions: ["disjonctive", "division"],
      type: "qcm",
      question: "« Ce nombre est pair ou impair » est :",
      options: [
        { t: "Une conditionnelle disjonctive", juste: true, pourquoi: "Elle affirme une incompatibilité entre deux propositions." },
        { t: "Une conditionnelle conjonctive", pourquoi: "Il n'y a pas de lien « si… alors »." },
        { t: "Une catégorique singulière", pourquoi: "Elle ne se réduit pas à un sujet et un prédicat." },
      ],
    },
    {
      id: "p10",
      niveau: 2,
      notions: ["trois-disjonctions"],
      type: "qcm",
      question: "« Un entier est pair ou impair » est une disjonction :",
      options: [
        { t: "Vraie (ḥaqīqiyya) : exactement un des deux est vrai", juste: true, pourquoi: "Un entier ne peut être pair et impair, ni ne pas être l'un ni l'autre." },
        { t: "D'exclusion de la réunion seulement", pourquoi: "Elle exclut aussi le manque : un entier est forcément pair ou impair." },
        { t: "D'exclusion du manque seulement", pourquoi: "Elle exclut aussi la réunion." },
      ],
    },
    {
      id: "p11",
      niveau: 2,
      notions: ["trois-disjonctions"],
      type: "qcm",
      question: "« Cet objet est une pierre ou un arbre » : de quelle sorte ?",
      options: [
        { t: "Exclusion de la réunion (māniʿat al-jamʿ)", juste: true, pourquoi: "Il ne peut pas être les deux ; mais il peut n'être ni l'un ni l'autre (une chaise)." },
        { t: "Exclusion du manque (māniʿat al-khuluww)", pourquoi: "Ce serait l'inverse : on ne pourrait pas n'être ni l'un ni l'autre." },
        { t: "Disjonction vraie", pourquoi: "Elle supposerait qu'un objet soit nécessairement une pierre ou un arbre." },
      ],
    },
    {
      id: "p12",
      niveau: 2,
      notions: ["trois-disjonctions"],
      type: "qcm",
      question: "« Zayd est dans l'eau, ou il ne se noie pas » : de quelle sorte ?",
      options: [
        { t: "Exclusion du manque (māniʿat al-khuluww)", juste: true, pourquoi: "Les deux peuvent être vrais (dans l'eau sans se noyer), mais pas faux ensemble : s'il n'est pas dans l'eau, il ne se noie pas." },
        { t: "Exclusion de la réunion", pourquoi: "Les deux peuvent être vrais ensemble : un bon nageur est dans l'eau et ne se noie pas." },
        { t: "Disjonction vraie", pourquoi: "Les deux peuvent être vrais ensemble." },
      ],
    },
    {
      id: "p13",
      niveau: 2,
      notions: ["conjonctive"],
      type: "qcm",
      question: "« Si l'homme est raisonnant, l'âne brait » est :",
      options: [
        { t: "Une conjonctive coïncidente (ittifāqiyya)", juste: true, pourquoi: "Les deux sont vrais ensemble, sans aucun lien de dépendance." },
        { t: "Une conjonctive implicative (luzūmiyya)", pourquoi: "Rien ne fait suivre le braiment de l'âne de la raison de l'homme." },
        { t: "Une disjonctive", pourquoi: "Il y a un « si », non une alternative." },
      ],
    },
    {
      id: "p14",
      niveau: 2,
      notions: ["formes"],
      type: "qcm",
      question: "« Quelque homme n'est pas savant » est la forme :",
      options: [
        { t: "O (particulière négative)", juste: true, pourquoi: "Particulière (quelque) et négative (n'est pas)." },
        { t: "E (universelle négative)", pourquoi: "E est « Aucun… n'est… », universelle." },
        { t: "I (particulière affirmative)", pourquoi: "I est « Quelque… est… », affirmative." },
      ],
    },
    {
      id: "p15",
      niveau: 2,
      notions: ["parties"],
      type: "qcm",
      question: "Dans « Tout homme est mortel », quel est le prédicat (maḥmūl) ?",
      options: [
        { t: "Mortel", juste: true, pourquoi: "C'est ce qu'on dit du sujet." },
        { t: "Homme", pourquoi: "C'est le sujet (mawḍūʿ), ce dont on juge." },
        { t: "Tout", pourquoi: "C'est le quantificateur (sūr), non une partie du sujet ou du prédicat." },
      ],
    },
    {
      id: "p16",
      niveau: 2,
      notions: ["parties", "conjonctive"],
      type: "qcm",
      question: "Dans « Si le feu brûle, il y a de la chaleur », quel est l'antécédent (muqaddam) ?",
      options: [
        { t: "Le feu brûle", juste: true, pourquoi: "C'est la proposition qui suit « si » et dont dépend l'autre." },
        { t: "Il y a de la chaleur", pourquoi: "C'est le conséquent (tālī)." },
        { t: "Il n'y a ni l'un ni l'autre : une conditionnelle n'a pas de parties", pourquoi: "Elle en a deux : l'antécédent et le conséquent." },
      ],
    },
    {
      id: "p17",
      niveau: 2,
      notions: ["quantite-cond"],
      type: "qcm",
      question: "« Chaque fois que le feu brûle, il y a de la chaleur » est une conditionnelle :",
      options: [
        { t: "Universelle affirmative", juste: true, pourquoi: "« Chaque fois que » (kullamā) parcourt tous les cas." },
        { t: "Particulière affirmative", pourquoi: "Ce serait « il peut arriver que »." },
        { t: "Universelle négative", pourquoi: "Rien n'y nie le lien." },
      ],
    },
    {
      id: "sy46",
      niveau: 2,
      notions: [
        "sur-arabes"
      ],
      type: "qcm",
      question: "Quel mot arabe sert de quantificateur (sūr) à la particulière affirmative (I) ?",
      options: [
        {
          t: "baʿḍ (« quelque », « une partie de »)",
          juste: true,
          pourquoi: "« Baʿḍ al-nās kātib » : quelque homme est écrivain. C'est le quantificateur de la forme I."
        },
        {
          t: "kull (« tout »)",
          pourquoi: "C'est le quantificateur de l'universelle affirmative A."
        },
        {
          t: "lā shayʾ (« rien »)",
          pourquoi: "C'est celui de l'universelle négative E."
        },
        {
          t: "laysa kull (« pas tout »)",
          pourquoi: "C'est un quantificateur de la particulière négative O."
        }
      ]
    },
    {
      id: "p18",
      niveau: 3,
      notions: ["formes", "lecture-moderne"],
      type: "formaliser",
      l: "po",
      phrase: "Tout poisson est vertébré.",
      dictionnaire: { P: "x est un poisson", V: "x est vertébré" },
      attendue: "∀x(Px → Vx)",
    },
    {
      id: "p19",
      niveau: 3,
      notions: ["formes", "lecture-moderne"],
      type: "formaliser",
      l: "po",
      phrase: "Quelque oiseau ne vole pas.",
      dictionnaire: { O: "x est un oiseau", V: "x vole" },
      attendue: "∃x(Ox ∧ ¬Vx)",
    },
    {
      id: "p20",
      niveau: 3,
      notions: ["trois-disjonctions", "lecture-moderne"],
      type: "formaliser",
      l: "prop",
      phrase: "Cet entier est pair ou impair, mais pas les deux (disjonction vraie).",
      dictionnaire: { p: "l'entier est pair", q: "l'entier est impair" },
      attendue: "p ⊕ q",
    },
    {
      id: "p21",
      niveau: 3,
      notions: ["trois-disjonctions", "lecture-moderne"],
      type: "formaliser",
      l: "prop",
      phrase: "Cet objet ne peut pas être à la fois une pierre et un arbre (exclusion de la réunion).",
      dictionnaire: { p: "l'objet est une pierre", q: "l'objet est un arbre" },
      attendue: "¬(p ∧ q)",
    },
    {
      id: "p22",
      niveau: 3,
      notions: ["trois-disjonctions"],
      type: "equivalence",
      l: "prop",
      a: "¬(p ∧ q)",
      b: "p → ¬q",
      consigne: "L'exclusion de la réunion équivaut-elle à : si p, alors non-q ?",
    },
    {
      id: "p23",
      niveau: 3,
      notions: ["existence"],
      type: "qcm",
      question: "« Tout carré est une figure » est vraie même s'il n'existait aucun carré. Dans quelle lecture ?",
      options: [
        { t: "La lecture essentielle (ḥaqīqiyya)", juste: true, pourquoi: "Elle porte sur tout ce qui serait carré s'il existait, sans exiger l'existence." },
        { t: "La lecture externe (khārijiyya)", pourquoi: "Elle porte sur les carrés qui existent effectivement : s'il n'y en a pas, l'affirmative serait fausse." },
        { t: "Aucune", pourquoi: "La lecture essentielle donne justement ce résultat." },
      ],
    },
    {
      id: "p24",
      niveau: 3,
      notions: ["existence"],
      type: "qcm",
      question: "Dans la lecture externe, la proposition « Tout phénix est un oiseau » est :",
      options: [
        { t: "Fausse, car l'affirmative suppose l'existence de phénix, et il n'y en a pas", juste: true, pourquoi: "En lecture externe, l'affirmative exige l'existence de son sujet." },
        { t: "Vraie, car un phénix est par définition un oiseau", pourquoi: "C'est la lecture essentielle ; la lecture externe demande des individus qui existent." },
        { t: "Ni vraie ni fausse", pourquoi: "La logique classique est bivalente : elle est fausse en lecture externe." },
      ],
    },
    {
      id: "p25",
      niveau: 3,
      notions: ["terme-negatif"],
      type: "qcm",
      question: "Quelle différence entre « Zayd n'est pas voyant » et « Zayd est non-voyant » ?",
      options: [
        { t: "La première nie le prédicat ; la seconde affirme un prédicat négatif et suppose l'existence de Zayd", juste: true, pourquoi: "La première est une négative (sāliba), la seconde une affirmative à terme négatif (maʿdūla)." },
        { t: "Aucune : ce sont deux façons de dire la même chose en toutes circonstances", pourquoi: "Elles ne coïncident que si Zayd existe." },
        { t: "La seconde est une négative et la première une affirmative", pourquoi: "C'est l'inverse." },
      ],
    },
    {
      id: "p26",
      niveau: 3,
      notions: ["trois-disjonctions", "disjonctive"],
      type: "table",
      l: "prop",
      formules: ["p ⊕ q", "¬(p ∧ q)", "p ∨ q"],
      colonnes: "finales",
      consigne: "Complète la table : où les trois sortes de disjonctions diffèrent-elles ?",
    },
    {
      id: "p35",
      niveau: 3,
      notions: ["conjonctive"],
      type: "qcm",
      question: "« Si Zayd est le père de ʿAmr, alors ʿAmr est le fils de Zayd » est une conjonctive :",
      options: [
        { t: "Implicative (luzūmiyya), car le lien tient à la corrélation des deux termes « père » et « fils »", juste: true, pourquoi: "Les deux membres se pensent l'un par l'autre : le second suit nécessairement du premier." },
        { t: "Coïncidente (ittifāqiyya), parce que les deux sont simplement vrais ensemble", pourquoi: "La coïncidente n'a aucun lien ; ici, être père de ʿAmr suffit à faire de ʿAmr un fils." },
        { t: "Disjonctive, parce qu'elle oppose le père au fils", pourquoi: "Il y a un « si… alors », non une incompatibilité." },
      ],
    },
    {
      id: "sy47",
      niveau: 3,
      notions: [
        "sur-arabes"
      ],
      type: "vraifaux",
      affirmation: "« Laysa kull » (« pas tout ») est un quantificateur de l'universelle négative (E).",
      juste: false,
      pourquoi: "La négation placée devant « tout » donne la particulière négative O (« pas tout homme est écrivain »), contradictoire de A. L'universelle négative E se dit avec lā shayʾ (« rien », « aucun »)."
    },
    {
      id: "p27",
      niveau: 4,
      notions: ["conjonctive", "lecture-moderne"],
      type: "qcm",
      question: "Pourquoi l'implication matérielle $P → Q$ n'est-elle pas équivalente à une conjonctive implicative (luzūmiyya) ?",
      options: [
        { t: "Parce que $P → Q$ est vraie dès que $P$ est faux, alors que la luzūmiyya exige un lien réel entre l'antécédent et le conséquent", juste: true, pourquoi: "« Si le soleil est levé, l'âne brait » est vraie en tant qu'implication matérielle quand le soleil n'est pas levé ; la luzūmiyya la rejette faute de lien." },
        { t: "Parce que $P → Q$ n'existe pas en logique", pourquoi: "C'est le connecteur de base de la logique propositionnelle." },
        { t: "Parce que la luzūmiyya est toujours fausse", pourquoi: "Elle est vraie quand le lien existe : « si le feu brûle, il y a de la chaleur »." },
      ],
    },
    {
      id: "p28",
      niveau: 4,
      notions: ["terme-negatif", "quantite"],
      type: "vraifaux",
      affirmation: "Une proposition « muḥaṣṣala » est une proposition sans quantificateur (indéfinie).",
      juste: false,
      pourquoi: "C'est la confusion à éviter : sans quantificateur, c'est une **muhmala**. La **muḥaṣṣala** s'oppose à la **maʿdūla** : c'est une proposition dont aucun terme n'est négatif.",
    },
    {
      id: "p36",
      niveau: 4,
      notions: ["parties", "qadiyya"],
      type: "vraifaux",
      affirmation: "« Zayd est dans la maison » et « ʿAmr est médecin » sont deux prédications de même sorte : dans l'une comme dans l'autre, le prédicat est dit du sujet sans mot de rapport.",
      juste: false,
      pourquoi: "« ʿAmr est médecin » est une prédication par coexistence (ḥaml bi-l-muwāṭaʾa) : le prédicat est dit directement du sujet. « Zayd est dans la maison » est une prédication par dérivation (ḥaml bi-l-ishtiqāq) : elle passe par un mot de rapport (« dans »). Dans les deux cas, le jugement pose qu'il s'agit d'un seul et même être (huwa huwa).",
    },
    {
      id: "p29",
      niveau: 4,
      notions: ["quantite"],
      type: "qcm",
      question: "Dans un raisonnement, comment traite-t-on la singulière « Zayd est écrivain » et l'indéfinie « l'homme est écrivain » ?",
      options: [
        { t: "La singulière comme une universelle, l'indéfinie comme une particulière", juste: true, pourquoi: "La singulière couvre la totalité de son sujet ; l'indéfinie, faute de quantificateur, prend la quantité minimale." },
        { t: "La singulière comme une particulière, l'indéfinie comme une universelle", pourquoi: "C'est l'inverse de la convention." },
        { t: "Toutes deux comme des universelles", pourquoi: "L'indéfinie n'a pas de quantificateur universel : on retient le minimum." },
      ],
    },
    {
      id: "p30",
      niveau: 4,
      notions: ["existence", "lecture-moderne"],
      type: "formaliser",
      l: "po",
      phrase: "Tout phénix est un oiseau, et il existe des phénix (lecture externe).",
      dictionnaire: { P: "x est un phénix", O: "x est un oiseau" },
      attendue: "∀x(Px → Ox) ∧ ∃x Px",
    },
    {
      id: "p31",
      niveau: 4,
      notions: ["quantite-cond"],
      type: "qcm",
      question: "« Pas toujours, quand il y a de la fumée, il y a du feu » est une conditionnelle :",
      options: [
        { t: "Particulière négative", juste: true, pourquoi: "Elle dit que dans certains cas, la fumée n'est pas accompagnée de feu." },
        { t: "Universelle négative", pourquoi: "Ce serait « jamais » : dans aucun cas." },
        { t: "Universelle affirmative", pourquoi: "Elle nie la généralité du lien." },
      ],
    },
    {
      id: "p32",
      niveau: 5,
      notions: ["trois-disjonctions"],
      type: "equivalence",
      l: "prop",
      a: "p ⊕ q",
      b: "¬(p ∧ q) ∧ (p ∨ q)",
      consigne: "La disjonction vraie réunit-elle l'exclusion de la réunion et l'exclusion du manque ?",
    },
    {
      id: "p33",
      niveau: 5,
      notions: ["disjonctive", "trois-disjonctions"],
      type: "qcm",
      question: "« Un nombre est plus grand, plus petit ou égal à un autre » est une disjonction à trois membres. De quelle sorte ?",
      options: [
        { t: "Disjonction vraie : exactement un des trois est vrai", juste: true, pourquoi: "Les trois sont exclusifs (aucun couple n'est vrai ensemble) et exhaustifs (l'un des trois est toujours vrai)." },
        { t: "Exclusion de la réunion : au plus un est vrai, mais il se peut qu'aucun ne le soit", pourquoi: "Ici l'un d'eux est toujours vrai : l'exclusion du manque s'y ajoute." },
        { t: "Exclusion du manque : au moins un est vrai, mais plusieurs peuvent l'être", pourquoi: "Ici les trois s'excluent deux à deux : la réunion est aussi exclue." },
      ],
    },
    {
      id: "p34",
      niveau: 5,
      notions: ["conjonctive", "lecture-moderne"],
      type: "qcm",
      question: "Si l'on rapproche la conjonctive coïncidente (ittifāqiyya) d'un connecteur de la logique propositionnelle, laquelle choisit-on ?",
      options: [
        { t: "La conjonction $P ∧ Q$ : elle est vraie quand l'antécédent et le conséquent sont vrais tous deux", juste: true, pourquoi: "La coïncidente n'exige aucun lien, seulement la rencontre des deux vérités." },
        { t: "L'implication $P → Q$", pourquoi: "Elle est vraie dès que $P$ est faux, ce que la coïncidente ne permet pas." },
        { t: "L'équivalence $P ↔ Q$", pourquoi: "Elle serait vraie aussi quand les deux sont faux." },
      ],
    },
  ],
};
