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
    { id: "bonne-foi", nom: "La bonne foi des deux partenaires : idéal platonicien, ruses, chicane du répondant, familiarité et ignorance" },
    { id: "rationnelle", nom: "La discussion rationnelle : engagement de toute thèse, conditions idéales, bénéfices, issues, cercle vicieux, limites" },
    { id: "vertus", nom: "Les vertus du débatteur honnête et les remèdes à la faillibilité" },
    { id: "livre8", nom: "Le vocabulaire grec de la stratégie dialectique (Topiques VIII)" },
    { id: "contester", nom: "Contester un acte de parole : vérité, sincérité, convenance, intelligibilité" },
    { id: "socio", nom: "Apprendre en confrontant : Vygotski et le conflit socio-cognitif" },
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
          titre: "munāẓara",
          t: "Dans la tradition arabe, les manuels définissent la **munāẓara** comme le regard attentif (naẓar) que **deux parties** portent, chacune de son côté, sur le **rapport entre deux choses**, afin de **faire apparaître la vérité**. La définition porte déjà son éthique : le but n'est pas de vaincre, mais que le vrai se montre. À côté d'elle, le **jadal** désigne l'art de l'argumentation à partir de ce qui est admis (voir le chapitre « Les cinq arts » de la logique « La logique arabe classique (manṭiq) »), qu'on loue ou qu'on blâme selon son but ; et le **mirāʾ**, la chicane, est ce que les moralistes condamnent.",
        },
        {
          b: "p",
          t: "Pourquoi débattre, si l'on sait qu'on ne convainc presque jamais l'adversaire ? Parce que le débat sert d'**épreuve** : une opinion qu'on n'a jamais eu à défendre contre une objection véritable se fige en dogme (c'est l'argument de John Stuart Mill, détaillé dans la section « La discussion rationnelle : conditions, bénéfices, limites »). On débat aussi pour le **tiers** qui écoute, et pour **clarifier** : on sort d'un bon débat en sachant mieux **pourquoi** on pense ce qu'on pense, et **où** passe le désaccord.",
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
          titre: "taḥrīr maḥall al-nizāʿ",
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
          b: "rem",
          titre: "s'entendre sur la chose, non sur le nom",
          t: "Platon formule l'exigence dans le *Sophiste* (218b-c). Avant d'enquêter sur le sophiste, l'Étranger propose d'en chercher une **définition** : on n'a en commun que le nom, et il faut s'entendre sur la chose par une définition plutôt que sur le nom seul. C'est l'ordre du désaccord verbal : on vérifie d'abord qu'on parle de la même chose.",
        },
        {
          b: "rem",
          titre: "sur quoi porte le « non » ?",
          t: [
            "Un même « non » peut viser quatre choses. Habermas, que Panis reprend, prend l'exemple de l'énoncé « Le Président est malade » : on peut en contester le **contenu** (« non, il n'est pas malade » : la vérité), la **sincérité** (« vous savez bien que c'est faux »), la **convenance** (« cela ne se dit pas en public » : la justesse de l'acte) ou l'**intelligibilité** (« je ne comprends pas ce que vous dites »).",
            "Pour le débatteur, c'est un outil de taḥrīr : avant de répondre, demande-toi lequel des quatre on te conteste, car chacun appelle une autre réponse (un fait, un gage de bonne foi, la justification de l'acte, une reformulation). Répondre par des faits à qui met en doute ta sincérité, c'est répondre à côté. La méthode est exposée dans « Construire un argument » (exemple « repérer une prétention : de combien de façons peut-on dire non ? ») et sa théorie dans le chapitre « Actes de langage, implicature et communication » (espace « Philosophie »).",
          ],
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
          b: "p",
          t: "L'idée de départ tient en une phrase : **celui qui affirme doit prouver ; celui qui doute peut se contenter de demander**. Tu la pratiques déjà sans le savoir.",
        },
        {
          b: "ex",
          titre: "la charge de la preuve à la maison",
          t: [
            "Ta sœur : « C'est toi qui as fini le chocolat. » Elle **affirme** : c'est à elle de prouver. Tu peux te contenter de demander : « Qu'est-ce qui te le fait dire ? »",
            "Elle répond : « L'emballage est dans ta corbeille. » Elle a donné une raison. Tu peux la **refuser** sans rien prouver : « Je n'accorde pas que cela prouve que je l'ai mangé : je l'ai ramassé dans la cuisine pour le jeter. » Tu n'as pas démontré ton innocence ; tu as rendu sa raison douteuse, et c'est à elle de la renforcer.",
            "Si tu lances : « C'est notre cousin qui l'a fini dimanche ! », tout change : tu **affirmes** à ton tour, et c'est à toi de prouver.",
            "Les manuels de munāẓara nomment ces gestes : réclamer la preuve d'une thèse avancée sans preuve, refuser une prémisse en donnant un appui (manʿ avec sanad), établir la thèse contraire (muʿāraḍa) ; tu aurais aussi pu demander une précision de sens (istifsār : « fini, tout le paquet ? »). La règle qui les relie : **la charge de la preuve suit le rôle**. On les reprend ci-dessous, un par un ; la charge de la preuve en général (présomption, renversement abusif) est traitée dans « Réfuter et répondre aux objections ».",
          ],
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
            { titre: "Manʿ (« refus ») : refuser et demander la preuve", t: "Dire de l'une des prémisses : « je ne l'accorde pas » (lā nusallim). Le questionneur **n'a pas à prouver le contraire** ; c'est au répondant de justifier. Il peut ajouter un **sanad** (appui) : une raison, un exemple qui rend la prémisse douteuse, sans prétendre établir sa négation." },
            { titre: "Naqḍ (« démolition ») : montrer que la preuve ne prouve pas", t:"Montrer que la preuve est **présente** là où la conclusion est **fausse** : la preuve produit alors un résultat qu'on sait faux, donc elle est défectueuse. La **réfutation globale** (naqḍ ijmālī) établit seulement que la preuve ne peut pas être bonne, sans dire où elle pèche ; certains auteurs parlent de **réfutation détaillée** (naqḍ tafṣīlī) quand on désigne la prémisse fautive, ce que d'autres rangent sous le manʿ (voir la remarque suivante)." },
            { titre: "Muʿāraḍa (« opposition ») : la contre-preuve", t:"Établir par **sa propre preuve** la thèse contraire, ou une thèse incompatible avec celle du répondant. La charge de la preuve passe alors au questionneur, devenu à son tour prétendant. On connaît aussi le **retournement** (qalb) : montrer que la preuve même du répondant prouve le contraire de ce qu'il veut." },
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
          b: "rem",
          titre: "pourquoi éprouver est plus facile que bâtir",
          t: "Les deux rôles ne sont pas également difficiles. Pour savoir si un prototype de voiture est sûr, on le lance contre un mur ; pour savoir si une assiette est solide, on essaie de la casser ; c'est dans l'épreuve qu'on voit si un ami est fidèle. Une chose n'est bonne que si **tout** en elle l'est, et un seul défaut suffit à la rendre mauvaise : l'adage scolastique dit *bonum ex integra causa, malum ex quocumque defectu*, que Pelletier abrège en *bonum ex omnibus, malum ex uno*. Il en va de même d'une thèse universelle (« tout X est Y ») : l'établir demande une preuve qui couvre tous les cas, un seul cas contraire la renverse (c'est le naqḍ). Le questionneur, qui n'a qu'à trouver une faille, porte donc une charge plus légère que le répondant, qui doit tout couvrir. La preuve logique de cette asymétrie est donnée dans « La dialectique d'Aristote : endoxe, problème, instruments » de la syllogistique (théorème « asymétrie de la preuve »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Mukābara : l'obstination sans raison", t:"Refuser ce qui est **évident**, ou répéter « je n'accorde pas » à chaque phrase sans appui, pour retarder. Le manʿ d'une évidence première est une faute : il bloque la discussion au lieu de l'éclairer." },
            { titre: "Ghaṣb : l'usurpation du rôle", t:"Sortir de son rôle pour prendre celui de l'autre, par exemple le questionneur qui se met à bâtir une thèse sans passer par la forme réglée de la contre-preuve, ou le répondant qui renverse la discussion et pose les questions. Le détail des cas varie selon les auteurs ; le principe est que **la charge de la preuve suit le rôle**." },
          ],
        },
        {
          b: "def",
          titre: "la maxime du rapport et de l'affirmation",
          t: "Les manuels résument les obligations du répondant dans une formule : *in kunta nāqilan fa-l-ṣiḥḥa, wa-in kunta mudʿiyan fa-l-dalīl*, « si tu **rapportes** (un propos, un texte, un chiffre), l'**authenticité** ; si tu **affirmes** (une thèse), la **preuve** ». Qui cite doit pouvoir montrer que la citation est exacte ; qui avance une thèse doit la prouver. Le questionneur, lui, peut légitimement demander la source (« est-ce authentique ? ») ou la preuve (« pourquoi ? »).",
        },
        {
          b: "p",
          t: "Pourquoi la preuve est-elle due ? Parce que toute thèse **engage contre ses rivales**. **Argument** :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une proposition valide exclut les propositions incompatibles avec elle : prétendre à la validité, c'est prétendre à la non-contradiction.",
            "**Donc** affirmer une thèse, c'est prétendre que les thèses incompatibles sont fausses ou insuffisantes.",
            "Toute thèse est ainsi un engagement contre ses rivales : c'est le point de départ du critère de préférence (voir « Justifier une thèse : de la preuve à la démonstration dialectique »).",
          ],
        },
        {
          b: "rem",
          titre: "la charge de la justification est déclenchée par la contestation",
          t: "Objection : on avance chaque jour des propositions sans les justifier (« Il faut se laver les dents »). Réponse : la prétention à la justification exige seulement qu'**une justification existe** et qu'on puisse l'**expliciter** si la proposition est contestée. Il serait absurde de justifier chaque évidence ; c'est la contestation qui déclenche la charge (voir « Réfuter et répondre aux objections » pour la charge de la preuve).",
        },
        {
          b: "piege",
          titre: "le manʿ n'est pas une arme de blocage",
          t: "On n'a pas le droit de tout refuser indéfiniment. Si chaque prémisse, même évidente, est refusée sans appui, la discussion s'arrête sans que personne n'ait rien appris : c'est la mukābara. Les règles protègent **les deux** parties : le questionneur contre qui affirme sans preuve, le répondant contre qui refuse sans raison. Ce déséquilibre apparent (l'un prouve, l'autre refuse) est un partage du travail, pas une inégalité des droits.",
        },
        {
          b: "piege",
          titre: "s'identifier à sa position",
          t: "Le questionneur ne devient un adversaire que lorsque l'un des deux tient mal son rôle, par exemple en prétendant savoir d'avance où mène l'investigation. Le cas le plus courant est celui du répondant qui, jugeant sa position valide avec assurance, **la fait sienne** et refuse systématiquement ce qui pourrait servir à l'attaquer : c'est refuser la discussion franche et la pervertir en **chicane**, à moins que l'interlocuteur ne le ramène à l'ordre (Platon met en scène ces dérobades dans le *Protagoras*). Le défaut inverse n'est pas meilleur : **accorder pour faire plaisir**, sans conviction, fausse l'épreuve autant qu'un refus de principe.",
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
        {
          b: "histoire",
          titre: "après le Moyen Âge : des manuels de disputation",
          t: "L'exercice ne s'arrête pas avec les universités médiévales. La Renaissance et l'âge classique produisent des **manuels de la méthode de discuter** (ceux de Reneccius, de Horneius, de Heine) et des **traités d'éthique de la discussion** : Arnold Geulincx écrit un *Tractatus de officio disputantium*, sur les devoirs de ceux qui disputent, et Christian Wolff consacre à l'art de disputer un chapitre de sa *Deutsche Logik* (« Wie man disputieren soll »).",
        },
        {
          b: "rem",
          titre: "des antécédents de la démonstration comparative",
          t: "Le dialogue critique de Platon, la dialectique d'Aristote et la disputatio scolastique ont un point commun : ils font de la discussion de positions concurrentes un moyen de justifier. Panis y voit les antécédents de sa démonstration comparative : penser sous finitude n'est pas seulement percevoir, croire ou construire, c'est **comparer et hiérarchiser**, donc engager une controverse, une *disputatio*. La pensée rationnelle n'est pas monologique, elle est comparative et dialectique (voir « Dialogue et dialectique » et « Justifier une thèse : de la preuve à la démonstration dialectique »).",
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
        {
          b: "rem",
          titre: "improviser, mais se préparer",
          t: "Le dialecticien doit savoir **improviser** : une situation imprévue exige qu'il se serve de ses instruments sur-le-champ. Mais l'idéal est de se préparer, comme un soldat surpris en embuscade sans armes doit se débrouiller avec ce qu'il a, alors qu'un soldat armé d'avance s'en sort mieux. Garde donc une **vigilance constante** : sur les sujets de discussion probables, tiens à jour le stock des opinions reçues (ce qu'on admet communément, ce que disent les spécialistes, les chiffres vérifiés) et repère, pour chaque sujet, ce qui est endoxal.",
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
            "**Ne pas demander la conclusion** : l'adversaire la nierait. Garde-la pour ton discours. Aristote donne déjà la règle (*Topiques* VIII, 1) : on obtient les prémisses, on ne demande jamais la conclusion elle-même ; une fois les prémisses accordées, il suffit de l'énoncer comme conclusion, de sorte qu'on ne puisse plus refuser de s'engager.",
            "**Ne pas insister sur un même point** : y revenir longuement lasse l'interlocuteur et l'alerte (*Topiques* VIII, 1).",
            "**Cacher ce qu'on préfère** : rends le moins évident possible laquelle des deux contradictoires tu veux obtenir, car un répondant mal disposé accorde ou refuse selon l'utilité de la réponse plutôt que selon sa vérité (*Topiques* VIII, 1 ; la raison est détaillée dans « Le jeu dialectique : questionneur et répondant »).",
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
            "Socrate procède déjà ainsi : après la question qui fait vraiment problème, des questions secondaires dont la réponse naturelle est « oui » (voir « Dialogue et dialectique », remarque « deux niveaux de demande »).",
          ],
        },
        {
          b: "h",
          t: "Le dilemme",
        },
        {
          b: "def",
          titre: "dilemme",
          t: "Un **dilemme** met l'adversaire devant une alternative dont chaque branche lui coûte : « Ou bien A, et alors C₁ ; ou bien non-A, et alors C₂. » Ses deux conditions (une alternative **complète**, des branches qui **mènent bien** à leur conséquence), ses parades et l'histoire du procès de Protagoras sont dans « Réfuter et répondre aux objections », section « Le dilemme et ses parades » ; le faux dilemme, dans « Les sophismes : les reconnaître, y répondre ». On retient ici que le dilemme est le cas simple du sabr wa taqsīm, où l'on énumère toutes les branches.",
        },
        {
          b: "piege",
          titre: "la question complexe",
          t: "« As-tu cessé de tricher ? » présuppose ce qui est en litige (tu as triché), et toute réponse par oui ou par non l'accepte : c'est la question piège décrite dans « Les sophismes : les reconnaître, y répondre ». En contre-interrogatoire, la parade est de **refuser la forme** : « Je ne peux pas répondre par oui ou par non, car la question suppose que… ; ce n'est pas le cas. » Dans la munāẓara, c'est un manʿ porté sur la question.",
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
          b: "rem",
          titre: "à froid ou sous l'interrogation",
          t: "Aristote note une très grande différence entre résoudre un raisonnement quand on est interrogé et le résoudre à loisir (*Réfutations sophistiques* 18, 177a6-8 ; 16, 175a20 sq.) : pris à froid, le défaut se voit sans peine ; sous la question, il faut prévoir la suite sans temps de réflexion. Deux partenaires vraiment tournés vers la vérité peuvent s'accorder tout le temps nécessaire (« laisse-moi y réfléchir », « reprenons demain »). La hâte est un trait du dialogue disputatif, qui en use pour acculer.",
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
        {
          b: "h",
          t: "Le vocabulaire du livre VIII des Topiques",
        },
        {
          b: "p",
          t: "Le livre VIII des *Topiques* est le manuel de la stratégie du questionneur et du répondant (voir « Le jeu dialectique : questionneur et répondant »). Son vocabulaire grec donne des mots précis aux gestes de ce chapitre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dissimuler (krupsis)", t: "Cacher la conclusion visée (155b23 ; 156a7). On peut aussi obtenir à l'avance ce dont on aura besoin, par un raisonnement préparatoire (*prokatalambanein*, *prosyllogizesthai*)." },
            { titre: "Contre-attaquer et attaquer d'avance", t: "*Antepicheirein* : répondre à une attaque par une attaque (160b5). *Prolambanein* : attaquer d'avance, avant que l'autre ne le fasse (160b15)." },
            { titre: "Facile ou difficile à attaquer", t: "Une position est *euepicheirètos* (facile à attaquer, 111a11) ou *dusepicheirètos* (difficile à attaquer, 158b5) : le répondant choisit et défend autant que possible les secondes." },
            { titre: "Prendre garde (eulabeia)", t: "La précaution du répondant (160a3). Le mot *haplôs*, ou *euèthès*, nomme au contraire la simplicité naïve, qui accorde sans voir où cela mène." },
            { titre: "Abandonner l'argumentation (apokopein)", t: "Couper court quand l'échange ne mène plus nulle part (158a30)." },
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
      id: "rationnelle",
      titre: "La discussion rationnelle : conditions, bénéfices, limites",
      blocs: [
        {
          b: "p",
          t: "Tout ce qui précède règle un face-à-face. Reste une question : pourquoi ce face-à-face compte-t-il pour la vérité ? Habermas, que Panis reprend, répond par l'idée de **discussion rationnelle** : prétendre à la validité, c'est prétendre à l'accord de tout être rationnel, et la discussion est la procédure qui éprouve cette prétention. On y regarde ici ce que cela demande des participants, ce qu'on y gagne, et jusqu'où cela va.",
        },
        {
          b: "def",
          titre: "le critère de Habermas",
          t: "La discussion rationnelle est une procédure de justification de la **validité universelle**, déduite de la prétention elle-même : une proposition valide serait acceptable par tout être rationnel, partout, toujours. Habermas l'énonce ainsi : j'attribue un prédicat à un objet si et seulement si toute autre personne pouvant argumenter avec moi l'attribuerait aussi (*Sociologie et théorie du langage*). L'ensemble des interlocuteurs possibles comprend ceux que l'on rencontrerait si sa biographie était coextensive à l'histoire de l'humanité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Une discussion publique et inclusive", t: "Son déroulement est public, et tous les intéressés y sont inclus." },
            { titre: "Des droits égaux", t: "Les droits de communication sont répartis également." },
            { titre: "Sans violence", t: "Aucune contrainte : seule agit la force non coercitive du meilleur argument." },
            { titre: "Sincère", t: "Les participants disent ce qu'ils pensent." },
          ],
        },
        {
          b: "p",
          t: "Ces quatre conditions (Habermas, *Vérité et justification*) définissent la **situation idéale de parole**. Elles s'accompagnent du **principe de discussion**, dit principe D : sont valides, à strictement parler, les normes d'action sur lesquelles toutes les personnes concernées pourraient se mettre d'accord comme participants à des discussions rationnelles (*Droit et démocratie*). Habermas le formule pour les normes ; l'idée de justification discursive gouverne aussi ses analyses des énoncés théoriques. L'image rapportée par Panis est celle d'une machine à laver : les discussions filtrent ce qui est rationnellement acceptable.",
        },
        {
          b: "h",
          t: "Ce qu'on gagne d'une controverse",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Prendre conscience de sa particularité** : sa position n'est qu'une position parmi d'autres.",
            "**Localiser les points litigieux** : savoir ce qu'il faut renforcer ou corriger (c'est le point de désaccord de la section précédente, considéré ici comme un gain).",
            "**Réviser à répétition** : chaque révision donne un nouveau point de vue sur les positions adverses, jusqu'à une position qui élimine toute particularité et que tous reconnaissent. C'est un apprentissage « accéléré », où l'on devient plus impartial.",
          ],
        },
        {
          b: "rem",
          titre: "un appui en psychologie : on apprend en confrontant",
          t: "Ces gains ont un écho en psychologie du développement. Pour Lev Vygotski (*Pensée et langage*, 1934), ce que l'enfant fait d'abord **avec** les autres, il apprend ensuite à le faire **seul** : la pensée se forme dans l'échange avant de devenir réflexion intérieure, et l'enfant progresse surtout avec l'aide d'un partenaire plus avancé, adulte ou camarade (c'est sa « zone proximale de développement »). Les travaux sur le **conflit socio-cognitif** (Willem Doise, Gabriel Mugny, Anne-Nelly Perret-Clermont, à partir des années 1970) montrent qu'on progresse aussi **entre égaux**, quand deux réponses différentes doivent être confrontées puis accordées. Panis s'appuie sur la synthèse de Michel Gilly (1995), qui étend ainsi l'idée de Vygotski au-delà de la relation dissymétrique entre l'adulte et l'enfant. La confrontation des points de vue n'est donc pas seulement une procédure de preuve : c'est aussi la manière dont la raison se forme.",
        },
        {
          b: "rem",
          titre: "trois issues, dont une négative",
          t: "Un débat peut aboutir à un **accord**, à un **désaccord reconnu**, ou à une **indécision reconnue** (« nous n'avons pas assez d'arguments pour trancher »). Ce résultat négatif n'est pas un échec s'il fait consensus. Même sans victoire, on apprend : selon Boyer, cité par Panis, un nouveau problème, un point de vue, une conséquence inaperçue, et la logique interne du débat éclaire mes propres convictions.",
        },
        {
          b: "p",
          t: "L'idée est ancienne. **Argument** de John Stuart Mill (*De la liberté*, 1859, troisième raison de la liberté de discussion) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une opinion vraie, mais jamais contestée, est tenue comme un **préjugé** : on n'en comprend pas les fondements.",
            "Qui a cherché toutes les objections et tenu sa position contre tous les contradicteurs peut se fier à son jugement ; celui qui ne connaît que son côté de la question n'en connaît guère.",
            "**Donc** la confiance justifiée vient de la discussion, même pour une opinion vraie.",
          ],
        },
        {
          b: "rem",
          t: "Panis voit en Mill l'un des rares auteurs à avoir explicité la **fonction probative** de la collecte des positions rivales, idée déjà présente chez Aristote.",
        },
        {
          b: "piege",
          titre: "le cercle vicieux des conditions répressives",
          t: "La discussion peut tourner en **cercle vicieux** quand les conditions qui la rendent possible sont elles-mêmes répressives : censure d'État, tabous, exclusion des femmes, des enfants, des hérétiques, des étrangers, des sans-diplôme. Le consensus qui en sort est faux, et difficile à déceler quand ces conditions sont admises inconsciemment. Distingue ce cercle du **cercle logique** de l'auto-fondation (une procédure qui s'applique à elle-même sans contradiction : voir « Justifier une thèse : de la preuve à la démonstration dialectique ») : le premier est une faute, le second peut être consistant. La discussion a heureusement une capacité **autoréflexive** : elle peut prendre ses propres conditions pour objet, et ainsi surmonter en partie ce cercle.",
        },
        {
          b: "rem",
          titre: "ce que la discussion ne garantit pas",
          t: "Bilan : la discussion **se fonde elle-même** (elle échappe donc au trilemme) et elle libère des préjugés. Mais elle ne garantit ni un point de vue impartial ni un consensus rationnel : elle n'assure donc ni la reconnaissance rationnelle pleine ni l'universalité. D'où sa place dans la preuve : un complément nécessaire de la démonstration dialectique, jamais sa remplaçante (voir « Dialogue et dialectique »).",
        },
        {
          b: "rem",
          titre: "de « bonnes raisons »",
          t: "Une position prétend à l'acceptabilité par tout être rationnel connu. Elle y satisfait pleinement si (a) elle remplit le critère de préférence, et (b) tout être rationnel actuellement connu l'admet. La procédure dialogique est la plus adaptée pour (b) : le but du dialogue, en situation de finitude, est de déterminer quelle position satisfait le critère. Un exposé qui prétend à la validité doit donc montrer que sa position satisfait le critère **et** se soumettre à la discussion avec les êtres rationnels connus. La démonstration dialectique précise ainsi ce que sont de « bonnes raisons » dans une discussion rationnelle : sous finitude, valide veut dire acceptable aujourd'hui, et validité et accord rationnel s'impliquent l'un l'autre, ce que cherchait la pragmatique formelle.",
        },
        {
          b: "rem",
          titre: "discuter pour éprouver la rationalité",
          t: "Objection : des êtres rationnels sont un idéal, car les préjugés et les intérêts pèsent (un milieu industriel sourd aux arguments écologiques, des écologistes sourds à d'autres). Réponse : la **procédure dialogique** permet d'apprécier la rationalité, car un individu qui avance des thèses sans justification, ou qui rejette sans justification les principes logiques élémentaires et les observations, est non rationnel (déficient, de mauvaise foi ou sous pression). Deux ressources aident la discussion à se prendre elle-même pour objet : la capacité du langage ordinaire à parler de lui-même (que les langues artificielles n'ont pas dans l'état actuel), et la réflexion des participants, stimulée par le dialogue et appuyée sur les règles logiques qui définissent la rationalité des arguments. Le critère : la rigueur logique des arguments distingue la discussion rationnelle de la discussion déviante ou idéologique.",
        },
        {
          b: "rem",
          titre: "l'organon de la discussion rationnelle",
          t: "Pour Karl-Otto Apel (1975), la déduction logique n'est qu'un moment de médiation à l'intérieur de la fondation argumentative : en faire l'unique fondation reconduit au trilemme de Münchhausen (Hans Albert, 1968 : toute justification en appelle une autre, et l'on régresse sans fin, ou l'on tourne en cercle, ou l'on s'arrête dogmatiquement). Panis en tire que la déduction et la démarche dialectique forment ensemble l'**organon** de la discussion rationnelle, comme la logique d'Aristote était l'organon du discours argumentatif. Paul Feyerabend objecte (*Adieu la raison*) qu'un échange ouvert n'a pas d'organon, même s'il peut en inventer un, et que de nouvelles logiques peuvent y naître.",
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
          b: "cartes",
          items: [
            { titre: "Trois vertus du débatteur honnête (Panis)", t: "**Curiosité érudite** : collecter les positions de toutes les disciplines, courants et époques (contrairement à l'accent que Popper met sur l'innovation), mêlée d'**intransigeance**, car une seule position est finalement valide. **Courage** et esprit de compétition : se mesurer aux adversaires les plus forts. **Impartialité et humilité** : décrire exactement ses propres problèmes et admettre qu'ils sont résolus ailleurs." },
            { titre: "Les remèdes à la faillibilité", t: "Les vertus du chercheur, les **traditions et institutions** (bibliothèques, groupes de recherche, forums), la volonté politique, et la **sagacité** acquise par la pratique des textes (la *subtilitas applicandi* de Gadamer, reprise de Rambach) : appliquer les arguments à des sujets variés, les confronter, les soumettre à divers auditoires. On apprend à évaluer des positions comme on apprend un art." },
          ],
        },
        {
          b: "h",
          t: "La bonne foi des deux partenaires",
        },
        {
          b: "histoire",
          titre: "l'idéal platonicien de l'entretien",
          t: "Platon (*République* VI, 499a) évoque les beaux entretiens où l'on cherche la vérité de toutes ses forces et par toutes les voies, en écartant les faux brillants, la dispute et la chicane. C'est l'arrière-plan de l'investigation dialectique, dont les règles du chapitre « Le jeu dialectique : questionneur et répondant » sont la traduction pratique.",
        },
        {
          b: "ex",
          titre: "chercher la clarté, non la victoire",
          t: [
            "Dans le *Charmide* (166d-e), Socrate demande à Critias de répondre selon ce qu'il pense, sans se soucier de savoir si c'est Critias ou Socrate qui sera réfuté : on apprécie la valeur de ce qui est dit, non son auteur.",
            "Dans l'*Hippias majeur* (294e), il remercie Hippias d'avoir proposé de bonne grâce une définition qui prête le flanc à l'examen. Plus loin (298b), Hippias suggère qu'un point douteux passera inaperçu de l'adversaire ; Socrate répond que ce qu'il ne se permettrait pas, c'est de prétendre dire quelque chose sans examen, et d'affirmer qu'il sait ce qu'il ne sait pas. Platon associe d'ailleurs volontiers *exetazein* (examiner) et *erôtan* (demander) : examiner, c'est interroger, et ne pas avoir demandé, c'est ne pas avoir examiné.",
            "Le gain d'un échange réussi est la **clarté**, non la victoire personnelle. Le dialecticien honnête ressemble au vrai savant, le véreux au faux savant.",
          ],
        },
        {
          b: "rem",
          titre: "pas de ruses mutuelles",
          t: "Dans l'investigation, les deux partenaires s'interdisent les ruses : le répondant **ne retient pas une arme valable** contre sa propre position, et le questionneur ne profite pas d'un moment d'inattention pour arracher un accord qu'il faudrait refuser ou nuancer ; il aurait honte d'obtenir un consentement trop rapide. Ces règles de bonne foi valent entre partenaires de confiance ; devant un adversaire qui ruse, on retrouve la prudence du chapitre « Le jeu dialectique : questionneur et répondant ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'effet de familiarité", t: "Examiner sur un pied d'égalité une thèse endoxale et une thèse paradoxale laisse l'auditeur peu averti avec l'impression que la seconde est moins paradoxale qu'on ne l'avait dit : on pense à « mentez, mentez, il en restera toujours quelque chose ». Cela explique en partie la méfiance d'Athènes envers l'examen que Socrate faisait de ses opinions admises, qui a fini par le condamner." },
            { titre: "L'ignorance qu'on ne supporte pas", t: "L'ignorance est pénible et humiliante : presque tous préfèrent supposer un « savant » dans le dialogue, ce qui fausse la lecture de Socrate. On lui prête un savoir caché (ironie), alors que sa position est celle d'une ignorance consciente et partagée. Lafrance y voit le lieu d'une tension entre savoir authentique et ignorance feinte, entre savoir apparent et ignorance qui s'ignore." },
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
    qcm("d41", 1, ["bonne-foi", "ethique"], "Dans l'investigation entre partenaires de bonne foi, que ne fait pas le répondant ?", [
      o("Il retient une arme valable contre sa propre position.", "Il ne le fait pas : il ne prive pas le questionneur d'un argument valable, car l'enjeu est l'examen de la position, non sa défense à tout prix.", true),
      o("Il accorde les prémisses endoxales.", "C'est au contraire son rôle."),
      o("Il demande des précisions sur un mot ambigu.", "Cela relève de la bonne foi, pas d'une faute."),
    ]),
    vf("d42", 1, ["rationnelle"], "Un débat qui s'achève sur « nous n'avons pas assez d'arguments pour trancher » est un échec, même si les deux parties le reconnaissent.", false, "Une indécision reconnue est une issue légitime, au même titre que l'accord ou le désaccord reconnu : ce n'est pas un échec si elle fait consensus, et l'on peut y apprendre un nouveau problème ou une conséquence inaperçue."),
    qcm("d60", 1, ["roles", "man"], "Ta sœur affirme que tu as fini le chocolat ; tu lui demandes seulement : « Qu'est-ce qui te le fait dire ? » Qui doit prouver ?", [
      o("Ta sœur, puisqu'elle a affirmé.", "Celui qui affirme porte la charge de la preuve ; demander une raison n'engage à rien.", true),
      o("Toi, puisque tu dois montrer ton innocence.", "Tu n'as rien affirmé : demander « qu'est-ce qui te le fait dire ? », c'est seulement réclamer la preuve."),
      o("Personne : dans une dispute de famille, il n'y a pas de charge de la preuve.", "La règle vaut partout où l'on avance une thèse : qui affirme doit pouvoir la soutenir."),
    ]),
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
    vf("d43", 2, ["nizaa", "bonne-foi"], "Dans le Sophiste (218b-c), l'Étranger propose de chercher une définition de la chose plutôt que de s'entendre sur le seul nom.", true, "On n'a en commun que le nom ; il faut s'entendre sur la chose par une définition. C'est l'ordre du désaccord verbal : vérifier d'abord qu'on parle de la même chose."),
    qcm("d44", 2, ["livre8", "interrogatoire"], "Que désigne krupsis dans le vocabulaire du livre VIII des Topiques ?", [
      o("La dissimulation : cacher la conclusion visée.", "C'est ce que fait le questionneur qui ne laisse pas voir où il va.", true),
      o("La contre-attaque.", "Elle se dit antepicheirein."),
      o("L'abandon de l'argumentation.", "Il se dit apokopein."),
    ]),
    qcm("d45", 2, ["vertus", "ethique"], "Parmi les trois vertus du débatteur honnête, laquelle consiste à se mesurer aux adversaires les plus forts ?", [
      o("La curiosité érudite.", "Elle consiste à collecter les positions de toutes les disciplines, courants et époques."),
      o("Le courage, ou esprit de compétition.", "Il pousse à affronter les meilleurs adversaires plutôt qu'à choisir des cibles faciles.", true),
      o("L'humilité.", "Elle consiste à décrire exactement ses propres problèmes et à admettre qu'ils sont résolus ailleurs."),
    ]),
    qcm("d61", 2, ["roles", "muaraada"], "Dans la même dispute, tu lances : « C'est notre cousin qui l'a fini dimanche ! » Que s'est-il passé ?", [
      o("Tu as affirmé une thèse à ton tour : comme dans une muʿāraḍa, c'est maintenant à toi de la prouver.", "En avançant ta propre thèse, tu changes de rôle : la charge de la preuve suit le rôle.", true),
      o("Tu as fait un manʿ : tu n'as toujours rien à prouver.", "Le manʿ se contente de refuser une prémisse ; ici, tu affirmes un fait nouveau, qu'il faut établir."),
      o("Tu as demandé une précision (istifsār).", "Tu ne demandes rien : tu affirmes."),
    ]),
    qcm("d63", 2, ["contester"], "En plein débat, ton adversaire lance : « Vous ne croyez pas vous-même ce que vous dites. » Que conteste-t-il ?", [
      o("Ta sincérité.", "Il ne dit pas que ta thèse est fausse : il dit que tu ne la penses pas. C'est la prétention à la sincérité qui est visée.", true),
      o("La vérité de ta thèse.", "Il n'a rien dit du contenu : une thèse peut être vraie même dite par quelqu'un qui n'y croit pas."),
      o("L'intelligibilité de ce que tu dis.", "Il a compris ce que tu dis ; c'est ton engagement qu'il met en doute."),
      o("La convenance de ton propos.", "Il ne dit pas que cela ne se dit pas ; il dit que tu ne le penses pas."),
    ]),
    vf("d65", 2, ["socio"], "Selon Vygotski, une capacité de pensée apparaît d'abord chez l'enfant seul, et ce n'est qu'ensuite qu'il l'exerce avec les autres.", false, "C'est l'inverse : ce que l'enfant fait d'abord avec les autres, dans l'échange, il apprend ensuite à le faire seul. La pensée se forme dans le dialogue avant de devenir réflexion intérieure."),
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
    qcm("d46", 3, ["rationnelle"], "Laquelle de ces propositions n'est PAS une condition de la discussion rationnelle idéale (Habermas) ?", [
      o("L'inclusion complète des intéressés.", "C'est la première condition : un déroulement public et tous les intéressés inclus."),
      o("L'égale répartition des droits de communication.", "C'est la deuxième condition."),
      o("La désignation du meilleur argument par une autorité extérieure.", "Seule agit la force non coercitive du meilleur argument : aucune autorité ne tranche à la place des participants.", true),
      o("La sincérité des déclarations.", "C'est la quatrième condition."),
    ]),
    qcm("d47", 3, ["livre8", "interrogatoire"], "Un questionneur énonce, sous forme de demande, la conclusion même qu'il veut obtenir. Quelle règle de Topiques VIII, 1 enfreint-il ?", [
      o("Ne pas faire de la conclusion une demande.", "On obtient les prémisses ; la conclusion, on l'énonce une fois les prémisses accordées, sans la demander.", true),
      o("Ne pas insister longuement sur un même point.", "Il n'insiste sur rien : il a seulement demandé la conclusion."),
      o("Ne jamais poser de question fermée.", "Ce n'est pas une règle : les questions fermées sont recommandées."),
    ]),
    qcm("d48", 3, ["bonne-foi", "ethique"], "Dans le Charmide (166d-e), Socrate demande à Critias de répondre selon ce qu'il pense, sans se soucier de savoir qui sera réfuté. Que montre cet exemple ?", [
      o("Que le gain d'un échange réussi est la clarté, non la victoire personnelle.", "On apprécie la valeur de ce qui est dit, non son auteur.", true),
      o("Que Socrate cherche à ridiculiser Critias.", "C'est le contraire de l'attitude décrite."),
      o("Que le répondant doit toujours céder.", "Aucune concession forcée n'est demandée : on répond selon ce qu'on pense."),
    ]),
    qcm("d49", 3, ["rationnelle"], "Dans le modèle en trois temps du bénéfice d'une controverse, quel est le deuxième temps ?", [
      o("Prendre conscience de sa particularité.", "C'est le premier temps."),
      o("Localiser les points litigieux, pour savoir quoi renforcer ou corriger.", "C'est le deuxième temps, qui prépare la révision.", true),
      o("Réviser à répétition jusqu'à une position que tous reconnaissent.", "C'est le troisième temps, itératif."),
    ]),
    vf("d50", 3, ["disputatio"], "Les manuels de la méthode de discuter de Reneccius, de Horneius et de Heine précèdent la disputatio médiévale.", false, "Ils viennent après le Moyen Âge, à la Renaissance et à l'âge classique, avec des traités d'éthique de la discussion comme le De officio disputantium de Geulincx."),
    qcm("d51", 3, ["temps", "interrogatoire"], "Pourquoi est-il plus difficile de résoudre un raisonnement sous l'interrogation qu'à loisir (Réfutations sophistiques 18) ?", [
      o("Parce qu'il faut prévoir la suite sans temps de réflexion.", "Pris à froid, le défaut se voit sans peine ; sous la question, on n'a pas le temps de le chercher.", true),
      o("Parce qu'un raisonnement pris à froid est toujours valide.", "Il peut être fautif : c'est justement à loisir qu'on repère la faille."),
      o("Parce que l'interrogateur a toujours raison.", "Aucune règle ne donne raison à l'interrogateur."),
    ]),
    vf("d62", 3, ["roles", "naqd"], "Pour renverser la thèse « tous les élèves de la classe ont rendu leur devoir », il faut autant de preuves que pour l'établir.", false, "Un seul élève qui n'a pas rendu son devoir suffit à la renverser, alors que l'établir demande de vérifier chaque élève. Détruire une thèse universelle est plus facile que l'établir : c'est pourquoi le questionneur, qui cherche une faille, porte une charge plus légère que le répondant."),
    qcm("d64", 3, ["contester", "nizaa"], "À l'annonce « Le Président est malade », quelqu'un répond : « Cela ne se dit pas en public. » Quelle réponse vise juste ?", [
      o("Montrer pourquoi il est légitime, ici, de le dire (par exemple : les citoyens doivent savoir qui exerce le pouvoir).", "La contestation porte sur la convenance de l'acte, non sur sa vérité : c'est la justification de l'acte qu'il faut donner.", true),
      o("Produire le bulletin de santé qui prouve la maladie.", "C'est répondre à une contestation du contenu, que personne n'a faite : on répond à côté."),
      o("Répéter la phrase plus lentement.", "Ce serait répondre à une contestation de l'intelligibilité, qui n'est pas en cause."),
    ]),
    qcm("d66", 3, ["socio", "rationnelle"], "Qu'ont montré les travaux sur le conflit socio-cognitif (Doise, Mugny, Perret-Clermont) ?", [
      o("Qu'on progresse aussi entre égaux, quand deux réponses différentes doivent être confrontées puis accordées.", "Le désaccord entre pairs, s'il faut le résoudre ensemble, fait avancer chacun : c'est un appui psychologique aux gains de la controverse.", true),
      o("Que seul un adulte peut faire progresser un enfant.", "C'est la limite qu'ils dépassent : la confrontation entre égaux fait aussi progresser."),
      o("Que tout désaccord entre élèves nuit à l'apprentissage.", "Ils montrent au contraire qu'un désaccord à résoudre ensemble est un moteur de progrès."),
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
    qcm("d52", 4, ["bonne-foi", "man"], "Un répondant, jugeant sa position valide avec assurance, refuse systématiquement tout ce qui pourrait servir à l'attaquer. De quoi s'agit-il ?", [
      o("D'une chicane : il fait sa position sienne et pervertit la discussion franche.", "S'identifier à sa position au point de rejeter tout ce qui pourrait l'attaquer est un défaut de bonne foi.", true),
      o("D'un manʿ légitime avec sanad.", "Le manʿ a une raison (un sanad) : ici, on refuse sans raison, par principe."),
      o("D'une muʿāraḍa.", "Il n'établit aucune thèse contraire."),
    ]),
    qcm("d53", 4, ["rationnelle"], "Qu'est-ce qui distingue le cercle vicieux de la discussion du cercle logique d'une procédure qui s'auto-fonde ?", [
      o("Les conditions répressives (censure, tabous, exclusions) rendent le consensus faux, sans qu'on le voie toujours.", "Le cercle vicieux vient des conditions de la discussion elle-même ; le cercle logique peut être consistant.", true),
      o("Le cercle vicieux est toujours conscient.", "Il est justement difficile à déceler quand les conditions sont admises inconsciemment."),
      o("Les deux sont identiques.", "L'un est une faute, l'autre peut ne pas en être une."),
    ]),
    qcm("d54", 4, ["rationnelle", "nature"], "Pourquoi, selon la troisième raison de Mill, même une opinion vraie doit-elle être discutée ?", [
      o("Sinon on la tient comme un préjugé, sans en comprendre les fondements ; la confiance justifiée vient d'avoir affronté toutes les objections.", "C'est l'argument de De la liberté (1859) : qui n'a pas contesté ce qu'il croit ne sait pas pourquoi il le croit.", true),
      o("Parce qu'une opinion vraie ne peut jamais l'être sans discussion.", "La vérité d'une opinion ne dépend pas d'être discutée : c'est la confiance qu'on lui accorde qui en dépend."),
      o("Parce que toute opinion vraie finit par devenir fausse.", "Aucune telle thèse n'est avancée."),
    ]),
    qcm("d55", 4, ["vertus"], "Selon Panis, de quelles ressources la faillibilité de la recherche appelle-t-elle l'appui ?", [
      o("Les vertus du chercheur (humilité, curiosité, esprit de compétition).", "Ce sont les premiers remèdes.", true),
      o("Les traditions et institutions : bibliothèques, groupes de recherche, forums.", "Elles organisent la confrontation des positions.", true),
      o("La volonté politique.", "Elle crée les conditions de la recherche.", true),
      o("L'autorité d'un seul maître qui tranche.", "La recherche repose au contraire sur la confrontation des positions."),
    ], true),
    vf("d56", 4, ["rationnelle"], "Pour Panis, la discussion rationnelle garantit un consensus rationnel et assure l'universalité de ce qu'elle établit.", false, "Elle se fonde elle-même et libère des préjugés, mais elle ne garantit ni un point de vue impartial ni un consensus rationnel, donc ni la reconnaissance rationnelle pleine ni l'universalité."),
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
    qcm("d57", 5, ["bonne-foi"], "Un orateur examine, devant des spectateurs peu avertis, une thèse admise et une thèse paradoxale sur un pied d'égalité. Quel effet risque-t-il de produire ?", [
      o("Les spectateurs concluent que la thèse paradoxale l'est moins qu'on ne l'avait dit : effet de familiarité.", "Cet effet explique en partie la méfiance d'Athènes envers l'examen socratique.", true),
      o("Les spectateurs deviennent plus exigeants envers les deux thèses.", "L'effet de familiarité joue en sens inverse de l'exigence critique."),
      o("Les spectateurs refusent de juger.", "Ce n'est pas l'effet décrit."),
    ]),
    qcm("d58", 5, ["rationnelle", "man"], "Quelqu'un affirme : « Il faut se laver les dents. » On lui reproche de ne rien justifier. Que répondre ?", [
      o("La prétention à la justification exige seulement qu'une justification existe et puisse être explicitée si la proposition est contestée.", "C'est la contestation qui déclenche la charge ; justifier chaque évidence serait absurde.", true),
      o("Toute affirmation doit être justifiée au moment même où elle est énoncée.", "Cela mènerait à justifier chaque évidence, ce qui est absurde."),
      o("Une affirmation évidente n'a jamais de justification.", "Elle en a une, mais on n'a pas à la donner tant qu'elle n'est pas contestée."),
    ]),
    qcm("d59", 5, ["rationnelle", "roles"], "Pourquoi peut-on dire que toute thèse engage contre ses rivales ?", [
      o("Parce que prétendre à la validité, c'est prétendre à la non-contradiction : les thèses incompatibles sont donc tenues pour fausses ou insuffisantes.", "Une proposition valide exclut les propositions incompatibles avec elle ; affirmer, c'est s'engager contre elles.", true),
      o("Parce que toute thèse est fausse tant qu'elle n'est pas prouvée.", "Ce n'est pas le raisonnement : il part de la prétention à la validité."),
      o("Parce que les rivales de toute thèse sont toujours des adversaires de mauvaise foi.", "Il s'agit de relations logiques entre thèses, non d'intentions."),
    ]),
  ] as Exercice[]),
};
