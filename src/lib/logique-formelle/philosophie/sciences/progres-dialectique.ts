import type { Chapitre, Exercice } from "../../contenu/types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

export const progresDialectique: Chapitre = {
  id: "progres-dialectique",
  titre: "Progrès, vérisimilitude et démonstration dialectique",
  resume:
    "Comment dire qu'une théorie est meilleure qu'une autre quand aucune n'est sûrement vraie ? Le problème général de la justification et la solution de Popper ; la vérisimilitude, ses définitions successives et le théorème de Miller et de Tichý ; les critères de Kuhn, de Lakatos et de Laudan, le principe de correspondance ; le concept de progrès (cumulatif, discontinu, continu mais non cumulatif) ; la démonstration dialectique appliquée aux sciences (recension, sélection, reconstruction rationnelle), l'histoire interne et externe, la découverte et la démonstration ; sa comparaison avec la déduction, l'unité des sciences, ses limites et son auto-application.",
  notions: [
    { id: "probleme", nom: "Le problème de la justification générale, ses trois formes et la solution de Popper" },
    { id: "generalisation", nom: "Traiter le problème en général : l'objection d'autoritarisme et les dangers de la généralisation a posteriori" },
    { id: "verisimilitude", nom: "Contenu de vérité, contenu de fausseté et vérisimilitude selon Popper" },
    { id: "miller-tichy", nom: "Le théorème de Miller et de Tichý et les réponses (distance, langage)" },
    { id: "formules-popper", nom: "Les formules de comparaison de Popper et leurs contre-exemples (Pioneer, Kepler)" },
    { id: "kuhn-lakatos", nom: "Les critères de Kuhn, de Lakatos et de Laudan ; faits inédits" },
    { id: "correspondance", nom: "Le principe de correspondance, l'inclusion et la reconstruction de la théorie dépassée" },
    { id: "progres", nom: "Le concept de progrès : cumulatif, discontinu, continu mais non cumulatif, relatif à un but" },
    { id: "recension", nom: "Recenser et sélectionner les rivales : trois zones, pluralisme, histoire de la théorie" },
    { id: "reconstruction", nom: "Reconstruction rationnelle, position et théorie qui échappe à son auteur" },
    { id: "pratique", nom: "La démonstration dialectique à l'œuvre (Galilée, Durkheim, Lakatos) et le modèle normatif de la science" },
    { id: "interne-externe", nom: "Histoire interne et histoire externe, histoire distillée, nécessité logique et nécessité effective" },
    { id: "decouverte", nom: "Découverte et démonstration : contexte de recherche, contexte de preuve" },
    { id: "deduction", nom: "Dialectique et déduction : unité, valeur, forme, fonction, nécessité" },
    { id: "unite", nom: "Unité des sciences, connaissance ordinaire et critique interne" },
    { id: "limites", nom: "Limites, art de penser et auto-application de la méthode" },
  ],
  sections: [
    {
      id: "probleme",
      titre: "Le problème de la justification générale et le choix d'une méthode",
      blocs: [
        {
          b: "p",
          t: "Une théorie en remplace une autre, et l'on dit que la science « progresse ». Mais qu'est-ce qui rend la seconde **meilleure**, quand aucune des deux n'est sûrement vraie ? Ce chapitre suit les réponses des grands épistémologues du XXᵉ siècle (Popper, Kuhn, Lakatos, Laudan), puis celle de Panis, qui reprend leur question sous la forme d'un critère de comparaison des positions. Le **critère de préférence** lui-même, ses propriétés et sa justification générale sont exposés dans le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique » de la logique « Argumentation formelle » : on ne les redémontre pas ici. On étudie ce qu'ils donnent quand on les applique au progrès des sciences, et ce que les épistémologues y ont dit avant lui ou contre lui.",
        },
        {
          b: "h",
          t: "Le problème, sous trois formes",
        },
        {
          b: "def",
          titre: "problème de la justification générale",
          t: "C'est le problème de **fonder des propositions générales à partir d'une connaissance limitée** : on ne connaît qu'un nombre fini de cas, de preuves, de symptômes, et l'on voudrait pourtant affirmer une loi, un théorème, un diagnostic. Il prend des formes différentes selon les disciplines, mais c'est le même problème : la conclusion dit plus que ce que les données garantissent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sciences empiriques", t: "Passer de « quelques *x* sont *y* » à « tous les *x* sont *y* » est invalide du point de vue déductif : c'est le problème de l'induction (voir « Induction, abduction, confirmation et probabilité »)." },
            { titre: "Sciences formelles", t: "On espérait des axiomes peu nombreux, cohérents et complets. Depuis les théorèmes de Gödel (1931), on sait qu'un système formel cohérent, dont les axiomes se laissent énumérer par un algorithme et qui contient assez d'arithmétique, est incomplet et ne démontre pas sa propre cohérence. Au-delà d'un certain degré de complexité, aucune garantie de ce genre n'est disponible." },
            { titre: "Médecine", t: "Le diagnostic remonte des symptômes à la cause. Lu comme une déduction, c'est une affirmation du conséquent, invalide, puisqu'un même effet a plusieurs causes : une éruption cutanée peut venir d'une allergie, d'un traumatisme nerveux, ou d'une cause inconnue." },
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "q"],
          conclusion: "p",
          legende: "Le diagnostic lu comme une déduction : *p* « le patient est allergique », *q* « le patient a une éruption ». L'affirmation du conséquent n'est pas valide ; le raisonnement médical doit donc être justifié autrement.",
        },
        {
          b: "h",
          t: "La solution de Popper",
        },
        {
          b: "def",
          titre: "falsificationnisme",
          t: [
            "Karl Popper (1902-1994) répond que **la science ne procède pas par induction**. Dans *La logique de la découverte scientifique* (1934), il soutient qu'une théorie n'est jamais prouvée, mais qu'elle peut être **réfutée** : une proposition générale vaut tant qu'elle n'est pas contredite par les contre-exemples qu'elle désigne elle-même. Une théorie scientifique est donc une théorie qui dit ce qui la réfuterait.",
            "La méthode est celle des **conjectures et réfutations** (*Conjectures et réfutations*, 1963 ; *La connaissance objective*, 1972, chap. 1 : « La connaissance conjecturale ») : on propose hardiment, on cherche à réfuter, on garde provisoirement ce qui résiste. Popper rapporte avoir été frappé par Einstein, dont la relativité générale prenait le risque d'une prédiction précise (la déviation de la lumière près du Soleil, éprouvée lors de l'éclipse de 1919).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "La falsifiabilité", t: "Pour des théories **non réfutées**, on les compare d'abord par leur degré de testabilité : plus une théorie interdit de choses, plus elle est exposée, donc plus elle est informative." },
            { titre: "La corroboration", t: "Une théorie non réfutée est d'autant mieux corroborée qu'elle a résisté à des épreuves sévères, diverses et répétées (*La logique de la découverte scientifique*, chap. X). La corroboration est un compte rendu du passé, non une probabilité de vérité." },
            { titre: "La vérisimilitude", t: "Pour des théories **réfutées** (ou dont on sait qu'elles sont fausses), Popper cherche à dire laquelle est la plus proche de la vérité. C'est l'objet de la section suivante." },
          ],
        },
        {
          b: "rem",
          titre: "d'où vient le faillibilisme de Popper",
          t: "Panis précise que le faillibilisme du rationalisme critique ne vient pas seulement de l'asymétrie logique entre vérifier et réfuter (le *modus tollens*), ni du seul critère de falsification : il hérite des cinq modes d'Agrippa, transmis par Sextus Empiricus et reformulés par Hans Albert dans le trilemme de Münchhausen. Ce point est traité dans « Finitude cognitive et faillibilisme » (domaine « Théorie de la connaissance ») et dans « Justifier une thèse : de la preuve à la démonstration dialectique ». Retiens ici que la falsification fournit trois niveaux de hiérarchie (testabilité, corroboration, vérisimilitude), mais qu'elle n'est qu'une réponse parmi d'autres au problème posé : partager le même problème ne conduit pas nécessairement à la démonstration dialectique.",
        },
        {
          b: "h",
          t: "Faut-il traiter le problème en général ?",
        },
        {
          b: "p",
          t: "Si le problème prend des formes différentes dans chaque discipline, pourquoi ne pas le traiter discipline par discipline ? L'objection est sérieuse : un point de vue général risque d'imposer à des disciplines très différentes une méthode unique (ici, la logique), c'est-à-dire un **autoritarisme de la méthode**. Panis y répond en deux temps.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Réponse 1 : l'analogie du droit",
              t: "Stephen Toulmin (*Les usages de l'argumentation*, 1958) remarque qu'en droit, chaque affaire se plaide avec des arguments propres, mais dans un cadre procédural commun qui garantit l'impartialité. S'il y a vice de procédure, des arguments vrais peuvent être récusés. Par analogie, la justification en général demande vraisemblablement une procédure générale qui encadre les solutions propres à chaque discipline.",
            },
            {
              titre: "Réponse 2 : on généralise toujours, autant le faire d'abord",
              t: "Les logiciens et les épistémologues exportent toujours leur solution au-delà de son domaine d'origine : Popper passe de l'induction et de la démarcation en physique à toutes les disciplines (mathématiques, histoire, sociologie : « science et humanités pratiquent la méthode de résolution des problèmes »). Mieux vaut donc partir du général, en le critiquant, que généraliser après coup sans y réfléchir.",
            },
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "En droit, les affaires se plaident par des arguments propres à chacune, sous un protocole commun.",
            "Sans respect de ce cadre, les arguments, même justes, sont récusés.",
            "Donc, pour la justification en général, il faut vraisemblablement une procédure générale qui encadre les solutions disciplinaires.",
          ],
        },
        {
          b: "rem",
          titre: "une analogie, non une preuve",
          t: "Le raisonnement ci-dessus est une **analogie** : sa force dépend des ressemblances entre le droit et les sciences, qui sont discutables (le droit tranche, la science peut suspendre son jugement). Toulmin tire d'ailleurs de l'analogie juridique la distinction entre critères dépendants du champ et critères indépendants du champ (voir « La structure d'un argument » dans la logique « Argumentation formelle »). L'analogie justifie seulement qu'on **cherche** un cadre commun, non que ce cadre soit celui de Panis.",
        },
        {
          b: "piege",
          titre: "les dangers de la généralisation a posteriori",
          t: [
            "Généraliser après coup la solution trouvée dans un domaine a deux dangers, qu'il faut éviter.",
            "**L'extrapolation à des domaines inadaptés.** Le falsificationnisme appliqué à l'économie a été contesté très tôt (par exemple par Frank Knight, en 1941) ; Raymond Boudon le discute dans *L'art de se persuader des idées douteuses, fragiles ou fausses* (1990) et *Le Juste et le Vrai* (1995).",
            "**L'exclusion de procédures légitimes.** Toulmin (1958) montre que si l'on érige les critères d'analyticité des mathématiques en critères universels, on relègue l'historiographie ou la philosophie au rang de « pseudo-sciences ». Le défaut n'est pas d'extrapoler, c'est de choisir une procédure qui appauvrit les méthodes.",
          ],
        },
        {
          b: "h",
          t: "Le canon hypothético-déductif",
        },
        {
          b: "def",
          titre: "démarche hypothético-déductive",
          t: "La **démarche hypothético-déductive** consiste à poser des hypothèses, à en déduire des conséquences, puis à confronter celles-ci à l'expérience. Elle passe aujourd'hui pour le canon de la raison scientifique. Robert Blanché (*L'axiomatique*, 1955) note que l'expression *more geometrico* (« à la manière des géomètres ») a fini par signifier *more logico* : la rigueur géométrique est devenue la rigueur logique.",
        },
        {
          b: "p",
          t: "Panis soutient que ce canon est incomplet : la déduction organise très bien l'intérieur d'une position, mais elle ne dit pas comment justifier qu'une position vaut mieux qu'une autre. La section « Dialectique et déduction » le montre en détail ; la démonstration dialectique n'en prend pas la place, elle la complète.",
        },
        {
          b: "retenir",
          t: [
            "Le problème de la justification générale (fonder des propositions générales à partir d'une connaissance limitée) prend trois formes : induction, limites des systèmes formels (Gödel), diagnostic médical.",
            "Popper répond par la falsification, les conjectures et réfutations, avec trois niveaux : testabilité, corroboration, vérisimilitude.",
            "Traiter le problème en général expose à l'autoritarisme de la méthode ; Panis répond par l'analogie du droit (Toulmin) et par la généralisation inévitable des méthodes, en évitant l'extrapolation indue et l'exclusion de procédures légitimes.",
            "La démarche hypothético-déductive est le canon ; Panis la juge nécessaire et insuffisante.",
          ],
        },
      ],
    },
    {
      id: "verisimilitude",
      titre: "Vérisimilitude chez Popper et théorème de Miller et de Tichý",
      blocs: [
        {
          b: "p",
          t: "Popper ne se contente plus, dans ses derniers textes, d'opposer les théories réfutées aux théories non réfutées (la falsification), ni de départager les non réfutées par leur testabilité : il veut aussi **comparer des théories réfutées**. On dit sans hésiter que la mécanique de Newton est un progrès sur les lois de Kepler et de Galilée, alors que les trois sont, à la rigueur, fausses (Newton montre que les lois de Kepler ne sont qu'approchées). Il faut donc un concept de « plus proche de la vérité » qui ne passe pas par le « vrai » tout court.",
        },
        {
          b: "h",
          t: "Première formule : résoudre les problèmes de la théorie précédente",
        },
        {
          b: "def",
          titre: "formule de Popper n° 1",
          t: "Dans *La connaissance objective* (1972), Popper demande qu'une nouvelle théorie **résolve les problèmes que la précédente a résolus, et ceux sur lesquels elle a échoué**. Il précise que ceci ne concerne que les problèmes de prétentions communes : deux théories sont **en concurrence** si elles proposent des solutions à au moins quelques problèmes communs.",
        },
        {
          b: "p",
          t: "Cette formule est trop exigeante. Il n'est pas nécessaire que *B* résolve **tous** les problèmes que *A* ne résout pas : il suffit qu'elle en résolve un, sans que *A* résolve aucun des siens. Les sondes *Pioneer 10* et *11* (lancées en 1972 et 1973) en donnent un exemple : on constata une très légère décélération anormale de leur trajectoire (signalée avec précision en 1998), que ni la théorie de Newton ni celle d'Einstein ne prévoyaient. Cela n'empêche pas Einstein d'être meilleure que Newton. Un problème **partagé** par les deux rivales ne joue aucun rôle dans la comparaison.",
        },
        {
          b: "rem",
          titre: "la suite de l'histoire des sondes",
          t: "Cette anomalie a fini par recevoir, en 2012, une explication dans le cadre de la physique établie : l'émission asymétrique de chaleur par les sondes (leur rayonnement thermique exerce une très faible poussée). L'exemple garde sa valeur logique : tant qu'une anomalie reste commune aux deux théories, elle ne départage pas ; et une anomalie finalement résolue par la physique ordinaire rappelle qu'un problème non résolu n'est pas une réfutation.",
        },
        {
          b: "h",
          t: "Contenu de vérité, contenu de fausseté",
        },
        {
          b: "def",
          titre: "contenu de vérité, contenu de fausseté",
          t: [
            "On identifie une théorie *T* à l'ensemble de ses conséquences logiques. Son **contenu de vérité**, noté *CV*(*T*), est l'ensemble de ses conséquences **vraies** ; son **contenu de fausseté**, noté *CF*(*T*), est l'ensemble de ses conséquences **fausses**. Une théorie est vraie si et seulement si son contenu de fausseté est vide.",
          ],
        },
        {
          b: "def",
          titre: "vérisimilitude (définition qualitative de Popper)",
          t: [
            "Popper (*Conjectures et réfutations*, 1963, chap. 10 ; *La connaissance objective*, 1972) dit qu'une théorie *T*₂ est **plus proche de la vérité** (a une plus grande **vérisimilitude**) qu'une théorie *T*₁ quand :",
            "(i) *CV*(*T*₁) ⊆ *CV*(*T*₂) : *T*₂ a au moins toutes les conséquences vraies de *T*₁ ; et *CF*(*T*₂) ⊆ *CF*(*T*₁) : elle n'a pas de conséquences fausses de plus ;",
            "(ii) l'une au moins des deux inclusions est **stricte**.",
            "Autrement dit : on peut déduire de *T*₂ plus d'énoncés vrais sans plus d'énoncés faux, ou au moins autant d'énoncés vrais mais moins d'énoncés faux.",
          ],
        },
        {
          b: "ex",
          titre: "un petit monde à trois faits",
          t: [
            "Imagine un monde décrit par trois faits : *p* « il pleut », *q* « il y a du vent », *r* « il fait froid ». Dans le monde réel, les trois sont vrais. Une première théorie dit $¬p ∧ ¬q ∧ ¬r$ (elle se trompe trois fois) ; une seconde dit $p ∧ q ∧ ¬r$ (elle se trompe une fois). Il est naturel de dire que la seconde est plus proche de la vérité.",
            "Or la définition de Popper ne le confirme pas. La seconde a une conséquence vraie qui manque à la première ($p$), mais aussi une conséquence fausse que la première n'a pas ($p ∧ ¬r$) ; et la première a une conséquence vraie ($¬p ∨ r$) que la seconde n'a pas. Le théorème ci-dessous dit que ce n'est pas un hasard.",
          ],
        },
        {
          b: "h",
          t: "Le théorème de Miller et de Tichý (1974)",
        },
        {
          b: "p",
          t: "En 1974, David Miller (« Popper's Qualitative Theory of Verisimilitude ») et Pavel Tichý (« On Popper's Definitions of Verisimilitude »), indépendamment, montrent que cette définition ne peut jamais s'appliquer à des théories fausses. Tichý propose en 1976 une autre définition, par similarité ; Popper reconnaît la justesse de la preuve dans une note de 1976 (« A Note on Verisimilitude »).",
        },
        {
          b: "thm",
          nom: "théorème de Miller et de Tichý",
          t: [
            "Soit *B* une théorie **fausse** (ensemble de phrases clos par conséquence logique, dont l'une au moins est fausse) et *A* une théorie quelconque. Alors *B* **n'est pas** plus proche de la vérité que *A* au sens de Popper.",
            "Corollaire : au sens de Popper, une théorie ne peut être plus proche de la vérité qu'une rivale que si elle est **vraie**. Deux théories fausses ne se comparent donc jamais par leurs contenus de vérité et de fausseté.",
          ],
          preuve: [
            "Supposons que *B* soit plus proche de la vérité que *A*, c'est-à-dire *CV*(*A*) ⊆ *CV*(*B*), *CF*(*B*) ⊆ *CF*(*A*), avec une inclusion stricte. Puisque *B* est fausse, elle a une conséquence fausse *h*.",
            "**Cas 1 : la première inclusion est stricte.** Il existe une conséquence vraie *q* de *B* qui n'est pas une conséquence de *A*. Alors *h* ∧ *q* est une conséquence de *B* ; elle est fausse (car *h* l'est) ; et ce n'est pas une conséquence de *A* (sinon *A* aurait *q*). Donc *CF*(*B*) n'est pas incluse dans *CF*(*A*) : contradiction.",
            "**Cas 2 : la première inclusion n'est pas stricte, donc la seconde l'est.** Il existe une conséquence fausse *f* de *A* qui n'est pas une conséquence de *B*. Considère *f* ∨ ¬*h*. Elle est vraie (car *h* est fausse, donc ¬*h* est vraie) et c'est une conséquence de *A* (qui a *f*). Si c'était aussi une conséquence de *B*, comme *B* a *h*, elle aurait *f* (syllogisme disjonctif) : or elle ne l'a pas. Donc *f* ∨ ¬*h* appartient à *CV*(*A*) sans appartenir à *CV*(*B*) : contradiction avec *CV*(*A*) ⊆ *CV*(*B*).",
            "Les deux cas sont impossibles : *B* ne peut pas être plus proche de la vérité que *A*.",
          ],
        },
        {
          b: "ex",
          titre: "vérification sur le petit monde",
          t: [
            "Soit *A* = $¬p ∧ ¬q ∧ ¬r$ et *B* = $p ∧ q ∧ ¬r$, avec *p*, *q* et *r* vrais dans le monde réel. La conséquence $p$ de *B* est vraie et n'est pas une conséquence de *A* : c'est le cas 1 ; la conjonction avec une conséquence fausse de *B* (par exemple $¬r$) donne la conséquence fausse $p ∧ ¬r$, que *A* n'a pas puisque *A* n'a pas $p$.",
            "Dans l'autre sens : $¬p ∨ r$ est vraie (car $r$ est vraie), c'est une conséquence de *A* (car *A* a $¬p$), et ce n'est pas une conséquence de *B*, puisque *B* implique $p ∧ ¬r$, qui la contredit. Ainsi *B* perd une conséquence vraie de *A* et gagne une conséquence fausse : elle n'est pas plus proche de la vérité que *A* au sens de Popper. *A* ne l'est pas non plus de *B*, puisque $p$ est une conséquence vraie de *B* qui manque à *A*. Les deux théories sont incomparables pour cette définition, alors que l'intuition classe *B* au-dessus.",
          ],
        },
        {
          b: "piege",
          titre: "ce que le théorème ne dit pas",
          t: [
            "Le théorème ne dit pas qu'il n'y a pas de progrès, ni que toutes les théories fausses se valent. Il dit qu'une certaine **définition** de la vérisimilitude (par inclusion de contenus) ne peut être satisfaite par aucune théorie fausse : l'idée intuitive demeure, c'est sa formalisation qui est en cause.",
            "Il ne faut pas non plus le confondre avec un autre résultat célèbre, le **théorème de Popper et Miller** (1983) sur le soutien probabiliste apporté à une hypothèse par ses preuves : voir « Induction, abduction, confirmation et probabilité ».",
          ],
        },
        {
          b: "h",
          t: "Sauver l'idée : distance entre mondes",
        },
        {
          b: "p",
          t: "Après 1974, on a cherché d'autres définitions. L'**approche par similarité** (Tichý, Oddie, puis Ilkka Niiniluoto, *Truthlikeness*, 1987) ne compare plus des ensembles de conséquences : elle mesure la **distance** entre les mondes que la théorie permet et le monde réel. Dans le petit monde à trois faits, la distance se compte en faits mal décrits : *A* se trompe sur trois faits sur trois, *B* sur un seul ; *B* est donc plus proche de la vérité. L'approche a ses propres difficultés : le calcul exige de choisir la manière de compter (en particulier pour une théorie qui laisse des faits ouverts), et Miller (1974, « On the Comparison of False Theories by their Bases ») lui reproche de dépendre du langage, parce qu'une autre liste de prédicats primitifs change les distances : on retrouve une difficulté voisine de l'énigme de Goodman (voir « Induction, abduction, confirmation et probabilité »).",
        },
        {
          b: "h",
          t: "D'autres difficultés des comparaisons de contenus",
        },
        {
          b: "cartes",
          items: [
            { titre: "Des théories descriptives seulement", t: "Panis remarque que le vocabulaire du contenu de vérité réduit le critère à l'évaluation de conséquences observables : il ne vaut que pour des théories **descriptives**, non pour des positions normatives ou pratiques." },
            { titre: "Des contradictions conceptuelles", t: "Une théorie *T*₂ peut avoir plus de contenu de vérité que *T*₁ et pourtant souffrir de contradictions conceptuelles que *T*₁ résout. Compter des conséquences ne suffit pas." },
            { titre: "Des conséquences observables identiques", t: "Des théories aux hypothèses différentes peuvent avoir les mêmes conséquences observables : il faut alors d'autres critères (cohérence interne et externe, simplicité). C'est le problème de la sous-détermination (voir « Réfutabilité, démarcation et critique de la falsification »)." },
            { titre: "La délimitation du contenu", t: "Comparer des contenus suppose de savoir ce qui appartient à une théorie. Miller observe qu'il ne faut pas lui attribuer des conséquences qui ne lui appartiennent pas, et la tâche n'est pas facile (Panis note qu'on hésite même, pour les lois de Kepler, sur la théorie exacte qu'on évalue). Cette difficulté renvoie à la reconstruction rationnelle, étudiée plus bas." },
          ],
        },
        {
          b: "h",
          t: "De la formule de comptage au critère de préférence",
        },
        {
          b: "p",
          t: "Panis suit Popper dans ses reformulations successives, en gardant un vocabulaire compatible avec la finitude : un vocabulaire de **problèmes et de solutions**, de **questions et de réponses**, plutôt que de « vrai » et de « faux », qui suggèrent des solutions définitivement fondées (Einstein résout des problèmes de Newton sans que ses solutions soient « vraies » au sens de définitivement fondées).",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Plus d'énoncés vrais", t: "Définition qualitative de la vérisimilitude (ci-dessus). Même sans le théorème, la formule de comptage ne garantit pas que *A* ne résolve aucun problème de *B* : un seul problème peut peser plus que tous les autres. Deux théories peuvent alors rester équivalentes." },
            { titre: "2. Comparabilité intuitive (formule n° 3)", t: "Popper compare Newton (*N*) et Einstein (*E*) : (a) à toute question à laquelle *N* répond, *E* répond au moins aussi précisément ; (b) il existe des questions (non tautologiques) auxquelles *E* répond et pas *N* ; donc le contenu de *N* est inférieur à celui de *E*. Panis la juge meilleure : elle admet que *E* ait des problèmes, elle évite le vocabulaire absolutiste, et elle exige que *N* ne résolve aucun problème de *E*." },
            { titre: "3. Le contre-exemple de Miller, Grünbaum et Watkins", t: "Toute théorie meilleure ne répond pas à toutes les questions de la rivale. Kepler prédit la position d'une planète à partir de ses seules positions antérieures ; Newton doit introduire les masses. La mécanique newtonienne, meilleure, ne répond pas à cette question dans les mêmes termes. Popper reconnaît l'objection (Miller 1975, Grünbaum 1976)." },
            { titre: "4. La correction : le contenu de vérité relativisé", t: "Dans un appendice de *La connaissance objective*, Popper corrige : *b* est plus proche de la vérité que *a* si (1) le contenu de vérité **relativisé** de *b* dépasse celui de *a*, et (2) certaines conséquences fausses de *a* (de préférence celles qu'on sait réfutées) ne sont plus dérivables de *b* mais remplacées par leur négation. « Relativisé » veut dire restreint aux questions scientifiquement pertinentes : celles qui correspondent au domaine de l'objet et se fondent sur des notions justifiées." },
            { titre: "5. La reformulation retenue par Panis", t: "Les restes d'absolutisme (la vérité n'est pas relativisée) et l'exigence que *b* résolve plus de problèmes que *a*, alors que *a* peut en résoudre un que rencontre *b*, appellent une dernière correction. *B* est meilleure que *A* si : (1) à toute question jugée pertinente par *B* et à laquelle *A* a une réponse, *B* a une réponse au moins aussi précise ; (2) il existe des questions pertinentes auxquelles *B* répond et *A* non. C'est, traduit en problèmes, le critère de préférence : au moins un problème de *A* est résolu par *B*, et aucun problème de *B* n'est résolu par *A* (voir « Justifier une thèse : de la preuve à la démonstration dialectique »)." },
          ],
        },
        {
          b: "ex",
          titre: "des questions que la théorie meilleure peut écarter",
          t: "La prédiction képlérienne d'une position à partir des seules positions passées repose sur un présupposé que Newton juge erroné : les planètes s'attirent mutuellement, de sorte que les masses interviennent. Newton n'a donc pas à y répondre dans ces termes. Autre cas, évoqué par Panis : la *Monadologie* de Leibniz traite de la nature de certains êtres spirituels, question que la physique actuelle n'a pas à traiter. Une position meilleure répond aux questions **qu'elle juge pertinentes**, et la pertinence se discute : c'est elle-même une affaire de justification.",
        },
        {
          b: "retenir",
          t: [
            "Popper veut comparer des théories réfutées : la vérisimilitude. Sa définition qualitative compare contenus de vérité et de fausseté.",
            "Théorème de Miller et de Tichý (1974) : si *B* est fausse, elle n'est plus proche de la vérité que *A* au sens de Popper ; seule une théorie vraie pourrait l'être. Preuve en deux cas, avec la conjonction d'une conséquence fausse et d'une vraie, puis la disjonction d'une conséquence fausse et de la négation d'une fausse.",
            "Le théorème atteint la définition par contenus, non l'idée d'approcher la vérité : les approches par distance entre mondes (Tichý, Oddie, Niiniluoto) la reprennent, au prix d'autres difficultés (langage, mesure).",
            "Les formules de Popper (comptage, comparabilité, contenu relativisé) se corrigent l'une l'autre jusqu'au critère de préférence de Panis : *B* résout au moins un problème de *A* et *A* n'en résout aucun de *B*.",
          ],
        },
      ],
    },
    {
      id: "kuhn-lakatos",
      titre: "Les critères de Kuhn, de Lakatos et de Laudan, et le principe de correspondance",
      blocs: [
        {
          b: "p",
          t: "Popper n'est pas seul à avoir cherché ce qui fait qu'une théorie en dépasse une autre. Kuhn, Lakatos et Laudan répondent en termes de **problèmes résolus**, plutôt que de conséquences vraies. Leurs critères, rapprochés du critère de préférence, montrent ce que chacun garde et ce qu'il laisse échapper.",
        },
        {
          b: "h",
          t: "Kuhn : un critère déjà présent, mais seulement descriptif",
        },
        {
          b: "def",
          titre: "le critère de Kuhn",
          t: "Dans *La structure des révolutions scientifiques* (1962, chap. XII), Thomas Kuhn (1922-1996) décrit les conditions pour qu'un nouveau paradigme soit accepté : (1) il doit sembler résoudre un problème important, reconnu de tous, que rien d'autre ne résout ; (2) il doit promettre de **préserver une large part** des possibilités concrètes de résolution de problèmes acquises par le paradigme précédent. Panis y voit en substance le même critère que le sien : les performances passées jouent le rôle de ce que Popper appelle le contenu de vérité relativisé.",
        },
        {
          b: "p",
          t: "Kuhn admet que la préservation n'est jamais totale : certaines solutions de l'ancien paradigme se perdent (la littérature parle de « pertes de Kuhn »), et certaines questions ne sont plus posées. C'est précisément ce que le critère de préférence exprime en n'exigeant pas que la meilleure position résolve tout ce que résolvait la précédente, mais seulement qu'elle ne laisse sans solution aucun de ses propres problèmes que la rivale résout.",
        },
        {
          b: "rem",
          titre: "la critique de Panis : décrire n'est pas justifier",
          t: "Kuhn établit son critère dans une perspective **descriptive** (comment les scientifiques choisissent), non **normative** (comment ils devraient choisir), et il n'en fait aucune démonstration rigoureuse. C'est une application, à ce critère, de la distinction entre contexte de découverte et contexte de justification (voir plus bas) : en mathématiques, démontrer une conjecture importe autant que la découvrir. Les cinq critères de choix que Kuhn proposera plus tard (précision, cohérence, portée, simplicité, fécondité) et l'incommensurabilité sont étudiés dans « Paradigmes, incommensurabilité et choix des théories ».",
        },
        {
          b: "h",
          t: "Lakatos : programmes de recherche et falsificationnisme sophistiqué",
        },
        {
          b: "def",
          titre: "programme de recherche scientifique",
          t: [
            "Imre Lakatos (1922-1974), dans « La falsification et la méthodologie des programmes de recherche scientifiques » (1970 ; recueilli dans *Histoire et méthodologie des sciences*), appelle **programme de recherche** une suite de théories qui partagent un **noyau dur** (des hypothèses que l'on décide de ne pas mettre en cause), entouré d'une **ceinture protectrice** d'hypothèses auxiliaires que l'on modifie en cas d'anomalie. L'**heuristique négative** interdit de toucher au noyau ; l'**heuristique positive** suggère comment développer et compliquer les modèles.",
            "Un programme est **progressif** quand ses modifications prédisent des faits inédits (et que certains sont corroborés), **dégénérescent** quand il n'ajoute que des ajustements après coup pour sauver les théories des anomalies.",
          ],
        },
        {
          b: "def",
          titre: "falsificationnisme sophistiqué : trois conditions",
          t: [
            "Pour Lakatos, une théorie *T* n'est pas falsifiée par une simple observation contraire, mais seulement quand une autre théorie *T'* est proposée, telle que :",
            "(1) *T'* a un **supplément de contenu empirique** : elle prédit des faits inédits, improbables ou interdits à la lumière de *T* ;",
            "(2) *T'* **explique le succès antérieur** de *T* : tout le contenu non réfuté de *T* se retrouve dans *T'* (aux erreurs d'observation près) ;",
            "(3) une partie du contenu supplémentaire de *T'* est **corroborée**.",
          ],
        },
        {
          b: "ex",
          titre: "la relativité générale contre Newton",
          t: "La relativité générale rendait compte de tout ce que la théorie de Newton expliquait ; elle expliquait en partie des anomalies connues (l'avance du périhélie de Mercure) ; elle interdisait la propagation rectiligne de la lumière près de grandes masses, que d'autres théories bien corroborées autorisaient ; et une partie de ce supplément fut corroborée (l'éclipse de 1919). Les trois conditions sont remplies.",
        },
        {
          b: "p",
          t: "Panis en tire une conséquence : Lakatos **applique la comparaison au falsificationnisme lui-même**. Pour falsifier une théorie, il faut une théorie concurrente meilleure : le critère de préférence précède donc la falsification, au lieu d'en dériver. La falsification n'est qu'un cas particulier de préférence entre positions.",
        },
        {
          b: "h",
          t: "Qu'est-ce qu'un fait inédit ?",
        },
        {
          b: "def",
          titre: "fait inédit",
          t: "La nouveauté d'un fait n'est pas **chronologique** : un fait déjà connu mais non prévu par la théorie rivale peut compter. L'avance anormale du périhélie de Mercure, signalée par Le Verrier en 1859, était connue depuis plus d'un demi-siècle quand la relativité générale en rendit compte en 1915 : c'est une « corroboration spectaculaire ». Elie Zahar (1973) puis John Worrall ont généralisé cette idée sous le nom de **nouveauté d'usage** : un fait est inédit pour une théorie s'il n'a pas servi à la construire. Les meilleurs faits inédits sont ceux qu'on n'aurait jamais observés sans la théorie (la courbure de la lumière près du Soleil).",
        },
        {
          b: "rem",
          titre: "à relier",
          t: "Cette notion rejoint celle de **prédiction indépendante** développée dans « Évaluer un argument » (« Neptune réussit, Vulcain échoue ») et celle d'hypothèse auxiliaire légitime dans « Les sophismes : les reconnaître, y répondre ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Galilée : pas d'interdit nouveau", t: "Panis, citant Lakatos, juge que la théorie de Galilée sur le mouvement naturel circulaire des objets terrestres n'est pas meilleure que ses rivales, parce qu'elle n'interdit rien qui ne soit déjà interdit par les théories de référence : sans interdit nouveau, pas d'amélioration." },
            { titre: "Copernic : un fait ancien sans ajustement", t: "Pour Copernic, des faits connus mais conséquences directes de ses présupposés ont parlé en sa faveur : chez Ptolémée, ils étaient traités de façon *ad hoc*, par un réglage de paramètres (tailles des épicycles, par exemple). Un fait ancien peut donc être un succès, si la théorie le **prédit** au lieu de l'ajuster." },
          ],
        },
        {
          b: "h",
          t: "Les trois reproches de Panis à Lakatos",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les problèmes réduits aux faits", t: "Le critère de Lakatos ne tient compte que de la prédiction de faits. Or une théorie peut prédire davantage au prix de contradictions théoriques ou conceptuelles que la rivale résout : le critère de préférence les compte aussi (cohérence interne et externe, justification)." },
            { titre: "Une meilleure sans problème ?", t: "La formule laisse penser que *T'* doit être sans problème. Il manque l'idée qu'une position puisse avoir des problèmes **tout en étant meilleure** que ses rivales." },
            { titre: "Une démonstration circulaire", t: "Lakatos justifie son critère par l'adéquation aux faits : le critère est donc établi par ce qu'il est censé départager." },
          ],
        },
        {
          b: "p",
          t: "Reste à comprendre comment Lakatos entend se justifier. Dans « L'histoire des sciences et ses reconstructions rationnelles » (1971), toute méthodologie fonctionne comme une **théorie historiographique** : elle se critique par les reconstructions historiques rationnelles auxquelles elle conduit. Il abstrait ainsi les progrès factuels de l'histoire (de Ptolémée à Copernic, de Newton à Einstein) pour en dégager son critère. Mais qu'est-ce qui garantit que ces évolutions sont des progrès ? Lakatos répond par un **jugement de valeur de base** de l'élite scientifique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Lakatos déduit son critère des progrès historiques de la science.",
            "Pour savoir que ce sont des progrès, il ne peut pas invoquer le critère lui-même.",
            "Il invoque donc le jugement de l'élite scientifique.",
            "Il introduit ainsi un critère de reconnaissance intersubjective (la reconnaissance de la communauté) qui n'est pas dans sa formule : son autocohérence n'est pas assurée, et le critère est plus pauvre que ce qui le justifie.",
          ],
        },
        {
          b: "rem",
          titre: "Feyerabend et la reconnaissance",
          t: "Feyerabend critique ce « jugement de valeur fondamental » : confier la décision à une élite revient à décider d'avance qui compte. Panis ajoute que la reconnaissance de la communauté scientifique est **nécessaire** (une position que personne n'a examinée n'a rien démontré) mais **non suffisante** (une communauté peut se tromper : voir « Faillibilisme et histoire des réfutations »).",
        },
        {
          b: "h",
          t: "Laudan : le progrès comme efficacité à résoudre des problèmes",
        },
        {
          b: "def",
          titre: "progrès selon Laudan",
          t: [
            "Larry Laudan (*Progress and Its Problems*, 1977) soutient que la science est essentiellement une activité de **résolution de problèmes**. Il distingue des **problèmes empiriques** (des faits à expliquer) et des **problèmes conceptuels** (incohérences internes d'une théorie, conflits avec d'autres théories bien établies, avec des croyances générales ou avec des normes méthodologiques).",
            "Le progrès d'une **tradition de recherche** (son équivalent du programme de Lakatos) est l'accroissement de son **efficacité à résoudre des problèmes** : on pèse les problèmes empiriques résolus, et l'on retranche les anomalies et les problèmes conceptuels que la tradition engendre.",
          ],
        },
        {
          b: "p",
          t: "Laudan rejoint Panis sur trois points : les problèmes conceptuels comptent autant que les faits (contre la réduction de Lakatos), une théorie peut être meilleure tout en ayant des problèmes, et le progrès se juge sans dire que la théorie est vraie. Il s'en sépare sur la **pondération** : son bilan additionne des problèmes pesés, ce que Panis refuse, car on ne sait pas mesurer l'importance relative des problèmes (voir « Justifier une thèse : de la preuve à la démonstration dialectique », limites du critère). Le critère de préférence évite la balance : il ne demande que des relations de résolution entre positions.",
        },
        {
          b: "h",
          t: "Le principe de correspondance",
        },
        {
          b: "def",
          titre: "principe de correspondance",
          t: "Le **principe de correspondance** (formulé par Niels Bohr pour la théorie quantique vers 1920, puis étendu à tout changement de théorie) demande que la nouvelle théorie n'ait **pas de moindres résultats** que l'ancienne : au premier ordre d'approximation, on doit retrouver les résultats de la théorie remplacée, dans le domaine où ils étaient corrects. Panis le prend chez Jean Eisenstaedt (*Einstein et la relativité générale*, 2002).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Gravitation", t: "La relativité générale, dans le cas d'une gravitation faible et de vitesses petites devant celle de la lumière, retrouve la mécanique de Newton, donc les lois de Kepler en première approximation." },
            { titre: "Relativité restreinte", t: "Elle doit retrouver la mécanique de Galilée aux faibles vitesses, et rester compatible avec l'électromagnétisme de Maxwell et avec les expériences d'Arago, de Fizeau et de Michelson et Morley." },
          ],
        },
        {
          b: "piege",
          titre: "les insuffisances du principe de correspondance",
          t: "Panis lui fait deux reproches, communs avec ceux faits à Lakatos. (1) Il ne dit pas que la nouvelle théorie peut avoir des problèmes. (2) Il réduit les problèmes à l'adéquation aux faits, ignorant les contradictions théoriques ou conceptuelles. Il faut donc le **généraliser**, même pour la physique : cohérence interne et externe, autres prétentions de la position.",
        },
        {
          b: "h",
          t: "Ce que la théorie meilleure fait de la précédente",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Inclure des problèmes, non des propositions",
              t: "On dit souvent que la meilleure théorie « contient » la précédente. L'inclusion est ambiguë : la relativité générale rejette le postulat d'un espace uniformément plat ; et vérifier l'inclusion exigerait d'axiomatiser chaque théorie, ce qui est difficile (voir l'échec du programme de Hilbert dans « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve »). Le critère ne tient compte que des **problèmes**, non des propositions : Einstein « inclut » Newton au sens où il fait au moins les mêmes prévisions justes.",
            },
            {
              titre: "Reconstruire plutôt que contenir",
              t: "La théorie meilleure intègre, **sous forme reconstruite**, le contenu des positions antérieures : une théorie dépassée devient un cas particulier de la nouvelle, mais après transformation, et avec l'avantage de la rétrospection (Kuhn : l'assimilation d'une nouvelle théorie exige la reconstruction de la précédente et la réévaluation de faits antérieurs ; Balibar parle de « relativité galiléenne » à la lumière de la relativité générale ; Piaget décrit une assimilation réciproque entre structures de niveaux différents). Einstein reformule les prédictions de Newton avec d'autres principes : « inclure » signifie « traiter à nouveau avec ses propres moyens », ce qui n'est pas déduire.",
            },
            {
              titre: "Légitimité relative de la théorie dépassée",
              t: "Résoudre un problème met au jour ses causes. Newton montre que les lois de Kepler sont approchées et explique pourquoi : l'attraction mutuelle des planètes écarte la trajectoire de l'ellipse. La théorie meilleure délimite ainsi le cadre où une théorie, même fausse, reste applicable (masses perturbatrices faibles, grandes distances). C'est ce que Carl Hempel souligne dans ses *Éléments d'épistémologie* : la théorie dépassée garde une légitimité relative.",
            },
            {
              titre: "Meilleur ne veut pas dire plus proche",
              t: "Kuhn remarque qu'à certains égards la relativité générale ressemble davantage à la physique d'Aristote qu'aucune des deux ne ressemble à celle de Newton. Une théorie meilleure peut donc être très différente de la précédente (incommensurable au sens de **non déductible**) et proche d'une théorie plus mauvaise : les rapports de ressemblance et de supériorité ne se superposent pas.",
            },
            {
              titre: "L'incommensurabilité n'interdit pas la comparaison",
              t: "Des théories non déductibles l'une de l'autre peuvent être comparées par le critère, qui ne juge que des problèmes et leurs solutions (voir « Paradigmes, incommensurabilité et choix des théories »).",
            },
          ],
        },
        {
          b: "rem",
          titre: "un perdant n'est pas rejeté",
          t: "L'invalidation d'une position par le critère ne conduit pas nécessairement au rejet de la théorie ou du courant auquel elle appartient : on peut garder des éléments de la théorie dépassée, et la position battue sur un point peut être reprise par une autre. Réfutation n'est pas rejet (voir « Justifier une thèse : de la preuve à la démonstration dialectique », « Meilleur n'est pas vrai ni sans défaut »).",
        },
        {
          b: "retenir",
          t: [
            "Kuhn formule en substance le critère de préférence, mais de façon descriptive ; Lakatos le formalise par trois conditions et fait précéder la falsification de la comparaison ; Laudan le formule en efficacité de résolution de problèmes, avec un bilan pondéré que Panis refuse.",
            "Un fait est inédit non parce qu'il est récent, mais parce que la théorie rivale ne le prévoyait pas ou qu'il n'a pas servi à construire la nouvelle.",
            "Le principe de correspondance exige de retrouver les résultats de l'ancienne théorie dans son domaine ; Panis lui reproche d'ignorer les problèmes conceptuels et de supposer la nouvelle théorie sans problème.",
            "La théorie meilleure inclut les problèmes résolus par la précédente sous forme reconstruite, délimite sa validité et peut être très différente d'elle : meilleur n'est pas plus proche.",
          ],
        },
      ],
    },
    {
      id: "progres",
      titre: "Qu'est-ce que le progrès scientifique ?",
      blocs: [
        {
          b: "p",
          t: "On a parlé jusqu'ici de théories « meilleures ». Le mot **progrès** ajoute l'idée d'une suite : d'états successifs, chacun meilleur que le précédent. Panis en fait un concept précis, qu'il tire de son critère de préférence, et qu'il compare aux conceptions rivales.",
        },
        {
          b: "def",
          titre: "progrès",
          t: [
            "Le **progrès** est l'évolution d'un domaine (une discipline, un champ artistique, une institution, une norme sociale) **vers un état meilleur**. Le mot exclut la dégradation : on ne parle pas du « progrès » d'une maladie.",
            "Le progrès est un concept **normatif et idéal**, non un fait empirique : il peut être supposé, imaginé, reconstruit comme une évolution idéale qui fait abstraction des détours, des régressions et des stagnations de l'histoire réelle. Il ne présuppose aucune philosophie de l'histoire (aucune thèse selon laquelle l'histoire serait réellement animée par un progrès).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Un point de vue critique", t: "Sans critère de progrès, on ne peut pas qualifier une évolution d'avancée, de stagnation ou de régression : les conceptions médiévales du corps contre celles de la Grèce antique, la place des croyances religieuses dans une législation. Le critère permet aussi de demander si l'histoire est réellement animée par un progrès." },
            { titre: "Une orientation de l'historiographie", t: "Si un développement est une avancée, on cherche des causes **rationnelles** ; si c'est une régression, des causes non rationnelles ou irrationnelles (intérêts, idéologie, superstition). Un historien qui juge que le passage de la République de Weimar au régime nazi est une régression en cherchera de ce second type. C'est le principe d'Habermas (*Après Marx*, 1985, chap. 3) : transposer en histoire les règles d'interprétation du comportement individuel, selon un « modèle rationnel »." },
          ],
        },
        {
          b: "h",
          t: "Ce que les épistémologues appellent progrès",
        },
        {
          b: "cartes",
          items: [
            { titre: "Popper", t: "Le progrès est la substitution de théories plus riches et mieux testées aux théories réfutées. Dans *Conjectures et réfutations* (chap. 10), la croissance du savoir demande qu'une nouvelle théorie procède d'une idée unificatrice simple et nouvelle, qu'elle soit testable de façon indépendante (elle prédit des phénomènes encore inobservés), et qu'elle passe de nouvelles épreuves sévères." },
            { titre: "Kuhn", t: "Le progrès est la résolution d'énigmes : cumulatif dans la science normale, discontinu à travers les révolutions. Les théories récentes sont meilleures pour la solution des énigmes, mais l'évolution n'est pas orientée vers un but : elle part d'une origine primitive, comme l'évolution darwinienne, sans viser quoi que ce soit (*La structure des révolutions scientifiques*, chap. XIII et Postface)." },
            { titre: "Lakatos", t: "Un programme est progressif s'il prédit des faits nouveaux : c'est son « critère du progrès »." },
            { titre: "Laudan", t: "Le progrès est l'accroissement de l'efficacité à résoudre des problèmes." },
            { titre: "Feyerabend", t: "Il refuse le progrès pour de grands blocs vagues comme « la Science » ou « l'Art », mais non pour des secteurs délimités, où les prétentions sont précises." },
            { titre: "Panis", t: "Le critère de préférence **définit** le progrès : une position meilleure marque un progrès. Il décrit l'évolution idéale de l'individu, de la science, de la société : il est à la fois une norme d'interprétation pour l'historiographe et le fondement d'une philosophie de l'histoire possible." },
          ],
        },
        {
          b: "h",
          t: "Progrès cumulatif, progrès discontinu",
        },
        {
          b: "def",
          titre: "progrès cumulatif",
          t: "Le **progrès cumulatif** (ou continu) accroît le savoir en y ajoutant des éléments, ou en formulant une position plus générale qui intègre les précédentes : les positions antérieures sont alors **déductibles** de la nouvelle. L'ancienne théorie est un cas particulier de la nouvelle. Pierre Duhem (*Les origines de la statique*, 1905-1906) soutient que les « révolutions » scientifiques sont en réalité des évolutions lentes et préparées, qui doivent beaucoup à la tradition médiévale : il contredit ainsi l'image d'une Renaissance qui aurait renoué avec les Grecs.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le progrès cumulatif suppose que l'ancienne théorie se déduise de la nouvelle.",
            "Entre deux programmes de recherche (d'Aristote à Newton, de Newton à Einstein), cette déduction manque : les programmes ne sont pas déductibles les uns des autres.",
            "Donc ce modèle ne vaut qu'à l'intérieur d'un programme ou d'un paradigme (la science normale de Kuhn) ; il rend mal compte du passage de l'un à l'autre.",
          ],
        },
        {
          b: "def",
          titre: "progrès non continu (discontinu)",
          t: "Un progrès est **non continu** quand une position modifie les axiomes, les lois ou les théorèmes antérieurs. La relativité générale, par exemple, garde de nombreuses prédictions de Newton mais remplace un espace plat uniforme par un espace courbe et dynamique (Bachelard, *L'activité rationaliste de la physique contemporaine*, 1951 ; Kuhn, 1962). Le défaut de cette définition est qu'elle rend compte d'un changement ou d'une substitution, non d'une amélioration ni d'une régression : sans critère de qualité, « non continu » ne distingue pas progrès et recul.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Variante 1 : la réduction des problèmes", t: "Le progrès serait une réduction du nombre des problèmes : on en résout un sans en créer d'autres, et l'on régresse si l'on en suscite ou si l'on n'en résout aucun. Kuhn soutient que les théories récentes sont meilleures pour la solution des énigmes (Postface), mais sa position est plus nuancée. Objection : une théorie peut rencontrer **plus** de problèmes (parce qu'elle ouvre un nouveau champ d'exploration) et être un progrès : la physique quantique en rencontre plus que celle de Démocrite." },
            { titre: "Variante 2 : la nouveauté radicale", t: "Le progrès serait le passage à des problèmes radicalement différents (incommensurables), position que Feyerabend défend dans *Adieu la raison* (1987). Objection : la nouveauté fait un **changement**, pas un progrès. Le critère de nouveauté distingue des programmes, il ne les évalue pas." },
          ],
        },
        {
          b: "def",
          titre: "progrès continu mais non cumulatif",
          t: [
            "Panis soutient que le progrès issu du critère de préférence est **continu mais non cumulatif**. Il est continu parce qu'il conserve l'apport reconstruit des positions antérieures : il n'est donc pas purement révolutionnaire. Il n'est pas cumulatif, parce qu'il peut reposer sur des fondements radicalement différents.",
            "Selon le critère, la position meilleure résout **au moins un problème de plus** que les rivales, et ne laisse sans réponse aucun de ses problèmes que les rivales résolvent. Elle peut avoir davantage de problèmes au total. L'accumulation porte donc sur le **nombre de problèmes traités et résolus**, non sur la diminution des problèmes. Cette conception se distingue de la conception « optimiste » (moins de problèmes) comme de la conception relativiste (des problèmes radicalement différents).",
          ],
        },
        {
          b: "h",
          t: "Un progrès relatif à des buts",
        },
        {
          b: "ex",
          titre: "Giotto et Vasari (Feyerabend)",
          t: "Dans *Adieu la raison*, Feyerabend rappelle que Vasari loue chez Giotto la pose naturelle, les couleurs délicates et la perspective, signes de progrès pour qui veut reproduire les impressions optiques. Mais pour un artiste qui cherche à transmettre la puissance ou l'éminence spirituelle, ce sont des obstacles ; l'art chrétien primitif manque de perspective par dessein, non par ignorance. Selon les prétentions retenues, le même passage est progrès ou régression.",
        },
        {
          b: "p",
          t: "La leçon est que **le progrès est relatif à un but** : sans but défini, on ne peut pas juger. Les mêmes positions donnent des reconstructions rationnelles différentes selon les critères retenus. Le critère de préférence ne tranche pas entre les buts : il exige qu'on les énonce, c'est-à-dire qu'on explicite les prétentions à la validité, et il compare ensuite les positions à l'aune de ces prétentions.",
        },
        {
          b: "def",
          titre: "comparatif, non superlatif",
          t: "« Meilleur » est un comparatif, non un superlatif : il n'y a **aucun horizon à atteindre**, et le processus n'est pas orienté vers une fin (Kuhn parle d'une évolution à partir de l'origine, non vers quoi que ce soit). Mais chaque prétention (vérité, justesse, cohérence interne ou externe…) définit une fin **propre** : un progrès sans télos global, mais avec des fins locales par domaine.",
        },
        {
          b: "p",
          t: "Un progrès **asymptotique** vers la validité universelle n'est donc pas exclu, mais il n'est pas inhérent au critère. Panis propose une distinction : le scientifique, dans ses démonstrations, n'a pas besoin du concept de validité universelle (« meilleur » lui suffit), mais l'observateur extérieur (philosophe des sciences, épistémologue) peut considérer l'activité scientifique comme un processus d'apprentissage qui évolue vers cet horizon. Le concept de validité issu du critère pourrait alors définir l'approximation de la vérité, non au sens de la corroboration de Popper (puisqu'une position peut être meilleure **et fausse**), mais au sens d'un processus d'essais et d'erreurs. Voir « Justifier une thèse : de la preuve à la démonstration dialectique » (« Vrai, valide, vraisemblable » pour la fin de l'enquête chez Peirce et Dewey).",
        },
        {
          b: "retenir",
          t: [
            "Le progrès est normatif et idéal : une évolution vers un état meilleur, reconstruite en faisant abstraction des détours ; il ne présuppose pas de philosophie de l'histoire.",
            "Il oriente l'historiographie : avancée, causes rationnelles ; régression, causes non rationnelles.",
            "Cumulatif (l'ancienne théorie se déduit de la nouvelle) : vaut à l'intérieur d'un programme ; non continu (changement d'axiomes) : ne distingue pas progrès et recul ; Panis : continu mais non cumulatif, car on accumule des problèmes résolus et non une diminution des problèmes.",
            "Le progrès est relatif à des buts, et « meilleur » est un comparatif : pas de télos global, des fins locales ; un progrès asymptotique est possible, mais n'est pas dans le critère.",
          ],
        },
      ],
    },
    {
      id: "recension",
      titre: "La démonstration dialectique en science : recenser, sélectionner, reconstruire",
      blocs: [
        {
          b: "p",
          t: "La procédure générale (recenser les rivales, les choisir, les reconstruire, les ordonner selon le critère) est exposée dans « Construire un argument » et « Justifier une thèse : de la preuve à la démonstration dialectique », de la logique « Argumentation formelle ». On y apprend aussi que la solidité d'une justification croît avec le nombre et la force des rivales confrontées. Cette section en tire ce que la procédure exige d'**un chercheur** : ce qu'il doit connaître, comment il choisit, comment il lit les théories des autres, et ce que serait une science qui s'y conformerait.",
        },
        {
          b: "h",
          t: "Recenser : un devoir plutôt qu'un profit",
        },
        {
          b: "p",
          t: "Selon la démonstration dialectique, le chercheur ne se limite pas à observer les phénomènes et à construire sa position : il doit **recenser les positions concurrentes**. Feyerabend (*Adieu la raison*, 1987) estime que l'étude d'idées étrangères est profitable (des catholiques peuvent apprendre du bouddhisme, des médecins de la médecine chinoise classique) mais **non exigée**. Il distingue en outre deux manières d'accueillir ces idées : les intégrer en les soumettant aux lois du domaine d'accueil, ou accepter que même nos croyances les plus fermes soient corrigées par ce qui nous paraît d'abord de la folie. Panis juge au contraire cette étude **exigée**, puisque la justification est comparative.",
        },
        {
          b: "rem",
          titre: "fait et devoir-être",
          t: "On objecte qu'on juge toujours à partir de ses propres valeurs : comment exiger de comprendre sans préjugé ? Panis répond que l'attitude **factuelle** (on juge selon ses valeurs) et l'attitude **normative** (on s'efforce de se défaire de ses préjugés) sont compatibles : le fait qu'on ne s'en défasse jamais complètement n'abolit pas le devoir de s'y efforcer.",
        },
        {
          b: "h",
          t: "Trois zones de recension",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Les débats de la discipline", t: "Les positions actuelles sur le même problème. Pour la gravité : la physique quantique, la relativité générale, la théorie des cordes." },
            { titre: "2. Les autres disciplines", t: "Les disciplines qui traitent du même sujet. Pour le comportement humain : biologie, psychologie, sociologie. Cette zone justifie la **coopération entre sciences** : selon Popper, nous étudions des problèmes, non des objets, et les problèmes traversent les frontières des disciplines ; selon Habermas, il n'y a pas de hiérarchie des sciences, et les théories de disciplines différentes doivent être compatibles." },
            { titre: "3. Les théories anciennes", t: "Des théories passées peuvent résoudre des problèmes des théories récentes : la *Monadologie* de Leibniz, ou, selon Feyerabend, la physique du mouvement d'Aristote." },
          ],
        },
        {
          b: "ex",
          titre: "la consilience de Whewell",
          t: "William Whewell (1794-1866) défend, dans *The Philosophy of the Inductive Sciences* (1840), la **consilience des inductions** : une hypothèse est d'autant mieux établie que plusieurs séries de faits, indépendantes, convergent vers elle. C'est une notion voisine de la comparaison : une position dont les arguments viennent d'horizons différents a affronté plus de rivales possibles, puisque chaque série de faits écarte des explications locales.",
        },
        {
          b: "h",
          t: "Pourquoi l'histoire de la théorie fait partie de la preuve",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si l'on ne peut prétendre qu'à être **meilleur** que les concurrentes connues, la justification passe par la recension de ces concurrentes.",
            "Certaines concurrentes sont anciennes, ou viennent d'autres disciplines.",
            "Recenser et comprendre des positions suppose d'interpréter des textes.",
            "Donc argumenter dans un contexte de finitude est indissociable d'une **herméneutique**, et l'histoire de la théorie est requise par la preuve, non par l'érudition : un vrai scientifique est aussi historien des sciences (Einstein se situe par rapport à Galilée et à Newton).",
          ],
        },
        {
          b: "p",
          t: "Panis en tire un refus : celui d'une **division du travail** entre ceux qui découvrent et ceux qui interprètent les écrits des autres (il en rattache l'idée à Chladenius, cité par Jean Grondin). Il reproche aussi à une part de la philosophie contemporaine de traiter un sujet à travers un ou deux auteurs et de se cacher derrière leurs autorités, comme Bouvard et Pécuchet : l'autorité n'est pas une comparaison.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Chamberlain (1897)", t: "La **méthode des hypothèses de travail multiples** : garder plusieurs explications en concurrence pour ne pas s'attacher à la première." },
            { titre: "Mach et Hempel", t: "Pour Ernst Mach, l'analyse historique est la voie la plus naturelle pour comprendre les principes de la mécanique. Pour Hempel, la familiarité avec la discipline sert l'invention : le novice répète ce qui a déjà été essayé." },
            { titre: "Feyerabend : le pluralisme théorique", t: "L'histoire fournit un terrain de jeu à l'imagination, et la comparaison révèle les éléments implicites d'une théorie par contraste." },
            { titre: "Popper", t: "La variété des idées en concurrence est le moteur de la sélection critique : sans choix à faire, pas de critique." },
            { titre: "Clauberg (1654)", t: "Il déplore déjà que les savants étudient plus les auteurs célèbres que les choses : la lecture sans les problèmes est vaine." },
            { titre: "Lakatos, paraphrasant Kant", t: "La philosophie des sciences sans l'histoire des sciences est vide ; l'histoire des sciences sans la philosophie des sciences est aveugle." },
          ],
        },
        {
          b: "h",
          t: "Entre deux écueils",
        },
        {
          b: "p",
          t: "La démonstration dialectique se place entre deux attitudes contemporaines. D'un côté, une certaine **philosophie analytique** qui ignore les théories passées (Panis cite Searle, Putnam, Toulmin comme exemples d'auteurs qui redécouvrent parfois sans le savoir des thèses anciennes ; il note, par exemple, que Searle retrouve des thèses de Husserl). De l'autre, une **herméneutique** qui sacralise le passé (Strauss, Gadamer, Grondin). La démonstration dialectique accorde de l'importance au passé, mais exige une attitude **critique** envers lui et refuse l'historicisme relativiste : l'histoire fournit des rivales à comparer, non des autorités à révérer.",
        },
        {
          b: "h",
          t: "Sélectionner : l'infinité des rivales",
        },
        {
          b: "p",
          t: "Le nombre des rivales peut être très grand : plusieurs dizaines de théories de la lumière depuis l'Antiquité ; et il est infini en principe. À partir de la même observation, on peut construire une infinité d'hypothèses (Goodman, *Faits, fictions et prédictions*, 1954 : « toutes les émeraudes sont vertes » face à « vertes jusqu'à une date, bleues ensuite », voir « Induction, abduction, confirmation et probabilité »). Hacking remarque que l'énigme touche toute conjecture testable, même celles de Popper, et Eisenstaedt note la multitude de théories relativistes de la gravitation envisageables avant Einstein. Il en va de même en morale : d'une même maxime, « il ne faut pas tuer », on déduit une infinité de fondements (une menace divine ou extraterrestre, le respect de soi par le sentiment moral, l'impératif catégorique, les présuppositions de l'interaction langagière).",
        },
        {
          b: "p",
          t: "Les critères de choix des rivales à retenir (les plus solides, les plus menaçantes) sont donnés dans « Construire un argument ». Une distinction propre à la science s'y ajoute : **en recherche**, on s'intéresse aux positions les plus audacieuses, à la fois les plus englobantes et les plus précises (Popper : un contenu informatif élevé) ; **en démonstration**, aux positions les plus aptes à satisfaire le critère de préférence, audacieuses ou non. L'**imagination créatrice** a sa place dans la preuve : produire des rivales sert à renforcer la preuve, pas seulement à remplacer les théories admises (Popper parle d'invention et de conjectures hardies, mais tend à la cantonner à la découverte : la science part des mythes et de leur critique ; Feyerabend y insiste davantage). Dans tous les cas, l'auteur doit dire qu'il **ne tient compte que des positions connues**.",
        },
        {
          b: "h",
          t: "Reconstruire : comprendre mieux que l'auteur",
        },
        {
          b: "def",
          titre: "reconstruction",
          t: [
            "Au sens d'Habermas (*Après Marx*), **reconstruire** est **transposer les éléments d'un ordre à un autre**. La reconstruction est dite **rationnelle** quand l'ordre visé est idéal (déductif), par opposition à la reconstruction **factuelle**, qui rassemble des éléments épars sans les améliorer. Elle est dite **synchronique** quand le temps n'intervient pas, par opposition à la reconstruction **historique** ou **diachronique**.",
            "Les trois niveaux d'un exposé comparatif (reconstruction rationnelle synchronique de chaque position, factuelle, rationnelle diachronique) sont décrits dans « Construire un argument ». On retient ici pourquoi les sciences en ont besoin.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Une théorie échappe à son auteur", t: "Popper (*La quête inachevée*, 1974) distingue le monde 2 (la subjectivité de l'auteur) et le monde 3 (la théorie en soi) : une théorie, une fois formulée, existe en soi, un autre peut la saisir mieux que son auteur ou la corriger, et elle a toujours des conséquences imprévues." },
            { titre: "Le contresens sur ses propres idées", t: "Einstein a d'abord mal compris la portée de la covariance générale de sa théorie : Erich Kretschmann (1917) objecte que toute théorie peut s'écrire de façon covariante, donc que la covariance n'a pas de contenu physique en elle-même, et Einstein accepte l'objection." },
            { titre: "L'ignorance de la portée", t: "Einstein n'a pas prévu les trous noirs (il a même cherché, en 1939, à montrer que de tels objets ne pouvaient pas se former), alors que sa théorie les admet." },
          ],
        },
        {
          b: "p",
          t: "Quand le contenu est mal compris, on **corrige la formulation** pour comprendre mieux que l'auteur : on met au jour des concepts dont il n'a pas conscience, parfois en important des concepts étrangers. C'est une vieille ambition de l'herméneutique (Kant puis Schleiermacher parlent de comprendre un auteur mieux qu'il ne s'est compris lui-même). Lakatos admet que l'histoire interne puisse présenter une version radicalement améliorée d'un programme, comme celui de Bohr, et Habermas décrit la reconstruction comme l'art de démonter une théorie et de la remonter pour mieux atteindre son but.",
        },
        {
          b: "rem",
          titre: "on discute des positions, non des auteurs",
          t: "La démonstration dialectique confronte des **positions rationnellement reconstruites**, parfois éloignées des œuvres. Panis n'expose pas le critère de l'absence actuelle d'objection à partir des textes de Popper, parce que la falsification n'en épuise pas la portée. Il avoue d'ailleurs que son propre ouvrage a plus reconstruit que décrit la pensée des auteurs évoqués : c'est la conséquence de l'ordre rétrospectif de l'exposition (voir plus bas).",
        },
        {
          b: "def",
          titre: "comparer deux reconstructions",
          t: "Le critère de préférence s'applique aux **versions** d'une position : la version *A*'' est meilleure que *A*' si elle résout tous les problèmes ou une partie des problèmes de *A*' sans que *A*' résolve un seul de ceux de *A*''. Panis rapproche cette règle de celle de Jürgen Mittelstraß (1984) : une reconstruction *K*' de *K* réussit quand elle restitue correctement *K* et remplit au moins aussi bien ses intentions. Il la juge exacte mais **absolutiste**, parce qu'elle suppose une version définitive.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le but", t: "La reconstruction synchronique vérifie la cohérence d'une position avec ses propres prémisses ; la démonstration dialectique hiérarchise des positions de prémisses différentes." },
            { titre: "Le contenu", t: "La reconstruction travaille sur des positions de mêmes prémisses ; la démonstration compare des positions irréductibles." },
            { titre: "Les formulations retenues", t: "La reconstruction s'attarde sur les formulations à améliorer ; la démonstration ne retient que la formulation idéale de chaque position." },
          ],
        },
        {
          b: "p",
          t: "La formulation retenue n'est jamais que la **meilleure connue** : la reconstruction est une tâche potentiellement infinie, mais, en situation de finitude, on se contente des meilleures interprétations et traductions disponibles (on examine, par exemple, les traductions existantes d'un texte). Le scepticisme herméneutique n'a pas plus de conséquences que la finitude elle-même : la réponse est la même, provisoire et comparative.",
        },
        {
          b: "h",
          t: "La démonstration à l'œuvre dans les textes scientifiques",
        },
        {
          b: "p",
          t: "Panis ne prétend pas que ces auteurs appliquent la procédure à la lettre : elle n'est explicitée que récemment, et les auteurs ne sont pas toujours rationnels. Mais on la reconnaît dans de grands textes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Galilée", t: "Dans le *Dialogue sur les deux grands systèmes du monde* (1632), il justifie Copernic surtout par les insuffisances de Ptolémée ; selon Spranzi, Salviati garde le dernier mot en s'appuyant sur les arguments de l'adversaire." },
            { titre: "Einstein", t: "Il examine toujours la théorie de Newton avant d'exposer la sienne, qu'il juge ensuite insuffisante." },
            { titre: "Durkheim", t: "Dans *Le suicide* (1897), il examine successivement les théories psychologiques, raciales, héréditaires, cosmiques, puis sociales ; sa conclusion s'appuie sur l'élimination des causes non sociales (« par élimination, la tendance doit dépendre de causes sociales »), non seulement sur les statistiques. La preuve par élimination n'est valable que si l'énumération des rivales est exhaustive, et Panis la juge insuffisante à elle seule." },
            { titre: "Lakatos et les mathématiques", t: "Dans *Preuves et réfutations* (1976, d'après des articles de 1963-1964), il suit la conjecture d'Euler sur les polyèdres (sommets − arêtes + faces = 2) : conjectures, critiques, contre-exemples, en dialogue, à la manière du *Ménon* (le problème du doublement de l'aire du carré). Panis soutient que ce dialogue est la **démonstration elle-même**, non sa seule genèse : le sous-titre « logique de la découverte mathématique » est donc, selon lui, trompeur, car il traite de justification." },
          ],
        },
        {
          b: "ex",
          titre: "une équivalence peut déjà être un progrès",
          t: "Dans le *Dialogue* de 1632, les meilleurs arguments de Galilée n'établissent au mieux qu'une **équivalence** entre les systèmes de Ptolémée et de Copernic. Ce résultat rompt déjà avec la domination d'un seul système. Watkins compare cela aux parties de cricket qui finissent souvent nulles sans que le jeu soit vain.",
        },
        {
          b: "rem",
          titre: "un cas où le critère n'était pas rempli",
          t: "Feyerabend affirme que Galilée néglige la variation de lumière de Mars et de Vénus, que le système géocentrique expliquait : alors la théorie de Galilée ne satisfaisait pas le critère de préférence à son époque. On objecte que les géocentristes n'avaient pas de meilleure optique du télescope, et Lochak rappelle que le télescope joue un rôle secondaire dans le *Dialogue*. Le cas montre que le critère peut servir à **juger** un texte scientifique, y compris celui d'un grand auteur.",
        },
        {
          b: "h",
          t: "Les institutions de la comparaison",
        },
        {
          b: "p",
          t: "Pour qu'une telle science soit possible, il faut des institutions qui la soutiennent : des **institutions de mémoire** (bibliothèques, musées : voir Francis Bacon, *Du progrès et de la promotion des savoirs*, 1605, et la Royal Society, fondée en 1660 et dotée de sa charte en 1662, que Sprat a défendue), des **institutions d'innovation** (universités, laboratoires) et des **institutions de critique** (forums, revues). Panis parle d'une « société de l'apprentissage » et rappelle, avec Platon (*Lois*, VI, 793a-794a), l'interdépendance des lois et de l'éthos. Une bibliothèque de recherche a aussi ce sens : nourrir les théoriciens qui démontrent.",
        },
        {
          b: "h",
          t: "Un modèle normatif de la science",
        },
        {
          b: "def",
          titre: "modèle normatif de la science",
          t: "La méthode est fastidieuse, faillible, rarement appliquée avec rigueur. Mais **imaginer une science qui l'applique** donne un point de vue **normatif** ou critique sur l'état actuel : on mesure l'écart entre la pratique et ce qu'elle serait si elle se conformait au critère.",
        },
        {
          b: "p",
          t: "Une telle science deviendrait un **commentaire incessant des théories existantes** (des livres sur des livres, jusqu'aux premiers), un vaste système **autoréférentiel**. Mais ce système ne serait pas fermé : (a) la position défendue peut s'appuyer sur des faits inédits, décrits avec leurs conditions d'observation ; (b) l'auteur vérifie, quand il le peut, les problèmes et les solutions allégués par les rivales (observer ou reproduire les faits). C'est une **autoréférentialité critique** : la science est un système réflexif qui évalue sans cesse ses productions.",
        },
        {
          b: "rem",
          titre: "l'argument de conformité",
          t: "Pour Panis, la réalité se conforme déjà en partie au modèle : peu d'ouvrages scientifiques ignorent les positions concurrentes, ce qui tend à valider le modèle (Quine, dans son épistémologie naturalisée, ou Lakatos, avec ses reconstructions rationnelles, accepteraient que l'état actuel confirme le critère). La réserve est évidente : **décrire** n'est pas **justifier**. Le fait que les scientifiques procèdent ainsi ne prouve pas qu'ils aient raison de le faire.",
        },
        {
          b: "retenir",
          t: [
            "Recenser les rivales est un devoir méthodologique (contre Feyerabend), dans trois zones : débats de la discipline, disciplines voisines, théories anciennes ; elle justifie la coopération entre sciences.",
            "L'histoire de la théorie fait partie de la preuve ; le scientifique est aussi historien des sciences ; la démonstration dialectique évite l'oubli du passé et sa sacralisation.",
            "Les rivales sont en nombre infini : on en sélectionne ; la recherche vise l'audace, la preuve vise l'aptitude à satisfaire le critère ; on précise qu'on ne traite que les positions connues.",
            "Reconstruire, c'est transposer vers un ordre idéal ; on discute des positions, non des auteurs ; une théorie échappe à son auteur.",
            "Galilée, Einstein, Durkheim, Lakatos illustrent la procédure ; des institutions de mémoire, d'innovation et de critique la soutiennent ; le modèle de la science qu'elle dessine est normatif et autoréférentiel de façon critique.",
          ],
        },
      ],
    },
    {
      id: "histoire",
      titre: "Histoire interne, histoire externe, découverte et démonstration",
      blocs: [
        {
          b: "h",
          t: "Deux histoires de la science",
        },
        {
          b: "def",
          titre: "histoire interne, histoire externe",
          t: [
            "Imre Lakatos (« L'histoire des sciences et ses reconstructions rationnelles », 1971) appelle **histoire interne** la reconstruction rationnelle de la suite des théories : ce qui, dans l'évolution d'une science, s'explique par des raisons, c'est-à-dire par la succession des positions selon un critère de progrès. L'**histoire externe** est celle des faits, des contingences, des motivations (institutions, rivalités, ressources, croyances) qui expliquent le reste. Panis y reconnaît la distinction de Piaget entre une genèse temporelle et une genèse intemporelle.",
            "Dans la démonstration dialectique, l'**histoire interne** est la succession des positions selon le critère de préférence ; l'**histoire externe** est leur succession réelle.",
          ],
        },
        {
          b: "h",
          t: "Trois décalages entre l'histoire interne et l'histoire réelle",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'ordre est inversé", t: "Feyerabend soutient que la théorie du mouvement de Galilée est plus pauvre que celle d'Aristote ; Panis ajoute que la théorie équivalentiste de Dumas est moins pertinente que celle de Dalton, pourtant antérieure. Dans l'ordre rationnel, la meilleure vient après ; dans l'ordre réel, elle vient parfois avant." },
            { titre: "Des positions jamais confrontées", t: "Apel (*Transformation de la philosophie*, 1973) décrit un parcours de Wittgenstein à la pragmatique transcendantale en passant par Heidegger, sans que le premier et le deuxième aient réellement dialogué : la reconstruction les ordonne, l'histoire ne les a pas fait se rencontrer." },
            { titre: "Un autre cours des apprentissages réels", t: "De vrais processus d'apprentissage suivent un autre cours, parce que le critère expose des positions **reconstruites**, sans les tâtonnements, et ne dépend que des problèmes théoriques, non des motivations individuelles." },
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'histoire réelle comporte des régressions, des stagnations, des bonds en avant.",
            "L'exposé dialectique, lui, ne comporte que des progrès (ou des équivalences).",
            "Donc il ne décrit pas l'histoire : il l'**idéalise**. Lakatos parle d'une histoire « distillée ».",
          ],
        },
        {
          b: "p",
          t: "L'exposé dialectique suit ainsi l'ordre d'un apprentissage et non la chronologie (voir l'exemple d'Habermas dans « Construire un argument »). Sa forme narrative exprime un **jugement normatif**, comme le remarquent Ferry et Rochlitz, commentateurs d'Habermas : raconter l'histoire d'une pensée comme un progrès, c'est déjà la juger.",
        },
        {
          b: "h",
          t: "Ce que le critère n'est pas",
        },
        {
          b: "p",
          t: "Le critère de préférence **ne décrit pas la réalité** et n'est pas une loi de l'histoire de la théorie : c'est une représentation abstraite. Il implique une suite **logiquement nécessaire** de niveaux d'apprentissage, non une suite **effectivement nécessaire** (la même distinction sert à propos du progrès). Il ne prédit pas l'évolution réelle, mais peut indiquer en partie l'évolution **rationnelle**, c'est-à-dire ce que serait une meilleure position. Selon le critère, le processus d'apprentissage admet des **stagnations** (deux positions équivalentes qui se compensent) mais **jamais de régression** : il décrit le développement qu'aurait la théorie si les acteurs étaient parfaitement rationnels (mémoire suffisante, sens critique aigu).",
        },
        {
          b: "h",
          t: "À quoi sert le discours dialectique, outre la preuve",
        },
        {
          b: "cartes",
          items: [
            { titre: "Une fonction herméneutique", t: "L'histoire interne éclaire l'histoire externe : une avancée s'explique par des causes rationnelles, une régression par des causes non rationnelles (humeurs, rivalités). Les réticences d'Einstein à l'égard de Minkowski, par exemple, seraient lues comme un préjugé philosophique. On localise ainsi les régressions pour orienter la recherche des causes." },
            { titre: "Une fonction heuristique", t: "Un **protocole heuristique** est un ensemble de principes, de règles ou d'algorithmes pour résoudre des problèmes (Chaudet et Pellegrin ; Oléron). Confronter les positions existantes d'après le critère engendre de **nouvelles positions** : le progrès aurait pour moteur la critique." },
            { titre: "Une fonction historiographique", t: "Le récit qui reconstruit une pensée à la fois dans l'ordre historique et dans l'ordre systématique est l'**historiographie reconstructive** d'Habermas (*Après Marx*), présente depuis Aristote et chez Hegel, pour qui l'histoire de la philosophie est un processus d'apprentissage universel. Duhem (*La théorie physique*, 1906) juge la méthode historique la voie la plus sûre pour préparer l'esprit à une hypothèse." },
          ],
        },
        {
          b: "h",
          t: "Découverte et démonstration",
        },
        {
          b: "p",
          t: "La distinction de Reichenbach entre **contexte de découverte** et **contexte de justification** (appelé par Panis « contexte de démonstration ») est définie dans « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance » et dans « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve ». On la suit ici dans ses applications à la méthode comparative : l'une et l'autre sont utiles, mais elles n'obéissent pas aux mêmes exigences.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Les usages ordinaires du langage",
              t: "Analyser les usages courants des mots est utile dans le contexte de **découverte**, où la recherche est tâtonnante et subjective. Dans le contexte de **démonstration**, l'exposé argumentatif doit s'appuyer sur une base solide, et la méthode devient problématique : elle risque d'importer des superstitions et des théories désuètes, de ne pas rendre compte de ce qui sort de l'expérience quotidienne, de généraliser des usages idiosyncrasiques. Ainsi, le même verbe « expliquer » désigne tantôt le renvoi d'un phénomène naturel à des lois générales, tantôt celui d'un acte à des motifs particuliers : l'usage commun a fait croire à certains épistémologues qu'il existait un modèle unique de l'explication (voir « Individualisme et holisme, explication et compréhension, valeurs » pour la controverse).",
            },
            {
              titre: "Les concepts scientifiques",
              t: "Les concepts théoriques ne sortent pas de l'analyse du discours ordinaire : Wilfrid Sellars (*Empirisme et philosophie de l'esprit*, 1956) remarque que les trajectoires d'espace-temps de Minkowski ne se trouvent pas par analyse de ce que l'on dit des objets dans l'espace et le temps. Feyerabend (*Contre la méthode*, 1975) va plus loin : sans de constants **abus de langage**, il n'y aurait ni découverte ni progrès, car les mots doivent être distordus pour s'appliquer à des situations imprévues.",
            },
            {
              titre: "L'ignorance peut aider à découvrir",
              t: "Pour **découvrir**, la connaissance des rivales n'est pas nécessaire et peut gêner : Jean Eisenstaedt rapporte qu'Einstein devait oublier Fresnel et Lorentz, et que l'ignorance a du bon. Pour **démontrer**, elle est nécessaire : ignorer les rivales rend l'argument déficient. L'histoire de la théorie sert donc aussi la preuve, ce que ne disent pas Mach, Feyerabend ni Hempel, qui parlent de l'invention.",
            },
            {
              titre: "Découvrir et démontrer en mathématiques",
              t: "Démontrer les conjectures importe autant que les découvrir. Jacques Hadamard, dans son enquête sur l'invention mathématique (parue en anglais en 1945), décrit le rôle des images mentales dans l'invention ; il n'en dit pas pour autant comment on justifie ce qu'on a trouvé.",
            },
          ],
        },
        {
          b: "h",
          t: "La découverte n'est pas réductible à des règles",
        },
        {
          b: "p",
          t: "La démonstration dialectique **justifie** une position existante : elle ne décrit pas sa genèse et n'impose aucune logique de la découverte. Il importe peu que la position vienne du passé, de la méthode de Descartes, de nulle part, ou d'un sommeil digestif. Le critère sert à **hiérarchiser**, non à résoudre les problèmes. La logique est ici rétrospective et justificative (Toulmin, *Les usages de l'argumentation*, 1958) ; pour Lakatos, le mot « normatif » désigne des **lignes directrices pour évaluer** des solutions déjà données, non des règles pour les trouver : la méthodologie se distingue de l'heuristique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Hanson", t: "Norwood Russell Hanson (*Patterns of Discovery*, 1958) défend l'existence d'une **logique de la découverte** : on peut raisonner pour trouver une hypothèse, non seulement pour la juger." },
            { titre: "Feyerabend", t: "La recherche réussie n'obéit pas à des règles générales : c'est un art." },
            { titre: "Eisenstaedt, Thuillier", t: "La genèse de la relativité relève aussi de la psychologie, de la sociologie et de l'anthropologie culturelle : hasards, erreurs, intuitions, rêveries, convictions métaphysiques, origines socioculturelles." },
          ],
        },
        {
          b: "p",
          t: "Le critère de préférence n'a donc, dans une logique de la découverte, qu'une place réduite : engendrer des positions nouvelles par confrontation des anciennes. Recherche et justification peuvent même **diverger** : on peut accepter *B* comme la meilleure théorie existante et pourtant travailler avec une position inférieure *A*, parce qu'elle aidera à découvrir une théorie *C* meilleure que *B* (Watkins, *Science and Scepticism*, 1984). Il faut donc distinguer le **contexte de recherche** (où l'on peut miser sur le moins bon) du **contexte de preuve** (où l'on accepte le meilleur).",
        },
        {
          b: "rem",
          titre: "la logique des questions",
          t: "Panis laisse de côté des travaux compatibles mais relevant d'un autre problème : *The Logic of Discovery* de Scott Kleiner (1993), la logique **érotétique** ou logique des questions (Jaakko Hintikka ; Andrzej Wiśniewski, *The Posing of Questions*, 1995) et *Inquiry as Inquiry* de Hintikka (1999). Elle formalise les questions et les inférences qui conduisent d'une question à une autre. Le site n'a pas de chapitre sur l'interrogation : c'est un prolongement possible de la logique de la découverte.",
        },
        {
          b: "retenir",
          t: [
            "L'histoire interne (succession selon le critère) idéalise l'histoire externe (succession réelle) ; trois décalages possibles : ordre inversé, positions jamais confrontées, autre cours des apprentissages.",
            "Le critère n'est pas une loi de l'histoire : nécessité logique, non effective ; stagnations possibles, régression exclue dans le cas idéal.",
            "Le discours dialectique sert aussi l'interprétation de l'histoire (causes rationnelles ou non), l'heuristique (la critique engendre des positions) et l'historiographie reconstructive.",
            "Les usages ordinaires et l'ignorance de l'histoire peuvent aider à découvrir, non à démontrer ; la découverte n'est pas réductible à des règles ; recherche et preuve peuvent diverger (Watkins).",
          ],
        },
      ],
    },
    {
      id: "deduction",
      titre: "Dialectique et déduction : deux manières de prouver",
      blocs: [
        {
          b: "p",
          t: "Ce que la déduction apporte à la justification (expliciter, organiser, rendre traçable, axiomatiser, faciliter la critique) et pourquoi elle ne la fonde pas seule est exposé dans « Justifier une thèse : de la preuve à la démonstration dialectique ». On compare ici les deux procédures **terme à terme**, parce que c'est cette comparaison qui montre en quoi la démonstration dialectique n'est ni une déduction affaiblie, ni une simple rhétorique. Et l'on revient sur la pratique scientifique : presque personne ne se contente de déduire.",
        },
        {
          b: "h",
          t: "Six différences",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. L'unité logique", t: "L'unité de la déduction est le **terme** (logique des termes, syllogistique) ou la **proposition** (logique propositionnelle). Celle de la démonstration dialectique est la **position** : un ensemble cohérent de thèses, avec ses prétentions, ses problèmes et ses solutions." },
            { titre: "2. La valeur qui circule", t: "Une déduction valide **conserve** la valeur de ses prémisses : du vrai au vrai, de l'hypothétique à l'hypothétique, du certain au certain (progression « homogène »). La démonstration dialectique part de positions fausses ou insuffisantes et conclut qu'une d'entre elles est moins fausse ou moins insuffisante : elle va de l'incertain à une moindre incertitude (progression « évolutive »)." },
            { titre: "3. L'analytique et le synthétique", t: "Dans une déduction valide, la conclusion n'ajoute rien au contenu des prémisses : l'inférence est **analytique**. Dans la démonstration dialectique, le résultat (« telle position est meilleure ») n'est contenu dans aucune des positions de départ prises une à une : il est en ce sens **synthétique**. Mais Panis admet que la conclusion n'ajoute aucun contenu nouveau, seulement un classement : la synthèse est **comparative**, non informative." },
            { titre: "4. La forme", t: "La déduction est **formelle** : indifférente aux valeurs, elle peut se contenter de simples variables ou rester hypothétique. La démonstration dialectique est liée à son **code** (« meilleur » ou « non-meilleur ») et suppose une évaluation du contenu : en ce sens précis, elle n'est pas formelle, bien que son application soit universelle et que son contenu ne détermine pas ses principes." },
            { titre: "5. La fonction", t: "La déduction **organise** les propositions à l'intérieur de chaque position (analyse, explicitation de la structure). La démonstration dialectique **évalue et hiérarchise** les positions : elle ne produit aucun contenu nouveau, elle classe le contenu existant, déjà structuré par la reconstruction rationnelle synchronique. Déduire, c'est organiser l'intérieur d'une position ; comparer, c'est classer les positions entre elles." },
            { titre: "6. La nécessité", t: "On objecte que l'évaluation dialectique est moins objective, puisqu'elle suppose interprétation et sélection. Panis répond que **formellement**, le critère exprime autant de nécessité que les règles de déduction : si une position le satisfait, elle est nécessairement meilleure que les rivales connues. La part d'interprétation porte sur les **prémisses** (quels problèmes, quelles positions), non sur la règle. La déduction n'a pas le monopole de la nécessité." },
          ],
        },
        {
          b: "piege",
          titre: "une proposition vraie dans une position mauvaise",
          t: "Pour la déduction, la validité d'une conclusion suit la vérité des prémisses et la correction des règles. Pour la démonstration dialectique, ce sont des **positions** qui sont qualifiées. Une position peut contenir des propositions vraies et être mauvaise (un traité d'astrologie peut contenir des vérités astronomiques) ; elle peut contenir des erreurs et être la meilleure connue (une théorie physique avec des problèmes non résolus mais qui l'emporte sur toutes ses rivales). La validité d'une position vient de sa **comparaison favorable**, non de l'articulation de propositions toutes vraies.",
        },
        {
          b: "h",
          t: "Un code binaire, une justification graduelle",
        },
        {
          b: "p",
          t: "Le code de validité de la démonstration dialectique est **binaire** : « meilleur » ou « non-meilleur », que l'on traduit en « vérisimilitude » ou « non-vérisimilitude » plutôt qu'en « vrai ou faux » ou « probable ou improbable ». Le comparatif « a une plus grande vérisimilitude que » n'introduit pas de gradation : une position est ou n'est pas meilleure qu'une autre. Ce code est nécessaire à toute formalisation de la validité.",
        },
        {
          b: "piege",
          titre: "degrés de validité et degrés de justification",
          t: "Dire qu'une position est « d'autant plus valide qu'elle affronte plus de rivales » est un contresens. La **validité** est binaire (meilleure ou non) ; ce qui varie avec le nombre et la force des rivales affrontées, c'est la **justification**, c'est-à-dire l'assurance qu'on a de la validité. Une position peut être vraisemblable ou « vérisimilaire », mais jamais « à moitié meilleure ».",
        },
        {
          b: "h",
          t: "La déduction dans la pratique des chercheurs",
        },
        {
          b: "cartes",
          items: [
            { titre: "On ne l'abandonne jamais, on ne s'en contente jamais", t: "Peu de chercheurs se contentent de la déduction : ils ne violent pas ses règles, mais en ajoutent d'autres (comparer des théories, induire, prédire, abduire). La déduction devient un moment d'une démarche plus vaste, marginalisée dans des démarches plus complexes." },
            { titre: "La logique commande la méthodologie", t: "Le modèle logique choisi détermine en amont la méthodologie, et pas seulement la mise en forme d'arguments déjà trouvés : exiger la nécessité déductive exclut les arguments inductifs et abductifs et favorise l'analytique ; le modèle dialectique demande de **rechercher** les positions rivales et leurs problèmes. Du modèle de raisonnement découlent donc la nature des arguments et l'activité scientifique." },
            { titre: "La déduction gagne une fonction probatoire", t: "La cohérence interne d'une position est une prétention valable en tout domaine, mais elle n'est **ni suffisante** (une position cohérente peut être mal confrontée) **ni nécessaire** à l'acceptabilité rationnelle (une position avec contradictions peut rester la meilleure connue). La déduction acquiert, grâce à la dialectique, une fonction probatoire essentielle : elle permet d'établir qu'une position rencontre tel problème (une contradiction interne, une conséquence qui heurte un fait)." },
          ],
        },
        {
          b: "rem",
          titre: "contradiction locale et explosion",
          t: "Le point précédent est discutable pour la logique classique, où une contradiction rend tout dérivable. Il faut alors distinguer la **contradiction locale** (un défaut qu'on peut circonscrire) de la **déduction explosive** : voir la logique « Logiques paraconsistantes », chapitre « L'explosion et son refus ». Le critère de préférence n'a pas à déduire à partir de positions contradictoires : il les **compare**, et peut même constater que l'une d'elles, malgré ses contradictions, résout des problèmes que d'autres ne résolvent pas.",
        },
        {
          b: "h",
          t: "Exposé déductiviste, exposé heuristique",
        },
        {
          b: "def",
          titre: "style déductiviste, style heuristique",
          t: [
            "Lakatos oppose, dans l'annexe 2 de *Preuves et réfutations* (1976), le **style déductiviste** et le **style heuristique**. Le premier présente des définitions et des théorèmes tombés du ciel, arrache la définition à la preuve qui l'a engendrée et dissimule les contre-exemples. Le second montre le problème initial, les contre-exemples qui ont forcé à changer de définition, la logique de la découverte.",
            "Il oppose aussi le **style infaillibiliste** (ce qui est établi l'est pour toujours) et le **style faillibiliste** (tout reste révisable). L'exposé dialectique est de style heuristique et faillibiliste.",
          ],
        },
        {
          b: "p",
          t: "Panis en retient trois fonctions propres du discours dialectique, au-delà de la preuve : **reconstruire** la succession d'essais et d'erreurs qui mène à la position défendue ; **situer** chaque position par rapport aux autres (c'est une « carte » de la pensée) ; **délimiter** le contexte de validité et les possibilités de dépassement.",
        },
        {
          b: "h",
          t: "Deux objections à la déduction seule",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'âne de Buridan", t: "L'animal, assoiffé et affamé, est placé entre un seau d'eau et du foin ; la déduction pure ne peut rendre compte des décisions, puisque toutes les prémisses lui sont équivalentes : sans moyen de préférer, toute action serait a-rationnelle et l'agent resterait paralysé. Avec le critère de préférence appliqué aux prétentions pratiques (« le plus d'avantages », « le moins d'inconvénients »), on peut justifier un choix. L'histoire de l'exemple (qu'on ne trouve pas chez Buridan lui-même, mais déjà chez Aristote, *Du ciel*, II, 13, et dans la tradition islamique, avec les deux dattes de Ghazālī) est traitée dans « Nécessaire, possible, cause et Dieu comme Être nécessaire »." },
            { titre: "Gödel", t: "Certains concluent du théorème d'incomplétude que le vrai excéderait le démontrable, ou que l'échec de la déduction signifierait l'échec de tout formalisme. Panis y voit l'effet d'une réduction de « démonstration » à « déduction » (Girard ; Davy, préface à Blanché). Si la justification déborde la déduction, ces conséquences tombent. Il faut toutefois rester exact : l'énoncé de Gödel porte sur les systèmes formels récursivement axiomatisables, cohérents et assez riches en arithmétique ; il ne dit pas qu'il existerait des vérités « sans raison ». Voir « La déduction et ses limites (Gödel) » dans « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve »." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Six différences : unité (terme ou proposition contre position), valeur (homogène contre évolutive), inférence (analytique contre comparative), forme (indifférente aux valeurs contre liée au code), fonction (organiser contre classer), nécessité (conditionnelle dans les deux cas).",
            "Le code est binaire (meilleur ou non) ; seule la justification est graduelle.",
            "Les chercheurs ne se contentent jamais de déduire ; le modèle logique commande la méthodologie ; la cohérence n'est ni nécessaire ni suffisante.",
            "Un exposé déductiviste cache le tâtonnement ; un exposé dialectique le montre.",
          ],
        },
      ],
    },
    {
      id: "unite-limites",
      titre: "Unité des sciences, connaissance ordinaire, limites et auto-application",
      blocs: [
        {
          b: "h",
          t: "Une unité par la procédure de preuve",
        },
        {
          b: "def",
          titre: "validité universelle, application universelle",
          t: "La démonstration dialectique ne prétend ni établir des résultats **universellement valides**, ni être elle-même universellement valide : aucune procédure ne peut le garantir sous finitude. Elle prétend être **universellement applicable** à tous les champs d'argumentation connus : c'est une procédure **fondamentale** de preuve. La portée de la procédure ne se confond pas avec la validité de ses résultats. Cette universalité reste relative aux connaissances actuelles : on peut en découvrir une non-pertinence ou une extrapolation abusive.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Par l'objet", t: "Les sciences ne feraient qu'une parce qu'elles décrivent un même monde ou se réduisent à une même discipline (la physique, dans les projets réductionnistes)." },
            { titre: "Par les méthodes", t: "Les sciences ne feraient qu'une parce qu'elles suivent la même méthode (la démarche hypothético-déductive, pour Popper) ; le projet de « science unifiée » du Cercle de Vienne (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ») en est un cas." },
            { titre: "Par la procédure de preuve", t: "Les sciences ne feraient qu'une parce qu'elles justifient leurs positions par la même procédure : confronter des positions concurrentes. C'est la voie de Panis (voir aussi Ruytinx, *La problématique philosophique de l'unité de la science*, 1962, pour l'histoire du problème)." },
          ],
        },
        {
          b: "p",
          t: "Cette troisième voie ne relève ni de l'épistémologie seule ni d'une discipline particulière. Panis la classe parmi les procédures **logiques** : son champ d'application est aussi large que celui de la déduction (les disciplines scientifiques comme les raisonnements quotidiens), alors que l'épistémologie, au sens français du mot (Lalande, *Vocabulaire technique et critique de la philosophie*, 1926), étudie les principes, hypothèses et résultats des sciences pour en déterminer l'origine logique, la valeur et la portée objective. Il distingue aussi ce sens de celui de l'anglais *epistemology*, qui désigne la théorie de la connaissance (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants », section sur le mot).",
        },
        {
          b: "h",
          t: "Pas de rupture entre science et connaissance ordinaire",
        },
        {
          b: "p",
          t: "Il n'y a pas, selon Panis, de **rupture de nature** entre la connaissance scientifique et la connaissance ordinaire : la dialectique est pratiquée dans les deux. La science prolonge la démarche quotidienne en la rendant plus rigoureuse et plus étendue. Elle se distingue de l'opinion par **degré** (le nombre et la force des positions concurrentes examinées), non par essence.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Pas d'homogénéisation", t: "Chaque discipline garde son vocabulaire et ses procédures de recherche. L'unité porte sur la **forme générale** de l'argumentation (la comparaison de positions), non sur le contenu des arguments, propre à chaque champ. La dialectique est abstraite mais ne contraint pas à l'abstraction ; elle n'implique pas la négation de la diversité des théories ou des « jeux de langage »." },
            { titre: "L'objection de Feyerabend", t: "Imposer une façon universelle de trouver la vérité conduit, écrit Feyerabend (*Adieu la raison*, 1987), à des désastres sociaux et à des formalismes vides. Panis répond que l'unité qu'il défend n'est pas une méthode d'investigation ni un contenu, mais une procédure de comparaison." },
            { titre: "Des différences de difficulté", t: "Certaines prétentions des sciences humaines ou normatives sont plus difficiles à satisfaire : tester « tous les hommes agissent dans leur propre intérêt » est plus dur que mesurer « la vitesse de la lumière est d'environ 300 000 km/s » (soit 3 × 10⁸ m/s ; le texte de Panis écrit par erreur 300 000 m/s). Les sciences dites dures peuvent donc être mieux fondées, tout en restant faillibles. Cette différence de degré est compatible avec une procédure de preuve commune." },
          ],
        },
        {
          b: "piege",
          titre: "unité n'est pas scientisme",
          t: "Extrapoler la déduction hors des sciences formelles (philosophie, critique littéraire, historiographie) conduit à rejeter des raisonnements parfaitement valides dans leur domaine (Toulmin). L'échec porte sur le **choix de la procédure**, non sur l'idée d'extrapoler. Hayek nomme **scientisme** l'imitation servile de la méthode et du langage de la science (*Scientisme et sciences sociales*) ; Popper, dans *Misère de l'historicisme*, le définit comme l'imitation de ce qu'on prend à tort pour la méthode scientifique. Panis s'oppose à Popper sur un point : la déduction n'est pas le seul dénominateur commun de la science. La procédure comparative, elle, ne dicte à aucune discipline sa méthode d'investigation. Voir « Science et philosophie : querelle, autonomisation, apports » pour le scientisme.",
        },
        {
          b: "ex",
          titre: "deux théories compatibles avec une troisième ne sont pas à égalité",
          t: "Panis donne, sans la détailler, l'illustration suivante : une théorie créationniste et la théorie de l'évolution ne contredisent ni l'une ni l'autre la tectonique des plaques, et pourtant elles ne sont pas équivalentes pour le critère de préférence. La compatibilité avec une troisième théorie ne met pas deux rivales sur le même plan : on les compare par leurs problèmes et leurs solutions. Voilà comment la dialectique évite l'écueil relativiste, sans fermer la discussion par avance.",
        },
        {
          b: "h",
          t: "Une critique interne, qui n'impose aucun contenu",
        },
        {
          b: "p",
          t: "Le critère de préférence ne fait référence à **aucun contenu déterminé** : c'est une **critique interne** au sens large, qui part des prétentions de la position examinée. Il s'applique à des contenus hétérogènes sans idéal commun : la médecine occidentale et la médecine chinoise, ou le droit musulman et le droit romain, jugés non à l'aune l'un de l'autre, mais d'après les problèmes que chacun rencontre selon ses propres prétentions. Le développement est dit **immanent** : on n'évalue pas un système à partir d'un autre.",
        },
        {
          b: "rem",
          titre: "ce que la méthode apporte à la théologie islamique",
          t: [
            "La théologie islamique pratique depuis longtemps une critique de ce genre. La dialectique classique distingue la preuve qui établit (*taḥqīq*) de l'argument qui enferme l'adversaire dans ses propres principes (*ilzām*) ; l'inférence par **examen et partition** (*sabr wa-taqsīm*) élimine, parmi les causes possibles d'une qualification, celles qui ne conviennent pas, et retient ce qui reste, ce qui suppose, comme le notait la preuve par élimination de Durkheim, que l'énumération soit exhaustive. Fakhr al-Dīn al-Rāzī est connu pour exposer longuement les arguments de ses adversaires avant d'y répondre.",
            "Le Coran lui-même fait de la discussion un art réglé par l'excellence : « et discute avec eux de la manière la meilleure » (16:125). La tradition en a tiré les règles de l'*ādāb al-baḥth wa-l-munāẓara* (voir « Débattre : l'art de la controverse » dans la logique « Argumentation formelle »). La méthode comparative n'oblige pas le théologien à renoncer à la certitude qu'il attribue à la Révélation : elle porte sur la **justification rationnelle** de ses thèses face à leurs rivales et sur la manière de présenter celles-ci avec justice (voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » dans le domaine « Théorie de la connaissance »).",
          ],
        },
        {
          b: "h",
          t: "Limites et auto-application",
        },
        {
          b: "p",
          t: "La méthode s'applique à elle-même : on dégage ses insuffisances, on vérifie si d'autres positions les comblent. Panis consacre à cet exercice la fin de son ouvrage ; les limites générales du critère (aucune hiérarchie entre prétentions, pas de mesure des problèmes) sont exposées dans « Justifier une thèse : de la preuve à la démonstration dialectique ». Trois limites concernent plus particulièrement les sciences.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le choix des rivales est un point faible", t: "Une démonstration dialectique ne peut inclure **toutes** les positions concurrentes connues : elle doit les sélectionner. Une rivale omise peut renverser le résultat. La démonstration est donc, à strictement parler, le plus souvent **incomplète**." },
            { titre: "Une part de subjectivité", t: "La méthodologie ne supprime pas la subjectivité dans l'interprétation et la sélection des positions : des individus peuvent, à critère et informations identiques, obtenir des résultats différents. C'est une **procédure** de preuve (appliquée par un agent faillible), non un **algorithme** (exécuté mécaniquement)." },
            { titre: "Un art de penser", t: "Le critère est **algorithmisable** : à problèmes donnés et finis, on peut le traduire en fonctions récursives et en programmes. La méthode, elle, ne l'est pas : trouver, comprendre et sélectionner les positions exige des compétences herméneutiques non formalisées (Gadamer, « Herméneutique classique et philosophique », 1968). Une machine ne l'imite qu'approximativement : la démonstration dialectique est un **art de penser dans un contexte de finitude**." },
          ],
        },
        {
          b: "p",
          t: "Panis n'a établi, dit-il, ni une méthode définitive d'explicitation des prétentions, ni un système exhaustif : de nouvelles prétentions, de nouvelles procédures de preuve pourraient corriger la démonstration dialectique. C'est un **programme ouvert de recherche**. Il note aussi une particularité d'exposition : puisqu'elle est fondée par elle-même (voir la section sur l'auto-validation dans « Justifier une thèse : de la preuve à la démonstration dialectique »), ses aspects ne se comprennent qu'au terme de l'argumentation (l'essentiel du travail consacré à évaluer des positions concurrentes ne s'explique qu'après la reformulation de la validité en vérisimilitude). L'ordre d'exposition d'un argument circulaire est donc **rétrospectif**.",
        },
        {
          b: "ex",
          titre: "le critère est calculable, la méthode ne l'est pas",
          t: "Soit trois positions : *A* rencontre les problèmes *a*1 et *a*2, *B* rencontre *b*1, *C* rencontre *c*1. *B* résout *a*1 ; *C* résout *a*2 et *b*1 ; *A* ne résout rien des autres. Alors *B* ≻ *A* (il résout *a*1, et *A* ne résout pas *b*1), *C* ≻ *A* (il résout *a*2, et *A* ne résout pas *c*1), *C* ≻ *B* (il résout *b*1, et *B* ne résout pas *c*1). Un programme calcule cela en quelques lignes. Mais **trouver** les positions *A*, *B*, *C*, y voir des problèmes, et décider que *B* « résout » *a*1 plutôt que de l'ignorer : voilà ce qu'aucun programme ne fait seul.",
        },
        {
          b: "histoire",
          titre: "des œuvres fondatrices pour la suite",
          t: "Popper, *La logique de la découverte scientifique* (1934) pour la falsification et *Conjectures et réfutations* (1963) pour la vérisimilitude ; Kuhn, *La structure des révolutions scientifiques* (1962) pour les paradigmes ; Lakatos, *Preuves et réfutations* (1976) et *Histoire et méthodologie des sciences* (1994) pour les programmes de recherche ; Feyerabend, *Contre la méthode* (1975) et *Adieu la raison* (1987) pour la critique de toute méthode unique ; Laudan, *Progress and Its Problems* (1977) ; Niiniluoto, *Truthlikeness* (1987) pour la vérisimilitude ; Miller et Tichý (1974, 1976) pour l'inadéquation de la définition de Popper ; Hempel, Goodman (*Faits, fictions et prédictions*, 1954), Duhem (*La théorie physique*, 1906), Habermas (*Après Marx*), Apel et Gadamer (*Vérité et méthode*) pour la reconstruction et l'herméneutique.",
        },
        {
          b: "retenir",
          t: [
            "La démonstration dialectique est universellement applicable, non universellement valide ; l'unité des sciences se fonde sur la procédure de preuve, non sur l'objet ni sur la méthode d'investigation.",
            "Il n'y a pas de rupture de nature entre connaissance ordinaire et connaissance scientifique : la différence est de degré (nombre et force des rivales) ; chaque discipline garde ses procédures.",
            "Le critère est une critique interne : il compare des positions d'après leurs propres prétentions, sans idéal commun ni contenu imposé.",
            "Limites propres : sélection des rivales, subjectivité de l'interprétation, art de penser non algorithmisable ; la méthode s'applique à elle-même, et reste un programme ouvert.",
          ],
        },
      ],
    },
  ],
  exercices: [
    vf("e1", 1, ["probleme"], "Le problème de la justification générale consiste à fonder des propositions générales à partir d'une connaissance limitée.", true, "C'est la formulation de Panis. Il prend la forme de l'induction en sciences empiriques, des limites de la complétude en sciences formelles depuis Gödel, et du diagnostic en médecine."),
    qcm("e2", 1, ["probleme"], "Quelle est la solution de Popper au problème de l'induction ?", [
      o("La falsification : une théorie vaut tant qu'elle n'est pas contredite par les contre-exemples qu'elle désigne, dans la méthode des conjectures et réfutations.", "C'est sa réponse : on ne justifie pas l'induction, on propose des conjectures et on cherche à les réfuter.", true),
      o("Multiplier les observations favorables jusqu'à obtenir la certitude.", "C'est la position de l'inductivisme naïf, que Popper rejette."),
      o("Reconnaître que la croyance en la régularité repose sur l'habitude.", "C'est la réponse de Hume, non celle de Popper."),
      o("Calculer la probabilité de chaque loi à partir des observations.", "Popper refuse que la corroboration soit une probabilité : elle est un compte rendu des épreuves passées."),
    ]),
    vf("e3", 1, ["verisimilitude"], "Le contenu de vérité d'une théorie est l'ensemble de ses conséquences vraies.", true, "Le contenu de fausseté est l'ensemble de ses conséquences fausses ; une théorie est vraie si et seulement si son contenu de fausseté est vide."),
    vf("e4", 1, ["progres"], "Pour Panis, le mot « progrès » s'applique à toute évolution, y compris à celle d'une maladie qui s'aggrave.", false, "Le progrès est une évolution vers un état meilleur : le mot exclut la dégradation. C'est un concept normatif."),
    vf("e5", 1, ["recension"], "Selon Panis, recenser les positions concurrentes est un devoir méthodologique, et non un simple profit facultatif.", true, "Feyerabend juge l'étude d'idées étrangères profitable mais non exigée ; Panis la juge exigée, puisque la justification est comparative."),
    {
      id: "e6", niveau: 2, notions: ["probleme"], type: "validite",
      premisses: ["p → q", "q"], conclusion: "p",
      consigne: "Un médecin raisonne ainsi : si le patient est allergique (p), il a une éruption (q) ; il a une éruption ; donc il est allergique. Ce raisonnement, lu comme une déduction, est-il valide ?",
      explication: "C'est l'affirmation du conséquent. Contre-modèle : p faux et q vrai (une éruption due à une autre cause). Le raisonnement médical ne peut donc pas être justifié comme une déduction.",
    },
    qcm("e7", 2, ["generalisation"], "Quel argument Panis emprunte-t-il à Toulmin pour répondre à l'objection d'autoritarisme de la méthode ?", [
      o("L'analogie du droit : des arguments propres à chaque affaire, mais un cadre procédural commun qui garantit l'impartialité.", "C'est l'argument : par analogie, la justification en général demande une procédure générale qui encadre les solutions disciplinaires.", true),
      o("L'autorité des grands auteurs de chaque discipline.", "Panis critique au contraire l'appel à l'autorité."),
      o("La complétude de l'axiomatique de la logique classique.", "Gödel interdit de compter sur une complétude garantie, et l'argument n'a rien à voir avec la complétude."),
      o("Le consensus des communautés scientifiques.", "La reconnaissance par la communauté est nécessaire mais non suffisante, et ce n'est pas l'argument de Toulmin."),
    ]),
    qcm("e8", 2, ["verisimilitude"], "Selon la définition qualitative de Popper, quand une théorie T2 est-elle plus proche de la vérité qu'une théorie T1 ?", [
      o("Quand son contenu de vérité contient celui de T1, son contenu de fausseté est contenu dans celui de T1, et l'une des deux inclusions au moins est stricte.", "C'est la définition de Popper : plus d'énoncés vrais sans plus d'énoncés faux, ou autant de vrais mais moins de faux.", true),
      o("Quand T2 est plus probable que T1.", "La vérisimilitude n'est pas la probabilité : une théorie très informative est peu probable et peut être très proche de la vérité."),
      o("Quand T2 a plus de conséquences que T1, vraies ou fausses.", "Compter des conséquences fausses de plus éloignerait de la vérité, non l'en rapprocherait."),
      o("Quand T2 n'a aucune conséquence fausse.", "C'est la définition d'une théorie vraie, non d'une théorie plus proche de la vérité."),
    ]),
    vf("e9", 2, ["formules-popper"], "Si deux théories rivales échouent toutes deux à expliquer la même anomalie, cette anomalie ne permet pas de préférer l'une à l'autre.", true, "Un problème partagé ne joue aucun rôle dans la comparaison : Einstein est meilleure que Newton sans expliquer l'anomalie commune des sondes Pioneer (jusqu'à son explication thermique)."),
    qcm("e10", 2, ["kuhn-lakatos"], "Laquelle de ces conditions ne fait PAS partie des trois conditions du falsificationnisme sophistiqué de Lakatos ?", [
      o("La nouvelle théorie T' est plus simple que T.", "La simplicité n'est pas l'une des trois conditions de Lakatos.", true),
      o("T' a un supplément de contenu empirique par rapport à T.", "C'est la première condition : T' prédit des faits inédits, improbables ou interdits à la lumière de T."),
      o("T' explique le succès antérieur de T.", "C'est la deuxième condition : le contenu non réfuté de T se retrouve dans T'."),
      o("Une partie du contenu supplémentaire de T' est corroborée.", "C'est la troisième condition."),
    ]),
    vf("e11", 2, ["correspondance"], "Le principe de correspondance demande que la nouvelle théorie retrouve, au premier ordre d'approximation, les résultats de l'ancienne dans le domaine où ils étaient corrects.", true, "Par exemple, la relativité restreinte doit retrouver la mécanique de Galilée aux faibles vitesses."),
    qcm("e12", 2, ["progres"], "Selon Panis, le progrès issu du critère de préférence est :", [
      o("Continu mais non cumulatif : il conserve l'apport reconstruit des positions antérieures, mais peut reposer sur d'autres fondements ; on accumule des problèmes résolus.", "C'est sa thèse : la meilleure position résout au moins un problème de plus et peut avoir davantage de problèmes au total.", true),
      o("Cumulatif : l'ancienne théorie se déduit toujours de la nouvelle.", "C'est le modèle cumulatif, qui ne vaut qu'à l'intérieur d'un programme de recherche."),
      o("Purement révolutionnaire : rupture complète avec les positions antérieures.", "Le critère exige de reprendre ce qui avait été résolu et qu'aucun problème nouveau n'a contesté : il n'est pas purement révolutionnaire."),
      o("Orienté vers une fin unique et connue : la vérité absolue.", "« Meilleur » est un comparatif : il n'y a pas de télos global, seulement des fins locales."),
    ]),
    qcm("e13", 2, ["recension"], "Laquelle de ces zones ne fait PAS partie des trois zones de recension de la démonstration dialectique ?", [
      o("Seulement les positions qui confirment la thèse défendue.", "Recenser, c'est justement prendre en compte les rivales, y compris les plus menaçantes ; ne garder que ce qui confirme est la marque d'une pseudo-science.", true),
      o("Les débats actuels de la discipline.", "C'est la première zone (pour la gravité : physique quantique, relativité générale, cordes)."),
      o("Les autres disciplines qui traitent du même sujet.", "C'est la deuxième zone : elle justifie la coopération entre sciences."),
      o("Les théories anciennes qui peuvent résoudre des problèmes des récentes.", "C'est la troisième zone (Leibniz, la physique du mouvement d'Aristote)."),
    ]),
    vf("e14", 2, ["interne-externe"], "Pour Lakatos, l'histoire interne est la reconstruction rationnelle de la succession des théories ; l'histoire externe est celle des facteurs contingents qui expliquent le reste.", true, "C'est la distinction que Panis reprend : l'histoire interne est la succession selon le critère de préférence, l'histoire externe est la succession réelle."),
    vf("e15", 2, ["deduction"], "L'unité logique de la déduction et celle de la démonstration dialectique sont les mêmes : la proposition.", false, "L'unité de la déduction est le terme ou la proposition ; celle de la démonstration dialectique est la position, ensemble cohérent de thèses avec ses prétentions, ses problèmes et ses solutions."),
    qcm("e16", 3, ["generalisation"], "Toulmin remarque que, si l'on érige les critères d'analyticité des mathématiques en critères universels, on relègue l'historiographie ou la philosophie au rang de « pseudo-sciences ». Quel danger de la généralisation a posteriori cela illustre-t-il ?", [
      o("L'exclusion de procédures légitimes dans leur domaine, qui appauvrit les méthodes.", "C'est le second danger relevé par Panis : une norme universelle mal choisie déclasse des procédures valides.", true),
      o("L'extrapolation de la solution d'un domaine à un domaine inadapté.", "C'est l'autre danger, illustré par les critiques de la méthode de Popper en économie."),
      o("La régression à l'infini des raisons.", "Elle relève du trilemme d'Agrippa, non de la généralisation d'une méthode."),
      o("L'autoritarisme de la logique sur les mathématiques.", "Ce n'est pas le danger décrit : la critique de Toulmin porte sur le déclassement de disciplines non mathématiques."),
    ]),
    {
      id: "e17", niveau: 3, notions: ["verisimilitude"], type: "validite",
      premisses: ["p ∧ q ∧ ¬r"], conclusion: "p",
      consigne: "Soit la théorie B = $p ∧ q ∧ ¬r$. La proposition $p$ (vraie dans le monde où $p$, $q$, $r$ sont vrais) est-elle une conséquence logique de B, c'est-à-dire appartient-elle au contenu de vérité de B ?",
      explication: "Oui : de $p ∧ q ∧ ¬r$ on déduit $p$ (élimination de la conjonction). Elle appartient donc au contenu de vérité de B, et n'appartient pas à celui de A = $¬p ∧ ¬q ∧ ¬r$.",
    },
    {
      id: "e18", niveau: 3, notions: ["miller-tichy"], type: "validite",
      premisses: ["¬p ∧ ¬q ∧ ¬r"], conclusion: "p ∧ ¬r",
      consigne: "Soit A = $¬p ∧ ¬q ∧ ¬r$. La proposition $p ∧ ¬r$ est fausse dans le monde réel où $p$, $q$ et $r$ sont vrais, et c'est une conséquence de B = $p ∧ q ∧ ¬r$. Est-ce aussi une conséquence de A ?",
      explication: "Non : A affirme $¬p$, donc elle ne permet pas de déduire $p ∧ ¬r$. Le contenu de fausseté de B n'est donc pas inclus dans celui de A, et B n'est pas plus proche de la vérité que A au sens de Popper.",
    },
    {
      id: "e19", niveau: 3, notions: ["miller-tichy"], type: "validite",
      premisses: ["p ∧ q ∧ ¬r"], conclusion: "¬p ∨ r",
      consigne: "La proposition $¬p ∨ r$ est vraie dans le monde réel où $p$, $q$ et $r$ sont vrais, et c'est une conséquence de A = $¬p ∧ ¬q ∧ ¬r$. Est-ce aussi une conséquence de B = $p ∧ q ∧ ¬r$ ?",
      explication: "Non : B implique $p ∧ ¬r$, qui rend $¬p ∨ r$ fausse. B perd donc une conséquence vraie de A : le contenu de vérité de A n'est pas inclus dans celui de B.",
    },
    qcm("e20", 3, ["formules-popper"], "L'exemple de Kepler et de Newton (la position d'une planète prédite à partir de ses seules positions antérieures, sans masses) met en défaut quelle partie de la formule n° 3 de Popper ?", [
      o("La partie (a) : « à toute question à laquelle la théorie moins bonne répond, la meilleure répond au moins aussi précisément ».", "Newton, meilleure, ne répond pas dans ces termes à une question à laquelle Kepler répond : la condition (a) est violée.", true),
      o("La partie (b) : « il existe des questions auxquelles la meilleure répond et pas l'autre ».", "Newton répond à des questions que Kepler ne traite pas : (b) est satisfaite."),
      o("Les deux parties à la fois.", "Seule la première est mise en défaut."),
      o("Aucune : l'exemple confirme la formule.", "C'est précisément un contre-exemple, reconnu par Popper (Miller, Grünbaum)."),
    ]),
    vf("e21", 3, ["kuhn-lakatos"], "Pour Lakatos et ses successeurs, un fait n'est « inédit » que s'il a été découvert après la formulation de la théorie.", false, "La nouveauté n'est pas chronologique : un fait connu mais non prévu par la théorie rivale (le périhélie de Mercure) peut compter ; Zahar et Worrall parlent de nouveauté d'usage."),
    qcm("e22", 3, ["correspondance"], "Dans quel sens Panis dit-il qu'Einstein « inclut » Newton ?", [
      o("Einstein reproduit les prévisions justes de Newton avec d'autres principes : il inclut des solutions de problèmes, non les propositions.", "C'est l'inclusion reconstruite : « traiter à nouveau avec ses propres moyens », ce qui n'est pas déduire.", true),
      o("Les axiomes de Newton sont des théorèmes de la relativité générale.", "La relativité générale rejette le postulat d'un espace uniformément plat : les propositions de Newton ne sont pas toutes déductibles."),
      o("Einstein reprend les propositions de Newton sans les modifier.", "Il les reformule avec d'autres principes."),
      o("Einstein et Newton ont exactement le même contenu.", "La relativité générale résout des problèmes que Newton ne résout pas."),
    ]),
    qcm("e23", 3, ["progres"], "Que montre l'exemple de Vasari et de Giotto, d'après Feyerabend ?", [
      o("Qu'un même passage est un progrès ou une régression selon les prétentions retenues : le progrès est relatif à un but.", "Vasari loue la perspective, signe de progrès pour qui veut reproduire les impressions optiques ; pour qui veut transmettre l'éminence spirituelle, c'est un obstacle.", true),
      o("Que la peinture n'a fait aucun progrès.", "L'exemple montre la relativité du jugement de progrès, non son absence."),
      o("Que le progrès en art est toujours cumulatif.", "Rien dans l'exemple ne l'indique."),
      o("Que la perspective est la seule technique rationnelle.", "Au contraire, l'art chrétien primitif manque de perspective par dessein."),
    ]),
    qcm("e24", 3, ["reconstruction"], "Qu'est-ce qu'une reconstruction rationnelle synchronique d'une position ?", [
      o("La transposition de ses éléments vers un ordre idéal (déductif), sans faire intervenir le temps.", "« Rationnelle » parce que l'ordre visé est idéal ; « synchronique » parce que le temps n'intervient pas.", true),
      o("Le récit de la succession réelle des théories dans l'histoire.", "Ce serait une reconstruction historique, diachronique."),
      o("Le simple rassemblement d'éléments épars, sans les améliorer.", "C'est la reconstruction factuelle."),
      o("Le choix de la théorie la plus célèbre d'une discipline.", "La notoriété n'est pas un critère de reconstruction."),
    ]),
    qcm("e25", 3, ["pratique"], "Durkheim conclut dans *Le suicide* que « par élimination, la tendance doit dépendre de causes sociales ». À quelle condition une telle preuve par élimination est-elle valable ?", [
      o("Que l'énumération des causes rivales soit exhaustive.", "Si une cause possible a été omise, l'élimination des autres ne prouve rien : le choix des rivales est un point faible de la méthode.", true),
      o("Que les statistiques soient anciennes.", "L'ancienneté des données n'a pas de rapport avec la validité de l'élimination."),
      o("Que la cause retenue soit la plus simple.", "La simplicité n'est pas la condition d'une preuve par élimination."),
      o("Que la communauté scientifique l'accepte à l'unanimité.", "La reconnaissance est nécessaire mais non suffisante, et ne définit pas la condition logique."),
    ]),
    qcm("e26", 3, ["decouverte"], "D'après Watkins, que peut faire un chercheur quand la recherche et la justification divergent ?", [
      o("Accepter B comme la meilleure théorie existante tout en travaillant avec une position inférieure A, parce qu'elle l'aidera à découvrir une théorie C meilleure que B.", "C'est la distinction entre contexte de recherche (où l'on peut miser sur le moins bon) et contexte de preuve (où l'on accepte le meilleur).", true),
      o("Rejeter A dès que B est meilleure.", "Rien n'oblige à abandonner A dans la recherche."),
      o("Suspendre toute acceptation tant que C n'est pas trouvée.", "On accepte B comme la meilleure connue."),
      o("Démontrer que A est vraie avant de l'utiliser.", "On travaille avec A sans la tenir pour vraie."),
    ]),
    qcm("e27", 3, ["deduction"], "Laquelle de ces affirmations est un contresens selon Panis ?", [
      o("Une position est d'autant plus valide qu'elle affronte plus de rivales.", "La validité est binaire (meilleure ou non) ; seule la justification varie avec le nombre et la force des rivales.", true),
      o("La validité d'une position est binaire : elle est meilleure que ses rivales, ou non.", "C'est le code binaire de la démonstration dialectique."),
      o("Une position est mieux justifiée quand elle affronte plus de rivales fortes.", "C'est correct : la justification est graduelle."),
      o("Une position peut être meilleure et fausse.", "C'est correct : valide n'est pas vrai."),
    ]),
    qcm("e28", 3, ["unite"], "Comment Panis fonde-t-il l'unité des sciences ?", [
      o("Par une procédure de preuve commune : la comparaison de positions concurrentes.", "Il distingue trois fondements possibles (objet, méthodes, procédure de preuve) et retient le troisième.", true),
      o("Par un même objet d'étude : le monde physique.", "C'est une autre voie (celle des projets réductionnistes), que Panis ne retient pas."),
      o("Par une méthode d'investigation unique : la démarche hypothético-déductive.", "Il s'oppose à Popper : la déduction n'est pas le seul dénominateur commun de la science."),
      o("Par la réduction de toutes les sciences à la physique.", "Ce serait une unité par l'objet, étrangère à la procédure comparative."),
    ]),
    qcm("e29", 4, ["miller-tichy"], "Que dit exactement le théorème de Miller et de Tichý (1974) ?", [
      o("Si une théorie B est fausse, elle n'est pas plus proche de la vérité qu'une autre théorie au sens de la définition de Popper par les contenus de vérité et de fausseté.", "C'est l'énoncé : seule une théorie vraie pourrait être plus proche de la vérité que ses rivales selon cette définition.", true),
      o("Aucune théorie, vraie ou fausse, n'est plus proche de la vérité qu'une autre.", "Le théorème ne concerne que les théories fausses : une théorie vraie peut être plus proche de la vérité qu'une théorie fausse."),
      o("Les théories fausses n'ont aucune conséquence vraie.", "Elles en ont : c'est ce qui rend la comparaison tentante."),
      o("Une théorie plus probable est toujours plus proche de la vérité.", "Cela n'a pas de rapport : la probabilité et la vérisimilitude s'opposent même souvent (une théorie très informative est peu probable)."),
    ]),
    qcm("e30", 4, ["formules-popper"], "Selon la reformulation de Panis des formules de Popper, à quelle condition B est-elle meilleure que A ?", [
      o("À toute question jugée pertinente par B et à laquelle A répond, B répond au moins aussi précisément ; et il existe des questions pertinentes auxquelles B répond et A non.", "C'est la reformulation retenue : elle revient à dire qu'au moins un problème de A est résolu par B et qu'aucun problème de B n'est résolu par A.", true),
      o("B répond à toutes les questions auxquelles A répond, pertinentes ou non.", "C'est la partie (a) de la formule n° 3, mise en défaut par l'exemple de Kepler et de Newton."),
      o("B a plus de conséquences vraies et pas plus de conséquences fausses que A.", "C'est la définition qualitative de la vérisimilitude, réfutée par Miller et Tichý."),
      o("B n'a aucun problème.", "La meilleure position peut avoir des problèmes, et même davantage que ses rivales."),
    ]),
    qcm("e31", 4, ["kuhn-lakatos"], "En justifiant ses reconstructions rationnelles par le jugement de valeur de base de l'élite scientifique, Lakatos introduit, selon Panis, un critère absent de sa formule. Lequel ?", [
      o("Un critère de reconnaissance intersubjective, par la communauté scientifique.", "Pour savoir que les évolutions retenues sont des progrès, il ne peut invoquer son critère : il invoque l'élite ; la reconnaissance est nécessaire mais non suffisante.", true),
      o("Un critère de simplicité des théories.", "La simplicité n'est pas en cause dans cet argument."),
      o("Un critère de vérité absolue.", "Lakatos ne prétend pas atteindre la vérité absolue."),
      o("Un critère de probabilité bayésienne.", "Lakatos n'y a pas recours dans cet argument."),
    ]),
    vf("e32", 4, ["correspondance"], "Si une théorie meilleure n'est pas déductible de la précédente (incommensurable au sens de « non déductible »), le critère de préférence ne peut pas les comparer.", false, "Le critère compare des problèmes et leurs solutions, non des propositions déduites les unes des autres : des théories non déductibles l'une de l'autre peuvent être comparées."),
    vf("e33", 4, ["reconstruction"], "Pour Popper, une théorie, une fois formulée, existe en soi (monde 3) : un autre que son auteur peut la comprendre mieux que lui ou la corriger.", true, "Exemples de Panis : Einstein a mal compris la portée de sa covariance générale (Kretschmann l'a corrigé) et n'a pas prévu les trous noirs."),
    vf("e34", 4, ["pratique"], "Pour Panis, un résultat d'« équivalence » entre deux positions est sans valeur, puisqu'il ne départage rien.", false, "En 1632, les meilleurs arguments de Galilée n'établissent au mieux qu'une équivalence entre Ptolémée et Copernic : cela rompt déjà avec la domination d'un seul système (Watkins : les matchs nuls du cricket)."),
    vf("e35", 4, ["interne-externe"], "Selon Panis, le critère de préférence décrit l'évolution réelle de la science et en prédit les étapes.", false, "Le critère n'est pas une loi de l'histoire : il implique une suite logiquement nécessaire de niveaux d'apprentissage, non une suite effectivement nécessaire ; il peut seulement indiquer l'évolution rationnelle."),
    vf("e36", 4, ["decouverte"], "Pour Panis, ignorer les théories rivales peut aider à découvrir, mais rend la démonstration déficiente.", true, "Eisenstaedt rapporte qu'Einstein devait oublier Fresnel et Lorentz : l'ignorance a du bon pour découvrir. Pour démontrer, la comparaison aux rivales est nécessaire."),
    vf("e37", 4, ["unite"], "Pour Panis, la démonstration dialectique est universellement valide : ses résultats valent pour tout être rationnel, en tout temps.", false, "Elle prétend seulement être universellement applicable à tous les champs d'argumentation connus ; sous finitude, aucune procédure ne garantit la validité universelle de ses résultats."),
    qcm("e38", 4, ["limites"], "Pourquoi Panis dit-il que la démonstration dialectique est une procédure et non un algorithme ?", [
      o("Le critère peut se programmer à problèmes donnés et finis, mais trouver, comprendre et sélectionner les positions est une pratique humaine faillible.", "C'est la distinction entre le critère (algorithmisable) et la méthode (un art de penser).", true),
      o("Parce que le critère est contradictoire.", "Le critère n'a rien de contradictoire."),
      o("Parce que le critère ne s'applique à aucune science.", "Il s'applique, selon Panis, à tous les champs d'argumentation connus."),
      o("Parce qu'il suffit de compter les problèmes de chaque position.", "Au contraire, compter les problèmes est insuffisant (voir « Justifier une thèse : de la preuve à la démonstration dialectique »)."),
    ]),
    qcm("e39", 5, ["miller-tichy"], "Dans le cas 2 de la preuve de Miller et de Tichý (les contenus de vérité sont égaux, et il existe une conséquence fausse f de A que B n'a pas), h est une conséquence fausse de B. Quelle phrase est une conséquence vraie de A, mais pas de B ?", [
      o("f ∨ ¬h", "Elle est vraie (¬h est vrai) ; A la déduit de f ; si B la déduisait, comme B a h, elle déduirait f, ce qu'elle ne fait pas.", true),
      o("f ∨ h", "Elle est fausse (f et h sont faux) : elle n'appartient pas au contenu de vérité."),
      o("f ∧ ¬h", "Elle est fausse (f est faux) : elle n'appartient pas au contenu de vérité."),
      o("¬f ∨ h", "Elle est vraie, mais rien n'assure que A la déduise : A a f, ce qui ne donne pas ¬f ∨ h."),
    ]),
    nb("e40", 5, ["limites"], "Trois positions : A rencontre le problème a, B rencontre b, C rencontre c. B résout a ; C résout a et b ; A résout c. Combien de couples (X, Y) satisfont « X est meilleure que Y » selon le critère de préférence ?", 2, "B ≻ A (B résout a, et A ne résout pas b) et C ≻ B (C résout b, et B ne résout pas c). Mais C ≻ A échoue : A résout c, un problème de C. A ≻ C échoue aussi (C résout a). Il y a donc 2 couples, et la relation n'est pas transitive."),
  ],
};
