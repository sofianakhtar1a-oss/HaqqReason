import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const lieuRaziTheories: Chapitre = {
  id: "lieu-razi-theories",
  titre: "Le lieu selon Rāzī : les théories et leur défense",
  resume:
    "Étude d'Adamson sur Fakhr al-Dīn al-Rāzī : critères d'Avicenne, lieu comme surface ou comme extension, positions d'Aristote, de Platon, d'Abū Bakr al-Rāzī et des mutakallimūn, existence du lieu, défense de l'extension contre l'interpénétration.",
  notions: [
    { id: "sources", nom: "Rāzī et ses trois œuvres sur le lieu : Mabāḥith, Mulakhkhaṣ, Maṭālib" },
    { id: "aristote", nom: "Les définitions aristotéliciennes du lieu et du temps" },
    { id: "vocabulaire", nom: "Vocabulaire : makān, ḥayyiz, faḍāʾ, buʿd, khalāʾ, ẓarf" },
    { id: "criteres", nom: "Les quatre critères d'Avicenne" },
    { id: "familles", nom: "Les trois positions : A1, A2 et B ; lieu immergé ou non" },
    { id: "platon", nom: "Platon, Aristote, al-Kindī et la lecture de Rāzī" },
    { id: "predecesseurs", nom: "Abū Bakr al-Rāzī et Abū l-Barakāt al-Baghdādī" },
    { id: "existence", nom: "L'existence du lieu : l'argument du haut et du bas, le dilemme sceptique" },
    { id: "admonitions", nom: "Les admonitions : colline, qibla, test de survie, indépendance conceptuelle" },
    { id: "interpenetration", nom: "L'objection d'Avicenne : interpénétration et indiscernables" },
    { id: "defense", nom: "La défense de Rāzī : nombre et mesure, densité, ad hominem, individuation" },
    { id: "creation", nom: "Dieu, Créateur du lieu et du temps" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "sources",
      titre: "Rāzī et ses œuvres sur le lieu",
      blocs: [
        {
          b: "p",
          t: "Quand tu dis qu'un livre est « dans » un tiroir, qu'est-ce qui est le lieu du livre : le tiroir tout entier, le creux qu'il remplit, ou la fine paroi de bois qui le touche ? La question paraît futile. Elle a pourtant occupé les plus grands philosophes de l'islam médiéval. Ce chapitre suit l'un d'eux, **Fakhr al-Dīn al-Rāzī** (mort en 606/1209), théologien ashʿarite et philosophe, dans la manière dont il traite du lieu. Il s'appuie sur l'étude de Peter Adamson, « Fakhr al-Dīn al-Rāzī sur le lieu » (*Arabic Sciences and Philosophy* 27, 2017, p. 205-236).",
        },
        {
          b: "p",
          t: "Rāzī est célèbre pour sa critique de la métaphysique d'Avicenne. Adamson montre qu'il critique aussi sa **physique**. Dans son œuvre tardive, il abandonne la définition aristotélicienne du lieu comme limite du corps qui entoure, et défend une thèse que l'on dit « platonicienne » : le lieu est une **extension tridimensionnelle qui subsiste par elle-même**, et que les corps viennent occuper.",
        },
        {
          b: "h",
          t: "Le point de départ : Aristote",
        },
        {
          b: "def",
          titre: "lieu selon Aristote",
          t: [
            "Pour Aristote, le lieu (*topos*) d'un corps est la limite intérieure du corps qui l'enveloppe : *la première limite immobile de ce qui entoure* (Physique IV, 4, 212a20). On parle de **théorie de la surface**.",
            "Exemple : le lieu de l'eau dans un vase est la surface intérieure du vase qui touche l'eau. Conséquence : sans corps contenant, pas de lieu ; le lieu dépend des corps. Avicenne adopte cette définition dans la partie « Physique » du *Shifāʾ* (*La Guérison*).",
          ],
        },
        {
          b: "def",
          titre: "temps selon Aristote",
          t: "Le temps est le *nombre du mouvement selon l'avant et l'après* (Physique IV, 11, 219b2). Il n'est donc pas une réalité indépendante : il apparaît dès qu'il y a des corps capables de mouvement. Lieu et temps sont ainsi, pour un aristotélicien, des conséquences de l'existence des corps mobiles, non des réalités premières.",
        },
        {
          b: "h",
          t: "Dieu, Créateur du lieu et du temps",
        },
        {
          b: "p",
          t: "Dans son grand commentaire du Coran, les *Mafātīḥ al-ghayb* (« Les Clés de l'invisible », appelé aussi *al-Tafsīr al-kabīr*), Rāzī commente la sourate d'ouverture. Voici le verset :",
        },
        {
          b: "p",
          t: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ",
        },
        {
          b: "p",
          t: "« Louange à Allah, Seigneur des mondes. » (Coran 1:2)",
        },
        {
          b: "p",
          t: "Il explique que Dieu est « Seigneur du lieu et du temps », Créateur et dispensateur d'existence des deux. Il ajoute que l'existence de Dieu précède celle de l'espace (*faḍāʾ*), du vide (*farāgh*) et de la localisation (*ḥayyiz*), et que Dieu transcende toute localisation (Tafsīr, éd. du Caire 2012, vol. 1, p. 205).",
        },
        {
          b: "p",
          t: "Un aristotélicien serait surpris. Pour lui, Dieu fait exister le cosmos, et lieu et temps surviennent avec les corps ; Dieu ne les crée pas directement. Rāzī parle comme si lieu et temps étaient des créatures à part entière. Prends garde à ne pas en tirer trop : plus loin dans le même ouvrage, il dit seulement que les choses créées sont « localisées » (*mutaḥayyiz*), à l'exception peut-être des créatures spirituelles. On peut donc y lire une façon de parler large, ou l'annonce de sa théorie tardive d'un espace et d'un temps subsistant par eux-mêmes.",
        },
        {
          b: "rem",
          titre: "Ce que cela apporte à la théologie",
          t: "Pour la théologie islamique, l'enjeu est la **transcendance** : si l'espace est une réalité créée, Dieu en est le Créateur et n'est pas *dans* l'espace. Une théorie de l'espace autosubsistant n'a donc rien d'incompatible avec la création, à condition que cet espace soit lui-même créé. Adamson le souligne : « autosubsistant » ne veut pas dire « incréé ». Rāzī emploie le mot (*qāʾim bi-nafsihi*) pour des substances physiques créées ; l'espace aurait le même degré d'indépendance que les corps qui l'occupent, non davantage. On peut même se demander si l'espace continue d'exister par la puissance de Dieu et non par lui-même ; Rāzī ne pose pas la question ici.",
        },
        {
          b: "h",
          t: "Trois œuvres, deux Rāzī",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les Mabāḥith (jeunesse)", t: "*al-Mabāḥith al-mashriqiyya fī ʿilm al-ilāhiyyāt wa-l-ṭabīʿiyyāt* (« Recherches orientales en science divine et en physique »). Sur le lieu et le vide, sept chapitres (*fuṣūl*) qui reproduisent presque mot à mot la Physique du *Shifāʾ* : lieu et temps aristotéliciens ; sur le temps, il répète qu'il est la grandeur du mouvement." },
            { titre: "Les Maṭālib (œuvre tardive)", t: "*al-Maṭālib al-ʿāliya min al-ʿilm al-ilāhī* (« Les Buts élevés de la science divine »). Le lieu et le temps sont traités au volume 5. Rāzī critique plus qu'il ne reproduit, plaide pour la théorie « platonicienne » et donne des dizaines d'arguments et de contre-arguments, à la manière d'un échange dialectique avec Avicenne." },
            { titre: "Le Mulakhkhaṣ (résumé)", t: "*al-Mulakhkhaṣ fī l-ḥikma* (« Le Résumé de philosophie »). Mêmes arguments, mais conclusion plus aporétique : il établit que le lieu est réel et désignable, soit dimension soit surface, et laisse le lecteur trancher (voir la section « Existence du lieu et vide »). Texte étudié par Adamson dans le manuscrit de Berlin, fol. 89v-92v." },
          ],
        },
        {
          b: "rem",
          t: "Sur l'atomisme et l'hylémorphisme chez Rāzī dans les Maṭālib, Adamson renvoie à l'étude d'A. Setia (*Islam & Science* 4, 2006). Pour la méréologie de Rāzī, voir le chapitre « Composition, coïncidence, et Rāzī » de la logique Méréologie ; pour sa position sur l'atomisme, le chapitre « Création du monde : ḥudūth et qidam » du domaine « Philosophie de la nature ».",
        },
        {
          b: "h",
          t: "Le plan des Maṭālib sur le lieu",
        },
        {
          b: "liste",
          num: true,
          items: [
            "faṣl 1 : les positions rivales (le panorama que ce chapitre présente d'abord) ;",
            "faṣl 2 : l'existence du lieu, traitée brièvement (p. 115-117) ;",
            "faṣl 3 : cinq objections avicenniennes contre un lieu qui serait une extension autosubsistante, avec les réponses de Rāzī ;",
            "faṣl 4 : le lieu est-il espace ? D'abord six rappels (*tanbīhāt*), puis cinq arguments (voir « Le lieu selon Rāzī : l'attaque de la théorie de la surface »).",
            "Le vide, c'est-à-dire un espace que rien n'occupe, est examiné à part dans trois autres chapitres des Maṭālib, hors du cadre de l'étude d'Adamson.",
          ],
        },
        {
          b: "h",
          t: "Le thème du temps en miroir",
        },
        {
          b: "p",
          t: "Rāzī traite le temps comme le lieu. Dans les Maṭālib, il tient pour le plus persuasif de dire que les instants sont **stipulés** (*tawqīt*), c'est-à-dire posés par convention pour coordonner des événements : on se donne rendez-vous « au lever du soleil ». C'est une idée du kalām, qu'Avicenne rejetait. Rāzī soutient aussi que le temps est autosubsistant (*qāʾim bi-dhātihi*), indépendant des corps ; il y voit la doctrine de Platon, qui ressemble à celle d'Abū Bakr al-Rāzī (voir plus bas). Ces points sont développés dans « L'existence du temps selon Rāzī : les preuves et leur critique » (la stipulation) et « Le compte platonicien du temps chez Rāzī » (le temps autosubsistant).",
        },
        {
          b: "h",
          t: "Quelques mots arabes à connaître",
        },
        {
          b: "cartes",
          items: [
            { titre: "makān", t: "Le lieu au sens d'Aristote (*topos*) : l'endroit où se trouve une chose." },
            { titre: "ḥayyiz, mutaḥayyiz", t: "L'emplacement occupé par un corps, dans le vocabulaire du kalām ; *mutaḥayyiz* : ce qui occupe un emplacement, le « localisé »." },
            { titre: "faḍāʾ, buʿd", t: "L'espace ; l'extension, la dimension. Dans les Maṭālib, quand Rāzī parle du lieu comme espace, il emploie faḍāʾ, buʿd et ḥayyiz comme synonymes. Adamson corrige au passage une remarque de J. Walbridge : faḍāʾ n'est pas absent de la langue technique de l'époque, Rāzī l'emploie souvent." },
            { titre: "khalāʾ, farāgh", t: "Le vide : un espace qu'aucun corps n'occupe." },
            { titre: "ẓarf", t: "Le « vase », le récipient. Par métaphore, Rāzī l'emploie pour tout cadre où se produit quelque chose : le lieu pour un corps, le temps pour un événement." },
            { titre: "saṭḥ", t: "La surface ; c'est le mot de Rāzī pour la limite du corps contenant, au centre de la théorie aristotélicienne." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Chez Rāzī, le lieu est une extension tridimensionnelle autosubsistante (*buʿd*, *faḍāʾ*), que le corps vient occuper ; ce n'est pas la surface du contenant.",
            "Les Mabāḥith suivent Avicenne ; les Maṭālib le critiquent ; le Mulakhkhaṣ reste plus hésitant.",
            "Chez Aristote, le lieu et le temps dépendent des corps mobiles ; Rāzī commente un verset en parlant du lieu et du temps comme de créatures de Dieu.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "criteres",
      titre: "Les critères d'Avicenne",
      blocs: [
        {
          b: "p",
          t: "Avant de comparer les théories, Rāzī pose, d'après Avicenne, une règle du jeu : une bonne théorie du lieu doit rendre compte de ce que tout le monde accorde au lieu. Les Maṭālib (p. 111, §1.1) reprennent le passage du *Shifāʾ* (Physique II, 6 et 9), lui-même proche de la Physique d'Aristote (210b34-211a7).",
        },
        {
          b: "def",
          titre: "les quatre critères du lieu",
          t: [
            "Un **lieu** est quelque chose :",
            "(i) **dans lequel** une chose se trouve (il la contient) ;",
            "(ii) **dont** la chose se sépare par le mouvement (on le quitte) ;",
            "(iii) qui **ne peut accueillir en même temps** ni la chose ni une autre (un seul occupant à la fois : l'impénétrabilité) ;",
            "(iv) dans lequel des choses en mouvement **peuvent entrer successivement**.",
          ],
        },
        {
          b: "ex",
          titre: "La cruche",
          t: "Une cruche pleine d'air. On y verse de l'eau : l'air sort. (i) La cruche contient d'abord l'air. (ii) L'air la quitte en s'échappant. (iii) L'air et l'eau ne sont pas ensemble au même endroit. (iv) La même cruche accueille l'air, puis l'eau. À toi de chercher, pour chaque critère, ce que la théorie de la surface et la théorie de l'extension en disent : le critère (iii) est celui qui pose le plus de difficultés à l'extension, comme le montre la dernière section.",
        },
        {
          b: "rem",
          t: "Ces critères sont neutres : ni Aristote ni Platon n'est favorisé. Ils servent de tribunal commun. Un critère proche existe chez les théologiens muʿtazilites de Basra, pour des atomes (Ibn Mattawayh, cité par Dhanani). Suhrawardī évoque aussi la liste d'Avicenne.",
        },
        {
          b: "piege",
          t: "Ne confonds pas le critère (iii) avec un principe général de la matière. Il dit seulement qu'un lieu, à un instant donné, n'accueille qu'un occupant. C'est sur lui que repose l'objection d'Avicenne contre le lieu-extension, et Rāzī y répondra en cherchant ce qui empêche, en réalité, deux corps de se pénétrer (voir la dernière section).",
        },
        {
          b: "retenir",
          t: "Quatre critères : contenir, être quitté, avoir un seul occupant à la fois, recevoir des occupants successifs. Toute théorie du lieu est jugée sur eux.",
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "familles",
      titre: "Les deux familles de théories",
      blocs: [
        {
          b: "p",
          t: "Rāzī ouvre le débat par une petite doxographie (Maṭālib 112-113, §1.3). Elle sert de carte du terrain. Il distingue deux familles.",
        },
        {
          b: "def",
          titre: "famille A et famille B",
          t: [
            "**Famille A** : le lieu est un **espace** (*faḍāʾ*) ou une **extension** (*buʿd*) que le corps traverse ou occupe.",
            "**Famille B** : le lieu est la **limite**, la **surface** (*saṭḥ*) du corps contenant ; c'est la thèse d'Aristote.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "A1 : l'espace pur, sans existence", t: "L'espace est « pur » (*maḥḍ*, *ṣirf*) : un simple concept, un néant dans lequel les corps seraient créés. Rāzī l'attribue aux mutakallimūn. Adamson précise que la position du kalām est en réalité plus nuancée (voir l'étude de Dhanani sur la physique des muʿtazilites de Basra), et que Rāzī la simplifie." },
            { titre: "A2 : l'extension existante et autosubsistante", t: "L'espace existe réellement : c'est une extension tridimensionnelle subsistant par elle-même ; elle devient un « lieu » lorsqu'un corps l'occupe. Rāzī y voit l'avis de Platon et de nombreux philosophes ; c'est la thèse qu'il adopte." },
            { titre: "B : la surface du contenant", t: "Le lieu est la surface intérieure du corps qui entoure. C'est Aristote, tel qu'Avicenne le lit dans le *Shifāʾ*." },
          ],
        },
        {
          b: "p",
          t: "Le vrai débat oppose A2 et B. A1, qui nie que le lieu existe, est réfuté par des arguments que Rāzī emprunte à Avicenne (section « Existence du lieu et vide »).",
        },
        {
          b: "rem",
          titre: "Une question voisine : le vide",
          t: "Il faut séparer deux questions. *Qu'est-ce que le lieu ?* (surface ou espace). *L'espace peut-il rester sans aucun corps ?* Si oui, il y a un vide (*khalāʾ*). On peut défendre un espace réel et nier le vide, comme Aristote nie le vide tout en parlant du lieu. Les partisans du vide répondent oui ; Aristote et Avicenne, non. Rāzī y consacre d'autres chapitres : celui-ci ne s'occupe que de la nature du lieu.",
        },
        {
          b: "h",
          t: "Lieu immergé, lieu non immergé",
        },
        {
          b: "p",
          t: "Abū l-Barakāt al-Baghdādī, dont on parle plus bas, décrit la position B par une image : le lieu aristotélicien ne « s'immerge » pas (*ʿamuqa*) dans le corps qui l'occupe, il ne le pénètre pas de part en part. Il est en contact avec la surface externe du corps, et les deux surfaces restent distinctes. Il n'y a **aucune coïncidence spatiale** entre un lieu de type B et ce qui y est placé.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Lieu non immergé (B)", t: "Deux surfaces en contact : celle du contenant, celle du contenu. Chacune a son extension propre ; aucune ne recouvre l'autre." },
            { titre: "Lieu immergé (A2)", t: "L'extension du lieu s'étend jusque dans le corps : l'extension du corps coïncide avec l'extension de l'espace. C'est ce qui sera attaqué comme « interpénétration »." },
          ],
        },
        {
          b: "p",
          t: "On retrouve exactement la même discussion dans la physique latine du XIIIe siècle (Trifogli, *Oxford Physics in the Thirteenth Century*).",
        },
        {
          b: "h",
          t: "Pourquoi B est séduisant",
        },
        {
          b: "p",
          t: "L'aristotélicien dispose de trois atouts.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Le remplacement.** L'eau chasse l'air de la cruche : la surface de la cruche reste, les occupants changent. Mais A2 le rend compte aussi : l'extension reste, les occupants changent. Rāzī invoque d'ailleurs lui-même le remplacement en faveur de A2 (Maṭālib 145, §4.1.5).",
            "**Le langage.** On dit que l'eau est *dans* le vase ; en grec, qu'on est *dans* la terre quand on se tient sur sa surface (Physique IV, 2, 209a35). B respecte ce « dans ».",
            "**Zénon.** Si le lieu est une extension, il est à son tour *dans* un lieu, d'où une régression sans fin de lieux. Mais une limite est dans le corps dont elle est limite ; elle n'a pas de lieu propre. Aristote et Avicenne (Shifāʾ, Physique II, 9) y voient la parade à Zénon, et pensaient qu'une extension y succomberait.",
          ],
        },
        {
          b: "rem",
          t: "Rāzī reconnaît d'ailleurs lui-même le charme de l'image du « vase » : il dit, métaphoriquement, que le lieu est un *ẓarf*. Mais il en tire un lieu réel, désignable et subsistant, non une simple paroi.",
        },
        {
          b: "retenir",
          t: [
            "A : le lieu est un espace (A1 : sans existence ; A2 : extension autosubsistante). B : le lieu est la surface du contenant.",
            "B ne suppose aucune coïncidence d'extensions ; A2 oui.",
            "Espace réel et vide possible sont deux questions distinctes.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "platon",
      titre: "Platon, Aristote et al-Kindī",
      blocs: [
        {
          b: "p",
          t: "La famille A2 se rattache à Platon, mais le Platon que Rāzī a en tête est d'abord celui qu'**Aristote** décrit pour le réfuter.",
        },
        {
          b: "h",
          t: "Ce qu'Aristote rejette",
        },
        {
          b: "p",
          t: "Dans la Physique (IV, 2), Aristote passe en revue ce que le lieu pourrait être, hors de sa propre définition : la **forme**, la **matière**, ou l'**extension** (*diastēma*). Il associe les deux dernières à Platon. Dans le *Timée*, l'espace, la *chōra*, est le réceptacle où naissent les corps, images des Formes reçues dans ce réceptacle. Aristote en retient que Platon fait du lieu l'extension de la grandeur du corps, c'est-à-dire sa matière, au point de dire que « la matière et l'espace sont la même chose » (209b11-12).",
        },
        {
          b: "p",
          t: "L'accusation sous-jacente : Platon confondrait trois choses, extension, matière, lieu, alors qu'il faut les distinguer. Contre l'identification du lieu et de la matière, Aristote a un argument simple : un même lieu reçoit successivement des corps faits de matières différentes (209b22-32). Quant à l'extension, Aristote juge qu'il n'en a pas besoin pour rendre compte du lieu (IV, 4, 211b14-29).",
        },
        {
          b: "rem",
          t: "Faut-il traduire *chōra* par « espace » ? B. Morison (*On Location*) note que ce n'est pas évident ; Adamson le fait ici pour souligner le lien avec la position de Rāzī.",
        },
        {
          b: "h",
          t: "L'accusation circule en arabe",
        },
        {
          b: "histoire",
          titre: "Al-Kindī",
          t: "Al-Kindī (mort vers 870), dans son bref traité *Sur les cinq essences* (*Risāla fī l-jawāhir al-khamsa*), reproche lui aussi à Platon de confondre le lieu avec le corps. L'idée d'un Platon qui brouille lieu, matière et corps était donc courante dans le monde arabe avant Rāzī.",
        },
        {
          b: "h",
          t: "La lecture de Rāzī : Platon sauvé",
        },
        {
          b: "p",
          t: "Rāzī connaît le reproche, mais le retourne. Selon lui, Platon veut dire que le lieu est l'**extension**. S'il l'appelle tantôt « forme », tantôt « matière », c'est par **analogie**, non par identité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Analogue à la matière", t: "Le lieu reçoit des corps qui s'y succèdent. Dans le Mulakhkhaṣ : le lieu est « matière » du corps seulement par ce qu'il partage avec elle, à savoir l'arrivée successive (*tawārud*) des choses placées." },
            { titre: "Analogue à la forme", t: "Le lieu a trois dimensions, comme la partie formelle de la quiddité du corps (Maṭālib 111-112, §1.2)." },
          ],
        },
        {
          b: "p",
          t: "Cette lecture est généreuse : elle permet à Rāzī de se réclamer de Platon sans endosser l'identification que critiquait Aristote.",
        },
        {
          b: "h",
          t: "La théorie platonicienne, telle que Rāzī la comprend",
        },
        {
          b: "def",
          titre: "théorie « platonicienne » du lieu",
          t: "Le lieu est une **extension tridimensionnelle autosubsistante**. Un corps qui l'occupe n'apporte pas son lieu avec lui : il vient s'ajouter à elle. Il y a donc deux extensions qui se superposent, se chevauchent ou **s'interpénètrent** (*tadākhul*).",
        },
        {
          b: "ex",
          titre: "La cruche, encore",
          t: "Entre les parois d'une cruche (exemple déjà chez Aristote, Physique IV, 4, 211b14), il y a une extension qui reçoit d'abord l'air, puis l'eau. Dans la lecture de Rāzī, le lieu n'est pas l'extension de l'eau elle-même : c'est une étendue qui subsiste à part, et que l'extension de l'eau vient recouvrir, avec les mêmes limites. L'extension de l'eau coïncide avec l'extension de l'espace.",
        },
        {
          b: "piege",
          t: "L'idée que deux extensions « coïncident » ne veut pas dire qu'il n'y en a qu'une. C'est tout l'enjeu. Avicenne jugera ce doublement incohérent ; la dernière section montre comment Rāzī le défend. Sur la question analogue de la coïncidence matérielle (la statue et l'argile), voir le chapitre « Composition, coïncidence, et Rāzī » de la logique Méréologie : elle ne porte pas sur la coïncidence d'extensions spatiales.",
        },
        {
          b: "retenir",
          t: [
            "Aristote refuse que le lieu soit forme, matière ou extension, et reproche à Platon de les confondre.",
            "Al-Kindī reprend le reproche : Platon confond lieu et corps.",
            "Rāzī lit Platon comme défendant l'extension ; forme et matière ne sont que des analogies.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "predecesseurs",
      titre: "Abū Bakr al-Rāzī et Abū l-Barakāt",
      blocs: [
        {
          b: "p",
          t: "Rāzī n'est pas le premier, dans l'islam, à défendre le lieu comme espace. Adamson cite deux prédécesseurs aux vues comparables.",
        },
        {
          b: "h",
          t: "Abū Bakr al-Rāzī (Rhazès)",
        },
        {
          b: "p",
          t: "Abū Bakr Muḥammad ibn Zakariyyāʾ al-Rāzī, médecin et philosophe de Rayy, mort au début du Xe siècle, est l'**homonyme** de Fakhr al-Dīn : à ne pas confondre avec lui. Il se réclame de Platon et pose **cinq principes éternels**, nécessaires à ce que notre monde, lui non éternel, soit créé : le Créateur, l'âme, la matière, le **lieu absolu** et le **temps absolu** (*dahr*). Le lieu absolu est **infini** et il l'appelle aussi « vide ». Son contradicteur ismaélien est Abū Ḥātim al-Rāzī (mort en 934).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Une expérience de pensée", t: "Abū Bakr demande de supposer qu'il n'y a aucun corps, et conclut qu'il y aurait quand même un lieu, vide (Rasāʾil falsafiyya, éd. Kraus, p. 199)." },
            { titre: "Une évidence", t: "Pour lui, la réalité du lieu comme celle du temps est connue sans preuve. Rāzī lui attribue explicitement cette thèse pour le **temps** (Maṭālib 21). Pour le lieu, Adamson note que la thèse de Rāzī fait écho à la sienne (Maṭālib 143-146, §4.1)." },
            { titre: "Un silence", t: "Rāzī nomme Abū Bakr dans la section sur le temps, mais pas dans celle sur le lieu ; il pense probablement à lui lorsqu'il parle d'un lieu-extension évident par lui-même. Source possible : Rasāʾil falsafiyya, p. 307." },
          ],
        },
        {
          b: "rem",
          titre: "Apologétique : éternité de l'espace et création",
          t: "Chez Abū Bakr, l'espace et le temps sont éternels ; cela contredit la création de toute chose par Dieu défendue par le kalām. Fakhr al-Dīn garde l'idée d'un espace et d'un temps réels et indépendants des corps, mais la concilie avec la création : espace et temps sont des créatures (voir sa remarque du Tafsīr, première section). Ce n'est donc pas le fait d'admettre un espace subsistant qui oppose les deux auteurs, mais son statut : éternel ou créé. Le chapitre « Création du monde : ḥudūth et qidam » reprend ce débat.",
        },
        {
          b: "h",
          t: "Abū l-Barakāt al-Baghdādī",
        },
        {
          b: "p",
          t: "Hibat Allāh Abū l-Barakāt al-Baghdādī, philosophe juif devenu musulman, actif au XIIe siècle, critique Aristote et Avicenne dans son *Kitāb al-Muʿtabar*. Il défend l'espace réel, le vide possible, et le lieu compris comme espace.",
        },
        {
          b: "liste",
          items: [
            "La réalité du lieu est connue de tous par une connaissance comparable à la vue, ancrée dans la *langue courante* (*fī l-lugha al-mutadāwala*).",
            "Il expose la thèse aristotélicienne (la surface intérieure du contenant) mais note qu'elle n'est pas la seule définition possible.",
            "Le lieu peut aussi se concevoir comme un vide, qui se remplit quand des corps y entrent et se vide quand ils sortent. Si un tel espace existe, c'est le meilleur candidat au titre de « lieu ».",
            "Sa célèbre défense du vide est donc aussi une défense du lieu comme espace.",
            "Il compare l'évidence de la réalité du lieu à celle du temps.",
          ],
        },
        {
          b: "p",
          t: "Abū l-Barakāt ajoute un argument de bon sens : quand nous disons qu'il y a du lieu, ce que nous comprenons spontanément est de l'espace, et la définition par la surface ne le capte pas. Rāzī reprendra cette idée dans les « admonitions » (section suivante).",
        },
        {
          b: "retenir",
          t: [
            "Abū Bakr al-Rāzī pose un lieu absolu infini et éternel parmi cinq principes éternels ; il est distinct de Fakhr al-Dīn.",
            "Abū l-Barakāt défend l'espace réel, le vide possible et le lieu comme espace, au nom du sens commun.",
            "Fakhr al-Dīn partage leur idée d'un espace réel mais le tient pour créé.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "existence",
      titre: "Existence du lieu et vide",
      blocs: [
        {
          b: "p",
          t: "Avant de discuter de la nature du lieu, il faut s'assurer qu'il existe. La position A1 en doute. Sur ce point, Rāzī est heureux d'utiliser contre les sceptiques du kalām les arguments d'Avicenne (Mabāḥith 327-362 ; *Shifāʾ*, Physique II, 5) : dans les Maṭālib, c'est un des rares passages où il reproduit plus qu'il ne critique. Il traite la question brièvement (faṣl 2, p. 115-117).",
        },
        {
          b: "h",
          t: "L'argument du haut et du bas",
        },
        {
          b: "p",
          t: "Avicenne (Shifāʾ II, 5, repris dans les Mabāḥith 332 et les Maṭālib 116-117, §2.1.6) argumente à partir d'une distinction que nous faisons tous : le haut et le bas. Distinguer un lieu haut d'un lieu bas suppose que ce qu'on distingue soit quelque chose ; or le néant n'a pas de différences internes.",
        },
        {
          b: "argument",
          premisses: ["p → ¬q", "q"],
          conclusion: "¬p",
          legende: "p : le lieu n'est rien (un pur néant) ; q : nous distinguons un lieu haut et un lieu bas. Forme : modus tollens.",
        },
        {
          b: "p",
          t: "La première prémisse, *si le lieu n'était rien, il n'y aurait pas de distinction du haut et du bas*, est celle qui porte le raisonnement : elle suppose que deux non-existants ne peuvent être distincts. Sur le modus tollens, voir le chapitre « Arguments valides et sophismes formels » de la logique propositionnelle.",
        },
        {
          b: "h",
          t: "L'argument sceptique des mutakallimūn",
        },
        {
          b: "p",
          t: "Rāzī donne la parole aux sceptiques, au nom du kalām, d'après Avicenne (*Shifāʾ* II, 5, Maṭālib 117-118, §2.2). Leur argument est un dilemme.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout existant réel est une substance ou un accident.",
            "Si le lieu est une substance, il lui faut un lieu, et ce lieu un autre : régression à l'infini.",
            "Si le lieu est un accident du corps, alors, puisque le corps est aussi dans le lieu comme un accident, chacun dépend de l'autre : dépendance mutuelle absurde.",
            "Donc le lieu n'existe pas réellement : c'est une « chose posée par l'esprit ».",
          ],
        },
        {
          b: "argument",
          premisses: ["t → (p ∨ q)", "p → r", "q → s", "¬r", "¬s"],
          conclusion: "¬t",
          legende: "t : le lieu existe réellement ; p : il est une substance ; q : il est un accident ; r : il y a une régression à l'infini ; s : il y a une dépendance mutuelle absurde. Valide : la prémisse contestable est la première.",
        },
        {
          b: "rem",
          t: "L'argument est un cousin de celui des négateurs du temps, qui concluent de même que le temps n'existe que dans l'esprit. Voir « L'existence du temps selon Rāzī : sceptiques et évidence ».",
        },
        {
          b: "h",
          t: "La réponse de Rāzī : le lieu est réceptacle",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le lieu doit exister pour pouvoir recevoir le corps : il est un **réceptacle** (*ẓarf*).",
            "Un récipient n'est pas un simple accident de son contenu.",
            "Donc le lieu est un existant **autosubsistant** (*qāʾim bi-nafsihi*) et une chose **particulière**, qu'on peut désigner du doigt (*mushār ʿalayhi*, « ce vers quoi l'on peut faire un geste »).",
          ],
        },
        {
          b: "p",
          t: "Cette réponse laisse ouverte la question « substance ou accident ? » mais elle indique déjà la préférence de Rāzī : un lieu qui n'est pas accident du corps, mais subsiste par soi, comme ce qu'il reçoit (Maṭālib 119, §2.3). Elle montre aussi pourquoi la question de l'existence prépare la suite : un lieu réel et désignable peut être distinct du corps qui s'y trouve.",
        },
        {
          b: "h",
          t: "Le Mulakhkhaṣ : un argument qui ne tranche pas",
        },
        {
          b: "p",
          t: "Dans le Mulakhkhaṣ (fol. 92v), Rāzī construit un argument voisin qui s'arrête volontairement à mi-chemin.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout corps est localisé : il a un emplacement.",
            "Cet emplacement n'est pas une simple supposition mentale (*taqdīrī dhihnī*) : le corps y est réellement présent.",
            "Donc l'emplacement est quelque chose de réel.",
            "Un réel est désignable (nous disons « là »), donc particulier.",
            "Donc le lieu est une dimension ou une surface ; Rāzī expose ce qu'on peut dire de chacune et laisse au lecteur de choisir.",
          ],
        },
        {
          b: "p",
          t: "Ailleurs dans le même ouvrage (fol. 90r), il répond au scepticisme par un argument d'évidence : nous savons nécessairement qu'une chose en mouvement passe d'un endroit à un autre ; l'existence du lieu est donc connue nécessairement.",
        },
        {
          b: "retenir",
          t: [
            "Rāzī établit l'existence du lieu avec les arguments d'Avicenne contre le kalām : on distingue haut et bas ; le lieu est réceptacle.",
            "Le lieu n'est ni une simple chose de l'esprit ni un accident du corps : il est autosubsistant et désignable.",
            "Le Mulakhkhaṣ s'en tient à : le lieu est réel et désignable, dimension ou surface.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "admonitions",
      titre: "Les admonitions (colline, qibla)",
      blocs: [
        {
          b: "p",
          t: "Le faṣl 4 des Maṭālib (p. 143-152) cherche à établir que le lieu est espace. Rāzī commence par six **admonitions** (*tanbīhāt*, §4.1), de simples rappels destinés à attirer l'attention sur une évidence, et non des preuves. Puis viennent cinq arguments (§4.2), traités dans le chapitre suivant.",
        },
        {
          b: "def",
          titre: "admonition (tanbīh)",
          t: "Une **admonition** est un rappel qui n'est pas une preuve : elle dirige l'esprit vers une connaissance qu'il possède déjà. Rāzī suppose que « le lieu est espace » est une connaissance **immédiate** (*badīhī*) et **nécessaire** (*ḍarūrī*). Il emploie ainsi, pour défendre une thèse contraire à celle du kalām, le vocabulaire même du kalām sur la connaissance immédiate (voir le chapitre « Concept et jugement » de la logique arabe classique (manṭiq)).",
        },
        {
          b: "p",
          t: "Aucune admonition n'est discutée ensuite : Rāzī les juge donc convaincantes. Si elles le sont, les arguments qui suivent ne sont pas strictement nécessaires ; ils confirment ce que nous saisissons déjà.",
        },
        {
          b: "h",
          t: "Première admonition : la colline (§4.1.1)",
        },
        {
          b: "p",
          t: "Il y a ici une colline. Supposons qu'on l'enlève de cet endroit (*jiha*), de cet emplacement (*ḥayyiz*) : après son départ, l'endroit demeure, tel qu'il était. Si l'on y construit une maison, tout esprit raisonnable dira que la maison est là où se trouvait la colline.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "On peut ôter la colline sans supprimer son emplacement.",
            "On dit de la maison qu'elle est « au même endroit » que la colline.",
            "Donc le lieu existe indépendamment de tout corps particulier qui l'occupe : il est distinct du corps.",
          ],
        },
        {
          b: "h",
          t: "Deuxième admonition : la qibla (§4.1.2)",
        },
        {
          b: "p",
          t: "Les juristes (*fuqahāʾ*) disent que la **qibla**, direction de la prière, est la Kaaba. Si la Kaaba disparaissait, la qibla serait l'espace qu'elle occupait, et non l'air qui s'y trouverait. En effet l'air qui remplit l'emplacement se renouvelle sans cesse ; la qibla, elle, ne change pas.",
        },
        {
          b: "rem",
          t: "Cet exemple fait le pont entre le droit (*fiqh*) et la physique : une notion que la pratique religieuse emploie déjà suppose un lieu stable, indépendant du contenu actuel. Rāzī n'en fait pas un argument juridique ; il s'en sert comme d'un cas où notre jugement ordinaire sépare le lieu et le corps.",
        },
        {
          b: "h",
          t: "Le test de survie",
        },
        {
          b: "p",
          t: "Ces deux exemples ressemblent aux cas de remplacement d'Aristote, mais ils sont plus forts. Dans le cas de l'eau et du vin dans une cruche, il reste toujours un contenant. Avec la colline ou la Kaaba disparues et non remplacées, il n'y a plus de surface contenante, et pourtant nous disons que le lieu persiste. La théorie de la surface ne peut le dire, car pour elle le lieu ne survit que tant que la surface du contenant demeure.",
        },
        {
          b: "def",
          titre: "test de survie",
          t: "Pour savoir si X dépend de Y, on se demande si X peut survivre sans Y. Si oui, X ne dépend pas de Y : il subsiste par soi, ou dépend de quelque chose d'autre, Z. Ici, le lieu survit sans le corps qui l'occupait ; donc il n'en dépend pas.",
        },
        {
          b: "rem",
          t: "Le seul candidat Y que Rāzī examine est le corps occupant : il conclut que le lieu est autosubsistant. On pourrait bloquer cette conclusion en introduisant un autre candidat Z, par exemple la puissance divine qui maintiendrait le lieu en existence. Rāzī ne l'envisage pas.",
        },
        {
          b: "h",
          t: "Troisième admonition : « ici » est connu, le corps ne l'est pas (§4.1.3)",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Il est connu immédiatement qu'il y a un « ici » : cela se désigne.",
            "Qu'un corps soit effectivement ici n'est pas connu immédiatement : car l'impossibilité du vide demande une preuve.",
            "Ce qui est connu nécessairement est autre que ce qui ne l'est pas.",
            "Donc l'« ici » est autre que le corps.",
          ],
        },
        {
          b: "p",
          t: "L'argument est habile. Rāzī n'a pas besoin d'affirmer que le vide est possible : il lui suffit de remarquer que son impossibilité demande une démonstration.",
        },
        {
          b: "piege",
          titre: "Une inférence contestable",
          t: "Ce raisonnement applique la loi de Leibniz (deux choses identiques ont les mêmes propriétés) à des propriétés *épistémiques* : « être connu immédiatement ». Or ces propriétés ne se transmettent pas toujours entre noms de la même chose : Adamson donne l'exemple de l'auteur de son propre article. On peut ignorer, ou devoir prouver, que c'est lui l'auteur, sans qu'il soit distinct de l'auteur. Voir « L'identité et le dénombrement » (logique des prédicats) pour la loi de Leibniz.",
        },
        {
          b: "h",
          t: "Quatrième admonition : le corps isolé (§4.1.4)",
        },
        {
          b: "p",
          t: "Nous pouvons concevoir un corps que nul autre corps ne touche ni n'entoure, mais pas un corps dont on ne puisse dire qu'il est « ici » ou « là ». Donc ce que nous désignons par « ici » est distinct du contact avec un corps ou de l'enveloppement par un corps. Cette expérience de pensée peut décrire une situation impossible : elle reste intelligible.",
        },
        {
          b: "h",
          t: "Cinquième et sixième admonitions (§4.1.5-6)",
        },
        {
          b: "cartes",
          items: [
            { titre: "§4.1.5 : la cruche", t: "L'espace à l'intérieur d'une cruche reste le même qu'il contienne de l'eau, de l'air, ou, si le vide est possible, rien : donc il est distinct du corps qui l'occupe. C'est le cas de remplacement, mais pris au profit de l'espace." },
            { titre: "§4.1.6 : « ici » et « là »", t: "Un « ici » ne peut pas se déplacer pour devenir un « là », alors que le corps qui est ici et celui qui est là peuvent échanger leurs places. Donc l'« ici » et le « là » sont distincts des corps qui les occupent." },
          ],
        },
        {
          b: "h",
          t: "Le test de l'indépendance conceptuelle",
        },
        {
          b: "p",
          t: "Les admonitions 3 et 4 reposent sur un test plus controversé que le test de survie : X est distinct de Y si on peut **concevoir** X sans Y. On l'appelle test d'**indépendance conceptuelle**.",
        },
        {
          b: "p",
          t: "L'objection est classique. Il n'est pas évident que X doive être réellement indépendant de Y simplement parce qu'il l'est dans la pensée. La distinction entre identité intentionnelle et identité des choses existe précisément pour bloquer ce genre d'inférence. Adamson le dit par l'exemple de l'auteur : je pourrais n'être pas l'auteur de cet article, mais je ne suis pas pour autant distinct de lui.",
        },
        {
          b: "p",
          t: "Deux réponses sont possibles au nom de Rāzī.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Ad hominem.** Avicenne emploie le même test dans l'argument de l'« homme volant » : supposons quelqu'un qui connaît son soi mais non son corps, et concluons à une distinction réelle entre soi et corps. Que cet argument commette réellement l'erreur est très discuté ; mais il rend l'usage du test familier à la philosophie post-avicennienne.",
            "**Le contexte.** Nous sommes ici dans l'exploration de connaissances nécessaires et immédiates. Dans ce cadre, l'indépendance conceptuelle est un critère légitime pour séparer ce qui est intuitif de ce qui ne l'est pas. Comme l'avait suggéré Abū l-Barakāt, ce que nous « voyons » en voyant qu'il y a du lieu, c'est l'espace ; l'expérience de pensée sert à purifier cette intuition.",
          ],
        },
        {
          b: "h",
          t: "La stratégie d'ensemble",
        },
        {
          b: "p",
          t: "Rāzī suit Aristote et Avicenne : il défend sa définition surtout en **éliminant les définitions rivales** et en répondant aux objections, plus qu'en la prouvant directement. Sur les cinq arguments du faṣl 4, un seul (§4.2.2) est positif ; les autres s'en prennent à la théorie de la surface. Ce qu'il ajoute, c'est l'appel à l'évidence : il montre d'abord que le lieu est visiblement espace, puis écarte le seul rival sérieux. Adamson compare cette manière de procéder à celle d'Alvin Plantinga en philosophie de la religion, pour qui la croyance en Dieu est « correctement basique » mais qui se croit tenu de désarmer les objections. En trois étapes : (1) montrer par de simples rappels que « le lieu est espace » est immédiat ; (2) défendre cette connaissance contre les objections (faṣl 3) ; (3) éliminer la définition rivale.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q"],
          conclusion: "p",
          legende: "p : le lieu est une extension subsistante ; q : la colline disparue laisse son emplacement. Cette forme (affirmation du conséquent) n'est pas valide : q seul ne prouve pas p. D'où la seconde moitié de la stratégie, qui élimine B.",
        },
        {
          b: "retenir",
          t: [
            "Six admonitions : colline, qibla, « ici », corps isolé, cruche, « ici » et « là » ; ce sont des rappels, non des preuves.",
            "Test de survie : le lieu subsiste quand le corps est ôté ; test d'indépendance conceptuelle : plus controversé.",
            "Rāzī défend A2 surtout en éliminant B.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "interpenetration",
      titre: "Défense contre l'interpénétration",
      blocs: [
        {
          b: "p",
          t: "Montrer que le lieu est espace ne suffit pas : il faut que la notion résiste aux objections. C'est le but du faṣl 3 des Maṭālib, qui examine cinq objections avicenniennes. Celle qui reçoit la plus grande part de l'attention (p. 121-135, §3.1) concerne l'**interpénétration** (*tadākhul*). D'autres objections du même faṣl sont résumées dans « Le lieu selon Rāzī : l'attaque de la théorie de la surface ».",
        },
        {
          b: "h",
          t: "L'objection d'Avicenne",
        },
        {
          b: "p",
          t: "Avicenne s'y oppose dans le *Shifāʾ* (Physique II, 7). L'objection plonge ses racines chez Aristote (Physique IV, 8, 216b13-15).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si le lieu occupé par un corps est une extension égale à celle du corps, deux extensions se superposent.",
            "Or nous voyons que deux extensions de corps ne se pénètrent jamais.",
            "Ce n'est pas la matière qui l'empêche, mais l'extension elle-même.",
            "Quand deux extensions se joignent, elles s'additionnent en une plus grande ; l'extension superposée à l'espace n'ajouterait rien.",
            "Et qu'est-ce qui distingue les deux extensions qui se chevauchent ? Les choses de même nature se multiplient seulement par leurs matières ; sans matière différente, pas deux extensions.",
            "Donc le lieu ne peut être une extension distincte de celle du corps.",
          ],
        },
        {
          b: "p",
          t: "Le dernier point est le plus redoutable. Rāzī avoue que c'est l'argument le plus fort contre le lieu comme espace (Maṭālib 129). Il repose sur le principe de l'**identité des indiscernables** : si deux choses partagent tous leurs attributs, elles sont une seule et même chose. Dans le système d'Avicenne, il y a trois sortes d'attributs : les attributs de la quiddité (*māhiyya*), ses concomitants nécessaires (*lawāzim*) et les accidents. Deux extensions superposées partagent la même quiddité (toutes deux sont des extensions), donc les mêmes concomitants, et les mêmes accidents : rien ne permet de les distinguer. Pour ce principe en logique, voir « L'identité et le dénombrement ».",
        },
        {
          b: "h",
          t: "Le programme de défense",
        },
        {
          b: "p",
          t: "Pour que sa théorie soit cohérente, Rāzī doit prouver trois choses :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "que deux extensions qui se chevauchent ne s'additionnent pas ;",
            "que ce qui empêche l'interpénétration des corps n'est pas l'extension ;",
            "qu'elles restent distinctes malgré des limites identiques.",
          ],
        },
        {
          b: "histoire",
          titre: "Un écho dans la théologie latine",
          t: "Le même problème surgit dans la théologie latine sur l'Eucharistie : Gilles de Rome (XIIIe siècle) soutient que des extensions comme telles peuvent se chevaucher (M. McCord Adams, *Some Later Medieval Theories of the Eucharist*).",
        },
        {
          b: "h",
          t: "Première réponse : le nombre, non la mesure",
        },
        {
          b: "p",
          t: "Quand une extension en chevauche une autre, le **nombre** augmente, mais pas la **mesure** (*miqdār*). Seule la juxtaposition, quand deux extensions ne se chevauchent pas, donne une extension plus grande (Maṭālib 122-125, §3.1.1). L'aristotélicien admet la même chose pour deux lignes ou deux surfaces qui coïncident : deux lignes superposées ne font pas une ligne plus longue. C'est un **argument ad hominem** : il retourne contre Avicenne une concession qu'il fait lui-même.",
        },
        {
          b: "h",
          t: "Deuxième réponse : la densité",
        },
        {
          b: "p",
          t: "Ce qui interdit l'interpénétration des corps est leur **densité** (*kathāfa*), non leur extension (Maṭālib 125-127, §3.1.2). La preuve : les corps subtils se mêlent, comme l'eau et le vin. Or l'espace n'est pas dense : rien ne l'empêche d'être pénétré par un corps. Nouvel argument ad hominem : si l'extension en tant que telle résistait, deux lignes ne pourraient coïncider.",
        },
        {
          b: "h",
          t: "Réponses à l'argument des indiscernables",
        },
        {
          b: "p",
          t: "Rāzī répond à l'argument des indiscernables par cinq réponses (Maṭālib 129-133, ad §3.1.3). Les trois premières accordent le principe mais doutent que les deux extensions partagent vraiment tous leurs attributs.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. L'essence", t: "Les deux extensions partagent des traits (trois dimensions), mais leurs essences ne sont pas forcément identiques, comme le noir et le blanc, tous deux couleurs, diffèrent par l'essence. L'extension de l'espace est un lieu ; l'extension du corps est dans un lieu : leurs rôles diffèrent." },
            { titre: "2. Les concomitants", t: "Des choses de même essence peuvent différer par des concomitants : l'existence de Dieu et celle d'une chose contingente ; corps célestes et corps sublunaires ; âmes humaines attachées à des corps différents ; deux têtes, dont chacune tient nécessairement à son propre corps ; un genre divisé en espèces. Rāzī donne six exemples (dont un seul genre divisé en espèces par des différences concomitantes). Adamson soupçonne un jeu sur le mot *lāzim* (nécessaire, ou « concomitant » au sens technique) mais reconnaît la difficulté posée à l'aristotélicien." },
            { titre: "3. Les accidents", t: "Même si deux extensions partageaient tout, elles auraient une spécification (*taʿayyun*) et une particularité (*tashakhkhuṣ*) propres, comme tout individu, et cela suffit à fonder une distinction. L'espace reçoit des corps, l'extension corporelle reçoit mouvement et repos : ces différences ne fondent pas la distinction, elles la présupposent." },
            { titre: "4. La régression de l'individuation", t: "Admettons que rien ne les individue : pourquoi cela excluerait-il l'altérité ? Si l'individualité était un facteur ajouté, les facteurs, étant tous « individualités », seraient à leur tour distingués par un autre facteur : régression. Donc l'individualité est première (Maṭālib 132-133)." },
            { titre: "5. Les lignes et les surfaces", t: "Même argument ad hominem : si deux choses en contact n'ont qu'une limite, il n'y a plus de contact (Maṭālib 133)." },
          ],
        },
        {
          b: "p",
          t: "La quatrième réponse met en doute le principe lui-même. Elle a une valeur générale : tout candidat à l'individuation, matière ou accident, devrait à son tour être individué. Adamson note que Rāzī n'est pas toujours clair sur le sérieux de sa proposition, ni sur sa portée : concerne-t-elle tous les individus ou seulement des régions d'espace ? Si seuls l'espace et le temps étaient individués par eux-mêmes, matière et substances le seraient par leur localisation spatio-temporelle ; cela s'accorderait avec le passage du Tafsīr où Dieu crée l'espace et le temps comme cadre où placer les autres créatures. Rāzī ne développe pas cette idée.",
        },
        {
          b: "piege",
          titre: "Distinguer et être autre",
          t: "Rāzī oppose *imtiyāz* (être distingué, séparé) à *taghāyur* (être autre) : « si la distinction est supprimée, l'altérité l'est aussi » (Maṭālib 128). Avicenne conclut de l'absence de distinction à l'absence d'altérité. Rāzī, tout en acceptant l'identité des indiscernables dans ses trois premières réponses, retire la prémisse que les deux extensions partagent tout ; puis, dans la quatrième, il retire le principe lui-même.",
        },
        {
          b: "rem",
          titre: "Un détail de vocabulaire",
          t: "Le manuscrit des Maṭālib se lit *nufūdh* (pénétration, passage de part en part) dans le passage où Rāzī dit que l'une des extensions « imprègne » l'autre ; le mot est apparenté à *tadākhul*. Adamson précise que *taʿayyun* deviendra un terme technique chez les penseurs ultérieurs, notamment les soufis philosophes comme al-Qūnawī.",
        },
        {
          b: "retenir",
          t: [
            "L'objection d'Avicenne : deux extensions superposées seraient indiscernables, donc identiques, ou s'additionneraient.",
            "Réponses de Rāzī : superposition augmente le nombre, non la mesure ; la densité, non l'extension, interdit la pénétration des corps ; indiscernables et lignes coïncidentes (ad hominem) ; l'individualité est première.",
            "La charge de la preuve repose sur Avicenne : à Rāzī suffit de montrer que la théorie n'est pas incohérente.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    {
      id: "e1",
      niveau: 1,
      notions: ["aristote"],
      type: "qcm",
      question: "Comment Aristote définit-il le lieu d'un corps ?",
      options: [
        o("La première limite immobile du corps qui l'enveloppe", "C'est la définition de la Physique IV, 4 : une surface, la limite intérieure du contenant.", true),
        o("Une extension tridimensionnelle qui subsiste par elle-même", "C'est la thèse que Rāzī attribue à Platon, qu'Aristote rejette.", false),
        o("La matière du corps", "Aristote rejette cette identification : un même lieu reçoit des corps de matières différentes.", false),
        o("Le nombre du mouvement", "C'est sa définition du temps, non du lieu.", false),
      ],
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["aristote"],
      type: "vraifaux",
      affirmation: "Pour Aristote, il peut y avoir du temps sans aucun corps mobile.",
      juste: false,
      pourquoi: "Le temps est le nombre du mouvement selon l'avant et l'après : sans corps capable de mouvement, il n'y aurait pas de temps. C'est précisément ce que Rāzī conteste avec sa théorie du temps autosubsistant.",
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["creation"],
      type: "qcm",
      question: "Que dit Rāzī, dans son commentaire de « Seigneur des mondes » (Coran 1:2), du lieu et du temps ?",
      options: [
        o("Dieu en est le Seigneur et le Créateur, et Son existence précède celle de l'espace", "C'est le passage du Tafsīr : Dieu transcende toute localisation et précède l'espace, le vide et le ḥayyiz.", true),
        o("Ils sont éternels comme Dieu", "Ce serait la thèse d'Abū Bakr al-Rāzī (lieu et temps absolus éternels), non celle de Fakhr al-Dīn.", false),
        o("Ils n'existent que dans l'esprit", "C'est la thèse des sceptiques du kalām (A1), que Rāzī réfute.", false),
        o("Ils sont de simples accidents des corps", "Rāzī soutient au contraire un lieu et un temps autosubsistants.", false),
      ],
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["sources"],
      type: "vraifaux",
      affirmation: "Dans les Mabāḥith, Rāzī reproduit presque mot à mot la Physique du Shifāʾ d'Avicenne sur le lieu.",
      juste: true,
      pourquoi: "Les Mabāḥith (œuvre de jeunesse) suivent Avicenne dans sept chapitres sur le lieu et le vide ; c'est dans les Maṭālib, œuvre tardive, qu'il le critique.",
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["criteres"],
      type: "nombre",
      question: "Combien de critères Avicenne pose-t-il à toute théorie du lieu ?",
      reponse: 4,
      pourquoi: "Contenir la chose, être quitté par elle quand elle se meut, ne pas accueillir deux occupants à la fois, recevoir des occupants successifs : quatre.",
    },
    // ── niveau 2
    {
      id: "e6",
      niveau: 2,
      notions: ["vocabulaire"],
      type: "qcm",
      question: "Que sont faḍāʾ, buʿd et ḥayyiz dans les Maṭālib, quand Rāzī parle du lieu compris comme espace ?",
      options: [
        o("Des synonymes", "Rāzī les emploie comme tels : espace, extension, localisation.", true),
        o("Trois sortes de vide", "Le vide est khalāʾ ou farāgh ; ce sont ici des noms de l'espace.", false),
        o("Trois noms de la surface du contenant", "La surface est saṭḥ ; ces mots désignent l'espace.", false),
        o("Trois théories rivales", "Ce sont des mots, non des théories.", false),
      ],
    },
    {
      id: "e7",
      niveau: 2,
      notions: ["criteres"],
      type: "qcm",
      question: "Quel critère d'Avicenne illustre le fait qu'une cruche accueille d'abord de l'air, puis de l'eau ?",
      options: [
        o("(iv) des choses en mouvement peuvent y entrer successivement", "C'est la réception successive des occupants.", true),
        o("(iii) il ne peut accueillir deux choses en même temps", "Ce critère dit qu'il y a un seul occupant à la fois ; il ne parle pas de la succession.", false),
        o("(ii) la chose se sépare de lui par le mouvement", "Il concerne le départ de l'occupant, non l'arrivée du suivant.", false),
        o("(i) il contient la chose", "Il concerne la contenance, non la succession.", false),
      ],
    },
    {
      id: "e8",
      niveau: 2,
      notions: ["familles"],
      type: "qcm",
      question: "À qui Rāzī attribue-t-il la position A1 (l'espace pur, sans existence) ?",
      options: [
        o("Aux mutakallimūn", "C'est ce qu'il dit, bien que la position soit plus nuancée dans le kalām.", true),
        o("À Aristote lu par Avicenne", "C'est la position B, celle de la surface.", false),
        o("À Platon", "Platon est rattaché à A2.", false),
        o("À Abū Bakr al-Rāzī", "Il défend un lieu absolu réel, comparable à A2.", false),
      ],
    },
    {
      id: "e9",
      niveau: 2,
      notions: ["familles"],
      type: "vraifaux",
      affirmation: "A1 et A2 admettent tous deux que l'espace existe réellement.",
      juste: false,
      pourquoi: "A1 le tient pour un pur concept sans existence ; A2 le tient pour une extension réelle et autosubsistante. C'est ce qui les distingue.",
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["platon"],
      type: "vraifaux",
      affirmation: "Aristote reproche à Platon d'identifier le lieu seulement à la forme.",
      juste: false,
      pourquoi: "Aristote écarte trois candidats (forme, matière, extension) et rattache les deux derniers à Platon, dont il dit qu'il tient matière et espace pour une même chose.",
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["platon"],
      type: "qcm",
      question: "Que reproche al-Kindī à Platon dans son traité Sur les cinq essences ?",
      options: [
        o("De confondre le lieu avec le corps", "L'accusation de confusion circulait déjà en arabe avant Rāzī.", true),
        o("De nier l'existence du lieu", "Platon ne le nie pas.", false),
        o("De défendre le vide infini", "Ce n'est pas le reproche d'al-Kindī.", false),
        o("De définir le lieu comme une surface", "C'est la position d'Aristote, non de Platon.", false),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["predecesseurs"],
      type: "qcm",
      question: "Lequel de ces éléments n'est PAS l'un des cinq principes éternels d'Abū Bakr al-Rāzī ?",
      options: [
        o("Le mouvement", "Il n'en fait pas un principe éternel. Les cinq sont : Créateur, âme, matière, lieu absolu, temps absolu.", true),
        o("Le lieu absolu", "C'est l'un des cinq, infini, qu'il appelle aussi vide.", false),
        o("Le temps absolu (dahr)", "C'est l'un des cinq.", false),
        o("L'âme", "C'est l'un des cinq.", false),
      ],
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["predecesseurs"],
      type: "vraifaux",
      affirmation: "Fakhr al-Dīn al-Rāzī nomme Abū Bakr al-Rāzī dans sa section sur le lieu.",
      juste: false,
      pourquoi: "Il le nomme dans la section sur le temps, mais pas dans celle sur le lieu, même s'il pense probablement à lui.",
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["admonitions"],
      type: "qcm",
      question: "Que montre l'expérience de la colline qu'on enlève ?",
      options: [
        o("Le lieu subsiste quand le corps est ôté, il est distinct de lui", "On peut y construire une maison « au même endroit » : l'emplacement demeure.", true),
        o("Le vide est impossible", "Rāzī n'affirme ni ne nie ici le vide ; il parle de l'emplacement.", false),
        o("Le lieu est la surface de la colline", "C'est la thèse B, que l'exemple met en difficulté.", false),
        o("Le lieu est toujours rempli d'air", "L'argument de la qibla écarte cette idée.", false),
      ],
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["admonitions"],
      type: "qcm",
      question: "Pourquoi, si la Kaaba disparaissait, l'air qui occuperait son emplacement ne serait-il pas la qibla ?",
      options: [
        o("Cet air se renouvelle sans cesse alors que la qibla ne change pas", "C'est l'argument de Rāzī : l'emplacement est stable, l'air ne l'est pas.", true),
        o("Parce que l'air est un corps trop léger", "Ce n'est pas l'argument.", false),
        o("Parce que les juristes refusent toute qibla sans bâtiment", "Rāzī dit au contraire que les juristes s'accordent à dire que la qibla serait l'espace.", false),
        o("Parce que la Kaaba ne peut pas disparaître", "Il s'agit d'une hypothèse d'école.", false),
      ],
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["defense"],
      type: "vraifaux",
      affirmation: "Deux lignes qui coïncident parfaitement forment une ligne deux fois plus longue.",
      juste: false,
      pourquoi: "Elles coïncident : le nombre de lignes passe à deux, mais la longueur reste la même. C'est la base de la première réponse de Rāzī (nombre et mesure).",
    },
    {
      id: "e17",
      niveau: 2,
      notions: ["admonitions"],
      type: "nombre",
      question: "Combien d'admonitions (tanbīhāt) Rāzī énumère-t-il avant ses cinq arguments du faṣl 4 ?",
      reponse: 6,
      pourquoi: "Six : colline, qibla, « ici » connu et corps non, corps isolé, cruche, « ici » et « là » (§4.1.1-6).",
    },
    // ── niveau 3
    {
      id: "e18",
      niveau: 3,
      notions: ["familles"],
      type: "qcm",
      question: "Comment la théorie de la surface (B) échappe-t-elle à l'argument de Zénon du « lieu du lieu » ?",
      options: [
        o("Une limite est dans le corps dont elle est limite, et n'a pas de lieu propre", "Une surface n'a pas besoin d'un autre lieu ; la régression s'arrête.", true),
        o("En affirmant que le lieu n'existe pas", "Ce serait A1.", false),
        o("En posant un lieu infini", "Ce n'est pas cette parade.", false),
        o("En supprimant le critère de contenance", "Elle le conserve.", false),
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["familles"],
      type: "qcm",
      question: "Qu'est-ce qu'un lieu « non immergé », selon Abū l-Barakāt ?",
      options: [
        o("Un lieu qui ne pénètre pas le corps : sa surface touche celle du corps, sans coïncidence", "C'est la position B (Aristote et Avicenne).", true),
        o("Un lieu situé sous l'eau", "Hors sujet.", false),
        o("Un espace sans corps du tout", "Ce serait le vide.", false),
        o("Un lieu qui s'étend dans le corps sur toute sa profondeur", "C'est le lieu immergé (A2).", false),
      ],
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["platon"],
      type: "qcm",
      question: "Pourquoi Aristote refuse-t-il d'identifier le lieu à la matière du corps ?",
      options: [
        o("Un même lieu reçoit successivement des corps faits de matières différentes", "Physique IV, 2, 209b22-32.", true),
        o("Parce que la matière est infinie", "Ce n'est pas son argument.", false),
        o("Parce que la matière est une surface", "Ce serait le contraire de la thèse B.", false),
        o("Parce que Platon l'interdit", "Aristote critique Platon, il ne s'en réclame pas.", false),
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["platon"],
      type: "qcm",
      question: "Dans quel sens, selon Rāzī, Platon dit-il que le lieu est « forme » et « matière » ?",
      options: [
        o("Par analogie : comme la matière il reçoit des corps successifs, comme la forme il a trois dimensions", "Sans identité : Rāzī sauve Platon de l'accusation de confusion.", true),
        o("Par identité stricte avec la matière du corps", "C'est ce que lui reprochait Aristote.", false),
        o("Par identité avec la forme seulement", "Platon n'identifie pas non plus le lieu à la forme.", false),
        o("Il ne le dit jamais", "Rāzī reconnaît que Platon emploie ces mots.", false),
      ],
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["predecesseurs"],
      type: "qcm",
      question: "Que soutient Abū l-Barakāt al-Baghdādī du lieu ?",
      options: [
        o("Le sens commun entend « lieu » comme espace ; la définition par la surface ne le capte pas", "Sa défense du vide est aussi une défense du lieu comme espace.", true),
        o("Il est une surface, comme chez Aristote", "Il connaît cette thèse mais la tient pour insuffisante.", false),
        o("Il n'existe que dans l'esprit", "Il admet la réalité du lieu, connue comme par la vue.", false),
        o("Il est éternel et infini comme chez Abū Bakr", "Ce n'est pas ce qu'on lui prête ici.", false),
      ],
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["existence"],
      type: "validite",
      premisses: ["p → ¬q", "q"],
      conclusion: "¬p",
      consigne: "L'argument d'Avicenne : p = « le lieu n'est rien » ; q = « nous distinguons un lieu haut et un lieu bas ». Est-il valide ?",
      explication: "C'est un modus tollens : si p entraîne ¬q, et que q est vrai, alors p est faux.",
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["existence"],
      type: "qcm",
      question: "Quelle est la thèse positive de Rāzī sur le statut du lieu, contre les sceptiques ?",
      options: [
        o("Un existant autosubsistant et désignable, réceptacle du corps", "Un récipient n'est pas un simple accident de son contenu.", true),
        o("Un accident du corps qui l'occupe", "C'est ce que Rāzī écarte.", false),
        o("Une chose posée par l'esprit", "C'est la thèse A1.", false),
        o("Un attribut de Dieu", "Ce n'est pas sa réponse.", false),
      ],
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["admonitions"],
      type: "vraifaux",
      affirmation: "Dans la théorie de la surface, le lieu de la colline survit à sa disparition même si rien ne la remplace.",
      juste: false,
      pourquoi: "Pour B, le lieu est la surface du contenant : sans contenant, plus de surface, donc plus de lieu. C'est ce que le test de survie met à mal.",
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["interpenetration"],
      type: "qcm",
      question: "Quel principe l'objection d'Avicenne contre le lieu-extension invoque-t-elle ?",
      options: [
        o("L'identité des indiscernables", "Deux extensions superposées partageraient tous leurs attributs : elles seraient identiques.", true),
        o("Le principe de non-contradiction seul", "Il ne suffit pas à fonder l'objection.", false),
        o("Le principe du tiers exclu", "Il n'est pas en jeu.", false),
        o("La loi de Leibniz des identiques", "C'est la réciproque qui est en jeu : les indiscernables sont identiques.", false),
      ],
    },
    {
      id: "e27",
      niveau: 3,
      notions: ["defense"],
      type: "qcm",
      question: "Selon Rāzī, qu'est-ce qui interdit à deux corps de se pénétrer ?",
      options: [
        o("Leur densité, non leur extension", "Les corps subtils se mêlent ; l'espace, non dense, n'a donc aucune raison de résister.", true),
        o("Leur extension en tant que telle", "C'est la thèse d'Avicenne que Rāzī critique.", false),
        o("Leur matière", "Avicenne l'écartait lui-même ; il invoquait l'extension.", false),
        o("Leur couleur", "Hors sujet.", false),
      ],
    },
    {
      id: "e28",
      niveau: 3,
      notions: ["defense"],
      type: "qcm",
      question: "Qu'ont en commun les réponses 1, 2 et 5 de Rāzī (nombre/mesure, densité, indiscernables) ?",
      options: [
        o("Elles s'appuient sur le cas des lignes et surfaces qui coïncident (ad hominem)", "L'aristotélicien admet cette coïncidence ; le même argument vaut donc contre lui.", true),
        o("Elles admettent toutes l'identité des indiscernables", "La réponse 4 la met au contraire en doute.", false),
        o("Elles nient l'existence de l'espace", "Rāzī la défend.", false),
        o("Elles reposent sur le Coran", "Ce sont des arguments philosophiques.", false),
      ],
    },
    {
      id: "e29",
      niveau: 3,
      notions: ["creation", "sources"],
      type: "qcm",
      question: "Pourquoi l'espace autosubsistant de Rāzī ne contredit-il pas la création du monde ?",
      options: [
        o("Autosubsistant ne veut pas dire incréé : Rāzī parle aussi des substances créées ainsi", "L'espace aurait le même degré d'indépendance que les corps créés.", true),
        o("Parce que Rāzī nie la création", "Il l'affirme, dans le Tafsīr.", false),
        o("Parce que l'espace est identique à Dieu", "Dieu transcende toute localisation.", false),
        o("Parce que l'espace n'existe pas", "C'est A1, qu'il rejette.", false),
      ],
    },
    // ── niveau 4
    {
      id: "e30",
      niveau: 4,
      notions: ["existence"],
      type: "validite",
      premisses: ["t → (p ∨ q)", "p → r", "q → s", "¬r", "¬s"],
      conclusion: "¬t",
      consigne: "Le dilemme sceptique : t = « le lieu existe réellement » ; p = « il est substance » ; q = « il est accident » ; r = « régression à l'infini » ; s = « dépendance mutuelle absurde ». L'argument est-il valide ?",
      explication: "Il est valide : de ¬r et p → r on tire ¬p ; de ¬s et q → s, ¬q ; donc ¬(p ∨ q), donc ¬t. La discussion porte sur la vérité de la première prémisse.",
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["admonitions", "existence"],
      type: "validite",
      premisses: ["p → q", "q"],
      conclusion: "p",
      consigne: "p = « le lieu est une extension subsistante » ; q = « la colline disparue laisse son emplacement ». Conclure p de p → q et de q est-il valide ?",
      explication: "Non : c'est l'affirmation du conséquent. Contre-exemple : p faux, q vrai (la théorie de la surface pourrait aussi avoir une explication de q). D'où la nécessité, pour Rāzī, d'éliminer la théorie rivale.",
    },
    {
      id: "e32",
      niveau: 4,
      notions: ["admonitions"],
      type: "qcm",
      question: "Pourquoi la troisième admonition (« ici » connu, corps non) est-elle habile ?",
      options: [
        o("Elle n'exige pas d'affirmer que le vide est possible : il suffit que son impossibilité demande une preuve", "La prémisse n'est que l'état d'une controverse.", true),
        o("Elle prouve que le vide existe", "Elle ne le prouve pas.", false),
        o("Elle utilise un hadith", "Aucun hadith n'y figure.", false),
        o("Elle est valide sans aucune objection", "Elle applique une loi de Leibniz à des propriétés épistémiques, ce qui est contestable.", false),
      ],
    },
    {
      id: "e33",
      niveau: 4,
      notions: ["admonitions"],
      type: "qcm",
      question: "Quelle objection vise le test de l'indépendance conceptuelle ?",
      options: [
        o("Pouvoir concevoir X sans Y ne prouve pas que X soit réellement distinct de Y", "L'exemple de l'auteur de l'article : je pourrais n'en être pas l'auteur sans en être distinct.", true),
        o("Il est circulaire parce qu'il suppose le vide", "Ce n'est pas l'objection d'Adamson.", false),
        o("Il est contredit par le Coran", "Hors sujet.", false),
        o("Il n'est jamais utilisé par Avicenne", "Avicenne l'emploie dans l'« homme volant ».", false),
      ],
    },
    {
      id: "e34",
      niveau: 4,
      notions: ["interpenetration"],
      type: "qcm",
      question: "Quelles sont les trois sortes d'attributs d'Avicenne pertinentes pour l'argument des indiscernables ?",
      options: [
        o("Les attributs de la quiddité, ses concomitants (lawāzim) et les accidents", "Deux extensions superposées partageraient les trois, et rien ne les distinguerait.", true),
        o("La forme, la matière, le lieu", "Ce n'est pas la trichotomie en jeu.", false),
        o("La substance, la durée, le mouvement", "Hors sujet.", false),
        o("Les genres, les espèces, les individus", "Hors sujet.", false),
      ],
    },
    {
      id: "e35",
      niveau: 4,
      notions: ["defense", "interpenetration"],
      type: "nombre",
      question: "Combien de réponses Rāzī donne-t-il à l'argument d'Avicenne fondé sur l'identité des indiscernables ?",
      reponse: 5,
      pourquoi: "Cinq : l'essence, les concomitants (six exemples), les accidents, la régression de l'individuation, et l'argument ad hominem des lignes et surfaces.",
    },
    {
      id: "e36",
      niveau: 4,
      notions: ["predecesseurs", "creation"],
      type: "qcm",
      question: "Qu'est-ce qui oppose, du point de vue de la création, Abū Bakr al-Rāzī et Fakhr al-Dīn al-Rāzī sur l'espace ?",
      options: [
        o("Pour le premier le lieu absolu est éternel ; pour le second l'espace subsistant est créé", "Tous deux admettent un espace réel indépendant des corps ; ils divergent sur son statut éternel ou créé.", true),
        o("Le premier nie l'espace, le second l'affirme", "Abū Bakr l'affirme aussi.", false),
        o("Le premier défend la surface, le second l'extension", "Abū Bakr défend l'extension.", false),
        o("Aucune différence", "L'éternité du lieu les sépare.", false),
      ],
    },
    // ── niveau 5
    {
      id: "e37",
      niveau: 5,
      notions: ["defense", "interpenetration"],
      type: "qcm",
      question: "Dans la quatrième réponse (individuation), quel raisonnement Rāzī avance-t-il contre l'exigence d'un facteur d'individuation ?",
      options: [
        o("Tout facteur individuant serait lui-même à individuer, d'où une régression", "L'individualité est donc première, non réductible à autre chose.", true),
        o("Seule la matière individue, donc l'espace ne le fait pas", "C'est le point de vue aristotélicien qu'il met en question.", false),
        o("Les accidents distinguent toujours deux choses", "C'est la troisième réponse, et elle ne suffit pas à elle seule.", false),
        o("L'individuation n'existe pas", "Il ne le dit pas : il la juge primitive.", false),
      ],
    },
    {
      id: "e38",
      niveau: 5,
      notions: ["creation", "defense"],
      type: "qcm",
      question: "Quelle suggestion Adamson tire-t-il de la quatrième réponse pour le texte du Tafsīr sur Dieu Créateur de l'espace et du temps ?",
      options: [
        o("Dieu crée espace et temps comme cadre où placer les autres créatures, individuées par leur situation dans ce cadre", "Rāzī ne développe pas cette idée ; Adamson la présente comme compatible avec son texte.", true),
        o("Dieu est lui-même un lieu", "Rāzī dit que Dieu transcende toute localisation.", false),
        o("Les créatures n'ont pas besoin d'être individuées", "Ce n'est pas la suggestion.", false),
        o("L'espace est un accident de Dieu", "Hors sujet.", false),
      ],
    },
    {
      id: "e39",
      niveau: 5,
      notions: ["familles", "interpenetration"],
      type: "qcm",
      question: "Pourquoi la théorie A2 est-elle plus exposée que B à l'objection d'interpénétration ?",
      options: [
        o("Parce que seule A2 suppose que l'extension du lieu et celle du corps coïncident", "Dans B (lieu non immergé), deux surfaces se touchent sans coïncidence d'extensions.", true),
        o("Parce que A2 nie le critère de contenance", "A2 le satisfait : l'espace contient le corps.", false),
        o("Parce que B admet le vide", "Aristote et Avicenne nient le vide.", false),
        o("Parce que A2 ne rend pas compte du remplacement", "Elle en rend compte aussi : l'extension reste, les occupants changent.", false),
      ],
    },
    {
      id: "e40",
      niveau: 5,
      notions: ["vocabulaire", "interpenetration"],
      type: "qcm",
      question: "Que veut dire Rāzī en opposant « imtiyāz » à « taghāyur » (Maṭālib 128) ?",
      options: [
        o("Être distingué et être autre : si la distinction est supprimée, l'altérité l'est aussi", "C'est la forme que prend le principe des indiscernables dans l'objection d'Avicenne.", true),
        o("Lieu et temps", "Ce n'est pas le sens.", false),
        o("Substance et accident", "Ce n'est pas le sens.", false),
        o("Surface et extension", "Ce n'est pas le sens.", false),
      ],
    },
  ],
};
