# Envois directs

Ajouter ou corriger le contenu du site sans le mode créateur ni Chrome : `tsx scripts/envois/envoyer.mts` (sans argument : l'aide).

Chemin : paquets scellés avec la clé publique du site, posés sur la branche `envois` ; un automatisme GitHub les remet à `/api/envois` avec un jeton signé par GitHub ; les réponses, scellées aussi, reviennent sur la branche `retours`.

Permis : lire, ajouter, corriger, publier, mettre à la corbeille. Impossible : supprimer définitivement, toucher aux mots de passe, à la sécurité, aux comptes, à l'offre Premium. Le créateur coupe tout dans Outils > Envois directs, et chaque envoi laisse une ligne au journal.
