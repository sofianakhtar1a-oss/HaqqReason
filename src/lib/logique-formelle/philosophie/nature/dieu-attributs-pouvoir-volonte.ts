import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const dieuAttributsPouvoirVolonte: Chapitre = {
  id: "dieu-attributs-pouvoir-volonte",
  titre: "Dieu, pouvoir et volonté chez al-Ījī",
  resume:
    "Le kalām d'al-Ījī : sa définition, les attributs négatifs et l'unicité, les sept attributs positifs, puis le pouvoir divin (éternel, un, infini, universel), la volonté qui spécifie et la parole éternelle, avec les positions des falāsifa, des muʿtazilites et des autres écoles.",
  notions: [
    { id: "kalam", nom: "Les définitions du kalām (al-Ījī, al-Jurjānī) et les auteurs" },
    { id: "plan", nom: "Les quatre éléments de la conception de Dieu ; azalī et abadī comme conséquences de la nécessité" },
    { id: "negatifs", nom: "Les attributs négatifs (salbiyya) et leurs arguments" },
    { id: "unicite", nom: "L'unicité par le pouvoir : la pluralité des puissants" },
    { id: "positifs", nom: "Les sept attributs positifs (thubūtiyya) et leur réalité contre les muʿtazilites" },
    { id: "qudra", nom: "Le pouvoir (qudra) : définition, rôle et preuves" },
    { id: "caracteres", nom: "Le pouvoir est éternel, un et infini ; rattachement potentiel et actuel" },
    { id: "universalite", nom: "L'universalité du pouvoir et les six positions qui la nient" },
    { id: "irada", nom: "La volonté (irāda) : spécificateur, éternelle, efficace" },
    { id: "agent", nom: "Agent volontaire (mukhtār) et cause nécessitante (mūjib) ; la volonté selon les falāsifa, les muʿtazilites et les ashʿarites" },
    { id: "parole", nom: "La parole divine : kalām nafsī et kalām lafẓī ; le Coran créé ou non" },
  ],
  sections: [
    // ───────────────────────────────────────────── 1. Le kalām
    {
      id: "kalam",
      titre: "Le kalām selon al-Ījī : définition et plan",
      blocs: [
        {
          b: "p",
          t: "Ce chapitre suit la théologie de ʿAḍud al-Dīn al-Ījī là où elle touche à la **nature** : que peut Dieu, que veut-Il, et que devient un monde fait de choses contingentes si tout cela dépend d'un pouvoir et d'une volonté ? Il s'appuie sur le texte des *Mawāqif* et sur son commentaire par al-Jurjānī, tels que les expose la thèse de Mohammad Makdod (Université Ibn Haldun, Istanbul, 2022), consacrée aux fondements théologiques de l'éthique chez al-Ījī. Cette thèse ne retient de la théologie que ce qui éclaire l'éthique ; nous en faisons ici l'exposé complet, sans refaire ce que d'autres chapitres du site disent déjà.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Métaphysique", t: "« Nécessaire, possible, cause et Dieu comme Être nécessaire » : les preuves de l'existence, l'aséité, le prépondérant (murajjiḥ), la régression infinie, la forme logique des preuves du pouvoir et de la volonté, la quantité et la qualité de l'infini, la voie négative en général." },
            { titre: "Nature : création et action", t: "« Création du monde : ḥudūth et qidam » (l'agent libre contre la cause nécessitante dans les preuves du commencement) ; « Contrainte et choix : positions et débats ottomans », « La théorie de l'action humaine de Rāzī » et « Al-Ījī : kasb, motif et responsabilité » (ce que pouvoir et volonté divins font à l'action humaine)." },
            { titre: "Morale et métaéthique", t: "« Dieu, obligation et mensonge divin » : les trois arguments d'al-Ījī contre le mensonge divin, la querelle sur le pouvoir de Dieu face au qabīḥ ; « Al-Ījī : la raison ne fonde pas la valeur » : l'objection de la contrainte et ses réponses." },
            { titre: "Esprit et langage", t: "« Âme et volonté dans la tradition islamique » : la volonté distinguée du désir, de la croyance, du souhait ; « Sens, référence, vérité et signification » : noms divins, tawqīf, sémantique de la véracité." },
          ],
        },
        { b: "h", t: "Deux définitions du kalām" },
        {
          b: "def",
          titre: "kalām (selon al-Ījī)",
          t: "Pour al-Ījī (*Mawāqif*, p. 7 de l'édition citée par la thèse), le **kalām** est la science qui donne la capacité d'établir les croyances religieuses en produisant des preuves et d'écarter les doutes qu'on leur oppose. Elle est donc à la fois **démonstrative** (établir) et **défensive** (réfuter les objections). C'est une définition par la **fonction**.",
        },
        {
          b: "def",
          titre: "kalām (selon al-Jurjānī)",
          t: "Pour al-Sharīf al-Jurjānī (*Taʿrīfāt*, « Livre des définitions »), le **kalām** est le savoir qui traite de l'essence de Dieu (*dhāt*), de Ses attributs (*ṣifāt*) et des états (*aḥwāl*) des êtres contingents, de l'origine (*mabdaʾ*) au retour (*maʿād*), selon les principes de l'islam. C'est une définition par l'**objet**. Les « états des contingents » comprennent la manière dont les hommes conçoivent les réalités divines, donc aussi leur conception de la morale.",
        },
        {
          b: "p",
          t: "Les deux définitions ne se contredisent pas : l'une dit **ce que fait** le kalām (prouver, défendre), l'autre **de quoi** il parle (Dieu, ses attributs, le monde créé). Pour la discussion de l'objet du kalām (Dieu, l'existant, ou l'existant et l'inexistant), voir le chapitre « L'éthique du kalām : cadre, sources et auteurs » du domaine « Morale et métaéthique ».",
        },
        {
          b: "piege",
          titre: "Même matière, doctrines différentes",
          t: "Les écoles ashʿarite et muʿtazilite étudient exactement les mêmes sujets (l'essence, les attributs, les actes de Dieu) et divergent sur presque toutes les réponses. Savoir qu'un auteur parle des « attributs divins » ne dit pas ce qu'il en pense : il faut toujours demander **quelle école** et **quelle thèse**.",
        },
        {
          b: "histoire",
          titre: "Al-Ījī et al-Jurjānī",
          t: [
            "**ʿAḍud al-Dīn al-Ījī** (m. 756/1355, actif à Shiraz) est un théologien ashʿarite tardif. Il a écrit les *Mawāqif fī ʿilm al-kalām*, grande somme de kalām, la *ʿAqīda ʿAḍudiyya*, profession de foi brève, et un commentaire du *Mukhtaṣar* d'Ibn al-Ḥājib en théorie du droit (*Sharḥ Mukhtaṣar*).",
            "Les *Mawāqif* comptent six « stations » (*mawāqif*) : les prolégomènes, les questions générales (l'être, l'essence), les accidents, les substances, la théologie proprement dite (*ilāhiyyāt*), puis les questions fondées sur la transmission (*samʿiyyāt* : prophétie, au-delà, imamat).",
            "**Al-Sharīf al-Jurjānī** (740/1339 - 816/1413) a écrit le *Sharḥ al-Mawāqif*, commentaire de référence, et les *Taʿrīfāt*. On le dit parfois « élève » d'al-Ījī : il avait seize ans environ à la mort de celui-ci, de sorte qu'il faut plutôt y voir une filiation d'école qu'un enseignement suivi.",
          ],
        },
        { b: "h", t: "Les quatre éléments de la conception de Dieu" },
        {
          b: "p",
          t: "La méthode d'al-Ījī est **spéculative** (*naẓar*) : on part du monde, on établit qu'il a un producteur, puis on décrit ce producteur. La thèse de Makdod résume la description en quatre éléments, dans cet ordre, qui est aussi celui des sections suivantes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. La nécessité", t: "Dieu est nécessaire (*wājib al-wujūd*). Tout ce qu'on dit ensuite en découle ou s'y relie. Preuve et sens : voir le chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire » (domaine « Métaphysique »)." },
            { titre: "2. Les attributs négatifs", t: "Ce que Dieu **n'est pas** : sept caractères propres aux contingents Lui sont retirés. Section « Les attributs négatifs »." },
            { titre: "3. L'unicité", t: "Il n'y a qu'un Dieu. Al-Ījī la prouve par le pouvoir, non par la seule nécessité. Section « L'unicité »." },
            { titre: "4. Les attributs positifs", t: "Sept attributs réels : science, pouvoir, volonté, parole, vie, ouïe, vue. Sections « Les attributs positifs » et suivantes." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Al-Ījī définit le kalām par sa fonction (prouver les croyances et lever les doutes) ; al-Jurjānī par son objet (essence, attributs, états des contingents).",
            "Les *Mawāqif* ont six stations ; la théologie est la cinquième. Al-Jurjānī en a écrit le commentaire de référence.",
            "La conception de Dieu a quatre éléments : nécessité, attributs négatifs, unicité, attributs positifs.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 2. Attributs négatifs
    {
      id: "negatifs",
      titre: "Les attributs négatifs (salbiyya)",
      blocs: [
        {
          b: "p",
          t: "Après la nécessité, al-Ījī décrit Dieu par ce qu'Il n'est pas. Il commence par poser que l'essence de Dieu est **différente de toute autre essence** (*mukhālafa li-l-ḥawādith*, la « dissemblance avec les originés ») ; puis il écarte de Lui, un à un, des caractères propres aux êtres contingents, avec de longs arguments (*Mawāqif*, p. 270-278 de l'édition de la thèse). La fonction est celle du **tanzīh** : protéger la transcendance. La voie négative en général, avec ses limites et son vis-à-vis cataphatique, est étudiée dans « Les attributs divins et les limites de la connaissance » (chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire »).",
        },
        {
          b: "rem",
          titre: "Ce qu'on n'a pas à prouver à part : azalī et abadī",
          t: "Est **azalī** ce dont le non-être n'est imaginable à aucun moment du passé : son existence ne vient d'aucune cause externe, donc il est nécessaire. Est **abadī** ce dont l'existence ne finit jamais. Al-Ījī ne prouve ni l'une ni l'autre à part : établir la nécessité suffit. La méthode des premiers théologiens, et la dispute sur la nature de la subsistance (*baqāʾ*), sont exposées dans « Aséité et abaléité : exister par soi, exister par un autre » du chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ni lieu, ni direction, ni corps", t: "Dieu n'est pas situé (*makān*), n'est pas orienté (*jiha*), n'est pas un corps (*jism*)." },
            { titre: "Ni substance, ni accident", t: "Dieu n'est ni *jawhar* ni *ʿaraḍ*." },
            { titre: "Pas dans le temps", t: "Dieu n'est pas *zamānī* : le temps est créé, et Dieu n'est pas soumis au renouvellement." },
            { titre: "Ni union, ni incarnation", t: "Pas d'*ittiḥād* (deux choses n'en font qu'une) ni de *ḥulūl* (l'essence divine s'installe en autre chose)." },
            { titre: "Aucun événement dans l'essence", t: "Rien d'originé (*ḥawādith*) ne survient dans l'essence divine." },
            { titre: "Aucun accident sensible", t: "Ni goût, ni odeur, ni couleur, ni douleur : les qualités perceptibles (*maḥsūsāt*) ne qualifient pas Dieu." },
          ],
        },
        {
          b: "rem",
          titre: "Sept ou six ?",
          t: "Al-Ījī compte sept attributs négatifs. Notre source les regroupe en six rubriques, parce qu'elle réunit le lieu, la direction et le corps. Le décompte exact se lit dans les *Mawāqif*, p. 270-278 ; ne le tiens pas pour acquis d'après la liste ci-dessus. Dans l'enseignement scolaire ashʿarite postérieur, la liste est plus courte : al-Sanūsī (m. 895/1490) n'en retient que cinq (pré-éternité, subsistance, dissemblance avec les originés, subsistance par soi, unicité).",
        },
        { b: "h", t: "Ni lieu, ni direction, ni corps" },
        {
          b: "p",
          t: "L'argument de la thèse part de ce qu'il n'y a qu'un seul éternel, Dieu. Si Dieu était en un lieu, Il y serait **depuis toujours** : ce lieu existerait donc depuis toujours, et il y aurait un second éternel. Or le lieu est un contingent. Voici la reconstruction.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "¬r"],
          conclusion: "¬p",
          legende: "$p$ : « Dieu est en un lieu » ; $q$ : « ce lieu existe de toute éternité (puisque Dieu y est depuis toujours) » ; $r$ : « il existe un éternel autre que Dieu ». Deux conditionnels enchaînés, puis la négation du dernier conséquent : un modus tollens à deux étapes (voir « Arguments valides et sophismes formels », logique propositionnelle).",
        },
        {
          b: "p",
          t: "**Objection** : Dieu pourrait être venu en un lieu *après* avoir créé le lieu. **Réponse** : ce serait un événement nouveau dans l'essence divine, ce que le cinquième attribut négatif exclut. Les attributs négatifs se soutiennent entre eux. Pour le **corps**, l'argument est plus court : tout corps occupe un lieu ; Dieu n'en occupe aucun ; Dieu n'est donc pas un corps. Rāzī donne d'autres arguments, par l'autonomie et la ressemblance, fondés sur les versets 35:15 et 42:11 (voir la section « Les attributs divins et les limites de la connaissance »). Sur ce qu'est un lieu, voir « Le lieu selon Rāzī : les théories et leur défense ».",
        },
        { b: "h", t: "Ni substance, ni accident" },
        {
          b: "p",
          t: "Dans le kalām, le **jawhar** (substance) est ce qui occupe l'espace par lui-même, c'est-à-dire l'atome, et l'**ʿaraḍ** (accident) ce qui n'existe que dans un porteur. Les corps sont composés d'atomes et d'accidents. Dieu n'est pas un corps ; Il n'occupe aucun espace, donc n'est pas un *jawhar* ; Il n'a pas besoin d'un porteur, donc n'est pas un *ʿaraḍ*.",
        },
        {
          b: "piege",
          titre: "Le raccourci de la source",
          t: "La source écrit : Dieu n'est pas un corps, donc Dieu n'est ni substance ni accident. Pris tel quel, c'est un sophisme (négation de l'antécédent) : « tout corps est composé de substances et d'accidents » n'entraîne pas que ce qui n'est pas un corps n'est ni substance ni accident. Chez les falāsifa, une substance peut être immatérielle (l'âme, l'intellect) : de « pas un corps » on ne conclurait rien. Le raisonnement ne tient que dans le **vocabulaire du kalām**, où la substance est définie par l'occupation de l'espace ; il faut alors la prémisse « tout *jawhar* occupe l'espace », que la thèse ne rappelle pas. Voir les exercices.",
        },
        { b: "h", t: "Pas dans le temps" },
        {
          b: "def",
          titre: "zamān (le temps, pour le kalām)",
          t: "Le **zamān** est un événement renouvelé et connu qui sert à déterminer un autre événement dont la date est incertaine. Exemple : « il arrivera au lever du soleil » ; le lever du soleil, connu et qui revient, date l'arrivée. C'est une définition par la **fonction de repérage**, distincte de celle d'Aristote (le nombre du mouvement) ; pour les autres théories, voir « L'existence du temps selon Rāzī : les preuves et leur critique » et « Le compte platonicien du temps chez Rāzī ».",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Avant le monde, seul Dieu existait dans l'éternité ; le temps est créé.",
            "Être dans le temps suppose le renouvellement (des états, des événements).",
            "Le renouvellement est étranger à l'éternel.",
            "Donc Dieu n'est pas temporel : Il a créé le temps et n'y est pas soumis.",
          ],
        },
        {
          b: "p",
          t: "La même conclusion porte une conséquence pour la création : si Dieu est hors du temps, « avant la création » ne désigne pas un moment où Dieu attendait. La question de savoir comment une cause hors du temps produit un effet qui commence est traitée dans « Création du monde : ḥudūth et qidam ».",
        },
        { b: "h", t: "Ni union, ni incarnation" },
        {
          b: "def",
          titre: "ittiḥād et ḥulūl",
          t: [
            "L'**ittiḥād** (union) : deux choses deviennent une seule.",
            "Le **ḥulūl** (inhérence, incarnation) : l'essence de Dieu s'installe dans une autre chose, comme l'accident dans son porteur.",
          ],
        },
        {
          b: "p",
          t: "Pour al-Ījī, les deux contredisent la nécessité de Dieu et sa transcendance. Un raisonnement classique du kalām contre l'union dit : si deux choses deviennent une, ou bien les deux subsistent (elles sont alors deux, non une), ou bien l'une disparaît (il n'y a plus union), ou bien les deux disparaissent (une troisième chose naît, ce n'est pas l'union des deux). Contre le ḥulūl, on fait valoir qu'un être qui s'installe dans un autre dépend de lui, ce que la nécessité exclut. Notre source ne rapporte pas ces arguments : ils sont donnés ici comme **reconstruction classique**.",
        },
        {
          b: "rem",
          titre: "Qui est visé ?",
          t: "On y voit des doctrines chrétiennes de l'incarnation et certaines formules mystiques. Pour être juste, il faut lire la doctrine visée avant de la juger : le concile de Chalcédoine (451) affirme deux natures dans le Christ « sans confusion, sans changement », ce qui n'est pas « deux choses qui deviennent une ». Le débat porte alors sur ce que veut dire s'unir sans se confondre, non sur l'absurdité d'une fusion. La source indique elle-même que la cible est à préciser.",
        },
        { b: "h", t: "Aucun événement dans l'essence" },
        {
          b: "p",
          t: "L'essence divine ne peut être le siège d'**événements originés** (*ḥawādith*). Al-Ījī y consacre un long argument philosophique que notre source n'expose pas ; le point est débattu avec les **Karrāmiyya**, secte issue de Muḥammad b. Karrām (IXe siècle), qui tenaient que certains actes divins (la parole, par exemple) surviennent dans l'essence de Dieu.",
        },
        {
          b: "p",
          t: "Voici, comme **reconstruction** et non comme l'argument d'al-Ījī, la logique d'ensemble. La preuve du commencement du monde par les accidents établit que ce qui ne se sépare jamais d'originés est originé (« Création du monde : ḥudūth et qidam »). Si l'essence recevait des événements nouveaux, elle ne s'en séparerait pas et serait donc elle-même originée. Cette thèse a une portée directe sur la parole (section « La parole divine ») et sur la volonté : ni l'une ni l'autre ne peut être un événement qui survient en Dieu.",
        },
        { b: "h", t: "Aucun accident sensible" },
        {
          b: "p",
          t: "Les qualités perceptibles (goût, odeur, couleur, douleur) sont des accidents de corps ; Dieu n'est pas un corps ; aucune ne Le qualifie. L'argument est de la forme **Camestres** (deuxième figure) : *tout ce qui possède une qualité sensible est un corps ; Dieu n'est pas un corps ; donc Dieu ne possède aucune qualité sensible*. La forme se retrouve dans le chapitre « Le syllogisme catégorique » de la syllogistique.",
        },
        {
          b: "rem",
          titre: "Ne pas confondre avec la vision de Dieu",
          t: "Les ashʿarites tiennent que Dieu peut être vu dans l'au-delà, sans lieu ni direction ; les muʿtazilites le nient. C'est un autre débat, qui n'est pas celui des qualités sensibles et qu'on ne traite pas ici.",
        },
        {
          b: "retenir",
          t: [
            "Les attributs négatifs retirent à Dieu les caractères des contingents : lieu, direction, corps, substance, accident, temps, union, incarnation, événements dans l'essence, qualités sensibles.",
            "Ils tournent tous autour de la nécessité : Dieu est transcendant (tanzīh), sa nature est entièrement distincte de celle des contingents.",
            "Le raccourci « pas un corps, donc ni substance ni accident » n'est valide qu'avec la définition kalāmienne de la substance.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 3. Unicité
    {
      id: "unicite",
      titre: "L'unicité (tawḥīd) par le pouvoir",
      blocs: [
        {
          b: "p",
          t: "La tradition avicennienne déduit l'unicité de la seule nécessité : un nécessaire par soi ne peut qu'être unique. Cette voie est exposée dans « L'unicité du Nécessaire par soi » (chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire »). Al-Ījī, comme d'autres ashʿarites tardifs, ne l'accepte pas : il tient qu'elle suppose l'identification du nécessaire à un être **simple**, alors que les ashʿarites admettent des attributs distincts de l'essence. Il adopte donc deux arguments ashʿarites **fondés sur le pouvoir**. La thèse n'en détaille qu'un.",
        },
        { b: "h", t: "L'argument de la pluralité des puissants" },
        {
          b: "liste",
          num: true,
          items: [
            "Supposons deux êtres tout-puissants, A et B.",
            "Leur pouvoir se rapporte également à tout contingent X (c'est l'universalité du pouvoir, voir plus loin).",
            "X existe donc par les deux pouvoirs, ou par un seul.",
            "Par les deux : un même objet de pouvoir relèverait de deux pouvoirs, ce qui est absurde.",
            "Par un seul : l'un des deux l'emporterait sur l'autre sans facteur prépondérant (*tarjīḥ bilā murajjiḥ*), ce qui est absurde.",
            "Donc il n'y a qu'un seul Dieu.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → (q ∨ r)", "q → s", "r → t", "¬s", "¬t"],
          conclusion: "¬p",
          legende: "$p$ : « il y a deux puissants » ; $q$ : « X vient des deux pouvoirs » ; $r$ : « X vient d'un seul » ; $s$ : « un même objet relève de deux pouvoirs efficaces » ; $t$ : « une préférence sans préférant ». C'est un **dilemme destructeur** : les deux branches de la disjonction mènent à une absurdité, donc l'hypothèse tombe. Voir « Arguments valides et sophismes formels ».",
        },
        {
          b: "p",
          t: "La forme est une **réduction à l'absurde** par dilemme (cible logique : le syllogisme conditionnel disjonctif du manṭiq, chapitre « Le syllogisme »). Deux prémisses portent tout le poids. La seconde absurdité reprend le principe de la section « Le prépondérant (murajjiḥ) et le principe de raison » (chapitre de métaphysique). La première est restreinte par les ashʿarites : selon al-Āmidī (m. 631/1233), un même objet ne peut relever de deux agents **efficaces**, mais il peut relever d'un agent efficace (Dieu) et d'un agent qui « acquiert » (*muktasib*, le serviteur) ; les muʿtazilites refusent cette distinction pour tout couple de pouvoirs. Ce partage est la clé du kasb : voir « Al-Ījī : kasb, motif et responsabilité ».",
        },
        {
          b: "piege",
          titre: "Une troisième branche oubliée ?",
          t: "On pourrait ajouter : X vient des deux pouvoirs **chacun partiel**. Alors aucun des deux ne suffit à produire X : il n'est pas tout-puissant, contrairement à l'hypothèse. Le dilemme est donc complet, à condition de lire « tout-puissant » comme « suffisant pour tout contingent ». C'est une précision de notre part, que la thèse ne donne pas.",
        },
        { b: "h", t: "L'obstruction mutuelle et le Coran" },
        {
          b: "p",
          t: "Le **tamānuʿ** (obstruction mutuelle) est un argument voisin et classique du kalām : si A veut que Zayd soit vivant et B qu'il soit mort, ou bien les deux volontés s'accomplissent (contradiction), ou bien aucune (les deux sont impuissants), ou bien une seule (celle qui l'emporte est Dieu, l'autre ne l'est pas). Les commentateurs le rattachent à deux versets. La même forme sert à al-Jubbāʾī pour limiter le pouvoir divin : voir « Dieu, obligation et mensonge divin ».",
        },
        {
          b: "p",
          t: "لَوْ كَانَ فِيهِمَآ ءَالِهَةٌ إِلَّا ٱللَّهُ لَفَسَدَتَا فَسُبْحَٰنَ ٱللَّهِ رَبِّ ٱلْعَرْشِ عَمَّا يَصِفُونَ (21:22) : « S'il y avait dans les deux (le ciel et la terre) d'autres divinités que Dieu, les deux seraient corrompus. Gloire à Dieu, Seigneur du Trône, au-dessus de ce qu'ils décrivent ! »",
        },
        {
          b: "p",
          t: "مَا ٱتَّخَذَ ٱللَّهُ مِن وَلَدٍ وَمَا كَانَ مَعَهُۥ مِنْ إِلَٰهٍ إِذًا لَّذَهَبَ كُلُّ إِلَٰهٍۭ بِمَا خَلَقَ وَلَعَلَا بَعْضُهُمْ عَلَىٰ بَعْضٍ سُبْحَٰنَ ٱللَّهِ عَمَّا يَصِفُونَ (23:91) : « Dieu ne S'est pas donné de fils, et il n'y a pas eu avec Lui d'autre divinité ; sinon, chaque divinité s'en irait avec ce qu'elle a créé, et certaines l'emporteraient sur d'autres. Gloire à Dieu, au-dessus de ce qu'ils décrivent ! »",
        },
        {
          b: "rem",
          titre: "L'unicité dépend de l'universalité",
          t: "La seconde prémisse de l'argument (« leur pouvoir se rapporte également à tout contingent ») est la thèse de la section « L'universalité du pouvoir ». L'unicité est donc **conséquence** de l'universalité, non l'inverse. Un pouvoir limité à une partie du monde laisserait de la place à un second pouvoir pour le reste : c'est pourquoi les positions qui limitent le pouvoir de Dieu (les dualistes, les astronomes) engagent aussi la question de l'unicité.",
        },
        {
          b: "retenir",
          t: [
            "Al-Ījī refuse de déduire l'unicité de la nécessité ; il la prouve par le pouvoir.",
            "Dilemme : deux puissants produiraient X par les deux (un objet, deux pouvoirs) ou par un seul (préférence sans préférant) : deux absurdités.",
            "Les ashʿarites admettent un objet commun à un agent efficace et à un agent « acquéreur » ; les muʿtazilites non.",
            "L'argument suppose l'universalité du pouvoir.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 4. Attributs positifs
    {
      id: "positifs",
      titre: "Les attributs positifs (thubūtiyya)",
      blocs: [
        {
          b: "p",
          t: "Le quatrième élément de la conception de Dieu est le plus disputé entre ashʿarites et muʿtazilites : Dieu a-t-Il des attributs **réels**, ou n'y a-t-il que l'essence ? Avant d'étudier chacun, al-Ījī prouve qu'il y a des attributs positifs en général. C'est ce que Wolfson appelait le versant **ontologique** du problème, à côté de son versant **sémantique** (voir « Sens, référence, vérité et signification », section « Noms divins et véracité de la parole divine »). Ces attributs sont dits *thubūtiyya* (« affirmés ») ou « qualifiants ».",
        },
        { b: "h", t: "Les sept attributs" },
        {
          b: "p",
          t: "Al-Ījī écrit, d'après la présentation qu'en donne le commentaire de la *ʿAqīda ʿAḍudiyya*, que Dieu connaît tout le connaissable, peut sur tout le contingent, veut toute chose qui est, parle, vit, entend et voit.",
        },
        {
          b: "cartes",
          items: [
            { titre: "ʿIlm, la science", t: "Se rapporte à tout le connaissable (*maʿlūm*). Révèle son objet sans le produire." },
            { titre: "Qudra, le pouvoir", t: "Se rapporte à tout le contingent. Attribut **efficace** : il fait exister. Section « Le pouvoir divin »." },
            { titre: "Irāda, la volonté", t: "Se rapporte à tout ce qui existe (*kāʾināt*). Attribut qui **spécifie**. Section « La volonté divine »." },
            { titre: "Kalām, la parole", t: "Attribut éternel dont les mots récités ne sont que l'expression. Section « La parole divine »." },
            { titre: "Ḥayāt, la vie", t: "Condition des autres : il faut vivre pour savoir, pouvoir, vouloir." },
            { titre: "Samʿ, l'ouïe", t: "Perception de tout ce qui est audible, sans organe." },
            { titre: "Baṣar, la vue", t: "Perception de tout ce qui est visible, sans œil ni lumière." },
          ],
        },
        {
          b: "rem",
          titre: "Attributs de l'essence et noms d'acte",
          t: "Cette liste ne contient que des attributs de l'**essence**. La justice, par exemple, n'y est pas : elle est un nom d'**acte** (*fiʿl*), comme créer ou donner la subsistance (« Noms divins… » dans le chapitre de langage cité plus haut). Les māturīdites ajoutent aux sept un huitième attribut éternel, le *takwīn* (le fait de faire exister) ; les ashʿarites y voient un simple rapport du pouvoir et de la volonté.",
        },
        {
          b: "histoire",
          titre: "Une liste devenue scolaire",
          t: "Dans l'enseignement ashʿarite ultérieur, on distingue les attributs « négatifs » (cinq chez al-Sanūsī, m. 895/1490) et les attributs de sens (*maʿānī*) : ce sont les sept d'al-Ījī, dans un ordre voisin. La liste d'al-Ījī est donc celle qu'on récite encore dans les madrasas.",
        },
        { b: "h", t: "Muʿtazilites et ashʿarites : un attribut est-il autre chose que l'essence ?" },
        {
          b: "cartes",
          items: [
            { titre: "Muʿtazilites (Bassora et Bagdad)", t: "Les attributs sont des **noms de l'essence**, non des réalités ajoutées : Dieu est savant par Son essence, non par une science surajoutée. Principe : la simplicité absolue de l'essence (pas de pluralité d'éternels, donc pas d'atteinte à l'unicité). Les nuances propres à chaque école sont dans « Les attributs divins et les limites de la connaissance »." },
            { titre: "Ashʿarites (al-Ījī)", t: "Chaque prédicat correspond à un **attribut existentiel**, réel, éternel, qui subsiste dans l'essence, qu'on peut concevoir à part de l'essence, sans lui être identique ni étranger." },
          ],
        },
        {
          b: "p",
          t: "La formule ashʿarite « ni identique ni autre » n'est pas une contradiction si l'on précise le mot « autre » (*ghayr*). Dans la définition ashʿarite classique, deux choses sont **autres** quand l'une peut exister, ou être, sans l'autre. Un attribut éternel, qui ne se sépare jamais de l'essence, n'est donc pas « autre » qu'elle ; mais il n'est pas non plus son **identique**, puisque savoir et pouvoir ne signifient pas la même chose, et qu'on peut concevoir l'un sans l'autre.",
        },
        {
          b: "piege",
          titre: "Ne pas conclure que les muʿtazilites nient la science de Dieu",
          t: "Ils affirment que Dieu est savant, puissant, vivant. Ils nient seulement que ces prédicats désignent des **réalités distinctes** de l'essence. Le désaccord est sur la structure de ce qui existe en Dieu, non sur ce qu'on peut dire de Lui. Les cadres sémantiques et le rôle des états (*aḥwāl*) d'Abū Hāshim sont dans la section de métaphysique citée.",
        },
        {
          b: "retenir",
          t: [
            "Sept attributs positifs : science, pouvoir, volonté, parole, vie, ouïe, vue.",
            "Pour al-Ījī, chacun est réel et concevable à part de l'essence ; pour les muʿtazilites, ce sont des noms de l'essence.",
            "« Ni identique ni autre » : l'attribut est inséparable de l'essence (donc pas « autre »), mais non identique à elle.",
            "Les attributs d'acte (justice, création) ne figurent pas dans la liste.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 5. Pouvoir divin
    {
      id: "pouvoir",
      titre: "Le pouvoir divin (qudra)",
      blocs: [
        {
          b: "p",
          t: "Le pouvoir est, dit-on, le premier des attributs : le monde est un acte de Dieu, et tout acte divin se rapporte à la *qudra*. Le Qāḍī ʿAbd al-Jabbār le dit aussi : le premier attribut qu'on connaît par le raisonnement est d'être puissant, et les autres en découlent (*Sharḥ al-uṣūl al-khamsa*). La question « que peut Dieu ? » précède la question « que doit-Il faire ? » (voir « Dieu, obligation et mensonge divin »).",
        },
        {
          b: "def",
          titre: "qudra (selon al-Ījī)",
          t: "Al-Ījī définit la **qudra** comme un attribut **efficace** (*muʾaththir*) qui agit **selon la volonté**. Elle diffère donc de la science (*ʿilm*), qui est seulement disclosive : elle révèle son objet, elle ne le produit pas. Le pouvoir fait exister les êtres contingents ; leurs caractères (forme, taille, moment) relèvent de la volonté (voir « La volonté divine »).",
        },
        { b: "h", t: "Prouver le pouvoir : l'acte magistral" },
        {
          b: "p",
          t: "Les ashʿarites comme les muʿtazilites prouvent d'abord le pouvoir par l'intellect : dès qu'on a prouvé que le monde a un créateur, on sait que ce créateur est puissant. Al-Ghazālī, dans l'*Iqtiṣād fī l-iʿtiqād*, le met en syllogisme.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout acte magistral (*fiʿl muḥkam*, parfaitement ordonné) est l'acte d'un agent puissant.",
            "Le monde est un acte magistral.",
            "Donc le créateur du monde est un agent puissant.",
          ],
        },
        {
          b: "p",
          t: "C'est un syllogisme de la **première figure, mode Barbara** (la mineure est singulière, ce qui revient à une universelle : voir « Le syllogisme catégorique »). Les objections portent sur les prémisses. Ghazālī tient la majeure pour intuitive (« pas d'acte sans agent puissant »). La mineure est contestée par ceux qui nient l'ordre du monde ; et l'argument présuppose le lien entre acte et agent, que Hume discutera pour la causalité. Dans la tradition du kalām, la perfection de l'ordre sert aussi à établir la **science** de l'agent.",
        },
        {
          b: "rem",
          titre: "Ce que l'argument ne prouve pas",
          t: "Qu'il y ait un agent **puissant** n'établit ni qu'il est libre, ni qu'il est unique, ni qu'il est éternel. D'où les caractères du pouvoir et la volonté, étudiés plus loin.",
        },
        { b: "h", t: "La méthode d'al-Ījī : quatre impossibilités" },
        {
          b: "p",
          t: "Al-Ījī et al-Jurjānī, derniers ashʿarites, ne s'en tiennent pas à cette preuve simple, qu'ils jugent propre aux premiers théologiens. Al-Ījī écrit que Dieu est puissant ; sinon, il en résulterait l'une de quatre choses : la négation de l'existence du contingent, la négation de sa dépendance d'un producteur efficace, la régression à l'infini, ou un effet sans producteur efficace. Le détail formel est dans « De l'existence aux attributs : pouvoir et volonté » (chapitre de métaphysique). Voici ce que chacune a d'impossible.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Pas de contingent", t: "Faux de fait : le monde existe. L'impossibilité est de l'ordre du contre-factuel." },
            { titre: "Pas de dépendance", t: "Un contingent n'a pas son existence par lui-même : il demande un facteur qui fasse prévaloir l'existence sur l'inexistence." },
            { titre: "Régression infinie", t: "La plus importante pour al-Ījī : chaque cause serait contingente, il faudrait toujours une cause de plus. Elle vise surtout les falāsifa, qui admettent une suite infinie d'événements passés et font de Dieu une cause nécessaire. Voir « La régression infinie (tasalsul) est-elle impossible ? »." },
            { titre: "Effet sans cause efficace", t: "Logiquement impossible : c'est nier qu'il y ait un effet." },
          ],
        },
        {
          b: "p",
          t: "Seule l'impossibilité de la régression n'est pas intuitive : l'auteur y a consacré cinq arguments, dont un seul est démonstratif, les autres reposant sur des prémisses supposées. Le pouvoir de Dieu se distingue ensuite du pouvoir contingent que nous avons.",
        },
        {
          b: "p",
          t: "وَلِلَّهِ مُلْكُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ وَٱللَّهُ عَلَىٰ كُلِّ شَىْءٍ قَدِيرٌ (3:189) : « À Dieu appartient la royauté des cieux et de la terre ; et Dieu est puissant sur toute chose. »",
        },
        { b: "h", t: "Trois caractères : éternel, un, infini" },
        {
          b: "cartes",
          items: [
            { titre: "Éternel", t: "Le pouvoir de Dieu n'a pas de commencement." },
            { titre: "Un", t: "Ce n'est pas une collection de pouvoirs distincts." },
            { titre: "Infini", t: "Infini en lui-même et par ses rattachements. Tout est dit dans « Quantité et qualité : l'infinité du pouvoir divin » (chapitre de métaphysique)." },
          ],
        },
        {
          b: "p",
          t: "**Éternel.** Si la *qudra* était originée, elle aurait un producteur efficace, donc un autre pouvoir ; celui-ci, à son tour originé, en demanderait un autre, et ainsi à l'infini. La régression étant impossible, le pouvoir est éternel.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "¬r"],
          conclusion: "¬p",
          legende: "$p$ : « le pouvoir de Dieu est originé » ; $q$ : « il a pour producteur un pouvoir originé » ; $r$ : « il y a une régression infinie de pouvoirs originés ». La forme est un modus tollens à deux étapes ; la dernière prémisse est l'impossibilité de la régression.",
        },
        {
          b: "rem",
          titre: "Une prémisse cachée",
          t: "La deuxième prémisse n'est pas évidente : le producteur du pouvoir pourrait avoir un pouvoir **éternel**, et alors la chaîne s'arrêterait. L'argument vaut pour le **premier** agent, celui dont on cherche le pouvoir : puisque aucun pouvoir originé ne le précède sans régression, son pouvoir est éternel. La reconstruction est fragile si on la prend isolément, et elle repose sur l'impossibilité de la régression.",
        },
        {
          b: "p",
          t: "**Un.** Si le pouvoir était composé de plusieurs pouvoirs, il dépendrait soit de l'un d'eux, soit de l'essence. La première option est exclue par l'éternité : ce qui est éternel n'est pas objet de pouvoir, c'est-à-dire n'a pas besoin d'être produit. La seconde est exclue par la **liberté de choix** : si le pouvoir procédait de l'essence, il serait une nécessité de l'essence et se rapporterait de manière égale à tous les contingents, sans choix. La thèse reste elliptique sur ce dernier point ; nous le lisons ainsi : un agent libre n'a pas des pouvoirs « câblés » chacun sur un objet déterminé par son essence ; il a un seul pouvoir, également rapporté à tout, et c'est la volonté qui fait le choix.",
        },
        {
          b: "p",
          t: "**Infini.** Le rattachement (*taʿalluq*) du pouvoir a deux aspects. Le rattachement **potentiel** est infini : il tient à l'attribut lui-même et s'étend à tout le possible. Le rattachement **actuel** est fini : il porte seulement sur les contingents effectivement créés. L'exemple de la thèse : Dieu **peut** créer d'autres mondes sans qu'Il le fasse. Le pouvoir excède donc ce qui est : c'est la distinction d'Aristote entre l'infini en puissance et le fini en acte, que le chapitre de métaphysique développe. À l'inverse, Leibniz tient que Dieu n'actualise que le meilleur des mondes possibles ; sur la place du « meilleur » en théologie islamique, voir « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) ».",
        },
        {
          b: "retenir",
          t: [
            "Qudra : attribut efficace qui fait exister selon la volonté ; la science, elle, ne produit pas.",
            "Preuve de Ghazālī : le monde est un acte magistral ; tout acte magistral est d'un agent puissant (Barbara). Al-Ījī préfère quatre impossibilités, dont la régression.",
            "Le pouvoir est éternel (sinon régression), un (ni composé ni procédant de l'essence) et infini (rattachement potentiel infini, actuel fini).",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 6. Universalité
    {
      id: "universalite",
      titre: "L'universalité du pouvoir",
      blocs: [
        {
          b: "p",
          t: "Al-Ījī soutient plus qu'un pouvoir étendu : le pouvoir de Dieu **embrasse tous les contingents**, substances et accidents, créatures et leurs actions, bien et mal. Rien n'arrive dans le monde, bon ou mauvais, sans ce pouvoir. C'est la thèse qui sépare le plus nettement ses adversaires, car elle touche l'action humaine et le mal.",
        },
        {
          b: "p",
          t: "ذَٰلِكُمُ ٱللَّهُ رَبُّكُمْ لَآ إِلَٰهَ إِلَّا هُوَ خَٰلِقُ كُلِّ شَىْءٍ فَٱعْبُدُوهُ وَهُوَ عَلَىٰ كُلِّ شَىْءٍ وَكِيلٌ (6:102) : « Tel est Dieu, votre Seigneur : il n'y a de divinité que Lui, Créateur de toute chose. Adorez-Le donc ; Il est le garant de toute chose. »",
        },
        { b: "h", t: "La preuve : essence, contingence, même rapport" },
        {
          b: "p",
          t: "Al-Ījī distingue trois choses. Ce qui **exige** un pouvoir (la cause de l'attachement) est l'**essence** divine. Ce qui **rend valable** l'attachement à un objet (la condition pour être objet de pouvoir) est la **contingence**. Et l'essence a le **même rapport** avec tous les contingents. D'où la conclusion.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La cause de l'attachement du pouvoir est l'essence divine, qui a le même rapport à toute chose.",
            "La condition pour être objet du pouvoir est la contingence.",
            "Toutes les choses créées sont contingentes.",
            "Donc le pouvoir divin se rapporte à toutes.",
          ],
        },
        {
          b: "argument",
          premisses: ["p", "q", "(p ∧ q) → r"],
          conclusion: "r",
          legende: "$p$ : « l'essence a le même rapport à tout contingent » ; $q$ : « la contingence suffit à faire d'une chose un objet de pouvoir » ; $r$ : « le pouvoir divin se rapporte à tout contingent ». La forme est un modus ponens sur une conjonction. Elle est valide ; le poids est dans les deux prémisses.",
        },
        {
          b: "p",
          t: "Deux points demandent de l'attention. La prémisse de l'**égal rapport** applique le principe du prépondérant : si le pouvoir se rapportait à certains contingents et non à d'autres sans différence dans l'essence, il faudrait un facteur qui explique la différence (voir « Le prépondérant (murajjiḥ) et le principe de raison »). La prémisse de la **suffisance de la contingence** est précisément celle que les adversaires contestent : ils restreignent la classe des objets de pouvoir (les actes des serviteurs, le qabīḥ).",
        },
        {
          b: "rem",
          titre: "Et l'impossible ?",
          t: "La preuve fait de la contingence la condition de l'objet de pouvoir. Ce qui est impossible par soi (un carré rond) n'est pas un contingent : il n'est donc pas objet de pouvoir, sans qu'il y ait là une imperfection de Dieu. « Tout-puissant » veut dire : puissant sur tout le contingent, non sur le contradictoire (voir « Nécessaire, possible, impossible : les statuts de l'être »).",
        },
        {
          b: "p",
          t: "Sur le plan éthique, la thèse a une conséquence : Dieu est le créateur de tout ce qui existe, y compris le mal. Cela ne fait pas de Dieu un être mauvais : al-Ījī distingue créer une chose et être qualifié par elle (voir « Dieu, obligation et mensonge divin », section « Pouvoir et volonté divins sur le mal »). Le verset 37:96 est un des appuis scripturaires de la thèse, mais il est ambigu.",
        },
        {
          b: "p",
          t: "قَالَ أَتَعْبُدُونَ مَا تَنْحِتُونَ (37:95) : « Il dit : Adorez-vous ce que vous sculptez ? » وَٱللَّهُ خَلَقَكُمْ وَمَا تَعْمَلُونَ (37:96) : « Alors que Dieu vous a créés, vous et ce que vous faites ! »",
        },
        {
          b: "rem",
          titre: "Deux lectures de « ce que vous faites »",
          t: "Les ashʿarites lisent « ce que vous faites » : vos actes sont créés par Dieu. D'autres lisent « ce que vous fabriquez » : le contexte (v. 95) parle des idoles sculptées. Le verset ne tranche donc pas seul ; l'argument d'al-Ījī est rationnel (la preuve ci-dessus), et le verset vient le soutenir pour qui le lit ainsi.",
        },
        { b: "h", t: "Six positions qui nient l'universalité" },
        {
          b: "p",
          t: "Pour établir sa thèse, al-Ījī doit réfuter six positions. La thèse ne rapporte les réponses d'al-Ījī que lorsqu'elles touchent l'éthique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Les philosophes (falāsifa)", t: "Du Dieu un ne procède directement qu'un seul effet, le premier intellect ; le reste vient par intermédiaires (émanation). Dieu ne crée donc pas directement la diversité. Principe de l'Un : « de l'un ne procède que l'un » (al-Fārābī, Ibn Sīnā) ; al-Ghazālī l'attaque dans le *Tahāfut al-falāsifa*. Voir Majid Fakhry, *Al-Fārābī, Founder of Islamic Neoplatonism* (2002)." },
            { titre: "2. Astronomes et Sabéens (ṣābiʾa)", t: "Certains événements terrestres sont produits par les mouvements des astres. La thèse ashʿarite répond que Dieu crée tout, y compris ce qu'on attribue aux astres. Sur ce que veut dire « produire » entre créatures : « Causalité naturelle et divine, occasionnalisme »." },
            { titre: "3 à 6. Pouvoir limité par la valeur", t: "Quatre positions à fondement éthique : al-Balkhī, al-Jubbāʾī (obstruction mutuelle), les dualistes (deux pouvoirs éternels), al-Naẓẓām (Dieu ne peut pas ce dont Il connaît le qubḥ). Elles sont exposées dans « Dieu, obligation et mensonge divin », section « Pouvoir et volonté divins sur le mal » ; on n'y revient pas ici." },
          ],
        },
        {
          b: "p",
          t: "La première position est la plus lourde : elle oppose à l'agent volontaire du kalām le Dieu **cause nécessitante** des falāsifa (voir « Création du monde : ḥudūth et qidam » et la section « La volonté divine » plus loin). Les trois dernières ont en commun de **protéger la perfection de Dieu** contre le mal ; al-Ījī refuse leur point de départ, qui est un jugement rationnel de ḥusn et de qubḥ.",
        },
        {
          b: "retenir",
          t: [
            "Preuve de l'universalité : l'essence exige le pouvoir et a le même rapport à tout, la contingence rend l'objet apte à être produit, donc le pouvoir embrasse tout contingent.",
            "Le pouvoir ne s'étend pas à l'impossible par soi ; ce n'est pas un défaut de Dieu.",
            "Six positions la nient : les philosophes, les astronomes et Sabéens, al-Balkhī, al-Jubbāʾī, les dualistes, al-Naẓẓām.",
            "Dieu crée aussi le mal ; cela ne le rend pas mauvais.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 7. Volonté
    {
      id: "volonte",
      titre: "La volonté divine (irāda)",
      blocs: [
        {
          b: "p",
          t: "Il est acquis que Dieu est un **agent volontaire** (*murīd*) : c'est le point commun des ashʿarites et des muʿtazilites, et le signe qui les distingue des philosophes, pour qui Dieu est une cause nécessaire du monde. Sur ce que veulent dire *mukhtār* (agent libre) et *mūjib* (cause nécessitante), voir la définition dans « Création du monde : ḥudūth et qidam », section « L'argument du repos ». Ici, on se demande **ce qu'est** la volonté de Dieu et **comment** elle opère.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Falāsifa", t: "Dieu est **cause nécessitante** : le monde découle de Son essence (émanation). Ibn Sīnā parle d'une action issue de la providence, où volonté et science du bien se confondent." },
            { titre: "Muʿtazilites", t: "Dieu est voulant, mais Sa volonté est **créée** (contingente) : Il n'est pas voulant par Son essence ni par une volonté éternelle." },
            { titre: "Ashʿarites (al-Ījī)", t: "La volonté est un **attribut éternel**, distinct du pouvoir et de la science, qui spécifie l'un des deux objets possibles du pouvoir." },
          ],
        },
        {
          b: "def",
          titre: "irāda (selon al-Ījī)",
          t: "La **volonté** est un attribut **spécificateur** (*mukhaṣṣiṣ*) : le troisième attribut, distinct de la science et du pouvoir, qui est la cause de la spécification de l'un des deux objets du pouvoir. Elle choisit entre deux contraires également possibles. Pour sa distinction d'avec le désir, la croyance et le souhait, voir « Âme et volonté dans la tradition islamique ».",
        },
        {
          b: "p",
          t: "Le pouvoir de Dieu est rapporté de façon égale à tous les contingents : il ne dit pas **lequel** advient, **sous quelle forme**, ni **quand**. Un des deux opposés ne peut prévaloir sur l'autre par lui-même, puisque les deux sont également liés au pouvoir ; de même, faire exister une chose à tel moment plutôt qu'à tel autre ne se fait pas par soi. Il faut donc un attribut qui spécifie le genre, la forme, la taille, la couleur et le moment. La forme de la preuve est dans « De l'existence aux attributs : pouvoir et volonté » ; l'exemple de l'indifférence est dans « L'indifférence : de l'âne de Buridan aux deux coupes d'al-Ījī ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "La science (ʿilm)", t: "Révèle : elle connaît ce qui est possible, ce qui sera, ce qui est." },
            { titre: "Le pouvoir (qudra)", t: "Produit : il fait exister le contingent." },
            { titre: "La volonté (irāda)", t: "Spécifie : elle choisit, parmi les possibles également atteints par le pouvoir, ce qui existe, tel qu'il est, au moment où il est." },
          ],
        },
        {
          b: "rem",
          titre: "Un pouvoir égal à tout, une volonté qui choisit",
          t: "Il y a une tension apparente entre « le pouvoir embrasse tout » et « Dieu choisit ». Elle se résout par les trois attributs : le pouvoir est rapporté à **tout** le possible (rattachement potentiel, infini), la volonté **fait passer** une partie du possible à l'existence (rattachement actuel, fini). L'agent volontaire n'est pas celui dont le pouvoir s'attache mécaniquement à tout ce qu'il peut, mais celui qui peut faire **ou ne pas faire** : c'est la définition du *mukhtār*.",
        },
        { b: "h", t: "Une volonté éternelle" },
        {
          b: "p",
          t: "La première caractéristique de la volonté divine est qu'elle est éternelle. Si elle était originée, elle aurait besoin d'une volonté pour la faire exister ; cette seconde volonté, originée à son tour, en demanderait une troisième, et ainsi à l'infini. La régression étant impossible, la volonté de Dieu est éternelle. Dieu a donc voulu de toute éternité l'existence de **tous** les contingents, bons ou mauvais.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "¬r"],
          conclusion: "¬p",
          legende: "$p$ : « la volonté de Dieu est originée » ; $q$ : « elle a pour producteur une volonté originée » ; $r$ : « il y a une régression infinie de volontés originées ». C'est la même forme que pour le pouvoir éternel, avec la même prémisse cachée (voir la section « Le pouvoir divin »).",
        },
        {
          b: "p",
          t: "Al-Ījī applique le même raisonnement à la volonté de l'**homme** : elle est créée par Dieu, sinon elle viendrait d'une autre volonté humaine, et ainsi de suite. Cette thèse, qui fait de la volonté humaine une volonté **créée**, est au cœur de la querelle sur la contrainte et le choix : voir « Contrainte et choix : positions et débats ottomans » et « La théorie de l'action humaine de Rāzī ». La même idée est dans le Coran, lu à la manière ashʿarite :",
        },
        {
          b: "p",
          t: "وَمَا تَشَآءُونَ إِلَّآ أَن يَشَآءَ ٱللَّهُ إِنَّ ٱللَّهَ كَانَ عَلِيمًا حَكِيمًا (76:30) : « Vous ne voulez que si Dieu veut. Dieu est Omniscient, Sage. »",
        },
        {
          b: "p",
          t: "Une volonté **éternelle** produit-elle un effet qui commence ? Ibn Rushd objecte, contre al-Ghazālī, qu'une volonté éternelle ne peut avoir d'effet différé sans changement dans l'agent (voir « Création du monde : ḥudūth et qidam »). La réponse ashʿarite est que l'attachement (*taʿalluq*) de la volonté éternelle porte sur la chose **à son temps** : la volonté ne change pas, ce qui est voulu advient quand Dieu l'a voulu.",
        },
        { b: "h", t: "Une volonté efficace" },
        {
          b: "p",
          t: "La seconde caractéristique est l'**efficacité** : la volonté divine exige l'existence de son objet. Al-Ījī rapporte l'accord des ashʿarites : ce que Dieu veut existe, alors que la volonté du serviteur est contingente et ne nécessite pas l'existence de son objet. C'est ce qui sépare la **volonté** du **désir** et de l'**inclination**, qui n'ont pas d'effet. Voir « Âme et volonté dans la tradition islamique » pour le détail de ces distinctions.",
        },
        {
          b: "p",
          t: "فَعَّالٌ لِّمَا يُرِيدُ (85:16) : « Il fait ce qu'Il veut. » ; إِنَّمَآ أَمْرُهُۥٓ إِذَآ أَرَادَ شَيْـًٔا أَن يَقُولَ لَهُۥ كُن فَيَكُونُ (36:82) : « Son commandement, quand Il veut quelque chose, est de lui dire : Sois ! et elle est. »",
        },
        {
          b: "piege",
          titre: "Nécessaire n'est pas contraint",
          t: "Si la volonté éternelle de Dieu suffit à faire exister son objet, Dieu n'a-t-Il pas la liberté d'un mūjib ? Al-Jurjānī répond que Sa volonté nécessite ses actes **sans nier Sa liberté**, parce que la nécessité vient de Son propre attribut, alors que l'homme est nécessité par un facteur qui n'est pas lui. Le critère de la contrainte n'est pas la nécessité de l'acte, mais l'**origine** du facteur nécessitant. Cette réponse, et ses limites, sont dans « Al-Ījī : la raison ne fonde pas la valeur » (section « Deuxième objection »).",
        },
        { b: "h", t: "La position muʿtazilite : une volonté contingente" },
        {
          b: "p",
          t: "Le Qāḍī ʿAbd al-Jabbār (*al-Mughnī*, 2/111) soutient que Dieu n'est pas voulant par Son essence. Son argument est un modus tollens à trois étapes : si Dieu voulait par Son essence, Il voudrait **tout**, comme Il sait tout parce qu'Il est savant par Son essence ; vouloir tout, c'est vouloir aussi le qabīḥ ; or vouloir le qabīḥ est une imperfection. Donc Sa volonté est créée dans le temps, et chaque volonté créée est ḥasan.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "r → s", "¬s"],
          conclusion: "¬p",
          legende: "$p$ : « Dieu veut par Son essence » ; $q$ : « Il veut tout » ; $r$ : « Il veut aussi le qabīḥ » ; $s$ : « Dieu a une imperfection ». Trois conditionnels, une négation : un modus tollens à trois étapes. Il est valide ; les ashʿarites contestent la deuxième et la troisième prémisses (le qabīḥ n'est pas une imperfection de Dieu, puisqu'il n'y a pas de qubḥ rationnel).",
        },
        {
          b: "p",
          t: "Le désaccord est donc moins métaphysique qu'éthique : c'est la valeur du mal, plus que la structure de la volonté, qui sépare les deux écoles (voir « Dieu, obligation et mensonge divin »). Les sunnites ajoutent une distinction qui désamorce la difficulté : **vouloir** (*irāda*) l'existence d'une chose n'est pas l'**agréer** (*riḍā*) ni l'**ordonner** (*amr*). Dieu veut l'existence de ce qui arrive, y compris la désobéissance, sans l'agréer ni l'ordonner.",
        },
        {
          b: "p",
          t: "إِن تَكْفُرُوا۟ فَإِنَّ ٱللَّهَ غَنِىٌّ عَنكُمْ وَلَا يَرْضَىٰ لِعِبَادِهِ ٱلْكُفْرَ وَإِن تَشْكُرُوا۟ يَرْضَهُ لَكُمْ وَلَا تَزِرُ وَازِرَةٌ وِزْرَ أُخْرَىٰ ثُمَّ إِلَىٰ رَبِّكُم مَّرْجِعُكُمْ فَيُنَبِّئُكُم بِمَا كُنتُمْ تَعْمَلُونَ إِنَّهُۥ عَلِيمٌۢ بِذَاتِ ٱلصُّدُورِ (39:7) : « Si vous êtes ingrats, Dieu Se passe de vous ; Il n'agrée pas l'ingratitude chez Ses serviteurs. Si vous êtes reconnaissants, Il l'agrée pour vous. Nul ne portera le fardeau d'autrui. Puis c'est vers votre Seigneur que sera votre retour, et Il vous informera de ce que vous faisiez. Il connaît le contenu des cœurs. »",
        },
        {
          b: "rem",
          titre: "Les muʿtazilites lisent autrement",
          t: "Pour eux, ce verset montre que la volonté de Dieu ne va pas au mal ; ils lisent 76:30 comme une volonté de **permettre** et d'habiliter (tamkīn), non de produire l'acte. Les deux lectures disposent des mêmes versets ; le désaccord porte sur la manière de les ordonner entre eux.",
        },
        {
          b: "retenir",
          t: [
            "Dieu est un agent volontaire, selon les deux écoles du kalām ; les falāsifa en font une cause nécessitante.",
            "La volonté est un attribut spécificateur : elle choisit entre deux possibles égaux, quant au genre, à la forme, à la taille et au moment.",
            "Elle est éternelle (sinon régression) et efficace (ce qui est voulu existe).",
            "Les muʿtazilites la tiennent pour créée : voulant par essence, Dieu voudrait tout, donc le qabīḥ.",
            "Vouloir n'est pas agréer ni ordonner.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 8. Parole
    {
      id: "parole",
      titre: "La parole divine (kalām)",
      blocs: [
        {
          b: "p",
          t: "La parole est, avec les attributs négatifs et l'universalité du pouvoir, l'un des principaux points de discorde entre ashʿarites et muʿtazilites. La question est la même que pour tout attribut (est-il réel ?), avec un enjeu de plus : le Coran, parole de Dieu, est-il créé ?",
        },
        {
          b: "p",
          t: "وَرُسُلًا قَدْ قَصَصْنَٰهُمْ عَلَيْكَ مِن قَبْلُ وَرُسُلًا لَّمْ نَقْصُصْهُمْ عَلَيْكَ وَكَلَّمَ ٱللَّهُ مُوسَىٰ تَكْلِيمًا (4:164) : « Il y a des messagers dont Nous t'avons déjà raconté l'histoire, et des messagers dont Nous ne t'avons pas raconté l'histoire ; et Dieu a adressé Sa parole à Moïse, directement. »",
        },
        { b: "h", t: "La thèse muʿtazilite : la parole est créée" },
        {
          b: "p",
          t: "Pour le Qāḍī ʿAbd al-Jabbār (*al-Mughnī*, 7/3), la parole de Dieu est **du même genre que la nôtre** : des lettres et des sons séparés, un accident que Dieu crée dans des corps pour qu'il soit entendu et compris. Dire que Dieu est « parlant », c'est dire qu'Il crée la parole. La révélation se fait de même : Dieu crée la parole, l'ange l'entend et la transmet au prophète. Comme toutes les actions de Dieu sont originées, le Coran est **originé** (*ḥādith*, créé). D'où la formule *khalq al-Qurʾān*, « la création du Coran ».",
        },
        {
          b: "histoire",
          titre: "La mihna",
          t: "La doctrine du Coran créé fut imposée sous le calife abbasside al-Maʾmūn : c'est l'« épreuve » (*mihna*), de 833 environ à 848 environ, où les savants furent interrogés sur la question. Ahmad b. Ḥanbal (m. 241/855) s'y opposa et devint le symbole de la résistance. L'enjeu théologique n'est pas le prestige d'une doctrine, mais la nature de la révélation : un énoncé produit dans le temps, ou un attribut de Dieu ?",
        },
        { b: "h", t: "La thèse ashʿarite : la parole intérieure" },
        {
          b: "p",
          t: "Pour al-Ījī et les ashʿarites, la parole de Dieu est un **attribut éternel**, la **parole intérieure** (*kalām nafsī*), sens unique qui subsiste dans l'essence. Le **kalām lafẓī**, la parole verbale (suite de sons et de lettres), est la **manière dont ce sens est exprimé** : il est créé. Cette distinction permet de dire à la fois que le Coran est parole de Dieu et que sa récitation, en lettres et en sons, est créée.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Kalām nafsī", t: "Parole intérieure, éternelle, sens unique, attribut de l'essence. Elle se diversifie selon ses rattachements (ordre, interdiction, information)." },
            { titre: "Kalām lafẓī", t: "Parole verbale : lettres et sons, suite de sons qui s'écoulent, créée. C'est l'expression (*ʿibāra*) du sens intérieur." },
          ],
        },
        {
          b: "p",
          t: "Les ashʿarites appuient la distinction sur l'expérience : chez l'homme aussi, il y a une parole **intérieure**, que la langue n'exprime qu'ensuite. On cite à ce sujet un vers souvent attribué au poète al-Akhṭal (l'attribution est discutée) : la parole est dans le cœur, la langue n'en est que l'indice. Les māturīdites tiennent aussi une parole éternelle.",
        },
        {
          b: "p",
          t: "وَإِنْ أَحَدٌ مِّنَ ٱلْمُشْرِكِينَ ٱسْتَجَارَكَ فَأَجِرْهُ حَتَّىٰ يَسْمَعَ كَلَٰمَ ٱللَّهِ ثُمَّ أَبْلِغْهُ مَأْمَنَهُۥ ذَٰلِكَ بِأَنَّهُمْ قَوْمٌ لَّا يَعْلَمُونَ (9:6) : « Si l'un des associateurs te demande protection, accorde-la-lui jusqu'à ce qu'il entende la parole de Dieu ; puis fais-le parvenir en lieu sûr. Il en est ainsi parce que ce sont des gens qui ne savent pas. »",
        },
        {
          b: "p",
          t: "Ce verset est lu par les deux camps : on entend la parole de Dieu en entendant le Coran récité. Les ashʿarites en concluent que « parole de Dieu » se dit aussi de l'expression ; les muʿtazilites, que cette parole est ce que Dieu a produit.",
        },
        {
          b: "rem",
          titre: "Trois manières de loger la parole",
          t: "Le problème est de situer la parole par rapport à l'essence, qui ne peut recevoir d'événement nouveau (cinquième attribut négatif). Trois solutions : (1) la parole est créée **hors** de l'essence, dans des corps (muʿtazilites) ; (2) elle est un attribut **éternel** de l'essence, dont l'énoncé est créé (ashʿarites, māturīdites) ; (3) elle est un événement **dans** l'essence (Karrāmiyya), position qu'al-Ījī écarte par le cinquième attribut négatif.",
        },
        { b: "h", t: "Une objection muʿtazilite : « dire vrai » est-il éternel ?" },
        {
          b: "p",
          t: "Le Qāḍī reproche aux ashʿarites de rendre Dieu « véridique par Son essence ». Voici l'argument tel que la thèse le reconstruit : l'essence de Dieu est éternelle ; dire vrai, c'est émettre des lettres et des sons ; or lettres et sons ne sont pas éternels ; donc dire vrai n'est pas un attribut de l'essence.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "¬r"],
          conclusion: "¬p",
          legende: "$p$ : « dire vrai est un attribut de l'essence » ; $q$ : « dire vrai est éternel (comme l'essence) » ; $r$ : « des lettres et des sons sont éternels » (puisque dire vrai, c'est émettre lettres et sons). L'argument est valide : un syllogisme hypothétique suivi d'une négation du conséquent. L'enjeu est dans la deuxième prémisse, où « dire vrai » prend le sens de « lettres et sons ».",
        },
        {
          b: "p",
          t: "La réponse d'al-Ījī n'est pas de contester les prémisses, mais de **lever l'équivoque**. Il accorde que les lettres et les sons sont originés, et pose qu'il y a en plus un **sens** (*maʿnā*) qui subsiste dans l'essence divine, distinct des expressions (*ʿibārāt*) : c'est la parole intérieure. L'argument muʿtazilite vaut contre l'identification de « dire vrai » aux sons ; il ne touche pas l'attribut que les ashʿarites affirment. Le point de désaccord central est donc l'**existence** de la parole intérieure éternelle.",
        },
        {
          b: "p",
          t: "La suite du débat porte sur la **véracité** de Dieu : si Dieu pouvait faire un acte qabīḥ, pourrait-Il mentir, et quelle confiance accorder à Ses promesses et à Ses menaces ? C'est l'objet de « Dieu, obligation et mensonge divin », qui expose l'argument du Qāḍī sur la confiance, les trois arguments d'al-Ījī (le défaut, la parole intérieure éternelle avec l'objection d'al-Fanārī, le rapport du prophète) et la place du miracle. On n'y revient pas. Pour la sémantique de la véracité (ce que veut dire « Dieu dit vrai » chez les uns et chez les autres), voir « Sens, référence, vérité et signification ».",
        },
        {
          b: "retenir",
          t: [
            "Muʿtazilites : la parole de Dieu est de même genre que la nôtre, créée dans des corps ; le Coran est créé.",
            "Ashʿarites : un attribut éternel, la parole intérieure (kalām nafsī) ; la parole verbale (lafẓī) est créée et l'exprime.",
            "L'objection « dire vrai est lettres et sons » repose sur une équivoque que la distinction nafsī/lafẓī lève.",
            "Le point de désaccord central est l'existence de la parole intérieure éternelle.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ───────────────── niveau 1
    {
      id: "e01",
      niveau: 1,
      notions: ["kalam"],
      type: "qcm",
      question: "Selon la définition d'al-Ījī, qu'est-ce que le kalām ?",
      options: [
        o("La science qui donne la capacité d'établir les croyances religieuses par des preuves et d'écarter les doutes.", "C'est la définition par la fonction, que donne al-Ījī dans les *Mawāqif* : prouver et défendre.", true),
        o("La science qui traite de l'essence de Dieu, de Ses attributs et des états des contingents.", "C'est la définition par l'objet donnée par al-Jurjānī dans les *Taʿrīfāt*, non celle d'al-Ījī."),
        o("L'étude de la seule morale de l'islam.", "La morale n'est qu'un sujet parmi d'autres du kalām, et elle n'en est pas la définition."),
        o("La logique formelle d'Aristote appliquée au droit.", "Le kalām emploie la logique, mais ce n'est pas elle ; c'est une théologie dialectique."),
      ],
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["kalam"],
      type: "vraifaux",
      affirmation: "Les *Mawāqif* sont un commentaire écrit par al-Jurjānī.",
      juste: false,
      pourquoi: "Les *Mawāqif fī ʿilm al-kalām* sont l'œuvre d'al-Ījī. Al-Jurjānī en a écrit le commentaire de référence, le *Sharḥ al-Mawāqif*.",
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["plan"],
      type: "vraifaux",
      affirmation: "Pour al-Ījī, une fois la nécessité de Dieu prouvée, il faut une preuve distincte de Sa pré-éternité.",
      juste: false,
      pourquoi: "Al-Ījī estime que prouver la nécessité suffit : l'éternel sans commencement et sans fin est une conséquence de la nécessité. C'est précisément ce qui le sépare de la méthode des premiers théologiens, qui prouvaient chacune à part.",
    },
    {
      id: "e04",
      niveau: 1,
      notions: ["positifs"],
      type: "qcm",
      question: "Lequel de ces prédicats ne figure pas parmi les sept attributs positifs d'al-Ījī ?",
      options: [
        o("La justice.", "C'est un nom d'**acte**, non un attribut de l'essence : la liste d'al-Ījī ne retient que science, pouvoir, volonté, parole, vie, ouïe et vue.", true),
        o("La volonté.", "C'est le troisième attribut, après la science et le pouvoir dans l'ordre de l'exposé."),
        o("La vue.", "Elle figure parmi les sept, avec l'ouïe."),
        o("La parole.", "Elle figure parmi les sept : c'est la parole intérieure."),
      ],
    },
    {
      id: "e05",
      niveau: 1,
      notions: ["positifs"],
      type: "nombre",
      question: "Combien d'attributs positifs al-Ījī reconnaît-il à Dieu ?",
      reponse: 7,
      pourquoi: "Science, pouvoir, volonté, parole, vie, ouïe et vue : sept attributs.",
    },
    {
      id: "e06",
      niveau: 1,
      notions: ["negatifs"],
      type: "vraifaux",
      affirmation: "Dire que Dieu n'est pas un corps relève de la voie négative.",
      juste: true,
      pourquoi: "On décrit Dieu par ce qu'Il n'est pas : la corporéité est un caractère des contingents que le tanzīh écarte de Lui.",
    },
    // ───────────────── niveau 2
    {
      id: "e07",
      niveau: 2,
      notions: ["plan"],
      type: "qcm",
      question: "Dans quel ordre la thèse présente-t-elle les quatre éléments de la conception de Dieu chez al-Ījī ?",
      options: [
        o("Nécessité, attributs négatifs, unicité, attributs positifs.", "C'est l'ordre des *Mawāqif* tel que la thèse le résume.", true),
        o("Attributs positifs, unicité, nécessité, attributs négatifs.", "On part de la nécessité : c'est elle qui est « la pierre angulaire »."),
        o("Unicité, nécessité, attributs positifs, attributs négatifs.", "L'unicité vient après les attributs négatifs, puis les positifs."),
        o("Attributs négatifs, attributs positifs, nécessité, unicité.", "La nécessité est le point de départ, non l'aboutissement."),
      ],
    },
    {
      id: "e08",
      niveau: 2,
      notions: ["negatifs"],
      type: "qcm",
      question: "Que veut dire « temps » (*zamān*) dans la définition kalāmienne rapportée ?",
      options: [
        o("Un événement renouvelé et connu qui sert à déterminer un autre événement.", "C'est une définition par le repérage : le lever du soleil date une arrivée.", true),
        o("Le nombre du mouvement selon l'avant et l'après.", "C'est la définition d'Aristote, qui n'est pas celle du kalām dont il est question."),
        o("Une substance autosubsistante.", "C'est la position platonicienne étudiée chez Rāzī, non la définition kalāmienne simple."),
        o("Une propriété éternelle de Dieu.", "Dieu n'est pas dans le temps : le temps est créé."),
      ],
    },
    {
      id: "e09",
      niveau: 2,
      notions: ["negatifs"],
      type: "qcm",
      question: "Que signifient *ittiḥād* et *ḥulūl* ?",
      options: [
        o("L'union de deux choses en une seule ; l'installation de l'essence divine dans une autre chose.", "Les deux sont exclus de Dieu parce qu'ils contredisent sa nécessité et sa transcendance.", true),
        o("Le fait de ne pas avoir de commencement ; le fait de ne pas avoir de fin.", "Ce sont azalī et abadī."),
        o("Deux noms du pouvoir divin.", "Ce sont des attributs négatifs, non des noms du pouvoir."),
        o("L'impossibilité du mensonge ; l'impossibilité de l'injustice.", "Rien à voir : ce sont des questions de valeur des actes divins."),
      ],
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["qudra"],
      type: "qcm",
      question: "Comment al-Ījī définit-il la *qudra* ?",
      options: [
        o("Un attribut efficace qui produit selon la volonté, à la différence de la science.", "La science révèle, le pouvoir fait exister.", true),
        o("Un attribut qui spécifie l'un des deux objets du pouvoir.", "C'est la définition de la volonté."),
        o("Un attribut qui révèle tout le connaissable.", "C'est la science."),
        o("Un nom de l'essence sans réalité propre.", "C'est la thèse muʿtazilite, non celle d'al-Ījī."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["irada"],
      type: "vraifaux",
      affirmation: "Pour al-Ījī, c'est la volonté qui fait exister le contingent, le pouvoir ne faisant que le spécifier.",
      juste: false,
      pourquoi: "C'est l'inverse : le pouvoir fait exister, la volonté spécifie (genre, forme, taille, moment).",
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["parole"],
      type: "qcm",
      question: "Que sont le *kalām nafsī* et le *kalām lafẓī* pour les ashʿarites ?",
      options: [
        o("La parole intérieure, éternelle, sens unique ; la parole verbale, suite de sons, créée.", "Cette distinction permet de dire que le Coran est parole de Dieu et que sa récitation est créée.", true),
        o("Deux sortes de sons, l'un grave, l'autre aigu.", "Rien à voir avec des qualités sonores."),
        o("La parole de l'homme ; la parole des anges.", "Les deux termes se disent de Dieu."),
        o("Un attribut négatif ; un attribut positif.", "Les deux sont des aspects d'un même attribut positif : la parole."),
      ],
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["negatifs"],
      type: "formaliser",
      phrase: "Si Dieu est en un lieu, alors ce lieu est éternel.",
      dictionnaire: { p: "Dieu est en un lieu", q: "ce lieu est éternel" },
      attendue: "p → q",
      explication: "« Si… alors » est l'implication ; la conclusion de l'argument est la négation de p, obtenue en niant le dernier conséquent d'une chaîne qui commence par cette prémisse.",
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["agent"],
      type: "vraifaux",
      affirmation: "Les ashʿarites et les muʿtazilites tiennent tous deux que Dieu est un agent volontaire, à la différence des falāsifa.",
      juste: true,
      pourquoi: "C'est le point de convergence des deux écoles du kalām : Dieu est voulant (*murīd*) et libre de faire ou de ne pas faire. Les falāsifa en font une cause nécessitante (émanation).",
    },
    // ───────────────── niveau 3
    {
      id: "e15",
      niveau: 3,
      notions: ["negatifs"],
      type: "validite",
      consigne: "p : « Dieu est en un lieu » ; q : « ce lieu est éternel » ; r : « il existe un éternel autre que Dieu ». Prémisses : si p alors q ; si q alors r ; non r. Conclusion : non p. Le raisonnement est-il valide ?",
      premisses: ["p → q", "q → r", "¬r"],
      conclusion: "¬p",
      explication: "Deux conditionnels enchaînés, puis la négation du dernier conséquent : un modus tollens à deux étapes. La validité ne dit pas que les prémisses sont vraies ; la première (« si Dieu est en un lieu, Il y est depuis toujours ») est celle qu'on discute.",
    },
    {
      id: "e16",
      niveau: 3,
      notions: ["negatifs"],
      type: "validite",
      consigne: "q : « Dieu est un corps » ; p : « Dieu est une substance (jawhar) ». Prémisses : si Dieu est un corps, alors Il est une substance (tout corps est fait de substances) ; Dieu n'est pas un corps. Conclusion : Dieu n'est pas une substance. Le raisonnement est-il valide ?",
      premisses: ["q → p", "¬q"],
      conclusion: "¬p",
      explication: "Non : c'est une négation de l'antécédent. Avec q faux et p vrai, les deux prémisses sont vraies et la conclusion fausse. Pour que la conclusion soit atteinte, il faut une autre prémisse, propre au kalām : tout jawhar occupe l'espace, et Dieu n'en occupe aucun.",
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["unicite"],
      type: "validite",
      consigne: "p : « il y a deux puissants » ; q : « X vient des deux pouvoirs » ; r : « X vient d'un seul » ; s : « un même objet relève de deux pouvoirs efficaces » ; t : « une préférence sans préférant ». Prémisses : si p alors q ou r ; si q alors s ; si r alors t ; non s ; non t. Conclusion : non p. Valide ?",
      premisses: ["p → (q ∨ r)", "q → s", "r → t", "¬s", "¬t"],
      conclusion: "¬p",
      explication: "Un dilemme destructeur : on nie les deux conséquents s et t, donc on nie q et r, donc la disjonction q ou r, donc p. Aucune branche n'est oubliée dans la disjonction ; les absurdités s et t sont les prémisses à défendre.",
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["qudra"],
      type: "qcm",
      question: "« Tout acte magistral est l'acte d'un agent puissant ; le monde est un acte magistral ; donc le créateur du monde est un agent puissant. » Quelle est la forme de ce raisonnement ?",
      options: [
        o("Un syllogisme de la première figure, mode Barbara.", "Majeure universelle, mineure singulière (équivalente à une universelle), conclusion universelle affirmative : c'est Barbara.", true),
        o("Un modus tollens.", "Il n'y a pas de conditionnel ni de négation du conséquent."),
        o("Un syllogisme de la deuxième figure, mode Camestres.", "Camestres a une mineure et une conclusion négatives ; ici tout est affirmatif."),
        o("Une induction.", "On ne généralise pas à partir de cas : on applique une règle générale à un cas."),
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["caracteres"],
      type: "vraifaux",
      affirmation: "Pour al-Ījī, le rattachement actuel du pouvoir divin est infini, le rattachement potentiel est fini.",
      juste: false,
      pourquoi: "C'est l'inverse : le rattachement potentiel est infini (il tient à l'attribut lui-même), l'actuel est fini (il ne porte que sur les contingents effectivement créés).",
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["caracteres"],
      type: "qcm",
      question: "« Dieu peut créer d'autres mondes sans qu'Il le fasse. » Que cela illustre-t-il ?",
      options: [
        o("Que le rattachement potentiel du pouvoir excède l'actuel.", "Le pouvoir porte sur tout le possible ; ce qui est créé n'en est qu'une partie, finie.", true),
        o("Que le pouvoir de Dieu est limité.", "C'est le contraire : l'infini potentiel dépasse ce qui existe."),
        o("Que la volonté de Dieu est contingente.", "La volonté est éternelle ; ce qui varie est ce qu'elle fait advenir à son temps."),
        o("Que Dieu est une cause nécessitante.", "Une cause nécessitante produirait nécessairement tout ce qu'elle peut."),
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["universalite"],
      type: "qcm",
      question: "Dans la preuve d'al-Ījī, quelle condition fait d'une chose un objet du pouvoir divin ?",
      options: [
        o("Sa contingence.", "La contingence rend valable l'attachement ; l'essence a le même rapport à tous les contingents.", true),
        o("Sa bonté.", "Le pouvoir se rapporte aussi au mal : la valeur n'est pas la condition."),
        o("Son éternité.", "L'éternel n'est pas objet de pouvoir : il n'a pas besoin d'être produit."),
        o("Sa conformité à la volonté de l'homme.", "Rien de tel dans la preuve."),
      ],
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["universalite"],
      type: "vraifaux",
      affirmation: "D'après cette preuve, le pouvoir de Dieu s'étend aussi à ce qui est impossible par soi, comme un carré rond.",
      juste: false,
      pourquoi: "La condition d'être objet de pouvoir est la contingence ; l'impossible par soi n'est pas contingent. Que Dieu ne puisse pas le faire n'est pas une imperfection : ce n'est pas une chose.",
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["irada"],
      type: "qcm",
      question: "Pourquoi la volonté de Dieu ne peut-elle pas être originée, selon al-Ījī ?",
      options: [
        o("Elle aurait besoin d'une autre volonté pour exister, donc d'une chaîne infinie de volontés.", "La régression étant impossible, la volonté est éternelle.", true),
        o("Parce qu'elle se confond avec la science.", "Al-Ījī la distingue de la science et du pouvoir."),
        o("Parce que Dieu n'a pas de volonté.", "C'est la thèse des philosophes (cause nécessitante), non la sienne."),
        o("Parce que la volonté est un nom de l'essence.", "C'est la position muʿtazilite sur les attributs en général."),
      ],
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["positifs"],
      type: "qcm",
      question: "Que veut dire « ni identique ni autre » à propos d'un attribut divin chez les ashʿarites ?",
      options: [
        o("L'attribut est inséparable de l'essence, donc pas « autre » ; mais il n'est pas non plus identique à elle.", "Deux choses sont « autres » quand elles peuvent être séparées ; l'attribut ne l'est jamais, mais il garde sa réalité propre.", true),
        o("L'attribut n'existe pas.", "Au contraire : il est réel, existentiel."),
        o("L'attribut est identique à l'essence.", "C'est la position muʿtazilite."),
        o("L'attribut est créé.", "Les attributs sont éternels."),
      ],
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["agent"],
      type: "qcm",
      question: "Qui soutient que la volonté de Dieu est contingente (créée) ?",
      options: [
        o("Les muʿtazilites.", "Dieu n'est pas voulant par Son essence ni par une volonté éternelle : Sa volonté est créée.", true),
        o("Les ashʿarites.", "Ils tiennent la volonté pour un attribut éternel."),
        o("Les falāsifa.", "Ils nient la volonté au sens du choix : Dieu est cause nécessitante."),
        o("Personne.", "C'est une position précise de l'école muʿtazilite."),
      ],
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["parole"],
      type: "vraifaux",
      affirmation: "Pour les ashʿarites, la récitation du Coran (lettres et sons) est un attribut éternel de Dieu.",
      juste: false,
      pourquoi: "Seule la parole intérieure (kalām nafsī) est éternelle. La suite de sons et de lettres est créée : c'est l'expression du sens éternel.",
    },
    // ───────────────── niveau 4
    {
      id: "e27",
      niveau: 4,
      notions: ["unicite"],
      type: "validite",
      consigne: "p : « il y a deux puissants » ; q : « X vient des deux pouvoirs » ; r : « X vient d'un seul ». Un lecteur écarte seulement la première branche : si p alors q ou r ; non q. Conclusion : non p. Valide ?",
      premisses: ["p → (q ∨ r)", "¬q"],
      conclusion: "¬p",
      explication: "Non : il reste r. Avec p vrai, q faux et r vrai, les deux prémisses sont vraies et la conclusion fausse. Al-Ījī doit donc écarter aussi la seconde branche, par la préférence sans préférant.",
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["universalite"],
      type: "validite",
      consigne: "p : « l'essence a le même rapport à tout contingent » ; q : « la contingence suffit à faire d'une chose un objet de pouvoir » ; r : « le pouvoir divin se rapporte à tout contingent ». Prémisses : p ; si p et q alors r. Conclusion : r. Valide ?",
      premisses: ["p", "(p ∧ q) → r"],
      conclusion: "r",
      explication: "Non : il manque q. Avec p vrai, q faux et r faux, les deux prémisses sont vraies. C'est précisément la prémisse que les adversaires contestent, en restreignant les objets de pouvoir.",
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["universalite"],
      type: "qcm",
      question: "Qui soutient que le pouvoir de Dieu ne peut pas s'exercer sur ce dont Il connaît le qubḥ ?",
      options: [
        o("Al-Naẓẓām.", "Il restreint le pouvoir divin aux actes ḥasan, sans admettre un second pouvoir éternel.", true),
        o("Les dualistes.", "Ils posent deux pouvoirs éternels, l'un du bien, l'autre du mal."),
        o("Al-Jubbāʾī.", "Il exclut du pouvoir de Dieu l'acte précis du serviteur, par l'obstruction mutuelle."),
        o("Les philosophes.", "Ils font passer l'effet de Dieu par le premier intellect, sans appel à la valeur."),
      ],
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["agent"],
      type: "validite",
      consigne: "p : « Dieu veut par Son essence » ; q : « Il veut tout » ; r : « Il veut aussi le qabīḥ » ; s : « Dieu a une imperfection ». Prémisses : si p alors q ; si q alors r ; si r alors s ; non s. Conclusion : non p. Valide ?",
      premisses: ["p → q", "q → r", "r → s", "¬s"],
      conclusion: "¬p",
      explication: "Un modus tollens à trois étapes : valide. Les ashʿarites contestent la validité matérielle, non la forme : ils nient que vouloir le qabīḥ soit une imperfection (il n'y a pas de qubḥ rationnel).",
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["irada"],
      type: "qcm",
      question: "Pourquoi un sunnite peut-il dire que Dieu veut l'existence de la désobéissance sans la vouloir « moralement » ?",
      options: [
        o("Parce que vouloir (irāda) l'existence d'une chose n'est pas l'agréer (riḍā) ni l'ordonner (amr).", "Dieu veut ce qui advient, mais n'agrée pas le mal et ne l'ordonne pas : 39:7 le dit pour l'ingratitude.", true),
        o("Parce que la désobéissance n'existe pas.", "Elle existe : le débat n'est pas sur l'existence."),
        o("Parce que la volonté de Dieu est contingente.", "C'est la position muʿtazilite ; la distinction vaut sans elle."),
        o("Parce que la volonté se confond avec la science.", "Al-Ījī les distingue."),
      ],
    },
    {
      id: "e32",
      niveau: 4,
      notions: ["parole"],
      type: "validite",
      consigne: "p : « dire vrai est un attribut de l'essence » ; q : « dire vrai est éternel » ; r : « des lettres et des sons sont éternels ». Prémisses : si p alors q ; si q alors r ; non r. Conclusion : non p. Valide ?",
      premisses: ["p → q", "q → r", "¬r"],
      conclusion: "¬p",
      explication: "Oui : c'est un modus tollens à deux étapes. Al-Ījī ne l'attaque pas par la forme : il montre que « dire vrai » est pris dans deux sens (sons / sens intérieur), de sorte que la prémisse « si q alors r » ne vaut que pour le premier.",
    },
    {
      id: "e33",
      niveau: 4,
      notions: ["negatifs"],
      type: "qcm",
      question: "« Tout ce qui possède une qualité sensible est un corps ; Dieu n'est pas un corps ; donc Dieu ne possède aucune qualité sensible. » Quel mode du syllogisme ?",
      options: [
        o("Camestres (deuxième figure).", "Majeure universelle affirmative, mineure et conclusion universelles négatives, le moyen terme (corps) étant prédicat des deux prémisses.", true),
        o("Barbara (première figure).", "Barbara n'a que des propositions affirmatives."),
        o("Celarent (première figure).", "Dans Celarent, la majeure est négative."),
        o("Darii (première figure).", "Darii a une conclusion particulière."),
      ],
    },
    // ───────────────── niveau 5
    {
      id: "e34",
      niveau: 5,
      notions: ["unicite", "universalite"],
      type: "qcm",
      question: "Pourquoi l'argument de la pluralité des puissants présuppose-t-il l'universalité du pouvoir ?",
      options: [
        o("Parce que sa deuxième prémisse dit que le pouvoir de chacun se rapporte également à tout contingent.", "Sans cela, chacun pourrait avoir son domaine et X ne serait pas un objet commun ; il n'y aurait ni double effet, ni préférence sans préférant.", true),
        o("Parce que l'universalité prouve que Dieu est éternel.", "L'éternité est établie par l'impossibilité de la régression, non par l'universalité."),
        o("Parce que l'unicité est une conséquence de la nécessité.", "C'est la voie des philosophes, qu'al-Ījī refuse."),
        o("Il ne la présuppose pas.", "Le raisonnement tombe si on retire l'égal rapport de chacun à tout contingent."),
      ],
    },
    {
      id: "e35",
      niveau: 5,
      notions: ["caracteres"],
      type: "qcm",
      question: "Dans la preuve que le pouvoir de Dieu est un, quelle branche exclut qu'il procède de l'essence ?",
      options: [
        o("La liberté de choix : un pouvoir issu de l'essence serait une nécessité de l'essence, rapporté à tout sans choix.", "Un agent libre n'a pas des pouvoirs câblés par son essence ; la volonté fait le choix.", true),
        o("L'éternité : l'éternel n'est pas objet de pouvoir.", "C'est le motif qui exclut la dépendance à l'un des pouvoirs composants."),
        o("L'infinité : un pouvoir infini ne peut procéder de rien.", "L'infinité est un autre caractère, prouvé par la distinction quantité/qualité."),
        o("La parole : un pouvoir ne peut procéder que d'un ordre.", "Aucun lien."),
      ],
    },
    {
      id: "e36",
      niveau: 5,
      notions: ["parole"],
      type: "qcm",
      question: "Quelle est la nature de la réponse d'al-Ījī à l'argument muʿtazilite sur « dire vrai » ?",
      options: [
        o("Il lève une équivoque : « dire vrai » désigne les sons (originés) ou le sens intérieur (éternel).", "Il accorde que lettres et sons sont originés ; il affirme en plus un sens subsistant dans l'essence.", true),
        o("Il nie que l'essence soit éternelle.", "Il l'accorde, c'est la prémisse de départ."),
        o("Il nie la validité de la forme de l'argument.", "La forme est valide : un modus tollens."),
        o("Il admet la conclusion : dire vrai n'est pas un attribut de Dieu.", "Il maintient que la véracité est liée à la parole intérieure, éternelle."),
      ],
    },
    {
      id: "e37",
      niveau: 5,
      notions: ["universalite", "irada"],
      type: "qcm",
      question: "Le pouvoir de Dieu embrasse tous les contingents, et pourtant Dieu ne crée pas tout ce qu'Il peut. Comment les ashʿarites lèvent-ils la tension ?",
      options: [
        o("Le pouvoir se rapporte potentiellement à tout le possible ; la volonté spécifie ce qui passe à l'existence (rattachement actuel, fini).", "Pouvoir, volonté et distinction potentiel/actuel s'articulent : l'agent volontaire peut faire ou ne pas faire.", true),
        o("Le pouvoir de Dieu est limité par la valeur.", "C'est la thèse d'al-Naẓẓām, qu'al-Ījī réfute."),
        o("Dieu est une cause nécessitante qui produit tout ce qu'elle peut.", "C'est la position des falāsifa, contre laquelle l'argument est dirigé."),
        o("Il n'y a pas de tension : le pouvoir et la volonté sont le même attribut.", "Al-Ījī les distingue : le pouvoir produit, la volonté spécifie."),
      ],
    },
    {
      id: "e38",
      niveau: 5,
      notions: ["parole", "negatifs"],
      type: "qcm",
      question: "Qui logent la parole de Dieu comme un événement dans Son essence, et pourquoi al-Ījī les écarte-t-il ?",
      options: [
        o("Les Karrāmiyya ; parce qu'aucun événement originé ne peut survenir dans l'essence divine.", "C'est le cinquième attribut négatif, qui sert aussi à situer la parole.", true),
        o("Les muʿtazilites ; parce que Dieu n'a pas de parole.", "Pour eux, la parole est créée hors de l'essence, dans des corps."),
        o("Les ashʿarites ; parce que la parole est éternelle.", "C'est leur propre position : parole éternelle, expression créée."),
        o("Les falāsifa ; parce que le temps est éternel.", "Ils ne posent pas la question en ces termes."),
      ],
    },
  ],
};
