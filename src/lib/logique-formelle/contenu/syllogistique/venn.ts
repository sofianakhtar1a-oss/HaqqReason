import type { Chapitre, Exercice } from "../types";
import type { Categorique, PointDeVue, Syllogisme, TypeCat } from "../types-termes";

const c = (type: TypeCat, sujet: string, predicat: string): Categorique => ({ type, sujet, predicat });
const sy = (majeure: Categorique, mineure: Categorique, conclusion: Categorique): Syllogisme => ({ majeure, mineure, conclusion });
const trad: PointDeVue = "traditionnel";
const bool: PointDeVue = "booleen";

type Roles = { S: string; P: string; M: string };
/** Le syllogisme d'un mode et d'une figure, avec ces termes pour S, P et M. */
function mk(mode: string, figure: 1 | 2 | 3 | 4, t: Roles): Syllogisme {
  const [a, b, d] = mode.split("") as TypeCat[];
  const majeure = figure === 1 || figure === 3 ? c(a, t.M, t.P) : c(a, t.P, t.M);
  const mineure = figure === 1 || figure === 2 ? c(b, t.S, t.M) : c(b, t.M, t.S);
  return sy(majeure, mineure, c(d, t.S, t.P));
}

const GREC: Roles = { S: "grec", P: "mortel", M: "homme" };
const CHIEN: Roles = { S: "chien", P: "reptile", M: "mammifère" };
const CHAT: Roles = { S: "chat", P: "chien", M: "mammifère" };
const ELEVE: Roles = { S: "élève", P: "diplômé", M: "travailleur" };
const NAGEUR: Roles = { S: "nageur", P: "poisson", M: "mammifère" };
const POETE: Roles = { S: "poète", P: "musicien", M: "artiste" };
const FELIN: Roles = { S: "chien", P: "chat", M: "félin" };
const OISEAU: Roles = { S: "pigeon", P: "volant", M: "oiseau" };
const VERTEBRE: Roles = { S: "chien", P: "vertébré", M: "mammifère" };

