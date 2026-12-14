# BAL-2 — Balayage final du domaine « Philosophie analytique » : chapitres 7 à 12

Fichiers modifiés (et aucun autre ; ni `analytique/index.ts` ni `carte.ts`) :

- `src/lib/logique-formelle/philosophie/analytique/davidson-kripke-putnam.ts`
- `src/lib/logique-formelle/philosophie/analytique/metaphysique-analytique.ts`
- `src/lib/logique-formelle/philosophie/analytique/branches.ts`
- `src/lib/logique-formelle/philosophie/analytique/methodes.ts`
- `src/lib/logique-formelle/philosophie/analytique/analytique-continentale.ts`
- `src/lib/logique-formelle/philosophie/analytique/pensee-islamique.ts`

Les outils de contrôle écrits pour ce balayage sont hors du site, dans `/home/claude/outils-bal2/` (catalogue de tous
les titres du site, contrôle des renvois, titres abrégés, couverture des fiches, recalcul des verdicts au premier ordre).

---

## 1. Chiffres et tests

- `davidson-kripke-putnam` : 49 exercices (inchangé), 9 sections ; un encart supprimé (doublon des deux dimensions).
- `metaphysique-analytique` : 55 → 63 exercices, 9 sections.
- `branches` : 54 → 63 exercices, 8 sections ; notion nouvelle `action-liberte`.
- `methodes` : 58 → 62 exercices, 8 sections.
- `analytique-continentale` : 50 → 57 exercices, 8 sections ; notion nouvelle `histoire-philo`.
- `pensee-islamique` : 61 → 66 exercices, 9 sections.

Total : 33 exercices ajoutés (niveaux 1 à 5), 2 notions, aucune section nouvelle (des intertitres et des blocs dans
les sections existantes). Chaque notion nouvelle a au moins deux exercices.

Tests : `npx tsx tests/test-logique-chapitre.mts analytique …` après chaque chapitre : **0 erreur, 0 avertissement**
pour les six. `npx tsx tests/test-logique-contenu.mts`, relancé après la dernière modification : **315 chapitres,
15 249 exercices, 0 erreur, 0 avertissement**. Verdicts des deux exercices de validité ajoutés (`branches`, b57 et b58) recalculés avec le moteur : b57
valide, b58 non valide, contre-modèle à deux éléments (une prémisse `∃y Oy` a été ajoutée pour écarter le contre-modèle
trivial du domaine sans espèce). Typographie contrôlée sur les six fichiers : aucune apostrophe courbe, aucun double
espace, guillemets appariés, aucune écriture arabe.

---

## 2. Compléments demandés

**`analytique-continentale`**

- Critère du « style » selon A.-F. Schmid (fiche A-epistemologie-science-philos-1, p. 71-72) : ajouté à la carte « Le
  style » (section « Deux traditions ? Ce que recouvre le clivage ») en rappel de trois phrases : l'exemple qui éprouve
  les limites d'une notion contre l'exemple-symbole, l'analogie avec Strawson (descriptive et révisionnaire), un outil et
  non une description. Le développement est déjà dans `connaissance/epistemologie-philosophie.ts` (section
  « Multiplicité des philosophies : fait, problème, comparaison ») : renvoi, sans répétition. + exercice ac55.
- Staten et Llewelyn : existence et dates vérifiées par recherche (*Wittgenstein and Derrida*, 1984 ; *Derrida on the
  Threshold of Sense*, 1986). Paragraphe ajouté dans « Derrida, Searle et Rorty : polémiques et ponts » ; le
  rapprochement Derrida-Wittgenstein est donné pour Staten et, pour Llewelyn, rapporté à la lecture de Schmid (contenu
  du livre non vérifié). + exercice ac56.
