import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const necessaireDieu: Chapitre = {
  id: "necessaire-dieu",
  titre: "Nécessaire, possible, cause et Dieu comme Être nécessaire",
  resume:
    "Le nécessaire, le possible et l'impossible comme statuts de l'être ; l'aséité ; le prépondérant et la cause ; l'infini et l'impossibilité de la régression ; les preuves d'Avicenne, d'al-Ījī et de Rāzī avec leurs objections ; Dieu, l'Absolu et les attributs.",
  notions: [
    { id: "modalites", nom: "Wājib, mumkin, mumtaniʿ : les statuts de l'être et leur lien avec la logique" },
    { id: "necessites", nom: "Nécessaire et impossible par soi, par un autre, sous tous les aspects ; renversement des réalités" },
    { id: "aseite", nom: "Aséité et abaléité" },
    { id: "unicite", nom: "L'unicité du Nécessaire par soi" },
    { id: "murajjih", nom: "Le prépondérant (murajjiḥ), le principe de raison suffisante et la prépondérance sans cause" },
    { id: "dai", nom: "Le motif (dāʿī) distinct du prépondérant ; le statut du tarjīḥ" },
    { id: "causes", nom: "Les causes : quatre causes, cause totale, condition, empêchement, préparation" },
    { id: "fondement", nom: "La raison du besoin de cause : ḥudūth ou imkān" },
    { id: "plenitude", nom: "Puissance et acte : le potentiel présuppose l'actuel ; principe de plénitude" },
    { id: "infini", nom: "Infini en acte, infini en puissance, indéfini ; quantité et qualité" },
    { id: "regression", nom: "L'impossibilité de la régression infinie (tasalsul)" },
    { id: "preuves", nom: "Les preuves d'Avicenne, d'al-Ījī et de Rāzī" },
    { id: "objections", nom: "Les objections (Hume, Kant, Russell, « qui a créé Dieu ? ») et leurs réponses" },
    { id: "dieu", nom: "Dieu, la Déité, l'Absolu et la perfection" },
    { id: "attributs", nom: "Les attributs divins : tanzīh, voie négative, aḥwāl, limites de la connaissance de Dieu" },
    { id: "transcendance", nom: "Immanence et transcendance : panthéisme, panenthéisme, théisme" },
    { id: "lexique", nom: "Le vocabulaire du divin : théisme, déisme, théodicée, kénose, plérôme et autres termes" },
  ],
  sections: [
    {
      id: "modalites",
      titre: "Nécessaire, possible, impossible : les statuts de l'être",
      blocs: [
        {
          b: "p",
          t: "Toute chose se range sous l'un de trois statuts : le **wājib** (nécessaire : ce qui ne peut pas ne pas être), le **mumkin** (possible au sens strict, ou contingent : ce qui peut être et peut ne pas être) et le **mumtaniʿ** (impossible : ce qui ne peut pas être). Le manṭiq du site les traite comme les *matières* des propositions (voir les chapitres « Concept et jugement », « Les cinq universaux » et « Les propositions modales »), et la logique modale comme des modalités (voir « Nécessaire, possible, contingent », puis « Des mégariques à Kripke » pour les quatre statuts d'Ibn Sīnā). On ne les redéfinit pas ici : on les met au travail, pour répondre à une question de métaphysique. Qu'apprend-on sur une chose quand on sait qu'elle est nécessaire, possible ou impossible, et que faut-il, pour qu'un possible existe ?",
        },
        { b: "h", t: "Impossible et possible, par soi et par un autre" },
        {
          b: "p",
          t: "Ibn Sīnā (Avicenne, 980-1037) range les existants selon que leur nécessité vient d'eux-mêmes ou d'ailleurs. La même distinction vaut pour l'impossible et le possible. Le théologien ottoman Ibn Kemāl (Kemālpaşazade, 1468-1534) la pose en tête de son traité sur la contrainte et le décret, parce qu'elle sert à parler des actes qui n'ont pas eu lieu.",
        },
        {
          b: "def",
          titre: "impossible par soi, impossible par un autre",
          t: [
            "**Mumtaniʿ li-dhātihi** (impossible par soi, imtināʿ dhātī) : ce dont la réalisation est contradictoire en elle-même. Exemple classique : un cercle carré, ou la réunion de deux contradictoires.",
            "**Mumtaniʿ li-ghayrihi** (impossible par un autre) : une chose possible en elle-même, mais dont la réalisation est exclue par quelque chose d'extérieur à elle. Exemple de la théologie : ce que la science éternelle de Dieu a posé comme ne devant jamais se produire.",
            "**Mumkin li-dhātihi** (possible par soi) : ce qui n'est en soi ni nécessaire ni impossible, même si, de fait, il ne se produira pas. Ces définitions servent pour un acte qui ne sera pas accompli : l'impossibilité qui pèse sur lui est-elle dans sa nature (alors il est un contradictoire), ou vient-elle d'ailleurs (alors il reste possible en soi) ?",
          ],
        },
        {
          b: "p",
          t: "Cette distinction a une conséquence directe pour le débat sur l'obligation de faire ce que Dieu sait que personne ne fera (le cas d'Abū Lahab) : voir le chapitre « Obligation et pouvoir ; rétribution » du domaine « Morale et métaéthique ». Pour la métaphysique de l'existence, elle prépare le couple suivant.",
        },
        {
          b: "ex",
          titre: "un olivier",
          t: "L'essence d'olivier n'exige ni qu'il y ait cet olivier-ci, ni qu'il n'y en ait pas : il est **possible par soi**. S'il existe, c'est que ses causes (graine, sol, eau, soleil, jardinier) sont réunies : il est alors **nécessaire par un autre** (*wājib bi-ghayrihi*). Avant que ces causes soient réunies, son inexistence était **impossible de réaliser par un autre** : rien ne le faisait exister. À aucun moment son existence n'a été nécessaire *par soi*.",
        },
        {
          b: "piege",
          titre: "« Nécessaire par un autre » n'est pas « nécessaire par soi »",
          t: "Un possible qui existe est nécessaire *relativement à sa cause*, pas en lui-même : retire la cause, et rien n'empêche qu'il ne soit pas. Confondre les deux revient à croire que tout ce qui existe est éternel. De même, « possible par soi » ne veut pas dire « probable » ni « qui se produira » : un possible peut ne jamais se produire.",
        },
        { b: "h", t: "Nécessaire sous tous les aspects" },
        {
          b: "def",
          titre: "nécessaire de tous les côtés (min kull al-jihāt)",
          t: "Dans ses *Maṭālib* (vol. 6), à propos de l'essence du temps, Fakhr al-Dīn al-Rāzī (1149-1209) précise que le Nécessaire par soi est nécessaire d'existence **sous tous les aspects** (*min kull al-wujūh*, ou *min kull al-jihāt*). Cela exclut qu'Il soit le lieu d'altérations et de changements, et qu'une potentialité s'attache à Lui : rien en Lui n'est à l'état de simple possibilité. La précision sépare la nécessité **de l'être** de Dieu des relations qu'Il a avec le monde. Selon Rāzī, un changement dans ces relations et ces rapports n'entraîne aucun changement dans Son essence ni dans Ses attributs véritables. L'existence de Dieu est nécessaire ; il n'en suit pas que tout ce qui s'y rapporte le soit au même titre. On y reviendra à propos de la cause totale et de l'éternité de l'effet.",
        },
        {
          b: "p",
          t: "Pour un existant effectif, un seul des deux statuts de l'être reste ouvert : le mumtaniʿ est écarté par le fait même qu'il existe. Un existant est donc **wājib** ou **mumkin**, et il n'y a pas de troisième cas. C'est l'énoncé qu'al-Ījī (ʿAḍud al-Dīn al-Ījī, mort en 1355) place au point de départ de sa preuve de l'existence de Dieu : la contingence ne peut pas s'appliquer à Dieu, donc, s'il existe, Il est nécessaire. Autrement dit, « Dieu est wājib al-wujūd » est la pierre d'angle de sa doctrine ; le reste de l'étude de Dieu (éternité sans commencement ni fin, attributs négatifs, unicité, attributs positifs) s'en déduit ou s'y rattache.",
        },
        { b: "h", t: "Le renversement des réalités" },
        {
          b: "def",
          titre: "qalb al-ḥaqāʾiq, le renversement des réalités",
          t: "Le **qalb al-ḥaqāʾiq** est le fait de changer l'essence d'une chose en son contraire : que le nécessaire devienne possible, que le possible devienne nécessaire par lui-même, qu'une substance devienne un accident, que le nombre deux devienne impair. Les théologiens et les philosophes le tiennent pour **impossible par soi** : il fait tenir ensemble ce qu'une chose est et ce qu'elle n'est pas, comme le ferait une violation du principe de non-contradiction. Al-Ījī s'en sert comme argument d'impossibilité.",
        },
        {
          b: "p",
          t: "Appliqué à notre sujet, le principe donne deux résultats. Un être nécessaire par soi ne peut pas **cesser** de l'être (sinon, sa nécessité n'aurait pas été la sienne), et un possible par soi ne peut pas **devenir** nécessaire par soi (il reste, même quand il existe, dépendant de sa cause).",
        },
        { b: "h", t: "Ce que la logique ajoute" },
        {
          b: "p",
          t: "Dire d'un être qu'il est nécessaire, c'est dire qu'il **ne peut pas ne pas être** : c'est la définition du nécessaire en logique modale, et c'est ce que la métaphysique veut dire par « nécessité de l'existence ». Les opérateurs de la logique modale sont duals : « ce n'est pas possible que p » équivaut à « il est nécessaire que non-p ». Si l'on te dit qu'il est faux que *p* soit possible, tu peux donc conclure que *non-p* est nécessaire. Le mumkin, lui, n'est pas le simple possible : c'est le possible **dans les deux sens** (possible et possiblement non), ce que les manuels de manṭiq appellent le possible spécial.",
        },
        {
          b: "rem",
          titre: "une précision sur la traduction en symboles",
          t: "On lit parfois « wājib = □, mumkin = ◇ ». C'est trop rapide : ◇p est vrai aussi du nécessaire (ce qui est nécessaire est possible). Le mumkin au sens strict, la contingence, demande les deux opérateurs ensemble (possible et possiblement non). Le chapitre « Nécessaire, possible, contingent » de la logique modale détaille ces nuances.",
        },
        {
          b: "retenir",
          t: [
            "Trois statuts : wājib (ne peut pas ne pas être), mumkin (peut être et ne pas être), mumtaniʿ (ne peut pas être) ; un existant effectif est wājib ou mumkin.",
            "Par soi ou par un autre : un possible qui existe est nécessaire par sa cause, jamais par lui-même ; l'impossible par un autre reste possible en soi.",
            "Le Nécessaire par soi l'est sous tous les aspects : pas de changement, pas de potentialité. Sa nécessité ne rend pas nécessaire tout ce qui s'y rapporte.",
            "Le renversement des réalités est impossible : le nécessaire ne peut ni cesser ni devenir possible.",
          ],
        },
      ],
    },
    {
      id: "aseite",
      titre: "Aséité et abaléité : exister par soi, exister par un autre",
      blocs: [
        {
          b: "p",
          t: "La scolastique latine a forgé deux mots pour la distinction qui vient d'être posée : l'**aséité** (*aseitas*, de *a se*, « par soi ») et l'**abaléité** (*ab alio*, « par un autre »). Ils recouvrent presque exactement le couple d'Ibn Sīnā, mais ils mettent l'accent sur l'*origine* de l'existence plutôt que sur la modalité de l'essence.",
        },
        {
          b: "def",
          titre: "aséité",
          t: "L'**aséité** est le fait d'exister par soi : l'existence d'un tel être n'a pas de cause, ne vient d'aucun autre, n'a donc ni commencement ni origine. En termes d'Ibn Sīnā, c'est le **wājib al-wujūd bi-dhātihi**, le nécessaire d'existence par soi. L'aséité est en ce sens une nécessité d'existence (ce qui ne peut pas ne pas être), non un fait contingent qui se trouverait sans cause.",
        },
        {
          b: "def",
          titre: "abaléité",
          t: "L'**abaléité** est le fait d'être ou de devenir par un autre. Tout ce qui est contingent est ab alio : un **mumkin al-wujūd** existe, quand il existe, parce qu'une cause le fait exister (il est alors *wājib bi-ghayrihi*). Les deux notions se répondent : l'aséité est le pôle de l'être qui n'a besoin de rien, l'abaléité celui de l'être qui dépend d'un autre pour exister.",
        },
        {
          b: "piege",
          titre: "Aséité ne veut pas dire « sans effet »",
          t: "Un vocabulaire de métaphysique moderne définit l'aséité comme le fait d'être « sans cause ni effet attendu ». Le second membre est une erreur : chez les scolastiques, l'aséité signifie seulement l'existence par soi. Dieu est *a se*, et pourtant Il est la cause de tout le reste : l'aséité va avec des effets innombrables. Ne confonds pas non plus *a se* avec *per se* (« en soi »), qui dit qu'une chose subsiste sans reposer dans une autre (c'est le propre de la substance : voir « Substance, accident, matière et forme »). Un homme est *per se* mais *ab alio* : il subsiste en lui-même, mais il tient son existence de causes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "A se : par soi", t: "Latin : *aseitas*. Arabe : wājib al-wujūd bi-dhātihi. Statut : nécessaire, sans cause d'existence, sans commencement." },
            { titre: "Ab alio : par un autre", t: "Latin : *ab alio*. Arabe : mumkin al-wujūd bi-dhātihi, et wājib bi-ghayrihi une fois qu'il existe. Statut : dépend d'une cause pour exister." },
            { titre: "Per se : en soi", t: "Se dit de la subsistance, non de l'origine de l'existence. Une substance créée est *per se* (elle ne repose pas dans une autre) et *ab alio* (elle tient son existence d'ailleurs)." },
          ],
        },
        {
          b: "histoire",
          titre: "Thomas d'Aquin et la troisième voie",
          t: "Thomas d'Aquin (1225-1274) formule, dans la *Somme de théologie* (I, question 2, article 3, « troisième voie »), un raisonnement qui part du possible et du nécessaire. Il remarque que toute chose nécessaire tient la cause de sa nécessité d'ailleurs, ou ne la tient pas d'ailleurs, et qu'on ne peut remonter indéfiniment la série des nécessaires qui ont leur cause en autre chose : il faut donc poser un être nécessaire par lui-même, cause de la nécessité des autres. La parenté avec Ibn Sīnā est connue : la *Métaphysique* d'Ibn Sīnā circulait en traduction latine dès le XIIe siècle. Le chapitre « Les arguments modaux » (logique modale) formalise ce type de preuve ; on ne le reprend pas ici.",
        },
        { b: "h", t: "Pré-éternité et post-éternité" },
        {
          b: "p",
          t: "Si l'être nécessaire n'a pas de cause, il n'a pas eu de commencement : il est **azalī** (sans commencement, pré-éternel) ; et, parce qu'il ne peut cesser d'être sans renverser sa propre essence, il est **abadī** (sans fin, post-éternel). Le Coran dit de Dieu qu'Il est le Premier et le Dernier :",
        },
        {
          b: "p",
          t: "هُوَ ٱلْأَوَّلُ وَٱلْءَاخِرُ وَٱلظَّٰهِرُ وَٱلْبَاطِنُ وَهُوَ بِكُلِّ شَىْءٍ عَلِيمٌ (57:3) : « C'est Lui le Premier et le Dernier, l'Apparent et le Caché ; et Il est Omniscient de toute chose. »",
        },
        {
          b: "p",
          t: "Al-Ījī observe que les trois notions (être nécessaire, pré-éternel, post-éternel) vont ensemble : en prouvant la nécessité de l'être divin, on a déjà prouvé les deux autres. Les premiers théologiens prouvaient l'éternité sans commencement et la subsistance sans fin à part ; lui ne le fait pas. Il y a aussi une dispute sur la nature de la post-éternité (*baqāʾ*) : al-Ashʿarī la compte comme un attribut existentiel, al-Ījī comme une considération de l'esprit (*iʿtibārī*) qui n'ajoute rien à l'être divin.",
        },
        { b: "h", t: "L'unicité du Nécessaire par soi" },
        {
          b: "p",
          t: "Un seul être peut-il être nécessaire par soi, ou plusieurs ? La tradition avicennienne répond qu'un seul, et prouve la thèse à partir de la notion même de nécessité. Rāzī réunit plusieurs preuves de l'unicité dans les *Maṭālib* (vol. 6), et la considère comme un garde-fou : elle interdit de faire d'un second être, par exemple le temps, un autre Nécessaire.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "q → r", "r → ¬p"],
          conclusion: "¬p",
          legende: "L'argument d'Ibn Sīnā, en réduction à l'absurde. $p$ : « il y a deux êtres distincts, chacun nécessaire par soi » ; $q$ : « ils se distinguent par quelque chose en plus de leur nécessité d'exister » (sinon ils seraient un seul) ; $r$ : « chacun est composé : nécessité d'exister et trait distinctif » ; $¬p$ : « il n'y a pas deux nécessaires par soi », puisque le composé dépend de ses parties et n'est donc pas nécessaire par soi. De ces trois prémisses, on tire $p → ¬p$, donc $¬p$.",
        },
        {
          b: "p",
          t: "L'argument repose sur la thèse que le nécessaire par soi est **simple** : la composition d'un trait commun et d'un trait distinctif y introduit une dépendance envers des parties. Les théologiens ashʿarites, qui admettent des attributs distincts de l'essence sans les tenir pour des parties, n'ont pas besoin de cette thèse. Al-Ījī lui-même ne tire pas l'unicité de la seule notion de nécessité : il la prouve par le pouvoir et le prépondérant (voir le chapitre « Dieu, pouvoir et volonté chez al-Ījī » du domaine « Philosophie de la nature »). Le Coran dit simplement : *Il est Dieu, Unique* (sourate 112, v. 1, citée plus bas) et rappelle ailleurs que deux divinités feraient perdre l'ordre du monde (21:22).",
        },
        {
          b: "ex",
          titre: "le temps n'est pas un second Nécessaire",
          t: "Pour Rāzī, la durée (*mudda*, *dahr*) ressemble à ce qui est éternel : sans commencement connu, elle accompagne tout. Mais elle est le lieu des altérations, car antériorité et postériorité s'y succèdent. Elle n'est donc pas nécessaire sous tous les aspects, donc pas le Nécessaire par soi : elle est **contingente en soi et nécessaire par un autre**. L'unicité du Nécessaire interdit ainsi de diviniser le temps. L'analyse complète est dans le chapitre « Le compte platonicien du temps chez Rāzī » (domaine « Philosophie de la nature »).",
        },
        {
          b: "retenir",
          t: [
            "Aséité (a se) = nécessité d'exister par soi ; abaléité (ab alio) = exister par un autre. Correspondance : wājib bi-dhātihi / mumkin bi-dhātihi.",
            "L'aséité n'exclut pas des effets ; elle ne se confond pas avec la subsistance (per se).",
            "Le nécessaire par soi est sans commencement ni fin ; il est unique ; il n'y a pas de second Nécessaire, ni le temps ni le monde.",
          ],
        },
      ],
    },
    {
      id: "preponderant",
      titre: "Le prépondérant (murajjiḥ) et le principe de raison",
      blocs: [
        {
          b: "p",
          t: "Un possible est, par définition, également ouvert à l'existence et à l'inexistence. Qu'il existe plutôt qu'il n'existe pas suppose donc **quelque chose qui fait pencher la balance** : sans cela, l'un des deux côtés l'aurait emporté sans raison. Les penseurs de l'islam appellent cette chose le **murajjiḥ** (prépondérant) ou le **mukhaṣṣiṣ** (ce qui spécifie), et ce rôle est le fondement de presque toutes les preuves de ce chapitre.",
        },
        {
          b: "def",
          titre: "murajjiḥ, tarjīḥ",
          t: [
            "Le **murajjiḥ** est le facteur qui fait qu'un des deux côtés d'un possible (existence ou inexistence) prévaut sur l'autre. Le **tarjīḥ** est l'action de faire prévaloir : la prépondérance.",
            "Le principe est : **tarjīḥ bilā murajjiḥ muḥāl**, « faire prévaloir sans facteur prépondérant est impossible ». Nier ce principe, c'est admettre qu'un possible puisse passer à l'existence **sans aucune cause**.",
          ],
        },
        {
          b: "p",
          t: "Al-Ījī (*Mawāqif*) le formule ainsi : si deux possibilités sont également liées à un pouvoir, l'une ne peut passer à l'existence que par un facteur qui la spécifie ; sinon l'effet existerait sans cause. Il s'en sert pour la preuve du pouvoir, celle de la volonté et celle de l'unicité. C'est le **principe de raison suffisante** de Leibniz sous un autre nom : rien n'est sans raison. Le chapitre « Les arguments modaux » (logique modale) en discute la portée logique et ses difficultés (l'effondrement modal de van Inwagen) ; on ne les répète pas.",
        },
        { b: "h", t: "L'indifférence : de l'âne de Buridan aux deux coupes d'al-Ījī" },
        {
          b: "cartes",
          items: [
            { titre: "Aristote", t: "Dans *Du ciel* (II, 13), il évoque l'homme également affamé et assoiffé, placé entre un mets et une boisson, qui resterait immobile : l'équilibre parfait empêche de choisir." },
            { titre: "Al-Ghazālī (1058-1111)", t: "Dans le *Tahāfut al-falāsifa*, il donne l'exemple de deux dattes semblables devant un affamé, pour défendre une volonté capable de choisir sans motif distinctif. Les philosophes contestent qu'une indifférence parfaite existe : il y aurait toujours une différence, même cachée, qui explique le choix." },
            { titre: "Al-Ījī (mort en 1355)", t: "Deux exemples : l'homme qui fuit un lion et choisit l'une de deux routes sans avantage apparent, et l'assoiffé qui prend l'une de deux coupes d'eau identiques. Il en conclut que la volonté peut faire prévaloir un côté **sans motif**." },
            { titre: "L'âne de Buridan", t: "L'image est attribuée à Jean Buridan (XIVe siècle) ; on ne la retrouve pas telle quelle dans ses écrits conservés, mais Spinoza la mentionne (*Éthique*, II, 49). Elle sert surtout à ceux qui nient l'indifférence d'équilibre." },
            { titre: "Leibniz (1646-1716)", t: "Dans sa correspondance avec Samuel Clarke (1715-1716), il rejette l'indifférence parfaite au nom du principe de raison : un équilibre absolu ne produirait aucun choix." },
          ],
        },
        { b: "h", t: "Deux choses à ne pas confondre : le motif et le prépondérant" },
        {
          b: "def",
          titre: "dāʿī (motif) et murajjiḥ (prépondérant)",
          t: [
            "Le **dāʿī** est le **motif** : ce qui incline l'agent, un bénéfice perçu, un désir, une raison de choisir une chose plutôt qu'une autre.",
            "Le **murajjiḥ** est ce qui fait que l'un des deux possibles a effectivement lieu. Le motif est l'une des manières dont il peut être fourni ; la volonté elle-même, selon al-Ījī, en est une autre.",
          ],
        },
        {
          b: "p",
          t: "Al-Ījī le dit nettement : il ne nie pas que l'acte ait un prépondérant, il nie qu'il ait un motif. Il garde le premier et supprime le second : la **volonté** de l'agent est elle-même ce qui fait pencher, sans avantage préalable à poursuivre. Le point est important pour la preuve de Dieu, parce qu'il montre qu'on peut nier le motif sans nier la cause.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Prépondérance sans motif (tarjīḥ bilā dāʿī)", t: "**Possible.** Un agent volontaire peut préférer l'un de ses actes sans motif préalable : sa volonté suffit comme cause. Al-Jurjānī (*Sharḥ al-Mawāqif*, 3/159) le dit : faire prévaloir l'un de ses objets de pouvoir sans motif qui y appelle n'est pas la même chose que l'existence d'un côté sans cause." },
            { titre: "Prépondérance sans prépondérant (tarjīḥ bilā murajjiḥ)", t: "**Impossible.** Un possible qui passerait à l'existence sans aucune cause est exclu. Nier le motif ne ruine donc ni le principe de causalité ni la preuve de Dieu : tout ce qui vient à l'existence a une cause, et pour l'acte volontaire cette cause est la volonté de l'agent." },
          ],
        },
        {
          b: "p",
          t: "Pour Rāzī, au contraire, le prépondérant est le **motif contraignant** : lorsque le pouvoir et le motif sont réunis, l'acte est nécessaire. Les chapitres « La théorie de l'action humaine de Rāzī » et « Al-Ījī : kasb, motif et responsabilité » (domaine « Philosophie de la nature ») détaillent ce désaccord sur la liberté. Ici, on retient seulement le point logique commun : tous les deux admettent qu'un possible ne passe pas à l'existence sans cause.",
        },
        { b: "h", t: "Le même principe prouve Dieu et menace la liberté" },
        {
          b: "p",
          t: "Rāzī, dans le *Mulakhkhaṣ*, s'appuie sur le principe de prépondérance pour montrer que les actes humains sont contraints (*jabr*). Voici l'argument, en gardant seulement ses articulations. On précise d'abord ce qu'il refuse : que la cause rende l'acte seulement « plus probable » (*awlā*). Ou bien l'avantage de probabilité ne change rien (les deux côtés restent équivalents, et rien n'a tranché), ou bien il change quelque chose (le côté le plus fort l'emporte, donc l'acte devient nécessaire).",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["¬p → s", "p → q", "q → r", "r → s"],
          conclusion: "s",
          legende: "L'argument du prépondérant, schématisé. $p$ : « l'agent peut produire l'un ou l'autre de deux opposés » ; $q$ : « la production de l'un des deux exige un prépondérant » ; $r$ : « quand le prépondérant est présent, l'acte est nécessaire » (s'il ne l'était pas, l'effet resterait équivalent à son contraire, sans atteindre l'existence) ; $s$ : « l'acte est contraint (jabr) ». Si l'agent ne peut pas produire les opposés, il est contraint ; s'il le peut, le prépondérant est requis, donc l'acte est nécessaire, donc contraint. Dans l'original, une étape intermédiaire examine d'où vient le prépondérant (de l'agent ou de Dieu) et répète la même disjonction ; le schéma l'omet.",
        },
        {
          b: "rem",
          titre: "la tension reconnue par Rāzī",
          t: "L'argument est valide : sa force dépend de la vérité de ses prémisses, en particulier de la deuxième et de la troisième. Rāzī les affirme au nom du principe qui lui sert aussi à prouver le Créateur : nier la prépondérance revient, dit-il, à nier la preuve de Dieu par la contingence, qui repose sur elle. Le même principe sert donc à établir Dieu et à nier un libre arbitre d'indifférence, ce qui crée une tension que Rāzī reconnaît lui-même. Al-Ījī la dénoue en distinguant le motif et le prépondérant (voir plus haut). Aucune des deux voies n'est neutre : l'une défend le principe en sacrifiant l'indifférence, l'autre défend la liberté en limitant le principe à l'existence sans cause.",
        },
        { b: "h", t: "Qu'est-ce que la prépondérance ? Trois thèses" },
        {
          b: "p",
          t: "Reste une question de pure métaphysique : le tarjīḥ est-il une chose qui existe, en plus de l'effet ? Si oui, il est lui-même un possible qui a besoin d'une cause, et la question revient. Les auteurs se divisent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Rāzī : un attribut existentiel antérieur", t: "La prépondérance précède l'existence de l'effet. C'est un attribut existentiel : à ce titre, il doit avoir un substrat (*maḥall*) et ne se confond pas avec l'effet produit." },
            { titre: "Al-Ījī : un attribut qui accompagne l'existence", t: "La prépondérance se produit avec l'existence de l'objet : c'est un attribut de l'existence qui ne subsiste pas sur autre chose. Il refuse donc d'en faire un être séparé." },
            { titre: "Al-Jurjānī : un être de raison (iʿtibārī)", t: "La prépondérance n'est pas nécessairement existentielle : ce qui est non existentiel (*ʿadamī*) peut aussi être renouvelé. C'est une considération attachée au possible tel qu'on le conçoit, non une chose du monde. Al-Siyālkūtī commente que la réponse polémique donnée plus haut est supplantée par la vraie réponse, celle-ci." },
          ],
        },
        {
          b: "p",
          t: "Pour al-Ījī, les deux versions de sa pensée se rejoignent : la prépondérance est à la fois l'acte de choisir et l'attribut de l'objet choisi. Elle n'a pas à être une chose de plus qu'il faudrait expliquer à son tour.",
        },
        {
          b: "retenir",
          t: [
            "Un possible est également ouvert aux deux côtés ; pour qu'un côté l'emporte, il faut un prépondérant (murajjiḥ).",
            "Tarjīḥ bilā murajjiḥ est impossible ; tarjīḥ bilā dāʿī (sans motif) est possible pour un agent volontaire, selon al-Ījī.",
            "Le même principe sert à prouver le Créateur et, chez Rāzī, à nier la liberté d'indifférence.",
            "Le statut du tarjīḥ est discuté : attribut existentiel antérieur (Rāzī), attribut de l'existence (al-Ījī), être de raison (al-Jurjānī).",
          ],
        },
      ],
    },
    {
      id: "causalite",
      titre: "Causalité métaphysique : causes, conditions, préparation",
      blocs: [
        {
          b: "p",
          t: "Tout ce chapitre emploie le mot « cause » sans cesse. Ce n'est pas une cause au sens de la physique (un choc qui déplace une bille) mais une cause au sens de la **métaphysique** : ce *en vertu de quoi* une chose existe plutôt que de ne pas exister. La causalité de la nature, avec Hume, l'ordre habituel et l'occasionnalisme, est étudiée dans le chapitre « Causalité naturelle et divine, occasionnalisme » (domaine « Philosophie de la nature ») ; on ne retient ici que ce qu'il faut pour comprendre les preuves de l'Être nécessaire.",
        },
        { b: "h", t: "Les quatre causes" },
        {
          b: "p",
          t: "Aristote distingue quatre manières de répondre à la question « pourquoi ? » (*Physique*, II, 3 ; *Métaphysique*, Δ, 2). La tradition les reprend sous le nom de causes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Cause matérielle", t: "Ce dont la chose est faite, et qui subsiste en elle : le bronze d'une statue." },
            { titre: "Cause formelle", t: "Ce qui fait que la chose est ce qu'elle est : sa forme, son essence. Pour les platoniciens, elle advient d'après un modèle (un archétype) ; elle suppose un substrat capable de la recevoir, qu'on dira plus ou moins malléable." },
            { titre: "Cause efficiente (fāʿilī)", t: "Ce qui produit le changement ou fait exister : le sculpteur. C'est celle qui compte pour les preuves de ce chapitre : on cherche l'agent (fāʿil) qui fait passer un possible à l'existence." },
            { titre: "Cause finale", t: "Ce en vue de quoi la chose est faite. Voir le chapitre « Finalité, ordre du monde et théodicée » (domaine « Philosophie de la nature »)." },
          ],
        },
        { b: "h", t: "Cause totale, condition, empêchement" },
        {
          b: "def",
          titre: "cause totale, condition, empêchement",
          t: [
            "La **cause totale** (*ʿilla tāmma*) est l'ensemble des facteurs qui, réunis, suffisent à produire l'effet : l'agent, la matière, les conditions requises et l'absence d'empêchement. Dès qu'elle est complète, l'effet est nécessaire.",
            "La **condition** (*sharṭ*) est ce dont dépend l'efficacité de la cause sans être l'agent lui-même. L'**empêchement** (*māniʿ*) est ce dont l'absence est requise : il fait partie de la cause totale par son absence.",
          ],
        },
        {
          b: "ex",
          titre: "l'allumette et l'oxygène",
          t: "Une allumette frottée met le feu à un tas de paille. L'allumette (le geste, la friction) est l'agent. L'oxygène de l'air est une **condition** : sans lui, l'allumette ne s'enflamme pas, mais il n'allume rien à lui seul. Une averse qui a trempé la paille est un **empêchement** : son absence fait partie de la cause totale. La cause totale est donc : allumette frottée, oxygène, paille sèche.",
        },
        {
          b: "histoire",
          titre: "Platon et « ce sans quoi la cause ne serait pas cause »",
          t: "Dans le *Phédon* (99b), Socrate reproche aux physiciens de confondre la vraie cause (*aition*) avec ce sans quoi la cause ne serait pas cause : les os et les muscles sont nécessaires pour qu'il reste assis en prison, mais la raison pour laquelle il y reste est son jugement sur ce qui est le meilleur. C'est l'ancêtre de la distinction entre cause et condition (la *synaition* des Grecs, la « concause »). Certains auteurs modernes donnent à ce mot un sens très différent ; on garde ici celui de Platon.",
        },
        {
          b: "p",
          t: "Cette notion a une portée théologique immédiate. Si la cause totale de l'effet est éternelle et complète, son effet l'est aussi : c'est l'argument qui conduit les philosophes à l'éternité du monde, et qui conduit les théologiens ashʿarites à répondre que Dieu agit par une **volonté** qui choisit le moment, non par une nécessité de nature. Le chapitre « Création du monde : ḥudūth et qidam » (domaine « Philosophie de la nature ») expose ce débat. Quant à savoir si un existant éternel pourrait cesser d'exister (c'est la cinquième objection que discute Rāzī), le renversement des réalités vu plus haut règle le cas du Nécessaire par soi : il ne peut pas cesser de l'être.",
        },
        { b: "h", t: "La préparation et le Donneur de formes" },
        {
          b: "p",
          t: "Les falāsifa (Ibn Sīnā en tête) distinguent la cause qui fait **exister** de la disposition qui rend la matière capable de recevoir l'existence. Quand un pouvoir et un motif se réunissent, disent-ils, une **préparation** (*istiʿdād*) complète apparaît dans le sujet ; ces dispositions physiques ne peuvent rien faire exister par elles-mêmes. L'existence vient du **Donneur de formes** (*wāhib al-ṣuwar*), l'Intellect agent, qui émane sur les essences prêtes à la recevoir.",
        },
        {
          b: "p",
          t: "Rāzī adopte une partie de cette théorie : il accepte que des objets physiques fournissent la préparation à un événement. Il rejette en revanche l'émanation et l'intermédiaire cosmogonique de l'Intellect agent : l'événement est amené à l'existence directement par Dieu. La préparation est donc une condition réelle, mais l'agent qui fait exister reste Dieu seul.",
        },
        { b: "h", t: "Pourquoi un possible a-t-il besoin d'une cause : ḥudūth ou imkān ?" },
        {
          b: "p",
          t: "On répète que « le possible a besoin d'une cause ». Mais **de quoi vient le besoin** ? La question est celle de la raison du besoin de cause (*ʿillat al-iḥtiyāj ilā l-sabab*). Al-Taftāzānī (1322-1390), dans son *Sharḥ al-Maqāṣid*, en rapporte les réponses, et le débat sépare deux grands camps.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le ḥudūth (l'origination) : les premiers théologiens", t: "Une chose a besoin d'une cause parce qu'elle a **commencé** : elle est passée du non-être à l'être, et ce passage demande un agent. Avantage : la preuve va directement au commencement du monde. Objection : si le besoin vient seulement du commencement, une chose sans commencement n'aurait pas besoin de cause, ce que nient les philosophes." },
            { titre: "L'imkān (la contingence) : les philosophes et des ashʿarites tardifs", t: "Une chose a besoin d'une cause parce que son essence n'exige pas son existence. Ce besoin dure autant que la chose : même un monde sans commencement aurait besoin de Dieu. Avantage : la preuve ne dépend pas de la création dans le temps. Objection ashʿarite : la contingence est une considération de l'esprit, négative, qui ne saurait fonder à elle seule une dépendance réelle, et elle ne prouve pas que la cause agisse librement." },
            { titre: "Les deux, ou l'un comme condition de l'autre", t: "Les derniers auteurs hésitent : faut-il compter les deux (origination et contingence) ensemble, et comme cause entière, comme cause partielle ou seulement comme condition ? Ils n'ont pas tranché." },
          ],
        },
        {
          b: "rem",
          t: "L'enjeu est le même que dans les preuves : pour une preuve fondée sur le ḥudūth, il faut établir le commencement du monde avant de parler de cause ; pour une preuve fondée sur l'imkān, il suffit que le monde soit contingent. On y revient quand on examine la question « qui a créé Dieu ? » : selon le fondement choisi, l'Être nécessaire échappe à la question pour une raison précise (voir « Les objections et leurs réponses »).",
        },
        { b: "h", t: "Nature naturante, nature naturée" },
        {
          b: "def",
          titre: "natura naturans, natura naturata",
          t: "Spinoza (1632-1677) distingue dans l'*Éthique* (I, proposition 29, scolie) la **nature naturante** (*natura naturans* : Dieu en tant que cause libre, ce qui est en soi et se conçoit par soi) et la **nature naturée** (*natura naturata* : tout ce qui suit de la nécessité de Dieu). La formule vient de la scolastique latine. Elle rappelle la différence entre le Créateur (*khalq* : l'acte de créer) et le créé, mais Spinoza identifie Dieu et la nature (*Deus sive Natura*), ce que la théologie islamique refuse au nom de la transcendance (voir plus bas).",
        },
        { b: "h", t: "Ce qui est en puissance suppose ce qui est en acte" },
        {
          b: "p",
          t: "Aristote pose (*Métaphysique*, Θ, 8) que l'acte est antérieur à la puissance : ce qui est en puissance ne passe à l'acte que par l'action de quelque chose qui est déjà en acte. Ibn Sīnā en tire un argument sur la prophétie, que Rāzī n'adopte pas tel quel. Les chapitres du domaine « Morale et métaéthique » (« Rāzī perfectionniste : vertu, perfection et prophétie ») en traitent le contenu moral ; on en retient ici la structure métaphysique.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "p → q"],
          conclusion: "q",
          legende: "L'argument d'Ibn Sīnā sur l'intuition (*ḥads*). $p$ : « l'intuition est en puissance chez certains êtres humains » ; $p → q$ est une application du principe « ce qui est en puissance chez certains doit exister en acte chez quelqu'un », avec $q$ : « il existe un être humain chez qui l'intuition est en acte » (le prophète). La forme est un simple modus ponens ; toute la charge est dans le principe.",
        },
        {
          b: "p",
          t: "Rāzī, lui, refuse cet argument (contre ce que suggère l'interprétation de Griffel) et fonde sa vue sur l'**induction** (*istiqrāʾ*) : l'observation de la hiérarchie des êtres, qui donne, dit-il, pleine certitude (*al-qaṭʿ wa-l-yaqīn*). Une idée voisine est le **principe de plénitude** : toute possibilité d'une hiérarchie est réalisée. Shahrastānī (1086-1153) l'applique à la hiérarchie cosmique (*al-Milal wa-l-niḥal*) : chaque degré possible, du plus parfait au plus imparfait, a des représentants réels. Pour la perception, il y aurait donc quelqu'un chez qui le type le plus élevé est actualisé le plus parfaitement. L'historien Arthur Lovejoy a nommé et étudié ce principe en 1936 (*The Great Chain of Being*).",
        },
        {
          b: "piege",
          titre: "Le principe n'est pas évident",
          t: "Beaucoup de possibles ne se réalisent jamais. Ibn Kemāl l'avait noté en définissant le possible par soi qui, de fait, n'aura pas lieu. Un possible peut rester inactualisé sans contradiction, et l'argument de l'actuel antérieur au potentiel (« quelqu'un doit avoir ce qui est possible chez d'autres ») est plus fort que l'argument de plénitude (« tout ce qui est possible est réalisé »). Le second revient à dire que tout possible est ou sera réalisé, ce qui est la conclusion de l'argument dominateur de Diodore, étudié dans le chapitre « Les arguments modaux » (logique modale) avec ses difficultés.",
        },
        {
          b: "retenir",
          t: [
            "Cause efficiente, matérielle, formelle, finale : les preuves de l'Être nécessaire portent sur la cause efficiente.",
            "Cause totale = agent, matière, conditions, absence d'empêchement ; sa complétude rend l'effet nécessaire.",
            "Le besoin de cause vient du ḥudūth (premiers théologiens) ou de l'imkān (philosophes, ashʿarites tardifs) ; le choix décide de la forme de la preuve.",
            "Le potentiel présuppose l'actuel (Aristote) ; le principe de plénitude est plus fort et plus contesté.",
          ],
        },
      ],
    },
    {
      id: "infini",
      titre: "Infini et indéfini",
      blocs: [
        {
          b: "p",
          t: "Deux questions de ce chapitre exigent qu'on sache ce qu'est un infini : peut-il y avoir une série **infinie** de causes (voir la section suivante) ? et que veut-on dire quand on appelle Dieu, ou ses attributs, **infinis** ? Les deux emplois ne se recouvrent pas. On commence donc par distinguer les mots.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Indéfini (infini en puissance)", t: "Ce à quoi on peut toujours ajouter, ou ce qu'on peut toujours diviser : la suite des entiers, qu'on ne finit pas de compter. À chaque étape, la quantité est finie ; c'est le processus qui n'a pas de terme. C'est l'infini **potentiel** d'Aristote (*Physique*, III, 4-8)." },
            { titre: "Infini en acte (actuel)", t: "Une totalité infinie qui existe tout entière à la fois : l'ensemble de tous les entiers pris d'un coup. Aristote le refuse pour les grandeurs réelles ; Cantor (années 1870-1890) en fait un objet de la mathématique." },
            { titre: "Illimité par privation d'étendue", t: "Ce qui n'a pas de limite parce qu'il n'a pas d'étendue : un être non spatial n'est pas borné par un lieu, sans pour autant être « infini » au sens d'une grandeur sans fin. C'est le sens que certains auteurs donnent à l'illimitation de l'Absolu, qu'ils distinguent de l'infinité proprement dite." },
          ],
        },
        {
          b: "def",
          titre: "indéfini, infini, maximalisable",
          t: [
            "L'**indéfini** est ce à quoi on peut toujours ajouter : une chose finie qu'on peut agrandir sans fin reste finie à chaque instant.",
            "L'**infini**, au sens fort que lui donne l'auteur d'un vocabulaire de métaphysique moderne (Jean Alphonse, 2004), est un contenu auquel on peut ajouter ou retrancher du fini sans le changer. L'infini n'est pas non plus un fini « maximal » : il n'y a pas de plus grand entier, et l'infini n'est pas le plus grand des entiers.",
          ],
        },
        {
          b: "p",
          t: "La mathématique donne de cette propriété une expression précise. Richard Dedekind (1888) a défini un ensemble infini comme un ensemble qui peut être mis en bijection avec une de ses parties propres. Georg Cantor a montré que l'ensemble des entiers naturels est le plus petit ensemble infini (son cardinal est noté *ℵ₀*) et que *ℵ₀ + 1 = ℵ₀*, ou encore *ℵ₀ + n = ℵ₀* pour tout entier fini *n* : on n'augmente pas un infini en lui ajoutant un nombre fini d'éléments. Voir le chapitre « Rappels de théorie des ensembles » (logique « Métathéorie ») pour l'équipotence et le cardinal, et « Ce qu'on peut exprimer » (logique « Second ordre et ordre supérieur ») pour la définition de la finitude.",
        },
        { b: "h", t: "Le raisonnement dit « de l'asorité »" },
        {
          b: "p",
          t: "Jean Alphonse forge le mot *asorité* à partir de *sorite* (le paradoxe du tas, traité dans le chapitre « Le vague et les degrés » de la logique floue) pour désigner un raisonnement très simple : on ne passe pas du fini à l'infini en ajoutant du fini au fini. Le raisonnement n'a pas la forme du paradoxe du tas (il ne concerne pas un prédicat vague) ; c'est un argument sur ce que les opérations finies peuvent atteindre.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "p → q", "q → r"],
          conclusion: "r",
          legende: "$p$ : « en ajoutant du fini au fini, on reste dans le fini » ; $q$ : « aucun nombre fini d'étapes ne produit l'infini » ; $r$ : « l'Infini n'est pas une limite atteinte en poussant le fini à bout ». La forme est une chaîne de modus ponens. Les prémisses sont vraies en arithmétique (aucun entier n'est infini, ce qu'on prouve par récurrence).",
        },
        {
          b: "piege",
          titre: "Ce que cet argument ne prouve pas",
          t: "Il établit qu'aucun nombre fini d'opérations n'atteint un infini ; il n'établit **pas** qu'un infini actuel existe. L'égalité *ℵ₀ + n = ℵ₀* décrit une propriété des cardinaux infinis : elle ne dit rien sur l'existence d'un infini réel, ni sur celle de Dieu. L'argument a en revanche un parent classique dans le kalām : l'impossibilité d'une série infinie actuelle *formée par addition successive* (voir la section suivante).",
        },
        { b: "h", t: "Quantité et qualité : l'infinité du pouvoir divin" },
        {
          b: "p",
          t: "Al-Ījī distingue deux catégories : le **kam** (la quantité : ce qui se compte, nombre ou grandeur) et le **kayf** (la qualité). La quantité ne peut être infinie en acte ; la qualité peut ne pas avoir de borne. Les attributs divins, dont le pouvoir, sont des qualités : ils ne sont donc pas soumis à la finitude qui interdit une quantité infinie en acte.",
        },
        {
          b: "p",
          t: "Al-Ījī précise l'infinité du pouvoir par ses *attachements* (*taʿalluqāt*), c'est-à-dire les choses sur lesquelles il porte. L'attachement **potentiel** est infini, car il tient à l'attribut lui-même : le pouvoir de Dieu s'étend à tous les possibles. L'attachement **actuel** est toujours fini, parce qu'il ne porte que sur les êtres contingents effectivement créés. On retrouve la distinction d'Aristote : l'infini est en puissance, le fini en acte. Pour le détail du pouvoir divin, voir « Dieu, pouvoir et volonté chez al-Ījī » (domaine « Philosophie de la nature »).",
        },
        {
          b: "retenir",
          t: [
            "Indéfini = toujours extensible ; infini en acte = totalité infinie achevée ; illimité par privation d'étendue = sans lieu.",
            "Un infini n'est pas un fini très grand : *ℵ₀ + n = ℵ₀*, et aucun nombre fini d'étapes n'y mène.",
            "Cela ne démontre pas qu'un infini actuel existe, ni qu'il n'existe pas.",
            "Pour al-Ījī, la quantité ne peut pas être infinie en acte, mais les attributs divins sont des qualités ; l'attachement potentiel du pouvoir est infini, l'actuel est fini.",
          ],
        },
      ],
    },
    {
      id: "regression",
      titre: "La régression infinie (tasalsul) est-elle impossible ?",
      blocs: [
        {
          b: "p",
          t: "Toutes les preuves de l'Être nécessaire passent par un pas décisif : si chaque possible dépend d'une cause qui est elle-même possible, on obtient une chaîne, et il faut dire pourquoi cette chaîne ne peut pas s'étendre sans fin. Les penseurs de l'islam appellent cette extension sans fin le **tasalsul** (régression infinie, ou récurrence infinie) ; la chaîne qui reviendrait sur elle-même est le **dawr** (cercle). Les deux sont tenus pour impossibles, mais pour des raisons différentes.",
        },
        {
          b: "def",
          titre: "tasalsul et dawr",
          t: [
            "Le **tasalsul** (تسلسل) est une série de causes dont chaque terme dépend du suivant sans que la série ait de premier terme.",
            "Le **dawr** (دور) est la dépendance circulaire : A dépend de B, B de C, C de A. Le cercle est plus facile à écarter : A dépendrait de lui-même, donc il serait antérieur à lui-même pour exister.",
          ],
        },
        { b: "h", t: "Deux sortes de séries : par soi et par accident" },
        {
          b: "p",
          t: "Il faut d'abord distinguer deux situations, que les médiévaux latins appellent *per se* et *per accidens*, et les falāsifa causes essentiellement ordonnées et causes successives.",
        },
        {
          b: "ex",
          titre: "la main, le bâton, la pierre",
          t: "La main pousse le bâton qui pousse la pierre (Aristote, *Physique*, VIII, 5). Les causes agissent **en même temps** et chacune n'agit que parce qu'elle est mue par la précédente : le bâton, seul, ne ferait rien. Si cette série n'avait pas de premier terme, aucun terme n'agirait : la série tout entière n'est qu'une transmission d'une action venue de plus haut. C'est une série **par soi** (ou essentiellement ordonnée). À l'inverse, un père engendre un fils qui engendre à son tour un fils : chaque père agit par sa propre puissance, et la mort du grand-père n'arrête pas le petit-fils. C'est une série **par accident** (ou successive).",
        },
        {
          b: "p",
          t: "Ibn Sīnā, Thomas d'Aquin et la plupart des médiévaux tiennent la première pour impossible à l'infini, au moins dans l'ordre de l'existence. Pour la seconde, ils sont plus partagés. Ibn Sīnā l'admet en un sens (il tient l'éternité du monde). Thomas d'Aquin estime que la raison ne peut pas démontrer que le monde a commencé (*Somme de théologie*, I, question 46, article 2), donc qu'une suite passée infinie de causes accidentelles n'est pas démontrée impossible. Pour les théologiens du kalām, au contraire, **même une série successive** ne peut pas être infinie en acte : c'est ce qui sépare le plus nettement kalām et falsafa sur la question.",
        },
        { b: "h", t: "Les arguments contre la régression infinie" },
        {
          b: "p",
          t: "Al-Ījī (*Mawāqif*) traite le tasalsul avec le plus grand soin : c'est, de son avis, l'argument le plus important de toute la preuve du Créateur, car il intervient dans chacune des quatre impossibilités qu'il oppose à qui nierait le pouvoir de Dieu (voir plus bas). Il en rapporte plusieurs preuves, dont les plus connues sont indiquées ici. Selon une étude moderne de sa métaéthique, il avance cinq arguments dont un seul est démonstratif, les autres reposant sur des prémisses supposées ou contestées ; le détail est dans le commentaire d'al-Jurjānī (*Sharḥ al-Mawāqif*).",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'argument de la formation par addition", t: "Une série ne peut être infinie en acte si elle se forme en ajoutant un terme après l'autre, car on ne termine pas une addition sans fin. Al-Kindī (v. 801-873) le dit, après Philopon (VIe siècle) ; al-Ghazālī (1058-1111) le reprend ; William Lane Craig le remet au centre de la discussion dans *The Kalām Cosmological Argument* (1979). Réponse classique : une série **sans commencement** n'est pas formée en partant d'un premier terme ; chaque événement passé est atteint en un nombre fini d'étapes depuis n'importe quel événement antérieur, sans qu'on ait à « parcourir » l'infini." },
            { titre: "L'argument de l'application (taṭbīq)", t: "On compare la série de toutes les causes jusqu'à aujourd'hui (A) et la même série privée de ses mille termes les plus récents (B). B est une partie de A. Si A est infinie, B l'est aussi, et l'on peut apparier chaque terme de B à un terme de A : B serait égale à A, une partie égale au tout, ce qui est absurde ; donc A est finie. Réponse : c'est exactement ce que Dedekind et Cantor ont pris pour définition de l'infini : un ensemble infini est équipotent à une de ses parties propres. L'argument suppose donc qu'une partie est toujours plus petite que le tout, vrai du fini, non de l'infini." },
            { titre: "Les paradoxes de l'infini en acte", t: "L'hôtel de Hilbert (attribué à David Hilbert, années 1920) a une infinité de chambres toutes occupées ; un nouvel arrivant y trouve pourtant une place, en décalant chaque occupant d'une chambre. On y voit une absurdité, que l'on impute à l'existence d'un infini réel. Les mathématiciens répondent que ce sont des propriétés étranges mais non contradictoires, les mêmes qui définissent l'infini ; reste à savoir si le monde physique peut en réaliser un." },
            { titre: "L'argument par la dépendance", t: "Dans une série de causes dont chacune dépend de la suivante pour exister, chaque terme est possible par soi. Le tout formé par tous ces termes est lui aussi possible par soi (il dépend de ses parties) ; il lui faut donc une cause **extérieure** à la série, et la série n'a plus de raison d'être infinie. C'est la ligne d'Ibn Sīnā. On la discute dans la section sur les objections (composition, fait brut)." },
          ],
        },
        {
          b: "rem",
          t: "Le choix entre ces arguments change ce qu'on prouve. Les trois premiers visent la **possibilité** d'une série infinie ; le dernier ne dit pas que cette série est impossible, mais qu'elle ne répond pas à la question « pourquoi y a-t-il cette série plutôt qu'une autre chose ou rien ? ». Une série infinie *possible* mais *inexpliquée* n'est pas la même chose qu'une série infinie *impossible*.",
        },
        { b: "h", t: "Un adversaire précis : les philosophes de l'éternité" },
        {
          b: "p",
          t: "Selon al-Ījī et ses commentateurs, l'adversaire principal est le philosophe (falīsūf) qui admet une succession infinie d'événements dans le passé *et* un Dieu cause nécessaire du monde. Il accepte que Dieu soit au sommet, mais refuse que le monde ait commencé. Contre lui, le kalām soutient que cette série infinie d'événements est impossible : al-Ghazālī (*Tahāfut al-falāsifa*, première discussion) en fait l'un de ses arguments principaux.",
        },
        { b: "h", t: "La régression des buts : un usage théologique du même argument" },
        {
          b: "p",
          t: "Al-Ījī emploie la même impossibilité contre les muʿtazilites, qui soutiennent que tout acte de Dieu a un but. Il reprend, sous une forme abrégée, un argument d'al-Āmidī (mort en 1233) : si tout acte divin a un but, le but d'un acte est lui-même un acte, qui a son but, et ainsi de suite.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → (r ∨ s)", "¬r", "s → ¬p"],
          conclusion: "¬p",
          legende: "$p$ : « tout acte divin a un but » (la thèse muʿtazilite, supposée un instant) ; $r$ : « la suite des buts est une régression infinie (impossible) » ; $s$ : « elle s'arrête sur un acte voulu pour lui-même » ; mais un tel acte est un acte divin sans but extérieur, donc $s → ¬p$. Conclusion : $¬p$, « tout acte divin a un but » est faux.",
        },
        {
          b: "p",
          t: "Logiquement, le résultat est limité à ce qu'on peut tirer d'un contre-exemple : « tout acte a un but » et « il existe un acte sans but » sont des **contradictoires** (une universelle affirmative et une particulière négative du carré logique : voir le chapitre « Le carré logique et l'hexagone »). Il suffit d'un seul acte sans but pour que la thèse universelle soit fausse ; mais ce n'est pas la même chose que de montrer que tous les actes sont sans but. Le débat sur la finalité divine est étudié dans les chapitres « Finalité, ordre du monde et théodicée » (domaine « Philosophie de la nature ») et « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) » (domaine « Morale et métaéthique »).",
        },
        {
          b: "histoire",
          titre: "L'objection d'al-Siyālkūtī : le passé et l'avenir",
          t: "Al-Siyālkūtī (ʿAbd al-Ḥakīm al-Siyālkūtī, mort en 1657) objecte que la régression passée est impossible, mais que la **future** ne l'est pas. Chaque acte de demain peut être le but de l'acte d'aujourd'hui, à l'infini, sans qu'on tombe dans l'absurde : la série future est seulement **potentielle**, jamais achevée. Il compare avec les délices du paradis, qui se renouvellent sans fin sans que cette fin soit un but plus lointain. C'est la distinction d'Aristote entre infini potentiel et infini actuel : le passé est déjà réalisé (la série est donnée tout entière, donc actuelle), l'avenir ne l'est pas.",
        },
        {
          b: "piege",
          titre: "Une série infinie n'est pas toujours une régression",
          t: "La régression est vicieuse quand chaque terme **dépend** du suivant pour exister ou pour agir. Une suite d'événements qui n'ont pas besoin les uns des autres pour exister (les nombres entiers, les instants du temps futur) ne pose pas ce problème. C'est cette distinction qui fait la force de l'objection d'al-Siyālkūtī : la chaîne des buts futurs n'est pas une dépendance qui doive être remontée.",
        },
        {
          b: "retenir",
          t: [
            "Régression infinie (tasalsul) et cercle (dawr) : deux manières de ne jamais trouver une cause suffisante.",
            "Séries essentiellement ordonnées (main, bâton, pierre) : impossibles à l'infini pour tous ; séries successives : admises par Ibn Sīnā, refusées par le kalām.",
            "Les arguments classiques (addition, application, paradoxes de l'infini en acte) sont discutables ; Cantor a retourné l'argument de l'application.",
            "La même impossibilité sert, chez al-Ījī, contre l'idée que tous les actes de Dieu ont un but ; al-Siyālkūtī répond par l'infini potentiel de l'avenir.",
          ],
        },
      ],
    },
    {
      id: "preuves",
      titre: "Les preuves d'Avicenne, d'al-Ījī et de Rāzī",
      blocs: [
        {
          b: "p",
          t: "Les trois grandes preuves de l'existence de Dieu dans la tradition islamique ont le même squelette : partir de quelque chose qui existe sans exister par soi, remonter à ce qui le fait exister, et arrêter la remontée sur un être qui n'a pas besoin d'autre chose. Elles diffèrent par le point de départ et par le principe qui oblige à chercher une cause. Le chapitre « Les arguments modaux » (logique modale) donne la forme modale de la preuve d'Ibn Sīnā et ses limites logiques ; on s'intéresse ici à la **structure des prémisses** et à ce que chacune demande d'accepter.",
        },
        { b: "h", t: "La preuve d'Ibn Sīnā : de la contingence à l'Être nécessaire" },
        {
          b: "p",
          t: "Ibn Sīnā la développe dans les *Ishārāt* (quatrième *namaṭ*), la *Najāt* et le *Shifāʾ* (*Ilāhiyyāt*). On la nomme **burhān al-ṣiddīqīn**, « preuve des véridiques ». Voici ses prémisses, en gardant les cinq étapes que la tradition y distingue.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "q", "(p ∧ q) → (r ∨ s)", "¬r", "s → t"],
          conclusion: "t",
          legende: "$p$ : « il existe au moins un possible par soi » ; $q$ : « tout possible par soi qui existe a une cause » ; $r$ : « la suite de ses causes est infinie ou circulaire » ; $s$ : « il existe un nécessaire par soi » ; $t$ : « ce nécessaire est Dieu ». La troisième prémisse dit : si un possible existe et a une cause, la suite des causes ou bien ne finit pas, ou bien s'arrête sur un nécessaire par soi ; la quatrième écarte le premier cas (régression infinie ou cercle).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Prémisse 1 : il existe un possible", t: "On l'établit par l'expérience : les choses naissent, changent, sont composées de parties. Ce qui est composé dépend de ses composants et n'est donc pas nécessaire par soi." },
            { titre: "Prémisse 2 : le possible qui existe a une cause", t: "C'est le principe de causalité, fondé sur l'imkān (voir « Causalité métaphysique ») : un être dont l'essence est indifférente à l'existence ne passe à l'existence que par un prépondérant." },
            { titre: "Prémisse 4 : pas de régression ni de cercle", t: "Le cercle est exclu directement ; la régression, pour les causes essentiellement ordonnées, par l'argument de la dépendance (voir « La régression infinie (tasalsul) est-elle impossible ? »). Ibn Sīnā ajoute que l'ensemble des possibles (la *jumla*) est lui-même possible, donc dépend d'une cause extérieure." },
            { titre: "Conclusion et identification", t: "À ce stade, on a prouvé un Nécessaire par soi, pas encore Dieu au sens de la religion. Il reste à montrer qu'il est unique, simple, sans corps, savant et puissant. Ibn Sīnā le fait par la notion de nécessité (voir « Aséité et abaléité »). Le passage de $s$ à $t$ est donc une prémisse de plus, qu'il faut défendre." },
          ],
        },
        {
          b: "rem",
          t: "La preuve d'Ibn Sīnā ne dit pas que le monde a commencé : elle est compatible avec un monde éternel dont l'existence dépend sans cesse de Dieu. C'est pour cela que beaucoup de théologiens la jugent insuffisante, et préfèrent partir du commencement. La tension se joue dans la raison du besoin de cause (ḥudūth ou imkān).",
        },
        { b: "h", t: "La preuve d'al-Ījī : par le ḥudūth" },
        {
          b: "p",
          t: "La méthode ashʿarite, que suit al-Ījī dans les *Mawāqif*, comprend trois temps. D'abord, on divise tout ce qui existe hors de Dieu en **jawhar** (substance : pour le kalām, l'atome) et **ʿaraḍ** (accident). Ensuite, on prouve que les substances et les accidents sont **ḥādith** (originés) ou, selon la variante, **mumkin** (contingents) ; le détail des preuves est dans le commentaire d'al-Jurjānī (*Sharḥ al-Mawāqif*, 8/6-20), et le chapitre « Création du monde : ḥudūth et qidam » (domaine « Philosophie de la nature ») en traite. Enfin, on en déduit l'existence d'une cause distincte du monde. L'argument est dit **spéculatif** (naẓar) : al-Ījī tient que connaître Dieu est obligatoire et qu'on n'y parvient que par ce raisonnement.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "p → q", "q → (r ∨ s)", "s → t", "¬t"],
          conclusion: "r",
          legende: "$p$ : « le monde (substances et accidents) est originé » ; $q$ : « il existe un producteur distinct de lui » ; $r$ : « ce producteur est nécessaire par soi » ; $s$ : « il est contingent » ; $t$ : « on retombe dans la régression » (un producteur contingent a lui-même besoin d'un producteur). La troisième prémisse est le principe que, en matière d'existence, on ne conçoit que le nécessaire et le contingent (pas de troisième cas).",
        },
        {
          b: "p",
          t: "La différence avec Ibn Sīnā est dans le point de départ : ici, c'est le **commencement** qui oblige à chercher un producteur, non la seule contingence. Mais le mécanisme est le même, et l'objection l'est aussi : « et si la suite des producteurs ne finissait jamais ? ». Al-Ījī y répond par l'impossibilité de la régression (*tasalsul*).",
        },
        { b: "h", t: "Le Coran et la preuve par la cause" },
        {
          b: "p",
          t: "Un passage de la sourate 52 est volontiers lu comme un argument rationnel complet : il propose trois possibilités pour l'origine d'un être, en écarte deux, et il en reste une. Voici le texte :",
        },
        {
          b: "p",
          t: "أَمْ خُلِقُوا۟ مِنْ غَيْرِ شَىْءٍ أَمْ هُمُ ٱلْخَٰلِقُونَ (52:35) : « Ont-ils été créés à partir de rien ? Ou sont-ils eux-mêmes les créateurs ? » أَمْ خَلَقُوا۟ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضَ بَل لَّا يُوقِنُونَ (52:36) : « Ont-ils créé les cieux et la terre ? Non, mais ils n'ont pas de certitude. »",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p ∨ q ∨ r", "¬p", "¬q"],
          conclusion: "r",
          legende: "$p$ : « les êtres sont venus de rien, sans cause » ; $q$ : « ils se sont créés eux-mêmes » ; $r$ : « ils ont un créateur autre qu'eux ». C'est un syllogisme disjonctif : on suppose que l'origine est l'un des trois cas (aucun autre n'est envisagé), on écarte les deux premiers, et on conclut au troisième.",
        },
        {
          b: "p",
          t: "La lecture est celle de nombreux commentateurs et théologiens ; ce n'est pas une preuve au sens strict de la logique, puisque les prémisses « ¬p » et « ¬q » demandent un appui (venir de rien est impossible ; se créer soi-même, c'est être antérieur à soi). Les mêmes trois cas apparaissent sous une forme plus technique dans la preuve d'Ibn Sīnā : régression infinie, cercle ou arrêt sur un nécessaire.",
        },
        { b: "h", t: "Rāzī : le prépondérant au fondement de la preuve" },
        {
          b: "p",
          t: "Pour Rāzī, la preuve de l'existence du Créateur par la contingence du monde **repose sur le principe de prépondérance** (voir plus haut « Le prépondérant (murajjiḥ) et le principe de raison ») : un possible ne passe à l'existence que par ce qui fait pencher la balance. C'est pourquoi il considère que nier le principe revient à nier le Créateur. Il rejette en revanche l'émanation et le Donneur de formes des falāsifa, et fait de Dieu l'agent direct de l'existence de chaque événement.",
        },
        {
          b: "p",
          t: "La seconde caractéristique de Rāzī est la **modestie de ses conclusions** : il admet que nos esprits n'atteignent qu'une connaissance générale de l'être divin (voir « Les attributs divins et les limites de la connaissance »). La preuve établit qu'il existe un Nécessaire ; elle ne dit pas ce qu'est son essence.",
        },
        { b: "h", t: "De l'existence aux attributs : pouvoir et volonté" },
        {
          b: "p",
          t: "Une fois le Nécessaire établi, al-Ījī prouve ses attributs par le même type de raisonnement. Pour le pouvoir (*qudra*), il procède par élimination : supposons que Dieu ne soit pas puissant, c'est-à-dire qu'il ne produise pas le monde par un pouvoir efficace. Alors le monde se rapporterait à l'une de quatre situations, toutes impossibles. Cette forme (une disjonction de quatre branches, puis l'écartement de chacune) est un syllogisme disjonctif exhaustif, qu'on retrouve dans le chapitre « Le syllogisme » du manṭiq.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → (q ∨ r ∨ s ∨ t)", "¬q", "¬r", "¬s", "¬t"],
          conclusion: "¬p",
          legende: "$p$ : « Dieu n'est pas puissant » ; $q$ : « le contingent n'existe pas » (faux : il existe) ; $r$ : « le contingent n'a pas besoin d'une cause efficace » (faux : il est contingent) ; $s$ : « la chaîne des causes régresse à l'infini » (impossible, voir plus haut) ; $t$ : « l'effet existe sans cause efficace » (impossible : principe du prépondérant). Les quatre branches sont écartées, donc $¬p$ : Dieu est puissant.",
        },
        {
          b: "p",
          t: "Pour la volonté (*irāda*), l'argument passe par le prépondérant : si le pouvoir est lié également aux deux contraires, il ne suffit pas à expliquer pourquoi l'un advient plutôt que l'autre.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "(p ∧ ¬q) → r", "¬r", "q → s"],
          conclusion: "s",
          legende: "$p$ : « le pouvoir est lié de façon égale aux contraires, et pourtant tel être advient sous telle forme, telle taille, tel moment » ; $q$ : « il existe un spécificateur » ; $r$ : « il y a une préférence sans préférant » (absurde) ; $s$ : « il existe un attribut spécificateur, la volonté ». On suppose $p$ ; sans spécificateur, ce serait une préférence sans préférant, ce qui est absurde ; donc un spécificateur existe, et c'est la volonté.",
        },
        {
          b: "p",
          t: "Il en suit qu'on ne peut pas dire que le pouvoir seul explique pourquoi le monde a commencé à tel instant plutôt qu'à tel autre : la volonté y est requise. Les deux arguments sont étudiés comme preuves d'attributs dans « Dieu, pouvoir et volonté chez al-Ījī » (domaine « Philosophie de la nature ») ; le point retenu ici est l'**usage commun** du prépondérant et de la régression.",
        },
        {
          b: "retenir",
          t: [
            "Avicenne part de la contingence (imkān) ; les théologiens ashʿarites, du commencement (ḥudūth) ; Rāzī fait reposer la preuve sur le principe de prépondérance.",
            "Les trois preuves aboutissent à un Nécessaire par soi ; l'identifier à Dieu demande d'établir l'unicité et les attributs.",
            "Le Coran (52:35-36) propose un trilemme : rien, soi-même, ou un autre créateur.",
            "Al-Ījī prouve le pouvoir par élimination de quatre absurdités et la volonté par le besoin d'un spécificateur.",
          ],
        },
      ],
    },
    {
      id: "objections",
      titre: "Les objections et leurs réponses",
      blocs: [
        {
          b: "p",
          t: "Une preuve vaut ce que valent ses prémisses face à leurs meilleurs adversaires. Voici les objections classiques, chacune dans sa forme la plus forte, puis les réponses des défenseurs. On ne conclut pas à la place du lecteur : à chaque fois, on dit ce que l'objection établit et ce qu'elle laisse ouvert.",
        },
        { b: "h", t: "Hume : le principe de causalité et la nécessité de l'existence" },
        {
          b: "p",
          t: "David Hume (1711-1776) attaque deux points. D'abord le **principe de causalité** : dans le *Traité de la nature humaine* (I, III, 3, 1739-1740), il soutient qu'on ne peut pas démontrer que tout commencement d'existence a une cause, puisqu'on peut sans contradiction concevoir un objet qui commence sans cause. Ensuite la **nécessité d'existence** : dans les *Dialogues sur la religion naturelle* (publiés en 1779, partie IX), le personnage de Cléanthe répond à Déméa, qui présente un argument cosmologique, que tout ce qu'on conçoit existant, on peut aussi le concevoir non existant : aucun être n'a donc une non-existence contradictoire. L'idée d'un être « nécessairement existant » serait vide.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Réponse sur le principe", t: "Concevoir sans contradiction n'établit pas la possibilité réelle : l'imagination est trop libre. Les logiciens du manṭiq rangent « tout événement a une cause » parmi les jugements **nécessaires** (voir le chapitre « Concept et jugement »), qu'on admet sans les démontrer, comme « le tout est plus grand que sa partie »." },
            { titre: "Réponse sur la nécessité", t: "Ibn Sīnā ne définit pas le Nécessaire comme l'objet d'une proposition dont la négation est contradictoire, mais comme l'être dont l'essence est son existence même : il n'y a pas d'essence qui reçoive l'existence de l'extérieur. L'objection de Hume porte alors sur les propositions, non sur cet être." },
            { titre: "Ce qui reste ouvert", t: "Si l'on tient, avec Hume, que toute proposition d'existence est contingente, l'idée même d'un être nécessaire est exclue d'emblée. Le débat porte alors sur la thèse de départ, non sur un détail de la preuve." },
          ],
        },
        { b: "h", t: "Kant : trois reproches à la preuve cosmologique" },
        {
          b: "p",
          t: "Emmanuel Kant (1724-1804) traite la preuve cosmologique dans la *Critique de la raison pure* (1781, seconde édition 1787, Dialectique transcendantale, « Impossibilité d'une preuve cosmologique de l'existence de Dieu »). Il la tient pour le plus fort des arguments, mais lui reproche trois choses.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Le principe de causalité ne vaut que pour l'expérience", t: "Le principe est une règle de l'entendement qui organise les phénomènes. L'appliquer au-delà de l'expérience, pour passer du monde sensible à une cause hors du monde, est un usage illégitime." },
            { titre: "2. Le saut vers l'Être nécessaire", t: "La régression des causes conditionnées ne s'arrête pas d'elle-même sur un inconditionné : la raison réclame un terme, mais cette exigence est un besoin de la raison, non une propriété prouvée des choses." },
            { titre: "3. La preuve contient l'argument ontologique", t: "Pour dire que l'être nécessaire est le plus parfait, il faut admettre que l'existence nécessaire découle de la perfection du concept. Le cosmologique se réfugie donc dans l'ontologique, que Kant récuse parce que l'existence n'est pas un prédicat réel (voir le chapitre « L'existence est-elle un prédicat ? » de la logique libre)." },
          ],
        },
        {
          b: "p",
          t: "Les défenseurs de la tradition islamique répondent point par point. Pour le premier, le principe dont use Ibn Sīnā n'est pas la loi temporelle des phénomènes : il porte sur la dépendance d'un possible pour son existence, ce qui n'est pas un fait d'expérience (voir plus haut le besoin de cause, fondé sur l'imkān). Pour le troisième, la tradition ne passe pas du nécessaire au « plus parfait » par le concept de perfection : elle passe du nécessaire à l'unique, au simple, au non composé, par les arguments d'unicité et de simplicité vus plus haut, puis aux attributs par l'analyse de ce qu'implique l'existence d'un tel être. Pour le second, la réplique est le traitement de la régression : si la série ne peut pas être infinie, on n'a pas seulement un besoin de la raison, on a un résultat démontré (si ses arguments tiennent, voir plus haut leurs limites).",
        },
        { b: "h", t: "Russell et Copleston : le fait brut" },
        {
          b: "p",
          t: "Dans un débat radiophonique de la BBC en 1948, Bertrand Russell (1872-1970) répond au jésuite Frederick Copleston que l'univers peut être simplement donné : on n'a pas à lui chercher de raison. C'est la thèse du **fait brut**. Le chapitre « Les arguments modaux » (logique modale) discute en détail ce refus du principe de raison suffisante, la composition (passer de « chaque être a une cause » à « l'ensemble a une cause ») et l'inversion des quantificateurs : on n'y revient pas. La réponse tient à deux remarques. Pour la tradition d'Ibn Sīnā, le tout formé de possibles est possible lui-même : il hérite de la dépendance de ses parties, et n'est donc pas un fait brut au sens où une réalité nécessaire le serait. Mais le défenseur du fait brut peut maintenir que *cette* inférence aussi est contestable : le débat porte sur la valeur du principe de raison, non sur le détail du raisonnement.",
        },
        { b: "h", t: "« Qui a créé Dieu ? »" },
        {
          b: "p",
          t: "C'est l'objection populaire, et sa forme sérieuse est la suivante : si tout a une cause, Dieu en a une ; si Dieu n'en a pas, pourquoi le monde en aurait-il une ? Bertrand Russell la présente ainsi dans *Pourquoi je ne suis pas chrétien* (1927). Les réponses de la tradition suivent quatre pas.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**L'argument ne dit pas « tout a une cause ».** Il dit : tout ce qui est contingent, ou tout ce qui a commencé, a une cause. La question « qui a créé Dieu ? » prête à l'argument une prémisse qu'il n'affirme pas.",
            "**Ce n'est pas un traitement de faveur.** La raison du besoin de cause est le ḥudūth (le commencement) ou l'imkān (la contingence) : voir « Causalité métaphysique ». Dieu n'a pas commencé, et Il n'est pas contingent ; la raison du besoin est absente, non écartée au hasard.",
            "**Un Dieu créé serait contingent.** Si une cause faisait exister Dieu, ce serait un possible par soi, non le Nécessaire. La question détruit la notion qu'elle interroge : on ne peut pas à la fois chercher une cause du wājib et conserver le sens de wājib.",
            "**Le véritable adversaire est le fait brut.** Celui qui refuse de poser un Nécessaire doit poser autre chose qui n'a pas de cause : l'univers, ses lois, un fait sans raison. Le débat devient : qu'est-ce qui est le plus raisonnable à tenir pour inconditionné ? L'univers est composé de parties, variable et changeant ; ce sont, selon Ibn Sīnā, les marques du possible. Un adversaire répondra que l'univers entier, ou un principe sous-jacent, peut être la réalité dernière. On touche à une question de fond, non à une erreur de logique.",
          ],
        },
        { b: "h", t: "Si Dieu est nécessaire, le monde l'est-il ?" },
        {
          b: "p",
          t: "Une objection interne : si l'existence de Dieu est nécessaire et que sa cause du monde est complète et éternelle, le monde en découle nécessairement et éternellement ; la liberté de Dieu disparaîtrait. C'est la ligne que les falāsifa semblent suivre, et al-Ghazālī la critique dans le *Tahāfut al-falāsifa*. Les ashʿarites répondent que Dieu agit par volonté, qui choisit : la cause n'est pas une nature qui produit son effet, mais un agent qui spécifie. Rāzī distingue en outre la nécessité de l'être divin « sous tous les aspects » de celle de ses relations : un changement dans ses relations avec le monde n'implique pas un changement dans son essence (voir plus haut « Nécessaire, possible, impossible »). Le versant logique de l'objection, à savoir que le principe de raison suffisante appliqué à tout fait contingent rendrait tout nécessaire, est l'objection de van Inwagen (1983), exposée dans « Les arguments modaux ».",
        },
        {
          b: "retenir",
          t: [
            "Hume conteste le principe de causalité et l'idée d'existence nécessaire ; la réponse tient à la nature du principe (nécessaire, non empirique) et au sens d'être nécessaire (essence identique à l'existence).",
            "Kant reproche à la preuve de franchir les limites de l'expérience et de cacher l'argument ontologique ; la tradition islamique distingue l'étape de l'existence de l'étape de l'identification.",
            "Russell et le fait brut : refuser le principe de raison suffisante est cohérent, mais en a un coût explicatif.",
            "« Qui a créé Dieu ? » prête à l'argument une prémisse absente ; la raison du besoin de cause (ḥudūth ou imkān) manque au Nécessaire.",
          ],
        },
      ],
    },
    {
      id: "dieu",
      titre: "Dieu, la Déité et l'Absolu",
      blocs: [
        {
          b: "p",
          t: "Les preuves aboutissent à un Nécessaire par soi. Il reste à dire ce que l'on entend par « Dieu », à distinguer ce qu'on peut affirmer de Lui de ce qu'on ne peut pas, et à situer cette notion parmi celles de l'Absolu, de l'infini et de la perfection. Une grande partie du vocabulaire employé vient d'un ouvrage contemporain de métaphysique, le *Vocabulaire de métaphysique moderne* de Jean Alphonse (2004). Ce vocabulaire est celui d'un auteur et d'un système : on l'expose comme tel, et on le met en regard des termes classiques de la tradition.",
        },
        { b: "h", t: "Quoi, comment, pourquoi, qui" },
        {
          b: "p",
          t: "Alphonse décrit l'enquête sur l'origine du monde comme une suite de questions. Elle commence par **quoi** (ce qu'est le monde, d'abord empiriquement), se poursuit par **comment** (la physique) et **pourquoi** (la métaphysique), pour finir sur **qui** est responsable de l'existence du monde. Il voit dans « Dieu » l'aboutissement de cette suite.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Quoi", t: "Description du monde sensible : les choses, leurs propriétés, leurs lois." },
            { titre: "Comment", t: "Explication physique : par quels mécanismes les états du monde se suivent." },
            { titre: "Pourquoi", t: "Question métaphysique : pourquoi y a-t-il un monde, et ce monde-ci ? C'est la question de la raison suffisante." },
            { titre: "Qui", t: "Reconnaissance d'une responsabilité personnelle de l'existence du monde. C'est ici que la source suppose que l'origine est une personne." },
          ],
        },
        {
          b: "rem",
          t: "Le passage de « pourquoi » à « qui » n'est pas démontré par le « pourquoi » seul : qu'il y ait une raison du monde ne prouve pas que cette raison soit une personne qui sait et veut. C'est précisément ce que les preuves ci-dessus essaient d'établir par les arguments du pouvoir et de la volonté. Le « qui » est une hypothèse théiste ; la tradition islamique l'appuie sur la volonté démontrée par le spécificateur.",
        },
        { b: "h", t: "Dieu et la Déité" },
        {
          b: "p",
          t: "Alphonse distingue **Dieu**, qui est en relation avec le monde (relation « suprapersonnelle »), et la **Déité**, qui existe en soi, mais *sans relation au monde*, au-delà de toute individuation. Il ajoute que l'Un divin est « unicitaire » mais peut apparaître sous une infinité d'aspects consubstantiels. La distinction a des précédents : Maître Eckhart (v. 1260-1328) oppose *Gott* (Dieu) et *Gottheit* (Déité), et Plotin (v. 205-270) place l'Un au-delà de l'être.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La dhāt, l'essence", t: "Ce que Dieu est en Lui-même. Dans la tradition islamique, elle est inconnaissable dans sa réalité : on n'en connaît que des attributs et des effets (voir « Les attributs divins et les limites de la connaissance »)." },
            { titre: "Les ṣifāt, les attributs", t: "Ce qu'on dit de Dieu : savant, puissant, vivant, voulant. Débat sur leur rapport avec l'essence (voir plus bas)." },
            { titre: "Les afʿāl, les actes", t: "Ce que Dieu fait : créer, conserver, rétribuer. C'est par les actes que Dieu est en relation avec le monde." },
          ],
        },
        {
          b: "p",
          t: "On voit la différence de perspective. La tradition islamique ne scinde pas un Dieu relationnel et une Déité sans relation : le même Dieu a une essence (inconnaissable) et des actes (connaissables par leurs effets). Elle s'appuie sur l'idée que rien n'est semblable à Lui (42:11, cité plus bas), ce qui interdit de traiter la relation au monde comme une partie de l'essence. L'idée d'une Déité *sans relation au monde*, sur le modèle néoplatonicien, paraît s'accorder mal avec la volonté et la science divines que demande la preuve par le spécificateur.",
        },
        { b: "h", t: "Le consensus minimal : origine, soutien, destination" },
        {
          b: "p",
          t: "Alphonse propose, comme sens minimal que s'accordent à donner au mot « Dieu » les traditions, trois relations : Dieu est l'**origine** du monde, le **soutien** de ses états et la **destination** de tous les êtres. En vocabulaire islamique, ce sont la création (*khalq*), la conservation (*ḥifẓ*, ou *qayyūmiyya*, l'attribut d'*al-Qayyūm*, « Celui qui subsiste par Lui-même et fait subsister tout », mentionné par exemple en 2:255) et le retour (*maʿād*). Il ajoute que l'effet divin est de **relier** ce qui est séparé : formule propre à l'auteur, qui ne correspond pas à une doctrine classique.",
        },
        { b: "h", t: "L'Absolu et le relatif" },
        {
          b: "p",
          t: "Pour Alphonse, le **relatif** est ce qui est, a et fait *en rapport* avec des conditions dépendant d'autre chose. On peut donc le mesurer par comparaison entre choses semblables, et cela suppose un espace et un temps qui le limitent. L'**Absolu**, au contraire, existe sans condition, sans mesure ni comparaison ; il répond à la modalité de nécessité : ce qui ne peut pas ne pas être. Il suppose une indépendance qui sert de repère pour rendre compte du relatif. On retrouve la structure de la preuve d'Ibn Sīnā : tout ce qui dépend suppose quelque chose qui ne dépend pas.",
        },
        {
          b: "def",
          titre: "absolu-infini-immanent",
          t: "Le composé « absolu-infini-immanent » désigne, chez l'auteur, l'aspect unitaire du continuum d'existence sans discontinuité, par opposition au continuum des discontinuités d'être, d'avoir et de faire qui caractérise l'Univers (relatif, fini, variable). Les trois adjectifs sont à lire ensemble : l'Absolu est infini et immanent, l'Univers est relatif, fini et variable. Le sens classique de l'infini est étudié dans « Infini et indéfini », celui de l'immanence dans « Immanence et transcendance ».",
        },
        { b: "h", t: "Perfection, aperfection et les sept classes" },
        {
          b: "p",
          t: "La perfection fournit un autre chemin vers Dieu. Thomas d'Aquin l'emprunte dans sa quatrième voie (*Somme de théologie*, I, question 2, article 3) : les choses sont plus ou moins bonnes, plus ou moins vraies ; il faut donc un maximum, cause de ce qu'il y a de bon dans le reste. Descartes (*Méditations métaphysiques*, 1641, troisième méditation) part de l'**idée** de parfait que je trouve en moi, et que je n'aurais pu produire si j'étais seul à exister.",
        },
        {
          b: "p",
          t: "Alphonse reprend le thème avec un vocabulaire à lui. Il distingue le **parfait par constitution** (sa perfection est propre, non acquise : c'est l'aséité), le **perfectible** (qui peut progresser), le **perfectionné** (qui a épuisé ses potentialités de perfectionnement) et l'**aperfection** (le statut privatif de perfection). Selon lui, l'aperfection n'existe que parce que l'absolument parfait existe de façon aséitique, ce qui est une thèse sur l'ordre de dépendance des notions plus qu'une preuve. Voici les sept classes qu'il distingue, dans sa terminologie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. L'amboperfection", t: "Le statut de complétude qui surdétermine les deux sens de la dynamique du perfectible, entre perfectionnement et imperfectionnement : ce qui se situe au-delà du critère qui sépare perfection et aperfection." },
            { titre: "2. L'antéperfection", t: "Une constitution mixte, formée de la réunion de l'amboperfection et de l'aperfection, considérée dans un domaine qui trouve son sens hors des temporalités." },
            { titre: "3. Le parfait par constitution originelle", t: "Celui qui est parfait par lui-même, sans l'avoir acquis ; il peut s'unir au perfectionné." },
            { titre: "4. Le perfectionné", t: "L'unité indépassable réunissant les trois précédentes, comme expérience pleinement accomplie de l'existence." },
            { titre: "5. Le perfectible", t: "L'imperfection capable de progrès : le champ de variation entre progression et régression." },
            { titre: "6. Le non-perfectionné", t: "Ce qui sert de substrat au perfectible en cours de route." },
            { titre: "7. L'aperfectible", t: "L'état inactif, neutre, vide ou étranger au propos." },
          ],
        },
        {
          b: "rem",
          t: "L'auteur affirme que ces sept classes sont « irréductibles dans la théorie des ensembles ». Cette affirmation n'est accompagnée d'aucune preuve ; on ne la reprend pas. Le système est une proposition de vocabulaire, non un résultat.",
        },
        { b: "h", t: "Une thèse d'auteur : Dieu et les limites de l'expérience" },
        {
          b: "p",
          t: "L'auteur oppose deux arguments à qui voudrait réduire le réel à l'expérience. Il est utile de les présenter comme des **thèses d'un auteur**, avec leur évaluation. Le premier : le matérialisme ne peut rendre compte d'une omniconscience, puisque dans un cadre limité à l'expérience il ne peut exister de conscience infinie.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "p → q", "q → r"],
          conclusion: "r",
          legende: "$p$ : « la preuve de réalité repose sur le perçu, donc sur ce qui est borné » ; $q$ : « le réel tenu pour tel est d'espèce limitée » ; $r$ : « dans ce cadre, une conscience infinie ne peut pas être posée ». On peut seulement en déduire un accroissement indéfini du fini, non l'Infini.",
        },
        {
          b: "piege",
          titre: "Valide, mais circulaire",
          t: "Le raisonnement est valide ; il est aussi **circulaire**. La première prémisse (« est réel ce qui se perçoit ») exclut d'emblée l'infini, de sorte que la conclusion est déjà contenue dans le point de départ. On n'a donc pas une preuve de l'inexistence de Dieu, mais un conditionnel : *si* le réel est le perçu, *alors* il n'y a pas d'Infini. Il illustre une forme classique d'argumentation : montrer que l'exclusion de Dieu dépend d'un présupposé de méthode (le naturalisme méthodologique), non d'une découverte. Le même argument peut être retourné contre l'auteur : son affirmation que le réel dépasse le perçu est elle-même une prémisse à défendre.",
        },
        {
          b: "p",
          t: "Le second argument oppose deux ordres de priorité : pour le physicien, la copule (« est ») n'a d'existence que s'il y a un prédicat dans le perçu ; pour le métaphysicien, **l'existence précède l'attribution** : une chose doit d'abord être pour avoir des propriétés. Il se rapproche de la thèse de Kant selon laquelle l'existence n'est pas un prédicat (voir « L'existence est-elle un prédicat ? », logique libre) et de la distinction d'Ibn Sīnā entre essence et existence (voir « L'être, l'existence et l'essence »). L'auteur en tire une complémentarité entre les deux ordres, non une réfutation de l'un par l'autre.",
        },
        {
          b: "retenir",
          t: [
            "« Dieu » ajoute au Nécessaire une personne qui sait et veut ; le passage de « pourquoi » à « qui » demande les arguments du pouvoir et de la volonté.",
            "Essence (dhāt), attributs (ṣifāt) et actes (afʿāl) : la relation de Dieu au monde est celle de ses actes, sans que l'essence soit connue.",
            "L'Absolu est ce qui ne dépend de rien, le relatif ce qui dépend d'autre chose ; l'Absolu correspond à la modalité de nécessité.",
            "Les classes de perfection d'Alphonse sont un vocabulaire d'auteur, utile à comprendre, non une théorie établie.",
          ],
        },
      ],
    },
    {
      id: "attributs",
      titre: "Les attributs divins et les limites de la connaissance",
      blocs: [
        {
          b: "p",
          t: "Si Dieu est le Nécessaire, que peut-on dire de Lui ? La question comporte un volet théologique (quels attributs ?) et un volet métaphysique : dans quel sens nos mots s'appliquent-ils à un être qui n'a rien de commun avec les êtres contingents ? Les attributs négatifs et positifs d'al-Ījī, le pouvoir, la volonté et la parole sont étudiés dans le chapitre « Dieu, pouvoir et volonté chez al-Ījī » (domaine « Philosophie de la nature ») ; on ne les redonne pas. On traite ici de la méthode.",
        },
        { b: "h", t: "Voie négative, voie affirmative" },
        {
          b: "def",
          titre: "apophase et cataphase",
          t: [
            "La **voie négative** (apophase, *via negationis*) dit ce que Dieu n'est pas : Il n'est ni corps, ni limité, ni changeant. C'est la **théologie apophatique**.",
            "La **voie affirmative** (cataphase, *via affirmationis*) lui attribue des perfections : Il est savant, puissant, vivant. C'est la **théologie cataphatique**.",
          ],
        },
        {
          b: "p",
          t: "Le Pseudo-Denys l'Aréopagite (vers l'an 500) associe les deux voies, et place la négation au-dessus de l'affirmation. La tradition islamique connaît le même couple sous les noms de **tanzīh** (la transcendance : écarter de Dieu tout ce qui convient aux créatures) et de **ṣifāt** (les attributs affirmés). Ibn Sīnā va plus loin que la plupart : pour lui, les attributs qu'on dit de Dieu sont négatifs ou relatifs (relations aux créatures), sans composer l'essence. Dire que Dieu n'est pas corporel est un énoncé apophatique.",
        },
        {
          b: "p",
          t: "Rāzī résume la méthode prophétique (*Maṭālib*, vol. 8) en deux consignes. Proclamer la grandeur de Dieu au maximum, d'une manière générale et concise (*ʿalā sabīl al-ijmāl*), et dissuader de s'attarder sur les détails ; puis affirmer de nombreuses vérités pour que la plupart des gens aient établi l'existence de Dieu. Les deux arguments qui suivent sont des exemples de ce *tanzīh*.",
        },
        { b: "h", t: "L'autonomie et la ressemblance" },
        {
          b: "p",
          t: "Le Coran affirme que les hommes ont besoin de Dieu et non l'inverse. Voici l'un des versets sur lesquels Rāzī s'appuie, avec 47:38 qui dit la même chose :",
        },
        {
          b: "p",
          t: "يَٰٓأَيُّهَا ٱلنَّاسُ أَنتُمُ ٱلْفُقَرَآءُ إِلَى ٱللَّهِ وَٱللَّهُ هُوَ ٱلْغَنِىُّ ٱلْحَمِيدُ (35:15) : « Ô hommes ! C'est vous qui avez besoin de Dieu, alors que Dieu est le Riche par Lui-même, le Digne de louange. »",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → ¬r", "q → r", "p"],
          conclusion: "¬q",
          legende: "L'argument de l'autonomie. $p$ : « Dieu est absolument autonome (*ghanī*) » ; $q$ : « Dieu est composé de parties » ; $r$ : « Dieu dépend de ses parties ». Si Dieu est absolument autonome, Il ne dépend de rien ; le composé dépend de ses parties ; or Dieu est autonome, donc Il n'est pas composé. De là suit qu'Il n'est pas un corps (un corps est composé) et donc pas dans un lieu.",
        },
        {
          b: "p",
          t: "Le second argument est celui de la ressemblance. Tous les corps se ressemblent en tant que corps : s'Il était un corps, Son essence serait semblable à celle de tous les corps. Or le Coran nie toute ressemblance :",
        },
        {
          b: "p",
          t: "فَاطِرُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ جَعَلَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًا وَمِنَ ٱلْأَنْعَٰمِ أَزْوَٰجًا يَذْرَؤُكُمْ فِيهِ لَيْسَ كَمِثْلِهِۦ شَىْءٌ وَهُوَ ٱلسَّمِيعُ ٱلْبَصِيرُ (42:11) : « Créateur des cieux et de la terre. Il vous a donné des épouses issues de vous-mêmes, et aux bestiaux des couples ; Il vous multiplie ainsi. Rien n'est semblable à Lui, et Il est l'Audient, le Voyant. »",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "q → r", "¬r"],
          conclusion: "¬p",
          legende: "L'argument de la ressemblance. $p$ : « Dieu est un corps » ; $q$ : « Son essence est semblable à celle de tous les corps » ; $r$ : « Dieu a des semblables ». Le verset dit : rien n'est semblable à Lui, donc $¬r$ ; la chaîne $p → q → r$ conduit à $¬p$ par contraposition.",
        },
        {
          b: "p",
          t: "L'impossibilité d'être dans un lieu qui en découle se rattache aux théories du lieu étudiées dans « Le lieu selon Rāzī : les théories et leur défense » (domaine « Philosophie de la nature »).",
        },
        { b: "h", t: "La science divine : par l'essence ou par un attribut ?" },
        {
          b: "p",
          t: "Le Coran dit, en 6:59, que Dieu détient les clefs de l'invisible, que nul ne connaît sinon Lui, et, en 13:8, qu'Il sait ce que porte chaque femelle et ce que les matrices raccourcissent. Rāzī remarque que la prédication prophétique établit, au maximum, que Dieu connaît tous les objets de connaissance, mais n'explique pas **comment** : Dieu sait-Il par Son essence, ou par un attribut distinct de science ? C'est l'un des grands problèmes du kalām (Harry Wolfson, *The Philosophy of the Kalam*, 1976).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les falāsifa (Ibn Sīnā)", t: "Les attributs ne s'ajoutent pas à l'essence : ils sont négatifs ou relatifs. Dieu sait parce qu'Il est, sans qu'une science s'ajoute à Lui." },
            { titre: "Abū l-Hudhayl, Abū ʿAlī al-Jubbāʾī (muʿtazilites)", t: "Pour Abū l-Hudhayl, Dieu est savant par une science qui est Son essence. Pour Abū ʿAlī al-Jubbāʾī, Il est savant par Son essence, sans science à part." },
            { titre: "Abū Hāshim al-Jubbāʾī (mort en 933)", t: "Les attributs sont des états (*aḥwāl*), qui ne sont ni existants ni inexistants, ni connaissables ni inconnaissables. Rāzī attaque cette théorie (voir plus bas)." },
            { titre: "Les ashʿarites", t: "Les attributs sont des réalités existantes, qui ne sont ni identiques à l'essence ni autres qu'elle. Al-Ījī compte sept attributs positifs : science, pouvoir, volonté, parole, vie, ouïe, vue." },
          ],
        },
        {
          b: "p",
          t: "Le texte révélé ne tranche pas : il affirme la science sans dire par quoi elle est. Le désaccord est entre philosophes et théologiens, non entre croyants et incroyants.",
        },
        { b: "h", t: "Rāzī contre la théorie des états (aḥwāl)" },
        {
          b: "p",
          t: "Rāzī (*Lawāmiʿ al-bayyināt*) attaque la théorie d'Abū Hāshim en deux temps. D'abord, la plupart des esprits sensés jugent faux qu'on puisse dire d'un attribut qu'il n'est ni existant ni non existant. Ensuite, un argument de forme : toute assertion doit être précédée d'une conception de son sujet. Si l'on dit d'un attribut qu'il n'est pas conçu, on ne dit rien de clair, car cette phrase est une proposition qui suppose qu'on conçoive son sujet et son prédicat. De plus, ce qu'on juge inconnaissable est l'attribut, non l'essence ; l'attribut est donc isolé et dit non conçu, ce qui est contradictoire.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "q → r"],
          conclusion: "¬(p ∧ ¬r)",
          legende: "$p$ : « on énonce : cet attribut n'est pas conçu » ; $q$ : « cet énoncé est une proposition » ; $r$ : « l'attribut, sujet de la proposition, est conçu ». Toute proposition suppose la conception de son sujet ; énoncer qu'un sujet n'est pas conçu suppose donc qu'il le soit, d'où l'impossibilité de la conjonction « on l'énonce et il n'est pas conçu ». C'est une auto-réfutation.",
        },
        {
          b: "p",
          t: "La forme est celle de l'« inconnu absolu » étudié dans le chapitre « Paradoxes de la connaissance » (logique « Paradoxes et vérité »), et la distinction entre concevoir (*taṣawwur*) et juger (*taṣdīq*) est celle du chapitre « Concept et jugement » du manṭiq.",
        },
        { b: "h", t: "Peut-on louer Dieu ? L'aveu d'impuissance de Rāzī" },
        {
          b: "p",
          t: "Dans l'épître sur le blâme des plaisirs de ce monde (*Risāla fī dhamm ladhdhāt al-dunyā*), Rāzī termine par une prière où il avoue son incapacité à louer Dieu. La louange, dit-il, est de deux sortes : **jalāl** (majesté : exalter Dieu au-dessus de ce qui est inconvenant) ou **ikrām** (bienfaisance : Lui attribuer la qualité de créateur de ce monde). La première manque d'égards : dire à un roi « vous n'êtes ni aveugle, ni sourd, ni lépreux » mérite réprimande. La seconde en manque aussi : toutes les perfections des créatures sont des imperfections au regard de celle du Créateur, et dire Sa perfection par des attributs relatifs aux créatures l'abaisse.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p ∨ q", "p → r", "q → r"],
          conclusion: "r",
          legende: "Le dilemme de la louange. $p$ : « louer en niant les défauts (jalāl) » ; $q$ : « louer en attribuant des perfections relatives aux créatures (ikrām) » ; $r$ : « la louange est inconvenante, donc insuffisante ». C'est un dilemme constructif : toute louange est de l'un ou l'autre type, et chaque type est insuffisant.",
        },
        {
          b: "p",
          t: "Rāzī avoue qu'il n'a rien de mieux. Cette limite est celle de la théologie négative et apophatique, qu'on retrouve dans la tradition prophétique : un hadith bien connu de Muslim (Livre de la prière) rapporte que le Prophète dit ne pouvoir compter les louanges qui reviennent à Dieu, car Dieu est tel qu'Il S'est loué Lui-même.",
        },
        { b: "h", t: "L'analogie purifiée" },
        {
          b: "p",
          t: "Il n'en résulte pas que tout énoncé sur Dieu soit vide. Dans les *Maṭālib* (I, 50-51), Rāzī conclut que les esprits sont incapables de Le connaître, mais qu'ils atteignent une connaissance générale par une méthode précise.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Nous concevons la perfection et l'imperfection telles qu'elles se trouvent en nous.",
            "Le concept inconditionné (*muṭlaq*, la perfection en général) fait partie de l'essence du concept conditionné (*muqayyad*, la perfection de tel être) : on peut donc dégager le sens de « perfection » en soi.",
            "On peut alors affirmer « parfait » de Dieu, à condition de purger cette désignation de tous les concomitants qu'elle a pour nous : corps, composition, temporalité.",
            "La connaissance ainsi atteinte est **générale** (*ijmālī*), affirmée selon le plus probable, non détaillée.",
          ],
        },
        {
          b: "p",
          t: "C'est le même mouvement que la voie négative : une notion tirée de l'expérience, dépouillée de ce qui la limite. La différence est que Rāzī reconnaît le caractère probable de cette connaissance, ce qu'il n'admettait pas pour la métaphysique dans ses ouvrages antérieurs, où il exigeait la certitude.",
        },
        { b: "h", t: "Connaître Dieu par ses effets" },
        {
          b: "p",
          t: "Abū l-Barakāt al-Baghdādī (mort vers 1165), cité par Rāzī, distingue la connaissance **essentielle** de la connaissance **accidentelle** (*maʿrifa ʿaraḍiyya*). Déduire l'Existence nécessaire de l'existence du contingent, c'est connaître Dieu de façon non essentielle : on le connaît comme une essence particulière, de nature inconnue, dont deux traits seulement sont connus (tout autre dépend de Lui ; Lui ne dépend de rien). On n'a aucune connaissance essentielle : ni de l'essence (on ignore comment elle se distingue), ni de ses aspects (elle est une, non composée).",
        },
        {
          b: "rem",
          t: "Cette distinction règle une question de portée. Les preuves du chapitre établissent qu'un Nécessaire existe et ont pour résultat une connaissance par les effets. Elles ne prétendent pas dire ce qu'est Son essence ; sur ce point, Rāzī est d'accord avec les négatifs.",
        },
        {
          b: "retenir",
          t: [
            "Voie négative (apophase) et voie affirmative (cataphase) ; en islam, tanzīh et ṣifāt ; Ibn Sīnā ne retient que des attributs négatifs ou relatifs.",
            "Autonomie : l'absolument autonome n'est pas composé, donc pas un corps, donc pas dans un lieu. Ressemblance : un corps ressemblerait aux autres corps, ce que 42:11 nie.",
            "Les attributs sont-ils l'essence, des états, ou des réalités ni identiques ni autres ? Falāsifa, muʿtazilites et ashʿarites s'opposent.",
            "Rāzī conclut à une connaissance générale, par analogie purifiée, et jamais essentielle : on connaît Dieu par ses effets.",
          ],
        },
      ],
    },
    {
      id: "transcendance",
      titre: "Immanence et transcendance",
      blocs: [
        {
          b: "p",
          t: "Un Nécessaire qui crée un monde contingent soulève une dernière question : où est-Il par rapport à ce monde ? Hors de lui, ou en lui ? Les réponses divisent la métaphysique depuis l'Antiquité, et celle que choisit la tradition islamique est nette.",
        },
        {
          b: "def",
          titre: "immanent, transcendant",
          t: [
            "**Immanent** (du latin *immanere*, « rester dedans ») : qui demeure à l'intérieur de ce dont il est le principe. Spinoza dit de Dieu qu'Il est cause **immanente** et non transitive de toutes choses (*Éthique*, I, proposition 18).",
            "**Transcendant** : qui est au-delà, hors du monde, d'une autre nature que lui. L'immanence désigne chez Jean Alphonse la présence intérieure, absolue et intemporelle, sous le manifesté, de ce qui ne se confond pas avec le monde manifesté : la « surnature » divine n'est pas la nature.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Panthéisme", t: "Dieu et le monde sont une seule et même réalité. L'exemple classique est Spinoza (*Deus sive Natura*, « Dieu, c'est-à-dire la Nature », *Éthique*, IV, préface). Le mot *pantheist* est forgé au début du XVIIIe siècle." },
            { titre: "Panenthéisme", t: "Le monde est **en** Dieu, sans que Dieu s'y réduise : Dieu englobe le monde et le dépasse. Le mot est de Karl Christian Friedrich Krause (1828). Le panenthéisme garde une transcendance, mais le monde n'est pas hors de Dieu." },
            { titre: "Théisme", t: "Dieu est créateur, distinct du monde, qu'Il conserve et auquel Il reste présent par Ses actes (voir « Le vocabulaire du divin »). C'est la position de la théologie islamique." },
          ],
        },
        { b: "h", t: "La position islamique : le tanzīh" },
        {
          b: "p",
          t: "La théologie islamique se range résolument du côté de la **transcendance** (*tanzīh*). Elle refuse d'identifier Dieu au monde, et refuse tout ce qui rapprocherait Son essence de celle d'une créature : l'**incarnation** (*ḥulūl* : Dieu qui entre dans une créature) et l'**union** (*ittiḥād* : Dieu et une créature qui ne feraient plus qu'un). Al-Ījī les juge impossibles parce qu'elles contrediraient la nécessité de l'être divin : un Nécessaire ne peut pas s'unir à un possible, ni s'y loger.",
        },
        {
          b: "p",
          t: "Le Coran dit la même chose en peu de mots. La sourate 112, qui contient en quatre versets toute la doctrine de l'unicité, le fait ainsi :",
        },
        {
          b: "p",
          t: "قُلْ هُوَ ٱللَّهُ أَحَدٌ (112:1) : « Dis : Il est Dieu, Unique. » ٱللَّهُ ٱلصَّمَدُ (112:2) : « Dieu est le Ṣamad (le Maître absolu, vers lequel tous se tournent, et qui n'a besoin de personne). » لَمْ يَلِدْ وَلَمْ يُولَدْ (112:3) : « Il n'a pas engendré et n'a pas été engendré. » وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ (112:4) : « Et nul n'est égal à Lui. » Le verset 42:11, cité plus haut (« Rien n'est semblable à Lui »), dit aussi la différence absolue entre le Créateur et le créé.",
        },
        {
          b: "p",
          t: "Le cas limite est la doctrine d'Ibn ʿArabī (1165-1240), la **waḥdat al-wujūd**, « l'unité de l'être ». Pour ses lecteurs les plus sévères, elle revient à dire que seul Dieu existe véritablement et que le monde n'est que Son apparition, ce qui s'accorde mal avec le tanzīh (Ibn Taymiyya, 1263-1328, la critique durement). Ses défenseurs soutiennent qu'Ibn ʿArabī affirme à la fois la transcendance et l'immanence (*tanzīh* et *tashbīh*), et que ses mots décrivent une dépendance de toute chose à l'égard de Dieu, non une identité. La question reste débattue : on la mentionne comme cas limite, sans la trancher.",
        },
        { b: "h", t: "Deux thèses d'un auteur et leur critique" },
        {
          b: "p",
          t: "Jean Alphonse prolonge l'idée d'immanence par deux thèses qu'il est instructif de confronter à la tradition.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'hypostase seconde", t: "Sans une multitude d'êtres limités qui interprètent leur rôle, le monde ne serait que le dialogue de Dieu avec Lui-même. Il faudrait donc une deuxième hypostase (un *logos* démiurgique) qui donne un visage à l'Univers et rende possible l'action des êtres. L'auteur rapproche ici explicitement la doctrine chrétienne (la Trinité) et le néoplatonisme (le Logos démiurgique) : ce rapprochement lui est propre et n'est pas une conséquence de l'argument. **Critique islamique :** attribuer à Dieu un besoin d'interlocuteurs contredit Sa suffisance (*ghinā*, voir 35:15 et 112:2). Une réponse de Rāzī s'ajoute : puisque la nécessité de l'être n'entraîne pas celle des relations (voir « Nécessaire, possible, impossible »), Dieu n'a pas besoin du monde." },
            { titre: "La prosopopée divine", t: "Dieu, auteur de la pièce, délègue Sa « superpersonnalité » aux acteurs que sont les êtres, créant un face-à-face entre l'unicité divine et la pluralité ; la présence divine serait au noyau de chaque être. Jusque-là, on peut y lire un théisme classique. L'auteur ajoute que l'Être suprême évoluerait avec l'ensemble des êtres. **Critique :** attribuer à Dieu le devenir contredit la doctrine classique de l'immutabilité (Thomas d'Aquin, *Somme de théologie*, I, question 9) et le tanzīh islamique. L'idée rejoint la théologie du processus (Alfred North Whitehead, *Process and Reality*, 1929 ; Charles Hartshorne)." },
            { titre: "Le macroprosope", t: "Les termes kabbalistiques *macroprosope* et *microprosope* traduisent *Arikh Anpin* (« le Long Visage », l'aspect transcendant de la divinité) et *Zeir Anpin* (« le Petit Visage », son aspect manifesté dans la création), dans la *Kabbala denudata* de Knorr von Rosenroth (1677-1684). L'auteur y voit le corps cosmique de Dieu, qui évoluerait avec l'Univers. **Critique :** l'idée d'un corps cosmique de Dieu est étrangère au tanzīh, qui exclut tout corps et toute ressemblance (42:11)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Immanent : à l'intérieur de ce dont il est le principe ; transcendant : au-delà du monde. Panthéisme : Dieu = le monde ; panenthéisme : le monde est en Dieu ; théisme : Dieu créateur, distinct.",
            "La théologie islamique affirme la transcendance (tanzīh), refuse l'incarnation (ḥulūl) et l'union (ittiḥād) ; la waḥdat al-wujūd d'Ibn ʿArabī est un cas limite débattu.",
            "Dieu n'a pas besoin du monde, et la nécessité de Son être n'entraîne pas celle de Ses relations : c'est la réponse aux thèses qui font de Dieu un interlocuteur nécessaire ou un être en évolution.",
          ],
        },
      ],
    },
    {
      id: "lexique",
      titre: "Le vocabulaire du divin",
      blocs: [
        {
          b: "p",
          t: "Les sections précédentes ont mis en place les notions classiques. Il reste à fixer le vocabulaire d'usage : les mots de la théologie qu'on confond souvent, puis une série de termes plus rares, dont certains sont propres à un auteur. On a veillé à corriger les définitions douteuses de la source principale (le *Vocabulaire de métaphysique moderne* de Jean Alphonse, 2004), et à signaler quand un mot est la création d'un auteur, non un terme reçu.",
        },
        { b: "h", t: "Théisme, déisme, théodicée et leurs voisins" },
        {
          b: "cartes",
          items: [
            { titre: "Théisme", t: "Croyance en un Dieu **personnel**, créateur et providentiel, distinct du monde. La source en donne une définition qui lui est propre (la dissémination des êtres personnalisés dans l'Univers) : ce n'est pas le sens reçu." },
            { titre: "Déisme", t: "Croyance en un Dieu créateur, mais sans révélation ni intervention dans le monde. On le rattache à Voltaire et à Rousseau." },
            { titre: "Théodicée", t: "Justification de Dieu face au mal. Le mot est de Leibniz, qui l'emploie pour ses *Essais de théodicée* (1710). La source la décrit à tort comme une section sur les attributs divins." },
            { titre: "Théogonie", t: "Généalogie des dieux : le poème d'Hésiode, la *Théogonie*, raconte la naissance des dieux." },
            { titre: "Théologie", t: "Discours sur Dieu, à partir de la révélation. En islam : le kalām et la science de l'unicité (*ʿilm al-tawḥīd*)." },
            { titre: "Théosophie", t: "Sagesse divine acquise par illumination, dans la tradition de Jakob Boehme (1575-1624)." },
          ],
        },
        { b: "h", t: "Anges, déités et êtres intermédiaires" },
        {
          b: "p",
          t: "L'**angélologie** est la doctrine des anges ; ne la confonds pas avec l'**angiologie**, qui est l'étude des vaisseaux du corps. En islam, les anges (*malāʾika*) sont des créatures qui ne désobéissent pas à Dieu (66:6) ; une tradition rapportée par Muslim les dit créés de lumière. Ils ne sont ni des dieux ni des demi-dieux : ils sont des créatures, donc des êtres possibles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Déitique, supra-sistence", t: "Chez Jean Alphonse, le *déitique* se rapporte à la transcendante « surnature » des déités ; la *supra-sistence* est le mode d'être, intemporellement originel, des réalités divines que le monde manifeste. Ce sont des termes de son système, sans emploi établi." },
            { titre: "Théios, théion, prosôpon, chrèma", t: "L'auteur enchaîne quatre niveaux d'individuation : *théios* (les Déités), *théion* (les divinités), *prosôpon* (les êtres personnalisés), *chrèma* (les choses impersonnelles). Le mot grec *chrèma*, « chose », est celui du fragment de Protagoras : l'homme est la mesure de toutes choses (*chrèmata*), thèse relativiste que Platon examine dans le *Théétète* (152a-171c)." },
          ],
        },
        { b: "h", t: "Le vocabulaire de l'auteur : perfection finale, vide et plénitude" },
        {
          b: "cartes",
          items: [
            { titre: "Kénose", t: "Chez Alphonse, le vide attributif de « l'existence-non-existante » (l'infinité inconditionnée), complément privatif du plérôme. En théologie chrétienne, la *kénose* (Philippiens 2:7, « il s'est vidé lui-même ») désigne l'abaissement du Christ dans l'incarnation ; la polémique musulmane rejette l'incarnation." },
            { titre: "Plérôme", t: "Dans le vocabulaire gnostique, la *plénitude* divine. Chez Alphonse, l'ensemble de toute existence à toute expérience : l'existence existante, l'existence non existante (l'infinité inconditionnée) et l'ensemble des classes de relations entre les formes. Il renvoie hors du temps à la surnature de l'Un qui intègre le pluriel individué. La *pléromisation* (mot de couleur teilhardienne) est l'accès à la plénitude à l'image de l'unicité divine ; l'union du multiple à l'Un est, dit-il, « le mystère des mystères »." },
            { titre: "Omniel, omnion, omnipuissance…", t: "Termes de l'auteur : *omnion* (la réalité individuée la plus complète, dont l'Univers est le sous-jacent), *omniel* (la capacité de tout le continuum absolu), *omnipuissance* (l'énergie continue de l'Infinité), *omnipouvoir* (la dissémination du pouvoir dans les êtres, propre à l'Absolu), *omnipotentialité* (ce qui reste potentiel dans l'Univers), *omnifonctionnel* (propre au subabsolu). À ne pas confondre avec l'**omnipotence** (la toute-puissance, *qudra* en islam), qu'une longue tradition discute depuis le paradoxe de la pierre." },
            { titre: "Ternalité", t: "Thèse d'Alphonse : le monisme (tout physique) explique mal le monde, le dualisme (matière et esprit coéternels) aussi ; il faut donc trois aspects irréductibles (physique, psychique, spirituel), qui forment par mélange une infinité de cas, comme trois couleurs fondamentales. L'analogie des couleurs n'est pas une preuve. Comparer avec les trois mondes de Karl Popper (le physique, le mental, les contenus de pensée) et avec les trois catégories de Peirce." },
            { titre: "Idéisme et idéalisme", t: "L'idéalisme est la thèse que la réalité dépend de l'esprit ou des idées (Platon, les Formes ; Berkeley, *esse est percipi* ; Kant, l'idéalisme transcendantal ; Hegel, l'idéalisme absolu). L'auteur distingue l'*idéisme* (la représentation du principe des « formants » de la signification) de l'*idéalisme* (la prééminence de la valeur et du potentiel sur l'effectué). À ne pas confondre avec le spiritualisme ni l'intellectualisme." },
            { titre: "Architectonique", t: "Chez Kant, l'art des systèmes : l'organisation scientifique de la connaissance (*Critique de la raison pure*, « Architectonique de la raison pure »). Alphonse emploie le mot pour un discours sur l'inlocalisable en deçà de l'origine : usage qui lui est propre." },
          ],
        },
        { b: "h", t: "Virtuel et potentiel" },
        {
          b: "p",
          t: "L'auteur oppose le **potentialisé** (ce qui peut se réaliser dans le cours de l'Univers : le domaine du possible), le **non-potentialisé** (l'ensemble des impossibilités) et le **virtuel** (ce qui existe de façon contingente mais n'est pas réalisable). Quand le potentialisé s'actualise, sa « contradictoire virtuelle » n'est ni fait, ni être, ni avoir. Il soutient aussi que la contrepartie virtuelle d'un caractère n'en existe pas moins, bien qu'absente en aucune situation donnée.",
        },
        {
          b: "piege",
          titre: "Le virtuel n'est pas l'impossible",
          t: "L'auteur confond à plusieurs reprises le virtuel et l'impossible. Dans la tradition (Bergson, *Le Possible et le réel*, 1930 ; Deleuze, *Différence et répétition*, 1968), le virtuel s'oppose à l'**actuel**, non au possible : il est réel sans être actualisé. Dans l'usage informatique, « virtuel » veut dire « simulé ». Avant de reprendre le mot, il faut savoir lequel de ces trois sens on emploie.",
        },
        {
          b: "p",
          t: "Sa thèse que le non-actualisé existe sans lieu ni temps revient à un platonisme des possibles. La difficulté est classique : comment parler d'un existant sans lieu ni temps ? C'est le problème des termes vides, étudié dans les chapitres « L'existence est-elle un prédicat ? » et « Sémantiques négative, positive, neutre » de la logique libre, et par Meinong (*Théorie de l'objet*, 1904). On notera que cette thèse porte sur les *modes d'être*, non sur la logique : elle ne viole pas le tiers exclu par elle-même, contrairement à ce que l'auteur suggère.",
        },
        { b: "h", t: "Inamissible et amissible" },
        {
          b: "p",
          t: "Est **inamissible** ce qui ne peut être perdu ; **amissible**, ce qui peut l'être. Le mot appartient à la théologie de la grâce : l'inamissibilité de la grâce, la persévérance des saints chez Calvin (1509-1564). En islam, une question voisine se pose pour la foi (*īmān*) : peut-elle se perdre par le péché grave ? Les Khawārij disent que le pécheur grave sort de la foi, les Muʿtazilites le placent dans une position intermédiaire, les Murjiʾa soutiennent que la foi demeure.",
        },
        {
          b: "retenir",
          t: [
            "Théisme (Dieu personnel et créateur), déisme (sans révélation), théodicée (justifier Dieu devant le mal, Leibniz 1710), théogonie, théologie, théosophie : six mots à ne pas confondre.",
            "Beaucoup de mots de la source principale sont propres à un auteur (déitique, omniel, kénose au sens d'Alphonse) : on les signale comme tels.",
            "Virtuel s'oppose à actuel, non à possible ; idéalisme n'est pas idéisme.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e01",
      niveau: 1,
      notions: ["modalites"],
      type: "qcm",
      question: "Quel statut les penseurs de l'islam donnent-ils à ce qui ne peut pas ne pas être ?",
      options: [
        o("Wājib", "Le wājib est le nécessaire : ce qui ne peut pas ne pas être.", true),
        o("Mumkin", "Le mumkin est le contingent : ce qui peut être et peut ne pas être."),
        o("Mumtaniʿ", "Le mumtaniʿ est l'impossible : ce qui ne peut pas être."),
        o("ʿAraḍ", "L'ʿaraḍ est l'accident, par opposition à la substance : ce n'est pas un statut modal."),
      ],
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["aseite"],
      type: "vraifaux",
      affirmation: "Un être qui existe par soi (aséité) ne peut avoir aucun effet.",
      juste: false,
      pourquoi: "L'aséité dit seulement que l'être existe par soi, sans cause d'existence. Dieu est *a se* et il est la cause de tout le reste : l'aséité va avec des effets innombrables.",
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["murajjih"],
      type: "qcm",
      question: "Que désigne le mot murajjiḥ ?",
      options: [
        o("Le facteur qui fait qu'un des deux côtés d'un possible l'emporte sur l'autre", "C'est le prépondérant : sans lui, un possible resterait également ouvert à l'existence et à l'inexistence.", true),
        o("Le motif qui incline l'agent vers un acte", "Ce motif est le dāʿī. Le murajjiḥ est plus général : selon al-Ījī, la volonté elle-même peut en tenir lieu."),
        o("Une série infinie de causes", "C'est le tasalsul, la régression infinie."),
        o("Un attribut qui accompagne toujours la substance", "Cela décrit plutôt un accident inséparable ; rien à voir avec la prépondérance."),
      ],
    },
    {
      id: "e04",
      niveau: 1,
      notions: ["infini"],
      type: "vraifaux",
      affirmation: "Aucun nombre entier n'est infini.",
      juste: true,
      pourquoi: "Chaque entier s'obtient en un nombre fini d'étapes à partir de zéro, ce qu'on prouve par récurrence. L'ensemble de tous les entiers est infini, mais aucun de ses éléments ne l'est.",
    },
    {
      id: "e05",
      niveau: 1,
      notions: ["regression"],
      type: "qcm",
      question: "Que désigne le tasalsul dans les preuves de l'existence de Dieu ?",
      options: [
        o("La régression infinie d'une série de causes", "C'est la série dont chaque terme dépend du suivant sans premier terme.", true),
        o("La dépendance circulaire de A, B et C", "C'est le dawr, le cercle, qui est un autre cas d'échec.", false),
        o("La nécessité par un autre", "Cela se dit wājib bi-ghayrihi, sans rapport avec la régression."),
        o("L'attribut qui spécifie un côté du possible", "C'est le rôle du murajjiḥ ou de la volonté."),
      ],
    },
    {
      id: "e06",
      niveau: 1,
      notions: ["lexique"],
      type: "qcm",
      question: "Qui a écrit les *Essais de théodicée* (1710) ?",
      options: [
        o("Leibniz", "Il forge le mot « théodicée » et justifie Dieu face au mal.", true),
        o("Hésiode", "Il est l'auteur de la *Théogonie*, la généalogie des dieux."),
        o("Jakob Boehme", "Il est associé à la théosophie, la sagesse divine par illumination."),
        o("Voltaire", "Il est rattaché au déisme et a écrit contre l'optimisme de Leibniz, mais il n'est pas l'auteur des *Essais de théodicée*."),
      ],
    },
    {
      id: "e07",
      niveau: 1,
      notions: ["transcendance"],
      type: "qcm",
      question: "Comment appelle-t-on la thèse selon laquelle le monde est *en* Dieu, sans que Dieu s'y réduise ?",
      options: [
        o("Le panenthéisme", "Le mot est de Krause (1828) : Dieu englobe le monde et le dépasse.", true),
        o("Le panthéisme", "Le panthéisme identifie Dieu et le monde : il n'y a pas de dépassement."),
        o("Le déisme", "Le déisme parle d'un Dieu créateur sans révélation ni intervention."),
        o("Le théisme", "Le théisme affirme un Dieu créateur distinct du monde, non englobant le monde."),
      ],
    },
    {
      id: "e08",
      niveau: 2,
      notions: ["modalites", "necessites"],
      type: "nombre",
      question: "Parmi les trois statuts wājib, mumkin et mumtaniʿ, combien restent ouverts pour une chose qui existe effectivement ?",
      reponse: 2,
      pourquoi: "Une chose qui existe n'est pas mumtaniʿ, puisqu'elle est. Elle est wājib ou mumkin : deux statuts restent ouverts.",
    },
    {
      id: "e09",
      niveau: 2,
      notions: ["necessites"],
      type: "qcm",
      question: "Un acte que Dieu sait par avance qu'il ne sera jamais accompli est, selon la distinction d'Ibn Kemāl, en général…",
      options: [
        o("Possible par soi, mais impossible par un autre", "Rien de contradictoire dans l'acte : il reste possible en soi ; ce qui l'exclut est extérieur (la science éternelle de Dieu).", true),
        o("Impossible par soi", "L'impossible par soi est contradictoire en lui-même, comme le cercle carré ; ce n'est pas le cas ici."),
        o("Nécessaire par un autre", "Cela désigne un possible qui existe grâce à une cause ; l'acte en question n'existera pas."),
        o("Nécessaire par soi", "Seul le Nécessaire par soi a ce statut, et l'acte en question n'est pas Dieu."),
      ],
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["aseite"],
      type: "qcm",
      question: "À quel statut d'Ibn Sīnā correspond l'aséité (*a se*) des scolastiques ?",
      options: [
        o("Wājib al-wujūd bi-dhātihi", "Le nécessaire d'existence par soi : exister par soi, sans cause.", true),
        o("Mumkin al-wujūd bi-dhātihi", "Le possible par soi correspond à l'abaléité (*ab alio*), non à l'aséité."),
        o("Mumtaniʿ li-dhātihi", "L'impossible par soi ne peut exister, il ne peut donc être ni a se ni ab alio."),
        o("Wājib bi-ghayrihi", "Le nécessaire par un autre est un possible qui existe grâce à sa cause : c'est de l'abaléité."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["causes"],
      type: "qcm",
      question: "Une allumette frottée enflamme un tas de paille. Quel rôle joue l'oxygène de l'air ?",
      options: [
        o("Celui d'une condition", "Sans lui, l'allumette ne s'enflamme pas, mais il n'allume rien à lui seul : il conditionne l'efficacité de l'agent.", true),
        o("Celui de l'agent", "L'agent est l'allumette frottée, qui produit le feu."),
        o("Celui d'un empêchement", "Un empêchement est ce dont l'absence est requise (une averse qui a trempé la paille). L'oxygène est requis par sa présence."),
        o("Celui d'une cause finale", "La cause finale est le but pour lequel on allume ; l'oxygène n'est pas un but."),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["fondement"],
      type: "qcm",
      question: "Pour les premiers théologiens, pourquoi une chose a-t-elle besoin d'une cause ?",
      options: [
        o("Parce qu'elle a commencé d'exister (ḥudūth)", "Elle est passée du non-être à l'être, et ce passage demande un agent.", true),
        o("Parce que son essence n'exige pas son existence (imkān)", "C'est la thèse des philosophes et de théologiens plus tardifs."),
        o("Parce qu'elle est composée de parties", "La composition est un argument sur la dépendance, mais ce n'est pas la raison du besoin de cause défendue par les premiers théologiens."),
        o("Parce qu'elle est grande", "La taille n'a aucun rôle."),
      ],
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["dai", "murajjih"],
      type: "vraifaux",
      affirmation: "Al-Ījī soutient que l'acte volontaire n'a aucun prépondérant.",
      juste: false,
      pourquoi: "Il dit qu'il n'a pas de motif (dāʿī), mais il garde le prépondérant : c'est la volonté elle-même. Un possible sans aucune cause reste impossible.",
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["attributs"],
      type: "qcm",
      question: "« Dieu n'est pas un corps » est un énoncé de…",
      options: [
        o("La théologie apophatique (voie négative)", "On dit ce que Dieu n'est pas ; en islam, cela relève du tanzīh.", true),
        o("La théologie cataphatique (voie affirmative)", "La cataphase attribue des perfections : savant, puissant, vivant."),
        o("La théodicée", "La théodicée justifie Dieu devant le mal ; elle n'est pas en cause ici."),
        o("La théogonie", "La théogonie raconte la généalogie des dieux, comme chez Hésiode."),
      ],
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["infini"],
      type: "qcm",
      question: "Que vaut *ℵ₀ + 1* ?",
      options: [
        o("ℵ₀", "On n'augmente pas un cardinal infini en lui ajoutant un nombre fini d'éléments : *ℵ₀ + n = ℵ₀*.", true),
        o("Le cardinal strictement supérieur à ℵ₀", "Il faut des opérations bien plus fortes (les parties d'un ensemble, par exemple) pour passer à un cardinal supérieur."),
        o("1", "L'addition ne ramène pas à 1."),
        o("Rien : l'expression n'a pas de sens", "Elle en a un : c'est l'addition de cardinaux."),
      ],
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["dieu"],
      type: "qcm",
      question: "Qui oppose *Gott* (Dieu) et *Gottheit* (Déité) ?",
      options: [
        o("Maître Eckhart", "Il distingue Dieu, en relation avec le monde, de la Déité, au-delà de toute relation.", true),
        o("Descartes", "Il part de l'idée du parfait dans la troisième méditation."),
        o("Spinoza", "Il distingue la nature naturante et la nature naturée."),
        o("Ibn Sīnā", "Il distingue le nécessaire et le possible par soi."),
      ],
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["regression", "preuves"],
      type: "validite",
      l: "prop",
      consigne: "Soit p : « tout ce qui existe est possible par soi », q : « la série des causes est infinie ou circulaire », s : « il existe un nécessaire par soi ». L'argument est-il valide ?",
      premisses: ["¬s → p", "p → q", "¬q"],
      conclusion: "s",
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["preuves", "fondement"],
      type: "validite",
      l: "prop",
      consigne: "Soit p : « le monde est originé », q : « le monde a un producteur ». Un philosophe raisonne : « si le monde est originé, il a un producteur ; or il a un producteur ; donc il est originé ». Est-ce valide ?",
      premisses: ["p → q", "q"],
      conclusion: "p",
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["murajjih", "preuves"],
      type: "validite",
      l: "prop",
      consigne: "L'argument de la spécification d'al-Ījī. p : « le pouvoir est lié également aux contraires, et pourtant l'un advient » ; q : « il existe un spécificateur » ; r : « il y a préférence sans préférant » ; s : « il existe une volonté ». Est-il valide ?",
      premisses: ["p", "(p ∧ ¬q) → r", "¬r", "q → s"],
      conclusion: "s",
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["attributs"],
      type: "validite",
      l: "prop",
      consigne: "L'argument de l'autonomie. p : « Dieu est absolument autonome » ; q : « Dieu est composé de parties » ; r : « Dieu dépend de ses parties ». Est-il valide ?",
      premisses: ["p → ¬r", "q → r", "p"],
      conclusion: "¬q",
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["regression", "preuves"],
      type: "formaliser",
      l: "prop",
      phrase: "Si tout existant était possible par soi, la chaîne des causes serait infinie ou circulaire.",
      dictionnaire: { p: "tout existant est possible par soi", q: "la chaîne des causes est infinie", r: "la chaîne des causes est circulaire" },
      attendue: "p → (q ∨ r)",
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["murajjih", "dai"],
      type: "qcm",
      question: "Quelle formulation dit correctement la position d'al-Ījī sur la volonté ?",
      options: [
        o("Un agent volontaire peut faire prévaloir un acte sans motif préalable, mais un possible ne peut exister sans aucune cause", "Il distingue la prépondérance sans motif (possible) de la prépondérance sans prépondérant (impossible).", true),
        o("Un possible peut exister sans cause, pourvu qu'il ait un motif", "Le motif n'est pas la cause : et un possible sans cause reste impossible."),
        o("Tout acte volontaire a un motif qui le rend nécessaire", "C'est la thèse de Rāzī, que al-Ījī conteste."),
        o("Un acte volontaire n'a pas de cause", "Il en a une : la volonté de l'agent."),
      ],
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["preuves", "fondement"],
      type: "qcm",
      question: "Qu'est-ce qui distingue le point de départ de la preuve d'al-Ījī de celui d'Ibn Sīnā ?",
      options: [
        o("Al-Ījī part du commencement (ḥudūth) du monde ; Ibn Sīnā de sa seule contingence (imkān)", "C'est la différence de fondement du besoin de cause, qui change la forme de la preuve.", true),
        o("Al-Ījī part du Coran, Ibn Sīnā de la raison", "Al-Ījī lui-même raisonne par spéculation (naẓar) : la différence n'est pas là."),
        o("Ibn Sīnā n'emploie pas la notion de cause", "Toute sa preuve repose sur la cause du possible."),
        o("Al-Ījī rejette la régression infinie, Ibn Sīnā l'accepte", "Les deux la rejettent pour des causes essentiellement ordonnées ; la différence est ailleurs."),
      ],
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["regression"],
      type: "vraifaux",
      affirmation: "Ibn Sīnā tient pour impossible toute régression infinie de causes, qu'elles soient simultanées ou successives.",
      juste: false,
      pourquoi: "Il rejette l'infini pour les causes essentiellement ordonnées (simultanées), mais il admet, en un sens, une succession infinie d'événements passés, puisqu'il tient le monde pour éternel. Les théologiens du kalām refusent même celle-ci.",
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["infini", "regression"],
      type: "qcm",
      question: "Que répond al-Siyālkūtī à l'argument de la régression infinie des buts divins ?",
      options: [
        o("La série future des buts est seulement potentielle, donc possible ; seule la série passée, déjà donnée, est actuelle", "C'est la distinction aristotélicienne : l'avenir ne s'achève jamais, le passé est déjà donné.", true),
        o("Les buts divins sont en nombre fini", "Il admet au contraire une série qui ne s'arrête pas."),
        o("Le paradis n'a pas de plaisirs", "Il compare, au contraire, la série des buts aux délices du paradis, qui se renouvellent sans fin."),
        o("La série passée a un premier terme", "Il maintient que la régression passée est impossible ; il ne la défend pas."),
      ],
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["unicite", "necessites"],
      type: "qcm",
      question: "Pourquoi, selon Rāzī, la durée (le temps) n'est-elle pas un second Nécessaire par soi ?",
      options: [
        o("Parce qu'elle est le lieu d'altérations : l'antériorité et la postériorité s'y succèdent, donc elle n'est pas nécessaire sous tous les aspects", "Le Nécessaire par soi est nécessaire sous tous les aspects, sans changement ni potentialité.", true),
        o("Parce qu'elle n'existe pas", "Rāzī la tient pour existante, et même pour autosubsistante dans son compte platonicien."),
        o("Parce qu'elle est plus petite que le monde", "La taille n'est pas le critère."),
        o("Parce que Dieu l'a inventée pour mesurer le mouvement", "Cela ne dit rien sur son statut modal."),
      ],
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["unicite"],
      type: "validite",
      l: "prop",
      consigne: "L'argument d'unicité d'Ibn Sīnā. p : « il y a deux nécessaires par soi distincts » ; q : « ils se distinguent par un trait en plus de la nécessité d'exister » ; r : « chacun est composé ». Est-il valide ?",
      premisses: ["p → q", "q → r", "r → ¬p"],
      conclusion: "¬p",
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["regression", "preuves"],
      type: "validite",
      l: "prop",
      consigne: "Soit p : « tout existant est possible par soi », q : « la série des causes est infinie ou circulaire ». Un objecteur raisonne : « si tout est possible par soi, la série régresse ; or tout n'est pas possible par soi ; donc la série ne régresse pas ». Est-ce valide ?",
      premisses: ["p → q", "¬p"],
      conclusion: "¬q",
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["objections", "regression"],
      type: "validite",
      l: "po",
      consigne: "Soit Cyx : « y est cause de x ». Un défenseur de la preuve passe de « chaque être a une cause » à « il existe une cause de tous les êtres ». Est-ce valide ? Sinon, construis un contre-modèle.",
      premisses: ["∀x∃y Cyx"],
      conclusion: "∃y∀x Cyx",
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["necessites", "aseite"],
      type: "qcm",
      question: "Pourquoi un possible qui existe est-il dit nécessaire par un autre sans devenir nécessaire par soi ?",
      options: [
        o("Sa nécessité est relative à sa cause : sans elle, rien n'empêcherait qu'il ne soit pas, et son essence reste indifférente à l'existence", "La nécessité qu'il reçoit n'est pas la sienne ; c'est ce qui le distingue du Nécessaire par soi.", true),
        o("Parce que le renversement des réalités le permet", "Le renversement des réalités est justement impossible : le possible ne devient pas nécessaire par soi."),
        o("Parce qu'il est éternel", "Rien dans l'argument ne le rend éternel."),
        o("Parce que l'existence est toujours une nécessité absolue", "Alors tout serait nécessaire par soi et la distinction disparaîtrait."),
      ],
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["infini"],
      type: "qcm",
      question: "Pourquoi al-Ījī peut-il dire que le pouvoir divin est infini sans admettre une quantité infinie en acte ?",
      options: [
        o("Parce que le pouvoir est une qualité (kayf), non une quantité (kam) ; et son attachement actuel reste fini", "La quantité ne peut être infinie en acte, la qualité peut ne pas avoir de borne ; seul l'attachement potentiel du pouvoir est infini.", true),
        o("Parce que Dieu crée une infinité d'êtres", "L'attachement actuel du pouvoir est fini : il porte sur les êtres contingents effectivement créés."),
        o("Parce qu'il admet l'infini actuel pour les quantités", "Il le refuse pour la quantité."),
        o("Parce que le pouvoir est un accident", "Cela ne répond pas à la difficulté posée."),
      ],
    },
    {
      id: "e32",
      niveau: 4,
      notions: ["objections"],
      type: "qcm",
      question: "Quel reproche de Kant vise le passage de l'être nécessaire à l'être le plus parfait ?",
      options: [
        o("La preuve cosmologique repose en secret sur l'argument ontologique", "Pour dire que l'être nécessaire est le plus parfait, il faut admettre que l'existence nécessaire découle d'un concept.", true),
        o("Le principe de causalité ne vaut que dans l'expérience", "C'est un autre reproche, qui vise le point de départ."),
        o("La série des causes est finie", "Kant ne l'affirme pas, il soutient que la raison réclame un terme sans l'établir."),
        o("L'existence est un prédicat réel", "Kant soutient le contraire : l'existence n'est pas un prédicat réel."),
      ],
    },
    {
      id: "e33",
      niveau: 4,
      notions: ["objections", "fondement"],
      type: "qcm",
      question: "Quelle réponse à « qui a créé Dieu ? » est la plus solide ?",
      options: [
        o("L'argument vise ce qui est contingent ou a commencé ; Dieu n'est ni l'un ni l'autre, donc la raison du besoin de cause lui manque", "L'argument ne dit pas « tout a une cause » : il fonde le besoin de cause sur le ḥudūth ou l'imkān.", true),
        o("Dieu s'est créé Lui-même", "Se causer soi-même suppose d'être antérieur à soi : c'est précisément ce que l'argument juge impossible."),
        o("La question est interdite", "Une interdiction n'est pas une réponse."),
        o("Dieu est en dehors de la logique", "Cela renonce à l'argument au lieu de répondre à l'objection."),
      ],
    },
    {
      id: "e34",
      niveau: 4,
      notions: ["preuves"],
      type: "formaliser",
      l: "prop",
      phrase: "Les êtres sont venus de rien, ou bien ils se sont créés eux-mêmes, ou bien ils ont un créateur.",
      dictionnaire: { p: "les êtres sont venus de rien", q: "les êtres se sont créés eux-mêmes", r: "les êtres ont un créateur" },
      attendue: "p ∨ q ∨ r",
    },
    {
      id: "e35",
      niveau: 4,
      notions: ["attributs"],
      type: "validite",
      l: "prop",
      consigne: "Le dilemme de la louange. p : « louer en niant les défauts (jalāl) » ; q : « louer en attribuant des perfections relatives aux créatures (ikrām) » ; r : « la louange est insuffisante ». Est-il valide ?",
      premisses: ["p ∨ q", "p → r", "q → r"],
      conclusion: "r",
    },
    {
      id: "e36",
      niveau: 4,
      notions: ["plenitude"],
      type: "vraifaux",
      affirmation: "Le principe de plénitude (toute possibilité est réalisée) est plus fort que le principe « ce qui est en puissance chez certains est en acte chez quelqu'un ».",
      juste: true,
      pourquoi: "Le premier demande que toute possibilité soit réalisée, le second qu'une potentialité le soit au moins une fois. Le premier entraîne le second, pas l'inverse ; le second est donc moins coûteux.",
    },
    {
      id: "e37",
      niveau: 5,
      notions: ["plenitude", "causes"],
      type: "qcm",
      question: "Que fait Rāzī de l'argument d'Ibn Sīnā « ce qui est en puissance chez certains est en acte chez quelqu'un » ?",
      options: [
        o("Il ne le reprend pas et fonde sa vue sur l'induction (istiqrāʾ), qui donne pleine certitude selon lui", "Il s'appuie sur l'observation de la hiérarchie des êtres.", true),
        o("Il l'adopte tel quel", "Rāzī ne le reprend pas, contrairement à ce que suggère une lecture contestée."),
        o("Il le réfute par l'impossibilité de l'émanation", "Il rejette l'émanation, mais ce n'est pas le motif de son refus de cet argument."),
        o("Il l'applique au prépondérant", "Le prépondérant est un autre principe, qui n'est pas en jeu ici."),
      ],
    },
    {
      id: "e38",
      niveau: 5,
      notions: ["dieu", "lexique"],
      type: "qcm",
      question: "Quelle est la principale faiblesse de l'argument de l'omniconscience (« dans un cadre limité à l'expérience, une conscience infinie ne peut exister ») ?",
      options: [
        o("La première prémisse (le réel est le perçu, donc le borné) exclut d'emblée l'infini : la conclusion est déjà dans le point de départ", "L'argument est valide mais circulaire ; il établit un conditionnel, non l'inexistence de Dieu.", true),
        o("Il est invalide", "Il est valide : la chaîne de modus ponens est correcte."),
        o("Il prouve l'existence de Dieu", "Il ne prouve rien de tel : il dit qu'un cadre empiriste exclut l'infini."),
        o("Il confond le virtuel et l'actuel", "Cette confusion apparaît ailleurs chez l'auteur, non ici."),
      ],
    },
    {
      id: "e39",
      niveau: 5,
      notions: ["murajjih", "preuves"],
      type: "vraifaux",
      affirmation: "Chez Rāzī, le principe de prépondérance sert à la fois à prouver le Créateur par la contingence et à nier un libre arbitre d'indifférence.",
      juste: true,
      pourquoi: "C'est la tension qu'il reconnaît : le même principe soutient la preuve de Dieu et conduit à la contrainte des actes. Al-Ījī la dénoue en distinguant le motif et le prépondérant.",
    },
    {
      id: "e40",
      niveau: 5,
      notions: ["transcendance", "necessites"],
      type: "vraifaux",
      affirmation: "Selon la distinction de Rāzī, la nécessité de l'existence de Dieu n'entraîne pas que Dieu ait besoin d'un monde pour être.",
      juste: true,
      pourquoi: "La nécessité de l'être divin est distincte de celle de Ses relations : un changement dans les relations n'entraîne aucun changement dans l'essence. Cela répond aux thèses qui font de Dieu un interlocuteur nécessaire d'un monde.",
    },
  ],
};
