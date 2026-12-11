import type { Chapitre, Exercice } from "../../contenu/types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

export const raziConsequentialisme: Chapitre = {
  id: "razi-consequentialisme",
  titre: "Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa",
  resume:
    "Comment Fakhr al-Dīn al-Rāzī passe du volontarisme ashʿarite à une éthique de la fin : le subjectivisme des ashʿarites, le tournant d'al-Juwaynī et d'al-Ghazālī, les trois définitions de ḥusn et de qubḥ, la valeur comme bénéfice et dommage, plaisir et douleur, l'obligation comprise comme nécessité prudentielle, la maṣlaḥa et les principes normatifs en théorie du droit, enfin la réponse de Rāzī à l'objection muʿtazilite de l'altruisme (sympathie générique, utilité sociale). Lecture d'Ayman Shihadeh, avec ses limites.",
  notions: [
    { id: "subj-ash", nom: "Subjectivisme ashʿarite : sens lexical non moral et « bon pour x »" },
    { id: "volontarisme", nom: "Volontarisme légal : ḥusn et qubḥ comme relation du discours de la Loi" },
    { id: "tournant", nom: "Le tournant téléologique d'al-Juwaynī, d'al-Rāghib et d'al-Ghazālī" },
    { id: "trois-def", nom: "Les trois définitions de ḥusn et de qubḥ chez Rāzī et leur architecture" },
    { id: "regression", nom: "La critique interne du volontarisme : la régression des punitions" },
    { id: "valeur", nom: "La valeur comme bénéfice et dommage, plaisir et douleur" },
    { id: "statut", nom: "Statut du jugement de valeur : rationalisme limité, émotivisme, mashhūrāt" },
    { id: "obligation", nom: "L'obligation prudentielle (wājib) et l'égoïsme éthique" },
    { id: "devoirs", nom: "Devoirs « rationnels » des muʿtazilites : la réponse de Rāzī" },
    { id: "maslaha", nom: "Maṣlaḥa, maqāṣid, munāsaba et principes normatifs de Rāzī" },
    { id: "altruisme", nom: "Altruisme : motif de besoin, motif de bienfaisance, sympathie générique" },
    { id: "contre-exemples", nom: "Les quatre contre-exemples muʿtazilites et les réponses de Rāzī" },
  ],
  sections: [
    {
      id: "asharites",
      titre: "Ashʿarites : subjectivisme et volontarisme",
      blocs: [
        {
          b: "p",
          t: "Ce chapitre suit la lecture qu'Ayman Shihadeh propose de Fakhr al-Dīn al-Rāzī (m. 606/1210) dans *The Teleological Ethics of Fakhr al-Dīn al-Rāzī* (Leyde, Brill, 2006) : une éthique **téléologique**, qui juge la valeur d'un acte à la fin qu'il sert, au lieu de la tenir pour une propriété de l'acte ou pour un fiat divin. Chaque fois que le texte rapporte une interprétation de Shihadeh plutôt qu'un énoncé de Rāzī lui-même, il le signale. La vie de Rāzī, ses œuvres et sa théorie du motif sont dans « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action » ; les trois sens de ḥusn et de qubḥ en général, dans « Ḥusn et qubḥ : définitions et trois sens » ; la définition générale du conséquentialisme, dans « Déontologie et conséquentialisme ». On n'y revient pas : on regarde ici ce que Rāzī fait de ces matériaux.",
        },
        {
          b: "p",
          t: "Pour comprendre ce qu'il transforme, il faut d'abord voir ce que ses prédécesseurs ashʿarites disaient de la valeur. Leur doctrine n'est pas un bloc : elle contient un **subjectivisme** sur le langage ordinaire (« bon » veut dire « bon pour moi ») et un **volontarisme** sur le langage technique de la Loi (« bon » veut dire « commandé »). Les deux se complètent, et c'est leur articulation que Rāzī va défaire.",
        },
        { b: "h", t: "Deux objections au réalisme muʿtazilite" },
        {
          b: "p",
          t: "Les ashʿarites adressent à l'éthique muʿtazilite deux reproches, sur deux plans. Au plan **humain** : si la raison connaît par elle-même le bien et le mal, la Révélation cesse d'être l'unique base de la législation. Au plan **divin** : les muʿtazilites jugent l'acte de Dieu avec des normes tirées de l'expérience humaine, ce que rien ne justifie.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si les valeurs sont objectives et connaissables par la raison seule, la Révélation n'est plus la seule source des normes.",
            "Or la Révélation est la seule base de la législation.",
            "Donc il faut rejeter l'objectivisme moral (premier niveau de l'objection).",
            "Les normes que les muʿtazilites appliquent à Dieu sont des normes humaines.",
            "Donc leur application à l'acte divin est injustifiée (second niveau).",
          ],
        },
        {
          b: "rem",
          titre: "Un argument en deux temps",
          t: "La première moitié suppose précisément ce qui est en litige (la Révélation est seule base de la législation) ; elle vaut donc comme **réfutation dialectique** auprès de qui l'admet déjà, non comme preuve neutre. La seconde moitié est plus solide : elle rappelle que le muʿtazilite extrapole du connu (l'homme, *al-shāhid*) à l'inconnu (Dieu, *al-ghāʾib*). Les deux écoles discutent cette inférence dans « Les muʿtazilites : aspects et valeur objective » et « Al-Ījī : la raison ne fonde pas la valeur ».",
        },
        { b: "h", t: "Première classe d'expressions : des mots à sens non moral" },
        {
          b: "p",
          t: "Pour répondre à l'adversaire, les ashʿarites découpent d'abord le vocabulaire « moral » en deux classes. La première rassemble des mots qu'on prend pour moraux mais dont le sens lexical ne l'est pas.",
        },
        {
          b: "def",
          titre: "jawr, ʿadl, ḥikma : le sens lexical non moral",
          t: [
            "Selon al-Ashʿarī (m. vers 324/935), rapporté par Ibn Fūrak (m. 406/1015) dans le *Mujarrad maqālāt al-Ashʿarī*, **jawr** (injustice, déviation) ne signifie pas « mauvais » : c'est, en langue, s'écarter de la norme et de la mesure établie, qu'il y ait obligation ou non. La flèche qui *dévie* (*jāra*) de la cible commet un jawr au sens propre, bien qu'elle n'obéisse à aucune obligation.",
            "**ʿAdl** (justice) est de même l'équilibre (*iʿtidāl*) et la rectitude (*istiwāʾ*) en toute chose, sans excès ni défaut. Abū Isḥāq al-Isfarāʾinī (m. 418/1027) va plus loin : la justice est de mettre chaque chose à sa juste place, et c'est le sens fondamental de ḥusn ; l'injustice est de la mettre ailleurs, sens fondamental de qubḥ.",
          ],
        },
        {
          b: "p",
          t: "La conséquence théologique est nette. Les noms divins **al-ʿAdl** (le Juste) et **al-Ḥakīm** (le Sage) s'interprètent en un sens non moral : perfection, ou production maîtrisée (*iḥkām*) fondée sur la science, le pouvoir et la sagesse. Al-Ghazālī (*al-Risāla al-Qudsiyya*) définit ainsi le Sage : celui qui connaît la réalité des choses et peut les créer parfaitement selon sa volonté. Dire que Dieu est juste ne le soumet donc à aucune norme extérieure.",
        },
        {
          b: "ex",
          titre: "La flèche qui dévie",
          t: "Un archer tire ; la flèche dévie. On dit qu'elle *jāra*, et la phrase n'accuse personne : elle décrit un écart. Les ashʿarites voient dans ce type d'emploi la preuve que le vocabulaire de l'injustice a un noyau descriptif, que les muʿtazilites ont à tort chargé d'obligation.",
        },
        { b: "h", t: "Seconde classe : du moral réel, mais réduit à l'intérêt" },
        {
          b: "p",
          t: "La seconde classe rassemble les expressions qui ont un sens moral véritable. Ici, les ashʿarites ne nient pas le sens ; ils le réduisent. Dans l'observable (ce que les hommes disent et font entre eux), il n'y a qu'un sens à « mauvais » et à « bon » : le mauvais est évité à cause de l'imperfection et du dommage qu'il apporte à qui l'accomplit ; le bon et sage est choisi pour le bénéfice et la perfection qu'il lui apporte (Ibn Fūrak, *Mujarrad*, rapportant al-Ashʿarī).",
        },
        {
          b: "def",
          titre: "subjectivisme relationnel (« bon pour x »)",
          t: "Thèse selon laquelle « bon » et « mauvais » ne désignent pas une propriété de l'acte, mais sa relation à un agent : bon = qui lui procure bénéfice ou perfection ; mauvais = qui lui porte dommage ou imperfection. L'énoncé peut donc être vrai ou faux, mais relativement à un agent. Ce n'est pas une *théorie de l'erreur* au sens de J. L. Mackie (*Ethics: Inventing Right and Wrong*, 1977), pour qui tous les jugements moraux prétendent à l'objectivité et sont faux : ici, lus ainsi, ils peuvent être vrais.",
        },
        {
          b: "p",
          t: "Le langage de la réussite suit le même schéma. Ce qu'on veut qu'il arrive est tenu pour bon ; si cela dépend d'autrui, on peut le lui demander ou le lui commander. Et « correct » (*ṣawāb*) peut signifier soit l'accord avec un commandement (*muwāfaqat al-amr*), soit l'obtention de ce qu'on voulait (*iṣābat al-murād*). Les deux sens se rejoignent : est correct ce qui atteint la fin, que cette fin soit fixée par un ordre ou par un désir.",
        },
        { b: "h", t: "« Avantageux » n'est pas « sage »" },
        {
          b: "p",
          t: "Si le bon se réduit à l'avantageux pour l'agent, la sagesse divine devrait se réduire à un avantage. Al-Ashʿarī refuse cette équivalence, et l'argument a une fonction précise : préserver la sagesse de Dieu devant le mal du monde sans obliger Dieu à faire le meilleur (voir « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) »).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si « avantageux » signifiait « sage », la qualité s'appliquerait à tout sujet par relation : ce qui est sage pour x serait avantageux pour x (les qualités relatives, *iḍāfāt wa-nisab*, se transmettent ainsi).",
            "Or la corruption des corps par la maladie, le mal, la mort, la torture dans le feu, avec leurs douleurs et leurs dommages, relève de ce qui est vrai, sage et correct, et n'est ni avantageuse ni plus avantageuse pour l'agent ou pour celui qui en est l'objet.",
            "Donc « avantageux » et « sage, correct, vrai » ne sont pas équivalents.",
          ],
        },
        {
          b: "p",
          t: "Cet argument est rapporté par Ibn Fūrak (*Mujarrad*). Il montre que le subjectivisme ashʿarite est borné : il vaut pour le langage de l'intérêt humain, non pour la sagesse du Créateur.",
        },
        {
          b: "piege",
          titre: "Ce subjectivisme est dialectique, non normatif",
          t: "Les ashʿarites n'invoquent le subjectivisme que contre le réalisme muʿtazilite : il décrit l'usage ordinaire, il ne confère aucune autorité normative. Al-Kiyā al-Harrāsī (m. 504/1110), élève d'al-Juwaynī, le dit par un exemple : celui qui avertit un mari de l'infidélité de sa femme sera loué du mari et blâmé de l'épouse. L'éloge et le blâme suivent donc les fins de chacun. Mais la question n'est pas celle-là : c'est celle des jugements de valeur *indépendamment des fins*. En ce second sens, bonté et malveillance ne sont pas essentielles aux actes, et seule la Loi rend les actes bons ou mauvais. Le subjectivisme règle ainsi le langage ordinaire, et le volontarisme règle la normativité.",
        },
        { b: "h", t: "Le volontarisme légal : les formules des anciens" },
        {
          b: "p",
          t: "La théorie du commandement divin des ashʿarites et son argument contrefactuel (si Dieu avait ordonné le mensonge, il serait bon) sont présentés dans « Ḥusn et qubḥ : définitions et trois sens ». On ne retient ici que les formules des anciens, qui serviront de point de départ à Rāzī.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ibn Fūrak", t: "Le mauvais est mauvais en vertu de la **relation de l'interdiction de Dieu à son égard** (*taʿalluq nahy Allāh ʿanhu*). Dire que notre acquisition (*kasb*) est « bien faite par nous » revient à dire qu'elle est commandée par Dieu." },
            { titre: "Al-Juwaynī", t: "Dans *al-Irshād*, « bon » est ce dont la Loi présente l'éloge pour celui qui l'accomplit, « obligatoire » ce dont elle présente un commandement catégorique. Le bon n'est pas une qualité surajoutée à l'acte que la Loi ferait connaître : c'est cette présentation même." },
            { titre: "Al-Ashʿarī", t: "Dans *al-Lumaʿ*, la plupart des mensonges sont mauvais non en soi mais parce que Dieu les interdit ; si Dieu en décidait autrement, mentir serait bon et obligatoire." },
          ],
        },
        {
          b: "p",
          t: "Dans cette doctrine, la Révélation est la seule source (ou la source principale) du savoir moral. Le rôle de l'homme est d'interpréter les textes, d'analyser les prescriptions, d'étudier leur application : c'est le rôle du juriste (*faqīh*). Une précision sauve la doctrine de l'accusation d'arbitraire sémantique : les ashʿarites tiennent que leurs définitions techniques ne se détachent pas de l'usage ordinaire, mais ils soulignent que, contrairement aux ordres humains, les ordres de Dieu ne sont pas motivés par des penchants subjectifs. Un roi commande parce qu'il désire ; Dieu commande sans que rien en Lui ne soit comblé.",
        },
        {
          b: "retenir",
          t: [
            "Deux classes d'expressions : sens lexical non moral (jawr, ʿadl, ḥikma, noms divins al-ʿAdl et al-Ḥakīm) ; sens moral réel, réduit au « bon pour x » (bénéfice, perfection, dommage, imperfection).",
            "« Avantageux » n'équivaut pas à « sage » : le mal du monde est sage sans être avantageux.",
            "Le subjectivisme ashʿarite est une arme dialectique contre le réalisme muʿtazilite ; le volontarisme (ḥusn = ce que la Loi loue, qubḥ = ce qu'elle blâme) règle la normativité.",
            "Dans le volontarisme classique, l'homme n'a que le rôle de juriste : interpréter la Loi, non juger de la valeur.",
          ],
        },
      ],
    },
    {
      id: "tournant",
      titre: "Juwaynī, Ghazālī et le tournant conséquentialiste",
      blocs: [
        {
          b: "p",
          t: "Dans la théorie ashʿarite, la valeur est donc légale ; dans le langage ordinaire, elle est affaire d'intérêt. Chez certains auteurs tardifs, la seconde idée cesse d'être seulement une arme contre l'adversaire : elle devient une théorie de la valeur. Shihadeh y voit une **tendance téléologique** qui prépare Rāzī. Quatre jalons la marquent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Al-Juwaynī (m. 478/1085)", t: "Dans une œuvre tardive, *al-ʿAqīda al-Niẓāmiyya*, il lie la valeur au bénéfice et au dommage." },
            { titre: "Al-Rāghib al-Iṣfahānī", t: "Moraliste dont la date de mort est incertaine (au tournant des Vᵉ-VIᵉ/XIᵉ-XIIᵉ siècles) ; dans *al-Dharīʿa ilā makārim al-sharīʿa*, nul acte n'est bon en soi." },
            { titre: "Al-Ghazālī (m. 505/1111)", t: "Dans *al-Iqtiṣād fī l-iʿtiqād*, la bonté n'a pas d'autre sens que l'accord avec le but de l'agent." },
            { titre: "Réception", t: "Influence limitée sur le kalām ultérieur ; le volontarisme classique reste dominant jusqu'à Rāzī." },
          ],
        },
        { b: "h", t: "Al-Juwaynī : la prémisse « décisive et concise »" },
        {
          b: "p",
          t: "Dans la *Niẓāmiyya*, al-Juwaynī reprend contre les « suiveurs de passions » (*ahl al-ahwāʾ*, c'est-à-dire les adversaires muʿtazilites) une prémisse qu'il juge excellente, décisive et concise. Ce que ses adversaires tiennent pour bon en soi (croire en Dieu, être reconnaissant) ou mauvais en soi (mentir, nuire) ne vaut que pour un être susceptible de subir des dommages et de tirer des bénéfices.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le bien et le mal en soi ne s'appliquent qu'à un être capable de subir des dommages et de recueillir des bénéfices.",
            "La réalité du bénéfice, du plaisir et de la douleur se perçoit comme crainte des souffrances et confort des plaisirs.",
            "Donc la valeur est liée au bénéfice et au dommage.",
          ],
        },
        {
          b: "rem",
          t: "Le passage ne mentionne plus la définition légale. Shihadeh note que l'article classique de George Hourani sur la critique ashʿarite de l'éthique muʿtazilite porte sur l'*Irshād*, non sur la *Niẓāmiyya* : la tendance téléologique d'al-Juwaynī est donc restée dans l'ombre. Pour son autre texte, le sens naturel de ḥusn, voir « Ḥusn et qubḥ : définitions et trois sens ».",
        },
        { b: "h", t: "Al-Rāghib al-Iṣfahānī : les falāsifa et les soufis" },
        {
          b: "p",
          t: "Dans *al-Dharīʿa*, texte d'éthique du caractère (*akhlāq*) plus que de kalām, al-Rāghib rapporte l'opinion des falāsifa et des soufis : la parole est un acte, et nul acte n'est bon en soi. Le mensonge est mauvais à cause des dommages qui en résultent, la véracité bonne à cause des bénéfices ; le bien est bon en raison des bénéfices qui s'y attachent, le mal en raison des dommages qui l'emportent sur le bénéfice. Il l'oppose à la thèse des mutakallimūn (les muʿtazilites), pour qui la véracité est bonne par essence. Le texte est instructif parce qu'il montre, hors du kalām, une éthique des conséquences en circulation à l'époque de Rāzī.",
        },
        { b: "h", t: "Al-Ghazālī : de la convenance au but" },
        {
          b: "p",
          t: "Dans *al-Iqtiṣād*, al-Ghazālī divise les actes selon leur rapport aux fins de l'agent : agréable (qui convient à son but), contraire (qui s'y oppose), ou ni l'un ni l'autre. La troisième catégorie porte un nom propre : l'acte sans but ni bénéfice est **vain** (*ʿabath*). La classification est présentée plus haut dans « Ḥusn et qubḥ : définitions et trois sens » ; on retient ici ce qu'elle implique : la bonté n'a pas d'autre sens que l'accord avec le but, la malveillance que l'opposition.",
        },
        {
          b: "p",
          t: "Shihadeh reconstruit ainsi l'argument d'al-Ghazālī (*Iqtiṣād*, 164) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tous les jugements moraux se réduisent à l'accord ou au désaccord avec les fins de l'agent.",
            "Ces fins sont des inclinations nées de l'estimation (*wahm*) et de l'imagination (*khayāl*), elles-mêmes issues de la nature (*ṭabʿ*) et non de la raison.",
            "La bonté et la malveillance sont, pour tous les hommes, des choses relatives (*umūr iḍāfiyya*) qui varient selon les relations.",
            "Donc le jugement moral n'a pas de fondement rationnel objectif.",
          ],
        },
        {
          b: "p",
          t: "Pour le cas de l'aide à autrui, apparemment désintéressée, al-Ghazālī avance deux explications : la sympathie générique et l'habitude de certains actes qu'on a vus loués ou blâmés (*Iqtiṣād*, 170). On les retrouve plus loin, parce que Rāzī les reprend et les affine.",
        },
        {
          b: "def",
          titre: "les trois sens du mot « bon » selon al-Ghazālī",
          t: [
            "(a) Ce qui s'accorde à un but, proche ou lointain.",
            "(b) Ce qui s'accorde à un but dans l'au-delà, que la Loi a tenu pour bon (encouragé et promis de récompenser) : c'est le sens technique des ashʿarites.",
            "(c) Un sens technique relatif à Dieu : « l'acte de Dieu est bon », quel qu'il soit, bien que Dieu n'ait aucun but, car l'acte n'entraîne pour Lui aucune conséquence ni aucun blâme : Il agit dans son royaume, sans associé. Al-Ghazālī donne ensuite la définition ashʿarite de la sagesse : la perfection de la science et de l'action.",
          ],
        },
        {
          b: "p",
          t: "Le sens (b) est remarquable : le volontarisme ashʿarite y est redit en termes de **buts**. L'acte commandé est bon parce qu'il s'accorde à un but, celui de l'au-delà. Le commandement divin fonctionne comme une information sur les conséquences ultimes. C'est le germe de la position finale de Rāzī, même si al-Ghazālī n'en tire pas lui-même toutes les conséquences (voir la section sur la maṣlaḥa).",
        },
        {
          b: "rem",
          titre: "Émotivisme ou subjectivisme ?",
          t: "Shihadeh range al-Ghazālī, à ce stade, du côté de l'émotivisme et du subjectivisme conséquentialiste. Les mots sont modernes : les fins de l'agent sont des inclinations (désirs, aversions), non des raisons, et le jugement moral exprime ces inclinations. C'est une lecture, appuyée sur le fait qu'al-Ghazālī rattache les fins à l'imagination et à la nature. On évitera d'en faire un énoncé d'al-Ghazālī lui-même : le mot « émotivisme » ne se trouve pas dans ses textes. Voir « Métaéthique, valeurs et faits » pour la théorie moderne.",
        },
        { b: "h", t: "Réception : un volontarisme qui résiste" },
        {
          b: "p",
          t: "Le conséquentialisme d'al-Ghazālī n'a que peu influencé le kalām ultérieur. Le volontarisme classique est défendu par al-Shahrastānī (m. 548/1153, *Nihāyat al-aqdām*) et par le jeune Rāzī lui-même. Dans son *Uṣūl al-dīn*, ce dernier écrit, en substance, que rien n'est bon en soi ni dans sa catégorie : bonté, malveillance, obligation, interdiction, recommandation, déconseil et permission dépendent des paroles du Législateur ; le bon est ce dont la Loi fait l'éloge, le mauvais ce dont elle fait le blâme.",
        },
        {
          b: "p",
          t: "Ce passage a une portée philosophique au-delà du droit : les **cinq statuts** (wājib, mandūb, mubāḥ, makrūh, ḥarām), étudiés comme système de normes dans « Les cinq qualifications » (logique déontique), reçoivent ici une thèse métaéthique : ce sont des jugements du Législateur, non des propriétés des actes. Jusqu'à Rāzī, l'éthique déontologique reste dominante chez les muʿtazilites comme chez les ashʿarites.",
        },
        {
          b: "retenir",
          t: [
            "Al-Juwaynī (*Niẓāmiyya*) : le bien et le mal en soi n'ont de sens que pour un être qui peut subir des dommages et recueillir des bénéfices.",
            "Al-Rāghib : falāsifa et soufis jugent le mensonge mauvais pour ses dommages ; nul acte n'est bon en soi.",
            "Al-Ghazālī : la bonté est l'accord avec un but ; trois sens de « bon », dont le sens ashʿarite (accord avec un but dans l'au-delà) ; le sens (c), propre à Dieu, ne suppose aucun but.",
            "Shihadeh parle d'émotivisme et de subjectivisme conséquentialiste ; ce sont des étiquettes modernes, non des mots d'al-Ghazālī.",
            "Jusqu'à Rāzī, la tradition ashʿarite reste volontariste : le jeune Rāzī défend encore que le bon est ce dont la Loi fait l'éloge.",
          ],
        },
      ],
    },
    {
      id: "trois-definitions",
      titre: "Trois définitions de ḥusn et qubḥ ; la crise du volontarisme",
      blocs: [
        { b: "h", t: "L'architecture des trois définitions" },
        {
          b: "p",
          t: "Dans le *Muḥaṣṣal afkār al-mutaqaddimīn wa-l-mutaʾakhkhirīn*, Rāzī distingue trois définitions de ḥusn et de qubḥ. La division elle-même (et sa place dans la tradition, avec son emploi par al-Ījī) est étudiée dans « Ḥusn et qubḥ : définitions et trois sens » ; on ne reprend ici que ce que Shihadeh en fait : l'ossature de toute l'éthique de Rāzī.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) Convenance à la disposition", t: "*Mulāʾama* ou *munāfara* par rapport à la disposition naturelle (*ṭabʿ*). Sens **rationnel** (*ʿaqlī*) : la valeur est l'accord de l'objet avec ce que l'agent aime ou fuit. Chez Rāzī, c'est l'éthique de l'**action** : le subjectivisme (section « Théorie de la valeur de Rāzī »)." },
            { titre: "(b) Perfection et imperfection", t: "Attribut de perfection (*kamāl*) ou d'imperfection (*naqṣ*). Sens **rationnel**. C'est le **perfectionnisme** de Rāzī, traité dans « Rāzī perfectionniste : vertu, perfection et prophétie »." },
            { titre: "(c) Récompense, punition, éloge, blâme", t: "Ce qui entraîne récompense ou punition (*thawāb*, *ʿiqāb*), éloge ou blâme (*madḥ*, *dhamm*). Sens **légal** (*sharʿī*) pour les ashʿarites, par opposition aux muʿtazilites pour qui il est rationnel. C'est la **position légale**, qui garde la normativité de la Loi." },
          ],
        },
        {
          b: "p",
          t: "La thèse de Shihadeh est que ces trois définitions, juxtaposées par habitude dans les manuels de kalām, deviennent chez Rāzī les trois piliers d'une éthique téléologique cohérente : (a) donne la théorie de la valeur de l'agent, (c) la position légale, (b) le perfectionnisme. Ce qui était une liste de sens devient un édifice.",
        },
        { b: "h", t: "Le sens légal selon le jeune Rāzī" },
        {
          b: "p",
          t: "Dans l'*Ishāra fī ʿilm al-kalām*, œuvre de jeunesse, Rāzī donne deux définitions « légales » de « bon ». La première : ce que l'agent n'est pas interdit de faire. Elle inclut le permis (*mubāḥ*) et les actes de Dieu. La seconde : ce à quoi la Loi attache éloge (*thanāʾ*), louange (*taʿẓīm*) et mérite de récompense ; « mauvais » est ce à quoi elle attache blâme, dérision (*ihāna*) et mérite de punition. Selon les « défenseurs de la vérité » (les ashʿarites), ces deux derniers sens ne sont pas des attributs de l'acte : ils sont la seule relation du discours de la Loi à l'acte (*mujarrad taʿalluq khiṭāb al-sharʿ bihi*). Permission : « bon » ; prohibition : « mauvais ».",
        },
        {
          b: "p",
          t: "Dans le *Maḥṣūl fī ʿilm uṣūl al-fiqh*, Rāzī préfère définir d'abord « mauvais » (plus simple) : c'est ce qui est légalement prohibé. Pour « bon », la définition « ce qui n'est pas prohibé » est trop large : elle engloberait les actes de Dieu, ceux des agents obligés (wājib, mandūb, mubāḥ), mais aussi ceux des inconscients, des dormeurs et des animaux. Il est plus approprié de dire que le bon est le légalement **permis**, ce qui exclut les actes de Dieu : on ne permet pas à Dieu. La question de savoir si les actes divins sont « bons » est reprise dans « Dieu, obligation et mensonge divin » ; le statut du permis (*mubāḥ*) parmi les cinq qualifications, dans « Les cinq qualifications ».",
        },
        {
          b: "piege",
          titre: "« Bon » n'est pas « non interdit »",
          t: "Si « bon » signifiait seulement « non interdit », le sommeil d'un dormeur ou le geste d'un animal seraient des actes bons. La précision du *Maḥṣūl* (« permis ») est une réponse à ce défaut d'extension : elle réserve le prédicat aux actes de qui peut recevoir un statut.",
        },
        {
          b: "p",
          t: "Dans l'*Arbaʿīn* (p. 246) et la *Nihāyat al-ʿuqūl*, Rāzī pose la question centrale : le lien entre l'acte et le blâme en ce monde, la punition dans l'autre (ou l'éloge et la récompense), repose-t-il sur un **attribut de l'acte lui-même**, ou sur le seul **jugement de la Loi** (ou de gens compétents) ? Les muʿtazilites : les causes sont des attributs dans les actes. Les ashʿarites : ce sont purement des jugements de la Loi. Commandements et prohibitions ne dévoilent aucun attribut moral réel ; la *Nihāya* (fol. 200b) le dit en une phrase : il n'y a pas de sens à « malveillance », sinon une relation spécifique au discours de la Loi, celle d'être visé par une interdiction d'illicité (*nahy al-taḥrīm*).",
        },
        {
          b: "rem",
          titre: "Pourquoi juxtaposer les trois définitions ?",
          t: "Chez le jeune Rāzī, la juxtaposition des trois définitions sert à prouver que le sens légal est **indépendant** des deux autres. Il en résulte que la notion légale est **non conséquentialiste** : le seul fait qu'un acte soit commandé par Dieu le rend bon, indépendamment de ses conséquences en ce monde et dans l'autre. C'est du volontarisme pur, et c'est ce que Rāzī abandonnera.",
        },
        { b: "h", t: "Concevoir et affirmer" },
        {
          b: "p",
          t: "Une objection muʿtazilite s'appuie sur la théorie de la connaissance. Si la bonté et la malveillance n'étaient pas connues par la raison, nous ne pourrions pas les connaître après la Loi, car l'affirmation (*taṣdīq*) d'un jugement suppose la conception (*taṣawwur*) de ses termes ; donc la base du ḥusn et du qubḥ est connue par la raison. La distinction entre *taṣawwur* et *taṣdīq* est présentée dans « Concept et jugement » (logique arabe).",
        },
        {
          b: "p",
          t: "La réponse de Rāzī (*Nihāya*, fol. 200b) consiste à séparer deux choses que l'objection confond. Nous ne prétendons pas acquérir le **concept** des essences de bonté et de malveillance à partir de la Loi : « obligatoire », c'est ce que le législateur ordonne d'exécuter et interdit d'omettre, notion que l'on conçoit avant la Loi. Dire que ces jugements ne sont **affirmés** que par la Loi n'implique pas qu'ils ne soient **compris** que par elle. L'argument muʿtazilite passe de la première chose à la seconde ; la réponse les distingue : c'est la différence entre concevoir un concept et en affirmer l'application.",
        },
        { b: "h", t: "La critique interne du volontarisme" },
        {
          b: "p",
          t: "Rāzī prend en compte trois objections au volontarisme, qu'il formule lui-même ou qui se déduisent de ses textes :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Arbitraire de la définition.** S'il n'y a aucun lien cognitif entre le sens ordinaire de « bon » et la définition technique (« commandé par Dieu »), celle-ci paraît arbitraire. Pourquoi ne pas définir « mauvais » comme « ce que Dieu commande » ?",
            "**De la volonté à l'obligation.** Un commandement venant d'un être absolument supérieur n'implique pas immédiatement une obligation ; il faut pouvoir passer du commandement à l'obligation sans appel à la récompense ni à la punition.",
            "**Régression de l'obéissance.** Si l'obligation d'obéir est elle-même établie par un autre commandement divin (« obéis à mes ordres »), qu'est-ce qui rend celui-là obligatoire ?",
          ],
        },
        {
          b: "p",
          t: "La troisième objection est de la même famille que la régression de Lewis Carroll (« What the Tortoise Said to Achilles », *Mind*, 1895), où chaque règle d'inférence ajoutée comme prémisse en appelle une autre ; elle rappelle aussi, par un autre côté, le dilemme d'Euthyphron, présenté dans « Métaéthique, valeurs et faits ». Rāzī tire de la seconde objection un argument détaillé.",
        },
        {
          b: "h",
          t: "L'argument de la régression des punitions",
        },
        {
          b: "p",
          t: "L'argument, dans les *Maʿālim uṣūl al-dīn* et les *Maṭālib al-ʿāliya* (3, 289-290), s'adresse aux partisans du ḥusn et du qubḥ légaux. Pour eux, « mauvais » signifie « conduit à la punition ». Mais l'agent à qui la Loi dit « si tu fais cela, tu seras punissable » se demande s'il doit juger obligatoire d'éviter la punition. La version courte est déjà donnée dans « Ḥusn et qubḥ : définitions et trois sens » ; voici la version complète, avec ses cas.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Pour les partisans du qubḥ légal, « mauvais » = « conduit à la punition ».",
            "Ou bien la raison juge qu'il est obligatoire d'éviter la punition, ou bien cette obligation ne vient que de la Loi.",
            "Si la raison le juge, alors ḥusn et qubḥ sont affirmés par la raison, dans l'observable.",
            "Si l'obligation vient seulement de la Loi, éviter la punition n'est obligatoire que par un autre commandement qui sous-entend lui-même une punition : succession de punitions, régression à l'infini, absurde.",
            "Donc la raison porte des jugements sur ḥusn et qubḥ dans l'observable.",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p ∨ q", "p → r", "q → s", "¬s"],
          conclusion: "r",
          legende: "Le squelette : un dilemme dont l'une des branches est écartée comme absurde. $p$ : la raison juge qu'il faut éviter la punition. $q$ : cette obligation ne vient que de la Loi. $r$ : ḥusn et qubḥ sont affirmés par la raison dans l'observable. $s$ : il y a régression infinie de punitions. Comme $s$ est faux, $q$ l'est aussi (par $q → s$), donc $p$ (par $p ∨ q$), donc $r$.",
        },
        {
          b: "p",
          t: "Le point faible, pour un volontariste, est la prémisse qui exige que l'obligation d'éviter la punition soit elle-même fondée sur une punition. Il peut répondre que l'obligation d'obéir au commandement divin est fondée sur la nature de ce commandement, c'est-à-dire sur la supériorité de Dieu, non sur une sanction supplémentaire. Rāzī a prévu la réponse : la supériorité de l'ordonnateur n'implique pas immédiatement l'obligation (seconde objection ci-dessus). Un autre point est signalé par les commentateurs : l'argument établit seulement que la raison commande d'éviter ce que la Loi a jugé qabīḥ, non qu'elle détermine la valeur ; sa portée exacte est discutée dans « Ḥusn et qubḥ : définitions et trois sens ».",
        },
        {
          b: "p",
          t: "Cet argument a ceci de remarquable qu'il travaille de l'intérieur de la doctrine ashʿarite : il en retourne la définition même du troisième sens contre elle. Si le qubḥ est ce qui conduit à la punition, il faut qu'il y ait une raison d'éviter la punition, et cette raison ne peut pas être légale sans retomber dans le même problème.",
        },
        { b: "h", t: "La valeur « rationnelle » et la position finale" },
        {
          b: "p",
          t: "Shihadeh en tire que Rāzī plaide pour une valeur morale religieuse **rationnelle**, fondée sur la délibération informée par la Loi. La Loi n'est plus ce qui définit l'obligation ; elle fournit des fondements (des prescriptions accompagnées de promesses et de menaces) que l'esprit pèse. Que la psyché cherche le plaisir et évite la douleur est, dit Rāzī, établi dans la raison pure, que la Loi existe ou non (*Maṭālib*, 3, 289-290). La valeur est rationnelle parce que fondée sur des perceptions internes comprises et prises en compte par l'esprit, non parce qu'elle serait intuitivement rationnelle comme chez les muʿtazilites.",
        },
        {
          b: "p",
          t: "La position finale tient en trois thèses (selon Shihadeh) : la moralité ne consiste pas en devoirs non subjectifs ; la mesure de la valeur est l'intérêt de l'agent ; la Loi est source **objective** des jugements normatifs, parce qu'elle informe l'agent des conséquences de l'au-delà. Rāzī abandonne ainsi le volontarisme classique et la déontologie du kalām, par un rejet que Shihadeh juge « audacieux et définitif », plus radical que celui d'al-Ghazālī.",
        },
        { b: "h", t: "Une objection : un commandement divin déguisé ?" },
        {
          b: "p",
          t: "On peut retourner l'objection. Rāzī donne comme fondement la maximisation de l'intérêt de l'agent ; mais l'agent n'accède aux conséquences de l'au-delà que par la Loi. En pratique, la Loi reste donc la source de toutes les normes : sa position serait un commandement divin déguisé, et l'éthique normative retomberait dans les *uṣūl al-fiqh*, par l'exégèse. La réponse de Shihadeh distingue Rāzī d'al-Ghazālī : pour al-Ghazālī, oui ; pour Rāzī, non, car il admet la **maṣlaḥa** comme preuve légale (section « Maṣlaḥa et principes normatifs »).",
        },
        {
          b: "retenir",
          t: [
            "Les trois définitions du *Muḥaṣṣal* : convenance à la disposition (éthique de l'action), perfection (perfectionnisme), mérite de récompense et de punition (position légale).",
            "Le jeune Rāzī soutient un volontarisme pur : le bon est ce que la Loi permet ou loue, indépendamment des conséquences.",
            "Concevoir un concept et en affirmer l'application sont deux choses : la Loi peut fonder l'une sans fonder l'autre.",
            "La régression des punitions : si éviter la punition n'est obligatoire que par la Loi, on a une régression infinie ; donc la raison juge, dans l'observable, qu'il faut l'éviter.",
            "Position finale (selon Shihadeh) : mesure de la valeur = intérêt de l'agent ; la Loi = source objective, car elle informe des conséquences de l'au-delà.",
          ],
        },
      ],
    },
    {
      id: "valeur",
      titre: "La théorie de la valeur de Rāzī",
      blocs: [
        { b: "h", t: "La définition : bénéfice et dommage" },
        {
          b: "p",
          t: "Dès l'*Ishāra*, Rāzī écrit que l'homme appelle « bon » (*ḥasan*) ce qui s'accorde à ses fins, « mauvais » (*qabīḥ*) ce qui les contredit : une chose peut donc être bonne pour l'un et mauvaise pour l'autre. Il y voit, selon Shihadeh, un emprunt initial à al-Ghazālī. Les œuvres de la maturité en font une thèse sur le sens des mots.",
        },
        {
          b: "def",
          titre: "ḥusn et qubḥ comme bénéfice et dommage",
          t: [
            "Pour Rāzī, ce que nous entendons par bonté et malveillance n'est rien d'autre que **bénéfice** (*manfaʿa*) et **dommage** (*maḍarra*) (*Maṭālib*, 3, 291) ; il n'y a pas d'autre sens à ḥusn et qubḥ que l'obtention de bénéfices et l'évitement de dommages (*Maʿālim*, 87). Même chose pour *khayr* (bien), *maṣlaḥa* (intérêt), *sharr* (mal), *mafsada* (nuisance).",
            "Conséquence : le jugement moral est subjectif, réductible à l'égoïsme, entièrement relatif à l'agent. Le même acte peut être bon pour l'un et mauvais pour l'autre.",
          ],
        },
        {
          b: "p",
          t: "Cette définition est reprise dans sa forme la plus nette dans les *Maṭālib* (3, 66) : tout ce qui conduit à un bénéfice prépondérant est bon, et il n'y a pas d'autre sens à sa bonté ; tout ce qui conduit à un mal prépondérant est mauvais, et il n'y a pas d'autre sens à sa malveillance. Le mot « prépondérant » (*rājiḥ*) importe : l'acte est évalué par le solde de ses effets, non par chacun pris à part. C'est là que la définition devient réellement conséquentialiste, au sens expliqué dans « Déontologie et conséquentialisme » : la valeur dépend de l'issue.",
        },
        { b: "h", t: "Du but au motif, de la fin à la disposition" },
        {
          b: "p",
          t: "Un déplacement s'opère entre les premières œuvres et les dernières. Dans l'*Ishāra*, la valeur est affaire de **but** (*gharaḍ*) : un état extérieur que l'on atteint ou que l'on attend. Avec sa théorie psychologique de l'action, le Rāzī tardif abandonne ce critère et définit la valeur par l'accord ou le désaccord avec la **disposition** (*ṭabʿ*) : *Nihāya*, fol. 195a ; *Muḥaṣṣal* ; *Arbaʿīn*, 246, où il note que nous savons en nous que certaines choses sont agréables à notre disposition, d'autres désagréables, le plaisir et ce qui y mène étant agréables, la douleur et ce qui y mène désagréables. Le passage du but au **motif** (*dāʿī*) est celui de la théorie du motif, exposée dans « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action » ; ce qui compte ici est que la valeur devient une affaire de psychologie : ce que l'agent perçoit en lui comme attrait ou répulsion.",
        },
        { b: "h", t: "Pourquoi le plaisir et la douleur : l'arrêt de la régression" },
        {
          b: "p",
          t: "Rāzī ne se contente pas de poser le plaisir et la douleur comme bases de la valeur : il les démontre. L'argument (*Maṭālib*, 3, 348) est un argument d'arrêt de régression, dont « Ḥusn et qubḥ : définitions et trois sens » donne la forme abrégée ; voici son développement.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Nous savons immédiatement que nous recherchons certaines choses et en repoussons d'autres.",
            "Ces inclinations dépendent d'autres inclinations, ou non.",
            "Si elles en dépendent toujours, on a une régression infinie ou un cercle, tous deux inconcevables.",
            "Donc il y a une chose recherchée en soi, et une autre haïe en soi.",
            "Après examen, rien n'est recherché en soi hors le plaisir et la joie (ou la prévention de la douleur et du chagrin) ; rien n'est haï en soi hors la douleur et le chagrin (ou la prévention du plaisir et de la joie).",
          ],
        },
        {
          b: "rem",
          titre: "Un argument en deux étages",
          t: "Les quatre premiers temps établissent seulement qu'il existe des fins dernières, par le schéma aristotélicien de l'arrêt de la régression (la fin désirée pour elle-même, *Éthique à Nicomaque*, I, 1-2). Le cinquième temps est une **enquête** par élimination (« après examen ») : il affirme que le plaisir et la douleur sont les seules fins dernières, et cette affirmation, que la tradition aristotélicienne ne partageait pas (Aristote tient le bonheur, non le plaisir, pour la fin), est le vrai enjeu de l'hédonisme de Rāzī. Les critiques de l'hédonisme (le plaisir seul est-il désiré pour lui-même ?) s'appliquent donc au cinquième temps, non au schéma.",
        },
        { b: "h", t: "Quel plaisir ? Un hédonisme hiérarchisé" },
        {
          b: "p",
          t: "Le mot « plaisir » (*ladhdha*) se restreint souvent au plaisir physique. Quand Rāzī pose plaisir et douleur comme bases des attitudes morales, il vise le plaisir et la douleur en général, quel qu'en soit le type. Il nomme **joie** (*surūr*) le plaisir non physique, **chagrin** (*ghamm*) la douleur non physique. Lequel l'emporte, plaisir ou joie ? Cela varie d'âme à âme : certaines préfèrent le plaisir corporel, d'autres la joie (*Maṭālib*, 3, 24). L'hédonisme de Rāzī n'est donc pas grossier : il admet une hiérarchie des plaisirs. La nature du plaisir, la thèse du soulagement et le pessimisme qui en résulte sont étudiés dans « Rāzī : plaisir, douleur et pessimisme ».",
        },
        { b: "h", t: "Les degrés de la valeur" },
        {
          b: "p",
          t: "Si la valeur est un bilan de bénéfices et de dommages, elle a des degrés. Rāzī applique ici les mêmes facteurs et les mêmes divisions que pour la motivation : du côté du dommage, le dommage propre, la privation d'un bénéfice, la suppression de ce qui prévient le dommage ; du côté du bénéfice, le bénéfice propre, la prévention d'un dommage, la suppression de ce qui prévient le bénéfice.",
        },
        {
          b: "ex",
          titre: "Le mensonge et l'injustice",
          t: "Le mensonge est généralement moins mauvais que la faute (*ẓulm*, l'injustice), parce qu'il est moins nuisible. Le jugement de valeur dépend d'un calcul prudentiel, de recherche du plaisir, dans l'esprit de l'agent ; Shihadeh y voit un emprunt aux discussions muʿtazilites sur l'avantage et le désavantage, retournées contre leurs auteurs. (Les muʿtazilites les utilisaient pour dire *ce qui rend* un acte bon ou mauvais ; voir « Les muʿtazilites : aspects et valeur objective ».)",
        },
        { b: "h", t: "Un exemple : le roi cruel" },
        {
          b: "p",
          t: "Rāzī dit avoir vu un roi totalement impitoyable qui prenait plaisir aux meurtres et au pillage : plus la torture observée était brutale, plus sa joie était grande (*Maṭālib*, 3, 350-351). Pour lui, tuer et piller sont « bons ». L'exemple montre que la valeur dépend de la disposition (le tempérament), et que la disposition d'une âme sensible, aux humeurs subtiles, incline à la bienfaisance. Il ne s'agit pas d'approuver le roi : le jugement « bon pour lui » est descriptif ; reste à savoir quelle autorité a le jugement qui, lui, condamne le massacre. C'est la question de l'obligation, traitée dans la section suivante.",
        },
        { b: "h", t: "Que dit exactement « bon » ? Rationalisme limité et émotivisme" },
        {
          b: "p",
          t: "Rāzī parle volontiers de ḥusn et qubḥ « rationnels » (*taḥsīn al-ʿaql wa-taqbīḥuhu*), mais ses mots ne signifient pas ce qu'ils signifient chez les muʿtazilites.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Ḥusn et qubḥ renvoient à des perceptions mentales de sensations simples (attrait, répulsion).",
            "Ces sensations proviennent de la disposition naturelle (*ṭabʿ*), donc du désir, non de la raison.",
            "Donc le « rationalisme éthique » de Rāzī désigne seulement le fait que ces notions sont saisies par l'esprit et non fixées par la Loi. Il diffère du rationalisme muʿtazilite, qui soutient en plus le cognitivisme et le réalisme.",
          ],
        },
        {
          b: "p",
          t: "Rāzī adresse en retour un défi récurrent aux muʿtazilites : montrer que l'aversion qu'on éprouve pour le mensonge a une origine rationnelle, et non naturelle (*Nihāya*, fol. 199b). Il distingue aussi deux choses : *que* nous portons des jugements de valeur est évident par soi ; mais ce que la valeur est, son essence, ne se découvre que par réflexion, et notre connaissance en est discursive (*naẓarī*), non immédiate. Les muʿtazilites tiennent au contraire que la vérité des jugements moraux et les essences des valeurs sont connues immédiatement, puisque tous les hommes raisonnables s'accordent à dire que mentir est mauvais, et qu'ils l'expliquent par une malveillance intrinsèque. Rāzī répond que, dans la convention générale (*al-ʿurf al-ʿāmm*), « mal » (*sharr*) signifie « douleur et ce qui y conduit » (*Sharḥ al-Ishārāt*, 2, 80) ; l'unanimité sur « mentir est mauvais » ne prouve donc pas l'immédiateté, et certains en concluent à tort que la valeur est intrinsèque.",
        },
        {
          b: "p",
          t: "Il va plus loin avec un argument qui accepte l'évidence pour la retourner (*Maṭālib*, 3, 347). Si « la bienfaisance est bonne » signifie qu'elle est appréciée par la disposition et désirée par l'âme, car elle cause des bénéfices, alors c'est vrai et connu immédiatement. Si « la faute est mauvaise » signifie qu'elle est haïe de la disposition, cause de douleurs et de chagrins, de même. Donc bonté et malveillance s'interprètent (*mufassar*) par bénéfice, dommage, avantage, désavantage ; elles ne sont pas des propriétés intrinsèques. L'accord général des hommes n'est pas une preuve d'intrinsécalité. Le détail de la critique de l'évidence morale revient à « Rāzī contre le réalisme muʿtazilite et éthique divine ».",
        },
        {
          b: "def",
          titre: "mashhūrāt et prémisses rhétoriques",
          t: [
            "Rāzī, dans le *Mulakhkhaṣ* (fol. 326a), adopte la vue d'Ibn Sīnā (m. 428/1037) : « le mensonge est mauvais » est une proposition **mashhūra** (largement admise, relevant de la dialectique, simple croyance conventionnelle, non connaissance) ; les énoncés qui contiennent « bon », « noble », « vil » comme prédicats sont essentiellement **rhétoriques** (*khaṭābī*) : ils ne disent rien de la réalité des choses. Les ashʿarites comme les falāsifa rejettent donc le réalisme muʿtazilite (*Maṭālib*, 3, 289).",
            "Les énoncés de valeur ne servent qu'à persuader le grand public (*iqnāʿ*) ; employés dans un contexte donné, ils expriment des émotions ou en suscitent. Dans cette logique, « mentir est mauvais » équivaut à l'impératif « ne mens pas ».",
          ],
        },
        {
          b: "p",
          t: "Les rapprochements modernes sont l'**émotivisme** (A. J. Ayer, *Language, Truth and Logic*, 1936 ; C. L. Stevenson, *Ethics and Language*, 1944) et le **prescriptivisme** (R. M. Hare, *The Language of Morals*, 1952). Les cinq arts (démonstration, dialectique, rhétorique, poétique, sophistique) et la place des prémisses « célèbres » sont présentés dans « Les cinq arts » (logique arabe) ; les théories modernes dans « Métaéthique, valeurs et faits ». Shihadeh note un trait propre à Rāzī : il prend cette thèse plus au sérieux qu'Ibn Sīnā lui-même. Il cite le *Shifāʾ* (partie sur la démonstration) : si le chercheur de savoir dit « ceci est noble, cela vil », sache qu'il est confus. Puis il reproche à Ibn Sīnā d'user lui-même de cette prémisse rhétorique dans une discussion scientifique : le principe du « plus noble d'abord » dans la théorie de l'émanation (*Sharḥ al-Ishārāt*, 2, 50). La rhétorique a ses lieux, mais non la science objective.",
        },
        {
          b: "piege",
          titre: "« Émotiviste » : une étiquette à manier avec soin",
          t: "Shihadeh qualifie la théorie de Rāzī d'émotionniste et de non cognitiviste : les énoncés moraux expriment des inclinations non rationnelles, et « le mensonge est mauvais » signifie « je déteste le mensonge » ou « il m'est répulsif ». Mais il faut distinguer deux lectures de « je déteste le mensonge ». Si l'énoncé *rapporte* mon aversion, il est vrai ou faux : c'est un subjectivisme, et il est cognitiviste. S'il l'*exprime*, il n'est ni vrai ni faux : c'est l'émotivisme. Les textes de Rāzī, qui parlent de « bon pour » et de « signifier », penchent vers la première lecture ; ceux qui parlent de persuasion et de rhétorique, vers la seconde. D'autres étiquettes accompagnent celle-là : subjectivisme, égoïsme (psychologique et éthique), hédonisme.",
        },
        { b: "h", t: "Pour Dieu : aucune valeur rationnelle" },
        {
          b: "p",
          t: "Pour les actes humains, le ḥusn et le qubḥ rationnels sont donc admis : le plaisir et la joie sont ḥasan, la douleur et la peine qabīḥ, et l'esprit peut le discerner avant la Loi. Pour les actes de Dieu, ils sont impossibles : Dieu n'éprouve ni plaisir ni douleur, aucune des causes de la valeur n'existe en Lui, et Il n'est donc soumis à aucune norme. Ce corollaire, qui découle de la définition elle-même, fait de la théorie de la valeur une barrière contre l'application des normes humaines à Dieu, et la reconduit à la seconde objection ashʿarite du début. Sur son détail, voir « Rāzī contre le réalisme muʿtazilite et éthique divine ».",
        },
        { b: "h", t: "Trois normativités sur une même base" },
        {
          b: "p",
          t: "L'égoïsme psychologique et le critère du plaisir ne suffisent pas à une éthique ; Rāzī en tire trois normativités, annoncées ici et traitées dans les chapitres voisins.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Perfectionniste", t: "Sphère **privée**, supra-mondaine : la perfection de l'âme. Voir « Rāzī perfectionniste : vertu, perfection et prophétie »." },
            { titre: "Contractuelle", t: "Sphère **publique**, mondaine : la convention qui assure l'ordre. Voir « Rāzī conventionnaliste : convention, ordre et pouvoir »." },
            { titre: "Légale", t: "Sphère **privée et publique** : la Loi révélée, qui informe de l'au-delà. Elle est le sujet des deux sections suivantes de ce chapitre." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Pour Rāzī, ḥusn et qubḥ = bénéfice et dommage (bonté d'un acte = ce qui mène à un bénéfice prépondérant) ; même chose pour khayr, maṣlaḥa, sharr, mafsada.",
            "La valeur passe du but (*gharaḍ*) à l'accord avec la disposition (*ṭabʿ*) quand Rāzī adopte sa psychologie du motif.",
            "Preuve : toute inclination dépendant d'une autre mène à une régression ; il y a donc des fins dernières ; après examen, ce sont le plaisir et la joie (et leurs contraires).",
            "Le « rationalisme » de Rāzī ne dit que ceci : les valeurs sont perçues par l'esprit, non fixées par la Loi. Il n'est ni cognitiviste ni réaliste au sens muʿtazilite.",
            "Avec Ibn Sīnā : « le mensonge est mauvais » est une mashhūra, et les prédicats de valeur sont rhétoriques (khaṭābī).",
            "Pour Dieu, qui n'éprouve ni plaisir ni douleur, il n'y a pas de ḥusn ni de qubḥ rationnels.",
          ],
        },
      ],
    },
    {
      id: "obligation",
      titre: "Obligation et wājib prudentiel",
      blocs: [
        { b: "h", t: "Le « est » et le « doit » dans le kalām" },
        {
          b: "p",
          t: "La théorie de la valeur de Rāzī dit ce qu'est le bon. Reste le devoir : qu'est-ce qui oblige ? Le kalām distingue ici la **valeur** (le « est ») de l'**obligation** (le « doit »). Les muʿtazilites tiennent non seulement que des actes sont intrinsèquement bons ou mauvais, mais que la raison non aidée sait, parfois immédiatement, que des agents sont obligés (*wājib*) d'accomplir certains bons actes et d'omettre certains mauvais. Les ashʿarites déclarent souvent que leur désaccord le plus grave avec eux porte sur la façon dont des obligations pourraient être établies par la raison seule ; pour eux, l'obligation vient du commandement divin. L'obligation envers Dieu et les devoirs que Dieu s'imposerait sont traités dans « Dieu, obligation et mensonge divin » ; ici, on s'occupe de l'obligation de l'homme.",
        },
        { b: "h", t: "Les devoirs « rationnels » que Rāzī conteste" },
        {
          b: "p",
          t: "Les devoirs que les muʿtazilites jugent rationnels sont de deux sortes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Devoirs qui n'affectent que l'agent", t: "Omettre l'acte vain (*ʿabath*), ne pas se mutiler." },
            { titre: "Devoirs envers autrui ou envers Dieu", t: "Ordonner le bien et interdire le mal (*al-amr bi-l-maʿrūf wa-l-nahy ʿan al-munkar*), remercier le bienfaiteur (*shukr al-munʿim*), ne pas mentir, ne pas commettre l'injustice, ne pas tuer à tort." },
          ],
        },
        {
          b: "p",
          t: "Sur le détail de la doctrine muʿtazilite (en particulier le rôle fondateur du devoir de gratitude), voir « Les muʿtazilites : aspects et valeur objective ». Rāzī, pour sa part, retire à la raison toute fonction d'obligation avant la Loi.",
        },
        { b: "h", t: "Pas d'obligation de réfléchir avant la Révélation" },
        {
          b: "p",
          t: "Le cas le plus lourd de conséquences est celui de la réflexion théologique. Pour les muʿtazilites, et aussi pour certains shāfiʿites et hanafites, la réflexion rationnelle (*naẓar*) sur l'existence de Dieu est obligatoire avant même la Révélation. Rāzī le nie : l'obligation de la spéculation rationnelle est fondée sur la Révélation (*samʿ*) (*Muḥaṣṣal*, 130-134 ; *Maḥṣūl*, 1/1, 206-208 ; il en va de même de la gratitude, *Maḥṣūl*, 1/1, 193-208). C'est une thèse qu'il partage avec al-Ashʿarī.",
        },
        {
          b: "p",
          t: "Les mutakallimūn précédents traitaient la réflexion comme une forme d'action à laquelle s'applique un jugement, celui d'obligation (*wujūb*). L'explication courante est la suivante : connaître Dieu est obligatoire et ne s'atteint que par la réflexion ; or ce qui est la base d'une obligation catégorique et relève de la capacité de l'obligé est obligatoire. C'est l'application d'un principe des *uṣūl al-fiqh* : ce sans quoi l'obligatoire ne s'accomplit pas est lui-même obligatoire (*mā lā yatimmu l-wājib illā bihi fa-huwa wājib*). Rāzī suit la logique du principe, mais déplace le fondement : c'est le commandement de la Révélation qui rend la connaissance de Dieu obligatoire, et la réflexion par ricochet.",
        },
        {
          b: "piege",
          titre: "Une difficulté pour l'apologétique",
          t: "Si l'obligation de réfléchir ne vient que de la Révélation, comment fonder la Révélation par la réflexion ? Un adversaire dira qu'on n'est pas obligé de s'enquérir de la prophétie avant d'y croire. Une réponse possible, dans le cadre de la théorie de Rāzī (c'est une reconstruction, non une citation), passe par la prudence : la crainte d'un dommage éventuel (la punition de l'au-delà annoncée par le prophète) rend l'examen rationnellement nécessaire, sans qu'il faille un devoir moral préalable. C'est précisément la notion d'obligation prudentielle étudiée ci-dessous. Sur la place de la certitude dans l'apologétique de Rāzī, voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » (domaine « Philosophie de la connaissance »).",
        },
        { b: "h", t: "Le wājib prudentiel" },
        {
          b: "def",
          titre: "wājib prudentiel",
          t: [
            "Chez Rāzī (*Maʿālim*, 86) comme chez al-Ghazālī, *wājib* se prend dans un sens non scripturaire : « il incombe à l'agent d'éviter les dommages qui pourraient l'atteindre ».",
            "George Hourani (« Ghazālī on the Ethics of Action », *Journal of the American Oriental Society*, 1976) parle de nécessité **prudentielle** : un acte est « nécessaire par prudence » quand, du point de vue de l'égoïsme, son accomplissement est préféré de façon décisive à son omission, c'est-à-dire quand on attend de son omission des dommages graves et certains pour l'agent.",
          ],
        },
        {
          b: "p",
          t: "Hourani ajoute une remarque de fond : toute théorie dans laquelle l'obligation est entièrement liée à l'intérêt de l'agent substitue à l'obligation un concept différent. Une obligation prudentielle n'est pas une obligation morale ; elle ressemble à l'**impératif hypothétique** de Kant (« si tu veux la fin, veux les moyens », *Fondements de la métaphysique des mœurs*, 1785), qu'il distingue de l'impératif catégorique : voir « Déontologie et conséquentialisme ». Le « devoir » de Rāzī est de la seconde sorte : on doit éviter la punition *si l'on veut éviter la douleur*, et tout agent le veut.",
        },
        { b: "h", t: "De l'égoïsme psychologique à l'égoïsme éthique" },
        {
          b: "p",
          t: "Comment Rāzī passe-t-il de ce que les êtres cherchent à ce qu'ils doivent chercher ? Son argument (*Maṭālib*, 3, 25) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tous les êtres rationnels, et même les animaux, cherchent par nature le plaisir et évitent la douleur (**égoïsme psychologique**).",
            "Ils savent immédiatement qu'ils doivent le faire.",
            "Donc : éviter le dommage autant que possible est requis par la raison (*maṭlūb fī l-ʿaql*). C'est un conséquentialisme centré sur soi, un **égoïsme éthique**.",
          ],
        },
        {
          b: "p",
          t: "Rāzī juge superflu de justifier cette norme prudentielle. La critique évidente, que Shihadeh formule, est celle de l'inférence de l'être au devoir-être : de « chacun cherche son plaisir » à « chacun doit le chercher ». Hume la dénonce dans le *Traité de la nature humaine* (1739-1740, III, 1, 1) ; Moore y voit, dans les *Principia Ethica* (1903), une forme de la « question ouverte ». Rāzī n'en voit pas le problème parce qu'il tient le devoir pour connu immédiatement : ce n'est pas une inférence, c'est une évidence que l'argument explicite. Une seconde critique, plus ancienne, vise l'égoïsme psychologique lui-même : si l'on appelle « intérêt » tout ce que l'on désire, la thèse devient tautologique (Joseph Butler, *Fifteen Sermons*, 1726, distingue l'amour de soi des passions particulières).",
        },
        { b: "h", t: "L'au-delà domine le calcul" },
        {
          b: "p",
          t: "La psychologie motivationnelle du Rāzī tardif ne laisse aucune place à l'action non téléologique. Dans les *Maʿālim* et les *Maṭālib*, ce principe conduit à la conséquence suivante :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute action est téléologique : on n'agit que pour une fin.",
            "Les douleurs de l'au-delà sont de loin les plus sévères, et ses plaisirs les meilleurs.",
            "Celles de ce monde sont comparativement banales.",
            "Donc le cours d'action le plus rationnel, pour le croyant, est son salut personnel : éviter la punition de l'au-delà et obtenir la récompense.",
          ],
        },
        {
          b: "p",
          t: "Le premier objectif est le **minimum prudentiel** : minimiser la douleur est plus crucial que maximiser le plaisir. Cette asymétrie, que défendent aussi certains utilitaristes dits négatifs (Karl Popper l'a soutenue dans *La société ouverte et ses ennemis*, 1945), est ici fondée sur la gravité du châtiment.",
        },
        {
          b: "rem",
          titre: "Ce que la Révélation apprend à l'agent",
          t: "Dans cette éthique, la Révélation a une fonction de **savoir** : elle informe l'agent des conséquences de l'au-delà. Rāzī va jusqu'à dire, selon Shihadeh, que les déclarations théologiques des textes ne fournissent qu'une théologie minimale, car leur but principal est **sotériologique** (le salut) et non épistémique (la connaissance de Dieu pour elle-même). Dans le kalām classique, la connaissance théologique est nécessaire car il incombe aux hommes de connaître des choses sur Dieu et sur sa relation à la création, et l'on n'adore pleinement que lorsque cette connaissance se joint à l'acte correct ; c'est le motif principal de la rédaction des credo (*ʿaqīda*). La Révélation y est la source primaire de toutes les connaissances théologiques, sauf de celles qui prouvent sa propre véracité ; le problème est d'harmoniser des assertions apparemment conflictuelles, et la plupart l'interprètent par le *taʾwīl*.",
        },
        { b: "h", t: "Si la Loi ne nuit qu'à l'agent, pourquoi blâmer ?" },
        {
          b: "p",
          t: "Shihadeh formule une objection que la théorie appelle. Pour Rāzī comme pour al-Ghazālī, la violation de la Loi ne nuit qu'à l'agent, par la punition de l'au-delà. Si elle ne nuit pas à autrui, quelle raison de blâmer le contrevenant ? Rāzī répond que l'éloge et le blâme sont des **actes d'observateurs**, motivés par des raisons subjectives ; ils ne font pas partie de l'essence de la valeur de l'acte (*Maṭālib*, 3, 22 et 3, 342). Mais comme la Révélation est source de normes, certaines prescriptions obligent ou encouragent à diriger l'éloge ou le blâme vers certains actes d'autrui.",
        },
        {
          b: "def",
          titre: "istiḥqāq (mérite)",
          t: "Dans les *Maʿālim fī uṣūl al-fiqh*, Rāzī définit le mérite (*istiḥqāq*) de l'éloge ou du blâme comme le fait d'être dans un état tel qu'« il est bon (*yaḥsunu*) qu'on le loue ou le blâme ». La définition est apparemment circulaire (elle emploie « bon »), et Rāzī la résout par le commandement divin : pour qu'un acte soit « bon » en ce sens, il doit être commandé par Dieu.",
        },
        {
          b: "p",
          t: "Il en tire l'une de ses positions de jeunesse : *al-amr bi-l-maʿrūf wa-l-nahy ʿan al-munkar* est une obligation **légale**, non rationnelle. Dans l'*Uṣūl al-dīn* (fol. 332), le jeune Rāzī la fonde sur le consensus (*ijmāʿ*). Il s'oppose à al-Jubbāʾī (m. 303/915), pour qui elle est obligatoire par la raison, et à Abū Hāshim (m. 321/933), pour qui elle est rationnelle s'il y a dommage à l'abandonner pour l'agent, et seulement textuelle sinon. Rāzī rejette même cette obligation prudentielle d'Abū Hāshim ; dans l'*Ishāra* (fol. 59b), l'ordre du bien et l'interdiction du mal, le repentir, les jugements d'infidélité et de débauche, l'imamat sont tous des questions légales. Le contraste avec le Rāzī tardif, qui admet le wājib prudentiel, est un signe de l'évolution de sa pensée, selon Shihadeh.",
        },
        { b: "h", t: "Un cas d'école : mentir pour sauver le Prophète" },
        {
          b: "p",
          t: "Un homme cache le Prophète d'une foule qui veut le tuer ; interrogé, il doit mentir. Le cas est classique (voir « Al-Ījī : la raison ne fonde pas la valeur » pour son usage par al-Ījī). Rāzī le traite dans la *Nihāya* (fol. 197a-b ; voir aussi al-Shahrastānī, *Nihāyat al-aqdām*, 372). Il demande aux muʿtazilites si mentir pour sauver le Prophète est bon ou, selon eux, mauvais. Sa réponse : l'homme **doit** mentir, pour deux raisons.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Raison 1 : le consensus", t: "Les musulmans s'accordent sur l'obligation de sauver la vie du Prophète. Qui ne peut le faire que par le mensonge doit mentir." },
            { titre: "Raison 2 : la prudence", t: "Point que les ashʿarites classiques n'avaient pas soulevé. Puisque la foule le tuerait pour avoir caché le Prophète, il est raisonnablement obligatoire pour lui de mentir : c'est dans son intérêt." },
          ],
        },
        {
          b: "p",
          t: "Face à cela, ʿAbd al-Jabbār (*al-Mughnī*, 6/1, 342) soutient que même là mentir est toujours mauvais : il faut recourir à l'insinuation (*taʿrīḍ*) ; voir aussi Hourani, *Islamic Rationalism* (1971), 78. Le cas fonctionne comme **contre-exemple** à la thèse de la malveillance intrinsèque du mensonge.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "La forme de l'argument de Rāzī (modus tollens). $p$ : le mensonge est mauvais en soi. $q$ : le mensonge est mauvais en toute circonstance, y compris pour sauver le Prophète. Première prémisse : si le mensonge est mauvais en soi (ʿAbd al-Jabbār), il l'est partout. Seconde : or il est obligatoire de mentir pour sauver le Prophète (consensus, prudence), donc il n'est pas mauvais en toute circonstance. Conclusion : le mensonge n'est pas mauvais en soi.",
        },
        {
          b: "p",
          t: "L'argument est valide ; sa force dépend donc de la vérité des prémisses. Le muʿtazilite peut nier la seconde en niant que le mensonge soit nécessaire : l'insinuation permet de sauver le Prophète sans mentir. L'adversaire de l'insinuation répond que, si la question est posée avec assez de précision, aucune insinuation n'est possible (voir « Al-Ījī : la raison ne fonde pas la valeur »). Du point de vue de Rāzī, le cas sert surtout à illustrer qu'une obligation rationnelle au sens prudentiel peut exister sans valeur intrinsèque.",
        },
        {
          b: "retenir",
          t: [
            "Muʿtazilites : la raison seule connaît des devoirs ; Rāzī : l'obligation vient de la Loi (réflexion rationnelle et gratitude comprises), sauf l'obligation prudentielle.",
            "Le wājib prudentiel (« il incombe d'éviter le dommage ») est un impératif hypothétique ; selon Hourani, il ne correspond pas à l'obligation morale.",
            "Égoïsme éthique : de « chacun cherche son plaisir » Rāzī passe à « chacun doit éviter le dommage », en tenant le devoir pour immédiat. La critique de l'être au devoir-être (Hume, Moore) s'applique.",
            "Pour le croyant, l'au-delà domine le calcul : minimiser la douleur est plus crucial que maximiser le plaisir ; la Loi informe des conséquences.",
            "L'éloge et le blâme sont des actes d'observateurs ; certaines prescriptions dirigent cet éloge et ce blâme.",
            "Mentir pour sauver le Prophète : obligatoire par le consensus et par prudence ; contre-exemple à la malveillance intrinsèque du mensonge.",
          ],
        },
      ],
    },
    {
      id: "maslaha",
      titre: "Maṣlaḥa et principes normatifs",
      blocs: [
        {
          b: "p",
          t: "Une métaéthique ne fait pas encore une éthique normative : après avoir dit ce que « bon » signifie, il reste à dire quels actes sont obligatoires, interdits, permis. Pour un juriste ashʿarite, la réponse est écrite dans les sources de la Loi. L'enjeu de la maṣlaḥa est de savoir si, au-delà des textes, les **conséquences** d'un acte peuvent à elles seules en fonder le statut. Ici se joue le sérieux du conséquentialisme de Rāzī : un conséquentialisme qui ne vaudrait que dans les livres de kalām, et jamais en droit, serait un conséquentialisme de façade. (La notion générale de conséquences dans le droit musulman, avec *sadd al-dharāʾiʿ*, est présentée dans « Déontologie et conséquentialisme » ; on traite ici de la théorie de Rāzī.)",
        },
        { b: "h", t: "Le cadre : sources de la Loi et qiyās" },
        {
          b: "p",
          t: "Selon al-Ghazālī (*al-Mustaṣfā*, 1, 311-313), les sources de la normativité sont le Coran, le ḥadīth, le consensus (*ijmāʿ*) et l'analogie (*qiyās*). Le **qiyās** consiste à chercher une cause légale (*ʿilla sharʿiyya*) dans un cas tranché par un texte, puis à étendre la décision aux cas qui partagent cet aspect : le vin est interdit, la cause (l'ivresse) se retrouve dans d'autres boissons, l'interdiction s'étend. Al-Ghazālī admet en outre un fondement plus général, tiré inductivement des écritures : les **objectifs** (*maqāṣid*) de la Loi.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Religion", t: "*Dīn* : préserver la religion." },
            { titre: "Âme", t: "*Nafs* : préserver la vie." },
            { titre: "Intellect", t: "*ʿAql* : préserver la raison." },
            { titre: "Descendance", t: "*Nasl* : préserver la filiation." },
            { titre: "Biens", t: "*Māl* : préserver la propriété." },
          ],
        },
        {
          b: "p",
          t: "Pour qu'un cours d'action fonde une décision sur cette base, al-Ghazālī pose trois conditions : il doit être **nécessaire** (*ḍarūrī*) à la préservation d'un de ces cinq objectifs ; **universel** (*kullī*) (sauver la communauté face à une armée envahissante, non quelques personnes) ; **certain** (*qaṭʿī*). Les besoins (*ḥāja*), les améliorations (*taḥsīnāt*) et les embellissements (*tazyīnāt*) sont à part.",
        },
        {
          b: "def",
          titre: "maṣlaḥa mursala (intérêt « non soutenu »)",
          t: "Intérêt que l'écriture ne soutient ni ne rejette. Le mot *mursala* signifie « laissée libre » : elle est dépourvue de soutien scripturaire explicite. La traduction courante par « intérêt public » est inexacte, car le terme couvre intérêts publics et privés. Selon al-Ghazālī, si l'intérêt n'entre dans aucun des cinq objectifs ou ne remplit pas les conditions, aucune décision n'est établie. Mālik b. Anas (m. 179/795), fondateur de l'école mālikite, en fut l'un des premiers partisans.",
        },
        {
          b: "piege",
          titre: "La maṣlaḥa mursala n'est pas un qiyās",
          t: "Le mot *qiyās* est parfois employé de façon lâche pour ce raisonnement. Au sens technique, la maṣlaḥa mursala n'est pas un qiyās : le qiyās part d'un texte et d'une cause ; la maṣlaḥa mursala n'a pas de texte précis, elle s'appuie sur l'induction des objectifs de la Loi. C'est un principe distinct.",
        },
        {
          b: "p",
          t: "Pour al-Ghazālī, la réduction de la valeur au bénéfice et au dommage ne conduit donc pas à un conséquentialisme normatif. Le raisonnement par l'intérêt est subordonné aux textes (priorité du Coran et du ḥadīth, puis des objectifs dérivés par induction) et réservé à des circonstances exceptionnelles. Hourani (« Ghazālī on the Ethics of Action ») en conclut que la normative d'al-Ghazālī est une **éthique du commandement divin**, non un conséquentialisme. Shihadeh le formule autrement : métaéthique téléologique, éthique normative de commandement divin.",
        },
        {
          b: "rem",
          titre: "« Qui juge d'après l'intérêt a légiféré »",
          t: "Al-Ghazālī (*Mustaṣfā*, 2, 315) range l'*istiṣlāḥ* parmi les méthodes normatives fausses lorsqu'il manque de conditions : sur le modèle de la maxime qu'on attribue à al-Shāfiʿī contre la préférence juridique (*istiḥsān*), « qui juge bon a légiféré », celui qui s'en sert sans critique se fait législateur à la place de Dieu. Cette position revient à une éthique du commandement divin standard. Selon Shihadeh, al-Ghazālī est le premier juriste ashʿarite à présenter une métaéthique conséquentialiste, sans développer l'éthique normative correspondante.",
        },
        { b: "h", t: "Rāzī en théorie du droit : munāsaba et classification des bénéfices" },
        {
          b: "p",
          t: "Dans le *Maḥṣūl fī ʿilm uṣūl al-fiqh*, Rāzī va plus loin. Il fait de la **convenance** (*munāsaba*) d'un attribut un fondement valide de qiyās : « la munāsaba est une preuve de l'*ʿilliyya* » (2/2, 247). Un attribut convenable (*wasf*) peut fonder la cause (*ʿilla*) d'une décision. La convenance se définit elle-même par bénéfice et dommage, définis à leur tour par plaisir et douleur : la chaîne de sa théorie de la valeur passe ainsi, sans rupture, dans la méthode juridique. Rāzī étend ainsi le rôle des conséquences en droit.",
        },
        {
          b: "ex",
          titre: "Le vin et l'intellect",
          t: "On se demande pourquoi le vin est interdit. L'attribut convenable est l'ivresse, qui détruit l'intellect, l'un des cinq objectifs. C'est parce que l'ivresse est un dommage que le texte l'interdit ; on peut donc étendre l'interdiction à toute boisson qui enivre. La convenance de l'attribut est ici ce qui permet de passer du cas du texte au cas voisin.",
        },
        {
          b: "p",
          t: "Il classe ensuite les bénéfices (*Maḥṣūl*, 2/2, 220-230).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Bénéfices mondains nécessaires (ḍarūrī)", t: "Les cinq objectifs : religion, âme, intellect, descendance, biens. Ex. : la peine contre l'homicide protège l'âme." },
            { titre: "Bénéfices mondains de besoin (ḥājī)", t: "Sans niveau de nécessité vitale ; ex. : permettre la location de biens." },
            { titre: "Bénéfices mondains complémentaires (taḥsīnī)", t: "Ex. : la moralité publique." },
            { titre: "Bénéfices de l'au-delà (ukhrawī)", t: "Servis par la discipline spirituelle et morale." },
          ],
        },
        {
          b: "p",
          t: "Le Législateur reconnaît (*iʿtabara*) certaines formes de convenance et en annule (*alghā*) d'autres : la convenance seule ne suffit donc pas, mais lorsqu'elle est reconnue, elle devient une cause. Le lien avec les cinq statuts (les « cinq qualifications », voir le chapitre de ce nom en logique déontique) est direct : bénéfices et dommages sont ce qui, pour Rāzī, rend raison du statut que la Loi donne à chaque acte.",
        },
        { b: "h", t: "L'état originel : permission du bénéfice, prohibition du dommage" },
        {
          b: "p",
          t: "Rāzī pose, dans le *Maḥṣūl* (2/3, 131), un principe sur les actes avant la Loi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Avant la Loi, aucun jugement (*ḥukm*) ne s'applique aux actes (thèse rappelée du début du livre, avec réponse aux objections).",
            "L'état originel du bénéfice (*manfaʿa*) est la permission (*idhn*).",
            "L'état originel du dommage est la prohibition (*ḥaẓr*).",
          ],
        },
        {
          b: "p",
          t: "Les preuves sont scripturaires et rationnelles. Un verset sur la création : « هُوَ ٱلَّذِى خَلَقَ لَكُم مَّا فِى ٱلْأَرْضِ جَمِيعًا » — « C'est Lui qui a créé pour vous tout ce qui est sur la terre » (Coran, 2:29, début). Un verset sur les bonnes choses : « يَسْـَٔلُونَكَ مَاذَآ أُحِلَّ لَهُمْ قُلْ أُحِلَّ لَكُمُ ٱلطَّيِّبَٰتُ » — « Ils t'interrogent sur ce qui leur est permis. Dis : Les bonnes choses vous sont permises » (Coran, 5:4, début). Un hadith sur le dommage : « لَا ضَرَرَ وَلَا ضِرَارَ » — « Pas de préjudice subi ni infligé » (Ibn Māja, n° 2340 ; repris par al-Nawawī dans ses *Quarante hadiths*, n° 32). Dans les recueils, la formule est généralement rapportée sans l'ajout « en islam » que certains textes lui font. Précision de Shihadeh : le premier verset parle de la création, non du commandement divin ; il sert donc d'indice, non de preuve directe.",
        },
        {
          b: "ex",
          titre: "La lampe et le mur",
          t: "Rāzī ajoute une analogie rationnelle : se servir de la lumière de la lampe d'autrui, ou de l'ombre de son mur. Ces actes profitent à l'agent sans nuire à l'autre : ils sont permis. Ils illustrent le principe de l'état originel par des cas où le bénéfice est pur.",
        },
        {
          b: "p",
          t: "Le rôle de la Révélation pour le permis (*mubāḥ*) est de **confirmer** (*taqrīr*) l'état préscripturaire, non de le modifier (*taghyīr*). La permission n'est pas conférée par la Loi : elle précède et la Loi l'entérine. C'est, à nouveau, une thèse que le volontarisme pur de la jeunesse de Rāzī ne pouvait pas soutenir.",
        },
        { b: "h", t: "La justification de la maṣlaḥa mursala" },
        {
          b: "p",
          t: "Rāzī justifie la maṣlaḥa mursala par des preuves rationnelles et scripturaires, et par le consensus des compagnons, qui ne tenaient compte que des bénéfices. Son argument (*Maḥṣūl*, 2/3, 223 et 225) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les divisions d'actes selon leurs bénéfices et leurs dommages sont connues presque immédiatement comme la religion à laquelle les prophètes ont appelé et comme l'objectif des Lois (*al-maqṣūd min al-sharāʾiʿ*).",
            "Le Coran et la sunna l'indiquent, explicitement ou par les règles prescrites.",
            "Les compagnons ne s'attachaient pas aux conditions minutieuses du qiyās des juristes postérieurs : ils ne retenaient que les bénéfices.",
            "Donc il est permis de s'appuyer sur ce principe en droit, et par lui d'aller au-delà de la permission par défaut : juger les actes obligatoires, recommandés (*mandūb*), prohibés ou répréhensibles (*makrūh*) uniquement d'après leurs conséquences.",
          ],
        },
        {
          b: "p",
          t: "Le contraste avec al-Ghazālī est net : Rāzī admet cette preuve **sans les restrictions** d'al-Ghazālī. Pas de condition de nécessité, d'universalité ni de certitude exigées de la même façon : c'est le bénéfice qui compte. C'est ce qui distingue le conséquentialisme de la métaéthique de Rāzī de celle d'al-Ghazālī, et ce qui répond à l'objection du « volontarisme déguisé » : si les conséquences peuvent fonder à elles seules des décisions, alors la Loi n'est pas l'unique source de normativité. Shihadeh y voit chez Rāzī un conséquentialisme entier, fondé sur sa métaéthique.",
        },
        { b: "h", t: "Les trois principes normatifs de Rāzī" },
        {
          b: "p",
          t: "Pour les actes sans règle scripturaire explicite, Rāzī utilise trois principes, selon la reconstruction de Shihadeh.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Prima facie** : si l'acte est bénéfique, il est permis ; s'il est nuisible, il est interdit.",
            "**Par analogie** (*qiyās*) : avec une règle scripturaire existante sur un autre acte, si les deux conduisent à des conséquences similaires et que la décision scripturaire est liée à cette conséquence.",
            "**Par les seules conséquences** : si l'acte conduit à un type de bénéfice ou de dommage que l'écriture ne traite pas directement, une décision peut être établie sur la seule base des conséquences.",
          ],
        },
        {
          b: "p",
          t: "Le troisième principe est essentiellement non scripturaire, même si l'on soutient que l'écriture le sanctionne en principe. On peut dire que les deux premiers restent compatibles avec un volontarisme modéré, alors que le troisième ne l'est pas : c'est lui qui fait de Rāzī un conséquentialiste normatif en droit.",
        },
        {
          b: "ex",
          titre: "Un acte que les textes ne mentionnent pas",
          t: "Un acte n'est mentionné ni dans le Coran ni dans la sunna, ne répond à aucune *ʿilla* connue, mais apporte un grand bénéfice public certain. Pour Rāzī, on peut le juger recommandé ou obligatoire sur ses seules conséquences. Pour al-Ghazālī, le raisonnement n'est admis que si l'intérêt est nécessaire, universel et certain, et relève des cinq objectifs ; sinon, aucun jugement n'est établi.",
        },
        { b: "h", t: "L'intérêt du monde et l'intérêt de l'agent" },
        {
          b: "def",
          titre: "maṣāliḥ al-ʿālam (« avantages du monde ») et niẓām al-ʿālam (« ordre du monde »)",
          t: [
            "Les **maṣāliḥ al-ʿālam**, ou *maṣlaḥat al-ʿālam*, désignent le bien-être public, la condition générale de la société humaine. Rāzī parle aussi de **niẓām al-ʿālam**, « l'ordre du monde ». Les falāsifa employaient souvent cette expression en sens cosmologique (ordre de l'univers) ; ici, comme chez al-Māwardī (*Adab al-dunyā wa-l-dīn*), Miskawayh (*Tahdhīb al-akhlāq*) ou Abū Ḥayyān al-Tawḥīdī, elle désigne l'ordre social.",
            "Rāzī l'emploie pour juger la valeur des normes (*Maḥṣūl*, 1/1, 180 ; *Nihāya*, fol. 200a ; *Tafsīr*, passim).",
          ],
        },
        {
          b: "piege",
          titre: "Deux maṣlaḥa à ne pas confondre",
          t: "Il faut distinguer la **maṣlaḥa générale** (celle de la société) de la **maṣlaḥa de l'agent** (son intérêt individuel). L'éthique de Rāzī repose sur la seconde (bon = bon *pour moi*) ; sa théorie du droit et sa réponse à l'altruisme invoquent la première. La médiation entre les deux (comment l'intérêt de tous devient celui de chacun) est l'objet de « Rāzī conventionnaliste : convention, ordre et pouvoir ».",
        },
        {
          b: "retenir",
          t: [
            "Al-Ghazālī : l'intérêt non soutenu n'est valable que s'il est nécessaire, universel, certain et relevant des cinq objectifs ; sa normative reste un commandement divin.",
            "Rāzī (*Maḥṣūl*) : la munāsaba est une preuve de l'ʿilla ; classification en ḍarūrī, ḥājī, taḥsīnī et ukhrawī ; le Législateur reconnaît ou annule les convenances.",
            "État originel : bénéfice permis, dommage prohibé ; la Révélation confirme le permis, ne le crée pas.",
            "Trois principes de Rāzī : prima facie, analogie, conséquences seules ; le troisième est non scripturaire.",
            "Rāzī lève les restrictions d'al-Ghazālī : un bénéfice prépondérant suffit à fonder le statut ; c'est la réponse à l'objection du volontarisme déguisé.",
            "Ne pas confondre la maṣlaḥa générale (société) et la maṣlaḥa de l'agent.",
          ],
        },
      ],
    },
    {
      id: "altruisme",
      titre: "Altruisme et réponse de Rāzī",
      blocs: [
        {
          b: "p",
          t: "Une théorie qui réduit la valeur au bénéfice de l'agent se heurte à un fait massif : nous jugeons et agissons parfois sans y gagner. Les muʿtazilites en font leur objection la plus tenace. La manière dont Rāzī y répond montre le cœur de son conséquentialisme : l'égoïsme y est maintenu, mais enrichi d'une psychologie de la sympathie et d'une théorie de l'utilité sociale.",
        },
        { b: "h", t: "L'objection : l'altruisme prouverait la connaissance rationnelle des devoirs" },
        {
          b: "liste",
          num: true,
          items: [
            "L'observation montre que les humains agissent parfois de façon altruiste, uniquement pour bénéficier à autrui.",
            "Ce comportement ne s'explique pas par l'égoïsme.",
            "Donc ils savent par la raison non aidée que certains actes sont obligatoires.",
          ],
        },
        {
          b: "p",
          t: "L'exemple type est celui du voyageur du désert (voir plus bas) : un homme, même incroyant, qui secourt un mourant sans espérer de bénéfice. Rāzī lui oppose une analyse des **motifs** (*Maṭālib*, 3, 65-72).",
        },
        {
          b: "def",
          titre: "motif de besoin et motif de bienfaisance",
          t: [
            "Le **motif de besoin** (*dāʿī al-ḥāja*) consiste à chercher à apporter à soi le bien et le bénéfice.",
            "Le **motif de sagesse** ou de **bienfaisance** (*dāʿī al-ḥikma* ou *dāʿī al-iḥsān*) consiste à chercher à apporter du bien aux autres (ʿAbd al-Jabbār, *al-Mughnī*, 14, 24 et 14, 38). Il suppose que l'agent peut agir purement pour autrui, sans intérêt propre, ce qui serait de l'objectivisme moral. Rāzī n'admet que le premier.",
          ],
        },
        {
          b: "p",
          t: "Shihadeh y distingue deux stations dans la contestation de la thèse muʿtazilite : la première, **métaphysique** (la valeur est-elle intrinsèque ?) ; la seconde, **motivationnelle** (la connaissance des valeurs peut-elle motiver ?). Rāzī répond sur les deux terrains. La seconde question est celle de l'internalisme et de l'externalisme en métaéthique, présentée dans « Métaéthique, valeurs et faits ». L'éthique divine, où le motif de besoin ne peut s'appliquer à Dieu, est traitée dans « Rāzī contre le réalisme muʿtazilite et éthique divine ».",
        },
        {
          b: "p",
          t: "C'est dans ce contexte (*Maṭālib*, 3, 66) que Rāzī réaffirme, avec sa formule du bénéfice prépondérant, la théorie de la valeur exposée plus haut : elle sert de prémisse à toutes ses réponses.",
        },
        { b: "h", t: "Les quatre contre-exemples muʿtazilites et leurs réponses" },
        {
          b: "p",
          t: "Les muʿtazilites opposent à la réduction de la valeur à l'intérêt quatre contre-exemples, où un acte est jugé mauvais bien qu'il profite à l'agent, ou bon bien qu'il lui nuise. Ils reposent sur la forme d'une réfutation d'une **analyse réductive** (bon = bénéfique) par des cas où les deux notions se séparent ; c'est la structure de l'argument de la « question ouverte » de Moore (voir « Métaéthique, valeurs et faits »). Les sources sont les *Maṭālib*, 3, 66-67, la *Nihāya* (fol. 199a), le *Maḥṣūl* (1/1, 169) et le *Tafsīr* (16, 222).",
        },
        { b: "h", t: "Premier exemple : le malfaiteur" },
        {
          b: "p",
          t: "Le malfaiteur profite de son injustice et sait pourtant qu'elle est mauvaise. Rāzī donne une variante : l'injustice nuit à la victime mais profite à l'auteur ; établir la justice profite à l'un et nuit à l'autre ; rendre un dépôt profite au destinataire et nuit au donneur. Si l'on jugeait d'après l'inclination ou l'aversion, l'injuste jugerait l'injustice bonne et la victime la jugerait mauvaise ; or on constate que l'injuste lui-même la juge mauvaise.",
        },
        {
          b: "p",
          t: "La réponse (*Maṭālib*, 3, 68) est un argument de **prudence** : même un malfaiteur doit tenir « la faute (*ẓulm*) est mauvaise », car, s'il la jugeait bonne, il ne pourrait empêcher qu'on la commette contre lui, et sa vie et ses biens seraient en danger. Il lui est donc obligatoire (*yajibu ʿalayhi*), au sens prudentiel, de la juger mauvaise.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si l'agent juge l'injustice bonne, il ne peut plus la condamner quand elle le vise.",
            "Alors sa vie et ses biens sont exposés à la spoliation et à la destruction.",
            "Or il lui importe de préserver sa vie et ses biens.",
            "Donc il lui est « obligatoire » (nécessaire pour son intérêt) de la juger mauvaise.",
          ],
        },
        {
          b: "p",
          t: "Cette obligation est prudentielle, non un devoir moral intrinsèque (voir « Obligation et wājib prudentiel »). Rāzī ajoute un argument social : tenir la faute pour bonne, c'est faire couler le sang, installer l'anarchie, ruiner la confiance entre époux et entre partenaires ; il range cela parmi les plus grands dommages collectifs (*Maṭālib*, 3, 291). L'agent a donc un intérêt, à la fois personnel et collectif, à ce que l'injustice soit tenue pour mauvaise, même si, sur le moment, elle lui profite.",
        },
        { b: "h", t: "Deuxième exemple : le beau poème blasphématoire" },
        {
          b: "p",
          t: "Un poème éloquent mais blasphématoire, bien composé et bien récité, plaît à la nature ; pourtant l'esprit le sait mauvais. Rāzī répond (*Maṭālib*, 3, 68 ; *Maḥṣūl*, 1/1, 170) par trois motifs de maṣlaḥa, tous **non déontologiques**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(1) L'ordre social", t: "Tolérer le blasphème ferait perdre aux commandements et aux interdits de Dieu leur emprise sur les cœurs ; d'où effusion de sang et anarchie (*al-harj wa-l-marj*)." },
            { titre: "(2) Les vertus comme remparts", t: "Dieu est le plus élevé des êtres et le plus bienveillant envers les nécessiteux ; si le blasphème contre Lui était permis, on ne pourrait plus se servir des vertus (*faḍāʾil*) pour prévenir les dommages." },
            { titre: "(3) L'avilissement des vertueux", t: "Tolérer ces poèmes entraînerait l'abaissement des vertueux." },
          ],
        },
        {
          b: "p",
          t: "Le poème est jugé mauvais pour ses conséquences, non par une laideur propre du blasphème. Shihadeh observe que Rāzī raisonne ici en termes purement ici-bas : il ne mobilise pas la prudence eschatologique, pourtant pertinente, puisque l'agent croyant trouve le poème détestable aussi parce que le tolérer irait contre son intérêt dans l'au-delà. C'est une omission que Shihadeh relève ; on peut supposer, sans que le texte le dise, que Rāzī cherche une réponse recevable par un adversaire qui ne partage pas toutes ses prémisses religieuses.",
        },
        { b: "h", t: "Troisième exemple : le menteur qui profite de son mensonge" },
        {
          b: "p",
          t: "Le menteur qui profite de son mensonge sait par la raison seule qu'il est mauvais. Rāzī répond (*Maṭālib*, 3, 68 ; *Maḥṣūl*, 1/1, 170 ; *Tafsīr*, 16, 222) : il le sait mauvais parce que le permettre contredirait le bien-être humain. Les actions humaines reposent sur des informations tenues pour vraies ; le mensonge les corrompt et rend l'effort vain ; la personne trompée perd son temps, parfois une grande partie de sa vie, et en souffre. Un monde où l'on jugerait le mensonge bon serait contraire à la maṣlaḥa. Dire le vrai préserve ce bien-être et le fait progresser. Le mensonge ruine le bien du monde et celui de l'agent lui-même.",
        },
        { b: "h", t: "Quatrième exemple : l'aveugle assoiffé" },
        {
          b: "p",
          t: "L'homme qui trouve un aveugle malade près de mourir dans un désert désolé sait par la seule raison qu'il doit l'aider, même s'il n'attend ni bénéfice, ni éloge (il n'y a pas de témoin), ni récompense de l'au-delà (il est athée). Rāzī répond (*Maṭālib*, 3, 69) que **l'incitation** (*targhīb*) à la bienfaisance préserve le bien-être humain, car chacun espère qu'on agira de même pour lui ; chacun peut un jour être l'aveugle. Vu son utilité publique, les gens ont consenti (*iṣṭalaḥū*) à la juger bonne et à juger mauvais de la négliger ; l'habitude (*iṣṭilāḥ*, convention) l'a enracinée dans les cœurs.",
        },
        {
          b: "p",
          t: "Le sauvetage n'est donc pas la preuve d'une bonté intrinsèque, mais l'effet d'une convention utile. Ce mécanisme (la convention qui devient habitude, puis qu'on oublie comme convention) est la clef de « Rāzī conventionnaliste : convention, ordre et pouvoir ».",
        },
        { b: "h", t: "La sympathie générique" },
        {
          b: "p",
          t: "La réponse classique des ashʿarites au voyageur du désert est d'ordre émotionnel et subjectif : voir souffrir autrui fait souffrir soi-même, et incite à l'aide. Ibn Fūrak, al-Juwaynī et al-Ghazālī (*Iqtiṣād*, 170-171 ; *Mustaṣfā*, 1, 59) parlent de **sympathie générique** (*riqqa jinsiyya*), la sympathie qui lie les êtres d'un même genre. Rāzī la reprend et la développe.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'homme est créé de telle manière que les peines qu'il observe chez autrui produisent en lui une douleur comparable, qui le pousse à aider (*Maṭālib*, 3, 69 ; *Nihāya*, fol. 198b-199b).",
            "Dans les *Lawāmiʿ* (159-160), la pitié (*raʾfa*) doit apparaître dans le cœur du serviteur pour qu'il soit compatissant ; son seul but peut être d'éviter la douleur de cette sympathie : il n'est compatissant que pour s'en débarrasser.",
            "Dieu est exalté au-dessus de cette sympathie : sa miséricorde repose sur la pure faveur et la bienfaisance.",
            "Donc les actes apparemment altruistes s'expliquent par des motifs égoïstes.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Le père", t: "Il fait du bien à son enfant pour son propre bien, car son cœur souffrirait du mal de l'enfant." },
            { titre: "Le maître", t: "Il fait du bien à son esclave pour que celui-ci lui soit utile." },
            { titre: "L'homme généreux", t: "Il le fait pour la renommée ou pour la récompense de l'au-delà." },
          ],
        },
        {
          b: "piege",
          titre: "L'égoïsme psychologique rendu tautologique",
          t: "L'objection classique à cette stratégie est que, si l'on appelle « intérêt » tout ce que l'agent désire (y compris la disparition de sa peine de voir souffrir autrui), la thèse devient vraie par définition et ne dit plus rien. Pour qu'elle soit informative, il faut qu'« intérêt » ait un sens indépendant du désir ; à quoi Rāzī répond en ancrant le motif dans le plaisir et la douleur de l'agent, qu'il tient pour des états identifiables.",
        },
        {
          b: "rem",
          titre: "Deux niveaux d'explication",
          t: "Rāzī n'a pas une seule explication de l'action bienfaisante. La sympathie générique, que partageaient Ibn Fūrak, al-Juwaynī et al-Ghazālī, rend compte de la psychologie de l'agent ; l'utilité sociale et la convention (cas de l'aveugle) rendent compte de l'origine collective du jugement. Elles ne s'excluent pas : l'une dit pourquoi *je* secours, l'autre pourquoi *nous* jugeons bon de secourir.",
        },
        { b: "h", t: "Ce que montrent ces réponses" },
        {
          b: "p",
          t: "Trois lignes de partage éclairent l'ensemble. Le **déontologisme** tient que la valeur de l'acte lui est propre, quelles qu'en soient les suites ; le **conséquentialisme** qu'elle tient à ses effets ; le **volontarisme théologique** qu'elle tient au commandement divin (voir « Déontologie et conséquentialisme »). Rāzī passe du volontarisme ashʿarite au conséquentialisme, et ses réponses aux contre-exemples sont toutes conséquentialistes : prudence individuelle, ordre social, bien-être humain, utilité de la bienfaisance. Aucune ne fait appel à une propriété de l'acte. Ce qui reste commun avec le volontarisme est que la valeur n'est jamais **intrinsèque**.",
        },
        {
          b: "retenir",
          t: [
            "L'objection muʿtazilite de l'altruisme : on agirait parfois uniquement pour autrui, donc on connaîtrait des devoirs par la raison ; Rāzī ne reconnaît que le motif de besoin.",
            "Réponses aux quatre cas : le malfaiteur (prudence), le poème (ordre social, vertus, dignité des vertueux), le menteur (bien-être humain), l'aveugle (utilité de l'incitation, convention).",
            "Sympathie générique : voir souffrir autrui fait souffrir ; le père, le maître, l'homme généreux agissent pour eux-mêmes ; seul Dieu agit par pure faveur.",
            "Objection de la tautologie : si « intérêt » = « ce qu'on désire », l'égoïsme psychologique ne dit plus rien.",
            "Shihadeh relève que Rāzī raisonne en termes purement mondains et omet la prudence eschatologique, pourtant pertinente.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // Niveau 1
    vf("e01", 1, ["subj-ash"], "Selon al-Ashʿarī, rapporté par Ibn Fūrak, le mot jawr signifie d'abord « mauvais » au sens moral.", false, "Son sens lexical est « s'écarter de la norme et de la mesure établie », qu'il y ait obligation ou non : la flèche qui dévie de la cible commet un jawr sans être mauvaise moralement."),
    qcm("e02", 1, ["subj-ash"], "Selon al-Ashʿarī, que signifie « cet acte est mauvais » dans le langage ordinaire ?", [
      o("L'acte possède une propriété intrinsèque de malveillance.", "C'est la thèse muʿtazilite que les ashʿarites rejettent."),
      o("L'acte est interdit par Dieu.", "C'est le volontarisme, qui concerne le langage technique de la Loi, non le langage ordinaire."),
      o("L'acte est nuisible ou imparfait pour celui qui l'accomplit.", "Dans l'observable, « mauvais » se réduit au dommage et à l'imperfection pour l'agent : c'est le subjectivisme relationnel.", true),
      o("L'acte viole une loi rationnelle.", "L'idée d'une loi rationnelle universelle est précisément ce que les ashʿarites contestent."),
    ]),
    vf("e03", 1, ["volontarisme"], "Pour Ibn Fūrak, le mauvais est mauvais en vertu de la relation de l'interdiction de Dieu à son égard.", true, "C'est sa formule du volontarisme : la valeur est constituée par le commandement ou l'interdiction divins."),
    nb("e04", 1, ["trois-def"], "Combien de définitions de ḥusn et de qubḥ Rāzī distingue-t-il dans le *Muḥaṣṣal* ?", 3, "Trois : convenance à la disposition, perfection ou imperfection, mérite de récompense ou de punition (et d'éloge ou de blâme)."),
    vf("e05", 1, ["altruisme"], "Pour Rāzī, le père qui fait du bien à son enfant agit uniquement pour le bien de l'enfant : c'est de l'altruisme pur.", false, "Selon les *Lawāmiʿ*, le père agit pour supprimer la douleur que lui causerait le mal de l'enfant ; seul Dieu agit par pure faveur."),
    qcm("e06", 1, ["valeur"], "Pour Rāzī, que signifient ḥusn et qubḥ dans la théorie de la valeur de l'action ?", [
      o("Bénéfice (manfaʿa) et dommage (maḍarra).", "C'est sa définition : il n'y a pas d'autre sens à bonté et malveillance (*Maṭālib*, 3, 291).", true),
      o("Une propriété essentielle de l'acte, connue immédiatement.", "C'est la thèse muʿtazilite, que Rāzī conteste."),
      o("Uniquement ce que la Loi permet ou interdit.", "C'est le sens légal, qu'il garde pour la normativité de la Loi mais qui n'est pas sa théorie de la valeur."),
      o("La perfection de l'âme.", "C'est une autre normativité, perfectionniste, traitée dans un autre chapitre."),
    ]),
    vf("e07", 1, ["contre-exemples"], "Pour Rāzī, un menteur qui profite de son mensonge ne le juge pas mauvais.", false, "Il le sait mauvais, car permettre le mensonge nuirait au bien-être humain, et, en retour, à lui-même."),
    // Niveau 2
    qcm("e08", 2, ["subj-ash"], "Quelle est la fonction de l'argument d'al-Ashʿarī selon lequel « avantageux » n'équivaut pas à « sage » ?", [
      o("Sauver la sagesse divine devant le mal du monde sans obliger Dieu à faire le meilleur.", "La maladie, la mort sont sages sans être avantageuses pour celui qui les subit.", true),
      o("Prouver que le mal n'existe pas.", "L'argument admet l'existence du mal et dit qu'il peut être sage."),
      o("Établir que Dieu est tenu à l'aṣlaḥ.", "C'est l'inverse : l'argument évite cette obligation."),
      o("Montrer que l'intérêt de l'agent est la seule norme.", "Il montre au contraire une limite du critère de l'intérêt."),
    ]),
    qcm("e09", 2, ["tournant"], "Selon al-Rāghib al-Iṣfahānī, que pensent les falāsifa et les soufis du mensonge ?", [
      o("Il est mauvais par essence.", "C'est la thèse des mutakallimūn muʿtazilites, à laquelle il les oppose."),
      o("Il est mauvais à cause des dommages qu'il entraîne.", "Nul acte n'est bon en soi : la véracité est bonne par ses bénéfices, le mensonge mauvais par ses dommages.", true),
      o("Il est mauvais parce que Dieu l'interdit.", "C'est le volontarisme ashʿarite."),
      o("Il est neutre, ni bon ni mauvais.", "Il est dit mauvais, mais pour une raison conséquentialiste."),
    ]),
    qcm("e10", 2, ["tournant"], "Pour al-Ghazālī, dans quel sens l'acte de Dieu est-il « bon » ?", [
      o("Il s'accorde à un but de Dieu.", "Dieu n'a aucun but ; l'acte n'entraîne pour Lui aucune conséquence."),
      o("Quel qu'il soit, sans but ni conséquence ni blâme pour Dieu.", "C'est le sens technique relatif à Dieu : Il agit dans son royaume, sans associé.", true),
      o("Parce que la Loi l'a loué.", "La Loi ne juge pas les actes de Dieu."),
      o("Parce qu'il maximise l'utilité de ses créatures.", "Ce n'est pas le critère retenu pour les actes divins."),
    ]),
    qcm("e11", 2, ["trois-def"], "Parmi les trois définitions du *Muḥaṣṣal*, laquelle est légale (*sharʿī*) pour les ashʿarites ?", [
      o("La convenance à la disposition.", "C'est un sens rationnel : l'esprit le saisit sans la Loi."),
      o("La perfection ou l'imperfection.", "Autre sens rationnel."),
      o("Ce qui entraîne récompense ou punition, éloge ou blâme.", "Seul ce sens est en litige : légal pour les ashʿarites, rationnel pour les muʿtazilites.", true),
      o("Aucune : toutes trois sont rationnelles.", "Le troisième est précisément le sens que les ashʿarites tiennent pour légal."),
    ]),
    vf("e12", 2, ["volontarisme"], "Dans le *Maḥṣūl*, Rāzī préfère définir « bon » comme « ce qui n'est pas prohibé ».", false, "Il juge cette définition trop large (elle engloberait les actes de Dieu, des dormeurs, des animaux) et préfère « le légalement permis »."),
    qcm("e13", 2, ["statut"], "Que signifie le « rationalisme éthique » de Rāzī ?", [
      o("Les valeurs sont des propriétés des actes, connues par la raison.", "C'est le réalisme et le cognitivisme muʿtazilites, que Rāzī n'adopte pas."),
      o("Les notions de bon et de mauvais sont saisies par l'esprit, non fixées par la Loi.", "Ces notions renvoient à des sensations internes (attrait, répulsion) que l'esprit perçoit ; elles viennent de la disposition naturelle.", true),
      o("La Loi est inutile à la morale.", "Rāzī en fait au contraire la source objective des normes, car elle informe des conséquences de l'au-delà."),
      o("La raison démontre l'existence de devoirs envers autrui.", "C'est la thèse muʿtazilite des devoirs rationnels."),
    ]),
    vf("e14", 2, ["valeur"], "Quand Rāzī fonde la valeur sur le plaisir et la douleur, il ne parle que du plaisir corporel.", false, "Il vise plaisir et douleur au sens large, y compris la joie (surūr) et le chagrin (ghamm) non physiques ; ce qui l'emporte varie d'âme à âme."),
    qcm("e15", 2, ["maslaha"], "Lequel de ces biens n'est pas l'un des cinq objectifs (maqāṣid) de la Loi cités par al-Ghazālī ?", [
      o("La préservation de l'intellect.", "Il en fait partie."),
      o("La préservation de la descendance.", "Il en fait partie."),
      o("La préservation de la renommée.", "Elle ne figure pas parmi les cinq : religion, âme, intellect, descendance, biens.", true),
      o("La préservation des biens.", "Il en fait partie."),
    ]),
    vf("e16", 2, ["obligation"], "L'obligation prudentielle de Rāzī ressemble à un impératif hypothétique plutôt qu'à un impératif catégorique.", true, "On doit éviter la punition à condition de vouloir éviter la douleur ; l'obligation est liée entièrement à l'intérêt de l'agent."),
    vf("e17", 2, ["maslaha"], "Pour le permis (mubāḥ), Rāzī dit que la Révélation modifie l'état préscripturaire.", false, "Elle le confirme (taqrīr) et ne le modifie pas (taghyīr) : bénéfice originellement permis, dommage originellement prohibé."),
    // Niveau 3
    {
      id: "e18",
      niveau: 3,
      notions: ["regression"],
      type: "validite",
      premisses: ["p ∨ q", "p → r", "q → s", "¬s"],
      conclusion: "r",
      consigne: "p : la raison juge qu'il faut éviter la punition ; q : cette obligation ne vient que de la Loi ; r : ḥusn et qubḥ sont affirmés par la raison dans l'observable ; s : il y a régression infinie de punitions. L'argument de Rāzī est-il valide ?",
    },
    qcm("e19", 3, ["regression"], "Dans l'argument de la régression des punitions, quelle prémisse un volontariste peut-il le plus aisément contester ?", [
      o("« Pour les partisans du qubḥ légal, mauvais signifie conduit à la punition. »", "C'est leur propre définition."),
      o("Celle qui exige que l'obligation d'éviter la punition soit fondée sur une autre punition.", "Il peut répondre que l'obligation d'obéir repose sur la nature du commandement (la supériorité de Dieu), non sur une sanction de plus ; Rāzī objecte que la supériorité n'implique pas immédiatement l'obligation.", true),
      o("« La régression infinie est absurde. »", "Les volontaristes l'admettent aussi."),
      o("« Si la raison juge, ḥusn et qubḥ sont affirmés par elle. »", "C'est une conséquence directe."),
    ]),
    qcm("e20", 3, ["statut"], "Selon Rāzī, qui adopte ici la vue d'Ibn Sīnā, « le mensonge est mauvais » est :", [
      o("Une proposition démonstrative, nécessaire.", "Ce serait la thèse muʿtazilite de l'évidence."),
      o("Une proposition mashhūra, relevant de la dialectique, qui n'est pas une connaissance de la réalité.", "Les prédicats de valeur sont rhétoriques (khaṭābī) : ils persuadent mais ne disent rien de la réalité des choses.", true),
      o("Une proposition poétique.", "La poétique est un autre art ; la thèse parle de dialectique et de rhétorique."),
      o("Une proposition sophistique.", "Rien n'indique qu'elle soit fausse par construction."),
    ]),
    qcm("e21", 3, ["devoirs"], "Sur quoi Rāzī fonde-t-il l'obligation de la réflexion théologique (naẓar) ?", [
      o("Sur la raison seule, avant toute Révélation.", "C'est la thèse des muʿtazilites et de certains shāfiʿites et hanafites."),
      o("Sur la Révélation (samʿ).", "Selon le *Muḥaṣṣal* et le *Maḥṣūl*, l'obligation de la spéculation rationnelle est fondée sur la Révélation.", true),
      o("Sur l'instinct de plaisir de l'âme.", "L'instinct fonde le calcul prudentiel, non l'obligation légale de réfléchir."),
      o("Sur l'unanimité des falāsifa.", "Aucun texte ne fonde l'obligation sur cette unanimité."),
    ]),
    qcm("e22", 3, ["obligation"], "Que veut dire Hourani en qualifiant de « prudentielle » l'obligation chez Rāzī et al-Ghazālī ?", [
      o("Qu'elle est un devoir moral intrinsèque.", "Au contraire : une obligation prudentielle n'est pas une obligation morale."),
      o("Qu'elle est entièrement liée à l'intérêt de l'agent, ce qui substitue à l'obligation un concept différent.", "Un acte est nécessaire par prudence quand son omission entraînerait des dommages graves et certains pour l'agent.", true),
      o("Qu'elle est imposée par un commandement divin sans sanction.", "La prudence repose sur la sanction attendue."),
      o("Qu'elle s'applique seulement à Dieu.", "Elle concerne l'agent humain."),
    ]),
    qcm("e23", 3, ["maslaha"], "Un acte n'est mentionné ni dans le Coran ni dans la sunna, ne répond à aucune ʿilla connue, mais apporte un grand bénéfice public certain. Que disent Rāzī et al-Ghazālī ?", [
      o("Rāzī et al-Ghazālī refusent tous deux de juger.", "Rāzī admet de juger l'acte sur ses seules conséquences."),
      o("Rāzī juge l'acte (recommandé ou obligatoire) sur ses conséquences ; al-Ghazālī n'admet ce raisonnement que si l'intérêt est nécessaire, universel et certain, et relève des cinq objectifs.", "Rāzī lève les restrictions d'al-Ghazālī, qui exige trois conditions et le rattachement aux objectifs.", true),
      o("Al-Ghazālī juge sur les conséquences seules, Rāzī exige un texte.", "C'est l'inverse."),
      o("Tous deux exigent le consensus des compagnons.", "Aucun ne pose cette condition seule."),
    ]),
    qcm("e24", 3, ["maslaha"], "Que signifie *mursala* dans l'expression *maṣlaḥa mursala* ?", [
      o("Publique : l'intérêt concerne seulement la collectivité.", "La source souligne que « public » est inexact : le terme couvre intérêts publics et privés."),
      o("Laissée libre : l'écriture ne la soutient ni ne la rejette.", "L'intérêt est dépourvu de soutien scripturaire explicite.", true),
      o("Révélée : le Coran la mentionne.", "C'est l'inverse : aucun texte précis ne la mentionne."),
      o("Analogique : tirée d'un cas tranché par un texte.", "La maṣlaḥa mursala n'est pas un qiyās."),
    ]),
    qcm("e25", 3, ["altruisme"], "Que sont, pour Rāzī, le motif de besoin et le motif de bienfaisance ?", [
      o("Il n'admet que le motif de bienfaisance.", "C'est l'inverse : il ne reconnaît que le motif de besoin."),
      o("Il n'admet que le motif de besoin ; le motif de bienfaisance supposerait de pouvoir agir purement pour autrui.", "Le second serait de l'objectivisme moral ; Rāzī l'écarte pour l'homme.", true),
      o("Il les admet tous les deux pour les humains.", "Il ne reconnaît que le premier."),
      o("Il les rejette tous deux.", "Le motif de besoin est au cœur de sa psychologie."),
    ]),
    qcm("e26", 3, ["contre-exemples"], "Comment Rāzī répond-il au cas de l'aveugle mourant dans le désert ?", [
      o("Il nie que l'homme doive l'aider.", "Il explique plutôt le jugement qui le dit bon d'aider."),
      o("L'incitation à la bienfaisance sert chacun ; les gens ont convenu de la juger bonne, et l'habitude l'a enracinée.", "Le sauvetage n'est pas la preuve d'une bonté intrinsèque mais l'effet d'une convention utile.", true),
      o("Il invoque la récompense de l'au-delà pour l'athée.", "L'exemple suppose un athée sans espoir de récompense."),
      o("Il invoque une loi rationnelle innée.", "C'est la thèse muʿtazilite."),
    ]),
    // Niveau 4
    {
      id: "e27",
      niveau: 4,
      notions: ["devoirs", "contre-exemples"],
      type: "validite",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      consigne: "p : le mensonge est mauvais en soi ; q : le mensonge est mauvais en toute circonstance, même pour sauver le Prophète. Cet argument de Rāzī contre ʿAbd al-Jabbār est-il valide ?",
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["devoirs", "obligation"],
      type: "validite",
      premisses: ["p → q", "q"],
      conclusion: "p",
      consigne: "Un muʿtazilite raisonne : « si le mensonge est mauvais en soi (p), il est mauvais même pour sauver le Prophète (q) ; or on peut penser qu'il l'est (q) ; donc il est mauvais en soi (p) ». Ce raisonnement est-il valide ?",
    },
    qcm("e29", 4, ["obligation"], "Pourquoi l'inférence « chacun cherche son plaisir, donc chacun doit le chercher » est-elle critiquée, et que répond Rāzī ?", [
      o("Elle passe de l'être au devoir-être (Hume, Moore) ; Rāzī répond que le devoir est connu immédiatement, donc non inféré.", "Il juge superflu de justifier la norme prudentielle : c'est une évidence que l'argument rend explicite.", true),
      o("Elle suppose une loi divine ; Rāzī répond qu'elle vient de la Révélation.", "L'argument vise justement la norme avant la Loi."),
      o("Elle est circulaire ; Rāzī répond qu'elle est démontrable par la logique formelle.", "Il ne prétend pas la démontrer formellement."),
      o("Elle est invalide ; Rāzī l'abandonne.", "Il la maintient, comme fondement de son égoïsme éthique."),
    ]),
    qcm("e30", 4, ["valeur"], "Dans l'argument de Rāzī sur l'arrêt de la régression des inclinations, quelle étape porte la thèse proprement hédoniste ?", [
      o("L'affirmation que nous recherchons certaines choses et en repoussons d'autres.", "C'est un constat immédiat, accepté de tous."),
      o("L'affirmation qu'une régression ou un cercle d'inclinations est impossible.", "Elle établit seulement qu'il y a des fins dernières."),
      o("L'examen concluant que rien n'est recherché en soi hors le plaisir et la joie.", "C'est là que se joue l'hédonisme : Aristote, par exemple, tenait le bonheur pour la fin.", true),
      o("La conclusion qu'il existe une chose recherchée en soi.", "Elle ne dit pas laquelle."),
    ]),
    qcm("e31", 4, ["statut"], "« Le mensonge est mauvais » signifie, selon Shihadeh, « je déteste le mensonge ». Quelle distinction faut-il faire ?", [
      o("Aucune : subjectivisme et émotivisme sont synonymes.", "Rapporter un sentiment est vrai ou faux ; l'exprimer n'est ni l'un ni l'autre."),
      o("Si l'énoncé rapporte mon aversion, c'est un subjectivisme (cognitiviste) ; s'il l'exprime ou persuade, c'est de l'émotivisme.", "Les deux lectures sont possibles ; les textes de Rāzī sur « bon pour » et sur la rhétorique les évoquent respectivement.", true),
      o("L'énoncé est vrai ou faux selon la Loi.", "C'est le volontarisme, non la lecture subjectiviste."),
      o("L'énoncé est vrai de tous les hommes.", "La valeur est relative à la disposition de chacun."),
    ]),
    qcm("e32", 4, ["contre-exemples", "obligation"], "Quel type d'obligation Rāzī invoque-t-il dans sa réponse au malfaiteur qui profite de son injustice ?", [
      o("Une obligation morale intrinsèque, connue de la raison.", "Rāzī refuse cette idée."),
      o("Une obligation prudentielle : il lui importe de préserver sa vie et ses biens.", "S'il jugeait la faute bonne, il ne pourrait empêcher qu'on la commette contre lui.", true),
      o("Une obligation légale, fondée sur le consensus.", "La réponse n'invoque pas la Loi."),
      o("Une obligation divine, car Dieu se l'impose.", "Aucune obligation divine n'est en jeu ici."),
    ]),
    qcm("e33", 4, ["tournant", "maslaha"], "Pourquoi Hourani voit-il en al-Ghazālī un théoricien du commandement divin plutôt qu'un conséquentialiste normatif ?", [
      o("Parce qu'il ne définit pas la valeur par le bénéfice.", "Il la définit au contraire par le bénéfice et le dommage."),
      o("Parce qu'il subordonne le raisonnement par l'intérêt aux textes et ne l'admet que dans des circonstances exceptionnelles.", "Sa métaéthique est téléologique, mais sa normative reste liée au Coran, au ḥadīth et aux objectifs de la Loi.", true),
      o("Parce qu'il rejette tout rôle de la maṣlaḥa.", "Il l'admet sous conditions strictes."),
      o("Parce qu'il nie que Dieu commande.", "Il ne le nie pas."),
    ]),
    // Niveau 5
    qcm("e34", 5, ["trois-def", "regression"], "L'objection du « volontarisme déguisé » dit que l'agent n'accède aux conséquences de l'au-delà que par la Loi. Quelle réponse Shihadeh donne-t-il pour Rāzī ?", [
      o("Il admet l'objection : Rāzī est un volontariste.", "Il la reconnaît valable pour al-Ghazālī, non pour Rāzī."),
      o("Rāzī admet la maṣlaḥa comme preuve légale : les conséquences peuvent fonder à elles seules des décisions, sans texte.", "La Loi n'est donc pas l'unique source de normativité.", true),
      o("Rāzī nie que la Loi informe des conséquences.", "Il la tient pour source objective d'information sur l'au-delà."),
      o("Rāzī soutient que l'agent connaît l'au-delà par la raison.", "Ce n'est pas ce qu'il dit."),
    ]),
    qcm("e35", 5, ["altruisme", "contre-exemples"], "Pourquoi les réponses au malfaiteur et à l'aveugle ne sont-elles pas les mêmes ?", [
      o("Parce que le premier cas est religieux, le second laïque.", "Aucun des deux cas n'est traité ainsi."),
      o("Le malfaiteur est réfuté par la prudence individuelle ; l'aveugle par l'utilité sociale de l'incitation et la convention.", "Le premier a intérêt à juger l'injustice mauvaise ; le second illustre un jugement collectif devenu habitude.", true),
      o("Parce que Rāzī admet un devoir rationnel dans le second.", "Il n'admet aucun devoir rationnel intrinsèque."),
      o("Parce que le second cas ne se laisse pas expliquer.", "Il l'explique par la convention."),
    ]),
    qcm("e36", 5, ["contre-exemples", "statut"], "Parmi ces énoncés sur l'argument du poème blasphématoire, lequel est faux ?", [
      o("Rāzī invoque l'ordre social, les vertus comme remparts et la dignité des vertueux.", "Ce sont ses trois motifs."),
      o("Les motifs sont non déontologiques : la malveillance du blasphème n'a rien d'intrinsèque.", "Le poème est jugé mauvais pour ses conséquences."),
      o("Rāzī mobilise la prudence eschatologique pour expliquer le jugement du croyant.", "C'est faux : Shihadeh note qu'il ne l'aborde pas, malgré sa pertinence.", true),
      o("L'exemple contraste avec l'ashʿarisme classique, pour lequel le blasphème est mauvais parce que Dieu l'interdit.", "Telle est bien l'opposition."),
    ]),
  ],
};
