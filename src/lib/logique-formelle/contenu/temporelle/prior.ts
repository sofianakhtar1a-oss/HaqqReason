import type { Chapitre, ModeleSaisi } from "../types";

/** Quatre instants en ligne (ordre strict, transitif) ; p vraie en t2 et t3, q vraie en t3 et t4. */
const ligne: ModeleSaisi = {
  mondes: ["t1", "t2", "t3", "t4"],
  relations: {
    "": [
      ["t1", "t2"], ["t1", "t3"], ["t1", "t4"],
      ["t2", "t3"], ["t2", "t4"],
      ["t3", "t4"],
    ],
  },
  valuation: { p: ["t2", "t3"], q: ["t3", "t4"] },
};

/** Trois instants t1 → t2 → t3 mais sans la flèche de t1 vers t3 : la relation n'est pas transitive. p vraie en t2 seulement. */
const nonTransitif: ModeleSaisi = {
  mondes: ["t1", "t2", "t3"],
  relations: { "": [["t1", "t2"], ["t2", "t3"]] },
  valuation: { p: ["t2"] },
};

/** Deux instants : t1 précède t2. p vraie en t2 : un instant sans futur. */
const fin2: ModeleSaisi = {
  mondes: ["t1", "t2"],
  relations: { "": [["t1", "t2"]] },
  valuation: { p: ["t2"] },
};

/** Un temps réflexif et transitif à deux instants : t1 se voit, voit t2, et t2 se voit. p vraie en t2. */
const reflexif2: ModeleSaisi = {
  mondes: ["t1", "t2"],
  relations: { "": [["t1", "t1"], ["t1", "t2"], ["t2", "t2"]] },
  valuation: { p: ["t2"] },
};