export const venn: Chapitre = {
  id: "venn",
  titre: "Les diagrammes de Venn",
  resume: "Représenter A, E, I, O sur deux cercles, puis un syllogisme sur trois ; régions vides et habitées, croix sur une ligne, lecture de la conclusion, question de l'existence.",
  notions: [
    { id: "principe", nom: "Le principe : un cercle par terme, une région par combinaison" },
    { id: "conventions", nom: "Les conventions : hachure, croix, ligne, région blanche" },
    { id: "deux-cercles", nom: "Représenter A, E, I, O sur deux cercles" },
    { id: "trois-cercles", nom: "Trois cercles pour un syllogisme" },
    { id: "ordre", nom: "Universelles d'abord, puis particulières" },
    { id: "croix-ligne", nom: "La croix sur une ligne" },
    { id: "lire-conclusion", nom: "Lire la conclusion sans la dessiner" },
    { id: "contre-modele", nom: "Le contre-modèle des syllogismes invalides" },
    { id: "existence", nom: "L'existence et le point de vue traditionnel" },
    { id: "venn-regles", nom: "Venn et règles : deux méthodes, le même verdict" },
    { id: "croix-peirce", nom: "L'origine de la croix : un ajout de Peirce" },
  ],
  sections: [
    {
      id: "principe",
      titre: "Dessiner la validité",
      blocs: [
        {
          b: "p",
          t: "Le chapitre précédent donnait des règles pour décider si un syllogisme est valide. Il existe une autre méthode, qui ne demande aucune règle à retenir : on **dessine**. Le logicien britannique John Venn l'a proposée en 1880 (puis dans son livre *Symbolic Logic*, 1881) en perfectionnant des dessins plus anciens de Leonhard Euler (*Lettres à une princesse d'Allemagne*, 1768), qui représentait chaque classe par un cercle.",
        },
        {
          b: "def",
          titre: "diagramme de Venn",
          t: "Un **diagramme de Venn** à *k* termes dessine *k* cercles qui se chevauchent de toutes les manières possibles : le plan est ainsi coupé en 2ᵏ **régions**, une pour chaque combinaison « dans ou hors de chaque cercle ». On ne dessine pas les relations entre classes : on **marque** chaque région comme *vide* ou *habitée*.",
        },
        {
          b: "p",
          t: "Chez Euler, le dessin figure d'emblée une relation (un cercle dans un autre pour « Tout S est P ») ; chez Venn, le cadre est toujours le même et c'est le **marquage** qui change. C'est ce qui permet de combiner des prémisses sans refaire le dessin.",
        },
        {
          b: "h",
          t: "Les conventions",
        },
        {
          b: "cartes",
          items: [
            { titre: "Région hachurée", t: "Elle est **vide** : aucun individu n'y est. On la hachure ou on la grise." },
            { titre: "Croix dans une région", t: "Elle est **habitée** : il y a au moins un individu dedans." },
            { titre: "Croix sur une ligne", t: "On sait qu'**un individu au moins** se trouve dans l'une des deux régions que sépare la ligne, sans savoir laquelle. La croix à cheval signifie « l'une ou l'autre »." },
            { titre: "Région blanche", t: "**Inconnue** : on ne sait rien, elle peut être vide ou habitée." },
          ],
        },
        {
          b: "rem",
          titre: "Venn et Boole",
          t: "Venn dessine l'algèbre de la logique de George Boole (1854) : une classe y peut être vide, et dire « Tout S est P », c'est dire que la classe « S qui n'est pas P » est vide. Ce point de vue est le **booléen** ; le chapitre le compare plus bas au point de vue **traditionnel**, où les classes sont supposées non vides.",
        },
        {
          b: "histoire",
          titre: "d'où vient la croix",
          t: "Dans les diagrammes de Venn d'origine, les régions vides sont ombrées, mais les régions habitées n'ont pas de marque propre. La croix qui note l'existence (le « quelque ») est un ajout de Charles Sanders Peirce, vers 1896, que les manuels mêlent souvent à la méthode de Venn.",
        },
      ],
    },
    {
      id: "deux",
      titre: "Les quatre formes sur deux cercles",
      blocs: [
        {
          b: "p",
          t: "Avec deux termes S et P, on dessine deux cercles qui se coupent : quatre régions. **S seul** (S sans P), **S et P** (l'intersection), **P seul**, et l'**extérieur** (ni S ni P).",
        },
        {
          b: "cartes",
          items: [
            { titre: "A : Tout S est P", t: "Pas de S en dehors de P : on **hachure la région « S seul »**. Il reste, pour les S, la lentille commune S et P." },
            { titre: "E : Aucun S n'est P", t: "Pas d'individu à la fois S et P : on **hachure la lentille « S et P »**." },
            { titre: "I : Quelque S est P", t: "Il y a un individu à la fois S et P : on met **une croix dans la lentille « S et P »**." },
            { titre: "O : Quelque S n'est pas P", t: "Il y a un S qui n'est pas P : on met **une croix dans « S seul »**." },
          ],
        },
        {
          b: "retenir",
          titre: "universelles et particulières",
          t: [
            "Une **universelle** (A, E) *vide* une région : on hache.",
            "Une **particulière** (I, O) *habite* une région : on met une croix.",
            "A et O s'opposent sur la **même** région (S seul) : l'une la vide, l'autre l'habite. De même E et I sur la lentille. C'est pourquoi elles sont contradictoires.",
          ],
        },
        {
          b: "ex",
          titre: "lire la contradiction",
          t: "« Tout philosophe est sage » hachure la région des philosophes non sages ; « Quelque philosophe n'est pas sage » y met une croix. Impossible d'avoir les deux : une même région ne peut être à la fois vide et habitée.",
        },
        {
          b: "p",
          t: "Ce dessin montre aussi pourquoi le carré s'effondre au point de vue booléen : « Tout S est P » ne met **aucune croix** dans le diagramme : rien ne garantit donc qu'il existe un S, ni un S qui soit P, sauf à le supposer. Au point de vue traditionnel, on ajoute à chaque terme une croix de non-vacuité.",
        },
      ],
    },
    {
      id: "trois",
      titre: "Trois cercles pour un syllogisme",
      blocs: [
        {
          b: "p",
          t: "Un syllogisme a trois termes : S, P, M. On dessine trois cercles qui se chevauchent : **huit régions**, sept dans les cercles et une à l'extérieur. La démarche est toujours la même.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dessine trois cercles, un par terme (S, P, M).",
            "Porte d'abord les **prémisses universelles** : hachure les régions qu'elles vident.",
            "Porte ensuite les **prémisses particulières** : mets une croix dans la région qu'elles habitent. Si, après les hachures, **une seule** région est possible, la croix y va. S'il en reste **deux**, la croix se place **sur la ligne** qui les sépare.",
            "**Ne dessine pas la conclusion.** Regarde seulement si le diagramme, tel que les prémisses l'ont laissé, la contient déjà.",
          ],
        },
        {
          b: "venn",
          syllogisme: mk("AAA", 1, GREC),
          titre: "Barbara",
          legende: "Tout homme est mortel ; tout Grec est homme ; donc tout Grec est mortel. Les deux prémisses sont universelles : on hachure les régions « homme non mortel » et « Grec non homme ». Il ne reste aucune place pour un Grec non mortel : la conclusion est lue.",
        },
        {
          b: "venn",
          syllogisme: mk("AII", 1, ELEVE),
          titre: "Darii",
          legende: "Tout travailleur est diplômé ; quelque élève est travailleur ; donc quelque élève est diplômé. L'universelle d'abord, pour fermer « travailleur non diplômé » ; ensuite la croix des élèves travailleurs n'a plus qu'une région : celle des diplômés.",
        },
        {
          b: "venn",
          syllogisme: mk("EIO", 2, NAGEUR),
          titre: "Festino",
          legende: "Aucun poisson n'est mammifère ; quelque nageur est mammifère ; donc quelque nageur n'est pas poisson. L'universelle ferme « poisson mammifère » ; la croix des nageurs mammifères tombe forcément hors de P.",
        },
        {
          b: "h",
          t: "Quand le syllogisme est invalide",
        },
        {
          b: "p",
          t: "Si, après les deux prémisses, la conclusion n'est **pas** dessinée, le syllogisme est invalide. Le diagramme fournit même un **contre-modèle** : il suffit de peupler les régions laissées libres de façon que les prémisses restent vraies et la conclusion fausse.",
        },
        {
          b: "venn",
          syllogisme: mk("AAA", 2, CHAT),
          titre: "Moyen non distribué : AAA en figure 2",
          legende: "Tout chien est mammifère ; tout chat est mammifère ; donc tout chat est chien. Les deux hachures ferment « chien non mammifère » et « chat non mammifère » ; la région « chat mammifère non chien » reste libre : on peut y placer un chat. Conclusion non lue : invalide.",
        },
        {
          b: "h",
          t: "La croix sur une ligne",
        },
        {
          b: "p",
          t: "Le cas où la croix ne trouve pas de région unique mérite l'attention.",
        },
        {
          b: "venn",
          syllogisme: mk("AII", 2, ELEVE),
          titre: "AII en figure 2 : la croix sur la ligne",
          legende: "Tout diplômé est travailleur ; quelque élève est travailleur ; donc quelque élève est diplômé. Après l'universelle, les élèves travailleurs ont **deux** régions possibles : diplômés ou non. La croix est posée **sur la ligne** du cercle des diplômés : « l'un ou l'autre ». Ce n'est pas assez pour affirmer qu'il y a un élève diplômé : invalide.",
        },
        {
          b: "rem",
          titre: "pourquoi universelles d'abord",
          t: "Si on place la croix avant d'avoir hachuré, on ne sait pas dans quelle région la mettre ; on la placerait au hasard ou on devrait la déplacer. Avec les universelles d'abord, les hachures éliminent des régions et la croix tombe souvent toute seule dans la dernière région libre. Ce n'est pas qu'une habitude : l'ordre évite des erreurs de lecture, car une croix sur une ligne peut perdre l'une de ses deux moitiés après une hachure.",
        },
      ],
    },
    {
      id: "lecture",
      titre: "Lire la conclusion",
      blocs: [
        {
          b: "p",
          t: "Une fois les deux prémisses portées, on interroge le dessin : la conclusion y est-elle **déjà** ? Voici comment la lire, selon sa forme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Conclusion A : Tout S est P", t: "Il faut que **toutes** les régions de S qui sont hors de P soient hachurées (les deux : avec et sans M)." },
            { titre: "Conclusion E : Aucun S n'est P", t: "Il faut que **toutes** les régions où S et P se recoupent soient hachurées (avec et sans M)." },
            { titre: "Conclusion I : Quelque S est P", t: "Il faut une **croix** dans une des régions « S et P » (avec M ou sans M), ou une croix **sur une ligne** dont les deux côtés sont dans « S et P »." },
            { titre: "Conclusion O : Quelque S n'est pas P", t: "Il faut une **croix** dans une des régions « S hors de P », ou une croix sur une ligne dont les deux côtés y sont." },
          ],
        },
        {
          b: "piege",
          titre: "une croix sur une ligne ne suffit pas toujours",
          t: "Une croix à cheval sur deux régions dit « l'une ou l'autre ». Elle ne prouve la conclusion que si **les deux régions** appartiennent à ce que la conclusion exige. Dans l'exemple AII en figure 2, la croix est à cheval entre « élève diplômé » et « élève non diplômé » : l'une des deux régions seulement est dans « élève diplômé ». La conclusion n'est donc pas lue.",
        },
        {
          b: "h",
          t: "Le contre-modèle",
        },
        {
          b: "p",
          t: "Quand la conclusion n'est pas lue, on construit le cas qui la réfute : on choisit **une** région laissée libre, on y met un individu, et les prémisses restent vraies. Pour AAA en figure 2, on place un chat qui est mammifère mais n'est pas un chien : les deux prémisses (tous les chiens, tous les chats sont mammifères) restent vraies, la conclusion (« tout chat est chien ») est fausse.",
        },
        {
          b: "thm",
          nom: "Venn décide la validité des syllogismes",
          t: "Un syllogisme est valide (au point de vue considéré) si et seulement si le diagramme de ses seules prémisses contient sa conclusion. Le test donne le même verdict que les règles du chapitre précédent : pour les 256 combinaisons, les deux méthodes concordent.",
          preuve: "Un diagramme décrit **tous** les modèles des prémisses : une région hachurée est vide dans chacun d'eux, une croix est habitée dans chacun d'eux (sur une ligne : l'une des deux régions). La conclusion est conséquence des prémisses si et seulement si elle est vraie dans tous ces modèles, c'est-à-dire si le diagramme la contient.",
        },
      ],
    },
    {
      id: "existence",
      titre: "Existence et point de vue traditionnel",
      blocs: [
        {
          b: "p",
          t: "Jusqu'ici, nous avons dessiné au point de vue booléen : une classe peut être vide, et une universelle ne met aucune croix. Au point de vue **traditionnel**, on suppose que **chaque terme est non vide** : on ajoute donc au diagramme une croix par cercle, qui va dans l'une de ses régions libres (sur une ligne s'il en reste plusieurs).",
        },
        {
          b: "venn",
          syllogisme: mk("AAI", 1, VERTEBRE),
          pointDeVue: "booleen",
          titre: "Barbari, point de vue booléen",
          legende: "Tout mammifère est vertébré ; tout chien est mammifère ; donc quelque chien est vertébré. Deux hachures, aucune croix : la conclusion particulière n'est pas lue. Invalide : si la classe des chiens est vide, les prémisses sont vraies, la conclusion fausse.",
        },
        {
          b: "venn",
          syllogisme: mk("AAI", 1, VERTEBRE),
          pointDeVue: "traditionnel",
          titre: "Barbari, point de vue traditionnel",
          legende: "Même syllogisme, avec une croix par terme (chien, mammifère, vertébré non vides). La croix du chien tombe dans « chien mammifère vertébré » : la conclusion est lue. Valide.",
        },
        {
          b: "venn",
          syllogisme: mk("AAI", 3, { S: "mammifère", P: "vertébré", M: "chien" }),
          pointDeVue: "traditionnel",
          titre: "Darapti, point de vue traditionnel",
          legende: "Tout chien est vertébré ; tout chien est mammifère ; donc quelque mammifère est vertébré. La croix du moyen terme (chien) est dans l'intersection des deux : la conclusion est lue. Au point de vue booléen, il n'y a pas de croix, donc pas de lecture.",
        },
        {
          b: "rem",
          titre: "ce qui s'ajoute exactement",
          t: "Les neuf modes affaiblis (voir le chapitre « Les règles et les noms des modes », section sur la présupposition) sont ceux que **seule** cette croix de non-vacuité fait lire ; les 15 autres sont lus sans aucune croix de ce genre.",
        },
        {
          b: "retenir",
          t: [
            "Un cercle par terme ; 2ᵏ régions pour *k* termes ; huit régions pour un syllogisme.",
            "Hachure = région vide ; croix = région habitée ; croix sur une ligne = l'une ou l'autre.",
            "Universelles d'abord, particulières ensuite, **sans dessiner la conclusion**.",
            "La conclusion est lue si les régions qu'elle exige sont hachurées (universelle) ou habitées (particulière).",
            "Si elle ne l'est pas : invalide, et le dessin donne un contre-modèle.",
            "Point de vue traditionnel : une croix de non-vacuité dans chaque cercle ; elle fait passer de 15 à 24 modes valides.",
          ],
        },
        {
          b: "histoire",
          titre: "au-delà de trois termes",
          t: "Les trois cercles de Venn ne suffisent pas à quatre termes ; Venn lui-même est passé à des ellipses (quatre termes) et à des figures plus complexes. Charles Sanders Peirce, dans les années 1890, a perfectionné le procédé en y ajoutant des croix et des traits qui les relient (d'où nos « croix sur une ligne ») pour exprimer les énoncés existentiels, puis en a tiré ses graphes existentiels, qui ont ouvert la voie à l'étude des diagrammes comme systèmes de preuve.",
        },
      ],
    },
  ],
  exercices: ([
    { id: "v01", niveau: 1, notions: ["trois-cercles", "lire-conclusion", "ordre"], type: "venn", syllogisme: mk("AAA", 1, OISEAU), pointDeVue: bool },
    { id: "v02", niveau: 1, notions: ["trois-cercles", "lire-conclusion"], type: "venn", syllogisme: mk("EAE", 1, CHIEN), pointDeVue: bool },
    {
      id: "v03",
      niveau: 1,
      notions: ["conventions", "principe"],
      type: "qcm",
      question: "Dans un diagramme de Venn, que signifie une région hachurée ?",
      options: [
        { t: "Elle est vide : aucun individu n'y est.", juste: true, pourquoi: "C'est la convention : la hachure supprime la région, elle est vide." },
        { t: "Elle est habitée : un individu au moins s'y trouve.", pourquoi: "C'est le rôle de la croix, pas de la hachure." },
        { t: "On ne sait rien de cette région.", pourquoi: "Une région sur laquelle on ne sait rien reste blanche." },
      ],
    },
    {
      id: "v04",
      niveau: 1,
      notions: ["deux-cercles", "conventions"],
      type: "qcm",
      question: "Sur deux cercles S et P, comment représente-t-on « Quelque S est P » ?",
      options: [
        { t: "Par une croix dans la région commune à S et P.", juste: true, pourquoi: "I habite l'intersection : au moins un individu à la fois S et P." },
        { t: "En hachurant la région commune à S et P.", pourquoi: "Cela représente E (« Aucun S n'est P »)." },
        { t: "En hachurant la région de S hors de P.", pourquoi: "Cela représente A (« Tout S est P »)." },
      ],
    },
    {
      id: "v05",
      niveau: 1,
      notions: ["deux-cercles"],
      type: "vraifaux",
      affirmation: "Pour représenter « Tout S est P », on hachure la partie de S qui est hors de P.",
      juste: true,
      pourquoi: "Dire que tout S est P, c'est dire qu'il n'y a pas de S hors de P : la région « S seul » est vide.",
    },
    { id: "v06", niveau: 2, notions: ["trois-cercles", "lire-conclusion", "croix-ligne"], type: "venn", syllogisme: mk("AII", 1, POETE), pointDeVue: bool },
    { id: "v07", niveau: 2, notions: ["trois-cercles", "lire-conclusion"], type: "venn", syllogisme: mk("EIO", 1, ELEVE), pointDeVue: bool },
    { id: "v08", niveau: 2, notions: ["trois-cercles", "contre-modele", "venn-regles"], type: "venn", syllogisme: mk("AAA", 2, { S: "lion", P: "tigre", M: "félin" }), pointDeVue: bool },
    { id: "v09", niveau: 2, notions: ["trois-cercles", "lire-conclusion"], type: "venn", syllogisme: mk("EAE", 2, POETE), pointDeVue: bool },
    {
      id: "v10",
      niveau: 2,
      notions: ["principe"],
      type: "nombre",
      question: "Combien de régions (l'extérieur compris) compte un diagramme de Venn à trois cercles ?",
      reponse: 8,
      pourquoi: "Chaque cercle coupe chaque région en deux : 2³ = 8 régions : sept dans les cercles et une à l'extérieur.",
    },
    {
      id: "v11",
      niveau: 2,
      notions: ["principe", "deux-cercles"],
      type: "nombre",
      question: "Combien de régions compte un diagramme de Venn à deux cercles ?",
      reponse: 4,
      pourquoi: "2² = 4 : S seul, P seul, S et P, ni l'un ni l'autre.",
    },
    {
      id: "v12",
      niveau: 2,
      notions: ["ordre"],
      type: "qcm",
      question: "Dans quel ordre porte-t-on les prémisses sur le diagramme ?",
      options: [
        { t: "Les universelles d'abord (on hachure), puis les particulières (on met les croix).", juste: true, pourquoi: "Les hachures éliminent des régions : la croix d'une particulière tombe alors dans la bonne région." },
        { t: "La majeure, puis la mineure, quelles que soient leurs formes.", pourquoi: "L'ordre majeure/mineure est sans importance ; ce qui compte, c'est universelle avant particulière." },
        { t: "La conclusion d'abord, pour vérifier ensuite les prémisses.", pourquoi: "On ne dessine jamais la conclusion : on regarde seulement si le dessin des prémisses la contient." },
      ],
    },
    {
      id: "v13",
      niveau: 3,
      notions: ["lire-conclusion"],
      type: "vraifaux",
      affirmation: "Pour tester un syllogisme, on dessine aussi la conclusion sur le diagramme.",
      juste: false,
      pourquoi: "On ne dessine que les prémisses. On regarde ensuite si la conclusion s'y lit déjà ; la dessiner ferait croire qu'elle découle des prémisses.",
    },
    { id: "v14", niveau: 3, notions: ["trois-cercles", "lire-conclusion"], type: "venn", syllogisme: mk("EIO", 2, { S: "animal", P: "arbre", M: "mobile" }), pointDeVue: bool },
    { id: "v15", niveau: 3, notions: ["trois-cercles", "lire-conclusion"], type: "venn", syllogisme: mk("AOO", 2, { S: "animal", P: "chien", M: "mammifère" }), pointDeVue: bool },
    { id: "v16", niveau: 3, notions: ["trois-cercles", "lire-conclusion"], type: "venn", syllogisme: mk("AEE", 2, { S: "chat", P: "chien", M: "félin" }), pointDeVue: bool },
    { id: "v17", niveau: 3, notions: ["croix-ligne", "contre-modele"], type: "venn", syllogisme: mk("AII", 2, POETE), pointDeVue: bool },
    { id: "v18", niveau: 3, notions: ["trois-cercles", "lire-conclusion"], type: "venn", syllogisme: mk("AII", 3, ELEVE), pointDeVue: bool },
    { id: "v19", niveau: 3, notions: ["trois-cercles", "ordre", "croix-ligne"], type: "venn", syllogisme: mk("IAI", 3, ELEVE), pointDeVue: bool },
    {
      id: "v20",
      niveau: 3,
      notions: ["croix-ligne"],
      type: "qcm",
      question: "Que signifie une croix placée sur la ligne entre deux régions ?",
      options: [
        { t: "Un individu au moins se trouve dans l'une de ces deux régions, sans qu'on sache laquelle.", juste: true, pourquoi: "C'est la convention de Venn pour l'incertitude entre deux régions." },
        { t: "Un individu se trouve dans les deux régions à la fois.", pourquoi: "Deux régions distinctes n'ont aucun point commun : un individu ne peut être dans les deux." },
        { t: "Les deux régions sont vides.", pourquoi: "C'est la hachure qui indique qu'une région est vide, non la croix." },
      ],
    },
    {
      id: "v21",
      niveau: 3,
      notions: ["deux-cercles", "conventions"],
      type: "formaliser",
      phrase: "Il n'y a aucun individu qui soit S sans être P.",
      dictionnaire: { S: "x est S", P: "x est P" },
      attendue: "¬∃x(Sx ∧ ¬Px)",
      explication: "Cela revient à hachurer la région « S seul » : c'est la forme A, ou $∀x(Sx → Px)$.",
    },
    { id: "v22", niveau: 4, notions: ["trois-cercles", "lire-conclusion", "ordre"], type: "venn", syllogisme: mk("OAO", 3, { S: "vertébré", P: "terrestre", M: "mammifère" }), pointDeVue: bool },
    { id: "v23", niveau: 4, notions: ["trois-cercles", "lire-conclusion"], type: "venn", syllogisme: mk("EIO", 3, ELEVE), pointDeVue: bool },
    { id: "v24", niveau: 4, notions: ["trois-cercles", "lire-conclusion"], type: "venn", syllogisme: mk("AEE", 4, FELIN), pointDeVue: bool },
    { id: "v25", niveau: 4, notions: ["trois-cercles", "lire-conclusion"], type: "venn", syllogisme: mk("IAI", 4, { S: "nageur", P: "mammifère", M: "marin" }), pointDeVue: bool },
    { id: "v26", niveau: 4, notions: ["trois-cercles", "lire-conclusion"], type: "venn", syllogisme: mk("EIO", 4, { S: "élève", P: "reptile", M: "mammifère" }), pointDeVue: bool },
    { id: "v27", niveau: 4, notions: ["croix-ligne", "contre-modele"], type: "venn", syllogisme: mk("IAI", 1, ELEVE), pointDeVue: bool },
    { id: "v28", niveau: 4, notions: ["contre-modele", "existence"], type: "venn", syllogisme: mk("AAI", 1, OISEAU), pointDeVue: bool },
    { id: "v29", niveau: 4, notions: ["existence", "lire-conclusion"], type: "venn", syllogisme: mk("AAI", 1, OISEAU), pointDeVue: trad },
    {
      id: "v30",
      niveau: 4,
      notions: ["lire-conclusion", "croix-ligne"],
      type: "qcm",
      question: "Une croix est à cheval sur la ligne entre « S et P et M » et « S et P sans M ». La conclusion « Quelque S est P » est-elle lue ?",
      options: [
        { t: "Oui : les deux régions sont dans « S et P », donc l'individu y est quelle que soit celle qu'il occupe.", juste: true, pourquoi: "Une croix sur une ligne prouve la conclusion si les deux régions voisines y satisfont." },
        { t: "Non : une croix sur une ligne ne prouve jamais rien.", pourquoi: "Elle prouve ce qui est vrai des deux régions à la fois." },
        { t: "Non : il faudrait une croix dans chaque région.", pourquoi: "Une seule croix suffit pour qu'un individu existe ; peu importe laquelle des deux régions il occupe." },
      ],
    },
    {
      id: "v31",
      niveau: 4,
      notions: ["contre-modele", "venn-regles"],
      type: "vraifaux",
      affirmation: "Quand la conclusion n'est pas lue sur le diagramme des prémisses, le syllogisme est invalide, et on peut en tirer un contre-modèle.",
      juste: true,
      pourquoi: "Une région laissée libre peut être peuplée sans contredire les prémisses ; on y place un individu qui réfute la conclusion.",
    },
    {
      id: "v32",
      niveau: 4,
      notions: ["trois-cercles", "deux-cercles"],
      type: "formaliser",
      phrase: "Il y a au moins un individu qui est S et P, mais pas M.",
      dictionnaire: { S: "x est S", P: "x est P", M: "x est M" },
      attendue: "∃x(Sx ∧ Px ∧ ¬Mx)",
      explication: "C'est une croix dans la région « S et P sans M ».",
    },
    { id: "v33", niveau: 5, notions: ["existence", "lire-conclusion"], type: "venn", syllogisme: mk("AAI", 3, { S: "mammifère", P: "carnivore", M: "lion" }), pointDeVue: trad },
    { id: "v34", niveau: 5, notions: ["existence", "contre-modele"], type: "venn", syllogisme: mk("AAI", 3, { S: "mammifère", P: "carnivore", M: "lion" }), pointDeVue: bool },
    { id: "v35", niveau: 5, notions: ["existence", "lire-conclusion"], type: "venn", syllogisme: mk("EAO", 1, CHIEN), pointDeVue: trad },
    { id: "v36", niveau: 5, notions: ["existence", "lire-conclusion"], type: "venn", syllogisme: mk("AEO", 4, FELIN), pointDeVue: trad },
    { id: "v37", niveau: 5, notions: ["existence", "venn-regles"], type: "venn", syllogisme: mk("AAI", 4, { S: "animal", P: "chien", M: "mammifère" }), pointDeVue: trad },
    {
      id: "v38",
      niveau: 5,
      notions: ["existence", "venn-regles"],
      type: "qcm",
      question: "Comment le diagramme de Venn rend-il compte du point de vue traditionnel ?",
      options: [
        { t: "On ajoute une croix de non-vacuité dans chacun des trois cercles, avant de lire la conclusion.", juste: true, pourquoi: "C'est la présupposition : chaque terme désigne une classe non vide. Les modes affaiblis deviennent lisibles." },
        { t: "On supprime les hachures des universelles.", pourquoi: "Les hachures expriment le contenu des prémisses universelles : elles restent." },
        { t: "On dessine aussi la conclusion.", pourquoi: "On ne dessine jamais la conclusion, quel que soit le point de vue." },
      ],
    },
    {
      id: "v39",
      niveau: 5,
      notions: ["existence", "lire-conclusion"],
      type: "vraifaux",
      affirmation: "Au point de vue booléen, un diagramme sans aucune croix peut contenir une conclusion particulière.",
      juste: false,
      pourquoi: "Une conclusion particulière (I ou O) demande une croix. Les hachures seules n'en produisent pas : une particulière ne peut suivre que d'une prémisse particulière, ou d'une présupposition d'existence.",
    },
    {
      id: "v40",
      niveau: 5,
      notions: ["venn-regles"],
      type: "qcm",
      question: "Pour AAA en figure 2, le diagramme de Venn et la règle du moyen distribué donnent-ils le même verdict ?",
      options: [
        { t: "Oui : le diagramme ne lit pas la conclusion et la règle du moyen est violée ; l'un et l'autre disent « invalide ».", juste: true, pourquoi: "Les deux méthodes concordent pour les 256 combinaisons de mode et de figure." },
        { t: "Non : la règle dit invalide, le diagramme valide.", pourquoi: "Les deux méthodes ne divergent jamais." },
        { t: "Non : le diagramme dit invalide, la règle valide.", pourquoi: "La règle du moyen distribué est violée (« mammifère » est prédicat de deux A)." },
      ],
    },
    {
      id: "v41",
      niveau: 3,
      notions: ["croix-peirce", "conventions"],
      type: "qcm",
      question: "À qui doit-on la croix qui marque une région habitée dans les diagrammes de Venn ?",
      options: [
        { t: "À Charles Sanders Peirce (vers 1896), qui l'a ajoutée à la méthode de Venn.", juste: true, pourquoi: "Venn ombrait les régions vides, sans marque propre pour les régions habitées ; la croix existentielle est de Peirce." },
        { t: "À Leonhard Euler, dans ses *Lettres à une princesse d'Allemagne*.", pourquoi: "Euler dessinait un cercle par classe et figurait directement les relations ; il ne marquait ni régions vides ni croix." },
        { t: "À George Boole, dans son algèbre de la logique.", pourquoi: "Boole travaillait par équations de classes, sans dessin." },
      ],
    },
    {
      id: "v42",
      niveau: 4,
      notions: ["croix-peirce", "croix-ligne"],
      type: "vraifaux",
      affirmation: "Dans les diagrammes de Venn d'origine (1880), une proposition particulière se marquait déjà par une croix.",
      juste: false,
      pourquoi: "Venn ombrait les régions vides ; la croix pour l'existence est un ajout de Peirce, vers 1896. Les manuels mêlent les deux conventions, d'où l'impression qu'elles sont d'un même auteur.",
    },
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
