import type { Chapitre, StructureSaisie } from "../types";

/** Cinq animaux : trois chats, un chien, un poisson. */
const animaux: StructureSaisie = {
  domaine: ["1", "2", "3", "4", "5"],
  predicats: {
    Chat: ["1", "2", "3"],
    Chien: ["4"],
    Poisson: ["5"],
    Noir: ["1", "2", "4"],
  },
};

/** Deux éléments, quatre noms : a et b nomment le même élément. */
const noms: StructureSaisie = {
  domaine: ["1", "2"],
  constantes: { a: "1", b: "1", c: "2" },
  predicats: { Poète: ["1"] },
};

/** Deux éléments, aucune propriété : rien ne distingue 1 de 2 sauf leur nom. */
const jumeaux: StructureSaisie = {
  domaine: ["1", "2"],
};

/** Pas de roi de France. */
const sansRoi: StructureSaisie = {
  domaine: ["1", "2", "3"],
  predicats: { Roi: [], Chauve: ["2"] },
};

/** Un seul roi, chauve. */
const roiChauve: StructureSaisie = {
  domaine: ["1", "2", "3"],
  predicats: { Roi: ["1"], Chauve: ["1", "2"] },
};

/** Deux rois, tous deux chauves. */
const deuxRois: StructureSaisie = {
  domaine: ["1", "2", "3"],
  predicats: { Roi: ["1", "2"], Chauve: ["1", "2"] },
};

