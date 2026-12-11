import type { Chapitre, Exercice } from "../../contenu/types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

export const mutazilitesAspects: Chapitre = {
  id: "mutazilites-aspects",
  titre: "Les muʿtazilites : aspects et valeur objective",
  resume:
    "La doctrine muʿtazilite de la valeur : l'école de Bassora (jubbāʾites, bahshamiyya, ʿAbd al-Jabbār), la théorie des aspects (wujūh), les statuts rationnels des actes, les définitions du ḥasan et du qabīḥ, l'injustice, le mensonge, le bénéfice et le dommage, la connaissance rationnelle des aspects et son rapport à la révélation, la lecture de Hourani (intuitionnisme, Ross), le réalisme éthique et ses variantes, puis les objections ashʿarites et ce que la doctrine y répond.",
  notions: [
    { id: "genealogie", nom: "Généalogie de l'école de Bassora : jubbāʾites, bahshamiyya, ʿAbd al-Jabbār, et le problème des sources" },
    { id: "trois-positions", nom: "Les trois positions muʿtazilites selon al-Ījī (valeur intrinsèque, attribut du seul qabīḥ, aspects)" },
    { id: "aspects", nom: "L'aspect (wajh) et la considération (iʿtibār) : une détermination nécessaire sans propriété réelle" },
    { id: "existence", nom: "L'argument de l'existence et la généralisation par la cause (analogie rationnelle)" },
    { id: "aspects-commandement", nom: "Aspects contre commandement divin : nature, source, connaissance, liberté de Dieu" },
    { id: "statuts", nom: "Les cinq statuts rationnels et les deux divisions des actes" },
    { id: "permission", nom: "Interdiction, permissibilité, suspension avant la Loi, et la critique d'al-Ījī" },
    { id: "definitions", nom: "Les définitions de ḥasan et de qabīḥ chez ʿAbd al-Jabbār ; l'acte et la liberté de choix" },
    { id: "categories", nom: "Permis, recommandé, obligatoire ; bienfaisance ; qabīḥ rationnels ; gratitude" },
    { id: "injustice", nom: "Les quatre aspects de l'injustice (ẓulm)" },
    { id: "mensonge", nom: "Le mensonge : définition, aspects et cas où il est ḥasan" },
    { id: "benefice", nom: "Bénéfice, dommage et distinction du bon et de l'avantageux" },
    { id: "epistemologie", nom: "Connaissance nécessaire et spéculative des aspects ; raison et révélation" },
    { id: "hourani-ross", nom: "Hourani, l'intuitionnisme et W. D. Ross : ressemblances et limites" },
    { id: "realisme", nom: "Réalisme éthique muʿtazilite et ses variantes" },
    { id: "objections", nom: "Objections ashʿarites et réponses : demande, variation du bénéfice, contingence, liberté de Dieu" },
  ],
  sections: [
    {
      id: "genealogie",
      titre: "Généalogie de l'école de Bassora",
      blocs: [
        {
          b: "p",
          t: "Quand les ashʿarites tardifs, al-Rāzī puis al-Ījī, veulent réfuter la thèse que les actes ont une valeur propre que la raison découvre, ils ont en face d'eux une doctrine précise, et ce n'est pas celle qu'on imagine d'abord. Ce chapitre expose cette doctrine loyalement, dans sa force : d'où elle vient, ce qu'elle affirme, comment elle définit le bon et le mauvais, comment elle se défend. Les mots ḥusn et qubḥ et leurs trois sens sont présentés dans « Ḥusn et qubḥ : définitions et trois sens » ; la critique d'al-Ījī est détaillée dans « Al-Ījī : la raison ne fonde pas la valeur » et celle d'al-Rāzī dans « Rāzī contre le réalisme muʿtazilite et éthique divine ». On ne retient ici que ce qu'il faut pour comprendre les objections et les réponses.",
        },
        { b: "h", t: "De Bassora à ʿAbd al-Jabbār" },
        {
          b: "cartes",
          items: [
            { titre: "Abū ʿAlī al-Jubbāʾī (m. 303/915-916)", t: "Maître de l'école de Bassora. Ses disciples sont les **jubbāʾites** (*jubbāʾiyya*). C'est à lui que remonte, pour l'essentiel, la théorie des aspects." },
            { titre: "Abū Hāshim (m. 321/933)", t: "Son fils. Il reprend l'enseignement de son père, sauf sur quelques questions. Sa doctrine, la **bahshamiyya**, devient la base des muʿtazilites tardifs." },
            { titre: "Abū ʿAbd Allāh al-Baṣrī (m. 369/980)", t: "Théologien de la bahshamiyya, maître de ʿAbd al-Jabbār, avec Ibn ʿAyyāsh." },
            { titre: "Al-Qāḍī ʿAbd al-Jabbār al-Hamadhānī (m. 415/1025)", t: "Le grand systématicien de l'école, juge à Rayy. Son œuvre majeure, *al-Mughnī fī abwāb al-tawḥīd wa-l-ʿadl*, consacre un tome entier (le sixième) à ḥusn et qubḥ. On y trouve la théorie des aspects développée, avec ses définitions et ses exemples." },
          ],
        },
        {
          b: "histoire",
          titre: "Pourquoi lire les jubbāʾites chez ʿAbd al-Jabbār",
          t: [
            "L'œuvre d'Abū ʿAlī al-Jubbāʾī est perdue pour l'essentiel, et ce qui en subsiste ne traite pas de notre question. On ne connaît donc sa position que par ses héritiers : c'est la règle de l'historien quand une pensée n'a pas survécu, on la reconstruit par celui qui la transmet.",
            "ʿAbd al-Jabbār, disciple d'Ibn ʿAyyāsh et d'Abū ʿAbd Allāh al-Baṣrī, parle dans *al-Mughnī* de « nos deux maîtres », al-Jubbāʾī et son fils, et dit que la plupart de leurs propos indiquent que le ḥasan est ḥasan par des aspects, et de même le qabīḥ. C'est la preuve textuelle que la théorie des aspects est bien celle des jubbāʾites, et non une invention de ʿAbd al-Jabbār.",
            "Autre prudence : le *Sharḥ al-uṣūl al-khamsa*, que les sources modernes citent sous le nom de ʿAbd al-Jabbār, est un commentaire de ses leçons dont la rédaction est souvent rapportée à son disciple Mānkdīm. Les deux textes sont, pour la doctrine, d'accord.",
          ],
        },
        {
          b: "piege",
          titre: "Jubbāʾites, bahshamiyya, Basriens",
          t: "Chez al-Ījī, « les jubbāʾites » désignent al-Jubbāʾī et ses partisans, fils compris. Les historiens parlent aussi des **Basriens** pour l'ensemble de l'école de Bassora, que l'on oppose aux **Bagdadiens**. Les trois mots ne se recouvrent pas exactement ; dans ce chapitre, « jubbāʾites » nomme la théorie des aspects et « école de Bassora » son cadre institutionnel. Abū l-Ḥusayn al-Baṣrī (m. 436/1044), venu de la même ville, est classé à part par al-Ījī (voir ci-dessous).",
        },
        { b: "h", t: "Trois positions muʿtazilites, selon al-Ījī" },
        {
          b: "p",
          t: "Al-Ījī ne traite pas les muʿtazilites comme un bloc. Il distingue trois manières de rattacher la valeur à l'acte. C'est le cadre où se place la théorie des aspects, et la raison pour laquelle on ne peut réfuter « le » réalisme muʿtazilite d'un seul coup.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. La valeur est intrinsèque à l'acte", t: "Position attribuée aux premiers muʿtazilites et, en particulier, à l'école de Bagdad d'Abū l-Qāsim al-Kaʿbī (m. 319/931). Selon la formule que ʿAbd al-Jabbār lui prête pour la rejeter, l'acte est qabīḥ par son attribut propre et à cause de lui-même, alors que les Basriens le disent qabīḥ à cause d'un aspect comme l'injustice. Des études modernes la rattachent aussi à d'autres anciens, comme Abū l-Hudhayl, al-Naẓẓām ou al-Iskāfī." },
            { titre: "2. Un attribut inhérent au seul qabīḥ", t: "Position attribuée à Abū l-Ḥusayn al-Baṣrī : le mauvais a une propriété réelle qui le rend tel, mais le bon n'en a pas besoin. Al-Ījī ne lui adresse pas d'argument particulier : réfuter l'existence d'une propriété inhérente aux actes qabīḥ en général suffit." },
            { titre: "3. La valeur résulte d'aspects et de considérations", t: "Position des jubbāʾites, que al-Ījī appelle la position principale de l'école de Bassora. C'est l'objet de ce chapitre." },
          ],
        },
        {
          b: "histoire",
          titre: "Pourquoi cette discussion est stratégique",
          t: "La théorie des aspects est la position principale de l'école de Bassora et l'adversaire principal de l'ashʿarisme tardif. Son étude a, de plus, une conséquence de méthode : parce que al-Ījī et al-Rāzī la réfutent, on ne peut juger leurs arguments sans savoir ce qu'elle dit vraiment. Selon la thèse de référence sur al-Ījī, la position des jubbāʾites, telle que ʿAbd al-Jabbār la présente, est la plus forte et la plus profonde des trois ; al-Ījī pourrait même accepter, comme hors du litige, une bonne part de ce que ʿAbd al-Jabbār appelle aspects rationnels (voir la dernière section).",
        },
        {
          b: "retenir",
          t: [
            "La théorie des aspects vient d'Abū ʿAlī al-Jubbāʾī et de son fils Abū Hāshim ; on la lit surtout chez ʿAbd al-Jabbār (*al-Mughnī*, tome 6).",
            "Al-Ījī distingue trois positions muʿtazilites : la valeur intrinsèque (Bagdad), un attribut inhérent au seul qabīḥ (Abū l-Ḥusayn al-Baṣrī), la valeur par aspects (jubbāʾites).",
            "Les œuvres des fondateurs sont perdues : on reconstruit leur pensée par leur héritier le mieux conservé.",
          ],
        },
      ],
    },
    {
      id: "aspects",
      titre: "La théorie des aspects",
      blocs: [
        {
          b: "p",
          t: "Dire qu'un acte est bon ou mauvais, pour les jubbāʾites, n'est pas dire qu'il l'est « en soi », par son seul type (frapper, parler, prendre), ni qu'il l'est parce que Dieu l'a décidé. C'est dire qu'il est accompli sous tel aspect. Ce déplacement est le cœur de la doctrine ; il explique à la fois pourquoi le même geste peut être bon ou mauvais, et pourquoi cette différence n'a rien d'arbitraire.",
        },
        {
          b: "def",
          titre: "aspect (wajh) et considération (iʿtibār)",
          t: [
            "Un **aspect** (*wajh*, pluriel *wujūh*) est la manière dont un acte se présente sous un rapport déterminé : ce qu'il est, dans quelle circonstance, avec quelle suite pour qui. Une **considération** (*iʿtibār*) est cet aspect en tant que l'esprit le prend en compte.",
            "Selon la formule que la thèse tire d'al-Ījī, les jubbāʾites soutiennent que le ḥusn et le qubḥ résultent d'une propriété qui les rend **nécessaires**, bien que cette propriété ne soit pas une propriété réelle : ce sont seulement des aspects et des considérations.",
          ],
        },
        {
          b: "def",
          titre: "propriété réelle et propriété d'aspect",
          t: "Une **propriété réelle** est inhérente à certains actes et entraînerait la même valeur pour eux, quelles que soient les circonstances : si le mensonge avait un qubḥ de ce genre, il serait qabīḥ toujours et partout. Une **propriété d'aspect** n'entraîne la valeur que dans certaines circonstances : l'acte reçoit sa valeur de l'aspect sous lequel il est accompli, et la perd quand l'aspect disparaît.",
        },
        {
          b: "piege",
          titre: "« Considération » ne veut pas dire « relativisme »",
          t: "Le mot iʿtibār ne signifie pas que la valeur varie selon les goûts de l'agent ou de l'observateur. Chez les jubbāʾites, la détermination est **nécessaire** : étant donné l'aspect, la valeur suit, pour tout agent et en tout lieu. Ce qui varie, c'est la présence de l'aspect, non la règle qui relie l'aspect à la valeur. La différence avec la valeur intrinsèque est ailleurs : l'acte, pris sans son aspect, n'est ni ḥasan ni qabīḥ.",
        },
        {
          b: "ex",
          titre: "L'orphelin frappé",
          t: "L'exemple d'al-Ījī est celui d'un garçon orphelin qu'on frappe. Si l'on le frappe pour le corriger, l'aspect de **réforme** rend l'acte ḥasan ; si on le frappe pour le torturer, l'aspect de **torture** le rend qabīḥ. Le geste matériel est identique, la valeur est opposée, et chacune est nécessaire à partir de son aspect. L'exercice consiste à distinguer l'acte (frapper l'orphelin) de l'aspect (réforme, torture).",
        },
        {
          b: "ex",
          titre: "Un autre cas : retenir un enfant par le bras",
          t: "Saisir un enfant par le bras pour l'arracher à une voiture est un acte ḥasan : l'aspect est la prévention d'un dommage plus grand. Le saisir de la même force pour le faire souffrir est qabīḥ : l'aspect est le dommage sans compensation. Le premier aspect est l'un de ceux qui, chez ʿAbd al-Jabbār, retirent le qubḥ (voir « Injustice, mensonge, bénéfice et dommage »).",
        },
        { b: "h", t: "Pas de jugement sans aspect" },
        {
          b: "p",
          t: "ʿAbd al-Jabbār le dit sans détour dans le *Sharḥ al-uṣūl al-khamsa* : tout acte peut recevoir un aspect qui le rend ḥasan, ou l'aspect opposé qui le rend qabīḥ, et juger les actes en eux-mêmes, indépendamment de leurs aspects, n'est pas acceptable. La thèse en fait le principe central du « particularisme » muʿtazilite. Le mot demande une précaution : ce n'est pas le particularisme de Jonathan Dancy (*Ethics Without Principles*, Oxford, 2004), pour qui aucun principe moral n'a de valeur stable d'un cas à l'autre. Chez ʿAbd al-Jabbār, la valeur dépend du contexte, mais la dépendance est **réglée** par des principes universels : tout acte qui porte tel aspect a telle valeur.",
        },
        {
          b: "def",
          titre: "généralisation par la cause (qiyās ʿaqlī)",
          t: "Si un aspect est la cause du qubḥ d'un acte, alors tout acte qui possède cet aspect est qabīḥ. On peut donc connaître le qubḥ d'un acte inconnu en y reconnaissant un aspect déjà connu comme cause. ʿAbd al-Jabbār soutient même qu'on ne peut connaître un acte comme qabīḥ sans connaître l'aspect qui le rend tel. C'est une **analogie rationnelle** : elle étend un jugement d'un cas à un autre par la cause commune (voir, dans la logique arabe classique, le chapitre « Induction, analogie, absurde »).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un aspect donné est cause du qubḥ (de l'injustice, du mensonge).",
            "Tout acte qui possède cet aspect est qabīḥ.",
            "Donc un acte nouveau qui a cet aspect est qabīḥ, même si l'on ne l'a jamais jugé auparavant.",
          ],
        },
        { b: "h", t: "L'argument de l'existence" },
        {
          b: "p",
          t: "Pourquoi chercher quelque chose de plus que l'acte lui-même ? ʿAbd al-Jabbār (*al-Mughnī*, tome 6) répond par un argument de simple bon sens, que les ashʿarites partagent en partie :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si l'existence d'un acte suffisait à le rendre qabīḥ, tous les actes existants seraient qabīḥ ; et si elle suffisait à le rendre ḥasan, tous seraient ḥasan.",
            "Or il y a des actes qui ne sont pas qabīḥ, et des actes qui ne sont pas ḥasan.",
            "Donc l'existence de l'acte n'est pas ce qui le rend qabīḥ, ni ḥasan : il faut une cause supplémentaire.",
          ],
        },
        {
          b: "rem",
          titre: "Un accord apparent, un désaccord sur la cause",
          t: "Les ashʿarites disent aussi que l'acte, en soi, n'est ni ḥasan ni qabīḥ. L'argument de l'existence ne tranche donc pas entre les deux écoles : il établit qu'il faut une source de la valeur *autre que l'acte nu*. Pour les muʿtazilites, cette source est un aspect de l'acte, connu par l'intellect ; pour les ashʿarites, c'est la demande de Dieu. Le litige porte sur la nature et le caractère nécessaire de cette source.",
        },
        { b: "h", t: "Aspects ou commandement : deux conceptions de la valeur" },
        {
          b: "p",
          t: "L'opposition de fond est entre une moralité par les circonstances (les aspects) et une moralité par le commandement. On la voit mieux en comparant, sur quatre points, ce que chaque position affirme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Nature de la valeur", t: "Commandement divin : la valeur est conférée à l'acte par le décret de Dieu. Aspects : la valeur est réelle, elle appartient à l'acte sous son aspect." },
            { titre: "Source", t: "Commandement divin : le décret divin, qui aurait pu être autre. Aspects : l'aspect, qui détermine la valeur de façon nécessaire." },
            { titre: "Connaissance", t: "Commandement divin : la révélation seule fait connaître la valeur. Aspects : la raison en connaît beaucoup, de façon immédiate ou par raisonnement ; la révélation complète et confirme." },
            { titre: "Liberté de Dieu", t: "Commandement divin : Dieu peut tout décider, rien ne Le lie. Aspects : selon les muʿtazilites, Dieu ne fait pas le qabīḥ parce que sa justice et sa sagesse L'en détournent ; les ashʿarites objectent à cette limitation (voir la dernière section)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "L'aspect détermine la valeur de façon nécessaire sans être une propriété réelle de l'acte pris à part ; « considération » n'est pas « relativité ».",
            "Une même action est ḥasan ou qabīḥ selon l'aspect : réforme ou torture, prévention d'un dommage ou dommage inutile.",
            "La valeur d'un aspect se généralise : tout acte qui le porte reçoit la même valeur (analogie rationnelle).",
            "L'argument de l'existence prouve qu'il faut une cause de la valeur autre que l'acte nu ; il ne dit pas encore laquelle.",
          ],
        },
      ],
    },

    {
      id: "statuts",
      titre: "Statuts rationnels et permissibilité",
      blocs: [
        {
          b: "p",
          t: "Si la valeur vient d'aspects que la raison connaît, la raison doit pouvoir dire quels actes sont obligatoires, interdits, permis. Les muʿtazilites tirent cette conséquence : il y a des **statuts rationnels** des actes, qui précèdent la Loi et dont les statuts légaux dérivent. Al-Ījī rapporte leur doctrine sous la forme de deux divisions, selon que l'aspect de l'acte est connu ou non.",
        },
        { b: "h", t: "Première division : l'aspect est connu en particulier" },
        {
          b: "def",
          titre: "les cinq statuts rationnels",
          t: "Quand l'aspect d'un acte est connu par la raison, l'acte reçoit l'un de cinq statuts : **nécessaire** (*wājib*), **interdit** (*ḥarām*), **recommandé** (*mandūb*), **détesté** (*makrūh*), **permis** (*mubāḥ*). Ces cinq statuts sont ceux que la jurisprudence appelle légaux ; les muʿtazilites disent qu'ils ont d'abord un fondement rationnel, et que le jugement légal en dérive (voir, dans la logique déontique, le chapitre « Les cinq qualifications »).",
        },
        {
          b: "rem",
          titre: "Cinq statuts chez al-Ījī, trois catégories de ḥasan chez ʿAbd al-Jabbār",
          t: "La liste de cinq est celle que rapporte al-Ījī. ʿAbd al-Jabbār, lui, définit le ḥasan par trois catégories (permis, recommandé, obligatoire) et le qabīḥ à part ; les statuts « interdit » et « détesté » se rattachent à son qabīḥ. Les deux présentations sont compatibles ; on les compare dans la section suivante.",
        },
        { b: "h", t: "Seconde division : l'aspect est inconnu" },
        {
          b: "p",
          t: "Pour les actes dont la raison ne perçoit pas d'aspect, il n'y a plus que trois possibilités générales : l'**interdiction** (*ḥaẓr*), la **permissibilité** (*ibāḥa*) et la **suspension** (*tawaqquf*, ou *waqf*). C'est la question dite de l'état originel des choses (*al-aṣl fī l-ashyāʾ*) : que dire d'un acte avant toute Loi, quand aucun aspect connu ne le qualifie ? Les trois doctrines sont rapportées par les sources ; la répartition de chacune entre les écoles n'est pas établie ici.",
        },
        {
          b: "p",
          t: "Selon al-Ījī, la grande majorité des actes avant la Loi relèverait de cette seconde division, ce qui fait d'elle le point central de sa critique : si la raison est muette sur presque tous les actes, la révélation reste indispensable pour presque tout.",
        },
        {
          b: "rem",
          titre: "Les muʿtazilites ne disent pas que la raison suffit à tout",
          t: "L'aspect est connu par l'intellect, soit de façon particulière (pour certains actes), soit de façon générale. Mais les muʿtazilites ne prétendent pas que la raison découvre seule *tous* les aspects éthiques : la Loi complète. C'est un modèle de complémentarité entre raison et révélation, que la section sur la connaissance développe.",
        },
        { b: "h", t: "Les deux critiques d'al-Ījī" },
        {
          b: "p",
          t: "Al-Ījī examine la preuve muʿtazilite de l'interdiction, puis celle de la permissibilité. Il ne cherche pas à réfuter les aspects eux-mêmes, mais à ébranler la compétence de la raison sur ces deux terrains.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les muʿtazilites disent : disposer du bien d'autrui sans son autorisation est rationnellement qabīḥ, parce que cela lui nuit ; donc l'usage des choses avant la Loi est interdit.",
            "Mais le dommage au propriétaire est impossible à Dieu, qui ne peut subir aucun tort.",
            "Et tout appartient à Dieu : user des biens du monde n'est pas user de ceux d'un autre.",
            "Donc l'analogie avec la propriété humaine échoue, et la preuve de l'interdiction ne tient pas.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Rendre permis, c'est autoriser l'usage d'un bien.",
            "Seul le propriétaire peut autoriser l'usage de son bien.",
            "Le propriétaire véritable est Dieu.",
            "Donc la permission vient de Dieu seul ; l'intellect n'a pas ce droit, et la permissibilité rationnelle est écartée.",
          ],
        },
        {
          b: "piege",
          titre: "Des objections périphériques",
          t: "La thèse de référence juge que ces deux objections sont périphériques : elles sèment le doute sur la compétence de la raison dans les cas où elle n'a pas d'aspect, sans réfuter la théorie des aspects. Elles n'attaquent que l'application des aspects à un cas particulier, la propriété, et laissent intacte la thèse centrale : là où un aspect est connu, la valeur suit.",
        },
        {
          b: "retenir",
          t: [
            "Les muʿtazilites reconnaissent cinq statuts rationnels, que la Loi reprend ; pour les aspects inconnus, trois doctrines (interdiction, permission, suspension).",
            "Selon al-Ījī, la plupart des actes relèveraient de la seconde division : la critique porte sur la portée réelle de la raison, non sur la théorie des aspects.",
            "La Loi complète la raison, elle ne la remplace pas ; la raison n'est pas déclarée omnisciente.",
          ],
        },
      ],
    },
    {
      id: "abd-al-jabbar",
      titre: "ʿAbd al-Jabbār : ḥasan et qabīḥ",
      blocs: [
        { b: "h", t: "L'acte et la liberté de choix" },
        {
          b: "p",
          t: "Il n'y a de valeur que pour un acte, et il n'y a d'acte que s'il y a quelqu'un qui le fait en connaissance et par un pouvoir. Chez ʿAbd al-Jabbār, l'acte se définit par la capacité (*qudra*) et le savoir de l'agent. C'est un point technique, mais il a une conséquence capitale pour le débat : la liberté de choix est essentielle à la valeur éthique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Pour les muʿtazilites, il n'y a pas d'acte sans pouvoir et sans savoir.",
            "Il n'y a pas de valeur éthique sans acte.",
            "L'argument d'al-Ījī, qui dispute à l'homme un pouvoir réel et un choix, vise à nier ce pouvoir efficace.",
            "Donc il atteint la base même de la théorie muʿtazilite de la valeur.",
          ],
        },
        {
          b: "rem",
          titre: "Une concession à al-Ījī",
          t: "La thèse de référence en conclut qu'al-Ījī a raison sur un point : nier le choix suffit à ruiner la valeur rationnelle des muʿtazilites. C'est pourquoi le débat sur la valeur ne se sépare pas de celui sur le pouvoir humain (voir « Obligation et pouvoir ; rétribution » et « Al-Ījī : kasb, motif et responsabilité »).",
        },
        { b: "h", t: "Les définitions" },
        {
          b: "def",
          titre: "ḥasan (chez ʿAbd al-Jabbār)",
          t: "Le **ḥasan** est ce que son agent a le droit de faire sans mériter le blâme. La définition est **privative** : elle dit ce que l'acte n'entraîne pas. Dans une autre formule du *Mughnī*, c'est ce dont l'agent, *par un aspect*, ne mérite pas de blâme à le faire. Elle englobe le permis, le recommandé et l'obligatoire. Les mots « droit » et « blâme » sont rationnels : on ne parle pas de statuts légaux.",
        },
        {
          b: "def",
          titre: "blâme (dhamm)",
          t: "Selon la définition qu'en donne al-Ījī, le **blâme** consiste à accomplir ou à omettre un acte ou un propos qui signale le rang inférieur d'autrui. Le blâme et la louange sont les notions par lesquelles les deux écoles définissent le mérite (voir « Ḥusn et qubḥ : définitions et trois sens »).",
        },
        {
          b: "def",
          titre: "qabīḥ (chez ʿAbd al-Jabbār)",
          t: "Le **qabīḥ** est l'acte pour lequel son agent, capable, mérite le blâme selon certains aspects. Le blâme n'est donc pas lié à l'acte pris isolément, mais à ses aspects. La définition est large : elle sert à déterminer ensuite les aspects de deux modèles de qabīḥ, le mensonge et l'injustice, avant d'étendre par analogie à tout acte qui leur ressemble.",
        },
        {
          b: "piege",
          titre: "Le qubḥ est positif, le ḥusn souvent privatif",
          t: "ʿAbd al-Jabbār met l'accent sur le qabīḥ plus que sur le ḥasan : le qubḥ résulte toujours d'aspects réels (injustice, mensonge…), tandis que le ḥusn est parfois simplement l'**absence** de qubḥ, comme pour le permis. Ses ḥasan principaux sont la justice et la gratitude envers le bienfaiteur.",
        },
        { b: "h", t: "Les trois catégories du ḥasan" },
        {
          b: "p",
          t: "ʿAbd al-Jabbār classe le ḥasan par le critère du mérite de louange et de blâme. Le même acte peut passer d'une catégorie à l'autre selon l'aspect.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Permis (mubāḥ)", t: "Faire et omettre sont équivalents : aucune louange, aucun blâme. Le permis est « ḥasan et n'a pas de propriété supplémentaire que son ḥusn » (*al-Mughnī*, tome 6). Il ne concerne que les êtres raisonnables : manger ou marcher sont communs aux hommes et aux animaux, mais les animaux n'ont pas de valeur." },
            { titre: "Recommandé (nadb)", t: "Louable à accomplir, non blâmable à omettre. Si le bénéfice ne va pas à autrui, c'est le simple acte recommandé ; si le bénéfice passe à autrui sans lui être dû, c'est la **bienfaisance** (*tafaḍḍul*, *iḥsān*)." },
            { titre: "Obligatoire (wājib)", t: "Louable à accomplir, blâmable à omettre. L'idée de mérite (*istiḥqāq*) repose sur le bénéfice et le dommage ; quand l'un ou l'autre est manifeste, l'intellect ne peut s'abstenir de juger." },
          ],
        },
        {
          b: "rem",
          titre: "La bienfaisance et la surérogation",
          t: "La distinction entre un acte recommandé dont l'agent est le seul bénéficiaire et la bienfaisance gratuite envers autrui rappelle ce que la philosophie morale contemporaine appelle la **surérogation** : l'acte bon que personne ne peut exiger. ʿAbd al-Jabbār la formule, comme souvent chez lui, avec un critère de dette (*mustaḥaqq*) : ce qui est dû relève de l'obligatoire, ce qui est donné sans être dû, de la bienfaisance.",
        },
        {
          b: "def",
          titre: "muqabbiḥāt, wājibāt, muḥassināt",
          t: "Les trois mots désignent, dans le vocabulaire de ʿAbd al-Jabbār, les **aspects qui rendent qabīḥ** (*muqabbiḥāt*), les aspects qui rendent **obligatoire** (*wājibāt*) et les aspects qui rendent **ḥasan** (*muḥassināt*).",
        },
        { b: "h", t: "Les qabīḥ connus par la raison" },
        {
          b: "p",
          t: "ʿAbd al-Jabbār dresse une liste de dix catégories de qabīḥ que la raison connaît (*al-Majmūʿ fī l-muḥīṭ bi-l-taklīf*, d'après la thèse de référence) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'injustice.",
            "Le mensonge.",
            "Commander le qabīḥ.",
            "Empêcher le ḥusn.",
            "Avoir l'intention du qabīḥ.",
            "Haïr le ḥusn.",
            "L'inutile (*ʿabath*), l'acte sans but.",
            "L'ignorance.",
            "La corruption.",
            "Ce qui conduit à se nuire à soi-même.",
          ],
        },
        { b: "h", t: "Le devoir de gratitude et les actes cultuels" },
        {
          b: "p",
          t: "Parmi les ḥasan rationnels, le devoir de gratitude envers le bienfaiteur (*shukr al-munʿim*) joue chez les muʿtazilites un rôle fondateur : il est la base classique du devoir de connaître Dieu et de L'adorer. L'argument est discuté dans d'autres chapitres (voir « Dieu, obligation et mensonge divin »).",
        },
        {
          b: "p",
          t: "Reste la question des actes dits cultuels. La Loi en est la source principale, mais ʿAbd al-Jabbār soutient que la raison en conçoit le ḥusn en revenant aux aspects intuitifs : c'est un raisonnement par analogie *a fortiori* (*qiyās al-awlā*). L'exemple qu'il donne est le tour de la Kaʿba (*ṭawāf*), d'après le texte que cite la thèse de référence :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Il est ḥasan de faire le tour de la demeure d'un homme pour s'enquérir de son état.",
            "Le tour de la Maison de Dieu comporte, de plus, un bénéfice et une grâce.",
            "Donc, à plus forte raison, il est ḥasan.",
          ],
        },
        {
          b: "p",
          t: "La conclusion de la thèse est nuancée : la raison, au départ, ne détecte pas les aspects des actes cultuels et dépend de la Loi pour les détails ; elle ne conçoit leur ḥusn que par le retour à des aspects qu'elle connaît déjà.",
        },
        {
          b: "retenir",
          t: [
            "Le ḥasan est ce dont l'agent n'est pas blâmable (définition privative) ; le qabīḥ est ce pour quoi il est blâmable selon des aspects.",
            "Trois catégories de ḥasan : permis, recommandé (dont la bienfaisance), obligatoire.",
            "Le qubḥ est positif (des aspects réels), le ḥusn est souvent privatif.",
            "Pour les actes cultuels, la raison raisonne *a fortiori* à partir d'aspects connus et s'en remet à la Loi pour les détails.",
          ],
        },
      ],
    },

    {
      id: "injustice-mensonge",
      titre: "Injustice, mensonge, bénéfice et dommage",
      blocs: [
        { b: "h", t: "La méthode : deux modèles, puis l'analogie" },
        {
          b: "p",
          t: "ʿAbd al-Jabbār ne dresse pas une liste close d'actes mauvais. Il définit le qabīḥ largement, détermine avec soin les aspects de deux qabīḥ modèles, le mensonge et l'injustice, puis étend par analogie à tout acte qui présente les mêmes aspects. L'injustice et le mensonge sont ainsi, dans sa théorie, ce que sont les cas paradigmatiques dans un raisonnement par exemples.",
        },
        { b: "h", t: "L'injustice (ẓulm)" },
        {
          b: "def",
          titre: "ẓulm, ḍarar",
          t: "Le **ẓulm** est traduit ici par « injustice » et le **ḍarar** par « dommage ». Ce choix est celui de la thèse de référence, qui le juge plus précis que la traduction de Hourani (*Islamic Rationalism*, Oxford, 1971) : « acte répréhensible » pour le premier mot et « blessure » pour le second.",
        },
        {
          b: "p",
          t: "Pour ʿAbd al-Jabbār (*Sharḥ al-uṣūl al-khamsa*), un acte est une injustice quand il possède **quatre aspects**, ensemble :",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Dommage sans bénéfice", t: "L'acte inflige un dommage pur, qui n'est accompagné d'aucun bénéfice pour celui qui le subit." },
            { titre: "2. Pas de prévention d'un plus grand dommage", t: "Le dommage n'écarte pas un dommage plus grand." },
            { titre: "3. Sans mérite (istiḥqāq)", t: "Le dommage n'est pas mérité : celui qui le subit ne l'a pas encouru." },
            { titre: "4. Pas même supposé avantageux", t: "On ne suppose pas que l'acte comporte un bénéfice ni qu'il prévient un plus grand dommage : ce quatrième aspect reprend les deux premiers sur le terrain de la conjecture." },
          ],
        },
        {
          b: "p",
          t: "L'injustice est donc une **conjonction** : dommage, absence de compensation par un bénéfice, absence de prévention d'un plus grand dommage, absence de mérite. Il suffit qu'un seul aspect manque pour que le qubḥ disparaisse. Une opération chirurgicale douloureuse n'est pas une injustice, car elle prévient un mal plus grand ; une peine méritée n'en est pas une non plus, car le dommage est mérité.",
        },
        {
          b: "rem",
          titre: "Le quatrième aspect fait entrer la croyance de l'agent",
          t: "Le quatrième aspect n'ajoute rien de neuf quant aux faits : il affirme que la simple *conjecture* d'un bénéfice ou d'une prévention suffit à écarter le qubḥ. L'injustice dépend donc aussi de ce que l'on suppose de l'acte, ce qui introduit dans la définition ce qui relève, en philosophie contemporaine, de l'épistémique. Un chirurgien qui opère en tenant l'opération pour bénéfique n'est pas dans la situation de qui frappe sans raison.",
        },
        { b: "h", t: "Le mensonge (kadhib)" },
        {
          b: "p",
          t: "Dans le cadre muʿtazilite, le mensonge est un énoncé qui n'est pas conforme à ce qu'il rapporte. Il est qabīḥ quand il ne comporte aucun bénéfice et ne prévient aucun dommage plus grand (*al-Mughnī*, tome 6). La structure est la même que pour l'injustice : le qubḥ vient de l'absence de bénéfice et de prévention. Il en résulte que le mensonge n'est pas toujours qabīḥ ; il peut être ḥasan si ses aspects de qubḥ manquent.",
        },
        {
          b: "ex",
          titre: "Mentir pour sauver un prophète",
          t: "Pour les jubbāʾites, mentir pour sauver un prophète est ḥasan : le mensonge y prévient un dommage plus grand. Pour ceux qui tiennent le qubḥ du mensonge pour essentiel, au contraire, il est toujours qabīḥ. Le contraste est exactement celui des propriétés réelle et d'aspect de la section précédente. On y reconnaît aussi un cas classique de la philosophie morale (Kant, *Sur un prétendu droit de mentir par humanité*, 1797) : pour le philosophe de Königsberg, mentir est toujours mal, même devant un assassin ; ʿAbd al-Jabbār, qui raisonne par aspects, répond autrement.",
        },
        {
          b: "rem",
          titre: "La véracité n'est pas, en soi, une valeur",
          t: "Dire une vérité banale (« le ciel est au-dessus de nous ») n'a pas de valeur éthique en soi : ʿAbd al-Jabbār ne tient pas toujours la véracité pour l'un des aspects primordiaux, car elle n'est pas toujours louable. Ce qui compte, ce sont les aspects de bénéfice et de dommage qui accompagnent l'énoncé.",
        },
        {
          b: "piege",
          titre: "Corriger une définition imprécise",
          t: "La phrase « un mensonge n'a aucun bénéfice et ne prévient aucun dommage » est imprécise : le mensonge n'est pas défini par l'absence de bénéfice, il est défini comme un énoncé non conforme au réel, et il est qabīḥ lorsque cette absence s'y ajoute. Définition et condition du qubḥ sont deux choses.",
        },
        { b: "h", t: "Bénéfice, dommage et leurs définitions" },
        {
          b: "def",
          titre: "nafʿ, ṣalāḥ, ḍarar, fasād",
          t: [
            "Selon les définitions muʿtazilites que rapporte al-Rāzī, le **bénéfice** (*nafʿ*) et l'**avantage** (*ṣalāḥ*) sont le plaisir (*ladhdha*) et la joie (*surūr*) ; le **dommage** (*ḍarar*) et le **désavantage** (*fasād*) sont la douleur (*alam*) et le chagrin (*ghamm*).",
            "Ibn al-Malāḥimī (m. 536/1141) précise : le dommage est la douleur, ou ce qui lui ressemble (chagrin, perte d'un bénéfice), ou ce qui y mène ; le bénéfice est le plaisir, la joie, ce qui y mène (les instruments, comme l'or ou l'argent, *muʿaddāt*) et ce qui en est la condition préalable (comme la vie, *musaḥḥiḥ*). La « perte » est soit la prévention (*manʿ*) d'un bénéfice, soit sa suppression (*izāla*).",
          ],
        },
        {
          b: "p",
          t: "D'où dix types de dommage selon Ibn al-Malāḥimī, que le même texte illustre par des exemples familiers :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La douleur (un coup).",
            "Le chagrin (des injures).",
            "La prévention du plaisir (empêcher quelqu'un de manger, ou de dormir avec son épouse).",
            "La prévention de la joie (l'empêcher de voir ses proches).",
            "La suppression du plaisir.",
            "La suppression de la joie.",
            "La prévention de ce qui mène au plaisir (l'empêcher de gagner sa vie).",
            "La suppression de ce qui rend le plaisir possible (usurper ses biens).",
            "La suppression de ce qui mène à la joie.",
            "La suppression de ce qui rend la joie possible.",
          ],
        },
        { b: "h", t: "Le bon n'est pas l'avantageux" },
        {
          b: "p",
          t: "Il serait tentant d'en conclure que les muʿtazilites définissent le bon par l'avantageux. ʿAbd al-Jabbār l'exclut expressément, d'après le résumé de Shihadeh : le jugement moral est objectif ; le bénéfice, lui, est relatif à l'agent. Les deux notions ne sont donc pas les mêmes.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un acte peut être à la fois avantageux et mauvais, ou désavantageux et bon.",
            "Une punition méritée est un dommage, et pourtant elle est bonne (elle est juste).",
            "Un vol qui enrichit le voleur est avantageux pour lui, et pourtant mauvais.",
            "Donc le bon et l'avantageux sont deux notions distinctes : le premier est objectif, le second relatif à l'agent.",
          ],
        },
        {
          b: "rem",
          titre: "Cette distinction, Rāzī la fera disparaître",
          t: "Le nœud de la théorie de ʿAbd al-Jabbār est que le bénéfice et le dommage ne sont pas ce que « bon » et « mauvais » *signifient* ; ils sont ce qui, en général, *rend* un acte bon ou mauvais. Rāzī écrasera cette distinction dans sa métaéthique (voir « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa »).",
        },
        { b: "h", t: "Une théorie téléologique ?" },
        {
          b: "p",
          t: "Il faut éviter un raccourci : dire que ʿAbd al-Jabbār est un utilitariste déontologique. Disons plutôt que sa théorie est **centrée sur bénéfice et dommage**, avec des devoirs rationnels qui ne se réduisent pas à une maximisation. Trois traits le montrent. L'aspect du mérite (*istiḥqāq*) n'est pas une quantité de bénéfice. Une peine méritée est bonne, bien qu'elle soit un dommage. Et la valeur reste, pour les muʿtazilites basriens, en un sens intrinsèque : la malveillance et la bonté ne tiennent pas aux conséquences réelles, souvent subjectives, mais à ce qu'elles sont. Cette dimension téléologique a influencé Rāzī, par ailleurs opposé à leurs doctrines centrales (voir « Déontologie et conséquentialisme » pour la distinction des familles).",
        },
        { b: "h", t: "Ce qu'al-Ījī concède" },
        {
          b: "p",
          t: "Al-Ījī ne nie pas que la raison conçoive le qubḥ du dommage : il dit expressément que détecter par l'intellect le bénéfice et le dommage n'est pas le litige (*Mawāqif*, d'après la thèse). La différence tient au statut de ce jugement.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Lecture ashʿarite (al-Ījī)", t: "« Le dommage est qabīḥ » est vrai selon la nature et l'intérêt. C'est une valeur **contingente**, relative, temporelle, séparable de l'acte : elle ne dit rien du mérite devant Dieu." },
            { titre: "Lecture muʿtazilite (ʿAbd al-Jabbār)", t: "« Le dommage est qabīḥ » est vrai **nécessairement** et en tout lieu : la valeur est permanente, essentielle au concept de qabīḥ, et la connaissance qu'on en a est nécessaire." },
          ],
        },
        {
          b: "p",
          t: "Le contenu de la connaissance éthique intuitive de ʿAbd al-Jabbār se ramène, pour l'essentiel, au bénéfice et au dommage ; al-Ījī n'est donc pas en désaccord complet. Il y a accord partiel sur le contenu, désaccord sur le statut : relatif et contingent chez lui, nécessaire et essentiel chez ʿAbd al-Jabbār.",
        },
        {
          b: "retenir",
          t: [
            "L'injustice est une conjonction de quatre aspects ; l'absence d'un seul fait disparaître le qubḥ.",
            "Le mensonge est un énoncé non conforme au réel, qabīḥ sans bénéfice ni prévention ; il peut être ḥasan (sauver un prophète).",
            "Bénéfice = plaisir, joie ; dommage = douleur, chagrin ; Ibn al-Malāḥimī en distingue dix types.",
            "Le bon n'est pas l'avantageux : la peine méritée est un dommage et reste bonne.",
            "Al-Ījī accepte le contenu (bénéfice, dommage), pas le statut (nécessaire et essentiel).",
          ],
        },
      ],
    },

    {
      id: "connaissance",
      titre: "Connaître les aspects : intuition, raison et révélation",
      blocs: [
        {
          b: "p",
          t: "Une doctrine des aspects pose aussitôt la question : comment connaît-on les aspects ? Pour les muʿtazilites, l'intellect les découvre. Il ne les crée pas : c'est un outil qui perçoit des aspects déjà là, non un donateur de valeur. Cette distinction entre découvrir et créer est celle du réalisme éthique (voir plus bas) ; elle explique aussi que la raison ne connaisse pas *toutes* les valeurs, d'où la nécessité de la prophétie.",
        },
        { b: "h", t: "Trois niveaux de connaissance de l'aspect" },
        {
          b: "p",
          t: "Al-Ījī, résumant la position muʿtazilite, distingue trois niveaux de connaissance d'un aspect, avec un exemple pour chacun :",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Nécessaire (ḍarūrī) : évidence immédiate", t: "Le ḥusn de dire une vérité utile ; le qubḥ de mentir de façon nuisible. L'esprit les saisit sans raisonnement." },
            { titre: "2. Spéculatif (naẓarī) : raisonnement", t: "Le ḥusn de dire une vérité nuisible ; le qubḥ d'un mensonge utile. Ici l'utilité et la véracité divergent : il faut raisonner pour trancher." },
            { titre: "3. Légal (sharʿī) : révélation", t: "Ce que la raison ne perçoit pas et que la Loi enseigne : le ḥusn de jeûner le dernier jour de Ramaḍān, le qubḥ de jeûner le premier jour de Shawwāl (jour de la fête de la rupture)." },
          ],
        },
        {
          b: "p",
          t: "Pour ʿAbd al-Jabbār, la connaissance éthique est de deux sortes : **intuitive** (*ḍarūrī*) pour les aspects manifestes (le mensonge, la justice, la véracité utile, la bienfaisance), **spéculative** (*naẓarī*) pour les autres. Le vrai litige avec al-Ījī, dit la thèse de référence, est que ʿAbd al-Jabbār affirme la **nécessité** de cette connaissance de base, et que la Loi ne peut rien proposer d'autre que cette connaissance.",
        },
        { b: "h", t: "L'argument transcendantal de ʿAbd al-Jabbār" },
        {
          b: "p",
          t: "ʿAbd al-Jabbār (*al-Majmūʿ fī l-muḥīṭ bi-l-taklīf*) soutient que la connaissance des *muqabbiḥāt*, des *wājibāt* et des *muḥassināt* est nécessaire et fait partie de l'intellect même. Sinon, on ne pourrait jamais la connaître, car réfléchir et inférer supposent un intellect complet. L'argument est une régression qui évite le cercle :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Spéculer et inférer exigent un intellect complet.",
            "Un intellect complet possède déjà la connaissance éthique de base.",
            "Donc cette connaissance ne peut pas elle-même provenir d'une spéculation.",
            "Donc elle est nécessaire et innée ; elle rend l'homme apte à recevoir une charge (*taklīf*).",
          ],
        },
        {
          b: "rem",
          titre: "La force et la limite de l'argument",
          t: "La force de l'argument est de montrer qu'une connaissance morale *dérivée* suppose une connaissance morale *non dérivée* : on ne peut raisonner sur le bien sans en posséder déjà quelque notion. Sa limite est dans la deuxième prémisse : pourquoi la connaissance éthique de base serait-elle une partie de l'intellect plutôt que de l'expérience ou de l'éducation ? L'argument décrit les conditions d'un jugement moral raisonné ; il ne prouve pas à lui seul qu'elles sont innées.",
        },
        { b: "h", t: "Raison et révélation : une complémentarité" },
        {
          b: "p",
          t: "Si la raison connaît l'essentiel, à quoi sert la révélation ? ʿAbd al-Jabbār répond de trois manières, qui se complètent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un rôle de confirmation", t: "La connaissance nécessaire du bénéfice et du dommage est inscrite dans l'intellect. Quand on ne la découvre pas, Dieu envoie des prophètes, qui confirment ce que Dieu a déjà inscrit (*Sharḥ al-uṣūl al-khamsa*)." },
            { titre: "Un même objet, plusieurs méthodes", t: "Savoir par la raison ou par la révélation qu'un acte nuit revient à connaître son qubḥ : « avoir plusieurs méthodes n'affecte pas l'objet ». La raison et la révélation convergent." },
            { titre: "Un rôle d'information", t: "La raison connaît les **principes** (rechercher le bénéfice, éviter le dommage) ; elle ignore les **faits particuliers** (quelle herbe soigne, quelle herbe nuit). Les prophètes informent des faits sans contredire les principes." },
          ],
        },
        {
          b: "ex",
          titre: "L'analogie des médecins",
          t: "Les médecins nous disent : « cette herbe est utile, celle-ci est nuisible ». Nous savons déjà, sans eux, qu'il est nécessaire d'éviter le dommage ; ce que nous apprenons d'eux, c'est *quelle* herbe nuit. La raison est le principe, la révélation est l'information sur le cas. De même, la révélation ne peut rien apporter de contraire à la raison.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La connaissance morale de base est nécessaire et universelle.",
            "La Loi ne peut pas la contredire.",
            "Donc la raison est un critère de la révélation en matière morale.",
          ],
        },
        {
          b: "piege",
          titre: "Une coquille de traduction",
          t: "Dans la citation de ʿAbd al-Jabbār, la phrase « la nécessité (ḥusn) » est une coquille : il faut lire : nous savons le ḥusn du premier terme (le bénéfice) et le qubḥ du second (le dommage). Le sens est justement que le bénéfice est ḥasan et le dommage qabīḥ.",
        },
        {
          b: "retenir",
          t: [
            "L'intellect découvre les aspects, il ne crée pas la valeur ; trois niveaux : nécessaire, spéculatif, légal.",
            "La connaissance éthique de base est nécessaire et innée, selon un argument régressif.",
            "Raison et révélation ne se contredisent pas : la révélation confirme les principes et informe des faits particuliers (analogie des médecins).",
          ],
        },
      ],
    },
    {
      id: "hourani-ross-realisme",
      titre: "Hourani, Ross et le réalisme éthique",
      blocs: [
        { b: "h", t: "L'intuitionnisme britannique et ʿAbd al-Jabbār" },
        {
          b: "p",
          t: "George F. Hourani (*Islamic Rationalism: The Ethics of ʿAbd al-Jabbār*, Oxford, 1971 ; *Reason and Tradition in Islamic Ethics*, Cambridge, 1985) a rapproché l'éthique de ʿAbd al-Jabbār de l'**intuitionnisme** britannique, en particulier de celui de William David Ross (*The Right and the Good*, Oxford, 1930). L'intuitionnisme éthique soutient que certaines vérités morales fondamentales sont saisies directement par l'esprit, sans être déduites. Les devoirs *prima facie* de Ross sont présentés dans « Déontologie et conséquentialisme », et le parallèle avec le vocabulaire de Ross dans « Ḥusn et qubḥ : définitions et trois sens ». On compare ici les structures.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce qui rapproche", t: "Des vérités morales premières sont connues sans démonstration ; elles sont pluralistes (justice, gratitude, bienfaisance, non-malfaisance) ; elles s'appliquent à tous ; ils sont connus par l'intuition, à la manière dont on connaît des faits évidents." },
            { titre: "Une différence de contenu", t: "Chez Ross, plusieurs devoirs distincts ne se ramènent pas les uns aux autres. Chez ʿAbd al-Jabbār, le contenu de la connaissance intuitive se ramène, pour l'essentiel, au bénéfice et au dommage, avec le mérite." },
            { titre: "Une différence de structure", t: "Les devoirs *prima facie* de Ross peuvent entrer en conflit et se tranchent par le jugement. Les aspects de ʿAbd al-Jabbār s'additionnent en **conjonction** : un acte est une injustice si les quatre aspects sont réunis, et il suffit qu'un manque pour qu'il cesse d'en être une." },
            { titre: "Une différence de finalité", t: "Chez ʿAbd al-Jabbār, l'obligation est liée à la louange et au blâme de l'agent et à la justice divine, non à la seule intuition." },
          ],
        },
        {
          b: "piege",
          titre: "Un rapprochement instructif mais fragile",
          t: "Le parallèle aide à comprendre ce qu'est un intuitionnisme théiste ; il ne doit pas faire de ʿAbd al-Jabbār un disciple anticipé de Ross. L'un écrit dans un cadre théologique, où le juste engage aussi la sagesse et la justice de Dieu, l'autre dans un cadre qui n'est pas celui d'une théologie. Voir « L'éthique du kalām : cadre, sources et auteurs » (Historiographie).",
        },
        { b: "h", t: "Le réalisme éthique muʿtazilite" },
        {
          b: "def",
          titre: "réalisme éthique muʿtazilite",
          t: "Pour les muʿtazilites, les valeurs sont des attributs réels des actes, **indépendants** des jugements, décisions, émotions et conventions des agents ou des observateurs, humains ou divins. L'esprit les reconnaît comme il reconnaît des faits non moraux du monde extérieur.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le jugement de valeur sur un acte renvoie à quelque chose qui revient à l'acte lui-même (*amr yaʿūdu ʿalā l-fiʿl yakhtaṣṣu bihi*, ʿAbd al-Jabbār, *al-Mughnī*, tome 6).",
            "L'esprit reconnaît certaines vérités éthiques comme il reconnaît des faits non éthiques.",
            "Certaines vérités éthiques sont connues par la raison autonome, d'autres avec l'aide de la révélation.",
            "Cette connaissance est immédiate (*ḍarūrī*) ou discursive (*naẓarī*).",
          ],
        },
        {
          b: "p",
          t: "Al-Rāzī le résume ainsi, ce qui donne la manière dont un ashʿarite présente son adversaire (*Nihāyat al-ʿuqūl*) : le mauvais est mauvais en vertu de quelque chose qui lui revient, et la raison connaît cet aspect, de façon autonome ou non.",
        },
        { b: "h", t: "Trois variantes" },
        {
          b: "cartes",
          items: [
            { titre: "Le réalisme de l'essence (Bagdad)", t: "La valeur est un attribut réel dans l'essence de l'acte, indépendant des circonstances de l'agent et des conséquences. Mentir et tuer sont mauvais et interdits absolument. C'est la position que critiquent à la fois ʿAbd al-Jabbār et les ashʿarites." },
            { titre: "Le réalisme des aspects (jubbāʾites)", t: "La valeur dépend de l'aspect sous lequel l'acte est accompli. Infliger la douleur n'est mauvais que s'il n'entraîne ni plus grand bénéfice ni évitement d'un plus grand mal. C'est la branche la plus répandue." },
            { titre: "Le réalisme asymétrique (Abū l-Ḥusayn)", t: "Une propriété réelle explique le seul qabīḥ ; le ḥasan s'explique par l'absence de qubḥ." },
          ],
        },
        {
          b: "rem",
          titre: "Aspect et concept : une lecture à la manière de Moore",
          t: "ʿAbd al-Jabbār ne définit pas le qabīḥ comme « ce qui cause un dommage » : il le définit par le blâme mérité, et il présente le dommage comme l'*aspect qui fonde* ce blâme. La distinction entre ce que le mot signifie et ce qui rend une chose telle rappelle celle de G. E. Moore entre le concept du bien et les propriétés naturelles qui l'accompagnent (*Principia Ethica*, 1903 : « question ouverte », voir « Métaéthique, valeurs et faits »). C'est une lecture interprétative, non une thèse de l'auteur, mais elle éclaire pourquoi ʿAbd al-Jabbār peut parler de dommage sans réduire le bon à l'utile.",
        },
        { b: "h", t: "Universalité et Dieu" },
        {
          b: "p",
          t: "Les principes éthiques fondamentaux sont, pour les muʿtazilites, universels et immuables : ils s'appliquent à tous, humains **et Dieu**. De là des obligations de Dieu, fondées sur sa justice, sa sagesse, sa bienfaisance (*iḥsān*) et sa véracité. ʿAbd al-Jabbār précise que Dieu, agent volontaire capable des deux, ne fait pourtant pas le mal, car Il en connaît la malveillance intrinsèque ; Il agit pour le bien (*ṣalāḥ*, *maṣlaḥa*) des humains. Les Bagdadiens vont plus loin : Dieu est tenu, à certains égards, de faire le meilleur (*aṣlaḥ*). Cette matière est traitée dans « Dieu, obligation et mensonge divin » et « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) ».",
        },
        {
          b: "rem",
          titre: "Ce que la doctrine apporte à la théologie islamique",
          t: "La théorie des aspects veut rendre intelligibles à la fois la justice de Dieu et la responsabilité de l'homme : si les valeurs sont réelles et connues de tous, la charge (*taklīf*) a un sens, le blâme et la récompense ne sont pas arbitraires, et la prophétie est un secours, non une imposition. Elle offre aussi un langage moral commun avec ceux qui ne reconnaissent pas la révélation. Son prix, selon ses adversaires, est la limitation de la liberté divine ; c'est l'objet de la section suivante.",
        },
        {
          b: "retenir",
          t: [
            "Hourani rapproche ʿAbd al-Jabbār de l'intuitionnisme de Ross ; le parallèle vaut pour l'intuition des principes, non pour la structure ni pour la finalité.",
            "Le réalisme muʿtazilite affirme des valeurs réelles, indépendantes de tout jugement, connues comme des faits.",
            "Trois variantes : essence (Bagdad), aspects (jubbāʾites), attribut du seul qabīḥ (Abū l-Ḥusayn).",
            "Les principes valent aussi pour Dieu : de là ses obligations.",
          ],
        },
      ],
    },

    {
      id: "objections",
      titre: "Objections ashʿarites et réponses",
      blocs: [
        {
          b: "p",
          t: "On vient d'exposer la doctrine dans sa force. Elle n'a pas manqué d'adversaires : les ashʿarites tardifs lui opposent plusieurs arguments, dont la plupart relèvent d'autres chapitres (la contrainte et le choix dans « Al-Ījī : la raison ne fonde pas la valeur », la contingence de la valeur et les définitions muʿtazilites du mauvais dans « Rāzī contre le réalisme muʿtazilite et éthique divine »). On ne reprend ici que les objections qui visent la théorie des aspects elle-même, avec ce que la doctrine peut répondre.",
        },
        { b: "h", t: "L'argument de la demande (ṭalab)" },
        {
          b: "p",
          t: "Dans le *Sharḥ Mukhtaṣar*, al-Ījī lance contre les jubbāʾites un argument qu'il juge décisif. L'ashʿarite tient que le ḥusn et le qubḥ d'un acte, c'est que Dieu le demande ou demande de s'en abstenir. Les jubbāʾites disent au contraire que la demande suit l'aspect. L'argument est le suivant :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si le ḥusn ou le qubḥ d'un acte dépendait d'autre chose que de la demande divine (un aspect), la demande ne s'attacherait pas à l'acte par elle-même, mais par l'intermédiaire de cet aspect.",
            "Or l'attachement d'une demande à ce qui est demandé est **essentiel** : on sait nécessairement que la demande est un attribut qui a une relation à ce qui est demandé (*maṭlūb*), et sa réalité ne se conçoit que par cette relation.",
            "Ce qui est essentiellement relatif ne dépend pas d'un tiers.",
            "Donc il n'existe pas d'aspects efficaces qui feraient la valeur des actes.",
          ],
        },
        {
          b: "p",
          t: "La forme est celle d'un *modus tollens* sur « si la valeur vient d'un aspect, alors la demande s'attache par intermédiaire » : on réfute l'antécédent en niant le conséquent. La thèse de référence note que l'argument « semble assez philosophique et difficile » ; sa prémisse la plus fragile est la troisième.",
        },
        { b: "h", t: "Les deux réponses d'al-Taftāzānī" },
        {
          b: "p",
          t: "Al-Taftāzānī (m. 792/1390), commentateur de ce passage, fait deux remarques. La première porte sur la portée : l'argument vaut contre tous les muʿtazilites, car affirmer que le ḥusn et le qubḥ sont la conséquence rationnelle de la demande exclut toute autre cause (attributs, aspects). La thèse y objecte que contre la valeur par attributs intrinsèques l'argument ne tient pas : il vise donc surtout les jubbāʾites.",
        },
        {
          b: "p",
          t: "La seconde est une objection de fond : l'attachement de la demande n'a pas lieu avant que l'acte soit qualifié par ses attributs ou aspects. L'objet demandé est l'acte **avec** ses aspects. Les aspects ne sont donc pas extérieurs à l'attachement, et l'impossibilité d'une demande sans objet demandé est écartée. La prémisse sur la dépendance d'un tiers est ainsi mise en cause. La thèse juge cette objection valable.",
        },
        {
          b: "rem",
          titre: "Ce que la doctrine peut en tirer",
          t: "Un muʿtazilite dirait : la demande divine est la demande d'un acte déjà qualifié ; elle suit la valeur, elle ne la constitue pas. Cela rejoint exactement le dilemme d'Euthyphron (voir « Métaéthique, valeurs et faits ») : Dieu demande l'acte parce qu'il est bon, non l'inverse. Les ashʿarites tiennent que prendre cette branche limite la souveraineté de Dieu.",
        },
        { b: "h", t: "La variation du bénéfice et du dommage (al-Jurjānī)" },
        {
          b: "p",
          t: "Al-Jurjānī (m. 816/1413, *Sharḥ al-Mawāqif*) objecte que le bénéfice et le dommage sont des choses ajoutées, non des propriétés réelles, sinon ils ne varieraient pas selon les agents, comme un même corps ne peut être noir et blanc pour deux personnes.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une propriété réelle ne dépend pas de l'observateur.",
            "Le bénéfice et le dommage dépendent de l'agent : ce qui est utile à l'un nuit à l'autre.",
            "Donc ce ne sont pas des propriétés réelles.",
          ],
        },
        {
          b: "p",
          t: "Réponse possible, qui reste à discuter : le bénéfice est **relationnel**, non subjectif. C'est une relation entre un acte et un sujet, et une relation est réelle. Le fait qu'une même eau désaltère l'un et incommode l'autre ne prouve pas que la désaltération n'est pas réelle : elle l'est, mais toujours *pour quelqu'un*. De plus, chez ʿAbd al-Jabbār, le jugement moral n'est pas le bénéfice, mais la valeur qui s'ensuit selon l'aspect (voir « Injustice, mensonge, bénéfice et dommage ») : la relativité du bénéfice ne rend pas relatif le jugement.",
        },
        { b: "h", t: "Ce qui change ne peut être intrinsèque" },
        {
          b: "p",
          t: "L'argument ashʿarite classique contre les muʿtazilites partisans de la valeur intrinsèque, ceux de Bagdad, est simple : ce qui change ne peut être intrinsèque. Il s'ajoute, chez al-Ījī, un argument du menteur, qui vise aussi Abū l-Ḥusayn al-Baṣrī (voir « Al-Ījī : la raison ne fonde pas la valeur »).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une qualité intrinsèque ne change pas.",
            "La valeur de « dire » une phrase change selon les circonstances (le mensonge qui sauve une vie).",
            "Donc la valeur n'est pas intrinsèque.",
          ],
        },
        {
          b: "rem",
          titre: "Cet argument ne touche pas la théorie des aspects",
          t: "Les jubbāʾites ne disent pas que la valeur est intrinsèque à l'acte : ils disent qu'elle est liée de façon nécessaire à ses aspects. Que la valeur change avec les circonstances n'est donc pas une objection pour eux, c'est leur thèse. Ce qui ne change pas, c'est la règle qui relie l'aspect à la valeur. L'argument est efficace contre le réalisme de l'essence ; il l'est beaucoup moins contre le réalisme des aspects. C'est la raison pour laquelle les ashʿarites cherchent d'autres arguments contre celui-ci.",
        },
        { b: "h", t: "Pourquoi Dieu ne fait pas le qabīḥ" },
        {
          b: "p",
          t: "Ashʿarites et muʿtazilites s'accordent sur un point : Dieu ne fait pas d'acte qabīḥ. Mais ils ne s'accordent pas sur la raison, et c'est la ligne de partage de tout ce qui suit sur Dieu.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ashʿarites", t: "Le qubḥ est inconcevable pour Dieu : le qabīḥ est ce que la Loi interdit, et Dieu n'est pas soumis à une loi. Il n'y a donc, pour Lui, pas de qabīḥ à ne pas faire." },
            { titre: "Muʿtazilites", t: "Dieu pourrait le faire, mais ne le fait pas, à cause de sa justice et de sa sagesse. Dieu a le pouvoir sur le qabīḥ : il y renonce, non par impuissance." },
          ],
        },
        {
          b: "p",
          t: "Le deuxième argument d'al-Ījī, tiré de la liberté de Dieu, suppose que les muʿtazilites nient que Dieu ait le pouvoir de commander le contraire du côté prépondérant. Selon la thèse de référence, c'est une limite : la position de Bassora est que Dieu *a* ce pouvoir. L'idée contraire, que le pouvoir de Dieu ne porte pas sur le qabīḥ, est celle d'al-Naẓẓām et de ses partisans, que ʿAbd al-Jabbār critique (*Sharḥ al-uṣūl al-khamsa*) ; elle est donc minoritaire. L'argument vise ainsi un adversaire que la doctrine de Bassora ne reconnaît pas pour sien.",
        },
        {
          b: "piege",
          titre: "Une inversion probable dans une source",
          t: "Une note résume ce point en attribuant « Dieu a bien pouvoir sur le qabīḥ » à al-Jāḥiẓ et à al-Naẓẓām. C'est vraisemblablement une inversion de traduction : al-Naẓẓām est connu pour soutenir que Dieu n'a pas ce pouvoir. On suit ici l'état des textes de ʿAbd al-Jabbār.",
        },
        { b: "h", t: "Deux versets que chaque camp lit à sa manière" },
        {
          b: "p",
          t: "La controverse ne s'arrête pas aux arguments : chacun cherche aussi dans le Coran un appui. Voici deux versets que les traditions des deux écoles invoquent volontiers ; on les lit dans leur contexte avant d'en tirer quoi que ce soit.",
        },
        {
          b: "p",
          t: "« وَإِذَا فَعَلُوا۟ فَٰحِشَةً قَالُوا۟ وَجَدْنَا عَلَيْهَآ ءَابَآءَنَا وَٱللَّهُ أَمَرَنَا بِهَا قُلْ إِنَّ ٱللَّهَ لَا يَأْمُرُ بِٱلْفَحْشَآءِ أَتَقُولُونَ عَلَى ٱللَّهِ مَا لَا تَعْلَمُونَ » (Coran 7:28). Traduction : « Quand ils commettent une turpitude, ils disent : “Nous l'avons trouvée chez nos pères, et Dieu nous l'a ordonnée.” Dis : “Dieu n'ordonne pas la turpitude. Direz-vous sur Dieu ce que vous ne savez pas ?” » Du côté muʿtazilite, on y lit volontiers que la turpitude (*faḥshāʾ*) est reconnue comme telle avant l'ordre et que Dieu ne l'ordonne pas. Du côté ashʿarite, on peut répondre que le verset ne dit pas comment on sait ce qui est turpitude ; il dit seulement que Dieu ne l'ordonne pas.",
        },
        {
          b: "p",
          t: "« لَا يُسْـَٔلُ عَمَّا يَفْعَلُ وَهُمْ يُسْـَٔلُونَ » (Coran 21:23). Traduction : « Il ne sera pas interrogé sur ce qu'Il fait, alors qu'eux seront interrogés. » Du côté ashʿarite, on s'en sert pour dire que Dieu n'est tenu à rien. Du côté muʿtazilite, on peut répondre que ne pas être interrogé n'est pas faire n'importe quoi : ce que Dieu fait est juste, et c'est pourquoi nul n'a à Lui demander de comptes.",
        },
        {
          b: "rem",
          titre: "Lire un verset n'est pas gagner un argument",
          t: "Chaque camp lit le verset à la lumière de sa thèse, et le verset ne tranche pas par lui-même la question de savoir comment on connaît le qabīḥ. Le débat n'est pas entre croyants et non-croyants, mais entre deux manières de comprendre la sagesse de Dieu dans les mêmes textes.",
        },
        { b: "h", t: "Bilan" },
        {
          b: "cartes",
          items: [
            { titre: "Ce que la doctrine a pour elle", t: "Elle explique que la même action reçoive des valeurs opposées sans arbitraire ; elle garde la distinction du bon et de l'avantageux ; elle donne un rôle à la raison et à la révélation sans les opposer ; elle rend intelligible la justice de Dieu." },
            { titre: "Ce qui lui est objecté", t: "Que la demande de Dieu n'a pas besoin d'intermédiaire (argument de la demande) ; que bénéfice et dommage varient avec l'agent (Jurjānī) ; que la raison est muette sur la plupart des actes (al-Ījī) ; que la valeur nécessaire limite la liberté de Dieu ; et que les évidences morales invoquées sont contestées (voir « Rāzī contre le réalisme muʿtazilite et éthique divine »)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "L'argument de la demande vise les aspects ; al-Taftāzānī lui objecte que la demande porte sur l'acte déjà qualifié.",
            "L'argument de la variation du bénéfice (al-Jurjānī) confond relation et subjectivité.",
            "L'argument « ce qui change n'est pas intrinsèque » atteint Bagdad, non Bassora.",
            "Ashʿarites et muʿtazilites disent que Dieu ne fait pas le qabīḥ, pour des raisons différentes.",
            "Les versets 7:28 et 21:23 sont lus par chaque camp à la lumière de sa thèse.",
          ],
        },
      ],
    },
  ],

  exercices: [
    qcm("e01", 1, ["aspects"], "Que désigne le mot arabe wajh (pluriel wujūh) dans la théorie des jubbāʾites ?", [
      o("Le visage de l'agent, c'est-à-dire son intention intérieure.", "Le mot signifie littéralement « face », mais ici il désigne la face de l'acte, non celle de l'agent."),
      o("Un aspect de l'acte : le rapport sous lequel il est accompli ou considéré, dont dépend sa valeur.", "C'est le sens technique : l'acte est ḥasan ou qabīḥ selon son aspect (réforme, torture, prévention d'un dommage…).", true),
      o("Un verset du Coran qui interdit l'acte.", "Les aspects ne sont pas des textes : ils sont connus par l'intellect."),
      o("La partie visible de l'acte, par opposition à sa partie cachée.", "La distinction visible/caché n'a pas ce sens ici."),
    ]),
    vf("e02", 1, ["aspects"], "Dans la théorie des aspects, le mot « considération » (iʿtibār) signifie que la valeur d'un acte varie selon les goûts de chacun.", false, "Les jubbāʾites tiennent la détermination pour nécessaire : étant donné l'aspect, la valeur suit pour tout agent. Ce qui varie, c'est la présence de l'aspect, non la règle."),
    qcm("e03", 1, ["genealogie"], "Par qui connaît-on essentiellement la position d'Abū ʿAlī al-Jubbāʾī sur le ḥusn et le qubḥ ?", [
      o("Par son propre traité sur la valeur, qui nous est parvenu en entier.", "Son œuvre est perdue pour l'essentiel : ce qui en subsiste ne traite pas du débat."),
      o("Par al-Ghazālī, qui a recopié ses livres.", "Al-Ghazālī est ashʿarite et ne transmet pas ses livres."),
      o("Par ʿAbd al-Jabbār, héritier de l'école de Bassora, qui cite « nos deux maîtres » (al-Jubbāʾī et son fils).", "C'est lui qui conserve et développe la doctrine ; son *Mughnī* en fait la preuve.", true),
      o("Par al-Kaʿbī, qui a fondé l'école de Bassora.", "Al-Kaʿbī est le représentant de l'école de Bagdad, qui défend la valeur intrinsèque."),
    ]),
    nb("e04", 1, ["statuts"], "Combien de statuts rationnels comporte la première division des actes (celle dont l'aspect est connu en particulier) ?", 5, "Nécessité, interdiction, recommandation, détestation, permissibilité : cinq statuts, parallèles aux cinq statuts légaux."),
    vf("e05", 1, ["categories"], "Pour ʿAbd al-Jabbār, le permis (mubāḥ) est un ḥasan qui n'a pas d'autre propriété que son ḥusn : ni louange, ni blâme.", true, "Le permis est le ḥusn le plus simple : faire et omettre sont équivalents."),
    qcm("e06", 1, ["aspects"], "Dans l'exemple d'al-Ījī, qu'est-ce qui rend ḥasan l'acte de frapper un garçon orphelin ?", [
      o("Le fait qu'il soit orphelin.", "La condition de l'enfant n'est pas l'aspect qui qualifie le geste."),
      o("L'aspect de torture.", "Cet aspect rend l'acte qabīḥ, non ḥasan."),
      o("Le fait de frapper en soi : le geste est ḥasan par nature.", "Pour les jubbāʾites, le geste pris seul n'est ni ḥasan ni qabīḥ."),
      o("L'aspect de réforme (le frapper pour le corriger).", "Le même geste est ḥasan avec l'aspect de réforme et qabīḥ avec celui de torture.", true),
    ]),
    nb("e07", 1, ["injustice"], "Combien d'aspects ʿAbd al-Jabbār retient-il, ensemble, pour définir l'injustice (ẓulm) ?", 4, "Dommage sans bénéfice, sans prévention d'un plus grand dommage, sans mérite, et non supposé avantageux : quatre aspects, qui doivent être réunis."),
    qcm("e08", 2, ["definitions"], "Quelle est la définition du ḥasan chez ʿAbd al-Jabbār ?", [
      o("Ce que Dieu a ordonné.", "C'est la définition ashʿarite, légale."),
      o("Ce que son agent a le droit de faire sans mériter le blâme.", "C'est la définition privative de ʿAbd al-Jabbār ; « droit » et « blâme » sont pris au sens rationnel.", true),
      o("Ce qui procure le plus grand plaisir.", "ʿAbd al-Jabbār distingue le bon de l'avantageux."),
      o("Ce que la majorité approuve.", "Le ḥasan n'est pas défini par la convention."),
    ]),
    vf("e09", 2, ["existence"], "L'argument de l'existence de ʿAbd al-Jabbār conclut que l'existence d'un acte suffit à le rendre qabīḥ.", false, "Il conclut l'inverse : si l'existence suffisait, tous les actes seraient qabīḥ (ou tous ḥasan) ; il y a donc besoin d'une cause supplémentaire, l'aspect."),
    qcm("e10", 2, ["trois-positions", "genealogie"], "Parmi les trois positions muʿtazilites distinguées par al-Ījī, laquelle est celle des jubbāʾites ?", [
      o("La valeur est intrinsèque à l'acte.", "C'est la position des premiers muʿtazilites, d'al-Kaʿbī et de Bagdad."),
      o("Un attribut inhérent explique le seul qabīḥ.", "C'est la position attribuée à Abū l-Ḥusayn al-Baṣrī."),
      o("La valeur résulte d'aspects et de considérations, qui la déterminent de façon nécessaire.", "C'est la position principale de l'école de Bassora.", true),
      o("La valeur est fixée par le seul commandement divin.", "C'est la position ashʿarite, non muʿtazilite."),
    ]),
    qcm("e11", 2, ["injustice"], "Pourquoi une opération chirurgicale douloureuse n'est-elle pas une injustice, selon les quatre aspects ?", [
      o("Parce que le chirurgien est payé.", "Le paiement n'est pas l'un des quatre aspects."),
      o("Parce que le patient est consentant.", "Le consentement n'est pas non plus l'un des aspects ; c'est la prévention d'un plus grand mal qui compte."),
      o("Parce qu'elle prévient un dommage plus grand : le deuxième aspect manque, donc le qubḥ disparaît.", "L'injustice est une conjonction : l'absence d'un seul aspect suffit à ôter le qubḥ.", true),
      o("Parce qu'un acte qui fait mal n'est jamais une injustice.", "Faux : le dommage sans compensation est précisément le premier aspect de l'injustice."),
    ]),
    qcm("e12", 2, ["benefice"], "Selon la liste d'Ibn al-Malāḥimī, usurper les biens de quelqu'un est quel type de dommage ?", [
      o("Une douleur.", "La douleur est celle d'un coup."),
      o("Un chagrin.", "Le chagrin est celui des injures."),
      o("La suppression de ce qui rend le plaisir possible.", "Les biens sont la condition du plaisir : les usurper supprime cette condition.", true),
      o("La prévention de la joie.", "Elle est illustrée par le fait d'empêcher quelqu'un de voir ses proches."),
    ]),
    vf("e13", 2, ["mensonge"], "Pour les jubbāʾites, un mensonge est toujours qabīḥ, quelles que soient les circonstances.", false, "Le mensonge est qabīḥ quand ses aspects de qubḥ (absence de bénéfice et de prévention) sont présents ; mentir pour sauver un prophète peut être ḥasan."),
    qcm("e14", 2, ["permission", "statuts"], "Quelle est la troisième doctrine, avec l'interdiction (ḥaẓr) et la permissibilité (ibāḥa), sur l'état des actes avant la Loi ?", [
      o("L'obligation (wujūb).", "L'obligation est l'un des statuts, non une doctrine sur l'état originel."),
      o("La suspension (tawaqquf ou waqf).", "On s'abstient de juger l'acte avant la Loi.", true),
      o("La convention (waḍʿ).", "Le waḍʿ est l'imposition d'un mot à un sens, une autre question."),
      o("L'abrogation (naskh).", "Elle suppose une Loi déjà donnée."),
    ]),
    qcm("e15", 2, ["epistemologie"], "Quel exemple al-Ījī donne-t-il d'une valeur connue seulement par la Loi (niveau légal) ?", [
      o("Le qubḥ de mentir de façon nuisible.", "Elle est connue par évidence immédiate."),
      o("Le ḥusn de dire une vérité utile.", "Elle est connue par évidence immédiate."),
      o("Le qubḥ de jeûner le premier jour de Shawwāl.", "Seule la Loi enseigne qu'il est interdit de jeûner ce jour-là.", true),
      o("Le ḥusn d'un mensonge utile.", "Ce cas relève de la spéculation, non de la Loi."),
    ]),
    nb("e16", 2, ["benefice"], "Combien de types de dommage Ibn al-Malāḥimī distingue-t-il ?", 10, "Deux pour la douleur et le chagrin, huit pour la prévention ou la suppression du plaisir, de la joie et de ce qui y mène ou les rend possibles : dix en tout."),
    qcm("e17", 2, ["categories"], "Un acte louable, non blâmable à omettre, dont le bénéfice passe à autrui sans lui être dû, relève chez ʿAbd al-Jabbār de :", [
      o("L'obligatoire.", "L'obligatoire est blâmable à omettre."),
      o("Le permis.", "Le permis n'appelle ni louange ni blâme."),
      o("La bienfaisance (tafaḍḍul, iḥsān), une espèce du recommandé.", "Le bénéfice donné sans être dû est de la bienfaisance gratuite.", true),
      o("Le qabīḥ.", "Il s'agit d'un acte louable, non blâmable."),
    ]),
    qcm("e18", 3, ["categories", "definitions"], "Quel critère distingue l'obligatoire (wājib) du recommandé (nadb) chez ʿAbd al-Jabbār ?", [
      o("L'obligatoire est loué à accomplir et blâmé à omettre ; le recommandé est loué à accomplir mais non blâmé à omettre.", "Le critère est le mérite de louange et de blâme.", true),
      o("L'obligatoire est ordonné par Dieu, le recommandé par les hommes.", "Les deux sont rationnels : ils ne se distinguent pas par l'ordre."),
      o("Le recommandé est interdit par la Loi.", "Ce serait confondre avec le qabīḥ."),
      o("Le recommandé concerne les animaux, l'obligatoire les hommes.", "Seuls les êtres raisonnables ont des valeurs."),
    ]),
    qcm("e19", 3, ["benefice"], "Selon ʿAbd al-Jabbār, laquelle de ces propositions est vraie ?", [
      o("Tout acte bon est avantageux pour l'agent.", "Une punition méritée est bonne et pourtant un dommage ; le bon n'est pas l'avantageux."),
      o("Tout acte avantageux est bon.", "Un vol qui enrichit le voleur est avantageux et mauvais."),
      o("Une punition méritée est un dommage mais est bonne.", "C'est l'exemple qui sépare le bon de l'avantageux.", true),
      o("Le bon et l'avantageux sont une seule notion.", "ʿAbd al-Jabbār les distingue expressément."),
    ]),
    qcm("e20", 3, ["aspects-commandement"], "Sur la liberté de Dieu, que disent respectivement la théorie du commandement divin et la théorie des aspects selon les muʿtazilites ?", [
      o("Les deux disent que Dieu est lié par ses commandements.", "Le commandement divin pur n'impose aucune limite à Dieu."),
      o("Commandement divin : Dieu est libre de tout décider ; aspects : Dieu ne fait pas le qabīḥ à cause de sa justice et de sa sagesse.", "Les muʿtazilites tiennent que Dieu pourrait mais ne veut pas faire le qabīḥ : la valeur ne dépend pas de son décret.", true),
      o("Commandement divin : Dieu est lié par la raison ; aspects : Dieu décide librement.", "C'est l'inverse."),
      o("Les deux disent que Dieu n'a pas de pouvoir sur le qabīḥ.", "C'est la position d'al-Naẓẓām, non celle de Bassora."),
    ]),
    vf("e21", 3, ["benefice", "realisme"], "La théorie des aspects se réduit à une maximisation du bénéfice, comme un utilitarisme.", false, "Le mérite (istiḥqāq) n'est pas une quantité de bénéfice, une peine méritée est un dommage et reste bonne, et la valeur reste en un sens intrinsèque : la théorie est centrée sur bénéfice et dommage sans s'y réduire."),
    qcm("e22", 3, ["objections"], "Quelle est la seconde objection d'al-Taftāzānī à l'argument de la demande ?", [
      o("La demande divine n'existe pas.", "Il ne le nie pas : il en discute l'objet."),
      o("La demande s'attache à un acte déjà qualifié par ses aspects ; ils ne sont donc pas extérieurs à l'attachement.", "C'est la mise en cause de la prémisse sur la dépendance d'un tiers.", true),
      o("L'argument ne vaut que contre les ashʿarites.", "Il est dirigé contre les jubbāʾites."),
      o("Les aspects sont des textes révélés.", "Les aspects sont connus par l'intellect."),
    ]),
    qcm("e23", 3, ["epistemologie"], "Dans l'analogie des médecins, que représentent respectivement la raison et la révélation ?", [
      o("La raison est le médecin, la révélation le malade.", "Aucun des deux n'est un malade."),
      o("La raison connaît le principe (éviter le dommage, rechercher le bénéfice) ; la révélation informe du fait (quelle herbe soigne, laquelle nuit).", "Les prophètes informent des faits particuliers sans contredire les principes.", true),
      o("La raison trompe, la révélation corrige.", "ʿAbd al-Jabbār tient la raison pour fiable."),
      o("La révélation connaît le principe, la raison le fait.", "C'est l'inverse."),
    ]),
    qcm("e24", 3, ["objections"], "Qui soutient que Dieu n'a pas le pouvoir de faire le qabīḥ, position que ʿAbd al-Jabbār critique ?", [
      o("Al-Naẓẓām et ses partisans.", "Ils restreignent le pouvoir divin au ḥasan, parce que Dieu connaît le qubḥ du qabīḥ.", true),
      o("Les ashʿarites.", "Les ashʿarites tiennent le pouvoir de Dieu pour universel."),
      o("Les jubbāʾites.", "Ils soutiennent que Dieu a le pouvoir, mais ne le fait pas."),
      o("Al-Ījī.", "Il affirme que le pouvoir de Dieu est responsable de la création de tout."),
    ]),
    vf("e25", 3, ["benefice", "objections"], "Al-Ījī concède que la raison peut concevoir le qubḥ du dommage ; la divergence porte sur le statut de ce jugement.", true, "Pour lui, il est contingent et séparable ; pour ʿAbd al-Jabbār, nécessaire, permanent et essentiel au concept de qabīḥ."),
    qcm("e26", 3, ["epistemologie"], "À quel niveau de connaissance se rattache le qubḥ de mentir de façon nuisible ?", [
      o("Légal (sharʿī).", "Il n'a pas besoin de la Loi."),
      o("Nécessaire (ḍarūrī) : évidence immédiate.", "Mensonge et nuisance réunis sont saisis sans raisonnement.", true),
      o("Spéculatif (naẓarī).", "Ce niveau est celui des cas où utilité et véracité divergent."),
      o("Aucun : ce n'est pas un jugement de valeur.", "C'est précisément un jugement de valeur."),
    ]),
    qcm("e27", 4, ["existence", "aspects-commandement"], "Que démontre, et que ne démontre pas, l'argument de l'existence ?", [
      o("Il démontre que la valeur dépend de Dieu seul.", "Il ne parle pas de Dieu."),
      o("Il démontre que la valeur est relative.", "Il ne parle pas de relativité."),
      o("Il démontre qu'il faut une source de la valeur autre que l'acte nu ; il ne décide pas entre l'aspect et le commandement.", "Les ashʿarites l'acceptent aussi : le litige porte sur la nature de cette source.", true),
      o("Il démontre que tous les actes sont ḥasan.", "Il écarte justement cette conclusion."),
    ]),
    qcm("e28", 4, ["objections", "benefice"], "Contre l'argument d'al-Jurjānī (le bénéfice varie selon l'agent, donc n'est pas réel), quelle réponse est la plus forte ?", [
      o("Le bénéfice est relationnel : une relation entre acte et sujet, qui est réelle sans être subjective.", "Une même chose peut être utile à l'un et nuisible à l'autre sans que l'utilité soit irréelle.", true),
      o("Le bénéfice n'existe pas.", "Cela ruinerait la théorie."),
      o("Seul Dieu bénéficie.", "Aucune source ne le dit."),
      o("Le bénéfice est une couleur.", "L'analogie n'a pas de sens ici."),
    ]),
    qcm("e29", 4, ["hourani-ross"], "Quelle est une différence réelle entre l'éthique de ʿAbd al-Jabbār et l'intuitionnisme de Ross ?", [
      o("Ross reconnaît des intuitions, pas ʿAbd al-Jabbār.", "ʿAbd al-Jabbār admet une connaissance nécessaire (ḍarūrī)."),
      o("ʿAbd al-Jabbār ramène l'essentiel au bénéfice et au dommage, et lie l'obligation au mérite de louange et de blâme et à la justice de Dieu ; Ross maintient plusieurs devoirs irréductibles.", "Le rapprochement vaut pour l'intuition, non pour le contenu ni pour la structure.", true),
      o("Ross est théologien, ʿAbd al-Jabbār philosophe laïque.", "C'est l'inverse de la réalité : ʿAbd al-Jabbār est théologien."),
      o("Les deux n'admettent aucune intuition.", "Les deux en admettent."),
    ]),
    qcm("e30", 4, ["mensonge", "injustice"], "Pourquoi, dans la théorie des aspects, mentir pour sauver un prophète peut-il être ḥasan ?", [
      o("Parce que les prophètes sont au-dessus de la loi.", "Cela n'a rien à voir avec les aspects."),
      o("Parce que le mensonge n'est qabīḥ que s'il manque de bénéfice et de prévention ; ici le mensonge prévient un plus grand dommage.", "L'aspect de prévention retire le qubḥ, exactement comme pour l'injustice.", true),
      o("Parce que tout mensonge est ḥasan.", "Faux : un mensonge sans bénéfice est qabīḥ."),
      o("Parce que Dieu l'autorise par un verset.", "Le raisonnement est rationnel, non légal."),
    ]),
    vf("e31", 4, ["hourani-ross"], "Hourani identifie l'éthique de ʿAbd al-Jabbār à celle de W. D. Ross.", false, "Il les rapproche sur l'intuition des principes ; le rapprochement est instructif mais fragile : le contenu, la structure et le cadre diffèrent."),
    qcm("e32", 4, ["epistemologie"], "Que montre l'argument régressif de ʿAbd al-Jabbār sur la connaissance éthique de base ?", [
      o("Qu'on ne peut connaître aucune valeur.", "Il montre le contraire : une connaissance éthique de base existe."),
      o("Que toute connaissance morale dérivée suppose une connaissance morale non dérivée ; celle-ci ne peut donc elle-même provenir d'une spéculation.", "C'est la régression qui évite le cercle.", true),
      o("Que la révélation est inutile.", "Il ne le conclut pas : la révélation confirme et informe."),
      o("Que les enfants jugent mieux que les adultes.", "Il n'est pas question d'âge."),
    ]),
    qcm("e33", 4, ["permission"], "Quel est le ressort de la critique d'al-Ījī contre la permissibilité rationnelle (ibāḥa) ?", [
      o("Autoriser l'usage d'un bien appartient à son propriétaire ; le propriétaire véritable est Dieu ; l'intellect n'a donc pas ce droit.", "La permission vient de Dieu seul.", true),
      o("La raison ne connaît aucun statut.", "Il ne le dit pas : il conteste son droit de permettre."),
      o("Le permis n'existe pas.", "Il existe : c'est le premier ḥasan de ʿAbd al-Jabbār."),
      o("La permissibilité est interdite par le Coran.", "Il s'agit d'un argument rationnel, non scripturaire."),
    ]),
    qcm("e34", 5, ["objections", "aspects"], "Pourquoi l'argument « ce qui change ne peut être intrinsèque » touche-t-il peu la théorie des aspects ?", [
      o("Parce que les jubbāʾites nient que les actes changent.", "Ils admettent que la valeur change avec les circonstances."),
      o("Parce que, pour eux, la valeur n'est pas intrinsèque à l'acte : elle est liée de façon nécessaire à l'aspect, et ce qui est stable est la règle reliant l'aspect à la valeur.", "Que la valeur change avec les circonstances est leur thèse, non une objection.", true),
      o("Parce que l'argument est faux en logique.", "Il est valide ; il vise seulement une autre position."),
      o("Parce que les jubbāʾites sont des ashʿarites.", "Ce sont des muʿtazilites."),
    ]),
    qcm("e35", 5, ["permission", "objections"], "Que valent les deux objections d'al-Ījī sur l'interdiction et la permissibilité rationnelles, selon la thèse de référence ?", [
      o("Elles réfutent la théorie des aspects.", "Elles ne l'atteignent pas : elles visent des applications."),
      o("Elles sont périphériques : elles sèment le doute sur la compétence de la raison dans ces cas sans réfuter les aspects.", "L'idée que là où un aspect est connu la valeur suit reste intacte.", true),
      o("Elles sont décisives et suffisent à ruiner le réalisme.", "La thèse les juge périphériques."),
      o("Elles sont sans rapport avec le débat.", "Elles en font partie, mais n'en sont pas le cœur."),
    ]),
    qcm("e36", 5, ["realisme"], "En quel sens peut-on rapprocher ʿAbd al-Jabbār de la « question ouverte » de Moore ?", [
      o("Il définit le qabīḥ comme « ce qui cause un dommage ».", "C'est justement ce qu'il ne fait pas."),
      o("Il distingue le concept de qabīḥ (défini par le blâme mérité) de l'aspect qui le fonde (le dommage), ce qui ne réduit pas le bon à l'utile.", "C'est une lecture interprétative, non une thèse de l'auteur.", true),
      o("Il nie que le mot qabīḥ ait un sens.", "Il le définit par le blâme."),
      o("Il identifie le bon et l'avantageux.", "Il les distingue."),
    ]),
    qcm("e37", 5, ["realisme", "trois-positions"], "Une théorie dit : « La valeur est un attribut réel de l'essence de l'acte ; mentir et tuer sont absolument interdits, quelles que soient les circonstances. » Laquelle est-ce ?", [
      o("Le réalisme des aspects des jubbāʾites.", "Il fait dépendre la valeur de l'aspect, donc des circonstances."),
      o("Le réalisme de l'essence, attribué à al-Kaʿbī et à Bagdad.", "La valeur y est intrinsèque et absolue.", true),
      o("La théorie du commandement divin.", "Elle fonde la valeur sur le décret, non sur l'essence de l'acte."),
      o("La théorie d'al-Rāzī.", "Al-Rāzī est ashʿarite et défend une valeur téléologique."),
    ]),
    qcm("e38", 5, ["objections"], "Ashʿarites et muʿtazilites s'accordent pour dire que Dieu ne fait pas de qabīḥ. Quelle est la différence des raisons ?", [
      o("Les deux invoquent la Loi.", "Les ashʿarites seulement invoquent la Loi (le qabīḥ est ce qu'elle interdit)."),
      o("Pour les ashʿarites, le qubḥ est inconcevable pour Dieu ; pour les muʿtazilites, Dieu a le pouvoir de le faire mais ne le fait pas, à cause de sa justice et de sa sagesse.", "Même conclusion, deux raisons.", true),
      o("Pour les muʿtazilites, Dieu ne le fait pas faute de pouvoir.", "C'est la position minoritaire d'al-Naẓẓām."),
      o("Pour les ashʿarites, Dieu y est contraint.", "Ils soulignent au contraire sa souveraineté."),
    ]),
    qcm("e39", 5, ["existence", "aspects"], "En quoi la théorie des aspects diffère-t-elle d'un particularisme au sens de Jonathan Dancy ?", [
      o("Elle nie que la valeur dépende du contexte.", "Elle l'admet : l'aspect est une affaire de contexte."),
      o("Elle admet la dépendance au contexte mais la règle par des principes universels : tout acte portant tel aspect a telle valeur.", "La généralisation par la cause l'établit ; le particularisme de Dancy nie ces principes stables.", true),
      o("Elle affirme que tous les actes ont la même valeur.", "Elle affirme le contraire."),
      o("Elle ne parle que de Dieu.", "Elle parle des actes."),
    ]),
  ],
};

