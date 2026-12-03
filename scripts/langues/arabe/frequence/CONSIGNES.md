# Consignes : les mots arabes par fréquence (Le Polyglotte)

Le Polyglotte est le module du site HaqqReason où des **francophones apprennent les langues**. Sa
maison de l'arabe enseigne l'**arabe littéraire moderne** (al-fuṣḥā : livres, presse, religion,
discours). Elle a déjà 1 690 mots rangés en 36 thèmes (`existants.tsv`). On ajoute un parcours
**« Les mots par fréquence »** : environ **4 600 mots**, du plus utile au plus rare, que l'élève
apprend cent par cent (« les 100 premiers mots », « les mots 101 à 200 »…). Un élève qui connaît
les 1 000 premiers comprend déjà l'essentiel d'un texte simple ; avec les 4 000 premiers, il lit la
presse. **Ce que tu écris est exactement ce que verront les élèves : la moindre haraka fausse
s'apprend de travers.** Au moindre doute sur un mot, sa vocalisation ou son sens, vérifie-le dans
ta mémoire des grands dictionnaires (Lane, Kazimirski, al-Muʿjam al-Wasīṭ, Reig, Baranov) ; si le
doute reste, choisis un autre mot.

Tout se fait depuis `/home/claude/haqqreason`, dans `scripts/langues/arabe/frequence/`.

## Étape 1 : la liste (un seul rédacteur)

Fichiers `liste/01.txt`, `liste/02.txt`… (500 rangs par fichier : 1-500 dans `01.txt`, 501-1000
dans `02.txt`…), une ligne par mot :

```
1 | فِي | dans, en | prep | ar:essentiels:fi
2 | مِنْ | de, depuis, parmi | prep |
3 | كَانَ | être (au passé), exister | v | ar:verbes:kana
```

`rang | arabe | français | nature | reprise`

1. **rang** : 1, 2, 3… sans trou, d'un fichier à l'autre.
2. **arabe** : la forme de dictionnaire, **entièrement vocalisée** (voir « Vocalisation » plus bas) :
   verbe à l'accompli, 3ᵉ personne du masculin singulier (`كَتَبَ`, `اِسْتَقْبَلَ`) ; nom et adjectif
   au singulier indéfini nominatif avec tanwīn (`كِتَابٌ`, `جَمِيلٌ`), diptotes sans tanwīn
   (`أَحْمَرُ`) ; un mot toujours défini garde l'article (`اللّٰهُ`, `الْيَوْمَ`) ; les particules telles
   quelles (`فِي`, `لَمْ`). Lettres arabes, harakat et espaces seulement.
3. **français** : le sens, court et exact ; plusieurs sens courants séparés par des virgules, le
   plus fréquent d'abord (« dans, en »). Pour un verbe, l'infinitif (« écrire »).
4. **nature** : `n` nom · `v` verbe · `adj` adjectif · `adv` adverbe · `expr` expression figée ·
   `prep` préposition · `pron` pronom · `conj` conjonction · `det` déterminant ou mot-outil
   (particules, négations, interrogatifs, démonstratifs).
5. **reprise** : si ce mot, **avec ce sens**, est déjà dans `existants.tsv` (même vocalisation),
   écris son identifiant (`ar:maison:bayt`) : sa fiche existante sera reprise telle quelle et
   l'élève garde ses progrès. Un mot déjà présent avec un **autre sens** (homographe) : `≠`.
   Sinon, rien (le champ reste vide). Chaque identifiant ne se reprend qu'une fois. Cherche dans
   `existants.tsv` **avant** chaque mot (`grep` sur le mot sans harakat, ou lis le fichier).

### Le classement

Range les mots comme un **dictionnaire de fréquence de l'arabe standard moderne** (corpus de
presse, de livres, de textes religieux et de conversations en fuṣḥā), en pensant à un élève
francophone qui veut comprendre au plus vite : à fréquence voisine, le mot le plus utile passe
devant. Tu travailles de mémoire (ne recopie aucune liste publiée).

