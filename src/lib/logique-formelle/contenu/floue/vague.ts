import type { Chapitre } from "../types";

export const vague: Chapitre = {
  id: "vague",
  titre: "Le vague et les degrés",
  resume: "Le paradoxe du tas et l'idée des degrés de vérité : le sorite d'Eubulide, les cas limites, les réponses (épistémicisme, supervaluationnisme, degrés) et ce que la logique floue propose.",
  notions: [
    { id: "vague-def", nom: "Prédicats vagues : cas limites, frontières floues, sorite" },
    { id: "sorite", nom: "Le sorite d'Eubulide : forme et variantes" },
    { id: "limites", nom: "Cas limites et vague d'ordre supérieur" },
    { id: "episte", nom: "L'épistémicisme (Williamson)" },
    { id: "super", nom: "Le supervaluationnisme (Fine 1975)" },
    { id: "degres", nom: "Les degrés de vérité (Zadeh, Goguen, Edgington)" },
    { id: "sorite-degres", nom: "Le sorite en degrés : prémisses presque vraies, conclusion fausse" },
    { id: "proba", nom: "Vague, ambigu, incertain : degré de vérité et probabilité" },
    {
      "id": "signes-forts",
      "nom": "La conjonction forte ⊗ et la conjonction ∧ (min) : premiers pas"
    },
  ],
  sections: [
    {
      id: "vague",
      titre: "Qu'est-ce que le vague ?",
      blocs: [
        {
          b: "p",
          t: "La logique classique suppose que chaque phrase est vraie ou fausse, et que chaque prédicat partage le monde en deux : ceux qui l'ont, ceux qui ne l'ont pas. Or la plupart des mots de la langue ordinaire (« grand », « chauve », « riche », « tas », « chaud », « jeune », « rouge ») ne tracent aucune frontière de cette sorte. Ce chapitre pose le problème que la logique floue entend résoudre ; les suivants construisent la réponse.",
        },
        {
          b: "def",
          titre: "prédicat vague",
          t: [
            "Un prédicat est **vague** quand il admet des **cas limites** (des objets dont on ne peut dire, ni qu'ils l'ont, ni qu'ils ne l'ont pas), quand il n'a pas de **frontière nette** entre les cas clairs positifs et les cas clairs négatifs, et quand il est **tolérant** : un changement minuscule dans la grandeur qui le gouverne (un cheveu, un grain, une seconde) ne paraît jamais suffire à le faire basculer.",
            "Ces trois marques sont liées. La troisième, la tolérance, est celle qui engendre le paradoxe.",
          ],
        },
        {
          b: "ex",
          titre: "Ce qui est vague, et ce qui ne l'est pas",
          t: [
            "« Grand » est vague : 2 m est grand, 1 m 50 ne l'est pas, mais 1 m 78 ? « Chauve », « tas », « mince », « proche », « tôt » le sont aussi. « Être un nombre premier », « avoir exactement deux enfants » ne le sont pas : chaque entier est premier ou ne l'est pas.",
            "Le vague touche aussi des termes sans échelle numérique évidente (« jeu », « religion », « fleuve », « montagne » : où finit la colline ?) et des termes à plusieurs critères (« intelligent », « sain »).",
          ],
        },
        {
          b: "piege",
          titre: "Ne pas confondre vague, ambigu, général, imprécis, incertain",
          t: [
            "Un mot **ambigu** a plusieurs sens distincts (« avocat » : le fruit ou le juriste) ; chacun de ces sens peut être précis. Un mot **général** s'applique à beaucoup d'objets (« homme ») sans être vague. Une mesure **imprécise** (« environ 180 cm ») est un autre cas : son flou est celui de l'information, pas celui du concept. Enfin, l'**incertitude** (« il pleuvra peut-être ») porte sur un fait déterminé que l'on ignore, alors que le vague porte sur le concept lui-même : même en connaissant la taille de Paul au millimètre, « Paul est grand » peut rester indécis.",
          ],
        },
        {
          b: "histoire",
          titre: "Quelques repères",
          t: [
            "**Frege** (*Grundgesetze*, 1903) exige des concepts à frontière nette : un concept vague est pour lui un défaut du langage ordinaire, à écarter d'une langue scientifique (la *Begriffsschrift*, 1879, ne contient que des prédicats précis). **Russell** (« Vagueness », 1923) soutient au contraire que tout le langage ordinaire est vague, et que la logique elle-même, lorsqu'on l'applique, hérite de ce vague. **Peirce** avait déjà analysé le vague comme un manque de détermination du signe.",
            "**Max Black** (« Vagueness : an exercise in logical analysis », 1937) propose de mesurer le vague par un « profil de cohérence » : la proportion de personnes qui appliquent un mot à un objet donné. Il anticipe ainsi la fonction d'appartenance de Zadeh (1965). **Kit Fine** (1975), **Timothy Williamson** (*Vagueness*, 1994) et **Rosanna Keefe** (*Theories of Vagueness*, 2000) fixent le débat contemporain.",
          ],
        },
      ],
    },
    {
      id: "sorite",
      titre: "Le sorite d'Eubulide",
      blocs: [
        {
          b: "histoire",
          titre: "Eubulide de Milet",
          t: "Le paradoxe remonte à **Eubulide de Milet** (IVᵉ siècle av. J.-C., de l'école mégarique), à qui la tradition (Diogène Laërce, Cicéron) attribue une série de paradoxes : le menteur, le voilé, Électre, le cornu, le chauve et le **sorite** (du grec *sôros*, « tas »). Les stoïciens, Chrysippe en tête, ont beaucoup discuté de ce dernier. Selon Cicéron (*Académiques*), Chrysippe recommandait de « se tenir tranquille » (de suspendre son assentiment) quand on est pressé de question en question dans la série.",
        },
        {
          b: "def",
          titre: "le sorite du tas",
          t: [
            "Soit T_n la phrase « $n$ grains de sable forment un tas ». L'argument est le suivant.",
            "(1) Un grain de sable ne forme pas un tas. (2) Pour tout $n$, si $n$ grains ne forment pas un tas, n + 1 grains n'en forment pas un non plus. (∴) Donc un million de grains ne forment pas un tas.",
          ],
        },
        {
          b: "p",
          t: "La conclusion est absurde. Pourtant la prémisse (1) est évidente, et la prémisse (2) l'est aussi : ajouter un seul grain ne transforme pas une chose qui n'est pas un tas en un tas. L'argument n'emploie que des étapes de *modus ponens* ou, ce qui revient au même, une récurrence mathématique. Si l'on y voit un paradoxe, c'est qu'on a de bonnes raisons de croire chaque prémisse et de rejeter la conclusion alors que la forme est valide en logique classique.",
        },
        {
          b: "retenir",
          titre: "Anatomie du sorite",
          t: [
            "Une **série** ordonnée de cas (de 1 à 1 000 000 grains) ; un **prédicat** qui s'applique clairement au début de la série et ne s'applique clairement pas à la fin ; une **prémisse de tolérance** : deux cas voisins de la série ne diffèrent pas quant au prédicat ; une logique où l'on peut enchaîner les étapes.",
            "Les réponses possibles sont donc au nombre de trois : nier la prémisse de tolérance (il y a un seuil), nier la validité du raisonnement (changer de logique ou de sémantique), accepter la conclusion (nihilisme). On les passe en revue plus bas.",
          ],
        },
        {
          b: "ex",
          titre: "Variantes",
          t: [
            "**Le chauve** : un homme à 100 000 cheveux n'est pas chauve ; en retirer un ne le rend pas chauve ; donc un homme sans aucun cheveu n'est pas chauve. **Version descendante** : un million de grains forment un tas ; en retirer un laisse un tas ; donc un grain forme un tas.",
            "**Le sorite des couleurs** (Wright, 1975) : une suite de bandes de teinte, chacune indiscernable de sa voisine, va du rouge à l'orange. Si la première est rouge et si deux bandes indiscernables ont la même couleur, la dernière est rouge.",
            "**Le sorite des nombres** : « un homme de n millimètres est petit ; si n millimètres est petit, n + 1 aussi » ; donc tout homme est petit. **Le sorite de l'âge** : un jour de plus ne fait pas d'un jeune un vieux.",
          ],
        },
        {
          b: "rem",
          titre: "La forme conditionnelle et la forme par récurrence",
          t: "On peut écrire le sorite avec un million de prémisses conditionnelles « si T_1 alors T_2 », « si T_2 alors T_3 »… ou avec une seule prémisse universelle suivie d'une récurrence. Le nombre de prémisses n'est pas innocent : chaque prémisse conditionnelle est presque certaine, et leur ensemble ne l'est plus du tout. La version en degrés (section 5) exploite exactement cela.",
        },
      ],
    },
    {
      id: "limites",
      titre: "Cas limites et vague d'ordre supérieur",
      blocs: [
        {
          b: "def",
          titre: "cas limite",
          t: "Un **cas limite** (*borderline case*) d'un prédicat est un objet pour lequel il n'est ni clair que le prédicat s'applique, ni clair qu'il ne s'applique pas. Un homme de 1 m 78 est un cas limite de « grand » ; une dune de sable de 3 000 grains, un cas limite de « tas ».",
        },
        {
          b: "p",
          t: "Les cas limites ne sont pas des cas où l'on manque d'information. Même avec toutes les données, des locuteurs compétents hésitent, divergent ou se contredisent sans erreur apparente. Cette « indécision stable » est le phénomène à expliquer. Elle s'accompagne de trois symptômes : on tolère le désaccord sans penser que l'un se trompe, on ne voit pas d'enquête qui trancherait, et une même personne peut se rétracter sans changer d'avis sur les faits.",
        },
        {
          b: "def",
          titre: "vague d'ordre supérieur",
          t: [
            "On aimerait résoudre le problème en traçant trois zones : les cas clairs positifs, les cas limites, les cas clairs négatifs. Mais la frontière entre « clairement grand » et « cas limite » est elle-même floue : il y a des cas limites de « cas clairement grand », puis des cas limites de ceux-là, et ainsi de suite. C'est le **vague d'ordre supérieur** (*higher-order vagueness*).",
            "Il ruine l'espoir d'une solution à trois valeurs (vrai, indéterminé, faux) à frontières nettes : on aurait déplacé le seuil, non supprimé la précision.",
          ],
        },
        {
          b: "ex",
          titre: "Trois zones, et le vague de leurs frontières",
          t: "Si l'on pose que « grand » vaut vrai à partir de 1 m 85, indéterminé de 1 m 75 à 1 m 85 et faux avant, que dire de 1 m 849 ? et de 1 m 8499 ? La même question se repose aux deux bords de la zone indéterminée. Toute théorie qui trace des frontières nettes entre zones commet, au niveau supérieur, la faute qu'elle reprochait au niveau de base.",
        },
      ],
    },
    {
      id: "reponses",
      titre: "Les réponses classiques et leurs rivales",
      blocs: [
        { b: "h", t: "L'épistémicisme" },
        {
          b: "def",
          titre: "épistémicisme",
          t: "L'**épistémicisme** (Sorensen 1988 et 2001, Williamson 1994) conserve la logique classique et la bivalence : il existe un nombre exact de grains à partir duquel on a un tas, un cheveu exact qui fait basculer de chauve à non chauve. Simplement **nous ne pouvons pas le connaître**. Le vague est de l'ignorance.",
        },
        {
          b: "p",
          t: "Williamson défend cette thèse par un « principe de marge d'erreur » : notre connaissance de l'application des mots vagues est approximative (elle dépend de nos dispositions à les employer, qui ne sont pas fines), donc, si l'on sait que « $n$ grains forment un tas » est vrai, il faut que « n - 1 grains forment un tas » soit vrai aussi, sans quoi notre croyance serait trop proche de l'erreur pour être une connaissance. Ce principe donne l'inconnaissabilité de la frontière sans nier l'existence de celle-ci.",
        },
        {
          b: "piege",
          titre: "L'objection principale",
          t: "On ne voit pas ce qui, dans l'usage, fixerait un seuil précis : qu'est-ce qui ferait que « tas » commence à 4 213 grains plutôt qu'à 4 214 ? Williamson répond que le sens survient, de manière chaotique et inconnaissable, sur l'ensemble de l'usage. Ses adversaires jugent cette réponse peu plausible, mais il faut reconnaître que l'épistémicisme est la seule théorie qui garde, sans les réviser, toute la logique classique **et** la bivalence.",
        },
        { b: "h", t: "Le supervaluationnisme" },
        {
          b: "def",
          titre: "précisification, supervérité",
          t: [
            "Une **précisification** (*sharpening*, *précisification admissible*) d'un langage vague est une manière de tracer des frontières nettes qui respecte les cas clairs : elle fait de « grand » un prédicat classique, vrai de tout ce qui est clairement grand et faux de tout ce qui est clairement non grand. Il y en a beaucoup, et aucune n'est la bonne.",
            "Dans le **supervaluationnisme** (van Fraassen 1966 pour les termes sans référent ; Kit Fine, « Vagueness, Truth and Logic », *Synthese*, 1975), une phrase est **vraie** (« supervraie ») si elle est vraie dans **toutes** les précisifications, **fausse** si elle est fausse dans toutes, et ni l'un ni l'autre sinon.",
          ],
        },
        {
          b: "ex",
          titre: "Ce que gagne le supervaluationnisme",
          t: [
            "Pour un cas limite $p$ (« Paul est grand »), ni $p$ ni $¬p$ n'est supervraie ; pourtant $p ∨ ¬p$ l'est, car chaque précisification la rend vraie. Les lois classiques (tiers exclu, non-contradiction) sont conservées comme **tautologies**. On explique aussi le sorite : la prémisse de tolérance est **fausse** dans toutes les précisifications (chacune place un seuil quelque part, entre $n$ et n + 1 grains pour un certain $n$), donc superfausse ; et la phrase « il existe $n$ tel que $n$ grains ne forment pas un tas mais n + 1 en forment un » est supervraie, **bien qu'aucun $n$ particulier** ne la rende telle.",
          ],
        },
        {
          b: "piege",
          titre: "Ce que coûte le supervaluationnisme",
          t: [
            "La vérité n'est plus **vérifonctionnelle** : $p ∨ q$ peut être supervraie sans que $p$ ou $q$ le soit ; un énoncé comme « Paul est grand ou Paul n'est pas grand » est vrai sans que l'on puisse dire laquelle des deux parties l'est. La disjonction perd sa propriété d'existence (« il existe un seuil mais aucun seuil n'est vrai »). Certaines règles ne valent plus que localement (la preuve par cas, la contraposition, la réduction à l'absurde pour la conséquence **globale**). Enfin, le vague d'ordre supérieur revient : « précisification admissible » est elle-même vague, donc la notion de supervérité aussi.",
          ],
        },
        { b: "h", t: "Les degrés de vérité" },
        {
          b: "def",
          titre: "degré de vérité",
          t: "La **théorie des degrés** abandonne la bivalence : la vérité d'une phrase est un nombre de [0, 1], 1 étant le vrai complet, 0 le faux complet. « Paul est grand » vaut 0,7 pour un homme de 1 m 80, et le passage du vrai au faux est progressif. Ses précurseurs sont **Łukasiewicz** (trois valeurs en 1920, une infinité ensuite) et **Max Black** (1937) ; sa forme moderne est celle de **Zadeh** (1965), puis de **Goguen** (« The logic of inexact concepts », *Synthese*, 1969). La philosophe **Dorothy Edgington** (« Vagueness by degrees », 1997) propose de lire ces degrés comme des « véridités » (*verities*) et non comme des probabilités.",
        },
        {
          b: "p",
          t: "Cette théorie fait de « tas » un prédicat à frontière progressive, ce qui rend la tolérance plausible : une étape change le degré de très peu. Le chapitre suivant en fournit les outils (les ensembles flous), le chapitre sur les normes triangulaires, les opérations qui permettent de calculer le degré d'une phrase composée.",
        },
        { b: "h", t: "D'autres réponses" },
        {
          b: "liste",
          items: [
            "**Le nihilisme** (Unger, 1979) : les prédicats vagues n'ont pas d'application cohérente, il n'y a donc ni tas, ni chauves ; on accepte la conclusion du sorite.",
            "**Le contextualisme** (Kamp 1981, Raffman 1996, Shapiro 2006) : la frontière se déplace avec le contexte et le cours de la conversation, de sorte que la prémisse de tolérance est vraie à chaque instant et fausse globalement.",
            "**Le subvaluationnisme** (Hyde 1997), version duale du supervaluationnisme : vrai si vrai dans **au moins une** précisification ; on accepte alors des contradictions pour les cas limites (lien avec les logiques paraconsistantes).",
            "**Les logiques à trois valeurs** (Halldén 1949, Tye 1990) : vrai, faux, indéterminé ; mais le vague d'ordre supérieur menace (voir aussi le chapitre « Pourquoi plus de deux valeurs ? » de la logique « Logiques multivaluées »).",
            "**La conséquence strict-tolérante** (Cobreros, Égré, Ripley et van Rooij, 2012) : on garde les valeurs classiques mais on distingue les prémisses (acceptées au sens strict) de la conclusion (acceptée au sens tolérant), ce qui invalide la transitivité de la conséquence et permet de bloquer le sorite (voir le chapitre « Valeurs désignées et conséquence » de la logique « Logiques multivaluées »).",
          ],
        },
      ],
    },
    {
      id: "floue",
      titre: "Ce que propose la logique floue",
      blocs: [
        {
          b: "p",
          t: "La logique floue prend les degrés au sérieux et en fait un programme mathématique : une échelle [0, 1], des fonctions qui calculent le degré d'une phrase composée à partir de celui des composantes, une théorie des ensembles où l'appartenance est graduelle. Elle ne prétend pas, à elle seule, résoudre le sorite : elle en donne un diagnostic précis.",
        },
        {
          b: "def",
          titre: "le sorite en degrés",
          t: [
            "Soit $t_n$ le degré de « $n$ grains forment un tas », croissant avec $n$ et passant de 0 à 1. Chaque prémisse « si $n$ grains ne forment pas un tas, n + 1 grains n'en forment pas non plus » est une implication ¬T_n → ¬T_{n+1}. Avec l'implication de Łukasiewicz a → b = min(1, 1 − a + b) et sa négation 1 − a (étudiées au chapitre « Normes triangulaires et implications »), son degré est 1 − (t_{n+1} − t_n). Si l'accroissement est de ε par grain, **chaque prémisse a le degré 1 − ε** : elle est « presque vraie ».",
            "Le *modus ponens gradué* (chapitre « Normes triangulaires et implications ») ne perd pas de vérité d'un coup : à partir d'une phrase de degré $a$ et d'une implication de degré $b$, on obtient en Łukasiewicz une phrase de degré au moins a + b − 1. Après N étapes, la perte cumulée atteint Nε. La conclusion est de degré 0 non pas parce qu'une prémisse est fausse, mais parce que **l'accumulation de N petites fausses valeurs finit par faire 1**.",
          ],
        },
        {
          "b": "rem",
          "titre": "Deux « et » : ∧ et ⊗",
          "t": "Pour parler des degrés, il faut deux façons de dire « et ». La **conjonction faible** $∧$ prend le plus petit des deux degrés : $p ∧ q$ vaut min(a, b). La **conjonction forte**, notée $⊗$, **cumule** les défauts : avec la t-norme de Łukasiewicz, $p ⊗ q$ vaut max(0, a + b − 1), si bien que deux phrases de degré 0,99 donnent 0,98 et que cinquante en donnent 0,5. C'est elle qui s'applique aux prémisses du sorite ci-dessous : une conjonction « forte » perd de la vérité à chaque terme. Dans les chapitres suivants, $⊗$ devient une t-norme quelconque (Łukasiewicz, Gödel, produit) ; $∧$ reste toujours le minimum."
        },
        {
          b: "floue",
          formule: "p → q",
          variables: { p: 0.9, q: 0.85 },
          legende: "Une prémisse de tolérance : p = « 1 000 grains ne forment pas un tas » (0,9), q = « 1 001 grains n'en forment pas non plus » (0,85). Fais glisser les curseurs : l'implication vaut 0,95 en Łukasiewicz, 0,85 en Gödel, environ 0,944 pour le produit.",
        },
        {
          b: "retenir",
          titre: "Ce que dit le diagnostic des degrés",
          t: [
            "La prémisse de tolérance « pour tout $n$, ¬T_n → ¬T_{n+1} » n'est **ni vraie ni fausse** : elle est vraie à un degré légèrement inférieur à 1 (le plus petit des degrés 1 − ε des prémisses particulières), et le sorite est un raisonnement **valide** mais **non sain** : ses prémisses sont toutes presque vraies et, jointes, elles ne le sont pas.",
            "Avec la logique de Gödel, le diagnostic change : sa négation est tout ou rien (¬a vaut 0 dès que a > 0), donc ¬T_n → ¬T_{n+1} vaut 1 tant que t_n > 0 et tombe à 0 au seul pas où t_n = 0 et t_{n+1} > 0. On retrouve une frontière nette, et plus de prémisses presque vraies. Le choix de la logique décide donc de la façon dont le sorite échoue.",
          ],
        },
        {
          b: "piege",
          titre: "Degré de vérité n'est pas probabilité",
          t: [
            "Un exemple classique de la littérature oppose deux bouteilles. La première contient un liquide dont on sait qu'il est « assez buvable » au degré 0,8 (une eau tiède et trouble). La seconde a 80 % de chances de contenir de l'eau pure et 20 % de contenir du poison. Une fois la seconde ouverte, on sait avec certitude si elle est buvable ou non ; la première reste à 0,8, car aucune information supplémentaire ne change le concept. Le degré mesure l'appartenance graduelle d'un fait **connu** à un concept, la probabilité mesure l'ignorance sur un fait **tranché**.",
            "Autre différence : les degrés se combinent de façon vérifonctionnelle (le degré de $p ∧ q$ est fonction de ceux de $p$ et de $q$), pas les probabilités (la probabilité de $p ∧ q$ dépend de la dépendance entre $p$ et $q$).",
          ],
        },
        {
          b: "rem",
          titre: "Objections à garder en tête",
          t: "Où le degré 0,7 de « grand » prend-il sa source ? Fixer un nombre exact pour un cas limite semble remplacer une précision illusoire par une autre (la « fausse précision »). Le vague d'ordre supérieur revient aussi : le degré 0,7 est lui-même un peu flou. Le dernier chapitre revient sur ces critiques (Haack, Williamson, Elkan) et sur les réponses : degrés flous (type 2), intervalles, interprétation des degrés par la ressemblance à un prototype.",
        },
      ],
    },
  ],
  exercices: [
    {
      id: "v1",
      niveau: 1,
      notions: ["vague-def"],
      type: "qcm",
      question: "Lequel de ces prédicats est vague ?",
      options: [
        { t: "« est un nombre premier »", pourquoi: "Chaque entier est premier ou ne l'est pas, il n'y a pas de cas limite." },
        { t: "« est chauve »", juste: true, pourquoi: "Il y a des cas clairs (aucun cheveu), des cas clairement non chauves, et des cas limites sans frontière nette." },
        { t: "« est un triangle rectangle »", pourquoi: "La définition est précise : un angle droit ou non." },
        { t: "« a exactement deux enfants »", pourquoi: "Le nombre d'enfants est déterminé, sans cas limite." },
      ],
    },
    {
      id: "v2",
      niveau: 1,
      notions: ["vague-def", "proba"],
      type: "vraifaux",
      affirmation: "Un mot vague est un mot ambigu.",
      juste: false,
      pourquoi: "Un mot ambigu a plusieurs sens distincts, chacun éventuellement précis (« avocat »). Un mot vague a un seul sens, mais sans frontière nette.",
    },
    {
      id: "v3",
      niveau: 1,
      notions: ["sorite"],
      type: "vraifaux",
      affirmation: "Le paradoxe du sorite est attribué à Eubulide de Milet.",
      juste: true,
      pourquoi: "La tradition (Diogène Laërce, Cicéron) range le sorite parmi les paradoxes d'Eubulide ; le mot vient du grec sôros, « tas ».",
    },
    {
      id: "v4",
      niveau: 1,
      notions: ["sorite", "vague-def"],
      type: "qcm",
      question: "Quelle prémisse, dans le sorite du tas, exprime la tolérance du prédicat ?",
      options: [
        { t: "Un grain ne forme pas un tas.", pourquoi: "C'est la prémisse de départ (un cas clair négatif), pas la tolérance." },
        { t: "Si n grains ne forment pas un tas, n + 1 grains n'en forment pas non plus.", juste: true, pourquoi: "C'est la prémisse inductive : un grain de plus ne change pas le verdict." },
        { t: "Un million de grains forment un tas.", pourquoi: "C'est un cas clair positif, la négation de la conclusion." },
        { t: "Il existe un nombre de grains qui fait un tas.", pourquoi: "C'est l'existence d'un seuil ou d'un cas positif, pas la tolérance." },
      ],
    },
    {
      id: "v5",
      niveau: 2,
      notions: ["sorite"],
      type: "nombre",
      question: "Un sorite va de 1 grain à 10 000 grains. Combien de prémisses conditionnelles « si n grains ne forment pas un tas, n + 1 grains n'en forment pas » faut-il pour enchaîner les étapes ?",
      reponse: 9999,
      pourquoi: "Les passages vont de 1 à 2, de 2 à 3, …, de 9 999 à 10 000 : 10 000 − 1 = 9 999 conditionnelles.",
    },
    {
      id: "v6",
      niveau: 2,
      notions: ["sorite"],
      type: "vraifaux",
      affirmation: "En logique classique, la forme de l'argument du sorite est valide : si les prémisses étaient toutes vraies, la conclusion le serait.",
      juste: true,
      pourquoi: "Il ne s'agit que d'une suite de modus ponens (ou d'une récurrence). Le paradoxe vient de ce que les prémisses semblent vraies et la conclusion fausse : il faut donc rejeter une prémisse, ou la logique.",
    },
    {
      id: "v7",
      niveau: 2,
      notions: ["sorite"],
      type: "qcm",
      question: "Dans la version descendante du sorite, on part…",
      options: [
        { t: "d'un cas clair négatif et on y ajoute des éléments", pourquoi: "C'est la version ascendante." },
        { t: "d'un cas clair positif et on lui retire des éléments", juste: true, pourquoi: "Un million de grains font un tas ; en retirer un laisse un tas ; donc un grain fait un tas." },
        { t: "d'un cas limite", pourquoi: "On part toujours d'un cas clair." },
        { t: "de deux cas clairs de même signe", pourquoi: "Une série passe du clair positif au clair négatif." },
      ],
    },
    {
      id: "v8",
      niveau: 2,
      notions: ["limites"],
      type: "vraifaux",
      affirmation: "Pour un cas limite de « grand », on hésite parce qu'on ignore la taille exacte de la personne.",
      juste: false,
      pourquoi: "Même en connaissant la taille au millimètre, le cas reste limite : l'indécision vient du concept, non de l'information (sauf pour l'épistémiciste, qui l'attribue à une ignorance d'un autre genre : celle du seuil).",
    },
    {
      id: "v9",
      niveau: 2,
      notions: ["limites"],
      type: "qcm",
      question: "Le vague d'ordre supérieur est…",
      options: [
        { t: "le fait qu'un prédicat vague puisse porter sur des objets de rang supérieur", pourquoi: "Ce n'est pas une affaire de types d'objets." },
        { t: "le fait que la frontière entre cas clairs et cas limites soit elle-même floue", juste: true, pourquoi: "Il y a des cas limites de « cas limite », et ainsi de suite." },
        { t: "l'existence de plusieurs échelles de mesure", pourquoi: "Ce n'est pas le sujet." },
        { t: "le vague des termes mathématiques", pourquoi: "Les termes mathématiques sont précis." },
      ],
    },
    {
      id: "v10",
      niveau: 2,
      notions: ["limites"],
      type: "qcm",
      question: "Pourquoi une logique à trois valeurs (vrai, indéterminé, faux) à frontières nettes ne règle-t-elle pas le problème ?",
      options: [
        { t: "Parce qu'elle ne distingue pas le vrai du faux", pourquoi: "Elle les distingue bien." },
        { t: "Parce qu'elle redonne une frontière nette entre le vrai et l'indéterminé, donc le même problème un cran plus haut", juste: true, pourquoi: "C'est le vague d'ordre supérieur." },
        { t: "Parce qu'elle est incohérente", pourquoi: "Elle est parfaitement cohérente." },
        { t: "Parce qu'elle n'admet pas la négation", pourquoi: "Elle admet une négation." },
      ],
    },
    {
      id: "v11",
      niveau: 2,
      notions: ["episte"],
      type: "qcm",
      question: "Selon l'épistémicisme de Williamson, pourquoi n'y a-t-il pas de cas limite au sens fort ?",
      options: [
        { t: "Parce que le monde est indéterminé", pourquoi: "C'est l'inverse : tout est déterminé." },
        { t: "Parce que chaque énoncé est vrai ou faux, mais on ignore, pour certains, lequel", juste: true, pourquoi: "La bivalence est conservée, le vague est de l'ignorance inconnaissable." },
        { t: "Parce que la logique classique est fausse", pourquoi: "Il la conserve entièrement." },
        { t: "Parce que les mots n'ont pas de sens", pourquoi: "Il ne le soutient pas." },
      ],
    },
    {
      id: "v12",
      niveau: 2,
      notions: ["episte"],
      type: "vraifaux",
      affirmation: "L'épistémicisme conserve le principe du tiers exclu.",
      juste: true,
      pourquoi: "Il conserve toute la logique classique et la bivalence.",
    },
    {
      "id": "sf1",
      "niveau": 2,
      "notions": [
        "signes-forts"
      ],
      "type": "floue",
      "tnorme": "lukasiewicz",
      "formule": "p ⊗ q",
      "valuation": {
        "p": 0.99,
        "q": 0.99
      },
      "consigne": "Deux prémisses du sorite, chacune de degré 0,99. Quel est le degré de leur conjonction forte p ⊗ q (Łukasiewicz) ?"
    },
    {
      "id": "sf2",
      "niveau": 2,
      "notions": [
        "signes-forts"
      ],
      "type": "floue",
      "tnorme": "lukasiewicz",
      "formule": "p ∧ q",
      "valuation": {
        "p": 0.99,
        "q": 0.99
      },
      "consigne": "Et celui de leur conjonction faible p ∧ q ?"
    },
    {
      id: "v13",
      niveau: 3,
      notions: ["super"],
      type: "qcm",
      question: "Dans le supervaluationnisme, quand une phrase est-elle vraie ?",
      options: [
        { t: "Quand elle est vraie dans au moins une précisification", pourquoi: "C'est le subvaluationnisme." },
        { t: "Quand elle est vraie dans toutes les précisifications admissibles", juste: true, pourquoi: "C'est la supervérité de Fine (1975)." },
        { t: "Quand elle est vraie dans la majorité des précisifications", pourquoi: "Aucune règle de majorité." },
        { t: "Quand elle est vraie dans la précisification que l'on a choisie", pourquoi: "Aucune précisification n'est privilégiée." },
      ],
    },
    {
      id: "v14",
      niveau: 3,
      notions: ["super"],
      type: "vraifaux",
      affirmation: "Pour un cas limite p, le supervaluationnisme tient $p ∨ ¬p$ pour vraie alors que ni p ni $¬p$ ne l'est.",
      juste: true,
      pourquoi: "Dans chaque précisification, p est vraie ou $¬p$ l'est, donc la disjonction est vraie partout, mais p est vraie dans certaines précisifications et fausse dans d'autres : elle n'est supervraie ni superfausse. La vérité n'est pas vérifonctionnelle.",
    },
    {
      id: "v15",
      niveau: 3,
      notions: ["super", "sorite"],
      type: "qcm",
      question: "Que dit le supervaluationnisme de la prémisse de tolérance du sorite ?",
      options: [
        { t: "Qu'elle est vraie", pourquoi: "Elle est fausse dans chaque précisification ayant un seuil." },
        { t: "Qu'elle est fausse : il y a un seuil dans chaque précisification, bien qu'aucun seuil précis ne soit supervrai", juste: true, pourquoi: "La phrase « il existe n tel que n grains ne forment pas un tas mais n + 1 en forment un » est supervraie sans qu'aucun n particulier le soit." },
        { t: "Qu'elle est indéterminée", pourquoi: "Elle est superfausse, donc déterminée." },
        { t: "Qu'elle n'a pas de sens", pourquoi: "Elle a un sens, mais est fausse." },
      ],
    },
    {
      id: "v16",
      niveau: 3,
      notions: ["degres"],
      type: "qcm",
      question: "Qui a introduit en 1965 les ensembles flous, dont les degrés d'appartenance reprennent l'idée des degrés de vérité ?",
      options: [
        { t: "Eubulide", pourquoi: "Il est celui du sorite, vers le IVᵉ siècle av. J.-C." },
        { t: "Lotfi Zadeh", juste: true, pourquoi: "Son article « Fuzzy sets » (Information and Control, 1965) fonde la théorie." },
        { t: "Kit Fine", pourquoi: "Il est celui du supervaluationnisme, 1975." },
        { t: "Timothy Williamson", pourquoi: "Il est celui de l'épistémicisme, 1994." },
      ],
    },
    {
      id: "v17",
      niveau: 3,
      notions: ["degres"],
      type: "qcm",
      question: "Quelle objection fait-on le plus souvent à la théorie des degrés de vérité ?",
      options: [
        { t: "Elle ne peut pas exprimer la négation", pourquoi: "Elle l'exprime." },
        { t: "Elle remplace la frontière nette par des nombres exacts, donc par une précision illusoire", juste: true, pourquoi: "Pourquoi 0,7 plutôt que 0,71 ? Le vague d'ordre supérieur revient." },
        { t: "Elle est incohérente", pourquoi: "Elle est parfaitement cohérente mathématiquement." },
        { t: "Elle n'existe qu'en trois valeurs", pourquoi: "Elle en admet une infinité." },
      ],
    },
    {
      id: "v18",
      niveau: 2,
      notions: ["sorite-degres"],
      type: "floue",
      tnorme: "lukasiewicz",
      formule: "p → q",
      valuation: { p: 0.9, q: 0.85 },
      consigne: "Une prémisse de tolérance : p vaut 0,9, q vaut 0,85. Quel est le degré de l'implication de Łukasiewicz ?",
    },
    {
      id: "v19",
      niveau: 2,
      notions: ["sorite-degres"],
      type: "floue",
      tnorme: "godel",
      formule: "p → q",
      valuation: { p: 0.9, q: 0.85 },
      consigne: "Les mêmes degrés, mais avec l'implication de Gödel.",
    },
    {
      id: "v20",
      niveau: 3,
      notions: ["sorite-degres"],
      type: "floue",
      tnorme: "lukasiewicz",
      formule: "p → q",
      valuation: { p: 0.6, q: 0.59 },
      consigne: "Une étape du sorite fait passer de 0,6 à 0,59. Quel est le degré de la prémisse de tolérance, dans la logique de Łukasiewicz ?",
    },
    {
      id: "v21",
      niveau: 3,
      notions: ["sorite-degres"],
      type: "nombre",
      question: "Dans un sorite, chacune de 50 prémisses a pour degré 0,99 (logique de Łukasiewicz). Quel est le degré de leur conjonction forte ? (Utilise 1 − 50 × 0,01.)",
      reponse: 0.5,
      pourquoi: "Pour la t-norme de Łukasiewicz, le degré de la conjonction forte de n phrases de degrés a₁, …, aₙ est max(0, 1 − Σ(1 − aᵢ)) = max(0, 1 − 50 × 0,01) = 0,5.",
    },
    {
      id: "v22",
      niveau: 3,
      notions: ["sorite-degres", "degres"],
      type: "nombre",
      question: "Chaque grain ajouté fait varier de 0,001 le degré de « tas ». Combien de prémisses de degré 0,999 faut-il enchaîner, au minimum, pour que leur conjonction forte (Łukasiewicz) tombe à 0 ?",
      reponse: 1000,
      pourquoi: "Le degré de la conjonction forte est max(0, 1 − 0,001 × N). Il est nul dès que 0,001 × N ≥ 1, soit N ≥ 1 000.",
    },
    {
      id: "v23",
      niveau: 3,
      notions: ["degres", "limites"],
      type: "floue",
      tnorme: "lukasiewicz",
      formule: "p ∨ ¬p",
      valuation: { p: 0.5 },
      consigne: "Un cas limite parfait (degré 0,5). Quelle est la valeur du « tiers exclu » ?",
    },
    {
      id: "v24",
      niveau: 3,
      notions: ["degres", "limites"],
      type: "floue",
      tnorme: "godel",
      formule: "p ∧ ¬p",
      valuation: { p: 0.5 },
      consigne: "La même question pour la « non-contradiction » dans la logique de Gödel (¬ de Gödel vaut 0 dès que p est non nul).",
    },
    {
      id: "v25",
      niveau: 3,
      notions: ["proba"],
      type: "vraifaux",
      affirmation: "Dire que « Paul est grand » a le degré 0,7 signifie qu'il y a 70 % de chances qu'il soit grand.",
      juste: false,
      pourquoi: "Le degré mesure à quel point la taille connue de Paul tombe sous « grand ». La probabilité mesure l'ignorance sur un fait tranché. Les degrés se combinent d'ailleurs de façon vérifonctionnelle, pas les probabilités.",
    },
    {
      id: "v26",
      niveau: 4,
      notions: ["proba", "vague-def"],
      type: "qcm",
      question: "Laquelle de ces phrases relève du vague et non de l'incertitude ?",
      options: [
        { t: "« Il pleuvra peut-être demain. »", pourquoi: "C'est de l'incertitude sur un fait futur." },
        { t: "« Cette bouteille contient peut-être du poison. »", pourquoi: "C'est de l'incertitude sur un fait déterminé." },
        { t: "« Cet homme de 1 m 78, que je mesure à l'instant, est-il grand ? »", juste: true, pourquoi: "La taille est connue ; l'indécision vient du concept « grand »." },
        { t: "« Le prochain tirage sortira-t-il pair ? »", pourquoi: "C'est de l'incertitude (hasard)." },
      ],
    },
    {
      id: "v27",
      niveau: 4,
      notions: ["super", "episte", "degres"],
      type: "qcm",
      question: "Laquelle de ces théories conserve la bivalence : chaque phrase est vraie ou fausse, même si l'on ignore laquelle ?",
      options: [
        { t: "L'épistémicisme", juste: true, pourquoi: "Chaque phrase est vraie ou fausse ; le vague est une ignorance inconnaissable." },
        { t: "Les degrés de vérité", pourquoi: "Ils admettent une infinité de valeurs entre 0 et 1." },
        { t: "Le supervaluationnisme", pourquoi: "Il y a des phrases ni supervraies ni superfausses (les énoncés sur les cas limites) : la supervérité n'est pas bivalente, bien que chaque précisification le soit." },
        { t: "Les logiques à trois valeurs (vrai, faux, indéterminé)", pourquoi: "Elles ajoutent une troisième valeur, donc renoncent à la bivalence." },
      ],
    },
    {
      id: "v28",
      niveau: 4,
      notions: ["sorite-degres", "degres"],
      type: "vraifaux",
      affirmation: "Dans l'analyse par les degrés avec la logique de Łukasiewicz, le sorite est un raisonnement valide, mais dont les prémisses ne sont pas toutes vraies : chacune est presque vraie, mais l'ensemble ne l'est pas.",
      juste: true,
      pourquoi: "Le modus ponens préserve la vérité à un degré près (a ⊗ (a → b) ≤ b), ce qui est une validité, mais la perte s'accumule : la conjonction forte des prémisses perd ε à chaque ajout.",
    },
  ],
};
