## Spécification du projet – CinéScope

### 1. Objectif

Concevoir une **application web front-end** simple permettant de :

- Visualiser un **catalogue de films** sous forme de **cartes d'interface utilisateur**.
- Effectuer une **recherche**, des **filtres** et un **tri** sur ces films.
- Marquer certains films comme **favoris** et les retrouver facilement.

Le but pédagogique est de pratiquer la structuration d'une mini-application en **HTML / CSS / JavaScript** sans backend.

### 2. Public cible

- Étudiants ou débutants en développement web.
- Toute personne souhaitant un exemple d'interface moderne pour un **catalogue cinéma** statique.

### 3. Périmètre fonctionnel

- **F1 – Affichage des films**
  - F1.1 : Afficher une liste de films sous forme de cartes avec :
    - Affiche (image)
    - Titre, année, durée
    - Réalisateur, principaux acteurs
    - Genres
    - Note moyenne (sur 10)
  - F1.2 : Mettre en avant certains films avec un badge « Nouveau ».

- **F2 – Recherche et filtres**
  - F2.1 : Recherche textuelle en temps réel (titre, réalisateur, genres, acteurs).
  - F2.2 : Filtre par **genre** (liste déroulante).
  - F2.3 : Filtre par **année** (liste déroulante).

- **F3 – Tri**
  - F3.1 : Tri par **note** (croissante / décroissante).
  - F3.2 : Tri par **année** (croissante / décroissante).
  - F3.3 : Tri par **titre** (ordre alphabétique).

- **F4 – Favoris**
  - F4.1 : Bouton permettant d'ajouter / retirer un film des favoris.
  - F4.2 : Affichage du nombre total de favoris.
  - F4.3 : Bouton pour n'afficher **que les films favoris**.
  - F4.4 : Persistance des favoris grâce au `localStorage`.

- **F5 – Indicateurs**
  - F5.1 : Afficher le nombre de films actuellement visibles.
  - F5.2 : Afficher la note moyenne des films visibles.

### 4. Contraintes techniques

- Application **100 % front-end**, sans framework :
  - **HTML5** pour la structure.
  - **CSS3** (flexbox, grid, responsive design) pour le style.
  - **JavaScript (ES6)** pour la logique.
- Données des films codées dans un tableau JavaScript (`script.js`).
- Aucune dépendance externe obligatoire (seule la police Google Fonts est utilisée).
- Compatibilité ciblée : dernières versions des navigateurs modernes (Chrome, Firefox, Edge).

### 5. Architecture des fichiers

- `index.html`
  - Contient la structure principale : header, zone de recherche et filtres, section de statistiques, grille de films, footer.
- `styles.css`
  - Contient tous les styles : reset léger, mise en page, cartes de films, boutons, couleurs et effets de survol.
- `script.js`
  - Contient :
    - Le tableau de films.
    - Les fonctions de filtrage, tri, recherche.
    - La gestion des favoris et l'interaction avec le DOM.
    - L'initialisation des filtres et des événements.

### 6. Critères de validation

- L'ouverture de `index.html` dans un navigateur affiche :
  - Une grille de cartes de films bien mises en forme.
  - Une zone de recherche fonctionnelle.
  - Des filtres et tris opérationnels.
  - La possibilité de marquer des favoris, avec persistance après rechargement de la page.
- Le code est correctement séparé entre **HTML**, **CSS** et **JavaScript**.

