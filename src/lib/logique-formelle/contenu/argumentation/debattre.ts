import type { Chapitre, Exercice } from "../types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[], plusieurs = false): Exercice => ({ id, niveau, notions, type: "qcm", question, options, ...(plusieurs ? { plusieurs: true } : {}) });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

export const debattre: Chapitre = {
  id: "debattre",
  titre: "Débattre : l'art de la controverse",
  resume: "Le point de désaccord (les états de cause d'Hermagoras, le taḥrīr maḥall al-nizāʿ), les rôles et les coups permis dans l'ādāb al-baḥth wa-l-munāẓara, le jadal des juristes, la disputatio, les formats de débat, la préparation, le contre-interrogatoire, le temps, les stratagèmes de mauvaise foi et leurs parades, l'éthique du débat et les indications du Coran.",
  notions: [
    { id: "nature", nom: "Débat, dispute et querelle : buts et nature de la munāẓara" },
    { id: "etats", nom: "Les états de cause d'Hermagoras : fait, définition, qualité, procédure" },
    { id: "nizaa", nom: "Fixer le point de désaccord (taḥrīr maḥall al-nizāʿ) et le désaccord verbal" },
    { id: "roles", nom: "Les deux rôles de la munāẓara : répondant et questionneur" },
    { id: "man", nom: "Le manʿ : refuser une prémisse et demander sa preuve" },
    { id: "naqd", nom: "Le naqḍ : réfutation détaillée et réfutation globale" },
    { id: "muaraada", nom: "La muʿāraḍa : la contre-preuve" },
    { id: "fautes", nom: "Les fautes : mukābara, ghaṣb, et la maxime du rapport et de l'affirmation" },
    { id: "manuels", nom: "Les manuels de l'ādāb al-baḥth wa-l-munāẓara" },
    { id: "jadal", nom: "Le jadal des juristes et des théologiens : objections contre la cause" },
    { id: "disputatio", nom: "La disputatio médiévale et la forme de la quaestio" },
    { id: "formats", nom: "Les formats de débat modernes" },
    { id: "preparation", nom: "Préparer un débat" },
    { id: "interrogatoire", nom: "Le contre-interrogatoire : questions fermées et engagements" },
    { id: "dilemme", nom: "Le dilemme et ses parades" },
    { id: "temps", nom: "Gérer le temps et répondre à la mitraille d'arguments" },
    { id: "stratagemes", nom: "Les stratagèmes de mauvaise foi (Schopenhauer) et leurs parades" },
    { id: "ethique", nom: "L'éthique du débat : sincérité, équité (inṣāf), « je ne sais pas »" },
    { id: "coran", nom: "Les indications coraniques sur la discussion (16:125, 29:46, 2:111, 2:258)" },
  ],
  sections: [
    {
      id: "nature",
      titre: "Débat, dispute, querelle",
      blocs: [
        {
          b: "p",
          t: "Les chapitres précédents t'ont appris à **construire** un argument, à l'**évaluer**, à le **réfuter**. Ce chapitre-ci traite de ce qui vient quand deux personnes, ou deux équipes, se retrouvent face à face : comment on conduit un échange, qui doit prouver quoi, quel coup est permis, comment on se prépare, et comment on résiste à la mauvaise foi. Les types de dialogues (persuasion, enquête, éristique…) et les dix règles de la discussion critique sont déjà exposés au chapitre « Dialogue et dialectique » : on ne les répète pas, on **les met en pratique**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le débat", t: "Un échange **réglé** autour d'une question ou d'une motion, souvent devant un tiers (public, juge, jury) qui apprécie les arguments. On y défend une position, parfois imposée par le format." },
            { titre: "La discussion critique", t: "Une persuasion réglée où les deux parties cherchent ensemble à résoudre leur désaccord. Les règles sont communes, le tiers est absent ou inutile." },
            { titre: "La dispute", t: "Un échange où chacun cherche d'abord à **avoir le dessus**. Les coups ne sont plus jugés sur leur justesse mais sur leur effet : c'est le terrain de l'éristique." },
            { titre: "La querelle", t: "Le désaccord est devenu **personnel** : on attaque l'autre plus que sa thèse, et plus personne ne cherche à savoir qui a raison." },
          ],
        },
        {
          b: "def",
          titre: "munāẓara (مناظرة)",
          t: "Dans la tradition arabe, les manuels définissent la **munāẓara** comme le regard attentif (naẓar) que **deux parties** portent, chacune de son côté, sur le **rapport entre deux choses**, afin de **faire apparaître la vérité**. La définition porte déjà son éthique : le but n'est pas de vaincre, mais que le vrai se montre. À côté d'elle, le **jadal** désigne l'art de l'argumentation à partir de ce qui est admis (voir le chapitre « Les cinq arts » de la logique « La logique arabe classique (manṭiq) »), qu'on loue ou qu'on blâme selon son but ; et le **mirāʾ**, la chicane, est ce que les moralistes condamnent.",
        },
        {
          b: "p",
          t: "Pourquoi débattre, si l'on sait qu'on ne convainc presque jamais l'adversaire ? Parce que le débat sert d'**épreuve** : John Stuart Mill soutient, dans *De la liberté* (1859), qu'une opinion qu'on n'a jamais eu à défendre contre une objection véritable se fige en dogme, et que celui qui ne connaît que son côté de la question n'en connaît guère. On débat aussi pour le **tiers** qui écoute, et pour **clarifier** : on sort d'un bon débat en sachant mieux **pourquoi** on pense ce qu'on pense, et **où** passe le désaccord.",
        },
        {
          b: "piege",
          titre: "gagner n'est pas avoir raison",
          t: "Dans un débat devant un juge, le verdict mesure la clarté, la solidité apparente et l'adresse, pas la vérité de la thèse. Une équipe peut gagner en défendant une position fausse, et perdre en défendant une position vraie mal préparée. Garde les deux mesures séparées : « ai-je bien argumenté ? » et « ai-je raison ? ».",
        },
      ],
    },
    {
      id: "desaccord",
      titre: "Fixer le point de désaccord",
      blocs: [
        {
          b: "p",
          t: "La première compétence du débatteur est de savoir **sur quoi** l'on diverge. Beaucoup de disputes durent parce que chacun répond à une question que l'autre ne se pose pas. Les rhéteurs de l'Antiquité et les savants de l'islam ont chacun fait de ce travail une étape à part entière.",
        },
        {
          b: "histoire",
          titre: "Hermagoras et les états de cause",
          t: "Hermagoras de Temnos (IIᵉ siècle avant notre ère) est l'auteur de la **théorie des états de cause** (*stasis* en grec, *status* ou *constitutio* en latin). Son œuvre est perdue ; on la connaît par Cicéron (*De l'invention*), la *Rhétorique à Hérennius*, Quintilien (*Institution oratoire*, livre III) et, plus tard, par Hermogène de Tarse (IIᵉ siècle de notre ère). L'idée : dans un procès, l'accusation affirme et la défense répond ; **le point où leurs positions se heurtent** (l'état de cause) détermine le genre d'arguments à produire.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le fait (conjecture)", t: "La question : **cela a-t-il eu lieu, est-ce vrai ?** On y discute les preuves, les indices, les témoignages. Exemple : « Camille a-t-il pris le vélo de Noé ? »" },
            { titre: "La définition", t: "La question : **comment nommer cet acte ?** On s'accorde sur les faits mais pas sur le mot. Exemple : « Prendre un vélo une heure, en comptant le rendre, est-ce un vol ou un emprunt ? »" },
            { titre: "La qualité", t: "La question : **l'acte est-il juste, excusable, utile ?** Les faits et leur nom sont acquis ; on discute leur valeur, les circonstances, les motifs. Exemple : « Même si c'est un vol, Camille l'a fait pour porter secours : est-ce excusable ? »" },
            { titre: "La procédure (translation)", t: "La question : **cette instance, ce juge, ce moment, cette forme sont-ils les bons ?** On conteste le cadre plutôt que le fond. Exemple : « Ce conseil de classe est-il compétent pour juger cette affaire ? »" },
          ],
        },
        {
          b: "p",
          t: "Ces quatre états s'enchaînent comme des **lignes de repli** : on peut nier le fait ; si le fait est établi, discuter la définition ; si la définition est acquise, plaider la qualité ; et contester d'emblée la procédure. Les manuels modernes de débat les ont transposés en **quatre sortes de motions** : une question de **fait** (« est-ce vrai ? »), de **définition** (« comment le qualifier ? »), de **valeur** (« est-ce bien ou mal ? ») et de **politique** (« que faut-il faire ? »).",
        },
        {
          b: "def",
          titre: "taḥrīr maḥall al-nizāʿ (تحرير محل النزاع)",
          t: "En arabe, **taḥrīr maḥall al-nizāʿ** signifie « préciser le lieu du litige » : on reformule l'affirmation de l'un et la négation de l'autre jusqu'à ce que **les deux disent** : « c'est bien là que nous divergeons ». Les juristes et les théologiens en font la **première étape** de toute discussion. La méthode tient en trois gestes : (1) **préciser les termes** (demander ce que veut dire un mot ambigu, c'est l'istifsār) ; (2) **lister ce qui est déjà admis** par les deux et l'écarter ; (3) **formuler** en une phrase la question qui reste.",
        },
        {
          b: "ex",
          titre: "un désaccord qui n'en était pas un",
          t: [
            "William James, dans *Pragmatisme* (1907), raconte une dispute de campagnards : un écureuil est accroché au flanc d'un tronc ; un homme tourne autour de l'arbre, et l'écureuil tourne en même temps pour rester de l'autre côté. **L'homme tourne-t-il autour de l'écureuil ?**",
            "Un camp dit oui : l'homme passe successivement au nord, à l'est, au sud et à l'ouest de l'animal. L'autre dit non : l'homme ne se trouve jamais derrière l'écureuil, qui lui présente toujours le ventre.",
            "James tranche en **distinguant** : si « tourner autour » signifie passer successivement aux quatre points cardinaux de l'animal, oui ; si cela signifie se trouver devant, puis à droite, derrière et à gauche de lui, non. Une fois le mot précisé, il ne reste aucun désaccord sur les faits : la dispute était **verbale**.",
          ],
        },
        {
          b: "rem",
          titre: "un test du désaccord verbal",
          t: "Remplace le mot en litige par **deux mots distincts**, un pour chaque sens. Si, une fois la distinction faite, les deux parties s'accordent sur les faits, le désaccord était verbal. S'il subsiste, il est **réel**, et il faut chercher dans quel état de cause il se trouve. Ce travail est celui que le chapitre « Réfuter et répondre aux objections » appelle *distinguer*.",
        },
        {
          b: "piege",
          titre: "changer d'état de cause en cours de route",
          t: "Qui passe de « je ne l'ai pas fait » à « c'était justifié » a changé de terrain : la défense a glissé du fait à la qualité, ce qui peut valoir aveu du fait. À l'inverse, répondre par une question de **valeur** (« mais c'était pour la bonne cause ») à une question de **fait** (« l'as-tu fait ? ») est une manière d'esquiver. Repère le glissement en demandant : « parlons-nous de ce qui **est**, de la façon dont on doit **l'appeler**, ou de ce qui est **juste** ? »",
        },
      ],
    },
    {
      id: "munazara",
      titre: "L'ādāb al-baḥth wa-l-munāẓara",
      blocs: [
        {
          b: "p",
          t: "Les « règles de la recherche et de la controverse » (**ādāb al-baḥth wa-l-munāẓara**) forment une discipline propre de la tradition islamique. Issue des pratiques du jadal juridique et théologique, elle est enseignée dans les madrasas et fait l'objet de **petits manuels** abondamment commentés. Le chapitre « Dialogue et dialectique » en donne l'aperçu ; on détaille ici les coups, un par un, parce qu'ils forment un véritable **mode d'emploi du débat**.",
        },
        {
          b: "histoire",
          titre: "les grands manuels",
          t: "Parmi les auteurs de manuels les plus cités : **Shams al-Dīn al-Samarqandī** (vers 1300 ; les dates de sa vie restent discutées), à qui l'on attribue la brève épître sur les règles de la recherche qui a donné lieu à de nombreux commentaires ; **ʿAḍud al-Dīn al-Ījī** (m. 756/1355), théologien et auteur du traité de kalām *al-Mawāqif*, que la tradition rattache aussi à ces règles ; **Ṭāshköprüzāde** (m. 968/1561), connu surtout comme historien des classifications des sciences ; **Sājaqlīzāde** (m. 1145/1732), qui représente la tradition ottomane tardive. Les attributions précises de chaque traité varient selon les catalogues, et les manuels diffèrent par le détail des définitions et des divisions : retiens les **coups** et leurs **règles**, communs à tous.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le répondant (mujīb, mustadill, muʿallil)", t: "Il **soutient** une thèse (daʿwā) et en donne la **preuve** (dalīl). Selon les manuels, on le nomme mujīb (« celui qui répond »), mustadill (« celui qui prouve ») ou muʿallil (« celui qui donne la cause »). C'est lui qui porte la **charge de la preuve**." },
            { titre: "Le questionneur (sāʾil, muʿtariḍ)", t: "Il **interroge** et **objecte**. Tant qu'il se borne à demander, refuser ou objecter, il n'a **rien à prouver**. S'il établit sa propre thèse, il change de rôle et en assume la charge." },
          ],
        },
        {
          b: "p",
          t: "Ce partage est le cœur du système : **chacun fait son métier**. Le répondant bâtit, le questionneur éprouve. Les coups du questionneur vont du plus léger au plus lourd.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Istifsār : demander des précisions", t: "Faire préciser le sens d'un mot ambigu ou la portée d'un énoncé, avant de juger. Aucune charge. C'est le premier geste du taḥrīr." },
            { titre: "Manʿ (منع) : refuser et demander la preuve", t: "Dire de l'une des prémisses : « je ne l'accorde pas » (lā nusallim). Le questionneur **n'a pas à prouver le contraire** ; c'est au répondant de justifier. Il peut ajouter un **sanad** (appui) : une raison, un exemple qui rend la prémisse douteuse, sans prétendre établir sa négation." },
            { titre: "Naqḍ (نقض) : montrer que la preuve ne prouve pas", t: "Montrer que la preuve est **présente** là où la conclusion est **fausse** : la preuve produit alors un résultat qu'on sait faux, donc elle est défectueuse. La **réfutation globale** (naqḍ ijmālī) établit seulement que la preuve ne peut pas être bonne, sans dire où elle pèche ; certains auteurs parlent de **réfutation détaillée** (naqḍ tafṣīlī) quand on désigne la prémisse fautive, ce que d'autres rangent sous le manʿ (voir la remarque suivante)." },
            { titre: "Muʿāraḍa (معارضة) : la contre-preuve", t: "Établir par **sa propre preuve** la thèse contraire, ou une thèse incompatible avec celle du répondant. La charge de la preuve passe alors au questionneur, devenu à son tour prétendant. On connaît aussi le **retournement** (qalb) : montrer que la preuve même du répondant prouve le contraire de ce qu'il veut." },
          ],
        },
        {
          b: "rem",
          titre: "des mots qui varient d'un manuel à l'autre",
          t: "Le vocabulaire n'est pas partout le même. Chez certains, **naqḍ** sans qualificatif désigne la seule réfutation globale, et le manʿ est appelé « réfutation détaillée » ; chez d'autres, le manʿ est un coup distinct et le naqḍ une catégorie à part. Retiens la **distinction logique** entre trois attitudes : *refuser une prémisse* (manʿ), *montrer que la forme de preuve est viciée* (naqḍ), *prouver le contraire* (muʿāraḍa). L'ordre habituel va du plus léger au plus lourd, parce que la muʿāraḍa engage le questionneur lui-même.",
        },
        {
          b: "ex",
          titre: "une munāẓara en miniature",
          t: [
            "**Thèse du répondant** : « La lecture à voix haute aide à mémoriser. Preuve : les comédiens apprennent leurs rôles en les disant à voix haute, et tout ce que font les professionnels pour apprendre aide à apprendre. »",
            "**Istifsār** : « Par « aider », veux-tu dire pour tout le monde, ou en moyenne ? » Réponse : « En moyenne. »",
            "**Manʿ avec sanad** : « Je n'accorde pas que tout ce que font les professionnels aide à apprendre : les comédiens ont aussi des rituels de coulisses sans effet sur la mémoire. » Le questionneur n'a rien prouvé, il a seulement rendu la prémisse douteuse ; au répondant de la défendre ou de la reformuler.",
            "**Naqḍ global** : « Ta preuve a la forme « les professionnels le font, donc cela aide ». Or les danseurs professionnels se blessent souvent : cette forme prouverait que se blesser aide à progresser, ce qui est faux. Je ne dis pas laquelle de tes prémisses est mauvaise ; je dis que cette forme de preuve ne peut pas être bonne. »",
            "**Muʿāraḍa** : « Je soutiens même l'inverse : la lecture silencieuse laisse l'attention au sens, et le sens soutient la mémoire. » Le questionneur est devenu prétendant : c'est à lui, désormais, de prouver.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Mukābara (مكابرة) : l'obstination sans raison", t: "Refuser ce qui est **évident**, ou répéter « je n'accorde pas » à chaque phrase sans appui, pour retarder. Le manʿ d'une évidence première est une faute : il bloque la discussion au lieu de l'éclairer." },
            { titre: "Ghaṣb (غصب) : l'usurpation du rôle", t: "Sortir de son rôle pour prendre celui de l'autre, par exemple le questionneur qui se met à bâtir une thèse sans passer par la forme réglée de la contre-preuve, ou le répondant qui renverse la discussion et pose les questions. Le détail des cas varie selon les auteurs ; le principe est que **la charge de la preuve suit le rôle**." },
          ],
        },
        {
          b: "def",
          titre: "la maxime du rapport et de l'affirmation",
          t: "Les manuels résument les obligations du répondant dans une formule : *in kunta nāqilan fa-l-ṣiḥḥa, wa-in kunta mudʿiyan fa-l-dalīl*, « si tu **rapportes** (un propos, un texte, un chiffre), l'**authenticité** ; si tu **affirmes** (une thèse), la **preuve** ». Qui cite doit pouvoir montrer que la citation est exacte ; qui avance une thèse doit la prouver. Le questionneur, lui, peut légitimement demander la source (« est-ce authentique ? ») ou la preuve (« pourquoi ? »).",
        },
        {
          b: "piege",
          titre: "le manʿ n'est pas une arme de blocage",
          t: "On n'a pas le droit de tout refuser indéfiniment. Si chaque prémisse, même évidente, est refusée sans appui, la discussion s'arrête sans que personne n'ait rien appris : c'est la mukābara. Les règles protègent **les deux** parties : le questionneur contre qui affirme sans preuve, le répondant contre qui refuse sans raison. Ce déséquilibre apparent (l'un prouve, l'autre refuse) est un partage du travail, pas une inégalité des droits.",
        },
        {
          b: "rem",
          titre: "le changement de preuve",
          t: "Les manuels discutent aussi l'**intiqāl**, le passage d'une preuve à une autre en cours de discussion. En principe, abandonner sa preuve face à une objection peut passer pour un aveu d'impuissance ; mais on admet qu'on change de preuve quand c'est pour en donner une **plus nette**, non pour fuir. On retrouvera cette question à propos du débat d'Abraham et du roi (2:258).",
        },
      ],
    },
    {
      id: "traditions",
      titre: "Le jadal des juristes et la disputatio médiévale",
      blocs: [
        {
          b: "h",
          t: "Le jadal des juristes et des théologiens",
        },
        {
          b: "p",
          t: "Avant de devenir un manuel autonome, la munāẓara s'est forgée dans les **traités de jadal** des juristes : le *Minhāj fī tartīb al-ḥijāj* d'al-Bājī (m. 474/1081), la *Maʿūna fī l-jadal* d'Abū Isḥāq al-Shīrāzī (m. 476/1083), la *Kāfiya fī l-jadal* d'al-Juwaynī (m. 478/1085), le *Kitāb al-jadal* d'Ibn ʿAqīl (m. 513/1119), entre autres. Leur objet principal : **éprouver une analogie juridique** (qiyās), c'est-à-dire la **cause** (ʿilla) qu'on allègue pour étendre un jugement d'un cas à un autre (voir le chapitre « Induction, analogie, absurde » de la logique « La logique arabe classique (manṭiq) »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le manʿ de la cause", t: "Refuser que la qualité alléguée soit **vraiment présente** dans le cas de base, ou qu'elle soit **vraiment la cause** du jugement." },
            { titre: "Le naqḍ de la cause", t: "Montrer un cas où la cause alléguée est **présente** et le jugement **absent** : si la raison suffisait, le jugement devrait s'y trouver aussi." },
            { titre: "Le qalb (retournement)", t: "Montrer que la **même cause** conduit à la conclusion **contraire**." },
            { titre: "Le farq (différence)", t: "Relever une **différence pertinente** entre le cas de base et le cas à juger : l'analogie ne tient pas." },
            { titre: "Le qawl bi-l-mūjab", t: "**Accepter** ce que la preuve entraîne, tout en soutenant que cela **ne touche pas** la thèse en litige. C'est le contraire d'un refus : on concède la conséquence pour montrer qu'elle ne sert pas." },
          ],
        },
        {
          b: "p",
          t: "Les théologiens (mutakallimūn) ont ajouté leurs propres procédés. Le plus utile à retenir est le **sabr wa taqsīm** : on énumère toutes les possibilités et on les élimine une à une jusqu'à ce qu'il n'en reste qu'une (le chapitre « Induction, analogie, absurde » l'expose pour trouver la cause). Placé dans une discussion, c'est un **dilemme généralisé** : il est d'une grande force si la liste est complète, et s'écroule si l'adversaire en montre une branche oubliée.",
        },
        {
          b: "h",
          t: "La disputatio médiévale",
        },
        {
          b: "p",
          t: "Dans les universités latines (XIIᵉ-XIVᵉ siècle), la **disputatio** est l'exercice central de l'enseignement avec la lecture des textes. Une **question** est posée ; un **opposant** (ou plusieurs) présente des objections, souvent sous forme de syllogismes ; un **répondant**, généralement un étudiant avancé, y répond ; le **maître** conclut ensuite par sa **détermination**. La *quaestio disputata* porte sur un sujet choisi ; la *quaestio quodlibetalis* (« de quolibet ») accepte n'importe quelle question du public, à des moments fixes de l'année. Abélard, dans *Sic et non* (vers 1120), avait donné le goût de l'exercice en alignant des autorités qui se contredisent.",
        },
        {
          b: "def",
          titre: "la forme de la quaestio",
          t: [
            "Mise par écrit, la question prend une forme stable, que la *Somme de théologie* de Thomas d'Aquin a rendue célèbre :",
            "**1. Utrum…** (« Est-ce que… ? ») : la question posée, souvent en forme oui/non.",
            "**2. Videtur quod…** (« Il semble que… ») : les **objections**, en général trois ou quatre, chacune avec son argument.",
            "**3. Sed contra…** (« Mais en sens contraire… ») : une autorité ou un argument qui appuie la thèse opposée.",
            "**4. Respondeo dicendum…** (« Je réponds qu'il faut dire… ») : la **réponse du maître**, qui tranche en distinguant.",
            "**5. Ad primum, ad secundum…** : la **réponse à chaque objection**, une par une, à la lumière de la réponse.",
          ],
        },
        {
          b: "ex",
          titre: "une quaestio en petit",
          t: [
            "**Utrum** : la vertu peut-elle s'enseigner ?",
            "**Videtur quod non** : on ne peut enseigner que ce dont on connaît le procédé, or on ne connaît aucun procédé qui rende juste.",
            "**Sed contra** : on forme les enfants aux bonnes mœurs en les éduquant.",
            "**Respondeo** : il faut **distinguer** : on enseigne la connaissance du bien comme une science, mais l'habitude de bien agir se forme par l'exercice.",
            "**Ad primum** : l'objection vaut pour l'habitude, qui s'acquiert en agissant, mais non pour la connaissance du bien, qui s'apprend.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Concedo, nego, distinguo", t: "Le répondant **accorde** une prémisse, la **nie**, ou la **distingue** : « j'accorde dans un sens, je nie dans l'autre ». *Distinguo* est son arme maîtresse contre l'équivoque (voir le chapitre « Réfuter et répondre aux objections »)." },
            { titre: "Transeat, probo", t: "*Transeat* (« qu'elle passe ») : on laisse passer une prémisse sans l'accorder ni la nier, parce qu'elle n'importe pas à la conclusion. *Probo* : « je prouve », pour passer à la preuve d'une prémisse contestée." },
            { titre: "Instantia", t: "L'**instance** : l'objection qui consiste à montrer un cas où la règle générale échoue. C'est l'équivalent du naqḍ par contre-exemple." },
          ],
        },
        {
          b: "rem",
          titre: "des ressemblances, pas une identité",
          t: "Les rôles de l'opposant et du répondant ressemblent à ceux du questionneur et du répondant de la munāẓara, et le *concedo / nego* au manʿ ou à l'acceptation. Mais la disputatio se joue devant un **maître** qui détermine la question, alors que la munāẓara se joue entre deux parties qui s'arrêtent quand l'une cède. Pour les *obligationes* (jeux de cohérence où le répondant « s'oblige » à une hypothèse), voir le chapitre « Dialogue et dialectique ».",
        },
      ],
    },
    {
      id: "pratique",
      titre: "Les formats modernes et la préparation",
      blocs: [
        {
          b: "h",
          t: "Quelques formats de débat",
        },
        {
          b: "p",
          t: "Un **format** fixe les équipes, l'ordre des prises de parole, leur durée et la manière de juger. Connaître le format, c'est savoir **quels coups sont permis et quand**. Voici les plus répandus (les durées et détails varient d'un tournoi à l'autre) :",
        },
        {
          b: "cartes",
          items: [
            { titre: "Parlementaire britannique", t: "Quatre équipes de deux : gouvernement et opposition d'**ouverture**, gouvernement et opposition de **clôture**. Chaque orateur parle environ sept minutes ; les autres peuvent proposer des **points d'information** (interpellations brèves) pendant le discours. Les quatre équipes sont classées." },
            { titre: "Karl Popper", t: "Deux équipes de trois, une pour et une contre. Les discours alternent avec des **interrogations croisées** : les questions y ont une vraie place, à côté des discours." },
            { titre: "World Schools", t: "Deux équipes de trois, avec des discours de fond, des points d'information et un **discours de réplique** final par équipe." },
            { titre: "Lincoln-Douglas", t: "Un contre un, souvent sur une question de **valeur**. Le nom vient des débats de 1858 entre Abraham Lincoln et Stephen Douglas, candidats au Sénat de l'Illinois." },
            { titre: "Oxford", t: "Une motion, des orateurs pour et contre, puis un **vote de la salle avant et après**. Gagne le camp qui a fait **le plus bouger** les voix." },
          ],
        },
        {
          b: "h",
          t: "Préparer un débat",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Lire la motion** : quel est l'état de cause (fait, définition, valeur, politique) ? Qui doit prouver quoi ? Reformule-la en une phrase.",
            "**Définir les termes** de façon raisonnable : une définition trop étroite pour gagner est une faute (voir « Les sophismes : les reconnaître, y répondre »).",
            "**Fixer les critères** : au nom de quoi juge-t-on ? Sécurité, liberté, justice, efficacité ? Le critère qu'on impose gagne une grande part du débat.",
            "**Choisir deux à quatre arguments solides** plutôt que dix fragiles. Pour chacun : la thèse, la raison, le garant, la preuve (voir « Construire un argument »).",
            "**Écrire le meilleur plaidoyer de l'adversaire**, de bonne foi. Aristote recommande de s'exercer à argumenter des deux côtés d'une question (*Topiques* VIII) : qui n'a pas affronté ses objections perd pied à la première.",
            "**Préparer les réponses** à ces objections, et les **questions** qu'on posera.",
            "**Rassembler des sources vérifiables** : si tu rapportes, l'authenticité. Un chiffre non sourçable est une faiblesse.",
            "**Chronométrer et répéter** : savoir ce qu'on peut dire en deux minutes, et ce qu'on sacrifie.",
          ],
        },
        {
          b: "rem",
          titre: "annoncer son plan",
          t: "Dans un discours de débat, dis ce que tu vas faire (« j'ai deux arguments ») et **étiquette** chaque argument par une phrase courte. Un juge, un public, un adversaire qui retient mal te suivront mieux, et pourront te citer. C'est la **disposition** de la rhétorique, que le chapitre « Persuader : rhétorique et nouvelle rhétorique » détaille.",
        },
      ],
    },
    {
      id: "interrogatoire",
      titre: "Le contre-interrogatoire, le temps, la mitraille",
      blocs: [
        {
          b: "def",
          titre: "contre-interrogatoire",
          t: "Le **contre-interrogatoire** (en anglais *cross-examination*) est une suite de **questions brèves** posées à l'adversaire pour lui faire prendre des **engagements** (voir « Dialogue et dialectique » pour la notion d'engagement) qu'on exploitera dans son propre discours. On n'y cherche pas à **apprendre**, mais à **fixer**. Socrate le pratique dans le *Gorgias* de Platon, en poussant son interlocuteur à des concessions dont il montre ensuite l'incompatibilité.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Des questions fermées** (oui, non, ou un choix précis). « Pourquoi ? » ouvre la porte à un discours.",
            "**Une idée par question.** Deux idées permettent de répondre à la plus facile.",
            "**Brièveté** : ta question doit tenir en une phrase.",
            "**La marche d'escalier** : des concessions faciles et successives, dont la dernière est la conséquence qu'on veut.",
            "**Ne pas demander la conclusion** : l'adversaire la nierait. Garde-la pour ton discours.",
            "**Ne pose pas de question dont tu ne sais pas comment elle peut mal tourner.** Les avocats le disent depuis longtemps : une question dont toute réponse te sert est une bonne question.",
            "**Contrôler poliment** : « Ma question était : oui ou non ? » ; reprendre ses mots exacts.",
          ],
        },
        {
          b: "ex",
          titre: "une marche d'escalier",
          t: [
            "Motion : « Les trottinettes en location devraient être interdites en centre-ville. » Une interrogation côté « pour » :",
            "« Vous reconnaissez que la sécurité des piétons est un but légitime ? » Oui.",
            "« Qu'une trottinette abandonnée sur un trottoir gêne le passage ? » Oui.",
            "« Qu'à ce jour, aucune mesure ne garantit qu'elles soient rangées ? » Non, pas à ma connaissance.",
            "Le discours reprend alors : « mon adversaire a **admis** que la sécurité des piétons compte, que ces engins gênent le passage et qu'aucune mesure ne garantit leur rangement. »",
          ],
        },
        {
          b: "h",
          t: "Le dilemme",
        },
        {
          b: "def",
          titre: "dilemme",
          t: "Un **dilemme** met l'adversaire devant une alternative dont chaque branche lui coûte : « Ou bien A, et alors C₁ ; ou bien non-A, et alors C₂. » Il n'est probant que si **l'alternative est complète** (aucune troisième voie) et si **chaque branche mène bien** à sa conséquence. Une alternative incomplète est un **faux dilemme** (voir « Les sophismes : les reconnaître, y répondre »). C'est le cas simple du sabr wa taqsīm, où l'on énumère toutes les branches.",
        },
        {
          b: "p",
          t: "Les parades (passer entre les cornes, saisir le dilemme par les cornes, bâtir un contre-dilemme, ou assumer une branche) sont développées dans le chapitre « Réfuter et répondre aux objections » ; on y trouve aussi l'histoire du procès de Protagoras.",
        },
        {
          b: "piege",
          titre: "la question complexe",
          t: "« As-tu cessé de tricher ? » contient une **présupposition** (tu as triché) : répondre « oui » ou « non » l'accepte. Quand on te pose une question fermée dont le présupposé est contestable, **refuse la forme** : « Je ne peux pas répondre par oui ou par non, car la question suppose que… ; ce n'est pas le cas. » Dans la munāẓara, c'est un manʿ porté sur la question.",
        },
        {
          b: "h",
          t: "Répondre à un contre-interrogatoire",
        },
        {
          b: "p",
          t: "Réponds **brièvement**, mais ne te laisse pas enfermer : ajoute une phrase de précision quand le oui ou le non fausserait ta pensée (« oui, et cela ne signifie pas que… »). Chaque concession a un prix, parce qu'elle sera citée contre toi : réfléchis avant d'accorder une prémisse (c'est la prudence du répondant dans le jeu des *Topiques*). Dis non quand c'est non ; dis « je ne sais pas » quand c'est vrai.",
        },
        {
          b: "h",
          t: "Gérer le temps",
        },
        {
          b: "p",
          t: "Le temps est une ressource, et on ne peut pas tout dire. **Hiérarchise** : quel est le point d'achoppement (le *crux*) où se gagne le débat ? Consacre-lui la plus grande part. **Réserve** une marge pour répondre à ce qui vient d'être dit. **Sacrifie** les arguments faibles plutôt que de les expédier : un argument bâclé affaiblit ceux qui l'entourent. Et **finis** : une conclusion en une phrase vaut mieux qu'un discours coupé en plein milieu.",
        },
        {
          b: "def",
          titre: "la mitraille d'arguments (Gish gallop)",
          t: "La **mitraille** est une manière de parler vite pour lancer un grand nombre d'arguments, souvent faibles, qu'on ne peut pas tous réfuter dans le temps imparti. Le nom, *Gish gallop*, a été proposé par Eugenie Scott en 1994, d'après les débats de Duane Gish. L'asymétrie est réelle : le principe de Brandolini (2013) observe qu'il faut bien plus d'efforts pour réfuter une sottise que pour l'énoncer.",
        },
        {
          b: "liste",
          items: [
            "**Refuser de courir** : annonce que tu ne répondras pas à tout, et que cela ne vaut pas concession.",
            "**Regrouper** : range les arguments en deux ou trois familles (même erreur, même présupposé) et réponds à chaque famille.",
            "**Demander l'argument le plus fort** : « lequel tenez-vous pour le plus solide ? » Réfute-le seul.",
            "**Montrer le schéma** : si tous reposent sur le même présupposé, c'est lui qu'il faut attaquer.",
            "**Exiger les sources** d'un ou deux chiffres, au hasard : si ces chiffres ne tiennent pas, le reste est suspect.",
            "**Expliquer au tiers** pourquoi l'on procède ainsi : la règle d'équité vaut aussi pour le public.",
          ],
        },
      ],
    },
    {
      id: "stratagemes",
      titre: "Les stratagèmes de mauvaise foi, et leurs parades",
      blocs: [
        {
          b: "histoire",
          titre: "Schopenhauer et la dialectique éristique",
          t: "Arthur Schopenhauer rédigea vers 1830-1831 un traité sur l'**éristique** (*Eristische Dialektik*), publié après sa mort et souvent connu sous le titre *L'art d'avoir toujours raison*. Il y distingue la **logique** et la **dialectique** (qui cherchent la vérité) de l'**éristique**, art de **paraître avoir raison** quelle que soit la vérité. Il y recense **trente-huit stratagèmes**. Le catalogue a une double utilité : il aide à **reconnaître** les manœuvres de l'adversaire, et à ne pas s'en servir soi-même.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'extension", t: "Exagérer la thèse de l'adversaire (« tu dis donc que tous… ») pour la rendre insoutenable. **Parade** : reformuler précisément sa thèse (« je n'ai pas dit tous ») et refuser le mot ajouté." },
            { titre: "L'homonymie", t: "Jouer sur un mot à plusieurs sens pour passer d'une idée à une autre. **Parade** : demander la définition (istifsār), distinguer les sens, et vérifier que l'argument tient dans chacun." },
            { titre: "La colère provoquée", t: "Irriter l'adversaire pour qu'il perde son jugement. **Parade** : ne pas mordre ; dire calmement le point de désaccord et continuer." },
            { titre: "Les questions en désordre", t: "Poser les questions dans un ordre qui cache où l'on va. **Parade** : noter les questions, demander à quoi elles mènent, refuser de s'engager à l'aveugle." },
            { titre: "La diversion", t: "Changer de sujet quand on est en difficulté. **Parade** : « revenons à la question » ; rappeler l'état de cause (taḥrīr maḥall al-nizāʿ)." },
            { titre: "La catégorie odieuse", t: "Classer la thèse dans une catégorie détestée (« c'est du populisme »). **Parade** : séparer l'étiquette de l'argument ; demander en quoi cette classe est mauvaise et pourquoi la thèse en fait partie ; ajouter : « même si c'était le cas, est-elle fausse ? »" },
            { titre: "L'autorité détournée", t: "Citer une autorité hors de son domaine ou sans l'avoir lue. **Parade** : appliquer la maxime : si tu rapportes, l'authenticité ; demander la citation exacte, la compétence, l'accord des autres experts." },
            { titre: "Le flot de paroles", t: "Noyer l'adversaire sous le jargon ou le verbiage. **Parade** : « reformule ton argument en une phrase » ; ne pas feindre de comprendre." },
            { titre: "La victoire proclamée", t: "Déclarer qu'on a gagné (« donc c'est établi ») avant de l'avoir prouvé. **Parade** : refuser, et résumer ce qui est vraiment acquis." },
            { titre: "L'attaque personnelle (le trente-huitième)", t: "Quand on perd sur le fond, attaquer la personne. **Parade** : ne pas se défendre sur le terrain de l'autre, rappeler que cela ne touche pas la thèse ; si l'ethos est vraiment en cause (un intérêt caché), le dire comme un fait, non comme une insulte." },
          ],
        },
        {
          b: "piege",
          titre: "dénoncer trop vite est aussi un stratagème",
          t: "Crier « stratagème ! » ou « sophisme ! » à la première difficulté est le coup qu'on appelle, dans « Dialogue et dialectique », l'*appel au sophisme*. Nomme la manœuvre par ce qu'elle **fait** (« tu changes de sujet », « tu me fais dire ce que je n'ai pas dit »), plutôt que par une étiquette savante, et **montre** en quoi elle gêne le débat. Les étiquettes se discutent, les faits se constatent.",
        },
        {
          b: "rem",
          titre: "la parade générale",
          t: "Tous ces stratagèmes ont une parade commune : **revenir à la question**, calmement, en indiquant ce qui a changé. C'est là le rôle du taḥrīr maḥall al-nizāʿ : un débat sain est un débat où l'on peut, à tout moment, dire « voici ce que nous discutons ».",
        },
      ],
    },
    {
      id: "ethique",
      titre: "L'éthique du débat et les indications du Coran",
      blocs: [
        {
          b: "p",
          t: "Toutes les règles qui précèdent supposent une **éthique**. Sans elle, le meilleur manuel ne produit que de plus habiles disputeurs. Les manuels de munāẓara la placent dès la définition : le but est que le **vrai apparaisse**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La sincérité", t: "Ne soutiens pas ce que tu crois faux **sans le dire**. Dans un format où le camp est imposé (tirage au sort), la règle du jeu est connue de tous : c'est un exercice, non un mensonge. Dans une discussion réelle, elle ne l'est pas : parle selon ta pensée." },
            { titre: "L'équité (inṣāf)", t: "**Rendre à l'autre ce qui lui est dû** : exposer sa thèse sous sa meilleure forme (principe de charité, voir « Réfuter et répondre aux objections »), reconnaître un bon argument quand il tombe, le laisser parler. L'*inṣāf* est l'attitude de qui juge sa propre cause comme il jugerait celle d'un autre." },
            { titre: "Que la vérité paraisse, de n'importe quelle bouche", t: "On rapporte d'al-Shāfiʿī qu'il disait n'avoir jamais discuté avec quelqu'un sans désirer que Dieu fasse paraître la vérité sur sa langue ou sur la mienne. Le mot a circulé sous plusieurs formes ; l'idée reste : le gagnant, c'est le vrai. On cite aussi, avec des réserves sur l'authenticité de la lettre qui le contient, le mot attribué à ʿUmar : revenir à la vérité vaut mieux que s'obstiner dans l'erreur." },
            { titre: "Savoir dire « je ne sais pas »", t: "*Lā adrī.* Une anecdote célèbre, transmise avec des variantes, montre Mālik ibn Anas répondant « je ne sais pas » à un grand nombre des questions d'un visiteur venu de loin. Dire qu'on ne sait pas **protège la confiance** : l'ethos de celui qui reconnaît ses limites est plus solide que celui qui bluffe (voir « Persuader »). Et « je ne sais pas encore, je vérifie » est une réponse complète." },
            { titre: "La retenue", t: "On discute des **idées**, pas des personnes. Garder le ton posé n'affaiblit pas l'argument ; c'est, selon le Coran, la manière même de discuter (16:125)." },
          ],
        },
        {
          b: "h",
          t: "Les indications du Coran",
        },
        {
          b: "p",
          t: "Quatre versets servent de repères. On les cite avec leur texte arabe, leur traduction et leur référence (sourate:verset) ; le commentaire n'engage ici que la **lecture des règles de la discussion**, non l'exégèse des savants.",
        },
        {
          b: "ex",
          titre: "16:125, trois manières d'appeler",
          t: [
            "ٱدْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِٱلْحِكْمَةِ وَٱلْمَوْعِظَةِ ٱلْحَسَنَةِ وَجَٰدِلْهُم بِٱلَّتِى هِىَ أَحْسَنُ إِنَّ رَبَّكَ هُوَ أَعْلَمُ بِمَن ضَلَّ عَن سَبِيلِهِۦ وَهُوَ أَعْلَمُ بِٱلْمُهْتَدِينَ",
            "Traduction : « Appelle au chemin de ton Seigneur par la sagesse et la belle exhortation, et discute avec eux de la manière la plus belle. Ton Seigneur sait mieux qui s'est égaré de Son chemin, et Il connaît mieux ceux qui sont bien guidés. » (16:125)",
            "Le verset distingue **trois manières** (la sagesse, la belle exhortation, la discussion), et ajoute une exigence de **qualité** à la dernière : *allatī hiya aḥsan*, « la meilleure ». Les exégètes y lisent la courtoisie, la clarté, la preuve et l'absence d'injure. Ibn Rushd en donne une lecture logique, étudiée dans le chapitre « Persuader : rhétorique et nouvelle rhétorique ».",
          ],
        },
        {
          b: "ex",
          titre: "29:46, partir de ce qui est commun",
          t: [
            "وَلَا تُجَٰدِلُوٓا۟ أَهْلَ ٱلْكِتَٰبِ إِلَّا بِٱلَّتِى هِىَ أَحْسَنُ إِلَّا ٱلَّذِينَ ظَلَمُوا۟ مِنْهُمْ وَقُولُوٓا۟ ءَامَنَّا بِٱلَّذِىٓ أُنزِلَ إِلَيْنَا وَأُنزِلَ إِلَيْكُمْ وَإِلَٰهُنَا وَإِلَٰهُكُمْ وَٰحِدٌ وَنَحْنُ لَهُۥ مُسْلِمُونَ",
            "Traduction : « Ne discutez avec les gens du Livre que de la meilleure manière, sauf avec ceux d'entre eux qui ont commis l'injustice. Et dites : “Nous croyons à ce qui nous a été révélé et à ce qui vous a été révélé ; notre Dieu et votre Dieu sont un, et c'est à Lui que nous nous soumettons.” » (29:46)",
            "Deux leçons pratiques. D'abord, on **part de ce qu'on a en commun** avant de discuter ce qui divise : c'est le travail de l'accord préalable et du taḥrīr. Ensuite, la règle de la meilleure manière **n'est pas inconditionnelle** : le verset fait une exception pour ceux qui ont commis l'injustice, ce que les commentateurs entendent diversement (agression, refus obstiné de toute raison).",
          ],
        },
        {
          b: "ex",
          titre: "2:111, la charge de la preuve",
          t: [
            "وَقَالُوا۟ لَن يَدْخُلَ ٱلْجَنَّةَ إِلَّا مَن كَانَ هُودًا أَوْ نَصَٰرَىٰ تِلْكَ أَمَانِيُّهُمْ قُلْ هَاتُوا۟ بُرْهَٰنَكُمْ إِن كُنتُمْ صَٰدِقِينَ",
            "Traduction : « Ils ont dit : “Nul n'entrera au Paradis s'il n'est juif ou chrétien.” Ce sont là leurs vains souhaits. Dis : “Apportez votre preuve, si vous êtes véridiques.” » (2:111)",
            "Le verset pose le principe : **qui affirme doit prouver**. Une thèse sans preuve est qualifiée de « vain souhait » (*amānī*). *Burhān* est la preuve au sens fort ; l'exigence s'applique ici à l'adversaire, mais la règle vaut pour tous, y compris pour soi : c'est la maxime « si tu affirmes, la preuve ». La demande de preuve est le manʿ.",
          ],
        },
        {
          b: "ex",
          titre: "2:258, le débat d'Abraham avec le roi",
          t: [
            "أَلَمْ تَرَ إِلَى ٱلَّذِى حَآجَّ إِبْرَٰهِۦمَ فِى رَبِّهِۦٓ أَنْ ءَاتَىٰهُ ٱللَّهُ ٱلْمُلْكَ إِذْ قَالَ إِبْرَٰهِۦمُ رَبِّىَ ٱلَّذِى يُحْىِۦ وَيُمِيتُ قَالَ أَنَا۠ أُحْىِۦ وَأُمِيتُ قَالَ إِبْرَٰهِۦمُ فَإِنَّ ٱللَّهَ يَأْتِى بِٱلشَّمْسِ مِنَ ٱلْمَشْرِقِ فَأْتِ بِهَا مِنَ ٱلْمَغْرِبِ فَبُهِتَ ٱلَّذِى كَفَرَ وَٱللَّهُ لَا يَهْدِى ٱلْقَوْمَ ٱلظَّٰلِمِينَ",
            "Traduction : « N'as-tu pas vu celui qui disputa avec Abraham au sujet de son Seigneur, parce que Dieu lui avait donné la royauté ? Quand Abraham dit : “Mon Seigneur est Celui qui donne la vie et la mort”, il dit : “Moi, je donne la vie et la mort.” Abraham dit : “Dieu fait venir le soleil de l'orient ; fais-le venir, toi, de l'occident.” Alors le mécréant resta confondu. Dieu ne guide pas les gens injustes. » (2:258)",
            "Le verset ne nomme pas le roi ; les commentateurs l'identifient le plus souvent à Nimrod. On y lit couramment une **leçon de munāẓara** : Abraham avance une thèse (le pouvoir de donner la vie et la mort) ; le roi répond par une **équivoque**, en prétendant faire cela lui aussi (en graciant ou en exécutant) ; Abraham ne s'attarde pas à démêler l'équivoque, il **change de preuve** pour une plus nette que l'adversaire ne peut pas détourner. Les savants discutent si ce changement est un *intiqāl* fautif ; on y voit le plus souvent un choix de la preuve **la plus claire**, non une fuite.",
            "Le verset enseigne aussi que **gagner l'argument ne convertit pas toujours** : « Dieu ne guide pas les gens injustes ».",
          ],
        },
        {
          b: "retenir",
          t: [
            "Avant d'argumenter, **fixer l'état de cause** : fait, définition, qualité, procédure ; en arabe, taḥrīr maḥall al-nizāʿ. Un désaccord verbal se dissout par la distinction.",
            "Dans la munāẓara, le répondant prouve, le questionneur éprouve : **manʿ** (refuser une prémisse, avec ou sans sanad), **naqḍ** (détaillé ou global), **muʿāraḍa** (contre-preuve, qui renverse la charge). Fautes : **mukābara**, **ghaṣb**. Maxime : si tu rapportes, l'authenticité ; si tu affirmes, la preuve.",
            "Le jadal des juristes éprouve la cause d'une analogie (manʿ, naqḍ, qalb, farq, qawl bi-l-mūjab) ; la disputatio suit la forme *utrum, videtur quod, sed contra, respondeo, ad primum*.",
            "Préparer, c'est écrire le meilleur plaidoyer adverse ; interroger, c'est fixer des engagements par des questions fermées ; face à la mitraille, regrouper et exiger l'argument le plus fort ; face aux stratagèmes, revenir à la question.",
            "L'éthique est la condition : sincérité, équité (inṣāf), le vrai avant la victoire, « je ne sais pas » ; et, selon le Coran, la discussion « de la meilleure manière ».",
          ],
        },
      ],
    },
  ],
  exercices: ([
    // Niveau 1
    qcm("d1", 1, ["nature", "manuels"], "Quel est, selon la définition des manuels, le but de la munāẓara ?", [
      o("Faire apparaître la vérité par l'examen de deux côtés.", "C'est la définition même : un regard attentif de deux parties sur le rapport entre deux choses, pour que le vrai apparaisse.", true),
      o("Réduire l'adversaire au silence à tout prix.", "C'est le but de l'éristique, que les manuels blâment (mirāʾ, mukābara)."),
      o("Plaire à un public pour obtenir son vote.", "Convaincre un tiers est le but d'un débat de tribune, pas de la munāẓara comme la définissent les manuels."),
    ]),
    qcm("d2", 1, ["etats"], "Camille a-t-il pris le vélo de Noé ? Dans quel état de cause est cette question ?", [
      o("La qualité.", "La qualité demande si l'acte est excusable ou juste ; ici on ne sait même pas si l'acte a eu lieu."),
      o("Le fait.", "On demande si la chose a eu lieu. On discute des preuves, des témoins, des indices.", true),
      o("La procédure.", "La procédure porte sur le tribunal ou le cadre, pas sur l'événement."),
      o("La définition.", "La définition suppose les faits établis et porte sur le nom de l'acte."),
    ]),
    vf("d3", 1, ["roles", "man"], "Le questionneur qui refuse une prémisse (manʿ) doit prouver que la prémisse est fausse.", false, "Non : il suffit de la refuser. C'est au répondant de justifier. Le questionneur n'a de preuve à donner que s'il passe à la muʿāraḍa."),
    qcm("d4", 1, ["formats"], "D'où le format de débat « Lincoln-Douglas » tire-t-il son nom ?", [
      o("D'un manuel d'éloquence britannique du XIXᵉ siècle.", "Aucun manuel de ce nom ; le format se réfère à deux hommes politiques américains."),
      o("Des débats de 1858 entre deux candidats au Sénat de l'Illinois.", "Abraham Lincoln et Stephen Douglas s'étaient affrontés dans une série de débats célèbres en 1858.", true),
      o("D'une théorie de l'argumentation de deux logiciens.", "Ce ne sont pas des logiciens, mais des hommes politiques."),
    ]),
    nb("d5", 1, ["stratagemes"], "Combien de stratagèmes Schopenhauer recense-t-il dans son traité d'éristique ?", 38, "Trente-huit : de l'extension de la thèse à l'attaque personnelle, qui est le dernier."),
    qcm("d6", 1, ["coran"], "Quel verset ordonne à l'adversaire : « Apportez votre preuve, si vous êtes véridiques » ?", [
      o("16:125.", "Ce verset parle de sagesse, d'exhortation et de discussion de la meilleure manière."),
      o("2:111.", "C'est la demande de burhān face à une prétention sans preuve.", true),
      o("29:46.", "Ce verset règle la manière de discuter avec les gens du Livre."),
    ]),
    vf("d7", 1, ["disputatio"], "Dans la forme écrite de la quaestio, les objections (videtur quod) viennent avant la réponse du maître (respondeo).", true, "Ordre classique : utrum, videtur quod, sed contra, respondeo, puis la réponse à chaque objection."),
    // Niveau 2
    qcm("d8", 2, ["etats"], "Dans un débat, X dit : « Ce n'est pas un vol, c'est un emprunt. » Quel état de cause est en jeu ?", [
      o("Le fait.", "X ne nie pas que l'objet ait été pris."),
      o("La définition.", "L'acte est reconnu ; on se dispute sur le nom qui convient.", true),
      o("La procédure.", "Personne ne conteste le cadre du jugement."),
    ]),
    qcm("d9", 2, ["man"], "« Je n'accorde pas que tous les corbeaux soient noirs : prouve-le. » Quel coup de la munāẓara est-ce ?", [
      o("La muʿāraḍa.", "La muʿāraḍa établirait la thèse contraire par une preuve propre."),
      o("Le manʿ.", "Le questionneur refuse la prémisse et demande la preuve, sans prouver le contraire.", true),
      o("Le naqḍ global.", "Le naqḍ montre que la forme de la preuve produirait un résultat faux ; ici on refuse seulement une prémisse."),
    ]),
    qcm("d10", 2, ["muaraada"], "Établir, par une preuve propre, la thèse contraire de celle du répondant : comment s'appelle ce coup ?", [
      o("Le manʿ.", "Il demande seulement la preuve."),
      o("L'istifsār.", "Il demande seulement des précisions."),
      o("La muʿāraḍa.", "C'est la contre-preuve : le questionneur devient prétendant et prend la charge de la preuve.", true),
    ]),
    qcm("d11", 2, ["fautes"], "Quelqu'un refuse d'admettre que « le tout est plus grand que sa partie », et répète « je n'accorde pas » sans raison. Quelle faute commet-il ?", [
      o("Le ghaṣb.", "Le ghaṣb est l'usurpation du rôle de l'autre, pas le refus d'une évidence."),
      o("La mukābara.", "Refuser ce qui est évident, c'est de l'obstination sans raison.", true),
      o("L'intiqāl.", "L'intiqāl est le changement de preuve en cours de discussion."),
    ]),
    vf("d12", 2, ["nizaa", "etats"], "Dans l'exemple de l'écureuil de William James, le désaccord sur « tourner autour » est verbal : il disparaît dès qu'on distingue les deux sens du mot.", true, "Les deux camps s'accordent sur les faits (positions de l'homme et de l'animal) et se disputent sur le sens de « tourner autour »."),
    qcm("d13", 2, ["interrogatoire"], "Laquelle de ces questions convient le mieux à un contre-interrogatoire ?", [
      o("« Que pensez-vous de la sécurité routière ? »", "Question ouverte : elle laisse l'adversaire développer."),
      o("« Pourquoi pensez-vous cela ? »", "« Pourquoi ? » ouvre la porte à un discours plutôt qu'à un engagement."),
      o("« Reconnaissez-vous que la vitesse est la première cause des accidents mortels ? »", "Question fermée, sur une seule idée : on obtient un oui ou un non utilisable.", true),
    ]),
    qcm("d14", 2, ["stratagemes"], "Quelqu'un dit : « Tu veux donc supprimer toute liberté ! » alors que tu as proposé une règle précise. Quelle est la meilleure parade ?", [
      o("Se mettre en colère pour montrer que c'est faux.", "La colère est le but d'un autre stratagème, et te ferait perdre ton calme."),
      o("Reformuler précisément ta thèse et refuser le mot « toute ».", "Ce stratagème exagère la thèse (extension). Tu rétablis ce que tu as vraiment dit.", true),
      o("Accepter la reformulation pour avancer.", "Accepter engage sur une thèse que tu n'as pas soutenue."),
    ]),
    vf("d15", 2, ["ethique"], "Dire « je ne sais pas » dans un débat est une faute qui affaiblit toujours celui qui parle.", false, "Non : reconnaître ses limites protège la confiance. L'anecdote de Mālik et les manuels le valorisent."),
    // Niveau 3
    qcm("d16", 3, ["naqd"], "Pour réfuter la preuve « ce qui plaît aux foules est vrai, donc cela est vrai », tu réponds : « avec cette forme, on prouverait que telle erreur répandue est vraie. » Sans désigner de prémisse. Quel coup ?", [
      o("Un naqḍ global (ijmālī).", "Tu montres que la forme de la preuve engendrerait un résultat faux, sans dire où elle pèche.", true),
      o("Un manʿ avec sanad.", "Le manʿ vise une prémisse précise ; ici tu n'en désignes aucune."),
      o("Un qawl bi-l-mūjab.", "Tu n'acceptes pas la conséquence : tu contestes la preuve."),
      o("Une muʿāraḍa.", "Tu n'établis pas la thèse contraire par une preuve propre."),
    ]),
    qcm("d17", 3, ["man", "roles"], "Le questionneur refuse une prémisse et ajoute : « car j'ai vu un cas où elle échoue ». Comment s'appelle cet ajout ?", [
      o("Un sanad (un appui du manʿ).", "Il rend la prémisse douteuse sans prétendre prouver sa négation.", true),
      o("Une muʿāraḍa.", "La muʿāraḍa établit la thèse contraire, ce qui change la charge de la preuve."),
      o("Une mukābara.", "Il y a une raison avancée : ce n'est pas du refus gratuit."),
    ]),
    vf("d18", 3, ["fautes", "roles"], "Tant que le questionneur se borne à demander, refuser ou objecter, il n'a rien à prouver ; s'il bâtit sa propre thèse, il change de rôle et en assume la charge.", true, "Le partage est le cœur de la munāẓara : la charge de la preuve suit le rôle. Sortir de son rôle sans en assumer la charge est la faute que les manuels rangent sous le ghaṣb."),
    qcm("d19", 3, ["manuels"], "Lequel de ces auteurs de manuels de munāẓara appartient à la tradition ottomane tardive (XVIIIᵉ siècle) ?", [
      o("ʿAḍud al-Dīn al-Ījī.", "Mort en 756/1355 : XIVᵉ siècle."),
      o("Sājaqlīzāde.", "Mort en 1145/1732 : c'est le plus tardif des quatre auteurs classiques.", true),
      o("Shams al-Dīn al-Samarqandī.", "Il est bien antérieur : vers 1300."),
    ]),
    qcm("d20", 3, ["jadal"], "Que fait celui qui pratique le qawl bi-l-mūjab ?", [
      o("Il nie la conséquence de la preuve.", "Au contraire : il l'accepte."),
      o("Il accepte ce que la preuve entraîne, mais soutient que cela ne touche pas la thèse en litige.", "C'est cela : on concède la conséquence pour montrer qu'elle ne sert pas.", true),
      o("Il retourne la preuve pour prouver le contraire.", "C'est le qalb."),
    ]),
    qcm("d21", 3, ["disputatio"], "Dans la disputatio, un répondant dit : « Distinguo. » Que fait-il ?", [
      o("Il accorde la prémisse en bloc.", "Cela se dit « concedo »."),
      o("Il refuse de répondre.", "Distinguer est une réponse : on précise dans quel sens on accorde et dans quel sens on nie."),
      o("Il accorde la prémisse dans un sens et la nie dans l'autre.", "C'est l'arme du répondant contre l'équivoque : j'accorde dans un sens, je nie dans l'autre.", true),
    ]),
    qcm("d22", 3, ["preparation"], "Quelle est la première étape de préparation d'un débat ?", [
      o("Écrire sa conclusion.", "On ne peut écrire la conclusion avant de savoir ce qu'on discute."),
      o("Lire la motion et en dégager l'état de cause.", "Savoir si la question porte sur le fait, la définition, la valeur ou la politique oriente tout le reste.", true),
      o("Collecter des chiffres.", "Les chiffres viennent après qu'on sait ce qu'il faut prouver."),
    ]),
    qcm("d23", 3, ["temps"], "Ton adversaire lance dix arguments en deux minutes. Quelle est la meilleure réponse ?", [
      o("Répondre à chacun, aussi vite que lui.", "Tu perds : tu n'as pas le temps de les réfuter et tu cours après lui."),
      o("Regrouper les arguments en familles et réfuter le plus solide.", "C'est la parade contre la mitraille : on choisit où se joue le débat.", true),
      o("Ignorer tout ce qu'il a dit.", "Ignorer peut passer pour une concession ; il faut au moins expliquer ce choix."),
    ]),
    qcm("d24", 3, ["etats"], "Dans un échange, A : « Oui, j'ai pris l'argent ; c'était pour payer les soins d'un voisin. » Quel état de cause occupe A ?", [
      o("La qualité : il admet le fait et plaide la justification.", "Les faits ne sont pas niés ; A plaide les motifs et les circonstances.", true),
      o("Le fait.", "A admet le fait."),
      o("La procédure.", "A ne conteste pas le cadre du jugement."),
    ]),
    qcm("d25", 3, ["coran", "etats"], "Dans 2:258, quand le roi dit « moi aussi je donne la vie et la mort », que fait Abraham ?", [
      o("Il renonce à son argument.", "Il ne renonce pas : il en donne un autre."),
      o("Il avance un autre argument, plus net, que le roi ne peut pas détourner.", "L'argument du soleil qu'il faut faire lever de l'occident coupe court à l'équivoque sur « donner la vie ».", true),
      o("Il attaque la personne du roi.", "Le verset ne dit rien de tel."),
    ]),
    vf("d26", 3, ["dilemme"], "Un dilemme n'est probant que si l'alternative qu'il pose est exhaustive : sinon c'est un faux dilemme.", true, "Si une troisième voie existe, la parade « passer entre les cornes » s'applique et le dilemme tombe."),
    qcm("d27", 3, ["preparation"], "Que recommande Aristote, au livre VIII des Topiques, pour se préparer à soutenir une thèse ?", [
      o("S'exercer à argumenter des deux côtés, donc contre sa propre thèse aussi.", "Qui n'a pas affronté sa thèse ne connaît pas ses objections.", true),
      o("L'énoncer sans l'argumenter.", "Ce n'est pas un conseil d'Aristote."),
      o("L'abandonner si elle est contestable.", "Aristote ne dit pas cela."),
    ]),
    // Niveau 4
    qcm("d28", 4, ["dilemme", "interrogatoire"], "L'adversaire te propose : « Ou bien tu admets que la loi est injuste, ou bien tu admets qu'elle doit être appliquée sans exception. » Tu réponds qu'on peut la juger juste et prévoir des exceptions. Quelle parade utilises-tu ?", [
      o("Saisir par les cornes.", "Tu n'as pas accepté l'une des branches."),
      o("Bâtir un contre-dilemme.", "Tu n'as pas opposé de dilemme de conclusion contraire."),
      o("Passer entre les cornes.", "Tu montres une troisième voie : l'alternative n'est pas exhaustive.", true),
    ]),
    qcm("d29", 4, ["stratagemes"], "À ta thèse, on répond : « C'est du populisme ! » Quelle parade est la meilleure ?", [
      o("Protester que tu n'es pas populiste.", "Tu acceptes que l'étiquette décide de la valeur de l'argument."),
      o("Demander en quoi la catégorie est mauvaise et si, même ainsi classée, la thèse serait fausse.", "On sépare l'étiquette de l'argument, ce qui oblige l'adversaire à argumenter.", true),
      o("Répondre en l'étiquetant à ton tour.", "Tu entrerais dans le même stratagème."),
    ]),
    qcm("d30", 4, ["naqd", "muaraada"], "Parmi ces affirmations, lesquelles sont justes ?", [
      o("La muʿāraḍa renverse la charge de la preuve vers le questionneur.", "Celui qui établit la thèse contraire doit la prouver.", true),
      o("Le naqḍ global désigne la prémisse fautive.", "C'est précisément ce qu'il ne fait pas : c'est le naqḍ détaillé qui désigne la prémisse fautive."),
      o("Le naqḍ montre que la preuve est présente là où la conclusion est fausse.", "C'est la définition même du naqḍ.", true),
      o("Le manʿ oblige le questionneur à prouver la négation de la prémisse.", "Il n'a rien à prouver : c'est au répondant de justifier."),
    ], true),
    vf("d31", 4, ["nizaa"], "Après le taḥrīr maḥall al-nizāʿ, les points déjà admis par les deux parties doivent être écartés de la discussion.", true, "On liste d'abord ce qui est admis, puis on se concentre sur ce qui est vraiment disputé."),
    qcm("d32", 4, ["fautes"], "Un débatteur cite un chiffre : « d'après une étude, 80 % des gens… », sans pouvoir donner la source. Quelle partie de la maxime des manuels est en cause ?", [
      o("« Si tu rapportes, l'authenticité » : il rapporte une donnée sans pouvoir montrer qu'elle est exacte.", "Le questionneur peut légitimement demander la source.", true),
      o("« Si tu affirmes, la preuve » : il avance une thèse sans preuve.", "La difficulté ici porte sur ce qu'il rapporte, pas sur sa thèse en tant que telle."),
      o("Aucune : un chiffre n'a pas à être sourcé.", "Un chiffre sans source est une faiblesse ; le questionneur peut l'exiger."),
    ]),
    qcm("d33", 4, ["formats"], "Dans un débat de type Oxford, comment désigne-t-on le vainqueur ?", [
      o("Celui qui a le plus de voix à la fin.", "Il faut comparer avec l'état initial de la salle."),
      o("L'équipe qui a fait le plus bouger les votes entre avant et après.", "On vote avant et après ; gagne le camp qui a progressé le plus.", true),
      o("Le camp choisi par un jury d'experts.", "Ce n'est pas le principe de ce format."),
    ]),
    qcm("d34", 4, ["ethique", "coran"], "Que montre 29:46 de la manière de commencer une discussion avec des gens du Livre ?", [
      o("On part de ce qu'on a en commun avant d'aborder ce qui divise.", "Le verset invite à dire « notre Dieu et votre Dieu sont un » : base commune.", true),
      o("On évite toute discussion.", "Le verset autorise la discussion, de la meilleure manière."),
      o("On discute de la même manière avec tous.", "Une exception est prévue pour ceux qui ont commis l'injustice."),
    ]),
    qcm("d35", 4, ["temps"], "Que dit le principe de Brandolini (2013) ?", [
      o("Il faut plus d'effort pour réfuter une sottise que pour l'énoncer.", "C'est l'asymétrie qui rend la mitraille efficace.", true),
      o("Les arguments faibles sont plus nombreux que les solides.", "Ce n'est pas ce que dit le principe."),
      o("Tout argument rapide est faux.", "Rien de tel ; seulement l'asymétrie d'effort."),
    ]),
    // Niveau 5
    qcm("d36", 5, ["man", "naqd", "muaraada"], "Dans l'ordre : (a) « Je n'accorde pas que tout ce qui est ancien soit vrai » ; (b) « Avec ta forme de preuve, on prouverait aussi que telle erreur ancienne est vraie » ; (c) « Je soutiens au contraire que le nouveau corrige l'ancien, et voici pourquoi ». Quels sont les trois coups ?", [
      o("naqḍ, manʿ, muʿāraḍa.", "(a) est un refus de prémisse, donc un manʿ, et non un naqḍ."),
      o("manʿ, naqḍ, muʿāraḍa.", "(a) refuse une prémisse (manʿ), (b) montre que la forme produit un résultat faux (naqḍ), (c) établit la thèse contraire par une preuve propre (muʿāraḍa).", true),
      o("muʿāraḍa, manʿ, naqḍ.", "L'ordre est faux : (c), qui prouve le contraire, est la muʿāraḍa, et ce n'est pas (a)."),
    ]),
    qcm("d37", 5, ["etats", "stratagemes"], "Un orateur, accusé d'avoir déplacé des fonds, répond d'abord : « Je n'ai rien déplacé », puis, quand une preuve est produite : « Ce n'est pas du détournement, c'est de la gestion. » Que s'est-il passé ?", [
      o("Il a changé d'état de cause : du fait à la définition, ce qui peut valoir aveu du fait.", "Le glissement du fait à la définition suppose le fait acquis.", true),
      o("Il a gardé le même état de cause.", "Il a quitté la négation du fait pour la discussion du nom."),
      o("Il a contesté la procédure.", "Il n'a pas contesté le cadre du jugement."),
    ]),
    qcm("d38", 5, ["jadal"], "Dans une analogie juridique, un objecteur dit : « Le cas de base et le cas à juger diffèrent sur un point pertinent : l'analogie ne tient pas. » Quelle objection est-ce ?", [
      o("Le farq.", "Il relève une différence pertinente entre les deux cas.", true),
      o("Le qalb.", "Le qalb montrerait que la même cause conduit à la conclusion contraire."),
      o("Le naqḍ de la cause.", "Le naqḍ montrerait un cas où la cause est présente et le jugement absent."),
      o("Le qawl bi-l-mūjab.", "Ce serait accepter la conséquence tout en la disant sans portée sur la thèse."),
    ]),
    qcm("d39", 5, ["interrogatoire", "stratagemes"], "« Avez-vous enfin cessé de falsifier vos chiffres ? Oui ou non. » Quelle est la réponse correcte ?", [
      o("« Oui. »", "Répondre oui admet que tu falsifiais."),
      o("« Non. »", "Répondre non admet que tu falsifies encore."),
      o("« Je ne peux pas répondre par oui ou non : la question suppose que j'ai falsifié, ce que je nie. »", "On refuse la présupposition de la question complexe, ce qui est légitime.", true),
    ]),
    qcm("d40", 5, ["nature", "ethique", "coran"], "Quel est le sens de la formule « de la manière la plus belle » (allatī hiya aḥsan) en 16:125 pour la pratique du débat ?", [
      o("Gagner par tous les moyens.", "C'est le contraire : la manière la plus belle interdit l'injure et les manœuvres."),
      o("Discuter avec courtoisie, clarté et preuve, plutôt qu'en querelle.", "C'est l'éthique du débat : la discussion y devient une recherche commune de la vérité, non une dispute.", true),
      o("Éviter toute opposition.", "Le verset ordonne de discuter, non de se taire."),
    ]),
  ] as Exercice[]),
};
