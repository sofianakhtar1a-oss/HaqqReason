# INT-E1 : rapport d'intégration, module `epistemique`

Fichiers modifiés (et eux seuls) : `src/lib/logique-formelle/contenu/epistemique/` `savoir.ts`, `principes.ts`, `agents.ts`,
`commune.ts`, `annonces.ts`, `croyance.ts`, `paradoxes.ts`. Ni `index.ts` ni `carte.ts` n'ont été touchés.

## Manques

### Matrice (section « ### epistemique ») et fiches qui visent le module

- [L-epist-1 p. 7] Ex. 14 (formule à cinq conjoints, « savoir si » emboîté sous K_1, ¬K_2¬K_1) : ajouté (agents.ts, section « Ce que a sait de ce que b sait », intertitre « Évaluer une longue formule, morceau par morceau »). L'exercice est transposé : la pluie fine, l'averse et le soleil ; Aïcha n'entend que l'averse ; Basile voit si la rue est mouillée. On a la même structure et d'autres données. S'y ajoutent l'exemple pas à pas, morceau par morceau, et le modèle dessiné. Exercices : `mo-pluie-savoir-si`, `f-pluie-5`, `mo-pluie-5`, `m-pluie-cinq`, `m-pluie-cinq-w2`, `c-pluie`.
- [L-epist-1 p. 8] Ex. 16 (K_2 K_2 sur le modèle des cartes, principe 4 sur un cas concret ; K_1¬K_2) : ajouté (agents.ts, section « La logique du savoir de plusieurs agents », exemple « les lois de chacun, sur les trois jetons »). On y montre $K_b K_b ¬s$ (4) et $K_a ¬K_a r$ (5) sur le modèle des jetons. $K_a ¬K_b p$ était déjà présent (exemple « lire K_a K_b »). Exercices : `m-jetons-kk`, `mo-jetons-5`.
- [L-epist-1 p. 8] Ex. 17 (une relation est une équivalence ssi elle est réflexive et euclidienne) : déjà présent pour l'essentiel. modale/kripke.ts, théorème « liens entre propriétés », démontre (2) symétrique et transitive ⇒ euclidienne et (3) réflexive et euclidienne ⇒ équivalence, ce qui donne les deux sens ; la fiche n'avait vu que le (3). J'ai ajouté l'énoncé « si et seulement si » avec un renvoi pour la preuve, sa lecture épistémique (T et 5 découpent les mondes en classes) et la mise en garde « 5 seul ne suffit pas » (principes.ts, section « Quelle logique pour le savoir ? », théorème « pourquoi T et 5 donnent une partition »). Exercices : `q-partition`, `vf-seriel-eucl`.
- [L-epist-1 p. 8-9] Ex. 18 (T vraie en certains mondes d'un cadre non réflexif ; c'est la boucle R(w,w) qui compte) : ajouté (principes.ts, section « T et D », intertitre « T en un monde : ce qui compte, c'est la boucle »). Contenu :
  - un modèle transposé à quatre mondes, sériel, ni réflexif ni transitif ;
  - l'évaluation de $K_a p → p$ monde par monde ;
  - le théorème local (T vraie en w pour toute valuation ssi w R_a w) ;
  - le lien avec l'erreur du « monde réel » du dé ;
  - le piège « la réciproque est fausse », qui évite l'erreur relevée par la fiche (T est aussi vraie en des mondes sans boucle).

  Exercices : `mo-boucles-t`, `cad-boucles`, `vf-t-boucle`, `vf-t-boucle-toute`, `c-sait-faux`.
- [L-epist-1 section 2, p. 2] Le Ménon et le paradoxe de la recherche (la fiche suggère un renvoi) : renvoi ajouté (savoir.ts, histoire « Le Ménon et le Théétète » → chapitre « Paradoxes de la connaissance » de la logique « Paradoxes et vérité »).
- [L-dialectique-hall-open-scienc-6 p. 428-429] Dissolution des cas de Gettier par la définition modeste et argument du point de vue omniscient (demande du coordinateur) : renvoi de deux phrases (savoir.ts, remarque « le diagnostic commun », troisième paragraphe → philosophie/connaissance/savoir-vrai-croyance.ts, chapitre « Savoir, croyance, vérité : définir la connaissance »). Le renvoi signale aussi que le second cas de l'article de Gettier y est traité.
- [L-dialectique-hall-open-scienc-6 p. 432-433] Réponses à l'argument d'Unger et de Stroud, dont la réponse dialectique de Panis et le Malin Génie (demande du coordinateur) : renvoi (principes.ts, section « L'omniscience logique », remarque qui suit l'argument sceptique → philosophie/connaissance/scepticisme.ts, chapitre « Scepticisme, doute et relativisme »).
- [L-modale-1 p. 3-4] Énigme des trois conseillers du sultan, sous la forme où ils répondent l'un après l'autre : déjà présente par sa famille (annonces.ts, « Les enfants boueux » : sages aux chapeaux). J'ai ajouté un exercice transposé, `q-conseillers` : trois conseillers, réponses successives. Il prolonge le nouveau piège sur les réponses publiques et simultanées.

### Plancher du module (contrôlé en entier, chapitre par chapitre)

- Hintikka : déjà présent (savoir.ts, section « Hintikka : le savoir comme exclusion de possibilités »).
- S5 et le savoir : déjà présent (principes.ts). Enrichi : intuition et exemples de T, 4 et 5, partition, T local.
- KD45 : déjà présent (croyance.ts). Enrichi : exemple « Karim et l'horaire du train », qui illustre chaque axiome, puis modèle pas à pas.
- Omniscience logique : déjà présente (principes.ts). Enrichie : exemple courant, « d'où vient le problème, pas à pas », lecture de ⊨, « À retenir ».
- Connaissance commune : déjà présente (commune.ts). Enrichie : vue d'ensemble des trois savoirs de groupe, méthode du coloriage.
- Savoir distribué : déjà présent (commune.ts, intersection des relations, propriétés, contre-exemples).
- Enfants sales : déjà présents (annonces.ts). Enrichis : intuition, cas de deux enfants pas à pas avec modèle, piège, « À retenir ».
- Annonces publiques et réduction de Plaza : déjà présentes (annonces.ts). Enrichies : « Qui est-ce ? », lecture de M|φ, axiomes R1-R5 lus en français, piège de R1, réduction pas à pas vérifiée sur un modèle.
- DEL (Baltag, Moss, Solecki) et modèles d'action : présents mais seulement décrits. J'ai ajouté un calcul pas à pas d'annonce privée (« une lettre lue en cachette ») avec le modèle produit dessiné ; la relation de Basile y devient une croyance KD45. Exercices : `m-lettre`, `cad-lettre`.
- Moore : déjà présent (paradoxes.ts ; versions dynamique dans annonces.ts et distribuée dans commune.ts).
- Fitch : déjà présent (paradoxes.ts). Enrichi : lecture du principe, exemple « les feuilles du chêne », piège de la portée.
- AGM et révision : déjà présentes (croyance.ts, postulats, identités de Levi et de Harper, Grove, Katsuno et Mendelzon).
- Logique de la justification (Artemov) : déjà présente (principes.ts, carte des remèdes, exercice `q-justif`).
- Conscience (awareness) : déjà présente (principes.ts, Fagin et Halpern).
- Doxastique : déjà présente (croyance.ts).
- Aumann : déjà présent (commune.ts, théorème avec preuve).
- Voisinages : insuffisants (deux mentions). Ajoutés : carte « Voisinages » (Scott et Montague 1970, Chellas 1980) dans les remèdes à l'omniscience ; ce qui y tombe (K, clôture par conjonction, d'où l'usage pour la loterie) et ce qui demeure (fermeture sous équivalence). Exercice : `q-voisinages`.
- Gettier : déjà présent (savoir.ts ; renvoi vers la définition modeste ajouté).

Rien n'a été écarté.

## Débutants

### savoir.ts (premier chapitre, à lire sans aucun prérequis)

- Le minimum de logique, ajouté avant la définition du langage : ce qu'est une variable, puis les cinq connecteurs, chacun avec sa lecture à voix haute et sa condition de vérité (cartes), les lettres grecques, et un renvoi à la logique propositionnelle. C'est la nouvelle notion « connecteurs », avec les exercices `q-connecteurs`, `f-pleut-sait`, `f-si-pleut`.
- Les termes employés avant d'être définis sont glosés : l'opérateur K (de *know*), aléthique et déontique, « unaires et binaires » remplacé par une périphrase. Le dual de K n'est plus présenté par la comparaison avec ◇/□, réservée à qui connaît la logique modale. On lit $w ⊨ φ$ et *R_a ⊆ W × W* à voix haute, et la « récurrence » est expliquée en mots.
- Savoir comme exclusion de possibilités et monde possible : exemple courant « les clés perdues », qui donne l'idée de monde et celle de savoir une disjonction sans savoir lequel de ses membres est vrai. Exercice `vf-cles`.
- Mondes indiscernables, parcours complet :
  - l'intuition : d'où viennent les flèches ;
  - un exemple courant : « deux tasses de thé » ;
  - le symbole *w ∼_a v*, lu à voix haute ;
  - une méthode en quatre étapes pour construire les classes et juger $K_a φ$ ;
  - le piège « indiscernable ne veut pas dire pareil » : relatif à l'agent, et la ressemblance n'est pas transitive (renvoi vers l'arbre de « Les principes du savoir ») ;
  - l'origine : Aumann, Halpern et Moses.

  Exercices `vf-indisc-relatif`, `q-indiscernables`, `n-classes-reste`, `n-somme-classes`, `n-somme-sait` : ils couvrent, avec les exercices existants, les niveaux 1 à 4.
- Usage de la discipline : remarque « à quoi sert la logique épistémique » (philosophie, informatique, théorie des jeux, IA).

### principes.ts

- T : exemple courant « le magasin fermé », relié au deuxième constat de Chisholm ; lecture de l'axiome ; T en un monde (voir les manques) avec son piège.
- 4 (introspection positive) : exemple « le gaz éteint » ; raison intuitive de la transitivité (les alternatives de mes alternatives) ; marge d'erreur de Williamson développée pas à pas (« l'arbre vu de loin », sur le modèle existant, dont la légende suit l'histoire) avec un renvoi vers « Le vague et les degrés ». C'est la nouvelle notion « marge ». Exercices `vf-gaz`, `q-marge`, `vf-marge` ; `m-marge-w1` est rattaché à la notion.
- 5 (introspection négative) : exemples « le code de la porte » (5 satisfait) et « la capitale de l'Australie » (5 en défaut) ; raison intuitive de l'euclidianité. Exercices `vf-capitale`, `f-capitale`, qui ajoutent les niveaux 1 et 2.
- Partition (T + 5) : théorème « si et seulement si », lecture épistémique, mise en garde sur la croyance (nouvelle notion « partition »).
- Omniscience logique :
  - un exemple courant : les échecs, le sudoku ;
  - la lecture de $φ ⊨ ψ$ ;
  - « d'où vient le problème, pas à pas » : $K_a$ ne regarde que les mondes ;
  - un « À retenir » ;
  - la carte « Voisinages ».

  Exercices `v-omni-equiv`, `q-voisinages`.

### agents.ts

- Méthode générale pour évaluer une formule à plusieurs agents : on coupe en morceaux, et chaque $K_i$ se juge dans la classe de $i$. Exemple pas à pas « la pluie fine », modèle dessiné (nouvelle notion « pas-a-pas »).
- Les principes de chaque agent vus sur un modèle concret : 4 et 5 sur les jetons, et ce qu'ils ne disent pas d'un agent à l'autre (nouvelle notion « lois-agents »).

### commune.ts (savoir mutuel, commun, distribué)

- Vue d'ensemble pour le débutant : trois cartes, une par opérateur ($E_G$, $C_G$, $D_G$), chacune avec sa lecture et une image de la vie courante (feu rouge, annonce à voix haute, enquêteurs). Ce sont les exemples du chapitre, annoncés et non répétés.
- Savoir commun : méthode pas à pas « calculer un savoir commun en coloriant » sur le modèle à deux composantes, avec ce qui change hors de S5.
- Exercices `q-trois-savoirs`, `vf-prive` (niveau 1), `n-colorier` (niveau 2). Pour C_G et D_G, je n'ai posé que des QCM, des vrai-faux, un nombre et des évaluations dans un modèle, aucune question de validité.

### annonces.ts

- Annonce publique : exemple courant « Qui est-ce ? » ; lecture de *M|φ*.
- Réduction de Plaza : les cinq axiomes lus en français (cartes) ; piège « ne pas étendre (R1) à n'importe quelle formule » ; exemple « réduire, puis vérifier sur un modèle » en cinq étapes, vérifié au moteur. Exercices `q-r1-piege`, `v-r1-faux`.
- Enfants boueux :
  - l'intuition, en deux questions ;
  - le cas de deux enfants pas à pas, avec son modèle et la formule du premier « non » ;
  - le piège « des réponses publiques et simultanées » ;
  - un « À retenir ».

  Exercices `vf-un-sale` (niveau 1), `mo-deux-enfants`, `m-deux-enfants-non`, `q-conseillers`.
- DEL : annonce privée pas à pas (voir le plancher).

### croyance.ts (KD45)

- Exemple courant « Karim et l'horaire du train », placé avant les axiomes, et chaque carte (D, 4, 5, pas de T) illustrée par Karim ; nom « KD45 » expliqué.
- Exemple travaillé « le modèle de Karim, pas à pas » : racine, amas, croyance fausse, suspension du jugement, 5. Exercices `q-racine`, `f-karim`.

### paradoxes.ts

- Fitch : le principe lu à voix haute ; l'exemple « les feuilles du chêne », qui donne l'intuition, l'exemple courant et le mécanisme ; le piège de la portée. Exercices `q-chene`, `vf-chene`.
- Moore : le parcours était déjà complet (intuition, exemple, formes, modèle, preuve pas à pas, remarque, piège, renvoi, « À retenir » final). Rien n'a été ajouté.

## Répétitions

Réduites dans le module :

- savoir.ts : la définition « savoir si » redisait les deux pièges sur l'ignorance. Elle est réduite à un rappel suivi d'un renvoi.
- principes.ts : la preuve du théorème « validité de K » doublait le théorème « K est valide » de modale/systeme-k.ts. Elle est réduite à une ligne de rappel suivie d'un renvoi.
- principes.ts et paradoxes.ts : renvoi circulaire sur la marge d'erreur de Williamson. Chacun disait que l'autre la développait, et aucun ne le faisait. Elle est développée une seule fois (principes.ts, « l'arbre vu de loin ») ; le renvoi de paradoxes.ts est maintenant exact.
- principes.ts : la phrase de l'encadré historique sur l'échec de 5 est réduite à un rappel de l'exemple de Karim, qui la précède.
- croyance.ts : la légende du modèle de l'amas, qui redisait l'explication désormais donnée pas à pas, est réduite à un rappel.

Doublons avec d'autres modules, non modifiés, à traiter :

- modale/systeme-k.ts, théorème « K est valide » : il fait doublon avec principes.ts, où mon côté est déjà réduit.
- modale/kripke.ts, théorème « liens entre propriétés » : il contient les deux sens de l'exercice 17 sans énoncer le « si et seulement si ». Il pourrait le dire en une phrase ou renvoyer à principes.ts, théorème « pourquoi T et 5 donnent une partition ».
- modale/correspondance.ts, théorème « T correspond à la réflexivité » : sa preuve est en fait locale. principes.ts en donne la version locale (« T en un monde ») avec un renvoi. modale pourrait signaler cette lecture locale ou renvoyer.
- philosophie/connaissance/scepticisme.ts : l'argument sceptique y est formalisé par des atomes (p : « je sais que j'ai des mains »), $p → q$, $¬q$, donc $¬p$, ce qui cache la clôture. principes.ts en donne la forme épistémique $K_a(m → ¬c)$, $¬K_a ¬c$, donc $¬K_a m$. Le chapitre de philosophie pourrait renvoyer à principes.ts pour la version formelle.
- floue/vague.ts : il emploie le principe de marge d'erreur de Williamson pour le vague. C'est complémentaire, et principes.ts y renvoie ; ce n'est pas un doublon.

## Erreurs du site corrigées

- savoir.ts : le renvoi « Modèles de Kripke » visait un titre qui n'existe pas. Il vise maintenant « La sémantique de Kripke ».
- principes.ts (trois fois) et croyance.ts (une fois) : « Correspondance » est remplacé par le titre réel, « Axiomes et propriétés des cadres ».
- savoir.ts : la notion « Les deux cas de Gettier : Smith et Jones, Russell et Hobbes » était fausse. Le second cas de l'article de Gettier est celui de la Ford et de Barcelone ; le cas Russell-Hobbes, via Hacking, est seulement de type Gettier. Elle est renommée « Deux cas de type Gettier : Smith et Jones (le premier cas de l'article), Russell et Hobbes ».
- principes.ts et paradoxes.ts : le renvoi circulaire sur l'argument de Williamson est corrigé (voir Répétitions).

## Chiffres

- Sections ajoutées : aucune. Les ajouts sont des blocs dans les sections existantes, dont deux intertitres : principes.ts, « T en un monde : ce qui compte, c'est la boucle » ; agents.ts, « Évaluer une longue formule, morceau par morceau ».
- Notions ajoutées : 6.
  - savoir.ts : `connecteurs`.
  - principes.ts : `t-local`, `partition`, `marge`.
  - agents.ts : `pas-a-pas`, `lois-agents`.
- Exercices : 295 → 341 (+46).
  - savoir.ts : 52 → 61 (+9).
  - principes.ts : 43 → 57 (+14).
  - agents.ts : 31 → 39 (+8).
  - commune.ts : 43 → 46 (+3).
  - annonces.ts : 42 → 50 (+8).
  - croyance.ts : 44 → 46 (+2).
  - paradoxes.ts : 40 → 42 (+2).

- Modèles ajoutés :
  - `boucles` (principes.ts) ;
  - `pluie` (agents.ts) ;
  - `D1` (deux enfants) et `lettre` (produit d'une annonce privée), dans annonces.ts.

  Leurs verdicts (mondes où une formule est vraie, propriétés des relations, validités annoncées dans les textes) ont été vérifiés au moteur par un script hors du dépôt.
- Tests :
  - `test-logique-chapitre.mts`, sur chacun des sept chapitres : 0 erreur, 0 avertissement.
  - `test-logique-contenu.mts epistemique` : 7 chapitres, 341 exercices, 0 erreur, 0 avertissement.
  - `test-logique-contenu.mts`, sur tout le contenu : 303 chapitres, 14 007 exercices, 1 erreur, hors de ce module. Dans `propositionnelle/tautologies`, la notion « Formule duale et principe de dualité » n'a aucun exercice ; c'est le fichier d'un autre intégrateur.
  - `test-logique-symboles.mts` : 237 symboles, 0 erreur.
  - `tsc --noEmit` ciblé sur le module : aucune erreur.
