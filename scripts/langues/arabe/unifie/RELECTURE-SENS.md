# Relecture du sens de chaque fiche (et de ce que la voix dira)

Le vocabulaire arabe du site compte 17 109 fiches. L'élève lit le mot arabe vocalisé, son sens français,
l'exemple et sa traduction ; il peut écouter le mot et l'exemple : la voix prononce **exactement les
harakat écrites**. Une haraka fausse, c'est un mot mal prononcé.

## Une fiche

Une ligne de ton lot (copie des fichiers rangés, `src/lib/langues/arabe/themes/unifie/*.ts`) :

```
id | arabe | français | nature | niveau | translittération | formes | exemple arabe | exemple français
```

Natures : `n` nom, `v` verbe, `adj`, `adv`, `expr` expression, `prep`, `pron`, `conj`, `det`.
Niveaux : A1 à C2. Les sens français sont séparés par `,` (proches) ou `;` (sens distincts).

## Ce que tu vérifies, pour chaque fiche, sans en sauter une

1. **Le français traduit l'arabe, et l'arabe traduit le français.** Chaque sens français listé est un vrai
   sens de ce mot arabe en arabe littéraire (pas le sens d'un mot voisin, pas un faux ami, pas un sens
   dialectal, pas un sens anglais calqué) ; le premier sens est le sens le plus courant. Inversement, pour
   le sens principal, ce mot arabe est bien celui qu'on emploie en arabe littéraire. Un sens faux s'enlève
   ou se remplace ; un sens important qui manque s'ajoute.
2. **Le mot arabe est juste à la haraka près** : chaque voyelle, chadda, soukoun, tanwīn, la hamza sur son
   bon support, les diptotes sans tanwīn, l'alif de liaison. C'est ce que la voix prononcera.
3. **La translittération suit exactement les harakat** : voyelles longues ā ī ū, lettres emphatiques
   ḥ ṣ ḍ ṭ ẓ, ʿ et ʾ, lettre doublée pour la chadda ; à la pause, la tāʾ marbūṭa en « a », la nisba en
   « -ī ». Le fichier `NN-avis.txt` de ton lot liste les écarts trouvés par la machine entre la
   translittération et les harakat : beaucoup sont des conventions (pause, trait d'union, état construit
   en « -at »), mais un écart **à l'intérieur d'un mot** (tadhkira / tadhkarah, intirnit / intarnit)
   révèle une haraka fausse ou une translittération fausse : tranche et corrige le bon champ.
4. **L'exemple** emploie bien le mot, est juste (accords, iʿrāb, harakat) et naturel ; sa traduction
   française est fidèle et bien écrite.
5. **La nature et le niveau** sont plausibles ; les **formes** (pluriel, féminin…) sont justes (pas de
   pluriel humain en ‑ūna pour un adjectif de choses).

Le site est islamique sunnite : rien qui heurte un musulman pratiquant ; le nom de Dieu s'écrit اللّٰه.
Au moindre doute réel sur un mot que tu ne peux pas trancher, laisse la fiche telle quelle et cite-la
dans ton compte rendu ; ne corrige que ce dont tu es sûr.

## Tes corrections

N'édite aucun fichier du dépôt sauf **ton** fichier `scripts/langues/arabe/unifie/corrections/NN.txt`
(NN = ton lot). Une correction par champ changé, précédée d'une ligne `#` qui dit pourquoi :

```
# مَاصَّةٌ est la pipette ; la paille se dit مَصَّاصَةٌ
ar:maison:massa | ar | مَصَّاصَةٌ
ar:maison:massa | api | maṣṣāṣa
```

Champs : `ar`, `fr`, `nature`, `niveau`, `api` (translittération), `formes` (`-` pour aucune), `exAr`,
`exFr`. Écris la **valeur entière** du champ (tout le champ `fr`, toute la phrase d'exemple). Aucun champ
ne contient `|`. Une fiche fausse qu'on ne peut pas réparer : `id | retirer | raison` (rare : corrige
plutôt). Ne change jamais un identifiant.

Contrôle, à la fin : `npx tsx scripts/langues/arabe/unifie/verifier-corrections.mts NN` (depuis la racine
du dépôt) doit finir sur « 0 problème(s) ». Ne lance **pas** `construire.mts` : d'autres relecteurs
travaillent en même temps ; le vocabulaire sera reconstruit une seule fois, à la fin.
