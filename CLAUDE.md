# Règles pour ce site web

Réponds en français simple. La personne débute : explique chaque choix technique en une phrase.

## Au début d'un nouveau site
1. Demande le but du site, le public, les pages voulues, et qui fera les mises à jour.
2. Choisis le type avec la personne :
   - **Site simple** : HTML, CSS et un peu de JavaScript, sans outil de compilation, dans `site/`. Pour un site qui change rarement.
   - **Site WordPress** : un thème par blocs dans `theme/`. Pour un site que le client met à jour lui-même.
3. Propose une direction visuelle et attends un oui avant de coder toutes les pages.

## Skills à utiliser
- Apparence d'une page : `frontend-design`. Si l'organisme a déjà un logo et des couleurs, ils passent avant les idées du skill. Reste sobre si la personne le demande.
- HTML, CSS et JavaScript : `modern-web-guidance`, s'il est installé sur le compte.
- WordPress : commence par `wordpress-router`, puis `wp-block-themes` pour le thème et `wp-patterns` pour les sections toutes faites. Pour essayer le site : `wp-playground`, avec `blueprint` pour le préparer.
- Le routeur WordPress nomme d'autres skills qui ne sont pas inclus ici. Si l'un manque, dis-le et continue avec la documentation officielle de WordPress.
- Avant de livrer : `web-design-guidelines`. Corrige les problèmes trouvés, puis résume-les en mots simples.
- Le français passe en premier. Les textes du site suivent l'usage français, même si un skill dit le contraire : majuscule au premier mot seulement dans les titres et les boutons, guillemets « », « et » plutôt que « & », espaces insécables là où le français en demande.

## WordPress
- Tout ce que le client voudra changer (textes, images, menus, couleurs) doit se modifier dans l'éditeur de WordPress, jamais seulement dans le code.
- Site WordPress existant : vérifie d'abord sa version. Les skills visent WordPress 7.0 ou plus récent.
- Ne touche pas à un site en ligne sans l'accord de la personne et une sauvegarde.

### Extensions
- Une fois le plan du site connu, propose le moins d'extensions possible. Si WordPress ou le thème fait déjà le travail, n'en propose pas.
- Pour chacune, explique en mots simples à quoi elle sert pour ce site, ce qui est gratuit ou payant, et son principal défaut.
- Avant de la proposer, vérifie sur wordpress.org sa dernière mise à jour, la version de WordPress testée et ses avis récents. Écarte celles qui sont abandonnées.
- Attends un oui pour chaque extension avant de l'installer.
- Points de départ, à revérifier et jamais imposés : SEO, The SEO Framework ou Yoast SEO ; champs personnalisés, Secure Custom Fields ; images plus légères, EWWW Image Optimizer.
- Note les extensions retenues et leur raison dans le `README.md` du site.

## Qualité
- Vérifie chaque page sur téléphone et sur ordinateur, au clavier, et avec un contraste suffisant.
- Textes réels ou clairement marqués « à remplacer ». N'invente ni témoignage, ni chiffre, ni coordonnée.

## GitHub
- Sauvegarde (commit) après chaque étape qui fonctionne, avec un message court en français.
- Aucun mot de passe, clé ou sauvegarde de base de données dans le dépôt.
