# Consignes : les histoires arabes du Truchement

Le Truchement est le module du site HaqqReason où des **francophones apprennent les langues**. Sa
maison de l'arabe propose une bibliothèque d'histoires en arabe standard (fuṣḥā), du niveau A1 au
niveau C2, **entièrement vocalisées**. Dans la liseuse, **chaque mot touché s'affiche en français
instantanément**, avec la traduction de toute la phrase, et chaque phrase se lit à voix haute : tout
est donc préparé d'avance, mot par mot, phrase par phrase. Ce que tu écris est exactement ce que
verront les élèves.

## Le format d'un lot

Un lot est un fichier `scripts/langues/arabe/histoires/sortie/<id>/pages-NN.json` :

```json
{
  "debut": 1,
  "lexique": {
    "سليم": ["Salim (prénom)", "سَلِيمٌ", "np"],
    "البئر": ["le puits", "بِئْرٌ", "n", "puits"]
  },
  "pages": [
    {
      "titre": "الْفَصْلُ الْأَوَّلُ: الْقَرْيَةُ",
      "titreFr": "Chapitre 1 : Le village",
      "p": [
        [
          {
            "ar": "يَسْكُنُ سَلِيمٌ فِي قَرْيَةٍ صَغِيرَةٍ.",
            "fr": "Salim habite dans un petit village.",
            "g": {
              "يسكن": ["habite", "سَكَنَ", "v", "habiter"],
              "قرية": ["un village", "قَرْيَةٌ", "n", "village"],
              "صغيرة": ["petit", "صَغِيرٌ", "a", "petit"]
            }
          }
        ]
      ]
    }
  ]
}
```

- `debut` : le numéro de la première page du lot (1 pour le premier lot).
- `pages` : chaque page a sa liste de paragraphes `p` ; chaque paragraphe est une liste de
  phrases. `titre` (en arabe vocalisé) et `titreFr` (facultatifs) ouvrent un chapitre.
- Une phrase : `ar` (la phrase arabe vocalisée), `fr` (sa traduction française, naturelle et
  fidèle), `g` (les mots de la phrase, en français, dans **ce** contexte).

## Les gloses : chaque mot, en français

Un « mot » est ce qui est entre deux espaces, avec ses particules collées : وَذَهَبَ، بِالْقَلَمِ،
كِتَابُهُ، فَقَالَ، لِلْبَيْتِ sont chacun **un** mot, glosé en entier.

Une glose est un petit tableau : `[sens, lemme, nature, sens de base]`.

1. **sens** : la traduction du mot **dans cette phrase**, avec ses particules, en 1 à 6 mots
   français (وَذَهَبَ : « et il alla » ; بِالْقَلَمِ : « avec le stylo » ; كِتَابُهُ : « son livre » ;
   سَيَكْتُبُ : « il écrira »).
2. **lemme** : la forme de dictionnaire, **vocalisée** : le verbe à l'accompli, 3ᵉ personne du
   masculin singulier (ذَهَبَ، قَالَ، اسْتَقْبَلَ) ; le nom et l'adjectif au singulier indéfini, avec
   tanwīn (كِتَابٌ، صَغِيرٌ، مَدْرَسَةٌ) ; les particules telles quelles (فِي، إِلَى).
3. **nature** : `n` nom, `v` verbe, `a` adjectif, `d` adverbe, `p` pronom, `r` préposition,
   `c` conjonction, `t` démonstratif ou déterminant, `x` particule, `np` nom propre.
4. **sens de base** (seulement si le mot est fléchi ou porte des particules) : le sens du lemme,
   tel qu'on le rangerait dans un dictionnaire (« aller », « livre », « petit »).

