import type { Chapitre, Exercice } from "../types";
import type { Cadre } from "../types-arguments";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[], plusieurs = false): Exercice => ({ id, niveau, notions, type: "qcm", question, options, ...(plusieurs ? { plusieurs: true } : {}) });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });
/** Un cadre : arguments, puis attaques écrites « ab » (a attaque b). */
const cad = (args: string[], ...atts: string[]): Cadre => ({ arguments: args, attaques: atts.map((s) => [s[0], s[1]] as [string, string]) });

export const auDelaDeDung: Chapitre = {
  id: "au-dela-de-dung",
  titre: "Au-delà de Dung : soutien, valeurs, poids",
  resume:
    "Ce que le cadre de Dung ne dit pas, et les extensions qui le disent : soutien (cadres bipolaires, attaques supportées, secondaires et médiates), valeurs et auditoires (Bench-Capon), préférences (Amgoud et Cayrol), attaques sur les attaques (Modgil), poids et probabilités, sémantiques graduelles (h-catégoriseur, rangs d'Amgoud et Ben-Naim), cadres dialectiques abstraits de Brewka et Woltran, et Carneades avec ses standards de preuve. Énoncés exacts et exemples calculés.",
  notions: [
    { id: "limites", nom: "Les limites du cadre de Dung" },
    { id: "bipolaire", nom: "Cadres bipolaires : le soutien" },
    { id: "derivees", nom: "Attaques supportées, secondaires et médiates" },
    { id: "valeurs", nom: "Cadres à valeurs et auditoires (Bench-Capon)" },
    { id: "acceptation-valeurs", nom: "Acceptation objective et subjective" },
    { id: "preferences", nom: "Cadres à préférences (Amgoud et Cayrol)" },
    { id: "meta-attaques", nom: "Argumentation hiérarchique et attaques sur les attaques (Modgil)" },
    { id: "ponderes", nom: "Cadres pondérés et probabilistes" },
    { id: "graduelles", nom: "Sémantiques graduelles : le h-catégoriseur" },
    { id: "rangs", nom: "Sémantiques à base de rangs (Amgoud et Ben-Naim)" },
    { id: "adf", nom: "Cadres dialectiques abstraits : conditions d'acceptation" },
    { id: "adf-semantique", nom: "Sémantiques des cadres dialectiques : fondée, admissible, préférée, modèles" },
    { id: "carneades", nom: "Carneades : arguments, exceptions, charge de la preuve" },
    { id: "standards", nom: "Les standards de preuve de Carneades" },
    { id: "choix", nom: "Choisir le cadre qui convient" },
  ],
  sections: [
    {
      id: "limites",
      titre: "Ce que Dung ne dit pas",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « Les cadres abstraits de Dung » a posé le modèle : des arguments, une relation d'attaque, et des sémantiques qui disent quels ensembles tiennent (chapitre « Les extensions »). Ce modèle est volontairement pauvre, et c'est sa force : il sert de langue commune à tout le domaine. Mais un débat réel contient plus : on s'appuie sur des arguments qui en renforcent d'autres, on les pèse, on s'adresse à des gens qui n'ont pas les mêmes priorités, on conteste la portée d'une attaque, on se contente de preuves plus ou moins fortes selon l'enjeu. Ce chapitre présente les extensions qui prennent en charge ces besoins.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un argument ne peut qu'attaquer", t: "Dans Dung, une flèche est toujours une attaque. Rien ne dit qu'un argument en **soutient** un autre. → cadres bipolaires." },
            { titre: "Toutes les attaques se valent", t: "Une attaque d'un argument fort et d'un argument faible a la même portée. → préférences, valeurs, poids." },
            { titre: "Pas d'auditoire", t: "Un même cadre donne les mêmes extensions à tout le monde. Or la force d'un argument dépend de ce à quoi tient celui qui l'écoute. → cadres à valeurs." },
            { titre: "On ne peut pas contester une attaque", t: "Un argument attaque un argument ; aucun argument n'attaque la relation d'attaque. → attaques sur les attaques." },
            { titre: "Statuts tout ou rien", t: "Un argument est dans l'extension, hors d'elle ou indécis. Pas de « plus ou moins acceptable ». → sémantiques graduelles, cadres pondérés, probabilistes." },
            { titre: "Une seule forme de condition", t: "Dans Dung, un argument est accepté si tous ses attaquants sont rejetés. Pourquoi pas « si au moins deux de ses soutiens sont acceptés » ? → cadres dialectiques abstraits." },
            { titre: "Pas de charge de la preuve", t: "Dans Dung, tous les arguments ont le même statut de départ. Or l'on n'exige pas la même preuve selon l'enjeu et selon qui doit prouver. → Carneades." },
          ],
        },
        {
          b: "rem",
          titre: "la lecture de ce chapitre",
          t: "Les sections se suivent en gagnant en expressivité (soutien, valeurs, préférences, méta-attaques, poids, degrés, conditions arbitraires, preuve). Pour presque tous les cadres de ce chapitre, il existe une façon de se **ramener à Dung** en ajoutant des arguments ou des attaques auxiliaires : on s'en sert ici pour calculer. La traduction n'est pas un détail : elle montre que ces extensions réutilisent le même noyau, et permet d'employer les outils des chapitres précédents. Ce que la traduction cache, c'est ce que le modèle étendu rend lisible.",
        },
      ],
    },
    {
      id: "bipolaire",
      titre: "Le soutien : cadres bipolaires",
      blocs: [
        {
          b: "p",
          t: "Dans un débat, « parce que » compte autant que « mais ». Un témoin confirme une déclaration ; une analyse chimique soutient une thèse ; un règlement impose une condition préalable à une décision. Le soutien est une relation à part, qu'on ne peut pas coder comme une attaque d'une attaque sans la dénaturer.",
        },
        {
          b: "def",
          titre: "cadre bipolaire",
          t: [
            "Un **cadre d'argumentation bipolaire** (BAF, Cayrol et Lagasquie-Schiex, 2005) est un triplet ⟨A, R_att, R_sup⟩ : un ensemble A d'arguments, une relation d'**attaque** R_att et une relation de **soutien** R_sup sur A, qu'on suppose disjointes (une même paire d'arguments ne s'attaque pas et ne se soutient pas à la fois). Le graphe a deux sortes de flèches : celles qui nuisent, celles qui aident.",
            "Le soutien ne se définit pas une fois pour toutes : plusieurs **interprétations** coexistent, qui n'ajoutent pas les mêmes attaques dérivées.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Soutien simple", t: "a soutient b : a aide b, sans plus. L'interprétation du premier article de Cayrol et Lagasquie-Schiex (2005) : le soutien intervient dans les interactions avec l'attaque." },
            { titre: "Soutien déductif", t: "Si a est accepté, alors b l'est : a **entraîne** b (Boella, Gabbay, van der Torre et Villata, 2010). L'argument qui attaque b attaque donc aussi a." },
            { titre: "Soutien nécessaire", t: "b ne peut être accepté sans a : a est une **condition** de b (Nouioua et Risch, 2010). L'argument qui attaque a prive b de son appui et attaque donc aussi b." },
            { titre: "Soutien évidentiel", t: "Certains arguments sont des **évidences** (des observations, des faits prima facie) et en soutiennent d'autres ; un argument non évident n'est accepté que s'il est soutenu par une chaîne issue d'évidences (Oren et Norman, 2008)." },
          ],
        },
        {
          b: "h",
          t: "Les attaques dérivées",
        },
        {
          b: "p",
          t: "Soutien et attaque interagissent : on peut attaquer quelqu'un par ricochet. On les capte par des **attaques dérivées**, qu'on ajoute au graphe pour ensuite appliquer les sémantiques de Dung.",
        },
        {
          b: "def",
          titre: "attaque supportée",
          t: "Il y a une **attaque supportée** de a vers c quand une chaîne de soutiens part de a et finit par une attaque : a soutient b₁, b₁ soutient b₂, …, bₖ attaque c (avec k ≥ 1). En clair : a ne vise pas c directement, mais ce qu'il soutient le fait. En lecture **déductive** (accepter a entraîne accepter b), c'est une vraie attaque : accepter a, c'est accepter ce qui attaque c.",
        },
        {
          b: "def",
          titre: "attaque secondaire (ou étendue)",
          t: "Il y a une **attaque secondaire** de a vers c quand a attaque un argument b qui est suivi d'une chaîne de soutiens menant à c : a attaque b₀, b₀ soutient b₁, …, bₖ₋₁ soutient c. En lecture **nécessaire** (c ne peut être accepté sans ce qui le soutient), détruire la base, c'est détruire c : a attaque c.",
        },
        {
          b: "def",
          titre: "attaque médiate",
          t: "Il y a une **attaque médiate** de d vers a quand a soutient (par une chaîne) un argument c que d attaque. En lecture **déductive** : si a entraîne c et que d réfute c, d réfute a. C'est le raisonnement par contraposition appliqué à l'attaque.",
        },
        {
          b: "piege",
          titre: "le choix de la lecture change le verdict",
          t: "Le même graphe donne des extensions différentes selon que l'on ajoute les attaques supportées seules, ou supportées et médiates (soutien déductif), ou secondaires (soutien nécessaire). Dire « le soutien » sans dire de quelle sorte, c'est laisser le modèle incomplet. Il faut demander à l'argument modélisé : accepter a **entraîne-t-il** b, ou **faut-il** a pour avoir b ?",
        },
        {
          b: "ex",
          titre: "le champignon (soutien déductif, attaque médiate)",
          t: "x : « ce champignon est une amanite phalloïde ». y : « il est toxique ». z : « des analyses prouvent qu'il n'est pas toxique ». On a x soutient y (une amanite phalloïde est toxique) et z attaque y. Sans soutien : x n'est attaqué par personne, il est accepté, et l'extension de base est {x, z}, qui contient un argument (x) dont la conséquence (y) est rejetée : étrange. Avec le soutien déductif : z attaque y, donc **médiatement** x. Le cadre dérivé a z→y et z→x, et l'extension de base est {z} : on abandonne x.",
        },
        {
          b: "dung",
          cadre: cad(["x", "y", "z"], "zy", "zx"),
          semantiques: ["base"],
          titre: "le champignon : le cadre dérivé",
          legende: "Les attaques sont celles du cadre dérivé : z attaque y (attaque d'origine) et z attaque x (attaque médiate, car x soutient y). L'extension de base est {z}. Le cadre sans attaque médiate (z attaque seulement y) donnerait {x, z}.",
        },
        {
          b: "ex",
          titre: "trois lectures d'un même graphe",
          t: "Arguments a, b, c, f. Soutien : a soutient b. Attaques : b attaque c ; f attaque b. (1) Si l'on **ignore le soutien**, f est accepté, b rejeté, c rétabli : l'extension de base est {a, c, f}. (2) Avec l'**attaque supportée** a→c seule : a est non attaqué et attaque c, donc c est rejeté : {a, f}. (3) En lecture **déductive**, on ajoute aussi l'attaque médiate f→a (f attaque b, que a soutient) : a est rejeté, b aussi, et la supportée a→c n'a plus de force puisque a est out ; c est rétabli, l'extension de base est {c, f}. Trois lectures, trois verdicts.",
        },
        {
          b: "dung",
          cadre: cad(["a", "b", "c", "f"], "bc", "fb", "ac"),
          semantiques: ["base"],
          titre: "lecture (2) : attaques d'origine et attaque supportée",
          legende: "b→c et f→b sont les attaques d'origine ; a→c est l'attaque supportée (a soutient b, b attaque c). L'extension de base est {a, f}. En lecture déductive, on ajoute f→a et l'extension devient {c, f}.",
        },
        {
          b: "ex",
          titre: "le quorum (soutien nécessaire, attaque secondaire)",
          t: "a : « le quorum est atteint ». b : « le vote est valide ». c : « la liste d'émargement montre qu'il manque des présents ». Le quorum est une **condition** du vote : a est un soutien nécessaire de b. c attaque a. Sans la lecture nécessaire, b n'est attaqué par personne et le cadre accepte {c, b} : un vote valide **sans** quorum. Avec l'attaque secondaire c→b (c attaque a, dont b dépend), l'extension de base est {c}.",
        },
        {
          b: "dung",
          cadre: cad(["a", "b", "c"], "ca", "cb"),
          semantiques: ["base"],
          titre: "le quorum : le cadre dérivé",
          legende: "c→a est l'attaque d'origine ; c→b est l'attaque secondaire (c attaque a, et a est une condition de b). L'extension de base est {c} : ni le quorum, ni le vote.",
        },
        {
          b: "h",
          t: "Sémantiques des cadres bipolaires",
        },
        {
          b: "p",
          t: "Une fois les attaques dérivées ajoutées, on applique les sémantiques de Dung (voir le chapitre « Les extensions »). Cayrol et Lagasquie-Schiex (2005) proposent aussi des notions d'admissibilité propres au cadre, qui diffèrent par ce qu'on exige en plus de la défense : l'**absence de conflit** direct (d-admissible), la **sûreté** (s-admissible : aucun argument de l'ensemble, ni aucun argument qu'il soutient, n'est attaqué par l'ensemble, directement ou par attaque dérivée), la **fermeture par le soutien** (c-admissible : si a est dans l'ensemble et soutient b, alors b y est aussi). Les extensions préférées, stables, etc. en découlent.",
        },
        {
          b: "rem",
          titre: "soutien n'est pas défense",
          t: "Un soutien ne **défend** pas : défendre b, c'est attaquer ses attaquants. Un soutien aide b à être accepté quand il l'est lui-même, mais il ne relève pas b d'une attaque (c'est pour cela qu'on introduit des attaques dérivées au lieu de le coder comme une défense). Le chapitre « La structure d'un argument » distinguait aussi les raisons **convergentes** (chacune soutient la conclusion) des raisons **liées** : un cadre bipolaire est plus fin que Dung, mais il ne distingue pas encore les soutiens conjoints (il faudrait des conditions d'acceptation, voir plus bas).",
        },
      ],
    },
    {
      id: "valeurs",
      titre: "Valeurs et auditoires : les cadres de Bench-Capon",
      blocs: [
        {
          b: "p",
          t: "Dans un débat pratique (« que faire ? »), l'adversaire ne se laisse pas convaincre quand l'argument touche une valeur qu'il ne place pas haut. Deux personnes raisonnables peuvent avoir les mêmes faits et pourtant diverger parce qu'elles classent autrement la sécurité, l'économie, le patrimoine. Perelman en avait fait l'objet de son étude de l'auditoire (voir le chapitre « Persuader : rhétorique et nouvelle rhétorique »). Trevor Bench-Capon (2003) la formalise dans les cadres de Dung.",
        },
        {
          b: "def",
          titre: "cadre à valeurs, audience",
          t: [
            "Un **cadre d'argumentation à valeurs** (VAF) est un quintuplet ⟨AR, R, V, val, P⟩ : un cadre de Dung ⟨AR, R⟩ ; un ensemble V de **valeurs** ; une fonction val qui associe à chaque argument la valeur qu'il promeut ; un ensemble P d'**audiences** possibles, chacune étant un **ordre strict total** sur V (sa hiérarchie de valeurs).",
            "Pour une audience a, on dit que A **bat** (défait) B, noté A →ₐ B, quand A attaque B **et que val(B) n'est pas préférée à val(A)** pour l'audience a. Autrement dit : l'attaque réussit sauf si l'audience tient plus à la valeur de la cible qu'à celle de l'attaquant. Si les deux arguments promeuvent la même valeur, l'attaque réussit toujours.",
            "Les **extensions de l'audience** a sont celles du cadre de Dung ⟨AR, →ₐ⟩ (le graphe des défaites). Bench-Capon travaille avec les extensions **préférées**.",
          ],
        },
        {
          b: "def",
          titre: "acceptation objective et subjective",
          t: [
            "Un argument est **objectivement acceptable** s'il appartient à **toutes** les extensions préférées de **toutes** les audiences : il tient, quelle que soit la hiérarchie des valeurs.",
            "Il est **subjectivement acceptable** s'il appartient à au moins une extension préférée d'au moins une audience : il tient pour certains.",
            "Il est **indéfendable** s'il n'appartient à aucune extension préférée d'aucune audience.",
          ],
        },
        {
          b: "thm",
          nom: "Bench-Capon, 2003 : les cadres sans cycle monovalué",
          t: "Si, dans le graphe d'attaques, aucun **cycle** n'est formé d'arguments qui promeuvent tous la **même valeur**, alors, pour chaque audience, le cadre ⟨AR, →ₐ⟩ a une **unique** extension préférée, qui est non vide et qui coïncide avec l'extension de base ; elle se calcule en temps polynomial.",
          preuve: "Fixons une audience a (un ordre total sur V). Si A₁ →ₐ A₂ →ₐ … →ₐ Aₙ →ₐ A₁ était un cycle de défaites, on aurait à chaque pas val(Aᵢ₊₁) non préférée à val(Aᵢ), c'est-à-dire val(Aᵢ) au moins aussi préférée que val(Aᵢ₊₁) (l'ordre est total) ; en bouclant, toutes les valeurs du cycle seraient égales : un cycle monovalué, exclu par hypothèse. Le graphe des défaites est donc sans cycle. Dans un cadre de Dung fini sans cycle, l'extension de base est l'unique extension complète, préférée et stable (chaque argument est atteint par induction sur son rang), et elle est non vide, puisqu'il existe un argument non attaqué (le graphe étant fini et sans cycle).",
        },
        {
          b: "rem",
          titre: "le cas des cycles monovalués",
          t: "Deux arguments qui s'attaquent mutuellement et promeuvent la **même** valeur s'attaquent à coup sûr pour toute audience : on retrouve le désaccord symétrique de Dung (deux extensions préférées {a} et {b}), que ni la hiérarchie des valeurs, ni rien d'autre ne tranche. Le conflit n'est alors plus un désaccord de valeurs, mais un désaccord de **faits**. Distinguer les deux est l'un des bénéfices du modèle.",
        },
        {
          b: "ex",
          titre: "le pont : cinq arguments, trois valeurs",
          t: [
            "Un conseil municipal discute du sort d'un vieux pont. Valeurs : la **sécurité** (S), le **patrimoine** (P), l'**économie** (E).",
            "a (S) : « Démolissons-le : il menace la sécurité. » b (P) : « Gardons-le : c'est un patrimoine classé. » c (E) : « Démolir coûte trop cher. » d (S) : « Une inspection a relevé des fissures sur deux piles. » e (S) : « Le pont est sûr : il tient depuis un siècle. »",
            "Attaques : a et b s'attaquent mutuellement (démolir ou garder) ; c attaque a ; b attaque c (le patrimoine a un coût que la ville assume) ; d attaque b et e ; personne n'attaque d.",
          ],
        },
        {
          b: "dung",
          cadre: cad(["a", "b", "c", "d", "e"], "ab", "ba", "ca", "bc", "db", "de"),
          semantiques: ["preferee"],
          titre: "le pont : le graphe des attaques",
          legende: "Sans audience, le graphe d'attaques de Dung ne permet pas de conclure : il donne les extensions préférées de l'ensemble des attaques, indépendamment des valeurs. Le graphe pertinent est celui des **défaites** de chaque audience.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Audience S > P > E", t: "Défaites : a→b, b→c, d→b, d→e (b→a échoue : S l'emporte sur P ; c→a échoue : S sur E). Extension préférée unique : {a, c, d}." },
            { titre: "Audience S > E > P", t: "Défaites : a→b, d→b, d→e (b→c échoue : E l'emporte sur P). Extension préférée unique : {a, c, d}." },
            { titre: "Audience P > S > E", t: "Défaites : b→a, b→c, d→e (d→b échoue : P l'emporte sur S). Extension préférée unique : {b, d}." },
            { titre: "Audience P > E > S", t: "Défaites : b→a, c→a, b→c, d→e (d→b échoue). Extension préférée unique : {b, d}." },
            { titre: "Audience E > S > P", t: "Défaites : a→b, c→a, d→b, d→e (b→c échoue : E l'emporte sur P). Extension préférée unique : {c, d}." },
            { titre: "Audience E > P > S", t: "Défaites : b→a, c→a, d→e (a→b échoue : P l'emporte sur S ; d→b échoue). Extension préférée unique : {b, c, d}." },
          ],
        },
        {
          b: "dung",
          cadre: cad(["a", "b", "c", "d", "e"], "ba", "ca", "de"),
          semantiques: ["preferee"],
          titre: "le pont, audience E > P > S : le graphe des défaites",
          legende: "Pour cette audience, a→b échoue (P l'emporte sur S) et b→c échoue (E l'emporte sur P). Il reste b→a, c→a et d→e. L'extension préférée, unique, est {b, c, d} : on garde le pont, on ne démolit pas pour des raisons de coût.",
        },
        {
          b: "retenir",
          titre: "le bilan du pont",
          t: [
            "**d** est objectivement acceptable : aucun argument ne l'attaque, il est dans toutes les extensions de toutes les audiences.",
            "**a**, **b** et **c** sont subjectivement acceptables : a tient quand la sécurité passe en premier (S > P > E et S > E > P), b quand le patrimoine passe en premier ou devant la sécurité (P > S > E, P > E > S, E > P > S), c pour quatre audiences sur six (toutes sauf celles où P est en tête).",
            "**e** est indéfendable : d l'attaque et promeut la même valeur (S), si bien que l'attaque réussit pour toute audience.",
            "Le cadre ne dit pas qui a raison : il dit **pour qui** chaque argument tient. C'est ce qu'on attend d'un débat de valeurs.",
          ],
        },
        {
          b: "rem",
          titre: "le même modèle, ailleurs",
          t: "Le modèle de Bench-Capon est lié au schéma du raisonnement pratique d'Atkinson, Bench-Capon et McBurney (chapitre « Les schémas d'argumentation, un par un ») : chaque argument « il faut faire A pour atteindre G, qui promeut V » porte une valeur, et les questions critiques du schéma fournissent les attaques. Kaci et van der Torre (2008) permettent à un argument de promouvoir plusieurs valeurs. L'exemple fondateur de Bench-Capon est un cas de philosophie du droit, où un diabétique prend sans permission l'insuline d'un autre pour survivre : la **vie** l'emporte-t-elle sur la **propriété** ? Chaque réponse définit une audience.",
        },
      ],
    },
    {
      id: "preferences",
      titre: "Préférences, et attaques sur les attaques",
      blocs: [
        {
          b: "p",
          t: "Les valeurs sont une manière de comparer les arguments. Le cas général est celui de la **préférence** : un argument est tenu pour plus fort qu'un autre. D'où vient-elle ? Elle peut venir de la source (un expert préféré à un profane), de la spécificité (la règle de l'exception l'emporte sur la règle générale), de la hiérarchie des normes (la Constitution sur la loi) ou des valeurs, comme ci-dessus.",
        },
        {
          b: "def",
          titre: "cadre à préférences (Amgoud et Cayrol, 2002)",
          t: [
            "Un **cadre d'argumentation à préférences** (PAF) est un triplet ⟨A, R, ⪰⟩ : un cadre de Dung et un **préordre** ⪰ sur les arguments (A ⪰ B se lit « A est au moins aussi fort que B » ; on note ≻ la préférence stricte).",
            "A **bat** (défait) B quand A **attaque** B et que B n'est **pas strictement préféré** à A. Une attaque d'un argument plus faible que sa cible **échoue**. On applique ensuite les sémantiques de Dung au graphe des défaites, non à celui des attaques.",
            "Amgoud et Cayrol le disent en termes de défense. Un argument **se défend** (tout seul) quand il est strictement préféré à chacun de ses attaquants : aucune attaque ne réussit contre lui. Un ensemble S **défend** A quand, contre tout argument qui défait A, S contient un argument qui le défait à son tour. C'est la défense de Dung, lue dans le graphe des défaites ; un argument non attaqué se défend trivialement.",
          ],
        },
        {
          b: "rem",
          titre: "valeurs et préférences",
          t: "Un cadre à valeurs est un cadre à préférences **pour une audience donnée** : la préférence entre arguments est induite par l'ordre des valeurs qu'ils promeuvent (A est plus fort que B quand val(A) est préférée à val(B)). Ce qui distingue Bench-Capon, c'est de quantifier sur les audiences et de définir l'acceptation objective et subjective.",
        },
        {
          b: "ex",
          titre: "une préférence qui tranche un désaccord",
          t: "Arguments a, b, c. Attaques : a et b s'attaquent mutuellement ; b attaque c. Sans préférence, il y a deux extensions préférées : {b} et {a, c}. Si b est strictement préféré à a (l'avis d'un spécialiste face à celui d'un amateur), l'attaque de a sur b échoue : il reste les défaites b→a et b→c, et l'unique extension de base est {b}.",
        },
        {
          b: "dung",
          cadre: cad(["a", "b", "c"], "ba", "bc"),
          semantiques: ["base", "preferee"],
          titre: "le graphe des défaites quand b ≻ a",
          legende: "L'attaque de a sur b n'a pas survécu à la préférence. Le cadre sans préférence aurait les attaques a→b, b→a et b→c : deux extensions préférées, {b} et {a, c}.",
        },
        {
          b: "piege",
          titre: "le défaut des préférences : des extensions en conflit",
          t: [
            "Si a attaque b et que b est préféré à a, **aucune défaite** ne subsiste : le graphe des défaites est vide, et {a, b} est une extension de base. Pourtant a **attaque** b : l'ensemble n'est pas sans conflit pour la relation d'attaque d'origine. Amgoud et Vesic (2011, 2014) proposent d'exiger que les extensions soient sans conflit pour la relation d'**attaque**, et de n'utiliser la défaite que pour la **défense**.",
            "Modgil (2009) en tire une leçon plus profonde : les préférences ne sont pas une donnée extérieure au débat, on peut en **discuter** : c'est le point de départ des attaques sur les attaques.",
          ],
        },
        {
          b: "h",
          t: "Attaquer une attaque : les cadres étendus de Modgil",
        },
        {
          b: "p",
          t: "Sanjay Modgil a d'abord proposé (2006) une **argumentation hiérarchique** : une pile de cadres de Dung, où les arguments d'un niveau portent sur les **préférences** entre les arguments du niveau inférieur et décident ainsi lesquelles de ses attaques réussissent. Le cadre étendu de 2009 fait tenir ces niveaux dans **un seul** cadre : un argument y attaque directement une attaque.",
        },
        {
          b: "def",
          titre: "cadre d'argumentation étendu (Modgil, 2009)",
          t: [
            "Un **cadre d'argumentation étendu** (EAF) est un triplet ⟨A, R, D⟩ : A les arguments, R ⊆ A × A l'attaque, et D ⊆ A × R une relation par laquelle un argument **attaque une attaque** (un couple de R).",
            "Intuition : un argument X qui attaque l'attaque (Y, Z) plaide que Z est préférable à Y, de sorte que l'attaque de Y sur Z n'est pas recevable. L'attaque (Y, Z) ne compte que si **aucun argument accepté ne l'attaque**. Contrainte de cohérence : si X attaque (Y, Z) et X′ attaque (Z, Y) (deux plaidoyers pour des préférences opposées), alors X et X′ s'attaquent mutuellement.",
            "Modgil montre que les EAF généralisent les cadres à préférences, et que les préférences elles-mêmes sont alors des **arguments** qu'on peut contester. Modgil et Prakken (2013) s'en servent pour fonder les préférences d'ASPIC+ (chapitre « L'argumentation déductive »).",
          ],
        },
        {
          b: "def",
          titre: "se ramener à Dung (méta-argumentation)",
          t: "Pour calculer, on remplace chaque attaque attaquée (Y, Z), dont l'attaquant est X, par un petit gadget d'arguments auxiliaires : Y attaque un argument **y**, **y** attaque un argument **z**, X attaque aussi **z**, et **z** attaque Z. Lecture : y est accepté exactement quand Y est rejeté ; z est accepté exactement quand Y est accepté et X rejeté ; z accepté, Z est attaqué. Ainsi, Y n'attaque réellement Z que si l'attaque n'est pas elle-même attaquée avec succès. L'idée remonte à Gabbay (2009) et à la méta-argumentation de Boella, Gabbay, van der Torre et Villata (2009), qui l'étendent à de nombreux autres cadres.",
        },
        {
          b: "ex",
          titre: "le désaccord qu'un spécialiste tranche",
          t: "Arguments a et b qui s'attaquent mutuellement, et un argument p (« le spécialiste préfère l'avis a ») qui attaque l'attaque de b sur a. On code l'attaque (b, a) par le gadget : b attaque y, y attaque z, p attaque z, z attaque a. L'attaque (a, b) reste directe. L'extension de base du cadre traduit est {a, p, y} : a est accepté, b rejeté (a l'attaque et rien ne la neutralise), exactement comme on le voulait. Sans p, il y aurait deux extensions préférées, {a, y} et {b, z}, qui correspondent aux deux issues du désaccord symétrique.",
        },
        {
          b: "dung",
          cadre: cad(["a", "b", "p", "y", "z"], "ab", "by", "yz", "pz", "za"),
          semantiques: ["base"],
          titre: "le gadget d'une attaque attaquée",
          legende: "a→b est une attaque ordinaire. L'attaque de b sur a est codée par b→y, y→z, z→a ; l'argument p attaque z (donc l'attaque de b sur a). L'extension de base est {a, p, y}. En enlevant p, on obtient deux extensions préférées, {a, y} et {b, z}.",
        },
        {
          b: "rem",
          titre: "attaque sur une attaque et coupure",
          t: "Une **coupure** (undercut) attaque le **lien d'inférence** d'un argument (voir le chapitre « La structure d'un argument ») ; une attaque sur une attaque conteste la **force** d'une attaque entre deux arguments. L'une porte sur l'argument, l'autre sur la relation : on peut les composer. Barringer, Gabbay et Woods (2005) avaient été les premiers à étudier des attaques de niveau supérieur dans les réseaux d'argumentation.",
        },
      ],
    },
    {
      id: "poids",
      titre: "Poids et probabilités",
      blocs: [
        {
          b: "p",
          t: "On peut préférer un langage de **poids** : « cette attaque est forte, celle-ci est faible » ; « cet argument est probable à 0,8 ». Deux familles : les cadres **pondérés**, où l'on donne un poids aux attaques, et les cadres **probabilistes**, où l'on donne une probabilité aux arguments.",
        },
        {
          b: "def",
          titre: "cadre pondéré et budget d'incohérence (Dunne et al., 2011)",
          t: [
            "Un **cadre pondéré** (Dunne, Hunter, McBurney, Parsons et Wooldridge, 2011) est un triplet ⟨A, →, w⟩ : un cadre de Dung et une fonction **w** qui donne à chaque attaque un poids strictement positif. Un poids élevé signifie qu'on tient beaucoup à cette attaque.",
            "Le **budget d'incohérence** β est la somme de poids d'attaques qu'on accepte d'**ignorer**. Un ensemble S est **β-admissible** (acceptation crédule au budget β) s'il existe un ensemble R d'attaques de poids total w(R) ≤ β tel que S est admissible dans le cadre ⟨A, → \\ R⟩. Plus β est grand, plus l'on tolère de désaccord, et plus d'arguments sont acceptables ; le **plus petit budget** pour lequel un argument devient acceptable mesure sa fragilité.",
          ],
        },
        {
          b: "ex",
          titre: "le triangle pondéré",
          t: "Arguments a, b, c. Attaques : a→b (poids 2), b→c (poids 1), c→a (poids 3). Le cycle impair n'a aucune extension non vide. Pour **b**, il suffit d'ignorer b→c (poids 1) : il reste a→b et c→a, c n'est plus attaqué, il rejette a, et {b, c} est admissible. Budget minimal : 1. Pour **c**, ignorer b→c suffit aussi : budget minimal 1. Pour **a**, ignorer c→a (poids 3) convient, mais ignorer a→b (poids 2) suffit : b n'est plus attaqué par a, il rejette c, qui ne peut plus attaquer a, et {a, b} est admissible. Budget minimal : 2. Dans ce graphe, a est donc l'argument le plus coûteux à accepter.",
        },
        {
          b: "dung",
          cadre: cad(["a", "b", "c"], "ab", "bc", "ca"),
          semantiques: ["base", "preferee"],
          titre: "le triangle sans budget",
          legende: "Sans rien ignorer, le cycle impair donne une seule extension préférée (le vide) et aucune extension stable. Ignorer b→c (poids 1) donne les attaques a→b et c→a : l'extension de base est {b, c} : c n'est plus attaqué, il rejette a, et c'est ce qui défend b.",
        },
        {
          b: "def",
          titre: "cadre probabiliste, par constellations (Li, Oren et Norman, 2011)",
          t: [
            "Dans l'approche **par constellations**, chaque argument a une **probabilité d'exister** (ou d'être présent dans le débat), supposée indépendante des autres ; une attaque n'existe que si ses deux extrémités existent. Chaque **sous-ensemble** d'arguments présents donne un cadre de Dung ordinaire, dont la probabilité est le produit des probabilités de présence et d'absence de chaque argument.",
            "La probabilité qu'un argument soit **accepté** dans une sémantique est la somme des probabilités des sous-cadres où il l'est.",
          ],
        },
        {
          b: "ex",
          titre: "un argument incertain face à un contradicteur incertain",
          t: "a existe avec la probabilité 0,8 ; b, qui attaque a, avec la probabilité 0,5. Pour que a soit dans l'extension de base, il faut que a existe (0,8) **et** que b n'existe pas (0,5) : 0,8 × 0,5 = 0,4. Si les deux existent, b n'est pas attaqué et vainc a ; si a n'existe pas, il n'est pas accepté.",
        },
        {
          b: "rem",
          titre: "l'approche épistémique",
          t: "L'approche **épistémique** (Thimm, 2012 ; Hunter, 2013) ne suppose pas qu'un argument existe ou non : elle assigne à chaque argument un **degré de croyance** dans [0, 1], assorti de contraintes de cohérence entre arguments qui s'attaquent. Par exemple, le postulat de rationalité exige que si P(a) > 0,5, alors tout attaquant b de a vérifie P(b) ≤ 0,5 : on ne croit pas fortement à deux thèses qui s'excluent. L'approche par constellations parle de l'**incertitude sur le débat** ; l'approche épistémique, de l'**incertitude sur les arguments**.",
        },
      ],
    },
    {
      id: "graduelles",
      titre: "Sémantiques graduelles : des degrés plutôt que des extensions",
      blocs: [
        {
          b: "p",
          t: "Les sémantiques d'extensions rendent un verdict tout ou rien. Les **sémantiques graduelles** évaluent chaque argument par un **degré** (un nombre) calculé à partir de la structure du graphe : plus un argument est attaqué par des arguments forts, plus il est faible. On peut ensuite **classer** les arguments, et décider d'un seuil.",
        },
        {
          b: "ex",
          titre: "l'ami, le critique et le restaurant",
          t: [
            "Un ami te dit que le nouveau restaurant du quartier est excellent (argument c). Un critique écrit qu'il est médiocre (argument b, qui attaque c). Tu apprends ensuite que ce critique n'y a jamais mangé (argument a, qui attaque b, et que personne n'attaque).",
            "Pour Dung, a rejette b, et c est **rétabli** : il est accepté exactement comme s'il n'avait jamais été attaqué. Le sens commun est plus nuancé : la critique, même discréditée, laisse une petite trace, et l'on croit l'ami un peu moins qu'avant. Une sémantique graduelle exprime cette nuance : a garde la note maximale, b est affaibli, c est rétabli **en partie** seulement (le calcul vient juste après, dans l'exemple de la chaîne).",
          ],
        },
        {
          b: "def",
          titre: "le h-catégoriseur (Besnard et Hunter, 2001)",
          t: [
            "Le **h-catégoriseur** donne à chaque argument A la valeur : h(A) = 1 / (1 + Σ h(B)), la somme portant sur les attaquants B de A. On lit : « le degré de A vaut un divisé par un plus la somme des degrés de ses attaquants ». Un argument non attaqué reçoit 1/(1 + 0) = **1** ; plus ses attaquants sont nombreux et forts, plus la somme grandit et plus le degré baisse, sans jamais atteindre 0.",
            "Besnard et Hunter l'ont défini sur des arbres d'arguments (chapitre « L'argumentation déductive ») ; Cayrol et Lagasquie-Schiex (2005, *Graduality in argumentation*) ont étudié une famille de **valuations locales** de la forme v(A) = g(h(v(B₁), …, v(Bₙ))), où h combine les valeurs des attaquants (somme, maximum…) et g est décroissante (par exemple 1/(1+x)). Quand le graphe a des cycles, la définition devient un **système d'équations**, qui a une solution unique (Pu, Luo, Zhang et Luo, 2014) que l'on calcule par itération depuis 1 : v₀ = 1, vₙ₊₁(A) = 1/(1 + Σ vₙ(B)).",
          ],
        },
        {
          b: "ex",
          titre: "une chaîne a → b → c",
          t: "C'est l'histoire du restaurant : a attaque b, qui attaque c. h(a) = 1 (non attaqué) ; h(b) = 1/(1 + h(a)) = 1/2 ; h(c) = 1/(1 + h(b)) = 1/(1 + 1/2) = 2/3. L'argument c, attaqué par un argument lui-même affaibli, est mieux classé que b : on retrouve la logique du rétablissement de Dung (a rejette b, qui ne peut plus attaquer c), mais avec des degrés : c n'est pas redevenu intact, il vaut 2/3 et non 1.",
        },
        {
          b: "ex",
          titre: "deux attaquants",
          t: "Deux arguments a et b, non attaqués, attaquent tous deux c. Alors h(c) = 1/(1 + 1 + 1) = **1/3**. Avec la variante où l'on combine par le **maximum** plutôt que par la somme, h(c) = 1/(1 + max(1, 1)) = 1/2 : la somme compte la multiplicité des attaquants, le maximum seulement le plus fort.",
        },
        {
          b: "ex",
          titre: "un petit graphe : trois attaquants",
          t: "Arguments a, b, c, d. Attaques : b→a, c→a, d→b. h(c) = h(d) = 1 (non attaqués) ; h(b) = 1/(1 + 1) = 1/2 ; h(a) = 1/(1 + h(b) + h(c)) = 1/(1 + 1/2 + 1) = 1/2,5 = **0,4**. En max : h(a) = 1/(1 + max(1/2, 1)) = 1/2.",
        },
        {
          b: "ex",
          titre: "un cycle : l'attaque mutuelle",
          t: "a et b s'attaquent mutuellement. Par symétrie, h(a) = h(b) = x, avec x = 1/(1 + x), soit x² + x − 1 = 0, d'où x = (√5 − 1)/2 ≈ **0,618** (l'inverse du nombre d'or). Le même résultat vaut pour un argument qui s'attaque lui-même (x = 1/(1 + x)), et pour un cycle impair de longueur 3, où les trois valeurs sont égales : le cycle ne départage personne et donne à chacun un degré moyen. L'itération depuis 1 donne les valeurs successives 1, 1/2, 2/3, 3/5, 5/8… qui convergent vers 0,618.",
        },
        {
          b: "piege",
          titre: "un degré n'est pas un verdict",
          t: [
            "On est tenté de lire « degré élevé » comme « accepté ». C'est faux dans les deux sens. Dans l'attaque mutuelle, a et b valent chacun 0,618, plus de la moitié, et pourtant aucun n'est dans l'extension de base, qui est vide. Inversement, un argument attaqué par un seul argument non attaqué est rejeté par toutes les sémantiques de Dung, et il vaut encore 1/2.",
            "Un degré n'est pas non plus une probabilité : les degrés de deux arguments qui s'attaquent ne s'additionnent pas pour faire 1 (ici, 0,618 + 0,618). Le degré sert à **comparer** des arguments du même graphe, non à dire s'il faut croire l'un d'eux.",
          ],
        },
        {
          b: "dung",
          cadre: cad(["a", "b", "c", "d"], "ba", "ca", "db"),
          semantiques: ["base"],
          titre: "le graphe des trois attaquants",
          legende: "c et d ne sont pas attaqués, b est rejeté par d, et a est rejeté par c : l'extension de base est {c, d}. Les degrés sont plus fins : h(a) = 0,4, h(b) = 0,5, h(c) = h(d) = 1.",
        },
        {
          b: "h",
          t: "Les sémantiques à base de rangs",
        },
        {
          b: "p",
          t: "Quand on ne cherche qu'un **ordre** (qui est plus fort que qui), le nombre n'importe pas : on parle de **sémantique de classement** (*ranking-based semantics*). Amgoud et Ben-Naim (2013) en proposent un cadre d'étude axiomatique : une sémantique de classement associe à chaque cadre de Dung un **préordre** sur ses arguments. Elles se jugent à des **principes**, dont voici les plus parlants (formulés informellement).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Abstraction", t: "Le classement ne dépend que de la **structure** du graphe, non du nom des arguments." },
            { titre: "Indépendance", t: "Le classement relatif de deux arguments ne dépend que de la partie du graphe qui leur est connectée." },
            { titre: "Priorité du vide", t: "Un argument non attaqué est strictement mieux classé qu'un argument attaqué." },
            { titre: "Priorité de la défense", t: "À nombre égal d'attaquants, un argument dont l'attaquant est lui-même attaqué (donc **défendu**) vaut mieux qu'un argument dont l'attaquant ne l'est pas." },
            { titre: "Priorité de cardinalité", t: "Moins un argument a d'attaquants, mieux il est classé." },
            { titre: "Priorité de qualité", t: "Un argument dont les attaquants sont plus faibles est mieux classé." },
          ],
        },
        {
          b: "thm",
          nom: "priorité de cardinalité et de qualité : un conflit",
          t: "Les principes de **cardinalité** et de **qualité** ne peuvent pas être satisfaits ensemble par une même sémantique : ils donnent des verdicts opposés sur certains cadres.",
          preuve: "Soit a attaqué par un seul argument, lui-même fort (non attaqué), et b attaqué par deux arguments faibles (chacun attaqué par plusieurs arguments non attaqués). La cardinalité place a avant b (un attaquant contre deux) ; la qualité place b avant a (des attaquants plus faibles). Une sémantique ne peut satisfaire les deux.",
        },
        {
          b: "ex",
          titre: "le h-catégoriseur tranche le conflit en comparant",
          t: "Cas 1 : a est attaqué par un argument non attaqué, h(a) = 1/2 ; b est attaqué par trois arguments, chacun attaqué par un argument non attaqué : chaque attaquant vaut 1/2, la somme est 3/2, h(b) = 1/(1 + 3/2) = **0,4** : a est mieux classé que b (cardinalité l'emporte). Cas 2 : c est attaqué par un argument non attaqué : h(c) = 1/2 ; d est attaqué par deux arguments, chacun attaqué par deux arguments non attaqués : chaque attaquant vaut 1/3, la somme est 2/3, h(d) = 1/(1 + 2/3) = **3/5 = 0,6** : d est mieux classé que c (qualité l'emporte). Le h-catégoriseur se comporte comme un **compromis** : il compte les attaquants et leur force, et selon les cas penche d'un côté ou de l'autre.",
        },
        {
          b: "def",
          titre: "la sémantique fondée sur le fardeau (Matt et Toni, 2008)",
          t: "Pour chaque argument A, on calcule le **nombre-fardeau** Bur⁰(A) = 1, puis Burⁱ(A) = 1 + Σ 1/Burⁱ⁻¹(B) sur les attaquants B de A. Un argument est **mieux classé** qu'un autre quand la suite de ses nombres-fardeau est **plus petite** dans l'ordre lexicographique (on compare au premier rang où elles diffèrent). Amgoud et Ben-Naim (2013) l'étudient dans leur cadre. Sur la chaîne a→b→c : a a la suite (1, 1, 1, …) ; b (1, 2, 2, …) ; c (1, 2, 1,5, 1,5, …). c est mieux classé que b, comme avec le h-catégoriseur : le premier rang où elles diffèrent est le troisième, où 1,5 < 2.",
        },
        {
          b: "h",
          t: "Avec des soutiens : DF-QuAD",
        },
        {
          b: "def",
          titre: "DF-QuAD (Rago, Toni, Aurisicchio et Baroni, 2016)",
          t: "Chaque argument a un **poids de base** b dans [0, 1]. On combine les forces des attaquants par F(v₁, …, vₙ) = 1 − (1 − v₁) × … × (1 − vₙ) (la force combinée croît avec chaque attaquant, sans jamais dépasser 1) ; on fait de même pour les soutiens. Soit Va la force combinée des attaquants et Vs celle des soutiens. Si Va ≥ Vs, la force finale est b − b × (Va − Vs) ; sinon b + (1 − b) × (Vs − Va). Les soutiens poussent donc vers 1, les attaques vers 0, dans la proportion de leur écart.",
        },
        {
          b: "ex",
          titre: "un argument attaqué deux fois, soutenu une fois",
          t: "Poids de base 0,5 ; deux attaquants de forces 0,6 et 0,5 ; un soutien de force 0,4. Va = 1 − 0,4 × 0,5 = 0,8 ; Vs = 0,4. Comme Va ≥ Vs, la force finale vaut 0,5 − 0,5 × (0,8 − 0,4) = 0,5 − 0,2 = **0,3**.",
        },
        {
          b: "retenir",
          titre: "les sémantiques graduelles",
          t: [
            "Elles donnent à chaque argument un **degré** au lieu d'un verdict : un argument défendu reste marqué par l'attaque qu'il a subie.",
            "h-catégoriseur : h(A) = 1 / (1 + somme des degrés des attaquants) ; non attaqué, 1 ; un cycle se calcule par itération depuis 1.",
            "Un degré sert à **classer** (sémantiques de classement, principes d'Amgoud et Ben-Naim), non à décider seul de l'acceptation.",
            "Avec des soutiens et des poids de base, DF-QuAD pousse vers 1 ce que les soutiens portent, vers 0 ce que les attaques frappent.",
          ],
        },
      ],
    },
    {
      id: "adf",
      titre: "Les cadres dialectiques abstraits",
      blocs: [
        {
          b: "p",
          t: "Tous ces raffinements (soutien, préférence, poids…) ont le même défaut : à chaque fois, on invente un nouveau cadre et de nouvelles sémantiques. Brewka et Woltran (2010) proposent un langage unique, plus général : au lieu d'une seule relation d'attaque, **chaque nœud porte sa propre condition d'acceptation**, qui dit à quelles conditions sur ses parents il est accepté.",
        },
        {
          b: "def",
          titre: "cadre dialectique abstrait (ADF)",
          t: [
            "Un **cadre dialectique abstrait** est un triplet ⟨S, L, C⟩ : S un ensemble de **nœuds** (arguments, énoncés), L ⊆ S × S des **liens** (les « parents » de s sont les nœuds t avec (t, s) ∈ L), et C = {φₛ} une **condition d'acceptation** φₛ par nœud : une formule propositionnelle sur les seuls parents de s.",
            "Un argument de Dung a pour condition « aucun attaquant n'est accepté » : pour a attaqué par b et c, φₐ est $¬b ∧ ¬c$. Un nœud sans parent a pour condition « toujours vrai » (ou « toujours faux »).",
          ],
        },
        {
          b: "ex",
          titre: "des conditions variées",
          t: "Attaque conjointe : φᵣ = $¬p ∨ ¬q$ (r est rejeté seulement si p et q sont **tous deux** acceptés : il faut les deux attaquants ensemble pour le faire tomber). Soutien nécessaire : φ_b = $a$ (b ne tient que si a est accepté). Soutien suffisant : φ_b = $a ∨ c$. Un mélange d'attaque et de soutien : φ_s = $q ∧ ¬r$.",
        },
        {
          b: "p",
          t: "L'ADF contient donc, comme cas particuliers, les cadres de Dung (condition : tous les attaquants rejetés), les cadres bipolaires (conditions sur les attaquants et les soutiens, avec les lectures voulues), et Carneades, que la section suivante présente (Brewka et Gordon, 2010).",
        },
      ],
    },
    {
      id: "adf-semantique",
      titre: "Sémantiques des cadres dialectiques",
      blocs: [
        {
          b: "p",
          t: "Dans Dung, on part d'ensembles d'arguments acceptés. Dans un ADF, on part d'**interprétations à trois valeurs** : chaque nœud est **vrai** (accepté), **faux** (rejeté) ou **indéterminé**. Une interprétation v est plus **informative** (notée ≤ᵢ) qu'une autre quand elle ne fait que décider des nœuds qu'elle laissait indéterminés ; v est **bivaluée** quand elle ne laisse aucun nœud indéterminé.",
        },
        {
          b: "def",
          titre: "l'opérateur Γ",
          t: "Pour une interprétation v, Γ(v) donne à chaque nœud s la valeur **vrai** si φₛ est vrai pour **toutes** les façons de compléter v (en décidant les nœuds indéterminés), **faux** si φₛ est faux pour **toutes**, et **indéterminé** sinon. Ce n'est pas le calcul des tables de Kleene : il peut décider une condition comme $q ∨ ¬q$ que Kleene laisserait indéterminée.",
        },
        {
          b: "def",
          titre: "les sémantiques",
          t: [
            "**Fondée** : le plus petit point fixe de Γ, obtenu en partant de l'interprétation où tout est indéterminé et en appliquant Γ jusqu'à stabilité. C'est l'analogue de l'extension de base de Dung.",
            "**Admissible** : v est admissible quand v ≤ᵢ Γ(v) (tout ce que v décide, Γ le confirme). **Préférée** : une interprétation admissible maximale pour ≤ᵢ.",
            "**Modèle** : une interprétation bivaluée v avec v = Γ(v), c'est-à-dire où chaque nœud vaut exactement ce que sa condition prescrit (la généralisation des extensions stables).",
          ],
        },
        {
          b: "ex",
          titre: "un ADF calculé",
          t: "Cinq nœuds. p : toujours vrai (sans parent). q : $p ∧ ¬r$. r : $¬t$. t : $¬r$. s : $q ∨ ¬q$. Fondée : on part de tout indéterminé. p est vrai ; s est vrai par Γ (toute complétion rend $q ∨ ¬q$ vrai) ; q dépend de r, qui dépend de t, qui dépend de r : le cycle r-t reste indéterminé, et q aussi. Donc la fondée décide p et s seulement. Préférées : deux interprétations maximales, l'une avec p, q, s, t vrais et r faux, l'autre avec p, r, s vrais et q, t faux. Ce sont aussi les deux **modèles**.",
        },
        {
          b: "ex",
          titre: "le soutien circulaire",
          t: "Deux nœuds p et q, avec φₚ = $q$ et φ_q = $p$ : chacun n'est accepté que si l'autre l'est. L'interprétation fondée laisse tout indéterminé : rien n'ancre l'acceptation. Il y a pourtant **deux modèles**, tout faux et tout vrai, et deux préférées. Les sémantiques de Dung n'ont pas ce cas (pas de soutien), mais il est typique du raisonnement par soutien : c'est le **soutien circulaire**. La fondée le refuse (elle exige une **justification extérieure** au cycle), les modèles l'admettent.",
        },
        {
          b: "ex",
          titre: "Dung dans un ADF",
          t: "La chaîne a → b → c devient : φₐ = toujours vrai, φ_b = $¬a$, φ_c = $¬b$. La fondée donne a vrai, b faux, c vrai : l'extension de base de Dung, {a, c}. Et les modèles sont les extensions stables.",
        },
        {
          b: "rem",
          titre: "pourquoi s'en préoccuper",
          t: "L'intérêt n'est pas de calculer à la main des ADF de cinq nœuds, mais de voir que **le vocabulaire de l'argumentation est un langage de conditions d'acceptation** : l'attaque, le soutien, la préférence, la preuve sont des cas de conditions. Des solveurs (par exemple pour les sémantiques d'ADF) existent, et l'on dispose de variantes à liens pondérés ou probabilistes.",
        },
      ],
    },
    {
      id: "carneades",
      titre: "Carneades : la preuve selon le droit",
      blocs: [
        {
          b: "p",
          t: "Dung et ses extensions disent **quels arguments tiennent** ; elles ne disent pas **combien il faut de preuve**. Or, devant un tribunal ou dans une délibération, la question est : cette thèse est-elle **suffisamment** établie pour la tâche en cours ? Carneades (Gordon, Prakken et Walton, 2007) répond avec le **fardeau de la preuve** et des **standards de preuve**. Le nom rend hommage au philosophe sceptique Carnéade de Cyrène, qui plaidait d'un côté un jour, de l'autre le lendemain.",
        },
        {
          b: "def",
          titre: "le modèle de Carneades",
          t: [
            "Un **argument** a des **prémisses** de trois sortes : **ordinaires** (qu'il faut établir), **hypothèses** (tenues pour acquises tant qu'on ne les conteste pas) et **exceptions** (qui, si elles sont établies, bloquent l'argument). Il est **pour** ou **contre** une conclusion et reçoit un **poids**, qu'on traite comme un nombre dans [0, 1] (il dépend de l'auditoire).",
            "Un argument est **applicable** quand ses prémisses ordinaires et hypothèses sont acceptées et qu'aucune exception ne l'est.",
            "Pour chaque question, on fixe un **standard de preuve**, qui dit à quelle condition les arguments applicables (pour et contre) suffisent à tenir la conclusion pour établie. La charge de la preuve désigne **qui** doit atteindre le standard : le demandeur.",
          ],
        },
        {
          b: "p",
          t: "Ce modèle est celui des **schémas** et des **questions critiques** (voir le chapitre « Les schémas d'argumentation, un par un ») : un schéma fournit des prémisses, ses questions critiques fournissent les exceptions et les contre-arguments, et les standards disent combien tout cela pèse.",
        },
        {
          b: "def",
          titre: "les standards de preuve (Gordon et Walton, 2006 et 2009)",
          t: "Soit P l'ensemble des arguments applicables pour la thèse, et C celui des arguments applicables contre, avec trois seuils α, β et γ (fixés par le contexte). Quatre standards forment une suite emboîtée, du plus souple au plus exigeant. **Scintilla of evidence** (SE) : il y a au moins un argument pour applicable. **Prépondérance de la preuve** (PE) : le poids maximal des arguments pour dépasse le poids maximal des arguments contre. **Preuve claire et convaincante** (CCE) : PE, et de plus le poids maximal pour dépasse α, et l'écart avec le meilleur contre dépasse β. **Au-delà du doute raisonnable** (BRD) : CCE, et de plus le poids maximal des arguments contre reste inférieur à γ. On convient que le maximum d'un ensemble vide vaut 0 ; BRD entraîne CCE, qui entraîne PE, qui entraîne SE. La **preuve concluante** (*Dialectical validity*, DV) est à part : au moins un argument pour applicable, et **aucun** contre applicable. Elle entraîne PE (donc SE), mais ne se compare pas à CCE ni à BRD, qui exigent des seuils de poids.",
        },
        {
          b: "ex",
          titre: "un dossier chiffré",
          t: "Poids pour : 0,6 et 0,8. Poids contre : 0,5 et 0,7. Seuils α = 0,7, β = 0,3, γ = 0,4 (tous les arguments applicables). SE : oui (il y a des arguments pour). DV : non (il y a des arguments contre). PE : oui (0,8 > 0,7). CCE : non, car l'écart 0,8 − 0,7 = 0,1 ne dépasse pas β = 0,3. BRD : non, puisque CCE n'est pas satisfait. Même dossier, des verdicts différents selon le contexte : une enquête préliminaire se contente de SE, une instance civile de PE, un procès pénal de BRD.",
        },
        {
          b: "rem",
          titre: "Carneades dans les sémantiques",
          t: "Brewka et Gordon (2010) montrent que Carneades se traduit en cadre dialectique abstrait : la condition d'acceptation d'une conclusion exprime le standard retenu sur les arguments applicables. C'est une raison de plus de voir l'ADF comme un langage commun.",
        },
      ],
    },
    {
      id: "choix",
      titre: "Choisir le cadre qui convient",
      blocs: [
        {
          b: "p",
          t: "Il n'y a pas un cadre qui fasse tout. La question à se poser est : **qu'est-ce que mon débat contient que Dung ne contient pas ?** Voici un guide.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Des arguments qui en aident d'autres", t: "Soutien : cadre bipolaire (en choisissant l'interprétation du soutien) ou ADF." },
            { titre: "Des valeurs en désaccord", t: "Cadre à valeurs : on garde l'auditoire explicite, et l'on dit ce qui est vrai pour tous (acceptation objective) ou pour certains (subjective)." },
            { titre: "Des sources plus ou moins fiables", t: "Cadre à préférences, avec le défaut d'Amgoud et Vesic en tête ; ou attaques sur les attaques si la préférence est elle-même discutée." },
            { titre: "Des attaques qu'on peut supporter", t: "Cadre pondéré avec budget d'incohérence : à quel prix tolère-t-on tel désaccord ?" },
            { titre: "Des arguments incertains", t: "Cadre probabiliste : constellations pour l'incertitude sur le débat, épistémique pour l'incertitude sur les arguments." },
            { titre: "Un classement plutôt qu'un verdict", t: "Sémantique graduelle ou de rangs, quand on cherche l'ordre de force plutôt que l'acceptation." },
            { titre: "Une décision juridique ou pratique", t: "Carneades : charge de la preuve et standard adapté à l'enjeu." },
            { titre: "Plusieurs besoins à la fois", t: "ADF : on écrit directement les conditions d'acceptation." },
          ],
        },
        {
          b: "piege",
          titre: "complexifier ne rend pas plus vrai",
          t: "Un modèle plus riche n'est pas meilleur par lui-même : chaque nouvel ingrédient (valeur, poids, probabilité) est une donnée qu'il faut **justifier**. Un poids de 0,8 n'a de sens que si l'on sait d'où il vient. Si les chiffres sont inventés, le calcul n'ajoute que de l'apparence de rigueur.",
        },
        {
          b: "retenir",
          t: [
            "Dung ne connaît ni le soutien, ni la force, ni la valeur, ni le degré, ni le standard de preuve.",
            "Soutien : attaques supportées, secondaires, médiates ; le soutien n'est pas une défense.",
            "Valeurs : une extension par auditoire ; objectivement acceptable ou seulement subjectivement.",
            "Préférences : une attaque plus faible que sa cible échoue ; le défaut d'Amgoud et Vesic oblige à distinguer attaque et défaite.",
            "Poids et probabilités : budget d'incohérence ; constellations et épistémique.",
            "Graduelles : le h-catégoriseur 1 / (1 + somme des attaquants) ; rangs et principes ; cardinalité et qualité incompatibles.",
            "ADF : une condition d'acceptation par nœud, l'opérateur Γ, fondée, préférée, modèles.",
            "Carneades : SE, PE, CCE, BRD, du plus souple au plus exigeant ; DV (aucun contre) à part.",
          ],
        },
      ],
    },
  ],
  exercices: [
    qcm("h1", 1, ["limites", "bipolaire"], "Qu'est-ce que le cadre de Dung ne permet pas d'exprimer directement ?", [
      o("Qu'un argument en soutienne un autre.", "Dans Dung, toute flèche est une attaque : le soutien demande un cadre bipolaire.", true),
      o("Qu'un argument en attaque un autre.", "C'est la seule relation de Dung."),
      o("Qu'un argument en attaque plusieurs autres.", "Les attaques multiples sont des cas ordinaires."),
      o("Qu'un argument s'attaque lui-même.", "Les auto-attaques sont permises dans Dung."),
    ]),
    qcm("h2", 1, ["valeurs"], "Dans un cadre à valeurs, qu'appelle-t-on une audience ?", [
      o("Un ordre de préférence entre les valeurs promues par les arguments.", "L'audience décide quelle valeur l'emporte sur quelle autre, et donc quelles attaques réussissent.", true),
      o("L'ensemble des personnes qui lisent le débat.", "L'audience est un ordre sur les valeurs, non un groupe de personnes."),
      o("Le nombre d'arguments acceptés.", "Ce n'est pas une mesure d'acceptation."),
      o("Une extension préférée.", "Les extensions sont calculées après le choix de l'audience."),
    ]),
    vf("h3", 1, ["graduelles", "limites"], "Une sémantique d'extensions de Dung attribue à chaque argument un degré de force entre 0 et 1.", false, "Elle rend un verdict tout ou rien (dans l'extension ou non). Ce sont les sémantiques graduelles qui calculent des degrés."),
    qcm("h4", 1, ["carneades", "standards"], "Dans la suite emboîtée des standards de preuve de Carneades (SE, PE, CCE, BRD), lequel est le plus exigeant ?", [
      o("Au-delà du doute raisonnable.", "Il suppose les standards précédents, plus un seuil sur le meilleur argument contre.", true),
      o("Scintilla of evidence.", "C'est le plus souple : un seul argument pour applicable suffit."),
      o("Prépondérance de la preuve.", "Il suffit que le meilleur argument pour dépasse le meilleur contre."),
      o("Preuve claire et convaincante.", "Elle exige PE et deux seuils (α sur le meilleur argument pour, β sur l'écart), mais BRD ajoute encore un seuil sur le meilleur argument contre."),
    ]),
    vf("h5", 1, ["adf", "choix"], "Un cadre de Dung peut se traduire en cadre dialectique abstrait.", true, "Il suffit de donner à chaque argument la condition « aucun de ses attaquants n'est accepté »."),
    qcm("h6", 1, ["choix", "preferences"], "Les arguments du débat viennent de sources de fiabilité inégale. Quel cadre convient d'abord ?", [
      o("Un cadre à préférences.", "Il compare les arguments : une attaque d'une source faible sur une source forte échoue.", true),
      o("Un cadre de Dung simple.", "Il met toutes les attaques sur le même plan."),
      o("Un cadre bipolaire.", "Il traite du soutien, non de la fiabilité."),
      o("Un cadre probabiliste uniquement.", "Il serait mal adapté : la question est une comparaison, non une incertitude d'existence."),
    ]),
    qcm("h41", 1, ["graduelles"], "Que fournit une sémantique graduelle pour chaque argument d'un graphe ?", [
      o("Un degré, un nombre qui permet de le comparer aux autres arguments.", "C'est sa raison d'être : remplacer le verdict tout ou rien par une mesure.", true),
      o("Une extension qui le contient ou non.", "C'est ce que donnent les sémantiques d'extensions, qui rendent un verdict tout ou rien."),
      o("Une étiquette in, out ou undec.", "Les étiquetages de Dung n'ont que trois valeurs ; une sémantique graduelle en a une infinité."),
      o("La valeur que l'argument promeut.", "C'est la donnée d'un cadre à valeurs (Bench-Capon), non le résultat d'une sémantique graduelle."),
    ]),
    {
      id: "h7", niveau: 2, notions: ["derivees", "bipolaire"], type: "dung",
      cadre: cad(["x", "y", "z"], "zy", "zx"),
      semantique: "base",
      consigne: "Voici le cadre dérivé du champignon (z attaque y, et z attaque x par attaque médiate). Touche les arguments de l'extension de base.",
    },
    qcm("h8", 2, ["derivees"], "a soutient b, et b attaque c. Que dit l'attaque supportée ?", [
      o("a attaque c (par ricochet).", "La chaîne de soutiens de a finit par une attaque contre c.", true),
      o("c attaque a.", "L'attaque supportée va de a vers c, non l'inverse."),
      o("b est rejeté.", "Rien dans cette chaîne n'attaque b."),
      o("c soutient a.", "Aucune relation de soutien n'est dérivée de c vers a."),
    ]),
    qcm("h9", 2, ["derivees"], "a soutient b, avec un soutien nécessaire (b ne tient pas sans a). Un argument c attaque a. Que dit l'attaque secondaire ?", [
      o("c attaque aussi b.", "En détruisant la base de b, c détruit b : c'est l'attaque secondaire.", true),
      o("b attaque c.", "L'attaque secondaire part de c, non de b."),
      o("a attaque c.", "Aucune attaque nouvelle ne va de a vers c."),
      o("Rien : un soutien n'interagit jamais avec une attaque.", "Précisément, les attaques dérivées capturent cette interaction."),
    ]),
    qcm("h10", 2, ["valeurs"], "Selon Bench-Capon, quand un argument A défait-il un argument B ?", [
      o("A attaque B, et la valeur de B n'est pas préférée à celle de A dans l'audience.", "Une attaque échoue seulement quand la valeur de la cible est strictement préférée.", true),
      o("A attaque B, toujours.", "C'est la définition de Dung, sans valeurs."),
      o("La valeur de A est préférée à toute autre.", "La défaite exige aussi une attaque."),
      o("A et B promeuvent la même valeur, sans attaque.", "Sans attaque, il n'y a pas de défaite."),
    ]),
    qcm("h11", 2, ["preferences"], "Dans un cadre à préférences, a attaque b et b est strictement préféré à a. Que devient l'attaque dans le graphe de défaites ?", [
      o("Elle disparaît : elle échoue.", "La cible, strictement préférée, n'est pas battue.", true),
      o("Elle est renversée : b défait a.", "Rien n'oblige b à attaquer a."),
      o("Elle reste identique.", "Sinon, la préférence ne servirait à rien."),
      o("Elle devient un soutien.", "Une préférence ne transforme pas l'attaque en soutien."),
    ]),
    nb("h12", 2, ["graduelles"], "Deux arguments non attaqués attaquent un argument c. Avec le h-catégoriseur, h(c) = 1/n. Donne n.", 3, "h(c) = 1/(1 + 1 + 1) = 1/3, donc n = 3."),
    qcm("h13", 2, ["standards", "carneades"], "Qu'exige le standard de la scintilla d'évidence (SE) ?", [
      o("Au moins un argument pour applicable.", "C'est la condition minimale.", true),
      o("Aucun argument contre applicable.", "C'est la preuve concluante (DV)."),
      o("Que le meilleur argument pour dépasse le meilleur contre.", "C'est la prépondérance (PE)."),
      o("Que le meilleur argument contre reste sous un seuil.", "C'est une exigence du doute raisonnable (BRD)."),
    ]),
    {
      id: "h14", niveau: 2, notions: ["adf"], type: "evaluer",
      formule: "¬p ∨ ¬q", valuation: { p: true, q: true },
      consigne: "Un nœud r a pour condition d'acceptation $¬p ∨ ¬q$. Si ses deux parents p et q sont acceptés, quelle est la valeur de la condition ?",
    },
    nb("h42", 2, ["graduelles"], "L'ami, le critique et le restaurant : a (le critique n'y a jamais mangé) attaque b (la critique), qui attaque c (l'avis de l'ami). Calcule 3 × h(c) au h-catégoriseur.", 2, "h(a) = 1, car a n'est pas attaqué ; h(b) = 1/(1 + 1) = 1/2 ; h(c) = 1/(1 + 1/2) = 2/3. Donc 3 × h(c) = 2. L'avis de l'ami est rétabli en partie : il vaut 2/3, pas 1."),
    qcm("h15", 3, ["ponderes"], "Dans un cadre pondéré, que mesure le budget d'incohérence ?", [
      o("Le poids total des attaques qu'on accepte d'ignorer.", "Plus le budget est grand, plus on tolère de désaccord.", true),
      o("Le nombre d'arguments acceptés.", "Ce n'est pas un compte d'arguments."),
      o("La probabilité qu'un argument existe.", "C'est le cadre probabiliste."),
      o("Le nombre d'extensions.", "Le budget ne compte pas les extensions."),
    ]),
    {
      id: "h16", niveau: 3, notions: ["derivees"], type: "dung",
      cadre: cad(["a", "b", "c", "f"], "bc", "fb", "ac"),
      semantique: "base",
      consigne: "a soutient b ; b attaque c ; f attaque b. On ajoute l'attaque supportée a→c (lecture simple). Touche l'extension de base.",
    },
    {
      id: "h17", niveau: 3, notions: ["derivees"], type: "dung",
      cadre: cad(["a", "b", "c", "f"], "bc", "fb", "ac", "fa"),
      semantique: "base",
      consigne: "Même débat, en lecture déductive : on ajoute aussi l'attaque médiate f→a. Touche l'extension de base.",
    },
    {
      id: "h18", niveau: 3, notions: ["valeurs", "acceptation-valeurs"], type: "dung",
      cadre: cad(["a", "b", "c", "d", "e"], "ba", "ca", "de"),
      semantique: "preferee",
      consigne: "Graphe des défaites du pont pour l'audience E > P > S (b défait a, c défait a, d défait e). Touche une extension préférée.",
    },
    qcm("h19", 3, ["acceptation-valeurs"], "Dans le débat du pont, d appartient à l'extension préférée (unique) de chacune des six audiences. Que peut-on dire de d ?", [
      o("d est objectivement acceptable.", "Un argument accepté dans les extensions préférées de toutes les audiences est objectivement acceptable.", true),
      o("d est seulement subjectivement acceptable.", "Il l'est pour toutes les audiences, ce qui est plus fort."),
      o("d est indéfendable.", "Il est accepté partout, donc défendable."),
      o("d n'est pas attaqué.", "Cela ne se déduit pas : un argument peut être attaqué et pourtant accepté."),
    ]),
    qcm("h20", 3, ["acceptation-valeurs"], "Dans le même débat, e n'est dans aucune extension préférée, quelle que soit l'audience. Pourquoi ?", [
      o("d l'attaque, et e et d promeuvent la même valeur : aucune audience ne fait échouer cette attaque.", "Avec la même valeur, aucune préférence entre valeurs ne peut neutraliser l'attaque.", true),
      o("e n'a aucune valeur.", "Tous les arguments ont une valeur."),
      o("e est attaqué par plusieurs arguments.", "Il l'est par un seul, d."),
      o("e est préféré à d pour certaines audiences.", "S'il l'était, il serait accepté pour celles-là."),
    ]),
    {
      id: "h21", niveau: 3, notions: ["meta-attaques", "preferences"], type: "etiquetage",
      cadre: cad(["a", "b", "p", "y", "z"], "ab", "by", "yz", "pz", "za"),
      semantique: "base",
      consigne: "Traduction d'un cadre où p attaque l'attaque de b sur a. Étiquette chaque argument dans l'étiquetage de base.",
    },
    nb("h22", 3, ["ponderes"], "Cadre pondéré : a→b (poids 2), b→c (poids 1), c→a (poids 3). Quel est le plus petit budget pour lequel a devient acceptable (admissible) ?", 2, "Ignorer a→b (poids 2) suffit : b n'est plus attaqué par a, il rejette c, et {a, b} est admissible. Ignorer c→a coûterait 3."),
    nb("h23", 3, ["ponderes"], "a existe avec la probabilité 0,8 ; b, qui attaque a, avec la probabilité 0,5 (indépendants). Quelle est, en pourcentage, la probabilité que a soit dans l'extension de base ?", 40, "a existe (0,8) et b n'existe pas (0,5) : 0,8 × 0,5 = 0,4."),
    nb("h24", 3, ["graduelles"], "Arguments a, b, c, d ; attaques b→a, c→a, d→b. Calcule 100 × h(a) au h-catégoriseur.", 40, "h(c) = h(d) = 1 ; h(b) = 1/2 ; h(a) = 1/(1 + 1/2 + 1) = 0,4."),
    qcm("h43", 3, ["preferences"], "a et b s'attaquent mutuellement, et a est strictement préféré à b. Au sens d'Amgoud et Cayrol, quel argument se défend tout seul ?", [
      o("a : il est strictement préféré à son seul attaquant, dont l'attaque échoue.", "Se défendre seul, c'est être strictement préféré à chacun de ses attaquants.", true),
      o("b : il attaque a.", "Attaquer ne suffit pas : l'attaque de b sur a échoue, puisque a est préféré, et b ne l'emporte pas sur son attaquant."),
      o("Les deux.", "b n'est pas strictement préféré à a, donc il ne se défend pas seul."),
      o("Aucun.", "a se défend : aucune attaque ne réussit contre lui."),
    ]),
    vf("h44", 3, ["meta-attaques"], "Dans l'argumentation hiérarchique de Modgil (2006), les arguments d'un niveau portent sur les préférences entre les arguments du niveau inférieur.", true, "C'est le principe de la pile de cadres : un niveau décide, par ses préférences, quelles attaques du niveau inférieur réussissent. Le cadre étendu de 2009 réunit ces niveaux en un seul cadre où un argument attaque directement une attaque."),
    nb("h25", 4, ["graduelles"], "a et b s'attaquent mutuellement. On itère v₀ = 1, v₍ₙ₊₁₎ = 1/(1 + vₙ) (valeurs symétriques). Calcule 100 × v₃.", 60, "v₁ = 1/2, v₂ = 2/3, v₃ = 3/5 = 0,6. La suite converge vers 0,618."),
    {
      id: "h26", niveau: 4, notions: ["preferences"], type: "ensemble",
      cadre: cad(["a", "b"], "ab"),
      ensemble: ["a", "b"],
      consigne: "Dans le cadre d'attaques d'origine (a attaque b), classe l'ensemble {a, b}. C'est le défaut que corrigent Amgoud et Vesic.",
    },
    {
      id: "h27", niveau: 4, notions: ["adf-semantique"], type: "statut",
      formule: "q ∨ ¬q",
      consigne: "Dans un ADF, la condition $q ∨ ¬q$ est vraie pour toute complétion. Quel est son statut logique ?",
    },
    qcm("h28", 4, ["adf-semantique"], "Deux nœuds p et q avec φₚ = q et φ_q = p (soutien circulaire). Que donne l'interprétation fondée ?", [
      o("Tout reste indéterminé.", "Rien n'ancre l'acceptation hors du cycle.", true),
      o("p et q sont vrais.", "C'est un modèle, non l'interprétation fondée."),
      o("p et q sont faux.", "C'est aussi un modèle, mais la fondée ne décide rien."),
      o("p est vrai, q est faux.", "Ce n'est même pas un modèle."),
    ]),
    {
      id: "h29", niveau: 4, notions: ["valeurs", "acceptation-valeurs"], type: "acceptation",
      cadre: cad(["a", "b", "c", "d", "e"], "ab", "bc", "db", "de"),
      argument: "c", semantique: "preferee", mode: "sceptique",
      consigne: "Graphe des défaites du pont pour l'audience S > P > E. L'argument c est-il accepté sceptiquement dans les extensions préférées ?",
    },
    {
      id: "h30", niveau: 4, notions: ["meta-attaques"], type: "acceptation",
      cadre: cad(["a", "b", "p", "y", "z"], "ab", "by", "yz", "pz", "za"),
      argument: "b", semantique: "preferee", mode: "credule",
      consigne: "Cadre traduit avec p qui attaque l'attaque de b sur a. L'argument b est-il accepté crédulement dans les extensions préférées ?",
    },
    nb("h31", 4, ["rangs"], "b est attaqué par deux arguments, chacun attaqué par deux arguments non attaqués. Calcule 100 × h(b) au h-catégoriseur.", 60, "Chaque attaquant de b vaut 1/(1 + 1 + 1) = 1/3 ; h(b) = 1/(1 + 2/3) = 3/5."),
    qcm("h32", 4, ["rangs"], "Que dit le résultat d'incompatibilité sur les principes de cardinalité et de qualité ?", [
      o("Aucune sémantique de classement ne peut satisfaire les deux à la fois.", "Ils donnent des verdicts opposés sur certains cadres.", true),
      o("Toute sémantique satisfait les deux.", "Le résultat dit précisément le contraire."),
      o("Ils sont équivalents.", "Ils s'opposent."),
      o("Ils ne concernent que les cycles.", "Les conflits apparaissent déjà dans des graphes sans cycle."),
    ]),
    nb("h33", 4, ["graduelles"], "DF-QuAD : poids de base 0,5 ; attaquants de forces 0,6 et 0,5 ; un soutien de force 0,4. Calcule 100 × la force finale.", 30, "Va = 1 − 0,4 × 0,5 = 0,8 ; Vs = 0,4 ; 0,5 − 0,5 × (0,8 − 0,4) = 0,3."),
    qcm("h34", 4, ["adf"], "ADF : p toujours vrai ; q : p ∧ ¬r ; r : ¬t ; t : ¬r ; s : q ∨ ¬q. Quels nœuds l'interprétation fondée décide-t-elle ?", [
      o("p et s, tous deux vrais.", "q, r, t restent indéterminés à cause du cycle r-t ; s est vrai pour toute complétion.", true),
      o("p seulement.", "s est décidé par Γ car sa condition est vraie pour toute complétion."),
      o("p, q, r, s, t.", "Le cycle entre r et t reste indéterminé."),
      o("Aucun.", "p est sans parent et toujours vrai."),
    ]),
    nb("h35", 5, ["adf-semantique"], "Combien de modèles (interprétations bivaluées v = Γ(v)) a l'ADF où p : q et q : p ?", 2, "Tout faux et tout vrai."),
    qcm("h36", 5, ["carneades", "standards"], "Poids pour : 0,6 et 0,8 ; contre : 0,5 et 0,7 ; α = 0,7, β = 0,3, γ = 0,4. Quels standards sont satisfaits ?", [
      o("SE", "Il y a des arguments pour applicables.", true),
      o("PE", "0,8 > 0,7.", true),
      o("DV", "Il y a des arguments contre applicables."),
      o("CCE", "L'écart 0,8 − 0,7 = 0,1 ne dépasse pas β = 0,3."),
      o("BRD", "BRD suppose CCE."),
    ], true),
    qcm("h37", 5, ["carneades"], "Dans Carneades, que fait une exception établie dans les prémisses d'un argument ?", [
      o("Elle rend l'argument non applicable.", "Un argument est applicable seulement si aucune exception n'est acceptée.", true),
      o("Elle augmente son poids.", "Elle le bloque."),
      o("Elle déplace la charge de la preuve vers le défendeur.", "Elle ne fait pas cela."),
      o("Elle n'a aucun effet.", "Elle est justement conçue pour bloquer."),
    ]),
    qcm("h38", 5, ["choix"], "Dans un procès, on veut dire combien de preuve est nécessaire pour retenir une thèse. Quel cadre prend directement cela en charge ?", [
      o("Carneades, avec ses standards de preuve.", "Il fixe un standard adapté à l'enjeu et désigne qui porte la charge.", true),
      o("Dung, avec sa sémantique de base.", "Il ne dit rien du poids ni de la charge de preuve."),
      o("Un cadre bipolaire.", "Il ajoute le soutien, non les standards."),
      o("Un classement de rangs.", "Il ordonne les arguments mais ne décide pas d'un seuil."),
    ]),
    qcm("h39", 5, ["bipolaire", "adf"], "Comment écrit-on, dans un ADF, qu'un argument b n'est accepté que si a l'est (soutien nécessaire) ?", [
      o("φ_b = a.", "b est accepté si et seulement si a l'est.", true),
      o("φ_b = ¬a.", "C'est une attaque de a sur b."),
      o("φ_b = a ∨ b.", "Cette condition ne dépend pas strictement de a."),
      o("φ_a = b.", "C'est l'inverse."),
    ]),
    nb("h40", 5, ["ponderes"], "Arguments indépendants a (0,5), b (0,8), c (0,9) ; a attaque b, b attaque c. Quelle est, en pourcentage, la probabilité que c soit dans l'extension de base ?", 54, "c existe (0,9) et soit b est absent (0,2), soit b est présent mais battu par a présent (0,8 × 0,5 = 0,4) : 0,9 × 0,6 = 0,54."),
    vf("h45", 5, ["graduelles"], "Au h-catégoriseur, un argument dont le degré dépasse 1/2 appartient toujours à l'extension de base.", false, "Dans une attaque mutuelle, a et b valent chacun environ 0,618, et l'extension de base est vide. Le degré compare les arguments d'un même graphe ; il ne remplace pas le verdict d'une sémantique d'extensions."),
  ],
};
