import type { Chapitre } from "../types";
import type { Syllogisme, TypeCat } from "../types-termes";

/** Le syllogisme d'un mode et d'une figure ; S, P, M sont le mineur, le majeur et le moyen terme. */
const syl = (mode: string, figure: 1 | 2 | 3 | 4, S: string, P: string, M: string): Syllogisme => {
  const [a, b, c] = mode.split("") as TypeCat[];
  return {
    majeure: figure === 1 || figure === 3 ? { type: a, sujet: M, predicat: P } : { type: a, sujet: P, predicat: M },
    mineure: figure === 1 || figure === 2 ? { type: b, sujet: S, predicat: M } : { type: b, sujet: M, predicat: S },
    conclusion: { type: c, sujet: S, predicat: P },
  };
};

export const composes: Chapitre = {
  id: "composes",
  titre: "Raisonnements composés",
  resume: "Enthymème, sorite (aristotélicien et goclénien), épichérème, polysyllogisme, prosyllogisme et dilemme : les raisonnements qui enchaînent ou abrègent des syllogismes.",
  notions: [
    { id: "enthymeme", nom: "L'enthymème : prémisse sous-entendue" },
    { id: "ordres", nom: "Les trois ordres de l'enthymème" },
    { id: "reconstitution", nom: "Reconstituer et évaluer un enthymème" },
    { id: "polysyllogisme", nom: "Polysyllogisme, prosyllogisme et épisyllogisme" },
    { id: "sorite", nom: "Le sorite aristotélicien" },
    { id: "goclenien", nom: "Le sorite goclénien" },
    { id: "regles-sorite", nom: "Les règles du sorite" },
    { id: "epicherème", nom: "L'épichérème" },
    { id: "hypothetiques", nom: "Les syllogismes hypothétiques : conditionnel, disjonctif, conjonctif" },
    { id: "dilemme", nom: "Le dilemme constructif et destructif" },
    { id: "riposte", nom: "Répondre à un dilemme" },
  ],
  sections: [
    {
      id: "enthymeme",
      titre: "L'enthymème",
      blocs: [
        {
          b: "p",
          t: "Dans la vie courante, on raisonne rarement en trois propositions soigneusement alignées. On dit : « Socrate est un homme, donc il mourra. » Personne ne proteste, et personne n'énonce non plus que tous les hommes sont mortels : cela va de soi. La syllogistique a un nom pour ce raisonnement abrégé : l'**enthymème**.",
        },
        {
          b: "def",
          titre: "enthymème",
          t: [
            "Au sens courant de la tradition scolaire, un **enthymème** est un syllogisme dont l'une des propositions (une prémisse, ou la conclusion) n'est pas énoncée : elle est **sous-entendue** parce que l'auditeur peut la suppléer.",
            "Chez Aristote, le mot a un sens plus étroit : l'enthymème est un syllogisme tiré de **vraisemblances** (*eikota*) ou de **signes** (*sèmeia*) (*Premiers Analytiques* II, 27 ; *Rhétorique* I, 2). Aristote ajoute que l'on omet souvent une prémisse que l'auditeur connaît déjà : les deux sens se rejoignent en pratique.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Premier ordre : la majeure est tue", t: "« Socrate est un homme, donc il est mortel. » La majeure *tout homme est mortel* est sous-entendue. C'est le cas le plus fréquent." },
            { titre: "Deuxième ordre : la mineure est tue", t: "« Tout homme est mortel, donc Socrate est mortel. » On suppose connu que Socrate est un homme." },
            { titre: "Troisième ordre : la conclusion est tue", t: "« Tout homme est mortel, et Socrate est un homme. » On laisse l'auditeur conclure." },
          ],
        },
        {
          b: "rem",
          titre: "vocabulaire",
          t: "La répartition en trois « ordres » est une convention de manuel : elle sert à repérer ce qui manque, pas à classer les enthymèmes en espèces profondes. Retiens surtout la méthode : on reconstitue la proposition manquante, on met le syllogisme en forme, et on le teste avec les règles ou le diagramme de Venn.",
        },
        {
          b: "ex",
          titre: "des signes et des vraisemblances",
          t: [
            "Un **signe** : « Cette femme a du lait, donc elle a enfanté » (l'exemple est d'Aristote). Le raisonnement est un enthymème où la majeure (*toute femme qui a du lait a enfanté*) est une règle du signe.",
            "Une **vraisemblance** : « Il a gelé cette nuit, donc la route est glissante. » La majeure (*quand il gèle, les routes deviennent glissantes*) n'est pas une loi sans exception, mais une généralité qui vaut le plus souvent.",
          ],
        },
        {
          b: "p",
          t: "La reconstitution est utile parce qu'elle montre où se loge un risque. Un enthymème tel qu'il est écrit n'est presque jamais valide : il lui manque une prémisse. Une fois cette prémisse rétablie, il devient valide, mais c'est alors elle qu'on peut contester.",
        },
        {
          b: "argument",
          premisses: ["∀x(Baleine(x) → Mammifere(x))"],
          conclusion: "∀x(Baleine(x) → Allaite(x))",
          legende: "« Les baleines sont des mammifères, donc elles allaitent leurs petits. » Pris tel quel, l'argument n'est pas valide : il faut ajouter que tous les mammifères allaitent leurs petits.",
        },
        {
          b: "argument",
          premisses: ["∀x(Baleine(x) → Mammifere(x))", "∀x(Mammifere(x) → Allaite(x))"],
          conclusion: "∀x(Baleine(x) → Allaite(x))",
          legende: "Avec la prémisse rétablie, le raisonnement est un Barbara, donc valide.",
        },
        {
          b: "piege",
          titre: "la prémisse cachée peut être fausse",
          t: "« Ce vin est cher, donc il est bon. » La majeure sous-entendue, *tout vin cher est bon*, est fausse. Reconstituer un enthymème n'est donc pas le rendre vrai : c'est mettre au jour ce qu'il faudrait croire pour l'accepter. Beaucoup de discours persuasifs reposent sur une prémisse tue qu'on n'oserait pas énoncer.",
        },
      ],
    },
    {
      id: "poly",
      titre: "Polysyllogisme, prosyllogisme et sorite",
      blocs: [
        {
          b: "def",
          titre: "polysyllogisme, prosyllogisme, épisyllogisme",
          t: [
            "Un **polysyllogisme** est une suite de syllogismes enchaînés : la conclusion de chacun sert de prémisse au suivant.",
            "Le **prosyllogisme** est le syllogisme qui précède, celui dont la conclusion devient prémisse d'un autre ; l'**épisyllogisme** est celui qui reçoit cette conclusion comme prémisse.",
          ],
        },
        {
          b: "ex",
          titre: "un polysyllogisme de deux étapes",
          t: [
            "Prosyllogisme : *Tout mammifère est vertébré ; tout chien est mammifère ; donc tout chien est vertébré.*",
            "Épisyllogisme : *Tout vertébré est animal ; tout chien est vertébré ; donc tout chien est animal.*",
            "La conclusion du premier (*tout chien est vertébré*) est la mineure du second. Un seul syllogisme ne suffit pas : on a un enchaînement de deux Barbara.",
          ],
        },
        {
          b: "syllogisme",
          syllogisme: syl("AAA", 1, "chien", "vertébré", "mammifère"),
          titre: "le prosyllogisme",
          legende: "Sa conclusion, « tout chien est vertébré », devient la mineure du syllogisme suivant.",
        },
        {
          b: "syllogisme",
          syllogisme: syl("AAA", 1, "chien", "animal", "vertébré"),
          titre: "l'épisyllogisme",
          legende: "Il utilise la conclusion précédente comme mineure et conclut la proposition finale.",
        },
        {
          b: "p",
          t: "Un polysyllogisme est **valide** dès que chaque syllogisme qui le compose l'est : il suffit donc de vérifier les étapes une à une. Une seule faute dans la chaîne en fait une démonstration manquée de la conclusion finale (qui peut rester vraie, mais n'est plus établie par cette chaîne).",
        },
        {
          b: "h",
          t: "Le sorite",
        },
        {
          b: "def",
          titre: "sorite",
          t: [
            "Le **sorite** est un polysyllogisme abrégé : on énonce les prémisses à la suite, sans écrire les conclusions intermédiaires. Le mot vient du grec *sôros*, « le tas » : on empile des prémisses. Aristote étudie l'enchaînement des syllogismes et la manière de prouver une conclusion par plusieurs syllogismes (*Premiers Analytiques* I, 25), mais c'est la tradition ultérieure qui nomme ce raisonnement.",
            "Ne le confonds pas avec le **paradoxe du sorite** (le « tas » de sable : un grain n'est pas un tas, et si n grains ne font pas un tas, n + 1 non plus), qui s'attaque à l'imprécision des mots et n'est pas étudié ici : seul le nom est commun.",
          ],
        },
        {
          b: "def",
          titre: "sorite aristotélicien",
          t: "On range les prémisses de façon que le **prédicat de chacune soit le sujet de la suivante**, et la conclusion relie le sujet de la première au prédicat de la dernière.",
        },
        {
          b: "argument",
          premisses: ["∀x(Chat(x) → Felin(x))", "∀x(Felin(x) → Mammifere(x))", "∀x(Mammifere(x) → Vertebre(x))"],
          conclusion: "∀x(Chat(x) → Vertebre(x))",
          legende: "Sorite aristotélicien : les prémisses vont du sujet de la conclusion vers son prédicat. Il cache deux Barbara : le premier conclut « tout chat est mammifère » à partir des deux premières prémisses ; le second conclut « tout chat est vertébré ».",
        },
        {
          b: "def",
          titre: "sorite goclénien",
          t: "Le **sorite goclénien** (du nom de Rudolph Goclenius, logicien allemand, 1598) range les mêmes prémisses **à l'envers** : le sujet de chacune est le prédicat de la suivante. Les syllogismes intermédiaires ne sont pas les mêmes, puisque l'enchaînement part de l'autre bout.",
        },
        {
          b: "argument",
          premisses: ["∀x(Mammifere(x) → Vertebre(x))", "∀x(Felin(x) → Mammifere(x))", "∀x(Chat(x) → Felin(x))"],
          conclusion: "∀x(Chat(x) → Vertebre(x))",
          legende: "Sorite goclénien : on part du prédicat de la conclusion. Le premier syllogisme conclut « tout félin est vertébré », le second « tout chat est vertébré ».",
        },
        {
          b: "p",
          t: "Les syllogismes sous-jacents d'un sorite sont tous de la première figure, qui exige une **majeure universelle** et une **mineure affirmative** ; on en tire les règles suivantes pour que le sorite soit valide.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sorite aristotélicien", t: "Une seule prémisse peut être **particulière** : la première. Une seule peut être **négative** : la dernière. Toutes les autres sont des universelles affirmatives." },
            { titre: "Sorite goclénien", t: "Une seule prémisse peut être **négative** : la première. Une seule peut être **particulière** : la dernière. Toutes les autres sont des universelles affirmatives." },
          ],
        },
        {
          b: "piege",
          titre: "une particulière ou une négative au milieu",
          t: "« Tout A est B ; quelque B est C ; tout C est D ; donc quelque A est D » est invalide : la prémisse particulière n'est ni la première ni la dernière. Rien n'assure que les B qui sont C soient des A. De même, « tout A est B ; aucun B n'est C ; tout C est D ; donc aucun A n'est D » est invalide : la négative est au milieu.",
        },
        {
          b: "retenir",
          t: [
            "Un sorite à n prémisses cache n − 1 syllogismes.",
            "Il est valide quand tous ses syllogismes sous-jacents le sont, d'où les règles sur la place de la négative et de la particulière.",
            "Aristotélicien : le sujet de la conclusion est dans la première prémisse. Goclénien : c'est le prédicat de la conclusion qui s'y trouve.",
          ],
        },
      ],
    },
    {
      id: "epicherème",
      titre: "L'épichérème",
      blocs: [
        {
          b: "p",
          t: "Les orateurs, avocats et philosophes accompagnent souvent leurs prémisses d'une raison : « Tout X est Y, **car**… ; or Z est X, **puisque**… ; donc Z est Y. » Cette forme s'appelle l'épichérème.",
        },
        {
          b: "def",
          titre: "épichérème",
          t: [
            "Un **épichérème** est un syllogisme dont une prémisse (ou les deux) est accompagnée de sa **preuve**, introduite par « car », « puisque » ou « parce que ». Il est **simple** si une seule prémisse est appuyée, **double** si les deux le sont.",
            "Le mot grec *epicheirèma* signifie « tentative » : chez Aristote, il désigne un raisonnement dialectique, avancé dans une discussion (voir le chapitre « L'Organon, la dialectique et les sophismes »). Les rhéteurs latins, Cicéron et Quintilien, ont fixé le sens de syllogisme à prémisses prouvées.",
          ],
        },
        {
          b: "ex",
          titre: "un épichérème double",
          t: [
            "« Tout mammifère respire de l'air, car tout mammifère a des poumons ; or la baleine est un mammifère, puisqu'elle allaite ses petits ; donc la baleine respire de l'air. »",
            "Le noyau est un Barbara. Chaque prémisse est ensuite appuyée par un prosyllogisme : *Tout être qui a des poumons respire de l'air ; tout mammifère a des poumons ; donc tout mammifère respire de l'air*, et *Tout être qui allaite ses petits est mammifère ; la baleine allaite ses petits ; donc la baleine est mammifère*.",
          ],
        },
        {
          b: "p",
          t: "L'épichérème est donc un polysyllogisme **présenté en abrégé** : les preuves sont données avec les prémisses, et les syllogismes qui les établissent ne sont pas écrits en entier (souvent, ces preuves sont elles-mêmes des enthymèmes). Pour l'évaluer, on le développe : un syllogisme principal, et un prosyllogisme par prémisse appuyée.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Enthymème", t: "On tait une proposition. Le syllogisme est **raccourci** : il manque une pièce." },
            { titre: "Épichérème", t: "On ajoute des preuves aux prémisses. Le syllogisme est **étendu** : il y a des pièces en plus." },
            { titre: "Sorite", t: "On tait les conclusions intermédiaires d'une chaîne. Le polysyllogisme est **abrégé** : il manque des conclusions." },
          ],
        },
      ],
    },
    {
      id: "hypothetiques",
      titre: "Les syllogismes hypothétiques de la tradition",
      blocs: [
        {
          b: "p",
          t: "À côté du syllogisme catégorique, la tradition scolaire (qui tient ici de la logique des stoïciens, transmise par Boèce et les médiévaux) distingue des syllogismes **hypothétiques**, dont une prémisse au moins est composée : une conditionnelle, une disjonction ou une négation de conjonction. Les cinq schémas fondamentaux sont exposés au chapitre « La logique des stoïciens » (les indémontrables) ; leur validité formelle, avec le modus ponens, le modus tollens, le syllogisme disjonctif et les fautes qui les imitent, est l'objet du chapitre « Arguments valides et sophismes formels » de la logique propositionnelle.",
        },
        {
          b: "rem",
          titre: "aut et vel",
          t: "Les scolastiques disent que le syllogisme disjonctif qui nie l'un pour poser l'autre vaut avec n'importe quel « ou », mais que celui qui pose l'un pour nier l'autre ne vaut qu'avec un « ou » **exclusif**. Ils rendent souvent l'exclusif par *aut* et l'inclusif par *vel*, distinction commode que les auteurs latins n'observent pas toujours.",
        },
      ],
    },
    {
      id: "dilemme",
      titre: "Le dilemme",
      blocs: [
        {
          b: "p",
          t: "Le dilemme (du grec *di-lèmma*, « double prise ») est un raisonnement qui place l'adversaire devant une alternative et montre que les deux branches conduisent au même résultat, ou à deux résultats qu'on ne veut pas. Il n'est pas un syllogisme catégorique : il combine des conditionnelles et une disjonction. Nous nous attachons ici à sa place dans la tradition et à la manière d'y répondre.",
        },
        {
          b: "def",
          titre: "dilemme simple, dilemme complexe",
          t: "Les formes valides, **constructive** (on pose la disjonction des antécédents de deux conditionnelles) et **destructive** (on nie un conséquent de l'une ou de l'autre), sont présentées au chapitre « Arguments valides et sophismes formels » de la logique propositionnelle, avec le faux dilemme et l'affirmation des conséquents. La tradition ajoute une distinction : le dilemme est **simple** quand les deux conditionnelles ont le même conséquent (constructif) ou le même antécédent (destructif), **complexe** quand elles en ont de différents. « Que tu viennes ou non, je serai content » est un dilemme constructif simple ; « si p alors r ; si q alors s ; or non-r ou non-s ; donc non-p ou non-q » un dilemme destructif complexe.",
        },
        {
          b: "h",
          t: "Répondre à un dilemme",
        },
        {
          b: "cartes",
          items: [
            { titre: "Échapper entre les cornes", t: "Montrer que la disjonction est fausse ou incomplète : il existe une troisième possibilité. C'est la réponse la plus radicale." },
            { titre: "Saisir le dilemme par les cornes", t: "Accepter la disjonction mais nier l'une des conditionnelles : l'une des branches ne mène pas à la conséquence annoncée." },
            { titre: "Le retourner (contre-dilemme)", t: "Bâtir, avec les mêmes éléments, un dilemme qui conclut le contraire." },
          ],
        },
        {
          b: "histoire",
          titre: "le dilemme de la mère athénienne",
          t: "Aulu-Gelle (*Nuits attiques*, V, 10) rapporte une joute célèbre, que les Grecs appelaient *antistrephon*. Une mère dit à son fils : « Ne fais pas de politique : si tu dis ce qui est juste, les hommes te haïront ; si tu dis ce qui est injuste, les dieux te haïront. » Le fils lui répond : « Je dois m'y engager : si je dis ce qui est juste, les dieux m'aimeront ; si je dis ce qui est injuste, les hommes m'aimeront. » Le second dilemme, bâti sur les mêmes branches, tire la conclusion inverse.",
        },
        {
          b: "rem",
          titre: "à retenir sur la validité",
          t: "Les dilemmes dont la forme est correcte sont **valides** ; ils ne sont **corrects** que si leurs prémisses sont vraies. Le contre-dilemme montre que la forme seule ne fait pas la force persuasive d'un argument : ce qui compte, c'est la vérité des prémisses, en particulier de la disjonction.",
        },
      ],
    },
  ],
  exercices: [
    {
      id: "c1",
      niveau: 1,
      notions: ["enthymeme"],
      type: "qcm",
      question: "Qu'est-ce qu'un enthymème, au sens de la tradition scolaire ?",
      options: [
        { t: "Un syllogisme dont une proposition n'est pas énoncée.", juste: true, pourquoi: "C'est la définition courante : une prémisse (ou la conclusion) est sous-entendue." },
        { t: "Un syllogisme à quatre termes.", pourquoi: "Ce serait un sophisme des quatre termes, sans rapport avec l'enthymème." },
        { t: "Un syllogisme dont les prémisses sont prouvées.", pourquoi: "C'est l'épichérème." },
      ],
    },
    {
      id: "c2",
      niveau: 1,
      notions: ["enthymeme", "ordres"],
      type: "qcm",
      question: "« Socrate est un homme, donc il est mortel. » Quelle proposition est sous-entendue ?",
      options: [
        { t: "Tout homme est mortel (la majeure).", juste: true, pourquoi: "C'est le premier ordre : sans la majeure, on ne peut pas passer de « homme » à « mortel »." },
        { t: "Socrate est mortel (la conclusion).", pourquoi: "La conclusion est énoncée (« donc il est mortel »)." },
        { t: "Aucun dieu n'est mortel.", pourquoi: "Rien dans le raisonnement ne demande une telle proposition." },
      ],
    },
    {
      id: "c3",
      niveau: 1,
      notions: ["enthymeme", "reconstitution"],
      type: "vraifaux",
      affirmation: "Un enthymème, tel qu'il est énoncé, est toujours un argument valide.",
      juste: false,
      pourquoi: "Il manque une prémisse : sans elle, l'argument n'est généralement pas valide. Il le devient une fois la prémisse rétablie.",
    },
    {
      id: "c4",
      niveau: 1,
      notions: ["ordres"],
      type: "qcm",
      question: "« Tout mammifère allaite ses petits, donc la baleine allaite les siens. » De quel ordre est cet enthymème ?",
      options: [
        { t: "Du deuxième ordre : la mineure est sous-entendue (la baleine est un mammifère).", juste: true, pourquoi: "La majeure et la conclusion sont dites ; manque la mineure." },
        { t: "Du premier ordre : la majeure est sous-entendue.", pourquoi: "La majeure (« tout mammifère allaite ses petits ») est énoncée." },
        { t: "Du troisième ordre : la conclusion est sous-entendue.", pourquoi: "La conclusion est énoncée (« la baleine allaite les siens »)." },
      ],
    },
    {
      id: "c5",
      niveau: 2,
      notions: ["ordres"],
      type: "qcm",
      question: "« Tous les menteurs sont peu fiables, et Paul est un menteur. » De quel ordre est cet enthymème ?",
      options: [
        { t: "Du troisième ordre : la conclusion est laissée à l'auditeur.", juste: true, pourquoi: "Les deux prémisses sont énoncées, on laisse conclure que Paul est peu fiable." },
        { t: "Du premier ordre.", pourquoi: "La majeure est énoncée." },
        { t: "Du deuxième ordre.", pourquoi: "La mineure est énoncée." },
      ],
    },
    {
      id: "c6",
      niveau: 2,
      notions: ["reconstitution"],
      type: "validite",
      premisses: ["∀x(Chat(x) → Felin(x))"],
      conclusion: "∀x(Chat(x) → Carnivore(x))",
      consigne: "« Les chats sont des félins, donc ils sont carnivores. » L'enthymème, tel qu'il est écrit, est-il valide ? Sinon, construis une structure qui le réfute.",
    },
    {
      id: "c7",
      niveau: 2,
      notions: ["reconstitution", "enthymeme"],
      type: "validite",
      premisses: ["∀x(Chat(x) → Felin(x))", "∀x(Felin(x) → Carnivore(x))"],
      conclusion: "∀x(Chat(x) → Carnivore(x))",
      consigne: "Le même enthymème, avec la prémisse rétablie. Est-il valide ?",
    },
    {
      id: "c8",
      niveau: 2,
      notions: ["reconstitution"],
      type: "syllogisme",
      syllogisme: syl("AAA", 1, "tulipe", "plante", "fleur"),
      pointDeVue: "booleen",
      demande: ["figure", "mode", "validite", "nom"],
    },
    {
      id: "c9",
      niveau: 2,
      notions: ["polysyllogisme"],
      type: "qcm",
      question: "Dans un polysyllogisme, comment s'appelle le syllogisme dont la conclusion sert de prémisse au syllogisme suivant ?",
      options: [
        { t: "Le prosyllogisme.", juste: true, pourquoi: "C'est celui qui précède et qui fournit la prémisse ; le suivant est l'épisyllogisme." },
        { t: "L'épisyllogisme.", pourquoi: "C'est celui qui reçoit la conclusion comme prémisse, pas celui qui la fournit." },
        { t: "L'enthymème.", pourquoi: "L'enthymème est un syllogisme dont une proposition est sous-entendue." },
      ],
    },
    {
      id: "c10",
      niveau: 2,
      notions: ["polysyllogisme"],
      type: "syllogisme",
      syllogisme: syl("AAA", 1, "lion", "carnivore", "félin"),
      pointDeVue: "booleen",
      demande: ["figure", "mode", "nom"],
      consigne: "Le prosyllogisme d'un polysyllogisme : « Tout félin est carnivore ; tout lion est félin ; donc tout lion est carnivore ».",
    },
    {
      id: "c11",
      niveau: 2,
      notions: ["sorite", "regles-sorite"],
      type: "nombre",
      question: "Un sorite compte 5 prémisses. Combien de syllogismes enchaîne-t-il ?",
      reponse: 4,
      pourquoi: "Un sorite à n prémisses cache n − 1 syllogismes : le premier utilise deux prémisses, et chacun des suivants en ajoute une.",
    },
    {
      id: "c12",
      niveau: 2,
      notions: ["sorite", "goclenien"],
      type: "qcm",
      question: "Voici trois prémisses : « Tout mammifère est vertébré. Tout félin est mammifère. Tout chat est félin. » Que dire de cet enchaînement ?",
      options: [
        { t: "C'est un sorite goclénien : on part du prédicat de la conclusion.", juste: true, pourquoi: "Chaque prémisse a pour sujet le prédicat de la suivante ; la conclusion « tout chat est vertébré » relie le sujet de la dernière au prédicat de la première." },
        { t: "C'est un sorite aristotélicien.", pourquoi: "Dans le sorite aristotélicien, c'est le sujet de la première prémisse qui est le sujet de la conclusion." },
        { t: "Ce n'est pas un sorite valide.", pourquoi: "Il est valide : toutes les prémisses sont universelles affirmatives." },
      ],
    },
    {
      id: "c13",
      niveau: 3,
      notions: ["sorite"],
      type: "validite",
      premisses: ["∀x(Chat(x) → Felin(x))", "∀x(Felin(x) → Mammifere(x))", "∀x(Mammifere(x) → Vertebre(x))"],
      conclusion: "∀x(Chat(x) → Vertebre(x))",
      consigne: "Un sorite aristotélicien à trois prémisses. Est-il valide ?",
    },
    {
      id: "c14",
      niveau: 3,
      notions: ["regles-sorite", "sorite"],
      type: "validite",
      premisses: ["∃x(A(x) ∧ B(x))", "∀x(B(x) → C(x))", "∀x(C(x) → D(x))"],
      conclusion: "∃x(A(x) ∧ D(x))",
      consigne: "Un sorite aristotélicien dont la première prémisse est particulière. Est-il valide ?",
    },
    {
      id: "c15",
      niveau: 3,
      notions: ["regles-sorite", "sorite"],
      type: "validite",
      premisses: ["∀x(A(x) → B(x))", "∃x(B(x) ∧ C(x))", "∀x(C(x) → D(x))"],
      conclusion: "∃x(A(x) ∧ D(x))",
      consigne: "Cette fois, la prémisse particulière est au milieu. L'argument est-il valide ? Sinon, construis un contre-modèle.",
    },
    {
      id: "c16",
      niveau: 3,
      notions: ["regles-sorite", "goclenien"],
      type: "validite",
      premisses: ["∀x(C(x) → ¬D(x))", "∀x(B(x) → C(x))", "∀x(A(x) → B(x))"],
      conclusion: "∀x(A(x) → ¬D(x))",
      consigne: "Un sorite goclénien dont la première prémisse est négative. Est-il valide ?",
    },
    {
      id: "c17",
      niveau: 3,
      notions: ["regles-sorite", "sorite"],
      type: "validite",
      premisses: ["∀x(A(x) → B(x))", "∀x(B(x) → ¬C(x))", "∀x(C(x) → D(x))"],
      conclusion: "∀x(A(x) → ¬D(x))",
      consigne: "La prémisse négative est au milieu d'un sorite aristotélicien. Valide ? Sinon, réfute-le.",
    },
    {
      id: "c18",
      niveau: 3,
      notions: ["sorite", "regles-sorite"],
      type: "qcm",
      question: "Dans un sorite aristotélicien, quelle prémisse peut être particulière ?",
      options: [
        { t: "La première seulement.", juste: true, pourquoi: "La première prémisse est la mineure du premier syllogisme de première figure : une mineure peut être particulière, mais jamais une majeure." },
        { t: "La dernière seulement.", pourquoi: "La dernière est la majeure du dernier syllogisme : elle doit être universelle (c'est dans le sorite goclénien que la dernière est la mineure)." },
        { t: "N'importe laquelle.", pourquoi: "Une prémisse particulière placée comme majeure d'un syllogisme de première figure rend celui-ci invalide." },
      ],
    },
    {
      id: "c19",
      niveau: 3,
      notions: ["epicherème"],
      type: "qcm",
      question: "Qu'est-ce qu'un épichérème ?",
      options: [
        { t: "Un syllogisme dont une prémisse au moins est accompagnée de sa preuve.", juste: true, pourquoi: "C'est la définition : les raisons sont données avec les prémisses (« car », « puisque »)." },
        { t: "Un syllogisme dont une prémisse est sous-entendue.", pourquoi: "C'est l'enthymème." },
        { t: "Une suite de prémisses sans conclusions intermédiaires.", pourquoi: "C'est le sorite." },
      ],
    },
    {
      id: "c20",
      niveau: 3,
      notions: ["epicherème", "polysyllogisme"],
      type: "qcm",
      question: "« Toute plante a besoin d'eau, car tout être vivant en a besoin ; or ce cactus est une plante, puisqu'il fait la photosynthèse ; donc ce cactus a besoin d'eau. » Combien de syllogismes faut-il écrire pour le développer entièrement ?",
      options: [
        { t: "Trois : le syllogisme principal et un prosyllogisme pour chaque prémisse appuyée.", juste: true, pourquoi: "C'est un épichérème double : deux prémisses prouvées, donc deux prosyllogismes." },
        { t: "Un seul.", pourquoi: "Un seul syllogisme ne suffit pas : les preuves des prémisses sont elles-mêmes des raisonnements." },
        { t: "Deux : un par preuve.", pourquoi: "On a aussi le syllogisme principal, qui relie ces deux prémisses prouvées." },
      ],
    },
    {
      id: "c29",
      niveau: 3,
      notions: ["hypothetiques"],
      type: "qcm",
      question: "Dans la tradition scolaire, qu'est-ce qui distingue un syllogisme hypothétique d'un syllogisme catégorique ?",
      options: [
        { t: "Au moins une de ses prémisses est composée (conditionnelle, disjonction ou négation de conjonction).", juste: true, pourquoi: "Le syllogisme catégorique n'a que des propositions A, E, I, O ; l'hypothétique contient une proposition composée." },
        { t: "Il a quatre termes au lieu de trois.", pourquoi: "Quatre termes constituent un sophisme, non un syllogisme hypothétique." },
        { t: "Sa conclusion est toujours particulière.", pourquoi: "La forme de la conclusion n'est pas le critère : c'est la nature composée d'une prémisse." },
      ],
    },
    {
      id: "c30",
      niveau: 4,
      notions: ["hypothetiques"],
      type: "vraifaux",
      affirmation: "Les scolastiques rendent l'exclusif par *aut* et l'inclusif par *vel*, mais les auteurs latins n'observent pas toujours cette distinction.",
      juste: true,
      pourquoi: "C'est une convention commode des manuels : elle sert à signaler qu'une disjonction exclusive autorise de poser l'un pour nier l'autre, ce que l'inclusive n'autorise pas.",
    },
    {
      id: "c21",
      niveau: 4,
      notions: ["dilemme"],
      type: "qcm",
      question: "« Si tu viens, je suis content ; si tu ne viens pas, je suis content ; or tu viens ou tu ne viens pas ; donc je suis content. » De quel type de dilemme s'agit-il ?",
      options: [
        { t: "Constructif simple : les deux conditionnelles ont le même conséquent.", juste: true, pourquoi: "On pose la disjonction des antécédents, et les deux conséquents sont identiques." },
        { t: "Constructif complexe.", pourquoi: "Dans le complexe, les conséquents des deux conditionnelles diffèrent ; ici ils sont identiques." },
        { t: "Destructif simple.", pourquoi: "Le destructif nie les conséquents ; ici on pose une disjonction d'antécédents." },
      ],
    },
    {
      id: "c22",
      niveau: 4,
      notions: ["dilemme"],
      type: "qcm",
      question: "« Si p alors r ; si q alors s ; or non-r ou non-s ; donc non-p ou non-q. » Quel est ce dilemme ?",
      options: [
        { t: "Destructif complexe.", juste: true, pourquoi: "On nie un conséquent de l'une ou l'autre conditionnelle, les antécédents sont différents : c'est le modus tollens étendu." },
        { t: "Destructif simple.", pourquoi: "Dans le simple, les deux conditionnelles auraient le même antécédent ; ici p et q diffèrent." },
        { t: "Constructif complexe.", pourquoi: "Le constructif pose la disjonction des antécédents, il ne nie pas des conséquents." },
      ],
    },
    {
      id: "c25",
      niveau: 4,
      notions: ["riposte", "dilemme"],
      type: "qcm",
      question: "Un orateur propose : « Ou bien tu soutiens la loi, ou bien tu la combats ; si tu la soutiens, tu approuves ses défauts ; si tu la combats, tu trahis le gouvernement. » Tu réponds : « Je la soutiens sur le fond et je critique ses dispositions. » Comment appelle-t-on cette réponse ?",
      options: [
        { t: "Échapper entre les cornes du dilemme.", juste: true, pourquoi: "Tu nies que l'alternative soit exhaustive : une troisième voie existe (soutenir en critiquant)." },
        { t: "Saisir le dilemme par les cornes.", pourquoi: "Saisir par les cornes, ce serait accepter l'alternative et nier l'une des conditionnelles." },
        { t: "Retourner le dilemme.", pourquoi: "Retourner le dilemme, ce serait en bâtir un autre qui conclut le contraire." },
      ],
    },
    {
      id: "c26",
      niveau: 5,
      notions: ["riposte"],
      type: "vraifaux",
      affirmation: "Le fils de la mère athénienne, dans l'histoire rapportée par Aulu-Gelle, réfute le dilemme de sa mère en montrant qu'il est invalide.",
      juste: false,
      pourquoi: "Il ne montre pas d'invalidité : il retourne le dilemme, en bâtissant sur les mêmes branches un autre dilemme qui conclut le contraire. Cela montre que la forme ne suffit pas à convaincre.",
    },
    {
      id: "c27",
      niveau: 5,
      notions: ["goclenien", "regles-sorite"],
      type: "validite",
      premisses: ["∀x(D(x) → ¬E(x))", "∀x(C(x) → D(x))", "∀x(B(x) → C(x))", "∃x(A(x) ∧ B(x))"],
      conclusion: "∃x(A(x) ∧ ¬E(x))",
      consigne: "Un sorite goclénien à quatre prémisses (la première est négative, la dernière particulière). Est-il valide ?",
    },
    {
      id: "c28",
      niveau: 5,
      notions: ["enthymeme", "ordres", "reconstitution"],
      type: "qcm",
      question: "« Aucun reptile n'a de plumes, donc aucun serpent n'a de plumes. » Quelle prémisse faut-il rétablir pour obtenir un syllogisme valide ?",
      options: [
        { t: "Tout serpent est un reptile.", juste: true, pourquoi: "C'est la mineure : avec elle, on obtient Celarent (aucun reptile n'a de plumes ; tout serpent est reptile ; donc aucun serpent n'a de plumes)." },
        { t: "Tout reptile est un serpent.", pourquoi: "Cette prémisse est fausse, et elle ne donnerait pas la conclusion voulue : elle parle de tous les reptiles, pas de tous les serpents." },
        { t: "Aucun serpent n'est un reptile.", pourquoi: "Elle est fausse, et elle ne relie pas les deux termes de la conclusion." },
      ],
    },
  ],
};
