# Inventaire session marché

Application : https://abouaymen31-ux.github.io/inventaire-session-marche/

L'inventaire est commun à toute l'équipe et se met à jour en direct (Firebase Firestore).
On y entre avec le lien de l'équipe (`#equipe=…`), donné par le bouton « Inviter mon équipe ».
Ne jamais écrire ce code dans ce dépôt, qui est public.

- `index.html` : l'application, avec la configuration Firebase (publique par nature) dans `CONFIG`.
- `firebase.js` : SDK Firebase 13.5.1 (app et Firestore), regroupé avec esbuild pour fonctionner hors connexion.
- `firestore.rules` : modèle des règles d'accès.