- 1 à 100 : les mots-outils et les mots qui tiennent toute phrase (فِي، مِنْ، أَنَّ، كَانَ، قَالَ،
  هٰذَا، الَّذِي، كُلٌّ، بَعْدَ، يَوْمٌ، اللّٰهُ…).
- 101 à 700 : les mots très fréquents (A1) ; 701 à 1 500 : fréquents (A2) ; 1 501 à 2 500 :
  courants dans les livres et la presse (B1) ; 2 501 à 3 400 : ceux d'un lecteur cultivé (B2) ;
  3 401 à 4 100 : moins fréquents mais utiles (C1) ; au-delà : rares, soutenus, littéraires (C2).
- **Un lemme par ligne** : pas de formes fléchies (pas de `كَتَبُوا`, pas de `الْكِتَابُ`), pas de
  pluriels à part (le pluriel ira dans la fiche du singulier), sauf un pluriel qui a son sens à lui
  (`أَعْمَالٌ` « affaires ») ; pas de noms de personnes ni de lieux (sauf `اللّٰهُ`) ; pas de
  chiffres.
- Les formes dérivées d'une même racine sont des mots différents (`عَلِمَ`, `عَلَّمَ`, `تَعَلَّمَ`,
  `عِلْمٌ`, `عَالِمٌ`, `مُعَلِّمٌ`, `تَعْلِيمٌ`), chacune à son rang.
- Pas de dialecte, pas d'emprunt quand un mot arabe courant existe, rien qui heurterait des
  musulmans pratiquants (le site est un site islamique : le vocabulaire religieux juste et
  respectueux est bienvenu).
- Vise **4 600 rangs**, avec tous les mots vraiment fréquents : ne t'arrête pas avant 4 600.

Contrôle : `npx tsx scripts/langues/arabe/frequence/valider.mts liste` doit finir sur
« 0 problème(s) ». Il vérifie les rangs, la vocalisation, les doublons et les reprises (il refuse
un mot déjà présent dans les thèmes sans reprise ni `≠`).

## Étape 2 : les fiches des mots nouveaux (plusieurs rédacteurs)

