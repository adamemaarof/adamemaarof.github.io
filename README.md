# Portfolio BTS SIO SISR

Site statique (HTML / CSS / JavaScript, sans framework ni installation).

## Modifier le contenu

**Tout se passe dans [`js/data.js`](js/data.js).** Tu n'as pas besoin de toucher aux autres fichiers.

- Remplace tout ce qui est entre `[ ]` par tes vraies informations.
- Les éléments marqués `draft: true` sont des **exemples**. Réécris-les avec ce que tu as réellement fait, puis supprime la ligne `draft: true`. Un bandeau orange reste affiché tant qu'il en reste.
- Associe chaque réalisation à des compétences du référentiel (`"B1.1"`, `"B2.3"`, `"B3.4"`, etc.). Le **tableau de synthèse**, les compteurs et la couverture du référentiel se calculent automatiquement.

## Fichiers à déposer

| Fichier | Emplacement |
|---|---|
| CV | `assets/cv.pdf` |
| Photo (facultatif) | `assets/img/photo.jpg`, puis renseigner `photo` dans `data.js` |
| Procédures / comptes rendus | `assets/docs/*.pdf`, à référencer dans `docs` de chaque réalisation |
| Captures d'écran | `assets/img/*.png`, à référencer dans `images` |

## Voir le site en local

Double-clique sur `index.html`.

## Mettre en ligne (GitHub Pages, gratuit)

1. Crée un dépôt GitHub public, par exemple `portfolio`.
2. Envoie les fichiers dans ce dépôt (`git push` ou glisser-déposer sur github.com).
3. Dans *Settings → Pages*, choisis la branche `main`, dossier `/ (root)`.
4. Le site est en ligne à l'adresse `https://<ton-pseudo>.github.io/portfolio/`.

## Raccourcis utiles

- `index.html#r-<id>` ouvre directement une réalisation (pratique pour l'oral E5).
- Le bouton **Imprimer / PDF** du tableau de synthèse n'imprime que le tableau.
