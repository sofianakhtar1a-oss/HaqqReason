import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const jabrIkhtiyarHistoirePositions: Chapitre = {
  id: "jabr-ikhtiyar-histoire-positions",
  titre: "Contrainte et choix : positions et débats ottomans",
  resume:
    "L'histoire de la question du jabr et de l'ikhtiyār (qadar, qaḍāʾ, kasb), les trois grandes positions (jabrites, qadarites-muʿtazilites, sunnites) avec leurs arguments et leurs objections, la contrainte intermédiaire des ashʿarites tardifs, puis le débat des théologiens ottomans du Xe siècle de l'hégire : Ibn Kemāl, Ṭāshköprīzāde, Abū l-Suʿūd, Bahāʾ al-Dīn Zāde, Bālī Efendi, la science divine, les critiques d'al-Kawtharī et les arguments sur le libre arbitre.",
  notions: [
    { id: "vocabulaire", nom: "Vocabulaire du débat : jabr, ikhtiyār, qadar, qaḍāʾ, khalq, kasb, tafwīḍ" },
    { id: "histoire", nom: "Histoire de la question : qadarites, jabrites, noms successifs du débat, deux séries de textes, libre arbitre en Occident" },
    { id: "jabrites", nom: "La position jabrite : l'homme comme lieu de l'acte, ses arguments et ses objections" },
    { id: "mutazilites", nom: "La position qadarite et muʿtazilite : l'homme produit ses actes, ses arguments et ses objections" },
    { id: "kasb", nom: "La position sunnite : l'acquisition (kasb), le dilemme de l'agent, accords et désaccords des ashʿarites et des māturīdites" },
    { id: "intermediaire", nom: "La contrainte intermédiaire (jabr mutawassiṭ) : argument, formules de Rāzī et d'al-Sanūsī, racines du déterminisme" },
    { id: "ottomans", nom: "Les théologiens ottomans du Xe siècle : auteurs, œuvres, milieu, position dominante et deux méthodes" },
    { id: "traites", nom: "Les traités de kalām : maxime « ni contrainte ni délégation », Ṭāshköprīzāde (acte, création, acquisition), Abū l-Suʿūd (fatwa, choix partiel)" },
    { id: "facteurs", nom: "Les trois facteurs de la position ottomane : Taftāzānī et ses glossateurs, uṣūl al-fiqh, facteur social" },
    { id: "science", nom: "La science divine : prescience, possible par soi et nécessaire par un autre, la science suit le connu" },
    { id: "essences", nom: "La voie des entités immuables : Bahāʾ al-Dīn Zāde et Bālī Efendi" },
    { id: "critiques", nom: "Critiques de l'approche philosophico-soufie : al-Bakrī, al-Kawtharī" },
    { id: "libre-arbitre", nom: "Arguments sur le libre arbitre : libertarisme, compatibilisme, déterminisme dur, hasard, possibilités alternatives" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "histoire-question",
      titre: "Histoire de la question",
      blocs: [
        {
          b: "p",
          t: "Un croyant tient deux choses ensemble. D'un côté, Dieu est le créateur de tout, il sait de toute éternité ce qui arrivera, il veut et il peut ce qu'il veut. De l'autre, l'être humain reçoit des ordres et des interdits, il est loué ou blâmé, récompensé ou puni, et le Coran lui demande de choisir. Si Dieu crée tout, y compris ce que je fais, en quel sens suis-je l'auteur de mes actes ? Si je suis vraiment leur auteur, que reste-t-il de la toute-puissance et de la science de Dieu ? Cette tension a donné l'un des débats les plus durables du kalām.",
        },
        {
          b: "p",
          t: "Ce chapitre expose le débat dans son ensemble : l'histoire de la question, les trois grandes positions, la contrainte dite intermédiaire, puis la réponse des théologiens ottomans du Xe siècle de l'hégire (XVIe siècle), qui forment l'un des corpus les plus riches sur le sujet. Trois chapitres voisins du domaine « Philosophie de la nature » vont plus loin sur un point précis : « La théorie de l'action humaine de Rāzī » (le motif, la volonté décisive, le déterminisme psychologique), « Al-Ījī : kasb, motif et responsabilité » (les variantes du kasb et la position d'al-Ījī) et « Dieu, pouvoir et volonté chez al-Ījī » (la volonté et le pouvoir de Dieu). Le chapitre « Âme et volonté dans la tradition islamique » (domaine « Philosophie de l'esprit ») traite la volonté comme faculté de l'âme et te renvoie ici pour le débat lui-même.",
        },
        { b: "h", t: "Les mots de la question" },
        {
          b: "cartes",
          items: [
            { titre: "*Jabr*", t: "La **contrainte** : la thèse que l'être humain n'a ni pouvoir ni choix véritable, et que ses actes lui sont imposés. Un *jabrī* (pluriel *jabriyya*) est un partisan de cette thèse." },
            { titre: "*Ikhtiyār*", t: "Le **choix** : la faculté de préférer l'un des côtés possibles d'un acte. Le *mukhtār* est celui qui choisit ; Dieu est lui-même dit « agent par choix » (*fāʿil mukhtār*), par opposition à l'agent par nécessité de nature (*mūjib bi-l-dhāt*)." },
            { titre: "*Qadar* et *qaḍāʾ*", t: "Le *qadar* est la **mesure**, la détermination par laquelle Dieu règle toute chose ; le *qaḍāʾ* est le **décret**. Les auteurs ne les définissent pas tous de la même manière, et le premier mot désigne aussi le débat lui-même : « la question du *qadar* »." },
            { titre: "*Afʿāl al-ʿibād*", t: "Les **actes des serviteurs**, c'est-à-dire des êtres humains : l'objet de la discussion. Les titres d'ouvrages parlent de « *qaḍāʾ* et *qadar* », de « *jabr* et *ikhtiyār* », ou de « volonté partielle » (*irāda juzʾiyya*)." },
            { titre: "*Irāda* et *qudra*", t: "La **volonté** et le **pouvoir** (la capacité d'agir). Ce sont les deux attributs humains dont on se demande s'ils sont réels, et s'ils ont un effet. Leur définition est dans « Âme et volonté dans la tradition islamique »." },
            { titre: "*Khalq* et *ījād*", t: "La **création** et la mise en existence : faire exister ce qui n'existait pas. Pour la plupart des théologiens, seul Dieu crée." },
            { titre: "*Kasb* ou *iktisāb*", t: "L'**acquisition** : le rapport par lequel un acte créé par Dieu est attribué à l'homme. Le mot vient du verbe *kasaba*, « gagner, acquérir », que le Coran emploie pour les actes humains (voir plus bas)." },
            { titre: "*Tafwīḍ*", t: "La **délégation** : la thèse que Dieu a remis les actes à l'homme, laissé seul maître de ce qu'il fait. Ses adversaires la reprochent aux muʿtazilites ; ceux-ci la récusent (section 2)." },
          ],
        },
        {
          b: "piege",
          titre: "Le mot « qadarite » dit le contraire de ce qu'on croit",
          t: "Les **qadarites** (*qadariyya*) sont ceux qui affirment le pouvoir de l'homme sur ses actes : ils ont reçu ce nom de leurs adversaires, qui leur reprochaient de nier le *qadar* de Dieu. Eux-mêmes le renvoyaient à leurs adversaires, qui font de Dieu l'auteur de tout. Retiens que le mot a servi d'étiquette polémique des deux côtés. Un autre piège tient au mot *qadar* lui-même : chez Ṭāshköprīzāde (section 4), « *jabr* et *qadar* » désigne les deux thèses extrêmes, et ce *qadar*-là est la thèse qadarite, non la prédestination divine.",
        },
        { b: "h", t: "Du qadar au jabr, du jabr à l'ikhtiyār" },
        {
          b: "p",
          t: "Les études placent la naissance des positions qadarite et jabrite dans la première moitié du IIe siècle de l'hégire (VIIIe siècle). Les notices anciennes citent Maʿbad al-Juhanī et Ghaylān al-Dimashqī parmi les premiers qadarites, et Jahm b. Ṣafwān (m. 128/746) comme figure du *jabr* ; elles viennent le plus souvent d'adversaires, et les historiens les lisent avec prudence. Le débat a changé de nom au fil du temps : on l'a d'abord appelé « la question du *qadar* », puis « *jabr* et *qadar* », puis, dans l'usage plus tardif, « *jabr* et *ikhtiyār* ». Le glissement n'est pas anodin : de la question « Dieu a-t-il tout déterminé ? » on est passé à la question « l'homme choisit-il ? ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "VIIIe siècle (IIe de l'hégire)", t: "Naissance des positions qadarite (pouvoir de l'homme) et jabrite (contrainte). Ḥasan al-Baṣrī (m. 110/728) et Wāṣil b. ʿAṭāʾ (m. 131/748), fondateur de l'école muʿtazilite, appartiennent à ce milieu." },
            { titre: "Fin du IXe et Xe siècle", t: "Naissance des deux écoles sunnites : Abū l-Ḥasan al-Ashʿarī (m. 324/935) et Abū Manṣūr al-Māturīdī (m. 333/944) articulent une voie entre les deux extrêmes autour du *kasb*. ʿAbd al-Jabbār (m. 415/1025) systématise la théorie muʿtazilite." },
            { titre: "XIe-XIIIe siècle", t: "Al-Bāqillānī (m. 403/1013), al-Juwaynī (m. 478/1085), al-Ghazālī (m. 505/1111) précisent le rôle du pouvoir humain ; Fakhr al-Dīn al-Rāzī (m. 606/1210) développe l'argument du motif et conclut à une contrainte intermédiaire." },
            { titre: "XIVe-XVe siècle", t: "Les manuels de l'enseignement : le *Mawāqif* d'al-Ījī (m. 756/1355) et son commentaire par al-Jurjānī (m. 816/1413), le *Sharḥ al-ʿAqāʾid* d'al-Taftāzānī (m. 792/1390), avec leurs gloses ottomanes." },
            { titre: "Xe siècle de l'hégire (XVIe)", t: "Les théologiens ottomans consacrent à la question des traités autonomes (section 4)." },
            { titre: "XXe siècle", t: "Muḥammad Zāhid al-Kawtharī (m. 1371/1952) critique la contrainte intermédiaire et la voie des entités immuables ; la question se discute aujourd'hui sous les noms de « liberté et déterminisme » et de « liberté de la volonté humaine »." },
          ],
        },
        {
          b: "rem",
          titre: "Jabr et déterminisme : deux mots qui ne se recouvrent pas",
          t: "Les modernes disent *al-takhyīr wa-l-taysīr* (« liberté et déterminisme ») ou *ḥurriyyat al-irāda al-insāniyya* (« liberté de la volonté humaine »). Il est commode de faire correspondre *jabr* à déterminisme et *ikhtiyār* à libre choix, mais l'équivalence est approximative. Le *jabr* est un déterminisme **théologique** : les actes viennent de Dieu, et c'est de ce fait que l'homme n'a pas de part réelle. Le déterminisme moderne est une thèse sur la causalité (tout événement suit de ses antécédents selon des lois), qui peut se défendre sans Dieu. Et un ashʿarite qui nie l'efficacité des causes naturelles (voir « Causalité naturelle et divine, occasionnalisme ») ne soutient pas pour autant un déterminisme de ce genre.",
        },
        { b: "h", t: "Deux séries de textes" },
        {
          b: "p",
          t: "Le point de départ de tous les partis est scripturaire, et le Coran semble parler dans deux registres. Un premier ensemble de versets dit que tout vient de Dieu : il crée toute chose, mesure toute chose, et rien n'arrive sans qu'il le veuille.",
        },
        {
          b: "rem",
          titre: "Les textes qui disent que tout vient de Dieu",
          t: [
            "« وَٱللَّهُ خَلَقَكُمْ وَمَا تَعْمَلُونَ » (Coran 37:96). Traduction : « C'est Dieu qui vous a créés, ainsi que ce que vous faites. »",
            "« إِنَّا كُلَّ شَىْءٍ خَلَقْنَٰهُ بِقَدَرٍ » (Coran 54:49). Traduction : « Nous avons créé toute chose avec mesure (*qadar*). »",
            "« وَمَا تَشَآءُونَ إِلَّآ أَن يَشَآءَ ٱللَّهُ إِنَّ ٱللَّهَ كَانَ عَلِيمًا حَكِيمًا » (Coran 76:30). Traduction : « Vous ne voulez que ce que Dieu veut. Dieu est certes savant et sage. »",
            "« قُلِ ٱللَّهُ خَٰلِقُ كُلِّ شَىْءٍ وَهُوَ ٱلْوَٰحِدُ ٱلْقَهَّٰرُ » (Coran 13:16, fin du verset). Traduction : « Dis : Dieu est le créateur de toute chose, et Il est l'Unique, le Dominateur suprême. »",
            "« وَمَا رَمَيْتَ إِذْ رَمَيْتَ وَلَٰكِنَّ ٱللَّهَ رَمَىٰ » (Coran 8:17, extrait). Traduction : « Ce n'est pas toi qui as lancé quand tu as lancé, mais Dieu a lancé. »",
            "« فَيُضِلُّ ٱللَّهُ مَن يَشَآءُ وَيَهْدِى مَن يَشَآءُ » (Coran 14:4, extrait). Traduction : « Dieu égare qui Il veut et guide qui Il veut. »",
          ],
        },
        {
          b: "p",
          t: "Un second ensemble affirme que l'homme choisit, agit, et répond de ce qu'il fait : le verset 18:29 le dit en termes de volonté, les versets 41:46 et 53:39 en termes de rétribution, 2:286 et 74:38 dans le vocabulaire du *kasb*.",
        },
        {
          b: "rem",
          titre: "Les textes qui disent que l'homme répond de ses actes",
          t: [
            "« وَقُلِ ٱلْحَقُّ مِن رَّبِّكُمْ فَمَن شَآءَ فَلْيُؤْمِن وَمَن شَآءَ فَلْيَكْفُرْ » (Coran 18:29, début du verset). Traduction : « Dis : La vérité vient de votre Seigneur : que celui qui veut croie, et que celui qui veut mécroie. »",
            "« مَّنْ عَمِلَ صَٰلِحًا فَلِنَفْسِهِۦ وَمَنْ أَسَآءَ فَعَلَيْهَا وَمَا رَبُّكَ بِظَلَّٰمٍ لِّلْعَبِيدِ » (Coran 41:46). Traduction : « Quiconque fait le bien, c'est pour lui-même ; quiconque fait le mal, c'est à son détriment. Ton Seigneur n'est jamais injuste envers les serviteurs. »",
            "« وَأَن لَّيْسَ لِلْإِنسَٰنِ إِلَّا مَا سَعَىٰ » (Coran 53:39). Traduction : « L'homme n'a que le fruit de son effort. »",
            "« لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا وُسْعَهَا لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا ٱكْتَسَبَتْ » (Coran 2:286, début du verset). Traduction : « Dieu n'impose à personne que selon sa capacité : à elle ce qu'elle a acquis, contre elle ce qu'elle a acquis. »",
            "« كُلُّ نَفْسٍۭ بِمَا كَسَبَتْ رَهِينَةٌ » (Coran 74:38). Traduction : « Chaque personne est otage de ce qu'elle a acquis. »",
          ],
        },
        {
          b: "rem",
          titre: "Un verset qui met les deux registres côte à côte",
          t: [
            "« قُلْ كُلٌّ مِّنْ عِندِ ٱللَّهِ » (Coran 4:78, extrait). Traduction : « Dis : Tout vient de Dieu. »",
            "« مَّآ أَصَابَكَ مِنْ حَسَنَةٍ فَمِنَ ٱللَّهِ وَمَآ أَصَابَكَ مِن سَيِّئَةٍ فَمِن نَّفْسِكَ » (Coran 4:79, début du verset). Traduction : « Tout ce qui t'atteint de bien vient de Dieu, et tout ce qui t'atteint de mal vient de toi-même. »",
            "Les deux versets se suivent, et chacun semble contredire l'autre. Les commentateurs les accordent en distinguant deux sens de « venir de » : tout *existe* par la création de Dieu (4:78), mais le mal moral est *imputable* à l'homme, qui l'a mérité par ses actes (4:79). Cette distinction entre ce qui vient de Dieu par création et ce qui vient de l'homme par imputation est le germe de la théorie de l'acquisition.",
          ],
        },
        {
          b: "p",
          t: "La tradition ajoute le hadith dit de Gabriel (rapporté par Muslim, n° 8), qui compte parmi les articles de la foi le fait de croire au *qadar*, bien et mal. Chaque école doit donc rendre compte des deux séries. Les jabrites expliquent la seconde par la souveraineté de Dieu et par l'usage figuré de l'attribution ; les muʿtazilites lisent la première comme parlant de la création des moyens de l'agir (le pouvoir, les conditions), non de l'acte lui-même ; les sunnites tiennent les deux bouts par la distinction entre créer et acquérir. Ibn Kemāl en tire une méthode (section 4) : lire les textes apparemment déterministes à la lumière de ceux qui affirment le choix, et les interpréter selon les règles des fondements.",
        },
        { b: "h", t: "L'arbre des questions" },
        {
          b: "p",
          t: "L'enquête s'est élargie en une suite de questions connexes. Leur ordre sert de grille aux sections suivantes : pour chaque position, on demande ce qu'elle répond à chacune.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Qui crée l'acte ?", t: "Dieu, ou l'agent humain ? C'est la question du *khalq* : qui fait exister l'acte." },
            { titre: "2. La volonté humaine est-elle réelle ?", t: "L'homme veut-il vraiment, ou a-t-il seulement l'apparence de vouloir ? Et cette volonté est-elle causale, efficace ?" },
            { titre: "3. Le pouvoir humain est-il réel ?", t: "L'homme a-t-il une capacité d'agir (*qudra*), distincte de la santé de son corps ? Cette capacité existe-t-elle avant l'acte ou avec lui ?" },
            { titre: "4. Quel rôle causal ?", t: "Si le pouvoir est réel, agit-il sur l'**existence** de l'acte (il le fait exister) ou seulement sur sa **qualification** (*waṣf*), par exemple pour que ce mouvement soit une prière plutôt qu'un simple geste ?" },
          ],
        },
        {
          b: "histoire",
          titre: "Le libre arbitre en Occident : quelques repères",
          t: [
            "La question n'est pas propre à l'islam. Augustin (354-430) écrit *De libero arbitrio* (vers 388-395), puis défend la grâce contre Pélage, qui tenait que l'homme peut éviter le péché par ses propres forces. Thomas d'Aquin (1225-1274) traite du *liberum arbitrium* dans la *Somme de théologie* (Ia, q. 83). Au XVIe siècle, Érasme publie *De libero arbitrio* (1524) et Luther lui répond par *De servo arbitrio* (1525) : l'homme n'est libre, selon Luther, ni de se donner le salut, ni de se le refuser (il lui reconnaît une liberté dans les choses d'ici-bas).",
            "La structure ressemble à celle du kalām : d'un côté une souveraineté divine (grâce, prédestination, prescience), de l'autre une responsabilité humaine. La discussion contemporaine, avec ses trois familles (libertarisme, compatibilisme, déterminisme dur), est reprise dans la dernière section du chapitre.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "trois-positions",
      titre: "Les trois grandes positions",
      blocs: [
        {
          b: "p",
          t: "Les opinions sur la contrainte et la prédestination se sont tant multipliées qu'al-Madhārī (Ibrāhīm b. Muṣṭafā al-Ḥalabī), dans *al-Lumʿa fī taḥqīq mabāḥith al-wujūd wa-l-ḥudūth wa-l-qadar wa-afʿāl al-ʿibād* (édition d'al-Kawtharī, 1939, p. 45), en recense **seize**. Al-Bayāḍī en donne un autre résumé dans *Ishārāt al-marām*. Les auteurs ottomans, et l'étude qui les décrit, n'en retiennent que trois, les plus marquantes et les plus complètes, qui se distinguent par leurs réponses aux questions de l'arbre : qui crée l'acte, l'homme a-t-il pouvoir et choix, ce pouvoir agit-il ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les jabrites : ni pouvoir ni choix", t: "Dieu crée les actes. L'homme n'a ni pouvoir ni choix ; il est le **lieu** (*maḥall*) où l'acte se produit, non son agent. Dire qu'il agit est une façon de parler." },
            { titre: "Les qadarites (muʿtazilites) : un pouvoir efficace", t: "L'homme a pouvoir et choix, et ce pouvoir est efficace : il produit l'acte, dont il est l'auteur. Il n'est pourtant pas indépendant de Dieu, qui lui a donné le pouvoir." },
            { titre: "Les sunnites (Ahl al-Sunna) : un pouvoir non efficace", t: "L'homme a pouvoir et choix, mais ce pouvoir ne fait pas exister l'acte ; Dieu le crée. L'acte est attribué à l'homme par l'**acquisition** (*kasb*), non par la création." },
          ],
        },
        { b: "h", t: "Première position : les jabrites" },
        {
          b: "def",
          titre: "jabrisme (jabr maḥḍ)",
          t: "La position **jabrite** tient que l'être humain n'a **ni pouvoir ni choix**. Dieu est le créateur de ses actes, et l'attribution d'un acte à l'homme est métaphorique : on dit que l'arbre porte des fruits ou que le fleuve coule, sans penser que l'arbre ou le fleuve décident. L'homme est le lieu (*maḥall*) de l'acte, comme le fleuve est le lieu de l'écoulement. On l'appelle aussi la **contrainte pure** (*jabr maḥḍ*).",
        },
        {
          b: "p",
          t: "La tradition rattache cette position à Jahm b. Ṣafwān (m. 128/746) et aux jahmites. Voici l'argument sous sa forme la plus forte, tel que ses défenseurs pouvaient le soutenir.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dieu est le seul créateur de toute chose (Coran 13:16, 37:96).",
            "Les actes des hommes sont des choses.",
            "Donc Dieu crée les actes des hommes.",
            "Un être qui ne fait pas exister son acte n'est pas l'agent de cet acte : il en est le lieu.",
            "Donc l'homme est le lieu de ses actes, non leur agent.",
          ],
        },
        {
          b: "p",
          t: "À ce raisonnement les jabrites joignent la volonté universelle de Dieu (Coran 76:30), sa science éternelle de tous les actes (section 6) et sa souveraineté : Dieu n'est pas soumis à une norme extérieure qui l'obligerait à ne pas punir ce qu'il crée. Le verset لَا يُسْـَٔلُ عَمَّا يَفْعَلُ وَهُمْ يُسْـَٔلُونَ (Coran 21:23), « Il ne sera pas interrogé sur ce qu'Il fait, alors qu'eux seront interrogés », sert d'appui : la justice de Dieu n'est pas mesurée à la nôtre.",
        },
        {
          b: "p",
          t: "Les objections classiques sont trois. **(a)** La rétribution devient injuste : récompenser ou punir quelqu'un pour un acte qu'il n'a pas fait semble faire de Dieu un juge qui blâme sa propre œuvre. **(b)** L'expérience immédiate est niée : chacun éprouve la différence entre le geste qu'il décide et le tremblement qu'il subit. **(c)** La loi devient absurde : à quoi bon ordonner et interdire à quelqu'un dont les actes sont imposés ? Les jabrites répondent à (a) et à (c) par la souveraineté divine, et à (b) en disant que cette expérience est celle d'une volonté que Dieu crée en l'homme sans qu'elle soit pour autant l'origine de l'acte.",
        },
        {
          b: "rem",
          titre: "Le jabr pur : une position-limite",
          t: "Ṭāshköprīzāde note qu'aucun savant n'a soutenu la contrainte pure au sens absolu (voir section 4) : les soufis attribuent les actes à la disposition innée de l'être, les ashʿarites au serviteur avec un pouvoir concomitant, les māturīdites au serviteur avec un pouvoir qui donne la préférence. Le *jabr* absolu sert donc souvent de **borne** dans les classements : c'est la thèse qu'on prête à Jahm et à ses disciples, et que tous les autres rejettent. Le kalām distingue ainsi l'attribution à des adversaires (hérésiographie) et les doctrines effectivement conservées dans des textes.",
        },
        { b: "h", t: "Deuxième position : les qadarites et les muʿtazilites" },
        {
          b: "def",
          titre: "thèse qadarite et muʿtazilite",
          t: "L'être humain a **pouvoir et choix**, et ce pouvoir est **efficace** : il réalise l'acte. L'acte est donc réellement attribué à l'homme, qui en est l'auteur. Les sources ottomanes résument : l'homme est le créateur (*khāliq*) de ses actes. Les muʿtazilites disent le plus souvent qu'il les **produit** (*aḥdatha*) ou qu'il en est l'agent (*fāʿil*). Il n'est pas pour autant indépendant de Dieu, qui lui donne le pouvoir, les facultés et les conditions de l'agir.",
        },
        {
          b: "p",
          t: "Cette position est celle des qadarites, puis des muʿtazilites, qui la systématisent autour du principe de la **justice divine** (*ʿadl*). Voici ses arguments, sous leur forme la plus forte.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'argument de la justice", t: "Dieu est juste. Or il serait injuste de commander, de louer, de blâmer et de punir quelqu'un pour un acte que Dieu aurait lui-même créé en lui. Donc l'homme est l'auteur de ses actes (Coran 41:46, 40:17)." },
            { titre: "L'argument de l'obligation", t: "L'ordre et l'interdit supposent un pouvoir réel : on ne commande qu'à celui qui peut faire ou ne pas faire. Les muʿtazilites ajoutent que ce pouvoir précède l'acte, car l'obligation précède son exécution." },
            { titre: "L'argument de l'évidence", t: "Nous distinguons, par une connaissance immédiate (*ḍarūra*), le mouvement de la main que nous décidons et le tremblement que nous subissons. Cette distinction n'a de sens que si le premier vient de nous." },
            { titre: "L'argument de la dépendance (*dawarān*)", t: "L'acte se produit quand nous le voulons et que rien ne l'empêche, et ne se produit pas quand nous ne le voulons pas. Une chose qui varie ainsi avec notre motif et notre pouvoir est notre acte." },
          ],
        },
        {
          b: "p",
          t: "Pour les versets qui semblent dire le contraire, les muʿtazilites proposent des lectures. Le verset 37:96, « Dieu vous a créés, ainsi que ce que vous faites », suit la phrase « Adorez-vous ce que vous sculptez ? » (قَالَ أَتَعْبُدُونَ مَا تَنْحِتُونَ, Coran 37:95) ; ils comprennent « ce que vous faites » comme les objets que les idolâtres sculptent, et non comme leurs actes. Le verset 76:30 parle, selon eux, de la volonté de Dieu de laisser à l'homme le pouvoir de vouloir, non d'une volonté qui produirait elle-même chaque acte. Leurs adversaires répondent que la lecture « ce que vous faites » au sens de l'acte (*mā maṣdariyya*) est la plus naturelle.",
        },
        {
          b: "p",
          t: "Les objections viennent surtout des sunnites. **(a) L'unicité de la création** : si l'homme produit ses actes, il y a des créateurs en dehors de Dieu, ce que contredit قُلِ ٱللَّهُ خَٰلِقُ كُلِّ شَىْءٍ وَهُوَ ٱلْوَٰحِدُ ٱلْقَهَّٰرُ (Coran 13:16) ; les adversaires comparaient cette position au dualisme des mages. **(b) L'argument du détail** : créer un acte suppose d'en connaître le détail, or celui qui marche ne connaît pas le nombre ni la nature de ses mouvements élémentaires. **(c) L'obstruction mutuelle** (*tamānuʿ*) : si l'homme veut un acte que Dieu ne veut pas, l'un des deux vouloirs l'emporte, et l'autre est impuissant. **(d) La prescience** : si Dieu sait que Zayd ne croira pas, Zayd peut-il croire (section 6) ?",
        },
        {
          b: "rem",
          titre: "« Délégation » : un reproche que les muʿtazilites récusent",
          t: "Leurs adversaires nomment leur thèse *tafwīḍ*, délégation : Dieu aurait remis les actes à l'homme et se serait retiré. Les muʿtazilites refusent ce portrait. Selon eux, Dieu conserve l'ensemble des pouvoirs, il donne les facultés, les conditions et la connaissance de ce qui est bien, il ordonne, il aide par sa grâce (*luṭf*), et il demeure capable d'empêcher. Ce qu'ils nient, c'est qu'il *crée* le mal et la désobéissance dans l'homme pour le punir ensuite. Sur la justice divine et ses conséquences, voir « Les muʿtazilites : aspects et valeur objective » et « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) » (domaine « Morale et métaéthique »).",
        },
        { b: "h", t: "Troisième position : l'acquisition (kasb)" },
        {
          b: "def",
          titre: "acquisition (kasb, iktisāb)",
          t: [
            "Pour les **Ahl al-Sunna** (les ashʿarites et les māturīdites), l'être humain a un pouvoir (*qudra*) et une volonté (*irāda*) réels, mais ce pouvoir n'est **pas efficace pour produire l'acte** : c'est Dieu qui le crée. L'acte est pourtant attribué à l'homme, non parce qu'il le crée, mais parce qu'il l'**acquiert** (*kasb*), c'est-à-dire parce que son pouvoir et sa volonté s'y rapportent.",
            "L'imputation (le mérite, le blâme, la récompense, la peine) repose sur cette relation. Les variantes du *kasb* sont étudiées dans « Al-Ījī : kasb, motif et responsabilité ».",
          ],
        },
        {
          b: "p",
          t: "Cette doctrine est difficile à clarifier, parce qu'elle est tiraillée entre deux directions. Elle affirme le pouvoir et la volonté de l'homme et le tient pour l'agent de ses actes responsables : cela l'approche des qadarites. Elle refuse l'efficacité causale à tout ce qui n'est pas Dieu : cela l'approche des jabrites. Taftāzānī (*Sharḥ al-ʿAqāʾid*, p. 86-87) et Ṭāshköprīzāde (*Risāla*, p. 58) soulignent cette tension. Voici le dilemme, qu'on reconstruit ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si l'homme est l'agent de ses actes au sens plein, alors son pouvoir est efficace (position qadarite).",
            "Si seul Dieu fait exister quoi que ce soit, alors le pouvoir de l'homme n'est pas efficace (position jabrite).",
            "Or les sunnites affirment les deux : l'homme est l'agent de ses actes, et seul Dieu crée.",
          ],
        },
        {
          b: "p",
          t: "La sortie consiste à distinguer **deux sens d'« agent »** : l'agent par *création* (*khalq*), qui fait exister, et l'agent par *acquisition* (*kasb*), de qui l'acte reçoit sa qualification (obéissance, désobéissance) et sur qui reposent la récompense et la peine. Il y a alors équivoque dans la prémisse 1 : l'homme est l'agent au second sens, non au premier. Le dilemme se retourne en une exigence : ce second sens doit avoir un contenu, sans quoi le *kasb* n'est qu'un mot (voir plus bas).",
        },
        {
          b: "p",
          t: "Les sunnites s'accordent sur trois points : l'homme possède réellement un pouvoir et une volonté ; ces deux attributs sont liés à ses actes, mais non au sens de la création ; la création des actes est attribuée à Dieu. Ils divisent sur deux axes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le pouvoir humain", t: "Est-il **efficace** à l'égard de l'acte (sans le créer), ou seulement **concomitant** (il accompagne l'acte, sans efficacité causale) ?" },
            { titre: "La volonté humaine", t: "Est-elle **apte à plusieurs actes opposés** (l'homme la dirige vers l'un d'eux et la spécifie), ou **apte à un seul acte déterminé** (l'homme n'a pas la capacité de la diriger autrement) ?" },
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Al-Ashʿarī (m. 324/935)", t: "Le pouvoir humain accompagne l'acte : concomitance (*muqārana*) sans efficacité causale." },
            { titre: "Al-Bāqillānī (m. 403/1013), al-Isfarāyīnī (m. 418/1027), al-Juwaynī (m. 478/1085)", t: "Parmi les premiers ashʿarites, ils tiennent le pouvoir pour efficace sans qu'il crée : il intervient sur la manière d'être de l'acte (sa qualification), non sur son existence." },
            { titre: "Les māturīdites", t: "Pouvoir efficace sans création, et volonté ouverte aux contraires : l'homme la dirige vers l'un des deux et l'oriente (*ṣarf*)." },
            { titre: "Les ashʿarites tardifs", t: "Volonté apte à un seul acte : c'est la **contrainte intermédiaire**, étudiée dans la section suivante. Elle suit l'argument de Rāzī." },
          ],
        },
        {
          b: "rem",
          titre: "Une doctrine solidaire : volontarisme, causalité habituelle, toute-puissance",
          t: "Les historiens de l'éthique du kalām notent que les ashʿarites tiennent ensemble trois pièces. Un **volontarisme éthique** (est bien ce que Dieu ordonne). Une théorie de la **causalité** selon laquelle Dieu seul crée et les « causes » naturelles sont des habitudes (*ʿāda*) de Dieu (voir « Causalité naturelle et divine, occasionnalisme »). Une **toute-puissance** sans limite. Ces trois pièces forment aussi leur réponse au problème du mal : on ne peut pas imposer à Dieu une norme extérieure. Voir « Finalité, ordre du monde et théodicée » pour la discussion.",
        },
        {
          b: "p",
          t: "L'objection permanente contre le *kasb* est qu'il n'est qu'un mot : si le pouvoir de l'homme n'a aucun effet, qu'ajoute l'acquisition au *jabr* ? Les réponses prennent deux formes. La première précise le *kasb* comme **orientation** (*ṣarf*) du pouvoir et de la volonté vers l'acte, ce qui y met une action du serviteur (Taftāzānī, section 5). La seconde, māturīdite, donne au pouvoir créé un rôle de **préférence** (*tarjīḥ*) entre deux alternatives (section 4).",
        },
        {
          b: "rem",
          titre: "Une lecture historiographique à manier avec soin",
          t: "On a prêté à al-Ījī une position radicale : il nierait la liberté de choix et l'efficacité du pouvoir de l'homme (Daniel Gimaret, *Théories de l'acte humain en théologie musulmane*, Vrin, 1980). La lecture est discutée : voir « L'éthique du kalām : cadre, sources et auteurs » (domaine « Morale et métaéthique »), qui la situe, et « Al-Ījī : kasb, motif et responsabilité » (domaine « Philosophie de la nature »), qui la met à l'épreuve sur les textes. Le chapitre présent ne tranche pas ; il retient seulement que le classement d'un auteur dans l'une des trois familles est souvent plus complexe que l'étiquette.",
        },
        {
          b: "retenir",
          t: [
            "Trois positions : jabrite (ni pouvoir ni choix, l'homme est le lieu de l'acte), qadarite et muʿtazilite (pouvoir efficace, l'homme produit ses actes), sunnite (pouvoir réel mais non efficace, kasb).",
            "Chaque position répond à quatre questions : qui crée l'acte ? la volonté est-elle réelle ? le pouvoir est-il réel ? quel est son effet ?",
            "La position sunnite se tient entre deux feux et distingue deux sens d'« agent » : par création (Dieu) et par acquisition (l'homme).",
            "Entre sunnites, deux désaccords : pouvoir efficace ou concomitant ; volonté ouverte aux contraires ou limitée à un seul acte.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "contrainte-intermediaire",
      titre: "La contrainte intermédiaire",
      blocs: [
        {
          b: "p",
          t: "Les deux désaccords des sunnites se sont rejoints dans l'ashʿarisme tardif. Si le pouvoir est seulement concomitant, et si la volonté que Dieu crée dans l'homme n'est apte qu'à un seul acte, que reste-t-il du choix ? Les ashʿarites tardifs ont répondu par une position qu'on nomme la **contrainte intermédiaire** : l'homme n'est pas contraint à l'acte, mais l'est à son choix. L'étude ottomane qui sert de fil à ce chapitre la décrit comme le point où la contrainte et le choix se touchent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Contrainte pure (*jabr maḥḍ*)", t: "L'homme est sans pouvoir ni choix ; il est le lieu de l'acte. C'est la thèse qu'on attribue aux jabrites." },
            { titre: "Contrainte intermédiaire (*jabr mutawassiṭ*)", t: "L'homme a un choix, mais ce choix lui est imposé de l'extérieur : la volonté créée en lui est faite pour un seul acte. C'est la position des ashʿarites tardifs." },
            { titre: "Choix véritable (*ikhtiyār*)", t: "L'homme a un choix réel, qui peut aller vers l'un ou l'autre des deux côtés, et l'acte en dépend. C'est la position que les théologiens ottomans du Xe siècle disent tenir." },
          ],
        },
        {
          b: "def",
          titre: "contrainte intermédiaire (al-jabr al-mutawassiṭ)",
          t: [
            "Selon la **contrainte intermédiaire**, le serviteur n'est pas contraint quant à l'*acte* (puisqu'il découle de sa volonté et de son choix) mais il l'est quant à ce *choix précis*, parce que la volonté que Dieu crée en lui est adaptée à cet unique acte.",
            "On l'appelle intermédiaire parce qu'elle se tient entre le *jabr* pur, qui supprime le choix, et le choix véritable, qui laisse l'homme capable d'aller dans les deux sens.",
          ],
        },
        {
          b: "p",
          t: "Voici l'argument, reconstruit en prémisses et en conclusion.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'acte suit la volonté et le choix de l'agent : il se produit quand il le veut, et non quand il ne le veut pas.",
            "La volonté est créée par Dieu dans l'homme, et elle n'est apte qu'à cet acte, non à son contraire.",
            "Donc l'homme est libre de l'acte, au sens où nulle force étrangère ne l'oblige à agir contre sa volonté.",
            "Mais l'homme n'est pas libre du choix, puisque la volonté ne pouvait aller que dans ce sens.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Fakhr al-Dīn al-Rāzī (m. 606/1210)", t: "« L'être humain est contraint sous la forme de celui qui choisit » (*majbūr fī ṣūrat mukhtār*). Une autre formule qu'on lui attribue : « il n'y a rien dans l'existence que contrainte ». Les références citées par l'étude : *Lawāmiʿ al-bayyināt* (p. 182, au nom divin *al-Ḥakam*), *al-Maṭālib al-ʿāliya* (t. 3, p. 258 ; t. 9, p. 25 ; t. 15, p. 411), *al-Mabāḥith al-mashriqiyya* (t. 2, p. 517), *Maʿālim uṣūl al-dīn* (p. 85)." },
            { titre: "Al-Sanūsī (m. 895/1490)", t: "La même idée en d'autres mots : l'homme agit « dans le moule de celui qui choisit » (*qālib al-mukhtār*). Références : *Sharḥ al-ʿAqīda al-kubrā*, p. 100." },
            { titre: "Les commentateurs", t: "Que les ashʿarites tardifs aient admis cette position est dit par de nombreux savants : al-Ījī (*al-Mawāqif*, vol. 8, p. 398), al-Khayālī (*Ḥāshiya ʿalā Sharḥ al-ʿAqāʾid*, p. 392), al-Bayāḍī (*Ishārāt al-marām*, p. 254)." },
          ],
        },
        {
          b: "piege",
          titre: "« Contraint » ne veut pas dire « forcé du dehors »",
          t: "Rāzī ne dit pas que l'homme agit contre sa volonté, comme un prisonnier. Il dit que la volonté elle-même est produite, avec ses motifs, par un autre que l'homme. Quand on lit « contrainte intermédiaire », il faut donc entendre : un choix qui est le sien, mais dont il n'est pas l'origine dernière. Qui, le premier, a dit le serviteur contraint ? Les historiens divergent. Al-Kawtharī, citant al-Bāqillānī, refuse de charger al-Ashʿarī de cette formule et la rattache à Rāzī ; al-Khayālī, pour sa part, classe parmi les formes de contrainte modérée l'idée que le choix n'appartient pas à l'homme parce qu'il ne fait rien exister. Voir « Al-Ījī : la raison ne fonde pas la valeur » pour cette discussion.",
        },
        { b: "h", t: "L'argument du motif" },
        {
          b: "p",
          t: "L'argument qui conduit à cette position est celui du **motif** (*dāʿī*), que Rāzī emploie dans plusieurs œuvres et que ses lecteurs ottomans prennent pour cible. Son examen complet (la régression des motifs, la volonté décisive, le déterminisme psychologique) est dans « La théorie de l'action humaine de Rāzī » ; voici seulement la forme qu'il faut avoir en tête pour lire les Ottomans.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'acte exige une volonté, et la volonté exige un motif qui surgit dans le cœur.",
            "Quand le pouvoir et le motif sont réunis, l'acte est nécessaire ; sans motif, il est impossible.",
            "Le motif est créé par Dieu, et l'homme n'a aucun choix sur sa création (sinon il faudrait un autre motif à ce choix, et l'on irait à l'infini).",
            "Donc l'homme n'a pas non plus de choix réel de l'acte : il est « contraint sous la forme de celui qui choisit ».",
          ],
        },
        {
          b: "p",
          t: "Quelle prémisse un défenseur de la liberté niera-t-il ? Surtout la deuxième : l'idée que le motif, une fois présent, rend l'acte nécessaire. Quelqu'un qui tient que la volonté peut aller également vers deux contraires sans motif qui la détermine nie justement cela. C'est la voie d'al-Isfarāyīnī et des māturīdites (section 5). Un autre peut accepter la prémisse 2 et nier la 3, en soutenant que le motif est créé par Dieu *et* acquis par l'homme, comme le fait Abū l-Suʿūd (section 4).",
        },
        { b: "h", t: "Trois racines du déterminisme" },
        {
          b: "p",
          t: "L'étude d'al-Bakrī observe que trois courants au moins, présents dans la formation des savants ottomans, penchaient vers la contrainte, absolue ou intermédiaire. On devait s'attendre à ce qu'ils en suivent la pente.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) Les ashʿarites tardifs, à la suite de Rāzī", t: "L'acte devient nécessaire quand le pouvoir, la volonté et le motif sont présents. Or ces trois sont créés par Dieu, comme l'acte lui-même." },
            { titre: "(b) La tradition péripatéticienne", t: "Dieu y est **agent nécessaire par son essence** (*mūjib bi-l-dhāt*) : le monde découle de lui par **émanation** (*ṣudūr*, *fayḍ*). Le pouvoir et la volonté de l'homme ne sont que des **causes préparatoires** (*ʿilla muʿidda*) : elles rendent l'acte apte à recevoir l'existence, qui déborde ensuite du **Dixième Intellect**, l'Intellect agent, donneur des formes. Un miroir bien poli ne produit pas l'image : il se prépare à la recevoir." },
            { titre: "(c) Le soufisme philosophique", t: "Dans la lignée d'Ibn ʿArabī, la doctrine de l'**unicité de l'être** (*waḥdat al-wujūd*), qu'on attribue à lui et à ses disciples, penche, selon al-Kawtharī, vers la contrainte : si tout être est manifestation d'une seule réalité, l'acte de l'homme n'a pas d'autre auteur." },
          ],
        },
        {
          b: "p",
          t: "Les trois partagent une idée : l'agent véritable est unique et il agit par une loi de son essence ou de son attribut. La question, qui fait la matière des sections suivantes, est de savoir pourquoi, à ces trois pentes, les Ottomans du Xe siècle ont préféré affirmer le choix. Sur l'émanation avicennienne comme cause de l'existence du monde, voir « Création du monde : ḥudūth et qidam ».",
        },
        { b: "h", t: "Ce que la contrainte intermédiaire veut sauvegarder" },
        {
          b: "p",
          t: "Il serait injuste de n'y voir qu'une défaite du choix. Ses défenseurs tiennent à trois choses. La **toute-puissance** : rien n'existe, pas même une volition, hors de la création de Dieu. L'**expérience du choix** : l'acte suit vraiment la volonté, ce qu'aucun jabrite n'accorde. La **responsabilité** : puisque l'acte découle d'une volonté qui est celle de l'agent, c'est lui, et non un autre, qui agit. La distinction entre être libre de l'acte et être libre du choix est précisément celle que les compatibilistes modernes tirent (section 8), et on y retrouve l'objection classique : si le choix lui-même n'est pas libre, la responsabilité ne repose-t-elle pas sur du sable ?",
        },
        {
          b: "retenir",
          t: [
            "La contrainte intermédiaire (ashʿarites tardifs) : libre quant à l'acte, contraint quant au choix, puisque la volonté créée en l'homme n'est apte qu'à un acte.",
            "Formules : « contraint sous la forme de celui qui choisit » (Rāzī), « dans le moule de celui qui choisit » (al-Sanūsī).",
            "L'argument du motif : motif créé par Dieu, acte nécessaire dès que le motif est présent ; la prémisse du motif nécessitant est la plus discutée.",
            "Trois racines du déterminisme dans le milieu ottoman : Rāzī, l'émanation avicennienne (cause préparatoire), l'unicité de l'être.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "ottomans-traites",
      titre: "Les Ottomans et leurs traités",
      blocs: [
        {
          b: "histoire",
          titre: "La source de cette partie du chapitre",
          t: "Cette partie suit une étude de Ḥamza al-Bakrī (faculté de théologie de l'université d'Istanbul) : « *al-Jabr wa-l-ikhtiyār ʿinda al-mutakallimīn al-ʿUthmāniyyīn fī l-qarn al-ʿāshir al-hijrī* » (« Contrainte et choix chez les théologiens ottomans du Xe siècle de l'hégire »), *Journal de Namaa* 8/3 (2024), p. 18-47, traduite en anglais par Safaruk Zaman Chowdhury (Dar al-Nicosia, 2025). L'auteur a aussi édité le traité d'Ibn Kemāl (Dār al-Lubāb, 2018). Ce chapitre reformule ses traductions et garde ses références de pages quand elles aident à retrouver un passage.",
        },
        {
          b: "p",
          t: "L'étude pose une question : malgré une formation ashʿarite et une exposition au soufisme philosophique, deux courants réputés incliner vers la contrainte, absolue ou intermédiaire, pourquoi les principaux théologiens ottomans du XVIe siècle affirment-ils le choix humain et rejettent-ils la contrainte ? Elle observe d'abord deux singularités : cette position, conforme à leur affiliation māturīdite ; et le fait qu'ils écrivent des **traités indépendants** consacrés à cette seule question. Avant cette époque, la question était traitée à l'intérieur des manuels de kalām ; ces traités ouvrent un genre durable (les titres : « volonté partielle », « décret divin et prédestination »).",
        },
        {
          b: "rem",
          titre: "Que veut dire « ottoman » ici ?",
          t: "Sont dits ottomans les savants du centre de l'État (Istanbul et l'Anatolie), formés dans ses institutions. L'étude exclut les savants de Syrie et d'Égypte, annexées par Selīm Ier en 923/1517, car leur orientation prolonge un héritage plus ancien, à plusieurs écoles juridiques et théologiques, intermédiaire entre les savoirs de l'Orient et de l'Occident islamiques. Le critère est géographique et formatif ; il n'est pas une définition de l'ottomanité en général.",
        },
        { b: "h", t: "Cinq auteurs, cinq textes" },
        {
          b: "cartes",
          items: [
            { titre: "Ibn Kemāl Pasha (Kemālpaşazāde, m. 940/1534)", t: "*Risāla fī taḥqīq al-jabr wa-l-qadar* (« traité sur la vérification de la contrainte et de la prédestination »), environ soixante-dix pages dans l'édition d'al-Bakrī (*Majmūʿ rasāʾil*, Dār al-Lubāb, 2018). Juriste, théologien, cheikh al-islam." },
            { titre: "Bahāʾ al-Dīn Zāde (m. 952/1545)", t: "*Risālat al-qaḍāʾ wa-l-qadar*, en trois chapitres (édition de Shams al-Dīn Ṭājār, mémoire de l'université de Sakarya, 2022). Voie philosophico-soufie." },
            { titre: "Shaykh Bālī Efendi al-Ṣūfyawī (m. 960/1553)", t: "*Risālat al-qaḍāʾ wa-l-qadar*, très bref (une dizaine de pages) ; édition de Khadīja Arbakūsh, *Revue de la faculté de théologie de l'université de Marmara*, n° 30 (2006). Voie philosophico-soufie." },
            { titre: "Ṭāshköprīzāde (m. 968/1561)", t: "*Risālat al-qaḍāʾ wa-l-qadar* (édition de Muḥammad Zāhid Gül, 2008), avec deux sections et une conclusion. Auteur aussi d'*al-Maʿālim fī l-kalām*." },
            { titre: "Abū l-Suʿūd Efendi (m. 982/1574)", t: "Cheikh al-islam. Une **fatwa en turc ottoman** sur le décret divin et la prédestination (manuscrit de la bibliothèque Süleymaniye, collection Ḥājjī Maḥmūd Efendi, n° 1956, cinq feuillets), et des passages de son commentaire coranique, *Irshād al-ʿaql al-salīm*." },
          ],
        },
        {
          b: "p",
          t: "Leur décision d'écrire sur la seule question du *qaḍāʾ* et du *qadar* a entraîné une nette augmentation des écrits ultérieurs dans l'État ottoman. La liste de l'héritage comprend, entre autres, al-Bayāḍī (m. 1098/1687 ; l'étude donne par endroits 1097) dans *Ishārāt al-marām*, ʿAbd al-Raḥīm Shaykhzāde dans *Naẓm al-farāʾid wa-jamʿ al-fawāʾid*, puis, au XVIIIe siècle, Muḥammad b. Walī al-Qirshahrī al-Izmirī, Muḥammad Asʿad Efendi, Dāwūd al-Qārṣī et Abū Saʿīd al-Khādimī.",
        },
        { b: "h", t: "Le milieu intellectuel" },
        {
          b: "p",
          t: "Les savants ottomans de kalām de l'époque précédente comptent al-Fanārī (m. 834/1431), al-Khayālī (milieu du XVe siècle), Ḥasan Çelebi (m. 886/1481), Ilyās al-Sīnūbī (m. 891/1486), Khwāja Zāde (m. 893/1488), Khaṭīb Zāde (m. 901/1495), puis Ibn Kemāl et Ṭāshköprīzāde. S'y ajoutent des savants venus d'ailleurs : ʿAlāʾ al-Dīn al-Ṭūsī (m. 879/1474), de Samarcande, et Quṭb al-Dīn al-Shīrāzī (m. 710/1311), de Shiraz. Trois traits marquent leur pensée.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'ashʿarisme oriental et Rāzī", t: "Influence générale de l'ashʿarisme, surtout oriental (*mashriqī*) et de Fakhr al-Dīn al-Rāzī. L'étude intensive du *Mawāqif* d'al-Ījī (m. 756/1355) et de son commentaire par al-Sharīf al-Jurjānī (m. 816/1413) produit supercommentaires, gloses et critiques." },
            { titre: "La philosophie péripatéticienne", t: "Ouverture à la philosophie d'inspiration aristotélicienne (*mashshāʾī*) par le *Tajrīd al-ʿaqāʾid* de Naṣīr al-Dīn al-Ṭūsī (m. 672/1274), qui intègre le kalām et la philosophie d'Avicenne, et par ses deux commentaires, d'al-Iṣfahānī (m. 749/1348) et d'al-Qūshjī (m. 879/1474). Naṣīr al-Dīn al-Ṭūsī est aussi un logicien : voir « Le manṭiq : histoire et place » (logique « La logique arabe classique (manṭiq) »)." },
            { titre: "Le soufisme philosophique", t: "L'école d'Ibn ʿArabī (m. 638/1240) arrive par Ṣadr al-Dīn al-Qūnawī (m. 673/1274, né et mort à Konya), puis Dāwūd al-Qayṣarī (m. 751/1350, commentateur des *Fuṣūṣ al-ḥikam* ; une madrasa d'Iznik, la première de l'État ottoman, lui fut bâtie par le sultan Orhan), puis Shams al-Dīn al-Fanārī (m. 834/1431), juge de Bursa, qui enseigne les *Fuṣūṣ* et commente le *Miftāḥ al-ghayb* d'al-Qūnawī." },
          ],
        },
        {
          b: "p",
          t: "Un quatrième trait vient s'ajouter au Xe siècle : un regain d'intérêt pour l'école māturīdite. Le *Sharḥ al-ʿAqāʾid* de Taftāzānī, commentaire du credo de Najm al-Dīn al-Nasafī (m. 537/1142), et les *Quatre introductions* (*al-Muqaddimāt al-arbaʿ*) que Ṣadr al-Sharīʿa place dans son ouvrage d'uṣūl al-fiqh, forment le cursus des madrasas. Des écrits sur les désaccords entre ashʿarites et māturīdites apparaissent : un traité attribué à Ibn Kemāl, un autre de Yaḥyā b. ʿAlī al-Rūmī, dit Nūʿī (m. 1007 de l'hégire). On distingue deux phases de la relation entre les écoles. La première est une **synthèse** (*marḥala mazjiyya*) : un ashʿarite, Tāj al-Dīn al-Subkī (m. 771/1370), compose un poème sur leurs différends, que commente un de ses élèves, pour faire connaître le māturīdisme. La seconde est la **réaffirmation** : des māturīdites délimitent les points de désaccord et reprennent le credo attribué à Abū Ḥanīfa (m. 150/767), *al-Fiqh al-akbar*, qu'ils rassemblent, réorganisent et commentent (Isḥāq al-Rūmī, m. 950/1543 ; Bahāʾ al-Dīn Zāde ; al-Bayāḍī, *al-Uṣūl al-munīfa*).",
        },
        {
          b: "rem",
          titre: "Lire ce milieu avec prudence",
          t: "Le climat intellectuel du Xe siècle est inséparable de l'ensemble du kalām ottoman, mais il n'est pas isolé des développements plus larges de la pensée islamique : il en reçoit des influences et en exerce. C'est une règle de méthode pour toute doctrine : la situer dans son contexte textuel et pédagogique avant de la juger. L'étude se garde aussi d'un excès : elle ne dit pas que le renouveau māturīdite *explique* le choix humain (voir section 5).",
        },
        { b: "h", t: "Une position dominante, deux méthodes" },
        {
          b: "p",
          t: "Les traités indépendants permettent de reconnaître le point de vue dominant. Il tient en trois énoncés.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'homme choisit réellement (*ikhtiyār*).",
            "Son action dépend de ce choix.",
            "Donc la responsabilité morale lui est imputable.",
          ],
        },
        {
          b: "p",
          t: "Il en résulte le rejet de la contrainte absolue (*jabr maḥḍ*) comme de la contrainte intermédiaire (*jabr mutawassiṭ*). Mais les auteurs y parviennent par **deux chemins** : une méthode de *kalām*, qui s'appuie sur les concepts rationnels et les principes établis de la science (le possible, l'impossible, la science de Dieu) ; et une méthode philosophico-soufie, qui s'appuie sur la métaphysique (la théorie des entités immuables).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Voie du kalām", t: "Ibn Kemāl Pasha, Ṭāshköprīzāde, Abū l-Suʿūd. Elle traite le choix par la distinction des modalités (possible par soi, impossible par un autre), par l'acquisition et par la causalité habituelle (*ʿāda*)." },
            { titre: "Voie philosophico-soufie", t: "Bahāʾ al-Dīn Zāde, Bālī Efendi Ṣūfyawī. Elle traite le choix par la théorie des entités immuables (*al-aʿyān al-thābita*), non créées, avec leurs dispositions (*istiʿdādāt*) : sections 6 et 7." },
          ],
        },
        {
          b: "rem",
          titre: "Compatibilisme théologique",
          t: "L'idée est reprise par une formule de l'introduction de la traduction anglaise : dans les sources ottomanes, l'omnipotence divine et la responsabilité humaine ne s'excluent pas, elles sont « conceptuellement entrelacées ». C'est un compatibilisme théologique : la responsabilité reste entière malgré la création des actes par Dieu. Son sens précis dépend, on le verra, de la voie suivie.",
        },
        { b: "h", t: "Ibn Kemāl : un traité sans plan" },
        {
          b: "p",
          t: "Le traité d'Ibn Kemāl (environ soixante-dix pages) n'a ni chapitres ni plan systématique : il est continu, discursif, certaines idées y sont répétées et d'autres dispersées, et il faut le lire en entier. Il ouvre par la définition du possible (*imkān*) et de l'impossible (*imtināʿ*), puis distingue l'impossible *par soi* (*imtināʿ li-dhātihi*) de l'impossible *par un autre* (*imtināʿ li-ghayrihi*). Son raisonnement sur la science divine est étudié à la section 6. Deux autres éléments appartiennent ici.",
        },
        {
          b: "def",
          titre: "« ni contrainte ni délégation » (lā jabra wa-lā tafwīḍa bal amr bayna amrayn)",
          t: [
            "La maxime « **ni contrainte ni délégation, mais quelque chose entre les deux** » est ancienne ; les sources imamites l'attribuent à l'imām Jaʿfar al-Ṣādiq (m. 148/765). Ibn Kemāl, qui la cite, l'entend ainsi : il n'y a pas de contrainte, car le serviteur choisit librement d'acquérir le bien et d'éviter le mal ; il n'y a pas de délégation, car la pratique coutumière (*ʿāda*) de Dieu est de créer les actes des serviteurs *après* qu'ils ont dirigé leur choix vers les causes proches et acquises de ces actes.",
            "Le sens de « délégation » est ici celui des muʿtazilites (section 2). L'acte divin de création suit l'orientation du choix humain selon une pratique habituelle, notion ashʿarite de la causalité : voir « Causalité naturelle et divine, occasionnalisme ».",
          ],
        },
        {
          b: "p",
          t: "La **méthode exégétique** d'Ibn Kemāl est, elle aussi, un enseignement. Il cite un nombre substantiel de versets et de hadiths qui semblent, à première vue, impliquer le déterminisme, et il en précise le sens exact : en les lisant à la lumière des textes qui affirment le choix (il en mobilise beaucoup), et en les interprétant selon les règles de la science des fondements. Il s'oppose pour cela à des commentateurs réputés : environ dix fois à al-Bayḍāwī dans les *Anwār al-tanzīl* (m. fin du XIIIe siècle), une fois à al-Jārbardī dans ses gloses sur le *Kashshāf* de Zamakhsharī (m. 538/1144, exégète muʿtazilite), et, pour les hadiths, à al-Bayḍāwī (*Sharḥ al-Maṣābīḥ*) et à al-Ṭūribishtī (m. 661/1262), commentateur des *Maṣābīḥ al-sunna* d'al-Baghawī (m. 516/1122). Sur l'impulsion motivante (*dāʿiya*) dont il fait la base du choix, et la tension que cela crée, voir « Âme et volonté dans la tradition islamique ».",
        },
        { b: "h", t: "Ṭāshköprīzāde : de l'acte à l'acquisition" },
        {
          b: "p",
          t: "Ṭāshköprīzāde structure son traité en **deux sections** et une conclusion. La première porte sur l'essence et les attributs de Dieu : l'existence de l'Être nécessaire, l'unité, les attributs, avec une attention particulière à la science, qui préparent le sujet principal, et d'abord les concepts de nécessité, de possibilité et d'impossibilité. La seconde porte sur les actes des êtres humains : il y présente les jabrites, les qadarites, les Ahl al-Sunna, puis les désaccords entre ashʿarites et māturīdites, soit **quatre positions**. À chacune est consacrée une sous-section (*maṭlab*) avec exposé et critique : une ou deux pages pour chacune des trois premières, **plus de dix pages** pour la quatrième, la māturīdite, qu'il privilégie.",
        },
        {
          b: "def",
          titre: "acte-processus et acte-résultat",
          t: [
            "En exposant la position māturīdite, Ṭāshköprīzāde distingue deux sens du mot *acte* (*fiʿl*). L'**acte au sens du nom verbal** (*al-fiʿl bi-l-maʿnā al-maṣdarī*) est l'acte de faire, une entité de pensée, un concept (*iʿtibārī*). L'**acte au sens du résultat produit** (*al-fiʿl bi-l-maʿnā al-ḥāṣil bi-l-maṣdar*) est ce qui existe : le mouvement, la prière.",
            "Exemple : « écrire » (l'acte de faire) et « l'écriture » (ce qui a été écrit). Seul le second existe ; c'est lui que Dieu crée. Ce qui est attribué à l'homme est l'**engendrement** (*īqāʿ*), qui n'est pas un existant.",
          ],
        },
        {
          b: "p",
          t: "Il faut ensuite rattacher le temporel (*ḥādith*) à l'éternel (*qadīm*) : comment l'acte qui naît dans le temps vient-il de la volonté éternelle de Dieu ? Ṭāshköprīzāde décrit trois approches des « maîtres sunnites » : celle des anciens, celle de certains tardifs, et une troisième qu'il dit être « la plus droite » (*al-ṭarīq al-aqwam*) : tous les actes d'origine remontent à la volonté divine éternelle, dont il analyse le **rapport** (*taʿalluq*) à l'événement, son sens et son statut ontologique. Ce rapport spécifie l'événement sans que cela suppose un changement en Dieu (voir « Création du monde : ḥudūth et qidam » pour la discussion générale du passage de l'éternel au temporel).",
        },
        {
          b: "def",
          titre: "le pouvoir selon les māturīdites (bi-majmūʿ al-qudratayn)",
          t: [
            "Pour les māturīdites, selon Ṭāshköprīzāde, le pouvoir humain est **créé par Dieu**, sa relation à l'acte et à la non-action est égale (il est apte aux contraires), et l'**orientation** (*ṣarf*) de ce pouvoir vers l'un des deux est l'acte de l'homme lui-même. L'acte se réalise par « l'opération conjointe des deux pouvoirs » (*bi-majmūʿ al-qudratayn*).",
            "L'homme n'a pas deux pouvoirs : « les deux pouvoirs » sont celui de Dieu, qui crée l'acte, et celui de l'homme, qui l'oriente.",
          ],
        },
        {
          b: "p",
          t: "Voici la formule de synthèse du traité (*Risāla*, p. 72), reconstruite en prémisses et en conclusion.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'acte-résultat est un existant, et il dépend de plusieurs existants : Dieu, le serviteur, son pouvoir et sa volonté.",
            "Il dépend aussi d'un non-existant qui survient : l'engendrement lui-même (*nafs al-īqāʿ*).",
            "En tant qu'il dépend des existants, on le dit **créé** par Celui qui a fait exister ces existants : Dieu.",
            "En tant qu'il dépend du non-existant qui survient, on le dit **acquis** (*kasb*).",
            "Donc la qualification morale de l'acte (obéissance ou désobéissance, droit à la récompense ou à la peine) repose sur l'acquisition, non sur la création.",
          ],
        },
        {
          b: "p",
          t: "L'intérêt est clair : cela justifie que l'homme soit tenu pour responsable bien que Dieu crée l'acte. La conclusion de la section est une formule à retenir : la vérité est une position intermédiaire entre le *jabr* et le *qadar*. Dieu est agent par un **choix universel**, qui crée le cadre ; le serviteur est choisissant par un **choix particulier**, qui détermine l'acte. Ici *qadar* est pris au sens de la thèse qadarite (autonomie de l'homme), et non de la prédestination. Sur l'imputation morale, voir « Obligation et pouvoir ; rétribution » (domaine « Morale et métaéthique »).",
        },
        {
          b: "p",
          t: "Dans la dernière section, « Sur l'enquête approfondie sur le sens du décret (*qaḍāʾ*) et de la détermination (*qadar*) » (p. 77-96 de l'édition de Gül), Ṭāshköprīzāde mêle kalām et philosophie et récuse la contrainte par **trois voies** : celle des soufis, celle des ashʿarites, celle des māturīdites. Il conclut qu'aucun savant n'a affirmé la contrainte pure : les soufis attribuent les actes à la disposition innée (*istiʿdād fiṭrī*) du serviteur, même sans pouvoir effectif ; les ashʿarites, au serviteur avec un pouvoir qui accompagne l'acte ; les māturīdites, au serviteur avec un pouvoir qui donne la préférence (*tarjīḥ*). Ce n'est donc ni contrainte, ni coercition (*Risāla*, p. 87).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Soufis", t: "L'acte est dû à la disposition innée de l'être (*istiʿdād*), liée à ce que sont les choses fixes ; la voie des entités immuables en dérive (section 7)." },
            { titre: "Ashʿarites", t: "Le serviteur a un pouvoir qui accompagne l'acte, sans efficacité propre : concomitance." },
            { titre: "Māturīdites", t: "Le serviteur a un pouvoir qui donne la préférence (*tarjīḥ*) à l'une des deux alternatives : orientation." },
          ],
        },
        {
          b: "p",
          t: "Le traité s'achève sur un addendum : « Sur la résolution des objections des jabrites et des qadarites contre la doctrine du peuple de la vérité ». Il y emploie des prémisses classiques du kalām : la science dépend du connu ; l'impossible par soi diffère de l'impossible par un autre (section 6) ; et le choix du serviteur est une **cause habituelle** (*sabab ʿādī*) de la création de l'acte par Dieu aussitôt après. Cette dernière notion est neuve ici : le choix humain n'est pas la cause efficiente de l'acte, mais l'occasion que Dieu a coutume de suivre en créant l'acte ; ce n'est pas une causalité qui nécessite, mais un enchaînement coutumier. Le rapport de cause à effet est pour les ashʿarites une habitude (*ʿāda*) que Dieu peut suspendre, ce que les miracles montrent, alors que les philosophes y voient une nécessité. L'exemple de Bahāʾ al-Dīn Zāde (le feu qui brûle) est de cette famille ; voir « Causalité naturelle et divine, occasionnalisme ».",
        },
        { b: "h", t: "Abū l-Suʿūd : une fatwa sur le décret" },
        {
          b: "p",
          t: "La fatwa du cheikh al-islam Abū l-Suʿūd répond à une longue question ; la question et la réponse sont rédigées en turc ottoman. Elle s'ouvre sur un énoncé juridique sévère : celui qui adhère à la contrainte absolue et s'en sert pour justifier des péchés est un hérétique (*zindīq*), passible de la peine capitale ; une telle personne a une croyance corrompue et doit être appelée à se repentir (voir section 5). La question soutient que le péché est **nécessaire** et non choisi, pour trois raisons.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. La science éternelle", t: "Dieu sait de toute éternité l'acte, et sa science ne peut pas ne pas correspondre à la réalité ; donc l'acte est nécessaire. Le questionneur y joint l'argument de Rāzī : la science antérieure de Dieu des actes humains entraînerait des obligations au-delà de la capacité (*taklīf mā lā yuṭāq*)." },
            { titre: "2. Le motif", t: "L'acte suit la volonté, et la volonté suit un motif (*dāʿī*) qui surgit dans le cœur. Si le motif est créé, l'acte est nécessaire ; sinon, impossible. Le serviteur n'a aucun choix de la création du motif, donc il n'a pas non plus de choix réel de l'acte. Le questionneur cite encore Rāzī." },
            { titre: "3. Le hadith d'Adam et Moïse", t: "Moïse reproche à Adam de les avoir fait sortir du paradis ; Adam invoque ce que Dieu avait décrété avant sa création, et l'emporte." },
          ],
        },
        {
          b: "histoire",
          titre: "Le hadith d'Adam et Moïse",
          t: [
            "Le hadith est rapporté par al-Bukhārī (notamment n° 6614, au livre du *qadar*) et par Muslim (n° 2652). Résumé, sans citation de la lettre : Adam et Moïse discutent auprès de leur Seigneur. Moïse dit à Adam que Dieu l'a créé de sa main, lui a insufflé de son esprit, a fait prosterner devant lui les anges, l'a installé au paradis, et qu'à cause de sa faute il a fait sortir les hommes sur terre. Adam répond à Moïse, que Dieu a choisi pour sa parole et à qui il a donné les Tables : trouves-tu dans la Torah que ceci était écrit avant ma création, et me blâmes-tu pour une chose que Dieu avait décrétée ? Le Prophète conclut qu'Adam l'emporta sur Moïse.",
            "Le verset concerné est « وَعَصَىٰٓ ءَادَمُ رَبَّهُۥ فَغَوَىٰ » (Coran 20:121). Traduction : « Adam désobéit à son Seigneur et s'égara. » Le verset suivant ajoute : « ثُمَّ ٱجْتَبَٰهُ رَبُّهُۥ فَتَابَ عَلَيْهِ وَهَدَىٰ » (Coran 20:122), c'est-à-dire : « Puis son Seigneur l'élut, accepta son repentir et le guida. »",
          ],
        },
        {
          b: "p",
          t: "La réponse d'Abū l-Suʿūd (fol. 12b-13b) repose sur trois points. **(1) La science suit le connu** : elle correspond à ce que l'acte sera, elle ne le cause pas (section 6). **(2) Le motif de l'acte est attribué à Dieu en tant que création, et au serviteur en tant qu'acquisition** : le serviteur y contribue donc, et la prémisse selon laquelle il n'aurait aucune part à la création du motif est rejetée. **(3) L'invocation du décret par Adam n'est pas un aveu de contrainte** : ce qui avait été décrété, c'était l'acte *comme acte choisi* par Adam, non comme acte imposé, et rattaché à de nombreuses sagesses divines que Moïse connaissait. Moïse n'avait donc aucun motif de le blâmer ; le reproche portait sur une faute dont Adam s'était déjà repenti (Coran 20:122). Adam n'excuse pas son péché : il rappelle que la sagesse divine dispose des conséquences.",
        },
        {
          b: "def",
          titre: "choix partiel (al-ikhtiyār al-juzʾī)",
          t: [
            "Dans son commentaire coranique, Abū l-Suʿūd explique que c'est l'homme qui **dirige** (*ṣarf*) son pouvoir et son choix vers l'acquisition de ses actes. Ceux que Dieu veut guider sont ceux qui dirigent leurs aspirations vers la vérité ; ceux qu'il veut égarer sont ceux qui dirigent leur choix vers l'opposé. Le terme technique est le **choix partiel** ou particulier (*al-ikhtiyār al-juzʾī*), mot māturīdite proche de la préférence (*tarjīḥ*).",
            "Le malheur éternel que mérite un incroyant ne résulte pas de la seule contrainte, mais de ce qu'il se détourne obstinément de la vérité. Les égarés ne sont pas contraints : ils persistent (*Irshād*, t. 2, p. 258 ; t. 3, p. 197 et 295 ; t. 5, p. 112).",
          ],
        },
        {
          b: "retenir",
          t: [
            "Cinq auteurs du Xe siècle (Ibn Kemāl, Bahāʾ al-Dīn Zāde, Bālī Efendi, Ṭāshköprīzāde, Abū l-Suʿūd) écrivent des traités autonomes ; ils affirment le choix et rejettent la contrainte pure et intermédiaire.",
            "Deux méthodes : kalām (Ibn Kemāl, Ṭāshköprīzāde, Abū l-Suʿūd) et philosophico-soufie (Bahāʾ al-Dīn Zāde, Bālī Efendi).",
            "Ṭāshköprīzāde distingue l'acte-processus (concept) et l'acte-résultat (existant) ; l'acte-résultat est créé par Dieu, l'engendrement est acquis par l'homme ; Dieu est agent par choix universel, l'homme par choix particulier.",
            "Abū l-Suʿūd : le motif est créé et acquis ; Adam ne s'excuse pas, il rappelle que ce que Dieu a décrété est l'acte choisi ; le choix partiel est le fait de diriger son pouvoir.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "trois-facteurs",
      titre: "Pourquoi le choix ? Trois facteurs",
      blocs: [
        {
          b: "p",
          t: "L'énigme posée par l'étude d'al-Bakrī se met en quatre énoncés. **(1)** L'ashʿarisme tardif, dominant dans la formation de ces savants, incline vers la contrainte intermédiaire. **(2)** La philosophie péripatéticienne et le soufisme philosophique d'Ibn ʿArabī passent souvent pour déterministes. **(3)** Pourtant Ibn Kemāl, Ṭāshköprīzāde et Abū l-Suʿūd défendent la responsabilité humaine par le kalām. **(4)** Bahāʾ al-Dīn Zāde et Bālī Efendi y parviennent par des cadres métaphysiques et philosophico-soufis. D'où la conclusion que le kalām ottoman est une tradition vivante et indépendante, non un épilogue du kalām classique. L'étude explique ce choix par **trois facteurs**.",
        },
        { b: "h", t: "Premier facteur : le Sharḥ al-ʿAqāʾid de Taftāzānī et ses glossateurs" },
        {
          b: "p",
          t: "Le texte le plus important de la formation ottomane est le *Sharḥ al-ʿAqāʾid* d'al-Saʿd al-Taftāzānī (m. 792/1390). Il y affirme explicitement le choix humain et le défend en répondant aux objections. Sa formule clé définit le *kasb* comme une action du cœur.",
        },
        {
          b: "def",
          titre: "kasb et khalq chez Taftāzānī",
          t: [
            "Pour Taftāzānī (*Sharḥ al-ʿAqāʾid*, p. 87-88), l'**orientation** (*ṣarf*) par le serviteur de son pouvoir et de sa volonté vers l'acte est l'**acquisition** (*kasb*) ; le fait que Dieu fasse ensuite exister l'acte est la **création** (*khalq*). Le même objet relève donc de deux pouvoirs, mais sous deux aspects : sous l'aspect de la mise en existence (*ījād*) pour Dieu, sous l'aspect de l'acquisition pour le serviteur.",
            "Taftāzānī avoue ne pouvoir rien dire de plus précis pour décrire cet acte créé par Dieu et pourtant doté, pour le serviteur, de pouvoir et de choix. Cet aveu d'une limite fait partie de la doctrine : le *kasb* nomme un rapport qu'on décrit sans le réduire à autre chose.",
          ],
        },
        {
          b: "p",
          t: "Face à l'objection de la science divine, Taftāzānī dit que « la nécessité en vertu du choix ne nie pas le choix » (*Sharḥ al-ʿAqāʾid*, p. 86) : elle l'affirme et l'accomplit. Raisonnement : savoir que Zayd choisira *p* rend son choix de *p* nécessaire, mais cette nécessité est **en vertu du choix**, non indépendante de lui ; elle est la conséquence de sa liberté, non sa négation. La structure est celle d'Ibn Kemāl (la nécessité par un autre) à une nuance près : ici la nécessité est elle-même fondée sur la liberté. Voir la section 6 pour le détail logique, et « Les arguments modaux » (logique « Logique modale ») pour la distinction de la nécessité de la conséquence et de celle du conséquent.",
        },
        {
          b: "p",
          t: "Les glossateurs ottomans du *Sharḥ al-ʿAqāʾid*, au Xe siècle et un peu avant, ont explicitement renforcé cette position. Le premier, al-Khayālī (milieu du XVe siècle), a exercé une influence considérable dans les madrasas. Sa glose (*Ḥāshiya*, p. 392) contient l'argument suivant.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dire que le choix n'appartient pas au serviteur parce qu'il ne fait rien exister, et que cela revient donc à Dieu, c'est la doctrine d'al-Ashʿarī : une forme de contrainte modérée.",
            "Les disciples du « Maître » (al-Isfarāyīnī) disent que le choix, compris comme volonté, est un attribut apte à se rapporter également aux deux contraires, sans motif déterminant ni préférence.",
            "Que le choix vienne de Dieu n'implique pas la contrainte : l'émission de Sa volonté par nécessité à partir de Son essence n'infirme pas, selon le consensus, qu'Il est un agent volontaire (*fāʿil mukhtār*).",
            "Donc l'homme reste libre, même si son choix est créé par Dieu.",
          ],
        },
        {
          b: "p",
          t: "L'analogie de la prémisse 3 mérite attention : la volonté de Dieu procède nécessairement de son essence et Dieu est pourtant libre ; une origine nécessaire n'ôte donc pas la liberté. On y reconnaît une réponse à Rāzī : c'est la position qui, contre l'argument du motif, nie qu'un motif nécessitant soit exigé pour que la volonté s'exerce. Reste la question de savoir si l'analogie tient (Dieu n'est pas créé, l'homme l'est).",
        },
        {
          b: "p",
          t: "Dans un autre ouvrage (son commentaire du poème sur les différends entre écoles, *Sharḥ al-Qaṣīda al-Nūniyya*, p. 237-238), al-Khayālī donne deux définitions du *kasb*. Pour al-Ashʿarī, c'est la **conjonction** (*muqārana*) du pouvoir du serviteur avec ses actes volontaires, sans rôle dans leur création. Pour d'autres, c'est l'**orientation** (*ṣarf*) du pouvoir et de la volonté vers l'objet visé. Seule la seconde exige une action du serviteur.",
        },
        {
          b: "rem",
          titre: "Une échappatoire controversée : le ḥāl",
          t: [
            "Une objection vise la formule de Taftāzānī : si l'orientation du pouvoir est un existant, Dieu la crée, puisqu'il crée tout existant, et l'on retombe dans la contrainte. Ramaḍān Efendi (m. 979/1571) répond que cette orientation est l'intention du cœur, qui appartient à la catégorie des choses « ni existantes ni non existantes ». Il applique ainsi la théorie du **ḥāl** (mode ou état intermédiaire entre l'être et le non-être), attribuée à Abū Hāshim al-Jubbāʾī et reprise par al-Bāqillānī et al-Juwaynī dans l'ashʿarisme ancien.",
            "L'échappatoire est controversée, car la logique classique n'admet pas de tiers entre exister et ne pas exister (principe du tiers exclu). Elle ne tient que si l'on accepte une catégorie ontologique que la plupart des ashʿarites refusent. Les logiques qui admettent plus de deux valeurs de vérité sont présentées dans la logique « Logiques multivaluées », mais elles portent sur la vérité des énoncés, non sur le statut d'existence des choses.",
          ],
        },
        { b: "h", t: "Deuxième facteur : les textes d'uṣūl al-fiqh" },
        {
          b: "p",
          t: "Le second facteur est un texte du droit : *al-Tanqīḥ* de Ṣadr al-Sharīʿa al-Maḥbūbī (m. 747/1346) consacre à la question quatre **introductions** (*muqaddimāt*). Le lien entre fiqh et kalām est direct : la théorie de l'obligation (*taklīf*) exige de trancher la question de la capacité (*qudra*). Des glossateurs ottomans de la seconde moitié du IXe siècle, qui écrivaient souvent sur l'ordre ou à l'intention du sultan Meḥmed le Conquérant (855-886/1451-1481), se sont penchés sur ce passage.",
        },
        {
          b: "cartes",
          items: [
            { titre: "En faveur de Ṣadr al-Sharīʿa (position māturīdite)", t: "Muḥammad b. ʿAlī al-Samsūnīzāde (m. 891/1486), dans sa *Taʿlīqa* et sa *Ḥāshiya ṣughrā*, qui dit « nos compagnons, les māturīdites » ; Ḥājjī Ḥasan Zāde (m. 911/1505), qui s'identifie de même aux māturīdites." },
            { titre: "Une voie médiane", t: "Muṣliḥ al-Dīn al-Kastallī (m. 901/1495, deux gloses) tient que la position correcte est une voie entre la contrainte et l'affirmation qadarite d'une causalité humaine indépendante." },
            { titre: "Contre", t: "Khaṭībzāde (m. 901/1495) s'y oppose en plusieurs lieux. Il cite al-Samarqandī (*Sharḥ al-Ṣaḥāʾif*), qu'il rejette en disant que « cela ne guérit pas le mal ni n'étanche la soif », et conclut que la doctrine victorieuse est l'ashʿarite. Son texte contient pourtant d'importants passages qui soutiennent la position de Ṣadr al-Sharīʿa." },
          ],
        },
        {
          b: "p",
          t: "Que ces glossateurs aient soutenu Ṣadr al-Sharīʿa ou l'aient critiqué, leurs raffinements ont précisé les points de litige, affiné les arguments, les objections et les réponses : ils ont donné aux savants du Xe siècle une base solide pour bâtir leurs propres positions. Pour la place du *taklīf* dans les statuts de la loi, voir « Obligation et pouvoir ; rétribution » (domaine « Morale et métaéthique »).",
        },
        { b: "h", t: "Troisième facteur : le facteur social" },
        {
          b: "p",
          t: "L'hypothèse, présentée avec prudence (« il n'est pas improbable »), est que certains groupes ont invoqué le déterminisme pour justifier leurs péchés puis annuler les obligations religieuses. Une telle attitude découle du *jabr* absolu, non du modéré : mais rejeter la contrainte sous toutes ses formes serait plus efficace pour la contrer et plus décisif pour prévenir son abus. L'étude relève plusieurs indices.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'ouverture de la fatwa d'Abū l-Suʿūd", t: "Elle commence par juger le partisan du *jabr* absolu qui l'invoque pour justifier ses péchés (voir section 4) : cela suppose que la question circulait et qu'une enquête formelle devait être adressée au mufti en chef." },
            { titre: "La poésie", t: "Ibn Kemāl cite et critique des quatrains persans d'ʿUmar al-Khayyām (m. vers 1131 ; l'étude donne 515/1121, date que les sources usuelles contredisent), des vers de Jalāl al-Dīn al-Rūmī (m. 672/1273) et de Ḥāfiẓ al-Shīrāzī (m. 792/1390), qui affirment l'inévitabilité du péché ou le déterminisme. Bahāʾ al-Dīn Zāde rejette aussi ceux d'al-Khayyām. La question circulait donc hors des cercles de spécialistes." },
            { titre: "Les commandes du sultan", t: "Les gloses sur les *Quatre introductions* sont souvent composées sur ordre du sultan ou lui sont dédiées." },
            { titre: "Le jabr, « abîme »", t: "Dans *al-Maʿālim fī l-kalām*, Ṭāshköprīzāde ajoute, aux quatre pages réservées à la question, une conclusion qui qualifie le *jabr* d'abîme qui mine les fondements mêmes de la Loi, dont toute la structure repose sur la responsabilité (*taklīf*)." },
          ],
        },
        {
          b: "p",
          t: "L'argument de Ṭāshköprīzāde a la forme d'un *modus tollens* et se reconstruit ainsi. Soit *p* : la Loi est valide, *q* : la responsabilité est réelle, *r* : le *jabr* est vrai.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "r → ¬q"],
          conclusion: "r → ¬p",
          legende: "$p$ : la Loi tient. $q$ : la responsabilité est réelle. $r$ : le *jabr* est vrai. La Loi suppose la responsabilité, et le *jabr* la supprime ; donc si le *jabr* est vrai, la Loi ne tient pas. L'argument est valide : il ne dit pas que le *jabr* est faux, mais que le tenir pour vrai a un coût que le théologien refuse de payer.",
        },
        {
          b: "p",
          t: "On peut refuser la deuxième prémisse : c'est ce que fait un compatibiliste, pour qui un déterminisme du choix laisse la responsabilité entière (section 8). On peut aussi contester la première, en rappelant que le verset 6:148 cite les polythéistes qui s'excusent ainsi : « سَيَقُولُ ٱلَّذِينَ أَشْرَكُوا۟ لَوْ شَآءَ ٱللَّهُ مَآ أَشْرَكْنَا » (Coran 6:148, début). Traduction : « Ceux qui ont associé diront : Si Dieu l'avait voulu, nous n'aurions pas associé, ni nos pères. » Le Coran y voit un prétexte, que le reste du verset réfute en demandant quelle science ils en ont.",
        },
        { b: "h", t: "Expliquer, justifier, départager" },
        {
          b: "p",
          t: "Ces trois facteurs sont des **explications** : elles disent ce qui a pu conduire les savants à leur position. Elles ne sont pas des **justifications** : un fait social n'établit pas la vérité d'une thèse théologique. Al-Bakrī le précise : la méthode peut convenir aux questions de droit appliqué (*furūʿ*), où le bien-être des hommes guide les décisions ; les questions théologiques portent sur des réalités telles qu'elles sont. Mais, quand plusieurs opinions rivalisent, on peut préférer celle dont les conséquences sociales s'accordent avec les textes révélés qui affirment la responsabilité, le *taklīf*, la récompense et le châtiment.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Expliquer", t: "Dire d'où vient une position (textes enseignés, climat, intérêts). C'est une enquête d'histoire." },
            { titre: "Justifier", t: "Dire pourquoi elle est vraie (arguments rationnels et scripturaires). Les facteurs sociaux n'y suffisent pas." },
            { titre: "Départager (*tarjīḥ*)", t: "Choisir entre doctrines concurrentes quand la question est en partie transmise : on peut alors tenir compte de la cohérence des conséquences avec les textes." },
          ],
        },
        {
          b: "rem",
          titre: "Une question mixte (ʿaqlī-naqlī)",
          t: "Selon al-Bakrī, la question du *jabr* et de l'*ikhtiyār* n'est pas purement rationnelle, où seules des considérations métaphysiques sur Dieu et sur l'homme décideraient. Elle est **en partie rationnelle** (le rôle exclusif de Dieu dans la création) et **en partie transmise** (*naqlī*) : elle dépend de ce que la révélation rapporte des modèles que Dieu a établis dans le monde et de la nature de la responsabilité. C'est ce qui rend la préférence fondée sur les conséquences recevable. Sur le statut du rapport transmis, voir « Témoignage, miracle et preuves de la prophétie en islam » (domaine « Théorie de la connaissance »).",
        },
        { b: "h", t: "La conclusion de l'étude" },
        {
          b: "cartes",
          items: [
            { titre: "1. La position dominante", t: "Affirmer le choix et la responsabilité ; rejeter le *jabr* absolu (jabrites) comme le modéré (ashʿarites tardifs)." },
            { titre: "2. Deux méthodes", t: "Le kalām (Ibn Kemāl, Ṭāshköprīzāde, Abū l-Suʿūd) et la voie philosophico-soufie (Bahāʾ al-Dīn Zāde, Bālī Efendi)." },
            { titre: "3. Trois facteurs", t: "Les textes doctrinaux enseignés, les textes d'uṣūl al-fiqh, le facteur social." },
            { titre: "4. Une incertitude assumée", t: "Le renouveau māturīdite est-il l'une des causes de l'affirmation du choix ? L'affirmation du choix est-elle l'une des causes du renouveau ? Ou les deux ont-ils des causes indépendantes qui se sont rencontrées au Xe siècle ? L'étude déclare ne pas pouvoir trancher sans une enquête distincte ; elle relève seulement leur convergence." },
            { titre: "5. Une indépendance", t: "Le kalām ottoman a une indépendance intellectuelle : il ne reproduit pas ses sources, il en diverge par moments, et il admet plusieurs approches dans une même question." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Premier facteur : le *Sharḥ al-ʿAqāʾid* de Taftāzānī (kasb comme orientation, nécessité en vertu du choix) et ses gloses (al-Khayālī, al-Kastallī).",
            "Deuxième facteur : les *Quatre introductions* de Ṣadr al-Sharīʿa et leurs glossateurs, qui précisent les points de litige.",
            "Troisième facteur : le fatalisme comme excuse du péché ; le *jabr* « mine les fondements de la Loi » ; mais un fait social explique, il ne prouve pas.",
            "L'étude reste prudente : elle n'affirme pas lequel du renouveau māturīdite et du choix humain est cause de l'autre.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "science-divine",
      titre: "La science divine",
      blocs: [
        {
          b: "p",
          t: "C'est la science de Dieu, plus que sa puissance, qui donne au problème sa forme la plus aiguë. Un homme choisit d'aller à gauche ; Dieu savait de toute éternité qu'il irait à gauche ; la science de Dieu ne peut pas être ignorance ; donc il ne peut pas aller à droite. Ce paradoxe est l'objection à laquelle répondent, chacun à sa manière, les théologiens ottomans. Le fatalisme logique en général (Aristote, la bataille navale) et sa forme théologique (Boèce) sont expliqués dans « Les arguments modaux » (logique « Logique modale ») ; on suit ici le vocabulaire et les réponses des auteurs ottomans.",
        },
        { b: "h", t: "L'objection : la prescience" },
        {
          b: "p",
          t: "Ibn Kemāl l'énonce comme la source du problème du *jabr*. Dieu sait de toute éternité tous les actes ; ce que Dieu sait devoir se produire doit se produire, sinon sa science serait ignorance, ce qui est impossible ; donc l'homme n'a qu'un seul choix possible, celui que Dieu connaît. Voici la structure, avec *q* : « Dieu sait de toute éternité que Zayd ne croira pas » et *p* : « Zayd ne croira pas ».",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La science de Dieu ne se trompe pas : si Dieu sait que *p*, alors *p*. (Si *q*, alors *p*.)",
            "Dieu sait que *p* : *q* est vrai.",
            "Donc *p* : Zayd ne croira pas.",
            "Or ce que Dieu sait est éternel et immuable : *q* ne peut pas être autrement. (*q* est nécessaire.)",
            "Donc *p* est nécessaire : Zayd ne peut pas croire, et il n'est pas libre.",
          ],
        },
        {
          b: "argument",
          l: "modale",
          premisses: ["□(q → p)", "□q"],
          conclusion: "□p",
          legende: "L'argument du fataliste, sous sa forme valide. $q$ : « Dieu sait que Zayd ne croira pas ». $p$ : « Zayd ne croira pas ». La nécessité de la conséquence (la science ne se trompe pas) ne suffit pas : il faut en plus que $q$ soit nécessaire, c'est-à-dire que la science soit nécessaire *en elle-même*. C'est cette seconde prémisse que les Ottomans contestent.",
        },
        {
          b: "p",
          t: "Si l'on garde seulement la première prémisse et que *q* est simplement vrai (non nécessaire), on obtient *p* mais non *□p* : c'est la faute classique de passer de la nécessité de la conséquence à celle du conséquent. Les théologiens y répondent en niant que la science divine soit nécessaire *par soi* de la manière que suppose l'objection.",
        },
        { b: "h", t: "Le vocabulaire des modalités : par soi, par un autre" },
        {
          b: "cartes",
          items: [
            { titre: "Possible par soi (*mumkin li-dhātihi*)", t: "Une chose dont l'essence n'exige ni l'existence ni la non-existence : elle pourrait être ou n'être pas, considérée en elle-même." },
            { titre: "Nécessaire par un autre (*wājib bi-l-ghayr*)", t: "Une chose qui, possible en elle-même, devient nécessaire parce qu'une autre chose (une cause, une condition, la science de Dieu) la rend telle." },
            { titre: "Impossible par un autre (*mumtaniʿ bi-l-ghayr*)", t: "Une chose possible en elle-même mais qui ne peut pas arriver, vu une autre chose : par exemple, la foi d'un homme dont Dieu sait qu'il ne croira pas." },
            { titre: "Nécessaire ou impossible par soi", t: "Ce dont l'essence même exige l'existence (Dieu) ou la non-existence (un cercle carré). La nécessité par soi ne peut être transmise par un autre." },
          ],
        },
        {
          b: "p",
          t: "Pour l'étude générale de ces modalités et de l'Être nécessaire, voir « Nécessaire, possible, cause et Dieu comme Être nécessaire » (domaine « Métaphysique »). Ce qui compte ici : **être nécessaire par un autre n'empêche pas d'être possible par soi**.",
        },
        { b: "h", t: "La réponse d'Ibn Kemāl" },
        {
          b: "p",
          t: "Ibn Kemāl répond que tout ce que Dieu a spécifié par sa volonté et produit par sa puissance, conformément à sa science éternelle, arrive inévitablement ; l'action alternative est **impossible à se produire**, mais non impossible en soi : elle reste possible par soi. Dans ses termes, « il est impossible que se produise ce que Dieu sait qui ne se produira pas », sans que cela signifie que cela ne puisse pas se produire du tout. Reconstitution :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dieu sait que Zayd ne croira pas.",
            "Si Zayd croyait, la science de Dieu serait une ignorance.",
            "Or cela est impossible.",
            "Donc la foi de Zayd est impossible.",
            "Mais cette impossibilité est **par un autre** (par la science), non par soi : en elle-même, la foi de Zayd demeure possible.",
          ],
        },
        {
          b: "p",
          t: "Le point précis est que la foi est possible en elle-même, alors que la foi *jointe à* cette science est impossible : ces deux énoncés ne se contredisent pas, de même que « Zayd pourrait rester debout » et « Zayd ne peut pas être à la fois assis et debout ». On le vérifiera dans les exercices avec une structure de mondes possibles.",
        },
        {
          b: "def",
          titre: "implication de l'impossible et cause de l'impossibilité",
          t: [
            "Ibn Kemāl pose un principe de logique : ce qui conduit à une impossibilité est lui-même impossible, mais il n'en est pas pour autant la **cause** de cette impossibilité. Il distingue le **concomitant** (*lāzim*, ce qui s'ensuit) et ce dont il découle (*malzūm*), et le **signe** (*dalīl*) qui indique.",
            "Exemple : si Abū Jahl croyait, la science de Dieu se transformerait en ignorance, ce qui est impossible ; donc la foi d'Abū Jahl est impossible. Mais la source de cette impossibilité n'est pas la transformation de la science en ignorance : cette transformation n'en est que la conséquence, l'indice. La vraie source est l'absence réelle de choix, chez Abū Jahl, de croire. La science éternelle la *révèle*, car elle se conforme à son objet.",
          ],
        },
        {
          b: "p",
          t: "Le principe rappelle la distinction scolastique entre la raison d'être (*ratio essendi*) et la raison de connaître (*ratio cognoscendi*). La science de Dieu est ici *ratio cognoscendi* de l'acte, non sa *ratio essendi* : elle le fait connaître sans le faire être. Ibn Kemāl le résume ainsi : ce que Dieu sait éternellement ne se produira pas ; mais que ce soit à cause de sa science et de son décret n'est pas établi. La corrélation n'est pas une causalité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "« La science suit le connu » (*al-ʿilm tābiʿ li-l-maʿlūm*)", t: "La science divine épouse son objet : elle est conforme à ce que l'acte sera, elle ne le fait pas être." },
            { titre: "« La détermination suit le déterminé » (*al-taʿyīn tābiʿ li-l-muʿayyan*)", t: "De même pour la détermination dans la science : elle suit ce qui est déterminé." },
            { titre: "« Ce qui est postérieur n'influe pas sur ce qui est antérieur »", t: "Un événement futur n'a pas de pouvoir causal sur le passé : la science (antérieure) ne contraint donc pas l'acte (postérieur)." },
          ],
        },
        {
          b: "p",
          t: "Voici la réfutation de l'objection du déterministe telle que l'énonce Ibn Kemāl : la science et le décret de Dieu ne sortent aucun des deux côtés d'un acte possible du domaine de la possibilité ni de celui de la capacité ; le serviteur n'est donc contraint ni dans les actes qu'il acquiert, ni dans ceux qu'il réalise. Il n'y a pas d'excuse à dire qu'un péché volontaire était « écrit dans la pré-éternité » : la culpabilité demeure. La suite est une règle d'imputation : la faute suit le choix, non la science qui le précède.",
        },
        { b: "h", t: "L'image du cheval, la direction d'ajustement" },
        {
          b: "p",
          t: "Pour illustrer que la science suit le connu, Ibn Kemāl prend l'**image d'un cheval gravée sur un mur** : elle a cette forme parce que le cheval est ainsi. Le connu est premier et la science seconde. Les philosophes contemporains parlent de **direction d'ajustement** : on distingue les états qui doivent s'ajuster au monde (une croyance, une perception : l'esprit épouse la chose) et ceux auxquels le monde doit s'ajuster (une intention, un plan : la chose épouse l'esprit). L'exemple d'Elizabeth Anscombe dans *Intention* (1957), la liste de courses qui dirige l'achat par opposition au relevé du détective qui note ce qu'on achète, en est devenu l'illustration. Ibn Kemāl donne à la science de Dieu la première direction : l'esprit divin se conforme à la chose.",
        },
        {
          b: "p",
          t: "Bahāʾ al-Dīn Zāde rejette cette réponse et lui oppose une autre image : la science de Dieu des choses n'est pas comme une image gravée d'après la forme extérieure d'un cheval, mais comme le **plan de l'architecte**, qui conçoit la forme d'un bâtiment et le dessine afin qu'il soit construit conformément à ce projet préalable. Ici la science est « pratique » : elle dirige ce qu'elle connaît, c'est la deuxième direction d'ajustement. L'image est ancrée dans la théorie des entités immuables, qui implique que le connu suit la science (voir plus bas).",
        },
        { b: "h", t: "Taftāzānī et al-Kastallī : la nécessité en vertu du choix" },
        {
          b: "p",
          t: "La réponse de Taftāzānī (section 5) ajoute une thèse : la nécessité n'annule pas le choix, car elle se fonde sur lui. Muṣliḥ al-Dīn al-Kastallī (m. 901/1495) précise le sens de l'implication. Si Dieu savait de toute éternité que le serviteur choisirait un acte particulier, ce choix et ses attributs se réaliseront nécessairement dans le futur. Car si l'un manquait, la science se rapporterait à leur non-existence, puisque la science suit le connu. L'inférence va donc de la science à l'existence de l'acte comme de l'effet à la cause (elle en est un **indice**), non l'inverse : la science n'est pas cause de l'acte. De plus, le rapport de la volonté n'est pas tiré du rapport de la science, mais l'inverse.",
        },
        {
          b: "rem",
          titre: "Deux manières de rendre le fatalisme inoffensif",
          t: "Ibn Kemāl retire à la science son efficacité : elle suit le connu et ne le produit pas. Taftāzānī lui laisse sa nécessité, mais la déclare fondée sur le choix, qui reste donc ce qui fait la différence. La première réponse rappelle l'asymétrie que décrit la logique « Vérifacteurs : ce qui rend vrai » (chapitre « Ce qui rend vrai ») : l'énoncé est vrai parce que la chose est, non l'inverse. La science de Dieu a, dans la lecture d'Ibn Kemāl, ce statut de l'énoncé vrai à l'égard de son objet.",
        },
        { b: "h", t: "La voie des entités immuables : Bahāʾ al-Dīn Zāde" },
        {
          b: "p",
          t: "La seconde méthode, philosophico-soufie, répond à l'objection de la prescience par une thèse sur les essences. Elle repose sur la théorie des **entités immuables** (*al-aʿyān al-thābita*), les essences des choses telles qu'elles sont dans la science éternelle de Dieu, non créées, avec leurs dispositions (*istiʿdādāt*). Cette théorie est présentée, avec sa tradition (Ibn ʿArabī, al-Qūnawī) et ses difficultés, dans « L'être, l'existence et l'essence » (domaine « Métaphysique ») ; on n'y revient pas. Le *nafs al-amr*, le plan de la réalité indépendamment de toute pensée, est expliqué dans « Le vrai et le réel dans la tradition islamique » (logique « Vérifacteurs : ce qui rend vrai »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Chapitre 1 : « Sur la vérification du plan de la réalité »", t: "Sens de *nafs al-amr* : l'état des choses et des jugements tel que, si un observateur les considérait, il les trouverait ainsi, même s'il n'y avait aucun observateur. Les essences (*māhiyyāt*) ne sont pas créées (*ghayr majʿūla*)." },
            { titre: "Chapitre 2 : « Sur l'élucidation de la science de Dieu »", t: "Le plan des entités immuables n'est rien d'autre que la science de Dieu des choses. Cette science et la détermination (*taqdīr*) sont causalement opératives dans l'existence des choses." },
            { titre: "Chapitre 3 : « Sur l'investigation du décret et de la prédestination »", t: "Le cœur du traité : la négation du *jabr*, sur la base de ce qui précède. L'éditeur donne les pages 20-60 pour l'ensemble." },
          ],
        },
        {
          b: "p",
          t: "**L'argument du chapitre 2.** La science précède nécessairement la volonté ; les deux sont éternellement *causatives* dans l'existence des choses créées telles qu'elles existent. Si le Réel n'agissait pas causalement par sa science et sa volonté, ce serait comme dire que le feu n'a aucun effet en brûlant : un départ complet des principes rationnels. Bahāʾ al-Dīn Zāde présente cela comme une réponse directe à Ibn Kemāl, pour qui la science précède sans être causale, et s'en étonne : comment la détermination ne serait-elle pas efficace en matière de foi et d'incroyance (*Risāla*, p. 42) ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "(A) Ibn Kemāl", t: "La science suit le connu et n'est pas causale. L'acte est ce qu'il est, la science le reflète." },
            { titre: "(B) Bahāʾ al-Dīn Zāde", t: "La science et la volonté sont causales, mais selon des essences non créées dont les dispositions sont fixes. La liberté vient de ce que Dieu veut ce que les essences disposent." },
          ],
        },
        {
          b: "p",
          t: "**L'argument du chapitre 3.** L'enchaînement est le suivant : (1) les essences sont fixes et non créées ; (2) Dieu les connaît telles qu'elles sont ; (3) Dieu veut selon ce qu'il connaît, c'est-à-dire selon les dispositions de chaque essence ; (4) parmi ces dispositions figure la volonté de l'homme ; donc **Dieu ne veut des actes de ses serviteurs que ce qu'ils veulent eux-mêmes**, et ne choisit que ce qu'ils choisissent (*Risāla*, p. 26). Tout ce que la sagesse exige et que le serviteur veut réaliser, Dieu le veut, et sa puissance le manifeste au moment approprié (*al-waqt al-lāʾiq*). D'où l'absence de contrainte : la volonté de Dieu suit celle de l'homme, non l'inverse.",
        },
        {
          b: "p",
          t: "L'objection est claire : cette volonté « suiveuse » fait dépendre la volonté de Dieu de celle de l'homme. Bahāʾ al-Dīn Zāde répond que cette dépendance est elle-même fondée dans les dispositions des essences. Il ajoute plusieurs précisions.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le moment convenable", t: "Les événements arrivent à des moments précis, et ce choix du moment suit les dispositions des essences : Dieu ne veut ni n'agit qu'en accord avec ce qu'exigent les dispositions contingentes, fondées sur des dispositions éternelles enracinées dans des quiddités éternelles non créées, sans nécessité ni obligation pesant sur lui, et capable d'agir autrement." },
            { titre: "Récepteur et agent", t: "*Qābil* (récepteur) est ce qui reçoit l'effet ; *fāʿil* (agent) est ce qui le produit. La simple disposition du récepteur ne nécessite pas l'effet ; le principe d'efficacité revient à l'agent. Dieu agit par choix car aucune coercition ne pèse sur lui. Cela s'oppose à l'émanation, où la cause nécessaire se répand selon la réceptivité." },
            { titre: "Science globale, science détaillée", t: "La science de Dieu, pour le monde et chacune de ses parties, réside dans la réalité de l'objet connu (sa quiddité éternelle non créée), où tout ce qui lui arrive est contenu de façon globale ; mais sa science de ces affaires s'actualise en suivant leur déroulement détaillé dans le temps. C'est une réponse à la question de savoir si Dieu change en connaissant le monde : voir « Création du monde : ḥudūth et qidam »." },
          ],
        },
        {
          b: "p",
          t: "Bahāʾ al-Dīn Zāde reprend aussi la réponse de la nécessité par un autre. Il présente l'objection jabrite : la science et la détermination éternelles de Dieu quant à la foi du croyant et à l'incroyance de l'incroyant nécessitent ces états avant l'existence des individus, puisqu'une science ne peut se muer en ignorance. Il répond que la nécessité et l'impossibilité en jeu sont **par un autre**, du point de vue de l'agent responsable, et qu'elles n'invalident pas la responsabilité : foi et incroyance restent possibles par soi, l'une devenant nécessaire, l'autre impossible, par autre chose. La **possibilité intrinsèque suffit à la validité de l'obligation** (*taklīf*). La structure est celle d'Ibn Kemāl : être nécessaire par un autre ne supprime pas la possibilité par soi, de sorte que « nécessaire extrinsèquement » ne contredit pas « possible intrinsèquement ».",
        },
        {
          b: "p",
          t: "Il reconnaît cependant une limite : « extérieurement, l'affaire du serviteur est un choix ; mais intérieurement, dans sa réalité profonde, elle n'est pas exempte de contrainte » (*Risāla*, p. 39). C'est un aveu de contrainte *intérieure*, par l'essence. L'étude d'al-Bakrī en tirera sa critique (section 7).",
        },
        {
          b: "rem",
          titre: "Une polémique sans noms",
          t: "Bahāʾ al-Dīn Zāde répond à Ibn Kemāl sans le nommer : « certains des savants vertueux », « certaines figures éminentes », « ce savant vertueux », « la déclaration de celui qui a dit », « la déclaration de l'orateur ». C'est un fait de style des traités ottomans : on cite sans nommer, et c'est au lecteur de reconnaître l'adversaire.",
        },
        { b: "h", t: "Bālī Efendi Ṣūfyawī" },
        {
          b: "p",
          t: "Le traité de Bālī Efendi (éd. Khadīja Arbakūsh, 2006) suit le même chemin : les entités immuables dans la science divine sont les essences ; les essences ne sont pas créées, ni leurs concomitants et dispositions ; elles sont connues de Dieu telles qu'elles sont, sans cause efficiente. La science divine **dévoile** (*kāshif*) leurs dispositions, et le jugement, la volonté et le décret en découlent. Chaîne : **savoir → juger → décréter → vouloir** (*ʿilm → ḥukm → qaḍāʾ → irāda*). Dieu ne sait que ce qui est dans la réalité du connu ; il ne juge que d'après les états des choses ; il ne décrète que ce qu'il a jugé ; il ne veut que ce qu'il a décrété (*Risāla*, éd. Arbakūsh, p. 69).",
        },
        {
          b: "p",
          t: "Il en tire que la science divine a une efficacité sur les actions humaines, puisque leur détermination en découle ; mais cette science suit la réalité connue, qui ne peut être que ce que son essence fixe est. Il l'écrit ainsi : Dieu n'a pas décrété pour eux ce qui n'était pas présent dans leurs entités fixes avant de les charger de l'exécuter ; il a décrété seulement ce qu'ils ont manifesté par leur propre « connaissance » de ce qu'ils sont. S'il y a contrainte, ils se contraignent eux-mêmes ; s'il y a injustice, ils se lèsent eux-mêmes (p. 70). La formule rappelle, sans la citer, la manière coranique : « وَمَا ظَلَمْنَٰهُمْ وَلَٰكِن ظَلَمُوٓا۟ أَنفُسَهُمْ » (Coran 11:101, début). Traduction : « Nous ne les avons pas lésés : ce sont eux qui se sont lésés eux-mêmes. » On trouve des tournures voisines en 16:118 et 43:76. Le cadre en est la damnation de peuples qui ont refusé la vérité ; le rapprochement reste une analogie de forme.",
        },
        {
          b: "p",
          t: "Bālī Efendi distingue enfin le jugement de la raison et la réalité objective (*nafs al-amr*). Selon la démonstration rationnelle, l'essence du possible est réceptive aux deux contraires ; mais, dans la réalité objective, une fois le possible fixé, il s'aligne sur l'un des deux. Le jugement qui se manifeste réellement révèle que le possible, dans son entité fixe, était disposé dans ce sens, l'autre devenant impossible. Chacun des deux contraires est donc rationnellement possible, ce qui suffit pour la validité de l'obligation morale ; mais l'agent obligé est, dans son entité fixe préexistante, disposé à un seul des deux contraires.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ibn Kemāl", t: "La foi d'Abū Jahl est impossible *par un autre* (la science de Dieu), possible par soi. L'impossibilité révèle l'absence de choix de croire ; la science ne la cause pas." },
            { titre: "Bahāʾ al-Dīn Zāde", t: "Nécessité-par-un-autre, du point de vue de l'agent : la possibilité intrinsèque suffit à valider l'obligation." },
            { titre: "Bālī Efendi", t: "La foi d'Abū Jahl est impossible dans son substrat, car elle s'oppose à ce qui est fixé en lui, l'incroyance, au moment de la fixation (*Risāla*, p. 71) ; elle est rationnellement possible, mais non dans la réalité objective." },
          ],
        },
        {
          b: "rem",
          titre: "Une remarque d'édition",
          t: "Al-Bakrī note que, dans l'édition imprimée du traité de Bālī Efendi, le mot « *taʿālā* » (Très-Haut) apparaît à tort après le pronom qui renvoie au serviteur : il faut le supprimer, car le contexte porte sur l'agent humain, Abū Jahl, et non sur Dieu. Il signale aussi que Ḥājjī Khalīfa (Kâtib Çelebi, m. 1067/1657), dans *Kashf al-ẓunūn* (t. 1, p. 883), observe que le traité de Bālī Efendi répond aux réponses d'Ibn Kemāl. Sur le cas voisin d'Abū Lahab (Coran, sourate 111) et la discussion de l'obligation de l'impossible, voir « Obligation et pouvoir ; rétribution ».",
        },
        {
          b: "retenir",
          t: [
            "L'objection de la prescience repose sur la nécessité de la science ; les Ottomans y répondent en distinguant impossible par soi et impossible par un autre.",
            "Ibn Kemāl : la science suit le connu, elle est *ratio cognoscendi*, non cause ; l'implication de l'impossible n'est pas sa cause.",
            "Bahāʾ al-Dīn Zāde et Bālī Efendi : la science est causale, mais conforme à des essences non créées avec leurs dispositions ; Dieu ne veut des serviteurs que ce qu'ils veulent.",
            "Images opposées : le cheval gravé (Ibn Kemāl, le connu précède) contre le plan de l'architecte (Bahāʾ al-Dīn Zāde, la science précède).",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "critiques-kawthari",
      titre: "Critiques de l'approche philosophico-soufie",
      blocs: [
        {
          b: "p",
          t: "La voie des entités immuables a été critiquée de deux côtés : par l'étude d'al-Bakrī, qui la juge insuffisante pour affirmer un choix pleinement réel, et, avant lui, par al-Kawtharī. Les deux critiques ont des points communs, mais pas la même portée.",
        },
        { b: "h", t: "La critique d'al-Bakrī : la contrainte déplacée" },
        {
          b: "p",
          t: "Cette approche **nie que l'homme soit contraint par Dieu**, mais non qu'il le soit par **sa propre essence fixe** (*māhiyya thābita*), en raison de ses dispositions préexistantes. Bahāʾ al-Dīn Zāde et Bālī Efendi le disent eux-mêmes : « s'il y a contrainte ici, ce sont eux qui se contraignent eux-mêmes ». L'étude en tire que cette approche n'affirme pas un choix pleinement réel et robuste. Voici l'argument critique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si l'essence fixe détermine la direction du choix, et si les essences ne sont pas créées, l'homme est contraint par lui-même.",
            "Un choix réel suppose l'indétermination avant l'acte, ou au moins un pouvoir de choisir autrement.",
            "Or cette approche n'accorde ni l'un ni l'autre : l'essence dispose l'agent à un seul des deux contraires.",
            "Donc elle conserve la contrainte intérieure : « extérieurement un choix, intérieurement une contrainte » (Bahāʾ al-Dīn Zāde, *Risāla*, p. 39).",
          ],
        },
        {
          b: "p",
          t: "Cette critique vise la prémisse 2, qui est précisément celle que le compatibilisme conteste : pour lui, être libre n'exige pas de pouvoir faire autrement, mais de faire ce qu'on veut, quelle que soit l'origine de cette volonté (section 8). On relève surtout que l'approche des entités immuables **déplace** la contrainte, d'un Dieu extérieur vers l'essence de l'agent, sans la supprimer : l'homme n'est plus contraint *par Dieu*, mais il reste *tel qu'il est*, sans l'avoir choisi. Pour la tradition qui voulait écarter le reproche d'injustice, ce déplacement a une portée : si Dieu ne crée pas l'incroyance de l'incroyant, elle ne peut pas lui être imputée.",
        },
        { b: "h", t: "La critique d'al-Kawtharī" },
        {
          b: "p",
          t: "Muḥammad Zāhid al-Kawtharī (m. 1371/1952), dans ses annotations au *Kitāb al-Lumʿa* d'al-Madhārī (*Taʿlīqāt*, p. 33), attaque cette voie par un dilemme sur le mot « incréé ». Expliquer la négation de la contrainte en disant que le bien et le mal découlent de dispositions intrinsèques des essences, dites incréées, revient, écrit-il, à fuir la chaleur brûlante pour chercher refuge dans le feu. Si « incréé » veut dire éternel, il y a une multiplicité d'éternels, ce qui atteint l'unicité divine. Si cela veut dire n'avoir d'autre existence que celle, intellectuelle, qu'elles ont dans la science de Dieu avant de recevoir l'existence extérieure, alors l'affirmation de « dispositions » n'a plus de sens, car rien d'existant ne les porte. Il ajoute que ce point, malgré sa clarté, peut échapper à ceux qui tentent de faire la synthèse du soufisme, du kalām et de la philosophie.",
        },
        {
          b: "p",
          t: "Le dilemme est présenté sous forme d'argument, avec la réplique possible des défenseurs, dans « L'être, l'existence et l'essence » (domaine « Métaphysique »). Le chapitre présent en retient le **rôle** : il porte sur les prémisses ontologiques de la voie des entités, non sur sa logique modale, qui reste valide si l'on accepte l'ontologie. Une critique de ce genre ne montre donc pas que Bahāʾ al-Dīn Zāde et Bālī Efendi se contredisent ; elle montre qu'ils paient leur solution d'un prix ontologique (un statut pour les essences avant l'existence) que l'ashʿarisme refuse.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce que cette voie apporte", t: "Elle défend la justice de Dieu (il ne crée pas l'incroyance de l'incroyant), la science de Dieu (conforme à ce que les choses sont) et la responsabilité (l'homme est tel que ses dispositions le font être). Elle se situe entre la thèse muʿtazilite et la contrainte." },
            { titre: "Ce qu'elle laisse ouvert", t: "Le statut ontologique des essences avant l'existence (éternelles ? seulement connues ?) ; la possibilité d'agir autrement, dont elle se passe ; l'accord avec le principe selon lequel Dieu crée toute chose (13:16)." },
            { titre: "Pourquoi Ibn Kemāl s'en distingue", t: "Il tient que la science suit le connu sans causalité, donc sans qu'il faille poser des essences dotées de dispositions. On peut dire que sa solution est plus économique sur le plan ontologique, mais elle laisse intact, pour la volonté, le problème du motif (voir « Âme et volonté dans la tradition islamique »)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Al-Bakrī : la voie des entités immuables nie la contrainte par Dieu, non la contrainte par l'essence ; « extérieurement choix, intérieurement contrainte ».",
            "Al-Kawtharī : dilemme sur « incréé » (multiplicité d'éternels, ou dispositions sans porteur) ; « fuir la chaleur pour le feu ».",
            "Les deux critiques ne touchent pas la logique de la voie, mais son ontologie et sa manière de déplacer la contrainte.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "libre-arbitre",
      titre: "Libre arbitre : les arguments",
      blocs: [
        {
          b: "p",
          t: "Les positions du kalām se retrouvent, avec un autre vocabulaire, dans la discussion contemporaine du libre arbitre. Cette section donne les repères de cette discussion, puis évalue, avec leurs points faibles, des arguments tirés du *Vocabulaire de métaphysique moderne* de Jean Alphonse (2004, ouvrage qui prolonge *Pour une métascience*). Sur la volonté comme faculté de l'âme (définition, motif, décision), voir « Âme et volonté dans la tradition islamique » ; sur l'argument du motif et sa logique, voir « La théorie de l'action humaine de Rāzī ».",
        },
        {
          b: "def",
          titre: "libre arbitre",
          t: "Une définition de travail : le **libre arbitre** est la capacité d'agir telle qu'on puisse être tenu moralement responsable de ses actes. Cette définition ne dit pas encore en quoi consiste la capacité (pouvoir faire autrement ? agir selon sa volonté ? être l'origine de ses motifs ?), ce qui est le point de désaccord. On la rapproche de l'*ikhtiyār*, du *jabr* et du *kasb* du kalām.",
        },
        { b: "h", t: "Trois familles de positions" },
        {
          b: "cartes",
          items: [
            { titre: "Le déterminisme dur", t: "Tout événement, y compris le choix, suit nécessairement de ce qui précède ; cela est incompatible avec le libre arbitre, qui n'existe donc pas. Spinoza et d'Holbach en sont les représentants classiques. Voisin du *jabr* pur, avec cette différence que la source de la détermination est la nature et non Dieu." },
            { titre: "Le compatibilisme", t: "Le déterminisme est compatible avec la liberté, qui consiste à agir selon sa volonté, sans contrainte extérieure, même si cette volonté est déterminée. Hume distingue la liberté de **spontanéité** (agir selon ses désirs) de la liberté d'**indifférence** (pouvoir indifféremment faire ou ne pas faire). C'est l'analogue de la contrainte intermédiaire et du compatibilisme ottoman." },
            { titre: "Le libertarisme", t: "Le libre arbitre existe et il est incompatible avec le déterminisme : l'agent est cause de son choix, qui n'est pas entièrement déterminé par ce qui précède. On le rapproche, avec réserve, de la thèse muʿtazilite d'un pouvoir efficace de l'homme et de la liberté d'indifférence d'al-Isfarāyīnī (section 5)." },
          ],
        },
        {
          b: "piege",
          titre: "Des rapprochements utiles mais approximatifs",
          t: "On ne peut pas transposer terme à terme. Aucun jabrite ne soutient le déterminisme dur de d'Holbach, qui parle de matière et de lois, non d'un Dieu qui crée les actes. Les ashʿarites tardifs ne sont pas des compatibilistes au sens de Hume, car la production de la volonté par Dieu ne se réduit pas à une causalité naturelle. Les muʿtazilites ne défendent pas non plus un libertarisme au sens moderne, puisqu'ils fondent le pouvoir de l'homme sur le don de Dieu. Le rapprochement sert à poser les questions, non à ranger les auteurs.",
        },
        { b: "h", t: "Le principe des possibilités alternatives et le cas de Frankfurt" },
        {
          b: "def",
          titre: "principe des possibilités alternatives",
          t: "Le **principe des possibilités alternatives** dit qu'une personne n'est moralement responsable de ce qu'elle a fait que si elle aurait pu faire autrement. Les libertariens et les incompatibilistes le tiennent pour acquis. Harry Frankfurt l'a attaqué dans « Alternate Possibilities and Moral Responsibility » (1969) : on peut imaginer un agent qui fait librement quelque chose, alors que, s'il avait hésité, un tiers l'aurait contraint à le faire. Il ne pouvait donc pas faire autrement, et il en reste pourtant responsable puisqu'il a agi pour ses raisons propres.",
        },
        {
          b: "p",
          t: "Cette discussion éclaire le débat ottoman. Si la responsabilité n'exige pas la possibilité alternative, la contrainte intermédiaire n'est pas une objection : l'homme dont la volonté est créée pour un seul acte reste responsable de cet acte s'il agit pour ses propres raisons. Si elle l'exige, les Ottomans ont raison de refuser cette contrainte et de défendre que le choix demeure possible par soi, quoique nécessaire par un autre (section 6). On voit pourquoi ils tiennent à la distinction du possible par soi : elle leur permet de dire que l'alternative reste *possible* même quand elle ne se réalisera pas.",
        },
        { b: "h", t: "Le hasard n'est pas la liberté" },
        {
          b: "p",
          t: "Un argument de l'ouvrage veut montrer que l'agent humain n'est pas réductible à un automate : il se reconstruit ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un ordinateur, même doté d'un générateur aléatoire, choisit par programme.",
            "Il n'est donc pas libre.",
            "L'agent humain, lui, contrôle ses actions.",
            "Donc l'humain n'est pas réductible à un automate, même aléatoire.",
          ],
        },
        {
          b: "p",
          t: "La faiblesse est dans la prémisse 3, qui suppose ce qu'il fallait prouver. Plus profondément, l'argument rappelle une vérité utile : un choix aléatoire n'est pas plus libre qu'un choix déterminé. Si l'on retire le motif, on n'obtient pas la liberté, mais le hasard (on parle de l'objection de la chance). C'est le dilemme qu'al-Ījī reprend de Rāzī : un acte sans raison est une coïncidence, qu'on ne loue pas, et un acte avec raison est nécessaire une fois la raison présente (voir « Al-Ījī : la raison ne fonde pas la valeur »). Le libre arbitre n'est donc ni l'indifférence pure ni la nécessité pure ; c'est ce qu'il faut préciser entre les deux, et chaque école du kalām le précise à sa façon.",
        },
        { b: "h", t: "Liberté des moyens, liberté des fins" },
        {
          b: "p",
          t: "Un autre argument du même ouvrage limite la liberté : la fin ne se choisit pas ; le libre arbitre ne porte que sur les moyens. Il suppose que la liberté est un don (de Dieu ou de la nature), que la volonté ne peut être libre des dominations sociales mais dépend d'une instance supérieure pour son existence, que le choix ne porte que sur les moyens, et que la personne accepte ou refuse de s'engager dans une conquête intérieure. La fin est alors fixée (prédestination du monde, en théisme) ou fictive (en matérialisme).",
        },
        {
          b: "p",
          t: "L'objection est que la distinction des moyens et des fins est floue. Aristote lui-même parle de délibération sur les moyens (*Éthique à Nicomaque*, III, 3), mais ce qui est fin dans une chaîne est moyen dans une autre (je veux la santé pour agir, j'agis pour servir). La source répond en renvoyant à al-Ashʿarī et à al-Ghazālī : l'action est créée par Dieu, l'acquisition (*kasb*) est du ressort de l'homme. La réponse n'atteint pas directement l'objection : le *kasb* place la part de l'homme dans l'orientation de son pouvoir vers l'acte, non dans le choix de ses fins ; il faudrait dire quelle orientation est en jeu. Elle reste utile pour montrer que la tradition fixe la liberté de l'homme dans un domaine précis plutôt que dans une indépendance générale.",
        },
        { b: "h", t: "Le degré de liberté de mouvement" },
        {
          b: "p",
          t: "Un troisième argument part du vivant, et vise un matérialiste qui voudrait prouver par une expérience que l'humain est libre ou ne l'est pas. Un caillou ne change d'état que par une cause extérieure ; un être vivant s'ajoute des causes intérieures (préférences, satisfactions). Sans un **degré de liberté de mouvement**, aucune différenciation individuelle ne serait possible ; donc la responsabilité de la différenciation revient, pour partie, à ce degré de liberté. L'auteur distingue ce degré (l'autonomie, l'étendue du libre mouvement) du libre arbitre, qui est dénué de contraintes mais ne s'exerce qu'à l'intérieur du degré d'autonomie.",
        },
        {
          b: "p",
          t: "L'objection est que la deuxième prémisse n'établit pas que les causes intérieures soient libres : elles peuvent être déterminées elles-mêmes, comme le disent Hume (compatibilisme) ou Spinoza et d'Holbach (déterminisme dur). La réponse de l'auteur, qui est de recourir à un critère de **maîtrise de soi**, renvoie à la question de savoir si cette maîtrise est elle-même libre. C'est ici la question de l'**origine dernière** (la responsabilité ultime), qui sépare, chez Ibn Kemāl, les lectures contrainte intermédiaire et compatibiliste (voir « Âme et volonté dans la tradition islamique »).",
        },
        { b: "h", t: "Une thèse d'auteur : l'homme « mixte »" },
        {
          b: "p",
          t: "Jean Alphonse avance dans cet ouvrage une thèse non standard, à lire comme celle d'un auteur et non comme un usage de la discipline. L'être humain est **mixte** : il unit un fond **inconditionné** (aséitique) et des conditionnements (abaléitiques). Son libre arbitre est dit « déterminateur », sa volonté « participative » : il peut assumer son devenir, mais dans le cadre d'un conditionnement au monde, et comme participant à la finalisation du monde. Sont aussi affirmés : la souveraineté de la volonté personnelle pour décider de sa propre détermination ; seule l'existence aséitique, source des essences, est nécessaire, et la possibilité coïncide avec ce qui s'essentialise dans les êtres. Sur l'aséité et l'abaléité, voir « Nécessaire, possible, cause et Dieu comme Être nécessaire » (domaine « Métaphysique »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce que la thèse a de fécond", t: "Elle refuse l'alternative brute entre autonomie totale et détermination totale : l'homme participe de deux ordres. Cela s'accorde avec la tradition qui voit en lui une créature dotée d'un pouvoir réel mais dépendant." },
            { titre: "Une tension à noter", t: "Si la volonté « ne peut qu'adhérer à des desseins préétablis », elle n'est plus souveraine pour décider de sa détermination. La source répond que la liberté porte sur les moyens, ce qui renvoie à l'argument précédent et à ses limites." },
            { titre: "Une confusion à relever", t: "La même source dit que le libre arbitre n'existe que si le choix tient tout à des déterminations **intérieures** et se présente comme libertarienne. Mais exiger l'absence de contrainte *extérieure* est la définition compatibiliste : l'opposition intérieur/extérieur ne départage pas libertarisme et compatibilisme. La vraie question est celle de l'origine des déterminations intérieures, c'est-à-dire des motifs. La contrainte intermédiaire de Rāzī admet exactement cela : l'acte dépend de la volonté intérieure ; la question est de savoir si celle-ci est libre." },
          ],
        },
        {
          b: "p",
          t: "Le même ouvrage propose, à l'entrée « quid-proprium », un argument de l'**agent déterminateur**. Reconstruction : (1) ce qui se réalise de façon factitive a un propriétaire qui n'est ni dans le lieu ni dans le moment où l'on constate la réalisation ; (2) donc la possibilité de faire dépend de ce qui se tient hors de l'instance performative, en mode nécessaire (conditionnant) ; (3) dire que des choses conditionnées s'actualisent fortuitement présuppose que d'autres sont subordonnées à des raisons ; (4) donc il y a au moins une raison et un effet attendu : le déterminateur des déterminants existe ; (5) le nier reviendrait à nier toute raison d'advenir.",
        },
        {
          b: "p",
          t: "Évaluation. Le passage de (3) à (4) confond **raison** et **cause** : qu'il y ait des raisons ne dit pas qu'il y ait un déterminateur unique. Le principe de raison suffisante (Leibniz, *Monadologie*, § 32 : rien n'arrive sans qu'il y ait une raison suffisante pour qu'il en soit ainsi et non autrement) n'est pas démontré par cet argument, et appliqué à l'ensemble des faits contingents il rend tout nécessaire (l'effondrement modal de van Inwagen) : voir « Les arguments modaux » (logique « Logique modale »). L'argument ressemble à l'argument du dessein (Paley, *Théologie naturelle*, 1802), sans en avoir l'appui empirique.",
        },
        {
          b: "rem",
          titre: "Deux corrections à la source",
          t: "L'entrée « libre-arbitre » du *Vocabulaire* raconte que l'idée viendrait d'un privilège royal, l'arbitraire du bon plaisir : cette étymologie est une histoire d'auteur, qu'il ne faut pas retenir, car la notion de *liberum arbitrium* est une notion de la théologie médiévale (Augustin, Thomas d'Aquin). Elle invoque aussi Luther à l'appui de la souveraineté de la volonté : c'est un contresens, puisque Luther, dans *De servo arbitrio* (1525), nie que la volonté humaine soit libre dans les œuvres du salut.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: [
            "Un site d'apologétique musulmane a des raisons de s'intéresser à cette discussion. Elle montre que le problème de la liberté et de la prescience n'est pas propre à l'islam : il se pose à toute pensée qui tient ensemble un créateur savant et un agent responsable. Les théologiens y ont répondu par des outils qui sont des acquis de la logique : la distinction entre le nécessaire par soi et le nécessaire par un autre, entre la raison de connaître et la raison d'être, entre l'agent par création et l'agent par acquisition, entre ce qui explique une position et ce qui la justifie.",
            "Elle montre aussi ce que chaque réponse coûte. Les jabrites sauvent la souveraineté et sacrifient la responsabilité ; les muʿtazilites sauvent la justice et frôlent la limitation de la création ; les ashʿarites tardifs sauvent la toute-puissance au prix d'une contrainte intermédiaire ; les māturīdites et la majorité des Ottomans du Xe siècle affirment un choix réel, au prix d'un *kasb* qu'il faut expliquer ; la voie des entités immuables sauve la justice de Dieu au prix d'une ontologie contestée. Aucune position n'est sans objection sérieuse, et la tradition l'a su : elle les expose chez ses adversaires comme chez elle.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Trois familles : déterminisme dur, compatibilisme (liberté de spontanéité), libertarisme (liberté d'indifférence) ; les rapprochements avec le kalām sont utiles mais approximatifs.",
            "Le principe des possibilités alternatives, attaqué par Frankfurt (1969), décide de la portée de l'objection contre la contrainte intermédiaire.",
            "Le hasard n'est pas la liberté : un choix sans raison est une coïncidence, un choix avec raison est nécessaire une fois la raison présente.",
            "Les arguments cités du *Vocabulaire* (moyens et fins, degré de liberté, quid-proprium) ont chacun un point faible ; l'opposition intérieur/extérieur ne départage pas libertarisme et compatibilisme.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    {
      id: "e01",
      niveau: 1,
      notions: ["vocabulaire"],
      type: "qcm",
      question: "Que désigne le mot *ikhtiyār* dans le débat sur les actes humains ?",
      options: [
        o("Le choix : la faculté de préférer l'un des côtés possibles d'un acte.", "C'est le sens du mot : un *mukhtār* est celui qui choisit.", true),
        o("La contrainte : la thèse que les actes sont imposés à l'homme.", "C'est le sens de *jabr*, qui s'oppose à *ikhtiyār*."),
        o("L'acquisition : le rapport par lequel un acte créé par Dieu est attribué à l'homme.", "C'est le *kasb*."),
        o("Le décret : la décision éternelle de Dieu sur toute chose.", "C'est le *qaḍāʾ*."),
      ],
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["vocabulaire", "histoire"],
      type: "vraifaux",
      affirmation: "Les qadarites sont ceux qui nient que l'être humain ait un pouvoir sur ses actes.",
      juste: false,
      pourquoi: "C'est l'inverse : les qadarites affirment le pouvoir de l'homme sur ses actes. Leurs adversaires leur ont donné ce nom en leur reprochant de nier le *qadar* de Dieu. Ceux qui nient tout pouvoir de l'homme sont les jabrites.",
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["jabrites"],
      type: "qcm",
      question: "Quelle position tient que l'homme est seulement le lieu (*maḥall*) de l'acte, non son agent ?",
      options: [
        o("Les jabrites.", "Pour eux, Dieu crée les actes, l'homme est le lieu où ils se produisent, et l'attribution à l'homme est métaphorique.", true),
        o("Les muʿtazilites.", "Ils tiennent au contraire que l'homme produit ses actes avec le pouvoir que Dieu lui donne."),
        o("Les māturīdites.", "Ils affirment un pouvoir qui oriente l'acte : l'homme a donc un rôle réel."),
        o("Les ashʿarites tardifs.", "L'homme est libre quant à l'acte, contraint seulement quant au choix : ce n'est pas le *jabr* pur."),
      ],
    },
    {
      id: "e04",
      niveau: 1,
      notions: ["mutazilites"],
      type: "qcm",
      question: "Quelle position dit que l'homme a un pouvoir efficace et produit ses actes, sans être indépendant de Dieu qui lui donne ce pouvoir ?",
      options: [
        o("Celle des qadarites, c'est-à-dire des muʿtazilites.", "C'est la deuxième des trois grandes positions : pouvoir efficace, l'homme est l'auteur de ses actes.", true),
        o("Celle des jabrites.", "Ils nient tout pouvoir de l'homme."),
        o("Celle des Ahl al-Sunna.", "Pour eux, le pouvoir est réel mais n'est pas efficace pour produire l'acte : Dieu le crée."),
        o("Celle des ashʿarites tardifs.", "Ils font partie des sunnites : leur volonté n'est apte qu'à un seul acte."),
      ],
    },
    {
      id: "e05",
      niveau: 1,
      notions: ["kasb"],
      type: "qcm",
      question: "Que désigne le *kasb* (acquisition) chez les sunnites ?",
      options: [
        o("Le rapport par lequel un acte créé par Dieu est attribué à l'homme, parce que son pouvoir et sa volonté s'y rapportent.", "C'est la définition : l'imputation (mérite, blâme) repose sur cette relation.", true),
        o("La création de l'acte par l'homme.", "C'est la thèse qadarite ; les sunnites réservent la création à Dieu."),
        o("L'absence de tout pouvoir chez l'homme.", "C'est la position jabrite."),
        o("La volonté éternelle de Dieu.", "Elle n'est pas le *kasb*, qui est un rapport humain à l'acte."),
      ],
    },
    {
      id: "e06",
      niveau: 1,
      notions: ["histoire"],
      type: "nombre",
      question: "Combien de positions sur la contrainte et la prédestination al-Madhārī recense-t-il dans *al-Lumʿa* ?",
      reponse: 16,
      pourquoi: "Il en dénombre seize ; l'étude ottomane n'en retient que trois, les plus marquantes et les plus complètes.",
    },
    {
      id: "e07",
      niveau: 1,
      notions: ["ottomans"],
      type: "qcm",
      question: "Lequel de ces auteurs a répondu à la question sur le décret et la prédestination par une fatwa en turc ottoman ?",
      options: [
        o("Abū l-Suʿūd Efendi.", "Cheikh al-islam, il a répondu à une longue question rédigée en turc ottoman (manuscrit de la bibliothèque Süleymaniye).", true),
        o("Ibn Kemāl Pasha.", "Il a écrit un traité en arabe, d'environ soixante-dix pages."),
        o("Ṭāshköprīzāde.", "Il a écrit un traité en arabe, avec deux sections et une conclusion."),
        o("Bālī Efendi Ṣūfyawī.", "Son traité, très bref, est lui aussi en arabe."),
      ],
    },
    {
      id: "e08",
      niveau: 1,
      notions: ["intermediaire"],
      type: "vraifaux",
      affirmation: "Pour les ashʿarites tardifs, l'homme est contraint dans l'acte lui-même.",
      juste: false,
      pourquoi: "Il n'est pas contraint quant à l'acte, qui suit sa volonté et son choix. Il l'est quant au choix : la volonté que Dieu crée en lui n'est apte qu'à cet acte.",
    },
    // ── niveau 2
    {
      id: "e09",
      niveau: 2,
      notions: ["vocabulaire", "histoire"],
      type: "qcm",
      question: "Dans quel ordre le débat a-t-il porté ces noms, selon al-Bakrī ?",
      options: [
        o("« Le qadar », puis « jabr et qadar », puis « jabr et ikhtiyār ».", "C'est l'évolution décrite : de la question de la prédestination à celle du choix.", true),
        o("« Jabr et ikhtiyār », puis « jabr et qadar », puis « le qadar ».", "C'est l'ordre inverse."),
        o("« Jabr et qadar », puis « le qadar », puis « jabr et ikhtiyār ».", "Le débat a d'abord porté le nom de « question du *qadar* »."),
        o("« Kasb », puis « jabr et qadar », puis « le qadar ».", "Le *kasb* n'est pas un nom du débat, c'est une solution proposée."),
      ],
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["jabrites"],
      type: "vraifaux",
      affirmation: "Pour les jabrites, dire qu'un homme accomplit un acte est une façon de parler, comme dire que le fleuve coule.",
      juste: true,
      pourquoi: "L'attribution de l'acte à l'homme est métaphorique : Dieu crée l'acte, l'homme en est le lieu, comme le fleuve est le lieu de l'écoulement.",
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["kasb"],
      type: "qcm",
      question: "Sur quel point tous les sunnites s'accordent-ils ?",
      options: [
        o("L'homme a un pouvoir et une volonté réels, liés à ses actes sans être créateurs, et la création des actes revient à Dieu.", "Ce sont les trois points d'accord.", true),
        o("Le pouvoir de l'homme est efficace à l'égard de l'existence de l'acte.", "Il est discuté si le pouvoir est efficace (sans création) ou seulement concomitant ; il ne fait pas exister l'acte."),
        o("La volonté de l'homme est apte à deux actes opposés.", "C'est le point des māturīdites ; les ashʿarites tardifs la tiennent apte à un seul acte."),
        o("Le pouvoir de l'homme accompagne l'acte sans aucune efficacité.", "C'est la position d'al-Ashʿarī, non celle de tous."),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["intermediaire"],
      type: "qcm",
      question: "Dans la contrainte intermédiaire, de quoi l'homme est-il libre, et de quoi ne l'est-il pas ?",
      options: [
        o("Libre quant à l'acte, qui suit sa volonté ; non libre quant au choix, la volonté étant créée apte à un seul acte.", "C'est la définition.", true),
        o("Libre quant au choix ; non libre quant à l'acte.", "C'est l'inverse : l'acte suit la volonté."),
        o("Libre de l'un et de l'autre.", "Ce serait le choix véritable, que cette position refuse."),
        o("Libre ni de l'un ni de l'autre.", "Ce serait la contrainte pure : l'acte suit tout de même la volonté de l'homme."),
      ],
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["traites"],
      type: "qcm",
      question: "Qui distingue l'acte au sens du nom verbal (un concept) et l'acte au sens du résultat produit (un existant) ?",
      options: [
        o("Ṭāshköprīzāde.", "Il le fait en exposant la position māturīdite : le résultat est créé par Dieu, l'engendrement est acquis par l'homme.", true),
        o("Ibn Kemāl Pasha.", "Il traite de la science divine et du principe « la science suit le connu »."),
        o("Abū l-Suʿūd.", "Il répond au questionneur par la distinction entre création et acquisition du motif."),
        o("Bālī Efendi Ṣūfyawī.", "Il s'appuie sur les entités immuables."),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["ottomans"],
      type: "qcm",
      question: "Qui suit la voie philosophico-soufie, fondée sur la théorie des entités immuables ?",
      options: [
        o("Bahāʾ al-Dīn Zāde et Bālī Efendi Ṣūfyawī.", "Tous deux appuient leur réfutation du *jabr* sur les essences non créées et leurs dispositions.", true),
        o("Ibn Kemāl et Abū l-Suʿūd.", "Ils suivent la voie du kalām."),
        o("Ṭāshköprīzāde et Ibn Kemāl.", "Ils suivent tous deux la voie du kalām."),
        o("Al-Khayālī et al-Kastallī.", "Ce sont des glossateurs du *Sharḥ al-ʿAqāʾid*."),
      ],
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["science"],
      type: "vraifaux",
      affirmation: "Pour Ibn Kemāl, la science éternelle de Dieu cause l'acte que l'homme accomplira.",
      juste: false,
      pourquoi: "Pour lui, la science suit le connu : elle est conforme à ce que l'acte sera et le révèle, sans le produire. C'est Bahāʾ al-Dīn Zāde qui soutient que la science est causalement opérative.",
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["kasb"],
      type: "qcm",
      question: "Laquelle de ces définitions du *kasb* demande une action du serviteur ?",
      options: [
        o("L'orientation (*ṣarf*) du pouvoir et de la volonté vers l'acte.", "Le serviteur y fait quelque chose : il oriente son pouvoir et sa volonté. C'est la définition de Taftāzānī.", true),
        o("La conjonction (*muqārana*) du pouvoir avec l'acte, sans rôle dans sa création.", "C'est la définition attribuée à al-Ashʿarī : le pouvoir accompagne l'acte, sans action propre."),
        o("La création de l'acte par l'homme.", "Ce n'est pas du *kasb* mais la thèse qadarite."),
        o("L'imposition de l'acte par Dieu.", "Ce serait le *jabr*."),
      ],
    },
    {
      id: "e17",
      niveau: 2,
      notions: ["facteurs"],
      type: "vraifaux",
      affirmation: "Selon al-Bakrī, le facteur social établit la vérité de la thèse du choix.",
      juste: false,
      pourquoi: "Un fait social explique une préférence mais ne prouve pas une thèse théologique. Il peut seulement servir à départager des doctrines concurrentes dont les conséquences s'accordent plus ou moins avec les textes révélés.",
    },
    {
      id: "e18",
      niveau: 2,
      notions: ["traites"],
      type: "nombre",
      question: "Combien de positions Ṭāshköprīzāde expose-t-il, chacune dans une sous-section avec exposé et critique, dans la seconde section de son traité ?",
      reponse: 4,
      pourquoi: "Quatre : les jabrites, les qadarites, les Ahl al-Sunna (ashʿarites) et les māturīdites. La quatrième, māturīdite, occupe plus de dix pages.",
    },
    // ── niveau 3
    {
      id: "e19",
      niveau: 3,
      notions: ["essences", "science"],
      type: "qcm",
      question: "Quelle image Bahāʾ al-Dīn Zāde oppose-t-il à celle du cheval gravé sur un mur pour montrer que le connu suit la science ?",
      options: [
        o("Le plan de l'architecte, qui conçoit le bâtiment pour qu'il soit construit conformément à ce projet.", "La science précède et dirige ce qu'elle connaît : c'est la direction d'ajustement « du monde à l'esprit ».", true),
        o("Le feu qui brûle.", "Cet exemple sert à dire que nier la causalité de la science revient à dire que le feu n'a aucun effet, mais ce n'est pas l'image opposée au cheval."),
        o("Le miroir qui reflète une image.", "Un miroir épouse son objet, comme le cheval gravé : c'est plutôt l'image d'Ibn Kemāl."),
        o("L'ombre qui suit le corps.", "L'ombre suit son objet : elle illustre aussi la thèse d'Ibn Kemāl."),
      ],
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["traites"],
      type: "qcm",
      question: "Comment Abū l-Suʿūd lit-il l'invocation du décret par Adam contre Moïse ?",
      options: [
        o("Ce qui avait été décrété est l'acte comme acte choisi par Adam, non imposé ; Moïse n'avait donc pas à le blâmer.", "Adam ne s'excuse pas : il rappelle que la sagesse divine dispose des conséquences d'un acte qu'il a choisi et dont il s'est repenti.", true),
        o("Adam reconnaît que son péché lui a été imposé par contrainte.", "Ce serait la lecture jabrite, que la fatwa rejette."),
        o("Moïse a tort parce que le péché d'Adam n'a jamais eu lieu.", "Le Coran dit qu'Adam a désobéi (20:121)."),
        o("Adam s'excuse par ignorance de l'interdit.", "La fatwa n'invoque pas l'ignorance mais le choix et le repentir."),
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["kasb", "jabrites"],
      type: "validite",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      consigne: "Soit p : « l'homme est l'agent de ses actes au sens plein » et q : « son pouvoir est efficace ». Les sunnites tiennent que le pouvoir de l'homme n'est pas efficace (non q). L'argument ci-dessous est-il valide ?",
      explication: "L'argument est un *modus tollens* : il est valide. Les sunnites ne le contestent pas ; ils distinguent deux sens d'« agent » (par création, par acquisition) et nient que la prémisse p → q vaille pour l'agent par acquisition.",
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["intermediaire"],
      type: "formaliser",
      phrase: "Si le pouvoir et le motif sont réunis, alors l'acte est nécessaire.",
      dictionnaire: { p: "le pouvoir est présent", q: "le motif est présent", r: "l'acte est nécessaire" },
      attendue: "(p ∧ q) → r",
      explication: "C'est la prémisse centrale de l'argument du motif : la réunion des deux conditions entraîne la nécessité de l'acte. Un défenseur de la liberté d'indifférence la nie.",
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["facteurs"],
      type: "qcm",
      question: "Que fait Khaṭībzāde dans sa glose sur les *Quatre introductions* ?",
      options: [
        o("Il s'oppose à plusieurs endroits à Ṣadr al-Sharīʿa et conclut que la doctrine victorieuse est celle des ashʿarites.", "Tout en rapportant des passages qui soutiennent la position māturīdite.", true),
        o("Il s'identifie aux « compagnons māturīdites ».", "C'est ce que font al-Samsūnīzāde et Ḥājjī Ḥasan Zāde."),
        o("Il défend une voie médiane entre contrainte et causalité humaine indépendante.", "C'est la position d'al-Kastallī."),
        o("Il refuse de traiter la question du choix.", "Il la traite, et longuement."),
      ],
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["mutazilites"],
      type: "qcm",
      question: "Quelle objection sunnite dit que créer un acte suppose d'en connaître le détail, alors que celui qui marche ne connaît pas ses mouvements élémentaires ?",
      options: [
        o("L'argument du détail, contre la thèse que l'homme produit ses actes.", "Si l'homme créait ses actes, il en connaîtrait chaque élément, ce que l'expérience dément.", true),
        o("L'obstruction mutuelle (*tamānuʿ*).", "Elle dit que si l'homme veut ce que Dieu ne veut pas, l'un des deux vouloirs l'emporte et l'autre est impuissant."),
        o("L'argument de la prescience.", "Il porte sur la science éternelle de Dieu et l'unicité de l'issue."),
        o("L'argument de l'injustice.", "C'est celui que les muʿtazilites opposent aux jabrites."),
      ],
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["histoire"],
      type: "qcm",
      question: "Comment les commentateurs accordent-ils 4:78 (« Tout vient de Dieu ») et 4:79 (« tout ce qui t'atteint de mal vient de toi-même ») ?",
      options: [
        o("Tout existe par la création de Dieu, mais le mal moral est imputable à l'homme, qui l'a mérité par ses actes.", "Deux sens de « venir de » : par création, par imputation. C'est le germe de la théorie du *kasb*.", true),
        o("Le verset 4:79 abroge le verset 4:78.", "Il n'y a pas d'abrogation : les deux versets se suivent et se complètent."),
        o("Les deux versets disent que tout vient de l'homme.", "4:78 dit que tout vient de Dieu."),
        o("Le verset 4:78 ne parle que du bien.", "Il parle du bien et du mal, comme le montre le contexte."),
      ],
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["critiques"],
      type: "vraifaux",
      affirmation: "Selon al-Bakrī, la voie des entités immuables nie aussi que l'homme soit contraint par sa propre essence.",
      juste: false,
      pourquoi: "Elle nie que l'homme soit contraint par Dieu, mais non qu'il le soit par son essence fixe et ses dispositions préexistantes : « extérieurement un choix, intérieurement une contrainte ».",
    },
    {
      id: "e27",
      niveau: 3,
      notions: ["libre-arbitre"],
      type: "qcm",
      question: "Le caractère aléatoire d'un choix suffit-il à le rendre libre ?",
      options: [
        o("Non : un choix sans raison est une coïncidence, qui n'est pas plus libre qu'un choix déterminé.", "On ne loue ni ne blâme une coïncidence. C'est l'objection de la chance, proche du dilemme de Rāzī et d'al-Ījī.", true),
        o("Oui : l'indétermination est la définition de la liberté.", "L'indétermination est une condition proposée par les libertariens, non une définition suffisante : sans raison, le choix est du hasard."),
        o("Oui, car un ordinateur aléatoire est libre.", "L'argument de l'ordinateur dit précisément le contraire : il choisit par programme."),
        o("Non, car le hasard n'existe pas.", "Le hasard n'est pas nié ; il est simplement insuffisant pour la liberté."),
      ],
    },
    {
      id: "e28",
      niveau: 3,
      notions: ["ottomans"],
      type: "nombre",
      question: "Ibn Kemāl meurt en 940 et Abū l-Suʿūd en 982 de l'hégire. Combien d'années les séparent-elles ?",
      reponse: 42,
      pourquoi: "982 − 940 = 42. Les deux appartiennent au Xe siècle de l'hégire (XVIe siècle).",
    },
    // ── niveau 4
    {
      id: "e29",
      niveau: 4,
      notions: ["science"],
      type: "valide-modal",
      l: "modale",
      formule: "(□(q → p) ∧ □q) → □p",
      systeme: "K",
      consigne: "Soit q : « Dieu sait que Zayd ne croira pas » et p : « Zayd ne croira pas ». Si la science ne se trompe pas de manière nécessaire et si cette science est elle-même nécessaire, s'ensuit-il que p est nécessaire ?",
      explication: "Oui : la formule est valide dans K, et c'est la forme valide de l'argument du fataliste. Les Ottomans ne la contestent pas : ils nient la seconde prémisse, que la science de Dieu soit nécessaire par soi.",
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["science", "libre-arbitre"],
      type: "valide-modal",
      l: "modale",
      formule: "(□(q → p) ∧ q) → □p",
      systeme: "K",
      consigne: "Avec les mêmes lettres : si la science ne se trompe pas de manière nécessaire, et si elle est seulement *vraie* (non nécessaire), p est-il nécessaire ?",
      explication: "Non : construis un modèle où q est vrai dans un monde w1, et où un monde accessible w2 rend q et p faux : □(q → p) est alors vrai en w1, mais □p est faux. C'est le passage illégitime de la nécessité de la conséquence à celle du conséquent.",
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["science"],
      type: "valide-modal",
      l: "modale",
      formule: "(◇p ∧ □(q → ¬p)) → ◇(p ∧ q)",
      systeme: "K",
      consigne: "Avec q : « Dieu sait que Zayd ne croira pas » et p : « Zayd croit » : la foi de Zayd est possible en soi, et la science exclut la foi. En découle-t-il que la foi jointe à cette science est possible ?",
      explication: "Non. La formule n'est pas valide : dans un modèle où la foi est vraie en un monde accessible où la science est fausse, la foi est possible, la science l'exclut partout où elle est vraie, et pourtant la foi jointe à la science n'est vraie nulle part. C'est ce que dit Ibn Kemāl : la foi est possible par soi, impossible par un autre.",
    },
    {
      id: "e32",
      niveau: 4,
      notions: ["traites"],
      type: "qcm",
      question: "Dans la formule de synthèse de Ṭāshköprīzāde, de quoi dépend la qualification morale de l'acte (obéissance, désobéissance, droit à la récompense ou à la peine) ?",
      options: [
        o("Du non-existant qui survient, l'engendrement, c'est-à-dire de l'acquisition.", "En tant qu'il dépend de l'engendrement, l'acte est acquis, et c'est cela qui fonde l'imputation.", true),
        o("Des existants dont l'acte dépend, donc de la création.", "En tant qu'il dépend des existants, l'acte est attribué à Dieu par création ; la qualification morale repose ailleurs."),
        o("Du pouvoir de Dieu seul.", "Le pouvoir de Dieu fonde la création, non l'imputation."),
        o("De l'existence du serviteur.", "Elle est l'une des conditions de l'existence de l'acte, non la base de sa qualification."),
      ],
    },
    {
      id: "e33",
      niveau: 4,
      notions: ["essences"],
      type: "qcm",
      question: "Quel est l'enchaînement de Bālī Efendi pour décrire ce que Dieu sait, juge, décrète et veut ?",
      options: [
        o("Savoir, juger, décréter, vouloir.", "Dieu ne sait que ce qui est dans la réalité du connu, ne juge que d'après les états des choses, ne décrète que ce qu'il a jugé, ne veut que ce qu'il a décrété.", true),
        o("Vouloir, décréter, juger, savoir.", "C'est l'ordre inverse, qui ferait de la science la conséquence de la volonté."),
        o("Décréter, savoir, vouloir, juger.", "L'ordre n'est pas celui de la chaîne."),
        o("Savoir, vouloir, juger, décréter.", "Le jugement et le décret précèdent la volonté dans la chaîne."),
      ],
    },
    {
      id: "e34",
      niveau: 4,
      notions: ["facteurs", "libre-arbitre"],
      type: "validite",
      premisses: ["p → q", "r → ¬q"],
      conclusion: "¬r",
      consigne: "Soit p : « la Loi tient », q : « la responsabilité est réelle », r : « le jabr est vrai ». La Loi suppose la responsabilité, et le jabr la supprime. L'argument conclut-il que le jabr est faux ?",
      explication: "Non : l'argument est invalide. Il montre que si le jabr est vrai alors la Loi ne tient pas (r → ¬p), non que le jabr est faux. Contre-exemple : p faux, q faux, r vrai. Le théologien tient que la Loi tient, ce qui donne la conclusion, mais cette prémisse est ajoutée.",
    },
    // ── niveau 5
    {
      id: "e35",
      niveau: 5,
      notions: ["critiques", "libre-arbitre"],
      type: "qcm",
      question: "Dans l'argument critique d'al-Bakrī (1. l'essence détermine le choix, donc l'homme est contraint par lui-même ; 2. un choix réel suppose l'indétermination ou le pouvoir de choisir autrement ; 3. cette approche n'accorde ni l'un ni l'autre ; 4. donc la contrainte intérieure demeure), quelle prémisse un compatibiliste conteste-t-il ?",
      options: [
        o("La prémisse 2 : être libre n'exige pas de pouvoir faire autrement, mais de faire ce qu'on veut.", "C'est le cœur du compatibilisme : la liberté de spontanéité n'exige pas l'indifférence.", true),
        o("La prémisse 1 : l'essence ne détermine rien.", "Le compatibiliste peut accepter que la volonté soit déterminée."),
        o("La prémisse 3 : cette approche accorde le pouvoir de choisir autrement.", "Bahāʾ al-Dīn Zāde et Bālī Efendi disent que l'agent est disposé à un seul des deux contraires."),
        o("La conclusion : il n'existe pas de contrainte intérieure.", "Ce serait nier la prémisse 1, non défendre la liberté malgré elle."),
      ],
    },
    {
      id: "e36",
      niveau: 5,
      notions: ["libre-arbitre", "intermediaire"],
      type: "qcm",
      question: "Quel rapport y a-t-il entre le cas de Frankfurt (1969) et la contrainte intermédiaire ?",
      options: [
        o("Si la responsabilité n'exige pas de pouvoir faire autrement, le fait que le choix soit créé pour un seul acte n'est plus une objection décisive.", "Frankfurt montre qu'on peut être responsable sans possibilité alternative : l'objection contre la contrainte intermédiaire perd de sa force.", true),
        o("Frankfurt prouve que l'homme choisit toujours entre deux possibles.", "Il soutient le contraire : on peut être responsable sans pouvoir faire autrement."),
        o("Frankfurt réfute le compatibilisme.", "Son cas sert plutôt à défendre une forme de compatibilisme sur la responsabilité."),
        o("Frankfurt établit le déterminisme dur.", "Il ne dit pas que tout est déterminé : il dit que la possibilité alternative n'est pas requise."),
      ],
    },
    {
      id: "e37",
      niveau: 5,
      notions: ["critiques"],
      type: "qcm",
      question: "Que dit le dilemme d'al-Kawtharī sur les essences « incréées » dotées de dispositions ?",
      options: [
        o("Si « incréé » veut dire éternel, il y a plusieurs éternels ; si cela veut dire seulement connu de Dieu avant l'existence, les dispositions n'ont plus de porteur.", "Dans les deux cas la doctrine paie un prix : atteinte à l'unicité ou perte de sens des dispositions.", true),
        o("Les essences sont créées avant d'exister.", "Le dilemme porte sur la thèse qu'elles sont incréées, non sur leur création."),
        o("Les dispositions sont éternelles par nature, donc Dieu est contraint par elles.", "Ce n'est pas le dilemme : il ne porte pas sur la contrainte de Dieu par les essences."),
        o("La science de Dieu ne peut pas connaître les essences.", "Il ne le soutient pas ; il demande ce que signifie « incréé »."),
      ],
    },
    {
      id: "e38",
      niveau: 5,
      notions: ["traites", "intermediaire"],
      type: "qcm",
      question: "Comment Abū l-Suʿūd répond-il à l'argument du motif de Rāzī, selon lequel le serviteur n'a aucun choix de la création du motif ?",
      options: [
        o("Le motif est attribué à Dieu en tant que création et au serviteur en tant qu'acquisition : l'homme n'est pas sans part à son motif.", "C'est son deuxième point : le motif est créé par Dieu et acquis par le serviteur.", true),
        o("Il nie que l'acte dépende d'un motif.", "Il ne nie pas le motif ; il en discute l'origine."),
        o("Il soutient que le motif est créé par l'homme seul.", "Ce serait la position qadarite ; il tient que Dieu crée."),
        o("Il admet que le motif est imposé mais nie que l'acte le suive.", "Ce n'est pas sa réponse : il distingue création et acquisition du motif."),
      ],
    },
  ],
};