- Débat « philosophie analytique et histoire de la philosophie » (L-dialectique-hall-open-scienc-5, p. 336) : placé ici,
  intertitre « La philosophie analytique et son histoire : un débat interne » (même section) : historiophobie (Glock,
  2008, chapitre « History and Historiography »), Sellars (*Science and Metaphysics*, 1968 : sans son histoire, la
  philosophie est muette), histoire des idées et histoire de la philosophie (B. Williams, *Descartes*, 1978), relectures
  analytiques des classiques (Strawson, Bennett, Kenny), les deux écueils (renvoi à « Progrès, vérisimilitude et
  démonstration dialectique », où Panis, Searle et Husserl sont déjà) ; renvois vers « Éviter l'anachronisme »
  (`pensee-islamique`) et « Ce qu'on lui reproche » (`definitions-histoire`). Notion `histoire-philo`, exercices ac51
  à ac54.

**`methodes`** : la technique des contraires (A-sciences-2, p. 2), intertitre « Une technique : chercher à quoi le mot
s'oppose » dans « L'analyse conceptuelle » : Aristote (*Topiques*, I, 15), exemple travaillé « aigu », « libre »,
« naturel », Austin et « réel » (renvoi à `langage-ordinaire`, section Austin), renvoi à « Vocabulaire sémantique et
sémiotique ». Exercices m59, m60.

**`branches`**

- Test des fausses croyances : déjà développé dans `esprit/intentionnalite-croyance.ts` (section « La psychologie
  populaire » : Maxi, Dennett 1978, Wimmer et Perner 1983, Sally et Anne). Ajouté en rappel : carte « La théorie de
  l'esprit et les fausses croyances » (section « L'esprit (depuis 1970) ») avec renvoi. Exercice b55.
- Position de Russell sur l'éthique, vérifiée : la thèse de la neutralité éthique de la philosophie est dans « On
  Scientific Method in Philosophy » (1914), repris dans *Mysticism and Logic* (1918) ; **ce recueil ne contient pas
  d'essai « De l'éthique »** (suggestion fautive de la fiche, non reprise). Le développement existe dans
  `morale/metaethique-valeurs.ts` (section « Faits et valeurs : la science peut-elle fonder la morale ? ») : carte de
  rappel « Bertrand Russell : l'éthique hors de la philosophie » (Moore 1910, 1914, *Religion and Science* 1935) avec
  renvoi. Exercice b61.

**`metaphysique-analytique`** : Lewis, « The Paradoxes of Time Travel » (1976), exemple « la méthode à l'œuvre » après
l'encart « la méthode de Lewis » : temps personnel et externe, on ne change pas le passé, « pouvoir » relatif à un
ensemble de faits, coïncidence et non impossibilité ; renvoi à la section de `sciences/science-philosophie-querelle.ts`
sur les courbes temporelles fermées. Les années de l'exemple de Lewis ne sont pas données (non vérifiées). Exercices
m56, m57.

