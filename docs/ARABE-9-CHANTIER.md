# Chantier : plus aucune faute de prononciation (4 déc.)

Demande (18 h 52) : appliquer la mission « une prononciation arabe sans aucune faute » : remplacer la
voix du téléphone par des sons dont la justesse est prouvée, pour l'alphabet, les mots et les phrases.
Règle d'or : un son n'est juste que s'il vient d'une source d'autorité qui dit exactement le texte
affiché, ou si une oreille qualifiée (le créateur) l'a validé. Tout le reste est « à valider ».

## Ce qui existe et sert de fondation

- ARABE-8 : la voix du téléphone reçoit un texte entièrement vocalisé (91 467 textes testés).
- Les récitations d'EveryAyah (al-Ḥuṣarī muʿallim par défaut), déjà écoutées dans le navigateur.
- Le moteur du tajwīd : prononcer(v, de, a, "arret" | "suite" | "coupe") dit comment un passage se lit.
- L'espace de stockage Supabase du site, et le mode créateur (session vérifiée côté serveur).

## Tâches (poids sur 100)

- [ ] Les sources : rapport (licences, récitateurs, moteurs de voix), docs/ARABE-9-SOURCES.md — 10
- [x] Le socle : empreinte du texte dit, registre public en 16 tranches chargées d'avance, lecteur
  (passage au centième, repli sur la voix du téléphone si le fichier ne se lit pas), parler() joue
  d'abord le son vérifié, une suite de syllabes se dit syllabe par syllabe, bouton pointillé quand
  la voix de secours a parlé — 20
- [x] Le studio (mode créateur) : les 411 sons de l'alphabet, micro, silences coupés, volume à niveau,
  WAV mono 24 kHz, réécoute, garder ou jeter, raccourcis clavier ; l'espace public des sons se crée
  seul — 15
- [x] La file de validation : ✓ / ✗ avec commentaire, séries de 50, compteurs ; « tous les sons » — 10
- [x] Le Coran : minutage quran-align (CC BY 4.0) ; 757 mots et passages du pont sur 986 dits par
  al-Ḥuṣarī, chacun là où il se dit sans liaison avec ses voisins, avec la lecture qu'on y entend — 15
- [x] « Les vrais sons » : ce qui parle, d'où ça vient, licences et liens — 5
- [ ] La voix générée pour le vocabulaire et les phrases : moteur choisi, génération prête, sons
  rangés « à valider » — 10
- [x] Tests : test-sons (empreintes, registre, studio complet, Coran, sources) — 10
- [ ] Vérifications : typage, lint, construction, captures, mise en ligne — 5

Avancement : 75 %.

## Journal

- 18 h 54 : agent de recherche lancé (sources, licences, moteurs de voix).
- 19 h 00 : minutage quran-align bloqué par le réseau de l'espace de travail : demandé à l'utilisateur.
- 19 h 08 : fichier reçu ; empreintes SHA-1 identiques à celles du README de l'auteur.
- 19 h 15 : 6 228 versets sur 6 236 découpés exactement comme notre texte (les 8 autres sont écartés).
- 19 h 25 : tests (arabe, tajwīd, coran, règles, langues, histoires, sons), typage, lint, construction bons.
