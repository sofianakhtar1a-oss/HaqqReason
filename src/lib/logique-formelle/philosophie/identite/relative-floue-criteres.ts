import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const relativeFloueCriteres: Chapitre = {
  id: "relative-floue-criteres",
  titre: "Identité relative, identité floue et critères d'identité",
  resume:
    "La question « le même quoi ? » : concepts sortaux, noms comptables et noms de masse, sortaux de substance et de phase ; les critères d'identité (Frege et les directions, le principe de Hume, l'extension des ensembles, Quine, Davidson et les événements, critères à un et à deux niveaux) ; la thèse de dépendance sortale de Wiggins ; l'identité relative de Geach et ses critiques ; l'argument d'Evans contre l'identité floue et les réponses (Lewis, Parsons, Williamson) ; le problème des multiples (le nuage d'Unger, les mille et un chats) ; le vague et le sorite appliqués à l'identité.",
  notions: [
    { id: "sortal", nom: "Le même quoi ? Concepts sortaux" },
    { id: "substance-phase", nom: "Sortaux de substance et sortaux de phase ; noms de masse" },
    { id: "criteres", nom: "Critères d'identité : Frege, Hume, ensembles, événements" },
    { id: "niveaux", nom: "Critères à un niveau et à deux niveaux ; « pas d'entité sans identité »" },
    { id: "wiggins", nom: "Wiggins : la dépendance sortale" },
    { id: "geach", nom: "Geach : l'identité relative et ses critiques" },
    { id: "evans", nom: "L'argument d'Evans contre l'identité floue" },
    { id: "reponses-evans", nom: "Les réponses à Evans : Lewis, Parsons, Williamson" },
    { id: "multiples", nom: "Le problème des multiples" },
    { id: "sorite", nom: "Le sorite de l'identité" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "sortal",
      titre: "« Le même quoi ? »",
      blocs: [
        {
          b: "p",
          t: "Tu montres un bijou en or et tu demandes : « est-ce la même chose qu'hier ? » Il a été fondu ce matin et refait en bague. Est-ce **le même or** ? Oui. Est-ce **le même bijou** ? Non : hier c'était un bracelet. La réponse dépend de ce que tu entends par « chose ». Pour beaucoup de philosophes, la question « a est-il le même que b ? » n'est pas complète tant qu'on ne précise pas **le même quoi**.",
        },
        {
          b: "def",
          titre: "concept sortal",
          t: "Un **concept sortal** (de l'anglais *sort*, « sorte », d'après l'usage de Locke) est un concept qui permet de **compter** les choses qui tombent sous lui et de **réidentifier** chacune d'elles à travers le temps : « cheval », « arbre », « bague », « personne ». « Rouge », « eau », « lourd » ne sont pas sortaux : on ne sait pas combien il y a de « rouges » dans une pièce, ni quand un « rouge » reste le même. Le mot a été rendu courant par Peter Strawson (*Individuals*, 1959) et David Wiggins.",
        },
        {
          b: "p",
          t: "Un concept sortal dit ce qu'**est** une chose, pas seulement ce qu'elle a. Il répond à la question « qu'est-ce que c'est ? », non à la question « comment est-ce ? ». Cette distinction remonte à Aristote, pour qui la première question d'une chose est son *ti esti* (« ce qu'elle est »), à laquelle répondent l'espèce et le genre.",
        },
        {
          b: "rem",
          titre: "La question « mā huwa ? » de la manṭiq",
          t: "La logique arabe classique distingue plusieurs questions qu'on peut poser sur une chose : « est-elle ? » (*hal*), « qu'est-ce que c'est ? » (*mā huwa*), « laquelle est-ce ? » (*ayyu shayʾin*), « pourquoi ? » (*lima*). À la question *mā huwa* répond la **quiddité** (*māhiyya*) : l'espèce ou le genre, par exemple « un homme ». C'est exactement le rôle du concept sortal : dire ce qu'est la chose, ce qui fixe ce qui compte comme une chose de cette sorte. Les universaux qui répondent à ces questions sont exposés dans le chapitre « Les cinq universaux » de la logique « La logique arabe classique (manṭiq) ».",
        },
        {
          b: "retenir",
          t: [
            "« Le même quoi ? » : le même or, mais pas le même bijou.",
            "Un concept sortal permet de compter et de réidentifier ; il dit ce qu'est la chose (*ti esti*, *mā huwa*).",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "substance-phase",
      titre: "Sortaux de substance, sortaux de phase, noms de masse",
      blocs: [
        {
          b: "p",
          t: "Tous les concepts sortaux ne jouent pas le même rôle. Wiggins distingue ceux qui disent ce qu'une chose est **pendant toute son existence** et ceux qui ne s'appliquent à elle que **pendant une partie** de son existence.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sortal de substance", t: "« Homme », « chêne », « papillon » : une chose qui tombe sous ce concept ne peut cesser d'y tomber sans cesser d'exister. Le sortal de substance fixe les conditions de **persistance** : un homme cesse d'exister quand il meurt, non quand il quitte un métier." },
            { titre: "Sortal de phase", t: "« Enfant », « étudiant », « chenille », « ministre » : une chose tombe sous ce concept pendant une phase de son existence, puis cesse d'y tomber sans cesser d'exister. L'enfant devient adulte, la chenille papillon. Un sortal de phase compte des choses, mais ne dit pas quand elles cessent d'être." },
            { titre: "Nom de masse", t: "« Eau », « or », « argile » : on ne compte pas l'eau, on la mesure (un litre, deux litres). Les noms de masse ne sont pas des sortaux. On peut pourtant parler de « la même eau » ou du « même or » : la même quantité de matière, au sens où ce sont les mêmes parties." },
          ],
        },
        {
          b: "ex",
          titre: "La chenille et le papillon",
          t: "« Cette chenille est le même animal que ce papillon » est vrai : l'animal persiste à travers la métamorphose. « Cette chenille est la même chenille que ce papillon » n'a pas de sens : le papillon n'est pas une chenille. « Chenille » est un sortal de phase ; « insecte » ou le nom de l'espèce est le sortal de substance qui donne les conditions de persistance.",
        },
        {
          b: "retenir",
          t: [
            "Sortal de substance : vaut pour toute l'existence de la chose et fixe sa persistance (homme, chêne).",
            "Sortal de phase : vaut pour une partie de son existence (enfant, chenille, ministre).",
            "Nom de masse : on mesure, on ne compte pas (eau, or) ; « la même eau » = la même quantité de matière.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "criteres",
      titre: "Les critères d'identité",
      blocs: [
        {
          b: "p",
          t: "Un **critère d'identité** pour une sorte de choses dit à quelles conditions deux choses de cette sorte sont la même. Le modèle en est venu des mathématiques, avec Frege.",
        },
        {
          b: "ex",
          titre: "Frege : les directions des droites (Les Fondements de l'arithmétique, 1884, §§ 62-64)",
          t: [
            "Qu'est-ce que la direction d'une droite ? Frege ne la définit pas directement : il dit quand deux directions sont la même. **La direction de la droite a est identique à la direction de la droite b si et seulement si a est parallèle à b.**",
            "La relation de parallélisme entre droites (une relation d'équivalence) sert à dire quand deux objets d'une autre sorte, les directions, sont identiques. Frege fait de même pour les nombres : le nombre des F est identique au nombre des G si et seulement si les F et les G peuvent être mis en correspondance un à un. Il attribue l'idée à Hume ; on l'appelle depuis le **principe de Hume**.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Les ensembles", t: "Deux ensembles sont identiques si et seulement s'ils ont exactement les mêmes éléments (axiome d'**extensionnalité**). C'est le critère d'identité le plus net qui soit : il suffit de vérifier les éléments." },
            { titre: "Les événements (Davidson, 1969)", t: "Donald Davidson propose : deux événements sont identiques s'ils ont exactement les mêmes causes et les mêmes effets. Quine (1985) lui objecte que le critère est **circulaire** (les causes et les effets sont eux-mêmes des événements, qu'il faudrait déjà savoir identifier) ; Davidson accepte alors le critère de Quine : même région de l'espace-temps." },
            { titre: "Les personnes", t: "Les critères proposés (continuité psychologique, corps, organisme) font l'objet des chapitres « L'identité personnelle : mémoire, corps, cerveau, animal » et « Parfit : fission, téléportation et ce qui compte »." },
          ],
        },
        {
          b: "rem",
          titre: "Le problème de César",
          t: "Frege lui-même voit une limite à sa méthode (§ 66) : le critère dit quand deux directions sont la même, mais il ne dit pas si une direction pourrait être identique à un objet d'une autre sorte, par exemple à Jules César. On sait comparer les directions entre elles, non savoir si César est une direction. On appelle cette difficulté le **problème de César** : un critère d'identité ne suffit pas à fixer ce qu'est une sorte d'objets.",
        },
        {
          b: "retenir",
          t: [
            "Frege : la direction de a = la direction de b ssi a est parallèle à b ; le nombre des F = le nombre des G ssi correspondance un à un (principe de Hume).",
            "Ensembles : mêmes éléments. Événements : mêmes causes et effets (Davidson), objection de circularité (Quine).",
            "Problème de César : un critère d'identité ne dit pas tout ce qu'est un objet.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "niveaux",
      titre: "« Pas d'entité sans identité » ; critères à un et à deux niveaux",
      blocs: [
        {
          b: "p",
          t: "Willard Van Orman Quine a fait des critères d'identité une exigence de méthode : **pas d'entité sans identité** (*no entity without identity*). On ne doit admettre une sorte d'objets dans son ontologie que si l'on sait dire quand deux d'entre eux sont le même. C'est pourquoi Quine se méfie des « propriétés » et des « significations » : quand deux propriétés sont-elles la même ? quand deux mots ont-ils la même signification ? Faute de critère clair, il refuse de les compter parmi les objets.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "On ne doit admettre une sorte d'entités que si l'on dispose d'un critère d'identité pour elles. (principe de Quine)",
            "On ne dispose pas d'un critère d'identité clair pour les significations (quand deux phrases disent-elles « la même chose » ?). (prémisse)",
            "Donc on ne doit pas admettre les significations comme entités. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Les critères n'ont pas tous la même forme. On distingue (E. J. Lowe, *Kinds of Being*, 1989 ; Timothy Williamson, *Identity and Discrimination*, 1990) les critères à **deux niveaux** et ceux à **un niveau**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Critère à deux niveaux", t: "L'identité d'objets d'une sorte est fixée par une relation entre objets d'**une autre** sorte. Les directions par le parallélisme des droites ; les nombres par la correspondance entre concepts. On n'a pas besoin de connaître les directions pour appliquer le critère : on regarde les droites." },
            { titre: "Critère à un niveau", t: "L'identité d'objets d'une sorte est fixée par une relation entre ces **mêmes** objets. Pour les ensembles : x = y ssi x et y ont les mêmes éléments. Pour les corps qui persistent : x à un moment est y à un autre moment ssi une chaîne continue d'états les relie. Le critère suppose qu'on sait déjà repérer les objets de la sorte." },
          ],
        },
        {
          b: "piege",
          titre: "Un critère n'est pas une définition de l'identité",
          t: "Le critère d'identité des directions ne définit pas l'identité, qui reste la même relation pour tous les objets ; il dit quelle relation, entre d'autres choses, **garantit** que deux directions sont identiques. Dire que les personnes ont un critère d'identité psychologique, ce n'est pas dire que l'identité des personnes est une identité « psychologique » d'une autre nature.",
        },
        {
          b: "retenir",
          t: [
            "Quine : pas d'entité sans identité ; d'où sa méfiance envers les propriétés et les significations.",
            "Deux niveaux : l'identité des F par une relation entre des G (directions et droites). Un niveau : par une relation entre les F eux-mêmes (ensembles et éléments).",
            "Un critère garantit l'identité, il ne redéfinit pas la relation d'identité.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "wiggins",
      titre: "Wiggins : l'identité est absolue, ses conditions dépendent de la sorte",
      blocs: [
        {
          b: "p",
          t: "David Wiggins (« Identity and Spatio-Temporal Continuity », 1967 ; *Sameness and Substance*, 1980, repris en 2001 sous le titre *Sameness and Substance Renewed*) défend deux thèses qu'il faut tenir ensemble.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'identité est absolue", t: "Il n'y a qu'une relation d'identité, la même pour tout : réflexive, symétrique, transitive, obéissant à la loi de Leibniz. Wiggins rejette la thèse de la **relativité** de l'identité (la thèse que x pourrait être le même F que y sans être le même G que y)." },
            { titre: "La dépendance sortale", t: "Mais **pour que** a soit identique à b, il faut qu'il y ait un concept sortal F tel que a soit le même F que b. On ne peut pas trancher une question d'identité sans savoir sous quelle sorte tombent les choses : c'est la sorte qui fournit les conditions de persistance et de comptage." },
          ],
        },
        {
          b: "p",
          t: "Wiggins reprend ainsi l'intuition de Locke, pour qui la condition d'identité dépend de ce qu'est la chose (une masse, un vivant, une personne), sans en tirer que l'identité se dit en plusieurs sens. « Le même or, mais pas le même bijou » ne décrit pas une seule chose qui serait à la fois identique et non identique : il décrit **deux** choses, l'or (qui demeure) et le bijou (qui a cessé d'exister et a été remplacé par une bague), qui occupaient le même lieu.",
        },
        {
          b: "ex",
          titre: "L'or et le bijou, selon Wiggins",
          t: "Hier, un morceau d'or constituait un bracelet. Aujourd'hui, le même morceau d'or constitue une bague. Il y a trois objets : le morceau d'or, le bracelet, la bague. Le morceau d'or d'hier est identique, absolument, au morceau d'or d'aujourd'hui ; le bracelet n'est identique à rien d'aujourd'hui. La relation entre le bracelet et l'or est la **constitution**, qui n'est pas l'identité (voir « Changer et durer : persistance, navire de Thésée et constitution »).",
        },
        {
          b: "retenir",
          t: [
            "Wiggins : l'identité est absolue (une seule relation), mais elle dépend d'un sortal : a = b suppose un F tel que a soit le même F que b.",
            "« Même or, pas même bijou » : deux objets (l'or, le bijou), non une identité relative.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "geach",
      titre: "Geach : l'identité relative",
      blocs: [
        {
          b: "p",
          t: "Peter Geach (*Reference and Generality*, 1962 ; « Identity », 1967) va plus loin que Wiggins. Pour lui, il n'y a pas de relation d'identité **absolue** : on ne dit jamais avec sens « x est identique à y » tout court, on dit toujours « x est le même F que y ». Et il peut arriver que x soit le même F que y sans être le même G que y.",
        },
        {
          b: "def",
          titre: "identité relative",
          t: "La thèse de l'**identité relative** soutient que (1) l'identité est toujours relative à un concept sortal (« le même F ») et (2) qu'il existe des cas où x est le même F que y sans être le même G que y, alors que x et y sont tous deux des G. La seconde clause est ce qui distingue Geach de Wiggins.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les cas invoqués", t: "Une rivière qui coule : est-ce le même fleuve qu'hier ? oui ; la même eau ? non. Un fonctionnaire qui exerce deux charges : la même personne, deux fonctionnaires ? Une même suite de lettres écrite deux fois : le même mot, mais pas la même inscription. Geach voit dans tous ces cas une même chose qui est « la même » selon un concept et non selon un autre." },
            { titre: "La réponse des absolutistes (Perry, 1970)", t: "John Perry (« The Same F », 1970) répond que chaque cas s'analyse sans identité relative : « x est le même F que y » veut dire « x est un F, y est un F, et x = y ». Le fleuve d'hier est le fleuve d'aujourd'hui ; l'eau d'hier n'est pas l'eau d'aujourd'hui : il y a deux sortes d'objets distincts, non deux identités. Dans le cas du mot, le mot (type) et l'inscription (occurrence) sont deux objets." },
          ],
        },
        {
          b: "p",
          t: "Le prix de l'identité relative est élevé : si x peut être le même F que y sans être le même G, alors « être le même F » n'obéit pas à la loi de Leibniz sans restriction (sinon, en substituant y à x dans « x est le même G que x », on obtiendrait « x est le même G que y »). Geach accepte de restreindre la loi de Leibniz aux propriétés que le langage peut exprimer pour la sorte considérée. Beaucoup de logiciens jugent cette restriction trop coûteuse.",
        },
        {
          b: "rem",
          titre: "Une application théologique",
          t: "Des philosophes chrétiens, notamment Peter van Inwagen (« And Yet They Are Not Three Gods But One God », 1988), ont utilisé l'identité relative pour formuler la doctrine de la Trinité sans contradiction apparente : le Père et le Fils seraient le même **être** (le même Dieu) sans être la même **personne**. Cet usage, et les objections qu'on lui fait, sont exposés dans le chapitre « Identité et théologie : unicité, attributs, Trinité ».",
        },
        {
          b: "retenir",
          t: [
            "Geach : pas d'identité absolue ; x peut être le même F que y sans être le même G.",
            "Perry (1970) : chaque cas s'analyse comme « x est un F, y est un F, x = y » : deux objets, pas deux identités.",
            "Coût : restreindre la loi de Leibniz.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "evans",
      titre: "Peut-il y avoir des objets flous ? L'argument d'Evans",
      blocs: [
        {
          b: "p",
          t: "Beaucoup d'objets ont des contours imprécis : un nuage, une montagne, le Sahara. Où finit la montagne, où commence la plaine ? Certains en concluent que le **monde lui-même** contient des objets vagues, et qu'il peut être **indéterminé** si un objet est identique à un autre. Gareth Evans, dans un article d'une page (« Can There Be Vague Objects? », *Analysis*, 1978), propose une preuve que l'identité ne peut pas être indéterminée.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Supposons qu'il soit indéterminé si a est identique à b. (hypothèse)",
            "Alors b a la propriété « être tel qu'il est indéterminé s'il est identique à a ». (de 1)",
            "Mais a n'a pas cette propriété : il est parfaitement déterminé que a est identique à a. (réflexivité)",
            "Donc a et b diffèrent par une propriété : par la loi de Leibniz, a n'est pas identique à b. (de 2 et 3)",
            "Il est donc déterminé que a n'est pas b, ce qui contredit l'hypothèse. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "La structure de l'argument rappelle celle de la nécessité de l'identité (voir « Identité, nécessité et référence : de Frege à Kripke ») : on prend une propriété « de second niveau » (être nécessairement identique à a, être indéterminément identique à a) et l'on applique la loi de Leibniz. Si l'argument est correct, l'identité est toujours déterminée : si un énoncé d'identité semble vague, le vague vient des **noms** que nous employons, non des objets.",
        },
        {
          b: "retenir",
          t: [
            "Evans (1978) : si a et b étaient indéterminément identiques, b aurait une propriété que a n'a pas ; donc a ≠ b ; donc l'identité n'est pas indéterminée.",
            "Même structure que la preuve de la nécessité de l'identité.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "reponses-evans",
      titre: "Les réponses à Evans",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Lewis (1988) : le vague est dans le langage", t: "David Lewis (« Vague Identity: Evans Misunderstood », 1988) soutient qu'Evans voulait justement réduire à l'absurde l'idée de vague dans les choses. Le vague tient à nos mots : « la montagne » est un nom imprécis, qui pourrait désigner plusieurs agrégats de roches légèrement différents, sans qu'aucun choix ne soit fixé. « La montagne est cet agrégat » est indéterminé parce que la **référence** du nom l'est, non parce qu'un objet serait à moitié identique à un autre." },
            { titre: "Parsons (2000) : des objets vraiment indéterminés", t: "Terence Parsons (*Indeterminate Identity*, 2000) défend au contraire des objets indéterminés. Il conteste l'étape 4 : dans une logique à trois valeurs (vrai, faux, indéterminé), la loi de Leibniz ne permet pas de passer de « b a la propriété, a ne l'a pas » à « a ≠ b » de façon **déterminée** ; la contraposition n'y vaut pas sans restriction." },
            { titre: "Williamson (1994) : l'épistémicisme", t: "Pour Timothy Williamson (*Vagueness*, 1994), le vague est une forme d'**ignorance** : il y a une frontière précise entre la montagne et la plaine, et une identité déterminée, mais nous ne pouvons pas savoir où elle passe. L'argument d'Evans est correct, et ne choque plus : le monde est net, notre savoir est flou." },
          ],
        },
        {
          b: "p",
          t: "Ces trois positions reprennent les grandes théories du vague (supervaluation, logiques à plusieurs valeurs, épistémicisme), exposées dans le chapitre « Le vague et les degrés » de la logique « Logique floue ». La question de l'identité en est un cas test : celui qui admet des objets flous doit dire ce qui ne va pas dans la preuve d'Evans.",
        },
        {
          b: "retenir",
          t: [
            "Lewis : le vague est dans la référence des noms, non dans les choses.",
            "Parsons : objets indéterminés ; en logique à trois valeurs, l'étape de la loi de Leibniz ne donne pas un résultat déterminé.",
            "Williamson : frontières nettes mais inconnues ; l'argument d'Evans est correct.",
          ],
        },
      ],
    },
    // ───────────────────────────── 9
    {
      id: "multiples",
      titre: "Le problème des multiples",
      blocs: [
        {
          b: "p",
          t: "Peter Unger (« The Problem of the Many », 1980) a tiré du vague une conséquence étrange sur le **nombre** des choses.",
        },
        {
          b: "ex",
          titre: "Le nuage d'Unger",
          t: [
            "Un nuage est un ensemble de gouttelettes, plus dense au centre, plus clairsemé au bord. Il y a beaucoup de manières de tracer sa frontière : avec ou sans telle gouttelette du bord. Chaque agrégat de gouttelettes ainsi délimité est un aussi bon candidat que les autres pour être « le nuage ».",
            "Alors : ou bien chacun de ces agrégats est un nuage, et il y a des millions de nuages là où nous en voyons un ; ou bien aucun n'est un nuage, et il n'y a pas de nuage du tout. Unger choisit la seconde branche : il n'y a, à proprement parler, ni nuages, ni pierres, ni personnes.",
          ],
        },
        {
          b: "ex",
          titre: "Les mille et un chats (Geach)",
          t: "Geach (*Reference and Generality*, 3e éd., 1980) présente une version avec un chat, Tibbles, assis sur un paillasson. Tibbles a, disons, mille poils. Soit c le chat entier, et pour chaque poil n, soit c-n ce qui reste du chat quand on ne compte pas ce poil. Chacun des c-n est un chat (un chat qui perdrait ce poil resterait un chat) ; ils sont tous distincts. Il y a donc mille et un chats sur le paillasson. Absurde.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Lewis (1993) : beaucoup, mais presque un", t: "Dans « Many, but Almost One », Lewis propose deux réponses. La première (superévaluation) : « il y a exactement un chat sur le paillasson » est vrai sous toute manière admissible de préciser le mot « chat », même si aucun candidat n'est déterminément le chat. La seconde : les candidats se recouvrent presque entièrement ; ils sont « presque identiques », et l'on compte par presque-identité." },
            { titre: "La constitution", t: "D'autres répondent que le chat n'est identique à aucun agrégat de matière : il est **constitué** par l'un ou l'autre, et il n'y a qu'un chat. Le problème se déplace vers la relation de constitution (voir « Changer et durer : persistance, navire de Thésée et constitution »)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Unger (1980) : beaucoup de candidats également bons pour être « le nuage » ; donc des millions de nuages ou aucun.",
            "Geach : mille et un chats sur le paillasson.",
            "Réponses : superévaluation et presque-identité (Lewis 1993), constitution.",
          ],
        },
      ],
    },
    // ───────────────────────────── 10
    {
      id: "sorite",
      titre: "Le sorite de l'identité",
      blocs: [
        {
          b: "p",
          t: "Le paradoxe du tas, ou **sorite** (Eubulide de Milet), part d'un principe de tolérance : retirer un grain à un tas laisse un tas. En répétant, on arrive à dire qu'un seul grain, ou aucun, fait un tas. Sa forme générale et les réponses qu'on lui fait sont dans le chapitre « Le vague et les degrés » de la logique « Logique floue ». Il a une version qui porte sur l'identité.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Remplacer une seule planche d'un navire laisse le même navire. (principe de tolérance)",
            "Le navire après n remplacements est le même que le navire après n + 1 remplacements, quel que soit n. (de 1)",
            "Par transitivité, le navire dont toutes les planches ont été remplacées est le même que le navire d'origine. (de 2)",
            "Or, si l'on avait remplacé toutes les planches d'un coup, on aurait dit : un autre navire. (intuition)",
          ],
        },
        {
          b: "p",
          t: "Ici la transitivité de l'identité semble se retourner contre nous. Trois attitudes : accepter la conclusion (le navire reste le même, pourvu que les remplacements soient graduels : la continuité compte plus que la matière) ; nier le principe de tolérance (un seul remplacement, à un moment précis mais inconnu, fait passer à un autre navire : c'est l'épistémicisme) ; dire qu'il est indéterminé, entre certaines étapes, si c'est le même navire (ce qui demande de répondre à Evans). Le cas du navire est repris en détail dans « Changer et durer : persistance, navire de Thésée et constitution », et celui des personnes (remplacer peu à peu les cellules du cerveau) dans « Parfit : fission, téléportation et ce qui compte ».",
        },
        {
          b: "retenir",
          t: [
            "Sorite de l'identité : un remplacement laisse le même navire ; par transitivité, tous les remplacements aussi.",
            "Réponses : accepter (la continuité compte), nier la tolérance (épistémicisme), indétermination (contre Evans).",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    { id: "e01", niveau: 1, notions: ["sortal"], type: "qcm", question: "Lequel de ces concepts est un concept sortal ?",
      options: [
        o("« Cheval »", "On peut compter les chevaux et réidentifier chacun d'eux.", true),
        o("« Rouge »", "On ne sait pas combien il y a de « rouges » dans une pièce."),
        o("« Eau »", "C'est un nom de masse : on la mesure, on ne la compte pas."),
        o("« Lourd »", "C'est une qualité, non une sorte de chose."),
      ] },
    { id: "e02", niveau: 1, notions: ["sortal"], type: "vraifaux", affirmation: "Un bracelet en or fondu et refait en bague : c'est le même or, mais pas le même bijou.", juste: true,
      pourquoi: "La quantité d'or demeure ; le bracelet a cessé d'exister et une bague l'a remplacé. D'où la question « le même quoi ? »." },
    { id: "e03", niveau: 1, notions: ["substance-phase"], type: "qcm", question: "« Enfant » est :",
      options: [
        o("un sortal de phase", "Une personne tombe sous ce concept pendant une partie de son existence, puis cesse d'y tomber sans cesser d'exister.", true),
        o("un sortal de substance", "On ne cesse pas d'exister en cessant d'être un enfant."),
        o("un nom de masse", "On compte les enfants."),
        o("une qualité", "C'est une sorte de chose, pour une période de sa vie."),
      ] },
    { id: "e04", niveau: 1, notions: ["criteres"], type: "qcm", question: "Selon Frege, la direction de la droite a est identique à la direction de la droite b si et seulement si :",
      options: [
        o("a est parallèle à b", "Le parallélisme, relation d'équivalence entre droites, fixe l'identité des directions.", true),
        o("a est perpendiculaire à b", "Deux droites perpendiculaires n'ont pas la même direction."),
        o("a et b ont la même longueur", "Les droites n'ont pas de longueur, et la longueur ne fixe pas la direction."),
        o("a = b", "Deux droites distinctes peuvent avoir la même direction."),
      ] },
    { id: "e05", niveau: 1, notions: ["criteres"], type: "vraifaux", affirmation: "Deux ensembles sont identiques si et seulement s'ils ont exactement les mêmes éléments.", juste: true,
      pourquoi: "C'est l'axiome d'extensionnalité, le critère d'identité le plus net qui soit." },
    { id: "e06", niveau: 1, notions: ["niveaux"], type: "qcm", question: "Que signifie la maxime de Quine « pas d'entité sans identité » ?",
      options: [
        o("On ne doit admettre une sorte d'objets que si l'on sait dire quand deux d'entre eux sont le même", "Il faut un critère d'identité pour pouvoir compter les objets de cette sorte.", true),
        o("Toute chose est identique à elle-même", "C'est la réflexivité, non la maxime de Quine."),
        o("L'identité est une entité", "La maxime ne fait pas de l'identité une chose."),
        o("Il n'existe aucune entité", "Quine admet des objets physiques et des ensembles."),
      ] },
    { id: "e07", niveau: 1, notions: ["evans"], type: "qcm", question: "Que veut montrer Gareth Evans dans son article de 1978 ?",
      options: [
        o("Que l'identité ne peut pas être indéterminée", "Si a et b étaient indéterminément identiques, la loi de Leibniz montrerait qu'ils sont distincts.", true),
        o("Que les nuages n'existent pas", "C'est la thèse d'Unger."),
        o("Que l'identité est relative", "C'est la thèse de Geach."),
        o("Que les noms propres sont rigides", "C'est la thèse de Kripke."),
      ] },
    { id: "e08", niveau: 1, notions: ["multiples"], type: "qcm", question: "Combien de chats y a-t-il sur le paillasson dans le raisonnement de Geach, si Tibbles a mille poils ?",
      options: [
        o("Mille et un, selon le raisonnement, ce qui est absurde", "Le chat entier, plus un « chat » pour chaque poil qu'on laisse de côté.", true),
        o("Un seul, selon le raisonnement", "Le raisonnement conclut à mille et un ; c'est sa conclusion qu'on juge absurde."),
        o("Mille", "Il faut ajouter le chat entier."),
        o("Aucun", "C'est la conclusion d'Unger pour les nuages, non le compte de Geach."),
      ] },
    // ── niveau 2
    { id: "e09", niveau: 2, notions: ["sortal", "substance-phase"], type: "qcm", question: "« Cette chenille est le même animal que ce papillon. » Pourquoi la phrase est-elle vraie alors que « la même chenille que ce papillon » ne l'est pas ?",
      options: [
        o("« Animal » est le sortal de substance qui fixe la persistance ; « chenille » est un sortal de phase", "L'animal persiste à travers la métamorphose ; le papillon n'est pas une chenille.", true),
        o("Parce que la chenille et le papillon sont deux animaux", "C'est le même animal."),
        o("Parce que « animal » est un nom de masse", "On compte les animaux."),
        o("Parce que l'identité est relative", "La différence tient aux concepts employés, non à une identité relative."),
      ] },
    { id: "e10", niveau: 2, notions: ["substance-phase"], type: "qcm", question: "« La même eau coule dans ce fleuve qu'hier. » Que signifie « la même eau » ?",
      options: [
        o("La même quantité de matière, les mêmes parties", "« Eau » est un nom de masse : « la même eau » désigne les mêmes parties.", true),
        o("Le même fleuve", "Le fleuve peut être le même avec une autre eau."),
        o("Une eau de même composition chimique", "Ce serait une identité qualitative."),
        o("Rien du tout, car un nom de masse n'admet pas « le même »", "On peut dire « la même eau » au sens des mêmes parties."),
      ] },
    { id: "e11", niveau: 2, notions: ["criteres"], type: "qcm", question: "Le principe de Hume, tel que Frege l'énonce, dit que :",
      options: [
        o("le nombre des F est le nombre des G si et seulement si les F et les G peuvent être mis en correspondance un à un", "C'est un critère d'identité pour les nombres, à deux niveaux.", true),
        o("l'identité personnelle est une fiction", "C'est une thèse de Hume sur le moi, différente du principe de Hume de Frege."),
        o("deux ensembles sont identiques s'ils ont les mêmes éléments", "C'est l'extensionnalité."),
        o("deux événements sont identiques s'ils ont les mêmes causes", "C'est le critère de Davidson."),
      ] },
    { id: "e12", niveau: 2, notions: ["criteres"], type: "qcm", question: "Quelle objection Quine fait-il au critère d'identité des événements proposé par Davidson (mêmes causes, mêmes effets) ?",
      options: [
        o("Il est circulaire : les causes et les effets sont des événements qu'il faudrait déjà savoir identifier", "Davidson accepte ensuite le critère de Quine : même région de l'espace-temps.", true),
        o("Les événements n'ont pas de causes", "Quine ne le soutient pas."),
        o("Deux événements ne sont jamais identiques", "Quine admet des identités d'événements."),
        o("Le critère est trop précis", "L'objection porte sur la circularité, non sur la précision."),
      ] },
    { id: "e13", niveau: 2, notions: ["niveaux"], type: "qcm", question: "Le critère « x = y ssi x et y ont les mêmes éléments », pour les ensembles, est un critère :",
      options: [
        o("à un niveau", "L'identité des ensembles est fixée par une relation qui porte sur les ensembles eux-mêmes (avoir les mêmes éléments).", true),
        o("à deux niveaux", "Ce serait le cas si l'identité des ensembles était fixée par une relation entre objets d'une autre sorte, comme les directions par les droites."),
        o("circulaire", "Il n'est pas circulaire : il renvoie aux éléments."),
        o("relatif", "Il ne relativise pas l'identité."),
      ] },
    { id: "e14", niveau: 2, notions: ["wiggins"], type: "vraifaux", affirmation: "Wiggins soutient que x peut être le même F que y sans être le même G que y, alors que x et y sont tous deux des G.", juste: false,
      pourquoi: "C'est la thèse de Geach (identité relative), que Wiggins rejette. Wiggins tient l'identité pour absolue ; il soutient seulement qu'elle dépend d'un concept sortal." },
    { id: "e15", niveau: 2, notions: ["geach"], type: "qcm", question: "Selon Perry (1970), comment s'analyse « x est le même F que y » ?",
      options: [
        o("« x est un F, y est un F, et x = y »", "Avec cette analyse, l'identité reste absolue ; les cas de Geach mettent en jeu deux objets distincts.", true),
        o("« x et y ont les mêmes propriétés »", "Ce serait l'identité des indiscernables."),
        o("« x est un F ou y est un F »", "Il faut que les deux soient des F."),
        o("Comme une relation primitive, sans analyse", "C'est la position de Geach."),
      ] },
    { id: "e16", niveau: 2, notions: ["evans"], type: "qcm", question: "Dans l'argument d'Evans, quelle propriété b a-t-il que a n'a pas ?",
      options: [
        o("Être tel qu'il est indéterminé s'il est identique à a", "a ne l'a pas : il est déterminé que a est identique à a.", true),
        o("Être identique à a", "Si b l'avait et a ne l'avait pas, ce serait contradictoire avec la réflexivité."),
        o("Être vague", "L'argument porte sur une propriété précise, liée à l'identité avec a."),
        o("Exister", "a et b existent tous deux par hypothèse."),
      ] },
    // ── niveau 3
    { id: "e17", niveau: 3, notions: ["evans"], type: "validite", premisses: ["Pb", "¬Pa"], conclusion: "a ≠ b",
      explication: "Valide : c'est l'étape centrale de l'argument d'Evans, une application de la loi de Leibniz. Si P est « être indéterminément identique à a », b a P et a ne l'a pas, donc a ≠ b." },
    { id: "e18", niveau: 3, notions: ["reponses-evans"], type: "qcm", question: "Selon Lewis (1988), d'où vient le vague de « la montagne est cet agrégat de roches » ?",
      options: [
        o("De la référence imprécise du nom « la montagne », qui pourrait désigner plusieurs agrégats", "Le vague est dans le langage, non dans les choses.", true),
        o("De ce que la montagne est à moitié identique à l'agrégat", "C'est la thèse que Lewis rejette."),
        o("De notre ignorance d'une frontière précise", "C'est l'épistémicisme de Williamson."),
        o("De ce que les montagnes n'existent pas", "Lewis ne nie pas qu'il y ait des montagnes."),
      ] },
    { id: "e19", niveau: 3, notions: ["reponses-evans"], type: "qcm", question: "Selon Williamson (1994), le vague est :",
      options: [
        o("une forme d'ignorance : il y a une frontière précise, que nous ne pouvons pas connaître", "L'argument d'Evans est alors correct : l'identité est toujours déterminée.", true),
        o("une propriété des objets eux-mêmes", "C'est plutôt la position de Parsons."),
        o("un défaut de référence des noms", "C'est la position de Lewis."),
        o("une illusion sans fondement", "Le vague est réel pour Williamson, mais c'est un fait de connaissance."),
      ] },
    { id: "e20", niveau: 3, notions: ["multiples"], type: "qcm", question: "Quelle conclusion Unger tire-t-il du problème des multiples ?",
      options: [
        o("Qu'il n'y a, à proprement parler, ni nuages, ni pierres, ni personnes", "Entre « des millions de nuages » et « aucun », il choisit « aucun ».", true),
        o("Qu'il y a des millions de nuages", "C'est l'autre branche, qu'il écarte."),
        o("Qu'il y a exactement un nuage", "C'est ce que voudrait le sens commun ; Unger ne parvient pas à le justifier."),
        o("Que l'identité est relative", "Il ne recourt pas à l'identité relative."),
      ] },
    { id: "e21", niveau: 3, notions: ["multiples"], type: "qcm", question: "Selon la première réponse de Lewis (1993), pourquoi « il y a exactement un chat sur le paillasson » est-il vrai ?",
      options: [
        o("Parce qu'il est vrai sous toute manière admissible de préciser le mot « chat » (superévaluation)", "Même si aucun candidat n'est déterminément le chat, l'énoncé est vrai sous chaque précision.", true),
        o("Parce que les autres candidats ne sont pas des chats du tout", "Lewis ne le soutient pas."),
        o("Parce qu'il n'y a qu'un poil", "Tibbles a beaucoup de poils."),
        o("Parce que l'identité est relative", "Lewis défend l'identité absolue."),
      ] },
    { id: "e22", niveau: 3, notions: ["sorite"], type: "qcm", question: "Dans le sorite du navire, quelle propriété de l'identité conduit du remplacement d'une planche au remplacement de toutes ?",
      options: [
        o("La transitivité", "Si chaque étape préserve l'identité, l'enchaînement des étapes la préserve aussi.", true),
        o("La symétrie", "Elle n'enchaîne pas les étapes."),
        o("La réflexivité", "Elle ne relie pas deux étapes différentes."),
        o("L'identité des indiscernables", "Le navire change de qualités : ce principe n'est pas en jeu."),
      ] },
    { id: "e23", niveau: 3, notions: ["sorite"], type: "validite", premisses: ["a = b", "b = c", "c = d"], conclusion: "a = d",
      explication: "Valide : la transitivité appliquée deux fois. C'est la structure du sorite de l'identité, où chaque étape de remplacement est supposée préserver l'identité." },
    { id: "e24", niveau: 3, notions: ["geach"], type: "qcm", question: "Pourquoi l'identité relative de Geach oblige-t-elle à restreindre la loi de Leibniz ?",
      options: [
        o("Parce que, si x est le même F que y, on pourrait sinon substituer y à x dans « x est le même G que x » et obtenir « x est le même G que y »", "Ce que Geach veut justement pouvoir nier.", true),
        o("Parce que l'identité relative n'est pas réflexive", "Elle est réflexive pour chaque sortal."),
        o("Parce que Geach nie la loi de non-contradiction", "Il ne la nie pas."),
        o("Parce que les sortaux n'existent pas", "Geach les met au contraire au centre."),
      ] },
    // ── niveau 4
    { id: "e25", niveau: 4, notions: ["criteres"], type: "qcm", question: "Qu'est-ce que le « problème de César » chez Frege ?",
      options: [
        o("Le critère dit quand deux directions sont la même, mais pas si une direction pourrait être identique à Jules César", "Un critère d'identité ne fixe pas à lui seul ce qu'est une sorte d'objets.", true),
        o("Le problème de savoir si César a franchi le Rubicon", "La question est logique, non historique."),
        o("Le problème des contextes opaques", "C'est un autre problème."),
        o("Le problème de compter les soldats de César", "Le nom de César sert seulement d'exemple d'objet étranger aux directions."),
      ] },
    { id: "e26", niveau: 4, notions: ["niveaux"], type: "qcm", question: "Pourquoi Quine refuse-t-il d'admettre les significations parmi les entités ?",
      options: [
        o("Parce qu'il n'existe pas de critère clair pour dire quand deux phrases ont la même signification", "Pas d'entité sans identité.", true),
        o("Parce que les phrases n'ont pas de sens", "Quine ne nie pas que les phrases servent à communiquer."),
        o("Parce que les significations sont des objets physiques", "Ce n'est pas son argument."),
        o("Parce que les significations sont vagues", "L'argument porte sur l'absence de critère d'identité."),
      ] },
    { id: "e27", niveau: 4, notions: ["wiggins"], type: "qcm", question: "Comment Wiggins analyse-t-il le cas « le même or, mais pas le même bijou » ?",
      options: [
        o("Il y a deux objets : le morceau d'or, qui demeure, et le bijou, qui a cessé d'exister ; l'or constituait le bijou", "Pas d'identité relative : la constitution n'est pas l'identité.", true),
        o("Il y a une seule chose identique en un sens et non identique en un autre", "C'est l'analyse de Geach, que Wiggins rejette."),
        o("L'or n'existe pas", "L'or demeure."),
        o("Le bijou est encore là", "Le bracelet a été fondu."),
      ] },
    { id: "e28", niveau: 4, notions: ["reponses-evans"], type: "qcm", question: "Comment Parsons (2000) conteste-t-il l'argument d'Evans ?",
      options: [
        o("Dans une logique à trois valeurs, la loi de Leibniz ne donne pas de façon déterminée « a ≠ b » à partir d'une différence de propriété", "Il défend ainsi des objets indéterminés.", true),
        o("En niant la réflexivité de l'identité", "Il ne la nie pas."),
        o("En disant que le vague est une ignorance", "C'est Williamson."),
        o("En disant que le vague est dans les noms", "C'est Lewis."),
      ] },
    { id: "e29", niveau: 4, notions: ["geach", "sortal"], type: "qcm", question: "« Le même mot, mais pas la même inscription. » Comment un absolutiste analyse-t-il ce cas ?",
      options: [
        o("Le mot (type) et l'inscription (occurrence) sont deux sortes d'objets : deux inscriptions distinctes d'un même mot", "L'identité du type et la différence des occurrences ne portent pas sur les mêmes objets.", true),
        o("Comme un exemple d'identité relative", "C'est l'analyse de Geach."),
        o("En niant que les mots existent", "Ce n'est pas nécessaire."),
        o("En disant que les deux inscriptions sont identiques", "Elles sont deux."),
      ] },
    { id: "e30", niveau: 4, notions: ["multiples"], type: "qcm", question: "Selon les partisans de la constitution, combien y a-t-il de chats sur le paillasson ?",
      options: [
        o("Un seul : le chat n'est identique à aucun des agrégats de matière, il est constitué par l'un ou l'autre", "Le problème se déplace vers la relation de constitution.", true),
        o("Mille et un", "C'est la conclusion absurde qu'ils veulent éviter."),
        o("Aucun", "C'est la conclusion d'Unger."),
        o("Autant que de poils", "Les poils ne sont pas des chats."),
      ] },
    { id: "e31", niveau: 4, notions: ["sorite"], type: "qcm", question: "Dans le sorite du navire, que soutient l'épistémicisme ?",
      options: [
        o("Qu'un remplacement précis, à une étape inconnue, fait passer à un autre navire", "Le principe de tolérance est faux, mais on ne peut pas savoir où il échoue.", true),
        o("Que le navire reste toujours le même", "C'est accepter la conclusion du sorite."),
        o("Qu'il est indéterminé si c'est le même navire", "C'est l'option de l'indétermination."),
        o("Qu'il n'y a jamais eu de navire", "Ce serait le nihilisme d'Unger."),
      ] },
    { id: "e32", niveau: 4, notions: ["evans", "reponses-evans"], type: "vraifaux", affirmation: "L'argument d'Evans a la même structure que la preuve de la nécessité de l'identité.", juste: true,
      pourquoi: "Dans les deux cas, on prend une propriété liée à l'identité avec a (être nécessairement, ou indéterminément, identique à a) et l'on applique la loi de Leibniz." },
    // ── niveau 5
    { id: "e33", niveau: 5, notions: ["geach"], type: "formaliser", phrase: "Le fleuve d'hier est le fleuve d'aujourd'hui, et c'est un fleuve.", dictionnaire: { h: "le fleuve d'hier", j: "le fleuve d'aujourd'hui", F: "x est un fleuve" }, attendue: "h = j ∧ Fh",
      explication: "L'analyse de Perry : « le même fleuve » = « un fleuve, et identique ». L'eau d'hier et l'eau d'aujourd'hui sont d'autres objets." },
    { id: "e34", niveau: 5, notions: ["geach", "criteres"], type: "validite", premisses: ["h = j", "Fh"], conclusion: "Fj",
      explication: "Valide : avec l'analyse absolutiste, si le fleuve d'hier est un fleuve et qu'il est identique à celui d'aujourd'hui, celui d'aujourd'hui est un fleuve. Aucune identité relative n'est nécessaire." },
    { id: "e35", niveau: 5, notions: ["multiples"], type: "nombre", question: "Tibbles a 10 poils. En comptant le chat entier et un « chat » pour chaque poil qu'on laisse de côté, combien de candidats le raisonnement de Geach compte-t-il ?", reponse: 11,
      pourquoi: "Le chat entier, plus dix candidats (un par poil omis) : 11. Avec mille poils, on obtient mille et un." },
    { id: "e36", niveau: 5, notions: ["substance-phase", "wiggins"], type: "qcm", question: "Un homme est ministre de 2010 à 2015. « Le ministre de 2012 est le même homme que le retraité de 2020. » Quel concept fixe les conditions de persistance ?",
      options: [
        o("« Homme », sortal de substance", "« Ministre » et « retraité » sont des sortaux de phase ; c'est l'homme qui persiste.", true),
        o("« Ministre », sortal de substance", "On ne cesse pas d'exister en quittant un ministère."),
        o("« Retraité », nom de masse", "C'est un sortal de phase."),
        o("Aucun : l'identité est relative", "L'analyse sortale suffit, sans identité relative."),
      ] },
    { id: "e37", niveau: 5, notions: ["criteres", "niveaux"], type: "qcm", question: "Le critère « la direction de a est la direction de b ssi a est parallèle à b » est un critère à deux niveaux parce que :",
      options: [
        o("l'identité des directions est fixée par une relation entre objets d'une autre sorte, les droites", "On n'a pas besoin de connaître les directions pour l'appliquer : on regarde les droites.", true),
        o("il porte sur deux droites", "Le nombre d'objets n'est pas le critère de la distinction."),
        o("il a deux parties", "La forme « ssi » n'est pas ce qui fait les deux niveaux."),
        o("il est circulaire", "Il ne l'est pas."),
      ] },
    { id: "e38", niveau: 5, notions: ["evans", "reponses-evans"], type: "qcm", question: "Quelqu'un soutient que le Sahara est un objet aux frontières réellement indéterminées. Que doit-il faire face à Evans ?",
      options: [
        o("Dire quelle étape de la preuve échoue, par exemple l'usage de la loi de Leibniz avec une propriété « indéterminée »", "C'est ce que fait Parsons ; sinon, il doit ramener le vague à la référence (Lewis) ou à l'ignorance (Williamson).", true),
        o("Rien : l'argument d'Evans ne concerne que les noms propres", "Il concerne toute identité supposée indéterminée."),
        o("Nier que le Sahara existe", "Ce n'est pas la seule option, et ce n'est pas ce qu'il veut soutenir."),
        o("Accepter que le Sahara est identique à tout", "Cela n'a pas de sens."),
      ] },
    { id: "e39", niveau: 5, notions: ["sortal", "criteres"], type: "qcm", question: "Dans la manṭiq, à quelle question répond la quiddité (*māhiyya*), comme le concept sortal ?",
      options: [
        o("« Qu'est-ce que c'est ? » (*mā huwa*)", "Elle dit ce qu'est la chose : son espèce ou son genre.", true),
        o("« Est-ce que cela existe ? » (*hal*)", "Cette question porte sur l'existence."),
        o("« Pourquoi ? » (*lima*)", "Cette question porte sur la cause."),
        o("« Combien ? »", "Ce n'est pas l'une des questions distinguées ici."),
      ] },
    { id: "e40", niveau: 5, notions: ["sorite", "multiples"], type: "qcm", question: "Qu'ont en commun le problème des multiples et le sorite de l'identité ?",
      options: [
        o("Tous deux viennent de ce que nos concepts ordinaires (nuage, navire) ont des frontières imprécises", "L'un porte sur le nombre des candidats à un moment, l'autre sur l'identité à travers une suite de changements.", true),
        o("Tous deux prouvent que l'identité est relative", "Ni l'un ni l'autre ne le prouve."),
        o("Tous deux portent sur des personnes", "Ils portent sur des objets quelconques."),
        o("Tous deux sont résolus par la loi de Leibniz", "La loi de Leibniz ne les résout pas à elle seule."),
      ] },
  ],
};
