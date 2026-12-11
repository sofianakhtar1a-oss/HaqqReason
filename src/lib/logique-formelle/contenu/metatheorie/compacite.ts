import type { Chapitre, Exercice, StructureSaisie } from "../types";

/** Les exercices du plus facile au plus difficile (tri stable : l'ordre d'écriture est gardé à niveau égal). */
const parNiveau = (l: Exercice[]): Exercice[] => [...l].sort((a, b) => a.niveau - b.niveau);

/** Les entiers de 0 à 4, avec un successeur qui bute sur 4 : de quoi interpréter une partie finie de la théorie. */
const jusqua4: StructureSaisie = {
  domaine: ["0", "1", "2", "3", "4"],
  constantes: { c: "4" },
  fonctions: { s: { "0": "1", "1": "2", "2": "3", "3": "4", "4": "4" } },
};

const trois: StructureSaisie = {
  domaine: ["1", "2", "3"],
  predicats: { R: [["1", "2"], ["2", "1"], ["2", "3"], ["3", "2"]] },
};

export const compacite: Chapitre = {
  id: "compacite",
  titre: "La compacité",
  resume:
    "Un ensemble de formules a un modèle dès que chacune de ses parties finies en a un : énoncé, preuves, et conséquences spectaculaires (la finitude, la connexité, l'archimédicité sont inexprimables, il existe des modèles non standard de l'arithmétique) ; axiomatisation finie.",
  notions: [
    { id: "enonce", nom: "L'énoncé du théorème de compacité et les parties finies" },
    { id: "forme-consequence", nom: "La forme avec ⊨ : une conséquence l'est de finiment nombreuses prémisses" },
    { id: "preuve-completude", nom: "Preuve par la complétude" },
    { id: "preuve-ultraproduits", nom: "Idée de la preuve par les ultraproduits" },
    { id: "compacite-prop", nom: "Compacité propositionnelle" },
    { id: "coloriage", nom: "Application : le coloriage des graphes infinis" },
    { id: "finitude", nom: "La finitude n'est pas exprimable" },
    { id: "non-standard", nom: "Modèles non standard de l'arithmétique" },
    { id: "connexite", nom: "La connexité d'un graphe n'est pas exprimable" },
    { id: "modeles-grands", nom: "Modèles de toute taille infinie" },
    { id: "axiomatisation-finie", nom: "Classes élémentaires et axiomatisation finie" },
    { id: "archimedien", nom: "Les corps ordonnés archimédiens ne sont pas axiomatisables" },
  ],
  sections: [
    {
      id: "enonce",
      titre: "L'énoncé",
      blocs: [
        {
          b: "p",
          t: "Voici l'un des deux ou trois théorèmes qui font la personnalité du premier ordre. Il dit, en gros, que **la contradiction ne peut pas se cacher à l'infini** : si un ensemble de formules n'a pas de modèle, c'est qu'on peut déjà s'en apercevoir sur un nombre fini d'entre elles. Le chapitre sur la complétude t'a donné la clé (une démonstration est un objet fini) ; ici, on en tire les conséquences. Les formules considérées sont des phrases (formules closes) d'un langage du premier ordre.",
        },
        {
          b: "def",
          titre: "ensemble finiment satisfaisable",
          t: [
            "Soit $Γ$ un ensemble de formules closes d'un même langage. On dit que $Γ$ est **satisfaisable** (ou qu'il *a un modèle*) quand une même structure rend vraies toutes ses formules.",
            "On dit que $Γ$ est **finiment satisfaisable** quand chacune de ses parties finies $Γ₀ ⊆ Γ$ est satisfaisable. Les structures qui conviennent peuvent varier d'une partie finie à l'autre.",
          ],
        },
        {
          b: "p",
          t: "Un ensemble satisfaisable est évidemment finiment satisfaisable : un modèle de $Γ$ en est un de chaque $Γ₀$. La compacité affirme la réciproque, qui n'a rien d'évident : on passe de « un modèle par partie finie » à « un seul modèle pour le tout ».",
        },
        {
          b: "thm",
          nom: "Théorème de compacité (version modèles)",
          t: "Un ensemble $Γ$ de formules closes du premier ordre a un modèle si et seulement si chacune de ses parties finies en a un.",
        },
        {
          b: "thm",
          nom: "Théorème de compacité (version conséquence)",
          t: "$Γ ⊨ φ$ si et seulement s'il existe une partie finie $Γ₀ ⊆ Γ$ telle que $Γ₀ ⊨ φ$.",
          preuve: [
            "Si $Γ₀ ⊨ φ$ avec $Γ₀ ⊆ Γ$, alors $Γ ⊨ φ$ : un modèle de $Γ$ est un modèle de $Γ₀$, donc de $φ$.",
            "Réciproquement, supposons $Γ ⊨ φ$. Alors $Γ ∪ {¬φ}$ n'a pas de modèle : une structure qui rend vraies toutes les formules de $Γ$ rend $φ$ vraie, donc $¬φ$ fausse. Par la version modèles, une partie finie $Δ$ de $Γ ∪ {¬φ}$ n'a pas de modèle. Soit $Γ₀$ la partie de $Δ$ privée de $¬φ$ : c'est une partie finie de $Γ$, et $Δ ⊆ Γ₀ ∪ {¬φ}$ ; l'ensemble $Γ₀ ∪ {¬φ}$ n'a donc pas de modèle non plus (un modèle de celui-ci serait un modèle de $Δ$). Autrement dit, tout modèle de $Γ₀$ rend $φ$ vraie : $Γ₀ ⊨ φ$.",
            "Inversement, la version conséquence redonne la version modèles : si $Γ$ n'a pas de modèle, alors $Γ ⊨ ⊥$ (aucune structure ne rend $Γ$ vraie, la condition est vide), donc une partie finie $Γ₀$ vérifie $Γ₀ ⊨ ⊥$, c'est-à-dire n'a pas de modèle.",
          ],
        },
        {
          b: "rem",
          titre: "pourquoi « compacité » ?",
          t: "Les théories complètes d'un langage forment un espace topologique (l'espace de Stone), dont les ouverts de base sont les ensembles de théories qui contiennent une phrase donnée. Les théories complètes qui contiennent $Γ$ y forment un fermé, et le théorème de compacité dit que l'espace est compact : de tout recouvrement par des ouverts, on peut extraire un recouvrement fini. Le nom vient de là ; tu n'as pas besoin de topologie pour t'en servir.",
        },
        {
          b: "histoire",
          titre: "d'où vient le théorème",
          t: [
            "Gödel l'obtient en 1930 comme corollaire de son théorème de complétude, pour un langage dénombrable ; Mal'cev (1936) le démontre pour des langages de n'importe quelle taille et s'en sert pour des problèmes d'algèbre. Henkin (1949) donne la preuve par les constantes de témoins qui est devenue classique, puis la méthode des ultraproduits (Łoś, 1955) fournit une preuve purement sémantique.",
            "Skolem avait déjà remarqué, dès 1934, qu'il existe des modèles « non standard » de l'arithmétique, c'est-à-dire des structures qui ne sont pas isomorphes à ℕ mais qui y ressemblent, au premier ordre, trait pour trait.",
          ],
        },
      ],
    },
    {
      id: "preuves",
      titre: "Deux preuves",
      blocs: [
        {
          b: "h",
          t: "Par la complétude",
        },
        {
          b: "p",
          t: "C'est la preuve la plus courte, à condition d'avoir le théorème de complétude *fort* : si $Γ ⊨ φ$ (avec $Γ$ éventuellement infini), alors $Γ ⊢ φ$. Le chapitre « La complétude » le démontre (preuve de Henkin) ; on ne le redémontre pas ici.",
        },
        {
          b: "thm",
          nom: "La compacité se déduit de la complétude",
          t: "Si chaque partie finie de $Γ$ a un modèle, alors $Γ$ a un modèle.",
          preuve: [
            "Raisonnons par contraposée : supposons que $Γ$ n'ait pas de modèle. Alors $Γ ⊨ ⊥$ (vérité à vide). Par la complétude, $Γ ⊢ ⊥$ : il existe une démonstration de $⊥$ à partir de $Γ$.",
            "Une démonstration est une suite **finie** de lignes : elle n'utilise qu'un nombre fini de prémisses, qui forment une partie finie $Γ₀ ⊆ Γ$. On a donc $Γ₀ ⊢ ⊥$.",
            "Par la correction, $Γ₀ ⊨ ⊥$ : la partie finie $Γ₀$ n'a pas de modèle. Ce qui contredit l'hypothèse que toutes les parties finies en ont un.",
          ],
        },
        {
          b: "rem",
          t: "Remarque sur la structure de la preuve : la complétude fournit le pont entre le sémantique (« a un modèle ») et le syntaxique (« démontre ⊥ »), et la finitude des preuves fait le reste. La compacité est ainsi **le reflet sémantique de la finitude des démonstrations**. C'est aussi pourquoi elle échoue au second ordre, où aucun système de preuve fini n'est complet (chapitre « Ni complétude, ni compacité »).",
        },
        {
          b: "h",
          t: "Par les ultraproduits (idée)",
        },
        {
          b: "p",
          t: "On peut aussi construire directement un modèle de $Γ$, sans parler de preuve. Voici le fil, sans les détails techniques.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Soit $I$ l'ensemble des parties finies de $Γ$. Pour chaque $i ∈ I$, choisis une structure $Mᵢ$ qui rend vraies les formules de $i$ (hypothèse).",
            "Pour chaque formule $φ ∈ Γ$, soit X(φ) l'ensemble des $i ∈ I$ qui contiennent $φ$. Une intersection finie X(φ₁) ∩ … ∩ X(φₙ) n'est pas vide : elle contient la partie finie ${φ₁, …, φₙ}$. La famille des X(φ) a donc la *propriété d'intersection finie*.",
            "Par le lemme de l'ultrafiltre (qui utilise une forme de l'axiome du choix), cette famille est contenue dans un **ultrafiltre** $U$ sur $I$ : une famille de parties de $I$ qui ne contient pas la partie vide, qui est stable par intersection finie et par sur-ensemble, et qui contient, pour toute partie $A ⊆ I$, soit $A$, soit son complémentaire.",
            "On forme l'**ultraproduit** $M$ des $Mᵢ$ modulo $U$ : ses éléments sont les classes des suites (aᵢ)ᵢ∈I avec $aᵢ ∈ Mᵢ$, deux suites étant identifiées quand elles coïncident sur un ensemble de $U$ ; les relations et les fonctions se calculent indice par indice.",
            "Le **théorème de Łoś** dit que, pour toute formule close $φ$ : $M$ rend $φ$ vraie si et seulement si l'ensemble des $i$ tels que $Mᵢ$ rend $φ$ vraie appartient à $U$.",
            "Pour $φ ∈ Γ$, l'ensemble des $i$ tels que $Mᵢ$ rend $φ$ vraie contient X(φ), qui est dans $U$ : il est donc dans $U$ (stabilité par sur-ensemble). Par Łoś, $M$ rend $φ$ vraie. Ainsi $M$ est un modèle de $Γ$.",
          ],
        },
        {
          b: "rem",
          t: "Cette preuve est « sémantique » : elle n'utilise ni système de preuve ni hypothèse sur la taille du langage. Elle utilise en revanche le choix, et c'est inévitable : la compacité équivaut, dans ZF, au théorème de l'idéal premier de Boole, une forme faible de l'axiome du choix. Pour un langage dénombrable, la preuve de Henkin (chapitre sur la complétude) n'en demande pas davantage qu'une forme très faible de choix (le lemme de König faible).",
        },
      ],
    },
    {
      id: "propositionnelle",
      titre: "La compacité propositionnelle et ses applications",
      blocs: [
        {
          b: "p",
          t: "Le cas des formules sans quantificateurs se traite directement, et mérite d'être vu pour lui-même : il suffit à beaucoup d'applications combinatoires. Les lettres de proposition sont ici $P₁$, $P₂$, $P₃$, … et une *valuation* donne à chacune la valeur vrai ou faux.",
        },
        {
          b: "thm",
          nom: "Compacité propositionnelle (langage dénombrable)",
          t: "Un ensemble $Γ$ de formules propositionnelles sur les lettres $P₁$, $P₂$, … est satisfaisable si et seulement si chacune de ses parties finies l'est.",
          preuve: [
            "Un sens est trivial. Pour l'autre, supposons $Γ$ finiment satisfaisable. Disons qu'une affectation partielle des lettres $P₁$, …, $Pₙ$ est **bonne** si toute partie finie de $Γ$ est satisfaite par une valuation qui prolonge cette affectation.",
            "L'affectation vide est bonne (hypothèse). Soit maintenant une affectation bonne sur $P₁$, …, $Pₙ$. L'un de ses deux prolongements à Pₙ₊₁ (vrai ou faux) est bon. Sinon, il y aurait une partie finie $Γ₁$ qu'aucune valuation prolongeant le premier ne satisfait, et une partie finie $Γ₂$ qu'aucune valuation prolongeant le second ne satisfait. Mais $Γ₁ ∪ Γ₂$ est finie, donc satisfaite par une valuation qui prolonge l'affectation bonne ; cette valuation donne à Pₙ₊₁ l'une des deux valeurs, et satisfait donc $Γ₁$ ou $Γ₂$ avec un prolongement interdit : contradiction.",
            "On construit ainsi, de proche en proche, des affectations bonnes de plus en plus longues ; leur réunion est une valuation $v$ de toutes les lettres. Elle satisfait $Γ$ : une formule $φ ∈ Γ$ ne contient qu'un nombre fini de lettres, toutes parmi $P₁$, …, $Pₘ$ ; l'affectation de $v$ sur ces lettres est bonne, donc la partie finie ${φ}$ est satisfaite par une valuation qui la prolonge ; comme la valeur de $φ$ ne dépend que de ces lettres, $v$ rend $φ$ vraie.",
          ],
        },
        {
          b: "h",
          t: "Application : colorier un graphe infini",
        },
        {
          b: "p",
          t: "Un **graphe** est un ensemble de sommets avec des arêtes entre certains d'entre eux. Un **$k$-coloriage** attribue à chaque sommet l'une de $k$ couleurs, de façon que deux sommets reliés aient des couleurs différentes. Pour un graphe fini, on peut tout essayer. Pour un graphe infini, on ne le peut pas : la compacité ramène le cas infini au cas fini.",
        },
        {
          b: "thm",
          nom: "Théorème de de Bruijn et Erdős (1951)",
          t: "Un graphe est $k$-coloriable si et seulement si chacun de ses sous-graphes finis l'est. On démontre ici le cas d'un graphe dénombrable ; le cas général s'obtient de la même façon avec la compacité du premier ordre (ou propositionnelle) pour un nombre quelconque de lettres, au prix de l'axiome du choix.",
          preuve: [
            "Le sens direct est clair : restreindre un coloriage à un sous-graphe en donne un. Pour la réciproque, on code le problème en logique propositionnelle. Pour chaque sommet $v$ et chaque couleur $j$ (1 ≤ j ≤ k), on prend une lettre $X(v, j)$, lue « le sommet $v$ a la couleur $j$ ». Soit $Γ$ l'ensemble des formules suivantes :",
            "(1) pour chaque sommet $v$ : X(v, 1) ∨ … ∨ X(v, k) (chaque sommet a une couleur) ; (2) pour chaque sommet $v$ et chaque paire de couleurs distinctes $j ≠ j'$ : $¬(X(v, j) ∧ X(v, j'))$ (une seule couleur) ; (3) pour chaque arête ${u, v}$ et chaque couleur $j$ : $¬(X(u, j) ∧ X(v, j))$ (pas de même couleur aux deux bouts).",
            "Une valuation qui satisfait $Γ$ est exactement un $k$-coloriage : on colorie $v$ par l'unique $j$ tel que $X(v, j)$ est vraie. Il reste à voir que $Γ$ est finiment satisfaisable. Une partie finie $Γ₀$ ne mentionne qu'un nombre fini de sommets ; ces sommets engendrent un sous-graphe fini $G₀$, qui a un $k$-coloriage par hypothèse. La valuation associée satisfait $Γ₀$. Par la compacité propositionnelle, $Γ$ est satisfaisable : le graphe est $k$-coloriable.",
          ],
        },
        {
          b: "ex",
          t: "Tout graphe infini **planaire** (dessinable dans le plan sans croisement d'arêtes) est 4-coloriable. Chaque sous-graphe fini d'un graphe planaire est planaire, donc 4-coloriable par le théorème des quatre couleurs (Appel et Haken, 1976) ; la compacité étend la conclusion au graphe entier.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Prolonger un ordre", t: "Tout ordre partiel sur un ensemble quelconque se prolonge en un ordre total. Le cas fini se traite à la main ; la compacité donne le cas général (théorème de Szpilrajn)." },
            { titre: "Pavages du plan", t: "On dispose d'un jeu fini de tuiles carrées dont les bords portent des couleurs (dominos de Wang). Si l'on peut paver chaque carré fini en respectant les couleurs, on peut paver le plan entier." },
            { titre: "Schéma commun", t: "On code le problème par des lettres de proposition, on vérifie que chaque partie finie est satisfaisable grâce au cas fini, et la compacité fournit la solution globale. Le même schéma sert partout." },
          ],
        },
        {
          b: "piege",
          titre: "la compacité ne construit rien",
          t: "La preuve fournit l'existence d'un coloriage, pas un procédé pour le calculer. Il existe d'ailleurs des graphes infinis *calculables* dont chaque sous-graphe fini est 3-coloriable, mais dont aucun 3-coloriage n'est calculable : l'existence abstraite et la construction effective sont deux choses différentes.",
        },
      ],
    },
    {
      id: "finitude",
      titre: "La finitude n'est pas exprimable",
      blocs: [
        {
          b: "p",
          t: "Voici la première grande conséquence de la compacité au premier ordre : aucun ensemble de formules ne dit « le domaine est fini ». On introduit pour cela, pour chaque entier $n ≥ 2$, la phrase « il y a au moins $n$ éléments ». Elle s'écrit sans autre symbole que l'identité.",
        },
        {
          b: "formule",
          f: "∃x∃y∃z(x ≠ y ∧ x ≠ z ∧ y ≠ z)",
          legende: "La phrase $φ₃$ : il y a au moins trois éléments. On écrit de même $φₙ$ avec $n$ quantificateurs existentiels et les n(n − 1)/2 inégalités deux à deux.",
        },
        {
          b: "p",
          t: "Une structure satisfait $φₙ$ exactement quand son domaine a au moins $n$ éléments. Elle satisfait toutes les $φₙ$ exactement quand son domaine est infini. L'ensemble ${φ₂, φ₃, φ₄, …}$ axiomatise donc « être infini ».",
        },
        {
          b: "thm",
          nom: "Les grands modèles finis forcent un modèle infini",
          t: "Si un ensemble $Γ$ a, pour chaque entier $n$, un modèle d'au moins $n$ éléments, alors $Γ$ a un modèle infini.",
          preuve: [
            "Posons $Γ' = Γ ∪ {φ₂, φ₃, φ₄, …}$. Une partie finie $Δ$ de $Γ'$ ne contient que des $φₙ$ avec n ≤ N, pour un certain $N$. Prends un modèle de $Γ$ d'au moins $N$ éléments (hypothèse) : il satisfait $Γ ∩ Δ$ et toutes les $φₙ$ avec n ≤ N, donc $Δ$.",
            "Chaque partie finie de $Γ'$ a un modèle : par la compacité, $Γ'$ en a un. Ce modèle satisfait tous les $φₙ$, donc il est infini ; il satisfait $Γ$.",
          ],
        },
        {
          b: "thm",
          nom: "« Fini » n'est pas une propriété du premier ordre",
          t: "Il n'existe aucun ensemble $Γ$ de formules closes dont les modèles soient exactement les structures finies. Il n'existe pas non plus de phrase unique dont les modèles soient exactement les structures infinies.",
          preuve: [
            "Si les modèles de $Γ$ étaient exactement les structures finies, $Γ$ aurait des modèles finis de toute taille (on interprète les symboles comme on veut sur un domaine à $n$ éléments), donc, par le théorème précédent, un modèle infini : contradiction.",
            "Si une phrase $ψ$ avait pour modèles exactement les structures infinies, alors $¬ψ$ aurait pour modèles exactement les structures finies, ce qui vient d'être exclu.",
            "On peut en revanche axiomatiser l'infini par l'ensemble infini des $φₙ$ ; et cet ensemble doit être infini, puisqu'une phrase unique est exclue (et aucune partie finie de cet ensemble ne suffit : elle a des modèles finis).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Les groupes de torsion", t: "Un groupe est de torsion si tout élément est d'ordre fini. Aucun ensemble de phrases ne caractérise ces groupes. Soit $Σ$ un ensemble de phrases vraies dans tous les groupes de torsion ; ajoute une constante $c$ et les phrases « $c$ élevé à la puissance $n$ n'est pas l'élément neutre $e$ » pour tout $n ≥ 1$. Chaque partie finie est satisfaite dans un groupe cyclique d'ordre premier assez grand, avec $c$ pour générateur ; la compacité donne un modèle de $Σ$ où $c$ est d'ordre infini, donc qui n'est pas un groupe de torsion." },
            { titre: "Les corps finis", t: "Les corps (et leur caractéristique) s'axiomatisent sans peine, mais « le corps est fini » n'a aucune axiomatisation : il existe des corps finis de cardinal arbitrairement grand, donc, par ce qui précède, tout ensemble de phrases vérifié par tous les corps finis a aussi un modèle infini (un corps infini, dit « pseudo-fini » quand il vérifie toutes les phrases des corps finis)." },
            { titre: "Les ordres bien fondés", t: "« Il n'y a pas de suite infinie strictement décroissante » n'est pas non plus exprimable : ajoute des constantes $c₀, c₁, …$ avec c₀ > c₁ > c₂ > … et la compacité fait le reste, comme pour la connexité plus loin." },
          ],
        },
        {
          b: "rem",
          t: "Sur les structures *finies seulement*, la logique du premier ordre perd à son tour la compacité : l'ensemble des $φₙ$ est finiment satisfaisable en structures finies, sans l'être tout entier. Pour la complétude, voir le théorème de Trakhtenbrot au chapitre « Décidabilité et calculabilité ».",
        },
        {
          b: "piege",
          titre: "la compacité ajoute des modèles, elle n'en retire pas",
          t: "Si $Γ$ a des modèles finis arbitrairement grands, il a *aussi* un modèle infini ; cela n'empêche pas ses modèles finis d'exister. Pour exclure les modèles finis, il faut ajouter à $Γ$ les phrases $φₙ$. Un modèle infini obtenu ainsi n'est d'ailleurs pas une « limite » des modèles finis au sens où l'on passerait à l'infini par continuité : il rassemble seulement ce que les modèles finis ont en commun, phrase à phrase (c'est ce que fait l'ultraproduit).",
        },
      ],
    },
    {
      id: "non-standard",
      titre: "Modèles non standard de l'arithmétique",
      blocs: [
        {
          b: "p",
          t: "Le langage de l'arithmétique a la constante $0$, le successeur $s$, l'addition, la multiplication et l'ordre (voir le chapitre « L'arithmétique formelle »). Le chiffre n̄ de l'entier $n$ est le terme formé de $n$ fois $s$ devant $0$ (même chapitre) : 2̄ est $s(s(0))$.",
        },
        {
          b: "thm",
          nom: "Il existe des modèles non standard de l'arithmétique vraie",
          t: "Soit Th(ℕ) l'ensemble de toutes les formules closes vraies dans ℕ. Il existe une structure $N$ qui satisfait exactement les mêmes formules closes que ℕ et qui contient un élément « infiniment grand » : un élément plus grand que la valeur de chaque chiffre. En particulier $N$ n'est pas isomorphe à ℕ.",
          preuve: [
            "Ajoute au langage une constante nouvelle $c$ et pose Γ = Th(ℕ) ∪ {c > 0, c > s(0), c > s(s(0)), …}, c'est-à-dire, pour chaque entier $n$, la phrase « c > n̄ ».",
            "Toute partie finie de $Γ$ a un modèle : elle ne mentionne que les phrases « c > n̄ » pour n ≤ N ; interprète $c$ par l'entier N + 1 dans ℕ. On obtient un modèle (les phrases de Th(ℕ) y sont vraies par définition).",
            "Par la compacité, $Γ$ a un modèle $N$. Comme Th(ℕ) est un ensemble **complet** (pour toute phrase $φ$, soit $φ$, soit $¬φ$ lui appartient), $N$ satisfait exactement les phrases de Th(ℕ). Mais l'élément c^N est strictement plus grand que la valeur de chaque chiffre : aucun entier standard ne le nomme. Si $N$ était isomorphe à ℕ, tout élément serait la valeur d'un chiffre (l'isomorphisme envoie $0$ sur $0$ et respecte $s$) : contradiction.",
          ],
        },
        {
          b: "p",
          t: "Tel quel, $N$ est un modèle de tous les axiomes de l'arithmétique de Peano (qui sont vrais dans ℕ et donc dans Th(ℕ)). Que s'est-il passé ? $N$ commence par une copie de ℕ (les valeurs des chiffres), suivie d'éléments « infinis ». Chacun de ces éléments a un prédécesseur (puisque $∀x(x = 0 ∨ ∃y x = s(y))$ est vraie dans ℕ), et un successeur, et on peut les additionner et les multiplier sans jamais sortir de la structure.",
        },
        {
          b: "thm",
          nom: "Forme de l'ordre dans un modèle non standard dénombrable",
          t: "Dans un modèle non standard dénombrable de l'arithmétique de Peano, l'ordre est isomorphe à la somme ordonnée ℕ + ℚ × ℤ (produit lexicographique, ℚ en premier) : une copie de ℕ, suivie d'une copie de ℤ pour chaque rationnel, rangées comme les rationnels : sans premier ni dernier bloc, et avec un bloc entre deux blocs (résultat classique ; on l'admet).",
        },
        {
          b: "ex",
          titre: "ce qu'un élément infini sait faire",
          t: "Si $a$ est un élément non standard de $N$, alors $a + 1$, 2a, $a × a$ en sont d'autres, tous plus grands que $a$ ; $a$ est pair ou impair ; $a$ a une moitié (entière, ou à un près) ; et pour tout entier standard $k$, a - k est un élément non standard. Autrement dit : un tel élément se comporte, au premier ordre, comme un entier ordinaire. Les symboles ne le distinguent d'aucun autre.",
        },
        {
          b: "rem",
          titre: "ce que cela dit de la récurrence",
          t: "Que l'ensemble des éléments non standard n'ait pas de plus petit élément, sans contredire le principe du moindre élément, et que cet ensemble ne soit pas définissable : voir le chapitre « L'arithmétique formelle ». Au second ordre, la récurrence porte sur toutes les parties et force le modèle à être ℕ (chapitre « Ce qu'on peut exprimer »).",
        },
        {
          b: "piege",
          titre: "« non standard » ne veut pas dire « faux »",
          t: [
            "Un modèle non standard n'est pas un modèle d'une théorie fautive : $N$ satisfait **exactement** les phrases vraies de ℕ. Ce que $N$ a de différent n'est pas exprimable par une phrase du langage. La limite n'est pas dans $N$, elle est dans le langage : il ne sait pas distinguer ℕ de $N$.",
            "On ne peut pas non plus « désigner » l'élément infini : l'élément c^N est la valeur d'une constante nouvelle, mais aucun terme du langage de départ (sans $c$) n'en est le nom.",
          ],
        },
        {
          b: "histoire",
          titre: "des infiniment grands à l'analyse non standard",
          t: "Le même procédé appliqué aux réels donne des corps ordonnés contenant des infinitésimaux, strictement positifs et plus petits que tout 1/n. Abraham Robinson (1960) en a fait une théorie rigoureuse, l'*analyse non standard*, qui justifie les infinitésimaux de Leibniz : le principe de transfert (une phrase du premier ordre vraie dans ℝ l'est dans le corps étendu) n'est autre que l'équivalence élémentaire entre ℝ et son extension, dont la compacité garantit l'existence.",
        },
      ],
    },
    {
      id: "connexite",
      titre: "La connexité n'est pas exprimable",
      blocs: [
        {
          b: "p",
          t: "Un **graphe** est ici une structure à une relation binaire symétrique $R(x, y)$, « $x$ et $y$ sont reliés par une arête ». Un graphe est **connexe** si deux sommets quelconques sont reliés par un chemin fini d'arêtes. C'est une propriété très naturelle ; pourtant, aucune théorie du premier ordre ne la caractérise.",
        },
        {
          b: "p",
          t: "Pour chaque entier $n$, on sait dire « il n'y a pas de chemin de longueur au plus $n$ entre $a$ et $b$ » (où $a$ et $b$ sont deux constantes). Pour $n = 2$, cela donne :",
        },
        {
          b: "formule",
          f: "a ≠ b ∧ ¬R(a, b) ∧ ¬∃x(R(a, x) ∧ R(x, b))",
          legende: "La phrase *δ₂* : $a$ et $b$ sont distincts, pas voisins, et n'ont pas de voisin commun. En général, *δₙ* exclut tous les chemins de longueur 1, 2, …, $n$ entre $a$ et $b$.",
        },
        {
          b: "thm",
          nom: "La connexité n'est pas exprimable au premier ordre",
          t: "Il n'existe aucun ensemble $Γ$ de formules closes du langage des graphes dont les modèles soient exactement les graphes connexes.",
          preuve: [
            "Supposons que $Γ$ ait pour modèles exactement les graphes connexes. Ajoute deux constantes $a$ et $b$ et pose Γ' = Γ ∪ {δ₁, δ₂, δ₃, …}.",
            "Une partie finie de $Γ'$ a un modèle. Elle ne contient que *δₙ* avec n ≤ N. Prends le graphe en chemin à N + 2 sommets v₀ — v₁ — … — vₙ₊₁, avec $a = v₀$ et b = vₙ₊₁ : il est connexe, donc il satisfait $Γ$ ; et la distance de $a$ à $b$ est N + 1 > n, donc il satisfait chaque *δₙ* avec n ≤ N.",
            "Par la compacité, $Γ'$ a un modèle $G$. Dans $G$, il n'y a aucun chemin de longueur $n$ de $a$ à $b$, quel que soit $n$ : $a$ et $b$ ne sont pas reliés. Donc $G$ n'est pas connexe. Mais il satisfait $Γ$ (que l'ajout des constantes ne touche pas) : contradiction avec l'hypothèse sur $Γ$.",
          ],
        },
        {
          b: "rem",
          t: "La preuve fabrique un graphe à deux composantes connexes dont les sous-graphes finis « ressemblent » à des graphes connexes. Même sur les graphes *finis*, la connexité n'est pas définissable au premier ordre, mais cela ne se démontre pas par la compacité (qui y est en défaut) : on emploie les jeux d'Ehrenfeucht-Fraïssé, ou la localité des formules de Gaifman.",
        },
        {
          b: "ex",
          titre: "un autre cas du même type",
          t: "« Le graphe est un arbre » (connexe et sans cycle) n'est pas exprimable non plus, même par un ensemble de phrases : la preuve ci-dessus s'applique, puisque les chemins finis longs sont des arbres. En revanche, « sans cycle » s'exprime par l'ensemble infini des phrases « il n'y a pas de cycle de longueur $n$ », mais par aucune phrase unique (voir la section suivante).",
        },
      ],
    },
    {
      id: "axiomatisation",
      titre: "Axiomatisation finie et classes élémentaires",
      blocs: [
        {
          b: "def",
          titre: "classe élémentaire, axiomatisation finie",
          t: [
            "Une classe $K$ de structures d'un même langage est **élémentaire** (ou *axiomatisable*) quand il existe un ensemble $Σ$ de phrases dont les modèles sont exactement les structures de $K$. Elle est **finiment axiomatisable** quand on peut prendre $Σ$ fini, donc réduit à une seule phrase (la conjonction de ses éléments).",
            "Les corps, les groupes, les ordres denses sont finiment axiomatisables ; les corps de caractéristique 0 sont axiomatisables, mais pas finiment (voir plus bas). Les structures finies, les graphes connexes ne sont même pas axiomatisables.",
          ],
        },
        {
          b: "thm",
          nom: "Critère d'axiomatisation finie",
          t: "Si une classe $K$ de structures et son complémentaire (les structures du langage qui ne sont pas dans $K$) sont toutes deux élémentaires, alors $K$ est finiment axiomatisable.",
          preuve: [
            "Soient $Σ$ et $Σ'$ deux ensembles de phrases dont les modèles sont respectivement les structures de $K$ et celles qui n'y sont pas. Aucune structure ne satisfait à la fois $Σ$ et $Σ'$ : l'ensemble $Σ ∪ Σ'$ n'a pas de modèle.",
            "Par la compacité, une partie finie $Σ₀ ∪ Σ₀'$ de $Σ ∪ Σ'$ (avec $Σ₀ ⊆ Σ$ et $Σ₀' ⊆ Σ'$) n'a pas de modèle. Soit $φ$ la conjonction des phrases de $Σ₀$ (vraie dans toute structure si $Σ₀$ est vide).",
            "Toute structure de $K$ satisfait $Σ$, donc $φ$. Réciproquement, si une structure $M$ satisfait $φ$ sans être dans $K$, alors elle satisfait $Σ'$, donc $Σ₀'$ : elle serait un modèle de $Σ₀ ∪ Σ₀'$, ce qui est exclu. Les modèles de $φ$ sont donc exactement les structures de $K$. ∎",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Les corps de caractéristique 0", t: "Ils sont axiomatisés par les axiomes des corps et les phrases « la somme de $p$ termes égaux à 1 n'est pas nulle » pour chaque nombre premier $p$. Aucune phrase unique n'y suffit : si $φ$ le faisait, elle serait conséquence des axiomes des corps et des phrases pour les nombres premiers au plus égaux à un certain N (compacité), donc vraie dans un corps de caractéristique un nombre premier supérieur à N, qui n'est pas de caractéristique 0. Contradiction. Même méthode : aucun ensemble fini de phrases n'axiomatise « corps algébriquement clos de caractéristique 0 »." },
            { titre: "Les graphes sans cycle", t: "Ils sont axiomatisés par l'ensemble infini des phrases « il n'y a pas de cycle de longueur $n$ » ($n ≥ 3$), mais par aucune phrase unique : elle serait conséquence de l'interdiction des cycles de longueur au plus N, qu'un cycle de longueur N + 1 satisfait sans être sans cycle. D'après le critère, le complémentaire (« il y a un cycle ») n'est donc pas élémentaire." },
            { titre: "Les modèles de la théorie vue du dehors", t: "Retiens le schéma : une classe qui n'est pas finiment axiomatisable a des « approximations finies » (ici, interdire les cycles courts) qui ne suffisent jamais, et la compacité transforme cette observation en démonstration." },
          ],
        },
        {
          b: "h",
          t: "Les corps ordonnés archimédiens",
        },
        {
          b: "p",
          t: "Un corps ordonné est **archimédien** quand aucun élément n'est plus grand que toutes les sommes de termes égaux à 1 : tout élément est dominé par un entier. ℝ et ℚ sont archimédiens. Le premier ordre ne sait pas dire cela.",
        },
        {
          b: "thm",
          nom: "Les corps ordonnés archimédiens ne forment pas une classe élémentaire",
          t: "Il n'existe aucun ensemble $Σ$ de phrases du langage des corps ordonnés (0, 1, +, ×, <) dont les modèles soient exactement les corps ordonnés archimédiens. Plus précisément, tout ensemble de phrases vraies dans ℝ a un modèle non archimédien.",
          preuve: [
            "Soit $Σ$ un ensemble de phrases vraies dans ℝ. Ajoute une constante $c$ et, pour tout entier $n$, la phrase « $c$ est plus grand que la somme de $n$ termes égaux à 1 ». Toute partie finie de $Σ$ augmenté de ces phrases est satisfaite dans ℝ, en interprétant $c$ par un entier assez grand.",
            "Par la compacité, il y a un modèle de $Σ$ où $c$ est plus grand que toutes ces sommes : il n'est pas archimédien. Si $Σ$ axiomatisait les corps ordonnés archimédiens, ce modèle serait archimédien : contradiction. ∎",
          ],
        },
        {
          b: "p",
          t: "Les corps ainsi obtenus contiennent des éléments infiniment grands, dont les inverses sont des infinitésimaux : c'est le point de départ de l'analyse non standard. L'archimédicité, comme la finitude, est une propriété qui parle de *tous les entiers à la fois* : elle échappe au premier ordre.",
        },
      ],
    },
    {
      id: "grands-modeles",
      titre: "Des modèles de toute taille infinie",
      blocs: [
        {
          b: "p",
          t: "La même technique, avec *beaucoup* de constantes, montre que la logique du premier ordre ne contrôle pas la taille des modèles infinis. C'est la moitié du théorème de Löwenheim-Skolem ascendant, développé au chapitre suivant.",
        },
        {
          b: "thm",
          nom: "Un modèle infini en donne de plus grands",
          t: "Si $Γ$ a un modèle infini, alors, pour tout cardinal infini *κ*, $Γ$ a un modèle d'au moins *κ* éléments.",
          preuve: [
            "Ajoute au langage un ensemble de *κ* constantes nouvelles $cᵢ$ (i < κ) et pose Γ' = Γ ∪ {cᵢ ≠ cⱼ : i ≠ j}. Une partie finie de $Γ'$ ne mentionne qu'un nombre fini de ces constantes. Prends un modèle infini de $Γ$ et interprète ces constantes par des éléments deux à deux distincts (il y en a assez, il est infini) : on obtient un modèle de la partie finie.",
            "Par la compacité, $Γ'$ a un modèle ; ses interprétations des $cᵢ$ sont deux à deux distinctes, donc son domaine a au moins *κ* éléments. L'oubli des constantes nouvelles en fait un modèle de $Γ$.",
          ],
        },
        {
          b: "p",
          t: "Cela vaut en particulier pour Th(ℕ), pour la théorie des groupes infinis, pour la théorie des ensembles, etc. : aucune de ces théories ne détermine la taille de ses modèles infinis. On y revient au chapitre suivant, où l'on obtient même des modèles de cardinal *exactement* *κ* et des modèles dénombrables.",
        },
        {
          b: "retenir",
          t: [
            "Compacité : $Γ$ a un modèle si et seulement si chaque partie finie de $Γ$ en a un ; en termes de conséquence, $Γ ⊨ φ$ si et seulement si une partie finie suffit.",
            "Preuves : par la complétude (une démonstration est finie), ou par les ultraproduits (théorème de Łoś).",
            "Méthode : pour montrer qu'une propriété n'est pas exprimable, ajoute des constantes nouvelles, écris des phrases qui contredisent la propriété « de plus en plus fort », et vérifie que chaque partie finie est satisfaite.",
            "Conséquences : la finitude, la connexité, la torsion, l'archimédicité, le bon ordre ne sont pas exprimables ; Th(ℕ) a des modèles non standard ; toute théorie ayant un modèle infini en a de toute taille infinie. Une classe élémentaire dont le complémentaire l'est aussi est finiment axiomatisable.",
            "La compacité est propre au premier ordre : elle échoue au second ordre, qui sait exprimer la finitude.",
          ],
        },
      ],
    },
  ],
  exercices: parNiveau([
    {
      id: "c01",
      niveau: 1,
      notions: ["enonce"],
      type: "vraifaux",
      affirmation: "Si un ensemble $Γ$ de formules a un modèle, alors chacune de ses parties finies a un modèle.",
      juste: true,
      pourquoi: "C'est le sens facile : un modèle de $Γ$ rend vraies toutes ses formules, donc en particulier celles d'une partie finie. La compacité affirme la réciproque, qui est la difficulté.",
    },
    {
      id: "c02",
      niveau: 1,
      notions: ["enonce"],
      type: "qcm",
      question: "Quel énoncé est le théorème de compacité du premier ordre ?",
      options: [
        { t: "Un ensemble de formules a un modèle si chacune de ses parties finies en a un.", juste: true, pourquoi: "C'est l'énoncé (avec « si et seulement si » : le sens inverse est évident)." },
        { t: "Tout ensemble de formules fini a un modèle.", pourquoi: "Faux : ${∃x F(x), ¬∃x F(x)}$ est fini et n'a pas de modèle." },
        { t: "Tout ensemble de formules qui a un modèle en a un fini.", pourquoi: "Faux : l'ensemble qui dit « il y a au moins $n$ éléments » pour chaque $n$ a des modèles, tous infinis." },
        { t: "Toute formule vraie dans une structure infinie est vraie dans une structure finie.", pourquoi: "Faux, et ce n'est pas la compacité : la conjonction des axiomes d'un ordre strict sans élément maximal est vraie dans (ℕ, <) mais dans aucune structure finie." },
      ],
    },
    {
      id: "c03",
      niveau: 1,
      notions: ["enonce"],
      type: "vraifaux",
      affirmation: "Le théorème de compacité dit qu'un ensemble infini de formules n'a jamais de modèle.",
      juste: false,
      pourquoi: "Rien de tel : il y a des ensembles infinis qui ont un modèle (par exemple tous les axiomes de l'arithmétique dans ℕ). La compacité relie l'existence d'un modèle de l'ensemble à celle de modèles pour ses parties *finies*.",
    },
    {
      id: "c04",
      niveau: 1,
      notions: ["forme-consequence"],
      type: "qcm",
      question: "Que dit la compacité d'une conséquence $Γ ⊨ φ$ où $Γ$ est infini ?",
      options: [
        { t: "Il existe une partie finie $Γ₀ ⊆ Γ$ telle que $Γ₀ ⊨ φ$.", juste: true, pourquoi: "C'est la forme avec ⊨ : un nombre fini de prémisses suffit déjà." },
        { t: "$Γ ⊨ φ$ est impossible : il y a trop de prémisses.", pourquoi: "Un ensemble infini de prémisses peut très bien avoir des conséquences (une théorie, par exemple)." },
        { t: "Toute partie finie de $Γ$ a $φ$ pour conséquence.", pourquoi: "C'est beaucoup trop fort : un sous-ensemble très pauvre de prémisses n'implique pas $φ$ en général. Il suffit qu'*une* partie finie la donne." },
      ],
    },
    {
      id: "c05",
      niveau: 2,
      notions: ["non-standard"],
      type: "nombre",
      question: "On considère les quatre phrases « $c > 0$ », « $c > s(0)$ », « $c > s(s(0))$ » et « $c > s(s(s(0)))$ ». Dans la structure ℕ, quel est le plus petit entier qu'on peut choisir pour interpréter la constante $c$ de façon à les rendre toutes vraies ?",
      reponse: 4,
      pourquoi: "Il faut $c > 3$, c'est-à-dire $c ≥ 4$ ; 4 est le plus petit choix. C'est l'argument de la preuve de la compacité : chaque partie finie de la théorie « $c$ est plus grand que tous les chiffres » a un modèle standard.",
    },
    {
      id: "c06",
      niveau: 2,
      notions: ["non-standard"],
      type: "modele",
      structure: jusqua4,
      formule: "c > s(s(s(0)))",
      explication: "Ici $c$ vaut 4, et $s(s(s(0)))$ vaut 3 : l'inégalité est vraie. Cette structure finie (où $s$ bute sur 4) suffit à satisfaire cette partie finie de l'ensemble des phrases « c > n̄ » ; elle ne satisferait pas les suivantes, d'où la nécessité de la compacité pour les satisfaire toutes.",
    },
    {
      id: "c07",
      niveau: 2,
      notions: ["preuve-completude"],
      type: "vraifaux",
      affirmation: "La preuve de la compacité par la complétude utilise le fait qu'une démonstration ne comporte qu'un nombre fini de lignes.",
      juste: true,
      pourquoi: "C'est le cœur : si $Γ$ démontre $⊥$, la démonstration n'emploie qu'un nombre fini de prémisses de $Γ$, qui forment une partie finie déjà contradictoire. Cette finitude n'a pas d'équivalent sémantique évident, d'où l'intérêt du détour par les preuves.",
    },
    {
      id: "c08",
      niveau: 2,
      notions: ["preuve-ultraproduits"],
      type: "qcm",
      question: "Dans la preuve par les ultraproduits, quel résultat garantit que l'ultraproduit rend vraie une formule $φ$ de $Γ$ ?",
      options: [
        { t: "Le théorème de Łoś : $φ$ est vraie dans l'ultraproduit si et seulement si l'ensemble des indices où elle est vraie est dans l'ultrafiltre.", juste: true, pourquoi: "L'ensemble des indices où $φ$ est vraie contient X(φ), l'ensemble des parties finies qui contiennent $φ$, lequel appartient à l'ultrafiltre ; donc il y appartient aussi, et Łoś conclut." },
        { t: "Le théorème de complétude de Gödel.", pourquoi: "La preuve par ultraproduits évite justement tout système de preuve." },
        { t: "Le théorème de Cantor sur les ensembles infinis.", pourquoi: "Sans rapport avec la construction." },
      ],
    },
    {
      id: "c09",
      niveau: 2,
      notions: ["finitude"],
      type: "formaliser",
      phrase: "Il y a au moins trois éléments.",
      dictionnaire: {},
      attendue: "∃x∃y∃z(x ≠ y ∧ x ≠ z ∧ y ≠ z)",
      explication: "Il faut les trois inégalités : sans $y ≠ z$, on pourrait avoir $y = z$ et seulement deux éléments distincts.",
    },
    {
      id: "c10",
      niveau: 2,
      notions: ["finitude"],
      type: "contremodele",
      vraies: ["∃x∃y∃z(x ≠ y ∧ x ≠ z ∧ y ≠ z)"],
      fausses: ["∃x∃y∃z∃w(x ≠ y ∧ x ≠ z ∧ x ≠ w ∧ y ≠ z ∧ y ≠ w ∧ z ≠ w)"],
      explication: "Il faut une structure de **trois** éléments exactement : « au moins trois » est vraie, « au moins quatre » est fausse. Chaque phrase « au moins $n$ » exclut les structures de moins de $n$ éléments ; il faut toutes les phrases à la fois pour exclure toutes les structures finies.",
    },
    {
      id: "c11",
      niveau: 3,
      notions: ["finitude"],
      type: "validite",
      premisses: ["∃x∃y∃z(x ≠ y ∧ x ≠ z ∧ y ≠ z)"],
      conclusion: "∃x∃y x ≠ y",
      explication: "« Au moins trois » entraîne « au moins deux » : $φ₃ ⊨ φ₂$. La suite $φ₂, φ₃, …$ est donc de plus en plus forte, d'où la propriété d'intersection finie utilisée dans la preuve.",
    },
    {
      id: "c12",
      niveau: 3,
      notions: ["finitude"],
      type: "vraifaux",
      affirmation: "Il existe une phrase du premier ordre (dans un langage quelconque) dont les modèles sont exactement les structures infinies.",
      juste: false,
      pourquoi: "Si $ψ$ avait cette propriété, $¬ψ$ aurait pour modèles exactement les structures finies. Or un ensemble ayant des modèles finis arbitrairement grands a un modèle infini (compacité) : $¬ψ$ en aurait un, et ce serait un modèle fini et infini à la fois. On peut cependant exprimer « infini » avec une infinité de phrases.",
    },
    {
      id: "c13",
      niveau: 3,
      notions: ["finitude", "modeles-grands"],
      type: "qcm",
      question: "Un ensemble $Γ$ de phrases a des modèles finis de toute taille. Que peut-on affirmer ?",
      options: [
        { t: "$Γ$ a aussi un modèle infini.", juste: true, pourquoi: "On ajoute les phrases « au moins $n$ éléments » ; chaque partie finie de l'ensemble obtenu a un modèle ; la compacité donne un modèle infini." },
        { t: "Tous les modèles de $Γ$ sont infinis.", pourquoi: "Faux : $Γ$ a des modèles finis par hypothèse." },
        { t: "$Γ$ n'a pas de modèle infini.", pourquoi: "C'est exactement l'inverse de la conclusion de la compacité." },
      ],
    },
    {
      id: "c14",
      niveau: 3,
      notions: ["connexite"],
      type: "formaliser",
      phrase: "Les sommets $a$ et $b$ sont distincts, ne sont pas reliés par une arête, et n'ont aucun voisin commun.",
      dictionnaire: { R: "x est relié à y par une arête", a: "un sommet du graphe", b: "un autre sommet du graphe" },
      attendue: "a ≠ b ∧ ¬R(a, b) ∧ ¬∃x(R(a, x) ∧ R(x, b))",
      explication: "C'est la phrase *δ₂* de la preuve : elle exclut les chemins de longueur 1 et 2 entre $a$ et $b$. On obtient *δ₃* en excluant aussi les chemins à deux sommets intermédiaires, etc.",
    },
    {
      id: "c15",
      niveau: 3,
      notions: ["connexite"],
      type: "qcm",
      question: "Dans la preuve que la connexité n'est pas exprimable, pourquoi la partie finie {δ₁, …, δₙ} a-t-elle un modèle qui est un graphe connexe ?",
      options: [
        { t: "Un graphe en chemin avec $a$ et $b$ aux deux extrémités, assez long pour que $a$ et $b$ soient à une distance supérieure à $n$.", juste: true, pourquoi: "Ce graphe est connexe, mais $a$ et $b$ sont trop éloignés pour avoir un chemin de longueur au plus $n$." },
        { t: "Un graphe complet : tous les sommets sont reliés.", pourquoi: "Dans un graphe complet, $a$ et $b$ sont voisins : *δ₁* est fausse." },
        { t: "Un graphe sans arêtes.", pourquoi: "Il n'est pas connexe (dès que $a ≠ b$), donc il ne convient pas pour montrer que la connexité est cohérente avec *δₙ*." },
      ],
    },
    {
      id: "c16",
      niveau: 3,
      notions: ["compacite-prop"],
      type: "vraifaux",
      affirmation: "Si chaque partie finie d'un ensemble de formules propositionnelles est satisfaisable, l'ensemble entier l'est.",
      juste: true,
      pourquoi: "C'est la compacité propositionnelle. Elle échoue dans d'autres formalismes : au second ordre, ou dans les logiques qui admettent des conjonctions infinies.",
    },
    {
      id: "c17",
      niveau: 3,
      notions: ["coloriage"],
      type: "qcm",
      question: "Un graphe infini dont chaque sous-graphe fini est 3-coloriable est-il 3-coloriable ?",
      options: [
        { t: "Oui, par la compacité propositionnelle (théorème de de Bruijn et Erdős).", juste: true, pourquoi: "On code le coloriage par des lettres « $v$ a la couleur $j$ » ; une partie finie de la théorie ne concerne que des sommets en nombre fini, qui engendrent un sous-graphe fini 3-coloriable." },
        { t: "Non : un graphe infini a besoin de plus de couleurs.", pourquoi: "Le nombre de couleurs nécessaires se lit sur les parties finies ; l'infini n'ajoute rien." },
        { t: "On ne peut pas savoir : cela dépend du graphe.", pourquoi: "Le théorème s'applique à tout graphe : la réponse est oui sans autre hypothèse (en acceptant l'axiome du choix pour un graphe non dénombrable)." },
      ],
    },
    {
      id: "c18",
      niveau: 3,
      notions: ["coloriage", "compacite-prop"],
      type: "nombre",
      question: "On code le 3-coloriage d'un graphe à 5 sommets par une lettre de proposition $X(v, j)$ pour chaque sommet $v$ et chaque couleur $j$. Combien de lettres de proposition utilise-t-on ?",
      reponse: 15,
      pourquoi: "Une lettre par couple (sommet, couleur) : $5 × 3 = 15$. Les formules disent ensuite qu'un sommet a une et une seule couleur, et que deux sommets reliés n'ont pas la même.",
    },
    {
      id: "c19",
      niveau: 3,
      notions: ["finitude", "modeles-grands"],
      type: "validite",
      premisses: ["∀x∃y R(x, y)", "∀x ¬R(x, x)", "∀x∀y∀z((R(x, y) ∧ R(y, z)) → R(x, z))"],
      conclusion: "∃x∃y∃z(x ≠ y ∧ x ≠ z ∧ y ≠ z)",
      explication: "Un élément $a$ a un $R$-successeur $b$ ; si $b$ était égal à $a$, on aurait $R(a, a)$, interdit. Ces trois axiomes décrivent un ordre strict sans élément maximal : on voit qu'ils forcent même une infinité d'éléments (chaque élément a un successeur nouveau), donc que la finitude n'est pas disponible pour un modèle de cette théorie.",
    },
    {
      id: "c20",
      niveau: 4,
      notions: ["finitude"],
      type: "validite",
      premisses: ["∀x∃y R(x, y)"],
      conclusion: "∃x∃y x ≠ y",
      explication: "Il suffit d'un modèle à un élément $a$ avec $R(a, a)$. L'irréflexivité et la transitivité des axiomes de l'exercice précédent sont indispensables pour forcer plusieurs éléments, puis une infinité.",
    },
    {
      id: "c21",
      niveau: 4,
      notions: ["non-standard"],
      type: "qcm",
      question: "Que dit exactement le théorème sur les modèles non standard de Th(ℕ) ?",
      options: [
        { t: "Il existe une structure qui satisfait les mêmes phrases que ℕ sans lui être isomorphe.", juste: true, pourquoi: "C'est l'énoncé. La structure obtenue contient un élément plus grand que tout chiffre." },
        { t: "Il existe une phrase vraie dans ℕ et fausse dans un modèle non standard.", pourquoi: "Impossible : Th(ℕ) est complète, et le modèle non standard la satisfait par construction." },
        { t: "ℕ n'est pas un modèle de l'arithmétique de Peano.", pourquoi: "Si : ℕ en est le modèle standard. La compacité en fournit d'*autres*." },
      ],
    },
    {
      id: "c22",
      niveau: 4,
      notions: ["non-standard"],
      type: "vraifaux",
      affirmation: "Dans un modèle non standard $N$ de Th(ℕ), il existe un élément qui n'est la valeur d'aucun chiffre s(s(…s(0)…)).",
      juste: true,
      pourquoi: "C'est l'élément c^N : il est plus grand que la valeur de chaque chiffre, donc distinct de toutes. Dans ℕ, au contraire, tout entier est la valeur d'un chiffre.",
    },
    {
      id: "c23",
      niveau: 4,
      notions: ["non-standard"],
      type: "vraifaux",
      affirmation: "Dans un modèle non standard $N$ de l'arithmétique de Peano, l'ensemble des éléments non standard a un plus petit élément.",
      juste: false,
      pourquoi: "Si $m$ était le plus petit élément non standard, $m ≠ 0$ aurait un prédécesseur $m'$ (l'axiome « tout élément non nul est un successeur » est vrai dans $N$) ; $m'$ serait standard (plus petit que $m$), donc $m = s(m')$ le serait aussi : contradiction. Cet ensemble n'est pourtant pas définissable, ce qui évite de contredire la récurrence.",
    },
    {
      id: "c24",
      niveau: 4,
      notions: ["finitude", "connexite"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces classes de structures **ne sont pas** caractérisables par un ensemble de formules du premier ordre ?",
      options: [
        { t: "Les groupes finis.", juste: true, pourquoi: "Elle contiendrait des groupes finis arbitrairement grands (les ℤ/n), donc, par compacité, un groupe infini : contradiction." },
        { t: "Les graphes connexes.", juste: true, pourquoi: "C'est le théorème de la section précédente." },
        { t: "Les ordres totaux denses sans extrémités.", pourquoi: "Ils s'axiomatisent par quelques phrases (ordre total, densité, absence de plus petit et de plus grand élément)." },
        { t: "Les corps de caractéristique 0.", pourquoi: "On les axiomatise par les axiomes des corps et, pour chaque $p$ premier, la phrase « la somme de $p$ termes égaux à 1 n'est pas nulle »." },
      ],
    },
    {
      id: "c25",
      niveau: 5,
      notions: ["modeles-grands"],
      type: "qcm",
      question: "Que garantit la preuve qui ajoute *κ* constantes $cᵢ$ et les phrases $cᵢ ≠ cⱼ$ pour $i ≠ j$ ?",
      options: [
        { t: "Un modèle de $Γ$ d'au moins *κ* éléments, si $Γ$ a un modèle infini.", juste: true, pourquoi: "Chaque partie finie ne concerne qu'un nombre fini de constantes, qu'on interprète par des éléments distincts d'un modèle infini ; la compacité conclut." },
        { t: "Un modèle de $Γ$ d'exactement *κ* éléments.", pourquoi: "On n'obtient que « au moins *κ* ». Pour « exactement », il faut en plus la descente de Löwenheim-Skolem, qui découpe le modèle obtenu (chapitre suivant)." },
        { t: "Un modèle fini de $Γ$.", pourquoi: "Au contraire : le modèle obtenu a au moins *κ* éléments, donc il est infini." },
      ],
    },
    {
      id: "c26",
      niveau: 5,
      notions: ["modeles-grands", "finitude"],
      type: "vraifaux",
      affirmation: "Si $Γ$ a des modèles finis arbitrairement grands, alors tous les modèles de $Γ$ sont infinis.",
      juste: false,
      pourquoi: "Par hypothèse, $Γ$ a des modèles finis. La compacité ajoute un modèle infini ; elle ne retire aucun modèle fini. La seule façon de forcer l'infini est d'ajouter à $Γ$ les phrases « au moins $n$ éléments » pour tous les $n$.",
    },
    {
      id: "c27",
      niveau: 5,
      notions: ["preuve-completude", "forme-consequence"],
      type: "qcm",
      question: "On suppose $Γ ⊨ φ$ avec $Γ$ infini. Dans la preuve de la compacité par la complétude, qu'est-ce qui produit la partie finie $Γ₀$ ?",
      options: [
        { t: "La démonstration de $φ$ à partir de $Γ$, qui n'utilise qu'un nombre fini de prémisses.", juste: true, pourquoi: "Par la complétude, $Γ ⊢ φ$ ; la démonstration est finie, donc $Γ₀ ⊢ φ$ pour la partie finie $Γ₀$ des prémisses effectivement utilisées ; par la correction, $Γ₀ ⊨ φ$." },
        { t: "Un choix arbitraire de prémisses qu'on prend au hasard.", pourquoi: "Le choix est imposé par la démonstration : en prendre d'autres ne garantit pas la conséquence." },
        { t: "La structure qui rend vraies toutes les prémisses.", pourquoi: "Une structure n'est pas une partie de $Γ$ : on cherche un sous-ensemble de formules." },
      ],
    },
    {
      id: "c28",
      niveau: 5,
      notions: ["compacite-prop", "preuve-ultraproduits"],
      type: "vraifaux",
      affirmation: "La preuve de la compacité par les ultraproduits n'utilise aucune forme de l'axiome du choix.",
      juste: false,
      pourquoi: "Elle emploie le lemme de l'ultrafiltre, qui est une forme (faible) de l'axiome du choix, et en fait la compacité équivaut dans ZF au théorème de l'idéal premier de Boole. Pour un langage dénombrable, la preuve de Henkin se contente d'une forme bien plus faible de choix.",
    },
    {
      id: "c29",
      niveau: 5,
      notions: ["connexite", "coloriage"],
      type: "qcm",
      question: "Quel point commun a la preuve que la connexité n'est pas exprimable et le théorème de de Bruijn et Erdős ?",
      options: [
        { t: "Dans les deux cas, on vérifie que chaque partie finie d'une famille de conditions est satisfaisable, et la compacité donne la condition globale.", juste: true, pourquoi: "Dans l'un, la famille mêle $Γ$ et les *δₙ* ; dans l'autre, les formules de coloriage. La différence est que la première preuve est par l'absurde, la seconde établit l'existence d'un coloriage." },
        { t: "Les deux utilisent un graphe infini fixé à l'avance.", pourquoi: "Dans la preuve sur la connexité, le graphe infini est précisément ce que la compacité *fournit* ; on ne se donne que des chemins finis." },
        { t: "Les deux emploient un langage non dénombrable.", pourquoi: "Faux : dans les deux cas, le langage est dénombrable (une infinité dénombrable de lettres ou de constantes)." },
      ],
    },
    {
      id: "c30",
      niveau: 5,
      notions: ["non-standard"],
      type: "qcm",
      question: "Dans un modèle non standard dénombrable de l'arithmétique de Peano, les éléments non standard forment, pour l'ordre, une copie de ℤ pour chaque rationnel, rangées comme les rationnels. Qu'en déduit-on ?",
      options: [
        { t: "Il n'y a ni plus petit ni plus grand élément non standard, et entre deux blocs de type ℤ il y en a toujours un autre.", juste: true, pourquoi: "Les rationnels n'ont ni premier ni dernier élément et sont denses ; chaque bloc ℤ n'a lui-même ni début ni fin." },
        { t: "Il y a un plus petit élément non standard, le successeur du dernier standard.", pourquoi: "Faux : les standard n'ont pas de dernier élément (si $n$ est standard, $s(n)$ l'est), et l'ensemble des éléments non standard n'a pas de plus petit élément." },
        { t: "Il y a un plus grand élément, le prédécesseur d'un élément qui n'existe pas.", pourquoi: "Faux : chaque élément a un successeur, donc il n'y a pas de plus grand élément ; le modèle est sans maximum." },
        { t: "L'ordre est un bon ordre, comme dans ℕ.", pourquoi: "Faux : un bloc ℤ n'a pas de plus petit élément ; l'ordre n'est pas bien fondé, et cela ne contredit pas la récurrence, qui ne porte que sur les parties définissables." },
      ],
    },
    {
      id: "c31",
      niveau: 3,
      notions: ["axiomatisation-finie"],
      type: "vraifaux",
      affirmation: "Si une classe de structures et son complémentaire sont toutes deux axiomatisables par des ensembles de phrases, alors cette classe est axiomatisable par une seule phrase.",
      juste: true,
      pourquoi: "C'est le critère d'axiomatisation finie : les deux ensembles de phrases n'ont pas de modèle commun, donc, par la compacité, une partie finie du premier déjà exclut une partie finie du second ; la conjonction de cette partie finie axiomatise la classe.",
    },
    {
      id: "c32",
      niveau: 4,
      notions: ["axiomatisation-finie"],
      type: "qcm",
      question: "Pourquoi n'existe-t-il aucune phrase unique dont les modèles soient exactement les graphes sans cycle ?",
      options: [
        { t: "Une telle phrase découlerait de l'interdiction des cycles de longueur au plus N pour un certain N (compacité), alors qu'un cycle de longueur N + 1 satisfait cette interdiction sans être sans cycle.", juste: true, pourquoi: "Les phrases « pas de cycle de longueur $n$ » axiomatisent bien la classe, mais aucune partie finie n'y suffit." },
        { t: "Parce que la compacité interdit d'axiomatiser quoi que ce soit sur les graphes.", pourquoi: "Faux : la compacité interdit seulement certaines axiomatisations. Les graphes sans cycle sont axiomatisés par une infinité de phrases." },
        { t: "Parce qu'un graphe sans cycle est toujours fini.", pourquoi: "Faux : un chemin infini est sans cycle." },
      ],
    },
    {
      id: "c33",
      niveau: 5,
      notions: ["axiomatisation-finie"],
      type: "vraifaux",
      affirmation: "La classe des corps de caractéristique 0 est axiomatisable, mais pas par une seule phrase.",
      juste: true,
      pourquoi: "Elle est axiomatisée par les axiomes des corps et les phrases « la somme de $p$ termes égaux à 1 n'est pas nulle » ($p$ premier). Une phrase unique serait conséquence d'un nombre fini de ces axiomes, donc vraie dans un corps de caractéristique un nombre premier grand, qui n'est pas de caractéristique 0.",
    },
    {
      id: "c34",
      niveau: 3,
      notions: ["archimedien"],
      type: "vraifaux",
      affirmation: "Il existe un ensemble de phrases du premier ordre dont les modèles sont exactement les corps ordonnés archimédiens.",
      juste: false,
      pourquoi: "Un tel ensemble serait vrai dans ℝ. En lui ajoutant une constante $c$ et les phrases « $c$ est plus grand que la somme de $n$ termes égaux à 1 » pour tout $n$, on obtient, par la compacité, un modèle où $c$ dépasse tous les entiers : un corps ordonné non archimédien qui satisfait l'ensemble. Contradiction.",
    },
    {
      id: "c35",
      niveau: 4,
      notions: ["archimedien", "non-standard"],
      type: "qcm",
      question: "Quelle idée commune relie la preuve que les corps archimédiens ne sont pas axiomatisables et la construction d'un modèle non standard de l'arithmétique ?",
      options: [
        { t: "On ajoute une constante nouvelle plus grande que tous les « entiers » du langage, et la compacité fournit un modèle où elle existe.", juste: true, pourquoi: "Chaque partie finie est satisfaite en prenant pour $c$ un entier assez grand dans ℕ (ou dans ℝ) ; le modèle obtenu contient un élément infiniment grand." },
        { t: "On passe au second ordre, où l'axiome de récurrence porte sur toutes les parties.", pourquoi: "Au second ordre, la structure est déterminée à isomorphisme près : il n'y a plus de modèle non standard. C'est le contraire de l'idée à l'œuvre ici." },
        { t: "On réduit chaque structure à un nombre fini d'éléments.", pourquoi: "On cherche au contraire des modèles infinis, avec des éléments au-delà de tous les entiers." },
      ],
    },
  ]),
};
