# Relire un lot de mots nouveaux (`nouveaux/NN.txt`)

Tu es le second regard sur un lot écrit par un autre rédacteur, pour le module où des francophones
apprennent l'arabe littéraire. **Ce que verront les élèves doit être juste à la haraka près.** Lis
d'abord `CONSIGNES.md` (Tâche B, Vocalisation, Relire avant de rendre), `CONSIGNES-2.md` et
`scripts/langues/arabe/vocabulaire/CONSIGNES.md` : ce sont les règles du lot.

Pour **chaque ligne** de `nouveaux/NN.txt`
(`n | thème | arabe | français | nature | niveau | translittération | formes | exemple arabe | exemple français`) :
1. **L'arabe** : le mot existe-t-il en arabe littéraire avec ce sens ? Chaque haraka, chaque chadda,
   chaque hamza (bon support), la désinence (tanwīn, diptotes sans tanwīn), le verbe à l'accompli.
   Au moindre doute réel sur le mot lui-même, mieux vaut retirer la ligne que d'enseigner une faute.
2. **Le français** : le sens exact du mot arabe, bien écrit (accents, orthographe), sans redite
   (« avec mépris, de façon cynique ; avec mépris, avec dédain » → « avec mépris, avec dédain ; de
   façon cynique »).
3. **La nature, le niveau, le thème** (un identifiant de `themes.ts`, celui du sens).
4. **Les formes** (pluriel le plus courant, ou féminin, ou inaccompli) : justes et vocalisées.
5. **L'exemple** : une phrase naturelle, entièrement vocalisée, à l'iʿrāb juste (accord, cas,
   mode du verbe, alif de liaison et deux soukouns), et sa traduction fidèle.
6. **La translittération** : comme le demandent les consignes (forme de pause pour les noms).

Corrige **directement dans `nouveaux/NN.txt`** (garde le numéro `n` en tête de ligne ; pour retirer
une ligne, supprime-la). Note chaque correction dans `relecture/NN.log`, une par ligne :
`corrigé | mot arabe | ce qui a changé` ou `retiré | mot arabe | pourquoi`.
Contrôle à la fin : `npx tsx scripts/langues/arabe/unifie/valider.mts nouveaux NN` doit finir sur
« 0 problème(s) ». Pas de réseau, pas de commit, aucun autre fichier modifié.
Compte rendu : le nombre de lignes relues, corrigées et retirées, et les fautes les plus fréquentes.
