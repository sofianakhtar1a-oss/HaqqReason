import type { Chapitre, Exercice } from "../../contenu/types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

export const raziPerfectionProphetie: Chapitre = {
  id: "razi-perfection-prophetie",
  titre: "Rāzī perfectionniste : vertu, perfection et prophétie",
  resume:
    "La seconde moitié de l'éthique téléologique de Fakhr al-Dīn al-Rāzī d'après Shihadeh : la perfection (kamāl) comme troisième sens de ḥusn et qubḥ et comme fin dernière avec le plaisir, l'amour et le désir de Dieu, la vertu comme science et purification de l'âme, ce que Rāzī garde et rejette d'Ibn Sīnā, la supériorité des anges et des prophètes, la prophétie comme perfectionnement des imparfaits, la Loi et la sotériologie en quatre étapes, et la conciliation du perfectionnisme et du conséquentialisme.",
  notions: [
    { id: "troisieme-sens", nom: "Le troisième sens de ḥusn et qubḥ : perfection (kamāl) et imperfection (naqṣ), et ses sources" },
    { id: "niveaux", nom: "Perfection dans l'être, les attributs et les actes ; khayr et sharr d'essence et d'action" },
    { id: "perfectionnisme", nom: "Le perfectionnisme moral, son évolution chez Rāzī et son rapport au conséquentialisme" },
    { id: "fins", nom: "Plaisir et perfection : deux fins dernières et l'argument de la régression" },
    { id: "amour", nom: "L'amour de Dieu : récompense, obéissance ou perfection ; le désir infini (shawq)" },
    { id: "science-pouvoir", nom: "Science et pouvoir : les deux perfections de l'âme ; les trois orientations des âmes" },
    { id: "therapie", nom: "La science du caractère : vices, thérapies contemplative et pratique, vertu comme purification, optimisme moral" },
    { id: "ibn-sina", nom: "Ibn Sīnā et Rāzī : plaisir intellectuel, juste milieu, perfectionnement de soi" },
    { id: "anges", nom: "Anges et prophètes : les critères de supériorité (effort, voiles, science et pouvoir)" },
    { id: "necessite", nom: "La nécessité de la prophétie : trois fondements, le dilemme de Rāzī et l'aṣlaḥ" },
    { id: "takmil", nom: "Le perfectionnement des imparfaits (takmīl al-nāqiṣīn) : degrés des âmes, prophète et walī" },
    { id: "sources", nom: "Jāḥiẓ, Ghazālī, Shahrastānī et les falāsifa : les sources de la preuve" },
    { id: "loi", nom: "La Loi, la sotériologie et la division de la philosophie pratique et théorique" },
    { id: "constance", nom: "La constance de la visée perfectionniste : taʿẓīm, shafaqa et abrogation" },
    { id: "etapes", nom: "Les quatre étapes : sharīʿa, ṭarīqa, ḥaqīqa, nubuwwa" },
    { id: "spheres", nom: "Sphère privée et sphère publique : le perfectionnisme réservé au privé, deux disciplines non unifiées" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "sens",
      titre: "Le troisième sens de ḥusn et qubḥ : la perfection",
      blocs: [
        {
          b: "p",
          t: "Ce chapitre est la seconde moitié de l'éthique téléologique que Shihadeh reconstruit chez Fakhr al-Dīn al-Rāzī (m. 606/1210). La première, l'éthique de l'**action**, est conséquentialiste : elle est étudiée dans « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa » et dans « Rāzī contre le réalisme muʿtazilite et éthique divine ». La seconde, l'éthique du **caractère**, est perfectionniste : elle dit ce qu'est une âme accomplie, comment on le devient et à quoi sert un prophète. La vie, les œuvres et la thèse d'ensemble sont dans « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action », qu'on ne résume pas ici.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce que ce chapitre traite", t: "La perfection comme sens de la valeur et comme fin ; l'amour de Dieu ; la vertu, la science et le pouvoir ; la critique d'Ibn Sīnā ; la supériorité des anges et des prophètes ; la prophétie comme perfectionnement ; la Loi et la sotériologie ; l'unité de l'éthique de Rāzī." },
            { titre: "Ce qu'il renvoie ailleurs", t: "L'analyse du plaisir et de la douleur, le pessimisme tardif (« Rāzī : plaisir, douleur et pessimisme »). La convention, l'ordre et le pouvoir (« Rāzī conventionnaliste : convention, ordre et pouvoir »). La psychologie de l'âme et de la révélation (« Âme et volonté dans la tradition islamique »). Les preuves de la prophétie (« Témoignage, miracle et preuves de la prophétie en islam »)." },
          ],
        },
        { b: "h", t: "Un sens que tout le monde admet" },
        {
          b: "p",
          t: "Les mots ḥusn (le beau, le bon) et qubḥ (le laid, le mauvais) ont trois sens dans les manuels de kalām : la convenance à la nature de l'agent, la perfection ou l'imperfection, le mérite de récompense ou de châtiment. La division est présentée, avec ses enjeux, dans « Ḥusn et qubḥ : définitions et trois sens », et son rôle dans l'éthique de Rāzī dans « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa ». Un seul nous occupe ici : celui de la perfection, que Shihadeh appelle le **troisième sens** parce qu'il le range après la convenance (le sens conséquentialiste) et après le sens légal.",
        },
        {
          b: "def",
          titre: "perfection (kamāl) et imperfection (naqṣ)",
          t: "Pour Rāzī, la **perfection** (*kamāl*) d'une chose est l'existence en elle de ce qu'il convient qu'elle possède, eu égard à son espèce, à son genre ou à son essence (*wujūd shayʾ li-shayʾ min shaʾnihi an yakūna lahu*). L'**imperfection** (*naqṣ*) est l'absence de ce qui lui revient ainsi. Dire d'une chose qu'elle est ḥasan en ce sens, c'est dire qu'elle est parfaite ; qabīḥ, qu'elle est défectueuse.",
        },
        {
          b: "ex",
          titre: "« La science est bonne, l'ignorance est mauvaise »",
          t: "L'exemple de Rāzī n'est ni un ordre ni un calcul de plaisir. Il ne dit pas que la science est commandée par Dieu, ni qu'elle rend heureux celui qui la possède : il dit qu'une âme douée de raison qui sait possède ce qui convient à une âme douée de raison, et qu'une âme qui ignore en manque. Le jugement porte sur un **état** de l'être, non sur un acte.",
        },
        {
          b: "p",
          t: "Selon Shihadeh, Rāzī est le premier théologien à juxtaposer systématiquement les trois sens dans ses livres de kalām, depuis l'*Ishāra* (f. 32b), puis dans le *Maḥṣūl* (I/1, 159), la *Nihāya* (f. 195a) et l'*Arbaʿīn* (246). Le mérite de cette observation est de montrer que la division n'est pas un simple héritage scolaire : il lui donne une fonction dans sa propre théorie. Un lecteur prudent retiendra qu'il s'agit de l'interprétation de Shihadeh sur la chronologie, que le détail des devanciers (voir la section sur les sources) nuance.",
        },
        { b: "h", t: "Une généalogie disputée" },
        {
          b: "histoire",
          titre: "Ibn Taymiyya sur l'origine du troisième sens",
          t: [
            "Ibn Taymiyya (m. 728/1328), qui critique Rāzī en bien des points, écrit que certains affirment, par consensus, un troisième sens de « bon » et de « mauvais » : l'acte comme attribut de perfection ou d'imperfection. Selon lui, la plupart des premiers mutakallimūn ne l'avaient pas mentionné ; certains plus tardifs, comme Rāzī, l'évoquent, et l'ont pris aux falāsifa.",
            "Shihadeh confirme en partie cette remarque d'un adversaire de l'école : l'influence philosophique est réelle. Mais il ajoute que les ashʿarites classiques connaissaient déjà ce sens, dans la langue ordinaire et dans certains contextes techniques. Ils le comprenaient toutefois comme la description de faits **non moraux** sur les êtres, et s'en servaient pour expliquer les attributs divins de justice et de sagesse (voir, sur ce point, « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa »). Ce que fait Rāzī est d'en tirer une éthique.",
          ],
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Parce que le sens de la perfection est admis par les deux camps, ashʿarites comme muʿtazilites, le parler de la perfection de Dieu ne soulève pas la querelle de la valeur morale : on peut dire que Dieu est parfait sans dire qu'il est soumis à une norme. C'est ce qui permet à Rāzī, dans le chapitre « Rāzī contre le réalisme muʿtazilite et éthique divine », de refuser à Dieu tout motif d'agir tout en maintenant sa perfection absolue. Le troisième sens est donc à la fois ce qui rattache Rāzī aux philosophes et ce qui protège sa théologie.",
        },
        { b: "h", t: "Trois niveaux de perfection" },
        {
          b: "p",
          t: "Dans le *Kitāb al-nafs wa-l-rūḥ* et dans le *Tafsīr* (IV, 232), Rāzī distingue ce en quoi un être peut être parfait. Cette distinction règle ce que l'on peut dire de l'homme et de Dieu.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Perfection dans l'être", t: "Exister nécessairement par son essence, se suffire à soi-même, être unique dans son essence. Elle n'appartient qu'à **Dieu**. Sur l'Être nécessaire (*wājib al-wujūd*), voir « Nécessaire, possible, cause et Dieu comme Être nécessaire »." },
            { titre: "Perfection dans les attributs", t: "Posséder des attributs accomplis. Les humains ne perfectionnent que deux attributs de leur âme : le **savoir** (*ʿilm*) et le **pouvoir** (*qudra*). C'est le champ de la vertu (section « La vertu : science, pouvoir et purification de l'âme »)." },
            { titre: "Perfection dans les actes", t: "Les actes humains se disent parfaits ou imparfaits d'après leurs **conséquences**, c'est-à-dire d'après le plaisir ou la douleur qu'ils causent. Ici le perfectionnisme rejoint le conséquentialisme." },
          ],
        },
        { b: "h", t: "Bonté d'essence, bonté d'action" },
        {
          b: "p",
          t: "Dans le *Tafsīr* (IV, 232), Rāzī remarque que la **bonté** (*khayr*) d'une chose vient de son essence ou de ses actes, et il en va de même pour le **mal** (*sharr*). La bonté d'essence est la possession de toute perfection et de toute majesté (*jalāl*) possibles ; le mal d'essence est son contraire. La bonté d'action est le plaisir et la joie, et ce qui est un moyen (*wasīla*) vers eux ou vers l'un d'eux. Shihadeh y lit la clef de l'unité de l'éthique de Rāzī : deux évaluations différentes, qui n'ont pas le même objet.",
        },
        {
          b: "def",
          titre: "perfectionnisme moral",
          t: "Le **perfectionnisme moral** est la théorie selon laquelle le bien se définit par une notion **objective** de la nature humaine : est bon ce qui sert la perfection humaine, ou en est un aspect. Il se distingue de l'hédonisme (le bien est le plaisir), de la déontologie (le bien est le respect d'un devoir) et du conséquentialisme (le bien est la bonne conséquence) ; pour ces différences, voir « L'éthique du kalām : cadre, sources et auteurs » et « Déontologie et conséquentialisme ». En philosophie contemporaine, la référence est Thomas Hurka, *Perfectionism* (1993).",
        },
        {
          b: "p",
          t: "Chez Rāzī, l'éthique de l'action est donc un conséquentialisme **subjectiviste** (« bon pour x »), et l'éthique du caractère un perfectionnisme : des jugements de valeur sur l'essence d'une âme, évaluée par rapport à une notion objective de ce qu'est une âme parfaite. La perfection du savant ne dépend pas de l'avis de qui que ce soit. C'est une différence de fond avec la valeur de l'action, et c'est elle qui rend l'unité des deux éthiques problématique : Shihadeh la tient pour établie au niveau métaéthique, non au niveau normatif (voir la dernière section).",
        },
        { b: "h", t: "Un perfectionnisme qui vient tard" },
        {
          b: "p",
          t: "La perfection n'a pas toujours eu cette place. Dans le plus ancien de ses livres, les *Uṣūl al-dīn*, Rāzī accepte la position ashʿarite classique sur cette classe de termes et le volontarisme (la valeur est la relation de l'acte au discours de la Loi). Il abandonne vite le volontarisme au profit du conséquentialisme. Dans l'*Ishāra* et la *Nihāya*, l'accent reste sur les actes, et la définition par la perfection demeure « non liée à une position morale » : elle n'est qu'un sens parmi d'autres.",
        },
        {
          b: "p",
          t: "La raison tient à une doctrine du kalām classique que Rāzī accepte alors : l'essence de l'homme est **purement physique**. Dès lors, la perfection humaine et le plaisir intellectuel (*ladhdha ʿaqliyya*) que défend Ibn Sīnā (un plaisir supérieur à celui du corps, qui accompagne l'atteinte de la perfection théorique) n'ont pas de sens pour lui. Le passage au dualisme de l'âme (voir « Âme et volonté dans la tradition islamique ») ouvre la voie du perfectionnisme de la maturité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Rāzī du kalām classique", t: "L'homme est un corps ; pas de plaisir intellectuel ; le salut tient à la croyance correcte, à l'obéissance à la Loi, à l'attente de la récompense et à la crainte du châtiment, avec une résurrection corporelle ; l'amour de Dieu est l'obéissance (un attribut d'action, *ṣifat fiʿl*). Références : *Uṣūl al-dīn* (f. 351 et suiv. ; f. 243) ; *Ishāra* (f. 63a) ; *Nihāya* (f. 248a, 263b-265b) ; *Tafsīr* (IV, 231-234 ; VIII, 18-19) ; Shihadeh, « From al-Ghazālī to al-Rāzī », 172-173." },
            { titre: "Rāzī de la maturité", t: "L'âme est distincte du corps ; la perfection théorique procure un plaisir intellectuel ; l'amour de Dieu est l'amour de la perfection suprême ; la prophétie perfectionne les imparfaits ; la Loi est un chemin vers la perfection. Œuvres : *Kitāb al-nafs wa-l-rūḥ*, *Maṭālib*, *Tafsīr* (parties tardives), *Maʿālim*." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Troisième sens de ḥusn et qubḥ : la **perfection** (*kamāl*), l'existence en une chose de ce qui lui convient selon son espèce, son genre ou son essence ; le contraire est le *naqṣ*. Exemple : « la science est bonne, l'ignorance est mauvaise ».",
            "Ibn Taymiyya y voit un emprunt aux falāsifa ; Shihadeh le confirme en partie, mais note que les ashʿarites le connaissaient comme description de faits non moraux.",
            "Trois niveaux de perfection : dans l'être (Dieu seul), dans les attributs (savoir et pouvoir, pour l'homme), dans les actes (jugés à leurs conséquences).",
            "Khayr et sharr : d'essence (perfection ou imperfection) ou d'action (plaisir et joie, et leurs moyens). L'éthique de l'action est conséquentialiste et subjectiviste ; celle du caractère, perfectionniste et objective.",
            "Le perfectionnisme de Rāzī est tardif : il tient à l'abandon du physicalisme du kalām classique.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "fins",
      titre: "Plaisir et perfection : deux fins dernières",
      blocs: [
        {
          b: "p",
          t: "La théorie conséquentialiste de l'action fait du plaisir et de la douleur la mesure de la valeur (voir « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action » pour l'hédonisme psychologique). Le perfectionnisme y ajoute une thèse : le plaisir n'est pas la seule fin dernière. **Le plaisir et la perfection sont deux fins humaines simples et primaires, recherchées pour elles-mêmes**, et elles ne s'excluent pas. Rāzī l'écrit dans le *Tafsīr* (IV, 232) : que le plaisir soit aimé en soi n'interdit pas que la perfection le soit aussi.",
        },
        { b: "h", t: "L'argument des fins dernières" },
        {
          b: "p",
          t: "L'argument se trouve dans le *Kitāb al-nafs wa-l-rūḥ* (19-20) et dans les *Maṭālib* (III, 21-22 ; III, 348-349). Rāzī part d'un constat que nous connaissons **spontanément** (*bi-l-badāha*) : on aime une chose et on en déteste une autre. Il en demande la raison.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Ou bien certaines choses sont aimées en soi et d'autres haïes en soi ; ou bien chaque chose est aimée ou haïe seulement parce qu'elle conduit à autre chose.",
            "La seconde branche est absurde : une chaîne de moyens dont chacun n'est aimé que pour le suivant se prolonge à l'infini ou tourne en cercle (régression à l'infini ou cercle vicieux).",
            "Il y a donc des choses aimées en soi.",
            "Quand on les cherche par examen, on n'en trouve que deux : le plaisir et la perfection. Symétriquement, la douleur et l'imperfection sont désagréables en soi.",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "Le noyau de l'argument. $p$ : tout ce qui est aimé ne l'est que comme moyen vers autre chose. $q$ : la chaîne des moyens s'étend à l'infini ou tourne en cercle. Si tout n'était que moyen, la chaîne serait sans terme ; or une chaîne sans terme est absurde (¬q) ; donc il y a un terme, une fin aimée en soi. C'est un *modus tollens* ; la seconde partie (« il n'y a que deux fins ») est un autre pas, d'une autre nature.",
        },
        {
          b: "piege",
          titre: "Deux pas qui n'ont pas la même force",
          t: "L'élimination de la régression est un raisonnement **déductif** : sa forme est valide, et il suffit de contester la prémisse de l'absurdité de la chaîne pour le refuser. Le passage « il n'y a que le plaisir et la perfection » est, lui, une **énumération par examen** : elle ne démontre pas qu'il n'existe aucune autre fin ; elle l'affirme au terme d'une recherche. La valeur de la conclusion dépend donc de la recherche, et un défenseur d'une autre fin (la justice, l'obéissance à Dieu, le bien d'autrui) pourrait contester qu'elle ait été assez large. Pour la distinction entre un raisonnement déductif valide et une induction qui fonde une généralisation, voir « Arguments valides et sophismes formels » (logique propositionnelle) et « Induction, analogie, absurde » (manṭiq).",
        },
        { b: "h", t: "Deux noms pour une seule réalité ?" },
        {
          b: "p",
          t: "Une dernière étape de l'argument unifie les deux fins. Ce qui est agréable conduit à la **perfection de l'état de celui qui jouit** (*kamāl ḥāl al-multadhdh*), et la perfection est elle-même agréable. En réalité, ils ne diffèrent pas : on appelle **plaisir** ce qui est agréable pour le corps, **perfection** ce qui l'est pour l'esprit. Rāzī en déduit que la perfection est aimée pour elle-même, *en tant que perfection* (*maḥbūb li-dhātihi bi-dhātihi min ḥaythu annahu kamāl*), et non seulement pour le plaisir qu'elle apporte.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Plaisir", t: "Ce qui est agréable à la perception physique : le goût, le toucher, la satisfaction du corps." },
            { titre: "Perfection", t: "Ce qui est agréable pour l'esprit : la connaissance, la possession de ce qui convient à l'âme." },
            { titre: "Douleur et imperfection", t: "Déplaisantes en soi, de la même manière : la douleur du corps, le défaut de l'âme." },
          ],
        },
        {
          b: "rem",
          titre: "Une relation à double sens",
          t: "Shihadeh observe que la perfection d'un aspect de l'individu est **objective**, mais qu'elle résulte de l'expérience **subjective** du plaisir ; et que ce plaisir, à son tour, perfectionne l'état subjectif de la personne : satisfaction, accomplissement ou bonheur. Le plaisir et la perfection se nourrissent donc : on ne peut dire lequel vient d'abord. C'est ce qui permet à Rāzī de tenir ensemble une valeur relative (le plaisir de chacun) et une valeur objective (la perfection).",
        },
        {
          b: "p",
          t: "Cette unification pose une question. Si plaisir et perfection ne sont que deux aspects d'une même réalité, y a-t-il vraiment **deux** fins ? On peut répondre que la thèse porte sur l'irréductibilité à des moyens, non sur la distinction des deux entre eux : aucune des deux n'est un simple moyen. Le texte de Rāzī, tel que le rapporte Shihadeh, affirme les deux en même temps, et c'est le lecteur qui doit choisir entre une lecture à deux fins et une lecture à une fin à deux aspects.",
        },
        { b: "h", t: "Un amour qui n'est pas intéressé" },
        {
          b: "ex",
          titre: "Les histoires de héros",
          t: "Quand on raconte à quelqu'un l'histoire d'un homme courageux, il l'admire et l'aime, sans qu'il en tire aucun bénéfice (*Nafs*, 20 ; *Tafsīr*, IV, 232 ; VIII, 19). L'amour de la perfection d'**autrui** existe donc : l'auditeur n'y gagne rien. L'exemple montre que la perfection est aimée pour elle-même et non pour ce qu'elle rapporte à celui qui l'aime.",
        },
        {
          b: "p",
          t: "L'exemple a une portée plus large que celle d'une illustration : il atténue l'**égoïsme psychologique** de la théorie du motif, selon laquelle tout agent cherche son plaisir ou la fuite de sa douleur (voir « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action »). L'amour de la perfection n'est pas intéressé. Mais le texte ne dit pas que l'acte d'admirer n'est pas lui-même agréable : il dit que son objet n'est pas l'intérêt de l'admirateur. La distinction entre l'objet d'un désir et le plaisir qu'il procure est celle sur laquelle repose le débat entre égoïsme et altruisme (« Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa », section sur l'altruisme).",
        },
        { b: "h", t: "Trois perfections, trois plaisirs" },
        {
          b: "p",
          t: "Chaque perfection de l'homme correspond à un plaisir de la faculté qui l'éprouve. L'analyse de ces plaisirs, de leur durée et de leur valeur est l'objet de « Rāzī : plaisir, douleur et pessimisme » ; on n'en retient ici que la correspondance, parce qu'elle règle la suite du chapitre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Perfection théorique (le savoir)", t: "Plaisir **intellectuel** (*ʿaqlī*) : le plaisir de connaître. Il survit à la mort du corps (voir la section sur la vertu)." },
            { titre: "Perfection corporelle", t: "Plaisir **sensoriel** (*ḥissī*) : manger, boire, la jouissance du corps." },
            { titre: "Perfection sociale (pouvoir, statut)", t: "Plaisir **imaginatif** (*khayālī*) : le plaisir d'être obéi, d'avoir un rang (*jāh*), de dominer." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Le plaisir et la perfection sont les deux fins recherchées en soi ; on ne peut les réduire à des moyens.",
            "L'argument : si tout était moyen, la chaîne irait à l'infini ou en cercle ; elle est absurde (*modus tollens*) ; il y a des fins en soi ; l'examen n'en trouve que deux. Le premier pas est déductif, le second est une énumération.",
            "Plaisir et perfection sont, selon Rāzī, deux faces d'une réalité : le plaisir est la perfection du corps, la perfection est le plaisir de l'esprit. Rapport à double sens, objectif et subjectif.",
            "La perfection est aimée en soi, même celle d'autrui : l'exemple du héros atténue l'égoïsme psychologique.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "amour",
      titre: "L'amour de Dieu et le désir de Dieu",
      blocs: [
        {
          b: "p",
          t: "Si la perfection est aimée pour elle-même, celle qui est parfaite sans mesure est aimable sans mesure. Rāzī tire cette conséquence dans une question que les théologiens se posent depuis longtemps : que veut dire « aimer Dieu » ? Trois mots y reviennent : **maḥabba** (l'amour), **ʿishq** (l'amour passionné) et **shawq** (le désir ardent, la nostalgie de ce qu'on n'a pas encore pleinement).",
        },
        { b: "h", t: "Deux conceptions de l'amour de Dieu" },
        {
          b: "p",
          t: "Pour la majorité des mutakallimūn, l'amour est une espèce de **volonté** (*irāda*). Or la volonté ne peut porter que sur du contingent, sur ce qui peut être ou ne pas être. Dieu est nécessaire : on ne peut donc pas le « vouloir ». « Nous aimons Dieu » doit alors se comprendre autrement : nous aimons L'obéir, Le servir, ou nous aimons Sa récompense et Sa bienfaisance (*Tafsīr*, IV, 232 ; VIII, 19 ; *Sharḥ ʿUyūn al-ḥikma*, III, 131). L'amour de Dieu se confond avec ses effets pratiques : louer et adorer Dieu seul, croire correctement, chercher Sa récompense, craindre Sa punition.",
        },
        {
          b: "p",
          t: "Cette analyse n'est pas une froideur : elle découle d'une doctrine de la volonté et de la transcendance (sur la volonté divine et humaine, voir « Âme et volonté dans la tradition islamique »). Mais elle tranche avec la position des **ʿārifūn** (les connaisseurs, les gnostiques, les soufis), pour qui le plaisir et la perfection sont recherchés et aimés pour eux-mêmes, et qui aiment Dieu en Lui-même et pour Lui-même (*fī dhātihi wa-li-dhātihi*). Sur la théorie de l'amour dans la tradition hanbalite tardive, on peut lire Joseph Bell, *Love Theory in Later Hanbalite Islam* (1979), 47 et suiv.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. L'amour de la récompense", t: "On aime Dieu pour ce qu'Il donne : le paradis, la sécurité devant le châtiment. Le plaisir seul est reconnu comme aimé en soi." },
            { titre: "2. L'amour de l'obéissance", t: "On aime Le servir, Lui obéir. Un degré supérieur, mais encore tourné vers l'acte, non vers Dieu." },
            { titre: "3. L'amour de Dieu en Lui-même", t: "On aime Dieu parce qu'Il est le plus parfait : en existence nécessaire et en suffisance, en science et en pouvoir. C'est la position des ʿārifūn, que Rāzī fait sienne." },
          ],
        },
        {
          b: "p",
          t: "Dans le passage du *Tafsīr* (IV, 232) que rapporte Shihadeh, Ceux qui interprètent l'amour de Dieu comme amour de l'obéissance ou de la récompense savent que le plaisir est aimé pour lui-même, écrit Rāzī, mais ignorent que la perfection l'est. Les ʿārifūn, eux, ont **réalisé** que la perfection est aimée pour elle-même. Plus on connaît Dieu, plus croissent le désir et l'amour pour Lui ; l'amour du service et de la récompense reste un niveau inférieur.",
        },
        { b: "h", t: "L'argument de l'amour de Dieu" },
        {
          b: "p",
          t: "L'argument est une induction suivie d'un raisonnement. Il se trouve dans le *Sharḥ ʿUyūn al-ḥikma* (III, 167-168), le *Tafsīr* (IV, 232) et le *Mulakhkhaṣ*. Rāzī observe, dans chaque domaine de l'engagement humain, noble ou bas, que l'on aime d'autant plus qu'une chose est parfaite : plus une chose est parfaite, plus elle est digne d'être aimée (*awlā bi-l-maḥbūbiyya*). Les degrés de perfection sont multiples, donc les degrés d'amour. Le plus parfait est Dieu. L'amour le plus intense Lui revient donc, à Lui seul.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "s", "(p ∧ s) → q", "q → r"],
          conclusion: "r",
          legende: "$p$ : la perfection est aimée pour elle-même, et d'autant plus qu'elle est grande (induction). $s$ : Dieu est le plus parfait. $q$ : Dieu est le plus digne d'amour. $r$ : le plus grand plaisir est de percevoir Dieu. Le passage de $q$ à $r$ repose sur deux thèses : la perception de l'aimé, en tant qu'aimé, engendre du plaisir ; la perception de l'âme rationnelle pour le Vrai est plus parfaite que celle des facultés physiques. L'argument est valide ; sa force dépend de la prémisse $p$ et de ces deux thèses.",
        },
        {
          b: "p",
          t: "Dans le *Mulakhkhaṣ*, Rāzī ajoute que cet amour engendre deux états : l'**inattention** (*ghafla*) à tout sauf à l'aimé, et la recherche du plaisir à le percevoir. Les gens de l'expérience spirituelle (*ahl al-dhawq*, le *dhawq* étant le « goût », l'expérience directe) appellent l'inattention à tout sauf à Lui **anéantissement** (*fanāʾ*). Dans le soufisme sunnite, ce terme désigne l'effacement de la conscience de soi et du monde devant Dieu plutôt que la disparition de l'être. Le cœur, ajoute-t-il, ne trouve de repos que dans Son rappel (*dhikr*). Cette dernière idée rejoint un verset du Coran : ٱلَّذِينَ ءَامَنُوا۟ وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ ٱللَّهِ أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ (13:28), « ceux qui ont cru, et dont les cœurs se tranquillisent à l'évocation d'Allah. N'est-ce pas par l'évocation d'Allah que les cœurs se tranquillisent ? »",
        },
        { b: "h", t: "Le désir qui ne s'éteint pas" },
        {
          b: "p",
          t: "Le **désir** (*shawq*) naît d'une certaine conscience de Dieu, qui n'est ni constante ni complète. On désire une connaissance plus pure, plus complète, plus constante. Ici-bas, la connaissance est obscurcie par le **voile de l'imagination** (*ḥijāb al-khayāl*), qui est levé dans l'au-delà ; mais la connaissance complète n'est atteinte dans aucun des deux mondes, car les degrés de la connaissance de Dieu n'ont pas de fin. Si l'on atteignait la connaissance complète d'un objet, le désir cesserait. Rāzī souligne que l'acquisition d'une plus grande connaissance de Dieu **n'augmente que le désir** (*Tafsīr*, IV, 233-234 ; *Nafs*, 5-9 ; *Sharḥ al-Ishārāt*, II, 100). Le voyage est sans fin.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["¬p", "¬p → q"],
          conclusion: "q",
          legende: "$p$ : on atteint une connaissance complète de Dieu. $q$ : le désir de Dieu subsiste. Première prémisse : les degrés de la connaissance de Dieu sont infinis ; seconde : tant que la connaissance reste incomplète, le désir subsiste. Forme : *modus ponens* sur une négation.",
        },
        {
          b: "rem",
          titre: "Désir infini et repos du cœur : une tension apparente",
          t: "On peut objecter que le verset de la tranquillité du cœur (13:28) et un désir qui ne s'apaise jamais s'excluent. Les deux se concilient si l'on distingue le **repos** (*iṭmiʾnān*), qui est la paix de celui qui est avec Dieu, et la **satiété**, qui serait la fin du désir. Le cœur peut être apaisé par le dhikr tout en désirant une connaissance plus profonde de Celui dont il se souvient. C'est une lecture, qui n'est pas dite en ces termes par Shihadeh ; elle a pour elle que Rāzī parle d'un désir qui croît avec la connaissance, ce qui est la marque d'une vie spirituelle et non d'un manque.",
        },
        {
          b: "piege",
          titre: "La deuxième prémisse n'est pas évidente",
          t: "L'argument suppose que **toute** connaissance incomplète fait naître le désir. Or on peut connaître très imparfaitement une chose sans la désirer. Pour Rāzī, c'est la **perfection** de l'objet qui rend le désir inévitable : l'objet est si aimable que le connaître un peu fait vouloir le connaître plus. La prémisse est donc spécifique à Dieu, et elle tient à l'argument de l'amour précédent.",
        },
        { b: "h", t: "Aimer Dieu sans se chercher soi-même" },
        {
          b: "p",
          t: "Rāzī reproche à Ibn Sīnā de laisser entendre qu'on cherche à connaître Dieu afin de **se perfectionner** (*istikmāl*) : la connaissance de Dieu serait alors un moyen pour soi. Il répond que l'on peut chercher à connaître Dieu en Lui-même, indifférent à tout ce qui n'est pas Dieu, y compris soi-même (*Sharḥ al-Ishārāt*, II, 108-109).",
        },
        {
          b: "p",
          t: "Il suit en cela al-Ghazālī (m. 505/1111, *Iḥyāʾ ʿulūm al-dīn*, IV, 297-306), qui distingue les perfections **subjectives**, celles de l'agent, désirées par intérêt, et les perfections **externes**, celles d'un autre être, appréciées pour elles-mêmes. La perfection de Dieu est une perfection externe : on l'aime parce qu'elle est, non parce qu'elle me perfectionne. C'est l'écho, dans le champ de l'amour, de l'exemple des héros de la section précédente. (Dans « Rāzī contre le réalisme muʿtazilite et éthique divine », un argument voisin, dit de la perfection, est dirigé contre l'idée que Dieu agirait pour se perfectionner ; il vise l'action divine et non l'amour humain.)",
        },
        { b: "h", t: "L'amour de Dieu pour les hommes" },
        {
          b: "p",
          t: "Pour la plupart des mutakallimūn, l'amour de Dieu pour Ses serviteurs se réduit à la **volonté** de leur donner la récompense (*thawāb*). Rāzī (*Tafsīr*, XIV, 132) note qu'ils ne le soutiennent que par un argument : faute de preuve d'un attribut distinct d'amour, il faut le nier. Il répond dans la *Nihāya* (f. 6a) que cette méthode est « faible et vaine » (*ḍaʿīfa sāqiṭa*), et conclut qu'il est probable que l'amour de Dieu pour Son serviteur soit un attribut **autre** que Sa volonté de lui donner la récompense.",
        },
        {
          b: "rem",
          titre: "Un appel à l'ignorance",
          t: "La méthode que récuse Rāzī est l'**appel à l'ignorance** : on ne peut pas prouver qu'il existe un attribut d'amour distinct, donc on affirme qu'il n'existe pas. L'absence de preuve d'une chose ne prouve pas son absence ; Rāzī a employé la même critique contre le muʿtazilite qui nie un attribut inconnu de l'acte (voir « Rāzī contre le réalisme muʿtazilite et éthique divine ») ; pour la forme du sophisme, voir « Les sophismes : les reconnaître, y répondre » (argumentation formelle). L'autre face est à garder : Rāzī écrit « il est probable », non « il est démontré ». Il refuse la négation, non la prudence.",
        },
        {
          b: "retenir",
          t: [
            "Deux conceptions de l'amour de Dieu : celle des mutakallimūn (une espèce de volonté ; donc amour de l'obéissance et de la récompense) et celle des ʿārifūn (on aime Dieu en Lui-même et pour Lui-même). Rāzī suit la seconde.",
            "Gradation : amour de la récompense, de l'obéissance, de Dieu pour Lui-même.",
            "L'argument : la perfection est aimée en soi, d'autant plus qu'elle est grande ; Dieu est le plus parfait ; l'amour intense va à Lui seul ; sa perception procure le plus grand plaisir. L'amour engendre l'oubli de tout autre (*ghafla*, *fanāʾ*) et le repos dans le rappel (*dhikr*).",
            "Le désir (*shawq*) ne s'éteint pas : la connaissance de Dieu n'a pas de terme, et chaque progrès accroît le désir.",
            "Contre Ibn Sīnā, on peut chercher Dieu sans se chercher soi-même (Ghazālī : perfections subjectives et perfections externes).",
            "L'amour divin pour l'homme est probablement un attribut distinct de la volonté ; l'argument contraire est un appel à l'ignorance.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "vertu",
      titre: "La vertu : science, pouvoir et purification de l'âme",
      blocs: [
        {
          b: "p",
          t: "Que peut perfectionner un être humain ? Rāzī répond qu'il ne perfectionne, dans son âme rationnelle, que deux attributs : le **savoir** et le **pouvoir** (*Nafs*, 22 et 131 ; *Maṭālib*, I, 260 ; *Tafsīr*, XII, 173 et XVII, 216 ; cf. al-Ghazālī, *Iḥyāʾ*, IV, 300-307). Cette réponse commande toute sa théorie de la vertu.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le savoir (ʿilm)", t: "La perfection **théorique** de l'âme : connaître le vrai, surtout l'immuable et le divin. Elle produit le plaisir intellectuel." },
            { titre: "Le pouvoir (qudra)", t: "La perfection de l'âme dans le monde **extérieur** : pouvoir sur les choses (la possession des richesses, *mulk*) et sur les hommes (la possession des cœurs, *qulūb*), surtout par le statut (*jāh*) et le commandement (*riʾāsa*). Il engendre la compétition." },
          ],
        },
        {
          b: "p",
          t: "Il ne faut pas confondre ce *qudra* avec la puissance divine ou le pouvoir de l'acte étudié dans « La théorie de l'action humaine de Rāzī » : il s'agit ici de la **maîtrise** que l'âme exerce sur son entourage. L'individu a d'abord peu de désir de ces plaisirs ; l'habitude l'y incline à mesure qu'il les éprouve. Une fois le désir et la disposition acquis, le pouvoir est **sans limite** : on peut toujours en vouloir davantage (*Nafs*, 22-23 et 128-130).",
        },
        { b: "h", t: "Pourquoi le savoir l'emporte sur le pouvoir" },
        {
          b: "p",
          t: "Rāzī admet que le pouvoir est une vraie perfection, qui engendre du plaisir. Il le critique pourtant (*Nafs*, 144), et son argument est celui de la **durée**.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le pouvoir est mondain : il dépend du corps et du monde extérieur.",
            "À la mort, l'âme perd le corps et le monde, donc le pouvoir ; cette perte lui cause une douleur sévère.",
            "Le savoir, lui, survit à la mort du corps et mène au bonheur posthume.",
            "L'engagement extérieur est de plus une occupation de l'âme, qui la distrait de l'approfondissement de son savoir, comme les plaisirs sensoriels l'occupent du corps.",
            "Donc seul le savoir fonde le bonheur véritable.",
          ],
        },
        {
          b: "p",
          t: "Le **bien humain** (*khayr*) est ainsi identifié à la perfection de l'attribut spirituel de la connaissance, à l'exclusion de l'engagement de l'âme dans le corps et dans le monde. Un défenseur de la vie active répondrait que le pouvoir peut servir autrui et accomplir le bien ; la place du pouvoir dans la vie politique est étudiée dans « Rāzī conventionnaliste : convention, ordre et pouvoir » ; ici, Rāzī refuse seulement d'en faire une perfection durable de l'âme.",
        },
        { b: "h", t: "Trois orientations de l'âme" },
        {
          b: "p",
          t: "Selon l'orientation de leur attention, les âmes se rangent en trois catégories (*Nafs*, 24-26).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Tournées vers le haut", t: "Vers le royaume supérieur, divin : les âmes spirituellement avancées, vraiment heureuses." },
            { titre: "Tournées vers le bas", t: "Vers le monde inférieur, physique : les âmes complètement absorbées par les plaisirs mondains." },
            { titre: "Intermédiaires", t: "Elles oscillent entre les deux : la piété et le culte les rapprochent du haut, les affaires mondaines les rappellent vers le bas." },
          ],
        },
        {
          b: "rem",
          titre: "Un classement qui n'est pas celui de la connaissance",
          t: "Ce classement ressemble à celui des âmes selon leur perfection théorique, étudié dans « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » (l'imitateur, le savant démonstratif, l'intellect intuitif). Les deux ne se confondent pas : l'un mesure le **degré de savoir**, l'autre la **direction de l'attention**. Shihadeh ne dit pas comment ils s'articulent.",
        },
        { b: "h", t: "La science du caractère et la discipline spirituelle" },
        {
          b: "p",
          t: "Rāzī distingue des niveaux de guidance, selon la direction où l'âme doit être conduite. Le passage que résume Shihadeh décrit deux de ces sciences. La science qui guide vers le niveau supérieur est la **science de la discipline spirituelle** (*ʿilm al-riyāḍa al-rūḥāniyya*), par laquelle Rāzī entend le soufisme avancé (*Sharḥ al-Ishārāt*, II, 110 et suiv.). La science qui guide vers le niveau intermédiaire est la **science du caractère** (*ʿilm al-akhlāq*), discipline plus élémentaire, qui décrit comment la personne moyenne acquiert ou évite des traits de caractère (*khuluq*, pl. *akhlāq*).",
        },
        {
          b: "def",
          titre: "ʿilm al-akhlāq",
          t: "La **science du caractère** est la science de la vertu morale, c'est-à-dire de la vertu par rapport aux aspects **non rationnels** de l'âme (les appétits, la colère). Elle purifie l'âme de « ce qui ne devrait pas être » (*mā lā yanbaghī*) en la détachant de ses engagements physiques inhérents (*Maṭālib*, VIII, 111).",
        },
        {
          b: "p",
          t: "La seconde partie du *Kitāb al-nafs wa-l-rūḥ* (appelée aussi livre sur les *akhlāq* ; *Nafs*, 114, 121, 141, 147, 164) présente l'éthique pratique de la vertu de Rāzī. Trois **vices** principaux y sont traités : l'amour de la richesse, l'amour du statut et l'hypocrisie ou ostentation (*riyāʾ*). Pour chacun, Rāzī prescrit deux thérapies (*ʿilāj*).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Thérapie contemplative (ʿilmī)", t: "Des méditations et des exercices mentaux qui produisent la **conviction** qu'il faut éviter le vice, d'où répulsion et détachement." },
            { titre: "Thérapie pratique (ʿamalī)", t: "Des prescriptions de conduite qui assouplissent l'attachement à l'activité du vice et font naître les dispositions contraires." },
          ],
        },
        {
          b: "ex",
          titre: "À quoi pourrait ressembler une thérapie contemplative (illustration)",
          t: "Pour l'amour de la richesse, une méditation s'appuierait sur l'argument de la durée : ce qu'on possède cesse d'être à soi à la mort, et la perte est douloureuse. La conviction de cette fragilité éteint le désir. Cette illustration est construite à partir de la thèse de Rāzī ; elle n'est pas tirée des prescriptions du livre.",
        },
        {
          b: "p",
          t: "Les trois vices touchent l'engagement dans le monde extérieur. Pour l'engagement dans le **corps** (les plaisirs sensoriels), Shihadeh remarque que la critique de ces plaisirs que Rāzī a donnée plus haut peut tenir lieu de thérapie contemplative : elle fournit des raisons suffisantes de s'en détourner.",
        },
        {
          b: "def",
          titre: "optimisme moral et optimisme épistémologique",
          t: "Dans cette théorie, Rāzī se montre **optimiste moral** : la moralité repose sur une science rationnelle, et la perfection morale est humainement atteignable par l'éducation rationnelle et pratique. Il est aussi **optimiste épistémologique** : la connaissance métaphysique est accessible à l'homme par l'exercice de la réflexion rationnelle. Cet optimisme est celui de sa période de maturité ; il fera place à un pessimisme tardif et à un scepticisme modéré, étudiés dans « Rāzī : plaisir, douleur et pessimisme » et « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ».",
        },
        { b: "h", t: "Purifier plutôt qu'enrichir" },
        {
          b: "p",
          t: "La théorie de la vertu de Rāzī insiste plus sur l'**élimination des vices**, acquis par l'engagement dans le monde physique, que sur la production de vertus positives (sinon celles qui remplacent ces vices). Cela vient de sa définition du bonheur (*saʿāda*) uniquement par le plaisir intellectuel qui résulte de la perfection théorique. Il suit Ibn Sīnā, pour qui le but de l'attachement de l'âme à la matière et de l'intellect pratique est la perfection de l'aspect théorique, seule voie vers le bonheur (*Shifāʾ*, *Ṭabīʿiyyāt*, VI, 37-41 et 184-186).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Aristote, al-Fārābī : le milieu a une valeur propre", t: "Pour Aristote (*Éthique à Nicomaque*) et pour al-Fārābī, la disposition de juste milieu est bonne par elle-même : elle fait partie du bonheur (voir « Bonheur, sagesse et vertus »)." },
            { titre: "Ibn Sīnā, Rāzī : le milieu est un instrument", t: "Selon Shihadeh, le développement pratique ne fait que réduire la misère (*shaqāwa*) due à l'attachement au monde physique ; il est une **condition préalable**, non une cause, du bonheur. Les dispositions de juste milieu (*tawassuṭ*) ne sont bonnes que par leur efficacité à purifier l'âme rationnelle de ses attaches physiques. Ni actes ni traits de caractère ne sont, pour Ibn Sīnā, intrinsèquement bons ou vertueux (*Shifāʾ*, *Ṭabīʿiyyāt*, VI, 186 ; *Ilāhiyyāt*, II, 427-430). Rāzī reprend cette position." },
          ],
        },
        {
          b: "p",
          t: "Le *Mulakhkhaṣ* (f. 327b-328a) en donne la discussion « définitive », reprise dans le *Sharḥ al-Ishārāt* (II, 92), le *Sharḥ ʿUyūn al-ḥikma* (III, 167) et les *Mabāḥith* (II, 426 et suiv.). Il s'appuie sur Ibn Sīnā (*Ishārāt*, IV, 7 et suiv. ; *Najāt*, 326 et suiv.).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le bonheur vient de la perfection théorique.",
            "Les traits de caractère vertueux ne produisent pas le bonheur : leur effet est seulement que l'âme ne soit pas attachée fermement au corps, donc qu'elle ne soit pas **tourmentée** (*muʿadhdhab*). Le mauvais caractère, au contraire, mène au tourment.",
            "Même chez le savant, le bonheur est altéré par de mauvais traits (*radīʾ*).",
            "Donc la vertu est une **condition nécessaire** du bonheur, non une condition **suffisante**, encore moins sa cause.",
          ],
        },
        {
          b: "piege",
          titre: "Condition nécessaire, condition suffisante",
          t: "Dire que la vertu est une condition du bonheur ne veut pas dire que la vertu rend heureux. Une condition nécessaire est ce sans quoi l'on ne peut avoir la chose (le bonheur du savant est altéré par un vice) ; une cause, ou une condition suffisante, la produit. Rāzī dit la première et nie la seconde : un homme vertueux et ignorant n'est pas heureux, il est seulement sans tourment. La confusion des deux est l'erreur la plus fréquente dans la lecture de ce passage. Pour la logique de « nécessaire » et « suffisant », voir « Traduire le français en formules » (logique propositionnelle).",
        },
        { b: "h", t: "Ibn Sīnā et le plaisir intellectuel : l'adoption sans les preuves" },
        {
          b: "p",
          t: "Rāzī adopte le plaisir intellectuel d'Ibn Sīnā, mais **rejette ses preuves** de sa possibilité et de sa supériorité (*Mulakhkhaṣ*, f. 323b-326a ; *Sharḥ ʿUyūn al-ḥikma*, III, 135 et suiv. ; *Ishārāt*, IV, 11-25). L'argument d'Ibn Sīnā, dans sa forme la plus forte, est le suivant.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le plaisir est la perception de ce qui est agréable (de ce qui convient à celui qui perçoit).",
            "Plus la perception est intense et plus l'objet perçu est noble, plus le plaisir est parfait.",
            "La perception intellectuelle pénètre davantage les essences que la perception sensible, et ses objets (Dieu, Ses attributs, les anges, le cosmos) sont plus nobles que ceux des sens.",
            "Donc le plaisir intellectuel est supérieur au plaisir sensible.",
          ],
        },
        {
          b: "p",
          t: "La critique de Rāzī est double. D'abord, il rejette la première prémisse : la définition du plaisir comme perception de l'agréable (voir « Rāzī : plaisir, douleur et pessimisme »). Ensuite, il dit qu'on n'a **aucune preuve** que la perception intellectuelle produise du plaisir, puisque sa nature et ses objets diffèrent de ceux de la perception sensorielle : on ne peut pas inférer d'un cas à l'autre. Il juge enfin que l'argument des anges (« les anges ne mangent ni ne s'unissent, mais leur état est supérieur à celui des bêtes ») est très rhétorique, car il suppose que les anges ressentent du plaisir (*Mulakhkhaṣ*, f. 325b-326a ; *Sharḥ al-Ishārāt*, II, 87). Dans les *Mabāḥith* (II, 426-427), œuvre de jeunesse, il avait accepté ces arguments.",
        },
        {
          b: "rem",
          titre: "Ce que Rāzī met à la place",
          t: "Rāzī garde la conclusion et change le fondement : c'est l'argument de l'amour de Dieu (section précédente) qui tient lieu de preuve du plaisir intellectuel. Cette reconstruction est celle de Shihadeh dans sa présentation générale ; elle montre que le désaccord avec Ibn Sīnā porte sur la **démonstration**, non sur la thèse.",
        },
        {
          b: "retenir",
          t: [
            "L'âme n'a que deux perfections : le savoir (théorique) et le pouvoir (action sur le monde). Le pouvoir est une vraie perfection, mais mondaine : il cesse à la mort, et il distrait du savoir.",
            "Trois orientations des âmes : vers le haut, vers le bas, intermédiaires. Ce n'est pas le classement par degré de savoir.",
            "Science de la discipline spirituelle (soufisme avancé) et science du caractère (élémentaire) ; trois vices (richesse, statut, riyāʾ), deux thérapies (contemplative, pratique).",
            "Optimisme moral et épistémologique : la perfection morale est atteignable et la métaphysique est accessible à la raison.",
            "La vertu morale est surtout purification : une condition nécessaire, non suffisante, du bonheur, qui vient de la perfection théorique. Rāzī suit Ibn Sīnā contre le juste milieu aristotélicien et fārābien valable en soi.",
            "Rāzī garde le plaisir intellectuel d'Ibn Sīnā, mais rejette la définition du plaisir et l'inférence du sensible à l'intellectuel.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "anges",
      titre: "Les anges sont-ils supérieurs aux prophètes ?",
      blocs: [
        {
          b: "p",
          t: "Le perfectionnisme de Rāzī n'est pas qu'une théorie de l'âme : il se met à l'épreuve sur une question classique du kalām, celle de la **supériorité** (*afḍaliyya*) des anges sur les prophètes, ou l'inverse. La question n'est pas un article de foi ; c'est une question débattue entre savants, qui oblige à dire ce qui rend un être meilleur qu'un autre. Selon Shihadeh, la réponse de Rāzī change avec sa conception de l'éthique, et c'est pourquoi elle sert ici d'instrument de mesure.",
        },
        { b: "h", t: "Les partis" },
        {
          b: "cartes",
          items: [
            { titre: "Les prophètes l'emportent", t: "La plupart des sunnites, à l'exception d'al-Bāqillānī (m. 403/1013) et d'al-Ḥalīmī, et, selon Shihadeh, les chiites." },
            { titre: "Les anges l'emportent", t: "Les falāsifa et les muʿtazilites ; chez les sunnites, Bāqillānī et Ḥalīmī." },
            { titre: "Rāzī", t: "Dans la plupart de ses écrits, il soutient les prophètes. Dans l'*Arbaʿīn*, il paraît indécis et plutôt enclin à l'avis contraire. Dans ses œuvres tardives, il soutient les anges (références : *Arbaʿīn*, 368-384 ; *Uṣūl al-dīn*, f. 325 ; *Muḥaṣṣal*, 531 et suiv. ; *Khamsūn*, 66-67 ; *ʿIṣma*, 33 ; *Tafsīr*, II, 215 et suiv.)." },
          ],
        },
        {
          b: "rem",
          titre: "Une contradiction apparente de la source",
          t: "Shihadeh écrit que les chiites tiennent pour la supériorité des prophètes ; or, d'après la note qu'il donne, le passage du *Tafsīr* (II, 215-216) semble dire que la majorité des chiites tient pour celle des anges. Je n'ai pas de moyen de trancher à partir de la source : la position des chiites est mentionnée ici telle que Shihadeh la rapporte, avec cette réserve.",
        },
        {
          b: "p",
          t: "Chaque camp a aussi ses versets. Les partisans des anges lisent la gradation de 4:172, qui ne nomme les anges rapprochés qu'après le Messie : لَّن يَسْتَنكِفَ ٱلْمَسِيحُ أَن يَكُونَ عَبْدًا لِّلَّهِ وَلَا ٱلْمَلَٰٓئِكَةُ ٱلْمُقَرَّبُونَ (4:172), « jamais le Messie ne dédaignera d'être serviteur d'Allah, ni les anges rapprochés ». Les partisans des prophètes (ou des humains) invoquent la prosternation des anges devant Adam : وَإِذْ قُلْنَا لِلْمَلَٰٓئِكَةِ ٱسْجُدُوا۟ لِءَادَمَ فَسَجَدُوٓا۟ إِلَّآ إِبْلِيسَ أَبَىٰ وَٱسْتَكْبَرَ وَكَانَ مِنَ ٱلْكَٰفِرِينَ (2:34), « et lorsque Nous dîmes aux anges : prosternez-vous devant Adam, ils se prosternèrent, à l'exception d'Iblīs, qui refusa, s'enorgueillit et fut parmi les mécréants ». Ce sont des arguments classiques du débat, que Shihadeh ne détaille pas ; aucun des deux n'est décisif à lui seul, car chacun se prête à une lecture inverse.",
        },
        { b: "h", t: "Le critère de la difficulté : l'éthique de l'action" },
        {
          b: "p",
          t: "L'argument principal en faveur des prophètes se lit dans l'*Arbaʿīn* (369-370). Il applique à la question le critère de l'éthique de l'action, où l'effort compte.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les humains ont plus d'obstacles que les anges : l'appétit, l'irascibilité, l'oubli, la tentation du diable, les doutes venus du dehors.",
            "Il leur est donc plus **difficile** (*ashaqq*) d'obéir.",
            "Ce qui est le plus difficile est supérieur : le mérite se mesure à la difficulté vaincue. Les anges, eux, font le bien sans effort, grâce à leur nature pure.",
            "Donc l'obéissance humaine est plus méritoire, et les prophètes, qui sont les plus obéissants des humains, sont supérieurs aux anges.",
          ],
        },
        {
          b: "ex",
          titre: "Le sac de blé du pauvre",
          t: "La générosité du pauvre qui offre un petit sac de blé peut valoir plus que celle du riche qui donne mille pièces d'or : le premier se prive de ce dont il a besoin, le second se délesterait de l'excédent. La supériorité (*faḍl*) s'explique alors par la taille de la **récompense** (*thawāb*) que Dieu accorde (*Arbaʿīn*, 370-371 ; *Tafsīr*, II, 216 et 232).",
        },
        {
          b: "rem",
          titre: "Une intuition morale partagée, et une autre",
          t: "Le critère de l'effort a des défenseurs dans toute la philosophie morale : on admire davantage celui qui agit bien contre son penchant que celui à qui le bien ne coûte rien. Aristote soutient pourtant l'inverse dans l'*Éthique à Nicomaque* (VII) : le tempérant, qui n'a pas à lutter, est supérieur au continent, qui doit se vaincre. Le débat sur les anges retrouve cette alternative : le mérite est-il l'effort, ou l'excellence d'une disposition qui n'a pas besoin d'effort ? Voir « Bonheur, sagesse et vertus » pour la tradition grecque de la vertu.",
        },
        { b: "h", t: "Le tournant : l'essence et la contemplation" },
        {
          b: "p",
          t: "Plus tard, Rāzī passe à un perfectionnisme orienté vers le **caractère** et soutient la supériorité des anges. L'essence et les attributs, non plus les actes, deviennent les critères de la supériorité. L'**excellence** (*faḍīla*) est la perfection du pouvoir et du savoir (*Maṭālib*, VII, 414, 418 ; I, 410-411 ; VII, 421 et suiv.). Or les anges surpassent les humains en l'un et l'autre. Dans les *Maṭālib* (I, 405 et suiv.) et les *Maʿālim* (101-102), il écrit que celui qui sait ce qu'est un ange et quels sont ses attributs n'ira pas approfondir la question ; et que la plupart croient que les anges sont des sortes d'oiseaux qui volent dans les cieux.",
        },
        {
          b: "p",
          t: "L'*Arbaʿīn* donne pour les anges un **argument des voiles**. Les anges sont exempts de l'appétit, de l'irascibilité, de l'imagination (*khayāl*) et de l'estimation (*wahm*, la faculté qui saisit les significations non sensibles des particuliers). Ces attributs sont de lourds voiles devant la manifestation des lumières de Dieu, et il n'y a de perfection que par cette manifestation. Pour les facultés de l'âme (*khayāl*, *wahm*), voir « Âme et volonté dans la tradition islamique ».",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La perfection vient de la manifestation (*tajallī*) des lumières divines.",
            "L'appétit, la colère, l'imagination et l'estimation voilent cette manifestation.",
            "Les anges en sont exempts ; ils contemplent toujours la manifestation, tandis que les âmes humaines en sont généralement voilées.",
            "Donc les anges sont plus parfaits, et il n'y a pas de comparaison entre leur perfection et celle des humains (*Arbaʿīn*, 382-383 ; *Maṭālib*, III, 302).",
          ],
        },
        {
          b: "p",
          t: "Cet argument contient la réfutation du critère de l'effort. Dire que le service rendu malgré de nombreux obstacles est plus sincère que celui rendu sans obstacle est, selon Rāzī, une opinion fantaisiste (*kalām khayālī*). Car la plupart des actes d'adoration visent la réalisation de cette manifestation : plus elle est grande et éloignée des obstacles, plus la perfection et le bonheur sont complets. L'effort n'est pas un but ; c'est le prix de ce qui seul compte, la manifestation. Le but du culte est **contemplatif**.",
        },
        {
          b: "rem",
          titre: "Les deux Rāzī : de la volonté à la contemplation",
          t: "Shihadeh en tire une remarque générale : l'idéal contemplatif remplace la tendance **volontariste** antérieure de Rāzī, qui valorisait la volonté, le choix, l'effort, la pratique, la responsabilité et le mérite. L'adhésion aux croyances théologiques et les actes d'adoration deviennent des **moyens** plutôt que des fins. On passe d'une éthique de l'action volontariste (ses premières phases) à une éthique contemplative du caractère (ses écrits tardifs).",
        },
        {
          b: "p",
          t: "Cette évolution est cohérente avec la prophétie de la section suivante : le prophète y est l'homme dont l'âme se tient à la frontière supérieure de l'humanité, là où l'espèce humaine rejoint l'angélité. Cette hiérarchie suppose que les anges sont au-dessus des hommes ; la supériorité tardive des anges n'est donc pas un détail, elle appartient à la structure de la preuve de la prophétie par la perfection.",
        },
        {
          b: "retenir",
          t: [
            "Partis : prophètes (la plupart des sunnites, et selon Shihadeh les chiites) ; anges (falāsifa, muʿtazilites, et Bāqillānī et Ḥalīmī chez les sunnites). Rāzī passe, selon les œuvres, des prophètes aux anges.",
            "Argument de la difficulté (éthique de l'action) : le mérite se mesure à l'effort ; les humains ont plus d'obstacles ; donc les prophètes sont supérieurs.",
            "Critère tardif (éthique du caractère) : la supériorité est la perfection de la science et du pouvoir ; les anges, sans voiles, contemplent toujours la manifestation divine ; l'effort est un moyen, non un but.",
            "Contre le critère de l'effort : « opinion fantaisiste » (*kalām khayālī*) ; on retrouve ici l'opposition aristotélicienne du tempérant et du continent.",
            "Le passage de la volonté à la contemplation marque l'évolution de l'éthique de Rāzī.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "prophetie",
      titre: "La prophétie par la perfection : une preuve et ses sources",
      blocs: [
        {
          b: "p",
          t: "Ici la prophétie est étudiée comme une **question d'éthique** : à quoi sert un prophète, et pourquoi en faut-il ? Les preuves de la véracité d'un prétendant (miracle, témoignage, circularité) sont dans « Témoignage, miracle et preuves de la prophétie en islam » ; la psychologie de la révélation et son rejet de l'explication avicennienne dans « Âme et volonté dans la tradition islamique ». Ce qui est propre au présent chapitre est l'argument qui part du bien humain.",
        },
        { b: "h", t: "Trois étapes dans la pensée de Rāzī" },
        {
          b: "cartes",
          items: [
            { titre: "Les *Mabāḥith* (jeunesse falsafī)", t: "Rāzī suit Ibn Sīnā : la prophétie est une nécessité socio-politique (les hommes ont besoin de lois, la providence fournit des prophètes), avec la psychologie du prophète et le processus de révélation avicenniens (*Mabāḥith*, II, 417-424 et 523-524)." },
            { titre: "Le *Mulakhkhaṣ*, le *Sharḥ al-Ishārāt* et le *Muḥaṣṣal*", t: "Rāzī rejette la théorie d'Ibn Sīnā. La seule voie est de poser la volonté libre et la toute-puissance de Dieu et d'user de la preuve par le miracle. Dans le *Muḥaṣṣal* (508), le fondement est le miracle du Coran ; les autres approches sont des preuves complémentaires." },
            { titre: "Du *Tafsīr* aux *Maṭālib*, aux *Maʿālim*", t: "Rāzī adopte une preuve téléologique qu'il juge désormais supérieure à celle du miracle : la prophétie perfectionne les imparfaits." },
          ],
        },
        { b: "h", t: "Le dilemme contre Ibn Sīnā" },
        {
          b: "p",
          t: "L'argument téléologique d'Ibn Sīnā dit : puisque les hommes ont besoin d'un législateur, son existence est nécessaire (*wājib*). Rāzī demande ce que signifie ce « nécessaire » (*Sharḥ al-Ishārāt*, II, 106).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si c'est qu'il est **obligatoire pour Dieu** de le créer (comme les muʿtazilites disent que la compensation est obligatoire, au sens où Dieu mériterait le blâme s'Il ne la donnait pas), cela contredit ce que les falāsifa soutiennent d'abord : Dieu n'est soumis à aucune obligation.",
            "Si c'est que l'existence du prophète engendre l'ordre du monde, que Dieu est la source de toute perfection et qu'il est donc **nécessaire** qu'Il le fasse exister, c'est faux : ce qui est le plus avantageux (*aṣlaḥ*) ne se produit pas nécessairement. Si les gens étaient naturellement disposés à la bonté et à la vertu, ce serait plus avantageux ; or ce n'est pas le cas. Il est donc concevable que l'existence du prophète soit plus avantageuse que sa non-existence, et pourtant qu'aucun prophète n'existe jamais.",
            "Si Ibn Sīnā veut dire autre chose, qu'il l'explique, afin qu'on en examine la plausibilité.",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p ∨ q", "p → r", "q → s"],
          conclusion: "r ∨ s",
          legende: "Le dilemme. $p$ : « nécessaire » veut dire obligatoire pour Dieu. $q$ : « nécessaire » veut dire nécessaire par la providence. $r$ : la thèse contredit les falāsifa. $s$ : la thèse est fausse. La forme est celle du dilemme constructif et elle est valide. Sa force tient à la première prémisse (il n'y a que ces deux sens), que le troisième paragraphe ouvre à la discussion en invitant Ibn Sīnā à en proposer un autre.",
        },
        {
          b: "p",
          t: "Shihadeh y lit la mise en évidence d'une faiblesse **épistémologique**. On conçoit des mondes plus ou moins avantageux pour les humains que le nôtre (avec plus ou moins de maladies, par exemple), et rien ne permet de juger tel avantage nécessaire plutôt que simplement meilleur. Un monde où des législateurs parfaits, dotés d'une psyché parfaite, reçoivent la connaissance d'en haut et la communiquent aux hommes est concevable ; d'autres mondes où le bien-être humain est mieux assuré le sont aussi. Sur l'aṣlaḥ et la querelle de son caractère obligatoire, voir « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) ».",
        },
        {
          b: "rem",
          titre: "Une réplique possible",
          t: "Un défenseur d'Ibn Sīnā répondrait que, pour les falāsifa, le meilleur ordre possible découle de l'essence divine sans obligation ni choix, et que le dilemme présuppose donc une conception volontariste de Dieu qu'ils refusent. C'est une réponse que Shihadeh ne discute pas. Rāzī pourrait répliquer que ce seul fait de l'émanation ne dit pas pourquoi cet avantage-ci serait compris dans l'ordre nécessaire ; le désaccord porte alors sur le rapport de Dieu au monde, traité dans « Nécessaire, possible, cause et Dieu comme Être nécessaire ».",
        },
        { b: "h", t: "Ce que la raison peut dire sans finalité divine" },
        {
          b: "p",
          t: "Au niveau strictement théologique, Rāzī et tous les ashʿarites tiennent que les commandements et les actes de Dieu ne visent pas toujours l'avantage humain. Certains peuvent pourtant le viser : dans l'*Ishāra* (f. 46b) et l'*Arbaʿīn* (328-329), il est **concevable** que Dieu envoie des prophètes pour un bénéfice que nous ne connaissons pas. La raison seule ne peut en dire plus. On peut en revanche étudier **par induction** les textes révélés pour en dégager des aspects qui servent des avantages humains, comme le fait le raisonnement par analogie (*qiyās*) en droit (voir « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa »). Cette induction n'impute aucun motif à Dieu.",
        },
        {
          b: "p",
          t: "Dans le *Muḥaṣṣal*, Rāzī répond ainsi aux **Barāhima**, qui jugent la prophétie inutile puisque la raison connaît le bien, le mal, l'utile et le nuisible : si la prophétie concorde avec cette connaissance, elle est superflue ; sinon, elle est fausse. Il ne rejette pas ici le rationalisme éthique (sa réponse habituelle) ; il énumère deux **bénéfices** de la révélation : elle confirme ce que la raison peut atteindre et rend la croyance obligatoire (le monde exige un créateur sage ; les prophètes en témoignent) ; elle apporte des connaissances inaccessibles à la raison (certains attributs divins comme l'ouïe, la vue et la parole, l'organisation sociale par les lois ; le troisième exemple traditionnel, les plantes toxiques, il ne l'accepte pas). Cet inventaire ne dit pas qu'un de ces bénéfices soit un aspect nécessaire de la prophétie, ni qu'il puisse servir de preuve.",
        },
        { b: "h", t: "La preuve par le perfectionnement des imparfaits" },
        {
          b: "def",
          titre: "takmīl al-nāqiṣīn",
          t: "Dans les œuvres tardives (*Maṭālib*, VIII, 104 ; *Maʿālim*, 101 ; *Tanbīh*, 38), la **preuve par le perfectionnement des imparfaits** (*takmīl al-nāqiṣīn*) est celle qui part de la capacité du prophète à perfectionner les imparfaits. La perfection humaine, source du bonheur, se réalise dans le perfectionnement des facultés théorique et pratique. La perfection de la faculté pratique est l'acquisition d'une **disposition** (*malaka*, état stable acquis) à accomplir des actes bons, qui détournent des plaisirs sensoriels vers l'au-delà et vers un mode d'être spirituel.",
        },
        {
          b: "p",
          t: "Rāzī la juge supérieure à la preuve par le miracle. Dans le *Maʿālim* (93), il explique : par la première méthode, on prouve la prophétie du prétendant par des miracles, puis on déduit la vérité de ses paroles et de ses actes ; par la seconde, on montre que tout ce qu'il dit et fait est ce que font les prophètes, d'où il suit nécessairement qu'il est un prophète véridique. Elle est « plus rationnelle et suscite moins de doutes » (*Maṭālib*, VIII, 103). Elle répond à la question « pourquoi ? » (*burhān al-limā*) : connaître l'essence de la prophétie (perfectionner les imparfaits) permet de juger si une personne en est un ; le miracle est une démonstration du fait (*burhān al-inn*), qui connaît la cause par un de ses effets sans en connaître l'essence. Voir « Les cinq arts » (manṭiq) pour les deux sortes de démonstration.",
        },
        {
          b: "p",
          t: "Cette preuve vise à la fois la **nécessité** de la prophétie en général et la **vérité** de la prétention particulière d'un prophète, ce qui explique qu'elle commande l'exégèse : comment le prophète perfectionne-t-il ? est, d'après Shihadeh, la question centrale de la pensée tardive de Rāzī et le fondement de son approche dans le *Tafsīr* (*Mafātīḥ al-ghayb*), principale manifestation de la prophétie de Muḥammad.",
        },
        { b: "h", t: "La hiérarchie des âmes" },
        {
          b: "p",
          t: "Rāzī suppose une hiérarchie des âmes humaines : la majorité est **imparfaite** (*nāqiṣ*) ; les **awliyāʾ** (sing. *walī*, « proche » de Dieu, saint) sont parfaits dans les deux facultés mais ne peuvent perfectionner les autres ; les **prophètes** sont parfaits et capables de perfectionner les imparfaits. Les degrés de perfection et d'imperfection sont infinis ; les awliyāʾ varient en perfection, les prophètes en capacité de perfectionner. La différence entre prophète et walī est de **degré** : un walī peut en perfectionner quelques-uns, seul un prophète des multitudes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'imparfait (nāqiṣ)", t: "La majorité. Elle a besoin de guidance pour atteindre son bien." },
            { titre: "Le walī", t: "Parfait en théorie et en pratique, mais ne perfectionne pas, ou peu." },
            { titre: "Le prophète (nabī)", t: "Parfait et perfectionneur. Il a une perfection **absolue** (*kamāl muṭlaq*), « complet et au-delà de la complétude » (*tāmm wa-fawq al-tamām*), formule d'Ibn Sīnā (*Shifāʾ*, *Ilāhiyyāt*, I, 186 et suiv. ; II, 355) : parfait sous un certain aspect et fournissant à d'autres êtres le bénéfice du même aspect." },
          ],
        },
        {
          b: "p",
          t: "Rāzī reprend aussi une distinction qu'il attribue à al-Ghazālī, sans que Shihadeh la retrouve dans ses œuvres (la plus proche est la *Risāla laduniyya*). L'homme parfait (*al-insān al-kāmil*) ne perfectionne pas les autres ; le prophète est l'homme parfait qui perfectionne (*al-kāmil al-mukammil*). À l'autre extrémité se trouvent l'égaré (*ḍāll*) et l'égaré qui égare (*ḍāll muḍill*) (*Tafsīr*, XIX, 98).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Kāmil mukammil", t: "Parfait et perfectionneur : le prophète." },
            { titre: "Kāmil", t: "Parfait sans perfectionner : le walī." },
            { titre: "Ḍāll", t: "Égaré, qui ne nuit qu'à lui-même." },
            { titre: "Ḍāll muḍill", t: "Égaré qui égare : le contraire du prophète." },
          ],
        },
        {
          b: "p",
          t: "Rāzī cite, à l'appui de la proximité du savant et du prophète, un propos selon lequel les savants de la communauté sont comme les prophètes des Banū Isrāʾīl (*Tafsīr*, XVII, 115 ; XIX, 98) ; les spécialistes du hadith ne le retiennent pas comme authentique, et on ne le prendra pas comme tel. Rāzī maintient qu'un non-prophète n'atteint jamais le niveau d'un prophète, et critique ceux qui placent ʿAlī au-dessus de certains prophètes antérieurs (*Tafsīr*, VIII, 86 ; *Lawāmiʿ*, 320-321). Il semble pourtant qu'il y ait des cas où des prophètes et des awliyāʾ de différentes époques se valent en capacité de perfectionner.",
        },
        { b: "h", t: "Pourquoi la prophétie est nécessaire : l'induction" },
        {
          b: "p",
          t: "Pour les muʿtazilites de Bagdad, la prophétie découle de l'obligation divine de faire l'aṣlaḥ. Ibn Sīnā en fait une nécessité **ontologique** (une propriété potentielle chez certains êtres doit être actuelle chez au moins un : ici l'intuition, *ḥads*) et sociale. Rāzī prend un troisième chemin, qu'il fonde expressément sur l'**induction** (*istiqrāʾ*), qu'il tient pour apte à donner la certitude complète (*Maṭālib*, VIII, 105 et 107). Voir « Induction, analogie, absurde » (manṭiq) pour l'*istiqrāʾ*.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Muʿtazilites de Bagdad", t: "La prophétie est nécessaire parce que Dieu doit faire ce qui est le plus avantageux (*aṣlaḥ*) pour les hommes. Une considération morale se lit aussi chez al-Jāḥiẓ." },
            { titre: "Ibn Sīnā", t: "Nécessité ontologique (la hiérarchie des perceptions implique un représentant actuel du plus haut degré) et socio-politique (la loi qui organise la vie commune)." },
            { titre: "Rāzī", t: "Induction sur la hiérarchie des êtres : elle part d'une notion objective du bien humain, mais n'implique aucune hypothèse morale sur Dieu (qu'Il doive faire ce qui est bon pour les hommes)." },
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dans la nature, les grands règnes (minéral, végétal, animal) sont **connectés** : le plus haut degré du règne inférieur ressemble beaucoup au plus bas du règne supérieur. Il en va de même de leurs subdivisions.",
            "On a trouvé, par l'observation, des représentants de tous les niveaux possibles, sauf un.",
            "L'espèce humaine est la plus haute du règne animal. Des hommes proches des bêtes existent ; on s'attend donc à ce que des hommes très proches des anges, la forme d'être supérieure suivante, existent aussi.",
            "En eux, les facultés théoriques et pratiques sont si parfaites qu'ils ont accès à une connaissance supérieure, peuvent perfectionner les autres, et, détachés de la matière et maîtres d'elle, accomplir des miracles : ce sont les prophètes.",
          ],
        },
        {
          b: "p",
          t: "Dans les *Maṭālib* (VIII, 105), Rāzī écrit que le plus parfait d'entre les hommes sera aux derniers stades de l'humanité et aux premiers stades de l'angélité. Une version plus douce se lit plus haut (I, 280) : puisque des représentants de tous les niveaux inférieurs existent, il est très probable que des représentants des niveaux supérieurs existent. Shihadeh note que cet argument est moins fort que celui d'Ibn Sīnā, parce qu'il repose sur l'induction et non sur une nécessité métaphysique ; il ressemble plutôt à la théorie d'al-Rāghib al-Iṣfahānī, qui n'en fait pas une preuve (*Iʿtiqādāt*, 120-121). L'argument d'Ibn Sīnā se lit dans son *Ithbāt al-nubuwwāt* (42-47).",
        },
        {
          b: "rem",
          titre: "Pôles, cycles, climat",
          t: "Rāzī va plus loin que son argument. Il doit exister, dans chaque cycle (*dawr*), une personne parfaite, que les soufis nomment le **pôle** (*quṭb*) : c'est ce qui est voulu en soi dans ce monde élémentaire, les autres créatures étant voulues par accident. Dans chaque groupe de cycles, une personne plus parfaite encore peut perfectionner les autres et apporter une loi et un message : un prophète. Rāzī n'explique pas comment il y parvient ; Shihadeh y voit des influences soufies et ismaéliennes, gnostiques. Il ajoute que les imāmites nomment cette personne l'imam infaillible (*maʿṣūm*), le « maître de l'âge » (*ṣāḥib al-zamān*) et le dit caché (*ghāʾib*) : Rāzī admet leurs descriptions, mais il les applique à un pôle soufi, non au douzième imam ; son interprétation est donc hérétique du point de vue des imāmites. Il précise que cet individu ne sait probablement pas lui-même qu'il est le meilleur. Un facteur de la hiérarchie est le **climat** : les plus parfaits sont les habitants d'Īrānshahr, doctrine climatique antique. Shihadeh se demande, sans l'affirmer, si Rāzī n'y revendique pas d'être le **rénovateur** (*mujaddid*) de la foi à la fin du VIe siècle de l'hégire ; un hadith rapporté par Abū Dāwūd (n° 4291) dit que Dieu envoie à la communauté, au début de chaque siècle, quelqu'un qui renouvelle sa religion.",
        },
        { b: "h", t: "Les sources de la preuve" },
        {
          b: "p",
          t: "Dans le *Muḥaṣṣal*, Rāzī désigne lui-même al-Jāḥiẓ et al-Ghazālī comme représentants antérieurs de cette preuve. Les commentateurs ultérieurs (al-Ījī, *Mawāqif*, VIII, 261 ; Ibn Taymiyya, *Majmūʿ*, IV, 99 ; al-Khwānsārī, *Rawḍāt*, 701) notent qu'il adopte la théorie des falāsifa. Elle se nourrit d'un éclectisme : Jāḥiẓ, Ghazālī, les falāsifa, Shahrastānī, et le soufisme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Al-Jāḥiẓ (m. 255/868-869)", t: "Muʿtazilite de Baṣra. Dans les *Ḥujaj al-nubuwwa* (128-134, 136-137, 156-157), il défend la prophétie contre les objections et comble l'absence d'analyse systématique. Outre les miracles, il dit que les hommes, créés imparfaits (*nāqiṣ*) et indifférents à leurs intérêts, ont besoin de prophètes pour les guider, afin qu'ils n'aient pas d'excuse (*ḥujja*) contre Dieu au jour du jugement. Le prophète apte à guider et à perfectionner doit avoir une grande moralité et une excellence de conduite. Le caractère muʿtazilite apparaît : Dieu est tenu d'agir dans l'intérêt des hommes." },
            { titre: "Al-Ghazālī (m. 505/1111)", t: "Dans le *Munqidh*, il souligne le rôle du prophète pour la perfection **spirituelle et théorique** : la preuve est l'évidence de son succès à perfectionner des multitudes dans l'ignorance naturelle, preuve qu'il juge supérieure à celle des miracles." },
            { titre: "Al-Shahrastānī (m. 548/1153)", t: "Dans le *Milal wa-l-niḥal* (II, 9-44 ; cf. *Muṣāraʿat al-falāsifa*, 130-132), la prophétie est celle des **ḥunafāʾ**, monothéistes prophétiques qui appellent au retour à la nature primordiale (*fiṭra*), contre la divinisation sabéenne des entités spirituelles (*rūḥāniyyāt*) ; l'auteur est de leur côté. Elle suppose deux perfections : être parfait en soi, et perfectionner les autres, en théorie et en pratique ; nuances ismaéliennes modérées." },
            { titre: "Ibn Sīnā", t: "Le prophète est un homme de haute nature spirituelle dont l'existence est nécessaire à la perfection de la société et à celle de l'individu ; mais le rôle spirituel est relativement mineur : son but immédiat est la perfection **pratique**, non théorique." },
          ],
        },
        {
          b: "p",
          t: "Pour al-Jāḥiẓ, le verset implicite est celui de l'envoi des messagers afin que les hommes n'aient plus d'excuse : رُّسُلًا مُّبَشِّرِينَ وَمُنذِرِينَ لِئَلَّا يَكُونَ لِلنَّاسِ عَلَى ٱللَّهِ حُجَّةٌۢ بَعْدَ ٱلرُّسُلِ وَكَانَ ٱللَّهُ عَزِيزًا حَكِيمًا (4:165), « (Il a envoyé) des messagers, annonciateurs et avertisseurs, afin qu'après la venue des messagers les gens n'aient aucun argument contre Allah. Allah est Puissant et Sage. »",
        },
        {
          b: "p",
          t: "Chez Shahrastānī, les **Sabéens** (*ṣābiʾa*) sont les tenants d'une religion astrale qui adoraient des entités spirituelles ; Abraham les réfute (*Milal*, II, 53), Hermès Trismégiste n'est pas sabéen (II, 44), et deux croyances coexistaient au temps d'Abraham (I, 230).",
        },
        {
          b: "rem",
          titre: "Une tension avec l'ashʿarisme classique",
          t: "Dans cette preuve, le caractère du prétendant et le contenu de son message (y compris leurs éléments moraux) peuvent constituer la preuve. L'ashʿarisme classique refuse cela : il n'admet que des conditions que doit remplir un vrai prophète (un message conforme aux vérités de la raison, aucune n'étant morale, comme le monothéisme), qui ne prouvent rien par elles-mêmes, et il tient que seul le miracle prouve. En outre, la notion de prophète comme homme parfait de nature connue par la raison autonome est « problématique » avec la théologie antérieure de Rāzī. Il y a donc une rupture, que Shihadeh juge nette.",
        },
        {
          b: "retenir",
          t: [
            "Trois étapes : Rāzī suit Ibn Sīnā (*Mabāḥith*) ; le rejette et s'en tient au miracle (*Mulakhkhaṣ*, *Sharḥ al-Ishārāt*, *Muḥaṣṣal*) ; adopte la preuve téléologique, jugée supérieure (*Tafsīr*, *Maṭālib*, *Maʿālim*).",
            "Dilemme contre Ibn Sīnā : « nécessaire » veut dire obligatoire pour Dieu (contraire aux falāsifa) ou nécessaire par la providence (faux : l'aṣlaḥ n'est pas nécessairement réalisé).",
            "Preuve du perfectionnement des imparfaits : imparfait, walī (parfait), prophète (parfait et perfectionneur, « complet et au-delà ») ; quatre statuts : *kāmil mukammil*, *kāmil*, *ḍāll*, *ḍāll muḍill*.",
            "Nécessité par induction sur la hiérarchie des êtres, non par obligation divine (muʿtazilites de Bagdad) ni par nécessité ontologique (Ibn Sīnā).",
            "Sources : al-Jāḥiẓ, al-Ghazālī, les falāsifa, al-Shahrastānī ; rupture avec l'ashʿarisme classique sur la valeur de la preuve par le caractère et le message.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "loi",
      titre: "La Loi, la sotériologie et la constance de la religion",
      blocs: [
        {
          b: "p",
          t: "Une difficulté attend le perfectionnisme : définir le bien comme la perfection spirituelle de l'âme s'accorde mal, au premier abord, avec le définir comme l'adhésion à la Loi révélée et à la récompense de l'au-delà. Rāzī y répond dans ses discussions sur la nature de la prophétie (*nubuwwa*). L'infaillibilité des prophètes (*ʿiṣma*) est traitée dans son *ʿIṣmat al-anbiyāʾ*, les miracles dans la *Nihāyat al-ījāz*, qui ne sont pas des sources de ce chapitre.",
        },
        { b: "h", t: "Trois composantes du message prophétique" },
        {
          b: "p",
          t: "Dans les *Maṭālib* (VIII, 111-120), Rāzī note que le but essentiel de la prophétie est de perfectionner les gens en les orientant vers les questions de religion (*dīn*), la spiritualité et l'au-delà ; le prophète doit aussi traiter certaines affaires mondaines (*dunyā*), parce qu'elles font partie de la condition humaine. Mais la discussion se concentre sur le souci de l'au-delà, qui a trois fonctions.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Métaphysique (le « passé »)", t: "Elle correspond à la perfection **théorique** : l'enseignement sur la création du monde, l'existence du Créateur, Sa pré-éternité, Ses attributs, Sa transcendance." },
            { titre: "Sotériologique (le « présent »)", t: "Elle correspond à la perfection **pratique** : le chemin vers la perfection humaine, par des actes d'adoration externes et internes, dans le cadre d'une loi." },
            { titre: "Eschatologique (le « futur »)", t: "Elle correspond à la fin ultime de l'homme. Rāzī la décrit peu : la raison seule peut concevoir l'au-delà, mais n'en a de certitude que par la révélation (*Maʿālim*, 112)." },
          ],
        },
        {
          b: "p",
          t: "Pour la première composante, Rāzī soutient qu'un prophète ne présente ni kalām ni falsafa ; il mêle démonstration et exhortation et laisse la dialectique pour dernier recours, ce que le Coran illustre. Cette méthode est étudiée à la section « La méthode du Qur'an » du chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » et n'est pas reprise ici.",
        },
        { b: "h", t: "La Loi, chemin vers la perfection" },
        {
          b: "p",
          t: "Le **deuxième composant**, la sotériologie, tient à ceci : la majorité a besoin de guidance (*irshād*) vers son bien. La prophétie lui donne un chemin **détaillé, tangible et pratique** vers la perfection humaine, surtout par des actes d'adoration externes et internes, présentés dans le cadre d'une **loi** (*sharʿ*) qui rend la quête de la perfection **obligatoire** (*Maṭālib*, VIII, 124-125). Une partie de la mission du prophète est de rendre obligatoire la croyance aux prophètes et à la prophétie.",
        },
        {
          b: "p",
          t: "Pour la Loi, Rāzī s'inspire d'Ibn Sīnā. Dans le *Sharḥ ʿUyūn al-ḥikma* (II, 13-14), Ibn Sīnā dit que les principes (*mabādiʾ*) des trois divisions de la philosophie **pratique** viennent de la Loi divine (*al-sharīʿa al-ilāhiyya*) et que leurs développements ultimes y sont décrits. Rāzī interprète : le but de l'envoi des prophètes est de guider les hommes vers le mode d'action le plus avantageux ; comme toutes les formes d'action sont englobées par ces trois sciences, les prophètes n'ont été envoyés que pour indiquer (*taʿrīf*) leurs principes et délimiter leurs perfections.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Philosophie pratique", t: "Trois sciences : la **politique**, l'**économie domestique** (*tadbīr al-manzil*) et l'**éthique**. Leurs principes et leurs développements viennent de la Loi divine ; la révélation est la source des principes généraux comme des détails et donc des moyens de la perfection pratique." },
            { titre: "Philosophie théorique", t: "Ses principes sont reçus des fondateurs de la religion divine par **intimation** (*tanbīh*), et peuvent être acquis dans leur perfection par la faculté rationnelle par l'**argumentation** (*ḥujja*). La révélation ne donne que les premières étapes : un credo minimal et concis, et des pistes qui orientent vers l'approfondissement." },
          ],
        },
        {
          b: "p",
          t: "Cette position contraste avec l'approche classique du kalām, pour qui la réflexion théologique (*naẓar*) est une action qu'une décision, l'**obligation** (*wujūb*), peut atteindre. Le Rāzī du *Muḥaṣṣal* (130-134) décrit cette vue volontariste, puis s'en éloigne.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Selon les ashʿarites classiques, l'obligation de la réflexion rationnelle découle du seul commandement divin.",
            "Le premier Rāzī s'en écarte pour une notion **conséquentialiste** de l'obligation légale : l'obligation de réfléchir se fonde sur l'Écriture (contre les muʿtazilites et certains juristes shāfiʿites et ḥanafites), et sa première preuve est le verset du messager (17:15, ou 10:101) : on ne châtie pas avant d'avoir envoyé un messager.",
            "La base de l'obligation est la récompense et le châtiment dans l'au-delà.",
            "Aucun acte de Dieu ne pouvant être moralement mauvais, la raison seule ne peut rien conclure de concluant sur la rétribution (*Muḥaṣṣal*, 134 ; cf. al-Ṭūfī, *Dar'*, 98).",
            "Donc on ne peut arriver à l'obligation de réfléchir par la raison autonome : elle est **révélée** (*samʿī*).",
          ],
        },
        {
          b: "p",
          t: "Le verset, le partage entre la raison, qui connaît le métaphysique, et la Loi, qui fonde le devoir, et la question de la « première obligation » sont étudiés dans « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ». La position tardive en tire une conséquence : si la révélation n'est la source que des premières étapes de la perfection théorique, la connaissance théologique s'acquiert au-delà surtout **hors de la révélation**. Les textes révélés ne fournissent qu'une théologie minimale parce que leur but est **sotériologique**, non épistémique.",
        },
        { b: "h", t: "Ce qui ne change jamais : taʿẓīm et shafaqa" },
        {
          b: "p",
          t: "La préoccupation perfectionniste est le but central et ultime de la religion révélée : elle est constante à travers l'histoire des religions, et **aucune prophétie ultérieure ne l'abroge**. Rāzī la lie à deux formules : la **proclamation de la grandeur** (*taʿẓīm li-amr Allāh*) de la nature et de la stature de Dieu, et la **compassion** (*shafaqa ʿalā khalq Allāh*) envers Ses créatures. Il les explique ailleurs comme la perfection des facultés théorique et pratique de l'âme respectivement (*Maṭālib*, VII, 230 ; *Tafsīr*, XII, 53-54 et XX, 104 ; *Lawāmiʿ*, 170).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Taʿẓīm", t: "Considérer toutes les choses comme des créatures de Dieu et des signes de Son unicité et de Sa grandeur, et les respecter à leur juste valeur. C'est la perfection **théorique**." },
            { titre: "Shafaqa", t: "Traiter les êtres vivants, qui éprouvent bénéfice et mal, avec une grande compassion : piété filiale, ordonner le bien et interdire le mal (*Tafsīr*, XV, 24). C'est la perfection **pratique**." },
          ],
        },
        {
          b: "piege",
          titre: "Ne pas citer cette formule comme un hadith",
          t: "Rāzī attribue souvent cette double formule à un hadith. Shihadeh ne l'a pas trouvé. ʿAbd al-Qādir al-Jīlānī (m. 561/1166, *Fatḥ*, 106) la cite comme un **aphorisme non prophétique** : tout le bien réside en deux mots, la glorification de l'ordre de Dieu et la compassion pour Sa création. On la présentera donc comme une formule que Rāzī rapporte, non comme une parole du Prophète.",
        },
        { b: "h", t: "L'abrogation, objection et réponse" },
        {
          b: "p",
          t: "La notion perfectionniste fournit un argument **contre** la possibilité de la prophétie, que Rāzī rapporte (*Maṭālib*, VIII, 87-89, 124) : si la religion vise la perfection humaine, l'abrogation (*naskh*) d'une religion par la suivante est injustifiable.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p ∨ q", "p → r", "q → s"],
          conclusion: "r ∨ s",
          legende: "$p$ : la religion suivante abroge des aspects perfectionnistes de la précédente. $q$ : elle n'abroge que des détails non essentiels. $r$ : elle contredit son propre but. $s$ : de grands dommages suivent de différences futiles. Dilemme constructif : dans les deux cas, l'abrogation est injustifiable. L'argument suppose que ces deux cas épuisent les possibilités.",
        },
        {
          b: "p",
          t: "Rāzī répond en niant la première branche : la dimension perfectionniste (*taʿẓīm* et *shafaqa*) est **constante** et jamais abrogée ; seules les autres caractéristiques d'une religion sont **contextuelles** (*waqtī*) et peuvent changer selon les circonstances. Il accepte aussi la justification traditionnelle de l'abrogation par la **corruption** des religions précédentes (*Maṭālib*, VIII, 121-122 ; *Maʿālim*, 103-104 ; cf. al-Māwardī, *Aʿlām al-nubuwwa*, 52). Pour l'argument d'al-Ījī sur l'abrogation, voir « Al-Ījī : la raison ne fonde pas la valeur ».",
        },
        { b: "h", t: "Une sotériologie en quatre étapes" },
        {
          b: "p",
          t: "Inspirée du soufisme, Rāzī esquisse dans le *Tafsīr* (XVII, 117) une sotériologie en quatre étapes, qui articule la Loi et la perfection : chaque étape a pour but de purifier ou de perfectionner un niveau de la personne.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. La Loi (sharīʿa)", t: "Purifier les dehors des gens de « ce qui ne doit pas être » : les actes extérieurs." },
            { titre: "2. La voie (ṭarīqa)", t: "Purifier les âmes des croyances corrompues et des traits vils : le caractère." },
            { titre: "3. La réalité (ḥaqīqa)", t: "L'étape de la perfection **théorique** : la vérité se manifeste dans le cœur des gens spirituels." },
            { titre: "4. La prophétie (nubuwwa)", t: "Étape réservée à quelques élus : l'âme devient **absolument parfaite** et peut perfectionner les imparfaits." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Trois composantes du message prophétique : métaphysique (perfection théorique), sotériologique (perfection pratique), eschatologique (fin ultime).",
            "La Loi donne à la majorité un chemin détaillé vers la perfection, et rend sa quête obligatoire. Pour la philosophie pratique (politique, économie, éthique), la Loi est la source des principes et des détails ; pour la théorique, elle ne donne que les premières étapes.",
            "Obligation de réfléchir : pas par la raison seule, mais par l'Écriture et la rétribution de l'au-delà (position du premier Rāzī, conséquentialiste).",
            "Constante perfectionniste : *taʿẓīm* et *shafaqa* ne sont jamais abrogés ; le reste est contextuel, et l'abrogation se justifie aussi par la corruption des religions précédentes.",
            "Quatre étapes : sharīʿa, ṭarīqa, ḥaqīqa, nubuwwa.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "synthese",
      titre: "Deux éthiques, deux sphères : la conciliation",
      blocs: [
        {
          b: "p",
          t: "Reste à voir comment le perfectionnisme du caractère et le conséquentialisme de l'action tiennent ensemble au niveau **normatif**, c'est-à-dire dans ce qu'il faut faire. Au niveau métaéthique, l'unité est claire (voir « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action »). Au niveau normatif, Shihadeh juge que Rāzī n'a pas construit de discipline unifiée ; ce qui suit est une interprétation.",
        },
        { b: "h", t: "Deux disciplines qui ne sont pas unifiées" },
        {
          b: "cartes",
          items: [
            { titre: "Uṣūl al-fiqh", t: "L'éthique normative de l'**action**, y compris la position conséquentialiste générale (maṣlaḥa, maqāṣid : voir « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa »)." },
            { titre: "Akhlāq et riyāḍa", t: "L'éthique du **caractère** : la science du caractère et la discipline spirituelle." },
          ],
        },
        {
          b: "p",
          t: "Rāzī ne donne pas de lignes directrices complètes sur la façon d'appliquer de manière cohérente et systématique ces positions qu'il juge valides. La relation entre les deux disciplines reste, dans l'ensemble, **floue**. C'est une limite que le lecteur doit garder en tête : l'unité de l'éthique de Rāzī est celle d'un plan, non celle d'un système achevé.",
        },
        { b: "h", t: "Le perfectionnisme est privé" },
        {
          b: "p",
          t: "Contre al-Fārābī, pour qui la cité vise la perfection de ses membres, Rāzī tient que le perfectionnisme appartient **exclusivement au domaine privé**. La perfection humaine est l'objectif de la discipline spirituelle (*riyāḍa*) et des *akhlāq*, non de l'art de la politique. La raison tient en partie au grand **pessimisme socio-politique** avec lequel il juge la condition de l'homme, étudié dans « Rāzī conventionnaliste : convention, ordre et pouvoir ». Le prophète lui-même ne traite les questions purement sociales que parce qu'elles sont inévitables, non parce que leur perfection est une fin en soi ; en cela il s'écarte d'Ibn Sīnā, influencé par l'accent socio-politique d'al-Fārābī.",
        },
        {
          b: "p",
          t: "La Loi révélée ne sert pas que l'au-delà et l'âme (*dīn*) : elle traite aussi des intérêts de ce monde (*dunyā*), le bien-être de l'individu et de la société. Les éthiques conséquentialistes plus générales, surtout le principe d'intérêt non spécifié (*maṣlaḥa mursala*, défini dans « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa »), s'appliquent aux deux sphères mondaines, privée et publique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Privé, conséquentialiste (ce monde)", t: "La Loi et l'éthique extra-révélatoire servent le bien-être de l'individu ici-bas." },
            { titre: "Privé, perfectionniste (supra-mondain)", t: "La discipline spirituelle (*riyāḍa*), l'éthique pratique (*akhlāq*), la réflexion rationnelle (*naẓar*) et la Loi (*sharīʿa*, Coran, qui sert aussi le monde à venir) perfectionnent l'individu, théoriquement et pratiquement." },
            { titre: "Public, conséquentialiste", t: "La Loi, pour les affaires mondaines et le bien-être public, et la politique utilitaire, pour la stabilité publique et le bien-être." },
            { titre: "Public, perfectionniste", t: "**Vide** : le perfectionnisme n'est pas un but politique." },
          ],
        },
        {
          b: "rem",
          titre: "Une reconstitution",
          t: "La présentation en quatre cartes est une reconstitution du tableau de Shihadeh, dont la mise en page est confuse dans le texte dont dispose ce chapitre. Elle respecte l'idée générale (privé et public, bien-être du monde et perfection de l'âme) ; la répartition fine de la Loi entre les cases doit être contrôlée sur l'original.",
        },
        { b: "h", t: "Ce que l'éthique perfectionniste apporte à la théologie islamique" },
        {
          b: "liste",
          items: [
            "Elle permet de parler de la **perfection de Dieu** sans soumettre Dieu à une norme morale (section 1), et de l'**amour de Dieu** sans le réduire à l'obéissance ou à la récompense (section 3).",
            "Elle donne à la prophétie une **fonction** (perfectionner les imparfaits) qui ne repose ni sur une obligation divine ni sur une finalité imputée à Dieu (section 6), et répond ainsi aux Barāhima.",
            "Elle ordonne les moyens de la religion (Loi, voie, réalité, prophétie) en un chemin d'accomplissement (section 7).",
          ],
        },
        {
          b: "p",
          t: "Les objections sérieuses sont dites là où elles se posent : le passage de deux fins à une, la portée de l'énumération des fins dernières, la contestation de la deuxième prémisse du désir de Dieu, la rupture avec l'ashʿarisme classique sur la preuve par le caractère du prophète, la lecture hétérodoxe de l'imam caché, et le caractère non unifié du normatif. Elles n'invalident pas la thèse de Shihadeh ; elles en marquent les points où une lecture critique doit s'arrêter.",
        },
        {
          b: "retenir",
          t: [
            "Les deux éthiques de Rāzī (uṣūl al-fiqh pour l'action, akhlāq et riyāḍa pour le caractère) ne sont pas fondues en une discipline normative ; leur unité est métaéthique.",
            "Contre al-Fārābī, le perfectionnisme est réservé à la sphère privée ; la politique vise l'ordre, la stabilité et le bien-être.",
            "La Loi révélée sert les deux sphères et les deux mondes ; le conséquentialisme couvre les sphères mondaines.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // Niveau 1
    qcm("e01", 1, ["troisieme-sens"], "Pour Rāzī, dans l'énoncé « la science est bonne, l'ignorance est mauvaise », « bon » est pris au sens de :", [
      o("Commandé par Dieu.", "C'est le sens légal : le bon est ce que la Loi commande. La science n'est pas jugée bonne ici parce qu'elle est ordonnée."),
      o("Utile ou agréable pour l'agent.", "C'est le sens de la convenance à la nature (plaisir, bénéfice). Le jugement porte ici sur un état de l'âme, non sur ce qui plaît."),
      o("Perfection ou imperfection (*kamāl*, *naqṣ*).", "Exact : la science est la possession de ce qui convient à une âme douée de raison, l'ignorance en est le manque.", true),
      o("Agréable aux sens.", "Le plaisir sensoriel relève du sens de la convenance ; la science n'est pas jugée par ce critère."),
    ]),
    vf("e02", 1, ["troisieme-sens"], "Selon Shihadeh, Rāzī est le premier théologien à juxtaposer systématiquement les trois sens de ḥusn et de qubḥ.", true, "C'est la thèse de Shihadeh, qui date cette juxtaposition de l'*Ishāra* et la retrouve dans le *Muḥaṣṣal*, la *Nihāya* et l'*Arbaʿīn*. Elle est à prendre comme interprétation de Shihadeh, que d'autres devanciers nuancent."),
    qcm("e03", 1, ["niveaux"], "Quelle perfection dans l'être (exister nécessairement par son essence, se suffire, être unique) appartient-elle à un seul être ?", [
      o("Dieu seul.", "C'est la perfection dans l'être : elle n'appartient qu'à Dieu.", true),
      o("L'ange.", "L'ange est créé, donc contingent : il n'a pas l'existence nécessaire par son essence."),
      o("Le prophète.", "Le prophète est parfait dans ses attributs, jamais dans l'être."),
      o("Tout être doué de raison.", "Les humains ne perfectionnent que les attributs de leur âme, le savoir et le pouvoir."),
    ]),
    vf("e04", 1, ["perfectionnisme"], "Le perfectionnisme moral définit le bien par une notion objective de la nature humaine : est bon ce qui sert la perfection humaine ou en est un aspect.", true, "C'est la définition retenue dans ce chapitre ; elle distingue le perfectionnisme de l'hédonisme, du devoir et des conséquences."),
    qcm("e05", 1, ["fins"], "Quelles sont, selon Rāzī, les deux fins que l'on recherche en soi ?", [
      o("Le plaisir et la perfection.", "L'examen n'en trouve que deux, et elles ne s'excluent pas.", true),
      o("L'obéissance et la récompense.", "Ce sont des moyens ou des conséquences, non des fins aimées en soi selon cet argument."),
      o("Le pouvoir et la richesse.", "Ce sont des objets de désir mondains ; le pouvoir est une perfection, mais mondaine et éphémère."),
      o("La justice et la vérité.", "L'argument de Rāzī ne les compte pas comme fins distinctes."),
    ]),
    qcm("e06", 1, ["science-pouvoir"], "Quels sont les deux attributs que l'homme peut perfectionner dans son âme rationnelle ?", [
      o("Le savoir et le pouvoir.", "Ce sont l'*ʿilm* (perfection théorique) et la *qudra* (action sur le monde).", true),
      o("La volonté et la mémoire.", "Elles n'ont pas ce statut dans la théorie de la vertu."),
      o("La force et la beauté.", "Ce sont des attributs du corps, que cette théorie écarte."),
      o("L'appétit et la colère.", "Ce sont des facultés non rationnelles que la science du caractère doit purifier."),
    ]),
    // Niveau 2
    qcm("e07", 2, ["amour"], "Dans la gradation de l'amour de Dieu, quel est le niveau supérieur ?", [
      o("L'amour de la récompense.", "C'est le niveau inférieur."),
      o("L'amour de l'obéissance.", "C'est un niveau intermédiaire : il reste tourné vers l'acte."),
      o("L'amour de Dieu en Lui-même, parce qu'Il est le plus parfait.", "C'est la position des ʿārifūn que Rāzī fait sienne.", true),
      o("La crainte du châtiment.", "Elle appartient aux motifs inférieurs ; ce n'est pas un degré d'amour."),
    ]),
    nb("e08", 2, ["etapes"], "Combien d'étapes compte la sotériologie inspirée du soufisme (sharīʿa, ṭarīqa, ḥaqīqa, nubuwwa) ?", 4, "Quatre : la Loi, la voie, la réalité, la prophétie."),
    qcm("e09", 2, ["etapes"], "Quelle étape de la sotériologie en quatre étapes est réservée à quelques élus, dont l'âme devient absolument parfaite et peut perfectionner les imparfaits ?", [
      o("La Loi (*sharīʿa*).", "C'est la première étape : elle purifie les dehors des gens."),
      o("La voie (*ṭarīqa*).", "Elle purifie les âmes des croyances corrompues et des traits vils."),
      o("La réalité (*ḥaqīqa*).", "C'est l'étape de la perfection théorique : la vérité se manifeste dans le cœur des gens spirituels."),
      o("La prophétie (*nubuwwa*).", "C'est la dernière étape, où l'âme parfaite peut perfectionner les autres.", true),
    ]),
    vf("e10", 2, ["spheres"], "Pour Rāzī, la politique doit viser la perfection spirituelle des citoyens.", false, "Faux : le perfectionnisme est réservé à la sphère privée. La politique vise l'ordre, la stabilité et le bien-être public ; c'est la différence avec al-Fārābī."),
    qcm("e11", 2, ["necessite"], "Contre la nécessité de la prophétie selon Ibn Sīnā, Rāzī objecte que :", [
      o("Dieu serait trompeur.", "Rien dans le dilemme ne met en cause la véracité de Dieu."),
      o("Ce qui est le plus avantageux (*aṣlaḥ*) ne se produit pas nécessairement.", "On conçoit des mondes plus avantageux qui ne se sont pas réalisés (si les gens étaient naturellement bons) : l'avantage n'engendre donc pas la nécessité.", true),
      o("Les prophètes sont inutiles.", "Rāzī ne nie pas leur utilité ; il nie qu'elle fonde une nécessité."),
      o("La raison seule suffit au bien humain.", "C'est la thèse des Barāhima, que Rāzī combat par ailleurs."),
    ]),
    qcm("e12", 2, ["takmil"], "Qu'est-ce qui distingue le prophète du walī dans la preuve par le perfectionnement des imparfaits ?", [
      o("Le prophète est parfait et perfectionne des multitudes ; le walī est parfait mais ne perfectionne pas, ou peu.", "La différence est de degré dans la capacité de perfectionner les autres.", true),
      o("Le prophète est parfait ; le walī est imparfait.", "Le walī est parfait en théorie et en pratique."),
      o("Le prophète reçoit une loi ; le walī n'en a aucune.", "Ce critère n'est pas celui de la preuve, qui porte sur la perfection et le perfectionnement."),
      o("Le prophète et le walī ne diffèrent en rien.", "Rāzī les distingue, même s'il admet des cas d'égalité de capacité entre époques."),
    ]),
    qcm("e13", 2, ["anges"], "Quel argument de l'*Arbaʿīn* (369-370) soutient la supériorité des prophètes sur les anges ?", [
      o("Les humains ont plus d'obstacles, donc leur obéissance est plus difficile et plus méritoire.", "C'est le critère de la difficulté, propre à l'éthique de l'action.", true),
      o("Les anges n'ont pas de savoir.", "Rāzī leur attribue au contraire un savoir supérieur dans ses écrits tardifs."),
      o("Les anges ont obéi à Iblīs.", "Aucun argument de ce type n'est rapporté."),
      o("Les prophètes sont exempts de voiles.", "C'est l'argument des voiles, qui sert la thèse inverse en faveur des anges."),
    ]),
    qcm("e14", 2, ["sources"], "Qui, parmi ces auteurs, souligne dans le *Munqidh* le rôle du prophète pour la perfection spirituelle et théorique ?", [
      o("Al-Ghazālī.", "Il voit la preuve de la prophétie dans le succès du prophète à perfectionner des multitudes ignorantes.", true),
      o("Al-Jāḥiẓ.", "Son souci est surtout moral et pratique, et son œuvre est les *Ḥujaj al-nubuwwa*."),
      o("Ibn Taymiyya.", "Il critique Rāzī ; ce n'est pas une source de sa preuve."),
      o("Al-Māwardī.", "Il est cité à propos de l'abrogation et des preuves de la prophétie, non du *Munqidh*."),
    ]),
    qcm("e15", 2, ["fins", "science-pouvoir"], "À quel plaisir correspond la perfection sociale (pouvoir, statut) ?", [
      o("Le plaisir intellectuel (*ʿaqlī*).", "Il correspond à la perfection théorique."),
      o("Le plaisir sensoriel (*ḥissī*).", "Il correspond à la perfection corporelle."),
      o("Le plaisir imaginatif (*khayālī*).", "C'est le plaisir d'être obéi, d'avoir un rang.", true),
      o("Aucun plaisir.", "Le pouvoir est une vraie perfection qui engendre du plaisir, même s'il est mondain."),
    ]),
    vf("e16", 2, ["therapie"], "Une thérapie contemplative (*ʿilmī*) consiste en prescriptions de conduite qui assouplissent l'attachement au vice.", false, "Faux : ce sont les thérapies **pratiques** (*ʿamalī*). La thérapie contemplative consiste en méditations et exercices mentaux qui produisent la conviction qu'il faut éviter le vice."),
    // Niveau 3
    nb("e17", 3, ["therapie"], "Combien de vices principaux Rāzī traite-t-il dans l'éthique pratique de son *Kitāb al-nafs wa-l-rūḥ* (richesse, statut, hypocrisie) ?", 3, "Trois : l'amour de la richesse, l'amour du statut et l'ostentation (*riyāʾ*)."),
    nb("e18", 3, ["loi"], "Combien de composantes principales Rāzī distingue-t-il dans le message prophétique (métaphysique, sotériologique, eschatologique) ?", 3, "Trois : la composante théorique (« passé »), pratique (« présent ») et eschatologique (« futur »)."),
    {
      id: "e19",
      niveau: 3,
      notions: ["fins"],
      type: "validite",
      consigne: "Argument des fins dernières. $p$ : tout ce qui est aimé ne l'est que comme moyen. $q$ : la chaîne des moyens s'étend à l'infini ou tourne en cercle. L'argument est-il valide ?",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["necessite"],
      type: "validite",
      consigne: "Dilemme de Rāzī. $p$ : « nécessaire » veut dire obligatoire pour Dieu. $q$ : « nécessaire » veut dire nécessaire par la providence. $r$ : la thèse contredit les falāsifa. $s$ : la thèse est fausse. L'argument est-il valide ?",
      premisses: ["p ∨ q", "p → r", "q → s"],
      conclusion: "r ∨ s",
    },
    qcm("e21", 3, ["ibn-sina"], "Que reproche Rāzī à l'argument d'Ibn Sīnā sur la supériorité du plaisir intellectuel ?", [
      o("De définir le plaisir comme perception de l'agréable, et de conclure du sensible à l'intellectuel sans preuve que la perception intellectuelle produise du plaisir.", "C'est sa double critique : il rejette la définition et refuse l'inférence d'un cas à l'autre.", true),
      o("De nier que le plaisir intellectuel existe.", "Rāzī adopte le plaisir intellectuel ; il rejette seulement les preuves."),
      o("D'accorder trop de place aux anges.", "Il critique l'argument des anges comme rhétorique, mais le reproche principal est autre."),
      o("De refuser la perfection théorique.", "Rāzī la tient pour la source du bonheur."),
    ]),
    vf("e22", 3, ["therapie", "ibn-sina"], "Pour Rāzī, les traits de caractère vertueux produisent le bonheur.", false, "Faux : ils empêchent seulement le tourment (l'âme n'est pas attachée au corps). Le bonheur vient de la perfection théorique ; la vertu en est une condition nécessaire, non suffisante."),
    qcm("e23", 3, ["perfectionnisme"], "Pourquoi le perfectionnisme de Rāzī est-il tardif ?", [
      o("Parce qu'il tenait d'abord, avec le kalām classique, que l'essence de l'homme est purement physique, ce qui écartait la perfection de l'âme et le plaisir intellectuel.", "C'est la raison donnée : le dualisme de l'âme ouvre la voie à la perfection.", true),
      o("Parce qu'il ignorait les falāsifa.", "Il les connaît dès les *Mabāḥith* ; c'est la doctrine de l'homme qui l'en séparait."),
      o("Parce qu'il refusait toute théorie du plaisir.", "Il admet le plaisir comme fin dernière."),
      o("Parce qu'il n'écrivait que du droit.", "Il écrit du kalām, de la falsafa et de l'exégèse dès ses débuts."),
    ]),
    qcm("e24", 3, ["anges"], "Dans l'*Arbaʿīn*, que dit Rāzī du critère de l'effort pour comparer les anges et les hommes ?", [
      o("Que dire que le service avec obstacles est plus sincère que sans obstacle est une opinion fantaisiste (*kalām khayālī*), car le but du culte est la manifestation contemplative.", "C'est la réfutation : l'effort est un moyen, non un but.", true),
      o("Qu'il est le seul critère valable.", "C'est la position de l'éthique de l'action, qu'il abandonne ensuite."),
      o("Qu'il prouve que les anges désobéissent.", "Aucun texte de ce type n'est rapporté."),
      o("Qu'il ne concerne que les prophètes.", "Il concerne tout service rendu, des anges comme des humains."),
    ]),
    {
      id: "e25",
      niveau: 3,
      notions: ["amour"],
      type: "formaliser",
      phrase: "Tant que la connaissance de Dieu reste incomplète, le désir de Dieu subsiste.",
      dictionnaire: { p: "la connaissance de Dieu est complète", q: "le désir de Dieu subsiste" },
      attendue: "¬p → q",
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["amour"],
      type: "validite",
      consigne: "Un lecteur raisonne : $p$ : la connaissance de Dieu est complète ; $q$ : le désir cesse. « Si la connaissance est complète, le désir cesse ; or le désir a cessé ; donc la connaissance est complète. » L'argument est-il valide ?",
      premisses: ["p → q", "q"],
      conclusion: "p",
    },
    qcm("e27", 3, ["constance"], "À quoi correspondent, selon Rāzī, le *taʿẓīm* et la *shafaqa* ?", [
      o("À la perfection des facultés théorique et pratique de l'âme, respectivement.", "Le *taʿẓīm* est la grandeur reconnue à Dieu, la *shafaqa* la compassion envers les créatures.", true),
      o("À deux hadiths authentiques cités par Rāzī.", "Shihadeh ne retrouve pas de hadith ; al-Jīlānī la cite comme un aphorisme non prophétique."),
      o("À deux détails contextuels de chaque religion.", "Ils sont au contraire constants et jamais abrogés."),
      o("À deux étapes de la sotériologie.", "Ce sont deux piliers de la morale religieuse, non des étapes."),
    ]),
    qcm("e28", 3, ["loi"], "Pourquoi le premier Rāzī dit-il que la raison seule ne peut fonder l'obligation de réfléchir ?", [
      o("Parce que la base de l'obligation est la rétribution de l'au-delà, et que la raison ne peut juger concluante la rétribution, aucun acte de Dieu ne pouvant être moralement mauvais.", "C'est la preuve du *Muḥaṣṣal* (134) : l'obligation est donc révélée (*samʿī*).", true),
      o("Parce que la raison est inutile en théologie.", "Rāzī la tient pour l'instrument de la connaissance."),
      o("Parce que les muʿtazilites ont raison.", "Il s'oppose aux muʿtazilites sur ce point."),
      o("Parce que l'obligation est un acte de Dieu mauvais.", "Aucun acte de Dieu n'est mauvais pour lui ; c'est la prémisse de l'argument."),
    ]),
    // Niveau 4
    qcm("e29", 4, ["necessite"], "Sur quoi Rāzī fonde-t-il la nécessité de la prophétie, par contraste avec les muʿtazilites de Bagdad et Ibn Sīnā ?", [
      o("Sur l'induction à partir de la hiérarchie continue des êtres : s'il existe des hommes proches des bêtes, il en existe de proches des anges.", "C'est le fondement propre à Rāzī : il n'implique aucune hypothèse morale sur Dieu.", true),
      o("Sur l'obligation divine de faire l'aṣlaḥ.", "C'est le fondement des muʿtazilites de Bagdad."),
      o("Sur la puissance de l'émanation d'Ibn Sīnā.", "Rāzī refuse la nécessité ontologique d'Ibn Sīnā."),
      o("Sur la seule preuve par le miracle.", "Ce serait sa position du *Muḥaṣṣal*, non sa preuve téléologique tardive."),
    ]),
    vf("e30", 4, ["takmil"], "Pour Rāzī, la preuve par le miracle est une démonstration du pourquoi (*burhān al-limā*).", false, "Faux : le miracle est une démonstration du fait (*burhān al-inn*), qui connaît la cause par un effet sans connaître l'essence. C'est la preuve par le perfectionnement qui répond au « pourquoi »."),
    {
      id: "e31",
      niveau: 4,
      notions: ["constance"],
      type: "formaliser",
      phrase: "Si la religion suivante abroge des aspects perfectionnistes de la précédente, elle contredit son propre but.",
      dictionnaire: { p: "la religion suivante abroge des aspects perfectionnistes de la précédente", q: "la religion suivante contredit son propre but" },
      attendue: "p → q",
    },
    qcm("e32", 4, ["sources"], "Que dit al-Shahrastānī de la prophétie, selon Shihadeh ?", [
      o("Qu'elle suppose deux perfections : être parfait soi-même et perfectionner les autres, en théorie et en pratique.", "C'est la proximité avec la preuve de Rāzī.", true),
      o("Qu'elle est seulement une nécessité sociale.", "C'est plutôt la thèse d'Ibn Sīnā, selon laquelle l'accent est pratique."),
      o("Qu'elle est sans objet puisque la raison suffit.", "C'est la thèse des Barāhima."),
      o("Qu'elle se prouve par les seuls miracles.", "Ce n'est pas ce que Shihadeh rapporte de lui."),
    ]),
    qcm("e33", 4, ["spheres"], "Quelle est la différence entre Rāzī et al-Fārābī sur le perfectionnisme ?", [
      o("Pour al-Fārābī la cité vise la perfection de ses membres ; pour Rāzī la perfection est un but privé, et la politique vise l'ordre et le bien-être.", "C'est le contraste établi par Shihadeh, que Rāzī doit à son pessimisme socio-politique.", true),
      o("Ils sont d'accord : la politique vise la perfection.", "Shihadeh parle d'une « forte contradiction »."),
      o("Rāzī refuse tout perfectionnisme.", "Il le défend, mais seulement en privé."),
      o("Al-Fārābī refuse le perfectionnisme.", "Il en fait un but de la politique."),
    ]),
    vf("e34", 4, ["science-pouvoir"], "Rāzī nie que le pouvoir soit une perfection de l'âme.", false, "Faux : il admet que c'est une vraie perfection qui engendre du plaisir ; il la critique parce qu'elle est mondaine, cesse à la mort et distrait du savoir."),
    qcm("e35", 4, ["therapie"], "Que veut dire, dans la théorie de Rāzī, qu'il est un « optimiste moral » ?", [
      o("Que la moralité repose sur une science rationnelle et que la perfection morale est humainement atteignable.", "C'est la définition donnée par Shihadeh, avec l'optimisme épistémologique sur la métaphysique.", true),
      o("Que l'homme est naturellement bon.", "Rāzī prescrit des thérapies précisément parce que le vice s'acquiert."),
      o("Que tous les plaisirs sont bons.", "Il critique les plaisirs sensoriels et mondains."),
      o("Que la prophétie est inutile.", "Au contraire, la prophétie perfectionne les imparfaits."),
    ]),
    // Niveau 5
    qcm("e36", 5, ["niveaux", "perfectionnisme"], "Pourquoi l'unité de l'éthique de l'action et de celle du caractère est-elle problématique chez Rāzī ?", [
      o("Parce que la valeur de l'action est relative à l'agent (« bon pour x ») alors que la perfection est évaluée d'après une notion objective de l'essence parfaite ; et que l'unité normative n'est pas construite.", "C'est la tension relevée : l'unité est métaéthique, non normative.", true),
      o("Parce qu'elles se contredisent sur le plaisir.", "Le plaisir est une fin dans les deux."),
      o("Parce que Rāzī n'a écrit que sur l'une.", "Il a écrit sur les deux."),
      o("Parce que la perfection est subjective.", "Elle est objective ; c'est le plaisir de chacun qui est subjectif."),
    ]),
    qcm("e37", 5, ["necessite", "sources"], "Quelle tension Shihadeh relève-t-il entre la preuve tardive de Rāzī et l'ashʿarisme classique ?", [
      o("Le caractère du prétendant et le contenu de son message, avec leurs éléments moraux, peuvent constituer la preuve, alors que l'ashʿarisme classique n'admet que le miracle.", "C'est la rupture : la qualité d'un prophète serait connue par la raison autonome.", true),
      o("La preuve tardive nie les miracles.", "Rāzī ne les nie pas ; il juge la preuve téléologique supérieure."),
      o("L'ashʿarisme classique soutenait déjà cette preuve.", "Il n'admet que des conditions qui ne prouvent rien par elles-mêmes."),
      o("La preuve tardive repose sur l'obligation divine.", "Elle repose sur l'induction, non sur une obligation."),
    ]),
    {
      id: "e38",
      niveau: 5,
      notions: ["therapie", "ibn-sina"],
      type: "validite",
      consigne: "$p$ : une personne est vertueuse ; $q$ : une personne est heureuse. Rāzī soutient que le bonheur exige la vertu : $q → p$. Un lecteur conclut : « telle personne est vertueuse ; donc elle est heureuse. » L'argument est-il valide ?",
      premisses: ["q → p", "p"],
      conclusion: "q",
    },
    qcm("e39", 5, ["anges", "perfectionnisme"], "Pourquoi la supériorité tardive des anges n'est-elle pas un détail dans la pensée de Rāzī ?", [
      o("Parce que la preuve de la prophétie suppose que le plus parfait des hommes touche l'angélité, donc que les anges sont au-dessus des hommes, et que le critère contemplatif remplace l'effort volontariste.", "Elle est liée à la structure de la preuve par la hiérarchie des êtres.", true),
      o("Parce qu'elle rend les prophètes inutiles.", "Au contraire, ils sont au sommet de l'humanité."),
      o("Parce qu'elle est un article de foi.", "C'est une question débattue entre savants."),
      o("Parce qu'elle prouve que les anges sont des oiseaux.", "Rāzī dit que cette croyance est celle du plus grand nombre, non la sienne."),
    ]),
    vf("e40", 5, ["amour"], "L'argument du désir infini de Dieu reste valide même si l'on refuse que toute connaissance incomplète fasse naître le désir.", false, "Faux : sa seconde prémisse affirme précisément que la connaissance incomplète fait subsister le désir. Rāzī la fonde sur la perfection de l'objet, qui rend le désir inévitable."),
  ],
};
