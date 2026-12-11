import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const raziAction: Chapitre = {
  id: "razi-action",
  titre: "Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action",
  resume:
    "L'homme et l'œuvre de Fakhr al-Dīn al-Rāzī d'après Shihadeh : famille, maîtres, protecteurs et querelles, œuvres et phases de pensée, règles de lecture ; la thèse d'une éthique téléologique et le plan des six chapitres ; puis la théorie de l'action qui porte son éthique : motif et dissuasion, hédonisme psychologique, calcul des motifs, action vaine, destin, et les sources à lire.",
  notions: [
    { id: "vie", nom: "Vie, formation, protecteurs et querelles de Rāzī" },
    { id: "oeuvres", nom: "Les œuvres et les trois phases de sa pensée" },
    { id: "methode", nom: "Lire un auteur prolifique : chronologie, renvois, révisions" },
    { id: "deux-ethiques", nom: "Éthique de l'action (kalām, uṣūl al-fiqh) et éthique du caractère (falsafa)" },
    { id: "these", nom: "La thèse de Shihadeh : une éthique téléologique, et le plan de la série" },
    { id: "motif", nom: "Le motif (dāʿī) et la dissuasion (ṣārif)" },
    { id: "but-motif", nom: "But (gharaḍ) et motif : le motif est une connaissance" },
    { id: "etats", nom: "Connaissance, conviction, présomption : la force des motifs" },
    { id: "hedonisme", nom: "Hédonisme psychologique : plaisir, douleur, bien et mal relationnels" },
    { id: "benefices", nom: "Trois types de dommage et trois types de bénéfice" },
    { id: "calcul", nom: "Le calcul des motifs : iljāʾ, tawaqquf, ʿadad zāʾid" },
    { id: "basra", nom: "Le motif chez les muʿtazilites de Bassora et chez Rāzī" },
    { id: "abath", nom: "L'action vaine (ʿabath) : sans motif, ou non rationnelle" },
    { id: "destin", nom: "Destin, obligation et vérité métaphysique" },
    { id: "sources", nom: "Sources, éditions et bibliographie" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "vie",
      titre: "Vie et réputation",
      blocs: [
        {
          b: "p",
          t: "Fakhr al-Dīn al-Rāzī (544/1150-606/1210) est l'un des théologiens les plus lus, les plus commentés et les plus discutés de l'islam sunnite. Ce chapitre ouvre une série de six sur son éthique, d'après l'étude d'Ayman Shihadeh, *The Teleological Ethics of Fakhr al-Dīn al-Rāzī* (Leyde, Brill, 2006). Il fait trois choses : il présente l'homme et l'œuvre, il pose la thèse et le plan de la série, puis il expose la théorie de l'action (motif, plaisir, calcul) sur laquelle son éthique repose. Les cinq chapitres suivants sont annoncés dans la section « Deux éthiques, une thèse » ; on ne les développe pas ici.",
        },
        {
          b: "p",
          t: "Rāzī est déjà présenté ailleurs sur le site, et l'on ne répète pas ces notices. Le logicien (l'abrégé *al-Mulakhkhaṣ*, le commentaire des *Ishārāt*, la thèse sur l'assentiment) figure dans le chapitre « Le manṭiq : histoire et place » de la logique arabe classique ; le théoricien de l'intellect, de la certitude et du scepticisme dans « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » (Théorie de la connaissance) ; le dualiste de l'âme et de la prophétie dans « Âme et volonté dans la tradition islamique » (Philosophie de l'esprit). Ici on complète : la famille, les maîtres, les protecteurs, les querelles, puis la liste raisonnée des œuvres que ces notices ne donnent pas.",
        },
        { b: "h", t: "Un fils de prédicateur" },
        {
          b: "cartes",
          items: [
            { titre: "Nom et naissance", t: "Abū ʿAbd Allāh Muḥammad b. ʿUmar, dit Fakhr al-Dīn (« gloire de la religion »), al-Rāzī, c'est-à-dire de Rayy, grande ville de Perse proche de l'actuelle Téhéran. Il naît à Rayy en 544/1150, fils de son prédicateur principal (*khaṭīb*) : d'où le surnom d'Ibn Khaṭīb al-Rayy, ou simplement Ibn al-Khaṭīb." },
            { titre: "Le père, premier maître", t: "Ḍiyāʾ al-Dīn (m. 559/1164), shāfiʿite et ashʿarite de premier plan, lui enseigne le kalām et le fiqh. Rāzī débute donc comme un ashʿarite très traditionnel, ce que montrent ses premiers livres." },
            { titre: "La chaîne ashʿarite", t: "Rāzī se rattache lui-même à al-Ashʿarī par une chaîne de maîtres : son père, Abū l-Qāsim al-Anṣārī, al-Juwaynī, Abū Isḥāq al-Isfarāʾīnī, Abū l-Ḥasan al-Bāhilī, puis al-Ashʿarī. Il présente de même une chaîne juridique shāfiʿite qui commence par son père. Ces chaînes disent l'appartenance revendiquée à une école plus que des leçons effectivement reçues de chaque maillon." },
            { titre: "Après la mort du père", t: "Il étudie auprès de Kamāl al-Dīn al-Simnānī, de Simnān, non loin de Rayy, puis de Majd al-Dīn al-Jīlī, de Marāgha en Azerbaïdjan, philosophe-théologien célèbre alors, élève de Muḥammad b. Yaḥyā al-Naysābūrī (m. 548/1153), lui-même élève d'al-Ghazālī (m. 505/1111). On rapporte qu'il poursuit ensuite seul l'étude des sciences philosophiques." },
          ],
        },
        { b: "h", t: "Voyages et protecteurs" },
        {
          b: "p",
          t: "Rāzī voyage beaucoup, surtout en Perse, en Asie centrale et dans le nord de l'Inde. Comme beaucoup de savants de son temps, il vit de la faveur des princes, et il passe d'une cour à l'autre.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Il se lie d'abord au sultan **ghouride** Ghiyāth al-Dīn (m. 599/1203) et aurait travaillé pour lui, puis pour son frère et successeur Shihāb al-Dīn (m. 602/1206). Les Ghourides, dynastie afghane, ont leur capitale d'été à Fīrūzkūh et leur grande ville de Ghazna.",
            "Tout en gardant de bonnes relations avec eux, il se rapproche de leur rival, le **Khwārazm-shāh** ʿAlāʾ al-Dīn Tekesh (m. 596/1200), pour qui il travaille et dont il instruit le fils Muḥammad (m. 617/1220).",
            "À l'accession de ce dernier, son rang et sa fortune augmentent. Pauvre au départ, il devient riche, sans doute grâce à ces appuis. À Harāt (Hérat), le sultan ghouride lui fait bâtir une école, où il enseigne à de nombreux élèves.",
          ],
        },
        { b: "h", t: "Un débatteur redouté" },
        {
          b: "p",
          t: "Ses voyages sont pleins de controverses avec les partisans d'autres écoles : les Karrāmiyya, les muʿtazilites, les ḥanbalites. Sa réputation de débatteur lui vient de là. Il a consigné lui-même certaines de ces joutes dans un recueil à part, les *Munāẓarāt* (« Controverses »), rédigé autour de 582/1186 lors de son séjour au-delà de l'Oxus, et d'autres sont rapportées par des sources postérieures.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les Karrāmiyya", t: "Secte anthropomorphiste, qui tient les attributs divins pour des qualités corporelles de Dieu : l'adversaire par excellence d'un théologien qui défend la transcendance (*tanzīh*)." },
            { titre: "L'émeute de Fīrūzkūh", t: "Un débat avec le chef des Karrāmiyya à Fīrūzkūh, capitale d'une branche des Ghourides, provoque une émeute et le contraint à partir." },
            { titre: "La demande d'enterrement discret", t: "L'hostilité de la secte aurait été telle qu'il aurait demandé, sur son lit de mort, à être enterré en secret dans un lieu écarté, par crainte que ses ennemis n'exhument et ne mutilent son corps." },
            { titre: "La mort", t: "Il meurt à Harāt en 606/1210. Son testament (*Waṣiyya*), dicté peu avant, est traité dans le chapitre de la connaissance cité plus haut." },
          ],
        },
        {
          b: "histoire",
          titre: "Où lire sa vie",
          t: [
            "Les notices anciennes sont nombreuses : Ibn Abī Uṣaybiʿa (*ʿUyūn al-anbāʾ*), al-Qifṭī (*Ikhbār al-ʿulamāʾ*), Ibn Khallikān (*Wafayāt al-aʿyān*), al-Dhahabī (*Taʾrīkh al-Islām*), al-Subkī (*Ṭabaqāt al-Shāfiʿiyya*), Ibn Kathīr (*al-Bidāya wa-l-nihāya*) et d'autres. Parmi les travaux modernes, Shihadeh signale ceux de Muḥammad Ṣāliḥ al-Zarkān (dont la bibliographie des œuvres reste la plus utile, bien qu'incomplète et ancienne), de Georges Anawati, de Jacques Jomier (sur le commentaire coranique) et de Yasin Ceylan.",
            "Une prudence : les biographes admirent ou détestent Rāzī, et le récit de l'enterrement secret est l'un de ceux que la haine ou la piété peuvent avoir embellis. On le rapporte avec le « aurait » de la source.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Rāzī naît à Rayy en 544/1150 d'un père prédicateur, shāfiʿite et ashʿarite, et meurt à Harāt en 606/1210.",
            "Il s'attache lui-même à la chaîne d'al-Ashʿarī par son père, puis étudie auprès d'élèves d'al-Ghazālī et se forme seul à la philosophie.",
            "Il sert tour à tour les Ghourides et les Khwārazm-shāh, et enseigne à Harāt dans une école bâtie pour lui.",
            "Sa renommée de débatteur (*Munāẓarāt*) lui vaut l'hostilité des Karrāmiyya, jusqu'à l'émeute de Fīrūzkūh.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "oeuvres",
      titre: "Œuvres, phases de pensée et méthode de lecture",
      blocs: [
        {
          b: "p",
          t: "Rāzī est sans doute le théologien-philosophe le plus prolifique de la tradition arabe. Les biographes lui attribuent plus de deux cents titres, dont environ un tiers est conservé. Presque tous sont en arabe, quelques-uns en persan, et pour les plus importants il n'y a aucun doute d'attribution. Mais cette masse crée des pièges pour le lecteur, et ses œuvres de jeunesse et de maturité donnent parfois l'impression d'auteurs différents. Il faut donc les lire dans l'ordre.",
        },
        { b: "h", t: "Trois phases" },
        {
          b: "cartes",
          items: [
            { titre: "Phase 1 : l'ashʿarisme classique strict", t: "Ses premiers livres de kalām (*Uṣūl al-dīn*, *al-Ishāra*) reprennent la doctrine de l'école, avec ses maîtres, ses formules et son vocabulaire. L'ouvrage de droit *al-Maḥṣūl* date aussi de cette période." },
            { titre: "Phase 2 : la logique, puis la falsafa", t: "Dans la *Nihāyat al-ʿuqūl*, il introduit la logique aristotélicienne dans le kalām, tout en proclamant que le but reste apologétique : défendre le credo orthodoxe. Puis il adopte pleinement l'éclectisme de son temps et écrit sur la falsafa, la logique, la médecine et l'occulte. Il appelle ses livres de cette veine œuvres de *ḥikma* (sagesse, philosophie), par opposition à ses livres de *kalām*." },
            { titre: "Phase 3 : le retour au kalām et la synthèse", t: "Il revient à l'écriture de kalām, mais en fondant peu à peu le kalām et la falsafa en une théologie philosophique. C'est la phase des grandes sommes (*al-Arbaʿīn*, *al-Maṭālib al-ʿāliya*) et du commentaire coranique." },
          ],
        },
        {
          b: "rem",
          t: "Ce schéma est celui que Shihadeh retient d'après la chronologie des textes. C'est une lecture d'historien, appuyée sur des dates parfois incertaines. Ce qu'il y a de solide est le contraste entre les premiers livres, strictement ashʿarites, et les derniers, qui empruntent beaucoup aux muʿtazilites de Bassora et aux philosophes. Rāzī n'a pas pour autant cessé d'être ashʿarite : il reste dans l'école, qu'il transforme de l'intérieur.",
        },
        { b: "h", t: "Les œuvres de kalām et de droit" },
        {
          b: "cartes",
          items: [
            { titre: "*Uṣūl al-dīn* (*ʿAqāʾid ahl al-sunna*)", t: "« Les fondements de la religion », dont le titre exact est incertain. C'est le plus ancien livre de kalām connu de Rāzī, d'un ashʿarisme très classique : il y parle de « nos maîtres » (al-Ashʿarī m. vers 324/936, al-Bāqillānī m. 403/1013, al-Simnānī m. 444/1052, Abū Isḥāq al-Isfarāʾīnī m. 418/1027, al-Juwaynī m. 478/1085). Il est inédit à l'époque de l'étude de Shihadeh." },
            { titre: "*al-Ishāra fī ʿilm al-kalām*", t: "« L'Indication en science du kalām », de la même veine, un peu postérieure." },
            { titre: "*al-Maḥṣūl fī ʿilm uṣūl al-fiqh*", t: "Son grand ouvrage de théorie du droit, achevé en 576/1180, d'une influence considérable. Il intéresse l'éthique parce que les uṣūl al-fiqh sont l'autre lieu où se discute le statut des actes (voir « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa »). Son pendant plus bref est *Maʿālim uṣūl al-fiqh*." },
            { titre: "*Nihāyat al-ʿuqūl fī dirāyat al-uṣūl*", t: "Grand livre de kalām, inédit à l'époque de Shihadeh, étape de transition entre l'ashʿarisme ancien et la théologie philosophique : la logique aristotélicienne y entre dans le kalām." },
            { titre: "*al-Muḥaṣṣal* (*Muḥaṣṣal afkār al-mutaqaddimīn wa-l-mutaʾakhkhirīn*)", t: "« Le Résumé des pensées des anciens et des modernes » : un recueil de théologie philosophique, parmi ses livres les plus influents." },
            { titre: "*al-Arbaʿīn fī uṣūl al-dīn*", t: "« Les Quarante » : autre grand livre de kalām, postérieur au *Muḥaṣṣal* et antérieur à l'achèvement du *Tafsīr*. Il contient une version de l'argument du facteur déterminant que reprendra al-Ījī (voir « Al-Ījī : la raison ne fonde pas la valeur »)." },
            { titre: "*Maʿālim uṣūl al-dīn* et *Lawāmiʿ al-bayyināt*", t: "Les *Maʿālim* (« Les jalons des fondements de la religion ») sont un bref ouvrage de kalām, peut-être le dernier du genre qu'il ait écrit. Les *Lawāmiʿ al-bayyināt fī l-asmāʾ wa-l-ṣifāt* traitent des noms et des attributs divins." },
          ],
        },
        { b: "h", t: "Les œuvres de philosophie, de sciences et d'éthique du caractère" },
        {
          b: "cartes",
          items: [
            { titre: "*al-Mabāḥith al-mashriqiyya*", t: "« Les Recherches orientales » : le plus ancien livre de falsafa conservé de Rāzī, synthèse de jeunesse, dépendante d'Ibn Sīnā (m. 428/1037), d'Abū l-Barakāt al-Baghdādī (m. après 560/1165) et d'Abū Bakr al-Rāzī (m. vers 313/925). Il contient des vues qui diffèrent de celles qui le précèdent et le suivent : il ne représente pas la philosophie de sa maturité." },
            { titre: "*al-Mulakhkhaṣ fī l-ḥikma wa-l-manṭiq*", t: "« Le Résumé en philosophie et en logique », révisé en 579/1183, plus concis que les *Mabāḥith*, avec une section de logique et plus indépendant d'Ibn Sīnā. Le chapitre « Le manṭiq : histoire et place » le cite sans date ni description." },
            { titre: "*Sharḥ al-Kulliyyāt min kitāb al-Qānūn*", t: "Commentaire (vers 580/1184) de l'introduction théorique du *Qānūn* d'Ibn Sīnā, traité de médecine. Les renvois croisés entre ce livre et les *Mabāḥith* montrent que l'un au moins a été révisé." },
            { titre: "*Sharḥ al-Ishārāt wa-l-tanbīhāt* et *Lubāb al-Ishārāt*", t: "Le premier (vers 580/1184) est un commentaire critique des *Ishārāt* d'Ibn Sīnā, dont la partie de logique était inédite à l'époque de Shihadeh. Le second (597/1201) en est un abrégé critique. *Sharḥ ʿUyūn al-ḥikma*, commentaire d'un autre texte d'Ibn Sīnā, vient plus tard, après les *Maṭālib*." },
            { titre: "*Kitāb al-nafs wa-l-rūḥ* (*Kitāb fī ʿilm al-akhlāq*)", t: "L'œuvre principale de Rāzī sur la science du caractère, d'après Shihadeh, en deux parties : la théorie de cette science, puis l'éthique pratique. Ibn al-Akfānī (m. 749/1348, *Irshād al-qāṣid*) la cite avec la *Risāla fī l-akhlāq* d'Ibn Sīnā et *al-Fawz al-aṣghar* de Miskawayh comme trois traités typiques du genre. Sa diffusion paraît s'être restreinte ensuite." },
            { titre: "*al-Sirr al-maktūm*", t: "« Le secret caché », sur la théorie et la pratique de la magie, des talismans et de l'astrologie (*fī mukhāṭabat al-nujūm*), plutôt ancien. Une rumeur lui prête aussi de l'alchimie dans sa jeunesse. C'est un aspect surprenant de sa carrière, qu'on présente avec prudence : les savants de son temps ne séparaient pas toujours la philosophie naturelle de ces arts." },
          ],
        },
        { b: "h", t: "Les œuvres de la maturité" },
        {
          b: "cartes",
          items: [
            { titre: "*Munāẓarāt fī bilād mā warāʾ al-nahr* et *Iʿtiqādāt firaq al-muslimīn wa-l-mushrikīn*", t: "Les *Munāẓarāt* (vers 582/1186) rapportent ses débats en Transoxiane. Les *Iʿtiqādāt* (« Les croyances des sectes des musulmans et des polythéistes ») sont une courte hérésiographie qui, après la section sur la falsafa, se conclut par l'affirmation de l'orthodoxie de l'auteur." },
            { titre: "*Manāqib al-Imām al-Shāfiʿī*", t: "« Les mérites de l'imam al-Shāfiʿī » (597/1201) : défense du shāfiʿisme contre les critiques des ḥanafites." },
            { titre: "*al-Jabr wa-l-qadar*", t: "« La contrainte et le décret » : un traité tardif sur le destin et le choix humain, avec des preuves rationnelles, scripturaires et traditionnelles. L'édition le publie comme neuvième livre des *Maṭālib*, mais Shihadeh montre qu'il en est distinct (style, plan initial, manuscrits, mention séparée chez les biographes sous le titre *al-Qaḍāʾ wa-l-qadar*). C'est la source majeure de sa théorie du destin." },
            { titre: "*al-Tafsīr al-kabīr* (*Mafātīḥ al-ghayb*)", t: "« Les Clés de l'invisible » : le commentaire coranique monumental, commencé vers 595/1199, dont les parties tardives sont écrites vers 601-603/1204-1207. Rāzī en est bien l'auteur : l'idée qu'un élève l'aurait achevé semble sans fondement, selon Shihadeh. Un commentaire plus bref, *Asrār al-tanzīl wa-anwār al-taʾwīl*, existe aussi." },
            { titre: "*al-Maṭālib al-ʿāliya min al-ʿilm al-ilāhī*", t: "« Les Hautes visées de la science divine » : son œuvre philosophique et théologique la plus longue et à bien des égards la plus intéressante. Les livres 1 et 2 sont datés de 603/1207, les livres 3 à 7 de 605/1208-1209 ; le livre 8 est inachevé et non daté." },
            { titre: "*Risālat Dhamm ladhdhāt al-dunyā*", t: "« Épître du blâme des plaisirs de ce monde » (604/1208), court écrit éthique de la fin de sa vie, étudié dans « Rāzī : plaisir, douleur et pessimisme »." },
          ],
        },
        {
          b: "histoire",
          titre: "Une énigme de date, un enjeu de poids",
          t: "Le *Dhamm* est daté de 604/1208 mais renvoie aux livres 3 et 4 des *Maṭālib*, qui sont datés de 605/1208-1209, donc plus tard. Une explication possible est que ces livres ont été écrits en 603/1207 puis révisés en 605. Mais alors, demande Shihadeh, pourquoi les *Maṭālib* n'ont-ils pas été achevés avant d'être révisés ? La question compte : plus les *Maṭālib* sont anciens, plus le *Dhamm* pèse comme expression de la pensée finale de Rāzī.",
        },
        { b: "h", t: "Autres titres de la bibliographie" },
        {
          b: "cartes",
          items: [
            { titre: "Théologie et sciences religieuses", t: "*Asās al-taqdīs* (« Les fondements de la sanctification de Dieu ») ; *al-Masāʾil al-khamsūn* (« Les cinquante questions ») ; *ʿIṣmat al-anbiyāʾ* (« L'impeccabilité des prophètes ») ; *al-Khalq wa-l-baʿth* (« La création et la résurrection ») ; *Aḥkām al-basmala* (sur les règles relatives à la formule *bismillāh*)." },
            { titre: "Sciences et arts", t: "*al-Firāsa* (« La physiognomonie ») ; *al-Āyāt al-bayyināt fī l-manṭiq* (sur la logique) ; *Jāmiʿ al-ʿulūm* et *al-Barāhīn*, en persan." },
            { titre: "Lettres et testament", t: "*al-Risāla al-Kamāliyya*, qui existe en arabe et en persan ; *Waṣiyya*, le testament." },
          ],
        },
        { b: "h", t: "Comment lire un auteur aussi prolifique" },
        {
          b: "p",
          t: "Shihadeh en tire une méthode, utile pour tout lecteur de Rāzī (et de bien d'autres auteurs de cette tradition).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Ne jamais citer un seul livre comme « la » position de Rāzī.** On trouve aisément des vues opposées dans ses autres ouvrages, publiés ou plus tardifs.",
            "**Dater avant de citer.** Les œuvres anciennes et tardives donnent l'impression d'auteurs très différents, ce que l'étude de la chronologie permet de comprendre.",
            "**Ne pas conclure de son silence.** Il traite souvent un problème à fond dans un livre, puis n'y renvoie qu'en passant, parfois sans le rappeler. Conclure qu'il ne s'est pas posé une question parce qu'un livre n'en parle pas est donc souvent faux. Dans un livre il écrit lui-même qu'il évitera ce qui est discuté ailleurs.",
            "**Se méfier des renvois internes.** Certains livres ont été révisés des années après leur première rédaction : une référence peut avoir été insérée plus tard.",
          ],
        },
        {
          b: "ex",
          titre: "Le même poète, deux jugements",
          t: "Dans l'*Ishāra*, ouvrage ancien, le poète Abū l-ʿAlāʾ al-Maʿarrī (m. 449/1058) est maudit pour son hérésie. Dans le *Tafsīr* et les *Maṭālib*, tardifs, il est cité avec estime comme un « sage des poètes » (*ḥakīm al-shuʿarāʾ*). Qui citerait l'un des deux livres seul prêterait à Rāzī un jugement qui n'a jamais été définitif.",
        },
        {
          b: "piege",
          titre: "« Rāzī dit que… »",
          t: "Cette formule est la plus fréquente des erreurs. Elle suppose une doctrine unique, alors que sa pensée a connu trois phases. Un lecteur honnête écrit « dans les *Maṭālib*, Rāzī soutient… » ou « le jeune Rāzī soutenait… ». Les chapitres de la série suivent cette règle.",
        },
        {
          b: "retenir",
          t: [
            "Plus de deux cents titres attribués, environ un tiers conservé ; trois phases : ashʿarisme strict, logique puis falsafa, synthèse du kalām et de la falsafa.",
            "Ses grandes sommes tardives sont les *Maṭālib*, le *Tafsīr* et le *Jabr wa-l-qadar*, auxquels s'ajoute l'épître *Dhamm ladhdhāt al-dunyā* (604/1208), dont la datation relative aux *Maṭālib* est une énigme.",
            "Règles de lecture : dater, ne pas citer un seul livre, ne pas conclure d'un silence, se méfier des renvois internes.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "these",
      titre: "Deux éthiques, une thèse : le plan de Shihadeh",
      blocs: [
        {
          b: "p",
          t: "Pourquoi une série sur l'éthique d'un théologien ? Parce que, selon Shihadeh, Rāzī est un philosophe moral original, que l'histoire de l'éthique a longtemps négligé. L'étude suit une idée directrice, la plus fertile qu'on ait proposée pour lire sa pensée.",
        },
        { b: "h", t: "Deux traditions qui s'ignorent" },
        {
          b: "cartes",
          items: [
            { titre: "L'éthique de l'action : kalām et uṣūl al-fiqh", t: "Elle se demande quelle est la nature de la justice de Dieu, la bonté de ses actes, et pose des principes généraux de conduite pour les hommes. Ses outils sont l'analyse du langage moral, la métaphysique et l'épistémologie. Pour la raison de son intérêt exclusif pour l'acte (physique des atomes et des accidents, centralité de l'action divine, influence du droit), voir « L'éthique du kalām : cadre, sources et auteurs »." },
            { titre: "L'éthique du caractère : falsafa et ʿilm al-akhlāq", t: "Elle étudie comment se forme un caractère, par l'acquisition de vertus, dispositions internes de l'individu. Elle vient des philosophes grecs et de leurs héritiers de langue arabe (voir « Bonheur, sagesse et vertus » pour la tradition antique dont ils partent)." },
          ],
        },
        {
          b: "p",
          t: "Ces deux traditions se sont longtemps ignorées : chacune écartait en bloc les notions de l'autre, sans dialogue. Al-Ghazālī, critique des falāsifa mais profondément influencé par eux, ouvre une brèche ; Rāzī, un siècle plus tard, ouvre la voie large d'une synthèse du kalām et de la falsafa.",
        },
        { b: "h", t: "Une thèse en quatre points" },
        {
          b: "liste",
          num: true,
          items: [
            "Rāzī développe une théorie métaéthique originale.",
            "Cette théorie sous-tend deux éthiques : celle de l'action (kalām, droit) et celle du caractère (falsafa).",
            "Elle s'éloigne du volontarisme ashʿarite classique, pour qui est bon ce que Dieu commande.",
            "Elle est cohérente, malgré son éclectisme (elle emprunte aux ashʿarites, aux muʿtazilites et aux philosophes) et sa sophistication.",
          ],
        },
        {
          b: "p",
          t: "Le cœur de la thèse tient en un raisonnement, qu'on peut écrire ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La valeur d'un acte se mesure, pour Rāzī, à ses conséquences : c'est le conséquentialisme.",
            "La valeur d'un caractère se mesure à la perfection de l'âme : c'est le perfectionnisme.",
            "Dans les deux cas, le bien est ce qui conduit à un état final désirable.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : conséquentialisme et perfectionnisme sont deux versions d'une seule éthique **téléologique**, et non deux théories séparées. Mais Shihadeh fait une réserve de taille : au niveau normatif, le lien entre l'éthique de l'action et celle du caractère reste peu développé chez Rāzī ; c'est au niveau métaéthique que l'unité est claire. Les définitions de ces trois mots, et la différence avec la déontologie et l'éthique du commandement divin, sont données dans « L'éthique du kalām : cadre, sources et auteurs » (section « Typologie des théories éthiques du kalām ») ; celle de la distinction entre métaéthique et éthique normative, dans « Qu'est-ce que la philosophie morale ? ». On ne les redéfinit pas.",
        },
        {
          b: "rem",
          titre: "Une frontière discutée",
          t: "Shihadeh note que la division entre métaéthique et éthique normative n'est pas acceptée par tous, car les deux champs ne s'excluent probablement pas : la façon dont on répond à « que veut dire bon ? » conditionne ce qu'on tient pour bon. C'est précisément le cas de Rāzī, chez qui une définition de la valeur (métaéthique) emporte une règle de conduite (normative).",
        },
        { b: "h", t: "Un portrait philosophique" },
        {
          b: "p",
          t: "Rāzī est moins un moraliste qu'al-Ghazālī, dont les exhortations spirituelles sont plus élaborées. Il est, en revanche, un philosophe éthique d'une analyse remarquablement profonde : ses discussions de certains thèmes éthiques rivalisent avec les textes muʿtazilites conservés. Il connaît ces écrits de première main, en particulier ceux de l'école d'Abū l-Ḥusayn al-Baṣrī (m. 436/1044, branche de Bassora), dans une mesure sans précédent chez les critiques ashʿarites avant lui, et que ses successeurs sunnites n'ont guère dépassée, la théologie muʿtazilite devenant moins pertinente pour eux. Son influence sur l'éthique ultérieure est forte, surtout en kalām : c'est l'une des raisons pour lesquelles al-Ījī (voir « Al-Ījī : la raison ne fonde pas la valeur ») le reprend sans cesse.",
        },
        { b: "h", t: "Pourquoi traiter l'action et le caractère séparément" },
        {
          b: "p",
          t: "Rāzī ne fond pas l'éthique du caractère dans la jurisprudence. Trois raisons à cela. Les mutakallimūn classiques n'étudient que l'action, parce qu'ils s'intéressent au rapport des actes de Dieu à ses créatures ; or Rāzī aborde l'action divine à partir d'une analyse minutieuse de l'action humaine. Il travaille ensuite dans des traditions distinctes, chacune avec son champ et son ethos, et ne tente pas de les synthétiser, mais il donne des lignes générales sur leur rapport. Enfin, il débute comme théologien ashʿarite classique, peu soucieux du caractère : l'action a donc la priorité dans sa carrière, et même plus tard son analyse de l'action ne présuppose pas une théorie du caractère (qui donnerait normalement au caractère le premier rôle moral), bien qu'une telle théorie la complète.",
        },
        { b: "h", t: "Le plan de l'ouvrage et de la série" },
        {
          b: "p",
          t: "Le livre de Shihadeh a quatre chapitres, suivis d'une annexe : l'édition critique de l'épître *Dhamm ladhdhāt al-dunyā*. La série du site le suit, en y ajoutant un chapitre d'ouverture, celui-ci.",
        },
        {
          b: "cartes",
          items: [
            { titre: "I. La théorie de l'action : ce chapitre", t: "Le motif, l'hédonisme psychologique, le calcul des motifs, l'action vaine, le destin dans son rapport à l'éthique. Le débat sur la liberté et la détermination, avec ses preuves et ses objections, est traité dans « La théorie de l'action humaine de Rāzī » (Philosophie de la nature). La psychologie de l'âme et des facultés est dans « Âme et volonté dans la tradition islamique » (Philosophie de l'esprit)." },
            { titre: "II. L'éthique de l'action : trois chapitres", t: "« Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa » : le subjectivisme et le volontarisme ashʿarites, la définition de la valeur par la fin, l'obligation prudentielle, le droit, la *maṣlaḥa*, l'altruisme muʿtazilite et la sympathie. « Rāzī contre le réalisme muʿtazilite et éthique divine » : la réfutation de l'argument des aspects et de l'essence, les évidences morales, la motivation de Dieu, la *ʿilla*, la véracité divine. « Rāzī conventionnaliste : convention, ordre et pouvoir » : l'origine sociale des normes, la loi révélée, l'imamat, le mal moindre." },
            { titre: "III. Le perfectionnisme", t: "« Rāzī perfectionniste : vertu, perfection et prophétie » : les trois sens de la vertu, l'amour de Dieu, la supériorité des anges et des prophètes, la critique d'Ibn Sīnā, la preuve de la prophétie, la sotériologie." },
            { titre: "IV. Le pessimisme tardif", t: "« Rāzī : plaisir, douleur et pessimisme » : la nature du plaisir et de la douleur, la théodicée, le *Dhamm ladhdhāt al-dunyā*, le pessimisme moral, social et épistémologique. Pour son scepticisme, voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme »." },
          ],
        },
        {
          b: "p",
          t: "Les grandes questions de fond de ce plan (la raison peut-elle fonder la valeur ? Dieu est-il tenu à quelque chose ? la vertu est-elle une perfection ?) sont traitées dans les chapitres consacrés à ḥusn et qubḥ, aux muʿtazilites, à la finalité divine, à l'obligation et à la rétribution. D'autres notions que l'index du livre signale (taklīf mā lā yuṭāq, istiḥqāq, kasb, istiṭāʿa, occasionnalisme, miracles) y sont traitées aussi ; on ne les rouvre pas ici.",
        },
        {
          b: "retenir",
          t: [
            "Deux traditions longtemps séparées : l'éthique de l'action (kalām, uṣūl al-fiqh) et l'éthique du caractère (falsafa) ; al-Ghazālī prépare, Rāzī réalise en partie leur rencontre.",
            "Thèse : une même métaéthique soutient un conséquentialisme pour l'action et un perfectionnisme pour le caractère : une seule éthique téléologique, claire au niveau métaéthique, peu développée au niveau normatif.",
            "Rāzī traite l'action humaine d'abord, parce que le kalām étudie l'action divine à partir d'elle.",
            "La série : cet ouvrage, puis cinq chapitres (conséquentialisme, contre le réalisme, convention et politique, perfection et prophétie, plaisir et pessimisme).",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "motif",
      titre: "Motif, but et dissuasion",
      blocs: [
        {
          b: "p",
          t: "On ne comprend pas l'éthique de Rāzī sans sa théorie de l'action, que Shihadeh juge centrale à sa métaéthique. La raison est simple : qu'une valeur soit objective ou subjective, il faut dire comment elle fait agir. Pour un ashʿarite qui veut parler de Dieu à partir de l'homme, cela revient à demander ce qui meut un agent. Rāzī répond par la notion de **motif**. Elle a une histoire : chez le jeune ashʿarite des *Uṣūl al-dīn*, la thèse muʿtazilite selon laquelle l'acte suit le motif est rejetée (le dormeur agit sans motif, et si Dieu crée l'acte, il ne serait pas lié par le motif de l'homme) ; dans les œuvres tardives, elle devient le pivot de sa théorie, avec une longue section dans les *Maṭālib* (III, 7-73).",
        },
        {
          b: "def",
          titre: "motif (*dāʿī*) et dissuasion (*ṣārif*)",
          t: [
            "Le **motif** (*dāʿī*) est la présence chez l'agent d'une connaissance (*ʿilm*), d'une conviction (*iʿtiqād*) ou d'une présomption (*ẓann*) qu'il a un avantage prépondérant (*maṣlaḥa rājiḥa*) à accomplir tel acte. Ce jugement fait naître dans son cœur une inclination décisive (*mayl jāzim*) à l'accomplir (*Maṭālib*, III, 9).",
            "Inversement, la connaissance, la conviction ou la présomption d'un désavantage prépondérant (*mafsada*) à accomplir l'acte provoque une aversion (*nafra*) : on parle alors de **dissuasion** (*ṣārif*) (*Maṭālib*, III, 13).",
          ],
        },
        {
          b: "p",
          t: "Pour les autres objections de Rāzī (le doigt qui bouge pendant qu'on réfléchit, le dormeur qui se retourne) et les facteurs qui, selon lui, déterminent ce qui nous vient à l'esprit, voir « Âme et volonté dans la tradition islamique » (Philosophie de l'esprit), section « Volonté et motif ». On ne les reprend pas ici ; on retient ce qui sert l'éthique.",
        },
        {
          b: "rem",
          titre: "Motif et prépondérant",
          t: "Le motif n'est pas le *murajjiḥ* (le facteur quelconque qui fait pencher un possible vers l'existence) : c'est la forme que ce facteur prend chez un agent connaissant. Le principe général du prépondérant est exposé dans « Nécessaire, possible, cause et Dieu comme Être nécessaire » (Métaphysique) ; ici on ne garde que le motif au service de l'éthique.",
        },
        { b: "h", t: "Un jugement de préférence" },
        {
          b: "p",
          t: "Le motif n'est pas une simple pulsion : c'est un **jugement de préférence qui pèse un bénéfice (*manfaʿa*) et un dommage (*maḍarra*)**. Sans jugement que le bénéfice l'emporte, il n'y a pas de motif d'agir ; sans jugement que le dommage l'emporte, pas de motif de s'abstenir (*Maṭālib*, III, 12). La pesée, c'est l'esprit qui la fait : Rāzī reconnaît donc implicitement à l'esprit une capacité de discernement des avantages et des torts. La thèse sur al-Ījī remarque que ce dernier admet aussi cette capacité, mais, à la différence des muʿtazilites, n'y voit pas une valeur véritablement fiable : c'est le point où se joue la discussion de « Al-Ījī : la raison ne fonde pas la valeur ».",
        },
        {
          b: "piege",
          titre: "Une citation à reformuler",
          t: "La traduction française de la phrase de Rāzī sur cette pesée, telle qu'on la lit dans la thèse sur al-Ījī, est confuse : les négations y sont déplacées. Le sens est celui-ci : l'absence du jugement de supériorité du bénéfice enlève le motif d'agir, l'absence du jugement de supériorité du dommage enlève le motif de s'abstenir.",
        },
        { b: "h", t: "Le but et le motif ne sont pas la même chose" },
        {
          b: "def",
          titre: "but (*gharaḍ*)",
          t: "Le **but** (*gharaḍ*) est la cause finale de l'acte : le bénéfice désiré lui-même. Le **motif** est la connaissance ou la croyance de ce bénéfice. Les deux ne se confondent pas.",
        },
        {
          b: "p",
          t: "Rāzī en tire un argument (*Maṭālib*, III, 17-18, dans une section qui établit que seules la conviction et la présomption ont un effet de motivation) : dire « l'acte est bon, ou bénéfique, en soi, donc c'est son motif » est une façon de parler imagée, car un acte bénéfique n'est jamais cause de ce qu'on l'accomplisse. **Conclusion** : ce qui fait de quelqu'un un agent (*fāʿiliyya*), c'est la connaissance qu'il a du bénéfice ; ce n'est pas le bénéfice lui-même. Même la promesse et la menace de Dieu ne motivent pas en tant que telles : elles motivent par la connaissance des avantages et des dommages de l'au-delà qu'elles annoncent.",
        },
        {
          b: "ex",
          titre: "Le remède amer",
          t: "Le médicament que tu avales n'est pas ce qui te pousse à l'avaler. Ce qui te pousse, c'est de savoir (ou de croire, ou de présumer) qu'il guérit. Si tu avales le même sirop en le prenant pour du jus de fruit, son pouvoir de guérison ne te meut pas, parce que tu ne le connais pas. Le but est la guérison ; le motif est la connaissance qu'on en a.",
        },
        {
          b: "rem",
          titre: "Un internalisme avant la lettre",
          t: "La thèse selon laquelle seule la connaissance du bénéfice motive (et non le bénéfice en soi) est une forme d'**internalisme motivationnel** : un jugement sur ce qu'il y a à faire est, par lui-même, relié à une motivation. L'internalisme et l'externalisme sont présentés dans « Métaéthique, valeurs et faits ». Chez Rāzī, la connaissance motive en passant par l'inclination du cœur, c'est-à-dire qu'elle n'agit pas sans lui.",
        },
        { b: "h", t: "Connaissance, conviction, présomption : la force d'un motif" },
        {
          b: "p",
          t: "Les trois états cognitifs qui peuvent constituer un motif n'ont pas la même force.",
        },
        {
          b: "liste",
          items: [
            "La **connaissance** est un motif plus fort que la **conviction** (ou croyance), car celle-ci, si ferme soit-elle, reste exposée au doute.",
            "La **présomption** (*ẓann*) est plus faible encore, et elle a besoin d'indices externes (*qarāʾin*) pour atteindre un niveau comparable à celui des deux autres.",
            "Dans chaque catégorie, la force varie. Une présomption fondée sur un seul informateur motive moins qu'une autre fondée sur plusieurs récits, qui à son tour motive moins que d'avoir assisté soi-même à l'événement.",
            "Un motif peut l'emporter sur un meilleur état cognitif à cause d'interférences : l'imitation non critique (*taqlīd*) motive parfois plus fort chez l'un que la connaissance chez l'autre, parce que l'habitude, la coutume sociale ou l'attente d'un éloge ou d'un profit s'y ajoutent.",
          ],
        },
        {
          b: "ex",
          titre: "Le lion sur la route",
          t: "Si je sais, si je crois fermement ou si je pense seulement qu'un lion est sur la route, j'ai dans chaque cas un motif d'éviter cette route. Plus l'état est fort, plus le motif l'est : voir le lion de mes yeux surpasse l'avoir entendu dire une fois, et l'on ne prend pas un détour pour un simple soupçon que si le trajet de remplacement coûte peu.",
        },
        {
          b: "rem",
          titre: "Deux présentations qui divergent légèrement",
          t: "La thèse sur al-Ījī rapporte que, chez Rāzī, la connaissance et la conviction sont presque équivalentes pour la poussée à l'action, la présomption devant s'appuyer sur des indices pour les égaler. Shihadeh insiste plutôt sur la supériorité de la connaissance sur la conviction. Les deux lectures s'accordent sur l'essentiel : les trois états peuvent motiver, par degrés, et aucun ne motive si l'agent n'en juge pas le bénéfice prépondérant. Pour les degrés d'assentiment en général, voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » (Théorie de la connaissance).",
        },
        { b: "h", t: "Du motif à la volonté" },
        {
          b: "p",
          t: "La connaissance motive-t-elle directement, ou par l'intermédiaire d'une inclination ou volonté ? Rāzī retient la seconde réponse : la connaissance est le seul déterminant, mais elle agit en faisant naître une inclination (*mayl*) ou, pour le motif négatif, une aversion (*nafra*). Cela explique comment plusieurs convictions simultanées produisent une seule volonté.",
        },
        {
          b: "ex",
          titre: "La visite à l'ami (exemple de Rāzī)",
          t: "Quelqu'un sort pour rendre visite à un ami, puis se rappelle une affaire à régler chez lui. Il a deux motifs en conflit. S'il croit les deux bénéfices égaux, il n'incline vers aucun côté, reste sur place, indécis et sans volonté d'agir. Dès qu'il « lui vient à l'esprit » (*waqaʿa fī khāṭirihi*) que l'un l'emporte, il se dirige aussitôt de ce côté.",
        },
        {
          b: "p",
          t: "L'exemple fixe le vocabulaire de la volonté : la **volonté décisive** (*irāda jāzima*) n'est ni un choix distinct, ni un décret de l'agent, mais l'inclination qui découle naturellement du motif prépondérant. Cette définition aura une conséquence pour Dieu, à qui Rāzī, dans les *Maṭālib*, refusera la volonté au sens ordinaire du mot : voir « Rāzī contre le réalisme muʿtazilite et éthique divine ».",
        },
        {
          b: "retenir",
          t: [
            "Motif (*dāʿī*) : la connaissance, la conviction ou la présomption d'un avantage prépondérant, qui produit une inclination décisive ; dissuasion (*ṣārif*) : celle d'un désavantage, qui produit l'aversion.",
            "Le but (*gharaḍ*) est le bénéfice ; le motif est la connaissance qu'on en a. Ce n'est jamais le bien en soi qui motive.",
            "Le motif est un jugement de préférence qui pèse bénéfice et dommage.",
            "Force : connaissance, puis conviction, puis présomption ; elle varie avec la source (un témoin, plusieurs, la vue directe) et avec les interférences (taqlīd, habitude, attente d'éloge).",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "hedonisme",
      titre: "Hédonisme psychologique",
      blocs: [
        {
          b: "p",
          t: "Si le motif est un jugement sur ce qui est avantageux, il reste à dire ce qu'est un avantage. Rāzī répond sans détour : en dernière analyse, un seul objet est recherché pour lui-même, le plaisir ; un seul est fui pour lui-même, la douleur.",
        },
        {
          b: "def",
          titre: "hédonisme psychologique",
          t: [
            "L'**hédonisme psychologique** est une thèse *descriptive* sur la motivation : tout agent ne recherche, en dernière analyse, que le plaisir et n'évite que la douleur, et tout le reste n'est voulu que comme moyen.",
            "Il se distingue de l'**hédonisme éthique** (ou normatif) : le plaisir est le seul bien, ou celui qu'il faut produire. Les deux thèses sont indépendantes : on peut croire que chacun cherche son plaisir sans croire qu'il le *doit*, et inversement. Le passage de Rāzī étudié ici est du premier type ; ce qu'il en tire pour la définition de la valeur est l'objet de « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa ».",
          ],
        },
        { b: "h", t: "L'argument" },
        {
          b: "liste",
          num: true,
          items: [
            "On sait de façon immédiate (*ḍarūra*) que la nature humaine (*ṭabʿ*, *fiṭra*) penche vers une chose qu'elle trouve désirable en soi et repousse une autre qu'elle trouve indésirable en soi.",
            "En se repliant sur soi, on constate que la chose recherchée en soi est ou bien le plaisir (*ladhdha*), ou bien la joie (*surūr*) ; la chose évitée en soi, la douleur (*alam*) ou le chagrin (*ghamm*).",
            "Tout le reste n'est recherché ou évité qu'en vue de l'un ou de l'autre : ce dont l'occurrence mène au plaisir ou à la joie est recherché pour autre chose, ce dont l'occurrence mène à la douleur ou au chagrin est évité à cause d'autre chose.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** (*Maṭālib*, III, 21-22) : les mots *khayr* (bien) et *maṣlaḥa* (avantage) désignent tout ce qui est recherché, en soi ou en vue d'autre chose ; les mots *sharr* (mal) et *mafsada* (désavantage) tout ce qui est évité, en soi ou en vue d'autre chose. Ce sont des **mots relationnels** : ils ne disent pas ce qu'est une chose, mais comment un être qui désire se rapporte à elle.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Recherché en soi", t: "Le plaisir (*ladhdha*) ou la joie (*surūr*). Seuls fins dernières." },
            { titre: "Évité en soi", t: "La douleur (*alam*) ou le chagrin (*ghamm*). Seuls maux derniers." },
            { titre: "Bien et avantage (*khayr*, *maṣlaḥa*)", t: "Tout ce qui est recherché, pour soi ou pour autre chose. *Manfaʿa* (bénéfice) est le terme voisin dans la description du motif." },
            { titre: "Mal et désavantage (*sharr*, *mafsada*)", t: "Tout ce qui est évité, pour soi ou pour autre chose. *Maḍarra* (dommage) est le terme voisin." },
          ],
        },
        { b: "h", t: "Contre ʿAbd al-Jabbār" },
        {
          b: "p",
          t: "Pour le muʿtazilite ʿAbd al-Jabbār (m. 415/1025, *al-Mughnī*, VI/1, 196), le motif est la connaissance de ce qui est moralement bon en soi ou bénéfique pour l'agent, même s'il reconnaît que la plupart des actes visent le second. Rāzī va plus loin que lui : la considération de l'avantage personnel est la seule base ultime de la motivation. Deux motifs distincts (le bien moral et l'avantage) se réduisent donc à un seul. Pour le muʿtazilite, un agent peut avoir pour motif de faire le bien parce qu'il est bien ; pour Rāzī, un tel motif revient à un plaisir (celui d'être juste, d'être loué, d'éviter le remords) ou à un avantage futur.",
        },
        { b: "h", t: "Objections" },
        {
          b: "cartes",
          items: [
            { titre: "Confondre motivation et justification", t: "Que chacun cherche son plaisir dit pourquoi il agit, non ce qu'il doit faire. Rāzī le sait : sa réponse implicite est que sa métaéthique définit le bien par la *maṣlaḥa*, de sorte que ce qui motive et ce qui est bon se rejoignent (voir le chapitre suivant). La difficulté ne disparaît pas : elle se déplace vers cette définition. Voir « Métaéthique, valeurs et faits » pour le débat sur le passage du fait à la valeur." },
            { titre: "Le paradoxe de Butler", t: "Joseph Butler (*Sermons*, 1726) objecte que le plaisir naît de la satisfaction d'un désir dirigé vers autre chose que lui : on goûte la nourriture parce qu'on avait faim d'elle, non l'inverse. Si cela est vrai, le plaisir n'est pas ce qu'on cherche en premier. Rāzī répondrait que ce qu'on cherche en soi, c'est l'état agréable lui-même, dont l'objet n'est qu'un moyen. Le débat reste ouvert." },
            { titre: "Les autres et les valeurs", t: "Si seul le plaisir est recherché en soi, comment expliquer l'altruisme et le sacrifice ? La réponse de Rāzī (la sympathie générique, la joie du bien d'autrui) est le sujet de « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa ». Le « cas de la machine à expériences » de Nozick, présenté dans « Déontologie et conséquentialisme », est l'objection moderne la plus célèbre à l'idée qu'on ne veut que du plaisir." },
          ],
        },
        { b: "h", t: "Trois dommages, trois bénéfices" },
        {
          b: "p",
          t: "Dans ce schéma, ce qu'on cherche et ce qu'on évite en soi se déploient en trois types chacun, qui servent d'éléments simples au calcul des motifs. Les deux séries se répondent point par point.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dommages, évités en soi", t: "(a) Le dommage réel : l'expérience immédiate de la douleur. (b) La négation d'un bénéfice : perdre ce qu'on aurait gagné. (c) La négation de ce qui prévient un dommage : perdre la protection contre le mal (une porte qui ne ferme plus)." },
            { titre: "Bénéfices, recherchés en soi", t: "(a) Le bénéfice réel : l'expérience immédiate du plaisir. (b) La prévention d'un dommage : avaler un remède pour éviter la maladie. (c) La prévention de ce qui entrave un bénéfice : déblayer la route qui mène au marché." },
          ],
        },
        {
          b: "p",
          t: "Ces types n'ont pas la même force. S'attendre à un dommage est un motif plus fort que s'attendre à la négation d'un bénéfice égal. Et, comme on l'a vu, la force globale d'un motif dépend aussi de ce qu'il repose sur une connaissance, une conviction ou une présomption.",
        },
        {
          b: "retenir",
          t: [
            "Rāzī soutient un hédonisme psychologique : le plaisir (ou la joie) est seul recherché en soi, la douleur (ou le chagrin) seule fuie en soi.",
            "Bien (*khayr*, *maṣlaḥa*) et mal (*sharr*, *mafsada*) sont des mots relationnels : ils désignent ce qui est recherché ou évité.",
            "Contre ʿAbd al-Jabbār, il ramène le bien moral en soi à l'avantage de l'agent.",
            "Trois types de dommage et trois types de bénéfice, de force inégale, servent d'éléments au calcul.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "calcul",
      titre: "Le calcul des motifs",
      blocs: [
        {
          b: "p",
          t: "Dans la vie réelle, un acte apporte rarement que des avantages ou que des torts. L'agent évalue donc, dans son esprit, des avantages et des inconvénients de nature et de force diverses. Rāzī décrit cette évaluation comme un calcul.",
        },
        { b: "h", t: "L'algorithme" },
        {
          b: "liste",
          num: true,
          items: [
            "L'esprit de l'agent évalue, pour chaque acte possible, les avantages et les inconvénients qu'il y attend.",
            "Il les additionne et les soustrait.",
            "Si l'acte lui paraît purement avantageux, il est **motivé de façon contraignante** (*iljāʾ* ; l'agent est *muljaʾ*) et agit par nécessité ; s'il lui paraît purement désavantageux, il s'en abstient.",
            "S'il lui paraît mixte, il agit ou s'abstient selon ce qu'il juge prépondérant.",
            "Si les deux plateaux se valent, il s'abstient : c'est le **tawaqquf**, la suspension.",
            "Avec plusieurs cours possibles, il y a une seconde étape : la somme finale des sommes de tous les cours envisagés produit la volonté qui motive l'action.",
          ],
        },
        {
          b: "p",
          t: "Rāzī emploie lui-même un langage mathématique. Des motifs opposés et équivalents s'annulent, comme des quantités égales de signe contraire ; la quantité qui reste (*ʿadad zāʾid*, littéralement « le nombre excédentaire ») demeure « motif pur » (*khāliṣ*) de l'action (*Maṭālib*, III, 26).",
        },
        {
          b: "ex",
          titre: "Trois actes à comparer",
          t: [
            "Un agent évalue trois actes. L'acte A comporte des bénéfices de 5 et des dommages de 2 ; l'acte B, 4 et 0 ; l'acte C, 3 et 3.",
            "Valeurs nettes : A = 5 − 2 = 3, B = 4 − 0 = 4, C = 3 − 3 = 0. L'acte B l'emporte : l'agent l'accomplit (valeur 4). Pour C, des motifs opposés équivalents s'annulent : aucune inclination ne subsiste. Si A et B avaient eu la même valeur nette, l'agent se serait abstenu (*tawaqquf*) jusqu'à ce que lui vienne à l'esprit une préférence.",
          ],
        },
        {
          b: "piege",
          titre: "Des nombres de lecture, non des mesures",
          t: "Rāzī ne donne pas de valeurs chiffrées à un acte. Les nombres ci-dessus sont un moyen de lire son modèle, non une méthode de mesure qu'on lui attribuerait. Et les unités ne sont pas homogènes : un dommage attendu pèse plus que la perte d'un bénéfice égal, une connaissance plus qu'une présomption. Une addition ne tient compte de ces coefficients que si l'on les ajoute à la main.",
        },
        {
          b: "piege",
          titre: "Deux sens de « tawaqquf »",
          t: "Le mot désigne ici l'abstention de l'agent qui hésite entre deux actes d'égale valeur. Il désigne aussi, dans la discussion sceptique, la suspension du jugement quand les preuves se valent, sujet du chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ». L'analogie est réelle (dans les deux cas, l'égalité des raisons bloque la décision), mais ce sont deux questions : l'une pratique, l'autre théorique.",
        },
        { b: "h", t: "L'origine du mot : iljāʾ" },
        {
          b: "p",
          t: "L'idée de **motivation contraignante** vient des muʿtazilites. ʿAbd al-Jabbār emprunte le mot à Abū Hāshim al-Jubbāʾī (m. 321/933) pour décrire un cas limite : celui de l'acte que l'agent est virtuellement forcé de choisir, parce qu'un seul motif assez fort s'impose à lui. Les muʿtazilites tenaient donc la motivation contraignante pour un cas extrême, qui n'est pas représentatif de l'action humaine en général. Rāzī l'étend à toute action humaine : tout acte volontaire, une fois le motif prépondérant présent, a lieu par nécessité.",
        },
        {
          b: "rem",
          titre: "Utilitarisme ou psychologie ?",
          t: "Le calcul de Rāzī ressemble au calcul des plaisirs et des peines de Bentham (voir « Déontologie et conséquentialisme »). La ressemblance est de surface. Le calcul de Bentham est un instrument de décision *normatif* et impartial : le législateur, ou chacun, doit compter les plaisirs de tous. Celui de Rāzī est une description *psychologique* : il dit comment un agent décide en fait, d'après ses propres évaluations, et ne compte que ses propres avantages. Comment cette description devient un critère de l'obligation est l'objet du chapitre suivant de la série.",
        },
        { b: "h", t: "Rāzī et les muʿtazilites de Bassora" },
        {
          b: "p",
          t: "Sa théorie se comprend en la comparant à celle de ses sources principales, des muʿtazilites de Bassora.",
        },
        {
          b: "cartes",
          items: [
            { titre: "ʿAbd al-Jabbār (m. 415/1025)", t: "Pas d'addition automatique des motifs. L'agent choisit entre les motifs qui l'influencent, lesquels le rendent plus enclin (*awlā*) à un acte sans être ni nécessaires ni efficaces. Seul un motif assez fort pousse de façon contraignante. Il admet l'acte sans motif." },
            { titre: "Ibn al-Malāḥimī (m. 536/1141)", t: "Il critique ʿAbd al-Jabbār : le motif est une condition nécessaire de l'acte, comme le sont les organes, mais il n'engendre pas automatiquement une volonté unique. L'agent choisit parmi ses motifs ; le motif rend l'acte plus probable (*awlā*), non nécessaire." },
            { titre: "Abū l-Ḥusayn al-Baṣrī (m. 436/1044)", t: "« L'acte dépend du motif » : la volonté est produite par les motifs, c'est l'« inclination du cœur » (*mayl al-qalb*). Il ne dit pas explicitement que le motif nécessite l'acte, mais Rāzī soutient qu'il doit l'admettre, et l'accuse d'incohérence." },
            { titre: "Rāzī", t: "Le motif est nécessaire et suffisant, avec le pouvoir : l'acte se produit si, et seulement si, son motif se produit." },
          ],
        },
        {
          b: "p",
          t: "Reste à savoir si le désaccord entre Abū l-Ḥusayn et Ibn al-Malāḥimī est réel. Wilferd Madelung en doute. Dans son *Muʿtamad fī uṣūl al-dīn*, Ibn al-Malāḥimī ne relève pas ce point de divergence avec son maître, tout en en marquant un autre (le rôle de la volonté). On lit donc le récit de Rāzī avec prudence : c'est une lecture polémique, dictée par son propre schéma.",
        },
        {
          b: "p",
          t: "On peut écrire la différence entre les positions en termes de conditions. Notons $p$ « le pouvoir est présent », $q$ « le motif est présent », $r$ « l'acte se produit ». Pour Rāzī, $(p ∧ q) → r$ (le pouvoir et le motif suffisent) et $r → q$ (le motif est nécessaire) : l'acte a lieu dès que le pouvoir et le motif sont réunis, et jamais sans motif. Pour Ibn al-Malāḥimī, seul $r → q$ vaut : le motif est nécessaire sans suffire. Pour ʿAbd al-Jabbār, ni l'un ni l'autre ne vaut en général.",
        },
        { b: "h", t: "L'action vaine (*ʿabath*)" },
        {
          b: "def",
          titre: "action vaine (*ʿabath*)",
          t: [
            "Pour ʿAbd al-Jabbār, l'**action vaine** est une action **sans motif**. Dans la théorie de Rāzī, pour qui toute action a un motif, une telle action n'existe pas.",
            "Rāzī, d'accord avec la tradition philosophique, la définit autrement : c'est une action **non rationnelle**, motivée par une imagination triviale, souvent inconsciente et visant des fins insignifiantes (*Mabāḥith*, section « Il doit y avoir une fin pour l'action vaine et fortuite »).",
          ],
        },
        {
          b: "p",
          t: "La conséquence est que chez Ibn al-Malāḥimī, qui tient l'action sans motif pour impossible, l'action vaine serait inconcevable, sauf à la définir comme l'action qui obéit à un motif beaucoup plus faible que le plus prépondérant. La distinction est capitale pour une question de théologie : « Dieu agit-Il en vain ? » Elle est traitée dans « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) ». On retient ici que le mot ne signifie pas la même chose chez les uns et chez l'autre.",
        },
        {
          b: "retenir",
          t: [
            "Le calcul des motifs additionne et soustrait avantages et inconvénients ; un acte purement avantageux contraint (*iljāʾ*), l'égalité produit l'abstention (*tawaqquf*), la quantité restante (*ʿadad zāʾid*) est le motif pur.",
            "L'*iljāʾ*, cas extrême chez les muʿtazilites, devient chez Rāzī le régime de toute action.",
            "Son calcul est psychologique et personnel, non un critère moral impartial comme celui de Bentham.",
            "Rāzī : motif nécessaire et suffisant avec le pouvoir ; ʿAbd al-Jabbār : motif ni nécessaire ni efficace ; Ibn al-Malāḥimī : nécessaire, non suffisant ; Abū l-Ḥusayn : « l'acte dépend du motif ».",
            "L'action vaine n'est pas sans motif chez Rāzī, mais non rationnelle et triviale.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "destin",
      titre: "Le destin et ses conséquences pour l'éthique",
      blocs: [
        {
          b: "p",
          t: "Si le motif prépondérant, joint au pouvoir, suffit à produire l'acte, et si les motifs découlent d'états cognitifs que l'agent ne choisit pas, alors l'action humaine est déterminée de bout en bout. Rāzī en tire la conclusion : l'homme est contraint (*majbūr*) sous l'apparence d'un agent volontaire (*mukhtār*), ce qu'il dit avec force dans le *Jabr wa-l-qadar*. Les preuves de cette thèse, la distinction entre motifs et causes naturelles, l'objection muʿtazilite de l'analogie entre action humaine et action divine, la doctrine du *kasb* qu'il abandonne : tout cela est exposé dans « La théorie de l'action humaine de Rāzī » (Philosophie de la nature), et l'on ne le reprend pas. Ce qui nous retient ici est ce que le déterminisme fait à l'éthique.",
        },
        { b: "h", t: "Le déterminisme rend-il l'éthique sans objet ?" },
        {
          b: "p",
          t: "L'objection est ancienne et forte : si l'homme est prédestiné, à quoi bon envoyer des prophètes, commander, interdire, récompenser et punir ? Rāzī la formule et y répond.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'objection : si les actes sont prédestinés, l'envoi des prophètes, les commandements et les interdits, la récompense et le châtiment sont sans objet.",
            "Première réponse : l'obéissance et la désobéissance des hommes, avec leurs suites dans l'au-delà, font elles-mêmes partie du destin. Les prophètes, les commandements et les peines en sont des maillons.",
            "Deuxième réponse : il n'existe aucun terme à partir duquel les injustices de ce monde seraient réparées, de façon à satisfaire la justice au sens où l'entendent les muʿtazilites.",
            "Illustration : de même qu'on peut être destiné à une mauvaise journée aujourd'hui, puis à une autre demain, sans que la seconde compense la première, on peut être destiné à un nombre infini de mauvaises journées dans l'au-delà.",
          ],
        },
        {
          b: "p",
          t: "La réponse est cohérente, mais elle coûte cher : elle abandonne l'idée qu'un acte de Dieu envers l'homme doive être juste au sens où la raison humaine l'entend. C'est ce que contestera, avec des arguments propres à l'éthique, le chapitre « Rāzī contre le réalisme muʿtazilite et éthique divine » ; la justice, l'obligation et la rétribution sont étudiées dans « Obligation et pouvoir ; rétribution ».",
        },
        { b: "h", t: "La vérité métaphysique d'abord, mais pas pour tous" },
        {
          b: "p",
          t: "Rāzī formule une règle de méthode. Les difficultés éthiques (la responsabilité humaine, la justice divine) ne doivent pas détourner des vérités de la métaphysique : si la preuve de l'existence d'un Créateur conduit au déterminisme, c'est elle qui l'emporte sur l'embarras moral. Mais cette règle ne s'adresse pas à tous. La Révélation n'invite pas les croyants ordinaires à croire au déterminisme absolu, par crainte de l'effet nuisible d'une telle croyance sur leur foi.",
        },
        {
          b: "rem",
          titre: "Deux niveaux de discours",
          t: "La distinction entre ce que le philosophe démontre et ce qu'on enseigne au commun est un thème de toute la tradition (voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » pour la méthode du Qurʾān, qu'il juge préférable pour le grand nombre). Elle pose une question éthique de plein droit : a-t-on le droit de ne pas dire à chacun ce qu'on tient pour vrai ? Rāzī répond par une raison pastorale : la vérité totale pourrait détruire la foi qu'elle devait éclairer.",
        },
        {
          b: "retenir",
          t: [
            "La théorie de l'action de Rāzī débouche sur un déterminisme que le chapitre de la nature détaille ; ici, on en retient les conséquences pour l'éthique.",
            "À l'objection « à quoi bon les prophètes et les peines ? », il répond que tout cela fait partie du destin, et nie qu'il y ait une compensation finale au sens muʿtazilite.",
            "La vérité métaphysique prime sur l'embarras éthique, mais la Révélation protège la foi ordinaire en ne prêchant pas le déterminisme absolu.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "sources",
      titre: "Sources, éditions et bibliographie",
      blocs: [
        {
          b: "p",
          t: "Cette section réunit ce qu'il faut pour lire Rāzī et le situer. Elle ne remplace pas la bibliographie générale de « L'éthique du kalām : cadre, sources et auteurs », qui rassemble les sources du débat sur ḥusn et qubḥ.",
        },
        { b: "h", t: "L'ouvrage de référence" },
        {
          b: "p",
          t: "Ayman Shihadeh, *The Teleological Ethics of Fakhr al-Dīn al-Rāzī* (Leyde et Boston, Brill, 2006, collection « Islamic Philosophy, Theology and Science », vol. 64), issu d'une thèse d'Oxford, est l'étude de référence sur la métaéthique et l'éthique de Rāzī. Il établit que sa théorie éthique est téléologique : conséquentialiste pour l'action, perfectionniste pour le caractère. Il complète la thèse sur al-Ījī, que le chapitre « L'éthique du kalām : cadre, sources et auteurs » présente. L'ouvrage comprend quatre chapitres (action ; éthique de l'action ; vertu et prophétie ; pessimisme tardif), une annexe (l'édition critique de l'épître) et une bibliographie.",
        },
        { b: "h", t: "Éditions des œuvres de Rāzī citées" },
        {
          b: "p",
          t: "À l'époque de l'étude, les *Maṭālib al-ʿāliya* sont lus dans l'édition d'al-Saqqā (Beyrouth, 1987, 9 volumes, le neuvième étant le *Jabr wa-l-qadar*) ; les *Mabāḥith al-mashriqiyya* en 2 volumes ; le *Tafsīr al-kabīr* (*Mafātīḥ al-ghayb*) en 32 volumes. Plusieurs textes importants n'étaient disponibles qu'en manuscrit : le *Mulakhkhaṣ* (Oxford), la *Nihāyat al-ʿuqūl* (Istanbul), les *Āyāt al-bayyināt* (Leyde). Plusieurs ont été édités depuis ; on se reportera aux catalogues récents.",
        },
        { b: "h", t: "Œuvres fondatrices des interlocuteurs de Rāzī" },
        {
          b: "cartes",
          items: [
            { titre: "Muʿtazilites", t: "ʿAbd al-Jabbār (m. 415/1025), *al-Mughnī fī abwāb al-tawḥīd wa-l-ʿadl* : la somme de la théologie muʿtazilite de Bassora (le vol. XX traite de l'imamat). Abū l-Ḥusayn al-Baṣrī (m. 436/1044), *al-Muʿtamad fī uṣūl al-fiqh*. Ibn al-Malāḥimī (m. 536/1141), *al-Muʿtamad fī uṣūl al-dīn*." },
            { titre: "Ashʿarites", t: "Al-Juwaynī (m. 478/1085) : *al-Irshād* et *al-Shāmil* (kalām), *al-Burhān* (uṣūl al-fiqh), *al-ʿAqīda al-Niẓāmiyya* (credo). Al-Ghazālī (m. 505/1111) : *al-Iqtiṣād fī l-iʿtiqād* (kalām), *Iḥyāʾ ʿulūm al-dīn* (la grande somme de vie spirituelle), *al-Mustaṣfā* (uṣūl al-fiqh), *Tahāfut al-falāsifa* (critique des philosophes), *Miʿyār al-ʿilm* (logique), *al-Munqidh min al-ḍalāl* (récit de son itinéraire). Al-Āmidī (m. 631/1233), *al-Iḥkām fī uṣūl al-aḥkām* (droit). Al-Shahrastānī (m. 548/1153), *Nihāyat al-iqdām fī ʿilm al-kalām* et *al-Milal wa-l-niḥal* (les sectes et les doctrines)." },
            { titre: "Philosophes", t: "Ibn Sīnā (m. 428/1037) : *al-Shifāʾ* (parties de métaphysique et de logique), *al-Najāt*, *al-Ishārāt wa-l-tanbīhāt*, *al-Adwiya al-qalbiyya*. Al-Fārābī (m. 339/950) : *Ārāʾ ahl al-madīna al-fāḍila* (« Les opinions des habitants de la cité vertueuse »), *Kitāb al-Burhān*. Abū Bakr al-Rāzī : *Rasāʾil falsafiyya*, *al-Shukūk ʿalā Jālīnūs* (« Doutes sur Galien »), *al-Ṭibb al-rūḥānī* (« La médecine spirituelle »). Miskawayh (m. 421/1030) : *Tahdhīb al-akhlāq* (traité d'éthique), *fī l-ladhdhāt wa-l-ālām* (sur les plaisirs et les douleurs). Maïmonide (m. 601/1204), *Guide des égarés*. Ibn Rushd (m. 595/1198) : *Faṣl al-maqāl*, *Tafsīr mā baʿd al-ṭabīʿa*." },
            { titre: "Moralistes, juristes, critiques", t: "Al-Jāḥiẓ (m. 255/869), écrits sur l'imamat et l'art du kalām. Al-Māwardī (m. 450/1058), *Adab al-dunyā wa-l-dīn* (éthique pratique). Al-Rāghib al-Iṣfahānī (m. vers 502/1108), *al-Dharīʿa ilā makārim al-sharīʿa* (éthique). Al-Ṭūfī (m. 716/1316), *Dar' al-qawl al-qabīḥ bi-l-taḥsīn wa-l-taqbīḥ* (compendium de l'éthique du kalām, édité par Shihadeh). Ibn Taymiyya (m. 728/1328) : *Dar' taʿāruḍ al-ʿaql wa-l-naql*, *Minhāj al-sunna*, *Majmūʿ al-fatāwā*. Al-Ījī (m. 756/1355), *al-Mawāqif*." },
            { titre: "Auteurs anciens et poètes", t: "Ptolémée, *Almageste* ; Platon, *République* ; Aristote, *Éthique à Nicomaque* et *Métaphysique* ; Galien, *De placitis Hippocratis et Platonis* ; Sextus Empiricus, *Esquisses pyrrhoniennes*. Abū l-ʿAlāʾ al-Maʿarrī, *Saqṭ al-zand* (poèmes) ; Sanāʾī, *Ḥadīqat al-ḥaqīqa* (poème mystique persan)." },
          ],
        },
        { b: "h", t: "Travaux modernes de référence" },
        {
          b: "cartes",
          items: [
            { titre: "Éthique et théologie de l'islam", t: "Majid Fakhry, *Ethical Theories in Islam* (Leyde, Brill, 1991). George Hourani, *Islamic Rationalism: The Ethics of ʿAbd al-Jabbār* (Oxford, 1971) et *Reason and Tradition in Islamic Ethics* (Cambridge, 1985). Daniel Gimaret, *Théories de l'acte humain en théologie musulmane* (Paris, Vrin, 1980). Richard Frank, « Moral obligation in classical Muslim theology » (1983) et « The autonomy of the human agent in the teaching of ʿAbd al-Jabbār » (1982). Marmura, « Al-Ghazālī on ethical premises » (1969). Reinhart, *Before Revelation* (1995). Cook, *Commanding Right and Forbidding Wrong in Islamic Thought* (2000)." },
            { titre: "Théodicée, politique, connaissance, kalām", t: "Heemskerk, *Suffering in the Muʿtazilite Theology* (2000). Inati, *The Problem of Evil: Ibn Sīnā's Theodicy* (2000). Ormsby, *Theodicy in Islamic Thought* (1984). Lambton, *State and Government in Medieval Islam* (1981). Galston, *Politics and Excellence* (1990). Van Ess, *Die Erkenntnislehre des ʿAḍudaddīn al-Īcī* (1966) et « Skepticism in Islamic religious thought » (1968). Rosenthal, *Knowledge Triumphant* (1970). Wolfson, *The Philosophy of the Kalam* (1976). Anawati et Gardet, *Introduction à la théologie musulmane* (1948). Shihadeh, « From al-Ghazālī to al-Rāzī » (2005). Iskenderoğlu, *Fakhr al-Dīn al-Rāzī and Thomas Aquinas on the Question of the Eternity of the World* (2002)." },
            { titre: "Philosophie morale contemporaine", t: "Thomas Hurka, *Perfectionism* (1993). David Brink, *Moral Realism and the Foundations of Ethics* (1989). Shelly Kagan, *Normative Ethics* (1998). William Frankena, *Ethics* (1973). Paul Rooney, *Divine Command Morality* (1996)." },
          ],
        },
        { b: "h", t: "Les acteurs du débat : une liste de contrôle" },
        {
          b: "p",
          t: "L'index du livre de Shihadeh donne la liste des auteurs et des groupes que Rāzī rencontre. La voici, rangée, avec un mot sur les groupes les moins connus ; les écoles ont leur chapitre dans la série.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Muʿtazilites", t: "L'école de Bagdad (dont al-Kaʿbī et al-Khayyāṭ) et celle de Bassora (dont les Jubbāʾites, ʿAbd al-Jabbār, Abū l-Ḥusayn, Ibn al-Malāḥimī). S'y ajoutent des figures plus anciennes (Muʿammar, al-Naẓẓām, al-Aṣamm, al-Jāḥiẓ) et al-Sharīf al-Murtaḍā, muʿtazilite chiite." },
            { titre: "Ashʿarites et sunnites", t: "Al-Ashʿarī, al-Bāqillānī, Ibn Fūrak, al-Isfarāʾīnī, al-Juwaynī, al-Shahrastānī, al-Ghazālī, et le juriste al-Shāfiʿī dont Rāzī suit l'école. Plus tard : al-Ījī, Quṭb al-Dīn al-Shīrāzī, al-Tahānawī, qui citent ou discutent Rāzī." },
            { titre: "Philosophes", t: "Aristote, Platon, Euclide, Galien, Ptolémée, Philopon, Carnéade et la Nouvelle Académie, Sextus ; al-Fārābī, Ibn Sīnā, Ibn Rushd, Abū Bakr al-Rāzī, Maïmonide, Miskawayh, Abū l-Barakāt al-Baghdādī, les Ikhwān al-Ṣafāʾ, al-Tawḥīdī ; les poètes al-Maʿarrī et Sanāʾī ; le néoplatonisme." },
            { titre: "Sectes et groupes", t: "Les Karrāmiyya (anthropomorphistes) ; les Jahmites, disciples de Jahm b. Ṣafwān, adeptes de la contrainte ; les Khawārij ; les Zaydites et les chiites en général, dont les Ismaéliens ; les soufis ; les Brahmanes (*barāhima*), qui nient la prophétie au nom de la raison ; les dualistes ; les *ḥisbāniyya*, nom que Rāzī donne à certains sceptiques." },
          ],
        },
        {
          b: "retenir",
          t: [
            "L'ouvrage de référence : Shihadeh, *The Teleological Ethics of Fakhr al-Dīn al-Rāzī* (Brill, 2006).",
            "Les *Maṭālib* (éd. al-Saqqā, 1987) et le *Jabr wa-l-qadar* sont les textes tardifs essentiels pour la théorie de l'action.",
            "Pour situer Rāzī : ʿAbd al-Jabbār, Abū l-Ḥusayn, Ibn al-Malāḥimī, al-Juwaynī, al-Ghazālī, Ibn Sīnā, Miskawayh, et les études de Fakhry, Hourani, Gimaret.",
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
      notions: ["vie"],
      type: "vraifaux",
      affirmation: "Rāzī naît à Rayy en 544/1150 et son premier maître en kalām est son père, prédicateur shāfiʿite et ashʿarite.",
      juste: true,
      pourquoi: "Son père Ḍiyāʾ al-Dīn (m. 559/1164), prédicateur principal de Rayy, est son premier maître en kalām et en fiqh ; c'est pourquoi on appelle Rāzī « Ibn Khaṭīb al-Rayy ».",
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["these"],
      type: "qcm",
      question: "À quelle grande famille de théories Shihadeh rattache-t-il l'éthique de Rāzī ?",
      options: [
        o("Les éthiques téléologiques : conséquentialiste pour l'action, perfectionniste pour le caractère.", "C'est la thèse centrale du livre.", true),
        o("L'éthique du commandement divin pure, sans rien de téléologique.", "C'est précisément ce que Rāzī quitte : il s'éloigne du volontarisme ashʿarite classique."),
        o("Le réalisme muʿtazilite des aspects.", "Rāzī réfute cette position ; ses chapitres lui sont opposés."),
        o("Une éthique déontologique kantienne.", "Il n'y a aucune idée d'un devoir indépendant des conséquences chez lui."),
      ],
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["these", "sources"],
      type: "nombre",
      question: "Combien de chapitres (hors annexe) compte le livre de Shihadeh : action, éthique de l'action, vertu et prophétie, pessimisme tardif ?",
      reponse: 4,
      pourquoi: "Le livre a quatre chapitres, suivis de l'annexe qui édite l'épître *Dhamm ladhdhāt al-dunyā*.",
    },
    {
      id: "e04",
      niveau: 1,
      notions: ["motif"],
      type: "qcm",
      question: "Que désigne le mot *dāʿī* chez Rāzī ?",
      options: [
        o("Le motif : la connaissance, la conviction ou la présomption d'un avantage prépondérant, qui produit une inclination décisive.", "C'est la définition des *Maṭālib*, III, 9.", true),
        o("La cause finale de l'acte, c'est-à-dire le bénéfice désiré.", "C'est le but (*gharaḍ*), à distinguer du motif."),
        o("Le commandement de Dieu.", "Ce n'est pas le sens de *dāʿī*."),
        o("Le pouvoir (*qudra*) d'accomplir l'acte.", "Le pouvoir est l'autre élément de la cause complète, avec le motif."),
      ],
    },
    {
      id: "e05",
      niveau: 1,
      notions: ["but-motif"],
      type: "vraifaux",
      affirmation: "Pour Rāzī, le but (*gharaḍ*) et le motif (*dāʿī*) sont la même chose.",
      juste: false,
      pourquoi: "Le but est le bénéfice désiré, cause finale ; le motif est la connaissance ou la croyance de ce bénéfice. Seule la connaissance qu'un acte est bénéfique fait agir.",
    },
    {
      id: "e06",
      niveau: 1,
      notions: ["vie"],
      type: "qcm",
      question: "Qui sont les Karrāmiyya, que Rāzī affronta à Fīrūzkūh ?",
      options: [
        o("Une secte anthropomorphiste.", "C'est la caractérisation de Shihadeh.", true),
        o("Une école de droit shāfiʿite.", "Rāzī est lui-même shāfiʿite : ce n'est pas un adversaire sur ce plan."),
        o("Des philosophes avicenniens.", "Ce sont les falāsifa, non les Karrāmiyya."),
        o("Des juristes ḥanafites.", "Rāzī défend le shāfiʿisme contre des critiques ḥanafites dans un autre livre, mais ce n'est pas la querelle de Fīrūzkūh."),
      ],
    },
    // Niveau 2
    {
      id: "e07",
      niveau: 2,
      notions: ["oeuvres"],
      type: "qcm",
      question: "Lequel de ces livres est le premier ouvrage de kalām connu de Rāzī, le plus clairement ashʿarite classique ?",
      options: [
        o("*Uṣūl al-dīn* (*ʿAqāʾid ahl al-sunna*).", "Il y parle de « nos maîtres » : al-Bāqillānī, al-Isfarāʾīnī, al-Juwaynī.", true),
        o("*al-Maṭālib al-ʿāliya*.", "C'est son œuvre philosophique et théologique la plus tardive et la plus longue."),
        o("*al-Mabāḥith al-mashriqiyya*.", "C'est son plus ancien livre de falsafa conservé, non de kalām."),
        o("*al-Tafsīr al-kabīr*.", "C'est son commentaire coranique, commencé vers 595/1199."),
      ],
    },
    {
      id: "e08",
      niveau: 2,
      notions: ["methode"],
      type: "vraifaux",
      affirmation: "Pour connaître la position de Rāzī sur un sujet, il suffit de lire le livre où il en parle le plus.",
      juste: false,
      pourquoi: "Rāzī traite souvent un problème à fond dans un livre, puis n'y renvoie qu'en passant ; ses œuvres anciennes et tardives peuvent différer beaucoup (le cas de l'opinion sur al-Maʿarrī). On doit dater et comparer.",
    },
    {
      id: "e09",
      niveau: 2,
      notions: ["hedonisme"],
      type: "qcm",
      question: "Qu'est-ce qui est recherché en soi, selon l'hédonisme psychologique de Rāzī ?",
      options: [
        o("Le plaisir ou la joie.", "Tout le reste n'est recherché qu'en vue de l'un ou de l'autre.", true),
        o("Le bien moral en soi.", "C'est la position de ʿAbd al-Jabbār pour une part des motifs ; Rāzī la ramène à l'avantage de l'agent."),
        o("L'obéissance à Dieu pour elle-même.", "L'obéissance est voulue pour ses conséquences, non pour elle-même."),
        o("Le pouvoir.", "Le pouvoir est une condition de l'action, non son objet ultime."),
      ],
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["hedonisme"],
      type: "qcm",
      question: "Que signifient *khayr* et *maṣlaḥa* dans ce passage de Rāzī ?",
      options: [
        o("Tout ce qui est recherché, en soi ou en vue d'autre chose.", "Ce sont des mots relationnels : ils nomment ce qui est recherché.", true),
        o("Des propriétés intrinsèques des actes, indépendantes de tout désir.", "C'est la thèse des muʿtazilites, que Rāzī rejette."),
        o("Uniquement les plaisirs du corps.", "Le plaisir et la joie sont tous deux visés, et tout moyen aussi."),
        o("Les commandements de Dieu.", "Le sens de ces termes ne passe pas ici par le commandement."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["calcul"],
      type: "nombre",
      question: "Un agent évalue trois actes. A : bénéfices 5, dommages 2. B : bénéfices 4, dommages 0. C : bénéfices 3, dommages 3. Quelle est la valeur nette de l'acte qu'il accomplit selon le modèle de Rāzī ?",
      reponse: 4,
      pourquoi: "A = 3, B = 4, C = 0. L'acte B est prépondérant : l'agent l'accomplit, de valeur 4. Pour C, les motifs opposés équivalents s'annulent.",
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["benefices"],
      type: "qcm",
      question: "Prendre un remède amer pour éviter une maladie : de quel type de bénéfice s'agit-il ?",
      options: [
        o("La prévention d'un dommage.", "Le bénéfice (b) de la classification : on y échappe à la maladie.", true),
        o("Le plaisir réel et immédiat.", "Le remède n'apporte aucun plaisir immédiat ; il est même amer."),
        o("La prévention de ce qui entrave un bénéfice.", "Ce serait le cas si la maladie bloquait un gain futur ; ici c'est la maladie elle-même qu'on évite."),
        o("La négation d'un bénéfice.", "C'est un type de dommage, non de bénéfice : c'est ce qu'on évite."),
      ],
    },
    {
      id: "e37",
      niveau: 2,
      notions: ["motif"],
      type: "vraifaux",
      affirmation: "La dissuasion (*ṣārif*) est la connaissance, la conviction ou la présomption d'un désavantage prépondérant, qui provoque une aversion (*nafra*).",
      juste: true,
      pourquoi: "C'est le pendant négatif du motif (*Maṭālib*, III, 13).",
    },
    // Niveau 3
    {
      id: "e38",
      niveau: 3,
      notions: ["etats"],
      type: "vraifaux",
      affirmation: "Une présomption fondée sur plusieurs récits motive plus faiblement qu'une présomption fondée sur un seul informateur.",
      juste: false,
      pourquoi: "C'est l'inverse : un seul informateur motive moins que plusieurs récits, et ceux-ci moins que d'avoir assisté soi-même à l'événement.",
    },
    {
      id: "e39",
      niveau: 3,
      notions: ["benefices"],
      type: "vraifaux",
      affirmation: "Pour Rāzī, s'attendre à un dommage est un motif plus fort que s'attendre à la négation d'un bénéfice égal.",
      juste: true,
      pourquoi: "Les trois types de dommage n'ont pas la même force : le dommage réel pèse plus que la simple perte d'un bénéfice de même grandeur.",
    },
    {
      id: "e13",
      niveau: 3,
      notions: ["but-motif"],
      type: "qcm",
      question: "Pourquoi Rāzī juge-t-il « métaphorique » de dire que le motif de l'acte est son caractère bénéfique en soi ?",
      options: [
        o("Parce qu'un acte bénéfique n'est jamais cause qu'on l'accomplisse : c'est la connaissance de son bénéfice qui fait agir.", "C'est l'argument de la distinction entre but et motif.", true),
        o("Parce que les actes n'ont jamais de bénéfice.", "Faux : les actes ont des avantages, et le but est justement l'avantage."),
        o("Parce que Dieu seul peut avoir un motif.", "Il soutient tout le contraire pour l'homme : tout acte humain a un motif."),
        o("Parce que la promesse de Dieu est trompeuse.", "Il ne dit rien de tel : la promesse motive par la connaissance de ce qu'elle annonce."),
      ],
    },
    {
      id: "e14",
      niveau: 3,
      notions: ["basra", "calcul"],
      type: "validite",
      consigne: "Pour Rāzī, l'acte a lieu si, et seulement si, son motif est présent (avec le pouvoir). Notons $p$ : « l'acte se produit », $q$ : « le motif est présent ». Cet argument est-il valide ?",
      premisses: ["p ↔ q", "¬q"],
      conclusion: "¬p",
    },
    {
      id: "e15",
      niveau: 3,
      notions: ["calcul"],
      type: "formaliser",
      phrase: "Si l'agent juge l'acte purement avantageux, alors il est motivé de façon contraignante à l'accomplir.",
      dictionnaire: { p: "l'agent juge l'acte purement avantageux", q: "l'agent est motivé de façon contraignante à l'accomplir" },
      attendue: "p → q",
    },
    {
      id: "e16",
      niveau: 3,
      notions: ["basra"],
      type: "qcm",
      question: "Quelle position défend ʿAbd al-Jabbār sur le motif ?",
      options: [
        o("Les motifs rendent l'agent plus enclin à un acte sans être nécessaires ni efficaces ; seul un motif assez fort contraint ; l'acte sans motif est possible.", "C'est la position que Rāzī lui attribue et qu'il réfute.", true),
        o("Le motif est nécessaire et suffisant, avec le pouvoir.", "C'est la position de Rāzī."),
        o("Le motif est une condition nécessaire, comme les organes, mais non suffisante.", "C'est la position d'Ibn al-Malāḥimī."),
        o("L'acte ne dépend d'aucun motif et n'a donc jamais de but.", "Il admet que l'acte puisse être sans motif, mais non qu'aucun acte n'ait de motif."),
      ],
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["calcul"],
      type: "vraifaux",
      affirmation: "Dans le calcul des motifs, quand avantages et inconvénients attendus se valent, l'agent s'abstient (*tawaqquf*) jusqu'à ce qu'une préférence lui vienne à l'esprit.",
      juste: true,
      pourquoi: "C'est le cas de l'ami et de l'affaire à la maison : s'il juge les bénéfices égaux, il reste indécis, sans volonté d'agir, jusqu'à ce que l'un lui semble l'emporter.",
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["abath"],
      type: "vraifaux",
      affirmation: "Rāzī définit l'action vaine comme une action sans motif, comme le fait ʿAbd al-Jabbār.",
      juste: false,
      pourquoi: "Pour Rāzī, toute action a un motif. L'action vaine est une action non rationnelle, motivée par une imagination triviale, souvent inconsciente.",
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["oeuvres"],
      type: "qcm",
      question: "Dans quel ordre Shihadeh place-t-il les trois phases de la pensée de Rāzī ?",
      options: [
        o("Ashʿarisme classique strict, puis logique et falsafa, puis retour au kalām en synthèse.", "C'est le schéma des premières œuvres (*Uṣūl al-dīn*) aux dernières (*Maṭālib*).", true),
        o("Falsafa, puis ashʿarisme strict, puis muʿtazilisme.", "Rāzī ne devient jamais muʿtazilite, et le kalām ashʿarite précède la falsafa."),
        o("Muʿtazilisme, puis ashʿarisme, puis soufisme.", "Aucune phase muʿtazilite n'est retenue."),
        o("Kalām pur sur toute sa vie, sans évolution.", "C'est justement ce que l'étude de la chronologie réfute."),
      ],
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["deux-ethiques"],
      type: "qcm",
      question: "Quelle éthique le kalām classique développe-t-il, et laquelle la falsafa ?",
      options: [
        o("Le kalām (avec les uṣūl al-fiqh) une éthique de l'action ; la falsafa une éthique du caractère, des vertus.", "Les deux traditions se sont longtemps ignorées.", true),
        o("Le kalām une éthique du caractère ; la falsafa une éthique de l'action.", "C'est l'inverse."),
        o("Les deux, une éthique du caractère exclusivement.", "Le kalām porte sur l'acte et sur les actes de Dieu."),
        o("Les deux, une éthique du devoir kantienne.", "Aucune des deux n'est kantienne."),
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["these"],
      type: "vraifaux",
      affirmation: "Shihadeh affirme que Rāzī développe pleinement, au niveau normatif, le lien entre son éthique de l'action et son éthique du caractère.",
      juste: false,
      pourquoi: "Il note l'inverse : au niveau normatif, le lien reste peu développé ; c'est au niveau métaéthique que l'unité (une éthique téléologique) est claire.",
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["etats"],
      type: "qcm",
      question: "Classe les trois états cognitifs du plus fort au plus faible comme motifs, selon Rāzī.",
      options: [
        o("Connaissance, conviction, présomption.", "La connaissance l'emporte sur la croyance, qui reste exposée au doute ; la présomption est plus faible encore.", true),
        o("Présomption, conviction, connaissance.", "C'est l'inverse de l'ordre de fermeté."),
        o("Conviction, connaissance, présomption.", "La connaissance, non exposée au doute, passe avant la conviction."),
        o("Tous égaux en toutes circonstances.", "Chaque état a des degrés, et leur force dépend de la source et des interférences."),
      ],
    },
    // Niveau 4
    {
      id: "e23",
      niveau: 4,
      notions: ["hedonisme"],
      type: "qcm",
      question: "Que reproche-t-on classiquement à l'hédonisme psychologique, objection qui vise aussi Rāzī ?",
      options: [
        o("De confondre la motivation (ce qui fait agir) et la justification (ce qu'il faut faire).", "La thèse décrit ce qu'on cherche, non ce qu'on doit chercher ; Rāzī n'en tire une règle qu'en définissant le bien par ce qui est recherché.", true),
        o("D'être une thèse normative.", "Elle est descriptive ; l'hédonisme éthique est la thèse normative."),
        o("De nier que le plaisir existe.", "Elle suppose au contraire qu'il existe et qu'il est connu immédiatement."),
        o("De ne rien dire du motif.", "Elle dit au contraire ce qu'est la visée ultime du motif."),
      ],
    },
    {
      id: "e24",
      niveau: 4,
      notions: ["basra", "calcul"],
      type: "validite",
      consigne: "Notons $p$ : « le pouvoir est présent », $q$ : « le motif est présent », $r$ : « l'acte se produit ». Si le pouvoir et le motif suffisent à produire l'acte, et que l'acte a lieu, en résulte-t-il que le pouvoir et le motif étaient présents ?",
      premisses: ["(p ∧ q) → r", "r"],
      conclusion: "p ∧ q",
    },
    {
      id: "e25",
      niveau: 4,
      notions: ["oeuvres"],
      type: "qcm",
      question: "Quelle énigme de datation soulève le *Dhamm ladhdhāt al-dunyā* ?",
      options: [
        o("Daté de 604/1208, il renvoie à des livres des *Maṭālib* (3 et 4) datés de 605/1208-1209.", "L'hypothèse est une rédaction en 603 puis une révision en 605.", true),
        o("Il est daté d'après la mort de Rāzī.", "Il est daté de 604/1208, avant 606/1210."),
        o("Il est antérieur aux *Uṣūl al-dīn*.", "Il est de la fin de la vie de Rāzī."),
        o("Il cite le *Tafsīr* qui n'est pas encore écrit.", "L'énigme porte sur les *Maṭālib*, non sur le *Tafsīr*."),
      ],
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["calcul"],
      type: "qcm",
      question: "Que fait Rāzī de la notion muʿtazilite de motivation contraignante (*iljāʾ*) ?",
      options: [
        o("Il l'étend à toute action humaine, alors que les muʿtazilites n'y voyaient qu'un cas extrême.", "Une fois le motif prépondérant présent, l'acte a lieu par nécessité.", true),
        o("Il la rejette comme inconcevable.", "Il la garde et la généralise."),
        o("Il la réserve à l'action divine.", "Il l'étend au contraire à toute action humaine."),
        o("Il la limite à quelques actes extrêmes.", "C'est la position des muʿtazilites ; Rāzī la généralise."),
      ],
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["calcul", "hedonisme"],
      type: "qcm",
      question: "En quoi le calcul des motifs de Rāzī diffère-t-il du calcul des plaisirs de Bentham ?",
      options: [
        o("Il est descriptif et personnel (comment un agent décide d'après ses propres évaluations), non un critère impartial de ce qu'il faut faire.", "Le critère normatif en sera tiré plus tard, par la définition de l'obligation.", true),
        o("Il compte les plaisirs de tous les êtres sensibles.", "C'est Bentham qui compte ainsi ; Rāzī ne compte que les avantages de l'agent."),
        o("Il exclut le plaisir du calcul.", "Le plaisir est au contraire sa base."),
        o("Il ne compare jamais plusieurs actes.", "Il décrit la comparaison de plusieurs cours d'action en deux étapes."),
      ],
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["destin"],
      type: "qcm",
      question: "Que répond Rāzī à l'objection « si l'homme est prédestiné, les prophètes et les peines sont sans objet » ?",
      options: [
        o("L'obéissance, la désobéissance et leurs suites dans l'au-delà font partie du destin, et il n'y a pas de terme où les injustices seraient compensées au sens muʿtazilite.", "C'est sa réponse, avec l'illustration des mauvaises journées sans fin.", true),
        o("Les prophètes sont envoyés pour que l'homme puisse échapper au destin.", "Ce serait nier le destin."),
        o("L'homme est libre de s'écarter du motif prépondérant.", "C'est la thèse muʿtazilite qu'il réfute."),
        o("Les peines de l'au-delà ne sont pas réelles.", "Il les tient pour réelles."),
      ],
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["calcul"],
      type: "nombre",
      question: "Un agent compare deux actes : X (bénéfices 7, dommages 4) et Y (bénéfices 6, dommages 1). De combien la valeur nette de l'acte prépondérant dépasse-t-elle celle de l'autre ?",
      reponse: 2,
      pourquoi: "X = 3 et Y = 5. L'acte Y l'emporte de 2.",
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["calcul"],
      type: "formaliser",
      phrase: "Si l'acte est purement désavantageux, ou si ses avantages et ses inconvénients se valent, alors l'agent n'agit pas.",
      dictionnaire: { p: "l'acte est purement désavantageux", q: "ses avantages et ses inconvénients se valent", r: "l'agent agit" },
      attendue: "(p ∨ q) → ¬r",
    },
    // Niveau 5
    {
      id: "e31",
      niveau: 5,
      notions: ["basra"],
      type: "qcm",
      question: "Que suggère le doute de Madelung sur le désaccord entre Abū l-Ḥusayn et Ibn al-Malāḥimī ?",
      options: [
        o("Que le récit de ce désaccord par Rāzī peut être forcé : il sert son propre schéma plus qu'il ne reflète des positions réellement opposées.", "Ibn al-Malāḥimī ne relève pas ce point dans son *Muʿtamad*, et l'on doit lire Rāzī avec prudence.", true),
        o("Qu'Abū l-Ḥusayn a écrit un traité sur le motif.", "Rien dans le passage ne l'indique."),
        o("Que Rāzī a inventé Ibn al-Malāḥimī.", "Ibn al-Malāḥimī est un auteur réel (m. 536/1141)."),
        o("Que le motif ne joue aucun rôle chez les muʿtazilites.", "Il y joue un rôle central, quoique différent chez chacun."),
      ],
    },
    {
      id: "e32",
      niveau: 5,
      notions: ["abath", "basra"],
      type: "qcm",
      question: "Pourquoi, chez Ibn al-Malāḥimī, l'action vaine serait-elle inconcevable, sauf redéfinition ?",
      options: [
        o("Parce qu'il tient l'action sans motif pour impossible ; une action vaine ne peut alors être qu'une action conforme à un motif beaucoup plus faible que le plus prépondérant.", "La définition muʿtazilite classique (sans motif) lui est interdite.", true),
        o("Parce qu'il nie toute volonté humaine.", "Il admet le choix parmi les motifs."),
        o("Parce qu'il soutient le déterminisme absolu.", "Il soutient que le motif rend l'acte plus probable, non nécessaire."),
        o("Parce qu'il définit l'action vaine comme l'action de Dieu.", "Rien de tel dans le passage."),
      ],
    },
    {
      id: "e33",
      niveau: 5,
      notions: ["destin"],
      type: "vraifaux",
      affirmation: "Selon Rāzī, la Révélation invite tous les croyants, ordinaires compris, à croire au déterminisme absolu.",
      juste: false,
      pourquoi: "La vérité métaphysique prime sur l'embarras éthique, mais la Révélation n'appelle pas les croyants communs au déterminisme absolu, par crainte du mal que cette croyance ferait à leur foi.",
    },
    {
      id: "e34",
      niveau: 5,
      notions: ["methode", "oeuvres"],
      type: "qcm",
      question: "Pourquoi la règle « ne jamais conclure d'un silence » est-elle importante pour lire Rāzī ?",
      options: [
        o("Parce qu'il traite souvent un problème à fond dans un livre et n'y renvoie qu'en passant ailleurs : qu'un livre soit muet ne prouve pas qu'il n'a pas abordé la question.", "C'est une pratique d'auteur qu'il revendique lui-même.", true),
        o("Parce que ses livres sont tous identiques.", "Ils diffèrent beaucoup d'une phase à l'autre."),
        o("Parce que les renvois internes sont toujours fiables.", "Ils sont trompeurs : des livres ont été révisés."),
        o("Parce qu'il ne se contredit jamais.", "Il évolue, et les phases le montrent."),
      ],
    },
    {
      id: "e35",
      niveau: 5,
      notions: ["sources"],
      type: "qcm",
      question: "Quel ouvrage est de Daniel Gimaret ?",
      options: [
        o("*Théories de l'acte humain en théologie musulmane*.", "Livre de référence sur les théories de l'acte en kalām.", true),
        o("*Ethical Theories in Islam*.", "C'est de Majid Fakhry."),
        o("*Islamic Rationalism: The Ethics of ʿAbd al-Jabbār*.", "C'est de George Hourani."),
        o("*Perfectionism*.", "C'est de Thomas Hurka, en philosophie morale contemporaine."),
      ],
    },
    {
      id: "e36",
      niveau: 5,
      notions: ["deux-ethiques", "these"],
      type: "vraifaux",
      affirmation: "Selon Shihadeh, al-Ghazālī est le véritable inventeur de la synthèse du kalām et de la falsafa, que Rāzī n'aurait fait que répéter.",
      juste: false,
      pourquoi: "Al-Ghazālī, critique des falāsifa mais très influencé par eux, rapproche les traditions ; c'est Rāzī, un siècle plus tard, qui ouvre largement la voie d'une synthèse, avec une analyse de l'action plus approfondie.",
    },
  ],
};
