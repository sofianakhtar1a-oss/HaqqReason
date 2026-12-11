import type { Chapitre, Exercice } from "../types";

const taut = (id: string, niveau: 1 | 2 | 3 | 4 | 5, notions: string[], matrice: string, formule: string, explication: string): Exercice => ({ id, niveau, notions, type: "tautologie-n", matrice, formule, explication });
const csq = (id: string, niveau: 1 | 2 | 3 | 4 | 5, notions: string[], matrice: string, premisses: string[], conclusion: string, explication: string): Exercice => ({ id, niveau, notions, type: "consequence-n", matrice, premisses, conclusion, explication });

/* Les exercices se présentent du niveau 1 au niveau 5 (le tri est stable : l'ordre d'écriture est gardé à niveau égal). */
const parNiveau = (l: Exercice[]): Exercice[] => [...l].sort((a, b) => a.niveau - b.niveau);

export const syllogismeDisjonctif: Chapitre = {
  id: "syllogisme-disjonctif",
  titre: "Le syllogisme disjonctif en question",
  resume: "Le syllogisme disjonctif (de $p ∨ q$ et $¬p$, $q$) refusé par la pertinence : le diagnostic d'équivoque contre l'argument de Lewis, la règle γ d'Ackermann (admissible dans E et R), les mondes cohérents, et les débats (Burgess, Read, Priest).",
  notions: [
    { id: "sd", nom: "Le syllogisme disjonctif : forme, histoire, validité classique" },
    { id: "lewis", nom: "L'argument de Lewis vu de la pertinence : quelle étape rejeter" },
    { id: "addition", nom: "L'addition $p → (p ∨ q)$, acceptée par R" },
    { id: "equivoque", nom: "Disjonction extensionnelle et intensionnelle : l'équivoque" },
    { id: "fission-sd", nom: "Le syllogisme disjonctif vaut pour la fission, comme un modus ponens" },
    { id: "gamma", nom: "La règle γ d'Ackermann et son admissibilité (Meyer et Dunn, 1969)" },
    { id: "admissible", nom: "Règle admissible contre règle dérivable" },
    { id: "coherent", nom: "Les mondes cohérents : où le syllogisme disjonctif préserve la vérité" },
    { id: "burgess", nom: "Burgess (1981) et la réponse de Belnap et Dunn" },
    { id: "read", nom: "Read (1981, 1988) et la défense de l'équivoque" },
    { id: "quasi", nom: "Priest : la quasi-validité ; autres voisins (K3, LP, FDE)" },
  ],
  sections: [
    {
      id: "forme",
      titre: "Le syllogisme disjonctif",
      blocs: [
        {
          b: "def",
          titre: "syllogisme disjonctif",
          t: [
            "Le **syllogisme disjonctif** (SD, en latin *modus tollendo ponens*) est le schéma d'inférence : de $p ∨ q$ et de $¬p$, on tire $q$. « Ou bien Zayd est à Laval, ou bien il est à Paris ; il n'est pas à Laval ; donc il est à Paris. »",
            "Sous forme de **thèse**, il s'écrit $((p ∨ q) ∧ ¬p) → q$ ; sous forme de **règle**, $p ∨ q, ¬p ⊢ q$. On ne confondra pas les deux (voir le chapitre « L'explosion et son refus » de la logique paraconsistante, qui insiste sur cette distinction pour l'explosion).",
          ],
        },
        {
          b: "p",
          t: "C'est l'un des raisonnements les plus anciens : les stoïciens en font le cinquième indémontrable de Chrysippe (voir le chapitre « La logique des stoïciens » de la logique « Syllogistique »). Les médiévaux l'appellent *modus tollendo ponens*. En logique classique il est valide, et il se démontre par la règle d'élimination de la disjonction et l'explosion (voir le chapitre « L'explosion et son refus »). Le refuser a donc un coût qu'il faut bien mesurer.",
        },
        {
          b: "p",
          t: "Pour la logique de la pertinence, c'est lui, et non l'addition ni l'élimination de la conjonction, le coupable dans la preuve de l'explosion. Ce chapitre examine pourquoi, ce qu'on peut sauver, et ce que les adversaires répondent.",
        },
        {
          b: "ex",
          titre: "deux exclusions successives : la preuve de Rāzī",
          t: "Fakhr al-Dīn al-Rāzī (m. 606/1210) prouve que les corps ne sont pas éternels par l'argument du mouvement et du repos (dalīl al-ḥaraka wa-l-sukūn). Soit $p$ : « les corps sont éternels », $q$ : « un corps éternel serait en mouvement » et $r$ : « un corps éternel serait en repos ». Si les corps étaient éternels, ils seraient en mouvement ou en repos ($p → (q ∨ r)$) ; or le mouvement éternel est impossible ($¬q$) et le repos éternel aussi ($¬r$) ; donc les corps ne sont pas éternels ($¬p$). Sous l'hypothèse $p$, on tire $q ∨ r$, puis le syllogisme disjonctif écarte $q$ (il reste $r$) et on contredit $r$ : deux exclusions successives, puis la négation de $p$. Les prémisses sont compatibles entre elles : la contradiction n'est que locale, sous l'hypothèse $p$.",
        },
      ],
    },
    {
      id: "lewis",
      titre: "L'argument de Lewis : quelle étape rejeter ?",
      blocs: [
        {
          b: "p",
          t: "On a vu (chapitre « L'explosion et son refus » de la logique paraconsistante) l'argument en trois pas que Lewis et Langford exposent en 1932 (il est en réalité bien plus ancien) : de $p ∧ ¬p$, on tire $p$ (élimination de $∧$), puis $p ∨ q$ (addition), puis, avec $¬p$, on conclut $q$ (syllogisme disjonctif). Un logicien de la pertinence a le choix entre quatre étapes à contester ; voici pourquoi il porte son choix sur la dernière.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Élimination de $∧$ : $(p ∧ q) → p$", t: "C'est un axiome de R. Le rejeter, ce serait rejeter qu'une conjonction implique ses membres. Intenable." },
            { titre: "Addition : $p → (p ∨ q)$", t: "C'est un axiome de R. Le rejeter (comme certains logiciens du contenu, Parry par exemple) obligerait à dire que « Zayd est à Laval » n'implique pas « Zayd est à Laval ou à Paris », ce que beaucoup jugent évident." },
            { titre: "Transitivité (la coupure)", t: "On l'a vérifiée (le suffixage est un axiome) : de $φ → ψ$ et $ψ → χ$ on tire $φ → χ$. Y renoncer ferait de la déduction une chaîne qui ne se compose plus." },
            { titre: "Syllogisme disjonctif", t: "$((p ∨ q) ∧ ¬p) → q$ n'est pas un théorème de R, comme le montrent RM3 (avec *p = ½*, *q = 0*) et le modèle à deux mondes du chapitre « La sémantique de Routley et Meyer »." },
          ],
        },
        {
          b: "table-n",
          matrice: "RM3",
          f: ["p → (p ∨ q)", "((p ∨ q) ∧ ¬p) → q"],
          colonnes: "toutes",
          legende: "L'addition est désignée sous toutes les valuations de RM3 ; le syllogisme disjonctif, sous une seule exception : *p = ½*, *q = 0*. C'est là que la pertinence « casse » la preuve de Lewis.",
        },
        {
          b: "p",
          t: "Il ne suffit pas de dire qu'on rejette l'étape ; il faut dire *pourquoi* elle est illégitime, sans quoi le rejet est ad hoc. C'est ce que fait la thèse d'Anderson et Belnap, qui accuse l'argument de Lewis d'**équivoque**.",
        },
      ],
    },
    {
      id: "equivoque",
      titre: "Le diagnostic d'équivoque",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « Les systèmes R et E » a distingué deux « ou » : la disjonction **extensionnelle** $p ∨ q$ (vraie quand l'un des membres l'est) et la disjonction **intensionnelle**, ou **fission**, *p + q* ≝ $¬p → q$ (« si ce n'est pas $p$, alors $q$ »). Chacun des deux « ou » a une logique différente.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Avec $∨$ (extensionnelle)", t: "L'**addition** vaut : $p → (p ∨ q)$ est un axiome. Le **syllogisme disjonctif** ne vaut pas : de $p ∨ q$ et $¬p$, on ne tire pas $q$ (il est possible que $p$ soit à la fois vraie et fausse)." },
            { titre: "Avec la fission (intensionnelle)", t: "Le **syllogisme disjonctif** vaut, trivialement : de $¬p$ et de $¬p → q$, on tire $q$ par modus ponens. L'**addition** ne vaut pas : $p → (¬p → q)$ est le paradoxe « le faux implique tout », rejeté par R." },
          ],
        },
        {
          b: "p",
          t: "L'argument de Lewis a donc besoin d'un « ou » qui satisfasse à la fois l'addition (au pas 2) et le syllogisme disjonctif (au pas 3). Aucun connecteur de R ne fait les deux : l'argument est valide *seulement si* le « ou » change de sens entre les deux pas. Voilà l'**équivoque**. Les trois colonnes du calcul se contrôlent sur RM3.",
        },
        {
          b: "table-n",
          matrice: "RM3",
          f: ["p → (¬p → q)", "(¬p → q) → (p ∨ q)", "(p ∨ q) → (¬p → q)"],
          legende: "Avec la fission, l'addition échoue (première formule : rejetée). La fission entraîne la disjonction extensionnelle (deuxième formule : désignée), mais la réciproque, qui est le syllogisme disjonctif sous forme de thèse (troisième formule), est rejetée. Les deux « ou » ne sont donc pas équivalents.",
        },
        {
          b: "thm",
          nom: "aucun « ou » ne valide à la fois addition et syllogisme disjonctif",
          t: "Dans R, il n'existe pas de formule $χ$ (construite à partir de $p$ et de $q$, et qui joue le rôle d'un « ou ») telle que $p → χ$ et $(χ ∧ ¬p) → q$ soient tous deux des théorèmes. (Sinon, avec la transitivité et l'élimination de $∧$, $(p ∧ ¬p) → q$ serait un théorème, ce qui contredit le partage des variables.)",
          preuve: "Supposons ces deux théorèmes. De $(p ∧ ¬p) → p$ (axiome) et $p → χ$, par suffixage, $(p ∧ ¬p) → χ$. Avec $(p ∧ ¬p) → ¬p$ (axiome), l'adjonction et l'axiome de conjonction donnent $(p ∧ ¬p) → (χ ∧ ¬p)$. Avec $(χ ∧ ¬p) → q$, par suffixage, on obtient $(p ∧ ¬p) → q$, qui n'a aucune variable commune : ce n'est pas un théorème de R. Donc l'hypothèse est fausse.",
        },
        {
          b: "rem",
          titre: "ce que le théorème dit et ne dit pas",
          t: "Il dit que, **dans R**, le dilemme est réel : on ne peut sauver à la fois l'addition et le syllogisme disjonctif pour un même connecteur. Il ne dit pas que la logique classique ait tort (elle identifie les deux « ou ») ; il dit que le prix de cette identification est l'explosion. Le débat porte sur l'équivalence de ces deux « ou » en français.",
        },
      ],
    },
    {
      id: "gamma",
      titre: "La règle γ d'Ackermann",
      blocs: [
        {
          b: "p",
          t: "Rejeter le syllogisme disjonctif comme thèse laisse une question : peut-on au moins le conserver pour des raisonnements qui ne font intervenir que des théorèmes ? La réponse est oui, et c'est la **règle γ**.",
        },
        {
          b: "def",
          titre: "règle γ",
          t: "La **règle γ** est la règle suivante : si $φ ∨ ψ$ est un théorème et si $¬φ$ est un théorème, alors $ψ$ est un théorème. Autrement dit, c'est le syllogisme disjonctif appliqué aux seuls théorèmes.",
        },
        {
          b: "histoire",
          titre: "d'Ackermann à Meyer et Dunn",
          t: [
            "**1956.** Wilhelm Ackermann pose *γ* comme règle primitive de son système de « l'implication rigoureuse » (*strenge Implikation*, système Π′), qui contient lui aussi l'addition et le rejet du syllogisme disjonctif sous forme de thèse.",
            "**1958.** Anderson et Belnap (« A Modification of Ackermann's Rigorous Implication ») abandonnent cette règle dans leur système E. Une question reste ouverte : γ est-elle *admissible* dans E, c'est-à-dire ajouterait-elle des théorèmes à E si on la lui donnait ?",
            "**1969.** Robert **Meyer** et J. Michael **Dunn** démontrent (« E, R and γ », *Journal of Symbolic Logic* 34) que γ est **admissible** dans E et dans R : l'ensemble des théorèmes de E (de R) est clos par γ. La démonstration est technique ; on la trouve dans *Entailment*, vol. I.",
          ],
        },
        {
          b: "thm",
          nom: "Meyer et Dunn, 1969",
          t: "Dans les systèmes E et R, si $φ ∨ ψ$ et $¬φ$ sont des théorèmes, alors $ψ$ est un théorème.",
          preuve: "Voir Meyer et Dunn (1969), repris dans Anderson et Belnap, *Entailment*, vol. I : la démonstration, longue, n'est pas reproduite ici.",
        },
        {
          b: "h",
          t: "Admissible, pas dérivable",
        },
        {
          b: "def",
          titre: "règle admissible, règle dérivable",
          t: [
            "Une règle est **dérivable** quand sa conclusion se déduit de ses prémisses *par les moyens du système*, que ces prémisses soient des théorèmes ou de simples hypothèses : elle vaut alors dans toute théorie du système. Pour le syllogisme disjonctif, cela donnerait un théorème comme $((p ∨ q) ∧ ¬p) → q$.",
            "Une règle est **admissible** quand elle n'ajoute aucun *théorème* : si ses prémisses sont des théorèmes, sa conclusion en est un. C'est une propriété plus faible : elle ne dit rien des prémisses qui ne sont pas des théorèmes.",
          ],
        },
        {
          b: "p",
          t: "Dans R, γ est admissible, mais elle n'est pas dérivable : le syllogisme disjonctif ne passe pas comme implication. Pour s'en convaincre, on prend des prémisses qui ne sont pas des théorèmes : dans le modèle à deux mondes du chapitre « La sémantique de Routley et Meyer », $p ∨ q$ et $¬p$ sont vraies au monde normal $n$, alors que $q$ y est fausse. Si le syllogisme était dérivable, cela ne pourrait pas arriver.",
        },
        {
          b: "p",
          t: "L'intérêt de γ est pratique et conceptuel. Pratique : dans les preuves de théorèmes (mathématiques, par exemple), R permet le raisonnement par disjonction de cas habituel, tant qu'on ne raisonne que sur des théorèmes. Conceptuel : elle montre que le rejet du syllogisme disjonctif n'est pas une paralysie, et que l'ensemble des théorèmes de R est, comme celui de la logique classique, cohérent et clos par γ.",
        },
        {
          b: "rem",
          titre: "γ et les théories contradictoires",
          t: "Dès qu'on travaille avec des hypothèses, γ n'est plus d'aucun secours : une théorie contradictoire de R (qui contient $p$ et $¬p$) n'est pas close par le syllogisme disjonctif. C'est justement le but : on veut que de telles théories ne soient pas triviales.",
        },
      ],
    },
    {
      id: "mondes",
      titre: "Où le syllogisme disjonctif vaut : les mondes cohérents",
      blocs: [
        {
          b: "p",
          t: "La sémantique de Routley et Meyer dit exactement *quand* le syllogisme disjonctif est sûr. On appelle **monde cohérent** un monde $a$ tel que *a ≤ a∗* (tout ce qui est vrai en $a$ l'est aussi en *a∗*). Dans un tel monde, aucune contradiction n'est vraie ; et le syllogisme disjonctif y préserve la vérité.",
        },
        {
          b: "thm",
          nom: "le syllogisme disjonctif aux mondes cohérents",
          t: "Dans un modèle de Routley-Meyer, si *a ≤ a∗*, $p ∨ q$ et $¬p$ vraies en $a$ entraînent $q$ vraie en $a$. En particulier c'est le cas dès que *a∗ = a*.",
          preuve: "Supposons $¬p$ vraie en $a$ : $p$ n'est pas vraie en *a∗*. Si $p$ était vraie en $a$, l'hérédité et *a ≤ a∗* la rendraient vraie en *a∗* : contradiction. Donc $p$ est fausse en $a$. Comme $p ∨ q$ est vraie en $a$, c'est que $q$ est vraie en $a$.",
        },
        {
          b: "p",
          t: "On retrouve donc ce que le chapitre précédent montrait par un modèle : le syllogisme disjonctif (comme l'explosion) ne peut échouer que dans les mondes **incohérents**, ceux où *a ≤ a∗* n'est pas vraie. Sa validité est « conditionnelle à la cohérence » : ce n'est pas un rejet pur et simple, c'est une précision du domaine où il est sûr.",
        },
        {
          b: "table-n",
          matrice: "K3",
          f: ["p ∨ q", "¬p"],
          legende: "Dans la logique paracomplète K3 (seule la valeur 1 est désignée), le syllogisme disjonctif est valide : quand $p ∨ q$ et $¬p$ valent 1, $p$ vaut 0 et $q$ vaut 1. K3 refuse le tiers exclu, non le syllogisme ; LP, FDE et R refusent le syllogisme (et gardent, pour LP et R, le tiers exclu). Ce sont les deux directions de la non-classicité (voir « L'explosion et son refus »).",
        },
      ],
    },
    {
      id: "debats",
      titre: "Les débats",
      blocs: [
        {
          b: "p",
          t: "La position relevantiste a été attaquée de plusieurs côtés, et défendue de plusieurs façons. Voici les positions principales, avec leurs références.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Burgess (1981) : une « fallacy »", t: "John Burgess (« Relevance : A Fallacy ? », *Notre Dame Journal of Formal Logic* 22) soutient, en substance, que les arguments des relevantistes contre le syllogisme disjonctif ne sont pas probants : mathématiciens et sens commun l'emploient sans cesse, et la distinction entre deux « ou » lui paraît introduite pour les besoins de la cause." },
            { titre: "Belnap et Dunn (1981) : le syllogisme est utilisable à bon escient", t: "Dans « Entailment and the Disjunctive Syllogism », Belnap et Dunn répondent qu'ils n'interdisent pas d'*utiliser* le syllogisme disjonctif. Ils disent qu'il n'est pas valide au sens strict de la conséquence logique, mais qu'il est sûr quand on a des raisons de croire l'information cohérente : c'est un raisonnement « avec précaution » (cf. Belnap, « A Useful Four-Valued Logic », 1977, pour l'ordinateur qui reçoit des données contradictoires)." },
            { titre: "Read (1981, 1988) : l'équivoque est réelle", t: "Stephen Read (« What is Wrong with Disjunctive Syllogism ? », *Analysis* 41, 1981 ; *Relevant Logic*, 1988) défend le diagnostic d'Anderson et Belnap : le « ou » du français qui sert au raisonnement par élimination est la fission, non la disjonction extensionnelle, qui est celle de l'addition. Quelqu'un qui asserte « il pleut ou il neige » pour la seule raison qu'il pleut ne peut donc pas, en apprenant qu'il ne pleut pas, conclure qu'il neige : son « ou » n'était pas celui du raisonnement par élimination. La réponse à Burgess est que le syllogisme naturel du français est bien un modus ponens déguisé." },
            { titre: "Priest : quasi-validité", t: "Graham Priest (*In Contradiction*, 2e éd. 2006) propose que le syllogisme disjonctif est **quasi-valide** : il préserve la vérité dans toute situation cohérente, c'est-à-dire presque partout. On a le droit de l'utiliser comme règle de raisonnement par défaut, en l'abandonnant quand une contradiction est en vue (les logiques adaptatives de Batens, et la logique minimalement inconsistante LPm de Priest, formalisent cette idée)." },
            { titre: "Les classiques", t: "Beaucoup, tenant à la validité inconditionnelle du syllogisme et de l'addition, répondent que l'explosion, loin d'être un défaut, est une conséquence acceptable : une contradiction est impossible et ce qui est impossible implique tout (Lewis lui-même, et, dans le même esprit, les logiciens médiévaux)." },
          ],
        },
        {
          b: "p",
          t: "Le désaccord est donc moins technique que philosophique : c'est un désaccord sur ce que « ou » signifie dans le raisonnement ordinaire, et sur la valeur du lien de contenu comme exigence de la validité. Les résultats techniques (les systèmes, la sémantique, la règle γ) fixent ce qui est possible ; ils ne tranchent pas le choix.",
        },
        {
          b: "retenir",
          t: [
            "Le **syllogisme disjonctif** ($p ∨ q$, $¬p$, donc $q$) est le pas de l'argument de Lewis que R refuse ; l'addition et l'élimination de $∧$ sont conservées.",
            "Diagnostic d'Anderson et Belnap : **équivoque**. Avec la disjonction extensionnelle $∨$, l'addition vaut mais pas le syllogisme ; avec la fission $¬p → q$, le syllogisme vaut (modus ponens) mais pas l'addition. Aucun connecteur de R ne fait les deux.",
            "La **règle γ** (d'Ackermann, 1956) : si $φ ∨ ψ$ et $¬φ$ sont des théorèmes, $ψ$ en est un. Elle est **admissible** dans E et R (Meyer et Dunn, 1969), pas dérivable.",
            "Sémantiquement, le syllogisme vaut aux **mondes cohérents** (*a ≤ a∗*) et échoue aux mondes incohérents.",
            "Les débats : Burgess (le rejet est mal fondé), Belnap et Dunn (utilisation prudente), Read (l'équivoque est réelle), Priest (quasi-validité).",
          ],
        },
      ],
    },
  ],
  exercices: parNiveau([
    {
      id: "e01",
      niveau: 1,
      notions: ["sd"],
      type: "qcm",
      question: "Quel schéma est le syllogisme disjonctif ?",
      options: [
        { t: "De $p ∨ q$ et $¬p$, on tire $q$", juste: true, pourquoi: "C'est le *modus tollendo ponens* : en supprimant un membre de la disjonction, on affirme l'autre." },
        { t: "De $p$, on tire $p ∨ q$", pourquoi: "C'est l'addition (introduction de la disjonction)." },
        { t: "De $p ∧ q$, on tire $p$", pourquoi: "C'est l'élimination de la conjonction." },
        { t: "De $p → q$ et $p$, on tire $q$", pourquoi: "C'est le modus ponens." },
      ],
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["sd"],
      type: "vraifaux",
      affirmation: "Le syllogisme disjonctif est valide en logique classique.",
      juste: true,
      pourquoi: "Si $p ∨ q$ est vraie et $¬p$ vraie, $p$ est fausse, donc $q$ est vraie : aucune valuation ne fournit de contre-exemple.",
    },
    csq("e03", 1, ["sd"], "classique", ["p ∨ q", "¬p"], "q", "Valide en logique classique : si $p$ est fausse et $p ∨ q$ vraie, $q$ est vraie."),
    csq("e03b", 2, ["sd"], "classique", ["p → (q ∨ r)", "¬q", "¬r"], "¬p", "Valide : si $p$ était vraie, $q ∨ r$ le serait ; $q$ étant fausse, $r$ serait vraie (syllogisme disjonctif), contre $¬r$. C'est la forme de la preuve de Rāzī."),
    csq("e04", 2, ["sd", "coherent"], "RM3", ["p ∨ q", "¬p"], "q", "Non valide : avec *p = ½* (« les deux ») et *q = 0*, $p ∨ q$ vaut ½ et $¬p$ vaut ½ (désignées) mais $q$ vaut 0. Le syllogisme disjonctif échoue dès que $p$ est à la fois vraie et fausse."),
    csq("e05", 2, ["sd", "quasi"], "K3", ["p ∨ q", "¬p"], "q", "Valide dans K3, où seule la valeur 1 est désignée : $¬p$ désignée force $p$ à 0, donc $q$ à 1. K3 refuse le tiers exclu, non le syllogisme."),
    csq("e06", 2, ["sd", "quasi"], "LP", ["p ∨ q", "¬p"], "q", "Non valide dans LP : avec $p$ valant B et $q$ valant F, les deux prémisses sont désignées (B) et la conclusion non. LP refuse le syllogisme disjonctif."),
    csq("e07", 2, ["sd", "quasi"], "FDE", ["p ∨ q", "¬p"], "q", "Non valide dans FDE : avec $p$ valant B et $q$ valant N, les prémisses sont désignées et la conclusion non."),
    {
      id: "e08",
      niveau: 2,
      notions: ["lewis"],
      type: "qcm",
      question: "Dans l'argument de Lewis ($p ∧ ¬p$, donc $p$, donc $p ∨ q$, donc $q$), quelle étape la logique de la pertinence rejette-t-elle ?",
      options: [
        { t: "Le dernier pas : le syllogisme disjonctif", juste: true, pourquoi: "R garde l'élimination de $∧$ et l'addition ; c'est le syllogisme disjonctif qu'elle rejette pour la disjonction extensionnelle." },
        { t: "Le premier pas : l'élimination de la conjonction", pourquoi: "C'est un axiome de R." },
        { t: "Le deuxième pas : l'addition", pourquoi: "C'est un axiome de R." },
        { t: "Aucun : R accepte l'explosion", pourquoi: "R rejette l'explosion ; c'est tout l'enjeu." },
      ],
    },
    taut("e09", 2, ["addition", "lewis"], "RM3", "p → (p ∨ q)", "L'addition est un axiome de R : valide dans RM3."),
    taut("e10", 2, ["lewis", "sd"], "RM3", "((p ∨ q) ∧ ¬p) → q", "Non valide : avec *p = ½* et *q = 0*, l'antécédent vaut ½ et le conséquent 0. Le syllogisme sous forme de thèse n'est pas un théorème de R."),
    taut("e11", 2, ["lewis"], "RM3", "(p ∧ ¬p) → p", "L'élimination de la conjonction est un axiome de R : valide dans RM3."),
    {
      id: "e12",
      niveau: 2,
      notions: ["equivoque"],
      type: "qcm",
      question: "En quoi consiste le diagnostic d'équivoque contre l'argument de Lewis ?",
      options: [
        { t: "Le « ou » qui valide l'addition (extensionnel) n'est pas celui qui valide le syllogisme (intensionnel)", juste: true, pourquoi: "L'argument n'est valide qu'en changeant de sens du « ou » entre le deuxième et le troisième pas." },
        { t: "Le « et » de $p ∧ ¬p$ est ambigu", pourquoi: "L'ambiguïté invoquée porte sur la disjonction, non sur la conjonction." },
        { t: "La négation change de sens", pourquoi: "La négation de R est la même d'un pas à l'autre." },
        { t: "L'argument contient une faute de syntaxe", pourquoi: "Il est syntaxiquement correct ; la critique est sémantique." },
      ],
    },
    {
      id: "e13",
      niveau: 3,
      notions: ["equivoque", "fission-sd"],
      type: "qcm",
      question: "Pourquoi le syllogisme disjonctif est-il valide pour la fission *p + q* ≝ $¬p → q$ ?",
      options: [
        { t: "Parce que de $¬p$ et de $¬p → q$, on tire $q$ par modus ponens", juste: true, pourquoi: "La fission est une implication dont l'antécédent est $¬p$ : le syllogisme devient un modus ponens." },
        { t: "Parce que la fission est équivalente à la disjonction", pourquoi: "Elle lui est strictement plus forte : elle entraîne $∨$, non l'inverse." },
        { t: "Parce que la fission n'a pas de négation", pourquoi: "Elle est définie avec une négation." },
        { t: "Parce que la fission est une conjonction", pourquoi: "La fission est une implication : elle n'a rien d'une conjonction." },
      ],
    },
    csq("e14", 3, ["fission-sd", "equivoque"], "RM3", ["¬p", "¬p → q"], "q", "Valide dans RM3 : c'est le modus ponens (de $¬p$ désignée et $¬p → q$ désignée, $q$ l'est). Pour la fission, le syllogisme disjonctif est un modus ponens et tient."),
    csq("e15", 3, ["fission-sd", "equivoque"], "RM3", ["p ∨ q", "¬p → q"], "q", "Non valide : avec *p = 1* et *q = 0*, $p ∨ q$ vaut 1 et $¬p → q$ vaut 1 (car *0 → 0 = 1*), mais la conclusion vaut 0. Il manque la prémisse $¬p$ : ni la disjonction ni la fission ne suffisent à elles seules."),
    taut("e16", 3, ["equivoque", "addition"], "RM3", "p → (¬p → q)", "Non valide : avec *p = ½* et *q = 0*, $¬p → q$ vaut *½ → 0 = 0* et *p → 0* aussi. L'addition échoue pour la fission : c'est le paradoxe « le faux implique tout » sous une autre forme."),
    taut("e17", 3, ["equivoque"], "RM3", "(¬p → q) → (p ∨ q)", "Valide : la fission entraîne la disjonction extensionnelle (de $¬p → q$, on tire $¬¬p ∨ q$, soit $p ∨ q$)."),
    taut("e18", 3, ["equivoque", "sd"], "RM3", "(p ∨ q) → (¬p → q)", "Non valide : avec *p = ½* et *q = 0*, la disjonction vaut ½ et la fission vaut 0. Cette thèse est le syllogisme disjonctif déguisé : l'accepter ferait de $∨$ et de la fission des synonymes."),
    {
      id: "e19",
      niveau: 4,
      notions: ["equivoque", "lewis"],
      type: "qcm",
      question: "Que dit le théorème selon lequel aucun « ou » ne valide à la fois l'addition et le syllogisme ?",
      options: [
        { t: "Un tel connecteur donnerait $(p ∧ ¬p) → q$, qui viole le partage des variables", juste: true, pourquoi: "En chaînant élimination de $∧$, addition et syllogisme, on obtient l'explosion, qui n'est pas un théorème de R." },
        { t: "Un tel connecteur serait contradictoire", pourquoi: "Il ne serait pas contradictoire mais rendrait R explosif." },
        { t: "Un tel connecteur est la fission", pourquoi: "La fission valide le syllogisme mais pas l'addition." },
        { t: "Un tel connecteur est la conjonction", pourquoi: "La conjonction n'est pas un « ou »." },
      ],
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["gamma"],
      type: "qcm",
      question: "Que dit la règle γ d'Ackermann ?",
      options: [
        { t: "Si $φ ∨ ψ$ et $¬φ$ sont des théorèmes, alors $ψ$ est un théorème", juste: true, pourquoi: "C'est le syllogisme disjonctif appliqué aux seuls théorèmes." },
        { t: "De $φ ∨ ψ$ et $¬φ$ (hypothèses quelconques), on déduit $ψ$", pourquoi: "C'est le syllogisme disjonctif sans restriction, que R refuse." },
        { t: "Si $φ$ est un théorème, $φ ∨ ψ$ en est un", pourquoi: "C'est l'addition appliquée à un théorème." },
        { t: "Si $φ → ψ$ et $φ$ sont des théorèmes, $ψ$ en est un", pourquoi: "C'est le modus ponens." },
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["gamma"],
      type: "vraifaux",
      affirmation: "La règle γ figure parmi les règles primitives du système E d'Anderson et Belnap.",
      juste: false,
      pourquoi: "Ackermann avait posé γ comme règle primitive de son système (1956), mais Anderson et Belnap l'abandonnent dans E (1958). C'est ensuite Meyer et Dunn (1969) qui montrent qu'elle reste admissible dans E : l'ajouter ne donnerait aucun théorème nouveau.",
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["gamma"],
      type: "nombre",
      question: "En quelle année Meyer et Dunn démontrent-ils que γ est admissible dans E et R ?",
      reponse: 1969,
      pourquoi: "L'article « E, R and γ » paraît dans le *Journal of Symbolic Logic* en 1969.",
    },
    {
      id: "e23",
      niveau: 4,
      notions: ["admissible", "gamma"],
      type: "qcm",
      question: "Quelle est la différence entre une règle admissible et une règle dérivable ?",
      options: [
        { t: "Une règle admissible n'ajoute aucun théorème ; une règle dérivable se démontre à partir de ses prémisses, théorèmes ou non", juste: true, pourquoi: "γ est admissible dans R (ses conclusions sont des théorèmes quand ses prémisses en sont), mais n'est pas dérivable : le syllogisme disjonctif échoue sur des prémisses qui ne sont pas des théorèmes." },
        { t: "Aucune : les deux notions coïncident", pourquoi: "Elles coïncident quand on a un théorème de la déduction ; en général non, et c'est justement le cas de γ." },
        { t: "Une règle dérivable n'ajoute aucun théorème", pourquoi: "C'est la définition d'une règle admissible." },
        { t: "Une règle admissible est toujours fausse", pourquoi: "Aucun lien avec la fausseté." },
      ],
    },
    {
      id: "e24",
      niveau: 4,
      notions: ["admissible", "gamma"],
      type: "vraifaux",
      affirmation: "Dans R, γ est une règle dérivable : $((p ∨ q) ∧ ¬p) → q$ est un théorème.",
      juste: false,
      pourquoi: "γ est admissible, non dérivable : la thèse $((p ∨ q) ∧ ¬p) → q$ n'est pas un théorème de R (RM3 la réfute).",
    },
    {
      id: "e25",
      niveau: 4,
      notions: ["coherent"],
      type: "qcm",
      question: "Dans un modèle de Routley-Meyer, quand le syllogisme disjonctif préserve-t-il la vérité en un monde $a$ ?",
      options: [
        { t: "Quand *a ≤ a∗* (monde cohérent)", juste: true, pourquoi: "Alors $¬p$ vraie en $a$ rend $p$ fausse en $a$ (sinon l'hérédité la rendrait vraie en *a∗*), et $p ∨ q$ donne $q$." },
        { t: "Toujours", pourquoi: "Il échoue dans les mondes incohérents (voir le contre-modèle de l'explosion)." },
        { t: "Jamais", pourquoi: "Il vaut dans tous les mondes cohérents." },
        { t: "Seulement aux mondes non normaux", pourquoi: "Il vaut aussi aux mondes normaux cohérents." },
      ],
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["coherent"],
      type: "vraifaux",
      affirmation: "Si *a∗ = a*, alors le syllogisme disjonctif préserve la vérité en $a$.",
      juste: true,
      pourquoi: "Dans ce cas *a ≤ a∗* (réflexivité de ≤) : le monde est cohérent, et le théorème s'applique. La négation s'y comporte comme la négation classique.",
    },
    {
      id: "e27",
      niveau: 3,
      notions: ["burgess"],
      type: "qcm",
      question: "Quelle est la thèse principale de Burgess (1981) contre les logiciens de la pertinence ?",
      options: [
        { t: "Le rejet du syllogisme disjonctif est mal motivé : on l'utilise sans cesse et la distinction des deux « ou » est ad hoc", juste: true, pourquoi: "Burgess voit dans la pertinence une « fallacy » : elle confond le lien de contenu avec la validité." },
        { t: "La pertinence est incohérente", pourquoi: "Burgess ne dit pas cela." },
        { t: "Le syllogisme disjonctif n'est pas valide en logique classique", pourquoi: "Il y est valide, et Burgess le défend." },
        { t: "La règle γ est fausse", pourquoi: "Elle est démontrée admissible (Meyer et Dunn)." },
      ],
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["burgess", "read"],
      type: "qcm",
      question: "Que répondent Belnap et Dunn (1981) à Burgess ?",
      options: [
        { t: "On peut utiliser le syllogisme disjonctif quand on a des raisons de croire l'information cohérente, sans qu'il soit valide au sens strict", juste: true, pourquoi: "Ils distinguent la validité de l'usage prudent : le raisonnement sûr en contexte cohérent." },
        { t: "Le syllogisme est valide pour la fission uniquement", pourquoi: "C'est la ligne de Read et d'Anderson-Belnap sur l'équivoque ; la réponse de Belnap et Dunn insiste sur l'usage en contexte cohérent." },
        { t: "Le syllogisme est invalide partout et ne doit jamais servir", pourquoi: "Ce n'est pas leur position : ils en permettent l'usage prudent." },
        { t: "Burgess a raison", pourquoi: "Ils lui répondent." },
      ],
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["read"],
      type: "vraifaux",
      affirmation: "Pour Read, le « ou » du français qui sert au syllogisme disjonctif est la fission, non la disjonction extensionnelle.",
      juste: true,
      pourquoi: "C'est le cœur de sa défense (1981, 1988) : le raisonnement ordinaire par « ou » est un modus ponens déguisé, valide parce que le « ou » y est intensionnel.",
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["quasi"],
      type: "qcm",
      question: "Que veut dire que le syllogisme disjonctif est « quasi-valide » (Priest) ?",
      options: [
        { t: "Il préserve la vérité dans toute situation cohérente, et peut donc servir par défaut tant qu'aucune contradiction n'est en vue", juste: true, pourquoi: "C'est une validité conditionnelle à la cohérence, qu'on abandonne quand une contradiction apparaît." },
        { t: "Il est valide en logique classique seulement", pourquoi: "La quasi-validité est une notion non classique." },
        { t: "Il est valide pour la fission", pourquoi: "C'est la thèse de Read, non de Priest." },
        { t: "Il est invalide mais joli", pourquoi: "Ce n'est pas une position philosophique." },
      ],
    },
    {
      id: "e31",
      niveau: 5,
      notions: ["quasi", "sd", "coherent"],
      type: "qcm",
      question: "Dans quelle logique le syllogisme disjonctif est-il valide alors que le tiers exclu ne l'est pas ?",
      options: [
        { t: "K3 (Kleene fort), logique paracomplète", juste: true, pourquoi: "Dans K3, quand $p ∨ q$ et $¬p$ valent 1, $q$ vaut 1 : le syllogisme est valide ; mais $p ∨ ¬p$ prend la valeur ½ : le tiers exclu échoue." },
        { t: "LP", pourquoi: "LP refuse le syllogisme et garde le tiers exclu : c'est le contraire." },
        { t: "FDE", pourquoi: "FDE refuse les deux." },
        { t: "La logique classique", pourquoi: "Elle garde les deux." },
      ],
    },
    {
      id: "e32",
      niveau: 5,
      notions: ["lewis", "equivoque", "gamma"],
      type: "qcm",
      question: "Quelle affirmation résume correctement la position de R sur la preuve de Lewis ?",
      options: [
        { t: "L'addition et l'élimination de $∧$ valent ; le syllogisme disjonctif n'est valide ni comme thèse ni comme règle dérivable, mais γ est admissible", juste: true, pourquoi: "C'est la position exacte : le syllogisme est rejeté sur des prémisses quelconques, conservé pour les théorèmes." },
        { t: "Les trois pas sont acceptés mais la transitivité est rejetée", pourquoi: "La transitivité est un axiome (le suffixage) de R." },
        { t: "L'addition est rejetée, le reste accepté", pourquoi: "L'addition est un axiome de R." },
        { t: "R accepte tout sauf la conclusion", pourquoi: "Cela exigerait de rejeter la transitivité, ce que R ne fait pas : le suffixage est un axiome." },
      ],
    },
  ]),
};