**`pensee-islamique`** : le renvoi vers `argumentation/schemas.ts` existait ; précisé (fiche « L'ignorance (quand
l'absence de preuve compte) », section « Règles, exceptions, personnes et ignorance »).

**Demandes du coordinateur en cours de travail**

- `argumentation/refuter.ts` : à 19 h 28, le fichier ne mentionne ni Rāzī ni l'ilzām (son rapport INT-A2 dit qu'il n'a
  rien à ajouter de son côté et qu'un renvoi doit partir de `pensee-islamique`). Renvois posés vers ses sections exactes :
  « Réfuter : que veut-on, et où attaquer ? » (critique interne), « Le contre-exemple et la réduction à l'absurde »,
  « La charge de la preuve ». Si A2 ajoute plus tard un passage sur Rāzī, il faudra y pointer.
- Régression de Bradley (deux présentations dans `metaphysique-analytique`) : la liste de la section 3 (« Fond et
  forme ») est réduite à un rappel de deux phrases avec renvoi à la version de référence (`verifacteurs/candidats.ts`,
  « Qui sont les vérifacteurs ? », section « États de choses et faits ») ; on garde ce qui est propre au chapitre : la
  réponse formelle de Lowe (section 3) et la forme d'origine avec l'argument de l'asymétrie (section 5), dont le
  renvoi est précisé.
- « L'eau est H₂O » et les deux dimensions (`davidson-kripke-putnam`) : l'encart « deux dimensions » est supprimé, et
  la carte « Les identités théoriques » garde une phrase avec renvoi à « Nécessaire, possible, contingent » (section
  « Nécessité logique, métaphysique, physique ») et à « Identité, nécessité et référence : de Frege à Kripke » (section
  « Identités nécessaires a posteriori et illusion de contingence »). À noter : `modale/modalites.ts` renvoie lui-même la
  sémantique à deux dimensions vers ce chapitre de l'identité. Terre jumelle et externalisme inchangés.
- Principes réalistes (A-meta-1, p. 5, signalés par BAL-1) : ajoutés dans la section 1 (encart « le présupposé
  réaliste », après les deux réponses de Lowe au conceptualisme), présentés comme ceux de l'auteur du mémoire
  (Du Moulinet d'Hardemare, *Ontologie et émergence*, 2009-2010), avec leur statut de présupposés et les contestations
  (Dummett, Putnam ; renvois). Exercices m62, m63.

---

## 3. Lignes des fiches A-* : vérifiées, intégrées, écartées

Méthode : extraction de toutes les lignes qui visent mes six chapitres (663 lignes), tri par statut ; pour les fiches
écrites après les chapitres, lecture ligne à ligne ; pour les autres, contrôle des rapports RED-W4, W5, W6 et test
automatique (les noms propres de la ligne sont-ils dans le chapitre visé ?), puis lecture des lignes signalées.

**Intégrées pendant ce balayage**

- A-sciences-2 : p. 28-33 (fausses croyances) → `branches` ; p. 66 (Lewis 1976) → `metaphysique-analytique` ; p. 2
  (contraires) → `methodes`. Les lignes AILLEURS (Harris et Shermer, Fodor, Habermas, réalisme) ont leur couverture
  analytique vérifiée.
- A-epistemologie-science-philos-1 : p. 71-72 et 82-83 (Schmid, Staten, Llewelyn) → `analytique-continentale` ;
  p. 57-60 (Russell) → `branches` ; p. 31 (Herbrand) → carte « Jacques Herbrand » : le théorème de Herbrand distingué du
  théorème de la déduction, que sa thèse démontre aussi, indépendamment de Tarski ; p. 83-85 (Rorty et les métaphores) →
  renvoi depuis la carte Rorty. La liste des « objets » des philosophies (p. 68) est déjà dans le chapitre de théorie de
  la connaissance : couverte par le renvoi, non recopiée.
- A-lepistemologie-des-sciences-1 : querelle du positivisme (p. 25-26 et bilan) → carte « Apel et Habermas »
  (`analytique-continentale`) ; Hindess et Nowak, et le couple descriptif / normatif (p. 30-32 ; aussi A-islam-1 p. 8)
  → encart « décrire ou prescrire ? » (`methodes`, équilibre réfléchi) ; régression du savoir-faire, Carroll et Ryle
  (p. 17-18) → encart « ce que la forme ne saisit pas » (`methodes`) et carte Ryle (`branches`) ; concept normatif et
  « platonisme du prédicat » (p. 6-7) → renvoi dans le piège de « L'analyse conceptuelle ».
- A-esprit-2 : p. 9 (Kim, corrélations, ordre des quantificateurs) → encart « des identités locales » (`branches`),
  formules `∃z(Bz ∧ ∀y(Oy → Rzy))` et `∀y(Oy → ∃z(Bz ∧ Rzy))`, exercices b57 et b58 ; p. 15 (l'identité des types
  entraîne celle des occurrences) → piège précisé.
- A-epistemiologie-espace-1, p. 53 (Ockham) → paragraphe sur la querelle des universaux (`metaphysique-analytique`), avec
  renvoi à « Introduction à la métaphysique et son histoire » (section « Moyen Âge latin et argument d'Anselme »).
- A-islam-1 : utilité des nombres (p. 17-18), réfutation par le raisonnement (p. 26), dilemme contre Kuhn (p. 35) →
  section Ibn Taymiyya de `pensee-islamique` (exercice pi66) ; réalismes sélectifs (p. 41-43) → cartes
  « L'explicationnisme », « Le réalisme des entités », « Le réalisme structural » (`metaphysique-analytique`, exercices
  m58, m59) ; puissance et volonté, *potentia absoluta* et *ordinata* (livre p. 16-17) → carte de « Distinguer les
  thèses » (pi63) ; statut des citations, *sed contra* et *respondeo* (livre p. 14-16) → étape (1) de la reconstruction
  (pi64, pi65).
- A-islam-2 : objection 5 (lire une source scolastique) → même étape (1).
- A-meta-1 : p. 5 (principes réalistes) → voir § 2 ; p. 28, n. 35-36 (la logique de Frege confond deux distinctions de
  la métaphysique traditionnelle) → encart « ce que la logique du premier ordre écrase » (section 3 ; logique sortale de
  Lowe ; exercice m60).
- A-meta-2 : p. 18-19 (Avicenne, sujet de la métaphysique) → carte « Le sujet d'une science et ce qu'elle cherche »
  (`pensee-islamique`, pi62 ; ligne que RED-W6 avait laissée ouverte) ; p. 14-15 (les seules expériences de la
  métaphysique sont des expériences de pensée, Nef) → histoire de la section « Les expériences de pensée » ; p. 2-3
  (formuler plutôt qu'invoquer les intuitions, Schmitt) → carte (m62) ; p. 6-7 (pas de système, la logique comme
  auxiliaire, Schmitt après Bouveresse) → paragraphe de « Les méthodes formelles ».
- A-meta-3 : p. 6 (position médiane de Wiggins) → carte « Les théories de la sensibilité » (`branches`) ; p. 13 (relata
  de la causalité) → carte « Causalité » de Lewis ; Mellor et le temps → carte « Le temps » ; Lewis et l'univocité de
  l'existence entre mondes → carte « Modalité » (« actuel » est indexical) ; perception véridique et hallucination
  (p. 9) → carte « La perception : le disjonctivisme » (`branches`, b56).
- A-metaphysique-voc-2, suggestions [ANA oui] encore sans réponse : libre arbitre (Strawson 1962, Frankfurt 1969 et
  1971, van Inwagen 1983) et action (Anscombe, Davidson) → intertitre « L'action et le libre arbitre » (`branches`,
  notion `action-liberte`, b59, b60) ; dilemme de Hempel et monisme neutre → encart « dualisme, physicalisme,
  épiphénoménisme » (b63) ; témoignage et autorité (Hardwig) → carte « Le témoignage » ; surérogation (Urmson 1958) →
  carte (b62) ; temps (McTaggart, présentisme, éternalisme) → carte « Le temps » (m61) ; hasard et principe principal de
  Lewis → carte « Lois ».
- A-sciences-1 (arrivée pendant le travail) : p. 1-2 (philosophie analytique des sciences et épistémologie historique)
  → une phrase et un renvoi dans la carte « Le rapport aux sciences ». Toutes ses autres lignes vers mes chapitres sont
  PRÉSENT ou AILLEURS, avec une couverture juste.
- A-esprit-1 (arrivée pendant le travail) : toutes les lignes vers mes chapitres sont PRÉSENT ou AILLEURS ; rien à
  ajouter. (La fiche cite pour `branches` une section « Contenu, conscience et survenance : … » qui n'existe pas : c'est
  le nom d'une notion ; la section s'appelle « L'esprit (depuis 1970) : contenu, conscience, naturalisation ».)

**Déjà intégrées par les rédacteurs (vérifié)** : l'essentiel d'A-structure-de-la-realite-real-1 et 2, A-meta-1, 2 et
3, A-metaphysique-voc-1, A-islam-1 et 2, A-epistemiologie-espace-1 et 2, A-morale-1 (toutes ses lignes vers `branches`
et `methodes` sont PRÉSENT).

**Écartées, avec la raison**

- A-morale-1, p. 34 (pente glissante et sorite « selon Williams ») : annotation illisible, contenu incertain.
- A-islam-1, objections 1 à 8, pièces bibliques, Jésus et la Galilée : théologie comparée et exégèse, hors du domaine
  (choix de RED-W6, maintenu) ; leurs leçons logiques sont dans le chapitre (identifier et exclure, ilzām, charge de la
  preuve, possible, démontrable, connaissable). Bibliographie de seconde main (p. 115) : sans objet.
- A-islam-2, conventions de l'appareil critique : déjà dites par l'audit des citations.
- A-epistemologie-science-philos-1, p. 48-49 (une éthique de l'ère technologique) : le contenu manque aussi dans le
  chapitre de philosophie des sciences visé ; pas de renvoi vers un contenu absent.
- A-meta-1 : *qua* selon Poli, objections de Hobbes, terminologie propre à l'auteur, concepts dans le carré, « sept
  problèmes » : thèses ou vocabulaire d'auteur, sans portée pour le domaine.
- A-meta-2 : Kant et la modalité (hors tradition analytique), détails de McTaggart, CDIM, BFO et mécanique quantique,
  substantivalisme, raisonneurs OWL, objection « klingonne », Bryant, objections de Nef (projection, humilité), liste
  des questions de métaphysique ordinaire, exemples modaux : détails déjà écartés par RED-W4, décision maintenue.
- A-meta-3 : porteurs de vérité tropistes, entités idéales impures, objets arbitraires et tiers exclu ontologique,
  Tegtmeier, critères d'identité des entités idéales : trop spécialisés (le livre de Fine sur les objets arbitraires est
  cité dans sa carte).
- A-metaphysique-voc-2 : entrées du vocabulaire propre à l'auteur (phanicité, proactivités, synaitie…), observation
  chargée de théorie et Kuhn (philosophie des sciences), logique des préférences, solipsisme méthodologique (chapitres
  du Tractatus et du Cercle), Peirce.
- A-philosophie-du-language-comp-2 (définitions des sons, méthode des résidus, Meillet) : linguistique, faible intérêt
  pour les méthodes analytiques (avis de la fiche).

---

## 4. Renvois vérifiés et corrigés

Contrôle outillé : catalogue de tous les titres du site (662 titres de chapitres et de domaines, 2 386 sections,
24 870 blocs titrés), puis, pour chaque citation précédée d'un mot de renvoi : titre exact, titre abrégé, section
appartenant bien au chapitre cité, chapitre appartenant bien au domaine ou à la logique cités. Relancé en fin de
travail sur un catalogue à jour (les six chapitres de l'autre agent compris) : plus aucun renvoi faux ; les signalements
restants sont des citations d'œuvres ou d'énoncés.

Corrigés :

- `pensee-islamique` : « Les méthodes », « Davidson, Kripke, Putnam » et la section « Rāzī, Ibn Taymiyya, Ibn
  al-Qayyim » cités en abrégé → titres complets ; « la section « sans anachronisme » » → chapitre « Le vrai et le réel
  dans la tradition islamique », section « Le vérifacteur moderne, sans anachronisme » (et phrase récrite).
- `analytique-continentale` : « Qu'est-ce que la philosophie analytique ? », « Davidson, Kripke, Putnam » (deux fois),
  « Les méthodes », « La métaphysique analytique » (deux fois), sections « Les passages » et « Derrida, Searle et
  Rorty » → titres complets.
- `methodes` : section « L'engagement ontologique » → « L'engagement ontologique : « être, c'est être la valeur d'une
  variable » ».
- `metaphysique-analytique` : section « Aséité et abaléité » (deux fois) → « Aséité et abaléité : exister par soi,
  exister par un autre » ; « section sur les vérités générales et les lois » → section « Les vérités générales et les
  lois ».
- `branches` et `davidson-kripke-putnam` : aucun renvoi faux.

---

## 5. Répétitions dans le domaine

Contrôlé, conforme au plan de la carte (aucune réduction nécessaire de mon côté) :

- Carnap contre Heidegger : l'argument de 1932 est développé dans `cercle-vienne` ; `analytique-continentale` le rappelle
  en un paragraphe avec renvoi et développe Davos et le sens heideggérien de « métaphysique ».
- Carnap et Quine : développé dans `quine` ; `metaphysique-analytique` (métaontologie) le rappelle en deux phrases.
- Gettier : la forme logique du contre-exemple est développée dans `methodes` ; `branches` en fait un repère de deux
  phrases avec renvois ; `definitions-histoire` emploie un autre cas.
- Kripke : développé dans `davidson-kripke-putnam` (lecture de Kripke ; le texte de Wittgenstein dans
  `langage-ordinaire`, avec renvois croisés) ; une carte de rappel dans `branches`.
- Strawson : développé dans `langage-ordinaire` ; `metaphysique-analytique` rappelle la distinction avec l'exemple de
  Mulligan ; l'analyse connective et l'objection de 1963 sont dans `methodes`, `langage-ordinaire` y renvoyant.
- Critère de Dummett : `definitions-histoire` renvoie explicitement à `analytique-continentale`, qui le développe.
- Scène française : développée dans `analytique-continentale` ; carte de renvoi dans `definitions-histoire` ; dans
  `langage-ordinaire`, Benveniste est développé et mon chapitre ne le mentionne qu'en une phrase.
- Entre mes chapitres : monisme anomal, argument du kalām, théologie analytique musulmane (Booth) : rappels croisés.
- Avec les logiques : mondes possibles (`modale/premier-ordre`, section « Les contreparties de Lewis, et ce que sont les
  mondes ») et Armstrong (`verifacteurs`) : renvois seulement, le système d'Armstrong restant développé dans
  `metaphysique-analytique` comme le veut la carte ; Bradley et les deux dimensions : réduits (voir § 2).

---

## 6. Faits vérifiés par recherche, et incertitudes

Vérifiés par `WebSearch` (titres et notices seulement) : Staten, *Wittgenstein and Derrida* (1984) ; Llewelyn, *Derrida
on the Threshold of Sense* (1986) ; Lewis, « The Paradoxes of Time Travel » (1976) ; « On Scientific Method in
Philosophy » dans *Mysticism and Logic* et l'entrée « Russell's Moral Philosophy » de la SEP ; la formule de Sellars
(entrée « Sellars » de la SEP) ; Glock (2008), chapitre « History and Historiography » ; Wimmer et Perner (1983), Dennett
(1978). Recoupés avec le site lui-même : querelle du positivisme, Hindess et Nowak, dilemme de Hempel, Hardwig, principe
principal (1980), Urmson et la surérogation, Frankfurt, Strawson (1962), fausses croyances.

Formulations prudentes ou de mémoire, à contrôler si besoin : le contenu du livre de Llewelyn (rapporté à la lecture de
Schmid) ; les années de l'exemple de Lewis (omises) ; Bennett (1988) parmi les défenseurs des faits comme relata de la
causalité ; les identités locales chez Lewis (1969, 1980) et Kim (1992) ; Kitcher (1993), Psillos (1999), Hacking et
Cartwright (1983) ; les références du disjonctivisme (Hinton 1967, Snowdon 1980, McDowell 1982, Martin 2004) ; McDowell
(1985) et Wiggins (1987) ; la distinction de Williams (1978) ; Avicenne, *Ilāhiyyāt* I, 1-2 ; la formule « fa-in qīla…
qulnā ». Le quota de recherches n'a pas permis de lire les pages elles-mêmes (consigne : pas de `WebFetch`).

## 7. Interdits et actions refusées

Aucune action refusée ; aucun `git`, aucune installation, aucun serveur, aucun `WebFetch`. Aucun fichier modifié hors de
mes six chapitres et de ce rapport.

## 8. Pour la mémoire de la session principale

Aucun fait nouveau sur l'utilisateur.
