# TRACES — fusion de traces éphémères (prototype)

Photographier une trace éphémère, c'est la fixer avant qu'elle disparaisse.
Le site permet de fusionner 2 à 3 traces, d'archiver le résultat avec sa **formule**, puis de la **reprendre** (remix).

## Lancer
Double-clic sur `index.html` : les photos sont intégrées dans `js/images.js`.

## Ajouter une photo
1. mettre `textureN_1.jpg` (couleur) et `textureN_2.jpg` (N&B), en 800×800, dans `images/`
2. ajouter une ligne dans `LISTE_TRACES` (`js/data.js`)
3. relancer `python3 outils/construire_images.py` (régénère `js/images.js`, fichier généré : ne pas modifier à la main)

## Structure
- `js/data.js` : liste des traces + classe `Trace` (ajouter une photo = ajouter une ligne)
- `js/fusion.js` : classe `Recette` + les 3 modes de fusion (pixel par pixel)
- `js/son.js` : son (Web Audio) · `js/archive.js` : mur commun (localStorage)
- `js/app.js` : les écrans · `images/` : photos 800×800 (`_1` couleur, `_2` N&B)

## Choix à faire
- Durée de vie de l'archive : menu « Durée de vie » dans l'écran Archive (« Jamais » = option A).
- Remplacer « à compléter » dans `js/data.js` (lieu, geste, durée, date).

## Grades et tampons
Chaque nom de chercheur a sa propre progression (carnet), rangée dans le navigateur et, si le mur partagé est configuré, en ligne. Points = fusions + archives + fusions du mur consultées. Grades : Stagiaire (0) → Chercheur (3) → Chef de labo (6) → Directeur (10). Tampons : Première fusion, Archivé, Observateur (ouvrir une fusion du mur), Remix, Trio (3 éléments). Le grade s'affiche dans l'en-tête ; la carte de chercheur (clic sur le badge) montre la barre de progression et les tampons à obtenir. Code : `GRADES`, `TAMPONS`, `carnet` dans `js/archive.js` ; `majCarte()` et `montrerTampons()` dans `js/app.js`.

## Mur partagé (base de données en ligne)
Par défaut le site marche seul : tout est dans le navigateur. Pour que tout le monde voie le même mur et retrouve sa progression sur n'importe quel appareil :
1. Créer un projet gratuit sur supabase.com.
2. SQL Editor : coller le contenu de `outils/supabase.sql`, puis Run.
3. Project Settings > API : copier « Project URL » et la clé « anon public ».
4. Les coller dans `js/partage.js` (`PARTAGE.URL` et `PARTAGE.CLE`).
5. Mettre le site en ligne (GitHub Pages : Settings > Pages > branche main), puis ouvrir l'adresse sur chaque appareil.

Fonctionnement : `fusions` = le mur (une ligne par fusion), `carnets` = la progression de chaque chercheur (une ligne par nom). Si la base ne répond pas, le site continue avec la copie locale. Pas de mot de passe : le nom est l'identifiant (deux personnes avec le même nom partagent le même carnet).

## Expériences illimitées
Il n'y a aucune limite de fusions. Seuls le grade, les tampons et l'archivage dans le mur donnent de la progression.
