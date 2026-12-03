# Consignes : le vocabulaire arabe unifié (Le Polyglotte)

Le Polyglotte est le module du site HaqqReason où des **francophones apprennent les langues**. Sa
maison de l'arabe enseigne l'**arabe littéraire moderne** (al-fuṣḥā : livres, presse, religion,
discours). Elle a déjà **4 931 mots** (`existants.tsv`), jusqu'ici en deux parties (des thèmes, et
une liste par fréquence). On les réunit en **une seule section**, rangée en **42 thèmes**
(`themes.ts`), et on la porte à **plus de 10 000 mots**, du A1 au C2. Les mots nouveaux viennent
des sens du parcours d'anglais du site (23 902 mots) : pour chaque sens, on écrit le mot arabe juste,
avec sa traduction française. **Ce que tu écris est exactement ce que verront les élèves : la moindre
haraka fausse s'apprend de travers.** Au moindre doute sur un mot, sa vocalisation ou son sens,
vérifie-le dans ta mémoire des grands dictionnaires (Lane, Kazimirski, al-Muʿjam al-Wasīṭ, Reig,
Baranov) ; si le doute reste, n'écris pas le mot.

Tout se fait depuis `/home/claude/haqqreason`, dans `scripts/langues/arabe/unifie/`. Lis aussi
`scripts/langues/arabe/vocabulaire/CONSIGNES.md` **en entier** avant d'écrire : la vocalisation, la
translittération, les formes et les exemples se font exactement comme là-bas.

## Les thèmes

Les 42 thèmes sont dans `themes.ts` (identifiant, nom, description, et les thèmes anglais qui y
mènent d'abord). Chaque mot va dans **le thème de son sens** : « médecin » va dans `metiers`, « ordonnance »
dans `sante`, « joyeux » dans `emotions`, « honnête » dans `caractere`, « rouge » dans `couleurs`.
- Les verbes : un verbe d'un domaine précis va dans ce domaine (« cuisiner » → `manger-boire`,
  « voter » → `societe`) ; un verbe général va dans `verbes` s'il est de forme I (`كَتَبَ`, `قَالَ`), dans
  `verbes-plus` s'il est d'une forme dérivée II à X (`عَلَّمَ`, `اِسْتَخْدَمَ`).
- Les adjectifs : un adjectif lié à un domaine y va (« malade » → `sante`, « courageux » →
  `caractere`) ; un adjectif général va dans `adjectifs`.
- Prépositions, conjonctions, adverbes, négations → `liaison` ; salutations et tout premiers mots-outils
  → `essentiels` ; formules figées (`إِنْ شَاءَ اللّٰهُ`, `عَلَى الرُّحْبِ وَالسَّعَةِ`) → `expressions`.
- Le vocabulaire de l'islam → `religion` (ou `coran` pour un mot propre au Coran).

## Tâche A : ranger les mots déjà là (`a-classer/NN.tsv` → `classes/NN.txt`)

Pour **chaque ligne** du fichier `a-classer/NN.tsv` qu'on te donne, écris dans `classes/NN.txt`
(même numéro) une ligne `identifiant | thème` :

```
ar:frequence:hukuma | societe
ar:loisirs:kura | sport
```

Les mots des thèmes `loisirs`, `pensee`, `travail`, `emotions` et `nature` y sont aussi : beaucoup
restent dans leur thème, mais le sport part dans `sport`, le droit et la justice dans `droit`, les
métiers dans `metiers`, le caractère dans `caractere`, la pollution et l'énergie dans `environnement`.
Si tu vois une faute dans un mot (haraka, hamza, sens français, nature), note-la dans
`classes/remarques-NN.txt` : `identifiant | ce qui ne va pas | correction proposée`.

Contrôle : `npx tsx scripts/langues/arabe/unifie/valider.mts classes` doit finir sur « 0 problème(s) ».

## Tâche B : les mots nouveaux (`candidats/NN.tsv` → `nouveaux/NN.txt`)

`candidats/NN.tsv` (le numéro t'est donné) : environ 600 sens du parcours d'anglais qu'aucun mot arabe
du site ne couvre encore, rangés par thème anglais puis par niveau :

```
n	français	nature	niveau	thème anglais	anglais
1234	ordonnance (médicale)	n	B1	sante	prescription
```

L'anglais n'est qu'un indice pour comprendre le sens français : **il n'apparaît nulle part** dans ce que
tu écris. Pour chaque sens, dans l'ordre :

1. **Cherche s'il est déjà couvert** : un mot arabe de même sens dans `existants.tsv` (cherche le mot
   arabe sans harakat, colonne « sans harakat », avec `grep`, et le sens français), ou déjà écrit plus
   haut dans ton fichier. S'il l'est : rien à écrire.
