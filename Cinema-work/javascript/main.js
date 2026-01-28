// TMDb API Configuration
const API_KEY = "0631ea824350f9421f70f553998f664e"; // Replace with your API key from https://www.themoviedb.org/settings/api
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_BASE_URL = "https://image.tmdb.org/t/p/w500";

// Header scroll effect
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Carousel functionality
const items = document.querySelectorAll(".carousel-item");
const indicators = document.querySelectorAll(".indicator");
let currentSlide = 0;

function showSlide(n) {
  items.forEach((item) => item.classList.remove("active"));
  indicators.forEach((ind) => ind.classList.remove("active"));

  currentSlide = (n + items.length) % items.length;

  items[currentSlide].classList.add("active");
  indicators[currentSlide].classList.add("active");
}

indicators.forEach((indicator, index) => {
  indicator.addEventListener("click", () => showSlide(index));
});

// Auto advance carousel
setInterval(() => {
  showSlide(currentSlide + 1);
}, 5000);

// Fetch trending movies from TMDb API
async function fetchTrendingMovies() {
  const moviesContainer = document.getElementById("trending-movies");

  try {
    const response = await fetch(
      `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`,
    );
    const data = await response.json();

    if (data.results) {
      moviesContainer.innerHTML = "";

      data.results.slice(0, 12).forEach((movie) => {
        const card = document.createElement("div");
        card.className = "movie-card";

        const posterPath = movie.poster_path
          ? `${IMG_BASE_URL}${movie.poster_path}`
          : `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='450'%3E%3Crect width='300' height='450' fill='%232f2f2f'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='20' fill='white' text-anchor='middle' dominant-baseline='middle'%3ENo Image%3C/text%3E%3C/svg%3E`;

        const year = movie.release_date
          ? movie.release_date.split("-")[0]
          : "N/A";
        const rating = movie.vote_average
          ? movie.vote_average.toFixed(1)
          : "N/A";

        card.innerHTML = `
                            <img src="${posterPath}" alt="${movie.title}">
                            <div class="movie-info">
                                <div class="movie-title">${movie.title}</div>
                                <div class="movie-meta">${year} • ★ ${rating}</div>
                            </div>
                        `;
        moviesContainer.appendChild(card);
      });
    }
  } catch (error) {
    console.error("Error fetching movies:", error);
    moviesContainer.innerHTML =
      '<p style="color: #b3b3b3; text-align: center; width: 100%;">Unable to load movies. Please check your API key.</p>';
  }
}

// Load movies when page loads
fetchTrendingMovies();

/* Observe auth state */
onAuthChanged(async (user) => {
  console.log("Auth state changed");
  currentUser = user;
  if (user) {
    //Hàm hiển thị phim
    render();
  } else {
    window.location.href = "./pages/login.html";
  }
});
