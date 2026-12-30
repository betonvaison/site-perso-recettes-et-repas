# site-perso-recettes-et-repas

« Notre table » : menus, recettes, courses, saisons, notes et profils (goûts, besoins, matériel), partagés à deux.

- `index.html` : tout le site (page, style et code). Il est hébergé comme artifact sur claude.ai et garde ses données dans la base de l'artifact. Ouvert seul, il s'affiche sans données.
- `photos/` : photos des plats, venues de Wikimedia Commons et recadrées. Auteur, licence et source de chacune sont dans `PH` (`index.html`) et affichés dans la recette ; chaque photo garde sa propre licence. Sans photo, le site montre un dessin.
- `recettes.js` : les recettes de départ. `node recettes.js` régénère `recettes/` et `ids.json`.
- `saison.js` : vérifie les recettes disponibles par mois et le classement par rayon (`node saison.js`).
- `test.js` : essais sur iPhone émulé, base et Claude simulés, captures dans `captures/`. Demande Playwright : `node test.js parcours "iPhone SE (3rd gen)"`, `node test.js singe "iPhone 15" 3` (actions au hasard), `node test.js duo` (deux téléphones).

Les menus, les profils et les notes enregistrés dans le site ne sont pas dans ce dépôt.
