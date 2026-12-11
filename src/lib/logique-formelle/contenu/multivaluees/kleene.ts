import type { Chapitre } from "../types";

export const kleene: Chapitre = {
  id: "kleene",
  titre: "Les logiques de Kleene et de Bochvar",
  resume: "Kleene fort K3 et l'indéterminé, Bochvar B3 et le dénué de sens, comparaison des tables, absence de tautologies et ce que K3 préserve.",
  notions: [
    { id: "partiel", nom: "Fonctions partielles et valeur « indéterminé » (Kleene 1938, 1952)" },
    { id: "tables-k", nom: "Les tables de Kleene fort K3" },
    { id: "monotonie", nom: "Monotonie : K3 comme plus grande extension prudente" },
    { id: "sql", nom: "Calcul paresseux et SQL : K3 dans les machines" },
    { id: "aucune", nom: "K3 n'a aucune tautologie" },
    { id: "preserve", nom: "Ce que préserve K3 : modus ponens, syllogisme disjonctif, ex falso" },
    { id: "k3-classique", nom: "K3 comme fragment de la logique classique" },
    { id: "projection", nom: "Présuppositions : K3 contre B3" },
    { id: "bochvar", nom: "Bochvar (1938) : le dénué de sens et ses motifs" },
    { id: "tables-b", nom: "Les tables de B3 : la valeur contaminante" },
    { id: "externe", nom: "Connecteurs externes de Bochvar" },
    { id: "b-conseq", nom: "La conséquence dans B3 : inclusion des variables" },
    { id: "comparaison", nom: "Comparer K3, B3, Ł3 et le calcul séquentiel de McCarthy" },
    {
      "id": "troisieme-valeur",
      "nom": "Une troisième valeur, trois sens : ½, u, A"
    },
  ],
  sections: [
    {
      id: "k3",
      titre: "Kleene fort, K3",
      blocs: [
        {
          b: "histoire",
          titre: "d'où vient K3",
          t: "Stephen Kleene rencontre l'indéterminé en étudiant les fonctions récursives. Une fonction partielle récursive n'est pas définie en tout point : le calcul peut ne jamais s'arrêter. Une phrase comme « f(x) = y » n'est alors pas fausse, elle est *indéfinie*. Kleene introduit une troisième valeur, qu'il note u (« indéterminé »), dans un article de 1938 sur les notations d'ordinaux, et présente les tables dans *Introduction to Metamathematics* (1952, § 64), avec deux jeux de tables : le « fort » et le « faible ».",
        },
        {
          b: "p",
          t: "Dans cette lecture, la troisième valeur (écrite ½ dans ce cours) ne dit pas que la phrase est « à moitié vraie », mais qu'on *ne sait pas, ou qu'on ne peut pas, lui donner de valeur classique*. Les tables doivent donc obéir à une règle de prudence : on donne une valeur classique à un composé seulement si les valeurs connues des composantes la déterminent, quelle que soit la façon de remplacer les valeurs manquantes.",
        },
        {
          b: "ex",
          titre: "pourquoi 0 ∧ ½ vaut 0",
          t: "Si la première composante d'une conjonction est fausse, la conjonction est fausse, que la seconde soit vraie ou fausse : même si le calcul de la seconde ne s'arrête jamais. Donc 0 ∧ ½ = 0 et, de même, 1 ∨ ½ = 1. En revanche 1 ∧ ½ = ½ : tout dépend de la seconde composante.",
        },
        {
          b: "matrice",
          matrice: "K3",
          operateurs: ["et", "ou", "imp", "eq"],
          legende: "Les tables de K3. La conjonction est le minimum, la disjonction le maximum, la négation laisse ½ en place ; l'implication est définie comme $¬p ∨ q$, le biconditionnel comme la conjonction des deux implications.",
        },
        {
          b: "def",
          titre: "K3",
          t: "**K3** est la matrice de valeurs 1, ½, 0, avec 1 seule désignée, pour $¬$, $∧$, $∨$ comme dans les tables de départ, $p → q$ défini comme $¬p ∨ q$ (donc ½ → ½ = ½ et 1 → ½ = ½) et $p ↔ q$ comme $(p → q) ∧ (q → p)$.",
        },
        {
          b: "table-n",
          matrice: "K3",
          f: ["p → q"],
          legende: "L'implication de K3 diffère de celle de Łukasiewicz sur la seule ligne ½ → ½, qui vaut ½ au lieu de 1.",
        },
        {
          b: "thm",
          nom: "Monotonie de Kleene",
          t: [
            "Ordonnons les valeurs par *information* : ½ est au-dessous de 1 et de 0, qui ne sont pas comparables. Si on remplace dans une valuation certains ½ par 0 ou 1 (on raffine), la valeur de toute formule de K3 ou bien reste la même, ou bien passe de ½ à 0 ou 1. En particulier, une valeur classique (0 ou 1) ne change plus par raffinement.",
            "Les tables fortes sont les *plus grandes* tables monotones qui prolongent les tables classiques : pour chaque connecteur pris isolément, elles donnent une valeur classique dès que tous les raffinements classiques de ses arguments s'accordent sur le résultat.",
          ],
          preuve: "Par récurrence sur la formule. Chaque table de K3 est monotone : par exemple, si a ≤ a' et b ≤ b' pour l'ordre d'information, min(a, b) et min(a', b') sont soit égaux, soit le premier vaut ½ et le second est classique. La maximalité se vérifie ligne par ligne : on ne met ½ que là où deux raffinements classiques donnent des résultats différents.",
        },
        {
          b: "piege",
          titre: "K3 n'est pas la supervaluation",
          t: "La monotonie vaut composante par composante, non formule par formule. Pour p = ½, les deux raffinements classiques, p = 1 et p = 0, donnent tous deux la valeur 1 à $p ∨ ¬p$ ; K3 lui donne pourtant ½, parce qu'il calcule ½ ∨ ½ sans se rappeler que les deux ½ viennent de la même phrase. La supervaluation, elle, déclare vraie toute formule vraie sous tous les raffinements, et garde donc le tiers exclu.",
        },
        {
          b: "h",
          t: "Dans les machines",
        },
        {
          b: "p",
          t: "Les tables de Kleene fort décrivent l'évaluation *paresseuse et parallèle* : pour calculer $p ∨ q$, on lance les deux calculs en même temps ; dès que l'un rend 1, on s'arrête, même si l'autre ne termine pas. SQL est bâti sur ce modèle : une comparaison avec la valeur NULL a la valeur UNKNOWN, et les opérateurs AND, OR, NOT suivent les tables de Kleene fort. Une clause « WHERE » ne garde que les lignes dont la condition est TRUE, ce qui en fait un « K3 avec 1 seule valeur désignée ». C'est la source de pièges bien connus : un test « x NOT IN (liste contenant NULL) » n'est jamais vrai, car il se réduit à une conjonction qui contient UNKNOWN.",
        },
      ],
    },
    {
      id: "consequences",
      titre: "Ce que K3 prouve, ce qu'il ne prouve pas",
      blocs: [
        {
          b: "thm",
          nom: "K3 n'a aucune tautologie",
          t: "Dans le langage sans constante, aucune formule n'est une tautologie de K3. Il en est de même de B3, et de toute matrice dont une valeur non désignée est un point fixe de toutes les tables.",
          preuve: "Donnons la valeur ½ à toutes les variables. Comme ¬½ = ½, ½ ∧ ½ = ½, ½ ∨ ½ = ½, ½ → ½ = ½ et ½ ↔ ½ = ½, toute formule vaut ½ par récurrence : valeur non désignée. (Si le langage a la constante ⊤, qui vaut toujours 1, ⊤ est évidemment une tautologie.)",
        },
        {
          b: "table-n",
          matrice: "K3",
          f: ["p → p", "p ∨ ¬p"],
          legende: "Même la loi d'identité échoue : avec p = ½, $p → p$ vaut ½.",
        },
        {
          b: "p",
          t: "L'absence de tautologies ne veut pas dire que K3 ne peut rien déduire. La conséquence de K3 est la préservation de la valeur 1 : de prémisses toutes vraies, on tire des conclusions vraies. Beaucoup de règles classiques y subsistent.",
        },
        {
          b: "liste",
          items: [
            "Modus ponens : $p, p → q ⊨ q$. Si p = 1 et $¬p ∨ q$ vaut 1, alors q = 1.",
            "Syllogisme disjonctif : $p ∨ q, ¬p ⊨ q$.",
            "Ex falso : $p ∧ ¬p ⊨ q$ est valide, car la prémisse n'est jamais vraie. En revanche $⊨ p ∨ ¬p$ et même $q ⊨ p ∨ ¬p$ échouent : une conclusion qui n'est pas toujours vraie n'est pas impliquée par une phrase sans rapport.",
            "Introduction et élimination de ∧, introduction de ∨ : $p ⊨ p ∨ q$.",
          ],
        },
        {
          b: "thm",
          nom: "K3 est un fragment de la logique classique",
          t: "Si $Γ ⊨ φ$ dans K3, alors $Γ ⊨ φ$ en logique classique. La réciproque est fausse.",
          preuve: "Une valuation classique est une valuation de K3 qui n'emploie que 1 et 0, et sur laquelle les tables donnent les valeurs classiques. Si une valuation classique désigne Γ sans désigner φ, c'est un contre-exemple dans K3 aussi. La réciproque échoue : $p ⊨ q ∨ ¬q$ est classiquement valide, mais pour q = ½ la conclusion vaut ½ alors que p = 1.",
        },
        {
          b: "rem",
          t: "K3 est le « dual » de LP (la logique du paradoxe de Priest, voir la logique « Logiques paraconsistantes ») : mêmes tables, mais les valeurs 1 et ½ sont désignées. Ce qu'on perd dans l'un (les tautologies dans K3), on le garde dans l'autre.",
        },
        {
          b: "h",
          t: "Une application : les présuppositions",
        },
        {
          b: "ex",
          titre: "« si Jean a un fils, son fils est malade »",
          t: "Soit p : « Jean a un fils » et q : « le fils de Jean est malade », qui présuppose p. Si Jean n'a pas de fils, p = 0 et q = ½. Dans K3, $p → q$ vaut $¬p ∨ q$, soit 1 ∨ ½ = 1 : la phrase est vraie, la présupposition de q est annulée par l'antécédent. C'est ce qu'on observe en français. Dans B3 (plus bas), $p → q$ vaudrait « dénué de sens » : le calcul prédit à tort que la phrase a la valeur A.",
        },
        {
          b: "p",
          t: "Ce sont aussi les tables de Kleene fort que Kripke (1975) retient pour sa théorie de la vérité, où le menteur reçoit la valeur ½ ; la construction, les points fixes et la vengeance sont au chapitre « Kripke et la vérité partielle » de la logique « Paradoxes et vérité ».",
        },
        {
          b: "retenir",
          t: [
            "K3 : tables de départ ; $p → q$ vaut $¬p ∨ q$ ; ½ est un point fixe ; aucune tautologie ; seule 1 est désignée.",
            "La conséquence de K3 préserve la valeur 1 : modus ponens et syllogisme disjonctif valent, le tiers exclu et l'identité comme théorèmes tombent.",
            "K3 est monotone (information) ; il calcule composante par composante, ce qui le distingue de la supervaluation.",
          ],
        },
      ],
    },
    {
      id: "bochvar",
      titre: "Bochvar et le dénué de sens",
      blocs: [
        {
          b: "histoire",
          titre: "Bochvar, 1938, et Halldén, 1949",
          t: "Dmitri Bochvar publie en 1938, dans le *Recueil mathématique* de Moscou, un article sur « un calcul à trois valeurs et son application à l'analyse des paradoxes du calcul fonctionnel classique étendu ». Il y propose de donner aux phrases paradoxales (Russell, le menteur) une troisième valeur, **dépourvu de sens** (*bessmyslennyj*), que nous notons A (pour « absurde »). Le logicien suédois Sören Halldén en tire une « logique du non-sens » (1949) à partir des mêmes tables.",
        },
        {
          b: "def",
          titre: "B3 (Bochvar interne)",
          t: "**B3** a pour valeurs V (vrai), A (dépourvu de sens), F (faux) ; seule V est désignée. Chaque connecteur donne **A dès qu'un argument vaut A** ; sinon il suit sa table classique. La valeur A est dite **contaminante**.",
        },
        {
          "b": "h",
          "t": "La troisième valeur : ½, u ou A ?"
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "½ dans Ł3",
              "t": "Un état intermédiaire : « possible », « indéterminé », un demi-vrai. L'implication et les connecteurs forts en tiennent compte numériquement."
            },
            {
              "titre": "½ (ou u) dans K3",
              "t": "Kleene l'écrit u (« indéterminé ») : on **ne connaît pas** la valeur classique de la phrase, ou le calcul ne rend rien. C'est un manque d'information, qu'un raffinement peut combler."
            },
            {
              "titre": "A dans B3",
              "t": "« Dénué de sens » : la phrase n'a pas de valeur de vérité parce qu'elle est mal formée ou paradoxale. Cette valeur **contamine** : un A parmi les arguments donne A."
            },
            {
              "titre": "Pourquoi trois noms",
              "t": "Les tables de ∧, ∨, ¬ de K3 et de Ł3 coïncident, mais ce que ½ veut dire diffère ; B3 a des tables différentes. Dans les logiques paraconsistantes (LP, FDE), la troisième valeur est B (« les deux ») et, pour FDE, N (« aucune »), voir cette logique : mêmes tables que K3 pour ½, autre lecture, et autres valeurs désignées."
            }
          ]
        },
        {
          b: "matrice",
          matrice: "B3",
          operateurs: ["et", "ou", "imp"],
          legende: "Les tables de B3 : toute ligne ou colonne A donne A. La partie V/F est classique. On les appelle les tables de Kleene « faibles » dans la littérature.",
        },
        {
          b: "table-n",
          matrice: "B3",
          f: ["p ∧ q", "p ∨ q"],
          legende: "Comparer avec K3 : F ∧ A vaut A (et non F), V ∨ A vaut A (et non V).",
        },
        {
          b: "p",
          t: "La contamination se justifie par le motif : si une partie de la phrase est un non-sens, le tout n'a pas de sens. Dire « le nombre sept est vert et 2 + 2 = 4 » n'est pas faux ni vrai, c'est un non-sens, malgré la vérité du second membre. Ces tables correspondent à une évaluation stricte, qui calcule *tous* les arguments avant de calculer le connecteur.",
        },
        {
          b: "h",
          t: "Les connecteurs externes",
        },
        {
          b: "p",
          t: "Bochvar sépare des connecteurs **internes** (ceux qu'on vient de voir) et des connecteurs **externes**, qui parlent de la vérité de phrases sans les contaminer. L'opérateur d'assertion, noté Σ, envoie V sur V, et A ou F sur F : « il est vrai que p ». Les connecteurs externes sont les connecteurs classiques appliqués aux assertions : la négation externe de p est « il n'est pas vrai que p », qui vaut V quand p vaut A. On peut, avec eux, dire « cette phrase dénuée de sens n'est pas vraie » sans retomber dans le non-sens. Le calcul externe est classique : ses formules ne prennent que V et F. Mais si la phrase du menteur emploie elle-même la négation externe (« je ne suis pas vraie »), le paradoxe renaît : c'est la vengeance, que ce calcul ne peut éviter qu'en restreignant le langage.",
        },
        {
          b: "thm",
          nom: "Conséquence dans B3 : inclusion des variables",
          t: "Dans B3, $Γ ⊨ φ$ si et seulement si l'une de ces deux conditions est remplie : (a) Γ est classiquement inconsistant ; (b) $Γ ⊨ φ$ classiquement, et toute variable de φ figure dans une formule de Γ.",
          preuve: "Si une valuation désigne toutes les prémisses (valeur V), aucune variable de Γ ne vaut A (sinon la prémisse vaudrait A) : ses valeurs sont classiques. (a) Si Γ est classiquement inconsistant, aucune valuation ne désigne Γ : la conséquence est vacuement valide. (b) Si $Γ ⊨ φ$ classiquement et Var(φ) ⊆ Var(Γ), toute valuation qui désigne Γ est classique sur les variables de φ, et φ prend sa valeur classique, qui est V. Réciproquement, si Γ est satisfiable et qu'une variable q de φ n'est pas dans Γ, on prend une valuation classique de Γ et q = A : φ vaut A, non désignée. Si la conséquence classique échoue, un contre-exemple classique est un contre-exemple de B3.",
        },
        {
          b: "p",
          t: "C'est une condition de pertinence au sens de l'*implication analytique* de Parry (1933) : on ne peut rien tirer d'une prémisse sur un sujet absent des prémisses. Ainsi $p ⊨ p ∨ q$ est valide dans K3 mais non dans B3.",
        },
      ],
    },
    {
      id: "comparaison",
      titre: "Fort, faible, séquentiel",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Kleene fort (K3)", t: "On donne une valeur classique dès que la valeur connue d'un argument la détermine : 0 ∧ ½ = 0, 1 ∨ ½ = 1. Évaluation parallèle ; présupposition annulée dans « si p, alors q »." },
            { titre: "Bochvar interne (B3), Kleene faible", t: "L'indéterminé contamine : F ∧ A = A, V ∨ A = A. Évaluation stricte ; la présupposition d'un membre se transmet au tout." },
            { titre: "Łukasiewicz (Ł3)", t: "Mêmes ¬, ∧, ∨ que K3 ; l'implication est complétée pour que ½ → ½ vaille 1, et il y a des tautologies." },
            { titre: "McCarthy (1963)", t: "Évaluation séquentielle de gauche à droite : V ∨ A = V, mais A ∨ V = A. C'est la disjonction paresseuse des langages de programmation. Le connecteur n'est pas commutatif." },
          ],
        },
        {
          b: "p",
          t: "Ces choix correspondent à des idées différentes de l'indéterminé : *absence de réponse* (K3), *erreur de catégorie* (B3) ou *ordre de calcul* (McCarthy). Les chapitres suivants montrent comment les comparer d'un point de vue plus abstrait, par leur conséquence.",
        },
        {
          b: "retenir",
          t: [
            "B3 : valeur A contaminante ; aucune tautologie ; $Γ ⊨ φ$ revient à la conséquence classique avec inclusion des variables (ou à des prémisses inconsistantes).",
            "K3 et B3 ont les mêmes tautologies (aucune) mais pas la même conséquence : $p ⊨ p ∨ q$ vaut dans K3, non dans B3.",
            "Le fort calcule des valeurs classiques partout où c'est possible ; le faible ne le fait jamais en présence d'un A.",
          ],
        },
      ],
    },
  ],
  exercices: [
    { id: "k01", niveau: 1, notions: ["tables-k"], type: "valeur-n", matrice: "K3", formule: "p ∧ q", valuation: { p: "0", q: "½" } },
    { id: "k02", niveau: 1, notions: ["tables-k"], type: "valeur-n", matrice: "K3", formule: "p ∨ q", valuation: { p: "1", q: "½" } },
    { id: "k03", niveau: 1, notions: ["tables-k"], type: "valeur-n", matrice: "K3", formule: "p → q", valuation: { p: "½", q: "½" } },
    { id: "k04", niveau: 1, notions: ["tables-b"], type: "valeur-n", matrice: "B3", formule: "p ∧ q", valuation: { p: "F", q: "A" } },
    { id: "k05", niveau: 1, notions: ["tables-b", "bochvar"], type: "valeur-n", matrice: "B3", formule: "p ∨ q", valuation: { p: "V", q: "A" } },
    { id: "k06", niveau: 1, notions: ["partiel"], type: "qcm", question: "Dans la théorie de Kleene, qu'exprime la valeur « indéterminé » ?", options: [
      { t: "Un calcul qui ne s'arrête pas : la valeur est indéfinie", juste: true, pourquoi: "Les fonctions partielles récursives n'ont pas de valeur en tout point ; la phrase f(x) = y est alors indéfinie." },
      { t: "Une probabilité de ½", pourquoi: "Ce n'est pas une probabilité." },
      { t: "Une phrase contradictoire", pourquoi: "Une contradiction est fausse, non indéfinie." },
      { t: "Une phrase de sens variable", pourquoi: "Ce n'est pas le motif de Kleene." },
    ] },
    { id: "k07", niveau: 2, notions: ["tables-k"], type: "table-n", matrice: "K3", formules: ["¬p ∨ q", "p ∧ ¬q"], consigne: "Complète la table de ces deux formules dans K3." },
    { id: "k08", niveau: 2, notions: ["tables-b"], type: "table-n", matrice: "B3", formules: ["¬p", "p → q"], consigne: "Complète la table dans B3 (valeurs V, A, F)." },
    { id: "k09", niveau: 2, notions: ["aucune"], type: "tautologie-n", matrice: "K3", formule: "p → p" },
    { id: "k10", niveau: 2, notions: ["aucune"], type: "tautologie-n", matrice: "B3", formule: "p ∨ ¬p" },
    { id: "k11", niveau: 2, notions: ["aucune"], type: "vraifaux", affirmation: "Dans le langage sans constante, K3 n'a aucune tautologie parce que la valuation qui donne ½ à toutes les variables donne ½ à toute formule.", juste: true, pourquoi: "½ est un point fixe de ¬, ∧, ∨, → et ↔ : ¬½ = ½, ½ ∧ ½ = ½, ½ ∨ ½ = ½, ½ → ½ = ½, ½ ↔ ½ = ½." },
    { id: "k12", niveau: 2, notions: ["preserve"], type: "consequence-n", matrice: "K3", premisses: ["p", "p → q"], conclusion: "q" },
    { id: "k13", niveau: 2, notions: ["preserve"], type: "consequence-n", matrice: "K3", premisses: ["p ∨ q", "¬p"], conclusion: "q" },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "troisieme-valeur"
      ],
      "type": "valeur-n",
      "matrice": "K3",
      "formule": "p ∧ q",
      "valuation": {
        "p": "0",
        "q": "½"
      },
      "consigne": "Dans K3, que vaut p ∧ q pour p = 0 et q = ½ ?"
    },
    {
      "id": "sg2",
      "niveau": 2,
      "notions": [
        "troisieme-valeur"
      ],
      "type": "valeur-n",
      "matrice": "B3",
      "formule": "p ∧ q",
      "valuation": {
        "p": "F",
        "q": "A"
      },
      "consigne": "Même formule, dans B3 : p = F (faux) et q = A (dénué de sens). Que vaut p ∧ q ?"
    },
    { id: "k14", niveau: 3, notions: ["preserve"], type: "consequence-n", matrice: "K3", premisses: ["p ∧ ¬p"], conclusion: "q" },
    { id: "k15", niveau: 3, notions: ["preserve", "aucune"], type: "consequence-n", matrice: "K3", premisses: ["q"], conclusion: "p ∨ ¬p" },
    { id: "k16", niveau: 3, notions: ["k3-classique"], type: "qcm", question: "Quelle relation y a-t-il entre la conséquence de K3 et la conséquence classique ?", options: [
      { t: "Tout raisonnement valide dans K3 est classiquement valide, mais non l'inverse", juste: true, pourquoi: "Les valuations classiques sont des valuations de K3 ; mais $p ⊨ q ∨ ¬q$, classiquement valide, échoue dans K3." },
      { t: "Les deux sont identiques", pourquoi: "K3 perd par exemple $p ⊨ q ∨ ¬q$." },
      { t: "K3 valide tout ce que la logique classique valide, et davantage", pourquoi: "Un raisonnement valide dans K3 est classiquement valide : K3 ne gagne rien." },
      { t: "Elles sont incomparables", pourquoi: "K3 est un fragment de la logique classique." },
    ] },
    { id: "k17", niveau: 3, notions: ["k3-classique"], type: "vraifaux", affirmation: "Si un raisonnement est invalide en logique classique, il est aussi invalide dans K3.", juste: true, pourquoi: "C'est la contraposée du théorème : tout raisonnement valide dans K3 l'est classiquement. Un contre-exemple classique est une valuation de K3 qui n'emploie que 1 et 0." },
    { id: "k18", niveau: 3, notions: ["monotonie"], type: "qcm", question: "Pourquoi p ∨ ¬p vaut-il ½ dans K3 pour p = ½, alors que les deux raffinements classiques lui donnent 1 ?", options: [
      { t: "K3 calcule composante par composante et ne se souvient pas que les deux ½ viennent de la même phrase", juste: true, pourquoi: "La table de ∨ voit seulement ½ et ½." },
      { t: "Parce que ½ ∨ ½ vaut 0", pourquoi: "½ ∨ ½ = max(½, ½) = ½." },
      { t: "Parce que K3 est une supervaluation", pourquoi: "La supervaluation donnerait 1 ; K3 n'en est pas une." },
      { t: "Parce que ¬½ n'est pas défini", pourquoi: "¬½ = ½." },
    ] },
    { id: "k19", niveau: 3, notions: ["monotonie"], type: "vraifaux", affirmation: "Si une formule de K3 prend une valeur classique sous une valuation, elle garde cette valeur quand on remplace les ½ de la valuation par 0 ou 1.", juste: true, pourquoi: "C'est la monotonie de Kleene : le raffinement de l'information ne change jamais une valeur classique." },
    { id: "k20", niveau: 3, notions: ["sql"], type: "qcm", question: "En SQL, pourquoi « x NOT IN (1, NULL) » n'est-il jamais vrai ?", options: [
      { t: "Il se réduit à x ≠ 1 ET x ≠ NULL, et la seconde comparaison est UNKNOWN", juste: true, pourquoi: "Dans les tables de Kleene fort, TRUE ∧ UNKNOWN = UNKNOWN et FALSE ∧ UNKNOWN = FALSE : le résultat n'est jamais TRUE." },
      { t: "Parce que NULL est faux", pourquoi: "NULL n'est pas une valeur de vérité : la comparaison avec NULL est UNKNOWN." },
      { t: "Parce que x n'est pas dans la liste", pourquoi: "Si x n'est pas dans la liste, le test serait vrai sans NULL." },
      { t: "Parce que SQL est classique", pourquoi: "SQL utilise trois valeurs." },
    ] },
    { id: "k21", niveau: 3, notions: ["sql", "tables-k"], type: "valeur-n", matrice: "K3", formule: "¬p ∧ ¬q", valuation: { p: "1", q: "½" }, consigne: "Une ligne SQL dont la condition vaut UNKNOWN est écartée. Quelle est la valeur ici ?" },
    { id: "k22", niveau: 3, notions: ["bochvar"], type: "qcm", question: "Quel est le motif principal de Bochvar en 1938 ?", options: [
      { t: "Traiter les paradoxes (Russell, le menteur) en leur donnant la valeur « dépourvu de sens »", juste: true, pourquoi: "C'est le titre même de son article." },
      { t: "Modéliser les calculs qui ne s'arrêtent pas", pourquoi: "C'est le motif de Kleene." },
      { t: "Traiter les futurs contingents", pourquoi: "C'est le motif de Łukasiewicz." },
      { t: "Axiomatiser la logique intuitionniste", pourquoi: "C'est l'affaire de Heyting et de Gödel." },
    ] },
    { id: "k23", niveau: 3, notions: ["tables-b", "comparaison"], type: "valeur-n", matrice: "B3", formule: "(p ∧ q) ∨ r", valuation: { p: "F", q: "A", r: "V" } },
    { id: "k24", niveau: 3, notions: ["comparaison", "tables-k"], type: "valeur-n", matrice: "K3", formule: "(p ∧ q) ∨ r", valuation: { p: "0", q: "½", r: "1" } },
    { id: "k25", niveau: 3, notions: ["comparaison"], type: "qcm", question: "Quelle phrase décrit la disjonction de McCarthy ?", options: [
      { t: "V ∨ A vaut V, mais A ∨ V vaut A : le calcul va de gauche à droite", juste: true, pourquoi: "Elle correspond au « ou » paresseux des langages de programmation ; elle n'est pas commutative." },
      { t: "V ∨ A et A ∨ V valent tous deux A", pourquoi: "C'est la disjonction de Bochvar : l'indéterminé contamine dans les deux sens." },
      { t: "V ∨ A et A ∨ V valent V", pourquoi: "C'est la disjonction de Kleene fort." },
      { t: "½ ∨ ½ vaut 1", pourquoi: "Dans toute logique à trois valeurs de ce chapitre, ½ ∨ ½ vaut ½ (le maximum)." },
    ] },
    { id: "k26", niveau: 3, notions: ["externe"], type: "qcm", question: "À quoi sert l'opérateur d'assertion de Bochvar ?", options: [
      { t: "À dire qu'une phrase est vraie sans contaminer le tout : il rend V si la phrase vaut V, et F si elle vaut A ou F", juste: true, pourquoi: "Les connecteurs externes sont des connecteurs classiques appliqués aux assertions." },
      { t: "À donner la valeur A à une phrase", pourquoi: "C'est l'inverse : il élimine A." },
      { t: "À définir la disjonction", pourquoi: "Ce n'est pas son rôle." },
      { t: "À rendre toute phrase vraie", pourquoi: "Il rend F à une phrase fausse ou dépourvue de sens." },
    ] },
    {
      "id": "sg3",
      "niveau": 3,
      "notions": [
        "troisieme-valeur"
      ],
      "type": "qcm",
      "question": "Pourquoi F ∧ A vaut-il A dans B3 alors que 0 ∧ ½ vaut 0 dans K3 ?",
      "options": [
        {
          "t": "Dans B3 la valeur A contamine tout composé ; dans K3 une composante fausse suffit à rendre la conjonction fausse",
          "juste": true,
          "pourquoi": "Ce sont deux lectures de la troisième valeur : un non-sens (qui se propage) contre une information manquante (que la composante fausse rend inutile)."
        },
        {
          "t": "Parce que A est plus grande que ½",
          "pourquoi": "Les deux ne se comparent pas ainsi ; c'est la règle de contamination qui décide."
        },
        {
          "t": "Parce que B3 n'a pas de négation",
          "pourquoi": "B3 a une négation ; elle laisse A en place."
        },
        {
          "t": "C'est une erreur de table : ces deux calculs devraient donner le même résultat",
          "pourquoi": "Les deux logiques n'ont pas les mêmes tables, et c'est voulu."
        }
      ]
    },
    { id: "k27", niveau: 4, notions: ["b-conseq", "comparaison"], type: "consequence-n", matrice: "B3", premisses: ["p"], conclusion: "p ∨ q" },
    { id: "k28", niveau: 4, notions: ["b-conseq"], type: "consequence-n", matrice: "B3", premisses: ["p ∧ q"], conclusion: "p" },
    { id: "k29", niveau: 4, notions: ["b-conseq"], type: "consequence-n", matrice: "B3", premisses: ["p ∧ ¬p"], conclusion: "q" },
    { id: "k30", niveau: 4, notions: ["b-conseq", "aucune"], type: "vraifaux", affirmation: "K3 et B3 ont les mêmes tautologies mais des conséquences différentes.", juste: true, pourquoi: "Aucune des deux n'a de tautologie ; mais $p ⊨ p ∨ q$ est valide dans K3 et non dans B3." },
    { id: "k31", niveau: 4, notions: ["projection"], type: "valeur-n", matrice: "K3", formule: "p → q", valuation: { p: "0", q: "½" }, consigne: "p : « Jean a un fils » (faux) ; q : « le fils de Jean est malade » (indéterminé). Valeur de « si p, alors q » dans K3 ?" },
    { id: "k32", niveau: 4, notions: ["projection"], type: "valeur-n", matrice: "B3", formule: "p → q", valuation: { p: "F", q: "A" }, consigne: "Même question dans B3." },
    { id: "k36", niveau: 4, notions: ["externe"], type: "vraifaux", affirmation: "Avec les connecteurs externes de Bochvar, on peut dire d'une phrase dénuée de sens qu'elle n'est pas vraie, et obtenir une phrase vraie, non dénuée de sens.", juste: true, pourquoi: "La négation externe de p vaut V quand p vaut A : elle parle de la vérité de p sans être contaminée par son non-sens." },
    { id: "k34", niveau: 5, notions: ["aucune"], type: "tautologie-n", matrice: "K3", formule: "(p ↔ ¬p) ∨ p ∨ ¬p" },
    { id: "k35", niveau: 5, notions: ["partiel", "monotonie"], type: "vraifaux", affirmation: "Pour calculer p ∨ q dans les tables de Kleene fort, il suffit qu'un seul des deux calculs rende 1, même si l'autre ne s'arrête pas.", juste: true, pourquoi: "C'est la raison d'être de 1 ∨ ½ = 1 : l'évaluation est parallèle." },
  ],
};