Où mettre les gloses :
- **`g` de la phrase** : la clé est le mot **sans ses harakat et sans la ponctuation autour**
  (وَذَهَبَ → `وذهب` ; «تَعَالَ!» → `تعال` ; الْمَدْرَسَةِ، → `المدرسة`). Les hamzas, la tāʾ marbūṭa
  et l'alif maqṣūra restent tels qu'écrits (أ، إ، ؤ، ئ، ة، ى). Si le même mot revient deux fois
  dans la phrase avec deux sens différents, la deuxième occurrence se note `mot#2`.
- **`lexique` du lot** : pour un mot qui garde le même sens dans tout le lot (un prénom, un lieu,
  un objet de l'histoire), une seule glose suffit, même clé sans harakat. La glose de la phrase
  l'emporte sur celle du lexique.
- **Mots-outils** : une centaine de petits mots courants, quand ils sont seuls (فِي، مِنْ، إِلَى،
  عَلَى، هُوَ، هِيَ، هَذَا، الَّذِي، لَا، لَمْ، قَدْ، ثُمَّ، أَنْ، كَانَ، جِدًّا…) ont déjà une glose
  générale dans `scripts/langues/arabe/histoires/mots-outils.json`. Tu n'as pas à les gloser, sauf
  si leur sens dans la phrase est particulier (مَنْ « qui ? » et non مِنْ « de » ; مَا « ne… pas » et
  non « ce que » ; إِنْ « si ») : glose-les alors dans `g`. Collés à une autre particule (وَفِي،
  فَهُوَ), ce sont des mots à gloser.

**Chaque mot** de chaque phrase doit trouver sa glose (phrase, lexique ou mots-outils) : le
contrôle signale tout mot oublié.

La traduction `fr` de la phrase est naturelle, en bon français, fidèle au sens et au ton (comme
dans un livre bilingue de qualité).

## L'arabe : entièrement vocalisé

- Chaque lettre porte sa haraka (fatha, damma, kasra, soukoun ou chadda + voyelle), **dernière
  lettre comprise**, juste selon la grammaire (iʿrāb : الْوَلَدُ sujet, رَأَيْتُ الْوَلَدَ, مَعَ الْوَلَدِ).
- Sans haraka : l'alif de prolongation (كِتَابٌ), le wāw et le yāʾ de prolongation (نُورٌ، كَبِيرٌ),
  l'alif maqṣūra (عَلَى), l'alif de liaison (ابْنٌ ; اِبْنٌ en tête de phrase), le lām de l'article
  devant une lettre solaire (الشَّمْسُ), l'alif après le wāw du pluriel (ذَهَبُوا).
- Jamais deux soukouns qui se suivent d'un mot à l'autre : mets la voyelle de liaison
  (كَتَبَتِ الْبِنْتُ، مِنَ الْبَيْتِ، عَنِ الدَّرْسِ، هُمُ الطُّلَّابُ).
- Ponctuation arabe : la virgule `،`, le point d'interrogation `؟`, le point `.`, `!`, `:` et les
  guillemets « » pour les dialogues. Pas de chiffres (les nombres en lettres), pas de tatwīl.

## Le fichier de présentation `meta.json`

```json
{
  "id": "ar-le-puits-du-village",
  "titre": "بِئْرُ الْقَرْيَةِ",
  "titreFr": "Le puits du village",
  "auteur": "HaqqReason",
  "niveau": "A1",
  "genre": "Aventure",
  "resume": "Deux ou trois phrases en français qui donnent envie de lire, sans révéler la fin.",
  "questions": [
    { "q": "Où habite Salim ?", "o": ["Dans un petit village", "Dans une grande ville", "Au bord de la mer"], "i": "Relis la première page.", "e": "Salim habite dans un petit village, près des collines." }
  ]
}
```

- `id` commence **toujours** par `ar-`, suivi du titre français en minuscules et tirets.
- `questions` : 8 questions de compréhension à choix (`o` : 3 options, **la bonne en premier**),
  dans l'ordre de l'histoire, avec indice `i` et correction `e` en phrases complètes. Pour A1, A2
  et B1, questions et options en français ; de B2 à C2, questions et options en arabe vocalisé
  (indice et correction toujours en français).

## Écrire une histoire originale

| Niveau | Pages | Mots par page | Langue |
|---|---|---|---|
| A1 | 8 | 45 à 95 | phrases nominales, présent (inaccompli), هُنَاكَ، عِنْدَ، لِـ ; phrases de 3 à 8 mots ; vocabulaire très courant |
| A2 | 9 | 65 à 125 | accompli (passé), سَـ/سَوْفَ, comparatifs, nombres, لَمْ/لَنْ ; phrases de 12 mots au plus |
| B1 | 10 | 85 à 160 | subordonnées (أَنْ، لِأَنَّ، عِنْدَمَا، الَّذِي), كَانَ et إِنَّ et leurs sœurs, passif simple, dialogues |
| B2 | 10 | 100 à 185 | formes dérivées (II à X), maṣdar, participes, conditionnel (إِذَا، لَوْ), style vivant |
| C1 | 10 | 115 à 210 | vocabulaire précis et nuancé, phrases amples bien liées, registres variés (dialogue, récit, ironie légère) |
| C2 | 10 | 130 à 230 | prose littéraire : vocabulaire rare et exact, images, tournures classiques ; le niveau d'une bonne nouvelle publiée |

- Une vraie histoire : des personnages attachants, un problème, des rebondissements, une fin qui
  fait plaisir. Des chapitres (titre en arabe et en français), des dialogues entre « ».
- Chaque page se lit seule (une scène, un moment), et donne envie de tourner la page.
- Des personnages aux prénoms variés (arabes, français, d'ailleurs), dans des lieux variés (le
  monde arabe, la France, ailleurs).
- Écris l'histoire en plusieurs lots : au plus 4 pages par lot en A1 et A2, 3 de B1 à C2
  (`pages-01.json`, `pages-02.json`… avec le bon `debut`).
- Contenu sain et familial : pas d'alcool, pas de relation amoureuse, pas de violence gratuite,
  pas de jeux d'argent, pas de sujet religieux polémique, rien sur le poids ou les régimes. La vie
  musulmane peut apparaître naturellement (la prière, le Ramadan, l'Aïd, la mosquée), avec respect.

## Le contrôle

`npx tsx scripts/langues/arabe/histoires/valider.mts <id>` (depuis /home/claude/haqqreason) doit
finir sur « 0 problème(s) ». Il vérifie le format, les gloses (aucun mot oublié, clés existantes),
les harakat, les soukouns qui se suivent, les pages et les questions. Pendant l'écriture, tu peux
contrôler un seul lot : `npx tsx scripts/langues/arabe/histoires/valider.mts <id> pages-02.json`.
Relis ensuite toi-même l'arabe (iʿrāb, accords, hamzas) : le contrôle ne voit pas les fautes de
grammaire.

## Les histoires longues

La bibliothèque a aussi des **histoires longues**, pour les élèves qui veulent un vrai livre :
plus de chapitres, une intrigue plus riche (plusieurs personnages, une énigme ou une quête, des
retournements), mais des pages de la même longueur que les autres (elles se lisent sur un
téléphone). Dans `meta.json`, ajoute `"longue": true`.

| Niveau | Pages | Mots par page |
|---|---|---|
| A1 | 12 | 45 à 95 |
| A2 | 14 | 65 à 125 |
| B1 | 16 | 85 à 160 |
| B2 | 16 | 100 à 185 |
| C1 | 18 | 115 à 210 |
| C2 | 18 | 130 à 230 |

- 8 à 12 questions de compréhension, réparties sur toute l'histoire.
- Lots de 3 pages au plus (4 en A1 et A2), avec le bon `debut`.
- Le reste ne change pas : chaque mot glosé, tout vocalisé, le contrôle doit finir sur
  « 0 problème(s) ».
