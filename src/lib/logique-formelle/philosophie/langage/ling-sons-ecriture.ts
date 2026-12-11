import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const lingSonsEcriture: Chapitre = {
  id: "ling-sons-ecriture",
  titre: "Sons, lois phonétiques et écriture (linguistique)",
  resume:
    "Comment les sons du langage se produisent, se classent et se perçoivent ; comment ils changent selon des lois et des accidents ; ce que sont l'écriture, l'alphabet et l'orthographe, et comment la phonétique expérimentale a changé l'observation. Le tout d'après Dauzat (1912), avec ce que la linguistique a corrigé depuis.",
  notions: [
    { id: "histoire-phonetique", nom: "Histoire de la phonétique : des grammairiens anciens à Rousselot et à l'API" },
    { id: "production", nom: "Production et acoustique des sons : source, filtre, durée, hauteur, intensité, timbre" },
    { id: "perception", nom: "Perception : oreille, illusion d'audition, accent étranger" },
    { id: "classement", nom: "Classement des voyelles et des consonnes ; diphtongue, hiatus, semi-consonne" },
    { id: "accent", nom: "Accent d'intensité, de hauteur et de quantité ; intonation" },
    { id: "causes", nom: "Causes des changements phonétiques : lointaine et immédiate, moindre effort, perception" },
    { id: "loi", nom: "Loi phonétique, loi secondaire, mots d'emprunt et test d'ancienneté" },
    { id: "continuite", nom: "Continuité des changements ; assimilation, dissimilation, métathèse" },
    { id: "grimm", nom: "Lautverschiebung : loi de Grimm, loi de Verner" },
    { id: "ecritures", nom: "Types d'écriture et histoire de l'alphabet" },
    { id: "oral-ecrit", nom: "Primat de l'oral, illusion orthographique, prononciations orthographiques, hypercorrection" },
    { id: "notation", nom: "Notation phonétique et phonème" },
    { id: "traces", nom: "Raisonner sur les traces : métrique, rimes, chronologie relative" },
  ],
  sections: [
    // ------------------------------------------------------------------ 1
    {
      id: "sons",
      titre: "Les sons du langage",
      blocs: [
        {
          b: "p",
          t: "Ce chapitre prend le langage par son côté matériel : ce qu'on entend. Il suit le *livre IV* et une partie du *livre II* de *La Philosophie du langage* (1912) d'Albert Dauzat. Le chapitre « Linguistique : naissance et courants (Dauzat) » a présenté l'auteur, son projet et les néo-grammairiens ; on ne le répète pas ici. On y voit d'abord comment un son se fabrique et se perçoit, puis comment il se classe, comment il change, comment on l'écrit et comment on l'observe.",
        },
        {
          b: "p",
          t: "Dauzat remarque que le langage, dans l'usage, est surtout un ensemble de **sons articulés**, et que c'est l'aspect le plus important et le plus négligé : en parlant, on pense au but qu'on poursuit, jamais aux sons qu'on émet. La phonétique, science de ces sons, est selon lui toute jeune, tandis que la grammaire descriptive est très ancienne.",
        },
        { b: "h", t: "Une science plus ancienne que Dauzat ne le dit" },
        {
          b: "histoire",
          titre: "Décrire les sons avant le XIXe siècle",
          t: [
            "Ce que Dauzat appelle la jeunesse de la phonétique vise la phonétique **scientifique moderne**, qui s'appuie sur la physiologie et sur l'acoustique : Ernst Brücke (1856), Hermann von Helmholtz (*Die Lehre von den Tonempfindungen*, 1863), Alexander Melville Bell (*Visible Speech*, 1867), Eduard Sievers (1876), Henry Sweet. La description des sons, elle, est bien plus ancienne.",
            "Les grammairiens de l'Inde, dont Pāṇini (vers le Ve ou le IVe siècle avant notre ère), et les traités de prononciation des textes sacrés (*śikṣā*, *prātiśākhya*) décrivent chaque son par son **lieu d'articulation** ; l'ordre de l'alphabet sanskrit en garde la trace : gutturales, palatales, cérébrales, dentales, labiales. Chez les Arabes, al-Khalīl ibn Aḥmad (VIIIe siècle) range les consonnes de la gorge aux lèvres, et Sībawayh (mort à la fin du VIIIe siècle) décrit dans son *Kitāb* les points d'articulation (*makhārij*) et les qualités des sons (*ṣifāt*, par exemple la sonorité et la tension). La science de la récitation du Coran, le **tajwīd**, a fait de cette description une discipline pratique, avec l'allongement (*madd*) et les fusions entre sons voisins (*idghām*). Ibn Sīnā (980-1037) a même consacré un petit traité aux causes de la production des lettres, c'est-à-dire des sons.",
          ],
        },
        {
          b: "rem",
          titre: "Ce qui manquait avant le XIXe siècle",
          t: "Ces descriptions reposaient sur l'oreille et sur la sensation de l'articulation, sans instruments. On savait dire où la langue touche le palais ; on ne savait pas mesurer ni la durée exacte, ni l'intensité, ni la forme des vibrations. Dauzat a raison de dater de la fin du XIXe siècle le moment où ces mesures deviennent possibles (voir la section « Phonétique expérimentale »).",
        },
        { b: "h", t: "De l'air au son : la chaîne de production" },
        {
          b: "cartes",
          items: [
            { titre: "1. La source : le poumon", t: "Le poumon chasse un souffle d'air. Sans lui, pas de parole (même la voix chuchotée en a besoin)." },
            { titre: "2. La vibration : le larynx", t: "Les cordes vocales, deux replis musculaires du larynx, peuvent vibrer quand l'air passe ; elles produisent alors un son de base, la **voix**. Écartées, elles laissent passer l'air sans vibrer." },
            { titre: "3. La résonance et l'articulation : la bouche", t: "La bouche, le nez et la gorge modifient ce son : écartement des dents et des lèvres, position de la langue, voile du palais abaissé ou relevé. Ils renforcent certains harmoniques et créent des obstacles au passage de l'air." },
          ],
        },
        {
          b: "def",
          titre: "modèle source-filtre",
          t: [
            "La phonétique acoustique moderne résume cette chaîne dans le **modèle source-filtre**, formulé de façon complète par Gunnar Fant (*Acoustic Theory of Speech Production*, 1960) : une **source** (la vibration des cordes vocales, ou le bruit d'un air turbulent) produit un signal riche en harmoniques, et un **filtre** (le conduit vocal, dont la forme change à chaque instant) renforce certaines zones de fréquences, appelées **formants**.",
            "C'est la formulation exacte de ce que Dauzat, après Helmholtz, dit en termes plus anciens : le larynx fournit un son fondamental, la bouche, comme résonateur, renforce tel ou tel harmonique.",
          ],
        },
        { b: "h", t: "Quatre qualités d'un son" },
        {
          b: "cartes",
          items: [
            { titre: "Durée", t: "Le temps pendant lequel le son se maintient. Elle sépare, dans bien des langues, des voyelles brèves et longues." },
            { titre: "Hauteur", t: "Elle correspond à la **fréquence** de vibration des cordes vocales (nombre de vibrations par seconde). Plus elle est élevée, plus le son est aigu." },
            { titre: "Intensité", t: "Elle correspond à l'**amplitude** de la vibration : plus elle est grande, plus le son est fort." },
            { titre: "Timbre", t: "Ce qui distingue un [a] d'un [i] chanté sur la même note : la **répartition de l'énergie entre les harmoniques**. C'est la qualité qui fait le caractère d'un son de parole." },
          ],
        },
        {
          b: "piege",
          titre: "Ne confonds pas hauteur et intensité",
          t: "Dans le langage courant, « parler plus haut » veut dire parler plus fort. En phonétique, la hauteur (fréquence) et l'intensité (amplitude) sont deux grandeurs indépendantes : on peut chuchoter une note aiguë, ou crier une note grave. Quand on parle de l'accent d'une langue, il faut toujours préciser de laquelle des deux il s'agit.",
        },
        { b: "h", t: "L'oreille aussi parle" },
        {
          b: "p",
          t: "Une parole n'existe pas sans être entendue. Dauzat rappelle que l'oreille influe sur certaines évolutions, et que l'état mental du locuteur (la nervosité, le bredouillement, le bégaiement) agit sur la prononciation. Il ajoute que les images auditives, transmises d'une génération à l'autre, sont imparfaites.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le locuteur", t: "Ses organes, son habitude articulatoire, sa fatigue ou son émotion font varier ce qu'il produit." },
            { titre: "L'auditeur", t: "Il doit retrouver, dans un signal variable, les mots qu'il connaît. Quand deux sons sont proches, il peut les confondre : certains changements naissent là." },
            { titre: "L'enfant", t: "Il apprend à partir de ce qu'il entend. Un son faible, mal entendu, est mal appris : il tombera chez lui alors qu'il se maintenait chez ses parents." },
          ],
        },
        {
          b: "rem",
          titre: "L'auditeur comme source du changement",
          t: "John Ohala (1981) a donné à cette idée sa forme moderne : beaucoup de changements phonétiques viennent d'une **mauvaise interprétation** du signal par l'auditeur, qui rétablit une forme que le locuteur n'a pas visée. On y revient dans la section « Lois phonétiques », à propos de la dissimilation.",
        },
        {
          b: "p",
          t: "La prononciation, enfin, s'acquiert lentement dans l'enfance, puis devient inconsciente et machinale. L'adulte a presque toujours du mal à la changer, d'où l'**accent étranger** de celui qui apprend une langue tard. Les travaux modernes parlent d'une *période sensible* pour l'acquisition des sons (hypothèse de Lenneberg, 1967, discutée aujourd'hui dans ses détails), mais ils confirment le fait que Dauzat relève.",
        },
        { b: "h", t: "Le son détermine-t-il le sens ?" },
        {
          b: "p",
          t: "Dauzat avance que la forme influe sur le fond, le son sur le sens, et que « notre pensée est l'esclave du larynx, de la langue et de l'oreille ». La phrase est volontairement forte. Retiens ce qu'elle a de juste : les contraintes de la parole orientent l'histoire des sens, par les confusions entre mots proches et par les rapprochements entre mots qui se ressemblent (voir le chapitre « Le mot, l'idée et le changement de sens (linguistique) »).",
        },
        {
          b: "rem",
          titre: "Ce qu'il faut nuancer",
          t: "Le lien entre un son et ce qu'il signifie reste **arbitraire** au sens de Saussure (voir le chapitre « Le langage et le signe ») : rien dans le son [sœʁ] ne désigne la sœur. On a pourtant montré de faibles biais d'association entre sons et formes ou sensations (Wolfgang Köhler, 1929, avec les mots *takete* et *maluma* ; Ramachandran et Hubbard, 2001, avec *bouba* et *kiki*). Ces biais n'expliquent pas le vocabulaire ; ils montrent que le son n'est pas totalement indifférent. Les mots qui imitent des bruits (onomatopées) relèvent du chapitre « Analogie, formation des mots et emprunts (linguistique) ».",
        },
        { b: "h", t: "Le nombre des sons est-il borné ?" },
        {
          b: "p",
          t: "Dauzat observe que les types de sons varient peu d'un peuple à l'autre. Il rapporte qu'une analyse du malgache, faite au Collège de France, y a retrouvé tous les sons du français et des patois gallo-romans, sauf un groupe de sons comme le *tr* anglais. Il en conclut que l'organisme vocal humain est peu différencié et que l'anatomie limite l'inventaire des sons.",
        },
        {
          b: "rem",
          titre: "Un inventaire borné, mais très variable",
          t: "L'anatomie borne bien le possible : toutes les langues ont des consonnes et des voyelles, et certains sons comme [a], [i], [u], [m], [p] sont presque partout. Mais les inventaires diffèrent beaucoup : le rotokas, en Papouasie-Nouvelle-Guinée, n'a qu'une douzaine de phonèmes, tandis que des langues du sud de l'Afrique, avec leurs consonnes à clic, en ont plus d'une centaine. Le malgache ne prouve rien de général : c'est une langue austronésienne dont les sons se trouvent être proches de ceux du français.",
        },
        { b: "h", t: "Sons, morphèmes, mots" },
        {
          b: "def",
          titre: "les trois éléments d'une langue (Meillet)",
          t: [
            "Dauzat rapporte la formule d'Antoine Meillet : une langue comprend des **sons**, des **morphèmes** et des **mots**. Les morphèmes sont des éléments variables, souvent agglutinés à la finale (flexions des noms et des verbes, préfixes, suffixes) ; ils n'existent pas isolément dans la parole et ne sont isolés que par l'analyse.",
            "Ce chapitre traite des sons. Pour le morphème comme unité de sens, voir le chapitre « Vocabulaire sémantique et sémiotique » ; pour les préfixes, suffixes et composés, le chapitre « Analogie, formation des mots et emprunts (linguistique) ».",
          ],
        },
        {
          b: "retenir",
          t: [
            "Un son se produit en trois étages : souffle (poumon), vibration (larynx), résonance et articulation (bouche) ; le modèle source-filtre en est la version moderne.",
            "Quatre qualités : durée, hauteur (fréquence), intensité (amplitude), timbre (harmoniques).",
            "L'auditeur et l'enfant participent aux changements : le son faible, mal entendu, tombe.",
            "Dauzat a raison de dater de la fin du XIXe siècle la phonétique scientifique, mais des descriptions précises existent depuis l'Inde ancienne et les grammairiens arabes.",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 2
    {
      id: "voyelles-consonnes",
      titre: "Voyelles et consonnes",
      blocs: [
        {
          b: "def",
          titre: "voyelle et consonne",
          t: [
            "Une **voyelle** est un son où l'air sort librement par la bouche (ou par la bouche et le nez), sans obstacle ; ce qui la distingue d'une autre voyelle, c'est son **timbre**, produit par la forme du résonateur. C'est le son par excellence, pour Dauzat, et le centre de la syllabe.",
            "Une **consonne** est un son où le passage de l'air est barré ou resserré quelque part : c'est un **bruit**, plus qu'un son. Le mot dit bien la chose (en latin, *consonans* signifie « qui sonne avec ») : les consonnes s'appuient sur les voyelles. Leur durée est difficile à apprécier, et la plupart n'ont pas de hauteur propre.",
          ],
        },
        {
          b: "p",
          t: "Dauzat note que le timbre est le critère principal pour classer les sons. Les notations qui suivent reprennent son classement en le complétant par les termes et les symboles actuels de l'alphabet phonétique international (voir la section « Observer et noter les sons »).",
        },
        { b: "h", t: "Classer les voyelles" },
        {
          b: "p",
          t: "On décrit une voyelle par quatre traits : le **degré d'ouverture** de la bouche (fermée, mi-fermée, mi-ouverte, ouverte), la **position de la langue** (avant ou arrière), la **forme des lèvres** (arrondies ou non), et le passage ou non de l'air par le **nez** (voyelles nasales). Dauzat parle d'une « échelle » : à l'avant a, é, i ; à l'arrière, labiale, o, ou ; entre les deux, *eu* et *u*, qui sont des voyelles d'avant arrondies.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Antérieures non arrondies", t: "[i] *si*, [e] *thé*, [ɛ] *bête*, [a] *patte*. La langue est avancée, les lèvres étirées ou neutres." },
            { titre: "Antérieures arrondies", t: "[y] *tu*, [ø] *peu*, [œ] *peur*. La langue est avancée comme pour [i] ou [e], mais les lèvres sont arrondies : c'est le fameux *u* français que les Anglo-Saxons ont tant de mal à prononcer." },
            { titre: "Postérieures", t: "[u] *ou*, [o] *eau*, [ɔ] *mort* (arrondies), [ɑ] *pâte* (non arrondie, en recul dans le français actuel). La langue recule vers la gorge." },
            { titre: "Nasales", t: "[ɛ̃] *fin*, [ɑ̃] *blanc*, [ɔ̃] *bon*, [œ̃] *brun* (aujourd'hui souvent confondue avec [ɛ̃]). Le voile du palais s'abaisse, l'air passe aussi par le nez." },
          ],
        },
        {
          b: "rem",
          titre: "Et le *e* muet ?",
          t: "Le [ə] de *le* ou de *petit* est une voyelle neutre, mi-arrondie, qui tombe souvent dans la parole rapide : c'est la voyelle faible par excellence, celle que l'accent de groupe laisse sans appui (voir la section « Accent et intonation »).",
        },
        { b: "h", t: "Diphtongue, hiatus, semi-consonne" },
        {
          b: "def",
          titre: "diphtongue",
          t: [
            "Une **diphtongue** est un ensemble de deux voyelles prononcées dans la même syllabe, dont l'une est plus marquée que l'autre ; l'anglais *house* ou l'allemand *Haus* en sont des exemples. Quand les deux voyelles sont dans des syllabes différentes, on parle d'**hiatus** (français *p-ays*, *ha-ïr*).",
            "Une **semi-consonne** (ou semi-voyelle) est un son intermédiaire, une voyelle brève qui sert d'appui à une autre : [j] dans *pied*, [w] dans *oui*, [ɥ] dans *huit*.",
          ],
        },
        {
          b: "rem",
          titre: "Des limites floues",
          t: "Dauzat souligne que ces trois catégories glissent l'une dans l'autre, et que la valeur d'une suite de voyelles dépend de la **vitesse de prononciation**. Le mot *lion* se dit en une syllabe ([ljɔ̃]) dans la conversation, et en deux dans un vers qui compte la diérèse (*li-on*). Cette souplesse est ce qui permet à un son de passer peu à peu d'une catégorie à l'autre, thème de la section « Lois phonétiques ».",
        },
        { b: "h", t: "Classer les consonnes" },
        {
          b: "p",
          t: "Pour une consonne, on demande trois choses : **où** l'air est barré (le lieu d'articulation), **comment** (le mode), et si les cordes vocales **vibrent** (le voisement). Dauzat distingue les consonnes *plosives* (le souffle est arrêté puis lâché, comme p ou k) des consonnes *continues* (il passe en continu, comme f ou s) ; la terminologie courante dit aujourd'hui **occlusives** et **constrictives** (fricatives).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Lieux d'articulation", t: "Bilabiales [p b m] (les deux lèvres), labio-dentales [f v] (lèvre et dents), dentales ou alvéolaires [t d n s z l], post-alvéolaires [ʃ ʒ] (*chat*, *jour*), palatales [ɲ j] (*agneau*, *pied*), vélaires [k g], uvulaire [ʁ] (le *r* français)." },
            { titre: "Modes d'articulation", t: "Occlusives [p b t d k g], fricatives [f v s z ʃ ʒ ʁ], nasales [m n ɲ] (l'air passe par le nez), liquide latérale [l], semi-consonnes [j w ɥ]." },
            { titre: "Voisement", t: "Sourdes [p t k f s ʃ], sonores [b d g v z ʒ] : les secondes font vibrer les cordes vocales, pas les premières. Les paires *p-b*, *f-v*, *t-d*, *s-z* ne diffèrent que par là." },
          ],
        },
        {
          b: "def",
          titre: "consonne mouillée",
          t: "Une consonne **mouillée** (ou palatalisée) est prononcée avec la langue relevée vers le palais, comme dans *agneau* [ɲ] ou, jadis, dans *fille* [ʎ]. Le [ʎ] a disparu de la prononciation courante et s'est confondu avec [j] ; Dauzat en fait un exemple de changement par incapacité des nouvelles générations à prononcer l'ancien son (voir la section « Lois phonétiques »).",
        },
        {
          b: "rem",
          titre: "Voisement et hauteur",
          t: "Dauzat remarque que seules les consonnes sonores ont une hauteur : celles qu'accompagne la vibration des cordes vocales. Une sourde comme [s] est un pur bruit, sans note. La phonétique expérimentale a confirmé ce fait (voir la section « Phonétique expérimentale »).",
        },
        {
          b: "retenir",
          t: [
            "Voyelle : l'air passe librement, le timbre dépend du résonateur ; consonne : l'air est barré ou resserré, c'est un bruit qui s'appuie sur une voyelle.",
            "Voyelles : ouverture, avant ou arrière, arrondissement, nasalité.",
            "Consonnes : lieu, mode, voisement.",
            "La frontière entre voyelle, semi-consonne et consonne n'est pas tranchée, et la vitesse de parole la déplace.",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 3
    {
      id: "accent",
      titre: "Accent et intonation",
      blocs: [
        {
          b: "p",
          t: "Dans un mot ou une phrase, toutes les syllabes ne sont pas égales. Le mot **accent** recouvre trois choses distinctes, qu'il faut séparer : l'accent d'intensité, l'accent de hauteur, la quantité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Accent d'intensité", t: "Une syllabe est dite plus fort que les autres : c'est la **tonique** ; les autres sont **atones**. Dauzat distingue encore des accents secondaires. L'anglais *photograph* l'illustre." },
            { titre: "Accent de hauteur", t: "Une syllabe est dite plus haut. Le grec ancien notait trois accents (aigu, grave, circonflexe) ; le japonais et le suédois ont un accent de hauteur ; le mandarin a des **tons** qui distinguent des mots (*mā* « mère », *má* « chanvre », *mǎ* « cheval », *mà* « gronder »)." },
            { titre: "Quantité", t: "La durée distingue des voyelles brèves et longues. Le latin classique opposait *ă* et *ā*, et l'arabe classique oppose de la même façon *kataba* et *kātaba*." },
          ],
        },
        {
          b: "def",
          titre: "accent de groupe et clitiques",
          t: [
            "Dauzat classe les langues selon la force de l'accent d'intensité : maximum en italien (*pópolo*), minimum en français. Un fait important : l'accent ne porte pas sur un mot isolé mais sur un **groupe** de mots. Les mots faibles, comme les pronoms et les articles, s'appuient sur le mot qui les suit (**proclitiques** : *il vient*) ou qui les précède (**enclitiques** : *vient-il*), et ne forment avec lui qu'une unité de prononciation.",
            "Le français a ainsi, selon la description moderne, un accent fixe sur la dernière syllabe prononcée de chaque groupe rythmique, et pas d'accent lexical qui distinguerait deux mots. Les voyelles atones s'y affaiblissent : le *e* d'*arbre* devient muet, c'est une voyelle réduite.",
          ],
        },
        { b: "h", t: "Hauteur, durée, intonation" },
        {
          b: "p",
          t: "Dauzat estime que les langues anciennes étaient plus « musicales » que les langues modernes, parce qu'elles avaient des accents de hauteur. Il note aussi que l'opposition antique entre longues et brèves est trop grossière : la durée dépend de bien d'autres facteurs. Sa remarque la plus fine concerne l'**intonation** : le Parisien trouve que le Méridional « chante », mais chacun chante, différemment. Ce qu'on appelle l'accent de quelqu'un est un trait de *l'autre*, vu de chez soi.",
        },
        {
          b: "piege",
          titre: "« Je n'ai pas d'accent »",
          t: "L'impression d'avoir une prononciation neutre est la règle pour tout locuteur : c'est la sienne qui sert de référence. Les contrastes d'intonation sont réels (une même phrase *Il vient ?* monte, *Il vient.* descend), mais l'impression de « chanter » ou de « parler plat » est relative à celui qui écoute. De plus, il n'est pas prouvé que les langues anciennes aient été plus musicales que les nôtres : toute langue a une intonation.",
        },
        { b: "h", t: "Du latin aux langues romanes" },
        {
          b: "histoire",
          titre: "De la hauteur à l'intensité, de la quantité au timbre",
          t: [
            "Dans le latin parlé, deux déplacements ont lieu. Le plus ancien accent de hauteur, selon les descriptions des grammairiens, cède la place à un **accent d'intensité**. Et la **quantité** des voyelles, brève ou longue, cesse d'être pertinente : les différences de durée se changent en différences de **timbre**. Les brèves *ĕ* et *ŏ* deviennent des voyelles ouvertes ([ɛ], [ɔ]) ; les longues *ē* et *ō*, ainsi que les brèves *ĭ* et *ŭ*, des voyelles fermées ([e], [o]).",
            "Le grec connaît un mouvement analogue : le timbre y remplace peu à peu la quantité. Ces déplacements expliquent bien des différences entre le latin et ses descendants : *pĕdem* donne *pied*, *mĕl* donne *miel* (avec diphtongaison), et *pĭra* ou *tēla* donnent *poire* et *toile*.",
          ],
        },
        { b: "h", t: "Le poids de l'accent" },
        {
          b: "p",
          t: "L'accent donne son **unité** au mot : c'est autour de la syllabe accentuée que le mot se construit. Aussi se conserve-t-il en principe, et c'est l'une des régularités les plus utiles à l'étymologiste. En passant du latin au français, l'accent reste sur la même syllabe, et les voyelles qui le suivent tombent : *pópulum* donne *peuple*, *tábula* donne *table*, *cantáre* donne *chanter*. D'où le fait que le français accentue la dernière syllabe prononcée.",
        },
        {
          b: "ex",
          titre: "Quand l'accent glisse : *filleul*",
          t: "L'accent n'est pas un dogme intangible : il peut se déplacer. Le latin *fīliolus* a un *i* en hiatus devant *o*. Ce *i* devient une semi-consonne [j] ; l'accent passe alors à la voyelle suivante, et la forme évolue vers *filleul*. Dauzat cite ce cas pour montrer que l'accent est stable en règle générale, mais pas sans exception.",
        },
        {
          b: "retenir",
          t: [
            "Trois accents : intensité, hauteur, quantité ; ne les confonds pas.",
            "L'accent d'intensité porte sur un groupe de mots (proclitiques, enclitiques), faiblement en français.",
            "Du latin au roman : la hauteur cède à l'intensité, la quantité au timbre.",
            "L'accent unifie le mot et se conserve, mais il peut glisser.",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 4
    {
      id: "lois",
      titre: "Lois phonétiques",
      blocs: [
        {
          b: "p",
          t: "Dauzat tient les changements phonétiques pour les plus importants de tous : les autres leur sont subordonnés. Le principe de **constance** des lois phonétiques (dans les mêmes conditions, un même son évolue de la même façon dans tous les mots), ses trois cas d'exception apparente et l'exemple de *cheval* et de *chevaux* sont exposés dans le chapitre « Linguistique : naissance et courants (Dauzat) ». On ne les reprend pas. Cette section en précise la forme, les causes, les types et les limites.",
        },
        {
          b: "def",
          titre: "énoncé d'une loi phonétique",
          t: "Une loi phonétique s'énonce toujours avec quatre coordonnées : un **son** (ou une classe de sons), un **contexte** (les sons voisins, la place de l'accent), un **parler** et une **époque**. Exemple : dans le gallo-roman du nord, vers le Ve ou le VIe siècle, un [k] latin devant [a] devient une consonne chuintante ; d'où *cantare* → *chanter*, *carrum* → *char*, *caput* → *chef*. Cette loi ne vaut ni pour le latin d'Italie (*cantare* reste *cantare*), ni pour les mots entrés après elle.",
        },
        { b: "h", t: "Pourquoi les sons changent : cause lointaine, cause immédiate" },
        {
          b: "cartes",
          items: [
            { titre: "Cause lointaine (causa remota)", t: "Pourquoi tel parler a-t-il changé dans tel sens plutôt qu'un autre ? Dauzat constate que la question reste controversée : certains invoquent l'anatomie, d'autres l'ethnie, d'autres la société." },
            { titre: "Cause immédiate", t: "Selon lui, elle est certaine et **physiologique** : les sons s'adaptent de plus en plus aux habitudes des organes, qui changent d'une génération à l'autre, et les sons voisins agissent l'un sur l'autre." },
          ],
        },
        {
          b: "piege",
          titre: "Aucune explication « raciale » ou « héréditaire »",
          t: "Le mot « ethnique » cache ici une erreur que la linguistique a abandonnée. Un enfant, quelle que soit son ascendance, acquiert la prononciation de l'entourage où il grandit : des enfants adoptés très jeunes dans une autre communauté parlent comme elle, sans trace de la langue de leurs parents biologiques. Les langues ne se transmettent pas par le sang, et les sons d'une langue ne dépendent d'aucune « race ». Une hypothèse récente, selon laquelle l'alimentation et la forme de la mâchoire auraient favorisé l'apparition de certains sons comme [f] et [v] (Blasi et ses collègues, 2019), est discutée ; même si elle se confirmait, elle ne relèverait ni de l'hérédité propre à un peuple ni d'une hiérarchie entre langues. Ce que la recherche a retenu de la « cause lointaine » est ailleurs : dans l'acquisition de la langue par chaque génération, dans la variation entre locuteurs et dans les rapports sociaux (William Labov et ses successeurs).",
        },
        {
          b: "rem",
          titre: "Le problème de l'« actuation »",
          t: "Pourquoi tel changement a-t-il lieu à telle époque, dans tel parler, et pas cent ans plus tôt ou ailleurs ? Weinreich, Labov et Herzog (1968) ont appelé cette question le problème de l'*actuation*. Elle n'est pas entièrement résolue : on sait décrire comment un changement se propage, plus difficilement ce qui le déclenche.",
        },
        { b: "h", t: "La « loi du moindre effort » en question" },
        {
          b: "p",
          t: "On explique souvent les changements de sons par une **loi du moindre effort** : les locuteurs économiseraient leur peine. Dauzat montre que la formule est ambiguë et, prise à la lettre, fausse.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si les changements phonétiques obéissaient au moindre effort musculaire, les sons deviendraient toujours plus faciles à articuler. (prémisse 1)",
            "Or le passage de *ca* à *tcha* (latin *cantare*, français *chanter*) demande un mouvement plus complexe que le *ca* d'origine. (prémisse 2)",
            "Donc la loi du moindre effort, prise comme économie de travail musculaire, ne rend pas compte de ce changement. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Ce qui compte, dit Dauzat, c'est l'**adaptation** des sons aux dispositions des organes. Le mot « effort » désigne en effet deux choses : le travail musculaire, et la conformité à une habitude. La formule glisse de l'un à l'autre : c'est une **équivoque** (voir le chapitre « Les sophismes : les reconnaître, y répondre » de la logique « Argumentation formelle », fiche « équivoque », et, pour la notion de mot à plusieurs sens, le chapitre « Concept et jugement » de la logique « La logique arabe classique (manṭiq) »).",
        },
        {
          b: "rem",
          titre: "Ce que la linguistique a gardé de l'idée",
          t: "Le principe d'un moindre effort a été repris sous des formes plus précises. George Zipf (*Human Behavior and the Principle of Least Effort*, 1949) l'applique à la longueur des mots : les plus fréquents sont les plus courts. André Martinet (*Économie des changements phonétiques*, 1955) y oppose l'exigence inverse, celle de se faire comprendre : un changement doit équilibrer l'économie articulatoire et le besoin de garder les mots distincts. Björn Lindblom (1990) a décrit ce compromis par une alternance entre parler « hyper » (net) et « hypo » (relâché), selon que l'auditeur a besoin de clarté.",
        },
        {
          b: "ex",
          titre: "Les mots usés par la fréquence",
          t: "Dauzat remarque que les termes d'appel et les formules de politesse évoluent anormalement vite, car on les dit sans cesse : *monsieur* devient *m'sieu* ; le latin *seniorem* aboutit à *sire* et *sieur* ; l'espagnol *vuestra merced* donne *usted* ; l'ancien haut-allemand *hiu tagu* (« en ce jour ») donne *hiutu*, puis l'allemand *heute*. Joan Bybee (2001) a mis cette régularité au centre de sa théorie : plus un mot est fréquent, plus vite il se réduit.",
        },
        { b: "h", t: "Une part psychique : sons faibles et incapacité de répéter" },
        {
          b: "p",
          t: "À la cause physiologique, Dauzat ajoute une part **psychique**. D'abord l'incapacité des nouvelles générations à prononcer l'ancien son : le [ʎ] de *fille* est devenu [j] au XIXe siècle parce que les enfants ne savaient plus faire le mouvement. Ensuite les erreurs de transmission : un son faible, entendu imparfaitement par l'enfant, **tombe**. Cette chute n'est pas brutale : elle est préparée par un affaiblissement progressif, que l'écriture cache en laissant croire à une disparition d'un seul coup.",
        },
        {
          b: "rem",
          titre: "Une cause, deux modèles",
          t: "L'explication par l'habitude articulatoire (côté du locuteur) et l'explication par l'erreur de transmission (côté de l'auditeur et de l'enfant) se complètent. Ohala insiste sur la seconde : les auditeurs corrigent le signal de façon trompeuse. Les travaux de Labov ajoutent une troisième cause, **sociale** : un changement se diffuse parce que les locuteurs imitent ceux qu'ils admirent, ou veulent se démarquer.",
        },
        { b: "h", t: "Les grandes tendances" },
        {
          b: "p",
          t: "Dauzat dresse une liste de tendances générales, qu'il tient pour communes à toutes les langues indo-européennes. En voici six, avec un exemple chacune.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les voyelles toniques se diphtonguent", t: "*flōrem* donne *fleur* ; *tēla* donne *toile*. La voyelle accentuée s'allonge, puis se segmente, et les deux moitiés se différencient." },
            { titre: "Les voyelles atones s'assourdissent ou tombent", t: "*tábula* donne *table* ; *pópulum* donne *peuple*. Les voyelles sans accent s'affaiblissent, se contractent ou disparaissent." },
            { titre: "Vocalisation des consonnes finales ou devant consonne", t: "Un *l* qui précède une consonne devient *u* : *altre* donne *autre*. Ce *l* est devenu une voyelle." },
            { titre: "Assimilation des groupes de consonnes", t: "Dans le groupe, une consonne s'aligne sur l'autre : *nóctem* donne l'italien *notte* ; *óctō* donne *otto*." },
            { titre: "Sonorisation des sourdes entre voyelles", t: "*vita* donne *vida*, puis *vie* ; *sapa* donne *saba*. Entre deux voyelles, le son prend la vibration des voisins." },
            { titre: "Passage des occlusives aux continues, chute des sonores finales", t: "*saba* donne *sève* ; *ripa* donne *rive* ; *finita* devient *finide*, puis *finie*, le *d* final étant tombé." },
          ],
        },
        {
          b: "rem",
          titre: "Des tendances, non des lois universelles",
          t: "Ces six tendances ont l'avantage d'être **orientées** : le sens du changement dépend de la situation (une sourde entre voyelles tend à devenir sonore, une sonore finale tend à devenir sourde). Mais elles ne sont pas universelles, et elles ne sont pas liées à une famille de langues : on les retrouve partout. La typologie des changements sonores (travaux de Ohala, de Juliette Blevins) les range comme des **tendances naturelles**, fondées sur l'articulation et la perception, et non comme des lois d'airain. Surtout, elles ne disent jamais qu'un changement *doit* avoir lieu : toute langue ne diphtongue pas ses voyelles, ni ne sonorise ses sourdes.",
        },
        { b: "h", t: "L'action réciproque des sons voisins" },
        {
          b: "p",
          t: "Dauzat range sous ce titre les changements qui viennent de ce que les sons d'un mot s'influencent l'un l'autre. La parole est un mouvement continu des organes : chaque son est modifié par ceux qui l'entourent, c'est la **coarticulation**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Palatalisation (mouillure)", t: "Une voyelle d'avant ou un [j] attire la consonne voisine vers le palais. *lectus* (avec un *c* devant *t*) devient *lit* en passant par un *i* intermédiaire ; *noctem* donne *nuit*." },
            { titre: "Umlaut germanique", t: "Une voyelle de la syllabe finale (un *i* ou un *j*) change la voyelle de la syllabe accentuée. L'allemand *Gast* a le pluriel *Gäste*, l'anglais *foot* a *feet*." },
            { titre: "Assimilation", t: "Un son devient semblable à un voisin (voir ci-dessous)." },
            { titre: "Dissimilation", t: "Un son devient différent d'un voisin pareil à lui (voir ci-dessous)." },
          ],
        },
        {
          b: "def",
          titre: "assimilation",
          t: [
            "L'**assimilation** rend un son plus semblable à un son voisin. Elle est **régressive** quand le deuxième agit sur le premier, **progressive** dans le sens inverse, immédiate quand les deux sons se touchent, **à distance** sinon. Exemples : le latin *adpellare* donne *appeler* ; *impossibilis*, avec un *n* labial (*impossible*), a le *n* de *in-* changé en *m* sous l'influence du *p* ; *cercher* devient *chercher* (le *c* initial s'aligne sur le *ch* de la syllabe suivante) ; *médecin*, prononcé [metsɛ̃], a son *d* devenu sourd devant le *s*.",
          ],
        },
        {
          b: "def",
          titre: "dissimilation",
          t: [
            "La **dissimilation** est l'inverse : de deux sons identiques, ou proches, l'un se change en un autre. Dauzat cite *orphelin*, venu du latin tardif *orphanus* par une forme reconstruite *orphaninus* puis *orphalinus* (le premier *n* devenu *l*), et la prononciation populaire *colidor* pour *corridor* (premier *r* changé en *l*). Un cas célèbre de la linguistique indo-européenne est la **loi de Grassmann** (1863) : en grec, deux consonnes aspirées dans deux syllabes proches se dissimilent. Le mot *thrix* « cheveu » a le génitif *trikhós*, et le redoublement du verbe *tithēmi* « je pose » est *ti-*, non *thi-*.",
          ],
        },
        {
          b: "def",
          titre: "métathèse",
          t: "La **métathèse** est l'échange de place de deux sons dans un mot : le latin *vervecem* donne *berbis*, puis *brebis* ; *formaticum* donne *fromage* ; l'anglais *bird* vient d'un ancien *brid*. Dauzat y rattache l'**articulation anticipée** : un son est prononcé trop tôt, ce qui explique selon lui le *r* de *trésor* (latin *thesaurum*).",
        },
        { b: "h", t: "Continuité, ou sauts ?" },
        {
          b: "thm",
          nom: "Principe de continuité phonétique",
          t: [
            "Selon Dauzat, le passage d'un son à un autre se fait toujours par des **intermédiaires déterminés** : les voyelles par les degrés de l'échelle (a, puis è ouvert, puis é fermé, puis i), les consonnes à l'intérieur d'une même famille (p-b, t-d, s-z), puis par un changement de famille entre deux sourdes ou deux sonores. Les consonnes passent à des voyelles par les semi-consonnes.",
            "C'est le vieil adage *natura non facit saltum* (« la nature ne fait pas de sauts », formule que Leibniz a rendue célèbre), appliqué aux sons.",
          ],
        },
        {
          b: "ex",
          titre: "De *sapa* à *sève*",
          t: "Le [p] latin de *sapa* (le jus de raisin cuit) devient [v] en passant par [b] : *sapa*, *saba*, puis *sève*. À chaque étape, un seul trait change : d'abord le voisement (sourde → sonore), puis le mode (occlusive → fricative). De même, le *l* de *altre*, devenu semi-voyelle, puis voyelle, donne *autre* : la consonne passe à la voyelle par une semi-consonne.",
        },
        {
          b: "p",
          t: "Cette continuité vaut pour les évolutions que Dauzat appelle **régulières** : lentes, générales, dues à l'adaptation des organes. Il lui oppose une autre classe, des **accidents**, qui n'obéissent pas à la continuité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Changements réguliers", t: "Continus, généraux, lents. Chaque étape est un petit déplacement. Ils suivent des lois." },
            { titre: "Accidents (changements sporadiques)", t: "Discontinus : on saute d'un son à un autre sans étape intermédiaire. Isolés, ils frappent un mot et pas les autres, et ne suivent pas de loi connue. Exemples : dissimilation, métathèse, ainsi que *venenum* devenu l'italien *veleno* et le provençal *veren*." },
          ],
        },
        {
          b: "p",
          t: "Dauzat rapproche ces accidents du **lapsus** : un échange brusque entre sons, sans accommodation graduelle des organes. Il ajoute que, pour la dissimilation, on ne sait même pas si des lois existent.",
        },
        {
          b: "rem",
          titre: "Ce que la science en a fait",
          t: "John Ohala explique la dissimilation par une **hypercorrection de l'auditeur** : un auditeur, entendant un son riche en traits, croit y percevoir un effet de contexte et le « retire ». Quand deux *r* se suivent, il prête à l'un d'eux la couleur de l'autre et l'ôte. La dissimilation est ainsi discontinue du côté de la perception (on passe d'un son à un autre d'un coup), tout en étant graduelle du côté de la propagation dans la communauté. La **continuité** reste donc vraie pour la production articulatoire, mais pas pour l'interprétation de l'auditeur. Plus largement, les travaux de Weinreich, Labov et Herzog (1968) ont montré qu'il n'y a pas de changement sans **variation** : toute prononciation « fixée » cache des variantes, dont l'une finit par l'emporter.",
        },
        { b: "h", t: "La variation selon la position" },
        {
          b: "p",
          t: "Dauzat note que les sons varient selon leur position : initiale ou finale, tonique ou atone. L'analyse minutieuse de ces variations, dit-il, permet de pressentir les évolutions futures, qui sont en germe dans toute langue. Il cite la tendance des consonnes sonores finales à s'assourdir. L'allemand en donne l'exemple le plus net : *Tag* « jour » se prononce [taːk], bien que le *g* soit sonore dans le pluriel *Tage* [taːgə].",
        },
        { b: "h", t: "De la phonétique à la grammaire : la flexion interne" },
        {
          b: "p",
          t: "Un changement de son peut devenir un fait de grammaire. Dauzat appelle **flexion interne** celle qui porte sur le radical du mot, et non sur sa terminaison : les pluriels allemands à voyelle infléchie, ceux de l'anglais *foot/feet*, *mouse/mice*, et les « pluriels internes » de certains parlers romans que Camille Chabaneau a décrits en Limousin, où une voyelle tonique se modifie sous l'action de la voyelle finale (Dauzat cite *vatcho* au singulier et *votcha* au pluriel).",
        },
        {
          b: "ex",
          titre: "Comment un pluriel naît d'une assimilation",
          t: "Dans l'ancien germanique, le pluriel de *Gast* portait une terminaison en *-i*. Ce *i* d'arrière-plan faisait avancer la voyelle de la syllabe précédente ([a] devenant [ɛ]) : c'est l'umlaut. Plus tard, la terminaison s'est affaiblie et a disparu, mais la voyelle changée est restée. Elle est devenue la marque du pluriel (*Gäste*), puis s'est étendue à d'autres mots par analogie. Le fait phonétique (assimilation) a créé une flexion grammaticale.",
        },
        {
          b: "rem",
          titre: "Deux phénomènes à ne pas mêler",
          t: "Dauzat range parmi les flexions internes les verbes « forts » allemands (*singen, sang, gesungen*). Ce sont deux choses distinctes. L'alternance des verbes forts (**apophonie**, en allemand *Ablaut*) est un héritage de l'indo-européen, sans cause phonétique de voisinage ; l'**umlaut**, lui, vient d'une assimilation à la voyelle suivante, et date du haut Moyen Âge. La première est une alternance morphologique très ancienne, la seconde est un changement phonétique devenu grammatical. Le rôle de l'analogie dans la diffusion de ces marques est étudié dans le chapitre « Analogie, formation des mots et emprunts (linguistique) ».",
        },
        { b: "h", t: "Mot populaire, mot savant, mot emprunté : le test phonétique" },
        {
          b: "p",
          t: "La loi ne régit que les mots **déjà présents** dans la langue à l'époque où elle jouait. Cette remarque fait de la phonétique un instrument d'enquête : elle permet de dater l'entrée d'un mot.",
        },
        {
          b: "thm",
          nom: "Test phonétique d'ancienneté",
          t: "Si un mot présente un son que la loi aurait dû changer, et qu'il l'a gardé intact, c'est qu'il est **postérieur à la loi** : il a été emprunté ou formé plus tard.",
          preuve: [
            "Soit la loi : en gallo-roman du nord, [k] devant [a] est devenu une chuintante. (donnée)",
            "Le mot *camp* a gardé son [k] devant [a]. (observation)",
            "Si *camp* avait existé dans la langue à l'époque de la loi, il aurait suivi *chant*, *char*, *chef*. (application de la loi)",
            "Donc *camp* est entré après la loi : en effet, il vient de l'italien *campo*, alors que le mot populaire est *champ*. (conclusion)",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "*camp* : emprunt", t: "Italien *campo*. Le mot populaire d'origine latine est *champ* (*campus*)." },
            { titre: "*candeur* : mot savant", t: "Repris du latin *candor* par les lettrés, sans passer par la transformation populaire." },
            { titre: "*crevette* : emprunt dialectal", t: "Forme normande du mot *chevrette* : le *c* initial est conservé (le normand n'a pas la même palatalisation), puis les sons *kevrette* subissent une métathèse pour donner *crevette*." },
          ],
        },
        {
          b: "rem",
          titre: "Les mots « demi-savants »",
          t: "Des mots comme *humble* (latin *humilis*) montrent un traitement partiel : l'intercalaire *b* est un phénomène populaire, mais l'ensemble ne suit pas toute la chaîne qu'aurait suivie un mot héréditaire. Dauzat soutient qu'il n'y a pas d'intermédiaire réel : un mot est savant ou ne l'est pas, mais il appartient à des couches différentes. Les doublets (*frêle* et *fragile*, du même latin *fragilis*) illustrent la juxtaposition de deux voies. L'étude des mots savants est reprise dans le chapitre « Analogie, formation des mots et emprunts (linguistique) ».",
        },
        { b: "h", t: "Des synthèses : les mêmes tendances dans des langues sans lien" },
        {
          b: "p",
          t: "Dauzat remarque que la diphtongaison des voyelles toniques libres se retrouve dans toutes les langues romanes, par un même processus : allongement, segmentation, différenciation des deux moitiés. Le latin *ē* donne ainsi *toile* ; *ō* donne *fleur* ; *ĕ* donne *pied*. Dans les langues germaniques, elle touche même *i* et *u* : l'anglais *shine* et l'allemand *scheinen* (autrefois *schînen*), l'anglais *house* et l'allemand *Haus* (autrefois *hûs*). Il en conclut à des **phénomènes universels** : assimilation, dissimilation, assourdissement des consonnes finales, réduction des hiatus, palatalisation, vocalisation du *l*.",
        },
        {
          b: "rem",
          titre: "Universel ne veut pas dire inévitable",
          t: "Ces phénomènes sont **récurrents** : on les rencontre dans des langues sans parenté. Cela suggère des causes générales (anatomie, perception), et c'est un argument contre les explications par les peuples. Cela ne veut pas dire que toute langue les connaisse, ni qu'un changement possible doive se produire. Voir l'analyse de l'universalité dans le chapitre « La langue, fait social et historique (linguistique) ».",
        },
        { b: "h", t: "Le préjugé de la décadence" },
        {
          b: "p",
          t: "Dauzat revient sur une erreur de l'ancienne grammaire : on tenait les changements de sons pour **exceptionnels**, propres à des époques de « décadence » ou de « formation ». Il juge que la grammaire comparée de Bopp et de Grimm avait déjà dépassé cette erreur, et que les néo-grammairiens ont établi que l'évolution phonétique est un facteur **essentiel et permanent** de la vie des langues.",
        },
        {
          b: "histoire",
          titre: "Max Müller et la « corruption » phonétique",
          t: "Dauzat voit un recul, par rapport à Bopp et à Grimm, chez Friedrich Max Müller (1823-1900), qui, dans ses *Leçons sur la science du langage* (1861-1863), tenait l'altération phonétique pour une corruption : elle détruirait la forme et la nature des mots, dont chaque élément porterait d'abord un sens. Müller y opposait la « régénération dialectale », qui renouvelle les mots. Les néo-grammairiens répondent que l'altération est un facteur constant, régulier et non pathologique, et que la perte de transparence est compensée par de nouvelles formations : un mot usé est refait par des éléments neufs. La linguistique moderne ne parle plus de dépérissement : une langue n'est ni plus ni moins parfaite à aucun moment (voir le chapitre « Linguistique : naissance et courants (Dauzat) » pour les trois phases).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce que Dauzat avait déjà vu", t: "Les lois phonétiques sont régulières ; l'analogie et l'emprunt expliquent la plupart des exceptions ; l'évolution des sons est un fait normal." },
            { titre: "Ce que la linguistique a précisé depuis", t: "La régularité est une hypothèse de méthode, nuancée par la diffusion mot par mot (*diffusion lexicale*, William Wang, 1969) ; le changement vient de la variation et de la perception autant que de l'articulation ; le contexte social joue un rôle central (Labov)." },
            { titre: "Ce que Dauzat n'a pas pu voir", t: "La notion de **phonème** et l'étude des systèmes de sons (Prague, années 1930), la phonologie générative (Chomsky et Halle, *The Sound Pattern of English*, 1968), l'existence de langues entièrement gestuelles, l'étude acoustique par ordinateur." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Une loi phonétique a quatre coordonnées : son, contexte, parler, époque. Elle ne vaut que pour les mots déjà présents.",
            "La cause immédiate des changements est articulatoire et perceptive ; la cause « raciale » n'a aucun fondement.",
            "La loi du moindre effort est équivoque : le travail musculaire n'est pas ce qui compte.",
            "Changements réguliers (continus) et accidents (dissimilation, métathèse) forment deux classes ; un changement de son peut devenir une flexion.",
            "Le test d'ancienneté dit qu'un mot qui garde un son que la loi aurait changé est plus récent que la loi.",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 5
    {
      id: "lautverschiebung",
      titre: "Lautverschiebung : la loi de Grimm",
      blocs: [
        {
          b: "p",
          t: "La **Lautverschiebung** (« déplacement des sons », ou *mutation consonantique*) est le premier grand exemple d'une loi phonétique établie par la comparaison. Elle montre que des changements massifs peuvent être réguliers, et qu'on peut les décrire avec précision.",
        },
        {
          b: "histoire",
          titre: "Jones, Rask, Grimm",
          t: "En 1786, William Jones, juge à Calcutta, remarque les ressemblances entre le sanskrit, le grec et le latin. Le Danois Rasmus Rask (1787-1832) reconnaît en 1818 des correspondances régulières entre le germanique et les autres langues ; Jacob Grimm les formule dans la seconde édition de sa *Deutsche Grammatik* (1822) et leur donne leur nom. Le « Lautverschiebung » devient alors, pour la grammaire comparée, l'exemple de ce qu'une loi de sons peut établir.",
        },
        { b: "h", t: "La première mutation (germanique)" },
        {
          b: "p",
          t: "Dans les langues germaniques (anglais, allemand, néerlandais, langues scandinaves, gotique), les consonnes occlusives de l'indo-européen ont changé de façon systématique. Les langues non germaniques (latin, grec, sanskrit, langues celtiques et slaves) gardent en général l'état ancien.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sourdes → fricatives", t: "[p t k] deviennent [f θ h]. Latin *pater*, anglais *father* ; latin *tres*, anglais *three* ; latin *cornu*, anglais *horn* ; latin *pedem*, anglais *foot* ; latin *canis*, anglais *hound*." },
            { titre: "Sonores → sourdes", t: "[b d g] deviennent [p t k]. Latin *decem*, anglais *ten* ; latin *dentem*, anglais *tooth* ; latin *genu*, anglais *knee* ; latin *ager*, anglais *acre*." },
            { titre: "Sonores aspirées → sonores", t: "Les sonores aspirées de l'indo-européen perdent leur aspiration et se confondent avec [b d g]. Latin *fero* (où [f] vient d'une ancienne aspirée), anglais *bear* ; latin *frater*, anglais *brother* ; latin *hostis*, anglais *guest*." },
          ],
        },
        {
          b: "ex",
          titre: "L'exemple de Dauzat : le nombre trois",
          t: "Latin *tres*, gotique *þreis* (avec la consonne [θ]), anglais *three*, allemand *drei* (ancien haut-allemand *dri*). L'indo-européen avait un [t] initial. Le passage à [θ] dans les langues germaniques est la première mutation ; le passage de [θ] à [d] en haut-allemand est la seconde.",
        },
        { b: "h", t: "La seconde mutation (haut-allemand)" },
        {
          b: "p",
          t: "Entre le VIe et le VIIIe siècle de notre ère environ, les parlers du sud de l'Allemagne (le **haut-allemand**) connaissent un deuxième déplacement, qui ne touche pas l'anglais, le néerlandais ni les parlers du nord. Il en résulte la plupart des différences visibles entre l'allemand standard et l'anglais.",
        },
        {
          b: "cartes",
          items: [
            { titre: "[p t k] → affriquées ou fricatives", t: "Anglais *apple*, allemand *Apfel* ; anglais *pound*, allemand *Pfund* ; anglais *ten*, allemand *zehn* ; anglais *water*, allemand *Wasser* ; anglais *two*, allemand *zwei* ; anglais *make*, allemand *machen* ; anglais *book*, allemand *Buch*." },
            { titre: "[θ] → [d]", t: "Anglais *thing*, allemand *Ding* ; anglais *three*, allemand *drei*." },
            { titre: "[d] → [t]", t: "Anglais *day*, allemand *Tag* ; anglais *door*, allemand *Tür*." },
          ],
        },
        {
          b: "rem",
          titre: "Les trois cycles de Dauzat",
          t: "Dauzat décrit trois cycles : un cycle pré-gotique (la première mutation), un cycle vieux-haut-allemand (la seconde) et un cycle des parlers allemands modernes. Ce dernier correspond à des extensions partielles de la seconde mutation dans certains dialectes : le suisse alémanique dit *Chind* là où l'allemand standard dit *Kind*. Il montre que la mutation n'est pas un événement unique mais un **mouvement** qui se poursuit, avec des retards et des avances selon les régions.",
        },
        { b: "h", t: "Des exceptions apparentes : la loi de Verner" },
        {
          b: "p",
          t: "Dans la loi de Grimm, des mots résistent : on s'attendait à [θ] pour [t], on trouve [d]. En 1875, le Danois Karl Verner (1846-1896) a expliqué ces cas par une condition jusque-là négligée : la **place de l'accent** de l'indo-européen. C'est le cas décrit comme « loi secondaire » dans le chapitre « Linguistique : naissance et courants (Dauzat) ».",
        },
        {
          b: "ex",
          titre: "*father* et *brother*",
          t: "Le latin *pater* et *frater* ont le même [t] intérieur. Le germanique les traite pourtant différemment : le gotique a *fadar* (avec [d], de l'ancienne fricative sonorisée) mais *brōþar* (avec la fricative sourde [θ]). Les formes sanskrites donnent la raison : *pitā́* est accentué sur la **dernière** syllabe, *bhrā́tā* sur la **première**. Verner montre que la fricative sourde issue de [t] reste sourde quand l'accent la précède immédiatement, et devient sonore dans les autres positions. L'anglais *father* et *brother* gardent la trace de cette différence dans leur histoire (le *th* de *brother* vient de la sourde).",
        },
        {
          b: "p",
          t: "Cette découverte a eu une portée méthodologique : une exception à une loi ne la détruit pas, mais conduit à la **raffiner**. La mutation reste régulière, à condition de tenir compte de l'accent. La logique de l'argument (une exception expliquée par une condition cachée) est examinée dans le chapitre « Histoire des sciences de la Terre et méthodes de la linguistique » du domaine « Philosophie des sciences », avec les méthodes inductives de John Stuart Mill (la méthode des résidus s'applique exactement à ce cas) ; le risque qu'elle comporte, celui de sauver une théorie par des hypothèses auxiliaires, est traité dans le chapitre « Réfutabilité, démarcation et critique de la falsification » du même domaine.",
        },
        {
          b: "piege",
          titre: "Une mutation sans explication « ethnique »",
          t: "Pourquoi le germanique a-t-il changé ainsi ? On l'ignore. Des auteurs romantiques, dont Grimm lui-même, ont été tentés de rattacher la mutation à l'énergie ou à l'amour de la liberté des peuples germaniques : une explication qui n'a aucune valeur scientifique. Elle suppose qu'un peuple a un caractère que sa langue traduit, ce que rien ne montre, et elle ne rend pas compte d'une seconde mutation qui ne touche qu'une partie des Germains. Les hypothèses sérieuses, à ce jour, relèvent de la dynamique des systèmes de sons (changements en chaîne, où le déplacement d'un son en pousse ou en attire un autre) et du contact entre langues ; aucune n'est assurée.",
        },
        {
          b: "retenir",
          t: [
            "Première mutation : [p t k] → [f θ h] ; [b d g] → [p t k] ; sonores aspirées → sonores.",
            "Seconde mutation (haut-allemand) : [p t k] → affriquées ou fricatives, [θ] → [d], [d] → [t].",
            "Verner (1875) explique les exceptions par la place de l'accent indo-européen : *father*, *brother*.",
            "Aucune explication par le « caractère » d'un peuple n'est recevable.",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 6
    {
      id: "ecriture",
      titre: "Écriture et orthographe",
      blocs: [
        { b: "h", t: "Le primat de l'oral" },
        {
          b: "p",
          t: "Dauzat affirme que l'écriture n'est pas un caractère essentiel du langage. La plupart des parlers humains ont été oraux, et le sont encore ; aucun langage ne vit sans être parlé ; une langue artificielle comme l'espéranto fixe d'abord un système de sons. Seules les langues mortes (sanskrit, grec, latin, gothique) vivent par l'écriture. Il conclut que l'écriture est « le vêtement du langage » : elle le fixe et le conserve, comme le langage précise la pensée et soutient la mémoire.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Aucune langue vivante n'existe sans être parlée. (prémisse 1)",
            "Beaucoup de langues existent sans écriture. (prémisse 2)",
            "Donc l'écriture est dérivée de la parole, et non l'inverse. (conclusion)",
          ],
        },
        {
          b: "rem",
          titre: "Ce que l'argument établit, et ce qu'il laisse",
          t: "Il établit une **priorité** : historique (l'écriture a quelques millénaires, la parole beaucoup plus), et dans l'apprentissage de chaque enfant. Il n'établit pas que l'écriture soit sans effet sur la parole ni sans valeur propre. Deux corrections s'imposent depuis 1912. D'abord, « parole » doit s'entendre comme **modalité** : les langues des signes (langue des signes française, American Sign Language) sont des langues naturelles complètes, sans sons ; William Stokoe en a montré la structure dès 1960. Une langue peut donc exister sans voix, mais pas sans une forme physique qui se produit et se perçoit. Ensuite, l'écriture modifie la façon dont on analyse la langue : des adultes qui n'ont jamais appris à lire, interrogés par José Morais et ses collègues (1979), réussissent mal à retirer le premier son d'un mot, tâche que les lecteurs font sans peine. L'idée que le son se découpe en lettres est en partie un effet de l'alphabet.",
        },
        {
          b: "rem",
          titre: "Signe de signe : Aristote, la tradition arabe, Derrida",
          t: "Dauzat remarque que les signes écrits évoquent les mots parlés, qui évoquent les images et les idées : l'écrit est une représentation au **deuxième degré**. C'est le schéma d'Aristote (*De l'interprétation*, 1) : les mots parlés sont les signes des états de l'âme, les mots écrits les signes des mots parlés. La logique arabe le reprend : le tracé désigne le mot (*lafẓ*), le mot désigne le sens, le sens reflète la chose (voir le chapitre « Concept et jugement » de la logique « La logique arabe classique (manṭiq) », sur la signification verbale, *dalāla lafẓiyya*, et ses sœurs). Dauzat ajoute que, chez le lettré, l'intermédiaire sonore peut disparaître : le mot écrit évoque directement l'idée. Jacques Derrida (*De la grammatologie*, 1967) a critiqué cette hiérarchie sous le nom de *phonocentrisme* (voir le chapitre « Le langage et le signe »).",
        },
        { b: "h", t: "Les grandes familles d'écriture" },
        {
          b: "p",
          t: "Dauzat distingue une écriture « idéologique » (ou idéographique, comme le chinois, avec un signe par mot) et une écriture **alphabétique**, avec un signe par son. Ce partage est une première approche ; on l'affine ainsi.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Écriture logographique", t: "Un signe note un **mot** ou un morphème, avec sa prononciation. C'est le cas des caractères chinois." },
            { titre: "Syllabaire", t: "Un signe note une **syllabe**. Exemples : le linéaire B (déchiffré en 1952 par Michael Ventris et John Chadwick), les kana japonais, le syllabaire cherokee inventé vers 1821 par Sequoyah." },
            { titre: "Abjad (écriture consonantique)", t: "Les signes notent les **consonnes** ; les voyelles brèves ne sont pas écrites, ou le sont par des signes secondaires. Exemples : le phénicien, l'hébreu, l'arabe." },
            { titre: "Abugida", t: "Chaque signe note une consonne avec une voyelle de base, modifiable par un signe annexe. Exemples : les écritures de l'Inde (devanagari), le guèze éthiopien." },
            { titre: "Alphabet", t: "Les signes notent consonnes **et** voyelles. Le grec est le premier alphabet complet de ce type ; le latin et le cyrillique en dérivent." },
            { titre: "Écriture à traits (featural)", t: "La forme des lettres reflète les traits articulatoires. L'exemple est le hangul coréen (créé vers 1443 sous le roi Sejong), où les consonnes dessinent la position des organes." },
          ],
        },
        {
          b: "piege",
          titre: "« Idéogramme » est un mot trompeur",
          t: "L'écriture chinoise ne note pas directement des **idées**, mais des **mots** et des syllabes : la plupart des caractères combinent un élément qui suggère le sens et un élément qui indique la prononciation. Le sinologue John DeFrancis (1984) a montré que le mythe d'une écriture sans rapport avec le son était une illusion. On dit aujourd'hui **logographique**. Il en va de même des hiéroglyphes égyptiens, qui mêlent des signes de mots, des signes de sons et des signes « déterminatifs » indiquant la catégorie du mot.",
        },
        {
          b: "p",
          t: "Dauzat voit l'inconvénient du système idéographique dans le fait qu'un mot désigne plusieurs idées et qu'une idée est exprimée par plusieurs mots : la relation entre mot et idée n'est pas **bijective** (voir le chapitre « Le mot, l'idée et le changement de sens (linguistique) »), donc un signe par idée serait ingérable.",
        },
        {
          b: "rem",
          titre: "L'argument est juste, mais incomplet",
          t: "L'argument est valide si l'écriture note des idées ; or les écritures logographiques notent des mots, non des idées, et fonctionnent parfaitement. Le chinois écrit sert à des locuteurs de parlers mutuellement incompréhensibles. Les écritures sont passées à des signes de sons surtout pour une raison d'**économie** : quelques dizaines de signes suffisent à noter toute une langue, au lieu de milliers de caractères. L'argument de Dauzat explique donc la difficulté d'une écriture des idées, pas la nécessité de l'alphabet.",
        },
        { b: "h", t: "Du dessin à l'alphabet" },
        {
          b: "histoire",
          titre: "Pictogramme, rébus, alphabet",
          t: [
            "Les plus anciennes écritures (cunéiforme sumérien, vers la fin du IVe millénaire avant notre ère ; hiéroglyphes égyptiens, à peu près à la même époque ; caractères chinois, attestés sur les os divinatoires vers le XIIIe siècle avant notre ère) commencent par le **dessin** stylisé d'objets, le pictogramme. Elles découvrent ensuite le **principe du rébus** : un dessin peut servir à noter le son de son nom, même pour un mot qui n'a pas de rapport avec lui. C'est le premier pas vers la notation du son.",
            "L'alphabet est transmis par les Sémites du nord-ouest, les Phéniciens, qui, vers le XIe siècle avant notre ère, ont un alphabet de vingt-deux consonnes. Chaque lettre porte le nom d'un objet, dont elle note le son initial : c'est l'**acrophonie**. *Aleph*, « bœuf », est dessiné par une tête de bœuf ; *bêt*, « maison », par un plan de maison. Les Grecs adoptent cet alphabet vers le VIIIe siècle et l'adaptent : ils emploient les lettres de sons qui n'existent pas en grec pour noter les **voyelles** (*aleph* devient *alpha*, [a]). Les Étrusques, puis les Latins, reçoivent l'alphabet des Grecs ; les Slaves du sud, au IXe ou au Xe siècle, créent le cyrillique d'après l'alphabet grec.",
          ],
        },
        {
          b: "rem",
          titre: "Une erreur de la source corrigée",
          t: "La numérisation du texte de Dauzat donne pour l'origine de la lettre A une « tente ». Ce que la tradition établit est la **tête de bœuf** (*aleph*), dont A est la forme renversée. B vient de *bêt* (« maison »).",
        },
        {
          b: "rem",
          titre: "L'écriture arabe et la tradition orale du Coran",
          t: "L'écriture arabe dérive de l'écriture araméenne des Nabatéens. C'est un abjad : le squelette consonantique du texte (*rasm*) ne note ni les voyelles brèves ni, au début, la distinction entre certaines consonnes proches. Les points diacritiques et les signes de voyelles ont été introduits peu à peu aux premiers siècles de l'islam. Pour le Coran, la lecture correcte n'est donc pas donnée par le texte seul : elle passe par la **récitation transmise** de maître à élève, avec chaîne de garants (*isnād*). C'est un cas exemplaire du primat de l'oral, que Dauzat affirme pour toute langue : la fixation par l'écrit s'appuie sur une tradition parlée qui la contrôle.",
        },
        { b: "h", t: "Un son, une lettre ? L'idéal et le réel" },
        {
          b: "p",
          t: "Dauzat rappelle que l'alphabet vise à être **phonétique** : un signe par son, un son par signe. C'est le principe phonographique. Selon lui, l'alphabet sanskrit est le plus précis des alphabets traditionnels : il compte environ quarante-six signes, dont trente-trois consonnes et treize voyelles. Les signes y sont rangés par lieu d'articulation. Il s'agit en fait d'un **abugida** (voir plus haut).",
        },
        {
          b: "p",
          t: "Mais aucune écriture n'est rigoureusement phonétique. Il y a plusieurs raisons à cela, que Dauzat résume en notant qu'il est impossible de rendre toutes les nuances et toutes les variations individuelles, et qu'une écriture a un intérêt **social** : elle doit avoir un alphabet simple, noter une prononciation moyenne et rester fixe.",
        },
        {
          b: "ex",
          titre: "Plus de sons que de lettres",
          t: "Le français compte environ trente-six phonèmes pour vingt-six lettres. Il faut donc des groupes de lettres (*ou*, *ch*, *gn*), et une même lettre note plusieurs sons. La lettre *o* note [o] dans *chose*, [ɔ] dans *sotte*, [ɔ̃] dans *bon*, [wa] dans *moi*, [ə] dans *monsieur* : au moins cinq valeurs. Inversement, le son [s] s'écrit *s* (*sac*), *ss* (*classe*), *c* (*ciel*), *ç* (*leçon*), *sc* (*scène*), *t* (*nation*) ou *x* (*six*). Dauzat comptait sept valeurs pour le *o* ; le compte exact dépend de la prononciation retenue, mais l'idée est la même.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Orthographe transparente", t: "Un son, une lettre, ou presque : l'italien, le finnois, le turc. Le turc a adopté en 1928 un alphabet latin presque phonémique." },
            { titre: "Orthographe profonde", t: "Beaucoup d'écarts entre son et lettre : l'anglais, le français. L'orthographe garde des traces d'états anciens de la langue." },
            { titre: "Réformes", t: "Le chinois a adopté en 1958 une transcription alphabétique, le pinyin, en complément des caractères. En France, les rectifications de 1990 (recommandées, non imposées) ont proposé, entre autres, *ognon* pour *oignon*." },
          ],
        },
        {
          b: "p",
          t: "Il y a une deuxième raison de ne pas souhaiter une écriture strictement phonétique : l'orthographe garde des **informations** que le son ne contient pas. Elle marque les rapports de sens entre les mots (*grand, grande, grandeur* gardent le *d* final, qu'on prononce dans les deux derniers), distingue les homophones (*vert, verre, vers, ver*) et sert d'écriture commune à des accents très divers. C'est pourquoi des linguistes défendent l'orthographe actuelle comme un système en partie **morphologique** : elle note des unités de sens autant que des sons.",
        },
        { b: "h", t: "Quand l'écrit agit sur l'oral" },
        {
          b: "p",
          t: "Dauzat montre que l'écriture agit sur la parole : on modifie la prononciation d'un mot sur le modèle de son orthographe. Il y voit la preuve que locuteurs et lettrés souhaitent une orthographe phonétique, et il note que le phénomène est récent, lié à la diffusion du livre et du journal. L'écriture ne crée pas de sons ni de combinaisons nouveaux : elle ne fait que **rétablir** des sons disparus.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Prononciation orthographique", t: "On prononce une lettre autrefois muette. *Legs* se disait [lɛ] (son *g* vient d'une réfection savante de l'orthographe, qui relie le mot au latin *legare*) ; on entend aujourd'hui [lɛg]. *Août* se disait [u] ; beaucoup disent [ut]. Dauzat cite aussi *but* prononcé avec le *t* final (« bute »). Le français en fait surtout pour les noms propres et chez les Méridionaux." },
            { titre: "Orthographe pseudo-savante", t: "On a ajouté des lettres par fausse étymologie : *poids* (avec *d*, rapproché à tort du latin *pondus*), *doigt* (avec *g*, rapproché de *digitus*). Ces lettres ont pu à leur tour être prononcées." },
            { titre: "Valeur propre de l'écrit", t: "L'écriture acquiert une valeur autonome. Dauzat cite *hermite*, ancienne graphie avec *h* (latin médiéval *heremita*, du grec *erēmitēs*) dont le *h* à hampe évoquait, pour certains, le bâton de l'ermite. D'où l'attachement des écrivains à l'orthographe et leur opposition aux réformes." },
          ],
        },
        {
          b: "def",
          titre: "hypercorrection",
          t: [
            "L'**hypercorrection** (ou évolution inverse) est une correction excessive : un locuteur, à qui l'on a appris qu'une forme est fautive, applique la règle jusque dans des cas où elle ne s'applique pas.",
            "Dauzat en donne un cas ancien : le latin populaire disait *aurifes* pour *aurifex* ; on apprit aux élèves à rétablir le *x*, et ils se mirent à le placer là où il n'avait jamais été (*milex*). Il rapporte aussi des Parisiens à qui l'on avait enseigné le *l* mouillé, et qui le plaçaient à tort (*citoilyen*). Exemple moderne : *entre vous et je* pour *entre vous et moi*, par crainte de la faute *entre vous et moi je*. William Labov a montré (New York, 1966) que ces hypercorrections sont les plus fréquentes dans la classe moyenne inférieure, la plus attentive au prestige.",
          ],
        },
        {
          b: "piege",
          titre: "Une fausse hypercorrection",
          t: "Le texte de départ propose *je vais pu* pour *je vais plus* comme hypercorrection. Ce n'est pas le cas : *pu* est une **réduction** ordinaire de *plus* dans la parole rapide, que la correction rétablit sans excès. L'hypercorrection suppose une règle appliquée à un cas où elle n'a pas lieu.",
        },
        {
          b: "rem",
          titre: "L'école et la correction : l'hypothèse de Mohl",
          t: "Dauzat rapporte l'hypothèse de Friedrich Mohl : l'instituteur romain aurait rétabli en Gaule et en Espagne la diphtongue latine *au*, contractée en *o* dans le latin parlé, mais non en Italie, parce que les élèves celtes et ibères, conscients de mal prononcer, étaient plus sensibles à la correction que les écoliers latins. L'exemple actuel est le contraste entre élèves de province et élèves de Paris. L'hypothèse est ancienne et discutée ; elle illustre un principe vérifié depuis par la sociolinguistique : la correction réussit là où les locuteurs **se sentent en défaut** vis-à-vis d'une norme prestigieuse.",
        },
        {
          b: "ex",
          titre: "L'effet conservateur de l'écrit",
          t: "Selon Antoine Thomas, que cite Dauzat, un mot courant protégé par l'écrit et par l'école évolue moins qu'un mot purement oral : *cheval* et *cheveu* auraient été exposés aux changements populaires de la consonne initiale dont a été victime le poisson appelé *chevène* (forme dialectale *juène*), transmis surtout par la parole. L'exemple, rapporté par Dauzat, n'est pas détaillé ; son idée est qu'un mot ancré dans les livres et l'enseignement résiste à des évolutions qui atteignent les mots de la seule oralité.",
        },
        {
          b: "rem",
          titre: "Un gradient de résistance",
          t: "Dauzat observe que les influences littéraires freinent les sons et les formes, mais restent impuissantes devant les changements de **sens**, qui s'accélèrent avec la civilisation. On peut ordonner les niveaux selon leur résistance à l'écrit : la phonétique et la morphologie sont freinées ; le sens ne l'est pas (voir le chapitre « Le mot, l'idée et le changement de sens (linguistique) »).",
        },
        { b: "h", t: "L'illusion orthographique" },
        {
          b: "piege",
          titre: "Confondre l'écriture et la langue parlée",
          t: "Dauzat appelle **illusion orthographique** l'habitude de prendre l'écriture pour la langue. Le linguiste doit analyser la langue parlée, seule réelle, et se défaire de l'orthographe, comme l'astronome se défait de l'apparence du mouvement quotidien du soleil. En anglais moderne, le genre n'existe plus que dans les pronoms (*he, she, it*). En français parlé, le pluriel de *les chats* n'est marqué que par l'article : *chat* et *chats* se prononcent de la même façon ; *cheval* et *chevaux* se distinguent, mais par le **radical** ([ʃəval], [ʃəvo]), non par une finale. Le féminin est signalé par une consonne prononcée : *vert* [vɛʁ], *verte* [vɛʁt] ; *court* [kuʁ], *courte* [kuʁt].",
        },
        {
          b: "p",
          t: "Dauzat applique ce principe à l'enseignement de la grammaire : la lettre est le signe graphique, souvent infidèle, d'un son ; les lois du langage sont les mêmes pour les langues littéraires et les parlers ; beaucoup d'idiomes vivent sans être écrits, aucun sans être parlé. En patois, *pti* (petit) fait *ptit* au féminin, par addition d'un *t*. Au Moyen Âge, l'orthographe correspondait à la prononciation, et l'*e* muet marquait le féminin à l'œil comme à l'oreille : aujourd'hui, seule la consonne finale le distingue à l'oreille. Considérer l'*e* muet comme marque du féminin est donc un **artefact de l'écriture**. La pédagogie de la grammaire est traitée dans le chapitre « Grammaire, logique et norme (linguistique) ».",
        },
        {
          b: "retenir",
          t: [
            "L'écriture est dérivée de la parole (priorité historique et d'apprentissage), mais elle agit sur elle et influence notre analyse des sons ; les langues des signes sont des langues sans voix.",
            "On classe les écritures en logographiques, syllabiques, consonantiques (abjad), alphasyllabiques (abugida), alphabétiques et à traits.",
            "L'alphabet vient du phénicien par le grec ; l'aleph est une tête de bœuf.",
            "Aucune écriture n'est phonétique : elle note aussi du sens et reste fixe.",
            "Prononciation orthographique, hypercorrection et illusion orthographique sont trois effets du poids de l'écrit.",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 7
    {
      id: "experimentale",
      titre: "Phonétique expérimentale",
      blocs: [
        {
          b: "p",
          t: "Dauzat présente la phonétique expérimentale comme une science presque autonome, née à la fin du XIXe siècle. Elle remplace l'oreille par des **appareils inscripteurs** : les organes de la parole sont étudiés par l'anatomie et la physiologie, les sons traduits en courbes par l'acoustique. Avant elle, on ne savait pas décrire précisément les mouvements des organes ; selon Dauzat, les Anglo-Saxons ne parvenaient pas à prononcer le *u* français justement parce qu'on ne savait pas leur dire où placer la langue.",
        },
        {
          b: "histoire",
          titre: "Marey, Rousselot",
          t: [
            "La méthode vient de la physiologie. Étienne-Jules Marey (1830-1904) met au point la **méthode graphique** : un appareil enregistre un mouvement (battement du pouls, respiration, mouvement musculaire) sous forme de courbe. Ses outils passent à l'étude de la parole.",
            "L'abbé Jean-Pierre Rousselot (1846-1924) crée la phonétique expérimentale. Au début des années 1890, il étudie en détail le parler d'une seule famille de Cellefrouin, en Charente, thèse intitulée *Les Modifications phonétiques du langage étudiées dans le patois d'une famille de Cellefrouin* : il observe comment, dans une seule famille, les générations se prononcent différemment. Il fonde ensuite un laboratoire de phonétique expérimentale au Collège de France et publie ses *Principes de phonétique expérimentale* (1897-1908). Dauzat cite aussi Ernst Meyer et note que la discipline est devenue presque indépendante.",
          ],
        },
        { b: "h", t: "Comment décrire un son" },
        {
          b: "p",
          t: "Dauzat énumère les instruments d'un laboratoire de son temps. Chacun mesure une seule grandeur et la traduit en courbe ou en marque.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le souffle", t: "Le **pneumographe** enregistre la durée et l'intensité du souffle." },
            { titre: "Les vibrations", t: "Un **enregistreur** inscrit les vibrations du son : leur nombre par seconde donne la **hauteur**, leur amplitude donne l'**intensité**, leur durée la **durée**." },
            { titre: "Le lieu d'articulation", t: "Le **palais artificiel** : une plaque fine, recouverte de poudre, que la langue touche. La trace montre où elle s'est posée." },
            { titre: "Les pressions", t: "Des **ampoules à air** placées dans la bouche mesurent les pressions de l'air." },
            { titre: "Le larynx", t: "On suit les **positions du larynx** pendant l'émission, par un levier ou un appareil relié au cou. Le laryngoscope, inventé par le chanteur Manuel García en 1854, permettait déjà de voir les cordes vocales." },
          ],
        },
        {
          b: "rem",
          titre: "Les instruments d'aujourd'hui",
          t: "Ces appareils ont été remplacés par le spectrographe (années 1940), par l'analyse acoustique sur ordinateur (par exemple le logiciel Praat), par l'électroglottographie, la palatographie électronique, l'imagerie par résonance magnétique du conduit vocal. Le principe est resté : traduire en grandeurs mesurables des gestes qu'on ne voit pas et des sons qu'on ne peut pas décomposer à l'oreille.",
        },
        { b: "h", t: "L'énigme du chuchotement" },
        {
          b: "p",
          t: "Dauzat expose la théorie classique de la voyelle, due à Helmholtz : les cordes vocales produisent le son, et la bouche, comme résonateur, forme le **timbre**. Il oppose à la théorie une difficulté : la **voix chuchotée**. Chuchoter, c'est parler sans faire vibrer les cordes vocales, et pourtant les voyelles gardent leur timbre : on distingue [i] de [a] en chuchotant. Pour Dauzat, la question n'est pas tranchée : on peut supposer qu'en voix parlée le son laryngien se superpose au son de la bouche, ou lui donne seulement de l'ampleur.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Pour Helmholtz, le timbre d'une voyelle est dû à la bouche qui renforce certains harmoniques d'un son produit par les cordes vocales. (théorie)",
            "En voix chuchotée, les cordes vocales ne vibrent pas, et le timbre des voyelles se maintient. (observation)",
            "Donc, si le timbre dépendait des harmoniques du son laryngien, il disparaîtrait en chuchotant ; or il se maintient. (objection)",
          ],
        },
        {
          b: "rem",
          titre: "La réponse moderne : source et filtre",
          t: "Le modèle source-filtre (voir la section « Les sons du langage ») lève la difficulté. Le timbre est la propriété du **filtre** (la forme de la bouche), non de la source. Quand on chuchote, la source n'est plus la vibration des cordes vocales mais le bruit d'un air qui se frotte à la glotte ; ce bruit contient lui aussi une large gamme de fréquences, que la bouche filtre exactement comme pour la voix. La bouche impose sa marque, d'où la reconnaissance des voyelles. Le désaccord de 1912 s'est ainsi résolu : la théorie de Helmholtz, bien comprise, rend compte du chuchotement.",
        },
        { b: "h", t: "Un exemple de recherche : mesurer plusieurs grandeurs à la fois" },
        {
          b: "p",
          t: "Dauzat cite des recherches de Léonce Roudet, qui ont mesuré la relation entre l'**intensité** et la vitesse moyenne du mouvement vibratoire, sur des textes lus à haute voix. L'hypothèse de départ est que ces deux variables croissent et décroissent ensemble. Il cite aussi des recherches sur les rapports entre hauteur et durée, et conclut que l'opposition antique entre syllabes longues et brèves est trop grossière. Parmi les résultats, les consonnes dites doubles sont simplement prolongées ou renforcées, et seules les consonnes sonores ont une hauteur.",
        },
        {
          b: "rem",
          titre: "La leçon de méthode",
          t: "L'intérêt de la méthode est qu'elle permet de **tester** des hypothèses que la seule oreille laisse en suspens : mesurer en même temps l'intensité, la hauteur et la durée évite de les confondre (voir le piège de la section « Les sons du langage »). Elle ne remplace pas la théorie : il faut savoir quoi mesurer, c'est-à-dire quelles distinctions comptent pour les locuteurs (voir la notion de phonème dans la section suivante).",
        },
        { b: "h", t: "Parole et audition : un même mécanisme" },
        {
          b: "p",
          t: "Dauzat note que le **mécanisme interne de la parole**, étudié par Rousselot, explique des substitutions d'articulations qui paraissent irrationnelles, ainsi que des transpositions de syllabes et de lettres : elles viennent d'erreurs de transmission, et elles révèlent la dépendance mutuelle du système phonateur et de l'oreille. Un geste articulatoire est contrôlé par ce qu'on entend de soi-même ; une confusion à l'audition entraîne une erreur à l'articulation.",
        },
        { b: "h", t: "Ce que l'expérience apporte à l'histoire des sons" },
        {
          b: "p",
          t: "Dauzat montre à l'aide de plusieurs cas que l'observation des langues vivantes éclaire l'histoire. L'*r* tend à modifier la voyelle qui le précède : on le voit dans les alternances latines comme *tempus*, *temporis*, et dans le patois *sarpan* pour *serpent*, où un *e* devant *r* s'ouvre en *a* (comme dans *marchand*, ancien *marcheant*). La **vocalisation du *l*** devant consonne en *u*, au XIIIe siècle (*altre* → *autre*), est éclairée par la comparaison avec les langues slaves : en polonais, la lettre *ł* se prononce comme [w], et les *l* dits « sombres » de plusieurs langues glissent vers [w] ou [u].",
        },
        {
          b: "rem",
          titre: "Le comment, sinon le pourquoi",
          t: "Dauzat résume l'apport de la méthode : une consonne « tombée » s'est **progressivement affaiblie**, et l'observation en reconstitue les étapes. Elle explique le *comment*, pas toujours le *pourquoi*. C'est le postulat d'uniformité (voir le chapitre « Linguistique : naissance et courants (Dauzat) ») : les processus qu'on observe aujourd'hui sont ceux qui ont opéré autrefois.",
        },
        {
          b: "retenir",
          t: [
            "La phonétique expérimentale mesure des grandeurs que l'oreille ne sépare pas : souffle, vibration, lieu, pression.",
            "Marey fournit la méthode graphique ; Rousselot crée la discipline, et étudie au début des années 1890 le parler de Cellefrouin.",
            "Le chuchotement ne réfute pas Helmholtz : le timbre est celui du filtre, quelle que soit la source.",
            "Observer des langues vivantes éclaire les étapes d'un changement passé : le comment, pas toujours le pourquoi.",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 8
    {
      id: "observer",
      titre: "Observer et noter les sons",
      blocs: [
        {
          b: "p",
          t: "Dauzat consacre un chapitre aux méthodes de l'observation. Son plan : nature de l'observation, éducation de l'oreille, illusions d'audition, notation phonétique, phonétique expérimentale (déjà vue), observation psychologique et interrogation, étude des patois, nécessité de l'enquête directe, conditions d'une bonne observation. L'étude des patois et l'enquête sont reprises dans le chapitre « Dialectes, familles de langues et étymologie (linguistique) ». Le chapitre suivant du livre, sur l'interprétation, annonce la prosodie et la métrique, la méthode sociologique, la méthode historique (chronologie relative et absolue), la méthode comparative, la géographie linguistique et l'interprétation des documents écrits ; seules les premières sont développées ici, les autres le sont dans les chapitres voisins.",
        },
        { b: "h", t: "Éduquer l'oreille" },
        {
          b: "p",
          t: "Dauzat rappelle un fait qui surprend : **on entend mal sa propre langue**. L'orthographe influence ce qu'on croit entendre, et l'attention va au sens, non au son. Il cite trois exemples d'après Rousselot : le mot *médecin* est prononcé [metsɛ̃] sans que personne s'en aperçoive ; les habitants de Dreux disent *Drœy*, avec un son final que seuls eux n'entendent pas ; et si l'on fait répéter à quelqu'un « mon pauf Pierre » (avec un [f] devant [p]), il répond « mon pauvre Pierre » et croit avoir répété la même chose.",
        },
        {
          b: "piege",
          titre: "On entend ce qu'on croit avoir dit",
          t: "La perception de la parole est guidée par le sens attendu : c'est l'**illusion d'audition**. Un observateur novice entend les mots qu'il connaît, non les sons qui lui parviennent. Pour Dauzat, « savoir écouter et comparer, c'est tout l'art du phonéticien ». L'oreille doit donc être *éduquée*, par l'entraînement à la comparaison, par la transcription répétée, et par le contrôle avec des instruments.",
        },
        { b: "h", t: "L'étranger entend plus mal que l'indigène" },
        {
          b: "p",
          t: "Dauzat rapporte une double observation. D'une part, l'étranger entend les sons de la langue étudiée à travers ceux de sa propre langue : l'Allemand qui parle français aspire les *p, t, k* et assourdit les *b, d, g*, sans s'en apercevoir. D'autre part, l'indigène, le patoisant, a une finesse d'ouïe exceptionnelle, qui dépasse les instruments : un « je ne sais quoi » impalpable trahit l'étranger même quand sa prononciation est correcte.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "On perçoit les sons à travers le système de sons de sa propre langue. (prémisse 1)",
            "Un étranger plaque sur la langue qu'il étudie les distinctions de la sienne. (prémisse 2)",
            "Donc il est moins bon observateur qu'un natif de cette langue. (conclusion)",
          ],
        },
        {
          b: "def",
          titre: "phonème",
          t: [
            "Un **phonème** est la plus petite unité de son qui sert à distinguer deux mots d'une langue. Deux mots qui ne diffèrent que par un son forment une **paire minimale** : *pain* et *bain* opposent /p/ et /b/ ; *sous* et *chou* opposent /s/ et /ʃ/. Les variantes d'un même phonème que le locuteur ne perçoit pas comme différentes sont ses **allophones**.",
            "Les phonèmes sont propres à chaque langue : l'anglais distingue /θ/ et /s/ (*thin*, *sin*), que beaucoup de locuteurs français confondent. La notion est absente chez Dauzat, mais son argument la prépare : l'oreille de l'indigène est réglée sur les phonèmes de sa langue.",
          ],
        },
        {
          b: "rem",
          titre: "Le crible phonologique",
          t: "Nikolaï Troubetzkoï (*Grundzüge der Phonologie*, 1939) appelle **crible phonologique** ce filtre que la langue maternelle impose à la perception. Les expériences sur la **perception catégorielle** (Alvin Liberman et ses collègues, 1957 ; Leigh Lisker et Arthur Abramson, 1964) l'ont confirmé : un auditeur entend deux sons d'une même catégorie comme identiques, et des sons de catégories distinctes comme différents, même si l'écart physique est le même. La remarque de Dauzat sur l'indigène est ainsi juste, mais sa finesse porte sur les distinctions pertinentes de sa langue, non sur toutes. Pour l'hypothèse que l'étranger entend mal à cause de ses organes, rien ne la soutient : la différence tient à l'apprentissage.",
        },
        { b: "h", t: "Noter les sons" },
        {
          b: "p",
          t: "La **notation phonétique** est une écriture destinée à noter les sons. Dauzat en dit quatre choses. C'est une **convention**. Plusieurs systèmes sont également satisfaisants, s'ils sont cohérents. Elle repose sur un principe unique : un son égale une lettre, et une lettre un son ; elle doit traduire toutes les nuances. Elle est limitée à la science, inapplicable à la vie sociale, et ne doit pas supplanter l'orthographe usuelle.",
        },
        {
          b: "histoire",
          titre: "Passy, Rousselot, Gilliéron",
          t: "En 1886, Paul Passy (1859-1940) fonde avec d'autres professeurs de langues l'association qui deviendra, en 1897, l'**Association phonétique internationale** ; elle publie un alphabet phonétique international (API), dont une première version paraît en 1888. Passy est aussi l'auteur de l'*Étude sur les changements phonétiques et leurs caractères généraux* (1890), que Dauzat range parmi les meilleures synthèses. En France, Rousselot et Jules Gilliéron (1854-1926) préfèrent une notation à signes diacritiques, que le collecteur Edmond Edmont a employée pour l'*Atlas linguistique de la France* (1902-1910).",
        },
        {
          b: "rem",
          titre: "Ce que l'API précise",
          t: "L'API note chaque son par un symbole propre, et il distingue la **transcription large**, qui note seulement les phonèmes entre barres obliques (/pɛ̃/), et la **transcription étroite**, qui note aussi les variantes de détail entre crochets ([pɛ̃]). Le principe de Dauzat, un son égale une lettre, vaut donc pour un niveau d'analyse donné, non pour tous les niveaux à la fois. Quant à la nature du signe, la notation est conventionnelle : elle relève de la signification par convention (*waḍʿiyya*) du chapitre « Concept et jugement » de la logique « La logique arabe classique (manṭiq) », par opposition au signe naturel (*ṭabʿiyya*).",
        },
        { b: "h", t: "Raisonner sur les traces" },
        {
          b: "p",
          t: "Quand la parole ne peut plus être entendue, il reste des **traces** : des vers, des rimes, des hésitations d'orthographe. Dauzat y voit des méthodes d'interprétation, dont certaines sont empruntées à d'autres disciplines et d'autres sont propres à la linguistique. On en voit trois, qui sont des raisonnements.",
        },
        {
          b: "ex",
          titre: "Le digamma d'Homère",
          t: "Dans l'*Iliade* et l'*Odyssée*, certains vers sont faux à la lecture traditionnelle : des hiatus et des syllabes brèves qui ne s'élident pas, devant des mots comme *oinos* (« vin », cf. latin *vinum*). La métrique tient à l'écart.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Certains vers homériques sont faux avec la prononciation grecque classique : hiatus, brèves non élidées. (prémisse 1)",
            "Si l'on suppose une consonne initiale, un son du type [w], devant ces mots (*oinos*), les vers redeviennent réguliers. (prémisse 2)",
            "Donc cette consonne a existé à l'époque où les poèmes ont été composés : c'est le **digamma** (ϝ, le *w* des anciens Grecs). (conclusion)",
          ],
        },
        {
          b: "p",
          t: "L'argument est une **inférence à la meilleure explication** : l'hypothèse sauve les vers, et rien ne la contredit. Elle a été avancée au début du XVIIIe siècle par Richard Bentley. Elle a reçu une confirmation extérieure, de nature différente : le linéaire B, déchiffré en 1952, écrit le mot « vin » *wo-no*, avec un signe pour [w].",
        },
        {
          b: "ex",
          titre: "Les deux *e* du provençal ancien",
          t: "Antoine Thomas a montré que les troubadours distinguaient deux sortes d'*e* toniques, l'*e larg* (ouvert) et l'*e estreit* (fermé), confondus à l'écrit mais **jamais rimés ensemble**. Ils avaient des origines distinctes (*ĕ* latin d'un côté, *ē* et *ī* de l'autre) et des points d'arrivée différents dans les patois. Raisonnement : deux sons identiques à l'écrit mais qui ne riment jamais ensemble sont **distincts** à l'oral. La rime est un test de distinction phonétique.",
        },
        {
          b: "ex",
          titre: "Dater une évolution : la chronologie relative",
          t: "Dauzat rapporte un raisonnement sur l'ordre de deux changements. La palatalisation du *c* devant *a* (*cantare* → *chanter*) est antérieure au passage de l'*u* latin (prononcé *ou*) à [y]. Le raisonnement se reconstitue ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un [k] est palatalisé par un [a] suivant (*cantare* → *chanter*). (prémisse 1)",
            "Il l'aurait donc été, a fortiori, par une voyelle d'avant comme [y] (prémisse 2)",
            "Or le [k] de *cūra* n'est pas palatalisé (*cure*). (prémisse 3)",
            "Donc, à l'époque de la palatalisation, la voyelle de *cūra* n'était pas encore [y], mais toujours [u]. Le passage de [u] à [y] est **postérieur**. (conclusion)",
          ],
        },
        {
          b: "rem",
          titre: "Ce que la chronologie relative ne dit pas",
          t: "Elle repose sur les **rapports d'interdépendance** entre sons contigus. Deux évolutions indépendantes (la diphtongaison de *fel* en *fiel*, la sonorisation de *cantata* en *chantede*) ne peuvent pas être datées l'une par rapport à l'autre par ce moyen : il n'y a entre elles aucun rapport. Pour les dater, il faut des documents, c'est la chronologie *absolue* (voir le chapitre « Dialectes, familles de langues et étymologie (linguistique) »).",
        },
        {
          b: "rem",
          titre: "Des raisonnements inductifs",
          t: "Ces trois raisonnements (digamma, rimes, chronologie relative) suivent des figures que Mill a codifiées : on isole la condition qui rend compte d'un fait en comparant des cas où elle est présente et absente. Ces méthodes sont exposées dans le chapitre « Histoire des sciences de la Terre et méthodes de la linguistique » du domaine « Philosophie des sciences » ; on n'y revient pas ici.",
        },
        {
          b: "retenir",
          t: [
            "On entend mal sa propre langue : l'attention va au sens, l'orthographe et l'habitude masquent les écarts.",
            "L'étranger perçoit à travers le système de sons de sa langue (crible phonologique) ; le natif entend les distinctions pertinentes de la sienne.",
            "Une notation phonétique est une convention, qui note un son par signe à un niveau d'analyse donné (large ou étroite).",
            "Métrique, rimes et chronologie relative permettent de raisonner sur des sons disparus à partir de traces écrites.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1",
      niveau: 1,
      notions: ["production"],
      type: "vraifaux",
      affirmation: "Les cordes vocales sont situées dans le larynx et peuvent vibrer quand l'air du poumon passe entre elles.",
      juste: true,
      pourquoi: "C'est le deuxième étage de la chaîne de production : le poumon fournit le souffle, les cordes vocales du larynx produisent la voix, la bouche module le son.",
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["production"],
      type: "nombre",
      question: "Combien de qualités acoustiques Dauzat distingue-t-il dans un son (durée, hauteur, intensité, …) ?",
      reponse: 4,
      pourquoi: "Quatre : la durée, la hauteur, l'intensité et le timbre.",
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["oral-ecrit"],
      type: "vraifaux",
      affirmation: "Pour Dauzat, l'écriture est un caractère essentiel du langage.",
      juste: false,
      pourquoi: "Au contraire : la majorité des parlers sont oraux, aucun langage ne vit sans être parlé, et l'écriture est « le vêtement du langage ».",
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["histoire-phonetique"],
      type: "qcm",
      question: "Qui a créé la phonétique expérimentale en France, d'après Dauzat ?",
      options: [
        o("L'abbé Rousselot", "Il a fait de l'observation par instruments une science, après les travaux graphiques de Marey.", true),
        o("Paul Passy", "Il est surtout le fondateur de l'association qui a créé l'alphabet phonétique international.", false),
        o("Michel Bréal", "Il est le fondateur de la sémantique, non de la phonétique expérimentale.", false),
        o("Jacob Grimm", "Il formule la loi du déplacement des consonnes germaniques, bien avant les appareils.", false),
      ],
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["ecritures"],
      type: "qcm",
      question: "D'où vient la lettre A de notre alphabet, d'après la tradition rappelée dans le chapitre ?",
      options: [
        o("De l'aleph phénicien, dessin d'une tête de bœuf, renversée", "C'est l'origine reconnue ; la « tente » de la source numérisée est une erreur.", true),
        o("D'un dessin de tente", "C'est la leçon fautive de la source numérisée.", false),
        o("D'un hiéroglyphe égyptien de maison", "La maison est l'origine de B (*bêt*), non de A.", false),
        o("D'un signe inventé par les Grecs", "Les Grecs ont adopté la lettre phénicienne et lui ont donné la valeur de voyelle.", false),
      ],
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["oral-ecrit", "notation"],
      type: "vraifaux",
      affirmation: "En français, la lettre *o* note toujours le même son.",
      juste: false,
      pourquoi: "Elle note [o] dans *chose*, [ɔ] dans *sotte*, [ɔ̃] dans *bon*, [wa] dans *moi*, [ə] dans *monsieur* : il y a plus de sons que de lettres, et une lettre peut avoir plusieurs valeurs.",
    },
    {
      id: "e7",
      niveau: 2,
      notions: ["production"],
      type: "qcm",
      question: "À quelle grandeur physique correspond la hauteur d'un son ?",
      options: [
        o("À la fréquence de vibration", "Plus le nombre de vibrations par seconde est élevé, plus le son est aigu.", true),
        o("À l'amplitude de vibration", "L'amplitude correspond à l'intensité.", false),
        o("Au temps pendant lequel il dure", "C'est la durée.", false),
        o("À la répartition des harmoniques", "C'est le timbre.", false),
      ],
    },
    {
      id: "e8",
      niveau: 2,
      notions: ["oral-ecrit"],
      type: "vraifaux",
      affirmation: "En français parlé, *chat* et *chats* se prononcent de façon différente.",
      juste: false,
      pourquoi: "Le *s* du pluriel est muet : à l'oral, seul l'article (*le*, *les*) marque le nombre. C'est un cas d'illusion orthographique : on croit entendre ce que l'on voit écrit.",
    },
    {
      id: "e9",
      niveau: 2,
      notions: ["perception", "causes"],
      type: "qcm",
      question: "Pourquoi l'adulte garde-t-il un accent étranger dans une langue apprise tard, d'après Dauzat ?",
      options: [
        o("La prononciation, acquise lentement dans l'enfance, devient inconsciente et machinale, et l'adulte peine à la changer", "C'est son argument ; la recherche moderne parle d'une période sensible, dont les détails restent discutés.", true),
        o("Ses organes de la parole sont d'un autre type que ceux des natifs", "Les organes ne diffèrent pas d'un peuple à l'autre : c'est l'apprentissage qui compte.", false),
        o("Il est incapable d'entendre la moindre différence entre les sons", "Il entend des différences, mais à travers les catégories de sa langue maternelle.", false),
        o("Il refuse de prononcer correctement", "Ce n'est pas une affaire de volonté, mais d'habitudes devenues machinales.", false),
      ],
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["classement"],
      type: "qcm",
      question: "Qu'est-ce qui distingue [p] de [b] en français ?",
      options: [
        o("Le voisement : [b] est sonore (les cordes vocales vibrent), [p] est sourde", "Les deux ont le même lieu (les deux lèvres) et le même mode (occlusive) ; seul le voisement diffère.", true),
        o("Le lieu d'articulation", "Les deux sont bilabiales.", false),
        o("Le mode d'articulation", "Les deux sont des occlusives.", false),
        o("La nasalité", "Aucune des deux n'est nasale ; [m] l'est.", false),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["continuite"],
      type: "qcm",
      question: "Dans l'évolution du latin *sapa* au français *sève*, par quel intermédiaire le [p] devient-il [v] ?",
      options: [
        o("Par [b] (*saba*)", "Le [p] sourd devient sonore ([b]), puis fricatif ([v]) : un trait change à chaque étape.", true),
        o("Par [m]", "Le passage par la nasale n'est pas une étape de cette évolution.", false),
        o("Il n'y a aucun intermédiaire", "Le principe de continuité exige au contraire des étapes ; seuls les accidents sautent.", false),
        o("Par [k]", "Ce n'est ni le même lieu d'articulation ni une étape attestée.", false),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["ecritures"],
      type: "qcm",
      question: "Que note l'écriture chinoise, pour l'essentiel ?",
      options: [
        o("Des mots et des syllabes (elle est logographique)", "Le plus souvent, un caractère combine un élément de sens et un élément de prononciation ; le terme « idéographique » est contesté.", true),
        o("Des idées, sans lien avec la prononciation", "C'est le mythe que DeFrancis a réfuté.", false),
        o("Des sons isolés, comme un alphabet", "Un signe y note un mot ou une syllabe, pas un son isolé.", false),
        o("Seulement des consonnes", "Ce serait un abjad, comme l'arabe.", false),
      ],
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["accent"],
      type: "qcm",
      question: "Que deviennent la quantité et l'accent du latin classique en latin vulgaire, d'après Dauzat ?",
      options: [
        o("L'accent de hauteur cède à l'accent d'intensité, et la quantité des voyelles se change en différences de timbre", "Les brèves *ĕ*, *ŏ* deviennent ouvertes, les longues fermées : le timbre remplace la quantité.", true),
        o("L'accent d'intensité cède à l'accent de hauteur", "C'est l'inverse.", false),
        o("La quantité est renforcée", "Elle disparaît au profit du timbre.", false),
        o("Il n'y a aucun changement", "Le passage est l'un des grands faits du latin parlé.", false),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["loi"],
      type: "vraifaux",
      affirmation: "Une loi phonétique ne régit que les mots qui existaient dans la langue à l'époque où elle jouait.",
      juste: true,
      pourquoi: "Un mot entré plus tard (emprunt, mot savant) n'a pas subi la loi : c'est ce qui permet de dater les mots.",
    },
    {
      id: "e15",
      niveau: 3,
      notions: ["loi"],
      type: "qcm",
      question: "Le français *camp* garde un [k] devant [a], alors que *cantare* a donné *chanter*. Que conclure ?",
      options: [
        o("Que *camp* a été emprunté (ici à l'italien *campo*) après que la loi a cessé de jouer", "C'est le test phonétique d'ancienneté : un mot qui garde un son que la loi aurait changé est plus récent que la loi.", true),
        o("Que la loi est fausse", "Une exception explicable par un emprunt ne réfute pas la loi.", false),
        o("Que *camp* est plus ancien que *chanter*", "C'est l'inverse : il est postérieur à la loi.", false),
        o("Que le [k] est resté par un accident de dissimilation", "Il n'y a pas de dissimilation dans ce mot.", false),
      ],
    },
    {
      id: "e16",
      niveau: 3,
      notions: ["continuite"],
      type: "qcm",
      question: "Lequel de ces changements est une dissimilation ?",
      options: [
        o("*orphalinus* (de *orphaninus*) donne *orphelin* : un *n* devient *l* parce qu'un autre *n* le suit", "De deux sons semblables, l'un se change en un autre.", true),
        o("*cercher* devient *chercher*", "C'est une assimilation : le premier son s'aligne sur celui de la syllabe suivante.", false),
        o("*berbis* devient *brebis*", "C'est une métathèse : deux sons échangent leur place.", false),
        o("*sapa* devient *saba* puis *sève*", "C'est une évolution régulière et continue.", false),
      ],
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["oral-ecrit"],
      type: "qcm",
      question: "Laquelle de ces formes est une hypercorrection ?",
      options: [
        o("« Il est venu entre vous et je », pour éviter *entre vous et moi*", "On applique à tort la règle du pronom sujet à un cas où il faut le pronom tonique.", true),
        o("« Je vais pu » pour *je vais plus*", "C'est une simple réduction, que la correction rétablit sans excès.", false),
        o("« Legs » prononcé [lɛg]", "C'est une prononciation orthographique, non une hypercorrection.", false),
        o("« Août » écrit avec un accent circonflexe", "C'est une question d'orthographe, non de correction excessive.", false),
      ],
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["causes"],
      type: "vraifaux",
      affirmation: "Selon Dauzat, le passage de *ca* à *tcha* (*cantare* → *chanter*) montre que la « loi du moindre effort » est ambiguë : le mouvement n'est pas plus facile.",
      juste: true,
      pourquoi: "Le mot « effort » désigne tantôt le travail musculaire (qui augmente ici), tantôt l'adaptation aux dispositions des organes. Dauzat retient le second sens et rejette le premier.",
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["histoire-phonetique", "production"],
      type: "qcm",
      question: "Pourquoi la voix chuchotée n'est-elle plus aujourd'hui une objection à la théorie de Helmholtz ?",
      options: [
        o("Le timbre est une propriété du filtre (la bouche), qui agit aussi sur le bruit d'un air turbulent quand les cordes vocales ne vibrent pas", "Le modèle source-filtre rend compte de la voyelle chuchotée : la source change, le filtre reste.", true),
        o("Parce que les voyelles chuchotées n'ont pas de timbre", "Elles en ont : on distingue [i] de [a] en chuchotant.", false),
        o("Parce que la bouche ne joue aucun rôle dans le timbre", "Elle en est la cause principale.", false),
        o("Parce que la théorie de Helmholtz a été abandonnée", "Elle a été précisée et incorporée, non abandonnée.", false),
      ],
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["perception", "notation"],
      type: "qcm",
      question: "Pourquoi un étranger observe-t-il plus mal les sons d'une langue qu'un natif, d'après Dauzat et le chapitre ?",
      options: [
        o("Il perçoit les sons à travers le système de sa propre langue", "C'est le crible phonologique (Troubetzkoï) : la langue maternelle règle l'oreille.", true),
        o("Ses organes de la parole sont différents", "Rien n'appuie cette hypothèse : c'est l'apprentissage qui diffère.", false),
        o("Il n'a pas assez de vocabulaire", "Le vocabulaire n'a rien à voir avec la perception des sons.", false),
        o("Il ne sait pas lire l'alphabet phonétique", "Un natif non plus n'a pas besoin de l'alphabet phonétique pour entendre.", false),
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["ecritures"],
      type: "nombre",
      question: "Combien de lettres comptait l'alphabet phénicien ?",
      reponse: 22,
      pourquoi: "Vingt-deux, toutes des consonnes : les Grecs y ont ajouté les voyelles en réemployant des lettres de sons qu'ils n'avaient pas.",
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["grimm"],
      type: "qcm",
      question: "Qui a formulé la loi du déplacement des consonnes germaniques, dans la seconde édition de sa *Deutsche Grammatik* (1822) ?",
      options: [
        o("Jacob Grimm", "Il a systématisé les correspondances que Rask avait repérées, et leur a donné leur nom.", true),
        o("Karl Verner", "Il a expliqué en 1875 les exceptions à la loi de Grimm.", false),
        o("Franz Bopp", "Il est le fondateur de la grammaire comparée des langues indo-européennes.", false),
        o("Hermann Grassmann", "Il a énoncé en 1863 la loi de dissimilation des aspirées en grec et en sanskrit.", false),
      ],
    },
    {
      id: "e23",
      niveau: 4,
      notions: ["grimm"],
      type: "qcm",
      question: "Que montre la comparaison de *father* et de *brother*, à la lumière de la loi de Verner ?",
      options: [
        o("Que la place de l'accent indo-européen (sanskrit *pitā́* et *bhrā́tā*) a décidé du sonore ou du sourd", "Une fricative sourde devient sonore quand l'accent ne la précède pas immédiatement : l'exception à la loi de Grimm n'est qu'apparente.", true),
        o("Que la loi de Grimm est fausse", "Elle reste vraie, à condition de tenir compte de l'accent.", false),
        o("Que l'anglais est plus ancien que le latin", "Cela n'a aucun rapport.", false),
        o("Que les deux mots n'ont aucune parenté", "Leur ressemblance dans plusieurs langues indo-européennes montre une origine commune.", false),
      ],
    },
    {
      id: "e24",
      niveau: 4,
      notions: ["grimm", "loi"],
      type: "qcm",
      question: "Quelle paire illustre la seconde mutation consonantique (haut-allemand) ?",
      options: [
        o("Anglais *water*, allemand *Wasser*", "Le [t] germanique devient fricative en haut-allemand ; l'anglais n'a pas subi ce changement.", true),
        o("Latin *pater*, anglais *father*", "C'est la première mutation, germanique.", false),
        o("Latin *decem*, anglais *ten*", "C'est aussi la première mutation.", false),
        o("Latin *frater*, anglais *brother*", "C'est la première mutation et la loi de Verner.", false),
      ],
    },
    {
      id: "e25",
      niveau: 4,
      notions: ["traces"],
      type: "qcm",
      question: "Dans les vers d'Homère, des mots comme *oinos* font des hiatus. Quel raisonnement conduit au digamma ?",
      options: [
        o("Si l'on suppose une consonne initiale [w], les vers redeviennent réguliers : elle a donc existé", "C'est une inférence à la meilleure explication, confirmée plus tard par le linéaire B (*wo-no*).", true),
        o("Les vers sont faux, donc Homère ne savait pas écrire", "La conclusion n'a aucun rapport avec les prémisses.", false),
        o("Le digamma est attesté dans toutes les inscriptions classiques", "Il a disparu de l'écriture ionienne ; c'est la métrique qui le révèle.", false),
        o("Le latin *vinum* n'a aucun rapport avec *oinos*", "La ressemblance avec *vinum* soutient l'hypothèse d'un [w] initial.", false),
      ],
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["traces", "notation"],
      type: "qcm",
      question: "Deux sons sont écrits de la même façon en provençal ancien, mais ne riment jamais ensemble. Que peut-on conclure ?",
      options: [
        o("Qu'ils étaient distincts à l'oral : la rime est un test de distinction phonétique", "C'est le cas de l'*e larg* et de l'*e estreit* des troubadours, relevé par Antoine Thomas.", true),
        o("Que l'un des deux est une faute de copie", "Le fait est général, non accidentel.", false),
        o("Que les troubadours rimaient mal", "La régularité du fait montre au contraire une distinction nette.", false),
        o("Qu'on ne peut rien en conclure", "Le raisonnement est précisément ce qui permet de conclure.", false),
      ],
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["traces"],
      type: "qcm",
      question: "Deux évolutions indépendantes (*fel* → *fiel* ; *cantata* → *chantede*). Peut-on dire laquelle est antérieure par la chronologie relative ?",
      options: [
        o("Non : il n'y a aucun rapport d'interdépendance entre elles ; il faut des documents datés", "La chronologie relative suppose que les sons agissent l'un sur l'autre ; ici, rien de tel.", true),
        o("Oui, la diphtongaison précède toujours la sonorisation", "Aucune loi générale ne fixe cet ordre.", false),
        o("Oui, celle qui touche une voyelle est toujours la plus ancienne", "Rien ne justifie une telle règle.", false),
        o("Oui, par la position de l'accent", "L'accent ne les relie pas.", false),
      ],
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["oral-ecrit"],
      type: "qcm",
      question: "Pourquoi l'argument « aucune langue n'existe sans parole, beaucoup existent sans écriture, donc l'écriture est dérivée » demande-t-il une correction depuis Dauzat ?",
      options: [
        o("Parce que des langues entières sont gestuelles (langues des signes) : il faut entendre « parole » comme modalité, non comme voix", "Ce sont des langues naturelles complètes, sans sons (Stokoe, 1960) ; la priorité de l'oral sur l'écrit n'en est pas ébranlée.", true),
        o("Parce que l'écriture est plus ancienne que la parole", "Elle date de quelques millénaires, la parole de bien plus.", false),
        o("Parce que l'écriture n'a aucun effet sur la parole", "Elle en a (prononciations orthographiques).", false),
        o("Parce que l'argument est circulaire", "Il ne l'est pas : ses prémisses sont indépendantes de la conclusion.", false),
      ],
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["causes"],
      type: "qcm",
      question: "Quel argument réfute le mieux l'idée d'une cause « ethnique » ou « héréditaire » de la prononciation ?",
      options: [
        o("Des enfants adoptés très jeunes dans une autre communauté acquièrent la prononciation de leur entourage, sans trace de celle de leurs parents biologiques", "Les sons ne se transmettent pas par la filiation biologique, mais par l'apprentissage.", true),
        o("Toutes les langues ont exactement les mêmes sons", "Les inventaires diffèrent beaucoup.", false),
        o("Les peuples n'ont aucune langue propre", "Il y a bien des langues propres à des groupes ; ce qui est faux est le lien avec le sang.", false),
        o("Les langues changent trop vite pour être héritées", "Ce n'est pas la vitesse qui compte, mais le mode de transmission.", false),
      ],
    },
    {
      id: "e30",
      niveau: 5,
      notions: ["continuite", "causes"],
      type: "qcm",
      question: "La dissimilation semble contredire le principe de continuité (elle saute d'un son à un autre). Quelle est la meilleure analyse moderne ?",
      options: [
        o("Elle résulte souvent d'une hypercorrection de l'auditeur (Ohala) : la continuité vaut pour l'articulation, mais l'interprétation par l'auditeur peut sauter", "La production est graduelle ; la perception, elle, opère par catégories : un changement discontinu côté auditeur est possible.", true),
        o("Elle prouve que le principe de continuité est faux dans tous les cas", "Il reste vrai pour les changements articulatoires réguliers.", false),
        o("Elle est due à l'écriture", "Elle existe aussi dans des langues orales.", false),
        o("Elle est l'effet de la loi du moindre effort musculaire", "Dauzat et la linguistique moderne ont écarté cette explication.", false),
      ],
    },
    {
      id: "e31",
      niveau: 5,
      notions: ["loi", "causes"],
      type: "qcm",
      question: "On observe un changement phonétique qui avance mot par mot (diffusion lexicale, Wang 1969). Que peut-on en dire au sujet du principe de constance ?",
      options: [
        o("Qu'il vaut comme principe de méthode, mais qu'il n'est pas toujours une description exacte du déroulement : certains changements touchent les mots progressivement", "On le garde comme exigence de recherche (chercher une cause à toute exception), sans en faire un dogme.", true),
        o("Qu'il est faux dans tous les cas", "Beaucoup de changements sont bien réguliers.", false),
        o("Qu'il est prouvé par la diffusion lexicale", "Celle-ci le nuance plutôt qu'elle ne le prouve.", false),
        o("Que la linguistique n'est pas une science", "Une régularité avec exceptions expliquées reste scientifique.", false),
      ],
    },
    {
      id: "e32",
      niveau: 5,
      notions: ["causes", "histoire-phonetique"],
      type: "qcm",
      question: "Max Müller tenait l'altération phonétique pour une « corruption ». Quelle objection néo-grammairienne est la plus forte ?",
      options: [
        o("Le changement de sons est régulier, permanent et normal ; ce qui s'use est refait par de nouvelles formations, donc il n'y a pas de dépérissement de la langue", "Une langue n'est jamais à un moment plus parfaite qu'à un autre : elle se renouvelle sans cesse.", true),
        o("Les langues ne changent jamais", "Elles changent sans cesse.", false),
        o("La corruption est réelle mais utile", "Le terme suppose un jugement de valeur que les linguistes écartent.", false),
        o("Müller n'a jamais parlé de corruption", "Dauzat cite précisément le passage.", false),
      ],
    },
    {
      id: "e33",
      niveau: 5,
      notions: ["notation", "perception"],
      type: "vraifaux",
      affirmation: "Une transcription qui note un seul symbole par phonème, entre barres obliques, est une transcription étroite.",
      juste: false,
      pourquoi: "Un symbole par phonème entre barres obliques est une transcription large (phonémique) ; la transcription étroite note aussi les variantes de détail, entre crochets.",
    },
    {
      id: "e34",
      niveau: 5,
      notions: ["histoire-phonetique", "notation"],
      type: "nombre",
      question: "En quelle année Paul Passy fonde-t-il l'association qui deviendra l'Association phonétique internationale ?",
      reponse: 1886,
      pourquoi: "En 1886 ; elle prend le nom d'Association phonétique internationale en 1897, et une première version de l'alphabet date de 1888.",
    },
    {
      id: "e35",
      niveau: 5,
      notions: ["accent", "classement"],
      type: "qcm",
      question: "Dans quel cas parle-t-on de **hiatus** plutôt que de diphtongue ?",
      options: [
        o("Quand deux voyelles voisines appartiennent à des syllabes différentes (*pa-ys*, *ha-ïr*)", "La diphtongue réunit deux voyelles dans une même syllabe ; l'hiatus les sépare.", true),
        o("Quand une voyelle est nasale", "La nasalité n'a rien à voir.", false),
        o("Quand une voyelle est accentuée", "L'accent n'est pas le critère.", false),
        o("Quand une consonne est mouillée", "C'est un autre phénomène.", false),
      ],
    },
    {
      id: "e36",
      niveau: 5,
      notions: ["accent", "causes"],
      type: "vraifaux",
      affirmation: "Selon la linguistique moderne, il est prouvé que les langues anciennes étaient plus « musicales » que les langues modernes, parce qu'elles avaient un accent de hauteur.",
      juste: false,
      pourquoi: "Le grec ancien avait bien un accent de hauteur, mais le japonais ou le mandarin en ont aujourd'hui ; toute langue a une intonation. L'impression de « chanter » est relative à celui qui écoute.",
    },
  ],
};