Pour chaque mot **sans reprise** (champ vide ou `≠`) d'un intervalle de rangs qu'on te donne, écris
sa fiche dans `entrees/NN.txt` (le numéro de fichier t'est donné), une ligne par mot, dans l'ordre
des rangs :

```
2 | مِنْ | de, depuis, parmi | prep | A1 | min | - | خَرَجْتُ مِنَ الْبَيْتِ صَبَاحًا. | Je suis sorti de la maison le matin.
```

`rang | arabe | français | nature | niveau | translittération | formes | exemple arabe | exemple français`

- **rang**, **arabe**, **nature** : ceux de la liste (tu peux corriger une haraka fausse de la liste,
  pas changer de mot ; signale-le dans ton compte rendu).
- **français** : celui de la liste, amélioré si besoin (sens exact, le plus courant d'abord).
- **niveau** : celui du rang (1-700 A1, 701-1 500 A2, 1 501-2 500 B1, 2 501-3 400 B2, 3 401-4 100 C1,
  au-delà C2), à un niveau près si le mot le demande.
- **translittération**, **formes**, **exemple arabe**, **exemple français** : exactement comme dans
  `scripts/langues/arabe/vocabulaire/CONSIGNES.md` (lis-le en entier avant d'écrire : tableau de
  translittération, pluriels, inaccompli et maṣdar, féminin et pluriel des adjectifs, exemple de 4 à
  10 mots entièrement vocalisé avec ses désinences et un iʿrāb juste).
- L'exemple montre le **sens** du mot dans une phrase naturelle, que l'élève du niveau comprend.

Contrôle : `npx tsx scripts/langues/arabe/frequence/valider.mts fiches <début> <fin>` doit finir sur
« 0 problème(s) » (il signale aussi les fiches qui manquent dans ton intervalle).

## Vocalisation (les deux étapes)

- Chaque lettre porte sa voyelle ou son soukoun ; une lettre doublée porte la chadda **et** sa
  voyelle ; la dernière lettre porte sa désinence (`كِتَابٌ`).
- Ne portent rien : l'alif, le wāw et le yāʾ de prolongation, l'alif maqṣūra, l'alif muet après le
  wāw du pluriel, l'alif de liaison (`اِ` permis en tête des formes VII à X), le lām de l'article
  devant une lettre solaire (`الشَّمْسُ`).
- Hamza sur son bon support et vocalisée (`سَأَلَ`, `مَسْؤُولٌ`, `بِئْرٌ`, `شَيْءٌ`) ; madda `آ`.
- Tanwīn de l'accusatif sur la lettre avant l'alif (`كِتَابًا`), sauf après tāʾ marbūṭa (`مَدْرَسَةً`)
  et hamza après alif (`مَاءً`).
- Deux soukouns ne se suivent jamais d'un mot à l'autre : `مِنَ الْبَيْتِ`، `كَتَبَتِ الْبِنْتُ`.

## Relire

Le contrôle ne voit ni les fautes de sens, ni les fautes d'iʿrāb, ni les erreurs de rang. **Relis
chaque ligne** : la bonne voyelle sur chaque lettre (حَسُنَ et non حَسَنَ pour le verbe, عِلْمٌ et
non عَلَمٌ pour la science), le bon support de hamza, le sens français exact, le pluriel le plus
courant. Ton travail sera relu par un autre réviseur : vise zéro faute.

## Étape 1 bis : les classes de fréquence (relecture du classement)

Le classement de la liste a été fait d'un seul trait : certains mots sont mal placés (un mot très
courant trop loin, un mot rare trop tôt), et la fin de la liste est en partie dans l'ordre
alphabétique. Pour le corriger, chaque mot reçoit une **classe de fréquence**, de 1 (le plus
courant) à 7 (le plus rare) ; le site rangera les mots par classe, puis par leur rang actuel.

Fichier `classes/NN.txt` (le numéro t'est donné), une ligne par rang de ton intervalle :

```
3300 | 2
```

| classe | place dans un dictionnaire de fréquence de l'arabe standard | exemples |
|---|---|---|
| 1 | les 250 premiers mots | فِي، كَانَ، قَالَ، يَوْمٌ، بَيْنَ، عَمِلَ، دَوْلَةٌ، كَبِيرٌ |
| 2 | de 251 à 700 | مَجْلِسٌ، حُكُومَةٌ، مَدِينَةٌ، طَرِيقٌ، فَهِمَ، سَرِيعٌ |
| 3 | de 701 à 1 500 | شَاطِئٌ، مَطْبَخٌ، ضَحِكَ، اِسْتَطَاعَ، حَدِيقَةٌ |
| 4 | de 1 501 à 2 500 | نَمْلَةٌ، تَحَالَفَ، اِنْتَقَدَ، رَفِيعٌ |
| 5 | de 2 501 à 3 400 | قِنَاعٌ، تَجَلَّى، زُجَاجَةٌ |
| 6 | de 3 401 à 4 100 | قَوْسٌ، حَدَّقَ، مِنْجَلٌ |
| 7 | au-delà : rare, soutenu, littéraire | سَرْمَدِيٌّ، اِكْفَهَرَّ |

Juge chaque mot pour lui-même, d'après sa fréquence réelle dans les textes en arabe standard
(presse, livres, textes religieux, discours) et son utilité pour un élève. Dans un fichier à part,
`classes/remarques-NN.txt`, note chaque faute que tu vois dans la liste (une ligne par faute :
`rang | ce qui ne va pas | correction proposée`) : haraka, hamza, sens, nature, doublon.