2. **Écarte** les sens sans équivalent arabe naturel (jeux de mots, nuances propres à l'anglais, argot),
   les noms propres, ce qui heurterait des musulmans pratiquants (alcool, porc, jeux d'argent, vulgarité),
   les quasi-doublons d'un mot déjà là (« énorme » si « immense » est là avec le même mot arabe).
3. Sinon, écris **le mot arabe standard le plus juste et le plus courant** pour ce sens, en une ligne de
   `nouveaux/NN.txt` :

```
1234 | sante | وَصْفَةٌ طِبِّيَّةٌ | ordonnance (médicale) | n | B1 | waṣfa ṭibbiyya | وَصَفَاتٌ طِبِّيَّةٌ | كَتَبَ الطَّبِيبُ وَصْفَةً طِبِّيَّةً. | Le médecin a écrit une ordonnance.
```

`n | thème | arabe | français | nature | niveau | translittération | formes | exemple arabe | exemple français`

- **n** : le numéro du sens candidat. Tu peux ajouter quelques mots arabes importants du même domaine
  qui manqueraient au site (au plus un sur dix de tes lignes) : leur numéro est `+`.
- **thème** : un identifiant de `themes.ts`, celui du sens du mot.
- **arabe** : la forme de dictionnaire, **entièrement vocalisée** : verbe à l'accompli, 3ᵉ personne du
  masculin singulier ; nom et adjectif au singulier indéfini nominatif avec tanwīn (diptotes sans
  tanwīn) ; une expression de deux ou trois mots si c'est ainsi qu'on dit la chose en arabe
  (`وَصْفَةٌ طِبِّيَّةٌ`). Un mot par sens : pas de deux synonymes sur la même ligne.
- **français** : le sens **du mot arabe**, court et exact, le plus courant d'abord (il peut différer un
  peu du sens candidat) ; pour un verbe, l'infinitif.
- **nature** : `n` `v` `adj` `adv` `expr` `prep` `pron` `conj` `det`.
- **niveau** : celui du sens candidat, à un niveau près si le mot arabe est plus courant ou plus rare
  que son équivalent anglais.
- **translittération**, **formes**, **exemple arabe**, **exemple français** : exactement comme dans
  `scripts/langues/arabe/vocabulaire/CONSIGNES.md` (pause sans désinence pour les noms : `waṣfa ṭibbiyya`,
  `kitāb` ; verbe entier : `kataba`). Le contrôleur compare ta translittération à la lecture du mot.
- L'**exemple** montre le sens du mot dans une phrase naturelle (4 à 10 mots), entièrement vocalisée avec
  ses désinences et un iʿrāb juste, que l'élève du niveau comprend.

**Écris au moins 380 mots** (ton fichier a environ 600 sens : beaucoup sont nouveaux, certains sont déjà
couverts ou à écarter). Contrôle : `npx tsx scripts/langues/arabe/unifie/valider.mts nouveaux NN` doit
finir sur « 0 problème(s) » ; lis aussi chaque « avis » (translittération, homographe, exemple) et
corrige ce qui est vraiment faux.

## Vocalisation

- Chaque lettre porte sa voyelle ou son soukoun ; une lettre doublée porte la chadda **et** sa voyelle ;
  la dernière lettre porte sa désinence (`كِتَابٌ`).
- Ne portent rien : l'alif, le wāw et le yāʾ de prolongation, l'alif maqṣūra, l'alif muet après le wāw
  du pluriel, l'alif de liaison (`اِ` permis en tête des formes VII à X), le lām de l'article devant une
  lettre solaire (`الشَّمْسُ`).
- Hamza sur son bon support et vocalisée (`سَأَلَ`, `مَسْؤُولٌ`, `بِئْرٌ`, `شَيْءٌ`) ; madda `آ`.
- Tanwīn de l'accusatif sur la lettre avant l'alif (`كِتَابًا`), sauf après tāʾ marbūṭa (`مَدْرَسَةً`) et
  hamza après alif (`مَاءً`).
- Deux soukouns ne se suivent jamais d'un mot à l'autre : `مِنَ الْبَيْتِ`، `كَتَبَتِ الْبِنْتُ`.

## Relire avant de rendre

Le contrôle ne voit ni les fautes de sens, ni les fautes d'iʿrāb. **Relis chaque ligne** : la bonne
voyelle sur chaque lettre (حَسُنَ et non حَسَنَ pour le verbe, عِلْمٌ et non عَلَمٌ pour la science), le
bon support de hamza, le pluriel le plus courant, le sens français exact et bien écrit (accents,
orthographe). Ton travail sera relu par un autre réviseur : vise zéro faute.

Dans ton compte rendu : le nombre de mots écrits, le nombre de sens écartés (et pourquoi, en gros),
et les mots dont tu doutes encore.
