const API_KEY = "0631ea824350f9421f70f553998f664e";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p";

// Default movie ID (Inception)
const movieId = 27205;

// Header scroll effect
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Video modal functions
function openVideoModal(movieTitle) {
  const modal = document.getElementById("videoModal");
  const videoTitle = document.getElementById("videoTitle");
  videoTitle.textContent = `Now Playing: ${movieTitle}`;
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeVideoModal() {
  const modal = document.getElementById("videoModal");
  modal.classList.remove("active");
  document.body.style.overflow = "auto";
}

// Close modal when clicking close button
document
  .getElementById("closeVideo")
  .addEventListener("click", closeVideoModal);

// Close modal when clicking outside
document.getElementById("videoModal").addEventListener("click", (e) => {
  if (e.target.id === "videoModal") {
    closeVideoModal();
  }
});

// Close modal with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeVideoModal();
  }
});

async function fetchMovieDetails() {
  try {
    const [movieRes, creditsRes, similarRes] = await Promise.all([
      fetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`),
      fetch(`${BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}`),
      fetch(`${BASE_URL}/movie/${movieId}/similar?api_key=${API_KEY}`),
    ]);

    const movie = await movieRes.json();
    const credits = await creditsRes.json();
    const similar = await similarRes.json();

    displayMovie(movie, credits, similar);
  } catch (error) {
    console.error("Error fetching movie:", error);
    document.getElementById("loading").innerHTML =
      "<span>Error loading movie data. Please try again.</span>";
  }
}

function displayMovie(movie, credits, similar) {
  const backdropUrl = movie.backdrop_path
    ? `${IMAGE_BASE}/original${movie.backdrop_path}`
    : "";

  const director = credits.crew.find((person) => person.job === "Director");
  const cast = credits.cast.slice(0, 12);

  const html = `
                <div class="hero">
                    ${backdropUrl ? `<img src="${backdropUrl}" alt="${movie.title}">` : ""}
                    <div class="hero-content">
                        <h1 class="title">${movie.title}</h1>
                        <div class="meta-info">
                            <span class="match">${Math.round(movie.vote_average * 10)}% Match</span>
                            <span class="year">${movie.release_date?.split("-")[0]}</span>
                            <span class="rating">${movie.adult ? "R" : "PG-13"}</span>
                            <span class="duration">${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m</span>
                        </div>
                        <p class="overview">${movie.overview}</p>
                        <div class="btn-group">
                            <button class="btn btn-play" onclick="openVideoModal('${movie.title.replace(/'/g, "\\'")}')">▶ Play</button>
                            <button class="btn btn-info">ⓘ More Info</button>
                        </div>
                    </div>
                </div>

                <div class="section">
                    <h2>Film Details</h2>
                    <div class="info-grid">
                        <div class="info-card">
                            <div class="info-label">Director</div>
                            <div class="info-value">${director?.name || "N/A"}</div>
                        </div>
                        <div class="info-card">
                            <div class="info-label">Budget</div>
                            <div class="info-value">$${(movie.budget / 1000000).toFixed(1)}M</div>
                        </div>
                        <div class="info-card">
                            <div class="info-label">Revenue</div>
                            <div class="info-value">$${(movie.revenue / 1000000).toFixed(1)}M</div>
                        </div>
                        <div class="info-card">
                            <div class="info-label">Status</div>
                            <div class="info-value">${movie.status}</div>
                        </div>
                    </div>

                    <h2>Genres</h2>
                    <div class="genres">
                        ${movie.genres
                          .map(
                            (genre) => `
                            <span class="genre">${genre.name}</span>
                        `,
                          )
                          .join("")}
                    </div>

                    <h2>Cast</h2>
                    <div class="movie-grid">
                        ${cast
                          .map((person) => {
                            const profileUrl = person.profile_path
                              ? `${IMAGE_BASE}/w185${person.profile_path}`
                              : "";
                            return `
                                <div class="cast-card">
                                    ${
                                      profileUrl
                                        ? `<img class="cast-image" src="${profileUrl}" alt="${person.name}">`
                                        : `<div class="cast-placeholder">${person.name.substring(0, 2)}</div>`
                                    }
                                    <div class="cast-details">
                                        <div class="cast-name">${person.name}</div>
                                        <div class="cast-character">${person.character}</div>
                                    </div>
                                </div>
                            `;
                          })
                          .join("")}
                    </div>
                </div>

                <div class="section">
                    <h2>More Like This</h2>
                    <div class="movie-grid">
                        ${similar.results
                          .slice(0, 6)
                          .map((film) => {
                            const posterUrl = film.poster_path
                              ? `${IMAGE_BASE}/w300${film.poster_path}`
                              : "";
                            return `
                                <div class="movie-card">
                                    ${
                                      posterUrl
                                        ? `<img src="${posterUrl}" alt="${film.title}">`
                                        : `<div class="movie-placeholder">${film.title}</div>`
                                    }
                                    <div class="movie-info">
                                        <div class="movie-title">${film.title}</div>
                                        <div class="movie-meta">${film.release_date?.split("-")[0]} • ★ ${film.vote_average.toFixed(1)}</div>
                                    </div>
                                </div>
                            `;
                          })
                          .join("")}
                    </div>
                </div>
            `;

  document.getElementById("loading").style.display = "none";
  document.getElementById("app").style.display = "block";
  document.getElementById("app").innerHTML = html;
}

// Initialize
fetchMovieDetails();
