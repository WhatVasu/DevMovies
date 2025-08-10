// main.js - Professional, modular JS for Dev Movies

const movieList = document.getElementById("movie-list");
const input = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");

async function fetchMovies(query) {
  const url = `https://imdb.iamidiotareyoutoo.com/search?q=${encodeURIComponent(query)}`;
  const response = await fetch(url);
  if (!response.ok) return [];
  const data = await response.json();
  return data["description"] || [];
}

function renderMovies(movies) {
  movieList.innerHTML = '';
  movies.forEach((movie, index) => {
    movieList.innerHTML += `
      <li>
        <a href="movie-details.html?id=${index}" class="movie-link" data-index="${index}" tabindex="0">
          <div class="movie-card" id="movie-${index}">
            <img src="${movie["#IMG_POSTER"] || 'https://via.placeholder.com/300x450?text=Poster'}" alt="Movie Poster" class="movie-image">
            <div class="movie-details">
              <div class="movie-title">${movie["#TITLE"] || ''}</div>
              <div class="movie-year">${movie["#YEAR"] || ''}</div>
            </div>
          </div>
        </a>
      </li>
    `;
  });
  // Add click listeners for localStorage
  document.querySelectorAll('.movie-link').forEach(link => {
    link.addEventListener('click', function() {
      const idx = this.getAttribute('data-index');
      localStorage.setItem('selectedMovie', JSON.stringify(movies[idx]));
    });
  });
}

async function handleSearch() {
  const name = input.value.trim();
  if (!name) return;
  searchButton.disabled = true;
  searchButton.textContent = 'Searching...';
  const movies = await fetchMovies(name);
  renderMovies(movies);
  searchButton.disabled = false;
  searchButton.textContent = 'Search';
}

searchButton.addEventListener("click", handleSearch);
input.addEventListener("keydown", e => {
  if (e.key === "Enter") handleSearch();
});
