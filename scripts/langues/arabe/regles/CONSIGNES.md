# Consignes : les leçons de conjugaison et de grammaire arabes du Truchement

Le Truchement est le module du site HaqqReason où des **francophones apprennent une langue**. Sa maison
de l'arabe a un onglet « Règles » : deux parcours, **Conjugaison** (le verbe : الصَّرْف) et **Grammaire**
(la phrase : النَّحْو), du niveau A1 au niveau C2. Le moteur est déjà écrit (il sert à l'anglais) ; tu
écris le **contenu**, dans un format exact. Les élèves sont des débutants francophones motivés, souvent
musulmans, qui veulent comprendre le Coran, les livres de science et parler l'arabe littéraire.

Ce que tu écris est exactement ce que verront les élèves. **La moindre haraka fausse s'apprend de
travers** : l'arabe de chaque exemple est entièrement vocalisé, avec ses désinences (iʿrāb) justes.

## Une leçon : quatre étapes, toujours dans le même ordre

1. **Le déclic** : une image de la vie de tous les jours, comprise en dix secondes.
2. **La démonstration** : des phrases colorées qui se construisent sous les yeux.
3. **Le défi** : des questions où chaque erreur donne un indice.
4. **Le secret d'expert** : le truc pour ne plus jamais tomber dans le piège.

S'y ajoutent l'**explication** (le cours, posément) et l'**entraînement** (au moins 15 exercices).

## Les types (fichier src/lib/regles/types.ts, à ne pas modifier)

```ts
type Niveau = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
type Code = "s" | "v" | "r" | "t" | "a" | "p" | "n" | "d" | "j" | "c" | "o" | "k" | "x" | "m";

/** Question à choix : la PREMIÈRE option est la bonne (l'ordre est mélangé à l'écran). */
type Choix = { q: string; o: string[]; i: string; e: string; io?: Record<string, string> };
/** Question à écrire : plusieurs réponses acceptées. */
type Ecrire = { q: string; r: string[]; i: string; e: string };
/** Question à toucher : les mots à trouver sont marqués d'une étoile (*مَدْرَسَةٌ). */
type Toucher = { q: string; p: string; i: string; e: string };
/** Phrase à remettre dans l'ordre : les morceaux dans le bon ordre (mélangés à l'écran), sans la ponctuation finale. */
type Ordre = { q: string; m: string[]; fin?: "." | "?" | "!"; alt?: string[][]; i: string; e: string };
/** Phrase à corriger : la phrase fautive telle qu'on la montre, et les phrases corrigées acceptées. */
type Corriger = { q: string; f: string; r: string[]; i: string; e: string };
type Exercice = (Choix | Ecrire | Toucher | Ordre | Corriger) & { d?: 1 | 2 | 3 }; // 1 échauffement, 2 entraînement, 3 expert

type Lecon = {
  id: string;            // commence par "ar-" ; unique dans tout le parcours
  niveau: Niveau;
  titre: string;         // le titre de l'aventure (français)
  notion: string;        // le nom de la notion dans un cahier d'école : « L'accompli (الْمَاضِي) »
  heros: string;         // un ou deux émojis
  declic: { scene: string /* quelques émojis */; image: string /* la métaphore, une phrase forte */; sens: string /* 2-3 phrases */ };
  demo: {
    legende?: Partial<Record<Code, string>>;     // libellés des couleurs utilisées dans CETTE leçon
    etapes: { p: string /* phrase arabe colorée */; n: string /* note en français */ }[]; // 4 à 6 étapes
  };
  defi: (Choix | Ecrire | Toucher)[];            // 6 à 8 questions
  secret: { titre: string; texte: string; formule?: string };
};

type Cours = {
  regle: string;                                  // la règle en clair, quelques phrases
  forme?: { nom: string; modele: string; exemple: string }[]; // comment on fabrique la forme
  usages: { quand: string; en: string; fr: string }[];        // « en » = l'exemple ARABE, « fr » sa traduction
  francais: string;                               // ce qui ressemble au français, et ce qui change
  pieges: { faux: string; juste: string; pourquoi: string }[]; // les pièges des francophones
  retenir: string;                                // à retenir, en une phrase
};
```

## Les phrases colorées : `[code:texte]`

Dans `demo.etapes[].p`, `forme[].exemple`, `usages[].en`, `pieges[].faux/juste`, on colore des morceaux
d'arabe : `[s:الْوَلَدُ]`. Ce qui est hors crochets s'affiche normalement. Couleurs :

- `s` le sujet (فَاعِل, مُبْتَدَأ) · `v` le verbe · `r` la racine (les lettres radicales)
- `t` la terminaison, la désinence (ـتُ ـنَا ـُونَ, la voyelle finale du cas)
- `a` le préfixe de conjugaison (يَـ تَـ أَ نَـ) ou la particule qui commande (لَمْ لَنْ أَنْ إِنَّ كَانَ)
- `p` le moule (les lettres ajoutées à la racine : مُـ ـَا ـتَـ اِسْتَـ)
- `n` le nom · `d` l'article الـ · `j` l'adjectif (نَعْت) · `c` le complément · `o` le pronom (isolé ou attaché)
- `k` le mot-lien (préposition, conjonction) · `x` le piège (souligné) · `m` la lettre muette (alif de liaison,
  lâm solaire, alif après le wâw du pluriel)

Donne dans `legende` le sens précis des couleurs utilisées par la leçon
(`{ r: "la racine ك ت ب", t: "la terminaison : qui a agi" }`).

**On peut couper un mot en morceaux** (`[r:كَتَبْ][t:تُ]`), mais **jamais entre une lettre et sa haraka** :
chaque haraka reste dans le morceau de sa lettre (`[r:كَتَبُ][t:وا]`, pas `[r:كَتَب][t:ُوا]`). Un morceau ne
commence jamais par une haraka.

## L'arabe

- Arabe littéraire (fuṣḥā), phrases courtes et naturelles, vocabulaire simple au niveau A, plus riche ensuite.
- **Tout l'arabe est vocalisé**, lettre par lettre : fatha, damma, kasra, soukoun, chadda + voyelle,
  tanwîn, désinences. Ne portent rien : alif de prolongation, wâw/yâ de prolongation, alif maqsûra,
  alif muet après le wâw du pluriel, alif de liaison ; devant une lettre solaire, le lâm de l'article ne
  porte rien et la lettre suivante prend la chadda (`الشَّمْسُ`) ; devant une lunaire, `الْ` (`الْقَمَرُ`).
- Deux soukouns ne se suivent jamais : devant l'alif de liaison (`الْ`, `اِسْمٌ`…), un mot fini par un
  soukoun prend une voyelle (`كَتَبَتِ الْبِنْتُ`, `مِنَ الْبَيْتِ`, `عَنِ الْأَمْرِ`, `لَمْ يَكْتُبِ الدَّرْسَ`).
- L'iʿrāb est exact : nominatif, accusatif, génitif, subjonctif, apocopé ; accords en genre et en nombre ;
  un pluriel de choses s'accorde au féminin singulier.
- Dans un texte français, l'arabe s'écrit tel quel : « le verbe كَتَبَ ». Pas de translittération sans
  l'arabe ; on peut ajouter la translittération entre parenthèses : « كَتَبَ (kataba) ».
- Pas de citation du Coran ni de hadith (pour ne jamais risquer d'erreur dans un texte sacré) : écris
  tes propres phrases. Rien de contraire à l'islam ; le site est un site islamique.

## Les questions

- `q` est en français (avec l'arabe utile dedans) ; `i` est l'indice donné après une erreur (sans
  donner la réponse) ; `e` est l'explication montrée après la réponse (une ou deux phrases).
- **Choix** : 3 ou 4 options, la bonne en premier ; options plausibles (les vraies erreurs des élèves).
  C'est le type à privilégier dès que la réponse dépend des **harakat** (désinences, voyelles).
- **Écrire** : la réponse se tape ; **les harakat ne sont pas vérifiées** (l'élève peut ne pas les
  taper). N'utilise donc ce type que si la réponse se distingue par ses **lettres** (une forme
  conjuguée, un pluriel, un pronom attaché). Mets dans `r` la réponse vocalisée et ses variantes.
  Une réponse en français est possible aussi (« Que veut dire… ? »).
- **Toucher** : une phrase arabe dont les mots à trouver portent une étoile collée (`*الْوَلَدُ`).
- **Ordre** : les morceaux (mots ou groupes) dans le bon ordre ; `alt` liste d'autres ordres justes.
- **Corriger** : l'erreur doit porter sur des **lettres** (pas seulement des harakat), puisqu'on tape.

## Les fichiers

Pour chaque section (`conjugaison` ou `grammaire`) et chaque palier (`a` = A1-A2, `b` = B1-B2,
`c` = C1-C2) :

1. `src/lib/regles/arabe/<section>-<palier>.ts` :

   ```ts
   import type { Lecon } from "../types";
   /* Le Truchement, arabe : conjugaison, niveaux A1 et A2. */
   export const AR_CONJUGAISON_A: Lecon[] = [ /* les leçons, dans l'ordre du parcours */ ];
   ```

   (`AR_GRAMMAIRE_B`, etc. : `AR_` + section en majuscules + `_` + palier en majuscule.)

2. `src/lib/regles/cours/ar-<section>-<palier>.ts` :

   ```ts
   import type { Cours } from "../types";
   export const COURS: Record<string, Cours> = { "ar-accompli": { … }, … };
   ```

3. `src/lib/regles/entrainement/ar-<section>-<niveau en minuscules>.json` (un fichier par niveau :
   `ar-conjugaison-a1.json`, `ar-conjugaison-a2.json`) : `{ "<id de leçon>": [ exercices… ], … }`, au
   moins **15 exercices par leçon**, des cinq types, avec `d` (1, 2 ou 3) : un tiers de chaque.

## Exemple complet (une leçon A1 de conjugaison, déjà écrite : ne la recopie pas, prends-la pour modèle)

```ts
{
  id: "ar-accompli",
  niveau: "A1",
  titre: "Les traces de pas dans le sable",
  notion: "L'accompli (الْمَاضِي) : qui a fait l'action ?",
  heros: "👣",
  declic: {
    scene: "🏜️ 👣 🐪",
    image: "L'accompli, c'est une trace de pas dans le sable : l'action est finie, il reste sa marque.",
    sens: "Pour une action terminée, l'arabe garde le verbe كَتَبَ (il a écrit) et colle à la fin une terminaison qui dit qui a agi : كَتَبْتُ, j'ai écrit ; كَتَبْنَا, nous avons écrit. Pas de « j'ai » devant : tout est dans la fin du verbe.",
  },
  demo: {
    legende: { r: "la racine ك ت ب, le sens « écrire »", t: "la terminaison : qui a écrit" },
    etapes: [
      { p: "[r:كَتَبَ] الْوَلَدُ.", n: "Il a écrit : la forme du dictionnaire, sans terminaison ajoutée." },
      { p: "[r:كَتَبَ][t:تْ] فَاطِمَةُ.", n: "Elle a écrit : ـتْ, un tâ avec soukoun (devant الْـ, il prend une kasra : كَتَبَتِ الْبِنْتُ)." },
      { p: "[r:كَتَبْ][t:تُ] رِسَالَةً.", n: "J'ai écrit une lettre : ـتُ ; la dernière lettre de la racine prend un soukoun." },
      { p: "[r:كَتَبْ][t:نَا] الدَّرْسَ.", n: "Nous avons écrit la leçon : ـنَا." },
      { p: "[r:كَتَبُ][t:وا] كَثِيرًا.", n: "Ils ont écrit beaucoup : ـُوا, et l'alif final ne se prononce pas." },
    ],
  },
  defi: [
    { q: "« J'ai écrit » se dit…", o: ["كَتَبْتُ", "كَتَبَتْ", "كَتَبَ"], i: "Cherche la terminaison ـتُ.", e: "ـتُ (tu) = je ; ـَتْ (tat) = elle." },
    { q: "Écris « nous avons écrit » (les harakat sont facultatives).", r: ["كَتَبْنَا", "كتبنا"], i: "La terminaison de « nous » est ـنَا.", e: "كَتَبْنَا : soukoun sur le bâ, puis ـنَا." },
    { q: "Touche le verbe qui dit « elle a écrit ».", p: "*كَتَبَتْ فَاطِمَةُ رِسَالَةً.", i: "Le verbe se termine par un tâ avec soukoun.", e: "كَتَبَتْ : ـَتْ marque « elle »." },
  ],
  secret: {
    titre: "Le soukoun qui annonce « je, tu, nous »",
    texte: "Devant ـتُ, ـتَ, ـتِ, ـنَا (je, tu, nous), la dernière lettre de la racine porte toujours un soukoun : كَتَبْتُ. Devant ـَتْ (elle), elle garde sa fatha : كَتَبَتْ. Ce soukoun suffit à reconnaître « je » de « elle ».",
    formule: "كَتَبْ + تُ = كَتَبْتُ (j'ai écrit) · كَتَبَ + تْ = كَتَبَتْ (elle a écrit)",
  },
}
```

## Vérifier avant de rendre

1. `npx tsx scripts/langues/arabe/regles/valider.mts <section> <palier>` (par exemple
   `conjugaison a`) : à relancer jusqu'à « Tout est bon. ». Il vérifie la forme, les identifiants, le
   nombre de questions et d'exercices, la vocalisation de l'arabe, les morceaux colorés.
2. Le contrôleur ne voit pas tout : **relis chaque phrase arabe deux fois** (harakat, iʿrāb, accords) et
   chaque question (la bonne réponse est-elle vraiment la seule bonne ?). En cas de doute, simplifie.

## Les leçons ajoutées (« plus »)

Pour rendre le parcours complet, on **ajoute** des leçons entre celles qui existent, sans rien retirer
ni modifier. Elles vont dans des fichiers à part, pour chaque section et chaque palier :

1. `src/lib/regles/arabe/<section>-plus-<palier>.ts` : une liste d'**ajouts** `{ apres, lecon }` :

   ```ts
   import type { Ajout } from "../types";
   export const AR_CONJUGAISON_PLUS_A: Ajout[] = [
     { apres: "ar-inaccompli", lecon: { id: "ar-voyelle-inaccompli", niveau: "A1", … } },
   ];
   ```

   `apres` nomme la leçon (déjà là, ou ajoutée plus haut dans la même liste) **du même niveau** après
   laquelle la nouvelle se place. Quand plusieurs leçons nouvelles se suivent, chaîne-les : la
   deuxième se place après la première (`apres: "<id de la première>"`), sinon elles s'inverseraient.
2. `src/lib/regles/cours/ar-<section>-plus-<palier>.ts` : `export const COURS: Record<string, Cours> = { … }`.
3. `src/lib/regles/entrainement/ar-<section>-plus-<niveau>.json` : `{ "<id>": [ exercices… ] }`.

Une leçon ajoutée a exactement la même forme qu'une autre (déclic, démonstration de 4 à 6 étapes, défi
de 6 à 8 questions, secret, explication, au moins 15 exercices des cinq types avec `d`). Elle ne
répète pas une leçon existante : lis d'abord les leçons du palier pour t'appuyer sur ce qui est déjà
enseigné, et renvoie-y dans l'explication si utile.

Contrôle : `npx tsx scripts/langues/arabe/regles/valider.mts <section> <palier> plus` doit finir sur
« Tout est bon. ».