export const prior: Chapitre = {
  id: "prior",
  titre: "La logique des temps de Prior",
  resume:
    "G, F, H, P et leur dualité, le système minimal Kt, la sémantique sur des cadres, la traduction vers le premier ordre, et les opérateurs U et S de Kamp.",
  notions: [
    { id: "histoire", nom: "Prior (1957, 1967), Kripke et la naissance de la logique temporelle" },
    { id: "rescher-urquhart", nom: "Rescher et Urquhart (1971) et la logique de la succession des états" },
    { id: "langage", nom: "Le langage : F, P, G, H et leur lecture" },
    { id: "dualite", nom: "Dualité de F et G, de P et H" },
    { id: "lectures", nom: "Composer les opérateurs : FP, PF, FF, PP, GF, FG" },
    { id: "strict-reflexif", nom: "Futur strict et futur réflexif ; toujours, parfois" },
    { id: "semantique", nom: "Cadres (T, <), modèles et vérité en un instant" },
    { id: "kt-axiomes", nom: "Le système Kt : axiomes et règles" },
    { id: "interactions", nom: "Les axiomes d'interaction passé-futur" },
    { id: "derives", nom: "Théorèmes et lois dérivés de Kt" },
    { id: "nonlois", nom: "Formules non valides : ce que Kt ne prouve pas" },
    { id: "correction", nom: "Correction de Kt" },
    { id: "completude", nom: "Complétude de Kt et modèle canonique" },
    { id: "traduction", nom: "La traduction standard vers le premier ordre" },
    { id: "present-relatif", nom: "Le présent est relatif : tout instant est son propre présent" },
    { id: "pas-toujours", nom: "Pas suivant et toujours futur : R(G) = R(pas)⁺, GP et HF en version pas à pas" },
    { id: "datation", nom: "Logiques de la datation et du temps grammatical : T_t, Rescher et Garson" },
    { id: "quasi-constante", nom: "Maintenant et ici : quasi-constantes ; T_n et l'opérateur N de Kamp ; T_t comme @_t" },
    { id: "datation-grammatical", nom: "De la datation au temps grammatical : F p, P p définis par T_t et <" },
    { id: "theses-temps", nom: "Les thèses du temps : transitivité, simultanéité, distribution de T_t, permanence du passé" },
    { id: "until-since", nom: "Until et Since de Kamp" },
    { id: "kamp", nom: "Le théorème d'expressivité de Kamp" },
    { id: "y-precedent", nom: "Le précédent Y φ ≡ ⊥ S φ et les opérateurs de pas de Scott" },
    { id: "vonwright", nom: "Les connecteurs de von Wright : aussitôt après, puis" },
    { id: "anscombe", nom: "Le connecteur d'Anscombe : autrefois p et puis q" },
    { id: "reduction-us", nom: "Réduction de ces foncteurs à U et S (Kamp)" },
    { id: "metrique", nom: "Temps métrique : F_n, P_n, sémantique et lois" },
    { id: "extensions", nom: "Extensions : temps métrique, maintenant, instants nommés" },
    { id: "direction", nom: "G contre H, F contre P : la direction du temps" },
    { id: "homonymes-temps", nom: "P et F du temps, P et F du déontique" },
  ],
  sections: [
    {
      id: "naissance",
      titre: "Prior et la naissance de la logique temporelle",
      blocs: [
        {
          b: "histoire",
          titre: "Arthur Prior (1914-1969)",
          t: [
            "**Arthur Norman Prior**, logicien et philosophe néo-zélandais, pense dans les années 1950 à une logique où le temps du verbe est un opérateur. Inspiré par Diodore et par les logiciens médiévaux, et par la logique modale de C. I. Lewis, il en tire une logique du passé et du futur. Il donne d'abord des conférences à Oxford (les *John Locke Lectures*, 1955-1956), publiées en 1957 sous le titre *Time and Modality*. Dix ans plus tard, *Past, Present and Future* (1967) en est la grande synthèse ; les articles qui précèdent et suivent sont réunis dans *Papers on Time and Tense* (1968).",
            "Les modalités d'abord : Prior part de la modalité de Diodore (voir le chapitre « Le temps en logique ») et se demande quelles lois valent pour « il sera », « il a été », « il sera toujours », « il a toujours été ». Il propose des axiomes et il les compare aux systèmes modaux. Une grande partie de ses réflexions philosophiques porte sur la primauté du temps grammatical.",
          ],
        },
        {
          b: "p",
          t: "La sémantique vient d'ailleurs. Prior pense d'abord en termes d'axiomes, puis il en vient aux ordres d'instants à la lecture de Kripke : en 1958, Kripke lui écrit une lettre où il décrit un modèle de temps ramifié, avec des instants et une relation d'antériorité : c'est la même idée que celle qui donnera sa sémantique à la logique modale (voir « La sémantique de Kripke » dans la logique modale). Dès lors, la logique temporelle est la logique modale d'une relation, l'antériorité, avec un petit supplément : deux opérateurs de chaque sorte, l'un tourné vers le passé et l'autre vers l'avenir.",
        },
        {
          b: "rem",
          t: "Il y a des logiques temporelles bien plus tardives, nées de l'informatique : Pnueli (1977) montre que la vérification de programmes réactifs se dit avec des opérateurs de temps. C'est l'objet de LTL et de CTL. La logique du présent chapitre est celle du temps *du langage naturel*, avec passé et futur, et ses résultats sont les bases de tout le reste.",
        },
        {
          b: "histoire",
          titre: "Rescher, Urquhart et le premier manuel",
          t: "En 1971, **Nicholas Rescher** et **Alasdair Urquhart** publient *Temporal Logic* (Springer), le premier grand manuel du domaine : il présente systématiquement les logiques de la datation et celles du temps grammatical, et réunit les travaux de Prior, de Kamp et de leurs contemporains. Gardies range sous le nom de logique de la *succession des états du monde* un troisième courant, où des suites d'états tiennent lieu d'instants, et y associe Meredith, Prior, Rescher et Urquhart ; on y reconnaît l'ancêtre des structures de transitions de LTL et de CTL.",
        },
      ],
    },
    {
      id: "langage-section",
      titre: "Le langage : F, P, G, H",
      blocs: [
        {
          b: "def",
          titre: "langage de la logique temporelle de Prior",
          t: [
            "Les **formules** se construisent à partir des variables $p$, $q$, $r$… et de $⊥$ par les connecteurs de la logique propositionnelle, et par deux opérateurs unaires : $F φ$ (« il sera le cas que $φ$ ») et $P φ$ (« il a été le cas que $φ$ »).",
            "On définit les opérateurs duaux : $G φ ≝ ¬F¬φ$ (« il sera toujours le cas que $φ$ ») et $H φ ≝ ¬P¬φ$ (« il a toujours été le cas que $φ$ »). On écrit $G$ et $H$ comme s'ils étaient des opérateurs du langage, mais ce ne sont que des abréviations.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "F : « il sera le cas que »", t: "Un jour dans l'avenir, $φ$. Il suffit d'un instant futur." },
            { titre: "G : « il sera toujours le cas que »", t: "À tout instant futur, $φ$. C'est vrai à vide si l'on n'a pas d'avenir." },
            { titre: "P : « il a été le cas que »", t: "Un jour dans le passé, $φ$. Il suffit d'un instant passé." },
            { titre: "H : « il a toujours été le cas que »", t: "À tout instant passé, $φ$. C'est vrai à vide si l'on n'a pas de passé." },
          ],
        },
        {
          b: "p",
          t: "La **dualité** est celle de $∃$ et $∀$ : $F φ ≡ ¬G¬φ$, $P φ ≡ ¬H¬φ$, $G φ ≡ ¬F¬φ$, $H φ ≡ ¬P¬φ$. Comme $□$ et $◇$ en logique modale, $G$ est un « tous » et $F$ un « il existe » sur les instants futurs ; $H$ et $P$ les mêmes sur les instants passés. Un seul opérateur de chaque paire suffit donc ; en revanche, le passé ne se définit pas à partir du futur : $P$ et $H$ lisent la **converse** de la relation de $F$ et $G$, et c'est ce que le système Kt imposera.",
        },
        {
          b: "h",
          t: "Composer les opérateurs",
        },
        {
          b: "p",
          t: "En composant $F$ et $P$ on retrouve les temps du verbe, ce qui est tout l'intérêt. Un exemple : $p$ pour « Léa chante ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "$P p$", t: "« Léa a chanté » : passé simple, passé composé, imparfait (les nuances d'aspect sont perdues)." },
            { titre: "$F p$", t: "« Léa chantera » : futur simple." },
            { titre: "$P P p$", t: "« Léa avait chanté » : plus-que-parfait, le passé d'un passé." },
            { titre: "$F P p$", t: "« Léa aura chanté » : futur antérieur, le passé d'un futur." },
            { titre: "$P F p$", t: "« Léa devait chanter » : futur dans le passé (« elle devait chanter le lendemain »)." },
            { titre: "$F F p$", t: "« Léa chantera dans un futur d'un futur » : en temps transitif, c'est encore un futur." },
          ],
        },
        {
          b: "p",
          t: "Avec $G$ et $H$ : $G F p$ dit « à tout instant futur, il y aura encore $p$ » : $p$ revient sans cesse (dans les entiers, **infiniment souvent**). $F G p$ dit « un jour, $p$ sera vraie pour toujours » : $p$ est **vraie à partir d'un certain moment**. Ces deux formules n'ont pas le même sens : sur un temps linéaire, transitif et sans fin, $F G p$ entraîne $G F p$, mais la réciproque est fausse (le motif « $p$ ne cesse de revenir » n'est pas « $p$ finit par durer »). Dans « Les propriétés du temps », $F G p → G F p$ est l'axiome de la confluence, et en LTL ce sont les propriétés de récurrence et de persistance.",
        },
        {
          b: "h",
          t: "Strict ou réflexif ? « Toujours » et « parfois »",
        },
        {
          b: "p",
          t: "Chez Prior, $F$ et $G$ parlent de l'avenir **strict** : $G p$ ne dit rien de $p$ maintenant. Dans la langue, « toujours » inclut souvent le présent, et le « un jour » peut être le présent même. Pour dire « tout le temps, présent compris », on écrit $H p ∧ p ∧ G p$ ; pour « à un moment, présent compris », $P p ∨ p ∨ F p$. Ces deux abréviations (« toujours » et « parfois », présent compris) sont les versions tournées vers le passé *et* l'avenir ; leurs versions tournées vers l'avenir seul sont $p ∧ G p$ et $p ∨ F p$, les modalités de Diodore du chapitre « Le temps en logique ».",
        },
        {
          b: "piege",
          titre: "« toujours » ne se lit pas toujours G",
          t: "« Paris sera toujours la capitale » se dit $G p$ ou $p ∧ G p$ selon qu'on entend « dès demain » ou « aujourd'hui aussi ». Et dans un temps *ramifié* (voir « Le temps en logique »), $G p$ se lit « dans tous les avenirs possibles ». La première chose à faire quand on formalise est de décider si le présent est inclus.",
        },
        {
          b: "piege",
          titre: "G ou H, F ou P : la direction du temps",
          t: [
            "$G$ et $F$ regardent l'**avenir**, $H$ et $P$ le **passé** ; la lettre ne suffit pas à fixer le sens, la direction compte. « Il pleuvra toujours » est $G p$ ; « il a toujours plu » est $H p$ ; ces deux phrases n'ont aucun rapport logique. Sur un temps qui a un début (comme ℕ), $H p$ est vraie à l'origine, faute de passé, alors que $G p$ y dit quelque chose de substantiel.",
            "Les lettres $P$ et $F$ ne sont pas à lire « possible » et « faux » : $P$ vient de *past* et $F$ de *future*. Elles ont d'autres sens dans d'autres logiques du site : en logique déontique, $P$ est « permis » et $F$ « interdit » (voir « Obligation, permission, interdiction »). Les deux familles ne se mélangent pas : *O p → P p* (l'obligatoire est permis) n'a pas d'équivalent pour le temps, où $G p → F p$ n'est valide que si le temps a un avenir."
          ]
        },
        {
          b: "retenir",
          t: [
            "$F$ et $P$ sont primitifs ; G ≝ ¬F¬ et H ≝ ¬P¬.",
            "$F$ et $G$ parlent de l'avenir strict, $P$ et $H$ du passé strict.",
            "Les temps du verbe se composent : P P plus-que-parfait, F P futur antérieur, P F futur dans le passé.",
            "$G F p$ : $p$ revient toujours ; $F G p$ : $p$ finira par durer.",
          ],
        },
      ],
    },
    {
      id: "semantique-section",
      titre: "La sémantique : cadres et modèles",
      blocs: [
        {
          b: "def",
          titre: "cadre, modèle et vérité",
          t: [
            "Un **cadre** (de temps) est un couple (T, <) où T est un ensemble non vide d'instants et < une relation sur T, lue « est antérieur à ». Un **modèle** ajoute une **valuation** V qui dit, pour chaque variable, en quels instants elle est vraie.",
            "La vérité M, t ⊨ φ se définit par induction : $p$ est vraie en $t$ si t ∈ V(p) ; $¬$, $∧$, $∨$, $→$ comme d'habitude ; $F φ$ est vraie en $t$ s'il existe $u$ avec t < u et M, u ⊨ φ ; $P φ$ est vraie en $t$ s'il existe $u$ avec u < t et M, u ⊨ φ. Il en résulte que $G φ$ est vraie en $t$ si $φ$ l'est en tout $u$ tel que t < u, et que $H φ$ l'est si $φ$ l'est en tout $u$ tel que u < t.",
          ],
        },
        {
          b: "p",
          t: "Cette sémantique est celle de la logique modale pour la relation < (le futur) et sa **converse** > (le passé) : $G$ et $F$ sont $□$ et $◇$ de <, $H$ et $P$ sont $□$ et $◇$ de >. Le chapitre « La sémantique de Kripke » (logique modale) a défini cadres, modèles, validité sur un cadre ; on s'en sert ici sans les redéfinir. Une formule est **valide sur un cadre** si elle est vraie en tout instant de tout modèle bâti sur lui ; elle est **valide** (dans Kt) si elle l'est sur tous les cadres. Un bloc interactif montre un modèle à quatre instants.",
        },
        {
          b: "kripke",
          modele: ligne,
          formules: ["F p", "G p", "P p", "H p", "P p ∧ F q", "G(p → q)"],
          titre: "Quatre instants en ligne",
          legende: "t1 < t2 < t3 < t4, avec $p$ vraie en t2 et t3 et $q$ en t3 et t4. $F p$ est vraie en t1 et t2 seulement : après t3, $p$ ne revient plus. $G p$ n'est vraie qu'en t4, par vacuité. $H p$ n'est vraie qu'en t1, où il n'y a pas de passé. $P p ∧ F q$ est vraie en t3 : $p$ était vraie en t2 et $q$ sera vraie en t4.",
        },
        {
          b: "piege",
          titre: "le dernier et le premier instant",
          t: "Dans un modèle fini, le dernier instant n'a pas d'avenir : $G φ$ y est vraie pour tout $φ$, même $⊥$, et $F φ$ y est fausse pour tout $φ$. De même $H φ$ est vraie au premier instant. C'est la même vacuité que celle de $□$ sans successeur en logique modale. Ce n'est pas une anomalie du modèle : c'est ce que dit la définition. Pour avoir un temps sans fin, on exige un axiome (voir « Les propriétés du temps »).",
        },
        {
          b: "rem",
          titre: "le présent est relatif",
          t: "Le « présent » d'une formule temporelle n'est pas un instant privilégié de l'univers : c'est l'instant où on l'évalue. Chaque instant du cadre est le présent d'une évaluation, et $P φ$ comme $F φ$ se lisent toujours relativement à lui. « Le présent » est donc un indice, comme « ici » ou « maintenant » dans la langue : tout instant est son propre présent.",
        },
        {
          b: "rem",
          titre: "le pas suivant et le toujours futur",
          t: [
            "Prenons pour opérateur de base le **pas suivant** : *□φ* « φ est vraie à tout instant successeur immédiat » (en LTL, c'est $X$), avec son dual *◇φ*, et leurs symétriques tournés vers le passé *□⁻¹* et *◇⁻¹*. L'opérateur « toujours dans le futur » est alors celui de la **fermeture transitive** de la relation de succession : R($G$) = R(□)⁺, la plus petite relation transitive qui la contient. Il en découle que *G φ → □φ* et que *◇◇φ → F φ* sont valides.",
            "Les deux interactions entre pas suivant et pas précédent, *φ → □◇⁻¹φ* (ce qui est vrai maintenant sera, au pas suivant, vrai « au pas précédent ») et *φ → □⁻¹◇φ*, sont les axiomes (GP) et (HF) de Prior, en version « pas à pas ».",
          ],
        },
      ],
    },
    {
      id: "kt-section",
      titre: "Le système minimal Kt",
      blocs: [
        {
          b: "def",
          titre: "le système Kt",
          t: [
            "Le système **Kt** (« K temporel ») a pour axiomes : (PC) toutes les tautologies de la logique propositionnelle (en substituant n'importe quelle formule temporelle à leurs variables) ; (K_G) $G(p → q) → (G p → G q)$ ; (K_H) $H(p → q) → (H p → H q)$ ; (GP) $p → G P p$ ; (HF) $p → H F p$.",
            "Ses règles sont : le modus ponens ; la **nécessitation** pour $G$ (de $⊢ φ$ on tire $⊢ G φ$, où $⊢ φ$ se lit « $φ$ est un théorème » ; voir « Le système K » de la logique modale) et pour $H$ (de $⊢ φ$ on tire $⊢ H φ$) ; la substitution uniforme (ou des axiomes pris sous forme de schémas).",
          ],
        },
        {
          b: "p",
          t: "Les deux premiers axiomes sont l'axiome K de la logique modale (voir « Le système K ») pour chacun des deux sens du temps. Ils donnent à $G$ et $H$ le comportement d'un « tous ». Les deux autres sont propres au temps : ce sont les **axiomes d'interaction** qui relient le passé et le futur.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(GP) : $p → G P p$", t: "Si $p$ est vraie maintenant, alors à tout instant futur, il aura été le cas que $p$. Ce qui est vrai maintenant sera toujours passé plus tard. Il faut que la relation « passé » soit la converse de « futur »." },
            { titre: "(HF) : $p → H F p$", t: "Si $p$ est vraie maintenant, alors à tout instant passé, il sera le cas que $p$. Ce qui est vrai maintenant a toujours été à venir. Même idée dans l'autre sens." },
          ],
        },
        {
          b: "p",
          t: "Ces deux axiomes sont le prix de la lecture de $P$ et $H$ comme **converse** de $F$ et $G$. Sans eux, on aurait deux modalités indépendantes. Voici des théorèmes de Kt : les premiers viennent de K seul, les deux derniers des axiomes d'interaction.",
        },
        {
          b: "liste",
          items: [
            "$G(p ∧ q) ↔ (G p ∧ G q)$ et $H(p ∧ q) ↔ (H p ∧ H q)$ : $G$ et $H$ distribuent sur $∧$.",
            "$F(p ∨ q) ↔ (F p ∨ F q)$ et $P(p ∨ q) ↔ (P p ∨ P q)$ : $F$ et $P$ distribuent sur $∨$.",
            "$G(p → q) → (F p → F q)$ : si $q$ suit de $p$ à tout instant futur, un futur de $p$ est un futur de $q$.",
            "$(F p ∧ G q) → F(p ∧ q)$ : un futur de $p$, jamais démenti par $q$, est un futur de $p ∧ q$.",
            "$G ⊤$ et $¬F ⊥$ : il n'y a jamais de futur où $⊥$ est vraie.",
            "$F H p → p$ et $P G p → p$ : voir la preuve ci-dessous.",
          ],
          num: false,
        },
        {
          b: "thm",
          nom: "FHp → p et PGp → p sont des théorèmes de Kt",
          t: "$F H p → p$ et $P G p → p$ sont prouvables dans Kt.",
          preuve: [
            "On instancie (GP) en $¬p$ : $¬p → G P ¬p$. Par contraposition, $¬G P ¬p → p$. Comme $¬G P ¬p$ est $F ¬P ¬p$, soit $F H p$ (puisque $H p$ est $¬P ¬p$), on obtient $F H p → p$.",
            "On instancie (HF) en $¬p$ : $¬p → H F ¬p$, d'où $¬H F ¬p → p$, c'est-à-dire $P ¬F ¬p → p$, ou $P G p → p$.",
          ],
        },
        {
          b: "thm",
          nom: "Principe de symétrie passé-futur",
          t: "Si $φ$ est un théorème de Kt, son **image miroir** (obtenue en échangeant partout $F$ et $P$, donc $G$ et $H$) en est aussi un.",
          preuve: "Les axiomes de Kt sont stables par ce miroir : K_G et K_H s'échangent, (GP) et (HF) aussi, et les tautologies restent des tautologies. Les règles le sont aussi : la nécessitation pour $G$ devient celle pour $H$. Une preuve de $φ$ devient donc, ligne par ligne, une preuve de son image miroir. Sémantiquement, c'est dire que renverser le sens du temps (passer à la converse du cadre) échange le futur et le passé.",
        },
        {
          b: "rem",
          t: "Ces deux théorèmes ont une lecture sémantique directe. S'il y a un instant futur $u$ où $H p$ est vraie, alors $p$ est vraie à tout instant avant $u$, donc en $t$ lui-même, qui précède $u$. Le théorème dit la même chose que le fait que passé et futur soient converses.",
        },
        {
          b: "h",
          t: "Ce que Kt ne prouve pas",
        },
        {
          b: "p",
          t: "Kt est minimal : il n'impose rien à l'ordre. Les formules suivantes, très naturelles, n'en sont pas des théorèmes, et chacune se réfute par un petit modèle. Les propriétés de cadre qui les rendent valides sont étudiées dans « Les propriétés du temps ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "$G p → p$", t: "Faux dès que l'instant ne se voit pas lui-même : $G$ parle de l'avenir strict. Un seul instant sans boucle suffit." },
            { titre: "$G p → F p$", t: "Faux au dernier instant : $G p$ y est vraie par vacuité et $F p$ fausse. Il faut un temps sans fin." },
            { titre: "$G p → G G p$", t: "Faux sans transitivité. Dans le modèle ci-dessous, $p$ est vraie en t2 seulement : $G p$ est vraie en t1, mais $G G p$ ne l'est pas (t2 ne voit que t3, où $p$ est fausse)." },
            { titre: "$p → F p$", t: "Faux : rien n'oblige $p$ à se répéter." },
          ],
        },
        {
          b: "kripke",
          modele: nonTransitif,
          formules: ["G p", "G G p", "F F p", "F p"],
          titre: "Une relation non transitive : t1 → t2 → t3",
          legende: "En t1, $G p$ est vraie (le seul futur, t2, a $p$) mais $G G p$ est fausse : en t2, $G p$ est fausse puisque t3 n'a pas $p$. De même $F F p$ est fausse en t1 : elle demande un instant atteint en deux pas où $p$ est vraie, et le seul instant à deux pas est t3, où $p$ est fausse. L'axiome de transitivité manque ici : on l'étudie au chapitre suivant.",
        },
        {
          b: "retenir",
          t: [
            "Kt = propositionnel + K_G + K_H + $p → G P p$ + $p → H F p$, avec la nécessitation pour $G$ et pour $H$.",
            "Les deux axiomes d'interaction expriment que $P$ et $H$ lisent la converse de la relation de $F$ et $G$.",
            "$F H p → p$ et $P G p → p$ sont des théorèmes. $G p → p$, $G p → F p$, $G p → G G p$ n'en sont pas.",
          ],
        },
      ],
    },
    {
      id: "meta",
      titre: "Correction, complétude, décidabilité de Kt",
      blocs: [
        {
          b: "thm",
          nom: "Correction de Kt",
          t: "Tout théorème de Kt est valide sur tous les cadres.",
          preuve: [
            "Par induction sur la preuve. Les tautologies sont vraies partout. K_G et K_H sont valides par le même argument que K en logique modale. Pour (GP) : si $p$ est vraie en $t$ et t < u, alors $t$ est un instant antérieur à $u$ où $p$ est vraie, donc $P p$ est vraie en $u$ ; ainsi $G P p$ est vraie en $t$. Pour (HF) : le raisonnement est le même avec u < t. Le modus ponens préserve la validité, et la nécessitation aussi : si $φ$ est vraie partout, elle est vraie en tout futur et en tout passé.",
          ],
        },
        {
          b: "thm",
          nom: "Complétude de Kt (Kripke ; Lemmon et Scott)",
          t: "Toute formule valide sur tous les cadres est un théorème de Kt. Plus fortement, si Γ ⊨ φ sur tous les cadres, alors Γ ⊢ φ dans Kt.",
          preuve: [
            "On suit la méthode du modèle canonique, vue dans « Correction, complétude, décidabilité » pour la logique modale. Les mondes sont les ensembles maximalement consistants (MCS) de Kt. On pose R_G(Γ, Δ) si $φ ∈ Δ$ pour toute $Gφ ∈ Γ$, et R_H(Γ, Δ) si $φ ∈ Γ$ pour toute $Hφ ∈ Δ$ (donc R_H est lue dans le sens inverse de R_G).",
            "Le point propre au temps est que la relation du futur, R_G, est la converse de celle du passé : R_G(Γ, Δ) si et seulement si H^-(Δ) ⊆ Γ, où H^-(Δ) = {φ : Hφ ∈ Δ}. Preuve : supposons G^-(Γ) ⊆ Δ et $Hφ ∈ Δ$ ; si $φ ∉ Γ$, alors $¬φ ∈ Γ$, donc par (GP) $G P ¬φ ∈ Γ$, d'où $P ¬φ ∈ Δ$, ce qui contredit $Hφ ∈ Δ$. La réciproque utilise (HF) de la même façon.",
            "Le lemme d'existence (si $Fφ ∈ Γ$ il y a un MCS $Δ$ avec R_G(Γ, Δ) et $φ ∈ Δ$, et de même pour $P$) et le lemme de vérité se démontrent comme pour K. Si $φ$ n'est pas un théorème, {¬φ} est consistant, s'étend en un MCS, et ce MCS réfute $φ$ dans le modèle canonique, dont le cadre est (MCS, R_G).",
          ],
        },
        {
          b: "p",
          t: "Kt est aussi **décidable** : il a la propriété du modèle fini, comme K (par filtration). La satisfaisabilité est PSPACE-complète. Les systèmes plus riches que Kt (ordres linéaires, ℕ, ℚ…) sont examinés au chapitre suivant ; les extensions obtenues en ajoutant des axiomes qui correspondent à des propriétés du temps se traitent par les mêmes méthodes.",
        },
      ],
    },
    {
      id: "traduction-section",
      titre: "La traduction standard vers le premier ordre",
      blocs: [
        {
          b: "p",
          t: "Une formule temporelle parle des instants d'un cadre : c'est donc un énoncé du premier ordre déguisé. La **traduction standard** ST_x associe à chaque formule $φ$ une formule du premier ordre à une variable libre $x$ (l'instant d'évaluation), sur le langage qui a un prédicat unaire A pour chaque variable propositionnelle $p$ et un symbole de relation binaire < pour l'antériorité.",
        },
        {
          b: "liste",
          items: [
            "ST_x(p) est A(x) (un prédicat unaire par variable).",
            "ST_x(¬φ) est ¬ST_x(φ), et ST_x(φ → ψ) est ST_x(φ) → ST_x(ψ) (de même pour $∧$, $∨$).",
            "ST_x(F φ) est ∃y(x < y ∧ ST_y(φ)), et ST_x(P φ) est ∃y(y < x ∧ ST_y(φ)), avec $y$ neuve.",
            "ST_x(G φ) est ∀y(x < y → ST_y(φ)), et ST_x(H φ) est ∀y(y < x → ST_y(φ)).",
          ],
          num: false,
        },
        {
          b: "formule",
          f: "∀y(x < y → ∃z(y < z ∧ A(z)))",
          l: "po",
          legende: "La traduction de G F p en x : à tout instant y postérieur, il existe un instant z postérieur à y où A(z) (c'est-à-dire p) est vraie.",
        },
        {
          b: "formule",
          f: "∃y(y < x ∧ ∃z(z < y ∧ A(z)))",
          l: "po",
          legende: "La traduction de P P p : il y a un instant y antérieur à x, et un instant z antérieur à y, où A(z) est vraie. Le plus-que-parfait est un passé du passé.",
        },
        {
          b: "thm",
          nom: "Adéquation de la traduction standard",
          t: "Pour tout modèle M, tout instant $t$ et toute formule $φ$ : M, t ⊨ φ si et seulement si la structure de M satisfait ST_x(φ) en lui donnant $t$ pour valeur de $x$.",
          preuve: "Par induction sur $φ$. Les clauses de $F$, $P$, $G$, $H$ de la définition de la vérité sont mot pour mot celles de la traduction. Les connecteurs vont de soi.",
        },
        {
          b: "p",
          t: "Cette traduction donne plusieurs conséquences. D'abord, la logique de Prior est un **fragment du premier ordre** : tout ce qui vaut pour le premier ordre (compacité, Löwenheim-Skolem, voir la logique « Métathéorie ») s'applique à la logique de Prior *sur une classe de cadres décrite par des énoncés du premier ordre*. Ensuite, les variables se réutilisent : deux suffisent pour $F$, $P$, $G$, $H$ (on réemploie $x$ et $y$ en alternant). Enfin, la traduction a une réciproque partielle, que l'on précise avec le théorème de van Benthem (les énoncés du premier ordre à une variable libre invariants par bisimulation sont exactement les formules modales ; la version temporelle utilise les bisimulations qui respectent la relation et sa converse).",
        },
        {
          b: "p",
          t: "La validité sur un *cadre* est autre chose. « $φ$ est valide sur (T, <) » veut dire « pour tout prédicat unaire A sur T, ST_x(φ) est vraie en tout $x$ », ce qui est un énoncé du **second ordre** : on quantifie sur toutes les valuations. C'est ce qui fait la richesse de la correspondance du chapitre suivant : certaines formules temporelles disent des propriétés du second ordre des cadres (par exemple la bonne fondation).",
        },
        {
          b: "h",
          t: "La datation et le temps grammatical",
        },
        {
          b: "p",
          t: "Les deux manières d'entrer dans le temps, qu'on a vues dans « Le temps en logique », répondent à deux définitions anciennes des modalités. Dans les **logiques de la datation**, on dit le moment où l'énoncé est vrai (« à l'instant t, p ») : la date est dans le langage, et les modalités se définissent en quantifiant sur les dates (le possible est ce qui est vrai à une date au moins) ; c'est l'esprit de la première définition mégarique. Dans les **logiques du temps grammatical**, on ne nomme aucune date et l'on emploie des opérateurs relatifs au présent, $P$, $F$, $H$, $G$ ; la définition de Diodore (possible : vrai maintenant ou plus tard) en est le prototype. Les deux familles se traduisent l'une dans l'autre.",
        },
        {
          b: "def",
          titre: "l'opérateur de datation de Rescher et Garson",
          t: [
            "**Rescher** et **Garson** (« Topological Logic », *Journal of Symbolic Logic*, 1968) étudient des opérateurs qui fixent le point d'évaluation, lieu ou instant. Pour un instant t, **T_t p** se lit « il se trouve à l'instant t que p » : p est vraie à t, quel que soit l'instant d'où l'on évalue.",
            "Ces opérateurs commutent avec la négation et la conjonction : T_t(p ∧ q) ↔ T_t p ∧ T_t q et T_t ¬p ↔ ¬T_t p. Ils se simplifient par redondance : T_t T_u p ↔ T_u p (la date la plus intérieure l'emporte).",
          ],
        },
        {
          b: "p",
          t: "Si n est la date de l'énonciation, T_n p dit « il se trouve maintenant que p » : c'est l'opérateur « maintenant » N de Kamp (1971), vu plus haut. « Maintenant » est une **quasi-constante** : un nom de date, mais dont la référence change avec le moment où l'on parle, d'où le mot « quasi » ; « ici » joue le même rôle pour les lieux. L'opérateur T_t est ce que la logique hybride appelle l'opérateur @_t (voir Blackburn).",
        },
        {
          b: "p",
          t: "Passer de la datation au temps grammatical, c'est définir *F p* par « il existe t avec n < t et T_t p », et *P p* par « il existe t avec t < n et T_t p », où n désigne « maintenant » et < l'antériorité. Chaque propriété de < (transitivité, densité…) se retrouve alors comme axiome sur $F$ et $P$. C'est la traduction standard dans l'autre sens : elle part de dates et d'un opérateur de datation, et aboutit à des opérateurs relatifs au présent.",
        },
        {
          b: "liste",
          items: [
            "L'antériorité est transitive : p avant q et q avant r entraînent p avant r.",
            "La simultanéité est réflexive : p est en même temps que p.",
            "« Parfois p ou parfois non p » : il y a au moins un moment, et en ce moment p est vraie ou fausse.",
            "La datation se distribue sur la conjonction : à l'instant t, (p et q) équivaut à (à t, p) et (à t, q).",
            "La permanence du passé : s'il s'est trouvé que p, il se trouvera toujours qu'il s'est trouvé que p, soit $P p → G P p$ (valide sur un temps transitif ; sa version « présent » est l'axiome (GP)).",
          ],
        },
        {
          b: "rem",
          t: "Ces cinq thèses sont des lois de la logique du temps : elles valent quels que soient les événements p, q, r et l'instant t, ce qui justifie qu'on les formalise. Les précisions de Gardies sur la datation (redondance et transparence de « maintenant », systèmes minimal et dérivés) ne sont pas reprises ici.",
        },
      ],
    },
    {
      id: "kamp-section",
      titre: "Until et Since : l'apport de Kamp",
      blocs: [
        {
          b: "p",
          t: "Les langues disent plus que « un jour » et « toujours » : elles disent « jusqu'à ce que », « depuis que », « en attendant que ». Ces expressions relient **deux** phrases et ne se laissent pas écrire avec $F$ et $P$. En 1968, **Hans Kamp**, dans sa thèse sur *la logique des temps et la théorie de l'ordre* (UCLA), introduit deux connecteurs binaires.",
        },
        {
          b: "def",
          titre: "Until et Since",
          t: [
            "$φ U ψ$ (« $φ$ jusqu'à ce que $ψ$ », *until*) est vraie en $t$ s'il existe un instant $u$ postérieur à $t$ où $ψ$ est vraie et si $φ$ est vraie en tout instant strictement compris entre $t$ et $u$.",
            "$φ S ψ$ (« $φ$ depuis que $ψ$ », *since*) est vraie en $t$ s'il existe un instant $u$ antérieur à $t$ où $ψ$ est vraie et si $φ$ est vraie en tout instant strictement compris entre $u$ et $t$.",
          ],
        },
        {
          b: "p",
          t: "La convention de ce cours : le premier argument est celui qui dure, le second est le terme de l'attente. Les auteurs n'écrivent pas tous dans le même ordre, et certains lisent les intervalles comme fermés ; avec la version stricte qu'on emploie ici, les définitions sont les plus simples.",
        },
        {
          b: "cartes",
          items: [
            { titre: "$F φ ≡ ⊤ U φ$", t: "« Un jour $φ$ » est « $⊤$ jusqu'à $φ$ » : la durée ne demande rien." },
            { titre: "$G φ ≡ ¬(⊤ U ¬φ)$", t: "« Toujours » est la négation de « un jour, non ». Même chose pour $P$ ($⊤ S φ$) et $H$." },
            { titre: "X φ ≡ ⊥ U φ", t: "Le **prochain instant** (dans un temps discret) : $⊥ U φ$ est vraie s'il y a un instant postérieur où $φ$ et rien dans l'intervalle strict, qui doit alors être vide. Dans un temps dense, $⊥ U φ$ est fausse. Le temps discret est donc ce qui rend le « prochain » définissable." },
            { titre: "Inclure le présent", t: "Pour une durée qui inclut le présent, on écrit $φ ∧ (φ U ψ)$ : « $φ$ maintenant, et jusqu'à ce que $ψ$ »." },
          ],
        },
        {
          b: "h",
          t: "Le pas précédent, « aussitôt après », « puis »",
        },
        {
          b: "p",
          t: "Gardies présente, à côté de $U$ et $S$, quelques foncteurs plus anciens. Les définitions varient selon les auteurs ; celles-ci sont les plus simples dans le langage de ce cours.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Y φ ≡ ⊥ S φ : le précédent", t: "« À l'instant précédent, φ » : le symétrique passé de X. Dans un temps discret, X et Y sont les deux opérateurs de pas qu'on attribue à Dana Scott (1965). Ils sont liés par φ → X Y φ quand l'instant a un successeur, et par φ → Y X φ quand il a un prédécesseur." },
            { titre: "Aussitôt après : $p ∧ (⊥ U q)$", t: "Von Wright introduit un connecteur binaire « p et aussitôt après q » : vrai en t si p y est vraie et q à l'instant immédiatement suivant. Dans un temps discret, c'est $p ∧ (⊥ U q)$, c'est-à-dire $p ∧ X q$." },
            { titre: "Puis : $p ∧ (⊤ U q)$", t: "Autre connecteur de von Wright, « p et puis q » : p maintenant, et q à un instant ultérieur quelconque, soit $p ∧ F q$. Il ne dit rien de ce qui se passe entre les deux. « Aussitôt après » exige l'instant immédiat, « puis » un instant postérieur quelconque." },
            { titre: "Autrefois puis : $⊤ S (p ∧ (⊤ U q))$", t: "À Anscombe (*Before and After*, 1964), Gardies rattache « autrefois p et puis q » : il y a eu un instant passé où p était vraie, et q l'est à un instant postérieur à celui-là, soit $P(p ∧ F q)$. Le second instant peut être passé, présent ou futur par rapport à maintenant, ce qui distingue ce connecteur de « p, puis q » dit du présent." },
          ],
        },
        {
          b: "p",
          t: "Aucun de ces foncteurs n'est un nouveau primitif : Kamp a montré que les foncteurs de Scott, de von Wright et d'Anscombe se réduisent à $U$ et $S$, comme le montrent les trois définitions ci-dessus. Cette réduction justifie le choix de $U$ et $S$ comme connecteurs de base.",
        },
        {
          b: "p",
          t: "On peut montrer qu'on ne peut pas se passer de $U$ et $S$ : aucune formule construite avec $F$, $P$, $G$, $H$ n'exprime $p U q$. L'argument est celui d'un jeu d'Ehrenfeucht-Fraïssé sur deux modèles que $F$ et $P$ ne distinguent pas mais que $U$ distingue. C'est ce que Kamp a établi sur les réels et les entiers, ce qui justifie de les ajouter.",
        },
        {
          b: "thm",
          nom: "Théorème d'expressivité de Kamp (1968)",
          t: "Sur les entiers (ℕ, <) et sur les réels (ℝ, <) (plus généralement sur tout ordre linéaire complet au sens de Dedekind), toute formule du premier ordre à une variable libre, écrite avec < et des prédicats unaires, est équivalente à une formule de la logique temporelle avec $U$ et $S$. La réciproque est la traduction standard étendue : ST_x(φ U ψ) est ∃y(x < y ∧ ST_y(ψ) ∧ ∀z((x < z ∧ z < y) → ST_z(φ))).",
          preuve: "La réciproque est immédiate par la clause de $U$. Le sens difficile est celui de Kamp : on élimine les quantificateurs un à un à l'aide de la propriété de séparation, qui permet de réécrire une formule où le passé et le futur sont mêlés en une combinaison booléenne de formules purement passées, purement futures ou propres au présent (Gabbay, Pnueli, Shelah et Stavi ont donné en 1980 une preuve plus simple sur les entiers). La preuve est longue ; on retient l'énoncé.",
        },
        {
          b: "formule",
          f: "∃y(x < y ∧ B(y) ∧ ∀z((x < z ∧ z < y) → A(z)))",
          l: "po",
          legende: "La traduction standard de p U q en x, où A est le prédicat de p et B celui de q.",
        },
        {
          b: "rem",
          t: "Cet énoncé dit que $U$ et $S$ sont, pour le temps linéaire, le *bon* langage : ni trop faible, ni trop fort. Sur $ℚ$, qui n'est pas complet au sens de Dedekind, $U$ et $S$ ne suffisent plus et il faut de nouveaux connecteurs (dits de Stavi). Le chapitre « Les propriétés du temps » dit ce que valent $U$ et $S$ du côté de l'axiomatisation. La comparaison avec LTL, qui utilise $U$ pour l'avenir seul, est reprise dans « LTL : le temps linéaire ».",
        },
        {
          b: "h",
          t: "D'autres extensions",
        },
        {
          b: "cartes",
          items: [
            { titre: "Temps métrique", t: "Pour dire « dans $n$ unités de temps », Prior introduit des opérateurs F_n et P_n (« dans $n$ jours », « il y a $n$ jours ») qui ne sont pas des opérateurs de Kt, et demandent un cadre où l'on mesure les durées. C'est le temps de « demain » (voir « Le temps dans la langue »)." },
            { titre: "Maintenant", t: "Kamp (1971) ajoute un opérateur N (« maintenant ») qui renvoie à l'instant de l'énonciation, et non à l'instant d'évaluation courant : il faut deux instants, un de référence et un d'évaluation. Il sert à dire « il y aura un jour où tout ce qui est le cas maintenant aura changé »." },
            { titre: "Instants nommés", t: "Prior a aussi des « propositions d'instant » (« il est trois heures le 1er mai ») vraies en un seul instant. Elles sont à l'origine des **logiques hybrides** (Blackburn), où l'on nomme les instants dans le langage lui-même." },
          ],
        },
        {
          b: "def",
          titre: "temps métrique : F_n et P_n",
          t: [
            "Dans un temps muni d'une distance (ℤ ou ℝ, par exemple), **F_n p** (« dans n unités, p ») est vraie en t si p est vraie à l'instant t + n, et **P_n p** (« il y a n unités, p ») si p est vraie à t − n. Un seul instant est visé, à la différence de $F p$ (un instant quelconque du futur). Dans un temps discret, F₁ p est « p au pas suivant », soit $X p$.",
            "Sur un temps sans extrémités, comme ℤ ou ℝ, on a les lois suivantes (n et m positifs ou nuls) : F₀ p ↔ p ; F_n F_m p ↔ F_{n+m} p ; P_n F_n p ↔ p et F_n P_n p ↔ p (aller n puis revenir n) ; F_n(p ∧ q) ↔ F_n p ∧ F_n q et F_n ¬p ↔ ¬F_n p (l'instant à distance n est unique : F_n est son propre dual). Enfin $F p$ équivaut à « il existe n > 0 tel que F_n p » : un jour, c'est dans n unités pour un certain n.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Le futur et le passé se lisent par une relation et sa converse ; (GP) et (HF) l'imposent.",
            "ST_x traduit Kt dans le premier ordre ; la validité sur un cadre est, elle, de second ordre.",
            "$φ U ψ$ : $ψ$ un jour, et $φ$ d'ici là. F ≡ ⊤ U, G ≡ ¬(⊤ U ¬·), et $⊥ U φ$ dit « au prochain pas » dans un temps discret.",
            "Kamp (1968) : sur ℕ et ℝ, $U$ et $S$ disent tout ce que dit le premier ordre ; $F$ et $P$ n'y suffisent pas.",
            "Le précédent est Y φ ≡ ⊥ S φ ; « aussitôt après », « puis » et « autrefois puis » se réduisent à $U$ et $S$. La datation T_t p et les opérateurs métriques F_n, P_n complètent le tableau.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "p1",
      niveau: 1,
      notions: ["langage"],
      type: "qcm",
      question: "Que dit $G p$ en logique de Prior ?",
      options: [
        { t: "À tout instant futur, $p$ est vraie.", juste: true, pourquoi: "$G$ est le « toujours » de l'avenir strict : $p$ est vraie en tout instant postérieur." },
        { t: "À tout instant, passé et futur, $p$ est vraie.", pourquoi: "C'est $H p ∧ p ∧ G p$. $G$ seul ne regarde que l'avenir." },
        { t: "Un jour dans le futur, $p$ est vraie.", pourquoi: "C'est $F p$." },
        { t: "À tout instant passé, $p$ est vraie.", pourquoi: "C'est $H p$." },
      ],
    },
    {
      id: "p2",
      niveau: 1,
      notions: ["dualite"],
      type: "vraifaux",
      affirmation: "$H p$ équivaut à $¬P ¬p$.",
      juste: true,
      pourquoi: "C'est la définition de $H$ : « à tout instant passé, $p$ » veut dire « il n'y a pas d'instant passé où $¬p$ ».",
    },
    {
      id: "p3",
      niveau: 1,
      notions: ["semantique"],
      type: "monde",
      modele: ligne,
      formule: "F p",
      monde: "t2",
      consigne: "Dans les quatre instants en ligne, $p$ est vraie en t2 et t3. La formule $F p$ est-elle vraie en t2 ?",
    },
    {
      id: "p4",
      niveau: 1,
      notions: ["semantique"],
      type: "mondes",
      modele: ligne,
      formule: "P p",
      consigne: "Touche les instants où $P p$ est vraie : ceux qui ont un passé où $p$ est vraie.",
    },
    {
      id: "p5",
      niveau: 1,
      notions: ["lectures", "langage"],
      type: "qcm",
      question: "Quelle formule traduit le futur antérieur « Léa aura chanté » ($p$ : « Léa chante ») ?",
      options: [
        { t: "$F P p$", juste: true, pourquoi: "Un futur ($F$), vu duquel la chanson est passée ($P p$)." },
        { t: "$P F p$", pourquoi: "C'est un futur dans le passé : « elle devait chanter »." },
        { t: "$P P p$", pourquoi: "C'est le plus-que-parfait : « elle avait chanté »." },
        { t: "$F F p$", pourquoi: "C'est un futur du futur." },
      ],
    },
    {
      id: "p6",
      niveau: 1,
      notions: ["histoire"],
      type: "qcm",
      question: "Quel ouvrage de Prior publié en 1957 fonde la logique temporelle moderne ?",
      options: [
        { t: "*Time and Modality*.", juste: true, pourquoi: "Ce sont les *John Locke Lectures* de 1955-1956, publiées en 1957." },
        { t: "*Past, Present and Future*.", pourquoi: "Il date de 1967 et en est la synthèse." },
        { t: "*Papers on Time and Tense*.", pourquoi: "Il date de 1968 et rassemble des articles." },
        { t: "*The Unreality of Time*.", pourquoi: "C'est l'article de McTaggart (1908), pas de Prior." },
      ],
    },
    {
      id: "p7",
      niveau: 1,
      notions: ["dualite"],
      type: "qcm",
      question: "Quelle formule est équivalente à $¬F p$ ?",
      options: [
        { t: "$G ¬p$", juste: true, pourquoi: "Il n'y a aucun futur où $p$ équivaut à : dans tout futur, $¬p$." },
        { t: "$F ¬p$", pourquoi: "« Il y a un futur sans $p$ » n'exclut pas un autre futur avec $p$." },
        { t: "$¬G p$", pourquoi: "$¬G p$ est $F ¬p$." },
        { t: "$H ¬p$", pourquoi: "$H$ parle du passé." },
      ],
    },
    {
      id: "c2-p01",
      niveau: 1,
      notions: [
        "direction"
      ],
      type: "qcm",
      question: "Laquelle de ces phrases se formalise par $H p$ ?",
      options: [
        {
          t: "« Léa a toujours chanté. »",
          juste: true,
          pourquoi: "$H p$ : à tout instant passé, $p$."
        },
        {
          t: "« Léa chantera toujours. »",
          pourquoi: "C'est $G p$ : l'avenir, non le passé."
        },
        {
          t: "« Léa a chanté un jour. »",
          pourquoi: "C'est $P p$ : il suffit d'un instant passé."
        },
        {
          t: "« Léa chantera un jour. »",
          pourquoi: "C'est $F p$."
        }
      ]
    },
    {
      id: "pr1",
      niveau: 1,
      notions: ["present-relatif"],
      type: "vraifaux",
      affirmation: "Dans une formule temporelle, le présent est un instant privilégié de l'univers, le même pour toutes les évaluations.",
      juste: false,
      pourquoi: "Le « présent » est l'instant où l'on évalue : chaque instant du cadre est son propre présent, et $P$ comme $F$ se lisent relativement à lui.",
    },
    {
      id: "p8",
      niveau: 2,
      notions: ["semantique", "strict-reflexif"],
      type: "mondes",
      modele: ligne,
      formule: "G p",
      consigne: "Touche les instants où $G p$ est vraie. Pense à l'instant qui n'a pas d'avenir.",
    },
    {
      id: "p9",
      niveau: 2,
      notions: ["semantique", "strict-reflexif"],
      type: "monde",
      modele: ligne,
      formule: "H p",
      monde: "t1",
      consigne: "$H p$ est-elle vraie au premier instant t1, qui n'a pas de passé ?",
    },
    {
      id: "p10",
      niveau: 2,
      notions: ["kt-axiomes"],
      type: "nombre",
      question: "Combien d'axiomes de Kt (hors tautologies propositionnelles) la présentation de ce cours compte-t-elle ?",
      reponse: 4,
      pourquoi: "K_G, K_H, $p → G P p$ et $p → H F p$. Les deux derniers sont les axiomes d'interaction.",
    },
    {
      id: "p11",
      niveau: 2,
      notions: ["interactions"],
      type: "valide-modal",
      formule: "p → G P p",
      systeme: "Kt",
      consigne: "L'axiome d'interaction $p → G P p$ est-il valide dans Kt ? Sinon, construis un contre-modèle.",
      explication: "Si $p$ est vraie en $t$ et t < u, alors $t$ est un instant antérieur à $u$ où $p$ est vraie, donc $P p$ est vraie en $u$. Cela suppose seulement que $P$ lit la converse de la relation de $G$.",
    },
    {
      id: "p12",
      niveau: 2,
      notions: ["nonlois", "strict-reflexif"],
      type: "valide-modal",
      formule: "G p → p",
      systeme: "Kt",
      consigne: "$G p → p$ est-elle valide dans Kt ? Sinon, construis un contre-modèle.",
      explication: "$G$ parle de l'avenir strict. Dans un modèle à un instant sans boucle, $G p$ est vraie par vacuité et $p$ peut être fausse.",
    },
    {
      id: "p13",
      niveau: 2,
      notions: ["nonlois"],
      type: "construire-kripke",
      vraies: ["G p"],
      fausses: ["F p"],
      consigne: "Construis un modèle et un instant où $G p$ est vraie et $F p$ est fausse : prouve que $G p → F p$ n'est pas valide.",
    },
    {
      id: "p14",
      niveau: 2,
      notions: ["nonlois"],
      type: "construire-kripke",
      vraies: ["G p"],
      fausses: ["G G p"],
      consigne: "Construis un modèle et un instant où $G p$ est vraie et $G G p$ fausse : prouve que $G p → G G p$ n'est pas valide dans Kt.",
    },
    {
      id: "p15",
      niveau: 2,
      notions: ["derives", "interactions"],
      type: "qcm",
      question: "Comment démontre-t-on $F H p → p$ dans Kt ?",
      options: [
        { t: "On instancie $p → G P p$ en $¬p$ puis on contrapose.", juste: true, pourquoi: "$¬p → G P ¬p$ donne par contraposition $¬G P ¬p → p$, c'est-à-dire $F H p → p$." },
        { t: "On instancie K_G en $H p$.", pourquoi: "K_G ne parle pas de l'interaction passé-futur." },
        { t: "On applique la nécessitation à $p$.", pourquoi: "La nécessitation s'applique à des théorèmes, non à une formule quelconque." },
        { t: "Ce n'est pas un théorème de Kt.", pourquoi: "C'en est un, comme la preuve ci-dessus le montre." },
      ],
    },
    {
      id: "p40",
      niveau: 2,
      notions: ["derives", "interactions"],
      type: "vraifaux",
      affirmation: "Si $φ$ est un théorème de Kt, la formule obtenue en échangeant partout $F$ avec $P$ et $G$ avec $H$ en est aussi un.",
      juste: true,
      pourquoi: "Les axiomes et les règles de Kt sont stables par cet échange : une preuve de $φ$ devient ligne par ligne une preuve de son image miroir. C'est la symétrie du passé et du futur, reflet de ce que les deux relations sont converses l'une de l'autre.",
    },
    {
      id: "p37",
      niveau: 2,
      notions: ["strict-reflexif", "semantique"],
      type: "monde",
      modele: fin2,
      formule: "G p ∧ ¬F p",
      monde: "t2",
      consigne: "Dans le temps à deux instants t1 < t2 avec $p$ vraie en t2, la formule $G p ∧ ¬F p$ est-elle vraie en t2 ?",
    },
    {
      id: "c2-p02",
      niveau: 2,
      notions: [
        "direction"
      ],
      type: "vraifaux",
      affirmation: "Sur le temps ℕ (0, 1, 2, …) avec $p$ fausse partout, $H p$ est vraie à l'instant 0 et $G p$ y est fausse.",
      juste: true,
      pourquoi: "À l'instant 0 il n'y a pas de passé : $H p$ est vraie à vide. L'avenir existe et $p$ y est fausse : $G p$ est fausse."
    },
    {
      id: "c2-p03",
      niveau: 2,
      notions: [
        "homonymes-temps"
      ],
      type: "vraifaux",
      affirmation: "En logique du temps, $F p$ se lit « il est interdit que $p$ ».",
      juste: false,
      pourquoi: "Dans la logique du temps, $F p$ se lit « il sera le cas que $p$ ». « Interdit » est la lecture de $F$ en logique déontique : même lettre, autre logique."
    },
    {
      id: "pr2",
      niveau: 2,
      notions: ["present-relatif"],
      type: "qcm",
      question: "On évalue $F p$ en t2, puis en t3, dans un même modèle. Quel est le présent à chaque évaluation ?",
      options: [
        { t: "L'instant d'évaluation lui-même : t2 la première fois, t3 la seconde.", juste: true, pourquoi: "Le présent est un indice : il change avec l'instant où l'on évalue." },
        { t: "t1, qui est le premier instant du modèle.", pourquoi: "Aucun instant n'est privilégié ; t1 n'a pas de statut de présent." },
        { t: "L'instant où p est vraie.", pourquoi: "Ce que dit $p$ ne définit pas le présent." },
        { t: "Le dernier instant du modèle.", pourquoi: "Le dernier instant est seulement un instant sans avenir." },
      ],
    },
    {
      id: "pr3",
      niveau: 2,
      notions: ["rescher-urquhart"],
      type: "qcm",
      question: "Quel ouvrage de 1971 est considéré comme le premier grand manuel de logique temporelle ?",
      options: [
        { t: "*Temporal Logic*, de Rescher et Urquhart.", juste: true, pourquoi: "Il présente systématiquement les logiques de la datation et du temps grammatical." },
        { t: "*Time and Modality*, de Prior.", pourquoi: "C'est de 1957 : les conférences fondatrices de Prior." },
        { t: "*Past, Present and Future*, de Prior.", pourquoi: "C'est de 1967, la grande synthèse de Prior." },
        { t: "*Tense Logic*, de McArthur.", pourquoi: "Il date de 1976." },
      ],
    },
    {
      id: "pr4",
      niveau: 2,
      notions: ["rescher-urquhart"],
      type: "vraifaux",
      affirmation: "Rescher et Urquhart publient *Temporal Logic* après la parution de *Past, Present and Future* de Prior.",
      juste: true,
      pourquoi: "*Past, Present and Future* date de 1967 et *Temporal Logic* de 1971.",
    },
    {
      id: "pr7",
      niveau: 2,
      notions: ["datation"],
      type: "qcm",
      question: "Que dit T_t p dans une logique de la datation ?",
      options: [
        { t: "p est vraie à l'instant t, d'où qu'on l'évalue.", juste: true, pourquoi: "T_t fixe le point d'évaluation." },
        { t: "p sera vraie à un instant futur.", pourquoi: "C'est $F p$, relatif au présent." },
        { t: "p est vraie à tout instant.", pourquoi: "T_t ne quantifie rien : il désigne l'instant t." },
        { t: "p est fausse à l'instant t.", pourquoi: "T_t ¬p est la négation de ce qui se passe à t ; T_t p dit que p y est vraie." },
      ],
    },
    {
      id: "pr9",
      niveau: 2,
      notions: ["quasi-constante"],
      type: "qcm",
      question: "Pourquoi dit-on que « maintenant » est une quasi-constante ?",
      options: [
        { t: "C'est un nom de date dont la référence change avec le moment de l'énonciation.", juste: true, pourquoi: "Une vraie constante désigne toujours le même objet ; « maintenant » désigne l'instant où l'on parle." },
        { t: "Parce qu'il désigne toujours le même instant.", pourquoi: "Ce serait une vraie constante." },
        { t: "Parce qu'il n'est pas dans le langage.", pourquoi: "Il y est, par T_n, comme l'opérateur N de Kamp." },
        { t: "Parce qu'il peut être faux.", pourquoi: "La quasi-constance concerne la référence, non la vérité." },
      ],
    },
    {
      id: "pr13",
      niveau: 2,
      notions: ["theses-temps"],
      type: "vraifaux",
      affirmation: "À l'instant t, (p et q) équivaut à (à t, p) et (à t, q) : la datation se distribue sur la conjonction.",
      juste: true,
      pourquoi: "C'est la commutation de T_t avec la conjonction : T_t(p ∧ q) ↔ T_t p ∧ T_t q.",
    },
    {
      id: "pr16",
      niveau: 2,
      notions: ["y-precedent"],
      type: "qcm",
      question: "Dans un temps discret, quel opérateur a pour symétrique passé Y, défini par $⊥ S φ$ ?",
      options: [
        { t: "$X$, le prochain instant ($⊥ U φ$).", juste: true, pourquoi: "X et Y sont les deux opérateurs de pas." },
        { t: "$F$, un jour.", pourquoi: "Le symétrique passé de $F$ est $P$." },
        { t: "$G$, toujours.", pourquoi: "Le symétrique passé de $G$ est $H$." },
        { t: "$U$, jusqu'à.", pourquoi: "Le symétrique passé de $U$ est $S$." },
      ],
    },
    {
      id: "p16",
      niveau: 3,
      notions: ["lectures"],
      type: "mondes",
      modele: ligne,
      formule: "F P p",
      consigne: "Touche les instants où $F P p$ (« il aura été le cas que $p$ ») est vraie.",
    },
    {
      id: "p17",
      niveau: 3,
      notions: ["lectures"],
      type: "mondes",
      modele: ligne,
      formule: "G F q",
      consigne: "Touche les instants où $G F q$ est vraie : à tout instant futur, il y aura encore $q$. Attention à l'instant sans futur.",
    },
    {
      id: "p18",
      niveau: 3,
      notions: ["strict-reflexif"],
      type: "qcm",
      question: "Quelle formule exprime « $p$ est vraie maintenant et le sera toujours » ?",
      options: [
        { t: "$p ∧ G p$", juste: true, pourquoi: "$G p$ ne parle que du futur strict ; on ajoute $p$ pour inclure le présent." },
        { t: "$G p$", pourquoi: "Elle ne dit rien de l'instant présent." },
        { t: "$F p$", pourquoi: "Elle dit que $p$ sera un jour vraie, pas toujours." },
        { t: "$p ∨ F p$", pourquoi: "C'est le « possible » de Diodore, pas le « toujours »." },
      ],
    },
    {
      id: "p19",
      niveau: 3,
      notions: ["traduction"],
      type: "qcm",
      question: "Quelle est la traduction standard de $G p$ en un instant $x$ ?",
      options: [
        { t: "∀y(x < y → A(y))", juste: true, pourquoi: "$G$ est le « tous les instants postérieurs »." },
        { t: "∃y(x < y ∧ A(y))", pourquoi: "C'est la traduction de $F p$." },
        { t: "∀y(y < x → A(y))", pourquoi: "C'est la traduction de $H p$." },
        { t: "∀y A(y)", pourquoi: "Elle ne parle pas de l'ordre : ce serait « $p$ toujours, sans distinction »." },
      ],
    },
    {
      id: "p20",
      niveau: 3,
      notions: ["traduction"],
      type: "vraifaux",
      affirmation: "Dire qu'une formule temporelle est valide sur un cadre (T, <) est un énoncé du second ordre sur ce cadre.",
      juste: true,
      pourquoi: "Il faut que la traduction soit vraie pour toute valuation, donc pour tous les prédicats unaires sur T : c'est une quantification sur les parties de T.",
    },
    {
      id: "p21",
      niveau: 3,
      notions: ["until-since"],
      type: "qcm",
      question: "Que veut dire $p U q$ en un instant $t$ (version stricte) ?",
      options: [
        { t: "Il y a un instant futur $u$ où $q$ est vraie, et $p$ est vraie en tout instant strictement entre $t$ et $u$.", juste: true, pourquoi: "C'est la définition de Kamp : le second argument est le terme de l'attente." },
        { t: "$p$ est vraie à tout instant futur jusqu'à ce que $q$ soit vraie, y compris en $t$.", pourquoi: "La version stricte ne demande rien en $t$ lui-même." },
        { t: "$q$ est vraie en $t$ et $p$ ensuite.", pourquoi: "C'est une succession, pas une durée." },
        { t: "$p$ est vraie à tout instant futur.", pourquoi: "Ce serait $G p$." },
      ],
    },
    {
      id: "p22",
      niveau: 3,
      notions: ["until-since"],
      type: "qcm",
      question: "Quelle formule avec $U$ équivaut à $F q$ ?",
      options: [
        { t: "$⊤ U q$", juste: true, pourquoi: "« $⊤$ jusqu'à $q$ » : un instant futur où $q$, et rien à exiger entre les deux." },
        { t: "$q U ⊤$", pourquoi: "Cela demande $⊤$ à un instant futur (toujours vrai en présence d'avenir) et $q$ entre." },
        { t: "$⊥ U q$", pourquoi: "Cela exige un voisin immédiat de $t$ où $q$." },
        { t: "$q U q$", pourquoi: "Elle demande $q$ à tout instant avant un instant où $q$ est vraie." },
      ],
    },
    {
      id: "p23",
      niveau: 3,
      notions: ["until-since", "kamp"],
      type: "vraifaux",
      affirmation: "Dans un temps dense, $⊥ U p$ est fausse en tout instant, quelle que soit la valuation.",
      juste: true,
      pourquoi: "Si $⊥ U p$ est vraie en $t$ avec témoin $u$, rien ne doit s'intercaler entre $t$ et $u$ (car $⊥$ y serait vraie), ce qui contredit la densité.",
    },
    {
      id: "p24",
      niveau: 3,
      notions: ["correction"],
      type: "vraifaux",
      affirmation: "La règle de nécessitation de Kt préserve la validité parce qu'une formule valide est vraie en tout instant, donc en tout instant futur et en tout instant passé.",
      juste: true,
      pourquoi: "Si $φ$ est valide, elle est vraie partout, donc aussi en tout instant postérieur à $t$ (d'où $G φ$) et antérieur à $t$ (d'où $H φ$).",
    },
    {
      id: "p34",
      niveau: 3,
      notions: ["lectures"],
      type: "nombre",
      question: "Combien de formules distinctes de la forme X Y p, avec $X$ et Y pris parmi $F$ et $P$, peut-on écrire ?",
      reponse: 4,
      pourquoi: "$F F p$, $F P p$, $P F p$ et $P P p$ : deux choix pour chaque opérateur.",
    },
    {
      id: "p35",
      niveau: 3,
      notions: ["strict-reflexif", "lectures"],
      type: "construire-kripke",
      vraies: ["G F p", "¬F G p"],
      fausses: [],
      consigne: "Construis un modèle et un instant où $G F p$ est vraie sans que $F G p$ le soit : $p$ revient à tout instant futur, mais ne finit jamais par durer. La relation n'a pas besoin d'être transitive.",
    },
    {
      id: "p39",
      niveau: 3,
      notions: ["extensions"],
      type: "qcm",
      question: "À quoi servent les « propositions d'instant » de Prior (« il est trois heures le 1er mai ») ?",
      options: [
        { t: "À nommer un instant dans le langage : une telle proposition n'est vraie qu'en un seul instant. C'est l'origine des logiques hybrides.", juste: true, pourquoi: "Prior en fait la base de la reconstruction des instants à partir de la logique des temps, ce que les logiques hybrides ont généralisé." },
        { t: "À mesurer des durées, comme « dans trois jours ».", pourquoi: "C'est le rôle des opérateurs métriques de Prior." },
        { t: "À renvoyer à l'instant de l'énonciation.", pourquoi: "C'est l'opérateur « maintenant » de Kamp." },
        { t: "À définir le prochain instant.", pourquoi: "C'est $⊥ U φ$ dans un temps discret." },
      ],
    },
    {
      id: "p38",
      niveau: 3,
      notions: ["kt-axiomes", "derives"],
      type: "vraifaux",
      affirmation: "La règle de nécessitation de Kt permet de passer de $p$ à $G p$ pour n'importe quelle formule $p$.",
      juste: false,
      pourquoi: "Elle s'applique seulement aux théorèmes : de $⊢ φ$ on tire $⊢ G φ$. Appliquée à une simple hypothèse, elle donnerait $p → G p$, qui n'est pas valide.",
    },
    {
      id: "p36",
      niveau: 3,
      notions: ["correction", "interactions"],
      type: "mondes",
      modele: reflexif2,
      formule: "p → G P p",
      consigne: "Dans ce temps réflexif (t1 se voit lui-même, voit t2, et t2 se voit lui-même), $p$ est vraie en t2. En quels instants la formule $p → G P p$ est-elle vraie ? Comme elle est valide sur tous les cadres, elle l'est partout.",
    },
    {
      id: "c2-p04",
      niveau: 3,
      notions: [
        "homonymes-temps",
        "direction"
      ],
      type: "qcm",
      question: "Quelle formule est une loi de la logique déontique standard et n'a pas d'équivalent en logique temporelle de Prior (où le temps peut ne pas avoir d'avenir) ?",
      options: [
        {
          t: "*O p → P p* : ce qui est obligatoire est permis.",
          juste: true,
          pourquoi: "C'est l'axiome D, valide parce que l'accessibilité déontique est sérielle ; en temps, $G p → F p$ exige un futur, et Kt n'impose pas que tout instant en ait un."
        },
        {
          t: "$G p → H p$.",
          pourquoi: "Aucune loi de ce genre : le futur et le passé sont indépendants."
        },
        {
          t: "$H p → P p$ dans tout temps.",
          pourquoi: "Il faut un passé ; au début du temps $H p$ est vraie et $P p$ fausse."
        },
        {
          t: "$P p → G P p$.",
          pourquoi: "C'est un axiome d'interaction de Kt, il existe donc bien en temporelle : ce n'est pas la bonne réponse."
        }
      ]
    },
    {
      id: "pr5",
      niveau: 3,
      notions: ["pas-toujours"],
      type: "qcm",
      question: "Soit □ « à tout successeur immédiat » et $G$ « à tout instant futur ». Que dit R($G$) = R(□)⁺ ?",
      options: [
        { t: "Que $G$ suit la fermeture transitive de la relation de succession immédiate.", juste: true, pourquoi: "Le futur est ce que l'on atteint en un nombre quelconque (non nul) de pas." },
        { t: "Que $G$ ne suit qu'un seul pas.", pourquoi: "C'est □ lui-même." },
        { t: "Que $G$ suit la converse de la succession.", pourquoi: "La converse est celle des opérateurs du passé." },
        { t: "Que $G$ est le dual de □.", pourquoi: "Le dual de □ est ◇ ; $G$ et □ n'ont pas la même relation." },
      ],
    },
    {
      id: "pr6",
      niveau: 3,
      notions: ["pas-toujours"],
      type: "vraifaux",
      affirmation: "Avec □ « au pas suivant », *G φ → □φ* est valide : ce qui est vrai de tout le futur est vrai au pas suivant.",
      juste: true,
      pourquoi: "Le successeur immédiat fait partie du futur : R(□) ⊆ R($G$).",
    },
    {
      id: "pr8",
      niveau: 3,
      notions: ["datation"],
      type: "vraifaux",
      affirmation: "T_t T_u p est équivalente à T_t p.",
      juste: false,
      pourquoi: "La date la plus intérieure l'emporte : T_t T_u p est équivalente à T_u p.",
    },
    {
      id: "pr10",
      niveau: 3,
      notions: ["quasi-constante"],
      type: "vraifaux",
      affirmation: "L'opérateur T_t de datation est ce que la logique hybride note @_t.",
      juste: true,
      pourquoi: "@_t évalue une formule à l'instant nommé t, comme T_t.",
    },
    {
      id: "pr11",
      niveau: 3,
      notions: ["datation-grammatical"],
      type: "qcm",
      question: "Dans une logique de la datation, n désignant « maintenant », comment définit-on $F p$ ?",
      options: [
        { t: "Il existe t avec n < t et T_t p.", juste: true, pourquoi: "Un instant postérieur à maintenant où p est vraie." },
        { t: "Il existe t avec t < n et T_t p.", pourquoi: "C'est $P p$ : un instant antérieur à maintenant." },
        { t: "Pour tout t avec n < t, T_t p.", pourquoi: "C'est $G p$." },
        { t: "T_n p.", pourquoi: "Cela dit seulement que p est vraie maintenant." },
      ],
    },
    {
      id: "pr14",
      niveau: 3,
      notions: ["theses-temps"],
      type: "valide-modal",
      formule: "P p → G P p",
      systeme: "Kt",
      consigne: "La permanence du passé $P p → G P p$ est-elle valide dans Kt, sans aucune hypothèse sur l'ordre ? Sinon, construis un contre-modèle.",
    },
    {
      id: "pr15",
      niveau: 3,
      notions: ["theses-temps"],
      type: "valide-modal",
      formule: "P p → G P p",
      systeme: "Kt4",
      consigne: "Et sur un temps transitif (Kt4) : la permanence du passé $P p → G P p$ est-elle valide ? Sinon, construis un contre-modèle.",
    },
    {
      id: "pr17",
      niveau: 3,
      notions: ["y-precedent"],
      type: "qcm",
      question: "Quatre instants t1 < t2 < t3 < t4 ; p est vraie en t2 et t3 seulement. En quels instants Y p, soit $⊥ S p$, est-elle vraie ?",
      options: [
        { t: "En t3 et en t4.", juste: true, pourquoi: "Y p demande que p soit vraie à l'instant immédiatement précédent : t2 pour t3, t3 pour t4. En t2, le précédent t1 n'a pas p ; t1 n'a pas de précédent." },
        { t: "En t2 et en t3.", pourquoi: "En t2, l'instant précédent est t1, où p est fausse." },
        { t: "En t1 et en t2.", pourquoi: "t1 n'a pas de précédent ; en t2 le précédent t1 n'a pas p." },
        { t: "En aucun.", pourquoi: "En t3, le précédent t2 vérifie p." },
      ],
    },
    {
      id: "pr18",
      niveau: 3,
      notions: ["vonwright"],
      type: "vraifaux",
      affirmation: "Trois instants t1 < t2 < t3, p vraie en t1 seulement et q en t3 seulement : « p et aussitôt après q », soit $p ∧ (⊥ U q)$, est vraie en t1.",
      juste: false,
      pourquoi: "L'instant immédiatement suivant t1 est t2, où q est fausse ; q n'arrive qu'en t3, que t2 sépare de t1.",
    },
    {
      id: "pr19",
      niveau: 3,
      notions: ["vonwright", "reduction-us"],
      type: "vraifaux",
      affirmation: "Dans les mêmes trois instants, « p, puis q », soit $p ∧ (⊤ U q)$, est vraie en t1.",
      juste: true,
      pourquoi: "p est vraie en t1 et q l'est en t3, un instant ultérieur : « puis » n'exige pas l'instant immédiat.",
    },
    {
      id: "pr20",
      niveau: 3,
      notions: ["anscombe"],
      type: "qcm",
      question: "Quatre instants t1 < t2 < t3 < t4 ; p est vraie en t2 et t3, q en t3 et t4. En quels instants « autrefois p et puis q », soit $⊤ S (p ∧ (⊤ U q))$, est-il vrai ?",
      options: [
        { t: "En t3 et en t4.", juste: true, pourquoi: "Il faut un instant antérieur où p est vraie et où q arrive ensuite : t2 convient (p en t2, q en t3), et il est antérieur à t3 et à t4. Pour t2, le seul antérieur t1 n'a pas p." },
        { t: "En t2 et en t3.", pourquoi: "En t2, il n'y a qu'un antérieur, t1, où p est fausse." },
        { t: "En t1 seulement.", pourquoi: "t1 n'a aucun antérieur." },
        { t: "En t1, t2, t3 et t4.", pourquoi: "t1 et t2 n'ont pas d'antérieur satisfaisant." },
      ],
    },
    {
      id: "pr21",
      niveau: 3,
      notions: ["anscombe"],
      type: "qcm",
      question: "Qu'est-ce qui distingue « autrefois p et puis q » de « p, puis q » dit du présent ?",
      options: [
        { t: "Le premier instant est passé ; le second, après lui, peut être passé, présent ou futur.", juste: true, pourquoi: "C'est la lecture $P(p ∧ F q)$ de Gardies." },
        { t: "Rien : ce sont deux écritures de la même formule.", pourquoi: "$p ∧ F q$ situe p au présent ; $P(p ∧ F q)$ le situe dans le passé." },
        { t: "Le second instant est nécessairement futur.", pourquoi: "Il est seulement postérieur au premier : il peut être passé ou présent." },
        { t: "Le premier instant est futur.", pourquoi: "« Autrefois » le place dans le passé." },
      ],
    },
    {
      id: "pr22",
      niveau: 3,
      notions: ["reduction-us"],
      type: "qcm",
      question: "Que montre la réduction de Kamp pour les foncteurs de Scott, de von Wright et d'Anscombe ?",
      options: [
        { t: "Qu'ils se définissent tous à l'aide de $U$ et $S$.", juste: true, pourquoi: "Ils ne sont pas primitifs, ce qui justifie le choix de $U$ et $S$ comme connecteurs de base." },
        { t: "Qu'ils sont tous équivalents à $F$ et $P$.", pourquoi: "$F$ et $P$ ne suffisent pas à dire « aussitôt après »." },
        { t: "Qu'ils sont indéfinissables.", pourquoi: "Ils se définissent avec $U$ et $S$." },
        { t: "Qu'ils n'ont aucun sens dans un temps discret.", pourquoi: "C'est dans un temps discret que « aussitôt après » prend tout son sens." },
      ],
    },
    {
      id: "pr23",
      niveau: 3,
      notions: ["reduction-us", "vonwright"],
      type: "vraifaux",
      affirmation: "« p et aussitôt après q » se définit à l'aide de $U$ seul : $p ∧ (⊥ U q)$.",
      juste: true,
      pourquoi: "Dans un temps discret, $⊥ U q$ dit que q est vraie au prochain instant : c'est $X q$.",
    },
    {
      id: "pr24",
      niveau: 3,
      notions: ["metrique"],
      type: "qcm",
      question: "Sur ℤ, que dit F₂ p en l'instant t ?",
      options: [
        { t: "p est vraie à l'instant t + 2.", juste: true, pourquoi: "F_n vise l'instant à distance n, et un seul." },
        { t: "p est vraie à un instant quelconque après t + 2.", pourquoi: "Ce serait un futur quelconque, pas un instant précis." },
        { t: "p est vraie à t − 2.", pourquoi: "C'est P₂ p." },
        { t: "p est vraie à tous les instants de t + 1 à t + 2.", pourquoi: "F_n ne vise qu'un instant." },
      ],
    },
    {
      id: "pr27",
      niveau: 3,
      notions: ["y-precedent"],
      type: "vraifaux",
      affirmation: "Dans un temps discret, φ → X Y φ est valide pour tout instant qui a un successeur.",
      juste: true,
      pourquoi: "Si t a un successeur immédiat t', alors t est le prédécesseur immédiat de t', donc Y φ est vraie en t' dès que φ l'est en t.",
    },
    {
      id: "p25",
      niveau: 4,
      notions: ["completude"],
      type: "qcm",
      question: "Dans la preuve de complétude de Kt, à quoi servent les axiomes $p → G P p$ et $p → H F p$ ?",
      options: [
        { t: "À montrer que dans le modèle canonique, la relation du passé est la converse de celle du futur.", juste: true, pourquoi: "Sans eux, les deux relations canoniques seraient indépendantes et on n'obtiendrait pas un cadre où $P$ lit le passé de $F$." },
        { t: "À rendre le modèle canonique fini.", pourquoi: "Le modèle canonique est infini ; la finitude se règle par filtration." },
        { t: "À rendre la relation transitive.", pourquoi: "La transitivité vient d'un autre axiome." },
        { t: "À éviter la règle de nécessitation.", pourquoi: "La nécessitation est nécessaire à Kt." },
      ],
    },
    {
      id: "p26",
      niveau: 4,
      notions: ["derives", "nonlois"],
      type: "valide-modal",
      formule: "F(p ∨ q) → F p ∨ F q",
      systeme: "Kt",
      consigne: "$F$ distribue-t-elle sur $∨$ dans le sens « $F(p ∨ q) → F p ∨ F q$ » ? Dis si la formule est valide dans Kt ; sinon, construis un contre-modèle.",
      explication: "Valide : un futur de la disjonction est un futur de l'un des deux membres. À l'inverse, $F p ∧ F q → F(p ∧ q)$ n'est pas valide (voir l'exercice suivant).",
    },
    {
      id: "p27",
      niveau: 4,
      notions: ["nonlois", "derives"],
      type: "construire-kripke",
      vraies: ["F p", "F q"],
      fausses: ["F(p ∧ q)"],
      consigne: "Construis un modèle et un instant où $F p$ et $F q$ sont vraies sans que $F(p ∧ q)$ le soit.",
    },
    {
      id: "p28",
      niveau: 4,
      notions: ["kamp"],
      type: "qcm",
      question: "Que dit le théorème d'expressivité de Kamp ?",
      options: [
        { t: "Sur ℕ et ℝ, toute formule du premier ordre à une variable libre sur (<, prédicats unaires) équivaut à une formule avec $U$ et $S$.", juste: true, pourquoi: "C'est l'énoncé de Kamp (1968) : $U$ et $S$ ont la puissance du premier ordre sur ces ordres." },
        { t: "$F$ et $P$ suffisent à exprimer tout le premier ordre.", pourquoi: "C'est faux : $F$ et $P$ n'expriment pas $U$." },
        { t: "La logique de Prior est équivalente au second ordre.", pourquoi: "Elle est un fragment du premier ordre pour l'évaluation en un instant." },
        { t: "$U$ est définissable à partir de $F$ et $G$ sur ℕ.", pourquoi: "C'est faux, et c'est ce qui justifie d'ajouter $U$." },
      ],
    },
    {
      id: "p30",
      niveau: 4,
      notions: ["extensions"],
      type: "qcm",
      question: "Quel est le rôle de l'opérateur « maintenant » de Kamp (1971) ?",
      options: [
        { t: "Renvoyer à l'instant de l'énonciation, même au milieu d'une formule évaluée à un autre instant.", juste: true, pourquoi: "Il demande deux instants dans l'évaluation : un instant de référence fixe et un instant courant." },
        { t: "Désigner le prochain instant.", pourquoi: "C'est ce que dit $⊥ U φ$ en temps discret." },
        { t: "Dire « dans $n$ unités de temps ».", pourquoi: "C'est le rôle des opérateurs métriques." },
        { t: "Nommer un instant par une variable.", pourquoi: "C'est la logique hybride (instants nommés)." },
      ],
    },
    {
      id: "pr12",
      niveau: 4,
      notions: ["datation-grammatical"],
      type: "vraifaux",
      affirmation: "En définissant $F$ et $P$ à partir de T_t et de <, chaque propriété de < (transitivité, densité…) se retrouve comme un axiome sur $F$ et $P$.",
      juste: true,
      pourquoi: "C'est le sens de la traduction : la structure de l'ordre se lit dans les axiomes des opérateurs relatifs au présent.",
    },
    {
      id: "pr25",
      niveau: 4,
      notions: ["metrique"],
      type: "vraifaux",
      affirmation: "Sur ℤ, F_n ¬p ↔ ¬F_n p est valide, alors que $F ¬p ↔ ¬F p$ ne l'est pas.",
      juste: true,
      pourquoi: "L'instant à distance n est unique, donc F_n est son propre dual ; $F$ quantifie sur plusieurs instants et ne commute pas avec la négation.",
    },
    {
      id: "pr26",
      niveau: 4,
      notions: ["metrique"],
      type: "vraifaux",
      affirmation: "Sur ℤ, $F p$ équivaut à « il existe n > 0 tel que F_n p ».",
      juste: true,
      pourquoi: "Un jour, c'est dans n unités pour un certain n > 0.",
    },
    {
      id: "p31",
      niveau: 5,
      notions: ["completude", "correction"],
      type: "vraifaux",
      affirmation: "Kt est correct et complet par rapport à la classe de tous les cadres (T, <).",
      juste: true,
      pourquoi: "La correction se prouve par induction sur les preuves, la complétude par le modèle canonique, où les axiomes d'interaction assurent que le passé est la converse du futur.",
    },
    {
      id: "p32",
      niveau: 5,
      notions: ["traduction"],
      type: "qcm",
      question: "Pourquoi la formule $G F p$ est-elle traduite avec deux quantificateurs imbriqués ?",
      options: [
        { t: "Parce que $G$ donne un $∀$ et $F$ un $∃$, ce qui donne ∀y(x < y → ∃z(y < z ∧ A(z))).", juste: true, pourquoi: "Chaque opérateur ajoute un quantificateur, relatif à l'instant précédent." },
        { t: "Parce que $G F p$ est du second ordre.", pourquoi: "Évaluée en un instant, c'est du premier ordre." },
        { t: "Parce qu'il faut deux valuations.", pourquoi: "Une seule valuation suffit." },
        { t: "Parce que $G F p$ est équivalente à $F G p$.", pourquoi: "Les deux ne sont pas équivalentes : $G F p$ est plus faible." },
      ],
    },
    {
      id: "p33",
      niveau: 5,
      notions: ["histoire"],
      type: "vraifaux",
      affirmation: "La sémantique de Prior pour $F$ et $P$ par une relation d'antériorité sur des instants est indépendante des idées de Kripke.",
      juste: false,
      pourquoi: "Prior doit beaucoup à Kripke : celui-ci lui a écrit en 1958 pour lui montrer comment lire les opérateurs sur un ensemble d'instants ordonnés, dont un temps ramifié. Prior avait d'abord pensé en termes d'axiomes.",
    },
  ],
};
