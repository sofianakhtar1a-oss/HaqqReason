import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const raziConventionPolitique: Chapitre = {
  id: "razi-convention-politique",
  titre: "Rāzī conventionnaliste : convention, ordre et pouvoir",
  resume:
    "Comment un agent qui ne vise que son propre bénéfice en vient à accepter des normes altruistes : la nécessité prudentielle, la convention puis son oubli, le processus en trois temps ; la nature sociale de l'homme dans les plaisirs du pouvoir (Dhamm ladhdhāt al-dunyā) ; la loi révélée comme dissuasion ; l'imamat, le contrat de fidélité et le mal moindre ; et la comparaison avec Fārābī, Ibn Sīnā et Ghazālī.",
  notions: [
    { id: "motivation", nom: "Le problème de la motivation dans un conséquentialisme égocentrique" },
    { id: "prudence", nom: "L'argument de la nécessité prudentielle et le transfert de l'aversion" },
    { id: "convention", nom: "La convention (iṣṭilāḥ) comme source des jugements de valeur communs" },
    { id: "oubli", nom: "L'oubli de la convention et la norme devenue évidence" },
    { id: "etapes", nom: "Le processus en trois temps et le contrat prudentiel" },
    { id: "pouvoir", nom: "Les plaisirs imaginatifs : l'argument du pouvoir et de la lutte" },
    { id: "dilemmes", nom: "Les dilemmes de la vie sociale : arguments par cas et dilemmes" },
    { id: "non-nuisance", nom: "La priorité d'éviter le mal sur atteindre le bien" },
    { id: "lecture", nom: "Pessimisme social sans désespoir : conseil et constat" },
    { id: "loi", nom: "La loi révélée comme dissuasion au service de l'ordre" },
    { id: "imamat", nom: "L'obligation rationnelle de nommer un imām" },
    { id: "moindre-mal", nom: "Le mal moindre et la comparaison des inconvénients" },
    { id: "debat-imamat", nom: "Le débat sur le fondement de l'imamat, la bayʿa et ses conditions" },
    { id: "imam-inferieur", nom: "L'imām moins excellent : les conditions sont des moyens" },
    { id: "comparaison", nom: "Rāzī, Fārābī, Ibn Sīnā et Ghazālī : trois origines du politique" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "motivation",
      titre: "Motivation dans un conséquentialisme égocentrique",
      blocs: [
        {
          b: "p",
          t: "Pour Rāzī, un acte est bon quand il conduit à un bénéfice prépondérant, mauvais quand il conduit à un dommage prépondérant (voir « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa »). Et l'agent, de son côté, n'est mû que par la connaissance ou la croyance qu'un acte lui sera bénéfique (voir « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action »). Ces deux thèses posent un problème que le théologien traite lui-même : comment des êtres qui ne visent que leur propre intérêt en viennent-ils à tenir pour bonnes des normes qui leur coûtent, comme rendre un dépôt, dire vrai ou secourir un inconnu ?",
        },
        {
          b: "p",
          t: "Ce chapitre suit sa réponse d'après Ayman Shihadeh, *The Teleological Ethics of Fakhr al-Dīn al-Rāzī* (Leyde, Brill, 2006), qui la dégage à la fin de son étude de l'éthique de l'action, puis la prolonge dans le commentaire du *Dhamm ladhdhāt al-dunyā* et dans une esquisse de théorie politique. La réponse tient en un mot, la **convention**, et ouvre sur une question d'ordre : comment une société tient-elle ? Les mots arabes sont donnés en transcription et expliqués au fil du texte.",
        },
        { b: "h", t: "Deux sens de « égoïsme », et l'étiquette de Shihadeh" },
        {
          b: "def",
          titre: "Égoïsme psychologique",
          t: "Thèse **descriptive** : tout agent n'agit que pour obtenir un plaisir ou éviter une douleur pour lui-même ; même quand il aide autrui, c'est parce que cette aide lui profite d'une manière ou d'une autre. À distinguer de l'**égoïsme éthique**, thèse **normative** : chacun *doit* poursuivre son propre intérêt. La première décrit les motifs, la seconde prescrit une conduite.",
        },
        {
          b: "p",
          t: "Rāzī tient la première thèse. Il l'écrit presque en toutes lettres dans son épître sur le blâme des plaisirs : l'agent humain ne cherche à procurer un bénéfice aux autres qu'à la condition que cela lui en apporte un à lui (*Dhamm ladhdhāt al-dunyā*, p. 17 de l'édition). Mais cela ne revient pas à recommander l'égoïsme : il s'agit d'expliquer pourquoi l'on agit, non de dire ce qu'on doit faire.",
        },
        {
          b: "def",
          titre: "Conséquentialisme égocentrique",
          t: "L'étiquette de Shihadeh (qui parle aussi, plus familièrement, d'« utilitarisme rudimentaire ») pour désigner ce couple : les actes et les normes se jugent à leurs conséquences, mais le *moteur* de l'agent est toujours son propre bénéfice. L'étiquette est descriptive. Elle ne veut pas dire que Rāzī fait de la maximisation du bien général le but de la morale : elle dit comment il explique l'apparition, l'acceptation et la durée des normes, par l'intérêt des individus et celui de la société.",
        },
        {
          b: "piege",
          t: "Ne confonds pas ce conséquentialisme avec l'utilitarisme classique de Bentham ou de Mill, dont le critère est la somme du bien de tous et dont l'agent est censé le viser. Chez Rāzī, la fin de l'agent reste son bien, et c'est un fait de psychologie qui fait que la société s'en trouve bien. Pour l'utilitarisme proprement dit, voir « Déontologie et conséquentialisme ».",
        },
        { b: "h", t: "Le problème" },
        {
          b: "p",
          t: "Les normes sociales ordinaires sont **altruistes** au moins en apparence : elles demandent de ne pas nuire à autrui, de tenir sa parole, de secourir. Pour qu'une société dure, il faut qu'elles soient acceptées par la plupart, sinon par tous. Mais celui qui ne vise que son intérêt n'a rien à gagner, sur le moment, à une norme qui le bride, et peut même y perdre. Pourquoi l'accepterait-il ?",
        },
        {
          b: "ex",
          titre: "Le marchand qui préférerait mentir",
          t: [
            "Un marchand sait qu'il vendrait mieux en mentant sur l'origine de sa marchandise. S'il ne cherche que son bénéfice immédiat, la norme « on ne ment pas sur ce qu'on vend » le contrarie. Pourtant il la tient, lui aussi, pour une bonne norme, et il reproche à ses fournisseurs de la violer.",
            "Rāzī demande ce qui rend ce jugement raisonnable de son point de vue : non pas un sens inné du devoir, mais le calcul de ce que lui coûterait un monde où tout le monde mentirait. La réponse complète vient dans la section suivante.",
          ],
        },
        { b: "h", t: "Pourquoi la solution altruiste est écartée : l'argument du besoin" },
        {
          b: "p",
          t: "Les muʿtazilites admettaient, à côté du motif de **besoin** (*dāʿiyat al-ḥāja*, chercher son propre bien), un motif de **bienfaisance** (*dāʿiyat al-iḥsān*, chercher le bien d'autrui sans arrière-pensée), qui découle de la sagesse de l'agent. Rāzī ne reconnaît que le premier. Son argument, dans les *Maṭālib* (III, 70), est le suivant.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dans le monde observable (*al-shāhid*), tous les motifs qu'on constate sont des motifs de besoin : l'agent y trouve son compte.",
            "On n'a jamais établi qu'il existe dans l'observable un motif de pure bienfaisance, indépendant de tout besoin.",
            "Donc ce prétendu motif n'est pas prouvé ; et l'on ne peut le supposer ailleurs, notamment chez Dieu, par une analogie de l'observable à l'inobservable (*al-ghāʾib*).",
          ],
        },
        {
          b: "rem",
          titre: "Un argument par l'absence de preuve",
          t: "C'est un argument qui met la charge de la preuve sur l'adversaire : celui qui affirme un motif de pure bienfaisance doit en exhiber un cas. Les muʿtazilites répondent qu'ils en exhibent plusieurs (celui qui rend un dépôt à contrecœur, celui qui sauve un inconnu) ; Rāzī répond que chacun de ces cas s'explique autrement, ce qui est précisément l'objet de la suite. Ce qu'il en tire pour Dieu est dans « Rāzī contre le réalisme muʿtazilite et éthique divine ».",
        },
        { b: "h", t: "Le cas limite : sympathie et pitié" },
        {
          b: "p",
          t: "Reste le cas d'un homme qui n'a jamais reçu d'éducation morale et rencontre un aveugle mourant dans le désert. Rāzī écrit, dans la *Nihāya* (f. 200a), que s'il secourt, c'est que la souffrance de l'autre produit en lui, par une **sympathie générique** (celle qu'on éprouve pour un être de même nature), une douleur qu'il veut faire cesser. Sans cette douleur, il n'aurait aucun motif de préférer l'effort du sauvetage à l'abstention : sauver est pénible, ce qui dissuade. Cette explication est celle des ashʿarites classiques ; elle est elle-même égocentrique, puisque l'agent se soulage. Ses développements (la pitié du père, du maître, du généreux) sont dans « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa ». Ce chapitre-ci traite de l'homme qui *a* reçu une éducation morale : il s'agit de savoir d'où viennent les normes qu'il a reçues.",
        },
        {
          b: "retenir",
          t: [
            "L'**égoïsme psychologique** (description des motifs) n'est pas l'**égoïsme éthique** (prescription) : Rāzī soutient le premier.",
            "« Conséquentialisme égocentrique » : normes jugées à leurs conséquences, agent mû par son seul bénéfice.",
            "Difficulté : pourquoi accepter des normes altruistes qui brident l'intérêt immédiat ?",
            "Rāzī refuse le motif de pure bienfaisance : dans l'observable, on ne constate que des motifs de besoin ; même la sympathie est un soulagement de soi.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "convention",
      titre: "Convention et oubli de la convention",
      blocs: [
        {
          b: "p",
          t: "Si l'agent n'agit que pour lui, l'acceptation d'une norme altruiste ne peut venir que d'un calcul : il se convainc que c'est son intérêt bien compris. Rāzī montre ce calcul dans deux textes, puis explique pourquoi l'agent ne s'en souvient plus.",
        },
        { b: "h", t: "Le vocabulaire de la convention" },
        {
          b: "def",
          titre: "Convention (iṣṭilāḥ)",
          t: "Accord par lequel des personnes conviennent de tenir une chose pour telle. Rāzī dispose d'une famille de mots : *iṣṭalaḥa* (convenir, s'accorder), *iṣṭilāḥ* (la convention elle-même), *tawāḍaʿa* (se mettre d'accord, consentir), *ajmaʿa* et *ijmāʿ* (tomber d'accord, consensus). Ils disent que les normes morales communes résultent d'un accord social, non de la perception d'une qualité réelle des actes.",
        },
        {
          b: "rem",
          t: "Ces mots ont d'autres emplois. *Iṣṭilāḥ* sert aussi, en théorie du langage, à nommer l'accord qui fixe le sens des mots ; *ijmāʿ* désigne en droit le consensus des savants de la communauté, source du droit. Chez Rāzī, ici, le sens est plus large : un accord diffus de toute une société, que personne n'a signé.",
        },
        { b: "h", t: "L'argument de la nécessité prudentielle" },
        {
          b: "p",
          t: "L'idée centrale est que presque tout individu, y compris le malfaiteur, sait que l'anarchie ne sert l'intérêt de personne, ni le sien ni celui des autres. Il en résulte que la préservation de l'ordre social est dans son intérêt : elle est **nécessaire du point de vue de la prudence**. Or l'ordre exige une acceptation générale des normes, et nier une norme revient à saper son acceptation générale. L'argument se reconstruit ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'anarchie nuit à chacun, y compris à celui qui voudrait en profiter.",
            "L'ordre social exige que les normes (ne pas nuire, tenir sa parole, secourir) soient universellement acceptées.",
            "Nier une norme ruine son acceptation générale.",
            "Donc chacun, par intérêt bien compris, doit tenir les normes pour valides et les accepter, lui-même compris.",
            "Le fait même de juger moralement (« la faute est mauvaise ») est donc un acte bon par ses conséquences : il maintient l'ordre dont chacun profite.",
          ],
        },
        {
          b: "p",
          t: "Ce « doit » est un *wājib* prudentiel, le seul que reconnaisse Rāzī pour l'homme avant la loi révélée : il se définit par le dommage qu'on s'épargne, non par un commandement ni par une valeur intrinsèque (la théorie est dans « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa »).",
        },
        { b: "h", t: "Le texte de la Nihāya : le transfert de l'aversion" },
        {
          b: "p",
          t: "Dans la *Nihāyat al-ʿuqūl* (f. 199a), Rāzī répond à l'objection muʿtazilite selon laquelle le malfaiteur sait que la faute est mauvaise alors qu'elle lui profite. Il suppose que le malfaiteur *déclare* (*aftā*) la faute bonne. Alors, observe-t-il, quelqu'un d'autre lui fera bientôt du tort. Or il déteste par disposition naturelle (*fiṭra*) le tort qu'il attend, et ce qui mène à un objet haï est haï à son tour. La faute sera donc haïe du malfaiteur lui-même, et il en va de même pour toutes les normes communément admises.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r"],
          conclusion: "p → r",
          legende: "$p$ : j'admets la faute comme bonne ; $q$ : d'autres me feront du tort ; $r$ : j'en arrive à ce que je déteste par nature. La conclusion est valide (transitivité de l'implication). Rāzī y ajoute un principe : *ce qui mène à un objet détesté est détesté*. Il en tire que le fait d'admettre la faute est lui-même détesté, donc que l'agent la juge mauvaise. Ce principe de transfert de l'aversion est la prémisse que l'adversaire peut contester.",
        },
        { b: "h", t: "Le texte des Maṭālib : sécurité et bienfaisance" },
        {
          b: "p",
          t: "Les *Maṭālib* (III, 349) donnent le même raisonnement en termes de sécurité. Le malfaiteur sait que s'il tenait la faute pour bonne, il admettrait que d'autres puissent lui nuire : il n'aurait plus de sûreté pour sa personne, ses biens, sa famille. Il juge donc la faute mauvaise, comme le mensonge. Quant au jugement qui tient pour bonnes la bienfaisance et l'aide aux pauvres, il est bon lui aussi, parce qu'il ouvre des portes de bien : la norme profite à celui qui la respecte quand c'est lui qui, un jour, aurait besoin d'aide.",
        },
        {
          b: "rem",
          titre: "Deux normes, deux calculs",
          t: "Les normes négatives (ne pas nuire, ne pas mentir) protègent d'un mal qu'on craint ; les normes positives (aider) assurent un bien qu'on espère. Cette différence reparaît plus bas dans la priorité accordée à l'évitement du mal (voir la section « Un monde hostile : dilemmes et issue »).",
        },
        { b: "h", t: "L'oubli de la convention" },
        {
          b: "p",
          t: "Reste un fait que ce calcul semble contredire : celui qui rend un dépôt n'a pas l'impression de calculer. Il sent que c'est *bien*. Rāzī le sait et l'explique par l'**oubli** de la convention.",
        },
        {
          b: "def",
          titre: "Oubli de la convention",
          t: "Après l'accord, sa conventionalité s'oublie. Chaque agent grandit en acceptant ce consensus (*ijmāʿ*), s'y habitue (*ʿāda*, l'habitude) et n'entend jamais rien de contraire. La norme finit par faire à ses yeux l'effet d'une **proposition a priori** (*qaḍiyya awwaliyya*), c'est-à-dire d'une vérité évidente par elle-même qu'on n'a pas besoin de justifier (*Nihāya*, f. 200a).",
        },
        {
          b: "ex",
          titre: "Une règle qu'on ne se rappelle pas avoir apprise",
          t: "Personne ne se souvient d'avoir « décidé » que l'on s'habille pour sortir ou que l'on ne reprend pas ce qu'on a donné. Ces règles semblent faire partie de l'ordre des choses, et l'idée qu'elles aient pu être autres nous surprend. L'analogie n'est pas de Rāzī : elle sert à comprendre le mécanisme qu'il décrit, où l'habitude et l'absence de contre-exemple font passer pour évident ce qui a été convenu.",
        },
        {
          b: "p",
          t: "Chacun accepte ainsi, par exemple, que l'injustice (*ẓulm*) est universellement mauvaise, qu'il la subisse ou l'inflige, et il retient de ce fait son penchant naturel à poursuivre sans limite son intérêt. L'objectivité apparente du bien et du mal est le fruit d'une convention d'utilité commune oubliée comme telle.",
        },
        {
          b: "piege",
          t: "L'oubli de la convention n'est pas un **soupçon** qui disqualifie les normes. Pour Rāzī, « bon » veut dire « qui conduit à un bénéfice prépondérant » ; les normes oubliées restent donc bonnes au sens exact du mot, puisqu'elles servent effectivement. Ce que l'oubli explique, c'est pourquoi elles *semblent* des évidences premières, et non qu'elles soient fausses. On peut le rapprocher d'une explication « généalogique », qui rend compte d'une croyance par son origine, à ceci près qu'ici l'on n'en conclut pas qu'elle est sans valeur.",
        },
        {
          b: "rem",
          titre: "Le lien avec la logique des prémisses",
          t: "La tradition logique distingue les prémisses premières ou évidentes (*awwaliyyāt*) des prémisses simplement admises, bien connues (*mashhūrāt*), qui tirent leur force de l'accord de tous ou de la plupart ; la théorie de ces prémisses est dans « Les cinq arts » (logique arabe classique) et son origine grecque dans « La dialectique d'Aristote : endoxe, problème, instruments ». Rāzī range les jugements moraux dans la seconde classe, et l'oubli de la convention est précisément ce qui fait prendre pour une première ce qui est seulement admise. L'examen de l'objection muʿtazilite, selon laquelle ces évidences sont bien premières, est dans « Rāzī contre le réalisme muʿtazilite et éthique divine ».",
        },
        {
          b: "histoire",
          titre: "Des antécédents ashʿarites et ghazaliens",
          t: "Que beaucoup de normes ne soient que des conventions sociales habituelles, les ashʿarites classiques le tenaient déjà, et al-Ghazālī (m. 505/1111) aussi (voir « Ḥusn et qubḥ : définitions et trois sens »). L'apport de Rāzī est de donner de ce processus un compte rendu, rudimentaire mais explicite : qui consent, pourquoi, et comment la convention passe pour une vérité.",
        },
        {
          b: "retenir",
          t: [
            "Convention : iṣṭilāḥ, tawāḍaʿa, ijmāʿ ; l'accord est diffus, non signé.",
            "Nécessité prudentielle : l'anarchie nuit à chacun, l'ordre exige l'acceptation générale des normes, nier une norme la ruine : chacun les accepte.",
            "Transfert de l'aversion : ce qui mène à un objet haï est haï ; admettre la faute mène à subir la faute.",
            "Oubli : l'habitude et l'absence de contre-exemple font passer la convention pour une évidence première.",
            "L'oubli explique l'apparence d'objectivité sans disqualifier les normes.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "etapes",
      titre: "Trois étapes du processus socio-psychologique",
      blocs: [
        {
          b: "p",
          t: "Rāzī ne se contente pas de dire que les normes sont conventionnelles : il en décrit la genèse. Shihadeh la résume en trois temps, qu'on peut lire comme une frise.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Crainte et prudence", t: "L'individu comprend, par peur de la violence d'autrui et par prudence, qu'il lui faut un ensemble de normes et de devoirs largement acceptés pour que sa vie, ses biens et sa famille soient en sûreté." },
            { titre: "2. Convention", t: "Les gens consentent à ces normes : ils se mettent d'accord (*iṣṭalaḥū*, *tawāḍaʿū*, *ajmaʿū*) pour tenir telle conduite pour bonne et telle autre pour mauvaise." },
            { titre: "3. Habituation et objectivation", t: "À force d'habitude, la convention s'oublie, et les normes passent pour des vérités objectives, comme des propositions évidentes (*awwaliyyāt*)." },
          ],
        },
        { b: "h", t: "Ce que le Dhamm établit, et ce qu'on reconstruit" },
        {
          b: "p",
          t: "Shihadeh fait une réserve de méthode. L'épître *Dhamm ladhdhāt al-dunyā* (la section sur les plaisirs du pouvoir, étudiée plus bas) ne livre qu'une vue de la nature sociale de l'homme à son niveau le plus élémentaire, avec des indications pour une théorie sociopolitique : elle n'est pas cette théorie. Si elle n'avait pour but qu'une théorie complète de la motivation sociale, on jugerait grossière sa conclusion, selon laquelle l'engagement social de l'agent repose entièrement sur un calcul de son intérêt immédiat. Mais l'argument qui montre que des individus peuvent coopérer pour une cause impersonnelle par pur intérêt personnel peut fonder un utilitarisme plus fin. D'où l'esquisse qui suit, tirée des œuvres de kalām, et que Shihadeh présente comme une reconstruction. Ann K. S. Lambton (*State and Government in Medieval Islam*) examine les vues politiques de Rāzī dans le *Jāmiʿ al-ʿulūm* et les relie à leur contexte.",
        },
        { b: "h", t: "L'argument contractualiste prudentiel" },
        {
          b: "liste",
          num: true,
          items: [
            "À l'état primaire (décrit dans le *Dhamm*), chacun poursuit sans limite son intérêt, et chacun est menacé par tous : sa vie, sa liberté, son bien-être, sa propriété, ses intérêts sont exposés au risque d'être sapés par les autres.",
            "La raison juge que cette insécurité est pire que la limitation de ses propres gains : même l'occasion de gagner aux dépens des autres ne la compense pas. Rāzī tient la raison pour plus encline à la prudence qu'à la quête du plaisir.",
            "Donc tous consentent à un ensemble de normes qui borne leur liberté et définit le cadre de la sécurité de chacun : c'est la convention normative.",
            "Pour que cet ordre dure, tous ou la plupart, y compris soi-même, doivent y adhérer.",
          ],
        },
        {
          b: "p",
          t: "C'est un **contrat social** au sens large : un accord rationnel de personnes qui ne se font pas confiance, entre l'état sans règle et l'état réglé. Le raisonnement ressemble à celui de Hobbes (*Léviathan*, 1651), et Shihadeh qualifie de « hobbesienne » la politique de Rāzī. Le rapprochement est le sien, non celui de Rāzī, qui ne connaissait évidemment pas Hobbes ; on le reprend plus bas avec ses limites (section « Comparaison avec Fārābī, Ibn Sīnā et Ghazālī »).",
        },
        {
          b: "rem",
          titre: "La convention ne suffit pas",
          t: "Une convention morale, toute seule, n'instaure pas l'ordre : il y aura toujours des fauteurs de trouble, et des puissants tentés d'abuser. L'institution et le maintien de l'ordre exigent un **code légal**, fondé sur la convention morale, et un **pouvoir souverain reconnu** qui l'impose. Les deux sections suivantes de ce chapitre portent sur ces deux piliers : la loi révélée, puis l'imām.",
        },
        {
          b: "retenir",
          t: [
            "Trois temps : crainte et prudence, convention, habituation qui rend la norme objective.",
            "Le *Dhamm* n'est pas une théorie politique : il donne la psychologie sociale pessimiste, que les œuvres de kalām complètent par une théorie du contrat.",
            "Contrat prudentiel : l'insécurité de l'état primaire pousse chacun à consentir à des normes qui limitent ses gains.",
            "Convention seule insuffisante : il faut un code légal et un souverain.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "pouvoir",
      titre: "Plaisirs imaginatifs : pouvoir et rang",
      blocs: [
        {
          b: "p",
          t: "Le *Dhamm ladhdhāt al-dunyā* (« Blâme des plaisirs de ce monde ») est une courte épître tardive de Rāzī dont la structure est ternaire : les plaisirs sensoriels, les plaisirs imaginatifs, les plaisirs intellectuels. Le premier et le dernier sont traités dans « Rāzī : plaisir, douleur et pessimisme » ; la seconde section, qui touche à la vie sociale, est étudiée ici parce qu'elle donne la psychologie sur laquelle repose tout ce qui précède.",
        },
        {
          b: "def",
          titre: "Plaisirs imaginatifs",
          t: "Dans la seconde section du *Dhamm*, les plaisirs qu'on tire du **pouvoir** et du **rang** (*riʾāsa wa-jāh* : commandement et prestige). Ils s'opposent aux plaisirs sensoriels (nourriture, boisson, sexualité) et supposent l'imagination, parce que leur objet est une position aux yeux des autres. C'est un traitement moral de l'expérience subjective, non une théorie politique complète.",
        },
        {
          b: "p",
          t: "Rāzī y veut montrer deux choses : que les plaisirs du pouvoir et du rang ne s'accompagnent que de difficultés et de douleurs, et qu'ils sont en eux-mêmes vils. Il avance vingt arguments, dont le premier est le plus instructif ; on suit ici les principaux.",
        },
        { b: "h", t: "L'argument du pouvoir" },
        {
          b: "p",
          t: "Il se lit dans le *Dhamm* (p. 16-17) et se retrouve dans le *Kitāb al-nafs wa-l-rūḥ* (p. 143) et le *Tafsīr* (XVIII, 220).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Chacun désire dominer les autres : dominer est une perfection, et les perfections sont désirées pour elles-mêmes.",
            "Être dominé est une imperfection, et les imperfections sont haïes en elles-mêmes.",
            "Donc la nature (*ṭabʿ*) de chacun le porte à régner et à empêcher les autres de régner sur lui.",
            "Pour un individu donné qui vise le pouvoir, un seul en est partisan : lui-même ; tous les autres cherchent à le saper.",
            "Donc les adversaires de ce pouvoir sont infiniment plus nombreux que ses partisans.",
          ],
        },
        {
          b: "p",
          t: "Ce principe est le socle de l'égoïsme psychologique de Rāzī. De plus, chaque personne a ses propres traits (*khulq*) et ses propres dispositions (*ṭabʿ*) : ce qui est bon pour l'une est mauvais pour l'autre, ce qui nourrit l'inimitié et la discorde. L'homme est ainsi pris dans une lutte incessante qu'on peut dire **de l'un contre tous, et de tous contre un**.",
        },
        { b: "h", t: "L'objection des alliés et la réponse" },
        {
          b: "p",
          t: "L'argument ignore les alliances. On observe des gens qui soutiennent un chef au péril de leur vie et de leur fortune, sans rien en attendre. C'est la même objection empirique que les réalistes muʿtazilites opposent à l'égoïsme psychologique (voir la première section). Rāzī répond que cela n'a lieu qu'à deux conditions.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'allié n'espère pas le rang", t: "Celui qui aide le chef n'attend pas de s'élever lui-même à ce rang : il sait que la place est prise ou hors de portée." },
            { titre: "L'aide est un moyen", t: "Il se sert de cette aide pour obtenir un bénéfice qui lui serait autrement inaccessible. Dès qu'un allié juge opportun de se retourner pour prendre le pouvoir, il le fait sans délai." },
          ],
        },
        {
          b: "p",
          t: "Le dévouement apparent est donc un échange. L'objection n'est pas réfutée, mais ramenée au cas général du motif de besoin : une loyauté dont on peut prévoir qu'elle cessera dès que l'intérêt change n'est pas une preuve d'altruisme.",
        },
        { b: "h", t: "Plus on domine, plus on s'expose" },
        {
          b: "p",
          t: "Corollaire : plus un individu s'efforce de dominer, plus grand est le risque de préjudice pour lui. Plus une chose est agréable, plus fort est le désir de l'obtenir et d'écarter les obstacles ; or les autres chefs en sont l'obstacle principal, donc le désir de les éliminer est le plus fort des désirs. Celui qui aspire à régner invite les gens à le tuer et augmente leur intérêt à le détruire (*Dhamm*, p. 20).",
        },
        { b: "h", t: "Supérieur, égal ou inférieur : un argument par cas" },
        {
          b: "p",
          t: "Pour tout attribut, chacun est supérieur, égal ou inférieur aux autres. Le raisonnement épuise ces trois cas et trouve la souffrance dans chacun.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Supérieur", t: "On suscite l'envie, qui cherche à affaiblir l'attribut : le détruire s'il est destructible (le pouvoir), l'obscurcir s'il ne l'est pas (la science)." },
            { titre: "Égal", t: "Même résultat, car l'unicité (*waḥdāniyya*, *tafarrud*) est une perfection et le partage une imperfection : chacun voudrait être seul." },
            { titre: "Inférieur", t: "On échappe à l'hostilité active, mais on subit le mépris, comme toute chose vile." },
          ],
        },
        {
          b: "argument",
          premisses: ["p ∨ q ∨ r", "p → s", "q → s", "r → s"],
          conclusion: "s",
          legende: "$p$ : je suis supérieur aux autres pour cet attribut ; $q$ : je leur suis égal ; $r$ : je leur suis inférieur ; $s$ : j'en souffre. L'argument est valide : c'est un raisonnement par cas, et il vaut ce que valent ses prémisses. La disjonction est exhaustive ; les trois conditionnelles sont les trois analyses ci-dessus, dont la plus discutable est la deuxième (que l'égalité suscite l'hostilité).",
        },
        {
          b: "p",
          t: "Rāzī étend le principe : les médecins disent que, quand un organe devient faible, les organes plus forts lui envoient leurs déchets. La domination des forts sur les faibles est, dit-il, l'une des conséquences nécessaires de l'être (*min lawāzim al-wujūd*). La vie corporelle n'est donc jamais séparée de la douleur, du chagrin et du désespoir amoureux.",
        },
        { b: "h", t: "Insatiabilité" },
        {
          b: "liste",
          num: true,
          items: [
            "Le plaisir naît du changement d'état, non de l'état une fois installé.",
            "L'état acquis ne plaît donc plus ; plus on goûte aux plaisirs du pouvoir, plus le désir croît.",
            "Donc ce désir ne peut jamais être comblé, même en « possédant les trésors des cieux et de la terre » (*Dhamm*, p. 18-19 et 23).",
          ],
        },
        {
          b: "rem",
          titre: "Un thème qu'on appelle aujourd'hui adaptation hédonique",
          t: "Le rapprochement est de nous, pas de Rāzī : l'idée que le plaisir tient au changement et s'émousse avec la possession est familière à la psychologie moderne. Il aide à voir que l'argument est psychologique et non théologique : il repose sur une observation de la manière dont on désire.",
        },
        {
          b: "p",
          t: "Conclusion de Rāzī : la lutte incessante garantit aux deux camps, dirigeant et dirigé, oppresseur et opprimé, douleurs et préjudices. Ni le fort ni le faible n'y échappent. L'existence sociale est un combat impitoyable pour prévaloir, éviter le mal et survivre, et plus il est intense, plus grands sont les risques de mort et de violence.",
        },
        {
          b: "retenir",
          t: [
            "Les plaisirs imaginatifs (pouvoir, rang) sont l'objet de la seconde section du *Dhamm* : vingt arguments, dont le premier est le plus instructif.",
            "Argument du pouvoir : chacun désire dominer et refuse d'être dominé ; un chef n'a donc qu'un partisan, lui-même, face à tous les autres.",
            "Objection des alliés : leur aide est un moyen de leur propre intérêt, et elle cesse quand l'intérêt change.",
            "Supérieur, égal ou inférieur : dans les trois cas, hostilité, envie ou mépris.",
            "Le désir de pouvoir est insatiable ; la lutte garantit la douleur à tous.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "monde",
      titre: "Un monde hostile : dilemmes et issue",
      blocs: [
        {
          b: "p",
          t: "Après avoir décrit la compétition, Rāzī cherche la nature dont elle procède, puis les dilemmes où elle jette le chef et l'individu, et enfin ce qu'on peut en tirer en pratique. Cette section suit la fin de la deuxième section du *Dhamm* et les passages parallèles du *Tafsīr*.",
        },
        { b: "h", t: "L'argument du réflexe de défense" },
        {
          b: "p",
          t: "Dans son commentaire du salut coranique « Paix sur vous » (*al-salāmu ʿalaykum*), Rāzī écrit que ce monde est un terreau de maux, de calamités et de terreurs. Les savants du caractère (*akhlāq*) divergent sur la question de savoir si l'origine de la nature de l'animal est le bien ou le mal. Certains répondent que c'est le mal, et que tous les hommes semblent d'accord. Sa preuve :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Quand un homme voit un inconnu courir vers lui, sa nature l'incite à se défendre et à se préparer à le repousser ; les animaux fuient et se gardent de même.",
            "Si sa disposition primordiale (*fiṭra*) tenait l'autre pour bon, elle l'inciterait à rester où il est, car cette disposition porte vers le bien.",
            "Donc la disposition primordiale tient l'autre pour dangereux.",
            "Donc l'état originel de l'animal, humain compris, est source de mal.",
          ],
        },
        {
          b: "rem",
          t: "Le raisonnement est une inférence à partir d'un comportement : la préparation à repousser est interprétée comme le signe d'un jugement de dangerosité. Un contradicteur pourrait y voir seulement de la prudence face à l'inconnu, qui ne dit rien de la nature de l'autre. Rāzī lit le réflexe comme un témoignage que la nature elle-même juge l'autre menaçant.",
        },
        { b: "h", t: "Éviter le mal passe avant atteindre le bien" },
        {
          b: "p",
          t: "De là Rāzī tire un principe de priorité : éviter le mal est plus important (*ahamm*) qu'atteindre le bien. Trois raisons.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Conservation de l'état originel", t: "Éviter le mal préserve ce qu'on a, ce qui importe plus que d'ajouter." },
            { titre: "Faisabilité", t: "Offrir le bien à tous n'est pas en notre pouvoir, mais ne nuire à personne l'est : la première est une action, la seconde une abstention." },
            { titre: "Asymétrie des conséquences", t: "Si le mal n'est pas évité, on souffre ; si le bien n'est pas atteint, on reste dans le bien-être originel." },
          ],
        },
        {
          b: "p",
          t: "C'est une priorité de la **non-nuisance** sur la **bienfaisance**. Elle rejoint une distinction de la logique des normes entre ce qu'il est interdit de faire et ce qu'on doit faire : on peut toujours s'abstenir de nuire, mais on ne peut pas toujours faire du bien (voir « Obligation, permission, interdiction » et « Les cinq qualifications », logique déontique). Rāzī en conclut que ce qui compte avant tout, quand on rencontre un homme, c'est de lui faire savoir qu'on est en paix et qu'il n'a rien à craindre.",
        },
        { b: "h", t: "Le salut comme convention de réassurance" },
        {
          b: "p",
          t: "C'est pourquoi il a été établi par convention (*iṣṭilāḥ*) que celui qui arrive doit saluer le premier : « Paix sur vous » (*Tafsīr*, XVI, 182-183). Le salut est un dispositif conventionnel de réassurance mutuelle dans un monde où l'inconnu est présumé dangereux. C'est un exemple concret d'une norme née de la crainte et de la prudence, comme celles que décrit la section précédente.",
        },
        { b: "h", t: "Les dilemmes du chef" },
        {
          b: "p",
          t: "Rāzī semble conclure du *Dhamm* que le bon gouvernement est pratiquement impossible et que l'activité politique cause un grand préjudice aux sujets comme à ceux qui l'exercent. Le dirigeant se trouve souvent devant des options également mauvaises. Exemple : envers ses proches associés, il peut être humble et bienveillant, ou despotique et brutal. Dans le premier cas, il affaiblit son pouvoir ; dans le second, il pousse les autres à le tuer ou à le renverser. Dans les deux cas il vit dans une peur constante.",
        },
        {
          b: "argument",
          premisses: ["p ∨ q", "p → r", "q → s"],
          conclusion: "r ∨ s",
          legende: "$p$ : le chef est bienveillant ; $q$ : il est brutal ; $r$ : son pouvoir s'affaiblit ; $s$ : on cherche à le tuer ou à le renverser. C'est un **dilemme constructif** : valide. De $r ∨ s$ on passe à la peur constante. Rāzī écarte l'issue du juste milieu (*tawassuṭ*), car la nature de ce milieu est inconnue.",
        },
        {
          b: "p",
          t: "Autres dilemmes : un règne juste suppose la nomination de personnes qualifiées aux postes de pouvoir, idéal qui n'a jamais été réalisé ou presque ; un règne injuste attire l'hostilité et la condamnation de tous les hommes sensés et pieux ; la répartition juste et satisfaisante de la richesse est un dilemme insoluble (*Dhamm*, p. 24-25 et 29-30).",
        },
        { b: "h", t: "Dilemme de l'isolement et dilemme de la famille" },
        {
          b: "p",
          t: "On pourrait en conclure qu'il vaut mieux réduire sa vie sociale et politique, ou la quitter (*ʿuzla*, retraite). Mais l'homme est « politique par nature » (*madanī bi-l-ṭabʿ*), formule de la tradition aristotélicienne : il a besoin de la vie en cité pour avoir ses attributs humains. Qui vivrait en reclus dans le désert, loin des bénéfices matériels, moraux et intellectuels de la ville, perdrait ces attributs et sombrerait dans la bestialité. On souffre donc, qu'on s'implique ou non.",
        },
        {
          b: "argument",
          premisses: ["p ∨ q", "p → r", "q → r"],
          conclusion: "r",
          legende: "$p$ : l'homme s'implique dans la vie sociale ; $q$ : il s'isole ; $r$ : il subit de grands dommages. Argument valide, de même forme que le raisonnement par cas de la section précédente. Tout repose sur l'exhaustivité de la disjonction et sur la vérité des deux conditionnelles : l'alternative est entre deux souffrances.",
        },
        {
          b: "p",
          t: "Même schéma pour la famille (*Dhamm*, p. 27). Avec épouse et enfants : gestion des affaires, subsistance, membres malveillants. Sans eux : tout faire soi-même, ou dépendre d'étrangers, autre sorte de dommage. L'homme souffre s'il agit et s'il s'abstient (il reste alors *muʿaṭṭal*, inactif). Il reste, note Rāzī, un fait déroutant : malgré cette souffrance inévitable, chaque animal craint extrêmement la mort et cherche à la différer. Il constate le fait sans en tirer de réfutation du pessimisme.",
        },
        { b: "h", t: "Deux lectures du texte : un conseil et un constat" },
        {
          b: "p",
          t: "Cette section du *Dhamm* rejoint les « thérapies contemplatives pour le désir de rang » du *Kitāb al-nafs wa-l-rūḥ* (p. 141 et suivantes), qui visent à réduire le désir de statut. Elle fait deux choses.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un conseil pratique", t: "Le sage ne devrait pas rechercher le commandement : l'ambition politique est hautement nuisible, et il vaut mieux la minimiser, voire l'abandonner." },
            { titre: "Un constat radical", t: "Il n'y a pas d'issue : « l'homme ne sera jamais libre de chagrin ». Même renoncer est nuisible. Il faut contempler la condition sociale de l'homme jusqu'à en voir le désespoir et se sentir étranger (*ghurba*)." },
          ],
        },
        { b: "h", t: "La fin du Dhamm : un texte sincère, mais pas un désespoir" },
        {
          b: "p",
          t: "La suite de l'épître (le plaisir intellectuel, section 3) et sa conclusion sont traitées dans « Rāzī : plaisir, douleur et pessimisme » ; on ne retient ici que le statut du texte. La conclusion du *Dhamm* (p. 42-43) dit que les plaisirs sensoriels sont vils, les imaginatifs abjects et les intellectuels hors d'atteinte, et souhaite que l'on soit resté dans la non-existence primordiale. L'épître cite un poème, que la tradition prête à Rāzī, dont le premier vers joue, d'après Shihadeh, sur le mot « terme » (*nihāya*) qui ouvre les titres de la *Nihāyat al-ʿuqūl* de Rāzī et de la *Nihāyat al-aqdām* d'al-Shahrastānī (m. 548/1153), et dont le sens général est que tout ce qu'on a retiré d'une vie de recherche n'est que collecte de citations et de dits (*qīl wa-qāl*). Un quatrain persan qu'on lui attribue, où il parle de ses « soixante-douze ans », est suspect : Rāzī est mort à soixante-deux ans.",
        },
        {
          b: "p",
          t: "Shihadeh juge ce texte l'énoncé le plus explicitement pessimiste de Rāzī, l'un des plus extrêmes de la prose arabe médiévale, sincère, écrit dans l'un de ses derniers ouvrages et très cité. Mais ce pessimisme est celui du monde sensible, non un désespoir : Rāzī a trouvé refuge dans la discipline spirituelle et la guidance du Coran, et ce que le *Dhamm* exprime est un sentiment d'aliénation totale (*waḥsha*, étrangeté) dans ce monde. Le scepticisme qu'on y rencontre est traité dans « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » (Théorie de la connaissance).",
        },
        {
          b: "retenir",
          t: [
            "La nature de l'animal serait source de mal : le réflexe de défense devant l'inconnu en est la preuve.",
            "Éviter le mal prime sur atteindre le bien : conservation de l'état originel, faisabilité, asymétrie des conséquences.",
            "Le salut est une convention de réassurance mutuelle.",
            "Dilemmes du chef (doux ou brutal), de l'isolement (impliqué ou reclus), de la famille : la souffrance est inévitable.",
            "Le texte est à la fois un conseil (ne pas chercher le pouvoir) et un constat sans issue ; son pessimisme est celui du monde, pas un désespoir.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "loi",
      titre: "Loi révélée et ordre",
      blocs: [
        {
          b: "p",
          t: "Les conventions morales, on l'a vu, ne suffisent pas. Il faut un code légal, et il faut qu'il soit obéi. Rāzī montre que la **loi révélée** (*sharīʿa*) est, pour cette fonction, la meilleure forme de loi.",
        },
        { b: "h", t: "L'argument de la dissuasion" },
        {
          b: "liste",
          num: true,
          items: [
            "L'ordre exige de dissuader ceux qui troubleraient la paix : la loi et l'autorité politique sont nécessaires pour éviter les conflits et le désordre.",
            "La raison seule dissuade mal. La foule (*awbāsh*, la plèbe) n'est pas complètement retenue par le seul jugement prudentiel que le sang versé et l'anarchie (*ḥarj wa-marj*) sont mauvais ; et le dirigeant, naturellement enclin à l'oppression, n'est pas retenu par la raison de ses sujets.",
            "La loi révélée avertit les fauteurs de trouble du châtiment de l'au-delà : cette menace dissuade tous, foule et dirigeant.",
            "Donc la loi révélée est, pour l'ordre social, la meilleure forme de loi.",
          ],
        },
        {
          b: "p",
          t: "Cela fait suite à l'analyse de la convention : les gens consentent à des normes par prudence, mais leur prudence défaille quand leur intérêt immédiat les tire ailleurs, ou quand ils ont le pouvoir d'abuser. Le châtiment d'au-delà ajoute au calcul un coût qu'aucun pouvoir d'ici-bas ne peut éviter. Dans le calcul des motifs de Rāzī (voir « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action »), cette menace est une conviction qui renforce le motif de s'abstenir.",
        },
        { b: "h", t: "L'adage sur l'islam et le pouvoir" },
        {
          b: "p",
          t: "Rāzī appuie ce lien sur un adage qu'il rapporte au sujet de la religion et du pouvoir (*sulṭān*) : « L'islam et le pouvoir sont deux frères jumeaux » (*Tafsīr*, VI, 205 ; XVII, 20-21 ; Shihadeh renvoie aussi à al-Hindī, *Kanz al-ʿummāl*, VI, 4-5). Le sens qu'il lui donne est celui de l'argument ci-dessus : la religion a besoin d'un pouvoir qui la fasse respecter, et le pouvoir d'une loi qui le tempère.",
        },
        {
          b: "rem",
          titre: "Un adage d'authenticité discutée",
          t: "Cet énoncé est cité comme hadith, mais ce chapitre ne le donne pas en arabe : son statut comme parole du Prophète n'est pas établi de façon sûre, et le rapporter avec son texte arabe reviendrait à le garantir. On le rapporte donc comme le rapporte Rāzī, en signalant que son authenticité est discutée. Des formules proches sur l'union de la religion et de l'autorité circulent aussi dans la littérature de conseil aux princes. Il faut distinguer deux choses : que la thèse soit défendable (c'est ce qu'établit l'argument de la dissuasion), et que la formule soit prophétique (ce que rien n'oblige à admettre pour suivre l'argument).",
        },
        { b: "h", t: "Ce que l'argument montre et ce qu'il ne montre pas" },
        {
          b: "p",
          t: "Un lecteur peut y voir un fonctionnalisme cynique : la religion serait un instrument de gouvernement. L'objection est sérieuse et mérite une réponse précise. L'argument de Rāzī porte sur l'*aptitude* de la loi révélée à servir l'ordre, non sur sa vérité ni sur son origine. Établir que la menace de l'au-delà dissuade ne dit pas qu'elle est fausse, pas plus qu'établir que l'honnêteté profite au commerce ne dit qu'elle n'est qu'une astuce. La vérité de la révélation et la preuve de la prophétie reposent, pour Rāzī, sur d'autres arguments (voir « Rāzī perfectionniste : vertu, perfection et prophétie »).",
        },
        {
          b: "p",
          t: "Pour la théologie islamique, ce que l'argument apporte est double. Il donne une raison fondée sur le calcul de l'intérêt pour la nécessité d'une loi dissuasive, là où les muʿtazilites partent d'obligations rationnelles objectives (voir « Les muʿtazilites : aspects et valeur objective »). Et il explique pourquoi la révélation vient en aide à l'ordre là où la raison, laissée à elle seule, n'a pas assez de force : il ne fait pas de la raison un substitut de la loi, mais de la loi un complément de la raison.",
        },
        {
          b: "retenir",
          t: [
            "La convention morale ne suffit pas : il faut un code légal et un souverain reconnu.",
            "La loi révélée sert l'ordre en menaçant du châtiment de l'au-delà, ce qui dissuade la foule et le dirigeant.",
            "L'adage « L'islam et le pouvoir sont deux frères jumeaux » est cité par Rāzī, mais son authenticité comme hadith est discutée.",
            "L'argument établit une fonction sociale de la loi révélée, non sa fausseté ni sa vérité.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "imamat",
      titre: "Imamat et contrat de fidélité",
      blocs: [
        {
          b: "p",
          t: "Le second pilier est le souverain, que la tradition sunnite nomme **imām** (celui qui dirige) et dont la fonction est l'**imāma**, l'imamat, ou califat. Rāzī en traite dans ses œuvres de kalām (*Maʿālim uṣūl al-dīn*, *al-Muḥaṣṣal*, *al-Arbaʿīn*, *al-Khamsūn*, *Nihāyat al-ʿuqūl*, *Jāmiʿ al-ʿulūm*), et sa position est à la fois classique dans sa forme et personnelle dans son fondement.",
        },
        { b: "h", t: "L'obligation de nommer un imām" },
        {
          b: "p",
          t: "Dans les *Maʿālim* (p. 134), il écrit, en substance : installer un imām assure la prévention des dommages qui ne peuvent être évités que par lui ; c'est donc obligatoire (*wājib*). L'argument est un syllogisme à deux prémisses.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Prémisse 1 : si un dirigeant puissant et capable (*ḍābiṭ*) paraît dans un pays, sa situation se rapproche du bon ordre (*ṣalāḥ*) ; nous le savons de manière immédiate (*ḍarūrī*). Donc sans imām, des dommages ne peuvent pas être évités.",
            "Prémisse 2 : la prévention du dommage qui vient de soi (*nafs*) est obligatoire, et tout ce qui est nécessaire à l'accomplir est obligatoire : c'est un principe connu des juristes (*mā lā yatimmu l-wājib illā bihi fa-huwa wājib* : « ce sans quoi l'obligatoire ne s'accomplit pas est lui-même obligatoire »).",
            "Conclusion : nommer un imām est obligatoire.",
          ],
        },
        {
          b: "argument",
          premisses: ["(p ∧ q) → r", "p", "q"],
          conclusion: "r",
          legende: "$p$ : seul un imām peut prévenir ce dommage ; $q$ : prévenir ce dommage est obligatoire ; $r$ : nommer l'imām est obligatoire. La forme est valide (modus ponens). La force de l'argument est dans ses prémisses : $p$ est donné comme une connaissance immédiate, $q$ est la thèse du devoir de prévention, et la première prémisse est la transmission de l'obligation au moyen nécessaire. La logique des obligations est étudiée dans « Obligation, permission, interdiction ».",
        },
        {
          b: "p",
          t: "Le *wājib* ici n'est pas un commandement divin : c'est le wājib prudentiel de Rāzī. L'obligation vient du dommage à éviter, non d'une valeur objective de l'imamat ni d'un ordre du Législateur. Ce point distingue sa position de celle de Ghazālī (voir la dernière section).",
        },
        { b: "h", t: "Le mal moindre" },
        {
          b: "p",
          t: "Nommer un puissant, même un despote, est un mal moindre pour chacun que l'absence de loi. Les individus consentent donc au compromis, pour la sécurité globale : ils acceptent l'autorité d'un souverain fort. Dans les *Arbaʿīn* (p. 428), Rāzī rapporte trois objections et y répond.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Objection 1", t: "Si les sujets refusent d'obéir au chef, la corruption augmentera." },
            { titre: "Objection 2", t: "Le chef peut devenir despote et opprimer." },
            { titre: "Objection 3", t: "Il peut lever des impôts (*kharāj*, et non *ḥaraf* comme l'imprime l'édition, selon Shihadeh) sur les faibles et les pauvres pour asseoir son autorité." },
          ],
        },
        {
          b: "p",
          t: "Réponse : de tels torts se produiront sans nul doute, mais tout homme raisonnable sait que les inconvénients de l'absence d'un chef obéi sont bien plus grands que ceux qu'entraîne son existence. Quand on se trouve devant une telle alternative, il faut regarder ce qui **prévaut**, car « omettre un plus grand bien pour un moindre mal est un grand mal ». Le raisonnement est le calcul des motifs de Rāzī appliqué à la cité (voir « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action »).",
        },
        {
          b: "rem",
          titre: "Une formule à double histoire",
          t: "La formule sur l'omission d'un grand bien est célèbre dans la théodicée d'inspiration néoplatonicienne, où elle veut dire que Dieu ne s'abstient pas de créer un monde largement bon à cause d'un peu de mal. Rāzī la rejette dans ce sens (voir « Rāzī : plaisir, douleur et pessimisme »). Ici il l'emploie dans un sens autre, celui de bénéfice et de dommage : on pèse, on compare. Il n'y a donc pas de contradiction, comme le remarque Shihadeh.",
        },
        { b: "h", t: "Le débat historique sur le fondement de l'imamat" },
        {
          b: "p",
          t: "La question de savoir si l'établissement de l'imamat est nécessaire, et pourquoi, est débattue dès les débuts de l'histoire islamique. Rāzī en rapporte les positions (*Muḥaṣṣal*, p. 574 ; *Arbaʿīn*, p. 426-427 ; *Barāhīn* ; *Nihāya* ; voir aussi ʿAbd al-Jabbār, *al-Mughnī*, XX).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Khawārij", t: "L'imamat n'est jamais obligatoire." },
            { titre: "Abū Bakr al-Aṣamm (muʿtazilite)", t: "L'imamat n'est obligatoire qu'en temps de discorde (*fitna*), pour imposer l'ordre. Il est mort au début du IIIe/IXe siècle ; Shihadeh donne 225/840, date qui paraît erronée." },
            { titre: "Chiites duodécimains", t: "Dieu est moralement tenu d'établir l'imamat pour le bien de l'humanité." },
            { titre: "Sunnites, la plupart des muʿtazilites et les zaydites", t: "L'imamat est obligatoire par des preuves légales (*adilla sharʿiyya*), en général le consensus (*ijmāʿ*). Rāzī accepte cette position dans ses premiers ouvrages de kalām." },
            { titre: "Muʿtazilites « rationalistes »", t: "La raison seule, sans l'aide de la révélation, rend l'imamat obligatoire : al-Jāḥiẓ (m. 255/869), Abū l-Ḥusayn al-Khayyāṭ (m. vers 300/913), Abū l-Qāsim al-Kaʿbī, Abū l-Ḥusayn al-Baṣrī (m. 436/1044) et leurs partisans. Ils fondent l'obligation sur la nécessité prudentielle d'un dirigeant capable d'imposer l'ordre. Shihadeh n'a pas trouvé de mention directe de cette thèse chez al-Khayyāṭ ni chez al-Kaʿbī avant Rāzī." },
          ],
        },
        {
          b: "ex",
          titre: "Un verset qu'invoque le débat sur l'autorité",
          t: [
            "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ أَطِيعُوا۟ ٱللَّهَ وَأَطِيعُوا۟ ٱلرَّسُولَ وَأُو۟لِى ٱلْأَمْرِ مِنكُمْ (sourate al-Nisāʾ, 4:59)",
            "Traduction : « Ô vous qui croyez ! Obéissez à Dieu, obéissez au Messager et à ceux qui détiennent l'autorité parmi vous. »",
            "Ce verset est l'un des textes que l'on invoque quand on cherche un fondement scripturaire à l'obéissance due à l'autorité ; Shihadeh ne le cite pas dans ce passage, et on ne lui prête pas ici de lecture particulière de Rāzī. Il illustre la position de ceux qui fondent l'imamat sur les textes et le consensus, par opposition à ceux qui le fondent sur la raison seule.",
          ],
        },
        { b: "h", t: "Le contrat de fidélité (bayʿa) comme seule cause de l'imamat" },
        {
          b: "def",
          titre: "Bayʿa et naṣṣ",
          t: "La **bayʿa** est le serment d'allégeance, le « contrat de fidélité » (*ʿaqd al-bayʿa*) par lequel des personnes qualifiées reconnaissent un imām. Le **naṣṣ** est sa désignation expresse par le texte (le Prophète ou l'imām précédent), selon la thèse imāmite.",
        },
        {
          b: "p",
          t: "Rāzī tient, avec les sunnites et les muʿtazilites, que la bayʿa est la seule cause (*sabab ḥuṣūl al-imāma*) de l'imamat. Il écarte à la fois la désignation expresse (*Arbaʿīn*, p. 437-438) et les caractères propres à la personne, comme la lignée, que retiennent les imāmites. Le serment suppose toutefois des conditions (*shurūṭ*), qui qualifient le candidat à remplir les devoirs de sa charge. Dans la *Nihāyat al-ʿuqūl*, il en énumère neuf.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Savoir et sagesse", t: "La connaissance religieuse ; la sagesse pratique et la compétence en administration et en guerre." },
            { titre: "Caractère", t: "La bravoure ; la justice (*ʿadāla*)." },
            { titre: "Statut", t: "Être de sexe masculin ; être libre ; avoir atteint la puberté ; avoir sa raison." },
            { titre: "Origine", t: "Appartenir à la tribu des Quraysh. C'est la condition qui rapproche l'énumération de la tradition sunnite commune, que l'on retrouve chez al-Ījī (*Mawāqif*, VIII, 349), pour qui c'est l'avis de la majorité (*jumhūr*)." },
          ],
        },
        {
          b: "rem",
          t: "Le nombre est neuf si l'on compte « sagesse pratique et compétence en administration et en guerre » comme une seule condition, ce que fait le texte de Shihadeh. D'autres découpages donnent un nombre différent, et c'est pourquoi on ne s'arrête pas au chiffre.",
        },
        { b: "h", t: "L'imām moins excellent" },
        {
          b: "p",
          t: "Celui qui remplit les conditions et reçoit le serment devient l'imām légitime, même s'il n'est pas la meilleure personne vivante pour le poste. Rāzī répond à l'objection qu'un inférieur (*mafḍūl*) ne devrait jamais gouverner quand un supérieur (*fāḍil*) est disponible (*Arbaʿīn*, p. 460 ; *Jāmiʿ*, p. 205).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le but de l'installation de l'imām est de préserver le bien public (*maṣlaḥa*).",
            "Si l'on donnait le commandement au supérieur, il y aurait troubles et désordre ; si on le donne à l'inférieur, l'ordre est établi et le bien public garanti.",
            "La raison juge alors qu'il faut le donner à l'inférieur : si la préservation du bien public ne se réalise que par cette attribution, elle est nécessaire.",
            "Donc les conditions du commandement ne sont pas des absolus : elles sont des moyens pour la fin, et la fin prévaut.",
          ],
        },
        {
          b: "p",
          t: "Rāzī ajoute que le plus vertueux, l'ascète (*nāsik*), pas plus que le juriste (*faqīh*), ne gouverne mieux que l'expert en politique (*siyāsī*), pourtant inférieur à tous deux en vertu. Le critère n'est pas la vertu personnelle, mais l'aptitude à garantir l'ordre : c'est un raisonnement téléologique et conséquentialiste.",
        },
        {
          b: "retenir",
          t: [
            "Obligation de nommer un imām : sans lui, des dommages ne sont pas évités ; prévenir le dommage est obligatoire ; ce qui est nécessaire à une obligation est obligatoire.",
            "Mal moindre : les inconvénients de l'absence de chef sont bien plus grands que ceux de sa présence, même despotique.",
            "Débat : Khawārij (jamais), al-Aṣamm (en temps de discorde), imāmites (obligation divine), sunnites (preuves légales), muʿtazilites rationalistes (raison seule).",
            "Seule cause de l'imamat : la bayʿa (non le naṣṣ ni la lignée), à des conditions qui sont des moyens, non des absolus.",
            "L'imām moins excellent est légitime si cela évite le désordre.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "comparaison",
      titre: "Comparaison avec Fārābī, Ibn Sīnā et Ghazālī",
      blocs: [
        {
          b: "p",
          t: "Pour mesurer ce que cette politique a de personnel, on la compare à trois penseurs qui l'ont précédée : al-Ghazālī pour le kalām, al-Fārābī et Ibn Sīnā pour la falsafa.",
        },
        { b: "h", t: "Ghazālī : le fondement par la loi, non par la prudence" },
        {
          b: "p",
          t: "Dans *al-Iqtiṣād fī l-iʿtiqād* (p. 234-237), al-Ghazālī soutient une position comparable, avec une différence cruciale. Il fait valoir qu'un but (*maqṣūd*) du Législateur est la préservation de l'« ordre de la religion » (*niẓām al-dīn*). Cela n'est possible que par l'« ordre du monde » (*niẓām al-dunyā*), réalisable par l'installation d'un dirigeant reconnu : cette installation est donc une « nécessité de la loi » (*min ḍarūriyyāt al-sharʿ*). C'est une application du principe de l'intérêt qu'aucun texte n'appuie directement (*maṣlaḥa mursala*, voir « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa »), et elle repose en dernière analyse sur des preuves tirées de l'Écriture.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ghazālī", t: "Fondement **légal** : l'imamat sert les buts (*maqāṣid*) de la loi, dont la préservation de la religion. L'obligation est une obligation de servir ces buts." },
            { titre: "Rāzī", t: "Fondement **prudentiel** : l'imamat protège la sécurité de chaque individu. L'obligation vient de l'intérêt de celui qui s'y soumet : c'est une autre expression de son conséquentialisme normatif." },
            { titre: "Al-Jāḥiẓ et les muʿtazilites rationalistes", t: "Rāzī semble s'appuyer sur eux (surtout, suppose Shihadeh, sur Abū l-Ḥusayn al-Baṣrī et son école) pour la nécessité d'une autorité. Mais, contrairement à al-Jāḥiẓ, son argument souligne l'inquiétude de l'individu pour sa propre sécurité et ses intérêts plutôt que le bien-être public, comme base immédiate de l'obligation." },
          ],
        },
        { b: "h", t: "Fārābī, Ibn Sīnā, Rāzī : trois origines du politique" },
        {
          b: "p",
          t: "Pour al-Fārābī (m. vers 339/950), les hommes s'associent d'abord pour acquérir des perfections, et seulement secondairement pour se protéger des maux de l'état asocial. La disposition naturelle (*fiṭra*) les pousse à coopérer et à s'améliorer en vue du bonheur ; il est contre nature d'être enclin au conflit (*taghālub*). C'est l'optimisme de la « cité vertueuse ». Ibn Sīnā (m. 428/1037) est plus sobre. Dans la partie de la *Métaphysique* du *Shifāʾ* consacrée à la politique, le but de la politique est l'ordre social et un degré minimal de bien-être humain ; le bonheur de quelques-uns est affaire privée et ne se poursuit pas par l'art politique. Le gouvernement est nécessaire à la justice et à la sécurité, parce que les gens tendent à juger juste ce qu'on leur doit et injuste ce qu'ils doivent aux autres. La providence prépare les conditions du gouvernement, surtout en envoyant des prophètes. Un « contrat de cité » (*ʿaqd al-madīna*), auquel les gens consentent, vient en dernier pour fixer les principes généraux et les droits et devoirs de chaque ordre.",
        },
        {
          b: "p",
          t: "Selon Miriam Galston (« Realism and Idealism in Avicenna's Political Philosophy »), chez Ibn Sīnā l'individu vertueux remplace la cité vertueuse comme préoccupation principale de la philosophie pratique, et la cité juste (*al-madīna al-ʿādila*) remplace la cité vertueuse comme but de la science politique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Fārābī : sociabilité naturelle", t: "On s'associe par nature pour se perfectionner et atteindre le bonheur ; le conflit est contre nature." },
            { titre: "Ibn Sīnā : justice et ordre", t: "On vise la justice et la sécurité, par la providence et la prophétie ; le contrat de cité est l'étape finale, qui définit la structure d'une cité déjà instituée." },
            { titre: "Rāzī : le contrat fonde la cité", t: "Le contrat politique établit lui-même la cité et en est l'aspect le plus essentiel ; il ne confirme pas un processus antérieur (prophétique ou naturel), il modifie radicalement l'état précédent. Il est la raison qui modère la nature humaine." },
          ],
        },
        { b: "h", t: "Une politique minimaliste" },
        {
          b: "p",
          t: "Rāzī s'écarte encore davantage de l'optimisme fārābien. Comme il l'indique dans le *Dhamm*, l'établissement d'un gouvernement juste est si rare que c'est presque une quête impossible et irrationnelle ; même établi, il sera de courte durée. La politique ne doit donc pas viser le bonheur ou le bien-être de l'homme, mais seulement garantir les nécessités de base de son existence : un certain degré de sécurité, de loi et d'ordre.",
        },
        {
          b: "rem",
          titre: "Un rapprochement avec Hobbes, et ses limites",
          t: "Shihadeh parle d'une politique « hobbesienne ». Les points communs sont réels : un état primaire dangereux, des individus qui ne se fient qu'à leur intérêt, la recherche de la sécurité, un souverain fort accepté par prudence. Les différences comptent aussi : Rāzī ne construit pas de théorie systématique du contrat, il pense dans le cadre du kalām, il adjoint à la prudence une loi révélée dissuasive, et il fait de la bayʿa la cause de l'imamat dans le cadre sunnite. On gardera le rapprochement comme un éclairage, non comme une identité.",
        },
        {
          b: "retenir",
          t: [
            "Ghazālī fonde la nécessité de l'imamat sur les buts de la loi (maqāṣid, maṣlaḥa mursala) ; Rāzī sur la prudence de chaque individu.",
            "Fārābī : sociabilité naturelle et recherche de la perfection ; Ibn Sīnā : justice et ordre, contrat de cité final ; Rāzī : le contrat fonde la cité et représente la raison qui modère la nature.",
            "Chez Rāzī, la politique garantit les nécessités de base (sécurité, loi, ordre), non le bonheur ; le bon gouvernement est presque impossible.",
            "Le rapprochement avec Hobbes est de Shihadeh ; il éclaire sans identifier.",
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
      notions: ["motivation"],
      type: "vraifaux",
      affirmation: "Pour Rāzī, la motivation d'un agent à accepter des normes altruistes est égocentrique et prudentielle, non altruiste ni fondée sur un sens inné du devoir.",
      juste: true,
      pourquoi: "C'est la conclusion de l'argument de la nécessité prudentielle : l'agent accepte les normes parce que leur effondrement le mettrait en danger.",
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["motivation"],
      type: "qcm",
      question: "Que signifie l'étiquette « conséquentialisme égocentrique » dont Shihadeh qualifie la position de Rāzī ?",
      options: [
        o("Les normes se jugent à leurs conséquences, mais l'agent est toujours mû par son propre bénéfice.", "C'est le sens que Shihadeh donne à l'étiquette : un critère conséquentialiste et une motivation égoïste.", true),
        o("Chacun doit, moralement, poursuivre son seul intérêt.", "Ce serait l'égoïsme éthique, thèse prescriptive. L'étiquette décrit les motifs, elle ne prescrit pas."),
        o("L'acte est bon quand il maximise le bien de tous, que l'agent le veuille ou non.", "C'est l'utilitarisme classique. L'étiquette de Shihadeh désigne autre chose : une explication de l'apparition des normes par l'intérêt individuel."),
        o("Seul le commandement de Dieu rend un acte bon.", "C'est le volontarisme ashʿarite, que Rāzī abandonne."),
      ],
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["convention"],
      type: "qcm",
      question: "Que désigne le mot *iṣṭilāḥ* dans le vocabulaire de Rāzī ?",
      options: [
        o("La convention : l'accord par lequel on tient une chose pour telle.", "C'est le sens général du mot, qui sert aussi à nommer l'accord fixant le sens des mots.", true),
        o("L'obligation imposée par Dieu.", "Ce serait le *wājib* légal, non une convention."),
        o("L'intuition de la bonté intrinsèque d'un acte.", "C'est la thèse des muʿtazilites, que Rāzī critique."),
        o("Le serment d'allégeance à l'imām.", "C'est la bayʿa."),
      ],
    },
    {
      id: "e04",
      niveau: 1,
      notions: ["oubli"],
      type: "vraifaux",
      affirmation: "Pour Rāzī, la conventionalité des normes reste présente à l'esprit de celui qui les respecte.",
      juste: false,
      pourquoi: "C'est le contraire : après l'accord, la conventionalité est oubliée, et la norme est perçue comme une évidence première par habitude.",
    },
    {
      id: "e05",
      niveau: 1,
      notions: ["etapes"],
      type: "qcm",
      question: "Quel est, dans l'ordre, le processus en trois temps que décrit Rāzī d'après Shihadeh ?",
      options: [
        o("Crainte et prudence, convention, habituation qui fait paraître les normes objectives.", "C'est l'ordre du texte : (a) l'individu comprend qu'il faut des normes, (b) on s'accorde, (c) l'habitude les rend évidentes.", true),
        o("Convention, crainte, révélation.", "La crainte précède la convention, et la révélation n'est pas l'une des trois étapes."),
        o("Habituation, convention, crainte.", "L'habituation vient en dernier : elle suppose une convention déjà établie."),
        o("Révélation, convention, oubli.", "Ce processus est social et psychologique ; il ne passe pas par la révélation."),
      ],
    },
    {
      id: "e06",
      niveau: 1,
      notions: ["motivation"],
      type: "vraifaux",
      affirmation: "Rāzī soutient qu'un motif de pure bienfaisance, indépendant de tout besoin de l'agent, a été constaté dans le monde observable.",
      juste: false,
      pourquoi: "Il affirme au contraire que l'existence de ce motif dans l'observable n'a jamais été prouvée ; on n'y trouve que des motifs de besoin.",
    },
    {
      id: "e07",
      niveau: 1,
      notions: ["pouvoir"],
      type: "nombre",
      question: "Combien d'arguments la seconde section du *Dhamm ladhdhāt al-dunyā* avance-t-elle contre les plaisirs du pouvoir et du rang ?",
      reponse: 20,
      pourquoi: "Rāzī en donne vingt, dont le premier (l'argument du pouvoir) est le plus instructif.",
    },
    {
      id: "e08",
      niveau: 1,
      notions: ["loi"],
      type: "qcm",
      question: "Pourquoi la loi révélée est-elle, selon Rāzī, la meilleure forme de loi pour l'ordre social ?",
      options: [
        o("Parce que la menace du châtiment de l'au-delà dissuade la foule et le dirigeant, que la seule prudence retient mal.", "C'est l'argument de la dissuasion.", true),
        o("Parce qu'elle est plus ancienne que toute autre loi.", "L'ancienneté n'est pas l'argument."),
        o("Parce qu'elle remplace la raison.", "Elle la complète : la raison seule dissuade insuffisamment."),
        o("Parce qu'elle rend le pouvoir politique inutile.", "Rāzī soutient le contraire : il faut une loi et un souverain."),
      ],
    },
    // Niveau 2
    {
      id: "e09",
      niveau: 2,
      notions: ["imamat"],
      type: "qcm",
      question: "Sur quoi Rāzī fonde-t-il l'obligation de nommer un imām dans les *Maʿālim* ?",
      options: [
        o("Sur la prévention de dommages que seul un imām peut éviter, ce qui est obligatoire, ainsi que ce qui y est nécessaire.", "C'est l'argument : prévention du dommage obligatoire, donc aussi le moyen nécessaire.", true),
        o("Sur la désignation expresse (naṣṣ) d'un imām par le Prophète.", "C'est la thèse imāmite, qu'il écarte."),
        o("Sur l'obligation faite à Dieu d'établir l'imamat.", "C'est aussi la thèse imāmite, par le bien de l'humanité."),
        o("Sur le seul consensus des savants.", "C'est la preuve légale qu'il accepte dans ses premiers ouvrages, mais non son argument de maturité."),
      ],
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["debat-imamat"],
      type: "qcm",
      question: "Quel groupe soutient que l'imamat n'est jamais obligatoire ?",
      options: [
        o("Les Khawārij.", "C'est la position qui leur est attribuée dans le débat que rapporte Rāzī.", true),
        o("Les chiites duodécimains.", "Pour eux, Dieu est tenu d'établir l'imamat."),
        o("Les sunnites.", "Ils tiennent qu'il est obligatoire par des preuves légales."),
        o("Les muʿtazilites rationalistes (al-Jāḥiẓ et d'autres).", "Ils le tiennent pour obligatoire par la raison seule."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["debat-imamat"],
      type: "vraifaux",
      affirmation: "Rāzī tient, comme les sunnites et les muʿtazilites, que la bayʿa et non le naṣṣ est la cause de l'imamat.",
      juste: true,
      pourquoi: "Il fait du « contrat de fidélité » le seul fondement de l'imamat, contre la désignation expresse et la lignée que retiennent les imāmites.",
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["pouvoir"],
      type: "qcm",
      question: "Pourquoi, selon le premier argument du *Dhamm*, un homme qui vise le pouvoir a-t-il infiniment plus d'adversaires que de partisans ?",
      options: [
        o("Parce que chacun désire dominer et refuse d'être dominé : il est seul à vouloir ce pouvoir pour lui, tous les autres veulent le saper.", "C'est le raisonnement : un seul partisan, lui-même.", true),
        o("Parce que le pouvoir est interdit par la loi.", "L'argument est psychologique, non légal."),
        o("Parce que les hommes sont naturellement bons et rejettent le tyran.", "Rāzī soutient l'inverse : leur nature est source de mal."),
        o("Parce que la richesse est mal répartie.", "Ce n'est pas l'argument du pouvoir ; la répartition est un autre dilemme."),
      ],
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["non-nuisance"],
      type: "vraifaux",
      affirmation: "Selon Rāzī, atteindre le bien est plus important qu'éviter le mal.",
      juste: false,
      pourquoi: "Il soutient l'inverse : éviter le mal (*ahamm*) passe avant atteindre le bien, pour trois raisons.",
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["non-nuisance"],
      type: "qcm",
      question: "Laquelle de ces raisons n'est PAS invoquée par Rāzī pour que l'évitement du mal passe avant l'atteinte du bien ?",
      options: [
        o("Le mal est toujours plus fréquent dans le monde que le bien.", "Ce n'est pas l'une des trois raisons : elles tiennent à la conservation, à la faisabilité et à l'asymétrie des conséquences.", true),
        o("Éviter le mal préserve l'état originel.", "C'est sa première raison."),
        o("Ne nuire à personne est en notre pouvoir, alors que faire du bien à tous ne l'est pas.", "C'est la deuxième raison (abstention contre action)."),
        o("Si le mal n'est pas évité on souffre, alors que si le bien n'est pas atteint on reste dans le bien-être originel.", "C'est la troisième raison (asymétrie)."),
      ],
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["loi"],
      type: "vraifaux",
      affirmation: "Rāzī cite l'adage « L'islam et le pouvoir sont deux frères jumeaux » à l'appui du rôle social de la loi révélée, adage dont l'authenticité comme parole prophétique est discutée.",
      juste: true,
      pourquoi: "Le texte de Rāzī le cite comme hadith (*Tafsīr*) ; ce chapitre le rapporte sans arabe, en signalant que son statut n'est pas établi de façon sûre.",
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["comparaison"],
      type: "qcm",
      question: "Quelle est la différence principale entre Ghazālī et Rāzī sur la nécessité de l'imamat ?",
      options: [
        o("Ghazālī la fonde sur les buts de la loi (maqāṣid) ; Rāzī sur la prudence de chaque individu.", "C'est la différence que Shihadeh souligne.", true),
        o("Ghazālī la nie, Rāzī l'affirme.", "Tous deux l'affirment."),
        o("Ghazālī la fonde sur la raison seule, Rāzī sur le texte.", "Ghazālī s'appuie sur les buts de la loi, et Rāzī sur la prudence : aucun des deux ne la fonde sur la seule raison au sens où l'entendent les rationalistes muʿtazilites."),
        o("Ghazālī la fonde sur la désignation expresse.", "C'est la thèse imāmite, que Ghazālī ne défend pas."),
      ],
    },
    {
      id: "e17",
      niveau: 2,
      notions: ["convention"],
      type: "vraifaux",
      affirmation: "Dans les textes de Rāzī sur la convention, *ijmāʿ* ne désigne jamais que le consensus technique des juristes.",
      juste: false,
      pourquoi: "Il emploie *ajmaʿa* et *ijmāʿ* pour l'accord diffus d'une société, aux côtés d'*iṣṭalaḥa* et de *tawāḍaʿa* ; le sens technique est un autre emploi du mot.",
    },
    {
      id: "e18",
      niveau: 2,
      notions: ["lecture"],
      type: "vraifaux",
      affirmation: "La seconde section du *Dhamm* se borne à donner un conseil pratique : le sage ne doit pas chercher le commandement.",
      juste: false,
      pourquoi: "Elle contient aussi un constat radical : il n'y a pas d'issue sociale, et même l'abandon de l'ambition est nuisible.",
    },
    // Niveau 3
    {
      id: "e19",
      niveau: 3,
      notions: ["prudence"],
      type: "validite",
      premisses: ["p → q", "q → r"],
      conclusion: "p → r",
      consigne: "$p$ : j'admets la faute comme bonne ; $q$ : d'autres me feront du tort ; $r$ : j'en arrive à ce que je déteste par nature. La conclusion suit-elle ?",
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["prudence"],
      type: "validite",
      premisses: ["p → q", "q → r"],
      conclusion: "r → p",
      consigne: "Mêmes lettres que précédemment. Peut-on conclure, de ces deux prémisses, que ce que je déteste suppose que j'aie admis la faute ?",
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["prudence", "convention"],
      type: "qcm",
      question: "Dans le texte de la *Nihāya* (f. 199a), quel est le principe de transfert de l'aversion ?",
      options: [
        o("Ce qui mène à un objet détesté est lui-même détesté.", "C'est le principe : admettre la faute mène à subir la faute, donc l'admettre est détesté.", true),
        o("Ce qui est détesté est mauvais en soi.", "Rāzī définit le mauvais par ses conséquences, non par une qualité en soi."),
        o("Ce que Dieu interdit est détesté.", "Ce serait le volontarisme ashʿarite, non l'argument de la *Nihāya*."),
        o("Tout ce que la foule déteste est mauvais.", "Le raisonnement part de l'aversion de chaque individu, non de celle de la foule."),
      ],
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["dilemmes"],
      type: "validite",
      premisses: ["p ∨ q ∨ r", "p → s", "q → s", "r → s"],
      conclusion: "s",
      consigne: "$p$ : supérieur ; $q$ : égal ; $r$ : inférieur ; $s$ : on en souffre. Le raisonnement par cas de Rāzī est-il valide ?",
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["dilemmes"],
      type: "validite",
      premisses: ["p ∨ q ∨ r", "p → s", "q → s"],
      conclusion: "s",
      consigne: "Même disjonction, mais on a oublié l'analyse du cas où l'on est inférieur. L'argument est-il encore valide ?",
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["dilemmes"],
      type: "formaliser",
      phrase: "Le chef est bienveillant ou brutal ; s'il est bienveillant son pouvoir s'affaiblit, et s'il est brutal on cherche à le tuer.",
      dictionnaire: { p: "le chef est bienveillant", q: "le chef est brutal", r: "son pouvoir s'affaiblit", s: "on cherche à le tuer" },
      attendue: "(p ∨ q) ∧ (p → r) ∧ (q → s)",
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["pouvoir"],
      type: "qcm",
      question: "Que répond Rāzī à l'objection que des gens soutiennent un chef au péril de leur vie sans bénéfice apparent ?",
      options: [
        o("Ils ne le font que s'ils n'espèrent pas le rang eux-mêmes et que l'aide est un moyen pour un bénéfice qu'ils n'auraient pas autrement ; ils se retournent dès que c'est opportun.", "C'est la réponse en deux conditions.", true),
        o("Ils le font par pur altruisme, ce qui prouve l'existence d'un motif de bienfaisance.", "Ce serait la thèse muʿtazilite, que Rāzī rejette."),
        o("Ils le font par obéissance à un commandement divin.", "La réponse porte sur le motif humain, non sur un ordre."),
        o("L'objection est sans objet parce que personne ne soutient jamais un chef.", "Rāzī ne nie pas le fait ; il en donne une explication."),
      ],
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["debat-imamat", "imam-inferieur"],
      type: "qcm",
      question: "Laquelle de ces qualités ne figure PAS parmi les neuf conditions de la bayʿa énumérées par Rāzī dans la *Nihāyat al-ʿuqūl* ?",
      options: [
        o("Être le plus vertueux de tous les contemporains.", "Rāzī soutient justement qu'on peut choisir un imām moins excellent si cela évite le désordre.", true),
        o("L'appartenance à la tribu des Quraysh.", "Elle figure dans la liste."),
        o("La bravoure.", "Elle figure dans la liste."),
        o("La justice.", "Elle figure dans la liste."),
      ],
    },
    {
      id: "e27",
      niveau: 3,
      notions: ["oubli"],
      type: "vraifaux",
      affirmation: "Puisque la conventionalité est oubliée, les normes morales sont fausses pour Rāzī.",
      juste: false,
      pourquoi: "Pour lui, « bon » veut dire « qui conduit à un bénéfice prépondérant » ; les normes oubliées restent bonnes puisqu'elles servent. L'oubli explique leur apparence d'évidence première, non leur fausseté.",
    },
    {
      id: "e28",
      niveau: 3,
      notions: ["lecture"],
      type: "qcm",
      question: "Que désigne le sentiment de *waḥsha* par lequel Shihadeh résume le *Dhamm* ?",
      options: [
        o("Un sentiment d'aliénation, d'étrangeté dans ce monde, non un désespoir.", "C'est la lecture de Shihadeh : pessimisme du monde sensible, avec un refuge spirituel.", true),
        o("Un désespoir absolu qui conduit Rāzī à renoncer à la foi.", "Rāzī a trouvé refuge dans la discipline spirituelle et la guidance du Coran."),
        o("Une colère contre les muʿtazilites.", "Elle n'a rien à voir avec ce sentiment."),
        o("Une joie devant la fin du monde.", "Le texte exprime l'aliénation, non la joie."),
      ],
    },
    // Niveau 4
    {
      id: "e29",
      niveau: 4,
      notions: ["imamat"],
      type: "qcm",
      question: "Dans l'argument de l'obligation de l'imamat, quel rôle joue la seconde prémisse (« ce qui est nécessaire à une obligation est obligatoire ») ?",
      options: [
        o("Elle transmet l'obligation de prévenir le dommage au moyen nécessaire qu'est l'imām.", "C'est la fonction du principe de transmission.", true),
        o("Elle prouve que l'imām est le plus vertueux.", "Elle ne dit rien de sa vertu."),
        o("Elle démontre que le dommage existe.", "C'est le rôle de la première prémisse, connaissance immédiate."),
        o("Elle rend l'imamat facultatif.", "Elle fait l'inverse : le moyen d'une obligation est obligatoire."),
      ],
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["imamat"],
      type: "formaliser",
      phrase: "Si l'imām est le seul moyen d'éviter ce dommage et qu'éviter ce dommage est obligatoire, alors nommer l'imām est obligatoire.",
      dictionnaire: { p: "l'imām est le seul moyen d'éviter ce dommage", q: "éviter ce dommage est obligatoire", r: "nommer l'imām est obligatoire" },
      attendue: "(p ∧ q) → r",
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["imamat"],
      type: "validite",
      premisses: ["(p ∧ q) → r", "p", "q"],
      conclusion: "r",
      consigne: "Mêmes lettres que dans l'exercice précédent. L'argument de l'obligation de nommer un imām est-il valide dans sa forme ?",
    },
    {
      id: "e32",
      niveau: 4,
      notions: ["imam-inferieur"],
      type: "validite",
      premisses: ["p → q", "q"],
      conclusion: "p",
      consigne: "$p$ : l'inférieur garantit l'ordre ; $q$ : il faut lui donner le commandement. On a pour prémisses « si l'inférieur garantit l'ordre, il faut lui donner le commandement » et « il faut lui donner le commandement ». Conclut-on valablement qu'il garantit l'ordre ?",
    },
    {
      id: "e33",
      niveau: 4,
      notions: ["comparaison"],
      type: "qcm",
      question: "Quelle caractérisation du contrat politique est propre à Rāzī, par contraste avec Ibn Sīnā ?",
      options: [
        o("Le contrat établit lui-même la cité ; il est l'aspect le plus essentiel du politique.", "Selon Shihadeh, c'est la thèse de Rāzī.", true),
        o("Le contrat confirme une cité déjà instituée par la prophétie ; il vient en dernier.", "C'est la thèse d'Ibn Sīnā."),
        o("Le contrat est inutile, car les hommes sont naturellement sociables.", "C'est plutôt l'optimisme fārābien."),
        o("Le contrat est imposé directement par Dieu à chaque individu.", "Rāzī le tient pour le fruit de la raison prudentielle."),
      ],
    },
    {
      id: "e34",
      niveau: 4,
      notions: ["moindre-mal"],
      type: "qcm",
      question: "Comment Rāzī répond-il aux objections que le chef peut devenir despote ou lever des impôts sur les pauvres ?",
      options: [
        o("Ces torts se produiront, mais les inconvénients de l'absence d'un chef obéi sont bien plus grands : il faut comparer et choisir le moindre mal.", "C'est la réponse des *Arbaʿīn*.", true),
        o("Ces torts ne se produiront jamais.", "Il admet qu'ils se produiront sans nul doute."),
        o("Il faut supprimer toute autorité.", "Ce serait la position qu'il écarte."),
        o("Il faut s'en remettre au châtiment de l'au-delà et à rien d'autre.", "L'argument du moindre mal est un calcul d'ici-bas."),
      ],
    },
    {
      id: "e35",
      niveau: 4,
      notions: ["moindre-mal"],
      type: "vraifaux",
      affirmation: "Rāzī emploie la formule « omettre un plus grand bien pour un moindre mal est un grand mal » au sens néoplatonicien de la théodicée, qu'il adopte donc sur ce point.",
      juste: false,
      pourquoi: "Il rejette ailleurs ce sens néoplatonicien. Ici il l'emploie au sens de bénéfice et de dommage : on pèse les avantages et les inconvénients, sans contradiction.",
    },
    {
      id: "e36",
      niveau: 4,
      notions: ["debat-imamat"],
      type: "qcm",
      question: "Quelle association entre une position et son fondement est exacte ?",
      options: [
        o("Al-Aṣamm : obligatoire seulement en temps de discorde ; sunnites : preuves légales, en général le consensus.", "C'est l'association du débat rapporté par Rāzī.", true),
        o("Khawārij : obligatoire par la raison seule ; sunnites : jamais obligatoire.", "C'est inversé : les Khawārij nient l'obligation, et les sunnites l'affirment par les preuves légales."),
        o("Ghazālī : prudence individuelle ; Rāzī : maqāṣid et maṣlaḥa mursala.", "C'est inversé : Ghazālī fonde sur les buts de la loi, Rāzī sur la prudence."),
        o("Chiites duodécimains : consensus de la communauté ; muʿtazilites rationalistes : désignation expresse.", "Les imāmites tiennent que Dieu est tenu d'établir l'imamat ; les rationalistes, que la raison suffit."),
      ],
    },
    // Niveau 5
    {
      id: "e37",
      niveau: 5,
      notions: ["loi"],
      type: "qcm",
      question: "Un contradicteur dit : « Si la menace de l'au-delà sert l'ordre, la religion n'est qu'un instrument de gouvernement. » Quelle réponse est la plus conforme à l'argument de Rāzī ?",
      options: [
        o("L'argument porte sur l'aptitude de la loi révélée à servir l'ordre, non sur sa vérité : établir qu'elle dissuade ne dit pas qu'elle est fausse.", "La fonction sociale d'une chose ne préjuge pas de sa vérité ; la preuve de la prophétie repose sur d'autres arguments.", true),
        o("Rāzī admet que la religion est fausse mais utile.", "Rien dans ses textes ne le dit : il distingue deux questions."),
        o("L'argument est circulaire.", "Il n'y a pas de cercle : l'utilité sociale n'est pas la preuve de la vérité."),
        o("L'ordre social n'a aucune importance pour Rāzī.", "Il en fait la fin même de la politique."),
      ],
    },
    {
      id: "e38",
      niveau: 5,
      notions: ["comparaison", "etapes"],
      type: "qcm",
      question: "Quel jugement sur le rapprochement entre Rāzī et Hobbes est le plus juste ?",
      options: [
        o("Il éclaire des points communs (état primaire dangereux, prudence, souverain fort) sans identifier les deux pensées : Rāzī pense dans le kalām, avec une loi révélée et la bayʿa.", "C'est la lecture prudente : un éclairage, non une identité.", true),
        o("Rāzī a lu Hobbes et s'en inspire.", "Impossible : Hobbes (*Léviathan*, 1651) est postérieur de plusieurs siècles."),
        o("Les deux pensées sont identiques.", "Les différences de cadre et de théorie sont réelles."),
        o("Il n'existe aucun point commun.", "Plusieurs points communs sont réels, ce que souligne Shihadeh."),
      ],
    },
  ],
};
