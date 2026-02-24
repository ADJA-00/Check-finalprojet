const movies = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    duration: 148,
    rating: 8.8,
    genre: ["Science-fiction", "Thriller"],
    director: "Christopher Nolan",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt"],
    poster: "./image/inception.jpeg",
    synopsis:
      "Un voleur expérimenté s'infiltre dans les rêves pour dérober des secrets, jusqu'au jour où on lui propose une mission impossible : implanter une idée.",
    isNew: false,
  },
  {
    id: 2,
    title: "La La Land",
    year: 2016,
    duration: 128,
    rating: 8,
    genre: ["Comédie musicale", "Romance"],
    director: "Damien Chazelle",
    cast: ["Emma Stone", "Ryan Gosling"],
    poster: "./image/la-la-land.jpeg",
    synopsis:
      "Une actrice en devenir et un pianiste de jazz tentent de réaliser leurs rêves à Los Angeles, au risque de sacrifier leur histoire d'amour.",
    isNew: false,
  },
  {
    id: 3,
    title: "Dune: Part One",
    year: 2021,
    duration: 155,
    rating: 8.1,
    genre: ["Science-fiction", "Aventure"],
    director: "Denis Villeneuve",
    cast: ["Timothée Chalamet", "Zendaya"],
    poster: "./image/dune-part-one.jpeg",
    synopsis:
      "Le jeune Paul Atréides découvre son destin sur la dangereuse planète Arrakis, au cœur des enjeux politiques et mystiques de l'empire.",
    isNew: true,
  },
  {
    id: 4,
    title: "Interstellar",
    year: 2014,
    duration: 169,
    rating: 8.6,
    genre: ["Science-fiction", "Drame"],
    director: "Christopher Nolan",
    cast: ["Matthew McConaughey", "Anne Hathaway"],
    poster: "./image/interstellar.jpeg",
    synopsis:
      "Une équipe d'explorateurs voyage à travers un trou de ver pour trouver un nouveau foyer à l'humanité, menacée d'extinction sur Terre.",
    isNew: false,
  },
  {
    id: 5,
    title: "Parasite",
    year: 2019,
    duration: 132,
    rating: 8.6,
    genre: ["Thriller", "Drame"],
    director: "Bong Joon-ho",
    cast: ["Song Kang-ho", "Choi Woo-shik"],
    poster: "./image/parasite.jpeg",
    synopsis:
      "Une famille pauvre se laisse happer par la vie d'une famille riche, jusqu'à ce que leur plan échappe à tout contrôle.",
    isNew: false,
  },
  {
    id: 6,
    title: "Spider-Man: Across the Spider-Verse",
    year: 2023,
    duration: 140,
    rating: 8.9,
    genre: ["Animation", "Action"],
    director: "Joaquim Dos Santos",
    cast: ["Shameik Moore", "Hailee Steinfeld"],
    poster: "./image/Spider-man.jpeg",
    synopsis:
      "Miles Morales retrouve Gwen Stacy et voyage à travers le multivers, où il rencontre une équipe de Spider-personnes protégeant l'existence même du multivers.",
    isNew: true,
  },
];

const searchInput = document.getElementById("search-input");
const genreSelect = document.getElementById("genre-select");
const yearSelect = document.getElementById("year-select");
const sortSelect = document.getElementById("sort-select");
const toggleFavoritesBtn = document.getElementById("toggle-favorites");
const moviesGrid = document.getElementById("movies-grid");
const moviesCount = document.getElementById("movies-count");
const favoritesCount = document.getElementById("favorites-count");
const averageRating = document.getElementById("average-rating");
const noResults = document.getElementById("no-results");

let showOnlyFavorites = false;

function loadFavorites() {
  try {
    const stored = localStorage.getItem("cinema_favorites");
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    return [];
  }
}

function saveFavorites(favorites) {
  localStorage.setItem("cinema_favorites", JSON.stringify(favorites));
}

let favoriteIds = loadFavorites();

function getUniqueGenres() {
  const allGenres = movies.flatMap((movie) => movie.genre);
  return Array.from(new Set(allGenres)).sort();
}

function getUniqueYears() {
  const years = movies.map((movie) => movie.year);
  return Array.from(new Set(years)).sort((a, b) => b - a);
}

function populateFilters() {
  getUniqueGenres().forEach((genre) => {
    const option = document.createElement("option");
    option.value = genre;
    option.textContent = genre;
    genreSelect.appendChild(option);
  });

  getUniqueYears().forEach((year) => {
    const option = document.createElement("option");
    option.value = String(year);
    option.textContent = year;
    yearSelect.appendChild(option);
  });
}