export const identite: Chapitre = {
  id: "identite",
  titre: "L'identité et le dénombrement",
  resume: "Le signe =, ses propriétés et la loi de Leibniz ; « au moins », « au plus », « exactement » ; l'unicité, « le seul », « un autre » ; les descriptions définies de Russell ; = dans la déduction et dans les structures.",
  notions: [
    { id: "egal-def", nom: "Le signe = : sens, lecture, ≠" },
    { id: "est", nom: "Les emplois du mot « est » : identité, prédication, inclusion" },
    { id: "noms", nom: "Plusieurs noms pour un même objet" },
    { id: "proprietes", nom: "Réflexivité, symétrie, transitivité de =" },
    { id: "leibniz", nom: "Substituabilité des identiques (loi de Leibniz)" },
    { id: "indiscernables", nom: "Indiscernabilité et identité des indiscernables" },
    { id: "numerique", nom: "Au moins n, au plus n, exactement n" },
    { id: "unicite", nom: "L'unicité ∃! et ses formes équivalentes" },
    { id: "seul-autre", nom: "« Le seul », « un autre », « autre que », « tous les autres »" },
    { id: "russell", nom: "Descriptions définies de Russell" },
    { id: "portee-russell", nom: "Portée d'une description et négation" },
    { id: "deduction-egal", nom: "L'identité dans la déduction : =I et =E" },
    { id: "modeles-egal", nom: "Structures où = est l'identité : taille du domaine" },
    { id: "egal-contre-equiv", nom: "= contre ↔ contre ≡" },
  ],
  sections: [
    {
      id: "egal",
      titre: "Le signe =",
      blocs: [
        {
          b: "p",
          t: "Le langage du premier ordre peut s'enrichir d'un symbole spécial, le signe **=**. Il se lit « est identique à » ou « est le même que ». Avec lui, on écrit $a = b$ (« $a$ et $b$ sont un seul et même individu ») et sa négation $a ≠ b$, abréviation de $¬(a = b)$. Ce petit symbole fait faire un bond à l'expressivité : on peut compter, parler d'unicité, d'« un autre », de « le seul ».",
        },
        {
          b: "def",
          titre: "le signe =",
          t: [
            "$s = t$ est vraie dans une structure quand les termes $s$ et $t$ **désignent le même élément** du domaine. Ce n'est pas un prédicat comme les autres : on ne le choisit pas en construisant la structure, il est **fixé** une fois pour toutes. Dans toute structure, $x = y$ est vraie exactement pour les couples ($d$, $d$).",
            "On dit qu'on travaille avec **identité** (ou « avec égalité »). Le chapitre « Structures et vérité » parle de structures *normales* pour désigner celles où $=$ est interprété ainsi.",
          ],
        },
        {
          b: "piege",
          titre: "$=$, $↔$ et $≡$ : trois signes qui se ressemblent",
          t: [
            "Le signe $=$ relie deux **termes** (deux noms d'individus) et forme une formule atomique : $a = b$. Le biconditionnel $↔$ relie deux **formules** : $Fx ↔ Gx$. Le signe $≡$ appartient au métalangage et relie deux formules pour dire qu'elles ont toujours la même valeur. Mettre l'un à la place de l'autre produit des écritures sans sens : *F = G* n'est pas une formule du premier ordre, car *F* et *G* ne sont pas des termes.",
            "Dire que deux prédicats ont les mêmes éléments s'écrit $∀x(Fx ↔ Gx)$ ; dire qu'ils sont identiques demande de quantifier sur les prédicats eux-mêmes, ce que fait le second ordre (voir le chapitre « Quantifier sur les propriétés »). Pour les deux emplois du signe $=$ comme égalité entre valeurs, ou comme égalité entre formules, voir l'encadré « ↔, ⇔, ≡ et = » du chapitre « Les connecteurs, un par un »."
          ]
        },
        {
          b: "h",
          t: "Identité numérique, identité qualitative",
        },
        {
          b: "p",
          t: "En français, « identique » a deux sens. Deux jumeaux « identiques » se ressemblent trait pour trait, mais ils sont **deux** : c'est une identité **qualitative**. L'identité du signe $=$ est **numérique** : $a = b$ dit qu'il y a un seul individu, désigné de deux façons. Personne ne peut être identique à son jumeau au sens de $=$.",
        },
        {
          b: "h",
          t: "Le petit mot « est »",
        },
        {
          b: "p",
          t: "Le verbe « être » recouvre, en français comme dans les autres langues, au moins quatre fonctions que la logique sépare (Frege et Russell l'ont souligné).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Prédication", t: "« Socrate est sage » : $Sage(s)$. Un individu a une propriété." },
            { titre: "Identité", t: "« Cicéron est Tullius » : $c = t$. Deux noms, un individu. On peut permuter les deux termes." },
            { titre: "Inclusion", t: "« Le chat est un mammifère » : $∀x(Chat(x) → Mammifère(x))$. Une classe dans une autre." },
            { titre: "Existence", t: "« Dieu est », « il y a des licornes » : $∃x Licorne(x)$. Le verbe n'est pas un prédicat de plus." },
          ],
        },
        {
          b: "rem",
          t: "Pour trancher, on essaie de permuter : « Cicéron est Tullius » reste vraie en échangeant les noms (« Tullius est Cicéron ») ; « Socrate est sage » ne peut pas devenir « sage est Socrate » ; « le chat est un mammifère » non plus.",
        },
        {
          b: "h",
          t: "Plusieurs noms, un objet",
        },
        {
          b: "p",
          t: "Deux constantes différentes peuvent nommer le **même** individu : rien dans le langage n'oblige $a ≠ b$. C'est la remarque de Frege dans « Sens et dénotation » (1892) : « l'étoile du matin est l'étoile du soir » apprend quelque chose, alors que « l'étoile du soir est l'étoile du soir » ne dit rien. De même, les Anciens appelaient Hespérus l'astre du soir et Phosphorus l'astre du matin ; c'est la même planète, Vénus. Au niveau de la **dénotation** (ce que le nom désigne), les deux noms désignent le même objet, ce que $=$ exprime. Au niveau du **sens** (la façon de le désigner), ils diffèrent.",
        },
        {
          b: "structure",
          titre: "Deux noms, un individu",
          structure: noms,
          legende: "Le domaine a deux éléments, 1 et 2. Les constantes $a$ et $b$ nomment toutes deux l'élément 1 ; $c$ nomme l'élément 2. Seul 1 est poète.",
        },
        {
          b: "evaluateur-po",
          structure: noms,
          formules: ["a = b", "a = c", "a ≠ c", "Poète(a)", "Poète(b)", "Poète(c)"],
          legende: "$a = b$ est vraie : une seule personne portait les deux noms. Et ce qui est vrai de $a$ l'est de $b$.",
        },
        {
          b: "piege",
          titre: "il n'y a pas d'hypothèse du nom unique",
          t: "Si on écrit $a ≠ b$, c'est qu'on le **dit** : ce n'est jamais automatique. Un argument ne peut pas déduire $a ≠ b$ du seul fait que les lettres sont différentes. Pour dire que Marie et Pierre sont deux personnes, il faut l'écrire dans les prémisses.",
        },
        {
          b: "retenir",
          t: [
            "$s = t$ : les deux termes désignent le même individu ; $s ≠ t$ : deux individus.",
            "« Est » n'est pas toujours $=$ : prédication, identité, inclusion et existence se distinguent.",
            "Deux noms peuvent nommer le même objet.",
          ],
        },
      ],
    },
    {
      id: "proprietes",
      titre: "Les propriétés de l'identité",
      blocs: [
        {
          b: "p",
          t: "L'identité est la relation d'équivalence la plus fine qui soit, et elle est plus que cela. Les propriétés suivantes sont **valides** : vraies dans toute structure normale.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Réflexivité", t: "$∀x x = x$. Tout individu est identique à lui-même." },
            { titre: "Symétrie", t: "$∀x∀y(x = y → y = x)$. Si $x$ est identique à $y$, $y$ est identique à $x$." },
            { titre: "Transitivité", t: "$∀x∀y∀z((x = y ∧ y = z) → x = z)$. Les identiques d'un même individu sont identiques entre eux." },
            { titre: "Congruence des fonctions", t: "$∀x∀y(x = y → f(x) = f(y))$. Remplacer un argument par un identique ne change pas le résultat." },
          ],
        },
        {
          b: "rem",
          t: "La relation $≠$ n'a pas toutes ces propriétés : elle est **symétrique** et **irréflexive** ($∀x ¬(x ≠ x)$ est valide : nul n'est différent de lui-même), mais **pas transitive** : $a ≠ b$ et $b ≠ c$ n'entraînent pas $a ≠ c$ (prends $c$ identique à $a$).",
        },
        {
          b: "h",
          t: "La loi de Leibniz",
        },
        {
          b: "p",
          t: "La propriété la plus profonde de l'identité est que des identiques sont **interchangeables** : ce qui est vrai de l'un l'est de l'autre. On l'appelle **loi de Leibniz**, ou principe d'**indiscernabilité des identiques**.",
        },
        {
          b: "thm",
          nom: "loi de Leibniz (schéma)",
          t: "Pour toute formule $φ(x)$ : $∀x∀y(x = y → (φ(x) → φ(y)))$. Autrement dit, $a = b$ et $φ(a)$ entraînent $φ(b)$.",
          preuve: "Si $x$ et $y$ désignent le même élément, $φ(x)$ et $φ(y)$ sont évaluées sur le même élément du domaine : elles ont la même valeur. Une démonstration par induction sur $φ$ rend cet argument précis.",
        },
        {
          b: "argument",
          premisses: ["a = b", "Poète(a)"],
          conclusion: "Poète(b)",
          legende: "La loi de Leibniz en action : $a$ et $b$ désignent le même individu, donc ce qui est vrai de l'un est vrai de l'autre.",
        },
        {
          b: "p",
          t: "C'est un **schéma** : il y a une loi par formule $φ$, car la logique du premier ordre ne peut pas quantifier sur les propriétés elles-mêmes. Dans une logique **du second ordre**, on peut dire en une seule formule *∀x∀y(x = y → ∀X(Xx → Xy))*, où *X* parcourt les propriétés.",
        },
        {
          b: "piege",
          titre: "la substitution échoue dans certains contextes",
          t: [
            "« Marie croit que Cicéron est romain » et « Cicéron est Tullius » n'entraînent pas « Marie croit que Tullius est romain » : Marie peut ignorer l'identité. De même « il est nécessaire que 9 soit plus grand que 7 » et « 9 est le nombre des planètes » (dans l'ancienne manière de compter) ne donnent pas « il est nécessaire que le nombre des planètes soit plus grand que 7 ».",
            "Les verbes de croyance, de savoir, la nécessité, les citations créent des contextes **opaques** : $=$ ne s'y substitue pas librement. La loi de Leibniz vaut dans le langage du premier ordre, où tout est **extensionnel** (seule compte la valeur de vérité) ; les logiques modales et épistémiques ont leurs propres chapitres.",
          ],
        },
        {
          b: "h",
          t: "L'identité des indiscernables",
        },
        {
          b: "p",
          t: "La réciproque de la loi de Leibniz est plus contestée : si $a$ et $b$ ont **exactement les mêmes propriétés**, sont-ils identiques ? C'est le principe de l'**identité des indiscernables**, attribué à Leibniz (*Discours de métaphysique*, § 9, 1686). Dans une logique du second ordre, on le prend comme *définition* : $x = y$ ssi *∀X(Xx ↔ Xy)*.",
        },
        {
          b: "structure",
          titre: "Deux jumeaux",
          structure: jumeaux,
          legende: "Deux éléments, 1 et 2, sans aucune propriété ni relation : aucune formule qui n'emploie que $=$ ne les distingue.",
        },
        {
          b: "p",
          t: "Dans cette structure, 1 et 2 sont deux, mais rien dans le langage ne les distingue : toute formule $φ(x)$ ne contenant que $=$ a la même valeur pour 1 et pour 2 (on peut échanger 1 et 2 sans que rien ne change). Le philosophe Max Black avait imaginé en 1952 deux sphères de fer identiques dans un univers vide, pour mettre en cause le principe. Attention à ce que « discernable » veut dire. Si l'on compte $=$ parmi les formules, le principe est trivial : $x$ est discernable de $y$ par la formule $z = x$. Il n'a de contenu que relativement aux **autres** propriétés, celles que disent les prédicats du langage ; or ici le langage n'en a aucun, et 1 et 2 sont distincts sans être discernables. Le principe n'est donc pas une loi logique.",
        },
        {
          b: "retenir",
          t: [
            "$=$ est réflexive, symétrique, transitive, et se substitue partout dans un contexte extensionnel.",
            "$≠$ est symétrique et irréflexive, mais pas transitive.",
            "Les identiques sont indiscernables (valide, schéma) ; l'inverse est un principe philosophique, non une loi logique.",
          ],
        },
      ],
    },
    {
      id: "denombrer",
      titre: "Compter avec l'identité",
      blocs: [
        {
          b: "p",
          t: "Sans le signe $=$, aucune formule ne peut dire « il y a au moins deux $F$ » : $∃x∃y(Fx ∧ Fy)$ est vraie dès qu'il y a **un** $F$, puisque $x$ et $y$ peuvent désigner le même élément. Avec $=$, on exige que les témoins soient **différents**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Au moins un", t: "$∃x Fx$." },
            { titre: "Au moins deux", t: "$∃x∃y(Fx ∧ Fy ∧ x ≠ y)$." },
            { titre: "Au moins trois", t: "$∃x∃y∃z(Fx ∧ Fy ∧ Fz ∧ x ≠ y ∧ x ≠ z ∧ y ≠ z)$. Trois inégalités : toutes les paires." },
            { titre: "Au moins n", t: "$n$ quantificateurs $∃$, les $n$ conditions $F$, et les *n(n − 1)/2* inégalités entre toutes les paires." },
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Au plus un", t: "$∀x∀y((Fx ∧ Fy) → x = y)$. Deux éléments $F$ quelconques sont égaux." },
            { titre: "Au plus deux", t: "$∀x∀y∀z((Fx ∧ Fy ∧ Fz) → (x = y ∨ x = z ∨ y = z))$. Parmi trois éléments $F$, deux sont égaux." },
            { titre: "Au plus n", t: "Il n'y a pas $n$ + 1 éléments $F$ distincts : c'est la négation de « au moins $n$ + 1 ». Une formule universelle à $n$ + 1 quantificateurs et la disjonction de toutes les égalités." },
          ],
        },
        {
          b: "thm",
          nom: "au plus n, c'est la négation de au moins n+1",
          t: "« Au plus un » équivaut à $¬∃x∃y(Fx ∧ Fy ∧ x ≠ y)$, et de façon générale « au plus $n$ » à la négation de « au moins $n$ + 1 ».",
          preuve: "Par dualité des quantificateurs et De Morgan : $¬∃x∃y(Fx ∧ Fy ∧ x ≠ y)$ équivaut à $∀x∀y¬(Fx ∧ Fy ∧ x ≠ y)$, puis à $∀x∀y((Fx ∧ Fy) → x = y)$ (on a utilisé $¬(A ∧ ¬B) ≡ A → B$ avec $B$ pour $x = y$).",
        },
        {
          b: "def",
          titre: "exactement n",
          t: [
            "« Exactement $n$ » = « au moins $n$ » et « au plus $n$ ». Pour $n$ = 2 : $∃x∃y(Fx ∧ Fy ∧ x ≠ y ∧ ∀z(Fz → (z = x ∨ z = y)))$.",
            "Cette forme est **plus courte** que la conjonction de deux formules : on nomme les deux témoins, on les dit distincts, et on dit que tout $F$ est l'un d'eux. En général, pour $n$ témoins : $n$ quantificateurs $∃$, les $n$ conditions $F$, les inégalités deux à deux, puis une clause « tout $F$ est l'un des $n$ ».",
            "Pour $n$ = 1, c'est $∃!x Fx$ ; pour $n$ = 0, c'est $¬∃x Fx$.",
          ],
        },
        {
          b: "structure",
          titre: "Des animaux",
          structure: animaux,
          legende: "Cinq animaux : trois chats (1, 2, 3), un chien (4), un poisson (5). Les animaux 1, 2 et 4 sont noirs.",
        },
        {
          b: "evaluateur-po",
          structure: animaux,
          formules: [
            "∃x∃y(Chat(x) ∧ Chat(y) ∧ x ≠ y)",
            "∃x∃y∃z(Chat(x) ∧ Chat(y) ∧ Chat(z) ∧ x ≠ y ∧ x ≠ z ∧ y ≠ z)",
            "∀x∀y((Chien(x) ∧ Chien(y)) → x = y)",
            "∀x∀y((Chat(x) ∧ Chat(y)) → x = y)",
            "∃x∃y(Chat(x) ∧ Chat(y))",
            "∃x∃y∃z(Noir(x) ∧ Noir(y) ∧ Noir(z) ∧ x ≠ y ∧ x ≠ z ∧ y ≠ z) ∧ ∀x∀y∀z∀w((Noir(x) ∧ Noir(y) ∧ Noir(z) ∧ Noir(w)) → (x = y ∨ x = z ∨ x = w ∨ y = z ∨ y = w ∨ z = w))",
          ],
          legende: "Au moins deux chats (vrai), au moins trois (vrai), au plus un chien (vrai), au plus un chat (faux), la formule sans inégalité (vraie, et trompeuse), exactement trois animaux noirs (vrai).",
        },
        {
          b: "piege",
          titre: "oublier les inégalités",
          t: [
            "Pour « au moins trois », il faut **trois** inégalités, pas deux : $x ≠ y$, $x ≠ z$ et $y ≠ z$. Sans $y ≠ z$, on peut avoir $y = z$.",
            "Autre piège : « deux » est ambigu en français. « J'ai deux frères » dit souvent *exactement* deux ; « il faut deux personnes pour jouer » dit *au moins* deux. On choisit selon le contexte.",
          ],
        },
        {
          b: "rem",
          t: "Chaque énoncé de dénombrement est écrit à la main, pour chaque $n$. Aucune formule ne dit « il y a un nombre fini de $F$ » : il faudrait une disjonction infinie. Le chapitre « Théories et modèles » en explique la raison (compacité).",
        },
        {
          b: "retenir",
          t: [
            "Au moins $n$ : $n$ témoins deux à deux différents. Au plus $n$ : parmi $n$ + 1 éléments $F$, deux sont égaux.",
            "Exactement $n$ = au moins $n$ + au plus $n$.",
            "Sans $≠$, $∃x∃y(Fx ∧ Fy)$ ne dit pas « deux ».",
          ],
        },
      ],
    },
    {
      id: "unicite",
      titre: "L'unicité",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « Le langage du premier ordre » a introduit $∃!x φ$ comme abréviation de $∃x(φ(x) ∧ ∀y(φ(y) → y = x))$, et celui sur les quantificateurs en a montré le sens (existence et unicité). En voici les formes équivalentes ; on s'en sert selon le contexte, en démonstration ou en traduction.",
        },
        {
          b: "thm",
          nom: "trois formes de ∃!",
          t: "Les trois formules suivantes sont équivalentes : (1) $∃x(φ(x) ∧ ∀y(φ(y) → y = x))$ ; (2) $∃x∀y(φ(y) ↔ y = x)$ ; (3) $∃x φ(x) ∧ ∀x∀y((φ(x) ∧ φ(y)) → x = y)$.",
          preuve: [
            "(1) ⇒ (2) : soit $x$ le témoin ; pour tout $y$, si $φ(y)$ alors $y = x$ ; et si $y = x$ alors $φ(y)$ par la loi de Leibniz, puisque $φ(x)$. (2) ⇒ (1) : prendre $y = x$ dans (2) donne $φ(x)$ ; et $φ(y) → y = x$ est un sens de l'équivalence.",
            "(1) ⇒ (3) : l'existence est donnée ; si $φ(a)$ et $φ(b)$, alors $a = x$ et $b = x$, donc $a = b$. (3) ⇒ (1) : soit $x$ un témoin de $∃x φ$ ; tout $y$ qui satisfait $φ$ est égal à $x$ par l'unicité.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Forme (1) : un témoin, et tout autre lui est égal", t: "La plus fréquente en traduction : « il y a un $F$, et tout $F$ est lui »." },
            { titre: "Forme (2) : les F sont exactement lui", t: "$φ(y) ↔ y = x$ : la classe $F$ est le singleton de $x$. Pratique pour définir « le » $F$." },
            { titre: "Forme (3) : existence et unicité séparées", t: "Utile en démonstration, quand on prouve les deux moitiés séparément." },
          ],
        },
        {
          b: "p",
          t: "La négation de $∃!x φ$ a deux visages : il n'y a **aucun** élément qui satisfait $φ$, ou il y en a **au moins deux**. On le voit avec la forme (3) : $¬∃x φ ∨ ∃x∃y(φ(x) ∧ φ(y) ∧ x ≠ y)$.",
        },
        {
          b: "piege",
          titre: "∃!x Fx ∧ ∃!x Gx n'est pas ∃!x(Fx ∧ Gx)",
          t: "« Il y a un seul poète et un seul peintre » ($∃!x Poète(x) ∧ ∃!x Peintre(x)$) est une chose ; « il y a un seul poète-peintre » ($∃!x(Poète(x) ∧ Peintre(x))$) en est une autre. De même, $∃!x(Fx ∨ Gx)$ n'est pas $∃!x Fx ∨ ∃!x Gx$ : le premier compte dans la réunion des deux classes. Lis toujours quel est le prédicat sous le $∃!$.",
        },
        {
          b: "retenir",
          t: [
            "$∃!x φ$ ≡ existence + unicité ≡ $∃x∀y(φ(y) ↔ y = x)$.",
            "Sa négation : aucun, ou au moins deux.",
          ],
        },
      ],
    },
    {
      id: "autres",
      titre: "Le seul, un autre, autre que",
      blocs: [
        {
          b: "p",
          t: "Les mots « seul », « autre », « d'autre », « autre que », « tous les autres » demandent de comparer deux individus, donc d'employer $=$ ou $≠$.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le seul (seul F)", t: "« Pierre est le seul à dormir » ou « seul Pierre dort » : $Dp ∧ ∀x(Dx → x = p)$. Deux clauses : Pierre dort, et nul autre." },
            { titre: "Quelqu'un d'autre", t: "« Quelqu'un d'autre que Pierre dort » : $∃x(x ≠ p ∧ Dx)$." },
            { titre: "Personne d'autre", t: "« Personne d'autre que Pierre ne dort » : $¬∃x(x ≠ p ∧ Dx)$, c'est-à-dire $∀x(Dx → x = p)$." },
            { titre: "Tous les autres", t: "« Marie aime tous les autres » : $∀x(x ≠ m → A(m, x))$. Pas $∀x A(m, x)$, qui inclut $m$ elle-même." },
            { titre: "Autre que lui-même", t: "« Tout le monde aime quelqu'un d'autre » : $∀x∃y(y ≠ x ∧ A(x, y))$." },
            { titre: "Chacun d'eux, les deux", t: "« Il y a deux filles, et elles sont amies » : $∃x∃y(Fx ∧ Fy ∧ x ≠ y ∧ Ami(x, y))$ si on ne dit pas qu'elles sont les seules ; avec « exactement deux », on y ajoute la clause $∀z(Fz → (z = x ∨ z = y))$." },
          ],
        },
        {
          b: "h",
          t: "Le plus grand, le premier : les superlatifs",
        },
        {
          b: "p",
          t: "« Le plus grand » demande d'écarter l'individu lui-même de la comparaison : « Marie est la plus grande » se dit $∀x(x ≠ m → Pg(m, x))$, avec $Pg(x, y)$ : « $x$ est plus grand que $y$ » ; on exclut $m$ pour ne pas dire qu'elle est plus grande qu'elle-même, ce qu'aucune relation d'ordre strict n'autorise. On ajoute éventuellement l'unicité : « la plus grande » est d'ordinaire **unique**, et une telle phrase se traite alors comme une description définie.",
        },
        {
          b: "retenir",
          t: [
            "« Seul $a$ est $G$ » : $Ga ∧ ∀x(Gx → x = a)$.",
            "« Un autre » demande $≠$ ; « personne d'autre » : $¬∃x(x ≠ a ∧ φ)$.",
            "Dans « tous les autres », il faut écarter l'individu de référence.",
          ],
        },
      ],
    },
    {
      id: "russell",
      titre: "Les descriptions définies de Russell",
      blocs: [
        {
          b: "p",
          t: "« L'actuel roi de France est chauve. » Cette phrase est-elle vraie ? Fausse ? Il n'y a pas de roi de France ; on ne sait pas à qui s'applique « chauve ». Une **description définie** est une expression « le $F$ » qui prétend désigner **un** individu par une propriété. Faut-il les traiter comme des noms propres (constantes), ce qui rend la phrase sans objet quand il n'y a pas de roi ?",
        },
        {
          b: "histoire",
          titre: "Russell, « De la dénotation » (1905)",
          t: [
            "Bertrand Russell répond que « le $F$ » n'est pas un nom : c'est une phrase **déguisée**, qui affirme trois choses. La phrase « le $F$ est $G$ » dit : (1) il y a au moins un $F$ ; (2) il y a au plus un $F$ ; (3) cet individu est $G$.",
            "Quand il n'y a pas de roi, la phrase est donc simplement **fausse**, parce que la condition d'existence n'est pas remplie, et non dépourvue de sens. Cette analyse a été un modèle de la philosophie analytique.",
          ],
        },
        {
          b: "def",
          titre: "la description définie de Russell",
          t: [
            "« **Le $F$ est $G$** » se traduit $∃x(Fx ∧ ∀y(Fy → y = x) ∧ Gx)$ : il existe un $F$, tout $F$ lui est identique, et il est $G$.",
            "Forme équivalente, plus courte : $∃x(∀y(Fy ↔ y = x) ∧ Gx)$ (le $F$ est exactement $x$, et $x$ est $G$).",
          ],
        },
        {
          b: "thm",
          nom: "« le F est G » = un seul F, et tous les F sont G",
          t: "$∃x(Fx ∧ ∀y(Fy → y = x) ∧ Gx) ≡ ∃!x Fx ∧ ∀x(Fx → Gx)$.",
          preuve: "De gauche à droite : le témoin $x$ est l'unique $F$, donc $∃!x Fx$ ; et tout $F$ lui est égal, donc est $G$. De droite à gauche : $∃!x Fx$ donne un unique $F$, noté $x$, qui est $G$ car tous les $F$ sont $G$.",
        },
        {
          b: "evaluateur-po",
          structure: sansRoi,
          formules: [
            "∃x(Roi(x) ∧ ∀y(Roi(y) → y = x) ∧ Chauve(x))",
            "¬∃x(Roi(x) ∧ ∀y(Roi(y) → y = x) ∧ Chauve(x))",
            "∃x(Roi(x) ∧ ∀y(Roi(y) → y = x) ∧ ¬Chauve(x))",
          ],
          legende: "Aucun roi dans ce domaine. « Le roi est chauve » est fausse ; « il est faux que le roi soit chauve » est vraie ; « le roi n'est pas chauve » (il existe un unique roi, et il n'est pas chauve) est fausse.",
        },
        {
          b: "h",
          t: "Où se met la négation : la portée d'une description",
        },
        {
          b: "p",
          t: "« Le roi de France n'est pas chauve » est ambiguë, et c'est l'un des grands succès de la théorie de Russell que de rendre cette ambiguïté visible. La négation peut porter sur toute la phrase (portée **large**) ou seulement sur « chauve » (portée **étroite**).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Portée large : il est faux que le roi soit chauve", t: "$¬∃x(Rx ∧ ∀y(Ry → y = x) ∧ Cx)$. Vraie quand il n'y a pas de roi : « il n'est pas vrai que… » est vrai faute d'objet. C'est la négation de la phrase de départ." },
            { titre: "Portée étroite : le roi existe, et n'est pas chauve", t: "$∃x(Rx ∧ ∀y(Ry → y = x) ∧ ¬Cx)$. Fausse quand il n'y a pas de roi : elle affirme l'existence. Les deux lectures se séparent donc dans un monde sans roi." },
          ],
        },
        {
          b: "evaluateur-po",
          structure: roiChauve,
          formules: [
            "∃x(Roi(x) ∧ ∀y(Roi(y) → y = x) ∧ Chauve(x))",
            "¬∃x(Roi(x) ∧ ∀y(Roi(y) → y = x) ∧ Chauve(x))",
            "∃x(Roi(x) ∧ ∀y(Roi(y) → y = x) ∧ ¬Chauve(x))",
          ],
          legende: "Un seul roi, qui est chauve : les deux négations sont fausses.",
        },
        {
          b: "evaluateur-po",
          structure: deuxRois,
          formules: [
            "∃x(Roi(x) ∧ ∀y(Roi(y) → y = x) ∧ Chauve(x))",
            "¬∃x(Roi(x) ∧ ∀y(Roi(y) → y = x) ∧ Chauve(x))",
            "∃x(Roi(x) ∧ ∀y(Roi(y) → y = x) ∧ ¬Chauve(x))",
          ],
          legende: "Deux rois, tous deux chauves : l'unicité échoue. « Le roi est chauve » est fausse, sa négation de portée large est vraie, et la lecture à portée étroite est fausse.",
        },
        {
          b: "rem",
          t: [
            "Russell traite ainsi « le roi de France n'est pas chauve » : fausse à portée étroite, vraie à portée large. Il n'y a ni trou de valeur de vérité, ni objet inexistant.",
            "Frege (1892) puis Strawson (« Sur la référence », 1950) répondent autrement : la phrase **présuppose** qu'il y a un roi ; s'il n'y en a pas, elle n'est ni vraie ni fausse. Donnellan (1966) distingue deux emplois : *attributif* (« l'assassin de Dupont, quel qu'il soit, est fou ») et *référentiel* (« l'homme qui boit un martini », désignant quelqu'un). Russell analyse le premier ; le second est discuté. Ces questions relèvent de la philosophie du langage ; le chapitre ne tranche pas.",
          ],
        },
        {
          b: "h",
          t: "Plusieurs descriptions, relations, noms propres",
        },
        {
          b: "liste",
          items: [
            "**Deux descriptions** : « Le père de Marie aime le frère de Paul » : $∃x(Père(x, m) ∧ ∀y(Père(y, m) → y = x) ∧ ∃z(Frère(z, p) ∧ ∀w(Frère(w, p) → w = z) ∧ Aime(x, z)))$. Chaque description a sa clause d'unicité.",
            "**Identité informative** : « Scott est l'auteur de Waverley » n'est pas une prédication ordinaire : c'est une identité entre Scott et la description, soit $∃x(Auteur(x) ∧ ∀y(Auteur(y) → y = x) ∧ x = s)$. C'était l'exemple de Russell.",
            "**Existence** : « Le roi de France n'existe pas » se dit $¬∃x(Roi(x) ∧ ∀y(Roi(y) → y = x))$, soit $¬∃!x Roi(x)$ : aucun, ou plusieurs.",
            "**Noms propres** : Russell soutient que la plupart des noms propres ordinaires (« Aristote ») abrègent aussi des descriptions. Kripke (1972) le conteste, avec ses arguments modaux. Ici, on garde les constantes pour les noms propres.",
          ],
        },
        {
          b: "rem",
          t: "On peut aussi introduire un symbole de fonction partielle ou un opérateur *ι* (« l'unique $x$ tel que… ») pour former des termes de description ; mais cela suppose de décider ce que vaut le terme quand l'unicité échoue. La théorie de Russell évite ce choix en éliminant les descriptions : ce sont des **définitions contextuelles**. Le chapitre « Fonctions et termes » compare ces traitements.",
        },
        {
          b: "retenir",
          t: [
            "« Le $F$ est $G$ » : il y a un $F$, un seul, et il est $G$.",
            "Négation à portée large (« il est faux que… ») ou étroite (« le $F$ existe et n'est pas $G$ »).",
            "Sans roi, « le roi est chauve » est fausse, et « il est faux que le roi soit chauve » est vraie.",
          ],
        },
      ],
    },
    {
      id: "deduction",
      titre: "L'identité en déduction naturelle",
      blocs: [
        {
          b: "p",
          t: "Le signe $=$ s'accompagne de deux règles. Elles s'ajoutent à celles des connecteurs et des quantificateurs vues au chapitre « La déduction naturelle du premier ordre » (on y renvoie pour ce qui n'est pas propre à l'identité).",
        },
        {
          b: "cartes",
          items: [
            { titre: "=I (introduction)", t: "On peut écrire $t = t$ à n'importe quelle ligne, sans rien citer, pour tout terme $t$ : l'identité est réflexive. Dans le moteur, la règle s'appelle *egalI*." },
            { titre: "=E (élimination)", t: "De $s = t$ et de $φ(s)$, on tire $φ(t)$ : on remplace $s$ par $t$ dans une partie ou dans toutes ses occurrences. C'est la loi de Leibniz en règle. Dans le moteur : *egalE*." },
          ],
        },
        {
          b: "p",
          t: "La règle *=E* est **souple** : on peut ne remplacer qu'une partie des occurrences. C'est ce qui permet de retrouver la symétrie et la transitivité, qui ne sont pas des règles à part.",
        },
        {
          b: "preuve",
          premisses: ["a = b"],
          conclusion: "b = a",
          lignes: [
            ["a = b", 0, "hyp"],
            ["a = a", 0, "egalI"],
            ["b = a", 0, "egalE", 1, 2],
          ],
          l: "po",
          legende: "**Symétrie.** On part de $a = a$ (=I), puis, grâce à $a = b$, on remplace le premier $a$ par $b$ : $b = a$.",
        },
        {
          b: "preuve",
          premisses: ["a = b", "b = c"],
          conclusion: "a = c",
          lignes: [
            ["a = b", 0, "hyp"],
            ["b = c", 0, "hyp"],
            ["a = c", 0, "egalE", 2, 1],
          ],
          l: "po",
          legende: "**Transitivité.** On remplace $b$ par $c$ dans $a = b$, grâce à $b = c$.",
        },
        {
          b: "preuve",
          premisses: ["a = b", "Poète(a)"],
          conclusion: "Poète(b)",
          lignes: [
            ["a = b", 0, "hyp"],
            ["Poète(a)", 0, "hyp"],
            ["Poète(b)", 0, "egalE", 1, 2],
          ],
          l: "po",
          legende: "**Loi de Leibniz.** On remplace $a$ par $b$ dans $Poète(a)$.",
        },
        {
          b: "preuve",
          premisses: [],
          conclusion: "∃x x = a",
          lignes: [
            ["a = a", 0, "egalI"],
            ["∃x x = a", 0, "existeI", 1],
          ],
          l: "po",
          legende: "**Tout nom nomme quelque chose.** Sans aucune prémisse, on démontre que le nom $a$ désigne un existant. C'est le reflet de la convention du domaine non vide et de celle des constantes : en logique classique, un nom a toujours un référent.",
        },
        {
          b: "preuve",
          premisses: [],
          conclusion: "∀x∀y(x = y → y = x)",
          lignes: [
            ["a = b", 1, "hyp"],
            ["a = a", 1, "egalI"],
            ["b = a", 1, "egalE", 1, 2],
            ["a = b → b = a", 0, "impI", { de: 1, a: 3 }],
            ["∀y(a = y → y = a)", 0, "toutI", 4],
            ["∀x∀y(x = y → y = x)", 0, "toutI", 5],
          ],
          l: "po",
          legende: "**La symétrie comme théorème.** Les deux noms $a$ et $b$ ne sont dans aucune prémisse ouverte : on peut généraliser sur $b$, puis sur $a$.",
        },
        {
          b: "p",
          t: "Dans une preuve comme celle de l'unicité, la structure est toujours la même : on **ouvre** un témoin par $∃E$, on utilise l'unicité par $∀E$ et *→E*, et on conclut par une égalité. Les exercices en proposent quelques-unes.",
        },
        {
          b: "rem",
          t: "Les deux règles reviennent à une axiomatisation de l'identité : la réflexivité $∀x x = x$ et le schéma de Leibniz (une instance par formule $φ$). On en tire tout le reste, symétrie et transitivité comprises, comme ci-dessus ; la congruence des symboles de fonction et de prédicat n'est qu'un cas particulier du schéma. Le premier ordre avec identité reste complet pour ces règles (Gödel).",
        },
        {
          b: "retenir",
          t: [
            "=I : $t = t$ sans citation. =E : de $s = t$ et $φ(s)$, on tire $φ(t)$.",
            "Symétrie et transitivité se démontrent avec =I et =E.",
            "Les noms généralisés par $∀I$ ne doivent figurer dans aucune prémisse ou hypothèse encore ouverte.",
          ],
        },
      ],
    },
    {
      id: "structures",
      titre: "Structures avec identité et taille du domaine",
      blocs: [
        {
          b: "p",
          t: "Dans une structure *normale*, $=$ s'interprète toujours par l'identité des éléments : elle n'est donc pas libre comme celle des prédicats ordinaires. Il en découle que les énoncés de dénombrement **fixent la taille** du domaine.",
        },
        {
          b: "cartes",
          items: [
            { titre: "∃x∃y x ≠ y", t: "Vraie ssi le domaine a **au moins deux** éléments. Sans prédicat, elle parle uniquement de la taille." },
            { titre: "∀x∀y x = y", t: "Vraie ssi le domaine a **au plus un** élément (c'est-à-dire exactement un, puisqu'il n'est pas vide)." },
            { titre: "Exactement n éléments", t: "La conjonction de « au moins $n$ éléments » et de « au plus $n$ » : le domaine en a $n$. En particulier, $∃x∃y(x ≠ y ∧ ∀z(z = x ∨ z = y))$ est vraie exactement dans les structures de **deux** éléments." },
            { titre: "Fermeture du domaine", t: "$∀x(x = a ∨ x = b)$ : il n'y a rien d'autre que $a$ et $b$ (qui peuvent d'ailleurs être identiques). C'est ce qui manque pour dire « les noms épuisent le domaine »." },
          ],
        },
        {
          b: "piege",
          titre: "plus de noms que d'éléments ?",
          t: "Un langage qui a trois constantes $a$, $b$, $c$ n'oblige pas le domaine à avoir trois éléments, ni la structure à interpréter ces constantes par des éléments différents. C'est le pendant de l'absence d'hypothèse du nom unique. Si on veut trois individus distincts, on le dit : $a ≠ b ∧ a ≠ c ∧ b ≠ c$.",
        },
        {
          b: "rem",
          t: [
            "Pourquoi une structure où $=$ serait interprété par autre chose que l'identité n'est-elle pas normale ? Parce qu'on la ramène toujours à une normale : si *≈* est une relation d'équivalence qui se comporte comme une égalité (elle est compatible avec tous les prédicats et fonctions), on prend pour domaine l'ensemble des **classes d'équivalence**. Cette construction du quotient est utilisée dans la preuve de complétude.",
            "Le premier ordre **sans** identité existe aussi (chapitres antérieurs) : il ne peut pas compter, mais il est un peu plus simple. Avec l'identité, on gagne le dénombrement exact, l'unicité et les descriptions, et on garde la complétude de la déduction.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Avec $=$ normale, « au moins $n$ » et « au plus $n$ » ferment ou bornent la taille du domaine.",
            "Rien ne force deux noms à nommer deux éléments distincts, ni les noms à épuiser le domaine.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "i01",
      niveau: 1,
      notions: ["egal-def", "noms"],
      type: "vraifaux",
      affirmation: "Deux constantes différentes, $a$ et $b$, peuvent désigner le même individu : $a = b$ n'est donc pas contradictoire.",
      juste: true,
      pourquoi: "Rien dans le langage n'impose $a ≠ b$. Dans une structure où les deux constantes sont interprétées par le même élément, $a = b$ est vraie. Pour exprimer que les deux noms désignent deux personnes, il faut l'écrire.",
    },
    {
      id: "i02",
      niveau: 1,
      notions: ["egal-def", "noms"],
      type: "modele",
      structure: noms,
      formule: "a = b",
      explication: "Les constantes $a$ et $b$ sont toutes deux interprétées par l'élément 1 : elles désignent le même élément.",
    },
    {
      id: "i03",
      niveau: 1,
      notions: ["numerique", "modeles-egal"],
      type: "modele",
      structure: animaux,
      formule: "∃x∃y(Chat(x) ∧ Chat(y) ∧ x ≠ y)",
      explication: "Il y a trois chats, donc au moins deux : par exemple 1 et 2.",
    },
    {
      id: "i04",
      niveau: 1,
      notions: ["est"],
      type: "qcm",
      question: "Dans laquelle de ces phrases le verbe « être » exprime-t-il une identité au sens de $=$ ?",
      options: [
        { t: "Cicéron est Tullius.", juste: true, pourquoi: "Deux noms désignent le même individu : $c = t$. On peut permuter les deux noms sans perdre le sens." },
        { t: "Socrate est sage.", pourquoi: "C'est une prédication : une propriété ($Sage$) est attribuée à un individu." },
        { t: "Le chat est un mammifère.", pourquoi: "C'est une inclusion de classes : $∀x(Chat(x) → Mammifère(x))$." },
        { t: "Les licornes sont mythiques.", pourquoi: "C'est une attribution à une classe, rien d'une identité." },
      ],
    },
    {
      id: "i05",
      niveau: 2,
      notions: ["numerique"],
      type: "formaliser",
      phrase: "Il y a au moins deux chats.",
      dictionnaire: { C: "x est un chat" },
      attendue: "∃x∃y(Cx ∧ Cy ∧ x ≠ y)",
    },
    {
      id: "i06",
      niveau: 2,
      notions: ["numerique"],
      type: "formaliser",
      phrase: "Il y a au plus un chat.",
      dictionnaire: { C: "x est un chat" },
      attendue: "∀x∀y((Cx ∧ Cy) → x = y)",
      explication: "La forme $¬∃x∃y(Cx ∧ Cy ∧ x ≠ y)$ est équivalente, et acceptée.",
    },
    {
      id: "i07",
      niveau: 2,
      notions: ["numerique"],
      type: "vraifaux",
      affirmation: "La formule $∃x∃y(Fx ∧ Fy)$ dit qu'il y a au moins deux $F$.",
      juste: false,
      pourquoi: "Les variables $x$ et $y$ peuvent prendre la même valeur : un seul $F$ suffit à la rendre vraie. Il faut ajouter $x ≠ y$.",
    },
    {
      id: "i08",
      niveau: 2,
      notions: ["proprietes"],
      type: "validite",
      premisses: [],
      conclusion: "∀x x = x",
      explication: "La réflexivité est vraie dans toute structure normale : aucun contre-modèle n'existe.",
    },
    {
      id: "i09",
      niveau: 2,
      notions: ["leibniz"],
      type: "validite",
      premisses: ["a = b", "Fa"],
      conclusion: "Fb",
    },
    {
      id: "i10",
      niveau: 2,
      notions: ["leibniz", "noms"],
      type: "validite",
      premisses: ["Fa", "Fb"],
      conclusion: "a = b",
      explication: "Deux noms qui ont la même propriété ne sont pas forcément identiques : un domaine à deux éléments, tous deux $F$, sépare les deux noms.",
    },
    {
      id: "i11",
      niveau: 2,
      notions: ["seul-autre"],
      type: "formaliser",
      phrase: "Pierre dort, et quelqu'un d'autre dort aussi.",
      dictionnaire: { D: "x dort", p: "Pierre" },
      attendue: "Dp ∧ ∃x(x ≠ p ∧ Dx)",
    },
    {
      id: "i12",
      niveau: 2,
      notions: ["est", "egal-def"],
      type: "qcm",
      question: "Que veut dire « $a ≠ b$ » ?",
      options: [
        { t: "$a$ et $b$ désignent deux individus distincts.", juste: true, pourquoi: "C'est l'abréviation de $¬(a = b)$ : l'identité est niée." },
        { t: "$a$ et $b$ n'ont aucune propriété commune.", pourquoi: "Deux individus distincts peuvent ressembler beaucoup, voire avoir les mêmes propriétés exprimables dans le langage." },
        { t: "$a$ et $b$ sont des noms différents.", pourquoi: "Deux noms différents peuvent désigner le même individu (Hespérus et Phosphorus)." },
        { t: "$a$ n'existe pas.", pourquoi: "Aucun rapport : on parle de la relation entre $a$ et $b$." },
      ],
    },
    {
      id: "i13",
      niveau: 3,
      notions: ["seul-autre"],
      type: "formaliser",
      phrase: "Marie aime quelqu'un d'autre que Pierre.",
      dictionnaire: { A: "x aime y", m: "Marie", p: "Pierre" },
      attendue: "∃x(x ≠ p ∧ A(m, x))",
    },
    {
      id: "i14",
      niveau: 3,
      notions: ["unicite", "numerique"],
      type: "formaliser",
      phrase: "Il y a exactement un chat.",
      dictionnaire: { C: "x est un chat" },
      attendue: "∃x(Cx ∧ ∀y(Cy → y = x))",
    },
    {
      id: "i15",
      niveau: 3,
      notions: ["unicite"],
      type: "equivalence",
      a: "∃!x Fx",
      b: "∃x ∀y(Fy ↔ y = x)",
    },
    {
      id: "i16",
      niveau: 3,
      notions: ["numerique"],
      type: "formaliser",
      phrase: "Il y a exactement deux chats.",
      dictionnaire: { C: "x est un chat" },
      attendue: "∃x∃y(Cx ∧ Cy ∧ x ≠ y ∧ ∀z(Cz → (z = x ∨ z = y)))",
    },
    {
      id: "i17",
      niveau: 3,
      notions: ["russell"],
      type: "formaliser",
      phrase: "Le roi de France est chauve.",
      dictionnaire: { R: "x est roi de France", C: "x est chauve" },
      attendue: "∃x(Rx ∧ ∀y(Ry → y = x) ∧ Cx)",
    },
    {
      id: "i18",
      niveau: 3,
      notions: ["russell"],
      type: "modele",
      structure: sansRoi,
      formule: "∃x(Roi(x) ∧ ∀y(Roi(y) → y = x) ∧ Chauve(x))",
      explication: "Il n'y a aucun roi : la condition d'existence échoue, et la phrase est fausse (Russell), même si le domaine contient un élément chauve (l'élément 2).",
    },
    {
      id: "i19",
      niveau: 3,
      notions: ["portee-russell", "russell"],
      type: "modele",
      structure: sansRoi,
      formule: "¬∃x(Roi(x) ∧ ∀y(Roi(y) → y = x) ∧ Chauve(x))",
      explication: "La négation de portée large d'une phrase fausse est vraie.",
    },
    {
      id: "i20",
      niveau: 3,
      notions: ["numerique", "modeles-egal"],
      type: "contremodele",
      vraies: ["∃x∃y x ≠ y"],
      fausses: ["∃x∃y∃z(x ≠ y ∧ x ≠ z ∧ y ≠ z)"],
      tailleMax: 3,
      explication: "Il faut exactement deux éléments : au moins deux, mais pas trois.",
    },
    {
      id: "i21",
      niveau: 3,
      notions: ["leibniz"],
      type: "qcm",
      question: "Dans quel cas la substitution d'identiques « salva veritate » peut-elle échouer ?",
      options: [
        { t: "Dans un contexte de croyance : « Marie croit que Cicéron est romain ».", juste: true, pourquoi: "Marie peut ignorer que Cicéron est Tullius : le contexte est opaque, la valeur de vérité dépend de la façon de désigner." },
        { t: "Dans une phrase du premier ordre ordinaire, comme $Fa$.", pourquoi: "Ce langage est extensionnel : si $a = b$, $Fa$ et $Fb$ ont la même valeur." },
        { t: "Dans l'énoncé $a = a$.", pourquoi: "Remplacer par un identique ne change pas la valeur d'une identité." },
        { t: "Dans un énoncé quantifié comme $∃x Fx$.", pourquoi: "Un énoncé quantifié ne contient pas de nom à substituer." },
      ],
    },
    {
      id: "i22",
      niveau: 3,
      notions: ["modeles-egal", "egal-def"],
      type: "vraifaux",
      affirmation: "Dans une structure normale, $x = y$ est vraie exactement pour les couples ($d$, $d$) d'éléments identiques du domaine.",
      juste: true,
      pourquoi: "C'est la définition : $=$ n'est pas choisi par la structure, il est interprété une fois pour toutes par l'identité.",
    },
    {
      id: "i23",
      niveau: 3,
      notions: ["proprietes"],
      type: "vraifaux",
      affirmation: "La relation $≠$ est transitive : si $a ≠ b$ et $b ≠ c$, alors $a ≠ c$.",
      juste: false,
      pourquoi: "Contre-exemple : $a = c$. Prends un domaine à deux éléments, 1 et 2, $a$ et $c$ désignant 1, et $b$ désignant 2 : $a ≠ b$ et $b ≠ c$, mais $a = c$.",
    },
    {
      id: "sy36",
      niveau: 3,
      notions: [
        "egal-contre-equiv"
      ],
      type: "qcm",
      question: "Quelle écriture exprime que $F$ et $G$ sont vrais exactement des mêmes éléments, au premier ordre ?",
      options: [
        {
          t: "$∀x(Fx ↔ Gx)$",
          juste: true,
          pourquoi: "Pour chaque élément, $Fx$ et $Gx$ ont la même valeur : les deux prédicats ont la même extension."
        },
        {
          t: "*F = G*",
          pourquoi: "Le signe $=$ relie des termes ; $F$ et $G$ sont des prédicats, et cette écriture n'est pas une formule du premier ordre."
        },
        {
          t: "$F ≡ G$",
          pourquoi: "Le signe $≡$ relie deux formules dans le métalangage, et ni $F$ ni $G$ n'est une formule à elle seule."
        },
        {
          t: "$∃x(Fx ↔ Gx)$",
          pourquoi: "Cela dit seulement qu'il existe un élément où les deux ont la même valeur, ce qui est beaucoup plus faible."
        }
      ]
    },
    {
      id: "sy37",
      niveau: 3,
      notions: [
        "egal-contre-equiv"
      ],
      type: "vraifaux",
      affirmation: "Si $a$ et $b$ sont deux constantes, *a ↔ b* est une formule du premier ordre.",
      juste: false,
      pourquoi: "Le biconditionnel relie des formules, et une constante est un terme. On écrit $a = b$ pour dire que les deux noms désignent le même individu."
    },
    {
      id: "i24",
      niveau: 4,
      notions: ["deduction-egal", "leibniz"],
      type: "deduction",
      l: "po",
      premisses: ["a = b"],
      conclusion: "∃x(x = a ∧ x = b)",
      solution: [
        ["a = b", 0, "hyp"],
        ["a = a", 0, "egalI"],
        ["a = a ∧ a = b", 0, "etI", 2, 1],
        ["∃x(x = a ∧ x = b)", 0, "existeI", 3],
      ],
    },
    {
      id: "i25",
      niveau: 4,
      notions: ["deduction-egal", "leibniz"],
      type: "deduction",
      l: "po",
      premisses: ["Fa", "¬Fb"],
      conclusion: "a ≠ b",
      solution: [
        ["Fa", 0, "hyp"],
        ["¬Fb", 0, "hyp"],
        ["a = b", 1, "hyp"],
        ["Fb", 1, "egalE", 3, 1],
        ["⊥", 1, "nonE", 4, 2],
        ["a ≠ b", 0, "nonI", { de: 3, a: 5 }],
      ],
    },
    {
      id: "i26",
      niveau: 4,
      notions: ["deduction-egal", "unicite"],
      type: "deduction",
      l: "po",
      premisses: ["∀x(Fx → x = a)", "Fb"],
      conclusion: "b = a",
      solution: [
        ["∀x(Fx → x = a)", 0, "hyp"],
        ["Fb", 0, "hyp"],
        ["Fb → b = a", 0, "toutE", 1],
        ["b = a", 0, "impE", 3, 2],
      ],
    },
    {
      id: "i27",
      niveau: 4,
      notions: ["seul-autre"],
      type: "formaliser",
      phrase: "Marie est la seule à aimer Pierre.",
      dictionnaire: { A: "x aime y", m: "Marie", p: "Pierre" },
      attendue: "A(m, p) ∧ ∀x(A(x, p) → x = m)",
    },
    {
      id: "i28",
      niveau: 4,
      notions: ["numerique"],
      type: "formaliser",
      phrase: "Il y a au plus deux chats.",
      dictionnaire: { C: "x est un chat" },
      attendue: "∀x∀y∀z((Cx ∧ Cy ∧ Cz) → (x = y ∨ x = z ∨ y = z))",
    },
    {
      id: "i29",
      niveau: 4,
      notions: ["portee-russell", "russell"],
      type: "equivalence",
      a: "∃x(Rx ∧ ∀y(Ry → y = x) ∧ ¬Cx)",
      b: "¬∃x(Rx ∧ ∀y(Ry → y = x) ∧ Cx)",
      explication: "Ce sont les deux lectures de « le roi n'est pas chauve ». Elles se séparent dans un monde sans roi : la première est fausse, la seconde vraie.",
    },
    {
      id: "i30",
      niveau: 4,
      notions: ["russell", "unicite"],
      type: "equivalence",
      a: "∃x(Fx ∧ ∀y(Fy → y = x) ∧ Gx)",
      b: "∃!x Fx ∧ ∀x(Fx → Gx)",
    },
    {
      id: "i31",
      niveau: 4,
      notions: ["russell"],
      type: "validite",
      premisses: ["∃x(Rx ∧ ∀y(Ry → y = x) ∧ Cx)"],
      conclusion: "∃x Rx",
      explication: "Chez Russell, « le roi est chauve » entraîne qu'il y a un roi : la phrase affirme l'existence.",
    },
    {
      id: "i32",
      niveau: 4,
      notions: ["unicite", "numerique"],
      type: "validite",
      premisses: ["∃x∃y(Fx ∧ Fy ∧ x ≠ y)"],
      conclusion: "¬∃!x Fx",
    },
    {
      id: "i33",
      niveau: 4,
      notions: ["numerique"],
      type: "nombre",
      question: "Combien d'inégalités $x_i ≠ x_j$ (une par paire) faut-il écrire pour dire « il y a au moins cinq $F$ » ?",
      reponse: 10,
      pourquoi: "Il y a 5 × 4 / 2 = 10 paires d'éléments parmi cinq. Oublier une paire permettrait à deux témoins de coïncider.",
    },
    {
      id: "i34",
      niveau: 4,
      notions: ["modeles-egal", "numerique"],
      type: "nombre",
      question: "Quel est le plus petit nombre d'éléments d'un domaine où $∃x∃y∃z(x ≠ y ∧ x ≠ z ∧ y ≠ z)$ est vraie ?",
      reponse: 3,
      pourquoi: "La formule exige trois éléments deux à deux distincts : il en faut au moins trois, et trois suffisent.",
    },
    {
      id: "i35",
      niveau: 5,
      notions: ["deduction-egal", "proprietes"],
      type: "deduction",
      l: "po",
      premisses: [],
      conclusion: "∀x∀y∀z((x = y ∧ y = z) → x = z)",
      solution: [
        ["a = b ∧ b = c", 1, "hyp"],
        ["a = b", 1, "etE", 1],
        ["b = c", 1, "etE", 1],
        ["a = c", 1, "egalE", 3, 2],
        ["(a = b ∧ b = c) → a = c", 0, "impI", { de: 1, a: 4 }],
        ["∀z((a = b ∧ b = z) → a = z)", 0, "toutI", 5],
        ["∀y∀z((a = y ∧ y = z) → a = z)", 0, "toutI", 6],
        ["∀x∀y∀z((x = y ∧ y = z) → x = z)", 0, "toutI", 7],
      ],
    },
    {
      id: "i36",
      niveau: 5,
      notions: ["deduction-egal", "unicite"],
      type: "deduction",
      l: "po",
      premisses: ["∃x(Fx ∧ ∀y(Fy → y = x))", "Fa", "Fb"],
      conclusion: "a = b",
      solution: [
        ["∃x(Fx ∧ ∀y(Fy → y = x))", 0, "hyp"],
        ["Fa", 0, "hyp"],
        ["Fb", 0, "hyp"],
        ["Fc ∧ ∀y(Fy → y = c)", 1, "hyp"],
        ["∀y(Fy → y = c)", 1, "etE", 4],
        ["Fa → a = c", 1, "toutE", 5],
        ["a = c", 1, "impE", 6, 2],
        ["Fb → b = c", 1, "toutE", 5],
        ["b = c", 1, "impE", 8, 3],
        ["b = b", 1, "egalI"],
        ["c = b", 1, "egalE", 9, 10],
        ["a = b", 1, "egalE", 11, 7],
        ["a = b", 0, "existeE", 1, { de: 4, a: 12 }],
      ],
    },
    {
      id: "i37",
      niveau: 5,
      notions: ["portee-russell", "russell"],
      type: "formaliser",
      phrase: "Il est faux que le roi de France soit chauve.",
      dictionnaire: { R: "x est roi de France", C: "x est chauve" },
      attendue: "¬∃x(Rx ∧ ∀y(Ry → y = x) ∧ Cx)",
      explication: "Négation de portée large. La lecture « le roi existe et n'est pas chauve » est à portée étroite : $∃x(Rx ∧ ∀y(Ry → y = x) ∧ ¬Cx)$.",
    },
    {
      id: "i38",
      niveau: 5,
      notions: ["russell", "unicite"],
      type: "formaliser",
      phrase: "Le père de Marie est médecin.",
      dictionnaire: { P: "x est le père de y", M: "x est médecin", m: "Marie" },
      attendue: "∃x(P(x, m) ∧ ∀y(P(y, m) → y = x) ∧ Mx)",
    },
    {
      id: "i39",
      niveau: 5,
      notions: ["modeles-egal", "unicite"],
      type: "contremodele",
      vraies: ["∃!x Fx", "∃!x Gx", "∀x(Fx ∨ Gx)"],
      fausses: ["∃x(Fx ∧ Gx)"],
      tailleMax: 3,
      explication: "Il y a exactement un $F$ et exactement un $G$, qui sont distincts, et tout élément est l'un des deux : le domaine a donc deux éléments.",
    },
    {
      id: "i40",
      niveau: 5,
      notions: ["indiscernables", "leibniz"],
      type: "vraifaux",
      affirmation: "Dans une structure à deux éléments sans prédicat ni constante, aucune formule à une variable libre construite avec $=$ seul ne sépare les deux éléments.",
      juste: true,
      pourquoi: "On peut échanger les deux éléments sans changer le sens d'aucune formule (c'est une symétrie de la structure) : toute formule $φ(x)$ prend donc la même valeur en 1 et en 2. Les deux éléments sont distincts sans que le langage puisse les discerner : l'identité des indiscernables n'est pas une loi logique.",
    },
    {
      id: "i41",
      niveau: 5,
      notions: ["indiscernables", "leibniz"],
      type: "qcm",
      question: "Laquelle de ces affirmations est correcte ?",
      options: [
        { t: "La loi de Leibniz (les identiques sont indiscernables) est valide au premier ordre, sous forme de schéma.", juste: true, pourquoi: "Si $a = b$, toute formule vraie de $a$ est vraie de $b$, puisque les deux désignent le même élément." },
        { t: "L'identité des indiscernables est une loi logique : deux éléments qu'aucun prédicat du langage ne sépare sont égaux.", pourquoi: "La structure à deux éléments sans prédicat est un contre-exemple : deux éléments, aucun prédicat ne les sépare." },
        { t: "La loi de Leibniz se dit en une seule formule du premier ordre.", pourquoi: "Il faudrait quantifier sur les propriétés ; au premier ordre, il y a une instance par formule (un schéma)." },
        { t: "Si $a = b$, alors « Marie croit que $Fa$ » entraîne toujours « Marie croit que $Fb$ ».", pourquoi: "Faux : les contextes de croyance sont opaques, la substitution y échoue." },
      ],
    },
    {
      id: "i42",
      niveau: 5,
      notions: ["numerique", "seul-autre"],
      type: "equivalence",
      a: "∀x∀y((Fx ∧ Fy) → x = y)",
      b: "¬∃x∃y(Fx ∧ Fy ∧ x ≠ y)",
      explication: "« Au plus un » est la négation de « au moins deux ».",
    },
    {
      id: "i43",
      niveau: 5,
      notions: ["seul-autre"],
      type: "formaliser",
      phrase: "Tout le monde aime quelqu'un d'autre que lui-même.",
      consigne: "Le domaine est l'ensemble des personnes.",
      dictionnaire: { A: "x aime y" },
      attendue: "∀x∃y(y ≠ x ∧ A(x, y))",
    },
  ],
};
