# Consignes : « Comprendre l'arabe » (Le Polyglotte)

Le Polyglotte est le module du site HaqqReason où des **francophones apprennent les langues**. Dans
sa maison de l'arabe, la partie « Comprendre l'arabe » montre **comment la langue est construite** :
les racines et les schèmes (un même noyau de trois lettres donne des dizaines de mots), et des textes
expliqués mot à mot. Ce que tu écris est exactement ce que verront les élèves : **la moindre haraka
fausse s'apprend de travers**. Tout l'arabe est entièrement vocalisé, comme dans
`scripts/langues/arabe/vocabulaire/CONSIGNES.md` (lis sa partie « Les harakat »).

Tout se fait depuis `/home/claude/haqqreason`.

## 1. Les racines

Fichier `scripts/langues/arabe/comprendre/racines/<NN>.json` (le numéro t'est donné) : une liste de
racines, **de la plus importante à la moins importante** :

```json
[
  {
    "racine": "كتب",
    "sens": "écrire",
    "importance": 1,
    "mots": [
      { "ar": "كَتَبَ", "fr": "écrire", "scheme": "فَعَلَ", "note": "le verbe de base" },
      { "ar": "كِتَابٌ", "fr": "livre", "scheme": "فِعَالٌ", "note": "ce qui est écrit" },
      { "ar": "كَاتِبٌ", "fr": "écrivain", "scheme": "فَاعِلٌ", "note": "celui qui écrit" },
      { "ar": "مَكْتُوبٌ", "fr": "écrit, lettre", "scheme": "مَفْعُولٌ", "note": "ce qui a été écrit" },
      { "ar": "مَكْتَبٌ", "fr": "bureau", "scheme": "مَفْعَلٌ", "note": "le lieu où l'on écrit" },
      { "ar": "مَكْتَبَةٌ", "fr": "bibliothèque, librairie", "scheme": "مَفْعَلَةٌ", "note": "le lieu des livres" }
    ]
  }
]
```

- `racine` : les trois (ou quatre) lettres, collées, sans harakat (`كتب`, `قول`, `رأي`, `ترجم`).
- `sens` : le sens commun de la racine, en français, en quelques mots.
- `importance` : 1 (racine indispensable, très productive), 2 (courante), 3 (utile).
- `mots` : **5 à 10 mots** de cette racine, courants en arabe standard, choisis pour montrer des
  **schèmes différents** (verbe de base, formes dérivées, nom d'agent, nom de patient, nom de lieu,
  maṣdar, pluriel brisé utile…). Chaque mot :
  - `ar` : le mot vocalisé (verbe à l'accompli 3ᵉ pers. masc. sing., nom au singulier indéfini avec
    tanwīn, comme dans le vocabulaire) ;
  - `fr` : son sens ;
  - `scheme` : son schème (وَزْن), vocalisé, écrit avec فـ عـ لـ à la place des lettres de la racine
    (`فَاعِلٌ`, `مَفْعُولٌ`, `اِسْتَفْعَلَ`, `تَفْعِيلٌ`, `فُعُولٌ`) ; pour une racine de quatre lettres,
    فـ عـ لـ لـ (`فَعْلَلَ`, `مُفَعْلِلٌ`). Pour une racine faible ou sourde, le schème « théorique »
    (`فَاعِلٌ` pour قَائِلٌ, `فَعَلَ` pour قَالَ) ;
  - `note` : ce que le schème apporte au sens, en quelques mots (« celui qui fait », « le lieu où »,
    « faire faire », « demander à »).
- Pas de nom propre ; rien qui heurterait des musulmans pratiquants (le site est un site islamique).

Contrôle : `npx tsx scripts/langues/arabe/comprendre/valider.mts racines` doit finir sur
« 0 problème(s) ». Il vérifie la vocalisation et que chaque mot suit bien son schème (les lettres de
la racine à la place de ف ع ل) ; pour les racines faibles, hamzées ou sourdes, il ne fait qu'un avis.

## 2. Les textes expliqués

Un fichier par texte : `scripts/langues/arabe/comprendre/textes/<id>.json`, l'`id` commence par
`tx-` suivi du niveau et du titre français en minuscules et tirets (`tx-a1-ma-famille`).

```json
{
  "id": "tx-a1-ma-famille",
  "niveau": "A1",
  "titre": "أُسْرَتِي",
  "titreFr": "Ma famille",
  "phrases": [
    {
      "ar": "أُسْرَتِي صَغِيرَةٌ.",
      "fr": "Ma famille est petite.",
      "mots": [
        { "ar": "أُسْرَتِي", "fr": "ma famille", "role": "mubtada", "racine": "أسر", "note": "nom + pronom attaché ـِي (mon, ma)" },
        { "ar": "صَغِيرَةٌ", "fr": "petite", "role": "khabar", "racine": "صغر", "note": "au féminin, comme أُسْرَةٌ" }
      ],
      "remarque": "Une phrase nominale : pas de verbe « être » au présent."
    }
  ],
  "questions": [
    { "q": "Comment est la famille ?", "o": ["Petite", "Grande", "Nombreuse"], "i": "Relis la première phrase.", "e": "صَغِيرَةٌ veut dire « petite »." }
  ]
}
```

- `phrases` : **6 à 10 phrases** qui se suivent (un vrai petit texte : récit, description, lettre,
  article), entièrement vocalisées, avec leur traduction française naturelle.
- `mots` : **chaque mot** de la phrase, dans l'ordre, tel qu'il est écrit (avec ses particules, sans
  la ponctuation) : `ar` (exactement le mot de la phrase), `fr` (son sens ici), `role` (sa fonction,
  dans la liste ci-dessous), `racine` (ses lettres collées, ou `""` pour un mot-outil sans racine utile),
  `note` (ce qu'il faut voir dans ce mot : forme, cas, accord, préfixe… en une ligne).
- Rôles permis : `verbe`, `fa3il` (sujet du verbe), `maf3oul` (complément d'objet), `mubtada` (sujet de
  la phrase nominale), `khabar` (prédicat), `ism-kana` / `khabar-kana`, `ism-inna` / `khabar-inna`,
  `majrour` (nom après préposition), `moudaf-ilayh` (complément du nom), `na3t` (adjectif épithète),
  `hal` (complément d'état), `tamyiz`, `zarf` (complément de temps ou de lieu), `harf` (préposition,
  conjonction, particule), `damir` (pronom isolé), `ism-mawsoul` (relatif), `ism-ishara` (démonstratif),
  `mounada` (apostrophé), `autre`. Un mot qui porte plusieurs choses (وَذَهَبَ، بِالْقَلَمِ) prend le rôle
  de son mot principal, et la note explique la particule.
- `remarque` : le point de langue à remarquer dans la phrase, en une ou deux phrases.
- `questions` : **4 à 6 questions** de compréhension à choix (3 options, **la bonne en premier**),
  avec indice `i` et correction `e` ; en français pour A1-B1, en arabe vocalisé de B2 à C2 (indice et
  correction toujours en français).
- Longueur des phrases : A1 3 à 7 mots, A2 4 à 10, B1 6 à 13, B2 7 à 15, C1 8 à 18, C2 8 à 20.
- Contenu sain et varié (vie quotidienne, villes, nature, sciences, histoire, savants de l'islam, vie
  musulmane), sans citation du Coran ni de hadith.

Contrôle : `npx tsx scripts/langues/arabe/comprendre/valider.mts textes [<id>]` doit finir sur
« 0 problème(s) ». Il vérifie le format, la vocalisation, que les mots analysés sont exactement ceux de
la phrase, les rôles et les questions.

## Relire

Le contrôle ne voit pas tout : relis chaque haraka, chaque iʿrāb (la fonction dite dans `role` doit
correspondre au cas de la dernière voyelle), chaque racine, chaque sens. Vise zéro faute : ton travail
sera relu.
