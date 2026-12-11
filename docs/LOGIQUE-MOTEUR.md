# Étendre le moteur de l'espace « Logique »

Ce guide sert à qui ajoute une sémantique ou une méthode de preuve au moteur (`src/lib/logique-formelle/`).

## Ce qui existe

- `syntaxe/ast.ts` : l'arbre unique de toutes les formules (`Formule`, `Terme`, `Programme`), `memeFormule`,
  `enfants`. Les nœuds : `atome`, `meta`, `vrai`, `faux`, `pred`, `egal`, `un` (op, f, ag?), `bin` (op, g, d),
  `quant` (q « tout » | « existe » | « unique », v, f), `prog` (boite, p, f), `annonce` (boite, a, f).
  Opérateurs unaires : `non`, `nec` (□), `pos` (◇), `G F H P` (Prior), `X` (LTL ; F et G aussi), `AX EX AF EF AG EG`,
  `K B` (agent dans `ag`), `E C D` (groupe dans `ag`, agents séparés par des virgules : « a,b »), `O Pe I`.
  Binaires : `et ou imp eq xor nand nor`, `U R W S`, `AU EU` (A[φ U ψ], E[φ U ψ]), `cf` (□→), `cfp` (◇→),
  `strict` (⥽), `fusion` (∘), `fet` (⊗), `fou` (⊕ fort en logique floue).
- `syntaxe/analyseur.ts` : `analyser(source, langage)` → `{ ok: true, valeur } | { ok: false, erreur }` ;
  `f(source, langage)` lève une erreur (pour les textes écrits à la main) ; `analyserSequent`, `analyserTerme`.
  Langages (`syntaxe/langages.ts`) : prop, po, so, modale, modale-po, temporelle, ltl, ctl, epistemique,
  deontique, dynamique, conditionnelle, floue, pertinence, libre. Exemples qui se lisent :
  `K_a p → p`, `C_{a,b} p`, `[!p]K_a p` (épistémique) ; `A[p U q]`, `E[p U q] ∧ AG p` (ctl) ; `G(p → F q)`,
  `p U q` (ltl) ; `[a;b*]p`, `⟨p?⟩q`, `[(p?;a)*;¬p?]q` (dynamique) ; `p □→ q` (conditionnelle) ;
  `O p → P p`, `F p ↔ O ¬p` (déontique : P lu Pe, F lu I) ; `p ⊗ q → p` (floue) ; `p ⥽ q`,
  `□(p → q) → (□p → □q)` (modale) ; `G p → H p` (temporelle) ; `∀x(Fx → E!x)` (libre : E! est un `pred`).
- `syntaxe/ecrire.ts` : `ecrire(f)` (le texte), `ecrireTerme`, `ecrireProgramme`.
- `syntaxe/outils.ts` : `atomes`, `sousFormules`, `variablesLibres`, `substituer`, `alphaEquivalentes`,
  `comparerNoms` (ordre naturel des noms p, q, r, p₁…), `filtrer`, etc.
- `semantique/classique.ts` : valuations, tables, statut, conséquence, formes normales.
- `semantique/premier-ordre.ts` : structures finies (`Structure`), `satisfait`, `chercherModele`, `consequencePO`.
- `preuves/` : déduction naturelle (`jugerPreuve`), tableaux, prouveur, Hilbert, séquents, résolution.

## Règles

- **Ne modifie aucun fichier existant.** Crée tes propres fichiers ; importe ce qui existe. Si un fichier existant te
  semble fautif, décris le défaut dans ta réponse finale sans le corriger.
- TypeScript strict, sans dépendance nouvelle (**pas de `npm install`**), sans accès réseau. Code pur (pas de React).
- Noms, commentaires et messages **en français**, comme le reste du moteur. Les messages destinés aux élèves sont
  des phrases claires : ils s'afficheront tels quels sous un exercice.
- Chaque fonction de décision doit être **correcte** (jamais de « valide » faux) et **terminer** ; quand une
  procédure ne peut pas trancher dans son budget, elle renvoie « inconnu » plutôt que de se tromper.
- Les résultats affichables (contre-modèles, traces, extensions) sont des **données simples sérialisables**
  (objets, tableaux, chaînes), triés de façon stable, pour être montrés dans l'interface.
- Les tests : un fichier `tests/test-logique-<sujet>.mts` dans le style de `tests/test-logique-formelle.mts`
  (fonction `verifier(nom, ok, detail)`, bilan final « n / m tests réussis. », sortie en erreur s'il y a un échec),
  avec **beaucoup** de cas : théorèmes connus de la littérature, non-théorèmes avec leur contre-modèle vérifié,
  cas limites. Lance : `cd /home/claude/haqqreason && npx tsx tests/test-logique-<sujet>.mts`.
- Vérifie aussi le typage : `cd /home/claude/haqqreason && npx tsc --noEmit -p .` (zéro erreur dans tes fichiers),
  et le style : `npx eslint <tes fichiers>`.
- Pas de commit.
