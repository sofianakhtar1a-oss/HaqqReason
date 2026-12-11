import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const resurrection: Chapitre = {
  id: "resurrection",
  titre: "Mort, résurrection et identité : le même ou un semblable ?",
  resume:
    "À quelles conditions quelqu'un qui vivra après ma mort sera-t-il moi ? Le problème de la survie et de l'existence interrompue ; le retour (*maʿād*) dans le Coran et les versets qui répondent à l'objection des os réduits en poussière ; les falāsifa (Avicenne, *al-Risāla al-Aḍḥawiyya*) et la réponse d'al-Ghazālī (vingtième question de l'*Incohérence des philosophes*) ; l'objection du mangeur et du mangé, les parties originelles (*al-ajzāʾ al-aṣliyya*), et ses versions chrétiennes (Athénagore, Augustin, Thomas d'Aquin) ; « leurs semblables » (17:99, 36:81, 56:61), le retour du non-existant et la théorie de la réplique (Hick) ; les débats contemporains (van Inwagen, Zimmerman, Corcoran, Baker, Swinburne, Parfit) ; ce que la science et la puissance de Dieu apportent à la réponse.",
  notions: [
    { id: "survie", nom: "Le problème de la survie et l'existence interrompue" },
    { id: "maad", nom: "Le retour (maʿād) dans le Coran" },
    { id: "ghazali", nom: "Les falāsifa et la réponse d'al-Ghazālī" },
    { id: "mangeur", nom: "Le mangeur et le mangé ; les parties originelles" },
    { id: "semblable", nom: "Le même ou un semblable ? La réplique" },
    { id: "contemporains", nom: "Les débats contemporains" },
    { id: "science-divine", nom: "La science et la puissance de Dieu ; bilan" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "survie",
      titre: "Le problème de la survie",
      blocs: [
        {
          b: "p",
          t: "Toutes les religions qui promettent une vie après la mort affrontent la même question : à quelles conditions quelqu'un qui vivra après ma mort sera-t-il **moi**, et non un autre qui me ressemble ? La question n'est pas de curiosité : la promesse et la menace de l'au-delà s'adressent à moi ; si celui qui sera récompensé ou puni n'est qu'un double, la rétribution perd son sens (voir « L'identité personnelle : mémoire, corps, cerveau, animal »). Les questions générales de la mort et de la survie de l'âme (ce que sépare la mort, les arguments pour et contre la survie) sont traitées dans la section « Survie, mort et âme » du chapitre « Âme, corps et dualisme » ; on s'attache ici à la question de l'**identité** du ressuscité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La même âme", t: "Si la personne est son âme, ou si l'âme porte son identité, et si l'âme survit à la mort, le ressuscité est le même dès que Dieu rend cette âme à un corps. La difficulté se déplace : prouver que l'âme existe et survit, et dire si un corps quelconque suffit." },
            { titre: "Le même corps", t: "Si l'identité exige le même corps, la résurrection doit rassembler la matière du corps d'origine. Mais cette matière s'est dispersée, est passée dans les plantes, les animaux, et parfois dans d'autres hommes : c'est l'objection du mangeur et du mangé." },
            { titre: "La même forme ou la même information", t: "Si l'identité tient à un modèle (une structure, une psychologie), il suffit que Dieu recrée un être qui ait exactement ce modèle. Mais alors on se demande si c'est le même ou une **réplique** : la question du téléporteur de Parfit (voir « Parfit : fission, téléportation et ce qui compte »)." },
          ],
        },
        {
          b: "h",
          t: "Peut-on exister, cesser d'exister, puis exister à nouveau ?",
        },
        {
          b: "p",
          t: "Si la mort détruit entièrement une personne, sa résurrection suppose une **existence interrompue** : une chose existe, cesse d'exister, puis existe de nouveau. Locke pose comme principe qu'une chose ne peut avoir **deux commencements d'existence**, ni deux choses un seul commencement (*Essai*, II, 27, § 1). Si ce principe est vrai, ce qui commence d'exister à la résurrection est une autre chose. C'est, sous une autre forme, le problème du **retour du non-existant lui-même** (*iʿādat al-maʿdūm bi-ʿaynihi*), dont les arguments (Avicenne) et les réponses (Rāzī, al-Taftāzānī, al-Ījī) sont exposés dans « Le même et l'autre dans le kalām et la falsafa » : on n'y revient pas en détail.",
        },
        {
          b: "ex",
          titre: "La montre démontée",
          t: "Un horloger démonte une montre, en range les pièces dans une boîte, puis la remonte un an plus tard. La plupart diront que c'est la même montre : une existence interrompue paraît possible pour un artefact, à condition que les **mêmes pièces** soient réassemblées. Mais si l'horloger avait jeté les pièces et en avait fabriqué de nouvelles, exactement semblables, on hésiterait. Pour une personne, la question est plus grave, car ses parties se dispersent et se mélangent à d'autres.",
        },
        {
          b: "retenir",
          t: [
            "Le problème : le ressuscité sera-t-il moi, ou un double ? La rétribution suppose qu'il soit moi.",
            "Trois porteurs possibles de l'identité : la même âme, le même corps, la même forme (avec le risque de la réplique).",
            "Existence interrompue : Locke nie qu'une chose ait deux commencements ; c'est le problème du retour du non-existant.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "maad",
      titre: "Le retour (maʿād) dans le Coran",
      blocs: [
        {
          b: "p",
          t: "Le **retour** (*maʿād*) désigne, dans la théologie islamique, la résurrection et le passage à la vie future. Le Coran affirme une résurrection des **corps**, et répond à une objection qu'il rapporte plusieurs fois : comment des os réduits en poussière pourraient-ils revivre ? Ses réponses font appel à la première création, à la puissance et à la science de Dieu.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'objection des os et de la poussière", t: "وَقَالُوٓا۟ أَءِذَا كُنَّا عِظَٰمًا وَرُفَٰتًا أَءِنَّا لَمَبْعُوثُونَ خَلْقًا جَدِيدًا (Coran 17:49). Traduction : « Ils disent : “Quand nous serons des os et de la poussière, serons-nous vraiment ressuscités en une création nouvelle ?” » Et encore : أَءِذَا مِتْنَا وَكُنَّا تُرَابًا ذَٰلِكَ رَجْعٌۢ بَعِيدٌ (Coran 50:3). Traduction : « Quand nous serons morts et devenus poussière... ? Ce serait un retour bien improbable ! »" },
            { titre: "La réponse par la première création", t: "قُلْ كُونُوا۟ حِجَارَةً أَوْ حَدِيدًا ۝ أَوْ خَلْقًا مِّمَّا يَكْبُرُ فِى صُدُورِكُمْ فَسَيَقُولُونَ مَن يُعِيدُنَا قُلِ ٱلَّذِى فَطَرَكُمْ أَوَّلَ مَرَّةٍ فَسَيُنْغِضُونَ إِلَيْكَ رُءُوسَهُمْ وَيَقُولُونَ مَتَىٰ هُوَ قُلْ عَسَىٰٓ أَن يَكُونَ قَرِيبًا (Coran 17:50-51). Traduction : « Dis : “Soyez pierre ou fer, ou toute autre créature qui vous paraisse plus difficile à ranimer.” Ils diront : “Qui nous fera revenir ?” Dis : “Celui qui vous a créés la première fois.” Ils hocheront la tête vers toi et diront : “Quand donc ?” Dis : “Il se peut que ce soit bientôt.” »" },
            { titre: "Recommencer est plus aisé", t: "وَهُوَ ٱلَّذِى يَبْدَؤُا۟ ٱلْخَلْقَ ثُمَّ يُعِيدُهُۥ وَهُوَ أَهْوَنُ عَلَيْهِ وَلَهُ ٱلْمَثَلُ ٱلْأَعْلَىٰ فِى ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ وَهُوَ ٱلْعَزِيزُ ٱلْحَكِيمُ (Coran 30:27). Traduction : « C'est Lui qui commence la création, puis la refait, et cela Lui est plus facile. À Lui la plus haute description dans les cieux et sur la terre ; Il est le Puissant, le Sage. » Le verbe *yuʿīdu* (« refaire, faire revenir ») est celui dont vient *iʿāda*, le « retour » des théologiens." },
            { titre: "Jusqu'au bout des doigts", t: "أَيَحْسَبُ ٱلْإِنسَٰنُ أَلَّن نَّجْمَعَ عِظَامَهُۥ ۝ بَلَىٰ قَٰدِرِينَ عَلَىٰٓ أَن نُّسَوِّىَ بَنَانَهُۥ (Coran 75:3-4). Traduction : « L'homme pense-t-il que Nous ne rassemblerons pas ses os ? Si ! Nous sommes capables de remettre en ordre jusqu'au bout de ses doigts. » Les exégètes anciens y lisent la reconstitution des plus petits os, ceux des doigts ; des lecteurs modernes y voient aussi une allusion aux empreintes digitales, propres à chaque individu. La première lecture suffit à l'argument : la résurrection reconstitue l'individu dans son détail." },
          ],
        },
        {
          b: "ex",
          titre: "L'homme qui passa près d'une ville en ruine",
          t: [
            "أَوْ كَٱلَّذِى مَرَّ عَلَىٰ قَرْيَةٍ وَهِىَ خَاوِيَةٌ عَلَىٰ عُرُوشِهَا قَالَ أَنَّىٰ يُحْىِۦ هَٰذِهِ ٱللَّهُ بَعْدَ مَوْتِهَا فَأَمَاتَهُ ٱللَّهُ مِا۟ئَةَ عَامٍ ثُمَّ بَعَثَهُۥ قَالَ كَمْ لَبِثْتَ قَالَ لَبِثْتُ يَوْمًا أَوْ بَعْضَ يَوْمٍ قَالَ بَل لَّبِثْتَ مِا۟ئَةَ عَامٍ فَٱنظُرْ إِلَىٰ طَعَامِكَ وَشَرَابِكَ لَمْ يَتَسَنَّهْ وَٱنظُرْ إِلَىٰ حِمَارِكَ وَلِنَجْعَلَكَ ءَايَةً لِّلنَّاسِ وَٱنظُرْ إِلَى ٱلْعِظَامِ كَيْفَ نُنشِزُهَا ثُمَّ نَكْسُوهَا لَحْمًا فَلَمَّا تَبَيَّنَ لَهُۥ قَالَ أَعْلَمُ أَنَّ ٱللَّهَ عَلَىٰ كُلِّ شَىْءٍ قَدِيرٌ (Coran 2:259).",
            "Traduction : « Ou comme celui qui passa près d'une cité dévastée, effondrée sur ses toits. Il dit : “Comment Dieu fera-t-Il revivre celle-ci après sa mort ?” Dieu le fit donc mourir pendant cent ans, puis le ressuscita et lui dit : “Combien de temps es-tu resté ainsi ?” Il dit : “Un jour, ou une partie de jour.” Dieu dit : “Non ! Tu es resté cent ans. Regarde ta nourriture et ta boisson : elles ne se sont pas gâtées. Regarde ton âne, afin que Nous fassions de toi un signe pour les gens. Regarde ces os, comment Nous les assemblons et les revêtons de chair.” Quand cela lui apparut clairement, il dit : “Je sais que Dieu est capable de toute chose.” »",
            "Le récit (les exégètes discutent l'identité de cet homme) contient les trois éléments du problème : un même homme, mort puis ressuscité ; la **continuité de sa conscience** (il croit n'avoir dormi qu'un jour, comme un dormeur qui se réveille) ; et la **reconstitution du corps** sous ses yeux (les os assemblés et revêtus de chair). Abraham demande aussi à voir comment Dieu fait revivre les morts, et reçoit le signe des quatre oiseaux (Coran 2:260, dont le texte arabe est donné dans « Scepticisme, doute et relativisme » (domaine « Philosophie de la connaissance »)).",
          ],
        },
        {
          b: "p",
          t: "Le dialogue de 36:78-79 (« Qui fera revivre les os alors qu'ils sont pourris ? Dis : Celui qui les a produits la première fois les fera revivre, et Il connaît parfaitement toute création ») est analysé comme argument dans le chapitre « Les cinq arts » de la logique « La logique arabe classique (manṭiq) », où son texte arabe est donné.",
        },
        {
          b: "retenir",
          t: [
            "Le *maʿād* : résurrection des corps et vie future. Objection rapportée : des os et de la poussière (17:49, 50:3).",
            "Réponses : la première création (17:50-51, 36:79), recommencer est plus aisé (30:27), reconstitution jusqu'au bout des doigts (75:3-4).",
            "2:259 : un même homme, mort cent ans, ressuscité ; continuité de sa conscience et reconstitution du corps.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "ghazali",
      titre: "Les falāsifa et la réponse d'al-Ghazālī",
      blocs: [
        {
          b: "p",
          t: "Les philosophes de tradition grecque (*falāsifa*) tenaient l'âme humaine pour une substance immatérielle, qui ne périt pas avec le corps. Ils avaient donc une théorie de la **survie de l'âme** ; la résurrection des **corps** leur posait plus de difficultés.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Avicenne, Épître sur le retour", t: "Dans *al-Risāla al-Aḍḥawiyya fī amr al-maʿād* (l'*Épître du Sacrifice sur le retour*), Avicenne soutient que le retour véritable est **spirituel** : l'âme séparée jouit ou souffre selon ce qu'elle a acquis ; les descriptions corporelles de la Loi sont des images adressées à la foule, qui ne saisirait pas un bonheur purement intellectuel. Dans ses grandes sommes (le *Shifāʾ*, la *Najāt*), il dit plus prudemment que la résurrection corporelle est connue par la Loi, qu'il faut l'accepter, et que la raison ne démontre que le retour spirituel." },
            { titre: "Pourquoi le retour des corps leur paraissait impossible", t: "Si le corps est anéanti, ce qui reviendrait serait un nouveau corps ; si la matière doit être la même, elle a été dispersée et assimilée par d'autres corps ; et le retour du non-existant lui-même est impossible (voir « Le même et l'autre dans le kalām et la falsafa »)." },
          ],
        },
        {
          b: "h",
          t: "Al-Ghazālī, vingtième question de l'*Incohérence*",
        },
        {
          b: "p",
          t: "Dans l'*Incohérence des philosophes* (*Tahāfut al-falāsifa*), al-Ghazālī range la négation de la résurrection des corps parmi les trois thèses des philosophes qui, selon lui, contredisent la foi (avec l'éternité du monde et l'ignorance des particuliers par Dieu). La vingtième question réfute leur négation. Il examine les manières de concevoir le retour.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**La recréation après l'anéantissement.** Le corps et la vie sont anéantis, puis Dieu les recrée. Les philosophes objectent que ce qui revient est alors un semblable, non le même. C'est le débat du retour du non-existant.",
            "**Le retour de l'âme au même corps, reconstitué de la même matière.** Les philosophes objectent la dispersion de la matière, et le cas du mangeur et du mangé (section suivante).",
            "**Le retour de l'âme, qui a survécu, à un corps, fait de cette matière ou d'une autre.** Al-Ghazālī juge cette voie possible : l'homme est homme par son **âme**, non par la matière de son corps. Pendant la vie déjà, la matière du corps change entièrement (de l'enfance à la vieillesse, par la nutrition), et l'on ne dit pas pour autant que l'homme âgé est un autre que l'enfant. Peu importe donc que le corps ressuscité soit fait des mêmes particules.",
          ],
        },
        {
          b: "p",
          t: "Al-Ghazālī accepte ici, pour les besoins de la réfutation, la thèse des philosophes eux-mêmes sur l'âme : puisqu'ils admettent qu'elle survit, ils ne peuvent pas prétendre qu'il est impossible de la rendre à un corps. Il n'a donc pas à trancher le débat sur le retour du non-existant : la résurrection est possible, et elle est affirmée par la révélation. Le point de logique est que la thèse des philosophes (« le retour des corps est impossible ») ne suit pas de leurs propres prémisses.",
        },
        {
          b: "retenir",
          t: [
            "Avicenne (*al-Risāla al-Aḍḥawiyya*) : le retour véritable est spirituel ; ailleurs, le retour corporel est connu par la Loi.",
            "Al-Ghazālī (vingtième question du *Tahāfut*) : trois conceptions ; la troisième (l'âme survivante rendue à un corps, de cette matière ou d'une autre) est possible.",
            "Argument : la matière du corps change déjà pendant la vie ; l'homme est le même par son âme.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "mangeur",
      titre: "Le mangeur et le mangé",
      blocs: [
        {
          b: "p",
          t: "L'objection la plus célèbre contre la résurrection des mêmes corps vient de l'Antiquité et se retrouve dans les débats chrétiens et musulmans. Un homme en mange un autre (en temps de famine, ou par cannibalisme), ou mange un animal qui s'est nourri d'un cadavre humain. Les particules du mangé deviennent des parties du corps du mangeur. À la résurrection, à qui reviendront-elles ? Si elles reviennent à l'un, il manquera une partie à l'autre.",
        },
        {
          b: "def",
          titre: "parties originelles (al-ajzāʾ al-aṣliyya)",
          t: "Les théologiens du kalām répondent par la distinction des **parties originelles** (*al-ajzāʾ al-aṣliyya*) et des **parties surajoutées** (*fuḍūl*). Chaque homme a un noyau de parties, présentes dès le début de sa vie, qui demeurent malgré la nutrition et qui sont sa réalité corporelle (voir la section « Rāzī : la réalité de l'homme » du chapitre « Âme et volonté dans la tradition islamique ») ; le reste, la matière acquise par la nourriture, est surajouté. Dieu préserve les parties originelles de chacun : elles ne deviennent jamais les parties originelles d'un autre. Ce qui passe du mangé au mangeur n'est donc qu'une partie surajoutée chez le mangeur ; à la résurrection, elle revient au mangé, et rien d'essentiel ne manque au mangeur.",
        },
        {
          b: "argument",
          premisses: ["∀x∀y∀z((Exy ∧ Exz) → y = z)", "a ≠ b"],
          conclusion: "¬(Epa ∧ Epb)",
          legende: "E : « est une partie originelle de » ; a et b : le mangeur et le mangé ; p : une particule. Si aucune particule n'est partie originelle de deux hommes distincts (première prémisse), aucune ne peut l'être à la fois du mangeur et du mangé. L'objection est levée à condition d'admettre cette prémisse, ce qui demande que Dieu préserve les parties originelles.",
        },
        {
          b: "h",
          t: "Les versions chrétiennes",
        },
        {
          b: "cartes",
          items: [
            { titre: "Athénagore (IIe siècle)", t: "Dans son traité *Sur la résurrection des morts*, Athénagore d'Athènes répond que la chair humaine n'est pas une nourriture propre à l'homme : elle n'est pas réellement assimilée par le corps qui la mange, mais rejetée. Elle ne devient donc jamais une partie d'un autre homme." },
            { titre: "Augustin (*La Cité de Dieu*, XXII, 20)", t: "Augustin répond que la chair mangée sera rendue à celui en qui elle est devenue d'abord chair humaine : le mangeur ne l'avait qu'**empruntée**, comme on rend une somme prêtée. Ce qui manquerait au mangeur, Dieu le suppléera." },
            { titre: "Thomas d'Aquin", t: "Pour Thomas, l'âme est la **forme** du corps : c'est elle qui fait de cette matière un corps humain, et un corps humain **particulier**. L'identité du corps ressuscité tient donc d'abord à l'âme ; il n'est pas nécessaire que toute la matière soit la même, et ce qui manque peut être suppléé (*Somme contre les Gentils*, livre IV). Sa position rejoint, par un autre chemin, celle d'al-Ghazālī et de Mullā Ṣadrā (voir « Le même et l'autre dans le kalām et la falsafa »)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Objection : les particules du mangé deviennent celles du mangeur ; à qui reviennent-elles ?",
            "Kalām : les parties originelles, préservées par Dieu, ne deviennent jamais celles d'un autre ; seules passent des parties surajoutées.",
            "Athénagore : la chair humaine n'est pas assimilée. Augustin : elle est rendue à son premier propriétaire. Thomas : l'âme, forme du corps, porte l'identité.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "semblable",
      titre: "Le même ou un semblable ?",
      blocs: [
        {
          b: "p",
          t: "Trois versets emploient, à propos de la résurrection, le mot « semblable » (*mithl*) :",
        },
        {
          b: "cartes",
          items: [
            { titre: "Coran 17:99", t: "أَوَلَمْ يَرَوْا۟ أَنَّ ٱللَّهَ ٱلَّذِى خَلَقَ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضَ قَادِرٌ عَلَىٰٓ أَن يَخْلُقَ مِثْلَهُمْ وَجَعَلَ لَهُمْ أَجَلًا لَّا رَيْبَ فِيهِ فَأَبَى ٱلظَّٰلِمُونَ إِلَّا كُفُورًا. Traduction : « N'ont-ils pas vu que Dieu, qui a créé les cieux et la terre, est capable de créer leurs semblables ? Il leur a fixé un terme, sur lequel il n'y a aucun doute ; mais les injustes s'obstinent dans l'incroyance. »" },
            { titre: "Coran 36:81", t: "أَوَلَيْسَ ٱلَّذِى خَلَقَ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضَ بِقَٰدِرٍ عَلَىٰٓ أَن يَخْلُقَ مِثْلَهُم بَلَىٰ وَهُوَ ٱلْخَلَّٰقُ ٱلْعَلِيمُ. Traduction : « Celui qui a créé les cieux et la terre n'est-Il pas capable de créer leurs semblables ? Si, et Il est le Grand Créateur, l'Omniscient. »" },
            { titre: "Coran 56:60-62", t: "نَحْنُ قَدَّرْنَا بَيْنَكُمُ ٱلْمَوْتَ وَمَا نَحْنُ بِمَسْبُوقِينَ ۝ عَلَىٰٓ أَن نُّبَدِّلَ أَمْثَٰلَكُمْ وَنُنشِئَكُمْ فِى مَا لَا تَعْلَمُونَ ۝ وَلَقَدْ عَلِمْتُمُ ٱلنَّشْأَةَ ٱلْأُولَىٰ فَلَوْلَا تَذَكَّرُونَ. Traduction : « C'est Nous qui avons fixé la mort parmi vous, et rien ne Nous empêche de vous remplacer par vos semblables et de vous faire naître en une forme que vous ne connaissez pas. Vous connaissez pourtant la première naissance : pourquoi ne réfléchissez-vous pas ? »" },
          ],
        },
        {
          b: "p",
          t: "Faut-il en conclure que le ressuscité n'est qu'un semblable du défunt ? La plupart des exégètes lisent 17:99 et 36:81 comme un argument **a fortiori** : Celui qui a créé les cieux et la terre, plus grands que l'homme, peut créer des êtres comme eux, c'est-à-dire les **recréer** ; le verset répond à ceux qui jugent la résurrection impossible, et le mot « semblable » désigne la nouvelle création de ces mêmes hommes. Pour 56:61, les exégètes proposent plusieurs lectures : changer vos formes, ou vous remplacer par d'autres semblables à vous. Certains théologiens, et plus tard Mullā Ṣadrā, ont tiré de ces versets que le **corps** ressuscité peut être un semblable du corps d'avant, l'identité de la personne étant portée par l'âme. Les deux lectures s'accordent sur l'essentiel : c'est bien la même personne qui est rétribuée.",
        },
        {
          b: "h",
          t: "La théorie de la réplique (Hick, 1976)",
        },
        {
          b: "p",
          t: "John Hick (*Death and Eternal Life*, 1976) propose une théorie de la **réplique**. Imagine qu'un certain John Smith disparaisse soudain d'une conférence à Londres et qu'au même instant un homme exactement semblable, avec ses souvenirs et son caractère, apparaisse à New York. Après examen, ses proches finiraient par dire que c'est John Smith. De même, à sa mort, Dieu pourrait créer, dans un autre monde, une réplique de la personne, qui serait cette personne.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'objection de la duplication", t: "Si Dieu peut faire une réplique, Il peut en faire deux. Les deux ne peuvent pas être John Smith, car elles seraient identiques entre elles ; et rien ne fait de l'une plutôt que de l'autre le vrai John Smith. Donc même la réplique unique n'est pas John Smith : c'est l'argument de Williams (voir « L'identité personnelle : mémoire, corps, cerveau, animal »)." },
            { titre: "La réponse « seulement une »", t: "Hick peut répondre que, si une seule réplique existe, rien ne lui manque pour être la personne : c'est la clause de non-ramification. Mais alors l'identité dépend de l'absence d'une seconde réplique, ce qui viole le principe « seulement x et y » (voir « Parfit : fission, téléportation et ce qui compte »)." },
            { titre: "La réponse théologique", t: "Le théologien peut répondre que la question « laquelle serait le vrai ? » ne se pose pas : Dieu ne crée pas deux répliques, et ce qui fait que le ressuscité est cette personne n'est pas seulement sa ressemblance, mais l'âme qu'Il lui rend, ou, pour l'ashʿarite qui ne pose pas d'âme séparée, la science et la volonté divines qui visent **cette** personne-ci (voir « Le même et l'autre dans le kalām et la falsafa »)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "« Leurs semblables » (17:99, 36:81) : un argument a fortiori pour la recréation ; 56:61 : plusieurs lectures.",
            "Le corps ressuscité peut être un semblable ; la personne rétribuée est la même (âme, ou science et volonté divines).",
            "Hick (1976) : la réplique ; objection de la duplication ; réponses : non-ramification, ou identité fondée sur l'âme ou sur la visée divine.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "contemporains",
      titre: "Les débats contemporains",
      blocs: [
        {
          b: "p",
          t: "Les philosophes chrétiens d'aujourd'hui ont repris la question avec les outils de la métaphysique de la persistance. Le débat le plus vif oppose ceux qui pensent qu'une personne est un être **matériel** (un animal, ou un être constitué par un animal) et ceux qui affirment une âme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Van Inwagen (1978) : le problème pour le matérialiste", t: "Dans « The Possibility of Resurrection » (1978), Peter van Inwagen, matérialiste et chrétien, soutient que Dieu ne pourrait pas rendre l'existence à un homme dont les atomes ont été dispersés, en les rassemblant : ce serait un nouvel homme, fait des mêmes atomes, comme un manuscrit brûlé recopié n'est pas le manuscrit d'origine. Un organisme persiste par la continuité de sa vie. Il suggère, à titre de possibilité, que Dieu pourrait préserver le corps (ou son noyau) au moment de la mort et laisser à sa place un simulacre qui pourrit." },
            { titre: "Zimmerman (1999) : l'ascenseur qui tombe", t: "Dean Zimmerman (« The Compatibility of Materialism and Survival : The “Falling Elevator” Model », 1999) imagine qu'au moment de la mort chaque particule du corps se divise en deux : l'une reste et forme le cadavre ; l'autre est transportée dans le monde de la résurrection, et une **continuité causale immanente** relie le corps vivant au corps ressuscité. Comme le personnage de dessin animé qui saute de l'ascenseur au moment où il s'écrase, la personne échappe à la mort sans que son cadavre disparaisse. Le modèle est une hypothèse de possibilité, non une description de ce qui arrive." },
            { titre: "Corcoran et Baker : la constitution", t: "Kevin Corcoran (*Rethinking Human Nature*, 2006) et Lynne Rudder Baker défendent la vue de la constitution (voir « L'identité personnelle : mémoire, corps, cerveau, animal »). Pour Baker, ce qui fait la personne est sa **perspective en première personne** : Dieu peut faire en sorte que la même perspective soit constituée par un corps de résurrection, même fait d'une autre matière. Corcoran insiste sur une forme de continuité causale entre le corps d'avant et celui d'après." },
            { titre: "Swinburne : l'âme", t: "Richard Swinburne soutient que l'âme porte l'identité personnelle (voir « Parfit : fission, téléportation et ce qui compte ») ; la résurrection consiste alors en ce que Dieu donne à l'âme un nouveau corps, et la question de la matière perd son importance. C'est, en substance, la troisième voie d'al-Ghazālī." },
            { titre: "Parfit : la question est vide", t: "Pour un réductionniste comme Parfit, si Dieu crée un être psychologiquement continu avec moi, la question « est-ce moi ou une réplique ? » est vide ; ce qui compte (la relation R) serait préservé. Le croyant objecte que la rétribution porte sur la personne même, non sur un continuateur (Coran 16:111, cité dans ce chapitre-là)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Van Inwagen (1978) : rassembler les atomes dispersés ne ferait qu'un nouvel homme ; Dieu pourrait préserver le corps et laisser un simulacre.",
            "Zimmerman (1999) : chaque particule se divise à la mort ; continuité causale immanente (l'ascenseur qui tombe).",
            "Corcoran, Baker : la constitution, la même perspective en première personne. Swinburne : l'âme. Parfit : question vide.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "science-divine",
      titre: "La science et la puissance de Dieu ; bilan",
      blocs: [
        {
          b: "p",
          t: "Les solutions précédentes cherchent toutes un **porteur** de l'identité à travers la mort : l'âme, des parties préservées, une continuité causale. Le Coran ajoute un élément que la philosophie laïque ne peut pas invoquer : la science de Dieu.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Coran 50:4", t: "قَدْ عَلِمْنَا مَا تَنقُصُ ٱلْأَرْضُ مِنْهُمْ وَعِندَنَا كِتَٰبٌ حَفِيظٌۢ. Traduction : « Nous savons ce que la terre retranche d'eux, et Nous avons un Livre qui conserve tout. » Le verset répond directement à l'objection de 50:3 : la dispersion des corps n'est pas une perte d'information pour Dieu. Ce que la terre a « mangé » de chacun est connu et consigné." },
            { titre: "La science comme fondement de l'identité", t: "Pour l'ashʿarite, qui n'a pas besoin d'une essence établie dans le non-être, ce qui fait que le ressuscité est **cette** personne-ci peut être la science et la volonté de Dieu, qui la visent elle, et non une autre (voir « Le même et l'autre dans le kalām et la falsafa »). L'objection de la duplication ne porte pas : même si Dieu créait deux êtres semblables, Il saurait lequel Il fait revenir." },
            { titre: "La puissance", t: "L'argument par la première création (17:51, 30:27, 36:79) montre la **possibilité** de la résurrection : ce qui a pu être fait une fois peut l'être une seconde. Il ne dit pas, à lui seul, ce qui fait l'identité du ressuscité ; c'est la science de Dieu, et l'âme pour ceux qui l'affirment, qui y répondent." },
          ],
        },
        {
          b: "h",
          t: "Bilan des positions",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'âme qui survit (Avicenne pour le retour spirituel, al-Ghazālī, Rāzī, Thomas, Swinburne)", t: "Avantage : le porteur de l'identité ne périt pas ; la matière du corps importe peu. Difficulté : il faut établir l'existence et la survie de l'âme, et répondre à Parfit." },
            { titre: "Les parties originelles (kalām)", t: "Avantage : une résurrection du même corps, au sens fort. Difficulté : il faut admettre un noyau matériel préservé, et Dieu doit le soustraire au mélange." },
            { titre: "La recréation (kalām, contre Avicenne)", t: "Avantage : aucune condition sur ce qui demeure. Difficulté : le retour du non-existant lui-même, et l'objection du semblable ; la réponse repose sur la science et la volonté divines." },
            { titre: "La continuité matérielle (van Inwagen, Zimmerman)", t: "Avantage : compatible avec le matérialisme. Difficulté : des hypothèses ad hoc (le simulacre, la division des particules)." },
            { titre: "La réplique (Hick, Parfit)", t: "Avantage : simplicité. Difficulté : la duplication ; et pour le croyant, la rétribution d'un double ne serait pas celle de la personne." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "La tradition islamique affirme la résurrection des corps comme un article de foi connu par la révélation. La philosophie n'a pas à la démontrer ; elle aide à montrer qu'elle n'est pas impossible, et à préciser ce qu'on affirme. Le débat montre que la position la plus robuste combine plusieurs éléments que le Coran mentionne : la puissance (la première création), la **science** (50:4 : rien de ce que la terre retranche n'échappe à Dieu), et un porteur de l'identité (l'âme pour la plupart des théologiens postérieurs, les parties originelles pour d'autres). L'objection « ce ne serait qu'un semblable » repose sur une conception de l'identité qui exige un lien observable ; or ce qui fonde l'identité n'a pas à être observable par nous.",
        },
        {
          b: "retenir",
          t: [
            "50:4 : Dieu sait ce que la terre retranche des morts ; la dispersion n'est pas une perte pour Lui.",
            "La puissance montre la possibilité ; la science (et l'âme) fondent l'identité du ressuscité.",
            "Cinq positions, chacune avec son avantage et sa difficulté ; la plus robuste combine puissance, science et porteur de l'identité.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    { id: "e01", niveau: 1, notions: ["survie"], type: "qcm", question: "Pourquoi la question de l'identité du ressuscité est-elle importante pour la rétribution ?",
      options: [
        o("Parce que si le ressuscité n'était qu'un double du défunt, ce ne serait pas celui qui a agi qui serait récompensé ou puni", "La rétribution suppose l'identité de l'agent et du rétribué.", true),
        o("Parce que les doubles ne peuvent pas souffrir", "Un double pourrait souffrir ; ce ne serait pas la bonne personne."),
        o("Parce que la rétribution ne concerne que l'âme", "La question se pose aussi pour le corps."),
        o("Elle n'a aucune importance", "Elle est centrale."),
      ] },
    { id: "e02", niveau: 1, notions: ["maad"], type: "qcm", question: "Que désigne le *maʿād* dans la théologie islamique ?",
      options: [
        o("Le retour : la résurrection et le passage à la vie future", "Le mot vient de la racine qui signifie revenir.", true),
        o("La création du monde", "C'est le *ḥudūth*."),
        o("La prophétie", "Ce n'est pas le sens."),
        o("Le pèlerinage", "Ce n'est pas le sens."),
      ] },
    { id: "e03", niveau: 1, notions: ["maad"], type: "qcm", question: "Quelle est la réponse coranique la plus fréquente à l'objection des os réduits en poussière ?",
      options: [
        o("Celui qui a créé une première fois peut créer de nouveau", "17:51, 30:27, 36:79.", true),
        o("Les os ne se décomposent jamais", "Le Coran ne le dit pas."),
        o("La résurrection est seulement spirituelle", "Le Coran affirme la résurrection des corps."),
        o("Les os seront remplacés par de la pierre", "C'est une figure de l'objection, non la réponse."),
      ] },
    { id: "e04", niveau: 1, notions: ["ghazali"], type: "qcm", question: "Dans quelle œuvre al-Ghazālī réfute-t-il la négation de la résurrection des corps par les philosophes ?",
      options: [
        o("L'*Incohérence des philosophes* (*Tahāfut al-falāsifa*), vingtième question", "C'est l'une des trois thèses qu'il juge contraires à la foi.", true),
        o("La *Revivification des sciences de la religion*", "Ce n'est pas le lieu de cette réfutation."),
        o("La *Risāla al-Aḍḥawiyya*", "C'est une épître d'Avicenne."),
        o("Le *Shifāʾ*", "C'est une somme d'Avicenne."),
      ] },
    { id: "e05", niveau: 1, notions: ["mangeur"], type: "qcm", question: "Que sont les parties originelles (*al-ajzāʾ al-aṣliyya*) ?",
      options: [
        o("Un noyau de parties présentes dès le début de la vie, qui demeurent malgré la nutrition et que Dieu préserve", "Elles ne deviennent jamais les parties originelles d'un autre.", true),
        o("Les os seuls", "Ce n'est pas la définition."),
        o("L'âme", "Les parties originelles sont matérielles."),
        o("Les parties acquises par la nourriture", "Ce sont les parties surajoutées."),
      ] },
    { id: "e06", niveau: 1, notions: ["semblable"], type: "qcm", question: "Quelle est la théorie de John Hick (1976) ?",
      options: [
        o("Dieu pourrait créer, dans un autre monde, une réplique exacte de la personne, qui serait cette personne", "Avec l'exemple de John Smith qui disparaît à Londres et apparaît à New York.", true),
        o("L'âme se réincarne sur terre", "Ce n'est pas sa théorie."),
        o("Il n'y a pas de vie après la mort", "Hick défend une vie après la mort."),
        o("Les atomes sont rassemblés", "C'est la conception que critique van Inwagen."),
      ] },
    { id: "e07", niveau: 1, notions: ["science-divine"], type: "vraifaux", affirmation: "Coran 50:4 répond à l'objection de la dispersion des corps en affirmant que Dieu sait ce que la terre retranche d'eux.", juste: true,
      pourquoi: "« Nous savons ce que la terre retranche d'eux, et Nous avons un Livre qui conserve tout. » La dispersion n'est pas une perte d'information pour Dieu." },
    { id: "e08", niveau: 1, notions: ["contemporains"], type: "qcm", question: "Comment s'appelle le modèle de Dean Zimmerman (1999) ?",
      options: [
        o("Le modèle de l'ascenseur qui tombe", "Chaque particule se divise à la mort ; la personne « saute » dans le monde de la résurrection.", true),
        o("Le modèle du téléporteur", "C'est un cas de Parfit."),
        o("Le modèle du plus proche continuateur", "C'est Nozick."),
        o("Le modèle de la réplique", "C'est Hick."),
      ] },
    // ── niveau 2
    { id: "e09", niveau: 2, notions: ["survie"], type: "qcm", question: "Quel principe de Locke rend problématique une existence interrompue ?",
      options: [
        o("Une chose ne peut avoir deux commencements d'existence", "Ce qui commence d'exister à la résurrection serait alors une autre chose.", true),
        o("La personne est un terme de tribunal", "C'est un autre principe de Locke."),
        o("La conscience fait l'identité", "Ce n'est pas le principe en cause ici."),
        o("Les masses d'atomes changent", "Ce n'est pas le principe."),
      ] },
    { id: "e10", niveau: 2, notions: ["maad"], type: "qcm", question: "Que contient le récit de l'homme qui passa près d'une ville en ruine (2:259) pour la question de l'identité ?",
      options: [
        o("Un même homme mort cent ans puis ressuscité, la continuité de sa conscience (il croit avoir dormi un jour) et la reconstitution du corps", "Les trois éléments du problème sont réunis.", true),
        o("Un homme qui ne meurt pas", "Il meurt cent ans."),
        o("Une réplique de l'homme", "Le texte dit que Dieu le ressuscita, lui."),
        o("Une transmigration de l'âme", "Il ne s'agit pas d'un autre corps."),
      ] },
    { id: "e11", niveau: 2, notions: ["maad"], type: "qcm", question: "Quel mot de 30:27 est à l'origine du terme *iʿāda* (« retour ») des théologiens ?",
      options: [
        o("*Yuʿīdu* : « Il la refait, la fait revenir »", "Dieu commence la création, puis la refait.", true),
        o("*Yabdaʾu* : « Il commence »", "C'est le premier verbe, celui de la première création."),
        o("*Ahwan* : « plus facile »", "C'est un adjectif."),
        o("*Al-ʿazīz* : « le Puissant »", "C'est un nom divin."),
      ] },
    { id: "e12", niveau: 2, notions: ["ghazali"], type: "qcm", question: "Que soutient Avicenne dans *al-Risāla al-Aḍḥawiyya* ?",
      options: [
        o("Que le retour véritable est spirituel, et que les descriptions corporelles sont des images pour la foule", "Ailleurs, il dit que le retour corporel est connu par la Loi.", true),
        o("Que la résurrection des corps est démontrable", "Il ne le soutient pas."),
        o("Que l'âme périt avec le corps", "Il tient l'âme pour immortelle."),
        o("Que les parties originelles sont préservées", "C'est une thèse du kalām."),
      ] },
    { id: "e13", niveau: 2, notions: ["ghazali"], type: "qcm", question: "Quelle conception du retour al-Ghazālī juge-t-il possible dans la vingtième question ?",
      options: [
        o("Le retour de l'âme, qui a survécu, à un corps, fait de la même matière ou d'une autre", "L'homme est homme par son âme, non par la matière.", true),
        o("Le retour de l'âme seule, sans corps", "Il défend la résurrection des corps."),
        o("Le retour du corps seul, sans âme", "Ce n'est pas sa position."),
        o("Aucune", "Il en juge une possible."),
      ] },
    { id: "e14", niveau: 2, notions: ["mangeur"], type: "qcm", question: "Que répond Augustin (*La Cité de Dieu*, XXII, 20) à l'objection du mangeur et du mangé ?",
      options: [
        o("La chair mangée sera rendue à celui en qui elle est d'abord devenue chair humaine : le mangeur ne l'avait qu'empruntée", "Ce qui manque au mangeur, Dieu le suppléera.", true),
        o("La chair humaine n'est pas assimilée", "C'est la réponse d'Athénagore."),
        o("L'âme seule ressuscite", "Augustin affirme la résurrection de la chair."),
        o("Les deux ressusciteront incomplets", "Ce n'est pas sa réponse."),
      ] },
    { id: "e15", niveau: 2, notions: ["semblable"], type: "qcm", question: "Comment la plupart des exégètes lisent-ils « capable de créer leurs semblables » (17:99, 36:81) ?",
      options: [
        o("Comme un argument a fortiori : Celui qui a créé les cieux et la terre peut créer des êtres comme eux, c'est-à-dire les recréer", "Le verset répond à ceux qui jugent la résurrection impossible.", true),
        o("Comme l'annonce qu'un autre peuple sera ressuscité", "Ce n'est pas la lecture dominante."),
        o("Comme la négation de la résurrection", "Le verset l'affirme."),
        o("Comme une allusion à la réincarnation", "Ce n'est pas la lecture."),
      ] },
    { id: "e16", niveau: 2, notions: ["contemporains"], type: "qcm", question: "Pourquoi van Inwagen (1978) juge-t-il insuffisant le rassemblement des atomes dispersés ?",
      options: [
        o("Parce qu'un organisme persiste par la continuité de sa vie : rassembler ses atomes ferait un nouvel homme, comme on recopie un manuscrit brûlé", "D'où sa suggestion du simulacre.", true),
        o("Parce que les atomes n'existent pas", "Ce n'est pas l'argument."),
        o("Parce que l'âme seule compte", "Il est matérialiste."),
        o("Parce que Dieu ne peut pas rassembler des atomes", "L'argument porte sur l'identité, non sur la puissance."),
      ] },
    // ── niveau 3
    { id: "e17", niveau: 3, notions: ["survie", "semblable"], type: "qcm", question: "Dans l'exemple de la montre démontée, pourquoi hésite-t-on si l'horloger a fabriqué des pièces neuves ?",
      options: [
        o("Parce qu'on n'a plus les mêmes pièces, seulement des pièces semblables : la montre pourrait être une réplique", "La continuité matérielle soutenait l'intuition d'une même montre.", true),
        o("Parce que les pièces neuves sont meilleures", "Ce n'est pas la raison de l'hésitation."),
        o("Parce que la montre ne fonctionne plus", "Le cas suppose qu'elle fonctionne."),
        o("Parce que l'horloger a changé", "Ce n'est pas la question."),
      ] },
    { id: "e18", niveau: 3, notions: ["ghazali"], type: "qcm", question: "Quel argument al-Ghazālī donne-t-il pour montrer que la matière du corps importe peu ?",
      options: [
        o("Pendant la vie déjà, la matière du corps change entièrement (de l'enfance à la vieillesse), et l'homme reste le même", "C'est donc l'âme qui fait l'identité.", true),
        o("La matière est une illusion", "Il ne le soutient pas."),
        o("Le corps ressuscité est spirituel", "Il défend un corps."),
        o("Dieu crée la matière à chaque instant", "Ce n'est pas l'argument employé ici."),
      ] },
    { id: "e19", niveau: 3, notions: ["ghazali"], type: "qcm", question: "Pourquoi al-Ghazālī n'a-t-il pas besoin, dans la vingtième question, de trancher le débat sur le retour du non-existant ?",
      options: [
        o("Parce qu'il argumente à partir de la thèse des philosophes eux-mêmes : l'âme survit, donc il n'est pas impossible de la rendre à un corps", "Leur négation ne suit pas de leurs propres prémisses.", true),
        o("Parce qu'il accepte l'argument d'Avicenne", "Il n'a pas à l'accepter."),
        o("Parce qu'il nie l'âme", "Il raisonne à partir de leur thèse sur l'âme."),
        o("Parce que la question n'a pas de sens", "Il ne le dit pas."),
      ] },
    { id: "e20", niveau: 3, notions: ["mangeur"], type: "qcm", question: "Comment la distinction des parties originelles et surajoutées résout-elle l'objection du mangeur et du mangé ?",
      options: [
        o("Ce qui passe du mangé au mangeur n'est chez le mangeur qu'une partie surajoutée ; elle revient au mangé, et rien d'essentiel ne manque au mangeur", "Les parties originelles de chacun ne deviennent jamais celles d'un autre.", true),
        o("En niant que l'homme puisse en manger un autre", "La distinction ne nie pas le fait."),
        o("En partageant les parties entre les deux", "Ce n'est pas la réponse."),
        o("En niant la résurrection du mangeur", "Les deux ressuscitent."),
      ] },
    { id: "e21", niveau: 3, notions: ["mangeur"], type: "qcm", question: "Pourquoi la position de Thomas d'Aquin sur le corps ressuscité rejoint-elle celle d'al-Ghazālī ?",
      options: [
        o("Pour les deux, l'âme porte l'identité, et il n'est pas nécessaire que toute la matière du corps soit la même", "Thomas fait de l'âme la forme du corps.", true),
        o("Les deux nient la résurrection des corps", "Les deux l'affirment."),
        o("Les deux défendent les parties originelles", "Ce n'est pas le point commun."),
        o("Les deux sont réductionnistes", "Ni l'un ni l'autre."),
      ] },
    { id: "e22", niveau: 3, notions: ["semblable"], type: "qcm", question: "Quelle objection fait-on à la théorie de la réplique de Hick ?",
      options: [
        o("Si Dieu peut faire une réplique, Il peut en faire deux ; elles ne peuvent pas être toutes deux la personne, et rien ne fait de l'une la vraie", "C'est l'argument de la duplication de Williams.", true),
        o("Une réplique ne peut pas avoir de souvenirs", "Le cas suppose qu'elle en a."),
        o("Hick nie l'existence de Dieu", "Il est croyant."),
        o("Une réplique serait toujours imparfaite", "Le cas suppose une réplique exacte."),
      ] },
    { id: "e23", niveau: 3, notions: ["contemporains"], type: "qcm", question: "Selon Baker, qu'est-ce qui garantit que le ressuscité est la même personne ?",
      options: [
        o("La même perspective en première personne, que Dieu peut faire constituer par un corps de résurrection", "Même si ce corps est fait d'une autre matière.", true),
        o("Les mêmes atomes", "Ce n'est pas son critère."),
        o("La même âme immatérielle", "Baker n'est pas dualiste."),
        o("Le même nom", "Ce n'est pas un critère."),
      ] },
    { id: "e24", niveau: 3, notions: ["science-divine"], type: "qcm", question: "Que montre, à lui seul, l'argument par la première création ?",
      options: [
        o("La possibilité de la résurrection ; non, à lui seul, ce qui fait l'identité du ressuscité", "La science de Dieu, et l'âme pour ceux qui l'affirment, y répondent.", true),
        o("Que le ressuscité est une réplique", "Il ne dit pas cela."),
        o("Que l'âme existe", "Il ne porte pas sur l'âme."),
        o("Que la résurrection est spirituelle", "Il porte sur la recréation."),
      ] },
    // ── niveau 4
    { id: "e25", niveau: 4, notions: ["mangeur"], type: "validite", premisses: ["∀x∀y∀z((Exy ∧ Exz) → y = z)", "Epa", "Epb"], conclusion: "a = b",
      explication: "Valide. Si aucune particule n'est partie originelle de deux hommes distincts, et si p est partie originelle de a et de b, alors a = b. Avec a et b distincts (le mangeur et le mangé), les trois prémisses ne peuvent être vraies ensemble : c'est pourquoi les théologiens nient qu'une même particule soit partie originelle des deux." },
    { id: "e26", niveau: 4, notions: ["mangeur"], type: "validite", premisses: ["∀x∀y∀z((Exy ∧ Exz) → y = z)", "a ≠ b"], conclusion: "¬(Epa ∧ Epb)",
      explication: "Valide : c'est la forme de la réponse du kalām. Si la relation « être partie originelle de » ne relie une particule qu'à un seul homme, aucune particule n'est partie originelle à la fois du mangeur et du mangé." },
    { id: "e27", niveau: 4, notions: ["semblable"], type: "validite", premisses: ["r = j", "s = j"], conclusion: "r = s",
      explication: "Valide. Si deux répliques r et s étaient toutes deux John Smith (j), elles seraient identiques entre elles ; or ce sont deux êtres. C'est l'objection de la duplication contre la théorie de Hick." },
    { id: "e28", niveau: 4, notions: ["semblable", "science-divine"], type: "qcm", question: "Pourquoi l'objection de la duplication ne porte-t-elle pas contre l'ashʿarite qui fonde l'identité sur la science et la volonté divines ?",
      options: [
        o("Parce que, même si Dieu créait deux êtres semblables, Il saurait lequel Il fait revenir : l'identité n'est pas fondée sur la seule ressemblance", "La visée divine distingue ce que la ressemblance ne distingue pas.", true),
        o("Parce que l'ashʿarite nie la transitivité", "Il ne la nie pas."),
        o("Parce que l'ashʿarite affirme deux ressuscités pour chacun", "Ce n'est pas sa thèse."),
        o("Parce que la duplication est impossible logiquement", "Elle n'est pas impossible logiquement ; la réponse est ailleurs."),
      ] },
    { id: "e29", niveau: 4, notions: ["contemporains"], type: "qcm", question: "Qu'est-ce que la « continuité causale immanente » dans le modèle de Zimmerman ?",
      options: [
        o("Le lien causal direct entre les états du corps vivant et ceux du corps ressuscité, sans intervention qui fabrique une copie de l'extérieur", "C'est ce qui distingue, selon lui, la survie d'une réplique.", true),
        o("Le lien entre l'âme et Dieu", "Ce n'est pas le sens."),
        o("La ressemblance des deux corps", "La ressemblance seule ne suffit pas pour lui."),
        o("La mémoire du ressuscité", "Ce n'est pas le sens technique."),
      ] },
    { id: "e30", niveau: 4, notions: ["semblable"], type: "qcm", question: "Pourquoi la clause « une seule réplique » ne sauve-t-elle pas facilement la théorie de Hick ?",
      options: [
        o("Parce que l'identité dépendrait de l'absence d'une seconde réplique, ce qui viole le principe « seulement x et y »", "Ce qui arrive à un tiers ne devrait pas décider de mon identité.", true),
        o("Parce qu'une seule réplique est impossible", "Elle est possible dans l'hypothèse."),
        o("Parce que Hick l'a refusée", "Ce n'est pas la raison."),
        o("Parce que les répliques n'ont pas d'âme", "Ce n'est pas l'objection."),
      ] },
    { id: "e31", niveau: 4, notions: ["maad"], type: "qcm", question: "Que peut-on dire de la lecture de 75:4 (« jusqu'au bout de ses doigts ») comme allusion aux empreintes digitales ?",
      options: [
        o("C'est une lecture moderne ; les exégètes anciens y lisaient la reconstitution des plus petits os ; la première lecture suffit à l'argument", "La reconstitution de l'individu dans son détail.", true),
        o("C'est la lecture unanime des exégètes anciens", "Ils y lisaient plutôt les os des doigts."),
        o("Elle contredit le verset", "Elle ne le contredit pas."),
        o("Le verset ne parle pas de doigts", "Il parle des *banān*."),
      ] },
    { id: "e32", niveau: 4, notions: ["ghazali", "contemporains"], type: "qcm", question: "À quelle position contemporaine correspond le mieux la troisième voie d'al-Ghazālī ?",
      options: [
        o("À celle de Swinburne : l'âme porte l'identité, Dieu lui donne un corps", "La question de la matière perd son importance.", true),
        o("À celle de van Inwagen", "Il est matérialiste."),
        o("À celle de Zimmerman", "Son modèle est matérialiste."),
        o("À celle de Parfit", "Parfit est réductionniste."),
      ] },
    // ── niveau 5
    { id: "e33", niveau: 5, notions: ["survie", "semblable"], type: "qcm", question: "Le principe de Locke (pas deux commencements d'existence) et l'argument du temps d'Avicenne contre le retour du non-existant ont un point commun. Lequel ?",
      options: [
        o("Tous deux lient l'identité d'une chose à son unique commencement, ce qui exclut qu'elle recommence d'exister", "D'où la difficulté pour une existence interrompue.", true),
        o("Tous deux affirment la résurrection des corps", "Ce n'est pas leur point commun."),
        o("Tous deux nient l'âme", "Avicenne l'affirme."),
        o("Aucun point commun", "Ils visent la même difficulté."),
      ] },
    { id: "e34", niveau: 5, notions: ["mangeur", "contemporains"], type: "qcm", question: "Les parties originelles du kalām et le « noyau » que van Inwagen suggère de préserver ont un point commun. Lequel ?",
      options: [
        o("Tous deux cherchent un élément matériel qui demeure à travers la mort et porte l'identité du corps", "Avec la même difficulté : il faut supposer une préservation divine particulière.", true),
        o("Tous deux sont des âmes", "Ce sont des éléments matériels."),
        o("Tous deux nient la résurrection", "Tous deux veulent la rendre possible."),
        o("Aucun", "La stratégie est la même."),
      ] },
    { id: "e35", niveau: 5, notions: ["science-divine"], type: "qcm", question: "Pourquoi l'objection « ce ne serait qu'un semblable » repose-t-elle, selon le bilan, sur une conception contestable de l'identité ?",
      options: [
        o("Parce qu'elle exige un lien observable par nous, alors que ce qui fonde l'identité n'a pas à être observable", "C'est la distinction de la question épistémique et de la question ontologique.", true),
        o("Parce qu'elle nie la logique", "Elle emploie la logique."),
        o("Parce qu'elle affirme l'âme", "Elle ne l'affirme pas."),
        o("Parce qu'elle ignore le Coran", "Ce n'est pas la raison donnée."),
      ] },
    { id: "e36", niveau: 5, notions: ["semblable", "ghazali"], type: "qcm", question: "Comment peut-on accorder la lecture « le corps ressuscité est un semblable » et l'affirmation que c'est la même personne qui est rétribuée ?",
      options: [
        o("En distinguant l'identité du corps (qui peut être un semblable) et celle de la personne (portée par l'âme)", "C'est la voie d'al-Ghazālī et de Mullā Ṣadrā.", true),
        o("C'est impossible", "La distinction les accorde."),
        o("En niant l'âme", "C'est l'âme qui permet l'accord."),
        o("En disant que la rétribution porte sur le semblable", "Elle porte sur la même personne."),
      ] },
    { id: "e37", niveau: 5, notions: ["contemporains", "science-divine"], type: "qcm", question: "Que reproche-t-on aux modèles de van Inwagen et de Zimmerman ?",
      options: [
        o("D'être des hypothèses ad hoc (le simulacre, la division des particules), présentées comme possibles mais sans appui indépendant", "Leurs auteurs les présentent comme des preuves de possibilité.", true),
        o("D'être des théories dualistes", "Ce sont des modèles matérialistes."),
        o("De nier la résurrection", "Ils veulent la rendre possible."),
        o("D'être des réductionnismes à la Parfit", "Ils cherchent une identité au sens strict."),
      ] },
    { id: "e38", niveau: 5, notions: ["ghazali", "survie"], type: "qcm", question: "Quel est le point de logique de la vingtième question d'al-Ghazālī ?",
      options: [
        o("La conclusion des philosophes (« le retour des corps est impossible ») ne suit pas de leurs propres prémisses (l'âme survit)", "Une réfutation interne, qui ne présuppose pas les thèses d'al-Ghazālī.", true),
        o("Que la résurrection se démontre sans révélation", "Il la tient pour connue par la révélation."),
        o("Que les philosophes nient l'âme", "Ils l'affirment."),
        o("Que la logique ne vaut pas en théologie", "Il emploie la logique."),
      ] },
    { id: "e39", niveau: 5, notions: ["maad", "science-divine"], type: "qcm", question: "En quoi 50:3-4 forme-t-il un couple objection-réponse ?",
      options: [
        o("50:3 rapporte l'objection (« devenus poussière, ce serait un retour bien improbable ») ; 50:4 répond que Dieu sait ce que la terre retranche d'eux", "La dispersion n'est pas une perte pour Dieu.", true),
        o("Les deux versets rapportent des objections", "Le second répond."),
        o("Les deux versets nient la résurrection", "Le second l'affirme."),
        o("Ils parlent de la création du monde", "Ils parlent de la résurrection."),
      ] },
    { id: "e40", niveau: 5, notions: ["science-divine", "contemporains"], type: "qcm", question: "Selon le bilan, quelle est la position la plus robuste pour un théologien musulman ?",
      options: [
        o("Combiner la puissance (la première création), la science de Dieu (50:4) et un porteur de l'identité (l'âme ou les parties originelles)", "Chacune répond à une partie du problème.", true),
        o("Adopter la théorie de la réplique", "Elle se heurte à la duplication."),
        o("Adopter le réductionnisme de Parfit", "La rétribution porte sur la personne même."),
        o("Renoncer à la résurrection des corps", "Elle est un article de foi."),
      ] },
  ],
};
