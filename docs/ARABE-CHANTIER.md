# Chantier : Le Truchement devient le module des langues (anglais + arabe)

Demande du 2 déc. 2026 (18 h 30) : un seul gros module « langues ». En y entrant, on choisit
l'anglais (tout ce qui existe déjà) ou l'arabe, un sous-module qui reprend tout ce qu'a l'anglais
(vocabulaire, quiz, dictionnaire, conjugaison, grammaire, dictées…) avec les harakat, plus une
section Alphabet (son de chaque lettre, apprentissage, quiz, dictionnaire des lettres) et un schéma
animé langue-palais qui montre comment prononcer chaque son comme un natif.

## Tâches (pondérées, total 100)

- [x] Accueil des langues et adresses — 5 : /langues choisit la langue ; l'anglais passe à
      /langues/anglais (anciens liens et favoris redirigés) ; l'arabe à /langues/arabe.
- [x] Socle commun — 10 : langue active (anglais, arabe) ; progrès de l'arabe rangé à part (préfixe
      « ar: ») ; voix arabe ; vérification des réponses en arabe (harakat, alif, hamza, tâ marbûta) ;
      affichage de droite à gauche et police arabe ; clavier arabe à l'écran.
- [x] Coquille arabe — 5 : Aujourd'hui, Alphabet, Vocabulaire, Écouter, Lire, Dictionnaire, Règles.
- [x] Alphabet — 12 : 28 lettres + hamza, tâ marbûta, alif maqsûra ; formes (isolée, début, milieu,
      fin) ; harakat, soukoun, chadda, tanwîn, madd ; son ; parcours d'apprentissage ; quiz ;
      dictionnaire des lettres.
- [x] Prononciation — 12 : coupe animée de la bouche (langue, palais, lèvres, gorge) pour chaque
      lettre ; les makhârij et les sifât ; conseils aux francophones.
- [x] Vocabulaire avec harakat — 12 : thèmes, translittération, pluriels et formes, exemples, séances.
- [x] Règles — 18 : conjugueur arabe (tous les temps, toutes les personnes) et leçons de
      conjugaison et de grammaire A1 → C2, cours, entraînement, examens, test de niveau.
- [x] Dictées arabes A1 → C2 — 6.
- [x] Histoires arabes avec harakat, chaque mot traduit d'un toucher — 8.
- [~] Immersion et PDF en arabe — 4 : vidéos, sons et PDF en arabe, traduits mot à mot.
      Fait : vidéos et sons en arabe (transcription et traduction de L'Alambic). Reste : les PDF arabes
      (l'extraction du texte arabe des PDF demande un traitement à part).
- [x] Vérifications et mise en ligne — 8 : tests, typage, lint, build, essai téléphone, guide.

## Journal

- 2 déc. 18 h 37 — Début. État des lieux : l'anglais vit à /langues (Truchement.tsx, 6 onglets),
  données sur l'appareil (IndexedDB, synchronisées avec le compte), voix du navigateur, contenus
  fabriqués par les chaînes de scripts/langues (consignes, validation, construction).
- 2 déc. 19 h 08 — Alphabet : données (29 lettres, makhârij, sifât, signes, paires), bouche en coupe
  animée, écrans (parcours, fiches, quiz, paires, explorateur des makhârij).
- 2 déc. 19 h 15 — Maison de l'arabe : « Aujourd'hui », page /langues/arabe, polices, couleur émeraude.
- 2 déc. 19 h 28 — Règles : 60 leçons branchées (sections « ar- », examens, test de niveau, carnet à
  part) ; réponses corrigées sur les lettres (harakat facultatives, « presque » pour hamza, ة, ى) ;
  clavier arabe à l'écran. Chaînes des dictées et des histoires (consignes, contrôle, construction).
- 2 déc. 19 h 53 — 120 dictées et 10 histoires écrites et contrôlées ; dictées, liseuse, séances et
  dictionnaire en arabe ; conjugueur (67 verbes, formes I à X, assimilés, creux, défectueux, sourds,
  tous les temps et le passif).
- 2 déc. 20 h 10 — Vidéos et sons en arabe ; tests (tests/test-arabe.mts), typage, lint, build ;
  essai sur téléphone (captures) ; mise en ligne. Reste : les PDF en arabe.