function filterMovies() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedGenre = genreSelect.value;
  const selectedYear = yearSelect.value;

  let filtered = movies.filter((movie) => {
    if (showOnlyFavorites && !favoriteIds.includes(movie.id)) {
      return false;
    }

    if (selectedGenre !== "all" && !movie.genre.includes(selectedGenre)) {
      return false;
    }

    if (selectedYear !== "all" && String(movie.year) !== selectedYear) {
      return false;
    }

    if (!query) {
      return true;
    }

    const haystack = [
      movie.title,
      movie.director,
      movie.genre.join(" "),
      movie.cast.join(" "),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });

  const sortValue = sortSelect.value;
  filtered.sort((a, b) => {
    switch (sortValue) {
      case "rating-desc":
        return b.rating - a.rating;
      case "rating-asc":
        return a.rating - b.rating;
      case "year-desc":
        return b.year - a.year;
      case "year-asc":
        return a.year - b.year;
      case "title-asc":
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  return filtered;
}

function renderMovies() {
  const filtered = filterMovies();

  moviesGrid.innerHTML = "";

  if (filtered.length === 0) {
    noResults.classList.remove("hidden");
  } else {
    noResults.classList.add("hidden");
  }

  filtered.forEach((movie) => {
    const card = document.createElement("article");
    card.className = "movie-card";
    card.innerHTML = `
      <div class="movie-poster-wrapper">
        <img
          src="${movie.poster}"
          alt="Affiche du film ${movie.title}"
          class="movie-poster"
        />
        <div class="movie-rating-pill">
          <span>⭐</span>
          <span>${movie.rating.toFixed(1)}</span>
        </div>
        <div class="movie-duration">
          ${movie.duration} min
        </div>
        ${
          movie.isNew
            ? '<div class="movie-badge"><span>Nouveau</span></div>'
            : ""
        }
      </div>
      <div class="movie-content">
        <div class="movie-header">
          <div>
            <h3 class="movie-title">${movie.title}</h3>
            <div class="movie-meta">
              <span>${movie.year}</span>
              <span>${movie.director}</span>
            </div>
            <div class="movie-genres">
              ${movie.genre
                .map(
                  (g) => `<span class="genre-chip">
                    ${g}
                  </span>`
                )
                .join("")}
            </div>
          </div>
        </div>
        <p class="movie-description">
          ${movie.synopsis}
        </p>
        <div class="movie-footer">
          <div class="movie-actions">
            <button class="btn-primary" type="button">
              <span>Voir les séances</span>
            </button>
            <button
              class="btn-icon ${
                favoriteIds.includes(movie.id) ? "favorited" : ""
              }"
              type="button"
              aria-pressed="${favoriteIds.includes(movie.id)}"
              aria-label="Ajouter aux favoris"
              data-id="${movie.id}"
            >
              ${favoriteIds.includes(movie.id) ? "★" : "☆"}
            </button>
          </div>
          <div class="movie-extra">
            <span>${movie.cast[0]}</span>
            <span>VO / VF</span>
          </div>
        </div>
      </div>
    `;

    const favoriteBtn = card.querySelector(".btn-icon");
    favoriteBtn.addEventListener("click", () => toggleFavorite(movie.id));

    moviesGrid.appendChild(card);
  });

  updateStats(filtered);
}

function updateStats(currentList) {
  moviesCount.textContent = String(currentList.length);

  favoritesCount.textContent = String(favoriteIds.length);

  if (currentList.length === 0) {
    averageRating.textContent = "-";
  } else {
    const avg =
      currentList.reduce((sum, movie) => sum + movie.rating, 0) /
      currentList.length;
    averageRating.textContent = avg.toFixed(1);
  }
}

function toggleFavorite(id) {
  if (favoriteIds.includes(id)) {
    favoriteIds = favoriteIds.filter((favId) => favId !== id);
  } else {
    favoriteIds = [...favoriteIds, id];
  }
  saveFavorites(favoriteIds);
  renderMovies();
}

function initEvents() {
  searchInput.addEventListener("input", () => {
    renderMovies();
  });

  genreSelect.addEventListener("change", () => {
    renderMovies();
  });

  yearSelect.addEventListener("change", () => {
    renderMovies();
  });

  sortSelect.addEventListener("change", () => {
    renderMovies();
  });

  toggleFavoritesBtn.addEventListener("click", () => {
    showOnlyFavorites = !showOnlyFavorites;
    toggleFavoritesBtn.textContent = showOnlyFavorites
      ? "Afficher tous les films"
      : "Afficher uniquement les favoris";
    renderMovies();
  });
}

function initApp() {
  populateFilters();
  initEvents();
  renderMovies();
}

document.addEventListener("DOMContentLoaded", initApp);

