import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const dieuObligationMensonge: Chapitre = {
  id: "dieu-obligation-mensonge",
  titre: "Dieu, obligation et mensonge divin",
  resume:
    "Les actes de Dieu devant la valeur : son pouvoir sur le mal, le qabīḥ qu'Il ne fait pas (par impossibilité pour les ashʿarites, par sagesse pour les muʿtazilites), l'obligation (wājib) qui ne s'applique pas à Lui ou qui le lie, la grâce (luṭf) et le tawfīq, puis le mensonge divin : possibilité, impossibilité, argument du dirham, analogie du visible à l'invisible, preuve d'al-Ījī par le rapport du prophète, miracle et confiance en la révélation.",
  notions: [
    { id: "cadre", nom: "Les trois niveaux du débat sur la valeur et les six questions sur les actes divins" },
    { id: "pouvoir-mal", nom: "Pouvoir divin et mal : al-Balkhī, al-Jubbāʾī, les dualistes, al-Naẓẓām, Bassora" },
    { id: "nom-divin", nom: "Créer le mal n'est pas être mauvais : les noms divins sont tawqīfiyya" },
    { id: "qabih-divin", nom: "Dieu et le qabīḥ : consensus, argument de la perfection, principe de justice, formules d'al-Ījī" },
    { id: "sujet-predicat", nom: "Vérité par sujet vide et vérité par prédicat nié (al-Kirmānī)" },
    { id: "obligation-superieur", nom: "Aucune obligation sur Dieu : wujūb comme demande, absence de supérieur, al-Abharī, al-Juwaynī" },
    { id: "obligations-mutazilites", nom: "Les obligations de Dieu selon les muʿtazilites : wājib objectif, louange et blâme, deux sources" },
    { id: "lutf-tawfiq", nom: "Grâce (luṭf), habilitation (tamkīn), tawfīq et khidhlān" },
    { id: "mensonge-possibilite", nom: "Mensonge divin : non-effectivité unanime, possibilité disputée, théories du vrai" },
    { id: "dirham", nom: "L'argument du dirham du Qāḍī ʿAbd al-Jabbār et les réponses d'al-Ījī" },
    { id: "shahid-ghaib", nom: "L'analogie du visible à l'invisible : qabīḥ rationnel et qabīḥ légal, a fortiori de Rāzī" },
    { id: "arguments-iji", nom: "Les trois arguments d'al-Ījī contre le mensonge divin" },
    { id: "miracle", nom: "Miracle, faux prophète et dénotation habituelle" },
    { id: "confiance", nom: "Ce que le débat apporte à la confiance en la révélation" },
  ],
  sections: [
    {
      id: "pouvoir-mal",
      titre: "Pouvoir et volonté divins sur le mal",
      blocs: [
        {
          b: "p",
          t: "Les deux écoles parlent des **actes de Dieu** avec les mots qu'elles emploient pour les actes humains : bon (*ḥasan*), mauvais (*qabīḥ*), obligatoire (*wājib*). Ce chapitre examine ce que ces mots deviennent quand le sujet est Dieu. Il prolonge la controverse sur la valeur des actes humains (voir les chapitres « Ḥusn et qubḥ : définitions et trois sens » et « Al-Ījī : la raison ne fonde pas la valeur »), dont il dépend : la thèse d'al-Ījī est que Dieu est la source unique des valeurs, que l'intellect n'en juge aucune avant la révélation, et que cette position doit être complétée par une **éthique des actes divins**. Le premier volet porte sur la valeur des actes humains, qui dépend des ordres divins ; le second, étudié ici, vise à réfuter l'objectivisme muʿtazilite en l'éprouvant sur les actes de Dieu.",
        },
        {
          b: "def",
          titre: "taḥsīn et taqbīḥ, aux trois niveaux du débat",
          t: [
            "Le **taḥsīn** est l'acte de juger un acte *ḥasan* (bon), le **taqbīḥ** celui de le juger *qabīḥ* (mauvais). Pour les muʿtazilites, l'intellect peut le faire avant toute révélation, et ce jugement lie même Dieu. Pour les ashʿarites, seule la révélation constitue la valeur.",
            "Le désaccord se joue sur **trois niveaux** : (1) les actes humains ; (2) les actes divins ; (3) des questions voisines : le mensonge de Dieu, la guidance et l'égarement, la finalité de ses actes, sa justice, sa sagesse, sa royauté (*mulk*).",
          ],
        },
        {
          b: "p",
          t: "On ne comprend la divergence éthique de ces deux écoles que dans leur théologie d'ensemble : Dieu, ses attributs, son pouvoir (*qudra*), sa volonté (*irāda*). Si Dieu veut tout, Il veut aussi le mal ; c'est la valeur du mal, plus que la métaphysique de la volonté, qui sépare les deux camps. Et l'ordre des questions est logique : tant que le sens et la source du ḥusn et du qubḥ ne sont pas tranchés pour l'homme, le débat sur Dieu reste accessoire. C'est ce que dit al-Ījī lui-même (*al-Mawāqif*, p. 328).",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) Dieu peut-Il mentir ?", t: "Possibilité et effectivité ; voir les sections sur le mensonge divin." },
            { titre: "(b) Peut-Il guider ou égarer ?", t: "Guidance et égarement, avec le tawfīq et le khidhlān de la section sur la grâce." },
            { titre: "(c) Agit-Il en vue d'une fin ?", t: "Cause (*ʿilla*) et but (*gharaḍ*) : voir « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) »." },
            { titre: "(d) Que veut dire sa justice ?", t: "Le principe de justice (*ʿadl*) : section « Dieu et le qabīḥ »." },
            { titre: "(e) Que veut dire sa sagesse ?", t: "Même chapitre de finalité et de sagesse divines." },
            { titre: "(f) Que veut dire sa royauté ?", t: "Le *mulk* : souveraineté sur les créatures, discutée dans « Obligation et pouvoir ; rétribution »." },
          ],
        },
        {
          b: "rem",
          titre: "Un chapitre à lire avec ceux du pouvoir et de la parole",
          t: "L'universalité du pouvoir divin et la parole éternelle sont établies dans le chapitre « Dieu, pouvoir et volonté chez al-Ījī » (domaine « Philosophie de la nature »). Ce chapitre-ci ne garde du pouvoir que ses enjeux éthiques ; pour la place de la science, du pouvoir et de la volonté dans l'action humaine, voir « Al-Ījī : kasb, motif et responsabilité ».",
        },
        { b: "h", t: "Cinq positions sur le pouvoir de Dieu face aux actes qualifiés" },
        {
          b: "p",
          t: "Pour établir que le pouvoir de Dieu englobe tout ce qui est contingent, al-Ījī doit réfuter plusieurs positions qui l'excluent d'une partie du monde. Quatre d'entre elles ont un fondement éthique. Elles se comprennent mieux côte à côte.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Al-Balkhī (Bagdad)", t: "Abū l-Qāsim al-Kaʿbī al-Balkhī (m. 319/931), muʿtazilite de Bagdad : le pouvoir de Dieu ne s'étend pas à des actes semblables à ceux des humains (obéissance, désobéissance, futilité *ʿabath*), car Dieu est exalté au-dessus d'eux." },
            { titre: "Al-Jubbāʾī (Bassora)", t: "Abū ʿAlī al-Jubbāʾī (m. 303/915) : le pouvoir de Dieu ne peut se rapporter à l'acte précis que le serviteur accomplit, par l'argument de l'obstruction mutuelle (*tamānuʿ*). Son fondement éthique : Dieu est juste et ne crée pas le qabīḥ, donc les humains créent leurs actes." },
            { titre: "Les dualistes (thanawiyya)", t: "Deux pouvoirs éternels, l'un du bien, l'autre du mal. Al-Ījī place ici les zoroastriens ; al-Shahrastānī distingue au contraire les mages des dualistes." },
            { titre: "Al-Naẓẓām et ses partisans", t: "Al-Naẓẓām (m. vers 835-845) : tant que Dieu connaît le qubḥ d'un acte, son pouvoir ne peut s'y rapporter. Il n'y a pas de second pouvoir éternel : le pouvoir divin est restreint aux actes ḥasan." },
          ],
        },
        { b: "h", t: "L'obstruction mutuelle d'al-Jubbāʾī" },
        {
          b: "p",
          t: "L'argument du *tamānuʿ* sert d'abord à prouver l'**unicité** de Dieu : si deux puissants agissaient sur un même objet, chacun ferait obstacle à l'autre. Les muʿtazilites l'étendent à tous les pouvoirs, même contingents ; selon al-Āmidī, les ashʿarites l'admettent entre deux agents efficaces mais pas entre un agent efficace et un agent qui « acquiert » (*muktasib*, voir *kasb*). Al-Jubbāʾī en fait un argument sur l'acte du serviteur :",
        },
        {
          b: "argument",
          premisses: ["p → ¬q", "p"],
          conclusion: "¬q",
          legende: "$p$ : l'acte précis du serviteur relève du pouvoir du serviteur ; $q$ : cet acte relève aussi du pouvoir de Dieu. La première prémisse est l'obstruction mutuelle : un même objet de pouvoir ne dépend pas de deux puissants. L'argument est valide ; les ashʿarites refusent la première prémisse dans le cas du kasb (le pouvoir du serviteur n'est pas efficace comme celui de Dieu).",
        },
        {
          b: "p",
          t: "Al-Jubbāʾī ajoute que le pouvoir de Dieu reste plus général que celui du serviteur : il ne lui échappe que l'acte précis que celui-ci accomplit. L'objection ashʿarite est que l'efficacité est divine et que l'homme est seulement *muktasib*, « acquéreur » de son acte. Le détail de cette querelle est dans « Al-Ījī : kasb, motif et responsabilité ».",
        },
        { b: "h", t: "Les dualistes : si Dieu créait le mal, serait-Il mauvais ?" },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "$p$ : Dieu crée le mal ; $q$ : Dieu est mauvais. Première prémisse : s'Il créait le mal, Il serait mauvais ; seconde : Dieu est bon. Conclusion : Dieu ne crée pas le mal, qui vient d'un second principe éternel. L'argument est valide ; al-Ījī refuse la première prémisse.",
        },
        {
          b: "p",
          t: "La réponse d'al-Ījī distingue **créer** une chose et **être qualifié** par elle. Il concède que Dieu est responsable du bien et du mal dans le monde ; il refuse de l'appeler « mauvais », pour deux raisons.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un nom se dit d'un sujet quand la qualité en découle par nature : on appelle « mauvais » celui dont le mal procède de sa nature. L'appeler ainsi laisserait entendre que le mal prévaut dans ses actes ; or le mal créé n'est pas la nature de Dieu.",
            "Les noms de Dieu sont **tawqīfiyya**, fixés par la révélation, qui ne dit pas cela.",
          ],
        },
        {
          b: "rem",
          titre: "Convenance sémantique, non raison dernière",
          t: "On peut objecter : s'Il crée le mal, pourquoi ne pas L'appeler « mauvais » ? La thèse de référence note qu'il s'agit d'une raison de convenance du langage et de révélation. La vraie raison d'al-Ījī est ailleurs : les valeurs ne s'appliquent pas aux actes divins (voir la section suivante). Sur le principe du tawqīf, voir le chapitre « Sens, référence, vérité et signification » (domaine « Philosophie du langage »).",
        },
        { b: "h", t: "Al-Naẓẓām, et la querelle de Bassora" },
        {
          b: "p",
          t: "La dernière position ressemble à celle des dualistes, mais en diffère : al-Naẓẓām n'admet aucun autre pouvoir éternel ; il restreint le pouvoir de Dieu au seul ḥasan, parce que Dieu *sait* le qubḥ du qabīḥ. D'autres muʿtazilites le contredisent, au premier rang le Qāḍī ʿAbd al-Jabbār (m. 415/1025) et l'école de Bassora : Dieu *pourrait* commettre injustice ou mensonge, mais ne le fait pas ; s'Il le voulait, Il en serait capable.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Impuissance par le savoir (al-Naẓẓām, Bagdad)", t: "Dieu n'a pas la potentialité de faire le qabīḥ : sa science du qubḥ ferme son pouvoir à l'acte. Le qabīḥ n'est pas un objet de pouvoir." },
            { titre: "Possibilité jamais réalisée (le Qāḍī, Bassora)", t: "Le qabīḥ reste un objet de pouvoir ; Dieu s'en abstient. Ainsi Dieu mérite la louange de s'abstenir alors qu'Il pourrait agir autrement." },
          ],
        },
        {
          b: "piege",
          titre: "« Impuissance à faire le mal » et « mal non choisi » ne sont pas la même thèse",
          t: "Dans le premier cas, l'impossibilité tient au pouvoir : le mal sort de ce que Dieu peut. Dans le second, elle tient au choix : Dieu peut, mais ne veut pas. On dira bientôt qu'al-Ījī, lui, nie d'une troisième manière : le qabīḥ n'est même pas un prédicat qui s'applique aux actes divins. La seconde position muʿtazilite préserve le sens de la louange ; la première la fait vaciller (qui loue-t-on de ne pas faire ce qu'il ne peut pas faire ?). C'est cette tension qui motive le Qāḍī.",
        },
        {
          b: "p",
          t: "On retrouve le même débat, présenté comme « pouvoir de Dieu sur le qabīḥ » (*qudra ʿalā l-qabīḥ*), dans le chapitre « Dieu, pouvoir et volonté chez al-Ījī » (domaine « Philosophie de la nature »), où il touche aux notions modales de possible et de nécessaire en théologie ; voir aussi « Nécessaire, possible, cause et Dieu comme Être nécessaire » (domaine « Métaphysique »). Le point que retient l'éthique : si Dieu veut et crée tout, Il veut et crée aussi ce qui est qabīḥ pour l'homme ; ce n'est donc pas la métaphysique de la volonté qui sépare les écoles, mais la valeur qu'on reconnaît à ce qui est voulu.",
        },
        {
          b: "retenir",
          t: [
            "Taḥsīn et taqbīḥ : juger un acte bon ou mauvais ; trois niveaux (humains, divins, questions voisines).",
            "Quatre limites du pouvoir à fondement éthique : al-Balkhī, al-Jubbāʾī (obstruction mutuelle), les dualistes, al-Naẓẓām.",
            "Al-Ījī : Dieu crée le bien et le mal, mais on ne dit pas « Dieu est mauvais » (qualité par nature, noms tawqīfiyya).",
            "Al-Naẓẓām : le qabīḥ ne s'étend pas au pouvoir divin ; Bassora : il s'y étend, Dieu s'en abstient.",
          ],
        },
      ],
    },
    {
      id: "dieu-qabih",
      titre: "Dieu et le qabīḥ : un même énoncé, deux raisons",
      blocs: [
        {
          b: "p",
          t: "Tous les théologiens musulmans s'accordent à dire que Dieu ne commet aucun qabīḥ et ne délaisse pas l'obligatoire : c'est la formule d'al-Ījī (*al-Mawāqif*, p. 328). Attribuer le qabīḥ à Dieu, dit la thèse de référence, ruinerait le cœur des arguments théologiques en mettant en cause l'idée d'un être nécessaire. Mais les écoles divergent sur le raisonnement qui mène à cette conclusion et sur la possibilité même d'appliquer le qubḥ à Dieu.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Formule ashʿarite", t: "Rien de qabīḥ ne vient de Lui, et rien ne Lui est obligatoire : (i) Dieu ne fait pas le qabīḥ ; (ii) rien n'est *wājib* pour Dieu." },
            { titre: "Formule muʿtazilite", t: "Il délaisse le qabīḥ et accomplit l'obligatoire : (i) Dieu laisse le qabīḥ ; (ii) Dieu fait le wājib." },
          ],
        },
        {
          b: "p",
          t: "En surface, tout le monde dit « Dieu ne fait pas le mal ». Les raisons sont opposées, et les enjeux aussi : pour les muʿtazilites, le qabīḥ est applicable *en droit* à Dieu, qui s'en abstient ; pour les ashʿarites, il ne l'est pas.",
        },
        { b: "h", t: "La raison ashʿarite : perfection et inconcevabilité" },
        {
          b: "p",
          t: "Premier argument, tiré de la définition de l'être nécessaire (voir Rāzī, *al-Maṭālib al-ʿāliya*, t. 2) : le nécessaire possède toutes les perfections et est exempt de défaut et de besoin. Or le qabīḥ suppose un défaut ou un besoin chez l'agent.",
        },
        {
          b: "argument",
          premisses: ["q → r", "p → ¬r", "p"],
          conclusion: "¬q",
          legende: "$p$ : Dieu est l'être nécessaire, parfait, sans défaut ni besoin ; $q$ : Dieu fait un qabīḥ ; $r$ : l'agent qui fait un qabīḥ a un défaut ou un besoin. L'argument est valide. L'objection, relevée ailleurs par al-Ījī, porte sur la première prémisse : dire que le qabīḥ est un défaut, c'est le juger rationnellement, ce que les ashʿarites refusent.",
        },
        {
          b: "p",
          t: "Aussi al-Ījī retient-il une autre raison, plus radicale. Al-Jurjānī, son commentateur, lit « rien de qabīḥ ne vient de Lui » comme une négation de la **possibilité** : faire le qabīḥ n'est pas même envisageable à l'égard de Dieu, de même pour délaisser l'obligatoire. Autrement dit, le concept de qubḥ ne s'applique pas ; ce n'est pas seulement un acte qui ne se produit pas.",
        },
        {
          b: "def",
          titre: "non-effectivité et inapplicabilité",
          t: "**Non-effectivité** : « Dieu ne fait pas X » est vrai, mais Dieu pourrait X. **Inapplicabilité** : le prédicat « qabīḥ » n'a pas de prise sur les actes de Dieu ; la possibilité de X est alors écartée avec son effectivité. Les muʿtazilites de Bassora prennent la première lecture, les ashʿarites la seconde.",
        },
        { b: "h", t: "Sujet vide ou prédicat nié : l'explication d'al-Kirmānī" },
        {
          b: "p",
          t: "Al-Kirmānī (m. 786/1384), élève direct d'al-Ījī, explique l'écart. Soit la phrase « le qabīḥ n'est pas fait par Dieu ». Pour les ashʿarites, elle est vraie **par la non-existence du sujet** : le qabīḥ, quand il s'agit d'actes divins, ne désigne rien ; le concept n'a pas d'application, et la possibilité est écartée avec lui. Pour les muʿtazilites, elle est vraie **par la négation du prédicat** : c'est la phrase « Dieu fait des actes qabīḥ » qu'on nie. Ce prédicat reste possible : Dieu pourrait, mais ne le fait pas, pour des raisons que l'on dira.",
        },
        {
          b: "ex",
          titre: "Deux phrases vraies, deux manières de l'être",
          t: "« Nul cercle carré n'est dessiné sur ce tableau » est vraie parce qu'il n'y a pas de cercle carré, et ne peut pas y en avoir : le sujet est vide par nature. « Nul éléphant n'est dans cette salle » est vraie aussi, mais un éléphant pourrait y entrer : c'est le prédicat qui est nié d'un sujet possible. La première phrase ressemble à la lecture ashʿarite, la seconde à celle de Bassora.",
        },
        {
          b: "rem",
          titre: "Corriger un rapprochement trop rapide",
          t: "On rapproche parfois la lecture ashʿarite de l'énoncé « le roi de France actuel n'est pas chauve ». Le rapprochement est trompeur : cette phrase illustre l'échec d'une présupposition (elle est fausse selon Russell, sans valeur de vérité selon Strawson), non une vérité par vacuité ; voir « Les présupposés d'existence » et « Les descriptions définies » (logique « Logique libre »). La logique arabe classique a, elle, la distinction exacte : la négative simple (*sāliba*) reste vraie d'un sujet qui n'existe pas, alors que l'affirmative à terme négatif (*maʿdūla*) en suppose l'existence ; voir le chapitre « Les propositions » (logique « La logique arabe classique (manṭiq) »). C'est un rapprochement de lecteur : le texte d'al-Kirmānī, tel que le rapporte la thèse, ne le fait pas. La modalité en jeu (impossible contre simplement non réalisé) relève de « Nécessaire, possible, contingent » (logique modale).",
        },
        { b: "h", t: "La raison muʿtazilite : justice, sagesse et principes" },
        {
          b: "p",
          t: "Pour les muʿtazilites, attribuer le qabīḥ à Dieu contredit la **justice** (*ʿadl*), deuxième de leurs cinq principes (*uṣūl*). Le Qāḍī ʿAbd al-Jabbār précise que la justice divine porte sur ce qui est permis ou non à Dieu (*Sharḥ al-uṣūl al-khamsa*, p. 301).",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Tawḥīd", t: "L'unicité de Dieu." },
            { titre: "2. ʿAdl", t: "La justice : Dieu ne fait pas le mal et fait le meilleur. C'est elle qui engage la morale des actes divins." },
            { titre: "3. Al-waʿd wa-l-waʿīd", t: "La promesse et la menace." },
            { titre: "4. Al-manzila bayna l-manzilatayn", t: "La position intermédiaire (statut du grand pécheur)." },
            { titre: "5. Al-amr bi-l-maʿrūf wa-l-nahy ʿan al-munkar", t: "Ordonner le bien, interdire le blâmable." },
          ],
        },
        {
          b: "p",
          t: "Dire « Dieu est juste et sage », selon le Qāḍī, c'est dire qu'Il ne fait ni ne choisit le qabīḥ et qu'Il s'acquitte de ce qui Lui incombe : tous ses actes sont ḥasan. Le qabīḥ s'applique donc *en droit* aux actes divins, ce qui est précisément ce que nient les ashʿarites. Pourquoi, alors, Dieu ne le choisit-Il pas ? Le Qāḍī répond par deux attributs : l'omniscience et l'autosuffisance (*ghinā*).",
        },
        {
          b: "argument",
          premisses: ["p", "q", "r", "(p ∧ q ∧ r) → ¬s"],
          conclusion: "¬s",
          legende: "$p$ : Dieu sait que l'acte x est qabīḥ ; $q$ : Dieu n'a pas besoin de x ; $r$ : Dieu sait qu'Il n'en a pas besoin ; $s$ : Dieu choisit x. La dernière prémisse est la loi générale : qui sait le qubḥ d'un acte, n'en a pas besoin et le sait, ne le choisit pas. L'argument est valide ; la discussion porte sur cette loi générale et sur son extension à Dieu.",
        },
        {
          b: "p",
          t: "Il ne suffit pas de savoir que l'acte est qabīḥ : les hommes mentent en connaissance de cause, par besoin. C'est la conjonction du savoir et de l'absence de besoin qui rend l'abstention nécessaire. Le Qāḍī fonde la loi générale sur une **connaissance nécessaire** que chacun a de lui-même, et transporte la conclusion de l'agent observé (*shāhid*) à l'agent invisible (*ghāʾib*). Al-Ījī la refuse pour deux raisons : il n'admet pas que la connaissance éthique soit intuitive, et il nie que les concepts de ḥusn et de qubḥ des actes humains valent pour ceux de Dieu. Le même schéma, appliqué au mensonge, est examiné plus loin.",
        },
        { b: "h", t: "Al-Abharī : le qabīḥ est ce que la Loi interdit" },
        {
          b: "p",
          t: "Sayf al-Dīn al-Abharī, autre commentateur d'al-Ījī, donne un argument de **définition**. Selon la définition légale, le qabīḥ est ce que la Loi interdit ; elle interdit à des sujets chargés d'obligations (*mukallafūn*) ; Dieu n'en fait pas partie. Voir « Ḥusn et qubḥ : définitions et trois sens ».",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "¬r"],
          conclusion: "¬p",
          legende: "$p$ : un acte de Dieu est qabīḥ ; $q$ : cet acte est interdit par la Loi ; $r$ : Dieu est un *mukallaf*, un sujet visé par la Loi. L'argument est valide, mais il vaut ce que vaut la définition : si l'on refuse d'identifier le qabīḥ à l'interdit légal, il tombe. C'est le cas des muʿtazilites. La logique des interdictions est dans le chapitre « Les cinq qualifications » (logique déontique).",
        },
        {
          b: "retenir",
          t: [
            "Accord : Dieu ne fait pas le qabīḥ et ne délaisse pas l'obligatoire. Désaccord : pourquoi.",
            "Ashʿarites : le qabīḥ ne s'applique pas aux actes divins (sujet vide, inconcevable) ; arguments de la perfection et de la définition légale (al-Abharī).",
            "Muʿtazilites : le qabīḥ s'applique en droit ; Dieu s'en abstient par justice et sagesse, par savoir et autosuffisance (le Qāḍī).",
            "Sujet vide (ashʿarites) contre prédicat nié (muʿtazilites) : distinction d'al-Kirmānī.",
          ],
        },
      ],
    },
    {
      id: "pas-obligation",
      titre: "Pas d'obligation sur Dieu (ashʿarites)",
      blocs: [
        {
          b: "p",
          t: "Qu'est-ce qu'être obligatoire (*wājib*) ? Pour al-Ījī, la définition compte, car tout dépend d'elle. Dans son commentaire du *Mukhtaṣar* d'Ibn al-Ḥājib, il définit le *wujūb* comme une exigence d'agir (non de s'abstenir : l'abstention relève de l'interdiction) dont la non-exécution durant tout le temps imparti entraîne une peine. Le genre supérieur est la **demande** (*ṭalab*) : le wujūb est une demande de faire, sous menace de sanction.",
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "$p$ : quelque chose est obligatoire pour Dieu ; $q$ : Dieu a au-dessus de Lui un demandeur qui exige. Première prémisse : obligation implique demande, et demande implique un demandeur supérieur au demandé. Seconde : Dieu est le seul tout-puissant et n'a pas de supérieur. Conclusion : rien n'est obligatoire pour Dieu. L'argument est valide ; sa force dépend de la définition de wujūb.",
        },
        {
          b: "p",
          t: "Al-Abharī le dit autrement : l'obligation est un jugement (*ḥukm*) tiré de la Loi ; personne n'établit de règles pour le Législateur. Al-Jurjānī, on l'a vu, applique la même idée au qabīḥ. Le concept d'obligation, comme celui de qubḥ, n'est pas conçu à l'égard de Dieu. Voir le même thème dans « Al-Ījī : la raison ne fonde pas la valeur » et la lecture légale de « Ḥusn et qubḥ : définitions et trois sens ».",
        },
        {
          b: "ex",
          titre: "« Il n'est pas interrogé sur ce qu'Il fait »",
          t: [
            "لَا يُسْـَٔلُ عَمَّا يَفْعَلُ وَهُمْ يُسْـَٔلُونَ (sourate al-Anbiyāʾ, 21:23)",
            "Traduction : « Il n'est pas interrogé sur ce qu'Il fait, alors qu'eux seront interrogés. »",
          ],
        },
        {
          b: "p",
          t: "Ce verset est le texte que les ashʿarites invoquent volontiers : l'asymétrie entre ce que Dieu fait et ce que les créatures répondent, qui est celle de l'obligation. Cet appui scripturaire n'est pas, dans la thèse, l'argument d'al-Ījī, qui est un argument de définition ; mais la lecture ashʿarite le suit.",
        },
        { b: "h", t: "L'argument d'al-Juwaynī rapporté par Hourani" },
        {
          b: "p",
          t: "George Hourani, dans *Reason and Tradition in Islamic Ethics* (Cambridge, 1985), rapporte un court argument d'al-Juwaynī (m. 478/1085) contre la thèse muʿtazilite selon laquelle Dieu a des obligations envers les hommes. La thèse de référence n'en donne pas le texte ; il se reconstruit sur le schéma ashʿarite général comme un **dilemme sur le sens de « obligatoire »**. Pour la lettre, il faut consulter l'*Irshād* d'al-Juwaynī.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dire qu'un acte est obligatoire pour Dieu, c'est (a) qu'un supérieur Le charge d'agir ; ou (b) que s'abstenir Lui causerait un dommage ; ou (c) que s'abstenir Lui vaudrait un blâme mérité.",
            "(a) est impossible : Dieu n'a pas de supérieur.",
            "(b) est impossible : Dieu est exempt de besoin et ne peut être atteint par rien.",
            "(c) suppose qu'il existe un mérite objectif du blâme indépendant de la Loi, c'est-à-dire la thèse même qui est en discussion et que les ashʿarites refusent.",
            "Donc aucun sens de « obligatoire » n'est applicable à Dieu sans pétition de principe : rien n'est obligatoire pour Dieu.",
          ],
        },
        {
          b: "piege",
          titre: "Une reconstruction n'est pas le texte",
          t: "Ce dilemme est la forme que prend l'argument une fois qu'on le fait entrer dans le cadre d'al-Ījī ; il n'est pas cité d'al-Juwaynī. Retiens la leçon de méthode : chaque sens de « obligatoire » doit être testé, et le sens muʿtazilite (c) est le seul qui ne soit pas écarté d'emblée. C'est pourquoi tout se joue sur la définition par le mérite de la louange et du blâme.",
        },
        { b: "h", t: "La difficulté : une définition positiviste" },
        {
          b: "p",
          t: "L'objection muʿtazilite est la suivante. Il existe des devoirs « objectifs », que nul supérieur n'a prononcés (rendre justice, remercier un bienfaiteur), et qui obligent même Dieu. L'argument d'al-Ījī suppose que « obligatoire » signifie « demandé par un supérieur » ; c'est une définition **positiviste**, que les muʿtazilites contestent, et qui est le fond du débat. Réponse possible des ashʿarites : un devoir que personne ne prescrit n'est un devoir que par métaphore.",
        },
        {
          b: "rem",
          titre: "Obligation et nécessité ne sont pas la même chose",
          t: "Dire que Dieu est *wājib al-wujūd* (nécessaire en son existence) n'est pas dire qu'Il a des obligations. Le *wājib* de la métaphysique est une modalité (voir « Nécessaire, possible, cause et Dieu comme Être nécessaire », domaine « Métaphysique ») ; celui de la morale est une qualification de l'acte (voir « Les cinq qualifications » et « Obligation, permission, interdiction », logique déontique). Rāzī a lui-même proposé un sens prudentiel de wājib, que Dieu ne Se doit pas : voir « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa ».",
        },
        {
          b: "histoire",
          titre: "Kant : pas d'impératif pour une volonté sainte",
          t: "On retrouve l'intuition ashʿarite dans la philosophie morale moderne : pour Kant (*Fondation de la métaphysique des mœurs*, 1785, section 2), les impératifs ne valent que pour des volontés imparfaites, que le devoir contraint ; une volonté parfaitement bonne, la volonté divine, n'a pas d'impératif, car elle accorde déjà par nature ses vouloirs à la loi. La comparaison n'est qu'un parallèle : chez Kant, le devoir reste un fait de raison qui commande aux êtres finis, alors que chez al-Ījī c'est l'absence d'un supérieur qui l'exclut.",
        },
        {
          b: "p",
          t: "Pour l'obligatoire comme pour le qabīḥ, l'énoncé « Dieu ne délaisse pas l'obligatoire » est donc commun aux deux écoles, mais pour des raisons opposées : Dieu s'acquitte de ses devoirs (muʿtazilites), ou il n'y a pas de devoir pour Lui (ashʿarites).",
        },
        {
          b: "retenir",
          t: [
            "Wujūb chez al-Ījī : un type de demande, de faire, avec sanction ; la demande suppose un supérieur ; Dieu n'en a pas ; donc rien n'est obligatoire pour Dieu.",
            "Al-Abharī : l'obligation est un jugement tiré de la Loi ; nul ne légifère pour le Législateur.",
            "Al-Juwaynī (selon Hourani) : dilemme sur le sens de wājib, reconstruit ici sur le schéma ashʿarite.",
            "L'argument suppose la définition de wujūb comme demande d'un supérieur : c'est le point que contestent les muʿtazilites.",
          ],
        },
      ],
    },
    {
      id: "obligations-mutazilites",
      titre: "Obligations de Dieu (muʿtazilites)",
      blocs: [
        {
          b: "p",
          t: "La thèse muʿtazilite est que le *wujūb* a une **réalité objective unique**, la même pour l'homme et pour Dieu, que l'intellect discerne. Le Qāḍī ʿAbd al-Jabbār (*al-Mughnī*, t. 6, p. 43) le définit à partir de la louange et du blâme : est obligatoire l'acte dont l'accomplissement donne droit à la louange et dont l'omission mérite le blâme, et cela est connu par nécessité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Une obligation objective", t: "L'acte obligatoire a en lui-même une force contraignante et une valeur éthique essentielle ; l'agent libre, homme ou Dieu, est tenu de l'accomplir." },
            { titre: "Deux voies pour la connaître", t: "L'intellect et la révélation. Il y a des obligations rationnelles et des obligations légales, qui renvoient toutes à l'obligation objective (*Mughnī*, t. 6, p. 47). La révélation découvre un devoir déjà fondé." },
            { titre: "Pas d'obligation initiale", t: "Au départ, rien n'est dû. Une fois que Dieu a chargé les humains d'obligations (*taklīf*), certains actes deviennent obligatoires pour Lui : sinon Il manquerait à l'obligatoire et mériterait le blâme." },
          ],
        },
        {
          b: "def",
          titre: "taklīf",
          t: "Le **taklīf** est l'imposition à un être (le *mukallaf*) d'obligations qui exigent un effort : croire, prier, s'abstenir. Les muʿtazilites en tirent des obligations pour Celui qui l'impose (voir « Obligation et pouvoir ; rétribution »).",
        },
        {
          b: "p",
          t: "Le Qāḍī donne des exemples : la **récompense** (*thawāb*), la **grâce** (*luṭf*), l'**habilitation** du responsable (*tamkīn*) et d'autres actes semblables. Si Dieu ne les accomplissait pas, Il mériterait le blâme ; Il n'y manque jamais, de sorte que tous ses actes sont ḥasan. Le luṭf est examiné dans la section suivante ; l'obligation de rétribuer, dans « Obligation et pouvoir ; rétribution » ; le meilleur (*aṣlaḥ*), dans « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) ».",
        },
        {
          b: "ex",
          titre: "Des formules du Coran qu'on rapproche de l'idée de devoir divin",
          t: [
            "كَتَبَ رَبُّكُمْ عَلَىٰ نَفْسِهِ ٱلرَّحْمَةَ (sourate al-Anʿām, 6:54)",
            "Traduction : « Votre Seigneur S'est prescrit la miséricorde. »",
            "وَكَانَ حَقًّا عَلَيْنَا نَصْرُ ٱلْمُؤْمِنِينَ (sourate al-Rūm, 30:47)",
            "Traduction : « Et il Nous incombait de secourir les croyants. »",
          ],
        },
        {
          b: "p",
          t: "Ces expressions (« Il S'est prescrit », « il Nous incombait ») ne tranchent pas à elles seules : les ashʿarites y lisent un engagement librement pris, dont la fidélité est garantie par la véracité divine, non une dette envers autrui ; les muʿtazilites y voient volontiers une confirmation de devoirs que la raison connaît déjà. C'est le désaccord de principe qui oriente la lecture, non l'inverse. Le verset sur la promesse (« Dieu ne manque pas à la promesse », sourate Āl ʿImrān, 3:9) est examiné avec la véracité divine.",
        },
        { b: "h", t: "Qu'est-ce qui est identique pour Dieu et pour l'homme ?" },
        {
          b: "p",
          t: "Al-Ṭūfī (m. 716/1316) rapporte la formule muʿtazilite : « ce qui est qabīḥ de notre part l'est de la part de Dieu, s'Il le faisait ». La thèse précise que l'identité porte sur les **valeurs fondamentales**, non sur les contenus. Le jeûne est ḥasan pour nous en tant qu'accomplissement de l'obligatoire, non en tant que jeûne ; de même, accomplir l'obligatoire est ḥasan pour Dieu. Mais ce qui est obligatoire pour Lui n'est pas ce qui l'est pour nous.",
        },
        {
          b: "rem",
          titre: "Un accord sur les concepts, un désaccord sur le fondement",
          t: "Al-Ījī admet l'existence de certains concepts (grâce, devoirs) mais rejette leur justification : pour lui la source des valeurs est le commandement divin, qui ne vise pas Dieu, donc ces valeurs ne s'appliquent pas à Lui. Les muʿtazilites tiennent à des valeurs objectives communes à Dieu et à l'homme. On retrouve ici le dilemme d'Euthyphron, présenté dans « Métaéthique, valeurs et faits » et rappelé dans « Ḥusn et qubḥ : définitions et trois sens » : les ashʿarites prennent la branche du commandement ; les muʿtazilites celle de la valeur préalable, tout en la rattachant à l'intellect que Dieu a donné.",
        },
        {
          b: "histoire",
          titre: "Hourani : un intuitionnisme avant la lettre ?",
          t: "George F. Hourani a rapproché l'éthique du Qāḍī ʿAbd al-Jabbār de l'intuitionnisme éthique britannique (Moore, Prichard, Ross) : des vérités morales objectives, connues par intuition de la raison, non réductibles à des faits ni à des attitudes (*Islamic Rationalism*, 1971 ; *Reason and Tradition in Islamic Ethics*, 1985, p. 98-107). Le rapprochement éclaire la structure, non l'identité des doctrines : le Qāḍī est un théologien qui fonde les devoirs de Dieu sur sa justice et sa sagesse. Selon la lecture qu'en propose la thèse de référence, son réalisme éthique est *théiste* ; voir « Les muʿtazilites : aspects et valeur objective ».",
        },
        {
          b: "retenir",
          t: [
            "Muʿtazilites : wājib objectif, connu par nécessité, défini par la louange de l'accomplissement et le blâme de l'omission.",
            "Aucune obligation initiale ; après le taklīf, obligations de Dieu : thawāb, luṭf, tamkīn.",
            "L'intellect et la révélation sont deux voies vers la même obligation objective ; la révélation ne la fonde pas.",
            "Ce qui est identique pour Dieu et pour l'homme, ce sont les valeurs fondamentales, non les contenus des obligations.",
            "Ashʿarites : le wājib est constitué par l'ordre, et ne s'applique pas à Dieu.",
          ],
        },
      ],
    },
    {
      id: "lutf-tawfiq",
      titre: "Grâce (luṭf) et tawfīq",
      blocs: [
        {
          b: "p",
          t: "La grâce est le meilleur banc d'essai de la thèse muʿtazilite des obligations de Dieu. Chez les ashʿarites, le même terrain est occupé par un autre mot et une autre théorie : la question « Dieu peut-Il guider ou égarer ? » trouve là sa réponse.",
        },
        {
          b: "def",
          titre: "luṭf (grâce divine)",
          t: [
            "Selon le Qāḍī ʿAbd al-Jabbār, le **luṭf** est ce par quoi le serviteur est plus proche de choisir l'obligatoire et d'omettre le qabīḥ, tout en restant libre de faire ou non l'acte. Il aide à l'obéissance, il ne la produit pas.",
            "Il se distingue du **motif** (*dāʿī*) que certains ashʿarites admettent : celui-ci nécessite l'acte, le luṭf laisse le choix. Voir « Al-Ījī : kasb, motif et responsabilité ».",
          ],
        },
        {
          b: "p",
          t: "L'argument en faveur de l'obligation est tiré du taklīf : celui qui impose une charge doit procurer les aides qui rendent l'obéissance plus aisée. Un examinateur qui exige un travail et qui prive les candidats des cours ne peut ensuite blâmer l'échec ; l'exemple est de nous, mais le schéma est celui du Qāḍī. Le luṭf est donc obligatoire pour Dieu *parce qu'*Il a imposé la charge. Les muʿtazilites ne sont pas unanimes : certains le jugent toujours obligatoire, l'école de Bassora seulement après le taklīf ; et le Qāḍī rapporte que Jaʿfar b. Ḥarb (selon Ibn al-Malāḥimī, Bishr b. al-Muʿtamir) n'admet pas qu'il soit nécessaire. Le consensus n'est donc pas total.",
        },
        {
          b: "def",
          titre: "tamkīn (habilitation)",
          t: "Le **tamkīn** consiste à mettre le responsable en mesure de choisir et d'accomplir le bien : pouvoir, instruments, savoir. Le luṭf est une aide *supplémentaire*. Les muʿtazilites rendent les deux obligatoires pour Dieu ; les ashʿarites aucun. Les preuves de l'existence du luṭf viennent surtout de la révélation (*samʿ*) ; l'obligation du tamkīn se démontre par la raison.",
        },
        { b: "h", t: "Le tawfīq et le khidhlān des ashʿarites" },
        {
          b: "p",
          t: "Al-Ījī et ses collègues ne nient pas qu'il existe des aides ; ils les nomment autrement et en nient le caractère obligatoire.",
        },
        {
          b: "cartes",
          items: [
            { titre: "tawfīq", t: "Dieu crée en l'homme le pouvoir d'obéir. Le mot se traduit par « réussite » ou « guidage » ; la thèse en garde le sens théologique." },
            { titre: "khidhlān", t: "Délaissement : Dieu crée en l'homme le pouvoir de désobéir. On rencontre aussi la graphie khizlān." },
            { titre: "Fondement", t: "Le pouvoir de l'homme comme ses actes sont créés par Dieu (voir « Al-Ījī : kasb, motif et responsabilité »). Aucun des deux n'est obligatoire : Dieu l'accorde à qui Il veut." },
          ],
        },
        {
          b: "p",
          t: "Al-Ījī ne cherche pas à prouver tawfīq et khidhlān dans ce contexte : il les traite avec la théorie du pouvoir humain. Il se contente de réfuter la nécessité de certains exemples de luṭf. Pour les deux notions et leur explication complète, la thèse renvoie à al-Juwaynī (*al-Irshād*, p. 254-255).",
        },
        { b: "h", t: "L'objection d'al-Ījī : si c'était obligatoire, on le verrait" },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "$p$ : le luṭf est obligatoire pour Dieu ; $q$ : les gouverneurs sont toujours des savants pieux (qui inciteraient à l'obéissance). Les muʿtazilites tiendraient l'existence de gouverneurs pieux pour un luṭf ; or il n'y en a pas toujours ; donc Dieu ne s'acquitterait pas de l'obligation, ce qu'aucune école n'admet. Forme : *modus tollens*, valide. Al-Ījī donne d'autres exemples de luṭf que l'adversaire reconnaît ne pas exister, et conclut que le luṭf n'est pas nécessaire.",
        },
        {
          b: "p",
          t: "L'argument est valide ; c'est la première prémisse qui est attaquée. La thèse de référence juge qu'al-Ījī commet ici l'erreur dite *a dicto simpliciter* : il applique une règle générale à un cas dont les particularités le rendent exceptionnel. Personne parmi les muʿtazilites n'a prétendu que de tels exemples précis étaient obligatoires pour Dieu ; voir « Les sophismes : les reconnaître, y répondre ». Ibn al-Malāḥimī (m. 536/1141, *al-Fāʾiq*, p. 302-304) répond que **le même acte est luṭf dans certaines circonstances et non dans d'autres** : un acte n'est pas luṭf en soi, mais en fonction de circonstances extérieures, comme la situation du responsable. L'obligation générale ne se transforme donc pas en obligation de chaque aide particulière.",
        },
        {
          b: "piege",
          titre: "De l'existence d'aides divines à l'obligation, le pas n'est pas valide",
          t: "Qu'il y ait, dans le monde, des aides à l'obéissance ne prouve pas que Dieu *devait* les accorder : l'inférence « si c'est obligatoire, Dieu le fait ; Dieu le fait ; donc c'est obligatoire » est une affirmation du conséquent. Les ashʿarites reconnaissent le fait (tawfīq) et refusent l'obligation.",
        },
        {
          b: "retenir",
          t: [
            "Luṭf : aide qui rapproche de l'obéissance sans la nécessiter ; obligatoire pour Dieu (muʿtazilites) car Il a imposé le taklīf.",
            "Tamkīn : habilitation, prouvée par la raison ; luṭf : aide supplémentaire, attestée surtout par la révélation.",
            "Ashʿarites : tawfīq (pouvoir d'obéir créé par Dieu) et khidhlān (pouvoir de désobéir) ; ni l'un ni l'autre n'est obligatoire.",
            "Al-Ījī : modus tollens avec les gouverneurs pieux ; réponse d'Ibn al-Malāḥimī : un acte n'est luṭf que relativement aux circonstances.",
          ],
        },
      ],
    },
    {
      id: "mensonge",
      titre: "Mensonge divin : possibilité et impossibilité",
      blocs: [
        {
          b: "p",
          t: "Le mensonge est le cas d'école de toute l'éthique des actes divins : si Dieu pouvait mentir, que vaudraient ses promesses, ses menaces, sa révélation ? Il faut pourtant bien distinguer deux questions.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Effectivité", t: "Dieu ment-Il ? Non : tous les courants de théologiens le nient." },
            { titre: "Possibilité", t: "Dieu pourrait-Il mentir ? Les muʿtazilites de Bassora : oui en puissance, jamais en acte. Les ashʿarites : le mensonge est impossible (*mumtaniʿ*)." },
          ],
        },
        {
          b: "piege",
          titre: "« Unanimement impossible » : une formule inexacte",
          t: "Al-Ījī écrit que le mensonge est unanimement impossible pour Dieu (*al-Mawāqif*, p. 295). La thèse de référence relève que cette unanimité ne peut pas être acceptée : le consensus porte seulement sur la **non-effectivité**. Les muʿtazilites de Bassora tiennent le mensonge pour qabīḥ et possible en droit pour un agent nécessaire comme pour un agent contingent ; l'agent nécessaire ne le choisit pas, pour une raison que l'on verra.",
        },
        { b: "h", t: "Vrai et faux : quelques mots du kalām" },
        {
          b: "p",
          t: "Al-Taftāzānī (m. vers 792/1390) distingue le **ḥaqq** (le vrai au sens large : propositions, croyances, religions, écoles) du **ṣidq** (le vrai des seules propositions) ; l'opposé de ce dernier est le **kadhib**, le mensonge ou le faux. Vérité et fausseté ne s'appliquent qu'aux **rapports** (*akhbār*), c'est-à-dire aux propositions (*qaḍiyya*). Selon la thèse, ashʿarites et muʿtazilites partagent, en gros, la conception du vrai comme correspondance au réel ; pour les trois définitions de ṣidq (réel, croyance du locuteur, les deux), voir le chapitre « Sens, référence, vérité et signification » (domaine « Philosophie du langage »).",
        },
        {
          b: "p",
          t: "Certains rapports sont **nécessairement vrais** : l'esprit ne peut supposer leur fausseté. Il y en a deux sortes : le rapport transmis par tant de voies qu'on ne peut le supposer faux (*mutawātir* : l'existence de la Chine ou de La Mecque), et le rapport de celui qui revendique la prophétie, fondé sur un miracle. Al-Ījī ne les met pas dans la même classe : la vérité du premier est intrinsèque au rapport, celle du second dépend d'autre chose, le miracle (voir le chapitre « Témoignage, miracle et preuves de la prophétie en islam », domaine « Théorie de la connaissance »).",
        },
        {
          b: "p",
          t: "Reste ce que « Dieu dit vrai » veut dire, qui dépend de la doctrine de la parole. Les muʿtazilites nient l'attribut de parole : Dieu est « parlant » en *créant* la parole, de même genre que la nôtre (lettres et sons, accident créé dans des corps) ; le Coran est une parole créée. Les ashʿarites tiennent que la parole est un attribut éternel, la parole intérieure (*kalām nafsī*), distincte des énoncés. La sémantique de la véracité de la parole divine est traitée dans « Sens, référence, vérité et signification », section « Noms divins et véracité de la parole divine ». Ce chapitre ne garde que le versant éthique.",
        },
        { b: "h", t: "Deux raisons muʿtazilites de l'impossibilité" },
        {
          b: "p",
          t: "Selon al-Ījī, les muʿtazilites tiennent le mensonge pour inconcevable à l'égard de Dieu pour deux raisons.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le mensonge est qabīḥ, et Dieu ne fait pas le qabīḥ.",
            "Le mensonge contredit la doctrine du **plus salutaire** (*al-aṣlaḥ*) : il nuit à l'intérêt des responsables en détruisant leur confiance dans les promesses et les menaces ; or Dieu doit faire pour l'homme ce qui lui est le plus salutaire.",
          ],
        },
        {
          b: "p",
          t: "Al-Ījī écarte la première : elle repose sur le jugement rationnel de ḥusn et de qubḥ, qu'il a déjà réfuté (voir « Al-Ījī : la raison ne fonde pas la valeur »). La seconde dépend de la doctrine de l'aṣlaḥ, que le chapitre « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) » examine.",
        },
        { b: "h", t: "Le Qāḍī : une seule concession ouvrirait la porte à toutes" },
        {
          b: "p",
          t: "Voici l'argument général du Qāḍī. Tous les actes qabīḥ, à l'égard de Dieu, sont de la même catégorie : en admettre un seul rendrait possibles les autres, dont le mensonge et l'injustice, et nous laisserait dans l'**incertitude** sur ses commandements, ses interdictions, ses promesses et ses menaces (*Sharḥ al-uṣūl al-khamsa*, p. 318).",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "¬r"],
          conclusion: "¬p",
          legende: "$p$ : Dieu accomplit un qabīḥ ; $q$ : Dieu peut alors accomplir d'autres qabīḥ, dont le mensonge et l'injustice ; $r$ : nous sommes dans l'incertitude sur ses commandements, interdictions, promesses et menaces. La dernière prémisse dit qu'une telle incertitude n'est pas acceptable, puisque la révélation oblige. L'argument est valide ; une discussion peut porter sur le passage de p à q (tous les qabīḥ sont-ils de même catégorie ?).",
        },
        {
          b: "rem",
          titre: "L'enjeu apparaît ici",
          t: "On touche ici ce qui fait la gravité du sujet : la **confiance dans la révélation** dépend de la véracité de Dieu. Le Qāḍī la garantit par la justice et la sagesse, que la raison connaît. Les ashʿarites devront la garantir sans recourir à un qubḥ rationnel du mensonge. C'est l'objet des deux sections suivantes.",
        },
        {
          b: "retenir",
          t: [
            "Non-effectivité : unanime. Possibilité : disputée (Bassora : en puissance ; ashʿarites : impossible, *mumtaniʿ*).",
            "Vérité (ṣidq) et mensonge (kadhib) s'appliquent aux rapports ; ashʿarites et muʿtazilites partagent la correspondance au réel.",
            "Muʿtazilites : le mensonge est qabīḥ et contredit l'aṣlaḥ ; admettre un qabīḥ divin ruinerait la confiance dans les promesses et menaces.",
          ],
        },
      ],
    },
    {
      id: "dirham",
      titre: "Argument du dirham et analogie shāhid/ghāʾib",
      blocs: [
        {
          b: "p",
          t: "L'argument qui représente le mieux la méthode muʿtazilite est celui que le Qāḍī ʿAbd al-Jabbār formule dans le *Sharḥ al-uṣūl al-khamsa* (p. 302-303). Un homme a le choix entre dire vrai et mentir ; le bénéfice est le même des deux côtés : on lui promet un dirham s'il ment et un dirham s'il dit vrai. Il sait que le mensonge est qabīḥ, il n'a pas besoin de mentir et il sait que cela ne sert à rien. Alors il ne choisira jamais de mentir. La raison exacte qui l'en détourne vaut pour l'Éternel : donc Dieu ne choisira jamais de mentir.",
        },
        {
          b: "argument",
          premisses: ["(p ∧ q) → ¬r", "p ∧ q"],
          conclusion: "¬r",
          legende: "$p$ : l'agent connaît le qubḥ du mensonge ; $q$ : il n'en a pas besoin, sait qu'il n'en a pas besoin, et le bénéfice est égal ; $r$ : il choisit de mentir. Première prémisse : la loi générale (connaissance immédiate, dit le Qāḍī). Seconde : Dieu remplit ces deux conditions (omniscience, autosuffisance). Conclusion : Dieu ne ment pas. Sous cette forme, le raisonnement est une instanciation d'une loi générale.",
        },
        {
          b: "def",
          titre: "ʿilla ʿaqliyya (cause rationnelle)",
          t: "Pour le Qāḍī, ce qui détourne l'homme du mensonge est une **cause rationnelle** qui entraîne son effet dans tout monde possible, pour tout agent, éternel ou contingent. Il y a donc *identité de cause* entre l'homme et Dieu, donc identité d'effet. C'est la clé du passage du *shāhid* (l'agent observé) au *ghāʾib* (l'agent invisible) ; voir « Induction, analogie, absurde » (logique « La logique arabe classique (manṭiq) »), section sur l'analogie du visible à l'invisible, et « Les schémas d'argumentation, un par un ».",
        },
        {
          b: "rem",
          titre: "À quoi sert l'argument ?",
          t: "Il vise à montrer que la vérité (*ṣidq*) et le mensonge (*kadhib*) ont une **valeur éthique intrinsèque**, que la raison connaît : si l'agent s'abstient *uniquement* parce qu'il sait le mensonge qabīḥ (tout le reste étant égal), alors le qubḥ est une propriété objective de l'acte. C'est la raison pour laquelle al-Ījī le conteste en détail.",
        },
        { b: "h", t: "Trois réponses d'al-Ījī" },
        {
          b: "cartes",
          items: [
            {
              titre: "1. Refuser la prémisse (manʿ)",
              t: "Al-Ījī refuse que la vérité et le mensonge puissent être complètement égaux : ils ont des implications (*lawāzim*) différentes. Selon la thèse, il conteste moins un fait que la concevabilité d'une égalité complète. Aucune conclusion ne se tire d'une hypothèse qu'on ne peut tenir. Voir « Débattre : l'art de la controverse » pour le manʿ.",
            },
            {
              titre: "2. Jugement potentiel et jugement actuel",
              t: "Admettons l'égalité : la prépondérance de la vérité viendra d'abord à l'esprit, mais cela ne signifie pas que l'esprit la choisira. Être enclin à juger n'est pas juger effectivement.",
            },
            {
              titre: "3. Refuser l'analogie",
              t: "Admettons tout pour l'homme (égalité, savoir du qubḥ, absence de besoin) : l'analogie du *shāhid* au *ghāʾib* n'est pas valide, car la qualification ne se transmet pas.",
            },
          ],
        },
        {
          b: "p",
          t: "La troisième réponse procède par **contre-exemple**. Un maître qui laisse son serviteur désobéir est blâmable ; on s'accorde à ce que Dieu, qui laisse ses créatures pécher, ne le soit pas. Donc une même qualification (« qabīḥ ») n'a pas la même valeur chez l'homme et chez Dieu : c'est la forme classique de l'objection par la **différence** (*farq*) : le cas de l'invisible diffère du cas visible par une propriété pertinente. Les muʿtazilites pourraient répondre par la théorie des aspects (le même acte est qabīḥ ou non selon ses aspects : voir « Les muʿtazilites : aspects et valeur objective ») que le cas du serviteur n'est pas celui de Dieu : l'aspect y est différent, donc la même cause n'est pas présente.",
        },
        { b: "h", t: "Qabīḥ rationnel, qabīḥ légal" },
        {
          b: "p",
          t: "Les ashʿarites distinguent deux sens de qabīḥ. Le **qabīḥ légal** (*sharʿī*) est ce que la Loi interdit ; il s'applique aux *mukallafūn*. Le **qabīḥ rationnel** (*ʿaqlī*) est ce qui est mauvais en soi pour la raison ; il est rejeté. Le premier ne se conçoit pas pour Dieu, selon les deux écoles : cet accord ne tranche rien. Le débat porte donc sur le second : les muʿtazilites tiennent que la cause efficace (le mensonge, l'injustice) est la même chez l'homme et chez Dieu, donc l'effet (le qubḥ) aussi.",
        },
        {
          b: "p",
          t: "Rāzī (*al-Maṭālib al-ʿāliya*, t. 3) rapporte que, selon les muʿtazilites, la connaissance de cette analogie est **nécessaire**, et qu'elle est même plus évidente pour Dieu que pour l'homme. L'argument est un *a fortiori* (voir « Induction, analogie, absurde », section sur le raisonnement a fortiori) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'homme peut mentir ou être injuste par ignorance ou par besoin ; l'un et l'autre peuvent, sous certains aspects, lui servir d'excuse.",
            "Dieu est bien au-dessus (*munazzah*) de l'ignorance, de l'incapacité et du besoin ; aucune excuse ne peut donc atténuer le qubḥ pour Lui.",
            "Donc le qubḥ du mensonge et de l'injustice est plus évident à l'égard de Dieu qu'à l'égard du serviteur.",
          ],
        },
        {
          b: "p",
          t: "Un défenseur d'al-Ījī dirait que cet argument a besoin de ce qu'il refuse : un étalon rationnel de qubḥ dont les excuses seraient les circonstances atténuantes. Les excuses ne sont pertinentes que si le mensonge a déjà une valeur mauvaise indépendamment du commandement ; c'est le point en litige.",
        },
        {
          b: "retenir",
          t: [
            "Dirham : à bénéfice égal, un agent qui connaît le qubḥ du mensonge, n'en a pas besoin et le sait, ne ment pas ; la cause rationnelle vaut aussi pour Dieu.",
            "Fonction : prouver que le qubḥ du mensonge est objectif et connu de la raison.",
            "Trois réponses d'al-Ījī : manʿ de l'égalité, jugement potentiel et actuel, refus de l'analogie shāhid/ghāʾib (contre-exemple du serviteur laissé libre de pécher).",
            "Qabīḥ sharʿī (accord des écoles : ne s'applique pas à Dieu) et qabīḥ ʿaqlī (point du litige). Rāzī : a fortiori de l'excuse.",
          ],
        },
      ],
    },
    {
      id: "revelation",
      titre: "La preuve d'al-Ījī, le miracle et la confiance en la révélation",
      blocs: [
        {
          b: "p",
          t: "Si, pour al-Ījī, aucun acte de Dieu n'est qabīḥ et si le qubḥ rationnel du mensonge est rejeté, qu'est-ce qui garantit que Dieu ne ment pas ? Il donne trois arguments ; il n'en retient qu'un comme preuve principale. Les trois sont présentés en bref dans « Sens, référence, vérité et signification » ; on reprend ici la structure de chacun et les objections.",
        },
        { b: "h", t: "Premier argument : le mensonge est un défaut" },
        {
          b: "liste",
          num: true,
          items: [
            "Le mensonge est un défaut (*naqṣ*).",
            "Le défaut est impossible pour Dieu.",
            "Donc le mensonge est impossible pour Dieu.",
          ],
        },
        {
          b: "p",
          t: "Al-Ījī le juge déficient : dire que le mensonge est un défaut revient à qualifier l'acte rationnellement, ce que les ashʿarites rejettent. L'argument ne vise du reste que la parole créée, non la parole éternelle.",
        },
        { b: "h", t: "Deuxième argument : la parole éternelle" },
        {
          b: "liste",
          num: true,
          items: [
            "Si le mensonge était un attribut de la parole de Dieu, il serait éternel, car aucun événement ne naît dans l'essence divine.",
            "Ce qui est éternel ne cesse pas, et deux opposés ne coexistent pas : dire vrai Lui serait donc impossible.",
            "Or nous savons par nécessité qu'il est possible de rapporter ce que l'on sait.",
            "Donc le mensonge n'est pas un attribut de Dieu ; sa parole intérieure (*kalām nafsī*) est vraie.",
          ],
        },
        {
          b: "p",
          t: "Al-Fanārī a retourné l'argument : par la même méthode, la véracité éternelle exclurait le fait de parler contre la réalité, que nous savons nécessairement possible. Réponse rapportée par la thèse : cette connaissance nécessaire porte sur le mensonge **verbal** (*lafẓī*) ; on peut dire des mots contraires à ce qu'on sait, mais non avoir une parole **intérieure** contraire à sa connaissance. D'où une lecture légèrement différente de celle du chapitre de philosophie du langage, qui fait passer la preuve par la conformité de la parole à la science : les deux lectures concluent de même, par un chemin que les textes eux-mêmes rapportent différemment. Le deuxième argument ne va pas sans objections non plus ; al-Ījī ne l'adopte pas comme preuve ultime.",
        },
        { b: "h", t: "Troisième argument : le rapport du prophète" },
        {
          b: "p",
          t: "Pour établir que le mensonge est impossible à Dieu, al-Ījī dit dépendre du rapport du prophète (*khabar al-rasūl*), qui affirme la véracité de la parole divine, véracité connue intuitivement dans la religion (*al-Mawāqif*, p. 296). La preuve vaut aussi bien pour la parole verbale que pour la parole intérieure, observe al-Jurjānī. Mais elle a l'air circulaire :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La vérité de la parole divine dépend des rapports du prophète.",
            "La véracité du prophète et de tous ses rapports exige une attestation divine.",
            "L'attestation divine est une parole divine qui démontre la véracité de celui qui revendique la prophétie.",
            "Donc la circularité est inévitable : on prouve la véracité de la parole de Dieu par une parole de Dieu.",
          ],
        },
        {
          b: "p",
          t: "Al-Ījī modifie la troisième prémisse : l'attestation divine, c'est le **miracle**, et le miracle appartient aux **actions** divines, non aux mots. Une action n'est pas un énoncé qui puisse être vrai ou faux : il n'y a pas de cercle. Les deux écoles s'accordent d'ailleurs à voir dans le miracle une action. Les muʿtazilites l'appuient sur la justice et la sagesse divines ; les ashʿarites le relient à la parole : le miracle remplace l'affirmation. Al-Ījī donne l'image d'un homme qui se dit l'envoyé du roi devant la foule, puis demande au roi, s'il dit vrai, de changer son habitude en quittant sa place : l'action du roi tient lieu d'une affirmation claire.",
        },
        { b: "h", t: "L'objection grave : le miracle pour un imposteur" },
        {
          b: "p",
          t: "Le miracle étant une action, tout se passe comme si l'on avait déplacé le problème. Pour les muʿtazilites, créer un miracle pour un faux prophète est qabīḥ (tromperie) et Dieu ne le fait pas. Pour al-Ījī, rien de ce que Dieu fait n'est qabīḥ : créer un miracle pour un imposteur ne l'est donc pas non plus ; pourtant il soutient que Dieu ne le fait pas. Si le qabīḥ ne protège pas, qu'est-ce qui garantit que Dieu n'appuiera pas un imposteur, ou qu'Il ne mentira pas ? La réponse tient à la **nature de la dénotation** du miracle à la véracité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dénotation nécessaire (muʿtazilites)", t: "Créer un miracle pour un faux prophète n'excède pas le pouvoir de Dieu, mais contredit sa sagesse : il impliquerait la véracité de l'imposteur et tromperait les gens, ce qui est qabīḥ." },
            { titre: "Dénotation nécessaire (al-Ashʿarī, selon al-Ījī)", t: "Le miracle est une cause à effet unique, la vérité : le séparer d'elle serait une absurdité (renversement des réalités, séparation entre cause et effet). La thèse note que cette attribution ne se trouve pas dans les livres d'al-Ashʿarī dont on dispose, et que les grands ashʿarites ne l'ont pas suivie." },
            { titre: "Dénotation habituelle (al-Ījī, après al-Bāqillānī et al-Juwaynī)", t: "Créer un miracle pour un faux prophète est rationnellement possible, car cela relève des contingents, sur lesquels le pouvoir de Dieu est global ; mais l'habitude (*ʿāda*) l'empêche, et l'on obtient une connaissance certaine de la véracité du prophète." },
          ],
        },
        {
          b: "p",
          t: "La clé est la différence entre le **rationnellement possible** et l'**habituellement possible**. Rāzī le dit par un exemple : on peut tenir pour possible qu'un homme existe sans parents, mais quand on voit quelqu'un, on sait par nécessité qu'il a des parents. Al-Ījī prend l'exemple d'un homme qui, se disant prophète, fait tenir une montagne au-dessus des têtes en disant qu'elle s'éloignera si l'on croit et qu'elle tombera si l'on nie : si la montagne obéit à chacune de leurs dispositions, on sait nécessairement qu'il dit vrai. Pour le détail des conditions du miracle et du rapport véridique, voir « Témoignage, miracle et preuves de la prophétie en islam » ; pour l'habitude et l'ordre naturel, « Causalité naturelle et divine, occasionnalisme ».",
        },
        { b: "h", t: "Ce que le débat apporte à la confiance en la révélation" },
        {
          b: "p",
          t: "Les deux écoles s'accordent sur le résultat : Dieu dit vrai, sa promesse sera tenue. Le Coran en fait le fondement de la foi.",
        },
        {
          b: "ex",
          titre: "La promesse et la parole de Dieu",
          t: [
            "رَبَّنَآ إِنَّكَ جَامِعُ ٱلنَّاسِ لِيَوْمٍ لَّا رَيْبَ فِيهِ إِنَّ ٱللَّهَ لَا يُخْلِفُ ٱلْمِيعَادَ (sourate Āl ʿImrān, 3:9)",
            "Traduction : « Notre Seigneur, Tu es Celui qui rassemblera les gens pour un jour sur lequel il n'y a aucun doute. Dieu ne manque pas à la promesse. »",
            "وَٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ سَنُدْخِلُهُمْ جَنَّٰتٍ تَجْرِى مِن تَحْتِهَا ٱلْأَنْهَٰرُ خَٰلِدِينَ فِيهَآ أَبَدًا وَعْدَ ٱللَّهِ حَقًّا وَمَنْ أَصْدَقُ مِنَ ٱللَّهِ قِيلًا (sourate al-Nisāʾ, 4:122)",
            "Traduction : « Quant à ceux qui ont cru et accompli les bonnes œuvres, Nous les ferons entrer dans des jardins sous lesquels coulent les ruisseaux, pour y demeurer éternellement. Promesse de Dieu, véridique. Et qui est plus véridique que Dieu en parole ? »",
          ],
        },
        {
          b: "p",
          t: "Le désaccord est sur ce qui **garantit** cette véracité, et c'est là que le débat sert la théologie. Chaque voie a un prix.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La voie muʿtazilite", t: "La véracité est assurée **avant** la révélation, par la raison : le mensonge est qabīḥ, Dieu le sait, n'en a pas besoin ; en admettre un seul rendrait tout incertain. Avantage : aucune circularité. Prix : un étalon de valeur que Dieu ne fait pas et qui Le lie ; le passage du visible à l'invisible, que les ashʿarites contestent." },
            { titre: "La voie ashʿarite", t: "La véracité est assurée par la parole éternelle liée à la science et, en dernière instance, par le rapport du prophète, attesté par le miracle, action et non parole. Avantage : la souveraineté de Dieu reste entière, aucune norme ne Le juge. Prix : le cercle apparent, écarté par la distinction parole-action, et une certitude qui repose sur la dénotation habituelle, non sur une impossibilité logique." },
          ],
        },
        {
          b: "p",
          t: "Aucune de ces voies ne caricature l'autre : les muʿtazilites ne diminuent pas Dieu en le soumettant à un devoir, ils donnent à sa fidélité une raison que tous peuvent examiner ; les ashʿarites ne rendent pas Dieu arbitraire, ils font de sa perfection et de sa parole le fondement de la confiance. Un croyant peut y trouver deux fondements complémentaires : la confiance n'est pas suspendue à un seul argument, et chaque argument sait où est sa prémisse fragile. Aux ashʿarites reste l'objection qu'ils doivent à la révélation ce qu'ils lui demandent ; aux muʿtazilites, celle de l'arbitraire de l'analogie du visible à l'invisible. Les deux se retrouvent devant le dilemme d'Euthyphron, sous une forme particulière : Dieu est véridique parce que le mensonge est mauvais, ou le mensonge est mauvais parce que Dieu l'interdit et qu'Il en est incapable ? Voir « Métaéthique, valeurs et faits ».",
        },
        {
          b: "histoire",
          titre: "Une question qui n'est pas propre à l'islam",
          t: "Descartes fait reposer la certitude des idées claires et distinctes sur la véracité d'un Dieu qui ne trompe pas (*Méditations métaphysiques*, 1641, troisième et quatrième méditations), et ses lecteurs lui ont reproché un cercle. Il soutenait aussi que les vérités éternelles dépendent de la libre volonté de Dieu (lettre à Mersenne du 15 avril 1630), position voisine du volontarisme ashʿarite. Leibniz, au contraire, refusait que la justice dépende d'un décret arbitraire de Dieu (*Méditation sur la notion commune de justice*). Ces rapprochements éclairent la structure du débat ; ils ne disent pas que les doctrines soient identiques.",
        },
        {
          b: "retenir",
          t: [
            "Al-Ījī : trois arguments contre le mensonge divin (défaut, parole éternelle, rapport du prophète) ; seul le troisième est retenu comme preuve.",
            "Circularité écartée : l'attestation divine (le miracle) est une action, non une parole susceptible de vérité ou de fausseté.",
            "Miracle pour un faux prophète : possible rationnellement, exclu par l'habitude ; muʿtazilites : exclu par la sagesse.",
            "Muʿtazilites : véracité garantie avant la révélation ; ashʿarites : par la perfection, la parole éternelle et le rapport attesté par miracle.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e01",
      niveau: 1,
      notions: ["cadre"],
      type: "qcm",
      question: "Pourquoi, selon al-Ījī, le débat sur les actes de Dieu est-il accessoire par rapport au débat sur les actes humains ?",
      options: [
        o("Parce que tout dépend du sens et de la source du ḥusn et du qubḥ, qu'il faut d'abord trancher pour l'homme.", "C'est l'ordre logique : tant que l'on ne sait pas ce que ḥusn et qubḥ veulent dire chez l'homme, on ne peut décider de leur application à Dieu.", true),
        o("Parce que Dieu n'a pas d'actes.", "Les deux écoles parlent d'actes divins : créer, rétribuer, parler."),
        o("Parce que les muʿtazilites refusent de parler de Dieu.", "Ils en parlent beaucoup : justice, sagesse, obligations divines."),
        o("Parce que le Coran ne mentionne jamais Dieu comme agent.", "Le Coran le décrit constamment comme agent ; ce n'est pas la raison de l'ordre des questions."),
      ],
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["cadre"],
      type: "vraifaux",
      affirmation: "La justice, la sagesse et la royauté (mulk) divines font partie des sous-questions de l'éthique des actes de Dieu.",
      juste: true,
      pourquoi: "Avec la possibilité de mentir, la guidance et l'égarement, et la finalité des actes, ce sont les six questions qui structurent l'éthique des actes divins.",
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["pouvoir-mal"],
      type: "qcm",
      question: "Qui affirme que Dieu ne crée pas le mal parce qu'un second pouvoir éternel en est responsable ?",
      options: [
        o("Les dualistes (thanawiyya), ici les zoroastriens selon al-Ījī.", "Ils posent deux pouvoirs éternels, l'un du bien, l'autre du mal.", true),
        o("Al-Naẓẓām.", "Il restreint le pouvoir de Dieu au ḥasan, mais ne pose aucun second pouvoir."),
        o("Al-Jubbāʾī.", "Son argument porte sur l'obstruction mutuelle des pouvoirs, non sur un second principe éternel."),
        o("Le Qāḍī ʿAbd al-Jabbār.", "Il dit que Dieu pourrait faire le qabīḥ mais ne le fait pas."),
      ],
    },
    {
      id: "e04",
      niveau: 1,
      notions: ["pouvoir-mal"],
      type: "qcm",
      question: "Qui limite le pouvoir de Dieu aux actes ḥasan parce que Dieu connaît le qubḥ du qabīḥ ?",
      options: [
        o("Al-Naẓẓām et ses partisans.", "Pour lui, le savoir de Dieu ferme son pouvoir à l'acte qabīḥ ; il n'y a pas de second pouvoir.", true),
        o("Les dualistes.", "Ils invoquent un second pouvoir éternel, ce qu'al-Naẓẓām ne fait pas."),
        o("Les muʿtazilites de Bassora.", "Ils disent que Dieu pourrait faire le qabīḥ mais ne le fait pas."),
        o("Al-Ījī.", "Il tient que Dieu crée tout, bien et mal, et refuse seulement de L'appeler mauvais."),
      ],
    },
    {
      id: "e05",
      niveau: 1,
      notions: ["nom-divin"],
      type: "vraifaux",
      affirmation: "Pour al-Ījī, Dieu est responsable du bien et du mal dans le monde, mais on ne dit pas « Dieu est mauvais ».",
      juste: true,
      pourquoi: "Créer le mal n'est pas être mauvais : un nom se dit de celui dont la qualité émane de sa nature, et les noms divins sont fixés par la révélation.",
    },
    {
      id: "e06",
      niveau: 2,
      notions: ["nom-divin"],
      type: "qcm",
      question: "Que signifie le caractère tawqīfī des noms divins ?",
      options: [
        o("On ne nomme Dieu que par les noms que la révélation a fournis.", "C'est la raison de forme qu'invoque al-Ījī : la révélation ne dit pas « mauvais ».", true),
        o("Chaque nom de Dieu a un sens identique au sens humain.", "Le tawqīf porte sur l'origine des noms, non sur l'univocité de leur sens."),
        o("Les noms de Dieu peuvent être inventés par la raison à volonté.", "C'est l'inverse : on n'en forge pas ; certains seulement admettent l'ajout d'une perfection."),
        o("Les noms de Dieu sont des attributs négatifs.", "C'est une autre question, celle des attributs ; le tawqīf concerne l'origine des noms."),
      ],
    },
    {
      id: "e07",
      niveau: 2,
      notions: ["qabih-divin"],
      type: "qcm",
      question: "Sur quoi, d'après al-Ījī, tous les musulmans s'accordent-ils ?",
      options: [
        o("Dieu ne commet aucun qabīḥ et ne délaisse pas l'obligatoire.", "C'est le point commun ; les écoles divergent sur le raisonnement et sur la possibilité d'appliquer le qubḥ à Dieu.", true),
        o("Le qubḥ est une propriété que la raison connaît avant la révélation.", "C'est la thèse muʿtazilite que les ashʿarites refusent."),
        o("Rien n'est jamais obligatoire pour Dieu.", "C'est la thèse ashʿarite ; les muʿtazilites lui reconnaissent des obligations après le taklīf."),
        o("Dieu pourrait mentir mais ne le fait pas.", "C'est la position de Bassora ; al-Ījī tient le mensonge pour impossible."),
      ],
    },
    {
      id: "e08",
      niveau: 2,
      notions: ["qabih-divin"],
      type: "qcm",
      question: "Pourquoi, selon le Qāḍī ʿAbd al-Jabbār, Dieu ne choisit-il pas le qabīḥ alors qu'Il le pourrait ?",
      options: [
        o("Il en connaît le qubḥ, n'en a pas besoin et sait qu'Il n'en a pas besoin.", "Omniscience et autosuffisance : savoir le qubḥ ne suffit pas, il faut aussi l'absence de besoin.", true),
        o("Parce que son pouvoir ne s'étend pas à lui.", "C'est la position d'al-Naẓẓām, que le Qāḍī rejette."),
        o("Parce que la Loi le lui interdit.", "Pour le Qāḍī, aucune Loi ne vise Dieu ; c'est un argument ashʿarite (al-Abharī) qui souligne l'inapplicabilité."),
        o("Parce qu'un second principe éternel l'en empêche.", "C'est la thèse des dualistes."),
      ],
    },
    {
      id: "e09",
      niveau: 2,
      notions: ["sujet-predicat"],
      type: "qcm",
      question: "Selon al-Kirmānī, « le qabīḥ n'est pas fait par Dieu » est vrai, pour les ashʿarites, parce que…",
      options: [
        o("le sujet (le qabīḥ des actes divins) est vide : le concept n'a pas d'application.", "La vérité tient à la non-existence du sujet, ce qui écarte aussi la possibilité.", true),
        o("le prédicat « faire » est nié d'un sujet possible.", "C'est la raison muʿtazilite : Dieu pourrait, mais ne le fait pas."),
        o("Dieu ne connaît pas le qabīḥ.", "Ce n'est pas l'argument ; le Qāḍī lui-même fait de la connaissance du qubḥ une raison."),
        o("la phrase n'a pas de valeur de vérité.", "Elle est vraie dans les deux lectures ; elles diffèrent par la raison de sa vérité."),
      ],
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["sujet-predicat"],
      type: "vraifaux",
      affirmation: "Pour les muʿtazilites de Bassora, dire « Dieu ne fait pas le qabīḥ » laisse intacte la possibilité que Dieu le fasse.",
      juste: true,
      pourquoi: "Ils nient le prédicat (Dieu fait des actes qabīḥ) sans nier la possibilité : Dieu le pourrait s'Il le voulait, mais Il ne le fait pas.",
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["obligation-superieur"],
      type: "qcm",
      question: "Quelle est la prémisse centrale de l'argument d'al-Ījī contre l'obligation divine ?",
      options: [
        o("L'obligation est une demande, et une demande suppose un demandeur supérieur au demandé.", "Dieu n'a pas de supérieur ; donc la demande, donc l'obligation, ne lui sont pas applicables.", true),
        o("Dieu est trop puissant pour être obligé de quoi que ce soit.", "Ce n'est pas l'argument : il porte sur la définition de wujūb comme demande."),
        o("L'obligation est connue par nécessité.", "C'est la thèse muʿtazilite, que l'argument conteste."),
        o("Le Coran interdit de dire que Dieu a des devoirs.", "L'argument est de définition ; il ne cite pas de texte."),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["obligation-superieur"],
      type: "vraifaux",
      affirmation: "Pour al-Ījī, dire que rien n'est obligatoire pour Dieu signifie que Dieu manque à ses devoirs.",
      juste: false,
      pourquoi: "Il veut dire que le concept d'obligation ne s'applique pas à Dieu. Dieu ne délaisse donc pas l'obligatoire parce qu'il n'y a pas d'obligation pour Lui.",
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["obligations-mutazilites"],
      type: "qcm",
      question: "Comment le Qāḍī ʿAbd al-Jabbār caractérise-t-il l'acte obligatoire (wājib) ?",
      options: [
        o("Son accomplissement donne droit à la louange et son omission mérite le blâme.", "Cette caractérisation, connue par nécessité, vaut pour l'homme et pour Dieu.", true),
        o("Il est ce que la Loi exige sous menace de peine.", "C'est la définition légale des ashʿarites."),
        o("Il est ce qui procure le plus de plaisir.", "C'est un critère de type prudentiel, non celui du Qāḍī."),
        o("Il est ce qu'un supérieur demande à un inférieur.", "C'est la définition positiviste que contestent les muʿtazilites."),
      ],
    },
    {
      id: "e14",
      niveau: 3,
      notions: ["pouvoir-mal"],
      type: "qcm",
      question: "Que conclut al-Jubbāʾī de l'obstruction mutuelle (tamānuʿ) ?",
      options: [
        o("Que l'acte précis du serviteur ne relève pas du pouvoir de Dieu, bien que ce pouvoir reste plus général que le sien.", "Un même objet de pouvoir ne peut dépendre de deux puissants ; l'acte précis relève du serviteur ; donc pas de Dieu.", true),
        o("Que Dieu n'a aucun pouvoir sur les actes humains.", "Il conserve un pouvoir plus général ; seul l'acte précis lui échappe."),
        o("Qu'il existe un second dieu pour les actes mauvais.", "C'est la thèse des dualistes, non celle d'al-Jubbāʾī."),
        o("Que le serviteur n'agit pas.", "C'est le contraire : il crée ses actes, d'où le fondement éthique de la justice de Dieu."),
      ],
    },
    {
      id: "e15",
      niveau: 3,
      notions: ["obligations-mutazilites"],
      type: "qcm",
      question: "Lequel de ces actes le Qāḍī cite-t-il comme obligatoire pour Dieu, une fois le taklīf imposé ?",
      options: [
        o("La récompense (thawāb), la grâce (luṭf) ou l'habilitation (tamkīn).", "Faute d'y satisfaire, Dieu mériterait le blâme ; Il n'y manque jamais.", true),
        o("Révéler à chacun la date de sa mort.", "Rien dans le texte du Qāḍī ne l'indique."),
        o("Rendre tout homme impeccable.", "Ce serait supprimer le choix qui fonde le taklīf."),
        o("Donner à chacun la même richesse.", "Ce n'est pas un exemple d'obligation divine donné par le Qāḍī."),
      ],
    },
    {
      id: "e16",
      niveau: 3,
      notions: ["lutf-tawfiq"],
      type: "qcm",
      question: "Que désigne le tawfīq chez les ashʿarites ?",
      options: [
        o("La création par Dieu du pouvoir d'obéir.", "Il remplace le luṭf muʿtazilite sans être obligatoire pour Dieu.", true),
        o("L'aide qui rapproche de l'obéissance et que Dieu doit à ses serviteurs.", "C'est le luṭf muʿtazilite, obligatoire pour Dieu."),
        o("La création du pouvoir de désobéir.", "Cela désigne le khidhlān."),
        o("Le motif (dāʿī) qui nécessite l'acte.", "Le motif est une autre notion ; le luṭf, lui, n'impose pas l'acte."),
      ],
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["lutf-tawfiq"],
      type: "vraifaux",
      affirmation: "Al-Ījī nie que Dieu aide les hommes à obéir.",
      juste: false,
      pourquoi: "Les ashʿarites reconnaissent les aides, qu'ils nomment tawfīq ; ils nient seulement qu'elles soient obligatoires pour Dieu.",
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["lutf-tawfiq"],
      type: "validite",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      explication: "Avec p : « le luṭf est obligatoire pour Dieu » et q : « les gouverneurs sont toujours des savants pieux », c'est le *modus tollens* d'al-Ījī. La forme est valide ; la discussion porte sur la première prémisse, qui passe d'une obligation générale à un exemple particulier.",
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["lutf-tawfiq"],
      type: "validite",
      premisses: ["p → q", "q"],
      conclusion: "p",
      explication: "Avec p : « le luṭf est obligatoire pour Dieu » et q : « Dieu procure des aides à l'obéissance ». Cette forme (affirmation du conséquent) est invalide : q peut être vrai sans p. C'est exactement le cas ashʿarite : les aides existent (tawfīq) et ne sont pas dues.",
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["mensonge-possibilite"],
      type: "vraifaux",
      affirmation: "Ashʿarites et muʿtazilites s'accordent pour tenir le mensonge divin pour impossible, au même sens.",
      juste: false,
      pourquoi: "L'accord porte sur la non-effectivité : Dieu ne ment pas. Pour les muʿtazilites de Bassora, le mensonge reste possible en puissance ; pour les ashʿarites, il est impossible (mumtaniʿ).",
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["mensonge-possibilite"],
      type: "qcm",
      question: "Quelle conception de la vérité d'un rapport (ṣidq) partagent, d'après la thèse, ashʿarites et muʿtazilites en général ?",
      options: [
        o("Un rapport est vrai quand il correspond à la réalité.", "C'est la conception du courant principal ; al-Ījī et ses adversaires ont la même idée du vrai et du mensonge.", true),
        o("Un rapport est vrai quand il est cohérent avec les croyances de la communauté.", "C'est plutôt le rapprochement que la thèse fait pour al-Naẓẓām (accord avec la croyance du locuteur)."),
        o("Un rapport est vrai quand il est utile.", "Aucune des deux écoles ne le soutient."),
        o("La vérité ne s'applique qu'aux actes, non aux rapports.", "Au contraire : vérité et mensonge s'appliquent aux rapports (akhbār), c'est-à-dire aux propositions."),
      ],
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["dirham"],
      type: "formaliser",
      phrase: "Si l'agent connaît le qubḥ du mensonge et n'a pas besoin de mentir, alors il ne ment pas.",
      dictionnaire: { p: "l'agent connaît le qubḥ du mensonge", q: "l'agent n'a pas besoin de mentir", r: "l'agent ment" },
      attendue: "(p ∧ q) → ¬r",
      explication: "Les deux conditions sont conjointes dans l'antécédent (« et »), la conclusion est la négation de r.",
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["dirham"],
      type: "qcm",
      question: "Dans l'argument du dirham, qu'est-ce que l'homme et Dieu sont censés avoir en commun ?",
      options: [
        o("La même cause rationnelle (ʿilla ʿaqliyya), qui entraîne le même effet dans tout monde possible.", "C'est l'identité de cause qui fonde le passage du shāhid au ghāʾib.", true),
        o("La même nature.", "Le Qāḍī ne dit pas que Dieu et l'homme ont la même nature ; seulement que la cause de l'abstention est la même."),
        o("Le même besoin du dirham.", "Au contraire : l'argument suppose l'absence de besoin."),
        o("La même Loi.", "L'argument porte sur une cause rationnelle, non sur une Loi."),
      ],
    },
    {
      id: "e24",
      niveau: 4,
      notions: ["dirham"],
      type: "qcm",
      question: "Quelle prémisse la première réponse d'al-Ījī (manʿ) attaque-t-elle dans l'argument du dirham ?",
      options: [
        o("L'égalité complète entre vérité et mensonge : leurs implications diffèrent, donc cette égalité ne se laisse pas concevoir.", "C'est le sens technique de manʿ : refuser une prémisse et demander sa preuve.", true),
        o("L'idée que Dieu connaisse le qubḥ du mensonge.", "Al-Ījī ne la conteste pas ici : il réserve ses objections à l'égalité et à l'analogie."),
        o("La possibilité de dire vrai.", "Elle n'est pas en cause."),
        o("Le fait que le mensonge existe.", "Personne ne le conteste."),
      ],
    },
    {
      id: "e25",
      niveau: 4,
      notions: ["shahid-ghaib"],
      type: "qcm",
      question: "Que montre le contre-exemple du maître qui laisse son serviteur désobéir, dans la troisième réponse d'al-Ījī ?",
      options: [
        o("Que la même qualification (qabīḥ) ne se transmet pas du cas de l'homme au cas de Dieu : l'analogie shāhid/ghāʾib est invalide.", "Cela blâmerait un homme et non Dieu, de l'avis de tous : une propriété ne se transmet pas.", true),
        o("Que Dieu laisse pécher parce qu'Il est injuste.", "Personne ne le dit : l'argument est une objection de différence, non une accusation."),
        o("Que le serviteur n'est pas responsable.", "Il ne s'agit pas de la responsabilité du serviteur."),
        o("Que l'analogie est toujours valide pour l'homme.", "Al-Ījī la concède seulement pour les besoins de l'argument."),
      ],
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["shahid-ghaib"],
      type: "qcm",
      question: "Quelle est la forme de l'argument que Rāzī rapporte des muʿtazilites sur le qubḥ du mensonge divin ?",
      options: [
        o("Un a fortiori : l'homme a des excuses (ignorance, besoin), Dieu n'en a aucune ; le qubḥ est donc plus évident pour Lui.", "Si l'excuse atténue le qubḥ chez l'homme, son absence l'aggrave chez Dieu.", true),
        o("Une réduction à l'absurde de la thèse ashʿarite.", "Ce n'est pas la forme de ce raisonnement."),
        o("Une induction à partir de nombreux mensonges observés.", "Il ne s'agit pas d'un dénombrement de cas."),
        o("Un appel à l'autorité du Coran.", "L'argument est rationnel ; il ne cite aucun verset."),
      ],
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["obligations-mutazilites"],
      type: "qcm",
      question: "À quelle famille de la philosophie morale britannique George Hourani a-t-il rapproché l'éthique du Qāḍī ʿAbd al-Jabbār ?",
      options: [
        o("L'intuitionnisme éthique de Moore, Prichard et Ross.", "Des vérités morales objectives connues par la raison : un rapprochement de structure, non d'identité.", true),
        o("L'utilitarisme de Bentham.", "Le Qāḍī ne définit pas le devoir par la somme des plaisirs."),
        o("L'émotivisme d'Ayer.", "L'émotivisme nie l'objectivité des valeurs, que le Qāḍī affirme."),
        o("Le contractualisme de Rawls.", "Il n'y a pas de position originelle chez le Qāḍī."),
      ],
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["arguments-iji"],
      type: "qcm",
      question: "Parmi ses trois arguments contre le mensonge divin, lequel al-Ījī retient-il comme preuve principale ?",
      options: [
        o("Le rapport du prophète (khabar al-rasūl) attestant la véracité de la parole divine.", "C'est celui qu'il assume, après avoir admis des objections contre les deux autres.", true),
        o("Le mensonge est un défaut.", "Il le juge déficient : il revient à un jugement rationnel de valeur."),
        o("La parole éternelle ne peut mentir.", "Il le présente, mais le juge sujet à objection."),
        o("L'argument du dirham.", "C'est l'argument des muʿtazilites, qu'il réfute."),
      ],
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["arguments-iji"],
      type: "vraifaux",
      affirmation: "Al-Ījī juge insuffisant l'argument « le mensonge est un défaut, le défaut est impossible pour Dieu » parce qu'il revient à qualifier l'acte rationnellement.",
      juste: true,
      pourquoi: "Dire que le mensonge est un défaut dans l'action divine mène au qubḥ rationnel que les ashʿarites rejettent ; de plus, l'argument ne vise que la parole créée.",
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["sujet-predicat"],
      type: "qcm",
      question: "Quelle phrase ressemble le plus à la lecture ashʿarite de « rien de qabīḥ ne vient de Lui » ?",
      options: [
        o("« Nul cercle carré n'est dessiné sur ce tableau. »", "Le sujet est vide par nature : il n'y a pas, et ne peut pas y avoir, de cercle carré.", true),
        o("« Nul éléphant n'est dans cette salle. »", "Elle est vraie parce qu'aucun éléphant n'y est, mais un éléphant pourrait y entrer : c'est la lecture muʿtazilite, par prédicat nié."),
        o("« Ce chat n'est pas dans le jardin. »", "Un chat existant et possible dans le jardin : le prédicat est nié, la possibilité demeure."),
        o("« Le roi de France actuel n'est pas chauve. »", "Elle illustre l'échec d'une présupposition, non une vérité par vacuité nécessaire."),
      ],
    },
    {
      id: "e31",
      niveau: 5,
      notions: ["miracle"],
      type: "qcm",
      question: "Comment al-Ījī écarte-t-il la circularité (la véracité de Dieu prouvée par le prophète, lui-même attesté par Dieu) ?",
      options: [
        o("L'attestation divine est le miracle, qui est une action et non une parole susceptible de vérité ou de fausseté.", "Il n'y a pas de cercle, puisqu'on ne prouve pas une parole divine par une autre parole divine.", true),
        o("En niant que le prophète ait besoin d'une attestation.", "Le miracle est justement l'attestation requise."),
        o("En faisant du Coran une parole créée.", "C'est la position muʿtazilite, non la sienne."),
        o("En admettant le cercle comme une preuve acceptable.", "Il le rejette, par la distinction de la parole et de l'action."),
      ],
    },
    {
      id: "e32",
      niveau: 5,
      notions: ["miracle"],
      type: "qcm",
      question: "Pourquoi le miracle pour un faux prophète est-il une objection grave contre al-Ījī ?",
      options: [
        o("Pour lui, rien de ce que Dieu fait n'est qabīḥ : créer un miracle pour un imposteur ne serait pas qabīḥ, et pourtant il soutient que Dieu ne le fait pas.", "Si le qabīḥ ne protège pas, il faut une autre garantie ; elle est trouvée dans la dénotation habituelle du miracle.", true),
        o("Parce que les muʿtazilites nient les miracles.", "Ils les admettent, comme une action qu'appuie la justice divine."),
        o("Parce que les miracles ne sont jamais des actions divines.", "Les deux écoles les tiennent pour des actions divines."),
        o("Parce que l'imposteur a un pouvoir égal à celui de Dieu.", "Aucune des deux écoles ne le dit."),
      ],
    },
    {
      id: "e33",
      niveau: 5,
      notions: ["miracle"],
      type: "vraifaux",
      affirmation: "Pour al-Ījī, il est rationnellement impossible que Dieu crée un miracle pour un faux prophète.",
      juste: false,
      pourquoi: "C'est rationnellement possible, car cela relève des contingents sur lesquels le pouvoir de Dieu est global ; mais l'habitude l'exclut, et la dénotation du miracle à la véracité est habituelle, non nécessaire.",
    },
    {
      id: "e34",
      niveau: 5,
      notions: ["confiance"],
      type: "qcm",
      question: "Pourquoi, selon le Qāḍī, ne faut-il admettre aucun acte qabīḥ de la part de Dieu, même un seul ?",
      options: [
        o("Parce que tous les qabīḥ sont de même catégorie : en concéder un rendrait possibles les autres, dont le mensonge, et nous laisserait dans l'incertitude sur ses commandements, promesses et menaces.", "L'enjeu est la confiance en la révélation, qui suppose la véracité de Dieu.", true),
        o("Parce que Dieu n'a pas de pouvoir sur le qabīḥ.", "C'est la position d'al-Naẓẓām, que le Qāḍī rejette."),
        o("Parce que le Coran l'interdit expressément.", "Son argument est rationnel."),
        o("Parce que le qabīḥ n'a pas de sens pour Dieu.", "C'est la thèse ashʿarite d'inapplicabilité, que le Qāḍī n'admet pas."),
      ],
    },
    {
      id: "e35",
      niveau: 5,
      notions: ["confiance"],
      type: "qcm",
      question: "Laquelle de ces descriptions rend fidèlement ce que les deux voies ont en commun et ce qui les sépare ?",
      options: [
        o("Les deux garantissent la véracité de Dieu ; l'une par la raison avant la révélation, l'autre par la perfection divine, la parole éternelle et le rapport du prophète attesté par le miracle.", "Même résultat, deux chemins, chacun avec sa prémisse fragile.", true),
        o("Les ashʿarites doutent de la véracité de Dieu.", "Ils l'affirment, par une autre voie."),
        o("Les muʿtazilites fondent la véracité de Dieu sur le seul Coran.", "Ils la fondent d'abord sur la raison ; ils évitent ainsi toute circularité."),
        o("Les deux voies sont identiques.", "Elles divergent sur le fondement (valeur objective ou non) et sur la méthode."),
      ],
    },
    {
      id: "e36",
      niveau: 5,
      notions: ["obligation-superieur"],
      type: "validite",
      premisses: ["p ∨ (q ∨ r)", "p → s", "q → s", "r → s"],
      conclusion: "s",
      explication: "Avec p, q, r : « obligatoire » signifie qu'un supérieur le demande, ou que l'omission cause un dommage, ou qu'elle mérite un blâme ; s : « aucun sens de wājib ne s'applique à Dieu sans pétition de principe ». Forme : dilemme constructif, valide. Les points discutables sont l'exhaustivité de la première prémisse et r → s, qui revient à rejeter le mérite objectif du blâme, thèse en litige.",
    },
  ],
};
