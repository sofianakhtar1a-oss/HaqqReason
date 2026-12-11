import type { Chapitre } from "../types";

export const commentaires: Chapitre = {
  id: "commentaires",
  titre: "Le Menteur dans les commentaires arabes",
  resume: "Les textes eux-mêmes : les premières discussions du kalām, Abharī et ses commentateurs, la critique d'al-Ṭūsī, le cycle d'al-Taftāzānī et l'argument éthique, Dawānī et Dashtakī, la lecture moghole ; arguments, objections et réponses.",
  notions: [
    { id: "sources", nom: "Les sources : œuvres, éditions, transmission" },
    { id: "khabar", nom: "La définition du khabar et les quatre objections d'al-Āmidī" },
    { id: "premiers", nom: "Al-Baghdādī et al-Āmidī : les deux premiers Menteurs" },
    { id: "pluriels", nom: "Sujets pluriels et solution stoïcienne par division" },
    { id: "structure", nom: "Le texte d'Abharī et sa structure : deux branches, une cible" },
    { id: "principes", nom: "Les principes de correspondance (P1), (P2) et la clôture bradwardinienne" },
    { id: "preuves", nom: "Les arguments C, D et E reconstruits" },
    { id: "tstar", nom: "Le schéma T* et la lecture par élimination" },
    { id: "critique", nom: "La critique d'Abharī par Ṭūsī et sa rétractation" },
    { id: "deux-faux", nom: "Les deux arguments du faux au vrai chez Ṭūsī" },
    { id: "ethique", nom: "L'argument éthique d'al-Taftāzānī" },
    { id: "cycle", nom: "Le Menteur en une phrase, le cycle et la solution d'al-Taftāzānī" },
    { id: "racine", nom: "Jadhr al-aṣamm : les explications du nom" },
    { id: "razi", nom: "Rāzī : aucune phrase n'existe" },
    { id: "inshaa", nom: "Khabar et inshāʾ, relation réelle et nafs al-amr chez Dawānī" },
    { id: "dashtaki", nom: "Les objections de Dashtakī et les réponses de Dawānī" },
    { id: "renforce", nom: "Le Menteur renforcé et la phrase « je ne suis pas apte à la vérité »" },
    { id: "moghol", nom: "Mīr Zāhid et la version moghole" },
    { id: "lectures", nom: "Dawānī ou les Moghols : les indices de l'historien" },
  ],
  sections: [
    {
      id: "textes",
      titre: "Les textes et leur histoire",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « Les solutions arabes et médiévales » donne la vue d'ensemble : les trois traditions, les familles de solutions, la comparaison. Celui-ci ouvre les textes. On y suit, auteur par auteur, ce que chacun dit, par quels arguments, quelles objections lui sont opposées et ce qu'il répond. Il vaut mieux avoir lu le premier d'abord ; rien n'en est répété ici.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Où Abharī traite le Menteur", t: "Dans les chapitres consacrés aux failles logiques (*mughālaṭāt*, les sophismes) de plusieurs ouvrages. L'exposé le plus long est dans *Kashf al-ḥaqāʾiq fī taḥrīr al-daqāʾiq* : il y propose une solution, la raffine en examinant des objections, puis la résume. Content de ce résumé, il le recopie, avec de légères variantes, dans *Khulāṣat al-afkār wa nuqāwat al-asrār* et dans *Tanzīl al-afkār fī taʿdīl al-asrār*. C'est ce dernier texte que critique al-Ṭūsī, et le seul qu'avaient étudié Alwishah et Sanson (2009) ; Zarepour (2020) lit aussi le *Kashf*, plus complet, ce qui explique en partie que leurs lectures divergent." },
            { titre: "Où Ṭūsī le reproduit", t: "Le *Taʿdīl al-miʿyār fī naqd Tanzīl al-afkār* (« Le raffinement des critères : critique des *Pensées inspirées* ») reproduit mot pour mot le passage d'Abharī avant de le critiquer. C'est la source principale pour connaître ce texte dans l'état où Alwishah et Sanson l'ont lu." },
            { titre: "Où Taftāzānī en parle", t: "Dans un court passage de neuf paragraphes du chapitre « L'intellect n'a aucun jugement sur le bien et le mal » du *Sharḥ al-maqāṣid* (partie IV). Le chapitre s'ouvre sur la thèse : la bonté et la méchanceté sont *sharʿiyān* à notre avis (fondées sur la loi révélée), *ʿaqlī* pour les mu'tazilites." },
            { titre: "Les traités de la querelle de Shīrāz", t: "De Dashtakī : une glose sur le « nouveau commentaire » du *Tajrīd* (dont un extrait est édité) et le traité *Risāla fī ḥall shubhat jadhr al-aṣamm*. De Dawānī : la glose correspondante et le traité *Nihāyat al-kalām fī ḥall shubhat jadhr al-aṣamm* (« Le dernier mot sur la résolution du sophisme de la racine sourde », jeu de mots avec « tout ce que je dis est faux »), son dernier mot dans la querelle. Tous sont réunis dans le recueil de douze traités de Qarāmalekī (2007). Pour l'histoire de l'échange : El-Rouayheb (2020) ; pour Dawānī et ses lecteurs moghols : Rezakhany (2018)." },
          ],
        },
        {
          b: "rem",
          titre: "le contexte de Shīrāz",
          t: "Les publications sur le Menteur se multiplient dans le monde islamique à partir du XIIIᵉ siècle. Peu avant 1500 apparaissent des traités indépendants (*risāla*) consacrés au seul Menteur : la période est plus vigoureuse que les précédentes, et son centre de gravité est l'Iran, puis l'Inde, du XVᵉ au XIXᵉ siècle. Les savants de Shīrāz se distinguent par le nombre de traités par auteur et la variété des solutions : Shams al-Dīn al-Khafrī (XVIᵉ siècle) en présente sept dans *Ḥayrat al-fuḍalāʾ* (« La perplexité des lettrés ») et critique Dawānī. Les apports moghols sont très peu étudiés, et leur lien avec la production iranienne l'est encore moins ; les savants indiens connaissaient pourtant le travail iranien et le prolongeaient. Le manuel de logique *Sullam al-ʿulūm* de Muḥibb Allāh al-Bihārī (début du XVIIIᵉ siècle), avec ses nombreux commentaires et gloses, est le vecteur de la discussion en Inde.",
        },
        {
          b: "rem",
          titre: "la formule arabe du Menteur",
          t: "La formule canonique est *kalāmī hādhā kādhib* (« cette phrase-ci que je dis est fausse »). Le principe de non-contradiction s'y dit *al-naqīḍān lā yajtamiʿān* (« deux contradictoires ne se réunissent pas »). Le mot *kalām* peut désigner un simple énoncé verbal (*lafẓ*) ou une phrase complète (*murakkab tāmm*) ; la lecture retenue ici est la seconde.",
        },
      ],
    },
    {
      id: "kalam",
      titre: "Les premiers textes : le Menteur contre la définition du khabar",
      blocs: [
        {
          b: "histoire",
          titre: "Al-Baghdādī et al-Āmidī",
          t: "Le plus ancien texte conservé sur le Menteur est l'*Uṣūl al-dīn* de ʿAbd al-Qāhir al-Baghdādī (vers 961-1037), mathématicien et théologien ash'arite, actif à Nīshāpūr et à Bagdad, contemporain d'Ibn Sīnā. Sayf al-Dīn al-Āmidī (1156-1233) enseigna à Bagdad, au Caire et à Damas ; son *Abkār al-afkār* réfute à la fois la falsafa et les mu'tazilites, et c'est dans *al-Iḥkām fī uṣūl al-aḥkām* (« La maîtrise des principes du droit ») qu'il rapporte une discussion mu'tazilite plus ancienne d'une génération. Le Menteur apparaît donc dans le kalām à la fin du IXᵉ ou au début du Xᵉ siècle, et l'on n'en connaît alors aucune trace en dehors du kalām.",
        },
        {
          b: "h",
          t: "La définition du khabar et ses quatre objections",
        },
        {
          b: "p",
          t: "Les mu'tazilites (al-Jubbāʾī, Abū Hāshim, al-Baṣrī, ʿAbd al-Jabbār) définissaient le *khabar* comme un discours « imprégné » de vérité et de fausseté. La phrase est à prendre au niveau de l'espèce : le genre « discours » se divise en espèces ; l'espèce *khabar* est celle dont chaque membre est vrai ou faux, comme le noir et le blanc traversent l'espèce « couleur ». Ce n'est pas dire que chaque *khabar* est à la fois vrai et faux : c'est une définition par la bivalence. Le même sens vaut pour al-Baghdādī : le *khabar* « au sens originel » se divise en vrai et faux.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Contre-exemples", t: "Des *khabar* qui ne sont ni vrais ni faux : la phrase à plusieurs sujets et le Menteur." },
            { titre: "2. Circularité", t: "Pour savoir ce qui est vrai ou faux, il faut déjà connaître le *khabar*, puisqu'est vrai ce qui s'accorde avec ce dont le *khabar* parle." },
            { titre: "3. Contradiction", t: "Si le *khabar* est imprégné de vérité et de fausseté, tout *khabar* serait à la fois vrai et faux." },
            { titre: "4. Parole de Dieu", t: "La parole de Dieu est un *khabar* ; elle ne peut pourtant pas être fausse." },
          ],
        },
        {
          b: "p",
          t: "À l'objection (3), on avait répondu que la définition porte sur l'espèce. Al-Āmidī n'est pas convaincu : la définition d'une espèce doit se vérifier dans chaque individu de l'espèce, sinon un individu existerait sans sa définition ; or aucun *khabar* individuel n'est à la fois vrai et faux, et le « et » de la définition n'est qu'une façon figurée de dire que les deux parties se répartissent. La même réponse vaut pour l'objection (4).",
        },
        {
          b: "h",
          t: "Les sujets pluriels",
        },
        {
          b: "p",
          t: "Le premier contre-exemple est la phrase « Muḥammad et Musaylima sont véridiques dans leur prophétie ». Elle ne peut être vraie (la prétention de Musaylima serait vraie) ni fausse (celle de Muḥammad serait fausse). Avec la définition de la vérité comme accord avec ce dont on parle, elle s'accorde avec l'un des sujets et non avec l'autre : il faut retoucher la définition de la vérité, ou la notion de sujet, ou celle de *khabar*. Chacun des mu'tazilites cités par al-Āmidī retouche l'une d'elles : Abū ʿAlī al-Jubbāʾī (début du Xᵉ siècle) pose que la phrase est vraie si et seulement si les deux sujets s'accordent avec le prédicat ; son fils Abū Hāshim, qu'elle vaut deux phrases évaluées séparément ; le qāḍī ʿAbd al-Jabbār (mort en 1025) que « vrai » et « faux » jugent le locuteur, non ce qu'il dit (« ce que tu as dit est vrai ou faux ») ; Abū ʿAbd Allāh al-Baṣrī juge l'objection fausse, la vérité s'appliquant aux deux sujets. Al-Āmidī ne rapporte aucune réponse mu'tazilite au Menteur lui-même ; cela peut tenir à ce que la solution d'al-Baghdādī était déjà la solution dominante.",
        },
        {
          b: "h",
          t: "Al-Baghdādī : une exception assumée",
        },
        {
          b: "p",
          t: "Il définit le *khabar* « au sens originel » comme se divisant en vrai et faux : est vrai ce qui s'accorde avec ce dont on rapporte (le *mukhbar ʿanhu*), faux ce qui est son opposé. Aucun *khabar* n'est à la fois vrai et faux, sauf un. Sa phrase-exemple est « je suis menteur ». Dite par quelqu'un qui n'a jamais menti, elle est fausse ; dite par un menteur, elle est vraie ; il en conclut qu'elle est vraie et fausse. Il ajoute qu'elle « a un sujet » : ce n'est pas un énoncé sans objet qu'on pourrait écarter pour cette raison, c'est donc bien une exception à la règle. Cette définition fait écho à Aristote (*De l'interprétation* 4) et à celle de l'*axiōma* stoïcien chez Sextus Empiricus ; sa solution est celle que défendra le dialéthéisme de Priest. Chrysippe, lui, avait écrit contre ce genre de solution (Diogène Laërce, VII, 197).",
        },
        {
          b: "h",
          t: "Al-Āmidī : un Menteur universel",
        },
        {
          b: "p",
          t: "Soit L : « toutes mes phrases déclaratives sont fausses », dite par quelqu'un dont c'est le seul *khabar*. L ne peut être vraie : alors toutes ses phrases, donc L elle-même, seraient fausses. L ne peut être fausse : alors toutes ses phrases seraient fausses, puisque L est la seule, et il aurait donc dit vrai en disant L. Donc ni vraie ni fausse : un contre-exemple à la définition. Sa réponse au Menteur tient en deux lignes : un *khabar* s'accorde ou non avec ce dont il parle ; dans le premier cas il est vrai, dans le second faux, car il est impossible de réunir deux contradictoires « dans l'affirmation ou dans la négation ». Il ne cherche pas à le résoudre, mais rejette nettement la solution d'al-Baghdādī.",
        },
        {
          b: "piege",
          titre: "une phrase ambiguë d'al-Āmidī",
          t: "« Il est impossible de réunir deux contradictoires dans l'affirmation ou dans la négation. » Lecture (i) : aucun *khabar* ne peut être à la fois vrai et faux. Lecture (ii) : ni à la fois vrai et faux (réunion affirmative), ni ni vrai ni faux (réunion négative : les deux contradictoires toutes deux niées). Dans la lecture (ii), al-Āmidī rejetterait aussi la solution « ni vrai ni faux », ce qui supposerait que quelqu'un l'ait défendue chez les premiers mu'tazilites. Les historiens en doutent : al-Āmidī rapporte soigneusement les désaccords, et il n'en signale aucun ici.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Baghdādī : particulier", t: "LB : « je suis menteur », équivalente à LP : « certaines de mes phrases sont fausses ». Hypothèse de fond : le locuteur n'a rien dit de faux avant, pour que la fausseté éventuelle ne vienne pas d'une autre phrase fausse. Conclusion : exception à la bivalence exclusive (aucun *khabar* n'est vrai et faux)." },
            { titre: "Āmidī : universel", t: "LU : « toutes mes phrases sont fausses ». Hypothèse de fond : LU est son seul *khabar*, pour que la vérité éventuelle ne vienne pas d'une autre phrase vraie. Conclusion : contre-exemple à la bivalence exclusive et à la bivalence inclusive (tout *khabar* est au moins l'un des deux)." },
            { titre: "Abharī : universel, daté", t: "Même universelle ; la seule phrase dite « en ce moment » : il rend explicite la restriction qu'al-Āmidī laissait lâche. Conclusion : vraie et fausse, comme chez al-Baghdādī, et non « ni vraie ni fausse »." },
          ],
        },
        {
          b: "rem",
          titre: "aucune de ces phrases n'est paradoxale seule",
          t: "LP peut être vraie sans paradoxe si le locuteur a dit autre chose de faux ; LU peut être fausse sans paradoxe s'il a dit autre chose de vrai : c'est l'hypothèse de fond qui produit le paradoxe. Al-Āmidī suit peut-être, en préférant l'universelle, les conventions de son temps, comme Abharī. Quant aux phrases universelles, rappelle que dans la logique arabe comme chez Aristote une universelle fausse a un contre-exemple ou un sujet vide (voir le chapitre « Les propositions » de la logique « La logique arabe classique (manṭiq) »).",
        },
        {
          b: "h",
          t: "La division stoïcienne et l'influence éventuelle des stoïciens",
        },
        {
          b: "p",
          t: "Diogène Laërce attribue à Chrysippe trois ouvrages : « Réponse à ceux qui résolvent le Menteur par la division », « Preuves montrant que les arguments indéfinis ne doivent pas être résolus par la division », « Réponse aux objections contre ceux qui condamnent la division des arguments indéfinis ». Résoudre « par division », c'est dire que dans « ce que je dis est faux » l'expression « ce que je dis » est un terme **indéfini** (au sens stoïcien : général, non singulier), qui peut renvoyer à n'importe laquelle des choses dites : la phrase serait vraie de l'une et fausse d'une autre, sans contradiction puisque ce ne sont pas les mêmes énoncés. Chrysippe lui-même rejette cette solution. Plusieurs historiens (Horowitz, Van Ess, Versteegh) relèvent des ressemblances de principes et de définitions entre les mutakallimūn et les stoïciens ; mais sur le Menteur le contraste est frappant : Chrysippe lui a consacré plusieurs livres, alors que le travail des premiers mutakallimūn est naïf et peu développé. Il est donc peu probable qu'ils aient disposé de sources stoïciennes sur ce point.",
        },
      ],
    },
    {
      id: "abhari",
      titre: "Abharī : l'inférence fautive et la condition de vérité",
      blocs: [
        {
          b: "histoire",
          titre: "Athīr al-Dīn al-Abharī",
          t: "Mathématicien, astronome, logicien et philosophe du XIIIᵉ siècle, il est l'auteur du *Hidāyat al-ḥikma* (« Guide de la philosophie » : logique, physique, métaphysique), très lu et commenté dans le monde islamique, et d'un commentaire de l'*Isagoge* de Porphyre (l'*Īsāghūjī*). La première traduction latine connue d'une de ses œuvres est une édition bilingue arabe-latine de ce commentaire, imprimée à Rome en 1625 : trop tardive pour avoir servi de passerelle vers la logique latine. Par rapport à ses prédécesseurs, il prend conscience du problème et veut le dissoudre : il appelle le Menteur un « sophisme difficile » (*mughāliṭa ṣaʿba*) et cherche l'inférence trompeuse qui produit le paradoxe, comme on cherche la faute dans un raisonnement.",
        },
        {
          b: "p",
          t: "Abharī range le Menteur sous le titre « la conjonction des deux contradictoires » (*jamʿ al-naqīḍayn*) : le sophisme prétend établir qu'une même phrase est vraie et fausse. Dans la traduction rapportée par Ṭūsī : celui qui dit « tout ce que je dis en ce moment est faux » dit un énoncé (*qawl*) vrai ou faux ; s'il est vrai, il est vrai et faux ; s'il n'est pas vrai, alors l'une de ses phrases en ce moment est vraie, à condition qu'il dise quelque chose ; mais il ne dit rien d'autre en ce moment : donc cette phrase est vraie et fausse.",
        },
        {
          b: "h",
          t: "Les trois exemples",
        },
        {
          b: "p",
          t: "**Premier exemple.** Un homme n'a jamais rien dit de vrai ; il déclare « chaque phrase que je dis est fausse », puis meurt. Ses phrases passées sont fausses par hypothèse ; la dernière est celle du Menteur. Si elle est vraie, ce qu'elle dit est le cas : toutes ses phrases sont fausses, elle comprise ; elle est vraie et fausse. Si elle est fausse, il n'est pas vrai que toutes ses phrases soient fausses : l'une est vraie ; les précédentes étant fausses, c'est elle-même ; elle est fausse et vraie. La mort sert à faire de cette phrase la dernière, donc la seule qui puisse être vraie.",
        },
        {
          b: "p",
          t: "*Objection.* Un tel homme ne peut pas exister (qui n'a jamais dit une vérité de sa vie ?), et d'une hypothèse impossible on peut tirer n'importe quoi, y compris une contradiction : le Menteur ne prouverait rien. Abharī change d'exemple. Zarepour remarque que l'impossibilité éventuelle serait seulement pratique, non logique ni métaphysique, mais Abharī ne l'argumente pas : il préfère une situation où l'objection n'a plus de prise.",
        },
        {
          b: "p",
          t: "**Deuxième exemple.** Zayd entre dans une maison, y dit une fausseté, puis « chaque phrase que je dis dans cette maison est fausse », et sort. Il n'a dit que deux phrases ; la première est fausse. La seconde : si elle est vraie, toutes les phrases dites dans la maison sont fausses, elle aussi ; si elle est fausse, l'une au moins des phrases dites dans la maison est vraie, ce ne peut être la première, c'est donc la seconde. Dans les deux cas, elle est vraie et fausse. La situation est banale : on ne peut plus répondre qu'aucun menteur de ce genre n'existe. Le **troisième exemple**, « tout ce que je dis en ce moment est faux », est la forme pure, sans circonstance.",
        },
        {
          b: "h",
          t: "La formalisation de Zarepour",
        },
        {
          b: "p",
          t: "Soit *S(x)* la propriété « x est dite par moi à ce moment ». Le Menteur L est la phrase qui dit que toutes les phrases *S* sont fausses : (A-def) L = ∀x (S(x) → FAUX(x)). La clause d'unicité (U) dit que L est dite par moi à ce moment et qu'aucune autre phrase ne l'est : S(L) ∧ ∀x (S(x) ↔ L = x). Alors L dit seulement que L est fausse : on retrouve un Menteur simple. « Moi » et « à ce moment » sont des indexicaux ; pour les éviter, on peut prendre pour *S* la propriété « être dit par quelqu'un qui dit L au moment où L est dit », ou n'importe quelle propriété que seule L possède. Si l'on raisonne sur des jetons de phrase (des occurrences datées) plutôt que sur des types, L ne peut être redite à d'autres moments, ce qui garantit que *S* ne convient qu'à elle.",
        },
        {
          b: "rem",
          titre: "quelles phrases comptent ?",
          t: "Abharī lit « chaque phrase que je dis à ce moment » au sens **externe** (*khārijī*) : l'universelle porte sur les phrases effectivement dites par le locuteur, non sur celles qu'il aurait pu dire. Si elle est fausse, il y a donc une phrase effectivement dite qui est vraie, et il n'y en a qu'une : le Menteur lui-même. Avec la lecture **essentielle** (*ḥaqīqī*), qui porte sur toutes les phrases possibles, l'argument ne marcherait pas. (Les deux lectures sont définies dans le chapitre « Paradoxes de la connaissance » ; elles reviennent dans le chapitre « Le vrai et le réel dans la tradition islamique » des Vérifacteurs.)",
        },
        {
          b: "h",
          t: "Où est la faille selon Abharī ?",
        },
        {
          b: "p",
          t: "Le raisonnement a deux branches : (1) si L est vraie, elle est vraie et fausse ; (2) si L est fausse, elle est vraie et fausse. Pour (2), il avait écrit : « si elle n'est pas vraie, alors il est nécessaire qu'une de ses phrases en ce moment soit vraie, tant qu'il exprime quelque chose ». Le sophisme, s'il y en a un, loge dans l'étape (3) : si L n'est pas vraie, alors l'une des phrases du locuteur est vraie (ou il ne dit rien du tout). C'est exactement ce qu'il refuse : « nous ne devrions pas concéder que si c'est faux, alors une de ses phrases est vraie ».",
        },
        {
          b: "thm",
          nom: "Le principe (4)",
          t: "Toute universelle fausse a un contre-exemple, ou son sujet est vide.",
          preuve: "« Tous les chiens ont quatre pattes » est fausse : il existe des chiens à trois pattes. « Toutes les licornes ont une corne » est fausse : il n'y a pas de licorne. Le second cas est nécessaire parce que, dans la logique arabe comme chez Aristote, une universelle suppose que son sujet n'est pas vide. Pour le Menteur, universelle fausse sans contre-exemple (il est la seule phrase) et sans sujet vide (le sujet contient au moins lui-même), le principe (4) donne que L est vraie quand elle est fausse. Le fardeau d'Abharī est donc de montrer que le Menteur est un cas où (4) ne s'applique pas.",
        },
        {
          b: "h",
          t: "La condition spéciale et les lectures de 2009",
        },
        {
          b: "p",
          t: "Pour y échapper, Abharī pose (5) : la vérité du Menteur consiste en la conjonction de sa vérité et de sa fausseté. On le lit comme un biconditionnel matériel, $v ↔ (v ∧ f)$, pour deux raisons. D'abord, pour dire qu'une chose en implique une autre, il emploie presque toujours des dérivés de la racine *l-z-m* ; *ʿibāra ʿan* est un autre mot. Ensuite, il affirme que la fausseté de la phrase implique la négation de ce en quoi sa vérité consiste ; or la fausseté d'une phrase n'implique pas, en général, la négation de ce que sa vérité implique : la phrase n'a de sens que si « consiste en » est une équivalence (Alwishah et Sanson l'avaient simplement traduit par « est »). Cette équivalence se tire de ce qu'il accepte déjà : (1) donne le sens →, et le sens ← est trivial (« vraie et fausse » implique « vraie »). Il ajoute (6) : si L est fausse, elle n'est pas à la fois vraie et fausse (ces statuts sont contradictoires) ; et il refuse (7) : de « pas à la fois vraie et fausse », on ne peut conclure « pas fausse, donc vraie ».",
        },
        {
          b: "piege",
          titre: "la faute de portée, selon Alwishah et Sanson (2009)",
          t: [
            "Le principe invoqué en (7) est que la négation d'une conjonction n'entraîne pas la négation de chaque conjoint : de $¬(p ∧ q)$ on ne tire ni $¬p$ ni $¬q$. Lu ainsi, Abharī semble commettre une faute de portée élémentaire.",
            "Mais la règle a des exceptions : de $¬(p ∧ q)$ on tire $¬q$ quand $p$ et $q$ sont logiquement équivalents (« pas à la fois p et p » donne « pas p »). Abharī n'a donc droit à (7) que si « L est vraie » et « L est fausse » ne sont pas équivalentes ; or c'est justement ce qui est en cause (pétition de principe). Et l'argument initial tient : L, universelle fausse, doit avoir un contre-exemple, et sa seule candidate étant elle-même, si elle est fausse, elle est vraie. Aucun maillon n'est une faute de portée. S'il réussit, les deux énoncés sont équivalents, et la négation de la conjonction entraîne bien la négation de chaque conjoint.",
            "Verdict de 2009 : la solution d'Abharī échoue. Verdict de Zarepour (2020) : l'enjeu est ailleurs, dans le schéma de vérité (voir plus bas).",
          ],
        },
        {
          b: "h",
          t: "Les deux sens de la vérité et la lecture bradwardinienne",
        },
        {
          b: "def",
          titre: "(P1) et (P2)",
          t: "(P1) *Condition suffisante* : si les choses sont comme une phrase les déclare, elle est vraie. (P2) *Condition nécessaire* : si une phrase est vraie, les choses sont comme elle les déclare. Ensemble, ils donnent la vérité par correspondance « minimaliste » (elle ne dit pas ce qu'est la vérité, seulement quand une phrase est vraie) et glosent le mot d'Aristote : « dire de ce qui est qu'il n'est pas, ou de ce qui n'est pas qu'il est, c'est dire faux ; dire de ce qui est qu'il est, et de ce qui n'est pas qu'il n'est pas, c'est dire vrai » (*Métaphysique*, Γ 7, 1011b25).",
        },
        {
          b: "p",
          t: "Voici un argument de remplacement pour la branche (2) : (8) le Menteur déclare qu'il est faux ; (9) supposons-le faux ; (10) alors les choses sont telles qu'il les déclare ; (11) donc il est vrai. Le passage de (10) à (11) repose sur (P1) ; la branche (1) repose sur (P2). Pour que (5) contredise (P1) sans contredire (P2) (donc sans contredire (1), donc (5) lui-même), il faut une théorie qui accepte (P2) et rejette (P1) : la vérité exigerait plus que « les choses sont comme la phrase le dit ». C'est ce que fait Bradwardine.",
        },
        {
          b: "ex",
          titre: "« Zayd est assis » chez Bradwardine",
          t: "Deux principes : (BSP) toute proposition signifie tout ce qui en découle ; (BTP) une proposition vraie signifie seulement ce qui est le cas. « Zayd est assis » signifie que Zayd est assis, mais aussi que quelque chose est assis et, point crucial, que « Zayd est assis » est vraie. Pour qu'elle soit vraie, tout cela doit être le cas, y compris sa propre vérité. Le Menteur, qui signifie sa fausseté et, par (BSP), sa vérité, signifie donc une contradiction : il est faux, comme toute contradiction.",
        },
        {
          b: "p",
          t: "Appliqué à Abharī : distinguons deux façons dont « les choses sont telles que la phrase le déclare ». Au sens **étroit**, ce que la phrase dit ordinairement ; au sens **large**, cela et tout ce qu'elle implique. Avec (BTP), (P1) est faux au sens étroit, vrai au sens large. Dans l'argument (8)-(11), le mot « déclare » glisse d'un sens à l'autre : (10) découle de (8) et (9) au sens étroit, mais ne soutient (11) qu'au sens large ; l'argument est équivoque. Cela donne aussi à Abharī une raison de rejeter (4) : une universelle peut être fausse de deux façons, par un contre-exemple (les choses ne sont pas comme elle le dit au sens étroit) ou parce que les choses ne sont pas comme elle le dit au sens large ; le Menteur n'a pas de contre-exemple, mais il est faux de la seconde façon. Quant à (5), on le lit ainsi : pour que les choses soient comme le Menteur le déclare au sens large, il faudrait qu'il soit vrai et faux ; il déclare largement une contradiction.",
        },
        {
          b: "rem",
          titre: "tentante, mais généreuse à l'extrême",
          t: "Cette lecture « proto-bradwardinienne » donne un sens à l'usage de (5), mais elle pousse la générosité à l'extrême, car ce que dit réellement Abharī, c'est qu'on ne peut inférer la négation d'un conjoint de la négation de la conjonction. Zarepour rejette d'ailleurs la parenté avec Bradwardine : le texte d'Abharī dit que la vérité du Menteur consiste en sa correspondance **uniquement** avec la conjonction de sa vérité et de sa fausseté, donc sans clôture de la signification. Il reconnaît avoir lui-même soutenu l'autre lecture en 2010 (avec Hodjati), avant de lire le *Kashf al-ḥaqāʾiq*, que Alwishah et Sanson n'avaient pas consulté.",
        },
      ],
    },
    {
      id: "zarepour",
      titre: "Abharī relu : le schéma de vérité en cause",
      blocs: [
        {
          b: "p",
          t: "Zarepour (2020) relit les textes d'Abharī en y cherchant moins une faute de portée qu'un rejet du schéma de vérité. Il reconstruit deux arguments, dont chacun mène du Menteur L à « vraie et fausse ». Notation : *VRAI(L)*, *FAUX(L)* ; (T) est le schéma « VRAI(x) ↔ x » ; « faux » se lit « non vrai ».",
        },
        {
          b: "h",
          t: "L'argument C : si L est vraie, elle est vraie et fausse",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Hypothèse : L est vraie.",
            "Par (T), L est vraie si et seulement si ce qu'elle dit est le cas ; avec l'hypothèse, ce qu'elle dit est le cas : toute phrase dite par moi à ce moment est fausse.",
            "Par (U), L est dite par moi à ce moment ; donc, en spécifiant, L est fausse.",
            "D'où : L est vraie et fausse. Par décharge de l'hypothèse : si L est vraie, elle est vraie et fausse.",
          ],
        },
        {
          b: "rem",
          t: "La seule moitié de (T) employée est celle qui va de « L est vraie » vers ce que L dit. On verra que c'est ce qui permet à Abharī de conserver cet argument tout en refusant l'autre.",
        },
        {
          b: "h",
          t: "L'argument D : si L est fausse, elle est vraie et fausse",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Hypothèse : L est fausse, c'est-à-dire non vraie.",
            "Par (T), L est vraie si et seulement si ce qu'elle dit est le cas ; en niant les deux membres, L est non vraie si et seulement si ce qu'elle dit n'est pas le cas. Avec l'hypothèse, ce que L dit n'est pas le cas.",
            "Ce que L dit, c'est que toute phrase dite par moi à ce moment est fausse. Que cela ne soit pas le cas signifie qu'une phrase dite par moi à ce moment est vraie.",
            "Par (U), cette phrase est L : L est vraie. D'où : L est vraie et fausse. Par décharge : si L est fausse, elle est vraie et fausse.",
          ],
        },
        {
          b: "piege",
          titre: "le pas décisif de l'argument D",
          t: "Dans l'argument D, le seul pas qui emploie (T) exige sa direction « si ce que la phrase dit est le cas, alors elle est vraie » (pour passer de « non vraie » à « ce qu'elle dit n'est pas le cas »). C'est la direction que le schéma d'Abharī abandonnera : voilà pourquoi il échoue sous son schéma, alors que l'argument C, qui n'emploie que l'autre direction, survit.",
        },
        {
          b: "p",
          t: "*Une confusion à éviter.* La traduction française de l'article de Zarepour décrit l'argument D comme celui qui montre que la vérité du Menteur implique la conjonction : c'est l'argument C qui montre cela ; l'argument D montre que la fausseté l'implique.",
        },
        {
          b: "h",
          t: "Pourquoi (T) est la seule prémisse touchée",
        },
        {
          b: "p",
          t: "L'argument D va de l'hypothèse « L est fausse » à « une phrase dite est vraie » en n'employant que trois ingrédients : les principes de la logique classique, la définition de L (A-def) et le schéma (T). Abharī ne conteste ni la logique classique, ni la définition de L. S'il refuse de conclure, il ne lui reste que (T). C'est pourquoi sa condition de vérité spéciale doit être lue comme un rejet de (T), même s'il ne le dit pas : il ne l'a jamais écrit, c'est Zarepour qui le déduit. On ne peut nier que « L est fausse » entraîne « une phrase dite est vraie » sans nier (T).",
        },
        {
          b: "h",
          t: "Les textes 5 et 6",
        },
        {
          b: "p",
          t: "Texte 5 (*Khulāṣat al-afkār*) : « Nous n'admettons pas que, si cette phrase est fausse, certaines de ses phrases soient vraies ; car sa vérité consiste en la conjonction de sa vérité et de sa fausseté, et la non-existence de cette conjonction n'entraîne pas qu'elle soit vraie. » Texte 6 (*Kashf al-ḥaqāʾiq*, à propos de l'exemple de la maison) : « Nous n'admettons pas que, si tout ce qu'il dit est faux, la vérité et la fausseté de cette phrase s'ensuivent. Car sa vérité consiste dans le fait d'être mise en rapport de correspondance avec la fausseté, c'est-à-dire une vérité et une fausseté ; sa fausseté est donc l'absence de cette correspondance, et elle implique l'absence de la conjonction de sa vérité et de sa fausseté. Ainsi, sa vérité et sa fausseté ne se manifestent pas ensemble. » La phrase « n'entraîne pas qu'elle soit vraie » vise exactement le passage de l'hypothèse « L est fausse » à « une phrase dite est vraie » dans l'argument D.",
        },
        {
          b: "piege",
          titre: "fait ou phrase ?",
          t: "Dans le texte 6, « la conjonction de sa vérité et de sa fausseté » est un **fait** : ce à quoi le Menteur doit correspondre pour être vrai (la métaphysique de sa vérité). Dans le texte 5, le même syntagme désigne une **proposition conjonctive** équivalente à « L est vraie » (une conséquence logique de la métaphysique précédente). Distinguer ces deux emplois évite de croire qu'Abharī se contredit d'un passage à l'autre.",
        },
        {
          b: "h",
          t: "Du cas particulier au schéma général",
        },
        {
          b: "p",
          t: "Soit (I) VRAI(L) ↔ L, instance de (T), et (II) VRAI(L) ↔ FAUX(L), conséquence de (I) et de la définition du Menteur (L équivaut à « L est fausse »). Abharī pose (III) VRAI(L) ↔ (VRAI(L) ∧ FAUX(L)). On tire (III) de (II) : si VRAI(L) ↔ FAUX(L), alors VRAI(L) ↔ (VRAI(L) ∧ VRAI(L)), donc ↔ (VRAI(L) ∧ FAUX(L)). L'inverse ne vaut pas sans (I). Comme Abharī nie (II) tout en affirmant (III), il ne peut accepter (I), donc (T).",
        },
        {
          b: "p",
          t: "Comment passer de cette condition au schéma ? Comme L est équivalente à FAUX(L), on peut remplacer FAUX(L) par L dans (III) et obtenir (V) VRAI(L) ↔ (VRAI(L) ∧ L). Abharī ne dit jamais pourquoi la vérité de L devrait faire partie de ce en quoi sa vérité consiste : il semble le supposer de toute phrase. Si c'est général, on obtient le schéma (T*) : pour toute phrase bien formée et apte à la vérité *x*, VRAI(x) ↔ (VRAI(x) ∧ x). C'est une reconstruction : Abharī ne l'écrit nulle part.",
        },
        {
          b: "table",
          f: ["v ↔ (v ∧ x)", "v → x", "(v → x) ∧ ¬(x → v)"],
          colonnes: "finales",
          legende: "Le schéma T* (première formule) équivaut à $v → x$ : la troisième formule, vraie quand $x$ est vraie et $v$ fausse, montre que la direction inverse n'est pas assurée.",
        },
        {
          b: "p",
          t: "*Effet sur les arguments.* Avec (T*), « VRAI(x) → x » reste acquis : c'est la direction qu'utilise l'argument C, qui reste valide, avec une légère révision. Mais on ne peut plus tirer ¬x de ¬VRAI(x) : le pas décisif de l'argument D n'est plus justifié, et la fausseté du Menteur n'entraîne plus sa vérité. Le Menteur est simplement faux : il signifie une contradiction (vrai et faux), qui ne peut jamais avoir lieu.",
        },
        {
          b: "p",
          t: "*Pourquoi sa fausseté n'entraîne pas sa vérité.* Si la vérité de L équivaut à « vraie et fausse » (E1), sa fausseté, négation de sa vérité, équivaut à la négation de « vraie et fausse » (E2), c'est-à-dire, par De Morgan, à « non vraie ou non fausse » (E3). Cette disjonction n'implique pas VRAI(L) : elle est même vraie dès que L n'est pas vraie. Si l'on lit « faux » comme « non vrai », la disjonction devient une tautologie, ce qui revient à dire que L est simplement fausse. (La traduction française de l'article écrit E3 sous la forme « FAUX(L) ↔ FAUX(L) ∨ VRAI(L) » : c'est une coquille, les négations ayant été perdues.)",
        },
        {
          b: "piege",
          titre: "« pas vrai » ne suffit pas",
          t: "Montrer par l'absurde que le Menteur n'est pas vrai (sa vérité entraînerait « vrai et faux ») ne suffit pas : il faut encore montrer que de sa fausseté on ne tire pas sa vérité (argument D). C'est ce second point que la condition de vérité spéciale d'Abharī doit bloquer.",
        },
        {
          b: "h",
          t: "Le cahier des charges et le principe (GT)",
        },
        {
          b: "p",
          t: "Si Abharī refuse (T), son schéma de remplacement doit (1) faire du Menteur une phrase simplement fausse ; (2) bloquer l'argument D ; (3) laisser valide l'argument C. Il ne l'énonce pas : il faut le reconstituer, et (T*) y répond. Abharī accepte le principe général (GT) (une phrase est vraie si et seulement si tout ce qu'elle signifie est le cas ; voir le chapitre « Les solutions arabes et médiévales ») mais refuse que le Menteur signifie seulement sa fausseté : il signifie la conjonction de sa vérité et de sa fausseté. Le rejet de (T) ne vient donc pas d'un rejet de (GT). Quand tout ce que dit le locuteur est faux, le Menteur est bien faux, mais cela ne suffit pas à le rendre vrai, car tout ce qu'il signifie (vrai et faux) n'est pas le cas. Alwishah et Sanson lisaient autrement : Abharī rejetterait la direction droite-gauche de « une phrase est vraie si et seulement si les choses sont comme elle les déclare ». Pour Zarepour, Abharī n'a de problème avec aucune des deux directions ; il nie seulement que le Menteur déclare uniquement sa fausseté.",
        },
        {
          b: "p",
          t: "Seconde justification de l'élimination. Soit un locuteur qui ne dit qu'une phrase : « chaque phrase que je dis est fausse ». Si (T) vaut, cette phrase est vraie si et seulement si chaque phrase dite par le locuteur est fausse. Supposons que chaque phrase dite soit fausse : par (T), cette phrase est vraie ; comme elle est la seule dite, elle est aussi fausse. Donc, avec (T), « tout ce que dit le locuteur est faux » entraîne « la phrase est vraie et fausse ». Or le texte 6 refuse précisément cette implication : Abharī n'accepte donc pas (T).",
        },
        {
          b: "h",
          t: "Objections modernes, réception, parenté avec Dawānī",
        },
        {
          b: "cartes",
          items: [
            { titre: "Objection ad hoc", t: "L'hypothèse que toute phrase signifie sa propre vérité n'est introduite que pour échapper au Menteur (Read, 2002) ; Benétreau-Dupin (2015) répond à cette accusation." },
            { titre: "Objection de circularité", t: "(T*) n'analyse pas la vérité : « vrai » figure des deux côtés de l'équivalence, on ne peut donc pas définir l'un par l'autre (Mills, 2008). Presque toutes ces critiques reposent sur le refus de l'hypothèse que toute phrase signifie sa vérité ; Abharī, Dawānī et Buridan ont des raisons de la juger défendable." },
            { titre: "La réception chez les logiciens", t: "Son élève Najm al-Dīn al-Kātibī (XIIIᵉ siècle) la juge entièrement défendable et la rapporte dans le *Jāmiʿ al-daqāʾiq*, dans son commentaire du *Kashf al-asrār* de Khūnajī et dans *al-Munaṣṣaṣ*, long commentaire du *Mulakhkhaṣ* de Fakhr al-Dīn al-Rāzī (mort en 1210). Quṭb al-Dīn al-Shīrāzī (XIVᵉ siècle) l'accepte et la défend dans son encyclopédie *Durrat al-tāj* et trouve aussi plausible celle d'al-Ṭūsī. À ne pas confondre avec Quṭb al-Dīn al-Rāzī al-Taḥtānī, autre logicien du XIVᵉ siècle." },
            { titre: "Même hypothèse chez Dawānī", t: "Dawānī admet aussi que toute phrase signifie sa propre vérité (voir plus bas). Rezakhany ajoute qu'il impose au moins deux autres conditions à une phrase apte à la vérité." },
          ],
        },
      ],
    },
    {
      id: "tusi",
      titre: "Ṭūsī : la critique d'Abharī, la rétractation, la solution",
      blocs: [
        {
          b: "p",
          t: "Ṭūsī cadre sa discussion comme une réponse à Abharī. Plan : (1) il cite mot pour mot le sophisme d'Abharī et note que d'autres l'ont déjà proposé (formule énigmatique : « avancé par plusieurs penseurs précédents ») ; (2) il dit comment on doit « arranger » le paradoxe, c'est-à-dire le générer correctement ; (3) il cite la solution d'Abharī ; (4) il la critique brièvement ; (5) il propose la sienne, qui repose sur deux choses : la distinction entre la négation (*nafī*) et la non-existence privative (*ʿadam*) de la vérité et de la fausseté, et une restriction des prédicats « vrai » et « faux ».",
        },
        {
          b: "h",
          t: "La critique de la condition spéciale",
        },
        {
          b: "p",
          t: "Quand Abharī dit que la vérité du Menteur est « considérée comme la conjonction de sa vérité et de sa fausseté », il veut dire soit que sa vérité est l'obtention de cette conjonction (ce que Ṭūsī refuse de concéder), soit que sa vérité est la nécessité de sa vérité du fait de sa fausseté : une condition conditionnelle (vraie si elle est fausse), dont le sens n'est pas clair. Peu importe, dit-il : quelle que soit la condition de vérité complexe qu'on attribue à L, le paradoxe se retrouve sans qu'on ait besoin de tirer d'une négation de conjonction la négation d'un conjoint : on peut argumenter directement que, si L est fausse, ce qu'elle dit d'elle-même, à savoir qu'elle est fausse, est vrai. Abharī ne réfute donc pas les arguments du faux au vrai, et ne montre pas que le paradoxe repose sur le sophisme qu'il décrit.",
        },
        {
          b: "h",
          t: "Une rétractation instructive",
        },
        {
          b: "p",
          t: "Ṭūsī commence par dire qu'il vaudrait mieux qu'Abharī écrive : si le Menteur est faux, alors ce qu'il déclare de lui-même (qu'il est faux) est vrai en même temps. Puis il se reprend : le déni de sa fausseté n'entraîne pas l'affirmation de sa vérité ; ce qui s'ensuit, c'est le déni de sa vérité. Il est impossible que le Menteur soit vrai (sa vérité entraîne sa fausseté) ; il n'est pas impossible qu'il soit faux, car sa fausseté suppose seulement la non-existence (*ʿadam*) de sa vérité. Les historiens notent que Ṭūsī accepte et rejette presque dans le même souffle l'inférence « faux donc vrai » : ils y voient une façon d'attirer l'attention sur un défaut qu'Abharī laisse sans explication.",
        },
        {
          b: "p",
          t: "Il prête alors à un adversaire fictif l'objection : « de même que sa vérité entraîne sa fausseté, sa fausseté entraîne sa vérité, car, si elle est fausse, ce qu'elle dit de soi, qu'elle est fausse, est vrai : le paradoxe est retrouvé. » C'est essentiellement l'argument d'Abharī, et celui que Ṭūsī lui avait lui-même opposé. D'où la nécessité, pour sa solution, de dire ce qui ne va pas dans ce « faux donc vrai ».",
        },
        {
          b: "h",
          t: "Deux arguments du faux au vrai",
        },
        {
          b: "def",
          titre: "(V), (F) et (P3)",
          t: "Ṭūsī pose, comme al-Baghdādī : (V) la vérité est un accord entre le *khabar* et ce dont on rapporte ; (F) la fausseté est un désaccord. Lus minimalement, (V) équivaut à (P1) et (P2) ensemble. Mais son argument exige plus : l'accord et le désaccord supposent deux termes distincts (voir le chapitre « Les solutions arabes et médiévales »). Il emploie aussi (P3) : si une phrase est fausse, le sujet de la phrase n'est pas comme elle le déclare.",
        },
        {
          b: "p",
          t: "*Argument 1 (rôle de sujet, « ce dont on rapporte »).* Si S est P, alors ce que la phrase « S est P » déclare de S, à savoir qu'il est P, est vrai : ce raisonnement s'appuie sur (P1), que Ṭūsī accepte. *Argument 2 (rôle de khabar).* Si « S est P » est fausse, le sujet n'est pas comme la phrase le déclare ; c'est (P3). Pour le Menteur L (« L est fausse ») : supposons que « L est fausse » soit fausse ; par (P3), L n'est pas fausse. Mais on ne peut aller de « L n'est pas fausse » à « L est vraie » sans (P1), c'est-à-dire sans revenir au rôle de sujet. Ṭūsī doit donc montrer qu'il existe une façon dont L peut n'être pas fausse sans être vraie : il le fait par l'auto-référence, dans le seul cas où le *khabar* et ce dont on rapporte coïncident.",
        },
        {
          b: "thm",
          nom: "Sa conclusion",
          t: "« Le premier *khabar* qui dit de lui-même qu'il est faux est vrai ou faux. S'il est vrai, il doit être faux, car il se déclare faux. S'il est faux, il doit être vrai, car, dit faussement, il deviendrait vrai : or cela est absurde. »",
          preuve: "Ṭūsī lit cela comme un argument qui réduit à l'absurde l'idée que les prédicats « vrai » et « faux » s'appliquent à un *khabar* identique à ce dont il est rapporté. Au lieu de choisir lequel des deux cas retenir, il en tire que ni l'un ni l'autre n'a de sens ici. Ce que Dashtakī et Dawānī lui reprocheront, c'est la généralisation à toutes les phrases auto-référentielles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Trois apports", t: "(1) Un Menteur singulier (« cette phrase est fausse ») : plus de choix entre universelle et particulière, plus d'hypothèses de fond à ajouter ; (2) un diagnostic : le paradoxe est un paradoxe d'auto-référence ; (3) l'identification de l'hypothèse qui engendre le problème : un énoncé peut, par nature, parler de n'importe quoi. Il est étrange qu'il n'applique pas sa solution aux Menteurs non singuliers de ses prédécesseurs." },
            { titre: "Une réserve historique", t: "Selon Alwishah et Sanson, aucun texte antérieur, dans aucune tradition, ne montre une analyse aussi poussée ni ne suggère que le Menteur soit un paradoxe d'auto-référence. Réserve : la tradition grecque ne nous est parvenue que par fragments, et aucun fragment n'indique une analyse par l'auto-référence ; Benson Mates notait déjà qu'on ne sait pas comment les logiciens de l'Antiquité tentaient de le résoudre." },
            { titre: "Ḥillī et Jurjānī", t: "Ibn al-Muṭahhar al-Ḥillī (mort en 1325), élève de Ṭūsī, reprend la solution de son maître dans *al-Asrār al-khafiyya fī l-ʿulūm al-ʿaqliyya*. Al-Sharīf al-Jurjānī (mort en 1413) a le même esprit, mais appuie sur la **référence** (*ishāra*) : ce qui désigne et ce qui est désigné sont identiques ; aucun Menteur n'est alors apte à la vérité." },
          ],
        },
        {
          b: "piege",
          titre: "des questions que Ṭūsī laisse ouvertes",
          t: [
            "Il ne traite pas directement les Menteurs de ses prédécesseurs : « tout ce que je dis en ce moment est faux » déclare-t-elle quelque chose d'elle-même ? Oui : elle fait partie de ce dont elle parle. Si l'on étend la solution à cette phrase, les embarras s'accentuent : « toutes les phrases déclaratives sont des phrases », qui parle d'elle-même, ne serait ni vraie ni fausse.",
            "Accepte-t-il qu'un *khabar* puisse par nature rapporter n'importe quoi ? S'il accepte la définition des mutakallimūn (le *khabar* obéit à la bivalence), il devrait conclure qu'une phrase auto-référentielle n'est pas un *khabar*, donc qu'elle ne déclare rien d'elle-même. Il paraît pourtant tenir le Menteur pour un *khabar* auquel « vrai » et « faux » ne s'appliquent pas.",
          ],
        },
      ],
    },
    {
      id: "taftazani",
      titre: "Taftāzānī : l'éthique, le cycle, la racine sourde",
      blocs: [
        {
          b: "histoire",
          titre: "Un polymathe persan",
          t: "Saʿd al-Dīn Masʿūd ibn ʿUmar al-Taftāzānī (1322-1390) est un savant persan aux talents très variés (grammaire, logique, théologie dialectique, droit, belles-lettres) et l'un des auteurs de manuels les plus lus de la logique tardive. Trois apports dans sa discussion : le premier cycle du Menteur ; le nom du sophisme, *al-jadhr al-aṣamm*, devenu son nom courant ; et un lien, qu'aucun autre auteur de la tradition n'établit, entre le paradoxe et le débat ash'arite-mu'tazilite sur le bien et le mal : le paradoxe lui sert à montrer que la raison, laissée à elle-même, tombe dans l'incohérence. Son passage compte neuf paragraphes ; Dawānī, Dashtakī et Khafrī ne citent que les paragraphes 4 à 9 (cycle, nom, solution, aveu), ce qui oriente leur lecture : ils comprennent l'aveu final comme un échec, alors que le contexte (paragraphes 1 à 3) laisse une autre lecture.",
        },
        {
          b: "def",
          titre: "sharʿī et ʿaqlī",
          t: "Dire que le bien et le mal sont **sharʿiyān**, c'est dire qu'ils reposent sur le commandement divin et ne sont connaissables que par la révélation (volontarisme divin, thèse ash'arite). Dire qu'ils sont **ʿaqlī** (mu'tazilites), c'est dire que la raison peut les connaître, parce qu'ils sont ancrés dans la nature des actes, ou dans les actes avec leurs conséquences ; on dit alors qu'ils sont **intrinsèques** (*dhātī*).",
        },
        {
          b: "p",
          t: "Le chapitre procède par réduction à l'absurde de la thèse mu'tazilite : si la raison seule pouvait juger du bien et du mal, on tomberait dans l'incohérence. Plusieurs arguments sont empruntés à Fakhr al-Dīn al-Rāzī (*al-Maṭālib al-ʿāliya*). Premier argument (déterminisme) : tous les actes humains étant déterminés par des causes antérieures, la raison seule ne pourrait leur attribuer ni bonté ni méchanceté ; or cette conséquence est jugée absurde ; il faut donc rejeter l'hypothèse de départ.",
        },
        {
          b: "h",
          t: "Le mensonge pour sauver un prophète",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si la méchanceté du mensonge était intrinsèque, elle vaudrait dans tous les cas, sans exception.",
            "Mais il existe un cas où l'on doit mentir : cacher le lieu où se trouve un prophète que l'on veut tuer.",
            "Dans ce cas, le mensonge est un devoir, donc il est bon.",
            "Donc la méchanceté du mensonge n'est pas absolue ; pour Taftāzānī, cela montre surtout que la raison tombe dans la contradiction : elle juge d'un côté que mentir est toujours mauvais, de l'autre que mentir pour sauver un prophète est bon.",
          ],
        },
        {
          b: "p",
          t: "L'argument n'est pas neuf : al-Ghazālī l'emploie (dans *Miʿyār al-ʿilm*, où il note que l'idée que la véracité est toujours bonne vient de l'habitude de voir qu'elle sert la plupart des fins, et dans *al-Qisṭās al-mustaqīm*, où le mensonge qui protège un saint n'est pas mauvais), puis Rāzī. Il vise la thèse du mu'tazilite ʿAbd al-Jabbār (mort en 1025), pour qui mentir est toujours et absolument mauvais (*al-Mughnī*, un volume sur le bien et le mal). *Objection mu'tazilite envisagée :* mentir reste mauvais, mais laisser mourir le prophète est pire ; on choisit le moindre mal, et le seul acte « bon » est le sauvetage ; autrement dit le mensonge est toujours mauvais, mais pas toujours blâmable, sa méchanceté pouvant être compensée par un bien plus grand. *Réplique :* le mensonge étant la cause nécessaire du sauvetage, il est requis lui aussi, donc bon ; même si l'on sépare l'acte de mentir et celui de sauver, les deux sont requis, donc bons. Le raisonneur est acculé à dire à la fois « mentir est toujours mauvais » et « ici mentir est bon ».",
        },
        {
          b: "rem",
          titre: "le Menteur comme arme de la théologie morale",
          t: "Le paradoxe a servi dans le débat éthique avant et après Taftāzānī : al-Ījī (*Sharḥ Mukhtaṣar al-Muntahā*) l'emploie pour montrer que dire vrai et mentir ne portent pas une valeur morale essentielle, et al-Fanārī conteste cet usage.",
        },
        {
          b: "h",
          t: "L'argument de « je mentirai demain »",
        },
        {
          b: "p",
          t: "Je dis aujourd'hui (t₁) : « Je mentirai demain. » Cas 1 : c'est vrai ; dire vrai est bon ; mais cela implique que demain (t₂) je mente, ce qui est mauvais : mon acte d'aujourd'hui est à la fois bon et mauvais. Cas 2 : c'est faux ; j'ai donc menti aujourd'hui, ce qui est mauvais ; mais cela implique que demain je ne mente pas, ce qui est bon : encore à la fois bon et mauvais. Dans les deux cas, la bonté et la méchanceté, qui sont contradictoires, se trouvent réunies dans un seul acte ; l'hypothèse qu'elles sont intrinsèques mène à l'absurde. La restriction « demain » fait que l'énoncé à t₁ vaut aussi pour t₂.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les prémisses cachées", t: "(T) dire la vérité est toujours bon ; (F) mentir est toujours mauvais ; (C) le bon et le mauvais sont contradictoires ; et deux principes de transmission : (EBB) si faire A entraîne de faire B et que B est mauvais, A est mauvais ; (EGG) si faire A entraîne B et que B est bon, A est bon. Cas vrai : t₁ est bon par (T) ; t₂, où l'on ment, est mauvais par (F) ; par (EBB), t₁ est mauvais. Cas faux : t₁ est mauvais par (F) ; t₂, où l'on dit vrai, est bon par (T) ; par (EGG), t₁ est bon. Taftāzānī ne défend aucune de ces prémisses." },
            { titre: "Le défaut", t: "Dire « je mentirai demain » n'implique pas, par soi, qu'on mente demain : cela ne l'implique que si ce qu'on dit est vrai. Or la vérité de ce qu'on dit à t₁ ne fait pas partie de ce qu'on *fait* à t₁ ; (EBB) et (EGG), pris tels quels, ne s'appliquent pas. Une version plus plausible porte sur la *bonté* de l'acte : si la bonté de ce que je fais à t₁ (dire vrai) entraîne que je fasse mal à t₂ (mentir), alors l'acte de t₁ est mauvais. Les modernes la jugent plus plausible mais non justifiée : elle suppose qu'un acte se juge d'après la vérité ou la fausseté de son contenu." },
            { titre: "Le Menteur en une phrase", t: "Pour abréger, Taftāzānī prend un seul énoncé : « la phrase que je prononce maintenant n'est pas vraie ». Sa vérité entraîne la non-existence de sa vérité, et réciproquement ; vérité et fausseté s'y trouvent donc réunies, donc, si la raison jugeait de la bonté d'après la vérité, le même acte serait bon et mauvais, au même moment. C'est la formulation « n'est pas vraie » (on dirait aujourd'hui un Menteur renforcé), non « est fausse »." },
            { titre: "Une parenté et une différence", t: "Sa formulation rappelle celle de Ṭūsī, qui avait le premier présenté le paradoxe en termes abstraits. Mais Ṭūsī veut le résoudre ; Taftāzānī s'en sert : ce qui l'intéresse est que la même phrase soit à la fois vraie et fausse, donc l'acte de la dire à la fois bon et mauvais. S'il prend son argument au sérieux, la phrase est vraie et fausse : sur ce point il est dans la ligne d'al-Baghdādī, non dans celle d'al-Ṭūsī, qui y voyait un sophisme à dissoudre." },
          ],
        },
      ],
    },
    {
      id: "cycle-solution",
      titre: "Taftāzānī : la solution par les deux rôles et son échec",
      blocs: [
        {
          b: "p",
          t: "Le cycle de la tradition (voir le chapitre « Les solutions arabes et médiévales ») admet une variante : s₁ peut aussi être « rien de ce que je dirai demain n'est vrai ». Il faut alors ajouter que la seule chose dite demain est s₂, comme dans le Menteur contingent d'Abharī ; sans cette clause, s₁ ne serait pas liée à s₂ et il n'y aurait pas de paradoxe. Le critère d'al-Ṭūsī ne s'applique pas à s₁ et s₂ : ce sont deux phrases distinctes, chacune parle de l'autre, chacune est donc une chose qui peut être vraie ou fausse, et le paradoxe reste. Précaution : Taftāzānī ne cite pas al-Ṭūsī et ne dit pas qu'il le réfute ; on ne sait s'il connaissait ce passage. C'est Dawānī, dans *Nihāyat al-kalām*, qui exploite ces cycles contre al-Ṭūsī et pour bâtir sa propre explication.",
        },
        {
          b: "h",
          t: "Les deux rôles d'une phrase",
        },
        {
          b: "p",
          t: "Chez Ṭūsī, une phrase joue deux rôles : phrase (« l'herbe est violette », fausse) ou sujet d'une phrase (« *l'herbe est violette* est fausse », vraie). Dans la seconde, la phrase G figure comme sujet : la fausseté est prédiquée de G, et la phrase est vraie ; il n'y a ni contradiction ni embarras. Elle ne surgirait que si l'on disait d'une même phrase, dans un même rôle, qu'elle est vraie et fausse. Taftāzānī reprend la distinction avec l'exemple du ciel. (B) « Le ciel est sous nous » : fausse. Sa fausseté est un fait sur (B), non une partie de ce que (B) affirme : c'est sa **condition du jugement** (*ḥālan li-l-ḥukm*), la valeur de vérité que doit porter toute proposition. (C) « *Le ciel est sous nous* est faux » : vraie ; ici la fausseté est ce qu'on affirme du sujet, c'est le **jugement** (*ḥukman*), et la valeur de vérité de (C) est la vérité, sa condition du jugement. Dans (C), vérité et fausseté sont réunies, mais l'une comme condition, l'autre comme jugement : pas de contradiction.",
        },
        {
          b: "argument",
          premisses: ["f → (¬f)"],
          conclusion: "¬f",
          legende: "L'argument du faux au vrai, version simple, sous l'hypothèse « L est fausse » ($f$) : (1) « L est fausse » est fausse ; (2) si « S est P » est faux, alors S n'est pas P ; (3) donc L n'est pas fausse ; (4) donc L est vraie. La prémisse résume (1)-(3) : de « L est fausse », on tire « L n'est pas fausse ». C'est une réduction à l'absurde : $f$ ne peut pas être vraie.",
        },
        {
          b: "p",
          t: "Selon les auteurs modernes, voici comment lire Taftāzānī. Dans la prémisse (1), la fausseté est la condition du jugement (la valeur que L porte) ; dans la conclusion (4), la vérité est le jugement (ce qu'on affirme de L). Ce ne sont pas deux conditions du jugement ni deux jugements sur la même chose : donc pas de contradiction. Le même traitement doit s'appliquer à l'autre cas (L supposée vraie : la vérité y est condition, la fausseté jugement) : on espère ainsi bloquer à la fois l'argument du faux au vrai et celui du vrai au faux. Avec des indices, « j » pour jugement, « c » pour condition : (1j) « L est faux (j) » est faux (c) ; (2j) pour tout S et P, si « S est P (j) » est faux (c), alors S n'est pas P (j) ; donc (3j) L n'est pas faux (j) ; donc, par la contradiction entre vrai (j) et faux (j), (4j) L est vrai (j). Mais vrai (j) et faux (c) ne sont pas contradictoires : on ne dérive aucun paradoxe. La ressemblance avec la distinction langage-objet / métalangage est lointaine : il n'y a pas de hiérarchie de niveaux. Le texte est difficile et cette lecture est une interprétation.",
        },
        {
          b: "h",
          t: "Pourquoi l'idée échoue",
        },
        {
          b: "p",
          t: "*L'abréviation.* Une phrase de la forme « A est B est C » attribue une propriété à un jugement et semble exprimer la condition du jugement ; une phrase « A est B » attribue une propriété à un objet et semble exprimer le jugement. Or L est l'abréviation de « L est fausse ». On peut donc écrire la prémisse (1) « L est fausse » est fausse aussi bien (1bis) L est fausse ; et la conclusion (4) L est vraie aussi bien (4bis) « L est fausse » est vraie. Le même énoncé peut prendre les deux formes : la forme ne dit plus quel rôle il joue.",
        },
        {
          b: "p",
          t: "*Sujet explicite et sujet caché.* Taftāzānī distingue deux manières de désigner la phrase dont on parle : explicitement (on la cite) ou de façon cachée (on la décrit sans la citer : « ce que j'ai dit hier est vrai »). Un évaluateur anonyme a proposé d'en faire un test : phrase à sujet explicite = condition du jugement ; phrase à sujet caché = jugement. Dans le Menteur, le test échoue, car le sujet explicite et le sujet caché sont la même phrase, et les prédicats intérieur et extérieur sont identiques (« est faux »).",
        },
        {
          b: "thm",
          nom: "Le défaut de la solution par les indices",
          t: "La prémisse (2) admet deux désambiguïsations également plausibles : (2j) si « S est P (j) » est faux (c), alors S n'est pas P (j) ; (2c) si « S est P (j) » est faux (c), alors S n'est pas P_c. Avec (1j) et (2c), on obtient que L n'est pas faux (c), puis que L est vrai (c) ; or L est faux (c) par hypothèse : L est vraie (c) et fausse (c), dans un seul rôle.",
          preuve: "Si le jugement que le ciel est sous nous est faux, alors, comme fait externe, le ciel n'est pas sous nous : la seconde précision est aussi plausible que la première. Pour sauver sa solution, Taftāzānī devrait donner une raison de retenir (2j) et de rejeter (2c) ; il n'en donne pas, et l'on ne voit pas laquelle il pourrait donner.",
        },
        {
          b: "p",
          t: "Ses successeurs de Shīrāz le citent avec condescendance. Dawānī écrit qu'il laisse sa solution de côté, puisqu'il en a lui-même signalé la faiblesse ; Dashtakī dit presque la même chose, la faiblesse étant évidente « pour les gens de compréhension » (*ulū l-albāb*, expression coranique : « ô vous doués d'intelligence », Coran 2:179) et l'auteur ayant dévié du bon chemin. Ils lui reconnaissent pourtant d'avoir ouvert la voie : les cycles qu'il introduit comptent dans la formation de la solution de Dawānī. Al-Khafrī (XVIᵉ siècle, *Ḥayrat al-fuḍalāʾ*) est le seul à dire ce qui cloche : « il faut que le seul sujet de cette proposition soit elle-même, ce qui implique la conjonction de la vérité et de la fausseté dans une seule proposition, impossible ». Les historiens modernes remarquent que l'objection n'est pas immédiate, car Taftāzānī ne parle pas de plusieurs sujets : elle est à lire comme une manière abrégée de dire que la distinction condition/jugement ne sépare pas deux sujets.",
        },
        {
          b: "h",
          t: "Que veut-il prouver ?",
        },
        {
          b: "p",
          t: "Si le Menteur est pour lui un argument contre le jugement de la raison sur le bien et le mal, deux lectures de l'aveu d'impuissance sont possibles. (i) La raison connaît bien le vrai et le faux, pas le bien et le mal : le Menteur n'est qu'une illustration de plus des incohérences où la raison tombe quand elle juge du bien ; mais alors l'échec à le résoudre lui est gênant, puisque la raison devrait juger sans incohérence du vrai et du faux. (ii) Le Menteur montre que le vrai et le faux, eux aussi, échappent à la raison seule : alors l'aveu d'impuissance fait partie de la thèse. Le texte ne tranche pas.",
        },
        {
          b: "rem",
          titre: "une lecture radicale, réservée",
          t: "Taftāzānī est un volontariste divin : le bien et le mal dépendent de l'ordre de Dieu. On peut se demander s'il va plus loin : la vérité et la fausseté elles-mêmes seraient fondées dans l'ordre divin et connues par la seule révélation (« volontarisme alèthique », de *alētheia*, vérité). Les auteurs jugent cette thèse très radicale et hésitent à la lui attribuer ; ils notent seulement que son maître Rāzī va dans ce sens quand il attaque la vérité et la fausseté pour ruiner le bien et le mal intrinsèques.",
        },
        {
          b: "h",
          t: "Rāzī : aucune phrase n'existe",
        },
        {
          b: "p",
          t: "Rāzī soutient qu'aucune phrase n'existe : une phrase parlée n'existe que syllabe après syllabe ; quand la deuxième syllabe est prononcée, la première a disparu ; à aucun moment la phrase complète n'existe ; ce qui existe à chaque instant, une syllabe, n'est pas une phrase. Or la vérité et la fausseté sont des propriétés des phrases ; donc rien n'est jamais vrai ni faux ; donc rien ne peut être bon ou mauvais *parce qu'il est* vrai ou faux (contre les mu'tazilites, pour qui dire vrai est bon et mentir mauvais). Que reste-t-il de « vrai » et « faux » ? Quand on entend une suite de syllabes, on comprend des significations et l'on forme une croyance ; si la phrase est fausse, la croyance formée est incorrecte, et « faux » ne veut rien dire d'autre : la vérité est une propriété des croyances suscitées, non des phrases. Question des auteurs modernes : qu'est-ce qu'une croyance correcte ? Si c'est une croyance qui correspond aux faits, la justesse est en partie intrinsèque et non fondée sur l'ordre divin, ce que Rāzī ne voudrait pas admettre ; s'il faut un ordre divin, la vérité devient *sharʿī* à son tour. Le texte ne tranche pas.",
        },
      ],
    },
    {
      id: "racine",
      titre: "Pourquoi « racine sourde » ?",
      blocs: [
        {
          b: "p",
          t: "Le nom du sophisme a été expliqué de trois façons par ʿIṣmat Allāh al-Bukhārī (XVIᵉ siècle, *al-Muntakhab min sharḥ risālat al-mughālaṭāt*), selon trois sens de *aṣamm*.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Le sens mathématique", t: "Pour les mathématiciens grecs et arabes, une racine « sourde » (irrationnelle) est une grandeur incommensurable, comme √2 (rapport entre la diagonale d'un carré et son côté) ou π (rapport de la circonférence au diamètre) : on ne peut l'écrire comme rapport de deux nombres, mais seulement l'approcher. Le grec *alogos* (« sans rapport, sans parole ») a été rendu en arabe par *aṣamm* (sourd, muet). Les plus brillants esprits n'arrivent pas à résoudre le sophisme, comme ils ne connaissent pas la racine irrationnelle d'un nombre tel que 11 ou 13 : on la calcule par approximation, mais sa vérité exacte échappe à l'homme. La tradition rapporte la louange : « gloire à Celui qui connaît la racine sourde, et nul autre » ; un texte de l'*Algèbre* d'al-Khwārizmī observe que seul Dieu sait la racine exacte." },
            { titre: "2. Le sens « solide »", t: "*Aṣamm* signifie aussi « solide », et même « colonne vertébrale ». « Racine » peut alors s'entendre au sens d'arracher à la racine : le sophisme ruine le principe de non-contradiction, qui est la racine, la colonne vertébrale de la logique. On voit par là que dès le XVIᵉ siècle les logiciens savaient que le Menteur touche ce principe." },
            { titre: "3. Le sens « sourd »", t: "Le nom viendrait de l'inventeur du sophisme, qui aurait été sourd. On disait que l'auteur était Ibn Kammūna (mort en 1284), philosophe juif de Bagdad, que ses adversaires traitaient d'hérétique. Al-Bukhārī écarte cette explication, qui ne cadre pas avec ce que dit Taftāzānī. Les historiens jugent l'attribution du paradoxe à Ibn Kammūna erronée (elle apparaît au XVIᵉ siècle) ; il n'est pas non plus établi qu'il ait été sourd." },
          ],
        },
        {
          b: "rem",
          titre: "deux conjectures",
          t: "(a) *Analogie de structure.* Comme un nombre rationnel est un rapport de deux entiers, la vérité est un accord de la phrase avec ce dont elle parle. La racine irrationnelle est une grandeur qui n'est aucun rapport ; le Menteur serait une phrase qui n'est ni en accord ni en désaccord. Cela expliquerait pourquoi Taftāzānī n'est pas satisfait de sa solution : poser qu'à chaque fois qu'on compare le jugement à sa condition on obtient une autre comparaison sans paradoxe, c'est comme prétendre « résoudre » π en construisant à chaque étape un autre rapport rationnel. (b) *Insaisissabilité.* Les mathématiciens arabes ont multiplié les algorithmes d'approximation rationnelle des racines irrationnelles : chaque approximation paraît rapprocher de la racine, mais celle-ci ne se laisse jamais atteindre ; de même, dès qu'on croit tenir le Menteur, il glisse entre les doigts (suggestion de Roshdi Rashed). Ces rapprochements sont spéculatifs, et l'article qui les rapporte le dit.",
        },
      ],
    },
    {
      id: "dawani",
      titre: "Dawānī et Dashtakī : rapporter ou produire",
      blocs: [
        {
          b: "histoire",
          titre: "La querelle",
          t: "Dawānī, qui a lu les cycles de Taftāzānī, compare avec une violence rare la solution de Dashtakī à celle de fermiers qui croiraient produire de l'ambre gris en ramassant des bouses de vaches plongées dans l'eau (un jeu de mots entre *baqar baḥrī*, « vache de mer », et *baqar*), et conseille au « parfumeur » de garder sa solution. Dashtakī, de son côté, trouve la distinction de Dawānī entre formes et contenus vide, et la compare aux habits neufs de l'empereur du conte. Les deux hommes sont les premiers à savoir que certaines phrases auto-référentielles sont vraies ou fausses sans paradoxe, ce que ni Ṭūsī, ni Ḥillī, ni Jurjānī ne savaient. Les œuvres de Dawānī sur le Menteur sont une glose (*ḥāshiya*) sur le *Sharḥ al-Tajrīd* de Qūshjī (mort en 1474), lui-même commentaire du *Tajrīd al-iʿtiqād* de Ṭūsī, et le traité *Nihāyat al-kalām* ; son *Sharḥ al-Tahdhīb* en traite aussi, mais autrement (voir plus bas).",
        },
        {
          b: "h",
          t: "La charpente de l'argument",
        },
        {
          b: "p",
          t: "(1) Une majeure : un principe qui précise pourquoi une phrase est un *khabar* ; (2) seuls les *khabar* ont une valeur de vérité ; (3) mineure : le Menteur ne satisfait pas (1) ; (4) par (1) et (3), il n'est pas un *khabar* ; (5) par (2) et (4), il n'est ni vrai ni faux. (1) et (2) pourraient fusionner en un seul principe sur ce qui donne une valeur de vérité ; tout le travail est dans la majeure et dans la mineure. Le paradoxe naît de ce que le Menteur *semble* un énoncé comme « Zayd est debout ». Dawānī change de terrain : il cherche un critère qui sépare les phrases ayant une valeur de vérité de toutes les autres, et montre que le Menteur, sous toutes ses formes, est du mauvais côté. Si cette thèse tient, le raisonnement qui conduit à la contradiction ne démarre pas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le principe d'identification", t: "Présent dans presque tous ses textes : un *khabar* rapporte une relation réelle (ou, formulation voisine, une relation « ancrée » dans le réel)." },
            { titre: "Le principe de justification", t: "Il explique ce que c'est pour un énoncé d'être capable d'être vrai ou faux : pour décrire quelque chose, il faut que ce quelque chose soit déjà déterminé." },
            { titre: "Le principe de signification", t: "Les énoncés impliquent essentiellement la vérité de leur contenu : un énoncé déclare sa propre vérité (voir ci-dessous)." },
          ],
        },
        {
          b: "h",
          t: "Khabar et inshāʾ",
        },
        {
          b: "def",
          titre: "khabar et inshāʾ",
          t: "Dans le **khabar**, la relation est abstraite (*intizāʿ*) du réel : l'énoncé la rapporte (*ḥikāya*) et peut y correspondre ou non. Dans l'**inshāʾ**, la relation est produite (*iḥdāth*) par celui qui parle, sans être abstraite de quoi que ce soit. Les noms le disent : *inshāʾ* est « faire exister », *ikhbār* « rapporter ce qui est ».",
        },
        {
          b: "ex",
          titre: "« J'ai vendu » et « Je vous déclare mari et femme »",
          t: "« J'ai vendu » dit par un vendeur qui accepte un prix (« Vendu ! ») ne décrit pas une vente passée : il produit la vente. « Je vous déclare mari et femme », dit par l'officiant, produit le mariage. Dans les deux cas la forme est celle d'un énoncé, mais l'intention n'est pas de décrire. Deux facteurs : l'intention de décrire (*ḥikāya*) et la production (*iḥdāth*) d'une relation. « J'ai vendu mon vélo hier », au contraire, rapporte un fait indépendant de la phrase.",
        },
        {
          b: "p",
          t: "Une même suite de mots peut être *khabar* ou *inshāʾ* selon l'intention : « Louange à Dieu » (*al-ḥamd li-llāh*) constate un fait (Dieu mérite la louange) ou accomplit une louange ; les formules de contrat (*alfāẓ al-ʿuqūd*) de même. On parle de phrase **transférée** (*manqūla*) quand une phrase de forme déclarative a son usage « transféré » vers la production d'une relation : si elle est *khabar*, elle rapporte un état de choses réel ; si elle est *inshāʾ*, elle vise à imprimer la relation dans l'esprit sans regard vers le réel. Dawānī traite donc le *khabar* non comme une suite de mots, mais comme une phrase prise avec son intention : la valeur de vérité tient à la phrase interprétée. Pour la solution, le seul sens de *khabar* qui compte est « ce qui a une valeur de vérité ».",
        },
        {
          b: "rem",
          titre: "la distinction est stricte, mais elle a une limite",
          t: "Dès qu'une phrase produit ce qu'elle prétend décrire, elle n'est pas un *khabar*, quelle que soit sa forme. Le critère « produit par celui qui parle » est clair pour les formules de contrat et les déclarations ; il l'est moins pour les questions et les souhaits : l'interprète reconnaît ne pas savoir comment il s'y applique.",
        },
        {
          b: "h",
          t: "Les deux conditions et la relation réelle",
        },
        {
          b: "p",
          t: "Pour qu'une phrase ait une valeur de vérité, il faut (1) l'intention de décrire et (2) que ce qu'on décrit ne soit pas produit par l'acte de décrire : « il est dans la nature du rapport que le rapporté soit individualisé dans le réel indépendamment de l'acte de rapporter ». Le dessinateur à qui l'on demande une image qui dépeint cette image même fait une demande vide de sens : on ne peut dessiner l'image d'une image qu'on n'a pas encore dessinée. Dawānī y voit une nécessité de la notion même de « rapporter ». Dans le Menteur, la valeur de vérité rapportée n'est déterminée que par le rapport lui-même : il n'y a pas de rapport, donc ni vérité ni fausseté. Une **relation réelle** (*nisba wāqiʿiyya*) est donc une relation non produite par l'énoncé ni par l'acte de pensée qui prétend la décrire ; elle est indépendante de la considération de quiconque (*ghayr iʿtibārī*). Ce n'est pas l'indépendance d'une chaise : les vérités mathématiques, logiques ou contrefactuelles sont indépendantes de l'esprit au sens où elles ne dépendent pas de lui pour être vraies. Dawānī n'attache d'ailleurs pas d'importance au mot « relation » : on pourrait le remplacer par « identité » (*ittiḥād*), et Dashtakī objectait que sujet et prédicat sont identiques dans la réalité ; les deux adversaires finissent par dire plus simplement « quelque chose de réel » (*amr wāqiʿ*).",
        },
        {
          b: "def",
          titre: "nafs al-amr et wāqiʿ",
          t: "**Nafs al-amr** : la chose même telle qu'elle est en elle-même, indépendamment de toute hypothèse (*farḍ*) ou considération. Son existence est primaire (*aṣlī*, hors de l'esprit) ou « d'ombre » (*ẓillī*, dans l'esprit) : le concept de « nombre pair » existe dans l'esprit, et la vérité « 4 est pair » est *nafs al-amr* bien qu'aucun 4 ne soit une chose dans le monde. Pour les logiciens, **wāqiʿ** et *nafs al-amr* sont deux noms de la même chose (c'est ce que disent, pour fixer le sens, les dictionnaires de termes techniques postérieurs : le *Kashshāf iṣṭilāḥāt al-funūn* de Tahānawī, vers le milieu du XVIIIᵉ siècle, et le *Sirāj al-mīzān* de Rāmbūrī, XIXᵉ siècle). D'où la formule : une relation réelle est une relation que l'on peut dire vraie ou fausse sans dépendre de la pensée de personne, autrement dit une relation que la tentative de la décrire ne produit pas. Le chapitre « Le vrai et le réel dans la tradition islamique » de la logique « Vérifacteurs » les étudie pour eux-mêmes.",
        },
        {
          b: "piege",
          titre: "wāqiʿī ne veut pas dire « actuel »",
          t: "« Actuel » s'oppose à « potentiel » et vise ce qui existe concrètement hors de l'esprit. Or beaucoup de choses *wāqiʿī* ne sont pas concrètement actuelles : l'impossibilité d'un cercle carré est *wāqiʿī* (indépendante de l'esprit) sans que le cercle carré existe. Mieux vaut « réel », au sens de *nafs al-amr*.",
        },
        {
          b: "argument",
          premisses: ["i → d", "m → i", "¬d"],
          conclusion: "¬m",
          legende: "Une objection de fond : $i$ = « le fait est indépendant de l'esprit », $d$ = « le fait ne dépend pas de l'esprit pour exister », $m$ = « « Untel pense » est un khabar ». Le fait que quelqu'un pense dépend de l'esprit (¬d) et pourtant « Untel pense » est un énoncé authentique : le critère, pris tel quel, exclurait à tort les énoncés sur les états mentaux. Réponse : le critère se lit « indépendant de l'acte d'énonciation ou de considération qui le décrit », et l'existence mentale (*wujūd dhihnī*) y trouve sa place ; le fait que Zayd pense existe même si personne ne le dit. (Khafrī, de son côté, conteste déjà la condition : pour être un *khabar*, il n'est pas nécessaire que ce qu'on décrit soit indépendant de toute considération.)",
        },
        {
          b: "h",
          t: "Ce que signifie une phrase déclarative : (T*) chez Dawānī",
        },
        {
          b: "p",
          t: "D'après le texte 7 de Dawānī, le signifié (*madlūl*) d'une phrase déclarative est la relation entre le sujet et le prédicat, elle-même une relation à la vérité. Une phrase déclarative signifie donc deux choses : (1) la relation sujet-prédicat ; (2) la relation de cette première relation avec la vérité. Elle attribue son prédicat à son sujet **et** s'attribue à elle-même la vérité ; sa condition de vérité a alors la forme de (T*), VRAI(x) ↔ (VRAI(x) ∧ x). Dans le texte 8, le sens d'une phrase est la vérité de la relation déclarative complète ; mais le Menteur signifie sa propre fausseté (la relation de fausseté sur la relation sujet-prédicat) ; il ne signifie donc pas sa vérité : ce n'est pas une phrase déclarative, puisque toute phrase de ce type doit signifier sa propre vérité. Abharī et Dawānī tirent ainsi de la même hypothèse deux conclusions différentes (voir le chapitre « Les solutions arabes et médiévales »).",
        },
        {
          b: "h",
          t: "L'objection de Dashtakī et les réponses de Dawānī",
        },
        {
          b: "argument",
          premisses: ["a → r", "¬r"],
          conclusion: "¬a",
          legende: "Dashtakī résume Dawānī : (P1) seules les phrases qui rapportent une relation réelle sont vraies ou fausses ; (P2) le Menteur ne rapporte rien de réel, il « tourne sur lui-même » ; donc il n'est ni vrai ni faux. Avec $a$ = « il a une valeur de vérité » et $r$ = « il rapporte une relation réelle ». Dashtakī attaque (P2), non (P1) : si « ne parler que de soi » ôtait la relation réelle, « cette phrase est composée » n'aurait pas de valeur, alors qu'elle est vraie.",
        },
        {
          b: "p",
          t: "Dashtakī : (a) si Zayd dit « ce que je dis aujourd'hui est composé » (ou « est une chose », ou « a eu lieu aujourd'hui ») et ne dit rien d'autre ce jour-là, sa phrase est vraie ; (b) s'il dit « est un terme simple » (ou « n'est pas une chose », ou « a eu lieu hors d'aujourd'hui »), elle est fausse ; (c) pourtant toutes ces phrases portent sur elles-mêmes, comme le Menteur ; (d) donc l'auto-référence ne suffit pas à ôter la valeur de vérité. La clause « et rien d'autre ce jour-là » est essentielle à la valeur de la phrase. Dawānī soigne la majeure de son argument mais n'explique jamais aussi nettement la mineure : qu'est-ce qui, dans le Menteur, l'empêche de rapporter une relation réelle ? Le coupable ne peut pas être la seule auto-référence ; c'est ce vide que l'objection exploite.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Première réponse", t: "« Cette phrase est composée » (*hādhā l-kalām muʾallaf*) et « n'est pas composée » sont sans doute des *khabar*, vrai le premier, faux le second, malgré l'auto-référence ; la différence est qu'il y a, pour eux, une relation réelle entre sujet et prédicat ; dans le Menteur, il n'existe pas de relation réelle qui puisse être rapportée. Le Menteur a la forme d'un *khabar* sans en avoir la réalité, tout comme « J'ai vendu » et « J'ai acheté » prononcés pour conclure un marché." },
            { titre: "« Chaque énoncé est vrai ou faux »", t: "Cette phrase s'inclut dans son propre sujet, et le rapport s'identifie au rapporté (*ittiḥād*) ; mais la relation entre son sujet et son prédicat existe indépendamment de ma pensée actuelle : tout autre penseur qui la considérerait la trouverait, et elle subsisterait même si elle n'était jamais énoncée. Dans le Menteur, la relation n'existe que dans l'esprit de qui le prononce. (*Naqḍ* désigne dans l'art de la controverse, *ādāb al-baḥth*, l'objection qui produit un cas où le principe de l'adversaire échoue.)" },
            { titre: "Formes et contenus", t: "Il ne suffit pas qu'une phrase ait la forme (*ṣūra*) d'un *khabar* pour en être un : elle doit être exempte de certains contenus. Le contenu particulier (*khuṣūṣiyya*) du prédicat « faux » est impliqué dans le fait que le Menteur n'a pas de valeur. Test de substitution : dans « cette phrase est fausse », change « fausse » en « composée » et tu obtiens une phrase vraie : ce n'est donc pas l'auto-référence mais le prédicat qui joue. Un prédicat de vérité n'est pas toujours fatal : « chaque énoncé est vrai ou faux » tire sa valeur de la nature des énoncés ; « cette phrase est fausse » ne la tire que d'elle-même." },
            { titre: "Le Véridique", t: "Dawānī applique le même traitement à « cette phrase est vraie » et à la phrase en cycle de trois temps : sans fondement (*intihāʾ*) dans une relation réelle. Une phrase est **ancrée** quand elle ne rapporte pas directement une relation réelle mais le fait par des intermédiaires : « ce que dira Zayd demain est vrai » est ancrée si ce que Zayd dira demain porte sur le réel. Les phrases du cycle, qui se renvoient les unes aux autres sans jamais aboutir à une relation réelle, ne sont ancrées nulle part." },
          ],
        },
        {
          b: "h",
          t: "Le Menteur renforcé",
        },
        {
          b: "p",
          t: "Dawānī retourne le Menteur renforcé contre Dashtakī : (P1) le Menteur dit que toutes les instances de son sujet (dont lui-même) sont fausses ; (P2) Dashtakī pose que le Menteur n'est ni vrai ni faux ; (P3) donc ce que dit le Menteur de lui-même (qu'il est faux) n'est pas le cas ; (P4) donc le Menteur dit autre chose que le réel, donc il est faux ; contradiction avec (P2). Conclusion : « ni vrai ni faux » ne dissout pas le sophisme sans l'explication supplémentaire qu'il donne lui-même. L'objection se retourne contre lui : il la formule comme une difficulté à sa propre solution et lui répond par la privation et la possession (voir le chapitre « Les solutions arabes et médiévales ») : les contradictoires (*naqīḍān*, pair/non pair) épuisent le champ ; les opposés de privation et de possession (*malaka wa-ʿadamuhā*, barbu/rasé de près) n'ont de sens que pour ce qui peut porter la qualité. L'exemple du jeune garçon est en réalité de Dashtakī (*Risāla*), auquel Dawānī semble faire allusion.",
        },
        {
          b: "argument",
          premisses: ["r → a", "r ↔ ¬a"],
          conclusion: "a ∧ ¬r",
          legende: "Le défi de réapplication. Soit R : « R n'a pas la capacité d'être vraie ou fausse » ; $a$ : R est apte à la vérité ; $r$ : R est vraie. Si R est vraie, elle est apte à la vérité ($r → a$) ; ce qu'elle dit est que $a$ est faux : $r ↔ ¬a$. Cas 1 : R vraie : elle est apte, donc elle n'est pas vraie : contradiction. Cas 2 : R ni vraie ni fausse : ce qu'elle dit est le cas, donc elle est vraie : contradiction. Cas 3 : R fausse : elle est apte à la vérité, ce qu'elle nie, et elle n'est pas vraie : cohérent. R est simplement fausse.",
        },
        {
          b: "p",
          t: "R ne contient aucun prédicat de valeur de vérité (« apte à la vérité » est comme « capable d'être rouge » : ce n'est pas une couleur) ; la cause du défaut du Menteur, qui est le prédicat « faux », ne la touche donc pas. Limite : la réponse suppose la thèse que le défaut vient du prédicat de valeur de vérité.",
        },
      ],
    },
    {
      id: "moghols",
      titre: "Les Moghols et leur Dawānī",
      blocs: [
        {
          b: "p",
          t: "En Inde, la discussion passe par les commentaires du *Sullam al-ʿulūm* d'al-Bihārī. Qāḍī Mubārak al-Gūpāmawī (de Gopamau, XVIIIᵉ siècle) et Mullā Muḥammad Mubīn al-Lakhnawī (de Lucknow, XVIIIᵉ-XIXᵉ siècle) comparent les solutions de Mīr Dāmād (XVIIᵉ siècle) et d'al-Bihārī (début du XVIIIᵉ siècle, auteur du manuel) avec celle de Dawānī, et concluent que seule la dernière réussit ; les contenus des deux solutions rejetées ne sont pas présentés dans l'article de référence. Mullā Mubīn joue sur le nom : la « racine sourde » n'entend aucune réponse ; Dawānī seul a su la lui faire entendre (*Mirʾāt al-shurūḥ*). Qāḍī Mubārak dit de même que la seule réponse valable est celle du « vérificateur » (*muḥaqqiq*) Dawānī. L'admiration n'est pas unanime : Khalīl al-Raḥmān al-Muṣṭafābādī (XIXᵉ siècle), dans *Taḥqīq jawāb al-ishkāl al-musammā bi-jidhr al-aṣamm*, prend le parti de Mīr Dāmād et de Bihārī contre Dawānī, tout en citant intégralement le passage du *Sharḥ al-Tahdhīb* pour exposer sa solution.",
        },
        {
          b: "p",
          t: "Le schéma général reste le même (le Menteur n'est pas un *khabar*, donc ni vrai ni faux) mais le principe est remplacé : « une phrase n'est vraie ou fausse que si son terme sujet n'est pas identique à la phrase elle-même ». Aucune phrase auto-référentielle ne porte de valeur : ce schéma est reconnu par tous les auteurs moghols examinés. Le principe reçoit un nom : la **non-identité** (*mughāyara dhātiyya*) du rapport et du rapporté. *Dhāt* peut signifier l'essence (*māhiyya*) ou l'instance (*mā ṣaduqa ʿalayhi l-māhiyya min al-afrād*) ; ici plutôt la seconde.",
        },
        {
          b: "def",
          titre: "miṣdāq",
          t: "**Miṣdāq** : pour un concept, ce à quoi il s'applique effectivement ; pour un énoncé, ce que son contenu décrit et qui le rend vrai ou faux, ce qu'on appellerait aujourd'hui son vérifacteur.",
        },
        {
          b: "p",
          t: "Les Moghols lisent Dawānī presque uniquement par son *Sharḥ al-Tahdhīb*, médiatisé par la glose de Mīr Muḥammad Zāhid al-Harawī (XVIIᵉ siècle), très populaire (une quinzaine de super-gloses sont recensées dans trois bibliothèques indiennes). Le seul paragraphe du *Sharḥ al-Tahdhīb* sur la question parle de « cette phrase est vraie » (*kalāmī hādhā ṣādiq*, le Véridique), non du Menteur : un rapport exige que le rapporté diffère du rapport. Ce sont ses lecteurs qui l'étendent au Menteur. Aucune « relation réelle » n'y est mentionnée, bien que *amr wāqiʿ* apparaisse deux fois dans le paragraphe précédent : la notion n'est pas étrangère au texte, mais n'est pas utilisée pour le Menteur.",
        },
        {
          b: "h",
          t: "L'argument de Mīr Zāhid",
        },
        {
          b: "argument",
          premisses: ["p → e", "e → c", "i → ¬c", "i"],
          conclusion: "¬p",
          legende: "Mīr Zāhid : $p$ = « la phrase est un khabar », $e$ = « son rapporté (miṣdāq) précède le jugement », $c$ = « l'objet jugé est déterminé avant le jugement », $i$ = « l'objet jugé est la phrase elle-même, qui contient la relation que le jugement établit ». (1) Ce qu'une proposition rapporte est son *miṣdāq*, qui la précède ; (2) l'objet d'un jugement doit être déterminé en lui-même (*mustaqill bi-l-mafhūmiyya*) avant le jugement ; (3) dans « cette phrase est vraie/fausse », l'objet jugé est la phrase elle-même, qui contient la relation même que le jugement établit : elle n'existe donc pas avant le jugement ; (4) elle n'a pas de sens déterminé, n'est pas un khabar, et, à supposer qu'elle soit une phrase complète, serait un « performatif de forme énonciative ». La forme schématique est : si x doit précéder le jugement sur x et ne le précède pas, x n'est pas jugeable. Le texte invite à « contempler » cette preuve vérifiée (*taḥqīq*).",
        },
        {
          b: "p",
          t: "Les Moghols ne se contentent pas de transmettre : ils expliquent pourquoi un *khabar* ne peut être auto-référentiel (le rapporté doit précéder le jugement), explication que Dawānī lui-même ne donne pas dans son *Sharḥ al-Tahdhīb* et qui vient de la glose de Mīr Zāhid. Deux sens d'auto-référence sont distingués : **stricte** (la phrase ne parle que d'elle-même : « cette phrase est composée ») et **large** (la phrase parle de tous les énoncés, y compris d'elle-même : « chaque énoncé est vrai ou faux »). ʿAbd al-ʿAlī Baḥr al-ʿUlūm (XVIIIᵉ-XIXᵉ siècle) s'en sert pour préserver l'intuition que les phrases du second type sont vraies ou fausses, sans traiter le cas strict ; Mullā Mubīn l'exclut : « chaque louange est à Dieu » n'est pas un *khabar* dès que « louange » inclut la phrase elle-même.",
        },
        {
          b: "h",
          t: "Ṭūsī, Dawānī et la lecture moghole : où est l'écart ?",
        },
        {
          b: "p",
          t: "Ṭūsī (cité par son élève al-Ḥillī) : (P1) vrai et faux supposent que l'énoncé diffère de ce dont il parle ; (P2) dans les énoncés auto-référentiels, énoncé et objet coïncident ; donc ils n'ont ni vérité ni fausseté. Dawānī, dans sa glose sur le *Tajrīd*, objecte : « cette phrase est composée », visant elle-même, est évidemment vraie ; or, que le « rapporté » soit le sujet de la phrase ou sa relation, il n'est pas distinct d'elle ; donc (P1) est faux. Il avait inventé cet argument contre Ṭūsī, et Dashtakī le lui a retourné : il répond que le fondement de sa solution n'est pas la différence entre rapport mental et relation réelle, mais l'absence de rapport sur une relation réelle, dont dépendent vérité et fausseté. Les Moghols lui prêtent ainsi une lecture incompatible avec ses autres œuvres : celle qu'il rejette chez Ṭūsī.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Indice de contenu 1", t: "Partout ailleurs que dans le *Sharḥ al-Tahdhīb* et ses lettres, Dawānī répond à des contre-exemples auto-référentiels, ce que ferait mal un partisan de l'interdiction de l'auto-référence." },
            { titre: "Indice de contenu 2", t: "L'expression « relation réelle », qu'il martèle dans la glose sur le *Tajrīd* et dans *Nihāyat al-kalām* (« l'essentiel de ma réponse est que vrai et faux dépendent du rapport sur un fait réel »), est absente du paragraphe du *Sharḥ al-Tahdhīb* et de la présentation des Moghols." },
            { titre: "Un Dawānī qui évolue", t: "À un moment de sa carrière il fut presque sûrement sympathique à la solution que lui attribuent ses lecteurs, puis il l'abandonna face aux objections de Dashtakī ; le paragraphe du *Sharḥ al-Tahdhīb*, non daté avec précision, en serait la trace. Sans date relative de ses œuvres, l'hypothèse reste à tester." },
          ],
        },
        {
          b: "rem",
          titre: "comment l'historien le prouve",
          t: "Chaîne de transmission : Dawānī, puis Mīr Zāhid al-Harawī (glose sur le *Sharḥ al-Tahdhīb*), puis Qāḍī Mubārak, Mullā Mubīn, Muṣṭafābādī, Turāb ʿAlī (XIXᵉ siècle) et Fīrūz b. Maḥabbat. Indices **extérieurs au contenu** : le glossateur Turāb ʿAlī, dans *al-Taʿlīq al-marḍiyy*, attribue la « belle réponse » à Mīr Zāhid ; Fīrūz copie le passage de Mīr Zāhid sans le nommer (*Sirāj wahhāj*) ; Muṣṭafābādī cite le *Sharḥ al-Tahdhīb*. Indices de **vocabulaire** : le mot *mughāyara* est rare dans les autres écrits de Dawānī sur le Menteur (un seul passage de *Nihāyat al-kalām* l'emploie dans un sens apparenté) et caractérise le vocabulaire moghol ; Dawānī emploie parfois la formule « se rapporter à soi-même est inconcevable » (*ghayr maʿqūl*, dans « Min fawāʾid ad-Dawānī »), et Dashtakī résume sa solution en disant qu'elle revient à ce que le rapport soit le même que le rapporté ; l'ambiguïté d'interprétation reste. Ces indices sont modestes mais cumulatifs.",
        },
      ],
    },
  ],
  exercices: [
    {
      id: "c01", niveau: 1, notions: ["sources"], type: "vraifaux",
      affirmation: "Les traités consacrés au seul Menteur apparaissent peu avant 1500, après des siècles où il n'était traité que dans des chapitres de logique ou de théologie.",
      juste: true,
      pourquoi: "Vrai : à partir du XIIIᵉ siècle les publications se multiplient dans des chapitres sur les sophismes ; peu avant 1500, à Shīrāz, apparaissent des traités indépendants (*risāla*).",
    },
    {
      id: "c02", niveau: 1, notions: ["sources", "structure"], type: "qcm",
      question: "Dans quelle partie de ses ouvrages Abharī traite-t-il le Menteur ?",
      options: [
        { t: "Dans les chapitres sur les failles logiques (mughālaṭāt, les sophismes).", juste: true, pourquoi: "Il y propose une solution, la raffine, puis la résume." },
        { t: "Dans le chapitre sur les cinq universaux.", pourquoi: "Le Menteur n'est pas un problème de définition ou de classification." },
        { t: "Dans un traité entièrement consacré au Menteur.", pourquoi: "Les premiers traités indépendants sont plus tardifs (Shīrāz)." },
        { t: "Dans son commentaire de l'Isagoge seulement.", pourquoi: "Ce commentaire n'est pas la source de son traitement du Menteur." },
      ],
    },
    {
      id: "c03", niveau: 1, notions: ["premiers"], type: "vraifaux",
      affirmation: "Pour al-Baghdādī, « je suis menteur » est fausse dite par quelqu'un qui n'a jamais menti, vraie dite par un menteur, donc vraie et fausse.",
      juste: true,
      pourquoi: "Vrai : c'est sa phrase-exemple. Il ajoute qu'elle « a un sujet » : ce n'est pas un énoncé vide, donc c'est bien une exception à la règle qu'aucun khabar n'est vrai et faux.",
    },
    {
      id: "c04", niveau: 1, notions: ["razi"], type: "vraifaux",
      affirmation: "Pour Rāzī, une phrase parlée n'existe jamais en entier : à chaque instant n'existe qu'une syllabe, qui n'est pas une phrase.",
      juste: true,
      pourquoi: "Vrai : quand la deuxième syllabe est prononcée, la première a disparu. C'est le point de départ de son attaque contre la vérité et la fausseté comme propriétés des phrases.",
    },
    {
      id: "c05", niveau: 1, notions: ["racine"], type: "qcm",
      question: "Au sens mathématique, qu'est une racine « sourde » (irrationnelle) ?",
      options: [
        { t: "Une grandeur incommensurable, comme √2 ou π, qui ne s'exprime pas comme rapport de deux nombres entiers.", juste: true, pourquoi: "Le grec alogos (sans rapport) a été rendu par aṣamm." },
        { t: "Une racine carrée de nombre entier.", pourquoi: "√4 = 2 est rationnelle : toutes les racines carrées ne sont pas sourdes." },
        { t: "Une solution de l'équation qu'on ne peut pas écrire en arabe.", pourquoi: "Aucun rapport avec l'écriture." },
        { t: "Un nombre négatif.", pourquoi: "Le signe n'a pas de rapport." },
      ],
    },
    {
      id: "c06", niveau: 2, notions: ["khabar"], type: "qcm",
      question: "Que veut dire, chez les mu'tazilites, que le khabar est « imprégné de vérité et de fausseté » ?",
      options: [
        { t: "Que l'espèce khabar se divise en vrai et faux : chaque membre est l'un ou l'autre ; c'est une définition par la bivalence.", juste: true, pourquoi: "Comme le noir et le blanc traversent l'espèce « couleur »." },
        { t: "Que chaque khabar est à la fois vrai et faux.", pourquoi: "C'est la contradiction que l'objection (3) prête à la définition ; al-Baghdādī lui-même n'accepte qu'une exception." },
        { t: "Que le khabar ne peut jamais être faux.", pourquoi: "Alors la définition perdrait la moitié de la division." },
        { t: "Que le khabar est un jugement moral.", pourquoi: "Le sujet est logique, non moral." },
      ],
    },
    {
      id: "c07", niveau: 2, notions: ["khabar"], type: "vraifaux",
      affirmation: "Al-Āmidī juge convaincante la réponse selon laquelle la définition ne porte que sur l'espèce khabar.",
      juste: false,
      pourquoi: "Faux : pour lui la définition d'une espèce doit se vérifier dans chaque individu ; or aucun khabar individuel n'est à la fois vrai et faux.",
    },
    {
      id: "c08", niveau: 2, notions: ["premiers"], type: "qcm",
      question: "Pourquoi le Menteur d'al-Āmidī suppose-t-il que c'est la seule phrase déclarative du locuteur ?",
      options: [
        { t: "Pour que la vérité éventuelle ne vienne pas d'une autre phrase vraie.", juste: true, pourquoi: "Chez al-Baghdādī, c'est l'inverse : le locuteur n'a rien dit de faux avant, pour que la fausseté ne vienne pas d'une autre phrase fausse." },
        { t: "Pour que la phrase soit courte.", pourquoi: "La brièveté n'est pas en cause." },
        { t: "Pour que la phrase soit particulière.", pourquoi: "Elle est universelle." },
        { t: "Pour que le locuteur soit un menteur.", pourquoi: "C'est l'hypothèse d'al-Baghdādī sur la parole de « je suis menteur », non celle d'al-Āmidī." },
      ],
    },
    {
      id: "c09", niveau: 2, notions: ["pluriels"], type: "vraifaux",
      affirmation: "Pour Abū Hāshim, une phrase à deux sujets vaut deux phrases distinctes, évaluées séparément.",
      juste: true,
      pourquoi: "Vrai. Al-Jubbāʾī exige que les deux sujets s'accordent avec le prédicat ; ʿAbd al-Jabbār fait juger le locuteur, non la phrase.",
    },
    {
      id: "c10", niveau: 2, notions: ["structure"], type: "qcm",
      question: "Selon Abharī, où se loge la faille du raisonnement qui conclut que le Menteur est vrai et faux ?",
      options: [
        { t: "Dans le pas : « si L n'est pas vraie, alors l'une de ses phrases est vraie ».", juste: true, pourquoi: "C'est ce qu'il refuse : « nous ne devrions pas concéder que si c'est faux, alors une de ses phrases est vraie »." },
        { t: "Dans la bivalence.", pourquoi: "Il ne la conteste pas." },
        { t: "Dans la branche « si L est vraie, elle est vraie et fausse ».", pourquoi: "Cette branche, dans la lecture de Zarepour, reste valide." },
        { t: "Dans l'existence même du locuteur.", pourquoi: "Il change d'exemple pour éviter cette objection, mais ne la tient pas pour la faille." },
      ],
    },
    {
      id: "c11", niveau: 2, notions: ["sources", "lectures"], type: "vraifaux",
      affirmation: "Le seul paragraphe du Sharḥ al-Tahdhīb de Dawānī sur la question traite du Menteur.",
      juste: false,
      pourquoi: "Faux : il parle de « cette phrase est vraie » (le Véridique) ; ce sont ses lecteurs moghols qui étendent le raisonnement au Menteur.",
    },
    {
      id: "c12", niveau: 3, notions: ["pluriels"], type: "qcm",
      question: "Que veut dire « résoudre le Menteur par la division » chez les stoïciens ?",
      options: [
        { t: "Dire que « ce que je dis » est un terme indéfini qui renvoie à plusieurs énoncés, la phrase étant vraie de l'un et fausse d'un autre.", juste: true, pourquoi: "Chrysippe a écrit contre cette solution (Diogène Laërce, VII, 197)." },
        { t: "Diviser la phrase en syllabes.", pourquoi: "C'est l'argument de Rāzī, sur un autre sujet." },
        { t: "Diviser le locuteur en deux personnes.", pourquoi: "Ce n'est pas la solution stoïcienne." },
        { t: "Diviser le temps en deux moments.", pourquoi: "C'est la structure du cycle de Taftāzānī." },
      ],
    },
    {
      id: "c13", niveau: 3, notions: ["principes"], type: "qcm",
      question: "Dans la lecture bradwardinienne d'Abharī, lequel de (P1) « si les choses sont comme la phrase le déclare, elle est vraie » et (P2) « si elle est vraie, les choses sont comme elle le déclare » est rejeté ?",
      options: [
        { t: "(P1), au sens étroit : que les choses soient comme la phrase le dit au sens étroit ne suffit pas pour qu'elle soit vraie.", juste: true, pourquoi: "La vérité exigerait que les choses soient comme elle le dit au sens large, c'est-à-dire avec tout ce qu'elle implique." },
        { t: "(P2).", pourquoi: "L'argument pour la branche « si L est vraie, elle est fausse » repose sur lui ; il est conservé." },
        { t: "Les deux.", pourquoi: "Rejeter (P2) ruinerait la branche (1), dont dépend la condition spéciale elle-même." },
        { t: "Aucun.", pourquoi: "Sans rejeter (P1), l'argument de remplacement (8)-(11) conclurait à la vérité du Menteur." },
      ],
    },
    {
      id: "c14", niveau: 3, notions: ["principes", "structure"], type: "vraifaux",
      affirmation: "Selon le principe (4), une universelle fausse a toujours un contre-exemple.",
      juste: false,
      pourquoi: "Faux : elle a un contre-exemple ou un sujet vide (« toutes les licornes ont une corne » est fausse sans contre-exemple). Le Menteur, universelle fausse sans contre-exemple ni sujet vide, force Abharī à contester le principe ou à montrer que le Menteur est un cas à part.",
    },
    {
      id: "c15", niveau: 3, notions: ["preuves"], type: "validite",
      premisses: ["v → x", "x ↔ f"], conclusion: "v → (v ∧ f)",
      consigne: "L'argument C. $v$ : L est vraie ; $f$ : L est fausse ; $x$ : ce que L dit est le cas (L dit qu'elle est fausse, donc $x ↔ f$). L'argument « si L est vraie, elle est vraie et fausse » est-il valide avec la seule direction $v → x$ du schéma ?",
      explication: "Valide : de $v → x$ et $x ↔ f$ on tire $v → f$, donc $v → (v ∧ f)$. Seule la direction « vrai ⇒ ce qu'elle dit est le cas » du schéma est employée : Abharī peut la conserver tout en refusant l'autre.",
    },
    {
      id: "c16", niveau: 3, notions: ["preuves", "tstar"], type: "validite",
      premisses: ["v → x", "f ↔ ¬v"], conclusion: "f → ¬x",
      consigne: "Pas décisif de l'argument D : de « L est fausse » (non vraie), conclure « ce que L dit n'est pas le cas ». Ce pas suit-il de la seule direction $v → x$, avec $f ↔ ¬v$ ?",
      explication: "Non : $v$ faux, $f$ vrai et $x$ vrai satisfait les prémisses sans la conclusion. Il faut la direction inverse $x → v$ ; c'est celle que le schéma d'Abharī abandonne.",
    },
    {
      id: "c17", niveau: 3, notions: ["tstar"], type: "validite",
      premisses: ["v ↔ (v ∧ f)", "f ↔ ¬v"], conclusion: "¬v",
      consigne: "Avec la condition spéciale d'Abharī, $v ↔ (v ∧ f)$, et $f$ lu comme « non vrai », le Menteur est-il non vrai ?",
      explication: "Valide : si $v$, alors $v ∧ f$, donc $f$, donc $¬v$ : contradiction ; donc $¬v$.",
    },
    {
      id: "c18", niveau: 3, notions: ["tstar"], type: "validite",
      premisses: ["v ↔ (v ∧ f)", "f ↔ ¬v"], conclusion: "f → v",
      consigne: "Avec les mêmes prémisses, la fausseté du Menteur entraîne-t-elle sa vérité ?",
      explication: "Non : $v$ faux et $f$ vrai satisfait les prémisses (la conjonction $v ∧ f$ est fausse, comme $v$). C'est exactement ce que visent les textes 5 et 6 : la fausseté n'entraîne pas la vérité, le Menteur est simplement faux.",
    },
    {
      id: "c19", niveau: 3, notions: ["critique", "deux-faux"], type: "qcm",
      question: "Quelle est l'objection essentielle de Ṭūsī à la condition spéciale d'Abharī ?",
      options: [
        { t: "Quelle que soit la condition de vérité complexe qu'on lui prête, on retrouve le paradoxe directement : si L est fausse, ce qu'elle dit d'elle-même est vrai.", juste: true, pourquoi: "Abharī ne réfute donc pas l'argument du faux au vrai." },
        { t: "La condition est contradictoire.", pourquoi: "Il ne le dit pas." },
        { t: "La bivalence est fausse.", pourquoi: "Il la garde, en restreignant « vrai » et « faux »." },
        { t: "Le Menteur n'existe pas.", pourquoi: "Ce n'est pas son objection." },
      ],
    },
    {
      id: "c20", niveau: 3, notions: ["critique"], type: "vraifaux",
      affirmation: "Ṭūsī accepte sans réserve l'inférence « si le Menteur est faux, alors il est vrai ».",
      juste: false,
      pourquoi: "Faux : il la recommande d'abord à Abharī, puis se rétracte (le déni de la fausseté n'entraîne que le déni de la vérité), puis la retrouve sous la forme d'une objection fictive. C'est pourquoi sa solution doit dire ce qui ne va pas dans ce « faux donc vrai ».",
    },
    {
      id: "c21", niveau: 3, notions: ["ethique"], type: "qcm",
      question: "Que veut montrer l'argument du prophète que l'on cache à ses assassins ?",
      options: [
        { t: "Que la méchanceté du mensonge n'est pas absolue, donc que la raison tombe dans la contradiction si elle juge seule du bien et du mal.", juste: true, pourquoi: "Elle juge que mentir est toujours mauvais, et que mentir ici est bon." },
        { t: "Que le Menteur est faux.", pourquoi: "Cet argument est étranger au Menteur." },
        { t: "Que le prophète doit se cacher.", pourquoi: "Aucun rapport avec la thèse." },
        { t: "Que le mensonge est toujours bon.", pourquoi: "Il en tire seulement qu'il n'est pas toujours mauvais." },
      ],
    },
    {
      id: "c22", niveau: 3, notions: ["ethique"], type: "vraifaux",
      affirmation: "Taftāzānī défend lui-même les principes (T) « dire vrai est toujours bon » et (F) « mentir est toujours mauvais ».",
      juste: false,
      pourquoi: "Faux : ce sont des prémisses de ses adversaires, qu'il retourne contre eux pour les faire tomber dans l'absurde. Il ne défend aucune des prémisses de l'argument, y compris (EBB) et (EGG).",
    },
    {
      id: "c23", niveau: 3, notions: ["racine"], type: "qcm",
      question: "Parmi les trois explications du nom jadhr al-aṣamm rapportées par al-Bukhārī, laquelle a-t-il écartée ?",
      options: [
        { t: "Que le nom viendrait d'un inventeur du sophisme qui aurait été sourd (on disait Ibn Kammūna).", juste: true, pourquoi: "Elle ne cadre pas avec ce que dit Taftāzānī ; l'attribution du paradoxe à Ibn Kammūna est jugée erronée." },
        { t: "Le sens mathématique de l'irrationnel.", pourquoi: "C'est la première explication, retenue." },
        { t: "Le sens « solide, colonne vertébrale de la logique ».", pourquoi: "C'est la deuxième explication, qui souligne que le Menteur ruine le principe de non-contradiction." },
        { t: "Aucune.", pourquoi: "Il écarte la troisième." },
      ],
    },
    {
      id: "c24", niveau: 3, notions: ["razi"], type: "qcm",
      question: "Que deviennent « vrai » et « faux » selon Rāzī, si aucune phrase n'existe ?",
      options: [
        { t: "Des propriétés des croyances que l'on forme en entendant la phrase : « faux » signifie que la croyance suscitée est incorrecte.", juste: true, pourquoi: "C'est l'interprétation des historiens, qui ajoutent que le texte ne dit pas ce qu'est une croyance correcte." },
        { t: "Des propriétés des syllabes.", pourquoi: "Une syllabe n'est ni vraie ni fausse." },
        { t: "Des valeurs divines.", pourquoi: "Si c'était le cas, la vérité serait sharʿī : c'est une question qu'on lui pose, non sa thèse." },
        { t: "Des mots vides.", pourquoi: "Rāzī leur donne un sens, par les croyances." },
      ],
    },
    {
      id: "c25", niveau: 3, notions: ["inshaa"], type: "qcm",
      question: "Laquelle de ces phrases produit une relation plutôt qu'elle n'en rapporte une ?",
      options: [
        { t: "« Je te nomme héritier », dite par le testateur devant témoins.", juste: true, pourquoi: "Elle produit la relation en la disant : c'est un inshāʾ." },
        { t: "« Le Nil traverse l'Égypte. »", pourquoi: "Elle rapporte un fait indépendant de la phrase." },
        { t: "« Il pleut. »", pourquoi: "Elle rapporte un état de choses." },
        { t: "« Sept est premier. »", pourquoi: "Elle rapporte une relation mathématique, réelle au sens de nafs al-amr." },
      ],
    },
    {
      id: "c26", niveau: 3, notions: ["inshaa"], type: "vraifaux",
      affirmation: "Pour Dawānī, une phrase de forme déclarative est toujours un khabar.",
      juste: false,
      pourquoi: "Faux : « J'ai vendu » prononcé pour conclure un marché a la forme d'un énoncé mais produit la vente ; c'est un inshāʾ. Le khabar est une phrase prise avec son intention.",
    },
    {
      id: "c27", niveau: 4, notions: ["cycle"], type: "qcm",
      question: "Pourquoi la solution de Taftāzānī par les deux rôles (condition du jugement et jugement) échoue-t-elle ?",
      options: [
        { t: "Parce que la prémisse (2) admet une seconde désambiguïsation, aussi plausible, qui redonne la contradiction dans un seul rôle, et qu'il ne donne aucune raison de préférer la première.", juste: true, pourquoi: "Avec (2c), on obtient que L est vraie (c) et fausse (c)." },
        { t: "Parce que le Menteur n'est pas auto-référent.", pourquoi: "Il l'est." },
        { t: "Parce qu'elle viole la bivalence.", pourquoi: "Ce n'est pas l'objection." },
        { t: "Parce que Taftāzānī ne distingue pas deux rôles.", pourquoi: "Il les distingue, avec l'exemple du ciel sous nous." },
      ],
    },
    {
      id: "c28", niveau: 4, notions: ["cycle", "ethique"], type: "vraifaux",
      affirmation: "Le Menteur d'al-Taftāzānī est formulé « la phrase que je prononce maintenant n'est pas vraie », c'est-à-dire sous la forme renforcée.",
      juste: true,
      pourquoi: "Vrai : sa vérité entraîne la non-existence de sa vérité, et réciproquement. Il l'utilise pour abréger l'argument de « je mentirai demain » : une seule phrase, un seul moment.",
    },
    {
      id: "c29", niveau: 4, notions: ["ethique"], type: "qcm",
      question: "Quel est le défaut de l'argument « je mentirai demain », que les historiens modernes relèvent ?",
      options: [
        { t: "Dire « je mentirai demain » n'implique pas, par soi, qu'on mente demain : seule la vérité de l'énoncé l'implique, et elle ne fait pas partie de ce qu'on fait à t₁.", juste: true, pourquoi: "(EBB) et (EGG), pris tels quels, ne s'appliquent donc pas." },
        { t: "La phrase est fausse.", pourquoi: "Son statut n'est pas le sujet ; l'argument vaut dans les deux cas." },
        { t: "Demain n'existe pas.", pourquoi: "Ce n'est pas l'objection." },
        { t: "La bonté et la méchanceté ne sont pas contradictoires.", pourquoi: "Taftāzānī l'admet ; ce sont des prémisses qu'on ne conteste pas ici." },
      ],
    },
    {
      id: "c30", niveau: 4, notions: ["deux-faux"], type: "validite",
      premisses: ["v → ¬v"], conclusion: "¬v",
      consigne: "Ṭūsī : si le Menteur était vrai, il serait faux, c'est-à-dire non vrai. Peut-on en conclure qu'il n'est pas vrai ?",
      explication: "Valide : de $v → ¬v$ on tire $¬v$ (réduction à l'absurde). C'est pourquoi il est impossible que le Menteur soit vrai ; reste à savoir si sa fausseté entraîne sa vérité, ce que Ṭūsī distingue de la non-existence de la vérité (*ʿadam*).",
    },
    {
      id: "c31", niveau: 4, notions: ["dashtaki"], type: "qcm",
      question: "Au test de substitution de Dawānī (changer le prédicat), quelle phrase auto-référentielle échoue ?",
      options: [
        { t: "« Cette phrase est fausse. »", juste: true, pourquoi: "Avec « composée » ou « une chose », on obtient une phrase vraie ; c'est donc le prédicat « faux », non l'auto-référence, qui joue." },
        { t: "« Cette phrase est composée. »", pourquoi: "Elle est vraie : elle rapporte une relation réelle entre sujet et prédicat." },
        { t: "« Cette phrase est une chose. »", pourquoi: "Elle est vraie." },
        { t: "« Cette phrase est un terme simple. »", pourquoi: "Elle est fausse, mais elle a bien une valeur de vérité." },
      ],
    },
    {
      id: "c32", niveau: 4, notions: ["dashtaki", "inshaa"], type: "vraifaux",
      affirmation: "Pour Dawānī, « cette phrase est composée » est un khabar vrai, bien qu'elle parle d'elle-même.",
      juste: true,
      pourquoi: "Vrai : il y a, entre son sujet et son prédicat, une relation réelle qui existe indépendamment de son énonciation. Dans le Menteur, au contraire, la valeur de vérité rapportée n'est déterminée que par l'acte de la considérer.",
    },
    {
      id: "c33", niveau: 4, notions: ["renforce"], type: "validite",
      premisses: ["r → a", "r ↔ ¬a"], conclusion: "a ∧ ¬r",
      consigne: "Soit R : « R n'a pas la capacité d'être vraie ou fausse ». $a$ : R est apte à la vérité ; $r$ : R est vraie. R vraie suppose qu'elle soit apte ($r → a$) ; ce qu'elle dit est la négation de $a$ ($r ↔ ¬a$). La conclusion « R est apte à la vérité et n'est pas vraie » suit-elle ?",
      explication: "Valide : si $r$, alors $a$ et $¬a$ ; donc $¬r$ ; alors $¬¬a$, soit $a$. R est simplement fausse : le défi de réapplication ne produit pas de contradiction.",
    },
    {
      id: "c34", niveau: 4, notions: ["renforce"], type: "statut",
      formule: "(r → a) ∧ (r ↔ ¬a)",
      consigne: "Quel est le statut de la conjonction des deux conditions du défi de réapplication ?",
      explication: "Contingente : elle est satisfaite quand $r$ est faux et $a$ vrai, et fausse sinon. Il y a donc une valuation qui la rend vraie : la phrase R n'est pas paradoxale.",
    },
    {
      id: "c35", niveau: 4, notions: ["moghol"], type: "qcm",
      question: "Quel principe les Moghols substituent-ils à la relation réelle de Dawānī ?",
      options: [
        { t: "Une phrase n'est vraie ou fausse que si son terme sujet n'est pas identique à la phrase elle-même : la non-identité du rapport et du rapporté.", juste: true, pourquoi: "Cela exclut toute auto-référence stricte, y compris des phrases comme « cette phrase est composée »." },
        { t: "Le Menteur est simplement faux.", pourquoi: "C'est la solution de la troisième famille (Abharī)." },
        { t: "Une hiérarchie de langages.", pourquoi: "C'est Tarski." },
        { t: "La bivalence est abandonnée.", pourquoi: "Le Menteur n'est pas un khabar : la bivalence ne s'applique pas." },
      ],
    },
    {
      id: "c36", niveau: 4, notions: ["moghol"], type: "vraifaux",
      affirmation: "« Tous mes énoncés d'aujourd'hui sont faux » est un cas d'auto-référence stricte.",
      juste: false,
      pourquoi: "Faux : c'est une auto-référence large, la phrase visant aussi d'autres énoncés éventuels. L'auto-référence stricte est celle de « cette phrase est composée », qui ne parle que d'elle-même.",
    },
    {
      id: "c37", niveau: 4, notions: ["lectures"], type: "qcm",
      question: "Lequel de ces indices est un indice de contenu contre l'attribution aux Moghols de leur version à Dawānī ?",
      options: [
        { t: "Partout ailleurs, Dawānī répond à des contre-exemples auto-référentiels, ce que ferait mal un partisan de l'interdiction de l'auto-référence.", juste: true, pourquoi: "C'est l'indice 1 de l'interprète ; l'indice 2 est l'absence de « relation réelle » dans le paragraphe du Sharḥ al-Tahdhīb." },
        { t: "Le glossateur Turāb ʿAlī attribue la réponse à Mīr Zāhid.", pourquoi: "C'est un indice indépendant du contenu, qui établit la transmission, non le désaccord." },
        { t: "Fīrūz copie le passage de Mīr Zāhid sans le nommer.", pourquoi: "Indice de transmission, indépendant du contenu." },
        { t: "Muṣṭafābādī cite le Sharḥ al-Tahdhīb.", pourquoi: "Indice de transmission." },
      ],
    },
    {
      id: "c38", niveau: 5, notions: ["tstar", "preuves"], type: "qcm",
      question: "Dans la comparaison (I)-(III), pourquoi affirmer (III) « VRAI(L) ↔ VRAI(L) ∧ FAUX(L) » tout en niant (II) « VRAI(L) ↔ FAUX(L) » revient-il à refuser (T) ?",
      options: [
        { t: "Parce que (II) se tire de (I), instance de (T), et de la définition du Menteur : nier (II) tout en admettant la définition oblige à nier (I).", juste: true, pourquoi: "De (II) on tire (III), mais l'inverse ne vaut pas sans (I)." },
        { t: "Parce que (III) contredit la définition.", pourquoi: "Elle ne la contredit pas." },
        { t: "Parce que (II) est une tautologie.", pourquoi: "Elle n'en est pas une." },
        { t: "Parce que (I) est une tautologie.", pourquoi: "(I) est le schéma de vérité, pas une tautologie." },
      ],
    },
    {
      id: "c39", niveau: 5, notions: ["structure", "lectures"], type: "qcm",
      question: "Pourquoi l'objection de 2009 (« faute de portée ») peut-elle se retourner contre la lecture d'Alwishah et Sanson ?",
      options: [
        { t: "Parce que de $¬(p ∧ q)$ on tire $¬q$ quand $p$ et $q$ sont équivalents, et que l'argument initial pour (2), via le principe (4), établit justement cette équivalence entre « L est vraie » et « L est fausse ».", juste: true, pourquoi: "Aucun maillon de cet argument n'est une faute de portée ; c'est donc le schéma de vérité qui est en jeu (Zarepour)." },
        { t: "Parce que la négation d'une conjonction n'a jamais d'effet.", pourquoi: "Elle a des effets : de $¬(p ∧ p)$ on tire $¬p$." },
        { t: "Parce qu'Abharī réfute (4).", pourquoi: "Il ne le réfute pas dans son texte ; une lecture bradwardinienne pourrait le lui faire faire." },
        { t: "Parce que la bivalence est fausse.", pourquoi: "Elle n'est pas en cause." },
      ],
    },
    {
      id: "c40", niveau: 5, notions: ["cycle", "racine"], type: "vraifaux",
      affirmation: "L'analogie avec π et √2 suggère que le Menteur ne se « résout » pas en construisant à chaque fois une autre comparaison sans paradoxe, comme on ne résout pas π en construisant à chaque étape un autre rapport rationnel.",
      juste: true,
      pourquoi: "Vrai : c'est la conjecture (spéculative) des historiens pour expliquer l'insatisfaction de Taftāzānī devant sa propre solution. Ils précisent que cette analogie reste une conjecture.",
    },
  ],
};
