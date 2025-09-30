import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const TMDB_API_KEY = '2594b313a8dd028dd39fd6439a4b84a7';

const MovieSearch = ({ token }) => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [favoriteMovies, setFavoriteMovies] = useState([]); // full details
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Fetch favorites IDs from backend
  useEffect(() => {
    if (!token) return;
    const fetchFavorites = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/auth/favorites', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFavorites(res.data.favorites || []);
      } catch (err) {
        console.error('Error fetching favorites:', err);
      }
    };
    fetchFavorites();
  }, [token]);

  // Fetch full details for favorite movies
  useEffect(() => {
    const fetchFavoriteDetails = async () => {
      try {
        const promises = favorites.map((id) =>
          axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=${TMDB_API_KEY}`)
        );
        const results = await Promise.all(promises);
        setFavoriteMovies(results.map((r) => r.data));
      } catch (err) {
        console.error('Error fetching favorite movie details:', err);
      }
    };
    if (favorites.length > 0) fetchFavoriteDetails();
    else setFavoriteMovies([]);
  }, [favorites]);

  // Search movies from TMDB
  useEffect(() => {
    if (!query) return;
    const fetchMovies = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}`
        );
        setMovies(res.data.results || []);
      } catch (err) {
        console.error(err);
        setError('Error fetching movies');
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [query]);

  const addFavorite = async (movieId) => {
    if (!token) return;
    try {
      const res = await axios.post(
        'https://backendmovie-2hs5.onrender.com/api/auth/favorites',
        { movieId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setFavorites(res.data.favorites); // triggers fetching full details
    } catch (err) {
      console.error('Error adding favorite:', err);
      setError('Error adding favorite');
    }
  };

  const handleViewDetails = (movieId) => {
    navigate(`/movie/${movieId}`);
  };

  return (
    <div className="p-4 text-gray-900">
      <h2 className="text-2xl font-bold mb-4">Movie Search</h2>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search movies..."
        className="w-full md:w-1/2 p-2 border rounded mb-4"
      />

      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-red-500 text-center">{error}</p>}

      {/* Search results */}
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {movies.map((movie) => (
          <li key={movie.id} className="p-4 bg-white rounded-lg shadow-md flex flex-col items-center">
            {movie.poster_path ? (
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="w-full h-64 object-cover rounded mb-2"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-64 bg-gray-200 flex items-center justify-center rounded mb-2">
                No Image Available
              </div>
            )}
            <h3 className="text-lg font-semibold text-center mt-2">{movie.title}</h3>
            <p className="text-sm text-gray-600 text-center mb-2">ID: {movie.id}</p>
            <div className="w-full flex space-x-2">
              <button
                onClick={() => addFavorite(movie.id)}
                className="w-1/2 bg-green-500 text-white p-2 rounded hover:bg-green-600"
              >
                {favorites.includes(String(movie.id)) ? 'Added' : 'Add to Favorites'}
              </button>
              <button
                onClick={() => handleViewDetails(movie.id)}
                className="w-1/2 bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
              >
                View Details
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Favorites */}
      {favoriteMovies.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-2">Favorites</h3>
          <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {favoriteMovies.map((movie) => (
              <li key={movie.id} className="p-2 bg-white rounded-lg shadow-md flex flex-col items-center">
                {movie.poster_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className="w-full h-48 object-cover rounded mb-2"
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-200 flex items-center justify-center rounded mb-2">
                    No Image
                  </div>
                )}
                <h4 className="text-center font-semibold">{movie.title}</h4>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default MovieSearch;
