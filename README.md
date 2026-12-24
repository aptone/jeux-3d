# Jeux 3D

Des jeux 3D en français, à jouer dans le navigateur, sans installation.

Page pour jouer : https://aptone.github.io/jeux-3d/

| Jeu | Lien | Source |
| --- | --- | --- |
| Motocross 3D | https://aptone.github.io/jeux-3d/motocross/ | `motocross/index.html` |
| Adjugé 3D | https://aptone.github.io/jeux-3d/adjuge/ | `adjuge/index.html` |
| L'Écume et la Poudre | https://aptone.github.io/jeux-3d/pirates/ | `pirates/index.html` |
| Chroniques d'Eldoria 3D | https://aptone.github.io/jeux-3d/eldoria/ | copie de `index.html` du dépôt Chronicles-of-Eldoria |
| Labo de particules | https://aptone.github.io/jeux-3d/labo/ | copie de `index.html` du dépôt bacasable |

Chaque jeu tient dans un seul fichier HTML et charge three.js r128 depuis cdnjs. Les parties sont enregistrées dans le navigateur du joueur.

## Jouer sans connexion

- Android et PC : ouvrir la page des jeux dans Chrome ou Edge, puis « Installer les jeux ». `sw.js` garde tous les fichiers sur l'appareil et sert une copie locale de three.js et des polices (`lib/`). En ligne, les mises à jour arrivent toutes seules.
- PC sans installation : `jeux-3d-pc.zip`, à extraire, puis ouvrir `Jouer.html`.

Après avoir changé un jeu, refaire le ZIP avec `python3 outils/zip-pc.py`. Si un fichier est ajouté au site, l'ajouter à `FICHIERS` dans `sw.js`.
