# CinéScope – Mini application cinéma

CinéScope est une petite application front-end qui affiche un **catalogue de films** sous forme de **cartes modernes**.  
L'utilisateur peut **rechercher**, **filtrer**, **trier** les films et marquer certains titres comme **favoris** (stockés dans le `localStorage` du navigateur).

## 🚀 Fonctionnalités

- **Affichage de cartes de films** avec :
  - Affiche (image)
  - Titre, année, réalisateur
  - Genres sous forme de badges
  - Durée, note moyenne, acteurs principaux
- **Recherche en temps réel** sur le titre, le réalisateur, les genres et le casting
- **Filtres** :
  - Par **genre**
  - Par **année**
- **Tri** :
  - Note (croissante / décroissante)
  - Année (croissante / décroissante)
  - Titre (A → Z)
- **Système de favoris** :
  - Ajout / retrait d'un film des favoris
  - Possibilité d'afficher uniquement les favoris
  - Sauvegarde dans `localStorage`
- **Statistiques dynamiques** :
  - Nombre de films affichés
  - Nombre de favoris
  - Note moyenne des films visibles

## 🧱 Structure du projet

- `index.html` : structure HTML de l'application (header, filtres, grille de cartes, footer).
- `styles.css` : styles globaux, layout responsive, cartes de films, boutons et effets visuels.
- `script.js` : données des films, filtrage, tri, recherche, gestion des favoris et mise à jour de l'interface.
- `specification.md` : courte spécification fonctionnelle et technique du projet.

## ▶️ Lancer l'application

1. Ouvrez le dossier du projet `Check-finalprojet`.
2. Ouvrez simplement le fichier `index.html` dans votre navigateur (double clic ou clic droit → *Open With* → navigateur).
3. Jouez avec les filtres, la barre de recherche et le bouton **"Afficher uniquement les favoris"**.

> Aucun backend ni base de données n'est nécessaire : tout est géré côté navigateur, avec des données de films codées en dur dans `script.js`.

## 🛠️ Technologies utilisées

- **HTML5** pour la structure.
- **CSS3** (flexbox, grid, dégradés, effets de survol) pour l'interface moderne et responsive.
- **JavaScript (ES6)** pour la logique métier (filtres, tri, rendu dynamique, favoris).

## 📂 Évolution possible

Quelques idées d'amélioration :

- Ajouter une **page de détail** pour chaque film.
- Simuler un **système de réservation** (choix de séance, nombre de places, etc.).
- Charger les films depuis une **API réelle** (par ex. The Movie DB).
- Gérer des **thèmes clair/sombre**.

