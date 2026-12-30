# site-perso-recettes-et-repas

« Notre table » : menus, recettes, courses, saisons, notes et profils (goûts, besoins, matériel), partagés à deux.

- `index.html` : tout le site (page, style et code). Il est hébergé comme artifact sur claude.ai et garde ses données dans la base de l'artifact. Ouvert seul, il s'affiche sans données.
- `recettes.js` : les recettes de départ. `node recettes.js` régénère `recettes/` et `ids.json`.
- `saison.js` : vérifie les recettes disponibles par mois et le classement par rayon (`node saison.js`).
- `test.js` : essais dans un navigateur avec une base simulée, captures dans `captures/`. Demande Playwright : `node test.js d` (ordinateur), `node test.js m` (mobile).
- `test2.js` : questionnaire, matériel, adaptation des recettes et mode drive, avec base et Claude simulés (`node test2.js 1100` ou `390`).

Les menus, les profils et les notes enregistrés dans le site ne sont pas dans ce dépôt.
