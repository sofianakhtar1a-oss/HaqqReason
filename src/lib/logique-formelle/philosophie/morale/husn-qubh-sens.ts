import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const husnQubhSens: Chapitre = {
  id: "husn-qubh-sens",
  titre: "Ḥusn et qubḥ : définitions et trois sens",
  resume:
    "Les mots ḥusn et qubḥ, leurs sens lexicaux, la définition légale des ashʿarites, les trois sens du beau et du laid (perfection, convenance, mérite de louange et de châtiment), ce que les deux écoles s'accordent à reconnaître à la raison, et le point exact du litige.",
  notions: [
    { id: "termes", nom: "Taḥsīn et taqbīḥ, ḥusn et qubḥ, ḥasan et qabīḥ : les trois formes du mot" },
    { id: "lexique", nom: "Les quatre sens lexicaux de ḥasan" },
    { id: "definition-legale", nom: "La définition ashʿarite : l'interdit de la Loi, et sa portée aux actes des mukallafūn" },
    { id: "volontarisme", nom: "Subjectivisme théiste (divine command theory) et argument contrefactuel" },
    { id: "ancetres", nom: "Al-Ashʿarī, al-Bāqillānī, al-Juwaynī : la tradition de l'école" },
    { id: "trois-sens", nom: "Les trois sens : perfection, convenance, mérite" },
    { id: "litige", nom: "Ce que les écoles s'accordent à reconnaître à la raison et le seul point en litige" },
    { id: "merite", nom: "Le troisième sens précisé : composants, partition des actes, responsabilité légale" },
    { id: "juwayni-ghazali", nom: "Al-Juwaynī et al-Ghazālī sur les sens rationnels" },
    { id: "razi", nom: "La division d'al-Rāzī et ses arguments par régression" },
    { id: "intellect", nom: "L'intellect (ʿaql) : définitions et rôle" },
    { id: "constitutif", nom: "Constitutif contre déclaratif ; thèse épistémique contre thèse constitutive" },
    { id: "ross", nom: "Le rapprochement avec W. D. Ross" },
    { id: "lectures", nom: "Lectures de l'ashʿarisme et pièges de l'historiographie" },
  ],
  sections: [
    {
      id: "mots",
      titre: "Les mots : taḥsīn, ḥusn, ḥasan",
      blocs: [
        {
          b: "p",
          t: "Quand les théologiens musulmans se demandent si une action est « bonne » ou « mauvaise » en elle-même, ils emploient une famille de mots arabes précise. Avant d'entrer dans la querelle entre ashʿarites et muʿtazilites, il faut savoir ce que ces mots disent, car une bonne part des malentendus vient de là. Ce chapitre pose les définitions et les trois sens ; les arguments de chaque école pour fonder ou récuser la valeur objective sont traités dans les chapitres voisins (voir « Al-Ījī : la raison ne fonde pas la valeur » et « Les muʿtazilites : aspects et valeur objective »).",
        },
        {
          b: "p",
          t: "Le cadre est celui de la métaéthique : la question n'est pas de savoir *quelles* actions sont bonnes, mais ce que veut dire « bon », d'où vient la valeur et comment on la connaît. Le débat a marqué, plus qu'aucun autre, la physionomie propre des deux grandes écoles du kalām : les muʿtazilites ont posé la thèse d'une valeur réelle que la raison découvre, les ashʿarites ont répondu par une série d'arguments sur la contingence du monde et la souveraineté de Dieu. Le cadre de la recherche (sources, auteurs, méthode, typologie) est présenté dans « L'éthique du kalām : cadre, sources et auteurs ».",
        },
        { b: "h", t: "Trois formes du même mot" },
        {
          b: "def",
          titre: "taḥsīn et taqbīḥ, ḥusn et qubḥ, ḥasan et qabīḥ",
          t: [
            "**Taḥsīn** et **taqbīḥ** sont des noms d'action : le fait de rendre ou de juger *ḥasan* (taḥsīn), de rendre ou de juger *qabīḥ* (taqbīḥ). C'est sous ce titre, « al-taḥsīn wa-l-taqbīḥ », que la controverse est souvent désignée.",
            "**Ḥusn** et **qubḥ** sont les qualités correspondantes : la beauté ou la bonté, et la laideur ou le caractère mauvais. **Ḥasan** et **qabīḥ** sont les adjectifs : ce qui est ḥasan, ce qui est qabīḥ.",
          ],
        },
        {
          b: "p",
          t: "Le débat porte ainsi sur deux questions que la traduction par « bien » et « mal » écrase : à quoi attribue-t-on ces qualités (aux actes humains, aux actes divins) et quelle est leur nature (propriété réelle de l'acte, ou statut conféré). On garde donc les mots arabes plutôt que « bonté » et « méchanceté », qui chargent le mot de résonances propres au français.",
        },
        {
          b: "piege",
          titre: "Qabīḥ n'est pas seulement « moralement mauvais »",
          t: "Le mot français « mauvais » penche vers le moral. Qabīḥ désigne d'abord le laid, le répugnant, ce qui provoque la répulsion (*munāfir*), avant de désigner l'acte blâmable. Cette extension est exactement le sujet du chapitre : à quel sens du mot parle-t-on quand on dit qu'un acte est qabīḥ ?",
        },
        { b: "h", t: "Les quatre sens lexicaux de ḥasan" },
        {
          b: "p",
          t: "Les lexicographes de l'arabe (al-Zabīdī dans le *Tāj al-ʿarūs*, Ibn Fāris dans les *Maqāyīs al-lugha*, al-Rāghib al-Aṣfahānī dans son lexique du vocabulaire coranique) rapportent plusieurs emplois de ḥasan, avec qabīḥ pour antonyme à chaque fois. On en distingue quatre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Le beau", t: "Ce qui est beau à voir, surtout la beauté physique : un visage, un paysage. Sens esthétique." },
            { titre: "2. Le parfait", t: "Ce qui est bien fait, maîtrisé, sans défaut (*muʾtqan*) : un ouvrage solide, un geste expert. Perfection technique." },
            { titre: "3. La bonne action", t: "Ce qui s'oppose à la faute (*sayyiʾa*) : une action droite, charitable. C'est le sens moral." },
            { titre: "4. Le désiré", t: "Ce qui est voulu, recherché. Pour al-Rāghib al-Aṣfahānī : ce que l'on désire par l'intellect, par la passion ou par les sens." },
          ],
        },
        {
          b: "rem",
          t: "Ces quatre emplois sont des faits de langue, non des thèses : personne ne les conteste. Les théologiens les regrouperont en sens *techniques* (sections suivantes), et ce passage de la polysémie courante à la définition technique prépare toute la discussion. Le rapprochement des quatre sens avec le vocabulaire de la philosophie morale anglo-saxonne est fait en fin de chapitre.",
        },
        {
          b: "retenir",
          t: [
            "Taḥsīn et taqbīḥ : les noms d'action. Ḥusn et qubḥ : les qualités. Ḥasan et qabīḥ : les adjectifs.",
            "Le débat porte sur deux questions : à quoi attribue-t-on ces valeurs, et quelle est leur nature.",
            "En langue, ḥasan a quatre sens : beau, parfait, bonne action, désiré ; qabīḥ est l'antonyme dans chacun.",
          ],
        },
      ],
    },
    {
      id: "definition-ashari",
      titre: "La définition ashʿarite et ses ancêtres",
      blocs: [
        { b: "h", t: "La définition d'al-Ījī : l'interdit de la Loi" },
        {
          b: "p",
          t: "ʿAḍud al-Dīn al-Ījī (m. 756/1355) ouvre sa discussion, dans *al-Mawāqif fī ʿilm al-kalām*, par une définition volontairement brève : le **qabīḥ** est ce que la Loi (*sharʿ*) interdit ; le **ḥasan** est son contraire. C'est le vocabulaire technique des théologiens (*iṣṭilāḥ al-mutakallimīn*), non celui de la langue courante : il ne dit pas ce que « bon » signifie dans la bouche de tout le monde, mais ce dont la controverse parle.",
        },
        {
          b: "def",
          titre: "ḥasan et qabīḥ au sens légal",
          t: "Au sens légal, **qabīḥ** désigne ce que la Loi interdit ; **ḥasan** désigne ce que la Loi n'interdit pas. Chez al-Ashʿarī : le qabīḥ parmi les actes des serviteurs est ce que Dieu leur a interdit ou les a découragés de faire ; le ḥasan est ce qu'Il a commandé, encouragé ou permis. « Permis » couvre ici l'obligatoire (*wājib*), le recommandé (*mandūb*) et le simplement permis (*mubāḥ*).",
        },
        {
          b: "p",
          t: "La définition contient deux thèses à séparer. Une thèse de **portée** : ces valeurs s'appliquent aux actes, et parmi eux à ceux des sujets légalement responsables (*mukallafūn* ; voir « Obligation et pouvoir ; rétribution »). Une thèse de **fondement** : aucun acte n'a de propriété intrinsèque ou réelle qui le rende ḥasan ou qabīḥ.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Qui est concerné ?", t: "Les actes des mukallafūn, les êtres que la Loi charge d'obligations. Une bête n'est ni ḥasan ni qabīḥ, faute de responsabilité légale." },
            { titre: "Et les actes de Dieu ?", t: "Lecture d'al-Jurjānī, commentateur d'al-Ījī : aucune loi supérieure n'interdit rien à Dieu, donc ses actes sont ḥasan au sens de « non interdits ». Ce n'est pas un jugement de conformité à une norme extérieure à Dieu. La question d'éventuelles obligations divines est traitée dans « Dieu, obligation et mensonge divin »." },
            { titre: "Qu'est-ce que la valeur ?", t: "Un statut : la manière dont la Loi traite l'acte. Pas une qualité déjà présente dans l'acte et que la Loi se bornerait à signaler." },
          ],
        },
        {
          b: "ex",
          titre: "Deux jours voisins, deux statuts",
          t: "Jeûner le dernier jour de Ramadan est un acte agréé ; jeûner le lendemain, premier de Shawwāl (jour de la fête de la rupture du jeûne), est interdit. L'acte matériel est le même : même privation, même durée, même intention. Les ashʿarites tirent de ce type de cas l'idée que la différence de statut est celle que la Loi impose, non celle d'une propriété cachée de l'acte (al-Juwaynī donne l'exemple).",
        },
        {
          b: "p",
          t: "Pour al-Juwaynī, l'acte obligatoire n'a pas davantage de trait qui le distinguerait du non obligatoire : « obligatoire » désigne ce que la Loi exige de façon impérative. On nomme donc ḥasan l'obligatoire, le recommandé et le permis, qabīḥ l'interdit et le déconseillé, selon la Loi seule. Le même découpage en cinq qualifications est étudié du point de vue de la logique dans le chapitre « Les cinq qualifications » (logique déontique).",
        },
        { b: "h", t: "Le volontarisme théiste" },
        {
          b: "def",
          titre: "subjectivisme théiste (volontarisme éthique)",
          t: [
            "Dans le vocabulaire de la métaéthique contemporaine, la définition ashʿarite relève de la **théorie du commandement divin** (*divine command theory*) : une action est obligatoire, ou bonne, parce que Dieu l'ordonne. Sa variante, le **subjectivisme théiste** (terme de George Hourani), dit que les valeurs n'ont pour fondement que l'attitude, le vouloir ou le commandement d'un sujet, ici Dieu.",
            "On l'oppose à l'**objectivisme** : les valeurs sont indépendantes des attitudes. C'est le camp que les ashʿarites prêtent aux muʿtazilites, et que ceux-ci revendiquent.",
          ],
        },
        {
          b: "p",
          t: "Le raisonnement est alors le suivant, tel que les ashʿarites le tiennent :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un acte n'est ḥasan ou qabīḥ que s'il est commandé ou interdit par Dieu.",
            "Rien dans l'acte, indépendamment de ce commandement, ne le rend ḥasan ou qabīḥ.",
            "Donc les valeurs sont constituées par le fiat divin.",
          ],
        },
        {
          b: "p",
          t: "Une conséquence contrefactuelle suit : Dieu aurait pu inverser les valeurs, et ce qui est ḥasan serait alors qabīḥ. Al-Ashʿarī l'écrit dans *al-Lumaʿ* à propos du mensonge : il est qabīḥ parce que Dieu l'a rendu tel ; s'Il l'avait rendu ḥasan, il le serait. Il dit de même que le mal est créé par Dieu comme mal pour les autres. On ne peut pas en conclure, remarque-t-on, qu'il excluait toute fonction de la raison avant la Loi : sa thèse porte sur l'absence de valeur *en soi*.",
        },
        {
          b: "piege",
          titre: "Un contrefactuel n'est pas un projet",
          t: "Dire que Dieu *aurait pu* rendre le mensonge ḥasan ne dit pas qu'Il le fera, ni qu'Il pourrait le faire sans contradiction avec ses autres attributs. C'est une thèse sur la dépendance de la valeur à l'égard du décret, non une prédiction. Les objections muʿtazilites (par exemple celle de la véracité divine) et les réponses ashʿarites sont examinées dans « Dieu, obligation et mensonge divin ».",
        },
        { b: "h", t: "Les ancêtres de la définition" },
        {
          b: "histoire",
          titre: "Al-Ashʿarī, al-Bāqillānī, al-Juwaynī",
          t: [
            "**Abū al-Ḥasan al-Ashʿarī** (m. vers 324/935), fondateur de l'école, n'a pas élaboré le thème de façon systématique. Il le tranche en quelques réponses : dans la *Risāla ilā ahl al-thaghr*, il rapporte l'accord des gens de la sunna sur la définition légale ; dans *al-Lumaʿ*, il donne l'exemple du mensonge. Il n'affirme pas explicitement que la raison n'a aucun rôle, mais que ḥusn et qubḥ accompagnent la Loi, ce qui implique l'absence de valeur avant elle.",
            "**Abū Bakr al-Bāqillānī** (m. 403/1013) (*al-Tamhīd*, *al-Taqrīb wa-l-irshād*) nie que l'intellect puisse juger une chose ḥasan ou qabīḥ en raison d'un attribut ou d'un aspect (*wajh*) ; décrire un acte de ḥusn ou de qubḥ revient à mentionner ce que Dieu a rendu ḥasan ou qabīḥ.",
            "**Al-Juwaynī** (m. 478/1085) (*al-Irshād*) fait tourner l'argument : ḥusn et qubḥ ne se rattachent ni au genre de l'acte ni à un attribut essentiel (*ṣifat nafs*) ; leur source est donc la Loi, venue les affirmer. Les chercheurs modernes voient dans ce raisonnement un point d'inflexion de l'école.",
          ],
        },
        {
          b: "p",
          t: "Al-Bāqillānī écarte quatre candidats comme fondement de la valeur, ce qui vise les deux groupes de muʿtazilites (ceux qui placent la valeur dans l'acte même, ceux qui la placent dans des aspects) :",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'acte lui-même", t: "L'essence de l'acte ne le rend pas ḥasan ou qabīḥ." },
            { titre: "Son genre", t: "Appartenir à tel genre (mensonge, vol…) ne suffit pas non plus." },
            { titre: "Un « sens » subsistant en lui", t: "Un *maʿnā* qui résiderait dans l'acte comme un accident dans son sujet : rien de tel." },
            { titre: "Un aspect", t: "Un *wajh* saisi par l'esprit (par exemple l'injustice, le caractère nuisible) : il ne fonde pas la valeur. La théorie muʿtazilite des aspects est exposée dans « Les muʿtazilites : aspects et valeur objective »." },
          ],
        },
        {
          b: "p",
          t: "Un critère de méthode en découle pour qui veut s'assurer qu'un auteur ashʿarite suit bien l'école : comparer son propos avec ces trois anciens (al-Ashʿarī, al-Bāqillānī, al-Juwaynī). Al-Rāzī (m. 606/1210), dans *al-Ishāra fī ʿilm al-kalām*, rejette toute autre définition que celle de l'attachement (*taʿalluq*) au discours du Législateur : permis, c'est ḥasan ; interdit, c'est qabīḥ. Il confirme la même idée dans *al-Arbaʿīn fī uṣūl al-dīn* et *al-Maṭālib al-ʿāliya*. La définition d'al-Ījī reprend celle d'al-Rāzī en plus concis. Al-Ashʿarī, al-Juwaynī, al-Rāzī et al-Ījī s'accordent donc sur la définition légale : il n'y a pas de valeur éthique « en soi », ni de définition théologique de ḥusn et qubḥ antérieure à la Loi.",
        },
        {
          b: "retenir",
          t: [
            "Définition ashʿarite : qabīḥ = interdit par la Loi ; ḥasan = ce que la Loi commande, encourage ou permet.",
            "Elle porte sur les actes des mukallafūn et nie toute propriété intrinsèque de l'acte : c'est un subjectivisme théiste (théorie du commandement divin).",
            "Al-Ashʿarī, al-Bāqillānī et al-Juwaynī la préparent ; al-Rāzī la formule ; al-Ījī la reprend en plus bref.",
          ],
        },
      ],
    },
    {
      id: "trois-sens",
      titre: "Les trois sens de ḥusn et de qubḥ",
      blocs: [
        {
          b: "p",
          t: "La définition légale ne dit pas tout du vocabulaire. Al-Ījī, après l'avoir posée, distingue **trois sens** de ḥusn et de qubḥ, et c'est cette distinction qui permet de situer exactement la querelle. Sans elle, on dirait que les ashʿarites « nient que la raison connaisse le bien et le mal » ; avec elle, on voit qu'ils le nient pour un sens, et l'accordent pour deux autres.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Perfection et imperfection", t: "Ḥusn est un attribut de **perfection** (*kamāl*), qubḥ un attribut d'**imperfection** (*naqṣ*). La science est ḥasan, l'ignorance qabīḥ. Même famille : les dispositions que l'on juge excellentes (justice, générosité, courage) contre leurs contraires (injustice, avarice, lâcheté), selon al-Ṭūfī. Connu de tout être doué de raison." },
            { titre: "2. Convenance et disconvenance", t: "Ḥusn est la **convenance** (*mulāʾama*) à un but, un intérêt (*gharaḍ*) ou un bénéfice (*manfaʿa*) ; qubḥ est l'**inadéquation** (*munāfara*). La joie, le plaisir, la douceur sont ḥasan ; la tristesse, la douleur, l'amertume sont qabīḥ. Connu par la raison." },
            { titre: "3. Mérite", t: "Ḥusn est ce qui **mérite louange** (*madḥ*) et **récompense** (*thawāb*) ; qubḥ ce qui mérite **blâme** (*dhamm*) et **châtiment** (*ʿiqāb*). C'est « le lieu de la dispute », dit al-Ījī : légal (*sharʿī*) pour les ashʿarites, rationnel (*ʿaqlī*) pour les muʿtazilites." },
          ],
        },
        { b: "h", t: "Premier sens : la perfection" },
        {
          b: "p",
          t: "Le premier sens est celui d'une qualité de valeur qui s'attache à un attribut ou à une disposition, non à un acte précis : on dit que la science est une perfection, que l'ignorance est une imperfection. Il rejoint le deuxième sens lexical de ḥasan (le parfait, le maîtrisé) étendu à l'excellence d'un caractère. Aucun muʿtazilite n'a de raison de le contester, aucun ashʿarite non plus.",
        },
        { b: "h", t: "Deuxième sens : la convenance" },
        {
          b: "p",
          t: "Le deuxième sens est relatif : ce qui convient à l'intérêt de l'un peut déconvenir à l'intérêt de l'autre. L'exemple classique est celui de la mort de Zayd : bénéfice pour ses ennemis, dommage pour ses amis. Le même événement est donc ḥasan pour les uns, qabīḥ pour les autres.",
        },
        {
          b: "p",
          t: "La notion d'intérêt (*gharaḍ*) est plus large que celle d'un profit matériel : elle recouvre tout ce que la nature (*ṭabʿ*) aime ou déteste. Les trois formulations rencontrées (convenance à l'intérêt, au bénéfice, à la nature) désignent, selon un commentateur tardif, al-Khaṭīb al-Sharbīnī, la même chose : ce qui convient à l'intérêt apporte un bénéfice à l'homme et convient à sa nature, laquelle est portée à chercher son bien-être et à éviter le dommage.",
        },
        {
          b: "rem",
          t: "Un argument d'Ibn Qayyim (m. 751/1350, *Miftāḥ dār al-saʿāda*) va plus loin et réduit les deux premiers sens à un seul : ce qui est parfait est aimé de celui qui en connaît la perfection ; l'imperfection reconnue suscite l'aversion. Le premier et le deuxième sens reviennent alors à l'accord ou au désaccord avec la nature de celui qui connaît. Ibn Qayyim est hanbalite et fut un critique des ashʿarites : l'argument n'est donc pas une concession d'école.",
        },
        { b: "h", t: "Troisième sens : le mérite" },
        {
          b: "p",
          t: "Dans le troisième sens, ḥusn et qubḥ ne sont plus des qualités de l'acte ou de son agent mais des **conséquences dues** : l'acte ḥasan mérite louange ici-bas et récompense dans l'au-delà ; l'acte qabīḥ mérite blâme ici-bas et châtiment dans l'au-delà. La question est alors : *qui*, de la Loi ou de la raison, établit ce mérite ? Les ashʿarites répondent que les actes humains ne sont pas, en eux-mêmes, ḥasan ou qabīḥ en ce sens ; c'est la Loi qui le détermine.",
        },
        {
          b: "p",
          t: "Cette réponse s'appuie sur une partition exhaustive des actes du sujet responsable. Du côté du **commandé** (donc ḥasan) : l'obligatoire, le recommandé, le permis. Du côté de l'**interdit** (donc qabīḥ) : le ḥarām et le makrūh. Aucun acte du mukallaf n'échappe à l'une des deux classes. Cette exhaustivité dépend d'un choix de la source : le permis (*mubāḥ*) est rangé du côté ḥasan, car il appartient au « commandé » entendu au sens large ; si on le laissait en dehors, la partition ne serait plus exhaustive.",
        },
        {
          b: "retenir",
          t: [
            "Perfection et imperfection (kamāl, naqṣ) : connues par la raison, tous d'accord.",
            "Convenance et disconvenance à l'intérêt ou à la nature (mulāʾama, munāfara) : relatives, connues par la raison, tous d'accord.",
            "Mérite de louange et de récompense, de blâme et de châtiment : seul sens en litige ; légal pour les ashʿarites, rationnel pour les muʿtazilites.",
          ],
        },
        { b: "h", t: "Un accord sur un tiers du terrain" },
        {
          b: "p",
          t: "Le point capital du chapitre est ici. Al-Ījī concède aux muʿtazilites que les sens 1 et 2 sont connus par la raison, soit de façon nécessaire (*ḍarūrī*, évidente, commune à tous les êtres raisonnables), soit par spéculation (*naẓar*, par raisonnement). Les ashʿarites ne nient donc pas, absolument, le rôle de l'intellect : ils le nient pour un sens seulement.",
        },
        {
          b: "piege",
          titre: "« Les ashʿarites nient que la raison connaisse le bien et le mal » : de quel ḥusn parle-t-on ?",
          t: "La formule est ambiguë. Certains chercheurs occidentaux ne précisent pas de quelle sorte de ḥusn et de qubḥ il s'agit ; certains travaux arabes affirment que les ashʿarites nient le ḥusn « absolu ». Il faut toujours demander : quel sens ? Pour les sens 1 et 2, la raison connaît la valeur de l'avis des deux camps ; la négation ashʿarite ne porte que sur le sens 3, celui du mérite. La caricature d'une école hostile à la raison tombe devant cette précision.",
        },
        {
          b: "p",
          t: "Cette précision répond à une objection historique : des adversaires de l'ashʿarisme (ʿĀyiḍ al-Shahrānī, auteur d'une étude moderne sur ḥusn et qubḥ en uṣūl al-fiqh, qui y rattache Ibn Taymiyya) soutiennent que les ashʿarites refusent aussi le jugement rationnel sur le ḥusn intuitif. La réponse est l'étude des textes : sens 1 et 2 sont concédés.",
        },
        { b: "h", t: "Le troisième sens, précisé" },
        {
          b: "p",
          t: "Dire que l'acte ḥasan « mérite louange ici-bas et récompense dans l'au-delà » entasse quatre composants (louange, récompense, blâme, châtiment) dans deux ordres (ici-bas, au-delà). Comment les lier ? Al-Qarāfī (*Nafāʾis al-uṣūl*) précise, avec al-Ṭūfī (*Dar' al-qawl al-qabīḥ*) : ni l'ordre « ici-bas puis au-delà » ni le blâme ne sont nécessaires. Dieu peut interdire et obliger sans qu'il y ait de blâme ici-bas, la sanction venant de la seule menace (*waʿīd*) ; Dieu peut aussi obliger et avancer la punition dès cette vie. L'objet de la controverse est la **responsabilité légale** (*muʾākhadha sharʿiyya*).",
        },
        {
          b: "def",
          titre: "muʾākhadha sharʿiyya (responsabilité légale)",
          t: "Le fait qu'un agent soit susceptible d'être tenu pour responsable devant la Loi de son acte, sans qu'il soit nécessaire que le blâme précède ni que la sanction ne vienne que dans l'au-delà. Dans cette lecture épurée, **qabīḥ** désigne ce pour quoi l'agent peut être tenu pour responsable devant la Loi.",
        },
        {
          b: "p",
          t: "Pour al-Ījī, le véritable point de controverse est donc la responsabilité légale, et la valeur légale est la seule vraie valeur éthique des actes humains. D'où deux thèses opposées. Thèse d'al-Ījī : il n'y a pas de valeur intrinsèque des actes ; la révélation confère les valeurs ; la seule valeur éthique des actes est la valeur légale. Thèse muʿtazilite : les actes ont une valeur en eux-mêmes, la Loi ne fait que la confirmer, et la raison tient lieu de Loi à certains endroits. Toutes les valeurs ne sont cependant pas connues avant la Loi, même pour les muʿtazilites : ce point est repris dans « Les muʿtazilites : aspects et valeur objective ».",
        },
      ],
    },
    {
      id: "juwayni-ghazali-razi",
      titre: "Juwaynī, Ghazālī, Rāzī sur les sens",
      blocs: [
        {
          b: "p",
          t: "Al-Ījī n'invente pas la division en trois sens. D'où vient-elle ? Les historiens hésitent entre al-Juwaynī et al-Rāzī (un chercheur moderne, Ḥānī Muḥammad, penche pour le premier ; al-Ṭūfī, m. 716/1316, attribue la division à al-Rāzī). En examinant les trois auteurs, on voit qu'al-Juwaynī concède les sens 1 et 2 sans faire la division en trois, qu'al-Ghazālī énumère des catégories voisines, et qu'al-Rāzī énonce la division avant al-Ījī.",
        },
        { b: "h", t: "Al-Juwaynī : un sens naturel hors débat" },
        {
          b: "p",
          t: "Dans *al-Burhān* et *al-Talkhīṣ*, al-Juwaynī soutient que l'intellect pousse à éviter les ruines et à rechercher les bénéfices possibles ; nier cela serait irrationnel. Il le tient pour une connaissance intuitive.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les intellects incitent à éviter les périls et à rechercher le bénéfice.",
            "Nier cela serait absurde.",
            "Donc il existe un ḥusn et un qubḥ rationnels (au sens prudentiel), indépendants de la Loi.",
          ],
        },
        {
          b: "p",
          t: "Il illustre ainsi une méthode classique, le **taḥrīr maḥall al-nizāʿ** (délimiter l'objet exact du litige) : si l'on entend par ḥusn et qubḥ ce que la nature aime ou fuit (plaisir, joie, douleur, dommage), il n'y a pas de dispute ; si l'on entend la valeur liée à l'obligation légale (*taklīf*), la raison seule ne la connaît pas. Il distingue ainsi un sens naturel, hors débat, et un sens déontique, dans le débat.",
        },
        { b: "h", t: "Al-Ghazālī : trois catégories d'actes, relatives à l'agent" },
        {
          b: "p",
          t: "Dans *al-Iqtiṣād fī l-iʿtiqād*, al-Ghazālī classe les actes en trois catégories selon leur rapport à l'agent : convenables, inconvenables, ni l'un ni l'autre. Elles sont connues par la raison. La valeur est ici relative à l'agent : le même acte peut être ḥasan pour Zayd et qabīḥ pour ʿAmr, ce qui exclut une valeur intrinsèque à ce niveau. Il rappelle d'autre part que les ashʿarites nient le ḥasan légal *avant* la Loi : « ce que la Loi a jugé ḥasan » est la terminologie de « nos compagnons ».",
        },
        { b: "h", t: "Al-Rāzī : la division et deux arguments par régression" },
        {
          b: "p",
          t: "Fakhr al-Dīn al-Rāzī (m. 606/1210) est un penseur tardif de l'école (les *mutaʾakhkhirūn*) dont plusieurs chercheurs jugent qu'il a influencé al-Ījī. Dans *al-Arbaʿīn* (p. 237), il énonce que le point de controverse n'est pas la convenance à la nature ni la perfection (connues de l'esprit), mais le fait que certains actes méritent le blâme ici-bas et le châtiment dans l'au-delà, d'autres la louange et la récompense : son école tient que cela relève du seul jugement de la Loi. Al-Ījī n'est donc ni le premier à élargir le sens de ḥusn et qubḥ, ni le premier à délimiter le litige : il hérite de la division d'al-Rāzī, ou de ses prédécesseurs proches.",
        },
        {
          b: "p",
          t: "La position d'al-Rāzī a pourtant paru peu orthodoxe dans l'école, car il semblait affirmer que la raison connaît le ḥusn et le qubḥ dans les actes humains en général. La thèse de référence montre que cette lecture est trop absolue (voir plus bas). Son premier argument par régression établit un ḥusn rationnel qui échappe à la querelle :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si chaque chose n'était aimée ou haïe qu'à cause d'une autre, on aurait une régression à l'infini.",
            "La régression à l'infini est impossible.",
            "Donc il y a des choses aimées ou haïes pour elles-mêmes.",
          ],
        },
        {
          b: "p",
          t: "Al-Rāzī (*al-Maṭālib al-ʿāliya*, 3/279) cite le plaisir (*ladhdha*) et la joie (*surūr*), aimés en soi, et la douleur et la tristesse, haïes en soi ; ce jugement est partagé par tous les esprits, avec ou sans Loi. La forme est celle de la régression aristotélicienne sur la fin dernière (le bonheur est désiré pour lui-même, *Éthique à Nicomaque*, I, 1-2). On y reconnaît déjà la distinction entre valeur instrumentale et valeur intrinsèque, qui reviendra dans « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa ».",
        },
        {
          b: "p",
          t: "Un second argument touche la définition même du troisième sens, dans les *Maʿālim uṣūl al-dīn* (p. 108). À celui qui définit le ḥasan comme ce qui conduit à la récompense et le qabīḥ comme ce qui conduit à la punition, on demande : l'esprit exige-t-il d'éviter la punition ?",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si l'esprit n'exige pas d'éviter la punition, l'obligation de l'éviter dépend d'une autre obligation légale, qui dépend d'une autre, et ainsi à l'infini.",
            "La régression est impossible.",
            "Donc la nécessité d'éviter la punition est rationnelle.",
          ],
        },
        {
          b: "p",
          t: "L'argument est un cas de régression vers un premier principe. Son interprétation est disputée. Selon al-Khawnajī, le « ḥusn et qubḥ rationnels » d'al-Rāzī dans le domaine légal se réduisent à ceci : la raison affirme la *concomitance* entre l'acte ḥasan et son accomplissement, l'acte qabīḥ et son évitement, *après* que la Loi a fixé les valeurs. Le rôle de la raison est second : elle ne détermine pas la valeur, elle impose d'éviter ce que la Loi a déjà jugé qabīḥ. Une objection voisine, formulée dans la thèse de référence, va dans le même sens : l'argument ne prouve pas que la raison *détermine* la valeur, seulement qu'elle commande d'éviter ce qui est déjà jugé qabīḥ.",
        },
        {
          b: "rem",
          titre: "Ce qu'al-Ījī garde, ce qu'il écarte",
          t: "Al-Ījī suit l'orthodoxie de l'école en excluant tout rôle de la raison dans le ḥusn légal ; il emprunte la division d'al-Rāzī sans en suivre tous les détails. En particulier il refuse le ḥusn et qubḥ « semi-rationnels » d'al-Rāzī dans le légal. Trois définitions de ḥusn et qubḥ chez al-Rāzī et la place qu'il accorde à la perfection sont traitées dans « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa » et « Rāzī perfectionniste : vertu, perfection et prophétie ».",
        },
        {
          b: "retenir",
          t: [
            "Juwaynī : un sens naturel (plaisir, dommage) est hors débat ; le sens déontique est dans le débat.",
            "Ghazālī : la convenance est relative à l'agent, donc pas de valeur intrinsèque à ce niveau.",
            "Rāzī : énonce la division en trois sens avant al-Ījī et prouve par régression qu'il existe des choses aimées ou haïes pour elles-mêmes ; la raison ne fait qu'imposer d'éviter ce que la Loi a jugé qabīḥ.",
          ],
        },
      ],
    },
    {
      id: "intellect",
      titre: "Le rôle de l'intellect (ʿaql)",
      blocs: [
        {
          b: "p",
          t: "Dire que la Loi établit le ḥusn au troisième sens, c'est décider du rôle de l'intellect. Il faut d'abord savoir ce que les théologiens entendent par ʿaql. Tous s'accordent que l'intellect est la condition du *taklīf* : sans raison, pas de responsabilité légale. Al-Ījī rapporte deux définitions.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Al-Ashʿarī (selon al-Ījī)", t: "L'intellect est une certaine connaissance nécessaire, *ʿilm ḍarūrī* (connaissance primitive). Objection d'al-Ījī : si l'intellect est la connaissance nécessaire, il est soit identique à la connaissance, soit une de ses espèces ; dans les deux cas il n'a pas de réalité propre ; or on cherche une faculté." },
            { titre: "Al-Rāzī", t: "L'intellect est une disposition innée (*gharīza*), suivie de la connaissance des nécessaires (les premiers principes) quand les instruments de perception sont sains. Une faculté, non une connaissance : un innéisme dispositionnel." },
          ],
        },
        { b: "h", t: "Ce que la raison ne peut pas faire" },
        {
          b: "p",
          t: "Pour al-Ījī, la raison n'a aucun jugement (*ḥukm*) pour déterminer le ḥusn ou le qubḥ des choses : ce ne sont pas des propriétés réelles de l'acte, la Loi ne se borne pas à dévoiler, elle institue. Al-Jurjānī commente : il n'y a ni ḥusn ni qubḥ avant la Loi. Le raisonnement tient en quatre pas.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Ḥusn et qubḥ ne sont pas des propriétés réelles des actes.",
            "Ce qui n'est pas une propriété réelle ne peut être « lu » dans l'acte par la raison.",
            "La Loi attribue la valeur (elle ne la révèle pas seulement).",
            "Donc la raison n'a pas de statut de juge en la matière.",
          ],
        },
        {
          b: "p",
          t: "Le résultat est que, sans révélation, les humains ne peuvent savoir ce qui est ḥasan ou qabīḥ au troisième sens. La raison seule ne le détermine pas, puisque ces valeurs n'existent pas avant la Loi. Le détail de l'argument d'al-Ījī, ses objections et ses réponses sont l'objet du chapitre « Al-Ījī : la raison ne fonde pas la valeur ».",
        },
        {
          b: "rem",
          titre: "Une négation limitée",
          t: "La négation du rôle de la raison est donc limitée à un domaine : la valeur morale des actes *avant* la Loi, c'est-à-dire le sens 3. La question qui organise la suite est celle-ci : existe-t-il un autre type de ḥusn et qubḥ accessible à la raison sans loi religieuse ? Oui : les sens 1 et 2, et, chez al-Juwaynī et al-Rāzī, le sens prudentiel et le plaisir en soi.",
        },
      ],
    },
    {
      id: "constitutif-declaratif",
      titre: "Constitutif ou déclaratif ?",
      blocs: [
        {
          b: "p",
          t: "On peut enfin résumer le litige du troisième sens par un critère de partage : la Loi est-elle **constitutive** de la valeur (elle la fait) ou **déclarative** (elle la dévoile) ? Les ashʿarites tiennent le rôle constitutif de la révélation ; les muʿtazilites, un rôle déclaratif ou confirmatif : la valeur est dans l'acte, la Loi la signale et la confirme.",
        },
        {
          b: "def",
          titre: "thèse constitutive, thèse épistémique",
          t: [
            "Une thèse **épistémique** porte sur la connaissance : la Loi nous fait connaître une valeur qui était déjà là. Une thèse **constitutive** porte sur l'être de la valeur : la valeur *est* la louange ou le blâme de la Loi, elle n'existe pas avant elle.",
            "Ne confonds pas « la Loi est la seule source de connaissance du ḥusn » (épistémique) et « le ḥusn n'est rien d'autre que ce que la Loi loue » (constitutif).",
          ],
        },
        {
          b: "p",
          t: "Al-Juwaynī a lui-même relevé la confusion possible. La formule de ses collègues, « ḥusn et qubḥ ne se connaissent que par la Loi », est imprécise : elle laisse croire que la valeur existe et que la Loi seule nous la livre. Lui soutient que ḥusn et qubḥ n'ont pas d'existence séparée de la Loi : ils sont identiques à ce que la Loi loue chez celui qui agit et à ce qu'elle blâme. Ils ne sont séparables que par la conception, non dans la réalité (*Irshād*). La thèse ashʿarite est donc constitutive, non seulement épistémique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ashʿarites : la Loi constitue", t: "Pas de valeur avant la Loi. La valeur légale est la seule vraie valeur éthique des actes humains. Le bien, c'est l'obéissance ; le mal, la désobéissance." },
            { titre: "Muʿtazilites : la Loi déclare", t: "Les actes ont une valeur en eux-mêmes (ou par leurs aspects) ; la raison la connaît pour une large part ; la Loi la confirme et complète, là où la raison ne suffit pas." },
          ],
        },
        { b: "h", t: "Les arguments de chaque camp, en bref" },
        {
          b: "p",
          t: "Chaque camp a des raisons, que les chapitres suivants développent. Du côté ashʿarite, trois piliers (selon la reconstruction qu'en propose la thèse de référence) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La ligne est nette entre le Créateur, nécessaire, et la créature, contingente.",
            "L'intellect peut qualifier de bon ou de mauvais selon des perspectives, mais ne connaît pas la valeur ultime, que seule la révélation donne.",
            "Le contingent change : la valeur ne peut donc être intrinsèque ; bénéfice et dommage sont relatifs ; le vrai bénéfice est l'obéissance à Dieu, le vrai dommage la désobéissance.",
          ],
        },
        {
          b: "p",
          t: "Cela se reconstruit en un argument de la contingence de la valeur : ce qui est changeant n'est pas intrinsèque ; le bénéfice et le dommage changent selon les cas ; donc les valeurs fondées sur eux ne sont pas intrinsèques. Version fondée sur le commandement divin : les valeurs ultimes sont les injonctions divines ; seul Dieu les donne ; donc le bien est l'obéissance, le mal la désobéissance. La justification la plus simple est de statut : Dieu est créateur et propriétaire, nous sommes créés et serviteurs. Les ressources de cet argument (la contrainte et le choix) sont étudiées dans « Al-Ījī : la raison ne fonde pas la valeur ».",
        },
        {
          b: "p",
          t: "Du côté muʿtazilite, la thèse est celle du réalisme et du rationalisme éthiques : les valeurs sont des propriétés réelles des actes (dans l'acte même, ou dans des aspects nécessaires) et la raison les atteint sans le secours de la révélation. L'intuition en est ancienne : même qui ne connaît aucune Loi juge qu'il est mal de rendre un bienfait par l'ingratitude. Selon la lecture qu'en propose la thèse de référence, cette éthique rationnelle n'est pas pour autant indépendante de Dieu : Dieu a placé dans nos intellects la connaissance du bénéfice et du dommage, l'intellect est un instrument et non un souverain, et les obligations de Dieu sont fondées sur la justice et la sagesse. On distingue ainsi un réalisme éthique *théiste* (muʿtazilite) et un volontarisme (ashʿarite). Cette interprétation nuance l'idée d'une éthique entièrement autonome. Le détail des positions est dans « Les muʿtazilites : aspects et valeur objective » et « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) ».",
        },
        {
          b: "rem",
          titre: "Le dilemme d'Euthyphron",
          t: "L'objection classique à toute théorie du commandement divin est le dilemme de Platon (*Euthyphron*) : une chose est-elle bonne parce que Dieu l'ordonne, ou Dieu l'ordonne-t-il parce qu'elle est bonne ? Dans le premier cas, la valeur semble arbitraire ; dans le second, elle précède Dieu. Il est traité dans « Métaéthique, valeurs et faits » ; l'enjeu pour la théologie islamique est que la position ashʿarite prend la première branche et en assume le caractère contrefactuel (Dieu aurait pu ordonner autrement), tandis que la position muʿtazilite prend la seconde, mais rattache la valeur à l'intellect que Dieu a donné.",
        },
        {
          b: "p",
          t: "Le travail contemporain sur le sujet se situe dans cette discussion : John Hare, *God's Command* (Oxford, 2015) consacre un chapitre à ʿAbd al-Jabbār, à al-Ashʿarī et à al-Māturīdī ; Mariam al-Attar, *Islamic Ethics: Divine Command Theory in Arabo-Islamic Thought* (Routledge, 2010), étudie la théorie du commandement divin dans la pensée arabo-islamique.",
        },
        {
          b: "retenir",
          t: [
            "Constitutif (la Loi fait la valeur : ashʿarites) contre déclaratif (la Loi dévoile la valeur : muʿtazilites).",
            "Thèse épistémique (la Loi est la seule voie de connaissance) et thèse constitutive (la valeur n'existe pas avant la Loi) ne sont pas la même thèse ; al-Juwaynī soutient la seconde.",
            "Du côté ashʿarite, l'argument de la contingence ; du côté muʿtazilite, le réalisme éthique théiste.",
          ],
        },
      ],
    },
    {
      id: "ross",
      titre: "Un parallèle avec W. D. Ross",
      blocs: [
        {
          b: "p",
          t: "Pour faire comprendre ces notions à un lecteur formé à la philosophie morale anglo-saxonne, la thèse de référence rapproche les quatre sens de ḥasan de la distinction du philosophe écossais William David Ross, dans *The Right and the Good* (1930). Ross distingue trois notions fondamentales : le **right** (le juste, le droit), surtout appliqué aux actes ; le **good** en général ; le **morally good**. Il admet lui-même la difficulté de les définir.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Beau et désiré ↔ good (satisfaction du désir)", t: "Ce qui satisfait un désir ou éveille un plaisir esthétique : il correspond aux sens 1 (beau) et 4 (désiré) de ḥasan." },
            { titre: "Parfait ↔ good (excellent en son genre)", t: "Le *good* qu'on dit d'un bon menteur ou d'un bon outil : réussir dans ce qu'on fait. Il correspond au sens 2 de ḥasan (parfait, maîtrisé)." },
            { titre: "Bonne action ↔ right", t: "Le *right* appliqué aux actes correspond au sens 3 de ḥasan : l'action droite, charitable." },
            { titre: "Utile à l'intérêt humain ↔ good (servir un intérêt)", t: "Le *good* qui sert l'intérêt humain est, selon la thèse, celui qui convient à l'usage théologique : il rejoint la convenance à l'intérêt, deuxième sens technique d'al-Ījī." },
          ],
        },
        {
          b: "piege",
          titre: "Une aide pédagogique, non une identité de concepts",
          t: "Ce rapprochement est une analogie de lecture, non une équivalence : Ross écrit pour une autre question, dans une autre tradition. Ne dis donc pas que ḥasan « est » le *right* de Ross. Retiens seulement que, comme lui, les théologiens distinguent plusieurs emplois du mot « bon » avant de se demander lequel est en litige.",
        },
        {
          b: "p",
          t: "Une seconde analogie est suggérée. Les vertus du premier sens (justice, générosité, courage) peuvent être rapprochées des sept devoirs *prima facie* de Ross, connus par intuition : fidélité, réparation, gratitude, justice, bienfaisance, perfectionnement de soi, non-malfaisance. Mais ce sont des obligations que la raison reconnaît, non des qualités de perfection : le rapprochement ne vaut que comme parallèle. Les devoirs *prima facie* sont exposés dans « Déontologie et conséquentialisme » ; la place de Ross dans la lecture de l'éthique de ʿAbd al-Jabbār est examinée dans « Les muʿtazilites : aspects et valeur objective ».",
        },
      ],
    },
    {
      id: "lectures",
      titre: "Lectures de l'ashʿarisme",
      blocs: [
        {
          b: "p",
          t: "La lecture dominante de l'éthique ashʿarite, chez Majid Fakhry (*Ethical Theories in Islam*, 1991), George Hourani (*Reason and Tradition in Islamic Ethics*, 1985) et Eric L. Ormsby (*Theodicy in Islamic Thought*, 1984), fait dépendre les ashʿarites entièrement du commandement divin pour connaître ḥusn et qubḥ ; elle parle d'un volontarisme « rigide » et d'une stagnation du dogme éthique. La thèse de référence de ce chapitre (Mohammad Makdod, Université Ibn Haldun, Istanbul, 2022, consacrée aux arguments éthiques d'al-Ījī face aux muʿtazilites) la juge trop absolue : elle confond les trois sens.",
        },
        {
          b: "retenir",
          titre: "Thèse générale à retenir",
          t: [
            "Les arguments théologiques répondent à des questions éthiques sur la nature et la source des valeurs et leur lien avec les actes divins et humains.",
            "Al-Ījī reflète la position authentique de l'école ashʿarite et argumente de façon dialectique face aux muʿtazilites.",
            "Les trois divisions du ḥusn et du qubḥ sont d'origine rāzienne ; al-Ījī refuse le ḥusn et qubḥ semi-rationnels d'al-Rāzī ; seul le troisième sens est en litige, et son objet est la responsabilité légale.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // Niveau 1
    {
      id: "e01",
      niveau: 1,
      notions: ["termes"],
      type: "qcm",
      question: "Que désigne le mot « taqbīḥ » ?",
      options: [
        o("Le fait de rendre ou de juger une chose qabīḥ.", "Taḥsīn et taqbīḥ sont des noms d'action : rendre ou juger ḥasan, rendre ou juger qabīḥ.", true),
        o("La qualité de laideur ou de mauvaiseté d'une chose.", "C'est qubḥ, la qualité. Taqbīḥ est l'action d'attribuer cette qualité."),
        o("L'adjectif qui qualifie un acte mauvais.", "C'est qabīḥ, l'adjectif."),
        o("Le statut légal de l'obligatoire.", "L'obligatoire se dit wājib ; taqbīḥ ne désigne pas un statut légal mais un jugement."),
      ],
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["termes"],
      type: "vraifaux",
      affirmation: "Ḥusn et qubḥ sont les adjectifs ; ḥasan et qabīḥ sont les qualités correspondantes.",
      juste: false,
      pourquoi: "C'est l'inverse : ḥusn et qubḥ sont les qualités (beauté ou bonté, laideur ou mauvaiseté), ḥasan et qabīḥ les adjectifs.",
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["lexique"],
      type: "nombre",
      question: "Combien de sens lexicaux de ḥasan (beau, parfait, bonne action, désiré) la langue arabe distingue-t-elle ici ?",
      reponse: 4,
      pourquoi: "Quatre : le beau (surtout physique), le parfait ou maîtrisé, la bonne action opposée à la faute, le désiré.",
    },
    {
      id: "e04",
      niveau: 1,
      notions: ["lexique"],
      type: "qcm",
      question: "Dans « un ouvrage ḥasan », au sens de bien fait, maîtrisé, sans défaut, quel sens lexical de ḥasan est employé ?",
      options: [
        o("Le parfait, le maîtrisé (muʾtqan).", "Un ouvrage bien fait est parfait au sens technique : c'est le deuxième sens lexical.", true),
        o("Le beau à voir.", "Le premier sens est esthétique ; il s'agit ici de la réussite de l'exécution, non de l'apparence."),
        o("La bonne action opposée à la faute.", "Une œuvre n'est pas une action morale opposée à la faute (sayyiʾa)."),
        o("Le désiré par les sens.", "Le critère de la phrase n'est pas le désir qu'on en a, mais l'absence de défaut."),
      ],
    },
    {
      id: "e05",
      niveau: 1,
      notions: ["definition-legale"],
      type: "qcm",
      question: "Pour al-Ījī, un acte est qabīḥ quand…",
      options: [
        o("il nuit à l'agent.", "C'est le sens 2 (inadéquation à l'intérêt), rationnel et non disputé, qui n'est pas la définition légale."),
        o("la Loi l'interdit.", "C'est la définition légale, sens technique du terme chez les ashʿarites.", true),
        o("la raison y voit une injustice.", "C'est la position muʿtazilite : un jugement de la raison."),
        o("il est contraire à la nature.", "C'est encore le sens 2 (inadéquation à la nature), qui est concédé aux deux camps."),
      ],
    },
    {
      id: "e06",
      niveau: 1,
      notions: ["trois-sens"],
      type: "nombre",
      question: "Combien de sens de ḥusn et de qubḥ al-Ījī distingue-t-il ?",
      reponse: 3,
      pourquoi: "Trois : perfection et imperfection, convenance et disconvenance, mérite de louange et de blâme (avec récompense et châtiment).",
    },
    // Niveau 2
    {
      id: "e07",
      niveau: 2,
      notions: ["litige", "trois-sens"],
      type: "qcm",
      question: "Lequel des trois sens est le seul objet du litige entre ashʿarites et muʿtazilites ?",
      options: [
        o("Le troisième : mérite de louange et de récompense, de blâme et de châtiment.", "Seul ce sens oppose le légal (ashʿarites) au rationnel (muʿtazilites) : c'est « le lieu de la dispute ».", true),
        o("Le premier : perfection et imperfection.", "Il est connu par la raison, tous sont d'accord."),
        o("Le deuxième : convenance et disconvenance.", "Il est lui aussi concédé comme rationnel par les deux camps."),
        o("Les trois à égalité.", "Les deux premiers ne sont pas disputés ; seul le troisième l'est."),
      ],
    },
    {
      id: "e08",
      niveau: 2,
      notions: ["litige"],
      type: "vraifaux",
      affirmation: "Les ashʿarites nient absolument que la raison puisse connaître un quelconque ḥusn ou qubḥ.",
      juste: false,
      pourquoi: "Ils concèdent que la raison connaît la perfection et l'imperfection (sens 1) et la convenance à l'intérêt ou à la nature (sens 2). Ils nient seulement qu'elle connaisse le mérite de louange et de châtiment (sens 3).",
    },
    {
      id: "e09",
      niveau: 2,
      notions: ["trois-sens"],
      type: "qcm",
      question: "Laquelle de ces phrases relève du troisième sens (objet du litige) ?",
      options: [
        o("« Le savoir vaut mieux que l'ignorance. »", "C'est une perfection : sens 1."),
        o("« La douleur est un dommage. »", "C'est une disconvenance à la nature : sens 2."),
        o("« Celui qui vole mérite le châtiment. »", "Il s'agit du mérite de blâme et de punition : sens 3, objet du litige.", true),
        o("« La générosité est une perfection. »", "C'est un attribut de perfection : sens 1."),
      ],
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["volontarisme", "ancetres"],
      type: "qcm",
      question: "Al-Ashʿarī écrit, dans al-Lumaʿ, que le mensonge est qabīḥ parce que Dieu l'a rendu tel et que, s'Il l'avait rendu ḥasan, il le serait. Quelle thèse illustre cette phrase ?",
      options: [
        o("Le volontarisme théiste : la valeur dépend du décret divin, ce que montre le contrefactuel.", "La valeur du mensonge n'est pas nécessaire, elle dépend du décret : c'est l'exemple canonique de l'argument contrefactuel.", true),
        o("Le réalisme éthique : le mensonge est mauvais par nature.", "C'est la thèse muʿtazilite, que cette phrase nie."),
        o("La thèse des aspects : le mensonge est mauvais par son aspect d'injustice.", "La théorie des aspects est muʿtazilite et repose sur une propriété réelle de l'acte."),
        o("Le sens 1 : le mensonge est une imperfection.", "Cette phrase ne parle pas de perfection mais de la dépendance de la valeur à l'égard du décret."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["definition-legale"],
      type: "qcm",
      question: "Qui n'est ni ḥasan ni qabīḥ au sens légal, parce qu'il n'est pas un sujet légalement responsable ?",
      options: [
        o("Un animal (créature non rationnelle).", "Les valeurs légales ne s'appliquent qu'aux actes des mukallafūn ; l'animal n'est pas chargé d'obligations.", true),
        o("Un croyant adulte sain d'esprit.", "Il est un mukallaf : ses actes reçoivent un statut."),
        o("Un acte interdit.", "Un acte interdit est qabīḥ ; il n'est pas hors de la qualification."),
        o("Un acte obligatoire.", "Il est ḥasan, au sens du commandé."),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["intellect"],
      type: "vraifaux",
      affirmation: "Tous les théologiens s'accordent que l'intellect est la condition du taklīf.",
      juste: true,
      pourquoi: "L'obligation légale suppose la raison : sans intellect, pas de responsabilité. Le désaccord ne porte pas là-dessus, mais sur ce que l'intellect peut connaître comme valeur.",
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["constitutif", "ancetres"],
      type: "qcm",
      question: "Qui écrit : « Le ḥusn n'a pas d'existence séparée de la louange de la Loi : il lui est identique » ?",
      options: [
        o("Al-Juwaynī.", "Il précise que ḥusn et qubḥ sont identiques à ce que la Loi loue et blâme, non seulement connus par elle.", true),
        o("ʿAbd al-Jabbār.", "Le muʿtazilite ʿAbd al-Jabbār soutient que la valeur est dans l'acte, non qu'elle est identique à la louange de la Loi."),
        o("Al-Ghazālī, dans sa théorie de la convenance relative à l'agent.", "Al-Ghazālī parle de convenance relative à l'agent, non de l'identité de la valeur à la louange de la Loi."),
        o("Al-Rāzī, dans son argument par régression sur le plaisir.", "Cet argument établit un ḥusn naturel connu de la raison ; ce n'est pas l'identité constitutive."),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["razi", "trois-sens"],
      type: "qcm",
      question: "Qui énonce la division en trois sens avant al-Ījī, dont celui-ci hérite ?",
      options: [
        o("Al-Rāzī (m. 606/1210).", "Il énonce la division et délimite le litige dans al-Arbaʿīn ; al-Ījī hérite de cette division.", true),
        o("Al-Ashʿarī (m. vers 324/935).", "Il n'a pas élaboré le thème de façon systématique."),
        o("Al-Bāqillānī (m. 403/1013).", "Il écarte la valeur par attribut ou par aspect, mais ne formule pas la division en trois sens."),
        o("Al-Jurjānī, commentateur d'al-Ījī.", "Il vient après al-Ījī, dont il commente les Mawāqif."),
      ],
    },
    // Niveau 3
    {
      id: "e15",
      niveau: 3,
      notions: ["juwayni-ghazali", "trois-sens"],
      type: "qcm",
      question: "Pour al-Ghazālī (al-Iqtiṣād), le même acte peut être ḥasan pour Zayd et qabīḥ pour ʿAmr. À quel sens des trois renvoie cette relativité, et que prouve-t-elle ?",
      options: [
        o("Au sens 2 (convenance) ; elle montre qu'il n'y a pas de valeur intrinsèque à ce niveau.", "La convenance dépend de l'agent et de son intérêt : ce qui convient à l'un peut déconvenir à l'autre.", true),
        o("Au sens 1 (perfection) ; elle montre que la perfection est subjective.", "La perfection n'est pas relative à l'agent de la même manière : science et ignorance n'ont pas ce statut."),
        o("Au sens 3 (mérite) ; elle montre que le châtiment est arbitraire.", "Ce n'est pas du mérite qu'il s'agit ici, mais de la convenance à l'agent."),
        o("À aucun des trois ; il s'agit d'une définition légale.", "La définition légale ne varie pas selon l'agent : elle suit la Loi."),
      ],
    },
    {
      id: "e16",
      niveau: 3,
      notions: ["merite"],
      type: "vraifaux",
      affirmation: "Au troisième sens, tout acte du sujet responsable tombe soit du côté du commandé (obligatoire, recommandé, permis), soit du côté de l'interdit (ḥarām, makrūh) ; le permis étant placé du côté ḥasan, la partition est exhaustive.",
      juste: true,
      pourquoi: "C'est la partition retenue : le mubāḥ est rangé avec le commandé au sens large. Si on le laissait en dehors, la partition cesserait d'être exhaustive.",
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["definition-legale", "volontarisme"],
      type: "qcm",
      question: "Que montre l'exemple du jeûne du dernier jour de Ramadan et du jeûne du premier jour de Shawwāl ?",
      options: [
        o("Que deux actes matériellement semblables peuvent différer de statut seulement parce que la Loi les traite différemment.", "Aucun trait de l'acte ne distingue les deux : la différence de statut vient de la Loi, ce qui soutient la thèse constitutive.", true),
        o("Que le jeûne est toujours obligatoire.", "Le jeûne du premier Shawwāl est interdit : l'exemple dit le contraire."),
        o("Que la raison seule peut déterminer le calendrier des fêtes.", "L'exemple vise le statut d'un acte, non la détermination du calendrier."),
        o("Que le permis n'existe pas.", "L'exemple ne parle pas du mubāḥ."),
      ],
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["constitutif"],
      type: "qcm",
      question: "Dans le critère « constitutif ou déclaratif », quelle est la position ashʿarite sur le troisième sens ?",
      options: [
        o("Constitutif : la Loi fait la valeur, qui n'existe pas avant elle.", "Pour les ashʿarites, la révélation institue le ḥusn et le qubḥ.", true),
        o("Déclaratif : la Loi dévoile une valeur déjà présente dans l'acte.", "C'est la position muʿtazilite."),
        o("Sceptique : on ne peut rien dire de la valeur.", "Les ashʿarites ne suspendent pas leur jugement : ils affirment que la Loi institue la valeur."),
        o("Hybride : la raison et la Loi coopèrent à égalité pour fonder la valeur.", "Au troisième sens, la raison n'a pas de statut de juge pour les ashʿarites."),
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["constitutif", "ancetres"],
      type: "vraifaux",
      affirmation: "Al-Juwaynī juge exacte et suffisante la formule « ḥusn et qubḥ ne se connaissent que par la Loi ».",
      juste: false,
      pourquoi: "Il la juge imprécise : elle laisse croire que la valeur existe déjà et que la Loi seule nous la livre (thèse épistémique). Il soutient la thèse constitutive : ḥusn et qubḥ sont identiques à ce que la Loi loue et blâme.",
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["intellect"],
      type: "qcm",
      question: "Quelle objection al-Ījī adresse-t-il à la définition de l'intellect comme « connaissance nécessaire » (ʿilm ḍarūrī) ?",
      options: [
        o("Si l'intellect est cette connaissance, il lui est identique ou en est une espèce : il n'a donc pas de réalité propre, alors qu'on cherche une faculté.", "C'est l'objection : la définition ne retient pas ce que l'on cherche, une faculté.", true),
        o("Il n'existe aucune connaissance nécessaire.", "Al-Ījī ne nie pas qu'il y ait des connaissances nécessaires."),
        o("L'intellect est une connaissance acquise par spéculation.", "Cette réponse contredit la définition elle-même, sans en être l'objection d'al-Ījī."),
        o("Seule la révélation définit l'intellect.", "Al-Ījī n'avance pas cela ; l'objection est logique."),
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["intellect"],
      type: "qcm",
      question: "Comment al-Rāzī définit-il l'intellect, selon al-Ījī ?",
      options: [
        o("Une disposition innée (gharīza), suivie de la connaissance des nécessaires quand les instruments de perception sont sains.", "Une faculté, non une connaissance ; elle reçoit ensuite les premiers principes.", true),
        o("Une connaissance nécessaire, identique à la science.", "C'est la définition attribuée à al-Ashʿarī, que critique al-Ījī."),
        o("Le résultat de la révélation.", "L'intellect précède la Loi comme condition du taklīf."),
        o("La capacité de désirer le plaisir.", "Le désir n'est pas ce qu'on appelle ʿaql dans cette définition."),
      ],
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["merite"],
      type: "vraifaux",
      affirmation: "Selon al-Qarāfī, le blâme ici-bas est nécessaire pour que la définition du troisième sens s'applique.",
      juste: false,
      pourquoi: "Al-Qarāfī écarte cette nécessité : Dieu peut interdire et obliger sans blâme ici-bas, la sanction venant de la seule menace (waʿīd) ; il peut aussi avancer la punition dès cette vie. L'objet de la controverse est la responsabilité légale (muʾākhadha sharʿiyya).",
    },
    // Niveau 4
    {
      id: "e22b",
      niveau: 3,
      notions: ["ross"],
      type: "vraifaux",
      affirmation: "Le rapprochement de ḥasan avec la distinction de Ross (right, good, morally good) est une aide de lecture, non une identité de concepts.",
      juste: true,
      pourquoi: "Ross écrit pour une autre question et dans une autre tradition : les correspondances (beau et désiré, parfait, bonne action, utile à l'intérêt) servent à s'orienter, non à identifier ḥasan au right ou au good.",
    },
    {
      id: "e23",
      niveau: 4,
      notions: ["razi", "juwayni-ghazali"],
      type: "qcm",
      question: "Que conclut le premier argument par régression d'al-Rāzī (Maṭālib, 3/279) ?",
      options: [
        o("Que certaines choses (plaisir, joie, douleur, tristesse) sont aimées ou haïes pour elles-mêmes, jugement partagé par tous les esprits avec ou sans Loi.", "Si tout n'était aimé qu'à cause d'autre chose, la régression serait infinie ; elle est impossible ; donc il y a des fins aimées ou haïes en elles-mêmes.", true),
        o("Que le plaisir est interdit par la Loi.", "L'argument ne traite pas du statut légal du plaisir."),
        o("Que toute valeur est instrumentale.", "La conclusion est l'inverse : il existe des valeurs non instrumentales."),
        o("Que la raison détermine la valeur de tous les actes humains.", "Il s'agit d'un ḥusn naturel, non du mérite des actes devant la Loi."),
      ],
    },
    {
      id: "e24",
      niveau: 4,
      notions: ["razi"],
      type: "qcm",
      question: "Que reproche-t-on au second argument d'al-Rāzī (la raison exige d'éviter la punition, sinon régression de nécessités légales) ?",
      options: [
        o("Il ne prouve pas que la raison détermine la valeur, seulement qu'elle commande d'éviter ce qui est déjà jugé qabīḥ.", "La raison affirme alors une concomitance après que la Loi a fixé les valeurs : son rôle est second.", true),
        o("Il suppose que la régression à l'infini est possible.", "L'argument suppose au contraire qu'elle est impossible."),
        o("Il nie que la punition existe.", "L'argument ne nie pas la punition."),
        o("Il vient d'al-Ashʿarī, qui l'a déjà réfuté.", "L'argument est d'al-Rāzī (Maʿālim uṣūl al-dīn), et non d'al-Ashʿarī."),
      ],
    },
    {
      id: "e25",
      niveau: 4,
      notions: ["ancetres", "volontarisme"],
      type: "qcm",
      question: "Al-Bāqillānī écarte plusieurs candidats comme fondement de la valeur de l'acte. Lequel ne figure pas parmi eux ?",
      options: [
        o("Le décret de Dieu.", "C'est au contraire ce qu'il retient : décrire un acte de ḥusn ou de qubḥ, c'est mentionner ce que Dieu a fait ḥasan ou qabīḥ.", true),
        o("L'acte lui-même (son essence).", "Il l'écarte."),
        o("Un sens (maʿnā) qui subsisterait dans l'acte.", "Il l'écarte aussi."),
        o("Un aspect (wajh) saisi par l'esprit.", "Il l'écarte, ce qui vise la théorie muʿtazilite des aspects."),
      ],
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["juwayni-ghazali", "litige"],
      type: "qcm",
      question: "Pour al-Juwaynī, quel est le sens de ḥusn et de qubḥ qui n'est pas en débat et lequel l'est ?",
      options: [
        o("Pas de débat sur ce que la nature aime ou fuit (plaisir, dommage) ; débat sur la valeur liée à l'obligation légale (taklīf).", "C'est son taḥrīr maḥall al-nizāʿ : un sens naturel hors litige et un sens déontique dans le litige.", true),
        o("Pas de débat sur l'obligation légale ; débat sur le plaisir.", "C'est inversé."),
        o("Aucun sens n'est en débat.", "Le litige existe, mais il est limité au sens déontique."),
        o("Tous les sens sont en débat.", "Les sens naturels sont concédés."),
      ],
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["razi", "lectures"],
      type: "vraifaux",
      affirmation: "Al-Ījī reprend la division d'al-Rāzī en suivant tous ses détails, y compris son ḥusn et qubḥ semi-rationnels dans le domaine légal.",
      juste: false,
      pourquoi: "Il emprunte la division, mais suit l'orthodoxie de l'école en excluant tout rôle de la raison dans le ḥusn légal et refuse le ḥusn et qubḥ semi-rationnels d'al-Rāzī.",
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["constitutif", "volontarisme"],
      type: "qcm",
      question: "Dans l'argument de la contingence de la valeur (ce qui est changeant n'est pas intrinsèque ; le bénéfice et le dommage changent selon les cas ; donc…), quelle est la conclusion ?",
      options: [
        o("Les valeurs fondées sur le bénéfice et le dommage ne sont pas intrinsèques.", "Les deux prémisses donnent directement cette conclusion.", true),
        o("Les valeurs sont toutes arbitraires et sans fondement.", "L'argument ne conclut pas à l'arbitraire mais à l'absence d'intrinsécité."),
        o("Dieu est contingent.", "L'argument pose Dieu comme nécessaire."),
        o("La raison ne connaît aucune valeur.", "Elle connaît les sens 1 et 2 : la conclusion porte sur l'intrinsécité."),
      ],
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["ross"],
      type: "qcm",
      question: "Dans le rapprochement avec Ross, à quoi correspond le sens lexical « parfait, bien fait, maîtrisé » de ḥasan ?",
      options: [
        o("Au good qu'on dit d'une chose excellente en son genre (un bon menteur).", "C'est le good d'excellence ou de réussite, correspondant au sens 2 de ḥasan.", true),
        o("Au right appliqué aux actes.", "Le right correspond au sens de bonne action."),
        o("Au morally good seul.", "Le sens 2 de ḥasan est technique, non spécifiquement moral."),
        o("À la gratitude comme devoir prima facie.", "Les devoirs prima facie sont un autre parallèle, sans lien avec ce sens lexical."),
      ],
    },
    // Niveau 5
    {
      id: "e30",
      niveau: 5,
      notions: ["constitutif"],
      type: "qcm",
      question: "Un auteur écrit : « La Loi dévoile des valeurs déjà présentes dans les actes, mais l'intellect humain ne les voit pas sans elle. » Quelle thèse est-ce ?",
      options: [
        o("Une thèse épistémique : la Loi est la voie de connaissance ; elle n'est pas constitutive.", "La valeur préexiste (comme chez les muʿtazilites) ; seule la connaissance en dépend de la Loi. Ce n'est pas la thèse ashʿarite d'al-Ījī, qui est constitutive.", true),
        o("La thèse constitutive d'al-Juwaynī.", "Pour al-Juwaynī, la valeur n'existe pas avant la Loi."),
        o("La thèse muʿtazilite intégrale.", "Les muʿtazilites tiennent que la raison connaît beaucoup de valeurs : ici l'intellect est ignorant."),
        o("Une thèse sans rapport avec le sujet.", "Elle concerne exactement la distinction entre épistémique et constitutif."),
      ],
    },
    {
      id: "e31",
      niveau: 5,
      notions: ["lectures", "litige"],
      type: "qcm",
      question: "Des adversaires de l'ashʿarisme prétendent que les ashʿarites refusent même le jugement intuitif de la raison sur le ḥusn. Comment la thèse de référence répond-elle ?",
      options: [
        o("Par les textes : les ashʿarites concèdent les sens 1 et 2 comme connus par la raison.", "La négation est limitée au troisième sens ; les deux premiers sont reconnus rationnels.", true),
        o("En reconnaissant que l'objection est juste.", "La thèse la juge excessive."),
        o("En affirmant que la raison connaît tous les actes avant la Loi.", "Ce serait la position muʿtazilite, non celle des ashʿarites."),
        o("En supprimant la distinction des trois sens.", "C'est cette distinction qui permet la réponse."),
      ],
    },
    {
      id: "e32",
      niveau: 5,
      notions: ["volontarisme", "constitutif"],
      type: "vraifaux",
      affirmation: "Si qabīḥ signifie « interdit par la Loi » au sens 3, alors « la Loi interdit le mensonge parce que le mensonge est qabīḥ » revient à dire que la Loi l'interdit parce qu'elle l'interdit : l'explication est vide.",
      juste: true,
      pourquoi: "Dans la lecture constitutive, qabīḥ *est* l'interdit de la Loi : on ne peut le donner comme cause de cet interdit sans tourner en rond. C'est la face « Euthyphron » de la position ashʿarite : la valeur n'explique pas le commandement, elle en est le nom.",
    },
    {
      id: "e33",
      niveau: 5,
      notions: ["trois-sens", "litige"],
      type: "qcm",
      question: "Que montre l'argument d'Ibn Qayyim sur les deux premiers sens (ce qui est parfait est aimé de celui qui en connaît la perfection) ?",
      options: [
        o("Que les sens 1 et 2 se ramènent à l'accord ou au désaccord avec la nature de qui connaît.", "La perfection reconnue suscite l'attachement, l'imperfection reconnue l'aversion : un seul sens naturel.", true),
        o("Que le sens 3 est reconnu par la raison.", "L'argument ne touche pas au troisième sens."),
        o("Que la Loi est inutile.", "La Loi n'intervient pas dans cet argument."),
        o("Que les sens 1 et 2 sont des propriétés divines.", "Ils sont rapportés à la nature de celui qui connaît."),
      ],
    },
    {
      id: "e34",
      niveau: 5,
      notions: ["merite", "litige"],
      type: "qcm",
      question: "La définition du troisième sens (mérite de blâme ici-bas et de châtiment dans l'au-delà, de louange et de récompense) contient combien de composants distincts, avant les précisions d'al-Qarāfī ?",
      options: [
        o("Quatre : louange, récompense, blâme, châtiment.", "Deux paires, rangées dans deux ordres (ici-bas, au-delà) : d'où l'ambiguïté qu'il faut lever.", true),
        o("Deux : louange et blâme.", "Il y a aussi la récompense et le châtiment."),
        o("Six : les cinq qualifications et la Loi.", "Les cinq qualifications sont une autre classification, non les composants de cette définition."),
        o("Un seul : la responsabilité légale.", "Elle est la précision finale, non le contenu initial de la définition."),
      ],
    },
    {
      id: "e35",
      niveau: 5,
      notions: ["razi", "intellect"],
      type: "qcm",
      question: "Pourquoi la position d'al-Rāzī a-t-elle d'abord paru peu orthodoxe, et pourquoi cette lecture est-elle jugée trop absolue ?",
      options: [
        o("Parce qu'il semblait affirmer que la raison connaît le ḥusn et le qubḥ des actes humains en général ; en fait son ḥusn rationnel se limite à la concomitance après la Loi et à des sens naturels.", "Les arguments par régression établissent un ḥusn naturel et un lien second de la raison, non un jugement rationnel sur le mérite légal.", true),
        o("Parce qu'il refusait la Loi.", "Il ne refuse pas la Loi : il définit la valeur légale par elle."),
        o("Parce qu'il niait l'existence de l'intellect.", "Il définit l'intellect comme disposition innée."),
        o("Parce qu'il adoptait la théorie muʿtazilite des aspects.", "Ce n'est pas le sens de son raisonnement."),
      ],
    },
    {
      id: "e36",
      niveau: 5,
      notions: ["lectures", "trois-sens"],
      type: "qcm",
      question: "Pourquoi l'énoncé « les ashʿarites nient que la raison connaisse le bien et le mal » est-il un piège de lecture ?",
      options: [
        o("Parce qu'il ne précise pas de quel ḥusn et de quel qubḥ il s'agit : la négation ne porte que sur le troisième sens.", "Sans la distinction des trois sens, on attribue aux ashʿarites une négation qu'ils ne font pas.", true),
        o("Parce que les ashʿarites affirment que la raison connaît tout.", "Ils le nient pour le sens 3."),
        o("Parce que la raison n'est jamais mentionnée par eux.", "Ils parlent de l'intellect, le définissent et lui concèdent des sens."),
        o("Parce que le bien et le mal n'ont pas de traduction en arabe.", "L'arabe a ḥusn et qubḥ ; le problème est d'ambiguïté, non d'absence de mot."),
      ],
    },
  ],
};
