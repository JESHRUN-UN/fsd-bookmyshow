import { useState } from "react";
import "./App.css";
import cinderellaImg from './assets/cinderella.png'
import dhurandharImg from './assets/dhurandhar.png'
import threeIdiotsImg from './assets/3idiots.png'
import inceptionImg from './assets/Inception.png'
import dangalImg from './assets/dangal.png'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

const initialMovies = [
  {
    id: 1,
    title: "The Cindrella Story",
    image: "cinderella.png",
    genre: "Action",
    rating: 8.4,
    availableSeats: 34,
  },
  {
    id: 2,
    title: "Dhurandar 2",
    image: "dhurandhar.png",
    genre: "Romance",
    rating: 7.3,
    availableSeats: 12,
  },
  {
    id: 3,
    title: "3 Idiots",
    image: "3idiots.png",
    genre: "Thriller",
    rating: 8.9,
    availableSeats: 5,
  },
  {
    id: 4,
    title: "Inception",
    image: "Inception.png",
    genre: "Sci-Fi",
    rating: 9.1,
    availableSeats: 0,
  },
  {
    id: 5,
    title: "Dangal",
    image: "dangal.png",
    genre: "Comedy",
    rating: 7.8,
    availableSeats: 20,
  },
];

function App() {
  // static image map for known assets
  const imageMap = {
    'cinderella.png': cinderellaImg,
    'dhurandhar.png': dhurandharImg,
    '3idiots.png': threeIdiotsImg,
    'inception.png': inceptionImg,
    'dangal.png': dangalImg,
    'hero.png': heroImg,
    'react.svg': reactLogo,
    'vite.svg': viteLogo,
  }

  const placeholder =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240"><rect width="100%" height="100%" fill="#e6eef8"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#6b7380" font-family="Arial, Helvetica, sans-serif" font-size="20">No Image</text></svg>`,
    )
  const [movies, setMovies] = useState(initialMovies);
  const [selectedId, setSelectedId] = useState(null);
  const [bookingHistory, setBookingHistory] = useState([]);
  const selectedMovie = movies.find((movie) => movie.id === selectedId);

  const bookTicket = (movieId) => {
    setMovies((prev) =>
      prev.map((movie) => {
        if (movie.id !== movieId) return movie;
        if (movie.availableSeats <= 0) return movie;
        return { ...movie, availableSeats: movie.availableSeats - 1 };
      }),
    );

    const movieData = movies.find((m) => m.id === movieId);
    if (movieData && movieData.availableSeats > 0) {
      setBookingHistory((prev) => [
        { time: new Date().toLocaleTimeString(), title: movieData.title },
        ...prev,
      ]);
    }
  };

  return (
    <div className="app-shell">
      <header className="top-bar">
        <h1>BookMyShow - React ⚡</h1>
      </header>

      <main>
        <section className="content-grid">
          <div className="movie-list">
            <h2>Now Showing</h2>
            <div className="movies">
              {movies.map((movie) => (
                <article
                  key={movie.id}
                  className={`movie-card ${selectedId === movie.id ? "selected" : ""}`}
                  onClick={() => setSelectedId(movie.id)}
                >
                  <img
                    className="poster"
                    src={
                      imageMap[(movie.image || "").toLowerCase()] || placeholder
                    }
                    alt={`${movie.title} poster`}
                  />
                  <h3>{movie.title}</h3>
                  <p>Genre: {movie.genre}</p>
                  <p>Rating: {movie.rating.toFixed(1)} ⭐</p>
                  <p>Seats: {movie.availableSeats}</p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      bookTicket(movie.id);
                    }}
                    disabled={movie.availableSeats <= 0}
                  >
                    {movie.availableSeats > 0 ? "Book Ticket" : "Sold Out"}
                  </button>
                </article>
              ))}
            </div>
          </div>

          <aside className="movie-details">
            <h2>Movie Details</h2>
            {selectedMovie ? (
              <div>
                <h3>{selectedMovie.title}</h3>
                <p>Genre: {selectedMovie.genre}</p>
                <p>Rating: {selectedMovie.rating.toFixed(1)} ⭐</p>
                <p>Available seats: {selectedMovie.availableSeats}</p>
                <button
                  disabled={selectedMovie.availableSeats <= 0}
                  onClick={() => bookTicket(selectedMovie.id)}
                >
                  {selectedMovie.availableSeats > 0
                    ? "Book from Details"
                    : "Sold Out"}
                </button>
              </div>
            ) : (
              <p>Select a movie to see details.</p>
            )}

            <div className="booking-history">
              <h3>Recent Bookings</h3>
              {bookingHistory.length ? (
                <ul>
                  {bookingHistory.map((entry, index) => (
                    <li key={`${entry.time}-${index}`}>
                      {entry.time} - {entry.title}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No reservations yet.</p>
              )}
            </div>
          </aside>
        </section>
      </main>

      <footer className="app-footer">
        <p>Demo BookMyShow App (Vite + React)</p>
      </footer>
    </div>
  );
}

export default App;
