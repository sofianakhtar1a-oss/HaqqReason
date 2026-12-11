import type { Chapitre, Exercice } from "../types";

/* Les exercices se présentent du niveau 1 au niveau 5 (le tri est stable : l'ordre d'écriture est gardé à niveau égal). */
const parNiveau = (l: Exercice[]): Exercice[] => [...l].sort((a, b) => a.niveau - b.niveau);

export const ressources: Chapitre = {
  id: "ressources",
  titre: "Logiques de ressources",
  l: "prop",
  resume:
    "Quand une prémisse ne sert qu'une fois : pourquoi la logique classique convient mal aux ressources consommables, la logique linéaire de Girard (connecteurs multiplicatifs, additifs, exponentielles), la logique des implications regroupées BI et la logique de séparation, puis la logique consommatrice CL (multi-ensembles, règles perdues, tableaux, propriétés et limites).",
  notions: [
    { id: "besoin", nom: "Pourquoi la logique classique convient mal aux ressources : prémisse inépuisable, exemple de l'euro, cahier des charges" },
    { id: "structurelles", nom: "Les règles structurelles (affaiblissement, contraction, permutation, coupure) et ce que chaque logique en garde" },
    { id: "familles", nom: "Deux familles de logiques de ressources : production-consommation et partage-séparation" },
    { id: "ll-connecteurs", nom: "La logique linéaire : connecteurs multiplicatifs, additifs, exponentiels" },
    { id: "ll-exemples", nom: "Raisonner en logique linéaire : l'euro, le choix, ce qui n'est pas dérivable" },
    { id: "ll-expo", nom: "Les exponentielles ! et ? et la traduction de la logique intuitionniste" },
    { id: "ll-fragments", nom: "Fragments et propriétés de la logique linéaire" },
    { id: "signes", nom: "Les signes ⊗, ⊸, &, ⊕, ∗ : ne pas les confondre avec ceux des autres logiques" },
    { id: "bi", nom: "La logique des implications regroupées BI : deux conjonctions, deux implications" },
    { id: "separation", nom: "La logique de séparation et les logiques spatiales" },
    { id: "cl-langage", nom: "Le langage de CL : multi-ensembles, union ⊎, littéraux, négation comme dette" },
    { id: "cl-perdues", nom: "Ce qui tombe dans CL : contraction, idempotence, distributivité, coupure, introduction du ET" },
    { id: "cl-tableaux", nom: "Les tableaux de CL : R-règles, I-règles, ordre, fermeture" },
    { id: "cl-deduction", nom: "La déduction consommatrice ⊢CL et ses exemples" },
    { id: "cl-proprietes", nom: "Propriétés de ⊢CL : réflexivité, monotonie, lien avec la logique classique, substitution" },
    { id: "cl-bilan", nom: "Place de CL parmi les logiques de ressources : simplicité, absence de sémantique, perspectives" },
  ],
  sections: [
    {
      id: "pourquoi",
      titre: "Pourquoi la logique classique convient mal aux ressources",
      blocs: [
        {
          b: "p",
          t: "Les chapitres précédents ont retiré à la logique classique un défaut après l'autre : l'explosion, l'implication qui se passe de lien, le syllogisme disjonctif. Celui-ci est plus discret et plus profond. **En logique classique, une prémisse ne s'use jamais.** On peut s'en servir une fois, dix fois, mille fois, et elle reste là, intacte, prête à resservir. C'est exactement ce qu'on attend d'une vérité : si Socrate est un homme, il le reste après avoir servi dans une démonstration. Mais ce n'est pas ce qu'on attend d'une pièce de monnaie, d'une heure de travail ou d'un litre d'essence.",
        },
        {
          b: "def",
          titre: "ressource",
          t: [
            "Une **ressource** est tout ce qui peut être manipulé par une opération et dont la quantité est limitée : une pièce, de l'énergie, une matière première, un budget, un composant matériel, un processus, un type de données, et jusqu'à une formule logique quand on la traite comme un objet qu'on consomme. Ce qui compte alors n'est pas la **vérité** d'une phrase, mais la **disponibilité** de l'objet qu'elle décrit.",
            "Raisonner sur des ressources, c'est raisonner sur des quantités bornées (temps, argent, énergie) : l'énergie d'un robot autonome qui planifie ses actions, le budget d'un agent qui négocie sur le web, l'argent d'un client.",
          ],
        },
        {
          b: "p",
          t: "Voici l'absurdité, déroulée pas à pas. Un client a **un seul euro**. Dans une boulangerie, un euro permet d'acheter une barre chocolatée ; un euro permet aussi d'acheter un gâteau. On écrit $p$ pour « j'ai un euro », $q$ pour « j'achète une barre » et $r$ pour « j'achète un gâteau ». Les hypothèses sont $p$, $p → q$ et $p → r$.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Du fait de $p$ et de $p → q$, le modus ponens donne $q$. Mais $p$ reste disponible : la logique classique ne l'a pas retiré.",
            "Du fait de $p$ (toujours là) et de $p → r$, le modus ponens donne $r$.",
            "On obtient donc $q ∧ r$ : « j'achète une barre **et** un gâteau », avec un seul euro.",
            "Et $p$ reste encore vraie : « j'ai un euro **et** j'ai acheté la barre » est une phrase irréaliste, puisque l'achat a détruit l'euro. Le raisonnement classique a doublé, puis triplé la monnaie.",
          ],
        },
        {
          b: "argument",
          premisses: ["p", "p → q", "p → r"],
          conclusion: "q ∧ r",
          legende: "Classiquement valide, absurde avec un seul euro. Ce qu'on attendait : « une barre **ou** un gâteau », donc $q ∨ r$, et non $q ∧ r$.",
        },
        {
          b: "rem",
          titre: "« si… alors » comme production",
          t: "Dans un contexte de ressources, « si j'ai $φ$ alors j'ai $ψ$ » se lit comme une **transformation** : on consomme $φ$ pour produire $ψ$. Or l'implication matérielle laisse $φ$ intacte : de $φ$ et $φ → ψ$, elle tire $ψ$ **et** garde $φ$. Il faudrait remplacer « $φ$ et $φ → ψ$ donnent $ψ$ et $φ$ » par « $φ$ et $φ → ψ$ donnent $ψ$ **seulement** ». L'exemple de l'euro n'est donc pas un défaut de l'implication seule : il tient à la manière dont toutes les prémisses se réutilisent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Consommation", t: "Une prémisse utilisée disparaît du raisonnement en cours." },
            { titre: "2. Remplacement", t: "Si la conjonction $R₁ ∧ R₂$ est engagée en consommant $R₁$, il reste $R₂$ dans les ressources disponibles." },
            { titre: "3. Multiplicité", t: "Deux unités d'une ressource sont deux exemplaires de la formule, là où la logique classique ne distingue pas une copie de plusieurs." },
            { titre: "4. Consommation partielle", t: "On peut n'utiliser qu'une partie de ce qu'on possède : trois copies de $R₁$ sur dix, et il en reste sept." },
          ],
        },
        {
          b: "p",
          t: "Ces quatre exigences forment le **cahier des charges** d'une logique de ressources. Les quatre blocs qui suivent présentent trois réponses : la logique linéaire (qui satisfait les trois premières et refuse la dernière), la logique des implications regroupées BI (qui pose la question autrement : une ressource se partage ou se sépare), et la logique consommatrice CL, construite pour satisfaire les quatre.",
        },
        {
          b: "histoire",
          titre: "Les logiques de ressources, deux familles",
          t: [
            "L'appellation **logiques de ressources** vient de Dirk Roorda (*Resource Logics: Proof-Theoretical Investigations*, thèse, Amsterdam, 1991). Ces logiques servent à spécifier et à vérifier des systèmes complexes, et à analyser des phénomènes de **conservation et de distribution**, de **production et de consommation**, de **localisation et de mobilité**, de **séparation et de partage**.",
            "On les range en **deux familles**. La famille **production-consommation** est celle de la **logique linéaire** (Girard, 1987) : une formule est un objet qu'on produit et qu'on consomme. La famille **partage-séparation** est celle de la **logique BI** (O'Hearn et Pym, 1999) : une formule décrit une ressource qui se partage entre deux usages ou se découpe en deux parts disjointes. La logique consommatrice CL, présentée à la fin du chapitre, appartient à la première famille.",
            "Le principe de Lavoisier, « rien ne se perd, rien ne se crée, tout se transforme », donne le sens concret de la production-consommation : une transformation retire des ingrédients et produit des composés. Les **réseaux de Petri** en sont un modèle mathématique voisin : une transition retire des jetons de ses places d'entrée et en dépose dans ses places de sortie. Avec deux pièces et la règle « une pièce donne un pain », on obtient deux pains, jamais trois, et on ne peut pas obtenir un pain sans retirer la pièce correspondante. La logique linéaire formalise précisément cette comptabilité.",
          ],
        },
      ],
    },
    {
      id: "structurelles",
      titre: "Les règles structurelles : ce qu'on retire, ce qu'on garde",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « Le calcul des séquents » de la logique propositionnelle a donné les règles **logiques** (une par connecteur) et les règles **structurelles**, qui ne parlent d'aucun connecteur mais de la manière dont les formules se rassemblent à gauche du signe $⊢$. Le chapitre « Les systèmes R et E » (section sur les logiques sous-structurelles) a déjà dit que la pertinence retire l'affaiblissement. Les logiques de ressources vont plus loin : c'est de **ces règles-là** qu'elles tirent leur nature.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Affaiblissement", t: "De $Γ ⊢ φ$ tirer $Γ, ψ ⊢ φ$ : on peut ajouter une hypothèse inutile. En termes de ressources : on peut posséder plus que nécessaire, sans conséquence." },
            { titre: "Contraction", t: "De $Γ, ψ, ψ ⊢ φ$ tirer $Γ, ψ ⊢ φ$ : deux copies d'une même hypothèse se fondent en une seule, ce qui revient à pouvoir **réutiliser** une hypothèse. Sa forme à droite, pour un séquent à plusieurs conclusions, est « de $Δ ⊢ Λ, φ, φ$ tirer $Δ ⊢ Λ, φ$ »." },
            { titre: "Permutation (échange)", t: "L'ordre des hypothèses ne compte pas. Les logiques de ressources de ce chapitre la gardent, sauf les logiques **non commutatives**." },
            { titre: "Coupure", t: "De $Γ ⊢ φ$ et $Γ, φ ⊢ ψ$ tirer $Γ ⊢ ψ$ : un lemme démontré peut servir ensuite comme prémisse. Dans un calcul de ressources, il faut la lire à **contextes séparés** (voir le chapitre « Le calcul des séquents »), sans quoi les ressources de $Γ$ servent deux fois." },
          ],
        },
        {
          b: "p",
          t: "On y lit une cartographie. La logique classique et la logique intuitionniste gardent toutes ces règles. La logique de la pertinence R retire l'affaiblissement et garde la contraction. La **logique linéaire** retire **l'affaiblissement et la contraction**. La logique **BI** a deux manières de rassembler les hypothèses : l'une garde ces deux règles (le regroupement « additif »), l'autre les retire (le regroupement « multiplicatif »). La logique **CL** retire la contraction, la coupure et l'introduction du ET, mais **garde l'affaiblissement** : posséder plus de copies que nécessaire ne gêne pas, seule l'utilisation en double est interdite.",
        },
        {
          b: "rem",
          titre: "pourquoi retirer ces deux règles suffit",
          t: "Sans contraction, on ne peut pas réutiliser une hypothèse : chaque copie ne sert qu'une fois. Sans affaiblissement, on ne peut pas non plus **jeter** une hypothèse : tout ce qu'on possède doit servir. Les deux ensemble donnent la comptabilité exacte de la logique linéaire. Une logique qui n'ôte que la contraction (comme CL) laisse un reliquat : les ressources en trop restent là, sans usage.",
        },
      ],
    },
    {
      id: "lineaire",
      titre: "La logique linéaire de Girard",
      blocs: [
        {
          b: "histoire",
          titre: "Girard, 1987",
          t: [
            "**Jean-Yves Girard** publie *Linear Logic* en 1987 (*Theoretical Computer Science*, vol. 50). Il y isole, dans le calcul des séquents de Gentzen, les règles structurelles d'affaiblissement et de contraction, et montre qu'en les retirant on obtient une logique plus fine que les logiques classique et intuitionniste, qui les contiennent comme cas particuliers par des marques explicites (les exponentielles). La logique linéaire naît de la sémantique du λ-calcul typé (les espaces cohérents) avant d'être comprise comme une logique des ressources ; l'article de 1987 introduit aussi les réseaux de preuves et la sémantique des phases. Girard en donne un exposé d'ensemble en 1995 (*Linear Logic: its Syntax and Semantics*).",
            "Le résultat essentiel est la **décomposition des connecteurs**. Sans affaiblissement ni contraction, chaque connecteur classique éclate en **deux versions** : une **additive**, où les deux sous-preuves partagent le même contexte, et une **multiplicative**, où le contexte se répartit entre elles. En logique classique, ces deux versions coïncident, grâce justement aux deux règles retirées (Došen et Schroeder-Heister, 1993).",
          ],
        },
        {
          b: "p",
          t: "Le langage de la logique linéaire n'est pas celui de la logique propositionnelle : il ne s'écrit pas avec les cinq connecteurs usuels. Les formules ci-dessous sont donc écrites en italique, avec $A$, $B$, $C$ pour des formules quelconques (les lettres majuscules sont des **ressources**, pas des propositions vraies ou fausses).",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Multiplicatifs : le contexte se répartit",
              t: "*A ⊗ B* (**tenseur**, « A fois B », ou « A et B ensemble ») : on dispose des deux ressources, chacune une fois. *A ⅋ B* (**par**, la disjonction multiplicative, version duale du tenseur). *A ⊸ B* (**implication linéaire**, « A implique linéairement B », parfois lue « sucette ») : on obtient B en **consommant exactement une fois** A ; elle se définit par *A ⊸ B = A^⊥ ⅋ B*. Les constantes : *1* (l'unité du tenseur : « pas de ressource ») et *⊥* (l'unité du par).",
            },
            {
              titre: "Additifs : le contexte est partagé",
              t: "*A & B* (**avec**, la conjonction additive) : on dispose des deux possibilités, mais on **n'en exerce qu'une**, et c'est celui qui consomme qui choisit. *A ⊕ B* (**plus**, la disjonction additive) : on dispose de l'une **ou** de l'autre, et c'est l'autre partie qui choisit. Les constantes : *⊤* (l'unité du avec) et *0* (l'unité du plus).",
            },
            {
              titre: "Exponentielles : le retour contrôlé de la contraction",
              t: "*!A* (**« de cours »**, *of course*) : une ressource **inépuisable**, qu'on peut utiliser autant de fois qu'on veut, y compris zéro fois. *?A* (**« pourquoi pas »**, *why not*) est son dual. Les exponentielles sont les **seuls** connecteurs qui rendent à une formule marquée la contraction et l'affaiblissement.",
            },
            {
              titre: "Négation linéaire",
              t: "*A^⊥* (« A orthogonal ») est involutive : *A^⊥⊥ = A*. Les lois de De Morgan relient les connecteurs : *(A ⊗ B)^⊥ = A^⊥ ⅋ B^⊥*, *(A & B)^⊥ = A^⊥ ⊕ B^⊥*, *(!A)^⊥ = ?A^⊥*, *1^⊥ = ⊥*, *⊤^⊥ = 0*.",
            },
          ],
        },
        {
          b: "rem",
          titre: "tenseur contre avec : la différence qui explique tout",
          t: "En logique classique, de $φ$ on tire $φ ∧ φ$ et de $φ ∧ ψ$ on tire $φ$ : le ET classique est à la fois « les deux ensemble » et « au choix l'un des deux ». La logique linéaire sépare ces deux sens. *A ⊗ B* est « les deux, **ensemble** » : on ne peut pas en tirer *A* seul (ce serait jeter *B*, ce qui est interdit) et *A ⊸ A ⊗ A* n'est pas démontrable (ce serait créer une ressource). *A & B* est « l'un **ou** l'autre, à mon choix » : on peut en tirer *A*, ou *B*, mais pas les deux à la fois.",
        },
        {
          b: "cartes",
          items: [
            { titre: "⊗ : ne pas le prendre pour le ⊗ de Łukasiewicz", t: "Dans la logique de Łukasiewicz (chapitre « La logique de Łukasiewicz » de la logique « Logiques à plusieurs valeurs »), *a ⊗ b = max(0, a + b − 1)* est une opération sur des **degrés de vérité**. En logique linéaire, *A ⊗ B* n'a pas de degré : c'est un connecteur de ressources, sans valeurs. Les deux ont en commun de ne pas être idempotents (*A ⊗ A* n'est pas *A*), et c'est la raison de leur parenté, qui n'est pas une identité." },
            { titre: "⊗ : ni la fusion ∘, ni une t-norme", t: "La **fusion** de la pertinence (*φ ∘ ψ* défini comme $¬(φ → ¬ψ)$, chapitre « Les systèmes R et E ») est le **résidu** de l'implication de R, que le tenseur est pour l'implication linéaire : le rôle est le même, mais R garde la contraction (de $φ$ on tire *φ ∘ φ*) et le tenseur ne la garde pas. Une **t-norme** (chapitre « Normes triangulaires et implications » de la logique floue) est une opération sur [0, 1]." },
            { titre: "⊕ : ni le ou exclusif, ni une somme", t: "Le *A ⊕ B* de la logique linéaire est une disjonction **additive** (un choix qu'on ne contrôle pas). Dans la logique propositionnelle, $⊕$ est le ou exclusif ; chez Łukasiewicz, une disjonction forte *min(1, a + b)* ; en méréologie, la somme de deux parties." },
            { titre: "& : ni le ET classique, ni l'esperluette de saisie", t: "Le *A & B* de la logique linéaire est la conjonction **additive**. Il se lit « avec ». Ce n'est pas le $∧$ classique, même si on le saisit parfois avec le même caractère." },
            { titre: "⊸ : ni le →, ni le → de la pertinence", t: "Le signe ⊸ a été présenté dans le chapitre « Traductions et propriétés » de la logique intuitionniste. On le retrouve ici dans son cadre : **→ autorise la réutilisation de l'hypothèse, ⊸ la consomme**. Le $→$ de la pertinence impose un **lien** entre antécédent et conséquent et autorise encore la répétition ; ⊸ n'impose aucun lien de contenu, mais interdit toute répétition." },
            { titre: "⊥ et ⊤ : des constantes d'une autre sorte", t: "En logique linéaire, *⊥* n'est pas le faux explosif : c'est l'unité du par. *⊤* est l'unité du avec. Les constantes classiques $⊥$ et $⊤$ ont chacune ici deux versions, multiplicative (*1*, *⊥*) et additive (*⊤*, *0*)." },
          ],
        },
        {
          b: "h",
          t: "Les règles : un avant-goût",
          },
        {
          b: "p",
          t: "On présente la logique linéaire **classique** à un seul côté du séquent : *⊢ Γ* veut dire « toutes les formules de Γ, mises en parallèle (par un par), sont démontrables ». Les règles des fragments multiplicatif et additif suffisent à comprendre la différence.",
        },
        {
          b: "liste",
          items: [
            "**Axiome** : *⊢ A, A^⊥*. Le seul contexte est le couple exact : rien d'autre.",
            "**Tenseur** : de *⊢ Γ, A* et *⊢ Δ, B* tirer *⊢ Γ, Δ, A ⊗ B*. Les contextes Γ et Δ **s'additionnent** : chacun est consommé par une des deux sous-preuves.",
            "**Par** : de *⊢ Γ, A, B* tirer *⊢ Γ, A ⅋ B*.",
            "**Avec** : de *⊢ Γ, A* et *⊢ Γ, B* tirer *⊢ Γ, A & B*. Le **même** contexte Γ sert dans les deux sous-preuves, puisqu'on n'exercera qu'une des deux possibilités.",
            "**Plus** : de *⊢ Γ, A* tirer *⊢ Γ, A ⊕ B* (et de même avec *B*).",
            "**Exponentielles** : de *⊢ ?Γ, A* tirer *⊢ ?Γ, !A* ; de *⊢ Γ, A* tirer *⊢ Γ, ?A* (dérélection) ; de *⊢ Γ* tirer *⊢ Γ, ?A* (affaiblissement) ; de *⊢ Γ, ?A, ?A* tirer *⊢ Γ, ?A* (contraction). Seules les formules marquées par ? peuvent être jetées ou dupliquées.",
            "**Coupure** : de *⊢ Γ, A* et *⊢ Δ, A^⊥* tirer *⊢ Γ, Δ*. Elle est **éliminable** : tout séquent démontrable avec la coupure l'est sans (Girard, 1987).",
          ],
        },
        {
          b: "h",
          t: "Raisonner en logique linéaire : l'euro, le choix",
        },
        {
          b: "p",
          t: "Reprenons la boulangerie, avec les ressources *E* (un euro), *B* (une barre) et *G* (un gâteau). L'implication *E ⊸ B* dit : en consommant un euro, on obtient une barre. Que peut-on faire ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Deux euros, deux achats", t: "De *E ⊗ E*, *E ⊸ B*, *E ⊸ G* on tire *B ⊗ G* : chaque euro est consommé par un achat. C'est le raisonnement que le modus ponens classique faisait avec un seul euro." },
            { titre: "Un euro, un seul achat", t: "De *E*, *E ⊸ B*, *E ⊸ G*, on **ne tire pas** *B ⊗ G* : le seul euro ne peut servir qu'une fois. On ne tire d'ailleurs pas non plus *B* tout seul, puisqu'une ressource de trop (*E ⊸ G* resterait inutilisée) est interdite sans affaiblissement." },
            { titre: "Un euro, un choix", t: "Soit la boulangerie qui propose, pour un euro, « une barre **ou** un gâteau, au choix du client » : *E ⊗ ((E ⊸ B) & (E ⊸ G))*. De cette prémisse on tire *B*, on tire *G*, on tire même *B & G* (« B ou G, au choix »), mais **pas** *B ⊗ G*. C'est le sens exact de la conclusion « une barre ou un gâteau » qu'on attendait." },
            { titre: "Qui choisit ?", t: "Avec *&*, c'est **le client** qui choisit (il a les deux options). Avec *⊕*, c'est **le boulanger** : de *E ⊸ (B ⊕ G)* on sait qu'on obtiendra une barre ou un gâteau, sans savoir lequel." },
          ],
        },
        {
          b: "thm",
          nom: "Ce que la logique linéaire ne démontre pas",
          t: [
            "Ni *A ⊸ A ⊗ A* (la **duplication** : sans contraction, on ne crée pas de ressource), ni *A ⊗ B ⊸ A* (l'**oubli** : sans affaiblissement, on ne jette pas), ni *A ⊸ (B ⊸ A)* (la même chose écrite avec l'implication). En revanche, *A ⊗ (A ⊸ B) ⊸ B* (le modus ponens, qui consomme *A* et *A ⊸ B* à la fois) et *A ⊸ A* sont démontrables.",
          ],
          preuve: [
            "*A ⊸ A ⊗ A* : un séquent démontrable doit se dériver par les règles ci-dessus. Pour *⊢ A^⊥ ⅋ (A ⊗ A)*, la dernière règle est le par, qui demande *⊢ A^⊥, A ⊗ A*. Le tenseur répartit les formules du contexte : *A^⊥* ne va que d'un côté, et l'autre côté a pour contexte vide et demande *⊢ A*, qui n'est pas un axiome (un axiome a deux formules). Aucune règle n'applique de contraction sur un *A* nu : il n'y a pas de dérivation. Même raisonnement pour *A ⊗ B ⊸ A* : on tomberait sur *⊢ B* seul.",
            "*A ⊗ (A ⊸ B) ⊸ B* : le séquent *⊢ A^⊥ ⅋ (A ⊸ B)^⊥, B*, c'est-à-dire *⊢ A^⊥ ⅋ (A ⊗ B^⊥), B*, se dérive par le par puis le tenseur, avec les deux axiomes *⊢ A^⊥, A* et *⊢ B^⊥, B*, chacun consommé une fois.",
          ],
        },
        {
          b: "h",
          t: "Les exponentielles et le retour de l'intuitionnisme",
        },
        {
          b: "p",
          t: "Les exponentielles redonnent à la demande ce que la logique linéaire retire par défaut. Avec *!A*, une hypothèse retrouve l'affaiblissement et la contraction : on peut l'ignorer, la dupliquer, la réutiliser. C'est ainsi que la logique linéaire **contient** la logique intuitionniste : la traduction de Girard (voir le chapitre « Traductions et propriétés » de la logique intuitionniste) envoie $A → B$ sur *!A ⊸ B*. Une implication ordinaire est donc une implication **linéaire dont l'hypothèse est inépuisable**. Les logiques classique et intuitionniste sont ainsi des cas de la logique linéaire dans lesquels *toutes* les hypothèses sont précédées d'un point d'exclamation. Il n'y a pas de rupture : la logique linéaire est une analyse plus fine, pas une rivale.",
        },
        {
          b: "h",
          t: "Fragments, calcul et sémantique",
        },
        {
          b: "liste",
          items: [
            "**MLL** (multiplicative) : seulement *⊗*, *⅋*, *⊸*, *1*, *⊥* et la négation (Roorda, 1991 pour son étude comme logique de ressources). Ses démonstrations se dessinent en **réseaux de preuves**.",
            "**MALL** : MLL avec les connecteurs additifs, mais sans exponentielles.",
            "**Logique linéaire intuitionniste** (Hyland et de Paiva, 1993) : une seule conclusion par séquent. C'est le fragment qui correspond à un λ-calcul linéaire, où chaque variable s'emploie exactement une fois.",
            "**Logique linéaire non commutative** (Abrusci, 1991 ; Abrusci et Ruet, 1999) : l'ordre des hypothèses compte. Son ancêtre est le calcul de Lambek (1958), pour les catégories grammaticales.",
            "**Logiques linéaires « light »** (Girard, 1998) : elles bornent l'emploi des exponentielles pour **contrôler la complexité** des calculs. On cite BLL (*bounded*, Girard, Scedrov et Scott, 1992), LLL (*light*), SLL (*soft*, Lafont, 2004) et ELL (*elementary*).",
            "**Logique linéaire distributive** (Leneutre, 1998).",
          ],
        },
        {
          b: "thm",
          nom: "Décidabilité (Lincoln, Mitchell, Scedrov et Shankar, 1992)",
          t: "La logique linéaire propositionnelle complète est **indécidable** : il n'existe pas d'algorithme qui décide si un séquent est démontrable. En revanche, MALL est décidable (la question est PSPACE-complète) et MLL est NP-complète (Kanovich, 1992). La source de l'indécidabilité est la présence conjointe des connecteurs additifs et des exponentielles.",
        },
        {
          b: "rem",
          titre: "pourquoi cela décourage les informaticiens",
          t: "La logique linéaire est une logique **riche**. Elle mêle des connecteurs additifs, multiplicatifs et exponentiels, intuitionnistes ou linéaires, commutatifs ou non, avec des interactions particulières entre eux (idempotence, distributivité, etc.). Plus de dix connecteurs, des règles de contexte qui dépendent du connecteur : cette syntaxe est jugée **compliquée** et peu attractive pour qui veut modéliser des applications concrètes, par exemple en intelligence artificielle. C'est l'argument de départ de la logique consommatrice, plus loin.",
        },
      ],
    },
    {
      id: "bi",
      titre: "La logique des implications regroupées BI et la séparation",
      blocs: [
        {
          b: "p",
          t: "La logique linéaire pense la **production et la consommation**. Une autre question se pose pour les ressources : celle du **partage**. Deux processus qui disposent d'une mémoire commune, deux composants d'un système qui travaillent sur des parties distinctes du même objet : peuvent-ils s'ignorer l'un l'autre ? La logique BI répond en distinguant deux manières d'associer deux ressources.",
        },
        {
          b: "def",
          titre: "logique BI (implications regroupées)",
          t: [
            "La **logique des implications regroupées** (*logic of bunched implications*, BI) a été introduite par Peter O'Hearn et David Pym (1999, *Bulletin of Symbolic Logic*, vol. 5), et développée par Pym. Elle **combine** les connecteurs de la logique intuitionniste avec ceux du fragment multiplicatif de la logique linéaire intuitionniste.",
            "Elle a **deux conjonctions** et **deux implications**. La conjonction **additive** $∧$ dit que les deux conditions portent sur **la même** ressource. La conjonction **multiplicative** *A ∗ B* dit que la ressource se **sépare en deux parties disjointes**, l'une satisfaisant *A* et l'autre *B*. À chacune répond son implication : l'implication intuitionniste $→$ (additive) et l'implication multiplicative *A −∗ B* (« baguette magique », en anglais *magic wand*) : si on ajoute à notre ressource une ressource disjointe qui satisfait *A*, l'ensemble satisfait *B*.",
          ],
        },
        {
          b: "p",
          t: "Le mot « regroupées » (*bunched*) vient de la forme des hypothèses : au lieu d'une liste de formules, on a une **grappe** arborescente, où deux manières de regrouper coexistent. La virgule regroupe de façon **multiplicative** (sans affaiblissement ni contraction), le point-virgule de façon **additive** (avec ces deux règles). Chaque implication a son introduction propre : à partir de $Γ ; A ⊢ B$ on tire $Γ ⊢ A → B$ ; à partir de $Γ , A ⊢ B$ on tire $Γ ⊢$ *A −∗ B*.",
        },
        {
          b: "rem",
          titre: "version intuitionniste et version classique",
          t: "BI existe en deux versions, qui se distinguent par les propriétés de leurs opérateurs **additifs** : une version **intuitionniste**, où les additifs sont ceux de l'intuitionnisme, et une version **classique**, où ils sont classiques (le tiers exclu additif est valide). Les multiplicatifs sont les mêmes. La version classique est la base des logiques de séparation et des logiques spatiales.",
        },
        {
          b: "cartes",
          items: [
            { titre: "∗ contre ∧", t: "En logique de séparation, la formule *x ↦ 1* dit que la mémoire contient **exactement** la case *x*, avec la valeur 1. *x ↦ 1 ∧ x ↦ 1* est satisfaisable : c'est la même mémoire qui satisfait les deux. *x ↦ 1 ∗ x ↦ 1* est **insatisfaisable** : il faudrait séparer la mémoire en deux parties disjointes qui contiennent chacune la case *x*." },
            { titre: "∗ contre ⊗", t: "*A ∗ B* de BI est le tenseur *A ⊗ B* de la logique linéaire, avec une différence de cadre : dans BI, le tenseur vit à côté d'une conjonction additive **qui garde** affaiblissement et contraction ; dans la logique linéaire, tout ce qui n'est pas exponentiel est linéaire. Le signe ∗ est aussi celui de la multiplication de bien des textes : ici c'est une conjonction." },
            { titre: "−∗ contre ⊸ et →", t: "*A −∗ B* est l'implication multiplicative de BI, comparable à ⊸. Elle ne se confond ni avec $→$ de BI (additive) ni avec le $→$ de la pertinence." },
          ],
        },
        {
          b: "histoire",
          titre: "Logique de séparation et logiques spatiales",
          t: [
            "La **logique de séparation** est la version classique de BI utilisée pour **vérifier des programmes qui manipulent la mémoire** (pointeurs, listes, arbres). Elle a été développée par Samin Ishtiaq et Peter O'Hearn (2001, *BI as an Assertion Language for Mutable Data Structures*) et par John Reynolds (2002, *Separation Logic: a Logic for Shared Mutable Data Structures*). Un état est un **tas** (une fonction partielle des adresses vers les valeurs). *P ∗ Q* est vraie dans un tas quand on peut le partager en deux tas **de domaines disjoints**, l'un satisfaisant *P* et l'autre *Q*. *P −∗ Q* est vraie quand tout tas disjoint qui satisfait *P* donne, une fois ajouté, un tas qui satisfait *Q*.",
            "Sa règle emblématique est la **règle de cadre** (*frame rule*) : de *{P} C {Q}* on tire *{P ∗ R} C {Q ∗ R}*, pourvu que le programme *C* ne modifie pas les variables libres de *R*. Un programme qui ne touche qu'à une partie de la mémoire se vérifie en ignorant le reste : c'est l'apport de ∗, qui garantit que *R* décrit des cases que *C* ne touche pas.",
            "Les **logiques spatiales** (Caires, Cardelli, Lozes ; Calcagno et coll.) emploient les mêmes idées pour décrire des calculs de processus et des structures arborescentes, en composant des ressources par des opérateurs de composition.",
          ],
        },
      ],
    },
    {
      id: "cl-idee",
      titre: "La logique consommatrice CL : l'idée et son langage",
      blocs: [
        {
          b: "p",
          t: "La logique linéaire et BI répondent bien aux besoins de leurs spécialistes, mais leur syntaxe décourage : dix connecteurs, des règles de contexte propres à chacun. Badran Raddaoui, dans sa thèse sur l'argumentation, propose en 2013 une logique de ressources **beaucoup plus simple**, la **logique consommatrice**, notée **CL** (*Consumption Logic* ; Besnard, Grégoire et Raddaoui, *An Argumentation Framework for Reasoning about Bounded Resources*, 2012). Elle est conçue pour satisfaire les **quatre exigences** du cahier des charges, et elle le fait en restant le plus proche possible de la logique propositionnelle.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un choix de simplicité", t: "CL **n'introduit aucun connecteur nouveau** : on garde $¬$, $∧$, $∨$, $→$, $↔$. On ne rencontre ni ⊗, ni &, ni ⊕, ni ⅋, ni les exponentielles, ni ∗. Du coup, on peut reprendre, avec de légères adaptations, les algorithmes bien connus de la logique propositionnelle (tableaux, et, en perspective, résolution et SAT)." },
            { titre: "Un choix de mesure", t: "À la différence de la logique linéaire, où une implication transforme toute la ressource, CL ne consomme **que la quantité nécessaire**. Un raisonnement qui engage trois copies d'une ressource sur dix en laisse sept. C'est la quatrième exigence (consommation partielle), que la logique linéaire ne satisfait pas." },
            { titre: "Une famille", t: "CL appartient à la famille **production-consommation et cumul de ressources** : elle formalise la production, la consommation et l'accumulation de ressources. Ses auteurs ne critiquent pas les autres logiques de ressources : ils proposent une voie alternative, plus simple." },
          ],
        },
        {
          b: "def",
          titre: "multi-ensemble",
          t: [
            "Un **multi-ensemble** est un ensemble où un même élément peut figurer **plusieurs fois**, chaque occurrence étant comptée. ${p, p, q}$ est un multi-ensemble à trois éléments, différent de ${p, q}$. En logique propositionnelle, on raisonne sur des ensembles, qui ne distinguent pas « une fois » de « dix fois » ; dans CL, on raisonne sur des multi-ensembles : *chaque occurrence est un exemplaire distinct*.",
            "Les multi-ensembles de formules se notent $Δ$, $Θ$, $Λ$, $Σ$. L'**union multi-ensembliste**, notée *⊎*, **additionne** les exemplaires : *{p} ⊎ {p} = {p, p}*, alors que {p} ∪ {p} = {p}. Par exemple, *{p, p → ¬q} ⊎ {p, q ∧ r}* est le multi-ensemble {p, p → ¬q, p, q ∧ r}. On écrit aussi $Δ, ψ$ pour « le multi-ensemble $Δ$ avec un exemplaire de plus de $ψ$ ». La **cardinalité** *|Δ|* compte **toutes** les copies : *|{p, p, q}| = 3*, alors que l'ensemble {p, p, q} = {p, q} est de taille 2.",
          ],
        },
        {
          b: "def",
          titre: "le langage LCL",
          t: [
            "L'alphabet de CL est celui de la logique propositionnelle : des **variables** $p$, $q$, $r$, … et les connecteurs $¬$, $∨$, $∧$, $→$, $↔$, avec les parenthèses. Les formules sont construites de la manière habituelle. La différence est **de lecture** : chaque variable est une **ressource élémentaire**, c'est-à-dire **un exemplaire** d'une ressource.",
            "Un **littéral** est une formule qui a exactement une variable, éventuellement précédée d'une négation : $p$ et $¬p$ sont des littéraux. À la différence de la logique propositionnelle, une même formule peut exister en **plusieurs occurrences non assimilables**. Le symbole $⊥$ désigne une formule incohérente quelconque de CL.",
          ],
        },
        {
          b: "ex",
          titre: "compter avec la conjonction",
          t: "Un littéral positif $p$ désigne **une seule** copie de la ressource $p$. Pour dire qu'on en possède deux, on écrit $p ∧ p$ (ou, comme multi-ensemble, ${p, p}$). Sur les ressources élémentaires, la conjonction de CL se lit comme l'**addition** des entiers : $p ∧ p ∧ p$ veut dire « trois $p$ », et *p ∧ … ∧ p* avec $n$ occurrences veut dire « $n$ exemplaires de $p$ ». Conséquence : $p ∧ p$ n'est **pas** équivalente à $p$, ni $p ∧ p ∧ p$ à $p ∧ p$.",
        },
        {
          b: "piege",
          titre: "la négation, une dette",
          t: [
            "Dans la logique classique, $¬p$ dit que $p$ est fausse. Dans CL, $¬p$ désigne qu'**un exemplaire précis** de $p$ n'est **pas disponible**, et non qu'aucune copie de $p$ ne l'est. Une image utile est la **dette** : $p$ est un avoir d'un exemplaire, $¬p$ la dette d'un exemplaire. Deux avoirs ($p ∧ p$) sont **annulés** par deux dettes ($¬p ∧ ¬p$), mais **une** dette ($¬p$) n'en annule qu'un, il en reste un.",
            "L'image a une limite : la contradiction reste **explosive** dans CL (voir plus bas). Dès qu'un multi-ensemble contient à la fois $p$ et $¬p$, on peut en déduire n'importe quoi. La dette dit combien d'exemplaires sont annulés, pas qu'on évite la contradiction.",
          ],
        },
        {
          b: "p",
          t: "Après qu'une formule a servi dans un raisonnement, elle est **consommée** : elle ne peut plus être réutilisée dans le même raisonnement, et elle est **remplacée par ses conséquences**, qui peuvent à leur tour servir. C'est ce qu'on attendait de l'euro : une fois l'achat fait, la formule « j'ai un euro » a disparu, et il reste « j'ai une barre ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ensemble → multi-ensemble", t: "L'ensemble de prémisses de la logique classique est remplacé par un multi-ensemble : les copies comptent." },
            { titre: "Vrai → disponible", t: "Ce que la vérité est aux propositions, la **disponibilité** l'est aux ressources : une ressource est disponible quand on en possède des exemplaires, prêts à être consommés." },
            { titre: "Atome → un exemplaire", t: "Une variable propositionnelle représente un exemplaire d'une ressource élémentaire." },
            { titre: "Formule utilisée → consommée", t: "Les formules d'une preuve sont des ressources que l'on peut consommer **autant de fois qu'elles apparaissent**, pas davantage. Une connaissance n'est consommée qu'**une seule fois**." },
          ],
        },
        {
          b: "retenir",
          t: [
            "CL garde le langage propositionnel : $¬$, $∧$, $∨$, $→$, $↔$ et les variables.",
            "Les formules sont des **multi-ensembles** : les copies comptent, et *⊎* additionne.",
            "Un littéral est **une** copie ; $p ∧ p$ en est **deux** ; $¬p$ est la dette d'**un** exemplaire.",
            "Une formule utilisée est **consommée**, puis remplacée par ses conséquences.",
          ],
        },
      ],
    },
    {
      id: "cl-perdues",
      titre: "Ce qui tombe dans CL",
      blocs: [
        {
          b: "p",
          t: "Comme toute logique de ressources, CL se définit d'abord par ce qu'elle **refuse**. On écrit $Δ ⊢ φ$ pour « φ se déduit du multi-ensemble $Δ$ dans CL » (noté *⊢CL* quand il faut distinguer de la conséquence classique), et la définition précise vient dans la section suivante. Les exemples ci-dessous sont à prendre comme des faits à vérifier ensuite par la méthode des tableaux.",
        },
        {
          b: "def",
          titre: "contraction (rejetée)",
          t: "La **contraction** autorise à fusionner deux copies identiques en une seule : de $Δ ⊢ Λ, φ, φ$ on tire $Δ ⊢ Λ, φ$ à droite ; à gauche, de $Γ, ψ, ψ ⊢ φ$ on tire $Γ, ψ ⊢ φ$. CL la **rejette** : deux copies restent deux. Exemple : avec deux $p$, on déduit $q$ de $p → (p → q)$ ; avec un seul, non. L'axiome $(p → (p → q)) → (p → q)$ n'est donc pas un théorème de CL, ni $p → (p ∧ p)$ (créer un exemplaire). Rejeter la contraction est le geste central de toutes les logiques de ressources.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Idempotence de ∧ et de ∨", t: "$p ∧ p$ n'est pas équivalente à $p$ : de $p ∧ p$ on tire $p$ (on peut jeter un exemplaire, l'affaiblissement est gardé), mais de $p$ on ne tire pas $p ∧ p$ (on ne crée pas d'exemplaire). De même $p ∨ p$ ne donne pas $p$, alors que $p$ donne $p ∨ p$." },
            { titre: "Distributivité", t: "$p ∧ (q ∨ r)$ n'est pas équivalente à $(p ∧ q) ∨ (p ∧ r)$, ni $p ∨ (q ∧ r)$ à $(p ∨ q) ∧ (p ∨ r)$. Raison : **chaque exemplaire ne sert qu'une fois**, et la distributivité en utilise deux. Dans le premier cas, le sens $p ∧ (q ∨ r) ⊢ (p ∧ q) ∨ (p ∧ r)$ échoue : à gauche, $p$ figure **une** fois ; à droite, **deux** fois. Le sens inverse reste valide. Dans le second cas, c'est le sens $(p ∨ q) ∧ (p ∨ r) ⊢ p ∨ (q ∧ r)$ qui échoue." },
            { titre: "Coupure", t: "De $Δ ⊢ φ$ et $Δ, φ ⊢ ψ$, on ne tire pas $Δ ⊢ ψ$. Si $Δ$ prouve $φ$, utiliser $φ$ dans une autre preuve **en gardant** $Δ$ revient à employer deux fois les ressources de $Δ$. Contre-exemple : de $Δ = {p, ¬p ∨ q, p → r}$ on déduit $p$ ; avec un exemplaire de plus de $p$, on déduit $q ∧ r$ ; mais $Δ$ seul ne déduit pas $q ∧ r$ (il n'y a qu'un $p$ pour servir à la fois $¬p ∨ q$ et $p → r$)." },
            { titre: "Introduction du ET", t: "De $Δ ⊢ φ$ et $Δ ⊢ ψ$, on ne tire pas $Δ ⊢ φ ∧ ψ$ : les deux conséquences d'un même multi-ensemble peuvent réclamer **le même exemplaire**. Contre-exemple : ${¬p, p ∨ q}$ déduit $¬p$, et déduit $q$ (syllogisme disjonctif), mais pas $¬p ∧ q$." },
          ],
        },
        {
          b: "piege",
          titre: "attention : ce qui tient encore, et un énoncé de la source à corriger",
          t: [
            "CL **n'abandonne pas tout**. Restent valides les lois de De Morgan ($¬(p ∨ q) ≡ ¬p ∧ ¬q$, $¬(p ∧ q) ≡ ¬p ∨ ¬q$), la double négation ($¬¬p ≡ p$), les lois qui définissent l'implication ($p → q ≡ ¬p ∨ q$) et $¬(p → q) ≡ p ∧ ¬q$. Reste valide aussi l'**affaiblissement** (une copie en trop ne gêne pas) : $p → (q → p)$ est un théorème de CL, contrairement à R.",
            "Une formulation de la source est à corriger : on y lit que $p ∧ p$ « n'implique pas $p$ ». C'est faux : $p ∧ p ⊢ p$ **est valide** (il suffit de n'utiliser qu'une copie). Ce qui est vrai, c'est que $p ∧ p$ et $p$ ne sont **pas équivalentes**, parce que $p ⊬ p ∧ p$.",
            "Enfin, la coupure se lit dans le sens du **multi-ensemble** : $Δ, φ$ ajoute un exemplaire. Avec l'union ensembliste ∪, quand $φ$ est déjà dans $Δ$, $Δ ∪ {φ}$ est $Δ$ lui-même et la règle serait triviale. C'est l'union *⊎* qui fait apparaître le contre-exemple.",
          ],
        },
        {
          b: "rem",
          titre: "CL n'est pas une logique de la pertinence",
          t: "Il serait tentant de ranger CL parmi les logiques de ce module, puisqu'elle refuse comme elles un principe structurel. Mais elle refuse la **contraction**, la pertinence refusant l'**affaiblissement**. Du coup, CL est **explosive** : ${p, ¬p} ⊢ q$ pour toute $q$, et $p → (q → p)$ est démontrable. Elle diffère aussi du chapitre « Le partage des variables » : elle ne respecte pas le critère. Ce qui rapproche CL de la pertinence est la **démarche** : comme la pertinence, elle montre qu'un principe classique n'est pas gratuit et qu'une logique peut lui renoncer sans cesser d'être une logique.",
        },
      ],
    },
    {
      id: "cl-tableaux",
      titre: "Les tableaux de CL",
      blocs: [
        {
          b: "p",
          t: "CL se définit par une **procédure de preuve** : la méthode des tableaux sémantiques (inventée par Beth, développée par Smullyan en 1968 ; voir le chapitre « La méthode des arbres » de la logique propositionnelle), adaptée pour qu'un exemplaire ne serve qu'une fois. On prouve une formule $φ$ sous les hypothèses $Δ$ par **réfutation** : on montre que le multi-ensemble de départ, noté *Δ ⊎ {¬φ}*, est incohérent.",
        },
        {
          b: "def",
          titre: "les deux restrictions",
          t: "Un tableau classique recopie sous chaque branche les formules non décomposées, et peut fermer des dizaines de branches avec une même formule d'un ancêtre. Deux restrictions rendent la méthode **consommatrice**. **(i)** Une formule n'est pas dupliquée systématiquement sur toutes les branches : ses occurrences bornent le **nombre d'emplois**. **(ii)** La fermeture respecte le principe qu'un **exemplaire de littéral ne sert qu'une fois** dans la fermeture de tout le tableau. C'est la traduction mécanique de « on ne consomme qu'une fois chaque exemplaire », et c'est ce qui fait qu'un euro ne paie qu'un achat.",
        },
        {
          b: "p",
          t: "Chaque **règle de décomposition** a un **antécédent** (la formule décomposée, qui est **consommée**) et des **conséquents** (qui la remplacent). Du fait des lois de De Morgan, les règles se rangent en deux familles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "R-règles (réécriture, sans embranchement)", t: "(¬∨) : $¬(φ ∨ ψ)$ donne $¬φ$ et $¬ψ$. (∧) : $φ ∧ ψ$ donne $φ$ et $ψ$. (¬→) : $¬(φ → ψ)$ donne $φ$ et $¬ψ$. (¬¬) : $¬¬φ$ donne $φ$. Les conséquents remplacent l'antécédent sur la **même branche**, et étiquettent deux nœuds successifs. La règle (∧) transforme **une** copie de $φ ∧ ψ$ en une copie de $φ$ et une copie de $ψ$ : c'est l'addition des ressources lue à l'envers." },
            { titre: "I-règles (introduction de branches)", t: "(∨) : $φ ∨ ψ$ ouvre deux branches, $φ$ et $ψ$. (¬∧) : $¬(φ ∧ ψ)$ ouvre $¬φ$ et $¬ψ$. (→) : $φ → ψ$ ouvre $¬φ$ et $ψ$. (↔) : $φ ↔ ψ$ ouvre $φ ∧ ψ$ et $¬φ ∧ ¬ψ$. (¬↔) : $¬(φ ↔ ψ)$ ouvre $φ ∧ ¬ψ$ et $¬φ ∧ ψ$. Ce sont les règles du tableau classique, **sans recopie** sur chaque branche des autres formules. Les conjonctions que produisent (↔) et (¬↔) se décomposent ensuite par (∧)." },
          ],
        },
        {
          b: "rem",
          titre: "l'ordre compte",
          t: "Dans un calcul de ressources, l'ordre n'est pas anodin. Les R-règles doivent être appliquées **avant** les I-règles : si on ouvre d'abord une branche, les formules non décomposées qu'on y porte se décomposent ensuite **dans les deux sous-arbres**, et leurs conséquences sont alors dupliquées, ce qui double la consommation. C'est une règle de méthode qu'on suit toujours ici.",
        },
        {
          b: "def",
          titre: "tableau sémantique et fermeture",
          t: [
            "Soit $Λ$ un multi-ensemble fini de formules. Un **tableau sémantique** de $Λ$ est un arbre fini dont la racine porte les éléments de $Λ$ et dont les autres nœuds sont des formules, construit par application des R-règles puis des I-règles. Une règle ne s'applique qu'à une **occurrence non encore traitée** du chemin qui va du nœud à la racine, et **une seule fois** : $p ∧ p$ donne deux $p$, jamais quatre. Une fois traitée, une occurrence ne se décompose plus ; ses conséquents sont des candidats à de nouvelles décompositions.",
            "**Fermer une branche**, c'est étiqueter deux nœuds de la branche qui sont des **littéraux complémentaires** ($p$ et $¬p$) **non encore étiquetés**. Un tableau est **fermé** s'il existe une énumération de ses branches qui permet de toutes les fermer l'une après l'autre, en **conservant** l'étiquetage des fermetures précédentes (on n'efface pas ce qui a servi à fermer la première branche pour fermer la deuxième). Sinon il est **ouvert**. On marque d'un signe × les littéraux employés pour fermer.",
          ],
        },
        {
          b: "rem",
          titre: "la différence avec le tableau classique",
          t: "Dans un tableau classique, un littéral d'un nœud ancêtre peut fermer toutes les branches qui en descendent. Ici, **chaque exemplaire de littéral ferme au plus une branche**. L'ordre dans lequel on ferme les branches ne compte que pour la recherche : on cherche **un** bon ordre, et un tableau est fermé s'il en existe au moins un.",
        },
        {
          b: "def",
          titre: "déduction consommatrice",
          t: "Soient $Δ$ un multi-ensemble de formules et $φ$ une formule de CL. **$Δ$ implique $φ$ dans CL**, noté *Δ ⊢CL φ* (ou $Δ ⊢ φ$ ici), si et seulement s'il existe un **tableau fermé** pour *Δ ⊎ {¬φ}*. L'**équivalence** $φ ≡ ψ$ dans CL abrège « $φ ⊢ ψ$ et $ψ ⊢ φ$ », que l'on écrit aussi $⊢ φ ↔ ψ$. Pour une prémisse unique, on omet les accolades : $φ ⊢ ψ$.",
        },
        {
          b: "p",
          t: "La méthode se résume en **quatre temps**. (1) On écrit à la racine les hypothèses et la négation de la conclusion. (2) On applique toutes les R-règles possibles. (3) On applique les I-règles aux occurrences non traitées. (4) On ferme les branches, en n'employant qu'une fois chaque exemplaire de littéral. Une occurrence traitée est **consommée** : on ne peut plus ni la décomposer ni l'utiliser.",
        },
        {
          b: "h",
          t: "Premier exemple : une déduction qui réussit",
        },
        {
          b: "p",
          t: "Soit $Δ = {¬(p → ¬p), ¬(p ∧ (¬q ∨ ¬r))}$ et $φ := p ∧ q ∧ r$ ; on veut montrer $Δ ⊢ φ$. La racine porte les trois formules $¬(p → ¬p)$, $¬(p ∧ (¬q ∨ ¬r))$ et $¬(p ∧ q ∧ r)$.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**R-règles.** (¬→) sur la première : $p$ et $¬¬p$ ; puis (¬¬) : $p$. On dispose de **deux** exemplaires de $p$.",
            "**I-règle sur la deuxième**, $¬(p ∧ (¬q ∨ ¬r))$, de forme (¬∧) : deux branches, $¬p$ et $¬(¬q ∨ ¬r)$. La branche **$¬p$** se ferme avec un premier $p$ (×).",
            "Dans l'autre branche, (¬∨) donne $¬¬q$ et $¬¬r$, puis (¬¬) donne $q$ et $r$.",
            "**I-règle sur la troisième**, $¬(p ∧ q ∧ r)$ : trois branches terminales, $¬p$, $¬q$ et $¬r$. La branche $¬p$ se ferme avec le **second** $p$, la branche $¬q$ avec $q$, la branche $¬r$ avec $r$.",
            "Les quatre branches sont fermées, sans jamais réutiliser un exemplaire : $Δ ⊢ p ∧ q ∧ r$.",
          ],
        },
        {
          b: "h",
          t: "Deuxième exemple : un tableau ouvert, l'euro",
        },
        {
          b: "p",
          t: "Avec $Δ = {p, p → q, p → r}$ et $φ := q ∧ r$ (l'euro, la barre, le gâteau), la racine porte $p$, $p → q$, $p → r$ et $¬(q ∧ r)$. Aucune R-règle ne s'applique. On ouvre $¬(q ∧ r)$ : deux branches, $¬q$ et $¬r$. Dans la branche $¬q$, (→) sur $p → q$ donne $¬p$ ou $q$ ; $q$ se ferme avec $¬q$, et $¬p$ se ferme avec l'**unique** $p$. Dans la branche $¬r$, (→) sur $p → r$ donne $¬p$ ou $r$ ; $r$ se ferme avec $¬r$, mais $¬p$ réclame lui aussi un $p$, et le seul est déjà employé : **cette branche reste ouverte**. Le tableau est ouvert : $Δ ⊬ q ∧ r$.",
        },
        {
          b: "p",
          t: "Pour la disjonction, tout se passe bien : $Δ ⊢ q ∨ r$. La racine porte $¬(q ∨ r)$, que (¬∨) transforme en $¬q$ et $¬r$ sur la **même** branche. (→) sur $p → q$ donne $¬p$ (fermé par $p$) ou $q$ (fermé par $¬q$). On n'a même pas besoin de $p → r$ : **une seule** branche, deux fermetures. C'est la conclusion qu'on attendait : « une barre **ou** un gâteau ».",
        },
        {
          b: "h",
          t: "Troisième exemple : un tableau ouvert pour manque d'exemplaires",
        },
        {
          b: "p",
          t: "Soit $Δ = {¬r → s, ¬p ∧ q, ¬p → ¬r}$ et $φ := ¬(¬p → ¬s) ∧ q$. Classiquement, $Δ$ entraîne $φ$ : $¬p$ est vrai, donc $¬r$ et $s$ aussi, donc $¬p → ¬s$ est faux. Dans CL, il manque un exemplaire. Racine : les trois hypothèses et $¬φ$. (∧) sur $¬p ∧ q$ donne $¬p$ et $q$. (¬∧) sur $¬φ$ donne $¬¬(¬p → ¬s)$ ou $¬q$ ; la branche $¬q$ se ferme avec $q$. Dans l'autre, $¬p → ¬s$ s'ouvre en $¬¬p$ ($p$, qui se ferme avec **le** $¬p$ de la racine) et $¬s$. Pour fermer cette dernière branche, il faut $s$ (par $¬r → s$, qui ouvre $¬¬r$ et $s$) et, pour $r$, un $¬r$ qui vient de $¬p → ¬r$ (qui ouvre $¬¬p$ et $¬r$) ; mais la branche $¬¬p$, qui devient $p$, réclame un $¬p$ : il n'y en a **plus**. Une branche reste ouverte : $Δ ⊬ φ$. Avec un exemplaire de plus de $¬p$, le tableau se ferme.",
        },
        {
          b: "retenir",
          t: [
            "Le tableau de CL est un tableau classique où un exemplaire de littéral ne ferme qu'une branche, et où une occurrence ne se décompose qu'une fois.",
            "R-règles d'abord (sans embranchement), I-règles ensuite.",
            "$Δ ⊢ φ$ quand *Δ ⊎ {¬φ}* a un tableau fermé.",
            "Un tableau ouvert signale un **manque d'exemplaires** ou l'absence de dérivation.",
          ],
        },
      ],
    },
    {
      id: "cl-proprietes",
      titre: "Propriétés, limites et bilan",
      blocs: [
        {
          b: "thm",
          nom: "réflexivité et monotonie de ⊢CL",
          t: "(Réflexivité) $Δ, φ ⊢ φ$. (Monotonie) si $Δ ⊢ φ$ alors $Δ, ψ ⊢ φ$ : ajouter un exemplaire inutile ne gêne jamais.",
          preuve: [
            "Réflexivité. Par récurrence sur $φ$, on montre que ${φ, ¬φ}$ a un tableau fermé, où chaque formule n'est décomposée qu'une fois. Si $φ$ est une variable, $φ$ et $¬φ$ sont complémentaires. Si $φ := ¬ψ$, (¬¬) donne $ψ$ et on se ramène à ${ψ, ¬ψ}$. Si $φ := ψ ∧ χ$, (∧) donne $ψ$ et $χ$ et (¬∧) donne deux branches, $¬ψ$ (fermée par $ψ$, par hypothèse de récurrence) et $¬χ$ (fermée par $χ$) : chaque branche emploie ses propres exemplaires. Les cas $∨$ et $→$ sont analogues, et pour $↔$ les quatre branches se ferment chacune par la récurrence sur $ψ$ ou $χ$.",
            "Monotonie. Un tableau fermé pour *Δ ⊎ {¬φ}* reste fermé pour *Δ ⊎ {¬φ, ψ}* : l'exemplaire supplémentaire n'est pas décomposé et ne sert à aucune fermeture.",
          ],
        },
        {
          b: "thm",
          nom: "CL est plus faible que la logique classique",
          t: "Si $Δ ⊢ φ$ dans CL, alors $φ$ est conséquence **classique** de l'ensemble des formules de $Δ$ (les copies s'oublient). La réciproque est fausse : ${p, p → q, p → r} ⊨ q ∧ r$ classiquement, mais ${p, p → q, p → r} ⊬ q ∧ r$ dans CL.",
          preuve: "Un tableau fermé de CL est en particulier un tableau classique fermé : mêmes règles de décomposition, même condition de fermeture (une paire de littéraux complémentaires), avec en plus des restrictions. Si $Δ ⊢ φ$ dans CL, la méthode classique des tableaux réfute donc $Δ ∪ {¬φ}$, c'est-à-dire $Δ ⊨ φ$ (théorème de complétude de la méthode des arbres). La réciproque tombe sur l'euro (voir plus haut).",
        },
        {
          b: "rem",
          titre: "CL est décidable",
          t: "Chaque règle décompose une occurrence en formules plus petites, et ne s'applique qu'une fois à cette occurrence : un tableau est fini, il n'y a qu'un nombre fini de tableaux pour un multi-ensemble donné, et pour chacun un nombre fini d'affectations des exemplaires aux fermetures. Savoir si $Δ ⊢ φ$ est donc une question décidable.",
        },
        {
          b: "piege",
          titre: "un énoncé de la source qu'il faut rectifier : l'équivalence à gauche",
          t: [
            "La source énonce une troisième propriété : « si $Δ, φ ⊢ χ$ et $⊢ φ ↔ ψ$, alors $Δ, ψ ⊢ χ$ » (équivalence logique à gauche), et la démontre en passant de $φ$ à $ψ$ **sans justification**. Elle est **fausse dans le calcul tel que défini ici**. Contre-exemple : $φ := p ↔ p$ et $ψ := p → p$. On a $φ ⊢ ψ$ et $ψ ⊢ φ$ (les deux sont interdéductibles, et $⊢ φ ↔ ψ$). Mais avec $Δ = {p ∨ p}$ et $χ := p$ : $Δ, φ ⊢ p$, et $Δ, ψ ⊬ p$.",
            "La raison est que la règle (↔) donne **deux** exemplaires ($p ∧ p$ ou $¬p ∧ ¬p$), alors que la règle (→) ne donne qu'un exemplaire à la fois ($¬p$ ou $p$). Avec $p ↔ p$, la branche $p, p$ se ferme tout de suite avec le $¬p$ de la racine, et la branche $¬p, ¬p$ se ferme avec les deux branches de $p ∨ p$ ; avec $p → p$, deux branches réclament le même $¬p$ de la racine. Deux formules interdéductibles ne sont donc **pas toujours substituables** dans les hypothèses d'une déduction de CL : la substitution des équivalents, qui va de soi en logique classique, est perdue.",
          ],
        },
        {
          b: "rem",
          titre: "le raisonnement par cas, lui aussi",
          t: "Un autre effet du principe « un exemplaire ferme une branche » : appliqué à la lettre, le calcul ne démontre pas le raisonnement par cas. De $p ∨ q$, $p → r$ et $q → r$, on ne tire pas $r$ : les deux cas réclament chacun le même $¬r$, qui est à la racine et ne ferme qu'une branche. La source ne le signale pas ; c'est une conséquence de la définition de la fermeture. Une logique de ressources qui veut un raisonnement par cas valide doit traiter l'exemplaire de la conclusion comme partagé entre les cas, ce qui est le rôle des connecteurs additifs de la logique linéaire.",
        },
        {
          b: "rem",
          titre: "avantage et inconvénient",
          t: "L'**avantage** de CL est sa **simplicité** : ce sont les connecteurs de la logique propositionnelle, donc une logique proche de celle qu'on connaît et, pour l'intelligence artificielle, plus facile à adopter que la logique linéaire ou BI. L'**inconvénient** est l'absence de **sémantique** : CL n'est définie que par sa procédure de preuve. En logique classique, une valuation donne une valeur à chaque variable, et toutes les copies d'une formule ont la même valeur, sans égard à leur nombre. Une sémantique de CL devrait donner à chaque **exemplaire** un statut propre (disponible ou non) : elle reste à inventer. Les autres pistes ouvertes sont l'adaptation de la **résolution** et l'emploi des méthodes **SAT**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Logique linéaire", t: "Retire l'affaiblissement **et** la contraction. Connecteurs en deux versions, plus les exponentielles ! et ?. Une implication transforme toute la ressource. Riche, mais syntaxe complexe ; sémantique abondante (phases, espaces cohérents)." },
            { titre: "BI", t: "Deux manières de regrouper et deux conjonctions, deux implications. Pense le **partage** et la **séparation**, pas la consommation. Version classique : logique de séparation, au service de la vérification de programmes." },
            { titre: "CL", t: "Retire la contraction (et la coupure, et l'introduction du ET) mais garde l'affaiblissement. **Aucun connecteur nouveau** : multi-ensembles, tableaux à fermeture consommatrice. Consomme la quantité nécessaire. Pas de sémantique." },
          ],
        },
        {
          b: "histoire",
          titre: "Repères",
          t: [
            "**Roorda**, 1991 : l'appellation « logiques de ressources ». **Girard**, 1987 : la logique linéaire, texte fondateur (*Theoretical Computer Science*, vol. 50). **O'Hearn et Pym**, 1999 : BI (*Bulletin of Symbolic Logic*, vol. 5). **Ishtiaq et O'Hearn**, 2001, puis **Reynolds**, 2002 : la logique de séparation. **Besnard, Grégoire et Raddaoui**, 2012, puis **Raddaoui**, thèse, 2013 : la logique consommatrice.",
            "Le chapitre « Conflits sans contradiction » de la logique « Argumentation » traite l'argumentation **dans** une logique consommatrice (arguments, contre-arguments, arbres argumentatifs) : le présent chapitre en présente la logique elle-même.",
          ],
        },
      ],
    },
  ],
  exercices: parNiveau([
    {
      id: "r01", niveau: 1, notions: ["besoin"], type: "qcm",
      question: "En logique classique, de $φ$ et de $φ → ψ$ on tire $ψ$. Que devient $φ$ ?",
      options: [
        { t: "Elle reste disponible, intacte", juste: true, pourquoi: "Une prémisse classique ne s'use pas : c'est ce qui rend le raisonnement absurde pour des ressources." },
        { t: "Elle est consommée et disparaît", pourquoi: "C'est ce que voudrait une logique de ressources, pas la logique classique." },
        { t: "Elle devient fausse", pourquoi: "Rien ne change sa valeur de vérité." },
        { t: "Elle est remplacée par $ψ$", pourquoi: "C'est le comportement des logiques de ressources, pas de la logique classique." },
      ],
    },
    {
      id: "r02", niveau: 1, notions: ["besoin"], type: "vraifaux",
      affirmation: "En logique classique, une même prémisse peut servir autant de fois qu'on veut dans une déduction.",
      juste: true,
      pourquoi: "Rien dans les règles classiques ne limite le nombre d'emplois d'une prémisse (contraction et affaiblissement sont valides).",
    },
    {
      id: "r03", niveau: 1, notions: ["structurelles", "ll-connecteurs"], type: "qcm",
      question: "Quelles règles structurelles la logique linéaire retire-t-elle ?",
      options: [
        { t: "L'affaiblissement et la contraction", juste: true, pourquoi: "Sans elles, on ne peut ni jeter ni dupliquer une hypothèse." },
        { t: "La permutation seule", pourquoi: "Seules les logiques non commutatives la retirent." },
        { t: "La coupure seule", pourquoi: "La coupure est éliminable, elle n'est pas retirée." },
        { t: "L'affaiblissement seulement", pourquoi: "C'est le geste de la pertinence, qui garde la contraction." },
      ],
    },
    {
      id: "r04", niveau: 1, notions: ["structurelles"], type: "qcm",
      question: "Quelle règle structurelle fusionne deux copies identiques d'une hypothèse en une seule ?",
      options: [
        { t: "La contraction", juste: true, pourquoi: "De $Γ, ψ, ψ ⊢ φ$ elle tire $Γ, ψ ⊢ φ$ : la réutilisation d'une hypothèse." },
        { t: "L'affaiblissement", pourquoi: "Il ajoute une hypothèse inutile, il ne fusionne rien." },
        { t: "La permutation", pourquoi: "Elle change l'ordre des hypothèses." },
        { t: "La coupure", pourquoi: "Elle élimine une formule intermédiaire." },
      ],
    },
    {
      id: "r05", niveau: 1, notions: ["cl-langage"], type: "nombre",
      question: "Quelle est la cardinalité du multi-ensemble ${p, p, q, p}$ ?",
      reponse: 4,
      pourquoi: "La cardinalité compte toutes les copies : trois $p$ et un $q$. L'ensemble ${p, q}$, lui, est de taille 2.",
    },
    {
      id: "r06", niveau: 1, notions: ["familles"], type: "qcm",
      question: "Dans quelle famille range-t-on la logique linéaire ?",
      options: [
        { t: "Production-consommation", juste: true, pourquoi: "Une formule se produit et se consomme. La logique consommatrice CL appartient à la même famille." },
        { t: "Partage-séparation", pourquoi: "C'est la famille de BI." },
        { t: "Pertinence-explosion", pourquoi: "Cette famille n'existe pas." },
        { t: "Localisation-modalité", pourquoi: "Ce n'est pas une famille de logiques de ressources." },
      ],
    },
    {
      id: "r07", niveau: 1, notions: ["besoin"], type: "formaliser",
      phrase: "J'ai un euro et, si j'ai un euro, j'achète une barre.",
      dictionnaire: { p: "j'ai un euro", q: "j'achète une barre" },
      attendue: "p ∧ (p → q)",
    },
    {
      id: "r08", niveau: 2, notions: ["besoin"], type: "validite",
      premisses: ["p", "p → q", "p → r"], conclusion: "q ∧ r",
      explication: "Classiquement valide : c'est l'absurdité de l'euro, qui permet d'acheter la barre et le gâteau avec un seul euro. Une logique de ressources refuse cette déduction.",
    },
    {
      id: "r09", niveau: 2, notions: ["cl-perdues"], type: "equivalence",
      a: "p ∧ p", b: "p",
      explication: "Classiquement équivalentes (idempotence). Dans CL, $p ∧ p ⊢ p$ mais $p ⊬ p ∧ p$ : une copie ne vaut pas deux copies.",
    },
    {
      id: "r10", niveau: 2, notions: ["ll-exemples"], type: "vraifaux",
      affirmation: "En logique linéaire, de *A ⊗ B* on peut tirer *A* seul.",
      juste: false,
      pourquoi: "Ce serait jeter *B*, ce qui est interdit sans affaiblissement. Pour tirer *A* seul, il faut *A & B*.",
    },
    {
      id: "r11", niveau: 2, notions: ["signes"], type: "qcm",
      question: "Que désigne *A ⊗ B* en logique linéaire ?",
      options: [
        { t: "La conjonction multiplicative : les deux ressources, ensemble, chacune une fois", juste: true, pourquoi: "C'est le tenseur." },
        { t: "La conjonction de Łukasiewicz *max(0, a + b − 1)* sur des degrés de vérité", pourquoi: "Même signe, autre logique : ici il n'y a pas de degrés." },
        { t: "La fusion $¬(A → ¬B)$ de la logique R", pourquoi: "Rôle voisin, mais R garde la contraction et définit la fusion par $→$ et $¬$." },
        { t: "Le ET classique, qui permet de tirer *A*", pourquoi: "Le tenseur ne permet pas de tirer *A* seul." },
      ],
    },
    {
      id: "r12", niveau: 2, notions: ["ll-connecteurs"], type: "qcm",
      question: "Quel connecteur de la logique linéaire exprime un choix fait par celui qui consomme ?",
      options: [
        { t: "*A & B* (avec)", juste: true, pourquoi: "On dispose des deux possibilités mais on n'en exerce qu'une, au choix du consommateur." },
        { t: "*A ⊕ B* (plus)", pourquoi: "Ici le choix revient à l'autre partie." },
        { t: "*A ⊗ B* (tenseur)", pourquoi: "On dispose des deux, ensemble." },
        { t: "*!A*", pourquoi: "C'est une ressource inépuisable, pas un choix." },
      ],
    },
    {
      id: "r13", niveau: 2, notions: ["separation", "bi"], type: "vraifaux",
      affirmation: "En logique de séparation, *x ↦ 1 ∗ x ↦ 1* est insatisfaisable.",
      juste: true,
      pourquoi: "Il faudrait séparer la mémoire en deux parties de domaines disjoints, contenant chacune la case *x*. Au contraire, *x ↦ 1 ∧ x ↦ 1* est satisfaisable.",
    },
    {
      id: "r14", niveau: 2, notions: ["bi", "separation"], type: "qcm",
      question: "Que dit *P ∗ Q* en logique de séparation ?",
      options: [
        { t: "La mémoire se sépare en deux parties disjointes, l'une satisfaisant *P*, l'autre *Q*", juste: true, pourquoi: "C'est la conjonction multiplicative." },
        { t: "La même mémoire satisfait *P* et *Q*", pourquoi: "C'est la conjonction additive $∧$." },
        { t: "*P* implique *Q* en consommant *P*", pourquoi: "Ce serait une implication, ici *P −∗ Q* ou ⊸." },
        { t: "*P* ou *Q* au choix", pourquoi: "Ce n'est pas une conjonction." },
      ],
    },
    {
      id: "r15", niveau: 2, notions: ["cl-perdues", "cl-langage"], type: "vraifaux",
      affirmation: "Dans CL, $p ∧ p$ est équivalente à $p$.",
      juste: false,
      pourquoi: "$p ∧ p ⊢ p$ est valide, mais $p ⊬ p ∧ p$ : on ne crée pas d'exemplaire. L'idempotence est rejetée.",
    },
    {
      id: "r16", niveau: 2, notions: ["cl-deduction", "cl-perdues"], type: "nombre",
      question: "Combien d'exemplaires de $p$ faut-il, au minimum, pour déduire $q$ de $p → (p → q)$ dans CL ?",
      reponse: 2,
      pourquoi: "Avec $¬q$ à la racine, $p → (p → q)$ ouvre $¬p$ ou $p → q$, qui ouvre à son tour $¬p$ ou $q$. Deux branches ($¬p$ et $¬p$) réclament chacune un $p$ ; la troisième se ferme par $q$. Il faut donc deux $p$.",
    },
    {
      id: "r17", niveau: 2, notions: ["cl-deduction", "besoin"], type: "vraifaux",
      affirmation: "Dans CL, ${p, p → q, p → r} ⊢ q ∨ r$.",
      juste: true,
      pourquoi: "(¬∨) donne $¬q$ et $¬r$ sur la même branche ; $p → q$ ouvre $¬p$ (fermé par $p$) et $q$ (fermé par $¬q$). Une barre ou un gâteau : c'est la conclusion attendue.",
    },
    {
      id: "r18", niveau: 2, notions: ["cl-deduction", "besoin"], type: "vraifaux",
      affirmation: "Dans CL, ${p, p → q, p → r} ⊢ q ∧ r$.",
      juste: false,
      pourquoi: "Un seul $p$ ne peut fermer qu'une branche ; deux branches réclament un $¬p$ fermé. Le tableau reste ouvert.",
    },
    {
      id: "r19", niveau: 2, notions: ["bi"], type: "qcm",
      question: "Quelles sont les deux implications de BI ?",
      options: [
        { t: "L'implication intuitionniste $→$ et l'implication multiplicative *−∗*", juste: true, pourquoi: "Chacune répond à une des deux conjonctions, $∧$ et *∗*." },
        { t: "$→$ et ⊸ de Girard", pourquoi: "⊸ est l'implication de la logique linéaire." },
        { t: "$→$ et $↔$", pourquoi: "$↔$ est le biconditionnel, pas une seconde implication de BI." },
        { t: "*&* et *⊕*", pourquoi: "Ce sont des conjonction et disjonction additives de la logique linéaire." },
      ],
    },
    {
      id: "r20", niveau: 2, notions: ["cl-langage"], type: "qcm",
      question: "Que désigne $¬p$ dans CL ?",
      options: [
        { t: "Qu'un exemplaire précis de $p$ n'est pas disponible (une dette)", juste: true, pourquoi: "Deux $p$ sont annulés par $¬p ∧ ¬p$, mais pas par un seul $¬p$." },
        { t: "Qu'aucune copie de $p$ n'est disponible", pourquoi: "Ce serait une négation qui nie toute quantité." },
        { t: "Que $p$ est fausse, comme en logique classique", pourquoi: "CL lit les variables comme des ressources, pas des propositions vraies ou fausses." },
        { t: "Que $p$ est consommée", pourquoi: "La consommation est un processus, la négation n'en est pas un." },
      ],
    },
    {
      id: "r21", niveau: 2, notions: ["cl-tableaux"], type: "vraifaux",
      affirmation: "Dans un tableau de CL, la règle (∧) remplace $φ ∧ ψ$ par $φ$ et $ψ$ sur la même branche.",
      juste: true,
      pourquoi: "C'est une R-règle : une copie de $φ ∧ ψ$ est consommée et remplacée par une copie de $φ$ et une copie de $ψ$.",
    },
    {
      id: "r22", niveau: 2, notions: ["cl-tableaux"], type: "qcm",
      question: "Laquelle de ces règles est une I-règle (elle ouvre des branches) ?",
      options: [
        { t: "(→) : $φ → ψ$ donne $¬φ$ ou $ψ$", juste: true, pourquoi: "Elle introduit deux branches." },
        { t: "(∧) : $φ ∧ ψ$ donne $φ$ et $ψ$", pourquoi: "C'est une R-règle." },
        { t: "(¬¬) : $¬¬φ$ donne $φ$", pourquoi: "C'est une R-règle." },
        { t: "(¬∨) : $¬(φ ∨ ψ)$ donne $¬φ$ et $¬ψ$", pourquoi: "C'est une R-règle." },
      ],
    },
    {
      id: "r23", niveau: 3, notions: ["cl-deduction", "cl-langage"], type: "vraifaux",
      affirmation: "Dans CL, ${¬(p ∧ p ∧ q), p, p} ⊢ ¬q$.",
      juste: true,
      pourquoi: "À la racine on ajoute $¬¬q$, donc $q$. (¬∧) sur $¬(p ∧ p ∧ q)$ ouvre $¬p$, $¬p$ et $¬q$ : les deux $p$ ferment les deux premières, $q$ ferme la troisième.",
    },
    {
      id: "r24", niveau: 3, notions: ["cl-deduction", "cl-langage"], type: "vraifaux",
      affirmation: "Dans CL, ${¬(p ∧ p ∧ q), p} ⊢ ¬q$.",
      juste: false,
      pourquoi: "Il y a deux branches $¬p$ à fermer et un seul $p$ : la conjonction $p ∧ p ∧ q$ n'est pas complètement présente.",
    },
    {
      id: "r25", niveau: 3, notions: ["cl-perdues"], type: "vraifaux",
      affirmation: "Dans CL, de $Δ ⊢ φ$ et de $Δ, φ ⊢ ψ$, on peut toujours tirer $Δ ⊢ ψ$.",
      juste: false,
      pourquoi: "La coupure n'est pas admissible : avec $Δ = {p, ¬p ∨ q, p → r}$, on a $Δ ⊢ p$ et $Δ, p ⊢ q ∧ r$, mais $Δ ⊬ q ∧ r$ (un seul $p$ pour deux emplois).",
    },
    {
      id: "r26", niveau: 3, notions: ["cl-perdues"], type: "vraifaux",
      affirmation: "Dans CL, ${¬p, p ∨ q} ⊢ ¬p ∧ q$.",
      juste: false,
      pourquoi: "Le multi-ensemble donne $¬p$ et donne $q$ séparément, mais $q$ s'obtient en consommant $¬p$ (syllogisme disjonctif) : l'introduction du ET n'est pas admissible.",
    },
    {
      id: "r27", niveau: 3, notions: ["cl-perdues"], type: "qcm",
      question: "Lequel de ces quatre énoncés est valide dans CL ?",
      options: [
        { t: "$(p ∧ q) ∨ (p ∧ r) ⊢ p ∧ (q ∨ r)$", juste: true, pourquoi: "Dans chaque cas on n'emploie qu'un seul $p$." },
        { t: "$p ∧ (q ∨ r) ⊢ (p ∧ q) ∨ (p ∧ r)$", pourquoi: "Le but contient $p$ deux fois, l'hypothèse une seule." },
        { t: "$(p ∨ q) ∧ (p ∨ r) ⊢ p ∨ (q ∧ r)$", pourquoi: "C'est le sens de la distributivité de $∨$ qui échoue." },
        { t: "$p ∨ p ⊢ p$", pourquoi: "L'idempotence de $∨$ est rejetée." },
      ],
    },
    {
      id: "r28", niveau: 3, notions: ["cl-bilan", "cl-proprietes"], type: "vraifaux",
      affirmation: "Dans CL, ${p, ¬p} ⊢ q$ pour toute formule $q$.",
      juste: true,
      pourquoi: "La branche $p, ¬p, ¬q$ se ferme avec $p$ et $¬p$ : CL reste explosive, elle n'est pas une logique de la pertinence.",
    },
    {
      id: "r29", niveau: 3, notions: ["cl-bilan", "structurelles"], type: "vraifaux",
      affirmation: "Dans CL, $p → (q → p)$ est un théorème.",
      juste: true,
      pourquoi: "La racine donne $p$, puis $q$ et $¬p$ par (¬→) : $p$ ferme $¬p$ et $q$ reste inutilisé. CL garde l'affaiblissement, contrairement à R.",
    },
    {
      id: "r30", niveau: 3, notions: ["structurelles", "cl-proprietes"], type: "qcm",
      question: "Laquelle de ces règles CL garde-t-elle ?",
      options: [
        { t: "L'affaiblissement (ajouter une copie inutile)", juste: true, pourquoi: "C'est la monotonie : $Δ ⊢ φ$ entraîne $Δ, ψ ⊢ φ$." },
        { t: "La contraction", pourquoi: "Rejetée : deux copies restent deux." },
        { t: "La coupure", pourquoi: "Non admissible." },
        { t: "L'introduction du ET", pourquoi: "Non admissible." },
      ],
    },
    {
      id: "r31", niveau: 3, notions: ["ll-expo"], type: "qcm",
      question: "Que devient $A → B$ dans la traduction de Girard de la logique intuitionniste dans la logique linéaire ?",
      options: [
        { t: "*!A ⊸ B*", juste: true, pourquoi: "L'hypothèse devient inépuisable grâce à l'exponentielle." },
        { t: "*A ⊸ B*", pourquoi: "Ce serait une implication linéaire stricte, sans réutilisation." },
        { t: "*A ⊗ B*", pourquoi: "C'est un tenseur, pas une implication." },
        { t: "*A & B*", pourquoi: "C'est une conjonction additive." },
      ],
    },
    {
      id: "r32", niveau: 3, notions: ["ll-expo", "ll-connecteurs"], type: "vraifaux",
      affirmation: "Une hypothèse précédée de *!* peut être ignorée ou dupliquée en logique linéaire.",
      juste: true,
      pourquoi: "Les exponentielles rendent à une formule marquée l'affaiblissement et la contraction.",
    },
    {
      id: "r33", niveau: 3, notions: ["ll-fragments"], type: "qcm",
      question: "Quel fragment de la logique linéaire ne contient que les connecteurs multiplicatifs ?",
      options: [
        { t: "MLL", juste: true, pourquoi: "Seulement ⊗, ⅋, ⊸, 1 et ⊥." },
        { t: "MALL", pourquoi: "Il ajoute les connecteurs additifs." },
        { t: "La logique linéaire intuitionniste", pourquoi: "Elle se définit par une seule conclusion par séquent." },
        { t: "La logique linéaire light", pourquoi: "Elle borne les exponentielles." },
      ],
    },
    {
      id: "r34", niveau: 3, notions: ["ll-fragments"], type: "vraifaux",
      affirmation: "La logique linéaire propositionnelle complète est décidable.",
      juste: false,
      pourquoi: "Lincoln, Mitchell, Scedrov et Shankar (1992) ont montré qu'elle est indécidable, à cause des additifs et des exponentielles ensemble.",
    },
    {
      id: "r35", niveau: 3, notions: ["familles", "bi"], type: "qcm",
      question: "Qui a introduit la logique BI ?",
      options: [
        { t: "O'Hearn et Pym (1999)", juste: true, pourquoi: "Bulletin of Symbolic Logic, vol. 5." },
        { t: "Girard (1987)", pourquoi: "C'est le fondateur de la logique linéaire." },
        { t: "Roorda (1991)", pourquoi: "Il a donné son nom aux logiques de ressources." },
        { t: "Besnard, Grégoire et Raddaoui (2012)", pourquoi: "Ils ont introduit la logique consommatrice." },
      ],
    },
    {
      id: "r46", niveau: 3, notions: ["signes"], type: "vraifaux",
      affirmation: "Le signe *⊕* de la logique linéaire désigne le ou exclusif de la logique propositionnelle.",
      juste: false,
      pourquoi: "En logique linéaire, *A ⊕ B* est la disjonction additive (un choix que fait l'autre partie). Le ou exclusif, chez Łukasiewicz une disjonction forte, et la somme méréologique portent le même signe.",
    },
    {
      id: "r36", niveau: 3, notions: ["cl-tableaux"], type: "qcm",
      question: "Pourquoi un tableau de CL se ferme-t-il moins facilement qu'un tableau classique ?",
      options: [
        { t: "Un exemplaire de littéral ne peut fermer qu'une seule branche", juste: true, pourquoi: "C'est la restriction (ii) : on ne consomme qu'une fois chaque exemplaire." },
        { t: "Les règles de décomposition sont différentes", pourquoi: "Ce sont les mêmes, avec des restrictions." },
        { t: "Les littéraux complémentaires sont interdits", pourquoi: "Ils ferment encore les branches." },
        { t: "Il n'y a pas de branches", pourquoi: "Il y en a." },
      ],
    },
    {
      id: "r37", niveau: 4, notions: ["cl-deduction", "cl-tableaux"], type: "vraifaux",
      affirmation: "Dans CL, ${¬(p → ¬p), ¬(p ∧ (¬q ∨ ¬r))} ⊢ p ∧ q ∧ r$.",
      juste: true,
      pourquoi: "(¬→) puis (¬¬) donnent deux $p$. (¬∧) ouvre $¬p$ (fermé par un $p$) et $¬(¬q ∨ ¬r)$, qui donne $q$ et $r$. Enfin $¬(p ∧ q ∧ r)$ ouvre $¬p$, $¬q$, $¬r$, fermés par le second $p$, $q$, $r$. Chaque exemplaire sert une fois.",
    },
    {
      id: "r38", niveau: 4, notions: ["cl-deduction", "cl-tableaux"], type: "vraifaux",
      affirmation: "Dans CL, ${¬r → s, ¬p ∧ q, ¬p → ¬r} ⊢ ¬(¬p → ¬s) ∧ q$.",
      juste: false,
      pourquoi: "Classiquement valide, mais il faut le $¬p$ de la racine deux fois : pour la branche $¬¬p$ de $¬p → ¬s$ et pour celle de $¬p → ¬r$. Un seul exemplaire : branche ouverte. Avec un second $¬p$, le tableau se fermerait.",
    },
    {
      id: "r39", niveau: 4, notions: ["cl-deduction"], type: "vraifaux",
      affirmation: "Dans CL, ${p ∨ p, p → q, p → r} ⊢ q ∧ r$.",
      juste: false,
      pourquoi: "Quelle que soit la branche de $p ∨ p$, on n'a qu'un exemplaire de $p$ pour alimenter deux implications ; le tableau reste ouvert.",
    },
    {
      id: "r40", niveau: 4, notions: ["cl-tableaux"], type: "nombre",
      question: "Après les R-règles, combien d'exemplaires de $p$ la racine ${¬(p → ¬p)}$ fournit-elle ?",
      reponse: 2,
      pourquoi: "(¬→) donne $p$ et $¬¬p$ ; (¬¬) transforme $¬¬p$ en $p$ : deux exemplaires.",
    },
    {
      id: "r41", niveau: 4, notions: ["cl-proprietes"], type: "vraifaux",
      affirmation: "Si $Δ ⊢ φ$ dans CL, alors $φ$ est conséquence classique de l'ensemble des formules de $Δ$.",
      juste: true,
      pourquoi: "Un tableau fermé de CL est un tableau classique fermé, avec des restrictions en plus.",
    },
    {
      id: "r42", niveau: 4, notions: ["ll-exemples"], type: "qcm",
      question: "Lequel de ces séquents est démontrable en logique linéaire ?",
      options: [
        { t: "*A ⊗ (A ⊸ B) ⊸ B*", juste: true, pourquoi: "Le modus ponens consomme *A* et *A ⊸ B* une fois chacun." },
        { t: "*A ⊸ A ⊗ A*", pourquoi: "Duplication : demande la contraction." },
        { t: "*A ⊗ B ⊸ A*", pourquoi: "Oubli de *B* : demande l'affaiblissement." },
        { t: "*A ⊸ (B ⊸ A)*", pourquoi: "Même oubli, écrit avec l'implication." },
      ],
    },
    {
      id: "r43", niveau: 4, notions: ["separation"], type: "qcm",
      question: "Que dit la règle de cadre de la logique de séparation ?",
      options: [
        { t: "De {P} C {Q}, on tire {P ∗ R} C {Q ∗ R} si C ne modifie pas les variables libres de R", juste: true, pourquoi: "On vérifie un programme sur la seule partie de la mémoire qu'il touche." },
        { t: "De {P} C {Q}, on tire {P ∧ R} C {Q ∧ R}", pourquoi: "Avec ∧ la mémoire n'est pas séparée, la règle est fausse en général." },
        { t: "Un programme ne peut pas toucher la mémoire de R", pourquoi: "C'est une condition, pas l'énoncé." },
        { t: "P ∗ R équivaut à P ∧ R", pourquoi: "C'est faux : la séparation distingue les deux." },
      ],
    },
    {
      id: "r44", niveau: 5, notions: ["cl-proprietes"], type: "vraifaux",
      affirmation: "Dans CL, si $φ ≡ ψ$ (interdéductibles), on peut toujours remplacer $φ$ par $ψ$ dans les hypothèses d'une déduction.",
      juste: false,
      pourquoi: "Contre-exemple : $p ↔ p ≡ p → p$, et ${p ∨ p, p ↔ p} ⊢ p$, mais ${p ∨ p, p → p} ⊬ p$ : (↔) donne deux exemplaires, (→) un seul à la fois.",
    },
    {
      id: "r45", niveau: 5, notions: ["cl-bilan"], type: "qcm",
      question: "Quel est le principal inconvénient de CL signalé à la fin de la thèse ?",
      options: [
        { t: "L'absence de sémantique : elle n'est définie que par sa procédure de preuve", juste: true, pourquoi: "Une sémantique devrait donner à chaque exemplaire un statut propre ; elle reste à inventer." },
        { t: "Sa syntaxe trop riche", pourquoi: "C'est le reproche fait à la logique linéaire, CL garde les cinq connecteurs." },
        { t: "Son indécidabilité", pourquoi: "CL est décidable (tableaux finis)." },
        { t: "Le rejet de l'explosion", pourquoi: "CL reste explosive." },
      ],
    },
  ]),
};
